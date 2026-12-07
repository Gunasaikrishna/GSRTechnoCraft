import { ArrowRight, CircleCheck } from 'lucide-react'
import { whatsappLink } from '@/config/site'
import { ButtonLink } from '@/components/ui/Button'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { HeroVisual } from './HeroVisual'

const highlights = ['Free initial consultation', 'AI-first engineering', 'End-to-end delivery & support']

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-surface via-white to-white pt-[112px] pb-16 sm:pt-[132px] lg:pt-[150px] lg:pb-24">
      <div className="bg-grid mask-radial pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-32 -right-40 size-[36rem] rounded-full bg-cyan-500/15 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute top-40 -left-48 size-[30rem] rounded-full bg-brand-500/10 blur-3xl" aria-hidden="true" />

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
        <div className="max-w-2xl">
          <p className="eyebrow">
            <span className="size-1.5 rounded-full bg-accent-400" aria-hidden="true" />
            GSR Technocraft · IT | AI | All Projects
          </p>
          <h1 className="mt-6 text-[2.35rem] leading-[1.08] font-extrabold tracking-tight sm:text-5xl lg:text-[3.6rem]">
            Building <span className="text-gradient">Intelligent Digital Solutions</span> for a Smarter Future.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            From powerful web and mobile applications to AI-driven automation and enterprise software, GSR Technocraft
            transforms your ideas into scalable digital solutions.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink to="/contact" size="lg">
              Discuss Your Project
              <ArrowRight className="size-5 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink to="/services" size="lg" variant="outline">
              Explore Our Services
            </ButtonLink>
          </div>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#127a40] hover:underline"
          >
            <WhatsAppIcon className="size-5" /> Prefer chat? Message us on WhatsApp
          </a>
          <ul className="mt-9 flex flex-col gap-3 border-t border-navy-100 pt-7 text-sm text-navy-700 sm:flex-row sm:flex-wrap sm:gap-x-7">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-2">
                <CircleCheck className="size-[18px] text-cyan-600" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <HeroVisual />
        </div>
      </div>
    </section>
  )
}
