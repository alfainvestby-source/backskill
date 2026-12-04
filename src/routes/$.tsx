import { createFileRoute, notFound } from '@tanstack/react-router'
import { permanentRedirect } from '../lib/redirect'
import { Breadcrumbs, BreadcrumbItem } from '@astryxdesign/core/Breadcrumbs'
import { AppLink } from '../components/AppLink'
import { Blocks } from '../components/Blocks'
import { JsonLd } from '../components/JsonLd'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { alternatesFor, breadcrumbsFor, contentFor, pageById, pathFor, resolvePath, SITE_URL } from '../content'
import { resolveFacts } from '../content/facts'
import { shareImages } from '../content/share'
import { getLocale, LOCALES, localizeText, ui } from '../content/locales'

export const Route = createFileRoute('/$')({
  loader: ({ params, location }) => {
    const parts = (params._splat ?? '').split('/').filter(Boolean)
    const locale = getLocale(parts[0]?.toLowerCase())
    if (!locale) throw notFound({ data: { locale: 'en' } })
    if (parts[0] !== locale.code) throw permanentRedirect(location.pathname.toLowerCase())
    const page = resolvePath(locale, parts.slice(1).join('/'))
    if (!page) throw notFound({ data: { locale: locale.code } })
    if (!location.pathname.endsWith('/')) throw permanentRedirect(location.pathname + '/')
    return { locale: locale.code, pageId: page.id }
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {}
    const locale = getLocale(loaderData.locale)!
    const page = pageById(loaderData.pageId)!
    const c = contentFor(page, locale)!
    const url = SITE_URL + pathFor(page.id, locale)!
    const title = localizeText(resolveFacts(c.title, locale), locale)
    const description = localizeText(resolveFacts(c.description, locale), locale)
    const img = shareImages(locale.lang)
    return {
      meta: [
        { title },
        { name: 'description', content: description },
        // max-image-preview:large lets Google show a large thumbnail next to the result
        { name: 'robots', content: page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large' },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:url', content: url },
        { property: 'og:locale', content: locale.hreflang.replace('-', '_') },
        // wide image for WhatsApp, LinkedIn, Facebook, X; the square one is offered to Google via JSON-LD
        { property: 'og:image', content: img.wide.url },
        { property: 'og:image:type', content: 'image/png' },
        { property: 'og:image:width', content: String(img.wide.width) },
        { property: 'og:image:height', content: String(img.wide.height) },
        { property: 'og:image:alt', content: img.alt },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: img.wide.url },
        { name: 'twitter:image:alt', content: img.alt },
      ],
      links: [
        { rel: 'canonical', href: url },
        ...(page.noindex ? [] : alternatesFor(page).map((a) => ({ rel: 'alternate', hrefLang: a.hreflang, href: a.href }))),
      ],
    }
  },
  component: PageView,
  notFoundComponent: NotFoundView,
})

function PageView() {
  const data = Route.useLoaderData()
  const locale = getLocale(data.locale)!
  const page = pageById(data.pageId)!
  const content = contentFor(page, locale)!
  const crumbs = breadcrumbsFor(page, locale)
  const url = SITE_URL + pathFor(page.id, locale)!
  return (
    <>
      <SiteHeader locale={locale} pageId={page.id} />
      <main id="main">
        {crumbs.length > 1 && (
          <div className="wrap crumbs">
            <Breadcrumbs>
              {crumbs.map((c, i) => (
                <BreadcrumbItem key={c.href} href={c.href} as={AppLink} isCurrent={i === crumbs.length - 1}>{localizeText(c.label, locale)}</BreadcrumbItem>
              ))}
            </Breadcrumbs>
          </div>
        )}
        <Blocks blocks={content.blocks} locale={locale} />
      </main>
      <SiteFooter locale={locale} pageId={page.id} />
      <JsonLd page={page} content={content} locale={locale} crumbs={crumbs} url={url} />
    </>
  )
}

function NotFoundView({ data }: { data?: unknown }) {
  const code = (data as { locale?: string } | undefined)?.locale
  const locale = getLocale(code) ?? LOCALES[0]
  const t = ui(locale.lang)
  return (
    <>
      <SiteHeader locale={locale} />
      <main id="main" className="wrap notfound">
        <h1>{t.notFound}</h1>
        <p>{t.notFoundBody}</p>
        <p><AppLink href={pathFor('home', locale) ?? '/en/'}>{t.backHome}</AppLink></p>
      </main>
      <SiteFooter locale={locale} />
    </>
  )
}
