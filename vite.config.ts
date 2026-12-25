import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = (env.VITE_SITE_URL || 'https://your-domain.com').replace(/\/$/, '')

  return {
    plugins: [
      react(),
      {
        // Replaces __SITE_URL__ in index.html (canonical, Open Graph, JSON-LD).
        name: 'fentrix-site-url',
        transformIndexHtml: (html: string) => html.replace(/__SITE_URL__/g, siteUrl),
      },
    ],
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
    build: {
      chunkSizeWarningLimit: 1200,
      rollupOptions: {
        output: {
          manualChunks: {
            three: ['three', '@react-three/fiber'],
            motion: ['framer-motion'],
          },
        },
      },
    },
  }
})
