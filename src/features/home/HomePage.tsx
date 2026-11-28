import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router'
import { countryPath, type Country } from '@/data/countries'
import { Hero } from './Hero'
import { TrendingCountries } from './TrendingCountries'
import { FoodTeaser } from './FoodTeaser'
import { RegionIndex } from './RegionIndex'
import { Manifesto } from './Manifesto'
import { CountryTransition } from './CountryTransition'

export function HomePage() {
  const navigate = useNavigate()
  const [leaving, setLeaving] = useState<Country | null>(null)

  const discover = useCallback(
    (c: Country) => {
      setLeaving(c)
      setTimeout(() => navigate(countryPath(c)), 1500)
    },
    [navigate],
  )

  return (
    <>
      <Hero onDiscover={discover} />
      <Manifesto />
      <TrendingCountries />
      <FoodTeaser />
      <RegionIndex />
      <CountryTransition country={leaving} />
    </>
  )
}
