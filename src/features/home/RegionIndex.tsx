import { Link } from 'react-router'
import { regions, sovereignCountries } from '@/data/countries'
import { Reveal } from '@/components/ui/Reveal'

const NOTES: Record<string, string> = {
  Africa: 'Fifty-four nations, from the Maghreb to the Cape.',
  Americas: 'Andes, Amazon, Caribbean and prairie.',
  Asia: 'Steppe, monsoon, desert and archipelago.',
  Europe: 'Old capitals, small borders, many languages.',
  Oceania: 'Ocean nations and island cultures.',
}

export function RegionIndex() {
  return (
    <section className="bg-ink py-24 text-ivory md:py-32">
      <div className="container-ed">
        <p className="label-mono text-ivory/50">
          <span className="text-terra-soft">04</span> — Browse by region
        </p>
        <ul className="mt-10 border-t border-ivory/15">
          {regions.map((r, i) => {
            const count = sovereignCountries.filter((c) => c.region === r).length
            return (
              <Reveal key={r} delay={i * 0.05}>
                <li className="border-b border-ivory/15">
                  <Link to={`/countries?region=${r}`} className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-6 md:grid-cols-[5rem_1fr_1fr_auto] md:py-8">
                    <span className="label-mono text-ivory/40">0{i + 1}</span>
                    <span className="font-serif text-5xl leading-none transition-[color,transform] duration-500 ease-editorial group-hover:translate-x-3 group-hover:text-terra-soft md:text-7xl">{r}</span>
                    <span className="hidden text-sm text-ivory/60 md:block">{NOTES[r]}</span>
                    <span className="label-mono text-ivory/60">{count} countries</span>
                  </Link>
                </li>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
