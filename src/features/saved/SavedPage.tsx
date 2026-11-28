import { Link } from 'react-router'
import { useSaved } from './SavedProvider'
import { getCountry, countryPath } from '@/data/countries'
import { getDish } from '@/data/dishes'
import { KineticText } from '@/components/ui/KineticText'
import { Flag } from '@/components/ui/Flag'
import { DishCard } from '@/features/food/DishCard'

export function SavedPage() {
  const { items, toggle } = useSaved()
  const countries = items.filter((i) => i.kind === 'country').map((i) => getCountry(i.id)).filter((c) => !!c)
  const dishes = items.filter((i) => i.kind === 'dish').map((i) => getDish(i.id)).filter((d) => !!d)

  return (
    <div className="min-h-[80dvh] bg-ivory pb-28 pt-32 md:pt-40">
      <div className="container-ed">
        <p className="label-mono text-muted"><span className="text-terra">Saved</span> — stored on this device</p>
        <KineticText as="h1" text={'Your\natlas.'} className="mt-4 font-serif text-7xl leading-[0.9] md:text-[9rem]" />
        {items.length === 0 && (
          <div className="mt-16 max-w-md">
            <p className="text-ink-soft">Nothing saved yet. Use the save button on any country or recipe to build your own atlas.</p>
            <Link to="/" className="label-mono mt-8 inline-flex rounded-full bg-ink px-6 py-4 text-ivory hover:bg-terra">Spin the globe</Link>
          </div>
        )}
        {countries.length > 0 && (
          <section className="mt-16">
            <h2 className="label-mono border-b border-line pb-3 text-muted">Places · {countries.length}</h2>
            <ul className="divide-y divide-line">
              {countries.map((c) => (
                <li key={c.code} className="flex items-center justify-between py-4">
                  <Link to={countryPath(c)} className="flex items-center gap-4 font-serif text-3xl hover:text-terra">
                    <Flag cca2={c.cca2} title={c.name} /> {c.name}
                  </Link>
                  <button type="button" onClick={() => toggle('country', c.code)} className="label-mono text-muted hover:text-terra">Remove</button>
                </li>
              ))}
            </ul>
          </section>
        )}
        {dishes.length > 0 && (
          <section className="mt-16">
            <h2 className="label-mono border-b border-line pb-3 text-muted">Recipes · {dishes.length}</h2>
            <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {dishes.map((d) => (
                <li key={d.slug}>
                  <DishCard dish={d} />
                  <button type="button" onClick={() => toggle('dish', d.slug)} className="label-mono mt-3 text-muted hover:text-terra">Remove</button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  )
}
