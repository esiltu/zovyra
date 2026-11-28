import type { ReactNode } from 'react'
import { SectionHeading } from '@/components/ui/SectionHeading'

interface Props {
  id: string
  letter: string
  eyebrow: string
  title: string
  intro?: string
  tone?: 'ivory' | 'cream' | 'dark'
  children: ReactNode
}

export function Chapter({ id, letter, eyebrow, title, intro, tone = 'ivory', children }: Props) {
  const bg = tone === 'dark' ? 'bg-ink text-ivory' : tone === 'cream' ? 'bg-cream' : 'bg-ivory'
  return (
    <section id={id} className={`scroll-mt-32 py-20 md:py-32 ${bg}`}>
      <div className="container-ed">
        <SectionHeading index={letter} eyebrow={eyebrow} title={title} intro={intro} tone={tone === 'dark' ? 'dark' : 'light'} />
        <div className="mt-14 md:mt-20">{children}</div>
      </div>
    </section>
  )
}
