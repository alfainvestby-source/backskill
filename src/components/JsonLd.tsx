import { SITE_URL } from '../content'
import { faqById } from '../content/faq'
import { factValue, resolveFacts } from '../content/facts'
import { LOGO_URL, shareImages } from '../content/share'
import { SOCIAL } from '../content/site'
import type { Lang, LocaleConfig, LocalizedPage, Page } from '../content/types'

/** JSON-LD per template: Organization (site-wide), BreadcrumbList, page type, FAQPage. */
export function JsonLd({ page, content, locale, crumbs, url }: { page: Page; content: LocalizedPage; locale: LocaleConfig; crumbs: { label: string; href: string }[]; url: string }) {
  const org = {
    '@type': 'EmploymentAgency',
    '@id': `${SITE_URL}/#org`,
    name: 'BackSkill',
    url: SITE_URL,
    logo: { '@type': 'ImageObject', url: LOGO_URL, width: 512, height: 512 },
    email: factValue('email_sales', locale),
    areaServed: ['DE', 'AT', 'CH', 'SE', 'NO', 'DK', 'FI', 'EE', 'LV', 'LT'],
    sameAs: Object.values(SOCIAL),
    slogan: locale.lang === 'de' ? 'Fachkräfte, die Ihren Betrieb tragen.' : locale.lang === 'sv' ? 'Kompetensen som säkrar din drift.' : 'The skill that backs your operation.',
  }
  const graph: object[] = [org]
  if (page.id === 'home') graph.push({ '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL, name: 'BackSkill', inLanguage: locale.hreflang, publisher: { '@id': `${SITE_URL}/#org` } })
  if (crumbs.length > 1) graph.push({ '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: SITE_URL + c.href })) })

  // image: square first (Google's search thumbnail), then wide (1.91:1)
  const img = shareImages(locale.lang)
  const image = [img.square, img.wide].map((i) => ({ '@type': 'ImageObject', url: i.url, width: i.width, height: i.height }))
  const base = { '@id': url, url, name: content.title.split(' | ')[0], description: content.description, inLanguage: locale.hreflang, image }
  const page_ = { ...base, primaryImageOfPage: image[0] } // primaryImageOfPage only exists on WebPage types
  if (page.schema === 'service') graph.push({ '@type': 'Service', ...base, provider: { '@id': `${SITE_URL}/#org` }, serviceType: 'International recruitment' })
  else if (page.schema === 'article') graph.push({ '@type': 'Article', ...base, headline: base.name, publisher: { '@id': `${SITE_URL}/#org` } })
  else if (page.schema === 'collection') graph.push({ '@type': 'CollectionPage', ...page_ })
  else if (page.schema === 'about') graph.push({ '@type': 'AboutPage', ...page_ })
  else if (page.schema === 'contact') graph.push({ '@type': 'ContactPage', ...page_ })
  else if (page.schema === 'tool') graph.push({ '@type': 'WebApplication', ...base, applicationCategory: 'BusinessApplication', offers: { '@type': 'Offer', price: '0', priceCurrency: locale.currency } })
  else graph.push({ '@type': 'WebPage', ...page_ })

  const faqIds = content.blocks.flatMap((b) => (b.type === 'faq' ? b.ids : []))
  const faqs = faqIds.map((id) => faqById(id)).filter(Boolean)
  if (faqs.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f!.q[locale.lang as Lang] ?? f!.q.en,
        acceptedAnswer: { '@type': 'Answer', text: resolveFacts(f!.a[locale.lang as Lang] ?? f!.a.en ?? '', locale) },
      })),
    })
  }
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
