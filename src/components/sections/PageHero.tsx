import { ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { LucideIcon } from 'lucide-react'

interface Crumb {
  name: string
  path: string
}

interface PageHeroProps {
  eyebrow: string
  title: ReactNode
  description: ReactNode
  breadcrumbs: Crumb[]
  icon?: LucideIcon
  children?: ReactNode
}

/** Hero used on every inner page (light, branded, with breadcrumbs). */
export function PageHero({ eyebrow, title, description, breadcrumbs, icon: Icon, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-surface to-white pt-[112px] pb-16 sm:pt-[130px] lg:pt-[148px] lg:pb-20">
      <div className="bg-grid mask-radial pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-40 right-[-10rem] size-[32rem] rounded-full bg-cyan-500/15 blur-3xl" aria-hidden="true" />
      <svg
        className="pointer-events-none absolute top-24 right-[-6rem] hidden w-[30rem] opacity-60 lg:block"
        viewBox="0 0 400 400"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="200" cy="200" r="170" stroke="#087EBD" strokeOpacity="0.15" strokeWidth="2" strokeDasharray="4 10" />
        <path d="M200 30a170 170 0 0 1 150 90" stroke="#26B7C5" strokeWidth="6" strokeLinecap="round" />
        <path d="M370 210a170 170 0 0 1-110 150" stroke="#F5A742" strokeOpacity="0.8" strokeWidth="5" strokeLinecap="round" />
        <circle cx="350" cy="120" r="7" fill="#26B7C5" />
        <circle cx="260" cy="360" r="7" fill="#F5A742" />
        <circle cx="48" cy="250" r="6" fill="#087EBD" />
      </svg>

      <div className="container-x relative">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
            {breadcrumbs.map((c, i) => (
              <li key={c.path} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="size-3.5 text-navy-300" aria-hidden="true" />}
                {i === breadcrumbs.length - 1 ? (
                  <span aria-current="page" className="font-medium text-navy-800">
                    {c.name}
                  </span>
                ) : (
                  <Link to={c.path} className="hover:text-brand-600">
                    {c.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-8 max-w-3xl">
          <p className="eyebrow">
            {Icon && <Icon className="size-3.5" aria-hidden="true" />}
            {eyebrow}
          </p>
          <h1 className="mt-5 text-[2.2rem] leading-[1.1] font-extrabold tracking-tight sm:text-5xl lg:text-[3.3rem]">
            {title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted sm:text-xl">{description}</p>
          {children && <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>}
        </div>
      </div>
    </section>
  )
}
