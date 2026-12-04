import { SITE_URL } from '.'
import type { Lang } from './types'

/** Share and search images in public/og (regenerate with: node scripts/make-share-images.mjs). */
const LANGS = ['en', 'de', 'sv'] as const
const ALT: Record<(typeof LANGS)[number], string> = {
  en: 'BackSkill: skilled workers from abroad who back your operation. 3 verified dossiers per position.',
  de: 'BackSkill: Fachkräfte aus dem Ausland, die Ihren Betrieb tragen. 3 geprüfte Dossiers pro Stelle.',
  sv: 'BackSkill: yrkesfolk från utlandet som säkrar din drift. 3 verifierade profiler per tjänst.',
}

export function shareImages(lang: Lang) {
  const l = (LANGS as readonly string[]).includes(lang) ? (lang as (typeof LANGS)[number]) : 'en'
  return {
    wide: { url: `${SITE_URL}/og/og-${l}.png`, width: 1200, height: 630 },
    square: { url: `${SITE_URL}/og/square-${l}.png`, width: 1200, height: 1200 },
    alt: ALT[l],
  }
}

export const LOGO_URL = `${SITE_URL}/og/logo-512.png`
