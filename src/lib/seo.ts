import { absoluteUrl, site } from '@/config/site'

export type JsonLd = Record<string, unknown>

export interface SeoData {
  title: string
  description: string
  /** Route path, e.g. "/services/web-development" */
  path: string
  image?: string
  type?: 'website' | 'article'
  noindex?: boolean
  jsonLd?: JsonLd[]
}

type Tag =
  | { tag: 'title'; content: string }
  | { tag: 'meta'; attrs: Record<string, string> }
  | { tag: 'link'; attrs: Record<string, string> }
  | { tag: 'script'; content: string }

export function fullTitle(title: string) {
  return title.includes(site.name) ? title : `${title} | ${site.name}`
}

export function buildHeadTags(seo: SeoData): Tag[] {
  const url = absoluteUrl(seo.path)
  const image = absoluteUrl(seo.image ?? site.ogImage)
  const title = fullTitle(seo.title)
  const tags: Tag[] = [
    { tag: 'title', content: title },
    { tag: 'meta', attrs: { name: 'description', content: seo.description } },
    { tag: 'meta', attrs: { name: 'robots', content: seo.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large' } },
    { tag: 'link', attrs: { rel: 'canonical', href: url } },
    { tag: 'meta', attrs: { property: 'og:type', content: seo.type ?? 'website' } },
    { tag: 'meta', attrs: { property: 'og:site_name', content: site.name } },
    { tag: 'meta', attrs: { property: 'og:locale', content: 'en_IN' } },
    { tag: 'meta', attrs: { property: 'og:title', content: title } },
    { tag: 'meta', attrs: { property: 'og:description', content: seo.description } },
    { tag: 'meta', attrs: { property: 'og:url', content: url } },
    { tag: 'meta', attrs: { property: 'og:image', content: image } },
    { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
    { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
    { tag: 'meta', attrs: { property: 'og:image:alt', content: `${site.name} – ${site.tagline}` } },
    { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
    { tag: 'meta', attrs: { name: 'twitter:title', content: title } },
    { tag: 'meta', attrs: { name: 'twitter:description', content: seo.description } },
    { tag: 'meta', attrs: { name: 'twitter:image', content: image } },
  ]
  for (const ld of seo.jsonLd ?? []) {
    tags.push({ tag: 'script', content: JSON.stringify(ld) })
  }
  return tags
}

const escapeAttr = (v: string) =>
  v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const escapeText = (v: string) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Server-side: serialise head tags to an HTML string. */
export function renderHeadTags(seo: SeoData): string {
  return buildHeadTags(seo)
    .map((t) => {
      if (t.tag === 'title') return `<title>${escapeText(t.content)}</title>`
      if (t.tag === 'script')
        return `<script type="application/ld+json" data-seo>${t.content.replace(/</g, '\\u003c')}</script>`
      const attrs = Object.entries(t.attrs)
        .map(([k, v]) => `${k}="${escapeAttr(v)}"`)
        .join(' ')
      return `<${t.tag} ${attrs} data-seo>`
    })
    .join('\n    ')
}

/** Client-side: replace managed head tags after navigation. */
export function applyHeadTags(seo: SeoData) {
  const head = document.head
  head.querySelectorAll('[data-seo]').forEach((el) => el.remove())
  for (const t of buildHeadTags(seo)) {
    if (t.tag === 'title') {
      document.title = t.content
      continue
    }
    const el = document.createElement(t.tag)
    if (t.tag === 'script') {
      el.setAttribute('type', 'application/ld+json')
      el.textContent = t.content
    } else {
      for (const [k, v] of Object.entries(t.attrs)) el.setAttribute(k, v)
    }
    el.setAttribute('data-seo', '')
    head.appendChild(el)
  }
}

/* ---------------- Structured data helpers ---------------- */

export const organizationLd = (): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${site.url}/#organization`,
  name: site.name,
  url: `${site.url}/`,
  logo: absoluteUrl(site.logo.horizontalPng),
  image: absoluteUrl(site.ogImage),
  slogan: site.tagline,
  description: site.description,
  email: site.email,
  telephone: site.phone,
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: site.phone,
      email: site.email,
      contactType: 'sales',
      availableLanguage: ['English'],
    },
  ],
})

export const websiteLd = (): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  name: site.name,
  url: `${site.url}/`,
  publisher: { '@id': `${site.url}/#organization` },
})

export const breadcrumbLd = (items: { name: string; path: string }[]): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
})

export const serviceLd = (s: { name: string; description: string; path: string; serviceType: string }): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: s.name,
  serviceType: s.serviceType,
  description: s.description,
  url: absoluteUrl(s.path),
  provider: { '@id': `${site.url}/#organization` },
  areaServed: 'Worldwide',
})

export const faqLd = (faqs: { q: string; a: string }[]): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
})
