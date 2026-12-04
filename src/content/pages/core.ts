import type { Page } from '../types'
import { MARKETS } from './shared'

const bookEn = { label: 'Book a call', to: 'book' }
const bookDe = { label: 'Gespräch buchen', to: 'book' }
const bookSv = { label: 'Boka samtal', to: 'book' }

export const corePages: Page[] = [
  {
    id: 'home',
    template: 'T01 Home',
    schema: 'home',
    content: {
      en: {
        path: '',
        title: 'Hire Verified Skilled Workers from Abroad | BackSkill',
        description: 'Nurses, chefs, drivers and tradespeople, verified for skill and language and hired on your contract. Recognition, visas and onboarding handled.',
        blocks: [
          { type: 'hero', h1: 'Skilled workers from abroad who back your operation', lead: 'BackSkill finds, verifies and relocates nurses, chefs, drivers and tradespeople for employers in DACH, the Nordics and the Baltics. For each position you review 3 verified dossiers, hire on your own contract, and we handle recognition, visas and onboarding.', primary: { label: 'Get started for free', to: 'book' }, visual: true,
            search: { placeholder: 'Which role do you need? Try “nurse” or “truck driver”', suggestions: ['Nurses', 'Truck drivers', 'Recognition', 'Costs', 'Visa'] }, note: 'Full access for 14 days. No credit card.' },
          { type: 'marquee', label: 'Recruiting for employers in', items: MARKETS.en },
          { type: 'dossiers', h2: 'Three verified dossiers per position, not thirty CVs', body: 'Every candidate passes the BackSkill Verified standard before you see them: credentials checked at source, a practical skills test, two reference calls and a CEFR language test. For each position you get 3 dossiers within {{dossier_days}} working days of your brief, ready to interview.', note: 'Illustration with anonymised sample data.', funnel: [{ label: 'Sourced', value: 'about 60' }, { label: 'Screened', value: 'about 12' }, { label: 'BackSkill Verified', value: 'about 5' }, { label: 'Dossiers to you', value: '3', highlight: true }, { label: 'Hired', value: '1' }],
            funnelNote: 'Typical funnel for one position. Volumes vary by role and market.' },
          { type: 'cards', h2: 'Industries we staff', items: [
            { title: 'Healthcare & care', text: 'Registered nurses, care assistants and specialist nurses for hospitals, care homes and home care.', to: 'industry-healthcare' },
            { title: 'Hospitality & kitchens', text: 'Chefs, cooks and kitchen teams for restaurants, hotels and catering.', to: 'industry-hospitality' },
            { title: 'Transport & logistics', text: 'CE truck drivers, bus drivers and warehouse operatives.', to: 'industry-logistics' },
            { title: 'Construction & skilled trades', text: 'Electricians, welders, CNC and mechatronics technicians.', to: 'industry-trades' },
          ] },
          { type: 'steps', h2: 'From brief to first shift in six steps', body: 'One owner at BackSkill, and a live status page for every candidate.', steps: [
            { label: 'Brief', description: 'Role, headcount, start window and site.' },
            { label: 'Search & verify', description: 'Sourcing in our talent corridors, then four BackSkill Verified checks.' },
            { label: 'Three dossiers per position', description: 'Ready to interview within {{dossier_days}} working days.' },
            { label: 'Interview & offer', description: 'You choose and make the offer on your own contract.' },
            { label: 'Recognition & visa', description: 'We file with the authorities and track every deadline.' },
            { label: 'Onboard & first shift', description: 'Job-language courses before arrival, check-ins for 90 days.' },
          ] },
          { type: 'compare', h2: 'Permanent hires, not temporary fixes', body: 'Temp staff fill this week’s rota. BackSkill hires stay on your own contract, so the knowledge stays in your team.', head: ['', 'BackSkill direct hire', 'Temp agency', 'Doing it yourself'], rows: [
            ['Contract', 'Yours, permanent', 'Agency’s, short term', 'Yours'],
            ['Skills checked before you meet them', 'Yes, four checks', 'Rarely', 'Up to you'],
            ['Recognition, visa, relocation', 'Handled', 'Not applicable', 'Your HR team'],
            ['Cost over 24 months', 'One fee per hire', 'Hourly mark-up, every hour', 'Internal time + agencies abroad'],
            ['Team knowledge stays', 'Yes', 'Leaves with the worker', 'Yes'],
          ], note: 'Compare with your own numbers in the cost calculator.' },
          { type: 'list', h2: 'Every rule handled, in every market', body: 'Recognition of qualifications, work permits, visas, registration and, for EU secondment, A1 and posting notices.', items: ['Germany', 'Austria', 'Switzerland', 'Sweden', 'Norway', 'Denmark', 'Finland', 'Estonia', 'Latvia', 'Lithuania'] },
          { type: 'text', h2: 'Job-ready before day one', body: ['Send us your SOPs, safety rules and handbook. We turn them into short courses in the job language that your new hire completes before arrival, so day one starts on the floor, not in a meeting room.'], aside: ['Handover phrases for the ward', 'Kitchen calls during service', 'Loading instructions at the dock'] },
          { type: 'text', h2: 'What it costs', body: ['Direct hire is billed as {{fee_from}}, paid in milestones, with {{guarantee_months}} replacement guarantee. See ranges by role group on the pricing page.'] },
          { type: 'faq', h2: 'Questions employers ask first', ids: ['faq-employer', 'faq-shortlist', 'faq-time', 'faq-cost', 'faq-guarantee', 'faq-temp'] },
          { type: 'cta', h2: 'Tell us the role. Get three dossiers.', body: 'A 20-minute call is enough to start.', primary: bookEn, secondary: { label: 'Open the cost calculator', to: 'tools-calculator' } },
        ],
      },
      de: {
        path: '',
        title: 'Fachkräfte aus dem Ausland, geprüft & fest | BackSkill',
        description: 'Pflegekräfte, Köche, Fahrer und Handwerker: geprüft auf Können und Sprache, direkt bei Ihnen angestellt. Anerkennung, Visum und Onboarding inklusive.',
        blocks: [
          { type: 'hero', h1: 'Fachkräfte aus dem Ausland, die Ihren Betrieb tragen', lead: 'BackSkill findet, prüft und begleitet Pflegekräfte, Köche, Berufskraftfahrer und Handwerker für Arbeitgeber in DACH, Skandinavien und dem Baltikum. Pro Stelle sehen Sie 3 geprüfte Dossiers, stellen direkt bei sich ein, und wir übernehmen Anerkennung, Visum und Onboarding.', primary: { label: 'Kostenlos starten', to: 'book' }, visual: true,
            search: { placeholder: 'Welchen Beruf suchen Sie? Z. B. „Pflege“ oder „Fahrer“', suggestions: ['Pflegekräfte', 'Berufskraftfahrer', 'Anerkennung', 'Kosten', 'Visum'] }, note: '14 Tage voller Zugang. Keine Kreditkarte.' },
          { type: 'marquee', label: 'Wir rekrutieren für Arbeitgeber in', items: MARKETS.de },
          { type: 'dossiers', h2: 'Drei geprüfte Dossiers pro Stelle statt dreißig Lebensläufe', body: 'Jede Fachkraft durchläuft den BackSkill-Verified-Standard, bevor Sie sie sehen: Nachweise an der Quelle geprüft, praktischer Fachtest, zwei Referenzgespräche und ein Sprachtest nach GER. Pro Stelle erhalten Sie 3 Dossiers innerhalb von {{dossier_days}} Werktagen nach Ihrem Auftrag.', note: 'Darstellung mit anonymisierten Beispieldaten.', funnel: [{ label: 'Gefunden', value: 'ca. 60' }, { label: 'Gesichtet', value: 'ca. 12' }, { label: 'BackSkill Verified', value: 'ca. 5' }, { label: 'Dossiers an Sie', value: '3', highlight: true }, { label: 'Eingestellt', value: '1' }],
            funnelNote: 'Typischer Verlauf für eine Stelle. Die Zahlen variieren je Beruf und Markt.' },
          { type: 'cards', h2: 'Branchen, für die wir rekrutieren', items: [
            { title: 'Pflege & Gesundheit', text: 'Pflegefachkräfte, Pflegehilfskräfte und Fachpflege für Kliniken, Pflegeheime und ambulante Dienste.', to: 'industry-healthcare' },
            { title: 'Gastronomie & Hotellerie', text: 'Köche und Küchenteams für Restaurants, Hotels und Catering.', to: 'industry-hospitality' },
            { title: 'Transport & Logistik', text: 'Berufskraftfahrer (CE), Busfahrer und Lagerpersonal.', to: 'industry-logistics' },
            { title: 'Bau & Handwerk', text: 'Elektriker, Schweißer, CNC- und Mechatronik-Fachkräfte.', to: 'industry-trades' },
          ] },
          { type: 'steps', h2: 'Vom Auftrag bis zur ersten Schicht in sechs Schritten', body: 'Ein fester Ansprechpartner und für jede Person eine Statusseite, die Sie jederzeit einsehen.', steps: [
            { label: 'Auftrag', description: 'Beruf, Anzahl, Startzeitraum und Einsatzort.' },
            { label: 'Suche & Prüfung', description: 'Suche in unseren Herkunftsländern, dann vier BackSkill-Verified-Prüfungen.' },
            { label: 'Drei Dossiers pro Stelle', description: 'Interviewbereit innerhalb von {{dossier_days}} Werktagen.' },
            { label: 'Interview & Zusage', description: 'Sie wählen aus und stellen mit Ihrem eigenen Vertrag ein.' },
            { label: 'Anerkennung & Visum', description: 'Wir stellen die Anträge und überwachen alle Fristen.' },
            { label: 'Onboarding & erste Schicht', description: 'Fachsprach-Kurse vor der Einreise, Begleitung für 90 Tage.' },
          ] },
          { type: 'compare', h2: 'Festanstellung statt Lückenfüller', body: 'Zeitarbeit füllt den Dienstplan dieser Woche. BackSkill-Fachkräfte arbeiten mit Ihrem eigenen Vertrag, und das Wissen bleibt im Team.', head: ['', 'BackSkill Direktanstellung', 'Zeitarbeit', 'Selbst rekrutieren'], rows: [
            ['Vertrag', 'Ihrer, unbefristet', 'Beim Verleiher, kurzfristig', 'Ihrer'],
            ['Können vorab geprüft', 'Ja, vier Prüfungen', 'Selten', 'Ihre Aufgabe'],
            ['Anerkennung, Visum, Umzug', 'Übernommen', 'Entfällt', 'Ihre Personalabteilung'],
            ['Kosten über 24 Monate', 'Eine Gebühr pro Vermittlung', 'Aufschlag auf jede Stunde', 'Interne Zeit + Agenturen im Ausland'],
            ['Wissen bleibt im Team', 'Ja', 'Geht mit der Leihkraft', 'Ja'],
          ], note: 'Vergleichen Sie mit Ihren eigenen Zahlen im Kostenrechner.' },
          { type: 'list', h2: 'Anerkennung, Visum, Behörden: alles übernommen', body: 'Anerkennung ausländischer Berufsabschlüsse, beschleunigtes Fachkräfteverfahren, Arbeitserlaubnis, Visum, Anmeldung und bei EU-Entsendung A1 und Meldepflichten.', items: ['Deutschland', 'Österreich', 'Schweiz', 'Schweden', 'Norwegen', 'Dänemark', 'Finnland', 'Estland', 'Lettland', 'Litauen'] },
          { type: 'text', h2: 'Einsatzbereit ab dem ersten Tag', body: ['Schicken Sie uns Ihre Arbeitsanweisungen, Sicherheitsregeln und Ihr Handbuch. Wir machen daraus kurze Kurse in der Fachsprache, die Ihre neue Fachkraft vor der Einreise abschließt.'], aside: ['Übergabe auf Station', 'Zurufe in der Küche', 'Ladeanweisungen an der Rampe'] },
          { type: 'text', h2: 'Was es kostet', body: ['Die Direktanstellung wird mit {{fee_from}} abgerechnet, zahlbar nach Meilensteinen und mit {{guarantee_months}} Ersatzgarantie. Die Spannen je Berufsgruppe stehen auf der Kostenseite.'] },
          { type: 'faq', h2: 'Was Arbeitgeber zuerst fragen', ids: ['faq-employer', 'faq-shortlist', 'faq-time', 'faq-cost', 'faq-guarantee', 'faq-temp'] },
          { type: 'cta', h2: 'Nennen Sie uns die Stelle. Wir liefern drei Dossiers.', body: 'Ein Gespräch von 20 Minuten reicht für den Start.', primary: bookDe, secondary: { label: 'Zum Kostenrechner', to: 'tools-calculator' } },
        ],
      },
      sv: {
        path: '',
        title: 'Rekrytera yrkesfolk från utlandet, verifierat | BackSkill',
        description: 'Sjuksköterskor, kockar, chaufförer och hantverkare – verifierade och anställda direkt hos er. Legitimation, arbetstillstånd och introduktion ingår.',
        blocks: [
          { type: 'hero', h1: 'Yrkesfolk från utlandet som säkrar din drift', lead: 'BackSkill hittar, verifierar och flyttar sjuksköterskor, kockar, chaufförer och hantverkare till arbetsgivare i Norden, DACH och Baltikum. För varje tjänst får du 3 verifierade profiler, anställer direkt, och vi sköter legitimation, arbetstillstånd och introduktion.', primary: bookSv, visual: true,
            search: { placeholder: 'Vilket yrke behöver ni? T.ex. ”sjuksköterska”', suggestions: ['Sjuksköterskor', 'Kockar', 'Legitimation', 'Priser'] }, note: 'Full tillgång i 14 dagar. Inget kreditkort.' },
          { type: 'marquee', label: 'Vi rekryterar till arbetsgivare i', items: MARKETS.sv },
          { type: 'dossiers', h2: 'Tre verifierade profiler per tjänst, inte trettio CV:n', body: 'Varje kandidat går igenom BackSkill Verified innan du ser dem: meriter kontrollerade vid källan, praktiskt yrkestest, två referenssamtal och ett språktest enligt GERS. För varje tjänst får du 3 profiler inom {{dossier_days}} arbetsdagar.', note: 'Illustration med anonymiserade exempeldata.', funnel: [{ label: 'Hittade', value: 'cirka 60' }, { label: 'Gallrade', value: 'cirka 12' }, { label: 'BackSkill Verified', value: 'cirka 5' }, { label: 'Profiler till er', value: '3', highlight: true }, { label: 'Anställd', value: '1' }],
            funnelNote: 'Typiskt flöde för en tjänst. Antalen varierar efter yrke och marknad.' },
          { type: 'cards', h2: 'Branscher vi rekryterar till', items: [
            { title: 'Vård & omsorg', text: 'Sjuksköterskor och undersköterskor till sjukhus, boenden och hemtjänst.', to: 'industry-healthcare' },
            { title: 'Restaurang & hotell', text: 'Kockar och kökspersonal till restauranger, hotell och catering.', to: 'industry-hospitality' },
            { title: 'Transport & logistik', text: 'Lastbilschaufförer (CE), busschaufförer och lagerpersonal.', to: 'industry-logistics' },
            { title: 'Bygg & hantverk', text: 'Elektriker, svetsare, CNC- och mekatroniktekniker.', to: 'industry-trades' },
          ] },
          { type: 'steps', h2: 'Från behov till första passet i sex steg', steps: [
            { label: 'Behov', description: 'Yrke, antal, startdatum och arbetsplats.' },
            { label: 'Sökning & verifiering', description: 'Rekrytering i våra rekryteringsländer och fyra kontroller.' },
            { label: 'Tre profiler per tjänst', description: 'Klara för intervju inom {{dossier_days}} arbetsdagar.' },
            { label: 'Intervju & erbjudande', description: 'Ni väljer och anställer på ert eget avtal.' },
            { label: 'Legitimation & tillstånd', description: 'Vi sköter ansökningar och bevakar alla tidsfrister.' },
            { label: 'Introduktion & första passet', description: 'Kurser i yrkessvenska före ankomst och uppföljning i 90 dagar.' },
          ] },
          { type: 'text', h2: 'Sluta hyra nödlösningar. Bygg en stabil ryggrad.', body: ['Bemanning löser veckans schema. BackSkill-medarbetare anställs på ert eget avtal, så kunskapen stannar i teamet.'] },
          { type: 'faq', h2: 'Vanliga frågor från arbetsgivare', ids: ['faq-employer', 'faq-shortlist', 'faq-time', 'faq-cost', 'faq-guarantee', 'faq-temp'] },
          { type: 'cta', h2: 'Berätta om rollen. Få tre profiler.', body: 'Ett samtal på 20 minuter räcker för att komma igång.', primary: bookSv },
        ],
      },
    },
  },

  {
    id: 'how-it-works',
    template: 'T02 Process',
    parent: 'home',
    schema: 'service',
    content: {
      en: {
        path: 'how-it-works',
        crumb: 'How it works',
        title: 'How International Hiring Works: 6 Steps | BackSkill',
        description: 'From brief to first shift: search, BackSkill Verified checks, 3 dossiers, offer, recognition, visa and onboarding. Who does what, and how long.',
        blocks: [
          { type: 'hero', h1: 'How BackSkill gets a verified hire into your team', lead: 'Six steps, one owner, and a status page you can open any time. You make the hiring decision; we carry everything around it.', primary: bookEn },
          { type: 'steps', h2: 'Six steps from brief to first shift', steps: [
            { label: 'Brief', description: 'Role, headcount, start window, site, language level and pay. We confirm the plan and timeline for your market in writing.' },
            { label: 'Search and verify', description: 'We search in our talent corridors and run the four BackSkill Verified checks.' },
            { label: 'Three dossiers', description: 'Within {{dossier_days}} working days: profile, check results, availability and a short video introduction.' },
            { label: 'Interview and offer', description: 'You interview, choose and make the offer on your own contract. We support the contract in the candidate’s language.' },
            { label: 'Recognition, permits and visa', description: 'We file with the competent authorities and track every deadline and appointment.' },
            { label: 'Onboarding and first shift', description: 'BackSkill Onboard courses before arrival, then check-ins at 30, 60 and 90 days.' },
          ] },
          { type: 'compare', h2: 'Two models: direct hire or Bridge', head: ['', 'Direct hire', 'Bridge (EU secondment)'], rows: [
            ['Employer', 'You, from day one', 'BackSkill’s EU entity during the secondment'],
            ['Best for', 'Permanent roles', 'Urgent or seasonal needs with EU workers'],
            ['Duration', 'Open-ended', 'Up to {{bridge_max_months}} months'],
            ['Social security', 'Your country', 'Home country, covered by an A1 certificate'],
            ['Cost basis', 'Fee per hire', 'Hourly or monthly rate'],
            ['Path to permanent', 'Already permanent', 'Convert to direct hire at any time'],
          ] },
          { type: 'list', h2: 'What we need from you', items: ['A clear brief: role, headcount, start window, pay', 'Interview slots within a week of receiving the dossiers', 'A signed employment contract', 'Help with housing where you can'] },
          { type: 'text', h2: 'See every candidate’s status', body: ['Documents, recognition file, visa appointment, flight and first day, updated as it happens and visible to your HR team.'] },
          { type: 'faq', h2: 'Questions about the process', ids: ['faq-employer', 'faq-what-you-do', 'faq-time', 'faq-recognition', 'faq-human'] },
          { type: 'cta', h2: 'Start with one role', body: 'Most employers start with a pilot of 2–5 hires, then scale.', primary: bookEn, secondary: { label: 'See pricing', to: 'pricing' } },
        ],
      },
      de: {
        path: 'so-funktionierts',
        crumb: 'So funktioniert’s',
        title: 'Fachkräfte aus dem Ausland: Ablauf in 6 Schritten',
        description: 'Vom Auftrag bis zur ersten Schicht: Suche, Prüfung, 3 Dossiers, Angebot, Anerkennung und Visum, Onboarding. Wer was macht und wie lange es dauert.',
        blocks: [
          { type: 'hero', h1: 'So kommt eine geprüfte Fachkraft in Ihr Team', lead: 'Sechs Schritte, ein fester Ansprechpartner und eine Statusseite, die Sie jederzeit öffnen können. Sie entscheiden über die Einstellung, wir übernehmen alles drumherum.', primary: bookDe },
          { type: 'steps', h2: 'Sechs Schritte vom Auftrag bis zur ersten Schicht', steps: [
            { label: 'Auftrag', description: 'Beruf, Anzahl, Startzeitraum, Einsatzort, Sprachniveau und Vergütung. Wir bestätigen Plan und Zeitrahmen für Ihr Land schriftlich.' },
            { label: 'Suche und Prüfung', description: 'Wir suchen in unseren Herkunftsländern und führen die vier BackSkill-Verified-Prüfungen durch.' },
            { label: 'Drei Dossiers', description: 'Innerhalb von {{dossier_days}} Werktagen: Profil, Prüfergebnisse, Verfügbarkeit und ein kurzes Vorstellungsvideo.' },
            { label: 'Interview und Zusage', description: 'Sie führen die Gespräche, wählen aus und stellen mit Ihrem eigenen Vertrag ein. Den Vertrag erklären wir in der Sprache der Fachkraft.' },
            { label: 'Anerkennung, Erlaubnis und Visum', description: 'Wir stellen die Anträge bei den zuständigen Behörden und überwachen Fristen und Termine.' },
            { label: 'Onboarding und erste Schicht', description: 'BackSkill-Onboard-Kurse vor der Einreise, danach Gespräche nach 30, 60 und 90 Tagen.' },
          ] },
          { type: 'compare', h2: 'Zwei Modelle: Direktanstellung oder Bridge', head: ['', 'Direktanstellung', 'Bridge (EU-Entsendung)'], rows: [
            ['Arbeitgeber', 'Sie, vom ersten Tag an', 'Die EU-Gesellschaft von BackSkill während der Entsendung'],
            ['Geeignet für', 'Dauerhafte Stellen', 'Dringenden oder saisonalen Bedarf mit EU-Fachkräften'],
            ['Dauer', 'Unbefristet', 'Bis zu {{bridge_max_months}} Monate'],
            ['Sozialversicherung', 'In Ihrem Land', 'Im Heimatland, mit A1-Bescheinigung'],
            ['Abrechnung', 'Gebühr pro Vermittlung', 'Stunden- oder Monatssatz'],
            ['Weg zur Festanstellung', 'Bereits fest angestellt', 'Übernahme jederzeit möglich'],
          ] },
          { type: 'list', h2: 'Was wir von Ihnen brauchen', items: ['Ein klares Briefing: Beruf, Anzahl, Startzeitraum, Vergütung', 'Interviewtermine innerhalb einer Woche nach Erhalt der Dossiers', 'Einen unterschriebenen Arbeitsvertrag', 'Wenn möglich Unterstützung bei der Wohnungssuche'] },
          { type: 'text', h2: 'Den Status jeder Fachkraft sehen', body: ['Unterlagen, Anerkennungsantrag, Visumstermin, Flug und erster Arbeitstag – laufend aktualisiert und für Ihre Personalabteilung sichtbar.'] },
          { type: 'faq', h2: 'Fragen zum Ablauf', ids: ['faq-employer', 'faq-what-you-do', 'faq-time', 'faq-recognition', 'faq-human'] },
          { type: 'cta', h2: 'Mit einer Stelle starten', body: 'Die meisten Arbeitgeber beginnen mit einem Pilotprojekt von 2–5 Fachkräften.', primary: bookDe, secondary: { label: 'Zu den Kosten', to: 'pricing' } },
        ],
      },
    },
  },

  {
    id: 'direct-hire',
    template: 'T03 Model',
    parent: 'how-it-works',
    schema: 'service',
    content: {
      en: {
        path: 'how-it-works/direct-hire',
        crumb: 'Direct hire',
        title: 'Direct Hire of International Skilled Workers | BackSkill',
        description: 'Permanent hires on your own contract: verified candidates, recognition and visa handled, onboarding before arrival, replacement guarantee included.',
        blocks: [
          { type: 'hero', h1: 'Direct hire: your contract, our backing', lead: 'For roles you need for years, not weeks. The person is employed by you from day one; we carry recruitment, verification, paperwork and onboarding.', primary: bookEn },
          { type: 'text', h2: 'Who it is for', body: ['Employers with permanent gaps: wards, kitchens, fleets and workshops where temp staff cost more every month and take their knowledge with them.'] },
          { type: 'list', h2: 'What is included', items: ['Sourcing in our talent corridors', 'Four BackSkill Verified checks', 'Three dossiers per role', 'Offer and contract support', 'Recognition, permits and visa', 'Relocation and registration help', 'BackSkill Onboard job-language courses', 'Check-ins at 30, 60 and 90 days', 'Replacement guarantee'] },
          { type: 'text', h2: 'Cost and payment milestones', body: ['Billed as {{fee_from}}, split into milestones: signed contract, visa granted, first working day.'] },
          { type: 'faq', h2: 'Questions about direct hire', ids: ['faq-employer', 'faq-guarantee', 'faq-cost'] },
          { type: 'cta', h2: 'Plan your first direct hires', body: 'We send a written plan with timeline and cost for your market after a 20-minute call.', primary: bookEn, secondary: { label: 'Compare with Bridge', to: 'bridge' } },
        ],
      },
    },
  },

  {
    id: 'bridge',
    template: 'T03 Model',
    parent: 'how-it-works',
    schema: 'service',
    content: {
      en: {
        path: 'how-it-works/bridge',
        crumb: 'Bridge',
        title: 'Bridge: EU Skilled Workers on Secondment with A1 | BackSkill',
        description: 'Need people within weeks? EU skilled workers on secondment, A1 and posting notices handled, one invoice, with the option to hire them directly later.',
        blocks: [
          { type: 'hero', h1: 'Bridge: verified EU skilled workers within weeks', lead: 'For season peaks, project backlogs or the months while a direct hire is in recognition. Time-boxed by design, with a path to your own contract.', primary: bookEn },
          { type: 'text', h2: 'When Bridge makes sense', body: ['Bridge suits needs that are urgent or seasonal and can be covered by EU-national skilled workers. A secondment lasts up to {{bridge_max_months}} months.'] },
          { type: 'text', h2: 'How it works legally', body: ['The worker stays employed by BackSkill’s EU entity and is covered by an A1 certificate for social security. We file the posting notice in your country, and local minimum pay and working-time rules apply from day one.'] },
          { type: 'text', h2: 'From Bridge to direct hire', body: ['If the person fits your team, move them to your own contract at any time for {{bridge_conversion_fee}}.'] },
          { type: 'faq', h2: 'Questions about Bridge', ids: ['faq-employer', 'faq-time'] },
          { type: 'cta', h2: 'Need people for the season?', body: 'Tell us roles, numbers and dates.', primary: bookEn, secondary: { label: 'EU posting and A1 explained', to: 'compliance-posting' } },
        ],
      },
    },
  },

  {
    id: 'verified',
    template: 'T03 Standard',
    parent: 'how-it-works',
    schema: 'article',
    content: {
      en: {
        path: 'how-it-works/backskill-verified',
        crumb: 'BackSkill Verified',
        title: 'BackSkill Verified: How We Check Every Candidate',
        description: 'Four checks before you see a candidate: credentials at source, practical skills test, two reference calls, CEFR language test. Read the standard.',
        blocks: [
          { type: 'hero', h1: 'BackSkill Verified: four checks before you see a candidate', lead: 'The standard every dossier meets. Each check is documented, dated and shown on the dossier.' },
          { type: 'text', h2: 'Check 1: credentials verified at source', body: ['Diplomas, licences and transcripts are confirmed with the issuing institution or register, plus a recognition pre-check for your market.'] },
          { type: 'text', h2: 'Check 2: a practical skills test for the role', body: ['Clinical scenarios for nurses, a cooking test for chefs, a driving and vehicle-check assessment for drivers, a trade test for electricians and welders. Practitioners assess, and the result is recorded in the dossier.'] },
          { type: 'text', h2: 'Check 3: two reference calls', body: ['We call two former supervisors ourselves, with a structured set of questions.'] },
          { type: 'text', h2: 'Check 4: language rated on the CEFR scale', body: ['Tested by an accredited provider. The level and test date appear on the dossier.'] },
          { type: 'dossiers', h2: 'What a dossier contains', body: 'Profile, check results, availability, salary expectations and a short video introduction.', note: 'Illustration with anonymised sample data.' },
          { type: 'text', h2: 'Who decides', body: ['Our assessors document the results, and you make the hiring decision. No automated ranking decides who you see.'] },
          { type: 'cta', h2: 'Get three verified dossiers', body: 'Start with a 20-minute call.', primary: bookEn },
        ],
      },
    },
  },

  {
    id: 'onboard',
    template: 'T03 Feature',
    parent: 'how-it-works',
    schema: 'service',
    content: {
      en: {
        path: 'how-it-works/onboarding',
        crumb: 'Onboarding',
        title: 'Onboarding International Hires Before Day One',
        description: 'Your SOPs and safety rules become short job-language courses your new hire completes before arrival. Track progress per person, before and after.',
        blocks: [
          { type: 'hero', h1: 'Job-ready before day one', lead: 'BackSkill Onboard turns your own documents into short courses in the job language, completed on a phone before arrival.' },
          { type: 'text', h2: 'Your documents become their first training', body: ['Upload handbooks, SOPs, hygiene and safety rules. Within days they become short courses with quizzes in the local job language.'] },
          { type: 'list', h2: 'Job language, not textbook language', items: ['Handover phrases and documentation on a ward', 'Kitchen calls during service and HACCP rules', 'Loading instructions and safety checks at the dock', 'Site safety briefings for trades'] },
          { type: 'text', h2: 'Progress you can see', body: ['Completion and quiz results per hire, before and after arrival.'] },
          { type: 'text', h2: 'Included in every direct hire', body: ['No extra licence and no LMS project.'] },
          { type: 'cta', h2: 'See it with your own documents', body: 'Bring one SOP to the call and we show you the course.', primary: bookEn },
        ],
      },
    },
  },
]
