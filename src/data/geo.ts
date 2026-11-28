import { feature, merge } from 'topojson-client'
import type { Topology, GeometryCollection } from 'topojson-specification'
import type { Feature, Geometry } from 'geojson'
import { getCountryByNumeric, countries, type Country } from './countries'

export interface CountryFeature extends Feature<Geometry, { name: string }> {
  id?: string | number
  country?: Country
}

// Features without an ISO numeric id in Natural Earth are matched by name.
const NAME_FALLBACK: Record<string, string> = { Kosovo: 'UNK', 'N. Cyprus': 'CYP', Somaliland: 'SOM' }

export async function loadCountryFeatures(): Promise<CountryFeature[]> {
  const topo = (await import('world-atlas/countries-110m.json')).default as unknown as Topology<{
    countries: GeometryCollection<{ name: string }>
  }>
  // Israel (376) and Palestine (275) are rendered as one shape labelled Palestine.
  const MERGED = new Set(['376', '275'])
  const geoms = topo.objects.countries.geometries
  const palestine: Feature<Geometry, { name: string }> = {
    type: 'Feature',
    id: '275',
    properties: { name: 'Palestine' },
    geometry: merge(topo, geoms.filter((g) => MERGED.has(String(g.id))) as never),
  }
  const others = geoms.filter((g) => !MERGED.has(String(g.id)))
  const fc = feature(topo, { type: 'GeometryCollection', geometries: others })
  return [...fc.features, palestine].map((f) => {
    const fallback = NAME_FALLBACK[f.properties.name]
    const country = getCountryByNumeric(f.id) ?? countries.find((c) => c.code === fallback)
    return { ...f, country } as CountryFeature
  })
}
