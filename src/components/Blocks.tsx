import { Button } from '@astryxdesign/core/Button'
import { Card } from '@astryxdesign/core/Card'
import { Badge } from '@astryxdesign/core/Badge'
import { Collapsible, CollapsibleGroup } from '@astryxdesign/core/Collapsible'
import { Stepper, Step } from '@astryxdesign/core/Stepper'
import { ArrowUpRight } from 'lucide-react'
import { AppLink } from './AppLink'
import { Calculator } from './Calculator'
import { LeadForm } from './LeadForm'
import { Marquee } from './Marquee'
import { FilterCards } from './FilterCards'
import { SiteSearch } from './SiteSearch'
import { Pricing } from './Pricing'
import { Testimonials } from './Testimonials'
import { LiveChat } from './LiveChat'
import { AnnouncementBar } from './AnnouncementBar'
import { ANNOUNCEMENT, LIVE_CHAT } from '../content/site'
import { hrefFor } from '../content'
import { faqById } from '../content/faq'
import { resolveFacts } from '../content/facts'
import { localizeText, ui } from '../content/locales'
import type { Block, Cta, Lang, LocaleConfig } from '../content/types'

export function Blocks({ blocks, locale }: { blocks: Block[]; locale: LocaleConfig }) {
  const T = (s: string) => localizeText(resolveFacts(s, locale), locale)
  return <>{blocks.map((b, i) => <BlockView key={i} block={b} locale={locale} T={T} first={i === 0} />)}</>
}

function CtaButton({ cta, locale, variant, T }: { cta: Cta; locale: LocaleConfig; variant: 'primary' | 'secondary'; T: (s: string) => string }) {
  const href = cta.to.startsWith('http') ? cta.to : hrefFor(cta.to, locale).href
  // Pill + arrow disc (Theme 2). Every part links to the same place, so clicking anywhere works; the discs are duplicate
  // links hidden from assistive tech and the tab order (one tab stop, one announced link). Two discs: on hover the left
  // one grows out from behind the pill while the right one shrinks into it (motion.css §7). Hidden in themes without discs.
  const disc = (side: 'l' | 'r') => (
    <AppLink className={`cta-arrow cta-arrow-${side}`} href={href} tabIndex={-1} aria-hidden="true"><ArrowUpRight size={22} strokeWidth={1.75} /></AppLink>
  )
  return (
    <span className="cta-pair" data-variant={variant}>
      {disc('l')}
      <Button label={T(cta.label)} variant={variant} size="lg" href={href} as={AppLink} />
      {disc('r')}
    </span>
  )
}

