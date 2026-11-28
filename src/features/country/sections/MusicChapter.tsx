import type { CountryEditorial } from '@/data/curated'
import { WikiImage } from '@/components/ui/WikiImage'
import { Reveal } from '@/components/ui/Reveal'
import { Chapter } from '../Chapter'
import { ItemRows, Sub } from './parts'

export function MusicChapter({ e }: { e: CountryEditorial }) {
  return (
    <Chapter id="music" letter="H" eyebrow="Music" title={'Sound\nof a place.'} intro={e.music.intro} tone="dark">
      <div className="grid gap-16 md:grid-cols-2">
        <div>
          <Sub dark>Genres & traditions</Sub>
          <ItemRows items={e.music.genres} dark />
        </div>
        <div>
          <Sub dark>Instruments</Sub>
          <ul className="grid grid-cols-2 gap-6 sm:grid-cols-3">
            {e.music.instruments.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.08}>
                <li>
                  <WikiImage title={m.wiki} alt={m.name} className="aspect-square" fallbackLabel={m.name} />
                  <p className="mt-3 font-serif text-2xl leading-none">{m.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-ivory/60">{m.note}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </Chapter>
  )
}
