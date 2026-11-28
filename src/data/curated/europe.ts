import type { CountryEditorial } from './types'

export const italy: CountryEditorial = {
  code: 'ITA',
  tagline: 'Piazzas, regional kitchens and two thousand years of art in everyday life.',
  intro:
    'A peninsula of fiercely distinct regions, united only in 1861, where every town has its own dialect, its own pasta shape and its own saint’s day.',
  heroWiki: 'Amalfi Coast',
  food: {
    intro:
      'Italian cooking is regional above all — butter and rice in the north, olive oil and durum wheat in the south. Few ingredients, chosen with care, are the rule.',
    dishes: ['pizza-margherita', 'cacio-e-pepe', 'tiramisu'],
    streetFood: [
      { name: 'Arancini', note: 'Fried rice balls from Sicily, filled with ragù or cheese.', wiki: 'Arancini' },
      { name: 'Supplì', note: 'Rome’s rice croquettes with a molten mozzarella heart.', wiki: 'Supplì' },
      { name: 'Focaccia', note: 'Olive-oil flatbread, iconic in Liguria.', wiki: 'Focaccia' },
    ],
    desserts: [
      { name: 'Gelato', note: 'Denser and silkier than ice cream, made fresh daily.', wiki: 'Gelato' },
      { name: 'Cannoli', note: 'Sicilian pastry tubes filled with sweet ricotta.', wiki: 'Cannoli' },
    ],
    drinks: [
      { name: 'Espresso', note: 'Drunk standing at the bar, quickly.', wiki: 'Espresso' },
      { name: 'Chinotto', note: 'Bittersweet citrus soda.', wiki: 'Chinotto' },
    ],
    ingredients: ['Olive oil', 'Durum wheat', 'Tomatoes', 'Parmigiano Reggiano', 'Pecorino', 'Basil', 'Garlic', 'Lemons', 'Truffles'],
    traditions: [
      { name: 'Sunday lunch', note: 'Long family meals with antipasto, primo, secondo and dolce.' },
      { name: 'Aperitivo', note: 'Early-evening drinks with small bites.', wiki: 'Aperitif and digestif' },
      { name: 'The Mediterranean diet', note: 'Recognised by UNESCO as intangible heritage, shared with other Mediterranean countries.', wiki: 'Mediterranean diet' },
    ],
    techniques: ['Fresh pasta making', 'Slow braising', 'Risotto (mantecatura)', 'Curing', 'Wood-fired baking'],
    regional: [
      { name: 'Emilia-Romagna', note: 'Parmigiano, balsamic vinegar and egg pasta.' },
      { name: 'Sicily', note: 'Arab, Greek and Spanish influences — citrus, almonds, saffron.' },
      { name: 'Piedmont', note: 'Truffles, hazelnuts and rich northern cooking.' },
    ],
  },
  culture: {
    intro: 'Italian life is lived in public: in piazzas, cafés and on the evening passeggiata.',
    traditions: [
      { name: 'Passeggiata', note: 'The early-evening stroll through town.', wiki: 'Passeggiata' },
      { name: 'Opera', note: 'Born in Italy around 1600, Italian opera singing is inscribed by UNESCO.', wiki: 'Opera' },
    ],
    etiquette: [
      'Cappuccino is generally a morning drink.',
      'Cover shoulders and knees in churches.',
      'Greet shopkeepers when entering — “buongiorno”.',
      'Bread is for the meal, not for dipping in oil before it.',
    ],
    clothing: [{ name: 'Sartorial tailoring', note: 'Naples and Milan are known for tailoring traditions.', wiki: 'Neapolitan tailoring' }],
    arts: [
      { name: 'Renaissance painting', note: 'Florence, Rome and Venice gave the world Leonardo, Michelangelo and Titian.', wiki: 'Italian Renaissance painting' },
      { name: 'Commedia dell’arte', note: 'Masked improvised theatre.', wiki: "Commedia dell'arte" },
    ],
    architecture: [
      { name: 'Roman architecture', note: 'Arches, domes and concrete — the Pantheon still stands.', wiki: 'Ancient Roman architecture' },
      { name: 'Trulli', note: 'Conical stone houses of Puglia.', wiki: 'Trullo' },
    ],
    heritage: 'Italy has the most UNESCO World Heritage Sites of any country. Catholic tradition has shaped its calendar, art and festivals.',
    celebrations: [
      { name: 'Carnevale di Venezia', note: 'Masks and costumes before Lent.', wiki: 'Carnival of Venice' },
      { name: 'Palio di Siena', note: 'A bareback horse race around the Piazza del Campo.', wiki: 'Palio di Siena' },
      { name: 'Ferragosto', note: 'Mid-August holiday when cities empty for the coast.', wiki: 'Ferragosto' },
    ],
    dailyLife: 'A quick espresso at the bar, a long lunch, the afternoon pause in smaller towns, and dinner rarely before eight.',
  },
  places: [
    { name: 'Rome', kind: 'City', note: 'Layers of ancient, medieval and baroque city.', wiki: 'Rome' },
    { name: 'Florence', kind: 'City', note: 'Cradle of the Renaissance.', wiki: 'Florence' },
    { name: 'Pompeii', kind: 'UNESCO', note: 'A Roman city preserved by Vesuvius in 79 CE.', wiki: 'Pompeii' },
    { name: 'Cinque Terre', kind: 'Village', note: 'Five colourful villages on the Ligurian cliffs.', wiki: 'Cinque Terre' },
    { name: 'Dolomites', kind: 'Nature', note: 'Pale limestone peaks in the north.', wiki: 'Dolomites' },
    { name: 'Matera', kind: 'Hidden gem', note: 'Cave dwellings (sassi) carved into a ravine.', wiki: 'Matera' },
  ],
  experiences: [
    { name: 'Mercato di Porta Palazzo', kind: 'Market', note: 'One of Europe’s largest open-air markets, in Turin.', wiki: 'Porta Palazzo' },
    { name: 'Pasta-making in Bologna', kind: 'Food', note: 'Learn tagliatelle and tortellini with a sfoglina.' },
    { name: 'Infiorata', kind: 'Festival', note: 'Streets carpeted with flower-petal art.', season: 'Corpus Domini', wiki: 'Infiorata' },
    { name: 'Hiking the Path of the Gods', kind: 'Nature', note: 'High above the Amalfi Coast.', wiki: 'Path of the Gods' },
  ],
  history: [
    { period: '8th c. BCE–476 CE', title: 'Ancient Rome', note: 'From city-state to an empire spanning the Mediterranean.' },
    { period: '14th–16th c.', title: 'Renaissance', note: 'A rebirth of art, science and humanism, centred in Florence.' },
    { period: '1861', title: 'Unification', note: 'The Risorgimento joined the states into a Kingdom of Italy.' },
    { period: '1946–today', title: 'Italian Republic', note: 'A founding member of the European Communities.' },
  ],
  nature: {
    intro: 'Alps, Apennines, volcanoes and some 7,500 km of coastline.',
    highlights: [
      { name: 'Lake Como', note: 'A glacial lake framed by mountains.', wiki: 'Lake Como' },
      { name: 'Mount Etna', note: 'Europe’s most active volcano.', wiki: 'Mount Etna' },
      { name: 'Gran Paradiso', note: 'Italy’s oldest national park.', wiki: 'Gran Paradiso National Park' },
    ],
    wildlife: ['Alpine ibex', 'Marsican brown bear', 'Italian wolf', 'Fin whale'],
  },
  music: {
    intro: 'From opera to canzone napoletana and cantautori, music runs through Italian life.',
    genres: [
      { name: 'Opera', note: 'Verdi, Puccini and Rossini remain world favourites.', wiki: 'Italian opera' },
      { name: 'Canzone napoletana', note: 'Neapolitan song — “O sole mio”.', wiki: 'Canzone napoletana' },
      { name: 'Tarantella', note: 'Fast folk dance music from the south.', wiki: 'Tarantella' },
    ],
    instruments: [
      { name: 'Violin', note: 'Perfected by the luthiers of Cremona.', wiki: 'Cremona' },
      { name: 'Mandolin', note: 'Associated with Naples.', wiki: 'Mandolin' },
    ],
  },
  language: {
    intro: 'Italian descends from Latin; regional languages such as Neapolitan, Sicilian and Venetian are still spoken.',
    phrases: [
      { phrase: 'Buongiorno', meaning: 'Good morning' },
      { phrase: 'Grazie mille', meaning: 'Thanks a lot' },
      { phrase: 'Permesso?', meaning: 'May I? (when entering or passing)' },
      { phrase: 'Buon appetito', meaning: 'Enjoy your meal' },
    ],
    expression: { phrase: 'Il dolce far niente', meaning: '“The sweetness of doing nothing.”' },
  },
  travel: {
    seasons: 'April–June and September–October are ideal. August is hot and busy on the coast.',
    climate: 'Mediterranean in the south and on the coasts; continental in the north.',
    transport: 'Fast trains link major cities; regional trains and buses reach smaller towns.',
    tips: ['Validate regional train tickets before boarding.', 'Many museums close on Mondays.', 'A coperto (cover charge) is normal.'],
    responsible: ['Visit Venice and Cinque Terre outside peak hours.', 'Stay in agriturismi to support rural communities.'],
  },
}

