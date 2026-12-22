# Brand reference — Chan Meng / "Atelier" v3.0.0

Snapshot of the design + voice tokens used to keep generated posts and visuals on-brand.
**Canonical sources** (re-read if these drift): `ChanMeng666/data/brand.yaml` (v3.0.0, 2026-12-01),
`ChanMeng666/docs/brand/DESIGN.md`, `ChanMeng666/linkedin/linkedin-profile.json`, in the sibling
[ChanMeng666](https://github.com/ChanMeng666/ChanMeng666) repo. This file is a distilled cache so
the skill needn't load that repo each run.

**The values the renderers use live in one file, `templates/tokens.css`**: a verbatim copy of
`ChanMeng666/dist/brand/tokens.css`, which that repo generates from `brand.yaml`. The HTML
templates read it through `templates/brand.css`; `render-mermaid.mjs` and `render-video.mjs` read
it through `scripts/lib/tokens.mjs`. When the brand changes, copy the new `tokens.css` over it
(do not edit it by hand), update this page, and re-render the examples.

## Identity

- **Name:** Chan Meng
- **Tagline:** Building at the intersection of AI, cultural technology, and women's health.
- **Philosophy / signature phrase:** *Subtraction for life, addition for thought.*
- **One-line voice:** Architecture-grade vocabulary, evidence-first claims, restraint in life and
  boldness in expression. Cross-cultural fluency without translation.
- **Positioning:** AI Agent Architect · Full-stack Engineer. Top skills: AI Agent Architecture,
  Model Context Protocol (MCP), Multi-agent Systems, Kubernetes, AI Integration.
- **Based:** Auckland, NZ.

### Audiences (write for these)
- Founders evaluating an AI agent architect / fractional CTO
- Recruiters & hiring managers in AI / full-stack / FemTech
- Engineers and learners following the open-source craft
- Chinese-speaking developer communities (中文社区)
- Te Ao Māori partners and cultural-technology collaborators

### Accounts
- **LinkedIn:** Chan's personal profile. The audiences above.
- **X:** free tier, so every post is written to the 280-character limit and anything longer
  becomes a thread. No long-form posts. Handle **not recorded yet** (fill in here). Audience there: AI engineers, open-source maintainers, people
  who use the tools she writes about. See `platforms.md`.

## Color — Atelier palette

| Token (`tokens.css`) | Raw | Hex | Role |
|----------------------|-----|-----|------|
| `--color-canvas-page` | paper | `#F8F7F2` | the ground of every visual, under the drafting grid — **never pure white** |
| `--color-canvas-surface` | panel | `#F1F1EE` | soft cards (compare columns, step rows, diagram nodes) |
| `--color-canvas-raised` | sheet | `#FFFFFF` | a lifted sheet: a framed screenshot or table, never the ground |
| `--color-ink-primary` | ink | `#030303` | text, the dark tile, the ink column, strong lines |
| `--color-ink-muted` | graphite | `#6B6B6B` | the second voice: notes, eyebrows, stamps, sources |
| `--color-accent-primary` | **signal orange** | `#FC5000` | **THE accent**: a fill, a rule, or a LARGE headline; one per visual |
| `--color-surface-deep` | oxblood | `#611018` | the poster plate (hero); ember duo with orange |
| `--color-surface-tag` | chartreuse | `#E5F14E` | a tag or highlight fill; never text |
| `--color-surface-sand` | sand | `#E9DDC3` | warm alternate panel, photo mats |
| (play) | cyber violet / pixel glare | `#524AE9` / `#F5F28E` | **the monkey's world only**: its props and confetti, a diagram series colour. Never a surface, text or rule |

**Hard rules:**
- **Two text voices.** Ink for what is read first, graphite for what supports it. No third grey.
- **Orange is a fill, a rule, or a large headline** (≥32px bold: a stat number, the key column's
  head, the hero title). Never body, small labels or links.
- **The label on an orange fill is ink**, never white (6.17:1). Large orange type on oxblood is fine.
- At most **one orange accent per visual unit**. The eyebrow's small orange tick is the brand's
  signature, not the accent; the hero, whose title is the accent, drops it.
- **Tonal duos travel as pairs**: an orange band holds an oxblood card, a moss band a chartreuse
  card. Never mix duos.
- **Flat.** The brand's only shadow (`--shadow-float`) sits under something that floats over a
  page (a nav, a menu). A post image floats nothing, so it has **no shadows and no gradients**.
  Depth comes from panel on paper and from the ink and oxblood plates.

## Typography

One family in three cuts, on every surface (the Caldera split of Anton for rendered assets and
Bebas Neue on the web is retired):

- **Display:** **Geist Bold** (700): titles, stat numbers, names. Mixed case, **tight negative
  tracking** (−0.02em to −0.04em), line-height ≈ 0.97. Never uppercase, never positive tracking.
  A hero line may end in the orange full stop.
- **Body:** **Geist** 400 for reading, 500 for labels and diagram nodes, 600 for card titles.
- **Mono:** **Geist Mono** (400/500): the eyebrow (uppercase, +0.04em, graphite, with a short
  orange tick before it), datestamps, sources, figures.
- Body never below 16px on the web.
- **Licence and loading:** Geist and Geist Mono are OFL (Vercel × basement.studio). The renderers
  load them from Google Fonts, as the Caldera faces were:
  `https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap`
  (`templates/brand.css` and `templates/mermaid-brand.css`). `render-mermaid.mjs` loads them before
  Mermaid lays the diagram out, so label boxes fit the face; offline, it warns and falls back.

## Shape and spacing

- Radius: cards `32px` (`--radius-card`), nested or small cards `20px`, tiles and buttons `12px`.
  The visuals scale with `--u`, so `brand.css` writes these as `u × 2.8`, `u × 1.8`, `u × 1.05`.
- Spacing on an 8px base; generous padding (the frame is `u × 8`).
- Hairline rules are ink at 8–12% (`--hairline`). The drafting grid is ink at 4.5% in a ~24px
  cell, on the ground only, never inside a card.

## Logo

- File (bundled locally): `templates/assets/chan-monkey-logo-black.svg` (276×263, white bg rect).
- Source of truth: `ChanMeng666/public/brands/chan-monkey-logo-black.svg`.
- **Never recolor** — ink on paper or panel is canonical (`mix-blend-mode:multiply` drops its white
  ground). On an ink or oxblood plate it goes white: `filter:invert(1); mix-blend-mode:screen`
  (class `.logo.on-ink`).
- Do not skew, rotate, add effects (shadows, glows, gradients), or pair with a generated wordmark.

## Voice — verbal half of the brand

**How posts are written lives in `voice.md`.** This section is the brand layer underneath it:
which nouns Chan uses and which words she doesn't. Where the two seem to pull apart, `voice.md`
wins for posts: precise nouns, yes, but in sentences a person would say aloud, with each term
explained in passing the first time. "Architecture-grade" describes the accuracy of the
vocabulary, not the density of the sentence.

**Principles:**
1. **Architecture-grade vocabulary** — engineering nouns over marketing adjectives.
2. **Evidence-first** — every claim links to one proof point (PR, repo, live URL, paper).
3. **Subtraction for life, addition for thought** — remove decoration until what's left is the idea.
4. **Cross-cultural fluency without translation** — te reo Māori, 中文, English in their own forms,
   italicised once then treated as first-class vocabulary; no parenthetical glosses unless needed.
5. **Never apologise for restraint** — no "sorry it's plain", no "minimal-but-" hedges.

**Prefer:** orchestration · dispatch · hub-and-spoke · agentic · evidence-first · shipped ·
open-sourced · production · end-to-end.

**Avoid:** leverage · robust · world-class · best-in-class · cutting-edge · synergy · rockstar · ninja.

**Do:**
- "Replaces click-through workflows with agentic ones: natural-language intent drives downstream orchestration."
- "86.6% solo-built; AI mentor matching and membership-flow automation in production."

**Don't:**
- "Leveraged cutting-edge AI to deliver robust, world-class solutions."
- "I'm a passionate, results-driven full-stack rockstar."

## Imagery direction (drawn in code by `templates/brand.css` and `templates/dither.js`)

Checked on 2026-12-22 against `ChanMeng666/data/brand.yaml` v3.0.0 and `docs/brand/DESIGN.md`.
Re-check those when this looks out of date.

**A calm drafting studio.** Warm paper under a faint drafting grid, soft panel cards, near-black
ink with graphite as the second voice, one signal orange. Flat and printed, never glossy.

- **Social card.** Paper with the drafting grid; a Geist Mono eyebrow with its orange tick; the
  line in Geist Bold; a graphite sub; at most one closing-reveal tile (the mark in orange
  selection handles on oxblood). This is the quote card and the frame of every content visual.
- **Content visuals** (compare, stat, steps, bars): panel cards on paper, no outlines; the element
  the post is about carries the orange (a large number, an orange tile or bar) or goes ink (the
  key column, with its head in orange).
- **The poster plate** (hero): oxblood, the claim in signal orange Geist Bold ending in an orange
  pixel, a thin orange field of square pixels in ordered dither (the v2 dither, kept as the
  texture of the poster and closing plates), orange selection handles at the corners.
- **Selection handles** replace the Caldera crop marks: small solid squares at the corners of the
  one framed thing on the image.
- Product screenshots and logos appear as they are, on a sheet or panel with 20–32px corners. Real
  assets over stock.

**Retired, do not use:** the Caldera basalt ground, ash cards with 2px ink outlines, Anton,
DM Sans, violet or glare as blocks or pixels on a layout, crop marks; and from earlier, round
halftone dots, risograph gradients, orange-to-violet ramps, paper grain or noise.

**The monkey illustration (the one generated route).** Since 2.3.0 the brand monkey may appear
in hand-drawn scenes generated by an image model, through the `chanmeng-monkey-illustrations` skill:
the logo is passed as a reference image so the head is the real mark, the ground is Atelier paper
(the skill's `--ground paper`; copies of the skill without it get `ash`, one step off paper), the
line is ink, one orange accent, and violet and glare only as the monkey's own props and marks
(its play palette). It is the default visual for posts without a shape (`visuals.md` §8).

**Forbidden:** any other AI-generated imagery, including portraits of Chan or anyone else;
generated charts, diagrams or screenshots; generic stock "tech/business" scenes; glossy 3D
renders; shadows and gradients.
