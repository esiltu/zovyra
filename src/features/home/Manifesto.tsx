import { countries, sovereignCountries } from '@/data/countries'
import { dishes } from '@/data/dishes'
import { editorials } from '@/data/curated'
import { KineticText } from '@/components/ui/KineticText'
import { Reveal } from '@/components/ui/Reveal'

export function Manifesto() {
  const stats = [
    [String(sovereignCountries.length), 'Sovereign countries'],
    [String(countries.length), 'Countries & territories'],
    [String(dishes.length), 'Recipes in the atlas'],
    [String(editorials.length), 'Editorial deep dives'],
  ]
  return (
    <section className="grain bg-ivory py-24 md:py-36">
      <div className="container-ed grid gap-16 md:grid-cols-12">
        <p className="label-mono text-muted md:col-span-3">
          <span className="text-terra">01</span> — The idea
        </p>
        <div className="md:col-span-9">
          <KineticText
            as="p"
            inView
            stagger={0.025}
            text="A border is a line on a map. Beyond it lies a kitchen, a melody, a festival, a way of greeting strangers. ZOVYRA is an atlas of those things."
            className="font-serif text-4xl leading-[1.08] md:text-6xl"
          />
          <dl className="mt-16 grid grid-cols-2 gap-px bg-line md:grid-cols-4">
            {stats.map(([n, l], i) => (
              <Reveal key={l} delay={i * 0.08} className="flex flex-col-reverse bg-ivory py-6 pr-4">
                <dt className="label-mono order-2 text-muted">{l}</dt>
                <dd className="font-serif text-6xl leading-none">{n}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
