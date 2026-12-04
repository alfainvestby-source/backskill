import type { Lang } from './types'

export interface NavItem { label: string; to: string; desc?: string; icon?: string }
/** Header group. Groups with items open as a mega menu panel: intro (left), items with icon + description, promo card (right). */
export interface NavGroup { label: string; to?: string; items?: NavItem[]; intro?: { title: string; text: string; to?: string }; promo?: { title: string; text: string; to: string; cta: string } }
export interface FooterCol { title: string; items: { label: string; to?: string; text?: string }[] }

type NavLang = 'en' | 'de' | 'sv'
const pick = <T,>(m: Record<NavLang, T>, lang: Lang): T => m[(lang in m ? lang : 'en') as NavLang]

const NAV: Record<NavLang, NavGroup[]> = {
  en: [
    { label: 'Industries', intro: { title: 'Industries', text: 'Skilled workers for the sectors with the deepest shortages.', to: 'industries' },
      promo: { title: 'Stop renting gaps', text: 'Compare 24 months of temp staffing with permanent hires.', to: 'compare-temp', cta: 'See the comparison' },
      items: [
        { label: 'Healthcare & care', to: 'industry-healthcare', desc: 'Nurses and care staff for hospitals, care homes, home care', icon: 'healthcare' },
        { label: 'Hospitality & kitchens', to: 'industry-hospitality', desc: 'Chefs and kitchen teams, tested at the stove', icon: 'hospitality' },
        { label: 'Transport & logistics', to: 'industry-logistics', desc: 'CE drivers and warehouse teams, licences handled', icon: 'logistics' },
        { label: 'Construction & skilled trades', to: 'industry-trades', desc: 'Electricians, welders, CNC and mechatronics', icon: 'trades' },
      ] },
    { label: 'Roles', intro: { title: 'Roles', text: 'Requirements, practical test and timeline for every role.', to: 'roles' },
      promo: { title: 'Three dossiers per position, not thirty CVs', text: 'Every candidate passes four checks before you meet them.', to: 'verified', cta: 'BackSkill Verified' },
      items: [
        { label: 'Registered nurses', to: 'role-nurses', desc: 'B2 tested, recognition-ready', icon: 'nurse' },
        { label: 'Care assistants', to: 'role-care-assistants', desc: 'For care homes and home care', icon: 'care' },
        { label: 'Chefs & cooks', to: 'role-chefs', desc: 'Recorded cooking test', icon: 'chef' },
        { label: 'Truck drivers (CE)', to: 'role-truck-drivers', desc: 'Licence conversion and Code 95', icon: 'truck' },
        { label: 'Electricians', to: 'role-electricians', desc: 'Trade-tested, authorisation planned', icon: 'electric' },
        { label: 'Welders', to: 'role-welders', desc: 'ISO 9606 certificates checked', icon: 'weld' },
      ] },
    { label: 'How it works', intro: { title: 'How it works', text: 'Six steps from brief to first shift, with one owner.', to: 'how-it-works' },
      promo: { title: 'Job-ready before day one', text: 'Your SOPs become job-language courses before arrival.', to: 'onboard', cta: 'See onboarding' },
      items: [
        { label: 'The process', to: 'how-it-works', desc: 'Brief, verify, dossiers, offer, visa, onboarding', icon: 'process' },
        { label: 'Direct hire', to: 'direct-hire', desc: 'Your contract, our backing', icon: 'direct' },
        { label: 'Bridge (EU secondment)', to: 'bridge', desc: 'EU skilled workers within weeks', icon: 'bridge' },
        { label: 'BackSkill Verified', to: 'verified', desc: 'Four checks before you see a candidate', icon: 'verified' },
        { label: 'Onboarding before day one', to: 'onboard', desc: 'Courses built from your documents', icon: 'onboard' },
      ] },
    { label: 'Pricing', to: 'pricing' },
    { label: 'Compliance', intro: { title: 'Compliance', text: 'The rules of international hiring, market by market.', to: 'compliance' },
      promo: { title: 'Employer pays, always', text: 'Our fair recruitment principles and complaints procedure.', to: 'fair-recruitment', cta: 'Fair recruitment' },
      items: [
        { label: 'Recognition of qualifications', to: 'compliance-recognition', desc: 'Who decides and how long it takes', icon: 'recognition' },
        { label: 'Work permits & visas', to: 'compliance-permits', desc: 'Permit routes in each market', icon: 'permits' },
        { label: 'EU posting & A1', to: 'compliance-posting', desc: 'Secondment rules and notices', icon: 'posting' },
        { label: 'Fair recruitment', to: 'fair-recruitment', desc: 'No fees for candidates', icon: 'fair' },
      ] },
    { label: 'Resources', intro: { title: 'Resources', text: 'Tools to plan international hiring with your own numbers.' },
      promo: { title: 'Tell us the role', text: 'A written plan with timeline and cost after 20 minutes.', to: 'book', cta: 'Book a call' },
      items: [
        { label: 'Cost calculator', to: 'tools-calculator', desc: 'Temp staffing vs permanent hires over 24 months', icon: 'calculator' },
        { label: 'BackSkill vs temp agency', to: 'compare-temp', desc: 'When each one makes sense', icon: 'compare' },
      ] },
    { label: 'About', to: 'about' },
  ],
  de: [
    { label: 'Branchen', intro: { title: 'Branchen', text: 'Fachkräfte für die Branchen mit dem größten Mangel.', to: 'industries' },
      promo: { title: 'Keine Lückenfüller', text: 'Vergleichen Sie 24 Monate Zeitarbeit mit Festanstellung.', to: 'compare-temp', cta: 'Zum Vergleich' },
      items: [
        { label: 'Pflege & Gesundheit', to: 'industry-healthcare', desc: 'Pflegekräfte für Klinik, Pflegeheim und ambulanten Dienst', icon: 'healthcare' },
        { label: 'Gastronomie & Hotellerie', to: 'industry-hospitality', desc: 'Köche und Küchenteams, am Herd geprüft', icon: 'hospitality' },
        { label: 'Transport & Logistik', to: 'industry-logistics', desc: 'Berufskraftfahrer und Lagerteams, Führerschein inklusive', icon: 'logistics' },
        { label: 'Bau & Handwerk', to: 'industry-trades', desc: 'Elektriker, Schweißer, CNC und Mechatronik', icon: 'trades' },
      ] },
    { label: 'Berufe', intro: { title: 'Berufe', text: 'Anforderungen, Fachtest und Zeitplan für jeden Beruf.', to: 'roles' },
      promo: { title: 'Drei Dossiers pro Stelle statt dreißig Lebensläufe', text: 'Vier Prüfungen, bevor Sie eine Fachkraft sehen.', to: 'verified', cta: 'BackSkill Verified' },
      items: [
        { label: 'Pflegefachkräfte', to: 'role-nurses', desc: 'B2 geprüft, bereit zur Anerkennung', icon: 'nurse' },
        { label: 'Pflegehilfskräfte', to: 'role-care-assistants', desc: 'Für stationäre und ambulante Pflege', icon: 'care' },
        { label: 'Köche', to: 'role-chefs', desc: 'Praktischer Kochtest auf Video', icon: 'chef' },
        { label: 'Berufskraftfahrer (CE)', to: 'role-truck-drivers', desc: 'Führerscheinumschreibung und Code 95', icon: 'truck' },
        { label: 'Elektriker', to: 'role-electricians', desc: 'Praxisgeprüft, Zulassung geplant', icon: 'electric' },
        { label: 'Schweißer', to: 'role-welders', desc: 'ISO-9606-Zertifikate geprüft', icon: 'weld' },
      ] },
    { label: 'So funktioniert’s', intro: { title: 'So funktioniert’s', text: 'Sechs Schritte vom Auftrag bis zur ersten Schicht.', to: 'how-it-works' },
      promo: { title: 'Einsatzbereit ab dem ersten Tag', text: 'Ihre Arbeitsanweisungen werden zu Fachsprach-Kursen.', to: 'onboard', cta: 'Zum Onboarding' },
      items: [
        { label: 'Der Ablauf', to: 'how-it-works', desc: 'Auftrag, Prüfung, Dossiers, Zusage, Visum, Onboarding', icon: 'process' },
        { label: 'Direktanstellung', to: 'direct-hire', desc: 'Ihr Vertrag, unser Rückhalt', icon: 'direct' },
        { label: 'Bridge (EU-Entsendung)', to: 'bridge', desc: 'EU-Fachkräfte in wenigen Wochen', icon: 'bridge' },
        { label: 'BackSkill Verified', to: 'verified', desc: 'Vier Prüfungen vor dem Interview', icon: 'verified' },
        { label: 'Onboarding vor dem ersten Tag', to: 'onboard', desc: 'Kurse aus Ihren eigenen Unterlagen', icon: 'onboard' },
      ] },
    { label: 'Kosten', to: 'pricing' },
    { label: 'Recht & Anerkennung', intro: { title: 'Recht & Anerkennung', text: 'Die Regeln für internationale Fachkräfte, Land für Land.', to: 'compliance' },
      promo: { title: 'Der Arbeitgeber zahlt, immer', text: 'Unsere Grundsätze zur fairen Anwerbung.', to: 'fair-recruitment', cta: 'Faire Anwerbung' },
      items: [
        { label: 'Anerkennung von Abschlüssen', to: 'compliance-recognition', desc: 'Wer entscheidet und wie lange es dauert', icon: 'recognition' },
        { label: 'Arbeitserlaubnis & Visum', to: 'compliance-permits', desc: 'Aufenthaltswege je Land', icon: 'permits' },
        { label: 'EU-Entsendung & A1', to: 'compliance-posting', desc: 'Regeln und Meldepflichten', icon: 'posting' },
        { label: 'Faire Anwerbung', to: 'fair-recruitment', desc: 'Keine Gebühren für Fachkräfte', icon: 'fair' },
      ] },
    { label: 'Wissen', intro: { title: 'Wissen', text: 'Werkzeuge, um mit Ihren eigenen Zahlen zu planen.' },
      promo: { title: 'Nennen Sie uns die Stelle', text: 'Nach 20 Minuten erhalten Sie einen schriftlichen Plan.', to: 'book', cta: 'Gespräch buchen' },
      items: [
        { label: 'Kostenrechner', to: 'tools-calculator', desc: 'Zeitarbeit vs. Festanstellung über 24 Monate', icon: 'calculator' },
        { label: 'BackSkill vs. Zeitarbeit', to: 'compare-temp', desc: 'Wann welches Modell passt', icon: 'compare' },
      ] },
    { label: 'Über uns', to: 'about' },
  ],
  sv: [
    { label: 'Branscher', intro: { title: 'Branscher', text: 'Yrkesfolk till branscherna med störst brist.', to: 'industries' },
      promo: { title: 'Sluta hyra nödlösningar', text: 'Jämför 24 månader bemanning med direktanställning.', to: 'compare-temp', cta: 'Se jämförelsen' },
      items: [
        { label: 'Vård & omsorg', to: 'industry-healthcare', desc: 'Sjuksköterskor och undersköterskor', icon: 'healthcare' },
        { label: 'Restaurang & hotell', to: 'industry-hospitality', desc: 'Kockar och kökslag, testade vid spisen', icon: 'hospitality' },
        { label: 'Transport & logistik', to: 'industry-logistics', desc: 'CE-chaufförer och lagerpersonal', icon: 'logistics' },
        { label: 'Bygg & hantverk', to: 'industry-trades', desc: 'Elektriker, svetsare, CNC och mekatronik', icon: 'trades' },
      ] },
    { label: 'Yrken', intro: { title: 'Yrken', text: 'Krav, yrkestest och tidsplan för varje yrke.', to: 'roles' },
      promo: { title: 'Tre profiler per tjänst, inte trettio CV:n', text: 'Fyra kontroller innan du möter kandidaten.', to: 'verified', cta: 'BackSkill Verified' },
      items: [
        { label: 'Sjuksköterskor', to: 'role-nurses', desc: 'Språktestade, redo för legitimation', icon: 'nurse' },
        { label: 'Undersköterskor', to: 'role-care-assistants', desc: 'För boenden och hemtjänst', icon: 'care' },
        { label: 'Kockar', to: 'role-chefs', desc: 'Inspelat kocktest', icon: 'chef' },
        { label: 'Lastbilschaufförer (CE)', to: 'role-truck-drivers', desc: 'Körkortsbyte och YKB', icon: 'truck' },
        { label: 'Elektriker', to: 'role-electricians', desc: 'Yrkestestade, behörighet planerad', icon: 'electric' },
        { label: 'Svetsare', to: 'role-welders', desc: 'ISO 9606-certifikat kontrollerade', icon: 'weld' },
      ] },
    { label: 'Så fungerar det', intro: { title: 'Så fungerar det', text: 'Sex steg från behov till första passet.', to: 'how-it-works' },
      promo: { title: 'Redo från första dagen', text: 'Era rutiner blir kurser i yrkesspråk före ankomst.', to: 'onboard', cta: 'Se introduktionen' },
      items: [
        { label: 'Processen', to: 'how-it-works', desc: 'Behov, verifiering, profiler, erbjudande, tillstånd', icon: 'process' },
        { label: 'Direktanställning', to: 'direct-hire', desc: 'Ert avtal, vårt stöd', icon: 'direct' },
        { label: 'Bridge (EU-utstationering)', to: 'bridge', desc: 'EU-yrkesfolk inom några veckor', icon: 'bridge' },
        { label: 'BackSkill Verified', to: 'verified', desc: 'Fyra kontroller före intervjun', icon: 'verified' },
        { label: 'Introduktion före första dagen', to: 'onboard', desc: 'Kurser från era egna dokument', icon: 'onboard' },
      ] },
    { label: 'Priser', to: 'pricing' },
    { label: 'Regler & legitimation', intro: { title: 'Regler & legitimation', text: 'Reglerna för internationell rekrytering, land för land.', to: 'compliance' },
      promo: { title: 'Arbetsgivaren betalar, alltid', text: 'Våra principer för etisk rekrytering.', to: 'fair-recruitment', cta: 'Etisk rekrytering' },
      items: [
        { label: 'Legitimation & erkännande', to: 'compliance-recognition', desc: 'Vem beslutar och hur lång tid det tar', icon: 'recognition' },
        { label: 'Arbetstillstånd', to: 'compliance-permits', desc: 'Vägar till tillstånd per land', icon: 'permits' },
        { label: 'Utstationering & A1', to: 'compliance-posting', desc: 'Regler och anmälningar', icon: 'posting' },
        { label: 'Etisk rekrytering', to: 'fair-recruitment', desc: 'Inga avgifter för kandidater', icon: 'fair' },
      ] },
    { label: 'Kunskap', intro: { title: 'Kunskap', text: 'Verktyg för att planera med era egna siffror.' },
      promo: { title: 'Berätta om rollen', text: 'En skriftlig plan efter ett samtal på 20 minuter.', to: 'book', cta: 'Boka samtal' },
      items: [
        { label: 'Kostnadskalkyl', to: 'tools-calculator', desc: 'Bemanning vs direktanställning över 24 månader', icon: 'calculator' },
        { label: 'BackSkill vs bemanning', to: 'compare-temp', desc: 'När vilket alternativ passar', icon: 'compare' },
      ] },
    { label: 'Om oss', to: 'about' },
  ],
}

