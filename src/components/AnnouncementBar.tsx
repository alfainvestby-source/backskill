import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { AppLink } from './AppLink'
import type { AnnouncementConfig, Lang } from '../content/types'

/**
 * Announcement bar (Spark "Announcement Bar Effects"): slim bar above the header with an animated colour sweep,
 * bold message, link and a dismiss button. Dismissal is remembered per announcement id (change the id to show it again).
 * The colour sweep is CSS-only and stops under prefers-reduced-motion.
 */
export function AnnouncementBar({ config, lang, href, closeLabel, preview = false }: { config: AnnouncementConfig; lang: Lang; href?: string; closeLabel: string; preview?: boolean }) {
  const [hidden, setHidden] = useState(false)
  const key = `bs-annc-${config.id}`
  useEffect(() => {
    if (preview) return
    try { if (localStorage.getItem(key)) setHidden(true) } catch { /* private mode */ }
  }, [key, preview])
  if (hidden) return null
  const text = config.text[lang] ?? config.text.en
  const label = config.link?.label[lang] ?? config.link?.label.en
  return (
    <div className="annc" role="region" aria-label={text}>
      <p>
        <b>{text}</b>
        {href && label && <> <AppLink href={href}>{label} <span aria-hidden="true">✦</span></AppLink></>}
      </p>
      <button type="button" aria-label={closeLabel} onClick={() => { setHidden(true); if (!preview) try { localStorage.setItem(key, '1') } catch { /* private mode */ } }}>
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  )
}
