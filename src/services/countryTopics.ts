import type { Country } from '@/data/countries'

/** Countries whose English name takes a definite article in Wikipedia titles. */
const WITH_THE = new Set(['NLD', 'USA', 'GBR', 'PHL', 'BHS', 'GMB', 'MDV', 'CZE', 'CAF', 'DOM', 'COD', 'COG', 'MHL', 'SLB', 'COM', 'SYC', 'ARE', 'VAT', 'FSM'])

/** Wikipedia-friendly name (e.g. “DR Congo” → “Democratic Republic of the Congo”). */
const WIKI_NAME: Record<string, string> = {
  COD: 'Democratic Republic of the Congo',
  COG: 'Republic of the Congo',
  CZE: 'Czech Republic',
  CIV: 'Ivory Coast',
  MMR: 'Myanmar',
  PSE: 'Palestine',
  FSM: 'Federated States of Micronesia',
  TLS: 'East Timor',
  SWZ: 'Eswatini',
  MKD: 'North Macedonia',
  KOR: 'South Korea',
  PRK: 'North Korea',
  UNK: 'Kosovo',
  VAT: 'Vatican City',
}

export function wikiName(c: Country) {
  return WIKI_NAME[c.code] ?? c.name
}

function of(prefix: string, c: Country) {
  const n = wikiName(c)
  return WITH_THE.has(c.code) ? [`${prefix} the ${n}`, `${prefix} ${n}`] : [`${prefix} ${n}`, `${prefix} the ${n}`]
}

export type Topic = 'country' | 'cuisine' | 'culture' | 'history' | 'geography' | 'music' | 'architecture' | 'languages' | 'tourism' | 'capital'

export function topicCandidates(c: Country, topic: Topic): string[] {
  const n = wikiName(c)
  switch (topic) {
    case 'country':
      return [n, `${n} (country)`]
    case 'capital':
      return c.capital[0] ? [c.capital[0], `${c.capital[0]}, ${n}`] : []
    case 'cuisine':
      return [...(c.demonym ? [`${c.demonym} cuisine`] : []), ...of('Cuisine of', c)]
    case 'culture':
      return of('Culture of', c)
    case 'history':
      return of('History of', c)
    case 'geography':
      return [...of('Geography of', c), ...of('Protected areas of', c)]
    case 'music':
      return [...of('Music of', c), ...(c.demonym ? [`${c.demonym} music`] : [])]
    case 'architecture':
      return [...of('Architecture of', c), ...(c.demonym ? [`${c.demonym} architecture`] : [])]
    case 'languages':
      return [...of('Languages of', c), ...(c.languages[0] ? [`${c.languages[0]} language`] : [])]
    case 'tourism':
      return of('Tourism in', c)
  }
}
