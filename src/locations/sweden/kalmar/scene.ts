import * as T from 'three'
import { defineScene } from '@/core/types'
import { carries } from '@/core/voyage'
import { dice, lerp } from '@/engine/ease'
import { clock } from '@/engine/kit'
import { fairway, round } from '@/engine/lane'
import { liner } from '../gotland/models'
import { dress, journey, shuttle, type Line } from '../land'
import { home } from '../shared'
import { train, turns } from '../vehicles'
import { FACE, ISLE, YAW, alvar, farmed, ground, october, oland } from './ground'
import place from './location'
import { church, lighthouse, mill, oak, pine, pumpkin, ruin, tourboat, wall } from './models'
import seaways from './seaways.json'
import { secrets } from './secrets'
import { sights } from './sights'

export default defineScene(place, {
  // From the Baltic, over Öland and the sound, with the forest behind. The county is long and thin, and lies across the picture like this.
  view: { yaw: YAW, pitch: 46, distance: 43, target: [0.4, 0, 2.0], portrait: { yaw: YAW, pitch: 52, distance: 60, target: [0.3, 0, 0] } },
  // The first week of October, late in the afternoon: a low sun and a sky like the inside of a shell.
  sky: { day: ['#7c9fc9', '#ffd3a1'] },
  build({ kit, root, sound, sparks, secret, act, every, locate, beyond, waters }) {
    const land = ground(), front: [number, number] = [Math.sin(FACE), Math.cos(FACE)]
    kit.island(root, { ...ISLE, top: kit.water('#2f6d93', '#94c6cc'), soil: '#8a6248', rock: '#77706c' })
    const lines = dress(kit, root, land, { tint: october, step: 0.2, sea: ['#2f6d93', '#94c6cc'] })
    locate(land.locate); beyond(land); waters('kust', journey(land, [[lines.kustkust, [56.85, 14.8], [56.675, 16.35]]], [[56.675, 16.35, 'Kalmar']]))
    const crossing = fairway(seaways.oskarshamn, { height: land.height, size: 2.2 }), wake = crossing.legs[0].getSpacedPoints(90); waters('oskarshamn', { lane: crossing, size: 2.2, far: 1.4 })

    // Nothing tall between a find and the camera, which is in the south-east.
    for (const k of ['kalmar', 'mills', 'fort', 'birds', 'stone', 'thermo', 'carver', 'wels'] as const) { const s = land.spot(k); for (const n of [0.55, 1.3]) for (const w of [-0.7, 0, 0.7]) land.keep(s.x + front[0] * (s.r + n) + front[1] * w, s.z + front[1] * (s.r + n) - front[0] * w, 0.5) }
    { const s = land.spot('mills'); land.keep(s.x + front[1] * 1.35, s.z - front[0] * 1.35, 0.4) }

    // ---------- what stands alone ----------
    /** A free spot nearby, or nothing: Öland is narrow. */
    const room = (lat: number, lon: number, r: number) => { const p = land.clearing(lat, lon, r); return land.reserved(...p, 0) ? p : undefined }
    { const s = land.spot('borgholm'); const g = kit.group(root, s.x - 0.12, land.floor(s.x - 0.12, s.z - 0.08) - 0.01, s.z - 0.08); g.rotation.y = 0.3; ruin(kit, g, 0.27) }
    { const s = land.spot('erik'), g = kit.group(root, s.x, land.floor(s.x, s.z), s.z); g.rotation.y = FACE; lighthouse(kit, g, 0.72) }
    const churches: [number, number][] = []
    for (const [lat, lon] of [[56.55, 16.41], [56.99, 16.82], [57.27, 17.02], [56.83, 16.62], [56.45, 16.05], [56.9, 16.25], [57.05, 16.3], [57.67, 15.92], [57.45, 15.75], [57.86, 16.42], [57.63, 16.35], [56.75, 15.98], [57.3, 15.68]]) { const p = room(lat, lon, 0.32); if (p) { church(kit, root, ...p, land.floor(...p) - 0.01, 0.9); churches.push(p) } }
    // The mills of the museums stand still. Turning them all would take two thousand farmers.
    let m = 0; for (const [lat, lon, n] of [[56.93, 16.78, 3], [56.58, 16.44, 3], [56.68, 16.66, 1], [56.47, 16.53, 2], [57.1, 16.93, 3], [57.22, 17.0, 2], [56.4, 16.48, 1]] as const) for (let i = 0; i < n; i++) { const p = room(lat + i * 0.022, lon + i * 0.009, 0.2); if (!p) continue; const [x, z] = p, o = mill(kit, root, { size: 0.5, i: m++, live: false }).g; o.position.set(x, land.floor(x, z) - 0.01, z); o.rotation.y = FACE - 0.5 + 0.25 * (n % 3) }

    // ---------- houses: red in the forest, town colours by the harbours, limestone and white on the island ----------
    const towns = ([[56.7, 16.35, 1.5], [57.29, 16.46, 1.1], [57.75, 16.62, 1.1], [56.88, 16.67, 0.8], [57.67, 15.84, 0.6]] as const).map(([a, b, r]) => [...land.at(a, b), r] as const)
    const turning = lines.r136.way.pts.at(-1)!
    for (const h of land.homes) {
      if (h.i % 5 === 4 && land.metres(h.x, h.z) > 60) continue // it is forest, after all
      if (land.clear(h.x, h.z) < 0.3 || Math.hypot(h.x - turning.x, h.z - turning.z) < 0.75 || churches.some(([x, z]) => Math.hypot(h.x - x, h.z - z) < 0.5)) continue
      const y = h.y - 0.02, d = land.clear(h.x, h.z) < 0.36 ? 0.2 : 0.32, town = towns.some(([x, z, r]) => Math.hypot(h.x - x, h.z - z) < r)
      if (town) home(kit, root, 'town', h.x, h.z, { y, turn: h.turn, i: h.i, w: 0.26, d, h: 0.26, floors: 2, wall: ['#ecd9a8', '#d89b6a', '#f3ead6', '#b8c0a4', '#e3bd84', '#c77f62'][h.i % 6] })
      else if (oland(h.x, h.z)) home(kit, root, h.i % 3 ? 'gotland' : 'falu', h.x, h.z, { y, turn: h.turn, i: h.i, w: 0.2, d: d * 0.85, h: 0.16, ...(h.i % 3 === 1 ? { wall: '#d8cfb8' } : {}) })
      else home(kit, root, h.i % 7 === 3 ? 'ochre' : 'falu', h.x, h.z, { y, turn: h.turn, i: h.i, d, chimney: h.i % 2 === 0 })
      // It is the harvest festival: every gate on Öland has a heap of these.
      if (oland(h.x, h.z)) for (let i = 0; i < 3; i++) { const x = h.x + front[0] * 0.27 + (i - 1) * 0.085 * front[1], z = h.z + front[1] * 0.27 - (i - 1) * 0.085 * front[0]; if (land.clear(x, z) > 0.06) pumpkin(kit, root, x, land.floor(x, z), z, 0.045 + 0.012 * dice(i, h.i), i + h.i) }
    }

    // The station: the first level spot beside the track that no road wants.
    for (let k = 0; k < 40; k++) { const q = lines.stanga.way.at(0.3 + (k >> 1) * 0.1), side = k % 2 ? 0.27 : -0.27, x = q.x - q.dz * side, z = q.z + q.dx * side; if (land.clear(x, z) > 0.17 && land.level(x, z, 0.2, 0.08) && land.homes.every((h) => Math.hypot(h.x - x, h.z - z) > 0.56)) { home(kit, root, 'ochre', x, z, { y: land.floor(x, z) - 0.01, turn: Math.atan2(-q.dz, q.dx) + Math.PI / 2, w: 0.18, d: 0.32, h: 0.2, i: 1 }); land.keep(x, z, 0.2); break } }

    // ---------- stone walls: straight across the island, and the long one that Charles X Gustav built to keep his deer in ----------
    const dry = (x: number, z: number, r = 0.05) => land.inside(x, z) && land.own(x, z) && land.dry(x, z, 0.08) && land.clear(x, z) > r && !land.reserved(x, z, 0.03) && land.homes.every((h) => Math.hypot(h.x - x, h.z - z) > 0.3)
    const across = (lat: number, from: number, to: number, slope = 0.012) => { let run: [number, number][] = []; const end = () => { if (run.length > 3) { wall(kit, root, run, land.floor, 0.04); run.forEach(([x, z]) => land.keep(x, z, 0.02)) } run = [] }; for (let lon = from; lon < to; lon += 0.006) { const [x, z] = land.at(lat + (lon - from) * slope * 10, lon); if (dry(x, z)) run.push([x, z]); else end() } end() }
    for (const [lat, a, b] of [[56.262, 16.36, 16.5], [56.4, 16.38, 16.6], [56.47, 16.38, 16.62], [56.55, 16.4, 16.66], [56.61, 16.42, 16.72], [56.83, 16.55, 16.8], [56.93, 16.65, 16.88], [57.07, 16.78, 17.0], [57.15, 16.85, 17.08]]) across(lat, a, b)

    const isle = land.spot('stone'), quay = land.locate(57.262, 16.53), path = new T.CatmullRomCurve3([new T.Vector3(quay.x, 0, quay.z), new T.Vector3(lerp(quay.x, isle.x, 0.4), 0, quay.z - 0.75), new T.Vector3(isle.x - 0.4, 0, isle.z - 1.35)]), lane = path.getPoints(24)

    // ---------- the coast of a thousand rocks ----------
    for (let i = 0; i < 230; i++) { const lat = 57.0 + 0.98 * dice(i, 1), lon = 16.48 + (lat > 57.5 ? 0.38 : 0.12) * dice(i, 2) + (lat - 57) * 0.12, [x, z] = land.at(lat, lon); if (land.height(x, z) > 0 || !land.inside(x, z) || Math.hypot(x - land.spot('stone').x, z - land.spot('stone').z) < 1.7 || oland(x, z) || lane.some((p) => Math.hypot(p.x - x, p.z - z) < 0.36) || wake.some((p) => Math.hypot(p.x - x, p.z - z) < 0.62) || Math.abs(Math.hypot(x - 3.38, z - 1.35) - 0.4) < 0.28 /* a yacht goes round here */) continue; const r = 0.05 + 0.11 * dice(i, 3) ** 2; kit.ball(root, ['#a9958a', '#9c8f86', '#b8a294'][i % 3], r, x, -0.005, z, 0.035 + r * 0.2, r * (0.6 + 0.4 * dice(i, 4))); if (r > 0.11) (i % 2 ? pine : oak)(kit, root, x, z, 0.03, 0.17, i) }

    // ---------- pine and spruce, copper oaks where people live, juniper on the plain ----------
    land.plant(1150, (x, z, metres, i) => {
      const s = 0.3 + 0.16 * dice(i, 2)
      if (alvar(x, z)) return dice(i, 1) < 0.05 && ((a, b, y) => { kit.cone(root, '#4f6a42', 0.045, 0.16 + 0.05 * dice(i, 3), a, y, b, 6) })
      if (farmed(x, z, metres)) return dice(i, 1) < (oland(x, z) ? 0.05 : 0.07) && ((a, b, y) => oak(kit, root, a, b, y, s * 0.95, i))
      const warm = 0.24 + 0.3 * Math.max(0, Math.sin(x * 0.9 + 1.4 * Math.sin(z * 0.6))) + (metres < 70 ? 0.18 : 0)
      return dice(i, 6) < warm ? (a, b, y) => oak(kit, root, a, b, y, s, i) : dice(i, 7) < 0.55 ? (a, b, y) => pine(kit, root, a, b, y, s * 1.05, i) : (a, b, y) => kit.spruce(root, a, b, s * 1.5, y, { color: ['#35583f', '#3f6646'][i % 2] })
    }, { room: 0.27 })

    // ---------- traffic ----------
    const small = <O extends T.Object3D>(o: O, k: number) => { o.scale.setScalar(k); return o }, cars = ['#c8402f', '#f0ead8', '#3f78b5', '#e2a93a', '#4f8a5a', '#2f3440', '#d9dde0', '#b5462f'].map((c) => small(kit.car(root, c), 0.42)), drive = (o: T.Object3D, l: Line, t: number, v: number) => shuttle([o], l, t, v, undefined, 0.48, 0.03)
    const coast = train(kit, root, 'krosa', 2, { to: ['Linköping', 'Kalmar'] }), west = turns(kit, root, every, 3, ['oresund', ['ic', 'kust']]), north = train(kit, root, 'krosa', 2, { to: ['Linköping', 'Västervik'] })
    // The narrow track to Västervik still has its red railbuses.
    const railbus = kit.live(root); kit.box(railbus, '#b5382c', 0.36, 0.1, 0.12, 0, 0.03, 0); kit.box(railbus, '#f0e3c0', 0.365, 0.05, 0.124, 0, 0.09, 0); kit.box(railbus, '#33405a', 0.37, 0.03, 0.128, 0, 0.1, 0); kit.box(railbus, '#8d8f94', 0.35, 0.02, 0.11, 0, 0.14, 0)
    const gotland = carries(liner(kit, root, 0.56), 'oskarshamn'), over = round(gotland, crossing, { size: 2.2, speed: 0.4, wait: 16 }), ferry = tourboat(kit, root, '#f7f6f0', '#2f5f8a', 0.5), yachts = Array.from({ length: 7 }, (_, i) => { const b = kit.boat(root, 0, 0, { len: 0.27, color: '#f7f5ee', cabin: '' }); kit.rod(b, '#8a6a4c', [0.02, 0, 0], [0.02, 0.38, 0], 0.007); kit.cut(b, i % 3 ? '#ffffff' : '#e8792b', [[0, 0.06], [-0.12, 0.06], [0, 0.36]], 0.008); kit.cut(b, '#ffffff', [[0.03, 0.06], [0.12, 0.05], [0.03, 0.3]], 0.008); return b })
    const cranes = Array.from({ length: 13 }, () => kit.gull(root, 0, 0, 0, 0.55, '#a9aeb3')), gulls = Array.from({ length: 5 }, () => kit.gull(root, 0, 0, 0, 0.48)), clouds = [[-9, 6.8, -12, 1.2], [4, 7, -17, 1.1], [-14, 6.4, 3, 0.9]].map(([x, y, z, s]) => kit.cloud(root, x, y, z, s, '#fff3e6'))
    // Only after dark, and nobody will confirm it.
    const witches = [0, 1, 2].map((i) => { const w = kit.live(root); kit.rod(w, '#8a6a4c', [-0.16, 0, 0], [0.17, 0.02, 0], 0.01); kit.cone(w, '#c9a26e', 0.045, 0.12, -0.15, 0, 0, 7).rotation.z = Math.PI / 2; kit.cone(w, ['#7a3f6f', '#3f5f8a', '#8a3f35'][i], 0.06, 0.15, 0, 0.01, 0, 9); kit.ball(w, '#f0c09a', 0.034, 0.012, 0.18, 0); kit.ball(w, ['#c9503f', '#e9c04a', '#5f9a6a'][i], 0.037, 0, 0.187, 0); kit.halo(w, '#ffd9a0', 0.5, 0, 0.1, 0, { strength: 0.5 }); w.visible = false; return w })
    every((t) => {
      shuttle(coast, lines.stanga, t + 6, 0.6, [0.5, lines.stanga.way.long - 0.8]); shuttle(west, lines.kustkust, t + 2, 0.65, [1.3, lines.kustkust.way.long - 1.3]); shuttle(north, lines.tjust, t + 9, 0.55, [0.8, lines.tjust.way.long - 0.8]); shuttle([railbus], lines.narrow, t + 4, 0.4, [0.5, lines.narrow.way.long - 0.5])
      drive(cars[0], lines.e22, t, 0.55); drive(cars[1], lines.e22, t + lines.e22.way.long, 0.5); drive(cars[2], lines.r136, t + 5, 0.45); drive(cars[3], lines.r136, t + lines.r136.way.long, 0.4); drive(cars[4], lines.r47, t + 3, 0.45); drive(cars[5], lines.r47, t + lines.r47.way.long + 9, 0.4); drive(cars[6], lines.bridge, t, 0.32); drive(cars[7], lines.bridge, t + 5, 0.3)
      { const k = (t * 0.045) % 2, back = k > 1, f = Math.min(1, (back ? 2 - k : k) * 1.08), p = path.getPointAt(f), d = path.getTangentAt(Math.min(0.999, f)); ferry.position.set(p.x, 0.008 * Math.sin(t * 2), p.z); ferry.rotation.y = Math.atan2(-d.z, d.x) }
      over(t + 60); yachts.forEach((b, i) => { const [lat, lon, r] = [[56.42, 16.26, 0.35], [56.86, 16.48, 0.3], [57.05, 16.62, 0.4], [57.5, 16.88, 0.6], [57.7, 17.0, 0.7], [56.75, 16.95, 0.6], [57.1, 17.25, 0.6]][i], c = land.locate(lat, lon), a = t * 0.08 + i * 2; b.position.set(c.x + Math.cos(a) * r, 0.005 * Math.sin(t * 2 + i), c.z + Math.sin(a) * r); b.rotation.set(0.1, -a - Math.PI / 2, 0, 'YXZ') })
      // The cranes leave in a V, all day long.
      { const a = land.locate(57.9, 16.7), b = land.locate(56.0, 16.55), k = (t * 0.022 + 0.42) % 1; cranes.forEach((o, i) => { const n = Math.ceil(i / 2), s = i % 2 ? 1 : -1; o.visible = k > 0.02 && k < 0.98; o.position.set(lerp(a.x, b.x, k) + s * n * 0.24, 2.7 + 0.05 * Math.sin(t + i), lerp(a.z, b.z, k) - n * 0.27); o.rotation.y = -Math.PI / 2; o.flap(t * 5 + n) }) }
      gulls.forEach((b, i) => { const c = land.locate(i % 2 ? 57.3 : 56.7, i % 2 ? 16.62 : 16.42), a = t * 0.33 + i * 1.3; b.position.set(c.x + Math.cos(a) * 0.8, 1.2 + 0.2 * Math.sin(t * 0.6 + i), c.z + Math.sin(a) * 0.7); b.rotation.y = -a - Math.PI / 2; b.flap(t * 7 + i) })
      clouds.forEach((q, i) => { q.position.x += 0.0012 * Math.sin(t * 0.05 + i) })
      const dark = clock.night.value > 0.6; witches.forEach((w, i) => { w.visible = dark; if (!dark) return; const a = t * 0.5 + i * 2.1; w.position.set(isle.x + Math.cos(a) * 1.05, 1.0 + 0.14 * i + 0.1 * Math.sin(t * 1.3 + i), isle.z + Math.sin(a) * 1.05); w.rotation.set(0.15 * Math.sin(t * 2 + i), -a - Math.PI / 2, 0.08) })
    })

    const world = { kit, root, sound, sparks, secret, act }
    sights(world); secrets(world)
  },
})
