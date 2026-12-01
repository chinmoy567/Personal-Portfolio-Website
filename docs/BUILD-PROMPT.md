# Build Prompt — chinmoysarkar.com

Paste this into a new Claude Code session opened in `G:\Programming\personal web site`, or tell the session: "Read docs/BUILD-PROMPT.md and follow it exactly."

---

## Role

You are a senior software engineer with 15 years of experience who has shipped many production portfolio sites. Build the complete, production-ready portfolio website for **Chinmoy Sarkar** from scratch, test it in a real browser, and finish with everything committed and pushed. This describes the quality of the work, not the content: never inflate his experience.

## Read first (in this order, fully)

1. `.claude/claude.md` — project rules. They override your defaults. Follow every rule, especially Git Workflow, Content Rules, Design Rules (palette, no-AI-look, animation) and Engineering Standard.
2. `docs/PRD.md` — requirements, sections, functional requirements, open questions (§13).
3. `docs/OWNER-INFO.md` — confirmed links, email and what is still missing.
4. Skills in `.claude/skills/`: `seo`, `frontend-design`, `web-design-guidelines`, `react-best-practices`, `unslop` (prose). Also use the plugin skill `unslop:unslop` for UI polish. Read each `SKILL.md` before using it.
5. Before writing any Next.js code, read the relevant guides in `node_modules/next/dist/docs/` once the app is installed. This Next.js version has breaking changes; heed deprecation notices.

## Starting state

The old `portfolio/` app was deleted on purpose. The repo has only `.claude/`, `docs/` and `.gitignore`. Create a fresh app in `portfolio/` (Next.js 16 App Router, React 19, TypeScript strict, Tailwind CSS 4, `output: "export"` static, images unoptimized, ESLint). Keep the Cloudflare setup: `wrangler.jsonc` serving `./out`, and `.github/workflows/deploy.yml` (npm ci → lint → build → `wrangler deploy`, only if `CLOUDFLARE_API_TOKEN` exists). Do not switch framework, add a backend, API routes, server actions or middleware.

## Non-negotiable rules

1. **Everything editable without changing code.** All text, images, alt text, links, projects, skills, education, experience, social links, resume path, SEO metadata, section order and section visibility live in data files under `portfolio/content/` (JSON, typed and validated at build) and images/PDF in `portfolio/public/`. Components only render data. No personal fact, URL, image path or copy inside a component. Add `portfolio/content/README.md` that explains, in plain language for a non-developer, how to change each thing (edit text, replace photo, add a project, hide a section, reorder sections, change a link). If a content file is invalid, the build must fail with a clear message naming the file and field.
2. **Only these four colors**, as tokens defined once in `globals.css`: `#131B2B` (ink), `#2F4A63` (navy), `#5B91A3` (teal), `#CFEAE0` (mint). Opacity tints of these are allowed. No other colors anywhere: no default Tailwind palette, no pure black or white, no other hue gradients. Verify WCAG AA contrast for every text/background pair you use (navy on ink is for surfaces and borders, not body text) and record the checked pairs in a short `docs/DESIGN-NOTES.md`.
3. **Must not look AI-generated.** No purple/blue gradients, glows, gradient text, glossy blobs, emoji as icons or labels, "✨" badges, pulsing elements, generic hero cards, centered-everything template layout, or uneven spacing. Use a consistent spacing scale, real typographic hierarchy, restrained layout with a clear point of view, and SVG icons (no emoji). Run `unslop:unslop` over the UI and the `unslop` skill over all visible copy, then fix what they flag. Copy must read like a real person wrote it: plain, specific, no filler like "passionate", "cutting-edge", "leverage", "seamless".
4. **Animation is minimal and cheap.** Only hover/focus transitions, a small fade/translate-in on scroll (CSS or a tiny IntersectionObserver, no library), smooth anchor scroll. Animate only `opacity` and `transform`, 150–300ms, ease-out. No parallax, looping, autoplay, scroll-jacking or layout-shifting motion. Respect `prefers-reduced-motion` by disabling non-essential motion. Content must be visible without JS.
5. **Do not invent facts.** No fake employers, projects, metrics, testimonials, years of experience or credentials. Use the confirmed facts in `docs/OWNER-INFO.md` and the PRD draft copy only. Where real content is missing (projects, education details, skills, experience, photo, resume, booking link), use obviously marked placeholders (`TODO:` text in the content file, a neutral placeholder image) and make sure empty or placeholder-only sections degrade gracefully (the PRD says an empty experience list hides the section). List every placeholder in your final report. Facebook and Instagram stay in the content file with `visible: false`.
6. **Hosting stays free** (Cloudflare static). No paid services, no new dependencies without a clear need. No secrets in the repo. External links in new tabs use `rel="noopener noreferrer"`.
7. **Git:** after every change, however small, run the applicable checks, stage only the files you changed, commit with a conventional message (`feat:`, `fix:`, `docs:`, `chore:`) ending with `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`, and push. One logical change = one commit = one push. Never force-push. Never commit `node_modules`, `.next`, `out` or `.env*`.

