import type { ReactNode } from 'react'
import { HeadContent, Scripts, createRootRoute, useRouterState } from '@tanstack/react-router'
import { Theme } from '@astryxdesign/core/theme'
import { LinkProvider } from '@astryxdesign/core/Link'
import { InternationalizationProvider } from '@astryxdesign/core/i18n'
import { neutralTheme } from '@astryxdesign/theme-neutral'
import deDE from '@astryxdesign/core/locales/de-DE.generated.js'
import svSE from '@astryxdesign/core/locales/sv-SE.generated.js'
import noNO from '@astryxdesign/core/locales/no-NO.generated.js'
import daDK from '@astryxdesign/core/locales/da-DK.generated.js'
import fiFI from '@astryxdesign/core/locales/fi-FI.generated.js'
import fontsCss from '@astryxdesign/theme-neutral/fonts.css?url'
import resetCss from '@astryxdesign/core/reset.css?url'
import astryxCss from '@astryxdesign/core/astryx.css?url'
import themeCss from '@astryxdesign/theme-neutral/theme.css?url'
import appCss from '../styles.css?url'
import componentsCss from '../components.css?url'
import nodThemeCss from '../themes/nod.css?url'
import sparkThemeCss from '../themes/spark.css?url'
import motionCss from '../themes/motion.css?url'
import { AppLink } from '../components/AppLink'
import { LOCALES, ui } from '../content/locales'
import { hrefFor } from '../content'
import { ANNOUNCEMENT, LIVE_CHAT } from '../content/site'
import { AnnouncementBar } from '../components/AnnouncementBar'
import { LiveChat } from '../components/LiveChat'
import { ThemePicker } from '../components/ThemePicker'
import { ConsentBanner } from '../components/ConsentBanner'
import { DEFAULT_MOTION, DEFAULT_THEME, PICKER_ENABLED, themeBootScript } from '../themes/registry'

// Astryx ships de, sv, no, da, fi catalogs; et, lv, lt fall back to English until we add our own (see docs/prd.md §10).
const catalogs = { 'de-DE': deDE, 'de-AT': deDE, 'de-CH': deDE, 'sv-SE': svSE, 'nb-NO': noNO, 'da-DK': daDK, 'fi-FI': fiFI }

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#0b6e4f' },
      { property: 'og:site_name', content: 'BackSkill' },
    ],
    links: [
      { rel: 'stylesheet', href: fontsCss },
      { rel: 'stylesheet', href: resetCss },
      { rel: 'stylesheet', href: astryxCss },
      { rel: 'stylesheet', href: themeCss },
      { rel: 'stylesheet', href: appCss },
      { rel: 'stylesheet', href: componentsCss },
      { rel: 'stylesheet', href: nodThemeCss },
      { rel: 'stylesheet', href: sparkThemeCss },
      { rel: 'stylesheet', href: motionCss },
      { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: ReactNode }) {
  const first = useRouterState({ select: (s) => s.location.pathname.split('/')[1] })
  const locale = LOCALES.find((l) => l.code === first) ?? LOCALES[0]
  return (
    <html lang={locale.hreflang} data-astryx-theme="neutral" data-bs-theme={DEFAULT_THEME} data-bs-motion={DEFAULT_MOTION || undefined} suppressHydrationWarning>
      <head>
        {/* applies a stored or ?theme= choice before first paint */}
        <script dangerouslySetInnerHTML={{ __html: themeBootScript() }} />
        <HeadContent />
      </head>
      <body>
        {/* intro (motion packs only, at most every 12 h); hidden unless <html data-bs-intro> */}
        <div className="bs-intro" aria-hidden="true">
          <svg viewBox="0 0 22 22" width="72" height="72"><rect x="2" y="2" width="18" height="8" rx="2" fill="currentColor" opacity=".45" /><rect x="2" y="12" width="18" height="8" rx="2" fill="currentColor" /></svg>
        </div>
        <InternationalizationProvider locale={locale.hreflang} messages={catalogs}>
          <Theme theme={neutralTheme}>
            <LinkProvider component={AppLink}>
              {ANNOUNCEMENT.enabled && (
                <AnnouncementBar config={ANNOUNCEMENT} lang={locale.lang} closeLabel={ui(locale.lang).close}
                  href={ANNOUNCEMENT.link ? hrefFor(ANNOUNCEMENT.link.to, locale).href : undefined} />
              )}
              {children}
              {LIVE_CHAT.enabled && (
                <LiveChat config={LIVE_CHAT} lang={locale.lang} labels={{ open: ui(locale.lang).chatOpen, close: ui(locale.lang).chatClose, online: ui(locale.lang).online }} />
              )}
            </LinkProvider>
          </Theme>
        </InternationalizationProvider>
        <ConsentBanner lang={locale.lang} privacyHref={hrefFor('privacy', locale).href} />
        {PICKER_ENABLED && <ThemePicker />}
        <Scripts />
      </body>
    </html>
  )
}
