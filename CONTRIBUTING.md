# Adding a place

```
npm run new norway/stavanger "Stavanger"
npm run dev
```

Open `/norway/stavanger/`. You now have a working island with three placeholder secrets. A pull request for a place should only touch its own folder.

Two more things to read: [what we like](docs/taste.md), and [the usual mistakes, with the tools that find them](docs/polish.md).

## What makes a good one

- **Recognisable from the start view.** Pick the three or four things a local would draw.
- **A few secrets, one of them easy.** Two is enough for a village. `easy` moves or stands out, `medium` needs a closer look, `hidden` rewards curiosity.
- **The show tells the fact.** Something should happen that you could only see here.
- **True, with a source.** `fact` is one to three sentences (270 characters at most).
- **Written for somebody from the other side of the world.** Never assume they know the person, the food or the word. Explain it, or make it tappable (see below).
- **Kind.** Joke with people, not about them.

## location.ts

Names, facts and clues. The names of every place are loaded up front, so no 3D code here. The long texts come when somebody goes there or opens the page in the Wanderbook: the build takes them out of the file, so write them as plain texts, not as variables or sums. Code that shows them calls `read(place)` first.

Where the landmark stands on the parent's map: use `coords` (real latitude and longitude) if the parent scene calls `locate`, as Norway does. Otherwise use `pin: [x, z, height]`.

### More than a one-liner

Not every text has to look the same. Use what the story needs:

- `more` is background behind a "Read more" button. Blank lines make paragraphs. Leave it out when the fact says it all.
- `sights` are the big things: a building, a mountain, a bridge, a whole street. They are not hidden. A square sign shows them, like the one for a sight on the roads of that country (in Norway a white ⌘ on brown), and tapping the building works too.

**Sight or secret?** If it would be on a postcard, or if people would ask "what is that big thing?", it is a sight. A secret is small: a person, an animal, a statue, an object, a story in a window. A secret may well stand on or next to a sight. The two are counted separately in the Wanderbook, and a place is complete when both are, in it and in every place inside it.
- `topics` explain people, foods and words. Write `[Edvard Munch](munch)` in any text, and the name can be tapped. A topic works in the place that defines it and everywhere inside it, so look at the country's list first.
- **Write for somebody who has never been to the country.** Every mountain, sea, island, river, king and custom that a visitor will not know gets a few words in the sentence itself (“Skuleberget, the steep red mountain by the main road”) or a topic. A topic that is somewhere gets `coords`, and a small map appears on its slip. `across` is how many kilometres the map shows at least (110 if you leave it out), and `area: true` is for a sea or a region: its name is written on it, without a dot. The map covers the Nordic countries and the Baltic; outside it there is simply no map. `npm run coast` makes its shores.
- Other places need no brackets. When a story in Ålesund mentions Bergen, the name can be tapped by itself, and leads there. If people know your place by another name, or your page is about a region with a town in it, add `also: ['Kirkenes']` below `name`. Something that only sounds like a place (Akershus fortress is in Oslo) goes in the list in `ui/mentions.ts`.

```ts
sights: {
  bryggen: { name: 'Bryggen', icon: '🏘️', fact: '…', more: `…`, at: [-0.4, 0.1, 2.8], size: [7.8, 1.6] },
},
topics: {
  munch: { name: 'Edvard Munch', when: 'Painter, 1863–1944', text: '…', source: 'https://…' },
  bothnian: { name: 'The Bothnian Sea', text: '…', source: 'https://…', coords: [61.5, 19.8], across: 700, area: true },
},
```

`at` is [x, z, height of the top] and `size` the width and depth that answer to a tap. Use `coords` instead of `at` on a country map. Leave them out and the marker stands on top of the object you give to `act`. For something that moves, call `sight('tram', tram)` in the scene.

Every sight also does something when somebody reads about it. See `act` below.

### The index

The index at the back of the Wanderbook makes itself (`ui/register.ts`): places, sights, topics, secrets once they are found, and things that many stories are about, such as trolls and coffee (`subjects`). A topic is listed with every find that links to it. A person is listed under the last name if `when` ends with the years: “Painter, 1863–1944” or “Singer, born 1956”.

### Coat of arms

