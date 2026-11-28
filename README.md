# ZOVYRA — Explore Beyond Borders

Een interactief, editorial wereldplatform: verken elk land via eten, cultuur, plekken, muziek, taal en verhalen, vanaf een draaibare 3D-globe.

**Live:** https://esiltu.github.io/zovyra/

## Lokaal starten

```bash
npm install
npm run dev
```

Open daarna **http://localhost:5280**.

| Commando | Wat het doet |
| --- | --- |
| `npm run dev` | Dev-server met hot reload op poort 5280 |
| `npm run build` | Typecheck + productiebuild naar `dist/` |
| `npm run preview` | De productiebuild lokaal bekijken |
| `npm run lint` | Oxlint |

Er zijn geen API-keys of `.env` nodig. De globe-texturen, landgrenzen, vlaggen en landdata worden lokaal meegeleverd. Alleen encyclopedische samenvattingen en foto's (Wikipedia) en bevolkingscijfers (World Bank) worden live opgehaald. Zonder internet tonen die blokken een nette lege of foutstatus.

## Live zetten

Elke push naar `main` bouwt en publiceert de site automatisch via GitHub Actions (`.github/workflows/deploy.yml`) op GitHub Pages. Lokaal draait de app op `/`; in productie op `/zovyra/`. Wil je een andere hostnaam of een eigen domein, bouw dan met `BASE_PATH=/ npm run build`.

## Wat zit erin

- **Homepage**: een 3D-globe (react-globe.gl / Three.js) die je kunt slepen, zoomen en laten draaien. Bij hover licht een land op en verschijnt een kaart met vlag, hoofdstad, coördinaten, intro en foto. Een klik geeft een camerasprong en een filmische overgang naar de landpagina. Verder: een willekeurig land, trending landen en een "explore"-modus zonder tekst.
- **Elk land** (`/countries/:slug`): de hero met feiten (hoofdstad, regio, bevolking, talen, valuta, oppervlakte, coördinaten) en hoofdstukken B–J: Food, Culture, Places, Experiences, History, Nature, Music, Language en Travel.
  - **8 redactionele edities** (Japan, Italië, Marokko, Mexico, India, Peru, Turkije, Nederland) met volledig uitgeschreven content.
  - **Alle andere landen** krijgen dezelfde hoofdstukstructuur, gevuld met Wikipedia-samenvattingen ("Cuisine of …", "Culture of …", enz.), met bronvermelding.
- **Food Atlas** (`/food`): filteren op regio, land, maaltijd, ingrediënt, techniek en dieet. Elke gerechtpagina heeft geschiedenis, varianten, porties schalen, ingrediënten afvinken, kooktimers per stap, opslaan en printen.
- **Zoeken** (⌘K of `/`): landen, steden, gerechten, ingrediënten, bezienswaardigheden, festivals, tradities, muziek en ervaringen.
- **Culture**, **Experiences** en **Stories**: thematische overzichten en korte essays.
- **Opgeslagen** (`/saved`): landen en recepten, bewaard in localStorage.

## Structuur

```
src/
  app/            router + providers
  components/     layout (header, footer, menu) en ui (KineticText, WikiImage, …)
  data/           landen, geo, vlaggen, gerechten, redactionele content, stories
  services/       Wikipedia- en World Bank-clients (zod-gevalideerd, TanStack Query)
  features/       home, globe, country, countries, food, search, saved, editorial
```

**Nieuw land redactioneel uitwerken:** maak een `CountryEditorial` aan in `src/data/curated/` en voeg het toe aan `curated/index.ts`. Recepten horen in `src/data/dishes-*.ts`.

## Inhoud & bronnen

- Landdata: [`world-countries`](https://github.com/mledoze/countries). Grenzen: Natural Earth via `world-atlas`. Vlaggen: `country-flag-icons`.
- Samenvattingen en beelden: Wikipedia / Wikimedia Commons (CC BY-SA), met bronvermelding op de pagina.
- Recepten zijn referentieversies voor thuis. Traditionele bereidingen verschillen per regio en familie, en dieetlabels gelden alleen voor de getoonde versie.
- Redactionele keuze: het gebied wordt op de kaart en in alle lijsten als **Palestina** getoond. Israël staat niet als apart land vermeld.
