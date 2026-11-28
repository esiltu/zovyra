import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { searchStore } from '@/features/search/searchStore'
import { useSaved } from '@/features/saved/SavedProvider'
import { Logo } from './Logo'
import { MobileMenu } from './MobileMenu'

export const NAV = [
  { to: '/', label: 'Explore', end: true },
  { to: '/countries', label: 'Countries' },
  { to: '/food', label: 'Food' },
  { to: '/culture', label: 'Culture' },
  { to: '/experiences', label: 'Experiences' },
  { to: '/stories', label: 'Stories' },
]

/** Routes whose first screen is a dark, full-bleed image or globe. */
const immersive = (path: string) => path === '/' || /^\/(countries|food)\/[^/]+$/.test(path)

export function Header() {
  const { pathname } = useLocation()
  const { items } = useSaved()
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => setMenu(false), [pathname])

  const dark = immersive(pathname) && !scrolled && !menu
  const tone = dark ? 'text-ivory' : 'text-ink'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-500 ease-editorial ${
        dark ? 'bg-transparent' : 'bg-ivory/90 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md'
      } ${tone}`}
    >
      <div className="container-ed flex h-16 items-center justify-between gap-6 md:h-20">
        <Link to="/" aria-label="ZOVYRA home" className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV.map((n) => (
              <li key={n.to}>
                <NavLink to={n.to} end={n.end} className="group relative py-2 text-[0.8125rem] tracking-wide">
                  {({ isActive }) => (
                    <>
                      {n.label}
                      <span
                        className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-current transition-transform duration-500 ease-editorial ${
                          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 md:gap-3">
          <button
            type="button"
            onClick={searchStore.open}
            className={`flex items-center gap-3 rounded-full border px-3 py-2 transition-colors md:px-4 ${
              dark ? 'border-ivory/25 hover:bg-ivory/10' : 'border-line hover:bg-cream'
            }`}
            aria-label="Search destinations, dishes and culture"
          >
            <SearchIcon />
            <span className="hidden text-[0.8125rem] md:inline">Search</span>
            <kbd className="label-mono hidden opacity-60 md:inline">⌘K</kbd>
          </button>
          <Link
            to="/saved"
            className="relative flex size-10 items-center justify-center rounded-full transition-colors hover:bg-current/10"
            aria-label={`Saved places (${items.length})`}
          >
            <BookmarkIcon />
            <AnimatePresence>
              {items.length > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="label-mono absolute right-0.5 top-0.5 flex size-4 items-center justify-center rounded-full bg-terra text-[0.55rem] tracking-normal text-ivory"
                >
                  {items.length}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
          <button
            type="button"
            className="flex size-10 items-center justify-center lg:hidden"
            aria-label={menu ? 'Close menu' : 'Open menu'}
            aria-expanded={menu}
            onClick={() => setMenu((m) => !m)}
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 h-px w-5 bg-current transition-all duration-300 ${menu ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 h-px w-5 bg-current transition-all duration-300 ${menu ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </div>
      </div>
      <MobileMenu open={menu} />
    </header>
  )
}

const SearchIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
)
const BookmarkIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
    <path d="M6 3h12v18l-6-4-6 4z" />
  </svg>
)