A place that is exactly one county or municipality can have `arms.webp` in its folder: 160 pixels high, with a thin white edge so that a blue shield shows on the blue sign. It then appears on the map's sign and next to the title. The ones here come from Wikimedia Commons (Norway: public domain, Senja CC0; Sweden: CC BY-SA, credited in the README, so a new one is credited there too). Regions, neighbourhoods and pages about two towns have none.

Official arms are protected by law (straffeloven § 165 b). Anyone may use them for plain information, [says Store norske leksikon](https://snl.no/kommunev%C3%A5pen), as long as it is quite clear that the municipality is not behind it. In Sweden [lag (1970:498)](https://lagen.nu/1970:498) forbids registered arms as a mark for goods and services in business. So use them only to mark the place itself, never as the site's logo or on something for sale, and keep the note at the bottom of the Wanderbook.

## scene.ts

`build` gets a `kit` of parts. About 1 unit is a small house, and an island is about 9.5 in radius.

- `y` is the **bottom** of boxes, discs, cones and buildings. Only `kit.ball` is centred.
- People face `+z`. Boats, cars, gulls and reindeer face `+x`.
- Anything that moves must be in a `kit.live()` group. Everything else is merged into a few meshes, which keeps it fast.
- `kit.window` and `kit.glow()` light up at night.
- Trains, trams, buses and ferries of today come from `@/locations/norway/vehicles`, in the colours of the region. What is right where, and why, is in [VEHICLES.md](VEHICLES.md).
- `kit.island`, `area`, `path`, `hill`, `forest`, `house`, `block` do most of the ground work. The existing places are the best examples.

### True to the map

People who live there will notice. Decide the layout from the real map: what is north, which side the water is on, which way the front door faces. North is away from the camera (-z) at `yaw: 0`, and the opening view may turn. If the scene has to be built the other way round, say where north is with `north` in `defineScene`, and the compass will be right. Turning a place is fine. Mirroring it is not.

`map` does the arithmetic for cities and neighbourhoods:

```ts
import { map } from '@/engine/geo'
const at = map({ center: [59.913, 10.74], perKm: 6, near: 1.5, far: 0.5 })  // outskirts squeezed, directions true
const [x, z] = at(59.9075, 10.753)                                        // the opera
opera.rotation.y = at.turn([59.9075, 10.753], [59.9055, 10.751])            // facing the fjord
locate(at.spot(0.3))                                                      // areas inside can use coords
```

If something is crowded, make the island bigger (`r` up to about 26) before you move things to the wrong place.

### Secrets

```ts
const bell = kit.live(root, 2, 0, 1), inner = kit.live(bell)
kit.cone(inner, '#e2b04a', 0.3, 0.4)

secret('bell', bell, {           // the id must exist in location.ts
  seconds: 3,
  cues: [[0.2, () => sound.tune('60 64 67')]],
  play(t) { inner.rotation.z = Math.sin(t * 6) * hold(t, 0, 0.5, 2, 3) },
  focus: 0.5,                    // camera moves to half the distance
})
```

- `play(t)` poses everything for second `t`. `play(0)` is the resting pose, so always start and end there.
- `idle(t)` runs when nothing is playing. A little movement gives easy secrets away.
- `when: 'night'` makes it work only after dark; `otherwise` is what people are told by day.
- Aim at the middle of the action. The camera moves it to the middle of the space above the card by itself, and stands a little further back than `focus` says.
- If something is in the way, the camera goes up or around until the show can be seen. To find out who to watch it plays the show ahead, silently, with `dt` 0. So `play(t)` may only depend on `t`.
- `look: [x, y, z]` aims the camera beside or above the group; give it an object to follow that instead. `photo` picks the second for the Wanderbook picture.
- `walk: [[0, 0, 30], [5, 0, 30], [8, 180, 20, 0.7]]` takes the camera around something with two sides worth seeing: second, degrees from the opening view, pitch, and if you like how much of the usual distance. Check that no mountain is in the way. One stop, `[[0, 0, 30]]`, holds a fixed angle: for a sign, a painting or anything else that is flat.
- Sounds are synthesised with `sound.note`, `tune`, `glide` and `hiss`. No audio files.

### Sights come alive

`act` gives a sight its own show. It plays while the card is open, and again on every tap. Show what a photo cannot: what happens there, who comes, what the day looks like once a year.

```ts
const parade = kit.live(root, -4, 0.3, -1)       // children with flags, invisible at rest
act('palace', parade, {                          // the id is among the sights in location.ts
  seconds: 9,
  play(t) { parade.visible = t > 0; /* … */ },
  focus: 0.4, look: [0, 0.4, 0],
})
```

It takes the same options as a secret, except `when`: people can look at a sight at any hour. The first visit counts, and `photo` picks the second for the Wanderbook picture.

### Real ground

For a region where the mountains and fjords are the point, bake them instead of guessing: `npm run relief -- norway/lyngen 69.3 70 19.6 20.8` writes `relief.json`, and `readRelief` in `engine/relief.ts` turns it into land with a `height(x, z)` and an `at(lat, lon)`. Narrow fjords vanish at a low `--zoom`; look at the map before you build on it. `norway/more-romsdal` shows how.

### A country

`npm run new sweden "Sweden"` makes one on the map of Europe: `within: 'europe'` puts it there, and `coords` says where its sign lies: in the middle of the country, or where it is widest. A country has no `landmark.ts`. In `europe/scene.ts` its pale ground then has to make way for real ground in full colour, as Norway's does (`npm run terrain` bakes it). The country also gets a `flag.svg` for its sign. Without anything else the sign is a plain label in the colours of the continent; give it the look of the country's own road signs in `ui/style.css` (`[data-country='sweden']` shows how): the sign where a town begins for its places, the direction sign for the way next door, and the lettering of the real ones if there is a font for it that may be used (`ui/fonts.css`). The names on the ground come from `npm run world`, which finds the biggest size that fits.

A country brings its own things, and does not borrow Norway's because they are there:
- **The sign for a sight** in `ui/style.css` (`--sight` is its colour, `--seen` the paler one after a visit). If the real signs show a drawing of the sight, as in Lithuania, each sight has one as `sign` in `location.ts`.
- **The sign at the border**, for the title of the country itself: `border` in `location.ts` is what the blue sign of a country in the European Union says among the stars.
- **Its trains, buses, boats and houses**, with their own shape and not only their own colours where the real ones look different ([VEHICLES.md](VEHICLES.md)).
- **Its animals.** A horse, a cow, a sheep or a dog is of a breed from there, or of the breed in the story (`sweden/animals.ts`, and Nobel's Russian horses in `sweden/orebro/models.ts`). Wild animals that are the same on both sides of a border can be shared.

`npm run cover` then colours the country on the globe on the cover of the Wanderbook.

Countries are written as they write themselves, on the map, on stamps and in the Wanderbook: `src/core/countries.json` has the names by ISO code, one for each official language, and `code` in `location.ts` points to it. `name` is still the English one, for sentences and for whoever points at the sign. The Wanderbook has both: “Norge (Norway)”. The hover names of countries without a page come from the browser, in the language that `src/core/language.ts` says. After a change in the list, run `npm run world`.

For another continent, make a folder with `kind: 'continent'` and `within: 'world'`, and give it its colour in `world/scene.ts`. Its sign is already in `ui/continents.ts`. The world and the continents only show the way: no sights, no secrets and no show. Their page in the Wanderbook shows the places inside them.

### Cars

`kit.car(root, colour)` drives what people have there: many electric ones in Oslo, more big ones and pickups in Finnmark, an A-tractor now and then in Dalarna. A country says how many of each in its `cars.ts`, by county or town, with sources (`norway/cars.ts`). Without that file all cars have the plain shape.

Leave it to chance for everyday traffic only. A car from the past, with something on its roof or somebody in it, gets its kind as the last argument: `kit.car(g, colour, 0, 0, 0, 'plain')`. The kinds are in `engine/cars.ts`, and snow or skis go where `userData.roof` says.

### A voyage

A country can have ships and trains that call at its places: `voyages.ts` next to its `location.ts`, as in `norway`. Each has stops with their times from the real timetable, both ways (`back` is the way home), and the way between them in latitude and longitude. The scene says where they run, with `routes({ id: … })`: `legs` for a ship, `rails` for a train. The land makes room for them in the `shape` of the terrain, with `channel` for sounds that are too narrow for the map and `cutting` under the rails. The landmark of every place on the way is borrowed for its harbour or station. What stands in front of the view on board gets `userData.ashore = true` and is hidden there. `tests/voyage.test.ts` makes every journey there and back, and says where it runs aground or into something.

Whoever taps that ship or train on any map in the country is asked to start the journey from there. For that it has to be marked: `carries(kit.live(root), 'coast')`, with the id of the voyage. The trains in `vehicles.ts` that belong to one line have it already. Mark another train only if it really looks like the one on that journey: the green Vy train is right for Gothenburg and Stockholm, and a grey X2000 is not the night train to Narvik. It may be marked where the journey does not stop as well: a tap then leads to the nearest stop. Other trains on the same rails are welcome, they just cannot be tapped. `turns` in `vehicles.ts` lets them share a line: every time a train has left the map, the next one has its turn, and the right one comes first. The test says if a train offers a journey that it does not run. If it is a part of a secret or a sight, the question stands under the story. This is also how visitors go on after a stop, so every place on the way needs the ship or train, or its station or quay, in the first view. A train that is away for a while needs a station as well. The test says if a stop has nothing to tap.

More about voyages:
- **From map to map:** with `over` on a stop, the way there goes over other maps than the one of the country, such as `[['norway/vestland/bergen', 0.04], ['norway/vestland', 0.7], ['norway/more-romsdal', 1]]`. The number says how much of the time has gone by at the end of that map, and the last map is where it lies in port. Each of those scenes says where it runs there with `waters(id, { lane, size, far })`. Two journeys that follow each other have to meet on the same map.
- **The lanes of the ships** on the maps of the counties are in `seaways.json`. Write the `marks`, and `npm run seaways -- <place>` finds the way over the water, clear of what stands in it. Run it again when the ground or something in the sea has changed. `fairway(data, { height, size })` lays her alongside the nearest shore in every port. In a town, build a `quay` (`norway/vehicles.ts`) and draw the lane along it; where she has to turn, give the port the way to open water as well: `[3, 1, 'Kirkenes', [1, 0]]`. `strait` opens a sound that is too narrow. In a town, draw the short way out by hand with `sketch`.
- **The rails of the trains** on the maps of the counties and towns are the ones that are there. `onRails([[rail, from, to], …], [[x, z, 'Port'], …])` puts them end to end, and in Sweden `journey(land, …)` does it with latitude and longitude. Give a rail `deep` where it is inside a hill, and the carriages are hidden there. `userData.train = true` marks the everyday trains, which make way while the visitor is on one. If something tall hides the train from the camera, `across: true` looks from the other side. A cloud you made yourself gets `userData.cloud = 1`, so that it makes way too.
- **A tram or a lake steamer** that never leaves the map of its town or lake has its `voyages.ts` there, as in `norway/oslo` and `norway/innlandet/mjosa`. A tram is `kind: 'tram'`: its stops are the parts of the town, or the town itself with a slash in front, and the rails are the ones in the streets, with `waters` and `onRails`. `watch` tells the scene where it is, for traffic lights and cars that have to wait; in Sweden `visitor` in `manners.ts` does that. Its ticket is in `src/ui/fares-local.ts`. A metro is `kind: 'metro'` and works the same way; with `over` it can cross the maps of several parts of a town (`norway/oslo`), and in `sweden/stockholm/stockholm/under.ts` `watch` swaps the city for the caves below it.
- **Across a border:** without `over`, one voyage stays on one map, so put it in the country whose map has all of the way on it. A stop in another country has a `place` with a slash in front, such as `/norway/oslo`. Sweden's map has Oslo, Trondheim and Narvik on it.
- **A stop without a landmark** gets a small one of its own with `mark`, and a line of its own on the ticket with `note`.
- **The ticket** comes by itself: whoever has travelled every leg gets it in the book, under the country, or under the continent when the journey crosses a border. It needs a design of its own in `src/ui/fares.ts`, after the app or the colours of whoever runs the line, without their logo. Until it has one it is a plain card. Legs are remembered by the names of their ports, so a new name for a port means travelling that leg again.
- **Where several journeys meet**, one train or station is enough. It offers everything of its kind that leaves from the same port, so spell the port the same way in every voyage. If two of them end in the same city, `through` names the port that tells them apart.
- **Track that lines share** is laid once, by `layer` in `src/engine/railway.ts`.
- **A map without a railway** can have a `halt`: a station with a short track and a train that waits (`vehicles.ts` in Norway).

### A county

Norway is divided into counties, and a town belongs inside its county: `norway/vestland/bergen`. The county's own page tells what belongs to the county and to none of the pages in it. It stands in full colour and the neighbours are pale: `readBorder` in `engine/border.ts` says which ground is its `own`, and can `draw` the border. Call `beyond({ own, height })` after `locate`, and the land next door can be tapped to go there and gets yellow signs, but only for counties that share a border with this one, and faint lines between them. So do this only where the neighbours are pale. Which county it is comes from `counties.json`. Where two countries have one, the signs lead straight to the counties across the border, with the flag of their country; land without a page (Finland) stays quiet. On the map of Norway itself it leads back to Europe. A long county can stand on an oval island: give the same `squeeze` and `turn` to `kit.island` and `readRelief`.

**In Sweden** a county gets its colour on the map of the country because its folder has a `location.ts`; there is no list to change. Until then it is flat and pale. `sweden/land.ts` does the ground of a county: `survey(plan)` takes the real heights, border and lakes, lays rivers, roads and railways through the places you name, keeps level ground for the sights and finds room for the houses, and `dress()` draws it. `sweden/dalarna/ground.ts` is a good one to start from. The order is: `location.ts`, then `npm run borders -- sweden`, `npm run relief -- sweden/<county> <south> <north> <west> <east> --zoom 8` (wide enough for the whole island, not only the county), `npm run water -- sweden/<county>`, and then `ground.ts`. If the coast has many small islands, `node scripts/bake-shore.mjs sweden/<county>` puts the real shore into `relief.json`: the height tiles lose them.

A neighbourhood shows the places around it too. It has no real borders, so its scene says who lives where: `beyond(outskirts(kit, root, { from, to, next, … }))` lays a pale ring from the rim of the scene to the rim of the island, with houses, and streets and rivers that run on. `next` gives each neighbour its part of the compass, `shores` says where there is land if the place is by the sea, and `shift` widens the island on one side only. The well-known things that stand pale in the distance are in `oslo/landmarks.ts`. Give both neighbours a way back, and add the place to the list `AROUND` in `tests/places/check.ts`.

Every other place says `outside: {}` next to its `view`. That is all most of them need: the island gets wider than the `r` you gave it, and when the scene is finished `engine/surroundings.ts` reads the ground at its rim and carries on the land, the shores, the lakes, the rivers and the roads in grey. Tapping the grey land leads back to the place this one is a part of, and `next` names neighbours that have pages of their own (Trondheim's do). Then look at it from above. `snow` is for winter scenes, `coast` draws a far shore where there is only sea, `sea` keeps grey land away from an island close to the rim, `gap` says how far inside the rim the land may end and still go on, and `roads` and `water` are for lines that do not end at the rim. All directions are in degrees clockwise from the real north. Roads made with `kit.path` are found by themselves; one that the scene builds in its own way can say so with `mesh.userData.way = { curve, width }`.

### How much?

As much as the place deserves. A village can have a small island, two sights and two secrets. A city needs more. Nothing has to be padded to look like its neighbours.

### Moving things to another place

Finds are saved by place and id. If you split a place or move a secret, list the old addresses in the new place's `was: ['norway/alesund#jazz']`, and people keep what they found. When a whole folder moves, `was: ['norway/bergen']` is enough for everything in it. Old links go on working too.

### Pictures for the Wanderbook

Every find has a picture on its page: `public/photos/<place path>/<id>.webp`. `npm run photos -- <place path>` takes the ones that are missing, and `npm run photos` lists what is missing everywhere. Until there is one, the page shows the icon. The small ones for the stamps are made from these when the site is built.

### The picture with a link

Whoever sends somebody a link to a place sends a picture along: `public/previews/<place path>.jpg`. `npm run previews` takes the ones that are missing, from the opening view, and `npm run previews -- <place path>` takes one again. Until there is one, the link shows the place around it. The name and the `tagline` stand below it.

## landmark.ts

One mini model, about 1 unit wide, that people tap on the parent's map to enter. Countries have none: on the map of the continent you tap the country itself.

When everything in a place is found, its model wakes up (`engine/awake.ts`): a flag goes up beside it by day, and at night its windows and a few lanterns are lit. Until then `kit.window`, `kit.glow()` and `kit.halo` in a landmark stay dark. You do not have to do anything for it, but do not put the country's own flag on a model: on the map that means finished. `npm run look -- norway .cache/norway.png home,found home,night,found` shows it.

## design.ts

What the place writes on: the pattern along the top of its cards and its pages in the Wanderbook (and on the bookmarks in them), the colours, the font of the titles, and what the buttons are made of. It counts for the places inside it too, so a place only needs one when it has an idea of its own. For the same reason a county's design is about the whole county: what one town is known for goes in the folder of that town. A country without any has that of its continent (marble and coins for Europe), and a continent without any that of the globe. The stamp and the postmark are the same everywhere.

Pick what people know the place for, and look at how the real thing is made. `ui/patterns.ts` has knitting, stone, wood and paper. Buttons can have any shape (houses in Bergen, apples in Hardanger): `buttons()` draws them, at most 46 wide and 54 high so that they fit on a phone. Keep the middle calm, so that the icon and the compass stay easy to read.

```ts
export default defineDesign(() => ({
  about: 'The … . The buttons are …',  // what they are and why, for whoever has found everything
  band: svg(120, 72, `…`),            // 72 high, repeats sideways, still clear at 46
  paper: '#fffaf0', pen: '#7a3717',   // light paper, dark titles
  accent: '#a14a20', stamp: '#3f8f7f',
  css: `
  ${buttons(46, 54, 17, (i) => `…`)}  // sun, sound, compass and starting view: 17 px of room above the icon
  ${book('#fff', 'background: …;')}   // the Wanderbook`,
}))
```

`about` is shown at the bottom of the page of a finished place, and of the places inside that share its design. Say first what the pattern is, then the buttons, in at most 250 characters. It has to be true like any other fact, so compare the drawing with the real thing. If you made something up, say so.

Titles can use the fonts in `ui/fonts.css`. Look at it on a phone too, where the buttons have to fit in one row.

## touches.ts

The small things that make a place unlike every other, besides its scene. All of it is optional: leave out what you have no good idea for, and the place is as it is everywhere. Best is something the place already tells about, so that nobody needs an explanation. Do not bring in new facts here, because there is no card to explain them.

```ts
import { defineTouches, gallery } from '@/engine/touches'
import { cart, shuttle } from '@/engine/things'
import { frost } from '@/ui/arrivals'

