# BackSkill website v1 — single source of truth for the build spec.
# build.py turns this into spec.json (for developers / CMS import) and index.html (readable spec).
# Tokens in {{double_braces}} are business facts BackSkill must confirm before launch. Never ship them unfilled.

META = {
    "project": "BackSkill website v1",
    "domain": "https://www.backskill.com",
    "version": "1.0",
    "date": "2026-12-03",
    "tagline": {"en": "The skill that backs your operation.", "de": "Fachkräfte, die Ihren Betrieb tragen.", "sv": "Kompetensen som säkrar din drift."},
}

# ---------------------------------------------------------------- positioning review
POSITIONING = {
    "keep": [
        ["Name and master idea", "“Backing” (support you can lean on) plus “skill” works across all target languages and contrasts with temp agencies that rent gaps."],
        ["Primary tagline", "“The skill that backs your operation.” / “Fachkräfte, die Ihren Betrieb tragen.” / “Kompetensen som säkrar din drift.” Use these as the master line in every market."],
        ["Pillar 1, “3 dossiers, not 30 CVs”", "The strongest claim in the deck: concrete, visual, and the opposite of what employers get from portals and agencies. Make it the hero component."],
        ["Anti-temp-agency angle", "Right for DACH and the Nordics, where Zeitarbeit and bemanning are the default stopgap. Use it on comparison pages and in ads, not as the master line."],
    ],
    "change": [
        ["Pillar 2 mixes two business models", "A1 certificates only exist for EU posting (secondment), which is temporary by definition. Pillar 3 promises direct permanent contracts. Fix: <b>Direct hire</b> is the core model. <b>Bridge</b> (EU secondment under A1, time-boxed, with conversion to direct hire) is an optional second model for urgent EU-national hires. A1 is mentioned only on Bridge pages."],
        ["“Verified” needs a published standard", "Every competitor says “qualified”. Turn the word into a named, checkable asset: the <b>BackSkill Verified</b> standard (credentials, practical skills test, two reference calls, CEFR language test). It gets its own page, becomes a badge on every dossier, and gives AI assistants a concrete thing to cite."],
        ["Add a fourth pillar: costs and status in plain sight", "The research gap. No care recruiter publishes prices, and none shows live status. Publish fee ranges, the guarantee and a per-candidate status page."],
        ["Reuse the existing product", "backskill.com today turns documents into courses. Keep that engine inside the service as <b>BackSkill Onboard</b>: the employer’s own SOPs, safety rules and handbook become job-language micro-courses the hire completes before arrival. That is the proof behind “from day one”, and no competitor can copy it quickly."],
        ["Don’t sell “AI”", "The 24/7 voice and chat concierge, document automation and onboarding courses are positioned as outcomes: “Answers in your language, day and night”, “Status live, always”. AI is mentioned only in the AI transparency notice and in the concierge’s disclosure line."],
        ["Swedish line fix", "“Sluta hyra nödlösningar. Bygg er ryggrad.” reads abruptly. Suggest “Sluta hyra nödlösningar. Bygg en stabil ryggrad.” Have a native copywriter check all Nordic and Baltic lines."],
        ["Watch the German reading of “Back”", "German readers can parse “Back-” as backen (to bake). Always write it in CamelCase as BackSkill, never BACKSKILL or Backskill, and pair it with “Rückhalt / tragen” copy so the meaning lands."],
    ],
    "pillars": [
        ["Skill first, never volume", "Every candidate passes the BackSkill Verified standard before you see them: credentials checked, a practical skills test, two reference calls, and a CEFR-rated language test. You review 3 dossiers, not 30 CVs."],
        ["Every rule handled, in every market", "Recognition, work permits, visas, registration and, for EU secondment, A1 and posting notices. One owner per case, from application to first shift."],
        ["A permanent backbone, not a temporary fix", "Direct employment contracts, onboarding that starts before arrival, and a replacement guarantee. Higher retention and a predictable cost per hire compared with revolving-door temp staffing."],
        ["Costs and status in plain sight", "Fee ranges published before you call. A live status page for every candidate, from documents to visa to arrival date. Answers in your language, day and night."],
    ],
    "taglines": [
        ["en", "The skill that backs your operation.", "Stop renting gaps. Build your backbone.", "Verified skill. Built to back your team."],
        ["de", "Fachkräfte, die Ihren Betrieb tragen.", "Keine Lückenfüller. Sondern das Rückgrat Ihres Teams.", "Geprüfte Kompetenz. Verlässlicher Rückhalt."],
        ["sv", "Kompetensen som säkrar din drift.", "Sluta hyra nödlösningar. Bygg en stabil ryggrad.", "Verifierad kompetens. Starkt stöd i driften."],
        ["nb", "Kompetansen som sikrer driften din.", "Slutt å leie nødløsninger. Bygg en stabil ryggrad.", "Verifisert kompetanse. Solid støtte i driften."],
        ["da", "Kompetencen, der bærer din drift.", "Stop med at leje nødløsninger. Byg en stærk rygrad.", "Verificeret kompetence. Stærk opbakning i driften."],
        ["fi", "Osaaminen, joka kantaa toimintaasi.", "Lopeta aukkojen paikkaaminen. Rakenna vahva selkäranka.", "Varmennettu osaaminen. Luotettava tuki."],
        ["et", "Oskused, mis hoiavad sinu ettevõtet töös.", "Ära rendi ajutisi lahendusi. Ehita tugev selgroog.", "Kontrollitud oskused. Kindel tugi."],
        ["lv", "Prasmes, kas notur jūsu uzņēmumu.", "Pietiek īrēt pagaidu risinājumus. Veidojiet stabilu mugurkaulu.", "Pārbaudītas prasmes. Uzticams atbalsts."],
        ["lt", "Įgūdžiai, kurie palaiko jūsų veiklą.", "Užtenka nuomotis laikinus sprendimus. Kurkite tvirtą stuburą.", "Patikrinti įgūdžiai. Patikima atrama."],
    ],
}

# ---------------------------------------------------------------- markets & locales
LOCALES = [
    # code, path, language, market, currency, phase, recognition/permit bodies (verify before publishing)
    {"code": "en", "path": "/en/", "lang": "English", "market": "International (x-default)", "cur": "EUR", "phase": 1, "notes": "Master copy. Hosts /en/markets/{country}/ guides for international HR teams."},
    {"code": "de-DE", "path": "/de-de/", "lang": "Deutsch", "market": "Germany", "cur": "EUR", "phase": 1, "notes": "Largest market. Anerkennung (state authorities), §81a AufenthG accelerated procedure, Bundesagentur für Arbeit approval."},
    {"code": "de-AT", "path": "/de-at/", "lang": "Deutsch", "market": "Austria", "cur": "EUR", "phase": 1, "notes": "Rot-Weiß-Rot-Karte (AMS), Nostrifikation and recognition for health professions, Austrian vocabulary (Jänner, Matura)."},
    {"code": "de-CH", "path": "/de-ch/", "lang": "Deutsch", "market": "Switzerland", "cur": "CHF", "phase": 1, "notes": "Third-country quotas are tight, so the focus is EU/EFTA workers. SRK recognition for nurses. Swiss spelling (no ß), CHF prices."},
    {"code": "sv-SE", "path": "/sv-se/", "lang": "Svenska", "market": "Sweden", "cur": "SEK", "phase": 1, "notes": "Migrationsverket work permit with a salary threshold (check current level). Socialstyrelsen licences; undersköterska is a protected title."},
    {"code": "nb-NO", "path": "/nb-no/", "lang": "Norsk bokmål", "market": "Norway", "cur": "NOK", "phase": 2, "notes": "UDI skilled-worker permit, Helsedirektoratet authorisation, HMS card in construction."},
    {"code": "da-DK", "path": "/da-dk/", "lang": "Dansk", "market": "Denmark", "cur": "DKK", "phase": 2, "notes": "SIRI work permits, Styrelsen for Patientsikkerhed authorisation, RUT register for posted workers."},
    {"code": "fi-FI", "path": "/fi-fi/", "lang": "Suomi", "market": "Finland", "cur": "EUR", "phase": 2, "notes": "Migri residence permit for work, Valvira licences, posting notice to the occupational safety authority."},
    {"code": "et-EE", "path": "/et-ee/", "lang": "Eesti", "market": "Estonia", "cur": "EUR", "phase": 3, "notes": "PPA short-term employment registration and immigration quota, Terviseamet for health professions."},
    {"code": "lv-LV", "path": "/lv-lv/", "lang": "Latviešu", "market": "Latvia", "cur": "EUR", "phase": 3, "notes": "PMLP permits, vacancy registration with the State Employment Agency (NVA)."},
    {"code": "lt-LT", "path": "/lt-lt/", "lang": "Lietuvių", "market": "Lithuania", "cur": "EUR", "phase": 3, "notes": "Migracijos departamentas, shortage-occupation list, Užimtumo tarnyba labour-market test."},
]

SLUGS = {
    #            en              de-*                 sv                  nb                    da                    fi                    et                       lv                       lt
    "industries": ["industries", "branchen", "branscher", "bransjer", "brancher", "toimialat", "valdkonnad", "nozares", "sakos"],
    "roles": ["roles", "berufe", "yrken", "yrker", "stillinger", "ammatit", "ametid", "profesijas", "profesijos"],
    "how-it-works": ["how-it-works", "so-funktionierts", "sa-fungerar-det", "slik-fungerer-det", "saadan-virker-det", "nain-se-toimii", "kuidas-see-toimib", "ka-tas-darbojas", "kaip-tai-veikia"],
    "direct-hire": ["direct-hire", "direktanstellung", "direktanstallning", "direkte-ansettelse", "direkte-ansaettelse", "suorarekrytointi", "otsevarbamine", "tieso-pienemsana", "tiesioginis-idarbinimas"],
    "bridge": ["bridge", "bridge-entsendung", "bridge-utstationering", "bridge-utsendelse", "bridge-udstationering", "bridge-lahetetyt", "bridge-lahetamine", "bridge-norikosana", "bridge-komandiravimas"],
    "verified": ["backskill-verified", "backskill-verified", "backskill-verified", "backskill-verified", "backskill-verified", "backskill-verified", "backskill-verified", "backskill-verified", "backskill-verified"],
    "onboard": ["onboarding", "onboarding", "introduktion", "opplaering", "onboarding", "perehdytys", "sisseelamine", "ievadapmaciba", "ivedimas"],
    "pricing": ["pricing", "kosten", "priser", "priser", "priser", "hinnat", "hinnad", "cenas", "kainos"],
    "compliance": ["compliance", "recht-anerkennung", "regler-legitimation", "regelverk", "regler", "saadokset", "nouded", "prasibas", "reikalavimai"],
    "recognition": ["recognition", "anerkennung", "legitimation", "godkjenning", "autorisation", "tunnustaminen", "tunnustamine", "atzisana", "pripazinimas"],
    "work-permits": ["work-permits-visas", "arbeitserlaubnis-visum", "arbetstillstand", "arbeidstillatelse", "arbejdstilladelse", "tyolupa", "tooluba", "darba-atlauja", "leidimas-dirbti"],
    "posting": ["eu-posting-a1", "entsendung-a1", "utstationering-a1", "utsendte-arbeidstakere-a1", "udstationering-a1", "lahetetyt-tyontekijat-a1", "lahetatud-tootajad-a1", "norikotie-darbinieki-a1", "komandiruoti-darbuotojai-a1"],
    "fair": ["fair-recruitment", "faire-anwerbung", "etisk-rekrytering", "etisk-rekruttering", "etisk-rekruttering", "eettinen-rekrytointi", "eetiline-varbamine", "etiska-atlase", "etiskas-idarbinimas"],
    "resources": ["resources", "wissen", "kunskap", "kunnskap", "viden", "tietopankki", "teadmised", "zinasanas", "zinios"],
    "guides": ["guides", "ratgeber", "guider", "guider", "guides", "oppaat", "juhendid", "celvezi", "gidai"],
    "glossary": ["glossary", "lexikon", "ordlista", "ordliste", "ordbog", "sanasto", "sonastik", "vardnica", "zodynas"],
    "cases": ["case-studies", "referenzen", "kundcase", "kundecaser", "kundecases", "asiakastarinat", "kliendilood", "klientu-stasti", "klientu-istorijos"],
    "tools": ["tools", "rechner", "verktyg", "verktoy", "vaerktoejer", "tyokalut", "toovahendid", "riki", "irankiai"],
    "compare": ["compare", "vergleich", "jamfor", "sammenlign", "sammenlign", "vertailu", "vordlus", "salidzinajums", "palyginimas"],
    "corridors": ["talent-corridors", "herkunftslaender", "rekryteringslander", "rekrutteringsland", "rekrutteringslande", "rekrytointimaat", "varbamisriigid", "atlases-valstis", "idarbinimo-salys"],
    "about": ["about", "ueber-uns", "om-oss", "om-oss", "om-os", "meista", "meist", "par-mums", "apie-mus"],
    "contact": ["contact", "kontakt", "kontakt", "kontakt", "kontakt", "yhteystiedot", "kontakt", "kontakti", "kontaktai"],
    "book": ["book-a-call", "gespraech-buchen", "boka-samtal", "book-samtale", "book-samtale", "varaa-puhelu", "broneeri-kone", "rezervet-zvanu", "uzsakyti-skambuti"],
    "candidates": ["work-in-europe", "work-in-europe", "work-in-europe", "work-in-europe", "work-in-europe", "work-in-europe", "work-in-europe", "work-in-europe", "work-in-europe"],
}
SLUG_COLS = ["en", "de-*", "sv", "nb", "da", "fi", "et", "lv", "lt"]

