// The ground of Falun: real heights and real shores, a very large hole, and the streets.
import * as T from 'three'
import { chart } from '@/locations/norway/buskerud/kongsberg/ways'
import { TAU, dice, lerp, ramp } from '@/engine/ease'
import { map } from '@/engine/geo'
import type { Kit, P2 } from '@/engine/kit'
import relief from './relief.json'
import shores from './shore.json'

/** Between the mine and the ski jumps distances are real, further out they are squeezed: Sundborn is really nine kilometres away. The shores in shore.json went through the same sums. */
const MID: P2 = [60.6065, 15.636], KM = 6, NEAR = 1.5, FAR = 0.3, SHIFT: P2 = [0.6, 0.2]
export const R = 16.5, at = map({ center: MID, perKm: KM, near: NEAR, far: FAR, shift: SHIFT })
const { cols, rows, cell, top } = relief, high = Uint8Array.from(atob(relief.high), (c) => c.charCodeAt(0)), WIDE = 111.32 * Math.cos((relief.lat0 * Math.PI) / 180), OFF: P2 = [(MID[1] - relief.lon0) * WIDE, (relief.lat0 - MID[0]) * 110.57]
/** Metres above the sea, at a spot on the island. */
function metres(x: number, z: number) {
  x -= SHIFT[0]; z -= SHIFT[1]; const r = Math.hypot(x, z) / KM, k = (r > NEAR ? (NEAR + (r - NEAR) / FAR) / r : 1) / KM, u = (x * k + OFF[0]) / cell + (cols - 1) / 2, v = (z * k + OFF[1]) / cell + (rows - 1) / 2
  const c = Math.min(cols - 2, Math.max(0, Math.floor(u))), w = Math.min(rows - 2, Math.max(0, Math.floor(v))), a = Math.min(1, Math.max(0, u - c)), b = Math.min(1, Math.max(0, v - w)), m = (i: number, j: number) => (high[(w + j) * cols + c + i] / 255) ** 2 * top
  return lerp(lerp(m(0, 0), m(1, 0), a), lerp(m(0, 1), m(1, 1), a), b)
}
/** The river Faluån, from Lake Varpan down to Tisken and through the lock into Runn, and the stream past the Larssons. */
const RIVERS: [line: P2[], half: number][] = [
  [[[-5.2, -16.5], [-5.9, -13.5], [-6.5, -11], [-6.6, -9], [-6.3, -7.3], [-5.8, -6.4], [-5, -5.8], [-4.55, -4.9], [-3.85, -4], [-3.6, -3.2], [-3.45, -2.2], [-3, -1.5], [-2.35, -0.95], [-2.3, 0.15], [-1.4, 0.85], [-0.5, 1.6], [0, 2.3], [0.35, 3], [0.9, 3.6]], 0.2],
  [[[5.9, 6.1], [6.3, 6.6], [6.7, 7.2]], 0.2],
  [[[11.6, -11.8], [12.4, -10], [12.95, -8.6], [13.1, -7.2], [13.5, -5.6], [14.4, -3], [15.1, 0], [15.5, 3.2], [15.5, 6.6]], 0.17],
]
const streams = RIVERS.map(([l, half]) => ({ half, dots: new T.CatmullRomCurve3(l.map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal').getSpacedPoints(90) }))
const lakes = shores.lakes as P2[][], isles = shores.isles as P2[][]
/** Signed distance to an outline, more than nothing inside. */
function within(s: P2[], x: number, z: number) {
  let d = 1e9, dry = false
  for (let i = 0, j = s.length - 1; i < s.length; j = i++) { const [a, b] = s[i], [c, e] = s[j], k = Math.min(1, Math.max(0, ((x - a) * (c - a) + (z - b) * (e - b)) / ((c - a) ** 2 + (e - b) ** 2 || 1))); d = Math.min(d, Math.hypot(x - lerp(a, c, k), z - lerp(b, e, k))); if (b > z !== e > z && x < ((c - a) * (z - b)) / (e - b) + a) dry = !dry }
  return dry ? d : -d
}
/** How far from the shore: more than nothing on land, less out on the water. */
export function inland(x: number, z: number) {
  let wet = -9
  for (const l of lakes) wet = Math.max(wet, within(l, x, z))
  if (wet > 0) for (const i of isles) wet = Math.min(wet, -within(i, x, z))
  for (const { half, dots } of streams) for (const q of dots) wet = Math.max(wet, half - Math.hypot(q.x - x, q.z - z))
  return -wet
}
export const LAKE = 0.2
export const PIT: P2 = [-7.15, 5.2], EDGE = 1.3, SHAFT: P2 = [-4.75, 5.55], WHEEL: P2 = [-3.72, 5.5], OFFICE: P2 = [-5.1, 3.25], MEADOW: P2 = [-7.0, 8.35], TOWER: P2 = [9.3, -7.3], ARENA: P2 = [5.75, -5.9], HOME: P2 = [11.75, -7.15], SQUARE: P2 = [-1.2, 0.02], KRISTINE: P2 = [-0.75, -0.7], MUSEUM: P2 = [-2.95, 0.55], CHURCH: P2 = [-1.45, -5.15], YARD: P2 = [-0.7, -4.25], ROPES: P2 = [-1.66, 3.95], STATION: P2 = [1.9, 1.5]
const SITES: [spot: P2, r: number, y: number][] = [[PIT, 3, EDGE], [SHAFT, 1.45, EDGE], [MEADOW, 0.85, EDGE + 0.02], [TOWER, 1.15, 2.5], [ARENA, 1.4, 0.8], [HOME, 1.15, 0.6], [[11.8, -5.5], 1, 0.58], [[11.6, -4.1], 0.9, 0.6], [SQUARE, 0.85, 0.42], [KRISTINE, 0.65, 0.46], [MUSEUM, 0.35, 0.42], [CHURCH, 0.8, 0.78], [YARD, 0.85, 0.78], [ROPES, 0.85, 0.5], [STATION, 0.6, 0.42]]
/** The height of these is written down, so that others can stand on it before the ground is there. */
export const level = (spot: P2) => SITES.find(([p]) => p === spot)![2]

// ---------- the pit ----------
/** Its rim is no circle: the mountain fell in where it wanted to. */
export const rim = (a: number) => 1.72 * (1 + 0.07 * Math.sin(3 * a + 0.8) + 0.045 * Math.sin(5 * a + 2.2) + 0.02 * Math.sin(11 * a))
const DOWN: [k: number, y: number][] = [[0, 0.25], [0.36, 0.27], [0.5, 0.36], [0.56, 0.55], [0.66, 0.56], [0.72, 0.86], [0.82, 0.92], [0.88, 1.12], [0.93, 1.16], [1, EDGE], [9, EDGE]]
const deep = (k: number) => { let i = 1; while (k > DOWN[i][0]) i++; const [a, b] = [DOWN[i - 1], DOWN[i]]; return lerp(a[1], b[1], (k - a[0]) / (b[0] - a[0])) }
/** 1 at the rim, 0 in the middle. */
export const pitted = (x: number, z: number) => Math.hypot(x - PIT[0], z - PIT[1]) / rim(Math.atan2(z - PIT[1], x - PIT[0]))
const BANDS = [[0.31, '#6e4a3a', '#7d5a42'], [0.4, '#8a4a34', '#9a5a3c'], [0.62, '#b0683c', '#a35436'], [0.88, '#c9905a', '#8d5448', '#b9674a'], [1.14, '#b9a08c', '#a3705a', '#cf9a52'], [1.27, '#d0913f', '#b5602f', '#c47a35'], [9, '#c08a4c', '#b07a44', '#b98f58']] as const
export function pit(kit: Kit, root: T.Object3D) {
  const ks = [1.42, 1.2, 1, 0.93, 0.88, 0.82, 0.77, 0.72, 0.66, 0.61, 0.56, 0.5, 0.43, 0.36, 0.2, 0.001], N = 64, pos: number[] = [], col: number[] = [], c = new T.Color()
  const spot = (i: number, j: number) => { j %= N; const a = (j / N) * TAU, k = ks[i], wild = i > 2 && i < 14 ? 0.05 * (dice(i, j) - 0.5) : 0, r = rim(a) * (k + wild); return [PIT[0] + Math.cos(a) * r, i < 2 ? EDGE + 0.012 - i * 0.004 - (i ? 0 : 0.05) : deep(k) + (i > 2 ? 0.05 * (dice(j, i) - 0.5) : 0.012), PIT[1] + Math.sin(a) * r] }
  for (let i = 0; i < ks.length - 1; i++) for (let j = 0; j < N; j++) { const q = [spot(i, j), spot(i, j + 1), spot(i + 1, j), spot(i + 1, j + 1)]; for (const tri of [[0, 2, 1], [1, 2, 3]]) { const y = (q[tri[0]][1] + q[tri[1]][1] + q[tri[2]][1]) / 3, b = BANDS.find((v) => y < v[0])!, n = b.length - 1; c.set(b[1 + Math.floor(dice(Math.floor(j / 2) + i * 7, tri[1]) * n)] as string).multiplyScalar(0.93 + 0.14 * dice(j, i * 3 + tri[0])); for (const v of tri) { pos.push(...q[v]); col.push(c.r, c.g, c.b) } } }
  const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); const m = kit.mesh(root, g, '#ffffff'); m.name = 'pit'; return m
}

// ---------- the ski jumps ----------
/** They jump to the west. Both hills lie side by side on the same slope. */
export const HILLZ = [-7.75, -7.05]
export const landing = (x: number) => lerp(0.8, 2.3, ramp(x, 5.9, 8.15) * 0.75 + 0.25 * ramp(x, 6.6, 8.6))

/** The ground before anybody ploughed a street. */
function land(x: number, z: number) {
  const e = 0.7, d = inland(x, z); if (d < -0.3) return LAKE - 0.25
  const m = (metres(x, z) * 2 + metres(x + e, z) + metres(x - e, z) + metres(x, z + e) + metres(x, z - e)) / 6
  let y = LAKE + 0.13 + Math.max(0, m - 116) * 0.0125 * ramp(d, 0.1, 2.6) + 0.12 * ramp(d, 0.2, 1.4)
  for (const [p, r, h] of SITES) y = lerp(h, y, ramp(Math.hypot(x - p[0], z - p[1]), r, r + 1.1))
  if (x > 4.8 && x < 9.4) y = lerp(landing(x), y, Math.max(ramp(Math.abs(z + 7.4), 0.95, 1.7), 1 - ramp(x, 4.8, 5.6)))
  return lerp(LAKE - 0.14, y, ramp(d, -0.12, 0.4))
}
const MAIN = 0.16, STREET = 0.13, LANE = 0.1
export const ways = chart({
  // E16: from Borlänge past the mine, over the river, along Tisken and on to Gävle.
  gruv: { half: MAIN, line: [[-10.4, 12.8], [-8.6, 11.2], [-5.6, 10], [-3.6, 8.3], [-3.05, 6.3], [-2.95, 4.6], [-2.6, 2.6], [-1.7, 1.75], [-0.75, 1.1], [0.4, 0.75], [1.9, 0.95], [4, 1.5], [6.2, 2.7], [8.2, 4.1], [10.2, 4.6], [12.2, 4.6], [14.2, 4], [16.5, 3.1]] },
  // Lugnetleden, the ring road.
  ring: { half: MAIN, line: [[-14.7, -7.4], [-12, -8], [-9.2, -8.4], [-6.6, -8.6], [-4.6, -9.2], [-2.6, -10.1], [0.5, -9.9], [2.7, -9.2], [3.9, -8], [4.15, -6.4], [4.6, -4.8], [5.4, -3.4], [6.8, -2], [8.3, -0.9], [9.7, 0.2], [10.6, 2.2], [11.2, 4.6]] },
  svard: { half: STREET, line: [[-0.02, 0.75], [-0.1, -0.1], [0.15, -1.1], [1, -1.5], [2.2, -2.1], [4.2, -3.05], [5.5, -3.35], [7.4, -3.9], [9.5, -4.7], [11.5, -5.5], [13.2, -5.9], [15.4, -5.7]] },
  trotz: { half: STREET, line: [[0.05, -0.8], [-0.7, -1.75], [-2, -2.7], [-2.65, -3.7], [-2.75, -5], [-3.3, -6.2], [-3.7, -7.6], [-4.3, -9.1]] },
  nybro: { half: STREET, line: [[-11.9, 0.4], [-9.4, 0.3], [-7, -0.2], [-5.2, -0.7], [-3.8, -1], [-2.3, -1.6], [-1.3, -2.3]] },
  // Around the pit, on the outside.
  kron: { half: LANE, line: [[-8.4, 0.1], [-9.6, 1.5], [-10.6, 3.6], [-10.75, 6.2], [-10.1, 8.6], [-8.7, 10], [-7.7, 10.75]] },
  slatta: { half: LANE, line: [[-9.4, 0.3], [-9.3, -1.6], [-8.6, -3.6], [-8.4, -5.8], [-8.9, -8.4]] },
  slatta2: { half: LANE, line: [[-9.25, -1.8], [-11, -2.6], [-12.6, -4.2], [-12.9, -6], [-12, -8]] },
  fram: { half: LANE, line: [[-3.25, 7.3], [-1.9, 8], [-0.2, 8.4], [1.8, 8.2], [3.6, 7.2], [5.3, 7.1]], lifts: [{ at: [-0.72, 8.3], up: 0.56, open: 0.75, slope: 1.1, over: true }] },
  kall: { half: LANE, line: [[1.8, 8.2], [2.9, 9.4], [3.4, 11], [2.3, 12.4], [0.6, 13.1]] },
  dag: { half: LANE, line: [[-1.9, 8], [-2.9, 9.9], [-4.3, 12], [-4.6, 14.3], [-4.2, 16]] },
  norr: { half: LANE, line: [[-3.55, -7.1], [-2, -7.3], [0, -7.2], [1.6, -7.5], [2.7, -9.2]] },
  villa: { half: LANE, line: [[1, -1.5], [1.0, -3], [0.95, -4.7], [1.05, -6.2], [1.6, -7.5]] },
  hos: { half: LANE, line: [[9.5, -4.7], [9.4, -2.9], [10.3, -1.4], [12.3, -1], [13.3, 1.2], [12.9, 3], [12.2, 4.6]] },
  hem: { half: LANE, line: [[11.5, -5.5], [10.3, -6.6], [10.55, -8.2], [10.5, -9.8], [9.6, -11.6], [8.6, -13.8]] },
  // The miners' quarters: Elsborg, Gamla Herrgården and Östanfors.
  els: { half: 0.07, line: [[-2.75, 3.5], [-3.7, 2.7], [-4.7, 1.7], [-6, 0.85], [-7, -0.2]] },
  els2: { half: 0.07, line: [[-3.7, 2.7], [-3.95, 1.4], [-4.2, 0.1], [-4.4, -0.85]] },
  herr: { half: 0.07, line: [[-4.4, -0.85], [-4.7, -2], [-5.1, -3.3], [-5.9, -4.6], [-7.2, -5.6], [-8.4, -5.8]] },
  herr2: { half: 0.07, line: [[-6.1, -0.45], [-6.3, -1.8], [-6.7, -3], [-7.4, -4], [-8.55, -4.2]] },
  // From Borlänge along the lake to the station, and on to Gävle.
  rail: { rail: true, line: [[-2.1, 16.4], [-1.7, 13.4], [-1.3, 10.6], [-0.8, 8.6], [-0.4, 6.8], [-0.25, 5], [-0.3, 3.4], [0.1, 2.35], [1, 2], [2.1, 2], [3.7, 2.4], [5.3, 3.5], [6.8, 5.1], [8.6, 6.2], [10.8, 6.55], [12.8, 6.4], [14.6, 5.5], [16.5, 4.6]] },
}, land, (x, z) => inland(x, z) < 0.02)
export const height = (x: number, z: number) => { const k = pitted(x, z); return k < 1.4 ? (k < 1.16 ? -0.02 : EDGE - 0.02) : inland(x, z) < -0.15 ? land(x, z) : ways.bed(x, z, land(x, z)) }
/** The dots of a street, from one spot to another. */
export const leg = (name: string, a?: P2, b?: P2) => { const l = ways.way(name).dots, near = ([x, z]: P2) => l.reduce((n, d, i) => (Math.hypot(d.x - x, d.z - z) < Math.hypot(l[n].x - x, l[n].z - z) ? i : n), 0), i = a ? near(a) : 0, j = b ? near(b) : l.length - 1; return i <= j ? l.slice(i, j + 1) : l.slice(j, i + 1).reverse() }

const GRID = 0.27, N = Math.ceil(R / GRID), corner = (i: number, j: number): P2 => { const x = i * GRID, z = j * GRID, d = Math.hypot(x, z), out = R - 0.02; return d > out ? [(x * out) / d, (z * out) / d] : [x, z] }
/** The ground in flat facets, and the height of it as it is drawn. */
export function terrain(kit: Kit, p: T.Object3D) {
  const known = new Map<number, number>(), h = (i: number, j: number) => { const k = (i + 500) * 1000 + j + 500; let y = known.get(k); if (y === undefined) known.set(k, (y = height(...corner(i, j)))); return y }
  // The first week of October: straw in the fields, the grass still green by the water, and rust wherever the mine has been.
  const tint = (x: number, z: number, y: number, steep: number, k: number) => {
    const pick = (...c: string[]) => c[Math.floor(k * c.length)], mine = Math.hypot(x - PIT[0], z - PIT[1])
    if (y < LAKE + 0.08) return pick('#b5a97c', '#a39a70', '#c2b48a')
    if (mine < 3.1 + 0.5 * Math.sin(3 * Math.atan2(z - PIT[1], x - PIT[0]) + 1)) return pick('#b98a58', '#a8764a', '#c29a66', '#a3805c', '#b0a06a')
    if (steep > 0.75) return pick('#8f9a58', '#a09a5c', '#8a8a5a')
    const field = Math.sin(x * 0.9 + 2 * Math.sin(z * 0.5)) * Math.cos(z * 0.8 + 1)
    return field > 0.45 ? pick('#d3b765', '#cbb05f', '#dcc274') : field < -0.5 ? pick('#93ab55', '#86a24f', '#9db35c') : pick('#a9b05a', '#9cab58', '#b5b362', '#a3a656')
  }
  const pos: number[] = [], col: number[] = [], c = new T.Color(), spot = (i: number, j: number) => { const [x, z] = corner(i, j); return [x, h(i, j), z] }
  for (let i = -N; i < N; i++) for (let j = -N; j < N; j++) {
    const q = [spot(i, j), spot(i + 1, j), spot(i, j + 1), spot(i + 1, j + 1)]; if (Math.hypot((i + 0.5) * GRID, (j + 0.5) * GRID) > R + GRID || Math.max(...q.map((v) => v[1])) < LAKE - 0.03) continue
    for (const tri of (i + j) % 2 ? [[0, 2, 1], [1, 2, 3]] : [[0, 2, 3], [0, 3, 1]]) {
      const [a, b, d] = tri.map((k) => q[k]), ys = [a[1], b[1], d[1]], area = Math.abs((b[0] - a[0]) * (d[2] - a[2]) - (d[0] - a[0]) * (b[2] - a[2])); if (area < 1e-5) continue
      c.set(tint((a[0] + b[0] + d[0]) / 3, (a[2] + b[2] + d[2]) / 3, (ys[0] + ys[1] + ys[2]) / 3, (Math.max(...ys) - Math.min(...ys)) / GRID, dice(i * 2 + tri[1], j))); for (const v of [a, b, d]) { pos.push(...v); col.push(c.r, c.g, c.b) }
    }
  }
  for (let i = 0; i < 140; i++) { const [a, b] = [i, i + 1].map((k) => { const w = (k / 140) * TAU, x = Math.cos(w) * (R - 0.02), z = Math.sin(w) * (R - 0.02); return [x, Math.max(LAKE, height(x, z)), z] }); c.set('#8a6248').multiplyScalar(0.92 + 0.16 * dice(i, 7)); for (const q of [a, b, [a[0], -0.1, a[2]], b, [b[0], -0.1, b[2]], [a[0], -0.1, a[2]]]) { pos.push(...q); col.push(c.r, c.g, c.b) } }
  const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); kit.mesh(p, g, '#ffffff')
  return (x: number, z: number) => { const e = pitted(x, z); if (e < 1.4) return deep(e) + (e > 1 ? 0.012 : 0.03); const i = Math.floor(x / GRID), j = Math.floor(z / GRID), u = x / GRID - i, v = z / GRID - j, a = h(i, j), b = h(i + 1, j), d = h(i, j + 1), f = h(i + 1, j + 1); return Math.max(LAKE + 0.012, (i + j) % 2 ? (u + v < 1 ? a + (b - a) * u + (d - a) * v : f + (d - f) * (1 - u) + (b - f) * (1 - v)) : u > v ? a + (b - a) * u + (f - b) * v : a + (f - d) * u + (d - a) * v) }
}
