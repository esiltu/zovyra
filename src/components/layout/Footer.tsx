import { Link } from 'react-router'
import { Logo } from './Logo'
import { regions } from '@/data/countries'

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="mt-auto bg-ink text-ivory">
      <div className="container-ed grid gap-12 py-20 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-6 max-w-sm font-serif text-3xl leading-tight text-ivory/90">
            Every country has a story. Every dish has a history.
          </p>
          <p className="label-mono mt-6 text-ivory/50">Explore beyond borders</p>
        </div>
        <FooterCol title="Discover" links={[['/countries', 'All countries'], ['/food', 'Food atlas'], ['/culture', 'Culture'], ['/experiences', 'Experiences'], ['/stories', 'Stories']]} />
        <FooterCol title="Regions" links={regions.map((r) => [`/countries?region=${r}`, r])} />
        <div className="md:col-span-3">
          <p className="label-mono text-ivory/50">Sources</p>
          <p className="mt-4 text-sm leading-relaxed text-ivory/70">
            Country facts from the open <span className="text-ivory">world-countries</span> dataset and World Bank. Encyclopedic
            summaries and imagery via Wikipedia &amp; Wikimedia Commons (CC BY-SA). Editorial features are written by the ZOVYRA desk.
          </p>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="container-ed label-mono flex flex-col justify-between gap-2 py-6 text-ivory/40 md:flex-row">
          <span>© {YEAR} ZOVYRA</span>
          <span>52.37°N 4.90°E — made with curiosity</span>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, links }: { title: string; links: string[][] }) {
  return (
    <div className="md:col-span-2">
      <p className="label-mono text-ivory/50">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map(([to, label]) => (
          <li key={to}>
            <Link to={to} className="text-sm text-ivory/80 transition-colors hover:text-terra-soft">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
