import * as T from 'three'
import { defineScene } from '@/core/types'
import { carries } from '@/core/voyage'
import { TAU, dice, lerp } from '@/engine/ease'
import { dress, halt, journey, nearest, run, shuttle, type Line } from '../land'
import { home } from '../shared'
import { bus, train, turns } from '../vehicles'
import { ground, may, wooded } from './ground'
import place from './location'
import { beech, castle, church, farm, karnan, mill, willow } from './models'
import { secrets } from './secrets'
import { sights } from './sights'
import * as ships from '../../norway/ships'

export default defineScene(place, {
  // From the south, over the plain, with the Sound and Denmark on the left.
  view: { yaw: 9, pitch: 47, distance: 41.5, target: [-2.2, 0, 0.6], portrait: { yaw: 0, pitch: 52, distance: 53, target: [0.2, 0, 0] } },
  // A clear morning in early May, with sea on three sides.
  sky: { day: ['#86c1f0', '#fdf3cf'] },
  build({ kit, root, sound, sparks, secret, act, every, locate, beyond, waters }) {
    const land = ground()
    kit.island(root, { r: land.rim, top: kit.water('#2f86ac', '#86cfd8'), soil: '#8a5a42', rock: '#77706c' })
    const lines = dress(kit, root, land, { tint: may, step: 0.2, abroad: [['DANMARK', 55.84, 12.33, 0.75, 72]] })
    waters('malmo', journey(land, [[lines.stam, [56.72, 14.25], [55.59, 12.99]]], [[55.59, 12.99, 'Malmö']])); waters('gothenburg', journey(land, [[lines.vastkust, [56.66, 12.86], [55.73, 13.14]], [lines.stam, [55.71, 13.13], [55.59, 12.99]]], [[55.59, 12.99, 'Malmö']])); waters('karlskrona', journey(land, [[lines.stam, [55.59, 12.99], [56.16, 13.77]], [lines.tvar, [56.15, 13.74], [56.17, 14.8]]], [[55.59, 12.99, 'Malmö'], [55.71, 13.13, 'Lund'], [56.05, 14.13, 'Kristianstad']])); halt(kit, root, land, lines.tvar, [56.05, 14.13], 'karlskrona', 'KRISTIANSTAD')
    locate(land.locate); beyond(land)

    // The camera looks in from the south, so nothing tall grows there.
    for (const [k, r] of [['stork', 0.9], ['spettekaka', 0.8], ['apples', 0.7], ['ystad', 0.5]] as const) { const s = land.spot(k); for (const x of [-0.6, 0, 0.6]) land.keep(s.x + x, s.z + s.r + r * 0.7, r) }

    // ---------- castles, churches and mills, before anybody else gets the ground ----------
    for (const [lat, lon, brick] of [[55.86, 14.13, '#a5533e'], [56.06, 14.33, '#a5533e'], [55.52, 14.2, '#cfc6b4'], [56.17, 13.3, '#f2ecdf'], [55.56, 13.5, '#a5533e']] as const) { const [x, z] = land.clearing(lat, lon, 0.5); castle(kit, root, x, z, land.floor(x, z), brick) }
    for (const [lat, lon] of [[55.46, 13.3], [55.52, 13.7], [55.42, 13.6], [55.47, 13.95], [55.8, 13.6], [55.97, 13.05], [56.0, 14.0], [56.21, 13.6], [56.36, 13.8], [55.6, 14.05], [55.8, 13.15], [56.22, 12.75], [56.4, 12.75], [55.75, 13.95], [55.68, 13.45], [56.1, 14.2]]) { const [x, z] = land.clearing(lat, lon, 0.33); church(kit, root, x, z, land.floor(x, z) - 0.01, 0.95) }
    const sails = [[55.44, 13.1], [55.5, 14.1], [56.1, 12.95], [55.93, 13.3], [55.4, 13.7], [55.45, 12.95]].map(([lat, lon]) => { const [x, z] = land.clearing(lat, lon, 0.3); return mill(kit, root, x, z, land.floor(x, z) - 0.01, 0.62) })

    // ---------- the towns: a tower or two that everybody knows, and houses in town colours ----------
    const hbg = land.spot('helsingborg'), towns = [[55.6, 13.03, 1.9], [56.05, 12.75, 1.5], [55.71, 13.22, 1.6], [56.03, 14.15, 1.0], [55.43, 13.82, 0.8]].map(([a, b, r]) => [...land.at(a, b), r])
    karnan(kit, root, hbg.x, hbg.z, hbg.y)
    const free = (['malmo', 'lund'] as const).map((k) => land.spot(k))
    for (const h of land.homes) {
      if (free.some((s) => Math.hypot(h.x - s.x, h.z - s.z) < 0.8)) continue
      const town = towns.some(([x, z, r]) => Math.hypot(h.x - x, h.z - z) < r), y = h.y - 0.02
      if (town) home(kit, root, 'town', h.x, h.z, { y, turn: h.turn, i: h.i, w: land.clear(h.x, h.z) < 0.4 ? 0.2 : 0.27, d: land.clear(h.x, h.z) < 0.4 ? 0.18 : 0.34, h: 0.26, floors: 2, wall: ['#e3bd84', '#d08a5c', '#f0e4c8', '#b5614a', '#dcc79a', '#c98b7a'][h.i % 6] })
      else if (h.i % 5 < 3 && land.clear(h.x, h.z) > 0.4 && land.level(h.x, h.z, 0.3, 0.12) && land.homes.every((o) => o === h || Math.hypot(o.x - h.x, o.z - h.z) > 0.68)) farm(kit, root, h.x, h.z, { r: 0.22, y, turn: h.turn, i: h.i })
      else if (h.z < -8.4 && h.i % 2) home(kit, root, 'falu', h.x, h.z, { y, turn: h.turn, i: h.i })
      else home(kit, root, 'skane', h.x, h.z, { y, turn: h.turn, w: land.clear(h.x, h.z) < 0.36 ? 0.17 : 0.2, d: land.clear(h.x, h.z) < 0.36 || land.homes.some((o) => o !== h && Math.hypot(o.x - h.x, o.z - h.z) < 0.5) ? 0.19 : 0.3, i: h.i % 2 ? 1 : h.i, ...(h.i % 5 === 2 ? { wall: '#b0573f' } : {}) })
    }
    // Bathing huts on the sand at Falsterbo and in the south-east, each in the colour its owner liked.
    for (const [lat, lon, a, n] of [[55.4, 12.87, 0.2, 7], [55.415, 13.95, 0.1, 6]]) { const [x0, z0] = land.at(lat, lon); for (let i = 0; i < n; i++) { const x = x0 + (i - n / 2) * 0.19, z = z0 + a * (i - n / 2) * 0.19; if (land.free(x, z, 0.06)) { kit.house(root, ['#f0c93a', '#4f9fc9', '#e0705a', '#f7f4ec', '#6fb98a'][i % 5], x, z, { w: 0.1, d: 0.12, h: 0.1, y: land.floor(x, z), roof: '#5b5560', chimney: false }); land.keep(x, z, 0.1) } } }

    // ---------- willows in rows along the roads, beech on the ridges, spruce only up north ----------
    const rows: [number, number][] = []
    for (const way of land.ways) if (way.kind === 'road') way.pts.forEach((p, i) => { if (i % 4 || Math.sin(i * 0.045 + way.long) < -0.15) return; for (const s of [-1, 1]) { const x = p.x - p.dz * s * 0.24, z = p.z + p.dx * s * 0.24; if (land.own(x, z) && !wooded(x, z, land.metres(x, z)) && land.dry(x, z, 0.1) && land.inside(x, z) && !land.reserved(x, z, 0.08) && land.clear(x, z) > 0.12 && land.homes.every((h) => Math.hypot(h.x - x, h.z - z) > 0.4)) { willow(kit, root, x, z, land.floor(x, z) - 0.02, 0.26); rows.push([x, z]) } } })
    for (const [x, z] of rows) land.keep(x, z, 0.05)
    land.plant(820, (x, z, metres, i) => {
      if (!wooded(x, z, metres) || dice(i, 1) > 0.86) return dice(i, 4) < 0.012 && ((a, b, y) => beech(kit, root, a, b, y, 0.42, i))
      const size = 0.42 + 0.2 * dice(i, 2)
      return z < -9.4 && dice(i, 6) < 0.6 ? (a, b, y) => kit.spruce(root, a, b, size, y, { color: ['#2c6046', '#356a48'][i % 2] }) : (a, b, y) => beech(kit, root, a, b, y, size, i)
    }, { room: 0.3 })

    // ---------- the bridge to Denmark, which gives up halfway and goes on in a tunnel ----------
    const over = lines.oresund, gate = over.way.at(0.25), isle = land.spot('peberholm')
    { const g = kit.group(root, isle.x, 0, isle.z); kit.disk(g, '#b9c078', 0.42, 0.11, 0, -0.02, 0, 0.36, 18).scale.x = 1.5; const p = kit.group(root, gate.x, 0.09, gate.z); p.rotation.y = Math.atan2(-gate.dz, gate.dx); kit.box(p, '#a9aca6', 0.62, 0.3, 0.05, -0.1, 0, 0.13); kit.box(p, '#a9aca6', 0.62, 0.3, 0.05, -0.1, 0, -0.13); kit.box(p, '#b9c078', 0.64, 0.05, 0.34, -0.1, 0.3, 0); kit.box(p, '#1c1e26', 0.02, 0.29, 0.22, -0.02, 0, 0); kit.box(p, '#a9aca6', 0.05, 0.3, 0.3, -0.4, 0, 0) }
    { const d = nearest(over.way, land.locate(55.577, 12.85)); for (const e of [-0.42, 0.42]) { const q = over.way.at(d + e), y = over.y(d + e), g = kit.group(root, q.x, 0, q.z); g.rotation.y = Math.atan2(-q.dz, q.dx); for (const v of [-0.16, 0.16]) { kit.box(g, '#dfe3e2', 0.05, 1.05, 0.045, 0, -0.03, v); for (const f of [-1, 1]) for (let i = 1; i < 5; i++) kit.rod(g, '#eef1f0', [0, 0.36 + i * 0.16, v], [f * i * 0.1, y - 0.01, v * 0.86], 0.005) } kit.box(g, '#dfe3e2', 0.05, 0.05, 0.34, 0, y - 0.12, 0) } }

    // ---------- trains and buses in their colours, ferries, sails, and the wind that never stops ----------
    const express = turns(kit, root, every, 4, ['snall', 'sj']), danish = train(kit, root, 'oresund', 3).map((g) => carries(g, 'karlskrona')), coast = turns(kit, root, every, 3, [['vy', 'gothenburg'], 'paga'], { to: { paga: ['Helsingborg', 'Malmö'] } }), cross = train(kit, root, 'paga', 2, { to: ['Kristianstad', 'Helsingborg'] }), south = train(kit, root, 'paga', 3, { to: ['Simrishamn', 'Malmö'] }), split = nearest(over.way, land.locate(55.55, 13.06))
    const small = (o: T.Object3D, k: number) => { o.scale.setScalar(k); return o }, cars = ['#c8402f', '#f0ead8', '#3f78b5', '#e2a93a', '#4f8a5a', '#2f3440'].map((c) => small(kit.car(root, c), 0.42)), buses = ([['5 Ödåkra', '5 Helsingborg C'], ['SkE 1 Kristianstad', 'SkE 1 Malmö'], ['SkE 4 Brösarp', 'SkE 4 Ystad']] as [string, string][]).map((to) => { const g = kit.live(root); bus(kit, g, 'skane', { len: 0.4, h: 0.13, w: 0.1, y: 0.03, to }); return g })
    const bornholm = ships.liner(kit, kit.live(root), 'bornholm', 0.72), yachts = Array.from({ length: 7 }, (_, i) => { const b = kit.boat(root, 0, 0, { len: 0.26, color: '#f7f5ee', cabin: '' }); kit.rod(b, '#8a6a4c', [0.02, 0, 0], [0.02, 0.36, 0], 0.007); kit.cut(b, i % 3 ? '#ffffff' : '#e0705a', [[0, 0.06], [-0.12, 0.06], [0, 0.34]], 0.008); kit.cut(b, '#ffffff', [[0.03, 0.06], [0.12, 0.05], [0.03, 0.3]], 0.008); return b })
    // Lillgrund, the wind farm south of the bridge.
    const turbines = Array.from({ length: 8 }, (_, i) => { const p = land.locate(55.51 - (i % 3) * 0.03, 12.72 + Math.floor(i / 3) * 0.05 + (i % 3) * 0.012); kit.disk(root, '#e2c34a', 0.026, 0.09, p.x, -0.01, p.z); kit.rod(root, '#f6f7f7', [p.x, 0, p.z], [p.x, 0.62, p.z], 0.013); const r = kit.live(root, p.x, 0.62, p.z + 0.03); r.rotation.y = 0.3; for (let k = 0; k < 3; k++) { const b = kit.box(r, '#f6f7f7', 0.022, 0.27, 0.008); b.rotation.z = (k * TAU) / 3 } return r })
    const gulls = Array.from({ length: 6 }, (_, i) => kit.gull(root, 0, 0, 0, 0.5, i % 2 ? '#ffffff' : '#eef0f0')), clouds = [[-11, 6.6, -9, 1.2], [8, 6.8, -13, 1.1], [14, 6.2, 4, 0.9]].map(([x, y, z, s]) => kit.cloud(root, x, y, z, s))
    const [yx, yz] = land.at(55.385, 13.84), [bx, bz] = land.at(55.29, 13.95), sail = (o: T.Object3D, a: [number, number], b: [number, number], t: number, speed: number) => { const long = Math.hypot(b[0] - a[0], b[1] - a[1]), k = (t * speed) % (2 * long + 6), back = k > long + 3, f = Math.min(1, (back ? k - long - 3 : k) / long), q = back ? 1 - f : f; o.position.set(lerp(a[0], b[0], q), 0.01 * Math.sin(t), lerp(a[1], b[1], q)); o.rotation.y = Math.atan2(-(b[1] - a[1]), b[0] - a[0]) } // they are the same at both ends and never turn
    const drive = (o: T.Object3D[], l: Line, t: number, v: number) => shuttle(o, l, t, v, undefined, 0.48, 0.045)
    every((t) => {
      shuttle(express, lines.stam, t + 6, 0.75, [0.6, lines.stam.way.long - 0.4]); shuttle(coast, lines.vastkust, t + 3, 0.6, [0.5, lines.vastkust.way.long - 0.4]); shuttle(cross, lines.tvar, t + 14, 0.6, [0.4, lines.tvar.way.long - 0.4]); shuttle(south, over, t + 9, 0.55, [split + 1.8, over.way.long - 0.3])
      // Through the hole in the island, one carriage after the other.
      { const long = split + 1.6, k = (t * 0.6) % (2 * long + 3), back = k > long + 1.5, d = back ? split - (k - long - 1.5) : -1.6 + k; danish.forEach((c, i) => { const at = d - i * 0.48; c.visible = at > 0.28; if (c.visible) run([c], over, at) }) }
      ;[lines.e6, lines.e22, lines.r19].forEach((l, i) => { drive([cars[i * 2]], l, t + i * 9, 0.55); drive([cars[i * 2 + 1]], l, t + i * 9 + l.way.long, 0.5); drive([buses[i]], l, t + i * 7 + l.way.long * 0.6, 0.42) })
      sail(bornholm, [yx, yz], [bx, bz], t + 5, 0.22)
      yachts.forEach((b, i) => { const [cx, cz, r] = [[-10.2, 4.4, 0.35], [-13.7, -5.4, 0.5], [12.4, 6.5, 0.8], [3.2, 14.8, 0.6], [13.8, 1.4, 0.7], [-3.5, 15.4, 0.6], [-11.8, 10.4, 0.6]][i], a = t * 0.07 + i * 2; b.position.set(cx + Math.cos(a) * r, 0.005 * Math.sin(t * 2 + i), cz + Math.sin(a) * r); b.rotation.set(0.1, -a - Math.PI / 2, 0, 'YXZ') })
      sails.forEach((o, i) => { o.rotation.z = -t * 0.7 - i }); turbines.forEach((o, i) => { o.rotation.z = -t * 1.5 - i * 1.3 })
      gulls.forEach((b, i) => { const [cx, cz] = i % 2 ? [8.4, 14.6] : [-12.2, -2.2], a = t * 0.33 + i * 1.2; b.position.set(cx + Math.cos(a) * (0.9 + i * 0.1), 1.2 + 0.2 * Math.sin(t * 0.6 + i), cz + Math.sin(a) * 0.8); b.rotation.y = -a - Math.PI / 2; b.flap(t * 7 + i) })
      clouds.forEach((q, i) => { q.position.x += 0.0012 * Math.sin(t * 0.05 + i) })
    })

    const world = { kit, root, sound, sparks, secret, act }
    sights(world); secrets(world)
  },
})
