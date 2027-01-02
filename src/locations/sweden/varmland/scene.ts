import type * as T from 'three'
import { defineScene } from '@/core/types'
import { dice, lerp } from '@/engine/ease'
import { dress, journey, shuttle, type Line } from '../land'
import { manners } from '../manners'
import { flag, home } from '../shared'
import { train, turns } from '../vehicles'
import { farmed, ground, october } from './ground'
import place from './location'
import { birch, church, goose, log, lorry, mist as veil } from './models'
import { secrets } from './secrets'
import { sights } from './sights'

export default defineScene(place, {
  // From the south, over the great lake and up the long valleys.
  view: { yaw: 6, pitch: 46, distance: 42, target: [-0.6, 0, 1.2], portrait: { yaw: 0, pitch: 52, distance: 53, target: [0.2, 0, -0.4] } },
  // A morning in the first week of October. The mist has not left the lakes yet, and the geese are leaving.
  sky: { day: ['#93b4c9', '#ffd9a6'] },
  build({ kit, root, sound, sparks, secret, act, every, locate, beyond, waters }) {
    const land = ground()
    kit.island(root, { r: land.rim, squeeze: 0.76, top: '#aeb5a2', soil: '#8a5a42', rock: '#77706c' })
    const lines = dress(kit, root, land, { tint: october, lake: ['#2f6a8c', '#9cc3cf'], river: ['#2b6f93', '#8fcbd6'], abroad: [['NORGE', 60.42, 11.9, 0.9, 68]] })
    waters('stockholm', journey(land, [[lines.varmlandsbanan, [60.2, 11.4], [58.95, 14.9]]], [[60.187, 12, 'Kongsvinger'], [59.42, 13.5, 'Karlstad']]))
    locate(land.locate); beyond(land)
    // The camera looks in from the south, so nothing tall grows there.
    for (const [k, r] of [['marbacka', 0.6], ['crest', 0.6], ['ironclad', 0.6], ['elk', 0.6], ['cars', 0.6]] as const) { const s = land.spot(k); for (const x of [-0.6, 0, 0.6]) land.keep(s.x + x, s.z + s.r + r * 0.6, r) }
    for (const w of land.way('klaralven').pts) if (w.z > -13 && w.z < -5) for (const o of [-0.35, 0, 0.35]) land.keep(w.x + o, w.z + 0.5, 0.24) // the raft goes this way

    // ---------- churches, works, and piles of timber, before the forest takes the ground ----------
    for (const [lat, lon, wall] of [[59.66, 12.55, '#b0573f'], [59.84, 13.2, '#f5f0e2'], [59.31, 14.05, '#b0573f'], [59.14, 13.0, '#f5f0e2'], [60.17, 13.62, '#f5f0e2'], [60.8, 12.72, '#9b3a2c'], [59.46, 12.33, '#f5f0e2'], [59.95, 14.05, '#f5f0e2'], [60.15, 12.9, '#f5f0e2']] as const) { const [x, z] = land.clearing(lat, lon, 0.33); church(kit, root, x, z, land.floor(x, z) - 0.01, { size: 0.9, wall }) }
    // The old ironworks: a long hall, a chimney, and the owner’s house.
    const works: [number, number][] = [], smoke = ([[60.02, 13.8], [59.83, 13.62], [59.75, 14.05], [59.65, 13.9]] as const).map(([lat, lon], i) => { const [x, z] = land.clearing(lat, lon, i < 3 ? 0.5 : 0.4); works.push([x + 0.12, z + 0.44]); land.keep(x + 0.12, z + 0.44, 0.17); const g = kit.group(root, x, land.floor(x, z) - 0.01, z); home(kit, g, 'falu', 0.06, 0, { w: 0.26, d: 0.5, h: 0.24, turn: Math.PI / 2, wall: '#a5533e' }); kit.disk(g, '#a5533e', 0.05, 0.75, -0.26, 0, -0.1, 0.034, 10); kit.disk(g, '#e8e2d4', 0.038, 0.04, -0.26, 0.7, -0.1, 0.037, 10); home(kit, g, 'falu', 0.12, 0.44, { w: 0.18, d: 0.24, h: 0.16, turn: Math.PI / 2 }); const puffs = [0, 1, 2].map((i) => { const q = kit.live(g, -0.26, 0.8, -0.1); kit.ball(q, '#f2efe8', 0.07 + 0.012 * i, 0, 0, 0, 0.055); return q }); return puffs })
    for (const [lat, lon] of [[60.2, 13.75], [60.65, 12.8], [59.62, 13.95], [59.75, 12.8], [59.5, 12.05], [60.3, 13.05], [59.98, 12.75], [59.6, 14.25], [60.85, 12.6]]) { const [x, z] = land.clearing(lat, lon, 0.26), g = kit.group(root, x, land.floor(x, z), z); g.rotation.y = dice(lat, lon) * 3; for (const [y, n] of [[0.03, 5], [0.075, 4], [0.12, 3]]) for (let i = 0; i < n; i++) { const o = log(kit, g, 0.4, 0.027, i); o.userData.live = false; o.position.set(0, y, (i - (n - 1) / 2) * 0.053) } }

    // ---------- houses: red ones, a yellow one for the manager, and white manors by the lakes ----------
    const towns = ([[59.38, 13.5, 1.5], [59.31, 14.1, 0.9], [59.66, 12.6, 0.9]] as const).map(([a, b, r]) => [...land.at(a, b), r])
    for (const h of land.homes) { if (land.clear(h.x, h.z) < 0.285 || works.some(([x, z]) => Math.hypot(h.x - x, h.z - z) < 0.54)) continue; const y = h.y - 0.02, near = land.clear(h.x, h.z) < 0.4, d = near ? 0.22 : 0.34; if (towns.some(([x, z, r]) => Math.hypot(h.x - x, h.z - z) < r) && h.i % 4) home(kit, root, 'town', h.x, h.z, { y, turn: h.turn, i: h.i, d, h: 0.27, floors: 2, wall: ['#e3bd84', '#f0e4c8', '#c97b5c', '#d8cfa8', '#b5614a'][h.i % 5] }); else home(kit, root, h.i % 11 === 4 ? 'ochre' : h.i % 6 === 3 ? 'shed' : 'falu', h.x, h.z, { y, turn: h.turn, d, i: h.i, ...(h.i % 13 === 7 ? { wall: '#efe6cf' } : {}) }) }

    // ---------- the forest: spruce first and last, with birch and aspen on fire in between ----------
    land.plant(2300, (x, z, m, i) => {
      if (farmed(x, z, m) && dice(i, 5) > 0.16) return
      if (dice(i, 1) > 0.86 + 0.14 * Math.sin(x * 1.1) * Math.sin(z * 0.9)) return
      const size = 0.36 + 0.2 * dice(i, 2), bright = 0.27 + 0.2 * Math.sin(x * 0.8 + z * 0.5) + (land.near(x, z, 0.6) ? 0.25 : 0)
      if (dice(i, 6) < bright) return (a, b, y) => { birch(kit, root, a, b, size * 0.92, y, dice(i, 8) < 0.2 ? '#d9622b' : undefined) }
      return (a, b, y) => kit.spruce(root, a, b, size, y, { color: ['#26543f', '#2f6148', '#1f4a38', '#3a6a45'][i % 4] })
    }, { room: 0.22 })

    // ---------- mist on the lakes, thicker in the hollows ----------
    const mist = [[60.0, 13.12, 0.62], [59.93, 13.1, 0.5], [59.74, 13.22, 0.66], [59.64, 13.27, 0.5], [59.6, 12.63, 0.7], [59.51, 12.72, 0.6], [59.55, 12.9, 0.5], [59.45, 11.93, 0.55], [59.3, 11.9, 0.6], [59.75, 14.3, 0.5], [59.42, 14.3, 0.55], [59.2, 13.75, 1.0], [59.12, 13.3, 1.1], [58.95, 13.7, 1.2]].map(([lat, lon, r], i) => { const v = land.locate(lat, lon); return { q: veil(kit, root, v.x, v.y + 0.12, v.z, r * 1.7, r > 0.9 ? 0.34 : 0.5), x: v.x, i } })

    // ---------- trains to Oslo and up the valley, timber on the road, a steamer on the long lake ----------
    const express = turns(kit, root, every, 4, [['sj3000', 'stockholm'], 'sj']), local = train(kit, root, 'varmland', 2), valley = train(kit, root, 'varmland', 2), south = train(kit, root, 'vast', 3), cars = ['#c8402f', '#f0ead8', '#3f78b5', '#4f8a5a'].map((c) => { const g = kit.car(root, c); g.scale.setScalar(0.42); return g }), lorries = ['#2f6fae', '#d8402f', '#e2a93a', '#3f7a4c'].map((c) => { const g = lorry(kit, root, c); g.scale.setScalar(0.85); return g })
    const steamer = kit.boat(root, 0, 0, { len: 0.42, color: '#ffffff', cabin: '#f7f3e6' }); kit.disk(steamer, '#2b2f3a', 0.026, 0.13, 0.03, 0.08, 0, 0.026, 10); kit.disk(steamer, '#e2b04a', 0.028, 0.03, 0.03, 0.13, 0, 0.028, 10)
    const ship = kit.boat(root, 0, 0, { len: 0.62, color: '#2f5f8a', cabin: '' }); kit.box(ship, '#f4f2ea', 0.12, 0.16, 0.15, -0.21, 0.05, 0); kit.box(ship, kit.window, 0.125, 0.035, 0.12, -0.21, 0.15, 0); for (let i = 0; i < 4; i++) { const o = log(kit, ship, 0.34, 0.03, i); o.userData.live = false; o.position.set(0.05, 0.08, (i - 1.5) * 0.045) }
    const geese = Array.from({ length: 9 }, () => { const g = goose(kit, root); g.scale.setScalar(0.62); return g }), clouds = [[-9, 7, -9, 1.2, '#fff3e0'], [8, 6.6, -12, 1.1, '#ffffff'], [11, 6.2, 3, 0.9, '#fff6e8']].map(([x, y, z, s, c]) => kit.cloud(root, x as number, y as number, z as number, s as number, c as string))
    { const [x, z] = land.clearing(59.36, 13.22, 0.2), v = land.floor(x, z); flag(kit, root, x, v, z, 0.8) }
    const drive = (o: T.Object3D[], l: Line, t: number, v: number, from = 0.4, to = 0.4) => shuttle(o, l, t, v, [from, l.way.long - to], 0.48, 0.04), sail = (o: T.Object3D, a: [number, number], b: [number, number], y: number, t: number, speed: number) => { const long = Math.hypot(b[0] - a[0], b[1] - a[1]), k = (t * speed) % (2 * long + 2), back = k > long + 1, f = Math.min(1, (back ? k - long - 1 : k) / long), q = back ? 1 - f : f; o.position.set(lerp(a[0], b[0], q), y + 0.006 * Math.sin(t * 2), lerp(a[1], b[1], q)); o.rotation.y = Math.atan2(-(b[1] - a[1]), b[0] - a[0]) + (back ? Math.PI : 0) }
    const [ax, az] = land.at(59.63, 12.54), [bx, bz] = land.at(59.54, 12.68), glafs = (land.near(ax, az, 0.5)?.l.y ?? 0) + 0.01, [cx, cz] = land.at(59.27, 13.68), [ex, ez] = land.at(58.86, 13.9), vaner = (land.near(cx, cz, 0.5)?.l.y ?? 0) + 0.02
    // One line, two trains: the local one stays east of the junction, the express west of it. Roads cross the rails here and there, and the cars wait.
    const main = lines.varmlandsbanan, side = lines.fryksdalsbanan, down = lines.vanerbanan, rail = (on: T.Object3D[], place: (t: number) => void) => ({ on, place, size: [0.26, 0.07] as [number, number], first: true })
    every(manners([
      rail(express, (t) => shuttle(express, main, t + 5, 0.75, [13, main.way.long - 0.4])), rail(local, (t) => shuttle(local, main, t + 14, 0.55, [1.6, 9.6])), rail(valley, (t) => shuttle(valley, side, t + 6, 0.5, [1.5, side.way.long - 1.2])), rail(south, (t) => shuttle(south, down, t + 12, 0.6, [1.5, down.way.long - 1.9])),
      // Whoever turns round does it before the rails, not on them.
      ...([[lines.e18, 0.4], [lines.r62, 1], [lines.e45, 3.4], [lines.r63, 1]] as const).flatMap(([l, from], i) => [{ on: lorries[i], size: [0.22, 0.036] as [number, number], place: (t: number) => drive([lorries[i]], l, t + i * 9 + 4, 0.42, from) }, { on: cars[i], size: [0.12, 0.036] as [number, number], place: (t: number) => drive([cars[i]], l, t + i * 11 + l.way.long, 0.52, from + 0.7, 1.1) }]),
    ]))
    every((t) => {
      sail(steamer, [ax, az], [bx, bz], glafs, t, 0.1); sail(ship, [cx, cz], [ex, ez], vaner, t, 0.14)
      mist.forEach(({ q, x, i }) => { q.position.x = x + 0.14 * Math.sin(t * 0.11 + i * 1.7); q.scale.y = 1 + 0.25 * Math.sin(t * 0.17 + i) })
      smoke.forEach((puffs, k) => puffs.forEach((q, i) => { const f = (t * 0.22 + i / 3 + k * 0.17) % 1; q.position.set(-0.26 + 0.35 * f * f, 0.78 + 0.6 * f, -0.1); q.scale.setScalar(Math.max(0.01, Math.min(1, f * 5) * (0.5 + 1.1 * f) * Math.min(1, 4 * (1 - f)))) }))
      // South, over the whole county, and then the next flock.
      { const k = (t * 0.018 + 0.42) % 1, x = lerp(4, 10, k), z = lerp(-17, 17, k), a = Math.atan2(-34, 6); geese.forEach((b, i) => { const n = Math.ceil(i / 2), s = i % 2 ? 1 : -1, u = -n * 0.36, w = s * n * 0.27; b.position.set(x + Math.cos(a) * u + Math.sin(a) * w, 2.5 + 0.05 * Math.sin(t * 1.4 + i), z - Math.sin(a) * u + Math.cos(a) * w); b.rotation.y = a; b.flap(t * 8 + i * 0.7) }) }
      clouds.forEach((q, i) => { q.position.x += 0.0012 * Math.sin(t * 0.05 + i) })
    })

    const world = { kit, root, sound, sparks, secret, act }
    sights(world); secrets(world)
  },
})
