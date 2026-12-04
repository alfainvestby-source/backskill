import { useEffect, useState } from 'react'
import type { Lang } from '../content/types'

/**
 * Cookie consent for Google Analytics 4. Nothing is loaded or sent to Google until the visitor accepts.
 * Equal Accept / Decline buttons, nothing pre-selected; the choice is stored in localStorage and can be
 * changed later with any element carrying data-cookie-settings (footer link).
 */
export const GA_MEASUREMENT_ID = 'G-E5CSZ1G9Z3'
const KEY = 'bs-consent-v1'

const TEXT: Partial<Record<Lang, { text: string; privacy: string; accept: string; decline: string; label: string }>> = {
  en: { label: 'Cookie consent', text: 'We use Google Analytics cookies to understand how the site is used. Nothing is tracked unless you accept.', privacy: 'Privacy policy', accept: 'Accept', decline: 'Decline' },
  de: { label: 'Cookie-Einwilligung', text: 'Wir verwenden Cookies von Google Analytics, um zu verstehen, wie die Website genutzt wird. Ohne Ihre Zustimmung wird nichts erfasst.', privacy: 'Datenschutz', accept: 'Akzeptieren', decline: 'Ablehnen' },
  sv: { label: 'Samtycke till cookies', text: 'Vi använder cookies från Google Analytics för att förstå hur webbplatsen används. Inget spåras om du inte godkänner.', privacy: 'Integritetspolicy', accept: 'Godkänn', decline: 'Avböj' },
}

function loadGa() {
  const w = window as unknown as { dataLayer: unknown[]; gtag?: (...a: unknown[]) => void }
  if (w.gtag) return
  w.dataLayer = w.dataLayer || []
  w.gtag = function gtag() { w.dataLayer.push(arguments) } // eslint-disable-line prefer-rest-params
  w.gtag('js', new Date())
  w.gtag('config', GA_MEASUREMENT_ID)
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
  document.head.appendChild(s)
}

function read(): string | null {
  try { return localStorage.getItem(KEY) } catch { return null }
}

export function ConsentBanner({ lang, privacyHref }: { lang: Lang; privacyHref: string }) {
  const [open, setOpen] = useState(false)
  const t = TEXT[lang] ?? TEXT.en!

  useEffect(() => {
    const choice = read()
    if (choice === 'granted') loadGa()
    else if (choice !== 'denied') setOpen(true)
    const reopen = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.('[data-cookie-settings]')) { e.preventDefault(); setOpen(true) }
    }
    document.addEventListener('click', reopen)
    return () => document.removeEventListener('click', reopen)
  }, [])

  const decide = (choice: 'granted' | 'denied') => {
    const wasGranted = read() === 'granted'
    try { localStorage.setItem(KEY, choice) } catch { /* private mode: ask again next visit */ }
    setOpen(false)
    if (choice === 'granted') loadGa()
    else if (wasGranted) window.location.reload() // withdraw: drop the already loaded GA script
  }

  if (!open) return null
  return (
    <section className="cookie-consent" role="region" aria-label={t.label}>
      <p>{t.text} <a href={privacyHref}>{t.privacy}</a></p>
      <div className="cookie-consent-actions">
        <button type="button" className="cookie-consent-btn" onClick={() => decide('granted')}>{t.accept}</button>
        <button type="button" className="cookie-consent-btn" onClick={() => decide('denied')}>{t.decline}</button>
      </div>
    </section>
  )
}
