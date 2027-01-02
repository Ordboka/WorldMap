// The folder tree under src/locations IS the map. There is no list to edit: adding
// norway/stavanger/location.ts is enough for Stavanger to exist inside Norway.
import type { Design, LocationInfo, SceneDef } from './types'
import type { Finale } from '@/engine/party'
import { berth, homeward, type Stop, type Voyage } from './voyage'
import type { NextDoor } from '@/engine/beyond'
import { fleets, type Fleet } from '@/engine/cars'
import type { Touches } from '@/engine/touches'
import type { Landmark } from '@/engine/world'
import { touch, type BorderData, type LineData } from '@/engine/border'

export interface Place {
  /** 'norway/oslo/sagene': folder, URL and logbook key in one. */
  path: string
  /** Its texts (`clue`, `fact`, `more`, `source` and `topics`) are only there after `read()`. */
  info: LocationInfo
  parent?: Place
  children: Place[]
  /** Address of the picture on its sign: the coat of arms of a county or municipality (`arms.webp` in its folder), the flag of a country (`flag.svg`). */
  arms?: string
  /** Its own paper and buttons. Without one it has those of the place around it. */
  design?(): Design
  scene(): Promise<SceneDef>
  landmark?(): Promise<Landmark>
  /** What makes the show for a complete place its own. */
  finale?(): Promise<Finale>
  /** Its great journeys: ships and trains that call at the places inside. */
  voyages: Voyage[]
  /** How you arrive, what a find sounds like, what is below and how night falls. */
  touches?(): Promise<Touches>
  /** A sight can have a whole show of its own, on the entire map: songs/<id of the sight>.ts. It plays when somebody taps the sight, before the card opens. */
  songs: Record<string, () => Promise<Finale>>
  /** Where the places inside are, by folder. */
  borders?(): Promise<Record<string, BorderData>>
  /** Its own border, much finer than the one its parent has. */
  border?(): Promise<BorderData>
  /** The borders between them. */
  lines?(): Promise<LineData>
}

const infos = import.meta.glob<LocationInfo>('/src/locations/**/location.ts', { eager: true, import: 'default' })
type Texts = Pick<LocationInfo, 'secrets' | 'sights' | 'rewards' | 'topics'>
const texts = import.meta.glob<Texts>('/src/locations/**/location.ts', { query: '?texts', import: 'default' })
const scenes = import.meta.glob<SceneDef>('/src/locations/**/scene.ts', { import: 'default' })
const landmarks = import.meta.glob<Landmark>('/src/locations/**/landmark.ts', { import: 'default' })
const arms = import.meta.glob<string>('/src/locations/**/arms.webp', { eager: true, query: '?url', import: 'default' })
const flags = import.meta.glob<string>('/src/locations/**/flag.svg', { eager: true, query: '?url', import: 'default' })
const designs = import.meta.glob<() => Design>('/src/locations/**/design.ts', { eager: true, import: 'default' })
/** Of a country: what people drive there, by folder. The counties and towns without one of their own have that of the place around them. */
const driven = import.meta.glob<Record<string, Fleet>>('/src/locations/*/cars.ts', { eager: true, import: 'default' })
const finales = import.meta.glob<Finale>('/src/locations/**/finale.ts', { import: 'default' })
const voyages = import.meta.glob<Voyage[]>('/src/locations/**/voyages.ts', { eager: true, import: 'default' })
const touches = import.meta.glob<Touches>('/src/locations/**/touches.ts', { import: 'default' })
const songs = import.meta.glob<Finale>('/src/locations/**/songs/*.ts', { import: 'default' })
const borders = import.meta.glob<Record<string, BorderData>>('/src/locations/**/counties.json', { import: 'default' })
const fine = import.meta.glob<BorderData>('/src/locations/**/border.json', { import: 'default' })
const lines = import.meta.glob<LineData>('/src/locations/**/lines.json', { import: 'default' })

const ROOT = '/src/locations/'
export const places = new Map<string, Place>()

