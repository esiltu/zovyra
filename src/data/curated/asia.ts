import type { CountryEditorial } from './types'

export const japan: CountryEditorial = {
  code: 'JPN',
  tagline: 'Seasonality, craft and quiet precision — from shrine forests to neon alleys.',
  intro:
    'An archipelago of nearly 14,000 islands where ancient shrines sit beside hyper-modern cities, and where the changing seasons shape what people eat, wear and celebrate.',
  heroWiki: 'Mount Fuji',
  food: {
    intro:
      'Japanese cuisine (washoku) is built on rice, dashi and seasonality, and is inscribed on UNESCO’s Intangible Cultural Heritage list. Restraint, balance and presentation matter as much as flavour.',
    dishes: ['miso-soup', 'okonomiyaki', 'onigiri'],
    streetFood: [
      { name: 'Takoyaki', note: 'Octopus-filled batter balls from Osaka, turned with picks on a dimpled griddle.', wiki: 'Takoyaki' },
      { name: 'Taiyaki', note: 'Fish-shaped cakes filled with sweet red bean paste.', wiki: 'Taiyaki' },
      { name: 'Yakitori', note: 'Skewered chicken grilled over binchōtan charcoal.', wiki: 'Yakitori' },
    ],
    desserts: [
      { name: 'Mochi', note: 'Pounded glutinous rice, eaten especially at New Year.', wiki: 'Mochi' },
      { name: 'Dorayaki', note: 'Two pancakes sandwiching sweet bean paste.', wiki: 'Dorayaki' },
    ],
    drinks: [
      { name: 'Matcha', note: 'Stone-ground green tea, whisked to a froth for the tea ceremony.', wiki: 'Matcha' },
      { name: 'Genmaicha', note: 'Green tea blended with toasted brown rice.', wiki: 'Genmaicha' },
    ],
    ingredients: ['Short-grain rice', 'Kombu', 'Katsuobushi', 'Miso', 'Soy sauce', 'Yuzu', 'Shiso', 'Wasabi', 'Nori'],
    traditions: [
      { name: 'Ichijū-sansai', note: '“One soup, three sides” — the classic structure of a home meal around rice.' },
      { name: 'Osechi ryōri', note: 'Lacquered boxes of symbolic dishes prepared for New Year.', wiki: 'Osechi' },
      { name: 'Itadakimasu', note: 'A phrase of gratitude said before eating, for the food and those who made it.' },
    ],
    techniques: ['Dashi extraction', 'Grilling (yaki)', 'Simmering (nimono)', 'Fermentation', 'Tempura frying', 'Knife work'],
    regional: [
      { name: 'Osaka', note: 'Known as Japan’s kitchen — kuidaore, “eat until you drop”.' },
      { name: 'Hokkaido', note: 'Seafood, dairy and miso ramen from the cold north.' },
      { name: 'Okinawa', note: 'A distinct island cuisine with goya, purple sweet potato and Ryukyuan traditions.' },
    ],
  },
  culture: {
    intro: 'Japanese culture blends Shinto and Buddhist heritage with a deep attention to craft, harmony with nature and the passing of seasons.',
    traditions: [
      { name: 'Tea ceremony', note: 'Chanoyu — the choreographed preparation of matcha, rooted in Zen aesthetics.', wiki: 'Japanese tea ceremony' },
      { name: 'Hanami', note: 'Gathering under cherry blossoms each spring.', wiki: 'Hanami' },
      { name: 'Onsen bathing', note: 'Communal hot-spring bathing with its own careful etiquette.', wiki: 'Onsen' },
    ],
    etiquette: [
      'Remove shoes when entering homes, ryokan and some temples.',
      'Don’t stick chopsticks upright in rice — it recalls funeral rites.',
      'Tipping is not customary and can cause confusion.',
      'Keep phone calls quiet on public transport.',
    ],
    clothing: [
      { name: 'Kimono', note: 'Formal garment worn for ceremonies, weddings and coming-of-age day.', wiki: 'Kimono' },
      { name: 'Yukata', note: 'Light cotton robe for summer festivals and onsen towns.', wiki: 'Yukata' },
    ],
    arts: [
      { name: 'Ukiyo-e', note: 'Woodblock prints of the Edo period, from Hokusai to Hiroshige.', wiki: 'Ukiyo-e' },
      { name: 'Ikebana', note: 'The art of flower arrangement.', wiki: 'Ikebana' },
      { name: 'Kintsugi', note: 'Repairing broken ceramics with lacquer and gold.', wiki: 'Kintsugi' },
    ],
    architecture: [
      { name: 'Shinto shrines', note: 'Marked by torii gates and natural timber.', wiki: 'Shinto shrine' },
      { name: 'Machiya', note: 'Traditional wooden townhouses of Kyoto.', wiki: 'Machiya' },
    ],
    heritage:
      'Shinto and Buddhism coexist in Japan, and many people take part in practices from both — visiting shrines at New Year and holding Buddhist memorial rites — often without considering themselves strictly religious.',
    celebrations: [
      { name: 'Shōgatsu', note: 'New Year — the most important holiday, with shrine visits and family meals.' },
      { name: 'Gion Matsuri', note: 'Kyoto’s month-long July festival of towering floats.', wiki: 'Gion Matsuri' },
      { name: 'Obon', note: 'Summer festival honouring ancestors, with bon-odori dances.', wiki: 'Bon Festival' },
    ],
    dailyLife:
      'Days often revolve around long commutes by rail, convenience-store breakfasts, bento lunches and late dinners at izakaya. Neighbourhood life is tidy, safe and remarkably quiet.',
  },
  places: [
    { name: 'Kyoto', kind: 'City', note: 'Former imperial capital of temples, gardens and wooden lanes.', wiki: 'Kyoto' },
    { name: 'Tokyo', kind: 'City', note: 'A metropolis of distinct neighbourhoods, each a city of its own.', wiki: 'Tokyo' },
    { name: 'Himeji Castle', kind: 'UNESCO', note: 'The finest surviving feudal castle, white as a heron.', wiki: 'Himeji Castle' },
    { name: 'Shirakawa-gō', kind: 'Village', note: 'Steep-roofed gasshō farmhouses in the snowy Alps.', wiki: 'Shirakawa-gō' },
    { name: 'Yakushima', kind: 'Nature', note: 'Mossy island forests with ancient cedars.', wiki: 'Yakushima' },
    { name: 'Naoshima', kind: 'Hidden gem', note: 'A small island transformed into a contemporary art destination.', wiki: 'Naoshima' },
  ],
  experiences: [
    { name: 'Tsukiji Outer Market', kind: 'Market', note: 'Stalls of tamagoyaki, seafood and knives in central Tokyo.', wiki: 'Tsukiji fish market' },
    { name: 'Stay in a ryokan', kind: 'Activity', note: 'Tatami rooms, kaiseki dinners and an onsen at dusk.', wiki: 'Ryokan (inn)' },
    { name: 'Cherry-blossom viewing', kind: 'Festival', note: 'Picnics under sakura from late March to early April.', season: 'Spring' },
    { name: 'Kumano Kodō', kind: 'Nature', note: 'Ancient pilgrimage trails through the forests of the Kii Peninsula.', wiki: 'Kumano Kodō' },
  ],
  history: [
    { period: 'c. 14,000–300 BCE', title: 'Jōmon', note: 'Hunter-gatherers produced some of the world’s oldest known pottery.' },
    { period: '794–1185', title: 'Heian', note: 'Court culture flourished in Kyoto; The Tale of Genji was written.' },
    { period: '1603–1868', title: 'Edo', note: 'Over two centuries of relative peace and limited foreign contact under the Tokugawa shogunate.' },
    { period: '1868–1912', title: 'Meiji', note: 'Rapid modernisation and industrialisation transformed the country.' },
    { period: '1945–today', title: 'Postwar Japan', note: 'Reconstruction, economic growth and global cultural influence.' },
  ],
  nature: {
    intro: 'Volcanic, mountainous and forested, Japan stretches from subarctic Hokkaido to subtropical Okinawa.',
    highlights: [
      { name: 'Japanese Alps', note: 'High peaks and alpine routes in central Honshu.', wiki: 'Japanese Alps' },
      { name: 'Shiretoko', note: 'A wild peninsula with brown bears and drift ice.', wiki: 'Shiretoko National Park' },
      { name: 'Kerama Islands', note: 'Clear waters and coral reefs off Okinawa.', wiki: 'Kerama Islands' },
    ],
    wildlife: ['Japanese macaque', 'Red-crowned crane', 'Sika deer', 'Japanese serow'],
  },
  music: {
    intro: 'From court gagaku to city pop and J-pop, Japanese music spans more than a millennium.',
    genres: [
      { name: 'Gagaku', note: 'Ancient imperial court music.', wiki: 'Gagaku' },
      { name: 'Enka', note: 'Sentimental ballads with a distinctive vibrato.', wiki: 'Enka' },
      { name: 'City pop', note: 'Polished 1980s urban pop, rediscovered worldwide.', wiki: 'City pop' },
    ],
    instruments: [
      { name: 'Koto', note: 'A long zither with thirteen strings.', wiki: 'Koto (instrument)' },
      { name: 'Shamisen', note: 'Three-stringed lute plucked with a large plectrum.', wiki: 'Shamisen' },
      { name: 'Shakuhachi', note: 'End-blown bamboo flute.', wiki: 'Shakuhachi' },
    ],
  },
  language: {
    intro: 'Japanese is written with three scripts — kanji, hiragana and katakana — and has levels of politeness built into its grammar.',
    phrases: [
      { phrase: 'こんにちは', say: 'konnichiwa', meaning: 'Hello' },
      { phrase: 'ありがとうございます', say: 'arigatō gozaimasu', meaning: 'Thank you (polite)' },
      { phrase: 'すみません', say: 'sumimasen', meaning: 'Excuse me / sorry' },
      { phrase: 'いただきます', say: 'itadakimasu', meaning: 'Said before eating' },
    ],
    expression: { phrase: '一期一会', say: 'ichigo ichie', meaning: '“One time, one meeting” — treasure each encounter, for it will never recur.' },
  },
  travel: {
    seasons: 'Spring (late March–May) and autumn (October–November) are the most popular. Summer is hot and humid; winter brings powder snow to the north.',
    climate: 'Temperate across most of the country, with a rainy season in June–July and typhoons possible in late summer.',
    transport: 'An efficient rail network, including the Shinkansen, connects most cities. IC cards work on most local transport.',
    tips: ['Carry some cash — smaller places may not take cards.', 'Bins are rare; carry your rubbish with you.', 'Queue in marked lines on train platforms.'],
    responsible: ['Spread visits beyond Kyoto and Tokyo to ease overtourism.', 'Ask before photographing people, including geiko and maiko in Gion.'],
  },
}

