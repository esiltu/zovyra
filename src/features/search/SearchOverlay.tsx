import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useNavigate } from 'react-router'
import { searchStore, useSearchOpen } from './searchStore'
import { search, type ResultType, type SearchEntry } from './searchIndex'
import { SearchResult } from './SearchResult'

const TYPES: ResultType[] = ['Country', 'City', 'Dish', 'Ingredient', 'Landmark', 'Festival', 'Tradition', 'Music', 'Experience']
const SUGGESTIONS = ['Japan', 'Ceviche', 'Saffron', 'Día de Muertos', 'Machu Picchu', 'Shamisen', 'Kenya', 'Mint tea']

export function SearchOverlay() {
  const open = useSearchOpen()
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)
  const [q, setQ] = useState('')
  const [type, setType] = useState<ResultType | undefined>()
  const [active, setActive] = useState(0)
  const results = useMemo(() => search(q, type), [q, type])

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => inputRef.current?.focus(), 50)
    return () => {
      document.body.style.overflow = ''
      clearTimeout(t)
    }
  }, [open])
  useEffect(() => setActive(0), [q, type])

  const go = (e: SearchEntry) => {
    searchStore.close()
    setQ('')
    navigate(e.href)
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') searchStore.close()
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)) }
    if (e.key === 'Enter' && results[active]) go(results[active])
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Search"
          className="fixed inset-0 z-[70] overflow-y-auto bg-ivory/97 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onKeyDown={onKeyDown}
        >
          <div className="container-ed max-w-5xl pb-20 pt-6 md:pt-14">
            <div className="flex items-center justify-between">
              <p className="label-mono text-muted">Search the world</p>
              <button type="button" onClick={searchStore.close} className="label-mono rounded-full border border-line px-4 py-2 hover:bg-cream">
                Close · Esc
              </button>
            </div>
            <motion.input
              ref={inputRef}
              autoFocus
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Countries, dishes, festivals…"
              aria-label="Search query"
              aria-controls="search-results"
              className="mt-8 w-full border-b border-ink bg-transparent pb-4 font-serif text-5xl outline-none placeholder:text-ink/25 md:text-7xl"
            />
            <div className="mt-6 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Filter by type">
              {[undefined, ...TYPES].map((t) => (
                <button
                  key={t ?? 'all'}
                  type="button"
                  role="tab"
                  aria-selected={type === t}
                  onClick={() => setType(t)}
                  className={`label-mono shrink-0 rounded-full border px-3.5 py-2 transition-colors ${type === t ? 'border-ink bg-ink text-ivory' : 'border-line hover:bg-cream'}`}
                >
                  {t ?? 'All'}
                </button>
              ))}
            </div>

            {!q && (
              <div className="mt-12">
                <p className="label-mono text-muted">Try</p>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                  {SUGGESTIONS.map((s) => (
                    <button key={s} type="button" onClick={() => setQ(s)} className="font-serif text-3xl text-ink-soft transition-colors hover:text-terra">
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {q && results.length === 0 && (
              <p className="mt-12 text-ink-soft">
                Nothing found for “{q}”. Try a country, a capital, a dish or an ingredient.
              </p>
            )}
            <ul id="search-results" className="mt-8 grid gap-px bg-line md:grid-cols-2">
              {results.map((r, i) => (
                <SearchResult key={`${r.type}-${r.title}-${r.href}`} entry={r} active={i === active} index={i} onSelect={() => go(r)} onHover={() => setActive(i)} />
              ))}
            </ul>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
