import type { CountryEditorial } from './types'

export const morocco: CountryEditorial = {
  code: 'MAR',
  tagline: 'Medinas, mountains and the Sahara — where Amazigh, Arab and Andalusian worlds meet.',
  intro:
    'Between the Atlantic, the Mediterranean and the Sahara, Morocco weaves Amazigh, Arab, Andalusian and African influences into a culture of hospitality, craft and remarkable food.',
  heroWiki: 'Chefchaouen',
  food: {
    intro: 'Moroccan cooking balances sweet and savoury, slow braises and fragrant spice blends like ras el hanout. Couscous is traditionally shared on Fridays.',
    dishes: ['chicken-tagine-preserved-lemon', 'harira', 'moroccan-mint-tea'],
    streetFood: [
      { name: 'Msemen', note: 'Flaky square pancakes, eaten with honey or amlou.', wiki: 'Msemen' },
      { name: 'Sfenj', note: 'Light ring doughnuts sold at breakfast.', wiki: 'Sfenj' },
      { name: 'Babbouche', note: 'Snail soup, a spicy winter street favourite.' },
    ],
    desserts: [
      { name: 'Chebakia', note: 'Sesame-honey flower pastries made for Ramadan.', wiki: 'Chebakia' },
      { name: 'Kaab el ghazal', note: '“Gazelle horns” filled with almond paste.', wiki: 'Kaab el ghazal' },
    ],
    drinks: [
      { name: 'Atay', note: 'Mint tea, the gesture of welcome.', wiki: 'Maghrebi mint tea' },
      { name: 'Avocado smoothie', note: 'A thick avocado-milk drink from juice bars.' },
    ],
    ingredients: ['Preserved lemons', 'Olives', 'Argan oil', 'Saffron', 'Ras el hanout', 'Couscous', 'Dates', 'Almonds', 'Smen'],
    traditions: [
      { name: 'Friday couscous', note: 'Shared after the Friday midday prayer.', wiki: 'Couscous' },
      { name: 'Communal bread', note: 'Many neighbourhoods still use the shared ferran (oven).' },
      { name: 'Iftar', note: 'Breaking the fast during Ramadan with harira, dates and sweets.' },
    ],
    techniques: ['Tagine braising', 'Steaming couscous', 'Preserving', 'Mechoui (pit roasting)', 'Spice blending'],
    regional: [
      { name: 'Fez', note: 'Refined dishes such as pastilla.' },
      { name: 'Marrakesh', note: 'Tanjia — meat slow-cooked in urns in the hammam embers.' },
      { name: 'Coast', note: 'Grilled sardines and fish chermoula.' },
    ],
  },
  culture: {
    intro: 'Hospitality is central: guests are welcomed with tea, and meals are shared from a single dish.',
    traditions: [
      { name: 'Hammam', note: 'Public steam baths, a weekly ritual.', wiki: 'Hammam' },
      { name: 'Gnawa', note: 'Spiritual music and ritual with sub-Saharan roots.', wiki: 'Gnawa' },
    ],
    etiquette: ['Eat with your right hand from the side of the dish in front of you.', 'Dress modestly, particularly in rural areas.', 'Ask before photographing people.', 'Bargaining is expected in souks — politely.'],
    clothing: [
      { name: 'Djellaba', note: 'A long hooded robe for men and women.', wiki: 'Djellaba' },
      { name: 'Kaftan', note: 'Elaborately embroidered for celebrations.', wiki: 'Kaftan' },
    ],
    arts: [
      { name: 'Zellige', note: 'Geometric mosaic tilework.', wiki: 'Zellij' },
      { name: 'Amazigh rugs', note: 'Hand-woven rugs with symbolic patterns.', wiki: 'Moroccan rugs' },
    ],
    architecture: [
      { name: 'Riads', note: 'Inward-facing houses around garden courtyards.', wiki: 'Riad' },
      { name: 'Kasbahs', note: 'Earthen fortresses of the south.', wiki: 'Kasbah' },
    ],
    heritage: 'Islam is the predominant faith and shapes daily rhythms and the calendar. Morocco also has a long-standing Jewish heritage, visible in mellahs and synagogues.',
    celebrations: [
      { name: 'Eid al-Adha', note: 'Celebrated with family and a festive meal.', wiki: 'Eid al-Adha' },
      { name: 'Imilchil Marriage Festival', note: 'A gathering of Amazigh tribes in the Atlas.', wiki: 'Imilchil' },
      { name: 'Yennayer', note: 'Amazigh New Year, a national holiday since 2024.', wiki: 'Yennayer' },
    ],
    dailyLife: 'Mornings at the café, afternoons in the souk, family dinners late into the evening, and the call to prayer marking the day.',
  },
  places: [
    { name: 'Marrakesh', kind: 'City', note: 'The red city and Jemaa el-Fnaa square.', wiki: 'Marrakesh' },
    { name: 'Fez el Bali', kind: 'UNESCO', note: 'A car-free medieval medina.', wiki: 'Fes el Bali' },
    { name: 'Chefchaouen', kind: 'Village', note: 'Blue-washed lanes in the Rif.', wiki: 'Chefchaouen' },
    { name: 'Aït Benhaddou', kind: 'Historic', note: 'A fortified ksar of earthen buildings.', wiki: 'Aït Benhaddou' },
    { name: 'Merzouga', kind: 'Nature', note: 'The dunes of Erg Chebbi.', wiki: 'Merzouga' },
    { name: 'Essaouira', kind: 'Hidden gem', note: 'Windswept Atlantic port with a relaxed medina.', wiki: 'Essaouira' },
  ],
  experiences: [
    { name: 'Souks of Marrakesh', kind: 'Market', note: 'Lanes of spices, leather and lamps.', wiki: 'Souk' },
    { name: 'Night in the Sahara', kind: 'Nature', note: 'Camp under the stars in Erg Chebbi.' },
    { name: 'Rose Festival', kind: 'Festival', note: 'Celebrating the harvest in Kelaat M’Gouna.', season: 'May' },
    { name: 'Hammam ritual', kind: 'Ceremony', note: 'Black soap, kessa glove and steam.' },
  ],
  history: [
    { period: 'Antiquity', title: 'Mauretania & Volubilis', note: 'Amazigh kingdoms and Roman settlement.' },
    { period: '8th c.', title: 'Idrisid dynasty', note: 'Founding of Fez and the spread of Islam.' },
    { period: '11th–13th c.', title: 'Almoravids & Almohads', note: 'Empires reaching into al-Andalus.' },
    { period: '1912–1956', title: 'Protectorate', note: 'French and Spanish rule, ending with independence in 1956.' },
  ],
  nature: {
    intro: 'Snow-capped Atlas peaks, Atlantic beaches, oases and the edge of the Sahara.',
    highlights: [
      { name: 'Toubkal', note: 'North Africa’s highest peak.', wiki: 'Toubkal' },
      { name: 'Todra Gorge', note: 'Sheer canyon walls.', wiki: 'Todgha Gorge' },
      { name: 'Ouzoud Falls', note: 'Waterfalls in the Middle Atlas.', wiki: 'Ouzoud Falls' },
    ],
    wildlife: ['Barbary macaque', 'Fennec fox', 'Northern bald ibis', 'Dromedary'],
  },
  music: {
    intro: 'Andalusian classical music, Gnawa trance, Amazigh folk and chaabi fill weddings and festivals.',
    genres: [
      { name: 'Gnawa', note: 'Hypnotic guembri bass and krakeb castanets.', wiki: 'Gnawa music' },
      { name: 'Andalusian classical', note: 'Brought by refugees from al-Andalus.', wiki: 'Andalusi classical music' },
      { name: 'Chaabi', note: 'Popular music for celebrations.', wiki: 'Moroccan chaabi' },
    ],
    instruments: [
      { name: 'Guembri', note: 'Three-stringed bass lute.', wiki: 'Sintir' },
      { name: 'Oud', note: 'Short-necked lute.', wiki: 'Oud' },
      { name: 'Bendir', note: 'Frame drum.', wiki: 'Bendir' },
    ],
  },
  language: {
    intro: 'Arabic and Tamazight are official. Darija (Moroccan Arabic) is spoken daily, with French widely used.',
    phrases: [
      { phrase: 'السلام عليكم', say: 'salam alaikum', meaning: 'Peace be upon you — hello' },
      { phrase: 'شكرا', say: 'shukran', meaning: 'Thank you' },
      { phrase: 'Azul', meaning: 'Hello (Tamazight)' },
      { phrase: 'بسلامة', say: 'bslama', meaning: 'Goodbye' },
    ],
    expression: { phrase: 'Inshallah', meaning: '“God willing” — said of anything planned for the future.' },
  },
  travel: {
    seasons: 'Spring (March–May) and autumn (September–November). Desert nights are cold in winter.',
    climate: 'Mediterranean in the north, arid in the south, alpine in the Atlas.',
    transport: 'Trains link the main cities, including the high-speed line from Tangier to Casablanca. Grand taxis and buses reach the rest.',
    tips: ['Carry small change for tips and souks.', 'Respect fasting hours during Ramadan.', 'Friday afternoons are quieter.'],
    responsible: ['Buy crafts from cooperatives — argan and weaving are often women-led.', 'Use licensed guides in medinas and mountains.'],
  },
}

