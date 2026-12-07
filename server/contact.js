import { contactSchema, MIN_FILL_TIME_MS } from '../shared/contact-schema.js'
import { config, mailConfigured } from './config.js'
import { sendEnquiryEmail } from './mailer.js'

const MAX_FORM_AGE_MS = 24 * 60 * 60 * 1000
const MAX_LINKS = 4

const fail = (res, status, message, fieldErrors) =>
  res.status(status).json({ ok: false, message, ...(fieldErrors ? { fieldErrors } : {}) })

async function verifyTurnstile(token, ip) {
  if (!config.turnstileSecret) return true
  if (!token) return false
  try {
    const body = new URLSearchParams({ secret: config.turnstileSecret, response: token })
    if (ip) body.set('remoteip', ip)
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body,
      signal: AbortSignal.timeout(8000),
    })
    const data = await r.json()
    return data.success === true
  } catch (err) {
    console.error('[contact] Turnstile verification error:', err.message)
    return false
  }
}

export async function handleContact(req, res) {
  const reqId = Math.random().toString(36).slice(2, 10)

  if (!mailConfigured()) {
    console.error(`[contact ${reqId}] rejected: SMTP is not configured (set SMTP_HOST, MAIL_FROM, MAIL_TO)`)
    return fail(
      res,
      503,
      'Our enquiry service is temporarily unavailable. Please email or WhatsApp us directly and we will respond as soon as possible.',
    )
  }

  if (!req.is('application/json')) {
    return fail(res, 415, 'Unsupported request format.')
  }

  const parsed = contactSchema.safeParse(req.body ?? {})
  if (!parsed.success) {
    const fieldErrors = {}
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? 'form')
      if (!fieldErrors[key]) fieldErrors[key] = issue.message
    }
    if (fieldErrors.website || fieldErrors.startedAt) {
      console.warn(`[contact ${reqId}] rejected: spam signal (honeypot/timestamp)`)
      return fail(res, 422, 'Your enquiry could not be verified. Please refresh the page and try again.')
    }
    return fail(res, 422, 'Please correct the highlighted fields and try again.', fieldErrors)
  }

  const data = parsed.data
  const now = Date.now()
  const elapsed = now - data.startedAt
  if (elapsed < MIN_FILL_TIME_MS) {
    console.warn(`[contact ${reqId}] rejected: submitted too quickly (${elapsed}ms)`)
    return fail(res, 422, 'That was very fast! Please take a moment to review your enquiry and submit again.')
  }
  if (elapsed > MAX_FORM_AGE_MS || data.startedAt > now + 60_000) {
    return fail(res, 422, 'This form has expired. Please refresh the page and submit your enquiry again.')
  }

  const links = (data.message.match(/https?:\/\/|www\./gi) ?? []).length
  if (links > MAX_LINKS) {
    console.warn(`[contact ${reqId}] rejected: too many links (${links})`)
    return fail(res, 422, 'Please reduce the number of links in your project description.', {
      message: `Please include no more than ${MAX_LINKS} links.`,
    })
  }

  if (!(await verifyTurnstile(data.turnstileToken, req.ip))) {
    console.warn(`[contact ${reqId}] rejected: Turnstile verification failed`)
    return fail(res, 422, 'The security check failed. Please complete it again and resubmit.')
  }

  try {
    await sendEnquiryEmail(data, {
      submittedAt: new Date(now).toISOString(),
      referer: typeof req.get('referer') === 'string' ? req.get('referer').slice(0, 300) : '',
    })
    console.info(`[contact ${reqId}] enquiry delivered (service: ${data.service})`)
    return res.status(200).json({
      ok: true,
      message: `Thank you, ${data.name.split(' ')[0]}! Your enquiry has been sent to our team. We will get back to you at ${data.email}.`,
    })
  } catch (err) {
    console.error(`[contact ${reqId}] email delivery failed:`, err.message)
    return fail(
      res,
      502,
      'We could not send your enquiry due to a temporary email problem. Please try again shortly, or email or WhatsApp us directly.',
    )
  }
}
