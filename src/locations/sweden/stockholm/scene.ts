import * as T from 'three'
import { defineScene } from '@/core/types'
import { carries } from '@/core/voyage'
import { TAU, dice, lerp } from '@/engine/ease'
import { fairway, round } from '@/engine/lane'
import { dress, journey, run, shuttle, type Line } from '../land'
import { home } from '../shared'
import { liner } from '../gotland/models'
import { bus, train, turns, waxholmBoat } from '../vehicles'
import { finds } from './finds'
import { CITY, COURSE, august, ground, outer } from './ground'
import place from './location'
import { city, skerry, smoke, steamer, summerhouse, yacht } from './models'
import { secrets } from './secrets'
import { sights } from './sights'
import seaways from './seaways.json'
import { mariefred, steaming } from '../mariefred'
import * as ships from '../../norway/ships'

/** Where boats go round, by real places. Every one of these keeps clear of the land. */
const LANES: Record<string, [lat: number, lon: number][]> = {
  north: [[59.6, 19.0], [59.54, 19.12], [59.55, 19.3], [59.63, 19.34], [59.65, 19.14]],
  south: [[58.85, 18.45], [58.95, 18.7], [59.05, 18.8], [59.0, 19.0], [58.85, 18.85]],
  far: [[59.2, 19.1], [59.4, 19.25], [59.45, 19.5], [59.25, 19.55], [59.1, 19.3]],
  finland: [[59.72, 19.22], [59.71, 19.34], [59.72, 19.44], [59.765, 19.43], [59.775, 19.34], [59.76, 19.22]],
  strait: [[58.8, 18.0], [58.72, 18.2], [58.8, 18.4], [58.83, 18.2]],
}
export default defineScene(place, {
  // From the south, a little from the sea: the city in the middle, the lake behind it on the left, the islands in front.
  view: { yaw: 14, pitch: 46, distance: 37, target: [0.8, 0, 1.2], portrait: { yaw: 8, pitch: 52, distance: 53, target: [0.4, 0, -0.4] } },
  // An afternoon in the last week of August.
  sky: { day: ['#78b2de', '#ffe3bd'] },
  build({ kit, root, sound, sparks, secret, act, every, locate, beyond, waters }) {
    const land = ground(), sea = (x: number, z: number) => land.height(x, z) < -0.02 && land.inside(x, z)
    kit.island(root, { r: land.rim, top: kit.water('#2a7aa6', '#8ccfdd'), soil: '#2c6d92', rock: '#69707c' })
    const lines = dress(kit, root, land, { tint: august, step: 0.15, sea: ['#2a7aa6', '#8ccfdd'] })
    waters('stockholm', journey(land, [[lines.south, [58.98, 16.7], [59.265, 18]]], [[59.265, 18, 'Stockholm']])); for (const id of ['malmo', 'west']) waters(id, journey(land, [[lines.south]], [[59.265, 18, 'Stockholm']])); const trip = fairway(seaways.mariefred, { height: land.height, size: 1.5 }); waters('mariefred', { lane: trip, size: 1.5, far: 1.2, across: true }); waters('gotland', { lane: fairway(seaways.gotland), size: 2.4, far: 1.4 }); for (const id of ['night', 'dala']) waters(id, journey(land, [[lines.north]], [[59.385, 17.985, 'Stockholm']]))
    locate(land.locate); beyond(land)
    city(kit, root, { norr: land.spot('norrmalm'), soder: land.spot('soder') })

    // ---------- houses, and a cottage with a jetty on every island that has room for one ----------
    const hall = land.spot('sigtuna'), mine = land.spot('ytterby') // nobody builds in front of these two
    for (const h of land.homes) if (h.y > 0.04 && land.clear(h.x, h.z) > 0.38 && Math.hypot(h.x - hall.x, h.z - hall.z - 0.85) > 0.7 && Math.hypot(h.x - mine.x + 0.6, h.z - mine.z - 0.65) > 0.65) kit.box(home(kit, root, h.i % 7 === 3 ? 'ochre' : h.i % 7 === 5 ? 'town' : h.i % 9 === 4 ? 'shed' : 'falu', h.x, h.z, { y: h.y - 0.02, turn: h.turn, i: h.i }), '#a59a90', 0.23, 0.14, 0.32, 0, -0.14, 0)
    const course = new T.CatmullRomCurve3(COURSE.map(([a, b]) => land.locate(a, b).setY(0))).getSpacedPoints(60); course.forEach((v) => land.keep(v.x, v.z, 0.16))
    trip.legs.forEach((l) => l.getSpacedPoints(40).forEach((v) => land.keep(v.x, v.z, 0.5))) // no jetties in the way of the steamer, and no trees in front of her
    const quay = land.locate(...CITY); land.keep(quay.x + 1.1, quay.z + 0.85, 0.6) // where the boats lie in the evening, and are to be seen
    const busy = [land.spot('birka'), land.spot('boats')], cottages: [number, number][] = [], clear = (x: number, z: number) => land.lakes.every((l) => !(x > l.x0 && x < l.x1 && z > l.z0 && z < l.z1))
    for (let i = 0; i < 9000 && cottages.length < 62; i++) {
      const x = (dice(i, 41) - 0.5) * 34, z = (dice(i, 42) - 0.5) * 34; if (!land.own(x, z) || !clear(x, z) || !land.inside(x, z) || land.height(x, z) < 0.06 || !land.free(x, z, 0.19) || land.clear(x, z) < 0.42 || land.homes.some((h) => Math.hypot(h.x - x, h.z - z) < 0.6) || !land.level(x, z, 0.14, 0.1) || busy.some((s) => Math.hypot(x - s.x, z - s.z) < 2) || cottages.some(([a, b]) => Math.hypot(a - x, b - z) < 0.9)) continue
      // Which way the water is.
      const way = Array.from({ length: 12 }, (_, k) => (k / 12) * TAU).map((a) => { const s = [0.1, 0.2, 0.3, 0.4, 0.5].find((d) => sea(x + Math.sin(a) * d, z + Math.cos(a) * d)); return { a, s: s ?? 9, open: [0.45, 0.6, 0.75].every((d) => sea(x + Math.sin(a) * d, z + Math.cos(a) * d)) } }).filter((w) => w.open && w.s < 0.45).sort((p, q) => p.s - q.s)[0]
      if (!way) continue
      cottages.push([x, z]); land.keep(x, z, 0.24); summerhouse(kit, root, x, land.floor(x, z) - 0.015, z, way.a, i, Math.max(0.2, way.s + 0.12))
    }

    // ---------- forest: dense and dark inland, thin and wind-blown further out, and nothing at all at the end ----------
    land.plant(1250, (x, z, m, i) => {
      const far = outer(x, z); if (dice(i, 1) > (m > 42 ? 0.92 : 0.36) * (1 - far) + 0.12 * (1 - far) || far > 0.93) return
      const size = (0.34 + 0.2 * dice(i, 2)) * (1 - 0.35 * far)
      if (dice(i, 6) < 0.3) return (a, b, y) => birch(a, b, size, y)
      if (dice(i, 6) < 0.3 + 0.55 * Math.min(1, far * 4 + 0.25)) return (a, b, y) => pine(a, b, size, y)
      return (a, b, y) => kit.spruce(root, a, b, size, y, { color: ['#2c6046', '#2f6a48', '#386f49'][i % 3] })
    }, { room: 0.25 })
    /** The tree of the rocks: a bare red trunk with a flat dark head. */
    function pine(x: number, z: number, h: number, y: number) { const g = kit.group(root, x, y, z); g.scale.setScalar(h); g.rotation.y = x * 9; kit.disk(g, '#b5714a', 0.045, 0.72, 0, 0, 0, 0.03, 6); kit.ball(g, '#3f7350', 0.27, 0.03, 0.8, 0, 0.13); kit.ball(g, '#4a7f56', 0.18, -0.13, 0.66, 0.05, 0.09) }
    function birch(x: number, z: number, h: number, y: number) { const g = kit.group(root, x, y, z); g.scale.setScalar(h); kit.disk(g, '#f2efe6', 0.04, 0.5, 0, 0, 0, 0.03, 6); kit.ball(g, '#9dbb52', 0.23, 0, 0.7, 0, 0.35) }
    // The last islands are only rocks, thousands of them. Some have heather, and in the west there are none.
    const lanes = Object.fromEntries(Object.entries(LANES).map(([k, v]) => [k, new T.CatmullRomCurve3(v.map(([a, b]) => land.locate(a, b).setY(0)), true)])), wake = [...Object.values(lanes).flatMap((c) => c.getSpacedPoints(60)), ...course], rocks: [number, number, number][] = [], sites = (['vaxholm', 'boats', 'mail', 'birka', 'sandhamn', 'crayfish'] as const).map((k) => land.spot(k))
    for (let i = 0; i < 6000 && rocks.length < 230; i++) {
      const x = lerp(-6, 13, dice(i, 51)), z = lerp(-13, 17, dice(i, 52)), far = outer(x, z), r = 0.05 + 0.1 * dice(i, 53) ** 2
      if (far < 0.12 || dice(i, 54) > 1.15 - Math.max(0, (x - 1.6) * 0.8 + (z - 2) * 0.6 - 4) / 3.4 || !sea(x, z) || [0, 1, 2, 3, 4, 5].some((k) => !sea(x + Math.cos(k) * (r + 0.12), z + Math.sin(k) * (r + 0.12))) || wake.some((v) => Math.hypot(v.x - x, v.z - z) < r + 0.42) || sites.some((s) => Math.hypot(s.x - x, s.z - z) < s.r + 1.15) || rocks.some(([a, b, q]) => Math.hypot(a - x, b - z) < r + q + 0.1)) continue
      rocks.push([x, z, r]); skerry(kit, root, x, z, r, i)
    }

    // ---------- on rails and roads ----------
    const north = turns(kit, root, every, 4, ['night', 'pendel', 'ic'], { to: { pendel: ['40 Uppsala C', '40 Södertälje'] } }), south = turns(kit, root, every, 4, ['snall', ['sj3000', 'stockholm'], ['sj', 'west']]), nynas = train(kit, root, 'pendel', 3, { to: ['43 Nynäshamn', '43 Bålsta'] }), roslag = train(kit, root, 'roslag', 3, { to: ['27 Kårsta', '27 Östra station'] }), arlanda = train(kit, root, 'arlanda', 3, { to: ['Arlanda', 'Stockholm C'] })
    const buses = ([['e18', '639 Hallstavik', '639 Tekniska högsk'], ['r76', '641 Hallstavik', '641 Norrtälje'], ['r222', '474 Hemmesta', '474 Slussen']]).map(([k, ...to]) => { const g = kit.live(root); bus(kit, g, 'sl', { len: 0.34, h: 0.12, w: 0.1, y: 0.03, to: to as [string, string] }); return { g, k } }), cars = ['#e8e8e4', '#2f4f7a', '#8f9296', '#3f6a4c', '#c9a24a'].map((c) => { const g = kit.car(root, c); g.scale.setScalar(0.4); return g })

    // ---------- and at sea ----------
    const yachts = [['north', 0], ['north', 0.52], ['south', 0.2], ['south', 0.65], ['far', 0.1], ['far', 0.35], ['far', 0.62], ['far', 0.86], ['strait', 0.3], ['strait', 0.8]].map(([k, off], i) => ({ g: yacht(kit, root, 0.5 + 0.12 * (i % 3), ['#ffffff', '#24466e', '#f4efe2', '#8a2f2a'][i % 4]), lane: lanes[k as string], off: off as number }))
    const white = steamer(kit, root, 0.95), puff = smoke(kit, white, white.funnel), quick = kit.live(root), maja = mariefred(kit, root, 0.5), reek = steaming(kit, maja, 0.5), sails = round(maja, trip, { size: 1.5, speed: 0.3, wait: 8 }); waxholmBoat(kit, quick, 0.62)
    const big = ships.liner(kit, kit.live(root), 'viking', 1.7), visby = carries(liner(kit, root, 1.5), 'gotland')
    /** The red ship from Kapellskär to Finland, seven storeys high. */
    const gulls = Array.from({ length: 9 }, (_, i) => ({ b: kit.gull(root, 0, 0, 0, 0.5), at: land.locate([59.47, 59.1, 60.05][i % 3], [19.0, 18.75, 18.95][i % 3]), i })), clouds = [[-9, 6.6, -12, 1.2], [10, 6.2, -11, 1], [16, 5.8, 2, 0.9]].map(([x, y, z, s]) => kit.cloud(root, x, y, z, s))
    const sail = (o: T.Object3D, c: T.CatmullRomCurve3, k: number, lean = 0) => { const u = ((k % 1) + 1) % 1, p = c.getPointAt(u), d = c.getTangentAt(u); o.position.set(p.x, 0.02, p.z); o.rotation.set(lean, Math.atan2(-d.z, d.x), 0, 'YXZ') }
    /** Up and down the line. The last carriage leads on the way back, so that the train never jumps or folds up at its end. */
    const ride = (cars: T.Object3D[], line: Line, t: number, speed: number, [a, b]: [number, number] = [0, line.way.long]) => { const own = 0.48 * (cars.length - 1), from = a + own + 0.3, to = b - 0.3, long = to - from, k = (t * speed) % (2 * long + 4), back = k > long + 2; run(cars, line, back ? to - own - Math.min(long, k - long - 2) : from + Math.min(long, k), back) }
    every((t) => {
      ride(arlanda, lines.north, t + 6, 0.75, [0, lines.north.way.long * 0.45]); shuttle(north, lines.north, t + 9, 0.6, [lines.north.way.long * 0.47 + 0.3, lines.north.way.long - 0.3]); shuttle(south, lines.south, t, 0.8, [0.3, lines.south.way.long - 0.3]); ride(nynas, lines.nynas, t + 3, 0.5); ride(roslag, lines.roslag, t + 9, 0.45)
      buses.forEach(({ g, k }, i) => shuttle([g], lines[k], t + i * 7, 0.42, undefined, 0.48, 0.03)); cars.forEach((g, i) => { const l = lines[['e4', 'e20', 'e18', 'e4', 'r76'][i]]; shuttle([g], l, t + i * 9 + 5, 0.55, undefined, 0.48, 0.03) })
      yachts.forEach(({ g, lane, off }, i) => sail(g, lane, off + t * 0.008, 0.1 + 0.05 * Math.sin(t * 0.8 + i)))
      sail(white, lanes.south, 0.42 + t * 0.008); puff(t); sails(t + 30); reek(t); sail(quick, lanes.north, 0.26 + t * 0.008); sail(big, lanes.finland, t * 0.018); sail(visby, lanes.south, 0.92 + t * 0.008)
      gulls.forEach(({ b, at, i }) => { const a = t * 0.4 + Math.floor(i / 3) * 2.1; b.position.set(at.x + Math.cos(a) * (0.8 + i * 0.07), 1.1 + 0.15 * Math.sin(t * 0.7 + i) + i * 0.05, at.z + Math.sin(a) * 0.7); b.rotation.y = -a - Math.PI / 2; b.flap(t * 7 + i) }); clouds.forEach((q, i) => { q.position.x += 0.0012 * Math.sin(t * 0.05 + i) })
    })

    const world = { kit, root, sound, sparks, secret, act }
    sights(world); secrets(world); finds(world)
  },
})
