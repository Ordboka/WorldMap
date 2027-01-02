// The ground of Kiruna: the real heights, two mountains that the mine has cut into steps, a lake under ice, and the streets.
import * as T from 'three'
import { chart, journey, type Way } from '@/locations/norway/buskerud/kongsberg/ways'
import { dice, lerp, ramp } from '@/engine/ease'
import { map } from '@/engine/geo'
import type { Kit, P2 } from '@/engine/kit'
import { LEDGES, WALL } from './mountain'
import relief from './relief.json'

/** Half-way between the old town and the new one. Everything within two kilometres at its real distance, the rest squeezed. */
export const R = 18.4, at = map({ center: [67.8535, 20.255], perKm: 5.6, near: 2, far: 0.45 })
const { cols, rows, cell, top } = relief, high = Uint8Array.from(atob(relief.high), (c) => c.charCodeAt(0)), WIDE = 111.32 * Math.cos((relief.lat0 * Math.PI) / 180), MID: P2 = [(20.255 - relief.lon0) * WIDE, (relief.lat0 - 67.8535) * 110.57]
/** Metres above the sea, at a spot on the island. */
function metres(x: number, z: number) {
  const r = Math.hypot(x, z) / 5.6, k = (r > 2 ? (2 + (r - 2) / 0.45) / r : 1) / 5.6, u = (x * k + MID[0]) / cell + (cols - 1) / 2, v = (z * k + MID[1]) / cell + (rows - 1) / 2
  const c = Math.min(cols - 2, Math.max(0, Math.floor(u))), w = Math.min(rows - 2, Math.max(0, Math.floor(v))), a = Math.min(1, Math.max(0, u - c)), b = Math.min(1, Math.max(0, v - w)), m = (i: number, j: number) => (high[(w + j) * cols + c + i] / 255) ** 2 * top
  return lerp(lerp(m(0, 0), m(1, 0), a), lerp(m(0, 1), m(1, 1), a), b)
}
/** In the mountain's own direction: along the cut, and out from it. */
export const own = (x: number, z: number): P2 => { const a = x - WALL.x, b = z - WALL.z, c = Math.cos(WALL.turn), s = Math.sin(WALL.turn); return [a * c - b * s, a * s + b * c] }
export const out = (u: number, v: number): P2 => { const c = Math.cos(WALL.turn), s = Math.sin(WALL.turn); return [WALL.x + u * c + v * s, WALL.z - u * s + v * c] }

/** Luossajärvi, and Ala Lombolo below the town. */
export const LAKE: P2[] = [[-14.6, -9.4], [-14.17, -8.9], [-14.35, -8.3], [-14.9, -7.57], [-15.02, -6.92], [-15.3, -6.1], [-14.94, -5.29], [-14.35, -5.55], [-13.72, -5.07], [-13.33, -5.05], [-13.12, -4.36], [-12.88, -4.41], [-11.6, -6.6], [-11.65, -7.89], [-11.95, -8.7], [-12.3, -9.2], [-12.9, -9.55], [-13.7, -9.6]]
export const TARN: P2[] = [[-3.16, 10.76], [-2.34, 9.72], [-0.69, 10.11], [-0.52, 11.37], [-1.07, 12.24], [-1.94, 12.3], [-2.92, 11.64]]
export const ICE = 0.42, POND = 0.5
/** The floor of the cut mountain. */
export const WALLAT = 0.6
/** How far outside a shore, less than nothing out on the ice. */
export const shore = (shape: P2[]) => (x: number, z: number) => { let d = 1e9, inside = false; for (let i = 0, j = shape.length - 1; i < shape.length; j = i++) { const [a, b] = shape[i], [c, e] = shape[j], k = Math.min(1, Math.max(0, ((x - a) * (c - a) + (z - b) * (e - b)) / ((c - a) ** 2 + (e - b) ** 2))); d = Math.min(d, Math.hypot(x - lerp(a, c, k), z - lerp(b, e, k))); if (b > z !== e > z && x < ((c - a) * (z - b)) / (e - b) + a) inside = !inside } return inside ? -d : d }
const lake = shore(LAKE), tarn = shore(TARN)
export const offIce = (x: number, z: number) => Math.min(lake(x, z), tarn(x, z))

