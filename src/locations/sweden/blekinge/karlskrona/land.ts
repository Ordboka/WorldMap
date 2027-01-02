// The ground of Karlskrona: islands. The town has the largest one, the navy has the southern half of it, and the sea has the rest.
import * as T from 'three'
import { TAU, dice, lerp, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { chart } from '@/locations/norway/buskerud/kongsberg/ways'
import coast from './coast.json'

/** The rim, and the level of the town. The sea is at 0. */
export const R = 20, G = 0.3
/** Real places on the island: north is away from the camera, directions are true, and distances shrink the further out one gets. The middle has seventeen units to the kilometre, and the rim is seven and a half kilometres away. */
const CENTER = [56.159, 15.587], EAST = 111.32 * Math.cos((CENTER[0] * Math.PI) / 180), NEAR = 0.4, WIDE = 6.7
export const at = (lat: number, lon: number): P2 => { const x = (lon - CENTER[1]) * EAST, z = -(lat - CENTER[0]) * 110.57, r = Math.hypot(x, z) || 1e-6, k = (WIDE * Math.log(1 + r / NEAR)) / r; return [x * k, z * k] }

// The coast from OpenStreetMap, as the distance to the nearest shore in hundredths, on a grid of this projection. Below zero is water.
const flat = Int8Array.from(atob(coast.shore), (c) => c.charCodeAt(0)), W = coast.size, HALF = ((W - 1) / 2) * coast.grid
function charted(x: number, z: number) {
  const u = Math.min(W - 1.001, Math.max(0, (x + HALF) / coast.grid)), v = Math.min(W - 1.001, Math.max(0, (z + HALF) / coast.grid)), i = Math.floor(u), j = Math.floor(v), q = (a: number, b: number) => flat[b * W + a] / 100
  return lerp(lerp(q(i, j), q(i + 1, j), u - i), lerp(q(i, j + 1), q(i + 1, j + 1), u - i), v - j)
}
/** Where the finds are. Kungsholmen lies closer to the town than it should, or nobody would ever go there. */
export const SQUARE: P2 = [0.1, -2.95], CLOCK: P2 = [-0.66, 1.35], ROSE: P2 = [3.05, 2.6], ROPE: P2 = [-0.85, 7.4], CRANE: P2 = [-6.1, 0.72], HALL: P2 = [7.15, -2.35], FORT: P2 = [1.2, 13.4]
/** How far the ropewalk is turned: it lies along its island. */
export const TILT = -0.42
/** Made by people: [x, z, radius], land where there was too little of it, and water where a ship has to pass. */
const FILL: [number, number, number][] = [[-2.2, 7.1, 1.0], [-1.3, 7.55, 1.15], [-0.5, 7.7, 1.0], [0.3, 7.75, 0.75], [7.1, -2.2, 1.05], [6.6, -2.4, 0.95], [FORT[0], FORT[1], 1.7]]
const DIG: [number, number, number][] = [[-7.35, 1.15, 0.85], [-7.4, 0.5, 0.7], [-7.3, 1.9, 0.7], [8.2, -0.75, 0.8], [7.55, -0.7, 0.62], [9.2, -0.8, 0.75], [10.1, -0.9, 0.7], [0.2, 18.3, 1.2], [0.25, 9.15, 0.72], [1.05, 9.4, 0.62], [-7.0, 1.9, 0.6], [-6.45, 2.0, 0.62], [-5.75, 1.98, 0.5]]
/** How far it is to the shore: above zero on land, below zero in the water. */
export function shore(x: number, z: number) {
  let e = charted(x, z); for (const [a, b, r] of FILL) e = Math.max(e, r - Math.hypot(x - a, z - b)); for (const [a, b, r] of DIG) e = Math.min(e, Math.hypot(x - a, z - b) - r)
  // A harbour with a wall all around and one way in.
  const u = x - FORT[0], v = z - FORT[1] - 0.45; return Math.min(e, Math.hypot(u, v) - 0.62, Math.max(Math.abs(u) - 0.17, -v))
}
const known = new Map<string, number>()
export const wet = (x: number, z: number) => { const k = `${x.toFixed(2)},${z.toFixed(2)}`; let d = known.get(k); if (d === undefined) known.set(k, (d = shore(x, z))); return d }
/** Granite that the ice has sat on: low, round and never quite flat. The town was levelled long ago. */
export const hills = (x: number, z: number) => { const far = ramp(Math.hypot(x - 0.2, z - 0.4), 8.6, 10.5) * (1 - ramp(2.1 - Math.hypot(x - FORT[0], z - FORT[1]), 0, 0.5)), bump = 0.12 * Math.sin(x * 0.8 + 1.2 * Math.sin(z * 0.6)) + 0.1 * Math.sin(z * 1.1 - x * 0.35); return lerp(G, G - 0.05 + bump + 0.03 * Math.max(0, -z - 10), far * ramp(wet(x, z), 0.1, 1.2)) }
/** The banks of a road that crosses the railway stop at the railway. */
const cutting = (x: number, z: number, y: number) => { for (const q of ways.way('rail').dots) if (Math.abs(q.x - x) < 0.9 && Math.abs(q.z - z) < 0.9) y = Math.min(y, q.y - 0.05 + Math.max(0, Math.hypot(q.x - x, q.z - z) - 0.36) * 1.3); return y }
export const height = (x: number, z: number) => lerp(-0.25, cutting(x, z, ways.bed(x, z, hills(x, z))), ramp(wet(x, z), -0.1, 0.1))

const over = (at: P2, up = 0.46, open = 0.95, slope = 1.3) => ({ at, up, open, slope, over: true })
/** Streets and rails, after the map. */
export const ways = chart({
  e22: { half: 0.17, line: [[-19.1, -5.6], [-17.2, -9.4], [-14.6, -12.7], [-12, -14.8], [-9.4, -16.4], [-6, -17.6], [-2.5, -18.4], [0.5, -18.6], [3, -18.2], [5.4, -17.2], [7.4, -16], [9.6, -14.7], [12, -13.3], [14.6, -11.8], [16.6, -9.6], [18, -7.4], [19.2, -5]], lifts: [over([8.5, -15.4], 0.46, 0.75, 1.8)] },
  link: { half: 0.17, line: [[11.3, -13.7], [10.3, -13.5], [9.0, -13.0], [8.0, -12.5], [7.2, -12], [6.4, -11.2], [4.4, -10.7], [2.4, -10], [1, -9.4], [0.45, -8.6], [0.1, -7.6], [-0.5, -7.2]] },
  west: { half: 0.13, line: [[-0.3, -7.24], [-1.4, -7.1], [-2.8, -6.95], [-3.45, -6.4], [-3.72, -5.5], [-3.6, -4.6], [-4, -3.9], [-4.65, -3.38], [-5.95, -3.35]] },
  bjork: { half: 0.11, line: [[-5.95, -3.35], [-5.95, -3.9], [-6.7, -4.05], [-7.3, -4.35], [-8.35, -4.35], [-8.72, -5], [-8.5, -6.1], [-7.7, -7.3]] },
  yard: { half: 0.11, line: [[-5.95, -3.35], [-6.2, -2.4], [-5.55, -1.4], [-5.35, -0.55], [-4.6, -0.28], [-2.7, -0.14], [-0.6, -0.08], [0.45, 0], [2, 0.03], [3.55, 0.1]] },
  east: { half: 0.13, line: [[0.12, -7.75], [1.1, -7.88], [2.1, -7.72], [2.85, -7.15], [3.9, -6.05], [4.7, -5], [5.25, -4.2], [5.45, -3.3], [5.42, -2.28]] },
  stum: { half: 0.1, line: [[5.42, -2.28], [5.95, -2.1], [6.28, -1.7], [6.3, -0.9], [6.42, -0.2]] },
  drott: { half: 0.11, line: [[2.85, -7.15], [2.6, -6.9], [2.8, -5.9], [3.1, -4.4], [3.32, -2.8], [3.5, -1.2], [3.55, 0.1]] },
  borg: { half: 0.11, line: [[1.05, -7.88], [1.12, -6.4], [1.25, -5.0], [1.38, -4.12]] },
  land: { half: 0.11, line: [[-1.4, -7.1], [-1.24, -6.4], [-1.45, -5.2], [-1.66, -4.12]] },
  norra: { half: 0.11, line: [[-3.62, -4.42], [-2.75, -4.05], [-1.66, -4.12], [0, -4.16], [1.4, -4.12], [3.12, -3.85], [5.42, -3.3]] },
  kyrk: { half: 0.1, line: [[1.75, -2.02], [3.38, -1.95], [5.42, -2.2]] },
  sodra: { half: 0.11, line: [[-5.5, -1.3], [-4, -1.22], [-1.5, -1.24], [0.5, -1.2], [1.8, -1.12], [3.52, -0.9], [5.0, -0.72]] },
  ronn: { half: 0.1, line: [[-6.18, -2.4], [-4.1, -2.4], [-2.2, -2.36], [-1.95, -1.8], [-1.75, -1.24]] },
  axis: { half: 0.1, line: [[-0.35, -7.25], [-0.2, -6.2], [-0.32, -5], [-0.42, -4.16]] },
  axis2: { half: 0.1, line: [[-0.5, -1.22], [-0.56, -0.6], [-0.6, -0.08]] },
  vallg: { half: 0.1, line: [[0.6, 0], [0.45, 0.9], [0.55, 1.5], [1.7, 1.62], [3.2, 1.55], [4.5, 1.35]] },
  smed: { half: 0.1, line: [[-2.65, -0.14], [-2.62, 1.2], [-2.7, 2.6], [-2.2, 3.35], [-0.6, 3.5], [1.4, 3.55]] },
  varv: { half: 0.1, line: [[-5.1, -0.42], [-4.75, 0.5], [-4.6, 1.6], [-4.35, 2.8], [-4.2, 4], [-3.95, 5.0], [-3.45, 5.75], [-2.6, 6.2]] },
  lango: { half: 0.11, line: [[-1.4, -7.1], [-1.55, -8.2], [-1.35, -9.3], [-1.6, -10.4], [-2.1, -11.6], [-1.6, -12.8]] },
  berg: { half: 0.12, line: [[2.4, -10], [1.6, -11.4], [1.4, -12.9], [2.6, -13.2], [4, -13.05]] },
  aspo: { half: 0.11, line: [[-5.7, 16.6], [-7.4, 15.9], [-9.4, 15.1], [-11, 14.4], [-12.2, 13.3]] },
  sturko: { half: 0.11, line: [[4.6, 17.3], [6.6, 16.2], [8.6, 15.1], [10.6, 13.6], [11.2, 12.4]] },
  hasslo: { half: 0.12, line: [[-15.8, 12], [-17, 10.4], [-18.3, 7.6]] },
  rail: { rail: true, line: [[7.7, -18.3], [8.6, -16.8], [8.55, -15.4], [8.2, -14.2], [6.9, -13.8], [5.4, -14.05], [4.5, -13.7], [4.3, -12.5], [3.3, -11.95], [2.3, -11.6], [1.35, -10.4], [0.3, -9.55], [-0.45, -8.9], [-0.72, -8.2], [-0.79, -7.6]] },
}, (x, z) => hills(x, z), (x, z, h) => wet(x, z) < 0.1 + h * 0.4)

/** Where nobody may build or plant: [x, z, half the width, half the depth]. */
export const KEEP: [number, number, number, number][] = [
  // The park between the square and the navy yard: nothing tall, or nobody would see the square.
  [0.45, -1.62, 0.5, 0.16], [0.45, -0.68, 0.5, 0.22],
  [SQUARE[0], SQUARE[1], 1.95, 0.98], [CLOCK[0], CLOCK[1] - 0.05, 1.22, 1.0], [ROSE[0], ROSE[1], 1.0, 1.05], [ROPE[0], ROPE[1], 1.7, 1.25], [0.5, 8.3, 1.3, 0.8], [CRANE[0] + 0.1, CRANE[1] + 0.3, 0.95, 1.1], [-6.1, -0.6, 0.85, 0.8], [HALL[0], HALL[1] + 0.2, 1.3, 1.25], [FORT[0], FORT[1], 1.8, 1.8],
  [-1.3, -7.75, 0.42, 0.75], [-5.1, -3.75, 0.6, 0.3], [6.35, -4.3, 0.4, 0.3], [4.7, 2.0, 0.5, 0.5],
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
  for (let i = 0; i < 220; i++) { const [a, b] = [i, i + 1].map((k) => { const a = (k / 220) * TAU, x = Math.cos(a) * (R - 0.02), z = Math.sin(a) * (R - 0.02); return [x, height(x, z), z] }); if (Math.max(a[1], b[1]) < 0) continue; c.set('#dfe6ec'); for (const q of [a, b, [a[0], -0.1, a[2]], b, [b[0], -0.1, b[2]], [a[0], -0.1, a[2]]]) { pos.push(...q); col.push(c.r, c.g, c.b) } }
  const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); kit.mesh(p, g, '#ffffff')
  return (x: number, z: number) => { const i = Math.floor(x / GRID), j = Math.floor(z / GRID), u = x / GRID - i, v = z / GRID - j, a = high(i, j), b = high(i + 1, j), d = high(i, j + 1), e = high(i + 1, j + 1); return (i + j) % 2 ? (u + v < 1 ? a + (b - a) * u + (d - a) * v : e + (d - e) * (1 - u) + (b - e) * (1 - v)) : u > v ? a + (b - a) * u + (e - b) * v : a + (e - d) * u + (d - a) * v }
}
export type Ground = ReturnType<typeof terrain>
