import type { Item } from '@/data/curated/types'
import { WikiImage } from '@/components/ui/WikiImage'
import { Reveal } from '@/components/ui/Reveal'

export function Sub({ children, dark }: { children: string; dark?: boolean }) {
  return <h3 className={`label-mono mb-5 border-b pb-3 ${dark ? 'border-ivory/15 text-ivory/60' : 'border-line text-muted'}`}>{children}</h3>
}

export function ItemRows({ items, dark }: { items: Item[]; dark?: boolean }) {
  return (
    <ul className={`divide-y ${dark ? 'divide-ivory/15' : 'divide-line'}`}>
      {items.map((it, i) => (
        <Reveal key={it.name} delay={i * 0.05} y={14}>
          <li className="grid grid-cols-[1fr_2fr] gap-6 py-4">
            <p className="font-serif text-2xl leading-tight">{it.name}</p>
            <p className={`text-sm leading-relaxed ${dark ? 'text-ivory/70' : 'text-ink-soft'}`}>{it.note}</p>
          </li>
        </Reveal>
      ))}
    </ul>
  )
}

export function ImageCards({ items, aspect = 'aspect-[4/5]' }: { items: Item[]; aspect?: string }) {
  return (
    <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((it, i) => (
        <Reveal key={it.name} delay={i * 0.07}>
          <li>
            <WikiImage title={it.wiki} alt={it.name} className={aspect} fallbackLabel={it.name} />
            <p className="mt-4 font-serif text-3xl leading-none">{it.name}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{it.note}</p>
          </li>
        </Reveal>
      ))}
    </ul>
  )
}

export function Tags({ items, dark }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t} className={`label-mono rounded-full border px-3 py-1.5 ${dark ? 'border-ivory/25' : 'border-line'}`}>
          {t}
        </li>
      ))}
    </ul>
  )
}
