// Render a Mermaid .mmd to a brand-styled PNG (or SVG) in headless Chromium through Playwright,
// with the Atelier theme (colours filled in from templates/tokens.css) and Geist loaded BEFORE
// Mermaid lays the diagram out, so every label box is measured in the face it is drawn in.
// (mermaid-cli injects its --cssFile only after layout, so web fonts never reached the boxes.)
//
// Usage:
//   node scripts/render-mermaid.mjs <input.mmd> [output.png|output.svg] [--look hand]
// If output is omitted, writes alongside the input with a .png extension.
//
// Produces a 2x-scale PNG on the paper (#F8F7F2) background (or an SVG, by extension).
// A .mmd may name brand colours as var(--token) from templates/tokens.css, e.g.
//   classDef accent fill:var(--color-accent-primary),stroke:var(--color-ink-primary),color:var(--color-on-accent);
// They are replaced with the token values before Mermaid sees the source.
// --look hand switches Mermaid to its sketched renderer: wobbly ink lines and hatched fills,
// same brand colours. Use it when the diagram should read as a whiteboard sketch.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { loadTokens, fillTokens } from './lib/tokens.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const require = createRequire(import.meta.url);

const argv = process.argv.slice(2);
const lookAt = argv.indexOf('--look');
const look = lookAt >= 0 ? argv.splice(lookAt, 2)[1] : null;
const input = argv[0];
if (!input || (look && look !== 'hand')) {
  console.error('Usage: node scripts/render-mermaid.mjs <input.mmd> [output.png|output.svg] [--look hand]');
  process.exit(1);
}
if (!fs.existsSync(input)) {
  console.error(`Input not found: ${input}`);
  process.exit(1);
}
const output = argv[1] || input.replace(/\.mmd$/i, '.png');

// The theme names brand tokens as var(--…); Mermaid needs the values.
const tokens = loadTokens();
const config = fillTokens(JSON.parse(fs.readFileSync(path.join(ROOT, 'templates', 'mermaid-brand-config.json'), 'utf8')), tokens);
// --look hand: same theme, sketched renderer. The seed keeps the wobble identical between renders.
if (look === 'hand') Object.assign(config, { look: 'handDrawn', handDrawnSeed: 7 });
const source = fillTokens(fs.readFileSync(input, 'utf8'), tokens);
const css = fs.readFileSync(path.join(ROOT, 'templates', 'mermaid-brand.css'), 'utf8');
const paper = tokens['color-canvas-page'];
const mermaidJs = path.join(path.dirname(require.resolve('mermaid/package.json')), 'dist', 'mermaid.min.js');

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1600, height: 1200 }, deviceScaleFactor: 2 });
  await page.setContent(`<!DOCTYPE html><meta charset="utf-8">
<style>html,body{margin:0;background:${paper}} #wrap{display:inline-block;background:${paper}}</style>
<div id="wrap"></div>`);
  await page.addStyleTag({ content: css });
  await page.addScriptTag({ path: mermaidJs });
  const result = await page.evaluate(async ({ source, config, css }) => {
    // Load every brand weight before layout; a face that fails to load would silently fall back.
    await Promise.all(['400', '500', '600', '700'].map((w) => document.fonts.load(`${w} 16px Geist`)));
    await document.fonts.ready;
    const geist = document.fonts.check('500 16px Geist');
    window.mermaid.initialize({ startOnLoad: false, ...config });
    const { svg } = await window.mermaid.render('mermaid-svg', source);
    const wrap = document.getElementById('wrap');
    wrap.innerHTML = svg;
    const el = wrap.querySelector('svg');
    // Pin the drawing to its own size (Mermaid sets width:100% and a max-width).
    const vb = el.viewBox.baseVal;
    el.removeAttribute('style');
    el.setAttribute('width', vb.width);
    el.setAttribute('height', vb.height);
    el.style.backgroundColor = config.themeVariables.background;
    // The standalone SVG carries the same font rules (the @import loads Geist wherever it opens).
    const style = document.createElementNS('http://www.w3.org/2000/svg', 'style');
    style.textContent = css;
    el.appendChild(style);
    return { geist, svg: el.outerHTML };
  }, { source, config, css });

  if (!result.geist) console.warn('! Geist did not load (offline?): labels use the fallback face.');
  fs.mkdirSync(path.dirname(path.resolve(output)), { recursive: true });
  if (/\.svg$/i.test(output)) {
    fs.writeFileSync(output, result.svg);
  } else {
    await (await page.$('#wrap svg')).screenshot({ path: output });
  }
} catch (err) {
  console.error(`Mermaid render failed: ${err.message}`);
  process.exitCode = 1;
} finally {
  await browser.close();
}
if (!process.exitCode) console.log(`✓ Mermaid rendered → ${output}${look ? ' (hand-drawn)' : ''}`);
