import { Plus } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'

/** Accessible FAQ accordion built on native <details>/<summary> (works without JS). */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-navy-100 overflow-hidden rounded-card border border-navy-100 bg-white shadow-soft">
      {items.map((item, i) => (
        <Reveal key={item.q} delay={i * 40}>
          <details className="group" name="faq">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 text-left font-semibold text-navy-900 transition-colors hover:text-brand-600 sm:px-8 [&::-webkit-details-marker]:hidden">
              <span>{item.q}</span>
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition-transform duration-300 group-open:rotate-45">
                <Plus className="size-4" aria-hidden="true" />
              </span>
            </summary>
            <p className="px-6 pb-6 leading-relaxed text-muted sm:px-8">{item.a}</p>
          </details>
        </Reveal>
      ))}
    </div>
  )
}
