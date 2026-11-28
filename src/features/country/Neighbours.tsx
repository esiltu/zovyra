import { Link } from 'react-router'
import { countryPath, getCountry, type Country } from '@/data/countries'
import { Flag } from '@/components/ui/Flag'

export function Neighbours({ country }: { country: Country }) {
  const list = country.borders.map((b) => getCountry(b)).filter((c): c is Country => !!c)
  const nearby = list.length ? list : []
  if (!nearby.length) return null
  return (
    <section className="no-print border-t border-line bg-ivory py-16">
      <div className="container-ed">
        <p className="label-mono text-muted">Continue across the border</p>
        <ul className="mt-6 flex flex-wrap gap-3">
          {nearby.map((n) => (
            <li key={n.code}>
              <Link to={countryPath(n)} className="flex items-center gap-3 rounded-full border border-line px-4 py-2.5 transition-colors hover:border-ink hover:bg-cream">
                <Flag cca2={n.cca2} title={n.name} />
                <span className="font-serif text-xl">{n.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
