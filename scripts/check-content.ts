/**
 * Content QA for BackSkill (docs/prd.md §16 definition of done).
 *  - title ≤ 60 chars, meta description 120–160 chars (after fact resolution)
 *  - exactly one hero (H1) per page, as the first block
 *  - every internal link target (CTA, cards, nav, footer) exists
 *  - unique paths per language
 *  - unconfirmed facts: listed as a warning; STRICT_FACTS=1 turns them into errors (use before production launch)
 */
import { PAGES, pageById, PUBLISHED } from '../src/content'
import { resolveFacts, unconfirmedFacts } from '../src/content/facts'
import { navFor, footerFor } from '../src/content/nav'
import type { Lang } from '../src/content/types'

const errors: string[] = []
const warnings: string[] = []

for (const page of PAGES) {
  for (const [lang, c] of Object.entries(page.content)) {
    const loc = PUBLISHED.find((l) => l.lang === lang) ?? PUBLISHED[0]
    const title = resolveFacts(c!.title, loc)
    const desc = resolveFacts(c!.description, loc)
    if (title.length > 60) errors.push(`${page.id}/${lang}: title ${title.length} chars > 60: "${title}"`)
    if (desc.length < 110 || desc.length > 160) warnings.push(`${page.id}/${lang}: description ${desc.length} chars (target 120–155)`)
    const heroes = c!.blocks.filter((b) => b.type === 'hero').length
    if (heroes !== 1 || c!.blocks[0]?.type !== 'hero') errors.push(`${page.id}/${lang}: needs exactly one hero (H1) as first block`)
    for (const b of c!.blocks) {
      const ctas = 'primary' in b || 'secondary' in b ? [(b as { primary?: { to: string } }).primary, (b as { secondary?: { to: string } }).secondary] : []
      for (const cta of ctas) if (cta && !cta.to.startsWith('http') && !pageById(cta.to)) errors.push(`${page.id}/${lang}: CTA → unknown page "${cta.to}"`)
      if (b.type === 'cards' || b.type === 'filtercards') for (const i of b.items) if (i.to && !pageById(i.to)) errors.push(`${page.id}/${lang}: card → unknown page "${i.to}"`)
      if (b.type === 'pricing') for (const pl of b.plans) if (!pl.cta.to.startsWith('http') && !pageById(pl.cta.to)) errors.push(`${page.id}/${lang}: plan CTA → unknown page "${pl.cta.to}"`)
    }
  }
  if (page.parent && !pageById(page.parent)) errors.push(`${page.id}: unknown parent "${page.parent}"`)
}

for (const lang of ['en', 'de', 'sv'] as Lang[]) {
  const seen = new Map<string, string>()
  for (const p of PAGES) {
    const path = p.content[lang]?.path
    if (path === undefined) continue
    if (seen.has(path)) errors.push(`${lang}: duplicate path "${path}" (${seen.get(path)} and ${p.id})`)
    seen.set(path, p.id)
  }
  for (const g of navFor(lang)) for (const id of [g.to, g.intro?.to, g.promo?.to, ...(g.items ?? []).map((i) => i.to)].filter(Boolean) as string[]) if (!pageById(id)) errors.push(`nav/${lang}: unknown page "${id}"`)
  for (const c of footerFor(lang)) for (const i of c.items) if (i.to && !pageById(i.to)) errors.push(`footer/${lang}: unknown page "${i.to}"`)
}

const open = unconfirmedFacts()
if (open.length) (process.env.STRICT_FACTS === '1' ? errors : warnings).push(`Unconfirmed facts (fallback wording shown): ${open.join(', ')}`)

for (const w of warnings) console.warn('⚠', w)
for (const e of errors) console.error('✖', e)
console.log(`${PAGES.length} pages, ${errors.length} errors, ${warnings.length} warnings`)
process.exit(errors.length ? 1 : 0)
