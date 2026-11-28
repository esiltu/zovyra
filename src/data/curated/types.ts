export interface Item {
  name: string
  note: string
  /** Wikipedia article title used for imagery and further reading */
  wiki?: string
  local?: string
}

export type PlaceKind = 'City' | 'Historic' | 'Nature' | 'Village' | 'Hidden gem' | 'Landmark' | 'UNESCO'
export interface Place extends Item {
  kind: PlaceKind
}

export type ExperienceKind = 'Market' | 'Food' | 'Festival' | 'Activity' | 'Ceremony' | 'Nature'
export interface Experience extends Item {
  kind: ExperienceKind
  season?: string
}

export interface Phrase {
  phrase: string
  meaning: string
  say?: string
}

export interface HistoryPeriod {
  period: string
  title: string
  note: string
}

export interface CountryEditorial {
  code: string
  tagline: string
  intro: string
  heroWiki: string
  food: {
    intro: string
    dishes: string[]
    streetFood: Item[]
    desserts: Item[]
    drinks: Item[]
    ingredients: string[]
    traditions: Item[]
    techniques: string[]
    regional: Item[]
  }
  culture: {
    intro: string
    traditions: Item[]
    etiquette: string[]
    clothing: Item[]
    arts: Item[]
    architecture: Item[]
    heritage: string
    celebrations: Item[]
    dailyLife: string
  }
  places: Place[]
  experiences: Experience[]
  history: HistoryPeriod[]
  nature: { intro: string; highlights: Item[]; wildlife: string[] }
  music: { intro: string; genres: Item[]; instruments: Item[] }
  language: { intro: string; phrases: Phrase[]; expression?: Phrase }
  travel: { seasons: string; climate: string; transport: string; tips: string[]; responsible: string[] }
}
