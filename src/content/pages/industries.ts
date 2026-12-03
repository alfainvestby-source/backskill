import type { Block, Page } from '../types'

const bookEn = { label: 'Book a call', to: 'book' }
const bookDe = { label: 'Gespräch buchen', to: 'book' }
const bookSv = { label: 'Boka samtal', to: 'book' }

export const industryPages: Page[] = [
  {
    id: 'industries',
    template: 'T04 Hub',
    parent: 'home',
    schema: 'collection',
    content: {
      en: {
        path: 'industries',
        crumb: 'Industries',
        title: 'Skilled Workers from Abroad by Industry | BackSkill',
        description: 'Healthcare, hospitality, logistics and skilled trades: see the roles we recruit, the typical timeline and the rules that apply in your market.',
        blocks: [
          { type: 'hero', h1: 'Skilled workers for the industries that keep Europe running', lead: 'Four industries, each with roles we recruit every week and checks designed for the job.' },
          { type: 'cards', h2: 'Choose your industry', items: [
            { title: 'Healthcare & care', text: 'Registered nurses, care assistants, specialist nurses.', to: 'industry-healthcare' },
            { title: 'Hospitality & kitchens', text: 'Chefs, cooks, kitchen teams.', to: 'industry-hospitality' },
            { title: 'Transport & logistics', text: 'CE truck drivers, bus drivers, warehouse teams.', to: 'industry-logistics' },
            { title: 'Construction & skilled trades', text: 'Electricians, welders, CNC and mechatronics.', to: 'industry-trades' },
          ] },
          { type: 'cards', h2: 'Roles we recruit most', items: [
            { title: 'Registered nurses', text: 'B2 tested, recognition handled.', to: 'role-nurses' },
            { title: 'Care assistants', text: 'For care homes and home care.', to: 'role-care-assistants' },
            { title: 'Chefs & cooks', text: 'Tested at the stove.', to: 'role-chefs' },
            { title: 'Truck drivers (CE)', text: 'Licence conversion and Code 95.', to: 'role-truck-drivers' },
            { title: 'Electricians', text: 'Trade-tested, local rules checked.', to: 'role-electricians' },
            { title: 'Welders', text: 'Certificates checked against ISO 9606.', to: 'role-welders' },
          ] },
          { type: 'cta', h2: 'Not sure where your role fits?', body: 'Tell us what you need and we will say honestly whether we can deliver it.', primary: bookEn },
        ],
      },
    },
  },
  {
    id: 'industry-healthcare',
    template: 'T04 Industry',
    parent: 'industries',
    schema: 'service',
    content: {
      en: {
        path: 'industries/healthcare',
        crumb: 'Healthcare & care',
        title: 'International Nurses & Care Staff for Europe | BackSkill',
        description: 'Registered nurses and care assistants with tested language skills, recognition handled, onboarding before arrival. For hospitals, care homes and home care.',
        blocks: [
          { type: 'hero', h1: 'Nurses and care staff who stay on your ward', lead: 'For hospitals, care homes and home-care services in DACH and the Nordics: registered nurses and care assistants, language tested, recognition and visa handled.', primary: bookEn },
          { type: 'cards', h2: 'Roles we recruit in care', items: [
            { title: 'Registered nurses', text: 'Bachelor’s or 3-year diploma, B2 tested.', to: 'role-nurses' },
            { title: 'Care assistants', text: 'For care homes and home care.', to: 'role-care-assistants' },
            { title: 'Specialist nurses', text: 'ICU, operating theatre, paediatrics: on request.' },
          ] },
          { type: 'compare', h2: 'For hospitals, care homes and home care', head: ['', 'Hospitals', 'Care homes', 'Home care'], rows: [
            ['Main need', 'Specialist wards covered', 'Stable teams, refinancing', 'Driving licence, confidence on solo visits'],
            ['Typical roles', 'Registered and specialist nurses', 'Nurses and care assistants', 'Nurses and care assistants with licence'],
            ['What we add', 'Clinical scenario test', 'Refinancing guidance', 'Driving check and solo-visit training'],
          ] },
          { type: 'text', h2: 'Recognition, step by step', body: ['In Germany, the competent state authority checks the qualification and usually issues a deficit notice. The nurse starts as a care assistant and completes an adaptation course or a knowledge test. In Sweden, Socialstyrelsen issues the licence after language and knowledge requirements are met. We plan the path for your market before you sign.'] },
          { type: 'text', h2: 'Language that works on the ward', body: ['B2 is tested before the interview. Ward-language modules built from your own handover and documentation standards follow before arrival.'] },
          { type: 'text', h2: 'Costs and refinancing', body: ['Fee range for regulated care roles: {{fee_range_care_regulated}}. In Germany, long-term care facilities may be able to refinance recruitment costs through their care-rate negotiations; the rules differ by state.'] },
          { type: 'faq', h2: 'Questions from care leaders', ids: ['faq-time', 'faq-language', 'faq-recognition', 'faq-guarantee'] },
          { type: 'cta', h2: 'Get three nurse dossiers', body: 'Tell us your wards, numbers and start window.', primary: bookEn },
        ],
      },
      de: {
        path: 'branchen/pflege',
        crumb: 'Pflege & Gesundheit',
        title: 'Pflegekräfte aus dem Ausland für Klinik & Pflege | BackSkill',
        description: 'Pflegefachkräfte und Pflegehilfskräfte mit geprüftem Deutsch, Anerkennung begleitet, Onboarding vor Einreise. Für Klinik, Pflegeheim und ambulant.',
        blocks: [
          { type: 'hero', h1: 'Pflegekräfte aus dem Ausland, die auf Ihrer Station bleiben', lead: 'Für Kliniken, stationäre Pflege und ambulante Dienste: Pflegefachkräfte und Pflegehilfskräfte mit geprüftem Deutsch. Wir übernehmen Anerkennung, Visum und Einarbeitung.', primary: bookDe },
          { type: 'cards', h2: 'Diese Pflegeberufe vermitteln wir', items: [
            { title: 'Pflegefachkräfte', text: 'Bachelor oder dreijährige Ausbildung, B2 geprüft.', to: 'role-nurses' },
            { title: 'Pflegehilfskräfte', text: 'Für stationäre und ambulante Pflege.' },
            { title: 'Fachpflege', text: 'Intensiv, OP, Pädiatrie: auf Anfrage.' },
          ] },
          { type: 'compare', h2: 'Für Klinik, stationäre Pflege und ambulanten Dienst', head: ['', 'Klinik', 'Stationäre Pflege', 'Ambulanter Dienst'], rows: [
            ['Hauptbedarf', 'Fachbereiche besetzen', 'Stabile Teams, Refinanzierung', 'Führerschein, Sicherheit bei Einzeleinsätzen'],
            ['Typische Berufe', 'Pflegefachkräfte und Fachpflege', 'Pflegefach- und Pflegehilfskräfte', 'Pflegekräfte mit Führerschein'],
            ['Was wir beitragen', 'Klinisches Fallgespräch', 'Hinweise zur Refinanzierung', 'Fahrprüfung und Training für Einzeleinsätze'],
          ] },
          { type: 'text', h2: 'Anerkennung Schritt für Schritt', body: ['Die zuständige Landesbehörde prüft die Qualifikation und erteilt meist einen Defizitbescheid. Die Pflegekraft beginnt als Pflegehilfskraft und absolviert parallel einen Anpassungslehrgang oder eine Kenntnisprüfung. Wir planen den Weg vor Vertragsunterzeichnung.'] },
          { type: 'text', h2: 'Deutsch, das auf Station funktioniert', body: ['B2 wird vor dem Interview geprüft. Vor der Einreise folgen Fachsprach-Module aus Ihren eigenen Übergabe- und Dokumentationsstandards.'] },
          { type: 'text', h2: 'Kosten und Refinanzierung', body: ['Kostenrahmen für reglementierte Pflegeberufe: {{fee_range_care_regulated}}. Einrichtungen der Langzeitpflege können Anwerbekosten je nach Bundesland über die Pflegesatzverhandlung (§ 75 SGB XI) refinanzieren.'] },
          { type: 'faq', h2: 'Fragen von Pflegedirektionen und Heimleitungen', ids: ['faq-time', 'faq-language', 'faq-recognition', 'faq-guarantee'] },
          { type: 'cta', h2: 'Drei Dossiers für Pflegefachkräfte anfordern', body: 'Nennen Sie uns Stationen, Anzahl und Startzeitraum.', primary: bookDe },
        ],
      },
    },
  },
  industry('industry-hospitality', 'industries/hospitality', 'Hospitality & kitchens', 'Chefs & Hospitality Staff from Abroad | BackSkill',
    'Chefs, cooks and kitchen staff with a recorded practical cooking test. Permanent hires, or fast EU Bridge secondments for the season peak.',
    'A kitchen brigade you can plan the season around',
    'Chefs, cooks and kitchen teams for restaurants, hotels and caterers, tested at the stove before you meet them.',
    [
      { type: 'cards', h2: 'Roles', items: [
        { title: 'Chefs & cooks', text: 'Chefs de partie, cooks, sous chefs.', to: 'role-chefs' },
        { title: 'Kitchen assistants', text: 'Prep, dishwashing, kitchen support.' },
        { title: 'Housekeeping', text: 'Hotel rooms and public areas.' },
      ] },
      { type: 'text', h2: 'Tested at the stove, not on paper', body: ['A practical cooking test, assessed by a chef and recorded on video for your review.'] },
      { type: 'text', h2: 'The season in weeks: Bridge', body: ['EU chefs on secondment for the peak, with the option to hire them directly afterwards.'] },
      { type: 'faq', h2: 'Questions from kitchens and hotels', ids: ['faq-time', 'faq-language', 'faq-cost'] },
    ]),
  industry('industry-logistics', 'industries/logistics', 'Transport & logistics', 'Truck Drivers & Logistics Staff from Abroad | BackSkill',
    'CE drivers, bus drivers and warehouse operatives, with licence conversion and Code 95 handled. Start with a pilot of 3–5 drivers, then scale up.',
    'Drivers and warehouse teams that keep your routes running',
    'CE truck drivers, bus drivers and warehouse operatives with a driving assessment, licence conversion and professional qualification planned for your market.',
    [
      { type: 'cards', h2: 'Roles', items: [
        { title: 'Truck drivers (CE)', text: 'Licence conversion and Code 95.', to: 'role-truck-drivers' },
        { title: 'Bus drivers (D)', text: 'For public and private operators.' },
        { title: 'Warehouse & forklift', text: 'Operatives with safety training.' },
      ] },
      { type: 'text', h2: 'Licence conversion and Code 95', body: ['Which licences can be exchanged, which need a test, and how the professional-driver qualification (Code 95) is completed depends on the licence country and your market. We plan it per driver.'] },
      { type: 'text', h2: 'Pilot first, then scale', body: ['Start with 3–5 drivers, measure, then plan quarterly cohorts.'] },
      { type: 'faq', h2: 'Questions from fleet managers', ids: ['faq-time', 'faq-language', 'faq-guarantee'] },
    ]),
  industry('industry-trades', 'industries/skilled-trades', 'Construction & skilled trades', 'Electricians, Welders & Tradespeople from Abroad',
    'Trade-tested electricians, welders, CNC operators and mechatronics technicians, with certificates checked against the rules in your market.',
    'Trade-tested skilled workers for your backlog',
    'Electricians, welders, CNC operators and mechatronics technicians with a practical trade test and certificates checked against local rules.',
    [
      { type: 'cards', h2: 'Roles', items: [
        { title: 'Electricians', text: 'Trade test, local authorisation planned.', to: 'role-electricians' },
        { title: 'Welders', text: 'ISO 9606 certificates checked.', to: 'role-welders' },
        { title: 'CNC & mechatronics', text: 'Industrial mechanics and technicians.' },
      ] },
      { type: 'text', h2: 'Certificates that count locally', body: ['Welding certificates, electrical authorisations and safety cards differ by market. We check them before the interview and plan any top-up training.'] },
      { type: 'text', h2: 'Cheaper than temp labour?', body: ['Usually, over 24 months. Check it with your own figures in the cost calculator.'] },
      { type: 'faq', h2: 'Questions from workshops and plants', ids: ['faq-time', 'faq-temp', 'faq-guarantee'] },
    ]),
]

