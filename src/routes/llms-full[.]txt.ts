import { createFileRoute } from '@tanstack/react-router'
import { llmsTxt } from '../server/seo'

export const Route = createFileRoute('/llms-full.txt')({
  server: {
    handlers: {
      GET: () => new Response(llmsTxt(true), { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=3600' } }),
    },
  },
})
