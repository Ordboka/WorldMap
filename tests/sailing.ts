import * as T from 'three'
import { describe, expect, test } from 'vitest'
import { grand as whole, places, town, type Place } from '@/core/registry'
import { arrives, homeward, leaves, over } from '@/core/voyage'
import { Journey, type Onward } from '@/engine/journey'
import type { Sound } from '@/engine/sound'
import { parts } from '@/engine/view'
import { World } from '@/engine/world'

const sound = new Proxy({}, { get: () => () => {} }) as Sound

const built = new Map<string, Promise<World>>()
/** Every map is built once, because many journeys cross the same ones. */
const raise = (place: Place, id = '', key = `${place.path} ${id}`) => { if (!built.has(key)) built.set(key, (async () => new World(place.info, await place.scene(), await Promise.all(place.children.map(async (c) => ({ path: c.path, info: c.info, landmark: await c.landmark?.() }))), sound))()); return built.get(key)! }

const journeys = [...places.values()].flatMap((place) => place.voyages.flatMap((v) => [v, homeward(v)]).map((voyage) => ({ place, voyage, name: `${voyage.name} to ${voyage.to}` })))
const PARTS = 4

/** One of the four parts of all the journeys, each in a file of its own, so that they run side by side. The way home crosses the same maps as the way out, so those two stay together. */
export function sail(part: number) {
  if (part === 1) welcome()
  describe.each(journeys.filter((_, i) => (i >> 1) % PARTS === part - 1))('$name', ride)
}

const welcome = () => test('people come to meet whoever sailed all the way from Bergen, and nobody else', async () => {
  const { voyage } = journeys.find((j) => j.voyage.id === 'coast' && !j.voyage.homeward)!, vessel = await voyage.vessel(), last = voyage.stops.length - 1, path = 'norway/finnmark/kirkenes'
  const world = await raise(places.get(path)!), crowd = () => world.root.getObjectsByProperty('type', 'Mesh').length, before = crowd()
  const ride = (from: number, sailing: boolean) => { const j = new Journey(world, voyage, vessel, [], path); j.from = from; j.take({ map: path, stop: sailing ? last - 1 : last, part: sailing ? over(voyage, last - 1, 'norway').length - 1 : 0, sailing }, j); world.embark(j); return j }
  expect(ride(3, false).met).toBe(false)
  world.embark()
  expect(crowd()).toBe(before)
  const ship = ride(0, true)
  for (let i = 0; i < 900 && ship.sailing; i++) world.update(0.05)
  expect(ship.stop).toBe(last)
  expect(ship.met).toBe(true)
  world.embark()
  expect(crowd()).toBeGreaterThan(before)
})

