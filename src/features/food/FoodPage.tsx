import { Link } from 'react-router'
import { dishes } from '@/data/dishes'
import { editorials } from '@/data/curated'
import { countryPath, getCountry } from '@/data/countries'
import { KineticText } from '@/components/ui/KineticText'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { WikiImage } from '@/components/ui/WikiImage'
import { DishCard } from './DishCard'
import { FoodFilters } from './FoodFilters'
import { useDishFilters } from './useDishFilters'

export function FoodPage() {
  const f = useDishFilters()
  const seasonal = dishes.filter((d) => d.season)
  const streetFood = editorials.flatMap((e) => e.food.streetFood.map((s) => ({ ...s, code: e.code }))).slice(0, 8)

  return (
    <div className="bg-ivory pt-32 md:pt-40">
      <div className="container-ed">
        <p className="label-mono text-muted"><span className="text-terra">The food atlas</span> — {dishes.length} recipes · {editorials.length} cuisines in depth</p>
        <KineticText as="h1" text={'A WORLD\nOF FLAVOUR.'} className="mt-4 font-serif text-[3.5rem] leading-[0.86] sm:text-8xl md:text-[10rem]" />
        <p className="mt-8 max-w-lg text-ink-soft">Explore by country, region, ingredient, technique, meal or diet. Every recipe is a reference home version — traditional preparations vary by region and by family.</p>

        <div className="mt-16"><FoodFilters get={f.get} set={f.set} clear={f.clear} count={f.results.length} activeCount={f.active.length} /></div>
        {f.results.length === 0 ? (
          <p className="py-20 text-center font-serif text-3xl text-ink-soft">No dishes match these filters — yet.</p>
        ) : (
          <ul className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {f.results.map((d, i) => (
              <li key={d.slug} className={i % 4 === 1 ? 'lg:mt-16' : i % 4 === 3 ? 'lg:mt-8' : ''}>
                <Reveal delay={(i % 4) * 0.06}><DishCard dish={d} tall={i % 3 === 0} /></Reveal>
              </li>
            ))}
          </ul>
        )}
      </div>

      <section className="mt-32 bg-cream py-24">
        <div className="container-ed">
          <SectionHeading index="01" eyebrow="Featured cuisines" title={'Kitchens\nof the world.'} />
          <ul className="mt-14 grid gap-px bg-line md:grid-cols-2">
            {editorials.map((e) => {
              const c = getCountry(e.code)!
              return (
                <li key={e.code} className="bg-cream">
                  <Link to={`${countryPath(c)}#food`} className="group grid grid-cols-[6rem_1fr] gap-6 p-6 transition-colors hover:bg-ivory md:grid-cols-[8rem_1fr]">
                    <WikiImage title={topDish(e.food.dishes[0])} alt="" className="aspect-square" />
                    <div>
                      <p className="label-mono text-muted">{c.subregion}</p>
                      <p className="font-serif text-4xl leading-none group-hover:text-terra">{c.demonym ?? c.name} cuisine</p>
                      <p className="mt-2 line-clamp-2 text-sm text-ink-soft">{e.food.intro}</p>
                    </div>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="py-24">
        <div className="container-ed">
          <SectionHeading index="02" eyebrow="Street food" title={'Eaten\nstanding up.'} intro="The dishes you find at a stall, a cart or a market counter." />
          <ul className="mt-14 flex snap-x gap-6 overflow-x-auto pb-4">
            {streetFood.map((s) => (
              <li key={s.name} className="w-64 shrink-0 snap-start">
                <WikiImage title={s.wiki} alt={s.name} className="aspect-[3/4]" fallbackLabel={s.name} />
                <p className="label-mono mt-3 text-muted">{getCountry(s.code)?.name}</p>
                <p className="font-serif text-2xl">{s.name}</p>
                <p className="mt-1 text-sm text-ink-soft">{s.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ink py-24 text-ivory">
        <div className="container-ed">
          <SectionHeading index="03" eyebrow="Seasonal" title={'Dishes\nwith a season.'} tone="dark" />
          <ul className="mt-14 grid gap-8 md:grid-cols-3">
            {seasonal.map((d) => (
              <li key={d.slug} className="border-t border-ivory/20 pt-5">
                <p className="label-mono text-terra-soft">{d.season}</p>
                <Link to={`/food/${d.slug}`} className="mt-2 block font-serif text-4xl hover:text-terra-soft">{d.name}</Link>
                <p className="mt-2 text-sm text-ivory/70">{d.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}

const topDish = (slug: string) => dishes.find((d) => d.slug === slug)?.wiki
