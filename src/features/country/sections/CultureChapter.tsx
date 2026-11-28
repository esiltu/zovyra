import type { CountryEditorial } from '@/data/curated'
import { Reveal } from '@/components/ui/Reveal'
import { Chapter } from '../Chapter'
import { ImageCards, ItemRows, Sub } from './parts'

export function CultureChapter({ e }: { e: CountryEditorial }) {
  const c = e.culture
  return (
    <Chapter id="culture" letter="C" eyebrow="Culture" title={'Customs,\ncraft & ritual.'} intro={c.intro} tone="cream">
      <ImageCards items={c.traditions} aspect="aspect-[4/3]" />

      <div className="mt-24 grid gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Sub>Etiquette</Sub>
          <ol className="space-y-5">
            {c.etiquette.map((t, i) => (
              <Reveal key={t} delay={i * 0.06} y={12}>
                <li className="grid grid-cols-[2.5rem_1fr] gap-2">
                  <span className="label-mono pt-1 text-terra">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-serif text-2xl leading-snug">{t}</span>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <Sub>Celebrations</Sub>
          <ItemRows items={c.celebrations} />
        </div>
      </div>

      <div className="mt-24 grid gap-16 md:grid-cols-3">
        <div>
          <Sub>Art</Sub>
          <ItemRows items={c.arts} />
        </div>
        <div>
          <Sub>Architecture</Sub>
          <ItemRows items={c.architecture} />
        </div>
        <div>
          <Sub>Clothing</Sub>
          <ItemRows items={c.clothing} />
        </div>
      </div>

      <div className="mt-24 grid gap-12 border-t border-line pt-12 md:grid-cols-2">
        <div>
          <Sub>Religion & heritage</Sub>
          <p className="text-[0.9375rem] leading-relaxed text-ink-soft">{c.heritage}</p>
        </div>
        <div>
          <Sub>Daily life</Sub>
          <p className="font-serif text-3xl leading-snug">{c.dailyLife}</p>
        </div>
      </div>
    </Chapter>
  )
}