# ---------------------------------------------------------------- personas & their questions
PERSONAS = [
    {"id": "P1", "name": "Nursing or care director", "who": "Pflegedirektion / Heimleitung (DACH), vårdchef / enhetschef (SE), avdelingsleder (NO)", "markets": "DE AT CH SE NO DK FI", "jtbd": "Fill registered-nurse and care-assistant shifts permanently", "fear": "Language on the ward, recognition delays, people leaving after a year", "converts": "Role page with recognition timeline, cost and refinancing, BackSkill Verified, case study"},
    {"id": "P2", "name": "Head chef or hotel operations lead", "who": "Küchenchef / Betriebsleiter (DACH), kökschef (SE), hotel ops (Baltics, Nordics)", "markets": "AT CH DE SE NO EE", "jtbd": "A stable kitchen brigade before the season", "fear": "No-shows, skill level unknown until day one, paperwork", "converts": "Chef role page, practical skills test explained, Bridge model for urgent EU hires"},
    {"id": "P3", "name": "Fleet or logistics manager", "who": "Fuhrparkleiter / Disponent (DE AT), transportchef (SE NO), logistikos vadovas (LT LV)", "markets": "DE SE NO FI LT LV EE", "jtbd": "Drivers with valid CE licence and Code 95 who stay", "fear": "Licence conversion, route language, safety record", "converts": "Truck-driver page with licence conversion steps, timeline planner"},
    {"id": "P4", "name": "Plant manager or trades business owner", "who": "Werksleiter / Inhaber Handwerksbetrieb, produktionschef, tuotantopäällikkö", "markets": "DE AT SE FI EE", "jtbd": "Electricians, welders and CNC operators for backlog work", "fear": "Certificates not valid locally, safety rules, cost versus temp labour", "converts": "Trade role pages, certificate recognition, comparison with temp agency"},
    {"id": "P5", "name": "HR director of a multi-site group", "who": "Head of HR / Personalleitung, HR-direktör", "markets": "All", "jtbd": "A repeatable, compliant pipeline across sites and countries", "fear": "Compliance risk, reputational risk, vendor sprawl", "converts": "Compliance hub, fair recruitment, market guides in English, framework agreement"},
    {"id": "P6", "name": "Owner or CFO", "who": "Geschäftsführung, vd, toimitusjohtaja", "markets": "All", "jtbd": "Lower cost per filled position than temp staffing", "fear": "Up-front fees for people who leave", "converts": "Pricing with ranges, guarantee, cost calculator, temp-agency comparison"},
    {"id": "P7", "name": "Skilled worker abroad (secondary)", "who": "Nurse, chef, driver or tradesperson in a source country", "markets": "Source countries", "jtbd": "A legal, fair job in Europe with support", "fear": "Fees, scams, not getting recognised", "converts": "Work in Europe page, employer-pays promise, job list"},
]

QUESTIONS = [
    # persona, question (EN), question (DE), answering page id, H2 used there
    ["P1", "How long until an international nurse starts on my ward?", "Wie lange dauert es, bis eine internationale Pflegekraft bei uns anfängt?", "role-nurses", "How long it takes, step by step"],
    ["P1", "Will they speak German well enough for patients and handovers?", "Reicht das Deutsch für Patienten und Übergaben?", "role-nurses", "Language: B2 tested, ward language trained"],
    ["P1", "What happens between arrival and full recognition?", "Was passiert zwischen Ankunft und voller Anerkennung?", "compliance-recognition", "Working while recognition is in progress"],
    ["P1", "Can we refinance the recruitment costs?", "Können wir die Anwerbekosten refinanzieren?", "pricing", "Funding and refinancing by market"],
    ["P1", "Kenntnisprüfung or Anpassungslehrgang?", "Kenntnisprüfung oder Anpassungslehrgang?", "guide-kenntnispruefung", "Which compensation measure fits"],
    ["P2", "Can I get a chef before the season starts?", "Bekomme ich vor Saisonstart noch einen Koch?", "role-chefs", "Fastest route: Bridge for EU chefs"],
    ["P2", "How do you test cooking skills before I meet them?", "Wie prüfen Sie Kochkenntnisse vorab?", "verified", "The practical skills test"],
    ["P3", "Is a non-EU driving licence valid here?", "Gilt ein Führerschein aus einem Drittstaat?", "role-truck-drivers", "Licence conversion and Code 95"],
    ["P3", "How many drivers can you deliver per quarter?", "Wie viele Fahrer liefern Sie pro Quartal?", "industry-logistics", "Pilot first, then scale"],
    ["P4", "Are foreign welding certificates accepted?", "Werden ausländische Schweißzertifikate anerkannt?", "role-welders", "Certificates: ISO 9606 and local rules"],
    ["P4", "Is this cheaper than temp labour over two years?", "Ist das über zwei Jahre günstiger als Zeitarbeit?", "compare-temp", "Cost over 24 months"],
    ["P5", "Who is the employer: you or us?", "Wer ist Arbeitgeber, Sie oder wir?", "how-it-works", "Two models: direct hire or Bridge"],
    ["P5", "How do you make sure recruitment is ethical?", "Wie stellen Sie faire Anwerbung sicher?", "fair-recruitment", "Employer pays, always"],
    ["P5", "Can you cover several countries under one agreement?", "Können Sie mehrere Länder mit einem Vertrag abdecken?", "about", "One partner from the Alps to the Baltic"],
    ["P5", "What do we have to do ourselves?", "Was müssen wir selbst übernehmen?", "how-it-works", "What we need from you"],
    ["P6", "What does one hire cost?", "Was kostet eine Vermittlung?", "pricing", "Fee ranges by role group"],
    ["P6", "What if the person leaves early?", "Was passiert, wenn die Person früh kündigt?", "pricing", "Replacement guarantee"],
    ["P6", "When do we pay?", "Wann zahlen wir?", "pricing", "When you pay"],
    ["P7", "Do I pay any fees?", "Muss ich Gebühren zahlen?", "candidates", "You never pay a fee"],
    ["P7", "Which countries and jobs are open?", "Welche Länder und Berufe sind offen?", "candidates", "Open roles"],
]

# ---------------------------------------------------------------- navigation
NAV = {
    "en": {"items": [
        ["Industries", ["Healthcare & care", "Hospitality & kitchens", "Transport & logistics", "Construction & skilled trades", "All industries"]],
        ["Roles", ["Registered nurses", "Care assistants", "Chefs & cooks", "Truck drivers (CE)", "Electricians", "Welders", "All roles"]],
        ["How it works", ["The process", "Direct hire", "Bridge (EU secondment)", "BackSkill Verified", "Onboarding before day one", "Talent corridors"]],
        ["Pricing", []],
        ["Compliance", ["Recognition of qualifications", "Work permits & visas", "EU posting & A1", "Fair recruitment", "Country guides"]],
        ["Resources", ["Guides", "Case studies", "Glossary", "Cost calculator", "Timeline planner"]],
        ["About", ["About BackSkill", "Contact", "Careers"]]],
        "cta": "Book a call", "utility": ["Market & language", "For candidates", "{{phone_display}}"]},
    "de": {"items": [
        ["Branchen", ["Pflege & Gesundheit", "Gastronomie & Hotellerie", "Transport & Logistik", "Bau & Handwerk", "Alle Branchen"]],
        ["Berufe", ["Pflegefachkräfte", "Pflegehilfskräfte", "Köche", "Berufskraftfahrer (CE)", "Elektriker", "Schweißer", "Alle Berufe"]],
        ["So funktioniert’s", ["Der Ablauf", "Direktanstellung", "Bridge (EU-Entsendung)", "BackSkill Verified", "Onboarding vor dem ersten Tag", "Herkunftsländer"]],
        ["Kosten", []],
        ["Recht & Anerkennung", ["Anerkennung von Abschlüssen", "Arbeitserlaubnis & Visum", "EU-Entsendung & A1", "Faire Anwerbung", "Länder-Ratgeber"]],
        ["Wissen", ["Ratgeber", "Referenzen", "Lexikon", "Kostenrechner", "Zeitplan-Rechner"]],
        ["Über uns", ["Über BackSkill", "Kontakt", "Karriere"]]],
        "cta": "Gespräch buchen", "utility": ["Markt & Sprache", "Für Fachkräfte", "{{phone_display}}"]},
    "sv": {"items": [
        ["Branscher", ["Vård & omsorg", "Restaurang & hotell", "Transport & logistik", "Bygg & hantverk", "Alla branscher"]],
        ["Yrken", ["Sjuksköterskor", "Undersköterskor", "Kockar", "Lastbilschaufförer (CE)", "Elektriker", "Svetsare", "Alla yrken"]],
        ["Så fungerar det", ["Processen", "Direktanställning", "Bridge (EU-utstationering)", "BackSkill Verified", "Introduktion före första dagen", "Rekryteringsländer"]],
        ["Priser", []],
        ["Regler & legitimation", ["Legitimation & erkännande", "Arbetstillstånd", "Utstationering & A1", "Etisk rekrytering", "Landguider"]],
        ["Kunskap", ["Guider", "Kundcase", "Ordlista", "Kostnadskalkyl", "Tidsplan"]],
        ["Om oss", ["Om BackSkill", "Kontakt", "Jobba hos oss"]]],
        "cta": "Boka samtal", "utility": ["Marknad & språk", "För yrkesfolk", "{{phone_display}}"]},
}
NAV_TOP = [
    # en, de, sv, nb, da, fi, et, lv, lt
    ["Industries", "Branchen", "Branscher", "Bransjer", "Brancher", "Toimialat", "Valdkonnad", "Nozares", "Sakos"],
    ["Roles", "Berufe", "Yrken", "Yrker", "Stillinger", "Ammatit", "Ametid", "Profesijas", "Profesijos"],
    ["How it works", "So funktioniert’s", "Så fungerar det", "Slik fungerer det", "Sådan virker det", "Näin se toimii", "Kuidas see toimib", "Kā tas darbojas", "Kaip tai veikia"],
    ["Pricing", "Kosten", "Priser", "Priser", "Priser", "Hinnat", "Hinnad", "Cenas", "Kainos"],
    ["Compliance", "Recht & Anerkennung", "Regler & legitimation", "Regelverk", "Regler", "Säädökset", "Nõuded", "Prasības", "Reikalavimai"],
    ["Resources", "Wissen", "Kunskap", "Kunnskap", "Viden", "Tietopankki", "Teadmised", "Zināšanas", "Žinios"],
    ["About", "Über uns", "Om oss", "Om oss", "Om os", "Meistä", "Meist", "Par mums", "Apie mus"],
    ["Book a call", "Gespräch buchen", "Boka samtal", "Book en samtale", "Book en samtale", "Varaa puhelu", "Broneeri kõne", "Rezervēt zvanu", "Užsakyti skambutį"],
]

FOOTER = {
    "en": [
        ["Industries", ["Healthcare & care", "Hospitality & kitchens", "Transport & logistics", "Construction & skilled trades"]],
        ["Roles", ["Registered nurses", "Care assistants", "Chefs & cooks", "Truck drivers", "Electricians", "Welders", "All roles"]],
        ["Markets", ["Germany", "Austria", "Switzerland", "Sweden", "Norway", "Denmark", "Finland", "Estonia", "Latvia", "Lithuania"]],
        ["Resources", ["Guides", "Case studies", "Glossary", "Cost calculator", "Timeline planner", "BackSkill Verified standard"]],
        ["Company", ["About", "Fair recruitment", "Careers", "Press", "Contact", "Work in Europe (candidates)"]],
        ["Legal", ["Imprint", "Privacy policy", "Cookie settings", "AI transparency", "Complaints procedure", "Terms"]]],
    "de": [
        ["Branchen", ["Pflege & Gesundheit", "Gastronomie & Hotellerie", "Transport & Logistik", "Bau & Handwerk"]],
        ["Berufe", ["Pflegefachkräfte", "Pflegehilfskräfte", "Köche", "Berufskraftfahrer", "Elektriker", "Schweißer", "Alle Berufe"]],
        ["Märkte", ["Deutschland", "Österreich", "Schweiz", "Schweden", "Norwegen", "Dänemark", "Finnland", "Estland", "Lettland", "Litauen"]],
        ["Wissen", ["Ratgeber", "Referenzen", "Lexikon", "Kostenrechner", "Zeitplan-Rechner", "BackSkill-Verified-Standard"]],
        ["Unternehmen", ["Über uns", "Faire Anwerbung", "Karriere", "Presse", "Kontakt", "Work in Europe (Fachkräfte)"]],
        ["Rechtliches", ["Impressum", "Datenschutz", "Cookie-Einstellungen", "KI-Transparenz", "Beschwerdeverfahren", "AGB"]]],
    "sv": [
        ["Branscher", ["Vård & omsorg", "Restaurang & hotell", "Transport & logistik", "Bygg & hantverk"]],
        ["Yrken", ["Sjuksköterskor", "Undersköterskor", "Kockar", "Lastbilschaufförer", "Elektriker", "Svetsare", "Alla yrken"]],
        ["Marknader", ["Tyskland", "Österrike", "Schweiz", "Sverige", "Norge", "Danmark", "Finland", "Estland", "Lettland", "Litauen"]],
        ["Kunskap", ["Guider", "Kundcase", "Ordlista", "Kostnadskalkyl", "Tidsplan", "BackSkill Verified-standarden"]],
        ["Företaget", ["Om oss", "Etisk rekrytering", "Jobba hos oss", "Press", "Kontakt", "Work in Europe (kandidater)"]],
        ["Juridiskt", ["Kontaktuppgifter & bolagsinfo", "Integritetspolicy", "Cookie-inställningar", "AI-transparens", "Klagomål", "Villkor"]]],
}
FOOTER_BOTTOM = [
    "Brand line: logo + master tagline in the page language",
    "Contact block: {{phone_display}}, {{email_sales}}, registered address {{legal_address}}",
    "Market & language switcher (same component as the header), showing the current market",
    "Trust row: only badges actually held (e.g. quality seal for fair recruitment once awarded, ISO 27001 if certified). No placeholders in production",
    "Newsletter: one field plus consent checkbox (double opt-in)",
    "Social: LinkedIn first (B2B), YouTube for candidate videos",
    "Legal line: © {{year}} {{legal_entity}} · VAT {{vat_id}} · Registered office {{city}}",
]

