import { createBrowserRouter } from 'react-router'
import { RootLayout } from '@/components/layout/RootLayout'
import { NotFound } from '@/components/layout/NotFound'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <NotFound />,
    children: [
      { index: true, lazy: () => import('@/features/home/HomePage').then((m) => ({ Component: m.HomePage })) },
      { path: 'countries', lazy: () => import('@/features/countries/CountriesPage').then((m) => ({ Component: m.CountriesPage })) },
      { path: 'countries/:slug', lazy: () => import('@/features/country/CountryPage').then((m) => ({ Component: m.CountryPage })) },
      { path: 'food', lazy: () => import('@/features/food/FoodPage').then((m) => ({ Component: m.FoodPage })) },
      { path: 'food/:slug', lazy: () => import('@/features/food/DishPage').then((m) => ({ Component: m.DishPage })) },
      { path: 'culture', lazy: () => import('@/features/editorial/CulturePage').then((m) => ({ Component: m.CulturePage })) },
      { path: 'experiences', lazy: () => import('@/features/editorial/ExperiencesPage').then((m) => ({ Component: m.ExperiencesPage })) },
      { path: 'stories', lazy: () => import('@/features/editorial/StoriesPage').then((m) => ({ Component: m.StoriesPage })) },
      { path: 'saved', lazy: () => import('@/features/saved/SavedPage').then((m) => ({ Component: m.SavedPage })) },
      { path: '*', element: <NotFound /> },
    ],
  },
], { basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/' })
