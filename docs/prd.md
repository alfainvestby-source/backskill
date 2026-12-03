# PRD: BackSkill website v1

**Product:** backskill.com, the marketing and lead-generation site for BackSkill, an international skilled-worker recruitment service  
**Version:** 1.0 · **Date:** 2026-12-03 · **Status:** Ready for build  
**Companion files:** `spec.json` (the same spec as machine-readable data; import it into the CMS or read it in code) · `index.html` (the readable spec with the launch matrix)

> **Rule for the build:** values in `{{double_braces}}` are business facts BackSkill must confirm (prices, timelines, guarantee, contact data). Render them from the CMS Facts store. The production build **must fail** if a `{{token}}` reaches a published page.

## 1. Summary

Replace the current backskill.com (an AI document-to-training SaaS) with a multi-language, multi-region B2B site for BackSkill. The site sells verified skilled workers from abroad (nurses, care assistants, chefs, truck drivers, electricians, welders and more) to employers in **DACH (DE, AT, CH), the Nordics (SE, NO, DK, FI) and the Baltics (EE, LV, LT)**.

- **Master tagline:** “The skill that backs your operation.” · DE “Fachkräfte, die Ihren Betrieb tragen.” · SV “Kompetensen som säkrar din drift.”
- **Core promise:** 3 verified dossiers, not 30 CVs. Direct hire on the employer’s own contract. Recognition, permits, visas and onboarding handled. Costs and status in plain sight.
- **Positioning rule:** the site sells speed, certainty and transparency. AI (24/7 concierge, document automation, onboarding courses) is how BackSkill delivers, not what it sells. Mention AI only in the AI transparency page and in the concierge’s disclosure line.

## 2. Goals and success metrics

| Goal | Metric | Target (first 90 days after launch) |
|---|---|---|
| Capture employer demand | Qualified inquiries (form + concierge) per week | Baseline in month 1, then +20% month over month |
| Answer instantly | Speed to first response | < 60 s, 24/7 (concierge) |
| Convert inquiries | Inquiry → booked call | ≥ 35% |
| Rank for decision queries | Non-brand organic clicks to role, pricing and compliance pages | Upward trend per locale in Search Console |
| Be cited by AI assistants | Share of a 50-prompt panel (ChatGPT, Perplexity, Gemini, AI Overviews) citing BackSkill | ≥ 10% |
| Quality | Lighthouse SEO and accessibility, mobile, on home, role and pricing pages | ≥ 95 |

## 3. Non-goals for v1

- A candidate portal with logins (v1 has one English candidate page plus an apply form)
- A job board with live feeds (JobPosting pages only for real openings, added manually)
- An employer login or status dashboard (shown as an illustration only; the real dashboard is a separate project)
- Machine-translated locales: no locale goes live without native review
- Programmatic page generation beyond the templates listed here
- Keeping the training SaaS on this domain (move it to a subdomain if it continues)

## 4. Users and the questions the site must answer

| ID | Persona | Who, by market | Job to be done | Fear | Converts on |
|---|---|---|---|---|---|
| P1 | Nursing or care director | Pflegedirektion / Heimleitung (DACH), vårdchef / enhetschef (SE), avdelingsleder (NO) · DE AT CH SE NO DK FI | Fill registered-nurse and care-assistant shifts permanently | Language on the ward, recognition delays, people leaving after a year | Role page with recognition timeline, cost and refinancing, BackSkill Verified, case study |
| P2 | Head chef or hotel operations lead | Küchenchef / Betriebsleiter (DACH), kökschef (SE), hotel ops (Baltics, Nordics) · AT CH DE SE NO EE | A stable kitchen brigade before the season | No-shows, skill level unknown until day one, paperwork | Chef role page, practical skills test explained, Bridge model for urgent EU hires |
| P3 | Fleet or logistics manager | Fuhrparkleiter / Disponent (DE AT), transportchef (SE NO), logistikos vadovas (LT LV) · DE SE NO FI LT LV EE | Drivers with valid CE licence and Code 95 who stay | Licence conversion, route language, safety record | Truck-driver page with licence conversion steps, timeline planner |
| P4 | Plant manager or trades business owner | Werksleiter / Inhaber Handwerksbetrieb, produktionschef, tuotantopäällikkö · DE AT SE FI EE | Electricians, welders and CNC operators for backlog work | Certificates not valid locally, safety rules, cost versus temp labour | Trade role pages, certificate recognition, comparison with temp agency |
| P5 | HR director of a multi-site group | Head of HR / Personalleitung, HR-direktör · All | A repeatable, compliant pipeline across sites and countries | Compliance risk, reputational risk, vendor sprawl | Compliance hub, fair recruitment, market guides in English, framework agreement |
| P6 | Owner or CFO | Geschäftsführung, vd, toimitusjohtaja · All | Lower cost per filled position than temp staffing | Up-front fees for people who leave | Pricing with ranges, guarantee, cost calculator, temp-agency comparison |
| P7 | Skilled worker abroad (secondary) | Nurse, chef, driver or tradesperson in a source country · Source countries | A legal, fair job in Europe with support | Fees, scams, not getting recognised | Work in Europe page, employer-pays promise, job list |

Each question below must be answered on the named page under the named H2, with an answer-first paragraph (FactBox).

| Persona | Question (EN) | Question (DE) | Page id | H2 |
|---|---|---|---|---|
| P1 | How long until an international nurse starts on my ward? | Wie lange dauert es, bis eine internationale Pflegekraft bei uns anfängt? | role-nurses | How long it takes, step by step |
| P1 | Will they speak German well enough for patients and handovers? | Reicht das Deutsch für Patienten und Übergaben? | role-nurses | Language: B2 tested, ward language trained |
| P1 | What happens between arrival and full recognition? | Was passiert zwischen Ankunft und voller Anerkennung? | compliance-recognition | Working while recognition is in progress |
| P1 | Can we refinance the recruitment costs? | Können wir die Anwerbekosten refinanzieren? | pricing | Funding and refinancing by market |
| P1 | Kenntnisprüfung or Anpassungslehrgang? | Kenntnisprüfung oder Anpassungslehrgang? | guide-kenntnispruefung | Which compensation measure fits |
| P2 | Can I get a chef before the season starts? | Bekomme ich vor Saisonstart noch einen Koch? | role-chefs | Fastest route: Bridge for EU chefs |
| P2 | How do you test cooking skills before I meet them? | Wie prüfen Sie Kochkenntnisse vorab? | verified | The practical skills test |
| P3 | Is a non-EU driving licence valid here? | Gilt ein Führerschein aus einem Drittstaat? | role-truck-drivers | Licence conversion and Code 95 |
| P3 | How many drivers can you deliver per quarter? | Wie viele Fahrer liefern Sie pro Quartal? | industry-logistics | Pilot first, then scale |
| P4 | Are foreign welding certificates accepted? | Werden ausländische Schweißzertifikate anerkannt? | role-welders | Certificates: ISO 9606 and local rules |
| P4 | Is this cheaper than temp labour over two years? | Ist das über zwei Jahre günstiger als Zeitarbeit? | compare-temp | Cost over 24 months |
| P5 | Who is the employer: you or us? | Wer ist Arbeitgeber, Sie oder wir? | how-it-works | Two models: direct hire or Bridge |
| P5 | How do you make sure recruitment is ethical? | Wie stellen Sie faire Anwerbung sicher? | fair-recruitment | Employer pays, always |
| P5 | Can you cover several countries under one agreement? | Können Sie mehrere Länder mit einem Vertrag abdecken? | about | One partner from the Alps to the Baltic |
| P5 | What do we have to do ourselves? | Was müssen wir selbst übernehmen? | how-it-works | What we need from you |
| P6 | What does one hire cost? | Was kostet eine Vermittlung? | pricing | Fee ranges by role group |
| P6 | What if the person leaves early? | Was passiert, wenn die Person früh kündigt? | pricing | Replacement guarantee |
| P6 | When do we pay? | Wann zahlen wir? | pricing | When you pay |
| P7 | Do I pay any fees? | Muss ich Gebühren zahlen? | candidates | You never pay a fee |
| P7 | Which countries and jobs are open? | Welche Länder und Berufe sind offen? | candidates | Open roles |

## 5. Positioning decisions (copy must follow these)

**Keep**

- **Name and master idea.** “Backing” (support you can lean on) plus “skill” works across all target languages and contrasts with temp agencies that rent gaps.
- **Primary tagline.** “The skill that backs your operation.” / “Fachkräfte, die Ihren Betrieb tragen.” / “Kompetensen som säkrar din drift.” Use these as the master line in every market.
- **Pillar 1, “3 dossiers, not 30 CVs”.** The strongest claim in the deck: concrete, visual, and the opposite of what employers get from portals and agencies. Make it the hero component.
- **Anti-temp-agency angle.** Right for DACH and the Nordics, where Zeitarbeit and bemanning are the default stopgap. Use it on comparison pages and in ads, not as the master line.

**Changed versus the original brief**

- **Pillar 2 mixes two business models.** A1 certificates only exist for EU posting (secondment), which is temporary by definition. Pillar 3 promises direct permanent contracts. Fix: **Direct hire** is the core model. **Bridge** (EU secondment under A1, time-boxed, with conversion to direct hire) is an optional second model for urgent EU-national hires. A1 is mentioned only on Bridge pages.
- **“Verified” needs a published standard.** Every competitor says “qualified”. Turn the word into a named, checkable asset: the **BackSkill Verified** standard (credentials, practical skills test, two reference calls, CEFR language test). It gets its own page, becomes a badge on every dossier, and gives AI assistants a concrete thing to cite.
- **Add a fourth pillar: costs and status in plain sight.** The research gap. No care recruiter publishes prices, and none shows live status. Publish fee ranges, the guarantee and a per-candidate status page.
- **Reuse the existing product.** backskill.com today turns documents into courses. Keep that engine inside the service as **BackSkill Onboard**: the employer’s own SOPs, safety rules and handbook become job-language micro-courses the hire completes before arrival. That is the proof behind “from day one”, and no competitor can copy it quickly.
- **Don’t sell “AI”.** The 24/7 voice and chat concierge, document automation and onboarding courses are positioned as outcomes: “Answers in your language, day and night”, “Status live, always”. AI is mentioned only in the AI transparency notice and in the concierge’s disclosure line.
- **Swedish line fix.** “Sluta hyra nödlösningar. Bygg er ryggrad.” reads abruptly. Suggest “Sluta hyra nödlösningar. Bygg en stabil ryggrad.” Have a native copywriter check all Nordic and Baltic lines.
- **Watch the German reading of “Back”.** German readers can parse “Back-” as backen (to bake). Always write it in CamelCase as BackSkill, never BACKSKILL or Backskill, and pair it with “Rückhalt / tragen” copy so the meaning lands.

**Value proposition pillars**

1. **Skill first, never volume:** Every candidate passes the BackSkill Verified standard before you see them: credentials checked, a practical skills test, two reference calls, and a CEFR-rated language test. You review 3 dossiers, not 30 CVs.
2. **Every rule handled, in every market:** Recognition, work permits, visas, registration and, for EU secondment, A1 and posting notices. One owner per case, from application to first shift.
3. **A permanent backbone, not a temporary fix:** Direct employment contracts, onboarding that starts before arrival, and a replacement guarantee. Higher retention and a predictable cost per hire compared with revolving-door temp staffing.
4. **Costs and status in plain sight:** Fee ranges published before you call. A live status page for every candidate, from documents to visa to arrival date. Answers in your language, day and night.

**Taglines** (Nordic and Baltic lines need native copywriter sign-off)

| Lang | Master line | Anti-temp line | Short line |
|---|---|---|---|
| en | The skill that backs your operation. | Stop renting gaps. Build your backbone. | Verified skill. Built to back your team. |
| de | Fachkräfte, die Ihren Betrieb tragen. | Keine Lückenfüller. Sondern das Rückgrat Ihres Teams. | Geprüfte Kompetenz. Verlässlicher Rückhalt. |
| sv | Kompetensen som säkrar din drift. | Sluta hyra nödlösningar. Bygg en stabil ryggrad. | Verifierad kompetens. Starkt stöd i driften. |
| nb | Kompetansen som sikrer driften din. | Slutt å leie nødløsninger. Bygg en stabil ryggrad. | Verifisert kompetanse. Solid støtte i driften. |
| da | Kompetencen, der bærer din drift. | Stop med at leje nødløsninger. Byg en stærk rygrad. | Verificeret kompetence. Stærk opbakning i driften. |
| fi | Osaaminen, joka kantaa toimintaasi. | Lopeta aukkojen paikkaaminen. Rakenna vahva selkäranka. | Varmennettu osaaminen. Luotettava tuki. |
| et | Oskused, mis hoiavad sinu ettevõtet töös. | Ära rendi ajutisi lahendusi. Ehita tugev selgroog. | Kontrollitud oskused. Kindel tugi. |
| lv | Prasmes, kas notur jūsu uzņēmumu. | Pietiek īrēt pagaidu risinājumus. Veidojiet stabilu mugurkaulu. | Pārbaudītas prasmes. Uzticams atbalsts. |
| lt | Įgūdžiai, kurie palaiko jūsų veiklą. | Užtenka nuomotis laikinus sprendimus. Kurkite tvirtą stuburą. | Patikrinti įgūdžiai. Patikima atrama. |

## 6. Markets, locales and URLs

