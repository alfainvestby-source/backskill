import { useState } from 'react'
import { Check } from 'lucide-react'
import { Button } from '@astryxdesign/core/Button'
import { AppLink } from './AppLink'
import type { Block } from '../content/types'

type PricingBlock = Extract<Block, { type: 'pricing' }>

/**
 * Pricing plans in three designs from the reference:
 *  - cards:   up to 3 plans, optional yearly/monthly toggle, highlighted plan with a badge
 *  - compact: up to 5 narrow plans with dark buttons
 *  - single:  one plan on a dark panel ("one plan, full access")
 * price is [first option, second option]; the toggle switches between them.
 */
export function Pricing({ block, T, hrefFor }: { block: PricingBlock; T: (s: string) => string; hrefFor: (to: string) => string }) {
  const [alt, setAlt] = useState(false)
  const { variant, toggle, plans } = block
  return (
    <div className={`pricing pricing-${variant}`}>
      {toggle && (
        <div className="pr-toggle-wrap">
          <div className="pr-toggle" role="group" aria-label={`${T(toggle.a)} / ${T(toggle.b)}`}>
            <button type="button" aria-pressed={!alt} onClick={() => setAlt(false)}>{T(toggle.a)}</button>
            <button type="button" aria-pressed={alt} onClick={() => setAlt(true)}>{T(toggle.b)}</button>
          </div>
          {toggle.note && <p className="pr-note">{T(toggle.note)}</p>}
        </div>
      )}
      <ul className="pr-plans">
        {plans.map((p) => (
          <li key={p.name} className={`pr-plan${p.badge ? ' pr-hl' : ''}`}>
            {p.badge && <span className="pr-badge">{T(p.badge)}</span>}
            <p className="pr-name">{T(p.name)}</p>
            <p className="pr-desc">{T(p.desc)}</p>
            <p className="pr-price"><span>{T((alt && p.price[1]) || p.price[0])}</span><small>{T(p.unit)}</small></p>
            <Button label={T(p.cta.label)} variant={variant === 'cards' ? 'primary' : 'secondary'} href={p.cta.to.startsWith('http') ? p.cta.to : hrefFor(p.cta.to)} as={AppLink} width="100%" />
            <ul className="pr-feat">{p.features.map((f) => <li key={f}><Check size={16} aria-hidden="true" /> {T(f)}</li>)}</ul>
          </li>
        ))}
      </ul>
    </div>
  )
}
