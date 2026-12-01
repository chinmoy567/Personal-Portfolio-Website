# CLAUDE.md — chinmoysarkar.com Portfolio

Guidance for Claude Code when working in this repository.

## Project Goal

Build a fast, secure, professional personal portfolio for **Chinmoy Sarkar**, publicly available at **https://chinmoysarkar.com**. Anyone can visit and find it, so SEO, performance and accessibility matter. Hosting must stay **free** (no Hostinger hosting plan, no paid add-ons unless the owner explicitly chooses them).

## Repository Layout

```
.
├── CLAUDE.md                  # this file
├── .github/workflows/deploy.yml   # CI: lint → build → wrangler deploy (on push to main)
└── portfolio/                 # the Next.js app (run all npm commands here)
    ├── content/               # JSON data files (site.json, seo.json) — all editable content
    ├── src/app/               # App Router: layout.tsx, page.tsx, globals.css
    ├── src/components/        # Hero, About, Projects, Education, Skills, Contact, Footer, ...
    ├── src/lib/               # schema.ts (Zod validation), content.ts (typed loader)
    ├── public/                # Static assets (images, favicon, resume PDF, OG image)
    ├── next.config.ts         # output: "export" (static), images unoptimized
    └── wrangler.jsonc         # Cloudflare config, serves ./out
```

## Tech Stack

- **Next.js 16** (App Router) with **`output: "export"`** → fully static site in `portfolio/out`
- **React 19**, **TypeScript**, **Tailwind CSS 4**
- **Hosting:** Cloudflare (static assets via Wrangler), domain registered at Hostinger with DNS/nameservers on Cloudflare
- Do **not** rewrite to another framework. Keep the site static.

> **Important:** `portfolio/AGENTS.md` warns this Next.js version has breaking changes. Before writing Next.js code, read the relevant guide in `portfolio/node_modules/next/dist/docs/` and heed deprecation notices.

## Commands (run from `portfolio/`)

```bash
npm install        # install deps
npm run dev        # local dev server
npm run lint       # ESLint (CI runs this)
npm run build      # static export to ./out (CI runs this)
npx wrangler@4 deploy   # manual deploy (normally done by CI)
```

Before finishing any change: `npm run lint` and `npm run build` must pass.

## Deployment

- Push to `main` triggers `.github/workflows/deploy.yml`: `npm ci` → lint → build → `wrangler deploy`.
- Deploy runs only if the repo secret `CLOUDFLARE_API_TOKEN` is set (plus `CLOUDFLARE_ACCOUNT_ID`). Otherwise it is skipped.
- Custom domain `chinmoysarkar.com` is attached in Cloudflare; HTTPS is automatic.
- Static-only constraints: no API routes, no server actions, no `next/image` optimization, no middleware, no runtime server features. If a backend is ever needed, discuss cost and security first.

## Content Rules

- Keep personal content in `portfolio/content/site.json` and `portfolio/content/seo.json`, not hard-coded across components. Content is validated at build time by Zod schemas in `src/lib/schema.ts`.
- **Owner requirement: every piece of content must be editable without changing component code.** That means all text, images, links, projects, skills, experience, section visibility and order. Components only render data; they never contain personal facts, URLs, image paths or copy.
- Content lives as JSON files in `portfolio/content/` and images in `portfolio/public/`. The owner edits a file or replaces an image and nothing else. Images are referenced by path from the data, with `alt` text in the data too.
- Owner facts and confirmed links live in `docs/OWNER-INFO.md`; use them as the source and keep them in sync.
- Do not invent facts, employers, projects, metrics or testimonials. Ask the owner or use clearly marked placeholders.
- Typical sections: Hero, About, Skills, Projects, Experience, Contact, footer with social links.

## Performance Guidelines

- Prefer static, server-rendered components; add `"use client"` only when interactivity requires it.
- Avoid heavy libraries and animations; keep JS minimal.
- Resize images to displayed size; prefer WebP/AVIF; lazy-load below-the-fold images; always set `width`/`height` to prevent layout shift.
- Minimal fonts (use `next/font` self-hosting, few weights); no unnecessary third-party scripts.
- Target Lighthouse ≥ 90 on Performance, Accessibility, Best Practices and SEO, tested on mobile.

## SEO & Discoverability

- Set proper `metadata` in `layout.tsx`: title, description, canonical URL (`https://chinmoysarkar.com`), Open Graph and Twitter cards, and an OG image.
- Use semantic HTML (`header`, `main`, `section`, `footer`), one `h1` per page, ordered headings.
- Add `robots.txt` and `sitemap.xml` (static, via App Router `robots.ts` / `sitemap.ts` with `export const dynamic = "force-static"`).
- Add JSON-LD `Person` structured data.
- Descriptive `alt` text on all images; meaningful link text.

## Accessibility & Responsive Design

- Mobile-first layout; verify at ~360px, tablet and desktop.
- Sufficient color contrast, visible focus states, keyboard-navigable nav, `prefers-reduced-motion` respected, support for light/dark if added.

## Security Rules

- **Never** put API keys, tokens, passwords or private data in frontend code or the repo. Secrets live only in GitHub Actions secrets / Cloudflare.
- Do not commit `.env*` files or `.claude/settings.local.json`.
- Keep dependencies updated; review `npm audit` results.
- Contact form (if added): use a third-party form service or a `mailto:` link rather than a custom server; protect against spam (e.g. Cloudflare Turnstile).
- Use `rel="noopener noreferrer"` on external links opened in new tabs.

