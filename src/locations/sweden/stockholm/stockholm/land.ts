// The ground of Stockholm: fourteen islands between a lake and the sea, with their quays, their cliffs and the streets that hold them together.
import * as T from 'three'
import { dice, lerp, ramp } from '@/engine/ease'
import type { Kit, P2, Paint } from '@/engine/kit'
import { readRelief, type ReliefData } from '@/engine/relief'
import { chart } from '@/locations/norway/buskerud/kongsberg/ways'
import { plots, quick } from '@/locations/sweden/vastra-gotaland/goteborg/quick'
import coast from './coast.json'
import data from './relief.json'

/** The rim, and the level of the quays. The water is at 0. */
export const R = 23, G = 0.26
/** Directions are true, and distances shrink the further out one gets: fourteen units to the kilometre by the palace, and the rim is four kilometres away. */
const CENTER: [number, number] = [59.3258, 18.0752], EAST = 111.32 * Math.cos((CENTER[0] * Math.PI) / 180), WIDE = 14
export const at = (lat: number, lon: number): P2 => { const x = (lon - CENTER[1]) * EAST, z = (CENTER[0] - lat) * 110.57, r = Math.hypot(x, z) || 1e-6, k = (WIDE * Math.log(1 + r)) / r; return [x * k, z * k] }
const line = (...pts: [number, number][]) => pts.map(([a, b]) => at(a, b))

/** The islands after OpenStreetMap, in units of this map: the shore, and the lakes inside it. */
const LAND = (coast as number[][][]).map((rings) => rings.map((r) => Array.from({ length: r.length / 2 }, (_, i): P2 => [r[i * 2], r[i * 2 + 1]])))
const inside = (p: P2[], x: number, z: number) => { let on = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [a, b] = p[i], [c, d] = p[j]; if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) on = !on } return on }
export const dry = (x: number, z: number) => LAND.some(([p, ...lakes]) => inside(p, x, z) && !lakes.some((l) => inside(l, x, z)))
/** Distances on a fine grid, because hundreds of houses ask for them. */
const FINE = 0.1, SIDE = Math.ceil((R + 1) / FINE) * 2 + 1, HALF = (SIDE - 1) / 2, FAR = 1.2
const splat = (f: Float32Array, x: number, z: number, less = 0) => { const n = Math.ceil((FAR + less) / FINE), i = Math.round(x / FINE) + HALF, j = Math.round(z / FINE) + HALF; for (let v = Math.max(0, j - n); v <= Math.min(SIDE - 1, j + n); v++) for (let u = Math.max(0, i - n); u <= Math.min(SIDE - 1, i + n); u++) { const k = v * SIDE + u, a = (u - HALF) * FINE - x, b = (v - HALF) * FINE - z, far = f[k] + less + 1e-6; if (a * a + b * b > far * far) continue; const d = Math.hypot(a, b) - less; if (d < f[k]) f[k] = d } }
const read = (f: Float32Array, x: number, z: number) => { const u = Math.min(SIDE - 2, Math.max(0, x / FINE + HALF)), v = Math.min(SIDE - 2, Math.max(0, z / FINE + HALF)), i = Math.floor(u), j = Math.floor(v), k = j * SIDE + i; return lerp(lerp(f[k], f[k + 1], u - i), lerp(f[k + SIDE], f[k + SIDE + 1], u - i), v - j) }
const shores = new Float32Array(SIDE * SIDE).fill(FAR)
for (const p of LAND.flat()) p.forEach(([a, b], i) => { const [c, d] = p[(i + 1) % p.length]; if (Math.hypot(a, b) > R - 0.1 && Math.hypot(c, d) > R - 0.1) return; const n = Math.ceil(Math.hypot(c - a, d - b) / 0.06); for (let k = 0; k < n; k++) splat(shores, lerp(a, c, k / n), lerp(b, d, k / n)) })
// Row by row: every shore that is crossed turns land into water, and back again. Asking `dry` for each spot takes seconds.
{ const turns = new Uint8Array(SIDE * (SIDE + 1)); for (const p of LAND.flat()) p.forEach(([a, b], i) => { const [c, d] = p[(i + 1) % p.length], from = Math.max(0, Math.ceil(Math.min(b, d) / FINE) + HALF), to = Math.min(SIDE - 1, Math.floor(Math.max(b, d) / FINE) + HALF); for (let j = from; j <= to; j++) { const z = (j - HALF) * FINE; if (b > z === d > z) continue; turns[j * (SIDE + 1) + Math.min(SIDE, Math.max(0, Math.ceil((((c - a) * (z - b)) / (d - b) + a) / FINE) + HALF))] ^= 1 } })
  for (let j = 0; j < SIDE; j++) { let on = 0; for (let i = SIDE - 1; i >= 0; i--) { on ^= turns[j * (SIDE + 1) + i + 1]; if (!on) shores[j * SIDE + i] *= -1 } } }
