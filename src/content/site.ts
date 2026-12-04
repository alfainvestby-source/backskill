import type { AnnouncementConfig, LiveChatConfig } from './types'

/**
 * Site-level components saved for later. Both are OFF until you switch `enabled` on.
 * Preview them any time on /en/component-library/.
 */
export const ANNOUNCEMENT: AnnouncementConfig = {
  enabled: false,
  id: 'launch-2027-01',
  text: { en: 'BackSkill is live in Germany, Austria, Switzerland and Sweden.', de: 'BackSkill ist live in Deutschland, Österreich, der Schweiz und Schweden.', sv: 'BackSkill finns nu i Tyskland, Österrike, Schweiz och Sverige.' },
  link: { label: { en: 'Book a call', de: 'Gespräch buchen', sv: 'Boka samtal' }, to: 'book' },
}

export const LIVE_CHAT: LiveChatConfig = {
  enabled: false,
  agent: { name: 'BackSkill team', initials: 'BS' },
  greeting: { en: 'Hi there 👋 How can we help you hire?', de: 'Hallo 👋 Wie können wir bei Ihrer Einstellung helfen?', sv: 'Hej 👋 Hur kan vi hjälpa er att rekrytera?' },
  channels: [
    // Replace with real accounts before enabling. Remove channels you do not staff.
    { kind: 'whatsapp', label: { en: 'Chat on WhatsApp', de: 'Per WhatsApp chatten', sv: 'Chatta på WhatsApp' }, href: 'https://wa.me/0000000000' },
    { kind: 'email', label: { en: 'Send us an email', de: 'E-Mail schreiben', sv: 'Skicka e-post' }, href: 'mailto:hello@backskill.com' },
    { kind: 'phone', label: { en: 'Call us', de: 'Anrufen', sv: 'Ring oss' }, href: 'tel:+000000000' },
  ],
}

/** Company social profiles: shown in the footer and listed as sameAs in the Organization schema. */
export const SOCIAL = {
  linkedin: 'https://www.linkedin.com/company/backskill',
}
