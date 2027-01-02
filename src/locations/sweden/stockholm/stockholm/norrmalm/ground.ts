// The ground under the centre of Stockholm: flat and filled in, with what is left of a ridge of gravel that used to divide it in two.
import * as T from 'three'
import { known } from '@/engine/answers'
import { dice, lerp, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { laid } from '@/locations/sweden/vastra-gotaland/goteborg/quick'
import { chart, type Plan } from '@/locations/norway/buskerud/kongsberg/ways'
import plan from './plan.json'

/** The island is an oval, `SQ` times as wide as it is deep. `G` is the level of the quays. */
export const R = 14.6, SQ = 1.15, G = 0.26
/** Real place to scene: 16 units to the kilometre everywhere, north away from the camera. Nothing is squeezed. */
export const at = (lat: number, lon: number): P2 => [(lon - 18.0655) * 111.32 * Math.cos((59.3325 * Math.PI) / 180) * 16, (59.3325 - lat) * 110.57 * 16]
/** 1 is the rim. */
export const out = (x: number, z: number) => Math.hypot(x / SQ, z) / R

/** The shores after OpenStreetMap: Norrmalm with Östermalm first, then Kungsholmen and the four islands of the old town. */
const ISLES = (plan.isles as number[][]).map((r) => Array.from({ length: r.length / 2 }, (_, i): P2 => [r[i * 2] / 100, r[i * 2 + 1] / 100]))
const BOX = ISLES.map((p) => [Math.min(...p.map((q) => q[0])), Math.max(...p.map((q) => q[0])), Math.min(...p.map((q) => q[1])), Math.max(...p.map((q) => q[1]))])
/** How far it is to the water, up to about one unit: above zero on land, below zero in the wet. The rim is no shore. */
export const wet = known((x: number, z: number) => {
  let d = 1.2, on = false
  ISLES.forEach((p, n) => {
    const [a, b, c, e] = BOX[n]; if (x < a - 1.2 || x > b + 1.2 || z < c - 1.2 || z > e + 1.2) return
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
      const [ax, az] = p[i], [bx, bz] = p[j]; if (az > z !== bz > z && x < ((bx - ax) * (z - az)) / (bz - az) + ax) on = !on
      if (Math.min(ax, bx) - x > d || x - Math.max(ax, bx) > d || Math.min(az, bz) - z > d || z - Math.max(az, bz) > d || (out(ax, az) > 0.985 && out(bx, bz) > 0.985)) continue
      const ux = bx - ax, uz = bz - az, k = Math.min(1, Math.max(0, ((x - ax) * ux + (z - az) * uz) / (ux * ux + uz * uz || 1))); d = Math.min(d, Math.hypot(ax + ux * k - x, az + uz * k - z))
    }
  })
  return on ? d : -d
})
/** Brunkebergsåsen: what the spades left of it, along Malmskillnadsgatan and up to the church of Saint John. */
const ridge = (x: number, z: number) => { const mid = lerp(0.55, -0.35, ramp(-z, 1, 11)), wide = lerp(1.1, 2.1, ramp(-z, 4, 8)); return 0.36 * ramp(-z, 0.9, 3.6) * (1 - ramp(Math.abs(x - mid) / wide, 0.15, 1)) }
const hills = (x: number, z: number) => G + 0.008 + ridge(x, z)

/** The roundabout in the middle of it all: neither a circle nor a rectangle. */
export const HUB = { x: -0.27, z: -0.12, a: 0.47, b: 0.39, turn: 0.42 }
/** A point on it. `n` is 2 for a circle, 2.5 for this one, and more for something with corners. */
export const oval = (u: number, a = HUB.a, b = HUB.b, n = 2.5): P2 => { const c = Math.cos(u), s = Math.sin(u); return [a * Math.sign(c) * Math.abs(c) ** (2 / n), b * Math.sign(s) * Math.abs(s) ** (2 / n)] }
export const hub = (u: number, off = 0): P2 => { const [x, z] = oval(u, HUB.a + off, HUB.b + off), c = Math.cos(HUB.turn), s = Math.sin(HUB.turn); return [HUB.x + x * c + z * s, HUB.z - x * s + z * c] }
const beside = (line: P2[], d: number) => line.map(([x, z], i): P2 => { const [a, b] = line[Math.max(0, i - 1)], [c, e] = line[Math.min(line.length - 1, i + 1)], l = Math.hypot(c - a, e - b); return [x + ((e - b) / l) * d, z - ((c - a) / l) * d] })
const RAILS: P2[] = [[-16, -6.3], [-15.0, -5.2], [-13.6, -4.1], [-12.6, -3.05], [-11.75, -1.7], [-10.95, -0.15], [-10.2, 1.3], [-9.45, 2.85], [-8.3, 4.35], [-7.3, 5.35], [-6.3, 6.7], [-5.5, 7.7], [-4.33, 8.86], [-2.7, 10.55], [-1.12, 12.25], [-0.55, 13.05], [-0.1, 14.1]]