function BlockView({ block: b, locale, T, first }: { block: Block; locale: LocaleConfig; T: (s: string) => string; first: boolean }) {
  switch (b.type) {
    case 'hero':
      return (
        <section className={`hero${first ? ' hero-first' : ''}`}>
          <div className="wrap hero-grid">
            <div>
              <h1>{T(b.h1)}</h1>
              <p className="lead">{T(b.lead)}</p>
              {b.search && (
                <SiteSearch locale={locale} placeholder={T(b.search.placeholder)} suggestions={b.search.suggestions.map(T)}
                  labels={{ search: ui(locale.lang).search, clear: ui(locale.lang).clear, none: ui(locale.lang).noResults, faq: ui(locale.lang).faqTag }} />
              )}
              {(b.primary || b.secondary) && (
                <div className="ctas">
                  {b.primary && <CtaButton cta={b.primary} locale={locale} variant="primary" T={T} />}
                  {b.secondary && <CtaButton cta={b.secondary} locale={locale} variant="secondary" T={T} />}
                </div>
              )}
              {b.note && <p className="hero-note">{T(b.note)}</p>}
              {b.badges && <ul className="badges">{b.badges.map((x) => <li key={x}><Badge label={T(x)} variant="success" /></li>)}</ul>}
            </div>
            {(b.visual || b.image) && <HeroVisual lang={locale.lang} image={b.image} />}
          </div>
        </section>
      )
    case 'text':
      return (
        <section className="band">
          <div className={`wrap${b.aside ? ' split' : ''}`}>
            <div className="prose">
              <h2>{T(b.h2)}</h2>
              {b.body.map((p, i) => <p key={i}>{T(p)}</p>)}
            </div>
            {b.aside && <ul className="aside">{b.aside.map((x) => <li key={x}>{T(x)}</li>)}</ul>}
          </div>
        </section>
      )
    case 'dossiers':
      return (
        <section className="band tint">
          <div className="wrap">
            {/* inline span: its background runs along all lines in reading order (used by the scroll text fill) */}
            <h2 className="statement"><span className="fill-text">{T(b.h2)}</span></h2>
            <p className="intro">{T(b.body)}</p>
            {b.funnel && (
              <figure className="funnel">
                <ol>
                  {b.funnel.map((f, i) => (
                    <li key={f.label} className={f.highlight ? 'hl' : undefined} style={{ ['--w' as string]: `${100 - i * (70 / Math.max(1, b.funnel!.length - 1))}%` }}>
                      <span className="funnel-bar"><b>{T(f.value)}</b> {T(f.label)}</span>
                    </li>
                  ))}
                </ol>
                {b.funnelNote && <figcaption className="note">{T(b.funnelNote)}</figcaption>}
              </figure>
            )}
            <div className="dossiers">{SAMPLE_DOSSIERS[(locale.lang in SAMPLE_DOSSIERS ? locale.lang : 'en') as 'en'].map((d) => <Dossier key={d.role} d={d} />)}</div>
            <p className="note">{T(b.note)}</p>
          </div>
        </section>
      )
    case 'steps':
      return (
        <section className="band">
          <div className="wrap">
            <h2>{T(b.h2)}</h2>
            {b.body && <p className="intro">{T(b.body)}</p>}
            <Stepper activeStep={-1} orientation="vertical" label={T(b.h2)} className="steps">
              {b.steps.map((s, i) => <Step key={i} step={i} label={T(s.label)} description={T(s.description)} indicator="number" />)}
            </Stepper>
          </div>
        </section>
      )
    case 'cards':
      return (
        <section className="band">
          <div className="wrap">
            <h2>{T(b.h2)}</h2>
            {b.body && <p className="intro">{T(b.body)}</p>}
            <div className="cards">
              {b.items.map((c) => {
                const inner = (
                  <Card padding={5} className="card">
                    <h3>{T(c.title)}</h3>
                    <p>{T(c.text)}</p>
                    {c.to && <span className="more" aria-hidden="true">→</span>}
                  </Card>
                )
                return c.to ? <AppLink key={c.title} className="card-link" href={hrefFor(c.to, locale).href}>{inner}</AppLink> : <div key={c.title}>{inner}</div>
              })}
            </div>
          </div>
        </section>
      )
    case 'list':
      return (
        <section className="band">
          <div className="wrap">
            <h2>{T(b.h2)}</h2>
            {b.body && <p className="intro">{T(b.body)}</p>}
            <ul className="checklist">{b.items.map((x) => <li key={x}>{T(x)}</li>)}</ul>
          </div>
        </section>
      )
    case 'compare':
      return (
        <section className="band">
          <div className="wrap">
            <h2>{T(b.h2)}</h2>
            {b.body && <p className="intro">{T(b.body)}</p>}
            <div className="table-wrap">
              <table className="compare">
                <thead><tr>{b.head.map((h, i) => <th key={i} scope="col">{T(h)}</th>)}</tr></thead>
                <tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => j === 0 ? <th key={j} scope="row">{T(c)}</th> : <td key={j} data-l={T(b.head[j])}>{T(c)}</td>)}</tr>)}</tbody>
              </table>
            </div>
            {b.note && <p className="note">{T(b.note)}</p>}
          </div>
        </section>
      )
    case 'facts':
      return (
        <section className="band">
          <div className="wrap">
            <h2>{T(b.h2)}</h2>
            {b.body && <p className="intro">{T(b.body)}</p>}
            <dl className="facts">{b.rows.map(([k, v]) => <div key={k}><dt>{T(k)}</dt><dd>{T(v)}</dd></div>)}</dl>
            {b.note && <p className="note">{T(b.note)}</p>}
          </div>
        </section>
      )
    case 'faq': {
      const t = ui(locale.lang)
      const items = b.ids.flatMap((id) => {
        const f = faqById(id)
        const q = f?.q[locale.lang as Lang] ?? f?.q.en
        const a = f?.a[locale.lang as Lang] ?? f?.a.en
        return q && a ? [{ id, q, a }] : []
      })
      return (
        <section className="band tint faq-band" id="faq">
          <div className="wrap faq-layout">
            <div className="faq-aside">
              <p>{T(t.faqAside)}</p>
              <CtaButton cta={{ label: t.faqAsideCta, to: 'book' }} locale={locale} variant="primary" T={T} />
            </div>
            <div className="faq-main">
              <h2>{T(b.h2)}</h2>
              {/* type="single": opening one question closes the others. Closed answers stay in the HTML (crawlable). */}
              <div className="faq">
                <CollapsibleGroup type="single" defaultValue={items[0]?.id}>
                  {items.map((f) => (
                    <Collapsible key={f.id} value={f.id} trigger={<span className="faq-q">{T(f.q)}</span>}><p className="faq-a">{T(f.a)}</p></Collapsible>
                  ))}
                </CollapsibleGroup>
              </div>
            </div>
          </div>
        </section>
      )
    }
    case 'calculator':
      return (
        <section className="band">
          <div className="wrap">
            <h2>{T(b.h2)}</h2>
            {b.body && <p className="intro">{T(b.body)}</p>}
            <Calculator locale={locale} />
          </div>
        </section>
      )
    case 'leadform':
      return (
        <section className="band">
          <div className="wrap narrow">
            <h2>{T(b.h2)}</h2>
            <LeadForm locale={locale} />
          </div>
        </section>
      )
    case 'marquee':
      return <Marquee label={b.label} items={b.items} T={T} />
    case 'filtercards':
      return (
        <section className="band">
          <div className="wrap">
            <h2>{T(b.h2)}</h2>
            {b.body && <p className="intro">{T(b.body)}</p>}
            <FilterCards items={b.items.map((i) => ({ ...i, title: T(i.title), text: T(i.text), tag: T(i.tag) }))} allLabel={T(b.allLabel)} searchLabel={T(b.searchLabel)} hrefFor={(id) => hrefFor(id, locale).href} />
          </div>
        </section>
      )
    case 'pricing':
      return (
        <section className="band">
          <div className="wrap">
            <h2 className="center">{T(b.h2)}</h2>
            {b.body && <p className="intro center">{T(b.body)}</p>}
            <Pricing block={b} T={T} hrefFor={(to) => hrefFor(to, locale).href} />
          </div>
        </section>
      )
    case 'testimonials':
      return (
        <section className="band">
          <div className="wrap">
            <h2>{T(b.h2)}</h2>
            {b.body && <p className="intro">{T(b.body)}</p>}
            <Testimonials block={b} T={T} prevLabel={ui(locale.lang).prev} nextLabel={ui(locale.lang).next} />
          </div>
        </section>
      )
    case 'demo': {
      const t = ui(locale.lang)
      return (
        <section className="band">
          <div className="wrap">
            <h2>{T(b.h2)}</h2>
            {b.body && <p className="intro">{T(b.body)}</p>}
            <div className="demo-stage">
              {b.component === 'livechat' && <LiveChat config={LIVE_CHAT} lang={locale.lang} mode="inline" labels={{ open: t.chatOpen, close: t.chatClose, online: t.online }} />}
              {b.component === 'announcement' && <AnnouncementBar config={ANNOUNCEMENT} lang={locale.lang} href={ANNOUNCEMENT.link ? hrefFor(ANNOUNCEMENT.link.to, locale).href : undefined} closeLabel={t.close} preview />}
              {b.component === 'megamenu' && <p className="demo-note">↑ Hover or focus Industries, Roles, How it works, Compliance or Resources in the header.</p>}
            </div>
          </div>
        </section>
      )
    }
    case 'cta':
      return (
        <section className="cta-band">
          <div className="wrap">
            <h2>{T(b.h2)}</h2>
            <p>{T(b.body)}</p>
            <div className="ctas">
              {b.primary && <CtaButton cta={b.primary} locale={locale} variant="primary" T={T} />}
              {b.secondary && <CtaButton cta={b.secondary} locale={locale} variant="secondary" T={T} />}
            </div>
          </div>
        </section>
      )
  }
}

