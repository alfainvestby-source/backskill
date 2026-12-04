import type { Fact, Lang, LocaleConfig } from './types'

/**
 * Business facts referenced in copy as {{key}}.
 * value: null means BackSkill has not confirmed it yet → the fallback wording is rendered
 * and `npm run check:facts` lists it. Set STRICT_FACTS=1 in CI to fail the build until all are confirmed.
 */
export const FACTS: Fact[] = [
  { key: 'fee_from', value: null, fallback: { en: 'a fixed fee per hire (price list on request)', de: 'einer festen Gebühr pro Vermittlung (Preisliste auf Anfrage)', sv: 'ett fast arvode per rekrytering (prislista på förfrågan)' } },
  { key: 'fee_range_care_regulated', value: null, fallback: { en: 'on request', de: 'auf Anfrage', sv: 'på förfrågan' } },
  { key: 'fee_range_care_assistant', value: null, fallback: { en: 'on request', de: 'auf Anfrage', sv: 'på förfrågan' } },
  { key: 'fee_range_hospitality', value: null, fallback: { en: 'on request', de: 'auf Anfrage', sv: 'på förfrågan' } },
  { key: 'fee_range_logistics', value: null, fallback: { en: 'on request', de: 'auf Anfrage', sv: 'på förfrågan' } },
  { key: 'fee_range_trades', value: null, fallback: { en: 'on request', de: 'auf Anfrage', sv: 'på förfrågan' } },
  { key: 'guarantee_months', value: null, fallback: { en: 'a defined', de: 'einer festen', sv: 'en fast' } },
  { key: 'milestone_split', value: null, fallback: { en: 'Three instalments', de: 'Drei Raten', sv: 'Tre delbetalningar' } },
  { key: 'dossier_days', value: null, fallback: { en: 'a few', de: 'wenigen', sv: 'några få' } },
  { key: 'ttf_bridge', value: null, fallback: { en: 'a few weeks', de: 'wenigen Wochen', sv: 'några veckor' } },
  { key: 'ttf_nurse', value: null, fallback: { en: 'several months', de: 'mehrere Monate', sv: 'flera månader' } },
  { key: 'recognition_months', value: null, fallback: { en: 'several months', de: 'einige Monate', sv: 'några månader' } },
  { key: 'bridge_max_months', value: null, fallback: { en: 'a fixed number of', de: 'eine feste Zahl von', sv: 'ett fast antal' } },
  { key: 'bridge_conversion_fee', value: null, fallback: { en: 'a conversion fee agreed up front', de: 'eine vorab vereinbarte Übernahmegebühr', sv: 'ett överenskommet övergångsarvode' } },
  { key: 'min_years_nurse', value: null, fallback: { en: 'two', de: 'zwei', sv: 'två' } },
  { key: 'phone_display', value: null, fallback: { en: 'phone number coming soon', de: 'Telefonnummer folgt', sv: 'telefonnummer kommer snart' } },
  { key: 'email_sales', value: null, fallback: { en: 'hello@backskill.com', de: 'hello@backskill.com', sv: 'hello@backskill.com' } },
  { key: 'legal_entity', value: 'Altro Capital OÜ', fallback: { en: '[legal entity to be added]', de: '[Firma wird ergänzt]', sv: '[bolagsnamn läggs till]' } },
  { key: 'legal_address', value: { en: 'Kirsi 8, Tallinn, Estonia', de: 'Kirsi 8, Tallinn, Estland', sv: 'Kirsi 8, Tallinn, Estland' }, fallback: { en: '[registered address to be added]', de: '[Anschrift wird ergänzt]', sv: '[adress läggs till]' } },
  { key: 'legal_register', value: { en: 'Estonian Commercial Register, registry code 11554687', de: 'Estnisches Handelsregister, Registrikood 11554687', sv: 'Estniska handelsregistret, registreringskod 11554687' }, fallback: { en: '[register court and number to be added]', de: '[Registergericht und -nummer werden ergänzt]', sv: '[organisationsnummer läggs till]' } },
  { key: 'managing_director', value: 'Janno Viiding', fallback: { en: '[managing director to be added]', de: '[Geschäftsführung wird ergänzt]', sv: '[vd läggs till]' } },
]

const byKey = new Map(FACTS.map((f) => [f.key, f]))

export function factValue(key: string, locale: LocaleConfig): string {
  const f = byKey.get(key)
  if (!f) return `{{${key}}}`
  if (f.value !== null) {
    if (typeof f.value === 'string') return f.value
    const v = f.value[locale.lang] ?? f.value[locale.currency] ?? f.value.EUR ?? f.value.en
    if (v) return v
  }
  return f.fallback[locale.lang as Lang] ?? f.fallback.en ?? key
}

/** Replace {{tokens}} in a string with confirmed values or fallback wording. */
export function resolveFacts(text: string, locale: LocaleConfig): string {
  return text.replace(/\{\{([a-z0-9_]+)\}\}/g, (_, k: string) => factValue(k, locale))
}

export function unconfirmedFacts(): string[] {
  return FACTS.filter((f) => f.value === null).map((f) => f.key)
}
