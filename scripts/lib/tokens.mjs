// Read the brand tokens from templates/tokens.css, so the Node scripts (Mermaid theme, video
// stage) use the same values as the HTML templates. tokens.css is a verbatim copy of
// ChanMeng666/dist/brand/tokens.css; see references/brand.md for how to refresh it.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const TOKENS_FILE = path.join(ROOT, 'templates', 'tokens.css');

// { 'color-canvas-page': '#F8F7F2', ... } with every var() resolved.
export function loadTokens(file = TOKENS_FILE) {
  const css = fs.readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const raw = {};
  for (const m of css.matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)) raw[m[1]] = m[2].trim();
  const resolve = (value, depth = 0) => {
    if (depth > 10) throw new Error(`tokens.css: var() loop at ${value}`);
    return value.replace(/var\(--([\w-]+)\)/g, (_, name) => {
      if (!(name in raw)) throw new Error(`tokens.css: unknown token --${name}`);
      return resolve(raw[name], depth + 1);
    });
  };
  return Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, resolve(v)]));
}

// Replace every var(--token) inside a JSON-able value with the token's resolved value.
export function fillTokens(value, tokens = loadTokens()) {
  if (typeof value === 'string') {
    return value.replace(/var\(--([\w-]+)\)/g, (_, name) => {
      if (!(name in tokens)) throw new Error(`Unknown brand token --${name}`);
      return tokens[name];
    });
  }
  if (Array.isArray(value)) return value.map((v) => fillTokens(v, tokens));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fillTokens(v, tokens)]));
  }
  return value;
}