# ---------------------------------------------------------------- components
COMPONENTS = [
    ["SiteHeader", "Logo, mega menu (NAV), market & language switcher, “For candidates” link, phone, primary CTA", "All pages", "Sticky on desktop above 900px. Collapses to drawer below 900px. CTA always visible."],
    ["MarketSwitcher", "Country + language picker built from LOCALES. Links to the hreflang equivalent of the current page, or the locale home if none", "Header, footer", "Never auto-redirect. Shows a suggestion banner when Accept-Language or geo differs from the current locale."],
    ["Breadcrumbs", "Path from locale home", "All except home", "Emits BreadcrumbList JSON-LD."],
    ["Hero", "H1, lead sentence (with primary keyword), 2 CTAs, optional ProofStrip, optional picture", "Home, hubs, role, industry", "H1 is the only H1 on the page."],
    ["ProofStrip", "3–4 verified facts with source line (placements, markets, median time to start, retention)", "Home, pricing, role", "Values come from the Facts store. Hidden if a fact is unconfirmed."],
    ["DossierPreview", "Visual of 3 dossier cards: role, experience, BackSkill Verified checks, CEFR level, availability. Anonymised sample, labelled", "Home, verified, role pages", "Signature component for “3 dossiers, not 30 CVs”."],
    ["VerifiedChecks", "The four BackSkill Verified checks as an icon list, with what each proves", "Verified, role, how it works", "Links to the standard page."],
    ["ProcessStepper", "6 steps: Brief → Search & verify → 3 dossiers → Interview & offer → Recognition & visa → Onboard & first shift. Each step: who does what, typical duration token", "How it works, home, role", "Durations come from the Facts store per market and role group."],
    ["ModelCompare", "Direct hire vs Bridge (EU secondment): employer, contract, duration, speed, A1, cost basis", "How it works, direct hire, bridge, pricing", "Table on desktop, stacked cards on mobile."],
    ["AgencyCompare", "BackSkill vs temp agency vs doing it yourself: cost over 24 months, retention, control, compliance burden", "Home, compare page, pricing", "Figures shown as ranges with assumptions visible."],
    ["IndustryTiles", "4 industries with a short line and top roles", "Home, industries hub", ""],
    ["RoleGrid", "Role cards: title, typical requirements, time-to-start token, link", "Industry pages, roles hub", "Filter by industry and market."],
    ["MarketFacts", "Per-market box: authority names, permit type, typical processing time, salary threshold, “Stand” date, source links", "Role, compliance, market guides", "Pulls from the Facts store keyed by market + topic. Always dated."],
    ["FactBox", "One answer-first paragraph (40–60 words) with a number and its source, for AI citation", "Guides, compliance, pricing", "Rendered as the first block under a question H2."],
    ["CostRange", "Fee range per role group, what is included, guarantee, when you pay", "Pricing, role, home", "Currency per locale (EUR, CHF, SEK, NOK, DKK)."],
    ["CostCalculator", "Inputs: market, role group, headcount, current temp cost per hour. Output: 24-month cost, BackSkill vs temp, break-even month", "Tools, pricing, compare", "Client-side. Shows assumptions. Emits a lead event, never gates the result."],
    ["TimelinePlanner", "Inputs: market, role, source region, model. Output: Gantt of steps with date ranges", "Tools, role pages", "Uses Facts store durations."],
    ["OnboardShowcase", "Shows how employer documents become pre-arrival micro-courses (job language, safety, SOPs)", "Home, onboarding page, role pages", "Reuses the existing BackSkill course renderer as a demo."],
    ["CaseStudyCard", "Client, market, roles, headcount, time to start, retention at 12 months, quote", "Home, industry, role, cases hub", "Only real, approved cases. Article schema on the detail page."],
    ["FAQAccordion", "Questions from the shared FAQ store, filtered by page tags", "Most pages", "Emits FAQPage JSON-LD. The same items feed the concierge."],
    ["RelatedLinks", "3–6 internal links by entity graph (role ↔ industry ↔ market ↔ guide)", "All content pages", "Auto-generated from tags, editable."],
    ["AuthorBox", "Named expert, role, credential, review date", "Guides, compliance pages", "Person schema with sameAs (LinkedIn)."],
    ["CTABand", "Headline + one-sentence promise + Book a call + secondary (calculator)", "Bottom of every page", "Copy varies by template (see page specs)."],
    ["LeadForm", "4-step form: market & role → headcount & start window → current solution → contact. Progress bar, saves draft", "Book a call, CTA modals", "No free-mail block. Consent text per locale. Sends to CRM with UTM and page."],
    ["Concierge", "24/7 chat and voice widget (website + phone number). Answers from the FAQ and Facts stores, qualifies, books calls", "Global", "First line discloses it is an automated assistant. Human handover button. Transcripts → CRM."],
    ["StatusPreview", "Mock of the employer status page (documents, recognition, visa, arrival)", "How it works, pricing", "Labelled as illustration."],
    ["CorridorCard", "Source country, roles, language-training partner, typical time to start, ethics note", "Corridors hub, role pages", "Publish only for active corridors."],
    ["SiteFooter", "Columns from FOOTER, contact block, switcher, trust row, newsletter, legal line", "All pages", ""],
]

# ---------------------------------------------------------------- shared FAQ store
FAQ = [
    ["faq-employer", "Who is the employer, BackSkill or us?", "Wer ist Arbeitgeber, BackSkill oder wir?", "With direct hire, you are. The person signs your contract from day one, and we run recruitment, verification, recognition, visa and onboarding. With Bridge, our EU entity employs the worker during a time-boxed secondment, and you can convert them to your own contract afterwards.", "how-it-works,pricing,home"],
    ["faq-time", "How long does it take from brief to first shift?", "Wie lange dauert es vom Auftrag bis zum ersten Arbeitstag?", "It depends on role and market. EU candidates via Bridge can start in {{ttf_bridge}}. Third-country hires in regulated roles such as nursing typically take {{ttf_nurse_de}} in Germany, because recognition and visa run in sequence. You see the plan for your market before you sign.", "home,how-it-works,role"],
    ["faq-cost", "What does a hire cost?", "Was kostet eine Vermittlung?", "Fees depend on role group and market. They start at {{fee_from}} per hire for direct hire, and are listed on the pricing page together with what is included. You pay in instalments tied to milestones, not up front.", "pricing,home"],
    ["faq-guarantee", "What if the person leaves early?", "Was passiert, wenn die Person früh geht?", "If a hire leaves within {{guarantee_months}} months for reasons on their side, we find a replacement at no extra fee.", "pricing,home"],
    ["faq-verified", "What does “BackSkill Verified” mean?", "Was bedeutet „BackSkill Verified“?", "Four checks before you see a candidate: credentials verified at source, a practical skills test for the role, two reference calls with former employers, and a language test rated on the CEFR scale by an accredited provider.", "verified,home,role"],
    ["faq-language", "What language level do candidates have?", "Welches Sprachniveau haben die Kandidaten?", "We agree the level per role. Regulated care roles typically need B2 in the local language. Hospitality, logistics and trades roles often start at A2–B1, plus job-language training through BackSkill Onboard. Every dossier states the tested level and the test date.", "role,verified"],
    ["faq-fees-candidate", "Do candidates pay any fees?", "Zahlen Kandidaten Gebühren?", "No. We follow the employer-pays principle. Candidates never pay recruitment fees, and we publish our fair recruitment policy and complaints procedure.", "fair-recruitment,candidates,about"],
    ["faq-markets", "Which countries do you cover?", "In welchen Ländern sind Sie aktiv?", "We place skilled workers with employers in Germany, Austria, Switzerland, Sweden, Norway, Denmark, Finland, Estonia, Latvia and Lithuania. Each market has its own page with local rules.", "about,home"],
    ["faq-recognition", "Who handles recognition of qualifications?", "Wer kümmert sich um die Anerkennung?", "We do. We prepare and file the application with the competent authority in your market, track deadlines, and plan any compensation measure (adaptation course or knowledge test) with you.", "compliance-recognition,role-nurses"],
    ["faq-temp", "Why not use a temp agency?", "Warum nicht einfach Zeitarbeit?", "Temp staff fill this week. BackSkill builds your team for the next years: people on your own contract, verified before arrival, with onboarding that starts before day one. Over 24 months the cost per filled position is usually lower. The calculator shows it with your numbers.", "compare-temp,home,pricing"],
    ["faq-what-you-do", "What do we need to do ourselves?", "Was müssen wir selbst tun?", "Brief us, interview the three dossiers, sign the contract, and help with housing if you can. Everything else, including paperwork, appointments and onboarding courses, sits with us. You see every step on your status page.", "how-it-works"],
    ["faq-ai", "Am I talking to a person?", "Spreche ich mit einem Menschen?", "Our 24/7 assistant answers first and says so. It can answer common questions and book a call. A BackSkill consultant takes over whenever you ask, and every selection decision about candidates is made by people.", "ai-transparency,contact"],
]

FACTS = [
    ["fee_from", "Lowest direct-hire fee per hire, per market currency", "Pricing, FAQ", "Business"],
    ["fee_ranges", "Fee range per role group (care regulated, care assistant, hospitality, logistics, trades)", "Pricing, role pages", "Business"],
    ["guarantee_months", "Replacement guarantee period", "Pricing, FAQ", "Business"],
    ["dossier_days", "Working days from signed brief to 3 dossiers", "Home, how it works", "Operations"],
    ["ttf_bridge", "Typical time to start, EU Bridge", "FAQ, bridge", "Operations"],
    ["ttf_nurse_{market}", "Typical time to start, third-country nurse, per market", "Role page, timeline", "Operations"],
    ["retention_12m", "Share of hires still employed after 12 months (publish only from the first full cohort)", "ProofStrip, cases", "Operations"],
    ["placements_total", "Total placements to date", "ProofStrip", "Operations"],
    ["salary_threshold_se", "Swedish work-permit salary threshold (dated)", "MarketFacts SE", "Public source: Migrationsverket"],
    ["processing_{market}_{topic}", "Authority processing times per market and topic, dated, with source URL", "MarketFacts", "Public source + own case data"],
    ["phone_display / email_sales / legal_entity / legal_address / vat_id", "Company contact and legal data per entity", "Footer, imprint, schema", "Business"],
]

