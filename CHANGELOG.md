# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- `scripts/cloud-setup.sh` prepares a cloud session (Ubuntu): `npm ci`, Playwright's Chromium,
  ffmpeg, and the monkey skill cloned next to this repo with its Python packages. AGENTS.md gains
  a "Cloud sessions" section: repos to attach, setup, the env var name, what stays owner-gated.

## [2.6.0] - 2026-12-22

The visuals move to Chan Meng's current brand, **Atelier v3** (`ChanMeng666/data/brand.yaml`
3.0.0), replacing the retired Caldera v2.1.1.

### Changed
- **Every rendered visual is Atelier**: warm paper (`#F8F7F2`) under a faint drafting grid, soft
  panel cards without outlines, ink `#030303` and graphite `#6B6B6B` type, one signal orange,
  generous corners (32px cards, 20px rows, 12px tiles), flat. Geist Bold with tight negative
  tracking for display, Geist for body, Geist Mono for the eyebrow (now a graphite caps label
  with a short orange tick) and data. Anton, DM Sans, JetBrains Mono, basalt, ash and the violet
  and glare blocks are gone from the layouts.
- `compare`: the key column is an ink card whose head is the large orange line. `stat`: the
  number is the large orange headline. `steps`: numbered tiles, orange with an ink numeral on the
  key step. `bars`: rounded bars, the key one orange.
- **Hero plate** is now the brand's poster cover: oxblood, the claim in signal orange, a thin
  orange dither field and orange selection handles (which replace the crop marks). `plate-ink`
  still gives a dark ink plate.
- **Quote card** (`render-card.mjs`): paper and grid, the line in Geist Bold, a graphite sub, a
  name and stamp over a hairline, and one closing-reveal tile (the mark in orange selection
  handles on oxblood).
- **Mermaid theme**: paper ground, panel nodes, ink lines, Geist 500 labels. The brand classes
  are `accent` (orange, ink label), `ink`, `tag` (chartreuse, replaces `glare`) and `surface`.
- Monkey route: `render-monkey.mjs` asks the monkey skill for the paper ground (`--ground paper`)
  when that skill offers it, else `ash` (one step off paper) instead of basalt. The committed
  monkey examples are still the 2.3.0 renders on basalt: regenerating them needs the paid image
  API.
- `references/brand.md` and `references/visuals.md` describe Atelier; `SKILL.md` names it.
- Agent instructions moved from `.claude/CLAUDE.md` to a tool-neutral root `AGENTS.md` (read by
  Codex and other agents); `.claude/CLAUDE.md` now just imports it (`@../AGENTS.md`).

### Added
- **`templates/tokens.css`, one tokens file**: a verbatim copy of `ChanMeng666/dist/brand/tokens.css`.
  `brand.css` imports it (and gives the common tokens short names), and the Node scripts read it
  through `scripts/lib/tokens.mjs`. A `.mmd` and the Mermaid theme can name colours as
  `var(--token)`; `render-mermaid.mjs` fills them in. No template or script hard-codes a colour.

### Fixed
- **Mermaid diagrams now actually use the brand face.** mermaid-cli injected `--cssFile` after
  layout, so the web font never loaded and labels were set in Arial (or clipped when a fallback was
  wider). `render-mermaid.mjs` now renders through Playwright, loads Geist before Mermaid measures
  the labels, and warns when it can't. `@mermaid-js/mermaid-cli`, its separate Puppeteer Chrome
  and `puppeteer-config.json` are gone; `mermaid` is a direct dependency and every route uses the
  one Playwright Chromium.
- `render-video.mjs`: a diagram now fills the stage, keeps its fonts, and the logo no longer shows
  its white ground while the footer fades in.

## [2.5.0] - 2026-12-11

### Changed
- Step 2: her own products ride a general topic as the worked example (one paragraph, one picture,
  link at the end); a post about the product itself is kept for real news.

## [2.4.0] - 2026-11-04

### Added
- Claude Code plugin packaging: `.claude-plugin/plugin.json` and `marketplace.json`. Install with
  `/plugin install chanmeng-linkedin-post --marketplace ChanMeng666/chanmeng-linkedin-post`. The repo, marketplace, plugin and skill all
  use the name `chanmeng-linkedin-post`. The manual `git clone` install still works as before.
