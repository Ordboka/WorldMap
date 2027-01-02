// The ground of Varberg, seen from the sea: the harbour behind Getterön on the left, the fortress on its rock in the middle, the bay of Apelviken on the right, and hills behind the town.
import * as T from 'three'
import { TAU, dice, lerp, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { readRelief, type ReliefData } from '@/engine/relief'
import { chart } from '@/locations/norway/buskerud/kongsberg/ways'
import data from './relief.json'

/** The rim, and the level of the town. The sea is at 0. */
export const R = 16.5, G = 0.36
/** Away from the camera is this bearing: over the fortress and in over the land. North is on the left. */
export const AWAY = 80
/** Real places on the island: directions are true, and distances shrink the further out one gets. The fortress and the bay with the surfers have been given more room than they have. */
const CENTER = [57.1052, 12.2452], EAST = 111.32 * Math.cos((CENTER[0] * Math.PI) / 180), CO = Math.cos((AWAY * Math.PI) / 180), SI = Math.sin((AWAY * Math.PI) / 180), NEAR = 0.34, WIDE = 6.6
export const at = (lat: number, lon: number): P2 => { const e = (lon - CENTER[1]) * EAST, n = (lat - CENTER[0]) * 110.57, x = e * CO - n * SI, z = -(e * SI + n * CO), r = Math.hypot(x, z) || 1e-6, k = (WIDE * Math.log(1 + r / NEAR)) / r; return [x * k, z * k] }
/** The gale comes from the south-west, and everything leans this way. */
export const WIND: P2 = [-0.62, -0.78]

/** The coast after OpenStreetMap: the bird bay, Getterön, the basins of the harbour, the fortress, the cliffs, Subbe and Apelviken. */
const COAST: P2[] = [[-24, -5], [-16.6, -3.9], [-15.3, -2.2], [-14.4, -0.8], [-14.1, 1.2], [-14.3, 3], [-13.9, 5], [-14.2, 7], [-13.4, 8.6], [-12.2, 10.2], [-10.9, 11.2], [-10.7, 12.2], [-9.4, 13.2], [-7.9, 13.9], [-7.2, 13.5], [-8, 12.6], [-9.1, 11.9], [-9.3, 11.2], [-8.4, 11.1], [-6.4, 11.6], [-5.5, 11.2], [-6.4, 10.5], [-7.9, 10], [-8.2, 9.3], [-7.4, 9], [-7.9, 8.5], [-7, 8.2], [-6.8, 7.6], [-7.2, 7.1], [-8, 6.9], [-9.6, 6.7], [-10.4, 5.5], [-11.4, 5.1], [-11.6, 3.9], [-11.5, 3.2], [-12.2, 3], [-12.5, 2], [-12.4, 1], [-11.9, 1], [-11.1, 2.2], [-10.8, 2.2], [-10.5, 0.4], [-10.3, 0.4], [-8.7, 2], [-8.5, 1.9], [-8.6, 0.1], [-9.6, -1.1], [-9.3, -2.4], [-5.9, -1.1], [-5.9, -0.3], [-5.5, 0.4], [-5.6, 1.1], [-5, 1.6], [-4.65, 2.3], [-4.7, 3.2], [-4.6, 5], [-3.6, 5.5], [-1.5, 5.7], [0.4, 5.6], [1.2, 5.1], [1.9, 4.5], [3.2, 4.35], [4.4, 4.1], [5.5, 3.75], [6.6, 3.6], [7.3, 2.7], [8.1, 2.9], [8.8, 4.2], [9.4, 4.5], [9.6, 3.6], [10.2, 3.4], [10.3, 4.6], [10.1, 5.9], [10.7, 6.1], [11.1, 5], [11.4, 3.4], [11.6, 1.9], [11.9, 0.9], [12.7, 0.45], [13.8, 0.35], [14.7, 0.7], [15.2, 1.4], [15.3, 2.5], [15.8, 3.3], [24, 4.5], [24, -24], [-24, -24]]
/** Balgö and the skerries outside. */
const ISLES: P2[][] = [[[-4.6, 9.2], [-3.7, 9.5], [-2.7, 10.2], [-2, 10.3], [-1.9, 10.9], [-2.7, 11], [-3.4, 10.7], [-4, 10.2]], [[6.4, 7.5], [6.7, 7.4], [6.8, 7.7], [6.5, 7.8]], [[-15.6, 7.2], [-15.2, 7.4], [-14.9, 8.4], [-15.4, 8.3]], [[-12.9, 11.2], [-12.2, 11.9], [-11.8, 12.6], [-12.4, 12.4]]]
const side = (poly: P2[], x: number, z: number) => { let d = 1e9, inn = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [ax, az] = poly[j], [bx, bz] = poly[i], ux = bx - ax, uz = bz - az, q = Math.min(1, Math.max(0, ((x - ax) * ux + (z - az) * uz) / (ux * ux + uz * uz || 1))); d = Math.min(d, Math.hypot(x - ax - ux * q, z - az - uz * q)); if (az > z !== bz > z && x < ax + ((z - az) * ux) / uz) inn = !inn } return inn ? d : -d }
/** How far it is to the shore: above zero on land, below zero in the water. */
export function shore(x: number, z: number) { let e = side(COAST, x, z); if (e < 0) for (const p of ISLES) e = Math.max(e, side(p, x, z)); return e }
const raw = readRelief(data as ReliefData, { perKm: 1, rise: 1, rim: 99, center: CENTER as [number, number], soft: 2 })
export const metres = (x: number, z: number) => { const r = Math.hypot(x, z) || 1e-6, km = NEAR * (Math.exp(r / WIDE) - 1), a = (x / r) * km, b = (z / r) * km, e = a * CO - b * SI, n = -(a * SI + b * CO), o = km * 0.07 + 0.03; let m = raw.metres(e, -n) * 2; for (const [p, q] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) m += raw.metres(e + p * o, -n + q * o); return m / 6 }

