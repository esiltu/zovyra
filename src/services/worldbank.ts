import { z } from 'zod'
import { useQuery } from '@tanstack/react-query'
import { getJson } from '@/lib/api-client'

const schema = z.array(z.unknown())
const rowSchema = z.object({ value: z.number().nullable(), date: z.string() })

// World Bank uses its own code for a handful of economies.
const WB_CODE: Record<string, string> = { UNK: 'XKX' }

export async function fetchPopulation(iso3: string, signal?: AbortSignal) {
  const code = WB_CODE[iso3] ?? iso3
  const url = `https://api.worldbank.org/v2/country/${code}/indicator/SP.POP.TOTL?format=json&mrv=1`
  const data = await getJson(url, schema, signal)
  const rows = z.array(rowSchema).safeParse(data[1])
  const row = rows.success ? rows.data.find((r) => r.value !== null) : undefined
  return row ? { value: row.value as number, year: row.date } : null
}

export function usePopulation(iso3: string | undefined) {
  return useQuery({
    queryKey: ['population', iso3],
    queryFn: ({ signal }) => fetchPopulation(iso3!, signal),
    enabled: !!iso3,
    staleTime: Infinity,
    retry: 1,
  })
}
