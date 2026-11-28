import type { CountryEditorial } from '@/data/curated'
import { Chapter } from '../Chapter'
import { ImageCards, Sub, Tags } from './parts'

export function NatureChapter({ e }: { e: CountryEditorial }) {
  return (
    <Chapter id="nature" letter="G" eyebrow="Nature" title={'Landscapes\n& wildlife.'} intro={e.nature.intro} tone="cream">
      <ImageCards items={e.nature.highlights} aspect="aspect-[3/4]" />
      <div className="mt-16">
        <Sub>Wildlife to look out for</Sub>
        <Tags items={e.nature.wildlife} />
      </div>
    </Chapter>
  )
}
