// Server configuration – every secret comes from environment variables, never from source code.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

// Load .env for local development (production hosts inject env vars directly).
const envFile = path.join(root, '.env')
if (fs.existsSync(envFile) && typeof process.loadEnvFile === 'function') {
  process.loadEnvFile(envFile)
}

const bool = (v, fallback = false) => (v === undefined || v === '' ? fallback : /^(1|true|yes)$/i.test(v))
const list = (v) =>
  (v ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)

export const config = {
  root,
  distDir: path.join(root, 'dist'),
  env: process.env.NODE_ENV ?? 'development',
  isProd: process.env.NODE_ENV === 'production',
  port: Number(process.env.PORT ?? 8787),
  /** Serve the prerendered website from dist/ (single-service deployment). */
  serveStatic: bool(process.env.SERVE_STATIC, true),
  /** Number of reverse proxies in front of the app (Render/Railway/Nginx = 1) for correct client IPs. */
  trustProxy: Number(process.env.TRUST_PROXY ?? 1),
  /** Browser origins allowed to call the API cross-origin (when the frontend is hosted elsewhere). */
  allowedOrigins: list(process.env.ALLOWED_ORIGINS),
  rateLimit: {
    windowMinutes: Number(process.env.RATE_LIMIT_WINDOW_MINUTES ?? 15),
    max: Number(process.env.RATE_LIMIT_MAX ?? 5),
  },
  mail: {
    host: process.env.SMTP_HOST ?? '',
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: bool(process.env.SMTP_SECURE, Number(process.env.SMTP_PORT) === 465),
    user: process.env.SMTP_USER ?? '',
    pass: process.env.SMTP_PASS ?? '',
    /** Sender shown on enquiry notification emails, e.g. "GSR Technocraft Website <no-reply@yourdomain.com>" */
    from: process.env.MAIL_FROM ?? '',
    /** Where enquiries are delivered */
    to: process.env.MAIL_TO ?? 'gsrtechnocraft@gmail.com',
    /** Allow self-signed TLS (local testing only) */
    allowInsecureTls: bool(process.env.SMTP_ALLOW_INSECURE_TLS, false),
  },
  turnstileSecret: process.env.TURNSTILE_SECRET_KEY ?? '',
}

export function mailConfigured() {
  const m = config.mail
  return Boolean(m.host && m.from && m.to)
}
