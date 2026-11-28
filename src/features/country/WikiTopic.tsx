import { firstSentences, useWiki } from '@/services/wiki'
import { WikiImage } from '@/components/ui/WikiImage'
import { Reveal } from '@/components/ui/Reveal'

interface Props {
  candidates: string[]
  sentences?: number
  reverse?: boolean
  dark?: boolean
  emptyText: string
}

/** One encyclopedic block: lead image + summary + attribution, with loading/empty/error states. */
export function WikiTopic({ candidates, sentences = 5, reverse, dark, emptyText }: Props) {
  const { data, isLoading, isError } = useWiki(candidates)
  const muted = dark ? 'text-ivory/70' : 'text-ink-soft'

  if (isLoading)
    return (
      <div className="grid gap-10 md:grid-cols-2" aria-busy="true">
        <div className={`aspect-[4/3] animate-pulse ${dark ? 'bg-ivory/10' : 'bg-cream'}`} />
        <div className="space-y-3">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className={`h-4 animate-pulse ${dark ? 'bg-ivory/10' : 'bg-sand'}`} style={{ width: `${90 - i * 9}%` }} />
          ))}
        </div>
      </div>
    )
  if (isError || !data)
    return <p className={`max-w-xl border-l-2 border-terra pl-6 ${muted}`}>{isError ? 'This chapter could not be loaded right now. Check your connection and try again.' : emptyText}</p>

  return (
    <Reveal className="grid gap-10 md:grid-cols-12 md:items-start">
      {data.image && <WikiImage title={candidates} alt={data.title} className={`aspect-[4/3] md:col-span-6 ${reverse ? 'md:order-2' : ''}`} />}
      <div className={data.image ? 'md:col-span-5 md:col-start-auto' : 'md:col-span-8'}>
        <p className="label-mono text-terra">{data.title}</p>
        <p className={`mt-4 text-[1.0625rem] leading-relaxed ${muted}`}>{firstSentences(data.extract, sentences)}</p>
        <a href={data.url} target="_blank" rel="noreferrer" className={`label-mono mt-6 inline-flex gap-2 border-b pb-1 ${dark ? 'border-ivory/40' : 'border-ink/40'} hover:text-terra`}>
          Continue on Wikipedia ↗
        </a>
        <p className={`label-mono mt-6 text-[0.6rem] ${dark ? 'text-ivory/35' : 'text-muted/70'}`}>Summary & image: Wikipedia / Wikimedia Commons, CC BY-SA</p>
      </div>
    </Reveal>
  )
}