export const OLD: P2 = [-5.8, -0.5], NEW: P2 = [7.5, 2.02], HALL: P2 = [10.5, 1.98], TOWER: P2 = [9.62, 2.12], STATION: P2 = [-10.35, -7.05], MANOR: P2 = [-9.05, -7.65], ROCKET: P2 = [13.2, -8.3], BIRDS: P2 = [0.7, -9.6], BEDROOM: P2 = out(5.45, 0.55), LUOSSA: P2 = [-6.5, -12.7], SQUARE: P2 = [9.7, 1.95]
const SITES: [spot: P2, r: number, y: number][] = [[OLD, 0.75, 1], [NEW, 0.95, 0.52], [SQUARE, 1.5, 0.5], [ROCKET, 1.7, 0.5], [BIRDS, 1.15, 0.72], [out(0, 1.3), 1.5, 0.62], [out(3, 1.3), 1.5, 0.62], [out(-3, 1.3), 1.5, 0.62], [BEDROOM, 0.8, 0.62], [[-9.4, -7.4], 1, 0.68]]
/** The height of these is written down, so that others can stand on it before the ground is there. */
export const level = (spot: P2) => SITES.find(([p]) => p === spot)![2]

/** Benches, as the mine leaves them: flat, and then a step. */
const bench = (y: number, step: number) => { const n = Math.floor(y / step); return step * (n + ramp(y / step - n, 0.55, 0.95)) }
/** The ground before anybody ploughed a street. */
function land(x: number, z: number) {
  const m = (metres(x, z) * 2 + metres(x + 0.4, z) + metres(x - 0.4, z) + metres(x, z + 0.4) + metres(x, z - 0.4)) / 6, d = Math.hypot(x, z), [u, v] = own(x, z)
  // The heaps and holes around the mine are the mine's own business.
  let y = Math.min(lerp(1.45, 0.75, Math.max(ramp(-x, 3, 6.5) * ramp(z, 0.5, 3.5), ramp(z, 4, 8))), 0.4 + Math.max(-0.1, (m - 482) * 0.0082))
  // Luossavaara: mined out long ago, and now for skiing.
  { const q = Math.hypot((x - LUOSSA[0]) / 1.15, z - LUOSSA[1]), h = 2.5 * (1 - ramp(q, 0.3, 4)); y = Math.max(y * (1 - 0.3 * ramp(h, 0, 1)), y * 0.75 + (x > LUOSSA[0] + 0.7 ? lerp(h, bench(h, 0.5), 0.8) : h)); y -= 0.55 * Math.exp(-(((x - LUOSSA[0] - 0.75) / 0.3) ** 2)) * ramp(h, 1.4, 2.4) }
  // Kiirunavaara, behind the cut.
  if (v < -0.6 && u > -6.5 && u < 6.5) { let h = 0; for (let i = 1; i < LEDGES.length; i++) { const [a, p] = LEDGES[i - 1], [b, q] = LEDGES[i]; if (u >= a && u <= b) h = lerp(p, q, (u - a) / (b - a)) } if (u < LEDGES[0][0]) h = LEDGES[0][1] * (1 - ramp(LEDGES[0][0] - u, 0, 1.5)); const e = LEDGES[LEDGES.length - 1]; if (u > e[0]) h = e[1] * (1 - ramp(u - e[0], 0, 1.2)); h -= 0.15; const back = h * (1 - ramp(-v, 1.5, 6.5)); y = Math.max(y, 0.62 + (v < -1.3 ? bench(back, 0.52) : h)) }
  for (const [p, r, h] of SITES) y = lerp(h, y, ramp(Math.hypot(x - p[0], z - p[1]), r, r + 0.9))
  y = lerp(ICE, y, ramp(lake(x, z), 0.1, 1)); y = lerp(POND, y, ramp(tarn(x, z), 0.1, 0.9))
  return d > R - 3 ? Math.min(y, lerp(0.75, 4, ramp(R - d, 0.3, 3))) : y
}
export const ways = chart({
  // The old main street along the mine and down to the new town. The church came this way, so it is a wide one.
  malm: { half: 0.24, line: [[-11.7, -11.2], [-10.75, -10.3], [-10.3, -8.8], [-10.22, -7.68], [-10.4, -6.51], [-10.5, -3.72], [-8.43, -0.59], [-7.38, 1.22], [-6.46, 3.36], [-4.48, 4.25], [-2.5, 3.69], [-0.2, 2.95], [5.07, 3.2], [10.01, 3.26], [12.65, 2.96]] },
  gruv: { half: 0.24, line: [[-7.25, 1.32], [-6.13, 0.49], [-4.81, 0.56], [-2.83, 1.22], [-0.2, 2.02], [0.46, 2.96]] },
  e10: { half: 0.17, line: [[-14.2, -11.6], [-13, -11.5], [-11.7, -11.2], [-10.7, -10.6], [-9.74, -9.95], [-8.5, -8.95], [-7.21, -8.97], [-4.81, -8.4], [-1.84, -6.6], [1.12, -6.2], [5.57, -3.39], [10.67, -1.09], [12.12, 1.11], [12.65, 2.96], [14.94, 3.59], [18.1, 3.05]] },
  hl: { half: 0.14, line: [[-10.4, -6.1], [-9.8, -5.31], [-8.76, -4.71], [-7.38, -3.56], [-5.96, -2.57], [-4.3, -0.98], [-3.33, 0.23], [-2.83, 1.22]] },
  brom: { half: 0.14, line: [[-7.16, -8.98], [-6.29, -7.02], [-7.38, -3.56]] },
  nord: { half: 0.14, line: [[-7.38, -3.56], [-7.75, -1.6], [-7.38, 1.22]] },
  jag: { half: 0.13, line: [[-3.33, 0.23], [-1.19, -1.02], [0.86, -0.36], [0.98, 0.95], [-0.2, 2.02]] },
  hauk: { half: 0.13, line: [[-4.3, -0.98], [-3.1, -2.7], [-3.9, -4.4], [-5.3, -5.3], [-6.4, -6.6]] },
  berg: { half: 0.13, line: [[-3.1, -2.7], [-1.3, -3.1], [0.4, -2.4], [0.86, -0.36]] },
  kurra: { half: 0.15, line: [[9.1, -16], [7.76, -13.3], [6.14, -9.52], [5.9, -6.03], [5.57, -3.39], [4.41, -1.25], [5.05, 0.95], [5.14, 3.2]] },
  lomb: { half: 0.15, line: [[5.07, 3.2], [7.05, 6.32], [6.39, 8.63], [5.4, 9.5], [2.6, 9.12], [0.63, 5.67], [0.07, 2.96]] },
  soder: { half: 0.15, line: [[12.65, 2.96], [11.09, 5.52], [10.39, 8.23], [8.8, 10.99], [4.93, 13.91], [0.35, 15.3], [-2.4, 18]] },
  // The new town, with a ruler.
  rak: { half: 0.15, line: [[5.05, 0.95], [6.7, 0.95], [8.3, 0.95], [10, 0.95], [11.99, 0.95]] },
  tvar: { half: 0.13, line: [[8.75, 3.26], [8.75, 2.2], [8.75, 0.95], [8.75, -0.35]] },
  ost: { half: 0.13, line: [[11.5, 3.1], [11.5, 2], [11.5, 0.95]] },
  norra: { half: 0.13, line: [[8.75, -0.35], [7.6, -0.35], [6.3, -0.35]] },
  // Between the lake and the road to the station, along the main street and out to the south-east, and the line for the ore, behind the lake and into the mountain.
  spur: { rail: true, line: [[-15.3, -10.15], [-14.2, -10.3], [-12.7, -10.2], [-11.7, -9.7], [-11.25, -8.95], [-10.98, -7.95], [-10.92, -7.1], [-10.98, -6.1], [-11.05, -4.6], [-10.9, -3.4], [-10.1, -1.9], [-9.0, -0.3], [-7.95, 1.6], [-7.02, 3.5], [-6.2, 4.32], [-5.2, 4.72], [-4.1, 4.62], [-3.1, 4.75], [-2.0, 5.6], [-0.9, 7.1], [-0.2, 8.7], [0.6, 10.2], [2.1, 11.3], [4.6, 11.6], [7.0, 11.1], [9.3, 10.1], [11.6, 9.6], [14.0, 9.7], [15.6, 9.75]] },
  iron: { rail: true, line: [[-15.3, -10.15], [-15.6, -9.2], [-15.95, -8], [-16.5, -6.2], [-16.9, -4.2], [-17, -2], [-16.6, 0.8], [-15.7, 3.1], [-14.6, 4.7], [-13.4, 5.9], [-12.4, 6.7]] },
}, land, () => false)
export const height = (x: number, z: number) => { const y = land(x, z), [, v] = own(x, z); return v < -0.8 && y > 1 ? y : ways.bed(x, z, y) }
/** The dots of a street, from one spot to another. */
export const leg = (name: string, a?: P2, b?: P2) => { const l = ways.way(name).dots, near = ([x, z]: P2) => l.reduce((n, d, i) => (Math.hypot(d.x - x, d.z - z) < Math.hypot(l[n].x - x, l[n].z - z) ? i : n), 0), i = a ? near(a) : 0, j = b ? near(b) : l.length - 1; return i <= j ? l.slice(i, j + 1) : l.slice(j, i + 1).reverse() }
/** The road that the church took: off its old plot, down the hill, and up on to the new one. Made when the streets have found their height. */
export const route = () => { const up = (p: P2) => ({ x: p[0], y: level(p) + 0.03, z: p[1] }), mid = (p: P2, x: number, z: number) => ({ ...up(p), x, z }); return journey([up(OLD), mid(OLD, OLD[0], OLD[1] + 0.35), ...leg('gruv', [-5.45, 0.5], [0.2, 2.5]), ...leg('malm', [0.95, 2.96], [NEW[0] - 0.4, 3.2]), mid(NEW, NEW[0], NEW[1] + 0.35), up(NEW)]) }