function ride({ place, voyage }: (typeof journeys)[number]) {
  const { stops } = voyage, train = voyage.kind !== 'ship'
  test('calls at places that exist, in the order of the clock', () => {
    for (const s of stops) expect(s.mark ?? town(place, s)?.landmark, s.port).toBeTruthy()
    const times = stops.flatMap((s) => [arrives(s), leaves(s)])
    expect(times).toEqual([...times].sort((a, b) => a - b))
  })
  test('goes on from the map where it came in', () => {
    stops.slice(1).forEach((s, i) => {
      const way = over(voyage, i, place.path), next = i + 2 < stops.length && over(voyage, i + 1, place.path)
      for (const [map] of way) expect(places.has(map), map).toBe(true)
      expect(way.map(([, until]) => until), s.port).toEqual([...new Set(way.map(([, until]) => until))].sort((a, b) => a - b))
      expect(way.at(-1)![1]).toBe(1)
      if (next) expect(next[0][0], s.port).toBe(way.at(-1)![0])
    })
  })
  const maps = [...new Set(stops.slice(1).flatMap((_, i) => over(voyage, i, place.path).map(([map]) => map)))]
  test.each(maps)('stays on the water or the rails, on the map, and clear of the towns: %s', async (path) => {
    const grand = whole(places.get(path)!, place), world = await raise(places.get(path)!, voyage.id) // what is hidden for one journey must not stay hidden for the next
    const journey = new Journey(world, voyage, await voyage.vessel(), grand ? await Promise.all(stops.map((s) => (s.mark ?? town(place, s)!.landmark!)())) : [], grand ? '' : path)
    world.embark(journey)
    // Everything else that stands in the sea: headlands, rigs, islands. Not her own dots, and not the ship she stands in for. The Arctic Circle is painted on the water, and she may cross that.
    journey.root.visible = false
    journey.hide(true)
    world.root.updateMatrixWorld(true)
    const { scenery } = parts(world), down = new T.Vector3(0, -1, 0), { size } = journey, mouths = world.charts.get(voyage.id)?.lane.dark ?? [], canal = (world.routes.get(voyage.id)?.[0].points[0].y ?? 0) > 0, sky = !train && (size > 3 || canal) ? Math.min(0.3 * size, new T.Box3().setFromObject(journey.ship).max.y + 0.03) : 20, top = (x: number, z: number) => sky - scenery.reach(new T.Ray(new T.Vector3(x, sky, z), down), 0, 40) // in a town and on a canal she goes under the bridges
    const aground: string[] = []
    let calls = 0, gone: Onward | undefined
    journey.onArrive = () => calls++
    journey.onLeave = (to) => (gone = to)
    let before = 0
    for (let i = 0; i < stops.length - 1; i++) over(voyage, i, place.path).forEach(([map], part, way) => {
      if (map !== path) return
      const calling = world.charts.get(voyage.id)?.lane.nodes
      if (calling && !part) expect(calling).toContain(stops[i].port)
      if (calling && part === way.length - 1) expect(calling).toContain(stops[i + 1].port)
      gone = undefined
      const was = calls
      journey.take({ map, stop: i, part, sailing: true }, journey)
      expect(journey.time).toBeGreaterThanOrEqual(before)
      for (let k = 0; journey.sailing && !gone && k < 2000; k++) {
        world.update(0.05)
        const where = `${stops[i].port} ${(journey.way * 100).toFixed(0)}% at`, off = (x: number, z: number) => !world.kit.land.inside(x, z, 0.2)
        if (train) {
          // The land is cut for the rails, so nothing may reach above the floor of a carriage: neither ground nor scenery.
          // On the map of a county it runs on the rails that were there, over crossings, under bridges and into tunnels.
          for (const car of journey.cars) {
            const { x, y, z } = car.position, over = grand ? top(x, z) : y + 0.18 * size - scenery.reach(new T.Ray(new T.Vector3(x, y + 0.18 * size, z), down), 0, 40)
            if (off(x, z) ? grand : grand ? world.ground(x, z) > y + 0.02 || over > y + 0.06 : car.visible && !mouths.some((m) => Math.hypot(m.x - x, m.z - z) < 0.5 * size) && over > y + 0.06 * size + 0.05) aground.push(`${where} ${x.toFixed(2)}, ${z.toFixed(2)}: ground ${world.ground(x, z).toFixed(2)}, top ${over.toFixed(2)}, rail ${y.toFixed(2)}`)
            if (grand) for (const s of journey.signs) if (Math.hypot(s.at.x - x, s.at.z - z) < 0.24) aground.push(`${s.port} is in the way near ${stops[i].port}`)
          }
        } else {
          const { x, z } = journey.ship.position, a = journey.ship.rotation.y
          for (const [p, q] of [[0, 0], [0.24, 0], [-0.22, 0.05], [-0.22, -0.05], [0.12, 0.05], [0.12, -0.05]]) {
            const u = p * size, v = q * size, px = x + Math.cos(a) * u + Math.sin(a) * v, pz = z - Math.sin(a) * u + Math.cos(a) * v
            // Her bow swings over the quay when she turns, but she herself stays afloat. She comes and goes over the rim of a county, but not on the map of the whole country.
            if (off(px, pz) ? grand : (grand && world.ground(px, pz) > 0.02) || top(px, pz) > (journey.berthing && p ? 0.32 : 0.09 * Math.min(2, Math.max(1, size)))) aground.push(`${where} ${px.toFixed(2)}, ${pz.toFixed(2)}: ${top(px, pz).toFixed(2)}`)
            if (grand) for (const s of journey.signs) if (Math.hypot(s.at.x - px, s.at.z - pz) < 0.24) aground.push(`${s.port} is in the way near ${stops[i].port}`)
          }
        }
        expect(journey.time).toBeGreaterThanOrEqual(before)
        before = journey.time
      }
      if (part === way.length - 1) expect(calls).toBe(was + 1)
      else expect(gone).toEqual({ map: way[part + 1][0], stop: i, part: part + 1, sailing: true })
    })
    expect([...new Set(aground)]).toEqual([])
    world.embark()
    expect(world.root.children).not.toContain(journey.root)
    expect(world.doors.every((d) => d.group.visible)).toBe(true)
  }, 60_000)
}
