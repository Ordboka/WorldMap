import './ui/fonts.css'
import './ui/icons.css'
import './ui/style.css'
import { browserStore } from '@/core/storage'
import { Account } from '@/core/account'
import { Progress, onKept, parties } from '@/core/progress'
import { address, around, asked, departures, grand, link, lookup, moved, overview, passages, places, platform, quay, read, touched, town, type Passage, type Place } from '@/core/registry'
import type { Object3D } from 'three'
import { sound } from '@/engine/sound'
import { Journey, type Onward } from '@/engine/journey'
import { Stage } from '@/engine/stage'
import type { Finale } from '@/engine/party'
import { portrait } from '@/engine/portrait'
import { answers, quickly } from '@/engine/answers'
import { World } from '@/engine/world'
import { continents } from '@/ui/continents'
import { Curtain } from '@/ui/curtain'
import { Hud, complete, share, score } from '@/ui/hud'
import { Logbook } from '@/ui/logbook'
import { sure } from '@/ui/sure'

const progress = new Progress(browserStore(), moved)
await progress.load()
parties.load([...places.values()].filter((p) => !p.children.length && complete(progress, p)).map((p) => p.path), (path) => lookup(path)?.path ?? path, [...places.keys()])

// Before anybody looks at the address: whoever comes back from logging in has more in it than a place.
const account = new Account(progress, (key) => {
  const [path, id] = key.split('#')
  return id ? `${moved.get(key) ?? path}#${id}` : lookup(path)?.path ?? path
}, (text) => hud!.say(text, 7), sure)

let here: Place | undefined
const go = (path: string) => {
  if (link(path) === location.pathname) return
  history.pushState(null, '', link(path) + location.search)
  void travel()
}
const curtain = new Curtain(document.querySelector('#veil')!)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

/** The journeys with this ship or train, from where it is on the map we are looking at. */
/** Where we last got off, and what. On the map of a county the train may be far from there by now, but that is still where we go on from, and in the same direction first. */
let left: { path: string; id: string; port: string; home: boolean } | null = null
const from = (what: Object3D) => {
  const ids = (what.userData.voyage as string).split(' '), near = departures(here!, ids, (s) => stage.world!.far(s, what))
  const mine = left?.path === here!.path && (ids.includes(left.id) || near.some(({ voyage, stop }) => voyage.id === left!.id && voyage.stops[stop].port === left!.port)) ? left : null
  if (!mine) return near
  const back = passages(here!, mine.id, (stops) => stops.findIndex((s) => s.port === mine.port))
  return platform(mine.home ? back.reverse() : back)
}

/** Off the ship, but she remembers us (see `sailed`). */
const note = () => { const j = stage.world?.journey; if (j) sailed = { id: j.voyage.id, home: !!j.voyage.homeward, stop: j.stop, from: j.from } }
const cruise = () => { note(); hud!.landed(); stage.disembark(); clear() }

