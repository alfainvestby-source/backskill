import { useMemo, useState } from 'react'
import { NumberInput } from '@astryxdesign/core/NumberInput'
import { ui } from '../content/locales'
import type { LocaleConfig } from '../content/types'

/** Defaults per currency. The fee default is an illustrative assumption until BackSkill confirms its price list (see facts.ts). */
const DEFAULTS: Record<LocaleConfig['currency'], { rate: number; salary: number; fee: number }> = {
  EUR: { rate: 42, salary: 26, fee: 9000 },
  CHF: { rate: 62, salary: 40, fee: 12000 },
  SEK: { rate: 520, salary: 330, fee: 95000 },
  NOK: { rate: 560, salary: 360, fee: 100000 },
  DKK: { rate: 380, salary: 250, fee: 68000 },
}

export function Calculator({ locale }: { locale: LocaleConfig }) {
  const t = ui(locale.lang)
  const d = DEFAULTS[locale.currency]
  const [rate, setRate] = useState<number | null>(d.rate)
  const [salary, setSalary] = useState<number | null>(d.salary)
  const [fee, setFee] = useState<number | null>(d.fee)
  const [heads, setHeads] = useState<number | null>(3)
  const [hours, setHours] = useState<number | null>(38.5)
  const [months, setMonths] = useState<number | null>(24)

  const fmt = useMemo(() => new Intl.NumberFormat(locale.hreflang, { style: 'currency', currency: locale.currency, maximumFractionDigits: 0 }), [locale])
  const r = useMemo(() => {
    const h = (hours ?? 0) * 4.33 * (months ?? 0) * (heads ?? 0)
    const temp = h * (rate ?? 0)
    const direct = (fee ?? 0) * (heads ?? 0) + h * (salary ?? 0)
    return { temp, direct, diff: temp - direct, max: Math.max(temp, direct, 1) }
  }, [rate, salary, fee, heads, hours, months])

  return (
    <div className="calc">
      <div className="calc-inputs">
        <NumberInput label={t.calcRate} value={rate} onChange={setRate} min={0} step={1} />
        <NumberInput label={t.calcSalary} value={salary} onChange={setSalary} min={0} step={1} />
        <NumberInput label={t.calcFee} value={fee} onChange={setFee} min={0} step={100} />
        <NumberInput label={t.calcHeads} value={heads} onChange={setHeads} min={1} max={500} step={1} />
        <NumberInput label={t.calcHours} value={hours} onChange={setHours} min={1} max={60} step={0.5} />
        <NumberInput label={t.calcMonths} value={months} onChange={setMonths} min={1} max={60} step={1} />
      </div>
      <div className="calc-result" aria-live="polite">
        <Bar label={t.calcTemp} value={r.temp} max={r.max} fmt={fmt} tone="temp" />
        <Bar label={t.calcDirect} value={r.direct} max={r.max} fmt={fmt} tone="direct" />
        <p className="calc-diff"><span>{t.calcSave}</span><strong>{fmt.format(r.diff)}</strong></p>
        <p className="note">{t.calcNote}</p>
      </div>
    </div>
  )
}

function Bar({ label, value, max, fmt, tone }: { label: string; value: number; max: number; fmt: Intl.NumberFormat; tone: 'temp' | 'direct' }) {
  return (
    <div className="calc-bar">
      <div className="calc-bar-head"><span>{label}</span><strong>{fmt.format(value)}</strong></div>
      <div className="calc-track"><span className={tone} style={{ width: `${Math.max(2, (value / max) * 100)}%` }} /></div>
    </div>
  )
}
