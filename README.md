# BackSkill website (v1)

Marketing and lead-generation site for **BackSkill**, an international skilled-worker recruitment service for employers in DACH, the Nordics and the Baltics.
Master line: *The skill that backs your operation.* · *Fachkräfte, die Ihren Betrieb tragen.* · *Kompetensen som säkrar din drift.*

- **Stack:** [TanStack Start](https://tanstack.com/start) (React 19, SSR, Vite 8) + [Astryx](https://astryx.atmeta.com/) design system (`@astryxdesign/core` 0.7, theme-neutral, pinned) + Nitro Node server output.
- **Spec:** [`docs/prd.md`](docs/prd.md) is the product requirements document; [`docs/spec.json`](docs/spec.json) and [`docs/spec.html`](docs/spec.html) hold the full content/SEO spec; [`docs/competitor-teardown.html`](docs/competitor-teardown.html) is the market research it is based on.
- **Deploy:** hand [`HANDOVER.md`](HANDOVER.md) to the deploying agent (step-by-step brief + `scripts/smoke.sh`); reference in [`DEPLOY.md`](DEPLOY.md) (Docker Compose + Caddy with automatic HTTPS on a VPS).

## Commands

```bash
npm ci
npm run dev            # http://localhost:3000
npm run check          # typecheck + content QA (titles, meta, H1, links, facts)
npm run build          # → .output/ (self-contained Node server, no node_modules needed)
npm start              # node .output/server/index.mjs  (PORT, HOST, LEADS_DIR, LEAD_WEBHOOK_URL)
```

`STRICT_FACTS=1 npm run check:content` fails while any business fact is unconfirmed. Use it as the gate before the production launch.

## What is built

| Area | Status |
|---|---|
| Locales | Phase 1 live: `en` (x-default), `de-de`, `de-at`, `de-ch` (Swiss spelling, no ß), `sv-se`. Phase 2/3 (`nb-no`, `da-dk`, `fi-fi`, `et-ee`, `lv-lv`, `lt-lt`) configured but unpublished → 404, not in hreflang/sitemap |
| Pages | 32 page templates in EN; DE: home, how it works, healthcare, nurses, pricing, compare, calculator, recognition, about, book, legal; SV: home, nurses, pricing, book |
| Untranslated pages | Links from a locale fall back to the English page (`hreflang="en"` on the link); the local URL itself 404s (no English content under local URLs) |
| SEO | Per-page title/meta, canonical, reciprocal hreflang + x-default, Open Graph, JSON-LD (EmploymentAgency, WebSite, BreadcrumbList, Service/Article/CollectionPage/WebApplication, FAQPage), `/sitemap.xml` with xhtml alternates, `/robots.txt` (AI crawlers allowed, `ROBOTS_DISALLOW=1` for staging), `/llms.txt`, `/llms-full.txt` |
| URLs | Lowercase, trailing slash always (301 in app + Caddy), `/` → 301 `/en/`, never geo/IP redirects |
| Components | Header with mega menu + mobile drawer, market switcher, Astryx Button/Card/Badge/Stepper/Collapsible/Breadcrumbs/NumberInput/TextInput/TextArea, dossier visual, comparison and fact tables, FAQ (shared store), cost calculator, lead form, CTA band, footer |
| Leads | Server function → `$LEADS_DIR/leads.jsonl` (+ optional `LEAD_WEBHOOK_URL` JSON POST), honeypot, consent required |
| Not yet built | 24/7 voice/chat concierge (needs vendor: telephony + LLM with EU hosting), employer status page, CMS (content is file-based in `src/content`, same model as PRD §12), market guides, guides/glossary/case studies/corridor pages, cookie consent manager + analytics (no tracking is loaded today) |

## Themes (look and feel) and motion

A theme is CSS only: `data-bs-theme` on `<html>` plus a stylesheet in `src/themes/` that overrides BackSkill tokens (`--bs-*`) and Astryx tokens (`--color-*`, `--font-family-*`, `--radius-*`) and restyles existing classes. Motion is a separate layer (`data-bs-motion` on `<html>`, `src/themes/motion.css`), so any theme can run with or without animations. Markup, components and content are identical across themes.

| Theme | id | Notes |
|---|---|---|
| BackSkill default | `default` | Astryx neutral + green, Figtree |
| Theme 1 · Forest & lime | `nod` | Reference 1: forest/lime/coral, Inter Tight, pill buttons, inset panels, lime sphere. 8 KB CSS |
| Theme 2 · Pink & play | `spark` | Reference 2: hot pink/lavender/lime/black, centred hero, floating pill nav, pill + arrow-disc buttons, grey tiles, tilted colour cards, scalloped closing band, giant footer wordmark. 12 KB CSS. Turns on the Spark motion pack |
| Theme 3 | | Placeholder until the reference arrives |

**Spark motion pack** (`motion.css`, 7.5 KB, analysed from the reference video; the file header maps each effect to its timestamp):
intro overlay (at most every 12 h), hero entrance with nav drop-in, masked heading reveal, content fade-up on scroll, scroll-linked text fill on the big statement, sticky stacking tilted step cards, arrow-disc grow/shrink swap on button hover, card hover lift, FAQ open colour, spinning gradient ring on hero badges, hero "lens" curve on scroll-out, scallop rise.
Built with CSS keyframes, transitions and scroll-driven animations (`animation-timeline: view()`, Chrome/Edge 115+, Safari 26+). Browsers without it show the content fully, unanimated. Everything is off under `prefers-reduced-motion`. No animation library, no scroll listeners; the only JS is a few lines in the existing boot script that flag the intro.

- **Preview:** the floating button (bottom right) switches themes, toggles animations on any theme and replays the intro; `?theme=spark` on any URL makes a shareable preview link.
- **Use the motion on your own pages:** it keys off existing classes (`.hero-first`, `.band h2`, `.cards`, `.steps`, `.faq`, `.cta-band`, `.cta-pair`), so new pages built from the same blocks animate automatically. Colours come from `--m-*` variables a theme can set.
- **Add a theme:** `src/themes/<id>.css` with selectors under `[data-bs-theme="<id>"]`, link it in `src/routes/__root.tsx`, add it to `src/themes/registry.ts` (with `motion: 'spark'` or `''`).
- **Remove the picker:** delete `<ThemePicker />` in `__root.tsx` (or build with `VITE_THEME_PICKER=0`), then ship the choice with `VITE_DEFAULT_THEME=<id>` and `VITE_DEFAULT_MOTION=spark|''`. Unlink unused theme stylesheets.

## Component library

Reusable components saved from the Spark references (`src/components/*`, styles in `src/components.css`, all theme-aware). Preview every one at **`/en/component-library/`** (noindex, not in the sitemap or menus; sample content only).

| Component | Block / config | Status |
|---|---|---|
| Mega menu | `src/content/nav.ts` (intro, items with icon + description, promo card) | **Live** in the header (desktop); mobile keeps the drawer |
| Scrolling logos | block `marquee` (`items`: text or `{ src, alt }`) | **Live** on home, section 2 (markets as wordmarks; swap in real, permitted client logos) |
| Hero search | hero option `search` | **Live** on home (EN/DE/SV): instant search over pages + FAQ, keyboard navigation, highlighted matches |
| Smart filter | block `filtercards` | **Live** on Roles and Industries hubs |
| Pricing plans | block `pricing`, variants `cards` (≤3, toggle, badge), `compact` (≤5), `single` (dark) | Saved for later |
| Testimonial slider | block `testimonials`, variants `row`, `wide`, `single`, `marquee` | Saved for later, real approved quotes only |
| Live chat | `LIVE_CHAT` in `src/content/site.ts` | Saved, off. Plain links (WhatsApp/Messenger/email/phone), no third-party script; future home of the 24/7 assistant |
| Announcement bar | `ANNOUNCEMENT` in `src/content/site.ts` | Saved, off. Colour sweep, remembers dismissal per id |

To use a saved block, copy it from `src/content/pages/company.ts` (component-library page) into a page and replace the sample values. No new libraries: icons come from `lucide-react` (already used by Astryx, tree-shaken to the ~25 icons in `src/components/icons.tsx`).

## Share and search images

`public/og/` holds the link-preview images: `og-<lang>.png` (1200×630, WhatsApp/LinkedIn/Facebook/X via `og:image`), `square-<lang>.png` (1200×1200, offered to Google as the search thumbnail via JSON-LD `image`) and `logo-512.png` (Organization logo), for `en`, `de` and `sv`. Pages pick the image for their language (`src/content/share.ts`). After changing the copy or design, regenerate with `node scripts/make-share-images.mjs` (needs Playwright locally) and commit the PNGs.

## Editing content

Everything lives in `src/content/`:

- `pages/*.ts` — pages, one entry per page id with content per language (`en`, `de`, `sv`). A page is published in a locale **only if that language has content**.
- `faq.ts` — shared FAQ answers (rendered on pages and as FAQPage schema).
- `facts.ts` — business facts used as `{{tokens}}` in copy (fees, guarantee, timelines, legal data). `value: null` renders the fallback wording; fill in real values before launch.
- `nav.ts` — header menu and footer per language. `locales.ts` — markets, currencies, phase flags and UI strings.

Rules (enforced by `npm run check:content`): title ≤ 60 chars, description 120–155, exactly one hero/H1 first, all link targets exist, unique paths.

## Legal pages

`imprint` and `privacy` are `noindex` and show placeholders until the company data in `facts.ts` is filled and the privacy text is approved by your data-protection advisor. Do not launch on the production domain before that.
