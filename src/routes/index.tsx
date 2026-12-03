import { createFileRoute } from '@tanstack/react-router'
import { permanentRedirect } from '../lib/redirect'

// "/" → "/en/" (permanent). Never redirect by IP or Accept-Language; the market switcher offers other locales.
export const Route = createFileRoute('/')({
  beforeLoad: () => {
    throw permanentRedirect('/en/')
  },
})