- CI runs `claude plugin validate --strict` on the manifests.

### Fixed
- `scripts/render-monkey.mjs` also finds the monkey-illustrations skill when it is installed as a
  Claude Code plugin (the newest copy in the plugin cache; honours `CLAUDE_CONFIG_DIR`).
- Docs pointed at the old `~/.claude/skills/chan-monkey-illustrations` path; they now use
  `chanmeng-monkey-illustrations`, which the script already looked for.
- A plugin icon, `.claude-plugin/icon.png`: the Chan Meng monkey on a Caldera palette colour, so catalogs show it instead of a letter.

## [2.3.0] - 2026-10-20

Every post now leaves with a visual. Where the content has no shape to draw (a story, an
opinion, a take), the visual is the brand monkey acting out the post's idea.

### Added
- **Monkey illustration route, `visuals.md` §8.** A hand-drawn scene in which the monkey from
  the logo acts out the post's one idea, generated by the
  [chan-monkey-illustrations](https://github.com/ChanMeng666/chan-monkey-illustrations) skill
  with the logo as a reference image, so the head is always the real mark. Held to the post
  palette: basalt ground, one orange accent, violet never text, 0–3 ink labels.
- **`scripts/render-monkey.mjs`** (`npm run render:monkey`). Finds the skill, renders
  `--size portrait` (1080×1350) or `--size wide` (1600×900) on basalt, and with `--from`
  recomposes the LinkedIn render into the X shape so both platforms carry the same picture.
  Exits 2 when the skill, Python or the key is missing.
- `examples/monkey-brief.txt`, `examples/monkey-linkedin.png`, `examples/monkey-x.png`: the
  route applied to the "code is the cache" post.

### Changed
- **Reverses part of 2.1.0.** That release removed the image model so every visual would be drawn
  by code. The monkey route is the one exception, scoped tightly: the model draws the brand
  monkey and nothing else. AI portraits, scenes, charts, diagrams and screenshots stay forbidden
  (`brand.md`), and anything exact (numbers, architecture) is still drawn by code.
- "Text only" is no longer a default outcome; it happens when Chan asks, or when neither the
  monkey nor the hero plate would add anything. The hero plate becomes the fallback when the
  monkey route can't run.
- A take now carries an image, with its link moved to the first comment (LinkedIn) or a reply
  (X), instead of relying on the link preview.
- Recaps without photos may be offered a monkey illustration of the one thing that stuck; never
  a drawing of the event or the people.

### Fixed
- `recap-playbook.md` pointed the quote card at `visuals.md` §3; it is §4.

## [2.2.0] - 2026-10-13

### Added
- **Bold on LinkedIn, as signposts.** `scripts/style.mjs` turns `**runs**` in the `text linkedin`
  block into bold look-alike Unicode letters that survive a paste (`--plain` reverts), and
  refuses runs containing a hashtag, a mention or a link. `references/platforms.md` → "Bold on
  LinkedIn" sets what may be bold (label lines, the lead-in of each parallel point, at most one
  delivered line), what may not (the first line, names, hashtags, links, mid-sentence emphasis)
  and how much, with the reason: those letters cost screen-reader and search legibility.
- `count.mjs` reports bold runs and enforces the budget (six runs, 12% of letters, 60 characters
  a run, none in the first line, none on X).

### Changed
- `voice.md` no longer bans bold outright; it bans bold for emphasis.

## [2.1.1] - 2026-10-13

### Fixed
- **Display face back to Anton.** 2.1.0 switched it to Bebas Neue to follow chanmeng.org. The
  commit history of the two brand sources shows the split is by surface: every rendered asset
  (profile banners, share images, README artwork, CV) is Anton, by a decision recorded in
  `brand.yaml` v2.1.1; Bebas Neue is the face of live web text only. Post visuals are rendered
  assets and appear beside those banners and share cards, so they use Anton.
  `references/brand.md` now states the rule.

## [2.1.0] - 2026-10-13

Three ideas borrowed from a code-drawn illustration pipeline: draw bitmaps in code and not with
an image model, step a headless browser frame by frame into ffmpeg, and let lines look drawn by
hand.

