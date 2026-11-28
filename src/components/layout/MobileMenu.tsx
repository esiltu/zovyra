import { AnimatePresence, motion } from 'motion/react'
import { NavLink } from 'react-router'
import { NAV } from './Header'
import { searchStore } from '@/features/search/searchStore'

export function MobileMenu({ open }: { open: boolean }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-ivory text-ink lg:hidden"
        >
          <nav aria-label="Mobile" className="container-ed flex flex-col pt-8">
            {[...NAV, { to: '/saved', label: 'Saved places', end: false }].map((n, i) => (
              <motion.div
                key={n.to}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.05 * i, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <NavLink
                  to={n.to}
                  end={n.end}
                  className={({ isActive }) =>
                    `flex items-baseline justify-between border-b border-line py-5 font-serif text-4xl ${isActive ? 'text-terra' : ''}`
                  }
                >
                  {n.label}
                  <span className="label-mono text-muted">0{i + 1}</span>
                </NavLink>
              </motion.div>
            ))}
            <button
              type="button"
              onClick={searchStore.open}
              className="label-mono mt-8 self-start rounded-full bg-ink px-6 py-4 text-ivory"
            >
              Search the world
            </button>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
