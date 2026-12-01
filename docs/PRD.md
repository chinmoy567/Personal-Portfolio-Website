# PRD — chinmoysarkar.com Personal Portfolio

| | |
|---|---|
| **Owner** | Chinmoy Sarkar |
| **Status** | Draft v1 — awaiting owner review of open questions (§13) |
| **Date** | 2026-12-01 |
| **Site** | https://chinmoysarkar.com |

---

## 1. Summary

A fast, secure, single-page portfolio that presents Chinmoy Sarkar as a Computer Science & Engineering graduate and software developer. It must let a recruiter, hiring manager or potential client understand **who he is, what he has built, and how to contact him** within about 30 seconds. Hosting stays on the free Cloudflare plan; the only recurring cost is domain renewal.

## 2. Goals & Non-Goals

### Goals
1. Convert visitors into contacts (email or booked meeting) and resume downloads.
2. Showcase real projects, led by the rescue robot project, with evidence (screenshots, repo links, demos).
3. Rank for the owner's name ("Chinmoy Sarkar") and appear well in link previews (LinkedIn, WhatsApp, Slack).
4. Meet Lighthouse ≥ 90 on Performance, Accessibility, Best Practices and SEO (mobile).
5. Keep **all** content editable with no code changes: text, images, links, projects, skills, section order and visibility. Content lives in data files (`content/`) and `public/`; owner details are recorded in `docs/OWNER-INFO.md`. Whether editing happens by file or through a browser editor is an open question (§13).

### Non-Goals
- Blog, CMS, login, comments, analytics dashboards.
- Backend, API routes, server actions, database (static export only).
- Custom contact form (a `mailto:` link and a booking link replace it).
- Multi-language support, dark/light toggle (see §13; optional later).
- Page-to-page navigation (single page only).

## 3. Target Audience & Use Cases

| Persona | Need | Success path |
|---|---|---|
| Recruiter / hiring manager | Quick skim: role, skills, projects, resume | Hero → Download Resume / Projects |
| Technical interviewer | Depth on projects and tech | Projects → GitHub links |
| Freelance client | Can he do this, and how do I reach him? | Projects → Get in Touch |
| Peer / academic contact | Background and credentials | About, Education |

Traffic is expected mostly from LinkedIn, resumes and CVs, and search. A large share will be on mobile, so mobile-first is mandatory.

## 4. Success Metrics

| Metric | Target |
|---|---|
| Lighthouse (mobile) Perf / A11y / BP / SEO | ≥ 90 each |
| LCP / CLS / INP | ≤ 2.5 s / ≤ 0.1 / ≤ 200 ms |
| Initial JS shipped | As low as possible; target < 100 KB gzipped |
| Contact CTA clicks (resume, email, meeting) | Tracked if privacy-friendly analytics is approved (§13) |
| Google indexing of the homepage | Within 2 weeks of launch |
| Cost | $0 hosting |

## 5. Scope & Information Architecture

Single page, one `h1`, **no navbar**, content centered with a max width of about 1100px. Section order:

1. **Hero**
2. **About Me**
3. **Selected Projects** (the only projects section; no duplicate "Projects" block)
4. **Education & Qualifications**
5. **Technical Skills**
6. **Experience**
7. **Get in Touch**
8. **Footer**

> Decision: ordering follows the owner's brief. Projects come before Education and Experience because they are the strongest proof of ability for a recent graduate. If real experience later outweighs projects, swap the two sections in `page.tsx` (see §13).

## 6. Functional Requirements

Priority: **P0** launch-blocking, **P1** should have, **P2** nice to have.

### 6.1 Hero (P0)
- FR-H1: Two-column layout on ≥ `md`: photo left, text right. Stack on mobile with photo on top.
- FR-H2: Contents, in order: name (`h1`: "Chinmoy Sarkar"), professional title, short intro (2–3 sentences), social links (LinkedIn, GitHub, Email), **Download Resume** button.
- FR-H3: Resume button links to a static PDF in `public/` and uses the `download` attribute. Label includes file type/size if practical (e.g. "Download Resume (PDF)").
- FR-H4: Photo is the LCP element. It must be preloaded or priority-loaded, have explicit `width`/`height`, and be WebP/AVIF at no more than 2× display size.
- FR-H5: Social links are icon + visible or accessible text label; external links use `target="_blank" rel="noopener noreferrer"`.
- Draft copy (owner to confirm): *"I'm a Computer Science and Engineering graduate interested in software development and building practical applications. I enjoy solving problems, learning new technologies, and developing reliable software."*

### 6.2 About Me (P0)
- FR-A1: 1–3 short paragraphs: who he is, CSE background, interests, what he is currently learning or building.
- FR-A2: Must not repeat hero wording.
- FR-A3: Optional "Currently learning" tag list (P2).

