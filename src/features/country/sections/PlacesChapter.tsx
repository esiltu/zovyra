import type { CountryEditorial } from '@/data/curated'
import { WikiImage } from '@/components/ui/WikiImage'
import { Reveal } from '@/components/ui/Reveal'
import { Chapter } from '../Chapter'

/** Asymmetric editorial grid — large lead image, then alternating sizes. */
export function PlacesChapter({ e }: { e: CountryEditorial }) {
  const spans = ['md:col-span-7 md:row-span-2', 'md:col-span-5', 'md:col-span-5', 'md:col-span-4', 'md:col-span-4', 'md:col-span-4']
  return (
    <Chapter id="places" letter="D" eyebrow="Places" title={'Cities, ruins\n& hidden corners.'}>
      <ul className="grid gap-6 md:grid-cols-12">
        {e.places.map((p, i) => (
          <li key={p.name} className={spans[i] ?? 'md:col-span-4'}>
            <Reveal delay={(i % 3) * 0.08} className="group relative h-full">
              <WikiImage title={p.wiki} alt={p.name} className={`h-full ${i === 0 ? 'min-h-[24rem] md:min-h-[38rem]' : 'aspect-[4/3] md:aspect-auto md:min-h-[18rem]'}`} fallbackLabel={p.name} />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-ivory md:p-6">
                <p className="label-mono text-terra-soft">{p.kind}</p>
                <p className={`mt-1 font-serif leading-none ${i === 0 ? 'text-5xl md:text-6xl' : 'text-3xl'}`}>{p.name}</p>
                <p className="mt-2 max-w-sm text-sm text-ivory/80">{p.note}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Chapter>
  )
}
