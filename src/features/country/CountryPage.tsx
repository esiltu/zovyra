import { useParams } from 'react-router'
import { getCountryBySlug } from '@/data/countries'
import { getEditorial } from '@/data/curated'
import { NotFound } from '@/components/layout/NotFound'
import { CountryHero } from './CountryHero'
import { ChapterNav, chaptersFor } from './ChapterNav'
import { EditorialChapters } from './EditorialChapters'
import { WikiChapters } from './WikiChapters'
import { Neighbours } from './Neighbours'
import { useEffect } from 'react'

export function CountryPage() {
  const { slug } = useParams()
  const country = getCountryBySlug(slug)
  const editorial = getEditorial(country?.code)

  useEffect(() => {
    if (country) document.title = `${country.name} — ZOVYRA`
    return () => {
      document.title = 'ZOVYRA — Explore Beyond Borders'
    }
  }, [country])

  if (!country) return <NotFound />
  return (
    <article key={country.code}>
      <CountryHero country={country} editorial={editorial} />
      <ChapterNav chapters={chaptersFor(!!editorial)} />
      {editorial ? <EditorialChapters country={country} e={editorial} /> : <WikiChapters country={country} />}
      <Neighbours country={country} />
    </article>
  )
}
