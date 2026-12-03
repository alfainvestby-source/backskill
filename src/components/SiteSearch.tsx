import { useId, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { ArrowRight, Search, X } from 'lucide-react'
import { PAGES, hrefFor } from '../content'
import { FAQ } from '../content/faq'
import { resolveFacts } from '../content/facts'
import { localizeText } from '../content/locales'
import type { Lang, LocaleConfig } from '../content/types'

interface Hit { title: string; text: string; href: string; kind: 'page' | 'faq'; score: number }

/**
 * Instant site search (Spark "Site Search"), used in the home hero.
 * The index is built in the browser from the page content of the current locale (≈35 pages + FAQ): no server, no library.
 * Keyboard: ↑ ↓ to move, Enter to open, Esc to close. Matches are highlighted.
 */
export function SiteSearch({ locale, placeholder, suggestions, labels }: { locale: LocaleConfig; placeholder: string; suggestions: string[]; labels: { search: string; clear: string; none: string; faq: string } }) {
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const listId = useId()
  const box = useRef<HTMLDivElement>(null)
  const L = (s: string) => localizeText(resolveFacts(s, locale), locale)

  const index = useMemo(() => {
    const pages = PAGES.filter((p) => !p.noindex).flatMap((p) => {
      const c = p.content[locale.lang] ?? p.content.en
      if (!c || p.schema === 'legal') return []
      return [{ title: L(c.title.split(' | ')[0]), text: L(c.description), href: hrefFor(p.id, locale).href, kind: 'page' as const }]
    })
    const faqs = FAQ.map((f) => ({ title: f.q[locale.lang as Lang] ?? f.q.en ?? '', text: L(f.a[locale.lang as Lang] ?? f.a.en ?? ''), href: hrefFor('home', locale).href + '#faq', kind: 'faq' as const }))
    return [...pages, ...faqs]
  }, [locale])

  const hits: Hit[] = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter((w) => w.length > 1)
    if (!words.length) return []
    return index
      .map((d) => {
        const t = d.title.toLowerCase(), x = d.text.toLowerCase()
        let score = 0
        for (const w of words) score += t.includes(w) ? 3 : x.includes(w) ? 1 : -10
        return { ...d, score: score + (d.kind === 'page' ? 0.5 : 0) }
      })
      .filter((d) => d.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
  }, [q, index])

  function go(h?: Hit) {
    if (!h) return
    setOpen(false)
    navigate({ to: h.href as never })
  }
  function onKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, hits.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)) }
    else if (e.key === 'Enter') { e.preventDefault(); go(hits[active]) }
    else if (e.key === 'Escape') setOpen(false)
  }
  const mark = (s: string) => {
    const words = q.toLowerCase().split(/\s+/).filter((w) => w.length > 1)
    if (!words.length) return s
    const re = new RegExp(`(${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'ig')
    return s.split(re).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part))
  }
  const showList = open && q.trim().length > 1

  return (
    <div className="ss" ref={box} onBlur={(e) => { if (!box.current?.contains(e.relatedTarget as Node)) setOpen(false) }}>
      <div className="ss-field">
        <Search size={20} aria-hidden="true" />
        <input
          type="search" role="combobox" aria-expanded={showList} aria-controls={listId} aria-autocomplete="list" aria-label={labels.search}
          aria-activedescendant={showList && hits[active] ? `${listId}-${active}` : undefined}
          value={q} placeholder={placeholder} autoComplete="off"
          onChange={(e) => { setQ(e.target.value); setActive(0); setOpen(true) }} onFocus={() => setOpen(true)} onKeyDown={onKey}
        />
        {q && <button type="button" className="ss-clear" aria-label={labels.clear} onClick={() => { setQ(''); setOpen(false) }}><X size={16} aria-hidden="true" /></button>}
      </div>
      {showList && (
        <ul className="ss-list" id={listId} role="listbox">
          {hits.length ? hits.map((h, i) => (
            <li key={h.href + h.title} id={`${listId}-${i}`} role="option" aria-selected={i === active} onMouseEnter={() => setActive(i)} onMouseDown={(e) => { e.preventDefault(); go(h) }}>
              <span className="ss-kind">{h.kind === 'faq' ? labels.faq : <ArrowRight size={16} aria-hidden="true" />}</span>
              <span className="ss-txt"><b>{mark(h.title)}</b><small>{mark(h.text.length > 110 ? h.text.slice(0, 110) + '…' : h.text)}</small></span>
            </li>
          )) : <li className="ss-none" role="option" aria-selected="false">{labels.none}</li>}
        </ul>
      )}
      <ul className="ss-suggest">
        {suggestions.map((s) => <li key={s}><button type="button" onClick={() => { setQ(s); setActive(0); setOpen(true); box.current?.querySelector('input')?.focus() }}>{s}</button></li>)}
      </ul>
    </div>
  )
}
