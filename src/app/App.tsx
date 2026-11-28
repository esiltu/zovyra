import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MotionConfig } from 'motion/react'
import { RouterProvider } from 'react-router'
import { router } from './router'
import { SavedProvider } from '@/features/saved/SavedProvider'

const queryClient = new QueryClient({ defaultOptions: { queries: { refetchOnWindowFocus: false } } })

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        <SavedProvider>
          <RouterProvider router={router} />
        </SavedProvider>
      </MotionConfig>
    </QueryClientProvider>
  )
}