export const turkey: CountryEditorial = {
  code: 'TUR',
  tagline: 'Two continents, one table — bazaars, mosques and the long Turkish breakfast.',
  intro:
    'Straddling Europe and Asia, Türkiye holds layers of Hittite, Greek, Roman, Byzantine, Seljuk and Ottoman history, and one of the world’s great culinary traditions.',
  heroWiki: 'Cappadocia',
  food: {
    intro: 'Turkish cuisine draws on Ottoman palace kitchens and Anatolian village cooking — kebabs, mezes, olive-oil vegetables and pastries.',
    dishes: ['menemen', 'mercimek-corbasi'],
    streetFood: [
      { name: 'Simit', note: 'Sesame-crusted bread rings.', wiki: 'Simit' },
      { name: 'Balık ekmek', note: 'Grilled fish sandwiches by the Bosphorus.', wiki: 'Balık ekmek' },
      { name: 'Midye dolma', note: 'Mussels stuffed with spiced rice.', wiki: 'Midye dolma' },
    ],
    desserts: [
      { name: 'Baklava', note: 'Layers of filo, pistachio and syrup; Gaziantep’s is famous.', wiki: 'Baklava' },
      { name: 'Künefe', note: 'Shredded pastry with molten cheese.', wiki: 'Kanafeh' },
    ],
    drinks: [
      { name: 'Çay', note: 'Black tea in tulip glasses, all day long.', wiki: 'Turkish tea' },
      { name: 'Turkish coffee', note: 'Inscribed by UNESCO; served with water and lokum.', wiki: 'Turkish coffee' },
      { name: 'Ayran', note: 'Salted yoghurt drink.', wiki: 'Ayran' },
    ],
    ingredients: ['Yoghurt', 'Bulgur', 'Pul biber', 'Sumac', 'Pistachios', 'Aubergine', 'Olive oil', 'Lentils', 'Pomegranate molasses'],
    traditions: [
      { name: 'Kahvaltı', note: 'The lavish Turkish breakfast spread.', wiki: 'Turkish breakfast' },
      { name: 'Meze', note: 'Small plates shared slowly at the table.', wiki: 'Meze' },
    ],
    techniques: ['Charcoal grilling', 'Filo layering', 'Stuffing (dolma)', 'Olive-oil braising (zeytinyağlı)'],
    regional: [
      { name: 'Gaziantep', note: 'A UNESCO City of Gastronomy, famed for baklava and kebabs.' },
      { name: 'Black Sea', note: 'Anchovies, corn bread and hazelnuts.' },
      { name: 'Aegean', note: 'Wild greens and olive oil.' },
    ],
  },
  culture: {
    intro: 'Hospitality (misafirperverlik) and family life are central, with tea offered at every encounter.',
    traditions: [
      { name: 'Hamam', note: 'The Turkish bath.', wiki: 'Turkish bath' },
      { name: 'Nazar', note: 'The blue eye amulet against envy.', wiki: 'Nazar (amulet)' },
    ],
    etiquette: ['Remove shoes in homes and mosques.', 'Accept offered tea — it is a gesture of welcome.', 'Women cover their hair in mosques.', 'Elders are greeted first.'],
    clothing: [{ name: 'Yemeni', note: 'Hand-printed headscarves of Anatolia.' }],
    arts: [
      { name: 'Ebru', note: 'Paper marbling.', wiki: 'Paper marbling' },
      { name: 'İznik ceramics', note: 'Cobalt and tomato-red tiles.', wiki: 'İznik pottery' },
    ],
    architecture: [
      { name: 'Ottoman mosques', note: 'Mimar Sinan’s domes define Istanbul’s skyline.', wiki: 'Mimar Sinan' },
      { name: 'Caravanserais', note: 'Seljuk inns along the Silk Road.', wiki: 'Caravanserai' },
    ],
    heritage: 'Most of the population is Muslim, and the country is constitutionally secular. Historic Christian and Jewish communities have left churches and synagogues across Anatolia.',
    celebrations: [
      { name: 'Ramazan Bayramı', note: 'Eid at the end of Ramadan, with sweets for visitors.', wiki: 'Eid al-Fitr' },
      { name: 'Hıdırellez', note: 'Spring festival on 6 May.', wiki: 'Hıdırellez' },
    ],
    dailyLife: 'Long breakfasts at weekends, endless çay, crowded ferries and backgammon (tavla) in tea gardens.',
  },
  places: [
    { name: 'Istanbul', kind: 'City', note: 'A city on two continents.', wiki: 'Istanbul' },
    { name: 'Cappadocia', kind: 'UNESCO', note: 'Fairy chimneys, cave churches and balloons.', wiki: 'Cappadocia' },
    { name: 'Ephesus', kind: 'Historic', note: 'One of the great cities of the Roman world.', wiki: 'Ephesus' },
    { name: 'Pamukkale', kind: 'Nature', note: 'White travertine terraces.', wiki: 'Pamukkale' },
    { name: 'Mardin', kind: 'Hidden gem', note: 'Honey-coloured stone above the Mesopotamian plain.', wiki: 'Mardin' },
    { name: 'Şirince', kind: 'Village', note: 'Hillside village near Ephesus.', wiki: 'Şirince' },
  ],
  experiences: [
    { name: 'Grand Bazaar', kind: 'Market', note: 'One of the oldest covered markets in the world.', wiki: 'Grand Bazaar, Istanbul' },
    { name: 'Bosphorus ferry', kind: 'Activity', note: 'Cross between Europe and Asia for the price of a tram ticket.' },
    { name: 'Sema ceremony', kind: 'Ceremony', note: 'Whirling dervishes of the Mevlevi order.', wiki: 'Sema' },
    { name: 'Lycian Way', kind: 'Nature', note: 'Coastal hiking trail on the Mediterranean.', wiki: 'Lycian Way' },
  ],
  history: [
    { period: 'c. 9500 BCE', title: 'Göbekli Tepe', note: 'Among the oldest known monumental structures.' },
    { period: '330–1453', title: 'Byzantine Empire', note: 'Constantinople as capital of the Eastern Roman Empire.' },
    { period: '1299–1922', title: 'Ottoman Empire', note: 'A vast multi-ethnic empire spanning three continents.' },
    { period: '1923', title: 'Republic of Türkiye', note: 'Founded under Mustafa Kemal Atatürk.' },
  ],
  nature: {
    intro: 'From Mediterranean coves to the high Anatolian plateau and the green Black Sea mountains.',
    highlights: [
      { name: 'Mount Ararat', note: 'The country’s highest peak.', wiki: 'Mount Ararat' },
      { name: 'Kaçkar Mountains', note: 'Alpine meadows above the Black Sea.', wiki: 'Kaçkar Mountains' },
    ],
    wildlife: ['Loggerhead turtle', 'Anatolian leopard (historic)', 'Greater flamingo', 'Mediterranean monk seal'],
  },
  music: {
    intro: 'Ottoman classical makam music, Anatolian folk (türkü), and the psychedelic Anatolian rock of the 1970s.',
    genres: [
      { name: 'Türkü', note: 'Folk songs of Anatolia.', wiki: 'Turkish folk music' },
      { name: 'Anatolian rock', note: 'A 1960s–70s fusion of folk and rock.', wiki: 'Anatolian rock' },
    ],
    instruments: [
      { name: 'Bağlama', note: 'Long-necked lute central to folk music.', wiki: 'Bağlama' },
      { name: 'Ney', note: 'Reed flute of Sufi music.', wiki: 'Ney' },
    ],
  },
  language: {
    intro: 'Turkish, written in the Latin alphabet since 1928, is the official language. Kurdish and other languages are also spoken.',
    phrases: [
      { phrase: 'Merhaba', meaning: 'Hello' },
      { phrase: 'Teşekkür ederim', meaning: 'Thank you' },
      { phrase: 'Afiyet olsun', meaning: 'Enjoy your meal' },
      { phrase: 'Kolay gelsin', meaning: '“May it come easy” — to someone working' },
    ],
    expression: { phrase: 'Bir fincan kahvenin kırk yıl hatırı vardır', meaning: '“A cup of coffee is remembered for forty years.”' },
  },
  travel: {
    seasons: 'April–June and September–October. Summer is ideal for the coast; winter brings snow to the east.',
    climate: 'Mediterranean on the coasts, continental in the interior.',
    transport: 'An extensive intercity bus network, high-speed trains and many domestic flights.',
    tips: ['Use an Istanbulkart for public transport.', 'Bargain in bazaars, not in shops with fixed prices.', 'Taste regional breakfasts.'],
    responsible: ['Respect prayer times when visiting mosques.', 'Choose family-run pensions.'],
  },
}
