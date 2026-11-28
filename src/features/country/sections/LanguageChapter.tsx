import type { CountryEditorial } from '@/data/curated'
import { Reveal } from '@/components/ui/Reveal'
import { Chapter } from '../Chapter'

export function LanguageChapter({ e }: { e: CountryEditorial }) {
  const l = e.language
  return (
    <Chapter id="language" letter="I" eyebrow="Language" title={'Say it\nlike a local.'} intro={l.intro}>
      <ul className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
        {l.phrases.map((p, i) => (
          <Reveal key={p.phrase} delay={i * 0.07} className="bg-ivory">
            <li className="flex h-full flex-col justify-between gap-8 p-6">
              <p className="font-serif text-4xl leading-tight" lang="und">{p.phrase}</p>
              <div>
                {p.say && <p className="label-mono text-terra">/{p.say}/</p>}
                <p className="mt-1 text-sm text-ink-soft">{p.meaning}</p>
              </div>
            </li>
          </Reveal>
        ))}
      </ul>
      {l.expression && (
        <Reveal className="mt-20 border-l-2 border-terra pl-8 md:ml-[25%]">
          <p className="label-mono text-muted">An expression worth knowing</p>
          <p className="mt-4 font-serif text-5xl italic leading-tight md:text-6xl">{l.expression.phrase}</p>
          {l.expression.say && <p className="label-mono mt-3 text-terra">/{l.expression.say}/</p>}
          <p className="mt-4 max-w-lg text-ink-soft">{l.expression.meaning}</p>
        </Reveal>
      )}
    </Chapter>
  )
}
