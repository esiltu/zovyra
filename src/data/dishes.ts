import type { Dish } from './dishTypes'
import { dishesA } from './dishes-a'
import { dishesB } from './dishes-b'

export const dishes: Dish[] = [...dishesA, ...dishesB]

const bySlug = new Map(dishes.map((d) => [d.slug, d]))
export const getDish = (slug?: string) => (slug ? bySlug.get(slug) : undefined)
export const dishesForCountry = (code: string) => dishes.filter((d) => d.country === code)
export const dishPath = (d: Pick<Dish, 'slug'>) => `/food/${d.slug}`

export const allIngredients = [...new Set(dishes.flatMap((d) => d.keyIngredients))].sort()
export const allTechniques = [...new Set(dishes.map((d) => d.technique))].sort()
