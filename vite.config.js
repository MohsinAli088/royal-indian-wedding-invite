import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

const DEFAULT_SITE_URL = 'https://royal-indian-wedding-invite.vercel.app'

function resolveSiteUrl() {
  const explicit = process.env.VITE_SITE_URL?.trim()
  if (explicit) return explicit.replace(/\/+$/, '')

  const vercelHost =
    process.env.VERCEL_ENV === 'production'
      ? process.env.VERCEL_PROJECT_PRODUCTION_URL
      : process.env.VERCEL_URL
  if (vercelHost) return `https://${vercelHost.replace(/\/+$/, '')}`

  return DEFAULT_SITE_URL
}

function siteUrlMetaPlugin() {
  const siteUrl = resolveSiteUrl()
  return {
    name: 'site-url-meta',
    transformIndexHtml(html) {
      return siteUrl === DEFAULT_SITE_URL
        ? html
        : html.replaceAll(DEFAULT_SITE_URL, siteUrl)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), siteUrlMetaPlugin()],
})
