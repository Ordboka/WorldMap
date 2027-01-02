# Wanderbook

Small 3D dioramas of real places, each hiding a few secrets about what makes it special. Round markers show the big sights, the small secrets you have to find yourself, and the Wanderbook counts both. Underlined names explain themselves.

```
npm install
npm run dev        # http://localhost:5173
npm run check      # types + tests
npm run test:place norway/oslo   # only the tests of one place
npm run test:changed             # only what your changes can have broken
npm run build      # static site in dist/
```

## How it fits together

The folder tree is the map. There is no list of places to edit anywhere. It starts with a globe (`world`), then a continent (`europe`), then the countries. Those three levels lie side by side as folders, and `within: 'europe'` in a country's `location.ts` says which map it is on. That way links and saved finds start at the country.

```
src/locations/world/               /, the globe, where everybody starts
src/locations/europe/              /europe/
src/locations/norway/              /norway/
  location.ts    facts, secrets, clues
  scene.ts       the 3D diorama, loaded when somebody visits
  oslo/                            /norway/oslo/
    location.ts  scene.ts
    landmark.ts  the little model that stands on Norway's map
    finale.ts    the show when everything in it is found (optional)
    design.ts    its own buttons and paper (optional)
    sagene/                        /norway/oslo/sagene/
  vestland/                        /norway/vestland/, a county with real ground and its real border
    bergen/bryggen/                /norway/vestland/bergen/bryggen/
```

| Folder | What it does |
| --- | --- |
| `src/locations` | One folder per place. Contributors work here. |
| `src/core` | Types, the place tree, saved progress. No 3D. |
| `src/engine` | Building kit, camera, taps, sound, sparks. |
| `tools` | Takes pictures and finds collisions. See [docs/polish.md](docs/polish.md). |
| `public` | The logo (`favicon.svg`, and PNGs of it for older browsers and phones), the pictures of the finds, and those that are shown with a link. |
| `src/ui` | Header, cards, the Wanderbook (`logbook.ts`), and tools for drawing patterns. |

Want to add a place? See [CONTRIBUTING.md](CONTRIBUTING.md), [what we like](docs/taste.md) and [the usual mistakes](docs/polish.md).

## Saved progress

Finds live in IndexedDB (wanderbook / progress). A localStorage snapshot covers unfinished writes. Legacy country cookies are migrated and verified before removal. A separate shown cookie and localStorage record celebrations. Bookmarks and the previous book (90 days) stay in localStorage.

If HTTP 431 prevents loading the migration, temporarily raise the header limit (for example to 64 KiB) at the proxy and server on the original origin. Reopen Wanderbook in the original browser profile. Verify the book and the removal of the numbered country cookies before restoring the limit. On managed hosting ask the operator for help. Do not clear site data, which could erase the only copy of the book.

A find's picture comes from `public/photos/<place path>/<id>.webp`; without one the Wanderbook shows the icon instead.

Visitors can log in with Google to have the same finds on several devices. The browser still keeps its own copy, and `src/core/sync.ts` keeps the two the same. How that works and how to set it up is in [docs/accounts.md](docs/accounts.md).

Place paths and secret ids are the saved keys. Renaming one makes people lose that find.

## Addresses

A place lives at its folder: `/norway/oslo/`. `npm run build` makes a page there for every place (`scripts/pages.mjs`), so that a shared link shows its name and its picture from `public/previews`. Links from before, like `/#/norway/oslo`, go on working, and so do those to places that have moved.

## Publishing

