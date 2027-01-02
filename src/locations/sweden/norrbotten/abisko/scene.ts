import { onRails } from '@/engine/lane'
import { carries } from '@/core/voyage'
import * as T from 'three'
import { defineScene } from '@/core/types'
import { dice, lerp, ramp } from '@/engine/ease'
import type { P2 } from '@/engine/kit'
import { aurora, camper, smallCar } from '@/locations/norway/finnmark/shared'
import { type Lane, type Road, drive, type network, onLane } from '@/locations/norway/finnmark/alta/ways'
import { engine, wagon } from '@/locations/norway/nordland/narvik/parts'
import { reindeer } from '@/locations/norway/trondelag/parts'
import { eaves } from '../../eaves'
import { flag, home } from '../../shared'
import { bus, turns } from '../../vehicles'
import { AWAY, INFLOW, R, birch, makeLand, type Site } from './land'
import place from './location'
import { hiker, lab } from './models'
import { secrets } from './secrets'
import { sights } from './sights'
import { LIFT, SPOT, TRAIL, V, type Stage } from './stage'

// The real lines: the railway above, the road below, side by side between the mountains and the lake.
const LINES = {
  e10: [[-16.4, -0.75], [-15.4, 0.25], [-14.2, 1.15], [-12.8, 2.1], [-11.4, 3.0], [-9.9, 3.4], [-8.4, 3.65], [-6.7, 3.6], [-5, 3.85], [-3.6, 4.35], [-2.2, 5.1], [-0.9, 5.4], [0, 5.75], [0.75, 6.4], [1.5, 6.98], [2.4, 7.55], [3.2, 8.0], [3.9, 8.45], [4.3, 9.1], [4.42, 9.9], [4.62, 10.8], [4.98, 11.8], [5.35, 12.8], [5.85, 13.7], [6.5, 14.5], [6.75, 14.95]],
  rail: [[-16.1, -2.2], [-15.2, -0.95], [-14.1, 0.1], [-13, 0.95], [-11.8, 1.65], [-10.6, 2.35], [-9.2, 2.75], [-7.4, 2.85], [-5.4, 2.95], [-4, 3.4], [-2.6, 4.05], [-1.2, 4.6], [0.1, 4.85], [0.95, 5.3], [1.7, 6.1], [2.5, 6.85], [3.3, 7.4], [4.0, 7.8], [4.6, 8.35], [4.88, 9.0], [4.95, 9.9], [5.12, 10.7], [5.45, 11.6], [5.8, 12.5], [6.35, 13.3], [6.75, 13.75]],
} satisfies Record<string, P2[]>
const site = ([x, z]: readonly [number, number], r: number, y: number, soft?: number): Site => ({ x, z, r, y, soft })

