// The ground of Västerås: Lake Mälaren with its harbours in the south, the Svartån on its way through the old town, one hill, and streets in two rings around it all.
import * as T from 'three'
import { TAU, dice, lerp, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { readRelief, type ReliefData } from '@/engine/relief'
import { chart } from '@/locations/norway/buskerud/kongsberg/ways'
import data from './relief.json'

/** The rim, and the level of the town. The lake is at 0. */
export const R = 16.5, G = 0.3
/** Real places on the island: directions are true, and distances shrink the further out one gets. The middle has nearly twenty units to the kilometre, and the rim is four kilometres away. */
const CENTER = [59.6095, 16.5475], EAST = 111.32 * Math.cos((CENTER[0] * Math.PI) / 180), NEAR = 0.34, WIDE = 6.6
export const at = (lat: number, lon: number): P2 => { const x = (lon - CENTER[1]) * EAST, z = -(lat - CENTER[0]) * 110.57, r = Math.hypot(x, z) || 1e-6, k = (WIDE * Math.log(1 + r / NEAR)) / r; return [x * k, z * k] }

/** Lake Mälaren with the bathing beach, the marina, the harbour and the inlet that brought the coal boats to the power station, after the coastline of OpenStreetMap. */
const LAKE: P2[] = [[-4.2, 19], [-4.4, 16.7], [-5.8, 15.4], [-7.2, 14.2], [-7.8, 13.3], [-8.7, 12], [-7.6, 11.1], [-7.5, 10.4], [-6.3, 9.8], [-4.4, 9.55], [-3.3, 9.55], [-3.1, 9], [-1.3, 8], [-0.35, 7.8], [0.5, 7.6], [1.6, 7.75], [2.7, 7.6], [5.1, 4.65], [5.9, 4.3], [5.6, 5.3], [4.9, 6.1], [4.25, 6.7], [4.2, 7.3], [4.8, 7.55], [6.2, 6.8], [7.4, 5.5], [7.9, 4.8], [8.3, 3.5], [8.7, 2.55], [9.9, 2.5], [9.9, 3.4], [9.4, 5], [9.8, 5.8], [10.6, 6.4], [11.3, 6.5], [12, 7.5], [12.75, 8.1], [13.3, 9], [13.8, 9.5], [13.6, 10.2], [13.7, 10.9], [13.4, 11.7], [13.7, 12.6], [13.5, 19]]
const ISLES: P2[][] = [[[9.3, 12], [8.6, 12.35], [7.7, 13.1], [8.4, 13.45], [10.2, 12.75], [11.7, 11.5], [11.1, 11.4], [9.9, 12]], [[6.7, 13.4], [5.7, 13.7], [5.4, 14.5], [6.1, 14.7]], [[5, 14.9], [3.7, 15.05], [3.1, 15.6], [4, 15.6]], [[-0.8, 14.1], [-1.8, 14.05], [-1.9, 14.4], [-1.3, 14.7]], [[5.4, 11.6], [4.95, 11.85], [5.3, 12.2], [5.7, 11.8]]]
const line = (pts: P2[]) => new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal')
/** The Svartån, the Black River, past the cathedral, the square and the castle. */
export const river = line([[-11.6, -18], [-11.3, -16.2], [-11.1, -15.1], [-11.6, -14.4], [-10.9, -13.7], [-11, -12.6], [-10.2, -11], [-9.4, -9.5], [-9.3, -8.3], [-8.8, -7.2], [-8.5, -6.1], [-7.4, -5.1], [-6.7, -4.4], [-6.25, -3.5], [-5.7, -3.15], [-5.4, -2.1], [-5.05, -1.45], [-3.7, -0.3], [-3, 0.55], [-2.35, 1.5], [-2.2, 2.4], [-2.1, 3.2], [-1.3, 4.3], [-0.4, 5.7], [-0.1, 6.7], [0, 7.9]])
const stream = river.getSpacedPoints(420)
/** Half the width of the river. */
export const half = (z: number) => 0.13 + 0.06 * ramp(z, -8, -4) + 0.05 * ramp(z, 4, 7)
const side = (poly: P2[], x: number, z: number) => { let d = 1e9, inn = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [ax, az] = poly[j], [bx, bz] = poly[i], ux = bx - ax, uz = bz - az, q = Math.min(1, Math.max(0, ((x - ax) * ux + (z - az) * uz) / (ux * ux + uz * uz || 1))); d = Math.min(d, Math.hypot(x - ax - ux * q, z - az - uz * q)); if (az > z !== bz > z && x < ax + ((z - az) * ux) / uz) inn = !inn } return inn ? -d : d }
/** How far it is to the shore: above zero on land, below zero in the water. */
export function shore(x: number, z: number) {
  let e = side(LAKE, x, z); if (e < 0) for (const p of ISLES) e = Math.max(e, -side(p, x, z))
  if (e > 0) for (const p of stream) e = Math.min(e, Math.hypot(p.x - x, p.z - z) - half(p.z)); return e
}
const raw = readRelief(data as ReliefData, { perKm: 1, rise: 1, rim: 99, center: CENTER as [number, number], soft: 2 })
const metres = (x: number, z: number) => { const r = Math.hypot(x, z) || 1e-6, km = NEAR * (Math.exp(r / WIDE) - 1), u = (x / r) * km, v = (z / r) * km, o = km * 0.07 + 0.03; let m = raw.metres(u, v) * 2; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) m += raw.metres(u + a * o, v + b * o); return m / 6 }

