import { createServerFn } from '@tanstack/react-start'

export interface LeadInput {
  name: string
  email: string
  company: string
  phone?: string
  roles: string
  headcount?: string
  start?: string
  message?: string
  consent: boolean
  locale: string
  page: string
  /** Honeypot: must stay empty. */
  website?: string
}

const clip = (v: unknown, n: number) => (typeof v === 'string' ? v.trim().slice(0, n) : '')

function validate(raw: unknown): LeadInput {
  const d = (raw ?? {}) as Record<string, unknown>
  const lead: LeadInput = {
    name: clip(d.name, 120), email: clip(d.email, 200), company: clip(d.company, 200), phone: clip(d.phone, 60),
    roles: clip(d.roles, 300), headcount: clip(d.headcount, 40), start: clip(d.start, 80), message: clip(d.message, 3000),
    consent: d.consent === true, locale: clip(d.locale, 10), page: clip(d.page, 300), website: clip(d.website, 200),
  }
  if (!lead.name || !lead.company || !lead.roles) throw new Error('missing_fields')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) throw new Error('invalid_email')
  if (!lead.consent) throw new Error('consent_required')
  return lead
}

/**
 * Stores each lead as one JSON line in $LEADS_DIR/leads.jsonl (default ./data) and, if LEAD_WEBHOOK_URL is set,
 * forwards it as JSON (CRM, Slack/Teams workflow, n8n, Zapier…). Never logs the payload to stdout.
 */
export const submitLead = createServerFn({ method: 'POST' })
  .validator(validate)
  .handler(async ({ data }) => {
    if (data.website) return { ok: true } // bot: pretend success
    const { website: _hp, ...lead } = data
    const record = { ...lead, receivedAt: new Date().toISOString() }

    const fs = await import('node:fs/promises')
    const path = await import('node:path')
    const dir = process.env.LEADS_DIR ?? path.resolve('data')
    await fs.mkdir(dir, { recursive: true })
    await fs.appendFile(path.join(dir, 'leads.jsonl'), JSON.stringify(record) + '\n', 'utf8')

    const hook = process.env.LEAD_WEBHOOK_URL
    if (hook) {
      try {
        await fetch(hook, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(record), signal: AbortSignal.timeout(8000) })
      } catch {
        // stored locally already; webhook failure must not lose the lead
      }
    }
    return { ok: true }
  })