/** Where the finds are. */
export const FORT: P2 = [-1.75, 3.85], PARK: P2 = [-0.9, 1.05], BATH: P2 = [-6.35, 2.75], SURF: P2 = [13.2, 0.9], TUBS: P2 = [3.3, 3.2], PIT: P2 = [8.9, 0.7], CHURCH: P2 = [-0.4, -4.6], SQUARE: P2 = [0.75, -4.1]
/** Level ground: [x, z, how far, how high, how long the slope]. */
const SITES: [number, number, number, number, number][] = [[-1, 1, 5.2, G, 2], [FORT[0], FORT[1], 2.7, G, 0.8], [TUBS[0], TUBS[1] - 0.3, 1.5, G - 0.03, 0.9], [PIT[0], PIT[1], 1.15, G + 0.12, 0.8], [SURF[0], SURF[1] - 1.6, 1.3, G - 0.06, 0.9], [-5.9, -4.15, 0.75, G + 0.26, 0.8], [9.75, -9.7, 0.7, G + 0.7, 0.9]]
export const hills = (x: number, z: number) => { let y = G - 0.04 + Math.max(0, metres(x, z) - 6) * 0.02; for (const [a, b, r, h, soft] of SITES) y = lerp(h, y, ramp(Math.hypot(x - a, z - b), r, r + soft)); return lerp(Math.min(y, G), y, ramp(wet(x, z), 0.15, 1.3)) }
const known = new Map<string, number>()
export const wet = (x: number, z: number) => { const k = `${x.toFixed(2)},${z.toFixed(2)}`; let d = known.get(k); if (d === undefined) known.set(k, (d = shore(x, z))); return d }
/** Is this a beach? One of them is Apelviken, and one is for the children. */
export const sandy = (x: number, z: number) => (x > 11.3 && z > -0.9) || (x > 1.6 && x < 5.2 && z > 3)
/** Quays round the harbour, rock on the open coast, and sand in between. */
const bank = (x: number, z: number) => (sandy(x, z) ? 0.95 : x < -4.4 && x > -12.6 && z < 4 ? 0.13 : 0.3)
export const height = (x: number, z: number) => {
  const d = wet(x, z), top = hills(x, z), rock = sandy(x, z) || bank(x, z) < 0.2 || d < 0.05 || d > 0.9 ? 0 : 0.13 * (dice(Math.round(x * 2.2), Math.round(z * 2.2)) - 0.35) * ramp(z, 3.4, 5.5)
  const low = lerp(-0.25, ways.bed(x, z, top + rock), ramp(d, -0.12, bank(x, z))); return low
}

