// The ground of Karlstad: a delta. The river splits north of the town, and what it leaves between its arms is flat, square and surrounded by water.
import * as T from 'three'
import { TAU, dice, lerp, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { readRelief, type ReliefData } from '@/engine/relief'
import { chart } from '@/locations/norway/buskerud/kongsberg/ways'
import coast from './coast.json'
import data from './relief.json'

/** The rim, and the level of the town. The water is at 0. */
export const R = 20, G = 0.3
/** Real places on the island: north is away from the camera, directions are true, and distances shrink the further out one gets. The middle has seventeen units to the kilometre, and the rim is eight kilometres away. */
const CENTER = [59.3813, 13.5052], EAST = 111.32 * Math.cos((CENTER[0] * Math.PI) / 180), NEAR = 0.4, WIDE = 6.7
export const at = (lat: number, lon: number): P2 => { const x = (lon - CENTER[1]) * EAST, z = -(lat - CENTER[0]) * 110.57, r = Math.hypot(x, z) || 1e-6, k = (WIDE * Math.log(1 + r / NEAR)) / r; return [x * k, z * k] }

// Klarälven, its arms and Vänern from OpenStreetMap, as the distance to the nearest shore in hundredths, on a grid of this projection. Below zero is water.
const flat = Int8Array.from(atob(coast.shore), (c) => c.charCodeAt(0)), W = coast.size, HALF = ((W - 1) / 2) * coast.grid
function charted(x: number, z: number) {
  const u = Math.min(W - 1.001, Math.max(0, (x + HALF) / coast.grid)), v = Math.min(W - 1.001, Math.max(0, (z + HALF) / coast.grid)), i = Math.floor(u), j = Math.floor(v), q = (a: number, b: number) => flat[b * W + a] / 100
  return lerp(lerp(q(i, j), q(i + 1, j), u - i), lerp(q(i, j + 1), q(i + 1, j + 1), u - i), v - j)
}
const line = (pts: P2[]) => new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal')
/** Pråmkanalen, dug for barges. Now the boat buses go there. */
export const canal = line([[1.5, -3.85], [1.7, -3.29], [2.39, -2.33], [3.11, -1.2], [3.71, 0], [4.25, 1.08], [4.61, 2.09], [4.49, 3.11], [4.07, 4.07], [3.71, 5.26], [3.35, 6.34], [3.45, 7.4]])
const ditch = canal.getSpacedPoints(150)
/** Where the finds are. */
export const BRIDGE: P2 = [4.72, -3.76], BISHOP: P2 = [-2.6, -2.32], TOWER: P2 = [-0.08, 5.02], SAND: P2 = [-1.75, -4.35], SOLA: P2 = [-2.92, -0.28], LODGE: P2 = [-2.3, 2.02], DANCE: P2 = [16, -5.75], PEACE: P2 = [-1.55, 0.86]
/** How long the old bridge is, from bank to bank. The river makes room for its twelve arches. */
export const SPAN = 1.92
/** How far it is to the shore: above zero on land, below zero in the water. */
export function shore(x: number, z: number) {
  let e = charted(x, z); for (const p of ditch) e = Math.min(e, Math.hypot(p.x - x, p.z - z) - 0.16)
  if (Math.abs(x - BRIDGE[0]) < 1.6) e = Math.min(e, Math.abs(z - BRIDGE[1]) - SPAN / 2 + 0.05 + 0.6 * ramp(Math.abs(x - BRIDGE[0]), 0.3, 1.5))
  // The island below the bridge begins a little further down here, so that one can see through all the arches.
  return x > 4 && x < 5.35 && Math.abs(z - BRIDGE[1]) < 0.6 ? Math.min(e, -0.2) : e
}
const raw = readRelief(data as ReliefData, { perKm: 1, rise: 1, rim: 99, center: CENTER as [number, number], away: 0, soft: 2 })
const metres = (x: number, z: number) => { const r = Math.hypot(x, z) || 1e-6, km = NEAR * (Math.exp(r / WIDE) - 1), u = (x / r) * km, v = (z / r) * km, o = km * 0.07 + 0.03; let m = raw.metres(u, v) * 2; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) m += raw.metres(u + a * o, v + b * o); return m / 6 }
/** Level ground: [x, z, how far, how high, how long the slope]. */
const SITES: [number, number, number, number, number][] = [[0.4, 0.6, 7.6, G, 1.8], [DANCE[0], DANCE[1], 1.7, G + 0.08, 0.9]]
export const hills = (x: number, z: number) => { let y = G - 0.02 + Math.max(0, metres(x, z) - 53) * 0.012; for (const [a, b, r, h, soft] of SITES) y = lerp(h, y, ramp(Math.hypot(x - a, z - b), r, r + soft)); return lerp(Math.min(y, G), y, ramp(wet(x, z), 0.2, 1.2)) }
const known = new Map<string, number>()
export const wet = (x: number, z: number) => { const k = `${x.toFixed(2)},${z.toFixed(2)}`; let d = known.get(k); if (d === undefined) known.set(k, (d = shore(x, z))); return d }
/** The banks of a road that crosses the railway stop at the railway, also where that is on a bridge of its own. */
const cutting = (x: number, z: number, y: number) => { for (const q of ways.way('rail').dots) if (Math.abs(q.x - x) < 0.9 && Math.abs(q.z - z) < 0.9) y = Math.min(y, q.y - 0.05 + Math.max(0, Math.hypot(q.x - x, q.z - z) - 0.36) * 1.3); return y }
export const height = (x: number, z: number) => lerp(-0.25, cutting(x, z, ways.bed(x, z, hills(x, z))), ramp(wet(x, z), -0.1, 0.13))

