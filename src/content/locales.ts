import type { Lang, LocaleConfig, SiteLocale } from './types'

/** All markets. Phase-2/3 locales are configured but unpublished: they 404 and never appear in hreflang or sitemaps. */
export const LOCALES: LocaleConfig[] = [
  { code: 'en', hreflang: 'en', lang: 'en', market: 'International', currency: 'EUR', phase: 1, published: true, label: 'International · English' },
  { code: 'de-de', hreflang: 'de-DE', lang: 'de', market: 'Deutschland', currency: 'EUR', phase: 1, published: true, label: 'Deutschland · Deutsch' },
  { code: 'de-at', hreflang: 'de-AT', lang: 'de', market: 'Österreich', currency: 'EUR', phase: 1, published: true, label: 'Österreich · Deutsch' },
  { code: 'de-ch', hreflang: 'de-CH', lang: 'de', market: 'Schweiz', currency: 'CHF', phase: 1, published: true, label: 'Schweiz · Deutsch' },
  { code: 'sv-se', hreflang: 'sv-SE', lang: 'sv', market: 'Sverige', currency: 'SEK', phase: 1, published: true, label: 'Sverige · Svenska' },
  { code: 'nb-no', hreflang: 'nb-NO', lang: 'nb', market: 'Norge', currency: 'NOK', phase: 2, published: false, label: 'Norge · Norsk' },
  { code: 'da-dk', hreflang: 'da-DK', lang: 'da', market: 'Danmark', currency: 'DKK', phase: 2, published: false, label: 'Danmark · Dansk' },
  { code: 'fi-fi', hreflang: 'fi-FI', lang: 'fi', market: 'Suomi', currency: 'EUR', phase: 2, published: false, label: 'Suomi · Suomi' },
  { code: 'et-ee', hreflang: 'et-EE', lang: 'et', market: 'Eesti', currency: 'EUR', phase: 3, published: false, label: 'Eesti · Eesti' },
  { code: 'lv-lv', hreflang: 'lv-LV', lang: 'lv', market: 'Latvija', currency: 'EUR', phase: 3, published: false, label: 'Latvija · Latviešu' },
  { code: 'lt-lt', hreflang: 'lt-LT', lang: 'lt', market: 'Lietuva', currency: 'EUR', phase: 3, published: false, label: 'Lietuva · Lietuvių' },
]

export const PUBLISHED = LOCALES.filter((l) => l.published)
export const DEFAULT_LOCALE: SiteLocale = 'en'

export function getLocale(code: string | undefined): LocaleConfig | undefined {
  return LOCALES.find((l) => l.code === code && l.published)
}

/** de-CH uses Swiss standard German: no ß. */
export function localizeText(text: string, locale: LocaleConfig): string {
  return locale.code === 'de-ch' ? text.replace(/ß/g, 'ss') : text
}

