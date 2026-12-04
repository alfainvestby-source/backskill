import { AppLink } from './AppLink'
import { hrefFor } from '../content'
import { factValue } from '../content/facts'
import { localizeText, ui } from '../content/locales'
import { footerFor } from '../content/nav'
import type { LocaleConfig } from '../content/types'
import { MarketSwitcher } from './SiteHeader'

const COOKIE_SETTINGS: Partial<Record<string, string>> = { en: 'Cookie settings', de: 'Cookie-Einstellungen', sv: 'Cookieinställningar' }

export function SiteFooter({ locale, pageId }: { locale: LocaleConfig; pageId?: string }) {
  const t = ui(locale.lang)
  const cols = footerFor(locale.lang)
  const L = (s: string) => localizeText(s, locale)
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-brand">
          <p className="foot-name">BackSkill</p>
          <p>{L(t.footerTag)}</p>
          <p className="foot-contact">{factValue('email_sales', locale)}<br />{factValue('phone_display', locale)}</p>
          <MarketSwitcher locale={locale} pageId={pageId} />
        </div>
        <div className="foot-cols">
          {cols.map((c) => (
            <div key={c.title}>
              <p className="foot-title">{L(c.title)}</p>
              <ul>
                {c.items.map((i) => (
                  <li key={i.label}>{i.to ? <AppLink href={hrefFor(i.to, locale).href}>{L(i.label)}</AppLink> : L(i.label)}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <p className="wrap legal-line">© {year} {factValue('legal_entity', locale)} · <a href="#cookie-settings" data-cookie-settings>{COOKIE_SETTINGS[locale.lang] ?? COOKIE_SETTINGS.en}</a></p>
    </footer>
  )
}