## Code Style

- TypeScript strict; no `any` without reason.
- Small, focused components in `src/components/`; Tailwind utility classes for styling.
- Match existing conventions before introducing new patterns; don't add dependencies without a clear need.

## Git Workflow

- Work on `main` or feature branches.
- **After every change, however small or simple (a typo, a copy tweak, a style fix), commit it and then push it immediately.** Do not batch unrelated changes and do not wait to be asked. One logical change = one commit = one push.
- Sequence: run the checks that apply (`npm run lint` / `npm run build` once the app exists), `git add` only the files you changed (no `git add -A`), `git commit`, then `git push`.
- If a check fails, fix it before committing. If a push is rejected, `git pull --rebase` and push again; never force-push to `main`.
- Clear conventional-style messages (`feat:`, `fix:`, `docs:`, `chore:`).
- Never commit secrets, `node_modules`, `.next`, or `out`.

## Engineering Standard

Build and review this site as a **senior software engineer with 15 years of experience** who has shipped many production sites like it would. This describes the quality of the work, not the content of the site.

- Choose the simplest design that meets the requirements; avoid cleverness, speculative abstractions and unnecessary dependencies.
- Treat performance, accessibility, SEO and security as built-in requirements, not a final polish pass.
- Write typed, small, readable, well-named components with one clear job; keep content in `portfolio/content/` JSON files.
- Verify before claiming done: lint, build, and check the result at mobile and desktop widths.
- Content stays truthful. The owner's real background (see `docs/PRD.md`) is what the site presents. Never inflate years of experience, titles, employers, projects or metrics to match the engineering standard above.

## Cost Notes

- Cloudflare free plan only; the Hostinger domain renewal is the only recurring cost.
- Check Cloudflare's current free-plan limits before relying on new features.

## Open Items / Next Steps

- [x] Set up content system in `portfolio/content/` with Zod validation
- [x] Add `robots.ts`, `sitemap.ts`, OG image, JSON-LD Person, favicon
- [x] Create `.github/workflows/deploy.yml` and `wrangler.jsonc`
- [ ] Replace placeholder content in `portfolio/content/site.json` with real details (projects, education, skills)
- [ ] Add profile photo, project screenshots, and resume PDF to `portfolio/public/`
- [ ] Add booking URL (Cal.com or similar) to `portfolio/content/site.json`
- [ ] Replace OG image SVG with a proper PNG/JPG (1200×630)
- [ ] Set `CLOUDFLARE_API_TOKEN` / `CLOUDFLARE_ACCOUNT_ID` in GitHub secrets
- [ ] Confirm `chinmoysarkar.com` custom domain + HTTPS active in Cloudflare
- [ ] Submit site to Google Search Console and submit the sitemap
- [ ] Run Lighthouse on mobile and fix any issues below 90

## Design Rules (owner-mandated)

### Color palette — use ONLY these four colors
Sampled from the owner's palette screenshot. No other colors anywhere (no extra accents, no default Tailwind palette colors, no gradients to other hues, no pure black or white). Tints are allowed only as opacity of these four.

| Token | Hex | Suggested use |
|---|---|---|
| `--color-ink` | `#131B2B` | Page background / darkest text on light |
| `--color-navy` | `#2F4A63` | Cards, surfaces, borders |
| `--color-teal` | `#5B91A3` | Links, buttons, accents |
| `--color-mint` | `#CFEAE0` | Primary text on dark, light surfaces |

Define them once as CSS variables / Tailwind theme tokens in `globals.css` and reference only the tokens. Check text contrast (WCAG AA) for every pairing; e.g. teal on ink is fine for large text and links, navy on ink is for surfaces and borders, not body text.

### No AI-generated look
- Never produce generic "AI slop" UI: purple/blue gradients, glows, gradient text, glossy blobs, emoji as icons or labels, "New ✨" badges, uppercase tracked micro-labels everywhere, pulsing elements, uneven spacing, stock hero cards.
- Use the `unslop:unslop` skill (https://github.com/theclaymethod/unslop) when building and reviewing every UI change. It is installed as a plugin skill. Follow its order: direction, spacing, color, icons, copy, type, layout, details, motion.
- Copy must read like a real person wrote it, not marketing filler.

### Animation — minimal and cheap
- Only what every developer normally uses: hover and focus transitions, a simple fade or small translate on scroll-in, smooth anchor scroll.
- Animate only `opacity` and `transform`, 150–300ms, ease-out. No layout-shifting animation, no animation libraries, no scroll-jacking, no parallax, no looping or autoplay motion.
- Pure CSS where possible; no JS animation. Must never hurt LCP, CLS, INP or the Lighthouse ≥ 90 targets.
- Respect `prefers-reduced-motion` (disable all non-essential motion).

## Installed Skills (`.claude/skills/`)

- `seo`: audit/fix meta, Open Graph, schema, sitemap, robots for static sites. Run before launch and after content changes.
- `frontend-design`, `web-design-guidelines`, `react-best-practices`: design, UI/accessibility and React/Next.js performance review.
- `unslop`: prose editing for copy. For UI polish use the plugin skill `unslop:unslop`.
- Precedence: the Design Rules above (four-color palette, minimal animation) override any skill advice. Each skill folder has a `SOURCE.md` with its origin.
- No skill can guarantee a top search ranking; rankings also depend on real content, backlinks and time.