for (const file of Object.keys(infos).sort((a, b) => a.length - b.length)) {
  const path = file.slice(ROOT.length, -'/location.ts'.length)
  const parent = places.get(path.slice(0, path.lastIndexOf('/')))
  if (path.includes('/') && !parent) throw new Error(`${path} has no parent: add a location.ts one folder up`)
  const place: Place = {
    path,
    info: infos[file],
    parent,
    children: [],
    arms: arms[`${ROOT}${path}/arms.webp`] ?? flags[`${ROOT}${path}/flag.svg`],
    design: designs[`${ROOT}${path}/design.ts`],
    scene: scenes[`${ROOT}${path}/scene.ts`],
    landmark: landmarks[`${ROOT}${path}/landmark.ts`],
    finale: finales[`${ROOT}${path}/finale.ts`],
    voyages: voyages[`${ROOT}${path}/voyages.ts`] ?? [],
    touches: touches[`${ROOT}${path}/touches.ts`],
    songs: Object.fromEntries(Object.entries(songs).filter(([f]) => f.startsWith(`${ROOT}${path}/songs/`)).map(([f, load]) => [f.slice(f.lastIndexOf('/') + 1, -3), load])),
    borders: borders[`${ROOT}${path}/counties.json`],
    border: fine[`${ROOT}${path}/border.json`],
    lines: lines[`${ROOT}${path}/lines.json`],
  }
  const [country] = path.split('/')
  const fleet = driven[`${ROOT}${country}/cars.ts`]?.[path.slice(country.length + 1)] ?? (parent && fleets.get(parent.info))
  if (fleet) fleets.set(place.info, fleet)
  places.set(path, place)
  parent?.children.push(place)
}
for (const p of places.values()) if (p.info.within) {
  const parent = places.get(p.info.within)
  if (!parent) throw new Error(`${p.path} is within ${p.info.within}, but there is no such folder`)
  p.parent = parent
  parent.children.push(p)
}
for (const p of places.values()) p.children.sort((a, b) => a.info.name.localeCompare(b.info.name))

const ids = ({ info }: Place) => [...Object.keys(info.secrets), ...Object.keys(info.sights ?? {})]
const was = [...places.values()].flatMap((p) => (p.info.was ?? []).map((old): [string, Place] => [old, p]))
/** Where finds have moved to: 'norway/alesund#jazz' → 'norway/more-romsdal/molde'. A whole folder that moved brings along everything that is still in it; what is listed by name has gone somewhere else. */
export const moved = new Map([
  ...was.filter(([old]) => !old.includes('#')).flatMap(([old, p]) => family(p).flatMap((q) => ids(q).map((id): [string, string] => [`${old}${q.path.slice(p.path.length)}#${id}`, q.path]))),
  ...was.filter(([old]) => old.includes('#')).map(([old, p]): [string, string] => [old, p.path]),
])
/** The place at a path. An old link to a place that has moved deeper into the tree still finds it. */
export function lookup(path: string): Place | undefined {
  const here = places.get(path), folder = was.find(([old]) => path === old || path.startsWith(`${old}/`))
  if (here || folder) return here ?? places.get(folder![1].path + path.slice(folder![0].length))
  return was.some(([old]) => old.startsWith(`${path}#`)) ? [...places.values()].find((p) => p.path.endsWith(path.slice(path.lastIndexOf('/')))) : undefined
}