/** UI strings for chrome (header, footer, forms). Content strings live in pages/. */
export const UI: Record<'en' | 'de' | 'sv', Record<string, string>> = {
  en: {
    faqAside: 'Can’t find your question? Tell us about your roles and market, and we’ll answer it on a short call.', faqAsideCta: 'Book a call',
    search: 'Search roles, countries, costs…', clear: 'Clear', noResults: 'No results. Try “nurse”, “visa” or “cost”.', faqTag: 'FAQ', prev: 'Previous', next: 'Next', chatOpen: 'Open chat', chatClose: 'Close chat', online: 'Online', close: 'Close', megaAll: 'See all',
    skip: 'Skip to content', menu: 'Menu', market: 'Market & language', candidates: 'For candidates', book: 'Book a call',
    home: 'Home', notFound: 'Page not found', notFoundBody: 'This page does not exist in this market, or it has moved.', backHome: 'Go to the home page',
    onlyEn: 'This page is available in English.', footerTag: 'The skill that backs your operation.',
    name: 'Your name', email: 'Work email', company: 'Company', phone: 'Phone (optional)', role: 'Which roles do you need?', headcount: 'How many people?',
    start: 'When should they start?', message: 'Anything else we should know?', consent: 'I agree that BackSkill may contact me about this request. See the privacy policy.',
    send: 'Send request', sending: 'Sending…', sent: 'Thank you. We will reply within one working day with next steps and a call slot.', error: 'Something went wrong. Please email us or try again.',
    calcRate: 'Temp agency cost per hour', calcHeads: 'Positions to fill', calcHours: 'Hours per week', calcMonths: 'Months', calcFee: 'One-off placement fee per hire',
    calcSalary: 'Gross hourly cost of a direct employee', calcTemp: 'Temp staffing over the period', calcDirect: 'Direct hires over the period', calcSave: 'Difference',
    calcNote: 'Illustration only. Replace the defaults with your own figures; the fee default is an assumption until BackSkill confirms its price list.',
  },
  de: {
    faqAside: 'Ihre Frage ist nicht dabei? Erzählen Sie uns von Ihren Stellen und Ihrem Markt, wir beantworten sie in einem kurzen Gespräch.', faqAsideCta: 'Gespräch buchen',
    search: 'Berufe, Länder, Kosten suchen…', clear: 'Löschen', noResults: 'Keine Treffer. Versuchen Sie „Pflege“, „Visum“ oder „Kosten“.', faqTag: 'FAQ', prev: 'Zurück', next: 'Weiter', chatOpen: 'Chat öffnen', chatClose: 'Chat schließen', online: 'Online', close: 'Schließen', megaAll: 'Alle ansehen',
    skip: 'Zum Inhalt springen', menu: 'Menü', market: 'Markt & Sprache', candidates: 'Für Fachkräfte', book: 'Gespräch buchen',
    home: 'Start', notFound: 'Seite nicht gefunden', notFoundBody: 'Diese Seite gibt es in diesem Markt nicht oder sie ist umgezogen.', backHome: 'Zur Startseite',
    onlyEn: 'Diese Seite gibt es auf Englisch.', footerTag: 'Fachkräfte, die Ihren Betrieb tragen.',
    name: 'Ihr Name', email: 'Geschäftliche E-Mail', company: 'Unternehmen / Einrichtung', phone: 'Telefon (optional)', role: 'Welche Berufe suchen Sie?', headcount: 'Wie viele Personen?',
    start: 'Ab wann?', message: 'Was sollten wir noch wissen?', consent: 'Ich bin einverstanden, dass BackSkill mich zu dieser Anfrage kontaktiert. Siehe Datenschutzerklärung.',
    send: 'Anfrage senden', sending: 'Wird gesendet…', sent: 'Vielen Dank. Wir melden uns innerhalb eines Werktags mit den nächsten Schritten und einem Gesprächstermin.', error: 'Das hat nicht geklappt. Bitte schreiben Sie uns eine E-Mail oder versuchen Sie es erneut.',
    calcRate: 'Zeitarbeit: Kosten pro Stunde', calcHeads: 'Zu besetzende Stellen', calcHours: 'Stunden pro Woche', calcMonths: 'Monate', calcFee: 'Einmalige Vermittlungsgebühr pro Person',
    calcSalary: 'Arbeitgeberkosten pro Stunde (Festanstellung)', calcTemp: 'Zeitarbeit im Zeitraum', calcDirect: 'Festanstellung im Zeitraum', calcSave: 'Differenz',
    calcNote: 'Nur zur Veranschaulichung. Ersetzen Sie die Vorgaben durch Ihre eigenen Zahlen; die Gebühr ist eine Annahme, bis BackSkill die Preisliste bestätigt.',
  },
  sv: {
    faqAside: 'Hittar du inte din fråga? Berätta om era roller och er marknad, så svarar vi i ett kort samtal.', faqAsideCta: 'Boka samtal',
    search: 'Sök yrken, länder, kostnader…', clear: 'Rensa', noResults: 'Inga träffar. Prova ”sjuksköterska”, ”tillstånd” eller ”kostnad”.', faqTag: 'FAQ', prev: 'Föregående', next: 'Nästa', chatOpen: 'Öppna chatt', chatClose: 'Stäng chatt', online: 'Online', close: 'Stäng', megaAll: 'Visa alla',
    skip: 'Hoppa till innehåll', menu: 'Meny', market: 'Marknad & språk', candidates: 'För yrkesfolk', book: 'Boka samtal',
    home: 'Start', notFound: 'Sidan finns inte', notFoundBody: 'Sidan finns inte på den här marknaden eller har flyttats.', backHome: 'Till startsidan',
    onlyEn: 'Den här sidan finns på engelska.', footerTag: 'Kompetensen som säkrar din drift.',
    name: 'Ditt namn', email: 'Jobbmejl', company: 'Företag / verksamhet', phone: 'Telefon (valfritt)', role: 'Vilka yrken behöver ni?', headcount: 'Hur många personer?',
    start: 'När ska de börja?', message: 'Något mer vi bör veta?', consent: 'Jag godkänner att BackSkill kontaktar mig om denna förfrågan. Se integritetspolicyn.',
    send: 'Skicka förfrågan', sending: 'Skickar…', sent: 'Tack. Vi återkommer inom en arbetsdag med nästa steg och en tid för samtal.', error: 'Något gick fel. Mejla oss eller försök igen.',
    calcRate: 'Bemanningskostnad per timme', calcHeads: 'Tjänster att tillsätta', calcHours: 'Timmar per vecka', calcMonths: 'Månader', calcFee: 'Engångsarvode per rekrytering',
    calcSalary: 'Arbetsgivarkostnad per timme (direktanställd)', calcTemp: 'Bemanning under perioden', calcDirect: 'Direktanställning under perioden', calcSave: 'Skillnad',
    calcNote: 'Endast illustration. Ersätt standardvärdena med era egna siffror; arvodet är ett antagande tills BackSkill bekräftar sin prislista.',
  },
}

export function ui(lang: Lang) {
  return UI[(lang in UI ? lang : 'en') as 'en' | 'de' | 'sv']
}
