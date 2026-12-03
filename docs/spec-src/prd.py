"""Generate prd.md from spec_data.py.  Run: python3 prd.py"""
import pathlib, re
import spec_data as S

out = []
w = out.append

def table(headers, rows):
    esc = lambda c: str(c).replace("|", "\\|").replace("\n", " ")
    w("| " + " | ".join(headers) + " |")
    w("|" + "|".join(["---"] * len(headers)) + "|")
    for r in rows:
        w("| " + " | ".join(esc(c) for c in r) + " |")
    w("")

strip = lambda s: re.sub(r"</?b>", "**", s)

w("# PRD: BackSkill website v1")
w("")
w(f"**Product:** backskill.com, the marketing and lead-generation site for BackSkill, an international skilled-worker recruitment service  ")
w(f"**Version:** {S.META['version']} · **Date:** {S.META['date']} · **Status:** Ready for build  ")
w("**Companion files:** `spec.json` (the same spec as machine-readable data; import it into the CMS or read it in code) · `index.html` (the readable spec with the launch matrix)")
w("")
w("> **Rule for the build:** values in `{{double_braces}}` are business facts BackSkill must confirm (prices, timelines, guarantee, contact data). Render them from the CMS Facts store. The production build **must fail** if a `{{token}}` reaches a published page.")
w("")

w("## 1. Summary")
w("")
w("Replace the current backskill.com (an AI document-to-training SaaS) with a multi-language, multi-region B2B site for BackSkill. The site sells verified skilled workers from abroad (nurses, care assistants, chefs, truck drivers, electricians, welders and more) to employers in **DACH (DE, AT, CH), the Nordics (SE, NO, DK, FI) and the Baltics (EE, LV, LT)**.")
w("")
w(f"- **Master tagline:** “{S.META['tagline']['en']}” · DE “{S.META['tagline']['de']}” · SV “{S.META['tagline']['sv']}”")
w("- **Core promise:** 3 verified dossiers, not 30 CVs. Direct hire on the employer’s own contract. Recognition, permits, visas and onboarding handled. Costs and status in plain sight.")
w("- **Positioning rule:** the site sells speed, certainty and transparency. AI (24/7 concierge, document automation, onboarding courses) is how BackSkill delivers, not what it sells. Mention AI only in the AI transparency page and in the concierge’s disclosure line.")
w("")

w("## 2. Goals and success metrics")
w("")
table(["Goal", "Metric", "Target (first 90 days after launch)"], [
    ["Capture employer demand", "Qualified inquiries (form + concierge) per week", "Baseline in month 1, then +20% month over month"],
    ["Answer instantly", "Speed to first response", "< 60 s, 24/7 (concierge)"],
    ["Convert inquiries", "Inquiry → booked call", "≥ 35%"],
    ["Rank for decision queries", "Non-brand organic clicks to role, pricing and compliance pages", "Upward trend per locale in Search Console"],
    ["Be cited by AI assistants", "Share of a 50-prompt panel (ChatGPT, Perplexity, Gemini, AI Overviews) citing BackSkill", "≥ 10%"],
    ["Quality", "Lighthouse SEO and accessibility, mobile, on home, role and pricing pages", "≥ 95"],
])

w("## 3. Non-goals for v1")
w("")
for x in ["A candidate portal with logins (v1 has one English candidate page plus an apply form)",
          "A job board with live feeds (JobPosting pages only for real openings, added manually)",
          "An employer login or status dashboard (shown as an illustration only; the real dashboard is a separate project)",
          "Machine-translated locales: no locale goes live without native review",
          "Programmatic page generation beyond the templates listed here",
          "Keeping the training SaaS on this domain (move it to a subdomain if it continues)"]:
    w(f"- {x}")
w("")

w("## 4. Users and the questions the site must answer")
w("")
table(["ID", "Persona", "Who, by market", "Job to be done", "Fear", "Converts on"],
      [[p["id"], p["name"], p["who"] + " · " + p["markets"], p["jtbd"], p["fear"], p["converts"]] for p in S.PERSONAS])
w("Each question below must be answered on the named page under the named H2, with an answer-first paragraph (FactBox).")
w("")
table(["Persona", "Question (EN)", "Question (DE)", "Page id", "H2"], S.QUESTIONS)

w("## 5. Positioning decisions (copy must follow these)")
w("")
w("**Keep**")
w("")
for a, b in S.POSITIONING["keep"]:
    w(f"- **{a}.** {strip(b)}")
w("")
w("**Changed versus the original brief**")
w("")
for a, b in S.POSITIONING["change"]:
    w(f"- **{a}.** {strip(b)}")
w("")
w("**Value proposition pillars**")
w("")
for i, (a, b) in enumerate(S.POSITIONING["pillars"], 1):
    w(f"{i}. **{a}:** {b}")
