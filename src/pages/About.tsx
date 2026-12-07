import { ArrowRight, Check, Compass, Eye, Target } from 'lucide-react'
import { Link } from 'react-router'
import { site } from '@/config/site'
import { values } from '@/data/company'
import { services } from '@/data/services'
import { breadcrumbLd, organizationLd } from '@/lib/seo'
import { Seo } from '@/components/seo/Seo'
import { CtaBanner, TechStack, WhyChooseUs } from '@/components/sections/HomeSections'
import { PageHero } from '@/components/sections/PageHero'
import { ButtonLink } from '@/components/ui/Button'
import { IconBadge } from '@/components/ui/IconBadge'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
]

const approach = [
  { title: 'Right tool for the job', text: 'We recommend technology based on your requirements, team and budget, not on trends.' },
  { title: 'AI where it adds value', text: 'We look for practical opportunities to automate and add intelligence, and validate them with real data.' },
  { title: 'Security & quality by default', text: 'Code reviews, automated tests, secure configuration and documentation are part of every delivery.' },
  { title: 'Built to evolve', text: 'Modular, cloud-ready architecture so your product can grow with new users, features and integrations.' },
]

export default function About() {
  return (
    <>
      <Seo
        title="About GSR Technocraft – Technology Solutions Company"
        description="Learn about GSR Technocraft, a technology solutions company delivering software development, artificial intelligence, automation and digital transformation services. Our mission, vision and values."
        path="/about"
        jsonLd={[organizationLd(), breadcrumbLd(crumbs)]}
      />
      <PageHero
        eyebrow="About GSR Technocraft"
        title={
          <>
            Engineering the Future <span className="text-gradient">Through Technology.</span>
          </>
        }
        description="We help businesses turn ideas into practical digital products through customised technology solutions designed around their operational needs and business objectives."
        breadcrumbs={crumbs}
      >
        <ButtonLink to="/contact" size="lg">
          Work With Us <ArrowRight className="size-5" aria-hidden="true" />
        </ButtonLink>
        <ButtonLink to="/services" size="lg" variant="outline">
          Our Services
        </ButtonLink>
      </PageHero>

      {/* Company introduction */}
      <section className="section bg-white" aria-labelledby="who-heading">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <SectionHeading align="left" id="who-heading" eyebrow="Company introduction" title="Who we are" />
            <Reveal className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
              <p>
                GSR Technocraft is a technology solutions company focused on delivering innovative software development,
                artificial intelligence, automation and digital transformation services.
              </p>
              <p>
                We help businesses turn ideas into practical digital products through customized technology solutions
                designed around their operational needs and business objectives.
              </p>
              <p>
                Our approach combines modern engineering, intelligent automation and a commitment to delivering reliable,
                scalable solutions.
              </p>
            </Reveal>
          </div>
          <Reveal delay={100} className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-6 rounded-full bg-gradient-to-br from-brand-500/25 via-cyan-500/20 to-accent-400/20 blur-3xl" aria-hidden="true" />
            <div className="relative rounded-[2rem] border border-navy-100 bg-white p-10 shadow-lift">
              <img
                src={site.logo.markLarge}
                width={384}
                height={384}
                alt="GSR Technocraft logo mark"
                loading="lazy"
                decoding="async"
                className="mx-auto h-auto w-56"
              />
              <p className="mt-6 text-center font-display text-2xl font-bold text-navy-900">GSR Technocraft</p>
              <p className="mt-1 text-center text-sm font-semibold tracking-[0.2em] text-brand-600">{site.tagline}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="section bg-surface" aria-label="Mission and vision">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <Reveal className="relative overflow-hidden rounded-card bg-navy-900 p-9 text-white shadow-lift sm:p-11">
            <div className="pointer-events-none absolute -top-20 -right-20 size-64 rounded-full bg-cyan-500/25 blur-3xl" aria-hidden="true" />
            <IconBadge icon={Target} dark />
            <h2 className="relative mt-6 text-2xl font-bold text-white sm:text-3xl">Our Mission</h2>
            <p className="relative mt-4 text-lg leading-relaxed text-navy-100">
              To empower businesses of every size with reliable, intelligent and secure technology, delivering software,
              AI and automation solutions that solve real problems and create measurable value.
            </p>
          </Reveal>
          <Reveal delay={100} className="relative overflow-hidden rounded-card border border-navy-100 bg-white p-9 shadow-soft sm:p-11">
            <div className="pointer-events-none absolute -right-20 -bottom-24 size-64 rounded-full bg-accent-400/15 blur-3xl" aria-hidden="true" />
            <IconBadge icon={Eye} />
            <h2 className="relative mt-6 text-2xl font-bold sm:text-3xl">Our Vision</h2>
            <p className="relative mt-4 text-lg leading-relaxed text-muted">
              To be a trusted technology partner for organisations worldwide, recognised for innovation, engineering
              excellence and an AI-first approach to digital transformation.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-white" aria-labelledby="values-heading">
        <div className="container-x">
          <SectionHeading
            id="values-heading"
            eyebrow="Our values"
            title={
              <>
                The Principles Behind <span className="text-gradient">Every Project</span>
              </>
            }
          />
          <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 70} className="card p-7">
                <IconBadge icon={v.icon} />
                <h3 className="mt-5 text-lg font-bold">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* What we do */}
      <section className="section bg-surface" aria-labelledby="what-heading">
        <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading
              align="left"
              id="what-heading"
              eyebrow="What we do"
              title="End-to-end technology services"
              description="From strategy and design to development, deployment and support, our services cover the complete lifecycle of digital products."
            />
            <Reveal className="mt-8">
              <ButtonLink to="/services" variant="outline">
                View all services <ArrowRight className="size-4" aria-hidden="true" />
              </ButtonLink>
            </Reveal>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {services.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={(i % 2) * 60}>
                <Link
                  to={`/services/${s.slug}`}
                  className="group flex items-center gap-4 rounded-2xl border border-navy-100 bg-white p-4 transition hover:border-brand-200 hover:shadow-soft"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition-colors group-hover:bg-navy-900 group-hover:text-cyan-300">
                    <s.icon className="size-5" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="font-semibold text-navy-900">{s.navLabel}</span>
                  <ArrowRight className="ml-auto size-4 text-navy-300 transition group-hover:translate-x-0.5 group-hover:text-brand-600" aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Technology approach */}
      <section className="section bg-white" aria-labelledby="approach-heading">
        <div className="container-x">
          <SectionHeading
            id="approach-heading"
            eyebrow="Our technology approach"
            title={
              <>
                Modern Engineering, <span className="text-gradient">Intelligent Automation</span>
              </>
            }
            description="How we make technology decisions on your behalf."
          />
          <ul className="mx-auto mt-14 grid max-w-5xl gap-5 md:grid-cols-2">
            {approach.map((a, i) => (
              <Reveal as="li" key={a.title} delay={(i % 2) * 80} className="flex gap-4 rounded-card border border-navy-100 bg-white p-7 shadow-soft">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-cyan-500/15 text-cyan-600">
                  <Check className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-bold">{a.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{a.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mx-auto mt-10 flex max-w-5xl items-start gap-3 rounded-2xl bg-surface p-5 text-sm text-muted">
            <Compass className="mt-0.5 size-5 shrink-0 text-brand-600" aria-hidden="true" />
            <p>
              Every engagement starts with understanding your goals. If a simpler or off-the-shelf solution is the better
              fit, we will tell you, because the right outcome matters more than the size of the project.
            </p>
          </Reveal>
        </div>
      </section>

      <TechStack />
      <WhyChooseUs />
      <CtaBanner
        title="Let's Build What's Next, Together."
        description="Tell us about your goals and we will help you shape the right technology solution."
      />
    </>
  )
}
