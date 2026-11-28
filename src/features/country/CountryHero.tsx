import { motion } from 'motion/react'
import type { Country } from '@/data/countries'
import type { CountryEditorial } from '@/data/curated'
import { WikiImage } from '@/components/ui/WikiImage'
import { KineticText } from '@/components/ui/KineticText'
import { Flag } from '@/components/ui/Flag'
import { SaveButton } from '@/components/ui/SaveButton'
import { usePopulation } from '@/services/worldbank'
import { firstSentences, useWiki } from '@/services/wiki'
import { topicCandidates } from '@/services/countryTopics'
import { formatCompact, formatCoord, formatNumber } from '@/lib/format'

export function CountryHero({ country: c, editorial }: { country: Country; editorial?: CountryEditorial }) {
  const pop = usePopulation(c.code)
  const wiki = useWiki(editorial ? undefined : topicCandidates(c, 'country'))
  const intro = editorial?.intro ?? (wiki.data ? firstSentences(wiki.data.extract, 2) : undefined)
  const facts: [string, string][] = [
    ['Capital', c.capital.join(', ') || '—'],
    ['Region', c.subregion || c.region],
    ['Population', pop.data ? `${formatCompact(pop.data.value)} (${pop.data.year})` : pop.isLoading ? '…' : '—'],
    ['Languages', c.languages.slice(0, 3).join(', ') || '—'],
    ['Currency', c.currencies.map((x) => `${x.name}${x.symbol ? ` (${x.symbol})` : ''}`).join(', ') || '—'],
    ['Area', `${formatNumber(Math.round(c.area))} km²`],
  ]

  return (
    <header className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink text-ivory">
      <motion.div className="absolute inset-0" initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}>
        <WikiImage title={editorial?.heroWiki ?? topicCandidates(c, 'capital')} alt={`Landscape of ${c.name}`} className="size-full" eager fallbackLabel={c.name} />
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/25" />

      <div className="container-ed relative pb-10 pt-32 md:pb-14">
        <motion.div className="label-mono flex flex-wrap items-center gap-x-4 gap-y-2 text-ivory/75" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          <Flag cca2={c.cca2} title={c.name} className="h-5 w-7" />
          <span>{c.code}</span>
          <span className="h-px w-8 bg-ivory/40" />
          <span>{formatCoord(...c.latlng)}</span>
          {!c.sovereign && <span className="border border-ivory/40 px-2 py-0.5">Territory</span>}
        </motion.div>
        <KineticText as="h1" by="char" stagger={0.035} delay={0.2} text={c.name} className="mt-4 font-serif text-[clamp(3.5rem,13vw,12rem)] leading-[0.85] tracking-tight" />
        {c.nativeName && <p className="mt-2 font-serif text-2xl italic text-ivory/70">{c.nativeName}</p>}

        <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
          <motion.p className="max-w-xl text-base leading-relaxed text-ivory/85 md:col-span-6 md:text-lg" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.9 }}>
            {intro ?? <span className="inline-block h-4 w-3/4 animate-pulse bg-ivory/20" />}
          </motion.p>
          <div className="flex md:col-span-6 md:justify-end">
            <SaveButton kind="country" id={c.code} label="country" tone="dark" />
          </div>
        </div>

        <motion.dl className="mt-10 grid grid-cols-2 gap-px border-t border-ivory/20 md:grid-cols-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 1 }}>
          {facts.map(([k, v]) => (
            <div key={k} className="pt-4 pr-4">
              <dt className="label-mono text-ivory/50">{k}</dt>
              <dd className="mt-1 text-sm">{v}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </header>
  )
}
