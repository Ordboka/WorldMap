// The ground of the town inside the moat: three rocks, a canal straight through clay, and the zigzag round it all. North is away from the camera.
import * as T from 'three'
import { known } from '@/engine/answers'
import { TAU, dice, lerp, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { chart, type Ways } from '@/locations/norway/buskerud/kongsberg/ways'

/** The rim, and the level of the quays. The water is at 0. */
export const R = 18.5, G = 0.3
/** Real places on the island: Brunnsparken in the middle. Directions are true, distances shrink the further out one gets. */
const CENTER: P2 = [57.7068, 11.9665], EAST = 111.32 * Math.cos((CENTER[0] * Math.PI) / 180), NEAR = 1, WIDE = 26
export const at = (lat: number, lon: number): P2 => { const x = (lon - CENTER[1]) * EAST, z = (CENTER[0] - lat) * 110.57, r = Math.hypot(x, z) || 1e-6, k = (WIDE * Math.log(1 + r / NEAR)) / r; return [x * k, z * k] }
/** The same in ten-thousandths of a degree, from 57 and 11: everything here begins with that. */
export const a = (lat: number, lon: number) => at(57 + lat / 1e4, 11 + lon / 1e4)
const trace = (...p: P2[]) => p.map(([u, v]) => a(u, v))

// ---------- water, after OpenStreetMap ----------
/** The river, from under the new bridge, past Lilla Bommen and the opera, to where the moat comes out, and back along Hisingen. */
export const BANK = trace([7210, 9805], [7147, 9697], [7136, 9673], [7125.5, 9653], [7124.7, 9657], [7111, 9664], [7108.5, 9651], [7118.5, 9638.5], [7113, 9627.6], [7104.5, 9617.8], [7083, 9593], [7068, 9590], [7063.7, 9583], [7058.9, 9569.8], [7051, 9561.3], [7031, 9532], [7024, 9519], [7016, 9505], [7003, 9478])
const RIVER = [...BANK, ...trace([7025, 9440], [7060, 9440], [7085, 9500], [7096, 9535], [7106, 9575], [7130, 9616.5], [7148, 9645], [7175, 9690], [7225, 9770])]
/** Stora Hamnkanalen, from the river to the moat, and on as Fattighusån. */
export const CANAL = trace([7067, 9580], [7064.5, 9592], [7058.9, 9626], [7065.7, 9672], [7073.4, 9714], [7074, 9744], [7074.3, 9790], [7075, 9850], [7076, 9935])
/** The moat still has the corners it got from the bastions. */
export const MOAT = trace([7074, 9744], [7065.5, 9749.5], [7057.5, 9731], [7052, 9726.2], [7040.5, 9729.2], [7038, 9708], [7033, 9700], [7022.4, 9692.8], [7023.7, 9664], [7011, 9651.2], [7004, 9607], [7003, 9595], [7009, 9564.5], [7018, 9552], [7021.5, 9543.5], [7030, 9529], [7038, 9519])
export const HALF = 0.27
/** The town's own pond in the garden, and a round one among the roses: [x, z, how wide]. */
export const PONDS: [number, number, number][] = []
const seg = (x: number, z: number, [ax, az]: P2, [bx, bz]: P2) => { const ux = bx - ax, uz = bz - az, q = Math.min(1, Math.max(0, ((x - ax) * ux + (z - az) * uz) / (ux * ux + uz * uz || 1))); return Math.hypot(x - ax - ux * q, z - az - uz * q) }
export const along = (x: number, z: number, line: P2[]) => { let d = 1e9; for (let i = 1; i < line.length; i++) d = Math.min(d, seg(x, z, line[i - 1], line[i])); return d }
export const within = (x: number, z: number, ring: P2[]) => { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [p, q] = ring[i], [e, f] = ring[j]; if (q > z !== f > z && x < ((e - p) * (z - q)) / (f - q) + p) c = !c } return c }
/** How far it is to the water: below zero in it. */
export const wet = (x: number, z: number) => { const d = Math.min(along(x, z, RIVER), seg(x, z, RIVER[RIVER.length - 1], RIVER[0])); return Math.min(within(x, z, RIVER) ? -d : d, along(x, z, CANAL) - HALF, along(x, z, MOAT) - HALF) }

