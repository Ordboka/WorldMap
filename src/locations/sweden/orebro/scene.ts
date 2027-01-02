import type * as T from 'three'
import { defineScene } from '@/core/types'
import { dice, hold, lerp } from '@/engine/ease'
import { clock } from '@/engine/kit'
import { dress, halt, journey, run, shuttle, type Line } from '../land'
import { manners } from '../manners'
import { flag, home } from '../shared'
import { train, turns } from '../vehicles'
import { ISLE, april, farmed, ground } from './ground'
import place from './location'
import { birch, church, furnace, puff, rainbow, shower, steamTrain } from './models'
import { secrets } from './secrets'
import { sights } from './sights'
import { works } from './works'

export default defineScene(place, {
  // From the south: the plain first, then the woods, then a hundred lakes.
  view: { yaw: -6, pitch: 46, distance: 46, target: [-0.6, 0, 2.2], portrait: { yaw: 0, pitch: 52, distance: 52, target: [0, 0, 0] } },
  // The last week of April. Swedes have a word for this weather, and it is “April weather”.
  sky: { day: ['#6f93bd', '#f3efd6'] },
  build({ kit, root, sound, sparks, secret, act, every, locate, beyond, waters }) {
    const land = ground()
    kit.island(root, { ...ISLE, top: '#aeb5a2', soil: '#8a6248', rock: '#77706c' })
    // No bus stop where the celebration writes its name.
    { const s = land.spot('orebro'); for (const p of land.way('e20').pts) if (p.x < s.x - 1 && Math.abs(p.z - s.z) < 1.4) land.bar(p.x, p.z, 0.05) }
    const lines = dress(kit, root, land, { tint: april, lake: ['#2f6f9c', '#9fd0de'], river: ['#3a7fa6', '#a4d6e2'], road: '#5d5e66' })
    waters('west', journey(land, [[lines.stambanan]]))
    halt(kit, root, land, lines.stambanan, [59.066, 15.11], 'stockholm', 'HALLSBERG')
    waters('stockholm', journey(land, [[lines.varmland, [59.25, 13.9], [58.96, 14.58]], [lines.stambanan, [58.98, 14.6], [59, 16.2]]], [[59.045, 15.1, 'Hallsberg']]))
    locate(land.locate); beyond(land)

    // The camera looks in from the south, so nothing tall grows there.
    const FINDS = ['orebro', 'yard', 'angel', 'rods', 'hill', 'horses', 'loka'] as const, open = (x: number, z: number) => FINDS.some((k) => { const s = land.spot(k); return Math.abs(x - s.x) < s.r + 0.15 && z > s.z && z < s.z + s.r + 1.15 })
    for (const k of FINDS) { const s = land.spot(k); for (const n of [0.4, 0.95]) for (const x of [-0.75, 0, 0.75]) land.keep(s.x + x, s.z + s.r + n, 0.45) }

    // ---------- churches, and the furnaces of the old iron country ----------
    const room = (lat: number, lon: number, r: number) => { const p = land.clearing(lat, lon, r); return land.reserved(...p, 0) && !open(...p) ? p : undefined }
    for (const [lat, lon, wall, size] of [[59.27, 15.33, '#cfc4b0', 1.15], [58.88, 14.86, '#b0573f', 0.95], [59.13, 15.08, '#f5f0e2', 0.95], [59.52, 15.09, '#f3dfa8', 1], [59.6, 15.24, '#f5f0e2', 1], [59.88, 15.02, '#9b3a2c', 0.95], [59.33, 14.62, '#9b3a2c', 1], [59.71, 14.6, '#9b3a2c', 0.85], [59.17, 14.83, '#f5f0e2', 0.85], [59.16, 15.56, '#f5f0e2', 0.85], [59.43, 15.62, '#f5f0e2', 0.9], [58.99, 14.66, '#f5f0e2', 0.8]] as const) { const p = room(lat, lon, 0.32); if (p) church(kit, root, ...p, land.floor(...p) - 0.01, { size: size * 0.95, wall, spire: wall === '#cfc4b0' ? 0.42 : 0.3 }) }
    const smoke = ([[59.66, 15.05], [59.8, 15.1], [59.79, 14.68], [59.95, 14.95], [59.47, 14.72], [59.57, 15.4]] as const).flatMap(([lat, lon], i) => { const p = room(lat, lon, 0.42); if (!p) return []; const g = kit.group(root, p[0], land.floor(...p) - 0.01, p[1]); furnace(kit, g, i); return i % 2 ? [] : [[0, 1, 2].map((n) => puff(kit, g, 0.3 + 0.03 * n))] })

    // ---------- houses: town colours on the plain, painted wood in Nora, red ones in the woods ----------
    const towns = ([[59.28, 15.27, 2.2, 0], [59.13, 15.13, 0.9, 0], [59.32, 14.55, 1.5, 0], [59.05, 15.12, 0.8, 0], [59.52, 15.05, 1.2, 1], [59.59, 15.23, 1.0, 1], [58.88, 14.9, 0.9, 1]] as const).map(([a, b, r, w]) => [...land.at(a, b), r, w] as const)
    for (const h of land.homes) {
      if (open(h.x, h.z) || land.clear(h.x, h.z) < 0.3) continue
      const y = h.y - 0.02, d = land.clear(h.x, h.z) < 0.4 ? 0.21 : 0.33, town = towns.find(([x, z, r]) => Math.hypot(h.x - x, h.z - z) < r)
      if (town && h.i % 5) home(kit, root, 'town', h.x, h.z, { y, turn: h.turn, i: h.i, d, h: town[3] ? 0.21 : 0.29, floors: town[3] ? 1 : 2, wall: (town[3] ? ['#f0d98c', '#e9b9a4', '#cfe0cf', '#f6efdc', '#b9d2dd'] : ['#e8c27a', '#d98f63', '#f3e6c8', '#c9654c', '#cfd3c0'])[h.i % 5] })
      else home(kit, root, h.i % 9 === 4 ? 'ochre' : h.i % 6 === 3 ? 'shed' : 'falu', h.x, h.z, { y, turn: h.turn, i: h.i, d, chimney: h.i % 3 === 0 })
    }
    // Örebro itself, around its castle. One object, so that a celebration that needs the ground can ask it to leave.
    { const s = land.spot('orebro'), g = kit.live(root, s.x, s.y, s.z); for (const [i, a] of [146, 179, 212, 245, 278].entries()) { const q = (a * Math.PI) / 180, r = 1.0; home(kit, g, 'town', Math.sin(q) * r, Math.cos(q) * r, { y: -0.012, turn: q, i, d: 0.3, h: 0.27, floors: 2, wall: ['#e8c27a', '#d98f63', '#f3e6c8', '#c9654c', '#cfd3c0'][i % 5] }) } for (const [x, z, h] of [[0.86, 0.42, 0.42], [-0.86, 0.36, 0.38], [0.72, -0.62, 0.4], [-0.66, -0.68, 0.42], [1.13, 0.62, 0.36], [-1.12, 0.66, 0.4]]) birch(kit, g, x, z, h, -0.01, Math.round(x * 9 + 20)) }
    { const p = room(59.13, 15.47, 0.42); if (p) flag(kit, root, p[0], land.floor(...p), p[1], 0.8) }

    // ---------- spruce and pine, with birches just waking up in between ----------
    land.plant(1500, (x, z, m, i) => {
      if (open(x, z)) return
      const size = 0.34 + 0.2 * dice(i, 2), field = farmed(x, z, m)
      if (field) return dice(i, 1) < 0.1 && ((a, b, y) => birch(kit, root, a, b, size, y, i))
      if (dice(i, 1) > 0.84 + 0.16 * Math.sin(x * 1.2) * Math.sin(z)) return
      const light = 0.2 + 0.2 * Math.sin(x * 0.9 + z * 0.6) + (land.near(x, z, 0.5) ? 0.25 : 0)
      return dice(i, 6) < light ? (a, b, y) => birch(kit, root, a, b, size * 1.05, y, i) : (a, b, y) => kit.spruce(root, a, b, size, y, { color: ['#2b5d47', '#35694c', '#24523f', '#437350'][i % 4] })
    }, { room: 0.235 })
    // Wood anemones, white under the trees before the leaves shut out the light, and puddles in the fields.
    for (let i = 0, n = 0; i < 2600 && n < 230; i++) { const x = lerp(-10, 10, dice(i, 21)), z = lerp(-17, 17, dice(i, 22)); if (Math.sin(x * 2.1) * Math.sin(z * 1.8) < 0.45 || !land.own(x, z) || farmed(x, z, land.metres(x, z)) || !land.free(x, z, 0.05)) continue; n++; kit.disk(root, n % 5 ? '#ffffff' : '#7f8fe0', 0.028, 0.012, x, land.floor(x, z), z, 0.028, 6) }
    const mirror = kit.water('#7fa9c6', '#dff0f6')
    for (let i = 0, n = 0; i < 900 && n < 46; i++) { const x = lerp(-6, 9, dice(i, 31)), z = lerp(-1, 14, dice(i, 32)), r = 0.07 + 0.09 * dice(i, 33); if (!land.own(x, z) || !farmed(x, z, land.metres(x, z)) || !land.free(x, z, r) || !land.level(x, z, r, 0.02)) continue; n++; kit.disk(root, mirror, r, 0.008, x, land.floor(x, z) + 0.004, z, r, 14).scale.z = 0.55 }

    // ---------- traffic: the main line, the line through the iron country, and the oldest one of all with steam ----------
    const LOW = { h: 0.14 }, express = turns(kit, root, every, 4, [['sj3000', 'stockholm'], ['sj', 'west']], LOW), local = train(kit, root, 'bergslagen', 3, LOW), north = train(kit, root, 'bergslagen', 2, LOW), west = train(kit, root, 'varmland', 2, LOW), old = steamTrain(kit, root), cars = ['#c8402f', '#f0ead8', '#3f78b5', '#e2a93a', '#4f8a5a', '#2f3440', '#d9dde0', '#7a4a94', '#e0672c', '#5f9ab8'].map((c) => { const g = kit.car(root, c); g.scale.setScalar(0.42); return g })
    old.forEach((o) => o.scale.setScalar(0.8)); const puffs = Array.from({ length: 6 }, () => puff(kit, root, 0.4))
    /** Up and down a line, with the carriages out of sight at both ends. */
    const ride = (o: T.Object3D[], l: Line, t: number, v: number, [a, b]: [number, number] = [0, l.way.long], gap = 0.48) => { const own = gap * (o.length - 1), from = a + own + 0.3, to = b - 0.3, long = to - from, k = (t * v) % (2 * long + 4), back = k > long + 2; run(o, l, back ? to - own - Math.min(long, k - long - 2) : from + Math.min(long, k), back, gap); return back }
    const drive = (o: T.Object3D, l: Line, t: number, v: number) => shuttle([o], l, t, v, undefined, 0.48, 0.062)

    // The bridges are low, so whoever drives waits until the train has passed.
    const roads = [lines.e20, lines.e18, lines.r50, lines.r50n, lines.r63], rail = (on: T.Object3D[], l: Line, late: number, v: number, a = 0, gap?: number, less = 0) => ({ on, first: true, size: [0.23, 0.09] as [number, number], place: (t: number) => void ride(on, l, t + late, v, [a, l.way.long - less], gap) })
    const go = manners([{ ...rail(express, lines.stambanan, 6, 0.75), place: (t) => shuttle(express, lines.stambanan, t + 6, 0.75, [0.3, lines.stambanan.way.long - 0.3]) }, rail(local, lines.godsstraket, 10, 0.6, 0.9), rail(north, lines.bergslagsbanan, 4, 0.5, 1.2), rail(west, lines.varmland, 9, 0.5, 1), rail(old, lines.noraban, 3, 0.3, 0.75, 0.42, 0.1), ...cars.map((c, k) => { const l = roads[k >> 1]; return { on: c, size: [0.13, 0.05] as [number, number], place: (t: number) => drive(c, l, t + (k >> 1) * 9 + (k % 2) * 2 * (l.way.long + 2), 0.5) } })])

    // ---------- the weather ----------
    const rains = [{ size: 1.15, from: [-9, -10], to: [9, -12], v: 0.021, at: 0.3 }, { size: 0.95, from: [9.5, -1.5], to: [8, 7], v: 0.017, at: 0.55 }, { size: 1.05, from: [-9.5, 9], to: [5, 14.5], v: 0.019, at: 0.72 }].map((r) => ({ ...r, g: shower(kit, root, { size: r.size, tall: 4.2 }) })), bow = rainbow(kit, root, 7.4, 1.15), clouds = [[-6, 6.6, -15, 1.2], [8, 7, -8, 1], [-10, 6.2, 5, 0.9]].map(([x, y, z, s]) => kit.cloud(root, x, y, z, s, '#ffffff')), birds = Array.from({ length: 9 }, () => kit.gull(root, 0, 0, 0, 0.55, '#a9aeb3'))
    bow.position.set(2.7, -0.6, -11)
    // A shower that drifts in front of a show is in the way, so it makes room for a camera that comes close.
    let eye: T.Camera | undefined
    const watch = () => rains[0].g.traverse((o) => { if (!eye && (o as T.Mesh).isMesh) { o.frustumCulled = false; o.onBeforeRender = (_r, _s, camera) => { eye = camera } } }), apart = (g: T.Object3D) => (eye ? Math.min(1, Math.max(0, (Math.hypot(eye.position.x - g.position.x, eye.position.y - g.position.y, eye.position.z - g.position.z) - 9) / 4)) : 1)
    every((t) => {
      go(t)
      const f = old[0]; puffs.forEach((q, i) => { const k = (t * 0.45 + i / 6) % 1; q.position.set(f.position.x - Math.cos(f.rotation.y) * 0.5 * k, f.position.y + 0.32 + 0.5 * k, f.position.z + Math.sin(f.rotation.y) * 0.5 * k); q.scale.setScalar(Math.max(0.01, Math.min(1, k * 6) * (0.4 + 1.1 * k) * Math.min(1, 3 * (1 - k)))) })
      if (!eye) watch()
      rains.forEach(({ g, from, to, v, at, size }) => { const k = (t * v + at) % 1; g.position.set(lerp(from[0], to[0], k), 4.2, lerp(from[1], to[1], k)); g.fall(t); g.scale.setScalar(Math.max(0.01, Math.min(1, k * 9, (1 - k) * 9) * apart(g))); void size })
      // It comes out for half a minute, and then somebody has moved a cloud.
      bow.set(hold((t + 12) % 46, 2, 7, 34, 40) * (1 - clock.night.value))
      { const c = land.locate(59.2, 15.72); birds.forEach((b, i) => { const a = t * 0.16 + i * 0.16, r = 1.7 + 0.1 * (i % 3); b.position.set(c.x + Math.cos(a) * r, 1.9 + 0.08 * Math.sin(t + i), c.z + Math.sin(a) * r * 1.3); b.rotation.y = -a - Math.PI / 2; b.flap(t * 5 + i) }) }
      smoke.forEach((set, k) => set.forEach((q, i) => { const n = (t * 0.22 + i / 3 + k * 0.17) % 1; q.position.set(-0.08 + 0.3 * n * n, 0.6 + 0.55 * n, 0); q.scale.setScalar(Math.max(0.01, Math.min(1, n * 5) * (0.5 + n) * Math.min(1, 4 * (1 - n)))) }))
      clouds.forEach((q, i) => { q.position.x += 0.0012 * Math.sin(t * 0.05 + i) })
    })

    const world = { kit, root, sound, sparks, secret, act }
    sights(world); works(world); secrets(world)
  },
})
