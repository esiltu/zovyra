import { useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { dishes } from '@/data/dishes'
import { getCountry } from '@/data/countries'

export const FILTER_KEYS = ['region', 'country', 'meal', 'ingredient', 'technique', 'diet'] as const
export type FilterKey = (typeof FILTER_KEYS)[number]

export function useDishFilters() {
  const [params, setParams] = useSearchParams()
  const get = (k: FilterKey) => params.get(k) ?? undefined
  const set = (k: FilterKey, v?: string) => {
    const next = new URLSearchParams(params)
    if (v) next.set(k, v)
    else next.delete(k)
    setParams(next, { replace: true, preventScrollReset: true })
  }
  const active = FILTER_KEYS.filter((k) => params.get(k))

  const results = useMemo(
    () =>
      dishes.filter((d) => {
        const c = getCountry(d.country)!
        const f = (k: FilterKey) => params.get(k)
        return (
          (!f('region') || c.region === f('region')) &&
          (!f('country') || d.country === f('country')) &&
          (!f('meal') || d.mealType === f('meal')) &&
          (!f('ingredient') || d.keyIngredients.includes(f('ingredient')!)) &&
          (!f('technique') || d.technique === f('technique')) &&
          (!f('diet') || d.dietary.includes(f('diet') as never))
        )
      }),
    [params],
  )
  return { get, set, active, results, clear: () => setParams({}, { replace: true, preventScrollReset: true }) }
}
