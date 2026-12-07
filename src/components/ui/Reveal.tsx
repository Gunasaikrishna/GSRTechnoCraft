import { type CSSProperties, type ElementType, type ReactNode, useEffect, useRef } from 'react'

let observer: IntersectionObserver | null = null
function getObserver() {
  if (observer || typeof window === 'undefined' || !('IntersectionObserver' in window)) return observer
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer?.unobserve(entry.target)
        }
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
  )
  return observer
}

interface RevealProps {
  children?: ReactNode
  as?: ElementType
  delay?: number
  className?: string
  id?: string
}

/** Fades content in as it scrolls into view. Content stays visible without JS and with reduced motion. */
export function Reveal({ children, as: Tag = 'div', delay = 0, className, id }: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = getObserver()
    if (!obs) {
      el.classList.add('is-visible')
      return
    }
    obs.observe(el)
    return () => obs.unobserve(el)
  }, [])
  return (
    <Tag
      ref={ref}
      id={id}
      data-reveal=""
      className={className}
      style={delay ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </Tag>
  )
}
