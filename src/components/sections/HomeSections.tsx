import { ArrowRight, Bot, Check, FileSearch, MessagesSquare, Network, Workflow } from 'lucide-react'
import { Link } from 'react-router'
import { whatsappLink } from '@/config/site'
import { differentiators, industries, processSteps, technologyGroups } from '@/data/company'
import { cn } from '@/lib/cn'
import { ButtonLink } from '@/components/ui/Button'
import { IconBadge } from '@/components/ui/IconBadge'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'

/* ------------------------------------------------------------------ */
/* Company introduction                                                */
/* ------------------------------------------------------------------ */
const pillars = [
  { title: 'Software Development', text: 'Web, mobile, CRM and custom business software.' },
  { title: 'Artificial Intelligence', text: 'Generative AI, RAG, AI agents and machine learning.' },
  { title: 'Business Automation', text: 'WhatsApp AI, workflows and intelligent integrations.' },
  { title: 'Digital Transformation', text: 'Modernising processes, platforms and customer experience.' },
]

export function IntroSection() {
  return (
    <section className="section relative overflow-hidden bg-white" aria-labelledby="intro-heading">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <SectionHeading
          align="left"
          id="intro-heading"
          eyebrow="Who we are"
          title={
            <>
              Your Technology Partner for <span className="text-gradient">Digital Innovation</span>
            </>
          }
          description="GSR Technocraft delivers innovative IT services and intelligent digital solutions that help businesses modernize operations, improve efficiency and accelerate growth."
          className="max-w-xl"
        />
        <div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 80} className="card p-6">
                <span className="flex size-9 items-center justify-center rounded-full bg-navy-900 font-display text-sm font-bold text-cyan-300">
                  0{i + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-8">
            <Link to="/about" className="group inline-flex items-center gap-2 font-semibold text-brand-600 hover:text-brand-700">
              Learn More About Us
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* AI & automation spotlight (dark band)                               */
/* ------------------------------------------------------------------ */
const aiCapabilities = [
  { icon: FileSearch, title: 'RAG knowledge assistants', text: 'Answers grounded in your documents, with sources.' },
  { icon: Bot, title: 'AI agents', text: 'Agents that use tools and APIs to complete real tasks.' },
  { icon: Network, title: 'Multi-agent systems', text: 'Specialist agents orchestrated for complex workflows.' },
  { icon: MessagesSquare, title: 'WhatsApp AI assistants', text: 'Instant, conversational sales and support on WhatsApp.' },
  { icon: Workflow, title: 'AI workflow automation', text: 'Document processing, triage and drafting inside your processes.' },
]

export function AiSpotlight() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 text-white sm:py-24 lg:py-28" aria-labelledby="ai-heading">
      <div className="bg-grid-dark mask-radial pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute top-0 left-1/4 size-[28rem] rounded-full bg-brand-500/25 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute right-0 bottom-0 size-[24rem] rounded-full bg-cyan-500/20 blur-3xl" aria-hidden="true" />
      <div className="container-x relative grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <SectionHeading
            dark
            align="left"
            id="ai-heading"
            eyebrow="AI-first engineering"
            title={
              <>
                Put <span className="text-gradient-light">Artificial Intelligence</span> to work across your business
              </>
            }
            description="We combine large language models, retrieval, agents and automation with solid software engineering, so AI moves beyond experiments and becomes a dependable part of daily operations."
          />
          <Reveal className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/services/ai-solutions" variant="light" size="lg">
              Explore AI Solutions <ArrowRight className="size-5" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink to="/services/whatsapp-automation" variant="outline-light" size="lg">
              WhatsApp AI Automation
            </ButtonLink>
          </Reveal>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {aiCapabilities.map((c, i) => (
            <Reveal
              as="li"
              key={c.title}
              delay={i * 70}
              className={cn(
                'rounded-card border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-colors hover:border-cyan-400/40 hover:bg-white/[0.07]',
                i === 0 && 'sm:col-span-2',
              )}
            >
              <IconBadge icon={c.icon} dark />
              <h3 className="mt-4 text-lg font-semibold text-white">{c.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-navy-200">{c.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Why choose us                                                       */
/* ------------------------------------------------------------------ */
export function WhyChooseUs({ className }: { className?: string }) {
  return (
    <section className={cn('section bg-surface', className)} aria-labelledby="why-heading">
      <div className="container-x">
        <SectionHeading
          id="why-heading"
          eyebrow="Why GSR Technocraft"
          title={
            <>
              Why Businesses Choose <span className="text-gradient">GSR Technocraft</span>
            </>
          }
          description="We combine engineering discipline with a genuine interest in your business outcomes, so every solution is built to be used, trusted and grown."
        />
        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {differentiators.map((d, i) => (
            <Reveal
              as="li"
              key={d.title}
              delay={(i % 4) * 70}
              className="group rounded-card border border-navy-100 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <IconBadge icon={d.icon} className="group-hover:bg-none group-hover:bg-navy-900 group-hover:text-cyan-300" />
              <h3 className="mt-5 text-lg font-bold">{d.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{d.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Industries                                                          */
/* ------------------------------------------------------------------ */
export function IndustriesSection({ detailed = false }: { detailed?: boolean }) {
  return (
    <section className="section bg-white" aria-labelledby="industries-heading">
      <div className="container-x">
        {!detailed && (
          <SectionHeading
            id="industries-heading"
            eyebrow="Industries"
            title={
              <>
                Industries We <span className="text-gradient">Serve</span>
              </>
            }
            description="Our solutions are adaptable to the needs of many sectors. Here are some of the industries where our services can create meaningful impact."
          />
        )}
        <ul className={cn('grid gap-5 sm:grid-cols-2 lg:grid-cols-3', !detailed && 'mt-16')}>
          {industries.map((ind, i) => (
            <Reveal
              as="li"
              key={ind.slug}
              id={detailed ? ind.slug : undefined}
              delay={(i % 3) * 70}
              className="group relative overflow-hidden rounded-card border border-navy-100 bg-white p-7 shadow-soft transition-all duration-300 hover:border-brand-200 hover:shadow-lift"
            >
              <div className="flex items-center gap-4">
                <IconBadge icon={ind.icon} />
                <h3 className="text-lg font-bold">{ind.title}</h3>
              </div>
              <p className="mt-4 leading-relaxed text-muted">{ind.text}</p>
              {detailed && (
                <>
                  <p className="mt-5 text-xs font-semibold tracking-[0.14em] text-navy-500 uppercase">How we can help</p>
                  <ul className="mt-3 space-y-2">
                    {ind.solutions.map((s) => (
                      <li key={s} className="flex items-start gap-2.5 text-sm text-navy-800">
                        <Check className="mt-0.5 size-4 shrink-0 text-cyan-600" aria-hidden="true" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </Reveal>
          ))}
        </ul>
        {!detailed && (
          <Reveal className="mt-12 text-center">
            <Link to="/industries" className="group inline-flex items-center gap-2 font-semibold text-brand-600 hover:text-brand-700">
              See how we can help your industry
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Process timeline                                                    */
/* ------------------------------------------------------------------ */
export function ProcessTimeline({ detailed = false, withHeading = true }: { detailed?: boolean; withHeading?: boolean }) {
  return (
    <section className="section relative overflow-hidden bg-surface" aria-labelledby={withHeading ? 'process-heading' : undefined}>
      <div className="container-x">
        {withHeading && (
          <SectionHeading
            id="process-heading"
            eyebrow="Our process"
            title={
              <>
                Turning Ideas Into <span className="text-gradient">Powerful Digital Products</span>
              </>
            }
            description="A transparent, collaborative process that keeps you informed and in control from the first conversation to long-term support."
          />
        )}

        <ol className={cn('relative', withHeading && 'mt-16')}>
          {/* vertical connector */}
          <span
            className="absolute top-2 bottom-2 left-[27px] w-px bg-gradient-to-b from-brand-500 via-cyan-500 to-accent-400 md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />
          {processSteps.map((step, i) => {
            const right = i % 2 === 1
            return (
              <li key={step.title} className="relative grid gap-6 pb-10 last:pb-0 md:grid-cols-2 md:gap-16">
                <span
                  className="absolute top-0 left-0 z-10 flex size-14 items-center justify-center rounded-full border-4 border-surface bg-navy-900 font-display text-base font-bold text-cyan-300 shadow-glow md:left-1/2 md:-translate-x-1/2"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <Reveal
                  delay={60}
                  className={cn(
                    'ml-20 rounded-card border border-navy-100 bg-white p-6 shadow-soft sm:p-7 md:ml-0',
                    right ? 'md:col-start-2' : 'md:col-start-1 md:text-right',
                  )}
                >
                  <div className={cn('flex items-center gap-3', !right && 'md:flex-row-reverse')}>
                    <step.icon className="size-5 text-brand-600" strokeWidth={1.8} aria-hidden="true" />
                    <h3 className="text-lg font-bold">
                      <span className="sr-only">Step {i + 1}: </span>
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-3 leading-relaxed text-muted">{step.text}</p>
                  {detailed && (
                    <ul className={cn('mt-4 flex flex-wrap gap-2', !right && 'md:justify-end')}>
                      {step.deliverables.map((d) => (
                        <li key={d} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 ring-1 ring-brand-100">
                          {d}
                        </li>
                      ))}
                    </ul>
                  )}
                </Reveal>
              </li>
            )
          })}
        </ol>
        {!detailed && (
          <Reveal className="mt-14 text-center">
            <Link to="/our-process" className="group inline-flex items-center gap-2 font-semibold text-brand-600 hover:text-brand-700">
              Explore our process in detail
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Technology expertise                                                */
/* ------------------------------------------------------------------ */
export function TechStack() {
  return (
    <section className="section bg-white" aria-labelledby="tech-heading">
      <div className="container-x">
        <SectionHeading
          id="tech-heading"
          eyebrow="Technology expertise"
          title={
            <>
              A Modern <span className="text-gradient">Technology Ecosystem</span>
            </>
          }
          description="We choose proven, well-supported technologies that keep your product fast, secure and easy to evolve."
        />
        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {technologyGroups.map((g, i) => (
            <Reveal key={g.title} delay={(i % 3) * 70} className="rounded-card border border-navy-100 bg-gradient-to-b from-white to-surface p-7">
              <h3 className="flex items-center gap-2.5 text-base font-bold">
                <span className="size-2 rounded-full bg-gradient-to-br from-brand-500 to-cyan-500" aria-hidden="true" />
                {g.title}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-navy-100 bg-white px-3.5 py-1.5 text-sm font-medium text-navy-800 shadow-[0_1px_2px_rgb(16_36_72/0.05)] transition-colors hover:border-brand-400 hover:text-brand-700"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Call to action                                                      */
/* ------------------------------------------------------------------ */
interface CtaProps {
  title?: string
  description?: string
  whatsappMessage?: string
}

export function CtaBanner({
  title = "Have an Idea? Let's Build Something Amazing.",
  description = "Whether you're starting a new digital project or transforming an existing business, GSR Technocraft is ready to help.",
  whatsappMessage,
}: CtaProps) {
  return (
    <section className="bg-white py-16 sm:py-20" aria-labelledby="cta-heading">
      <div className="container-x">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-navy-900 px-6 py-14 text-center shadow-lift sm:px-12 sm:py-20">
          <div className="bg-grid-dark mask-radial pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="pointer-events-none absolute -top-24 -left-20 size-80 rounded-full bg-brand-500/40 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-16 -bottom-28 size-80 rounded-full bg-cyan-500/30 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute top-10 right-16 size-3 rounded-full bg-accent-400" aria-hidden="true" />
          <div className="relative mx-auto max-w-3xl">
            <h2 id="cta-heading" className="text-3xl leading-tight font-bold text-white sm:text-4xl lg:text-5xl">
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-navy-100">{description}</p>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink to="/contact" variant="light" size="lg">
                Start Your Project <ArrowRight className="size-5" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href={whatsappLink(whatsappMessage)} external variant="whatsapp" size="lg">
                <WhatsAppIcon className="size-5" /> Contact Us on WhatsApp
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