/** Where the finds are. */
export const DOM: P2 = [-4.1, -4.2], TOMB: P2 = [-3.75, -3.2], SQUARE: P2 = [-3.55, -1.75], HALL: P2 = [-0.1, 1.75], ABBEY: P2 = [-0.25, 3.05], CASTLE: P2 = [-3.0, 3.6], SKRAPAN: P2 = [2.45, -2.9], PLANT: P2 = [9.35, 0.95], HILL: P2 = [-9.0, -1.9], WORKSHOP: P2 = [10.9, -6.2], MOUND: P2 = [15.05, -4.9], OTTAR: P2 = [3.75, 0.45]
/** How high the hill is over the town, and how far its flat top reaches. */
export const TOP = 0.95
/** Level ground: [x, z, how far, how high, how long the slope]. */
const SITES: [number, number, number, number, number][] = [[-1.2, -0.6, 6.2, G, 1.4], [PLANT[0], PLANT[1] + 0.2, 1.7, G, 0.8], [WORKSHOP[0], WORKSHOP[1], 1.25, G + 0.05, 0.9], [MOUND[0], MOUND[1] + 0.3, 0.9, G + 0.02, 0.6], [HILL[0], HILL[1] + 0.45, 0.82, G + TOP, 0.95]]
export const hills = (x: number, z: number) => { let y = G - 0.02 + Math.max(0, metres(x, z) - 8) * 0.011; for (const [a, b, r, h, soft] of SITES) y = lerp(h, y, ramp(Math.hypot(x - a, z - b), r, r + soft)); return lerp(Math.min(y, G), y, ramp(wet(x, z), 0.2, 1.5)) }
const known = new Map<string, number>()
export const wet = (x: number, z: number) => { const k = `${x.toFixed(2)},${z.toFixed(2)}`; let d = known.get(k); if (d === undefined) known.set(k, (d = shore(x, z))); return d }
/** Quays in the middle, beaches further out. */
const bank = (x: number, z: number) => 0.15 + 0.22 * Math.max(ramp(-x, 3.4, 5), ramp(z, 9.4, 11), ramp(x, 9.9, 11.2))
export const height = (x: number, z: number) => { const d = wet(x, z), low = lerp(-0.25, ways.bed(x, z, hills(x, z)), ramp(d, -0.1, 0.15)); return d > 0.9 || z < 4 ? low : lerp(low, Math.min(low, lerp(-0.25, G, ramp(d, -0.15, bank(x, z)))), ramp(ways.near(x, z).d, 0.02, 0.3)) }

