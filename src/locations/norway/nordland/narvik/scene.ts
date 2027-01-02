import * as T from 'three'
import { defineScene } from '@/core/types'
import { TAU, boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { carries } from '@/core/voyage'
import type { P2, P3 } from '@/engine/kit'
import { curved, onRails } from '@/engine/lane'
import * as vehicles from '@/locations/norway/vehicles'
import { train as swedish } from '@/locations/sweden/vehicles'
import { G, R, height, inland, lake, mountains, north, oldRoad, piste, rail, shoreRoad, south, street, traffic } from './land'
import place from './location'
import { PEAK, SHOULDER, bridge, engine, junkers, oreShip, ribbon, ride, sleeper, stetind, wagon, wolf } from './parts'
import { airliner, cableCar } from '@/locations/norway/air'

type Cue = [number, () => void]

export default defineScene(place, {
  // Seen from the north-west, as an ore ship sees it: the town in front of its mountain, the bridge to the left and Stetind to the right.
  view: { yaw: -113, pitch: 36, distance: 40, target: [-0.4, 0, 0.6], portrait: { yaw: -113, pitch: 46, distance: 56, target: [0.4, 0, 0.6] } },
  outside: {},
  sky: { day: ['#5b9fce', '#e6eef0'], night: ['#0a1230', '#33486e'] },
  build({ kit, root, sound, sparks, secret, act, every, night, waters }) {
    kit.island(root, { r: R, top: kit.water('#1f6488', '#74bfd0'), soil: '#54707f', rock: '#666c76' })
    kit.land.reach = 19.5 // lets the camera get to Polar Park and Hellmobotn, right out at the edge
    mountains(kit, root)

    // ---------- helpers ----------
    const show = (o: T.Object3D, k: number, size = 1) => { o.visible = k > 0.01; o.scale.setScalar(Math.max(0.01, k * size)) }
    const way = (pts: P3[]) => new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p)))
    /** Somebody who faces +z, on their way along a line. */
    const walk = (o: T.Object3D, c: T.CatmullRomCurve3, k: number) => { const v = c.getPointAt(k), d = c.getTangentAt(k); o.position.copy(v); o.rotation.y = Math.atan2(d.x, d.z) }
    /** A figure in one piece, for crowds. */
    const doll = (p: T.Object3D, x: number, y: number, z: number, coat: string, size = 0.6, turn = 0) => {
      const g = kit.live(p, x, y, z)
      g.scale.setScalar(size); g.rotation.y = turn
      kit.lathe(g, coat, [[0, 0], [0.11, 0], [0.1, 0.16], [0.07, 0.31], [0, 0.34]], 0, 0, 0, 9); kit.ball(g, '#f0c09a', 0.082, 0, 0.41, 0.01); kit.ball(g, '#5a4032', 0.086, 0, 0.44, -0.018, 0.066)
      return g
    }
    const COATS = ['#d8573c', '#3f6f9c', '#e0a92e', '#5c8a5a', '#8a5a8f', '#c97b3b']

    // ---------- roads, and the railway from the quay to Sweden ----------
    for (const c of [oldRoad, north, street, shoreRoad, south]) ribbon(kit, root, '#666b74', c, 0.21)
    const west = way([[0.75, 0.24, -2.25], [-0.6, 0.24, -2.35], [-1.8, 0.24, -1.75], [-2.35, 0.24, -0.7], [-2.5, 0.24, 0.5]])
    ribbon(kit, root, '#666b74', west, 0.19)
    ribbon(kit, root, '#666b74', way([[-2.35, 0.24, -0.7], [-1.6, 0.24, -0.55], [-0.35, 0.24, -0.75], [0.15, 0.25, -0.75]]), 0.16)
    ribbon(kit, root, '#8a8078', rail, 0.24, 0.012)
    waters('night', { lane: onRails([[curved(rail, 0.03), [14.4, -0.3], [-2.15, 1.2]]], [[-0.1, 0.35, 'Narvik']]), size: 1.4, far: 1.4, across: true })
    for (const s of [-0.055, 0.055]) ribbon(kit, root, '#4a4448', rail, 0.022, 0.03, s)
    const loop = way(rail.getSpacedPoints(60).slice(16, 31).map((p, i, all) => { const n = all[Math.min(i + 1, all.length - 1)].clone().sub(all[Math.max(0, i - 1)]).setY(0).normalize(), k = 0.2 * Math.min(1, i / 2, (all.length - 1 - i) / 2); return [p.x - n.z * k, p.y, p.z + n.x * k] as P3 }))
    ribbon(kit, root, '#8a8078', loop, 0.2, 0.008); for (const s of [-0.05, 0.05]) ribbon(kit, root, '#4a4448', loop, 0.02, 0.027, s)
    const posts = rail.getSpacedPoints(34)
    kit.tube(root, '#3f434d', posts.map((p) => [p.x, p.y + 0.4, p.z] as P3), 0.008)
    posts.forEach((p, i) => { if (i % 2 || i > 33) return; const n = rail.getTangentAt(i / 34), l = Math.hypot(n.x, n.z), x = p.x + (n.z / l) * 0.15, z = p.z - (n.x / l) * 0.15; kit.rod(root, '#6b7079', [x, p.y - 0.05, z], [x, p.y + 0.44, z], 0.012); kit.rod(root, '#6b7079', [x, p.y + 0.42, z], [p.x, p.y + 0.42, p.z], 0.009) })
    // Into the mountain, and out again in Sweden.
    { const g = kit.group(root); ride(g, rail, 0.985); kit.box(g, '#b5b0a6', 0.5, 0.72, 0.62, 0.22, -0.08, 0); kit.box(g, '#1b1d22', 0.52, 0.5, 0.36, 0.2, 0, 0); kit.box(g, '#d8d3c8', 0.54, 0.08, 0.7, 0.22, 0.62, 0) }
    // The bridge over the harbour, for the road to the south.
    for (const s of [-0.12, 0.12]) kit.rod(root, '#c9ced3', [1.36 + s, 0.42, 4.95], [1.5 + s, 0.42, 3.15], 0.014)
    for (const z of [3.7, 4.25]) kit.box(root, '#a8adb1', 0.2, 0.42, 0.1, 1.45, -0.06, z)
    // The old bridge at the narrows.
    for (const [x, z] of [[7.17, -2.42], [7.62, -3.08]]) for (const s of [-1, 1]) kit.box(root, '#c3c8cb', 0.05, 1, 0.05, x + s * 0.11, -0.06, z + s * 0.075)
    for (const s of [-1, 1]) kit.tube(root, '#a8adb1', [[6.95, 0.42, -2.1], [7.17, 0.92, -2.42], [7.4, 0.6, -2.75], [7.62, 0.92, -3.08], [7.86, 0.42, -3.42]].map(([x, y, z]) => [x + s * 0.11, y, z + s * 0.075] as P3), 0.009)

    // The bridge over the mouth of Skjomen, on the road to the south.
    for (const x of [-4.55, -5.7]) for (const s of [-1, 1]) kit.box(root, '#c3c8cb', 0.05, 1.05, 0.05, x, -0.06, 6.2 + (x < -5 ? 0.12 : -0.08) + s * 0.14)
    for (const s of [-0.14, 0.14]) kit.tube(root, '#a8adb1', [[-4.15, 0.36, 5.98], [-4.55, 0.98, 6.12], [-5.12, 0.62, 6.25], [-5.7, 0.98, 6.32], [-6.15, 0.36, 6.4]].map(([x, y, z]) => [x, y, z + s] as P3), 0.009)

    // ---------- where people live ----------
    const reserved: [number, number, number][] = [[-2, 1.4, 0.75], [0.3, 2.2, 0.62], [-0.35, 1.75, 0.45], [-2.72, -1.35, 0.6], [1.5, -0.4, 0.4], [1.75, 0.75, 0.6], [0.72, 0.62, 0.42], [-0.75, -1.6, 0.52], [0.1, -0.05, 0.3], [-1.2, 0.35, 0.5], [0.72, 1.62, 0.44], [0.62, 0.98, 0.42], [0.74, 0.42, 0.42], [1.62, 1.6, 0.4], [1.5, 1.18, 0.4]]
    const free = (x: number, z: number, m = 0) => reserved.every(([a, b, r]) => Math.hypot(x - a, z - b) > r + m) && west.getSpacedPoints(24).every((p) => Math.hypot(p.x - x, p.z - z) > 0.3 + m)
    const paints = ['#e9d28a', '#f1ece0', '#b8443a', '#8fb0b8', '#d99a5b', '#f1ece0', '#7f9d7a', '#e8c0a0'], homes: P2[] = [], railway = rail.getSpacedPoints(80)
    for (let i = -9; i < 8; i++) for (let j = -8; j < 9; j++) {
      const x = -0.6 + i * 0.49 + j * 0.09 + (dice(i, j) - 0.5) * 0.06, z = -0.2 + j * 0.52 - i * 0.1
      if (x > 1.9 || z > 2 || inland(x, z) < 0.36 || traffic(x, z) < 0.36 || railway.some((p) => Math.hypot(p.x - x, p.z - z) < 0.42) || height(x, z) > G + 0.05 || !free(x, z, 0.08) || Math.hypot(x + 0.75, z + 1.6) < 0.74) continue
      homes.push([x, z])
      kit.house(root, paints[Math.floor(dice(i + 3, j + 5) * paints.length)], x, z, { w: 0.32, d: 0.36, h: 0.27 + 0.08 * (dice(j, i) > 0.6 ? 1 : 0), y: G, turn: dice(i, j) > 0.5 ? 0.2 : 0.2 + Math.PI / 2, roof: ['#4a4f58', '#7a4a40', '#5a5552'][Math.floor(dice(j, i) * 3)], chimney: dice(i, j) > 0.5 })
    }
    // The centre: plain blocks from the rebuilding, a dark hotel tower (not in front of the finish of the piste), the town hall and the stone church on its hill.
    for (const [c, w, h, d, x, z, turn] of [['#d9cdb8', 0.5, 0.55, 0.34, 0.72, 1.62, 0.3], ['#c9d3d6', 0.42, 0.62, 0.34, 1.62, 1.6, 0.2], ['#e3c9a4', 0.4, 0.48, 0.34, 0.74, 0.42, 0.2], ['#b9b3aa', 0.34, 0.5, 0.42, 1.5, 1.18, 0.1]] as [string, number, number, number, number, number, number][]) kit.block(root, c, w, h, d, x, z, { y: G, turn, roof: '#6a6d74' })
    kit.block(root, '#3c4654', 0.34, 1.5, 0.34, 0.62, 0.98, { y: G, floors: 8, bays: 3, trim: '#59687a', roof: '#2f3742', lit: 0.75, turn: 0.2 })
    { const g = carries(kit.group(root, 0.6, G, -0.37), 'night'); g.rotation.y = 1.05; kit.block(g, '#e6dcc6', 0.62, 0.34, 0.24, 0, 0, { y: 0, roof: '#8a4a3c' }) } // the station
    {
      const ch = kit.group(root, -0.75, G, -1.6); ch.rotation.y = -0.4
      kit.disk(ch, '#8fae6a', 0.52, 0.08, 0, -0.01, 0, 0.42)
      kit.house(ch, '#a9a49b', 0, 0.05, { w: 0.34, d: 0.55, h: 0.32, y: 0.06, roof: '#4d5a55', pitch: 0.75, chimney: false, trim: '#cfcabf' })
      kit.box(ch, '#a9a49b', 0.2, 0.62, 0.2, 0, 0.06, 0.36); kit.cone(ch, '#4d5a55', 0.16, 0.34, 0, 0.68, 0.36, 4).rotation.y = Math.PI / 4; kit.rod(ch, '#e2b04a', [0, 1, 0.36], [0, 1.12, 0.36], 0.01)
    }
    const hamlet = (list: [number, number, string, number][]) => { for (const [x, z, c, turn] of list) { const y = height(x, z); kit.house(root, c, x, z, { w: 0.32, d: 0.4, h: 0.28, y: y - 0.03, turn, roof: '#4f4b4e' }); homes.push([x, z]) } }
    hamlet([[0.95, -10.55, '#b8443a', 0.3], [2.2, -10.35, '#f1ece0', 1.2], [2.85, -10.7, '#e9d28a', 0.4], [1.6, -10.25, '#8fb0b8', -0.3], [3.5, -9.5, '#f1ece0', 0.6]]) // Bjerkvik
    hamlet([[3.8, -5.75, '#b8443a', 0.2], [-2.6, 4.75, '#e9d28a', 0.2], [-1.9, 4.95, '#f1ece0', -0.1], [-1.1, 4.95, '#b8443a', 0.3], [-3.3, 4.85, '#8fb0b8', 0.5], [0.4, 5.2, '#f1ece0', 0.2], [6.95, 5.75, '#b8443a', 0.9]]) // Øyjord, Ankenes, Beisfjord
    hamlet([[-8.4, 6.5, '#f1ece0', 0.2], [-8.95, 6.75, '#b8443a', 0.7], [-13.9, -5.3, '#b8443a', 0.2], [-14.5, -5.7, '#f1ece0', 0.9], [-10.2, -5.5, '#e9d28a', 0.4], [-7.05, -7.7, '#b8443a', 0.3], [-7.75, -7.75, '#f1ece0', -0.2], [-8.5, -7.55, '#e9d28a', 0.4], [-9.3, -5.6, '#b8443a', 0.5], [-5.3, -5.7, '#f1ece0', 0.3], [-3.85, -5.85, '#e9d28a', 0.5]]) // Ballangen, Evenes, Bogen
    for (const [x, z] of [[-0.2, -2.15], [-1.4, -1.9], [-2.4, -0.3], [-2.45, 0.65], [0.85, -0.2], [1.24, 1.42], [1.52, 2.1], [1.7, 2.5], [0.9, -2.15], [2.35, -9], [2.4, -7], [-1.6, 4.45]]) kit.lamp(root, x, z, G, 0.42)
    for (const [x, z] of homes.filter((_, i) => i % 2 === 0)) kit.halo(root, '#ffb85c', 0.75, x, height(x, z) + 0.28, z, { strength: 0.4 })
    // Hay fields, and the airport at Evenes: one runway for the whole district.
    for (const [x, z, turn, c, w] of [[-13.6, -7.4, 0.2, '#b9c766', 1.1], [-12.2, -7.7, 0.2, '#9fbe5c', 1.2], [-10.9, -7.4, 0.3, '#c9c670', 0.9]] as [number, number, number, string, number][]) { const f = kit.box(root, c, w, 0.03, 0.75, x, G, z); f.rotation.y = turn; for (let i = 0; i < 4; i++) kit.ball(root, '#f4f3ea', 0.075, x - 0.35 + i * 0.22, G + 0.09, z + 0.12 * (i % 2)) }
    kit.box(root, '#5f646d', 3.6, 0.03, 0.34, -12.5, G, -6.35).rotation.y = 0.08; for (let i = 0; i < 9; i++) kit.box(root, '#f4f1e8', 0.2, 0.034, 0.03, -14 + i * 0.375, G, -6.23 - i * 0.03).rotation.y = 0.08
    kit.box(root, '#8d9197', 0.8, 0.028, 0.5, -11.9, G, -5.98); kit.block(root, '#d9dde0', 0.7, 0.26, 0.24, -11.9, -5.62, { y: G, floors: 1, roof: '#6a6d74' }); kit.box(root, '#d9dde0', 0.14, 0.55, 0.14, -11.35, G, -5.62); kit.box(root, kit.window, 0.19, 0.12, 0.19, -11.35, G + 0.5, -5.62)
    // Birch and a little spruce, up to where it gets too cold for them.
    const wood = (n: number, seed: number, kind: (p: T.Object3D, x: number, z: number, h: number, y: number) => unknown, size: number) => kit.forest(root, 0, 0, R - 0.6, n, {
      height, kind, size, seed, skip: (x, z) => inland(x, z) < 0.35 || traffic(x, z) < 0.42 || height(x, z) > 1.45 || Math.abs(height(x + 0.16, z) - height(x - 0.16, z)) + Math.abs(height(x, z + 0.16) - height(x, z - 0.16)) > 0.42 || !free(x, z, 0.1) || homes.some(([a, b]) => Math.hypot(a - x, b - z) < 0.4) || [[lake.x, lake.z, 1.6], [-12.4, -6.5, 2.2], [10.6, -11, 1.75], [12.2, -1.3, 1], [1.6, 9.1, 2.4], [3.4, 7.5, 1.1], [-8.8, 10.9, 1.9], [-5.6, 13.8, 1.1], [-3.2, -1.4, 1], [8.9, -0.9, 0.6], [13.53, 2.19, 0.3], [-0.22, -13.48, 0.3], [11.17, -4.54, 0.3], [7.33, 0.06, 0.3], [7.89, 13.23, 0.3], [-6.8, -9.43, 0.3]].some(([a, b, r]) => Math.hypot(a - x, b - z) < r),
    })
    wood(330, 3, (p, x, z, h, y) => kit.tree(p, x, z, h, y, dice(x, z) > 0.5 ? '#86b352' : '#74a44c'), 0.44); wood(130, 11, (p, x, z, h, y) => kit.spruce(p, x, z, h, y), 0.42)
    // The border: a row of small yellow stones, all the way along.
    const border = way([[-4.8, 0, 14.6], [-1.5, 0, 15.7], [3, 0, 14.6], [7.4, 0, 13.3], [11.2, 0, 9.6], [14.2, 0, 5.2], [15.1, 0, 0.7], [15.2, 0, -3.4], [15.6, 0, -5.6]])
    for (const p of border.getSpacedPoints(26).slice(1)) { const y = height(p.x, p.z); kit.box(root, '#f0c52e', 0.09, 0.2, 0.09, p.x, y - 0.05, p.z).rotation.y = p.x; kit.ball(root, '#9a9ea3', 0.09, p.x, y, p.z, 0.04) }

    // ---------- the harbour that never freezes ----------
    {
      const port = kit.live(root, -2, 0, 2), dock = kit.group(root, -2, 0, 1.62)
      dock.rotation.y = -0.27
      kit.box(dock, '#8d8a86', 2, 0.29, 0.34, 0, -0.05, 0.16); for (const x of [-0.8, -0.3, 0.2, 0.7]) kit.box(dock, '#23272e', 0.08, 0.1, 0.03, x, 0.06, 0.34)
      // Silos, a covered conveyor and heaps of ore. The town is red round the edges.
      kit.area(root, '#8a6a62', [[-2.75, 1.05], [-1.2, 0.95], [-0.75, 1.5], [-1.2, 1.85], [-2.6, 1.55]], { y: G - 0.02, h: 0.035 })
      for (const [x, z] of [[-1.5, 0.72], [-1.1, 0.68]]) { kit.disk(root, '#b9b4aa', 0.17, 0.6, x, G, z); kit.cone(root, '#8d8a86', 0.18, 0.12, x, G + 0.6, z, 16) }
      kit.box(root, '#c9503a', 0.42, 0.34, 0.26, -2.15, G, 0.92); kit.rod(root, '#a9b0b5', [-1.5, G + 0.66, 0.72], [-2, G + 0.72, 1.5], 0.05)
      for (const [x, z, s] of [[-1.35, 1.55, 0.2], [-1.02, 1.42, 0.15], [-2.62, 1.3, 0.14]]) kit.cone(root, '#5b4a48', s, s * 0.8, x, G, z, 9)
      // The loader: a crane on legs with a boom out over the ship.
      const loader = kit.live(port, 0.1, 0.22, -0.3)
      for (const u of [-0.13, 0.13]) for (const v of [-0.11, 0.11]) kit.rod(loader, '#e2b23b', [u, 0, v], [u * 0.6, 0.66, v * 0.6], 0.022)
      kit.box(loader, '#e2b23b', 0.26, 0.12, 0.24, 0, 0.64, 0); kit.box(loader, kit.window, 0.27, 0.05, 0.14, 0, 0.68, 0)
      const boom = kit.live(loader, 0, 0.72, 0)
      kit.box(boom, '#e2b23b', 0.08, 0.07, 1, 0, 0, 0.42); kit.box(boom, '#8d6f28', 0.12, 0.16, 0.12, 0, -0.12, 0.86); kit.rod(boom, '#8d6f28', [0, 0.03, 0.8], [0, 0.32, 0], 0.012); kit.rod(boom, '#8d6f28', [0, 0, 0], [0, 0.34, 0], 0.02)
      const { g: ship, holds } = oreShip(kit, port), rain = Array.from({ length: 12 }, () => { const b = kit.live(port); kit.ball(b, '#6b4f49', 0.035); return b })
      const smoke = [0, 1, 2].map(() => { const s = kit.live(port); kit.ball(s, kit.glass('#e9eef2', 0.7), 0.1); return s })
      const out = way([[-0.1, 0, 0.85], [-1.6, 0, 0.5], [-3.6, 0, -0.6], [-7, 0, -3.4], [-9.5, 0, -5]]), inn = way([[-8.6, 0, 0.8], [-5.6, 0, 1.2], [-2.4, 0, 1.15], [-0.1, 0, 0.85]])
      const aim = (h: number) => [0.76, 0.4, 0.04, -0.32, -0.68][h]
      act('harbour', port, {
        seconds: 14,
        cues: [[0.2, () => sound.glide(120, 260, { dur: 0.9, vol: 0.05, type: 'triangle' })], ...[1.2, 2.2, 3.2, 4.2, 5.2].flatMap((s, i): Cue[] => [[s, () => sound.hiss({ from: 700, to: 260, dur: 0.95, vol: 0.13 })], [s + 0.9, () => sound.note(43 + i * 2, { voice: 'wood', vol: 0.14 })]]), [6.8, () => sound.note(38, { voice: 'brass', dur: 1.3, vol: 0.2 })], [8, () => sound.hiss({ from: 300, to: 600, dur: 1.6, vol: 0.06 })], [11, () => sound.note(41, { voice: 'brass', dur: 0.6, vol: 0.12 })], [13.2, () => sound.tune('60:.5 64', { bpm: 180, voice: 'wood' })]] as Cue[],
        idle(t) { ship.position.y = 0.09 + 0.012 * Math.sin(t * 1.1) },
        play(t) {
          const load = part(t, 1.2, 6.2), h = Math.min(4, Math.floor(load * 5)), go = ramp(t, 7, 10.4), back = ramp(t, 10.6, 13.6), full = t > 0 && t < 10.5
          // It lies high when it is empty, and settles as the ore comes on board.
          const deep = full ? load : 0
          if (t < 10.5) { ride(ship, out, go); ship.rotation.y = lerp(Math.PI - 0.27, ship.rotation.y, ramp(go, 0, 0.25)) } else { ride(ship, inn, back, { back: true }); ship.rotation.y += -Math.PI * (1 - back); ship.rotation.y = lerp(ship.rotation.y, Math.PI - 0.27, ramp(back, 0.9, 1)) }
          ship.position.y = 0.09 - 0.15 * deep + 0.012 * Math.sin(t * 1.1)
          ship.rotation.z = 0.02 * boing(t, 1.2 + h, 9, 2)
          holds.forEach((o, i) => show(o, full ? part(load * 5, i, i + 1) : 0))
          const swing = hold(t, 0.1, 1.1, 6.3, 7), x = -0.1 - aim(Math.round(load * 4.4))
          boom.rotation.y = lerp(1.25, -Math.atan2(-(x - 0.1), 1.15) * 0.75, swing)
          const tip = new T.Vector3(0.1 + Math.sin(boom.rotation.y) * 0.86, 0.8, -0.3 + Math.cos(boom.rotation.y) * 0.86)
          rain.forEach((b, i) => { const k = (t * 2.2 + i / 12) % 1; b.visible = t > 1.2 && t < 6.2; b.position.set(tip.x + 0.03 * Math.sin(i * 5), tip.y - 0.42 * k * k, tip.z + 0.03 * Math.cos(i * 3)) })
          smoke.forEach((s, i) => { const k = (t * 0.6 + i / 3) % 1; s.visible = t > 6.8 && t < 13; s.position.set(ship.position.x + 1.2 * Math.cos(ship.rotation.y + Math.PI), 0.85 + k * 0.6, ship.position.z + 1.2 * Math.sin(-ship.rotation.y - Math.PI)); s.scale.setScalar(0.5 + k) })
        },
        focus: 0.2, look: [-0.5, 0.2, 0.4], photo: 4.5,
      })
    }

    // ---------- the train that makes its own electricity ----------
    {
      const line = kit.live(root, 5.2, 0.9, -2.15), LEN = rail.getLength()
      const train = (full: boolean) => { const cars = [engine(kit, line), engine(kit, line), ...Array.from({ length: 9 }, () => wagon(kit, line, full))], at = [0, 0.62, ...Array.from({ length: 9 }, (_, i) => 1.12 + i * 0.34)].map((d) => d / LEN); return { cars, at } }
      const down = train(true), up = train(false), sleeping = swedish(kit, root, 'night', 4, { len: 0.52, h: 0.19, w: 0.15 })
      /** The night train from Stockholm, down to its last station or on its way home. Out of sight if `u` is nowhere. */
      const night = (u: number, dir: 1 | -1) => sleeping.forEach((c, i) => { const k = u - (dir * i * 0.56) / LEN; c.visible = k > 0.015 && k < 0.985; ride(c, rail, k, { back: dir < 0 }) })
      const pose = ({ cars, at }: typeof down, u: number, dir: 1 | -1, side: (u: number) => number = () => 0) => cars.forEach((c, i) => { const k = u - dir * at[i]; c.visible = k > 0.015 && k < 0.985; ride(c, rail, k, { back: dir < 0, side: side(k), lift: 0.03 }); c.position.sub(line.position) })
      const watts = Array.from({ length: 14 }, () => { const b = kit.live(line); kit.ball(b, kit.lit('#ffe45c'), 0.05); kit.halo(b, '#ffd23c', 0.45, 0, 0, 0, { always: true, strength: 0.8 }); return b })
      act('railway', line, {
        seconds: 12,
        cues: [[0.1, () => sound.note(57, { voice: 'brass', dur: 0.5, vol: 0.12 })], [0.7, () => sound.note(53, { voice: 'brass', dur: 0.8, vol: 0.12 })], ...Array.from({ length: 16 }, (_, i): Cue => [1.2 + i * 0.6, () => sound.note(i % 2 ? 40 : 43, { voice: 'wood', vol: 0.09 })]), ...[2, 3.5, 5, 6.5, 8].map((s, i): Cue => [s, () => sound.glide(300 + i * 90, 900 + i * 160, { dur: 0.9, vol: 0.035 })]), [10.4, () => sound.tune('72:.5 76:.5 79', { bpm: 220, voice: 'glass' })]],
        idle(t) { const q = (t / 47.5 + 0.72) % 6, k = q % 1, turn = Math.floor(q); pose(down, turn === 0 || turn === 3 ? 1.16 - k * 1.25 : -1, -1); pose(up, turn === 2 || turn === 5 ? k * 1.25 - 0.08 : -1, 1); night(turn === 1 ? 1.1 - k * 1.25 : turn === 4 ? k * 1.25 - 0.02 : -1, turn === 1 ? -1 : 1); for (const w of watts) w.visible = false },
        play(t) {
          // One is held back by its motors all the way down. The other gets what they make.
          const a = lerp(0.78, 0.14, part(t, 0, 12)), b = lerp(0.16, 0.74, part(t, 0, 12))
          night(-1, 1); pose(down, a, -1); pose(up, b, 1, (u) => 0.2 * hold(u, 0.27, 0.3, 0.47, 0.5))
          watts.forEach((w, i) => {
            const k = (t * 0.7 + i / watts.length) % 1, u = lerp(a, b, k), v = rail.getPointAt(Math.min(1, Math.max(0, u)))
            w.visible = t > 0.8 && t < 11; w.position.set(v.x, v.y + 0.42 + 0.03 * Math.sin(t * 20 + i), v.z).sub(line.position); w.scale.setScalar(0.6 + 0.4 * Math.sin(k * Math.PI))
          })
        },
        focus: 0.2, look: [-0.4, 0.2, 0.2],
      })
    }

    // ---------- the bridge ----------
    {
      const { deck } = bridge(kit, root, [2.2, 0.26, -2.6], [2.75, 0.26, -5.35])
      const spot = kit.live(root, 2.5, 0.5, -4)
      const blue = kit.car(spot, '#2f6fae'), red = kit.car(spot, '#d2402f'), chair = kit.live(spot, 0.62, G - 0.5 + 0.02, -1.65)
      for (const c of [blue, red]) c.scale.setScalar(0.62)
      const man = kit.person(chair, 0, 0, 0, { coat: '#e0a92e', size: 0.7, turn: -2.4 }), cup = kit.live(man.armR, 0.03, -0.17, 0.02)
      kit.disk(cup, '#ffffff', 0.03, 0.05)
      const over = (c: T.Object3D, k: number, back = false) => { const u = deck(k), v = deck(Math.min(1, k + 0.02)), d = v.clone().sub(deck(Math.max(0, k - 0.02))); c.position.copy(u).sub(spot.position); c.position.y += 0.05; c.rotation.set(0, Math.atan2(-d.z, d.x) + (back ? Math.PI : 0), Math.atan2(d.y, Math.hypot(d.x, d.z)) * (back ? -1 : 1), 'YXZ') }
      act('bridge', spot, {
        seconds: 11,
        cues: [[0.2, () => sound.tune('67:.5 67:.5 72', { bpm: 260, voice: 'brass', vol: 0.09 })], [0.7, () => sound.glide(120, 330, { dur: 1.4, vol: 0.07, type: 'sawtooth' })], [2.9, () => sound.note(72, { voice: 'wood' })], [4, () => sound.hiss({ from: 900, to: 1500, dur: 0.5, vol: 0.06 })], [5.5, () => sound.glide(150, 260, { dur: 2, vol: 0.05, type: 'sawtooth' })], [8.6, () => sound.glide(330, 110, { dur: 0.9, vol: 0.07, type: 'sawtooth' })], [9.4, () => sound.tune('60:.5 58:.5 55', { bpm: 240, voice: 'brass', vol: 0.09 })]],
        idle(t) { const k = (t * 0.045) % 1; blue.visible = true; over(blue, k < 0.5 ? k * 2 : 2 - k * 2, k >= 0.5); red.visible = false; chair.visible = false },
        play(t) {
          const k = ramp(t, 0.6, 2.8), far = part(t, 0.6, 9.2)
          blue.visible = red.visible = t > 0
          over(blue, k)
          // The other driver never heard about the bridge.
          ride(red, oldRoad, far * 0.93, { lift: 0.03 }); red.position.sub(spot.position); red.rotation.x = 0.05 * Math.sin(t * 25) * hold(t, 0.7, 1, 8.8, 9.2)
          chair.visible = t > 2.9 && t < 10.8
          man.armR.rotation.x = -1.2 - 0.9 * Math.max(0, Math.sin(t * 1.8)); man.armL.rotation.x = -2.6 * hold(t, 8.8, 9.1, 10, 10.4); man.armL.rotation.z = 0.4 * Math.sin(t * 12) * hold(t, 8.8, 9.1, 10, 10.4); man.g.position.y = 0.1 * hop(t, 9.2, 9.6)
        },
        focus: 0.21, look: [2, 0.1, 0.4],
      })
    }

    // ---------- the mountain in the middle of town ----------
    {
      const hill = kit.live(root, 2.4, 1.4, 0.4), P = hill.position
      ribbon(kit, root, '#f6fafc', piste, 0.44, 0.045)
      for (let i = 1; i < 9; i++) { const v = piste.getPointAt(i / 9), n = piste.getTangentAt(i / 9), l = Math.hypot(n.x, n.z), s = i % 2 ? 0.13 : -0.13, x = v.x - (n.z / l) * s, z = v.z + (n.x / l) * s, c = i % 2 ? '#d2402f' : '#2f6fae'; kit.rod(root, c, [x, v.y, z], [x, v.y + 0.2, z], 0.012); kit.box(root, c, 0.012, 0.07, 0.09, x, v.y + 0.12, z + 0.04) }
      const top: P2 = [3.05, -0.35], y1 = height(...top), a: P3 = [1.55, G + 0.42, -0.42], b: P3 = [top[0] - 0.05, y1 + 0.34, top[1]]
      kit.box(root, '#6a5a50', 0.34, 0.34, 0.34, 1.52, G, -0.42); kit.box(root, '#c9503a', 0.38, 0.05, 0.38, 1.52, G + 0.33, -0.42)
      kit.box(root, '#6a5a50', 0.46, 0.5, 0.36, top[0] + 0.12, y1 - 0.22, top[1]); kit.box(root, kit.window, 0.36, 0.12, 0.38, top[0] + 0.12, y1 + 0.04, top[1]); kit.box(root, '#4a4f58', 0.54, 0.04, 0.44, top[0] + 0.12, y1 + 0.28, top[1]); kit.flag(root, top[0] + 0.2, y1 + 0.3, top[1], { h: 0.5 }).rotation.y = Math.PI // over the station, not into the slope
      kit.rod(root, '#3b3f49', a, b, 0.009)
      const cabin = [0, 1].map(() => { const g = kit.live(hill); g.rotation.y = -Math.atan2(b[2] - a[2], b[0] - a[0]); return cableCar(kit, g, 'dark') })
      const lift = (k: number) => cabin.forEach((g, i) => { const u = i ? 1 - k : k; g.position.set(lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u) + (i ? 0.09 : -0.09)).sub(P) })
      const racer = kit.live(hill), body = kit.live(racer), eye = kit.live(hill)
      racer.scale.setScalar(2)
      kit.ball(body, '#c22a3a', 0.05, 0, 0.13, 0, 0.09, 0.05); kit.ball(body, '#ffffff', 0.042, 0, 0.24, 0.015); kit.ball(body, '#1d3a72', 0.045, 0, 0.255, 0, 0.035)
      for (const s of [-1, 1]) { kit.box(body, '#ffd23c', 0.022, 0.012, 0.34, s * 0.03, 0.01, 0); kit.rod(body, '#1d3a72', [s * 0.03, 0.02, 0], [s * 0.03, 0.11, -0.01], 0.018); kit.rod(body, '#3b3f49', [s * 0.07, 0.16, 0.05], [s * 0.1, 0.03, -0.1], 0.006) }
      const fans = Array.from({ length: 9 }, (_, i) => doll(hill, 1.27 + 0.14 * (i % 2) - P.x, G - P.y, -0.12 + i * 0.065 - P.z, COATS[i % 6], 0.6, Math.PI / 2 - 0.3 + i * 0.06)) // between the lift and the finish, in front of the hotels
      const banner = kit.live(hill, 1.62 - P.x, G - P.y, 0.62 - P.z); banner.rotation.y = -Math.PI / 2 + 0.2
      for (const s of [-0.26, 0.26]) kit.rod(banner, '#f2efe8', [s, 0, 0], [s, 0.4, 0], 0.014)
      kit.box(banner, '#c22a3a', 0.56, 0.12, 0.02, 0, 0.32, 0)
      const at = new T.Vector3()
      act('mountain', hill, {
        seconds: 9,
        cues: [[0.1, () => sound.hiss({ from: 500, to: 800, dur: 1.5, vol: 0.05 })], [2.4, () => sound.tune('72 72 72 84:2', { bpm: 170, voice: 'wood', vol: 0.13 })], ...Array.from({ length: 8 }, (_, i): Cue => [3.75 + i * 0.36, () => sound.hiss({ from: 2600, to: 1300, dur: 0.28, vol: 0.13 })]), [6.8, () => { sound.tune('67:.5 72:.5 76:.5 79:2', { bpm: 230, voice: 'brass' }); sound.hiss({ from: 900, to: 1500, dur: 1.6, vol: 0.1 }); sparks.burst([1.6, 0.6, 0.6], { n: 30, colors: ['#ffffff', '#c22a3a', '#1d3a72', '#ffd23c'] }) }]],
        idle(t) { lift(0.5 - 0.5 * Math.cos(t * 0.12)) },
        play(t) {
          lift(ramp(t, 0, 2.4) * (1 - ramp(t, 7, 9)))
          const k = part(t, 3.7, 6.7) ** 1.15
          racer.visible = t > 2.2 && t < 8.7
          piste.getPointAt(k, at); const n = piste.getTangentAt(Math.min(0.999, k)), l = Math.hypot(n.x, n.z), s = 0.14 * Math.sin(k * 9 * Math.PI) * (k < 1 ? 1 : 0)
          racer.position.set(at.x - (n.z / l) * s, at.y + 0.06 + 0.12 * Math.abs(hop(t, 7.1, 7.5)), at.z + (n.x / l) * s).sub(P)
          racer.rotation.y = Math.atan2(n.x, n.z) + 0.75 * Math.cos(k * 9 * Math.PI) * hold(t, 3.7, 4, 6.5, 6.8)
          // First the cable car, then along with the skier.
          eye.position.set(0, 1.1, 0).lerp(racer.position, 0.75 * ramp(t, 1.6, 3.2))
          body.rotation.set(0.5 * (k < 1 ? Math.atan2(-n.y, l) : 0), 0, -0.4 * Math.sin(k * 9 * Math.PI) * hold(t, 3.7, 4, 6.5, 6.8))
          fans.forEach((f, i) => { f.position.y = G - P.y + 0.1 * Math.abs(Math.sin(t * 8 + i)) * hold(t, 4.5, 5.5, 8, 8.8) })
        },
        focus: 0.15, look: eye,
      })
    }

    // ---------- 1940 ----------
    {
      const S: P2 = [-2.72, -1.35], quiet = kit.live(root, S[0], G, S[1])
      kit.disk(root, '#b5b0a6', 0.33, 0.03, S[0], G - 0.01, S[1]); kit.disk(root, '#a29d94', 0.17, 0.06, S[0], G + 0.02, S[1])
      kit.cut(root, '#8b8f94', [[-0.1, 0], [0.1, 0], [0.07, 0.62], [-0.02, 0.7], [-0.08, 0.6]], 0.09, S[0], G + 0.06, S[1]).rotation.y = -0.7
      const wreath = kit.live(quiet, -0.1, 0.17, -0.12); wreath.rotation.y = -2.4
      kit.ring(wreath, '#3f6b42', 0.07, 0.024); kit.ball(wreath, '#c22a3a', 0.02, 0, -0.07, 0.02)
      const people = ([['#3a4256', 1.2], ['#6b5a4c', 1.5], ['#4d5a6b', 0.9], ['#7a4a40', 1.8], ['#55604d', 0.6]] as [string, number][]).map(([c, a], i) => ({ g: doll(quiet, 0, 0, 0, c, i === 4 ? 0.4 : 0.58), to: [Math.cos(a) * 0.55, Math.sin(a) * 0.5] as P2 }))
      const lights = Array.from({ length: 30 }, (_, i) => { const g = kit.live(quiet), a = dice(i, 4) * 2.5 - 1.25, r = 1 + 3.8 * Math.sqrt(dice(i, 9)); kit.disk(g, '#7a5a42', 0.055, 0.02, 0, 0, 0, 0.055, 8); kit.disk(g, '#fff3d6', 0.032, 0.09, 0, 0.02, 0, 0.032, 8); kit.ball(g, kit.lit('#ffcf6b'), 0.022, 0, 0.135, 0, 0.035); kit.halo(g, '#ffb04a', 0.55, 0, 0.14, 0, { always: true, strength: 0.7 }); return { g, x: -0.35 - Math.cos(a) * r, z: -0.3 - Math.sin(a) * r * 0.75 - r * 0.25, at: 1.5 + r * 0.75 } })
      act('battles', quiet, {
        seconds: 12, solo: true, // people died here
        cues: [[0.3, () => sound.tune('50:4 57:4 62:4 57:4 50:6', { bpm: 110, voice: 'organ', vol: 0.07 })], [2.4, () => sound.note(74, { voice: 'glass', dur: 2, vol: 0.06 })], [5, () => sound.note(69, { voice: 'glass', dur: 2, vol: 0.06 })], [8, () => sound.note(66, { voice: 'glass', dur: 3, vol: 0.06 })]],
        play(t) {
          const here = hold(t, 0, 0.6, 11, 11.8)
          people.forEach(({ g, to }, i) => { const k = ramp(t, 0.1 + i * 0.2, 1.8 + i * 0.2); show(g, here, i === 4 ? 0.4 : 0.58); g.position.set(to[0] * (1 + 0.7 * (1 - k)), 0.012 * Math.abs(Math.sin(t * 7 + i)) * (k < 1 ? 1 : 0), to[1] * (1 + 0.7 * (1 - k))); g.rotation.set(0.16 * ramp(t, 3, 4), Math.atan2(-to[0], -to[1]), 0) })
          wreath.visible = t === 0 || t > 1.8
          // Everybody who died here gets the same light, whichever side they came from.
          lights.forEach(({ g, x, z, at }, i) => { const k = ramp(t, at - 1.2, at + 1); show(g, hold(t, at - 1.2, at - 0.6, 10.8 + dice(i) * 0.6, 11.7)); g.position.set(lerp(-0.5, x, k), -G + 0.02 + 0.015 * Math.sin(t * 1.5 + i), lerp(-0.4, z, k)) })
        },
        focus: 0.16, look: [-1, 0, -0.8],
      })
    }

    // ---------- Stetind ----------
    const FOOT: P3 = [-8.9, 0.5, 10.8], summit = kit.live(root, ...FOOT)
    {
      const rock = kit.group(root, ...FOOT); stetind(kit, rock)
      const climb = way([[-0.5, 0.5, 1.5], [-0.2, 1.4, 1.15], [0.12, 2.4, 1], [0.32, 3.2, 1.02], [0.45, 3.68, 1.08], [0.57, 3.76, 1.13], [0.2, 3.62, 0.75], [-0.42, 3.8, 0.55], [-0.52, 4.05, 0.2], [-0.5, 4.55, 0], [-0.4, 5, -0.06], [-0.12, PEAK, 0]])
      const team = ['#8a6a48', '#4d5a6b', '#7a4a40'].map((c) => { const p = kit.person(summit, 0, 0, 0, { coat: c, trousers: '#4a4238', size: 0.62 }); kit.disk(p.head, '#6b5a4c', 0.085, 0.04, 0, 0.12, 0, 0.07, 9); return p })
      const rope = kit.live(summit), strand = [0, 1].map(() => { const g = kit.live(rope); kit.box(g, '#e8d9b0', 0.014, 0.014, 1, 0, 0, 0.5); return g })
      const cake = kit.live(summit, 0.02, PEAK + 0.02, 0.02)
      kit.disk(cake, '#f7e3ea', 0.13, 0.09); kit.disk(cake, '#c9485b', 0.132, 0.025, 0, 0.045, 0); for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU; kit.rod(cake, '#ffffff', [Math.cos(a) * 0.08, 0.09, Math.sin(a) * 0.08], [Math.cos(a) * 0.08, 0.16, Math.sin(a) * 0.08], 0.008); kit.ball(cake, kit.lit('#ffcf4a'), 0.014, Math.cos(a) * 0.08, 0.18, Math.sin(a) * 0.08, 0.022) }
      act('stetind', summit, {
        seconds: 13,
        cues: [...Array.from({ length: 10 }, (_, i): Cue => [0.5 + i * 0.62, () => sound.note(55 + (i % 4) * 2, { voice: 'wood', vol: 0.1 })]), [5.6, () => sound.glide(700, 350, { dur: 0.6, vol: 0.05 })], [5.9, () => sparks.burst([-9.3, 4.4, 10.2], { n: 8, colors: ['#9a9ea3', '#747a83'], up: 0.2, speed: 0.5 })], [9.2, () => sound.tune('60:.75 60:.25 62 60 65 64:2', { bpm: 190, voice: 'brass', vol: 0.1 })], [11, () => { sound.tune('72:.5 76:.5 79:2', { bpm: 220, voice: 'glass' }); sparks.burst([-8.9, 5.9, 10.8], { n: 34, colors: ['#ffd76a', '#ffffff', '#c9485b', '#7cc3e0'] }) }]],
        play(t) {
          const ks = team.map((_, i) => ramp(t, 0.1 + i * 0.25, 8.2 + i * 0.5) * (1 - i * 0.012) - i * 0.055 * (1 - ramp(t, 7.4, 9)))
          team.forEach((p, i) => {
            const k = Math.max(0, ks[i]), up = ramp(t, 8 + i * 0.5, 8.7 + i * 0.5), slip = i === 0 ? hold(t, 5.55, 5.75, 6.3, 6.7) : 0
            show(p.g, hold(t, 0.02, 0.4, 12.4, 12.95), 0.62)
            walk(p.g, climb, k); p.g.position.y -= 0.16 * slip
            if (up > 0) { const a = [-2.2, 2.5, -0.6][i]; p.g.position.lerp(new T.Vector3(Math.cos(a) * 0.27, PEAK + 0.01, Math.sin(a) * 0.27), up); p.g.rotation.y = Math.PI / 2 - a + Math.PI } else p.g.rotation.y = 1.17
            const c = up < 0.5 ? 1 : 0
            p.armL.rotation.x = c ? -2.7 + 0.5 * Math.sin(t * 6 + i) : -2.6 * hold(t, 10.9, 11.2, 12, 12.4); p.armR.rotation.x = c ? -2.7 - 0.5 * Math.sin(t * 6 + i) : p.armL.rotation.x
            p.legL.rotation.x = c * (-0.4 + 0.4 * Math.sin(t * 6 + i)) + slip * Math.sin(t * 30); p.legR.rotation.x = c * (-0.4 - 0.4 * Math.sin(t * 6 + i)) - slip * Math.sin(t * 30)
          })
          strand.forEach((s, i) => { const a = team[i].g.position, b = team[i + 1].g.position; s.visible = t > 0.4 && t < 8.4; s.position.copy(a).setY(a.y + 0.14); s.lookAt(summit.localToWorld(b.clone().setY(b.y + 0.14))); s.scale.z = Math.max(0.01, a.distanceTo(b)) })
          show(cake, hold(t, 9.6, 10.1, 12.3, 12.9))
        },
        focus: 0.2, look: [0.1, 4.2, 0.4], photo: 11.2,
      })
      // Carl Hall, on the wrong top.
      const hall = kit.live(root, FOOT[0] + SHOULDER.x, FOOT[1] + SHOULDER.y - 0.02, FOOT[2] + SHOULDER.z), gent = kit.person(hall, 0.09, 0, -0.03, { coat: '#54473c', trousers: '#54473c', size: 0.6, turn: -2.2 })
      kit.disk(gent.head, '#2f2a28', 0.12, 0.015, 0, 0.12, 0); kit.disk(gent.head, '#2f2a28', 0.075, 0.09, 0, 0.125, 0); kit.ball(gent.head, '#6d4630', 0.05, 0, 0.025, 0.06, 0.03)
      const stones = Array.from({ length: 6 }, (_, i) => { const s = kit.live(hall); kit.ball(s, i % 2 ? '#a9adb1' : '#8b9096', 0.062 - i * 0.006, 0, 0, 0, 0.03).rotation.y = i; return s })
      const think = kit.live(hall, 0.1, 0.5, 0)
      kit.ball(think, '#ffffff', 0.035, 0, -0.12, 0); kit.ball(think, '#ffffff', 0.17, 0, 0.12, 0, 0.12, 0.05); think.rotation.y = 0.65 // towards where the camera ends up
      for (const s of [0, 1]) { const mini = kit.group(think, 0, 0.05, 0); mini.rotation.y = s * Math.PI; kit.cut(mini, '#7f858d', [[-0.07, 0], [0.07, 0], [0.035, 0.15], [-0.03, 0.14]], 0.02, 0, 0, 0.055); kit.rod(mini, '#c22a3a', [-0.08, 0.01, 0.075], [0.08, 0.15, 0.075], 0.01) }
      secret('cairn', hall, {
        seconds: 11,
        cues: [...Array.from({ length: 6 }, (_, i): Cue => [0.7 + i * 0.55, () => sound.note(62 + i * 2, { voice: 'wood', vol: 0.13 })]), [4.6, () => sound.tune('67:.5 72', { bpm: 200, voice: 'brass', vol: 0.07 })], [6.9, () => sound.glide(480, 170, { dur: 1.1, vol: 0.07 })], [8.6, () => sound.note(48, { voice: 'wood' })]],
        idle(t) { gent.head.rotation.x = -0.45 * Math.max(0, Math.sin(t * 0.7)) },
        play(t) {
          stones.forEach((s, i) => { const k = t === 0 ? 1 : part(t, 0.4 + i * 0.55, 0.7 + i * 0.55); s.visible = k > 0; s.position.set(-0.1, 0.02 + i * 0.05 + 0.3 * (1 - k) ** 2, 0.02) })
          gent.armR.rotation.x = -1.5 * Math.abs(Math.sin((t - 0.4) * 5.7)) * hold(t, 0.3, 0.6, 3.6, 4) - 2.7 * hold(t, 4.4, 4.7, 5.2, 5.6); gent.armL.rotation.x = gent.armR.rotation.x
          gent.g.rotation.y = -2.2 + 0.9 * hold(t, 0.1, 0.5, 5.7, 6.4) - 0.45 * hold(t, 5.7, 6.4, 10.2, 10.8); gent.head.rotation.x = -0.7 * hold(t, 6.3, 6.9, 8.4, 8.8) + 0.5 * hold(t, 8.6, 8.9, 10.2, 10.7)
          gent.g.position.y = 0.06 * hop(t, 4.4, 4.8) - 0.05 * hold(t, 8.6, 8.8, 10.3, 10.7)
          show(think, pop(part(t, 7.2, 7.6)) * (1 - ramp(t, 10.2, 10.7)))
        },
        // Proud, with the real summit out of the way. Then from behind him, where it stands over him like a wall.
        walk: [[0, 8, 34], [4.4, 8, 34], [7.2, 150, 13, 0.9]],
        focus: 0.12, look: [-0.3, 0.6, 0], photo: 8.2,
      })
    }

    // ---------- Polar Park ----------
    {
      const C: P3 = [10.6, 0.6, -11], park = kit.live(root, ...C)
      for (let i = 0; i < 22; i++) { const a = (i / 22) * TAU, b = ((i + 1) / 22) * TAU, r = 1.35, p = (q: number, y: number): P3 => [C[0] + Math.cos(q) * r, height(C[0] + Math.cos(q) * r, C[2] + Math.sin(q) * r) + y, C[2] + Math.sin(q) * r]; if (i === 9 || i === 10) continue; kit.rod(root, '#7a5a42', p(a, -0.1), p(a, 0.36), 0.022); for (const y of [0.12, 0.24, 0.34]) kit.rod(root, '#aab1b5', p(a, y), p(b, y), 0.008) }
      const gate = kit.group(root, C[0] - 1.42, C[1] - 0.02, C[2] + 0.4); gate.rotation.y = -1.3
      for (const s of [-0.36, 0.36]) kit.rod(gate, '#7a5a42', [s, 0, 0], [s, 0.6, 0], 0.04)
      kit.box(gate, '#7a5a42', 0.95, 0.2, 0.04, 0, 0.5, 0); kit.sign(gate, 'POLAR PARK', 0.13, 0, 0.6, 0.025, { bg: '#7a5a42', ink: '#fff3d6' })
      kit.sign(gate, 'POLAR PARK', 0.13, 0, 0.6, -0.025, { bg: '#7a5a42', ink: '#fff3d6' }).rotation.y = Math.PI
      const crag = kit.group(root, C[0] + 0.5, C[1] - 0.05, C[2] + 0.35); kit.ball(crag, '#8b9096', 0.42, 0, 0, 0, 0.34, 0.36); kit.ball(crag, '#9a9ea3', 0.3, -0.3, 0, 0.1, 0.2, 0.26)
      for (const [x, z] of [[-0.3, -0.9], [0.75, -0.75], [0.95, 0.75], [0.1, 0.95]]) kit.spruce(root, C[0] + x, C[2] + z, 0.55, C[1] - 0.05)
      const turn = -2.25 + Math.PI / 2 + 0.6, pack = [wolf(kit, park, 0.5, 0.27, 0.35, turn + 0.9), wolf(kit, park, 0.05, 0, -0.3, turn + 0.4, '#a7a298'), wolf(kit, park, 0.52, 0, -0.35, turn + 0.2, '#77797d'), wolf(kit, park, -0.25, 0, 0.5, turn + 1.1, '#9b968c')]
      const guests = [0, 1, 2].map((i) => kit.person(park, -1.75 - 0.05 * i, height(C[0] - 1.75, C[2] - 0.3) - C[1], -0.55 + i * 0.28, { coat: COATS[i], size: i === 1 ? 0.55 : 0.75, turn: 1.4 }))
      const moon = kit.live(park, 0.9, 1.4, 0.8); kit.ball(moon, kit.lit('#fff4cf'), 0.3); kit.halo(moon, '#ffe9a8', 1.7, 0, 0, 0, { always: true, strength: 0.6 })
      const notes = Array.from({ length: 8 }, () => { const g = kit.live(park); kit.ring(g, kit.lit('#fff4cf'), 0.07, 0.011).rotation.y = -0.7; return g })
      const home = pack.map((w) => w.g.rotation.y), w0 = pack.map((w) => w.g.position.y), to = pack.map((w, i) => { const p = guests[i % 3].g.position, a = Math.atan2(w.g.position.z - p.z, p.x - w.g.position.x); return a + Math.round((home[i] - a) / TAU) * TAU })
      act('polarpark', park, {
        seconds: 12.5,
        cues: [...([[1.6, 330, 494], [3, 415, 587], [4, 494, 660], [4.6, 294, 440]] as [number, number, number][]).flatMap(([s, a, b]): Cue[] => [[s, () => sound.glide(a, b, { dur: 0.5, vol: 0.08 })], [s + 0.45, () => sound.glide(b, b * 0.94, { dur: 1.6, vol: 0.08 })]]), [8.4, () => sound.glide(260, 420, { dur: 0.5, vol: 0.09, type: 'triangle' })], [8.9, () => { sound.glide(420, 240, { dur: 0.9, vol: 0.08, type: 'triangle' }); sound.glide(900, 640, { dur: 0.8, vol: 0.04, type: 'triangle' }) }]],
        idle(t) { pack.forEach((w, i) => { w.head.rotation.y = 0.5 * Math.sin(t * 0.5 + i * 2); w.tail.rotation.y = 0.3 * Math.sin(t * 2 + i) }) },
        play(t) {
          show(moon, hold(t, 0.1, 1.4, 11.3, 12.3)); moon.position.y = 1 + 0.9 * hold(t, 0.1, 1.6, 11.1, 12.4)
          pack.forEach((w, i) => { const h = hold(t, 1.3 + i * 0.75, 1.8 + i * 0.75, 6.2, 6.7); const at = hold(t, 7.2 + i * 0.3, 7.8 + i * 0.3, 11.2, 12.2); w.g.rotation.y = lerp(home[i], to[i], at); w.g.position.y = w0[i] + 0.03 * Math.abs(Math.sin(t * 16)) * (at > 0 && at < 1 ? 1 : 0); w.head.rotation.set(0.35 * (i % 2 ? 1 : -1) * hold(t, 9.9, 10.2, 10.8, 11.1), 0, 0.95 * h + 0.03 * h * Math.sin(t * 22)); w.tail.rotation.y = 0.2 * Math.sin(t * 5 + i) * h })
          notes.forEach((n, i) => { const k = (t * 0.45 + i / 8) % 1, w = pack[i % 4].g.position; show(n, t > 2 && t < 6.6 ? Math.sin(k * Math.PI) * 1.2 : 0); n.position.set(w.x - 0.1, w.y + 0.5 + k * 0.9, w.z) })
          // The visitors have a go as well. The wolves have turned round to look, and are polite about it.
          guests.forEach((p, i) => { const h = hold(t, 8.1, 8.5, 9.8, 10.2); p.head.rotation.x = -0.8 * h; p.armL.rotation.x = p.armR.rotation.x = -2.3 * h; p.g.position.y = height(C[0] - 1.75, C[2] - 0.3) - C[1] + 0.05 * Math.abs(Math.sin(t * 9 + i)) * h })
        },
        // With the visitors, looking for wolves. Then with the wolves, who found the visitors long ago.
        walk: [[0, 8, 46], [4.8, 8, 46], [8, -138, 31, 0.8]],
        focus: 0.14, look: [-0.3, 0.5, 0.1], photo: 9.3,
      })
    }

    // ---------- the cook at the end of the fjord ----------
    {
      const C: P3 = [12.1, G, -1.35], camp = kit.live(root, ...C)
      for (const [x, z, turn, c] of [[0.6, -0.62, 0.3, '#9a7a58'], [0.72, -0.02, 1.3, '#8a6a48']] as [number, number, number, string][]) kit.house(root, c, C[0] + x, C[2] + z, { w: 0.34, d: 0.46, h: 0.24, y: G, turn, roof: '#5d4c3e', trim: '#d9c9a8' })
      for (let i = 0; i < 4; i++) kit.rod(root, '#8a6a48', [C[0] + 0.35, G + 0.03 + (i > 2 ? 0.06 : 0), C[2] + 0.5 + (i % 3) * 0.07], [C[0] + 0.85, G + 0.03 + (i > 2 ? 0.06 : 0), C[2] + 0.55 + (i % 3) * 0.07], 0.035)
      const fire = kit.live(camp, -0.12, 0, 0.02); for (let i = 0; i < 4; i++) { const a = i * 0.8; kit.rod(fire, '#5d4636', [Math.cos(a) * 0.12, 0.015, Math.sin(a) * 0.12], [-Math.cos(a) * 0.12, 0.05, -Math.sin(a) * 0.12], 0.018) }
      kit.halo(fire, '#ff9a3c', 0.9, 0, 0.12, 0, { always: true, strength: 0.4 }); const flame = kit.live(fire); kit.cone(flame, kit.lit('#ffa53c'), 0.06, 0.16, 0, 0.03, 0, 7); kit.cone(flame, kit.lit('#ffe08a'), 0.03, 0.1, 0, 0.03, 0.02, 7)
      const pot = kit.live(camp, -0.12, 0.16, 0.02); kit.lathe(pot, '#2b2d33', [[0, 0], [0.11, 0.01], [0.14, 0.09], [0.12, 0.17], [0.13, 0.18]]); kit.disk(pot, '#b5793f', 0.115, 0.01, 0, 0.15, 0)
      const anna = kit.person(camp, -0.2, 0, 0.32, { coat: '#7a2f3a', trousers: '#7a2f3a', hair: '#17141a', size: 0.95, turn: 2.85 })
      kit.lathe(anna.g, '#7a2f3a', [[0.13, 0], [0.09, 0.2], [0, 0.21]], 0, 0.01, 0, 12); kit.box(anna.g, '#f3ead6', 0.11, 0.17, 0.02, 0, 0.05, 0.1); kit.ball(anna.head, '#17141a', 0.05, 0, 0.12, -0.075); kit.ball(anna.head, '#17141a', 0.05, 0, 0.02, -0.08, 0.09)
      const ladle = kit.live(anna.armR, 0.03, -0.15, 0.02); kit.rod(ladle, '#c9ced3', [0, 0.05, 0], [0, -0.2, 0.05], 0.011); kit.ball(ladle, '#c9ced3', 0.035, 0, -0.21, 0.06, 0.025)
      const men = ['#4d5a6b', '#6b5a3c', '#55604d'].map((c, i) => { const p = kit.person(camp, -0.2 + i * 0.09, 0, -0.3 - i * 0.25, { coat: c, trousers: '#3b342e', size: i === 1 ? 0.95 : 0.8, turn: -0.3 }); kit.disk(p.head, '#3b342e', 0.12, 0.014, 0, 0.12, 0); kit.ball(p.head, '#3b342e', 0.08, 0, 0.13, 0, 0.05); const bowl = kit.live(p.armL, -0.03, -0.17, 0.03); kit.lathe(bowl, '#d9b98a', [[0, 0], [0.03, 0], [0.05, 0.035]], 0, 0, 0, 9); return p })
      const steam = [0, 1, 2].map(() => { const s = kit.live(camp); kit.ball(s, kit.glass('#ffffff', 0.55), 0.05); return s })
      const breathe = (t: number) => { flame.scale.set(1 + 0.15 * Math.sin(t * 11), 1 + 0.25 * Math.sin(t * 8), 1); steam.forEach((s, i) => { const k = (t * 0.5 + i / 3) % 1; s.position.set(-0.12 + 0.05 * Math.sin(t + i), 0.36 + k * 0.45, 0.02); s.scale.setScalar(0.5 + k * (1.4 - k)) }) }
      const rest = men.map((m) => m.g.position.clone())
      secret('blackbear', camp, {
        seconds: 10,
        cues: [...[0.3, 0.5, 0.7].map((s): Cue => [s, () => sound.note(79, { voice: 'bell', vol: 0.13 })]), ...[1.3, 2.1].map((s): Cue => [s, () => sound.hiss({ from: 700, to: 400, dur: 0.25, vol: 0.12 })]), [3, () => sound.glide(200, 140, { dur: 0.4, vol: 0.1, type: 'triangle' })], [3.8, () => sound.glide(180, 620, { dur: 0.7, vol: 0.09, type: 'triangle' })], ...[4.7, 5.2, 5.7].map((s): Cue => [s, () => sound.glide(620, 480, { dur: 0.3, vol: 0.07, type: 'triangle' })]), [6.8, () => { sound.note(38, { voice: 'wood', vol: 0.25 }); sparks.burst([C[0] - 0.4, 0.3, C[2] + 0.1], { n: 12, colors: ['#c9b08a', '#e8dcc4'], up: 0.6, speed: 0.7 }) }], [7.6, () => sound.tune('55:.5 60:.5 64:.5 67', { bpm: 230, voice: 'organ' })]],
        idle(t) { breathe(t); anna.armR.rotation.x = -1.1 + 0.2 * Math.sin(t * 2.4); anna.armR.rotation.z = 0.25 * Math.cos(t * 2.4) },
        play(t) {
          breathe(t)
          // Two are served. The third takes a second helping, and is taken by the collar.
          const lift = hold(t, 3.7, 4.4, 6.3, 6.8), bang = hold(t, 0.1, 0.3, 0.8, 1)
          anna.armR.rotation.set(-1.1 + 0.6 * Math.sin(t * 22) * bang - 0.7 * hop(t, 1.1, 1.5) - 0.7 * hop(t, 1.9, 2.3) - 1.75 * lift, 0, -0.35 * hold(t, 1.7, 1.9, 2.4, 2.6)); ladle.visible = t < 3.6 || t > 7
          anna.g.rotation.y = 2.85 + 0.35 * hold(t, 1.6, 1.9, 2.4, 2.7); anna.g.scale.setScalar(0.95 * (1 + 0.12 * lift)); anna.armL.rotation.z = -0.9 * lift
          men.forEach((m, i) => {
            m.g.position.copy(rest[i]); m.g.rotation.set(0, -0.3, 0); m.armL.rotation.x = -1.3; m.legL.rotation.x = m.legR.rotation.x = 0; m.armR.rotation.x = 0
            if (i === 1) { const s = hold(t, 2.8, 3.3, 3.6, 3.8); m.g.position.z += 0.1 * s; m.armR.rotation.x = -1.6 * s; m.g.position.lerp(new T.Vector3(-0.17, 0.44, 0.02), lift); m.g.rotation.z = 0.12 * Math.sin(t * 6) * lift; m.legL.rotation.x = Math.sin(t * 13) * 0.9 * lift; m.legR.rotation.x = -m.legL.rotation.x; m.armL.rotation.x = lerp(-1.3, -0.3, lift) }
            else m.head.rotation.set(-0.35 * lift, 0, 0.12 * Math.sin(t * 14) * hold(t, 4.4, 4.7, 6.4, 7))
          })
          for (const m of [men[0], men[2]]) m.g.position.y = 0.04 * Math.abs(Math.sin(t * 12)) * hold(t, 4.6, 4.9, 6.2, 6.6)
        },
        focus: 0.12, look: [-0.05, 0.3, 0],
      })
    }

    // ---------- the ship on the shore ----------
    {
      const at: P2 = [9, -1.2], wreck = kit.live(root, at[0], -0.05, at[1]); wreck.scale.setScalar(1.25)
      wreck.rotation.y = -2.02 // the bow points up the beach, the rest lies out in the deep
      const plate = (m: string | T.Material, from: number, to: number, p: T.Object3D) => { const n = 7, pos: number[] = [], rib = (i: number) => { const x = lerp(from, to, i / n), w = 0.15 * Math.min(1, (0.75 - x) / 0.6 + 0.02); return [[x, 0.33, w], [x, -0.05, w * 0.4], [x, -0.05, -w * 0.4], [x, 0.33, -w]] as P3[] }; for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) { const a = rib(i), b = rib(i + 1); for (const v of [a[j], b[j], a[j + 1], a[j + 1], b[j], b[j + 1]]) pos.push(...v) } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return kit.mesh(p, g, m) }
      const rust = new T.MeshStandardMaterial({ color: '#8a4f38', roughness: 0.95, side: T.DoubleSide }), bow = kit.live(wreck, 0, 0.02, 0)
      bow.rotation.set(0.42, 0, 0.12)
      plate(rust, 0.05, 0.75, bow); { const deck = new T.BufferGeometry(); deck.setAttribute('position', new T.Float32BufferAttribute([0.2, 0.32, 0.135, 0.74, 0.32, 0, 0.2, 0.32, -0.135], 3)); deck.computeVertexNormals(); kit.mesh(bow, deck, new T.MeshStandardMaterial({ color: '#7d5a4a', roughness: 0.95, side: T.DoubleSide })) } kit.box(bow, '#6b3c2c', 0.1, 0.07, 0.1, 0.34, 0.32, 0); kit.rod(bow, '#6b3c2c', [0.08, 0.3, -0.13], [0.08, 0.31, 0.13], 0.013); kit.rod(bow, '#6b3c2c', [0.6, 0.33, 0], [0.62, 0.52, 0], 0.012)
      // What the camera remembers and the sea does not.
      const ghostly = kit.glass('#dfeaf2', 0.5), ghost = kit.live(wreck, 0.18, 0.05, 0); ghost.scale.x = 0.72; ghostly.side = T.DoubleSide; ghostly.emissive = new T.Color('#9fc3d8'); ghostly.emissiveIntensity = 0.3
      plate(ghostly, -1.3, 0.75, ghost); kit.box(ghost, ghostly, 0.3, 0.3, 0.2, 0.12, 0.33, 0); for (const x of [-0.25, -0.62]) kit.disk(ghost, ghostly, 0.075, 0.3, x, 0.33, 0, 0.065, 12); for (const x of [0.42, -0.9, -1.12]) { kit.box(ghost, ghostly, 0.12, 0.09, 0.12, x, 0.33, 0); kit.rod(ghost, ghostly, [x, 0.4, 0], [x + (x > 0 ? 0.2 : -0.2), 0.43, 0], 0.013) } kit.rod(ghost, ghostly, [0, 0.6, 0], [0, 1, 0], 0.013)
      const bubbles = Array.from({ length: 9 }, () => { const b = kit.live(wreck); kit.ball(b, kit.glass('#ffffff', 0.7), 0.035); return b })
      const divers = [0, 1].map((i) => { const g = kit.live(wreck); kit.ball(g, '#22262e', 0.07); kit.ball(g, i ? '#e0a92e' : '#7cc3e0', 0.04, 0.05, 0.02, 0, 0.03, 0.045); kit.ball(g, kit.lit('#fff6c8'), 0.02, 0.04, 0.09, 0); kit.halo(g, '#fff0b0', 0.8, 0.05, 0.09, 0, { always: true, strength: 0.6 }); return g })
      const gulls = kit.gull(wreck, 0.62, 0.62, 0, 0.5)
      secret('wreck', wreck, {
        seconds: 10, solo: true, // people died here
        cues: [...[0.4, 0.9, 1.5].map((s, i): Cue => [s, () => sound.glide(300 + i * 80, 520 + i * 80, { dur: 0.2, vol: 0.06 })]), [2.2, () => sound.tune('45:3 52:3 57:4', { bpm: 100, voice: 'organ', vol: 0.09 })], [7.8, () => sound.glide(420, 180, { dur: 1.2, vol: 0.05 })]],
        idle(t) { gulls.rotation.y = 0.6 * Math.sin(t * 0.4) },
        play(t) {
          const k = hold(t, 2.2, 3.8, 7, 8.6)
          ghost.visible = k > 0.01; ghostly.opacity = 0.62 * k; ghost.position.y = 0.05 - 0.25 * (1 - k); ghost.rotation.x = 0.42 * (1 - k)
          bow.visible = true
          bubbles.forEach((b, i) => { const u = (t * 0.8 + dice(i)) % 1; b.visible = t > 0.2 && t < 9.4; b.position.set(-0.3 - dice(i, 2) * 1, 0.02 + u * 0.06, (dice(i, 5) - 0.5) * 0.5); b.scale.setScalar(Math.max(0.05, Math.sin(u * Math.PI))) })
          divers.forEach((d, i) => { const h = hold(t, 0.2 + i * 0.4, 1 + i * 0.4, 8.6, 9.6); d.visible = h > 0.01; d.position.set(-0.2 - 0.85 * ramp(t, 1, 7) + i * 0.25, -0.14 + 0.2 * h, (i ? 0.36 : -0.36)); d.rotation.y = i ? Math.PI / 2 : -Math.PI / 2 })
          gulls.position.y = 0.62 + 0.5 * hold(t, 2.2, 2.7, 8.6, 9.6); gulls.flap(t > 2.2 && t < 9.6 ? t * 16 : 0)
        },
        focus: 0.13, look: [-0.25, 0.25, 0],
      })
    }

    // ---------- planes on the lake ----------
    {
      const L = kit.live(root, lake.x, lake.y, lake.z), pool = kit.group(root, lake.x, lake.y, lake.z)
      kit.disk(pool, '#a9ad8f', lake.r + 0.12, 0.05, 0, -0.05, 0, lake.r + 0.07, 30); kit.disk(pool, kit.water('#24617a', '#6fb3bd'), lake.r, 0.03, 0, -0.02, 0, lake.r, 30)
      // Three dark crosses on the bottom.
      const berth: [number, number, number][] = [[-0.42, -0.3, 0.5], [0.45, -0.12, 2.3], [-0.05, 0.5, -0.5]], deep = new T.MeshBasicMaterial({ color: '#12384a', transparent: true, opacity: 0.75, depthWrite: false })
      const shades = berth.map(([x, z, a], i) => { const g = kit.live(L, x, 0.016 + i * 0.001, z); g.rotation.y = a; kit.box(g, deep, 0.7, 0.002, 0.09); kit.box(g, deep, 0.15, 0.002, 0.8, 0.09, 0.001, 0); kit.box(g, deep, 0.08, 0.002, 0.28, -0.32, 0.001, 0); return g })
      const ice = kit.live(L, 0, 0.022, 0); kit.disk(ice, '#eef6fa', lake.r, 0.015, 0, 0, 0, lake.r, 30)
      const cracks = kit.live(ice, 0, 0.018, 0); for (let i = 0; i < 7; i++) { const a = i * 0.9; kit.path(cracks, '#5f9db3', [[0.05 * Math.cos(a), 0.05 * Math.sin(a)], [0.4 * Math.cos(a + 0.2), 0.4 * Math.sin(a + 0.2)], [0.98 * Math.cos(a), 0.98 * Math.sin(a)]], 0.03, { y: 0 }) }
      const planes = berth.map(() => junkers(kit, L)), crew = doll(L, 0, 0, 0, '#5c6470', 0.42), wave = kit.live(L, 0, 0.03, 0); kit.ring(wave, '#d9f0f2', 0.3, 0.012).rotation.x = Math.PI / 2
      secret('planes', L, {
        seconds: 12,
        cues: [[0.2, () => sound.tune('84:.5 88:.5 91', { bpm: 240, voice: 'glass', vol: 0.06 })], ...[1, 1.7, 2.4].flatMap((s): Cue[] => [[s, () => sound.glide(150, 90, { dur: 1.1, vol: 0.09, type: 'sawtooth' })], [s + 1, () => sound.hiss({ from: 2400, to: 900, dur: 0.5, vol: 0.12 })]]), [5, () => sound.glide(60, 130, { dur: 1.2, vol: 0.09, type: 'sawtooth' })], [6.2, () => sound.glide(130, 50, { dur: 0.7, vol: 0.08, type: 'sawtooth' })], ...[7.2, 7.8, 8.2].map((s): Cue => [s, () => sound.note(90, { voice: 'wood', vol: 0.18 })]), [8.8, () => sound.glide(300, 80, { dur: 1.6, vol: 0.07 })], [9.6, () => { sound.hiss({ from: 600, to: 250, dur: 1, vol: 0.1 }); sparks.burst([lake.x, lake.y + 0.1, lake.z], { n: 16, colors: ['#ffffff', '#9fd6e0'], up: 0.8, speed: 0.8 }) }]],
        idle() { ice.visible = false },
        play(t) {
          const winter = hold(t, 0.05, 0.9, 8.6, 9.6)
          show(ice, winter); ice.scale.set(Math.max(0.01, winter), 1, Math.max(0.01, winter)); cracks.visible = t > 7.2; cracks.scale.setScalar(0.2 + 0.8 * ramp(t, 7.2, 8.4))
          shades.forEach((s) => (s.visible = t === 0 || t < 0.5 || t > 10))
          planes.forEach(({ g, props }, i) => {
            const [x, z, a] = berth[i], k = ramp(t, 0.9 + i * 0.7, 2.6 + i * 0.7), sink = ramp(t, 8.6 + i * 0.25, 10.3 + i * 0.25), try1 = i === 1 ? hold(t, 5, 5.8, 6.1, 6.6) : 0, d = (1 - k) * 3.4
            g.visible = t > 0.9 + i * 0.7 && sink < 0.98
            g.position.set(x - Math.cos(a) * (d - 0.16 * try1), 0.04 + 1.5 * (1 - k) ** 1.6 + 0.015 * Math.sin(t * 40) * try1 - 0.42 * sink, z + Math.sin(a) * (d - 0.16 * try1)); g.rotation.set(0.3 * sink, a, -0.14 * (1 - k) + 0.12 * (1 - sink) * (k === 1 ? 1 : k) - 0.5 * sink, 'YXZ')
            g.scale.setScalar(0.8)
            for (const p of props) p.rotation.x = t * 30 * (k < 1 || try1 > 0 ? 1 : 0)
          })
          show(crew, hold(t, 4.2, 4.5, 8.3, 8.6), 0.42); crew.position.set(lerp(0.1, -0.7, ramp(t, 7.3, 8.5)), 0.04 + 0.05 * Math.abs(Math.sin(t * 9)) * hold(t, 6.6, 6.9, 8.4, 8.6), lerp(0.05, 0.85, ramp(t, 7.3, 8.5))); crew.rotation.y = -0.8
          wave.visible = t > 9.4 && t < 11.6; wave.scale.setScalar(0.4 + 2.4 * part(t, 9.4, 11.6)); wave.scale.y = 1
        },
        focus: 0.15, look: [0, 0.2, 0], photo: 5.6,
      })
    }

    // ---------- the queen who is not to be woken ----------
    {
      const at: P2 = [1.6, 9.1], queen = kit.live(root, at[0], height(...at) - 0.12, at[1])
      queen.rotation.y = 0.72; queen.scale.set(1.25, 1.2, 1.25) // across the view from the town, head to the left
      const head = kit.live(queen), bust = kit.live(queen), gown = kit.live(queen)
      sleeper(kit, head, bust, gown)
      const hands = kit.live(queen, 0.12, 0.74, 0); for (const s of [-1, 1]) { const h = kit.ball(hands, '#d3cdc4', 0.12, 0, 0.02 + s * 0.015, s * 0.05, 0.055, 0.1); h.rotation.y = s * 0.5 }
      const breath = Array.from({ length: 4 }, () => { const s = kit.live(queen); kit.ball(s, kit.glass('#ffffff', 0.8), 0.13); kit.ball(s, kit.glass('#ffffff', 0.8), 0.09, 0.11, 0.05, 0); return s })
      const zed = [0, 1, 2].map(() => { const g = kit.live(queen), z = kit.group(g); z.rotation.y = Math.PI; for (const [a, b] of [[[-0.11, 0.24, 0], [0.11, 0.24, 0]], [[0.11, 0.24, 0], [-0.11, 0, 0]], [[-0.11, 0, 0], [0.11, 0, 0]]] as [P3, P3][]) kit.rod(z, '#ffffff', a, b, 0.026); return g })
      const snow = Array.from({ length: 12 }, () => { const s = kit.live(queen); kit.ball(s, '#ffffff', 0.07); return s })
      const birds = [0, 1, 2].map((i) => kit.gull(queen, 0.3 - i * 0.2, 1.25, -0.1 + 0.1 * i, 0.55, '#4a4f58'))
      secret('queen', queen, {
        seconds: 11,
        cues: [...[0.4, 2.6].flatMap((s): Cue[] => [[s, () => sound.glide(70, 110, { dur: 1, vol: 0.12, type: 'triangle' })], [s + 1.1, () => sound.hiss({ from: 900, to: 400, dur: 0.9, vol: 0.09 })]]), [5, () => sound.glide(220, 330, { dur: 0.35, vol: 0.08, type: 'triangle' })], [5.6, () => { sound.glide(120, 60, { dur: 1.2, vol: 0.12, type: 'triangle' }); sound.hiss({ from: 300, to: 160, dur: 1.4, vol: 0.14 }) }], [7.6, () => sound.tune('72:1.5 69:1.5 65:2', { bpm: 130, voice: 'glass', vol: 0.07 })]],
        idle(t) { head.rotation.set(-0.3, 0, 0); bust.scale.y = 1 + 0.02 * Math.sin(t * 0.9); hands.position.y = 0.74 + 0.02 * Math.sin(t * 0.9); zed.forEach((z) => (z.visible = false)); birds.forEach((b) => (b.visible = true)) },
        play(t) {
          const on = hold(t, 0.1, 0.4, 10.3, 10.9), k = Math.sin((t - 0.35) * TAU / 2.2 - 0.6) * on, turn = hold(t, 5, 5.7, 7.4, 8.4)
          bust.scale.y = 1 + 0.12 * k; hands.position.y = 0.74 + 0.09 * k; hands.rotation.z = 0.1 * k
          head.rotation.set(-0.3 - 0.35 * turn, 0, 0.05 * k - 0.05 * turn); head.position.y = 0.04 * k
          gown.rotation.x = 0.09 * Math.sin(t * 9) * hold(t, 5.4, 5.7, 6.2, 6.8)
          breath.forEach((s, i) => { const u = part((t - 1.4 - i * 0.12 + 2.2) % 2.2, 0, 1.4); s.visible = t > 1.4 && t < 10 && turn < 0.2 && u < 1; s.position.set(1.12 + 0.08 * i, 0.95 + u * 0.9, -0.05 - 0.2 * u); s.scale.setScalar(0.4 + 1.1 * Math.sin(u * Math.PI)) })
          snow.forEach((s, i) => { const u = part(t, 5.6 + dice(i) * 0.6, 7 + dice(i) * 0.6); s.visible = u > 0 && u < 1; s.position.set(-2 + dice(i, 3) * 3, 0.9 * (1 - u) + 0.1, -0.2 - u * 0.85) })
          zed.forEach((z, i) => { const u = (t * 0.45 + i / 3) % 1; show(z, t > 0.6 && t < 10.2 && turn < 0.2 ? Math.sin(u * Math.PI) : 0, 1.1); z.position.set(1.7 - 0.7 * u, 1.35 + u * 1.2, 0) })
          birds.forEach((b, i) => { const f = hold(t, 5.1 + i * 0.1, 5.9, 8.4, 9.8); b.position.set(0.3 - i * 0.2 + 0.7 * f * Math.sin(t * 2 + i * 2), 1.25 + 0.09 * k + 0.9 * f, -0.1 + 0.1 * i + 0.6 * f * Math.cos(t * 2 + i * 2)); b.rotation.y = f * (t * 2 + i); b.flap(f > 0.02 ? t * 20 + i : 0) })
        },
        focus: 0.2, look: [-0.2, 0.8, 0],
      })
    }

    // ---------- the lobster of Tysfjorden ----------
    {
      const S: P2 = [-13.2, 2.4], rock = kit.live(root, S[0], 0, S[1]); rock.rotation.y = -1.97 // towards the start view
      kit.ball(rock, '#8d9298', 0.95, 0, -0.06, 0, 0.3, 0.75); kit.ball(rock, '#9da2a6', 0.6, 0.75, -0.05, -0.1, 0.27, 0.55); kit.ball(rock, '#7f858b', 0.4, -0.85, -0.05, 0.2, 0.2); kit.ball(rock, '#6f8f4e', 0.3, -0.5, 0.17, -0.35, 0.06); for (const [x, z] of [[0.5, 0.62], [-0.55, 0.6], [1.15, 0.2]]) kit.ball(rock, '#5d6b2f', 0.13, x, 0.03, z, 0.05)
      const BLUE = '#23406f', PALE = '#4d74ad', INK = '#1c1b20'
      /** A pair of pincers that opens and shuts. */
      const claw = (p: T.Object3D, c: string, d: string, k: number) => { const g = kit.live(p); g.scale.setScalar(k); kit.ball(g, c, 0.15, 0, 0.13, 0, 0.2, 0.075); kit.cone(g, d, 0.075, 0.24, 0.055, 0.24, 0, 8); const thumb = kit.live(g, -0.07, 0.2, 0); kit.cone(thumb, d, 0.05, 0.22, -0.02, 0, 0, 8); return Object.assign(g, { thumb }) }
      const beast = kit.live(rock, -0.25, 0.25, 0.1); beast.scale.setScalar(1.25)
      kit.ball(beast, BLUE, 0.17, 0, 0.2, 0, 0.27, 0.15); kit.ball(beast, PALE, 0.12, 0, 0.15, 0.07, 0.2, 0.1); for (let i = 0; i < 4; i++) kit.ball(beast, i % 2 ? PALE : BLUE, 0.13 - 0.015 * i, 0, 0.06 - 0.015 * i, -0.12 - 0.12 * i, 0.075, 0.09); for (const u of [-1, 0, 1]) kit.ball(beast, BLUE, 0.075, u * 0.1, 0.02, -0.6, 0.03, 0.11)
      for (const u of [-1, 1]) for (let i = 0; i < 3; i++) kit.tube(beast, PALE, [[u * 0.1, 0.1 + i * 0.03, 0.02], [u * 0.25, 0.14 + i * 0.03, 0.05 - i * 0.05], [u * 0.33, -0.03, 0.08 - i * 0.09]], 0.018)
      const face = kit.live(beast, 0, 0.43, 0.04); kit.ball(face, BLUE, 0.1, 0, 0, 0, 0.09, 0.1); for (const u of [-1, 1]) { kit.ball(face, '#fff6df', 0.042, u * 0.06, 0.08, 0.06); kit.ball(face, INK, 0.021, u * 0.06, 0.085, 0.098) }
      const feel = [-1, 1].map((u) => { const g = kit.live(face, u * 0.04, 0.04, 0.05); kit.tube(g, '#b8443a', [[0, 0, 0], [u * 0.16, 0.24, 0.1], [u * 0.42, 0.36, 0.06]], 0.011); return g })
      const arms = [-1, 1].map((u) => { const a = kit.live(beast, u * 0.13, 0.32, 0.05); kit.rod(a, PALE, [0, 0, 0], [u * 0.17, 0.05, 0.05], 0.035); const c = claw(a, BLUE, PALE, u < 0 ? 1.45 : 0.75); c.position.set(u * 0.2, 0.06, 0.06); return Object.assign(a, { c }) }), [fat, slim] = arms
      // The shield, silver with a black lobster, and the clerk who has rules to follow.
      const shield = kit.live(rock, 0.42, 0.2, -0.5); kit.cut(shield, '#33405a', [[-0.5, 1.25], [0.5, 1.25], [0.5, 0.5], [0.3, 0.17], [0, 0], [-0.3, 0.17], [-0.5, 0.5]], 0.07); kit.cut(shield, '#e3e8ec', [[-0.44, 1.19], [0.44, 1.19], [0.44, 0.52], [0.26, 0.22], [0, 0.07], [-0.26, 0.22], [-0.44, 0.52]], 0.1)
      const arms2 = kit.live(shield, 0, 0, 0.065); kit.ball(arms2, INK, 0.12, 0, 0.5, 0, 0.25, 0.02); kit.ball(arms2, INK, 0.08, 0, 0.74, 0, 0.08, 0.02); for (const u of [-1, 1]) { kit.tube(arms2, INK, [[u * 0.08, 0.62, 0], [u * 0.24, 0.66, 0], [u * 0.25, 0.76, 0]], 0.02); for (let i = 0; i < 3; i++) kit.rod(arms2, INK, [u * 0.08, 0.5 - i * 0.09, 0], [u * 0.25, 0.44 - i * 0.09, 0], 0.013); kit.tube(arms2, INK, [[u * 0.03, 0.8, 0], [u * 0.08, 0.98, 0], [u * 0.2, 1.1, 0]], 0.009) }
      const drawn = [-1, 1].map((u) => { const c = claw(arms2, INK, INK, 0.8); c.position.set(u * 0.25, 0.74, 0); return c })
      const clerk = kit.person(rock, 1.15, 0.17, 0.05, { coat: '#3b4152', trousers: '#2b2f3c', hair: '#8f8a80', size: 1.35, turn: -0.5 }); kit.box(clerk.g, '#ffffff', 0.05, 0.11, 0.02, 0, 0.24, 0.085); for (const u of [-1, 1]) kit.ring(clerk.head, '#2b2430', 0.026, 0.006, u * 0.034, 0.072, 0.085)
      const tie = kit.live(clerk.g, 0, 0.33, 0.1); kit.box(tie, '#c8372d', 0.035, 0.15, 0.014, 0, -0.15, 0)
      const ruler = kit.live(clerk.armR, 0.03, -0.15, 0); kit.box(ruler, '#e9b93c', 0.035, 0.42, 0.012, 0, -0.36, 0); for (let i = 0; i < 5; i++) kit.box(ruler, '#33251d', 0.037, 0.008, 0.014, 0, -0.32 + i * 0.075, 0)
      const snip = (t: number, at: number) => hold(t, at, at + 0.1, at + 0.12, at + 0.22), clack = () => { sound.note(50, { voice: 'wood', vol: 0.3, dur: 0.1 }); sound.note(74, { voice: 'wood', vol: 0.12, dur: 0.06 }) }
      const rest = (t: number) => { feel.forEach((g, i) => (g.rotation.z = 0.14 * Math.sin(t * 2.3 + i * 2))); beast.position.y = 0.25 + 0.012 * Math.sin(t * 2) }
      secret('lobster', rock, {
        seconds: 11.5,
        cues: [[0.72, clack], [1.17, clack], [2, () => sound.glide(160, 320, { dur: 0.4, vol: 0.1 })], [3, () => sound.tune('60:.5 60:.5 59', { bpm: 200, voice: 'wood' })], [4.75, () => { sound.note(38, { voice: 'wood', vol: 0.4 }); sound.hiss({ from: 900, to: 300, dur: 0.2, vol: 0.15 }) }], [5, () => sound.tune('67:.5 72', { bpm: 220, voice: 'brass', vol: 0.07 })], [8.55, clack], [8.7, () => sound.glide(500, 1100, { dur: 0.3, vol: 0.07 })], [9.6, () => sound.tune('72:.5 71:.5 67', { bpm: 230, voice: 'glass' })]],
        idle(t) {
          rest(t); fat.rotation.z = 0.12 + 0.16 * Math.sin(t * 1.6); slim.rotation.z = -0.05; face.rotation.y = 0.3 * Math.sin(t * 0.7); fat.c.thumb.rotation.z = 0.5 * (Math.sin(t * 1.6) > 0.8 ? 1 : 0.3); slim.c.thumb.rotation.z = 0.2
          show(shield, 0); show(clerk.g, 0)
        },
        play(t) {
          rest(t)
          const up = pop(part(t, 1.9, 2.4)) * (1 - part(t, 10.8, 11.2)), cut = snip(t, 8.45), gaze = hold(t, 5.6, 5.9, 7.6, 7.9), jump = hop(t, 8.6, 9)
          show(shield, up); shield.rotation.z = 0.05 * Math.sin(t * 22) * hold(t, 4.7, 4.75, 4.9, 5.2)
          show(clerk.g, pop(part(t, 1.4, 1.8)) * (1 - part(t, 10.8, 11.2)), 1.35); clerk.g.position.y = 0.17 + 0.25 * jump; clerk.g.position.x = lerp(1.15, 0.72, hold(t, 7.7, 8.2, 8.7, 9.1)); clerk.g.rotation.y = -0.5 - 1.6 * hold(t, 2.4, 2.7, 5, 5.4) - 0.6 * hold(t, 7.7, 8.1, 9.1, 9.5)
          clerk.armR.rotation.x = -2.1 * hold(t, 2.5, 2.8, 5, 5.3) + 0.5 * hop(t, 4.5, 4.9); clerk.head.rotation.y = 0.45 * hold(t, 3, 3.1, 3.9, 4) * Math.sin(t * 14); clerk.armL.rotation.z = -2.5 * hold(t, 8.6, 8.8, 9.6, 10)
          ruler.visible = t < 5.4; tie.scale.y = t > 8.55 && t < 10.9 ? 0.3 : 1
          // Nature has one fat claw. The rules do not.
          drawn[0].scale.setScalar(0.8 + 0.4 * (1 - pop(part(t, 4.75, 5.05)))); drawn[1].scale.setScalar(0.8 - 0.35 * (1 - pop(part(t, 4.75, 5.05)))); drawn.forEach((c) => (c.scale.z = 0.15))
          fat.rotation.z = -0.35 * hold(t, 0.3, 0.6, 1.5, 1.8) - 0.3 * hold(t, 5.6, 5.9, 6.6, 6.9) - 0.15 * hold(t, 9.4, 9.7, 10.4, 10.8); slim.rotation.z = 0.35 * hold(t, 0.4, 0.7, 1.5, 1.8) + 0.5 * hold(t, 6.6, 6.9, 7.6, 7.9) + 0.9 * hold(t, 8.05, 8.4, 8.7, 9)
          fat.c.thumb.rotation.z = 0.6 * (hold(t, 0.4, 0.6, 0.68, 0.74) + hold(t, 0.85, 1, 1.12, 1.18)); slim.c.thumb.rotation.z = 0.7 * hold(t, 8, 8.3, 8.48, 8.55) + 0.3 * cut
          face.rotation.set(0.15 * gaze, -0.55 * hold(t, 5.7, 5.9, 6.5, 6.8) + 0.55 * hold(t, 6.6, 6.9, 7.5, 7.8) + 0.7 * hold(t, 2.4, 2.8, 4.9, 5.3), 0)
          beast.rotation.y = 0.45 * hold(t, 7.8, 8.2, 9, 9.4); beast.position.x = -0.25 + 0.3 * hold(t, 7.8, 8.2, 9, 9.4)
        },
        focus: 0.17, look: [0.25, 0.65, 0], photo: 5.3,
      })
    }

    // ---------- the narrowest part of Norway ----------
    {
      const A = new T.Vector3(-6.2, G + 0.06, 13.3), B = new T.Vector3(-4.8, 0, 14.55); B.y = height(B.x, B.z)
      const strip = kit.live(root, ...A.toArray()), D = B.clone().sub(A), far = Math.hypot(D.x, D.z), yaw = Math.atan2(D.x, D.z)
      const stone = kit.group(root, ...B.toArray()); kit.ball(stone, '#9a9ea3', 0.2, 0, 0, 0, 0.1); kit.ball(stone, '#8b9096', 0.14, 0, 0.1, 0, 0.09); kit.box(stone, '#f0c52e', 0.13, 0.3, 0.13, 0, 0.14, 0)
      kit.house(root, '#b8443a', -5.5, 13.2, { w: 0.26, d: 0.32, h: 0.22, y: height(-5.5, 13.2) - 0.02, turn: 0.4, roof: '#6f8a55' })
      kit.flag(strip, -0.3, -0.06, 0.05, { h: 0.6 }); kit.flag(strip, D.x + 0.28, D.y - 0.03, D.z + 0.05, { h: 0.6, field: '#1f5fa8', edge: '#f0c52e', cross: '#f0c52e' })
      const man = kit.person(strip, 0, 0, 0, { coat: '#e4553d', hat: '#e4553d', size: 0.85, turn: yaw }), east = height(A.x + D.x * 1.16, A.z + D.z * 1.14) - A.y + 0.04, swede = kit.person(strip, D.x * 1.16, east, D.z * 1.14, { coat: '#1f5fa8', hat: '#f0c52e', size: 0.8, turn: yaw + Math.PI })
      const reel = kit.live(strip, 0, 0.12, 0); kit.disk(reel, '#e9b93c', 0.06, 0.05, 0, -0.02, 0)
      const tape = kit.live(strip, 0, 0.1, 0); kit.box(tape, '#ffd94a', 0.05, 0.008, 1, 0, 0, 0.5); for (let i = 1; i < 10; i++) kit.box(tape, '#33251d', 0.05, 0.01, 0.012, 0, 0, i / 10); tape.rotation.set(-Math.atan2(D.y, far), yaw, 0, 'YXZ')
      const board = kit.live(strip, D.x / 2, D.y / 2 + 0.75, D.z / 2); board.rotation.y = -0.25; for (const s of [0, 1]) kit.sign(board, '6.3 km', 0.26, 0, 0, s * -0.01, { bg: '#ffd94a' }).rotation.y = s * Math.PI; const mug = kit.live(swede.armR, 0.03, -0.17, 0.03); kit.disk(mug, '#ffffff', 0.035, 0.06)
      secret('border', strip, {
        seconds: 9,
        cues: [[0.3, () => sound.hiss({ from: 900, to: 500, dur: 0.3, vol: 0.1 })], ...Array.from({ length: 9 }, (_, i): Cue => [1 + i * 0.36, () => sound.note(60 + i, { voice: 'wood', vol: 0.1 })]), [4.6, () => sound.tune('72:.5 79', { bpm: 240, voice: 'glass' })], [5.6, () => sound.tune('64:.5 67:.5 72', { bpm: 200, voice: 'brass', vol: 0.07 })], [7.4, () => sound.hiss({ from: 2400, to: 3400, dur: 0.8, vol: 0.08 })]],
        idle(t) { man.head.rotation.y = 0.4 * Math.sin(t * 0.6); swede.armR.rotation.x = -1.2 - 0.3 * Math.sin(t * 0.8) },
        play(t) {
          const k = ramp(t, 0.9, 4.3) * (1 - ramp(t, 7.3, 8.6)), step = hold(t, 0.9, 1.1, 4.1, 4.3) + hold(t, 7.3, 7.5, 8.4, 8.6)
          man.g.position.set(D.x * k * 0.93, D.y * k, D.z * k * 0.93); man.walk(t * 13, 0.8 * step); man.armL.rotation.x = -1.2 * hold(t, 0.4, 0.7, 7.2, 8.8); man.g.rotation.y = yaw + Math.PI * hold(t, 7.1, 7.4, 8.5, 8.95)
          if (t < 0.9) man.legR.rotation.x = 0.8 * hop(t, 0.1, 0.8)
          man.armR.rotation.x += -2.4 * hold(t, 4.6, 4.9, 5.4, 5.7) - 1.3 * hold(t, 5.6, 5.9, 6.9, 7.2)
          tape.visible = k > 0.02; tape.scale.z = Math.max(0.01, Math.hypot(far, D.y) * k * 0.93); reel.visible = t > 0.4 && t < 8.8
          show(board, pop(part(t, 4.5, 4.9)) * (1 - ramp(t, 7, 7.4)))
          swede.armR.rotation.x = -1.2 - 0.3 * hold(t, 5.4, 5.8, 6.8, 7.2); swede.g.position.y = east + 0.07 * hop(t, 4.6, 5)
        },
        // From the side, like a ruler: salt water on the left, Sweden on the right.
        walk: [[0, 70, 32], [0.6, 70, 32], [5, 100, 32]],
        focus: 0.14, look: [D.x / 2, 0.25, D.z / 2], photo: 5.2,
      })
    }

    // ---------- the engines that went to Wales ----------
    {
      const S: P2 = [0.3, 2.2], quay = kit.live(root, S[0], G, S[1]), dirOut = 0.35
      kit.box(root, '#9a7a58', 0.95, 0.06, 0.5, S[0], G - 0.02, S[1] + 0.22).rotation.y = -dirOut; for (const x of [-0.35, 0.05, 0.42]) kit.rod(root, '#5d4636', [S[0] + x, -0.05, S[1] + 0.4 + x * 0.36], [S[0] + x, G, S[1] + 0.4 + x * 0.36], 0.03)
      const loco = kit.live(quay, 0, 0.05, 0.12), wheels: T.Object3D[] = []
      kit.box(loco, '#2b2d33', 0.62, 0.05, 0.17, 0, 0.05, 0); const boiler = kit.disk(loco, '#2f6b45', 0.082, 0.42, -0.12, 0.17, 0, 0.082, 14); boiler.rotation.z = -Math.PI / 2; kit.box(loco, '#2f6b45', 0.17, 0.2, 0.18, -0.2, 0.09, 0); kit.box(loco, '#23402f', 0.21, 0.025, 0.21, -0.2, 0.29, 0); kit.disk(loco, '#22242a', 0.03, 0.12, 0.23, 0.24, 0, 0.04, 10); kit.ball(loco, '#e2b04a', 0.035, 0.06, 0.26, 0); kit.box(loco, '#b8443a', 0.02, 0.05, 0.2, 0.31, 0.05, 0)
      for (const x of [-0.21, -0.07, 0.07, 0.21]) for (const s of [-1, 1]) { const w = kit.live(loco, x, 0.055, s * 0.09); kit.disk(w, '#b8443a', 0.055, 0.02, 0, -0.01, 0, 0.055, 12); kit.box(w, '#e2b04a', 0.09, 0.024, 0.014, 0, -0.012, 0); w.rotation.x = Math.PI / 2; wheels.push(w) }
      const bailiff = kit.person(quay, 0.52, 0.02, -0.12, { coat: '#27304a', trousers: '#1f2430', size: 0.72, turn: -1.2 }); kit.disk(bailiff.head, '#1f2430', 0.11, 0.015, 0, 0.12, 0); kit.disk(bailiff.head, '#1f2430', 0.075, 0.1, 0, 0.125, 0)
      const paper = kit.live(bailiff.armR, 0.03, -0.17, 0.04); kit.box(paper, '#fff6df', 0.11, 0.15, 0.008, 0, -0.05, 0.02); kit.ball(paper, '#c22a3a', 0.016, 0.02, -0.02, 0.028)
      const chain = kit.live(quay, 0, 0.05, 0.12); for (const s of [-1, 1]) for (let i = 0; i < 8; i++) { const l = kit.ring(chain, '#c9ced3', 0.026, 0.008, -0.25 + i * 0.07, 0.07 + 0.17 * (i / 7), s * 0.115); l.rotation.y = i % 2 ? 0.9 : 0 } const lock = kit.live(chain, 0.27, 0.27, -0.12); kit.box(lock, '#e2b04a', 0.07, 0.07, 0.03)
      const barge = kit.live(quay, 0, -G, 1.05), hull = kit.boat(barge, 0, 0, { len: 1.35, color: '#6d4a33', cabin: '', turn: 0 }); hull.position.y = 0.02
      kit.disk(barge, '#26282e', 0.05, 0.4, -0.5, 0.1, 0); kit.box(barge, '#f0e6d2', 0.16, 0.14, 0.18, -0.5, 0.14, 0); kit.rod(barge, '#8a6a48', [0.55, 0.1, 0], [0.55, 0.85, 0], 0.016); kit.box(barge, '#ffffff', 0.27, 0.09, 0.01, 0.42, 0.75, 0); kit.box(barge, '#2f8f4a', 0.27, 0.09, 0.01, 0.42, 0.66, 0); kit.box(barge, '#c22a3a', 0.1, 0.05, 0.014, 0.42, 0.725, 0)
      const names = ['VICTORIAHAVN', 'NARVIK'].map((s, i) => { const g = kit.live(quay, 0.05, 0.62, -0.55); g.rotation.y = -2; kit.sign(g, s, i ? 0.17 : 0.13, 0, 0, 0.012); kit.box(g, '#8a6a48', i ? 0.68 : 0.95, i ? 0.2 : 0.16, 0.014, 0, i ? -0.1 : -0.08, 0); return g }); for (const s of [-0.3, 0.3]) kit.rod(quay, '#8a6a48', [0.05 + s * 0.4, 0, -0.55 - s * 0.9], [0.05 + s * 0.4, 0.64, -0.55 - s * 0.9], 0.016)
      const puffs = [0, 1, 2, 3].map(() => { const g = kit.live(quay); kit.ball(g, kit.glass('#ffffff', 0.75), 0.07); return g }), away = way([[0, 0, 1.05], [-1.1, 0, 1.38], [-2.6, 0, 1.42], [-4.4, 0, 0.8], [-7, 0, -1]])
      secret('engines', quay, {
        seconds: 13,
        cues: [...[0.2, 0.6, 1, 1.4].map((s): Cue => [s, () => sound.hiss({ from: 900, to: 500, dur: 0.25, vol: 0.12 })]), [2, () => sound.tune('55:.5 55:.5 51', { bpm: 200, voice: 'brass', vol: 0.09 })], [2.9, () => sound.hiss({ from: 4000, to: 2500, dur: 0.5, vol: 0.1 })], [3.4, () => sound.note(84, { voice: 'wood', vol: 0.18 })], [4.4, () => sound.glide(140, 280, { dur: 1, vol: 0.05, type: 'triangle' })], [6.3, () => sound.note(40, { voice: 'wood', vol: 0.22 })], [7, () => sound.note(50, { voice: 'brass', dur: 0.8, vol: 0.14 })], [7.6, () => sound.tune('60:1 62:.5 64:1 60:.5 62:.5 64:.5 65:1.5', { bpm: 190, voice: 'organ', vol: 0.08 })], [10.6, () => sound.note(62, { voice: 'wood', vol: 0.18 })], [11, () => sound.tune('67:.5 72', { bpm: 190, voice: 'glass' })]],
        idle(t) { bailiff.g.rotation.y = -1.2 + 0.25 * Math.sin(t * 0.7) },
        play(t) {
          const run = t < 2 ? 0.07 * Math.sin(t * 3.1) : 0, up = ramp(t, 4.3, 5.4), over = ramp(t, 5, 6), dn = ramp(t, 5.8, 6.3), sail = ramp(t, 6.9, 10.6), aboard = t > 6.3
          walk(barge, away, sail); barge.position.y = -G - 0.02 * Math.sin(t * 2); barge.rotation.y = sail > 0 ? lerp(0, barge.rotation.y + Math.PI / 2, 0) + Math.PI * ramp(sail, 0, 0.2) + 0.3 * ramp(sail, 0.5, 1) : 0
          barge.visible = t > 3.4 && t < 10.7
          if (!aboard) { loco.position.set(run, 0.05 + 0.6 * up - 0.62 * dn - 0.0 * over, 0.12 + 0.93 * over); loco.rotation.set(0.06 * Math.sin(t * 5) * up * (1 - dn), 0, 0) } else { loco.position.copy(barge.position); loco.position.y += 0.16; loco.rotation.set(0, barge.rotation.y, 0) }
          loco.visible = t < 10.7 || t > 12.2; if (t > 12.2) { loco.position.set(0, 0.05 + 0.4 * (1 - ramp(t, 12.2, 12.8)), 0.12); loco.rotation.y = 0 }
          for (const w of wheels) w.rotation.y = t < 2 ? -run * 16 : 0
          chain.visible = t > 2.7 && t < 4.4; lock.scale.setScalar(1 + 0.5 * boing(t, 3.4, 18, 5))
          puffs.forEach((p, i) => { const k = (t * 1.3 + i / 4) % 1, ship = t > 6.8; p.visible = (t > 0.1 && t < 2.2) || (ship && t < 10.5); const o = ship ? barge.position : loco.position, c = ship ? -0.5 * Math.cos(barge.rotation.y) : 0.23; p.position.set(o.x + c, o.y + (ship ? 0.55 : 0.4) + k * 0.5, o.z); p.scale.setScalar(0.5 + k) })
          bailiff.armR.rotation.x = -2.4 * hold(t, 1.6, 2, 3.8, 4.2); bailiff.armL.rotation.x = -2.5 * hold(t, 7, 7.3, 9, 9.4); bailiff.armL.rotation.z = 0.35 * Math.sin(t * 9) * hold(t, 7, 7.3, 9, 9.4); bailiff.g.rotation.y = -1.2 + 0.9 * hold(t, 4.3, 4.8, 9.6, 10.2)
          // Years later a town gets its railway after all, and its own name.
          const flip = hold(t, 10.3, 10.8, 12.3, 12.9); names[0].rotation.x = 1.5 * flip; names[0].visible = flip < 0.9; names[1].visible = flip > 0.5; names[1].scale.y = pop(part(flip, 0.5, 1)) || 0.01
        },
        focus: 0.13, look: [-0.05, 0.25, 0.4], photo: 6.6,
      })
    }

    // ---------- northern lights, most nights ----------
    {
      const sky = kit.live(root), glow = new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, fog: false })
      const veils = [0, 1, 2].map((v) => {
        const n = 60, pos: number[] = [], col: number[] = [], ix: number[] = [], green = new T.Color(['#2fd58a', '#38c9a0', '#58c070'][v]), top = new T.Color('#6a3f9a')
        for (let i = 0; i <= n; i++) {
          const k = i / n, a = lerp(-0.8, 1.6, k), r = 21 + v * 2 + 1.3 * Math.sin(k * 9 + v * 2), x = Math.cos(a) * r, z = Math.sin(a) * r, h = 2.6 + 1.1 * Math.sin(k * 14 + v), edge = Math.sin(k * Math.PI) * (0.65 + 0.35 * Math.sin(k * 31 + v * 4))
          for (const [y, c, s] of [[2.6 + v * 0.8, green, 0.75], [2.6 + v * 0.8 + h * 0.4, green, 0.4], [2.6 + v * 0.8 + h, top, 0]] as [number, T.Color, number][]) { pos.push(x, y + 0.4 * Math.sin(k * 6 + v), z); col.push(c.r * s * edge, c.g * s * edge, c.b * s * edge) }
          if (i < n) for (const q of [0, 1]) { const o = i * 3 + q; ix.push(o, o + 3, o + 1, o + 1, o + 3, o + 4) }
        }
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.setIndex(ix); g.computeVertexNormals()
        const o = kit.live(sky), m = kit.mesh(o, g, glow); m.userData.ghost = m.userData.keep = true
        return o
      })
      every((t) => { const k = night(); sky.visible = k > 0.05; glow.opacity = k * (0.8 + 0.2 * Math.sin(t * 0.5)); veils.forEach((o, i) => { o.rotation.y = 0.06 * Math.sin(t * 0.12 + i * 2); o.scale.y = 1 + 0.07 * Math.sin(t * 0.35 + i) }) })
    }

    // ---------- everyday life ----------
    {
      const bus = kit.live(root), car = kit.car(root, '#e9e6df'), van = kit.car(root, '#c9503a', 0, 0, 0, 'van'), taxi = kit.car(root, '#e0a92e'), camper = kit.car(root, '#f4f1e8', 0, 0, 0, 'van')
      taxi.scale.setScalar(0.6); camper.scale.setScalar(0.6); car.scale.setScalar(0.6); van.scale.setScalar(0.6)
      vehicles.bus(kit, bus, 'nordland', { len: 0.42, h: 0.17, w: 0.14, y: 0.04, to: ['1 Ankenes-Håkvik', '1 UNN Narvik'] })
      const boats = [kit.boat(root, 0, 0, { len: 0.75, color: '#b8443a' }), kit.boat(root, 0, 0, { len: 0.6, color: '#3f6f9c' })], trawl = way([[-1.4, 0.02, -6], [0.3, 0.02, -7.7], [1.2, 0.02, -6.6], [0.9, 0.02, -4.9], [-0.7, 0.02, -4.7]]), fjord = way([[4.4, 0.02, -4], [6.4, 0.02, -3.7], [7.1, 0.02, -3.35], [6.2, 0.02, -3.25], [4.6, 0.02, -3.75]])
      trawl.closed = fjord.closed = true
      const gulls = Array.from({ length: 5 }, (_, i) => kit.gull(root, 0, 0, 0, 0.6 + 0.1 * (i % 3)))
      // Two sea eagles have the fjord to themselves.
      const eagles = [0, 1].map(() => { const g = kit.live(root), dark = '#5d4330'; kit.ball(g, dark, 0.15, 0, 0, 0, 0.055, 0.06); kit.ball(g, '#d9c49c', 0.045, 0.15, 0.02, 0); kit.cone(g, '#f5b92e', 0.02, 0.06, 0.18, 0.015, 0, 6).rotation.z = -Math.PI / 2; kit.box(g, '#ffffff', 0.11, 0.015, 0.1, -0.17, 0, 0); const wings = [-1, 1].map((s) => { const w = kit.live(g, 0.02, 0.02, s * 0.04); kit.box(w, dark, 0.13, 0.018, 0.24, 0, 0, s * 0.12); kit.box(w, dark, 0.11, 0.016, 0.14, -0.01, 0, s * 0.29).rotation.y = s * 0.18; for (let i = 0; i < 4; i++) kit.box(w, '#3f2d20', 0.022, 0.012, 0.13, 0.03 - i * 0.03, 0, s * (0.4 - i * 0.012)).rotation.y = s * (0.25 - i * 0.2); return w }); return { g, wings } })
      const clouds = [kit.cloud(root, 9, 6.6, 9, 0.8), kit.cloud(root, 13, 5.8, -6, 0.7), kit.cloud(root, -9, 7, 14, 0.6)]
      kit.boat(root, -5.1, 4.9, { len: 0.5, color: '#f1ece0', turn: 1.8 }); kit.boat(root, 1.45, -8.7, { len: 0.5, color: '#b8443a', turn: 2.2 }); kit.boat(root, -8.3, -5.7, { len: 0.5, color: '#3f6f9c', turn: 1.2 })
      // The afternoon flight.
      const jet = kit.live(root); airliner(kit, jet, 'sas', 0.6, { wheels: true })
      const route = way([[-14.1, 0.24, -6.2], [-12.4, 0.24, -6.35], [-10.9, 0.3, -6.45], [-8.6, 1.7, -6.8], [-4, 4.6, -4.6], [2, 6.6, -4], [12, 8.2, -2], [22, 9.5, 2]])
      every((t) => {
        const f = (t % 40) / 13, k = f < 1 ? f ** 1.7 : 0; ride(jet, route, k); jet.visible = f < 1 || f > 1.6; if (f > 1.6) show(jet, pop(part(f, 1.6, 1.8))); else jet.scale.setScalar(1 - 0.5 * k)
        const swing = (k: number) => { const u = k % 2; return [u < 1 ? u : 2 - u, u >= 1] as const }
        const [a, ab] = swing(t * 0.045), [b, bb] = swing(t * 0.045 + 1), [c, cb] = swing(t * 0.03 + 0.3), [d, db] = swing(t * 0.017 + 0.4), [e, eb] = swing(t * 0.026 + 0.6)
        ride(taxi, shoreRoad, 0.03 + d * 0.95, { back: db, side: db ? -0.045 : 0.045, lift: 0.02 }); ride(camper, south, 0.04 + e * 0.93, { back: eb, side: eb ? -0.045 : 0.045, lift: 0.02 })
        vehicles.says(bus, ab ? 1 : 0); ride(bus, west, 0.02 + a * 0.96, { back: ab, side: ab ? -0.06 : 0.06, lift: 0.02 }); ride(car, west, 0.02 + b * 0.96, { back: bb, side: bb ? -0.065 : 0.065, lift: 0.02 }); ride(van, north, 0.05 + c * 0.93, { back: cb, side: cb ? -0.045 : 0.045, lift: 0.02 })
        boats.forEach((o, i) => { const l = i ? fjord : trawl, k = (t * (i ? 0.018 : 0.012)) % 1, v = l.getPointAt(k), d = l.getTangentAt(k); o.position.set(v.x, 0.02 + 0.015 * Math.sin(t * 2 + i), v.z); o.rotation.set(0.04 * Math.sin(t * 1.4 + i), Math.atan2(-d.z, d.x), 0) })
        gulls.forEach((g, i) => { const q = t * (0.35 + 0.05 * i) + i * 1.7, r = 0.9 + 0.2 * i; g.visible = night() < 0.5; g.position.set(-3.4 + Math.cos(q) * r, 1.5 + 0.18 * i + 0.1 * Math.sin(t + i), 2.6 + Math.sin(q) * r); g.rotation.y = -q - Math.PI / 2; g.flap(t * 8 + i) })
        eagles.forEach(({ g, wings }, i) => { const q = -t * 0.16 + i * 2.6, r = 2.1 + i * 0.5; g.position.set(5.5 + Math.cos(q) * r * 1.5, 3.4 + i * 0.5 + 0.2 * Math.sin(t * 0.3), -4.6 + Math.sin(q) * r); g.rotation.set(0.25, -q + Math.PI / 2, 0, 'YXZ'); const f = 0.12 + 0.3 * Math.max(0, Math.sin(t * 0.5 + i * 2)) * Math.sin(t * 6); wings.forEach((w, j) => (w.rotation.x = (j ? -1 : 1) * f)) })
        clouds.forEach((o, i) => { o.position.x = [9, 13, -9][i] + 0.6 * Math.sin(t * 0.07 + i * 2) })
      })
    }
  },
})
