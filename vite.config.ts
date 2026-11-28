import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'
import { copyFileSync } from 'node:fs'
import type { Plugin } from 'vite'

/** GitHub Pages has no SPA rewrites: serve index.html for unknown paths via 404.html. */
function spaFallback(): Plugin {
  return {
    name: 'spa-fallback',
    apply: 'build',
    closeBundle() {
      copyFileSync('dist/index.html', 'dist/404.html')
    },
  }
}

// GitHub Pages serves the site from /zovyra/; locally it lives at the root.
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? (process.env.BASE_PATH ?? '/zovyra/') : '/',
  plugins: [react(), tailwindcss(), spaFallback()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  server: { port: 5280 },
  build: {
    chunkSizeWarningLimit: 1600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('three') || id.includes('globe')) return 'globe'
        },
      },
    },
  },
}))
