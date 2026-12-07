// Shared contact-form validation used by BOTH the React form and the Express API.
// The server always re-validates – client-side validation is only for user experience.
import { z } from 'zod'

export const SERVICE_OPTIONS = /** @type {const} */ ([
  'AI Applications & AI Solutions',
  'WhatsApp AI Automation',
  'Mobile Application Development',
  'Web Application Development',
  'CRM Development',
  'E-Commerce Development',
  'Custom Software Development',
  'Cybersecurity Solutions',
  'Surveillance Solutions',
  'Other / Not sure yet',
])

const PHONE_ALLOWED = /^[+]?[\d\s().-]+$/

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your full name.')
    .max(80, 'Name must be 80 characters or fewer.'),
  email: z
    .string()
    .trim()
    .min(1, 'Please enter your email address.')
    .max(160, 'Email must be 160 characters or fewer.')
    .pipe(z.email('Please enter a valid email address.')),
  phone: z
    .string()
    .trim()
    .min(1, 'Please enter your phone number.')
    .max(24, 'Phone number is too long.')
    .regex(PHONE_ALLOWED, 'Phone number may only contain digits, spaces and + ( ) - .')
    .refine((v) => {
      const digits = v.replace(/\D/g, '').length
      return digits >= 8 && digits <= 15
    }, 'Please enter a valid phone number with country code if outside India.'),
  company: z.string().trim().max(120, 'Company name must be 120 characters or fewer.').optional().default(''),
  service: z.enum(SERVICE_OPTIONS, { error: 'Please choose the service you are interested in.' }),
  message: z
    .string()
    .trim()
    .min(20, 'Please describe your project in at least 20 characters.')
    .max(3000, 'Please keep your description under 3000 characters.'),
  // --- Spam protection ---
  // Honeypot: hidden from humans, bots tend to fill it.
  website: z.string().max(0).optional().default(''),
  // Timestamp (ms) when the form was first rendered; submissions that are too fast are bots.
  startedAt: z.number().int().positive(),
  // Optional Cloudflare Turnstile token (only checked when TURNSTILE_SECRET_KEY is configured).
  turnstileToken: z.string().max(4096).optional(),
})

/** Minimum time a real person needs to fill in the form (ms). */
export const MIN_FILL_TIME_MS = 3000
