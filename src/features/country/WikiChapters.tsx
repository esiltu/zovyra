import { Link } from 'react-router'
import type { Country } from '@/data/countries'
import { dishesForCountry, dishPath } from '@/data/dishes'
import { topicCandidates } from '@/services/countryTopics'
import { WikiImage } from '@/components/ui/WikiImage'
import { Chapter } from './Chapter'
import { WikiTopic } from './WikiTopic'
import { Sub, Tags } from './sections/parts'

export function WikiChapters({ country: c }: { country: Country }) {
  const dishes = dishesForCountry(c.code)
  const empty = (what: string) => `We don’t have a ${what} summary for ${c.name} yet. This chapter will grow as the atlas expands.`
  return (
    <>
      <div className="bg-cream">
        <p className="container-ed label-mono py-4 text-muted">
          Encyclopedic edition · summaries from Wikipedia · a full ZOVYRA editorial for {c.name} is in preparation
        </p>
      </div>
      <Chapter id="food" letter="B" eyebrow="Food culture" title={`The taste\nof ${c.name}.`}>
        <WikiTopic candidates={topicCandidates(c, 'cuisine')} emptyText={empty('cuisine')} />
        {dishes.length > 0 && (
          <div className="mt-16">
            <Sub>Recipes in the atlas</Sub>
            <ul className="grid gap-6 sm:grid-cols-3">
              {dishes.map((d) => (
                <li key={d.slug}>
                  <Link to={dishPath(d)} className="group block">
                    <WikiImage title={d.wiki} alt={d.name} className="aspect-[4/3]" />
                    <p className="mt-3 font-serif text-3xl group-hover:text-terra">{d.name}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Chapter>
      <Chapter id="culture" letter="C" eyebrow="Culture" title={'Customs,\ncraft & ritual.'} tone="cream">
        <WikiTopic candidates={topicCandidates(c, 'culture')} emptyText={empty('culture')} reverse />
        <div className="mt-16">
          <WikiTopic candidates={topicCandidates(c, 'architecture')} sentences={3} emptyText={empty('architecture')} />
        </div>
      </Chapter>
      <Chapter id="places" letter="D" eyebrow="Places" title={c.capital[0] ? `Starting in\n${c.capital[0]}.` : 'Places.'}>
        <WikiTopic candidates={topicCandidates(c, 'capital')} emptyText={empty('capital city')} />
        <div className="mt-16">
          <WikiTopic candidates={topicCandidates(c, 'tourism')} sentences={4} reverse emptyText={empty('tourism')} />
        </div>
      </Chapter>
      <Chapter id="history" letter="E" eyebrow="History" title={'Through\nthe ages.'} tone="dark">
        <WikiTopic candidates={topicCandidates(c, 'history')} sentences={6} dark emptyText={empty('history')} />
      </Chapter>
      <Chapter id="nature" letter="F" eyebrow="Nature" title={'Landscapes\n& wildlife.'} tone="cream">
        <WikiTopic candidates={topicCandidates(c, 'geography')} emptyText={empty('geography')} />
      </Chapter>
      <Chapter id="music" letter="G" eyebrow="Music" title={'Sound\nof a place.'}>
        <WikiTopic candidates={topicCandidates(c, 'music')} reverse emptyText={empty('music')} />
      </Chapter>
      <Chapter id="language" letter="H" eyebrow="Language" title={'Words\n& voices.'} tone="cream">
        <Sub>Official languages</Sub>
        <Tags items={c.languages.length ? c.languages : ['—']} />
        <div className="mt-14">
          <WikiTopic candidates={topicCandidates(c, 'languages')} sentences={4} emptyText={empty('language')} />
        </div>
      </Chapter>
      <Chapter id="travel" letter="I" eyebrow="Travel" title={'Before\nyou go.'}>
        <dl className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Currency', c.currencies.map((x) => `${x.name} (${x.code})`).join(', ') || '—'],
            ['Coastline', c.landlocked ? 'Landlocked' : 'Has a coastline'],
            ['Borders', c.borders.length ? `${c.borders.length} neighbouring countries` : 'No land borders'],
            ['Region', `${c.subregion || c.region}`],
          ].map(([k, v]) => (
            <div key={k} className="bg-ivory p-6">
              <dt className="label-mono text-muted">{k}</dt>
              <dd className="mt-2 font-serif text-2xl">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10 max-w-2xl text-ink-soft">
          Check your government’s official travel advice before you go, respect local customs and dress codes at religious sites, and favour locally owned stays and guides.
        </p>
      </Chapter>
    </>
  )
}
