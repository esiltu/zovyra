import { motion, useReducedMotion } from 'motion/react'
import type { ElementType } from 'react'

interface Props {
  text: string
  as?: ElementType
  className?: string
  delay?: number
  /** split by word (default) or character */
  by?: 'word' | 'char'
  /** animate when scrolled into view instead of on mount */
  inView?: boolean
  stagger?: number
}

/** Masked, staggered text reveal. Line breaks in `text` are honoured. */
export function KineticText({ text, as: Tag = 'span', className, delay = 0, by = 'word', inView = false, stagger }: Props) {
  const reduce = useReducedMotion()
  const step = stagger ?? (by === 'char' ? 0.025 : 0.07)
  const lines = text.split('\n').map((line) => (by === 'char' ? [...line] : line.split(' ')))
  const offsets = lines.map((_, li) => lines.slice(0, li).reduce((n, l) => n + l.length, 0))
  const trigger = inView
    ? { whileInView: 'show', viewport: { once: true, margin: '-10% 0px' } }
    : { animate: 'show' }

  return (
    <Tag className={className} aria-label={text.replace(/\n/g, ' ')}>
      <motion.span initial="hidden" {...trigger} aria-hidden className="block">
        {lines.map((line, li) => (
          <span key={li} className="block">
            {line.map((part, pi, arr) => {
              const idx = offsets[li] + pi
              return (
                <span key={pi} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                  <motion.span
                    className="inline-block will-change-transform"
                    variants={{
                      hidden: reduce ? { opacity: 0 } : { y: '110%', rotate: 2 },
                      show: { y: 0, rotate: 0, opacity: 1, transition: { delay: delay + idx * step, duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
                    }}
                  >
                    {part === ' ' ? ' ' : part}
                    {by === 'word' && pi < arr.length - 1 ? ' ' : ''}
                  </motion.span>
                </span>
              )
            })}
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}
