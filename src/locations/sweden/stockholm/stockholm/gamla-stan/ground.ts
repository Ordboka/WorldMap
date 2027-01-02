// The ground of the old town: three islands after OpenStreetMap, the two shores they hang between, and every house on its own plot.
import * as T from 'three'
import { known } from '@/engine/answers'
import { dice, lerp, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { trail } from '@/locations/norway/more-romsdal/parts'
import { nobles, hip, panes, ridge, stone } from '../models'
import plan from './plan.json'

/** The rim, the level of the quays, and the deck that carries the road and the trains past the town. The water is at 0. */
export const R = 24, G = 0.3, DECK = 0.46
// Forty units to the kilometre around 59.3250 N, 18.0690 E, north away from the camera. Heights are doubled, or nobody would notice the hill.
const ISLES = plan.isles as P2[][], [STAD, HELGE, RIDDAR, STROM] = ISLES
const SOUTH: P2[] = [[-24, 21.4], [-5, 20.3], [3, 20.4], [9.2, 20], [10.9, 19.75], [12.3, 20.55], [12.4, 27], [-24, 27]], NORTH: P2[] = [[-27, -12.2], [-20.6, -12.9], [-13.5, -14.1], [-8.5, -14.9], [-4.9, -15.35], [-2, -17], [-0.1, -17.75], [2.3, -18.75], [9.6, -19.7], [12.2, -20.6], [12.3, -28], [-20, -28]]
const inside = (p: P2[], x: number, z: number) => { let on = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [a, b] = p[i], [c, d] = p[j]; if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) on = !on } return on }
const gap = (x: number, z: number, [a, b]: P2, [c, d]: P2) => { const u = c - a, v = d - b, k = Math.min(1, Math.max(0, ((x - a) * u + (z - b) * v) / (u * u + v * v || 1))); return Math.hypot(x - a - u * k, z - b - v * k) }
/** How far it is to the edge of this island: above zero on land, below zero in the wet. */
const edge = known((p: P2[], x: number, z: number) => { let d = 99; for (let i = 0; i < p.length; i++) d = Math.min(d, gap(x, z, p[i], p[(i + 1) % p.length])); return inside(p, x, z) ? d : -d })
const near = known((line: P2[], x: number, z: number) => { let d = 99; for (let i = 1; i < line.length; i++) d = Math.min(d, gap(x, z, line[i - 1], line[i])); return d })
/** The old town is a ridge, Riddarholmen a low dome. Squares are level: [x, z, how far, how long the slope]. */
const LEVEL: [number, number, number, number][] = [[4.3, 0.1, 1.6, 0.9], [3.1, -3.5, 1.4, 0.8], [6.2, 3.95, 1, 0.8], [-10, 1.5, 1.6, 0.9], [-10.2, -1.3, 0.9, 0.6], [9.9, 7.3, 0.8, 0.5], [-14.3, -3.4, 0.9, 0.6], [1.7, 1.75, 0.7, 0.6], [10.9, -0.5, 0.9, 0.5], [9.6, -5.1, 1, 0.5], [6.3, -5.6, 0.8, 0.5]]
/** What goes past the town: Centralbron, the main line to the south, and the metro where it comes up for air. */
export const ROAD: P2[] = [[-20.6, -14.6], [-16.4, -10.1], [-12.4, -6.1], [-8.8, -1.6], [-7.15, 1.5], [-5.7, 6], [-4.3, 10.2], [-3, 15], [-1.8, 19.8], [-1.5, 22.6]]
export const RAIL: P2[] = [[-21.6, -13.9], [-17.4, -9.9], [-13.3, -5.9], [-9.75, -1.6], [-8.05, 1.9], [-6.6, 6.3], [-5.2, 10.6], [-3.9, 15.2], [-2.8, 19.8], [-2.5, 22.6]]
export const METRO: P2[] = [[-3.4, 8.9], [-2.2, 11.1], [0.6, 14.4], [3.7, 18.3], [5.8, 21], [6.9, 22.6]]
/** Skeppsbron along the harbour, over the golden bridge at Slussen and over Strömbron to the north. */
export const QUAY: P2[] = [[9.6, -21.6], [9.55, -19.5], [9.2, -16.6], [8.95, -14], [9.4, -12.6], [11.3, -9.1], [12.9, -6.5], [14.2, -3.9], [15.1, -1.3], [15.1, 1], [14.6, 4], [13.9, 7.5], [12.9, 11.3], [12, 14.2], [10.9, 17.2], [9.7, 20], [9.1, 22.4]]
const WEST: P2[] = [[-8.3, -7.4], [-7, -3], [-5.2, 0.6], [-4.95, 3.4], [-4.2, 6], [-2.6, 8.4], [-0.5, 10.3], [1.6, 11.2], [4.4, 11.1], [7.4, 12.5], [11, 14.9], [12.1, 14]]
const raw = (x: number, z: number) => G + 0.012 + Math.max(1.05 * Math.min(ramp(edge(STAD, x, z), 0.9, 6), ramp(near(QUAY, x, z), 0.42, 4), ramp(near(WEST, x, z), 0.35, 3)), 0.42 * ramp(edge(RIDDAR, x, z), 0.5, 2.6))
const flats = LEVEL.map(([x, z]) => raw(x, z))
/** The ground anywhere, also where it is water (then it is 0). */
export const H = known((x: number, z: number) => {
  if (!ISLES.some((p) => inside(p, x, z))) return inside(NORTH, x, z) || inside(SOUTH, x, z) ? G + 0.012 : 0
  let y = raw(x, z); LEVEL.forEach(([a, b, r, soft], i) => { const d = Math.hypot(x - a, z - b); if (d < r + soft) y = lerp(flats[i], y, ramp(d, r, r + soft)) }); return y
})