function industry(id: string, path: string, crumb: string, title: string, description: string, h1: string, lead: string, blocks: Block[]): Page {
  return {
    id, template: 'T04 Industry', parent: 'industries', schema: 'service',
    content: { en: { path, crumb, title, description, blocks: [
      { type: 'hero', h1, lead, primary: bookEn },
      ...blocks,
      { type: 'cta', h2: 'Tell us the roles and numbers', body: 'We reply with a plan, timeline and cost for your market.', primary: bookEn },
    ] } },
  }
}

// ---------------------------------------------------------------- roles
interface RoleSpec { id: string; slug: string; crumb: string; title: string; description: string; h1: string; lead: string; meet: string; timeline: string; licence: [string, string]; test: string; fee: string; parent: string }

function role(r: RoleSpec): Page {
  return {
    id: r.id, template: 'T05 Role', parent: r.parent, schema: 'service',
    content: { en: { path: `roles/${r.slug}`, crumb: r.crumb, title: r.title, description: r.description, blocks: [
      { type: 'hero', h1: r.h1, lead: r.lead, primary: bookEn },
      { type: 'dossiers', h2: 'Who you meet in the interview', body: r.meet, note: 'Illustration with anonymised sample data.' },
      { type: 'text', h2: 'How long it takes', body: [r.timeline] },
      { type: 'text', h2: r.licence[0], body: [r.licence[1]] },
      { type: 'text', h2: 'Tested before you meet them', body: [r.test] },
      { type: 'text', h2: 'Cost', body: [`Fee range: ${r.fee}. Paid in milestones, with {{guarantee_months}} replacement guarantee.`] },
      { type: 'faq', h2: 'Questions employers ask', ids: ['faq-time', 'faq-language', 'faq-guarantee'] },
      { type: 'cta', h2: 'Get three dossiers', body: 'Tell us numbers, site and start window.', primary: bookEn },
    ] } },
  }
}