# ---------------------------------------------------------------- page specs
# Each page: id, template, routes (en/de/sv), title & meta (en/de/sv where given), h1, sections [h2, component, copy_en], copy_de (optional), keywords, schema, links
PAGES = [
 {"id": "home", "tpl": "T01 Home", "phase": 1,
  "routes": {"en": "/en/", "de": "/de-de/  /de-at/  /de-ch/", "sv": "/sv-se/"},
  "title": {"en": "Hire Verified Skilled Workers from Abroad | BackSkill", "de": "Fachkräfte aus dem Ausland, geprüft & fest | BackSkill", "sv": "Rekrytera yrkesfolk från utlandet, verifierat | BackSkill"},
  "meta": {"en": "Nurses, chefs, drivers and tradespeople, verified for skill and language and hired on your contract. Recognition, visas and onboarding handled.",
           "de": "Pflegekräfte, Köche, Fahrer und Handwerker: geprüft auf Können und Sprache, direkt bei Ihnen angestellt. Anerkennung, Visum und Onboarding inklusive.",
           "sv": "Sjuksköterskor, kockar, chaufförer och hantverkare – verifierade och anställda direkt hos er. Legitimation, arbetstillstånd och introduktion ingår."},
  "h1": {"en": "Skilled workers from abroad who back your operation", "de": "Fachkräfte aus dem Ausland, die Ihren Betrieb tragen", "sv": "Yrkesfolk från utlandet som säkrar din drift"},
  "lead": {"en": "BackSkill finds, verifies and relocates nurses, chefs, drivers and tradespeople for employers in DACH, the Nordics and the Baltics. You review 3 verified dossiers, hire on your own contract, and we handle recognition, visas and onboarding.",
           "de": "BackSkill findet, prüft und begleitet Pflegekräfte, Köche, Berufskraftfahrer und Handwerker für Arbeitgeber in DACH, Skandinavien und dem Baltikum. Sie sehen 3 geprüfte Dossiers, stellen direkt bei sich ein, und wir übernehmen Anerkennung, Visum und Onboarding.",
           "sv": "BackSkill hittar, verifierar och flyttar sjuksköterskor, kockar, chaufförer och hantverkare till arbetsgivare i Norden, DACH och Baltikum. Du får 3 verifierade profiler, anställer direkt, och vi sköter legitimation, arbetstillstånd och introduktion."},
  "sections": [
    ["Three verified dossiers, not thirty CVs", "DossierPreview + VerifiedChecks", "Every candidate passes the BackSkill Verified standard before you see them: credentials checked at source, a practical skills test, two reference calls and a CEFR language test. You get 3 dossiers within {{dossier_days}} working days of your brief, ready to interview."],
    ["Industries we staff", "IndustryTiles", "Healthcare and elderly care · Hospitality and kitchens · Transport and logistics · Construction and skilled trades. Each with roles we recruit for every week."],
    ["From brief to first shift in six steps", "ProcessStepper", "Brief, search and verify, three dossiers, interview and offer, recognition and visa, onboarding and first shift. One owner at BackSkill, and a live status page for every candidate."],
    ["Permanent hires, not temporary fixes", "AgencyCompare", "Temp staff fill this week’s rota. BackSkill hires stay on your own contract, so the knowledge stays in your team. Compare the cost over 24 months with your own numbers."],
    ["Every rule handled, in every market", "MarketFacts (summary) + market list", "Recognition of qualifications, work permits, visas, registration and, for EU secondment, A1 and posting notices. Germany, Austria, Switzerland, Sweden, Norway, Denmark, Finland, Estonia, Latvia, Lithuania."],
    ["Job-ready before day one", "OnboardShowcase", "Send us your SOPs, safety rules and handbook. We turn them into short courses in the job language that your new hire completes before arrival, so day one starts on the floor, not in a meeting room."],
    ["What it costs", "CostRange", "Direct hire from {{fee_from}} per hire, paid in milestones, with a {{guarantee_months}}-month replacement guarantee. Full ranges by role group on the pricing page."],
    ["Questions employers ask first", "FAQAccordion", "faq-employer, faq-time, faq-cost, faq-guarantee, faq-temp"],
    ["Tell us the role. Get three dossiers.", "CTABand", "A 20-minute call is enough to start. Or ask our assistant now, day or night."]],
  "copy_de": [
    ["Drei geprüfte Dossiers statt dreißig Lebensläufe", "Jede Kandidatin und jeder Kandidat durchläuft den BackSkill-Verified-Standard, bevor Sie sie sehen: Nachweise an der Quelle geprüft, praktischer Fachtest, zwei Referenzgespräche und ein Sprachtest nach GER. Sie erhalten 3 Dossiers innerhalb von {{dossier_days}} Werktagen nach Ihrem Auftrag."],
    ["Branchen, für die wir rekrutieren", "Pflege und Gesundheit · Gastronomie und Hotellerie · Transport und Logistik · Bau und Handwerk."],
    ["Vom Auftrag bis zur ersten Schicht in sechs Schritten", "Auftrag, Suche und Prüfung, drei Dossiers, Interview und Angebot, Anerkennung und Visum, Onboarding und erste Schicht. Ein fester Ansprechpartner, und für jede Person eine Statusseite, die Sie jederzeit einsehen."],
    ["Festanstellung statt Lückenfüller", "Zeitarbeit füllt den Dienstplan dieser Woche. BackSkill-Fachkräfte arbeiten mit Ihrem eigenen Vertrag, und das Wissen bleibt im Team. Vergleichen Sie die Kosten über 24 Monate mit Ihren Zahlen."],
    ["Anerkennung, Visum, Behörden: alles übernommen", "Anerkennung ausländischer Berufsabschlüsse, beschleunigtes Fachkräfteverfahren, Arbeitserlaubnis, Visum, Anmeldung und bei EU-Entsendung A1 und Meldepflichten. In Deutschland, Österreich, der Schweiz, Skandinavien und dem Baltikum."],
    ["Einsatzbereit ab dem ersten Tag", "Schicken Sie uns Ihre Arbeitsanweisungen, Sicherheitsregeln und Ihr Handbuch. Wir machen daraus kurze Kurse in der Fachsprache, die Ihre neue Fachkraft vor der Einreise abschließt."],
    ["Was es kostet", "Direktanstellung ab {{fee_from}} pro Vermittlung, zahlbar nach Meilensteinen, mit {{guarantee_months}} Monaten Ersatzgarantie."],
    ["Was Arbeitgeber zuerst fragen", "FAQ: faq-employer, faq-time, faq-cost, faq-guarantee, faq-temp"],
    ["Nennen Sie uns die Stelle. Wir liefern drei Dossiers.", "Ein Gespräch von 20 Minuten reicht für den Start."]],
  "kw": {"en": "skilled workers from abroad, international recruitment agency Europe, hire foreign workers, verified candidates", "de": "Fachkräfte aus dem Ausland, internationale Personalvermittlung, ausländische Fachkräfte einstellen, Alternative zur Zeitarbeit", "sv": "rekrytera från utlandet, utländsk arbetskraft, rekryteringsföretag, alternativ till bemanningsföretag"},
  "schema": "Organization (EmploymentAgency), WebSite, FAQPage", "links": "Industries hub, how it works, pricing, BackSkill Verified, onboarding, compare-temp"},

 {"id": "how-it-works", "tpl": "T02 Process", "phase": 1,
  "routes": {"en": "/en/how-it-works/", "de": "/de-de/so-funktionierts/", "sv": "/sv-se/sa-fungerar-det/"},
  "title": {"en": "How International Hiring Works: 6 Steps | BackSkill", "de": "Fachkräfte aus dem Ausland: Ablauf in 6 Schritten", "sv": "Så rekryterar du från utlandet – 6 steg | BackSkill"},
  "meta": {"en": "From brief to first shift: search, BackSkill Verified checks, 3 dossiers, offer, recognition, visa and onboarding. Who does what, and how long.", "de": "Vom Auftrag bis zur ersten Schicht: Suche, Prüfung, 3 Dossiers, Angebot, Anerkennung und Visum, Onboarding. Wer was macht und wie lange es dauert.", "sv": "Från behov till första passet: sökning, verifiering, 3 profiler, erbjudande, legitimation, arbetstillstånd och introduktion i 6 steg."},
  "h1": {"en": "How BackSkill gets a verified hire into your team", "de": "So kommt eine geprüfte Fachkraft in Ihr Team", "sv": "Så får du en verifierad medarbetare på plats"},
  "lead": {"en": "Six steps, one owner, and a status page you can open any time. You make the hiring decision; we carry everything around it."},
  "sections": [
    ["Six steps from brief to first shift", "ProcessStepper", "1 Brief (role, headcount, start window, site). 2 Search and verify in our talent corridors. 3 Three dossiers in {{dossier_days}} working days. 4 You interview and make the offer. 5 We file recognition, permits and visa. 6 Onboarding courses before arrival, then first shift with a 90-day check-in plan."],
    ["Two models: direct hire or Bridge", "ModelCompare", "Direct hire: the person is employed by you from day one, for permanent roles. Bridge: our EU entity employs EU-national skilled workers on secondment for up to {{bridge_max_months}} months with A1 coverage. It suits urgent or seasonal needs and can convert to direct hire."],
    ["What we need from you", "Checklist", "A clear brief, interview slots within a week of receiving the dossiers, a signed contract, and help with housing where possible. Everything else sits with us."],
    ["See every candidate’s status", "StatusPreview", "Documents, recognition file, visa appointment, flight, first day. Updated as it happens, visible to your HR team."],
    ["Questions about the process", "FAQAccordion", "faq-employer, faq-what-you-do, faq-time, faq-recognition"],
    ["Start with one role", "CTABand", "Most clients start with a pilot of 2–5 hires, then scale."]],
  "kw": {"en": "how to hire foreign workers, international recruitment process, hiring skilled workers from abroad steps", "de": "Ablauf Personalvermittlung Ausland, Fachkräfte aus dem Ausland einstellen Ablauf, beschleunigtes Fachkräfteverfahren", "sv": "rekrytera från utlandet steg för steg, anställa utländsk arbetskraft process"},
  "schema": "WebPage, HowTo-style ItemList, FAQPage", "links": "Direct hire, Bridge, Verified, onboarding, compliance hub, pricing"},

 {"id": "direct-hire", "tpl": "T03 Model", "phase": 1, "routes": {"en": "/en/how-it-works/direct-hire/", "de": "/de-de/so-funktionierts/direktanstellung/"},
  "title": {"en": "Direct Hire of International Skilled Workers | BackSkill", "de": "Direktanstellung internationaler Fachkräfte | BackSkill"},
  "meta": {"en": "Permanent hires on your own contract: verified candidates, recognition and visa handled, onboarding before arrival, replacement guarantee."},
  "h1": {"en": "Direct hire: your contract, our backing", "de": "Direktanstellung: Ihr Vertrag, unser Rückhalt"},
  "sections": [["Who it is for", "Text + IndustryTiles", "Employers who need people for years: wards, kitchens, fleets and workshops with permanent gaps."], ["What is included", "Checklist", "Sourcing, BackSkill Verified checks, 3 dossiers, offer support, recognition, permits and visa, relocation help, BackSkill Onboard courses, 90-day check-ins, replacement guarantee."], ["Cost and payment milestones", "CostRange", "Fee per hire from {{fee_from}}, split into milestones (signed contract, visa granted, first day)."], ["Direct hire or Bridge?", "ModelCompare", ""], ["FAQ", "FAQAccordion", "faq-employer, faq-guarantee, faq-cost"]],
  "kw": {"en": "direct hire international recruitment, permanent placement foreign workers", "de": "Direktvermittlung Fachkräfte Ausland, Festanstellung statt Zeitarbeit", "sv": "direktrekrytering från utlandet"}, "schema": "Service, Offer, FAQPage", "links": "Pricing, Bridge, how it works"},

 {"id": "bridge", "tpl": "T03 Model", "phase": 1, "routes": {"en": "/en/how-it-works/bridge/", "de": "/de-de/so-funktionierts/bridge-entsendung/"},
  "title": {"en": "Bridge: EU Skilled Workers on Secondment with A1 | BackSkill", "de": "Bridge: EU-Fachkräfte per Entsendung mit A1 | BackSkill"},
  "meta": {"en": "Need people within weeks? EU skilled workers on secondment, A1 and posting notices handled, one invoice, with the option to hire them directly later."},
  "h1": {"en": "Bridge: verified EU skilled workers within weeks", "de": "Bridge: geprüfte EU-Fachkräfte in wenigen Wochen"},
  "sections": [["When Bridge makes sense", "Text", "Season peaks, project backlogs, or a gap while a direct hire is in recognition. Bridge is time-boxed by design: up to {{bridge_max_months}} months."], ["How it works legally", "MarketFacts (posting)", "The worker stays employed by our EU entity, is covered by an A1 certificate, and we file the posting notice in your country (e.g. the Zoll Meldeportal in Germany, ZKO in Austria, Arbetsmiljöverket in Sweden, RUT in Denmark). Local minimum pay and working-time rules apply."], ["From Bridge to direct hire", "ProcessStepper (short)", "Like the person? Convert them to your own contract with a conversion fee of {{bridge_conversion_fee}}."], ["Bridge vs temp agency", "AgencyCompare", ""], ["FAQ", "FAQAccordion", "faq-employer, faq-time"]],
  "kw": {"en": "EU posted workers, A1 certificate secondment, posting of workers agency", "de": "Entsendung Fachkräfte EU, A1-Bescheinigung, Entsendung statt Zeitarbeit", "sv": "utstationering EU arbetskraft, A1-intyg"}, "schema": "Service, Offer, FAQPage", "links": "Compliance posting page, direct hire, pricing"},

 {"id": "verified", "tpl": "T03 Standard", "phase": 1, "routes": {"en": "/en/how-it-works/backskill-verified/", "de": "/de-de/so-funktionierts/backskill-verified/"},
  "title": {"en": "BackSkill Verified: How We Check Every Candidate", "de": "BackSkill Verified: So prüfen wir jede Fachkraft"},
  "meta": {"en": "Four checks before you see a candidate: credentials at source, practical skills test, two reference calls, CEFR language test. Read the full standard."},
  "h1": {"en": "BackSkill Verified: four checks before you see a candidate", "de": "BackSkill Verified: vier Prüfungen, bevor Sie eine Fachkraft sehen"},
  "sections": [["Check 1: credentials verified at source", "VerifiedChecks", "Diplomas, licences and transcripts confirmed with the issuing institution or register, plus a recognition pre-check for your market."], ["Check 2: a practical skills test for the role", "Text + examples per industry", "Clinical scenarios for nurses, a cooking test for chefs, a driving and vehicle-check assessment for drivers, a trade test for electricians and welders. Assessed by practitioners, recorded in the dossier."], ["Check 3: two reference calls", "Text", "Two former supervisors, called by us, with a structured question set."], ["Check 4: language rated on the CEFR scale", "Text", "Tested by an accredited provider (e.g. telc, Goethe, ÖSD, Folkuniversitetet). The level and test date appear on the dossier."], ["What a dossier contains", "DossierPreview", "Profile, check results, availability, salary expectations, and a short video introduction."], ["Who decides", "Text", "Our assessors document the results; you make the hiring decision. No automated ranking decides who you see."]],
  "kw": {"en": "verified candidates, candidate skills assessment, pre-screened skilled workers", "de": "geprüfte Fachkräfte, Kompetenzprüfung Bewerber, Sprachtest GER B2", "sv": "verifierade kandidater, kompetensbedömning"}, "schema": "WebPage, DefinedTerm (BackSkill Verified)", "links": "Role pages, how it works, fair recruitment"},

 {"id": "onboard", "tpl": "T03 Feature", "phase": 1, "routes": {"en": "/en/how-it-works/onboarding/", "de": "/de-de/so-funktionierts/onboarding/"},
  "title": {"en": "Onboarding International Hires Before Day One", "de": "Onboarding vor dem ersten Arbeitstag | BackSkill"},
  "meta": {"en": "Your SOPs and safety rules become short job-language courses your new hire completes before arrival. Track progress per person."},
  "h1": {"en": "Job-ready before day one", "de": "Einsatzbereit ab dem ersten Tag"},
  "sections": [["Your documents become their first training", "OnboardShowcase", "Upload handbooks, SOPs, hygiene and safety rules. Within days they become short courses with quizzes in the local job language, mobile-first."], ["Job language, not textbook language", "Text", "Handover phrases on a ward, kitchen calls during service, loading instructions at the dock: vocabulary from your own workplace."], ["Progress you can see", "StatusPreview (learning)", "Completion and quiz results per hire, before and after arrival."], ["Included in every direct hire", "CostRange (note)", "No extra licence and no LMS project."]],
  "kw": {"en": "onboarding international employees, pre-arrival training, job language training", "de": "Onboarding ausländische Fachkräfte, Fachsprache Pflege lernen, Einarbeitung internationale Mitarbeiter", "sv": "introduktion utländska medarbetare, yrkessvenska"}, "schema": "Service", "links": "How it works, role pages, home"},

 {"id": "industries", "tpl": "T04 Hub", "phase": 1, "routes": {"en": "/en/industries/", "de": "/de-de/branchen/", "sv": "/sv-se/branscher/"},
  "title": {"en": "Skilled Workers from Abroad by Industry | BackSkill", "de": "Fachkräfte aus dem Ausland nach Branche | BackSkill"},
  "meta": {"en": "Healthcare, hospitality, logistics and skilled trades: see the roles we recruit, typical timelines and the rules in your market."},
  "h1": {"en": "Skilled workers for the industries that keep Europe running", "de": "Fachkräfte für die Branchen, die Europa am Laufen halten"},
  "sections": [["Choose your industry", "IndustryTiles", ""], ["Roles we recruit most", "RoleGrid", ""], ["Results by industry", "CaseStudyCard ×3", ""], ["Book a call", "CTABand", ""]],
  "kw": {"en": "international recruitment by industry", "de": "Fachkräfte aus dem Ausland Branchen"}, "schema": "CollectionPage, ItemList", "links": "4 industry pages, roles hub"},

 {"id": "industry-healthcare", "tpl": "T04 Industry", "phase": 1, "routes": {"en": "/en/industries/healthcare/", "de": "/de-de/branchen/pflege/", "sv": "/sv-se/branscher/vard-omsorg/"},
  "title": {"en": "International Nurses & Care Staff for Europe | BackSkill", "de": "Pflegekräfte aus dem Ausland für Klinik & Pflege | BackSkill", "sv": "Vårdpersonal från utlandet – sjuksköterskor | BackSkill"},
  "meta": {"en": "Registered nurses and care assistants with tested language skills, recognition handled, onboarding before arrival. For hospitals, care homes and home care.", "de": "Pflegefachkräfte und Pflegehilfskräfte mit geprüftem Deutsch, Anerkennung begleitet, Onboarding vor Einreise. Für Klinik, Pflegeheim und ambulant.", "sv": "Sjuksköterskor och undersköterskor med testad svenska. Vi sköter legitimation via Socialstyrelsen och introduktion före ankomst."},
  "h1": {"en": "Nurses and care staff who stay on your ward", "de": "Pflegekräfte aus dem Ausland, die auf Ihrer Station bleiben", "sv": "Vårdpersonal från utlandet som stannar"},
  "lead": {"en": "For hospitals, care homes and home-care services in DACH and the Nordics: registered nurses and care assistants, language tested, recognition and visa handled.", "de": "Für Kliniken, stationäre Pflege und ambulante Dienste: Pflegefachkräfte und Pflegehilfskräfte mit geprüftem Deutsch. Wir übernehmen Anerkennung, Visum und Einarbeitung."},
  "sections": [["Roles we recruit in care", "RoleGrid", "Registered nurses · Care assistants · Specialist nurses (ICU, OR, paediatrics) · Physiotherapists."], ["For hospitals, care homes and home care", "Tabs by facility type", "Hospitals need specialist wards covered; care homes need stable teams and refinancing; home care needs a driving licence and confidence on solo visits. Each tab shows the right roles and timeline."], ["Recognition, step by step", "MarketFacts + TimelinePlanner", "In Germany the state authority issues a deficit notice; the nurse starts as a care assistant while completing an adaptation course or knowledge test. In Sweden, Socialstyrelsen issues the licence after language and knowledge tests. We plan the path per market before you sign."], ["Language that works on the ward", "VerifiedChecks + OnboardShowcase", "B2 tested before the interview, plus ward-language modules built from your own handover and documentation standards."], ["Costs and refinancing", "CostRange", "Fee ranges for regulated care roles, plus the funding and refinancing routes available in your market."], ["Questions from care leaders", "FAQAccordion", "faq-time, faq-language, faq-recognition, faq-guarantee"]],
  "copy_de": [["Diese Pflegeberufe vermitteln wir", "Pflegefachkräfte · Pflegehilfskräfte · Fachpflege (Intensiv, OP, Pädiatrie) · Physiotherapie."], ["Für Klinik, stationäre Pflege und ambulanten Dienst", "Kliniken brauchen Fachbereiche besetzt, Pflegeheime stabile Teams und Refinanzierung, ambulante Dienste Führerschein und Sicherheit bei Einzeleinsätzen."], ["Anerkennung Schritt für Schritt", "Die zuständige Landesbehörde erteilt einen Defizitbescheid. Die Pflegekraft beginnt als Pflegehilfskraft und absolviert parallel Anpassungslehrgang oder Kenntnisprüfung. Wir planen den Weg vor Vertragsunterzeichnung."], ["Deutsch, das auf Station funktioniert", "B2 vor dem Interview geprüft, dazu Fachsprache-Module aus Ihren Übergabe- und Dokumentationsstandards."], ["Kosten und Refinanzierung", "Kostenrahmen für Pflegeberufe und die Refinanzierungswege in Ihrem Bundesland (z. B. über die Pflegesatzverhandlung nach § 75 SGB XI)."]],
  "kw": {"en": "international nurses recruitment Europe, hire nurses from abroad, care workers from abroad", "de": "Pflegekräfte aus dem Ausland, ausländische Pflegefachkräfte einstellen, Personalvermittlung Pflege Ausland, Anerkennung Pflegefachkraft", "sv": "rekrytera sjuksköterskor från utlandet, vårdpersonal från utlandet, legitimation sjuksköterska utländsk utbildning"},
  "schema": "Service, FAQPage, BreadcrumbList", "links": "Role pages (nurses, care assistants), recognition, pricing, guides on Kenntnisprüfung"},

 {"id": "industry-hospitality", "tpl": "T04 Industry", "phase": 1, "routes": {"en": "/en/industries/hospitality/", "de": "/de-de/branchen/gastronomie-hotellerie/", "sv": "/sv-se/branscher/restaurang-hotell/"},
  "title": {"en": "Chefs & Hospitality Staff from Abroad | BackSkill", "de": "Köche & Hotelpersonal aus dem Ausland | BackSkill", "sv": "Kockar & hotellpersonal från utlandet | BackSkill"},
  "meta": {"en": "Chefs, cooks and kitchen staff with a tested practical cooking assessment. Permanent hires or fast EU Bridge for the season."},
  "h1": {"en": "A kitchen brigade you can plan the season around", "de": "Ein Küchenteam, mit dem Sie die Saison planen können", "sv": "Ett kökslag du kan planera säsongen med"},
  "sections": [["Roles", "RoleGrid", "Chefs de partie, cooks, sous chefs, kitchen assistants, housekeeping."], ["Tested at the stove, not on paper", "VerifiedChecks", "A practical cooking test assessed by a chef, recorded on video for your review."], ["Season in weeks: Bridge", "ModelCompare", "EU chefs on secondment for the peak, with an option to hire them directly."], ["Results", "CaseStudyCard", ""], ["FAQ", "FAQAccordion", ""]],
  "kw": {"en": "hire chefs from abroad, hospitality staff Europe", "de": "Köche aus dem Ausland, Personal Gastronomie Ausland, Saisonkräfte Hotel", "sv": "kockar från utlandet, restaurangpersonal"}, "schema": "Service, FAQPage", "links": "Chef role, Bridge, pricing"},

 {"id": "industry-logistics", "tpl": "T04 Industry", "phase": 1, "routes": {"en": "/en/industries/logistics/", "de": "/de-de/branchen/transport-logistik/", "sv": "/sv-se/branscher/transport-logistik/"},
  "title": {"en": "Truck Drivers & Logistics Staff from Abroad | BackSkill", "de": "Berufskraftfahrer & Lagerpersonal aus dem Ausland", "sv": "Lastbilschaufförer från utlandet | BackSkill"},
  "meta": {"en": "CE drivers, bus drivers and warehouse operatives, licence conversion and Code 95 handled. Start with a pilot of 3–5 drivers."},
  "h1": {"en": "Drivers and warehouse teams that keep your routes running", "de": "Fahrer und Lagerteams, die Ihre Touren sichern", "sv": "Chaufförer och lagerpersonal som håller rutterna igång"},
  "sections": [["Roles", "RoleGrid", "CE truck drivers, bus drivers (D), forklift and warehouse operatives."], ["Licence conversion and Code 95", "MarketFacts", "Which licences can be exchanged, which need a test, and how professional-driver qualification (Code 95) is completed in your market."], ["Pilot first, then scale", "Text + TimelinePlanner", "Start with 3–5 drivers, measure, then plan quarterly cohorts."], ["FAQ", "FAQAccordion", ""]],
  "kw": {"en": "hire truck drivers from abroad, CE drivers Europe recruitment", "de": "Berufskraftfahrer aus dem Ausland, LKW-Fahrer aus Drittstaaten, Führerscheinumschreibung", "sv": "lastbilschaufförer från utlandet, CE-chaufför rekrytering"}, "schema": "Service, FAQPage", "links": "Truck-driver role, timeline planner"},

 {"id": "industry-trades", "tpl": "T04 Industry", "phase": 1, "routes": {"en": "/en/industries/skilled-trades/", "de": "/de-de/branchen/bau-handwerk/", "sv": "/sv-se/branscher/bygg-hantverk/"},
  "title": {"en": "Electricians, Welders & Tradespeople from Abroad", "de": "Elektriker, Schweißer & Handwerker aus dem Ausland", "sv": "Elektriker, svetsare & hantverkare från utlandet | BackSkill"},
  "meta": {"en": "Trade-tested electricians, welders, CNC operators and mechatronics technicians, with certificates checked against local rules."},
  "h1": {"en": "Trade-tested skilled workers for your backlog", "de": "Praxisgeprüfte Handwerker für Ihre Auftragslage", "sv": "Yrkestestade hantverkare för orderboken"},
  "sections": [["Roles", "RoleGrid", "Electricians, welders, CNC operators, industrial mechanics, mechatronics technicians, plumbers and HVAC technicians."], ["Certificates that count locally", "MarketFacts", "Welding certificates (ISO 9606), electrical authorisations and safety cards per market."], ["Trade test before the interview", "VerifiedChecks", ""], ["Cheaper than temp labour?", "AgencyCompare", ""], ["FAQ", "FAQAccordion", ""]],
  "kw": {"en": "hire electricians from abroad, welders recruitment Europe", "de": "Elektriker aus dem Ausland, Schweißer aus dem Ausland, Handwerker aus dem Ausland", "sv": "elektriker från utlandet, svetsare rekrytering"}, "schema": "Service, FAQPage", "links": "Trade role pages, compare-temp"},

 {"id": "role-nurses", "tpl": "T05 Role (full example)", "phase": 1, "routes": {"en": "/en/roles/registered-nurses/", "de": "/de-de/berufe/pflegefachkraefte/", "sv": "/sv-se/yrken/sjukskoterskor/"},
  "title": {"en": "Hire Nurses from Abroad: B2 & Recognition | BackSkill", "de": "Pflegefachkräfte aus dem Ausland: B2 & Anerkennung", "sv": "Sjuksköterskor från utlandet med legitimation | BackSkill"},
  "meta": {"en": "Registered nurses with B2 tested before interview, recognition and visa handled, ward-language onboarding. See the timeline and costs for your market.", "de": "Pflegefachkräfte mit geprüftem B2 vor dem Interview. Anerkennung und Visum begleitet, Fachsprache-Onboarding. Zeitplan und Kosten für Ihr Bundesland.", "sv": "Sjuksköterskor med testad svenska före intervju. Vi sköter legitimationen hos Socialstyrelsen och arbetstillståndet. Se tidsplan och kostnad."},
  "h1": {"en": "Registered nurses from abroad, B2 tested and recognition-ready", "de": "Pflegefachkräfte aus dem Ausland, mit B2 geprüft und bereit zur Anerkennung", "sv": "Sjuksköterskor från utlandet, språktestade och redo för legitimation"},
  "sections": [["Who you meet in the interview", "DossierPreview", "Bachelor’s-level or 3-year diploma nurses with at least {{min_years_nurse}} years’ experience, B2 tested in the local language, a clinical scenario assessment, and two reference calls."], ["How long it takes, step by step", "TimelinePlanner + MarketFacts", "Brief to dossiers: {{dossier_days}} working days. Offer to first day: {{ttf_nurse_market}}. Full recognition: typically {{recognition_months_market}} after arrival. The nurse works as a care assistant until recognition."], ["Language: B2 tested, ward language trained", "VerifiedChecks + OnboardShowcase", "Certified B2 before the interview. Then modules on handovers, documentation and patient communication, built from your own standards."], ["Recognition and visa handled", "MarketFacts", "We file with the competent authority, track the deficit notice, and book the adaptation course or knowledge test. Visa via the accelerated skilled-worker procedure where available."], ["Cost and refinancing", "CostRange", "Fee range for registered nurses: {{fee_range_care_regulated}}. Ask about refinancing in your state or region."], ["Where our nurses come from", "CorridorCard ×n", "Active corridors only, each with its language partner and ethics note."], ["FAQ", "FAQAccordion", "faq-time, faq-language, faq-recognition, faq-guarantee"], ["Get three nurse dossiers", "CTABand", ""]],
  "copy_de": [["Wen Sie im Interview kennenlernen", "Pflegefachkräfte mit Bachelor oder dreijähriger Ausbildung, mindestens {{min_years_nurse}} Jahre Berufserfahrung, B2 geprüft, mit klinischem Fallgespräch und zwei Referenzgesprächen."], ["Wie lange es dauert", "Auftrag bis Dossiers: {{dossier_days}} Werktage. Zusage bis erster Arbeitstag: {{ttf_nurse_de}}. Anerkennung: in der Regel {{recognition_months_de}} nach Einreise. Bis dahin arbeitet die Pflegekraft als Pflegehilfskraft."], ["Deutsch: B2 geprüft, Fachsprache trainiert", "Zertifiziertes B2 vor dem Interview, danach Module zu Übergabe, Dokumentation und Patientengespräch aus Ihren eigenen Standards."], ["Anerkennung und Visum übernommen", "Antrag bei der zuständigen Behörde, Defizitbescheid, Anpassungslehrgang oder Kenntnisprüfung, Visum über das beschleunigte Fachkräfteverfahren (§ 81a AufenthG)."], ["Kosten und Refinanzierung", "Kostenrahmen Pflegefachkraft: {{fee_range_care_regulated}}. Refinanzierung je nach Bundesland, z. B. über die Pflegesatzverhandlung."]],
  "kw": {"en": "hire nurses from abroad, international nurse recruitment agency, foreign nurses Germany", "de": "Pflegefachkräfte aus dem Ausland, ausländische Pflegekräfte einstellen, Anerkennung Pflegefachkraft, Kenntnisprüfung Pflege, Pflegekräfte B2", "sv": "sjuksköterskor från utlandet, rekrytera sjuksköterskor, legitimation utländsk sjuksköterska"},
  "schema": "Service, Offer, FAQPage, BreadcrumbList", "links": "Healthcare industry, recognition, pricing, guide Kenntnisprüfung, corridors"},

 {"id": "role-template", "tpl": "T05 Role (template)", "phase": 1, "routes": {"en": "/en/roles/{role}/", "de": "/{de-xx}/berufe/{beruf}/", "sv": "/sv-se/yrken/{yrke}/"},
  "title": {"en": "Hire {Role plural} from Abroad: {Key criterion} | BackSkill", "de": "{Beruf Plural} aus dem Ausland: {Kriterium} | BackSkill", "sv": "{Yrke} från utlandet: {kriterium} | BackSkill"},
  "meta": {"en": "{Role plural} with {verified criterion}, {licence/certificate} handled, onboarding before arrival. See timeline and cost for your market."},
  "h1": {"en": "{Role plural} from abroad, {skill proof} and ready for {market}", "de": "{Beruf Plural} aus dem Ausland, {Nachweis} und bereit für {Markt}"},
  "sections": [["Who you meet in the interview", "DossierPreview", "Requirements, experience, language level, test type."], ["How long it takes", "TimelinePlanner", ""], ["{Licence / certificate} recognised locally", "MarketFacts", ""], ["Tested before you meet them", "VerifiedChecks", ""], ["Cost", "CostRange", ""], ["FAQ", "FAQAccordion", ""], ["Get three dossiers", "CTABand", ""]],
  "kw": {"en": "hire {role} from abroad", "de": "{Beruf} aus dem Ausland", "sv": "{yrke} från utlandet"}, "schema": "Service, Offer, FAQPage", "links": "Industry, market compliance, pricing"},

 {"id": "pricing", "tpl": "T07 Pricing", "phase": 1, "routes": {"en": "/en/pricing/", "de": "/de-de/kosten/", "sv": "/sv-se/priser/"},
  "title": {"en": "Cost of Hiring Skilled Workers from Abroad | BackSkill", "de": "Was kostet eine Fachkraft aus dem Ausland? | BackSkill", "sv": "Priser: Vad kostar rekrytering från utlandet? | BackSkill"},
  "meta": {"en": "Fee ranges per role group, what is included, when you pay and the replacement guarantee. Compare with temp staffing in the calculator.", "de": "Kostenrahmen je Berufsgruppe, Leistungsumfang, Zahlung nach Meilensteinen, Ersatzgarantie und Refinanzierung. Mit Rechner zum Vergleich mit Zeitarbeit.", "sv": "Prisintervall per yrkesgrupp, vad som ingår, när du betalar och vår ersättningsgaranti. Jämför med bemanningsföretag i kalkylen."},
  "h1": {"en": "What it costs to hire a skilled worker from abroad", "de": "Was eine Fachkraft aus dem Ausland kostet", "sv": "Vad det kostar att rekrytera från utlandet"},
  "lead": {"en": "Published ranges, paid in milestones, backed by a replacement guarantee. No up-front retainer.", "de": "Veröffentlichte Preisrahmen, Zahlung nach Meilensteinen, mit Ersatzgarantie. Keine Vorauszahlung."},
  "sections": [["Fee ranges by role group", "CostRange (table)", "Regulated care · Care assistants · Hospitality · Logistics · Skilled trades. Each row: fee range in local currency, typical time to start, what is included."], ["What is included", "Checklist", "Sourcing, BackSkill Verified checks, 3 dossiers, recognition, permits and visa, relocation support, BackSkill Onboard, 90-day check-ins."], ["When you pay", "Milestone bar", "{{milestone_split}}: contract signed · visa granted · first working day."], ["Replacement guarantee", "Text", "{{guarantee_months}} months. If a hire leaves for reasons on their side, we replace them at no extra fee."], ["Funding and refinancing by market", "MarketFacts (funding)", "Germany: refinancing of recruitment costs for long-term care facilities via Pflegesatz negotiations (§ 75 SGB XI, rules differ by state). Other markets: public employment-service support where available. Each entry dated, with its source."], ["Compare with temp staffing", "CostCalculator", ""], ["FAQ", "FAQAccordion", "faq-cost, faq-guarantee, faq-temp"]],
  "kw": {"en": "cost of hiring foreign workers, international recruitment fees, recruitment agency fees Europe", "de": "Kosten Fachkraft aus dem Ausland, Kosten Anwerbung Pflegekraft, Vermittlungsgebühr Pflegekraft, Refinanzierung Anwerbekosten", "sv": "kostnad rekrytering från utlandet, rekryteringsarvode"},
  "schema": "WebPage, Offer (priceSpecification ranges), FAQPage", "links": "Calculator, compare-temp, direct hire, Bridge"},

 {"id": "compliance", "tpl": "T08 Hub", "phase": 1, "routes": {"en": "/en/compliance/", "de": "/de-de/recht-anerkennung/", "sv": "/sv-se/regler-legitimation/"},
  "title": {"en": "Recognition, Work Permits & Posting Rules | BackSkill", "de": "Anerkennung, Arbeitserlaubnis & Entsendung | BackSkill", "sv": "Legitimation, arbetstillstånd & utstationering | BackSkill"},
  "meta": {"en": "The rules for hiring skilled workers from abroad in DACH, the Nordics and the Baltics: recognition, permits, visas, EU posting and A1. Dated and sourced."},
  "h1": {"en": "The rules of international hiring, market by market", "de": "Die Regeln für internationale Fachkräfte, Land für Land"},
  "sections": [["Recognition of qualifications", "Card → recognition", ""], ["Work permits and visas", "Card → work permits", ""], ["EU posting and A1", "Card → posting", ""], ["Fair recruitment", "Card → fair", ""], ["Country guides", "Market grid (10 markets)", "One guide per market with authorities, timelines and thresholds."], ["Who keeps this current", "AuthorBox", "Reviewed by {{compliance_lead_name}}, {{credential}}. Last review {{date}}."]],
  "kw": {"en": "hiring foreign workers rules Europe", "de": "Anerkennung ausländischer Berufsabschlüsse, Arbeitserlaubnis Fachkräfte", "sv": "regler anställa utländsk arbetskraft"}, "schema": "CollectionPage", "links": "Sub-pages, market guides"},

 {"id": "compliance-recognition", "tpl": "T08 Topic", "phase": 1, "routes": {"en": "/en/compliance/recognition/", "de": "/de-de/recht-anerkennung/anerkennung/", "sv": "/sv-se/regler-legitimation/legitimation/"},
  "title": {"en": "Recognition of Foreign Qualifications | BackSkill", "de": "Anerkennung ausländischer Abschlüsse: Ablauf & Dauer", "sv": "Legitimation med utländsk utbildning | BackSkill"},
  "meta": {"en": "Which professions need recognition, which authority decides, how long it takes and what employees can do meanwhile. Per market, dated."},
  "h1": {"en": "Recognition of foreign qualifications: how it works in your market", "de": "Anerkennung ausländischer Berufsabschlüsse: so läuft es in Ihrem Land"},
  "sections": [["Which professions need recognition", "FactBox", "Regulated professions (nurses, physiotherapists, some trades) need recognition before working in full. Non-regulated roles need no formal recognition, but recognition can still raise pay and visa options."], ["Who decides in each market", "MarketFacts table", "DE: state authorities. AT: Nostrifikation and the ministry for health professions. CH: SRK for nursing. SE: Socialstyrelsen. NO: Helsedirektoratet. DK: Styrelsen for Patientsikkerhed. FI: Valvira. EE: Terviseamet. Verify every entry before publishing."], ["Working while recognition is in progress", "FactBox", "In Germany a nurse can work as a care assistant during the adaptation period. Rules differ by market."], ["Adaptation course or knowledge test", "Comparison", ""], ["How BackSkill runs the file", "ProcessStepper (short)", ""], ["FAQ", "FAQAccordion", "faq-recognition"]],
  "kw": {"en": "recognition of foreign qualifications Germany, nurse licence Sweden foreign", "de": "Anerkennung ausländischer Berufsabschlüsse, Anerkennung Pflegefachkraft Dauer, Defizitbescheid, Anpassungslehrgang, Kenntnisprüfung", "sv": "legitimation utländsk utbildning, Socialstyrelsen legitimation sjuksköterska"}, "schema": "Article, FAQPage, Person (reviewer)", "links": "Role pages, guides"},

 {"id": "compliance-permits", "tpl": "T08 Topic", "phase": 1, "routes": {"en": "/en/compliance/work-permits-visas/", "de": "/de-de/recht-anerkennung/arbeitserlaubnis-visum/"},
  "title": {"en": "Work Permits & Visas for Skilled Workers | BackSkill", "de": "Arbeitserlaubnis & Visum für Fachkräfte | BackSkill"},
  "meta": {"en": "Permit types, salary thresholds and processing times for skilled workers in DACH, the Nordics and the Baltics, with official sources."},
  "h1": {"en": "Work permits and visas for skilled workers", "de": "Arbeitserlaubnis und Visum für Fachkräfte"},
  "sections": [["Permit routes per market", "MarketFacts table", "DE: skilled-worker visa, EU Blue Card, accelerated procedure. AT: Rot-Weiß-Rot-Karte. CH: EU/EFTA free movement, tight third-country quotas. SE: work permit with salary threshold. NO: skilled-worker permit. DK: positive list and pay limit schemes. FI: residence permit for work. EE, LV, LT: national registration and quota schemes."], ["Processing times", "MarketFacts", "Dated values from official sources and our own cases."], ["Family members", "FactBox", ""], ["FAQ", "FAQAccordion", ""]],
  "kw": {"en": "work permit skilled workers Europe, EU Blue Card", "de": "Arbeitserlaubnis Fachkräfte, Visum Fachkräfte, beschleunigtes Fachkräfteverfahren, Blaue Karte EU"}, "schema": "Article, FAQPage", "links": "Market guides"},

 {"id": "compliance-posting", "tpl": "T08 Topic", "phase": 1, "routes": {"en": "/en/compliance/eu-posting-a1/", "de": "/de-de/recht-anerkennung/entsendung-a1/"},
  "title": {"en": "EU Posting of Workers & A1 Certificate Explained | BackSkill", "de": "EU-Entsendung & A1-Bescheinigung erklärt | BackSkill"},
  "meta": {"en": "When posting applies, what the A1 certificate covers, which notice to file in each country, and which local pay rules apply."},
  "h1": {"en": "EU posting and the A1 certificate, explained", "de": "EU-Entsendung und A1-Bescheinigung, verständlich erklärt"},
  "sections": [["What posting is and is not", "FactBox", ""], ["The A1 certificate", "FactBox", ""], ["Posting notices by country", "MarketFacts table", "DE Zoll Meldeportal-Mindestlohn · AT ZKO · CH online notification · SE Arbetsmiljöverket · NO tax and HMS rules · DK RUT · FI occupational safety authority · EE, LV, LT labour inspectorates. Verify before publishing."], ["How Bridge uses posting", "Link card", ""]],
  "kw": {"en": "A1 certificate posting, posted workers directive", "de": "A1-Bescheinigung, Entsendung Meldepflicht, Arbeitnehmerentsendung", "sv": "utstationering anmälan Arbetsmiljöverket, A1-intyg"}, "schema": "Article, FAQPage", "links": "Bridge"},

 {"id": "fair-recruitment", "tpl": "T15 Trust", "phase": 1, "routes": {"en": "/en/compliance/fair-recruitment/", "de": "/de-de/recht-anerkennung/faire-anwerbung/"},
  "title": {"en": "Fair Recruitment Policy: Employer Pays, Always | BackSkill", "de": "Faire Anwerbung: Arbeitgeber zahlt, immer | BackSkill"},
  "meta": {"en": "No fees for candidates, written contracts in their language, ethical source countries and a public complaints procedure."},
  "h1": {"en": "Fair recruitment: the employer pays, always", "de": "Faire Anwerbung: Der Arbeitgeber zahlt, immer"},
  "sections": [["Our principles", "List", "Employer pays · Written contracts in the candidate’s language before departure · No retention of documents · Source countries checked against the WHO health-workforce safeguards list."], ["Standards we follow", "Badge row", "Only standards and seals actually held."], ["Complaints procedure", "Form + contact", "Open to candidates, employees and third parties, available in English and source languages."]],
  "kw": {"en": "ethical international recruitment, employer pays principle", "de": "faire Anwerbung Pflege, Gütesiegel faire Anwerbung, Employer Pays", "sv": "etisk rekrytering"}, "schema": "WebPage", "links": "About, candidates"},

 {"id": "market-guide", "tpl": "T09 Market guide", "phase": 1, "routes": {"en": "/en/markets/{country}/  (e.g. /en/markets/sweden/)", "de": "/de-de/recht-anerkennung/laender/{land}/"},
  "title": {"en": "Hiring Skilled Workers in {Country}: Permits & Rules | BackSkill", "de": "Fachkräfte in {Land} einstellen: Regeln & Fristen | BackSkill"},
  "meta": {"en": "Work permits, recognition, salary thresholds, processing times and posting rules for hiring skilled workers in {Country}. Updated {{month_year}}."},
  "h1": {"en": "Hiring skilled workers from abroad in {Country}", "de": "Fachkräfte aus dem Ausland in {Land} einstellen"},
  "sections": [["The short answer", "FactBox", "40–60 words: main permit route, typical total time, the key threshold."], ["Work permit routes", "MarketFacts", ""], ["Recognition for regulated roles", "MarketFacts", ""], ["EU posting in {Country}", "MarketFacts", ""], ["Roles in demand", "RoleGrid", ""], ["Hire in {Country} with BackSkill", "CTABand", "Links to the local-language locale home."]],
  "kw": {"en": "hire foreign workers {country}, work permit {country} employer", "de": "Fachkräfte {Land} einstellen"}, "schema": "Article, FAQPage, Person", "links": "Locale home for that market, compliance pages"},

 {"id": "compare-temp", "tpl": "T10 Comparison", "phase": 1, "routes": {"en": "/en/compare/backskill-vs-temp-agency/", "de": "/de-de/vergleich/backskill-vs-zeitarbeit/", "sv": "/sv-se/jamfor/backskill-vs-bemanningsforetag/"},
  "title": {"en": "International Hiring vs Temp Agency: Cost | BackSkill", "de": "Fachkräfte aus dem Ausland oder Zeitarbeit? | BackSkill", "sv": "Rekrytera från utlandet vs bemanningsföretag | BackSkill"},
  "meta": {"en": "Compare the cost over 24 months, retention, control and compliance burden of temp staffing versus permanent international hires. With calculator."},
  "h1": {"en": "Stop renting gaps: international hiring vs temp staffing", "de": "Keine Lückenfüller: internationale Fachkräfte vs. Zeitarbeit", "sv": "Sluta hyra nödlösningar: rekrytering vs bemanning"},
  "sections": [["The short answer", "FactBox", ""], ["Cost over 24 months", "CostCalculator + AgencyCompare", "Assumptions visible: hourly temp rate, fill rate, onboarding time, retention."], ["Retention and team knowledge", "Text", ""], ["When temp staffing is still right", "Text", "Short peaks under 3 months. Being honest here builds trust and earns citations."], ["Your numbers", "CTABand", ""]],
  "kw": {"en": "temp agency vs permanent hire cost, alternative to temp agency", "de": "Alternative zur Zeitarbeit, Zeitarbeit Kosten Pflege, Leiharbeit vs Festanstellung", "sv": "alternativ till bemanningsföretag, bemanning kostnad vård"}, "schema": "Article, FAQPage", "links": "Pricing, calculator, direct hire"},

 {"id": "tools-calculator", "tpl": "T11 Tool", "phase": 1, "routes": {"en": "/en/tools/cost-calculator/", "de": "/de-de/rechner/kostenrechner/", "sv": "/sv-se/verktyg/kostnadskalkyl/"},
  "title": {"en": "Cost Calculator: Permanent Hire vs Temp Staff | BackSkill", "de": "Kostenrechner: Fachkraft aus dem Ausland vs. Zeitarbeit", "sv": "Kostnadskalkyl: rekrytering vs bemanning | BackSkill"},
  "meta": {"en": "Enter your temp rate and headcount and see the 24-month cost and break-even month of permanent international hires. Free, no sign-up."},
  "h1": {"en": "What would permanent international hires save you?", "de": "Was sparen Sie mit festangestellten Fachkräften aus dem Ausland?"},
  "sections": [["Calculator", "CostCalculator", "The result shows at once; no email required."], ["How we calculate", "Text", "All assumptions listed and editable."], ["Talk it through", "CTABand", ""]],
  "kw": {"en": "recruitment cost calculator", "de": "Kostenrechner Personalvermittlung, Zeitarbeit Kosten Rechner", "sv": "kostnadskalkyl rekrytering"}, "schema": "WebApplication", "links": "Pricing, compare-temp"},

 {"id": "guide-template", "tpl": "T12 Guide", "phase": 1, "routes": {"en": "/en/resources/guides/{slug}/", "de": "/de-de/wissen/ratgeber/{slug}/"},
  "title": {"en": "{Question or topic} ({year}) | BackSkill", "de": "{Frage oder Thema} ({Jahr}) | BackSkill"},
  "meta": {"en": "Answer the question in one sentence with a number, then name what the guide covers: steps, costs, timelines and official sources."},
  "h1": {"en": "{Question exactly as the buyer asks it}", "de": "{Frage, wie der Einkäufer sie stellt}"},
  "sections": [["{Question H2 1}", "FactBox", "40–60 word answer with a number and its source, then detail."], ["{Question H2 2…n}", "Text + tables", ""], ["Frequently asked", "FAQAccordion", ""], ["Next step", "CTABand + RelatedLinks", ""]],
  "kw": {"en": "One primary question keyword per guide", "de": "Ein Haupt-Keyword (Frage) pro Ratgeber"}, "schema": "Article, FAQPage, Person (author)", "links": "Role, compliance, tools"},

 {"id": "glossary-template", "tpl": "T13 Glossary", "phase": 1, "routes": {"en": "/en/resources/glossary/{term}/", "de": "/de-de/wissen/lexikon/{begriff}/"},
  "title": {"en": "{Term}: Meaning for Employers | BackSkill", "de": "{Begriff}: Bedeutung für Arbeitgeber | BackSkill"},
  "meta": {"en": "{Term} explained in plain language: what it is, who issues it, what it means for hiring."},
  "h1": {"en": "{Term}", "de": "{Begriff}"},
  "sections": [["What {term} means", "FactBox", ""], ["What it means for your hire", "Text", ""], ["Related terms", "RelatedLinks", ""]],
  "kw": {"en": "{term} meaning", "de": "{Begriff} Bedeutung"}, "schema": "DefinedTerm, DefinedTermSet", "links": "Guides, compliance"},

 {"id": "case-template", "tpl": "T14 Case study", "phase": 2, "routes": {"en": "/en/resources/case-studies/{client}/", "de": "/de-de/wissen/referenzen/{kunde}/"},
  "title": {"en": "{Client}: {N} {roles} hired in {months} months | BackSkill", "de": "{Kunde}: {N} {Berufe} in {Monate} Monaten | BackSkill"},
  "meta": {"en": "How {client} in {city} filled {N} {roles} with BackSkill: timeline, onboarding and retention after 12 months."},
  "h1": {"en": "How {client} built a permanent {team} with BackSkill", "de": "Wie {Kunde} ein festes {Team} mit BackSkill aufgebaut hat"},
  "sections": [["The situation", "Text", ""], ["What we did", "ProcessStepper (case)", ""], ["Results", "ProofStrip", "Real numbers only, approved by the client."], ["In their words", "Quote", ""]],
  "kw": {"en": "{industry} international recruitment case study", "de": "Referenz {Branche} Fachkräfte Ausland"}, "schema": "Article", "links": "Industry, role"},

 {"id": "corridor-template", "tpl": "T06 Corridor", "phase": 2, "routes": {"en": "/en/how-it-works/talent-corridors/{country}/", "de": "/de-de/so-funktionierts/herkunftslaender/{land}/"},
  "title": {"en": "Skilled Workers from {Country}: Roles & Timeline | BackSkill", "de": "Fachkräfte aus {Land}: Berufe & Ablauf | BackSkill"},
  "meta": {"en": "Which roles we recruit in {Country}, how language training works, typical time to start and our ethics checks."},
  "h1": {"en": "Skilled workers from {Country}", "de": "Fachkräfte aus {Land}"},
  "sections": [["Roles we recruit in {Country}", "RoleGrid", ""], ["Language training partner", "Text", ""], ["Typical timeline to your market", "TimelinePlanner", ""], ["Ethics and fairness", "FactBox", "WHO safeguards check and employer-pays rule."]],
  "kw": {"en": "{role} from {country}", "de": "{Beruf} aus {Land}"}, "schema": "Service", "links": "Role pages"},

 {"id": "about", "tpl": "T15 Company", "phase": 1, "routes": {"en": "/en/about/", "de": "/de-de/ueber-uns/", "sv": "/sv-se/om-oss/"},
  "title": {"en": "About BackSkill: International Recruitment for Europe", "de": "Über BackSkill: Internationale Personalvermittlung", "sv": "Om BackSkill: internationell rekrytering"},
  "meta": {"en": "Who we are, where we work and why we built BackSkill: verified skilled workers and permanent teams for employers from the Alps to the Baltic."},
  "h1": {"en": "We build permanent teams, not temporary fixes", "de": "Wir bauen feste Teams, keine Notlösungen"},
  "sections": [["Why BackSkill exists", "Text", ""], ["One partner from the Alps to the Baltic", "Market map", "10 employer markets and our talent corridors."], ["People behind it", "Team (leaders + credentialed experts only)", ""], ["How we use technology", "Text", "Automation handles documents, scheduling and 24/7 answers. People make every hiring decision."]],
  "kw": {"en": "international recruitment agency Europe", "de": "internationale Personalvermittlung", "sv": "internationellt rekryteringsföretag"}, "schema": "AboutPage, Organization", "links": "Fair recruitment, careers, contact"},

 {"id": "book", "tpl": "T15 Conversion", "phase": 1, "routes": {"en": "/en/book-a-call/", "de": "/de-de/gespraech-buchen/", "sv": "/sv-se/boka-samtal/"},
  "title": {"en": "Book a Call: Tell Us the Role | BackSkill", "de": "Gespräch buchen: Erzählen Sie uns von der Stelle | BackSkill", "sv": "Boka samtal: berätta om rollen | BackSkill"},
  "meta": {"en": "20 minutes to scope your role, timeline and cost with a BackSkill consultant. Pick a slot, or ask our assistant now, day or night."},
  "h1": {"en": "Tell us the role. We’ll come back with a plan.", "de": "Erzählen Sie uns von der Stelle. Wir melden uns mit einem Plan."},
  "sections": [["Book a 20-minute call", "LeadForm + calendar", ""], ["What happens next", "3-step list", "Call → written plan with timeline and cost → 3 dossiers after go."], ["Prefer to talk now?", "Concierge + phone", "{{phone_display}} · answered 24/7"]],
  "kw": {"en": "", "de": ""}, "schema": "ContactPage", "links": "Pricing, how it works"},

 {"id": "candidates", "tpl": "T15 Candidate", "phase": 1, "routes": {"en": "/en/work-in-europe/  (+ source-language versions later)", "de": "— (English and source languages only)"},
  "title": {"en": "Jobs in Europe for Nurses, Chefs, Drivers & Trades"},
  "meta": {"en": "Legal jobs in Germany, Austria, Switzerland, the Nordics and the Baltics. No fees, ever. Language training and visa support included."},
  "h1": {"en": "Work in Europe with an employer who backs you"},
  "sections": [["You never pay a fee", "FactBox", ""], ["Open roles", "Job list (JobPosting)", ""], ["How it works for you", "ProcessStepper (candidate)", ""], ["Apply", "Short form / WhatsApp", ""]],
  "kw": {"en": "work in Germany as a nurse, jobs in Europe for foreigners, work in Sweden"}, "schema": "WebPage, JobPosting (job pages)", "links": "Fair recruitment"},

 {"id": "legal", "tpl": "T15 Legal", "phase": 1, "routes": {"en": "/en/imprint/ · /en/privacy/ · /en/cookies/ · /en/ai-transparency/ · /en/complaints/ · /en/terms/", "de": "/de-de/impressum/ · /datenschutz/ · /cookies/ · /ki-transparenz/ · /beschwerde/ · /agb/"},
  "title": {"en": "{Page} | BackSkill"}, "meta": {"en": "—"}, "h1": {"en": "{Page}"},
  "sections": [["AI transparency (new, required)", "Text", "Which automated systems we use (assistant, document processing, onboarding courses), what they do, that every candidate-selection decision is made by people, and how to reach a person."]],
  "kw": {"en": ""}, "schema": "WebPage", "links": "Footer"},
]