w("")
w("**Taglines** (Nordic and Baltic lines need native copywriter sign-off)")
w("")
table(["Lang", "Master line", "Anti-temp line", "Short line"], S.POSITIONING["taglines"])

w("## 6. Markets, locales and URLs")
w("")
table(["Locale", "Path", "Language", "Market", "Currency", "Phase", "Market notes (verify before publishing)"],
      [[l["code"], f"`{l['path']}`", l["lang"], l["market"], l["cur"], l["phase"], l["notes"]] for l in S.LOCALES])
w("**Phases:** 1 = launch · 2 = launch + 60 days · 3 = launch + 120 days. Build the i18n infrastructure for all 11 locales from day one, and publish only phase-1 locales at launch.")
w("")
w("### 6.1 Routing requirements")
w("")
for i, r in enumerate(S.TECH["routing"], 1):
    w(f"- **FR-R{i}:** {r}")
w(f"- **FR-R{len(S.TECH['routing'])+1}:** {S.TECH['hreflang']}")
w("")
w("### 6.2 Slug dictionary")
w("")
table(["Key"] + S.SLUG_COLS, [[k] + v for k, v in S.SLUGS.items()])
w("### 6.3 Launch matrix (template × locale → phase, 0 = not planned)")
w("")
table(["Template"] + S.LAUNCH["cols"], [[n] + [str(x) for x in v] for n, v in S.LAUNCH["rows"]])

w("## 7. Navigation")
w("")
for lang, n in S.NAV.items():
    w(f"### Header · {lang.upper()}")
    w("")
    for t, subs in n["items"]:
        w(f"- **{t}**" + (": " + " · ".join(subs) if subs else ""))
    w(f"- CTA button: **{n['cta']}** · Utility bar: {' · '.join(n['utility'])}")
    w("")
w("### Top-level labels, all languages")
w("")
table(["EN", "DE", "SV", "NB", "DA", "FI", "ET", "LV", "LT"], S.NAV_TOP)
w("### Footer")
w("")
for lang, cols in S.FOOTER.items():
    w(f"**{lang.upper()}:** " + " · ".join(f"*{h}*: {', '.join(items)}" for h, items in cols))
    w("")
w("**Footer bottom row**")
w("")
for x in S.FOOTER_BOTTOM:
    w(f"- {x}")
w("")

w("## 8. Page specifications")
w("")
w("Titles ≤ 60 characters, meta descriptions 120–155 characters, exactly one H1, H2s as listed and in this order. English is the master copy, and German copy is given where DACH is the primary market. Other locales are transcreated from the English master by native copywriters, using each locale’s keywords. `{Placeholders}` in templates are filled per entity (role, country, term); `{{tokens}}` come from the Facts store.")
w("")
for p in S.PAGES:
    w(f"### 8.{S.PAGES.index(p)+1} `{p['id']}` · {p['tpl']} · Phase {p['phase']}")
    w("")
    rows = []
    for l in ["en", "de", "sv"]:
        if p["routes"].get(l) or p["title"].get(l):
            rows.append([l.upper(), f"`{p['routes'].get(l, '—')}`", p["title"].get(l, "(adapt from EN)"), p.get("meta", {}).get(l, "(adapt from EN)"), p["h1"].get(l, "(adapt from EN)")])
    table(["Lang", "Route", "Title", "Meta description", "H1"], rows)
    for l, t in p.get("lead", {}).items():
        w(f"**Lead ({l.upper()}):** {t}  ")
    if p.get("lead"):
        w("")
    table(["#", "H2 (EN)", "Component", "Copy (EN master)"], [[i + 1, s[0], s[1], s[2] or "—"] for i, s in enumerate(p["sections"])])
    if p.get("copy_de"):
        w("**German copy**")
        w("")
        table(["H2 (DE)", "Text (DE)"], p["copy_de"])
    for l, v in p.get("kw", {}).items():
        if v:
            w(f"- **Keywords {l.upper()}:** {v}")
    w(f"- **Schema:** {p['schema']}")
    w(f"- **Internal links:** {p['links']}")
    w("")

w("### 8.x Role pages (use template `role-template`; `role-nurses` is the worked example)")
w("")
table(["Slug (EN)", "Industry", "Role name", "DE slug · title start", "SV slug · title start", "Primary DE keyword", "Phase"], S.ROLES_TABLE)
w("### 8.y First guides (template `guide-template`)")
w("")
table(["Slug", "Local title (primary market)", "EN title", "Persona", "Phase"], S.GUIDES)
w("### 8.z Glossary terms (template `glossary-template`)")
w("")
w(", ".join(S.GLOSSARY))
w("")

