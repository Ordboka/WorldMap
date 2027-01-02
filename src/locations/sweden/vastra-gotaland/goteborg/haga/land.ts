// The ground of Haga and Linné, seen from the river: the city's first suburb at the foot of the fortress, Linnégatan straight as a ruler, and the park at the far end.
import * as T from 'three'
import { known } from '@/engine/answers'
import { TAU, dice, lerp, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { readRelief, type ReliefData } from '@/engine/relief'
import { chart } from '@/locations/norway/buskerud/kongsberg/ways'
import { laid, plots, quick } from '../quick'
import data from '../relief.json'

/** The rim, and the level of the quay. The water is at 0. */
export const R = 18, G = 0.3
/** Real places on the island, with south away from the camera. Directions are true, distances shrink the further out one gets. */
const CENTER: [number, number] = [57.6958, 11.953], EAST = 111.32 * Math.cos((CENTER[0] * Math.PI) / 180), NEAR = 0.35, WIDE = 9.8
export const at = (lat: number, lon: number): P2 => { const x = (CENTER[1] - lon) * EAST, z = (lat - CENTER[0]) * 110.57, r = Math.hypot(x, z) || 1e-6, k = (WIDE * Math.log(1 + r / NEAR)) / r; return [x * k, z * k] }
/** The same in ten-thousandths of a degree, from 57 and 11: everything here begins with that. */
const a = (lat: number, lon: number) => at(57 + lat / 1e4, 11 + lon / 1e4), trace = (...p: [number, number][]) => p.map(([u, v]) => a(u, v))

/** The river, after OpenStreetMap: our quay from the east, and back along Lindholmen on the other side. */
export const BANK = trace([7100, 9680], [7080, 9625], [7065, 9583], [7052, 9563], [7042, 9549], [7031, 9532], [7026, 9512], [7022, 9496], [7018, 9468], [7013, 9440], [7010, 9400], [7006, 9363], [7004, 9310], [7001, 9260], [6995, 9180])
const FAR = trace([7020, 9170], [7030, 9300], [7031, 9341], [7044, 9378], [7061, 9396], [7049, 9429], [7060, 9457], [7073, 9500], [7076, 9540], [7098, 9600], [7130, 9650])
const RIVER = [...BANK, ...FAR]
export const moat = new T.CatmullRomCurve3(trace([7036, 9531], [7026, 9540], [7018, 9554], [7010, 9564], [7006, 9580], [7003.5, 9601], [7006, 9615], [7012, 9650], [7022, 9662], [7025, 9675], [7030, 9700], [7041, 9727], [7060, 9760]).map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal')
/** The pond of the seals, and the one of the penguins: [x, z, how wide]. */
export const SEALS: P2 = [7.2, -14.9]
export const PONDS: [number, number, number][] = [[SEALS[0], SEALS[1], 0.72], [10.7, -12.9, 0.42]]
const MOAT = moat.getSpacedPoints(160)
function shore(x: number, z: number) {
  let d = 1e9, sea = false
  for (let i = 0, j = RIVER.length - 1; i < RIVER.length; j = i++) { const [ax, az] = RIVER[j], [bx, bz] = RIVER[i], ux = bx - ax, uz = bz - az; if (az > z !== bz > z && x < ax + ((z - az) * ux) / uz) sea = !sea; if (Math.min(ax, bx) - x > d || x - Math.max(ax, bx) > d || Math.min(az, bz) - z > d || z - Math.max(az, bz) > d) continue; const q = Math.min(1, Math.max(0, ((x - ax) * ux + (z - az) * uz) / (ux * ux + uz * uz || 1))); d = Math.min(d, Math.hypot(x - ax - ux * q, z - az - uz * q)) }
  let e = sea ? -d : d; for (const p of MOAT) e = Math.min(e, Math.hypot(p.x - x, p.z - z) - 0.27); for (const [u, v, r] of PONDS) e = Math.min(e, Math.hypot(u - x, v - z) - r); return e
}
/** How far it is to the water: below zero in it. */
export const wet = known(shore)
const raw = readRelief(data as ReliefData, { perKm: 1, rise: 1, rim: 99, center: CENTER, away: 180, soft: 2 })
const metres = (x: number, z: number) => { const r = Math.hypot(x, z) || 1e-6, km = NEAR * (Math.exp(r / WIDE) - 1), u = (x / r) * km, v = (z / r) * km, o = km * 0.04 + 0.025; let m = raw.metres(u, v) * 2; for (const [p, q] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) m += raw.metres(u + p * o, v + q * o); return m / 6 }

/** Where things are. */
export const FORT: P2 = a(6960, 9553), SQUARE: P2 = [-0.55, 7.7], CHURCH: P2 = [12.35, 1.96], TOWER: P2 = [14.6, 5.15], CINEMA: P2 = [1.87, 9.66], LIBRARY: P2 = [-2.05, 7.4], BATH: P2 = [-3.25, 7.2], SUBURB: P2 = [-5.3, 4.35], YARD: P2 = [-5.5, 6.33], ALLEY: P2 = [-9.4, 7.35], CHUTE: P2 = [-2.2, 3.55], BROOK: P2 = [1.35, -0.6], HOUSE: P2 = [-1.12, 5.42]
export const MUSEUM: P2 = [3.0, -10], PLIKTA: P2 = [5.95, -9.6], STAGE: P2 = [9.3, -9.3], START: P2 = [4.6, -12.9], PENGUINS: P2 = [10.7, -12.9], ELK: P2 = [10.6, -14.9]
export const FORT_Y = G + 2.05, CHURCH_Y = G + 1.75, PARK_Y = G + 0.3, TOWER_Y = G + 0.03
/** Nobody builds or plants here: [x, z, half the width, half the depth, how high it is]. */
const PLOTS: [number, number, number, number, number][] = [
  [...SQUARE, 0.95, 0.75, G], [...CINEMA, 0.75, 0.52, G], [...LIBRARY, 0.48, 0.42, G], [...BATH, 0.6, 0.5, G], [...SUBURB, 1.25, 0.8, G], [...YARD, 0.9, 0.48, G], [...ALLEY, 2, 0.28, G], [...CHUTE, 0.85, 0.6, G + 0.1], [...BROOK, 0.62, 0.85, G + 0.1], [...HOUSE, 1.2, 0.76, G], [...TOWER, 0.6, 0.4, TOWER_Y],
  [...MUSEUM, 1.3, 0.95, PARK_Y], [...PLIKTA, 0.75, 0.6, PARK_Y], [...STAGE, 1.3, 1.15, PARK_Y], [...START, 2.1, 1.08, PARK_Y], [...SEALS, 1.1, 1.1, G], [...PENGUINS, 0.65, 0.65, G], [...ELK, 0.7, 0.6, PARK_Y],
]
const hills = (x: number, z: number) => {
  let y = G + Math.max(0, metres(x, z) - 10) * 0.018; for (const [p, q, w, d, h] of PLOTS) y = lerp(h, y, ramp(Math.hypot(Math.max(0, Math.abs(x - p) - w), Math.max(0, Math.abs(z - q) - d)), 0.08, 0.9))
  y = lerp(FORT_Y, y, ramp(Math.hypot(x - FORT[0], z - FORT[1]), 0.95, 2.75)); y = lerp(CHURCH_Y, y, ramp(Math.hypot(x - CHURCH[0], z - CHURCH[1]), 1.1, 2.5)); return lerp(Math.min(y, G), y, ramp(wet(x, z), 0.25, 1.5))
}
/** Streets after the map. The names with a t in front have trams in them. */
const T2 = 0.3, CAR = 0.2, WALK = 0.17
export const JUNCTION: P2 = [0.55, 9.05]
export const ways = quick(chart({
  tlinne: { half: T2, line: [JUNCTION, [0.95, 7.7], ...trace([6984, 9514], [6970, 9511], [6962, 9513], [6950, 9515], [6938, 9518], [6926, 9523], [6912, 9523], [6903, 9524], [6896, 9527])] },
  tdag: { half: T2, line: trace([6896, 9527], [6884, 9530], [6868, 9530], [6855, 9523], [6842, 9515], [6828, 9490], [6795, 9475], [6770, 9462]) },
  tlong: { half: T2, line: [JUNCTION, ...trace([7001, 9492], [6996, 9460], [6992, 9425], [6992, 9400], [6993, 9380], [6993, 9362], [6990, 9346], [6992, 9325], [6990, 9290], [6986, 9240], [6982, 9180])] },
  tbang: { half: T2, line: trace([6990, 9346], [6979, 9347], [6968, 9349], [6955, 9353], [6937, 9361], [6920, 9364], [6905, 9358], [6892, 9342], [6880, 9320], [6868, 9300], [6850, 9270]) },
  teast: { half: T2, line: [JUNCTION, [-0.6, 9.15], [-2, 8.35], ...trace([6998, 9575], [6996, 9600], [6997, 9622], [7000, 9650], [7004, 9675], [7009, 9699], [7014, 9725], [7024, 9770], [7032, 9800])] },
  tnorth: { half: T2, line: [JUNCTION, [-0.15, 10.3], ...trace([7018, 9543], [7028, 9553], [7038, 9566], [7050, 9585], [7064, 9612], [7085, 9660])] },
  thus: { half: T2, line: trace([6996, 9612], [6985, 9610], [6975, 9606], [6964, 9599], [6950, 9587], [6941, 9576], [6932, 9566], [6924, 9556], [6920, 9543], [6919, 9524]) },
  vasa: { half: CAR, line: trace([6978, 9608], [6977, 9630], [6980, 9655], [6987, 9690], [6995, 9730], [7000, 9770]) },
  nygata: { half: WALK, line: trace([6988, 9518], [6988, 9545], [6985, 9565], [6984, 9585], [6983, 9609]) },
  lands: { half: WALK, line: [[-0.25, 6.62], ...trace([6979, 9526], [6966, 9515])] },
  kap: { half: WALK, line: trace([6997.5, 9569], [6985, 9564], [6975, 9560]) },
  prins: { half: CAR, line: trace([6962, 9513], [6963, 9500], [6964, 9481], [6959, 9450], [6955, 9425]) },
  vega: { half: CAR, line: trace([6997, 9472], [6980, 9480], [6964, 9481], [6939, 9481], [6918, 9482], [6908, 9478]) },
  oscar: { half: CAR, line: trace([6992.5, 9405], [7001, 9408], [7006, 9425], [7010, 9456], [7018, 9497], [7021, 9523], [7018, 9543]) },
  asch: { half: CAR, line: trace([6987, 9690], [6965, 9709], [6938, 9732], [6920, 9739], [6905, 9733], [6899, 9704], [6886, 9681], [6863, 9651], [6847, 9636], [6840, 9625], [6837, 9597], [6845, 9561], [6856, 9543], [6868, 9530]) },
  medi: { half: CAR, line: trace([6845, 9561], [6859, 9589], [6870, 9614], [6863, 9651]) },
  majors: { half: CAR, line: trace([6941, 9576], [6941, 9550], [6940, 9518]) },
  carl: { half: CAR, line: trace([6912, 9523], [6914, 9490], [6918, 9450], [6922, 9410], [6920, 9364]) },
  park: { half: WALK, line: [...trace([6896, 9527]), [1.6, -11.45], [4.8, -11.4], [7.6, -11.2], [8.7, -12.2], [9.1, -13.5], [9, -15.6]] },
  lind: { half: CAR, line: trace([7042, 9200], [7050, 9300], [7056, 9370], [7072, 9430], [7090, 9500], [7098, 9560], [7125, 9620]) },
}, hills, (x, z, h) => wet(x, z) < 0.06 + h * 0.35))
export const fresh = laid(ways)
export const TRAMS = ways.all.filter((w) => w.name[0] === 't')
export const height = known((x: number, z: number) => lerp(-0.25, ways.bed(x, z, hills(x, z)), ramp(wet(x, z), -0.1, 0.12)))

export const KEEP: [number, number, number, number][] = [...PLOTS.map(([x, z, w, d]): [number, number, number, number] => [x, z, w, d]), [...FORT, 1.15, 1.15], [...CHURCH, 0.95, 0.75], [-9.3, 5.1, 0.95, 0.5], [7.15, 2.35, 0.95, 0.5], [3.35, -2.6, 0.75, 0.42]]
/** Nothing tall here, or it stands in front of a show: [x, z, half the width, half the depth]. */
const OPEN: typeof KEEP = [[1.35, 1, 0.6, 0.75], [-2.2, 4.6, 0.85, 0.42], [5.95, -8.6, 0.75, 0.35], [3, -7.95, 1.6, 1.1], [9.3, -7.2, 1.6, 1.15], [4.65, -14.45, 1, 0.35], [7.5, -12.7, 1.5, 1.35], [-2.5, 9.1, 1.4, 0.75], [-0.6, 9.9, 0.9, 0.5], [-2.6, 8, 1.5, 0.22], [-5.5, 7.35, 1.1, 0.75], [14.6, 5.6, 0.7, 0.2], [9.1, -11.4, 1, 0.3], [5.2, -11.65, 2.3, 0.5], [-12.5, 8.45, 1.75, 0.5], [-9.4, 8.9, 1.9, 0.7]]
export const open = (x: number, z: number, r: number) => OPEN.some(([p, q, w, d]) => Math.abs(x - p) < w + r && Math.abs(z - q) < d + r)
export const kept = plots(KEEP)
/** Slottsskogen, the hill of the fortress and the strip of park along the moat. */
const OUT = trace([6903, 9515], [6908, 9482], [6912, 9450], [6910, 9400], [6895, 9370], [6880, 9345], [6865, 9330], [6840, 9310], [6790, 9330], [6790, 9470], [6840, 9505], [6855, 9518], [6870, 9524], [6890, 9524])
export const park = (x: number, z: number) => { let c = false; for (let i = 0, j = OUT.length - 1; i < OUT.length; j = i++) { const [u, v] = OUT[i], [e, f] = OUT[j]; if (v > z !== f > z && x < ((e - u) * (z - v)) / (f - v) + u) c = !c } return c }
export const green = (x: number, z: number) => park(x, z) || Math.hypot(x - FORT[0], z - FORT[1]) < 2.35 || Math.hypot(x - CHURCH[0], z - CHURCH[1]) < 1.9 || (x < -1.6 && z > 8.45 && wet(x, z) < 1.1 && z < 11 && x > -9)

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