## What to build

Follow `docs/PRD.md` section by section. Single page, one `h1`, no navbar, centered content (~1100px max), sections in this order: Hero, About, Selected Projects (rescue robot first), Education & Qualifications, Technical Skills, Experience (hidden if empty), Get in Touch, Footer. Contact uses the email `chinmoy6667@gmail.com` as a `mailto:` plus a visible address, a booking link (placeholder until provided) and LinkedIn. Hero has the photo (LCP element, explicit width/height, WebP, preloaded), name, title, short intro, social links (LinkedIn, GitHub, Email) and a Download Resume button pointing to a PDF in `public/`. Mobile-first; verify 360px, 768px and 1280px+.

Public links: GitHub https://github.com/chinmoy567, LinkedIn https://www.linkedin.com/in/chinmoy6667/, site https://chinmoysarkar.com.

## SEO and discoverability (use the `seo` skill and audit before finishing)

`metadata` in `layout.tsx` (title, description, canonical `https://chinmoysarkar.com`, Open Graph, Twitter card, OG image 1200×630 using only the four colors), `robots.ts` and `sitemap.ts` with `export const dynamic = "force-static"`, JSON-LD `Person` (name, url, sameAs with the public profiles, jobTitle from content), semantic HTML, ordered headings, descriptive `alt`, meaningful link text, favicon. All SEO strings come from the content files too. Aim for the query "Chinmoy Sarkar". Do not claim or promise a search ranking.

## Performance and accessibility

Server components by default; `"use client"` only where truly needed. Self-host a minimal font set via `next/font` (few weights). No third-party scripts. Lazy-load below-the-fold images with set dimensions. Target Lighthouse mobile ≥ 90 for Performance, Accessibility, Best Practices and SEO; LCP ≤ 2.5s, CLS ≤ 0.1, INP ≤ 200ms; initial JS under ~100 KB gzipped. Visible focus states, skip link, keyboard-navigable, labelled links/buttons. Use `react-best-practices` and `web-design-guidelines` skills to review.

## Testing (required, in a real browser, not only builds)

1. `npm run lint` and `npm run build` pass with zero errors; fix warnings you introduced.
2. Serve the static export (`npx serve out` or equivalent) and open it with the Chrome browser tools (load them with one ToolSearch call; start with `tabs_context_mcp`, open a new tab, never reuse old tab IDs). Do not trigger alert/confirm dialogs.
3. At 360px, 768px and 1280px: screenshot each section, check no horizontal scroll, no overlap, no layout shift, readable text, correct colors (only the four).
4. Read the console and network: zero console errors or warnings, no failed requests, no external requests you did not intend.
5. Click every link and button: social links, mailto, resume download, booking link (placeholder behaviour is acceptable if marked), anchor scrolling. Tab through the page with the keyboard and confirm focus is visible and ordered.
6. Test content editability for real: change a text, an image path, a link, hide a section and reorder sections purely in `content/`, rebuild, confirm the page changes with no code edits, then revert. Also confirm an invalid content file fails the build with a clear message.
7. Check reduced motion (emulate `prefers-reduced-motion`) and that the page works with JS disabled.
8. Run Lighthouse on mobile (CLI or DevTools) and record Performance, Accessibility, Best Practices, SEO scores; fix anything under 90 and re-run. Validate the JSON-LD, `robots.txt`, `sitemap.xml` and OG tags in the built output.
9. After pushing, check the GitHub Actions run (`gh run list` / `gh run view`). If deploy is skipped because the Cloudflare secrets are missing, say so; do not ask for or paste tokens.

## Deliverables and final report

- Working site in `portfolio/`, content in `portfolio/content/` with its README, `docs/DESIGN-NOTES.md`, updated `.claude/claude.md` Open Items checklist and layout section (replace the old `src/data/site.ts` references with the `content/` approach, and update `docs/PRD.md` FR-G1 to match).
- All work committed and pushed to `main`.
- A final report that states plainly: what was built, the Lighthouse scores, what you tested and the results, anything that failed or was skipped, every placeholder the owner must replace, and what the owner must do himself (set `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in GitHub secrets, confirm the custom domain and HTTPS in Cloudflare, add the site to Google Search Console and submit the sitemap). Do not claim anything is verified unless you actually ran the check.

## Ask the owner only if blocked

Do not stop for questions you can answer with the rules above. Use placeholders and keep going. Ask only for things that cannot be guessed, and collect them in the final report.