ROLES_TABLE = [
    # id, industry, en H1, de slug/title, sv title, primary KW de, phase
    ["registered-nurses", "Healthcare", "Registered nurses", "pflegefachkraefte · Pflegefachkräfte aus dem Ausland", "sjukskoterskor · Sjuksköterskor från utlandet", "Pflegefachkräfte aus dem Ausland", 1],
    ["care-assistants", "Healthcare", "Care assistants", "pflegehilfskraefte · Pflegehilfskräfte aus dem Ausland", "underskoterskor · Undersköterskor från utlandet", "Pflegehelfer aus dem Ausland", 1],
    ["chefs", "Hospitality", "Chefs & cooks", "koeche · Köche aus dem Ausland", "kockar · Kockar från utlandet", "Köche aus dem Ausland", 1],
    ["kitchen-staff", "Hospitality", "Kitchen assistants", "kuechenhilfen · Küchenhilfen aus dem Ausland", "kokspersonal · Kökspersonal från utlandet", "Küchenpersonal Ausland", 2],
    ["truck-drivers", "Logistics", "Truck drivers (CE)", "berufskraftfahrer · Berufskraftfahrer aus dem Ausland", "lastbilschauffor · Lastbilschaufförer från utlandet", "LKW-Fahrer aus dem Ausland", 1],
    ["bus-drivers", "Logistics", "Bus drivers (D)", "busfahrer · Busfahrer aus dem Ausland", "busschauffor · Busschaufförer från utlandet", "Busfahrer aus dem Ausland", 2],
    ["warehouse-operatives", "Logistics", "Warehouse & forklift operatives", "lagerlogistik · Lagerfachkräfte aus dem Ausland", "lagerpersonal · Lagerpersonal från utlandet", "Lagerarbeiter Ausland", 2],
    ["electricians", "Skilled trades", "Electricians", "elektriker · Elektriker aus dem Ausland", "elektriker · Elektriker från utlandet", "Elektriker aus dem Ausland", 1],
    ["welders", "Skilled trades", "Welders", "schweisser · Schweißer aus dem Ausland", "svetsare · Svetsare från utlandet", "Schweißer aus dem Ausland", 1],
    ["cnc-mechatronics", "Skilled trades", "CNC & mechatronics technicians", "mechatroniker · Mechatroniker aus dem Ausland", "cnc-operatorer · CNC-operatörer från utlandet", "Mechatroniker aus dem Ausland", 2],
]

