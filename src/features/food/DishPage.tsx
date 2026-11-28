import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import { motion } from 'motion/react'
import { getDish, dishes } from '@/data/dishes'
import { countryPath, getCountry } from '@/data/countries'
import { NotFound } from '@/components/layout/NotFound'
import { WikiImage } from '@/components/ui/WikiImage'
import { KineticText } from '@/components/ui/KineticText'
import { Flag } from '@/components/ui/Flag'
import { SaveButton } from '@/components/ui/SaveButton'
import { formatMinutes } from '@/lib/format'
import { Recipe } from './Recipe'
import { DishCard } from './DishCard'

export function DishPage() {
  const { slug } = useParams()
  const d = getDish(slug)
  useEffect(() => {
    if (d) document.title = `${d.name} — ZOVYRA Food Atlas`
  }, [d])
  if (!d) return <NotFound />
  const c = getCountry(d.country)!
  const related = dishes.filter((x) => x.slug !== d.slug && (x.country === d.country || getCountry(x.country)?.subregion === c.subregion)).slice(0, 3)
  const meta: [string, string][] = [
    ['Origin', `${c.name} · ${d.region}`],
    ['Prep', formatMinutes(d.prep)],
    ['Cook', d.cook ? formatMinutes(d.cook) : 'No cooking'],
    ['Difficulty', d.difficulty],
    ['Method', d.technique],
    ['Dietary', d.dietary.join(', ') || '—'],
  ]

  return (
    <article key={d.slug}>
      <header className="relative flex min-h-[92svh] items-end overflow-hidden bg-ink text-ivory print:min-h-0 print:bg-white print:text-ink">
        <motion.div className="no-print absolute inset-0" initial={{ scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}>
          <WikiImage title={d.wiki} alt={d.name} className="size-full" eager />
        </motion.div>
        <div aria-hidden className="no-print absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
        <div className="container-ed relative pb-12 pt-32">
          <Link to={countryPath(c)} className="label-mono flex items-center gap-3 text-ivory/80 hover:text-terra-soft">
            <Flag cca2={c.cca2} title={c.name} /> {c.name} · {d.mealType}
          </Link>
          <KineticText as="h1" text={d.name} className="mt-4 max-w-5xl font-serif text-6xl leading-[0.9] md:text-[8rem]" />
          {d.localName && <p className="mt-3 font-serif text-2xl italic text-ivory/75">{d.localName}</p>}
          <p className="mt-6 max-w-xl text-lg text-ivory/85">{d.summary}</p>
          <div className="no-print mt-8 flex gap-3">
            <SaveButton kind="dish" id={d.slug} label="recipe" tone="dark" />
            <button type="button" onClick={() => window.print()} className="label-mono rounded-full border border-ivory/30 px-4 py-2.5 hover:bg-ivory/10">
              Print recipe
            </button>
          </div>
        </div>
      </header>

      <dl className="border-b border-line bg-cream">
        <div className="container-ed grid grid-cols-2 md:grid-cols-6">
          {meta.map(([k, v]) => (
            <div key={k} className="border-line py-5 pr-4 md:border-r md:pl-4 md:first:pl-0 md:last:border-r-0">
              <dt className="label-mono text-muted">{k}</dt>
              <dd className="mt-1 text-sm">{v}</dd>
            </div>
          ))}
        </div>
      </dl>

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-ed grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="label-mono text-terra">Cultural history</p>
            <p className="mt-5 font-serif text-3xl leading-snug md:text-4xl">{d.history}</p>
          </div>
          <div className="space-y-10 md:col-span-6 md:col-start-7">
            <div>
              <p className="label-mono text-muted">How it’s served</p>
              <p className="mt-3 leading-relaxed text-ink-soft">{d.serving}</p>
            </div>
            <div>
              <p className="label-mono text-muted">Variations</p>
              <ul className="mt-3 divide-y divide-line border-y border-line">
                {d.variations.map((v) => <li key={v} className="py-3 font-serif text-xl">{v}</li>)}
              </ul>
            </div>
            <div>
              <p className="label-mono text-muted">Key ingredients</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {d.keyIngredients.map((i) => (
                  <li key={i}>
                    <Link to={`/food?ingredient=${encodeURIComponent(i)}`} className="label-mono rounded-full border border-line px-3 py-1.5 hover:border-terra hover:text-terra">{i}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Recipe dish={d} />

      {related.length > 0 && (
        <section className="no-print bg-ivory py-24">
          <div className="container-ed">
            <p className="label-mono text-muted">More from {c.subregion}</p>
            <ul className="mt-8 grid gap-8 md:grid-cols-3">
              {related.map((r) => <li key={r.slug}><DishCard dish={r} /></li>)}
            </ul>
          </div>
        </section>
      )}
    </article>
  )
}
