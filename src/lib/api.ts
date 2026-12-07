import type { ContactPayload } from '@shared/contact-schema'

/** Base URL of the backend API. Empty string = same origin (e.g. Vercel rewrite or Express serving the site). */
const API_BASE = ((import.meta.env.VITE_API_URL as string | undefined) ?? '').replace(/\/+$/, '')

export type SubmitResult =
  | { ok: true; message: string }
  | { ok: false; message: string; fieldErrors?: Record<string, string> }

export async function submitEnquiry(payload: ContactPayload): Promise<SubmitResult> {
  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 20000)
  try {
    const res = await fetch(`${API_BASE}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })
    let data: { ok?: boolean; message?: string; fieldErrors?: Record<string, string> } = {}
    try {
      data = await res.json()
    } catch {
      /* non-JSON response */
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
    return {
      ok: false,
      message: 'We could not reach our server. Please check your connection and try again, or contact us by email or WhatsApp.',
    }
  } finally {
    window.clearTimeout(timeout)
  }
}