GUIDES = [
    # slug en, DE title (primary DE market), EN title, persona, phase
    ["cost-of-hiring-a-nurse-from-abroad", "Was kostet eine Pflegekraft aus dem Ausland? Kosten & Refinanzierung", "What does it cost to hire a nurse from abroad?", "P1 P6", 1],
    ["kenntnispruefung-vs-anpassungslehrgang", "Kenntnisprüfung oder Anpassungslehrgang: Was passt?", "Knowledge test or adaptation course: which fits?", "P1", 1],
    ["accelerated-skilled-worker-procedure", "Beschleunigtes Fachkräfteverfahren (§ 81a AufenthG): Ablauf & Kosten", "Germany’s accelerated skilled-worker procedure explained", "P1 P5", 1],
    ["defizitbescheid", "Defizitbescheid erhalten: Was jetzt?", "Received a deficit notice? What happens next", "P1", 1],
    ["temp-agency-vs-permanent", "Zeitarbeit oder Festanstellung aus dem Ausland? Kostenvergleich", "Temp agency or permanent international hire? Cost compared", "P6 P4", 1],
    ["triple-win-vs-private-agency", "Triple Win oder private Agentur?", "Triple Win or a private agency?", "P1", 1],
    ["first-90-days-international-hire", "Die ersten 90 Tage: Onboarding internationaler Fachkräfte", "The first 90 days with an international hire", "P1 P2 P4", 1],
    ["foreign-driving-licence-conversion", "Führerschein aus dem Ausland umschreiben: LKW-Fahrer", "Converting a foreign truck licence in Europe", "P3", 1],
    ["sweden-work-permit-salary-threshold", "Arbeitstillstånd i Sverige: lönekrav och handläggningstid (SV)", "Sweden work permit: salary threshold and processing time", "P5", 1],
    ["socialstyrelsen-legitimation-nurse", "Legitimation för sjuksköterskor med utländsk utbildning (SV)", "Nurse licence in Sweden with a foreign degree", "P1", 1],
    ["eu-posting-a1-guide", "Entsendung mit A1: Was Arbeitgeber wissen müssen", "Posting workers with an A1: what employers must know", "P2 P4", 1],
    ["welding-certificates-iso-9606", "Ausländische Schweißzertifikate: ISO 9606 & Anerkennung", "Foreign welding certificates: ISO 9606 and recognition", "P4", 2],
]

