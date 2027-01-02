// The ground of Östersund: real heights and real shores, Storsjön under ice, and the streets.
import * as T from 'three'
import { chart, journey } from '@/locations/norway/buskerud/kongsberg/ways'
import { dice, lerp, ramp } from '@/engine/ease'
import { map } from '@/engine/geo'
import type { Kit, P2 } from '@/engine/kit'
import relief from './relief.json'
import shores from './shore.json'

/** The middle is a little east of the middle of Frösön. Within 1.6 kilometres distances are real, further out they are squeezed: the church is really five kilometres from the town. The shores in shore.json went through the same sums. */
const MID: P2 = [63.18, 14.617], KM = 5.6, NEAR = 1.6, FAR = 0.33, SHIFT: P2 = [2.6, 0.6]
export const R = 17.6, at = map({ center: MID, perKm: KM, near: NEAR, far: FAR, shift: SHIFT })
const { cols, rows, cell, top } = relief, high = Uint8Array.from(atob(relief.high), (c) => c.charCodeAt(0)), WIDE = 111.32 * Math.cos((relief.lat0 * Math.PI) / 180), OFF: P2 = [(MID[1] - relief.lon0) * WIDE, (relief.lat0 - MID[0]) * 110.57]
/** Metres above the sea, at a spot on the island. */
function metres(x: number, z: number) {
  x -= SHIFT[0]; z -= SHIFT[1]; const r = Math.hypot(x, z) / KM, k = (r > NEAR ? (NEAR + (r - NEAR) / FAR) / r : 1) / KM, u = (x * k + OFF[0]) / cell + (cols - 1) / 2, v = (z * k + OFF[1]) / cell + (rows - 1) / 2
  const c = Math.min(cols - 2, Math.max(0, Math.floor(u))), w = Math.min(rows - 2, Math.max(0, Math.floor(v))), a = Math.min(1, Math.max(0, u - c)), b = Math.min(1, Math.max(0, v - w)), m = (i: number, j: number) => (high[(w + j) * cols + c + i] / 255) ** 2 * top
  return lerp(lerp(m(0, 0), m(1, 0), a), lerp(m(0, 1), m(1, 1), a), b)
}
const lands = [shores.froson, shores.town, shores.south] as P2[][]
/** How far from the shore: more than nothing on land, less out on the ice. */
export function inland(x: number, z: number) {
  let d = 1e9, dry = false
  for (const s of lands) for (let i = 0, j = s.length - 1; i < s.length; j = i++) { const [a, b] = s[i], [c, e] = s[j], k = Math.min(1, Math.max(0, ((x - a) * (c - a) + (z - b) * (e - b)) / ((c - a) ** 2 + (e - b) ** 2 || 1))); d = Math.min(d, Math.hypot(x - lerp(a, c, k), z - lerp(b, e, k))); if (b > z !== e > z && x < ((c - a) * (z - b)) / (e - b) + a) dry = !dry }
  return dry ? d : -d
}
export const ICE = 0.3
export const CHURCH: P2 = [-12.9, 0.55], TOWER: P2 = [-11.35, 0.5], HOUSE: P2 = [-11.75, 4.05], LAWN: P2 = [-10.9, 4.75], MUSEUM: P2 = [7.75, -4.75], YARD: P2 = [7.8, -3.75], STADIUM: P2 = [13.05, -4.2], SQUARE: P2 = [7.95, 1.1], HALL: P2 = [9.95, 2.2], LAKE: P2 = [4.1, 4.4], STATION: P2 = [8.25, 6.75], VIEW: P2 = [-2.9, -1.4], BIGCHURCH: P2 = [10.4, 5.95]
const SITES: [spot: P2, r: number, y: number][] = [[CHURCH, 1.35, 1.12], [TOWER, 1.05, 1.12], [HOUSE, 0.65, 0.72], [LAWN, 0.65, 0.66], [MUSEUM, 0.75, 0.55], [YARD, 0.8, 0.5], [STADIUM, 1.5, 1.05], [SQUARE, 1.05, 0.56], [HALL, 0.55, 0.72], [VIEW, 0.45, 2.3], [BIGCHURCH, 0.5, 0.75]]
/** The height of these is written down, so that others can stand on it before the ground is there. */
export const level = (spot: P2) => SITES.find(([p]) => p === spot)![2]