w("## 9. Component library")
w("")
cmap = {}
for k, v in S.COMPONENT_MAP:
    for x in k.split(" / "):
        cmap[x.strip()] = v
table(["Component", "What it shows", "Used on", "Rules", "Built from Astryx"],
      [[c[0], c[1], c[2], c[3] or "—", cmap.get(c[0], "custom (BackSkill)")] for c in S.COMPONENTS])

w("## 10. Tech stack: TanStack Start + Astryx")
w("")
A = S.ASTRYX
w(f"**Decision:** {A['verdict']}")
w("")
w("**Setup**")
w("")
for i, x in enumerate(A["setup"], 1):
    w(f"{i}. `{x}`")
w("")
w(f"**Theme:** {A['theme']}")
w("")
w(f"**Fit:** {A['fit']}")
w("")
w("**Component strings by locale** (Astryx `InternationalizationProvider` with `locale` + `messages`)")
w("")
table(["Site locale", "Astryx catalog", "Note"], A["i18n"])
w("**Root route sketch**")
w("")
w("```tsx")
w("""// src/routes/__root.tsx
import '@astryxdesign/theme-neutral/fonts.css'
import '@astryxdesign/core/reset.css'
import '@astryxdesign/core/astryx.css'
import '@astryxdesign/theme-neutral/theme.css'
import '../styles/backskill.css'            // BackSkill overrides last
import { Theme } from '@astryxdesign/core/theme'
import { LinkProvider } from '@astryxdesign/core/Link'
import { InternationalizationProvider } from '@astryxdesign/core/i18n'
import deDE from '@astryxdesign/core/locales/de-DE.generated.js'
import svSE from '@astryxdesign/core/locales/sv-SE.generated.js'
import noNO from '@astryxdesign/core/locales/no-NO.generated.js'
import { Link } from '@tanstack/react-router'
import { backskillTheme } from '../theme/backskill'   // defineTheme({...}) on top of neutral

const RouterLink = React.forwardRef((props, ref) => <Link ref={ref} to={props.href} {...props} />)
const catalogs = { 'de-DE': deDE, 'de-AT': deDE, 'de-CH': deDE, 'sv-SE': svSE, 'nb-NO': noNO }

// RootDocument: <html lang={locale} data-astryx-theme="backskill">
<InternationalizationProvider locale={locale} messages={catalogs}>
  <Theme theme={backskillTheme}>
    <LinkProvider component={RouterLink}>{children}</LinkProvider>
  </Theme>
</InternationalizationProvider>""")
w("```")
w("")
w("**Risks**")
w("")
for r in A["risks"]:
    w(f"- {r}")
w("")
w("**Suggested source layout**")
w("")
w("```")
w("""src/
  routes/
    __root.tsx
    $locale/                      # validates locale param against LOCALES
      index.tsx                   # T01 home
      $section/...                # resolved via SLUGS dictionary → template
  templates/                      # T01–T15 page templates
  components/
    marketing/                    # Hero, CTABand, DossierPreview, ProofStrip … (custom, Astryx tokens)
    blocks/                       # FactBox, MarketFacts, CostRange, FAQAccordion … (Astryx primitives)
    tools/                        # CostCalculator, TimelinePlanner
    concierge/                    # Chat widget wrapper
  theme/backskill.ts              # defineTheme
  i18n/                           # locales config, slug dictionary, UI strings, et/lv/lt Astryx catalogs
  seo/                            # head tags, hreflang, JSON-LD builders, sitemap + llms.txt generators
  cms/                            # client + typed queries for Page, Role, Market, Fact, FAQ …""")
w("```")
w("")

w("## 11. Content stores")
w("")
w("### 11.1 Shared FAQ (renders FAQAccordion and FAQPage schema, and feeds the concierge)")
w("")
table(["ID", "Question (EN)", "Question (DE)", "Answer (EN master)", "Shown on"], S.FAQ)
w("### 11.2 Facts to confirm before launch (tokens)")
w("")
table(["Token", "Meaning", "Used in", "Owner / source"], [[f"`{{{{{f[0]}}}}}`", f[1], f[2], f[3]] for f in S.FACTS])

w("## 12. CMS data model")
w("")
table(["Type", "Fields"], S.CMS_MODEL)

w("## 13. Technical SEO requirements")
w("")
T = S.TECH
for i, (h, k) in enumerate([("Stack", "stack"), ("Sitemaps", "sitemaps"), ("robots.txt", "robots"), ("llms.txt", "llms"), ("Structured data", "schema"),
                             ("Redirects from the current site", "redirects"), ("Analytics", "analytics"), ("Performance", "performance"),
                             ("Accessibility", "a11y"), ("Locale formats", "formats")], 1):
    w(f"- **FR-T{i} {h}:** {T[k]}")
