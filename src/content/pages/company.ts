import type { Page } from '../types'

const bookEn = { label: 'Book a call', to: 'book' }
const bookDe = { label: 'Gespräch buchen', to: 'book' }

export const companyPages: Page[] = [
  {
    id: 'about', template: 'T15 Company', parent: 'home', schema: 'about',
    content: {
      en: { path: 'about', crumb: 'About', title: 'About BackSkill: International Recruitment for Europe',
        description: 'Who we are, where we work and why we built BackSkill: verified skilled workers and permanent teams for employers from the Alps to the Baltic.',
        blocks: [
          { type: 'hero', h1: 'We build permanent teams, not temporary fixes', lead: 'BackSkill recruits, verifies and relocates skilled workers for employers in ten European markets.' },
          { type: 'text', h2: 'Why BackSkill exists', body: ['Employers across Europe fill permanent gaps with temporary staff, and candidates abroad struggle with opaque agencies. We built BackSkill to make international hiring verifiable, fair and predictable for both sides.'] },
          { type: 'list', h2: 'One partner from the Alps to the Baltic', items: ['Germany', 'Austria', 'Switzerland', 'Sweden', 'Norway', 'Denmark', 'Finland', 'Estonia', 'Latvia', 'Lithuania'] },
          { type: 'text', h2: 'How we use technology', body: ['Automation handles documents, scheduling, onboarding courses and answers to common questions, day and night. People make every hiring decision.'] },
          { type: 'cta', h2: 'Talk to us', body: 'Tell us what you need.', primary: bookEn },
        ] },
      de: { path: 'ueber-uns', crumb: 'Über uns', title: 'Über BackSkill: Internationale Personalvermittlung',
        description: 'Wer wir sind, wo wir arbeiten und warum es BackSkill gibt: geprüfte Fachkräfte und feste Teams für Arbeitgeber von den Alpen bis ins Baltikum.',
        blocks: [
          { type: 'hero', h1: 'Wir bauen feste Teams, keine Notlösungen', lead: 'BackSkill rekrutiert, prüft und begleitet Fachkräfte für Arbeitgeber in zehn europäischen Ländern.' },
          { type: 'text', h2: 'Warum es BackSkill gibt', body: ['Arbeitgeber in ganz Europa füllen dauerhafte Lücken mit Zeitarbeit, und Fachkräfte im Ausland kämpfen mit intransparenten Agenturen. BackSkill macht internationale Einstellungen prüfbar, fair und planbar – für beide Seiten.'] },
          { type: 'list', h2: 'Ein Partner von den Alpen bis ins Baltikum', items: ['Deutschland', 'Österreich', 'Schweiz', 'Schweden', 'Norwegen', 'Dänemark', 'Finnland', 'Estland', 'Lettland', 'Litauen'] },
          { type: 'text', h2: 'Wie wir Technologie einsetzen', body: ['Automatisierung übernimmt Unterlagen, Termine, Onboarding-Kurse und Antworten auf häufige Fragen, Tag und Nacht. Jede Einstellungsentscheidung treffen Menschen.'] },
          { type: 'cta', h2: 'Sprechen Sie mit uns', body: 'Erzählen Sie uns, was Sie brauchen.', primary: bookDe },
        ] },
    },
  },
  {
    id: 'candidates', template: 'T15 Candidate', parent: 'home', schema: 'article',
    content: {
      en: { path: 'work-in-europe', crumb: 'Work in Europe', title: 'Jobs in Europe for Nurses, Chefs, Drivers & Trades',
        description: 'Legal jobs in Germany, Austria, Switzerland, the Nordics and the Baltics. No fees, ever. Language training and visa support are included.',
        blocks: [
          { type: 'hero', h1: 'Work in Europe with an employer who backs you', lead: 'BackSkill places nurses, care assistants, chefs, drivers and tradespeople with employers in ten European countries.' },
          { type: 'text', h2: 'You never pay a fee', body: ['Employers pay for our service. If anyone asks you for money in BackSkill’s name, report it to {{email_sales}}.'] },
          { type: 'steps', h2: 'How it works for you', steps: [
            { label: 'Apply', description: 'Send your CV and certificates.' },
            { label: 'Get verified', description: 'Document check, practical test, references and a language test.' },
            { label: 'Interview', description: 'Meet employers who match your profile.' },
            { label: 'Prepare', description: 'Language and job training, recognition and visa with our support.' },
            { label: 'Start', description: 'Arrival help and check-ins in your first months.' },
          ] },
          { type: 'text', h2: 'Apply', body: ['Email your CV and certificates to {{email_sales}} with the subject “Application” and the job you want. We reply to every application.'] },
        ] },
    },
  },
  // ---------------------------------------------------------------- legal (noindex until company data is confirmed)
  {
    id: 'imprint', template: 'T15 Legal', parent: 'home', schema: 'legal', noindex: true,
    content: {
      en: { path: 'imprint', crumb: 'Imprint', title: 'Imprint | BackSkill', description: 'Legal information about BackSkill: company, registered address, register entry, VAT ID and the people responsible for this website.',
        blocks: [
          { type: 'hero', h1: 'Imprint', lead: 'Information pursuant to § 5 DDG (Germany) and § 5 ECG (Austria).' },
          { type: 'facts', h2: 'Provider', rows: [['Company', '{{legal_entity}}'], ['Address', '{{legal_address}}'], ['Managing director', '{{managing_director}}'], ['Register', '{{legal_register}}'], ['VAT ID', '{{vat_id}}'], ['Email', '{{email_sales}}'], ['Phone', '{{phone_display}}']] },
        ] },
      de: { path: 'impressum', crumb: 'Impressum', title: 'Impressum | BackSkill', description: 'Rechtliche Angaben zu BackSkill: Firma, Anschrift, Registereintrag, Umsatzsteuer-ID und die für den Inhalt dieser Website verantwortlichen Personen.',
        blocks: [
          { type: 'hero', h1: 'Impressum', lead: 'Angaben gemäß § 5 DDG (Deutschland) und § 5 ECG (Österreich).' },
          { type: 'facts', h2: 'Anbieter', rows: [['Firma', '{{legal_entity}}'], ['Anschrift', '{{legal_address}}'], ['Geschäftsführung', '{{managing_director}}'], ['Register', '{{legal_register}}'], ['USt-IdNr.', '{{vat_id}}'], ['E-Mail', '{{email_sales}}'], ['Telefon', '{{phone_display}}']] },
        ] },
    },
  },
  {
    id: 'privacy', template: 'T15 Legal', parent: 'home', schema: 'legal', noindex: true,
    content: {
      en: { path: 'privacy', crumb: 'Privacy', title: 'Privacy Policy | BackSkill', description: 'How BackSkill processes personal data of website visitors, employers and candidates, the legal bases we rely on, and your rights under the GDPR.',
        blocks: [
          { type: 'hero', h1: 'Privacy policy', lead: 'Draft structure. The final text must be completed and approved by BackSkill’s data protection advisor before launch.' },
          { type: 'list', h2: 'Contents', items: ['Controller and contact: {{legal_entity}}, {{legal_address}}, {{email_sales}}', 'Website hosting and server logs', 'Contact and request forms (Art. 6(1)(b) and (f) GDPR)', 'Candidate applications (Art. 6(1)(b) GDPR, § 26 BDSG where applicable)', 'No tracking cookies without consent; analytics only after opt-in', 'Processors and transfers outside the EU', 'Retention periods', 'Your rights: access, rectification, erasure, restriction, portability, objection, complaint to a supervisory authority', 'Automated decision-making: none (see AI transparency)'] },
        ] },
      de: { path: 'datenschutz', crumb: 'Datenschutz', title: 'Datenschutzerklärung | BackSkill', description: 'Wie BackSkill personenbezogene Daten von Besuchern, Arbeitgebern und Fachkräften verarbeitet, auf welcher Rechtsgrundlage und welche Rechte Sie haben.',
        blocks: [
          { type: 'hero', h1: 'Datenschutzerklärung', lead: 'Entwurfsstruktur. Der finale Text muss vor dem Start von der Datenschutzberatung von BackSkill fertiggestellt und freigegeben werden.' },
          { type: 'list', h2: 'Inhalt', items: ['Verantwortlicher: {{legal_entity}}, {{legal_address}}, {{email_sales}}', 'Hosting und Server-Logfiles', 'Kontakt- und Anfrageformulare (Art. 6 Abs. 1 lit. b und f DSGVO)', 'Bewerbungen von Fachkräften (Art. 6 Abs. 1 lit. b DSGVO, ggf. § 26 BDSG)', 'Keine Tracking-Cookies ohne Einwilligung; Analyse nur nach Opt-in', 'Auftragsverarbeiter und Übermittlungen in Drittländer', 'Speicherdauer', 'Ihre Rechte: Auskunft, Berichtigung, Löschung, Einschränkung, Übertragbarkeit, Widerspruch, Beschwerde bei einer Aufsichtsbehörde', 'Automatisierte Entscheidungen: keine (siehe KI-Transparenz)'] },
        ] },
    },
  },
  {
    id: 'ai-transparency', template: 'T15 Legal', parent: 'home', schema: 'legal',
    content: {
      en: { path: 'ai-transparency', crumb: 'AI transparency', title: 'AI Transparency: How BackSkill Uses Automation',
        description: 'Which automated and AI systems BackSkill uses, what they do and do not do, and how to reach a person. People make every candidate decision.',
        blocks: [
          { type: 'hero', h1: 'How BackSkill uses automation and AI', lead: 'We use automation to work faster and answer around the clock. We do not use it to decide about people.' },
          { type: 'list', h2: 'Where we use it', items: ['An assistant that answers common questions on our website and phone line, and says that it is automated', 'Document processing: reading and organising certificates and forms for recognition and visa files', 'Onboarding courses created from employers’ documents', 'Scheduling and reminders'] },
          { type: 'list', h2: 'Where we never use it', items: ['Ranking, scoring, filtering or rejecting candidates', 'Hiring or contract decisions', 'Assessing language or practical skills (accredited providers and practitioners do this)'] },
          { type: 'text', h2: 'Talk to a person', body: ['You can ask for a person at any time in the assistant, or write to {{email_sales}}.'] },
        ] },
      de: { path: 'ki-transparenz', crumb: 'KI-Transparenz', title: 'KI-Transparenz: So nutzt BackSkill Automatisierung',
        description: 'Welche automatisierten und KI-Systeme BackSkill nutzt, was sie tun und was nicht, und wie Sie einen Menschen erreichen. Entscheidungen treffen Menschen.',
        blocks: [
          { type: 'hero', h1: 'Wie BackSkill Automatisierung und KI einsetzt', lead: 'Wir nutzen Automatisierung, um schneller zu arbeiten und rund um die Uhr zu antworten. Über Menschen entscheidet sie nicht.' },
          { type: 'list', h2: 'Wo wir sie einsetzen', items: ['Ein Assistent, der häufige Fragen auf der Website und am Telefon beantwortet und sich als automatisiert zu erkennen gibt', 'Dokumentenverarbeitung: Zeugnisse und Formulare für Anerkennungs- und Visumsanträge lesen und ordnen', 'Onboarding-Kurse aus Dokumenten der Arbeitgeber', 'Terminplanung und Erinnerungen'] },
          { type: 'list', h2: 'Wo wir sie nie einsetzen', items: ['Fachkräfte bewerten, ranken, filtern oder aussortieren', 'Einstellungs- oder Vertragsentscheidungen', 'Sprach- oder Fachprüfungen (das übernehmen akkreditierte Anbieter und Fachleute)'] },
          { type: 'text', h2: 'Mit einem Menschen sprechen', body: ['Sie können im Assistenten jederzeit nach einem Menschen fragen oder an {{email_sales}} schreiben.'] },
        ] },
    },
  },
]
