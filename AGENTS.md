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