w("")
w("**hreflang example (German nurse page)**")
w("")
w("```html")
w("""<link rel="canonical" href="https://www.backskill.com/de-de/berufe/pflegefachkraefte/">
<link rel="alternate" hreflang="en"    href="https://www.backskill.com/en/roles/registered-nurses/">
<link rel="alternate" hreflang="de-DE" href="https://www.backskill.com/de-de/berufe/pflegefachkraefte/">
<link rel="alternate" hreflang="de-AT" href="https://www.backskill.com/de-at/berufe/pflegefachkraefte/">
<link rel="alternate" hreflang="de-CH" href="https://www.backskill.com/de-ch/berufe/pflegefachkraefte/">
<link rel="alternate" hreflang="sv-SE" href="https://www.backskill.com/sv-se/yrken/sjukskoterskor/">
<link rel="alternate" hreflang="x-default" href="https://www.backskill.com/en/roles/registered-nurses/">""")
w("```")
w("")
w("## 14. Compliance requirements for the site itself")
w("")
for x in [
    "**FR-C1 AI disclosure:** the concierge states in its first message, in the page language, that it is an automated assistant, and offers a human handover (EU AI Act Art. 50).",
    "**FR-C2 Human decisions:** no feature on the site ranks, filters or rejects candidates automatically. Candidate data from the apply form and the concierge goes to human recruiters (EU AI Act Annex III; GDPR Art. 22).",
    "**FR-C3 Consent:** cookie consent per locale (TCF-compatible CMP), double opt-in newsletter, consent text on every form, call-recording notice on the phone concierge.",
    "**FR-C4 Legal pages per entity and locale:** imprint (Impressum for DE/AT; Swiss and Nordic equivalents), privacy, cookies, AI transparency, complaints procedure, terms.",
    "**FR-C5 No fabricated proof:** testimonials, logos, badges and statistics appear only when real and approved. ProofStrip and CaseStudyCard hide themselves when data is missing.",
    "**FR-C6 Dated facts:** every legal or market fact shows a “Stand / as of” date and a source link from the Facts store.",
]:
    w(f"- {x}")
w("")

w("## 15. Milestones")
w("")
table(["Milestone", "Scope", "Exit criteria"], [
    ["M0 Spike (week 1)", "TanStack Start + Astryx SSR and hydration on 3 routes, BackSkill theme draft, locale routing with 2 locales", "No hydration warnings, Lighthouse ≥ 90, hreflang correct"],
    ["M1 Foundation (weeks 2–3)", "CMS model, Facts and FAQ stores, header, footer, MarketSwitcher, SEO head, sitemap, robots, llms.txt generator, redirects", "Content editors can publish a page in 2 locales"],
    ["M2 Core templates (weeks 4–6)", "T01–T05, T07, T08, T10, T15 plus LeadForm, Concierge, CostCalculator", "All phase-1 pages render from the CMS with EN + DE content"],
    ["M3 Launch (week 7–8)", "Phase-1 locales (en, de-DE, de-AT, de-CH, sv-SE) fully written and reviewed; tokens confirmed; QA", "Definition of done met"],
    ["M4 Phase 2 (+60 days)", "nb-NO, da-DK, fi-FI; guides and glossary expansion; case studies", "Native sign-off per locale"],
    ["M5 Phase 3 (+120 days)", "et-EE, lv-LV, lt-LT including the Astryx catalogs; talent corridor pages", "Native sign-off per locale"],
])

w("## 16. Definition of done")
w("")
for x in S.ACCEPTANCE:
    w(f"- [ ] {x}")
w("")
w("## 17. Open questions for BackSkill")
w("")
for x in [
    "Confirm every `{{token}}` in section 11.2 (fees per role group and currency, guarantee, timelines, contact and legal entity data).",
    "Bridge model: which EU entity employs posted workers, and what is the maximum secondment length and conversion fee?",
    "Which talent corridors are active at launch? Only those get corridor pages and CorridorCards.",
    "Will the training SaaS continue? If yes, on which subdomain, and which URLs need 301s?",
    "Brand assets: logo, colour palette and fonts for the BackSkill Astryx theme.",
    "CRM, calendar and telephony providers for LeadForm and the concierge (EU data hosting required).",
    "Which quality seals and memberships does BackSkill already hold (for the trust row)?",
]:
    w(f"- {x}")
w("")
w("---")
w("*Legal and market facts in this PRD are orientation for content and must be verified per market before publishing. They are not legal advice.*")

path = pathlib.Path(__file__).parent / "prd.md"
path.write_text("\n".join(out) + "\n")
print("prd.md", path.stat().st_size, "bytes,", len(out), "lines")
