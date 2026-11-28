import { lazy, Suspense, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { getCountry, sovereignCountries, type Country } from '@/data/countries'
import { KineticText } from '@/components/ui/KineticText'
import { searchStore } from '@/features/search/searchStore'
import type { WorldGlobeHandle } from '@/features/globe/WorldGlobe'
import { asset } from '@/lib/asset'

const WorldGlobe = lazy(() => import('@/features/globe/WorldGlobe').then((m) => ({ default: m.WorldGlobe })))
const TRENDING = ['JPN', 'MAR', 'PER', 'ITA', 'MEX'].map((c) => getCountry(c)!)
const ease = [0.22, 1, 0.36, 1] as const

export function Hero({ onDiscover }: { onDiscover: (c: Country) => void }) {
  const globe = useRef<WorldGlobeHandle>(null)
  const [exploring, setExploring] = useState(false)

  const random = () => {
    const c = sovereignCountries[Math.floor(Math.random() * sovereignCountries.length)]
    globe.current?.flyTo(c)
  }

  return (
    <section aria-label="Interactive globe" className="relative h-[100svh] min-h-[660px] overflow-hidden bg-space text-ivory">
      <div aria-hidden className="absolute inset-0 bg-cover opacity-40" style={{ backgroundImage: `url(${asset('textures/night-sky.png')})` }} />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,transparent_20%,rgba(11,11,13,0.85)_75%)]" />

      <div className="absolute inset-0 top-[22%] md:left-[22%] md:top-0">
        <Suspense fallback={<GlobeFallback />}>
          <WorldGlobe ref={globe} onDiscover={onDiscover} />
        </Suspense>
      </div>

      <AnimatePresence>
        {!exploring && (
          <motion.div
            key="copy"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.6, ease }}
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-space/85 via-space/30 to-transparent"
          >
            <div className="container-ed flex h-full flex-col justify-start pt-24 md:justify-center md:pt-0">
              <motion.p className="label-mono flex items-center gap-3 text-ivory/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 1 }}>
                <span className="text-terra-soft">00</span>
                <span className="h-px w-10 bg-ivory/40" />
                An atlas of {sovereignCountries.length} countries
              </motion.p>
              <KineticText as="h1" text={'EXPLORE\nTHE WORLD.'} delay={0.3} className="mt-5 font-serif text-[3.75rem] leading-[0.86] tracking-tight sm:text-8xl lg:text-[9.5rem]" />
              <motion.p
                className="mt-6 max-w-md text-[0.9375rem] leading-relaxed text-ivory/75 md:text-base"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 1, ease }}
              >
                Every country has a story. Every dish has a history. Every culture has something to discover.
              </motion.p>
              <motion.div
                className="pointer-events-auto mt-8 flex flex-wrap gap-2.5"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 1, ease }}
              >
                <button type="button" onClick={() => setExploring(true)} className="label-mono rounded-full bg-ivory px-5 py-3.5 text-ink transition-colors hover:bg-terra hover:text-ivory">
                  Explore the globe
                </button>
                <button type="button" onClick={random} className="label-mono rounded-full border border-ivory/30 px-5 py-3.5 transition-colors hover:bg-ivory/10">
                  Random country
                </button>
                <button type="button" onClick={searchStore.open} className="label-mono hidden rounded-full border border-ivory/30 px-5 py-3.5 transition-colors hover:bg-ivory/10 sm:block">
                  Search a destination
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {exploring && (
        <motion.button
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          type="button"
          onClick={() => setExploring(false)}
          className="label-mono absolute left-4 top-24 z-10 rounded-full border border-ivory/30 bg-space/60 px-4 py-2.5 backdrop-blur md:left-10"
        >
          ← Back
        </motion.button>
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0">
        <div className="container-ed flex items-end justify-between gap-6 pb-6 md:pb-10">
          <div className="pointer-events-auto">
            <p className="label-mono mb-3 text-ivory/50">Trending now</p>
            <ul className="flex flex-wrap gap-1.5">
              {TRENDING.map((c) => (
                <li key={c.code}>
                  <button type="button" onClick={() => globe.current?.flyTo(c)} className="label-mono rounded-full bg-ivory/10 px-3 py-2 backdrop-blur transition-colors hover:bg-ivory/20">
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="hidden flex-col items-center gap-3 md:flex" aria-hidden>
            <span className="label-mono text-ivory/50 [writing-mode:vertical-rl]">Scroll</span>
            <span className="relative h-14 w-px overflow-hidden bg-ivory/20">
              <motion.span className="absolute inset-x-0 top-0 h-5 bg-ivory" animate={{ y: ['-100%', '300%'] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }} />
            </span>
          </div>
        </div>
        <p className="label-mono hidden pb-4 text-center text-ivory/35 md:block">Drag to rotate · Scroll to zoom · Click a country</p>
      </div>
    </section>
  )
}

function GlobeFallback() {
  return (
    <div className="flex size-full items-center justify-center">
      <div className="size-[60vmin] animate-pulse rounded-full bg-[radial-gradient(circle_at_35%_35%,#2a3a4a,#0b0b0d_70%)] shadow-[0_0_120px_rgba(240,180,140,0.15)]" />
    </div>
  )
}