// ---------- what stands where ----------
export const KRON: P2 = [-4.2, -3.3], COMPANY: P2 = [-4.45, 0.12], DOM: P2 = [-1.5, 5.2], MARE: P2 = [5, 5.45], STOP: P2 = [3.75, 0.2], OPERA: P2 = [-3.65, -8.8], SHIP: P2 = [-0.95, -13.75], LIPS: P2 = [1.75, -13.3], PALMS: P2 = [11.1, 2.15], BASTION: P2 = [-10.1, 9.75], STREET: P2 = [3.25, -4.75]
export const TORG: P2 = [0, -1.45], COURT: P2 = [-1.3, -0.95], GOTH: P2 = [-6.55, -2.15], KNARR: P2 = [-6.75, 0.85], BOOM: P2 = [-8.5, 0.98], ROSES: P2 = [11.95, 0.3], LILY: P2 = [10.35, 4.55], FLASH: P2 = [0.5, 3.45], CLEAN: P2 = [-6.3, 13.6], FISH: P2 = [-7.6, 11.75], /** The bridge that slices. */ OST: P2 = [-2.9, 1.5], GERMAN: P2 = [-2.55, 0.1], STATION: P2 = [9.6, -4.6], THEATRE: P2 = [3.3, 8.3]
/** The three rocks, and the step that the old wall stands on: [x, z, how wide the top is, how high]. */
const ROCKS: [number, number, number, number][] = [[...a(7025, 9588), 1.25, 0.75], [...a(7045, 9597), 1.25, 0.8], [...a(7091, 9632), 0.75, 0.65], [-10.05, 9.95, 1.35, 0.75]]
const hills = (x: number, z: number) => { let y = G; for (const [p, q, w, h] of ROCKS) y = Math.max(y, G + h * (1 - ramp(Math.hypot(x - p, z - q), w, w + 1.15))); return y }
/** Nobody builds or plants here: [x, z, half the width, half the depth]. */
export let KEEP: [number, number, number, number][] = []
/** Nothing tall here, or it stands in front of a show. */
export let OPEN: typeof KEEP = []
const hit = (list: typeof KEEP, x: number, z: number, r: number) => list.some(([p, q, w, d]) => Math.abs(x - p) < w + r && Math.abs(z - q) < d + r)
export const open = (x: number, z: number, r: number) => hit(OPEN, x, z, r)
export const kept = (x: number, z: number, r: number) => hit(KEEP, x, z, r)

