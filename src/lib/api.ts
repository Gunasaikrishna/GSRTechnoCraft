import { type ContactPayload, MIN_FILL_TIME_MS } from '@shared/contact-schema'
import { site, STATIC_ONLY } from '@/config/site'

/**
 * How enquiries are delivered – chosen at build time:
 *
 * 1. VITE_FORM_ENDPOINT set  → POST to a hosted form service (e.g. Formspree: https://formspree.io/f/<id>).
 *    Used on static hosting such as GitHub Pages. The endpoint URL is public by design – it is not a secret.
 * 2. VITE_STATIC_ONLY=true without an endpoint → there is no server, so the visitor is handed off to
 *    WhatsApp or email with their details pre-filled (never a fake "sent" message).
 * 3. Otherwise → POST to our own Express API at `${VITE_API_URL}/api/contact`.
 */
const FORM_ENDPOINT = ((import.meta.env.VITE_FORM_ENDPOINT as string | undefined) ?? '').trim()
const API_BASE = ((import.meta.env.VITE_API_URL as string | undefined) ?? '').replace(/\/+$/, '')

const MAX_FORM_AGE_MS = 24 * 60 * 60 * 1000
const MAX_LINKS = 4

export type SubmitResult =
  | { ok: true; message: string }
  | { ok: false; message: string; fieldErrors?: Record<string, string> }
  | { ok: false; handoff: true; message: string }

/** Plain-text summary of an enquiry, used for the WhatsApp / email hand-off. */
export function enquiryText(p: ContactPayload) {
  return [
    `Hello ${site.name}, I would like to discuss a project.`,
    '',
    `Name: ${p.name}`,
    `Email: ${p.email}`,
    `Phone: ${p.phone}`,
    p.company ? `Company: ${p.company}` : null,
    `Service: ${p.service}`,
    '',
    p.message,
  ]
    .filter((l) => l !== null)
    .join('\n')
}

/** The same bot checks the server performs, for setups without our own server. */
function clientSpamCheck(p: ContactPayload): SubmitResult | null {
  const elapsed = Date.now() - p.startedAt
  if (elapsed < MIN_FILL_TIME_MS) {
    return { ok: false, message: 'That was very fast! Please take a moment to review your enquiry and submit again.' }
  }
  if (elapsed > MAX_FORM_AGE_MS) {
    return { ok: false, message: 'This form has expired. Please refresh the page and submit your enquiry again.' }
  }
  const links = (p.message.match(/https?:\/\/|www\./gi) ?? []).length
  if (links > MAX_LINKS) {
    return {
      ok: false,
      message: 'Please reduce the number of links in your project description.',
      fieldErrors: { message: `Please include no more than ${MAX_LINKS} links.` },
    }
  }
  return null
}

async function postJson(url: string, body: unknown) {
  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 20000)
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    })
    let data: Record<string, unknown> = {}
    try {
      data = await res.json()
    } catch {
      /* non-JSON response */
    }
    return { res, data }
  } finally {
    window.clearTimeout(timeout)
  }
}

const UNREACHABLE =
  'We could not reach our enquiry service. Please check your connection and try again, or contact us by email or WhatsApp.'

async function submitToFormService(p: ContactPayload): Promise<SubmitResult> {
  try {
    const { res, data } = await postJson(FORM_ENDPOINT, {
      name: p.name,
      email: p.email,
      phone: p.phone,
      company: p.company || '—',
      service: p.service,
      message: p.message,
      _subject: `New website enquiry: ${p.service} – ${p.name}`,
      _gotcha: p.website, // Formspree's honeypot field
    })
    if (res.ok && data.ok !== false) {
      return {
        ok: true,
        message: `Thank you, ${p.name.split(' ')[0]}! Your enquiry has been sent to our team. We will get back to you at ${p.email}.`,
      }
    }
    if (res.status === 429) {
      return { ok: false, message: 'Too many enquiries were sent recently. Please try again later.' }
    }
    return {
      ok: false,
      message: 'We could not send your enquiry right now. Please try again, or contact us by email or WhatsApp.',
    }
  } catch {
    return { ok: false, message: UNREACHABLE }
  }
}

async function submitToOwnApi(p: ContactPayload): Promise<SubmitResult> {
  try {
    const { res, data } = (await postJson(`${API_BASE}/api/contact`, p)) as {
      res: Response
      data: { ok?: boolean; message?: string; fieldErrors?: Record<string, string> }
    }
    if (res.ok && data.ok === true) {
      return { ok: true, message: data.message ?? 'Thank you! Your enquiry has been sent.' }
    }
    if (res.status === 429) {
      return { ok: false, message: data.message ?? 'Too many enquiries were sent from your network. Please try again later.' }
    }
    return {
      ok: false,
      message: data.message ?? 'We could not send your enquiry right now. Please try again, or contact us by email or WhatsApp.',
      fieldErrors: data.fieldErrors,
    }
  } catch {
    return { ok: false, message: UNREACHABLE }
  }
}

export async function submitEnquiry(payload: ContactPayload): Promise<SubmitResult> {
  if (FORM_ENDPOINT) return clientSpamCheck(payload) ?? submitToFormService(payload)
  if (STATIC_ONLY) {
    return (
      clientSpamCheck(payload) ?? {
        ok: false,
        handoff: true,
        message: 'Choose how you would like to send your enquiry – your details are already filled in.',
      }
    )
  }
  return submitToOwnApi(payload)
}
