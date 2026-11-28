import type { CountryEditorial } from '@/data/curated'
import { Chapter } from '../Chapter'
import { Sub } from './parts'

export function TravelChapter({ e }: { e: CountryEditorial }) {
  const t = e.travel
  const blocks: [string, string][] = [
    ['Best seasons', t.seasons],
    ['Climate', t.climate],
    ['Getting around', t.transport],
  ]
  return (
    <Chapter id="travel" letter="J" eyebrow="Travel" title={'Before\nyou go.'} tone="cream">
      <div className="grid gap-10 md:grid-cols-3">
        {blocks.map(([k, v]) => (
          <div key={k}>
            <Sub>{k}</Sub>
            <p className="leading-relaxed text-ink-soft">{v}</p>
          </div>
        ))}
      </div>
      <div className="mt-16 grid gap-10 md:grid-cols-2">
        <List title="Practical tips" items={t.tips} />
        <List title="Travel responsibly" items={t.responsible} accent />
      </div>
    </Chapter>
  )
}

function List({ title, items, accent }: { title: string; items: string[]; accent?: boolean }) {
  return (
    <div className={accent ? 'bg-olive p-8 text-ivory' : 'bg-ivory p-8'}>
      <p className={`label-mono ${accent ? 'text-ivory/70' : 'text-muted'}`}>{title}</p>
      <ul className="mt-5 space-y-3">
        {items.map((i) => (
          <li key={i} className="flex gap-3 font-serif text-2xl leading-snug">
            <span className={accent ? 'text-olive-soft' : 'text-terra'}>—</span>
            {i}
          </li>
        ))}
      </ul>
    </div>
  )
}
