import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { readStore, writeStore } from '@/lib/storage'

export type SavedKind = 'country' | 'dish'
export interface SavedItem {
  kind: SavedKind
  id: string
  savedAt: number
}

interface SavedCtx {
  items: SavedItem[]
  isSaved: (kind: SavedKind, id: string) => boolean
  toggle: (kind: SavedKind, id: string) => void
}

const KEY = 'zovyra:saved'
const Ctx = createContext<SavedCtx | null>(null)

export function SavedProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<SavedItem[]>(() => readStore<SavedItem[]>(KEY, []))

  const toggle = useCallback((kind: SavedKind, id: string) => {
    setItems((prev) => {
      const exists = prev.some((i) => i.kind === kind && i.id === id)
      const next = exists ? prev.filter((i) => !(i.kind === kind && i.id === id)) : [{ kind, id, savedAt: Date.now() }, ...prev]
      writeStore(KEY, next)
      return next
    })
  }, [])

  const value = useMemo<SavedCtx>(
    () => ({ items, toggle, isSaved: (kind, id) => items.some((i) => i.kind === kind && i.id === id) }),
    [items, toggle],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSaved() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useSaved must be used inside SavedProvider')
  return ctx
}
