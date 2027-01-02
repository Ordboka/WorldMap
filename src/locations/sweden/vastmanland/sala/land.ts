// The ground of Sala: flat, as every traveller has complained, with ponds and dug canals that bring water down from the forest, past the mine and on to the town.
import * as T from 'three'
import { TAU, dice, lerp, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { chart } from '@/locations/norway/buskerud/kongsberg/ways'

/** The rim, the lawn above the mine, and the level of the town. */
export const R = 17, M = 2.9, TOWN = 1.24
/** Away from the camera is this bearing, and then the streets of 1624 lie as straight as they were drawn. */
export const AWAY = 23
const EAST = 111.32 * Math.cos((59.914 * Math.PI) / 180), CO = Math.cos((AWAY * Math.PI) / 180), SI = Math.sin((AWAY * Math.PI) / 180)
const line = (k: number, ...at: [number, number][]) => { let i = 0; while (i < at.length - 2 && k > at[i + 1][0]) i++; const [a, b] = at[i], [c, d] = at[i + 1]; return b + ((d - b) * (k - a)) / (c - a) }
/** Real places on the island. The town has more room than the fields around it, and the mine has a scale of its own (see MINE). */
export const at = (lat: number, lon: number): P2 => {
  const e = (lon - 16.59) * EAST, s = (59.914 - lat) * 110.57, u = e * CO + s * SI, v = -e * SI + s * CO
  if (u > -0.7 && u < -0.18 && v > 0.8 && v < 1.35) return [-6 + (u + 0.466) * 20, 6.5 + (v - 1.04) * 14]
  return [line(u, [-1.3, -9.75], [0.3, 2.25], [1.05, 10.5], [2, 15.2]), line(v, [-1.9, -13.4], [-1.45, -11.5], [-1.21, -9.1], [-1.14, -8.2], [-0.77, -4.2], [0, 0.8], [1, 8.3], [2, 14])]
}

/** The cut through the rock: where it stands, how wide it is, and how deep the rooms go in. */
export const CUT = { x: -4.2, z: 7.1, half: 4.8, deep: 1.1 }
/** On the pit floor in front of it. */
export const FLOOR = 0.1

// ---------- water ----------
const curve = (pts: P2[]) => new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal')
export interface Canal { half: number; dots: { x: number; z: number; y: number; dx: number; dz: number; s: number }[]; long: number }
const canal = (half: number, pts: P2[], level: (s: number) => number): Canal => { const c = curve(pts), long = c.getLength(), n = Math.round(long / 0.1); return { half, long, dots: Array.from({ length: n + 1 }, (_, i) => { const p = c.getPointAt(i / n), d = c.getTangentAt(i / n), s = (i / n) * long; return { x: p.x, z: p.z, dx: d.x, dz: d.z, s, y: level(s) } }) } }
/** Where the water has done its work in the wheel house, and where it comes down on the wheel. */
export const WHEEL: P2 = [0.95, 3.95]
/** Grissbach's canal, from the forest lakes to the big wheel. It loses as little height as it can. */
export const upper = canal(0.17, [[-12.6, -4.9], [-10.8, -3.0], [-9.6, -1.8], [-8.5, -1.6], [-7, -1.5], [-6.1, -0.5], [-6.5, 0.9], [-6.3, 2.0], [-5.1, 2.5], [-3, 2.65], [-1.2, 2.9], [0.1, 3.5], [0.5, 3.93]], (s) => 2.92 - 0.004 * s)
/** Pråmån, the barge canal, with a step at each lock. The last part is level, and people have pulled barges along it. */
const DROPS = [1.5, 3.4, 5.6]
export const barge = canal(0.2, [[1.2, 3.95], [2.1, 3.75], [2.95, 3.1], [2.65, 2.0], [0.7, 0.75], [-1.1, -0.7], [-2.6, -1.8], [-2.75, -2.3], [-2.3, -2.5], [-1.1, -2.5], [-0.05, -2.52], [0.28, -2.85], [0.2, -3.6], [0.05, -4.7], [0.45, -5.9], [0.75, -7.1]], (s) => 2.06 - 0.31 * DROPS.reduce((n, d) => n + ramp(s, d, d + 0.25), 0))
export const POND = 1.13, LAKE = 2.94
/** Lillån out of the pond and through the town, and on as Sagån. */
export const river = canal(0.2, [[1.4, -8.35], [2.3, -8.75], [3.6, -9.05], [5.4, -9.25], [7.6, -9.45], [9.3, -9.55], [10.9, -9.3], [12.8, -8.3], [14.6, -7.2], [17.4, -6]], (s) => POND - 0.012 * s)
export const brook = canal(0.17, [[8.1, -16.2], [8.6, -14.6], [9.4, -13.2], [9.2, -12.2], [10.1, -11.3], [10.6, -10.3], [10.9, -9.5]], (s) => 1.1 - 0.01 * s)
export const canals = [upper, barge, river, brook]
/** Lower and Upper Ekebydamm with the bridge between them, Långforsen in the forest, and an old hole full of water. */
export const lakes: { y: number; shape: P2[] }[] = [
  { y: POND, shape: [[-2.0, -7.4], [-1.2, -7.05], [-0.2, -6.95], [0.7, -6.75], [1.45, -7.25], [1.75, -8.1], [1.35, -8.75], [0.4, -9.15], [-0.8, -9.5], [-1.9, -9.5], [-2.7, -8.9], [-2.75, -8]] },
  { y: LAKE, shape: [[-15.4, -7.6], [-14.2, -7.9], [-13, -7.2], [-12.4, -6], [-12.2, -4.9], [-12.8, -4.2], [-14, -4.1], [-15.2, -4.7], [-16, -5.6], [-16.1, -6.7]] },
  { y: 1.02, shape: [[5.6, 11.6], [6.5, 11.1], [7.5, 11.4], [7.8, 12.2], [7.1, 12.9], [6, 12.7]] },
]
const rings = lakes.map(({ shape }) => new T.SplineCurve([...shape, shape[0]].map(([x, z]) => new T.Vector2(x, z))).getPoints(shape.length * 6).slice(0, -1))
const known = new Map<number, [number, number]>()
/** How far it is to the nearest shore (less than nothing in the water), and how high that water is. */
export function water(x: number, z: number): [d: number, y: number] {
  const key = Math.round((x + 40) * 100) * 10000 + Math.round((z + 40) * 100), had = known.get(key); if (had) return had
  let d = 9, y = 1
  for (const c of canals) for (const p of c.dots) { const e = Math.hypot(p.x - x, p.z - z) - c.half; if (e < d) { d = e; y = p.y } }
  rings.forEach((l, k) => { let e = 99, inside = false; for (let i = 0, j = l.length - 1; i < l.length; j = i++) { const a = l[j], b = l[i], ux = b.x - a.x, uz = b.y - a.y, q = Math.min(1, Math.max(0, ((x - a.x) * ux + (z - a.y) * uz) / (ux * ux + uz * uz || 1))); e = Math.min(e, Math.hypot(x - a.x - ux * q, z - a.y - uz * q)); if (a.y > z !== b.y > z && x < a.x + ((z - a.y) * ux) / uz) inside = !inside } if (inside) e = -e; if (e < d) { d = e; y = lakes[k].y } })
  known.set(key, [d, y]); return [d, y]
}
export const wet = (x: number, z: number) => water(x, z)[0]

// ---------- where things are ----------
export const SQUARE: P2 = [4.83, -6.15], CHURCH: P2 = [2.6, -5.75], AGUELI: P2 = [4.9, -9.95], YARD: P2 = [6.1, 6.6], ALLEY: P2 = [-1.15, -2.95], STATION: P2 = [4.6, -11.02], VASBY: P2 = [-3.4, -10.1], QUARRY: P2 = [-13.2, 8.6]
/** Level ground: [x, z, how far, how high, how long the slope]. */
const SITES: [number, number, number, number, number][] = [[6.2, -6.2, 5.2, TOWN, 1.6], [2.4, -5.4, 2.2, TOWN, 1.2], [YARD[0], YARD[1], 1.7, 1.55, 1.2], [AGUELI[0], AGUELI[1], 1.0, TOWN, 0.6], [STATION[0], STATION[1], 1.2, TOWN + 0.02, 1], [VASBY[0], VASBY[1], 0.8, TOWN + 0.05, 0.8]]

/** The land before anybody dug in it: highest in the south-west, where the hill Salberget is, and lowest where the river leaves. */
function land(x: number, z: number) {
  let y = 1.2 + 1.8 * ramp((-x * 0.85 + z * 0.35 + 2) / 9, 0, 1) + 0.05 * Math.sin(x * 0.7) * Math.sin(z * 0.9 + 1)
  y = lerp(y, 1.05, ramp(z, 8, 11.5) * ramp(x, 5, 1)); y = lerp(y, 1.35, ramp(x, 3.2, 5.6) * ramp(z, 0, 3))
  // Low in front of the mine, so that the hill is a hill.
  y = lerp(y, 0.78, ramp(z, 7.2, 9.4) * ramp(x, -13, -10) * ramp(x, 4, 1.2))
  // A lawn over the mine.
  y = lerp(M, y, ramp(Math.max(Math.abs(x - CUT.x - 0.1) - 4.9, Math.abs(z - 5) - 2.3), 0, 1.1))
  for (const [a, b, r, h, soft] of SITES) y = lerp(h, y, ramp(Math.hypot(x - a, z - b), r, r + soft))
  { const q = Math.max(Math.abs(x - QUARRY[0]) / 1.5, Math.abs(z - QUARRY[1]) / 1.3); y = q < 0.55 ? 0.35 : q < 0.8 ? Math.min(y, 0.85) : q < 1 ? Math.min(y, 1.35) : y }
  return y
}
/** The hole in front of the cut: steep at its ends, open to the south. */
function dug(x: number, z: number, y: number) {
  const side = CUT.half + 0.02 - Math.abs(x - CUT.x), back = z - (CUT.z - CUT.deep)
  if (side < -0.7 || back < 0) return y
  const low = lerp(FLOOR, y, ramp(z, 8.3, 10.6)); return lerp(y, low, ramp(side, -0.7, -0.05) * (side > -0.05 ? 1 : ramp(back, 0.6, 1.3)))
}
export const hills = (x: number, z: number) => { const [d, w] = water(x, z), y = land(x, z); return lerp(w + 0.09, y, ramp(d, 0.25, 1.4)) }
export const height = (x: number, z: number) => { const [d, w] = water(x, z); return dug(x, z, lerp(w - 0.2, ways.bed(x, z, hills(x, z)), ramp(d, -0.1, 0.14))) }

/** Streets, roads and rails, after OpenStreetMap. */
export const ways = chart({
  leden: { half: 0.16, line: [[3.4, 16.4], [3.3, 12], [3.2, 8], [2.95, 5.4], [2.35, 3.4], [0.9, 2.05], [-1.3, 0.75], [-3.1, -0.7], [-3.65, -2.3], [-3.7, -4.2]] },
  ring: { half: 0.155, line: [[-3.7, -4.2], [-1.8, -4.25], [0.05, -4.25], [2.7, -4.2], [5.5, -4.2], [8.3, -4.2], [11.4, -4.6]] },
  dalhem: { half: 0.155, line: [[-3.7, -4.2], [-5.4, -4.3], [-7.4, -4.6], [-9.7, -6.6], [-10.5, -8.4], [-10.7, -10], [-11.5, -11.9]] },
  fager: { half: 0.155, line: [[-1.3, 0.75], [-2.9, 1.25], [-5, 1.35], [-7.2, 1.5], [-9.4, 3], [-11.4, 4.7], [-15.4, 6.6]], lifts: [{ at: [-1.65, 0.9], up: -0.08, open: 0.1, slope: 0.6 }] },
  r56: { half: 0.17, line: [[15.7, 6.2], [14.5, 2.6], [13.1, -0.8], [12.2, -3.2], [11.4, -4.6], [10.7, -6.8], [10, -8.2], [9.1, -9.5], [7.9, -10.3], [6.4, -10.5], [2, -10.8], [-2.5, -11.3], [-5.6, -10.4], [-8, -9.7], [-10.6, -9.6]] },
  sor: { half: 0.155, line: [[2.95, 5.4], [4.4, 4.1], [7.4, 2.4], [10, 1.6], [12.2, 0.4], [13.1, -0.8]] },
  tule: { half: 0.1, line: [[0.6, -2.85], [3, -2.75], [6.2, -2.8], [9.5, -3.1], [12.1, -3.5]] },
  kung: { half: 0.09, line: [[3.35, -8.15], [5.5, -8.15], [8, -8.15], [10, -8.2]] },
  aguel: { half: 0.09, line: [[3.35, -4.2], [3.35, -6], [3.35, -8.15], [3.45, -9.1], [3.6, -10.65]] },
  fred: { half: 0.09, line: [[5.72, -4.2], [5.72, -6], [5.72, -8.15]] },
  brunn: { half: 0.09, line: [[7.05, -4.2], [7.05, -6], [7.05, -8.15]] },
  hytt: { half: 0.09, line: [[8.4, -8.15], [8.4, -6], [8.35, -4.2], [8, -2.9], [7.7, -0.5], [7.4, 2.4]] },
  berg: { half: 0.09, line: [[9.6, -4.3], [9.6, -6], [9.55, -8.15]] },
  gille: { half: 0.09, line: [[5.72, -5.5], [7.05, -5.5], [8.4, -5.5], [9.6, -5.5]] },
  norr: { half: 0.09, line: [[5.72, -6.8], [7.05, -6.8], [8.4, -6.8], [9.6, -6.8], [10.7, -6.8]] },
  mine: { half: 0.1, line: [[2.95, 5.4], [2.3, 5.15], [1.5, 5.05], [0.7, 5.2]] },
  dala: { rail: true, line: [[13.1, -10.75], [10.6, -11.2], [8, -11.5], [5, -11.65], [1.2, -11.95], [-2.5, -12.4], [-6.5, -13.3], [-9.6, -14]] },
  branch: { rail: true, line: [[16.6, 3.2], [15.3, 0], [13.9, -3], [12.8, -5.6], [11.9, -8], [11, -10], [9.8, -11.1], [8, -11.5]] },
}, (x, z) => hills(x, z), (x, z, h) => wet(x, z) < 0.06 + h * 0.35)

/** Where nobody may build or plant: [x, z, half the width, half the depth]. */
export const KEEP: [number, number, number, number][] = [
  [CUT.x, 9.6, 5.3, 3], [CUT.x + 0.2, 5.2, 5.4, 2.1], [WHEEL[0], WHEEL[1], 0.9, 0.7], [SQUARE[0], SQUARE[1] + 0.25, 0.78, 1.15], [SQUARE[0], -7.3, 0.8, 0.4], [CHURCH[0], CHURCH[1], 0.65, 0.95], [AGUELI[0], AGUELI[1], 1.0, 0.5], [YARD[0], YARD[1] + 0.2, 1.7, 1.6], [YARD[0], YARD[1] + 2.4, 1.2, 1],
  [ALLEY[0], ALLEY[1], 1.35, 0.95], [ALLEY[0] + 0.1, -1.3, 1.5, 1.1], [STATION[0], STATION[1], 1.0, 0.35], [VASBY[0], VASBY[1], 0.9, 0.6], [QUARRY[0], QUARRY[1], 2, 1.8], [0.9, -5.7, 1.1, 1.1], [0.2, -5.4, 0.5, 1.5],
]
export const kept = (x: number, z: number, r: number) => KEEP.some(([a, b, w, d]) => Math.abs(x - a) < w + r && Math.abs(z - b) < d + r)

const GRID = 0.18, N = Math.ceil(R / GRID), corner = (i: number, j: number): P2 => { const x = i * GRID, z = j * GRID, d = Math.hypot(x, z), rim = R - 0.02; return d > rim ? [(x * rim) / d, (z * rim) / d] : [x, z] }
const FIELDS = ['#dcbd6c', '#d3ae5b', '#8c6b50', '#9cb75c', '#b9b765', '#7d5f49', '#e3c97e']
/** What grows, or has been harvested, at a spot in the first week of October. */
export const field = (x: number, z: number) => { const a = Math.floor((x + 59.4) / 1.98), b = Math.floor((z + 59.4 + (a % 2) * 0.72) / 1.44); return FIELDS[Math.floor(dice(a, b) * FIELDS.length)] }
/** The forest stands in the west and along the edges, as it does. */
export const wooded = (x: number, z: number) => Math.hypot(x, z) + (x < -8 ? 3 : 0) + 1.6 * Math.sin(x * 0.8 + z * 0.5) + (z < -12 ? 1.5 : 0) > 13.2
/** The island in flat facets. Returns the height of the ground as it is drawn. */
export function terrain(kit: Kit, p: T.Object3D) {
  const at = new Map<number, number>(), high = (i: number, j: number) => { const k = (i + 500) * 1000 + j + 500; let y = at.get(k); if (y === undefined) at.set(k, (y = height(...corner(i, j)))); return y }
  const tint = (y: number, steep: number, k: number, x: number, z: number) => {
    const pick = (...c: string[]) => c[Math.floor(k * c.length)], [d, w] = water(x, z)
    if (y < w + 0.02 && d < 0.3) return pick('#7c7350', '#6f6849')
    if (Math.max(Math.abs(x - QUARRY[0]) / 1.6, Math.abs(z - QUARRY[1]) / 1.4) < 1) return pick('#f3efe6', '#e6e1d6', '#fbf8f0')
    if (Math.abs(x - CUT.x) < 5.5 && z > 6.3 && z < 10.8) { if (steep > 1.1) return pick('#a49d93', '#b4ada2', '#938c84'); if (y < 0.5) return pick('#d9d0bf', '#cfc5b3', '#e2dac9') }
    if (steep > 1.9 && x < CUT.x) return pick('#a49d93', '#938c84')
    if (steep > 0.42 && !wooded(x, z)) return pick('#a9ac58', '#b5b05c', '#9fa453')
    if (Math.max(Math.abs(x - CUT.x) - 5.3, Math.abs(z - 5) - 2.4) < 0) return pick('#a3ae5c', '#abb262', '#99a656')
    if (Math.abs(x - 5.6) < 5.6 && z < -2.2 && z > -11) return pick('#aeb26c', '#b8b672', '#a6ac66')
    if (x > -4 && x < 2.6 && z < -2.4 && z > -10.4) return pick('#a9b75e', '#b7bb62', '#c4b95e')
    if (wooded(x, z) || d < 0.7) return pick('#a59a50', '#97924d', '#b3a254')
    return field(x, z)
  }
  const pos: number[] = [], col: number[] = [], c = new T.Color(), spot = (i: number, j: number) => { const [x, z] = corner(i, j); return [x, high(i, j), z] }
  for (let i = -N; i < N; i++) for (let j = -N; j < N; j++) {
    if (Math.hypot((i + 0.5) * GRID, (j + 0.5) * GRID) > R + GRID) continue
    const q = [spot(i, j), spot(i + 1, j), spot(i, j + 1), spot(i + 1, j + 1)]
    for (const tri of (i + j) % 2 ? [[0, 2, 1], [1, 2, 3]] : [[0, 2, 3], [0, 3, 1]]) {
      const [a, b, d] = tri.map((k) => q[k]), ys = [a[1], b[1], d[1]], area = Math.abs((b[0] - a[0]) * (d[2] - a[2]) - (d[0] - a[0]) * (b[2] - a[2])); if (area < 1e-5) continue
      c.set(tint((ys[0] + ys[1] + ys[2]) / 3, (Math.max(...ys) - Math.min(...ys)) / GRID, dice(i * 2 + tri[1], j), (a[0] + b[0] + d[0]) / 3, (a[2] + b[2] + d[2]) / 3)).multiplyScalar(0.97 + 0.06 * dice(i, j * 3 + tri[1])); for (const v of [a, b, d]) { pos.push(...v); col.push(c.r, c.g, c.b) }
    }
  }
  for (let i = 0; i < 200; i++) { const [a, b] = [i, i + 1].map((k) => { const a = (k / 200) * TAU, x = Math.cos(a) * (R - 0.02), z = Math.sin(a) * (R - 0.02); return [x, height(x, z), z] }); c.set('#8a6f52'); for (const q of [a, b, [a[0], -0.1, a[2]], b, [b[0], -0.1, b[2]], [a[0], -0.1, a[2]]]) { pos.push(...q); col.push(c.r, c.g, c.b) } }
  const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); kit.mesh(p, g, '#ffffff')
  return (x: number, z: number) => { const i = Math.floor(x / GRID), j = Math.floor(z / GRID), u = x / GRID - i, v = z / GRID - j, a = high(i, j), b = high(i + 1, j), d = high(i, j + 1), e = high(i + 1, j + 1); return (i + j) % 2 ? (u + v < 1 ? a + (b - a) * u + (d - a) * v : e + (d - e) * (1 - u) + (b - e) * (1 - v)) : u > v ? a + (b - a) * u + (e - b) * v : a + (e - d) * u + (d - a) * v }
}
export type Ground = ReturnType<typeof terrain>