| Locale | Path | Language | Market | Currency | Phase | Market notes (verify before publishing) |
|---|---|---|---|---|---|---|
| en | `/en/` | English | International (x-default) | EUR | 1 | Master copy. Hosts /en/markets/{country}/ guides for international HR teams. |
| de-DE | `/de-de/` | Deutsch | Germany | EUR | 1 | Largest market. Anerkennung (state authorities), §81a AufenthG accelerated procedure, Bundesagentur für Arbeit approval. |
| de-AT | `/de-at/` | Deutsch | Austria | EUR | 1 | Rot-Weiß-Rot-Karte (AMS), Nostrifikation and recognition for health professions, Austrian vocabulary (Jänner, Matura). |
| de-CH | `/de-ch/` | Deutsch | Switzerland | CHF | 1 | Third-country quotas are tight, so the focus is EU/EFTA workers. SRK recognition for nurses. Swiss spelling (no ß), CHF prices. |
| sv-SE | `/sv-se/` | Svenska | Sweden | SEK | 1 | Migrationsverket work permit with a salary threshold (check current level). Socialstyrelsen licences; undersköterska is a protected title. |
| nb-NO | `/nb-no/` | Norsk bokmål | Norway | NOK | 2 | UDI skilled-worker permit, Helsedirektoratet authorisation, HMS card in construction. |
| da-DK | `/da-dk/` | Dansk | Denmark | DKK | 2 | SIRI work permits, Styrelsen for Patientsikkerhed authorisation, RUT register for posted workers. |
| fi-FI | `/fi-fi/` | Suomi | Finland | EUR | 2 | Migri residence permit for work, Valvira licences, posting notice to the occupational safety authority. |
| et-EE | `/et-ee/` | Eesti | Estonia | EUR | 3 | PPA short-term employment registration and immigration quota, Terviseamet for health professions. |
| lv-LV | `/lv-lv/` | Latviešu | Latvia | EUR | 3 | PMLP permits, vacancy registration with the State Employment Agency (NVA). |
| lt-LT | `/lt-lt/` | Lietuvių | Lithuania | EUR | 3 | Migracijos departamentas, shortage-occupation list, Užimtumo tarnyba labour-market test. |

**Phases:** 1 = launch · 2 = launch + 60 days · 3 = launch + 120 days. Build the i18n infrastructure for all 11 locales from day one, and publish only phase-1 locales at launch.

### 6.1 Routing requirements

- **FR-R1:** / → 301 to /en/. Never auto-redirect by IP or Accept-Language; show a MarketSwitcher suggestion banner instead.
- **FR-R2:** Locale prefix is always lowercase language-country (/de-at/), except /en/.
- **FR-R3:** Slugs are localized per language from the SLUGS dictionary; de-DE, de-AT and de-CH share German slugs.
- **FR-R4:** Trailing slash on every URL; one canonical per page (self-referencing).
- **FR-R5:** Unpublished locale pages return 404 and are excluded from hreflang. Never fall back to English content under a local URL.
- **FR-R6:** Emit <link rel=alternate hreflang> in <head> for every published equivalent, plus x-default → /en/ equivalent. de-DE, de-AT and de-CH are separate entries even when copy is identical: each carries market-specific facts (currency, authorities, legal entity).

### 6.2 Slug dictionary

| Key | en | de-* | sv | nb | da | fi | et | lv | lt |
|---|---|---|---|---|---|---|---|---|---|
| industries | industries | branchen | branscher | bransjer | brancher | toimialat | valdkonnad | nozares | sakos |
| roles | roles | berufe | yrken | yrker | stillinger | ammatit | ametid | profesijas | profesijos |
| how-it-works | how-it-works | so-funktionierts | sa-fungerar-det | slik-fungerer-det | saadan-virker-det | nain-se-toimii | kuidas-see-toimib | ka-tas-darbojas | kaip-tai-veikia |
| direct-hire | direct-hire | direktanstellung | direktanstallning | direkte-ansettelse | direkte-ansaettelse | suorarekrytointi | otsevarbamine | tieso-pienemsana | tiesioginis-idarbinimas |
| bridge | bridge | bridge-entsendung | bridge-utstationering | bridge-utsendelse | bridge-udstationering | bridge-lahetetyt | bridge-lahetamine | bridge-norikosana | bridge-komandiravimas |
| verified | backskill-verified | backskill-verified | backskill-verified | backskill-verified | backskill-verified | backskill-verified | backskill-verified | backskill-verified | backskill-verified |
| onboard | onboarding | onboarding | introduktion | opplaering | onboarding | perehdytys | sisseelamine | ievadapmaciba | ivedimas |
| pricing | pricing | kosten | priser | priser | priser | hinnat | hinnad | cenas | kainos |
| compliance | compliance | recht-anerkennung | regler-legitimation | regelverk | regler | saadokset | nouded | prasibas | reikalavimai |
| recognition | recognition | anerkennung | legitimation | godkjenning | autorisation | tunnustaminen | tunnustamine | atzisana | pripazinimas |
| work-permits | work-permits-visas | arbeitserlaubnis-visum | arbetstillstand | arbeidstillatelse | arbejdstilladelse | tyolupa | tooluba | darba-atlauja | leidimas-dirbti |
| posting | eu-posting-a1 | entsendung-a1 | utstationering-a1 | utsendte-arbeidstakere-a1 | udstationering-a1 | lahetetyt-tyontekijat-a1 | lahetatud-tootajad-a1 | norikotie-darbinieki-a1 | komandiruoti-darbuotojai-a1 |
| fair | fair-recruitment | faire-anwerbung | etisk-rekrytering | etisk-rekruttering | etisk-rekruttering | eettinen-rekrytointi | eetiline-varbamine | etiska-atlase | etiskas-idarbinimas |
| resources | resources | wissen | kunskap | kunnskap | viden | tietopankki | teadmised | zinasanas | zinios |
| guides | guides | ratgeber | guider | guider | guides | oppaat | juhendid | celvezi | gidai |
| glossary | glossary | lexikon | ordlista | ordliste | ordbog | sanasto | sonastik | vardnica | zodynas |
| cases | case-studies | referenzen | kundcase | kundecaser | kundecases | asiakastarinat | kliendilood | klientu-stasti | klientu-istorijos |
| tools | tools | rechner | verktyg | verktoy | vaerktoejer | tyokalut | toovahendid | riki | irankiai |
| compare | compare | vergleich | jamfor | sammenlign | sammenlign | vertailu | vordlus | salidzinajums | palyginimas |
| corridors | talent-corridors | herkunftslaender | rekryteringslander | rekrutteringsland | rekrutteringslande | rekrytointimaat | varbamisriigid | atlases-valstis | idarbinimo-salys |
| about | about | ueber-uns | om-oss | om-oss | om-os | meista | meist | par-mums | apie-mus |
| contact | contact | kontakt | kontakt | kontakt | kontakt | yhteystiedot | kontakt | kontakti | kontaktai |
| book | book-a-call | gespraech-buchen | boka-samtal | book-samtale | book-samtale | varaa-puhelu | broneeri-kone | rezervet-zvanu | uzsakyti-skambuti |
| candidates | work-in-europe | work-in-europe | work-in-europe | work-in-europe | work-in-europe | work-in-europe | work-in-europe | work-in-europe | work-in-europe |

### 6.3 Launch matrix (template × locale → phase, 0 = not planned)

| Template | en | de-DE | de-AT | de-CH | sv-SE | nb-NO | da-DK | fi-FI | et-EE | lv-LV | lt-LT |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Home | 1 | 1 | 1 | 1 | 1 | 2 | 2 | 2 | 3 | 3 | 3 |
| How it works + models + Verified + Onboard | 1 | 1 | 1 | 1 | 1 | 2 | 2 | 2 | 3 | 3 | 3 |
| Industry hubs (4) | 1 | 1 | 1 | 1 | 1 | 2 | 2 | 2 | 3 | 3 | 3 |
| Role pages (6 → 10) | 1 | 1 | 1 | 1 | 1 | 2 | 2 | 2 | 3 | 3 | 3 |
| Pricing + calculator | 1 | 1 | 1 | 1 | 1 | 2 | 2 | 2 | 3 | 3 | 3 |
| Compliance hub + 4 topics | 1 | 1 | 1 | 1 | 1 | 2 | 2 | 2 | 3 | 3 | 3 |
| Market guides (EN, 10) | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Compare vs temp agency | 1 | 1 | 1 | 1 | 1 | 2 | 2 | 2 | 3 | 3 | 3 |
| Guides (12 → 40) | 1 | 1 | 2 | 2 | 1 | 2 | 2 | 2 | 3 | 3 | 3 |
| Glossary (18) | 2 | 1 | 2 | 2 | 2 | 3 | 3 | 3 | 3 | 3 | 3 |
| Case studies | 2 | 2 | 2 | 2 | 2 | 3 | 3 | 3 | 3 | 3 | 3 |
| Talent corridors | 2 | 2 | 2 | 2 | 2 | 3 | 3 | 3 | 3 | 3 | 3 |
| About, fair recruitment, book, legal | 1 | 1 | 1 | 1 | 1 | 2 | 2 | 2 | 3 | 3 | 3 |
| Work in Europe (candidates) | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

## 7. Navigation

### Header · EN

- **Industries**: Healthcare & care · Hospitality & kitchens · Transport & logistics · Construction & skilled trades · All industries
- **Roles**: Registered nurses · Care assistants · Chefs & cooks · Truck drivers (CE) · Electricians · Welders · All roles
- **How it works**: The process · Direct hire · Bridge (EU secondment) · BackSkill Verified · Onboarding before day one · Talent corridors
- **Pricing**
- **Compliance**: Recognition of qualifications · Work permits & visas · EU posting & A1 · Fair recruitment · Country guides
- **Resources**: Guides · Case studies · Glossary · Cost calculator · Timeline planner
- **About**: About BackSkill · Contact · Careers
- CTA button: **Book a call** · Utility bar: Market & language · For candidates · {{phone_display}}

### Header · DE

- **Branchen**: Pflege & Gesundheit · Gastronomie & Hotellerie · Transport & Logistik · Bau & Handwerk · Alle Branchen
- **Berufe**: Pflegefachkräfte · Pflegehilfskräfte · Köche · Berufskraftfahrer (CE) · Elektriker · Schweißer · Alle Berufe
- **So funktioniert’s**: Der Ablauf · Direktanstellung · Bridge (EU-Entsendung) · BackSkill Verified · Onboarding vor dem ersten Tag · Herkunftsländer
- **Kosten**
- **Recht & Anerkennung**: Anerkennung von Abschlüssen · Arbeitserlaubnis & Visum · EU-Entsendung & A1 · Faire Anwerbung · Länder-Ratgeber
- **Wissen**: Ratgeber · Referenzen · Lexikon · Kostenrechner · Zeitplan-Rechner
- **Über uns**: Über BackSkill · Kontakt · Karriere
- CTA button: **Gespräch buchen** · Utility bar: Markt & Sprache · Für Fachkräfte · {{phone_display}}

### Header · SV

- **Branscher**: Vård & omsorg · Restaurang & hotell · Transport & logistik · Bygg & hantverk · Alla branscher
- **Yrken**: Sjuksköterskor · Undersköterskor · Kockar · Lastbilschaufförer (CE) · Elektriker · Svetsare · Alla yrken
- **Så fungerar det**: Processen · Direktanställning · Bridge (EU-utstationering) · BackSkill Verified · Introduktion före första dagen · Rekryteringsländer
- **Priser**
- **Regler & legitimation**: Legitimation & erkännande · Arbetstillstånd · Utstationering & A1 · Etisk rekrytering · Landguider
- **Kunskap**: Guider · Kundcase · Ordlista · Kostnadskalkyl · Tidsplan
- **Om oss**: Om BackSkill · Kontakt · Jobba hos oss
- CTA button: **Boka samtal** · Utility bar: Marknad & språk · För yrkesfolk · {{phone_display}}

### Top-level labels, all languages

| EN | DE | SV | NB | DA | FI | ET | LV | LT |
|---|---|---|---|---|---|---|---|---|
| Industries | Branchen | Branscher | Bransjer | Brancher | Toimialat | Valdkonnad | Nozares | Sakos |
| Roles | Berufe | Yrken | Yrker | Stillinger | Ammatit | Ametid | Profesijas | Profesijos |
| How it works | So funktioniert’s | Så fungerar det | Slik fungerer det | Sådan virker det | Näin se toimii | Kuidas see toimib | Kā tas darbojas | Kaip tai veikia |
| Pricing | Kosten | Priser | Priser | Priser | Hinnat | Hinnad | Cenas | Kainos |
| Compliance | Recht & Anerkennung | Regler & legitimation | Regelverk | Regler | Säädökset | Nõuded | Prasības | Reikalavimai |
| Resources | Wissen | Kunskap | Kunnskap | Viden | Tietopankki | Teadmised | Zināšanas | Žinios |
| About | Über uns | Om oss | Om oss | Om os | Meistä | Meist | Par mums | Apie mus |
| Book a call | Gespräch buchen | Boka samtal | Book en samtale | Book en samtale | Varaa puhelu | Broneeri kõne | Rezervēt zvanu | Užsakyti skambutį |

### Footer

**EN:** *Industries*: Healthcare & care, Hospitality & kitchens, Transport & logistics, Construction & skilled trades · *Roles*: Registered nurses, Care assistants, Chefs & cooks, Truck drivers, Electricians, Welders, All roles · *Markets*: Germany, Austria, Switzerland, Sweden, Norway, Denmark, Finland, Estonia, Latvia, Lithuania · *Resources*: Guides, Case studies, Glossary, Cost calculator, Timeline planner, BackSkill Verified standard · *Company*: About, Fair recruitment, Careers, Press, Contact, Work in Europe (candidates) · *Legal*: Imprint, Privacy policy, Cookie settings, AI transparency, Complaints procedure, Terms

**DE:** *Branchen*: Pflege & Gesundheit, Gastronomie & Hotellerie, Transport & Logistik, Bau & Handwerk · *Berufe*: Pflegefachkräfte, Pflegehilfskräfte, Köche, Berufskraftfahrer, Elektriker, Schweißer, Alle Berufe · *Märkte*: Deutschland, Österreich, Schweiz, Schweden, Norwegen, Dänemark, Finnland, Estland, Lettland, Litauen · *Wissen*: Ratgeber, Referenzen, Lexikon, Kostenrechner, Zeitplan-Rechner, BackSkill-Verified-Standard · *Unternehmen*: Über uns, Faire Anwerbung, Karriere, Presse, Kontakt, Work in Europe (Fachkräfte) · *Rechtliches*: Impressum, Datenschutz, Cookie-Einstellungen, KI-Transparenz, Beschwerdeverfahren, AGB

