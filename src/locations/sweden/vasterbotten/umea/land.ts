// The ground of Umeå: a flat town on a high river bank, the real bends of the Ume River, a trench for the tunnel, and rising ground at Norrfors upstream.
import * as T from 'three'
import { dice, lerp, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { chart } from '@/locations/norway/buskerud/kongsberg/ways'

/** The rim, the level of the town, and that of the ground beside the dam. The river is at 0. */
export const R = 18.2, G = 0.5, HI = 1.15
/** Away from the camera is this bearing. So the river runs from left to right, and the streets lie square, as they do from the river. */
export const AWAY = 30
/** Real places on the island: directions are true, and distances shrink the further out one gets. The middle of town is some twelve units to the kilometre, the dam 14 kilometres upstream still fits. */
const CENTER = [63.8262, 20.265], EAST = 111.32 * Math.cos((CENTER[0] * Math.PI) / 180), CO = Math.cos((AWAY * Math.PI) / 180), SI = Math.sin((AWAY * Math.PI) / 180)
export const at = (lat: number, lon: number): P2 => { const e = (lon - CENTER[1]) * EAST, n = (lat - CENTER[0]) * 110.57, x = e * CO - n * SI, z = -(e * SI + n * CO), r = Math.hypot(x, z) || 1e-6, k = (6 * Math.log(1 + r / 0.5)) / r; return [x * k, z * k] }

const line = (pts: P2[]) => { const c = new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal'); c.arcLengthDivisions = 400; return c }
interface Water { curve: T.CatmullRomCurve3; dots: T.Vector3[]; half: number }
const water = (half: number, pts: P2[]): Water => { const curve = line(pts); return { curve, dots: curve.getSpacedPoints(Math.ceil(curve.getLength() / 0.14)), half } }
export const DAM = -15.3
export const rivers = {
  /** From the dam to the island Ön, and on past it to the sea. */
  ume: water(0.86, [[-14.2, 6.5], [-12.4, 6.6], [-10.6, 6.5], [-9.3, 6], [-8.7, 4.9], [-7.7, 4], [-6.3, 3.85], [-4.4, 3.8], [-2.8, 3.85], [0, 3.8], [2.75, 3.7], [5.4, 3.65], [7.5, 3.6], [8.75, 3.95], [9.45, 5], [10.1, 6.3], [10.9, 7.3], [12, 8.5], [13.4, 10.4], [15, 13.2]]),
  /** Lillån, behind Ön. */
  lill: water(0.36, [[3.7, 4], [4.2, 5], [4.75, 6.2], [5.7, 6.75], [7.4, 6.9], [9, 7.55], [10.6, 7.3]]),
  /** Behind Bölesholmarna. */
  bole: water(0.34, [[-6.2, 4.1], [-6.75, 5.2], [-7.7, 6.1], [-9.4, 6.35]]),
  /** From under the rock at Stornorrfors, and back to the river. */
  out: water(0.24, [[-11.35, 8.3], [-10.7, 8.3], [-10.05, 7.9], [-9.7, 7.1], [-9.5, 6.4]]),
}
/** The old riverbed below the dam is narrow, and the river grows on its way down. */
const broad = (w: Water, x: number) => (w === rivers.ume ? lerp(0.36, w.half, ramp(x, -10.2, -8)) : w.half)
/** How far it is to the water's edge. */
export const wet = (x: number, z: number) => {
  let d = 99
  for (const w of Object.values(rivers)) { let e = 1e9, u = 0; for (const p of w.dots) { const q = (p.x - x) ** 2 + (p.z - z) ** 2; if (q < e) { e = q; u = p.x } } d = Math.min(d, Math.sqrt(e) - broad(w, u)) }
  return d
}
/** The lake above the dam: from the rim to the dam, between these. */
export const LAKE = { from: DAM - 0.05, z: 6.35, half: 0.62, y: 0.98 }
const lake = (x: number, z: number) => (x > LAKE.from ? Math.hypot(x - LAKE.from, Math.max(0, Math.abs(z - LAKE.z) - LAKE.half)) : Math.abs(z - LAKE.z) - LAKE.half)

/** The tunnel is a trench, so that one can look in: a corridor under the tracks, and a way out to the right. On whole corners of the grid. */
export const GRID = 0.25, LEV = { x0: -2.75, x1: -1.75, z0: -6, z1: -3.25, y: 0.03, side: { x1: -0.25, z0: -6, z1: -5.25 } }
export const inTrench = (x: number, z: number, r = 0) => (x > LEV.x0 - r && x < LEV.x1 + r && z > LEV.z0 - r && z < LEV.z1 + r) || (x >= LEV.x1 - r && x < LEV.side.x1 + r && z > LEV.side.z0 - r && z < LEV.side.z1 + r)

/** The salmon ladder climbs along the near bank, from the old riverbed to the lake. */
export const LADDER = { x0: -12.75, x1: DAM, z: 7.3, y0: 0.06, y1: 0.98 }
const climb = (x: number) => lerp(LADDER.y0, LADDER.y1, Math.min(1, Math.max(0, (LADDER.x0 - x) / (LADDER.x0 - LADDER.x1))))
function land(x: number, z: number) {
  let y = lerp(G, HI, (1 - ramp(x, -15.4, -13)) * ramp(z, 3.6, 5.2))
  // Nothing may stand between the visitor and the ladder.
  const m = ramp(x, -16.4, -15.6) * (1 - ramp(x, -12.6, -11.9)) * ramp(z, 6.6, 7)
  return lerp(y, climb(x) - 0.02, m)
}
export function height(x: number, z: number) {
  const d = wet(x, z), l = lake(x, z), y = land(x, z)
  return Math.min(lerp(-0.25, y, ramp(d, -0.12, 0.3)), lerp(0.6, y, ramp(l, -0.1, 0.18)))
}

const bridge = (at: P2, up: number, open: number, slope: number, over = false) => ({ at, up, open, slope, over })
/** Streets and rails, after the map. */
export const ways = chart({
  storg: { line: [[-18.1, -0.7], [-15, 0.5], [-12.6, 0.75], [-10, 1.1], [-7, 1.55], [-3.6, 1.98], [-0.6, 1.98], [1.2, 1.66], [2.75, 1.1], [4.6, 0.62], [6, 0.5], [6.75, 1.05], [6.8, 1.75], [6.45, 2.2]] },
  espl: { line: [[-3.6, -2.75], [-3.6, -0.4], [-3.6, 1.98], [-3.1, 2.75], [-2.85, 3.8], [-2.7, 4.9], [-2.3, 7.3], [-1.2, 9.6], [-0.6, 12.5], [-0.9, 18]], lifts: [bridge([-2.85, 3.85], 0.1, 0.9, 0.8)] },
  kyrk: { line: [[2.75, -2.75], [2.75, -0.9], [2.75, 1.1], [2.75, 2.5], [2.75, 3.7], [2.7, 5], [1.9, 6.5], [0.2, 7.05], [-2.35, 7.15]], lifts: [bridge([2.75, 3.75], 0.1, 0.9, 0.8)] },
  jarn: { line: [[-3.6, -2.75], [-0.75, -2.75], [2.75, -2.75]] },
  haga: { line: [[-3.6, -2.75], [-5.6, -2.85], [-8, -2.7], [-11, -3.4], [-13.6, -3.8], [-17.9, -3.4]] },
  north: { line: [[2.75, -2.75], [3.5, -3.25], [4.05, -4.2], [4.1, -5.4], [3.7, -7.2], [3, -9.4], [3.2, -12.8], [2.2, -18]], lifts: [bridge([4.05, -4.05], 0.46, 0.3, 1.1, true)] },
  kolb: { line: [[8.9, -15.8], [8.8, -10.5], [10.6, -6], [12.2, -2], [12.75, 1.3], [12.1, 3.2], [10.75, 4.9], [9.4, 6.5], [8.1, 8.3], [5.2, 10], [2.2, 10.4], [-0.95, 10.4]], lifts: [bridge([10.6, 5.1], 0.55, 1.75, 1.7, true)] },
  uni: { line: [[12.45, -0.9], [11.2, -0.85], [9.8, -0.95], [8.65, -1.7], [8.5, -3.2], [9.1, -4.5], [10.3, -5], [11.15, -4.7]] },
  rail: { rail: true, line: [[-17.6, -4.4], [-14, -5.6], [-11, -5.6], [-8.7, -4.8], [-6, -4.3], [-2.3, -4.25], [1.5, -4.25], [4.8, -3.95], [6.5, -3.05], [7.55, -1.7], [8.15, -0.2], [8.6, 1.1], [9.3, 2.35], [10.2, 3.5], [11.2, 4.7], [12.1, 6], [12.75, 7.2], [13.1, 8.5], [12.85, 9.8], [12.3, 11.4], [11.9, 13.6]] },
}, (x, z) => land(x, z), (x, z, half) => wet(x, z) < 0.18 + half * 0.4)
for (const w of ways.all) for (const p of w.dots) if (w.rail && Math.abs(p.x - (LEV.x0 + LEV.x1) / 2) < 0.62 && p.z < 0) p.open = true

/** Where nobody may build or plant: [x, z, half the width, half the depth]. */
export const KEEP: [number, number, number, number][] = [
  [-0.75, -1.05, 0.85, 1.75], /* the avenue */ [-0.7, 0.75, 1.15, 0.55], /* the square */ [-0.6, 1.42, 0.8, 0.36], [-1.75, -4.6, 1.9, 1.75], /* the station and its tunnel */ [0.3, -4.1, 2.4, 0.85], [-1.45, 2.55, 0.75, 0.35], [0.4, 2.5, 1, 0.45], [1.75, 2.25, 0.7, 0.6],
  [-12.6, 2.8, 1.9, 1.7], [-14, 7.4, 3.2, 2.2], [-10.9, 8.3, 1.8, 1.1], [-5.9, 2.5, 1.25, 0.75], [10.05, -2.9, 1.25, 1.75], [10.1, 0.45, 1.5, 1.45], [5.5, 2.35, 1.2, 0.6], [5.2, -5.7, 1.3, 1], [-0.55, 6.1, 0.7, 0.55], [-5.05, -0.5, 0.75, 0.5], [11.6, -1.3, 0.7, 0.3],
  [-0.95, 14.7, 6.3, 3.4], /* the meadow, see meadow.ts */ [-7.4, 15.3, 1, 1.7], [3.9, 11.6, 1.2, 0.75],
]
export const kept = (x: number, z: number, r: number) => KEEP.some(([a, b, w, d]) => Math.abs(x - a) < w + r && Math.abs(z - b) < d + r)

const N = Math.ceil(R / GRID), corner = (i: number, j: number): P2 => { const x = i * GRID, z = j * GRID, d = Math.hypot(x, z), rim = R - 0.02; return d > rim ? [(x * rim) / d, (z * rim) / d] : [x, z] }
/** The island in flat facets, with the trench left out. Returns the height of the ground as it is drawn. */
export function terrain(kit: Kit, p: T.Object3D, color: (y: number, steep: number, wobble: number, x: number, z: number) => string) {
  const known = new Map<number, number>(), high = (i: number, j: number) => { const k = (i + 500) * 1000 + j + 500; let y = known.get(k); if (y === undefined) known.set(k, (y = height(...corner(i, j)))); return y }
  const pos: number[] = [], col: number[] = [], c = new T.Color(), spot = (i: number, j: number) => { const [x, z] = corner(i, j); return [x, high(i, j), z] }
  for (let i = -N; i < N; i++) for (let j = -N; j < N; j++) {
    const mx = (i + 0.5) * GRID, mz = (j + 0.5) * GRID; if (Math.hypot(mx, mz) > R + GRID || inTrench(mx, mz)) continue
    const q = [spot(i, j), spot(i + 1, j), spot(i, j + 1), spot(i + 1, j + 1)]
    for (const tri of (i + j) % 2 ? [[0, 2, 1], [1, 2, 3]] : [[0, 2, 3], [0, 3, 1]]) {
      const [a, b, d] = tri.map((k) => q[k]), ys = [a[1], b[1], d[1]], x = (a[0] + b[0] + d[0]) / 3, z = (a[2] + b[2] + d[2]) / 3, area = Math.abs((b[0] - a[0]) * (d[2] - a[2]) - (d[0] - a[0]) * (b[2] - a[2])); if (area < 1e-5 || Math.max(...ys) < -0.2) continue
      c.set(color((ys[0] + ys[1] + ys[2]) / 3, (Math.max(...ys) - Math.min(...ys)) / GRID, dice(i * 2 + tri[1], j), x, z)); for (const v of [a, b, d]) { pos.push(...v); col.push(c.r, c.g, c.b) }
    }
  }
  // The edge, in the green of the country outside, so that no brown crack shows between the two.
  for (let i = 0; i < 160; i++) { const [a, b] = [i, i + 1].map((k) => { const a = (k / 160) * Math.PI * 2, x = Math.cos(a) * (R - 0.02), z = Math.sin(a) * (R - 0.02); return [x, height(x, z), z] }); if (Math.max(a[1], b[1]) < 0) continue; c.set('#8fbf57').multiplyScalar(0.92 + 0.16 * dice(i, 7)); for (const q of [a, b, [a[0], -0.1, a[2]], b, [b[0], -0.1, b[2]], [a[0], -0.1, a[2]]]) { pos.push(...q); col.push(c.r, c.g, c.b) } }
  const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); kit.mesh(p, g, '#ffffff')
  return (x: number, z: number) => { const i = Math.floor(x / GRID), j = Math.floor(z / GRID), u = x / GRID - i, v = z / GRID - j, a = high(i, j), b = high(i + 1, j), d = high(i, j + 1), e = high(i + 1, j + 1); return (i + j) % 2 ? (u + v < 1 ? a + (b - a) * u + (d - a) * v : e + (d - e) * (1 - u) + (b - e) * (1 - v)) : u > v ? a + (b - a) * u + (e - b) * v : a + (e - d) * u + (d - a) * v }
}
export type Ground = ReturnType<typeof terrain>
