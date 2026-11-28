import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import { countries, regions, type Region } from '@/data/countries'
import { KineticText } from '@/components/ui/KineticText'
import { normalize } from '@/features/search/searchIndex'
import { CountryRow } from './CountryRow'

export function CountriesPage() {
  const [params, setParams] = useSearchParams()
  const region = (params.get('region') as Region | null) ?? undefined
  const [q, setQ] = useState('')
  const [territories, setTerritories] = useState(false)

  const list = useMemo(() => {
    const nq = normalize(q)
    return countries.filter(
      (c) =>
        (territories || c.sovereign) &&
        (!region || c.region === region) &&
        (!nq || normalize(`${c.name} ${c.capital.join(' ')} ${c.officialName}`).includes(nq)),
    )
  }, [q, region, territories])

  const groups = useMemo(() => {
    const m = new Map<string, typeof list>()
    for (const c of list) {
      const k = normalize(c.name)[0].toUpperCase()
      m.set(k, [...(m.get(k) ?? []), c])
    }
    return [...m.entries()]
  }, [list])

  return (
    <div className="bg-ivory pb-24 pt-32 md:pt-40">
      <div className="container-ed">
        <p className="label-mono text-muted"><span className="text-terra">Index</span> — {list.length} {territories ? 'countries & territories' : 'countries'}</p>
        <KineticText as="h1" text={region ? `${region}.` : 'Every\ncountry.'} className="mt-4 font-serif text-7xl leading-[0.9] md:text-[9rem]" />

        <div className="sticky top-16 z-20 -mx-4 mt-12 flex flex-col gap-4 border-y border-line bg-ivory/95 px-4 py-4 backdrop-blur md:top-20 md:mx-0 md:flex-row md:items-center md:px-0">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Filter by name or capital…"
            aria-label="Filter countries"
            className="flex-1 bg-transparent font-serif text-3xl outline-none placeholder:text-ink/25"
          />
          <div className="flex gap-1.5 overflow-x-auto" role="tablist" aria-label="Region">
            {[undefined, ...regions].map((r) => (
              <button
                key={r ?? 'all'}
                type="button"
                role="tab"
                aria-selected={region === r}
                onClick={() => setParams(r ? { region: r } : {})}
                className={`label-mono shrink-0 rounded-full border px-3 py-2 ${region === r ? 'border-ink bg-ink text-ivory' : 'border-line hover:bg-cream'}`}
              >
                {r ?? 'All'}
              </button>
            ))}
          </div>
          <label className="label-mono flex shrink-0 items-center gap-2 text-muted">
            <input type="checkbox" checked={territories} onChange={(e) => setTerritories(e.target.checked)} className="accent-terra" />
            Territories
          </label>
        </div>

        {groups.length === 0 && <p className="mt-16 text-ink-soft">No countries match “{q}”.</p>}
        {groups.map(([letter, cs]) => (
          <section key={letter} className="mt-14 grid gap-6 md:grid-cols-[8rem_1fr]">
            <h2 className="font-serif text-7xl leading-none text-terra md:sticky md:top-44 md:self-start">{letter}</h2>
            <ul className="divide-y divide-line border-t border-line">
              {cs.map((c) => <CountryRow key={c.code} country={c} />)}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