export default defineTouches({
  arrival: frost(),            // how the map comes into view, see src/ui/arrivals.ts
  found: 'anvil',              // what the tune of a find is played on, see src/engine/instruments.ts
  dusk: { sky: ['#12399a', '#5b9be8'], seconds: 6 },
  under(c) { shuttle(c, gallery(c, { from: -50, to: 40 }), [cart(c, '#c98a4a')]) },
  build(c) {},                 // the lights of the evening (lamplighter). Nothing floats around the island
})
```

- Every arrival has a sound, in `src/ui/noises.ts`: a list of moments at the same `k` as in the drawing, so that sound and picture stay together. `hear('metro', doors(…))` gives an arrival another one, for a door that is made of something else. It has to be the sound of what you see. If it is only noise that swells and fades, it needs another idea.
- The arrival and the sound also count for the places inside, unless they have their own. They do not come from a whole country.
- `under` is what is in the rock. Where there is something, the map can be tilted until you see it from below. Angles are degrees from the front of the opening view, and `deep` goes from 0 at the rim to 1 at the tip.
- In `design.ts`, `blank` is what is in the frame of a secret that is not found yet: something of the place that is still empty, shut or unpainted, as lines in an SVG of 48 by 48.

Look at them with `pitch=-8` (from below), `dusk=0.5` and `night`.

## The sticker

Whoever finds everything in a place gets a sticker, on the Wanderbook and on the page of the place. Draw one for every new place, 120 by 120, in `src/ui/stickers/` (`east.ts`, `south.ts`, `north.ts` or `sweden.ts`). Pick the one thing the place is known for, and keep it so simple that it can be recognised at the size of a thumbnail. `kit.ts` has the shapes and the paint, and makes the name fit. A test fails when one is missing.

### A reward for finding everything

`rewards` in `location.ts` are sights that only come with the show for a complete place. They do not count as something to find, and have a `wait`: what a tap says before that. They get an `act()` like any sight, and the scene asks `won()` whether it is time. In Norway the giant flag from Morning Mood lands on a pole that was bare until then. `npm run look -- norway out.png home,won` shows it afterwards.

### A sight with a song

A sight can have a show of its own on the entire map: `songs/<id of the sight>.ts`, written like a finale. A tap plays it first and opens the card afterwards, and the card has a button to hear it again. `norway/songs/anthem.ts` is the national song, on the giant flag at Eidsvoll. `lyrics()` in `engine/lyrics.ts` puts the words in the landscape one line at a time. Give every line a `means: meaning('no', { en: '…' })`: whoever reads another language than the song gets the translation below it, in parentheses. Use words that are free to use, and write the translation yourself.

## finale.ts

When everything in a place is found, there is a show. You get one for free: a curtain call, where everything you found plays at once while the camera walks around the island.

They have to go together. Give a show `solo: true` and it sits this one out; it still plays whenever somebody taps it. Do that when it

- hides the others or takes their ground away (an ice age, a flood, a town that disappears),
- needs a spot or an object that another show needs at the same time,
- is about people who died, or anything else you would not put in a party.

Look at it from all sides with `wanderbook.party()` in the console. `npm run check` finds the shows that cover the island, but not the ones that bump into each other.

A place with places inside it deserves a show of its own. There is no recipe, on purpose: tell one small story that could only happen there, with its own mood and its own ending. In Oslo a brush paints the name around the one who screams, who turns out to be the last O, in Bergen summer lasts five seconds, in Tromsø the cathedral plays the northern lights like an organ. Then let the story write the name with whatever it is about: wet paint, umbrellas, petals (`spell` in `engine/letters.ts` gives you the strokes; add the letters you miss). Keep a city under 20 seconds. If it would work just as well for another city, find a better idea. Do not repeat a fact that is already told in the place.

```ts
export default defineFinale({
  text: '…', source: 'https://…',              // on the card afterwards: what was that about?
  show({ kit, root, sound, sparks, works, locate, sky, reach, perform }) {
    const tram = kit.live(root)
    return {
      seconds: 20,
      play(t) { /* pose everything, as in a secret. `root` is hidden before and after */ },
      cues: [[2, () => sound.note(72)], [12, () => perform()]],   // perform: secrets and sights join in
      shots: [{ at: 0, near: 0.4, pitch: 30, target: [0, 1, 0] }, { at: 20 }],  // the camera
      light: (t) => ({ night: 1 }),            // or the colours of the sky and the sun
    }
  },
})
```

`sky(x, y)` is a point as the audience sees it: x from -1 to 1, y from 0 (just above the island) to 1. To watch the show without finding everything, open the place with `npm run dev` and type `wanderbook.party()` in the console.

## Before you open a pull request

While you work, `npm run test:place norway/oslo/sagene` checks only that place, in seconds. `npm run test:changed` follows the imports and tests everything your changes since the last commit can have broken; name places or folders to look only at those. `npm run types` is the type check, which remembers the last time and is quick after that. Before you commit, `npm run check` builds every place, plays every secret and checks the texts. New places are covered automatically. Tests wait their turn for free cores; put `scripts/queue.sh 3` in front of other heavy commands, such as taking pictures. Only tests in `tests/` are run, so experiments in `.cache` need their own config. Also look at yours by night and on a phone-sized window; [docs/polish.md](docs/polish.md) has the commands for that.

## Large scenes and regional effects

Keep small places in scene.ts. When a scene grows, follow norway/oslo/sagene. Its entry point calls terrain, buildings, inhabitants and the two groups of shows in order. Each step returns the shared coordinates and objects the next step needs. Keep those values with their creator. Pass the world into each function so animations and secrets remain tied to that visit. Preserve the order of registrations, then compare home and show views with npm run look and run npm run test:place.

In touches.ts, regionalDusk supplies the local dusk and a default for descendants. Vestland sets a regional sky. Bergen sets its own dusk, so only Bergen gets the local colours. To stop an inherited effect at a boundary use, for example, defineTouches({ inherit: { dusk: false, found: false } }). An explicit local value still wins. Arrival and instrument flow down from the parent as before, stopping at countries and overview maps. Build and under functions are local. Keep models inside the lazy scene or touches module.