### 6.3 Selected Projects (P0)
- FR-P1: Responsive grid: 2 columns on ≥ `md`, 1 on mobile. Cards of equal visual weight.
- FR-P2: Each card: title, image/screenshot, short description (≤ ~200 chars), technology tags, GitHub link, optional Live Demo link (rendered only if present).
- FR-P3: **Rescue robot project is first.** The rest are ordered by the `order` field in data.
- FR-P4: Images: fixed aspect ratio, `loading="lazy"` (except any above-the-fold), meaningful `alt`, explicit dimensions.
- FR-P5: Hover effect only (subtle lift or border); no required hover for information on touch devices.
- FR-P6: Target 4 projects at launch; the layout must handle 2–8 without changes.
- FR-P7: Whole-card clickability is not required. Links must be explicit with descriptive text ("View source on GitHub", not "Link").

### 6.4 Education & Qualifications (P0)
- FR-E1: Simple vertical timeline or cards, newest first.
- FR-E2: Fields: degree, institution, graduation year (or expected), CGPA (optional, owner's choice), achievements/coursework (optional list).
- FR-E3: Also holds certifications if any (P1).

### 6.5 Technical Skills (P0)
- FR-S1: Grouped by category: Languages, Frontend, Backend, Databases, Tools & Platforms. Categories are data-driven and can be added.
- FR-S2: Rendered as plain text chips/tags, not proficiency bars or percentage meters (these are subjective and add no value).
- FR-S3: List **only technologies the owner actually uses**. No padding.

### 6.6 Experience (P0 if any exists, otherwise hidden)
- FR-X1: Entries: title, company, date range, 2–4 bullet responsibilities/results, optional link.
- FR-X2: Freelance/client work and internships are valid entries.
- FR-X3: If the experience array is empty, the section is not rendered at all (no empty heading). This is a graceful fallback for fresh-graduate profiles.

### 6.7 Get in Touch (P0)
- FR-C1: Heading "Let's Work Together" with the message: *"Have a project in mind, want to discuss an opportunity, or just want to connect? Feel free to reach out."*
- FR-C2: Two primary actions: **Schedule a Meeting** (external booking URL, new tab) and **Send Me an Email** (`mailto:` to the professional address).
- FR-C3: LinkedIn link repeated as a secondary action (P1).
- FR-C4: The email address is visible as text for copy-paste, not only behind the button.
- FR-C5: Spam note: the address appears in the static HTML, so use a dedicated portfolio alias and rely on Cloudflare Email Routing/spam filtering (§9).

### 6.8 Footer (P0)
- Copyright line with year, social links, no extra navigation. "Back to top" link (P2).

### 6.9 Cross-cutting
- FR-G1: All personal content lives in `content/site.json` and `content/seo.json`, validated at build time by Zod schemas in `src/lib/schema.ts`. Components contain no hard-coded personal facts.
- FR-G2: Skip-to-content link for keyboard users even without a navbar (P1).
- FR-G3: Smooth scroll only if `prefers-reduced-motion` is not set (and not needed without a navbar).
- FR-G4: Custom 404 page (`not-found.tsx`) that links back home (P1).

## 7. Content Requirements (owner inputs)

Do **not** invent anything. Placeholders must be visibly marked (`TODO`) in data and block deploy if any remain (see §11 CI check, P1).

| Item | Needed from owner | Spec |
|---|---|---|
| Professional photo | Yes | Square or 4:5, ≥ 800px, WebP/AVIF + JPEG fallback |
| Professional title | Yes | e.g. "Software Developer", confirm exact wording |
| Intro + About copy | Review draft | Matches real experience and goals |
| Resume PDF | Yes | < 500 KB, text-selectable (not scanned) |
| Projects (×4) | Title, description, tech, GitHub URL, demo URL, screenshot | Rescue robot first; image 1200×750 (16:10) |
| Education | Degree, university, year, CGPA (optional), achievements | |
| Skills | Honest list per category | |
| Experience | Roles, dates, responsibilities | Or confirm none |
| Contact | Professional email, booking URL (Cal.com / Calendly / Google Calendar), LinkedIn URL, GitHub URL | |
| OG image | Generated by us from name + title + photo | 1200×630 |

## 8. Design Requirements

- **Layout:** centered column, `max-w` ≈ 1100px (hero) / ≈ 720px (text blocks for readable line length), horizontal padding 16px mobile / 24px+ desktop.
- **Spacing:** consistent vertical rhythm, 80–128px between sections on desktop and 56–80px on mobile; use one spacing scale.
- **Typography:** one font family via `next/font` self-hosting, 2–3 weights max. Body ≥ 16px, line-height ≥ 1.5.
- **Color:** a restrained palette with one accent. Text contrast ≥ 4.5:1 (WCAG AA), UI components ≥ 3:1.
- **Motion:** hover/focus transitions only (≤ 200ms). No scroll-triggered animation or parallax. Respect `prefers-reduced-motion`.
- **Breakpoints:** verified at 360px, 768px and 1280px+. No horizontal scroll at 320px.
- **Visual style:** clean and professional; heading hierarchy conveys structure. Avoid generic AI-template tells (gradient text, glow effects, emoji as icons).

## 9. Non-Functional Requirements

### Performance
- Static export, server components by default. `"use client"` only where needed; none are expected at launch.
- No third-party scripts at launch. No animation libraries.
- Images resized to displayed size, lazy-loaded below the fold, dimensions set.
- Static assets cached by Cloudflare. Long-lived cache for hashed `/_next/static/*`.

### Accessibility (WCAG 2.2 AA)
- Semantic landmarks (`header`/`main`/`section`/`footer`), ordered headings (one `h1`, then `h2` per section, `h3` per card).
- Each `section` is labelled by its heading (`aria-labelledby`).
- Visible `:focus-visible` outlines, full keyboard operability, touch targets ≥ 44px.
- Icon-only links have an accessible name. Decorative SVGs are `aria-hidden`.
- Every image has descriptive `alt` text, or `alt=""` if decorative.

### SEO
- `metadata` in `layout.tsx`: title, description, canonical `https://chinmoysarkar.com`, Open Graph, Twitter card, OG image.
- `robots.ts` and `sitemap.ts` (both `dynamic = "force-static"`).
- JSON-LD `Person` (name, url, jobTitle, sameAs for LinkedIn/GitHub, image, alumniOf).
- Favicon + Apple touch icon + web manifest (P1).
- `lang="en"` on `<html>`.

### Security & Privacy
- No secrets, tokens or private data in the repo or frontend. No `.env*` committed.
- External links use `rel="noopener noreferrer"`.
- Security headers via a Cloudflare static `_headers` file (P1): `Content-Security-Policy` (self only, plus the booking domain if embedded, which it is not), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `X-Frame-Options`/`frame-ancestors 'none'`. Test that Next's inline bootstrap scripts still work with the CSP (may require hashes or `'unsafe-inline'` for scripts — verify, don't assume).
- HTTPS enforced (Cloudflare "Always Use HTTPS", HSTS enabled after launch verification).
- Phone number and home address are **never** published.
- Run `npm audit` before each release and keep dependencies current.