const H = 0.125, S = 0.09
/** Streets and rails, after OpenStreetMap. */
const LINES: Record<string, Plan> = {
  ring: { half: H, line: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map((i) => hub((i / 20) * Math.PI * 2)) },
  klara: { half: H, line: [[-0.72, -0.28], [-3.1, 0.72], [-5.66, 1.84], [-7.29, 2.67], [-9.7, 3.9], [-12.08, 5.14]], lifts: [{ at: [-9.0, 3.5], up: 0.42, open: 1.1, slope: 1.1, over: true }] },
  hamn: { half: H, line: [[0.2, -0.05], [0.7, 0.02], [5.29, -0.49], [5.71, -0.71], [6.35, -0.85], [9.1, -0.94], [9.45, -0.85]] },
  svea: { half: H, line: [[-0.4, -0.5], [-0.38, -1.15], [-1.4, -4.55], [-2.25, -6.12], [-4.69, -11.16], [-5.94, -13.5]] },
  vasa: { half: H, line: [[-9.2, -4.6], [-8.98, -3.85], [-7.78, -1.27], [-7.69, -0.83], [-4.23, 6.56]] },
  birger: { half: H, line: [[9.5, -0.95], [6.29, -6.51], [4.46, -8.84], [3.28, -9.77], [1.19, -13.56]] },
  tegel: { half: H, line: [[-7.43, 7.54], [-6.6, 7.35], [-5.3, 6.95], [-4.23, 6.56], [-2.63, 6.55], [-1.42, 7.12]], lifts: [{ at: [-6.0, 7.18], up: 0.42, open: 0.42, slope: 0.85, over: true }] },
  strom: { half: H, line: [[-1.42, 7.12], [-0.2, 7.62], [2.3, 6.42], [2.97, 5.97], [3.31, 5.82], [7.08, 5.09]] },
  jakob: { half: S, line: [[-2.2, 6.5], [-1.87, 6.25], [1.85, 4.47], [3.6, 3.85]] },
  kgg: { half: H, line: [[5.46, -0.66], [5.91, 0.58], [7.11, 4.7], [7.0, 5.5], [6.8, 7.77]] },
  norrbro: { half: H, line: [[3.13, 5.92], [3.71, 6.89], [4.9, 8.87]] },
  slott: { half: H, line: [[4.9, 8.87], [6.0, 8.1], [6.8, 7.77], [7.9, 9.4], [8.6, 10.89], [9.11, 11.99]] },
  vasabron: { half: H, line: [[-2.2, 6.6], [-2.29, 7.72], [-0.19, 10.26], [0.2, 10.75]] },
  central: { half: H, line: [[-4.23, 6.56], [-4.4, 7.4], [-3.9, 8.45], [-0.69, 11.84], [0.08, 12.95], [0.5, 13.9]] },
  reger: { half: S, line: [[0.71, -12.92], [1.46, -11.21], [2.66, 3.58], [2.95, 5.01], [3.1, 5.8]], lifts: [{ at: [2.05, -6.15], up: 0.3, open: 0.55, slope: 1.2, over: true }] },
  malm: { half: S, line: [[-0.75, -9.18], [0.14, -4.91], [0.29, -3.6], [0.86, -0.37], [1.03, 1.31]], lifts: [{ at: [-0.05, -5.95], up: 0.06, open: 0.55, slope: 0.4, over: true }] },
  // After the two that cross it on bridges: what comes later lies under what came before.
  kungs: { half: H, line: [[-16, 1.75], [-14.87, 1.1], [-13.6, 0.25], [-11.93, -0.47], [-8.24, -2.26], [-2.58, -5.03], [-0.94, -5.75], [0.22, -5.98], [5.55, -6.48], [6.12, -6.48]], lifts: [{ at: [-11.2, -0.8], up: 0.42, open: 0.9, slope: 1, over: true }, { at: [0.5, -6.0], up: -0.27, open: 0.9, slope: 1.3 }] },
  master: { half: S, line: [[-6.67, 1.32], [-1.83, -1.21], [-0.55, -1.75], [0.76, -2.4], [2.12, -2.72], [5.03, -3], [7.95, -3.4]] },
  norrl: { half: S, line: [[5.46, -0.66], [5.04, -4.66], [5.09, -6.4]] },
  palme: { half: S, line: [[-9.3, -3.9], [-6.2, -5.22], [-2.58, -7.0]] },
  strand: { half: H, line: [[16.2, 1.98], [14.85, 2.03], [14.31, 1.92], [11.17, 0.27], [10.46, 0.08], [9.55, -0.6], [9.35, -0.95]] },
  nybro: { half: S, line: [[9.55, -0.6], [9.68, -1.5], [10.4, -3.1], [13.08, -9.64]] },
  sture: { half: S, line: [[9.1, -12.39], [8.21, -10.2], [6.95, -6.97], [6.3, -6.5]] },
  blas: { half: S, line: [[9.6, -0.4], [9.55, 1.5], [10.08, 2.59], [8.25, 4.88], [9.89, 6.13], [13.0, 9.9]] },
  quay: { half: S, line: [[7.08, 5.09], [8.25, 4.88]] },
  hantv: { half: H, line: [[-7.43, 7.54], [-11.21, 8.23], [-13.27, 8.01], [-14.6, 7.6]] },
  uppl: { half: S, line: [[-9.2, -4.6], [-9.77, -6.97], [-12.02, -11.32]] },
  // For feet.
  drott: { half: 0.075, line: [[-8.86, -12.3], [0.6, 5.95], [1.24, 7.23], [1.9, 8.5]] },
  rail: { rail: true, line: RAILS, lifts: [{ at: [-4, 9.6], up: 0.06, open: 1.5, slope: 1 }] },
  railb: { rail: true, line: beside(RAILS, 0.3), lifts: [{ at: [-4, 9.4], up: 0.06, open: 1.5, slope: 1 }] },
}
export const ways = chart(LINES, hills, (x, z, h) => wet(x, z) < 0.02 + h * 0.2), fresh = laid(ways)

