import type { CountryEditorial } from './types'

export const mexico: CountryEditorial = {
  code: 'MEX',
  tagline: 'Maize, colour and memory — ancient civilisations alive in modern streets.',
  intro:
    'Heir to Olmec, Maya, Zapotec and Aztec civilisations and to centuries of mestizo culture, Mexico is a country of vivid markets, deep traditions and one of the world’s most celebrated cuisines.',
  heroWiki: 'Chichen Itza',
  food: {
    intro: 'Traditional Mexican cuisine — built on maize, beans and chili — is inscribed on UNESCO’s Intangible Cultural Heritage list, with the Michoacán model highlighted.',
    dishes: ['guacamole', 'chilaquiles-rojos', 'esquites'],
    streetFood: [
      { name: 'Tacos al pastor', note: 'Spit-roasted marinated meat, a legacy of Lebanese immigrants.', wiki: 'Al pastor' },
      { name: 'Tamales', note: 'Masa steamed in corn husks or banana leaves.', wiki: 'Tamale' },
      { name: 'Tlayudas', note: 'Large crisp Oaxacan tortillas with beans and cheese.', wiki: 'Tlayuda' },
    ],
    desserts: [
      { name: 'Churros', note: 'Fried dough with thick hot chocolate.', wiki: 'Churro' },
      { name: 'Pan de muerto', note: 'Sweet bread baked for the Day of the Dead.', wiki: 'Pan de muerto' },
    ],
    drinks: [
      { name: 'Agua de jamaica', note: 'Chilled hibiscus infusion.', wiki: 'Agua de jamaica' },
      { name: 'Champurrado', note: 'Thick chocolate drink made with masa.', wiki: 'Champurrado' },
      { name: 'Horchata', note: 'Sweet rice and cinnamon drink.', wiki: 'Horchata' },
    ],
    ingredients: ['Maize', 'Beans', 'Chilies', 'Tomatillos', 'Avocado', 'Cacao', 'Vanilla', 'Epazote', 'Squash'],
    traditions: [
      { name: 'Nixtamalisation', note: 'Cooking maize in lime water — a technique thousands of years old.', wiki: 'Nixtamalization' },
      { name: 'Comida', note: 'The main meal of the day, eaten mid-afternoon.' },
    ],
    techniques: ['Nixtamalisation', 'Comal toasting', 'Mole grinding', 'Barbacoa (pit cooking)', 'Steaming'],
    regional: [
      { name: 'Oaxaca', note: 'Land of the seven moles.' },
      { name: 'Yucatán', note: 'Achiote, sour orange and Maya cooking such as cochinita.' },
      { name: 'Puebla', note: 'Mole poblano and chiles en nogada.' },
    ],
  },
  culture: {
    intro: 'Family, community and a vibrant relationship with memory and ancestry run through Mexican life.',
    traditions: [
      { name: 'Día de Muertos', note: 'Honouring the dead with ofrendas, marigolds and food.', wiki: 'Day of the Dead' },
      { name: 'Voladores', note: 'The ritual ceremony of the flying men of Papantla.', wiki: 'Danza de los Voladores' },
    ],
    etiquette: ['Greet everyone when entering a room.', 'Use usted with elders.', 'Tip around 10–15% in restaurants.', 'Meals are social and unhurried.'],
    clothing: [
      { name: 'Huipil', note: 'Embroidered tunic of Indigenous women.', wiki: 'Huipil' },
      { name: 'Rebozo', note: 'A long woven shawl.', wiki: 'Rebozo' },
    ],
    arts: [
      { name: 'Muralism', note: 'Rivera, Orozco and Siqueiros painted Mexico’s story on public walls.', wiki: 'Mexican muralism' },
      { name: 'Talavera', note: 'Tin-glazed pottery from Puebla.', wiki: 'Talavera pottery' },
    ],
    architecture: [
      { name: 'Mesoamerican pyramids', note: 'Teotihuacan, Chichén Itzá and Palenque.', wiki: 'Mesoamerican pyramids' },
      { name: 'Colonial baroque', note: 'Ornate churches of Puebla and Oaxaca.', wiki: 'Mexican Baroque' },
    ],
    heritage: 'Catholicism is the largest faith and often blends with Indigenous traditions. Dozens of Indigenous peoples maintain their own languages and customs.',
    celebrations: [
      { name: 'Día de Muertos', note: '1–2 November.', wiki: 'Day of the Dead' },
      { name: 'Guelaguetza', note: 'Oaxaca’s July festival of regional dance.', wiki: 'Guelaguetza' },
      { name: 'Independence Day', note: 'The “Grito” on the night of 15 September.' },
    ],
    dailyLife: 'Street-corner breakfasts, a long afternoon comida, and evenings in plazas full of vendors and music.',
  },
  places: [
    { name: 'Mexico City', kind: 'City', note: 'Built on the Aztec capital Tenochtitlan.', wiki: 'Mexico City' },
    { name: 'Oaxaca', kind: 'City', note: 'Colonial streets and a vibrant food culture.', wiki: 'Oaxaca City' },
    { name: 'Teotihuacan', kind: 'UNESCO', note: 'The pyramids of the Sun and Moon.', wiki: 'Teotihuacan' },
    { name: 'Chichén Itzá', kind: 'Historic', note: 'A great Maya city in Yucatán.', wiki: 'Chichen Itza' },
    { name: 'Cenotes of Yucatán', kind: 'Nature', note: 'Limestone sinkholes of clear water.', wiki: 'Cenote' },
    { name: 'Real de Catorce', kind: 'Hidden gem', note: 'A former silver town in the desert.', wiki: 'Real de Catorce' },
  ],
  experiences: [
    { name: 'Mercado de la Merced', kind: 'Market', note: 'Mexico City’s great traditional market.', wiki: 'La Merced Market' },
    { name: 'Xochimilco trajineras', kind: 'Activity', note: 'Colourful boats on ancient canals.', wiki: 'Xochimilco' },
    { name: 'Día de Muertos in Pátzcuaro', kind: 'Festival', note: 'Candlelit vigils on Lake Pátzcuaro.', season: 'Early November' },
    { name: 'Monarch butterfly reserve', kind: 'Nature', note: 'Millions of monarchs overwinter in Michoacán.', season: 'Nov–Mar', wiki: 'Monarch Butterfly Biosphere Reserve' },
  ],
  history: [
    { period: 'c. 1200–400 BCE', title: 'Olmec', note: 'Often called the mother culture of Mesoamerica.' },
    { period: 'c. 250–900 CE', title: 'Classic Maya', note: 'City-states, astronomy and writing.' },
    { period: '1325–1521', title: 'Aztec Empire', note: 'Tenochtitlan grows into one of the largest cities in the world.' },
    { period: '1810–1821', title: 'Independence', note: 'From New Spain to an independent Mexico.' },
    { period: '1910–1920', title: 'Revolution', note: 'A decade that reshaped the nation.' },
  ],
  nature: {
    intro: 'Deserts, volcanoes, rainforests and two long coastlines make Mexico one of the world’s megadiverse countries.',
    highlights: [
      { name: 'Copper Canyon', note: 'Deeper in places than the Grand Canyon.', wiki: 'Copper Canyon' },
      { name: 'Popocatépetl', note: 'Active volcano near the capital.', wiki: 'Popocatépetl' },
      { name: 'Sian Ka’an', note: 'Wetlands and reefs on the Caribbean.', wiki: "Sian Ka'an" },
    ],
    wildlife: ['Jaguar', 'Axolotl', 'Monarch butterfly', 'Grey whale'],
  },
  music: {
    intro: 'Mariachi, son jarocho, norteño and banda — music for every celebration.',
    genres: [
      { name: 'Mariachi', note: 'Inscribed by UNESCO; from Jalisco.', wiki: 'Mariachi' },
      { name: 'Son jarocho', note: 'Veracruz’s folk music.', wiki: 'Son jarocho' },
      { name: 'Bolero', note: 'Romantic ballads.', wiki: 'Bolero' },
    ],
    instruments: [
      { name: 'Vihuela', note: 'Small five-string guitar.', wiki: 'Vihuela' },
      { name: 'Marimba', note: 'Wooden percussion, iconic in Chiapas.', wiki: 'Marimba' },
    ],
  },
  language: {
    intro: 'Spanish is spoken by most, and 68 Indigenous languages — including Nahuatl and Maya — are recognised as national languages.',
    phrases: [
      { phrase: '¡Hola!', meaning: 'Hello' },
      { phrase: 'Gracias', meaning: 'Thank you' },
      { phrase: '¡Provecho!', meaning: 'Enjoy your meal' },
      { phrase: 'Niltze', meaning: 'Hello (Nahuatl)' },
    ],
    expression: { phrase: 'Mi casa es su casa', meaning: '“My house is your house.”' },
  },
  travel: {
    seasons: 'November to April is dry and pleasant. The rainy season (June–October) brings green landscapes and afternoon storms.',
    climate: 'From desert north to tropical south; highland cities are mild year-round.',
    transport: 'Comfortable long-distance buses and domestic flights; metro in Mexico City.',
    tips: ['Carry cash for markets and street food.', 'Drink bottled or purified water.', 'Altitude in Mexico City is about 2,240 m.'],
    responsible: ['Use reef-safe sunscreen in cenotes and reefs.', 'Buy crafts directly from artisans.'],
  },
}