/** The ground before anybody ploughed a street. */
function land(x: number, z: number) {
  const e = 0.35, m = (metres(x, z) * 2 + metres(x + e, z) + metres(x - e, z) + metres(x, z + e) + metres(x, z - e)) / 6, d = inland(x, z)
  if (d < -0.25) return ICE - 0.2
  let y = Math.max(ICE + 0.07, 0.36 + (m - 292) * 0.0118)
  for (const [p, r, h] of SITES) y = lerp(h, y, ramp(Math.hypot(x - p[0], z - p[1]), r, r + 1))
  return lerp(ICE - 0.12, y, ramp(d, -0.12, 0.55))
}
const HIGHWAY = 0.17, STREET = 0.14, LANE = 0.115
export const ways = chart({
  e14: { half: HIGHWAY, line: [[-6.3, -17.6], [-5, -16.7], [-1, -15], [3, -13.6], [6.5, -12.3], [10.2, -10.7], [12.8, -7.9], [14.7, -4.6], [15.25, -0.9], [15.6, 1.6], [16.4, 4], [17.6, 5]] },
  radhus: { half: STREET, line: [[8.35, -11.5], [8.7, -9.9], [9.15, -7.5], [9.5, -5.2], [9.05, -3.2], [9.1, 0], [9.3, 2.6], [9.6, 5.1], [9.95, 7], [11, 8.05], [12, 8.7], [13.5, 9.6], [15.2, 10.2], [17.4, 11]] },
  // Out of the town on the bridge, along the south side of Frösön, and past the church.
  bron: { half: STREET, line: [[9.1, 0.2], [8.2, 0.15], [7.1, -0.05], [5.75, -0.6], [4.4, -1.1], [3.6, -0.6], [2.2, 1], [1.65, 2.2], [1.05, 3.5], [0.2, 4.85], [-1.4, 5.9], [-4.4, 6.2], [-7.1, 4.8], [-9.3, 3.55], [-10.6, 2.85], [-10.75, 1.7], [-10.55, 0], [-10.7, -1.9], [-11.6, -4], [-14.1, -5.9], [-15.8, -6.6], [-17.6, -7.2]], lifts: [{ at: [6.45, -0.3], up: 0.66, open: 0.6, slope: 1.35, over: true }, /* one even slope from shore to shore */ { at: [5.56, -0.68], up: 0.14, open: 0.48, slope: 0.94 }, { at: [4.93, -0.98], up: 0.4, open: 0, slope: 1.35 }, { at: [8.4, 0.17], up: 0.17, open: 0, slope: 0.9 }] },
  strand: { half: LANE, line: [[7.1, -0.05], [6.98, 1.7], [7.05, 3.9], [7.7, 5.5], [8.6, 5.65], [9.6, 5.4]] },
  valla: { half: STREET, line: [[0.2, 4.85], [0.32, 6], [0.25, 7.6], [0.1, 9.2], [-0.95, 10.5], [-2.2, 12]], lifts: [{ at: [-0.75, 10.25], up: 0.64, open: 1.45, slope: 1.4 }] },
  south: { half: STREET, line: [[-15, 9.6], [-13.4, 8.45], [-9.3, 10.25], [-5, 11.1], [-2.2, 12], [2, 13.95], [5, 15.45], [8.6, 16.15]] },
  kyrk: { half: LANE, line: [[-10.6, 2.85], [-11.7, 2.5], [-13, 2.2], [-14.3, 1.1], [-14.75, -0.9], [-15.5, -3], [-16.1, -4.7], [-15.8, -6.6]] },
  berger: { half: LANE, line: [[-12.6, 2.35], [-12.95, 3.4], [-12.6, 4.7], [-11.5, 5.75], [-9.8, 5.85], [-8, 5.35], [-7.1, 4.8]] },
  by: { half: LANE, line: [[4.1, -1.05], [3.2, -2], [1.6, -4.2], [0.6, -7], [-0.6, -8.1], [-2.6, -7.5], [-6.1, -5.2], [-5.6, -3], [-4.9, -1.5], [-5.1, 0.1], [-3.9, 1.3], [-2.2, 2.6], [-0.3, 1.2], [1.3, 1.6], [1.88, 1.7]] },
  myr: { half: LANE, line: [[-5.1, 0.1], [-6.3, 0.8], [-5.2, 2.9], [-3.4, 4.5], [-1.4, 5.9]] },
  gen: { half: LANE, line: [[9.5, -5.2], [10.5, -4.2], [11.1, -3.7], [11.5, -2.2], [11.9, -0.6], [12.1, 2.9], [12.75, 5.6], [12.5, 7.6], [12, 8.7]] },
  lits: { half: LANE, line: [[11.05, -3.8], [11.3, -5.6], [11.8, -6.8], [12.8, -7.9]] },
  stuguv: { half: STREET, line: [[9.6, 5.1], [11.1, 4.3], [12.1, 2.9], [13.7, 1.7], [15.45, 0.7]] },
  fager: { half: LANE, line: [[12.75, 5.6], [15, 4.6], [14.5, 6.8], [13.5, 9.6]] },
  // Closed to cars: Storgatan, past the main square.
  stor: { half: 0.1, line: [[8.46, 0.17], [8.46, 1.1], [8.46, 2.6], [8.52, 4.2], [8.6, 5.65]] },
  tvar: { half: 0.1, line: [[6.98, 2.35], [8.38, 2.3], [9.25, 2.2]] },
  // Trondheim is one way, Sundsvall the other.
  rail: { rail: true, line: [[-3.6, -17.3], [0, -14.4], [3.6, -12.75], [6.6, -10.9], [8.1, -8.6], [7.05, -6.7], [6.72, -4.6], [6.6, -2], [6.52, 0], [6.5, 2], [6.62, 4.1], [7.2, 5.8], [8.3, 7.35], [9.8, 8.75], [11.6, 10], [13.6, 11.1], [15.4, 11.9], [17, 12.6]] },
}, land, (x, z) => inland(x, z) < 0.02)
export const height = (x: number, z: number) => (inland(x, z) < -0.15 ? land(x, z) : ways.bed(x, z, land(x, z)))
/** The dots of a street, from one spot to another. */
export const leg = (name: string, a?: P2, b?: P2) => { const l = ways.way(name).dots, near = ([x, z]: P2) => l.reduce((n, d, i) => (Math.hypot(d.x - x, d.z - z) < Math.hypot(l[n].x - x, l[n].z - z) ? i : n), 0), i = a ? near(a) : 0, j = b ? near(b) : l.length - 1; return i <= j ? l.slice(i, j + 1) : l.slice(j, i + 1).reverse() }
/** Medvinden: from the harbour, down the sound, under the bridge and along Frösön to the west. */
const track: P2[] = [[5.85, 2.2], [5.2, 3], [4.7, 4.3], [4.2, 6], [3.1, 7.9], [1.7, 9.5], [0.2, 10.25], [-1.6, 10.2], [-4, 9.55], [-6.6, 8.6], [-9.4, 8.15], [-12.4, 7.45], [-14.6, 5.6], [-16.3, 3.2], [-17.6, 1.2]]
export const medvind = new T.CatmullRomCurve3(track.map(([x, z]) => new T.Vector3(x, ICE + 0.03, z)), false, 'centripetal')
export const skate = journey(medvind.getSpacedPoints(300))

