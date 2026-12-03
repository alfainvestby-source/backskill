import { corePages } from './pages/core'
import { industryPages, rolePages } from './pages/industries'
import { commercialPages } from './pages/commercial'
import { compliancePages } from './pages/compliance'
import { companyPages } from './pages/company'
import { LOCALES, PUBLISHED } from './locales'
import type { LocaleConfig, LocalizedPage, Page } from './types'

export const PAGES: Page[] = [...corePages, ...industryPages, ...rolePages, ...commercialPages, ...compliancePages, ...companyPages]

export const SITE_URL = ((import.meta.env?.VITE_SITE_URL as string | undefined) ?? 'https://www.backskill.com').replace(/\/$/, '')

const byId = new Map(PAGES.map((p) => [p.id, p]))
export const pageById = (id: string) => byId.get(id)

export function contentFor(page: Page, locale: LocaleConfig): LocalizedPage | undefined {
  return page.content[locale.lang]
}

/** Absolute path (with locale prefix and trailing slash) of a page in a locale, or undefined if unpublished there. */
export function pathFor(pageId: string, locale: LocaleConfig): string | undefined {
  const page = byId.get(pageId)
  const c = page && contentFor(page, locale)
  if (!c) return undefined
  return `/${locale.code}/${c.path ? c.path + '/' : ''}`
}

/** Link target for a page from a locale: the local page if published, otherwise the English page. */
export function hrefFor(pageId: string, locale: LocaleConfig): { href: string; lang?: string } {
  const local = pathFor(pageId, locale)
  if (local) return { href: local }
  const en = LOCALES[0]
  return { href: pathFor(pageId, en) ?? '/en/', lang: 'en' }
}

/** Resolve "/de-at/kosten/" style paths. */
export function resolvePath(locale: LocaleConfig, rest: string): Page | undefined {
  const clean = rest.replace(/^\/+|\/+$/g, '')
  return PAGES.find((p) => contentFor(p, locale)?.path === clean)
}

/** hreflang alternates for a page: every published locale whose language has content. */
export function alternatesFor(page: Page): { hreflang: string; href: string }[] {
  const alts = PUBLISHED.flatMap((l) => {
    const p = pathFor(page.id, l)
    return p ? [{ hreflang: l.hreflang, href: SITE_URL + p }] : []
  })
  const en = pathFor(page.id, LOCALES[0])
  if (en) alts.push({ hreflang: 'x-default', href: SITE_URL + en })
  return alts
}

export function breadcrumbsFor(page: Page, locale: LocaleConfig): { label: string; href: string }[] {
  const chain: Page[] = []
  let cur: Page | undefined = page
  while (cur) {
    chain.unshift(cur)
    cur = cur.parent ? byId.get(cur.parent) : undefined
  }
  return chain.flatMap((p) => {
    const c = contentFor(p, locale) ?? p.content.en
    const h = hrefFor(p.id, locale)
    if (!c) return []
    return [{ label: c.crumb ?? (p.id === 'home' ? 'BackSkill' : c.title.split(' | ')[0]), href: h.href }]
  })
}

export { LOCALES, PUBLISHED }