const LANES: [P2[], number, string][] = [
  [[[-0.9, -7.5], [-0.5, -4.8], [-0.3, -3.2], [0.55, -0.5], [1.15, 0.75], [2.3, 2.5], [4.35, 4.75], [6.75, 7.85], [8.35, 9.6], [9.3, 9.8], [10.2, 9.5]], 0.42, '#a3968a'], // Västerlånggatan
  [[[10.15, -5.1], [10.8, -3.7], [11.2, -1.9], [11.28, 0.8], [11.15, 3], [10.72, 4.8], [10.66, 8.5], [10.2, 9.5]], 0.42, '#a3968a'], // Österlånggatan
  [[[-5, -3.2], [-3.55, -1.45], [-1.5, 1], [0.75, 3.8], [3.45, 7.05], [4.6, 8.5], [5.6, 10.6]], 0.42, '#9d9084'], // Stora Nygatan
  [[[0.1, -5.6], [0.3, -3.3], [0.65, -1.8], [1.3, -0.5], [2.2, 1.15], [3.1, 2.4], [4.75, 4.45], [6.4, 6.45], [8.3, 8.1]], 0.3, '#958a80'], // Prästgatan
  [[[-3.6, 6.1], [-1.55, 4.4], [0.05, 2.95], [1.65, 1.5], [2.9, 0.7]], 0.32, '#958a80'], // Kåkbrinken
  [[[5.3, -0.3], [8.2, -0.43], [10.1, -0.42]], 0.5, '#a3968a'], [[[4.9, 1.3], [6.25, 2.9], [8.2, 5.05], [9.6, 6.75], [10.4, 6.9]], 0.34, '#958a80'], // Köpmangatan, Svartmangatan
  [[[-4.7, -3.6], [-2.6, -3.35], [0.3, -3.35], [1.7, -4.9], [4.2, -5]], 0.4, '#9d9084'], // Storkyrkobrinken
]
/** Where a find needs the room: [x, z, r]. */
const KEEP: [number, number, number][] = [
  [4.3, 0.25, 1.75], [3.1, -3.5, 1.75], [5.3, -3.2, 0.85], [10.75, 0.95, 0.8], [10.95, 1.8, 0.55], [-14.1, -2.3, 0.6], [10.3, -3.4, 0.6], [1.15, 2.6, 0.5], [9.75, 8.6, 0.45], [8.15, -0.9, 0.12], [2.3, 3.2, 0.32], [6.2, -3.3, 0.6], [3.85, -1.75, 1.2], [6.1, 3.95, 1.35], [7.3, -0.35, 0.55], [6.3, -0.35, 0.55], [8.3, 0, 0.1], // the square, the two churches, and the lane to the east
  [1.55, 2.05, 0.85], [8.35, 9.6, 0.9], [8.3, 10.5, 0.75], [10.9, -0.3, 1], [10.9, 7.3, 0.95], [9.9, 7.3, 0.8], [11.5, 8, 0.7],
  [-10.1, 1.5, 1.7], [-10.3, 3.1, 0.75], [-9.15, 3.1, 0.8], [-14.2, -3.2, 0.95], [-16.7, -3.9, 0.7], [-7.45, -4.1, 1.45], [-1.4, -7.1, 0.9], [6, -8.3, 4.1], [9.6, -4.9, 1.5], [6, -4.9, 1.5], [7.5, -2.95, 0.8], [7.45, -3.9, 0.4], [0.3, -6.6, 0.7], [8.35, 10.3, 0.9], [3.4, -7.6, 1.6], [9.3, -10.3, 1.5],
]
const WALL = ['#d98e3f', '#c8673c', '#e3b35a', '#b5523a', '#e8c58c', '#d4774a', '#c99a55', '#edd9b0', '#a8583f', '#dba070', '#e0a04e', '#cf8a5e'], ROOF = ['#3c3b40', '#4f4a4c', '#8c4a37', '#5a4740', '#45505a', '#7c4535']
/** A house of the old town: a gable with steps where a German merchant lived, and otherwise its long side to the lane. */
export function house(kit: Kit, p: T.Object3D, w: number, h: number, d: number, i: number, { wall = WALL[i % WALL.length], gable = false, shop = true } = {}) {
  const g = kit.group(p), roof = ROOF[(i * 5) % ROOF.length], floors = Math.max(2, Math.round(h / 0.2)), e = h / floors, n = Math.max(2, Math.round(w / 0.19)), up = w * 0.55
  kit.box(g, wall, w, h + 0.5, d, 0, -0.5, 0); kit.box(g, '#8d8478', w + 0.014, 0.55, d + 0.014, 0, -0.5, 0)
  if (gable) {
    kit.cut(g, wall, [[-w / 2, 0], [w / 2, 0], [w / 2, up * 0.3], [w * 0.36, up * 0.3], [w * 0.36, up * 0.62], [w * 0.22, up * 0.62], [w * 0.22, up * 0.95], [w * 0.09, up * 0.95], [w * 0.09, up * 1.2], [-w * 0.09, up * 1.2], [-w * 0.09, up * 0.95], [-w * 0.22, up * 0.95], [-w * 0.22, up * 0.62], [-w * 0.36, up * 0.62], [-w * 0.36, up * 0.3], [-w / 2, up * 0.3]], 0.07, 0, h, d / 2 - 0.035)
    kit.cut(g, roof, [[-w / 2 - 0.01, 0], [w / 2 + 0.01, 0], [0, up * 0.9]], d - 0.05, 0, h, -0.03); kit.box(g, kit.window, 0.07, 0.09, 0.02, 0, h + up * 0.4, d / 2)
  } else { ridge(kit, g, roof, w + 0.01, d + 0.06, Math.min(0.26, d * 0.34), h); if (i % 3 === 0) { kit.box(g, wall, 0.13, 0.13, d * 0.62, w * 0.18, h + 0.02, 0); kit.box(g, kit.window, 0.07, 0.07, d * 0.63, w * 0.18, h + 0.05, 0) } }
  kit.box(g, '#a8674c', 0.07, 0.2, 0.09, -w * 0.28, h + 0.1, -d * 0.08)
  for (let f = 1; f < floors; f++) { const y = e * (f + 0.26); for (let k = 0; k < n; k++) kit.box(g, (k * 7 + f * 3 + i) % 4 === 1 ? kit.windowOff : kit.window, 0.065, e * 0.52, d + 0.016, ((k + 0.5) / n - 0.5) * w, y, 0); if (f % 2) for (const s of [-0.24, 0.24]) kit.box(g, (i + f) % 3 ? kit.window : kit.windowOff, w + 0.016, e * 0.52, 0.065, 0, y, s * d) }
  if (shop) { kit.box(g, ['#3f6f5a', '#7a3f35', '#2f4f6a', '#5b4636'][i % 4], 0.1, 0.16, d + 0.03, w * 0.2, 0.04, 0); kit.box(g, kit.window, 0.15, 0.09, d + 0.024, -w * 0.18, 0.08, 0) }
  return g
}