const MARKETS: Record<NavLang, string[]> = {
  en: ['Germany', 'Austria', 'Switzerland', 'Sweden', 'Norway', 'Denmark', 'Finland', 'Estonia', 'Latvia', 'Lithuania'],
  de: ['Deutschland', 'Österreich', 'Schweiz', 'Schweden', 'Norwegen', 'Dänemark', 'Finnland', 'Estland', 'Lettland', 'Litauen'],
  sv: ['Tyskland', 'Österrike', 'Schweiz', 'Sverige', 'Norge', 'Danmark', 'Finland', 'Estland', 'Lettland', 'Litauen'],
}

const FOOTER: Record<NavLang, FooterCol[]> = {
  en: [
    { title: 'Industries', items: [{ label: 'Healthcare & care', to: 'industry-healthcare' }, { label: 'Hospitality & kitchens', to: 'industry-hospitality' }, { label: 'Transport & logistics', to: 'industry-logistics' }, { label: 'Construction & skilled trades', to: 'industry-trades' }] },
    { title: 'Roles', items: [{ label: 'Registered nurses', to: 'role-nurses' }, { label: 'Care assistants', to: 'role-care-assistants' }, { label: 'Chefs & cooks', to: 'role-chefs' }, { label: 'Truck drivers', to: 'role-truck-drivers' }, { label: 'Electricians', to: 'role-electricians' }, { label: 'Welders', to: 'role-welders' }] },
    { title: 'Markets', items: MARKETS.en.map((m) => ({ label: m })) },
    { title: 'Resources', items: [{ label: 'Cost calculator', to: 'tools-calculator' }, { label: 'BackSkill vs temp agency', to: 'compare-temp' }, { label: 'BackSkill Verified standard', to: 'verified' }, { label: 'Recognition by country', to: 'compliance-recognition' }] },
    { title: 'Company', items: [{ label: 'About', to: 'about' }, { label: 'Fair recruitment', to: 'fair-recruitment' }, { label: 'Book a call', to: 'book' }, { label: 'Work in Europe (candidates)', to: 'candidates' }] },
    { title: 'Legal', items: [{ label: 'Imprint', to: 'imprint' }, { label: 'Privacy policy', to: 'privacy' }, { label: 'AI transparency', to: 'ai-transparency' }, { label: 'Complaints procedure', to: 'fair-recruitment' }] },
  ],
  de: [
    { title: 'Branchen', items: [{ label: 'Pflege & Gesundheit', to: 'industry-healthcare' }, { label: 'Gastronomie & Hotellerie', to: 'industry-hospitality' }, { label: 'Transport & Logistik', to: 'industry-logistics' }, { label: 'Bau & Handwerk', to: 'industry-trades' }] },
    { title: 'Berufe', items: [{ label: 'Pflegefachkräfte', to: 'role-nurses' }, { label: 'Pflegehilfskräfte', to: 'role-care-assistants' }, { label: 'Köche', to: 'role-chefs' }, { label: 'Berufskraftfahrer', to: 'role-truck-drivers' }, { label: 'Elektriker', to: 'role-electricians' }, { label: 'Schweißer', to: 'role-welders' }] },
    { title: 'Märkte', items: MARKETS.de.map((m) => ({ label: m })) },
    { title: 'Wissen', items: [{ label: 'Kostenrechner', to: 'tools-calculator' }, { label: 'BackSkill vs. Zeitarbeit', to: 'compare-temp' }, { label: 'BackSkill-Verified-Standard', to: 'verified' }, { label: 'Anerkennung nach Land', to: 'compliance-recognition' }] },
    { title: 'Unternehmen', items: [{ label: 'Über uns', to: 'about' }, { label: 'Faire Anwerbung', to: 'fair-recruitment' }, { label: 'Gespräch buchen', to: 'book' }, { label: 'Work in Europe (Fachkräfte)', to: 'candidates' }] },
    { title: 'Rechtliches', items: [{ label: 'Impressum', to: 'imprint' }, { label: 'Datenschutz', to: 'privacy' }, { label: 'KI-Transparenz', to: 'ai-transparency' }, { label: 'Beschwerdeverfahren', to: 'fair-recruitment' }] },
  ],
  sv: [
    { title: 'Branscher', items: [{ label: 'Vård & omsorg', to: 'industry-healthcare' }, { label: 'Restaurang & hotell', to: 'industry-hospitality' }, { label: 'Transport & logistik', to: 'industry-logistics' }, { label: 'Bygg & hantverk', to: 'industry-trades' }] },
    { title: 'Yrken', items: [{ label: 'Sjuksköterskor', to: 'role-nurses' }, { label: 'Undersköterskor', to: 'role-care-assistants' }, { label: 'Kockar', to: 'role-chefs' }, { label: 'Lastbilschaufförer', to: 'role-truck-drivers' }, { label: 'Elektriker', to: 'role-electricians' }, { label: 'Svetsare', to: 'role-welders' }] },
    { title: 'Marknader', items: MARKETS.sv.map((m) => ({ label: m })) },
    { title: 'Kunskap', items: [{ label: 'Kostnadskalkyl', to: 'tools-calculator' }, { label: 'BackSkill vs bemanning', to: 'compare-temp' }, { label: 'BackSkill Verified-standarden', to: 'verified' }, { label: 'Legitimation per land', to: 'compliance-recognition' }] },
    { title: 'Företaget', items: [{ label: 'Om oss', to: 'about' }, { label: 'Etisk rekrytering', to: 'fair-recruitment' }, { label: 'Boka samtal', to: 'book' }, { label: 'Work in Europe (kandidater)', to: 'candidates' }] },
    { title: 'Juridiskt', items: [{ label: 'Bolagsinformation', to: 'imprint' }, { label: 'Integritetspolicy', to: 'privacy' }, { label: 'AI-transparens', to: 'ai-transparency' }, { label: 'Klagomål', to: 'fair-recruitment' }] },
  ],
}

export const navFor = (lang: Lang) => pick(NAV, lang)
export const footerFor = (lang: Lang) => pick(FOOTER, lang)
