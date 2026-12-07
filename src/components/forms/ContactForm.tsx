import { zodResolver } from '@hookform/resolvers/zod'
import { CircleAlert, CircleCheck, LoaderCircle, Mail, Send } from 'lucide-react'
import { type ReactNode, useEffect, useId, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router'
import {
  contactSchema,
  type ContactInput,
  type ContactPayload,
  SERVICE_OPTIONS,
  type ServiceOption,
} from '@shared/contact-schema'
import { site, whatsappLink } from '@/config/site'
import { enquiryText, submitEnquiry } from '@/lib/api'
import { cn } from '@/lib/cn'
import { Button } from '@/components/ui/Button'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { Turnstile, TURNSTILE_SITE_KEY } from './Turnstile'

const inputBase =
  'block w-full rounded-xl border bg-white px-4 py-3 text-[0.97rem] text-ink placeholder:text-navy-300 shadow-[0_1px_2px_rgb(16_36_72/0.04)] transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 focus:outline-none'

function Field({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string
  label: string
  error?: string
  optional?: boolean
  children: ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between text-sm font-semibold text-navy-900">
        <span>
          {label}
          {!optional && (
            <span className="text-brand-600" aria-hidden="true">
              {' '}
              *
            </span>
          )}
        </span>
        {optional && <span className="text-xs font-normal text-muted">Optional</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-700" role="alert">
          <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}

type Status =
  | { type: 'idle' }
  | { type: 'success'; message: string }
  | { type: 'error'; message: string }
  | { type: 'handoff'; message: string; whatsapp: string; email: string }

export function ContactForm({ defaultService }: { defaultService?: ServiceOption }) {
  const uid = useId()
  const fid = (name: string) => `${uid}-${name}`
  const [status, setStatus] = useState<Status>({ type: 'idle' })
  const [turnstileToken, setTurnstileToken] = useState('')
  const [turnstileReset, setTurnstileReset] = useState(0)
  const statusRef = useRef<HTMLDivElement>(null)

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput, unknown, ContactPayload>({
    resolver: zodResolver(contactSchema),
    mode: 'onTouched',
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      company: '',
      service: defaultService,
      message: '',
      website: '',
      startedAt: 0,
    },
  })

  // Record when the form became interactive (used for bot timing checks on the server).
  useEffect(() => {
    setValue('startedAt', Date.now())
  }, [setValue])

  useEffect(() => {
    if (defaultService) setValue('service', defaultService)
  }, [defaultService, setValue])

  useEffect(() => {
    if (status.type !== 'idle') statusRef.current?.focus()
  }, [status])

  const onSubmit = async (values: ContactPayload) => {
    setStatus({ type: 'idle' })
    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setStatus({ type: 'error', message: 'Please complete the security check before submitting.' })
      return
    }
    const result = await submitEnquiry({ ...values, turnstileToken: turnstileToken || undefined })
    if ('handoff' in result) {
      // No server on this hosting: hand the enquiry to WhatsApp or email, pre-filled. Nothing has been sent yet.
      const text = enquiryText(values)
      setStatus({
        type: 'handoff',
        message: result.message,
        whatsapp: whatsappLink(text),
        email: `mailto:${site.email}?subject=${encodeURIComponent(`Website enquiry: ${values.service} – ${values.name}`)}&body=${encodeURIComponent(text)}`,
      })
      return
    }
    if (result.ok) {
      setStatus({ type: 'success', message: result.message })
      reset({
        name: '',
        email: '',
        phone: '',
        company: '',
        // '' returns the select to its placeholder option
        service: defaultService ?? ('' as ServiceOption),
        message: '',
        website: '',
        startedAt: Date.now(),
      })
    } else {
      if (result.fieldErrors) {
        for (const [field, msg] of Object.entries(result.fieldErrors)) {
          setError(field as keyof ContactInput, { type: 'server', message: msg })
        }
      }
      setStatus({ type: 'error', message: result.message })
    }
    if (TURNSTILE_SITE_KEY) {
      setTurnstileToken('')
      setTurnstileReset((n) => n + 1)
    }
  }

  const aria = (name: keyof ContactInput) =>
    errors[name] ? { 'aria-invalid': true as const, 'aria-describedby': `${fid(name)}-error` } : {}

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5" aria-label="Project enquiry form">
      <div
        ref={statusRef}
        tabIndex={-1}
        aria-live="polite"
        className={cn('outline-none', status.type === 'idle' && 'sr-only')}
      >
        {status.type === 'success' && (
          <div className="flex gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
            <CircleCheck className="mt-0.5 size-5 shrink-0 text-emerald-600" aria-hidden="true" />
            <div>
              <p className="font-semibold">Enquiry sent successfully</p>
              <p className="mt-1 text-sm">{status.message}</p>
            </div>
          </div>
        )}
        {status.type === 'handoff' && (
          <div className="rounded-2xl border border-brand-200 bg-brand-50 p-4 text-navy-900">
            <p className="font-semibold">Almost done – your enquiry has not been sent yet</p>
            <p className="mt-1 text-sm">{status.message}</p>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <a
                href={status.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#168a4a] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#127a40]"
              >
                <WhatsAppIcon className="size-4" /> Send on WhatsApp
              </a>
              <a
                href={status.email}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition hover:border-brand-500"
              >
                <Mail className="size-4" aria-hidden="true" /> Send by email
              </a>
            </div>
          </div>
        )}
        {status.type === 'error' && (
          <div className="flex gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-red-900">
            <CircleAlert className="mt-0.5 size-5 shrink-0 text-red-600" aria-hidden="true" />
            <div>
              <p className="font-semibold">Your enquiry was not sent</p>
              <p className="mt-1 text-sm">{status.message}</p>
              <p className="mt-2 text-sm">
                You can also email{' '}
                <a className="font-semibold underline" href={`mailto:${site.email}`}>
                  {site.email}
                </a>{' '}
                or{' '}
                <a className="font-semibold underline" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  message us on WhatsApp
                </a>
                .
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={fid('name')} label="Full name" error={errors.name?.message}>
          <input
            id={fid('name')}
            type="text"
            autoComplete="name"
            placeholder="Your name"
            className={cn(inputBase, errors.name ? 'border-red-400' : 'border-navy-200')}
            {...aria('name')}
            {...register('name')}
          />
        </Field>
        <Field id={fid('email')} label="Email address" error={errors.email?.message}>
          <input
            id={fid('email')}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@company.com"
            className={cn(inputBase, errors.email ? 'border-red-400' : 'border-navy-200')}
            {...aria('email')}
            {...register('email')}
          />
        </Field>
        <Field id={fid('phone')} label="Phone number" error={errors.phone?.message}>
          <input
            id={fid('phone')}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            className={cn(inputBase, errors.phone ? 'border-red-400' : 'border-navy-200')}
            {...aria('phone')}
            {...register('phone')}
          />
        </Field>
        <Field id={fid('company')} label="Company name" optional error={errors.company?.message}>
          <input
            id={fid('company')}
            type="text"
            autoComplete="organization"
            placeholder="Your company"
            className={cn(inputBase, errors.company ? 'border-red-400' : 'border-navy-200')}
            {...aria('company')}
            {...register('company')}
          />
        </Field>
      </div>

      <Field id={fid('service')} label="Service interested in" error={errors.service?.message}>
        <select
          id={fid('service')}
          className={cn(inputBase, 'appearance-none bg-[length:18px] bg-[right_1rem_center] bg-no-repeat pr-10', errors.service ? 'border-red-400' : 'border-navy-200')}
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23102448' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
          }}
          defaultValue={defaultService ?? ''}
          {...aria('service')}
          {...register('service')}
        >
          <option value="" disabled>
            Select a service
          </option>
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </Field>

      <Field id={fid('message')} label="Project description" error={errors.message?.message}>
        <textarea
          id={fid('message')}
          rows={5}
          placeholder="Tell us about your project, goals, timeline and anything else we should know."
          className={cn(inputBase, 'resize-y', errors.message ? 'border-red-400' : 'border-navy-200')}
          {...aria('message')}
          {...register('message')}
        />
      </Field>

      {/* Honeypot – hidden from people and assistive technology */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={fid('website')}>Website</label>
        <input id={fid('website')} type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>
      <input type="hidden" {...register('startedAt', { valueAsNumber: true })} />

      <Turnstile onToken={setTurnstileToken} resetKey={turnstileReset} />

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-muted sm:max-w-xs">
          By submitting, you agree that we may contact you about your enquiry as described in our{' '}
          <Link to="/privacy-policy" className="font-medium text-brand-600 underline underline-offset-2">
            Privacy Policy
          </Link>
          .
        </p>
        <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? (
            <>
              <LoaderCircle className="size-5 animate-spin" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              Submit Enquiry <Send className="size-4" aria-hidden="true" />
            </>
          )}
        </Button>
      </div>
      <p className="flex items-center gap-2 text-sm text-muted sm:hidden">
        <WhatsAppIcon className="size-4 text-[#168a4a]" />
        Prefer chat?{' '}
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#127a40] underline">
          WhatsApp us
        </a>
      </p>
    </form>
  )
}
