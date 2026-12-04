import { AppLink } from './AppLink'
import { hrefFor } from '../content'
import { factValue } from '../content/facts'
import { localizeText, ui } from '../content/locales'
import { footerFor } from '../content/nav'
import type { LocaleConfig } from '../content/types'
import { MarketSwitcher } from './SiteHeader'
import { SOCIAL } from '../content/site'

const FOLLOW: Partial<Record<string, string>> = { en: 'Follow us', de: 'Folgen Sie uns', sv: 'Följ oss' }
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
          <a className="foot-social" href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" /></svg>
            <span>{FOLLOW[locale.lang] ?? FOLLOW.en}</span>
            <span className="sr-only"> (LinkedIn)</span>
          </a>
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
