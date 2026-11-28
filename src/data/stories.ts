export interface Story {
  slug: string
  country: string
  kicker: string
  title: string
  dek: string
  wiki: string
  minutes: number
  body: string[]
}

/** Short editorial essays. Facts are general and widely documented; see the linked country pages for context. */
export const stories: Story[] = [
  {
    slug: 'three-glasses',
    country: 'MAR',
    kicker: 'Hospitality',
    title: 'The ritual of three glasses',
    dek: 'In Morocco, mint tea is less a drink than a sentence of welcome — spoken slowly, poured from a height.',
    wiki: 'Maghrebi mint tea',
    minutes: 3,
    body: [
      'Ask for directions in a Moroccan medina and there is a fair chance the conversation will end with a glass of tea. Green tea arrived through trade in the eighteenth and nineteenth centuries; fresh spearmint and generous sugar turned it into something entirely local.',
      'The preparation is a small performance. The leaves are rinsed, the first infusion is kept aside, mint and sugar are added, and the pot is lifted high so the tea falls in a thin stream and raises a foam in the glass. The foam matters — it shows care.',
      'Guests are traditionally offered more than one glass, and the tea is said to change in character as it steeps. Accepting is part of the exchange; the tea is how a host says that you are welcome to stay a while.',
    ],
  },
  {
    slug: 'washoku-seasons',
    country: 'JPN',
    kicker: 'Seasonality',
    title: 'Eating the calendar',
    dek: 'Washoku, the traditional food culture of Japan, treats the seasons as an ingredient in their own right.',
    wiki: 'Washoku',
    minutes: 4,
    body: [
      'In 2013 UNESCO inscribed washoku — the traditional dietary culture of the Japanese — on its list of Intangible Cultural Heritage. The inscription was not for a single dish but for a way of eating: rice at the centre, soup and side dishes around it, and an attention to the moment of the year.',
      'Shun, the peak season of an ingredient, shapes menus from the humblest home kitchen to the most formal kaiseki dinner. Bamboo shoots in spring, eel in high summer, matsutake mushrooms and chestnuts in autumn, yellowtail in winter.',
      'The seasons appear on the plate in other ways too: a maple leaf beside grilled fish in November, a ceramic chosen for its cool glaze in July. Eating becomes a way of noticing time passing.',
    ],
  },
  {
    slug: 'nixtamal',
    country: 'MEX',
    kicker: 'Ancient technique',
    title: 'The quiet chemistry of maize',
    dek: 'Long before modern nutrition science, Mesoamerican cooks discovered how to unlock the goodness of corn.',
    wiki: 'Nixtamalization',
    minutes: 3,
    body: [
      'Nixtamalisation — simmering and steeping dried maize in an alkaline solution, traditionally water with slaked lime or wood ash — is thousands of years old in Mesoamerica. The word comes from Nahuatl.',
      'The process loosens the hulls, makes the grain easier to grind into masa, gives tortillas their characteristic aroma and, importantly, makes the niacin in maize available to the body. Where maize travelled without the technique, deficiency diseases sometimes followed.',
      'Today the same steps underpin tortillas, tamales, pozole and countless regional preparations. Every warm tortilla folded around a taco carries that inheritance.',
    ],
  },
  {
    slug: 'chifa',
    country: 'PER',
    kicker: 'Migration',
    title: 'When Canton met Lima',
    dek: 'Chifa, the Chinese-Peruvian kitchen, is one of the great culinary fusions of the Americas.',
    wiki: 'Chifa',
    minutes: 3,
    body: [
      'From the mid-nineteenth century, tens of thousands of Chinese labourers, many from Guangdong, arrived in Peru. They brought ginger, soy sauce, spring onions and the wok, and began cooking with what Peru grew.',
      'Chifa restaurants became fixtures in Lima and beyond. Dishes such as arroz chaufa — fried rice — and lomo saltado, beef tossed in a wok with tomato, onion and soy and served with fries, are now so familiar that many Peruvians simply think of them as Peruvian food.',
      'It is a reminder that national cuisines are rarely fixed. They are records of who arrived, what they carried and what they found.',
    ],
  },
]
