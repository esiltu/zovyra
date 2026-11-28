import { countries, countryPath, getCountry } from '@/data/countries'
import { dishes, dishPath, allIngredients } from '@/data/dishes'
import { editorials } from '@/data/curated'

export type ResultType = 'Country' | 'City' | 'Dish' | 'Ingredient' | 'Landmark' | 'Festival' | 'Tradition' | 'Music' | 'Experience'

export interface SearchEntry {
  type: ResultType
  title: string
  subtitle: string
  href: string
  terms: string
  cca2?: string
  wiki?: string
}

export const normalize = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

function build(): SearchEntry[] {
  const out: SearchEntry[] = []
  const push = (e: Omit<SearchEntry, 'terms'>, extra = '') => out.push({ ...e, terms: normalize(`${e.title} ${extra}`) })

  for (const c of countries) {
    push({ type: 'Country', title: c.name, subtitle: `${c.subregion || c.region}${c.capital[0] ? ` · ${c.capital[0]}` : ''}`, href: countryPath(c), cca2: c.cca2 }, `${c.officialName} ${c.nativeName ?? ''} ${c.altSpellings.join(' ')} ${c.code}`)
    for (const cap of c.capital) push({ type: 'City', title: cap, subtitle: `Capital of ${c.name}`, href: countryPath(c), cca2: c.cca2 })
  }
  for (const d of dishes) {
    const c = getCountry(d.country)!
    push({ type: 'Dish', title: d.name, subtitle: `${c.name} · ${d.mealType}`, href: dishPath(d), wiki: d.wiki, cca2: c.cca2 }, `${d.localName ?? ''} ${d.keyIngredients.join(' ')} ${d.technique}`)
  }
  for (const i of allIngredients) push({ type: 'Ingredient', title: i, subtitle: 'Ingredient · dishes in the atlas', href: `/food?ingredient=${encodeURIComponent(i)}` })

  for (const e of editorials) {
    const c = getCountry(e.code)!
    const href = countryPath(c)
    for (const p of e.places) {
      const type = p.kind === 'City' ? 'City' : 'Landmark'
      if (type === 'City' && c.capital.includes(p.name)) continue
      push({ type, title: p.name, subtitle: `${p.kind} · ${c.name}`, href: `${href}#places`, wiki: p.wiki, cca2: c.cca2 }, p.note)
    }
    for (const f of e.culture.celebrations) push({ type: 'Festival', title: f.name, subtitle: `Celebration · ${c.name}`, href: `${href}#culture`, cca2: c.cca2 }, f.note)
    for (const t of e.culture.traditions) push({ type: 'Tradition', title: t.name, subtitle: `Tradition · ${c.name}`, href: `${href}#culture`, cca2: c.cca2 }, t.note)
    for (const m of [...e.music.genres, ...e.music.instruments]) push({ type: 'Music', title: m.name, subtitle: `Music · ${c.name}`, href: `${href}#music`, cca2: c.cca2 }, m.note)
    for (const x of e.experiences) push({ type: x.kind === 'Festival' ? 'Festival' : 'Experience', title: x.name, subtitle: `${x.kind} · ${c.name}`, href: `${href}#experiences`, wiki: x.wiki, cca2: c.cca2 }, x.note)
    for (const s of e.food.streetFood) push({ type: 'Dish', title: s.name, subtitle: `Street food · ${c.name}`, href: `${href}#food`, wiki: s.wiki, cca2: c.cca2 }, s.note)
  }
  return out
}

let index: SearchEntry[] | null = null
export const getIndex = () => (index ??= build())

export function search(query: string, type?: ResultType, limit = 40): SearchEntry[] {
  const q = normalize(query.trim())
  if (!q) return []
  const scored: [number, SearchEntry][] = []
  for (const e of getIndex()) {
    if (type && e.type !== type) continue
    const t = normalize(e.title)
    let s = 0
    if (t === q) s = 100
    else if (t.startsWith(q)) s = 80
    else if (t.split(/[\s-]/).some((w) => w.startsWith(q))) s = 60
    else if (e.terms.includes(q)) s = 30
    if (!s) continue
    if (e.type === 'Country') s += 8
    if (e.type === 'Dish') s += 4
    scored.push([s, e])
  }
  return scored.sort((a, b) => b[0] - a[0] || a[1].title.localeCompare(b[1].title)).slice(0, limit).map(([, e]) => e)
}
