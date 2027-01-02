import * as T from 'three'
import { expect, test } from 'vitest'
import { calls as meets, departures, journeys as all, passages, places, platform, region, town, type Place } from '@/core/registry'
import { clock, day, homeward, hours, local, over } from '@/core/voyage'
import { makeKit } from '@/engine/kit'
import type { Sound } from '@/engine/sound'
import { World } from '@/engine/world'
import { TRAINS } from './places/check'

const sound = new Proxy({}, { get: () => () => {} }) as Sound

test('a clock and a calendar for the timetable', () => {
  expect([20.5, 9.75, 13 + 5 / 60, 24].map(clock)).toEqual(['20:30', '09:45', '13:05', '00:00'])
  expect([hours([1, 20.5]), hours([4, 0]), hours([7, 9])].map(day)).toEqual([1, 4, 7])
})

test('the way home is the way out, turned round', () => {
  const [coast] = places.get('norway')!.voyages, home = homeward(coast)
  expect([home.from, home.to, home.stops[0].port, home.stops.at(-1)!.port]).toEqual(['Kirkenes', 'Bergen', 'Kirkenes', 'Bergen'])
  expect(home.stops[1].via).toEqual(coast.stops.at(-1)!.via!.toReversed())
  expect(homeward(home)).toEqual({ ...coast, homeward: false, stops: coast.stops.map((s) => ({ ...s, arrive: s.arrive, leave: s.leave, via: s.via, over: s.over, back: { arrive: s.back.arrive, leave: s.back.leave } })) })
})
test('starts where we are', () => {
  const from = (path: string, id: string) => passages(places.get(path)!, id).map(({ voyage, stop }) => `${voyage.stops[stop].port} to ${voyage.to}`)
  expect(from('norway/vestland/bergen', 'coast')).toEqual(['Bergen to Kirkenes'])
  expect(from('norway/finnmark/kirkenes', 'coast')).toEqual(['Kirkenes to Bergen'])
  expect(from('norway/vestland/voss', 'bergen')).toEqual(['Voss to Bergen', 'Voss to Oslo'])
  expect(from('norway/nordland/bodo', 'nordland')).toEqual(['Bodø to Trondheim'])
  expect(from('norway/oslo/bjorvika', 'bergen')).toEqual(['Oslo to Bergen'])
  expect(from('sweden', 'coast')).toEqual([])
  expect(from('norway/oslo/sagene', 'tram-oslo')).toEqual(['Torshov to Majorstuen'])
  expect(from('norway/oslo/sentrum', 'tram-oslo')).toEqual(['Kontraskjæret to Sagene', 'Kontraskjæret to Majorstuen'])
  expect(from('norway/oslo', 'stockholm')).toEqual(['Oslo to Stockholm'])
  expect(from('sweden/skane', 'gothenburg')).toEqual(['Malmö to Oslo'])
  expect(from('sweden/norrbotten/abisko', 'night')).toEqual(['Abisko to Narvik', 'Abisko to Stockholm'])
})
test.each([['tram', 2], ['metro', 1]] as const)('a %s belongs to its country and stays in its town, but may go from one map of it to the next', (kind, most) => {
  const lines = all().filter(({ voyage }) => voyage.kind === kind)
  expect(lines.length).toBeGreaterThan(most)
  for (const { at, voyage } of lines) { expect(region({ at, voyage }).info.kind, voyage.id).toBe('country'); voyage.stops.slice(1).forEach((_, i) => { for (const [map] of over(voyage, i, at.path)) expect(map.startsWith(at.path), map).toBe(true) }) }
})
test('a train that does not call here takes you to the nearest stop', () => {
  const from = (path: string, ...ids: string[]) => departures(places.get(path)!, ids).map(({ voyage, stop }) => `${voyage.stops[stop].port} to ${voyage.to}`)
  expect(from('norway/oslo/gronland', 'dovre', 'roros')[0]).toBe('Oslo to Trondheim')
  expect(from('sweden/skane/lund', 'gothenburg', 'malmo')).toEqual(['Malmö to Oslo', 'Malmö to Stockholm', 'Malmö to Karlskrona'])
  // A stop in the place itself comes first, and then all that leaves from there.
  expect(from('norway/buskerud/drammen', 'dovre', 'sorland')[0]).toBe('Drammen to Stavanger')
  expect(from('sweden/vasternorrland/sundsvall', 'malmo', 'night')).toEqual(['Sundsvall to Narvik', 'Sundsvall to Stockholm'])
})
test('only the trains that really run a journey take you on it', async () => {
  const trains = async (path: string) => { const p = places.get(path)!, set = new Set<string>(); new World(p.info, await p.scene!(), [], sound).root.traverse((o) => { if (o.name.startsWith('vehicle') && o.userData.train) set.add(`${o.name.slice(8)}: ${o.userData.voyage ?? 'none'}`) }); return [...set].sort() }
  expect(await trains('norway/telemark')).toEqual(['sorlandet: sorland', 'vy: none'])
  expect(await trains('norway/vestfold')).toEqual(['vy: none'])
  expect(await trains('norway/ostfold')).toEqual(['vy: gothenburg'])
  expect(await trains('sweden/vasternorrland')).toEqual(['night: night', 'norrtag: none', 'sj3000: none'])
}, 30_000)
/** Whose trains they are. `npm run operators` asks the real timetables whether `by` in voyages.ts is right, and this makes sure that the train on the map belongs to that company. */
const FLEET: Record<string, string[]> = { Vy: ['vy', 'bergen'], SJ: ['sj', 'sj3000', 'night', 'ic'], Inlandsbanan: ['inland'], 'SJ Nord': ['dovre', 'nordland', 'roros', 'rauma'], 'Go-Ahead': ['sorlandet'], Snälltåget: ['snall'], Hurtigruten: ['hurtigruten'], 'Fjord Line': ['fjordline'], 'Destination Gotland': ['gotland'], 'Rederi AB Göta Kanal': ['juno'], Öresundståg: ['oresund'], 'Gripsholms-Mariefreds Ångfartygs AB': ['mariefred'] }
/** A train of another company that goes on from a change on the way. */
const ALSO: Record<string, string[]> = { jamtland: ['norrtag'] }
test('every train and ship on a journey belongs to the company that runs it', async () => {
  const wrong: string[] = []
  for (const { voyage: v } of all().filter(({ voyage }) => !local(voyage))) {
    const own = FLEET[v.by]; if (!own) continue
    const g = new T.Group(); (await v.vessel())(makeKit(), g, 1); g.traverse((o) => { if (o.name.startsWith('vehicle ') && !own.includes(o.name.slice(8))) wrong.push(`${v.id}, by ${v.by}, is drawn as ${o.name}`) })
    for (const name of TRAINS[v.id] ?? []) if (!own.includes(name) && !ALSO[v.id]?.includes(name)) wrong.push(`${v.id}, by ${v.by}, is offered by ${name}`)
    if (v.kind === 'train') expect(TRAINS[v.id], `${v.id} in TRAINS of tests/places/check.ts`).toBeDefined()
  }
  expect(wrong).toEqual([])
})
test('a station offers everything that leaves from there', () => {
  const from = (path: string, id: string) => platform(passages(places.get(path)!, id)).map(({ voyage }) => voyage.to)
  expect(from('norway/oslo', 'dovre')).toEqual(['Trondheim', 'Bergen', 'Trondheim', 'Stavanger', 'Malmö', 'Stockholm'])
  expect(from('norway/vestland/bergen', 'coast')).toEqual(['Kirkenes', 'Stavanger'])
  // Two towns may have a stop of the same name.
  const line = (id: string) => all().find(({ voyage }) => voyage.id === id)!.voyage, hall = line('metro-stockholm').stops[2]
  expect(meets(line('metro-stockholm'), hall)).toBe(2)
  expect(meets({ ...line('tram-stockholm'), stops: [{ ...hall, at: [58.5925, 16.1861] }] }, hall)).toBe(-1)
})

