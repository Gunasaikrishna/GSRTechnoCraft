import { Clock3, Mail, MessageCircle } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import type { ServiceOption } from '@shared/contact-schema'
import { site, whatsappLink } from '@/config/site'
import { getService } from '@/data/services'
import { breadcrumbLd, organizationLd } from '@/lib/seo'
import { Seo } from '@/components/seo/Seo'
import { ContactSection } from '@/components/sections/ContactSection'
import { PageHero } from '@/components/sections/PageHero'
import { ButtonLink } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Contact Us', path: '/contact' },
]

const steps = [
  { title: 'Share your idea', text: 'Send the form, email us or start a WhatsApp chat with a short description of your project.' },
  { title: 'Discovery conversation', text: 'We discuss your goals, users, timeline and budget to understand what success looks like.' },
  { title: 'Recommended approach', text: 'You receive our recommended solution, technology approach and next steps.' },
]

export default function Contact() {
  const [params] = useSearchParams()
  // Read the ?service= pre-selection after hydration so prerendered HTML always matches.
  const [preselected, setPreselected] = useState<ServiceOption | undefined>(undefined)
  useEffect(() => {
    setPreselected(getService(params.get('service') ?? '')?.formOption)
  }, [params])

  return (
    <>
      <Seo
        title="Contact GSR Technocraft – Get a Free Consultation"
        description="Contact GSR Technocraft for software development, AI solutions, WhatsApp automation, CRM, e-commerce, cybersecurity and surveillance projects. Email gsrtechnocraft@gmail.com or call / WhatsApp +91 7386021716."
        path="/contact"
        jsonLd={[organizationLd(), breadcrumbLd(crumbs)]}
      />
      <PageHero
        eyebrow="Contact us"
        icon={MessageCircle}
        title={
          <>
            Let’s Build Something <span className="text-gradient">Great Together</span>
          </>
        }
        description="Tell us about your project and our team will get back to you to discuss your requirements. For a quicker conversation, reach us directly on WhatsApp or by phone."
        breadcrumbs={crumbs}
      >
        <ButtonLink href={whatsappLink()} external variant="whatsapp" size="lg">
          <WhatsAppIcon className="size-5" /> Chat on WhatsApp
        </ButtonLink>
        <ButtonLink href={`mailto:${site.email}`} variant="outline" size="lg">
          <Mail className="size-5" aria-hidden="true" /> {site.email}
        </ButtonLink>
      </PageHero>

      <ContactSection heading={false} defaultService={preselected} />

      <section className="section bg-white" aria-labelledby="next-heading">
        <div className="container-x">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">
              <Clock3 className="size-3.5" aria-hidden="true" /> What happens next
            </p>
            <h2 id="next-heading" className="mt-5 text-3xl font-bold sm:text-4xl">
              A simple start to every project
            </h2>
          </Reveal>
          <ol className="mx-auto mt-14 grid max-w-5xl gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 80} className="card relative p-7">
                <span className="font-display text-4xl font-extrabold text-brand-100">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
