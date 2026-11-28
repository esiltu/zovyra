import { z } from 'zod'
import { useQuery } from '@tanstack/react-query'
import { getJson } from '@/lib/api-client'

const ENDPOINT = 'https://en.wikipedia.org/w/api.php'

const pageSchema = z.object({
  title: z.string(),
  missing: z.boolean().optional(),
  invalid: z.boolean().optional(),
  extract: z.string().optional(),
  fullurl: z.string().optional(),
  thumbnail: z.object({ source: z.string(), width: z.number(), height: z.number() }).optional(),
  pageprops: z.record(z.string(), z.unknown()).optional(),
})
const responseSchema = z.object({
  query: z
    .object({
      normalized: z.array(z.object({ from: z.string(), to: z.string() })).optional(),
      redirects: z.array(z.object({ from: z.string(), to: z.string() })).optional(),
      pages: z.array(pageSchema).optional(),
    })
    .optional(),
})

export interface WikiEntry {
  title: string
  extract: string
  url: string
  image?: { src: string; width: number; height: number }
}

/**
 * Fetches the first title in `candidates` that exists as a real (non-disambiguation)
 * Wikipedia article. All candidates resolve in a single request.
 */
export async function fetchFirstWikiEntry(candidates: string[], signal?: AbortSignal): Promise<WikiEntry | null> {
  const titles = [...new Set(candidates)].slice(0, 20)
  if (!titles.length) return null
  const params = new URLSearchParams({
    action: 'query',
    format: 'json',
    formatversion: '2',
    origin: '*',
    redirects: '1',
    prop: 'extracts|pageimages|info|pageprops',
    ppprop: 'disambiguation',
    exintro: '1',
    explaintext: '1',
    exlimit: '20',
    piprop: 'thumbnail',
    pithumbsize: '1600',
    pilimit: '20',
    inprop: 'url',
    titles: titles.join('|'),
  })
  const data = await getJson(`${ENDPOINT}?${params}`, responseSchema, signal)
  const q = data.query
  if (!q?.pages) return null
  const resolve = (t: string) => {
    const n = q.normalized?.find((x) => x.from === t)?.to ?? t
    return q.redirects?.find((x) => x.from === n)?.to ?? n
  }
  for (const t of titles) {
    const page = q.pages.find((p) => p.title === resolve(t))
    if (!page || page.missing || page.invalid || page.pageprops?.disambiguation !== undefined) continue
    if (!page.extract?.trim()) continue
    return {
      title: page.title,
      extract: page.extract.trim(),
      url: page.fullurl ?? `https://en.wikipedia.org/wiki/${encodeURIComponent(page.title)}`,
      image: page.thumbnail ? { src: page.thumbnail.source, width: page.thumbnail.width, height: page.thumbnail.height } : undefined,
    }
  }
  return null
}

export function useWiki(candidates: string[] | string | undefined, enabled = true) {
  const list = candidates === undefined ? [] : Array.isArray(candidates) ? candidates : [candidates]
  return useQuery({
    queryKey: ['wiki', ...list],
    queryFn: ({ signal }) => fetchFirstWikiEntry(list, signal),
    enabled: enabled && list.length > 0,
    staleTime: Infinity,
    gcTime: 1000 * 60 * 60,
    retry: 1,
  })
}

/** Trim an extract to a set number of sentences for compact layouts. */
export function firstSentences(text: string, count: number) {
  const parts = text.match(/[^.!?]+[.!?]+(\s|$)/g)
  return parts ? parts.slice(0, count).join('').trim() : text
}
