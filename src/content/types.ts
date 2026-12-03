// Content model for BackSkill v1. File-based stand-in for the headless CMS described in docs/prd.md (section 12).
// Keep the shapes identical to the CMS types so content can be migrated 1:1.

/** Content language. de-DE, de-AT and de-CH share "de"; sv-SE uses "sv". */
export type Lang = 'en' | 'de' | 'sv' | 'nb' | 'da' | 'fi' | 'et' | 'lv' | 'lt'

/** URL prefix of a market-language site, e.g. "de-at". */
export type SiteLocale =
  | 'en'
  | 'de-de'
  | 'de-at'
  | 'de-ch'
  | 'sv-se'
  | 'nb-no'
  | 'da-dk'
  | 'fi-fi'
  | 'et-ee'
  | 'lv-lv'
  | 'lt-lt'

export interface LocaleConfig {
  code: SiteLocale
  /** BCP 47 tag for hreflang and <html lang>. */
  hreflang: string
  lang: Lang
  market: string
  currency: 'EUR' | 'CHF' | 'SEK' | 'NOK' | 'DKK'
  phase: 1 | 2 | 3
  /** Only published locales are routed, linked and listed in sitemaps. */
  published: boolean
  /** Short label for the market switcher. */
  label: string
}

export interface Cta {
  label: string
  /** Page id (internal) or absolute URL. */
  to: string
}

export type Block =
  | { type: 'hero'; h1: string; lead: string; primary?: Cta; secondary?: Cta; badges?: string[] }
  | { type: 'text'; h2: string; body: string[]; aside?: string[] }
  | { type: 'dossiers'; h2: string; body: string; note: string }
  | { type: 'steps'; h2: string; body?: string; steps: { label: string; description: string }[] }
  | { type: 'cards'; h2: string; body?: string; items: { title: string; text: string; to?: string }[] }
  | { type: 'list'; h2: string; body?: string; items: string[] }
  | { type: 'compare'; h2: string; body?: string; head: string[]; rows: string[][]; note?: string }
  | { type: 'facts'; h2: string; body?: string; rows: [string, string][]; note?: string }
  | { type: 'faq'; h2: string; ids: string[] }
  | { type: 'calculator'; h2: string; body?: string }
  | { type: 'leadform'; h2: string; body?: string }
  | { type: 'cta'; h2: string; body: string; primary?: Cta; secondary?: Cta }

export type SchemaKind = 'home' | 'service' | 'article' | 'collection' | 'about' | 'contact' | 'tool' | 'legal'

export interface LocalizedPage {
  /** URL path below the locale prefix, without leading or trailing slash ('' for home). */
  path: string
  title: string
  description: string
  blocks: Block[]
  /** Breadcrumb label (defaults to the title before " | ") */
  crumb?: string
}

export interface Page {
  id: string
  template: string
  parent?: string
  schema: SchemaKind
  /** Exclude from index and sitemap (e.g. legal pages until company data is confirmed). */
  noindex?: boolean
  /** Content per language. A page is published in a site locale only if its language has an entry. */
  content: Partial<Record<Lang, LocalizedPage>>
}

export interface FaqItem {
  id: string
  q: Partial<Record<Lang, string>>
  a: Partial<Record<Lang, string>>
}

export interface Fact {
  key: string
  /** Confirmed value per currency or a plain value. null = not confirmed yet. */
  value: null | string | Partial<Record<LocaleConfig['currency'], string>>
  /** Wording used while the value is unconfirmed. */
  fallback: Partial<Record<Lang, string>>
}
