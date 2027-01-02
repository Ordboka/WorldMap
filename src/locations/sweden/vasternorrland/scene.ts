import * as T from 'three'
import { defineScene } from '@/core/types'
import { dice, lerp, part } from '@/engine/ease'
import { elk } from '../../norway/innlandet/models'
import { patch } from '../jamtland/models'
import { dress, journey, shuttle, type Line } from '../land'
import { eaves } from '../eaves'
import { home } from '../shared'
import { train, turns } from '../vehicles'
import { ground, may, snowy } from './ground'
import place from './location'
import { BEACH, birch, cathedral, logs, pulpMill, skiJump, skule } from './models'
import { secrets } from './secrets'
import { deck, sights } from './sights'

export default defineScene(place, {
  // From the south over the sea, with the two rivers coming down out of the forest.
  view: { yaw: 14, pitch: 45, distance: 42, target: [1.6, 0, 1.4], portrait: { yaw: 6, pitch: 52, distance: 55, target: [1.2, 0, 0.2] } },
  // Early May: it is light before anybody is up, and the air is still cold.
  sky: { day: ['#a3cbd9', '#ffe6df'] },
  build({ kit, root, sound, sparks, secret, act, every, locate, beyond, waters }) {
    const land = ground()
    kit.island(root, { r: land.rim, top: kit.water('#2f7a96', '#9ad0d8'), soil: '#8a5a48', rock: '#7d6a66' })
    // The mouth of the great river is sea already: it only cuts the land open.
    for (const q of land.way('mouth').pts) q.y = -0.08
    const lines = dress(kit, root, { ...land, ways: land.ways.filter((w) => w.name !== 'mouth') }, { tint: may, lake: ['#3f7f9c', '#b5dbe2'], river: ['#2f7a96', '#9ad0d8'] })
    waters('night', journey(land, [[lines.ostkust]], [[62.4, 17.39, 'Sundsvall']]))
    locate(land.locate); beyond(land)
    // The camera looks in from the south, so nothing tall grows there.
    for (const [k, r] of [['uplift', 0.6], ['stamp', 0.7], ['elk', 0.8], ['sundsvall', 0.6]] as const) { const s = land.spot(k); for (const x of [-0.7, 0, 0.7]) land.keep(s.x + x, s.z + s.r + r * 0.6, r) }

    // ---------- more mountains with a cap, up and down the High Coast ----------
    for (const [lat, lon, k, turn] of [[62.93, 18.12, 0.42, 0.3], [62.84, 18.42, 0.34, -0.4], [63.16, 18.45, 0.4, 0.1], [63.0, 18.0, 0.38, 0.8], [63.08, 18.1, 0.42, -0.2], [63.2, 18.25, 0.36, 0.5], [62.73, 17.98, 0.3, 0.2], [63.22, 18.85, 0.3, 0]] as const) {
      const [x, z] = land.clearing(lat, lon, k * 1.05), g = kit.group(root, x, Math.max(0, land.floor(x, z)) - 0.03, z); g.scale.setScalar(k); g.rotation.y = turn
      patch(kit, g, 1.2, 0.17, skule, (y, steep, w) => (y > BEACH - 0.05 ? '#5f8a4a' : steep > 0.9 ? ['#b4705c', '#c07e68', '#a5695a'][Math.floor(w * 3)] : ['#7f9a56', '#6d8f4e', '#94a660'][Math.floor(w * 3)]))
      for (let i = 0; i < 13; i++) { const a = i * 2.4, r = 0.36 * Math.sqrt((i + 0.5) / 13); kit.spruce(g, Math.cos(a) * r, Math.sin(a) * r, 0.42, skule(Math.cos(a) * r, Math.sin(a) * r) - 0.03, { color: ['#2c5f48', '#356a48'][i % 2] }) }
    }

    // ---------- Härnösand, the pulp mill, and a ski jump in the middle of a town ----------
    const h0 = land.spot('harnosand'), dom = kit.group(root, h0.x, h0.y - 0.01, h0.z); dom.rotation.y = 0.35; dom.scale.setScalar(0.95); cathedral(kit, dom); const roofs = eaves(); for (const [x, z, c, i] of [[0.35, 0.2, '#e3bd84', 0], [-0.01, 0.36, '#eadcb8', 1], [0.34, -0.2, '#d9a77a', 0]] as const) if (roofs(h0.x + x, h0.z + z, 0.18, 0.2, 0.3)) home(kit, root, 'town', h0.x + x, h0.z + z, { w: 0.18, d: 0.2, h: 0.2, y: h0.y - 0.01, turn: 0.3, wall: c, floors: 2, i })
    const m0 = land.spot('mill'), mill = kit.group(root, m0.x, m0.y - 0.01, m0.z - 0.05), tops = pulpMill(kit, mill), steam = tops.flatMap(([x, y, z]) => [0, 1, 2, 3].map((i) => { const q = kit.live(root); kit.ball(q, '#ffffff', 0.075); return { q, x: m0.x + x, y: m0.y + y, z: m0.z - 0.05 + z, i } }))
    const s0 = land.spot('sundsvall'), town = kit.live(root); /* live, so that the shows can clear it away for the whole Stone Town */ for (const [x, z, t, c, i] of [[-0.72, -0.5, 0.1, '#e3bd84', 0], [-0.95, 0.02, 0.2, '#c98a6c', 1], [-0.7, 0.62, -0.1, '#f0e4c8', 2], [-0.1, 0.86, 0, '#b8694f', 3]] as const) home(kit, town, 'town', s0.x + x, s0.z + z, { w: 0.26, d: 0.26, h: 0.26, y: s0.y - 0.01, turn: t, wall: c, floors: 2, i })
    const j0 = land.spot('jump'), jump = kit.group(root, j0.x, j0.y - 0.01, j0.z); jump.rotation.y = 0.5; skiJump(kit, jump)

    // ---------- villages, forest, and the ice that is still on the lakes up north ----------
    const [sx, sz] = land.at(62.4, 17.24)
    for (const h of land.homes) {
      const y = h.y - 0.02, d = land.clear(h.x, h.z) < 0.4 ? 0.24 : 0.34
      if (!roofs(h.x, h.z, 0.24, d, h.turn)) continue
      if (Math.hypot(h.x - sx, h.z - sz) < 2.1) home(kit, root, 'town', h.x, h.z, { y, turn: h.turn, i: h.i, d, h: 0.24, floors: 2, wall: ['#e3bd84', '#c98a6c', '#f0e4c8', '#d9a77a', '#b8694f'][h.i % 5] })
      else home(kit, root, h.i % 7 === 4 ? 'ochre' : h.i % 5 === 3 ? 'shed' : 'falu', h.x, h.z, { y, turn: h.turn, i: h.i, d, ...(h.i % 11 === 6 ? { wall: '#f1ede0' } : {}) })
    }
    for (const [lat, lon] of [[62.98, 16.9], [63.38, 18.2], [63.3, 17.3], [62.48, 16.4], [63.55, 17.3]]) { const [x, z] = land.clearing(lat, lon, 0.26), y = land.floor(x, z) - 0.01; logs(kit, root, x - 0.1, y, z, 4, 0.2, 0.026); logs(kit, root, x + 0.12, y, z, 3, 0.2, 0.026) }
    for (const [lat, lon, turn] of [[63.86, 17.6, 2.7], [63.62, 17.35, 2.4], [62.7, 16.6, 0.6]]) { const [x, z] = land.clearing(lat, lon, 0.26), g = kit.group(root, x, land.floor(x, z), z); g.rotation.y = turn; elk(kit, g, { bull: false, size: 0.42 }); const c = elk(kit, g, { bull: false, size: 0.24, coat: '#9a6f4c' }); c.g.position.set(-0.24, 0, 0.12) }
    land.plant(1750, (x, z, m, i) => {
      // Fields along the rivers and the coast, clearings where somebody has been felling, forest everywhere else.
      if ((m < 90 && dice(i, 5) > 0.42) || dice(i, 1) > 0.8 + 0.2 * Math.sin(x * 1.2 + 1) * Math.sin(z * 1.0)) return
      const size = 0.35 + 0.22 * dice(i, 2)
      if (dice(i, 6) > (m < 120 ? 0.55 : 0.86)) return (a, b, y) => birch(kit, root, a, y, b, size * 0.95, i)
      return (a, b, y) => kit.spruce(root, a, b, size, y, { color: ['#2b5b47', '#254f3e', '#33684a', '#3a6f4e'][i % 4], snow: snowy(m, 0.3, x, z) && i % 3 === 0 })
    })
    for (const l of land.lakes) if (l.y > 0.42) for (let i = 0; i < 160; i++) { const x = lerp(l.x0, l.x1, dice(i, 31)), z = lerp(l.z0, l.z1, dice(i, 32)), n = land.near(x, z), r = n ? Math.min(0.24, -n.d) : 0; if (n?.l === l && r > 0.05 && land.inside(x, z)) kit.disk(root, land.own(x, z) ? ['#eef5f7', '#dfeaee'][i % 2] : '#ccd6d6', r, 0.012, x, l.y - 0.004 + 0.002 * (land.own(x, z) ? i % 2 : 2), z, r * 0.96, 7) }

    // ---------- trains on their real lines, the E4 over the bridge, and boats ----------
    const express = turns(kit, root, every, 4, ['night', 'sj3000']), west = train(kit, root, 'norrtag', 2, { to: ['Östersund', 'Sundsvall'] }), timber = Array.from({ length: 6 }, (_, i) => { const g = kit.live(root); g.userData.train = true; if (!i) { kit.box(g, '#2f5f4a', 0.4, 0.16, 0.15, 0, 0.03, 0); kit.box(g, '#e2b73a', 0.405, 0.035, 0.155, 0, 0.05, 0); for (const x of [-0.201, 0.201]) kit.box(g, '#23262f', 0.01, 0.05, 0.12, x, 0.115, 0) } else { kit.box(g, '#5b4a44', 0.42, 0.03, 0.13, 0, 0.035, 0); for (const x of [-0.18, 0, 0.18]) for (const z of [-0.07, 0.07]) kit.box(g, '#4a4f57', 0.012, 0.12, 0.01, x, 0.06, z); const l = logs(kit, g, 0, 0.062, 0, 3, 0.38, 0.021); l.rotation.y = Math.PI / 2 } return g })
    const COLORS = ['#c8402f', '#f0ead8', '#3f78b5', '#4f8a5a', '#2f3440', '#e2a93a', '#8f9aa3', '#a8483a', '#dfe3e6', '#5b7fa8'], cars = COLORS.map((c) => { const g = kit.car(root, c); g.scale.setScalar(0.42); return g }), lorry = kit.live(root); kit.box(lorry, '#d8dde0', 0.09, 0.12, 0.11, 0.17, 0.03, 0); kit.box(lorry, '#33405a', 0.02, 0.045, 0.095, 0.208, 0.09, 0); kit.box(lorry, '#4a4f57', 0.4, 0.025, 0.08, 0, 0.025, 0); logs(kit, lorry, -0.05, 0.05, 0, 3, 0.27, 0.017).rotation.y = Math.PI / 2; for (const x of [-0.14, -0.06, 0.16]) for (const z of [-0.045, 0.045]) kit.ball(lorry, '#22202b', 0.024, x, 0.024, z, 0.024, 0.012)
    // Three pieces of road that are one: up to the bridge, over it, and on.
    const over = deck(), S = lines.e4south, N = lines.e4north, A = S.way.long, B = over.long, all = A + B + N.way.long, across = { x: over.bx - over.ax, z: over.bz - over.az }, wide = Math.hypot(across.x, across.z), high = (d: number) => (d < A ? S.y(d) : d < A + B ? over.y((d - A) / B) : N.y(d - A - B))
    const e4: Line = { traffic: S.traffic, y: high, way: { ...S.way, long: all, at(d) { if (d < A) return S.way.at(d); if (d > A + B) return N.way.at(d - A - B); const k = (d - A) / B; return { x: lerp(over.ax, over.bx, k), y: high(d), z: lerp(over.az, over.bz, k), dx: across.x / wide, dz: across.z / wide } } } }
    const ferry = kit.live(root); { const hull = kit.cut(ferry, '#f7f8f7', [[-0.24, 0.02], [0.19, 0.02], [0.26, 0.1], [-0.24, 0.1]], 0.13); hull.name = 'hull'; kit.box(ferry, '#2f5f8a', 0.43, 0.025, 0.134, -0.02, 0, 0); kit.box(ferry, '#ffffff', 0.27, 0.075, 0.11, -0.04, 0.1, 0); kit.box(ferry, kit.window, 0.275, 0.024, 0.114, -0.04, 0.127, 0); kit.box(ferry, '#ffffff', 0.08, 0.05, 0.09, 0.05, 0.175, 0); kit.box(ferry, '#e2b04a', 0.03, 0.06, 0.03, -0.08, 0.175, 0) }
    const [ux, uz] = land.at(62.955, 18.86), [kx, kz] = land.at(63.13, 18.82), [vx, vz] = land.at(63.02, 18.95), track = new T.CatmullRomCurve3([[ux, uz], [vx, vz], [kx, kz]].map(([x, z]) => new T.Vector3(x, 0, z)))
    const skiffs = [[62.55, 18.1], [62.74, 18.42], [62.3, 17.85], [63.2, 19.35]].map(([a, b], i) => { const [x, z] = land.at(a, b), o = kit.boat(root, 0, 0, { len: 0.28, color: ['#3f78b5', '#c8503f', '#f7f5ee', '#4f8a5a'][i] }); return { o, x, z } }), gulls = Array.from({ length: 5 }, (_, i) => kit.gull(root, 0, 0, 0, 0.5, i % 2 ? '#ffffff' : '#eef0f0')), clouds = [[-10, 7, -11, 1.2], [9, 6.6, -14, 1.1], [14, 6.2, 6, 1]].map(([x, y, z, s]) => kit.cloud(root, x, y, z, s))
    every((t) => {
      shuttle(express, lines.ostkust, t + 6, 0.7, [0.6, lines.ostkust.way.long - 0.4]); shuttle(west, lines.mittbanan, t + 3, 0.5, [0.8, lines.mittbanan.way.long - 0.4])
      shuttle(timber, lines.stambanan, t + 18, 0.45, [0.6, lines.stambanan.way.long - 0.6], 0.44)
      cars.slice(0, 6).forEach((c, i) => shuttle([c], e4, t + 11.3 * i + 5, 0.55, undefined, 0.48, 0.032)); shuttle([lorry], e4, t + 40, 0.5, undefined, 0.48, 0.032)
      ;[lines.e14, lines.r90, lines.r86].forEach((l, i) => { shuttle([cars[6 + i]], l, t + i * 9, 0.5, undefined, 0.48, 0.03) }); shuttle([cars[9]], lines.e14, t + 34, 0.5, undefined, 0.48, 0.03)
      steam.forEach(({ q, x, y, z, i }) => { const k = (t * 0.16 + i / 4) % 1; q.position.set(x + 0.42 * k, y + 0.62 * k, z - 0.08 * k); q.scale.setScalar(0.35 + 1.25 * k * (1 - part(k, 0.75, 1)) + 0.001) })
      { const k = (t * 0.035) % 2, f = k > 1 ? 2 - k : k, e = Math.min(1, Math.max(0, (f - 0.06) / 0.88)), p = track.getPointAt(e), d = track.getTangentAt(e).multiplyScalar(k > 1 ? -1 : 1); ferry.position.set(p.x, 0.008 * Math.sin(t), p.z); ferry.rotation.y = Math.atan2(-d.z, d.x) }
      skiffs.forEach(({ o, x, z }, i) => { const a = t * 0.1 + i * 2; o.position.set(x + Math.cos(a) * 0.4, 0.02 + 0.006 * Math.sin(t * 2 + i), z + Math.sin(a) * 0.4); o.rotation.y = -a - Math.PI / 2 })
      gulls.forEach((b, i) => { const a = t * 0.33 + i * 1.25, r = 0.9 + i * 0.12; b.position.set(ux + 1.7 + Math.cos(a) * r, 1.3 + 0.2 * Math.sin(t * 0.6 + i), uz + Math.sin(a) * r); b.rotation.y = -a - Math.PI / 2; b.flap(t * 7 + i) })
      clouds.forEach((q, i) => { q.position.x += 0.0012 * Math.sin(t * 0.05 + i) })
    })

    const world = { kit, root, sound, sparks, secret, act }
    sights(world); secrets(world)
  },
})
