import { Link } from 'react-router'
import { editorials } from '@/data/curated'
import { countryPath, getCountry } from '@/data/countries'
import { WikiImage } from '@/components/ui/WikiImage'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { Flag } from '@/components/ui/Flag'

export function TrendingCountries() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="container-ed">
        <SectionHeading index="02" eyebrow="Editions" title={'Countries,\nin depth.'} intro="Long-form portraits written by our desk — food, customs, music, language and the places worth the journey." />
      </div>
      <ul className="mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-6 md:gap-8 md:px-10 [scrollbar-width:thin]">
        {editorials.map((e, i) => {
          const c = getCountry(e.code)!
          return (
            <li key={e.code} className="w-[78vw] shrink-0 snap-start sm:w-[22rem] md:w-[26rem]">
              <Reveal x={60} y={0} delay={i * 0.06}>
                <Link to={countryPath(c)} className="group block">
                  <div className="relative overflow-hidden">
                    <WikiImage title={e.heroWiki} alt={`${c.name} — ${e.heroWiki}`} className="aspect-[4/5] transition-transform duration-[1.4s] ease-editorial group-hover:scale-[1.04]" />
                    <span className="label-mono absolute left-4 top-4 bg-ivory px-2 py-1 text-ink">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <div className="mt-5 flex items-center gap-3">
                    <Flag cca2={c.cca2} title={c.name} />
                    <span className="label-mono text-muted">{c.subregion}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-4xl leading-none transition-colors group-hover:text-terra">{c.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{e.tagline}</p>
                </Link>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