/** How far it is to the water: above zero on land, below zero in the wet. */
export const wet = (x: number, z: number) => read(shores, x, z)

/** What everybody would look for, and then where the finds are. */
export const PALACE: P2 = [-2.15, -1.3], HALL: P2 = [-11.35, -2.25], PLATTAN: P2 = [-7.1, -7.78], SKANSEN: P2 = [14.3, -0.4], BALL: P2 = [2.6, 19.3], LIFT: P2 = [-0.6, 7.85], VASA: P2 = [9.35, -2.55]
export const STADIUM: P2 = [2.9, -15.35], GARDEN: P2 = [2.25, -13.15], QUEUE: P2 = [-4.6, 10.7], TOLL: P2 = [-14.0, -6.9], DRIFT: P2 = [5.7, -10.4], SCHOOL: P2 = [-4.6, -12.6], ROOF: P2 = [-4.15, -6.4], PLATFORM: P2 = [-3.1, 13.2], SHORE: P2 = [4.6, 14.1]
/** A quiet bay between the islands, where no ferry has any business. */
export const BAY: P2 = [9.1, 1.6]

const raw = readRelief(data as ReliefData, { perKm: 1, rise: 1, rim: 99, center: CENTER, soft: 1 })
const metres = (x: number, z: number) => { const r = Math.hypot(x, z) || 1e-6, km = Math.exp(r / WIDE) - 1, u = (x / r) * km, v = (z / r) * km, o = 0.03 + km * 0.02; let m = raw.metres(u, v) * 2; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) m += raw.metres(u + a * o, v + b * o); return m / 6 }
/** Level ground: [x, z, how far, how high, how long the slope]. */
const SITES: [number, number, number, number, number][] = [[BALL[0], BALL[1], 2.75, G + 0.22, 1.1], [SKANSEN[0], SKANSEN[1], 1.35, G + 0.42, 0.9], [LIFT[0] + 0.1, LIFT[1] - 0.55, 0.85, G - 0.02, 0.35], [18.65, -6.2, 0.5, G + 0.35, 0.6]], FLOORS: [number, number, number][] = []
export function hills(x: number, z: number) {
  // Norrmalm was levelled for the sake of order. Söder never was: it stands on a cliff, and looks down on the rest.
  const south = ramp(z, 5.6, 6.6), steep = lerp(ramp(Math.hypot(x + 4, z + 6), 7, 12) * 0.5, 1, Math.max(south, ramp(x, 10.5, 12)))
  let y = G + 0.008 + Math.max(0, metres(x, z) - 19) * 0.028 * steep; y = lerp(G + 0.008, y, ramp(wet(x, z), 0.28, 0.62))
  for (const [a, b, r, h, soft] of SITES) y = lerp(h, y, ramp(Math.hypot(x - a, z - b), r, r + soft))
  // And a level floor for everybody who has something to show.
  for (const [a, b, h] of FLOORS) y = lerp(h, y, ramp(Math.hypot((x - a) / 1.2, (z - b) / 0.8), 1, 1.5))
  return y
}
for (const [a, b] of [GARDEN, QUEUE, TOLL, DRIFT, SCHOOL, PLATFORM, SHORE]) FLOORS.push([a, b, hills(a, b)])
export const height = (x: number, z: number) => (wet(x, z) < 0.02 ? -0.2 : Math.max(G, ways.bed(x, z, hills(x, z))))

