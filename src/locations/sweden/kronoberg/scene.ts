import * as T from 'three'
import { defineScene } from '@/core/types'
import { TAU, dice, lerp, ramp } from '@/engine/ease'
import { clock } from '@/engine/kit'
import { dress, halt, journey, nearest, shuttle } from '../land'
import { flag, home } from '../shared'
import { train, turns } from '../vehicles'
import { ISLE, farmed, ground, may, orchard } from './ground'
import place from './location'
import { GLASS, blossom, church, fine, glass, leafy, rainbow, wall, works } from './models'
import { secrets } from './secrets'
import { sights } from './sights'

export default defineScene(place, {
  view: { yaw: -16, pitch: 44, distance: 40.5, target: [-1.6, 0, -0.2], portrait: { yaw: -10, pitch: 50, distance: 56, target: [0, 0, 0] } },
  // The last week of May. It has rained all morning, the sun has just come out under the cloud, and everything drips.
  sky: { day: ['#7c9fbf', '#fff0c4'] },
  build({ kit, root, sound, sparks, secret, act, every, locate, beyond, waters }) {
    const land = ground()
    kit.island(root, { ...ISLE, top: '#aeb5a2', soil: '#7d5a45', rock: '#77706c' })
    const lines = dress(kit, root, land, { tint: may, lake: ['#2b6f96', '#a8dbe4'], river: ['#2f7fa4', '#a8dbe4'] })
    halt(kit, root, land, lines.stambanan, [56.899, 14.556], 'malmo', 'ALVESTA'); halt(kit, root, land, lines.kust, [56.895, 14.84], 'kust', 'VÄXJÖ')
    waters('malmo', journey(land, [[lines.stambanan, [57.6, 14.7], [56.05, 13.7]]], [[56.899, 14.53, 'Alvesta']])); waters('kust', journey(land, [[lines.kust]], [[56.895, 14.84, 'Växjö']]))
    locate(land.locate); beyond(land)
    // The camera looks in from the south, so nothing tall grows there.
    for (const [k, r] of [['glass', 0.9], ['cake', 0.7], ['flatpack', 0.8], ['singer', 0.8], ['vaxjo', 0.7], ['thor', 0.7]] as const) { const s = land.spot(k); for (const x of [-0.7, 0, 0.7]) land.keep(s.x + x, s.z + s.r + r * 0.6, r) }
    { const s = land.spot('vaxjo'); for (const d of [1.4, 2]) land.keep(s.x - d, s.z + d * 0.6, 0.6) }

    // ---------- the glassworks, churches and a ruin, before anybody else gets the ground ----------
    const smoke = ([[56.8, 15.02], [56.7, 15.32], [56.8, 15.22], [57.0, 15.5]] as const).map(([lat, lon]) => { const [x, z] = land.clearing(lat, lon, 0.38); return works(kit, root, x, z, land.floor(x, z) - 0.01) })
    for (const [lat, lon] of [[57.1, 14.62], [57.05, 15.1], [56.95, 14.2], [56.72, 13.75], [56.55, 13.65], [56.7, 14.5], [56.62, 14.95], [56.42, 14.4], [56.5, 15.2], [57.1, 15.45], [56.93, 13.8], [56.6, 14.35], [56.8, 14.95], [56.48, 14.82]]) { const [x, z] = land.clearing(lat, lon, 0.32); church(kit, root, x, z, land.floor(x, z) - 0.01, 0.9) }
    { const r = land.spot('ruin'), g = kit.group(root, r.x, r.y - 0.02, r.z), stone = '#a39d91'; for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU; if (i !== 3) kit.box(g, stone, 0.1, 0.09 + 0.09 * dice(i, 2), 0.05, Math.cos(a) * 0.13, 0, Math.sin(a) * 0.13).rotation.y = -a + Math.PI / 2 } kit.disk(g, '#b3aca0', 0.055, 0.24, -0.12, 0, -0.06, 0.05, 10) }

    // ---------- houses: red, with a yellow one now and then ----------
    const [tx, tz] = land.at(56.875, 14.8)
    const shows = ([['glass', 0.22], ['thor', 0.22], ['vaxjo', 0.5], ['cake', 0.22], ['flatpack', 0.95], ['singer', 0.22]] as const).map(([k, room]) => ({ ...land.spot(k), room }))
    for (const h of land.homes.filter((h) => shows.every((s) => Math.hypot(h.x - s.x, h.z - s.z) > s.r + (h.z > s.z ? s.room : 0.22)))) { const y = h.y - 0.02, near = land.clear(h.x, h.z) < 0.4, d = near ? 0.22 : 0.33, town = Math.hypot(h.x - tx, h.z - tz) < 2.1; if (town && h.i % 3) home(kit, root, 'town', h.x, h.z, { y, turn: h.turn, i: h.i, d, h: 0.25, floors: 2, wall: ['#e9c77f', '#f3ead2', '#d98a63', '#c9d6c0', '#e8b9a0'][h.i % 5] }); else home(kit, root, h.i % 9 === 4 ? 'ochre' : h.i % 6 === 3 ? 'shed' : 'falu', h.x, h.z, { y, turn: h.turn, d, i: h.i, ...(h.i % 13 === 7 ? { wall: '#f3ead2' } : {}) }) }
    { const [x, z] = land.clearing(56.75, 14.9, 0.2); flag(kit, root, x, land.floor(x, z), z, 0.8) }

    // ---------- stone walls around the small fields ----------
    let built = 0; for (let i = 0; i < 900 && built < 95; i++) { const x = (dice(i, 21) - 0.5) * 34, z = (dice(i, 22) - 0.5) * 22, a = dice(i, 23) > 0.5 ? 0.12 : Math.PI / 2 + 0.12, l = 0.3 + 0.3 * dice(i, 24), dx = Math.cos(a) * l, dz = Math.sin(a) * l; if (!land.own(x, z) || !farmed(x, z) || ![-1, -0.5, 0, 0.5, 1].every((k) => land.free(x + dx * k, z + dz * k, 0.05))) continue; wall(kit, root, [x - dx, z - dz], [x + dx, z + dz], land.floor, i); for (const k of [-0.8, -0.3, 0.3, 0.8]) land.keep(x + dx * k, z + dz * k, 0.04); built++ }

    // ---------- the forest: dark spruce, birch that is a week old, and apple trees by the lake ----------
    land.plant(2000, (x, z, _m, i) => {
      if (orchard(x, z)) return dice(i, 5) < 0.8 && ((a, b, y) => blossom(kit, root, a, b, 0.36, y, i))
      if (farmed(x, z) && dice(i, 5) > 0.1) return
      if (dice(i, 1) > 0.88 + 0.12 * Math.sin(x * 1.3) * Math.sin(z * 1.1)) return
      const size = 0.36 + 0.2 * dice(i, 2), light = 0.3 + 0.22 * Math.sin(x * 0.9 + z * 0.6) + (land.near(x, z, 0.5) ? 0.28 : 0) + (farmed(x, z) ? 0.4 : 0)
      if (dice(i, 6) < light) return dice(i, 9) < 0.09 ? (a, b, y) => blossom(kit, root, a, b, size * 0.85, y, i) : (a, b, y) => leafy(kit, root, a, b, size, y, i)
      return (a, b, y) => kit.spruce(root, a, b, size, y, { color: ['#2a6a4a', '#33764f', '#235c42', '#3d8052'][i % 4] })
    }, { room: 0.235 })

    // ---------- glass by the roads in the east, where people put out what they have made ----------
    for (let i = 0, n = 0; i < 500 && n < 34; i++) { const p = land.at(56.62 + 0.45 * dice(i, 31), 14.98 + 0.75 * dice(i, 32)); if (!land.own(...p) || !land.free(p[0], p[1], 0.07) || land.clear(...p) > 0.8) continue; const y = land.floor(...p), g = kit.group(root, p[0], y, p[1]), c = glass(kit, GLASS[n % 7], 0.88), k = n % 3; kit.rod(g, '#8d949c', [0, 0, 0], [0, 0.16, 0], 0.008); if (k === 0) kit.ball(g, c, 0.07, 0, 0.21, 0); else if (k === 1) kit.lathe(g, c, [[0.01, 0], [0.05, 0.03], [0.085, 0.11]], 0, 0.15, 0, 12); else kit.lathe(g, c, [[0, 0], [0.055, 0.05], [0.03, 0.12], [0, 0.19]], 0, 0.14, 0, 10); land.keep(p[0], p[1], 0.08); n++ }

    // ---------- the shower that is just leaving, and what it left behind. The rainbow ends at the glassworks. ----------
    const bow = rainbow(kit, root, 4.4, 0.62); bow.g.position.set(8.1, 0.2, -5.9); bow.g.rotation.y = -0.45
    const shower = kit.live(root), grey = ['#8b97a8', '#a3adba', '#7d899c']; for (const [u, v, w, r] of [[0, 0, 0, 1.0], [1.1, -0.1, 0.2, 0.78], [-1.1, -0.08, 0.1, 0.8], [0.45, 0.4, -0.1, 0.72], [-0.5, 0.36, 0, 0.7], [1.9, -0.15, 0, 0.5], [-1.9, -0.12, 0.1, 0.5]]) kit.ball(shower, grey[Math.abs(Math.round(u * 3)) % 3], r, u, v, w, r * 0.62, r * 0.8)
    const rain = [0, 1].map((k) => { const pos: number[] = []; for (let i = 0; i < 90; i++) { const x = (dice(i, 41 + k) - 0.5) * 3.6, z = (dice(i, 43 + k) - 0.5) * 1.3, y = -dice(i, 45 + k) * 3; pos.push(x, y, z, x + 0.05, y - 0.26, z) } const o = kit.live(shower), m = new T.LineSegments(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)), new T.LineBasicMaterial({ color: '#dcebf5', transparent: true, opacity: 0.6 })); o.add(m); return o })
    const clouds = ([[-12, 6.6, -5, 1.1], [-5, 7, -10, 0.9], [13, 6.4, 5, 0.8]] as const).map(([x, y, z, s]) => kit.cloud(root, x, y, z, s, '#fffaf0'))

    // ---------- trains to Malmö and Kalmar, timber on the road, and somebody in a canoe on every lake ----------
    const express = turns(kit, root, every, 4, ['snall', 'sj']), oresund = turns(kit, root, every, 3, ['oresund', ['ic', 'kust']]), krosa = train(kit, root, 'krosa', 2, { to: ['Växjö', 'Värnamo'] }), local = train(kit, root, 'krosa', 2, { to: ['Växjö', 'Hässleholm'] }), cars = ['#c8402f', '#f0ead8', '#3f78b5', '#e2a93a', '#4f8a5a', '#2f3440', '#d98a4a'].map((c) => { const g = kit.car(root, c); g.scale.setScalar(0.42); return g })
    const lorries = ['#2f6fae', '#d8402f', '#3f7a4c'].map((c) => { const g = kit.live(root); kit.box(g, c, 0.09, 0.11, 0.1, 0.17, 0.03, 0); kit.box(g, '#33405a', 0.02, 0.045, 0.085, 0.21, 0.085, 0); kit.box(g, '#4c5058', 0.34, 0.02, 0.09, -0.03, 0.035, 0); for (let i = 0; i < 6; i++) kit.rod(g, ['#c49a68', '#b98a58'][i % 2], [-0.2, 0.07 + Math.floor(i / 3) * 0.028, ((i % 3) - 1) * 0.03], [0.1, 0.07 + Math.floor(i / 3) * 0.028, ((i % 3) - 1) * 0.03], 0.014); for (const x of [-0.14, 0.15]) kit.box(g, '#23232b', 0.05, 0.04, 0.105, x, 0.0, 0); return g })
    const canoes = ([[56.86, 13.7, 0.5, '#d8402f'], [56.64, 14.7, 0.32, '#3f8a5a'], [56.66, 14.17, 0.22, '#e2a93a'], [57.0, 14.932, 0.2, '#d8402f'], [56.76, 15.33, 0.2, '#3f78b5']] as const).map(([lat, lon, r, c]) => { const [x, z] = land.at(lat, lon), y = (land.near(x, z, 1)?.l.y ?? 0.1) + 0.01, b = kit.boat(root, 0, 0, { len: 0.24, color: c, cabin: '' }); kit.ball(b, '#f0c09a', 0.022, -0.03, 0.09, 0); kit.box(b, '#f0b428', 0.035, 0.05, 0.04, -0.03, 0.025, 0); const o = kit.live(b, 0.01, 0.07, 0); kit.rod(o, '#a87a4c', [0, -0.05, 0.06], [0, 0.06, -0.03], 0.005); return { b, o, x, z, y, r } })
    const main = lines.stambanan, cross = lines.kust, alvesta = nearest(main.way, land.locate(56.9, 14.53)), junction = nearest(cross.way, land.locate(56.915, 14.5))
    every((t) => {
      shuttle(express, main, t + 14, 0.75, [alvesta + 0.6, main.way.long - 0.4]); shuttle(local, main, t + 5, 0.5, [0.4, alvesta - 0.5]); shuttle(krosa, cross, t + 11, 0.5, [0.4, junction - 0.6]); shuttle(oresund, cross, t + 6, 0.65, [junction + 0.6, cross.way.long - 0.4])
      ;[lines.e4, lines.r25, lines.r23, lines.r27, lines.r37, lines.r28].forEach((l, i) => { shuttle([cars[i]], l, t + i * 11 + 4, 0.5, undefined, 0.48, 0.03); if (i < 3) shuttle([lorries[i]], l, t + i * 9 + l.way.long * 1.3, 0.38, undefined, 0.48, 0.03) })
      canoes.forEach(({ b, o, x, z, y, r }, i) => { const a = t * 0.12 * (0.4 / r) ** 0.5 + i * 2; b.position.set(x + Math.cos(a) * r * 0.7, y, z + Math.sin(a) * r); b.rotation.y = -a - Math.PI / 2 + 0.05 * Math.sin(t * 3); o.rotation.set(0.6 * Math.sin(t * 3 + i), 0, 0.5 * Math.cos(t * 3 + i)) })
      smoke.forEach((puffs, k) => puffs.forEach((q, i) => { const f = (t * 0.22 + i / 3 + k * 0.17) % 1; q.position.set(0.38 + 0.3 * f * f, 0.8 + 0.6 * f, -0.16); q.scale.setScalar(Math.max(0.01, Math.min(1, f * 5) * (0.5 + 1.1 * f) * Math.min(1, 4 * (1 - f)))) }))
      shower.position.set(12 + 0.5 * Math.sin(t * 0.05), 5.6, -9.4); rain.forEach((o, i) => { const f = (t * 0.9 + i / 2) % 1; o.position.y = -0.3 - 1.6 * f; (o.children[0] as T.LineSegments<T.BufferGeometry, T.LineBasicMaterial>).material.opacity = 0.6 * Math.sin(f * Math.PI) }); bow.m.opacity = lerp(0.42, 0.6, 0.5 + 0.5 * Math.sin(t * 0.25)) * ramp(t + 1, 0, 1) * (1 - 0.85 * clock.night.value)
      clouds.forEach((q, i) => { q.position.x += 0.0012 * Math.sin(t * 0.05 + i) })
    }); void fine

    const world = { kit, root, sound, sparks, secret, act }
    sights(world); secrets(world)
  },
})
