import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { lazy, Suspense, useState } from 'react'
import type { ServiceOption } from '@shared/contact-schema'
import { mapsEmbedUrl, site, whatsappLink } from '@/config/site'
import { cn } from '@/lib/cn'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'

// The form (React Hook Form + Zod) is split into its own chunk so pages stay light.
const ContactForm = lazy(() => import('@/components/forms/ContactForm').then((m) => ({ default: m.ContactForm })))

function FormSkeleton() {
  return <div className="min-h-[560px] animate-pulse rounded-2xl bg-surface" aria-hidden="true" />
}

/** Google Maps embed that only loads after the visitor asks for it (privacy + performance). */
export function MapEmbed({ className }: { className?: string }) {
  const [show, setShow] = useState(false)
  return (
    <div className={cn('relative overflow-hidden rounded-2xl border border-navy-100 bg-surface', className)}>
      {show ? (
        <iframe
          title="GSR Technocraft location on Google Maps"
          src={mapsEmbedUrl}
          className="absolute inset-0 h-full w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="bg-grid absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
          <span className="relative flex size-14 items-center justify-center rounded-full bg-navy-900 text-cyan-300 shadow-glow">
            <span className="absolute inset-0 animate-pulse-ring rounded-full bg-brand-500" aria-hidden="true" />
            <MapPin className="relative size-6" aria-hidden="true" />
          </span>
          <p className="max-w-xs text-sm text-muted">Loading the map connects to Google Maps.</p>
          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => setShow(true)}
              className="rounded-full bg-navy-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-600"
            >
              Show map
            </button>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-navy-200 bg-white px-4 py-2 text-sm font-semibold text-navy-900 transition hover:border-brand-500"
            >
              Open in Google Maps <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </div>
  )
}

export function ContactDetails({ compact }: { compact?: boolean }) {
  const items = [
    { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { icon: Phone, label: 'Phone', value: site.phone, href: site.phoneHref },
    { icon: WhatsAppIcon, label: 'WhatsApp', value: 'Chat with our team', href: whatsappLink(), external: true },
    { icon: MapPin, label: 'Location', value: 'View on Google Maps', href: site.mapsUrl, external: true },
  ]
  return (
    <ul className={cn('grid gap-3', !compact && 'sm:grid-cols-2 lg:grid-cols-1')}>
      {items.map(({ icon: Icon, label, value, href, external }) => (
        <li key={label}>
          <a
            href={href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-cyan-400/40 hover:bg-white/[0.08]"
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-cyan-300">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-semibold tracking-[0.14em] text-navy-300 uppercase">{label}</span>
              <span className="block truncate font-semibold text-white group-hover:text-cyan-300">{value}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

interface ContactSectionProps {
  defaultService?: ServiceOption
  heading?: boolean
}

export function ContactSection({ defaultService, heading = true }: ContactSectionProps) {
  return (
    <section id="contact" className="section relative overflow-hidden bg-surface" aria-labelledby={heading ? 'contact-heading' : undefined}>
      <div className="container-x">
        {heading && (
          <SectionHeading
            id="contact-heading"
            eyebrow="Contact us"
            title={
              <>
                Let’s Talk About <span className="text-gradient">Your Project</span>
              </>
            }
            description="Share a few details and our team will get back to you to understand your requirements. Prefer a quicker conversation? Reach us on WhatsApp or by phone."
          />
        )}

        <div className={cn('grid gap-6 lg:grid-cols-[0.85fr_1.15fr]', heading && 'mt-16')}>
          <Reveal className="relative flex flex-col overflow-hidden rounded-[1.75rem] bg-navy-900 p-7 text-white shadow-lift sm:p-9">
            <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
            <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-cyan-500/25 blur-3xl" aria-hidden="true" />
            <div className="relative">
              <div className="flex items-center gap-4">
                <img
                  src={site.logo.mark}
                  width={192}
                  height={192}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="size-14 rounded-full bg-white p-1"
                />
                <div>
                  <p className="font-display text-xl font-bold text-white">GSR Technocraft</p>
                  <p className="text-xs font-semibold tracking-[0.18em] text-cyan-300">{site.tagline}</p>
                </div>
              </div>
              <p className="mt-6 leading-relaxed text-navy-100">
                Tell us what you want to build. We will review your requirements and suggest the right approach.
              </p>
              <div className="mt-7">
                <ContactDetails compact />
              </div>
            </div>
            <MapEmbed className="relative mt-7 h-56 border-white/10 sm:h-64" />
          </Reveal>

          <Reveal delay={80} className="rounded-[1.75rem] border border-navy-100 bg-white p-6 shadow-soft sm:p-9">
            <h3 className="text-2xl font-bold">Send us an enquiry</h3>
            <p className="mt-2 mb-7 text-muted">Fields marked * are required.</p>
            <Suspense fallback={<FormSkeleton />}>
              <ContactForm defaultService={defaultService} />
            </Suspense>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