GLOSSARY = ["Anerkennung", "Defizitbescheid", "Kenntnisprüfung", "Anpassungslehrgang", "Berufserlaubnis", "Vorabzustimmung", "§ 81a AufenthG", "Blaue Karte EU", "Rot-Weiß-Rot-Karte", "A1-Bescheinigung", "Entsendung", "GER / CEFR", "Code 95", "ISO 9606", "Legitimation (SE)", "Undersköterska", "Employer pays", "BackSkill Verified"]

# ---------------------------------------------------------------- launch matrix: template x locale -> phase (0 = not planned)
LAUNCH = {
    "cols": ["en", "de-DE", "de-AT", "de-CH", "sv-SE", "nb-NO", "da-DK", "fi-FI", "et-EE", "lv-LV", "lt-LT"],
    "rows": [
        ["Home", [1, 1, 1, 1, 1, 2, 2, 2, 3, 3, 3]],
        ["How it works + models + Verified + Onboard", [1, 1, 1, 1, 1, 2, 2, 2, 3, 3, 3]],
        ["Industry hubs (4)", [1, 1, 1, 1, 1, 2, 2, 2, 3, 3, 3]],
        ["Role pages (6 → 10)", [1, 1, 1, 1, 1, 2, 2, 2, 3, 3, 3]],
        ["Pricing + calculator", [1, 1, 1, 1, 1, 2, 2, 2, 3, 3, 3]],
        ["Compliance hub + 4 topics", [1, 1, 1, 1, 1, 2, 2, 2, 3, 3, 3]],
        ["Market guides (EN, 10)", [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
        ["Compare vs temp agency", [1, 1, 1, 1, 1, 2, 2, 2, 3, 3, 3]],
        ["Guides (12 → 40)", [1, 1, 2, 2, 1, 2, 2, 2, 3, 3, 3]],
        ["Glossary (18)", [2, 1, 2, 2, 2, 3, 3, 3, 3, 3, 3]],
        ["Case studies", [2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3]],
        ["Talent corridors", [2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3]],
        ["About, fair recruitment, book, legal", [1, 1, 1, 1, 1, 2, 2, 2, 3, 3, 3]],
        ["Work in Europe (candidates)", [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
    ],
}

# home page title / H1 in every locale (native review required for nb, da, fi, et, lv, lt)
HOME_I18N = [
    ["en", "Hire Verified Skilled Workers from Abroad | BackSkill", "Skilled workers from abroad who back your operation", "skilled workers from abroad"],
    ["de-DE", "Fachkräfte aus dem Ausland, geprüft & fest | BackSkill", "Fachkräfte aus dem Ausland, die Ihren Betrieb tragen", "Fachkräfte aus dem Ausland"],
    ["de-AT", "Fachkräfte aus dem Ausland für Österreich | BackSkill", "Fachkräfte aus dem Ausland, die Ihren Betrieb tragen", "Fachkräfte aus dem Ausland Österreich, Rot-Weiß-Rot-Karte"],
    ["de-CH", "Fachkräfte aus der EU für Schweizer Betriebe | BackSkill", "Fachkräfte, die Ihren Betrieb tragen", "Fachkräfte aus der EU, Personalvermittlung Schweiz"],
    ["sv-SE", "Rekrytera yrkesfolk från utlandet, verifierat | BackSkill", "Yrkesfolk från utlandet som säkrar din drift", "rekrytera från utlandet"],
    ["nb-NO", "Rekrutter faglærte fra utlandet, verifisert | BackSkill", "Faglærte fra utlandet som sikrer driften din", "rekruttere fra utlandet"],
    ["da-DK", "Rekruttér faglærte fra udlandet, verificeret | BackSkill", "Faglærte fra udlandet, der bærer din drift", "rekruttering fra udlandet"],
    ["fi-FI", "Varmennettuja ammattilaisia ulkomailta | BackSkill", "Ammattilaiset ulkomailta, jotka kantavat toimintaasi", "rekrytointi ulkomailta"],
    ["et-EE", "Kontrollitud oskustöötajad välismaalt | BackSkill", "Oskustöötajad välismaalt, kes hoiavad sinu ettevõtet töös", "välistööjõud"],
    ["lv-LV", "Pārbaudīti speciālisti no ārzemēm | BackSkill", "Speciālisti no ārzemēm, kas notur jūsu uzņēmumu", "darbaspēks no ārzemēm"],
    ["lt-LT", "Patikrinti specialistai iš užsienio | BackSkill", "Specialistai iš užsienio, kurie palaiko jūsų veiklą", "darbuotojai iš užsienio"],
]

TECH = {
    "stack": "TanStack Start (React 19, SSR, Vite) as today, Astryx (@astryxdesign/core + a theme package, pre-built CSS) for UI primitives, and a headless CMS with field-level localization (Sanity, Storyblok or Payload). Every page must render full HTML on the server: no client-only content.",
    "routing": [
        "/ → 301 to /en/. Never auto-redirect by IP or Accept-Language; show a MarketSwitcher suggestion banner instead.",
        "Locale prefix is always lowercase language-country (/de-at/), except /en/.",
        "Slugs are localized per language from the SLUGS dictionary; de-DE, de-AT and de-CH share German slugs.",
        "Trailing slash on every URL; one canonical per page (self-referencing).",
        "Unpublished locale pages return 404 and are excluded from hreflang. Never fall back to English content under a local URL.",
    ],
    "hreflang": "Emit <link rel=alternate hreflang> in <head> for every published equivalent, plus x-default → /en/ equivalent. de-DE, de-AT and de-CH are separate entries even when copy is identical: each carries market-specific facts (currency, authorities, legal entity).",
    "sitemaps": "/sitemap.xml index → /sitemaps/{locale}.xml with lastmod from the CMS publish date and xhtml:link alternates. Regenerate on publish.",
    "robots": "Allow all crawlers including GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot and Google-Extended. Disallow /api/, form thank-you pages and the internal search.",
    "llms": "/llms.txt (EN) summarising who BackSkill serves, models, markets, the Verified standard, fee ranges, guarantee and key pages; /llms-full.txt with all published FactBoxes and FAQ answers. Regenerate on publish.",
    "schema": "Organization/EmploymentAgency (site-wide, with legal entity, address, sameAs) · WebSite · BreadcrumbList · Service + Offer (role, model, pricing pages) · FAQPage · Article + Person (guides) · DefinedTerm (glossary) · WebApplication (tools) · JobPosting (candidate jobs).",
    "redirects": "301 the old SaaS URLs: / (training product) → /en/, and any /pricing, /about, /how-it-works or campaign paths → the new equivalents. If the training SaaS lives on, move it to a subdomain (e.g. learn.backskill.com) so the two products don’t compete for the same queries.",
    "analytics": "Keep GA4 (G-E5CSZ1G9Z3), and add server-side events: lead_form_step, lead_submit, call_booked, calculator_result, concierge_started, concierge_booked. Pass locale and market as dimensions. Set up Search Console and Bing Webmaster Tools per locale folder.",
    "performance": "LCP < 2.0 s on 4G, CLS < 0.05, no layout shift from the concierge widget (lazy-load it after interaction or 5 s). Images as AVIF/WebP with localized alt text.",
    "a11y": "WCAG 2.2 AA: lang attribute per locale, focus states, 44px targets, form labels, and reduced-motion support.",
    "formats": "Number, currency and date formats per locale (1.234,56 € in DE; 1 234,56 kr in SE; CHF 1’234.50 in CH). Prices stored per market, never converted on the fly.",
}

CMS_MODEL = [
    ["Page", "template, market, locale, slug, seo {title, description, ogImage}, h1, lead, sections[] (component + props), faqRefs[], factRefs[], related[], noindex, publishedAt, reviewedBy, reviewedAt"],
    ["Role", "id, industry, names per locale, requirements, language level, test type, licence notes per market, fee group, corridors[]"],
    ["Industry", "id, names per locale, roles[], facility types[]"],
    ["Market", "code, locales[], currency, legal entity, authorities {recognition, permits, posting}, thresholds, funding notes"],
    ["Fact", "key, market, value, unit, source URL, asOf date, owner. Rendered by FactBox, MarketFacts and CostRange"],
    ["FAQ", "id, question per locale, answer per locale, tags (page ids), markets"],
    ["Corridor", "country, roles[], language partner, ethics check date, active (bool)"],
    ["CaseStudy", "client, market, roles, headcount, timeToStart, retention12m, quote, approval doc"],
    ["Person", "name, role, credential, photo, sameAs, languages"],
    ["NavMenu / Footer", "per locale, built from the NAV and FOOTER structures"],
]

ACCEPTANCE = [
    "Every published page has a unique title ≤ 60 characters, a meta description of 120–155 characters, exactly one H1, and H2s as specified.",
    "No {{token}} remains in any published page (build fails if one is found).",
    "hreflang reciprocity validated for all published locales; x-default present.",
    "Each template validated in the Rich Results Test and Schema.org validator.",
    "FAQ answers on the page and in the concierge come from the same FAQ records.",
    "Lighthouse ≥ 95 for SEO and accessibility on home, role and pricing pages, mobile.",
    "Lead form works without JavaScript errors in the last two versions of Safari, Chrome and Firefox, and stores UTM and page context in the CRM.",
    "The concierge discloses that it is automated in its first message, in the page language.",
    "Native-speaker sign-off recorded for every locale before it goes live.",
]


# ---------------------------------------------------------------- UI system: Astryx on TanStack Start
ASTRYX = {
    "verdict": "Yes. Astryx runs on TanStack Start. It needs React ≥ 19 (TanStack Start ships React 19), ships pre-built CSS with no build plugin, and its components render on the server. Verified on 3 Dec 2026 with @astryxdesign/core 0.7.17 + react-dom 19.3.1: Button, Card, Heading, Stepper, Collapsible, Breadcrumbs, TopNav, TabList and Table rendered with renderToString and renderToReadableStream (the streaming API TanStack Start uses) without errors. TanStack Start is not in Astryx’s documented framework list (Next.js, Vite, CDN), so run one hydration check in the real app.",
    "setup": [
        "npm install @astryxdesign/core @astryxdesign/theme-neutral @stylexjs/stylex",
        "npm install -D @astryxdesign/cli && npx @astryxdesign/cli init   # writes the Astryx guide into AGENTS.md / CLAUDE.md for coding agents",
        "In src/routes/__root.tsx import, in this order: @astryxdesign/theme-neutral/fonts.css → @astryxdesign/core/reset.css → @astryxdesign/core/astryx.css → @astryxdesign/theme-neutral/theme.css → app.css (BackSkill overrides last)",
        "Wrap the root route in <InternationalizationProvider locale={locale} messages={catalogs}> → <Theme theme={backskillTheme}> → <LinkProvider component={RouterLink}>, where RouterLink forwards props to TanStack Router’s <Link to=…>",
        "Set <html lang={locale} data-astryx-theme=\"backskill\"> in the root document so the theme CSS applies before hydration",
        "Pin exact versions (0.x beta). Upgrade on purpose with `npx @astryxdesign/cli upgrade --apply` (codemods) and test before release",
    ],
    "theme": "Start from theme-neutral and create backskillTheme with defineTheme(): brand colour tokens, radius, type scale (display + text font) and component overrides for Button, Card and Heading. Keep marketing-only styles (hero bands, full-bleed sections) in app CSS that reads Astryx CSS variables (e.g. --color-background-surface, --spacing-4), so brand and components stay in one token system.",
    "i18n": [
        ["en", "bundled", "default"],
        ["de-DE · de-AT · de-CH", "locales/de-DE", "all three resolve to the German catalog; add de-CH overrides only where Swiss usage differs"],
        ["sv-SE", "locales/sv-SE", ""],
        ["da-DK", "locales/da-DK", ""],
        ["fi-FI", "locales/fi-FI", ""],
        ["nb-NO", "locales/no-NO", "pass it as messages={{'nb-NO': noNO}}"],
        ["et-EE · lv-LV · lt-LT", "not shipped", "provide your own catalog (about 1,100 component strings: aria labels, pagination, date input) via messages, or fall back to en until translated"],
    ],
    "fit": "Astryx is built for app UIs (dashboards, forms, settings). For a marketing site use its primitives for structure, forms, navigation, accessibility and overlays, and build the visual marketing sections (hero, bands, dossier visual) as BackSkill components on top of the Astryx tokens. Astryx’s Chat, FormLayout, Stepper and Table components suit the concierge, lead form, calculator and employer status page well.",
    "risks": [
        "Beta, versions 0.x: breaking changes are likely. Mitigate with pinned versions, codemods and visual regression tests.",
        "TanStack Start is not officially documented. Mitigate with a day-one spike: SSR + hydration on home, a role page and the lead form.",
        "Charts packages are canary only. Draw the timeline planner and calculator charts with custom SVG.",
        "No Estonian, Latvian or Lithuanian catalogs. Budget translation of component strings for phase 3.",
    ],
}

COMPONENT_MAP = [
    ["SiteHeader", "TopNav, NavMenu, DropdownMenu, MobileNav, Drawer, Button"],
    ["MarketSwitcher", "Selector or DropdownMenu, Banner (suggestion bar)"],
    ["Breadcrumbs", "Breadcrumbs"],
    ["Hero", "Section, Heading, Text, Button, HStack (custom layout + BackSkill CSS)"],
    ["ProofStrip", "Grid, Text, Citation"],
    ["DossierPreview", "Card, Avatar, Badge, MetadataList, StatusDot, Token"],
    ["VerifiedChecks", "List, Icon, InfoTip"],
    ["ProcessStepper", "Stepper"],
    ["ModelCompare / AgencyCompare", "Table (desktop), Card stack (mobile)"],
    ["IndustryTiles / RoleGrid", "ClickableCard, Grid, Badge"],
    ["MarketFacts / FactBox", "Card, MetadataList, Citation, Timestamp"],
    ["CostRange", "Table, Card, Badge"],
    ["CostCalculator", "FormLayout, Field, NumberInput, Selector, SegmentedControl, Slider, Card (result) + custom SVG"],
    ["TimelinePlanner", "Stepper or custom SVG Gantt (charts are canary)"],
    ["OnboardShowcase", "Carousel or SnapPaging, Card, ProgressBar"],
    ["CaseStudyCard", "Card, Blockquote, MetadataList"],
    ["FAQAccordion", "Collapsible (one per question, inside a List)"],
    ["Facility-type tabs", "TabList"],
    ["RelatedLinks", "List, Link"],
    ["AuthorBox", "Avatar, Text, Link"],
    ["CTABand", "Section, Heading, Button"],
    ["LeadForm", "FormLayout, Field, TextInput, Selector, DateInput, RadioList, CheckboxInput, Stepper/ProgressBar, Toast"],
    ["Concierge", "Chat, Drawer (desktop) / BottomSheet (mobile), IconButton"],
    ["StatusPreview", "Stepper, StatusDot, Timestamp, ProgressBar"],
    ["CorridorCard", "Card, Badge"],
    ["SiteFooter", "Grid, List, Link, Divider, TextInput (newsletter)"],
]