// ---------------------------------------------------------------- dossier visual (anonymised sample data, labelled on the page)
interface SampleDossier { role: string; meta: string; checks: string[]; lang: string; avail: string }
const SAMPLE_DOSSIERS: Record<'en' | 'de' | 'sv', SampleDossier[]> = {
  en: [
    { role: 'Registered nurse', meta: '7 years · internal medicine', checks: ['Credentials', 'Skills test', 'References', 'Language'], lang: 'B2', avail: 'Ready to interview' },
    { role: 'Registered nurse', meta: '5 years · surgery', checks: ['Credentials', 'Skills test', 'References', 'Language'], lang: 'B2', avail: 'Ready to interview' },
    { role: 'Registered nurse', meta: '9 years · intensive care', checks: ['Credentials', 'Skills test', 'References', 'Language'], lang: 'B2', avail: 'Ready to interview' },
  ],
  de: [
    { role: 'Pflegefachkraft', meta: '7 Jahre · Innere Medizin', checks: ['Nachweise', 'Fachtest', 'Referenzen', 'Sprache'], lang: 'B2', avail: 'Interviewbereit' },
    { role: 'Pflegefachkraft', meta: '5 Jahre · Chirurgie', checks: ['Nachweise', 'Fachtest', 'Referenzen', 'Sprache'], lang: 'B2', avail: 'Interviewbereit' },
    { role: 'Pflegefachkraft', meta: '9 Jahre · Intensivpflege', checks: ['Nachweise', 'Fachtest', 'Referenzen', 'Sprache'], lang: 'B2', avail: 'Interviewbereit' },
  ],
  sv: [
    { role: 'Sjuksköterska', meta: '7 år · internmedicin', checks: ['Meriter', 'Yrkestest', 'Referenser', 'Språk'], lang: 'B2', avail: 'Redo för intervju' },
    { role: 'Sjuksköterska', meta: '5 år · kirurgi', checks: ['Meriter', 'Yrkestest', 'Referenser', 'Språk'], lang: 'B2', avail: 'Redo för intervju' },
    { role: 'Sjuksköterska', meta: '9 år · intensivvård', checks: ['Meriter', 'Yrkestest', 'Referenser', 'Språk'], lang: 'B2', avail: 'Redo för intervju' },
  ],
}

