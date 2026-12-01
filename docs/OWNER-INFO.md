# Owner Info — Chinmoy Sarkar

Confirmed by the owner on 2026-12-01. This is the source for `content/` when the site is built. Do not guess or replace these values.

## Public links and contact

| Item | Value |
|---|---|
| Public email | chinmoy6667@gmail.com |
| GitHub | https://github.com/chinmoy567 |
| LinkedIn | https://www.linkedin.com/in/chinmoy6667/ |
| Facebook | https://www.facebook.com/chinmoy.sarkar.127818 |
| Instagram | https://www.instagram.com/chinmoy66667/ |
| Site | https://chinmoysarkar.com |
| Repo | https://github.com/chinmoy567/Personal-Portfolio-Website |

Facebook and Instagram are personal accounts. Keep them in the content file but set `visible: false` unless the owner asks to show them.

## Still missing (use clearly marked placeholders until provided)

- Profile photo, resume PDF, project images
- Booking link for "Schedule a Meeting"
- Projects (rescue robot first), education details, skills, experience
- `CLOUDFLARE_API_TOKEN` / `CLOUDFLARE_ACCOUNT_ID` in GitHub secrets (owner sets these; never share in chat or commit)

## Owner requirement: everything editable without touching code

Every piece of content must be changeable without editing component code: text, images, links, projects, skills, section visibility and order. See `.claude/claude.md` (Content Rules).

## Design decisions (2026-12-01)

- Palette (from owner screenshot): `#131B2B`, `#2F4A63`, `#5B91A3`, `#CFEAE0`. Only these four colors. Full rules in `.claude/claude.md` (Design Rules).
- Not AI-looking; use the `unslop:unslop` skill (https://github.com/theclaymethod/unslop) for UI work.
- Animation: minimal, CSS-only, opacity/transform only, must not slow the site.
