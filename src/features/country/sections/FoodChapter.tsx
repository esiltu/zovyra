import { Link } from 'react-router'
import type { CountryEditorial } from '@/data/curated'
import { getDish, dishPath } from '@/data/dishes'
import { WikiImage } from '@/components/ui/WikiImage'
import { Reveal } from '@/components/ui/Reveal'
import { formatMinutes } from '@/lib/format'
import { Chapter } from '../Chapter'
import { ImageCards, ItemRows, Sub, Tags } from './parts'

export function FoodChapter({ e, name }: { e: CountryEditorial; name: string }) {
  const f = e.food
  const dishes = f.dishes.map((s) => getDish(s)!).filter(Boolean)
  return (
    <Chapter id="food" letter="B" eyebrow="Food culture" title={`The taste\nof ${name}.`} intro={f.intro}>
      <Sub>Signature dishes — with recipes</Sub>
      <ul className="grid gap-8 md:grid-cols-3">
        {dishes.map((d, i) => (
          <Reveal key={d.slug} delay={i * 0.08}>
            <li>
              <Link to={dishPath(d)} className="group block">
                <WikiImage title={d.wiki} alt={d.name} className="aspect-[4/5] transition-transform duration-[1.2s] group-hover:scale-[1.02]" />
                <p className="label-mono mt-4 text-terra">{d.mealType} · {formatMinutes(d.prep + d.cook)}</p>
                <p className="mt-1 font-serif text-4xl leading-none group-hover:text-terra">{d.name}</p>
                {d.localName && <p className="mt-1 text-sm text-muted">{d.localName}</p>}
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{d.summary}</p>
              </Link>
            </li>
          </Reveal>
        ))}
      </ul>

      <div className="mt-24">
        <Sub>Street food</Sub>
        <ImageCards items={f.streetFood} aspect="aspect-[3/2]" />
      </div>

      <div className="mt-24 grid gap-16 md:grid-cols-2">
        <div>
          <Sub>Desserts</Sub>
          <ItemRows items={f.desserts} />
          <div className="mt-12">
            <Sub>Drinks</Sub>
            <ItemRows items={f.drinks} />
          </div>
        </div>
        <div>
          <Sub>Food traditions</Sub>
          <ItemRows items={f.traditions} />
          <div className="mt-12">
            <Sub>Regional cuisine</Sub>
            <ItemRows items={f.regional} />
          </div>
        </div>
      </div>

      <div className="mt-20 grid gap-12 bg-cream p-8 md:grid-cols-2 md:p-12">
        <div>
          <Sub>The pantry</Sub>
          <Tags items={f.ingredients} />
        </div>
        <div>
          <Sub>Techniques</Sub>
          <Tags items={f.techniques} />
        </div>
      </div>
    </Chapter>
  )
}