const over = (lat: number, lon: number, up: number, open: number, slope: number) => ({ at: at(lat, lon), up, open, slope })
/** Streets and rails, after the map. A street that begins on another one meets it at its height. */
export const ways = quick(chart({
  vasag: { half: 0.14, line: line([59.3284, 18.0605], [59.3302, 18.0592], [59.3328, 18.0571], [59.3365, 18.0530], [59.341, 18.0445], [59.3475, 18.034], [59.356, 18.018]) },
  centralbron: { half: 0.14, line: line([59.3284, 18.0605], [59.3262, 18.0637], [59.3238, 18.0667], [59.3212, 18.0697], [59.3199, 18.0712], [59.3165, 18.0722], [59.3130, 18.0738], [59.3085, 18.0757], [59.3043, 18.0766]).concat([[-0.55, 18.4], [-1.2, 20.4], [-0.9, 22.95]]) },
  skepps: { half: 0.14, line: line([59.3199, 18.0712], [59.3203, 18.0733], [59.3222, 18.0757], [59.3245, 18.0765], [59.3265, 18.0757], [59.3281, 18.0746], [59.3296, 18.0736], [59.3318, 18.0726], [59.3331, 18.0718]) },
  hamng: { half: 0.14, line: line([59.3328, 18.0571], [59.3322, 18.0612], [59.3327, 18.0670], [59.3331, 18.0718], [59.3331, 18.0768], [59.3321, 18.0820], [59.3318, 18.0880], [59.3319, 18.0945], [59.3327, 18.102], [59.3343, 18.112], [59.3338, 18.124], [59.3355, 18.133], [59.3375, 18.147]) },
  svea: { half: 0.14, line: line([59.3326, 18.0650], [59.3352, 18.0626], [59.3385, 18.0592], [59.3433, 18.0552], [59.3490, 18.0480], [59.3550, 18.0420], [59.3655, 18.036]) },
  kungsg: { half: 0.14, line: line([59.3328, 18.0571], [59.3345, 18.0600], [59.3362, 18.0660], [59.3363, 18.0735], [59.3347, 18.0755], [59.3331, 18.0768]) },
  birger: { half: 0.14, line: line([59.3363, 18.0735], [59.3395, 18.0705], [59.3440, 18.0640], [59.3490, 18.0600], [59.3560, 18.0590], [59.3655, 18.056]) },
  valha: { half: 0.14, line: line([59.3433, 18.0552], [59.3452, 18.0640], [59.3425, 18.0800], [59.3390, 18.0920], [59.3356, 18.1010], [59.3335, 18.1060]) },
  djurg: { half: 0.14, line: line([59.3319, 18.0945], [59.3298, 18.0948], [59.3280, 18.0957], [59.3258, 18.0975], [59.3243, 18.0998], [59.3238, 18.1050], [59.3241, 18.1120], [59.3246, 18.1180]) },
  hant: { half: 0.14, line: line([59.3284, 18.0605], [59.3287, 18.0560], [59.3296, 18.0500], [59.3315, 18.0390], [59.3325, 18.0280], [59.3330, 18.0120], [59.334, 17.994]) },
  mal: { half: 0.14, line: line([59.3296, 18.0500], [59.3283, 18.0452], [59.3277, 18.0400], [59.3282, 18.0320], [59.3278, 18.0272]) },
  vaster: { half: 0.14, line: line([59.3315, 18.0390], [59.3300, 18.0290], [59.3278, 18.0272], [59.3252, 18.0280], [59.3222, 18.0296], [59.3190, 18.0320], [59.3160, 18.0340], [59.3125, 18.0290], [59.3085, 18.022], [59.303, 18.012]), lifts: [over(59.3252, 18.0280, 0.3, 0.5, 0.9), over(59.3200, 18.0312, 0.3, 0.5, 0.9)] },
  hornsg: { half: 0.14, line: line([59.3160, 18.0340], [59.3172, 18.0440], [59.3187, 18.0560], [59.3196, 18.0650], [59.3199, 18.0712]) },
  ring: { half: 0.14, line: line([59.3160, 18.0340], [59.3125, 18.0470], [59.3095, 18.0600], [59.3085, 18.0757], [59.3110, 18.0850], [59.3143, 18.0880]) },
  folk: { half: 0.14, line: line([59.3148, 18.0730], [59.3143, 18.0790], [59.3143, 18.0880], [59.3152, 18.0970], [59.3140, 18.1035], [59.3120, 18.1130], [59.3110, 18.1250], [59.3095, 18.146]) },
  stads: { half: 0.14, line: line([59.3199, 18.0712], [59.3196, 18.0765], [59.3183, 18.0850], [59.3174, 18.0960], [59.3155, 18.1020], [59.3140, 18.1035]) },
  nynas: { half: 0.14, line: [[0.45, 16.75], [3.2, 16.0], [5.6, 16.5], [7.3, 18.3], [8.6, 21.3]] },
  arsta: { half: 0.14, line: [[-0.55, 18.4], [-4, 18.7], [-7, 19.6], [-9.6, 20.9]] },
  // The railway comes in from the north, goes between the islands on a bridge, and disappears into the cliff of Söder.
  north: { rail: true, line: [[-16.6, -15.9], [-17.6, -13], [-17.3, -10.7], [-15.6, -9.35], [-13.2, -8.95], [-11.45, -8.2], [-10.45, -6.6], [-9.75, -4.6], [-8.9, -2.9], [-7.85, -0.6], [-7.35, 1.3], [-6.4, 3.6], [-5.5, 5.4], [-4.75, 6.5]] },
  south: { rail: true, line: [[-11.7, 11.9], [-12.6, 13.3], [-13.6, 15.4], [-15.1, 17.2]] },
}, hills, (x, z, h) => wet(x, z) < 0.02 + h * 0.2))
const roads = new Float32Array(SIDE * SIDE).fill(FAR), rails = roads.slice()
for (const w of ways.all) for (const q of w.dots) splat(w.rail ? rails : roads, q.x, q.z, w.half)
/** How far it is to the edge of the nearest street, and to the railway. */
export const street = (x: number, z: number) => read(roads, x, z)
export const track = (x: number, z: number) => read(rails, x, z)

