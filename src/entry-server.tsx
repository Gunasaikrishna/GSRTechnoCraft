import { PassThrough } from 'node:stream'
import { prerenderToNodeStream } from 'react-dom/static'
import { StaticRouter } from 'react-router'
import { absoluteUrl, site, STATIC_ONLY } from '@/config/site'
import { services } from '@/data/services'
import { renderHeadTags, type SeoData } from '@/lib/seo'
import { SeoCollectorContext } from '@/components/seo/Seo'
import { App } from './App'

/** Every public, indexable route (used for prerendering and the XML sitemap). */
export const routes: { path: string; priority: number; changefreq: string }[] = [
  { path: '/', priority: 1.0, changefreq: 'weekly' },
  { path: '/about', priority: 0.8, changefreq: 'monthly' },
  { path: '/services', priority: 0.9, changefreq: 'monthly' },
  ...services.map((s) => ({ path: `/services/${s.slug}`, priority: s.featured ? 0.9 : 0.8, changefreq: 'monthly' })),
  { path: '/industries', priority: 0.7, changefreq: 'monthly' },
  { path: '/our-process', priority: 0.7, changefreq: 'monthly' },
  { path: '/contact', priority: 0.8, changefreq: 'yearly' },
  { path: '/privacy-policy', priority: 0.3, changefreq: 'yearly' },
  { path: '/terms-and-conditions', priority: 0.3, changefreq: 'yearly' },
]

export const siteUrl = site.url
export const staticOnly = STATIC_ONLY
export { absoluteUrl }

async function streamToString(stream: NodeJS.ReadableStream) {
  const chunks: Buffer[] = []
  const pass = new PassThrough()
  stream.pipe(pass)
  for await (const chunk of pass) chunks.push(Buffer.from(chunk as Buffer))
  return Buffer.concat(chunks).toString('utf8')
}

function tree(url: string, collector: { seo?: SeoData }) {
  return (
    <SeoCollectorContext.Provider value={collector}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </SeoCollectorContext.Provider>
  )
}

// Never "outline" large Suspense boundaries behind inline reveal scripts: emit complete, script-free HTML.
const OPTIONS = { progressiveChunkSize: Number.MAX_SAFE_INTEGER }

export async function render(url: string): Promise<{ html: string; head: string; seo?: SeoData }> {
  // Warm-up pass: resolves every React.lazy() chunk used by this route, so the real pass never suspends.
  await streamToString((await prerenderToNodeStream(tree(url, {}), OPTIONS)).prelude)

  const collector: { seo?: SeoData } = {}
  const { prelude } = await prerenderToNodeStream(tree(url, collector), OPTIONS)
  const html = await streamToString(prelude)
  if (html.includes('<template id="B:') || html.includes('$RC')) {
    throw new Error(`Prerendered HTML for ${url} still contains deferred Suspense content`)
  }
  return { html, head: collector.seo ? renderHeadTags(collector.seo) : '', seo: collector.seo }
}
