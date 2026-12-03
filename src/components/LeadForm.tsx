import { useState, type FormEvent } from 'react'
import { useLocation } from '@tanstack/react-router'
import { Button } from '@astryxdesign/core/Button'
import { TextInput } from '@astryxdesign/core/TextInput'
import { TextArea } from '@astryxdesign/core/TextArea'
import { submitLead } from '../server/leads'
import { hrefFor } from '../content'
import { ui } from '../content/locales'
import type { LocaleConfig } from '../content/types'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export function LeadForm({ locale }: { locale: LocaleConfig }) {
  const t = ui(locale.lang)
  const location = useLocation()
  const [f, setF] = useState({ name: '', email: '', company: '', phone: '', roles: '', headcount: '', start: '', message: '', website: '' })
  const [consent, setConsent] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const set = (k: keyof typeof f) => (v: string) => setF((s) => ({ ...s, [k]: v }))

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('sending')
    try {
      await submitLead({ data: { ...f, consent, locale: locale.code, page: location.pathname } })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') return <p className="form-done" role="status">{t.sent}</p>

  return (
    <form className="lead-form" onSubmit={onSubmit} noValidate={false}>
      <div className="form-grid">
        <TextInput label={t.name} value={f.name} onChange={set('name')} isRequired autoComplete="name" htmlName="name" />
        <TextInput label={t.email} type="email" value={f.email} onChange={set('email')} isRequired autoComplete="email" htmlName="email" />
        <TextInput label={t.company} value={f.company} onChange={set('company')} isRequired autoComplete="organization" htmlName="company" />
        <TextInput label={t.phone} type="tel" value={f.phone} onChange={set('phone')} isOptional autoComplete="tel" htmlName="phone" />
        <TextInput label={t.role} value={f.roles} onChange={set('roles')} isRequired htmlName="roles" />
        <TextInput label={t.headcount} value={f.headcount} onChange={set('headcount')} isOptional htmlName="headcount" />
        <TextInput label={t.start} value={f.start} onChange={set('start')} isOptional htmlName="start" />
      </div>
      <TextArea label={t.message} value={f.message} onChange={set('message')} isOptional rows={4} htmlName="message" />
      <label className="hp" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => set('website')(e.target.value)} /></label>
      <label className="consent">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />
        <span>{t.consent.split(/(privacy policy|Datenschutzerklärung|integritetspolicyn)/).map((part, i) =>
          i === 1 ? <a key={i} href={hrefFor('privacy', locale).href}>{part}</a> : part)}</span>
      </label>
      <Button type="submit" label={status === 'sending' ? t.sending : t.send} variant="primary" size="lg" isLoading={status === 'sending'} isDisabled={!consent} />
      {status === 'error' && <p className="form-error" role="alert">{t.error}</p>}
    </form>
  )
}