/** The entrances to the metro: [x, z, turn]. By Kungsträdgården, by the black and white square, and at Fridhemsplan. */
export const DOWN: [number, number, number][] = [[-0.82, -6.05, 0.1], [-6.0, -6.98, 0], [-17.35, -5.4, 0.3]]
/** Where nobody may build or plant: [x, z, half the width, half the depth]. */
export const KEEP: [number, number, number, number][] = [
  ...DOWN.map(([x, z]): [number, number, number, number] => [x, z, 0.24, 0.2]),
  [-3.3, 1.2, 0.56, 0.62], // the way into Gamla stan: its model, and air in front of it
  [1.15, 12.3, 0.65, 0.75], // and into Södermalm
  [-1.3, -9.7, 0.6, 0.64], // Norrmalm: the mushroom, a few steps from where it stands
  [-2.36, 20.19, 0.64, 0.66], // and Enskede, a little nearer to town than it is
  [PALACE[0], PALACE[1], 1.05, 0.95], [-3.9, -0.4, 0.5, 0.3], [PALACE[0] - 1.65, PALACE[1] + 0.12, 0.8, 0.62], [-3.05, 0.0, 0.6, 0.36], [-1.95, 1.75, 0.55, 0.38], [-5.3, -0.1, 0.62, 0.4], [-6.8, 1.2, 0.36, 0.55], [-7.45, 0.55, 0.35, 0.35], [HALL[0], HALL[1], 1.3, 0.95], [HALL[0] + 0.1, HALL[1] + 0.95, 1.3, 0.42],
  [PLATTAN[0], PLATTAN[1], 0.98, 0.78], [-6.6, -6.42, 1.08, 0.2], [-3.35, -8.5, 0.48, 0.3], [0.85, -5.15, 0.76, 0.25], [-6.75, -5.75, 0.5, 0.36], ...[0, 1, 2, 3, 4].map((i): [number, number, number, number] => [-8.55, -8.95 - i * 0.6, 0.24, 0.32]), [-5.35, -7.55, 0.35, 0.35], [ROOF[0], ROOF[1], 0.62, 0.5], [ROOF[0], ROOF[1] + 0.95, 0.75, 0.65], [-9.25, -5.05, 0.4, 0.85], [-2.0, -6.6, 0.5, 1.15], [-3.0, -5.15, 0.6, 0.35], [-2.9, -4.5, 0.4, 0.3], [0.2, -5.2, 0.85, 0.3],
  [2.35, -4.0, 0.62, 0.42], [0.7, -4.5, 0.95, 0.5], [1.6, -8.85, 0.5, 0.42], [VASA[0], VASA[1], 0.95, 0.62], [9.35, -3.7, 0.78, 0.3], [SKANSEN[0], SKANSEN[1], 2.0, 1.85], [11.35, 2.5, 1.15, 0.95], [12.67, 2.95, 0.36, 0.36], [LIFT[0], LIFT[1] - 0.25, 0.75, 0.6], [LIFT[0], LIFT[1] + 0.7, 0.3, 0.45], [BALL[0], BALL[1], 2.8, 2.8],
  [1.65, 9.35, 0.65, 0.55], [6.3, 12.5, 0.55, 0.5], [-15.2, 6.6, 0.5, 0.45], [18.65, -6.2, 0.5, 0.5], [-7.15, -13.1, 0.6, 0.6], [2.9, -15.35, 1.15, 0.8], [-10.8, -12.95, 0.45, 0.4], [2.95, -9.8, 0.4, 0.4], [5.0, 0.3, 0.5, 0.5], [8.1, 3.55, 0.35, 0.35], [-4.55, -3.05, 0.62, 0.4], [3.65, 8.4, 0.75, 0.26], [6.1, -1.3, 0.8, 0.5],
  [GARDEN[0], GARDEN[1] + 0.3, 1.15, 0.8], [GARDEN[0] + 0.1, GARDEN[1] - 0.85, 0.8, 0.45], ...[QUEUE, TOLL, DRIFT, SCHOOL, PLATFORM, SHORE].map(([x, z]): [number, number, number, number] => [x, z + 0.25, 1.1, 0.95]), [BAY[0], BAY[1], 1.3, 0.6],
]
export const kept = plots(KEEP)

