import { Link } from 'react-router'
import { stories } from '@/data/stories'
import { countryPath, getCountry } from '@/data/countries'
import { KineticText } from '@/components/ui/KineticText'
import { WikiImage } from '@/components/ui/WikiImage'
import { Reveal } from '@/components/ui/Reveal'

export function StoriesPage() {
  return (
    <div className="bg-ivory pt-32 md:pt-40">
      <div className="container-ed">
        <p className="label-mono text-muted"><span className="text-terra">Stories</span> — essays from the ZOVYRA desk</p>
        <KineticText as="h1" text={'Small stories,\nbig worlds.'} className="mt-4 font-serif text-6xl leading-[0.9] md:text-[8rem]" />
        <nav aria-label="Stories" className="mt-12 flex flex-wrap gap-2">
          {stories.map((s) => (
            <a key={s.slug} href={`#${s.slug}`} className="label-mono rounded-full border border-line px-3 py-2 hover:bg-cream">{s.title}</a>
          ))}
        </nav>
      </div>
      {stories.map((s, i) => {
        const c = getCountry(s.country)!
        return (
          <article key={s.slug} id={s.slug} className={`scroll-mt-24 py-20 md:py-28 ${i % 2 ? 'bg-cream' : ''}`}>
            <div className="container-ed grid gap-12 md:grid-cols-12">
              <Reveal className={`md:col-span-5 ${i % 2 ? 'md:order-2 md:col-start-8' : ''}`}>
                <WikiImage title={s.wiki} alt={s.title} className="aspect-[4/5] md:sticky md:top-28" />
              </Reveal>
              <div className={`md:col-span-6 ${i % 2 ? '' : 'md:col-start-7'}`}>
                <p className="label-mono text-terra">{s.kicker} · {c.name} · {s.minutes} min read</p>
                <KineticText as="h2" inView text={s.title} className="mt-4 font-serif text-5xl leading-[0.95] md:text-6xl" />
                <p className="mt-6 font-serif text-2xl italic leading-snug text-ink-soft">{s.dek}</p>
                <div className="mt-10 space-y-6 text-[1.0625rem] leading-relaxed text-ink-soft">
                  {s.body.map((p, j) => (
                    <p key={j} className={j === 0 ? 'first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-ink' : ''}>{p}</p>
                  ))}
                </div>
                <Link to={countryPath(c)} className="label-mono mt-10 inline-flex border-b border-ink pb-1 hover:text-terra">Explore {c.name} →</Link>
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}
