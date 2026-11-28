import { useState } from 'react'
import { Link } from 'react-router'
import { editorials } from '@/data/curated'
import type { ExperienceKind } from '@/data/curated/types'
import { countryPath, getCountry } from '@/data/countries'
import { KineticText } from '@/components/ui/KineticText'
import { WikiImage } from '@/components/ui/WikiImage'
import { Reveal } from '@/components/ui/Reveal'

const KINDS: ExperienceKind[] = ['Market', 'Food', 'Festival', 'Activity', 'Ceremony', 'Nature']
const all = editorials.flatMap((e) => e.experiences.map((x) => ({ ...x, country: getCountry(e.code)! })))

export function ExperiencesPage() {
  const [kind, setKind] = useState<ExperienceKind | undefined>()
  const list = all.filter((x) => !kind || x.kind === kind)
  return (
    <div className="bg-ink pb-28 pt-32 text-ivory md:pt-40">
      <div className="container-ed">
        <p className="label-mono text-ivory/60"><span className="text-terra-soft">Experiences</span> — markets, festivals, ceremonies and wild places</p>
        <KineticText as="h1" text={'Go. Taste.\nListen.'} className="mt-4 font-serif text-6xl leading-[0.9] md:text-[8rem]" />
        <div className="mt-12 flex flex-wrap gap-2">
          {[undefined, ...KINDS].map((k) => (
            <button key={k ?? 'all'} type="button" aria-pressed={kind === k} onClick={() => setKind(k)} className={`label-mono rounded-full border px-4 py-2 ${kind === k ? 'border-ivory bg-ivory text-ink' : 'border-ivory/25 hover:bg-ivory/10'}`}>
              {k ?? 'All'}
            </button>
          ))}
        </div>
        <ul className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-2">
          {list.map((x, i) => (
            <li key={`${x.country.code}-${x.name}`} className={i % 2 ? 'md:mt-24' : ''}>
              <Reveal>
                <WikiImage title={x.wiki ?? x.country.capital[0]} alt={x.name} className="aspect-[16/10]" fallbackLabel={x.name} />
                <p className="label-mono mt-5 text-terra-soft">{x.kind}{x.season ? ` · ${x.season}` : ''}</p>
                <p className="mt-1 font-serif text-4xl leading-none">{x.name}</p>
                <p className="mt-3 max-w-md text-sm text-ivory/70">{x.note}</p>
                <Link to={`${countryPath(x.country)}#experiences`} className="label-mono mt-4 inline-block border-b border-ivory/40 pb-1 hover:text-terra-soft">{x.country.name} →</Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
