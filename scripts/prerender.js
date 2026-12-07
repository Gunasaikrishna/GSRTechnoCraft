/**
 * Prerenders every route to static HTML (dist/<route>/index.html), so search engines and
 * social networks receive complete content and metadata without running JavaScript.
 * Also writes sitemap.xml, robots.txt and 404.html.
 */
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js')

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const manifestPath = path.join(dist, '.vite', 'manifest.json')
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : {}

const { render, routes, siteUrl, staticOnly, absoluteUrl } = await import(pathToFileURL(ssrEntry).href)

/**
 * Static hosts (GitHub Pages) cannot send HTTP security headers, so the Content-Security-Policy is
 * delivered as a <meta> tag instead. It mirrors the policy the Express server sends.
 * (frame-ancestors / HSTS cannot be set from a meta tag – GitHub Pages enforces HTTPS itself.)
 */
function cspMeta() {
  const inline = [...template.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(
    (m) => `'sha256-${crypto.createHash('sha256').update(m[1]).digest('base64')}'`,
  )
  const formEndpoint = (process.env.VITE_FORM_ENDPOINT ?? '').trim()
  const formOrigin = formEndpoint ? new URL(formEndpoint).origin : 'https://formspree.io'
  const policy = [
    "default-src 'self'",
    `script-src 'self' ${inline.join(' ')} https://challenges.cloudflare.com`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    `connect-src 'self' ${formOrigin}`,
    'frame-src https://www.google.com https://maps.google.com https://challenges.cloudflare.com',
    "object-src 'none'",
    "base-uri 'self'",
    `form-action 'self' ${formOrigin}`,
    'upgrade-insecure-requests',
  ].join('; ')
  return `<meta http-equiv="Content-Security-Policy" content="${policy}" />\n    <meta name="referrer" content="strict-origin-when-cross-origin" />`
}

if (!process.env.VITE_SITE_URL) {
  console.warn(
    `\n⚠  VITE_SITE_URL is not set – canonical URLs and the sitemap use the default "${siteUrl}".\n` +
      '   Set VITE_SITE_URL to the company domain before the production build.\n',
  )
}

/** Map a route to the page component file so its JS chunk can be preloaded. */
function pageModuleFor(route) {
  if (route === '/') return 'src/pages/Home.tsx'
  if (route.startsWith('/services/')) return 'src/pages/ServiceDetail.tsx'
  const map = {
    '/about': 'About',
    '/services': 'Services',
    '/industries': 'Industries',
    '/our-process': 'OurProcess',
    '/contact': 'Contact',
    '/privacy-policy': 'PrivacyPolicy',
    '/terms-and-conditions': 'TermsAndConditions',
  }
  return `src/pages/${map[route] ?? 'NotFound'}.tsx`
}

function preloadLinks(route) {
  const files = new Set()
  const visit = (key) => {
    const entry = manifest[key]
    if (!entry || entry.isEntry) return
    if (files.has(entry.file)) return
    files.add(entry.file)
    for (const imp of entry.imports ?? []) visit(imp)
  }
  visit(pageModuleFor(route))
  return [...files].map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`).join('\n    ')
}

// Preload the two Latin font files used above the fold, so the headline renders in its final font
// immediately (prevents layout shift when the web font swaps in).
const fontPreloads = fs
  .readdirSync(path.join(dist, 'assets'))
  .filter((f) => /^(montserrat|inter)-latin-wght-normal-.*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/${f}">`)
  .join('\n    ')

function outFileFor(route) {
  if (route === '/') return path.join(dist, 'index.html')
  return path.join(dist, route.replace(/^\//, ''), 'index.html')
}

async function renderPage(route, url = route) {
  const { html, head } = await render(url)
  if (!head) throw new Error(`No <Seo> metadata rendered for ${route}`)
  const base = staticOnly
    ? template.replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    ${cspMeta()}`)
    : template
  return base
    .replace('<!--app-head-->', `${head}\n    ${fontPreloads}\n    ${preloadLinks(route)}`)
    .replace('<!--app-html-->', html)
}

let count = 0
for (const { path: route } of routes) {
  const page = await renderPage(route)
  const file = outFileFor(route)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, page)
  count++
}

// 404 page (served by hosts for unknown URLs)
fs.writeFileSync(path.join(dist, '404.html'), await renderPage('/404', '/404'))

// sitemap.xml
const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${absoluteUrl(r.path)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority.toFixed(1)}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)

// robots.txt
fs.writeFileSync(
  path.join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
)

// The SSR bundle and build manifest are only needed during the build – never deploy them.
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
fs.rmSync(path.join(dist, '.vite'), { recursive: true, force: true })

if (staticOnly) fs.writeFileSync(path.join(dist, '.nojekyll'), '')

console.log(`✓ Prerendered ${count} pages + 404.html, sitemap.xml and robots.txt for ${siteUrl}${staticOnly ? ' (static hosting mode)' : ''}`)
