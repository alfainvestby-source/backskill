import { alternatesFor, contentFor, PAGES, pathFor, PUBLISHED, SITE_URL } from '../content'
import { factValue, resolveFacts } from '../content/facts'
import { FAQ } from '../content/faq'
import { LOCALES } from '../content/locales'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const BUILD_DATE = new Date().toISOString().slice(0, 10)

export function sitemapXml(): string {
  const urls: string[] = []
  for (const page of PAGES) {
    if (page.noindex) continue
    const alts = alternatesFor(page)
    for (const l of PUBLISHED) {
      const p = pathFor(page.id, l)
      if (!p) continue
      urls.push(
        `<url><loc>${esc(SITE_URL + p)}</loc><lastmod>${BUILD_DATE}</lastmod>` +
          alts.map((a) => `<xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${esc(a.href)}"/>`).join('') +
          `</url>`,
      )
    }
  }
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`
}

export function robotsTxt(): string {
  // Staging guard: set ROBOTS_DISALLOW=1 on any non-production host.
  if (process.env.ROBOTS_DISALLOW === '1') return 'User-agent: *\nDisallow: /\n'
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /_serverFn/',
    '',
    '# AI search and assistant crawlers are welcome',
    'User-agent: GPTBot', 'Allow: /', '',
    'User-agent: OAI-SearchBot', 'Allow: /', '',
    'User-agent: ClaudeBot', 'Allow: /', '',
    'User-agent: PerplexityBot', 'Allow: /', '',
    'User-agent: Google-Extended', 'Allow: /', '',
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ].join('\n')
}

export function llmsTxt(full = false): string {
  const en = LOCALES[0]
  const T = (s: string) => resolveFacts(s, en)
  const lines = [
    '# BackSkill',
    '',
    '> BackSkill recruits, verifies and relocates skilled workers (registered nurses, care assistants, chefs, CE truck drivers, electricians, welders) for employers in Germany, Austria, Switzerland, Sweden, Norway, Denmark, Finland, Estonia, Latvia and Lithuania. Employers review 3 verified dossiers and hire on their own contract (direct hire), or take EU skilled workers on time-boxed secondment (Bridge). BackSkill handles recognition of qualifications, work permits, visas and onboarding.',
    '',
    `Last updated: ${BUILD_DATE}.${full ? '' : ' Full version: ' + SITE_URL + '/llms-full.txt'}`,
    '',
    '## Core facts',
    '- Models: Direct hire (the employer’s own contract) · Bridge (EU secondment with A1 certificate)',
    '- BackSkill Verified: credentials checked at source, practical skills test, two reference calls, CEFR language test',
    `- Fees: ${T('{{fee_from}}')}, paid in milestones; replacement guarantee included`,
    '- Candidates never pay fees (employer pays)',
    '- People make every selection decision; automation is not used to rank or reject candidates',
    `- Contact: ${factValue('email_sales', en)}`,
    '',
    '## Key pages',
    ...PAGES.filter((p) => !p.noindex && p.content.en).map((p) => `- [${p.content.en!.title.split(' | ')[0]}](${SITE_URL}${pathFor(p.id, en)}): ${T(p.content.en!.description)}`),
    '',
    '## Other languages',
    ...PUBLISHED.filter((l) => l.code !== 'en').map((l) => `- ${l.label}: ${SITE_URL}/${l.code}/`),
  ]
  if (full) {
    lines.push('', '## Frequently asked questions')
    for (const f of FAQ) lines.push('', `### ${f.q.en}`, T(f.a.en ?? ''))
    lines.push('', '## Page summaries')
    for (const p of PAGES) {
      const c = contentFor(p, en)
      if (!c || p.noindex) continue
      lines.push('', `### ${c.title.split(' | ')[0]}`, SITE_URL + pathFor(p.id, en))
      for (const b of c.blocks) {
        if (b.type === 'text') lines.push(`- ${T(b.h2)}: ${T(b.body.join(' '))}`)
        if (b.type === 'facts') lines.push(`- ${T(b.h2)}: ${b.rows.map(([k, v]) => `${k}: ${T(v)}`).join('; ')}`)
      }
    }
  }
  return lines.join('\n') + '\n'
}