**SV:** *Branscher*: Vård & omsorg, Restaurang & hotell, Transport & logistik, Bygg & hantverk · *Yrken*: Sjuksköterskor, Undersköterskor, Kockar, Lastbilschaufförer, Elektriker, Svetsare, Alla yrken · *Marknader*: Tyskland, Österrike, Schweiz, Sverige, Norge, Danmark, Finland, Estland, Lettland, Litauen · *Kunskap*: Guider, Kundcase, Ordlista, Kostnadskalkyl, Tidsplan, BackSkill Verified-standarden · *Företaget*: Om oss, Etisk rekrytering, Jobba hos oss, Press, Kontakt, Work in Europe (kandidater) · *Juridiskt*: Kontaktuppgifter & bolagsinfo, Integritetspolicy, Cookie-inställningar, AI-transparens, Klagomål, Villkor

**Footer bottom row**

- Brand line: logo + master tagline in the page language
- Contact block: {{phone_display}}, {{email_sales}}, registered address {{legal_address}}
- Market & language switcher (same component as the header), showing the current market
- Trust row: only badges actually held (e.g. quality seal for fair recruitment once awarded, ISO 27001 if certified). No placeholders in production
- Newsletter: one field plus consent checkbox (double opt-in)
- Social: LinkedIn first (B2B), YouTube for candidate videos
- Legal line: © {{year}} {{legal_entity}} · VAT {{vat_id}} · Registered office {{city}}

## 8. Page specifications

Titles ≤ 60 characters, meta descriptions 120–155 characters, exactly one H1, H2s as listed and in this order. English is the master copy, and German copy is given where DACH is the primary market. Other locales are transcreated from the English master by native copywriters, using each locale’s keywords. `{Placeholders}` in templates are filled per entity (role, country, term); `{{tokens}}` come from the Facts store.

### 8.1 `home` · T01 Home · Phase 1

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/` | Hire Verified Skilled Workers from Abroad \| BackSkill | Nurses, chefs, drivers and tradespeople, verified for skill and language and hired on your contract. Recognition, visas and onboarding handled. | Skilled workers from abroad who back your operation |
| DE | `/de-de/  /de-at/  /de-ch/` | Fachkräfte aus dem Ausland, geprüft & fest \| BackSkill | Pflegekräfte, Köche, Fahrer und Handwerker: geprüft auf Können und Sprache, direkt bei Ihnen angestellt. Anerkennung, Visum und Onboarding inklusive. | Fachkräfte aus dem Ausland, die Ihren Betrieb tragen |
| SV | `/sv-se/` | Rekrytera yrkesfolk från utlandet, verifierat \| BackSkill | Sjuksköterskor, kockar, chaufförer och hantverkare – verifierade och anställda direkt hos er. Legitimation, arbetstillstånd och introduktion ingår. | Yrkesfolk från utlandet som säkrar din drift |

**Lead (EN):** BackSkill finds, verifies and relocates nurses, chefs, drivers and tradespeople for employers in DACH, the Nordics and the Baltics. You review 3 verified dossiers, hire on your own contract, and we handle recognition, visas and onboarding.  
**Lead (DE):** BackSkill findet, prüft und begleitet Pflegekräfte, Köche, Berufskraftfahrer und Handwerker für Arbeitgeber in DACH, Skandinavien und dem Baltikum. Sie sehen 3 geprüfte Dossiers, stellen direkt bei sich ein, und wir übernehmen Anerkennung, Visum und Onboarding.  
**Lead (SV):** BackSkill hittar, verifierar och flyttar sjuksköterskor, kockar, chaufförer och hantverkare till arbetsgivare i Norden, DACH och Baltikum. Du får 3 verifierade profiler, anställer direkt, och vi sköter legitimation, arbetstillstånd och introduktion.  

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | Three verified dossiers, not thirty CVs | DossierPreview + VerifiedChecks | Every candidate passes the BackSkill Verified standard before you see them: credentials checked at source, a practical skills test, two reference calls and a CEFR language test. You get 3 dossiers within {{dossier_days}} working days of your brief, ready to interview. |
| 2 | Industries we staff | IndustryTiles | Healthcare and elderly care · Hospitality and kitchens · Transport and logistics · Construction and skilled trades. Each with roles we recruit for every week. |
| 3 | From brief to first shift in six steps | ProcessStepper | Brief, search and verify, three dossiers, interview and offer, recognition and visa, onboarding and first shift. One owner at BackSkill, and a live status page for every candidate. |
| 4 | Permanent hires, not temporary fixes | AgencyCompare | Temp staff fill this week’s rota. BackSkill hires stay on your own contract, so the knowledge stays in your team. Compare the cost over 24 months with your own numbers. |
| 5 | Every rule handled, in every market | MarketFacts (summary) + market list | Recognition of qualifications, work permits, visas, registration and, for EU secondment, A1 and posting notices. Germany, Austria, Switzerland, Sweden, Norway, Denmark, Finland, Estonia, Latvia, Lithuania. |
| 6 | Job-ready before day one | OnboardShowcase | Send us your SOPs, safety rules and handbook. We turn them into short courses in the job language that your new hire completes before arrival, so day one starts on the floor, not in a meeting room. |
| 7 | What it costs | CostRange | Direct hire from {{fee_from}} per hire, paid in milestones, with a {{guarantee_months}}-month replacement guarantee. Full ranges by role group on the pricing page. |
| 8 | Questions employers ask first | FAQAccordion | faq-employer, faq-time, faq-cost, faq-guarantee, faq-temp |
| 9 | Tell us the role. Get three dossiers. | CTABand | A 20-minute call is enough to start. Or ask our assistant now, day or night. |

**German copy**

| H2 (DE) | Text (DE) |
|---|---|
| Drei geprüfte Dossiers statt dreißig Lebensläufe | Jede Kandidatin und jeder Kandidat durchläuft den BackSkill-Verified-Standard, bevor Sie sie sehen: Nachweise an der Quelle geprüft, praktischer Fachtest, zwei Referenzgespräche und ein Sprachtest nach GER. Sie erhalten 3 Dossiers innerhalb von {{dossier_days}} Werktagen nach Ihrem Auftrag. |
| Branchen, für die wir rekrutieren | Pflege und Gesundheit · Gastronomie und Hotellerie · Transport und Logistik · Bau und Handwerk. |
| Vom Auftrag bis zur ersten Schicht in sechs Schritten | Auftrag, Suche und Prüfung, drei Dossiers, Interview und Angebot, Anerkennung und Visum, Onboarding und erste Schicht. Ein fester Ansprechpartner, und für jede Person eine Statusseite, die Sie jederzeit einsehen. |
| Festanstellung statt Lückenfüller | Zeitarbeit füllt den Dienstplan dieser Woche. BackSkill-Fachkräfte arbeiten mit Ihrem eigenen Vertrag, und das Wissen bleibt im Team. Vergleichen Sie die Kosten über 24 Monate mit Ihren Zahlen. |
| Anerkennung, Visum, Behörden: alles übernommen | Anerkennung ausländischer Berufsabschlüsse, beschleunigtes Fachkräfteverfahren, Arbeitserlaubnis, Visum, Anmeldung und bei EU-Entsendung A1 und Meldepflichten. In Deutschland, Österreich, der Schweiz, Skandinavien und dem Baltikum. |
| Einsatzbereit ab dem ersten Tag | Schicken Sie uns Ihre Arbeitsanweisungen, Sicherheitsregeln und Ihr Handbuch. Wir machen daraus kurze Kurse in der Fachsprache, die Ihre neue Fachkraft vor der Einreise abschließt. |
| Was es kostet | Direktanstellung ab {{fee_from}} pro Vermittlung, zahlbar nach Meilensteinen, mit {{guarantee_months}} Monaten Ersatzgarantie. |
| Was Arbeitgeber zuerst fragen | FAQ: faq-employer, faq-time, faq-cost, faq-guarantee, faq-temp |
| Nennen Sie uns die Stelle. Wir liefern drei Dossiers. | Ein Gespräch von 20 Minuten reicht für den Start. |

- **Keywords EN:** skilled workers from abroad, international recruitment agency Europe, hire foreign workers, verified candidates
- **Keywords DE:** Fachkräfte aus dem Ausland, internationale Personalvermittlung, ausländische Fachkräfte einstellen, Alternative zur Zeitarbeit
- **Keywords SV:** rekrytera från utlandet, utländsk arbetskraft, rekryteringsföretag, alternativ till bemanningsföretag
- **Schema:** Organization (EmploymentAgency), WebSite, FAQPage
- **Internal links:** Industries hub, how it works, pricing, BackSkill Verified, onboarding, compare-temp

### 8.2 `how-it-works` · T02 Process · Phase 1

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/how-it-works/` | How International Hiring Works: 6 Steps \| BackSkill | From brief to first shift: search, BackSkill Verified checks, 3 dossiers, offer, recognition, visa and onboarding. Who does what, and how long. | How BackSkill gets a verified hire into your team |
| DE | `/de-de/so-funktionierts/` | Fachkräfte aus dem Ausland: Ablauf in 6 Schritten | Vom Auftrag bis zur ersten Schicht: Suche, Prüfung, 3 Dossiers, Angebot, Anerkennung und Visum, Onboarding. Wer was macht und wie lange es dauert. | So kommt eine geprüfte Fachkraft in Ihr Team |
| SV | `/sv-se/sa-fungerar-det/` | Så rekryterar du från utlandet – 6 steg \| BackSkill | Från behov till första passet: sökning, verifiering, 3 profiler, erbjudande, legitimation, arbetstillstånd och introduktion i 6 steg. | Så får du en verifierad medarbetare på plats |

**Lead (EN):** Six steps, one owner, and a status page you can open any time. You make the hiring decision; we carry everything around it.  

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | Six steps from brief to first shift | ProcessStepper | 1 Brief (role, headcount, start window, site). 2 Search and verify in our talent corridors. 3 Three dossiers in {{dossier_days}} working days. 4 You interview and make the offer. 5 We file recognition, permits and visa. 6 Onboarding courses before arrival, then first shift with a 90-day check-in plan. |
| 2 | Two models: direct hire or Bridge | ModelCompare | Direct hire: the person is employed by you from day one, for permanent roles. Bridge: our EU entity employs EU-national skilled workers on secondment for up to {{bridge_max_months}} months with A1 coverage. It suits urgent or seasonal needs and can convert to direct hire. |
| 3 | What we need from you | Checklist | A clear brief, interview slots within a week of receiving the dossiers, a signed contract, and help with housing where possible. Everything else sits with us. |
| 4 | See every candidate’s status | StatusPreview | Documents, recognition file, visa appointment, flight, first day. Updated as it happens, visible to your HR team. |
| 5 | Questions about the process | FAQAccordion | faq-employer, faq-what-you-do, faq-time, faq-recognition |
| 6 | Start with one role | CTABand | Most clients start with a pilot of 2–5 hires, then scale. |

- **Keywords EN:** how to hire foreign workers, international recruitment process, hiring skilled workers from abroad steps
- **Keywords DE:** Ablauf Personalvermittlung Ausland, Fachkräfte aus dem Ausland einstellen Ablauf, beschleunigtes Fachkräfteverfahren
- **Keywords SV:** rekrytera från utlandet steg för steg, anställa utländsk arbetskraft process
- **Schema:** WebPage, HowTo-style ItemList, FAQPage
- **Internal links:** Direct hire, Bridge, Verified, onboarding, compliance hub, pricing

### 8.3 `direct-hire` · T03 Model · Phase 1

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/how-it-works/direct-hire/` | Direct Hire of International Skilled Workers \| BackSkill | Permanent hires on your own contract: verified candidates, recognition and visa handled, onboarding before arrival, replacement guarantee. | Direct hire: your contract, our backing |
| DE | `/de-de/so-funktionierts/direktanstellung/` | Direktanstellung internationaler Fachkräfte \| BackSkill | (adapt from EN) | Direktanstellung: Ihr Vertrag, unser Rückhalt |

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | Who it is for | Text + IndustryTiles | Employers who need people for years: wards, kitchens, fleets and workshops with permanent gaps. |
| 2 | What is included | Checklist | Sourcing, BackSkill Verified checks, 3 dossiers, offer support, recognition, permits and visa, relocation help, BackSkill Onboard courses, 90-day check-ins, replacement guarantee. |
| 3 | Cost and payment milestones | CostRange | Fee per hire from {{fee_from}}, split into milestones (signed contract, visa granted, first day). |
| 4 | Direct hire or Bridge? | ModelCompare | — |
| 5 | FAQ | FAQAccordion | faq-employer, faq-guarantee, faq-cost |

- **Keywords EN:** direct hire international recruitment, permanent placement foreign workers
- **Keywords DE:** Direktvermittlung Fachkräfte Ausland, Festanstellung statt Zeitarbeit
- **Keywords SV:** direktrekrytering från utlandet
- **Schema:** Service, Offer, FAQPage
- **Internal links:** Pricing, Bridge, how it works

### 8.4 `bridge` · T03 Model · Phase 1

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/how-it-works/bridge/` | Bridge: EU Skilled Workers on Secondment with A1 \| BackSkill | Need people within weeks? EU skilled workers on secondment, A1 and posting notices handled, one invoice, with the option to hire them directly later. | Bridge: verified EU skilled workers within weeks |
| DE | `/de-de/so-funktionierts/bridge-entsendung/` | Bridge: EU-Fachkräfte per Entsendung mit A1 \| BackSkill | (adapt from EN) | Bridge: geprüfte EU-Fachkräfte in wenigen Wochen |

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | When Bridge makes sense | Text | Season peaks, project backlogs, or a gap while a direct hire is in recognition. Bridge is time-boxed by design: up to {{bridge_max_months}} months. |
| 2 | How it works legally | MarketFacts (posting) | The worker stays employed by our EU entity, is covered by an A1 certificate, and we file the posting notice in your country (e.g. the Zoll Meldeportal in Germany, ZKO in Austria, Arbetsmiljöverket in Sweden, RUT in Denmark). Local minimum pay and working-time rules apply. |
| 3 | From Bridge to direct hire | ProcessStepper (short) | Like the person? Convert them to your own contract with a conversion fee of {{bridge_conversion_fee}}. |
| 4 | Bridge vs temp agency | AgencyCompare | — |
| 5 | FAQ | FAQAccordion | faq-employer, faq-time |

