import type { CountryEditorial } from '@/data/curated'
import { WikiImage } from '@/components/ui/WikiImage'
import { Reveal } from '@/components/ui/Reveal'
import { Chapter } from '../Chapter'

export function ExperiencesChapter({ e }: { e: CountryEditorial }) {
  return (
    <Chapter id="experiences" letter="E" eyebrow="Experiences" title={'Things to\nlive, not see.'} tone="dark">
      <ul className="border-t border-ivory/15">
        {e.experiences.map((x, i) => (
          <Reveal key={x.name} delay={i * 0.06}>
            <li className="group grid gap-6 border-b border-ivory/15 py-8 md:grid-cols-[4rem_1fr_1fr_14rem] md:items-center">
              <span className="label-mono text-ivory/40">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <p className="label-mono text-terra-soft">{x.kind}{x.season ? ` · ${x.season}` : ''}</p>
                <p className="mt-1 font-serif text-4xl leading-none md:text-5xl">{x.name}</p>
              </div>
              <p className="text-sm leading-relaxed text-ivory/70">{x.note}</p>
              {x.wiki ? <WikiImage title={x.wiki} alt={x.name} className="aspect-[3/2] opacity-80 transition-opacity group-hover:opacity-100" /> : <span className="hidden md:block" />}
            </li>
          </Reveal>
        ))}
      </ul>
    </Chapter>
  )
}