export const rolePages: Page[] = [
  {
    id: 'role-nurses', template: 'T05 Role', parent: 'industry-healthcare', schema: 'service',
    content: {
      en: { path: 'roles/registered-nurses', crumb: 'Registered nurses', title: 'Hire Nurses from Abroad: B2 & Recognition | BackSkill',
        description: 'Registered nurses with B2 tested before interview, recognition and visa handled, ward-language onboarding. See the timeline and costs for your market.',
        blocks: [
          { type: 'hero', h1: 'Registered nurses from abroad, B2 tested and recognition-ready', lead: 'Experienced nurses with certified language skills, a clinical scenario assessment and a recognition plan for your market before you sign.', primary: bookEn },
          { type: 'dossiers', h2: 'Who you meet in the interview', body: 'Nurses with a bachelor’s degree or 3-year diploma and at least {{min_years_nurse}} years’ experience, B2 tested in the local language, a clinical scenario assessment and two reference calls.', note: 'Illustration with anonymised sample data.' },
          { type: 'steps', h2: 'How long it takes, step by step', steps: [
            { label: 'Brief to dossiers', description: '{{dossier_days}} working days.' },
            { label: 'Offer to first day', description: 'Typically {{ttf_nurse}}, depending on market and source country.' },
            { label: 'Working during recognition', description: 'In Germany the nurse works as a care assistant until recognition.' },
            { label: 'Full recognition', description: 'Typically {{recognition_months}} after arrival.' },
          ] },
          { type: 'text', h2: 'Language: B2 tested, ward language trained', body: ['Certified B2 before the interview, then modules on handovers, documentation and patient communication built from your own standards.'] },
          { type: 'text', h2: 'Recognition and visa handled', body: ['We file with the competent authority, track the deficit notice and book the adaptation course or knowledge test. In Germany the visa runs through the accelerated skilled-worker procedure where available.'] },
          { type: 'text', h2: 'Cost and refinancing', body: ['Fee range for registered nurses: {{fee_range_care_regulated}}. Ask about refinancing in your state or region.'] },
          { type: 'faq', h2: 'Questions from care leaders', ids: ['faq-time', 'faq-language', 'faq-recognition', 'faq-guarantee'] },
          { type: 'cta', h2: 'Get three nurse dossiers', body: 'Tell us your wards, numbers and start window.', primary: bookEn },
        ] },
      de: { path: 'berufe/pflegefachkraefte', crumb: 'Pflegefachkräfte', title: 'Pflegefachkräfte aus dem Ausland: B2 & Anerkennung',
        description: 'Pflegefachkräfte mit geprüftem B2 vor dem Interview. Anerkennung und Visum begleitet, Fachsprach-Onboarding. Zeitplan und Kosten für Ihr Bundesland.',
        blocks: [
          { type: 'hero', h1: 'Pflegefachkräfte aus dem Ausland, mit B2 geprüft und bereit zur Anerkennung', lead: 'Erfahrene Pflegefachkräfte mit zertifiziertem Deutsch, klinischem Fallgespräch und einem Anerkennungsplan für Ihr Bundesland – bevor Sie unterschreiben.', primary: bookDe },
          { type: 'dossiers', h2: 'Wen Sie im Interview kennenlernen', body: 'Pflegefachkräfte mit Bachelor oder dreijähriger Ausbildung, mindestens {{min_years_nurse}} Jahre Berufserfahrung, B2 geprüft, mit klinischem Fallgespräch und zwei Referenzgesprächen.', note: 'Darstellung mit anonymisierten Beispieldaten.' },
          { type: 'steps', h2: 'Wie lange es dauert', steps: [
            { label: 'Auftrag bis Dossiers', description: '{{dossier_days}} Werktage.' },
            { label: 'Zusage bis erster Arbeitstag', description: 'In der Regel {{ttf_nurse}}, je nach Herkunftsland.' },
            { label: 'Arbeiten während der Anerkennung', description: 'Bis zur Anerkennung arbeitet die Pflegekraft als Pflegehilfskraft.' },
            { label: 'Volle Anerkennung', description: 'In der Regel {{recognition_months}} nach Einreise.' },
          ] },
          { type: 'text', h2: 'Deutsch: B2 geprüft, Fachsprache trainiert', body: ['Zertifiziertes B2 vor dem Interview, danach Module zu Übergabe, Dokumentation und Patientengespräch aus Ihren eigenen Standards.'] },
          { type: 'text', h2: 'Anerkennung und Visum übernommen', body: ['Antrag bei der zuständigen Behörde, Defizitbescheid, Anpassungslehrgang oder Kenntnisprüfung, Visum über das beschleunigte Fachkräfteverfahren (§ 81a AufenthG).'] },
          { type: 'text', h2: 'Kosten und Refinanzierung', body: ['Kostenrahmen Pflegefachkraft: {{fee_range_care_regulated}}. Refinanzierung je nach Bundesland, z. B. über die Pflegesatzverhandlung.'] },
          { type: 'faq', h2: 'Fragen von Pflegedirektionen', ids: ['faq-time', 'faq-language', 'faq-recognition', 'faq-guarantee'] },
          { type: 'cta', h2: 'Drei Dossiers anfordern', body: 'Nennen Sie uns Stationen, Anzahl und Startzeitraum.', primary: bookDe },
        ] },
      sv: { path: 'yrken/sjukskoterskor', crumb: 'Sjuksköterskor', title: 'Sjuksköterskor från utlandet med legitimation | BackSkill',
        description: 'Sjuksköterskor med testad svenska före intervju. Vi sköter legitimationen hos Socialstyrelsen och arbetstillståndet. Se tidsplan och kostnad.',
        blocks: [
          { type: 'hero', h1: 'Sjuksköterskor från utlandet, språktestade och redo för legitimation', lead: 'Erfarna sjuksköterskor med testad svenska, kliniskt fallsamtal och en plan för legitimation innan ni skriver på.', primary: bookSv },
          { type: 'dossiers', h2: 'Vem du möter på intervjun', body: 'Sjuksköterskor med kandidatexamen eller treårig utbildning, minst {{min_years_nurse}} års erfarenhet, språktestade, med kliniskt fallsamtal och två referenssamtal.', note: 'Illustration med anonymiserade exempeldata.' },
          { type: 'text', h2: 'Legitimation via Socialstyrelsen', body: ['Vi sköter ansökan till Socialstyrelsen och planerar språk- och kunskapsprov samt eventuell kompletterande utbildning.'] },
          { type: 'text', h2: 'Kostnad', body: ['Prisintervall: {{fee_range_care_regulated}}. Betalning kopplad till milstolpar.'] },
          { type: 'faq', h2: 'Vanliga frågor', ids: ['faq-time', 'faq-language', 'faq-recognition', 'faq-guarantee'] },
          { type: 'cta', h2: 'Få tre profiler', body: 'Berätta om avdelningar, antal och startdatum.', primary: bookSv },
        ] },
    },
  },
  role({ id: 'role-care-assistants', slug: 'care-assistants', parent: 'industry-healthcare', crumb: 'Care assistants', title: 'Hire Care Assistants from Abroad | BackSkill',
    description: 'Care assistants for care homes and home care: language tested, practical care assessment, onboarding in your care standards before arrival.',
    h1: 'Care assistants from abroad for care homes and home care', lead: 'Experienced care assistants with tested language skills and a practical care assessment.',
    meet: 'Care assistants with formal training or documented experience in elderly care, language tested, with a practical care assessment and two reference calls.',
    timeline: 'From brief to dossiers in {{dossier_days}} working days. Arrival depends on market, source country and whether the role is regulated in your country.',
    licence: ['Rules for care assistant roles', 'Some markets regulate assistant roles (in Sweden, undersköterska is a protected title). We check the requirements for your market before the search starts.'],
    test: 'A practical care assessment on personal care, mobility and safety, plus documentation basics in the local language.', fee: '{{fee_range_care_assistant}}' }),
  role({ id: 'role-chefs', slug: 'chefs', parent: 'industry-hospitality', crumb: 'Chefs & cooks', title: 'Hire Chefs & Cooks from Abroad | BackSkill',
    description: 'Chefs and cooks with a recorded practical cooking test, references called and paperwork handled. Permanent hire or EU Bridge for the season.',
    h1: 'Chefs and cooks from abroad, tested at the stove', lead: 'Chefs de partie, cooks and sous chefs with a recorded cooking test you can watch before the interview.',
    meet: 'Cooks and chefs with professional experience in à la carte, banqueting or production kitchens, a recorded cooking test and two reference calls.',
    timeline: 'Dossiers in {{dossier_days}} working days. EU chefs via Bridge can start within {{ttf_bridge}}; third-country hires take longer because of permits.',
    licence: ['Permits and hygiene rules', 'We handle work permits and visas and make sure hygiene training (e.g. HACCP) is in place before the first shift.'],
    test: 'A practical cooking test assessed by a chef: knife skills, mise en place, a set dish and plating under time pressure.', fee: '{{fee_range_hospitality}}' }),
  role({ id: 'role-truck-drivers', slug: 'truck-drivers', parent: 'industry-logistics', crumb: 'Truck drivers (CE)', title: 'Hire CE Truck Drivers from Abroad | BackSkill',
    description: 'CE truck drivers with a driving assessment, licence conversion and Code 95 planned for your market. Start with a pilot of 3–5 drivers.',
    h1: 'CE truck drivers from abroad, assessed behind the wheel', lead: 'Experienced CE drivers with a driving and vehicle-check assessment and a licence plan for your market.',
    meet: 'Drivers with a CE licence and documented years of professional driving, a driving and vehicle-check assessment, and two reference calls.',
    timeline: 'Dossiers in {{dossier_days}} working days. Time to the first route depends on licence conversion and the professional qualification in your market.',
    licence: ['Licence conversion and Code 95', 'Depending on the licence country, the licence can be exchanged or needs a test, and the professional-driver qualification (Code 95) may need to be completed locally. We plan and book it.'],
    test: 'A driving assessment, a vehicle check, load securing and a tachograph basics check.', fee: '{{fee_range_logistics}}' }),
  role({ id: 'role-electricians', slug: 'electricians', parent: 'industry-trades', crumb: 'Electricians', title: 'Hire Electricians from Abroad | BackSkill',
    description: 'Trade-tested electricians with qualifications checked against the rules in your market, safety training planned and onboarding before arrival.',
    h1: 'Electricians from abroad, trade-tested before you meet them', lead: 'Qualified electricians with a practical trade test and a plan for local authorisation.',
    meet: 'Electricians with a vocational qualification and documented experience in installation or industry, a practical trade test and two reference calls.',
    timeline: 'Dossiers in {{dossier_days}} working days. Arrival depends on market, source country and recognition of the qualification.',
    licence: ['Qualifications and authorisation', 'Electrical work is regulated in most markets. We check whether recognition or local authorisation is needed and plan it before the search.'],
    test: 'A practical trade test on installation, testing and safety, assessed by a qualified electrician.', fee: '{{fee_range_trades}}' }),
  role({ id: 'role-welders', slug: 'welders', parent: 'industry-trades', crumb: 'Welders', title: 'Hire Welders from Abroad: ISO 9606 | BackSkill',
    description: 'Welders with certificates checked against ISO 9606, a practical welding test and paperwork handled. For workshops, shipyards and plants.',
    h1: 'Welders from abroad with certificates that count', lead: 'Experienced welders with a practical test and certificates checked against ISO 9606 and your process requirements.',
    meet: 'Welders with documented experience in the processes you need (e.g. MIG/MAG, TIG, MMA), valid certificates and two reference calls.',
    timeline: 'Dossiers in {{dossier_days}} working days. Certificates can be re-tested locally where needed.',
    licence: ['Certificates: ISO 9606 and local rules', 'We check certificates and their validity, and organise re-qualification where your customer or market requires it.'],
    test: 'A practical welding test in your process and position, assessed by a certified inspector.', fee: '{{fee_range_trades}}' }),
]