- **Keywords EN:** EU posted workers, A1 certificate secondment, posting of workers agency
- **Keywords DE:** Entsendung Fachkräfte EU, A1-Bescheinigung, Entsendung statt Zeitarbeit
- **Keywords SV:** utstationering EU arbetskraft, A1-intyg
- **Schema:** Service, Offer, FAQPage
- **Internal links:** Compliance posting page, direct hire, pricing

### 8.5 `verified` · T03 Standard · Phase 1

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/how-it-works/backskill-verified/` | BackSkill Verified: How We Check Every Candidate | Four checks before you see a candidate: credentials at source, practical skills test, two reference calls, CEFR language test. Read the full standard. | BackSkill Verified: four checks before you see a candidate |
| DE | `/de-de/so-funktionierts/backskill-verified/` | BackSkill Verified: So prüfen wir jede Fachkraft | (adapt from EN) | BackSkill Verified: vier Prüfungen, bevor Sie eine Fachkraft sehen |

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | Check 1: credentials verified at source | VerifiedChecks | Diplomas, licences and transcripts confirmed with the issuing institution or register, plus a recognition pre-check for your market. |
| 2 | Check 2: a practical skills test for the role | Text + examples per industry | Clinical scenarios for nurses, a cooking test for chefs, a driving and vehicle-check assessment for drivers, a trade test for electricians and welders. Assessed by practitioners, recorded in the dossier. |
| 3 | Check 3: two reference calls | Text | Two former supervisors, called by us, with a structured question set. |
| 4 | Check 4: language rated on the CEFR scale | Text | Tested by an accredited provider (e.g. telc, Goethe, ÖSD, Folkuniversitetet). The level and test date appear on the dossier. |
| 5 | What a dossier contains | DossierPreview | Profile, check results, availability, salary expectations, and a short video introduction. |
| 6 | Who decides | Text | Our assessors document the results; you make the hiring decision. No automated ranking decides who you see. |

- **Keywords EN:** verified candidates, candidate skills assessment, pre-screened skilled workers
- **Keywords DE:** geprüfte Fachkräfte, Kompetenzprüfung Bewerber, Sprachtest GER B2
- **Keywords SV:** verifierade kandidater, kompetensbedömning
- **Schema:** WebPage, DefinedTerm (BackSkill Verified)
- **Internal links:** Role pages, how it works, fair recruitment

### 8.6 `onboard` · T03 Feature · Phase 1

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/how-it-works/onboarding/` | Onboarding International Hires Before Day One | Your SOPs and safety rules become short job-language courses your new hire completes before arrival. Track progress per person. | Job-ready before day one |
| DE | `/de-de/so-funktionierts/onboarding/` | Onboarding vor dem ersten Arbeitstag \| BackSkill | (adapt from EN) | Einsatzbereit ab dem ersten Tag |

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | Your documents become their first training | OnboardShowcase | Upload handbooks, SOPs, hygiene and safety rules. Within days they become short courses with quizzes in the local job language, mobile-first. |
| 2 | Job language, not textbook language | Text | Handover phrases on a ward, kitchen calls during service, loading instructions at the dock: vocabulary from your own workplace. |
| 3 | Progress you can see | StatusPreview (learning) | Completion and quiz results per hire, before and after arrival. |
| 4 | Included in every direct hire | CostRange (note) | No extra licence and no LMS project. |

- **Keywords EN:** onboarding international employees, pre-arrival training, job language training
- **Keywords DE:** Onboarding ausländische Fachkräfte, Fachsprache Pflege lernen, Einarbeitung internationale Mitarbeiter
- **Keywords SV:** introduktion utländska medarbetare, yrkessvenska
- **Schema:** Service
- **Internal links:** How it works, role pages, home

### 8.7 `industries` · T04 Hub · Phase 1

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/industries/` | Skilled Workers from Abroad by Industry \| BackSkill | Healthcare, hospitality, logistics and skilled trades: see the roles we recruit, typical timelines and the rules in your market. | Skilled workers for the industries that keep Europe running |
| DE | `/de-de/branchen/` | Fachkräfte aus dem Ausland nach Branche \| BackSkill | (adapt from EN) | Fachkräfte für die Branchen, die Europa am Laufen halten |
| SV | `/sv-se/branscher/` | (adapt from EN) | (adapt from EN) | (adapt from EN) |

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | Choose your industry | IndustryTiles | — |
| 2 | Roles we recruit most | RoleGrid | — |
| 3 | Results by industry | CaseStudyCard ×3 | — |
| 4 | Book a call | CTABand | — |

- **Keywords EN:** international recruitment by industry
- **Keywords DE:** Fachkräfte aus dem Ausland Branchen
- **Schema:** CollectionPage, ItemList
- **Internal links:** 4 industry pages, roles hub

### 8.8 `industry-healthcare` · T04 Industry · Phase 1

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/industries/healthcare/` | International Nurses & Care Staff for Europe \| BackSkill | Registered nurses and care assistants with tested language skills, recognition handled, onboarding before arrival. For hospitals, care homes and home care. | Nurses and care staff who stay on your ward |
| DE | `/de-de/branchen/pflege/` | Pflegekräfte aus dem Ausland für Klinik & Pflege \| BackSkill | Pflegefachkräfte und Pflegehilfskräfte mit geprüftem Deutsch, Anerkennung begleitet, Onboarding vor Einreise. Für Klinik, Pflegeheim und ambulant. | Pflegekräfte aus dem Ausland, die auf Ihrer Station bleiben |
| SV | `/sv-se/branscher/vard-omsorg/` | Vårdpersonal från utlandet – sjuksköterskor \| BackSkill | Sjuksköterskor och undersköterskor med testad svenska. Vi sköter legitimation via Socialstyrelsen och introduktion före ankomst. | Vårdpersonal från utlandet som stannar |

**Lead (EN):** For hospitals, care homes and home-care services in DACH and the Nordics: registered nurses and care assistants, language tested, recognition and visa handled.  
**Lead (DE):** Für Kliniken, stationäre Pflege und ambulante Dienste: Pflegefachkräfte und Pflegehilfskräfte mit geprüftem Deutsch. Wir übernehmen Anerkennung, Visum und Einarbeitung.  

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | Roles we recruit in care | RoleGrid | Registered nurses · Care assistants · Specialist nurses (ICU, OR, paediatrics) · Physiotherapists. |
| 2 | For hospitals, care homes and home care | Tabs by facility type | Hospitals need specialist wards covered; care homes need stable teams and refinancing; home care needs a driving licence and confidence on solo visits. Each tab shows the right roles and timeline. |
| 3 | Recognition, step by step | MarketFacts + TimelinePlanner | In Germany the state authority issues a deficit notice; the nurse starts as a care assistant while completing an adaptation course or knowledge test. In Sweden, Socialstyrelsen issues the licence after language and knowledge tests. We plan the path per market before you sign. |
| 4 | Language that works on the ward | VerifiedChecks + OnboardShowcase | B2 tested before the interview, plus ward-language modules built from your own handover and documentation standards. |
| 5 | Costs and refinancing | CostRange | Fee ranges for regulated care roles, plus the funding and refinancing routes available in your market. |
| 6 | Questions from care leaders | FAQAccordion | faq-time, faq-language, faq-recognition, faq-guarantee |

**German copy**

| H2 (DE) | Text (DE) |
|---|---|
| Diese Pflegeberufe vermitteln wir | Pflegefachkräfte · Pflegehilfskräfte · Fachpflege (Intensiv, OP, Pädiatrie) · Physiotherapie. |
| Für Klinik, stationäre Pflege und ambulanten Dienst | Kliniken brauchen Fachbereiche besetzt, Pflegeheime stabile Teams und Refinanzierung, ambulante Dienste Führerschein und Sicherheit bei Einzeleinsätzen. |
| Anerkennung Schritt für Schritt | Die zuständige Landesbehörde erteilt einen Defizitbescheid. Die Pflegekraft beginnt als Pflegehilfskraft und absolviert parallel Anpassungslehrgang oder Kenntnisprüfung. Wir planen den Weg vor Vertragsunterzeichnung. |
| Deutsch, das auf Station funktioniert | B2 vor dem Interview geprüft, dazu Fachsprache-Module aus Ihren Übergabe- und Dokumentationsstandards. |
| Kosten und Refinanzierung | Kostenrahmen für Pflegeberufe und die Refinanzierungswege in Ihrem Bundesland (z. B. über die Pflegesatzverhandlung nach § 75 SGB XI). |

- **Keywords EN:** international nurses recruitment Europe, hire nurses from abroad, care workers from abroad
- **Keywords DE:** Pflegekräfte aus dem Ausland, ausländische Pflegefachkräfte einstellen, Personalvermittlung Pflege Ausland, Anerkennung Pflegefachkraft
- **Keywords SV:** rekrytera sjuksköterskor från utlandet, vårdpersonal från utlandet, legitimation sjuksköterska utländsk utbildning
- **Schema:** Service, FAQPage, BreadcrumbList
- **Internal links:** Role pages (nurses, care assistants), recognition, pricing, guides on Kenntnisprüfung

### 8.9 `industry-hospitality` · T04 Industry · Phase 1

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/industries/hospitality/` | Chefs & Hospitality Staff from Abroad \| BackSkill | Chefs, cooks and kitchen staff with a tested practical cooking assessment. Permanent hires or fast EU Bridge for the season. | A kitchen brigade you can plan the season around |
| DE | `/de-de/branchen/gastronomie-hotellerie/` | Köche & Hotelpersonal aus dem Ausland \| BackSkill | (adapt from EN) | Ein Küchenteam, mit dem Sie die Saison planen können |
| SV | `/sv-se/branscher/restaurang-hotell/` | Kockar & hotellpersonal från utlandet \| BackSkill | (adapt from EN) | Ett kökslag du kan planera säsongen med |

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | Roles | RoleGrid | Chefs de partie, cooks, sous chefs, kitchen assistants, housekeeping. |
| 2 | Tested at the stove, not on paper | VerifiedChecks | A practical cooking test assessed by a chef, recorded on video for your review. |
| 3 | Season in weeks: Bridge | ModelCompare | EU chefs on secondment for the peak, with an option to hire them directly. |
| 4 | Results | CaseStudyCard | — |
| 5 | FAQ | FAQAccordion | — |

- **Keywords EN:** hire chefs from abroad, hospitality staff Europe
- **Keywords DE:** Köche aus dem Ausland, Personal Gastronomie Ausland, Saisonkräfte Hotel
- **Keywords SV:** kockar från utlandet, restaurangpersonal
- **Schema:** Service, FAQPage
- **Internal links:** Chef role, Bridge, pricing

### 8.10 `industry-logistics` · T04 Industry · Phase 1

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/industries/logistics/` | Truck Drivers & Logistics Staff from Abroad \| BackSkill | CE drivers, bus drivers and warehouse operatives, licence conversion and Code 95 handled. Start with a pilot of 3–5 drivers. | Drivers and warehouse teams that keep your routes running |
| DE | `/de-de/branchen/transport-logistik/` | Berufskraftfahrer & Lagerpersonal aus dem Ausland | (adapt from EN) | Fahrer und Lagerteams, die Ihre Touren sichern |
| SV | `/sv-se/branscher/transport-logistik/` | Lastbilschaufförer från utlandet \| BackSkill | (adapt from EN) | Chaufförer och lagerpersonal som håller rutterna igång |

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | Roles | RoleGrid | CE truck drivers, bus drivers (D), forklift and warehouse operatives. |
| 2 | Licence conversion and Code 95 | MarketFacts | Which licences can be exchanged, which need a test, and how professional-driver qualification (Code 95) is completed in your market. |
| 3 | Pilot first, then scale | Text + TimelinePlanner | Start with 3–5 drivers, measure, then plan quarterly cohorts. |
| 4 | FAQ | FAQAccordion | — |

- **Keywords EN:** hire truck drivers from abroad, CE drivers Europe recruitment
- **Keywords DE:** Berufskraftfahrer aus dem Ausland, LKW-Fahrer aus Drittstaaten, Führerscheinumschreibung
- **Keywords SV:** lastbilschaufförer från utlandet, CE-chaufför rekrytering
- **Schema:** Service, FAQPage
- **Internal links:** Truck-driver role, timeline planner

