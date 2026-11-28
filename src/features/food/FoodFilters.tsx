import { allIngredients, allTechniques, dishes } from '@/data/dishes'
import { getCountry, regions } from '@/data/countries'
import type { FilterKey } from './useDishFilters'

interface Props {
  get: (k: FilterKey) => string | undefined
  set: (k: FilterKey, v?: string) => void
  clear: () => void
  count: number
  activeCount: number
}

const countryOptions = [...new Set(dishes.map((d) => d.country))].map((c) => [c, getCountry(c)!.name]).sort((a, b) => a[1].localeCompare(b[1]))
const OPTIONS: { key: FilterKey; label: string; options: string[][] }[] = [
  { key: 'region', label: 'Region', options: regions.map((r) => [r, r]) },
  { key: 'country', label: 'Country', options: countryOptions },
  { key: 'meal', label: 'Meal type', options: ['Breakfast', 'Main', 'Soup', 'Street food', 'Side', 'Snack', 'Dessert', 'Drink'].map((m) => [m, m]) },
  { key: 'ingredient', label: 'Ingredient', options: allIngredients.map((i) => [i, i]) },
  { key: 'technique', label: 'Technique', options: allTechniques.map((t) => [t, t]) },
  { key: 'diet', label: 'Dietary', options: ['Vegetarian', 'Vegan', 'Pescatarian', 'Gluten-free'].map((d) => [d, d]) },
]

export function FoodFilters({ get, set, clear, count, activeCount }: Props) {
  return (
    <div className="border-y border-line py-5">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-6">
        {OPTIONS.map((o) => (
          <label key={o.key} className="flex flex-col gap-1.5">
            <span className="label-mono text-muted">{o.label}</span>
            <select
              value={get(o.key) ?? ''}
              onChange={(e) => set(o.key, e.target.value || undefined)}
              className={`appearance-none border-b bg-transparent py-1.5 font-serif text-xl outline-none ${get(o.key) ? 'border-terra text-terra' : 'border-line'}`}
            >
              <option value="">All</option>
              {o.options.map(([v, l]) => (
                <option key={v} value={v}>
                  {l}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <div className="label-mono mt-4 flex items-center justify-between text-muted">
        <span>{count} {count === 1 ? 'dish' : 'dishes'}</span>
        {activeCount > 0 && (
          <button type="button" onClick={clear} className="text-terra hover:underline">
            Clear filters ({activeCount})
          </button>
        )}
      </div>
    </div>
  )
}