export const peru: CountryEditorial = {
  code: 'PER',
  tagline: 'Andes, Amazon and Pacific — the Inca heartland and a celebrated food nation.',
  intro:
    'From desert coast to Andean peaks and Amazon rainforest, Peru is the heartland of the Inca and one of the world’s most exciting places to eat.',
  heroWiki: 'Machu Picchu',
  food: {
    intro: 'Peruvian cuisine fuses Indigenous ingredients with Spanish, African, Chinese (chifa) and Japanese (Nikkei) influences.',
    dishes: ['ceviche', 'lomo-saltado', 'papa-a-la-huancaina'],
    streetFood: [
      { name: 'Anticuchos', note: 'Marinated beef-heart skewers.', wiki: 'Anticucho' },
      { name: 'Picarones', note: 'Sweet potato and squash doughnuts with syrup.', wiki: 'Picarones' },
      { name: 'Salchipapas', note: 'Fries with sausage and sauces.', wiki: 'Salchipapas' },
    ],
    desserts: [
      { name: 'Suspiro limeño', note: 'Dulce de leche topped with meringue.', wiki: 'Suspiro de limeña' },
      { name: 'Mazamorra morada', note: 'Purple corn pudding.', wiki: 'Mazamorra morada' },
    ],
    drinks: [
      { name: 'Chicha morada', note: 'Purple corn drink with pineapple and spices.', wiki: 'Chicha morada' },
      { name: 'Inca Kola', note: 'Golden soft drink, a national favourite.', wiki: 'Inca Kola' },
    ],
    ingredients: ['Potatoes', 'Ají amarillo', 'Quinoa', 'Purple corn', 'Lúcuma', 'Rocoto', 'Huacatay', 'Limes'],
    traditions: [
      { name: 'Pachamanca', note: 'Meat and tubers cooked with hot stones underground.', wiki: 'Pachamanca' },
      { name: 'Cevichería at lunch', note: 'Ceviche is traditionally a midday meal.' },
    ],
    techniques: ['Acid curing', 'Wok stir-frying', 'Earth-oven cooking', 'Freeze-drying (chuño)'],
    regional: [
      { name: 'Lima', note: 'Coastal seafood and a renowned restaurant scene.' },
      { name: 'Arequipa', note: 'Picanterías and rocoto relleno.' },
      { name: 'Amazon', note: 'Juane, river fish and tropical fruits.' },
    ],
  },
  culture: {
    intro: 'Andean traditions remain strong, with Quechua and Aymara communities, weaving and festivals shaping identity.',
    traditions: [
      { name: 'Weaving', note: 'Highland textiles with ancient patterns.', wiki: 'Textiles of the Andes' },
      { name: 'Pago a la tierra', note: 'Offerings to Pachamama, Mother Earth.', wiki: 'Pachamama' },
    ],
    etiquette: ['Ask before photographing people in highland villages.', 'Greet with a handshake or a cheek kiss among friends.', 'Small tips are appreciated.'],
    clothing: [
      { name: 'Poncho', note: 'Woven garment worn in the Andes.', wiki: 'Poncho' },
      { name: 'Chullo', note: 'Knitted hat with ear flaps.', wiki: 'Chullo' },
    ],
    arts: [
      { name: 'Retablos', note: 'Painted wooden boxes from Ayacucho.' },
      { name: 'Cusco School', note: 'Colonial religious painting with Andean elements.', wiki: 'Cusco School' },
    ],
    architecture: [
      { name: 'Inca stonework', note: 'Mortarless walls of fitted stone.', wiki: 'Inca architecture' },
      { name: 'Colonial Lima', note: 'Wooden balconies of the historic centre.', wiki: 'Historic Centre of Lima' },
    ],
    heritage: 'Catholicism is the majority faith and often blends with Andean beliefs, visible in festivals honouring both saints and Pachamama.',
    celebrations: [
      { name: 'Inti Raymi', note: 'The Inca festival of the sun, in Cusco on 24 June.', wiki: 'Inti Raymi' },
      { name: 'Virgen de la Candelaria', note: 'Dance festival in Puno, inscribed by UNESCO.', wiki: 'Fiesta de la Candelaria' },
    ],
    dailyLife: 'Markets at dawn, menú del día at lunch, football and family dinners.',
  },
  places: [
    { name: 'Cusco', kind: 'City', note: 'The former Inca capital.', wiki: 'Cusco' },
    { name: 'Lima', kind: 'City', note: 'A coastal capital on cliffs above the Pacific.', wiki: 'Lima' },
    { name: 'Machu Picchu', kind: 'UNESCO', note: 'The 15th-century Inca citadel.', wiki: 'Machu Picchu' },
    { name: 'Nazca Lines', kind: 'Historic', note: 'Giant geoglyphs in the desert.', wiki: 'Nazca Lines' },
    { name: 'Lake Titicaca', kind: 'Nature', note: 'High-altitude lake with floating Uros islands.', wiki: 'Lake Titicaca' },
    { name: 'Kuélap', kind: 'Hidden gem', note: 'A cloud-forest fortress of the Chachapoya.', wiki: 'Kuélap' },
  ],
  experiences: [
    { name: 'Mercado de San Pedro', kind: 'Market', note: 'Cusco’s central market.', wiki: 'San Pedro Market (Cusco)' },
    { name: 'Inca Trail', kind: 'Nature', note: 'Four days on foot to Machu Picchu.', wiki: 'Inca Trail to Machu Picchu' },
    { name: 'Inti Raymi', kind: 'Festival', note: 'Reenactment at Sacsayhuamán.', season: '24 June' },
    { name: 'Amazon lodge stay', kind: 'Nature', note: 'Rainforest near Puerto Maldonado or Iquitos.' },
  ],
  history: [
    { period: 'c. 3000 BCE', title: 'Caral', note: 'One of the oldest known cities in the Americas.' },
    { period: 'c. 100–800 CE', title: 'Moche & Nazca', note: 'Ceramics, irrigation and geoglyphs.' },
    { period: '1438–1533', title: 'Inca Empire', note: 'Tawantinsuyu, the largest empire in pre-Columbian America.' },
    { period: '1821', title: 'Independence', note: 'Declared in Lima.' },
  ],
  nature: {
    intro: 'Desert coast, the Andes and over half the country covered in Amazon rainforest.',
    highlights: [
      { name: 'Colca Canyon', note: 'Condors soaring over a deep canyon.', wiki: 'Colca Canyon' },
      { name: 'Huascarán', note: 'Peru’s highest peak and national park.', wiki: 'Huascarán National Park' },
      { name: 'Manú', note: 'A biodiversity hotspot from Andes to Amazon.', wiki: 'Manú National Park' },
    ],
    wildlife: ['Andean condor', 'Vicuña', 'Pink river dolphin', 'Spectacled bear'],
  },
  music: {
    intro: 'Andean huayno, Afro-Peruvian landó and criolla waltzes.',
    genres: [
      { name: 'Huayno', note: 'Andean folk music and dance.', wiki: 'Huayno' },
      { name: 'Afro-Peruvian music', note: 'Rhythms such as landó and festejo.', wiki: 'Afro-Peruvian music' },
    ],
    instruments: [
      { name: 'Cajón', note: 'Box drum of Afro-Peruvian origin.', wiki: 'Cajón' },
      { name: 'Charango', note: 'Small Andean lute.', wiki: 'Charango' },
      { name: 'Quena', note: 'Andean flute.', wiki: 'Quena' },
    ],
  },
  language: {
    intro: 'Spanish, Quechua and Aymara are official, along with many Amazonian languages in the regions where they are spoken.',
    phrases: [
      { phrase: 'Hola', meaning: 'Hello' },
      { phrase: 'Allillanchu', meaning: 'Hello / how are you? (Quechua)' },
      { phrase: 'Sulpayki', meaning: 'Thank you (Quechua)' },
      { phrase: '¡Buen provecho!', meaning: 'Enjoy your meal' },
    ],
    expression: { phrase: 'Ama sua, ama llulla, ama quella', meaning: 'Inca maxim: “Don’t steal, don’t lie, don’t be lazy.”' },
  },
  travel: {
    seasons: 'May to September is the dry season in the Andes — ideal for trekking. The coast is sunniest December–March.',
    climate: 'Arid coast, cold highlands and humid Amazon.',
    transport: 'Domestic flights save time; long-distance buses and scenic trains to Machu Picchu and Titicaca.',
    tips: ['Acclimatise in Cusco before hiking.', 'Book Machu Picchu and Inca Trail permits well ahead.', 'Carry layers for altitude.'],
    responsible: ['Use licensed operators who treat porters fairly.', 'Buy textiles from community cooperatives.'],
  },
}