### Browser Support
Last 2 versions of Chrome, Edge, Firefox, Safari (desktop and iOS), Chrome Android. No IE.

### Reliability / Ops
- Zero-runtime-dependency hosting: static files on Cloudflare's CDN.
- Deploys are atomic via `wrangler deploy`. Rollback = redeploy previous commit (or Cloudflare version rollback).

## 10. Technical Approach

Constraints from `CLAUDE.md` apply: Next.js 16 App Router with `output: "export"`, React 19, TypeScript strict, Tailwind CSS 4. Read the relevant guide in `portfolio/node_modules/next/dist/docs/` before writing Next.js code, because this version has breaking changes.

### Structure
```
portfolio/src/
├── app/
│   ├── layout.tsx          # metadata, fonts, JSON-LD
│   ├── page.tsx            # composes sections
│   ├── globals.css
│   ├── robots.ts
│   ├── sitemap.ts
│   ├── not-found.tsx
│   └── opengraph-image / static og.png
├── components/
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Projects.tsx  (+ ProjectCard.tsx)
│   ├── Education.tsx
│   ├── Skills.tsx
│   ├── Experience.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   ├── Section.tsx         # shared wrapper (heading, spacing, aria)
│   └── Icons.tsx
└── data/site.ts            # typed single source of truth
```
- **Remove `Nav.tsx`** and any nav usage, since the design is navbar-free.
- Existing scaffolding assets (`next.svg`, `vercel.svg`, etc.) are removed from `public/`.

### Data model (`site.ts`, sketch)
```ts
export interface Project {
  title: string; description: string; image: { src: string; alt: string; width: number; height: number };
  tech: string[]; github: string; demo?: string;
}
export interface Education { degree: string; institution: string; year: string; cgpa?: string; highlights?: string[] }
export interface Experience { role: string; company: string; start: string; end: string | "Present"; bullets: string[]; url?: string }
export interface SkillGroup { category: string; items: string[] }
export interface SiteData {
  name: string; title: string; intro: string; about: string[];
  photo: { src: string; alt: string; width: number; height: number };
  resumeUrl: string; email: string; bookingUrl: string;
  social: { linkedin: string; github: string };
  projects: Project[]; education: Education[]; skills: SkillGroup[]; experience: Experience[];
}
```