Every push to `main` is tested, built and published at [kart.sandraogbenjamin.no](https://kart.sandraogbenjamin.no/) by `.github/workflows/deploy.yml`.

## Terrain

Norway's map is baked from real data with `npm run terrain` (see `scripts/bake-terrain.mjs`). The counties get their own real ground with `npm run relief` (see `scripts/bake-relief.mjs`), and their borders with `npm run borders`. Sweden is made the same way, with its lakes and rivers from `npm run water` (see `scripts/bake-water.mjs`).

The outlines on the globe and on the map of Europe come from `npm run world` (see `scripts/bake-world.mjs`).

- Coastlines and countries: [Natural Earth](https://www.naturalearthdata.com/), public domain
- Heights: [Terrain Tiles on AWS](https://registry.opendata.aws/terrain-tiles/), by Mapzen/Tilezen. [Data sources and attribution](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)
- County borders: [Kartverket](https://www.kartverket.no/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), through [fylker-og-kommuner](https://github.com/robhop/fylker-og-kommuner). Simplified.
- Swedish county borders: [Statistics Sweden (SCB)](https://www.scb.se/vara-tjanster/oppna-data/oppna-geodata/), CC0. Put together from its RegSO areas, and simplified.
- Lakes and rivers in Sweden, and on the map of Norway: [Natural Earth](https://www.naturalearthdata.com/), public domain
- The small maps in the stories: shores from [OpenStreetMap](https://www.openstreetmap.org/copyright), © OpenStreetMap contributors, ODbL, through [osmdata.openstreetmap.de](https://osmdata.openstreetmap.de/), and lakes from Natural Earth. Simplified, with `npm run coast` (see `scripts/bake-coast.mjs`).
- Coats of arms of the Swedish counties: Wikimedia Commons. By [Lokal_Profil](https://commons.wikimedia.org/wiki/User:Lokal_Profil), [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/), except [Gotland](https://commons.wikimedia.org/wiki/File:Gotland_vapen.svg) by Marmelad and Lokal_Profil, [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/), [Skåne](https://commons.wikimedia.org/wiki/File:Sk%C3%A5ne_l%C3%A4nsvapen_–_Riksarkivet_Sverige.svg) by Vladimir A. Sagerlund, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), and [Stockholm](https://commons.wikimedia.org/wiki/File:Stockholm_l%C3%A4n_vapen_b_ram.svg) by Kildor, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Made smaller and given a white edge. The files `arms.webp` in `src/locations/sweden` keep the same licences.
- Coats of arms of the Swedish municipalities: Wikimedia Commons. By [Lokal_Profil](https://commons.wikimedia.org/wiki/User:Lokal_Profil) (Luleå, Umeå, Skellefteå, Gävle, Falun, Västerås, Sala, Karlstad, Örebro, Kalmar, Norrköping), [Marmelad](https://commons.wikimedia.org/wiki/User:Marmelad) (Kiruna, Åre, Östersund, Uppsala, Karlskrona, Varberg) and [Koyos](https://commons.wikimedia.org/wiki/User:Koyos) (Stockholm, “Stockholm vapen bra.svg”), [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/), and by Vladimir A. Sagerlund (Sundsvall, Mora, Malmö) and Jsdo1980 (Lund), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), and from Riksarkivet by Sprucecopse (Göteborg), [CC0](https://creativecommons.org/publicdomain/zero/1.0/). Each picture is on Commons as “(name) vapen.svg” or “(name) kommunvapen - Riksarkivet Sverige.png”. Made smaller and given a white edge, under the same licences.

Many coastlines, rivers, streets and building positions in the places were traced from [OpenStreetMap](https://www.openstreetmap.org/copyright), © OpenStreetMap contributors, ODbL. They are simplified and squeezed: fun to explore, not for navigation.

## Backups

On the title page, **Export backup** downloads a JSON file with finds, ticket dates, bookmarks, celebrations, sticker order and positions. Keep it private. It contains no account credentials. **Import backup** previews a merge. Cancelling leaves the book alone. Earlier dates and existing sticker positions win, existing bookmarks keep their slots, and signed-in changes sync. The previous book held for undo is excluded.

## Local checks

Run npm ci, then npm run check. The same commands work in PowerShell and on Linux. Linux uses Bash, flock and nproc when available to coordinate parallel jobs. Other systems run jobs directly. For images and benchmarks install Chromium with npx playwright install chromium-headless-shell. See [the benchmark notes](docs/performance.md).
