import * as T from 'three'
import { defineScene } from '@/core/types'
import { carries } from '@/core/voyage'
import { dice } from '@/engine/ease'
import { dress, halt, journey, shuttle, type Coord, type Line } from '../land'
import { home } from '../shared'
import { bus, train } from '../vehicles'
import { BRIDGE, ISLE, ROCK, anemones, farmed, ground, leafy, may } from './ground'
import place from './location'
import { beech, cherry, church, corvette, ferry, islet, lighthouse, liner, oak, pine, townhouse, villa, yacht } from './models'
import { secrets } from './secrets'
import { sights } from './sights'

export default defineScene(place, {
  // From the Baltic: the islands first, then the towns, then the forest.
  view: { yaw: 0, pitch: 46, distance: 40, target: [0, 0, 1.6], portrait: { yaw: 0, pitch: 54, distance: 66, target: [0.3, 0, 0] } },
  // Early in May and early in the morning. The sky has just been washed.
  sky: { day: ['#74bdee', '#ffe6da'] },
  build({ kit, root, sound, sparks, secret, act, every, locate, beyond, waters }) {
    const land = ground()
    kit.island(root, { ...ISLE, top: kit.water('#2f86a8', '#a5dfe0'), soil: '#8a6248', rock: '#77706c' })
    const lines = dress(kit, root, land, { tint: may, step: 0.15, sea: ['#2f86a8', '#a5dfe0'] })
    halt(kit, root, land, lines.kustbana, [56.19, 14.86], 'karlskrona', 'KARLSHAMN'); waters('karlskrona', journey(land, [[lines.kustbana, [56.08, 14.2], [56.192, 15.6]]], [[56.19, 14.86, 'Karlshamn'], [56.192, 15.6, 'Karlskrona']]))
    locate(land.locate); beyond(land)

    // Nothing tall between a find and the camera, which is in the south.
    for (const k of ['karlskrona', 'emigrants', 'brunn', 'runestone', 'rock'] as const) { const s = land.spot(k); for (const n of [0.4, 1.0]) for (const w of [-0.8, 0, 0.8]) land.keep(s.x + w * s.r, s.z + s.r + n, 0.5) }

    // ---------- the towns, in the colours of ice cream; everything else is red ----------
    const towns = ([[56.18, 15.59, 1.7], [56.175, 14.87, 0.9], [56.21, 15.28, 1.7], [56.05, 14.58, 0.8]] as const).map(([a, b, r]) => [...land.at(a, b), r] as const)
    /** No roof in front of a show, and none in its wings. */
    const stage = (['karlskrona', 'emigrants', 'brunn', 'runestone', 'rock'] as const).map((k) => land.spot(k)), inWay = (x: number, z: number) => stage.some((s) => Math.hypot(x - s.x, z - s.z) < s.r + 0.32 || (z > s.z && z < s.z + s.r + (s.r < 0.9 ? 1.7 : 1.1) && Math.abs(x - s.x) < s.r + 0.1)) 
    for (const h of land.homes) {
      if (inWay(h.x, h.z)) continue
      if (h.i % 5 === 4 && land.metres(h.x, h.z) > 60) continue // it is forest, after all
      const room = land.clear(h.x, h.z), y = h.y - 0.02; if (room < 0.28) continue
      if (towns.some(([x, z, r]) => Math.hypot(h.x - x, h.z - z) < r)) townhouse(kit, root, h.x, h.z, h.i, y, h.turn, room < 0.36 ? 0.2 : 0.3)
      else home(kit, root, h.i % 9 === 4 ? 'ochre' : 'falu', h.x, h.z, { y, turn: h.turn, i: h.i, d: room < 0.36 ? 0.2 : 0.32, chimney: h.i % 2 === 0 })
    }
    const room = (lat: number, lon: number, r: number) => { const p = land.clearing(lat, lon, r); return land.reserved(...p, 0) ? p : undefined }
    ;[[56.17, 14.86], [56.05, 14.57], [56.28, 14.53], [56.31, 15.16], [56.37, 15.6], [56.2, 15.85], [56.35, 14.8], [56.46, 15.42], [56.2, 15.1], [56.4, 15.85], [56.45, 15.1]].forEach(([lat, lon], i) => { const p = room(lat, lon, 0.44); if (p) church(kit, root, ...p, land.floor(...p) - 0.01, i) })

    // A few streets of Karlskrona, around the landmark. They step aside when the ropewalk needs the room.
    { const s = land.spot('karlskrona'), g = kit.live(root, s.x, s.y, s.z); g.name = 'streets'; for (const [x, z, i] of [[-0.9, -0.04, 0], [-0.76, 0.4, 1], [-0.4, 0.74, 2], [-0.68, -0.44, 6], [-0.28, -0.8, 3]] as const) townhouse(kit, g, x, z, i, 0.0, [1.4, 1.1, 0.6, 1.5, 0.9][i], 0.24); for (const [x, z, i] of [[0.02, 0.78, 1], [-0.44, 0.24, 1], [0.94, 0.4, 2], [0.55, 0.78, 3], [-0.92, -0.3, 0]] as const) cherry(kit, g, x, z, 0, 0.27, i) }

    // ---------- the edges: a village inside a wall in the east, a light on a rock in the south ----------
    { const s = land.spot('kristianopel'), g = kit.group(root, s.x, land.floor(s.x, s.z), s.z); for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; if (i !== 6 && i !== 18) kit.box(g, ['#b9b2a5', '#a9a296', '#c7c0b2'][i % 3], 0.1, 0.06 + 0.012 * dice(i, 1), 0.05, Math.sin(a) * 0.36, -0.01, Math.cos(a) * 0.36).rotation.y = a } /* small houses are big ones made smaller, or the eaves are too wide */ const small = (k: number) => { const q = kit.group(g); q.scale.setScalar(k); return q }; church(kit, small(0.75), 0, -0.19, 0, 3); for (const [x, z, i] of [[-0.24, -0.02, 0], [0.2, 0.22, 1], [-0.07, 0.23, 2]]) home(kit, small(0.55), i % 2 ? 'ochre' : 'falu', x / 0.55, z / 0.55, { w: 0.24, d: 0.31, h: 0.19, i }); cherry(kit, g, 0.2, -0.16, 0, 0.2, 3) }
    { const s = land.spot('utklippan'), g = kit.group(root, s.x, 0, s.z); for (const [x, z, r] of [[0, 0, 0.2], [-0.24, 0.07, 0.13], [0.22, 0.09, 0.11]]) kit.ball(g, '#a99a94', r, x, 0, z, 0.075, r * 0.75); lighthouse(kit, kit.group(g, 0, 0.06, 0), 0.5); home(kit, g, 'falu', -0.24, 0.07, { y: 0.05, w: 0.1, d: 0.13, h: 0.08 }) }
    { const p = land.at(56.012, 14.845); if (land.height(...p) > 0) lighthouse(kit, kit.group(root, p[0], land.floor(...p), p[1]), 0.42, '#fbf8f0', '#fbf8f0') }

    // ---------- where the boats go ----------
    const lane = (...via: Coord[]) => { const c = new T.CatmullRomCurve3(via.map(([a, b]) => { const p = land.locate(a, b); return new T.Vector3(p.x, 0, p.z) }), false, 'centripetal'), pts = c.getSpacedPoints(60); return { c, pts, near: (x: number, z: number, r: number) => pts.some((p) => Math.hypot(p.x - x, p.z - z) < r) } }
    const skerries = lane([56.1, 15.05], [56.085, 15.2], [56.08, 15.36], [56.06, 15.5]), poland = lane([56.078, 15.635], [56.05, 15.6], [55.98, 15.55], [55.93, 15.5]), patrol = lane([56.0, 15.05], [55.985, 15.3], [55.99, 15.45])
    const SAIL: [number, number, number][] = [[56.03, 14.95, 0.55], [56.03, 15.2, 0.4], [55.95, 15.1, 0.7], [56.09, 14.85, 0.3], [56.1, 15.98, 0.5], [55.93, 15.35, 0.5], [55.97, 14.95, 0.4]]

    // ---------- a thousand islands. These are the ones that fit ----------
    const rock = land.locate(...ROCK), yard = land.spot('karlskrona'), span = land.locate(...BRIDGE), quay = land.spot('emigrants'), wall = land.spot('kristianopel'), klip = land.spot('utklippan'), made: [number, number, number][] = []
    for (let i = 0; i < 1100 && made.length < 100; i++) {
      const lon = 14.62 + 1.4 * dice(i, 1), out = dice(i, 2) ** 1.5, [x, z] = land.at(56.16 - 0.14 * out, lon), r = 0.1 + 0.24 * dice(i, 3) ** 1.8, wet = [0, 1, 2, 3, 4, 5, 6, 7].every((k) => land.height(x + Math.cos(k * 0.785) * (r + 0.06), z + Math.sin(k * 0.785) * (r + 0.06)) < 0)
      if (!wet || !land.inside(x, z) || Math.hypot(x - rock.x, z - rock.z) < 1.75 || Math.hypot(x - yard.x, z - yard.z - 0.6) < 1.9 || Math.hypot(x - klip.x, z - klip.z) < 0.8 || [skerries, poland, patrol].some((l) => l.near(x, z, r + 0.24)) || SAIL.some(([a, b, q]) => { const p = land.at(a, b); return Math.hypot(p[0] - x, p[1] - z) < q + r + 0.12 }) || made.some(([a, b, q]) => Math.hypot(a - x, b - z) < q + r + 0.09)) continue
      made.push([x, z, r])
      // They keep their place in the queue, but not their place in the sea, where a bridge or a ship needs it.
      if ((Math.abs(x - span.x) < 2 && Math.abs(z - span.z - 0.4) < 1.5) || (Math.abs(x - quay.x) < 2.4 && Math.abs(z - quay.z - 1.05) < 0.75) || Math.hypot(x - wall.x, z - wall.z) < 0.75) continue
      const g = kit.group(root, x, -0.01, z); islet(kit, g, 0, 0, r, i)
    }

    // ---------- beech and oak by the sea, spruce in the north, and a cherry tree wherever somebody lives ----------
    for (const h of land.homes) if (h.i % 2 === 0 && !inWay(h.x, h.z)) for (const [a, b] of [[0.3, 0.12], [-0.3, 0.14], [0.05, 0.36]]) { const x = h.x + a, z = h.z + b; if (land.clear(x, z) > 0.12 && land.dry(x, z, 0.08) && land.homes.every((q) => Math.hypot(q.x - x, q.z - z) > 0.26) && !land.reserved(x, z, 0.06)) { cherry(kit, root, x, z, land.floor(x, z) - 0.01, 0.2 + 0.06 * dice(h.i, 4), h.i); land.keep(x, z, 0.1); break } }
    land.plant(1000, (x, z, metres, i) => {
      const s = 0.3 + 0.16 * dice(i, 2)
      if (farmed(x, z, metres)) return dice(i, 1) < 0.07 && ((a, b, y) => oak(kit, root, a, b, y, s, i))
      if (!leafy(x, z, metres)) return dice(i, 7) < 0.3 ? (a, b, y) => pine(kit, root, a, b, y, s * 1.1, i) : dice(i, 7) < 0.4 ? (a, b, y) => beech(kit, root, a, b, y, s, i) : (a, b, y) => kit.spruce(root, a, b, s * 1.5, y, { color: ['#3a6647', '#467350'][i % 2] })
      if (anemones(x, z) && dice(i, 1) < 0.45) return
      return dice(i, 6) < 0.3 ? (a, b, y) => oak(kit, root, a, b, y, s, i) : (a, b, y) => beech(kit, root, a, b, y, s * 1.05, i)
    }, { room: 0.27 })
    // Three wooden villas in the wood by the spa, where the guests lived.
    ;[[56.225, 15.2, '#f0dc9c'], [56.235, 15.33, '#f3ead8']].forEach(([lat, lon, c]) => { const p = room(lat as number, lon as number, 0.36); if (p) villa(kit, kit.group(root, 0, land.floor(...p) - 0.01, 0), p[0], p[1], c as string, 0, 0.36) })

    // ---------- traffic ----------
    const small = <O extends T.Object3D>(o: O, k: number) => { o.scale.setScalar(k); return o }, cars = ['#c8402f', '#f0ead8', '#3f78b5', '#e2a93a', '#4f8a5a', '#2f3440', '#d9dde0', '#b5462f'].map((c) => small(kit.car(root, c), 0.42)), drive = (o: T.Object3D, l: Line, t: number, v: number, from = 0.4, to = 0.4) => shuttle([o], l, t, v, [from, l.way.long - to], 0.48, 0.046)
    const buses = ([['600 Karlskrona', '600 Olofström'], ['561 Olofström', '561 Sölvesborg']] as [string, string][]).map((to) => { const g = kit.live(root); bus(kit, g, 'blekinge', { len: 0.4, h: 0.13, w: 0.12, to }); return g }), coast = train(kit, root, 'oresund', 3).map((g) => carries(g, 'karlskrona')), north = train(kit, root, 'krosa', 2, { to: ['Emmaboda', 'Karlskrona'] })
    const isles = ferry(kit, root, 0.5), big = liner(kit, root, 1.15), grey = corvette(kit, root, 0.62), yachts = SAIL.map((_, i) => yacht(kit, root, 0.27, ['#ffffff', '#ffffff', '#e8523a', '#fff4dc'][i % 4])), gulls = Array.from({ length: 7 }, () => kit.gull(root, 0, 0, 0, 0.48)), clouds = [[-10, 6.6, -12, 1.1], [7, 7, -16, 1.2], [16, 6.4, -4, 0.8]].map(([x, y, z, s]) => kit.cloud(root, x, y, z, s, '#fff6f0'))
    const ply = (o: T.Object3D, l: { c: T.CatmullRomCurve3 }, t: number, speed: number, wait = 1.08) => { const k = (t * speed) % 2, back = k > 1, f = Math.min(1, (back ? 2 - k : k) * wait), p = l.c.getPointAt(f), d = l.c.getTangentAt(f), turn = Math.atan2(-d.z, d.x); o.position.set(p.x, 0.006 * Math.sin(t * 2), p.z); o.rotation.y = turn + (k > 1 - 0.06 && k < 1 ? Math.PI * ((k - 0.94) / 0.06) : back ? Math.PI : 0) * (k > 1.94 ? (2 - k) / 0.06 : 1) }
    // The two lines meet in Karlskrona, so the one from the north stops a little before the other.
    every((t) => {
      shuttle(coast, lines.kustbana, t + 5, 0.65, [0.8, lines.kustbana.way.long - 1.2]); shuttle(north, lines.emmaboda, t + 9, 0.6, [1.2, lines.emmaboda.way.long - 0.8])
      ;[lines.e22, lines.r15].forEach((l, i) => drive(buses[i], l, t + [40, 6][i], [0.4, 0.36][i], 1.6, 0.6))
      ;[lines.e22, lines.r27, lines.r29, lines.r28].forEach((l, i) => [0, 1].forEach((k) => drive(cars[i * 2 + k], l, t + (k ? i * 7 + l.way.long : i * 9), k ? 0.45 : 0.5, 1 + 0.4 * k, 0.5 + 0.4 * k)))
      ply(isles, skerries, t + 8, 0.05); ply(big, poland, t + 14, 0.03); ply(grey, patrol, t, 0.045)
      yachts.forEach((b, i) => { const [lat, lon, r] = SAIL[i], c = land.locate(lat, lon), a = t * 0.08 + i * 2; b.position.set(c.x + Math.cos(a) * r, 0.005 * Math.sin(t * 2 + i), c.z + Math.sin(a) * r * 0.8); b.rotation.set(0.1, -a - Math.PI / 2, 0, 'YXZ') })
      gulls.forEach((b, i) => { const c = land.locate([56.01, 56.06, 56.24][i % 3], [14.95, 15.2, 15.95][i % 3]), a = t * 0.33 + i * 1.3; b.position.set(c.x + Math.cos(a) * 0.9, 1.1 + 0.2 * Math.sin(t * 0.6 + i), c.z + Math.sin(a) * 0.8); b.rotation.y = -a - Math.PI / 2; b.flap(t * 7 + i) })
      clouds.forEach((q, i) => { q.position.x += 0.0012 * Math.sin(t * 0.05 + i) })
    })

    const world = { kit, root, sound, sparks, secret, act }
    sights(world); secrets(world)
  },
})