// ---------- streets ----------
const T2 = 0.27, CAR = 0.19, WALK = 0.16
/** A line beside another one, `d` to the right of it. */
const beside = (line: P2[], d: number) => line.map(([x, z], i): P2 => { const [ax, az] = line[Math.max(0, i - 1)], [bx, bz] = line[Math.min(line.length - 1, i + 1)], l = Math.hypot(bx - ax, bz - az); return [x - ((bz - az) / l) * d, z + ((bx - ax) / l) * d] })
/** Streets after the map. The names with a t in front have trams in them. */
const plans = () => ({
  tsouth: { half: T2, line: [...trace([6993, 9490], [7001, 9517], [7004, 9537], [7020, 9549], [7034, 9557], [7046, 9574], [7055, 9578]), ...beside(CANAL.slice(1, 4), 0.66), [2.1, 1.35], [3.7, 0.95], [5.4, 0.52], [6.7, 0.18], [7.65, -0.25], ...trace([7076.5, 9731])] },
  tnorth: { half: T2, line: [...trace([7068, 9676.5], [7076.5, 9716], [7077.3, 9744], [7077.5, 9790], [7078.3, 9850], [7079.3, 9935])] },
  tbridge: { half: T2, line: trace([7062, 9680], [7068, 9676.5], [7080, 9668.5], [7099, 9663.5], [7106, 9672], [7112, 9694], [7119, 9706], [7127, 9705], [7147, 9681], [7170, 9655], [7200, 9618]), lifts: [{ at: a(7144, 9684), up: 0.6, open: 3.3, slope: 2.2, over: true }] },
  tnils: { half: T2, line: trace([7076.5, 9731], [7087, 9720], [7103, 9711], [7119, 9706]) },
  tavenyn: { half: T2, line: trace([7062, 9680], [7053, 9688], [7044.5, 9692.5], [7036, 9703], [7027, 9717], [7010, 9742], [6990, 9771], [6970, 9800]) },
  twest: { half: T2, line: trace([7055.5, 9630.5], [7044, 9637], [7030, 9644], [7021, 9655], [7011, 9666.5]) },
  tallen: { half: T2, line: trace([7001, 9517], [6997.5, 9560], [6997, 9605], [7000, 9633], [7011, 9666.5], [7020, 9700], [7027, 9717]) },
  tvik: { half: T2, line: trace([7000, 9633], [6990, 9645], [6965, 9660]) },
  allen: { half: CAR, line: trace([7027, 9717], [7040, 9745], [7052, 9773], [7071, 9782], [7071.5, 9850], [7072, 9935]) },
  kungs: { half: WALK, line: trace([7027, 9560], [7030, 9580], [7035, 9612], [7039, 9634], [7042, 9657], [7049, 9689]) },
  drott: { half: WALK, line: trace([7052, 9632.5], [7055, 9655], [7059, 9683]) },
  drott2: { half: CAR, line: trace([7058, 9687], [7063, 9715], [7068.5, 9725]) },
  vall: { half: WALK, line: trace([7029, 9613], [7033.5, 9641], [7037, 9665], [7043, 9691]) },
  kungs2: { half: CAR, line: trace([7053, 9688], [7056.5, 9715], [7063, 9715]) },
  maga: { half: WALK, line: trace([7054.5, 9614], [7035, 9612], [7029, 9613], [7013, 9620], [7010, 9634], [7022, 9652]) },
  kungs3: { half: CAR, line: trace([7027, 9560], [7034, 9557]) },
  post: { half: WALK, line: trace([7070, 9606], [7074, 9626], [7077.5, 9647], [7081, 9667]) },
  quay: { half: CAR, line: trace([7055, 9578], [7066, 9596.5], [7070, 9606], [7082, 9611], [7093, 9621], [7096, 9640], [7099, 9663.5]) },
  rail1: { rail: true, line: [[10.1, -4.75], [13, -5.3], [16, -6.2], [19, -7.2]] },
  rail2: { rail: true, line: [[10.1, -4.4], [13, -4.95], [16, -5.8], [19, -6.75]] },
  burg: { half: CAR, line: [...trace([7087, 9720]), [8.2, -6.6], [11, -7.4], [15, -9], [18.6, -10.4]] },
  e45: { half: CAR, line: [...trace([7112, 9694]), [7, -11.3], [9.5, -12.8], [12.5, -14.5]] },
  heden: { half: CAR, line: [...trace([7052, 9773]), [14.2, 6.5], [16.4, 9]] },
  vasa: { half: CAR, line: [[-1.3, 17.2], [2.6, 15.6], [6.2, 13.8], [8.9, 12.2]] },
  hising: { half: CAR, line: trace([7112, 9540], [7135, 9590], [7156, 9635], [7170, 9655]) },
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
  KEEP.push([...KRON, 1.2, 0.48], [KRON[0], KRON[1] + 0.85, 1.1, 0.4], [...COMPANY, 1.15, 0.45], [...DOM, 1.1, 0.5], [...MARE, 0.95, 0.72], [...STOP, 1.55, 0.36], [-3.6, -8.8, 1.45, 1.7], [...LIPS, 0.9, 0.85], [...PALMS, 1.4, 0.95], [...BASTION, 1.1, 1], [0.05, -1.35, 0.85, 0.85], [0, -2.72, 0.65, 0.4], [...COURT, 0.5, 1.15], [GOTH[0] + 0.1, GOTH[1] + 0.1, 1, 0.6], [...KNARR, 0.95, 0.42], [...ROSES, 0.9, 0.75], [...LILY, 0.8, 0.65], [...FLASH, 0.75, 0.42], [FISH[0], FISH[1] + 0.3, 1.05, 1.25], [...OST, 0.35, 0.5], [3.3, -5.1, 2.4, 2.55], [...GERMAN, 0.62, 0.4], [9.75, -4.6, 1, 0.8], [...THEATRE, 0.5, 0.42])
  // In front of everything that has a show, seen from the south.
  OPEN.push([-9.3, -12.3, 0.3, 0.3], [-12.6, -9.2, 0.3, 0.3], [-8.8, 0, 0.2, 0.2], [-0.35, 5.8, 0.2, 0.2], [-3.2, -11.2, 1.3, 1], [-1.85, -7.6, 0.75, 0.75], [-4.2, -2.33, 1.3, 0.57], [-4.45, 1, 1.4, 0.6], [-1.5, 6.83, 1.35, 0.92], [4.75, 6.75, 1.1, 0.55], [3.75, 1.2, 1.6, 0.7], [-3, -6.65, 1.3, 0.55], [1.75, -11.85, 1, 0.65], [11.1, 3.45, 1.4, 0.45], [-10.1, 11.2, 1.2, 0.6], [-0.35, -0.5, 0.7, 0.95], [0.9, -0.7, 0.9, 1], [-6.45, -1.02, 1.1, 0.68], [-6.75, 1.5, 1, 0.3], [-8.6, 1.95, 0.9, 0.95], [11.95, 1.2, 0.9, 0.2], [10.35, 5.8, 1, 0.7], [0.5, 4.4, 0.95, 0.6], [-1.4, 1.2, 1.6, 0.6], [3.3, -2.45, 2.3, 0.15], [-6.3, 14.3, 1.5, 0.8])
}
export const trams = () => ways.all.filter((w) => w.name[0] === 't')
export const height = known((x: number, z: number) => { const w = wet(x, z); return w < -0.1 ? -0.25 : lerp(-0.25, lerp(Math.min(G, hills(x, z)), bed(x, z, hills(x, z)), ramp(w, 0.1, 0.9)), ramp(w, -0.1, 0.1)) })

/** The garden with the palms, and the park that took the place of the walls on the other side of the moat. */
const GARDEN = trace([7073, 9748], [7073, 9779], [7055, 9775], [7044, 9751], [7036, 9733], [7040, 9731], [7052, 9728], [7057, 9733], [7065, 9751.5])
export const garden = (x: number, z: number) => within(x, z, GARDEN)
const PARK = trace([7036, 9733], [7027, 9714], [7020, 9697], [7011, 9663], [7001, 9633], [6998, 9605], [6998.5, 9560], [7003, 9537], [7019, 9551], [7009, 9563], [7002.5, 9595], [7003.5, 9608], [7010, 9652], [7022.6, 9665], [7021.4, 9694], [7032, 9702], [7037, 9709], [7039, 9730])
/** Heden, where everybody in town has once lost a football match. */
const HEDEN = trace([7023, 9752], [7040, 9790], [7026, 9815], [7006, 9780])
export const heden = (x: number, z: number) => within(x, z, HEDEN)
export const green = (x: number, z: number) => garden(x, z) || within(x, z, PARK) || heden(x, z) || ROCKS.some(([p, q, w]) => Math.abs(Math.hypot(x - p, z - q) - w - 0.55) < 0.4 && road(x, z).d > 0.1)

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
