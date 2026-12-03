/**
 * Scrolling logo / wordmark row. Pure CSS: the list is rendered twice (second copy hidden from assistive tech)
 * and the track slides by 50%. Pauses on hover; static and wrapped under prefers-reduced-motion.
 */
export function Marquee({ label, items, T }: { label?: string; items: (string | { src: string; alt: string })[]; T: (s: string) => string }) {
  const row = (hidden: boolean) => (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {items.map((it, i) => (
        <li key={i}>{typeof it === 'string' ? <span className="marquee-word">{T(it)}</span> : <img src={it.src} alt={hidden ? '' : it.alt} loading="lazy" height={32} />}</li>
      ))}
    </ul>
  )
  return (
    <section className="marquee" aria-label={label ? T(label) : undefined}>
      {label && <p className="marquee-label">{T(label)}</p>}
      <div className="marquee-viewport">
        <div className="marquee-track">{row(false)}{row(true)}</div>
      </div>
    </section>
  )
}
