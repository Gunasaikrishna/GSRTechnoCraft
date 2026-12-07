import { ArrowRight, Check, Sparkles } from 'lucide-react'
import { Link } from 'react-router'
import { services, type Service } from '@/data/services'
import { cn } from '@/lib/cn'
import { IconBadge } from '@/components/ui/IconBadge'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function ServiceCard({ service, index = 0 }: { service: Service; index?: number }) {
  return (
    <Reveal delay={(index % 3) * 80} className="h-full">
      <Link
        to={`/services/${service.slug}`}
        className="group relative flex h-full flex-col overflow-hidden rounded-card border border-navy-100 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
      >
        <span
          className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-500 via-cyan-500 to-accent-400 transition-transform duration-500 group-hover:scale-x-100"
          aria-hidden="true"
        />
        <IconBadge icon={service.icon} className="group-hover:bg-none group-hover:bg-navy-900 group-hover:text-cyan-300 group-hover:ring-navy-900" />
        <h3 className="mt-6 text-xl font-bold">{service.title}</h3>
        <p className="mt-3 flex-1 leading-relaxed text-muted">{service.cardSummary}</p>
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
          Learn More
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          <span className="sr-only">about {service.title}</span>
        </span>
      </Link>
    </Reveal>
  )
}

function FeaturedAiCard({ service }: { service: Service }) {
  return (
    <Reveal className="h-full md:col-span-2 lg:row-span-2">
      <Link
        to={`/services/${service.slug}`}
        className="group relative flex h-full flex-col overflow-hidden rounded-card bg-navy-900 p-8 text-white shadow-lift transition-transform duration-300 hover:-translate-y-1 sm:p-10"
      >
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-cyan-500/30 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 size-80 rounded-full bg-brand-500/30 blur-3xl" aria-hidden="true" />

        <div className="relative flex flex-wrap items-center gap-3">
          <IconBadge icon={service.icon} dark />
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-400/15 px-3 py-1 text-xs font-semibold tracking-wide text-accent-300 ring-1 ring-accent-400/30">
            <Sparkles className="size-3.5" aria-hidden="true" /> Flagship capability
          </span>
        </div>
        <h3 className="relative mt-7 text-2xl font-bold text-white sm:text-3xl">{service.title}</h3>
        <p className="relative mt-4 max-w-xl text-lg leading-relaxed text-navy-100">{service.cardSummary}</p>
        <ul className="relative mt-8 grid gap-x-6 gap-y-3 text-[0.95rem] text-navy-100 sm:grid-cols-2">
          {service.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-cyan-400" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>
        <span className="relative mt-auto inline-flex items-center gap-2 pt-10 font-semibold text-cyan-300">
          Explore AI Solutions
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </Link>
    </Reveal>
  )
}

export function ServicesGrid({ withHeading = true, className }: { withHeading?: boolean; className?: string }) {
  const [ai, ...rest] = services
  return (
    <section id="services" className={cn('section relative bg-white', className)} aria-labelledby={withHeading ? 'services-heading' : undefined}>
      <div className="container-x">
        {withHeading && (
          <SectionHeading
            id="services-heading"
            eyebrow="What we do"
            title={
              <>
                Comprehensive Technology Solutions <span className="text-gradient">Under One Roof</span>
              </>
            }
            description="From concept to deployment, we provide end-to-end technology solutions tailored to your business requirements."
          />
        )}
        <div className={cn('grid gap-6 md:grid-cols-2 lg:grid-cols-3', withHeading && 'mt-16')}>
          <FeaturedAiCard service={ai} />
          {rest.map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