### 8.11 `industry-trades` · T04 Industry · Phase 1

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/industries/skilled-trades/` | Electricians, Welders & Tradespeople from Abroad | Trade-tested electricians, welders, CNC operators and mechatronics technicians, with certificates checked against local rules. | Trade-tested skilled workers for your backlog |
| DE | `/de-de/branchen/bau-handwerk/` | Elektriker, Schweißer & Handwerker aus dem Ausland | (adapt from EN) | Praxisgeprüfte Handwerker für Ihre Auftragslage |
| SV | `/sv-se/branscher/bygg-hantverk/` | Elektriker, svetsare & hantverkare från utlandet \| BackSkill | (adapt from EN) | Yrkestestade hantverkare för orderboken |

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | Roles | RoleGrid | Electricians, welders, CNC operators, industrial mechanics, mechatronics technicians, plumbers and HVAC technicians. |
| 2 | Certificates that count locally | MarketFacts | Welding certificates (ISO 9606), electrical authorisations and safety cards per market. |
| 3 | Trade test before the interview | VerifiedChecks | — |
| 4 | Cheaper than temp labour? | AgencyCompare | — |
| 5 | FAQ | FAQAccordion | — |

- **Keywords EN:** hire electricians from abroad, welders recruitment Europe
- **Keywords DE:** Elektriker aus dem Ausland, Schweißer aus dem Ausland, Handwerker aus dem Ausland
- **Keywords SV:** elektriker från utlandet, svetsare rekrytering
- **Schema:** Service, FAQPage
- **Internal links:** Trade role pages, compare-temp

### 8.12 `role-nurses` · T05 Role (full example) · Phase 1

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/roles/registered-nurses/` | Hire Nurses from Abroad: B2 & Recognition \| BackSkill | Registered nurses with B2 tested before interview, recognition and visa handled, ward-language onboarding. See the timeline and costs for your market. | Registered nurses from abroad, B2 tested and recognition-ready |
| DE | `/de-de/berufe/pflegefachkraefte/` | Pflegefachkräfte aus dem Ausland: B2 & Anerkennung | Pflegefachkräfte mit geprüftem B2 vor dem Interview. Anerkennung und Visum begleitet, Fachsprache-Onboarding. Zeitplan und Kosten für Ihr Bundesland. | Pflegefachkräfte aus dem Ausland, mit B2 geprüft und bereit zur Anerkennung |
| SV | `/sv-se/yrken/sjukskoterskor/` | Sjuksköterskor från utlandet med legitimation \| BackSkill | Sjuksköterskor med testad svenska före intervju. Vi sköter legitimationen hos Socialstyrelsen och arbetstillståndet. Se tidsplan och kostnad. | Sjuksköterskor från utlandet, språktestade och redo för legitimation |

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | Who you meet in the interview | DossierPreview | Bachelor’s-level or 3-year diploma nurses with at least {{min_years_nurse}} years’ experience, B2 tested in the local language, a clinical scenario assessment, and two reference calls. |
| 2 | How long it takes, step by step | TimelinePlanner + MarketFacts | Brief to dossiers: {{dossier_days}} working days. Offer to first day: {{ttf_nurse_market}}. Full recognition: typically {{recognition_months_market}} after arrival. The nurse works as a care assistant until recognition. |
| 3 | Language: B2 tested, ward language trained | VerifiedChecks + OnboardShowcase | Certified B2 before the interview. Then modules on handovers, documentation and patient communication, built from your own standards. |
| 4 | Recognition and visa handled | MarketFacts | We file with the competent authority, track the deficit notice, and book the adaptation course or knowledge test. Visa via the accelerated skilled-worker procedure where available. |
| 5 | Cost and refinancing | CostRange | Fee range for registered nurses: {{fee_range_care_regulated}}. Ask about refinancing in your state or region. |
| 6 | Where our nurses come from | CorridorCard ×n | Active corridors only, each with its language partner and ethics note. |
| 7 | FAQ | FAQAccordion | faq-time, faq-language, faq-recognition, faq-guarantee |
| 8 | Get three nurse dossiers | CTABand | — |

**German copy**

| H2 (DE) | Text (DE) |
|---|---|
| Wen Sie im Interview kennenlernen | Pflegefachkräfte mit Bachelor oder dreijähriger Ausbildung, mindestens {{min_years_nurse}} Jahre Berufserfahrung, B2 geprüft, mit klinischem Fallgespräch und zwei Referenzgesprächen. |
| Wie lange es dauert | Auftrag bis Dossiers: {{dossier_days}} Werktage. Zusage bis erster Arbeitstag: {{ttf_nurse_de}}. Anerkennung: in der Regel {{recognition_months_de}} nach Einreise. Bis dahin arbeitet die Pflegekraft als Pflegehilfskraft. |
| Deutsch: B2 geprüft, Fachsprache trainiert | Zertifiziertes B2 vor dem Interview, danach Module zu Übergabe, Dokumentation und Patientengespräch aus Ihren eigenen Standards. |
| Anerkennung und Visum übernommen | Antrag bei der zuständigen Behörde, Defizitbescheid, Anpassungslehrgang oder Kenntnisprüfung, Visum über das beschleunigte Fachkräfteverfahren (§ 81a AufenthG). |
| Kosten und Refinanzierung | Kostenrahmen Pflegefachkraft: {{fee_range_care_regulated}}. Refinanzierung je nach Bundesland, z. B. über die Pflegesatzverhandlung. |

- **Keywords EN:** hire nurses from abroad, international nurse recruitment agency, foreign nurses Germany
- **Keywords DE:** Pflegefachkräfte aus dem Ausland, ausländische Pflegekräfte einstellen, Anerkennung Pflegefachkraft, Kenntnisprüfung Pflege, Pflegekräfte B2
- **Keywords SV:** sjuksköterskor från utlandet, rekrytera sjuksköterskor, legitimation utländsk sjuksköterska
- **Schema:** Service, Offer, FAQPage, BreadcrumbList
- **Internal links:** Healthcare industry, recognition, pricing, guide Kenntnisprüfung, corridors

### 8.13 `role-template` · T05 Role (template) · Phase 1

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/roles/{role}/` | Hire {Role plural} from Abroad: {Key criterion} \| BackSkill | {Role plural} with {verified criterion}, {licence/certificate} handled, onboarding before arrival. See timeline and cost for your market. | {Role plural} from abroad, {skill proof} and ready for {market} |
| DE | `/{de-xx}/berufe/{beruf}/` | {Beruf Plural} aus dem Ausland: {Kriterium} \| BackSkill | (adapt from EN) | {Beruf Plural} aus dem Ausland, {Nachweis} und bereit für {Markt} |
| SV | `/sv-se/yrken/{yrke}/` | {Yrke} från utlandet: {kriterium} \| BackSkill | (adapt from EN) | (adapt from EN) |

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | Who you meet in the interview | DossierPreview | Requirements, experience, language level, test type. |
| 2 | How long it takes | TimelinePlanner | — |
| 3 | {Licence / certificate} recognised locally | MarketFacts | — |
| 4 | Tested before you meet them | VerifiedChecks | — |
| 5 | Cost | CostRange | — |
| 6 | FAQ | FAQAccordion | — |
| 7 | Get three dossiers | CTABand | — |

- **Keywords EN:** hire {role} from abroad
- **Keywords DE:** {Beruf} aus dem Ausland
- **Keywords SV:** {yrke} från utlandet
- **Schema:** Service, Offer, FAQPage
- **Internal links:** Industry, market compliance, pricing

### 8.14 `pricing` · T07 Pricing · Phase 1

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/pricing/` | Cost of Hiring Skilled Workers from Abroad \| BackSkill | Fee ranges per role group, what is included, when you pay and the replacement guarantee. Compare with temp staffing in the calculator. | What it costs to hire a skilled worker from abroad |
| DE | `/de-de/kosten/` | Was kostet eine Fachkraft aus dem Ausland? \| BackSkill | Kostenrahmen je Berufsgruppe, Leistungsumfang, Zahlung nach Meilensteinen, Ersatzgarantie und Refinanzierung. Mit Rechner zum Vergleich mit Zeitarbeit. | Was eine Fachkraft aus dem Ausland kostet |
| SV | `/sv-se/priser/` | Priser: Vad kostar rekrytering från utlandet? \| BackSkill | Prisintervall per yrkesgrupp, vad som ingår, när du betalar och vår ersättningsgaranti. Jämför med bemanningsföretag i kalkylen. | Vad det kostar att rekrytera från utlandet |

**Lead (EN):** Published ranges, paid in milestones, backed by a replacement guarantee. No up-front retainer.  
**Lead (DE):** Veröffentlichte Preisrahmen, Zahlung nach Meilensteinen, mit Ersatzgarantie. Keine Vorauszahlung.  

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | Fee ranges by role group | CostRange (table) | Regulated care · Care assistants · Hospitality · Logistics · Skilled trades. Each row: fee range in local currency, typical time to start, what is included. |
| 2 | What is included | Checklist | Sourcing, BackSkill Verified checks, 3 dossiers, recognition, permits and visa, relocation support, BackSkill Onboard, 90-day check-ins. |
| 3 | When you pay | Milestone bar | {{milestone_split}}: contract signed · visa granted · first working day. |
| 4 | Replacement guarantee | Text | {{guarantee_months}} months. If a hire leaves for reasons on their side, we replace them at no extra fee. |
| 5 | Funding and refinancing by market | MarketFacts (funding) | Germany: refinancing of recruitment costs for long-term care facilities via Pflegesatz negotiations (§ 75 SGB XI, rules differ by state). Other markets: public employment-service support where available. Each entry dated, with its source. |
| 6 | Compare with temp staffing | CostCalculator | — |
| 7 | FAQ | FAQAccordion | faq-cost, faq-guarantee, faq-temp |

- **Keywords EN:** cost of hiring foreign workers, international recruitment fees, recruitment agency fees Europe
- **Keywords DE:** Kosten Fachkraft aus dem Ausland, Kosten Anwerbung Pflegekraft, Vermittlungsgebühr Pflegekraft, Refinanzierung Anwerbekosten
- **Keywords SV:** kostnad rekrytering från utlandet, rekryteringsarvode
- **Schema:** WebPage, Offer (priceSpecification ranges), FAQPage
- **Internal links:** Calculator, compare-temp, direct hire, Bridge

### 8.15 `compliance` · T08 Hub · Phase 1

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/compliance/` | Recognition, Work Permits & Posting Rules \| BackSkill | The rules for hiring skilled workers from abroad in DACH, the Nordics and the Baltics: recognition, permits, visas, EU posting and A1. Dated and sourced. | The rules of international hiring, market by market |
| DE | `/de-de/recht-anerkennung/` | Anerkennung, Arbeitserlaubnis & Entsendung \| BackSkill | (adapt from EN) | Die Regeln für internationale Fachkräfte, Land für Land |
| SV | `/sv-se/regler-legitimation/` | Legitimation, arbetstillstånd & utstationering \| BackSkill | (adapt from EN) | (adapt from EN) |

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | Recognition of qualifications | Card → recognition | — |
| 2 | Work permits and visas | Card → work permits | — |
| 3 | EU posting and A1 | Card → posting | — |
| 4 | Fair recruitment | Card → fair | — |
| 5 | Country guides | Market grid (10 markets) | One guide per market with authorities, timelines and thresholds. |
| 6 | Who keeps this current | AuthorBox | Reviewed by {{compliance_lead_name}}, {{credential}}. Last review {{date}}. |

- **Keywords EN:** hiring foreign workers rules Europe
- **Keywords DE:** Anerkennung ausländischer Berufsabschlüsse, Arbeitserlaubnis Fachkräfte
- **Keywords SV:** regler anställa utländsk arbetskraft
- **Schema:** CollectionPage
- **Internal links:** Sub-pages, market guides

### 8.16 `compliance-recognition` · T08 Topic · Phase 1

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/compliance/recognition/` | Recognition of Foreign Qualifications \| BackSkill | Which professions need recognition, which authority decides, how long it takes and what employees can do meanwhile. Per market, dated. | Recognition of foreign qualifications: how it works in your market |
| DE | `/de-de/recht-anerkennung/anerkennung/` | Anerkennung ausländischer Abschlüsse: Ablauf & Dauer | (adapt from EN) | Anerkennung ausländischer Berufsabschlüsse: so läuft es in Ihrem Land |
| SV | `/sv-se/regler-legitimation/legitimation/` | Legitimation med utländsk utbildning \| BackSkill | (adapt from EN) | (adapt from EN) |

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | Which professions need recognition | FactBox | Regulated professions (nurses, physiotherapists, some trades) need recognition before working in full. Non-regulated roles need no formal recognition, but recognition can still raise pay and visa options. |
| 2 | Who decides in each market | MarketFacts table | DE: state authorities. AT: Nostrifikation and the ministry for health professions. CH: SRK for nursing. SE: Socialstyrelsen. NO: Helsedirektoratet. DK: Styrelsen for Patientsikkerhed. FI: Valvira. EE: Terviseamet. Verify every entry before publishing. |
| 3 | Working while recognition is in progress | FactBox | In Germany a nurse can work as a care assistant during the adaptation period. Rules differ by market. |
| 4 | Adaptation course or knowledge test | Comparison | — |
| 5 | How BackSkill runs the file | ProcessStepper (short) | — |
| 6 | FAQ | FAQAccordion | faq-recognition |

- **Keywords EN:** recognition of foreign qualifications Germany, nurse licence Sweden foreign
- **Keywords DE:** Anerkennung ausländischer Berufsabschlüsse, Anerkennung Pflegefachkraft Dauer, Defizitbescheid, Anpassungslehrgang, Kenntnisprüfung
- **Keywords SV:** legitimation utländsk utbildning, Socialstyrelsen legitimation sjuksköterska
- **Schema:** Article, FAQPage, Person (reviewer)
- **Internal links:** Role pages, guides

### 8.17 `compliance-permits` · T08 Topic · Phase 1

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/compliance/work-permits-visas/` | Work Permits & Visas for Skilled Workers \| BackSkill | Permit types, salary thresholds and processing times for skilled workers in DACH, the Nordics and the Baltics, with official sources. | Work permits and visas for skilled workers |
| DE | `/de-de/recht-anerkennung/arbeitserlaubnis-visum/` | Arbeitserlaubnis & Visum für Fachkräfte \| BackSkill | (adapt from EN) | Arbeitserlaubnis und Visum für Fachkräfte |

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | Permit routes per market | MarketFacts table | DE: skilled-worker visa, EU Blue Card, accelerated procedure. AT: Rot-Weiß-Rot-Karte. CH: EU/EFTA free movement, tight third-country quotas. SE: work permit with salary threshold. NO: skilled-worker permit. DK: positive list and pay limit schemes. FI: residence permit for work. EE, LV, LT: national registration and quota schemes. |
| 2 | Processing times | MarketFacts | Dated values from official sources and our own cases. |
| 3 | Family members | FactBox | — |
| 4 | FAQ | FAQAccordion | — |

- **Keywords EN:** work permit skilled workers Europe, EU Blue Card
- **Keywords DE:** Arbeitserlaubnis Fachkräfte, Visum Fachkräfte, beschleunigtes Fachkräfteverfahren, Blaue Karte EU
- **Schema:** Article, FAQPage
- **Internal links:** Market guides

### 8.18 `compliance-posting` · T08 Topic · Phase 1

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/compliance/eu-posting-a1/` | EU Posting of Workers & A1 Certificate Explained \| BackSkill | When posting applies, what the A1 certificate covers, which notice to file in each country, and which local pay rules apply. | EU posting and the A1 certificate, explained |
| DE | `/de-de/recht-anerkennung/entsendung-a1/` | EU-Entsendung & A1-Bescheinigung erklärt \| BackSkill | (adapt from EN) | EU-Entsendung und A1-Bescheinigung, verständlich erklärt |

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | What posting is and is not | FactBox | — |
| 2 | The A1 certificate | FactBox | — |
| 3 | Posting notices by country | MarketFacts table | DE Zoll Meldeportal-Mindestlohn · AT ZKO · CH online notification · SE Arbetsmiljöverket · NO tax and HMS rules · DK RUT · FI occupational safety authority · EE, LV, LT labour inspectorates. Verify before publishing. |
| 4 | How Bridge uses posting | Link card | — |