// Whoever gets off goes on by tapping the ship or train again, so every stop has it, or its station.
// One that goes somewhere else from the same platform will do: it offers everything that leaves from there.
const calls = [...new Map(all().flatMap(({ at, voyage }) => voyage.stops.map((s): [string, { place: Place; port: string; ids: string[] }] => {
  const place = town(at, s)!, { port } = s, ids = all().filter(({ at, voyage: v }) => v.kind === voyage.kind && v.stops.some((q) => q.port === port && town(at, q) === place)).map(({ voyage: v }) => v.id)
  return [`${place?.path}: ${port}, by ${voyage.kind}`, { place, port, ids }]
})))].map(([name, call]) => ({ name, ...call }))
/** What can be boarded in a place. A city has many stops, and is built once for all of them. */
const aboard = new Map<Place, Promise<string[]>>()
const look = async (place: Place) => {
  const found: string[] = []
  const world = new World(place.info, await place.scene(), await Promise.all(place.children.map(async (c) => ({ path: c.path, info: c.info, landmark: await c.landmark?.() }))), sound)
  world.root.traverse((o) => { if (o.userData.voyage) found.push(...o.userData.voyage.split(' ')) })
  return found
}
test.each(calls)('can be boarded again: $name', async ({ place, ids }) => {
  if (!aboard.has(place)) aboard.set(place, look(place))
  expect((await aboard.get(place)!).filter((id) => ids.includes(id)).length).toBeGreaterThan(0)
}, 60_000)
