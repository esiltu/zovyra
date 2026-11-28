import type { Country } from '@/data/countries'
import type { CountryEditorial } from '@/data/curated'
import { FoodChapter } from './sections/FoodChapter'
import { CultureChapter } from './sections/CultureChapter'
import { PlacesChapter } from './sections/PlacesChapter'
import { ExperiencesChapter } from './sections/ExperiencesChapter'
import { HistoryChapter } from './sections/HistoryChapter'
import { NatureChapter } from './sections/NatureChapter'
import { MusicChapter } from './sections/MusicChapter'
import { LanguageChapter } from './sections/LanguageChapter'
import { TravelChapter } from './sections/TravelChapter'

export function EditorialChapters({ country, e }: { country: Country; e: CountryEditorial }) {
  return (
    <>
      <FoodChapter e={e} name={country.name} />
      <CultureChapter e={e} />
      <PlacesChapter e={e} />
      <ExperiencesChapter e={e} />
      <HistoryChapter e={e} />
      <NatureChapter e={e} />
      <MusicChapter e={e} />
      <LanguageChapter e={e} />
      <TravelChapter e={e} />
    </>
  )
}
