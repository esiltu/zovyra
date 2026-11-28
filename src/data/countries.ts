import raw from 'world-countries'
import { slugify } from '@/lib/format'

export type Region = 'Africa' | 'Americas' | 'Asia' | 'Europe' | 'Oceania' | 'Antarctic'

export interface Country {
  code: string // ISO 3166-1 alpha-3
  cca2: string
  ccn3: string
  slug: string
  name: string
  officialName: string
  nativeName?: string
  capital: string[]
  region: Region
  subregion: string
  languages: string[]
  currencies: { code: string; name: string; symbol?: string }[]
  latlng: [number, number]
  area: number
  landlocked: boolean
  borders: string[]
  demonym?: string
  sovereign: boolean
  altSpellings: string[]
}

type RawCountry = (typeof raw)[number]

function toCountry(c: RawCountry): Country {
  const native = c.name.native ? Object.values(c.name.native)[0]?.common : undefined
  return {
    code: c.cca3,
    cca2: c.cca2,
    ccn3: c.ccn3,
    slug: slugify(c.name.common),
    name: c.name.common,
    officialName: c.name.official,
    nativeName: native && native !== c.name.common ? native : undefined,
    capital: c.capital ?? [],
    region: c.region as Region,
    subregion: c.subregion ?? '',
    languages: Object.values(c.languages ?? {}),
    currencies: Object.entries(c.currencies ?? {}).map(([code, v]) => ({ code, name: v.name, symbol: v.symbol })),
    latlng: [c.latlng[0], c.latlng[1]],
    area: c.area,
    landlocked: c.landlocked,
    borders: c.cca3 === 'PSE' ? ['EGY', 'JOR', 'LBN', 'SYR'] : [...new Set((c.borders ?? []).map((b) => (b === 'ISR' ? 'PSE' : b)))],
    demonym: c.demonyms?.eng?.m,
    // UN members + the two UN observer states form the 195 sovereign states
    sovereign: c.unMember || c.cca3 === 'VAT' || c.cca3 === 'PSE',
    altSpellings: c.altSpellings ?? [],
  }
}

/** Editorial decision: the area is presented as Palestine; Israel is not listed separately. */
const EXCLUDED = new Set(['ISR'])

export const countries: Country[] = raw
  .filter((c) => !EXCLUDED.has(c.cca3))
  .map(toCountry)
  .map((c) => ({ ...c, borders: c.borders.filter((b) => !EXCLUDED.has(b)) }))
  .sort((a, b) => a.name.localeCompare(b.name))

const byCode = new Map(countries.map((c) => [c.code, c]))
const bySlug = new Map(countries.map((c) => [c.slug, c]))
const byNumeric = new Map(countries.map((c) => [c.ccn3, c]))

export const getCountry = (code?: string) => (code ? byCode.get(code.toUpperCase()) : undefined)
export const getCountryBySlug = (slug?: string) => (slug ? bySlug.get(slug) : undefined)
export const getCountryByNumeric = (n?: string | number) =>
  n === undefined ? undefined : byNumeric.get(String(n).padStart(3, '0'))

export const sovereignCountries = countries.filter((c) => c.sovereign)
export const regions: Region[] = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania']

export const countryPath = (c: Pick<Country, 'slug'>) => `/countries/${c.slug}`
