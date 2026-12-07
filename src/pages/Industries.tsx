import { ArrowRight, Building } from 'lucide-react'
import { breadcrumbLd } from '@/lib/seo'
import { Seo } from '@/components/seo/Seo'
import { CtaBanner, WhyChooseUs } from '@/components/sections/HomeSections'
import { IndustriesSection } from '@/components/sections/HomeSections'
import { PageHero } from '@/components/sections/PageHero'
import { ButtonLink } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Industries', path: '/industries' },
]

export default function Industries() {
  return (
    <>
      <Seo
        title="Industries We Serve – Technology Solutions by Sector"
        description="GSR Technocraft builds software, AI and automation solutions for healthcare, education, retail and e-commerce, financial services, real estate, manufacturing, logistics, startups, SMEs and professional services."
        path="/industries"
        jsonLd={[breadcrumbLd(crumbs)]}
      />
      <PageHero
        eyebrow="Industries"
        icon={Building}
        title={
          <>
            Technology Solutions for <span className="text-gradient">Every Industry</span>
          </>
        }
        description="Every sector has its own workflows, regulations and customer expectations. Our software, AI and automation capabilities can be adapted to the specific needs of the industries below, and many more."
        breadcrumbs={crumbs}
      >
        <ButtonLink to="/contact" size="lg">
          Discuss Your Industry Needs <ArrowRight className="size-5" aria-hidden="true" />
        </ButtonLink>
      </PageHero>

      <IndustriesSection detailed />

      <section className="bg-white pb-8">
        <div className="container-x">
          <Reveal className="mx-auto max-w-3xl rounded-2xl bg-surface p-6 text-center text-muted sm:p-8">
            <p>
              Don’t see your industry listed? The same building blocks (custom software, AI assistants, automation and
              secure integrations) apply across sectors. Tell us about your business and we will explore what is
              possible.
            </p>
          </Reveal>
        </div>
      </section>

      <WhyChooseUs />
      <CtaBanner />
    </>
  )
}
