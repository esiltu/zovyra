import { useState } from 'react'
import type { Dish, Ingredient } from '@/data/dishTypes'
import { CookingTimer } from './CookingTimer'

const FRACTIONS: Record<number, string> = { 0.25: '¼', 0.5: '½', 0.75: '¾' }

function scale(i: Ingredient, factor: number) {
  if (i.qty === undefined) return ''
  const v = i.qty * factor
  const nice = v >= 10 ? Math.round(v) : Math.round(v * 4) / 4
  const whole = Math.floor(nice)
  const frac = FRACTIONS[nice - whole]
  const n = frac ? `${whole || ''}${frac}` : String(nice || '¼')
  return `${n}${i.unit ? ` ${i.unit}` : ''}`
}

export function Recipe({ dish: d }: { dish: Dish }) {
  const [servings, setServings] = useState(d.servings)
  const [checked, setChecked] = useState<Set<number>>(new Set())
  const [done, setDone] = useState<Set<number>>(new Set())
  const factor = servings / d.servings
  const toggle = (set: Set<number>, i: number) => {
    const n = new Set(set)
    if (n.has(i)) n.delete(i)
    else n.add(i)
    return n
  }

  return (
    <section id="recipe" className="bg-ink py-20 text-ivory md:py-28 print:bg-white print:text-ink">
      <div className="container-ed grid gap-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="label-mono text-terra-soft">The recipe</p>
          <h2 className="mt-3 font-serif text-5xl leading-none">Ingredients</h2>
          <div className="no-print mt-8 flex items-center gap-4">
            <span className="label-mono text-ivory/60">Servings</span>
            <div className="flex items-center border border-ivory/25">
              <button type="button" aria-label="Fewer servings" onClick={() => setServings((s) => Math.max(1, s - 1))} className="size-10 hover:bg-ivory/10">−</button>
              <output aria-live="polite" className="w-10 text-center font-serif text-2xl">{servings}</output>
              <button type="button" aria-label="More servings" onClick={() => setServings((s) => Math.min(24, s + 1))} className="size-10 hover:bg-ivory/10">+</button>
            </div>
          </div>
          <p className="label-mono mt-4 hidden print:block">Serves {servings}</p>
          <ul className="mt-8 divide-y divide-ivory/15 border-y border-ivory/15">
            {d.recipe.ingredients.map((ing, i) => (
              <li key={i}>
                <label className={`flex cursor-pointer items-baseline gap-4 py-3 transition-opacity ${checked.has(i) ? 'opacity-40' : ''}`}>
                  <input type="checkbox" checked={checked.has(i)} onChange={() => setChecked((s) => toggle(s, i))} className="no-print translate-y-0.5 accent-terra" />
                  <span className="label-mono w-20 shrink-0 text-terra-soft">{scale(ing, factor)}</span>
                  <span className={`text-sm ${checked.has(i) ? 'line-through' : ''}`}>{ing.item}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-7 md:col-start-6">
          <h2 className="font-serif text-5xl leading-none">Method</h2>
          <ol className="mt-10 space-y-2">
            {d.recipe.steps.map((s, i) => (
              <li key={i} className={`grid grid-cols-[3rem_1fr] gap-4 border-t border-ivory/15 pt-5 pb-4 transition-opacity ${done.has(i) ? 'opacity-45' : ''}`}>
                <button type="button" onClick={() => setDone((x) => toggle(x, i))} aria-pressed={done.has(i)} aria-label={`Mark step ${i + 1} as done`} className={`font-serif text-4xl leading-none ${done.has(i) ? 'text-olive-soft' : 'text-terra-soft'}`}>
                  {done.has(i) ? '✓' : String(i + 1).padStart(2, '0')}
                </button>
                <div>
                  <p className="leading-relaxed text-ivory/90 print:text-ink">{s.text}</p>
                  {s.timer && <CookingTimer minutes={s.timer} label={`Step ${i + 1}`} />}
                </div>
              </li>
            ))}
          </ol>
          <p className="label-mono mt-12 border-t border-ivory/15 pt-6 leading-relaxed text-ivory/45 print:text-ink">
            Reference home recipe by the ZOVYRA desk. Traditional preparations differ between regions and families; dietary labels describe this version only — always check your own ingredients for allergens.
          </p>
        </div>
      </div>
    </section>
  )
}
