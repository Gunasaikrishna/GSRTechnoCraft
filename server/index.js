/**
 * GSR Technocraft – production server.
 *  - POST /api/contact  : validated, rate-limited, spam-protected enquiry email
 *  - GET  /api/health   : health check for hosting platforms
 *  - Serves the prerendered website from dist/ (optional, SERVE_STATIC=true)
 */
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import cors from 'cors'
import express from 'express'
import { rateLimit } from 'express-rate-limit'
import helmet from 'helmet'
import { config, mailConfigured } from './config.js'
import { handleContact } from './contact.js'
import { verifyMailer } from './mailer.js'

const app = express()
app.disable('x-powered-by')
app.set('trust proxy', config.trustProxy)

// Hash of the one tiny inline script in index.html (adds the "js" class for progressive enhancement).
const INLINE_SCRIPT_HASH = `'sha256-${crypto
  .createHash('sha256')
  .update("document.documentElement.classList.add('js')")
  .digest('base64')}'`

app.use(
  helmet({
    contentSecurityPolicy: {
      useDefaults: true,
      directives: {
        'default-src': ["'self'"],
        'script-src': ["'self'", INLINE_SCRIPT_HASH, 'https://challenges.cloudflare.com'],
        'style-src': ["'self'", "'unsafe-inline'"],
        'img-src': ["'self'", 'data:'],
        'font-src': ["'self'"],
        'connect-src': ["'self'"],
        'frame-src': ['https://www.google.com', 'https://maps.google.com', 'https://challenges.cloudflare.com'],
        'object-src': ["'none'"],
        'base-uri': ["'self'"],
        'form-action': ["'self'"],
        'frame-ancestors': ["'none'"],
        'upgrade-insecure-requests': config.isProd ? [] : null,
      },
    },
    crossOriginEmbedderPolicy: false,
    strictTransportSecurity: config.isProd ? { maxAge: 31536000, includeSubDomains: true } : false,
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
  }),
)
app.use((_req, res, next) => {
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), interest-cohort=()')
  next()
})

/* ---------------------------- API ---------------------------- */
const api = express.Router()

if (config.allowedOrigins.length) {
  api.use(
    cors({
      origin: (origin, cb) => cb(null, !origin || config.allowedOrigins.includes(origin)),
      methods: ['POST', 'GET', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Accept'],
      maxAge: 600,
    }),
  )
}

api.use(express.json({ limit: '20kb', strict: true }))

api.get('/health', (_req, res) => {
  res.setHeader('Cache-Control', 'no-store')
  res.json({ ok: true, mail: mailConfigured() ? 'configured' : 'not-configured' })
})

const contactLimiter = rateLimit({
  windowMs: config.rateLimit.windowMinutes * 60 * 1000,
  limit: config.rateLimit.max,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  handler: (_req, res) =>
    res.status(429).json({
      ok: false,
      message: 'You have sent several enquiries in a short time. Please wait a few minutes, or contact us on WhatsApp.',
    }),
})

api.post('/contact', contactLimiter, (req, res, next) => {
  res.setHeader('Cache-Control', 'no-store')
  handleContact(req, res).catch(next)
})

api.use((_req, res) => res.status(404).json({ ok: false, message: 'Not found' }))

// JSON body errors (malformed JSON / too large) and unexpected failures
// eslint-disable-next-line no-unused-vars
api.use((err, _req, res, _next) => {
  if (err?.type === 'entity.too.large') return res.status(413).json({ ok: false, message: 'Your message is too large.' })
  if (err?.type === 'entity.parse.failed') return res.status(400).json({ ok: false, message: 'Invalid request.' })
  console.error('[api] unexpected error:', err?.message)
  res.status(500).json({ ok: false, message: 'Something went wrong. Please try again or contact us directly.' })
})

app.use('/api', api)

/* ------------------------ Static website ------------------------ */
const hasDist = fs.existsSync(path.join(config.distDir, 'index.html'))
if (config.serveStatic && hasDist) {
  const dist = config.distDir

  // Hashed build assets can be cached forever.
  app.use(
    '/assets',
    express.static(path.join(dist, 'assets'), { immutable: true, maxAge: '365d', index: false, fallthrough: false }),
  )
  app.use(
    express.static(dist, {
      index: false,
      redirect: false,
      maxAge: '1d',
      setHeaders: (res, filePath) => {
        if (filePath.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache')
      },
    }),
  )

  // Clean URLs: /about -> dist/about/index.html ; trailing slashes are redirected to the canonical form.
  app.get(/.*/, (req, res) => {
    let p
    try {
      p = decodeURIComponent(req.path)
    } catch {
      return res.status(400).send('Bad request')
    }
    if (p.length > 1 && p.endsWith('/')) {
      const q = req.originalUrl.slice(req.path.length)
      return res.redirect(301, p.replace(/\/+$/, '') + q)
    }
    const rel = p === '/' ? 'index.html' : path.join(p.slice(1), 'index.html')
    const file = path.resolve(dist, rel)
    if (file.startsWith(dist) && fs.existsSync(file)) {
      res.setHeader('Cache-Control', 'no-cache')
      return res.sendFile(file)
    }
    res.status(404).setHeader('Cache-Control', 'no-cache')
    return res.sendFile(path.join(dist, '404.html'))
  })
} else if (config.serveStatic) {
  console.warn('[server] dist/ not found – run "npm run build" to serve the website. API only mode.')
}

app.listen(config.port, () => {
  console.log(`[server] GSR Technocraft listening on http://localhost:${config.port} (${config.env})`)
  console.log(`[server] email delivery: ${mailConfigured() ? 'configured' : 'NOT configured – enquiries will be rejected with 503'}`)
  if (mailConfigured()) verifyMailer().then((ok) => ok && console.log('[mail] SMTP connection verified'))
})
