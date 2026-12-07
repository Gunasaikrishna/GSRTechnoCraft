import type { z } from 'zod'

export declare const SERVICE_OPTIONS: readonly [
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
]

export type ServiceOption = (typeof SERVICE_OPTIONS)[number]

export declare const contactSchema: z.ZodObject<{
  name: z.ZodString
  email: z.ZodPipe<z.ZodString, z.ZodEmail>
  phone: z.ZodString
  company: z.ZodDefault<z.ZodOptional<z.ZodString>>
  service: z.ZodEnum<{ [K in ServiceOption]: K }>
  message: z.ZodString
  website: z.ZodDefault<z.ZodOptional<z.ZodString>>
  startedAt: z.ZodNumber
  turnstileToken: z.ZodOptional<z.ZodString>
}>

export type ContactInput = z.input<typeof contactSchema>
export type ContactPayload = z.output<typeof contactSchema>

export declare const MIN_FILL_TIME_MS: number