export default defineScene(place, {
  // From the lake, looking south-south-east: this is how everybody knows Lapporten.
  view: { yaw: -5, pitch: 22, distance: 30, target: [0.2, 1.1, 2], portrait: { yaw: -7, pitch: 37, distance: 51, target: [0, 1.2, 0.5] } },
  outside: { water: INFLOW, treeline: 1 },
  north: 360 - AWAY,
  sky: { day: ['#5f97cf', '#f3e2c6'], night: ['#060d24', '#25405c'] },
  build(world) {
    const { kit, root, every, night, locate, waters } = world
    kit.island(root, { r: R, top: kit.water('#1f5f8c', '#6fb0c9'), soil: '#6f5844', rock: '#66646b' })
    let e10!: Road, iron!: Road
    let net!: ReturnType<typeof network>
    const land = makeLand(kit, root, [site(SPOT.hotel, 0.62, 0.26, 0.35), site(SPOT.gate, 0.36, 0.46, 0.4), site(SPOT.lab, 0.5, 0.17, 0.3), site(SPOT.sky, 0.38, 1.88, 0.4), site(SPOT.moth, 0.8, 0.36, 0.5), site(SPOT.bird, 0.5, 0.18, 0.5), site([0.3, 5.3], 0.6, 0.22, 0.4), site([1.3, 5.35], 0.5, 0.3, 0.5)], (n) => { net = n; e10 = n.lay(LINES.e10, 0.12); iron = n.lay(LINES.rail, 0.085) })
    const { height, free, wet, under } = land
    locate((lat, lon) => { const [x, z] = land.at(lat, lon); return V(x, Math.max(0, height(x, z)), z) })
    net.draw(kit, root, e10, '#66686f'); net.draw(kit, root, iron, '#8b8078')
    // Sleepers and rails.
    { const { pts } = iron, strip = (o0: number, o1: number, a: number, b: number, up: number, each: number, c: string) => { const pos: number[] = []; for (let i = 0; i < pts.length - 1; i += each) { const p = pts[i], q = pts[i + 1], at = (o: number, k: number) => [lerp(p.x, q.x, k) - p.dz * o, lerp(p.y, q.y, k) + up, lerp(p.z, q.z, k) + p.dx * o], [A, B, C, D] = [at(o0, a), at(o1, a), at(o0, b), at(o1, b)]; pos.push(...A, ...B, ...C, ...B, ...D, ...C) } const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); kit.mesh(root, g, c) }; strip(-0.065, 0.065, 0.3, 0.75, 0.009, 1, '#54463d'); for (const s of [-1, 1]) strip(s * 0.036 - 0.007, s * 0.036 + 0.007, 0, 1, 0.014, 1, '#c9c2bb') }
    { const { pts } = e10, pos: number[] = []; for (let i = 2; i < pts.length - 3; i += 4) { const p = pts[i], q = pts[i + 2]; for (const [a, b] of [[p, -1], [p, 1], [q, -1], [p, 1], [q, 1], [q, -1]] as const) pos.push(a.x - a.dz * 0.006 * b, a.y + 0.006, a.z + a.dx * 0.006 * b) } const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); kit.mesh(root, g, '#f2efe6') }
    // Into the mountain under Nuolja.
    { const p = iron.pts.at(-1)!, g = kit.group(root, p.x, p.y, p.z); g.rotation.y = Math.atan2(-p.dx, -p.dz); kit.box(g, '#8d8a88', 0.44, 0.46, 0.3, 0, -0.06, -0.16); kit.box(g, '#15161b', 0.24, 0.32, 0.02, 0, 0, -0.005); kit.box(g, '#a5a29c', 0.5, 0.06, 0.34, 0, 0.39, -0.16) }

    let s0 = 0; const track: Lane = iron.pts.map((p, i, a) => { if (i) s0 += Math.hypot(p.x - a[i - 1].x, p.z - a[i - 1].z); return { x: p.x, y: p.y + 0.014, z: p.z, s: s0 } }), long = s0, reverse: Lane = [...track].reverse().map((p) => ({ ...p, s: long - p.s }))
    const past = { on: false }, stage: Stage = {
      ...world, land, past,
      rail: { long, at: (s) => onLane(track, s), near: (x, z) => track.reduce((a, b) => (Math.hypot(b.x - x, b.z - z) < Math.hypot(a.x - x, a.z - z) ? b : a)).s, run(cars, s, dir = 1) { const l = dir > 0 ? track : reverse; for (const { g, back } of cars) { const q = s - back; if (q > 0.1 && q < long - 0.1) drive(g, l, q); else g.visible = false } } },
    }
    waters('night', { lane: onRails([[{ long, at: (s) => onLane(track, s) }]], [[3.0, 7.2, 'Abisko']]), size: 1.5, far: 1.7 })
    sights(stage); secrets(stage)

    // ---------- the trail, with planks where it is wet ----------
    const way = new T.CatmullRomCurve3(TRAIL.map(([x, z]) => V(x, 0, z)), false, 'centripetal'), LONG = way.getLength(), walk = (k: number) => { const v = way.getPointAt(k); return v.setY(Math.max(height(v.x, v.z), wet(v.x, v.z) < 0.1 ? height(v.x, v.z) : 0) + 0.02) }
    { const n = Math.round(LONG / 0.1), dry = Array.from({ length: n + 1 }, (_, i) => { const v = way.getPointAt(i / n); return wet(v.x, v.z) > 0.12 }), ys = Array.from({ length: n + 1 }, (_, i) => walk(i / n).y)
      // Bridges: level from bank to bank.
      for (let i = 1; i < n; i++) if (!dry[i]) { let a = i, b = i; while (a > 0 && !dry[a]) a--; while (b < n && !dry[b]) b++; ys[i] = lerp(ys[a], ys[b], (i - a) / (b - a)) + 0.03 }
      for (let i = 2; i < n - 5; i++) { const v = way.getPointAt((i + 0.5) / n), d = way.getTangentAt((i + 0.5) / n), plank = !dry[i] || i % 34 > 15, y = (ys[i] + ys[i + 1]) / 2, pitch = Math.atan2(ys[i + 1] - ys[i], LONG / n), g = kit.group(root, v.x, y - 0.012, v.z); g.rotation.set(0, -Math.atan2(d.z, d.x), pitch, 'YXZ'); if (plank) for (const s of [-1, 1]) kit.box(g, i % 2 ? '#b9a78c' : '#a8967c', 0.108, 0.014, 0.032, 0, 0.006, s * 0.021); else kit.box(g, '#c9b28a', 0.112, 0.012, 0.06, 0, 0, 0)
        if (!dry[i]) for (const s of [-1, 1]) kit.box(g, '#7a5a3e', 0.112, 0.01, 0.01, 0, 0.09, s * 0.05) } }
    const strollers = [['#e0452f', '#2f6fae', 0.02], ['#e8c23c', '#5a7a4a', 0.026], ['#3f78b5', '#c8803a', 0.35], ['#8a5a9a', '#2f8f86', 0.63], ['#5a9a58', '#a8402f', 0.86]].map(([coat, bag, from]) => ({ h: hiker(kit, root, { coat: coat as string, size: 0.36 }, bag as string), from: from as number }))
    const w0 = V(0, 0, 0), w1 = V(0, 0, 0)
    every((t) => strollers.forEach(({ h, from }, i) => { const back = i % 2, k = (from + t * 0.0032) % 0.9, q = 0.075 + (back ? 0.9 - k : k); w0.copy(walk(q)); w1.copy(walk(Math.min(1, q + 0.004))); const side = back ? 0.042 : -0.042, d = w1.clone().sub(w0).setY(0).normalize(); h.g.position.set(w0.x - d.z * side, w0.y + 0.008 + (wet(w0.x, w0.z) < 0.12 ? 0.05 : 0), w0.z + d.x * side); h.g.rotation.y = Math.atan2(d.x, d.z) + (back ? Math.PI : 0); h.walk(t * 6 + i, 0.5); h.g.scale.setScalar(0.36 * ramp(Math.min(k, 0.9 - k), 0, 0.012) + 0.001) }))

    // ---------- the village, the research station, the platforms ----------
    const taken: [x: number, z: number, r: number][] = [[...SPOT.hotel, 0.8], [...SPOT.gate, 0.75], [4.62, 6.9, 0.4], [4.4, 7.95, 0.45], [4.82, 5.3, 0.15], [3.6, 7.85, 0.5], [...SPOT.lab, 0.62], [SPOT.lab[0] + 0.15, SPOT.lab[1] - 0.25, 0.5], [...SPOT.sky, 0.65], [...SPOT.moth, 1.05], [SPOT.moth[0], SPOT.moth[1] + 0.9, 0.75], [...SPOT.bird, 0.8], [SPOT.bird[0], SPOT.bird[1] + 0.6, 0.6], [SPOT.bird[0] - 0.95, SPOT.bird[1] + 0.35, 0.45], [...SPOT.tree, 0.95], [SPOT.tree[0] - 0.7, SPOT.tree[1] + 0.35, 0.6], [...LIFT, 0.4], [-8.1, -2.7, 1.25], [6.85, 13.8, 0.5], [0.9, 7.8, 0.5]]
    const trailFree = (x: number, z: number) => { let d = 9; for (let i = 0; i <= 80; i++) { const v = way.getPointAt(i / 80); d = Math.min(d, Math.hypot(v.x - x, v.z - z)) } return d }
    const lift = (x: number, z: number) => { const [ax, az] = LIFT, ux = SPOT.sky[0] - 0.42 - ax, uz = SPOT.sky[1] - 0.13 - az, k = Math.min(1, Math.max(0, ((x - ax) * ux + (z - az) * uz) / (ux * ux + uz * uz))); return Math.hypot(x - ax - ux * k, z - az - uz * k) }
    const clear = (x: number, z: number, r: number) => Math.hypot(x, z) < R - 0.35 && height(x, z) > 0.1 && wet(x, z) > 0.16 + r && free(x, z) > r + 0.03 && trailFree(x, z) > r + 0.1 && lift(x, z) > r + 0.2 && taken.every(([a, b, c]) => Math.hypot(x - a, z - b) > c + r)
    { const [x, z] = SPOT.lab, g = kit.group(root, x, height(x, z), z); g.rotation.y = -0.3; lab(kit, g); kit.rod(g, '#d8dde0', [0.46, 0, 0.05], [0.46, 0.62, 0.05], 0.008); kit.rod(g, '#d8dde0', [0.4, 0.58, 0.05], [0.52, 0.58, 0.05], 0.006); const cups = kit.live(g, 0.46, 0.64, 0.05); for (let i = 0; i < 3; i++) { const a = i * 2.1; kit.rod(cups, '#d8dde0', [0, 0, 0], [Math.cos(a) * 0.06, 0, Math.sin(a) * 0.06], 0.004); kit.ball(cups, '#e0452f', 0.016, Math.cos(a) * 0.06, 0, Math.sin(a) * 0.06) } every((t) => (cups.rotation.y = t * 4)) }
    const roofs = eaves(), house = (x: number, z: number, turn: number, i: number, style: 'falu' | 'ochre' | 'shed' = i % 5 === 3 ? 'ochre' : i % 6 === 5 ? 'shed' : 'falu') => { const [y, low] = under(x, z, 0.32, 0.44, turn); if (y - low > 0.12 || !roofs(x, z, 0.24, 0.34, turn)) return false; kit.box(root, '#8f8b83', 0.25, y - low + 0.05, 0.35, x, low - 0.045, z).rotation.y = turn; home(kit, root, style, x, z, { y: y + 0.005, turn, i, chimney: i % 3 === 0 }); taken.push([x, z, 0.24]); return true }
    // Between the road and the railway, and a few streets on the other side of the track: that is all of Abisko.
    let built = 0; for (let i = 0; i < 240 && built < 21; i++) { const a = i * 2.4, d = 1.75 * Math.sqrt(i / 240), x = 0.85 + Math.cos(a) * d * 1.15, z = 5.35 + Math.sin(a) * d * 0.85; if (clear(x, z, 0.27) && house(x, z, -0.55 + (dice(i, 2) > 0.7 ? Math.PI / 2 : 0), i)) built++ }
    for (const [x, z, t] of [[-9.4, 4.4, 0.2], [-8.9, 4.7, 0.3], [-10.1, 4.6, 0], [-12.4, 4.3, 0.4], [-4.7, 5.0, 0.2], [-2.75, 6.1, 0.1], [2.15, 8.05, -0.5], [2.5, 6.0, 0.4]]) if (clear(x, z, 0.22)) house(x, z, t, Math.round(x * 7) & 7)
    // Two platforms with a small shed: the tourist station and the village.
    for (const [x, z] of [[3.0, 7.2], [1.35, 5.72]] as const) { const k = track.reduce((a, b) => (Math.hypot(b.x - x, b.z - z) < Math.hypot(a.x - x, a.z - z) ? b : a)), i = track.indexOf(k), p = iron.pts[i], g = carries(kit.group(root, p.x + p.dz * 0.21, p.y - 0.05, p.z - p.dx * 0.21), 'night'); g.rotation.y = -Math.atan2(p.dz, p.dx); kit.box(g, '#a8a49c', 0.95, 0.1, 0.17, 0, -0.03, 0); kit.box(g, '#f2efe6', 0.95, 0.004, 0.015, 0, 0.07, 0.072); kit.box(g, '#7f3f30', 0.24, 0.15, 0.1, -0.28, 0.07, -0.02); kit.box(g, '#2f3440', 0.27, 0.015, 0.15, -0.28, 0.22, 0); kit.rod(g, '#5a606a', [0.24, 0.07, -0.05], [0.24, 0.28, -0.05], 0.008); kit.box(g, '#1f4f96', 0.3, 0.07, 0.012, 0.24, 0.24, -0.05); kit.sign(g, z > 7 ? 'ABISKO TURIST' : 'ABISKO', 0.05, 0.24, 0.275, -0.042, { bg: '#1f4f96', ink: '#ffffff', font: '700 76px system-ui, sans-serif' }); taken.push([g.position.x, g.position.z, 0.45]) }
    flag(kit, root, 2.35, height(2.35, 8.62), 8.62, 0.62).rotation.y = Math.PI; kit.lamp(root, 3.62, 8.72, height(3.62, 8.72), 0.32); for (const [x, z] of [[0.2, 6.15], [1.35, 6.62], [-0.75, 5.75]]) if (free(x, z) > 0.03) kit.lamp(root, x, z, height(x, z) - 0.01, 0.36)

    // ---------- birches as high as they dare, then heath and stones ----------
    const trunks: P2[] = []; let n = 0; for (let i = 0; i < 26000 && n < 1500; i++) {
      const x = (dice(i, 3) - 0.5) * 2 * R, z = (dice(i, 8) - 0.5) * 2 * R, y = height(x, z); if (Math.hypot(x, z) > R - 0.4 || y < 0.1) continue
      const m = land.metres(x, z), edge = 330 + 60 * Math.sin(x * 1.3 + z) + 40 * dice(i, 4); if (m > edge || dice(i, 5) < ramp(m, edge - 160, edge) * 0.8) continue
      // Not evenly: woods and open bog.
      const open = 0.5 + 0.3 * Math.sin(x * 0.9 + 1.4 * Math.sin(z * 0.7)) + 0.25 * Math.sin(z * 1.4 - x * 0.6); if (open > 0.78 && dice(i, 6) > 0.12) continue
      if (!clear(x, z, 0.07) || free(x, z) < 0.23 || trailFree(x, z) < 0.24 || !land.level(x, z, 0.12, 0.3)) continue
      if (trunks.some(([a, b]) => Math.hypot(a - x, b - z) < 0.17)) continue
      trunks.push([x, z]); birch(kit, root, x, z, (0.42 + 0.2 * dice(i, 7)) * (1 - 0.35 * ramp(m, 150, edge)), y - 0.025); n++
    }
    const stone = new T.IcosahedronGeometry(1, 0); for (let i = 0, k = 0; i < 4000 && k < 170; i++) { const x = (dice(i, 13) - 0.5) * 2 * R, z = (dice(i, 18) - 0.5) * 2 * R, y = height(x, z); if (y < 0.7 || !clear(x, z, 0.1)) continue; const s = 0.05 + 0.08 * dice(i, 14); const m = kit.mesh(root, stone, ['#8f8b8a', '#7c787a', '#a09a92'][i % 3], x, y + s * 0.2, z); m.scale.set(s, s * 0.7, s * 0.85); m.rotation.y = i; k++ }

    // ---------- trains, cars, boats, and those who were here first ----------
    const ore = (full: boolean) => [engine(kit, root), engine(kit, root), ...Array.from({ length: 13 }, () => wagon(kit, root, full))].map((g, i) => { g.scale.setScalar(0.72); g.name = 'vehicle ore'; return { g, back: i < 2 ? i * 0.44 : 0.8 + (i - 2) * 0.247 } })
    // Full ones go to the coast, empty ones come back, and there is only one track. A round takes two and a half minutes.
    const full = ore(true), empty = ore(false), blue = turns(kit, root, every, 3, ['night', 'norr'], { len: 0.42, h: 0.17, w: 0.13, to: { norr: 'Luleå C' } }).map((g, i) => ({ g, back: i * 0.45 })), ROUND = 150, { rail } = stage
    const pass = (cars: { g: T.Object3D; back: number }[], t: number, from: number, speed: number, dir: 1 | -1, stops: number[] = []) => {
      let q = ((t % ROUND) - from) * speed; for (const s of stops) { const at = dir > 0 ? s : long - s; if (q > at) q = Math.max(at, q - 4 * speed) }
      const tail = cars.at(-1)!.back; for (const c of cars) c.g.visible = !past.on && q > 0 && q < long + tail; if (cars[0].g.visible) rail.run(cars, q, dir)
    }
    const TURIST = rail.near(3.5, 7.5) + 0.4, OSTRA = rail.near(1.25, 5.6) + 0.4
    every((t) => { const u = t + 16; pass(full, u, 2, 0.85, 1); pass(blue, u, 52, 1.1, -1, [TURIST - 0.8, OSTRA - 0.8].sort((a, b) => b - a)); pass(empty, u, 98, 0.95, -1) })
    const inn = net.lane([e10, 0, 1]), out = net.lane([e10, 1, 0]), EVERY = 88, cars = ([[inn, '#d8573c', 0], [inn, '#e9ebec', 22], [inn, '', 47], [inn, '#3b4a5c', 70], [out, '#4f7fa8', 9], [out, '', 31], [out, '#6f9a6b', 52], [out, '#c9ccd0', 76]] as [Lane, string, number][]).map(([l, c, from]) => ({ g: c ? smallCar(kit, root, c, 0.4) : camper(kit, root), l, from, size: c ? 0.86 : 0.66 }))
    // Kiruna Buss, line 950 from Kiruna to Narvik (the timetable of January 2027).
    const coach = kit.live(root); bus(kit, coach, 'kirunabuss', { len: 0.46, h: 0.16, w: 0.13, y: 0.035, to: '950 Narvik' }); cars.push({ g: coach, l: inn, from: 60, size: 0.74 })
    every((t) => { for (const { g, l, from, size } of cars) { const s = ((t + from) % EVERY) * 0.55, end = l.at(-1)!.s; g.visible = s < end && !past.on; if (g.visible) { drive(g, l, s); g.scale.setScalar(Math.max(0.001, size * ramp(Math.min(s, end - s), 0, 0.3))) } } })
    // The boat over the lake.
    { const b = kit.boat(root, 0, 0, { color: '#f2efe6', len: 0.6, cabin: '#a8402f' }), c = new T.CatmullRomCurve3([[2.35, 9.7], [1, 11.4], [-2, 12.4], [-6, 11.2], [-9.4, 8.6], [-10, 7.4], [-8, 8.2], [-4.5, 9.6], [-1.6, 10.6], [0.8, 10.5]].map(([x, z]) => V(x, 0.02, z)), true, 'centripetal'); every((t) => { const k = (t * 0.0085) % 1, p = c.getPointAt(k), d = c.getTangentAt(k); b.position.set(p.x, 0.02 + 0.01 * Math.sin(t * 2), p.z); b.rotation.set(0.04 * Math.sin(t * 1.4), -Math.atan2(d.z, d.x), 0) }) }
    // Two in a rowing boat, after char.
    { const b = kit.boat(root, -6.9, 8.9, { color: '#8a5a34', len: 0.42, cabin: '' }), p = kit.person(b, -0.06, 0.02, 0, { coat: '#c8803a', size: 0.42, turn: 1.57, hat: '#3f6fa8' }), q = kit.person(b, 0.09, 0.02, 0, { coat: '#3f7a5c', size: 0.42, turn: 0 }); p.legL.rotation.x = p.legR.rotation.x = q.legL.rotation.x = q.legR.rotation.x = -1.4; const pole = kit.live(q.armR, 0.02, -0.14, 0); kit.rod(pole, '#5a4632', [0, 0, 0], [0.02, -0.18, 0.5], 0.006); kit.rod(pole, '#dfe6ea', [0.02, -0.18, 0.5], [0.02, -0.62, 0.52], 0.003); q.armR.rotation.x = -1.35; every((t) => { b.rotation.set(0.03 * Math.sin(t * 1.3), 0.5 + 0.1 * Math.sin(t * 0.2), 0); b.position.y = 0.02 + 0.008 * Math.sin(t * 1.7); q.armR.rotation.x = -1.35 - 0.12 * Math.max(0, Math.sin(t * 0.9)) }) }
    const herd = Array.from({ length: 11 }, (_, i) => { const x = -9.4 + 0.72 * (i % 4) + 0.2 * dice(i, 1), z = -3.4 + 0.72 * Math.floor(i / 4) + 0.2 * dice(i, 2); return { g: reindeer(kit, root, 0.62, ['#8a7661', '#a3917c', '#6f5e4e', '#d9d0c2'][i % 4]), x, z, i } })
    every((t) => { for (const { g, x, z, i } of herd) { const a = t * 0.06 + i * 1.9, u = x + 0.1 * Math.cos(a), w = z + 0.1 * Math.sin(a * 1.2), y = height(u, w), q = i * 1.3 + 0.6 * Math.sin(t * 0.09 + i); g.position.set(u, y, w); g.rotation.set(0, q, 0) } })
    const swans = [kit.gull(root, 0, 0, 0, 0.8), kit.gull(root, 0, 0, 0, 0.8), kit.gull(root, 0, 0, 0, 0.7)]; every((t) => swans.forEach((b, i) => { const a = t * 0.16 + i * 0.22; b.position.set(-6 + 3.4 * Math.cos(a), 1.5 + 0.15 * i + 0.12 * Math.sin(t + i), 9.6 + 2.3 * Math.sin(a)); b.rotation.y = -a - Math.PI / 2; b.flap(t * 5 + i) }))

    // By night the hole in the clouds is full of this.
    aurora(kit, root, every, night, [-2, 6.2, -5, 25, 4.4, 1], [3, 8, -10, 27, 5.2, 3])
    // Clouds wait outside, over the mountains to the west and behind Lapporten.
    for (const [x, y, z, s] of [[14.4, 5.6, -5, 1.3], [15, 5.2, 0.5, 1.05], [12.6, 6.6, -10.5, 1.2], [-13.8, 6.2, -9.5, 1.1]]) { const c = kit.cloud(root, x, y, z, s, '#f1f3f6'); every((t) => { c.position.x = x + 0.5 * Math.sin(t * 0.04 + z) }) }
  },
})