const GRID = 0.2, N = Math.ceil(R / GRID)
const known = new Map<number, number>(), high = (i: number, j: number) => { const k = (i + 500) * 1000 + j + 500; let y = known.get(k); if (y === undefined) { let x = i * GRID, z = j * GRID; const d = Math.hypot(x, z); if (d > R - 0.02) { x *= (R - 0.02) / d; z *= (R - 0.02) / d } known.set(k, (y = wet(x, z) < 0.1 ? G - 0.04 : Math.max(G - 0.04, ways.bed(x, z, hills(x, z))))) } return y }
/** The height of the ground as it is drawn. */
const ground = (x: number, z: number) => { const i = Math.floor(x / GRID), j = Math.floor(z / GRID), u = x / GRID - i, v = z / GRID - j, a = high(i, j), b = high(i + 1, j), d = high(i, j + 1), e = high(i + 1, j + 1); return wet(x, z) < 0 ? 0 : Math.max(G, (i + j) % 2 ? (u + v < 1 ? a + (b - a) * u + (d - a) * v : e + (d - e) * (1 - u) + (b - e) * (1 - v)) : u > v ? a + (b - a) * u + (e - b) * v : a + (e - d) * u + (d - a) * v) }
// The streets lie on that ground from the start, so that whoever drives, and the ride, knows the right height.
for (let i = -N - 1; i <= N + 1; i++) for (let j = -N - 1; j <= N + 1; j++) high(i, j)
for (const w of ways.all) for (const p of w.dots) if (!p.open) p.y = Math.max(p.y, ...[-1, -0.5, 0, 0.5, 1].map((s) => ground(p.x - p.dz * w.half * s, p.z + p.dx * w.half * s) + 0.012))
ways.all.forEach((w, nr) => { if (!w.rail) for (const p of w.dots) for (const o of ways.all.slice(0, nr)) if (!o.rail) { let d = 0.3, y = 9; for (const q of o.dots) { const e = Math.hypot(q.x - p.x, q.z - p.z); if (e < d) { d = e; y = q.y - 0.006 } } p.y = Math.min(p.y, y) } })
/** The islands with their straight quays, and on top of them the hills in flat facets. Gives back the height of the ground as it is drawn. */
export function terrain(kit: Kit, p: T.Object3D, color: (y: number, steep: number, wobble: number, x: number, z: number) => string, town: (x: number, z: number) => Paint) {
  for (const [shore, ...lakes] of LAND) {
    const s = new T.Shape(shore.map(([x, z]) => new T.Vector2(x, -z))); s.holes.push(...lakes.map((l) => new T.Path(l.map(([x, z]) => new T.Vector2(x, -z)))))
    const mid = shore.reduce(([a, b], [x, z]): P2 => [a + x / shore.length, b + z / shore.length], [0, 0] as P2); kit.mesh(p, new T.ExtrudeGeometry(s, { depth: G + 0.12, bevelEnabled: false }).rotateX(-Math.PI / 2), town(...mid), 0, -0.12, 0)
  }
  const pos: number[] = [], col: number[] = [], c = new T.Color(), spot = (i: number, j: number) => { const x = i * GRID, z = j * GRID, d = Math.max(1, Math.hypot(x, z) / (R - 0.02)); return [x / d, high(i, j), z / d] }
  for (let i = -N; i < N; i++) for (let j = -N; j < N; j++) {
    if (Math.hypot((i + 0.5) * GRID, (j + 0.5) * GRID) > R + GRID) continue
    const q = [spot(i, j), spot(i + 1, j), spot(i, j + 1), spot(i + 1, j + 1)]
    for (const tri of (i + j) % 2 ? [[0, 2, 1], [1, 2, 3]] : [[0, 2, 3], [0, 3, 1]]) {
      const [a, b, d] = tri.map((k) => q[k]), ys = [a[1], b[1], d[1]]; if (Math.max(...ys) < G + 0.002 || Math.abs((b[0] - a[0]) * (d[2] - a[2]) - (d[0] - a[0]) * (b[2] - a[2])) < 1e-5) continue
      c.set(color((ys[0] + ys[1] + ys[2]) / 3, (Math.max(...ys) - Math.min(...ys)) / GRID, dice(i * 2 + tri[1], j), (a[0] + b[0] + d[0]) / 3, (a[2] + b[2] + d[2]) / 3)); for (const v of [a, b, d]) { pos.push(...v); col.push(c.r, c.g, c.b) }
    }
  }
  kit.mesh(p, kit.colored(pos, col), '#ffffff')
  return ground
}
export type Ground = typeof ground