const GRID = 0.3, N = Math.ceil(R / GRID), corner = (i: number, j: number): P2 => { const x = i * GRID, z = j * GRID, d = Math.hypot(x, z), rim = R - 0.02; return d > rim ? [(x * rim) / d, (z * rim) / d] : [x, z] }
/** The snow in flat facets, and the height of the ground as it is drawn. */
export function terrain(kit: Kit, p: T.Object3D) {
  const known = new Map<number, number>(), high = (i: number, j: number) => { const k = (i + 500) * 1000 + j + 500; let y = known.get(k); if (y === undefined) known.set(k, (y = height(...corner(i, j)))); return y }
  // The sun only gets as far as the tops. Down in the hollow, where the new town is, it is bluest.
  const tint = (y: number, steep: number, k: number, x: number, z: number) => {
    const [u, v] = own(x, z), mine = v < -0.5 && Math.abs(u) < 6.3 && y > 0.95, pick = (...c: string[]) => c[Math.floor(k * c.length)]
    if (steep > 1.9) return pick('#6f7488', '#7c8194', '#666b80')
    if (mine && steep > 0.75) return pick('#8b8da0', '#7a7d92', '#9a98a8')
    if (y > 2.3) return pick('#ffdcc9', '#fbd0c0', '#ffe6d6'); if (y > 1.75) return pick('#f1d8dc', '#e8d3e0', '#f6dfdf')
    if (y > 1.15) return pick('#dcdcf0', '#d2d6ee', '#e4e2f2')
    return x > 4 ? pick('#b9c9ea', '#afc1e6', '#c3d1ee') : pick('#c8d5ef', '#bfcdeb', '#d2ddf3')
  }
  const pos: number[] = [], col: number[] = [], c = new T.Color(), spot = (i: number, j: number) => { const [x, z] = corner(i, j); return [x, high(i, j), z] }
  for (let i = -N; i < N; i++) for (let j = -N; j < N; j++) {
    const q = [spot(i, j), spot(i + 1, j), spot(i, j + 1), spot(i + 1, j + 1)]; if (Math.hypot((i + 0.5) * GRID, (j + 0.5) * GRID) > R + GRID) continue
    for (const tri of (i + j) % 2 ? [[0, 2, 1], [1, 2, 3]] : [[0, 2, 3], [0, 3, 1]]) {
      const [a, b, d] = tri.map((k) => q[k]), ys = [a[1], b[1], d[1]], x = (a[0] + b[0] + d[0]) / 3, z = (a[2] + b[2] + d[2]) / 3, area = Math.abs((b[0] - a[0]) * (d[2] - a[2]) - (d[0] - a[0]) * (b[2] - a[2])); if (area < 1e-5) continue
      c.set(tint((ys[0] + ys[1] + ys[2]) / 3, (Math.max(...ys) - Math.min(...ys)) / GRID, dice(i * 2 + tri[1], j), x, z)); for (const v of [a, b, d]) { pos.push(...v); col.push(c.r, c.g, c.b) }
    }
  }
  for (let i = 0; i < 120; i++) { const v = [i, i + 1].map((k) => { const a = (k / 120) * Math.PI * 2, x = Math.cos(a) * (R - 0.02), z = Math.sin(a) * (R - 0.02); return [x, height(x, z), z] }), [a, b] = v; c.set('#6b6170').multiplyScalar(0.92 + 0.16 * dice(i, 7)); for (const q of [a, b, [a[0], -0.1, a[2]], b, [b[0], -0.1, b[2]], [a[0], -0.1, a[2]]]) { pos.push(...q); col.push(c.r, c.g, c.b) } }
  const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); kit.mesh(p, g, '#ffffff')
  return (x: number, z: number) => { const i = Math.floor(x / GRID), j = Math.floor(z / GRID), u = x / GRID - i, v = z / GRID - j, a = high(i, j), b = high(i + 1, j), d = high(i, j + 1), e = high(i + 1, j + 1); return (i + j) % 2 ? (u + v < 1 ? a + (b - a) * u + (d - a) * v : e + (d - e) * (1 - u) + (b - e) * (1 - v)) : u > v ? a + (b - a) * u + (e - b) * v : a + (e - d) * u + (d - a) * v }
}

