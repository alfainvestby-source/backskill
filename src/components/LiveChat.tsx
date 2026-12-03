import { useState } from 'react'
import { Mail, MessageCircle, Phone, Send, X } from 'lucide-react'
import type { Lang, LiveChatConfig } from '../content/types'

const KIND_ICON = { whatsapp: MessageCircle, messenger: Send, email: Mail, phone: Phone } as const

/**
 * Live chat launcher (Spark "Live Chat"): round button with a notification dot that opens a small card with a greeting
 * and the channels you staff (WhatsApp, Messenger, email, phone). No third-party script: channels are plain links.
 * mode="inline" renders it inside a box (component library preview) instead of fixed bottom-left.
 * This is also the natural entry point for the 24/7 concierge later (swap the card body for the chat widget).
 */
export function LiveChat({ config, lang, mode = 'fixed', labels }: { config: LiveChatConfig; lang: Lang; mode?: 'fixed' | 'inline'; labels: { open: string; close: string; online: string } }) {
  const [open, setOpen] = useState(mode === 'inline')
  const pick = <T,>(m: Partial<Record<Lang, T>>) => m[lang] ?? m.en
  return (
    <div className={`lc lc-${mode}`}>
      {open && (
        <div className="lc-card" role="dialog" aria-label={labels.open}>
          <div className="lc-head">
            <span className="lc-avatar" aria-hidden="true">{config.agent.initials}</span>
            <span><b>{config.agent.name}</b><small><i aria-hidden="true" /> {labels.online}</small></span>
            <button type="button" className="lc-x" aria-label={labels.close} onClick={() => setOpen(false)}><X size={16} aria-hidden="true" /></button>
          </div>
          <p className="lc-greet">{pick(config.greeting)}</p>
          <ul className="lc-channels">
            {config.channels.map((c) => {
              const I = KIND_ICON[c.kind]
              return <li key={c.kind}><a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className={`lc-ch lc-${c.kind}`}><I size={16} aria-hidden="true" /> {pick(c.label)} <span aria-hidden="true">›</span></a></li>
            })}
          </ul>
        </div>
      )}
      <button type="button" className="lc-fab" aria-expanded={open} aria-label={open ? labels.close : labels.open} onClick={() => setOpen((o) => !o)}>
        {open ? <X size={22} aria-hidden="true" /> : <MessageCircle size={24} aria-hidden="true" />}
        {!open && <span className="lc-dot" aria-hidden="true" />}
      </button>
    </div>
  )
}
