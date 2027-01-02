// The ground of Örebro: a town on a plain, so flat that the river needs an island to know where it is. North is straight ahead.
import * as T from 'three'
import { TAU, dice, lerp, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { chart } from '@/locations/norway/buskerud/kongsberg/ways'

/** The rim, and the level of the town. The water is at 0. */
export const R = 16.5, G = 0.3
/** Real places on the island: directions are true, and distances shrink the further out one gets. By the castle a kilometre is twenty units, and the rim is four kilometres away. */
const CENTER = [59.2733, 15.2168], EAST = 111.32 * Math.cos((CENTER[0] * Math.PI) / 180), NEAR = 0.3, WIDE = 6.2
export const at = (lat: number, lon: number): P2 => { const x = (lon - CENTER[1]) * EAST, z = (CENTER[0] - lat) * 110.57, r = Math.hypot(x, z) || 1e-6, k = (WIDE * Math.log(1 + r / NEAR)) / r; return [x * k, z * k] }

/** Where the finds are. */
export const CASTLE: P2 = [-1.15, -1.35], TERRACE: P2 = [-1.15, -0.12], MUSHROOM: P2 = [3.75, -11], VILLAGE: P2 = [8.3, 2.05], STATUE: P2 = [-3.55, 2.32], FORGE: P2 = [-3.8, -3.5], TRACK: P2 = [5.7, 9.9], MARSH: P2 = [13, -0.35], LOCK: P2 = [10.05, -0.45]
/** The long square falls away to the east. */
export const TILT = 0.47
export const CHURCH: P2 = [-5.2, 1.4], TOWNHALL: P2 = [-3.6, 1.42], HOTEL: P2 = [-3.72, -0.05], OLAUS: P2 = [2.35, -7.4], STATION: P2 = [-4.6, -5.75], ARENA: P2 = [3.6, 8.15]

const line = (pts: P2[]) => new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal')
/** Svartån, from the fields in the west to the lake, the last stretch as Örebro kanal. The shape is from OpenStreetMap. */
export const river = line([[-18, 1.6], [-16.4, 2.5], [-15.4, 4], [-14.9, 2.6], [-13.8, 3.5], [-12.6, 3.75], [-11, 3.9], [-9.7, 3.15], [-8.2, 1.6], [-7.2, 1.15], [-6.3, 0.85], [-5.4, -0.4], [-4.4, -1.02], [-3.2, -1.05], [-2.2, -1.1], [-1.1, -1.2], [0.3, -1.2], [1.6, -1], [2.7, 0], [3.8, 0.82], [5, 0.92], [6.1, 0.5], [6.7, 0.1], [7.5, 0.42], [8.3, 0.3], [8.9, -0.12], [9.5, -0.45], [10.5, -0.45], [11.2, 0.2], [11.6, 0], [11.85, -1], [12.2, -1.95], [12.9, -2.1], [13.4, -2.85], [14.2, -3.05], [15.1, -2.6], [16.6, -2.3]])
/** Lillån, the small one, that goes round the town the other way. */
const little = line([[-0.7, -17.6], [-0.75, -15.6], [-1.1, -13.8], [-1.6, -12.2], [-0.7, -11], [-0.1, -9.9], [1.5, -8.75], [3.5, -8.2], [5.7, -7.5], [6.9, -6.7], [8, -5.5], [9, -4.45], [10.9, -4.25], [11.9, -5.3], [12.7, -5.75], [13.4, -5.2], [13.9, -4.1], [14.3, -3.1]])
/** The old arm around Stora Holmen, an island with a playground on it. */
const arm = line([[8.7, -0.2], [8.35, -0.85], [7.7, -0.5], [7.2, -0.75], [6.85, -1.6], [6.4, -2.05], [5.95, -1.85], [5.72, -1], [5.95, 0], [6.15, 0.4]])
const STREAMS = [{ dots: river.getSpacedPoints(420), half: (x: number) => 0.25 + 0.05 * ramp(x, 1, 2.5) }, { dots: little.getSpacedPoints(260), half: () => 0.12 }, { dots: arm.getSpacedPoints(90), half: () => 0.13 }]
/** Hjälmaren, the fourth biggest lake in Sweden, and one of the shallowest. */
const LAKE: P2[] = [[15.6, -8.8], [14.7, -7.4], [14.5, -6], [15, -5], [14.5, -4], [14.5, -2.3], [15.1, -1.3], [15, -0.2], [15.6, 0.9], [15.5, 2.1], [16.6, 2.7], [19, 2], [19, -9.5]]
const POOLS: [number, number, number, number][] = [[13.95, -0.75, 0.42, 0.5], [13.0, 1.5, 0.55, 0.3], [14.15, 1.6, 0.35, 0.42], [12.9, -4.3, 0.3, 0.25], [10.9, -6.7, 0.42, 0.24], [6.1, -10.9, 0.3, 0.5]]
/** Above zero on dry land, below zero in the water. */
export function shore(x: number, z: number) {
  let d = 1e9, sea = false
  for (let i = 0, j = LAKE.length - 1; i < LAKE.length; j = i++) {
    const [ax, az] = LAKE[j], [bx, bz] = LAKE[i], ux = bx - ax, uz = bz - az, q = Math.min(1, Math.max(0, ((x - ax) * ux + (z - az) * uz) / (ux * ux + uz * uz || 1)))
    d = Math.min(d, Math.hypot(x - ax - ux * q, z - az - uz * q)); if (az > z !== bz > z && x < ax + ((z - az) * ux) / uz) sea = !sea
  }
  let e = sea ? -d : d; for (const { dots, half } of STREAMS) for (const p of dots) e = Math.min(e, Math.hypot(p.x - x, p.z - z) - half(p.x))
  for (const [a, b, u, v] of POOLS) e = Math.min(e, (Math.hypot((x - a) / u, (z - b) / v) - 1) * Math.min(u, v))
  // The river opens up around the castle, and the castle stands in the middle of it on its own rock.
  const pond = (Math.hypot((x + 1.05) / 1.78, (z + 0.72) / 1.92) - 1) * 1.7; e = Math.min(e, pond)
  return pond < 0 ? Math.max(e, holm(x, z)) : e
}
/** The castle's island: a square rock with a round terrace in the south. Above zero on it. */
const holm = (x: number, z: number) => Math.max(Math.min(0.88 - Math.abs(x - CASTLE[0]), 0.84 - Math.abs(z - CASTLE[1])), (1 - Math.hypot((x - TERRACE[0]) / 0.98, (z - TERRACE[1] + 0.15) / 0.82)) * 0.82)

const LEVEL: [P2, number, number][] = [[MUSHROOM, 1.7, G + 0.05], [TRACK, 1.7, G + 0.05]]
/** Hardly any hills. A ridge of gravel, left behind by the ice, goes through the town from north to south, and the church stands on it. */
export const hills = (x: number, z: number) => {
  const r = Math.hypot(x, z), away = ramp(r, 6.5, 11); let y = G - 0.02 + 0.1 * Math.exp(-(((x + 5.6 + 0.12 * z) / 0.9) ** 2)) * (1 - ramp(r, 7, 10)) + away * (0.06 + 0.06 * Math.sin(x * 0.5 + 1) * Math.cos(z * 0.45)) + 0.3 * ramp(z, 11, 16) + 0.24 * ramp(-x, 11, 16)
  for (const [[a, b], far, h] of LEVEL) y = lerp(h, y, ramp(Math.hypot(x - a, z - b), far, far + 1.2))
  // Where the lake used to be before they lowered it, the land has not quite made up its mind.
  y = lerp(y, 0.17, ramp(x, 11.4, 12.4) * ramp(z, -8, -6.5) * (1 - ramp(z, 2.4, 3.6)))
  return y
}
const known = new Map<string, number>()
export const wet = (x: number, z: number) => { const k = `${x.toFixed(2)},${z.toFixed(2)}`; let d = known.get(k); if (d === undefined) known.set(k, (d = shore(x, z))); return d }
export const height = (x: number, z: number) => lerp(-0.25, ways.bed(x, z, hills(x, z)), ramp(wet(x, z), -0.1, 0.13))

const over = (at: P2, up = 0.42, open = 0.4, slope = 1.7) => ({ at, up, open, slope, over: true })
/** Streets and rails after the map, those that carry the traffic. */
export const ways = chart({
  // First, because whatever comes later in the list and meets it goes down to the other's level.
  e20: { half: 0.18, line: [[-13.7, 9], [-13.3, 6.2], [-13.4, 2.2], [-12.7, -3], [-11.35, -7.6], [-9.2, -10.7], [-6.4, -12.7], [-2.8, -13.7], [0.5, -13.9], [3.3, -13.75], [7.3, -13.1], [10.1, -12.7]], lifts: [over([2.1, -13.85], 0.74, 1.95, 3), over([-13.3, 6.2], 0.6, 1.35, 3)] },
  rudb: { half: 0.14, line: [[-8.65, 1.2], [-7.95, 2.4], [-6.95, 3.35], [-5, 4.4], [-2.2, 5.8], [0.4, 6.6], [2.9, 7.1], [4.8, 6.75], [7.1, 6.7], [7.8, 7.7], [8.3, 8.9], [8.4, 10], [7.95, 11.8], [7.6, 14.3]] },
  hedg: { half: 0.14, line: [[-4.4, -15.7], [-4.3, -12.6], [-5, -10.7], [-6.5, -8.5], [-7.4, -6.8], [-8.2, -3.8], [-8.7, -1.1], [-8.65, 1.2]] },
  ostra: { half: 0.15, line: [[-15.7, 5.9], [-14.2, 6.1], [-11.8, 6.2], [-9.3, 6.7], [-8.2, 6.1], [-7.7, 4.8], [-6.95, 3.35], [-6.65, 1.6], [-6.1, -0.6], [-5.2, -2.6], [-3.7, -5.2], [-2.6, -6.4], [-1.3, -7.3], [-0.9, -8.7], [-0.1, -9.6], [1.1, -10.5], [1.75, -11.3], [2.1, -12.4], [3, -13.4], [3.4, -15.9]] },
  nobel: { half: 0.13, line: [[-12.2, -10.6], [-11.5, -8.9], [-10.2, -7.4], [-9.2, -6.4], [-7.4, -6.8], [-5, -7.35], [-2.9, -7.2], [-1.3, -7.1], [-0.2, -6.6], [1.4, -6.2], [2.9, -5.7], [4, -5.2]] },
  trad: { half: 0.13, line: [[-1.1, 6.2], [0.1, 4.6], [1.1, 2.9], [2.5, 0.25], [3.05, -1.2], [3.6, -3.4], [4, -5.2]] },
  karl: { line: [[-16.1, -2.7], [-14, -2.4], [-12.6, -2], [-10.9, -1.3], [-8.7, -1.1]] },
  haga: { line: [[-8.65, 1], [-10.2, 1.9], [-12.4, 2.4], [-14.4, 1.2], [-16.2, 0.6]] },
  brom: { half: 0.15, line: [[1.9, -9.3], [3.2, -9.2], [5, -8.9], [7.4, -8.8], [8.1, -8.9], [8.35, -7.7], [7.8, -6.3], [8.1, -4.9], [9.1, -3.9], [10.3, -3.5], [10.6, -2.3], [10.7, -0.45], [10.55, 1.4], [10.1, 4.2], [9.7, 6.2], [8.3, 8.6]] },
  cv: { half: 0.11, line: [[4, -5.2], [4.9, -6], [6, -6.4], [7.8, -6.3]] },
  oskar: { half: 0.12, line: [[1.75, 1.8], [3, 2.4], [4.7, 3.4], [5.75, 4.75], [7, 4.65], [10.1, 4.2]] },
  otter: { half: 0.11, line: [[5.75, 4.75], [4.7, 6.7]] },
  kung: { half: 0.12, line: [[-8.1, 6.3], [-7, 7.4], [-5, 7.8], [-2.9, 7.3], [-1.1, 6.2]] },
  sodra: { half: 0.12, line: [[-6.95, 3.6], [-5.2, 6], [-2.8, 8.5], [-1.5, 9.7], [0.6, 9.8], [2.2, 9.3], [4, 8.95], [5.6, 8.35], [8, 7.75]] },
  orm: { half: 0.12, line: [[9.75, 6.1], [11.4, 5.5], [13, 5.2], [13.4, 6.4], [12.9, 8.2], [14.2, 9]] },
  bred: { half: 0.12, line: [[-1.1, 6.2], [-0.3, 8.4], [0.6, 9.8], [2.4, 11.6], [3.2, 14.6]] },
  // Drottninggatan, Storbron and Storgatan: the way across since the Middle Ages. Nobody drives here.
  drott: { half: 0.13, line: [[-4.9, 6.2], [-4.15, 5.1], [-3.4, 3.7], [-2.75, 2.5], [-2.62, 1.2], [-2.85, 0.2], [-3.02, -0.7], [-3.05, -1.6], [-2.95, -2.6], [-2.6, -4.1], [-1.9, -5.4], [-0.7, -6.6]] },
  // The bridge to the castle, from the park in the east.
  slott: { half: 0.09, line: [[1.55, -0.62], [1.05, -0.66], [0.55, -0.72], [0, -0.6], [-0.4, -0.35]] },
  rail: { rail: true, line: [[-10.6, 12.4], [-9.5, 9.6], [-8.45, 6.6], [-7.6, 3.6], [-7.05, 1.4], [-6.5, -0.7], [-5.6, -2.8], [-4.1, -5.45], [-2.9, -7.2], [-1.6, -9], [-0.3, -10.6], [0.7, -12.1], [1.1, -13.4], [1.1, -16.2]], lifts: [over([-7.9, 4.75], 0.42, 2.6, 2), over([-2.9, -7.2], 0.36, 0.6, 2.3)] },
}, (x, z) => hills(x, z), (x, z, h) => wet(x, z) < 0.09 + h * 0.4)

/** Where nobody may build or plant: [x, z, half the width, half the depth]. */
export const KEEP: [number, number, number, number][] = [
  [CASTLE[0], -0.8, 2.0, 2.0], [-3.0, 2.55, 1.35, 0.72], [-1.75, 3.05, 0.8, 0.6], [CHURCH[0], CHURCH[1], 0.78, 0.5], [TOWNHALL[0], TOWNHALL[1], 0.52, 0.34], [HOTEL[0], HOTEL[1], 0.42, 0.45], [MUSHROOM[0], MUSHROOM[1], 1.45, 1.75], [VILLAGE[0], 1.95, 1.75, 1.25], [FORGE[0] + 0.1, FORGE[1] + 0.25, 0.95, 0.85],
  [TRACK[0], TRACK[1], 1.35, 1.0], [TRACK[0], TRACK[1] + 1.4, 0.9, 0.7], [MARSH[0], MARSH[1] + 0.3, 1.15, 1.2], [LOCK[0], LOCK[1], 0.6, 0.5], [OLAUS[0], OLAUS[1], 0.5, 0.75], [STATION[0], STATION[1], 0.65, 0.8], [ARENA[0], ARENA[1], 0.98, 0.72], [-3.95, -1.85, 0.42, 0.4], [1.25, -2.75, 0.75, 0.4], [-6.65, 5.5, 0.6, 0.5], [-4.75, 5.55, 0.62, 0.42], [2.7, -0.75, 0.3, 0.6],
]
/** Where nothing tall may stand, so that everybody can see the show behind it. */
export const OPEN: [number, number, number, number][] = [[-3.0, 3.3, 1.3, 0.75], [VILLAGE[0], 3.5, 1.5, 0.75], [TRACK[0], 11.6, 1.2, 0.8], [MARSH[0], 1.5, 1.2, 0.9], [FORGE[0] + 0.2, -2.0, 0.5, 0.5], [MUSHROOM[0] + 0.3, -8.75, 1.1, 1.15], [-1.1, 1.2, 0.7, 0.35], [3.85, -5.05, 0.35, 0.35], [-0.7, 5.6, 0.3, 0.3], [2.2, 0.7, 0.3, 0.4], [3.1, -1.6, 0.3, 0.3], [1.75, 1.7, 0.42, 0.36]]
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
  for (let i = 0; i < 200; i++) { const [a, b] = [i, i + 1].map((k) => { const a = (k / 200) * TAU, x = Math.cos(a) * (R - 0.02), z = Math.sin(a) * (R - 0.02); return [x, height(x, z), z] }); if (Math.max(a[1], b[1]) < 0) continue; c.set('#a08a66'); for (const q of [a, b, [a[0], -0.1, a[2]], b, [b[0], -0.1, b[2]], [a[0], -0.1, a[2]]]) { pos.push(...q); col.push(c.r, c.g, c.b) } }
  const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); kit.mesh(p, g, '#ffffff')
  return (x: number, z: number) => { const i = Math.floor(x / GRID), j = Math.floor(z / GRID), u = x / GRID - i, v = z / GRID - j, a = high(i, j), b = high(i + 1, j), d = high(i, j + 1), e = high(i + 1, j + 1); return (i + j) % 2 ? (u + v < 1 ? a + (b - a) * u + (d - a) * v : e + (d - e) * (1 - u) + (b - e) * (1 - v)) : u > v ? a + (b - a) * u + (e - b) * v : a + (e - d) * u + (d - a) * v }
}
export type Ground = ReturnType<typeof terrain>
