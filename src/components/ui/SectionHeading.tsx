import { KineticText } from './KineticText'

interface Props {
  index?: string
  eyebrow: string
  title: string
  intro?: string
  tone?: 'light' | 'dark'
}

export function SectionHeading({ index, eyebrow, title, intro, tone = 'light' }: Props) {
  const muted = tone === 'dark' ? 'text-ivory/60' : 'text-muted'
  return (
    <div className="grid gap-6 md:grid-cols-12 md:items-end">
      <div className="md:col-span-7">
        <p className={`label-mono flex items-center gap-3 ${muted}`}>
          {index && <span className="text-terra">{index}</span>}
          <span className="h-px w-8 bg-current opacity-40" />
          {eyebrow}
        </p>
        <KineticText as="h2" inView text={title} className="mt-5 font-serif text-5xl leading-[0.95] md:text-7xl" />
      </div>
      {intro && <p className={`max-w-md text-[0.9375rem] leading-relaxed md:col-span-5 md:justify-self-end ${tone === 'dark' ? 'text-ivory/75' : 'text-ink-soft'}`}>{intro}</p>}
    </div>
  )
}
