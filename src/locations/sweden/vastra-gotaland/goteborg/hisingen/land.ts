// The ground of Hisingen: a raven's rock, a bite taken out of the shore for every shipyard, and a brook that was a border. North is away from the camera.
import * as T from 'three'
import { known } from '@/engine/answers'
import { TAU, dice, lerp, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { chart, type Ways } from '@/locations/norway/buskerud/kongsberg/ways'

/** The rim, and the level of the quays. The water is at 0. */
export const R = 18.4, G = 0.3
/** Real places on the island: Lindholmen in the middle. Directions are true, distances shrink the further out one gets. */
const CENTER: P2 = [57.708, 11.936], EAST = 111.32 * Math.cos((CENTER[0] * Math.PI) / 180), NEAR = 2, WIDE = 20.5, /** The town across the river has pages of its own, so the middle of the island is north of it. */ SOUTHWARD = 2
export const at = (lat: number, lon: number): P2 => { const x = (lon - CENTER[1]) * EAST, z = (CENTER[0] - lat) * 110.57, r = Math.hypot(x, z) || 1e-6, k = (WIDE * Math.log(1 + r / NEAR)) / r; return [x * k, z * k + SOUTHWARD] }
/** The same in ten-thousandths of a degree, from 57 and 11: everything here begins with that. */
export const a = (lat: number, lon: number) => at(57 + lat / 1e4, 11 + lon / 1e4)
const trace = (...p: P2[]) => p.map(([u, v]) => a(u, v))

// ---------- what stands where ----------
export const CRANE: P2 = [-11.3, 9.75], RUIN: P2 = [-14.25, 8.85], KARLA: P2 = [1.88, 0.09], COG: P2 = [1.45, 3.05], CASTLE: P2 = [-3.25, 5.75], STAR: P2 = [-1.9, 3.1], TOP: P2 = [0.1, -4.4], MOSQUE: P2 = [3.4, -3.75], HEDGE: P2 = [4.75, -6.55], ARENA: P2 = [-2.7, -7.15], APPLE: P2 = [-2.95, -4.1], PIER: P2 = [3.45, 5.4], STEN: P2 = [8.85, 4.55], /** The top of a slipway; it runs down to the river at SLIDE. */ YARD: P2 = [6.35, 0.95], SLIDE: P2 = [0.45, 0.893], SHED: P2 = [10.92, -1.95], BATH: P2 = [9.38, -4.05], LUNDBY: P2 = [-10.3, -2], CHURCH: P2 = [-9.87, 2.7], GIANT: P2 = [1.7, 11.5], BORDER: P2 = [6.05, -10.3], LIPS: P2 = [13.35, -0.75], OPERA: P2 = [12.05, 1.3]
/** Where the first Volvo was to drive out of the factory. */
export const VOLVO: P2 = [-7.3, -3.85]

// ---------- water, after OpenStreetMap ----------
/** The dock under the crane is drawn wider than it is, like the crane. */
const DOCK: P2[] = [[-11.85, 11.3], [-11.82, 8.75], [-10.78, 8.75], [-10.75, 11.05]]
/** Hisingen's side, from the first Göteborg to the far end of the free port: every bite was a yard or a harbour. */
export const NORTH: P2[] = [...trace([6921, 8945], [6930, 9000], [6937, 9032]), [-13.1, 11.55], ...DOCK, ...trace([6984, 9122], [7008, 9155], [7016, 9183], [7023, 9247], [7065, 9254], [7086, 9266], [7082, 9281], [7057, 9274], [7028, 9280], [7024, 9306], [7028, 9336], [7037, 9382], [7044, 9388], [7062, 9394], [7044, 9409], [7049, 9429], [7075, 9408], [7077, 9418], [7055, 9441], [7077, 9509], [7074, 9524], [7094, 9541], [7104, 9508], [7118, 9489], [7167, 9518], [7167, 9535], [7129, 9514], [7122, 9530], [7125, 9541], [7138, 9549], [7171, 9566], [7167, 9592], [7135, 9569], [7129, 9577], [7159, 9624], [7151, 9634], [7119, 9580], [7104, 9570], [7150, 9648], [7170, 9691], [7199, 9776], [7222, 9850])]
/** The town's side, from Majorna to the opera and on under the bridge. */
export const SOUTH = trace([6865, 8960], [6891, 8999], [6907, 9062], [6918, 9101], [6934, 9137], [6949, 9125], [6960, 9153], [6983, 9205], [6990, 9260], [7000, 9280], [7005, 9363], [7013, 9430], [7018, 9469], [7029, 9492], [7038, 9517], [7045, 9545], [7056, 9569], [7066, 9588], [7088, 9625], [7111, 9664], [7125, 9657], [7159, 9723], [7190, 9840])
const RIVER = [...NORTH, ...[...SOUTH].reverse()]
/** Kvillebäcken: Norway on the far side, until 1658. */
export const STREAM = trace([7163, 9527], [7172, 9533], [7183, 9530], [7191, 9512], [7199, 9497], [7213, 9495], [7240, 9503], [7285, 9518], [7440, 9560])
const HALF = 0.19
const seg = (x: number, z: number, [ax, az]: P2, [bx, bz]: P2) => { const ux = bx - ax, uz = bz - az, q = Math.min(1, Math.max(0, ((x - ax) * ux + (z - az) * uz) / (ux * ux + uz * uz || 1))); return Math.hypot(x - ax - ux * q, z - az - uz * q) }
export const along = (x: number, z: number, line: P2[]) => { let d = 1e9; for (let i = 1; i < line.length; i++) d = Math.min(d, seg(x, z, line[i - 1], line[i])); return d }
export const within = (x: number, z: number, ring: P2[]) => { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [p, q] = ring[i], [e, f] = ring[j]; if (q > z !== f > z && x < ((e - p) * (z - q)) / (f - q) + p) c = !c } return c }
/** How far it is to the water: below zero in it. */
export const wet = (x: number, z: number) => { const d = Math.min(along(x, z, NORTH), along(x, z, SOUTH)); return Math.min(within(x, z, RIVER) ? -d : d, along(x, z, STREAM) - HALF) }

