# BackSkill website (v1)

Marketing and lead-generation site for **BackSkill**, an international skilled-worker recruitment service for employers in DACH, the Nordics and the Baltics.
Master line: *The skill that backs your operation.* · *Fachkräfte, die Ihren Betrieb tragen.* · *Kompetensen som säkrar din drift.*

- **Stack:** [TanStack Start](https://tanstack.com/start) (React 19, SSR, Vite 8) + [Astryx](https://astryx.atmeta.com/) design system (`@astryxdesign/core` 0.7, theme-neutral, pinned) + Nitro Node server output.
- **Spec:** [`docs/prd.md`](docs/prd.md) is the product requirements document; [`docs/spec.json`](docs/spec.json) and [`docs/spec.html`](docs/spec.html) hold the full content/SEO spec; [`docs/competitor-teardown.html`](docs/competitor-teardown.html) is the market research it is based on.
- **Deploy:** see [`DEPLOY.md`](DEPLOY.md) (Docker Compose + Caddy with automatic HTTPS on a VPS).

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

## Themes (look and feel)

A theme is CSS only: `data-bs-theme` on `<html>` plus a stylesheet in `src/themes/` that overrides BackSkill tokens (`--bs-*`) and Astryx tokens (`--color-*`, `--font-family-*`, `--radius-*`) and restyles existing classes. Markup, components and content are identical across themes, so switching themes adds no JavaScript.

| Theme | id | Notes |
|---|---|---|
| BackSkill default | `default` | Astryx neutral + green, Figtree |
| Theme 1 · Forest & lime | `nod` | From reference 1: forest/lime/coral palette, Inter Tight (self-hosted; downloads only while active), pill buttons, inset lime/forest panels, lime sphere. 8 KB CSS |
| Theme 2, Theme 3 | | Placeholders in the picker until the references arrive |

- **Preview:** the floating button (bottom right) switches themes and remembers the choice; `?theme=nod` on any URL makes a shareable preview link.
- **Add a theme:** `src/themes/<id>.css` with selectors under `[data-bs-theme="<id>"]`, link it in `src/routes/__root.tsx`, add it to `src/themes/registry.ts`.
- **Remove the picker:** delete `<ThemePicker />` in `__root.tsx` (or build with `VITE_THEME_PICKER=0`) and ship the chosen theme with `VITE_DEFAULT_THEME=<id>`. Unused theme stylesheets can then be unlinked.

## Editing content

Everything lives in `src/content/`:

- `pages/*.ts` — pages, one entry per page id with content per language (`en`, `de`, `sv`). A page is published in a locale **only if that language has content**.
- `faq.ts` — shared FAQ answers (rendered on pages and as FAQPage schema).
- `facts.ts` — business facts used as `{{tokens}}` in copy (fees, guarantee, timelines, legal data). `value: null` renders the fallback wording; fill in real values before launch.
- `nav.ts` — header menu and footer per language. `locales.ts` — markets, currencies, phase flags and UI strings.

Rules (enforced by `npm run check:content`): title ≤ 60 chars, description 120–155, exactly one hero/H1 first, all link targets exist, unique paths.

## Legal pages

`imprint` and `privacy` are `noindex` and show placeholders until the company data in `facts.ts` is filled and the privacy text is approved by your data-protection advisor. Do not launch on the production domain before that.