### Added
- **The plate motif in code, `templates/dither.js`.** A field of square pixels in ordered dither
  (8×8 Bayer), a faint ruled grid and corner crop marks, drawn on canvas inside the existing
  HTML-to-PNG pipeline. It is the same vocabulary as the README artwork in the brand's source
  repo. New `templates/visuals/hero.html` uses it for cover images: an ink plate, the claim in
  the display face, one orange pixel as the full stop.
- **`scripts/render-video.mjs`.** Renders any HTML visual or `.mmd` diagram to a short H.264 MP4.
  Animations are seeked frame by frame in headless Chromium and piped to ffmpeg, so output is
  exact and repeatable. Entrance animations for every template live in `brand.css` under
  `.stage.motion`, so stills are unaffected. Mermaid diagrams reveal node by node, edge by edge.
- **`render-mermaid.mjs --look hand`**, Mermaid's sketched renderer with the brand theme and a
  fixed seed. Also accepts an `.svg` output path. `examples/diagram-hand.mmd` shows the
  label-colour rule that look needs.

### Removed
- **The OpenAI image route**: `scripts/gen-image.mjs`, `scripts/lib/load-env.mjs`, `.env.example`
  and the `openai` dependency. The skill now uses no image model and no API key; the hero
  plate covers the case that route existed for.

### Changed
- `references/brand.md` → Imagery direction rewritten from the current brand sources. The old
  text described a halftone dot gradient from orange to violet, a look the brand had already
  retired; it now names the dither field, the orange pixel and the plate furniture, and lists
  halftone, colour ramps and grain as retired.

- **Display face is now Bebas Neue**, following chanmeng.org, with Anton as the fallback.

### Fixed
- `render-html.mjs` redraws canvas textures after `--size` changes the stage, so they are not
  stretched.

## [2.0.0] - 2026-10-13

A redesign: a studied voice, a second platform, and visuals chosen by the shape of the content.

### Added
- **A writing system, `references/voice.md`**, built from about twenty recent posts each by two
  LinkedIn writers Chan likes reading, one story-led and one operator-led.
  It defines two registers, **Story** and **Operator**, with the shape and techniques of each,
  shared rules, opener and closer patterns, a "Never" list, and a plain-language pass. It records
  craft only; none of their sentences or stories are reproduced.
- **X (Twitter) as a second platform.** `references/platforms.md` sets out how the audience,
  mechanics and shapes differ from LinkedIn, and how to translate an idea between them. Each
  platform's post is written separately; the X post is never a trimmed LinkedIn post.
- **`story` mode**, for posts that start from something that happened.
- **`scripts/count.mjs`**, which reads the copy blocks in `post.md`, measures LinkedIn length and
  X's weighted length per post, prints the LinkedIn "see more" preview, and flags the mechanical
  items on the "Never" list.
- **HTML visual templates** in `templates/visuals/`: `stat`, `compare`, `bars`, `steps`, on a
  layout kit added to `templates/brand.css` that scales from one unit.
- **`render-html.mjs --size portrait|square|wide|landscape`**, so one HTML file renders for both
  platforms (1080×1350 for LinkedIn, 1600×900 for X). It now exits 3 when content is clipped.
- A rule stated up front: **only real material**. The skill asks for the moment, number or quote
  it needs and never invents one.

### Changed
- **Visuals are routed by the shape of the content** instead of gated by a three-question test
  that defaulted to nothing. Arrows that matter go to Mermaid; a comparison, a number, a set of
  numbers or a straight sequence go to an HTML layout; real photos and screenshots still win
  outright; text only remains a normal outcome. `references/visuals.md` now holds both the
  decision and the recipes.
- **The old house style is retired**: the emoji headline, "Here's the framework", emoji-numbered
  points, tick-and-cross lists, arrow bullets, the "drop your thoughts below" ending and the block
  of 8 to 12 hashtags. LinkedIn posts now take none, or 3 to 5.
- `post.md` has a section per platform, with the copy in fences labelled `text linkedin` and
  `text x`. The mention table gained an X-handle column with where each handle was verified.
- `SKILL.md` workflow reordered: real material → verify → spine and register → draft per platform
  → visual → handoff.
- `examples/` replaced with a worked `post.md` (the original reference post rewritten in the new
  voice, for both platforms), a `compare` visual and a Mermaid loop.