// ---------- rocks ----------
/** [x, z, how wide the top is, how high, how long the slope is]. */
const ROCKS: [number, number, number, number, number][] = [[...CASTLE, 0.72, 0.62, 0.62], [...a(7032, 9212), 0.5, 0.5, 0.7], [...GIANT, 0.75, 0.95, 1.3], [...a(6945, 9235), 0.9, 0.8, 1.2], [...a(6905, 9140), 0.7, 0.6, 1.2], [...CHURCH, 0.7, 0.35, 1]]
const LILLA = trace([7152, 9402], [7172, 9396], [7192, 9388])
/** The ice came from the north-east and polished that side smooth. To the south-west it tore the rock off, and that is the cliff. */
const raven = (x: number, z: number) => { const u = x - TOP[0], v = z - TOP[1], d = Math.hypot(u, v), lee = 0.5 + 0.5 * ((-u + v) / (d * Math.SQRT2 || 1)), k = ramp(d, 0.5, lerp(3, 1.65, ramp(lee, 0.3, 0.9))); return 2.15 * (1 - k) }
const hills = (x: number, z: number) => { let y = Math.max(G + raven(x, z), G + 0.85 * (1 - ramp(along(x, z, LILLA), 0.15, 1))); for (const [p, q, w, h, l] of ROCKS) y = Math.max(y, G + h * (1 - ramp(Math.hypot(x - p, z - q), w, w + l))); return y }
/** Nobody builds or plants here: [x, z, half the width, half the depth]. */
export let KEEP: [number, number, number, number][] = []
/** Nothing tall here, or it stands in front of a show. */
export let OPEN: typeof KEEP = []
const hit = (list: typeof KEEP, x: number, z: number, r: number) => list.some(([p, q, w, d]) => Math.abs(x - p) < w + r && Math.abs(z - q) < d + r)
export const open = (x: number, z: number, r: number) => hit(OPEN, x, z, r)
export const kept = (x: number, z: number, r: number) => hit(KEEP, x, z, r)