function Dossier({ d }: { d: SampleDossier }) {
  return (
    <Card padding={5} className="dossier">
      <div className="dossier-head">
        <span className="avatar" aria-hidden="true" />
        <div><p className="dossier-role">{d.role}</p><p className="dossier-meta">{d.meta}</p></div>
        <Badge label={d.lang} variant="info" />
      </div>
      <ul className="dossier-checks">{d.checks.map((c) => <li key={c}><span aria-hidden="true">✓</span> {c}</li>)}</ul>
      <p className="dossier-avail">{d.avail}</p>
    </Card>
  )
}

/** Hero picture. Real image if given; otherwise an illustrated mock: CVs vs three dossiers (default themes)
 *  or an employer "live status" dashboard (Theme 2). Decorative, so hidden from assistive tech. */
const DASH: Record<'en' | 'de' | 'sv', { nav: string[]; title: string; kpi: string[]; steps: string[]; rows: [string, string, number, string][] }> = {
  en: { nav: ['Overview', 'Positions', 'Documents', 'Messages'], title: 'Your positions · live status', kpi: ['5 positions open', '3 hired', '1 started'],
    steps: ['Shortlist', 'Interview', 'Recognition', 'Visa', 'First day'],
    rows: [['Registered nurse', 'Ward 3', 3, 'R. A. hired · visa booked'], ['Registered nurse', 'Ward 5', 1, '3 dossiers · interviews Thursday'], ['Truck driver (CE)', 'Depot North', 2, 'J. K. hired · licence conversion'], ['Chef', 'Hotel kitchen', 5, 'L. M. started'], ['Electrician', 'Plant 2', 0, 'Shortlist in progress']] },
  de: { nav: ['Übersicht', 'Stellen', 'Unterlagen', 'Nachrichten'], title: 'Ihre Stellen · Status live', kpi: ['5 Stellen offen', '3 eingestellt', '1 gestartet'],
    steps: ['Auswahl', 'Interview', 'Anerkennung', 'Visum', 'Erster Tag'],
    rows: [['Pflegefachkraft', 'Station 3', 3, 'R. A. eingestellt · Visumstermin'], ['Pflegefachkraft', 'Station 5', 1, '3 Dossiers · Interviews Donnerstag'], ['Berufskraftfahrer (CE)', 'Depot Nord', 2, 'J. K. eingestellt · Führerschein'], ['Koch', 'Hotelküche', 5, 'L. M. gestartet'], ['Elektriker', 'Werk 2', 0, 'Auswahl läuft']] },
  sv: { nav: ['Översikt', 'Tjänster', 'Dokument', 'Meddelanden'], title: 'Era tjänster · live-status', kpi: ['5 öppna tjänster', '3 anställda', '1 har börjat'],
    steps: ['Urval', 'Intervju', 'Legitimation', 'Visum', 'Första dagen'],
    rows: [['Sjuksköterska', 'Avdelning 3', 3, 'R. A. anställd · visumtid bokad'], ['Sjuksköterska', 'Avdelning 5', 1, '3 profiler · intervjuer torsdag'], ['Lastbilschaufför (CE)', 'Depå Norr', 2, 'J. K. anställd · körkortsbyte'], ['Kock', 'Hotellkök', 5, 'L. M. har börjat'], ['Elektriker', 'Fabrik 2', 0, 'Urval pågår']] },
}

