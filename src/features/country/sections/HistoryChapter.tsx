import { motion } from 'motion/react'
import type { CountryEditorial } from '@/data/curated'
import { Chapter } from '../Chapter'

export function HistoryChapter({ e }: { e: CountryEditorial }) {
  return (
    <Chapter id="history" letter="F" eyebrow="History" title={'Through\nthe ages.'}>
      <ol className="relative border-l border-line pl-8 md:ml-[33%] md:pl-12">
        {e.history.map((h, i) => (
          <motion.li
            key={h.title}
            className="relative pb-14 last:pb-0"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.8, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="absolute -left-[2.35rem] top-2 size-3 rounded-full border-2 border-ivory bg-terra md:-left-[3.35rem]" />
            <p className="label-mono text-terra">{h.period}</p>
            <p className="mt-2 font-serif text-4xl leading-none md:text-5xl">{h.title}</p>
            <p className="mt-3 max-w-xl text-ink-soft">{h.note}</p>
          </motion.li>
        ))}
      </ol>
    </Chapter>
  )
}