// ---------- streets ----------
const T2 = 0.27, CAR = 0.19
/** The bridge, and the part of it that goes up. */
export const SPAN: P2 = [13.2, -3.55], UP = 0.62
/** Streets after the map. The names with a t in front have trams in them. */
const plans = () => ({
  tbro: { half: 0.4, line: trace([7196, 9622], [7180, 9640], [7167, 9657], [7127, 9706], [7104, 9712]), lifts: [{ at: SPAN, up: UP, open: 1.5, slope: 1.9, over: true }] },
  thjalmar: { half: T2, line: trace([7108, 8860], [7127, 8970], [7140, 9045], [7159, 9092], [7173, 9119], [7184, 9198], [7196, 9285], [7206, 9349], [7207, 9400], [7205, 9457], [7205, 9530], [7204, 9592], [7196, 9622]) },
  tlind: { half: T2, line: trace([7076, 9350], [7079, 9377], [7100, 9418], [7122, 9452], [7136, 9458], [7160, 9498], [7181, 9538], [7189, 9557], [7180, 9596], [7180, 9640]) },
  teast: { half: T2, line: trace([7104, 9712], [7088, 9726], [7078, 9750], [7074, 9800], [7070, 9860]) },
  leden: { half: 0.24, line: trace([7101, 9226], [7108, 9277], [7117, 9311], [7119, 9335], [7128, 9425], [7147, 9466], [7178, 9522], [7203, 9556], [7225, 9585], [7247, 9647], [7262, 9720], [7280, 9920]) },
  eriks: { half: CAR, line: trace([7018, 8860], [7016, 8990], [7012, 9060], [7013, 9105], [7035, 9165], [7062, 9205], [7101, 9226]) },
  grope: { half: CAR, line: trace([7108, 9277], [7130, 9262], [7160, 9252], [7190, 9258]) },
  polst: { half: CAR, line: trace([7098, 9262], [7085, 9300], [7076, 9350]) },
  strand: { half: CAR, line: trace([7079, 9377], [7086, 9430], [7093, 9470], [7108, 9478], [7122, 9452]) },
  herkules: { half: CAR, line: trace([7131, 9443], [7150, 9440], [7168, 9449]) },
  ramb: { half: 0.13, line: [...trace([7129, 9412]), [3.02, -3.3], [2.55, -4.2], [1.8, -5.15], [0.75, -5.75], [-0.35, -5.45], [-0.5, -4.75]] },
  backa: { half: CAR, line: trace([7205, 9530], [7235, 9540], [7275, 9575], [7390, 9660]) },
  fri: { half: CAR, line: trace([7189, 9577], [7182, 9607], [7172, 9614]) },
  bjurs: { half: CAR, line: trace([7207, 9390], [7245, 9370], [7290, 9320], [7420, 9290]) },
  west: { half: CAR, line: trace([7173, 9119], [7130, 9105], [7105, 9125], [7090, 9185], [7075, 9212]) },
  south: { half: CAR, line: trace([6850, 8960], [6884, 9050], [6912, 9140], [6962, 9235], [6982, 9290], [6990, 9370], [7000, 9440], [7018, 9500], [7040, 9565], [7074, 9625], [7094, 9665], [7104, 9712]) },
}) satisfies Parameters<typeof chart>[0]
export let ways: Ways
type Dot = Ways['all'][number]['dots'][number]
const CELL = 0.5, key = (i: number, j: number) => (i + 200) * 1000 + j + 200
let cells = new Map<number, { q: Dot; w: Ways['all'][number] }[]>()
/** How far it is to the edge of the nearest street, as long as that is less than about one. Quicker than asking all of them. */
export const road = (x: number, z: number, not?: string) => { let d = 9, dir = 0, y = 0, name = ''; const i = Math.round(x / CELL), j = Math.round(z / CELL); for (let u = i - 2; u <= i + 2; u++) for (let v = j - 2; v <= j + 2; v++) for (const { q, w } of cells.get(key(u, v)) ?? []) { if (w.name === not) continue; const e = Math.hypot(q.x - x, q.z - z) - w.half; if (e < d) { d = e; dir = Math.atan2(q.x - x, q.z - z); y = q.open ? -9 : q.y; name = w.name } } return { d, dir, y, name } }
const bed = (x: number, z: number, y: number) => { const best = new Map<string, [number, number]>(), i = Math.round(x / CELL), j = Math.round(z / CELL); for (let u = i - 3; u <= i + 3; u++) for (let v = j - 3; v <= j + 3; v++) for (const { q, w } of cells.get(key(u, v)) ?? []) { if (q.open) continue; const e = Math.hypot(q.x - x, q.z - z) - w.half; if (e < (best.get(w.name)?.[0] ?? 0.9)) best.set(w.name, [e, q.y]) } for (const [d, to] of [...best.values()].sort((p, q) => q[0] - p[0])) y = lerp(to - 0.05, y, ramp(d, 0.3, 0.9)); return y }
/** Draws the streets again for every visit, and says where nobody may build. */
export function lay() {
  // What goes on into the grey land ends at the rim.
  const all = plans(), rim = (p: P2): P2 => { const d = Math.hypot(...p); return d > R - 0.05 ? [(p[0] * (R - 0.05)) / d, (p[1] * (R - 0.05)) / d] : p }; for (const w of Object.values(all)) w.line = w.line.map((p) => rim(p as P2))
  ways = chart(all, hills, (x, z, h) => wet(x, z) < 0.06 + h * 0.35); cells = new Map(); KEEP = []; OPEN = []
  for (const w of ways.all) for (const q of w.dots) { const k = key(Math.round(q.x / CELL), Math.round(q.z / CELL)); if (!cells.has(k)) cells.set(k, []); cells.get(k)!.push({ q, w }) }
  KEEP.push([-11.3, 9.7, 1.45, 2], [...RUIN, 1, 0.75], [...KARLA, 0.75, 0.65], [...COG, 0.62, 0.6], [...CASTLE, 1.1, 0.9], [...STAR, 0.95, 0.65], [...TOP, 1, 1], [...MOSQUE, 0.55, 0.5], [...HEDGE, 1, 0.72], [...ARENA, 1.15, 0.85], [...APPLE, 0.8, 0.65], [6.8, 1.7, 1.1, 1.35], [...SHED, 1.2, 1.8], [...LUNDBY, 0.8, 0.5], [...CHURCH, 0.7, 0.5], [...GIANT, 0.9, 0.9], [...BORDER, 1.35, 0.85], [...LIPS, 0.45, 0.4], [...OPERA, 1, 0.7], [...VOLVO, 1.85, 0.85], [...STEN, 0.7, 0.35], [2.95, 4.7, 0.75, 0.75])
  // In front of everything that has a show, seen from the south.
  OPEN.push([5.2, 2.5, 0.75, 0.7], [-14.25, 10, 0.9, 0.5], [1.88, 1.35, 0.9, 0.7], [1.45, 4, 0.7, 0.5], [-1.9, 4.1, 0.9, 0.6], [4.75, -5.4, 0.9, 0.5], [-3.1, -2.7, 1.15, 0.9], [6.25, -9.1, 1.2, 0.5], [-7.1, -2.5, 1.5, 0.55], [6.35, 2.7, 0.9, 0.9], [13.2, -1.5, 1, 0.5])
}
export const trams = () => ways.all.filter((w) => w.name[0] === 't')
export const height = known((x: number, z: number) => { const w = wet(x, z); return w < -0.1 ? -0.25 : lerp(-0.25, lerp(Math.min(G, hills(x, z)), bed(x, z, hills(x, z)), ramp(w, 0.1, 0.9)), ramp(w, -0.1, 0.1)) })

