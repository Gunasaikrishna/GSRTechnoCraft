/**
 * Central company configuration.
 * Every public business detail lives here so it can be confirmed / updated in one place.
 */

const envSiteUrl = (import.meta.env.VITE_SITE_URL as string | undefined)?.trim()

export const site = {
  name: 'GSR Technocraft',
  legalName: 'GSR Technocraft',
  tagline: 'IT | AI | ALL PROJECTS',
  /** Production URL (no trailing slash). Set VITE_SITE_URL at build time for your real domain. */
  url: (envSiteUrl || 'https://www.gsrtechnocraft.in').replace(/\/+$/, ''),
  description:
    'GSR Technocraft is a software development and AI company delivering web and mobile applications, CRM software, WhatsApp AI automation, generative AI solutions, e-commerce, cybersecurity and surveillance solutions.',
  email: 'gsrtechnocraft@gmail.com',
  phone: '+91 7386021716',
  phoneHref: 'tel:+917386021716',
  whatsappNumber: '917386021716',
  whatsappMessage:
    'Hello GSR Technocraft, I am interested in your IT and AI services. I would like to discuss a project.',
  /** Location supplied by the company (Google Maps short link). */
  mapsUrl: 'https://maps.app.goo.gl/fTeeAfkESRYyn8TC8',
  /** Coordinates resolved from the supplied Google Maps link – used for the map embed. */
  geo: { latitude: 16.62513, longitude: 80.54285 },
  /** Region derived from the map pin. Confirm the full postal address before adding it here. */
  locationLabel: 'Andhra Pradesh, India',
  copyrightYear: 2026,
  logo: {
    horizontal: '/brand/gsr-technocraft-logo-128.webp',
    horizontalSmall: '/brand/gsr-technocraft-logo-64.webp',
    horizontalPng: '/brand/gsr-technocraft-logo.png',
    mark: '/brand/gsr-mark-192.webp',
    markLarge: '/brand/gsr-mark-384.webp',
  },
  ogImage: '/og-image.jpg',
} as const

export const mapsEmbedUrl = `https://maps.google.com/maps?q=${site.geo.latitude},${site.geo.longitude}&z=15&output=embed`

export function whatsappLink(message: string = site.whatsappMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`
}

/**
 * VITE_STATIC_ONLY=true → the site is hosted as plain files with no server of our own (GitHub Pages).
 * Such hosts serve each page from <route>/index.html and redirect /about → /about/, so page URLs
 * (canonicals, sitemap, structured data) use a trailing slash to match the final address.
 */
export const STATIC_ONLY = import.meta.env.VITE_STATIC_ONLY === 'true'

export function absoluteUrl(path = '/') {
  if (path === '/') return `${site.url}/`
  const isFile = /\.[a-z0-9]+$/i.test(path)
  const withSlash = STATIC_ONLY && !isFile && !path.endsWith('/') ? `${path}/` : path
  return `${site.url}${withSlash}`
}

export const mainNav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Industries', to: '/industries' },
  { label: 'Our Process', to: '/our-process' },
  { label: 'Contact', to: '/contact' },
] as const