const over = (at: P2, up = 0.44): { at: P2; up: number; open: number; slope: number; over: boolean } => ({ at, up, open: 0.4, slope: 1.2, over: true })
/** Streets and rails, after the map: the inner ring, the motorway in the north, and Stora gatan, along which the cyclists came home. */
export const ways = chart({
  ring: { half: 0.13, line: [[-7.05, -3.9], [-6.75, -4.75], [-6.2, -5.4], [-4.5, -6.95], [-2.95, -7.65], [-1.1, -8.2], [0.4, -8.2], [2.2, -7.8], [3.1, -7.3], [4.3, -6], [5.4, -4.3], [6.2, -2.8], [5.95, -0.95], [5.05, 0.35], [4.1, 1.45], [3.1, 2.4], [2.1, 3.2], [1.05, 4], [0, 4.65], [-1, 5.05], [-2, 5.25], [-2.9, 5.1], [-3.9, 4.5], [-5.1, 3.05], [-5.9, 1.7], [-6.55, 0.2], [-6.9, -1.2], [-7.1, -2.7], [-7.05, -3.9]] },
  e18: { half: 0.17, line: [[-14.4, -7.9], [-13.1, -10.1], [-12, -11.5], [-10.6, -12.6], [-8.85, -13.8], [-6.2, -14.5], [-4, -14.9], [-1, -15], [1.9, -15], [4, -14.6], [6.6, -13.6], [9, -12.4], [10.4, -11.6], [12.2, -10.1], [13.1, -8.9], [13.7, -7.4], [13.85, -5], [14.2, -2.6]], lifts: [over([6.62, -13.6])] },
  kop: { half: 0.12, line: [[3.3, 2.2], [2.75, 1.3], [2.2, -0.7], [1.75, -1.7], [1.5, -3], [1.12, -5.5], [1.7, -6.2], [2.6, -7], [3.4, -8.1], [3.9, -9.2]] },
  stora: { half: 0.12, line: [[-2.3, -1.42], [-1, -1.4], [0.6, -1.48], [1.75, -1.7], [3.05, -2.05], [4.1, -2.4], [5.2, -2.75], [6.15, -3.05]] },
  bro: { half: 0.1, line: [[-4.72, -1.36], [-5.3, -1.44], [-6, -1.55], [-6.97, -1.62]] },
  pil: { line: [[6.15, -3.05], [7.4, -3.5], [8.5, -3.9], [9.6, -4.2], [10.7, -3.9], [11.4, -4.2], [13, -3.4], [14.1, -2.9]], lifts: [over([7.38, -3.5])] },
  vasa: { half: 0.12, line: [[-1.65, -1.4], [-1.9, -2.9], [-2.4, -4.4], [-2.9, -5.7], [-3.6, -7.3], [-4.2, -9], [-4.9, -10.6], [-4.8, -12.5], [-4.5, -14], [-4.1, -14.9]] },
  sjo: { half: 0.14, line: [[-10, 11.6], [-9.2, 10.4], [-7.7, 9.35], [-6, 9.05], [-4.4, 8.85], [-2.9, 8.05], [-2, 7.45], [-0.6, 7.0], [0.8, 6.75], [2.1, 6.3], [3.3, 5.25], [4.5, 4.2], [5.6, 2.9], [6.3, 2.1], [7.1, 0.9], [7.8, -0.3], [8.3, -1.3], [8.5, -2.4], [8.4, -3.86]] },
  malm: { line: [[8.4, -3.86], [7.95, -5.1], [8, -6.4], [8.7, -7.6], [9.6, -8.8], [9.7, -10.1], [9.8, -11.9]] },
  bjorn: { half: 0.14, line: [[8.35, -1.5], [9.3, -1.35], [10.4, -0.8], [11.1, 0.2], [11.5, 1.3], [12, 2.4], [12.7, 3.6], [13.3, 5], [13.5, 7], [14.2, 8.2]] },
  ost: { line: [[14.1, -2.9], [14.9, -1.6], [15.1, -0.4], [14.95, 1], [14.1, 3.3], [13.2, 4.7]] },
  vall: { line: [[-7.1, -4.2], [-8.4, -5.1], [-9.85, -6.2], [-10.7, -6.5], [-11.6, -6.6], [-12.7, -6], [-13.5, -5], [-13.7, -2], [-13.7, 0], [-13.1, 2.1], [-11.7, 4.4], [-10.7, 5.8], [-10.4, 6.6], [-11.4, 7.2], [-13.2, 7.15], [-15.2, 6.6]] },
  hamm: { line: [[-5.95, 1.65], [-6.9, 2.5], [-7.7, 3.2], [-9, 3.1], [-11.4, 2.2], [-12.6, 0.7], [-13.7, -0.2], [-15, 0.2], [-16.2, 1.1]] },
  kopin: { line: [[-7.7, 3.2], [-7.95, 4.6], [-9.2, 5.5], [-10.4, 6.6]] },
  skul: { line: [[-6.2, -5.4], [-7.4, -6.7], [-8, -8], [-8.3, -9.5], [-8.5, -11.5], [-8.4, -13.95]] },
  outer: { line: [[-8.3, -9.5], [-7.1, -10.2], [-5, -11.1], [-2.2, -11.7], [0, -11.6], [1.9, -10.6], [4, -9.3], [5.8, -8.35], [7.1, -7.95], [8.7, -7.6]], lifts: [over([7.05, -7.96])] },
  bergs: { line: [[0.2, -11.6], [1.4, -12.7], [2.6, -13.7], [3.7, -14.7]] },
  rail: { rail: true, line: [[-16.2, 7.8], [-14.5, 7.98], [-12.6, 8.12], [-10.6, 8.5], [-7.6, 8.45], [-5.2, 8.2], [-4.4, 8.0], [-0.5, 5.95], [1.4, 4.9], [2.4, 4.15], [3.7, 3.05], [4.9, 1.75], [6.45, -0.35], [7.2, -1.9], [7.4, -3.5], [7.2, -6.45], [7.05, -7.9], [6.65, -11.6], [6.72, -13], [7.6, -14.6]] },
}, (x, z) => hills(x, z), (x, z, h) => wet(x, z) < 0.1 + h * 0.4)