export const india: CountryEditorial = {
  code: 'IND',
  tagline: 'A subcontinent of languages, spices and festivals — vast, layered and vivid.',
  intro:
    'Home to hundreds of languages, many faiths and some of the world’s oldest living traditions, India changes character every few hundred kilometres — in food, dress, music and architecture.',
  heroWiki: 'Taj Mahal',
  food: {
    intro:
      'There is no single Indian cuisine but many regional ones, shaped by climate, religion and history. Spices are layered with care, and vegetarian cooking is especially rich and varied.',
    dishes: ['chana-masala', 'dal-tadka', 'masala-chai'],
    streetFood: [
      { name: 'Pani puri', note: 'Crisp hollow puris filled with spiced water, potato and chickpeas.', wiki: 'Panipuri' },
      { name: 'Vada pav', note: 'Mumbai’s spiced potato fritter in a soft bun.', wiki: 'Vada pav' },
      { name: 'Dosa', note: 'Fermented rice-and-lentil crêpe from the South.', wiki: 'Dosa (food)' },
    ],
    desserts: [
      { name: 'Gulab jamun', note: 'Milk-solid dumplings soaked in rose-cardamom syrup.', wiki: 'Gulab jamun' },
      { name: 'Jalebi', note: 'Crisp spirals soaked in syrup.', wiki: 'Jalebi' },
    ],
    drinks: [
      { name: 'Lassi', note: 'Yoghurt drink, sweet or salted.', wiki: 'Lassi' },
      { name: 'Filter coffee', note: 'South Indian coffee with chicory, frothed between tumblers.', wiki: 'Indian filter coffee' },
    ],
    ingredients: ['Lentils', 'Basmati rice', 'Ghee', 'Turmeric', 'Cumin', 'Cardamom', 'Mustard seeds', 'Curry leaves', 'Paneer', 'Tamarind'],
    traditions: [
      { name: 'Thali', note: 'A platter of small bowls offering a balance of flavours in one meal.', wiki: 'Thali' },
      { name: 'Eating with the right hand', note: 'Common across the country, especially with rice and bread.' },
      { name: 'Langar', note: 'Free community kitchens at Sikh gurdwaras, open to all.', wiki: 'Langar (Sikhism)' },
    ],
    techniques: ['Tadka (tempering)', 'Tandoor baking', 'Dum (sealed slow cooking)', 'Fermentation', 'Bhuna (dry frying)'],
    regional: [
      { name: 'Punjab', note: 'Wheat breads, dairy and tandoor cooking.' },
      { name: 'Kerala', note: 'Coconut, seafood and curry leaves on the Malabar coast.' },
      { name: 'Bengal', note: 'Mustard oil, river fish and refined milk sweets.' },
    ],
  },
  culture: {
    intro: 'India’s culture is a mosaic of regions, languages and faiths, with deep classical traditions in dance, music and literature.',
    traditions: [
      { name: 'Rangoli', note: 'Colourful floor designs created at thresholds for festivals.', wiki: 'Rangoli' },
      { name: 'Yoga', note: 'An ancient practice of body and mind, inscribed by UNESCO.', wiki: 'Yoga' },
      { name: 'Mehndi', note: 'Henna patterns applied for weddings and festivals.', wiki: 'Mehndi' },
    ],
    etiquette: [
      'Use your right hand for eating, giving and receiving.',
      'Remove shoes before entering homes and places of worship.',
      'Dress modestly at religious sites; cover your head where asked.',
      'A gentle “namaste” with joined palms is a respectful greeting.',
    ],
    clothing: [
      { name: 'Sari', note: 'A draped garment, worn in dozens of regional styles.', wiki: 'Sari' },
      { name: 'Kurta', note: 'A long tunic worn across the subcontinent.', wiki: 'Kurta' },
    ],
    arts: [
      { name: 'Bharatanatyam', note: 'Classical dance from Tamil Nadu.', wiki: 'Bharatanatyam' },
      { name: 'Madhubani painting', note: 'Folk art from Bihar with dense natural motifs.', wiki: 'Madhubani art' },
    ],
    architecture: [
      { name: 'Mughal architecture', note: 'Domes, gardens and marble inlay, culminating in the Taj Mahal.', wiki: 'Mughal architecture' },
      { name: 'Dravidian temples', note: 'Towering gopurams of South India.', wiki: 'Dravidian architecture' },
    ],
    heritage:
      'India is the birthplace of Hinduism, Buddhism, Jainism and Sikhism, and is home to one of the world’s largest Muslim populations, as well as Christian, Parsi and Jewish communities with long histories.',
    celebrations: [
      { name: 'Diwali', note: 'The festival of lights, celebrated with lamps, sweets and family.', wiki: 'Diwali' },
      { name: 'Holi', note: 'The spring festival of colours.', wiki: 'Holi' },
      { name: 'Eid al-Fitr', note: 'Marks the end of Ramadan with prayers and shared meals.', wiki: 'Eid al-Fitr' },
    ],
    dailyLife:
      'Morning chai, crowded commuter trains, street vendors and extended families shape daily rhythms. Cricket is followed with near-universal passion.',
  },
  places: [
    { name: 'Varanasi', kind: 'Historic', note: 'One of the world’s oldest continuously inhabited cities, on the Ganges.', wiki: 'Varanasi' },
    { name: 'Jaipur', kind: 'City', note: 'Rajasthan’s pink city of palaces and bazaars.', wiki: 'Jaipur' },
    { name: 'Taj Mahal', kind: 'UNESCO', note: 'A white marble mausoleum in Agra.', wiki: 'Taj Mahal' },
    { name: 'Hampi', kind: 'UNESCO', note: 'Ruins of the Vijayanagara capital amid boulder landscapes.', wiki: 'Hampi' },
    { name: 'Kerala backwaters', kind: 'Nature', note: 'Lagoons and canals lined with palms.', wiki: 'Kerala backwaters' },
    { name: 'Ziro Valley', kind: 'Hidden gem', note: 'Rice fields and Apatani villages in Arunachal Pradesh.', wiki: 'Ziro' },
  ],
  experiences: [
    { name: 'Chandni Chowk', kind: 'Market', note: 'Old Delhi’s historic bazaar of spices, sweets and silver.', wiki: 'Chandni Chowk' },
    { name: 'Ganga aarti', kind: 'Ceremony', note: 'Evening fire ritual on the ghats of Varanasi.', wiki: 'Ganga aarti' },
    { name: 'Pushkar Camel Fair', kind: 'Festival', note: 'Livestock trading and festivities in Rajasthan.', season: 'Autumn', wiki: 'Pushkar Fair' },
    { name: 'Tea gardens of Darjeeling', kind: 'Nature', note: 'Walks through Himalayan estates.', wiki: 'Darjeeling tea' },
  ],
  history: [
    { period: 'c. 3300–1300 BCE', title: 'Indus Valley Civilisation', note: 'Planned cities such as Harappa and Mohenjo-daro.' },
    { period: 'c. 322–185 BCE', title: 'Maurya Empire', note: 'Ashoka spread Buddhism and edicts across the subcontinent.' },
    { period: '1526–1857', title: 'Mughal Empire', note: 'A period of great architecture, art and cuisine.' },
    { period: '1858–1947', title: 'British Raj', note: 'Colonial rule, ending with independence and partition in 1947.' },
    { period: '1947–today', title: 'Republic of India', note: 'The world’s most populous democracy.' },
  ],
  nature: {
    intro: 'From Himalayan peaks to tropical coasts, deserts and rainforests, India is one of the world’s most biodiverse countries.',
    highlights: [
      { name: 'Himalaya', note: 'Ladakh, Sikkim and Himachal Pradesh.', wiki: 'Himalayas' },
      { name: 'Western Ghats', note: 'Rainforest mountain range, a biodiversity hotspot.', wiki: 'Western Ghats' },
      { name: 'Thar Desert', note: 'Dunes and desert forts in Rajasthan.', wiki: 'Thar Desert' },
    ],
    wildlife: ['Bengal tiger', 'Asian elephant', 'Indian rhinoceros', 'Snow leopard'],
  },
  music: {
    intro: 'Classical traditions of Hindustani (north) and Carnatic (south) music sit alongside folk forms and the global reach of film songs.',
    genres: [
      { name: 'Hindustani classical', note: 'Improvised ragas over a rhythmic tala.', wiki: 'Hindustani classical music' },
      { name: 'Carnatic', note: 'South Indian classical music centred on composition.', wiki: 'Carnatic music' },
      { name: 'Qawwali', note: 'Sufi devotional singing.', wiki: 'Qawwali' },
    ],
    instruments: [
      { name: 'Sitar', note: 'Long-necked lute with sympathetic strings.', wiki: 'Sitar' },
      { name: 'Tabla', note: 'A pair of hand drums.', wiki: 'Tabla' },
      { name: 'Veena', note: 'An ancient plucked string instrument.', wiki: 'Veena' },
    ],
  },
  language: {
    intro: 'India recognises 22 scheduled languages. Hindi and English are used for official purposes nationally, while states have their own languages.',
    phrases: [
      { phrase: 'नमस्ते', say: 'namaste', meaning: 'Hello (Hindi)' },
      { phrase: 'धन्यवाद', say: 'dhanyavaad', meaning: 'Thank you (Hindi)' },
      { phrase: 'வணக்கம்', say: 'vanakkam', meaning: 'Hello (Tamil)' },
      { phrase: 'কেমন আছেন', say: 'kemon achhen', meaning: 'How are you? (Bengali)' },
    ],
    expression: { phrase: 'अतिथि देवो भव', say: 'atithi devo bhava', meaning: '“The guest is god” — a Sanskrit maxim of hospitality.' },
  },
  travel: {
    seasons: 'October to March is pleasant in most regions. The Himalaya are best from May to September; the monsoon arrives in June.',
    climate: 'Ranges from alpine to tropical; the monsoon brings heavy rain to much of the country.',
    transport: 'An extensive rail network, domestic flights and metro systems in major cities. Book trains in advance.',
    tips: ['Drink bottled or filtered water.', 'Agree on prices before rickshaw rides.', 'Expect strong regional differences in food and language.'],
    responsible: ['Choose community-run homestays in rural areas.', 'Avoid elephant rides and wildlife attractions that exploit animals.'],
  },
}
