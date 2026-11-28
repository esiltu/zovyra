import { motion } from 'motion/react'
import { useSaved, type SavedKind } from '@/features/saved/SavedProvider'

export function SaveButton({ kind, id, label, tone = 'light' }: { kind: SavedKind; id: string; label: string; tone?: 'light' | 'dark' }) {
  const { isSaved, toggle } = useSaved()
  const saved = isSaved(kind, id)
  const base = tone === 'dark' ? 'border-ivory/30 text-ivory hover:bg-ivory/10' : 'border-line text-ink hover:bg-cream'
  return (
    <button
      type="button"
      onClick={() => toggle(kind, id)}
      aria-pressed={saved}
      className={`label-mono flex items-center gap-2 rounded-full border px-4 py-2.5 transition-colors ${base}`}
    >
      <motion.svg key={String(saved)} initial={{ scale: 0.6 }} animate={{ scale: 1 }} width="13" height="13" viewBox="0 0 24 24" fill={saved ? 'var(--color-terra)' : 'none'} stroke={saved ? 'var(--color-terra)' : 'currentColor'} strokeWidth="1.8" aria-hidden>
        <path d="M6 3h12v18l-6-4-6 4z" />
      </motion.svg>
      {saved ? 'Saved' : `Save ${label}`}
    </button>
  )
}
