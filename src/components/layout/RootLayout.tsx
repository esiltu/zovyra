import { Suspense, useEffect } from 'react'
import { Outlet, ScrollRestoration, useNavigation } from 'react-router'
import { Header } from './Header'
import { Footer } from './Footer'
import { SearchOverlay } from '@/features/search/SearchOverlay'
import { searchStore } from '@/features/search/searchStore'

export function RootLayout() {
  const nav = useNavigation()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        searchStore.toggle()
      }
      if (e.key === '/' && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault()
        searchStore.open()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-ivory">
        Skip to content
      </a>
      <div
        aria-hidden
        className={`fixed inset-x-0 top-0 z-[90] h-0.5 origin-left bg-terra transition-transform duration-500 ${nav.state === 'loading' ? 'scale-x-75' : 'scale-x-0'}`}
      />
      <Header />
      <main id="main" className="flex-1">
        <Suspense fallback={<div className="min-h-dvh" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <SearchOverlay />
      <ScrollRestoration />
    </div>
  )
}
