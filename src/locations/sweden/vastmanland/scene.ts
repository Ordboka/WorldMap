import type * as T from 'three'
import { defineScene } from '@/core/types'
import { TAU, dice, lerp } from '@/engine/ease'
import { dress, journey, shuttle } from '../land'
import { home } from '../shared'
import { train } from '../vehicles'
import { ground, july, wooded } from './ground'
import place from './location'
import { bale, balloon, birch, church, combine, ironworks, oak, palace } from './models'
import { secrets } from './secrets'
import { sights } from './sights'

/** What is seen from the south, with nothing tall in front of it. */
const FRONT = ['ships', 'wedding', 'chemist', 'vasteras', 'sala'] as const

export default defineScene(place, {
  // From the south, over the lake and the plain, up to the forest where the iron was.
  view: { yaw: 8, pitch: 47, distance: 41, target: [0.4, 0, 0.4], portrait: { yaw: 0, pitch: 52, distance: 52, target: [0.4, 0, -0.6] } },
  // Half past eight in the evening, in the last week of July. The wheat is ripe and nobody wants to go in.
  sky: { day: ['#8fa6e0', '#ffcf9c'] },
  build({ kit, root, sound, sparks, secret, act, every, locate, beyond, waters }) {
    const land = ground()
    kit.island(root, { r: land.rim, top: '#b3b89f', soil: '#8a5a42', rock: '#77706c' })
    const lines = dress(kit, root, land, { tint: july, step: 0.2, lake: ['#3a7cb8', '#a9c6e6'], river: ['#3f83b8', '#b4d2e8'] })
    waters('dala', journey(land, [[lines.dalabanan]], [[59.935, 16.64, 'Sala']]))
    locate(land.locate); beyond(land)

    // The camera looks in from the south, so nothing tall grows there.
    for (const k of FRONT) { const s = land.spot(k); for (const x of [-0.8, 0, 0.8]) for (const z of [0.4, 1.0]) land.keep(s.x + x, s.z + s.r + z, 0.45) }
    { const s = land.spot('oil'); for (const x of [-0.9, 0, 0.9]) land.keep(s.x + x, s.z + 1.5, 0.5) }

    // ---------- what stands alone ----------
    const put = (k: 'castle' | 'works', build: (k: typeof kit, g: T.Object3D) => unknown, turn = 0, size = 1) => { const s = land.spot(k), g = kit.group(root, s.x, land.floor(s.x, s.z) - 0.01, s.z); g.rotation.y = turn; g.scale.setScalar(size); build(kit, g) }
    put('castle', palace, 0.2, 1.25); put('works', ironworks, 0.15)
    /** A free spot nearby, or nothing. */
    const room = (lat: number, lon: number, r: number) => { const p = land.clearing(lat, lon, r); return land.reserved(...p, 0) ? p : undefined }
    for (const [k, wall] of [['koping', '#f0dcae'], ['arboga', '#b5614a']] as const) { const s = land.spot(k); church(kit, root, s.x, s.z, land.floor(s.x, s.z) - 0.01, 1.25, wall, 0.46) }
    for (const [lat, lon] of [[59.93, 16.7], [59.99, 15.84], [60.07, 15.98], [59.82, 15.74], [59.73, 16.28], [59.43, 16.14], [59.6, 15.95], [59.76, 16.55], [59.86, 16.34], [59.66, 16.86], [59.46, 15.66], [59.7, 15.86], [59.99, 16.5], [59.75, 15.6], [59.36, 15.86]]) { const p = room(lat, lon, 0.32); if (p) church(kit, root, ...p, land.floor(...p) - 0.01, 0.85) }

    // ---------- houses: red in the country, plaster and brick in the towns ----------
    const towns = ([[59.63, 16.54, 2.6], [59.514, 15.99, 1.2], [59.394, 15.84, 1.2], [59.92, 16.61, 1.1], [60.0, 15.79, 0.8]] as const).map(([a, b, r]) => [...land.at(a, b), r] as const), blocked = (x: number, z: number) => FRONT.some((k) => { const s = land.spot(k); return Math.abs(x - s.x) < s.r + 0.2 && z > s.z && z < s.z + s.r + 1.1 })
    for (const h of land.homes) {
      if (land.clear(h.x, h.z) < 0.3 || blocked(h.x, h.z)) continue
      const y = h.y - 0.02, d = land.clear(h.x, h.z) < 0.38 ? 0.2 : 0.32
      if (towns.some(([x, z, r]) => Math.hypot(h.x - x, h.z - z) < r)) home(kit, root, 'town', h.x, h.z, { y, turn: h.turn, i: h.i, w: 0.27, d, h: 0.28, floors: 2, wall: ['#e8c88c', '#b5614a', '#f3ead6', '#c98b6a', '#dcb06a', '#a9543f'][h.i % 6] })
      else home(kit, root, h.i % 8 === 3 ? 'ochre' : h.i % 5 === 4 ? 'shed' : 'falu', h.x, h.z, { y, turn: h.turn, i: h.i, d, chimney: h.i % 3 === 0 })
    }

    // ---------- forest in the north, bales on the stubble, and oaks along the lake ----------
    for (let i = 0, n = 0; i < 4000 && n < 190; i++) { const x = lerp(-13, 13, dice(i, 31)), z = lerp(-12, 14, dice(i, 32)); if (!land.own(x, z) || wooded(x, z, land.metres(x, z)) || Math.sin(x * 1.1) * Math.sin(z * 1.4 + 1) < 0.15 || !land.free(x, z, 0.07)) continue; n++; bale(kit, root, x, z, land.floor(x, z) - 0.005, dice(i, 3) * 3) }
    land.plant(1050, (x, z, m, i) => {
      const deep = wooded(x, z, m), size = 0.36 + 0.2 * dice(i, 2)
      if (!deep) return dice(i, 1) < 0.075 && ((a, b, y) => (i % 2 ? oak : birch)(kit, root, a, b, size, y))
      if (dice(i, 1) > 0.74 + 0.24 * Math.sin(x * 1.3) * Math.sin(z * 1.1)) return
      return dice(i, 6) < 0.24 ? (a, b, y) => birch(kit, root, a, b, size * 0.95, y) : (a, b, y) => kit.spruce(root, a, b, size, y, { color: ['#2f6b48', '#2a5f45', '#3c7a4c'][i % 3] })
    }, { room: 0.28 })

    // ---------- trains on their real lines, one harvester, two balloons ----------
    const express = train(kit, root, 'sj', 4), lake = train(kit, root, 'malar', 3, { to: ['Örebro C', 'Stockholm C'] }), dala = train(kit, root, 'ic', 4), forest = train(kit, root, 'bergslagen', 2), sala = train(kit, root, 'malar', 2, { to: ['Sala', 'Västerås C'] }), cars = ['#c8402f', '#f0ead8', '#3f78b5', '#e2a93a', '#4f8a5a', '#2f3440', '#8f9296', '#7a2f3a'].map((c) => { const g = kit.car(root, c); g.scale.setScalar(0.4); return g })
    const field = land.at(59.565, 16.36), reaper = combine(kit, root), air = [balloon(kit, root, '#e2503a', '#fbe7b8'), balloon(kit, root, '#3f7fb8', '#f6c23e')], gulls = Array.from({ length: 6 }, () => kit.gull(root, 0, 0, 0, 0.42)), clouds = [[-11, 6.6, -10, 1.2], [9, 6.8, -13, 1.1], [15, 6, 3, 0.9]].map(([x, y, z, s]) => kit.cloud(root, x, y, z, s, '#fff1e6'))
    const yachts = [[59.5, 16.75], [59.53, 16.95], [59.47, 17.02], [59.27, 15.75]].map(([a, b], i) => { const o = kit.boat(root, 0, 0, { len: 0.26, color: '#f7f5ee', cabin: '' }), p = land.at(a, b); kit.rod(o, '#8a6a4c', [0.02, 0, 0], [0.02, 0.38, 0], 0.007); kit.cut(o, i % 2 ? '#ffffff' : '#e0705a', [[0, 0.06], [-0.12, 0.06], [0, 0.36]], 0.008); kit.cut(o, '#ffffff', [[0.03, 0.06], [0.12, 0.05], [0.03, 0.32]], 0.008); return { o, p, y: land.near(p[0], p[1], 3)?.l.y ?? 0.1 } })
    every((t) => {
      const half = lines.malarbanan.way.long / 2
      shuttle(express, lines.malarbanan, t + 5, 0.7, [0, half]); shuttle(lake, lines.malarbanan, t + 2, 0.55, [half, half * 2]); shuttle(dala, lines.dalabanan, t + 9, 0.7); shuttle(forest, lines.bergslag, t, 0.5); shuttle(sala, lines.salabanan, t + 4, 0.45)
      cars.forEach((g, i) => { const l = lines[['e18', 'r56', 'r66', 'r233'][i % 4]]; shuttle([g], l, t + i * 7 + (i > 3 ? l.way.long : 0), 0.5, undefined, 0.48, 0.03) })
      { const k = (t * 0.12) % 2, f = k < 1 ? k : 2 - k, x = field[0] - 0.55 + 1.1 * f, z = field[1] + 0.02; reaper.position.set(x, land.floor(x, z), z); reaper.rotation.y = k < 1 ? 0 : Math.PI; reaper.reel.rotation.z = -t * 4 }
      air.forEach((o, i) => { o.position.set([-0.6, 9.2][i] + 1.6 * Math.sin(t * 0.03 + i * 2), [3.1, 3.7][i] + 0.25 * Math.sin(t * 0.2 + i), [8.2, -2.6][i] + 0.8 * Math.cos(t * 0.025 + i)); o.rotation.y = t * 0.06 })
      yachts.forEach(({ o, p, y }, i) => { const a = t * 0.08 + i * 2, r = 0.36; o.position.set(p[0] + Math.cos(a) * r, y + 0.01 + 0.005 * Math.sin(t * 2 + i), p[1] + Math.sin(a) * r * 0.7); o.rotation.set(0.1, -a - Math.PI / 2, 0, 'YXZ') })
      { const [x, z] = land.at(59.5, 16.95); gulls.forEach((b, i) => { const a = t * 0.35 + (i * TAU) / 6; b.position.set(x + Math.cos(a) * (1 + i * 0.1), 1 + 0.18 * Math.sin(t * 0.6 + i), z + Math.sin(a) * 0.8); b.rotation.y = -a - Math.PI / 2; b.flap(t * 7 + i) }) }
      clouds.forEach((q, i) => { q.position.x += 0.0012 * Math.sin(t * 0.05 + i) })
    })

    // The first pose at once, or everybody is built on top of everybody else.
    const placed = (add: typeof act): typeof act => (id, g, show) => { add(id, g, show); show.play(0, 0) }, world = { kit, root, sound, sparks, secret: placed(secret), act: placed(act) }
    sights(world); secrets(world)
  },
})