const over = (at: P2, up = 0.46, open = 0.95, slope = 1.3) => ({ at, up, open, slope, over: true })
/** Streets and rails, after the map. */
export const ways = chart({
  e18: { half: 0.19, line: [[-19.86, -0.84], [-17.95, -0.12], [-15.31, 0.84], [-12.68, -0.48], [-10.29, -1.79], [-8.61, -2.99], [-7.18, -5.03], [-5.5, -7.54], [-3.59, -10.17], [-1.79, -11.37], [0, -11.61], [1.79, -11.25], [4.31, -10.35], [6.22, -10.05], [9.45, -10.29], [11.49, -10.05], [13.16, -8.93], [15.19, -8], [17.35, -8], [19.14, -8.6]], lifts: [over([-9.72, -2.2], 0.44, 0.85, 1.8)] },
  vast: { half: 0.13, line: [[-3.77, 3.25], [-3.98, 1.56], [-4.01, 0.18], [-4.55, -0.74], [-4.76, -1.91], [-4.93, -4.43], [-4.67, -6.7], [-4.07, -8.38], [-2.99, -10.65]] },
  hamn: { half: 0.145, line: [[-6.16, 2.54], [-4.07, 3.23], [-2.39, 3.55], [-0.72, 3.7], [0.6, 3.6], [1.79, 3.18], [3.11, 2.4], [4.07, 1.6], [5.2, 0.3], [6.1, -0.86], [7.12, -2.25], [8.08, -3.75], [8.55, -4.9], [9.05, -6], [9.5, -7.18]] },
  torgg: { half: 0.13, line: [[-0.69, 3.7], [-0.72, 1.32], [-0.72, -0.24], [-0.6, -1.44], [-0.5, -2.75], [0, -3.89], [0.6, -4.91], [1.26, -6.22], [0.74, -7.42], [0.9, -8.85], [2.03, -9.69], [4.07, -10.29]] },
  kung: { half: 0.11, line: [[-4, 0.24], [-2.39, 0.3], [-0.72, 0.4], [0.24, 0.43], [1.79, 0.5], [2.87, 0.6], [3.71, 0.4], [4.67, 0.48], [5.12, 0.4]] },
  drott: { half: 0.11, line: [[-3.98, 1.3], [-2.39, 1.33], [-0.72, 1.42], [1.2, 1.46], [2.51, 1.34], [2.87, 0.6]] },
  tingv: { half: 0.11, line: [[-5.86, 2.55], [-5.03, 2.3], [-3.83, 2.6], [-2.39, 2.84], [-0.72, 2.84], [1.2, 2.81], [2.27, 2.9]] },
  herr: { half: 0.11, line: [[-3.2, -1.33], [-1.91, -1.36], [-0.6, -1.36], [1.2, -1.29], [2.75, -1.1]] },
  ny: { half: 0.12, line: [[-0.5, -2.75], [1.2, -2.51], [2.33, -2.45], [3.47, -2.09], [4.61, -1.7], [4.79, -0.9], [6, -0.75]] },
  vtorg: { half: 0.1, line: [[-1.95, -1.36], [-1.95, -2.4], [-1.95, -3.35]] },
  stenb: { half: 0.12, line: [[4.68, -1.68], [4.72, -2.3], [4.72, -2.81]] },
  stenn: { half: 0.12, line: [[4.72, -4.71], [4.68, -5.4], [4.6, -6.4], [4.55, -7.54], [4.31, -10.29]] },
  v236: { half: 0.15, line: [[9.45, -10.29], [9.51, -7.18], [10.11, -5.14], [10.53, -3.11], [10.47, -1.2], [9.21, -0.48], [8.67, 1.2], [8.38, 3.59], [7.66, 5.5], [6.22, 7.18], [4.67, 8.38], [3.11, 9.57], [1.56, 10.53], [-0.6, 11.61], [-2.99, 12.32], [-4.43, 12.92], [-3.83, 14], [-1.44, 15.31], [0, 16.99], [0.6, 19.86]], lifts: [over([10.13, -5.1], 0.42, 0.65, 1.2)] },
  hamnl: { half: 0.14, line: [[-9.21, 5.74], [-6.34, 5.56], [-4.19, 6.34], [-1.2, 7.18], [0.96, 8.26], [2.99, 9.51]] },
  klara: { half: 0.14, line: [[-6.4, 5.5], [-7.06, 4.19], [-7.36, 2.63], [-7.96, 1.32], [-8.11, 0], [-8.11, -1.79], [-7.9, -3.83]], lifts: [over([-7.36, 2.63], 0.46, 0.95, 1.2)] },
  marie: { half: 0.12, line: [[-9.21, 5.74], [-9.33, 7.18], [-8.61, 9.21], [-7.42, 11.49], [-6.22, 13.04], [-4.55, 13.04]] },
  farj: { half: 0.13, line: [[4.07, -10.41], [3.11, -12.08], [1.2, -13.64], [-0.6, -14.72], [-2.87, -15.43], [-4.19, -16.51], [-5.14, -19.02]] },
  skare: { half: 0.13, line: [[-12.68, -0.48], [-12.8, 3.59], [-13.04, 6.58], [-13.28, 9.57], [-12.56, 12.2]] },
  r63: { half: 0.14, line: [[9.45, -10.29], [8.85, -11.96], [7.18, -14.36], [5.98, -16.51], [6.1, -19.62]] },
  univ: { half: 0.12, line: [[11.49, -10.05], [12.56, -11.01], [11.01, -13.52], [10.05, -16.03], [10.29, -17.23]] },
  alster: { half: 0.12, line: [[13.3, -8.85], [13.9, -7], [14.9, -6.1], [16, -5.75], [17.4, -5.62], [19.2, -6.2]] },
  tull: { half: 0.12, line: [[-1.12, 5.05], [-1.12, 6.1], [-1.2, 7.18]] },
  rail: { rail: true, line: [[-11.13, -16.51], [-8.97, -16.03], [-6.46, -15.85], [-5.44, -14.6], [-6.1, -12.44], [-7.78, -8.85], [-9.21, -4.79], [-9.72, -2.2], [-9.21, 0.12], [-8.49, 1.44], [-7.36, 2.63], [-5.86, 3.45], [-3.83, 4.0], [-2.39, 4.3], [-0.6, 4.45], [0.72, 4.33], [2.15, 3.8], [3.59, 2.9], [4.84, 1.88], [6.4, 0.05], [7.66, -1.8], [8.67, -3.55], [9.27, -4.61], [10.13, -5.1], [11.61, -5.03], [13.4, -4.55], [15.55, -4.01], [17.11, -4.35], [19.38, -4.6]] },
}, (x, z) => hills(x, z), (x, z, h) => wet(x, z) < 0.1 + h * 0.4)