- **Keywords EN:** A1 certificate posting, posted workers directive
- **Keywords DE:** A1-Bescheinigung, Entsendung Meldepflicht, Arbeitnehmerentsendung
- **Keywords SV:** utstationering anmälan Arbetsmiljöverket, A1-intyg
- **Schema:** Article, FAQPage
- **Internal links:** Bridge

### 8.19 `fair-recruitment` · T15 Trust · Phase 1

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/compliance/fair-recruitment/` | Fair Recruitment Policy: Employer Pays, Always \| BackSkill | No fees for candidates, written contracts in their language, ethical source countries and a public complaints procedure. | Fair recruitment: the employer pays, always |
| DE | `/de-de/recht-anerkennung/faire-anwerbung/` | Faire Anwerbung: Arbeitgeber zahlt, immer \| BackSkill | (adapt from EN) | Faire Anwerbung: Der Arbeitgeber zahlt, immer |

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | Our principles | List | Employer pays · Written contracts in the candidate’s language before departure · No retention of documents · Source countries checked against the WHO health-workforce safeguards list. |
| 2 | Standards we follow | Badge row | Only standards and seals actually held. |
| 3 | Complaints procedure | Form + contact | Open to candidates, employees and third parties, available in English and source languages. |

- **Keywords EN:** ethical international recruitment, employer pays principle
- **Keywords DE:** faire Anwerbung Pflege, Gütesiegel faire Anwerbung, Employer Pays
- **Keywords SV:** etisk rekrytering
- **Schema:** WebPage
- **Internal links:** About, candidates

### 8.20 `market-guide` · T09 Market guide · Phase 1

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/markets/{country}/  (e.g. /en/markets/sweden/)` | Hiring Skilled Workers in {Country}: Permits & Rules \| BackSkill | Work permits, recognition, salary thresholds, processing times and posting rules for hiring skilled workers in {Country}. Updated {{month_year}}. | Hiring skilled workers from abroad in {Country} |
| DE | `/de-de/recht-anerkennung/laender/{land}/` | Fachkräfte in {Land} einstellen: Regeln & Fristen \| BackSkill | (adapt from EN) | Fachkräfte aus dem Ausland in {Land} einstellen |

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | The short answer | FactBox | 40–60 words: main permit route, typical total time, the key threshold. |
| 2 | Work permit routes | MarketFacts | — |
| 3 | Recognition for regulated roles | MarketFacts | — |
| 4 | EU posting in {Country} | MarketFacts | — |
| 5 | Roles in demand | RoleGrid | — |
| 6 | Hire in {Country} with BackSkill | CTABand | Links to the local-language locale home. |

- **Keywords EN:** hire foreign workers {country}, work permit {country} employer
- **Keywords DE:** Fachkräfte {Land} einstellen
- **Schema:** Article, FAQPage, Person
- **Internal links:** Locale home for that market, compliance pages

### 8.21 `compare-temp` · T10 Comparison · Phase 1

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/compare/backskill-vs-temp-agency/` | International Hiring vs Temp Agency: Cost \| BackSkill | Compare the cost over 24 months, retention, control and compliance burden of temp staffing versus permanent international hires. With calculator. | Stop renting gaps: international hiring vs temp staffing |
| DE | `/de-de/vergleich/backskill-vs-zeitarbeit/` | Fachkräfte aus dem Ausland oder Zeitarbeit? \| BackSkill | (adapt from EN) | Keine Lückenfüller: internationale Fachkräfte vs. Zeitarbeit |
| SV | `/sv-se/jamfor/backskill-vs-bemanningsforetag/` | Rekrytera från utlandet vs bemanningsföretag \| BackSkill | (adapt from EN) | Sluta hyra nödlösningar: rekrytering vs bemanning |

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | The short answer | FactBox | — |
| 2 | Cost over 24 months | CostCalculator + AgencyCompare | Assumptions visible: hourly temp rate, fill rate, onboarding time, retention. |
| 3 | Retention and team knowledge | Text | — |
| 4 | When temp staffing is still right | Text | Short peaks under 3 months. Being honest here builds trust and earns citations. |
| 5 | Your numbers | CTABand | — |

- **Keywords EN:** temp agency vs permanent hire cost, alternative to temp agency
- **Keywords DE:** Alternative zur Zeitarbeit, Zeitarbeit Kosten Pflege, Leiharbeit vs Festanstellung
- **Keywords SV:** alternativ till bemanningsföretag, bemanning kostnad vård
- **Schema:** Article, FAQPage
- **Internal links:** Pricing, calculator, direct hire

### 8.22 `tools-calculator` · T11 Tool · Phase 1

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/tools/cost-calculator/` | Cost Calculator: Permanent Hire vs Temp Staff \| BackSkill | Enter your temp rate and headcount and see the 24-month cost and break-even month of permanent international hires. Free, no sign-up. | What would permanent international hires save you? |
| DE | `/de-de/rechner/kostenrechner/` | Kostenrechner: Fachkraft aus dem Ausland vs. Zeitarbeit | (adapt from EN) | Was sparen Sie mit festangestellten Fachkräften aus dem Ausland? |
| SV | `/sv-se/verktyg/kostnadskalkyl/` | Kostnadskalkyl: rekrytering vs bemanning \| BackSkill | (adapt from EN) | (adapt from EN) |

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | Calculator | CostCalculator | The result shows at once; no email required. |
| 2 | How we calculate | Text | All assumptions listed and editable. |
| 3 | Talk it through | CTABand | — |

- **Keywords EN:** recruitment cost calculator
- **Keywords DE:** Kostenrechner Personalvermittlung, Zeitarbeit Kosten Rechner
- **Keywords SV:** kostnadskalkyl rekrytering
- **Schema:** WebApplication
- **Internal links:** Pricing, compare-temp

### 8.23 `guide-template` · T12 Guide · Phase 1

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/resources/guides/{slug}/` | {Question or topic} ({year}) \| BackSkill | Answer the question in one sentence with a number, then name what the guide covers: steps, costs, timelines and official sources. | {Question exactly as the buyer asks it} |
| DE | `/de-de/wissen/ratgeber/{slug}/` | {Frage oder Thema} ({Jahr}) \| BackSkill | (adapt from EN) | {Frage, wie der Einkäufer sie stellt} |

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | {Question H2 1} | FactBox | 40–60 word answer with a number and its source, then detail. |
| 2 | {Question H2 2…n} | Text + tables | — |
| 3 | Frequently asked | FAQAccordion | — |
| 4 | Next step | CTABand + RelatedLinks | — |

- **Keywords EN:** One primary question keyword per guide
- **Keywords DE:** Ein Haupt-Keyword (Frage) pro Ratgeber
- **Schema:** Article, FAQPage, Person (author)
- **Internal links:** Role, compliance, tools

### 8.24 `glossary-template` · T13 Glossary · Phase 1

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/resources/glossary/{term}/` | {Term}: Meaning for Employers \| BackSkill | {Term} explained in plain language: what it is, who issues it, what it means for hiring. | {Term} |
| DE | `/de-de/wissen/lexikon/{begriff}/` | {Begriff}: Bedeutung für Arbeitgeber \| BackSkill | (adapt from EN) | {Begriff} |

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | What {term} means | FactBox | — |
| 2 | What it means for your hire | Text | — |
| 3 | Related terms | RelatedLinks | — |

- **Keywords EN:** {term} meaning
- **Keywords DE:** {Begriff} Bedeutung
- **Schema:** DefinedTerm, DefinedTermSet
- **Internal links:** Guides, compliance

### 8.25 `case-template` · T14 Case study · Phase 2

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/resources/case-studies/{client}/` | {Client}: {N} {roles} hired in {months} months \| BackSkill | How {client} in {city} filled {N} {roles} with BackSkill: timeline, onboarding and retention after 12 months. | How {client} built a permanent {team} with BackSkill |
| DE | `/de-de/wissen/referenzen/{kunde}/` | {Kunde}: {N} {Berufe} in {Monate} Monaten \| BackSkill | (adapt from EN) | Wie {Kunde} ein festes {Team} mit BackSkill aufgebaut hat |

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | The situation | Text | — |
| 2 | What we did | ProcessStepper (case) | — |
| 3 | Results | ProofStrip | Real numbers only, approved by the client. |
| 4 | In their words | Quote | — |

- **Keywords EN:** {industry} international recruitment case study
- **Keywords DE:** Referenz {Branche} Fachkräfte Ausland
- **Schema:** Article
- **Internal links:** Industry, role

### 8.26 `corridor-template` · T06 Corridor · Phase 2

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/how-it-works/talent-corridors/{country}/` | Skilled Workers from {Country}: Roles & Timeline \| BackSkill | Which roles we recruit in {Country}, how language training works, typical time to start and our ethics checks. | Skilled workers from {Country} |
| DE | `/de-de/so-funktionierts/herkunftslaender/{land}/` | Fachkräfte aus {Land}: Berufe & Ablauf \| BackSkill | (adapt from EN) | Fachkräfte aus {Land} |

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | Roles we recruit in {Country} | RoleGrid | — |
| 2 | Language training partner | Text | — |
| 3 | Typical timeline to your market | TimelinePlanner | — |
| 4 | Ethics and fairness | FactBox | WHO safeguards check and employer-pays rule. |

- **Keywords EN:** {role} from {country}
- **Keywords DE:** {Beruf} aus {Land}
- **Schema:** Service
- **Internal links:** Role pages

### 8.27 `about` · T15 Company · Phase 1

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/about/` | About BackSkill: International Recruitment for Europe | Who we are, where we work and why we built BackSkill: verified skilled workers and permanent teams for employers from the Alps to the Baltic. | We build permanent teams, not temporary fixes |
| DE | `/de-de/ueber-uns/` | Über BackSkill: Internationale Personalvermittlung | (adapt from EN) | Wir bauen feste Teams, keine Notlösungen |
| SV | `/sv-se/om-oss/` | Om BackSkill: internationell rekrytering | (adapt from EN) | (adapt from EN) |

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | Why BackSkill exists | Text | — |
| 2 | One partner from the Alps to the Baltic | Market map | 10 employer markets and our talent corridors. |
| 3 | People behind it | Team (leaders + credentialed experts only) | — |
| 4 | How we use technology | Text | Automation handles documents, scheduling and 24/7 answers. People make every hiring decision. |

- **Keywords EN:** international recruitment agency Europe
- **Keywords DE:** internationale Personalvermittlung
- **Keywords SV:** internationellt rekryteringsföretag
- **Schema:** AboutPage, Organization
- **Internal links:** Fair recruitment, careers, contact

### 8.28 `book` · T15 Conversion · Phase 1

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/book-a-call/` | Book a Call: Tell Us the Role \| BackSkill | 20 minutes to scope your role, timeline and cost with a BackSkill consultant. Pick a slot, or ask our assistant now, day or night. | Tell us the role. We’ll come back with a plan. |
| DE | `/de-de/gespraech-buchen/` | Gespräch buchen: Erzählen Sie uns von der Stelle \| BackSkill | (adapt from EN) | Erzählen Sie uns von der Stelle. Wir melden uns mit einem Plan. |
| SV | `/sv-se/boka-samtal/` | Boka samtal: berätta om rollen \| BackSkill | (adapt from EN) | (adapt from EN) |

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | Book a 20-minute call | LeadForm + calendar | — |
| 2 | What happens next | 3-step list | Call → written plan with timeline and cost → 3 dossiers after go. |
| 3 | Prefer to talk now? | Concierge + phone | {{phone_display}} · answered 24/7 |

- **Schema:** ContactPage
- **Internal links:** Pricing, how it works

