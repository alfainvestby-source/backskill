import type { Page } from '../types'

const bookEn = { label: 'Book a call', to: 'book' }
const bookDe = { label: 'Gespräch buchen', to: 'book' }
const bookSv = { label: 'Boka samtal', to: 'book' }

export const commercialPages: Page[] = [
  {
    id: 'roles', template: 'T05 Hub', parent: 'home', schema: 'collection',
    content: {
      en: { path: 'roles', crumb: 'Roles', title: 'Roles We Recruit from Abroad | BackSkill',
        description: 'Registered nurses, care assistants, chefs, CE truck drivers, electricians and welders: requirements, checks and timelines for each role we recruit.',
        blocks: [
          { type: 'hero', h1: 'Roles we recruit, and how we test each one', lead: 'Every role has its own requirements, practical test and paperwork. Pick yours.' },
          { type: 'cards', h2: 'All roles', items: [
            { title: 'Registered nurses', text: 'B2 tested, clinical scenario, recognition handled.', to: 'role-nurses' },
            { title: 'Care assistants', text: 'Practical care assessment, local rules checked.', to: 'role-care-assistants' },
            { title: 'Chefs & cooks', text: 'Recorded cooking test.', to: 'role-chefs' },
            { title: 'Truck drivers (CE)', text: 'Driving assessment, licence conversion, Code 95.', to: 'role-truck-drivers' },
            { title: 'Electricians', text: 'Trade test, local authorisation planned.', to: 'role-electricians' },
            { title: 'Welders', text: 'Welding test, ISO 9606 certificates.', to: 'role-welders' },
          ] },
          { type: 'cta', h2: 'Looking for another role?', body: 'We also recruit kitchen assistants, bus drivers, warehouse operatives and CNC technicians on request.', primary: bookEn },
        ] },
    },
  },
  {
    id: 'pricing', template: 'T07 Pricing', parent: 'home', schema: 'service',
    content: {
      en: { path: 'pricing', crumb: 'Pricing', title: 'Cost of Hiring Skilled Workers from Abroad | BackSkill',
        description: 'Fee ranges per role group, what is included, when you pay and the replacement guarantee. Compare with temp staffing in the free cost calculator.',
        blocks: [
          { type: 'hero', h1: 'What it costs to hire a skilled worker from abroad', lead: 'Ranges by role group, paid in milestones, backed by a replacement guarantee. No up-front retainer.', primary: bookEn, secondary: { label: 'Open the calculator', to: 'tools-calculator' } },
          { type: 'facts', h2: 'Fee ranges by role group', rows: [
            ['Regulated care (registered nurses)', '{{fee_range_care_regulated}}'],
            ['Care assistants', '{{fee_range_care_assistant}}'],
            ['Hospitality (chefs, cooks)', '{{fee_range_hospitality}}'],
            ['Logistics (drivers, warehouse)', '{{fee_range_logistics}}'],
            ['Skilled trades (electricians, welders, CNC)', '{{fee_range_trades}}'],
          ], note: 'Per hire, direct hire model. Bridge secondments are billed per hour or month.' },
          { type: 'list', h2: 'What is included', items: ['Sourcing and the four BackSkill Verified checks', 'Three dossiers per role', 'Recognition, permits and visa', 'Relocation and registration support', 'BackSkill Onboard job-language courses', 'Check-ins at 30, 60 and 90 days'] },
          { type: 'text', h2: 'When you pay', body: ['{{milestone_split}}: contract signed, visa granted, first working day. Nothing up front.'] },
          { type: 'text', h2: 'Replacement guarantee', body: ['Every direct hire comes with {{guarantee_months}} replacement guarantee. If a hire leaves for reasons on their side, we replace them at no extra fee.'] },
          { type: 'text', h2: 'Funding and refinancing by market', body: ['Germany: long-term care facilities may refinance recruitment costs through care-rate negotiations under § 75 SGB XI; the rules differ by state. Other markets: public employment-service support may be available. We check what applies to you.'] },
          { type: 'faq', h2: 'Questions about cost', ids: ['faq-cost', 'faq-guarantee', 'faq-temp'] },
          { type: 'cta', h2: 'Get a quote for your roles', body: 'A written plan with timeline and cost after a 20-minute call.', primary: bookEn },
        ] },
      de: { path: 'kosten', crumb: 'Kosten', title: 'Was kostet eine Fachkraft aus dem Ausland? | BackSkill',
        description: 'Kostenrahmen je Berufsgruppe, Leistungsumfang, Zahlung nach Meilensteinen, Ersatzgarantie und Refinanzierung. Mit Rechner zum Vergleich mit Zeitarbeit.',
        blocks: [
          { type: 'hero', h1: 'Was eine Fachkraft aus dem Ausland kostet', lead: 'Kostenrahmen je Berufsgruppe, Zahlung nach Meilensteinen, mit Ersatzgarantie. Keine Vorauszahlung.', primary: bookDe, secondary: { label: 'Zum Kostenrechner', to: 'tools-calculator' } },
          { type: 'facts', h2: 'Kostenrahmen je Berufsgruppe', rows: [
            ['Pflegefachkräfte (reglementiert)', '{{fee_range_care_regulated}}'],
            ['Pflegehilfskräfte', '{{fee_range_care_assistant}}'],
            ['Gastronomie (Köche)', '{{fee_range_hospitality}}'],
            ['Logistik (Fahrer, Lager)', '{{fee_range_logistics}}'],
            ['Handwerk (Elektriker, Schweißer, CNC)', '{{fee_range_trades}}'],
          ], note: 'Pro Vermittlung, Modell Direktanstellung. Bridge-Entsendungen werden pro Stunde oder Monat abgerechnet.' },
          { type: 'list', h2: 'Was enthalten ist', items: ['Suche und vier BackSkill-Verified-Prüfungen', 'Drei Dossiers pro Stelle', 'Anerkennung, Arbeitserlaubnis und Visum', 'Unterstützung bei Umzug und Anmeldung', 'BackSkill-Onboard-Fachsprachkurse', 'Begleitgespräche nach 30, 60 und 90 Tagen'] },
          { type: 'text', h2: 'Wann Sie zahlen', body: ['{{milestone_split}}: Vertragsunterzeichnung, Visumserteilung, erster Arbeitstag. Keine Vorauszahlung.'] },
          { type: 'text', h2: 'Ersatzgarantie', body: ['Jede Direktanstellung ist mit {{guarantee_months}} Ersatzgarantie abgesichert. Geht die Fachkraft aus eigenen Gründen, suchen wir ohne Zusatzgebühr Ersatz.'] },
          { type: 'text', h2: 'Förderung und Refinanzierung', body: ['Einrichtungen der Langzeitpflege können Anwerbekosten über die Pflegesatzverhandlung nach § 75 SGB XI refinanzieren; die Regeln unterscheiden sich je Bundesland. In Österreich und der Schweiz prüfen wir die Fördermöglichkeiten im Einzelfall.'] },
          { type: 'faq', h2: 'Fragen zu den Kosten', ids: ['faq-cost', 'faq-guarantee', 'faq-temp'] },
          { type: 'cta', h2: 'Angebot für Ihre Stellen anfordern', body: 'Nach einem 20-minütigen Gespräch erhalten Sie einen schriftlichen Plan mit Zeitrahmen und Kosten.', primary: bookDe },
        ] },
      sv: { path: 'priser', crumb: 'Priser', title: 'Vad kostar rekrytering från utlandet? | BackSkill',
        description: 'Prisintervall per yrkesgrupp, vad som ingår, när du betalar och vår ersättningsgaranti. Jämför med bemanningsföretag i kalkylen.',
        blocks: [
          { type: 'hero', h1: 'Vad det kostar att rekrytera från utlandet', lead: 'Prisintervall per yrkesgrupp, betalning kopplad till milstolpar och ersättningsgaranti. Ingen förskottsbetalning.', primary: bookSv },
          { type: 'facts', h2: 'Prisintervall per yrkesgrupp', rows: [
            ['Sjuksköterskor', '{{fee_range_care_regulated}}'],
            ['Undersköterskor', '{{fee_range_care_assistant}}'],
            ['Restaurang (kockar)', '{{fee_range_hospitality}}'],
            ['Logistik (chaufförer, lager)', '{{fee_range_logistics}}'],
            ['Hantverk (elektriker, svetsare)', '{{fee_range_trades}}'],
          ] },
          { type: 'list', h2: 'Det här ingår', items: ['Sökning och fyra kontroller', 'Tre profiler per tjänst', 'Legitimation, arbetstillstånd och visum', 'Hjälp med flytt och registrering', 'Introduktionskurser i yrkessvenska', 'Uppföljning efter 30, 60 och 90 dagar'] },
          { type: 'text', h2: 'Ersättningsgaranti', body: ['Varje direktrekrytering har {{guarantee_months}} ersättningsgaranti.'] },
          { type: 'faq', h2: 'Frågor om kostnad', ids: ['faq-cost', 'faq-guarantee', 'faq-temp'] },
          { type: 'cta', h2: 'Få en offert', body: 'En skriftlig plan med tidsplan och kostnad efter ett samtal på 20 minuter.', primary: bookSv },
        ] },
    },
  },
  {
    id: 'compare-temp', template: 'T10 Comparison', parent: 'home', schema: 'article',
    content: {
      en: { path: 'compare/backskill-vs-temp-agency', crumb: 'BackSkill vs temp agency', title: 'International Hiring vs Temp Agency: Cost | BackSkill',
        description: 'Compare the cost over 24 months, retention, control and compliance burden of temp staffing versus permanent international hires. With a calculator.',
        blocks: [
          { type: 'hero', h1: 'Stop renting gaps: international hiring vs temp staffing', lead: 'Temp staffing is built for weeks. If the gap is permanent, a permanent hire usually costs less and keeps the knowledge in your team.', primary: { label: 'Calculate with my numbers', to: 'tools-calculator' } },
          { type: 'text', h2: 'The short answer', body: ['For a role you need for more than about a year, a direct international hire usually costs less than temp staffing over 24 months, because you pay one fee instead of a mark-up on every hour. Temp staffing stays the right choice for peaks shorter than three months.'] },
          { type: 'compare', h2: 'Side by side', head: ['', 'Permanent international hire', 'Temp staffing'], rows: [
            ['Cost structure', 'One fee per hire, then normal salary', 'Agency mark-up on every hour worked'],
            ['Time to start', 'Months for third-country hires; weeks via Bridge', 'Days to weeks'],
            ['Retention', 'Your employee, onboarded before arrival', 'Rotates; knowledge leaves with the worker'],
            ['Control', 'Your contract, your standards', 'Agency decides who comes'],
            ['Compliance work', 'Handled by BackSkill until the first shift', 'Handled by the agency'],
          ] },
          { type: 'text', h2: 'When temp staffing is still right', body: ['Short peaks, sick-leave cover of a few weeks, and roles you will not need next year. Many employers combine both: temp cover while international hires go through recognition.'] },
          { type: 'calculator', h2: 'Your numbers' },
          { type: 'cta', h2: 'Talk it through with us', body: 'We check the assumptions with you and send a written plan.', primary: bookEn },
        ] },
      de: { path: 'vergleich/backskill-vs-zeitarbeit', crumb: 'BackSkill vs. Zeitarbeit', title: 'Fachkräfte aus dem Ausland oder Zeitarbeit? | BackSkill',
        description: 'Kosten über 24 Monate, Bindung, Steuerung und Aufwand im Vergleich: Zeitarbeit gegenüber festangestellten Fachkräften aus dem Ausland. Mit Rechner.',
        blocks: [
          { type: 'hero', h1: 'Keine Lückenfüller: internationale Fachkräfte vs. Zeitarbeit', lead: 'Zeitarbeit ist für Wochen gebaut. Ist die Lücke dauerhaft, kostet eine Festanstellung meist weniger, und das Wissen bleibt im Team.', primary: { label: 'Mit meinen Zahlen rechnen', to: 'tools-calculator' } },
          { type: 'text', h2: 'Die kurze Antwort', body: ['Für eine Stelle, die Sie länger als etwa ein Jahr brauchen, ist eine direkte internationale Einstellung über 24 Monate meist günstiger als Zeitarbeit: Sie zahlen eine Gebühr statt eines Aufschlags auf jede Stunde. Für Spitzen unter drei Monaten bleibt Zeitarbeit die richtige Wahl.'] },
          { type: 'compare', h2: 'Im direkten Vergleich', head: ['', 'Festanstellung aus dem Ausland', 'Zeitarbeit'], rows: [
            ['Kostenstruktur', 'Eine Gebühr pro Vermittlung, dann normales Gehalt', 'Aufschlag auf jede geleistete Stunde'],
            ['Startzeit', 'Monate bei Drittstaaten, Wochen über Bridge', 'Tage bis Wochen'],
            ['Bindung', 'Eigene Mitarbeitende, vor der Einreise eingearbeitet', 'Wechselnd; Wissen geht mit'],
            ['Steuerung', 'Ihr Vertrag, Ihre Standards', 'Der Verleiher entscheidet, wer kommt'],
            ['Aufwand', 'Bis zur ersten Schicht bei BackSkill', 'Beim Verleiher'],
          ] },
          { type: 'text', h2: 'Wann Zeitarbeit trotzdem passt', body: ['Kurze Spitzen, Krankheitsvertretung für wenige Wochen und Stellen, die Sie nächstes Jahr nicht mehr brauchen. Viele Arbeitgeber kombinieren beides: Zeitarbeit, solange die internationalen Fachkräfte in der Anerkennung sind.'] },
          { type: 'calculator', h2: 'Ihre Zahlen' },
          { type: 'cta', h2: 'Lassen Sie uns gemeinsam rechnen', body: 'Wir prüfen die Annahmen mit Ihnen und schicken einen schriftlichen Plan.', primary: bookDe },
        ] },
    },
  },
  {
    id: 'tools-calculator', template: 'T11 Tool', parent: 'home', schema: 'tool',
    content: {
      en: { path: 'tools/cost-calculator', crumb: 'Cost calculator', title: 'Cost Calculator: Permanent Hire vs Temp Staff | BackSkill',
        description: 'Enter your temp rate and headcount and see the 24-month cost of temp staffing versus permanent international hires. Free, with no sign-up needed.',
        blocks: [
          { type: 'hero', h1: 'What would permanent international hires save you?', lead: 'Change the numbers to match your situation. The result updates as you type, and no email is required.' },
          { type: 'calculator', h2: 'Calculator' },
          { type: 'text', h2: 'How we calculate', body: ['Temp staffing: hourly agency cost × hours per week × 4.33 weeks × months × positions. Direct hire: one fee per position plus the employer’s hourly cost × the same hours. Recruitment time, onboarding and vacancies are not modelled; we go through them with you on the call.'] },
          { type: 'cta', h2: 'Check the assumptions with us', body: 'We send a written plan for your roles and market.', primary: bookEn },
        ] },
      de: { path: 'rechner/kostenrechner', crumb: 'Kostenrechner', title: 'Kostenrechner: Fachkraft aus dem Ausland vs. Zeitarbeit',
        description: 'Geben Sie Stundensatz und Anzahl ein und sehen Sie die Kosten über 24 Monate: Zeitarbeit gegenüber Festanstellung aus dem Ausland. Kostenlos, ohne Anmeldung.',
        blocks: [
          { type: 'hero', h1: 'Was sparen Sie mit festangestellten Fachkräften aus dem Ausland?', lead: 'Passen Sie die Zahlen an Ihre Situation an. Das Ergebnis aktualisiert sich sofort, ohne E-Mail-Adresse.' },
          { type: 'calculator', h2: 'Rechner' },
          { type: 'text', h2: 'So rechnen wir', body: ['Zeitarbeit: Stundensatz × Wochenstunden × 4,33 Wochen × Monate × Stellen. Direktanstellung: eine Gebühr pro Stelle plus Arbeitgeberkosten pro Stunde × dieselben Stunden. Suchzeit, Einarbeitung und Vakanzen sind nicht abgebildet; die gehen wir im Gespräch mit Ihnen durch.'] },
          { type: 'cta', h2: 'Annahmen gemeinsam prüfen', body: 'Wir schicken einen schriftlichen Plan für Ihre Stellen.', primary: bookDe },
        ] },
    },
  },
  {
    id: 'book', template: 'T15 Conversion', parent: 'home', schema: 'contact',
    content: {
      en: { path: 'book-a-call', crumb: 'Book a call', title: 'Book a Call: Tell Us the Role | BackSkill',
        description: '20 minutes to scope your role, timeline and cost with a BackSkill consultant. Send the form and we reply within one working day with a call slot.',
        blocks: [
          { type: 'hero', h1: 'Tell us the role. We’ll come back with a plan.', lead: 'Send the form and we reply within one working day with a call slot. Prefer email? Write to {{email_sales}}.' },
          { type: 'leadform', h2: 'Your request' },
          { type: 'steps', h2: 'What happens next', steps: [
            { label: '20-minute call', description: 'Roles, numbers, market and start window.' },
            { label: 'Written plan', description: 'Timeline, cost and what we need from you.' },
            { label: 'Three dossiers', description: 'Within {{dossier_days}} working days after you say go.' },
          ] },
        ] },
      de: { path: 'gespraech-buchen', crumb: 'Gespräch buchen', title: 'Gespräch buchen: Erzählen Sie uns von der Stelle | BackSkill',
        description: '20 Minuten, um Stelle, Zeitrahmen und Kosten mit BackSkill zu klären. Senden Sie das Formular, wir melden uns innerhalb eines Werktags mit einem Termin.',
        blocks: [
          { type: 'hero', h1: 'Erzählen Sie uns von der Stelle. Wir melden uns mit einem Plan.', lead: 'Senden Sie das Formular, wir melden uns innerhalb eines Werktags mit einem Gesprächstermin. Lieber per E-Mail? Schreiben Sie an {{email_sales}}.' },
          { type: 'leadform', h2: 'Ihre Anfrage' },
          { type: 'steps', h2: 'Wie es weitergeht', steps: [
            { label: 'Gespräch (20 Minuten)', description: 'Berufe, Anzahl, Land und Startzeitraum.' },
            { label: 'Schriftlicher Plan', description: 'Zeitrahmen, Kosten und was wir von Ihnen brauchen.' },
            { label: 'Drei Dossiers', description: 'Innerhalb von {{dossier_days}} Werktagen nach Ihrem Go.' },
          ] },
        ] },
      sv: { path: 'boka-samtal', crumb: 'Boka samtal', title: 'Boka samtal: berätta om rollen | BackSkill',
        description: '20 minuter för att gå igenom roll, tidsplan och kostnad med BackSkill. Skicka formuläret så återkommer vi inom en arbetsdag med en tid för samtal.',
        blocks: [
          { type: 'hero', h1: 'Berätta om rollen. Vi återkommer med en plan.', lead: 'Skicka formuläret så återkommer vi inom en arbetsdag. Hellre mejl? Skriv till {{email_sales}}.' },
          { type: 'leadform', h2: 'Din förfrågan' },
        ] },
    },
  },
]
