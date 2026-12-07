import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'center' | 'left'
  dark?: boolean
  className?: string
  id?: string
}

export function SectionHeading({ eyebrow, title, description, align = 'center', dark, className, id }: SectionHeadingProps) {
  return (
    <Reveal className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && <p className={dark ? 'eyebrow-dark' : 'eyebrow'}>{eyebrow}</p>}
      <h2
        id={id}
        className={cn('mt-5 text-3xl leading-[1.15] font-bold sm:text-4xl lg:text-[2.6rem]', dark && 'text-white')}
      >
        {title}
      </h2>
      {description && (
        <p className={cn('mt-5 text-lg leading-relaxed', dark ? 'text-navy-100' : 'text-muted')}>{description}</p>
      )}
    </Reveal>
  )
}
