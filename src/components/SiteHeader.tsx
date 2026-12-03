import { Button } from '@astryxdesign/core/Button'
import { AppLink } from './AppLink'
import { hrefFor, pathFor, PUBLISHED } from '../content'
import { localizeText, ui } from '../content/locales'
import { navFor } from '../content/nav'
import type { LocaleConfig } from '../content/types'

export function SiteHeader({ locale, pageId }: { locale: LocaleConfig; pageId?: string }) {
  const t = ui(locale.lang)
  const nav = navFor(locale.lang)
  const L = (s: string) => localizeText(s, locale)
  const link = (id: string) => hrefFor(id, locale)

  return (
    <header className="site-header">
      <a className="skip" href="#main">{t.skip}</a>
      <div className="bar wrap">
        <AppLink href={pathFor('home', locale) ?? '/en/'} className="brand" aria-label="BackSkill">
          <Mark /> <span>BackSkill</span>
        </AppLink>

        <nav className="primary" aria-label={t.menu}>
          <ul>
            {nav.map((g) => (
              <li key={g.label} className={g.items ? 'has-menu' : undefined}>
                {g.to ? (
                  <AppLink href={link(g.to).href} hrefLang={link(g.to).lang}>{L(g.label)}</AppLink>
                ) : (
                  <>
                    <button type="button" aria-haspopup="true">{L(g.label)}</button>
                    <ul className="menu">
                      {g.items!.map((i) => {
                        const h = link(i.to)
                        return <li key={i.to}><AppLink href={h.href} hrefLang={h.lang}>{L(i.label)}{h.lang ? <small> (EN)</small> : null}</AppLink></li>
                      })}
                    </ul>
                  </>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="tools">
          <MarketSwitcher locale={locale} pageId={pageId} />
          <Button label={t.book} variant="primary" href={link('book').href} as={AppLink} />
        </div>

        <details className="drawer">
          <summary aria-label={t.menu}><span aria-hidden="true">☰</span> {t.menu}</summary>
          <div className="drawer-panel">
            {nav.map((g) => (
              <div key={g.label} className="drawer-group">
                {g.to ? <AppLink href={link(g.to).href}>{L(g.label)}</AppLink> : (
                  <>
                    <p>{L(g.label)}</p>
                    <ul>{g.items!.map((i) => <li key={i.to}><AppLink href={link(i.to).href}>{L(i.label)}</AppLink></li>)}</ul>
                  </>
                )}
              </div>
            ))}
            <AppLink className="drawer-cta" href={link('book').href}>{t.book}</AppLink>
            <AppLink href={link('candidates').href}>{t.candidates}</AppLink>
          </div>
        </details>
      </div>
    </header>
  )
}

export function MarketSwitcher({ locale, pageId }: { locale: LocaleConfig; pageId?: string }) {
  const t = ui(locale.lang)
  return (
    <details className="market">
      <summary aria-label={t.market}>{locale.hreflang === 'en' ? 'EN' : locale.hreflang}</summary>
      <ul>
        {PUBLISHED.map((l) => {
          const target = (pageId && pathFor(pageId, l)) || pathFor('home', l) || '/en/'
          return (
            <li key={l.code}>
              <a href={target} hrefLang={l.hreflang} lang={l.hreflang} aria-current={l.code === locale.code ? 'true' : undefined}>{l.label}</a>
            </li>
          )
        })}
      </ul>
    </details>
  )
}

/** Wordmark glyph: two stacked bars, the "backbone". */
function Mark() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" focusable="false">
      <rect className="mark-top" x="2" y="2" width="18" height="8" rx="2" fill="currentColor" opacity=".35" />
      <rect className="mark-bottom" x="2" y="12" width="18" height="8" rx="2" fill="currentColor" />
    </svg>
  )
}