/** Where no house may stand and no tree may grow: [x, z, half the width, half the depth, turn]. */
export const KEEP: [number, number, number, number, number][] = [
  [-1.2, 0.68, 0.72, 0.42, 0.42], [-2.72, -4.3, 0.75, 0.62, 0.45], [-7.0, 3.65, 0.78, 0.5, 0.45], [5.0, 0.95, 0.62, 0.5, 0.1], [5.3, 1.98, 0.42, 0.6, 0.1], [5.45, 2.98, 0.62, 0.46, 0.15], [4.6, 5.0, 0.85, 0.65, 0.4], [6.2, 4.45, 0.6, 0.45, 0.2],
  [11.5, 7.2, 1.0, 0.8, -0.6], [10.45, -1.1, 0.62, 0.85, -0.4], [10.8, -0.55, 0.62, 0.45, -0.4], [6.85, -5.5, 0.5, 0.6, 0], [-1.9, -6.95, 0.42, 0.36, 0.44], [-4.72, -6.62, 0.62, 0.34, 0.45], [8.25, -1.55, 0.64, 0.5, 0], [9.93, -0.95, 0.16, 0.18, 0], [-8.65, -10.5, 0.62, 0.55, 0.46], [8.3, -0.1, 0.6, 0.45, 0], [6.9, -1.5, 0.6, 0.5, 0.05], [6.85, -6.15, 0.45, 0.4, 0], [0.55, -8.2, 1.05, 0.62, 0.1], [-2.15, -7.45, 0.42, 0.36, 0.5],
  [-6.59, -2.2, 0.66, 0.5, 0.45], [-5.05, -7.3, 0.78, 0.6, 0.45], [-11.5, 1.2, 0.62, 0.9, 0.45], [-0.4, 1.2, 1.22, 0.24, 0.44],
  // The three in moved.ts: the blue leaves, the telephone tower, the fisherman.
  [-4.95, 3.0, 0.5, 0.42, 0.45], [1.45, -1.65, 0.55, 0.5, 0.15], [1.6, -2.4, 0.75, 0.4, 0.15], [4.75, 7.35, 0.5, 0.6, 0],
]
export const kept = (x: number, z: number, r = 0) => KEEP.some(([a, b, w, d, t]) => { const c = Math.cos(t), s = Math.sin(t), u = (x - a) * c - (z - b) * s, v = (x - a) * s + (z - b) * c; return Math.abs(u) < w + r && Math.abs(v) < d + r })
/** Parks: [x, z, half the width, half the depth, turn]. */
const PARKS: [number, number, number, number, number][] = [[5.3, 2.2, 0.75, 2.1, 0.2], [6.5, -10.3, 1.5, 2.1, -0.25], [8.2, 0.2, 0.85, 0.6, 0], [-10.2, -10.1, 0.8, 0.45, 0.42], [-9.9, -4.6, 0.5, 0.45, 0.4], [-4.9, -9.7, 0.75, 0.6, 0.45], [-0.5, -12, 0.9, 0.8, 0], [-3.6, 2.35, 0.75, 0.6, 0.4], [13.6, -4.8, 0.7, 0.6, 0], [-9.3, 10.1, 1.5, 0.45, 0.1], [-5.05, -6.75, 0.6, 0.3, 0.45], [2.9, 5.35, 0.4, 0.3, 0.2]]
export const green = (x: number, z: number) => PARKS.some(([a, b, w, d, t]) => { const c = Math.cos(t), s = Math.sin(t), u = (x - a) * c - (z - b) * s, v = (x - a) * s + (z - b) * c; return (u / w) ** 4 + (v / d) ** 4 < 1 })

