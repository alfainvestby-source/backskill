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
  | { type: 'hero'; h1: string; lead: string; primary?: Cta; secondary?: Cta; badges?: string[]; search?: { placeholder: string; suggestions: string[] }
      /** Small line under the buttons. */ note?: string
      /** Show the hero picture (illustration, or `image` if set). */ visual?: boolean
      /** Real picture for the hero frame (e.g. dashboard screenshot). Without it, a lightweight illustrated mock is shown. */ image?: { src: string; alt: string } }
  /** Scrolling wordmarks/logos (Spark "Scrolling Logo Carousel"). Use real, permitted logos only. */
  | { type: 'marquee'; label?: string; items: (string | { src: string; alt: string })[] }
  /** Filterable card grid with pills + search (Spark "Smart Filter"). Filters come from item tags. */
  | { type: 'filtercards'; h2: string; body?: string; allLabel: string; searchLabel: string; items: { title: string; text: string; tag: string; to?: string; icon?: string }[] }
  /** Pricing (Spark "Pricing Plan"): 'cards' = up to 3 with highlight, 'compact' = up to 5, 'single' = one dark plan. */
  | { type: 'pricing'; h2: string; body?: string; variant: 'cards' | 'compact' | 'single'; toggle?: { a: string; b: string; note?: string }; plans: { name: string; desc: string; price: [string, string?]; unit: string; badge?: string; cta: Cta; features: string[] }[] }
  /** Testimonials (Spark "Testimonial Slider"): 'row' = 3 per view, 'wide' = 4 edge-to-edge, 'single' = one centred, 'marquee' = auto-scrolling. Real, approved quotes only. */
  | { type: 'testimonials'; h2: string; body?: string; variant: 'row' | 'wide' | 'single' | 'marquee'; items: { quote: string; name: string; role: string; rating?: number }[] }
  /** Live demo of a site-level component on the component library page. */
  | { type: 'demo'; h2: string; body?: string; component: 'livechat' | 'announcement' | 'megamenu' }
  | { type: 'text'; h2: string; body: string[]; aside?: string[] }
  | { type: 'dossiers'; h2: string; body: string; note: string
      /** Narrowing funnel for one position, widest first; the stage with highlight: true is the shortlist. */
      funnel?: { label: string; value: string; highlight?: boolean }[]; funnelNote?: string }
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
  /** Confirmed value: plain, per language (for wording that differs by language) or per currency. null = not confirmed yet. */
  value: null | string | Partial<Record<LocaleConfig['currency'] | Lang, string>>
  /** Wording used while the value is unconfirmed. */
  fallback: Partial<Record<Lang, string>>
}

/** Site-level, page-independent components (rendered by the root layout when enabled). */
export interface AnnouncementConfig {
  enabled: boolean
  /** Change the id to show a dismissed announcement again. */
  id: string
  text: Partial<Record<Lang, string>>
  link?: { label: Partial<Record<Lang, string>>; to: string }
}

export interface LiveChatConfig {
  enabled: boolean
  agent: { name: string; initials: string }
  greeting: Partial<Record<Lang, string>>
  /** Channels open in a new tab: wa.me/<number>, m.me/<page>, mailto:… — leave a channel out if you do not run it. */
  channels: { kind: 'whatsapp' | 'messenger' | 'email' | 'phone'; label: Partial<Record<Lang, string>>; href: string }[]
}