/** The top of the map, where everybody starts. */
export const world = places.get('world')!
/** The address of a place. Every place has a page of its own there (scripts/pages.mjs), so that a link can show what it leads to. */
export const link = (path: string) => (path === world.path ? '/' : `/${path}/`)
const meant = (text: string) => { try { return lookup(decodeURIComponent(text).replace(/^#?\/*|\/+$/g, '')) } catch { return undefined } }
/** The place an address is about. All places used to share one page, and had their path behind a #: those links go on working. */
export const asked = ({ pathname, hash }: { pathname: string; hash: string }) => meant(hash) ?? meant(pathname) ?? world
/** A map that only shows the way to other maps: the world, or a continent. */
export const overview = ({ info: { kind } }: Place) => kind === 'world' || kind === 'continent'
export const countries = [...places.values()].filter((p) => p.info.kind === 'country')

/** The other places on the parent's map that have a border, and those of a country across it. `next` is true for those that share it with this one. */
export async function around({ path, parent }: Place): Promise<NextDoor> {
  const folder = path.slice(path.lastIndexOf('/') + 1), [all, lines] = await Promise.all([parent?.borders?.(), parent?.lines?.()]), mine = all?.[folder]
  // Neighbourhoods have no borders on file. Their scene says who is next door. The rest of the grey land leads back to the place they are a part of.
  if (!mine) {
    const plain = (p: Place, above = false) => ({ path: p.path, info: p.info, border: [], next: false, above })
    return { around: parent ? [...(all ? [] : parent.children.filter((p) => p.path !== path).map((p) => plain(p))), plain(parent, true)] : [], lines: [] }
  }
  const seen = (country: Place, borders: Record<string, BorderData>) => country.children.flatMap((p) => { const border = borders[p.path.slice(country.path.length + 1)]; return p.path !== path && border ? [{ path: p.path, info: p.info, border, next: touch(mine, border) }] : [] })
  // The land across the border belongs to the counties of another country. Its own lines towards us are there already.
  const abroad = (await Promise.all(countries.filter((c) => c !== parent && c.borders).map(async (c) => ({ all: seen(c, await c.borders!()), lines: await c.lines?.() ?? [] })))).filter((c) => c.all.some((p) => p.next))
  return {
    around: [...seen(parent!, all), ...abroad.flatMap((c) => c.all)],
    lines: [...(lines ?? []).filter((l) => l[0] !== folder && l[1] !== folder), ...abroad.flatMap((c) => c.lines.filter((l) => l[1] !== 'abroad'))],
  }
}
/** Root first, the place itself last. */
export function trail(place: Place): Place[] {
  return place.parent ? [...trail(place.parent), place] : [place]
}
const reading = new Map<Place, Promise<unknown>>(), had = new Set<Place>()
const fetchTexts = async (place: Place) => {
  const { info } = place, { secrets, sights, rewards, topics } = await texts[`${ROOT}${place.path}/location.ts`]()
  for (const [id, s] of Object.entries(secrets)) Object.assign(info.secrets[id], s)
  for (const [id, s] of Object.entries(sights ?? {})) Object.assign(info.sights![id], s)
  for (const [id, s] of Object.entries(rewards ?? {})) Object.assign(info.rewards![id], s)
  info.topics = topics
  had.add(place)
}
/** Are its texts there, and those of the places around it, whose topics it may use? */
export const legible = (place: Place) => trail(place).every((p) => had.has(p))
/** Fetches them, once. What fails is tried again the next time. Call this before showing any text of a place. */
export async function read(place: Place) {
  await Promise.all(trail(place).map((p) => {
    if (!reading.has(p)) reading.set(p, fetchTexts(p).catch((error) => { reading.delete(p); throw error }))
    return reading.get(p)
  }))
}
/** The same, from the country down: for stamps and addresses, where the rest goes without saying. */
export const address = (place: Place) => trail(place).filter((p) => !overview(p))
/** The place and everything inside it. */
export function family(place: Place): Place[] {
  return [place, ...place.children.flatMap(family)]
}

/** Every journey, and the map it is on. It may call at places in other countries too. */
export const journeys = () => [...places.values()].flatMap((at) => at.voyages.map((voyage) => ({ at, voyage })))
/** Is this the map with the whole journey on it, and every town as a small model? Whoever rides a tram is in the town itself. */
export const grand = (map: Place, at: Place) => map === at && at.info.kind === 'country'
/** Where a journey belongs: in its country, or in the part of the world around them all when it crosses a border. */
export const region = ({ at, voyage }: { at: Place; voyage: Voyage }): Place => {
  const lands = new Set(voyage.stops.map((s) => trail(town(at, s)!).find(({ info }) => info.kind === 'country') ?? at))
  return lands.size > 1 ? trail(at).find(({ info }) => info.kind === 'country')?.parent ?? at : [...lands][0]
}
/** The place to get off at. */
export const town = (at: Place, { place }: Stop) => places.get(place.startsWith('/') ? place.slice(1) : `${at.path}/${place}`)

/** A journey from one of its stops. `voyage` is already the way we go, there or home. */
export interface Passage { at: Place; voyage: Voyage; stop: number }
/** There, home, or both, from stop number `stop` on the way out. */
export const ways = (at: Place, voyage: Voyage, stop: number): Passage[] => {
  const last = voyage.stops.length - 1
  return [...(stop < last ? [{ at, voyage, stop }] : []), ...(stop > 0 ? [{ at, voyage: homeward(voyage), stop: last - stop }] : [])]
}
/** Everywhere we can go with journey `id` from the stop nearest to `here`. `closest` is what the map itself says. */
export function passages(here: Place, id: string, closest?: (stops: Voyage['stops']) => number | undefined): Passage[] {
  const { at, voyage: out } = journeys().find(({ voyage }) => voyage.id === id) ?? {}
  if (!at || !out) return []
  // The town we are in is its own stop. A map knows what is near. Anywhere else it is the stop of the town or county we are a part of, or the nearest as the crow flies.
  const { stops } = out, calls = stops.map((s, i) => ({ i, place: town(at, s)! })), near = trail(here), part = calls.filter(({ place }) => near.includes(place)).sort((a, b) => b.place.path.length - a.place.path.length)[0]
  if (!near.includes(at) && !part && !calls.some(({ place }) => trail(place).includes(here))) return []
  const own = part?.place === here && !here.children.length ? part.i : undefined
  return ways(at, out, own ?? closest?.(stops) ?? part?.i ?? stops.reduce((best, s, i) => (crow(here, s) < crow(here, stops[best]) ? i : best), 0))
}
/** As the crow flies, in degrees. */
const crow = ({ info: { coords: spot } }: Place, { at: [lat, lon] }: Stop) => (spot ? Math.hypot(lat - spot[0], (lon - spot[1]) * Math.cos((lat * Math.PI) / 180)) : 0)
/** Everything that leaves from the stop nearest to a ship or train with the journeys `ids`. Stops in this place come first. `far` is how far away a stop is on the map, if it is on it. */
export function departures(here: Place, ids: string[], far: (stop: Stop) => number | undefined = () => undefined): Passage[] {
  const closest = (stops: Stop[]) => { const on = stops.flatMap((s, i) => { const d = far(s); return d === undefined ? [] : [{ i, d }] }); return on.sort((a, b) => a.d - b.d)[0]?.i }
  const stop = ({ voyage, stop: i }: Passage) => voyage.stops[i], away = (p: Passage) => far(stop(p)) ?? 1e3 + crow(here, stop(p))
  const all = ids.map((id) => passages(here, id, closest)).filter((w) => w.length).sort(([a], [b]) => away(a) - away(b)), calls = all.filter(([p]) => { const place = town(p.at, stop(p))!; return trail(place).includes(here) || trail(here).includes(place) }), best = calls.length ? calls : all
  return platform(best.filter(([p]) => stop(p).port === stop(best[0][0]).port).flat())
}
/** Which stop of a voyage is at the same station or quay as this one. The name is not enough: Stockholm and Norrköping both have a Rådhuset. */
export const calls = ({ stops }: Voyage, { port, at: [lat, lon] }: Voyage['stops'][number]) => stops.findIndex((s) => s.port === port && Math.hypot(s.at[0] - lat, (s.at[1] - lon) / 2) < 0.4)
/** All that leaves from the same station or quay: what was tapped comes first, and then whatever else calls there. */
export function platform([first, ...more]: Passage[]): Passage[] {
  if (!first) return []
  const { kind, stops } = first.voyage, from = stops[first.stop], own = new Set([first, ...more].map((p) => p.voyage.id))
  const all = [first, ...more, ...journeys().filter(({ voyage: v }) => v.kind === kind && !own.has(v.id)).flatMap(({ at, voyage }) => { const i = calls(voyage, from); return i < 0 ? [] : ways(at, voyage, i) })]
  // Two trains to the same city by the same way are one choice.
  return all.filter((p, i) => all.findIndex((q) => bound(q) === bound(p)) === i)
}
/** The map on which it lies there. */
export const quay = ({ at, voyage, stop }: Passage) => places.get(berth(voyage, stop, at.path))!
/** Where a passage leads. Two ways to the same city are told apart by what they pass. */
export const bound = ({ voyage: { to, through, stops }, stop }: Passage) => (stops.slice(stop + 1).some((s) => s.port === through) ? `${to} via ${through}` : to)
/** The small things of a place. How you arrive and the sound of a find come from the place around it if it has none of its own, but not from a whole country. */
export async function touched(place: Place): Promise<Touches> {
  const above = place.parent && !overview(place.parent) && place.parent.info.kind !== 'country' ? touched(place.parent) : undefined
  const [own, around] = await Promise.all([place.touches?.(), above])
  const regionalDusk = own?.regionalDusk ?? (own?.inherit?.dusk === false ? undefined : around?.regionalDusk)
  return {
    arrival: own?.inherit?.arrival === false ? undefined : around?.arrival,
    found: own?.inherit?.found === false ? undefined : around?.found,
    dusk: regionalDusk,
    ...own,
    regionalDusk,
  }
}