export function ground(kit: Kit, root: T.Object3D) {
  kit.island(root, { r: R, top: kit.water('#2f6f8c', '#8cc6cf') })
  const cobble = '#b9ad9a', slab = (p: P2[], c: string, top = G) => { kit.area(root, '#8f8678', p, { y: -0.1, h: top + 0.08, soft: false }); kit.area(root, c, p, { y: top - 0.03, h: 0.03, soft: false, rim: R - 0.02 }) }
  for (const p of ISLES) slab(p, cobble)
  for (const p of [NORTH, SOUTH]) { const q = p.flatMap((a, i) => { const b = p[(i + 1) % p.length]; return Array.from({ length: 12 }, (_, k): P2 => [lerp(a[0], b[0], k / 12), lerp(a[1], b[1], k / 12)]) }).map(([x, z]): P2 => { const r = Math.hypot(x, z); const e = R - 0.02; return r > e ? [Math.abs(z) > e ? 0 : Math.sign(x) * Math.sqrt(e * e - z * z), Math.max(-e, Math.min(e, z))] : [x, z] }); kit.area(root, '#8f8678', q, { y: -0.1, h: G + 0.08, soft: false }); kit.area(root, '#beb7a4', q, { y: G - 0.03, h: 0.03, soft: false }) }
  // The hills, in small squares on top of the slabs.
  const pos: number[] = [], col: number[] = [], STEP = 0.3, c = new T.Color(), dry = known((x: number, z: number, p: P2[]) => [[x, z], [x, z + STEP], [x + STEP, z], [x + STEP, z + STEP]].every(([a, b]) => edge(p, a, b) >= 0.25))
  for (const p of [STAD, RIDDAR]) { const xs = p.map((q) => q[0]), zs = p.map((q) => q[1]); for (let x = Math.min(...xs); x < Math.max(...xs); x += STEP) for (let z = Math.min(...zs); z < Math.max(...zs); z += STEP) {
    if (!dry(x, z, p)) continue; const q = [[x, z], [x, z + STEP], [x + STEP, z], [x + STEP, z + STEP]].map(([a, b]) => [a, H(a, b), b])
    c.set(cobble).multiplyScalar(0.93 + 0.12 * dice(x, z)); for (const k of [0, 1, 2, 1, 3, 2]) { pos.push(...q[k]); col.push(c.r, c.g, c.b) }
  } }
  kit.mesh(root, kit.colored(pos, col), '#ffffff')
  const lanes = LANES.map(([line, w, paint]) => trail(kit, root, paint, line, w, H, 0.042).curve)
  const asphalt = '#8b8a88'; trail(kit, root, asphalt, WEST, 0.5, H, 0.03)
  // Skeppsbron is on the ground, and on a bridge where there is none.
  const quay = kit.path(root, asphalt, QUAY, 0.62, { y: G + 0.05 })
  const span = (a: P2, b: P2, w: number, color: string, y = G, n = 3) => { const g = kit.group(root, (a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2), l = Math.hypot(b[0] - a[0], b[1] - a[1]); g.rotation.y = Math.atan2(a[1] - b[1], b[0] - a[0]); kit.box(g, color, l, 0.12, w, 0, y - 0.085, 0); for (const s of [-1, 1]) kit.box(g, color, l, 0.1, 0.05, 0, y + 0.02, (s * w) / 2); for (let i = 0; i < n; i++) kit.box(g, '#8f8678', 0.22, y, w * 0.9, ((i + 0.5) / n - 0.5) * l, -0.1, 0); return g }
  span([9.05, -14], [9.58, -19.8], 0.9, '#a9a193'); span([11.9, 14.4], [9.55, 20.2], 1, '#d8ab3c', G, 2) // the golden bridge at Slussen
  span([3.95, -11.3], [3.5, -12.1], 0.75, '#b9b0a0', G, 1); span([1.35, -15.8], [0.05, -17.9], 0.75, '#b9b0a0', G, 2); kit.path(root, '#a39a8a', [[4.3, -10.9], [3.7, -11.9], [1.2, -15.9], [-0.3, -18.4]], 0.5, { y: G + 0.05 }) // Norrbro
  span([-8.3, -7.5], [-13.6, -14.1], 0.7, '#a9a193', G, 5); kit.path(root, asphalt, [[-8.3, -7.4], [-10.9, -10.7], [-13.7, -14.3], [-14.6, -15.6]], 0.5, { y: G + 0.05 }) // Vasabron
  span([-1.15, -8.1], [-1.75, -9.3], 0.55, '#b9b0a0', G, 1); span([-3.8, -13.2], [-4.95, -15.4], 0.55, '#b9b0a0', G, 1); kit.path(root, '#c9bba6', [[-0.8, -7.5], [-1.75, -9.3], [-3.8, -13.2], [-5.3, -16]], 0.4, { y: G + 0.055 }) // Riksgatan, through the middle of parliament
  // The causeway: road, rails and metro.
  const deck = (line: P2[], w: number, paint: string) => { const m = kit.path(root, paint, line, w, { y: DECK }); for (const s of [-1, 1]) { const side = line.map((_, i): P2 => { const [a, b] = line[Math.max(0, i - 1)], [e, f] = line[Math.min(line.length - 1, i + 1)], l = Math.hypot(e - a, f - b); return [line[i][0] - (s * (f - b) * w) / 2 / l, line[i][1] + (s * (e - a) * w) / 2 / l] }), v = new T.CatmullRomCurve3(side.map(([x, z]) => new T.Vector3(x, 0, z))).getSpacedPoints(60); for (let i = 1; i < v.length; i++) { const a = v[i - 1], b = v[i], o = kit.box(root, '#a59d90', a.distanceTo(b) + 0.03, 0.2, 0.05, (a.x + b.x) / 2, DECK - 0.15, (a.z + b.z) / 2); o.rotation.y = Math.atan2(a.z - b.z, b.x - a.x) } } for (const k of m.curve.getSpacedPoints(Math.round(m.curve.getLength() / 1.6))) if (H(k.x, k.z) < 0.1) kit.disk(root, '#8f8678', w * 0.3, DECK, k.x, -0.08, k.z, w * 0.3, 10); return m.curve }
  const road = deck(ROAD, 0.72, asphalt), rail = deck(RAIL, 0.44, '#7d766d'), metro = deck(METRO, 0.44, '#7d766d')
  for (const q of [rail, metro]) for (const s of [-0.055, 0.055]) { const v = q.getSpacedPoints(70), t = v.map((_, i) => q.getTangentAt(i / 70)); kit.tube(root, '#4a4a50', v.filter((_, i) => i % 2 === 0).map((o, i) => [o.x - t[i * 2].z * s, DECK + 0.02, o.z + t[i * 2].x * s]), 0.01) }
  // The mouths of the tunnels. Trains come out of the rock of Söder, and go under the city in the north.
  const mouth = (x: number, z: number, turn: number, color = '#8d867c') => { const g = kit.group(root, x, DECK - 0.1, z); g.rotation.y = turn; for (const s of [-1, 1]) kit.box(g, color, 0.16, 0.6, 1, s * 0.3, 0, 0); kit.box(g, color, 0.76, 0.14, 1, 0, 0.5, 0); kit.box(g, '#23242a', 0.44, 0.5, 0.04, 0, 0, -0.44) }
  mouth(-20.3, -12.7, 0.78); mouth(-2.72, 20.8, Math.PI + 0.13); mouth(6.0, 21.2, Math.PI + 0.65); mouth(-3.3, 9.15, 0.5)
  // The bridge to Riddarholmen goes over all of it.
  { const g = kit.group(root, -8.35, 0, -1.9); g.rotation.y = 0.62; kit.box(g, '#b9b0a0', 2.4, 0.07, 0.62, 0, 0.88, 0); for (const s of [-1, 1]) { kit.box(g, '#8f8678', 2.4, 0.1, 0.04, 0, 0.95, s * 0.29); const r = kit.box(g, '#b9b0a0', 1.25, 0.07, 0.62, s * 1.76, 0.64, 0); r.rotation.z = -s * 0.42; kit.box(g, '#a59d90', 0.12, 0.9, 0.6, s * 1.15, 0, 0) } }

  const ways = [...LANES.map(([l, w]) => [l, w / 2] as const), [WEST, 0.3] as const, [QUAY, 0.38] as const], tracks = [ROAD, RAIL, METRO]
  const built: P2[] = []
  // Nobody builds into the house next door: a plot that is in the way of another gets smaller, and if that is not enough it stays empty.
  type Plot = [x: number, z: number, w: number, d: number, turn: number]
  const plots: Plot[] = [[8.33, 8.82, 1.62, 1.5, 0], [1.93, 1.37, 0.8, 0.7, -0.6], [9.9, 7.3, 1.4, 0.95, 0.75], [2.62, 0.26, 0.62, 0.62, 1.63], [2.62, -0.36, 0.56, 0.62, 1.63], [2.62, 0.9, 0.6, 0.62, 1.63], [5.85, 0.64, 0.66, 0.6, 1.57], [5.85, 1.34, 0.66, 0.6, 1.57], [9.6, 12.4, 1, 1, 0]]
  const deep = (a: Plot, b: Plot) => { let least = 9; for (const t of [a[4], a[4] + Math.PI / 2, b[4], b[4] + Math.PI / 2]) { const c = Math.cos(t), s = -Math.sin(t), half = (p: Plot) => (p[2] * Math.abs(Math.cos(p[4] - t)) + p[3] * Math.abs(Math.sin(p[4] - t))) / 2; least = Math.min(least, half(a) + half(b) - Math.abs((a[0] - b[0]) * c + (a[1] - b[1]) * s)) } return least }
  ;(plan.homes as number[][]).forEach(([x, z, w, d, t, h], i) => {
    if (KEEP.some(([a, b, r]) => Math.hypot(x - a, z - b) < r + 0.3) || tracks.some((l) => near(l, x, z) < 0.42 + d / 2) || (edge(HELGE, x, z) > 0 && x > -6) || edge(STROM, x, z) > 0) return
    // A lane that is wider here than in life pushes the houses back a little.
    for (const [l, half] of ways) { const q = near(l, x, z); if (q < half + d * 0.4) { if (q < half + 0.06) return; d = Math.max(0.4, (q - half) * 2) } }
    { let k = 1; while (k > 0.55 && plots.some((o) => deep([x, z, w * k, d * k, t], o) > 0.035)) k -= 0.07; if (k <= 0.55) return; w *= k; d *= k; plots.push([x, z, w, d, t]) }
    const c = Math.cos(t), s = Math.sin(t), y = Math.min(...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => H(x + (a * w * c) / 2 + (b * d * s) / 2, z - (a * w * s) / 2 + (b * d * c) / 2)))
    if (y < G) return
    const harbour = near(QUAY, x, z) < 1.3, o = house(kit, root, w, (harbour && h > 0.5 ? 0.95 : h) * (0.9 + 0.22 * dice(i, 4)), d, Math.floor(dice(i, 7) * 97), { gable: w < 0.8 && dice(i, 9) < (harbour ? 0.45 : 0.16) }); o.position.set(x, y, z); o.rotation.y = t; built.push([x, z])
  })
  // The House of Nobility, with its back to the water and two small wings.
  const n = nobles(kit, root); n.position.set(-7.45, H(-7.45, -4.1) - 0.03, -4.1); n.rotation.y = 0.72; n.scale.setScalar(2.3)
  // Strömsborg, a whole island for one office.
  const sb = kit.group(root, -13.4, G, -9.35); sb.rotation.y = 0.5; kit.box(sb, '#e6cf9e', 1.05, 0.6, 0.7); panes(kit, sb, 1.05, 0.7, [0.1, 0.35], 6, 4, [0.07, 0.13]); hip(kit, sb, '#5a5e62', 1.07, 0.72, 0.2, 0.6, 0.7)
  // Birger Jarl’s tower: round, white and older than it looks.
  const t = kit.group(root, -16.7, H(-16.7, -3.9), -3.9); kit.disk(t, '#f3eee2', 0.33, 0.95, 0, -0.2, 0, 0.32, 20); kit.box(t, '#f3eee2', 0.42, 0.72, 0.4, 0.3, -0.1, 0.1); kit.lathe(t, '#6c7f78', [[0.36, 0], [0.24, 0.13], [0.1, 0.2], [0.06, 0.34], [0, 0.4]], 0, 0.75, 0, 16); for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.283; kit.box(t, kit.window, 0.06, 0.1, 0.02, Math.sin(a) * 0.325, 0.42, Math.cos(a) * 0.325).rotation.y = a }
  // The Finnish Church, where somebody small lives behind.
  const fk = kit.group(root, 7.5, H(7.5, -3), -3); kit.box(fk, '#e6b762', 0.75, 0.5 + 0.3, 1.1, 0, -0.3, 0); kit.cut(fk, '#4f4a4c', [[-0.42, 0], [0.42, 0], [0, 0.28]], 1.14, 0, 0.5, 0); panes(kit, fk, 0.75, 1.1, [0.15], 2, 4, [0.09, 0.22]); kit.disk(fk, '#e6b762', 0.09, 0.2, 0, 0.72, 0, 0.09, 8); kit.cone(fk, '#4f4a4c', 0.12, 0.2, 0, 0.92, 0, 8)
  // The shores across the water.
  const far = ['#e4c48c', '#d9b27a', '#eadcbe', '#c98e6a', '#dcd6c4', '#cfa98a'], row = (list: [number, number, number, number, number, number][]) => list.forEach(([x, z, w, h, d, a], i) => { const g = stone(kit, root, far[(i * 5 + 1) % 6], ['#5b5f66', '#6fae98', '#4b5058'][i % 3], w / 2, h / 2, d / 2, 4, false); g.scale.setScalar(2); g.position.set(x, G, z); g.rotation.y = a })
  row([[-16.7, -15.4, 1.6, 1, 1.1, 0.15], [-11.4, -16.3, 2, 1.1, 1.1, 0.1], [-8.9, -16.7, 1.8, 1, 1.1, 0.12], [-16.4, -17.2, 1.4, 0.9, 1, 0.1], [-11.5, -18.1, 1.5, 1, 1, 0.1], [-9.2, -18.4, 1.7, 0.95, 1, 0.1], [-6.9, -18.3, 1.4, 1.05, 1.1, 0.35], [-4.1, -19.6, 1.9, 0.95, 1.2, 0.45], [-6.6, -20.4, 1.6, 1, 1, 0.3], [-3.6, -21.9, 1.6, 0.9, 1, 0.3], [4.8, -22.1, 1.8, 1.05, 1.2, 0.2], [7.3, -21.8, 1.6, 1, 1.2, 0.1], [12.2, -21.7, 1.7, 0.95, 1, 0.5]])
  row([[-9.3, 21.3, 1.7, 1, 0.9, 0.04], [-7, 21.3, 1.6, 1.1, 0.9, 0.03], [-4.9, 21.6, 1.3, 0.95, 0.9, 0], [1.1, 21.5, 1.7, 1, 0.9, 0], [3.2, 21.6, 1.5, 1.1, 0.9, 0], [11.2, 21.1, 1.2, 1, 0.9, 0.45]])
  // Trees where there are some: by the palace, on Riddarholmen, on Strömparterren and round the German churchyard.
  for (const [x, z, h] of [[1.7, -5.6, 0.7], [2.6, -5.5, 0.75], [-12.6, 3.3, 0.8], [-11.5, 4.7, 0.75], [-13.3, 2.6, 0.7], [-16.9, -0.9, 0.7], [-16.5, 0.5, 0.75], [7.5, 3.2, 0.6], [7.6, 4.7, 0.6], [4.9, 5, 0.55], [3.1, -14.5, 0.65], [2.5, -15.6, 0.6], [3.9, -14.2, 0.6], [-0.4, -15.1, 0.6], [0.5, -14.9, 0.55], [2.5, -12.2, 0.6], [2.7, -13.4, 0.6], [-2.6, -14.6, 0.55], [7.2, 13.6, 0.7], [8.1, 14.3, 0.7], [6.4, 13.1, 0.7], [2.2, 10.5, 0.6], [3.4, 10.4, 0.6], [14.6, 9.2, 0.6], [13.6, 12.2, 0.65], [-10.2, 4.9, 0.7], [-9, 4.8, 0.65], [12.4, -9.3, 0.6], [13.3, -8.2, 0.6], [-12.6, -9, 0.6], [-14.1, -8.9, 0.5], [0.2, -19.6, 0.8], [1.5, -20.3, 0.8], [2.6, -20.6, 0.75], [-1.3, -18.7, 0.7], [11.1, -20.9, 0.7], [-6.9, -5.9, 0.6], [-6, -5.1, 0.6]]) if (!built.some(([a, b]) => Math.hypot(a - x, b - z) < 0.65)) kit.tree(root, x, z, h, H(x, z) - 0.02, dice(x, z) > 0.5 ? '#6fa653' : '#86b04f')
  for (const [x, z] of [[2.95, 1.15], [5.75, 1.15], [13.2, -3.6], [14.25, 0.8], [13.5, 5], [12.6, 9], [11.6, 12.9], [-0.35, -6.4], [-11.5, -1.9], [-14.9, 1.7], [8.6, -4], [4.6, -5.1], [10.2, -6.6]]) kit.lamp(root, x, z, H(x, z), 0.6)
  // Slussen: a king on a horse, looking south, and stalls on the square to the west of him.
  { const k = kit.group(root, 9.6, H(9.6, 12.4), 12.4), c = '#5f8272'; k.rotation.y = -1.9; kit.disk(k, '#8d8478', 0.62, 0.05, 0, 0, 0, 0.58, 24); kit.box(k, '#a59d90', 0.75, 0.6, 0.4, 0, 0.05, 0); const h = kit.group(k, 0, 0.65, 0); kit.ball(h, c, 0.24, 0, 0.36, 0, 0.12, 0.11); kit.rod(h, c, [0.18, 0.42, 0], [0.31, 0.6, 0], 0.06); kit.ball(h, c, 0.1, 0.37, 0.61, 0, 0.05, 0.045); for (const x of [-0.16, 0.16]) for (const s of [-1, 1]) kit.rod(h, c, [x, 0.3, s * 0.06], [x + (x > 0 && s > 0 ? 0.1 : 0), x > 0 && s > 0 ? 0.12 : 0, s * 0.06], 0.026); kit.rod(h, c, [-0.23, 0.38, 0], [-0.3, 0.14, 0], 0.03); kit.disk(h, c, 0.06, 0.26, 0, 0.46, 0, 0.075, 10); kit.ball(h, c, 0.06, 0, 0.77, 0); kit.rod(h, c, [0, 0.66, 0.06], [0.16, 0.6, 0.14], 0.024) }
  for (const [x, z, c, a] of [[2.9, 9.8, '#c23b2a', 0.1], [3.6, 9.95, '#2f6b4f', -0.1], [4.3, 10.1, '#1f5d86', -0.1]] as const) { const q = kit.group(root, x, H(x, z), z); q.rotation.y = a; kit.box(q, '#9a7a55', 0.5, 0.16, 0.26); for (let i = 0; i < 5; i++) kit.ball(q, ['#e8862f', '#d8343c', '#86b04f', '#fbcb16', '#f4a6c0'][(i + Math.round(x)) % 5], 0.045, -0.18 + i * 0.09, 0.19, 0.03); for (const s of [-1, 1]) kit.rod(q, '#f4efe2', [s * 0.24, 0, -0.12], [s * 0.24, 0.46, -0.12], 0.012); for (let i = 0; i < 6; i++) kit.box(q, i % 2 ? '#fbf8ef' : c, 0.092, 0.02, 0.42, -0.23 + i * 0.092, 0.45, 0.02).rotation.x = 0.25 }
  return { road, rail, metro, quay: quay.curve, lanes }
}