### Build & Deploy
- CI per `.github/workflows/deploy.yml`: `npm ci` → `npm run lint` → `npm run build` → `wrangler deploy` on push to `main`. Requires `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` secrets.
- Add (P1): a Lighthouse CI step or a manual checklist run on the preview URL before the first public launch.

## 11. Acceptance Criteria (Definition of Done)

- [ ] All P0 requirements in §6 implemented, with no placeholder/`TODO` content visible.
- [ ] Layout verified at 360px, 768px and 1280px: no overflow, hero stacks correctly on mobile.
- [ ] `npm run lint` and `npm run build` pass; `out/` contains `index.html`, `robots.txt`, `sitemap.xml`.
- [ ] Lighthouse mobile ≥ 90 in all four categories on the deployed URL.
- [ ] Keyboard-only walkthrough works; axe (or equivalent) reports no serious/critical issues.
- [ ] Resume PDF downloads; `mailto:` opens a draft to the correct address; booking link works; GitHub/LinkedIn links resolve.
- [ ] Link preview renders correctly (LinkedIn Post Inspector / opengraph.xyz).
- [ ] Rich results test passes for JSON-LD `Person`.
- [ ] `https://chinmoysarkar.com` serves over HTTPS; `www` redirects to apex (or vice versa) with a single canonical.
- [ ] Site submitted to Google Search Console and sitemap accepted.
- [ ] No secrets in repo; `npm audit` shows no high/critical issues.

## 12. Delivery Plan

| Phase | Work | Output |
|---|---|---|
| 0. Repo hygiene | Resolve working-tree state (see §14), remove template assets and Nav | Clean baseline commit |
| 1. Foundations | Data model, `Section` wrapper, fonts, color tokens, layout metadata | Skeleton page |
| 2. Sections | Hero → About → Projects → Education → Skills → Experience → Contact → Footer | Complete page with real or placeholder content |
| 3. SEO & polish | robots, sitemap, JSON-LD, OG image, favicon, 404, headers | Discoverable site |
| 4. Content | Owner supplies photo, resume, projects, copy; we swap placeholders | Launch-ready content |
| 5. QA & launch | Lighthouse, a11y, cross-browser, deploy, Search Console | Live site |

Phases 1–3 can proceed with clearly marked placeholders. Phase 4 is the critical path and depends on the owner.

## 13. Open Questions (owner to answer)

1. **Professional title** exactly as it should read (e.g. "Software Engineer", "Full-Stack Developer", "Robotics & Software Developer")?
2. **Do you have any professional experience** (internship, freelance)? If not, hide the section. Should Education come before Experience in that case?
3. **Booking tool and URL** (Cal.com free tier is a good fit), and which professional email address to use? A new alias via Cloudflare Email Routing avoids exposing a personal Gmail.
4. **Projects:** the final list of four, with repo links and whether any has a live demo or video. For the rescue robot, a short demo GIF/video would strengthen the page; the site can embed a YouTube link rather than host the video.
5. **CGPA:** show or hide?
6. **Dark mode:** launch light-only (recommended) or support system preference?
7. **Analytics:** none (recommended), or privacy-friendly Cloudflare Web Analytics (free, no cookies)?
8. **Section order:** keep Projects before Education/Experience as specified?
9. **www handling:** redirect `www` → apex?

## 14. Risks & Assumptions

| Risk / Assumption | Mitigation |
|---|---|
| Content delays block launch | Build with marked placeholders; CI check fails if `TODO` strings remain on `main` before launch |
| Fabricated or inflated content harms credibility | Only owner-supplied facts, per project rules |
| Public email is scraped by spammers | Dedicated alias, provider spam filtering, no form, the address can be swapped without a site rebuild of logic |
| Next.js 16 breaking changes | Read bundled docs in `node_modules/next/dist/docs/` before coding |
| Strict CSP breaks Next's inline scripts | Test CSP on a preview deployment before enabling it in production |
| Large hero photo hurts LCP | Compress, serve at display size, priority-load |
| **Git working tree shows all tracked project files as deleted (` D`)** | Must be resolved before any work: confirm whether the files still exist on disk (likely a moved/renamed folder or a partial checkout) and restore with `git restore .` if intended. **Do not commit until understood.** |
| Free-plan limits change | Re-check Cloudflare free-tier limits before launch (a static site is far below any limit today) |

## 15. Future Enhancements (out of scope for v1)

Dark mode, a blog/notes section, project detail pages, testimonials (only real ones), a Turnstile-protected contact form via a third-party service, a Lighthouse CI gate, and an i18n option.