### 8.29 `candidates` · T15 Candidate · Phase 1

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/work-in-europe/  (+ source-language versions later)` | Jobs in Europe for Nurses, Chefs, Drivers & Trades | Legal jobs in Germany, Austria, Switzerland, the Nordics and the Baltics. No fees, ever. Language training and visa support included. | Work in Europe with an employer who backs you |
| DE | `— (English and source languages only)` | (adapt from EN) | (adapt from EN) | (adapt from EN) |

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | You never pay a fee | FactBox | — |
| 2 | Open roles | Job list (JobPosting) | — |
| 3 | How it works for you | ProcessStepper (candidate) | — |
| 4 | Apply | Short form / WhatsApp | — |

- **Keywords EN:** work in Germany as a nurse, jobs in Europe for foreigners, work in Sweden
- **Schema:** WebPage, JobPosting (job pages)
- **Internal links:** Fair recruitment

### 8.30 `legal` · T15 Legal · Phase 1

| Lang | Route | Title | Meta description | H1 |
|---|---|---|---|---|
| EN | `/en/imprint/ · /en/privacy/ · /en/cookies/ · /en/ai-transparency/ · /en/complaints/ · /en/terms/` | {Page} \| BackSkill | — | {Page} |
| DE | `/de-de/impressum/ · /datenschutz/ · /cookies/ · /ki-transparenz/ · /beschwerde/ · /agb/` | (adapt from EN) | (adapt from EN) | (adapt from EN) |

| # | H2 (EN) | Component | Copy (EN master) |
|---|---|---|---|
| 1 | AI transparency (new, required) | Text | Which automated systems we use (assistant, document processing, onboarding courses), what they do, that every candidate-selection decision is made by people, and how to reach a person. |

- **Schema:** WebPage
- **Internal links:** Footer

### 8.x Role pages (use template `role-template`; `role-nurses` is the worked example)

| Slug (EN) | Industry | Role name | DE slug · title start | SV slug · title start | Primary DE keyword | Phase |
|---|---|---|---|---|---|---|
| registered-nurses | Healthcare | Registered nurses | pflegefachkraefte · Pflegefachkräfte aus dem Ausland | sjukskoterskor · Sjuksköterskor från utlandet | Pflegefachkräfte aus dem Ausland | 1 |
| care-assistants | Healthcare | Care assistants | pflegehilfskraefte · Pflegehilfskräfte aus dem Ausland | underskoterskor · Undersköterskor från utlandet | Pflegehelfer aus dem Ausland | 1 |
| chefs | Hospitality | Chefs & cooks | koeche · Köche aus dem Ausland | kockar · Kockar från utlandet | Köche aus dem Ausland | 1 |
| kitchen-staff | Hospitality | Kitchen assistants | kuechenhilfen · Küchenhilfen aus dem Ausland | kokspersonal · Kökspersonal från utlandet | Küchenpersonal Ausland | 2 |
| truck-drivers | Logistics | Truck drivers (CE) | berufskraftfahrer · Berufskraftfahrer aus dem Ausland | lastbilschauffor · Lastbilschaufförer från utlandet | LKW-Fahrer aus dem Ausland | 1 |
| bus-drivers | Logistics | Bus drivers (D) | busfahrer · Busfahrer aus dem Ausland | busschauffor · Busschaufförer från utlandet | Busfahrer aus dem Ausland | 2 |
| warehouse-operatives | Logistics | Warehouse & forklift operatives | lagerlogistik · Lagerfachkräfte aus dem Ausland | lagerpersonal · Lagerpersonal från utlandet | Lagerarbeiter Ausland | 2 |
| electricians | Skilled trades | Electricians | elektriker · Elektriker aus dem Ausland | elektriker · Elektriker från utlandet | Elektriker aus dem Ausland | 1 |
| welders | Skilled trades | Welders | schweisser · Schweißer aus dem Ausland | svetsare · Svetsare från utlandet | Schweißer aus dem Ausland | 1 |
| cnc-mechatronics | Skilled trades | CNC & mechatronics technicians | mechatroniker · Mechatroniker aus dem Ausland | cnc-operatorer · CNC-operatörer från utlandet | Mechatroniker aus dem Ausland | 2 |

### 8.y First guides (template `guide-template`)

| Slug | Local title (primary market) | EN title | Persona | Phase |
|---|---|---|---|---|
| cost-of-hiring-a-nurse-from-abroad | Was kostet eine Pflegekraft aus dem Ausland? Kosten & Refinanzierung | What does it cost to hire a nurse from abroad? | P1 P6 | 1 |
| kenntnispruefung-vs-anpassungslehrgang | Kenntnisprüfung oder Anpassungslehrgang: Was passt? | Knowledge test or adaptation course: which fits? | P1 | 1 |
| accelerated-skilled-worker-procedure | Beschleunigtes Fachkräfteverfahren (§ 81a AufenthG): Ablauf & Kosten | Germany’s accelerated skilled-worker procedure explained | P1 P5 | 1 |
| defizitbescheid | Defizitbescheid erhalten: Was jetzt? | Received a deficit notice? What happens next | P1 | 1 |
| temp-agency-vs-permanent | Zeitarbeit oder Festanstellung aus dem Ausland? Kostenvergleich | Temp agency or permanent international hire? Cost compared | P6 P4 | 1 |
| triple-win-vs-private-agency | Triple Win oder private Agentur? | Triple Win or a private agency? | P1 | 1 |
| first-90-days-international-hire | Die ersten 90 Tage: Onboarding internationaler Fachkräfte | The first 90 days with an international hire | P1 P2 P4 | 1 |
| foreign-driving-licence-conversion | Führerschein aus dem Ausland umschreiben: LKW-Fahrer | Converting a foreign truck licence in Europe | P3 | 1 |
| sweden-work-permit-salary-threshold | Arbeitstillstånd i Sverige: lönekrav och handläggningstid (SV) | Sweden work permit: salary threshold and processing time | P5 | 1 |
| socialstyrelsen-legitimation-nurse | Legitimation för sjuksköterskor med utländsk utbildning (SV) | Nurse licence in Sweden with a foreign degree | P1 | 1 |
| eu-posting-a1-guide | Entsendung mit A1: Was Arbeitgeber wissen müssen | Posting workers with an A1: what employers must know | P2 P4 | 1 |
| welding-certificates-iso-9606 | Ausländische Schweißzertifikate: ISO 9606 & Anerkennung | Foreign welding certificates: ISO 9606 and recognition | P4 | 2 |

### 8.z Glossary terms (template `glossary-template`)

Anerkennung, Defizitbescheid, Kenntnisprüfung, Anpassungslehrgang, Berufserlaubnis, Vorabzustimmung, § 81a AufenthG, Blaue Karte EU, Rot-Weiß-Rot-Karte, A1-Bescheinigung, Entsendung, GER / CEFR, Code 95, ISO 9606, Legitimation (SE), Undersköterska, Employer pays, BackSkill Verified

## 9. Component library

| Component | What it shows | Used on | Rules | Built from Astryx |
|---|---|---|---|---|
| SiteHeader | Logo, mega menu (NAV), market & language switcher, “For candidates” link, phone, primary CTA | All pages | Sticky on desktop above 900px. Collapses to drawer below 900px. CTA always visible. | TopNav, NavMenu, DropdownMenu, MobileNav, Drawer, Button |
| MarketSwitcher | Country + language picker built from LOCALES. Links to the hreflang equivalent of the current page, or the locale home if none | Header, footer | Never auto-redirect. Shows a suggestion banner when Accept-Language or geo differs from the current locale. | Selector or DropdownMenu, Banner (suggestion bar) |
| Breadcrumbs | Path from locale home | All except home | Emits BreadcrumbList JSON-LD. | Breadcrumbs |
| Hero | H1, lead sentence (with primary keyword), 2 CTAs, optional ProofStrip, optional picture | Home, hubs, role, industry | H1 is the only H1 on the page. | Section, Heading, Text, Button, HStack (custom layout + BackSkill CSS) |
| ProofStrip | 3–4 verified facts with source line (placements, markets, median time to start, retention) | Home, pricing, role | Values come from the Facts store. Hidden if a fact is unconfirmed. | Grid, Text, Citation |
| DossierPreview | Visual of 3 dossier cards: role, experience, BackSkill Verified checks, CEFR level, availability. Anonymised sample, labelled | Home, verified, role pages | Signature component for “3 dossiers, not 30 CVs”. | Card, Avatar, Badge, MetadataList, StatusDot, Token |
| VerifiedChecks | The four BackSkill Verified checks as an icon list, with what each proves | Verified, role, how it works | Links to the standard page. | List, Icon, InfoTip |
| ProcessStepper | 6 steps: Brief → Search & verify → 3 dossiers → Interview & offer → Recognition & visa → Onboard & first shift. Each step: who does what, typical duration token | How it works, home, role | Durations come from the Facts store per market and role group. | Stepper |
| ModelCompare | Direct hire vs Bridge (EU secondment): employer, contract, duration, speed, A1, cost basis | How it works, direct hire, bridge, pricing | Table on desktop, stacked cards on mobile. | Table (desktop), Card stack (mobile) |
| AgencyCompare | BackSkill vs temp agency vs doing it yourself: cost over 24 months, retention, control, compliance burden | Home, compare page, pricing | Figures shown as ranges with assumptions visible. | Table (desktop), Card stack (mobile) |
| IndustryTiles | 4 industries with a short line and top roles | Home, industries hub | — | ClickableCard, Grid, Badge |
| RoleGrid | Role cards: title, typical requirements, time-to-start token, link | Industry pages, roles hub | Filter by industry and market. | ClickableCard, Grid, Badge |
| MarketFacts | Per-market box: authority names, permit type, typical processing time, salary threshold, “Stand” date, source links | Role, compliance, market guides | Pulls from the Facts store keyed by market + topic. Always dated. | Card, MetadataList, Citation, Timestamp |
| FactBox | One answer-first paragraph (40–60 words) with a number and its source, for AI citation | Guides, compliance, pricing | Rendered as the first block under a question H2. | Card, MetadataList, Citation, Timestamp |
| CostRange | Fee range per role group, what is included, guarantee, when you pay | Pricing, role, home | Currency per locale (EUR, CHF, SEK, NOK, DKK). | Table, Card, Badge |
| CostCalculator | Inputs: market, role group, headcount, current temp cost per hour. Output: 24-month cost, BackSkill vs temp, break-even month | Tools, pricing, compare | Client-side. Shows assumptions. Emits a lead event, never gates the result. | FormLayout, Field, NumberInput, Selector, SegmentedControl, Slider, Card (result) + custom SVG |
| TimelinePlanner | Inputs: market, role, source region, model. Output: Gantt of steps with date ranges | Tools, role pages | Uses Facts store durations. | Stepper or custom SVG Gantt (charts are canary) |
| OnboardShowcase | Shows how employer documents become pre-arrival micro-courses (job language, safety, SOPs) | Home, onboarding page, role pages | Reuses the existing BackSkill course renderer as a demo. | Carousel or SnapPaging, Card, ProgressBar |
| CaseStudyCard | Client, market, roles, headcount, time to start, retention at 12 months, quote | Home, industry, role, cases hub | Only real, approved cases. Article schema on the detail page. | Card, Blockquote, MetadataList |
| FAQAccordion | Questions from the shared FAQ store, filtered by page tags | Most pages | Emits FAQPage JSON-LD. The same items feed the concierge. | Collapsible (one per question, inside a List) |
| RelatedLinks | 3–6 internal links by entity graph (role ↔ industry ↔ market ↔ guide) | All content pages | Auto-generated from tags, editable. | List, Link |
| AuthorBox | Named expert, role, credential, review date | Guides, compliance pages | Person schema with sameAs (LinkedIn). | Avatar, Text, Link |
| CTABand | Headline + one-sentence promise + Book a call + secondary (calculator) | Bottom of every page | Copy varies by template (see page specs). | Section, Heading, Button |
| LeadForm | 4-step form: market & role → headcount & start window → current solution → contact. Progress bar, saves draft | Book a call, CTA modals | No free-mail block. Consent text per locale. Sends to CRM with UTM and page. | FormLayout, Field, TextInput, Selector, DateInput, RadioList, CheckboxInput, Stepper/ProgressBar, Toast |
| Concierge | 24/7 chat and voice widget (website + phone number). Answers from the FAQ and Facts stores, qualifies, books calls | Global | First line discloses it is an automated assistant. Human handover button. Transcripts → CRM. | Chat, Drawer (desktop) / BottomSheet (mobile), IconButton |
| StatusPreview | Mock of the employer status page (documents, recognition, visa, arrival) | How it works, pricing | Labelled as illustration. | Stepper, StatusDot, Timestamp, ProgressBar |
| CorridorCard | Source country, roles, language-training partner, typical time to start, ethics note | Corridors hub, role pages | Publish only for active corridors. | Card, Badge |
| SiteFooter | Columns from FOOTER, contact block, switcher, trust row, newsletter, legal line | All pages | — | Grid, List, Link, Divider, TextInput (newsletter) |

## 10. Tech stack: TanStack Start + Astryx

**Decision:** Yes. Astryx runs on TanStack Start. It needs React ≥ 19 (TanStack Start ships React 19), ships pre-built CSS with no build plugin, and its components render on the server. Verified on 3 Dec 2026 with @astryxdesign/core 0.7.17 + react-dom 19.3.1: Button, Card, Heading, Stepper, Collapsible, Breadcrumbs, TopNav, TabList and Table rendered with renderToString and renderToReadableStream (the streaming API TanStack Start uses) without errors. TanStack Start is not in Astryx’s documented framework list (Next.js, Vite, CDN), so run one hydration check in the real app.

**Setup**

1. `npm install @astryxdesign/core @astryxdesign/theme-neutral @stylexjs/stylex`
2. `npm install -D @astryxdesign/cli && npx @astryxdesign/cli init   # writes the Astryx guide into AGENTS.md / CLAUDE.md for coding agents`
3. `In src/routes/__root.tsx import, in this order: @astryxdesign/theme-neutral/fonts.css → @astryxdesign/core/reset.css → @astryxdesign/core/astryx.css → @astryxdesign/theme-neutral/theme.css → app.css (BackSkill overrides last)`
4. `Wrap the root route in <InternationalizationProvider locale={locale} messages={catalogs}> → <Theme theme={backskillTheme}> → <LinkProvider component={RouterLink}>, where RouterLink forwards props to TanStack Router’s <Link to=…>`
5. `Set <html lang={locale} data-astryx-theme="backskill"> in the root document so the theme CSS applies before hydration`
6. `Pin exact versions (0.x beta). Upgrade on purpose with `npx @astryxdesign/cli upgrade --apply` (codemods) and test before release`

**Theme:** Start from theme-neutral and create backskillTheme with defineTheme(): brand colour tokens, radius, type scale (display + text font) and component overrides for Button, Card and Heading. Keep marketing-only styles (hero bands, full-bleed sections) in app CSS that reads Astryx CSS variables (e.g. --color-background-surface, --spacing-4), so brand and components stay in one token system.

**Fit:** Astryx is built for app UIs (dashboards, forms, settings). For a marketing site use its primitives for structure, forms, navigation, accessibility and overlays, and build the visual marketing sections (hero, bands, dossier visual) as BackSkill components on top of the Astryx tokens. Astryx’s Chat, FormLayout, Stepper and Table components suit the concierge, lead form, calculator and employer status page well.

**Component strings by locale** (Astryx `InternationalizationProvider` with `locale` + `messages`)

| Site locale | Astryx catalog | Note |
|---|---|---|
| en | bundled | default |
| de-DE · de-AT · de-CH | locales/de-DE | all three resolve to the German catalog; add de-CH overrides only where Swiss usage differs |
| sv-SE | locales/sv-SE |  |
| da-DK | locales/da-DK |  |
| fi-FI | locales/fi-FI |  |
| nb-NO | locales/no-NO | pass it as messages={{'nb-NO': noNO}} |
| et-EE · lv-LV · lt-LT | not shipped | provide your own catalog (about 1,100 component strings: aria labels, pagination, date input) via messages, or fall back to en until translated |

