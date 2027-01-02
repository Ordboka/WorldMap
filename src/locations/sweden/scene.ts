import * as T from 'three'
import { defineScene } from '@/core/types'
import { carries, type Voyage } from '@/core/voyage'
import { PARENT } from '@/engine/beyond'
import { within } from '@/engine/border'
import { cutting, distance, legs, rails } from '@/engine/journey'
import { drive, layer, shuttle } from '@/engine/railway'
import { TAU, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { P2 } from '@/engine/kit'
import { readTerrain, type TerrainData } from '@/engine/terrain'
import { counties } from './counties'
import place from './location'
import { coffee, islands, lucia } from './finds'
import { PLAIN as NEXT, nextDoor } from './nextdoor'
import { BLUE, YELLOW, doll, limb, show } from './shared'
import data from './terrain.json'
import { LEVEL, bridged, dug, fairway, juno, water as canal } from './canal'
import { liner } from './gotland/models'
import { coastTrain, dalaTrain, inlandTrain, kustTrain, malmoTrain, merakerTrain, sleeper, snallTrain, stockholmTrain, westTrain } from './vehicles'
import voyages from './voyages'
import water from './water.json'

const SIZE = 1.4, RIM = { r: 23, squeeze: 0.54, turn: -0.27, x: -1, z: 0 }
/** The pale counties are flat, a step above the countries next door. The great lakes lie just below them. */
const PLAIN = 0.085, LAKE = 0.07
const PALE = '#bcc2aa'
/** Level ground for the finds: where, and how wide. A county keeps a spot free for its own landmark. */
const SITES = { dagenh: [60.33, 14.55, 1.05], number: [61.55, 13.75, 0.75], lucia: [58.45, 13.55, 0.8], coffee: [61.72, 16.2, 0.8], islands: [59.15, 19.55, 0.8] } satisfies Record<string, [lat: number, lon: number, r: number]>

export default defineScene(place, {
  view: { yaw: 2, pitch: 50, distance: 52, target: [-1.4, 0, 2.7], portrait: { yaw: -8, pitch: 46, distance: 46, target: [-1, 0, -0.6] } },
  build({ kit, root, sound, sparks, secret, act, every, locate, country, beyond, pages, routes }) {
    const flatMap = readTerrain(data as TerrainData, { rise: 0.74, size: SIZE }), at = (lat: number, lon: number): P2 => { const v = flatMap.locate(lat, lon); return [v.x, v.z] }
    const shires = counties(flatMap.locate, pages), lakes = water.lakes.map(({ ring }) => { const p = Array.from({ length: ring.length / 2 }, (_, i): P2 => at(ring[i * 2], ring[i * 2 + 1])), xs = p.map((v) => v[0]), zs = p.map((v) => v[1]); return { ring: p, box: [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)], mid: [xs.reduce((a, b) => a + b, 0) / p.length, zs.reduce((a, b) => a + b, 0) / p.length] as P2, y: LAKE } })
    const lakeAt = (x: number, z: number) => lakes.find(({ ring, box: [l, r, t, b] }) => x > l && x < r && z > t && z < b && within(ring, x, z))
    // A lake in the hills lies as high as its lowest shores, once the county around it is in colour.
    for (const l of lakes) if (shires.open(...l.mid)) { const hs = l.ring.map(([x, z]) => flatMap.height(x, z)).sort((a, b) => a - b); l.y = Math.max(LAKE, hs[Math.floor(hs.length / 4)] - 0.03) }
    const sites = Object.entries(SITES).map(([id, [lat, lon, r]]) => { const v = flatMap.locate(lat, lon); return { id, x: v.x, z: v.z, r, y: v.y } })
    // The railways get a level bed, and run on over the flat land on the other side of the border.
    const waterway = fairway(voyages.find((v) => v.id === 'juno')!, flatMap.locate), dig = dug(waterway), route = (v: Voyage) => v.stops.flatMap((s) => [...(s.via ?? []), s.at]).map(([lat, lon]) => flatMap.locate(lat, lon))
    // Her lakes are as high as her canal, so that she gets from one to the other.
    for (const l of lakes) if (waterway.some((leg) => leg.getSpacedPoints(60).some((v) => within(l.ring, v.x, v.z)))) l.y = LEVEL
    const ways = Object.fromEntries(voyages.map((v) => [v.id, v.id === 'juno' ? waterway : v.kind === 'ship' ? legs(v, flatMap.locate) : rails(v, flatMap.locate, bridged(waterway, flatMap.height, new T.CatmullRomCurve3(route(v), false, 'centripetal').getSpacedPoints(300)))])), tracks = voyages.filter((v) => v.kind === 'train').map((v) => ways[v.id]), beds = tracks.map(cutting), offRail = tracks.map(distance)
    routes(ways)
    const land = readTerrain(data as TerrainData, { rise: 0.74, size: SIZE, shape: (y, x, z) => dig(beds.reduce((h, bed) => bed(h, x, z), lie(y, x, z)), x, z) })
    function lie(y: number, x: number, z: number) {
      const lake = lakeAt(x, z); if (lake) return lake.y - 0.05
      if (!shires.open(x, z)) return PLAIN
      for (const s of sites) y = lerp(s.y, y, ramp(Math.hypot(x - s.x, z - s.z), s.r, s.r + 0.6))
      // The hills come down to the pale county next door, or its border would hang on a cliff.
      let far = 0.6; for (const r of [0.45, 0.3, 0.15]) for (let k = 0; k < 8; k++) if (!shires.open(x + Math.cos(k * 0.785) * r, z + Math.sin(k * 0.785) * r)) { far = r; break }
      return Math.max(PLAIN, far < 0.6 ? lerp(PLAIN + 0.02, y, ramp(far, 0, 0.6)) : y)
    }
    locate(land.locate)
    kit.island(root, { ...RIM, top: kit.water('#2d7ea8', '#79c7d6'), soil: '#2c6d92', rock: '#69707c' })
    land.build(kit, root, (m, z, wobble, x) => {
      if (!shires.open(x, z)) return PALE
      const snow = 1420 + z * 12 + wobble * 260 // the snow line drops as you go north
      if (m > snow) return '#f4f8fa'
      if (m > snow - 480) return shires.tint(wobble > 0.5 ? '#a7a795' : '#98a08a', x, z, 0.25)
      return shires.tint(m > 420 ? '#7f9f66' : wobble > 0.5 ? '#79ab5e' : '#6fa258', x, z, 0.5)
    })
    shires.draw(kit, root, land.height)
    const blue = kit.water('#23699a', '#7fc4d8')
    for (const { ring, mid, y } of lakes) if (flatMap.height(...mid) > 0 && shires.of(...mid)) kit.area(root, shires.open(...mid) ? blue : '#8fb4c0', ring, { y: y - 0.03, h: 0.03, soft: false })
    canal(kit, root, waterway, (x, z) => flatMap.height(x, z) > 0 && !lakeAt(x, z))
    const spot = (lat: number, lon: number) => land.locate(lat, lon), { country: abroad } = nextDoor(kit, root, { size: SIZE, rim: RIM, spot, height: land.height })
    const ground = (x: number, z: number) => Math.max(land.height(x, z), abroad(x, z) ? NEXT : 0)
    country((x, z) => (land.height(x, z) > 0 ? undefined : abroad(x, z)))
    // Norway has a map of its own. Everybody else leads back to Europe.
    beyond({ height: ground, own: (x, z) => land.height(x, z) > 0 || !abroad(x, z), whose: (x, z) => (abroad(x, z) === 'NO' ? 'norway' : PARENT) })

    // Forest is what most of Sweden is, wherever it is in colour.
    const doors = [...pages.values()].flatMap((c) => (c ? [at(...c)] : [])), clear = (x: number, z: number) => sites.every((s) => Math.hypot(x - s.x, z - s.z) > s.r + 0.2) && doors.every(([a, b]) => Math.hypot(x - a, z - b) > 0.85)
    for (let i = 0, n = 0; i < 9000 && n < 700; i++) {
      const x = -10 + 18 * dice(i, 1), z = -20 + 39.5 * dice(i, 2), h = land.height(x, z); if (h < PLAIN || h > 0.55 || !shires.open(x, z) || lakeAt(x, z) || offRail.some((far) => far(x, z) < 0.2) || !clear(x, z) || dice(i, 3) > 0.4 + 0.45 * Math.sin(x * 1.9) * Math.sin(z * 1.4) + (z < 9 ? 0.25 : -0.15)) continue
      n++; if (z > 12 || dice(i, 4) > 0.9) kit.tree(root, x, z, 0.3 + 0.1 * dice(i, 5), h - 0.02, '#7fae55'); else kit.spruce(root, x, z, 0.32 + 0.14 * dice(i, 5), h - 0.02, { color: ['#2f6148', '#2a5641', '#38694c'][i % 3] })
    }

    // ---------- Dagen H ----------
    if (shires.open(sites[0].x, sites[0].z)) {
      const s = sites[0], g = kit.live(root, s.x, s.y + 0.02, s.z), A = 0.82, B = 0.56, LANE = 0.085, oval = (a: number, out: number): [number, number] => [Math.cos(a) * (A + out), Math.sin(a) * (B + out)]
      kit.path(g, '#5f6168', Array.from({ length: 16 }, (_, i) => oval((i / 16) * TAU, 0)), 0.34, { y: 0.012, closed: true })
      for (let i = 0; i < 30; i++) { const [x, z] = oval((i / 30) * TAU, 0), [u, v] = oval(((i + 0.45) / 30) * TAU, 0); kit.rod(g, '#f4f1e6', [x, 0.014, z], [u, 0.014, v], 0.009) }
      // The hexagon with the H and the arrow that was on everything that year.
      const board = kit.live(g, 0, 0, 0), hand = kit.live(board, 0, 0.78, 0.03)
      kit.rod(board, '#8b9096', [0, 0, 0], [0, 0.5, 0], 0.022); const disc = kit.disk(board, YELLOW, 0.33, 0.04, 0, 0.78, -0.02, 0.33, 6); disc.rotation.x = Math.PI / 2; const rim = kit.disk(board, BLUE, 0.36, 0.03, 0, 0.78, -0.025, 0.36, 6); rim.rotation.x = Math.PI / 2
      for (const x of [-0.12, 0.12]) kit.box(hand, BLUE, 0.06, 0.32, 0.02, x, -0.16, 0); kit.box(hand, BLUE, 0.2, 0.06, 0.02, 0, -0.03, 0); kit.cut(hand, BLUE, [[0.09, 0.14], [0.23, 0.14], [0.16, 0.24]], 0.02, -0.04, 0.02, 0)
      const cars = ['#c8402f', '#f0ead8', '#3f78b5', '#5b9a63', '#e2a93a', '#7c4a8a'].map((c, i) => { const car = kit.car(g, c); car.scale.setScalar(0.47); return { car, way: i % 2 ? 1 : -1, from: (i / 6) * TAU } })
      const pose = (t: number, wobble: number) => cars.forEach(({ car, way, from }, i) => {
        const go = 1.0 * ramp(t, 0.3, 3.6) + 1.0 * ramp(t, 7, 11.4), a = from + way * go * TAU, right = ramp(t, 4.7 + i * 0.05, 5.7 + i * 0.05) * (1 - ramp(t, 11.9, 12.8)), side = lerp(-1, 1, right) * way, turn = way * 0.55 * (hop(t, 4.7, 5.7) - hop(t, 11.9, 12.8)) + wobble * Math.sin(i * 2 + wobble * 40)
        const [x, z] = oval(a, side * LANE), dx = -Math.sin(a) * A * way, dz = Math.cos(a) * B * way
        car.position.set(x, 0.015, z); car.rotation.y = Math.atan2(-dz, dx) - turn
      })
      const beep = () => { sound.note(72, { voice: 'brass', dur: 0.12, vol: 0.08 }); sound.note(76, { voice: 'brass', dur: 0.12, vol: 0.07, delay: 0.16 }) }
      secret('dagenh', g, {
        seconds: 13,
        cues: [[0.4, () => sound.glide(80, 150, { dur: 2.6, type: 'sawtooth', vol: 0.04 })], [3.8, () => sound.tune('76:.5 72:1', { bpm: 160, voice: 'bell', vol: 0.12 })], [4.8, beep], [6.6, () => { for (const d of [0, 0.35]) sound.note(79, { voice: 'bell', dur: 0.8, vol: 0.16, delay: d }) }], [7, () => { sound.glide(80, 170, { dur: 3.6, type: 'sawtooth', vol: 0.04 }); sound.tune('67 67 69 71 72:2 r 74 72 71 69 67:2', { bpm: 210, voice: 'brass', vol: 0.07 }) }]],
        play(t) {
          pose(t, 0)
          // Ten to five: stop. Five o’clock: go.
          hand.rotation.y = 0; board.scale.setScalar(1 + 0.18 * hop(t, 3.7, 4.3) + 0.18 * hop(t, 6.5, 7.1))
        },
        idle(t) { pose(0, 0.12 * Math.sin(t * 1.3)) },
        focus: 0.17, look: [0, 0.2, 0], walk: [[0, 0, 42]], photo: 5.2,
      })
    }

    // ---------- the Swedish number ----------
    if (shires.open(sites[1].x, sites[1].z)) {
      const s = sites[1], g = kit.live(root, s.x, s.y + 0.01, s.z), phone = kit.live(g, 0, 0.14, 0), horn = kit.live(phone, 0, 0.27, 0), RED = '#c8372d'
      kit.disk(g, '#8a6a4c', 0.27, 0.15, 0, -0.01, 0, 0.25, 12); kit.disk(g, '#c9a878', 0.235, 0.01, 0, 0.138, 0, 0.235, 12)
      kit.cut(phone, RED, [[-0.2, 0], [0.2, 0], [0.12, 0.2], [-0.12, 0.2]], 0.24); const dial = kit.disk(phone, '#f4efe2', 0.075, 0.02, 0, 0.1, 0.118, 0.075, 18); dial.rotation.x = Math.PI / 2; for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; kit.ball(phone, '#33343c', 0.012, Math.cos(a) * 0.05, 0.1 + Math.sin(a) * 0.05, 0.14) }
      for (const x of [-0.08, 0.08]) kit.box(phone, '#33343c', 0.03, 0.05, 0.1, x, 0.2, 0)
      kit.rod(horn, RED, [-0.17, 0.02, 0], [0.17, 0.02, 0], 0.028); for (const x of [-1, 1]) kit.disk(horn, RED, 0.06, 0.06, x * 0.17, -0.03, 0, 0.045, 12)
      // Five Swedes who said they would not mind. Which one it will be, nobody knows.
      const COATS = ['#2f6fae', '#d8a53a', '#4f8a5a', '#b9503c', '#6b5a94'], HAIR = ['#e2c069', '#6d4630', '#c9c5bd', '#b0602f', '#e2c069'], HOPS = [1.6, 1.9, 2.2, 2.5, 2.85, 3.25, 3.75, 4.4], ORDER = [0, 1, 2, 3, 4, 0, 1, 2], LUCKY = 2
      const folk = COATS.map((c, i) => { const a = 0.45 + (i / 4) * (Math.PI - 0.9), d = doll(kit, g, c, { hair: HAIR[i], ...(i === 3 ? { skirt: '#7a3a4c' } : {}) }), arm = limb(kit, d, c, 1), cell = kit.live(arm, 0.02, -0.19, 0.02); kit.box(cell, '#22242e', 0.035, 0.07, 0.015, 0, -0.03, 0); return { d, arm, x: -Math.cos(a) * 0.62, z: Math.sin(a) * 0.5 + 0.08, turn: 0 } })
      const lamp = kit.live(g), wave = limb(kit, folk[LUCKY].d, COATS[LUCKY], -1), talk = kit.live(g); kit.cone(lamp, kit.lit(YELLOW), 0.07, 0.13, 0, 0, 0, 4).rotation.x = Math.PI
      kit.ball(talk, '#ffffff', 0.23, 0, 0, 0, 0.13, 0.05); kit.cone(talk, '#ffffff', 0.05, 0.12, -0.06, -0.2, 0, 4); kit.sign(talk, 'HEJ!', 0.13, 0, 0, 0.055, { bg: '#ffffff', ink: BLUE, font: '800 100px system-ui, sans-serif' })
      const ring = () => { for (const d of [0, 0.12, 0.24, 0.36]) sound.note(d % 0.24 ? 88 : 84, { voice: 'bell', dur: 0.1, vol: 0.09, delay: d }) }
      secret('number', g, {
        seconds: 9.5,
        cues: [[0.1, ring], [0.9, ring], ...HOPS.map((h, i): [number, () => void] => [h, () => sound.note(67 + (i % 5) * 2, { voice: 'wood', dur: 0.12, vol: 0.14 })]), [4.6, () => sound.tune('72:.5 76:.5 79:1', { bpm: 240, voice: 'glass', vol: 0.12 })], [5.4, () => sparks.burst(new T.Vector3(s.x + folk[LUCKY].x, s.y + 0.7, s.z + folk[LUCKY].z), { n: 22, colors: [BLUE, YELLOW], up: 1, speed: 0.7 })], [5.6, () => sound.glide(300, 420, { dur: 0.35, vol: 0.06 })], [6.4, () => sound.glide(260, 360, { dur: 0.5, vol: 0.05 })]],
        play(t) {
          const bell = hold(t, 0.1, 0.15, 0.6, 0.65) + hold(t, 0.9, 0.95, 1.4, 1.45), up = hold(t, 1.5, 1.9, 8.2, 8.7)
          horn.position.set(0.02 * Math.sin(t * 60) * bell, 0.27 + 0.05 * bell + 0.34 * up, 0); horn.rotation.z = 0.9 * up; phone.rotation.z = 0.07 * Math.sin(t * 55) * bell
          folk.forEach(({ d, arm, x, z }, i) => { const k = hold(t, 0.9 + i * 0.1, 1.3 + i * 0.1, 8.5, 9.1), mine = i === LUCKY ? ramp(t, 4.7, 5.1) * (1 - ramp(t, 8, 8.4)) : 0; show(d, k, 0.72); d.position.set(x, 0.01 + 0.09 * hop(t, 4.5, 4.9) * +(i === LUCKY), z); d.rotation.y = 0.5 * -x; arm.rotation.x = lerp(-0.7, -2.75, mine) })
          const n = HOPS.filter((h) => h <= t).length, a = folk[ORDER[Math.max(0, n - 1)]], b = folk[ORDER[Math.min(ORDER.length - 1, Math.max(0, n - 1))]]
          show(lamp, hold(t, 1.4, 1.6, 7.8, 8.2)); lamp.position.set((a.x + b.x) / 2, 0.68 + 0.03 * Math.sin(t * 8), a.z)
          wave.rotation.x = 0; wave.rotation.z = -2.5 * hold(t, 5.2, 5.5, 7.6, 8) - 0.35 * Math.sin(t * 11) * hold(t, 5.4, 5.6, 7.5, 7.7)
          show(talk, pop(part(t, 5.2, 5.6)) * (1 - ramp(t, 7.7, 8.1))); talk.position.set(folk[LUCKY].x + 0.2, 0.86, folk[LUCKY].z)
        },
        idle(t) { const k = Math.max(0, Math.sin(t * 0.9) - 0.82) * 5; horn.position.y = 0.27 + 0.03 * k; phone.rotation.z = 0.05 * Math.sin(t * 50) * k },
        focus: 0.12, look: [0, 0.38, 0.2], walk: [[0, 0, 24]], photo: 5.9,
      })
    }

    const stage = { kit, root, sound, sparks, secret, act }, stand = (id: string, f: (g: typeof stage, s: (typeof sites)[number]) => void) => { const s = sites.find((q) => q.id === id)!; if (shires.open(s.x, s.z)) f(stage, s) }
    stand('lucia', lucia); stand('coffee', coffee); stand('islands', islands)

    // ---------- life ----------
    // Each train keeps to its own part of the rails that several lines share.
    const lay = layer(kit, root, ground), railways = Object.fromEntries(voyages.filter((v) => v.kind === 'train').map((v) => [v.id, lay(ways[v.id])])), wagons = (n: number, draw: typeof malmoTrain, id: string) => Array.from({ length: n }, (_, i) => { const g = kit.live(root); draw(kit, g, i); return carries(g, id) })
    const trains = ([['gothenburg', wagons(4, malmoTrain, 'gothenburg'), 0.05, 0.9, 0.02, 0.3], ['stockholm', wagons(4, stockholmTrain, 'stockholm'), 0.05, 0.68, 0.021, 0.55], ['malmo', wagons(4, snallTrain, 'malmo'), 0.3, 0.86, 0.022, 0.1], ['night', wagons(5, sleeper, 'night'), 0.05, 0.95, 0.011, 0.35], ['jamtland', wagons(2, merakerTrain, 'jamtland'), 0.08, 0.92, 0.04, 0.2], ['west', wagons(5, westTrain, 'west'), 0.52, 0.9, 0.03, 0.8], ['dala', wagons(5, dalaTrain, 'dala'), 0.4, 0.85, 0.034, 0.4], ['kust', wagons(4, kustTrain, 'kust'), 0.2, 0.5, 0.06, 0.25], ['karlskrona', wagons(3, coastTrain, 'karlskrona'), 0.48, 0.92, 0.05, 0.3], ['inland', wagons(1, inlandTrain, 'inland'), 0.03, 0.9, 0.008, 0.1]] as const)
    const ferry = liner(kit, root, 0.62); carries(ferry, 'gotland'); const night = liner(kit, root, 0.62); carries(night, 'oskarshamn'); const steamer = juno(kit, root, 0.5)
    const boats = ([[ferry, ways.gotland, 0.12, 0, 0.08, 1], [night, ways.oskarshamn, 0.1, 2, 0.05, 0.6], [steamer, [new T.CatmullRomCurve3(waterway.flatMap((l, i) => l.points.slice(+(i > 0))), false, 'centripetal')], 0.035, 1.5, 0.08, 1]] as const)
    const gulls = [0, 1].map((i) => kit.gull(ferry, 0, 0.5, 0, 0.5 + i * 0.1)), clouds = [[-7.5, 5.6, -14, 1], [7.5, 5.4, 4, 0.9], [-13, 5.2, 6, 0.8]].map(([x, y, z, k]) => kit.cloud(root, x, y, z, k))
    every((t) => {
      for (const [id, cars, from, to, pace, start] of trains) drive(cars, railways[id], shuttle(from, to, t * pace + start))
      for (const [g, [way], pace, start, from, to] of boats) { const w = t * pace + start, k = (from + to) / 2 - ((to - from) / 2) * Math.cos(w), d = way.getTangentAt(k).multiplyScalar(Math.sin(w) < 0 ? -1 : 1); g.position.copy(way.getPointAt(k)); g.rotation.y = Math.atan2(-d.z, d.x) }
      gulls.forEach((g, i) => { const a = t * 0.9 + i * 2.6; g.position.set(Math.cos(a) * 0.45, 0.5 + 0.08 * Math.sin(t + i), Math.sin(a) * 0.32); g.rotation.y = -a - Math.PI / 2; g.flap(t * 9 + i) })
      clouds.forEach((c, i) => { c.position.x += 0.0012 * Math.sin(t * 0.05 + i) })
    })
  },
})