/** Ploughed streets: packed snow with a bank on each side, and rails swept clean. */
export function pave(kit: Kit, root: T.Object3D, ground: (x: number, z: number) => number) {
  const strip = (w: Way, c: string, a: number, b: number, ya: number, yb: number, deep = false) => {
    const pos: number[] = []; let old: number[][] | undefined
    for (const p of w.dots) { const side = (s: number, y: number) => { const x = p.x - p.dz * s, z = p.z + p.dx * s; return [x, deep ? Math.min(p.y - 0.01, ground(x, z) - 0.04) : p.y + y, z] }, now = [[p.x - p.dz * a, p.y + ya, p.z + p.dx * a], side(b, yb)]; if (old) for (const v of [old[0], now[0], old[1], old[1], now[0], now[1]]) pos.push(...v); old = now }
    const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return kit.mesh(root, g, c)
  }
  ways.all.forEach((w, nr) => {
    for (const p of w.dots) p.y = Math.max(p.y, ...[-1, -0.5, 0, 0.5, 1].map((s) => ground(p.x - p.dz * w.half * s, p.z + p.dx * w.half * s) + 0.012))
    // Trains do not climb over lumps: a rail is levelled out.
    if (w.rail) for (const f of [(l: number[]) => Math.max(...l), (l: number[]) => l.reduce((n, y) => n + y, 0) / l.length]) { const ys = w.dots.map((p) => p.y); w.dots.forEach((p, i) => (p.y = f(ys.slice(Math.max(0, i - 5), i + 6)))) }
    if (!w.rail) for (const p of w.dots) for (const o of ways.all.slice(0, nr)) if (!o.rail) for (const q of o.dots) if (Math.hypot(q.x - p.x, q.z - p.z) < 0.16) p.y = Math.min(p.y, q.y - 0.006)
    const h = w.half; strip(w, w.rail ? '#8b8794' : '#9fa9c4', h, -h, 0, 0).userData.way = { curve: w.curve, width: h * 2 }
    for (const s of [-1, 1]) { if (s > 0) strip(w, w.rail ? '#c3cfe8' : '#dbe4f5', h + 0.07, h, 0, 0, true); else strip(w, w.rail ? '#c3cfe8' : '#dbe4f5', -h, -h - 0.07, 0, 0, true) }
    if (w.rail) { for (const s of [-0.055, 0.055]) strip(w, '#59607a', s + 0.009, s - 0.009, 0.032, 0.032); w.dots.forEach((p, i) => { if (i % 2) kit.box(root, '#5a4c4e', 0.045, 0.016, 0.2, p.x, p.y, p.z).rotation.y = Math.atan2(-p.dz, p.dx) }) }
  })
}
