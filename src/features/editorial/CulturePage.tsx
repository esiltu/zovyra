import { useState } from 'react'
import { Link } from 'react-router'
import { editorials } from '@/data/curated'
import { countryPath, getCountry } from '@/data/countries'
import { KineticText } from '@/components/ui/KineticText'
import { WikiImage } from '@/components/ui/WikiImage'
import { Reveal } from '@/components/ui/Reveal'

const THEMES = ['Traditions', 'Celebrations', 'Art', 'Architecture', 'Music'] as const
type Theme = (typeof THEMES)[number]

function itemsFor(theme: Theme) {
  return editorials.flatMap((e) => {
    const c = getCountry(e.code)!
    const src = { Traditions: e.culture.traditions, Celebrations: e.culture.celebrations, Art: e.culture.arts, Architecture: e.culture.architecture, Music: [...e.music.genres, ...e.music.instruments] }[theme]
    return src.map((it) => ({ ...it, country: c }))
  })
}

export function CulturePage() {
  const [theme, setTheme] = useState<Theme>('Traditions')
  const items = itemsFor(theme)
  return (
    <div className="bg-ivory pb-28 pt-32 md:pt-40">
      <div className="container-ed">
        <p className="label-mono text-muted"><span className="text-terra">Culture</span> — customs, craft and celebration</p>
        <KineticText as="h1" text={'How the\nworld lives.'} className="mt-4 font-serif text-6xl leading-[0.9] md:text-[8rem]" />
        <p className="mt-6 max-w-lg text-ink-soft">Traditions and beliefs are presented descriptively and neutrally. Each entry links back to its country for context.</p>
        <div role="tablist" aria-label="Theme" className="mt-12 flex gap-6 overflow-x-auto border-b border-line">
          {THEMES.map((t) => (
            <button key={t} role="tab" type="button" aria-selected={theme === t} onClick={() => setTheme(t)} className={`-mb-px shrink-0 border-b-2 pb-3 font-serif text-3xl transition-colors ${theme === t ? 'border-terra text-ink' : 'border-transparent text-muted hover:text-ink'}`}>
              {t}
            </button>
          ))}
        </div>
        <ul key={theme} className="mt-14 columns-1 gap-8 sm:columns-2 lg:columns-3">
          {items.map((it, i) => (
            <li key={`${it.country.code}-${it.name}`} className="mb-12 break-inside-avoid">
              <Reveal delay={(i % 3) * 0.06}>
                {it.wiki && <WikiImage title={it.wiki} alt={it.name} className={i % 3 === 0 ? 'aspect-[3/4]' : 'aspect-[4/3]'} />}
                <Link to={`${countryPath(it.country)}#culture`} className="label-mono mt-4 block text-terra hover:underline">{it.country.name}</Link>
                <p className="mt-1 font-serif text-3xl leading-none">{it.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{it.note}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