/** Where nobody may build or plant: [x, z, half the width, half the depth]. */
export const KEEP: [number, number, number, number][] = [
  [DOM[0], DOM[1], 1.5, 0.66], [TOMB[0], TOMB[1], 1.35, 0.5], [SQUARE[0] + 0.1, SQUARE[1] + 0.3, 1.35, 1.0], [HALL[0], HALL[1], 0.85, 0.6], [ABBEY[0], ABBEY[1] + 0.1, 1.05, 0.7], [CASTLE[0], CASTLE[1], 0.62, 0.6], [-1.7, 3.6, 0.8, 0.35], [SKRAPAN[0], SKRAPAN[1] + 0.1, 0.62, 0.95], [PLANT[0], PLANT[1] + 0.25, 1.45, 1.4], [HILL[0], HILL[1] + 0.55, 0.95, 0.85], [WORKSHOP[0], WORKSHOP[1] + 0.15, 1.35, 1.25], [MOUND[0], MOUND[1] + 0.3, 0.95, 1.2], [OTTAR[0], OTTAR[1], 0.75, 0.45], [1.25, 0.75, 0.5, 0.45], [2.75, 3.45, 0.3, 0.3], [3.15, 3.05, 0.4, 0.4],
]
export const kept = (x: number, z: number, r: number) => KEEP.some(([a, b, w, d]) => Math.abs(x - a) < w + r && Math.abs(z - b) < d + r)
/** Where houses may stand but no tree, or it would be in front of a show. */
const OPEN: [number, number, number, number][] = [[-0.3, 4.05, 1.35, 0.75], [-1.9, 3.95, 1, 0.75], [2.45, -1.85, 0.95, 0.8], [-3.5, -0.7, 1.2, 0.55], [-9, -0.3, 0.8, 0.7], [10.9, -4.75, 1.3, 0.75]]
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
