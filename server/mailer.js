import nodemailer from 'nodemailer'
import { config, mailConfigured } from './config.js'

let transporter = null

function getTransporter() {
  if (!transporter) {
    const m = config.mail
    transporter = nodemailer.createTransport({
      host: m.host,
      port: m.port,
      secure: m.secure,
      auth: m.user ? { user: m.user, pass: m.pass } : undefined,
      connectionTimeout: 15_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
      tls: m.allowInsecureTls ? { rejectUnauthorized: false } : undefined,
    })
  }
  return transporter
}

const escapeHtml = (v) =>
  String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

const oneLine = (v) => String(v ?? '').replace(/[\r\n]+/g, ' ').trim()

/** Sends the enquiry to the company inbox. Throws if the email could not be delivered to the SMTP server. */
export async function sendEnquiryEmail(enquiry, meta) {
  if (!mailConfigured()) throw new Error('Mail transport is not configured')

  const rows = [
    ['Name', enquiry.name],
    ['Email', enquiry.email],
    ['Phone', enquiry.phone],
    ['Company', enquiry.company || '—'],
    ['Service', enquiry.service],
  ]

  const text = [
    'New enquiry from the GSR Technocraft website',
    '',
    ...rows.map(([k, v]) => `${k}: ${oneLine(v)}`),
    '',
    'Project description:',
    enquiry.message,
    '',
    `Submitted: ${meta.submittedAt}`,
    `Page: ${meta.referer || 'unknown'}`,
  ].join('\n')

  const html = `<!doctype html>
<html><body style="margin:0;padding:24px;background:#f4f8fc;font-family:Arial,Helvetica,sans-serif;color:#0f1d36">
  <table role="presentation" width="100%" style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #d9e3f1">
    <tr><td style="background:#102448;padding:20px 28px;color:#ffffff">
      <div style="font-size:18px;font-weight:bold">New website enquiry</div>
      <div style="font-size:12px;letter-spacing:2px;color:#7fd8e1;margin-top:4px">GSR TECHNOCRAFT · IT | AI | ALL PROJECTS</div>
    </td></tr>
    <tr><td style="padding:24px 28px">
      <table role="presentation" width="100%" style="border-collapse:collapse;font-size:14px">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="padding:8px 0;color:#4a5b78;width:110px;vertical-align:top">${escapeHtml(k)}</td><td style="padding:8px 0;font-weight:bold">${escapeHtml(v)}</td></tr>`,
          )
          .join('')}
      </table>
      <div style="margin-top:18px;font-size:13px;color:#4a5b78">Project description</div>
      <div style="margin-top:6px;padding:16px;background:#f4f8fc;border-radius:12px;font-size:14px;line-height:1.6;white-space:pre-wrap">${escapeHtml(enquiry.message)}</div>
      <div style="margin-top:20px;font-size:12px;color:#8299bd">Submitted ${escapeHtml(meta.submittedAt)} · Page: ${escapeHtml(meta.referer || 'unknown')}</div>
      <div style="margin-top:8px;font-size:12px;color:#8299bd">Reply directly to this email to respond to ${escapeHtml(enquiry.name)}.</div>
    </td></tr>
  </table>
</body></html>`

  const info = await getTransporter().sendMail({
    from: config.mail.from,
    to: config.mail.to,
    replyTo: { name: oneLine(enquiry.name), address: enquiry.email },
    subject: oneLine(`New enquiry: ${enquiry.service} – ${enquiry.name}`).slice(0, 180),
    text,
    html,
  })

  if (!info.accepted || info.accepted.length === 0) {
    throw new Error('SMTP server did not accept the message')
  }
  return info.messageId
}

/** Optional: verify SMTP credentials at startup so misconfiguration is visible in the logs. */
export async function verifyMailer() {
  if (!mailConfigured()) return false
  try {
    await getTransporter().verify()
    return true
  } catch (err) {
    console.error('[mail] SMTP verification failed:', err.message)
    return false
  }
}