/** Where nobody may build or plant: [x, z, half the width, half the depth]. */
export const KEEP: [number, number, number, number][] = [
  [BRIDGE[0], -2.55, 0.95, 0.5], [BRIDGE[0], -5, 0.95, 0.45], [2.6, -3.6, 0.4, 0.3], [BISHOP[0] - 0.15, BISHOP[1] + 0.12, 0.95, 0.85], [TOWER[0] + 0.05, TOWER[1] + 0.55, 0.85, 1.15], [-0.4, 7.7, 0.5, 0.3], [SAND[0] + 0.05, SAND[1] + 0.2, 1.05, 0.9], [-2.75, -5.25, 0.45, 0.35], [-1.5, -2.45, 0.5, 0.5], [SOLA[0], SOLA[1] - 0.2, 0.75, 0.72],
  [-3.45, 0.77, 0.45, 0.4], [-1.85, 0.8, 1.15, 0.65], [LODGE[0], LODGE[1], 1.2, 0.62], [LODGE[0], 2.95, 1.1, 0.5], [1.13, -0.42, 0.84, 0.74], [-3.75, 3.62, 0.95, 0.25], [DANCE[0], DANCE[1] + 0.4, 1.5, 1.1], [DANCE[0] + 0.3, DANCE[1] - 0.9, 0.8, 0.5], [-1.24, -13.9, 0.95, 0.6], [14.6, -9.7, 0.8, 0.45],
]
export const kept = (x: number, z: number, r: number) => KEEP.some(([a, b, w, d]) => Math.abs(x - a) < w + r && Math.abs(z - b) < d + r)

