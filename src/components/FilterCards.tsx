import { useMemo, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import { AppLink } from './AppLink'
import { ContentIcon } from './icons'

interface Item { title: string; text: string; tag: string; to?: string; icon?: string }

/**
 * Smart filter: pills with counts plus a search field, filtering a card grid on the client.
 * All cards are server-rendered (crawlable); filtering only hides them.
 */
export function FilterCards({ items, allLabel, searchLabel, hrefFor }: { items: Item[]; allLabel: string; searchLabel: string; hrefFor: (id: string) => string }) {
  const [tag, setTag] = useState<string>('')
  const [q, setQ] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const tags = useMemo(() => {
    const m = new Map<string, number>()
    for (const i of items) m.set(i.tag, (m.get(i.tag) ?? 0) + 1)
    return [...m.entries()]
  }, [items])
  const needle = q.trim().toLowerCase()
  const visible = (i: Item) => (!tag || i.tag === tag) && (!needle || `${i.title} ${i.text} ${i.tag}`.toLowerCase().includes(needle))
  const shown = items.filter(visible).length

  return (
    <div className="fc">
      <div className="fc-bar" role="toolbar" aria-label={allLabel}>
        <button type="button" className="fc-pill" aria-pressed={!tag} onClick={() => setTag('')}>{allLabel} <span>{items.length}</span></button>
        {tags.map(([t, n]) => (
          <button key={t} type="button" className="fc-pill" aria-pressed={tag === t} onClick={() => setTag(tag === t ? '' : t)}>{t} <span>{n}</span></button>
        ))}
        <span className="fc-search" onClick={() => input.current?.focus()}>
          <Search size={16} aria-hidden="true" />
          <input ref={input} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={searchLabel} aria-label={searchLabel} />
          {q && <button type="button" className="fc-clear" aria-label="Clear" onClick={() => setQ('')}><X size={14} aria-hidden="true" /></button>}
        </span>
      </div>
      <p className="sr-only" aria-live="polite">{shown} / {items.length}</p>
      <ul className="fc-grid">
        {items.map((i) => {
          const inner = (
            <>
              <span className="fc-icon"><ContentIcon name={i.icon} size={26} /></span>
              <span className="fc-title">{i.title}</span>
              <span className="fc-text">{i.text}</span>
              <span className="fc-tag">{i.tag}</span>
            </>
          )
          return (
            <li key={i.title} hidden={!visible(i)}>
              {i.to ? <AppLink className="fc-card" href={hrefFor(i.to)}>{inner}</AppLink> : <div className="fc-card">{inner}</div>}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
