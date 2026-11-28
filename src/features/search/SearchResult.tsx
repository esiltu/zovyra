import { motion } from 'motion/react'
import type { SearchEntry } from './searchIndex'
import { Flag } from '@/components/ui/Flag'
import { WikiImage } from '@/components/ui/WikiImage'

interface Props {
  entry: SearchEntry
  active: boolean
  index: number
  onSelect: () => void
  onHover: () => void
}

export function SearchResult({ entry, active, index, onSelect, onHover }: Props) {
  return (
    <motion.li initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(index, 12) * 0.025 }} className="bg-ivory">
      <button
        type="button"
        onClick={onSelect}
        onMouseEnter={onHover}
        className={`grid w-full grid-cols-[3.5rem_1fr_auto] items-center gap-4 p-4 text-left transition-colors ${active ? 'bg-cream' : ''}`}
      >
        {entry.wiki && index < 14 ? (
          <WikiImage title={entry.wiki} alt="" className="size-14" />
        ) : (
          <span className="flex size-14 items-center justify-center bg-cream">
            {entry.cca2 ? <Flag cca2={entry.cca2} className="h-5 w-7" /> : <span className="font-serif text-2xl text-terra">{entry.title[0]}</span>}
          </span>
        )}
        <span>
          <span className="block font-serif text-2xl leading-tight">{entry.title}</span>
          <span className="mt-0.5 block text-sm text-muted">{entry.subtitle}</span>
        </span>
        <span className="label-mono text-muted">{entry.type}</span>
      </button>
    </motion.li>
  )
}
