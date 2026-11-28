import { AnimatePresence, motion } from 'motion/react'
import type { Country } from '@/data/countries'
import { formatCoord } from '@/lib/format'
import { KineticText } from '@/components/ui/KineticText'

/** Cinematic curtain between the globe and a country page. */
export function CountryTransition({ country }: { country: Country | null }) {
  return (
    <AnimatePresence>
      {country && (
        <motion.div
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-ink text-ivory"
          initial={{ clipPath: 'circle(0% at 50% 50%)' }}
          animate={{ clipPath: 'circle(150% at 50% 50%)' }}
          transition={{ duration: 1.1, delay: 0.45, ease: [0.65, 0, 0.35, 1] }}
          aria-live="polite"
        >
          <motion.p className="label-mono text-terra-soft" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
            {formatCoord(...country.latlng)}
          </motion.p>
          <KineticText as="p" by="char" delay={0.95} stagger={0.03} text={country.name} className="mt-4 text-center font-serif text-6xl md:text-9xl" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
