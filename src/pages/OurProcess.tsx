import { ArrowRight, Eye, GitBranch, MessageSquareText, Route, ShieldCheck, Users } from 'lucide-react'
import { breadcrumbLd } from '@/lib/seo'
import { Seo } from '@/components/seo/Seo'
import { CtaBanner, ProcessTimeline } from '@/components/sections/HomeSections'
import { PageHero } from '@/components/sections/PageHero'
import { ButtonLink } from '@/components/ui/Button'
import { IconBadge } from '@/components/ui/IconBadge'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Our Process', path: '/our-process' },
]

const principles = [
  { icon: Eye, title: 'Full transparency', text: 'Regular demos and progress updates, with access to staging environments throughout the project.' },
  { icon: MessageSquareText, title: 'Clear communication', text: 'A single point of contact and agreed communication channels, including WhatsApp, email and calls.' },
  { icon: GitBranch, title: 'Iterative delivery', text: 'Working software delivered in increments so feedback shapes the product early.' },
  { icon: ShieldCheck, title: 'Quality gates', text: 'Code review, testing and security checks before every release.' },
  { icon: Users, title: 'Collaboration', text: 'Your team is involved in key decisions about scope, design and priorities.' },
  { icon: Route, title: 'Long-term thinking', text: 'Documentation, maintainable code and handover so you are never locked in.' },
]

export default function OurProcess() {
  return (
    <>
      <Seo
        title="Our Development Process – From Idea to Launch & Support"
        description="How GSR Technocraft delivers software and AI projects: requirements, research and planning, UI/UX design, development, testing and QA, deployment, and ongoing maintenance and support."
        path="/our-process"
        jsonLd={[
          breadcrumbLd(crumbs),
          {
            '@context': 'https://schema.org',
            '@type': 'HowTo',
            name: 'How GSR Technocraft delivers a digital product',
            step: [
              'Understand Requirements',
              'Research and Planning',
              'UI/UX Design',
              'Development',
              'Testing and Quality Assurance',
              'Deployment',
              'Maintenance and Support',
            ].map((name, i) => ({ '@type': 'HowToStep', position: i + 1, name })),
          },
        ]}
      />
      <PageHero
        eyebrow="Our process"
        icon={Route}
        title={
          <>
            Turning Ideas Into <span className="text-gradient">Powerful Digital Products</span>
          </>
        }
        description="A proven, transparent delivery process that reduces risk, keeps you in control and turns your requirements into reliable, scalable software."
        breadcrumbs={crumbs}
      >
        <ButtonLink to="/contact" size="lg">
          Start Your Project <ArrowRight className="size-5" aria-hidden="true" />
        </ButtonLink>
      </PageHero>

      <ProcessTimeline detailed withHeading={false} />

      <section className="section bg-white" aria-labelledby="principles-heading">
        <div className="container-x">
          <SectionHeading
            id="principles-heading"
            eyebrow="How we work"
            title={
              <>
                Principles That Guide <span className="text-gradient">Every Engagement</span>
              </>
            }
          />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal as="li" key={p.title} delay={(i % 3) * 70} className="card p-7">
                <IconBadge icon={p.icon} />
                <h3 className="mt-5 text-lg font-bold">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{p.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner
        title="Ready to Start? Let's Plan Your Project."
        description="Share your idea and we will walk you through the next steps, from requirements to a clear delivery plan."
      />
    </>
  )
}
