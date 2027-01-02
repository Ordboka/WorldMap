import * as T from 'three'
import { defineScene } from '@/core/types'
import { TAU, dice, lerp } from '@/engine/ease'
import { fairway, round } from '@/engine/lane'
import { mariefred, steaming } from '../mariefred'
import { dress, halt, journey, nearest, shuttle, type Line } from '../land'
import { home } from '../shared'
import { skerry, smoke, yacht } from '../stockholm/models'
import { train, turns } from '../vehicles'
import { ground, may, wooded } from './ground'
import place from './location'
import { birch, blossom, cathedral, church, keep, lilac, manor, oak, steamTrain } from './models'
import { secrets } from './secrets'
import { sights } from './sights'
import seaways from './seaways.json'

/** Manors that are really there: where, the colour of the walls, and how big. */
const MANORS: [lat: number, lon: number, wall: string, size: number][] = [
  [59.14, 16.03, '#f1d58c', 1], [58.93, 16.3, '#f4ecd8', 1.1], [58.82, 17.38, '#f4ecd8', 0.95], [59.08, 16.88, '#e9c877', 0.85], [59.02, 17.03, '#f4ecd8', 1], [58.95, 17.14, '#f7f1e2', 0.9], [59.41, 17.22, '#efd9b8', 1.05], [59.46, 16.76, '#ead2a6', 0.85],
  [59.07, 16.5, '#d98a6a', 0.9], [59.18, 16.87, '#e9c877', 0.8], [58.98, 16.62, '#f1d58c', 0.9], [58.72, 16.78, '#f4ecd8', 0.8], [59.24, 16.62, '#f7f1e2', 0.8], [58.87, 16.98, '#e2a98a', 0.8], [59.31, 15.85, '#f1d58c', 0.8], [58.85, 16.32, '#e9c877', 0.8], [59.04, 17.18, '#e9c877', 0.75], [59.0, 15.95, '#f7f1e2', 0.8],
]
export default defineScene(place, {
  // From the south, with the coast on the right and the big lake along the top.
  view: { yaw: 8, pitch: 47, distance: 38, target: [0.9, 0, -0.9], portrait: { yaw: 0, pitch: 52, distance: 49, target: [1, 0, -1.4] } },
  // Nine in the evening in the last week of May, when the lilac comes out. It will not get properly dark.
  sky: { day: ['#a9b2e2', '#fff0d8'] },
  build({ kit, root, sound, sparks, secret, act, every, locate, beyond, waters }) {
    const land = ground(), sea = (x: number, z: number) => land.height(x, z) < -0.02 && land.inside(x, z)
    kit.island(root, { r: land.rim, top: kit.water('#3a86ae', '#a5d6de'), soil: '#8a6a50', rock: '#77706c' })
    const lines = dress(kit, root, land, { tint: may, step: 0.2, sea: ['#3a86ae', '#a5d6de'], lake: ['#3a86ae', '#a5d6de'], river: ['#4591b8', '#b0dce2'] })
    halt(kit, root, land, lines.vastra, [58.996, 16.208], ['stockholm', 'malmo', 'west'], 'KATRINEHOLM')
    for (const id of ['stockholm', 'west']) waters(id, journey(land, [[lines.vastra, [59.07, 15.5], [59.24, 17.72]]], [[58.995, 16.2, 'Katrineholm']])); waters('malmo', journey(land, [[lines.vastra, [59.24, 17.72], [58.995, 16.2]]]))
    const trip = fairway(seaways.mariefred, { height: land.height, size: 1.5 }); waters('mariefred', { lane: trip, size: 1.5, far: 1.2 })
    locate(land.locate); beyond(land)
    // The camera looks in from the south, so nothing tall grows there.
    for (const [k, r] of [['harpsund', 1], ['sundby', 1], ['sigurd', 0.8], ['gripsholm', 1]] as const) { const s = land.spot(k); for (const x of [-0.8, 0, 0.8]) land.keep(s.x + x, s.z + s.r + r * 0.6, r * 0.8) }
    const shows = (['harpsund', 'sundby', 'sigurd', 'gripsholm'] as const).map((k) => land.spot(k)), hides = (x: number, z: number) => shows.some((s) => Math.abs(x - s.x) < s.r * 0.95 && z > s.z && z < s.z + s.r + 0.9)

    // ---------- manors with an avenue, churches, and the towns ----------
    for (const [lat, lon, wall, size] of MANORS) {
      const [x, z] = land.clearing(lat, lon, 0.52, 0.4); if (!land.own(x, z) || !land.dry(x, z, 0.4)) continue
      manor(kit, root, x, z, land.floor(x, z) - 0.005, { wall, size, roof: size > 0.9 ? '#3d3f46' : '#8f4f3c', turn: 0.2 * Math.sin(lat * 90) })
      for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const u = x + s * 0.13, v = z + 0.62 + i * 0.2; if (land.free(u, v, 0.13) && !hides(u, v)) { oak(kit, root, u, v, land.floor(u, v) - 0.01, 0.2, i); land.keep(u, v, 0.09) } }
      for (const s of [-1, 1]) lilac(kit, root, x + s * 0.3 * size, z - 0.12, land.floor(x, z), 0.11)
    }
    for (const [lat, lon] of [[59.2, 16.05], [58.98, 16.05], [58.79, 16.5], [58.9, 16.8], [58.83, 17.12], [58.95, 17.3], [59.1, 17.25], [59.12, 16.97], [59.24, 16.75], [59.4, 16.9], [59.36, 15.95], [58.7, 16.65], [59.05, 16.35], [59.33, 17.22]]) { const [x, z] = land.clearing(lat, lon, 0.33); if (land.own(x, z) && !hides(x, z)) church(kit, root, x, z, land.floor(x, z) - 0.01, 0.95) }
    const e = land.spot('eskilstuna'), n = land.spot('nykoping'), st = land.spot('strangnas'); cathedral(kit, root, st.x, st.z, st.y); keep(kit, root, n.x, n.z, n.y)
    // Eskilstuna: the red smithies from the 1650s, brick factories, and flats from when everybody had work there.
    for (const [x, z, w, h, d, c] of [[-0.42, -0.36, 0.36, 0.3, 0.2, '#b0573f'], [0.04, -0.48, 0.3, 0.24, 0.2, '#e3bd84'], [0.42, -0.3, 0.2, 0.4, 0.2, '#efe2c4'], [0.5, 0.08, 0.2, 0.34, 0.26, '#d08a5c'], [-0.5, 0.06, 0.2, 0.36, 0.24, '#e9d3a4'], [0.1, -0.1, 0.26, 0.28, 0.22, '#c9705a'], [-0.2, -0.05, 0.2, 0.32, 0.2, '#dfe0d8']] as const) kit.block(root, c, w, h, d, e.x + x, e.z + z, { y: e.y - 0.01, roof: ['#8f4f3c', '#5b5f66'][Math.round(h * 50) % 2] })
    kit.disk(root, '#a9543f', 0.035, 0.62, e.x - 0.28, e.y, e.z - 0.52, 0.024, 10); { const g = kit.group(root, e.x - 0.42, e.y, e.z + 0.42); g.scale.setScalar(0.7); for (let i = 0; i < 4; i++) home(kit, g, 'falu', i * 0.41, 0, { w: 0.22, d: 0.28, h: 0.17, i, chimney: true }) }
    const towns = [[59.37, 16.5, 1.7], [58.76, 16.97, 1.3], [59.0, 16.21, 0.9], [59.37, 17.02, 0.8], [58.68, 17.07, 0.6]].map(([a, b, r]) => [...land.at(a, b), r])
    for (const h of land.homes) {
      if (hides(h.x, h.z) || h.i % 8 === 6 || [[4.9, -2.1], [6.9, -8.7]].some(([x, z]) => Math.hypot(h.x - x, h.z - z) < 0.15)) continue // one stood on the rails, one in the castle
      const y = h.y - 0.02, d = land.clear(h.x, h.z) < 0.4 ? 0.22 : 0.34
      if (towns.some(([x, z, r]) => Math.hypot(h.x - x, h.z - z) < r)) home(kit, root, 'town', h.x, h.z, { y, turn: h.turn, i: h.i, w: 0.26, d, h: 0.25, floors: 2, wall: ['#e3bd84', '#efe2c4', '#d9a06c', '#c9705a', '#dcc79a', '#e2c9b4'][h.i % 6] })
      else home(kit, root, h.i % 5 === 3 ? 'ochre' : h.i % 7 === 2 ? 'shed' : 'falu', h.x, h.z, { y, d, turn: h.turn, i: h.i })
    }

    // ---------- woods on the hills, oaks in the fields, and white along every road ----------
    let flowers = 0
    for (const [x, z] of [[1.2, 4.4], [2.4, -3.3]]) land.keep(x, z, 0.22) // a crown here would brush the trains
    for (const way of land.ways) if (way.kind === 'road') way.pts.forEach((p, i) => { if (i % 3 || p.bridge || !land.own(p.x, p.z) || wooded(p.x, p.z, land.metres(p.x, p.z))) return; for (const s of [-1, 1]) { const o = 0.13 + 0.04 * dice(i, s + 4), x = p.x - p.dz * s * o, z = p.z + p.dx * s * o; if (land.dry(x, z, 0.06) && land.clear(x, z) > 0.03 && !land.reserved(x, z, 0.02)) { flowers++; kit.ball(root, i % 2 ? '#ffffff' : '#f3f7e6', 0.035, x, land.floor(x, z) + 0.012, z, 0.028) } } }); void flowers
    land.plant(1150, (x, z, metres, i) => {
      if (hides(x, z)) return
      const deep = wooded(x, z, metres), size = 0.36 + 0.2 * dice(i, 2), k = dice(i, 6)
      if (!deep) return dice(i, 4) < 0.24 && (k < 0.34 ? (a, b, y) => oak(kit, root, a, b, y, 0.42 + 0.16 * dice(i, 3), i) : k < 0.9 ? (a, b, y) => blossom(kit, root, a, b, y, 0.38 + 0.12 * dice(i, 3), i) : (a, b, y) => birch(kit, root, a, b, y, 0.4))
      if (dice(i, 1) > 0.8) return
      return k < 0.3 ? (a, b, y) => birch(kit, root, a, b, y, size) : k < 0.42 ? (a, b, y) => blossom(kit, root, a, b, y, size * 0.8, i) : k < 0.55 ? (a, b, y) => oak(kit, root, a, b, y, size, i) : (a, b, y) => kit.spruce(root, a, b, size, y, { color: ['#3a7552', '#33694a', '#44805a'][i % 3] })
    }, { room: 0.28 })
    // Cows, let out after the winter. The day it happens they jump, and people come from town to watch.
    const cows = Array.from({ length: 26 }, (_, i) => { for (let k = 0; k < 40; k++) { const x = lerp(-12, 11, dice(i * 41 + k, 61)), z = lerp(-11, 8, dice(i * 41 + k, 62)); if (land.own(x, z) && !wooded(x, z, land.metres(x, z)) && land.free(x, z, 0.12) && land.level(x, z, 0.1, 0.06)) { land.keep(x, z, 0.1); const g = kit.live(root, x, land.floor(x, z), z), coat = i % 3 ? '#9a4f34' : '#f4f0e8'; g.rotation.y = dice(i, 63) * TAU; kit.ball(g, coat, 0.07, 0, 0.085, 0, 0.04, 0.036); kit.ball(g, i % 3 ? '#7f3f29' : '#2b2830', 0.026, 0.078, 0.095, 0, 0.022, 0.02); for (const u of [-0.045, 0.045]) for (const v of [-0.02, 0.02]) kit.box(g, coat, 0.013, 0.06, 0.013, u, 0, v); return { g, y: g.position.y, i } } } return undefined }).filter((v) => !!v)
    // The skerries: they begin where the land gives up.
    const t0 = land.spot('trosa'), rocks: [number, number, number][] = [], lane = new T.CatmullRomCurve3([[58.66, 17.45], [58.72, 17.75], [58.6, 17.95], [58.5, 17.6], [58.56, 17.3]].map(([a, b]) => land.locate(a, b).setY(0)), true), wake = lane.getSpacedPoints(70)
    for (let i = 0; i < 5000 && rocks.length < 95; i++) { const x = lerp(3, 16, dice(i, 51)), z = lerp(1, 14, dice(i, 52)), r = 0.05 + 0.13 * dice(i, 53) ** 2; if (!sea(x, z) || [0, 1, 2, 3, 4, 5].some((k) => !sea(x + Math.cos(k) * (r + 0.1), z + Math.sin(k) * (r + 0.1))) || Math.hypot(x - t0.x - 0.34, z - t0.z - 0.42) < 1.65 + r || wake.some((v) => Math.hypot(v.x - x, v.z - z) < r + 0.4) || ![0.5, 0.9, 1.4].some((q) => [0, 1, 2, 3, 4, 5, 6, 7].some((k) => land.own(x + Math.cos(k * 0.785) * q * 1.6, z + Math.sin(k * 0.785) * q * 1.6) && land.height(x + Math.cos(k * 0.785) * q * 1.6, z + Math.sin(k * 0.785) * q * 1.6) > 0)) || rocks.some(([a, b, q]) => Math.hypot(a - x, b - z) < r + q + 0.12)) continue; rocks.push([x, z, r]); skerry(kit, root, x, z, r, i); if (r > 0.11) blossom(kit, root, x, z, 0.03, 0.17, i) }

    // ---------- trains in their colours, steam at Mariefred, and boats ----------
    const express = turns(kit, root, every, 4, ['snall', ['sj3000', 'stockholm'], ['sj', 'west']]), lake = train(kit, root, 'malar', 4, { to: ['Eskilstuna C', 'Stockholm C'] }), coast = train(kit, root, 'malar', 3, { to: ['Norrköping C', 'Stockholm C'] }), cross = train(kit, root, 'malar', 2, { to: ['Sala', 'Norrköping C'] }), steam = steamTrain(kit, root), puff = smoke(kit, steam[0], [0.1, 0.22, 0], 4)
    const cars = ['#c8402f', '#f0ead8', '#3f78b5', '#e2a93a', '#4f8a5a', '#2f3440', '#dfe3e6', '#8f3b34', '#5f7f8f', '#d9d2c0'].map((c) => { const o = kit.car(root, c); o.scale.setScalar(0.42); return o })
    const maja = mariefred(kit, root, 0.5), reek = steaming(kit, maja, 0.5), sails = round(maja, trip, { size: 1.5, speed: 0.3, wait: 14 }), yachts = Array.from({ length: 6 }, (_, i) => yacht(kit, root, 0.42, ['#ffffff', '#24466e', '#f4efe2'][i % 3]))
    const sail = (o: T.Object3D, c: T.CatmullRomCurve3, k: number, lean = 0) => { const u = ((k % 1) + 1) % 1, p = c.getPointAt(u), d = c.getTangentAt(u); o.position.set(p.x, 0.02, p.z); o.rotation.set(lean, Math.atan2(-d.z, d.x), 0, 'YXZ') }
    const gulls = Array.from({ length: 5 }, (_, i) => kit.gull(root, 0, 0, 0, 0.45, i ? '#ffffff' : '#eef0f0')), swallows = Array.from({ length: 6 }, (_, i) => kit.gull(root, 0, 0, 0, 0.26, i % 2 ? '#2f3a5a' : '#3a4568')), clouds = [[-12, 6.6, -9, 1.1], [6, 6.9, -14, 1.2], [15, 6, 1, 0.9]].map(([x, y, z, s]) => kit.cloud(root, x, y, z, s, '#fff6f0'))
    const drive = (o: T.Object3D, l: Line, t: number, v: number) => shuttle([o], l, t, v, [l === lines.r55 ? 1.3 : 0.4, l.way.long - 0.4], 0.48, 0.05), [gx, gz] = land.at(58.7, 17.25), h0 = land.spot('harpsund'); void nearest
    every((t) => {
      shuttle(express, lines.vastra, t + 9, 0.8); shuttle(lake, lines.svealand, t + 4, 0.65); shuttle(coast, lines.nykoping, t + 14, 0.65); shuttle(cross, lines.tgoj, t, 0.55); shuttle(steam, lines.steam, t + 2, 0.22, [0.2, lines.steam.way.long - 0.2], 0.33); puff(t, 0.5)
      ;[lines.e4, lines.e20, lines.r55, lines.r52, lines.r53].forEach((l, i) => { drive(cars[i * 2], l, t + i * 9, 0.55); drive(cars[i * 2 + 1], l, t + i * 9 + l.way.long * 1.8, 0.5) })
      sails(t + 60); reek(t); yachts.forEach((o, i) => sail(o, lane, i / 6 + t * 0.006, 0.1 + 0.04 * Math.sin(t * 0.8 + i)))
      cows.forEach(({ g, y, i }) => { const j = i % 4 === 0 ? Math.max(0, Math.sin(t * 3.2 + i)) * (Math.sin(t * 0.35 + i) > 0.55 ? 1 : 0) : 0; g.position.y = y + 0.08 * j; g.rotation.z = 0.3 * j * Math.cos(t * 3.2 + i) })
      gulls.forEach((b, i) => { const a = t * 0.33 + i * 1.2; b.position.set(gx + Math.cos(a) * (0.9 + i * 0.1), 1.2 + 0.2 * Math.sin(t * 0.6 + i), gz + Math.sin(a) * 0.8); b.rotation.y = -a - Math.PI / 2; b.flap(t * 7 + i) })
      swallows.forEach((b, i) => { const a = t * 0.9 + i * 1.05; b.position.set(h0.x + 2.4 + Math.cos(a) * (0.8 + 0.12 * i), 1.0 + 0.25 * Math.sin(t * 1.3 + i * 2), h0.z + 1.6 + Math.sin(a) * 0.7); b.rotation.y = -a - Math.PI / 2; b.flap(t * 15 + i) }); clouds.forEach((q, i) => { q.position.x += 0.0012 * Math.sin(t * 0.05 + i) })
    })

    const world = { kit, root, sound, sparks, secret, act }
    sights(world); secrets(world)
  },
})