/** From one street to the next, the short way to where they meet. A name with a minus goes the other way. */
export function route(...names: string[]) {
  const dots = (n: string) => { const d = [...ways.way(n.replace('-', '')).dots]; return n[0] === '-' ? d.reverse() : d }; let out = dots(names[0])
  for (const name of names.slice(1)) { const next = dots(name); let best = 9, a = 0, b = 0; out.forEach((p, i) => next.forEach((q, j) => { const d = Math.hypot(p.x - q.x, p.z - q.z); if (d < best - 1e-6) { best = d; a = i; b = j } })); out = [...out.slice(0, a), ...next.slice(b)] }
  return out
}
/** Half the distance between the two tracks of the tram. */
export const TRAM_SIDE = 0.075
/** The tram to Djurgården, from the stop by Sergels torg to the one at Waldemarsudde: the middle of the track that goes out, on the right of the street. The way back lies `2 * TRAM_SIDE` to the left of it. */
export const TRAMLINE = (() => {
  const all = route('hamng', 'djurg'); let first = 0; all.forEach((p, i) => { if (p.x < -4.6) first = i })
  const mid = all.slice(first, -6), soft = mid.map((_, i) => { const near = mid.slice(Math.max(0, i - 3), i + 4); return i < 3 || i > mid.length - 4 ? mid[i] : { x: near.reduce((a, q) => a + q.x, 0) / near.length, y: near.reduce((a, q) => a + q.y, 0) / near.length, z: near.reduce((a, q) => a + q.z, 0) / near.length } })
  return soft.map((p, i) => { const a = soft[Math.max(0, i - 1)], b = soft[Math.min(soft.length - 1, i + 1)], l = Math.hypot(b.x - a.x, b.z - a.z) || 1; return new T.Vector3(p.x - ((b.z - a.z) / l) * TRAM_SIDE, p.y, p.z + ((b.x - a.x) / l) * TRAM_SIDE) })
})()