**Root route sketch**

```tsx
// src/routes/__root.tsx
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
</InternationalizationProvider>
```

**Risks**

- Beta, versions 0.x: breaking changes are likely. Mitigate with pinned versions, codemods and visual regression tests.
- TanStack Start is not officially documented. Mitigate with a day-one spike: SSR + hydration on home, a role page and the lead form.
- Charts packages are canary only. Draw the timeline planner and calculator charts with custom SVG.
- No Estonian, Latvian or Lithuanian catalogs. Budget translation of component strings for phase 3.

**Suggested source layout**

```
src/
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
  cms/                            # client + typed queries for Page, Role, Market, Fact, FAQ …
```

## 11. Content stores

### 11.1 Shared FAQ (renders FAQAccordion and FAQPage schema, and feeds the concierge)

| ID | Question (EN) | Question (DE) | Answer (EN master) | Shown on |
|---|---|---|---|---|
| faq-employer | Who is the employer, BackSkill or us? | Wer ist Arbeitgeber, BackSkill oder wir? | With direct hire, you are. The person signs your contract from day one, and we run recruitment, verification, recognition, visa and onboarding. With Bridge, our EU entity employs the worker during a time-boxed secondment, and you can convert them to your own contract afterwards. | how-it-works,pricing,home |
| faq-time | How long does it take from brief to first shift? | Wie lange dauert es vom Auftrag bis zum ersten Arbeitstag? | It depends on role and market. EU candidates via Bridge can start in {{ttf_bridge}}. Third-country hires in regulated roles such as nursing typically take {{ttf_nurse_de}} in Germany, because recognition and visa run in sequence. You see the plan for your market before you sign. | home,how-it-works,role |
| faq-cost | What does a hire cost? | Was kostet eine Vermittlung? | Fees depend on role group and market. They start at {{fee_from}} per hire for direct hire, and are listed on the pricing page together with what is included. You pay in instalments tied to milestones, not up front. | pricing,home |
| faq-guarantee | What if the person leaves early? | Was passiert, wenn die Person früh geht? | If a hire leaves within {{guarantee_months}} months for reasons on their side, we find a replacement at no extra fee. | pricing,home |
| faq-verified | What does “BackSkill Verified” mean? | Was bedeutet „BackSkill Verified“? | Four checks before you see a candidate: credentials verified at source, a practical skills test for the role, two reference calls with former employers, and a language test rated on the CEFR scale by an accredited provider. | verified,home,role |
| faq-language | What language level do candidates have? | Welches Sprachniveau haben die Kandidaten? | We agree the level per role. Regulated care roles typically need B2 in the local language. Hospitality, logistics and trades roles often start at A2–B1, plus job-language training through BackSkill Onboard. Every dossier states the tested level and the test date. | role,verified |
| faq-fees-candidate | Do candidates pay any fees? | Zahlen Kandidaten Gebühren? | No. We follow the employer-pays principle. Candidates never pay recruitment fees, and we publish our fair recruitment policy and complaints procedure. | fair-recruitment,candidates,about |
| faq-markets | Which countries do you cover? | In welchen Ländern sind Sie aktiv? | We place skilled workers with employers in Germany, Austria, Switzerland, Sweden, Norway, Denmark, Finland, Estonia, Latvia and Lithuania. Each market has its own page with local rules. | about,home |
| faq-recognition | Who handles recognition of qualifications? | Wer kümmert sich um die Anerkennung? | We do. We prepare and file the application with the competent authority in your market, track deadlines, and plan any compensation measure (adaptation course or knowledge test) with you. | compliance-recognition,role-nurses |
| faq-temp | Why not use a temp agency? | Warum nicht einfach Zeitarbeit? | Temp staff fill this week. BackSkill builds your team for the next years: people on your own contract, verified before arrival, with onboarding that starts before day one. Over 24 months the cost per filled position is usually lower. The calculator shows it with your numbers. | compare-temp,home,pricing |
| faq-what-you-do | What do we need to do ourselves? | Was müssen wir selbst tun? | Brief us, interview the three dossiers, sign the contract, and help with housing if you can. Everything else, including paperwork, appointments and onboarding courses, sits with us. You see every step on your status page. | how-it-works |
| faq-ai | Am I talking to a person? | Spreche ich mit einem Menschen? | Our 24/7 assistant answers first and says so. It can answer common questions and book a call. A BackSkill consultant takes over whenever you ask, and every selection decision about candidates is made by people. | ai-transparency,contact |

### 11.2 Facts to confirm before launch (tokens)

| Token | Meaning | Used in | Owner / source |
|---|---|---|---|
| `{{fee_from}}` | Lowest direct-hire fee per hire, per market currency | Pricing, FAQ | Business |
| `{{fee_ranges}}` | Fee range per role group (care regulated, care assistant, hospitality, logistics, trades) | Pricing, role pages | Business |
| `{{guarantee_months}}` | Replacement guarantee period | Pricing, FAQ | Business |
| `{{dossier_days}}` | Working days from signed brief to 3 dossiers | Home, how it works | Operations |
| `{{ttf_bridge}}` | Typical time to start, EU Bridge | FAQ, bridge | Operations |
| `{{ttf_nurse_{market}}}` | Typical time to start, third-country nurse, per market | Role page, timeline | Operations |
| `{{retention_12m}}` | Share of hires still employed after 12 months (publish only from the first full cohort) | ProofStrip, cases | Operations |
| `{{placements_total}}` | Total placements to date | ProofStrip | Operations |
| `{{salary_threshold_se}}` | Swedish work-permit salary threshold (dated) | MarketFacts SE | Public source: Migrationsverket |
| `{{processing_{market}_{topic}}}` | Authority processing times per market and topic, dated, with source URL | MarketFacts | Public source + own case data |
| `{{phone_display / email_sales / legal_entity / legal_address / vat_id}}` | Company contact and legal data per entity | Footer, imprint, schema | Business |

## 12. CMS data model

| Type | Fields |
|---|---|
| Page | template, market, locale, slug, seo {title, description, ogImage}, h1, lead, sections[] (component + props), faqRefs[], factRefs[], related[], noindex, publishedAt, reviewedBy, reviewedAt |
| Role | id, industry, names per locale, requirements, language level, test type, licence notes per market, fee group, corridors[] |
| Industry | id, names per locale, roles[], facility types[] |
| Market | code, locales[], currency, legal entity, authorities {recognition, permits, posting}, thresholds, funding notes |
| Fact | key, market, value, unit, source URL, asOf date, owner. Rendered by FactBox, MarketFacts and CostRange |
| FAQ | id, question per locale, answer per locale, tags (page ids), markets |
| Corridor | country, roles[], language partner, ethics check date, active (bool) |
| CaseStudy | client, market, roles, headcount, timeToStart, retention12m, quote, approval doc |
| Person | name, role, credential, photo, sameAs, languages |
| NavMenu / Footer | per locale, built from the NAV and FOOTER structures |

## 13. Technical SEO requirements

- **FR-T1 Stack:** TanStack Start (React 19, SSR, Vite) as today, Astryx (@astryxdesign/core + a theme package, pre-built CSS) for UI primitives, and a headless CMS with field-level localization (Sanity, Storyblok or Payload). Every page must render full HTML on the server: no client-only content.
- **FR-T2 Sitemaps:** /sitemap.xml index → /sitemaps/{locale}.xml with lastmod from the CMS publish date and xhtml:link alternates. Regenerate on publish.
- **FR-T3 robots.txt:** Allow all crawlers including GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot and Google-Extended. Disallow /api/, form thank-you pages and the internal search.
- **FR-T4 llms.txt:** /llms.txt (EN) summarising who BackSkill serves, models, markets, the Verified standard, fee ranges, guarantee and key pages; /llms-full.txt with all published FactBoxes and FAQ answers. Regenerate on publish.
- **FR-T5 Structured data:** Organization/EmploymentAgency (site-wide, with legal entity, address, sameAs) · WebSite · BreadcrumbList · Service + Offer (role, model, pricing pages) · FAQPage · Article + Person (guides) · DefinedTerm (glossary) · WebApplication (tools) · JobPosting (candidate jobs).
- **FR-T6 Redirects from the current site:** 301 the old SaaS URLs: / (training product) → /en/, and any /pricing, /about, /how-it-works or campaign paths → the new equivalents. If the training SaaS lives on, move it to a subdomain (e.g. learn.backskill.com) so the two products don’t compete for the same queries.
- **FR-T7 Analytics:** Keep GA4 (G-E5CSZ1G9Z3), and add server-side events: lead_form_step, lead_submit, call_booked, calculator_result, concierge_started, concierge_booked. Pass locale and market as dimensions. Set up Search Console and Bing Webmaster Tools per locale folder.
- **FR-T8 Performance:** LCP < 2.0 s on 4G, CLS < 0.05, no layout shift from the concierge widget (lazy-load it after interaction or 5 s). Images as AVIF/WebP with localized alt text.
- **FR-T9 Accessibility:** WCAG 2.2 AA: lang attribute per locale, focus states, 44px targets, form labels, and reduced-motion support.
- **FR-T10 Locale formats:** Number, currency and date formats per locale (1.234,56 € in DE; 1 234,56 kr in SE; CHF 1’234.50 in CH). Prices stored per market, never converted on the fly.

**hreflang example (German nurse page)**

```html
<link rel="canonical" href="https://www.backskill.com/de-de/berufe/pflegefachkraefte/">
<link rel="alternate" hreflang="en"    href="https://www.backskill.com/en/roles/registered-nurses/">
<link rel="alternate" hreflang="de-DE" href="https://www.backskill.com/de-de/berufe/pflegefachkraefte/">
<link rel="alternate" hreflang="de-AT" href="https://www.backskill.com/de-at/berufe/pflegefachkraefte/">
<link rel="alternate" hreflang="de-CH" href="https://www.backskill.com/de-ch/berufe/pflegefachkraefte/">
<link rel="alternate" hreflang="sv-SE" href="https://www.backskill.com/sv-se/yrken/sjukskoterskor/">
<link rel="alternate" hreflang="x-default" href="https://www.backskill.com/en/roles/registered-nurses/">
```

## 14. Compliance requirements for the site itself

- **FR-C1 AI disclosure:** the concierge states in its first message, in the page language, that it is an automated assistant, and offers a human handover (EU AI Act Art. 50).
- **FR-C2 Human decisions:** no feature on the site ranks, filters or rejects candidates automatically. Candidate data from the apply form and the concierge goes to human recruiters (EU AI Act Annex III; GDPR Art. 22).
- **FR-C3 Consent:** cookie consent per locale (TCF-compatible CMP), double opt-in newsletter, consent text on every form, call-recording notice on the phone concierge.
- **FR-C4 Legal pages per entity and locale:** imprint (Impressum for DE/AT; Swiss and Nordic equivalents), privacy, cookies, AI transparency, complaints procedure, terms.
- **FR-C5 No fabricated proof:** testimonials, logos, badges and statistics appear only when real and approved. ProofStrip and CaseStudyCard hide themselves when data is missing.
- **FR-C6 Dated facts:** every legal or market fact shows a “Stand / as of” date and a source link from the Facts store.

## 15. Milestones

| Milestone | Scope | Exit criteria |
|---|---|---|
| M0 Spike (week 1) | TanStack Start + Astryx SSR and hydration on 3 routes, BackSkill theme draft, locale routing with 2 locales | No hydration warnings, Lighthouse ≥ 90, hreflang correct |
| M1 Foundation (weeks 2–3) | CMS model, Facts and FAQ stores, header, footer, MarketSwitcher, SEO head, sitemap, robots, llms.txt generator, redirects | Content editors can publish a page in 2 locales |
| M2 Core templates (weeks 4–6) | T01–T05, T07, T08, T10, T15 plus LeadForm, Concierge, CostCalculator | All phase-1 pages render from the CMS with EN + DE content |
| M3 Launch (week 7–8) | Phase-1 locales (en, de-DE, de-AT, de-CH, sv-SE) fully written and reviewed; tokens confirmed; QA | Definition of done met |
| M4 Phase 2 (+60 days) | nb-NO, da-DK, fi-FI; guides and glossary expansion; case studies | Native sign-off per locale |
| M5 Phase 3 (+120 days) | et-EE, lv-LV, lt-LT including the Astryx catalogs; talent corridor pages | Native sign-off per locale |

## 16. Definition of done

- [ ] Every published page has a unique title ≤ 60 characters, a meta description of 120–155 characters, exactly one H1, and H2s as specified.
- [ ] No {{token}} remains in any published page (build fails if one is found).
- [ ] hreflang reciprocity validated for all published locales; x-default present.
- [ ] Each template validated in the Rich Results Test and Schema.org validator.
- [ ] FAQ answers on the page and in the concierge come from the same FAQ records.
- [ ] Lighthouse ≥ 95 for SEO and accessibility on home, role and pricing pages, mobile.
- [ ] Lead form works without JavaScript errors in the last two versions of Safari, Chrome and Firefox, and stores UTM and page context in the CRM.
- [ ] The concierge discloses that it is automated in its first message, in the page language.
- [ ] Native-speaker sign-off recorded for every locale before it goes live.

## 17. Open questions for BackSkill

- Confirm every `{{token}}` in section 11.2 (fees per role group and currency, guarantee, timelines, contact and legal entity data).
- Bridge model: which EU entity employs posted workers, and what is the maximum secondment length and conversion fee?
- Which talent corridors are active at launch? Only those get corridor pages and CorridorCards.
- Will the training SaaS continue? If yes, on which subdomain, and which URLs need 301s?
- Brand assets: logo, colour palette and fonts for the BackSkill Astryx theme.
- CRM, calendar and telephony providers for LeadForm and the concierge (EU data hosting required).
- Which quality seals and memberships does BackSkill already hold (for the trust row)?

---
*Legal and market facts in this PRD are orientation for content and must be verified per market before publishing. They are not legal advice.*