const GRID = 0.18, N = Math.ceil(R / GRID), corner = (i: number, j: number): P2 => { const x = i * GRID, z = j * GRID, d = Math.hypot(x, z), rim = R - 0.02; return d > rim ? [(x * rim) / d, (z * rim) / d] : [x, z] }
/** The island in flat facets. Returns the height of the ground as it is drawn. */
export function terrain(kit: Kit, p: T.Object3D, color: (y: number, steep: number, wobble: number, x: number, z: number) => string) {
  const at = new Map<number, number>(), high = (i: number, j: number) => { const k = (i + 500) * 1000 + j + 500; let y = at.get(k); if (y === undefined) at.set(k, (y = height(...corner(i, j)))); return y }
  const pos: number[] = [], col: number[] = [], c = new T.Color(), spot = (i: number, j: number) => { const [x, z] = corner(i, j); return [x, high(i, j), z] }
  for (let i = -N; i < N; i++) for (let j = -N; j < N; j++) {
    if (Math.hypot((i + 0.5) * GRID, (j + 0.5) * GRID) > R + GRID) continue
    const q = [spot(i, j), spot(i + 1, j), spot(i, j + 1), spot(i + 1, j + 1)]
    for (const tri of (i + j) % 2 ? [[0, 2, 1], [1, 2, 3]] : [[0, 2, 3], [0, 3, 1]]) {
      const [a, b, d] = tri.map((k) => q[k]), ys = [a[1], b[1], d[1]], area = Math.abs((b[0] - a[0]) * (d[2] - a[2]) - (d[0] - a[0]) * (b[2] - a[2])); if (area < 1e-5 || Math.max(...ys) < -0.1) continue
      c.set(color((ys[0] + ys[1] + ys[2]) / 3, (Math.max(...ys) - Math.min(...ys)) / GRID, dice(i * 2 + tri[1], j), (a[0] + b[0] + d[0]) / 3, (a[2] + b[2] + d[2]) / 3)); for (const v of [a, b, d]) { pos.push(...v); col.push(c.r, c.g, c.b) }
    }
  }
  for (let i = 0; i < 220; i++) { const [a, b] = [i, i + 1].map((k) => { const a = (k / 220) * TAU, x = Math.cos(a) * (R - 0.02), z = Math.sin(a) * (R - 0.02); return [x, height(x, z), z] }); if (Math.max(a[1], b[1]) < 0) continue; c.set('#7da24e'); for (const q of [a, b, [a[0], -0.1, a[2]], b, [b[0], -0.1, b[2]], [a[0], -0.1, a[2]]]) { pos.push(...q); col.push(c.r, c.g, c.b) } }
  const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); kit.mesh(p, g, '#ffffff')
  return (x: number, z: number) => { const i = Math.floor(x / GRID), j = Math.floor(z / GRID), u = x / GRID - i, v = z / GRID - j, a = high(i, j), b = high(i + 1, j), d = high(i, j + 1), e = high(i + 1, j + 1); return (i + j) % 2 ? (u + v < 1 ? a + (b - a) * u + (d - a) * v : e + (d - e) * (1 - u) + (b - e) * (1 - v)) : u > v ? a + (b - a) * u + (e - b) * v : a + (e - d) * u + (d - a) * v }
}
export type Ground = ReturnType<typeof terrain>