const over = (at: P2, up = 0.46): { at: P2; up: number; open: number; slope: number; over: boolean } => ({ at, up, open: 0.45, slope: 1.3, over: true })
/** Streets and rails, after the map. Since the tunnel was built the trains go under the whole town. */
export const ways = chart({
  vast: { half: 0.15, line: [[-16.6, -7.9], [-14.6, -7.95], [-12.7, -8], [-10.9, -8.3], [-8, -8.6], [-5.5, -8.8], [-4.2, -9], [-1, -9.6], [3.1, -10.3], [6, -10.3], [8.6, -9.1], [10.3, -7.3], [11.5, -5.8], [12.9, -6.8], [14.2, -7.1], [16.6, -7.7]] },
  oster: { half: 0.15, line: [[-7.2, -13.9], [-4, -14.6], [-0.9, -15], [2, -15], [5, -14.4], [8, -13.1], [10.6, -11.2], [12.6, -8.9], [14.2, -7.1]], lifts: [over([10.97, -10.82], 0.64)] },
  varna: { half: 0.13, line: [[-10.9, -8.3], [-10.1, -10], [-8.7, -12], [-7.2, -13.9], [-6.7, -15.3], [-6.8, -16.6]] },
  getter: { half: 0.12, line: [[-10.9, -8.3], [-11.5, -6.5], [-12.1, -4.2], [-12.7, -1.7], [-13.2, 0.4], [-13.3, 2.4], [-12.9, 4], [-12.5, 5.5], [-12, 7], [-11.1, 8.5], [-10, 9.8], [-10, 11.2]], lifts: [over([-11.62, -6.1])] },
  strand: { half: 0.12, line: [[-12.1, -4.2], [-9.5, -3.5], [-6.6, -2.75], [-3.4, -1.9], [-1.6, -1.35], [1, -1.3], [3.4, -1.5], [4.8, -1.8], [6.4, -2.7], [8.2, -3.1], [10, -4.4], [11.5, -5.8]] },
  ring: { half: 0.12, line: [[4, -10.3], [3.8, -9.4], [3.2, -8.2], [4.3, -7.1], [5.3, -5.7], [6, -4.2], [6.4, -2.7], [6.8, -0.8], [6.95, 0.8], [6.9, 2.1]] },
  tradl: { half: 0.12, line: [[-5.1, -5.1], [-4.4, -6.3], [-3.7, -7.8], [-4.2, -9], [-3.1, -10.8], [-2.3, -12.6], [-0.9, -15], [0.7, -16.6]] },
  ost: { half: 0.11, line: [[-3.7, -7.8], [-1, -7.5], [1.5, -7], [3.2, -8.2]] },
  birger: { half: 0.11, line: [[-9.3, -8.46], [-8.8, -7.2], [-8, -6], [-6.7, -5.4], [-5.1, -5.1], [-3.3, -4.8], [-2, -3.6], [-1.7, -2.4], [-1.6, -1.35]] },
  kung: { half: 0.11, line: [[-2, -3.6], [-0.2, -3.35], [1.7, -3.2], [3.4, -3.3], [6, -4.2]] },
  apel: { half: 0.11, line: [[11.5, -5.8], [11.8, -4], [12, -2.6], [12.7, -1.65], [13.9, -1.5]] },
  rail: { rail: true, line: [[-16.9, -5.2], [-15.5, -6.3], [-13.6, -6.75], [-11.6, -6.1], [-9.7, -5], [-8, -4.4], [-6.3, -4.15]], lifts: [{ at: [-6.3, -4.15], up: -0.34, open: 0.7, slope: 2.4 }] },
  south: { rail: true, line: [[9.75, -9.9], [10.3, -10.4], [11.25, -11], [12.2, -11.8], [12.7, -12.7], [12.9, -13.6]], lifts: [{ at: [9.75, -9.9], up: -0.42, open: 0.4, slope: 1.6 }] },
}, (x, z) => hills(x, z), (x, z, h) => wet(x, z) < 0.05 + h * 0.4)

/** Where nobody may build or plant: [x, z, half the width, half the depth]. */
export const KEEP: [number, number, number, number][] = [
  [FORT[0], FORT[1], 2.75, 1.7], [-0.9, 1.05, 4.2, 0.95], [-3.3, -0.4, 0.75, 0.5], [0.35, -0.4, 0.75, 0.5], [TUBS[0], TUBS[1], 1.5, 1.1], [PIT[0], PIT[1] + 0.1, 1.2, 1.2], [SURF[0], SURF[1] - 1.2, 2, 1.15], [CHURCH[0], CHURCH[1], 0.75, 0.5], [SQUARE[0] + 0.1, SQUARE[1], 0.75, 0.5], [-5.9, -4.2, 0.9, 0.55], [9.75, -9.7, 0.6, 0.6], [10.65, 2.1, 0.95, 0.45],
]
export const kept = (x: number, z: number, r: number) => KEEP.some(([a, b, w, d]) => Math.abs(x - a) < w + r && Math.abs(z - b) < d + r)
/** Where houses may stand but no tree, or it would be in front of a show. */
const OPEN: [number, number, number, number][] = [[PIT[0], 2.2, 1.2, 1]]
export const bare = (x: number, z: number, r: number) => kept(x, z, r) || OPEN.some(([a, b, w, d]) => Math.abs(x - a) < w && Math.abs(z - b) < d)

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
  // The edge, in the colour of the country outside, so that no brown crack shows between the two.
  for (let i = 0; i < 200; i++) { const [a, b] = [i, i + 1].map((k) => { const a = (k / 200) * TAU, x = Math.cos(a) * (R - 0.02), z = Math.sin(a) * (R - 0.02); return [x, height(x, z), z] }); if (Math.max(a[1], b[1]) < 0) continue; c.set('#b4b98a'); for (const q of [a, b, [a[0], -0.1, a[2]], b, [b[0], -0.1, b[2]], [a[0], -0.1, a[2]]]) { pos.push(...q); col.push(c.r, c.g, c.b) } }
  const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); kit.mesh(p, g, '#ffffff')
  return (x: number, z: number) => { const i = Math.floor(x / GRID), j = Math.floor(z / GRID), u = x / GRID - i, v = z / GRID - j, a = high(i, j), b = high(i + 1, j), d = high(i, j + 1), e = high(i + 1, j + 1); return (i + j) % 2 ? (u + v < 1 ? a + (b - a) * u + (d - a) * v : e + (d - e) * (1 - u) + (b - e) * (1 - v)) : u > v ? a + (b - a) * u + (e - b) * v : a + (e - d) * u + (d - a) * v }
}
export type Ground = ReturnType<typeof terrain>
