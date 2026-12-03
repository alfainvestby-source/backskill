import { useEffect, useRef, useState } from 'react'
import { DEFAULT_THEME, MOTION_STORAGE_KEY, THEMES, THEME_STORAGE_KEY } from '../themes/registry'

/**
 * Temporary floating theme picker (bottom right). Self-contained: plain markup, no Astryx dependency,
 * so it can be deleted with one line in __root.tsx. Choices persist in localStorage; ?theme=<id> also works.
 */
export function ThemePicker() {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState(DEFAULT_THEME)
  const [motion, setMotion] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const d = document.documentElement
    setCurrent(d.getAttribute('data-bs-theme') ?? DEFAULT_THEME)
    setMotion(d.hasAttribute('data-bs-motion'))
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onClick = (e: MouseEvent) => root.current && !root.current.contains(e.target as Node) && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [open])

  function applyMotion(on: boolean, store: boolean) {
    const d = document.documentElement
    if (on) d.setAttribute('data-bs-motion', 'spark')
    else d.removeAttribute('data-bs-motion')
    try { if (store) localStorage.setItem(MOTION_STORAGE_KEY, on ? 'spark' : ''); else localStorage.removeItem(MOTION_STORAGE_KEY) } catch { /* private mode */ }
    setMotion(on)
  }

  function choose(id: string) {
    document.documentElement.setAttribute('data-bs-theme', id)
    try { localStorage.setItem(THEME_STORAGE_KEY, id) } catch { /* private mode */ }
    setCurrent(id)
    applyMotion(THEMES.find((t) => t.id === id)?.motion === 'spark', false) // each theme brings its default motion
  }

  function replayIntro() {
    const d = document.documentElement
    d.removeAttribute('data-bs-intro')
    void d.offsetWidth // restart the CSS animation
    d.setAttribute('data-bs-intro', '')
    setOpen(false)
  }

  return (
    <div className="theme-picker" ref={root}>
      {open && (
        <div className="tp-panel" role="dialog" aria-label="Choose a theme">
          <p className="tp-title">Theme preview</p>
          <ul>
            {THEMES.map((t) => (
              <li key={t.id}>
                <button type="button" disabled={!t.ready} aria-pressed={current === t.id} onClick={() => choose(t.id)}>
                  <span className="tp-sw" aria-hidden="true">{t.swatches.map((c, i) => <i key={i} style={{ background: c }} />)}</span>
                  <span className="tp-txt"><b>{t.label}</b><small>{t.note}</small></span>
                </button>
              </li>
            ))}
          </ul>
          <label className="tp-toggle">
            <input type="checkbox" checked={motion} onChange={(e) => applyMotion(e.target.checked, true)} />
            <span>Animations (Spark motion pack) on this theme</span>
          </label>
          {motion && <button type="button" className="tp-link" onClick={replayIntro}>Replay intro</button>}
          <p className="tp-hint">Share a preview: add <code>?theme=spark</code> to any URL.</p>
        </div>
      )}
      <button type="button" className="tp-fab" aria-expanded={open} aria-label="Theme preview" onClick={() => setOpen((o) => !o)}>
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.8 1.8-1.8 0-.5-.2-.9-.5-1.2-.3-.3-.5-.8-.5-1.2 0-1 .8-1.8 1.8-1.8H16a5 5 0 0 0 5-5c0-3.9-4-7-9-7Zm-5.5 9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm3-4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm3 4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z" /></svg>
      </button>
    </div>
  )
}
