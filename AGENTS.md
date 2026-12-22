# Working on Chan Meng's LinkedIn and X drafts

Instructions for any coding agent working in this repo. Codex and others read this file
directly; Claude Code reads it through the `@../AGENTS.md` import in `.claude/CLAUDE.md`, which
stays there because a root `CLAUDE.md` fails `claude plugin validate --strict`.

Read [SKILL.md](SKILL.md) for the writing workflow and [README.md](README.md) for usage. The
skill produces one draft file. It does not operate either platform: an agent never opens
LinkedIn or X, and never posts.

See [Evidence for public claims](SKILL.md#evidence-for-public-claims) before using research in a draft.

## Where output goes

`output/` is a gitignored workspace: drafts, renders and prompts in progress, never the place a
schedule or a draft points at. When a post's image is final, it is copied into the private
`chanmeng-marketing/assets/<draft or campaign>/`, and the draft there (`chanmeng-marketing/drafts/`)
and its calendar row point at that copy. Leave `output/` itself alone: nothing is deleted from it.

## Visuals

Every visual follows Chan Meng's Atelier brand v3 ([references/brand.md](references/brand.md)).
The values live in one file, `templates/tokens.css`, a verbatim copy of
`ChanMeng666/dist/brand/tokens.css`: refresh it by copying, never edit it by hand, and never put a
hex value or a font name in a template or script. Render with the scripts in `scripts/`
(`npm install` and `npx playwright install chromium` first) and look at every PNG before handing
it over.

## Cloud sessions

A cloud session sees only the repos attached to it, so nothing here may depend on one machine.

- **Attach with it:** `chanmeng-marketing` (private) when a final image or draft is handed
  over, `ChanMeng666` when `templates/tokens.css` is refreshed, and
  `chanmeng-monkey-illustrations` for the monkey route (or let the setup clone it).
- **Setup:** `bash scripts/cloud-setup.sh`: `npm ci`, Playwright's Chromium, ffmpeg if apt
  allows it, the monkey skill cloned next to this repo with its Python packages.
  `CLOUD_SIBLINGS` names the repos it clones (default `chanmeng-monkey-illustrations`).
- **The skill:** this repo is the skill. Read [SKILL.md](SKILL.md) and follow it; nothing needs
  installing into a skills folder. To use it from another repo's session, install the plugin
  (`/plugin marketplace add ChanMeng666/chanmeng-linkedin-post`, then
  `/plugin install chanmeng-linkedin-post@chanmeng-linkedin-post`), or attach this repo and
  read its `SKILL.md`.
- **Env var names:** `OPENAI_API_KEY`, only for the monkey route. Set it in the session's
  environment settings, never in a file that is committed.
- **Owner-gated:** posting (never done by an agent), a monkey generation the owner did not ask
  for in this session (it is a paid image-model call), and a release (a version bump and tag).
- **`output/` does not travel.** It is a local, gitignored workspace; anything final already
  lives in `chanmeng-marketing/assets/`, and a draft's visuals are re-rendered from the
  templates with the scripts in `scripts/`.