/** Keillers park, the green on Slottsberget, and the wild park in the free port. */
const PARK = trace([7129, 9330], [7150, 9322], [7180, 9335], [7203, 9365], [7203, 9405], [7176, 9425], [7150, 9428], [7133, 9405])
export const keiller = (x: number, z: number) => within(x, z, PARK)
export const green = (x: number, z: number) => keiller(x, z) || Math.hypot(x - CASTLE[0], z - CASTLE[1]) < 1.35 || Math.hypot(x - RUIN[0], z - RUIN[1]) < 1.9 || Math.hypot(x - GIANT[0], z - GIANT[1]) < 1.5 || (x > 7.7 && x < 9.6 && z > -5.8 && z < -3.2 && wet(x, z) < 0.9) || Math.hypot(x - BORDER[0], z - BORDER[1]) < 1.7 || Math.hypot(x - CHURCH[0], z - CHURCH[1]) < 1.2 || Math.hypot(x - LUNDBY[0], z - LUNDBY[1]) < 1.1 || Math.hypot(x - APPLE[0], (z - APPLE[1] - 0.2) * 1.3) < 1.2 || Math.hypot(x - HEDGE[0], (z - HEDGE[1]) * 1.2) < 1.3

const GRID = 0.2, N = Math.ceil(R / GRID), corner = (i: number, j: number): P2 => { const x = i * GRID, z = j * GRID, d = Math.hypot(x, z), rim = R - 0.02; return d > rim ? [(x * rim) / d, (z * rim) / d] : [x, z] }
/** The island in flat facets. Returns the height of the ground as it is drawn. */
export function terrain(kit: Kit, p: T.Object3D, color: (y: number, steep: number, wobble: number, x: number, z: number) => string) {
  const seen = new Map<number, number>(), high = (i: number, j: number) => { const k = (i + 500) * 1000 + j + 500; let y = seen.get(k); if (y === undefined) seen.set(k, (y = height(...corner(i, j)))); return y }
  const pos: number[] = [], col: number[] = [], c = new T.Color(), spot = (i: number, j: number) => { const [x, z] = corner(i, j); return [x, high(i, j), z] }
  for (let i = -N; i < N; i++) for (let j = -N; j < N; j++) {
    if (Math.hypot((i + 0.5) * GRID, (j + 0.5) * GRID) > R + GRID) continue
    const q = [spot(i, j), spot(i + 1, j), spot(i, j + 1), spot(i + 1, j + 1)]
    for (const tri of (i + j) % 2 ? [[0, 2, 1], [1, 2, 3]] : [[0, 2, 3], [0, 3, 1]]) {
      const [u, b, d] = tri.map((k) => q[k]), ys = [u[1], b[1], d[1]], area = Math.abs((b[0] - u[0]) * (d[2] - u[2]) - (d[0] - u[0]) * (b[2] - u[2])); if (area < 1e-5 || Math.max(...ys) < -0.1) continue
      c.set(color((ys[0] + ys[1] + ys[2]) / 3, (Math.max(...ys) - Math.min(...ys)) / GRID, dice(i * 2 + tri[1], j), (u[0] + b[0] + d[0]) / 3, (u[2] + b[2] + d[2]) / 3)); for (const v of [u, b, d]) { pos.push(...v); col.push(c.r, c.g, c.b) }
    }
  }
  for (let i = 0; i < 200; i++) { const [u, b] = [i, i + 1].map((k) => { const w = (k / 200) * TAU, x = Math.cos(w) * (R - 0.02), z = Math.sin(w) * (R - 0.02); return [x, height(x, z), z] }); if (Math.max(u[1], b[1]) < 0) continue; c.set('#8a8f72'); for (const q of [u, b, [u[0], -0.1, u[2]], b, [b[0], -0.1, b[2]], [u[0], -0.1, u[2]]]) { pos.push(...q); col.push(c.r, c.g, c.b) } }
  const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); kit.mesh(p, g, '#ffffff')
  return (x: number, z: number) => { const i = Math.floor(x / GRID), j = Math.floor(z / GRID), u = x / GRID - i, v = z / GRID - j, p0 = high(i, j), b = high(i + 1, j), d = high(i, j + 1), e = high(i + 1, j + 1); return (i + j) % 2 ? (u + v < 1 ? p0 + (b - p0) * u + (d - p0) * v : e + (d - e) * (1 - u) + (b - e) * (1 - v)) : u > v ? p0 + (b - p0) * u + (e - b) * v : p0 + (e - d) * u + (d - p0) * v }
}
export type Ground = ReturnType<typeof terrain>
