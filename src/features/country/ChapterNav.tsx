import { useEffect, useState } from 'react'

export interface ChapterDef {
  id: string
  label: string
}
const ALL: ChapterDef[] = [
  { id: 'food', label: 'Food' },
  { id: 'culture', label: 'Culture' },
  { id: 'places', label: 'Places' },
  { id: 'experiences', label: 'Experiences' },
  { id: 'history', label: 'History' },
  { id: 'nature', label: 'Nature' },
  { id: 'music', label: 'Music' },
  { id: 'language', label: 'Language' },
  { id: 'travel', label: 'Travel' },
]

export const chaptersFor = (editorial: boolean) => (editorial ? ALL : ALL.filter((c) => c.id !== 'experiences'))

export function ChapterNav({ chapters }: { chapters: ChapterDef[] }) {
  const [active, setActive] = useState(chapters[0].id)
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    chapters.forEach((c) => {
      const el = document.getElementById(c.id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [chapters])

  return (
    <nav aria-label="Chapters" className="no-print sticky top-16 z-30 border-b border-line bg-ivory/90 backdrop-blur-md md:top-20">
      <ol className="container-ed flex gap-6 overflow-x-auto py-3.5 [scrollbar-width:none]">
        {chapters.map((c, i) => (
          <li key={c.id} className="shrink-0">
            <a href={`#${c.id}`} className={`label-mono flex gap-2 transition-colors ${active === c.id ? 'text-terra' : 'text-muted hover:text-ink'}`}>
              <span className="opacity-60">{String.fromCharCode(66 + i)}</span>
              {c.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