const GRID = 0.28, N = Math.ceil(R / GRID), corner = (i: number, j: number): P2 => { const x = i * GRID, z = j * GRID, d = Math.hypot(x, z), rim = R - 0.02; return d > rim ? [(x * rim) / d, (z * rim) / d] : [x, z] }
/** The snow in flat facets, and the height of the ground as it is drawn. */
export function terrain(kit: Kit, p: T.Object3D) {
  const known = new Map<number, number>(), h = (i: number, j: number) => { const k = (i + 500) * 1000 + j + 500; let y = known.get(k); if (y === undefined) known.set(k, (y = height(...corner(i, j)))); return y }
  // March: the sun has been at the south sides, and there the first grass of the year looks out.
  const tint = (y: number, steep: number, lean: number, k: number) => {
    const pick = (...c: string[]) => c[Math.floor(k * c.length)]
    if (y < ICE + 0.09) return pick('#d9d3bf', '#e6e6de', '#cfc6ab')
    if (lean > 0.3 && k > 0.8) return pick('#d9cda8', '#e2dac2', '#cfc3a0')
    if (steep > 0.55) return pick('#dfe9f2', '#d3e1ee', '#e8eff5')
    return pick('#fbfaf5', '#f3f6f6', '#fffdf8', '#edf2f5')
  }
  const pos: number[] = [], col: number[] = [], c = new T.Color(), spot = (i: number, j: number) => { const [x, z] = corner(i, j); return [x, h(i, j), z] }
  for (let i = -N; i < N; i++) for (let j = -N; j < N; j++) {
    const q = [spot(i, j), spot(i + 1, j), spot(i, j + 1), spot(i + 1, j + 1)]; if (Math.hypot((i + 0.5) * GRID, (j + 0.5) * GRID) > R + GRID || Math.max(...q.map((v) => v[1])) < ICE - 0.03) continue
    for (const tri of (i + j) % 2 ? [[0, 2, 1], [1, 2, 3]] : [[0, 2, 3], [0, 3, 1]]) {
      const [a, b, d] = tri.map((k) => q[k]), ys = [a[1], b[1], d[1]], area = Math.abs((b[0] - a[0]) * (d[2] - a[2]) - (d[0] - a[0]) * (b[2] - a[2])); if (area < 1e-5) continue
      c.set(tint((ys[0] + ys[1] + ys[2]) / 3, (Math.max(...ys) - Math.min(...ys)) / GRID, (q[0][1] + q[1][1] - q[2][1] - q[3][1]) / 2 / GRID, dice(i * 2 + tri[1], j))); for (const v of [a, b, d]) { pos.push(...v); col.push(c.r, c.g, c.b) }
    }
  }
  for (let i = 0; i < 140; i++) { const [a, b] = [i, i + 1].map((k) => { const w = (k / 140) * Math.PI * 2, x = Math.cos(w) * (R - 0.02), z = Math.sin(w) * (R - 0.02); return [x, Math.max(ICE, height(x, z)), z] }); c.set('#8a7f78').multiplyScalar(0.92 + 0.16 * dice(i, 7)); for (const q of [a, b, [a[0], -0.1, a[2]], b, [b[0], -0.1, b[2]], [a[0], -0.1, a[2]]]) { pos.push(...q); col.push(c.r, c.g, c.b) } }
  const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); kit.mesh(p, g, '#ffffff')
  return (x: number, z: number) => { const i = Math.floor(x / GRID), j = Math.floor(z / GRID), u = x / GRID - i, v = z / GRID - j, a = h(i, j), b = h(i + 1, j), d = h(i, j + 1), e = h(i + 1, j + 1); return Math.max(ICE + 0.012, (i + j) % 2 ? (u + v < 1 ? a + (b - a) * u + (d - a) * v : e + (d - e) * (1 - u) + (b - e) * (1 - v)) : u > v ? a + (b - a) * u + (e - b) * v : a + (e - d) * u + (d - a) * v) }
}
/** The lake: blue ice, snow that the wind has left in long drifts, and the track, swept clean. */
export function ice(kit: Kit, root: T.Object3D) {
  const lane = kit.live(root) // not ground, for whoever reads the rim
  const blue = new T.MeshStandardMaterial({ color: '#a4cbe2', roughness: 0.28 }); blue.userData.water = true // the grey land around leaves a lake open where it finds water
  kit.disk(root, blue, R - 0.03, 0.02, 0, ICE - 0.02, 0, R - 0.03, 96)
  const swept = medvind.getSpacedPoints(140)
  for (let i = 0; i < 420; i++) {
    const x = (dice(i, 61) * 2 - 1) * R, z = (dice(i, 62) * 2 - 1) * R, l = 0.45 + dice(i, 63), w = 0.12 + 0.22 * dice(i, 64); if (Math.hypot(x, z) > R - l || inland(x, z) > -0.12 || swept.some((q) => Math.hypot(q.x - x, q.z - z) < l * 0.55 + 0.25)) continue
    const m = kit.disk(root, i % 3 ? '#eef5f9' : '#dcebf4', 1, i % 3 ? 0.012 : 0.009, x, ICE, z, 1, 12); m.scale.set(l, 1, w); m.rotation.y = -0.5 + 0.35 * dice(i, 66)
  }
  const lay = (c: string, wide: number, y: number) => { const pos: number[] = [], n = 300; let old: number[][] | undefined; for (let i = 0; i <= n; i++) { const p = medvind.getPointAt(i / n), d = medvind.getTangentAt(i / n), k = Math.hypot(d.x, d.z), now = [-1, 1].map((s) => [p.x - (d.z / k) * wide * s, y, p.z + (d.x / k) * wide * s]); if (old) for (const v of [old[1], now[1], old[0], old[0], now[1], now[0]]) pos.push(...v); old = now } const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return kit.mesh(lane, g, c) }
  lay('#fbfdfe', 0.42, ICE + 0.018); lay('#6ea6c8', 0.26, ICE + 0.026); lay('#7fb4d2', 0.1, ICE + 0.029)
}