function HeroVisual({ lang, image }: { lang: Lang; image?: { src: string; alt: string } }) {
  if (image) return <div className="hero-visual has-img"><img className="hero-img" src={image.src} alt={image.alt} /></div>
  const cvs = Array.from({ length: 30 }, (_, i) => i)
  const d = DASH[(lang in DASH ? lang : 'en') as 'en']
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="cv-grid">{cvs.map((i) => <span key={i} />)}</div>
      <div className="stack">
        {[0, 1, 2].map((i) => (
          <div key={i} className="mini-dossier" style={{ ['--i' as string]: i }}>
            <span className="mini-avatar" /><span className="mini-lines"><i /><i /></span><span className="mini-check">✓✓✓✓</span>
          </div>
        ))}
      </div>
      <div className="hv-dash">
        <div className="hv-side"><span className="hv-logo" />{d.nav.map((n, i) => <span key={n} className={i === 1 ? 'on' : undefined}>{n}</span>)}</div>
        <div className="hv-main">
          <p className="hv-title">{d.title}</p>
          <div className="hv-kpis">{d.kpi.map((k) => <span key={k}>{k}</span>)}</div>
          <div className="hv-rows">
            {d.rows.map(([name, role, step, status]) => (
              <div key={name + role} className="hv-row">
                <span className="hv-av">{name.slice(0, 1)}</span>
                <span className="hv-who"><b>{name}</b><small>{role}</small></span>
                <span className="hv-steps">{d.steps.map((s, i) => <i key={s} className={i < step ? 'done' : i === step ? 'now' : undefined}>{i < step ? '✓ ' : ''}{s}</i>)}</span>
                <span className="hv-status">{status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
