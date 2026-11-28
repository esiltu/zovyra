import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import type { Country } from '@/data/countries'
import { getEditorial } from '@/data/curated'
import { Flag } from '@/components/ui/Flag'
import { WikiImage } from '@/components/ui/WikiImage'
import { firstSentences, useWiki } from '@/services/wiki'
import { topicCandidates } from '@/services/countryTopics'
import { formatCoord } from '@/lib/format'

interface Props {
  country: Country | null
  pinned?: boolean
  onDiscover?: (c: Country) => void
  onClose?: () => void
}

/** Debounce so fast sweeps across the globe don't fire a request per country. */
function useSettled<T>(value: T, ms: number) {
  const [v, setV] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms)
    return () => clearTimeout(t)
  }, [value, ms])
  return v
}

export function GlobeCountryCard({ country, pinned, onDiscover, onClose }: Props) {
  const settled = useSettled(country, 160)
  const ed = getEditorial(settled?.code)
  const wiki = useWiki(settled && !ed ? topicCandidates(settled, 'country') : undefined)
  const blurb = ed?.tagline ?? (wiki.data ? firstSentences(wiki.data.extract, 1) : undefined)
  const imageTitle = settled ? (ed?.heroWiki ?? topicCandidates(settled, 'capital')) : undefined

  return (
    <AnimatePresence mode="wait">
      {country && (
        <motion.article
          key={country.code}
          initial={{ opacity: 0, y: 12, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 6, scale: 0.98 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto w-full overflow-hidden bg-ivory text-ink shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] md:w-[316px]"
        >
          <div className="relative">
            <WikiImage title={settled?.code === country.code ? imageTitle : undefined} alt={country.capital[0] ?? country.name} className="h-36 md:h-40" />
            <span className="label-mono absolute left-3 top-3 bg-ink/80 px-2 py-1 text-ivory">{country.code}</span>
            {pinned && onClose && (
              <button type="button" onClick={onClose} aria-label="Close" className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-full bg-ink/70 text-ivory">
                ×
              </button>
            )}
          </div>
          <div className="p-5">
            <div className="flex items-center gap-3">
              <Flag cca2={country.cca2} title={country.name} className="h-4 w-6" />
              <h3 className="font-serif text-3xl leading-none">{country.name}</h3>
            </div>
            <dl className="label-mono mt-3 flex flex-wrap gap-x-4 gap-y-1 text-muted">
              <div>
                <dt className="sr-only">Capital</dt>
                <dd>{country.capital[0] ?? '—'}</dd>
              </div>
              <div>
                <dt className="sr-only">Coordinates</dt>
                <dd>{formatCoord(...country.latlng)}</dd>
              </div>
            </dl>
            <p className="mt-3 line-clamp-3 min-h-[3.75rem] text-sm leading-relaxed text-ink-soft">
              {blurb ?? <span className="inline-block h-3 w-4/5 animate-pulse bg-sand" />}
            </p>
            {pinned && onDiscover ? (
              <button type="button" onClick={() => onDiscover(country)} className="label-mono mt-4 w-full bg-ink py-3 text-ivory transition-colors hover:bg-terra">
                Discover {country.name} →
              </button>
            ) : (
              <p className="label-mono mt-4 flex items-center gap-2 text-terra">
                <span className="size-1.5 animate-pulse rounded-full bg-terra" /> Click to discover
              </p>
            )}
          </div>
        </motion.article>
      )}
    </AnimatePresence>
  )
}
