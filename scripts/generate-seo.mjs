// Generates public/robots.txt and public/sitemap.xml from VITE_SITE_URL before every build.
import { writeFileSync, existsSync } from 'node:fs'

try { if (existsSync('.env')) process.loadEnvFile('.env') } catch { /* ignore */ }

const site = (process.env.VITE_SITE_URL || 'https://your-domain.com').replace(/\/$/, '')
const today = new Date().toISOString().slice(0, 10)
const pages = [['/', '1.0'], ['/privacy', '0.3'], ['/terms', '0.3']]

writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`)
writeFileSync(
  'public/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    pages.map(([p, pr]) => `  <url>\n    <loc>${site}${p}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${pr}</priority>\n  </url>`).join('\n') +
    `\n</urlset>\n`,
)
console.log(`SEO files generated for ${site}`)