const bed = known((x: number, z: number) => (ridge(x, z) > 0.002 || (Math.abs(x) < 4.5 && z > -8.5 && z < -3.5) ? Math.max(G, ways.bed(x, z, hills(x, z))) : G + 0.008))
const STEP = 0.24, I = Math.ceil((R * SQ) / STEP), J = Math.ceil(R / STEP)
const spot = (i: number, j: number): P2 => { const x = i * STEP, z = j * STEP, d = Math.max(1, out(x, z) / 0.999); return [x / d, z / d] }
let seen = new Map<number, number>()
const high = (i: number, j: number) => { const k = (i + 500) * 1000 + j + 500; let y = seen.get(k); if (y === undefined) { const [x, z] = spot(i, j); seen.set(k, (y = wet(x, z) < 0.05 ? G - 0.04 : bed(x, z))) } return y }
/** The height of the ground as it is drawn: in flat triangles. */
export const ground = (x: number, z: number) => { if (wet(x, z) < 0) return 0; const i = Math.floor(x / STEP), j = Math.floor(z / STEP), u = x / STEP - i, v = z / STEP - j, a = high(i, j), b = high(i + 1, j), d = high(i, j + 1), e = high(i + 1, j + 1); return Math.max(G, u > v ? a + (b - a) * u + (e - b) * v : a + (e - d) * u + (d - a) * v) }
/** The islands with their straight quays, and the ridge on top. */
export function terrain(kit: Kit, p: T.Object3D, color: (wobble: number, x: number, z: number) => string) {
  seen = new Map() // a visit asks all its questions again, in the same order
  for (const line of ISLES) kit.mesh(p, new T.ExtrudeGeometry(new T.Shape(line.map(([x, z]) => new T.Vector2(x, -z))), { depth: G + 0.12, bevelEnabled: false }).rotateX(-Math.PI / 2), '#cbbda4', 0, -0.12, 0)
  const pos: number[] = [], col: number[] = [], c = new T.Color()
  for (let i = -I; i < I; i++) for (let j = -J; j < J; j++) {
    if (out((i + 0.5) * STEP, (j + 0.5) * STEP) > 1.02) continue
    const q = [[i, j], [i + 1, j], [i, j + 1], [i + 1, j + 1]].map(([a, b]) => { const [x, z] = spot(a, b); return [x, high(a, b), z] })
    for (const tri of [[0, 2, 3], [0, 3, 1]]) {
      const [a, b, d] = tri.map((k) => q[k]); if (Math.max(a[1], b[1], d[1]) < G + 0.002 || Math.abs((b[0] - a[0]) * (d[2] - a[2]) - (d[0] - a[0]) * (b[2] - a[2])) < 1e-5) continue
      c.set(color(dice(i * 2 + tri[1], j), (a[0] + b[0] + d[0]) / 3, (a[2] + b[2] + d[2]) / 3)); for (const v of [a, b, d]) { pos.push(...v); col.push(c.r, c.g, c.b) }
    }
  }
  kit.mesh(p, kit.colored(pos, col), '#ffffff')
}
/** How far it is to the edge of the nearest street or railway. */
export const street = known((x: number, z: number) => { let d = 1; for (const w of ways.all) for (const q of w.dots) { const a = q.x - x, b = q.z - z; if (a > 1.2 || a < -1.2 || b > 1.2 || b < -1.2) continue; const e = Math.hypot(a, b) - w.half; if (e < d) d = e } return d })
