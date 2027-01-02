import type * as T from 'three'
import { defineScene } from '@/core/types'
import { carries } from '@/core/voyage'
import { dice, lerp } from '@/engine/ease'
import type { P2 } from '@/engine/kit'
import { dress, halt, journey, shuttle } from '../land'
import { home } from '../shared'
import { train, turns } from '../vehicles'
import { bog, farmed, field, frost, ground, isle, vattern } from './ground'
import place from './location'
import { birch, church, faint, ferry, mist as veil, smoke, spruce, wall } from './models'
import { secrets } from './secrets'
import { sights } from './sights'

export default defineScene(place, {
  // From the south, over the woods and the bog to the long lake.
  view: { yaw: 6, pitch: 47, distance: 42, target: [-1.4, 0, 0.4], portrait: { yaw: 0, pitch: 52, distance: 54, target: [0.2, 0, -0.4] } },
  // A clear, cold morning in late November. The lakes are steaming, and everybody has lit the stove.
  sky: { day: ['#8fa9dc', '#ffd2c4'] },
  build({ kit, root, sound, sparks, secret, act, every, locate, beyond, waters }) {
    const land = ground(), visings = isle()
    kit.island(root, { r: land.rim, top: '#aeb5a2', soil: '#7d5a48', rock: '#77706c' })
    const lines = dress(kit, root, land, { tint: frost, lake: ['#2c5f8f', '#8fbcd0'], river: ['#3a78a4', '#a5cfdc'], road: '#75757c' })
    halt(kit, root, land, lines.stambanan, [57.652, 14.694], 'malmo', 'NÄSSJÖ'); halt(kit, root, land, lines.kust, [57.186, 14.06], 'kust', 'VÄRNAMO')
    waters('malmo', journey(land, [[lines.stambanan]], [[57.652, 14.7, 'Nässjö']])); waters('kust', journey(land, [[lines.kust]], [[57.186, 14.06, 'Värnamo']]))
    locate(land.locate); beyond(land)
    // The camera looks in from the south, so nothing tall grows there.
    for (const k of ['polkagris', 'chaparral', 'mower', 'match', 'lan'] as const) { const s = land.spot(k); for (const x of [-0.6, 0, 0.6]) land.keep(s.x + x, s.z + s.r + 0.45, 0.6) }

    // ---------- Visingsö: fields in the north, the oaks in the south ----------
    { const { ring, y } = visings, mid = ring.reduce((a, [u, v]) => [a[0] + u / ring.length, a[1] + v / ring.length], [0, 0]), grow = (k: number) => ring.map(([u, v]): P2 => [mid[0] + (u - mid[0]) * k, mid[1] + (v - mid[1]) * k]); kit.area(root, '#a99a80', grow(1.03), { y: y - 0.2, h: 0.14 }); kit.area(root, '#c5d0b2', ring, { y: y - 0.2, h: 0.2 })
      for (const [lat, lon, w, d, c] of [[58.092, 14.396, 0.3, 0.3, '#e2d5a9'], [58.075, 14.366, 0.34, 0.26, '#dfe5d8'], [58.062, 14.378, 0.3, 0.24, '#a98f7e']] as const) { const [x, z] = land.at(lat, lon); kit.box(root, c, w, 0.012, d, x, y - 0.004, z).rotation.y = -0.5 }
      for (const [lat, lon, s] of [[58.079, 14.393, 'falu'], [58.071, 14.352, 'falu'], [58.038, 14.304, 'falu'], [58.099, 14.412, 'falu']] as const) { const [x, z] = land.at(lat, lon); home(kit, root, s, x, z, { y: y - 0.005, turn: -0.5, i: Math.round(lon * 100), w: 0.2, d: 0.28 }) }
      const [cx, cz] = land.at(58.049, 14.352); church(kit, root, cx, cz, y, 0.85) }

    // ---------- the towns, and villages with a stone wall around everything ----------
    const c = land.spot('city'), [jx, jz] = land.at(57.782, 14.15), towns = [[57.655, 14.66, 0.9], [57.2, 14.0, 0.8], [57.68, 15.0, 0.9]].map(([a, b, r]) => [...land.at(a, b), r])
    for (const [x, z, w, h, d, col] of [[-0.26, -0.02, 0.24, 0.36, 0.2, '#d9a066'], [0.04, 0.0, 0.2, 0.44, 0.2, '#c9705a'], [0.3, 0.12, 0.2, 0.32, 0.26, '#ead9b0'], [-0.06, 0.25, 0.3, 0.28, 0.16, '#e3bd84']] as const) kit.block(root, col, w, h, d, c.x + x, c.z + z, { y: c.y - 0.02, roof: ['#8f4f3c', '#5b5f66'][Math.round(h * 50) % 2] })
    const homes = land.homes.filter((h) => !['polkagris', 'chaparral', 'mower', 'match', 'lan'].some((k) => { const s = land.spot(k as 'match'); return Math.hypot(h.x - s.x, h.z - s.z) < s.r + (k === 'polkagris' ? 0.42 : 0.22) || Math.abs(h.x - s.x) < 1.1 && h.z > s.z && h.z < s.z + s.r + 0.9 }))
    /** Rime on the side of the roof that the sun has not found yet. */
    const rime = (g: T.Object3D, w: number, d: number, h: number, pitch: number) => { if (dice(g.position.x, g.position.z) > 0.5) return; const a = w / 2, up = w * pitch, r = kit.box(g, '#ccd5da', Math.hypot(up, a) + 0.08, 0.05, d + 0.12, -a / 2 - 0.03, h + up / 2 - 0.002, 0); r.rotation.z = Math.atan2(up, a) }
    for (const h of homes) {
      if (Math.hypot(h.x - 7.9, h.z + 3.4) < 0.3) continue // its corner stood in the way of the train
      const y = h.y - 0.02, city = Math.hypot(h.x - jx, h.z - jz) < 1.5, tight = land.clear(h.x, h.z) < 0.4
      if (city || (towns.some(([x, z, r]) => Math.hypot(h.x - x, h.z - z) < r) && h.i % 3)) rime(home(kit, root, 'town', h.x, h.z, { y, turn: h.turn, i: h.i, w: 0.26, d: tight ? 0.22 : 0.34, h: 0.25, floors: 2, wall: ['#e3bd84', '#c9705a', '#f0e4c8', '#b5614a', '#dcc79a', '#8fa59a'][h.i % 6] }), 0.26, tight ? 0.22 : 0.34, 0.25, 0.35)
      else rime(home(kit, root, h.i % 9 === 4 ? 'ochre' : h.i % 5 === 3 ? 'shed' : 'falu', h.x, h.z, { y, turn: h.turn, i: h.i, chimney: h.i % 3 === 0, d: tight ? 0.24 : 0.34 }), 0.24, tight ? 0.24 : 0.34, 0.19, 0.42)
    }
    for (const [lat, lon] of [[57.37, 14.86], [57.28, 13.68], [57.52, 14.03], [57.87, 14.8], [57.63, 15.48], [57.15, 14.2], [57.94, 13.75], [57.1, 13.9], [57.45, 15.35], [57.45, 14.5], [57.95, 15.15]]) { const [x, z] = land.clearing(lat, lon, 0.32); church(kit, root, x, z, land.floor(x, z) - 0.01, 0.95) }
    // After dark every town is a warm spot in the woods.
    for (const [lat, lon, r] of [[57.79, 14.13, 2.6], [57.655, 14.66, 1.9], [57.2, 14.0, 1.9], [57.68, 15.0, 1.9], [58.03, 14.93, 1.7], [57.45, 15.03, 1.7], [57.31, 13.55, 1.6], [57.37, 13.74, 1.6], [57.405, 14.63, 1.5], [57.51, 14.09, 1.5], [57.91, 14.02, 1.4], [57.63, 15.55, 1.4], [58.018, 14.56, 1.8]]) { const v = land.locate(lat, lon); kit.halo(root, '#ffb060', r, v.x, v.y + 0.4, v.z, { strength: 0.5 }) }
    // Every stone in these walls was in somebody's way.
    const bare = (x: number, z: number) => land.own(x, z) && land.dry(x, z, 0.1) && land.inside(x, z) && !land.reserved(x, z, 0.05) && land.clear(x, z) > 0.08 && farmed(x, z) && homes.every((h) => Math.hypot(h.x - x, h.z - z) > 0.27)
    for (let zi = -88; zi < 88; zi += 3) for (let xi = -88; xi < 88; xi++) { const x = xi * 0.2, z = zi * 0.2; if (!farmed(x + 0.1, z) || Math.hypot(x, z) > 17.6) continue; const { band, i } = field(x + 0.02, z + 0.05); if (dice(Math.floor(xi / 5), zi) < 0.42) wall(kit, root, [[x, z], [x + 0.2, z]], land.floor, bare); if (field(x - 0.02, z + 0.05).i !== i && dice(band, i) < 0.6) wall(kit, root, [[x, z], [x, z + 0.6]], land.floor, bare) }

    // ---------- forest, forest, forest ----------
    land.plant(1900, (x, z, m, i) => {
      if (bog(x, z)) return dice(i, 1) < 0.2 && ((a, b, y) => spruce(kit, root, a, b, 0.2 + 0.1 * dice(i, 2), y, i))
      if (farmed(x, z)) return dice(i, 1) < 0.1 && ((a, b, y) => birch(kit, root, a, b, 0.42, y))
      if (dice(i, 1) > 0.86 + 0.14 * Math.sin(x * 1.3) * Math.sin(z * 1.1)) return
      const size = 0.44 + 0.26 * dice(i, 2)
      return dice(i, 6) > 0.93 ? (a, b, y) => birch(kit, root, a, b, size, y) : (a, b, y) => spruce(kit, root, a, b, size, y, i)
    }, { room: 0.25 })

    // ---------- the small lakes have their first ice, the big one never cools down in time ----------
    for (const { ring, y, name } of land.lakes) if (!name) { const mid = ring.reduce((a, [u, v]) => [a[0] + u / ring.length, a[1] + v / ring.length], [0, 0]); if (!land.inside(mid[0], mid[1]) || !land.own(mid[0], mid[1])) continue; const at = (k: number, dx = 0): P2[] => ring.map(([u, v]) => [mid[0] + dx + (u - mid[0]) * k, mid[1] + (v - mid[1]) * k]); kit.area(root, '#d3e4ec', at(1.12), { y: y - 0.02, h: 0.026 }); kit.area(root, kit.water('#2c5f8f', '#7fb0cc'), at(0.45, 0.04), { y: y - 0.01, h: 0.02 }) }
    const fog = [[57.85, 14.2, 1.3], [57.93, 14.18, 1.6], [58.13, 14.33, 1.7], [58.05, 14.5, 1.0], [57.307, 13.95, 1.1], [57.29, 14.05, 0.8], [57.25, 14.35, 1.1], [57.07, 14.01, 1.1], [57.56, 15.16, 0.9], [58.0, 15.18, 1.1], [57.6, 14.0, 0.8], [57.54, 14.846, 0.8]].map(([lat, lon, r], i) => { const v = land.locate(lat, lon), n = land.near(v.x, v.z, 0.3); return { q: veil(kit, root, v.x, (n?.l.y ?? land.floor(v.x, v.z)) + 0.1, v.z, r * 1.5, 0.42), x: v.x, i } })
    const stoves = homes.filter((h) => h.i % 3 === 0 && Math.hypot(h.x, h.z) < 15).filter((_, i) => i % 6 === 2).slice(0, 10).map((h) => smoke(kit, root, h.x, h.y + 0.36, h.z, 0.8))

    // ---------- trains and cars, and the ferry to the island ----------
    const express = turns(kit, root, every, 4, ['snall', 'sj']), coasts = train(kit, root, 'ic', 4).map((g) => carries(g, 'kust')), krosa = ([['Jönköping', 'Skövde'], ['Halmstad', 'Jönköping'], ['Vetlanda', 'Nässjö']] as [string, string][]).map((to) => train(kit, root, 'krosa', 2, { to })), cars = ['#c8402f', '#f0ead8', '#3f78b5', '#e2a93a', '#4f8a5a', '#2f3440', '#b9bec4'].map((q) => { const g = kit.car(root, q); g.scale.setScalar(0.42); return g }), boat = ferry(kit, root), clouds = [[-11, 6.6, -9, 1.2], [9, 6.8, -13, 1.1], [15, 6.2, 4, 0.9]].map(([x, y, z, s]) => kit.cloud(root, x, y, z, s, '#fff2ee'))
    faint(boat); const [ax, az] = land.at(58.022, 14.45), [bx, bz] = land.at(58.03, 14.375), sea = vattern()
    every((t) => {
      shuttle(express, lines.stambanan, t + 6, 0.8); shuttle(coasts, lines.kust, t + 3, 0.65, [0.5, lines.kust.way.long - 0.5]); shuttle(krosa[0], lines.jonkopingsbanan, t + 4, 0.55, [0.3, lines.jonkopingsbanan.way.long - 0.5]); shuttle(krosa[1], lines.hnj, t + 12, 0.5, [0.7, lines.hnj.way.long - 0.3]); shuttle(krosa[2], lines.eksjobanan, t + 2, 0.5, [0.6, lines.eksjobanan.way.long - 0.3])
      ;[lines.e4, lines.r40, lines.r40east, lines.r27, lines.r31].forEach((l, i) => { shuttle([cars[i]], l, t + i * 9, 0.55, undefined, 0.48, 0.03) }); shuttle([cars[5]], lines.e4, t + lines.e4.way.long, 0.5, undefined, 0.48, 0.03); shuttle([cars[6]], lines.e4, t + 40, 0.52, undefined, 0.48, 0.03)
      { const k = (t * 0.05) % 2.4, q = k < 1 ? k : k < 1.2 ? 1 : k < 2.2 ? 2.2 - k : 0; boat.position.set(lerp(ax, bx, q), sea - 0.03, lerp(az, bz, q)); boat.rotation.y = Math.atan2(-(bz - az), bx - ax) }
      fog.forEach(({ q, x, i }) => { q.position.x = x + 0.14 * Math.sin(t * 0.11 + i * 1.7); q.scale.y = 1 + 0.25 * Math.sin(t * 0.17 + i) }); stoves.forEach((f) => f(t)); clouds.forEach((q, i) => { q.position.x += 0.0012 * Math.sin(t * 0.05 + i) })
    })
    const world = { kit, root, sound, sparks, secret, act }
    sights(world); secrets(world)
  },
})