/** The sky in October, lying in every ditch. */
export function pour(kit: Kit, root: T.Object3D) {
  const blue = kit.water('#2d6f9e', '#a8d3e6'), foam = '#eef6f8'
  for (const { y, shape } of lakes) kit.area(root, blue, shape.map(([x, z]): P2 => { const cx = shape.reduce((s, p) => s + p[0], 0) / shape.length, cz = shape.reduce((s, p) => s + p[1], 0) / shape.length, d = Math.hypot(x - cx, z - cz), k = 1 + 0.12 / d; return [cx + (x - cx) * k, cz + (z - cz) * k] }), { y: y - 0.1, h: 0.1, rim: R - 0.03 })
  for (const c of canals) {
    const pos: number[] = [], w = c.half + 0.1, dots = c.dots.filter((p) => Math.hypot(p.x, p.z) < R - 0.03); let old: number[][] | undefined
    for (const p of dots) { const now = [w, -w].map((s) => [p.x - p.dz * s, p.y, p.z + p.dx * s]); if (old) for (const v of [old[0], now[0], old[1], old[1], now[0], now[1]]) pos.push(...v); old = now }
    const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals()
    kit.mesh(root, g, blue).userData.way = { curve: curve(dots.filter((_, i) => i % 4 === 0 || i === dots.length - 1).map((p) => [p.x, p.z])), width: c.half * 2 }
  }
  // A gate of wood and a little white water at every step.
  for (const d of DROPS) { const p = barge.dots.find((q) => q.s > d + 0.02)!, g = kit.group(root, p.x, p.y, p.z); g.rotation.y = Math.atan2(-p.dz, p.dx); for (const s of [-1, 1]) { kit.box(g, '#b3aca2', 0.5, 0.34, 0.07, 0.05, -0.28, s * 0.25); kit.rod(g, '#e9e4d8', [-0.04, 0.09, s * 0.04], [-0.12, 0.1, s * 0.42], 0.013) } kit.box(g, '#6b4a35', 0.03, 0.3, 0.44, -0.02, -0.24, 0); for (let i = 0; i < 5; i++) kit.ball(g, foam, 0.035, 0.14 + 0.03 * (i % 2), -0.24, -0.14 + i * 0.07, 0.02) }
}