let hud: Hud | undefined, logbook: Logbook | undefined
const stage = new Stage(document.querySelector('canvas')!, document.querySelector('#labels')!, {
  door: go,
  covered: () => hud?.covered ?? 0,
  panels: () => hud?.panels() ?? [],
  behind: () => logbook?.isOpen ?? false,
  compass: (degrees) => hud?.point(degrees),
  score(path) {
    const { sights, secrets } = score(progress, places.get(path)!, true)
    return { part: share(progress, places.get(path)!), long: `${sights.found} of ${sights.total} sights, ${secrets.found} of ${secrets.total} secrets` }
  },
  arms: (path) => places.get(path)?.arms,
  flag: (path) => places.get(path.split('/')[0])?.arms,
  abroad(path) {
    const [land, home] = [places.get(path)!, here!].map((p) => address(p)[0])
    return land && home && land !== home ? { name: land.info.name, flag: land.arms } : undefined
  },
  sign: (id) => continents[id],
  refused: (message) => hud!.say(message),
  ride: (what) => hud!.offer(from(what)),
  rides: (what) => from(what)[0]?.voyage.name,
  secret({ id }, ride) {
    const place = here!, news = progress.add(place.path, id)
    hud!.secret(place, id, ride && from(ride))
    if (!news) return
    sound.found(stage.world!.touches.found)
    hud!.progressed(place, 'secrets')
  },
  sight: seen,
  sing(id) {
    const place = here!
    // Nobody who asked for less movement gets it unasked. It is on the card.
    if (!place.songs[id] || matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    void sing(place, id)
    return true
  },
  // Whoever asked for less movement never gets the show unasked, so there it is enough to be complete.
  won: () => parties.had(here!.path) || (complete(progress, here!) && matchMedia('(prefers-reduced-motion: reduce)').matches),
  read: (id) => !!here!.info.rewards?.[id] || progress.has(here!.path, id),
})
logbook = new Logbook(progress, go, (place) => party(place), account, (p) => void board(p))
hud = new Hud(document.querySelector('#hud')!, progress, {
  go,
  logbook: () => logbook!.open(here!),
  night: () => (stage.dark = !stage.dark),
  recentre: () => stage.recentre(),
  north: () => stage.faceNorth(),
  closed: () => stage.leave(),
  party: (place) => party(place),
  sing: (place, id) => void sing(place, id),
  skip: () => stage.endParty(),
  aside: (pixels) => stage.aside(pixels),
  board: (p) => void board(p),
  ashore() {
    const { voyage, stop } = stage.world!.journey!, { port } = voyage.stops[stop], { path } = town(riding!, voyage.stops[stop])!
    note()
    left = { path, id: voyage.id, port, home: !!voyage.homeward }
    if (path === here!.path) cruise(); else go(path)
  },
  cruise,
  berthed: () => void scout(),
  tickets: (id) => logbook!.tickets(here!, id),
  won: (id) => { if (!matchMedia('(prefers-reduced-motion: reduce)').matches) void logbook!.pocket(here!, id) },
  near: (id) => stage.near(id),
  likeness: () => portrait(stage.renderer, stage.world!.journey!.likeness, [54, 24]),
})
progress.onChange(() => { hud!.refresh(); stage.scores() })
onKept(() => stage.scores())

/** The show for a complete place. It is played on its own map, so go there first if need be. */
let invited: Place | null = null
async function party(place: Place, other?: Finale) {
  if (place !== here) { invited = place; return go(place.path) }
  invited = null
  const finale = other ?? await place.finale?.().catch((error) => void console.error(error))
  if (place !== here || document.body.classList.contains('partying')) return
  const first = !parties.had(place.path) && complete(progress, place) && !matchMedia('(prefers-reduced-motion: reduce)').matches
  hud!.partying()
  parties.mark(place.path, true)
  const after = () => { if (here === place) hud!.partied(place, finale ?? undefined) }
  // The first time, its sticker goes on the Wanderbook before there is anything to read.
  stage.celebrate(finale ?? undefined, () => { if (here !== place) return; if (first) void logbook!.award(place, after); else after() })
}
/** Everything a map needs before it can be built. */
const fetched = (place: Place) => Promise.all([place.scene(), Promise.all(place.children.map(async (c) => ({ path: c.path, info: c.info, landmark: await c.landmark?.() }))), around(place), touched(place), read(place), Promise.race([answers(place.path), wait(1000).then(() => undefined)])]) // on a slow line it is quicker to work everything out
type Fetched = Awaited<ReturnType<typeof fetched>>
const raise = (place: Place, [def, children, nextDoor, touches, , tape]: Fetched) => ({ def, world: quickly(tape, () => new World(place.info, def, children, sound, nextDoor, touches)) })

let activeDef: Fetched[0] | undefined
function present(place: Place, { world, def }: ReturnType<typeof raise>, journey?: Journey) {
  const previous = here, old = stage.world
  // Stage callbacks read here while building the labels.
  here = place
  try {
    hud!.show(place, !!def.globe, !!journey)
    if (journey) stage.cross(world, def, journey)
    else stage.show(world, def)
  } catch (error) {
    here = previous
    stage.detach()
    if (previous && old && activeDef) {
      if (old.journey) old.embark()
      hud!.show(previous, !!activeDef.globe)
      stage.show(old, activeDef)
    }
    throw error
  }
  activeDef = def
  old?.dispose()
}

/** The maps on the way to the next port. They are built while she lies in this one, one at a time, so that nothing has to wait while she sails. */
const ready = new Map<string, ReturnType<typeof raise>>()
const clear = (but: string[] = []) => { for (const [path, { world }] of ready) if (!but.includes(path)) { world.dispose(); ready.delete(path) } }
async function scout() {
  const journey = stage.world!.journey!, maps = journey.ahead.filter((path) => path && path !== here!.path), still = () => stage.world!.journey === journey && !journey.sailing
  clear(maps)
  const all = maps.map((path) => ({ path, load: fetched(places.get(path)!).catch(() => null) })) // if it fails, it is tried again when we come to it
  for (const { path, load } of all) {
    const got = await load
    do await wait(700); while (logbook!.isOpen) // so that the pages turn smoothly
    if (!still()) return
    if (got && !ready.has(path)) {
      try { ready.set(path, raise(places.get(path)!, got)) }
      catch (error) { console.warn('Could not prepare map', path, error) }
    }
  }
}
/** From one map to the next, under way or straight to the next port. */
async function cross(journey: Journey, to: Onward) {
  const mine = ++trip, place = places.get(to.map)!, still = () => mine === trip && stage.world!.journey === journey
  retryButton?.remove()
  let candidate: World | undefined
  curtain.shut(Promise.resolve(undefined), journey.light.night! > 0.5) // no white flash in the middle of the night
  try {
    const [next] = await Promise.all([ready.get(to.map) ?? fetched(place), wait(380)])
    if (!still()) { if (mine === trip) curtain.open(); return }
    const { def, world } = ready.get(to.map) ?? raise(place, next as Fetched)
    candidate = world
    ready.delete(to.map)
    const on = new Journey(world, journey.voyage, journey.vessel, [], place.path)
    on.take(to, journey)
    present(place, { world, def }, on)
    history.replaceState(null, '', link(place.path) + location.search) // one journey is one step back
    document.title = `${place.info.name} · Wanderbook`
    if (!to.sailing) on.onArrive?.()
  } catch (error) {
    console.error(error)
    if (candidate && candidate !== stage.world) candidate.dispose()
    if (mine === trip && here !== place) { cruise(); offerRetry(place) }
  }
  await wait(60)
  if (mine === trip) curtain.open()
}

/** On board, on the map where the journey begins. `riding` is the country that it belongs to. */
let boarding: Passage | null = null, riding: Place | null = null
/** Where we went ashore last, and since which stop we had sailed on without a gap. */
let sailed: { id: string; home: boolean; stop: number; from: number } | null = null
async function board(p: Passage) {
  const { at, voyage, stop } = p, map = quay(p), whole = grand(map, at)
  if (map !== here) { boarding = p; return go(map.path) }
  boarding = null
  const world = stage.world!
  const load = await Promise.all([voyage.vessel(), Promise.all(whole ? voyage.stops.map((s) => (s.mark ?? town(at, s)?.landmark)?.()) : [])]).catch((error) => { console.error(error); hud!.say(`The ${voyage.kind} could not come in. Try reloading the page.`) })
  if (!load || stage.world !== world) return
  world.embark() // off the one we came with, if we change here
  const journey = new Journey(world, voyage, ...load, whole ? '' : map.path)
  journey.onLeave = (to) => void cross(stage.world!.journey!, to)
  journey.from = sailed && sailed.id === voyage.id && sailed.home === !!voyage.homeward && sailed.stop === stop ? sailed.from : stop
  journey.lie(stop)
  riding = at
  stage.board(journey)
  hud!.aboard(at, journey, () => stage.world!.journey!)
}

function seen(id: string, ride?: Object3D) {
  const place = here!, news = !place.info.rewards?.[id] && progress.add(place.path, id)
  sound.note(76, { voice: 'glass', vol: 0.06 })
  hud!.sight(place, id, ride && from(ride))
  if (news) hud!.progressed(place, 'sights')
}
/** The song of a sight, and then its card. */
async function sing(place: Place, id: string) {
  const song = await place.songs[id]().catch((error) => void console.error(error))
  if (place !== here || document.body.classList.contains('partying')) return
  if (!song) return seen(id)
  hud!.partying()
  stage.celebrate(song, () => { hud!.back(); if (here === place) seen(id) })
}
/** After arriving: is there a show to see? Nobody who asked for less movement gets one unasked. */
async function welcome(place: Place) {
  const due = () => !overview(place) && complete(progress, place) && !parties.had(place.path) && !matchMedia('(prefers-reduced-motion: reduce)').matches
  if (due() && place !== invited) { await Promise.race([account.ready, wait(4000)]); if (place !== here) return } // it may have been seen on another device
  if (boarding && place === quay(boarding)) void board(boarding)
  else if (place === invited || due()) void party(place)
}

/** Only with `npm run dev` and ?shows in the address: buttons for the shows a place can choose between. */
async function rehearse(place: Place) {
  const { open, picker } = await import('./dev/shows')
  if (!open()) return
  const now = await place.finale?.()
  if (here === place) await picker(place.path, now, (finale) => { stage.world!.recast(); void party(place, finale) })
}

/** How it works is only worth saying where there is something to find. */
let greeted = false
let retryButton: HTMLButtonElement | undefined
function offerRetry(place: Place) {
  retryButton?.remove()
  const button = document.createElement('button')
  button.className = 'retry-place'
  button.textContent = place.info.name + ' could not load. Try again'
  button.onclick = () => {
    if (here) go(place.path)
    else void travel()
  }
  document.body.append(button)
  button.focus()
  retryButton = button
}

let trip = 0
async function travel() {
  retryButton?.remove()
  const place = asked(location)
  // Whoever copies the address gets the one with the picture, also after coming in by an old link.
  if (location.hash || location.pathname !== link(place.path)) history.replaceState(null, '', link(place.path) + location.search)
  const mine = ++trip
  if (place !== invited) invited = null
  if (boarding && place !== quay(boarding)) boarding = null
  if (place === here) { stage.recentre(); curtain.open(); return } // back again before the next place had loaded
  let candidate: World | undefined
  try {
    const small = touched(place)
    const enter = async () => {
      if (here) await stage.enter(place.path)
      if (mine !== trip) return
      curtain.shut(small.then((t) => t.arrival))
      if (here) await wait(380)
    }
    const [got] = await Promise.all([fetched(place), enter(), small])
    if (mine !== trip) return
    const { def, world } = raise(place, got)
    candidate = world
    stage.endParty()
    if (import.meta.env.DEV) document.querySelector('#shows')?.remove()
    clear()
    present(place, { world, def })
    document.title = `${place.info.name} · Wanderbook`
  } catch (error) {
    console.error(error)
    if (candidate && candidate !== stage.world) candidate.dispose()
    if (mine !== trip) return
    if (here) {
      history.replaceState(null, '', link(here.path) + location.search)
      stage.recentre()
    }
    curtain.open()
    offerRetry(place)
    return
  }
  await wait(60)
  if (mine !== trip) return
  curtain.open()
  if (here !== place) return
  if (import.meta.env.DEV) void rehearse(place)
  await wait(900)
  if (mine !== trip) return
  if (progress.empty && !greeted && !overview(place)) { greeted = true; hud!.say('Tap anything that looks interesting. The square signs show the big sights. The small secrets you have to find yourself, but an empty dot has a clue.', 9) }
  void welcome(place)
}
addEventListener('popstate', travel) // back and forward, and a # typed behind the address
for (const type of ['pointerdown', 'keydown']) addEventListener(type, () => sound.wake(), { capture: true })
void account.start()
await travel()

if (import.meta.env.DEV) Object.assign(window, { wanderbook: { stage, progress, go, places, board, async party(path = here!.path, show?: string) { const other = show ? await (await import('./dev/shows')).named(path, show) : undefined; stage.world!.recast(); return party(places.get(path)!, other) } } })
