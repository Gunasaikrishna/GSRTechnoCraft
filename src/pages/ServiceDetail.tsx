import { ArrowRight, Check, CircleAlert } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { whatsappLink } from '@/config/site'
import { serviceDetails } from '@/data/serviceDetails'
import { getService, services } from '@/data/services'
import { breadcrumbLd, faqLd, serviceLd } from '@/lib/seo'
import { Seo } from '@/components/seo/Seo'
import { ContactSection } from '@/components/sections/ContactSection'
import { Faq } from '@/components/sections/Faq'
import { PageHero } from '@/components/sections/PageHero'
import { ServiceCard } from '@/components/sections/ServicesGrid'
import { ButtonLink } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import NotFound from './NotFound'

export default function ServiceDetail() {
  const { slug = '' } = useParams()
  const service = getService(slug)
  if (!service) return <NotFound />
  const d = serviceDetails[service.slug]

  const path = `/services/${service.slug}`
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: service.title, path },
  ]
  const idx = services.indexOf(service)
  const related = [1, 2, 3].map((k) => services[(idx + k) % services.length])

  return (
    <>
      <Seo
        title={d.seo.title}
        description={d.seo.description}
        path={path}
        jsonLd={[
          serviceLd({ name: service.title, description: d.seo.description, path, serviceType: d.seo.serviceType }),
          breadcrumbLd(crumbs),
          faqLd(d.faqs),
        ]}
      />
      <PageHero
        eyebrow={d.hero.eyebrow}
        icon={service.icon}
        title={d.hero.title}
        description={d.hero.description}
        breadcrumbs={crumbs}
      >
        <ButtonLink href="#contact" size="lg">
          Discuss Your Project <ArrowRight className="size-5" aria-hidden="true" />
        </ButtonLink>
        <ButtonLink href={whatsappLink(d.whatsappMessage)} external variant="whatsapp" size="lg">
          <WhatsAppIcon className="size-5" /> WhatsApp Us
        </ButtonLink>
      </PageHero>

      {/* Introduction */}
      <section className="section bg-white" aria-labelledby="intro-heading">
        <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionHeading align="left" id="intro-heading" eyebrow="Overview" title={`About our ${service.title.toLowerCase()} service`} />
          <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
            {d.intro.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Problems */}
      <section className="section bg-surface" aria-labelledby="problems-heading">
        <div className="container-x">
          <SectionHeading
            id="problems-heading"
            eyebrow="Challenges we solve"
            title="Problems this service solves"
            description="Common challenges we hear from businesses before they work with us."
          />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {d.problems.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 70} className="rounded-card border border-navy-100 bg-white p-7">
                <span className="flex size-10 items-center justify-center rounded-xl bg-accent-400/15 text-accent-500">
                  <CircleAlert className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{p.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Offerings */}
      <section className="section bg-white" aria-labelledby="offerings-heading">
        <div className="container-x">
          <SectionHeading
            id="offerings-heading"
            eyebrow="What we offer"
            title={
              <>
                Our {service.navLabel} <span className="text-gradient">offerings</span>
              </>
            }
          />
          <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {d.offerings.map((o, i) => (
              <Reveal
                as="li"
                key={o.title}
                delay={(i % 3) * 70}
                className="group relative overflow-hidden rounded-card border border-navy-100 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
              >
                <span className="font-display text-sm font-bold text-brand-600">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 text-lg font-bold">{o.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{o.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Benefits + technologies */}
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white sm:py-24 lg:py-28" aria-labelledby="benefits-heading">
        <div className="bg-grid-dark mask-radial pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="pointer-events-none absolute -top-24 right-0 size-96 rounded-full bg-brand-500/25 blur-3xl" aria-hidden="true" />
        <div className="container-x relative grid gap-14 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <SectionHeading dark align="left" id="benefits-heading" eyebrow="Key benefits" title="What you gain" />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {d.benefits.map((b, i) => (
                <Reveal as="li" key={b.title} delay={i * 70} className="rounded-card border border-white/10 bg-white/[0.04] p-6">
                  <Check className="size-5 text-cyan-400" aria-hidden="true" />
                  <h3 className="mt-3 text-lg font-semibold text-white">{b.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-navy-200">{b.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal className="self-start rounded-card border border-white/10 bg-white/[0.04] p-7 sm:p-8">
            <h2 className="text-xl font-bold text-white">Technologies we use</h2>
            <p className="mt-2 text-sm text-navy-200">Selected according to your requirements and existing systems.</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {d.technologies.map((t) => (
                <li key={t} className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm font-medium text-navy-50">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="section bg-white" aria-labelledby="svc-process-heading">
        <div className="container-x">
          <SectionHeading id="svc-process-heading" eyebrow="How we deliver" title="Our development process" />
          <ol className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            <span className="absolute top-7 right-[10%] left-[10%] hidden h-px bg-gradient-to-r from-brand-500 via-cyan-500 to-accent-400 lg:block" aria-hidden="true" />
            {d.process.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 80} className="relative text-center">
                <span className="relative z-10 mx-auto flex size-14 items-center justify-center rounded-full border-4 border-white bg-navy-900 font-display font-bold text-cyan-300 shadow-glow">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-base font-bold">{step.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-surface" aria-labelledby="faq-heading">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading align="left" id="faq-heading" eyebrow="FAQ" title="Frequently asked questions" />
            <Reveal className="mt-6 text-muted">
              <p>
                Have a question that is not answered here?{' '}
                <a href="#contact" className="font-semibold text-brand-600 underline underline-offset-2">
                  Send us a message
                </a>{' '}
                or{' '}
                <a href={whatsappLink(d.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-600 underline underline-offset-2">
                  chat on WhatsApp
                </a>
                .
              </p>
            </Reveal>
          </div>
          <Faq items={d.faqs} />
        </div>
      </section>

      <ContactSection defaultService={service.formOption} />

      {/* Related services */}
      <section className="section bg-white" aria-labelledby="related-heading">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading align="left" id="related-heading" eyebrow="Explore more" title="Related services" />
            <Link to="/services" className="inline-flex items-center gap-2 font-semibold text-brand-600 hover:text-brand-700">
              All services <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {related.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
