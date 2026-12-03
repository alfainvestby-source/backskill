import type { Lang } from './types'

export interface NavGroup { label: string; to?: string; items?: { label: string; to: string }[] }
export interface FooterCol { title: string; items: { label: string; to?: string; text?: string }[] }

type NavLang = 'en' | 'de' | 'sv'
const pick = <T,>(m: Record<NavLang, T>, lang: Lang): T => m[(lang in m ? lang : 'en') as NavLang]

const NAV: Record<NavLang, NavGroup[]> = {
  en: [
    { label: 'Industries', items: [
      { label: 'Healthcare & care', to: 'industry-healthcare' }, { label: 'Hospitality & kitchens', to: 'industry-hospitality' },
      { label: 'Transport & logistics', to: 'industry-logistics' }, { label: 'Construction & skilled trades', to: 'industry-trades' },
      { label: 'All industries', to: 'industries' } ] },
    { label: 'Roles', items: [
      { label: 'Registered nurses', to: 'role-nurses' }, { label: 'Care assistants', to: 'role-care-assistants' }, { label: 'Chefs & cooks', to: 'role-chefs' },
      { label: 'Truck drivers (CE)', to: 'role-truck-drivers' }, { label: 'Electricians', to: 'role-electricians' }, { label: 'Welders', to: 'role-welders' },
      { label: 'All roles', to: 'roles' } ] },
    { label: 'How it works', items: [
      { label: 'The process', to: 'how-it-works' }, { label: 'Direct hire', to: 'direct-hire' }, { label: 'Bridge (EU secondment)', to: 'bridge' },
      { label: 'BackSkill Verified', to: 'verified' }, { label: 'Onboarding before day one', to: 'onboard' } ] },
    { label: 'Pricing', to: 'pricing' },
    { label: 'Compliance', items: [
      { label: 'Recognition of qualifications', to: 'compliance-recognition' }, { label: 'Work permits & visas', to: 'compliance-permits' },
      { label: 'EU posting & A1', to: 'compliance-posting' }, { label: 'Fair recruitment', to: 'fair-recruitment' } ] },
    { label: 'Resources', items: [ { label: 'Cost calculator', to: 'tools-calculator' }, { label: 'BackSkill vs temp agency', to: 'compare-temp' } ] },
    { label: 'About', to: 'about' },
  ],
  de: [
    { label: 'Branchen', items: [
      { label: 'Pflege & Gesundheit', to: 'industry-healthcare' }, { label: 'Gastronomie & Hotellerie', to: 'industry-hospitality' },
      { label: 'Transport & Logistik', to: 'industry-logistics' }, { label: 'Bau & Handwerk', to: 'industry-trades' }, { label: 'Alle Branchen', to: 'industries' } ] },
    { label: 'Berufe', items: [
      { label: 'Pflegefachkräfte', to: 'role-nurses' }, { label: 'Pflegehilfskräfte', to: 'role-care-assistants' }, { label: 'Köche', to: 'role-chefs' },
      { label: 'Berufskraftfahrer (CE)', to: 'role-truck-drivers' }, { label: 'Elektriker', to: 'role-electricians' }, { label: 'Schweißer', to: 'role-welders' },
      { label: 'Alle Berufe', to: 'roles' } ] },
    { label: 'So funktioniert’s', items: [
      { label: 'Der Ablauf', to: 'how-it-works' }, { label: 'Direktanstellung', to: 'direct-hire' }, { label: 'Bridge (EU-Entsendung)', to: 'bridge' },
      { label: 'BackSkill Verified', to: 'verified' }, { label: 'Onboarding vor dem ersten Tag', to: 'onboard' } ] },
    { label: 'Kosten', to: 'pricing' },
    { label: 'Recht & Anerkennung', items: [
      { label: 'Anerkennung von Abschlüssen', to: 'compliance-recognition' }, { label: 'Arbeitserlaubnis & Visum', to: 'compliance-permits' },
      { label: 'EU-Entsendung & A1', to: 'compliance-posting' }, { label: 'Faire Anwerbung', to: 'fair-recruitment' } ] },
    { label: 'Wissen', items: [ { label: 'Kostenrechner', to: 'tools-calculator' }, { label: 'BackSkill vs. Zeitarbeit', to: 'compare-temp' } ] },
    { label: 'Über uns', to: 'about' },
  ],
  sv: [
    { label: 'Branscher', items: [
      { label: 'Vård & omsorg', to: 'industry-healthcare' }, { label: 'Restaurang & hotell', to: 'industry-hospitality' },
      { label: 'Transport & logistik', to: 'industry-logistics' }, { label: 'Bygg & hantverk', to: 'industry-trades' }, { label: 'Alla branscher', to: 'industries' } ] },
    { label: 'Yrken', items: [
      { label: 'Sjuksköterskor', to: 'role-nurses' }, { label: 'Undersköterskor', to: 'role-care-assistants' }, { label: 'Kockar', to: 'role-chefs' },
      { label: 'Lastbilschaufförer (CE)', to: 'role-truck-drivers' }, { label: 'Elektriker', to: 'role-electricians' }, { label: 'Svetsare', to: 'role-welders' },
      { label: 'Alla yrken', to: 'roles' } ] },
    { label: 'Så fungerar det', items: [
      { label: 'Processen', to: 'how-it-works' }, { label: 'Direktanställning', to: 'direct-hire' }, { label: 'Bridge (EU-utstationering)', to: 'bridge' },
      { label: 'BackSkill Verified', to: 'verified' }, { label: 'Introduktion före första dagen', to: 'onboard' } ] },
    { label: 'Priser', to: 'pricing' },
    { label: 'Regler & legitimation', items: [
      { label: 'Legitimation & erkännande', to: 'compliance-recognition' }, { label: 'Arbetstillstånd', to: 'compliance-permits' },
      { label: 'Utstationering & A1', to: 'compliance-posting' }, { label: 'Etisk rekrytering', to: 'fair-recruitment' } ] },
    { label: 'Kunskap', items: [ { label: 'Kostnadskalkyl', to: 'tools-calculator' }, { label: 'BackSkill vs bemanning', to: 'compare-temp' } ] },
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
