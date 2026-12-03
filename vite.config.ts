import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import { nitro } from 'nitro/vite'

// Astryx ships "use client" directives for RSC frameworks; they are irrelevant for SSR here, so hide those warnings.
const onwarn = (warning: { code?: string }, warn: (w: never) => void) => {
  if (warning.code === 'MODULE_LEVEL_DIRECTIVE') return
  warn(warning as never)
}

export default defineConfig({
  resolve: { tsconfigPaths: true },
  build: { rolldownOptions: { onwarn } },
  plugins: [nitro({ rollupConfig: { onwarn } }), tanstackStart(), viteReact()],
})
