import { Link } from 'react-router'
import { dishes, dishPath } from '@/data/dishes'
import { getCountry } from '@/data/countries'
import { WikiImage } from '@/components/ui/WikiImage'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'

export function FoodTeaser() {
  const trending = dishes.filter((d) => d.trending)
  const [lead, ...rest] = trending
  return (
    <section className="bg-ivory py-24 md:py-36">
      <div className="container-ed">
        <SectionHeading index="03" eyebrow="The food atlas" title={'A world\nof flavour.'} intro="Traditional dishes, the stories behind them and recipes you can cook tonight — with timers, servings and a print-ready card." />
        <div className="mt-16 grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <Link to={dishPath(lead)} className="group block">
              <WikiImage title={lead.wiki} alt={lead.name} className="aspect-[4/3] md:aspect-[5/4]" />
              <p className="label-mono mt-5 text-terra">{getCountry(lead.country)?.name} · {lead.mealType}</p>
              <h3 className="mt-2 font-serif text-5xl leading-none group-hover:text-terra md:text-6xl">{lead.name}</h3>
              <p className="mt-3 max-w-lg text-ink-soft">{lead.summary}</p>
            </Link>
          </Reveal>
          <ol className="divide-y divide-line border-y border-line md:col-span-5">
            {rest.map((d, i) => (
              <Reveal key={d.slug} delay={i * 0.06} x={30} y={0}>
                <li>
                  <Link to={dishPath(d)} className="group grid grid-cols-[4.5rem_1fr_auto] items-center gap-5 py-5">
                    <WikiImage title={d.wiki} alt={d.name} className="aspect-square" />
                    <div>
                      <p className="label-mono text-muted">{getCountry(d.country)?.name}</p>
                      <p className="font-serif text-2xl leading-tight group-hover:text-terra">{d.name}</p>
                    </div>
                    <span className="label-mono text-muted transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
        <Link to="/food" className="label-mono mt-12 inline-flex rounded-full bg-ink px-6 py-4 text-ivory transition-colors hover:bg-terra">
          Open the food atlas
        </Link>
      </div>
    </section>
  )
}
