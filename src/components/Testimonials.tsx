import { useRef } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import type { Block } from '../content/types'

type TBlock = Extract<Block, { type: 'testimonials' }>

/**
 * Testimonial slider in four designs from the reference (row of 3, wide row of 4, single centred card, auto-scrolling marquee).
 * Sliding uses native scroll-snap; the arrows only call scrollBy. Publish real, approved quotes only.
 */
export function Testimonials({ block, T, prevLabel, nextLabel }: { block: TBlock; T: (s: string) => string; prevLabel: string; nextLabel: string }) {
  const track = useRef<HTMLUListElement>(null)
  const step = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector('li') as HTMLElement | null
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 300) + 16), behavior: 'smooth' })
  }
  const card = (t: TBlock['items'][number], hidden = false, key: string) => (
    <li key={key} className="tm-card" aria-hidden={hidden || undefined}>
      <blockquote>“{T(t.quote)}”</blockquote>
      {t.rating ? <p className="tm-stars" aria-label={`${t.rating} / 5`}>{Array.from({ length: t.rating }, (_, i) => <Star key={i} size={14} fill="currentColor" aria-hidden="true" />)}</p> : null}
      <p className="tm-who"><span className="tm-avatar" aria-hidden="true">{t.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}</span><span><b>{T(t.name)}</b><small>{T(t.role)}</small></span></p>
    </li>
  )
  if (block.variant === 'marquee') {
    return (
      <div className="tm tm-marquee">
        <div className="marquee-viewport"><div className="marquee-track tm-track-auto">
          <ul className="marquee-row">{block.items.map((t, i) => card(t, false, 'a' + i))}</ul>
          <ul className="marquee-row" aria-hidden="true">{block.items.map((t, i) => card(t, true, 'b' + i))}</ul>
        </div></div>
      </div>
    )
  }
  return (
    <div className={`tm tm-${block.variant}`}>
      <ul className="tm-track" ref={track} tabIndex={0} aria-label={T(block.h2)}>{block.items.map((t, i) => card(t, false, String(i)))}</ul>
      <div className="tm-nav">
        <button type="button" onClick={() => step(-1)} aria-label={prevLabel}><ChevronLeft size={18} aria-hidden="true" /></button>
        <button type="button" onClick={() => step(1)} aria-label={nextLabel}><ChevronRight size={18} aria-hidden="true" /></button>
      </div>
    </div>
  )
}
