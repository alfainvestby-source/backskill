import type { Page } from '../types'

const bookEn = { label: 'Book a call', to: 'book' }
const bookDe = { label: 'Gespräch buchen', to: 'book' }
const verify = 'Authority names and procedures change. BackSkill reviews this page regularly; check the official source for your case.'

export const compliancePages: Page[] = [
  {
    id: 'compliance', template: 'T08 Hub', parent: 'home', schema: 'collection',
    content: {
      en: { path: 'compliance', crumb: 'Compliance', title: 'Recognition, Work Permits & Posting Rules | BackSkill',
        description: 'The rules for hiring skilled workers from abroad in DACH, the Nordics and the Baltics: recognition, permits, visas, EU posting and A1, explained clearly.',
        blocks: [
          { type: 'hero', h1: 'The rules of international hiring, market by market', lead: 'What applies when you hire a skilled worker from abroad, and what BackSkill takes off your desk.' },
          { type: 'cards', h2: 'Topics', items: [
            { title: 'Recognition of qualifications', text: 'Which roles need it, who decides, how long it takes.', to: 'compliance-recognition' },
            { title: 'Work permits & visas', text: 'Permit routes per market.', to: 'compliance-permits' },
            { title: 'EU posting & A1', text: 'Secondment rules and notices.', to: 'compliance-posting' },
            { title: 'Fair recruitment', text: 'Employer pays, always.', to: 'fair-recruitment' },
          ] },
          { type: 'cta', h2: 'Questions about your case?', body: 'We check the rules for your role and market on the first call.', primary: bookEn },
        ] },
    },
  },
  {
    id: 'compliance-recognition', template: 'T08 Topic', parent: 'compliance', schema: 'article',
    content: {
      en: { path: 'compliance/recognition', crumb: 'Recognition', title: 'Recognition of Foreign Qualifications | BackSkill',
        description: 'Which professions need recognition, which authority decides in each market, and what employees can do while recognition is still in progress.',
        blocks: [
          { type: 'hero', h1: 'Recognition of foreign qualifications: how it works in your market', lead: 'Regulated professions need a decision from the competent authority before full practice. We prepare and track the file.' },
          { type: 'text', h2: 'Which professions need recognition', body: ['Regulated professions, such as nurses, physiotherapists and some trades, need recognition before working in full. Non-regulated roles need no formal recognition, but recognition can still improve pay and visa options.'] },
          { type: 'facts', h2: 'Who decides for nursing in each market', rows: [
            ['Germany', 'The competent authority of the federal state'],
            ['Austria', 'Recognition or Nostrifikation for health professions'],
            ['Switzerland', 'Swiss Red Cross (SRK)'],
            ['Sweden', 'Socialstyrelsen (National Board of Health and Welfare)'],
            ['Norway', 'Helsedirektoratet (Norwegian Directorate of Health)'],
            ['Denmark', 'Styrelsen for Patientsikkerhed (Danish Patient Safety Authority)'],
            ['Finland', 'Valvira'],
            ['Estonia', 'Terviseamet (Health Board)'],
          ], note: verify },
          { type: 'text', h2: 'Working while recognition is in progress', body: ['In Germany, a nurse can work as a care assistant while completing the compensation measure. The rules differ in other markets, and we plan the period with you.'] },
          { type: 'compare', h2: 'Adaptation course or knowledge test', head: ['', 'Adaptation course', 'Knowledge test'], rows: [
            ['What it is', 'Supervised practice period with assessment', 'Oral and practical exam'],
            ['Suits', 'Candidates who learn best in practice', 'Candidates with strong theory and exam experience'],
            ['Effect on the employer', 'Longer supervision on the ward', 'Exam preparation time'],
          ] },
          { type: 'faq', h2: 'Questions about recognition', ids: ['faq-recognition', 'faq-time'] },
          { type: 'cta', h2: 'Plan the recognition path for your hires', body: 'We map it for your market and roles before you sign.', primary: bookEn },
        ] },
      de: { path: 'recht-anerkennung/anerkennung', crumb: 'Anerkennung', title: 'Anerkennung ausländischer Abschlüsse: Ablauf & Dauer',
        description: 'Welche Berufe eine Anerkennung brauchen, wer zuständig ist, wie lange es dauert und was Fachkräfte bis zur Anerkennung tun dürfen. Je Land erklärt.',
        blocks: [
          { type: 'hero', h1: 'Anerkennung ausländischer Berufsabschlüsse: so läuft es in Ihrem Land', lead: 'Reglementierte Berufe brauchen eine Entscheidung der zuständigen Behörde. Wir bereiten den Antrag vor und überwachen ihn.' },
          { type: 'text', h2: 'Welche Berufe eine Anerkennung brauchen', body: ['Reglementierte Berufe wie Pflegefachkräfte, Physiotherapeuten und einige Handwerksberufe brauchen eine Anerkennung, bevor sie voll ausgeübt werden dürfen. Nicht reglementierte Berufe brauchen keine formale Anerkennung; sie kann aber Gehalt und Aufenthaltsoptionen verbessern.'] },
          { type: 'facts', h2: 'Zuständig für die Pflege', rows: [
            ['Deutschland', 'Die zuständige Behörde des Bundeslandes'],
            ['Österreich', 'Anerkennung bzw. Nostrifikation für Gesundheitsberufe'],
            ['Schweiz', 'Schweizerisches Rotes Kreuz (SRK)'],
            ['Schweden', 'Socialstyrelsen'],
          ], note: 'Zuständigkeiten und Verfahren ändern sich. Wir prüfen diese Seite regelmäßig; maßgeblich ist die offizielle Quelle.' },
          { type: 'text', h2: 'Arbeiten während der Anerkennung', body: ['In Deutschland kann eine Pflegekraft während der Ausgleichsmaßnahme als Pflegehilfskraft arbeiten. Wir planen diesen Zeitraum mit Ihnen.'] },
          { type: 'compare', h2: 'Anpassungslehrgang oder Kenntnisprüfung', head: ['', 'Anpassungslehrgang', 'Kenntnisprüfung'], rows: [
            ['Was es ist', 'Begleitete Praxisphase mit Abschlussgespräch', 'Mündliche und praktische Prüfung'],
            ['Passt zu', 'Fachkräften, die in der Praxis am besten lernen', 'Fachkräften mit starker Theorie und Prüfungserfahrung'],
            ['Für Sie als Arbeitgeber', 'Längere Anleitung auf Station', 'Zeit für die Prüfungsvorbereitung'],
          ] },
          { type: 'faq', h2: 'Fragen zur Anerkennung', ids: ['faq-recognition', 'faq-time'] },
          { type: 'cta', h2: 'Den Anerkennungsweg planen', body: 'Wir planen ihn für Ihr Bundesland und Ihre Berufe, bevor Sie unterschreiben.', primary: bookDe },
        ] },
    },
  },
  {
    id: 'compliance-permits', template: 'T08 Topic', parent: 'compliance', schema: 'article',
    content: {
      en: { path: 'compliance/work-permits-visas', crumb: 'Work permits & visas', title: 'Work Permits & Visas for Skilled Workers | BackSkill',
        description: 'Permit routes for skilled workers from outside the EU in DACH, the Nordics and the Baltics, and what BackSkill handles for you along the way.',
        blocks: [
          { type: 'hero', h1: 'Work permits and visas for skilled workers', lead: 'Each market has its own routes. We choose the right one per candidate and handle the file.' },
          { type: 'facts', h2: 'Main routes per market', rows: [
            ['Germany', 'Skilled-worker visa, EU Blue Card, accelerated skilled-worker procedure'],
            ['Austria', 'Red-White-Red Card'],
            ['Switzerland', 'Free movement for EU/EFTA; tight quotas for third countries'],
            ['Sweden', 'Work permit with a salary threshold'],
            ['Norway', 'Skilled-worker residence permit'],
            ['Denmark', 'Positive list and pay limit schemes'],
            ['Finland', 'Residence permit for work'],
            ['Estonia, Latvia, Lithuania', 'National registration, quota and shortage-list schemes'],
          ], note: verify },
          { type: 'text', h2: 'Family members', body: ['Most routes allow family reunification. We include spouses and children in the plan and timeline when needed.'] },
          { type: 'faq', h2: 'Questions about permits', ids: ['faq-time', 'faq-markets'] },
          { type: 'cta', h2: 'Find the right route for your hires', body: 'We check it for your market and source countries.', primary: bookEn },
        ] },
    },
  },
  {
    id: 'compliance-posting', template: 'T08 Topic', parent: 'compliance', schema: 'article',
    content: {
      en: { path: 'compliance/eu-posting-a1', crumb: 'EU posting & A1', title: 'EU Posting of Workers & A1 Certificate Explained | BackSkill',
        description: 'When posting applies, what the A1 certificate covers, which notice to file in each country, and which local pay and working-time rules apply.',
        blocks: [
          { type: 'hero', h1: 'EU posting and the A1 certificate, explained', lead: 'Posting lets an EU employer send its own staff to work in another EU/EEA country for a limited time. It is how BackSkill Bridge works.' },
          { type: 'text', h2: 'What posting is and is not', body: ['Posting is a temporary assignment of an employee by their EU employer to another member state. It is not a permanent move, and it is not a way around local pay rules: the host country’s core terms, such as minimum pay and working time, apply.'] },
          { type: 'text', h2: 'The A1 certificate', body: ['The A1 certificate confirms that the worker stays in the social security system of the sending country during the posting.'] },
          { type: 'facts', h2: 'Posting notices by country', rows: [
            ['Germany', 'Online notification to customs (Zoll)'],
            ['Austria', 'Notification to the central coordination office (ZKO)'],
            ['Switzerland', 'Online notification procedure'],
            ['Sweden', 'Notification to Arbetsmiljöverket'],
            ['Denmark', 'RUT register'],
            ['Finland', 'Notification to the occupational safety authority'],
            ['Estonia, Latvia, Lithuania', 'Notification to the labour inspectorate'],
          ], note: verify },
          { type: 'cta', h2: 'Need EU skilled workers within weeks?', body: 'BackSkill Bridge handles A1 and notices for you.', primary: { label: 'See Bridge', to: 'bridge' } },
        ] },
    },
  },
  {
    id: 'fair-recruitment', template: 'T15 Trust', parent: 'compliance', schema: 'article',
    content: {
      en: { path: 'compliance/fair-recruitment', crumb: 'Fair recruitment', title: 'Fair Recruitment Policy: Employer Pays, Always | BackSkill',
        description: 'No fees for candidates, written contracts in their language, ethical source countries and a public complaints procedure anyone can use.',
        blocks: [
          { type: 'hero', h1: 'Fair recruitment: the employer pays, always', lead: 'People who move countries for work deserve a fair process. These rules apply to every BackSkill placement.' },
          { type: 'list', h2: 'Our principles', items: ['Candidates never pay recruitment fees (employer pays)', 'Written contracts in the candidate’s language before departure', 'No retention of passports or documents', 'Source countries checked against the WHO health-workforce safeguards list', 'Equal pay and conditions to local colleagues in the same role', 'People make every selection decision; automation never ranks or rejects candidates'] },
          { type: 'text', h2: 'Complaints procedure', body: ['Candidates, employees and third parties can raise concerns with us at any time, in English or their own language, without disadvantage. Write to {{email_sales}} with the subject “Complaint”. We confirm receipt within 5 working days.'] },
          { type: 'faq', h2: 'Questions', ids: ['faq-fees-candidate', 'faq-human'] },
        ] },
    },
  },
]
