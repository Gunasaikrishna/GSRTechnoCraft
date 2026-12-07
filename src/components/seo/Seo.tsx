import { createContext, useContext, useEffect } from 'react'
import { applyHeadTags, type SeoData } from '@/lib/seo'

/** During prerendering the server passes a collector object; in the browser it is null. */
export const SeoCollectorContext = createContext<{ seo?: SeoData } | null>(null)

export function Seo(props: SeoData) {
  const collector = useContext(SeoCollectorContext)
  if (collector) collector.seo = props

  const key = JSON.stringify(props)
  useEffect(() => {
    applyHeadTags(props)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  return null
}
