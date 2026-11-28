export type MealType = 'Breakfast' | 'Main' | 'Soup' | 'Street food' | 'Side' | 'Dessert' | 'Drink' | 'Snack'
export type Dietary = 'Vegetarian' | 'Vegan' | 'Pescatarian' | 'Gluten-free'
export type Difficulty = 'Easy' | 'Medium' | 'Involved'

export interface Ingredient {
  qty?: number
  unit?: string
  item: string
}
export interface Step {
  text: string
  /** minutes — renders a cooking timer */
  timer?: number
}

export interface Dish {
  slug: string
  name: string
  localName?: string
  country: string // ISO alpha-3
  region: string
  wiki: string
  mealType: MealType
  technique: string
  keyIngredients: string[]
  summary: string
  history: string
  serving: string
  variations: string[]
  difficulty: Difficulty
  prep: number
  cook: number
  servings: number
  dietary: Dietary[]
  season?: string
  trending?: boolean
  recipe: { ingredients: Ingredient[]; steps: Step[] }
}
