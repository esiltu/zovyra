import { Link } from 'react-router'
import { countryPath, type Country } from '@/data/countries'
import { getEditorial } from '@/data/curated'
import { Flag } from '@/components/ui/Flag'

export function CountryRow({ country: c }: { country: Country }) {
  const edition = !!getEditorial(c.code)
  return (
    <li>
      <Link to={countryPath(c)} className="group grid grid-cols-[2rem_1fr_auto] items-center gap-4 py-4 md:grid-cols-[2.5rem_1.4fr_1fr_1fr_auto]">
        <Flag cca2={c.cca2} title={c.name} className="h-4 w-6" />
        <span className="font-serif text-2xl leading-tight transition-[color,transform] duration-500 ease-editorial group-hover:translate-x-2 group-hover:text-terra md:text-3xl">{c.name}</span>
        <span className="hidden text-sm text-ink-soft md:block">{c.capital[0] ?? '—'}</span>
        <span className="label-mono hidden text-muted md:block">{c.subregion}</span>
        <span className="label-mono flex items-center gap-3 text-muted">
          {edition && <span className="rounded-full bg-terra px-2 py-0.5 text-ivory">Edition</span>}
          {c.code}
        </span>
      </Link>
    </li>
  )
}
