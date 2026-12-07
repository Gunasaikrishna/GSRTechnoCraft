import { Seo } from '@/components/seo/Seo'
import { ContactSection } from '@/components/sections/ContactSection'
import { Hero } from '@/components/sections/Hero'
import {
  AiSpotlight,
  CtaBanner,
  IndustriesSection,
  IntroSection,
  ProcessTimeline,
  TechStack,
  WhyChooseUs,
} from '@/components/sections/HomeSections'
import { ServicesGrid } from '@/components/sections/ServicesGrid'
import { organizationLd, websiteLd } from '@/lib/seo'

export default function Home() {
  return (
    <>
      <Seo
        title="GSR Technocraft – Software Development & AI Development Company"
        description="GSR Technocraft builds web and mobile applications, custom CRM software, WhatsApp AI automation, generative AI solutions, e-commerce platforms, cybersecurity and surveillance solutions. Discuss your project today."
        path="/"
        jsonLd={[organizationLd(), websiteLd()]}
      />
      <Hero />
      <IntroSection />
      <ServicesGrid className="bg-gradient-to-b from-white to-surface" />
      <AiSpotlight />
      <WhyChooseUs />
      <IndustriesSection />
      <ProcessTimeline />
      <TechStack />
      <CtaBanner />
      <ContactSection />
    </>
  )
}
