import { ArrowRight, Check, Layers } from 'lucide-react'
import { Link } from 'react-router'
import { services } from '@/data/services'
import { breadcrumbLd } from '@/lib/seo'
import { site } from '@/config/site'
import { Seo } from '@/components/seo/Seo'
import { AiSpotlight, CtaBanner, ProcessTimeline } from '@/components/sections/HomeSections'
import { PageHero } from '@/components/sections/PageHero'
import { ButtonLink } from '@/components/ui/Button'
import { IconBadge } from '@/components/ui/IconBadge'
import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/lib/cn'

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
]

export default function Services() {
  return (
    <>
      <Seo
        title="IT & AI Services – Software, AI, Automation & Security"
        description="Explore GSR Technocraft services: AI solutions, WhatsApp AI automation, mobile and web application development, CRM and custom software, e-commerce, cybersecurity and surveillance solutions."
        path="/services"
        jsonLd={[
          breadcrumbLd(crumbs),
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: `${site.name} services`,
            itemListElement: services.map((s, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: s.title,
              url: `${site.url}/services/${s.slug}`,
            })),
          },
        ]}
      />
      <PageHero
        eyebrow="Our services"
        icon={Layers}
        title={
          <>
            Comprehensive Technology Solutions <span className="text-gradient">Under One Roof</span>
          </>
        }
        description="From concept to deployment, we provide end-to-end technology solutions tailored to your business requirements, combining software engineering, artificial intelligence and automation."
        breadcrumbs={crumbs}
      >
        <ButtonLink to="/contact" size="lg">
          Discuss Your Project <ArrowRight className="size-5" aria-hidden="true" />
        </ButtonLink>
      </PageHero>

      {/* Quick index */}
      <nav aria-label="Services on this page" className="border-y border-navy-100 bg-white">
        <ul className="container-x flex gap-2 overflow-x-auto py-4 [scrollbar-width:none]">
          {services.map((s) => (
            <li key={s.slug} className="shrink-0">
              <a
                href={`#${s.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-navy-100 px-4 py-2 text-sm font-medium text-navy-800 transition hover:border-brand-400 hover:text-brand-700"
              >
                <s.icon className="size-4 text-brand-600" aria-hidden="true" />
                {s.navLabel}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section className="section bg-white" aria-label="All services">
        <div className="container-x space-y-6 lg:space-y-8">
          {services.map((s, i) => (
            <Reveal
              as="article"
              key={s.slug}
              id={s.slug}
              className={cn(
                'grid scroll-mt-28 gap-8 rounded-[1.75rem] border p-7 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14',
                s.featured ? 'border-transparent bg-navy-900 text-white shadow-lift' : 'border-navy-100 bg-white shadow-soft',
              )}
            >
              <div>
                <div className="flex items-center gap-3">
                  <IconBadge icon={s.icon} dark={s.featured} />
                  <span className={cn('font-display text-sm font-bold', s.featured ? 'text-cyan-300' : 'text-brand-600')}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h2 className={cn('mt-6 text-2xl font-bold sm:text-3xl', s.featured && 'text-white')}>{s.title}</h2>
                <p className={cn('mt-4 text-lg leading-relaxed', s.featured ? 'text-navy-100' : 'text-muted')}>{s.cardSummary}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink to={`/services/${s.slug}`} variant={s.featured ? 'light' : 'primary'}>
                    Learn More <span className="sr-only">about {s.title}</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </ButtonLink>
                  <ButtonLink to={`/contact?service=${s.slug}`} variant={s.featured ? 'outline-light' : 'outline'}>
                    Enquire Now
                  </ButtonLink>
                </div>
              </div>
              <ul className="grid content-start gap-3 sm:grid-cols-2">
                {s.features.map((f) => (
                  <li
                    key={f}
                    className={cn(
                      'flex items-start gap-2.5 rounded-xl p-3 text-[0.95rem]',
                      s.featured ? 'bg-white/[0.05] text-navy-100' : 'bg-surface text-navy-800',
                    )}
                  >
                    <Check className={cn('mt-0.5 size-4 shrink-0', s.featured ? 'text-cyan-400' : 'text-cyan-600')} aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <AiSpotlight />
      <ProcessTimeline />
      <section className="bg-white pt-16 text-center">
        <p className="container-x text-muted">
          Not sure which service you need?{' '}
          <Link to="/contact" className="font-semibold text-brand-600 underline underline-offset-2">
            Tell us about your goals
          </Link>{' '}
          and we will recommend the right approach.
        </p>
      </section>
      <CtaBanner />
    </>
  )
}