export const netherlands: CountryEditorial = {
  code: 'NLD',
  tagline: 'Water, light and bicycles — a low country that built its own land.',
  intro:
    'A small, flat and densely populated country where about a quarter of the land lies below sea level, shaped by centuries of dikes, polders and trade.',
  heroWiki: 'Kinderdijk',
  food: {
    intro: 'Dutch food is hearty and practical — bread with cheese at lunch, stamppot in winter — with strong Indonesian and Surinamese influences.',
    dishes: ['stamppot-boerenkool', 'poffertjes'],
    streetFood: [
      { name: 'Haring', note: 'Raw herring with onion, from a fish stall.', wiki: 'Soused herring' },
      { name: 'Kibbeling', note: 'Battered chunks of white fish with garlic sauce.', wiki: 'Kibbeling' },
      { name: 'Patat', note: 'Thick fries with mayonnaise.', wiki: 'French fries' },
    ],
    desserts: [
      { name: 'Stroopwafel', note: 'Thin waffles with caramel syrup, from Gouda.', wiki: 'Stroopwafel' },
      { name: 'Oliebollen', note: 'Fried dough balls eaten on New Year’s Eve.', wiki: 'Oliebol' },
    ],
    drinks: [
      { name: 'Koffie', note: 'Coffee, usually served with a biscuit.', wiki: 'Coffee' },
      { name: 'Chocomel', note: 'Chocolate milk, a national favourite.', wiki: 'Chocomel' },
    ],
    ingredients: ['Gouda', 'Potatoes', 'Kale', 'Herring', 'Butter', 'Hagelslag', 'Speculaas spices'],
    traditions: [
      { name: 'Rijsttafel', note: 'An array of Indonesian dishes, a legacy of colonial history.', wiki: 'Rijsttafel' },
      { name: 'Broodje', note: 'A simple sandwich lunch, often eaten at the desk.' },
    ],
    techniques: ['Mashing', 'Cheese-making', 'Brining', 'Baking'],
    regional: [
      { name: 'Limburg', note: 'Vlaai (fruit tarts) and Burgundian generosity.' },
      { name: 'Zeeland', note: 'Mussels and oysters from the delta.' },
    ],
  },
  culture: {
    intro: 'Directness, egalitarianism and consensus-building (the “polder model”) are central to Dutch culture.',
    traditions: [
      { name: 'Cycling', note: 'There are more bicycles than people.', wiki: 'Cycling in the Netherlands' },
      { name: 'Gezelligheid', note: 'A cosy, convivial atmosphere — a word with no exact translation.', wiki: 'Gezelligheid' },
    ],
    etiquette: ['Be punctual.', 'Directness is not rudeness.', 'Don’t walk in bike lanes.', 'Congratulate the whole family at birthdays.'],
    clothing: [{ name: 'Klompen', note: 'Wooden clogs, still used in farming.', wiki: 'Clog' }],
    arts: [
      { name: 'Dutch Golden Age painting', note: 'Rembrandt, Vermeer and Frans Hals.', wiki: 'Dutch Golden Age painting' },
      { name: 'De Stijl', note: 'Mondrian’s movement of primary colours and grids.', wiki: 'De Stijl' },
    ],
    architecture: [
      { name: 'Canal houses', note: 'Narrow gabled houses of Amsterdam.', wiki: 'Canal house' },
      { name: 'Windmills', note: 'Used to pump water and grind grain.', wiki: 'Windmill' },
    ],
    heritage: 'Historically shaped by Protestant and Catholic traditions, the Netherlands is today one of Europe’s most secular and pluralistic societies.',
    celebrations: [
      { name: 'Koningsdag', note: 'King’s Day on 27 April — orange, street markets and music.', wiki: "King's Day (Netherlands)" },
      { name: 'Sinterklaas', note: 'Gift-giving on 5 December.', wiki: 'Sinterklaas' },
      { name: 'Keti Koti', note: 'Commemoration of the abolition of slavery, on 1 July.', wiki: 'Keti Koti' },
    ],
    dailyLife: 'Cycling to work, a bread lunch, an early dinner around six and an emphasis on work-life balance.',
  },
  places: [
    { name: 'Amsterdam', kind: 'City', note: 'Concentric 17th-century canals.', wiki: 'Amsterdam' },
    { name: 'Rotterdam', kind: 'City', note: 'Bold modern architecture and Europe’s largest port.', wiki: 'Rotterdam' },
    { name: 'Kinderdijk', kind: 'UNESCO', note: 'Nineteen windmills along the polders.', wiki: 'Kinderdijk' },
    { name: 'Giethoorn', kind: 'Village', note: 'A village of canals and thatched farms.', wiki: 'Giethoorn' },
    { name: 'Wadden Sea', kind: 'Nature', note: 'Tidal flats and islands.', wiki: 'Wadden Sea' },
    { name: 'Thorn', kind: 'Hidden gem', note: 'The white village of Limburg.', wiki: 'Thorn, Netherlands' },
  ],
  experiences: [
    { name: 'Albert Cuyp Market', kind: 'Market', note: 'Amsterdam’s busiest street market.', wiki: 'Albert Cuyp Market' },
    { name: 'Wadlopen', kind: 'Nature', note: 'Mudflat hiking at low tide with a guide.', wiki: 'Mudflat hiking' },
    { name: 'Bulb fields', kind: 'Nature', note: 'Tulip fields in bloom.', season: 'April', wiki: 'Keukenhof' },
    { name: 'Gouda cheese market', kind: 'Market', note: 'Traditional cheese trading on summer Thursdays.', season: 'Summer' },
  ],
  history: [
    { period: '1568–1648', title: 'Eighty Years’ War', note: 'Revolt against Spanish rule leading to independence.' },
    { period: '17th c.', title: 'Golden Age', note: 'A global trading power and a flowering of art and science.' },
    { period: '1815', title: 'Kingdom of the Netherlands', note: 'The monarchy is established.' },
    { period: '1953–1997', title: 'Delta Works', note: 'Massive flood defences built after the North Sea flood.' },
  ],
  nature: {
    intro: 'Flat polders, dunes, rivers and a tidal sea, carefully managed against flooding.',
    highlights: [
      { name: 'Hoge Veluwe', note: 'Heath, forest and drifting sand.', wiki: 'Hoge Veluwe National Park' },
      { name: 'Biesbosch', note: 'Freshwater tidal creeks.', wiki: 'Biesbosch National Park' },
    ],
    wildlife: ['Harbour seal', 'White stork', 'Spoonbill', 'Red deer'],
  },
  music: {
    intro: 'From carillons and street organs to a world-leading electronic dance scene.',
    genres: [
      { name: 'Electronic dance music', note: 'Home of ADE and many globally known DJs.', wiki: 'Amsterdam Dance Event' },
      { name: 'Levenslied', note: 'Sentimental songs of everyday life.', wiki: 'Levenslied' },
    ],
    instruments: [
      { name: 'Street organ', note: 'Ornate barrel organs in city streets.', wiki: 'Dutch street organ' },
      { name: 'Carillon', note: 'Tower bells played from a keyboard.', wiki: 'Carillon' },
    ],
  },
  language: {
    intro: 'Dutch is the national language; Frisian is co-official in Friesland. English is very widely spoken.',
    phrases: [
      { phrase: 'Hallo / Goedendag', meaning: 'Hello' },
      { phrase: 'Dank je wel', meaning: 'Thank you' },
      { phrase: 'Eet smakelijk', meaning: 'Enjoy your meal' },
      { phrase: 'Lekker!', meaning: 'Tasty / nice — used for almost anything good' },
    ],
    expression: { phrase: 'Doe maar normaal, dan doe je al gek genoeg', meaning: '“Just act normal, that’s crazy enough.”' },
  },
  travel: {
    seasons: 'April–May for tulips; June–September for long, light evenings.',
    climate: 'Mild maritime with frequent rain and wind year-round.',
    transport: 'Excellent trains and public transport; bikes can be rented everywhere.',
    tips: ['Tap in and out with a bank card on public transport.', 'Many shops accept only cards.', 'Watch for cyclists.'],
    responsible: ['Explore beyond central Amsterdam.', 'Respect residential neighbourhoods and quiet hours.'],
  },
}