### Removed
- `references/voice-and-structure.md` (superseded by `voice.md` and `platforms.md`).
- `examples/post.txt` and its two-column Mermaid diagram, which was a comparison drawn as a
  flowchart.

## [1.1.0] (never tagged)

### Added
- **`take` mode** — a third post type for short, plain-spoken reactions to a tech article or news
  item (4–6 beats, 600–1,200 chars, 5–8 hashtags), with its own anatomy and anti-patterns in
  `references/voice-and-structure.md`. Previously such posts were forced into the 8-beat
  numbered-framework shape meant for original frameworks.
- **Event photos as a first-class input.** Recap mode now asks for photo paths up front; when Chan
  has photos they *are* the visual and nothing is generated. The skill proposes an attach order and
  works a visible detail into the copy (`references/recap-playbook.md` §3).
- **`references/visuals.md`** — all render recipes (Mermaid, card, bespoke HTML, OpenAI image),
  loaded only once a visual has been judged warranted.
- Standard community-health documentation (`CONTRIBUTING.md`, `SECURITY.md`, `SUPPORT.md`, `GOVERNANCE.md`, this changelog).

### Removed
- **All LinkedIn browser automation.** The skill no longer opens the composer, types the post, or
  resolves @mention chips via claude-in-chrome. Driving LinkedIn's editor programmatically proved
  unreliable — the composer swallows the space after a resolved mention chip and backspaces land at
  the wrong caret position, corrupting text that was already correct — and it never had a usable
  file input for photos. The skill now stops at a markdown handoff.
- A **"Hard boundary: you never drive a browser"** section at the top of `SKILL.md` makes this a
  standing prohibition rather than just an absent step, so a future run can't drift back into
  "staging a draft for review". It also states what remains allowed and why: WebSearch/WebFetch for
  verification, and the headless-Chromium render scripts, which screenshot local HTML and never
  touch a live site.

### Changed
- **The deliverable is one file: `output/<date>-<slug>/post.md`.** It carries the copy in a fenced
  block (blank lines survive the copy-paste), a `Who to @mention` table, photo order, the verified
  facts behind each claim, and the judgement calls made on Chan's behalf. Replaces the old
  `post.txt` + `MENTIONS.md` + `PHOTOS.md` split.
- **The mention table is written for a human doing the tagging.** Its key column is "Pick the entry
  that says …" — the headline that distinguishes the right person from same-named people in
  LinkedIn's dropdown — rather than a profile URL, which is easy to get wrong and useless to paste.
- Names appear as plain text in the copy, with no `@` prefix; a pasted `@Name` is dead text that
  reads as a failed tag.
- **Visuals are gated instead of automatic.** `SKILL.md` Step 3 replaced the fixed
  "Mermaid → HTML → OpenAI image" priority ladder with an ordered decision: Chan's photos → mode
  default → a three-question structure gate (≥3 parts with named relationships · would you whiteboard
  it · does it add information the copy lacks). Any "no" ships text-only, which is now stated as a
  normal outcome rather than a skipped step. An explicit request from Chan still overrides the gate.
- Step 5's manifest is conditional — a visual is listed only if Step 3 called for one, and the
  bespoke-HTML output (`visual.html`/`visual.png`) is no longer omitted.
- Step 4 handles link placement for `take` posts (body preview vs. first comment) and skips the
  attach sub-step entirely when there is no visual.
- Per-mode length bands and hashtag counts are now stated in one table in Step 2.

### Fixed
- Removed contradictory visual-priority guidance that lived in four places at once
  (`SKILL.md` frontmatter and Step 3, `README.md`, `references/voice-and-structure.md` — the last of
  which still recommended an OpenAI image for idea posts).
- `examples/diagram.mmd` contained the `--- config ---` frontmatter block the skill forbids and used
  a non-Caldera palette. Rebuilt on-brand and re-rendered.
- `SKILL.md` claimed dependencies were "already installed in this repo", but `node_modules/` is
  gitignored and absent from any clone — so a Playwright render would fail with an error the skill
  gave no guidance on. Setup now documents the `npm install` recovery, and notes that
  `render-mermaid.mjs` can still succeed via a global `mmdc` and so isn't evidence deps are present.

## [1.0.0]

### Added
- Initial documented release of Linkedin Post Skill.
