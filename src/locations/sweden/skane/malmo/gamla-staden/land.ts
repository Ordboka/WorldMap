// The ground of the old town: two rings of canals, the harbour, the parks, and every house inside. All of it comes from OpenStreetMap, in plan.json.
import * as T from 'three'
import { dice } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import plan from './plan.json'

/** The rim, the level of the streets (the water is at 0), and the height of a floor: more than true, or nobody would see the houses. */
export const R = 18.5, G = 0.3, FLOOR = 0.1
/** Twenty units to the kilometre around 55.6050 N, 12.9982 E, with north away from the camera. */
export const at = (lat: number, lon: number): P2 => [(lon - 12.9982) * 1257.6, (55.605 - lat) * 2211.4]
export const pts = (a: number[]): P2[] => Array.from({ length: a.length / 2 }, (_, i) => [a[i * 2] / 100, a[i * 2 + 1] / 100])
const LAND = plan.land.map((l) => l.map(pts)), 
  /** The old churchyard by the big square is a park too, only that the map calls it something else. */
  GREEN: P2[][] = [...plan.green.map(pts), [[-3.55, 6.2], [1.02, 5.15], [1.3, 6.5], [1.25, 8.05], [-0.85, 8.6], [-1.9, 7.55], [-3.3, 7.1]]]
const inside = (p: P2[], x: number, z: number) => { let on = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [a, b] = p[i], [c, d] = p[j]; if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) on = !on } return on }
export const dry = (x: number, z: number) => LAND.some(([rim, ...holes]) => inside(rim, x, z) && !holes.some((h) => inside(h, x, z)))
export const park = (x: number, z: number) => GREEN.some((g) => inside(g, x, z))

/** Where a find needs the room: [x, z, r]. No trees here, and nobody puts anything down. */
export const KEEP: [number, number, number][] = [[2.4, -2.5, 1.6], [6.3, -3.3, 0.9], [-13.9, 0.5, 1.9], [-13.3, 3.1, 1.05], [-15.28, 4.23, 0.85], [-15.2, 6.2, 1.3], [-13.96, 8.7, 1.1], [-14, 10.6, 1.5], [0.3, 5.7, 1.1], [-11.3, 4.7, 1.5], [7.3, 4.4, 1.2], [-5.3, 10.2, 1.5], [-11.55, 2.45, 0.95], [-10.2, 1, 1.05], [2.6, 5, 1.3], [9.35, 0.65, 0.7], [7.3, 3.45, 0.7], [9.1, -8.1, 1], [2.6, -7.6, 1.2], [0.75, -0.2, 0.6], [-7.5, 5.1, 0.7], [5.6, -4.3, 0.9], [7.2, -4.4, 0.9], [4.2, -3.2, 0.6], [3.35, -4.1, 0.6], [0.95, -3.7, 0.6], [2.4, -5.5, 0.55], [-9.9, 2.5, 0.55], [1.9, -8.5, 0.8], [14.1, 0.4, 0.55]]

// ---------- houses, all in one piece ----------
type Ring = P2[]
/** Collects flat faces with a colour each, and hands them over as one mesh. */
export function pile(kit: Kit) {
  const pos: number[] = [], col: number[] = [], on: number[] = [], off: number[] = [], c = new T.Color()
  const face = (list: number[], v: number[][]) => { for (const k of v.length === 4 ? [0, 1, 2, 0, 2, 3] : [0, 1, 2]) list.push(...v[k]) }
  const side = (color: string, ...v: number[][]) => { face(pos, v); c.set(color); for (let i = 0; i < (v.length === 4 ? 6 : 3); i++) col.push(c.r, c.g, c.b) }
  const lid = (color: string, rings: Ring[], y: number) => { const [o, ...h] = rings.map((r) => r.map(([x, z]) => new T.Vector2(x, z))), all = [o, ...h].flat(); for (const [a, b, d] of T.ShapeUtils.triangulateShape(o, h)) { const [p, q, r] = [all[a], all[b], all[d]], up = (q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x) < 0, v = (w: T.Vector2) => [w.x, y, w.y]; side(color, v(p), v(up ? q : r), v(up ? r : q)) } }
  const walls = (color: string, ring: Ring, y: number, h: number) => ring.forEach(([x0, z0], i) => { const [x1, z1] = ring[(i + 1) % ring.length]; side(color, [x0, y, z0], [x0, y + h, z0], [x1, y + h, z1], [x1, y, z1]) })
  /** Windows along one wall, if it is long enough. */
  const panes = ([x0, z0]: P2, [x1, z1]: P2, y: number, floors: number, { high = 0.5, step = 0.1, wide = 0.45 } = {}) => {
    const len = Math.hypot(x1 - x0, z1 - z0), n = Math.floor((len - 0.02) / step); if (n < 1) return
    const ux = (x1 - x0) / len, uz = (z1 - z0) / len, ox = uz * 0.007, oz = -ux * 0.007, w = step * wide
    for (let f = 0; f < floors; f++) for (let k = 0; k < n; k++) { const m = (len * (k + 0.5)) / n, a = m - w / 2, b = m + w / 2, lo = y + (f + 0.25) * FLOOR, hi = lo + FLOOR * high, v = (s: number, q: number) => [x0 + ux * s + ox, q, z0 + uz * s + oz]; face(dice(x0 * 9 + k * 1.7, z0 * 7 + f * 3.1) > 0.6 ? on : off, [v(a, lo), v(a, hi), v(b, hi), v(b, lo)]) }
  }
  const box = (color: string, x: number, y: number, z: number, w: number, h: number, d: number, a = 0) => { const s = Math.sin(a), q = Math.cos(a), ring: Ring = [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]].map(([u, v]) => [x + u * q + v * s, z - u * s + v * q]); walls(color, ring, y, h); lid(color, [ring], y + h) }
  const done = (p: T.Object3D) => {
    kit.mesh(p, kit.colored(pos, col), '#ffffff')
    for (const [list, c] of [[on, kit.window], [off, kit.windowOff]] as const) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(list, 3)); g.computeVertexNormals(); kit.mesh(p, g, c) }
  }
  return { side, walls, lid, panes, box, done }
}

const LOOK = [
  { wall: ['#a9523c', '#e9cf96', '#f1e6cc', '#b8634a', '#dca06a', '#9c4936', '#e6b9a0', '#d9c48d', '#f3ede0', '#b9c3a2', '#c67b55', '#c9d3d3'], top: ['#b5573e', '#a94f3a', '#bf6547', '#9d4a38', '#b5573e', '#5c6068'] }, // the old town: brick, and plaster in the colours of a bakery
  { wall: ['#c8d1d4', '#e9e6dd', '#9fb2bd', '#8f5a48', '#d7cfc0', '#4f5a63'], top: ['#9a9da0', '#8b9197', '#a8a69f', '#8fa56c'] }, // new, around the station and the harbour
  { wall: ['#a85c45', '#d9bf8d', '#b9694c', '#e8dcc0', '#96503e', '#caa077'], top: ['#a5553f', '#6b6f75', '#8f8a84', '#b5573e'] }, // brick from around 1900, outside the canals
  { wall: ['#a4573f'], top: ['#6fa593'] },
]
/** The wall and the roof of a house with two gables. `step` gives them stairs, the way the Danes built here. */
export function gable(s: ReturnType<typeof pile>, r: Ring, y: number, rise: number, wall: string, top: string, step: boolean) {
  const mid = (a: P2, b: P2): P2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], [a, b, c, d] = r, e = mid(b, c), f = mid(d, a), v = ([x, z]: P2, h: number) => [x, h, z]
  s.side(top, v(a, y), v(f, y + rise), v(e, y + rise), v(b, y)); s.side(top, v(c, y), v(e, y + rise), v(f, y + rise), v(d, y))
  for (const [p, q, m] of [[b, c, e], [d, a, f]] as const) {
    s.side(wall, v(p, y), v(m, y + rise), v(q, y)); if (!step) continue
    const w = Math.hypot(q[0] - p[0], q[1] - p[1]), turn = Math.atan2(p[1] - q[1], q[0] - p[0]), n = 4; for (let i = 0; i < n; i++) s.box(wall, m[0], y + (rise * i) / n, m[1], w * (1 - i / n), rise / n + 0.035, 0.03, turn)
  }
}
function houses(kit: Kit, p: T.Object3D) {
  const s = pile(kit)
  plan.houses.forEach((b, i) => {
    const [kind, floors, mode, step, mask, rim, ...inner] = b as [number, number, number, number, string, number[], ...number[][]], rings = [rim, ...inner].map(pts), ring = rings[0], { wall, top } = LOOK[kind], c = wall[Math.floor(dice(i, kind) * wall.length)], t = top[Math.floor(dice(i, 3) * top.length)], h = floors * FLOOR + 0.02, y = G + h
    let n = 0; for (const r of rings) { s.walls(c, r, G - 0.02, h + 0.02); r.forEach((v, k) => { if (mask[n++] === '1') s.panes(v, r[(k + 1) % r.length], G, floors, kind === 1 ? { high: 0.42, wide: 0.62 } : { high: 0.52 }) }) }
    if (mode < 0) { const w = Math.hypot(ring[2][0] - ring[1][0], ring[2][1] - ring[1][1]); gable(s, ring, y, w * 0.48, c, t, !!step) }
    else if (mode > 0) { const d = mode / 100, up = rings.map((r) => inset(r, d)); rings.forEach((r, q) => r.forEach((v, k) => { const k1 = (k + 1) % r.length, o = up[q]; s.side(t, [v[0], y, v[1]], [o[k][0], y + d * 1.05, o[k][1]], [o[k1][0], y + d * 1.05, o[k1][1]], [r[k1][0], y, r[k1][1]]) })); s.lid(kind === 1 ? t : t === '#5c6068' ? '#6f737a' : '#8f5647', up, y + d * 1.05) }
    else s.lid(kind === 1 ? t : ['#8d5a4b', '#77787a', '#96604f'][i % 3], rings, y - 0.008)
    // Chimneys on the old ones, and the machine that runs the lift on the new.
    const x = ring.reduce((q, v) => q + v[0], 0) / ring.length, z = ring.reduce((q, v) => q + v[1], 0) / ring.length; for (let k = 0; k < (kind === 1 ? 3 : 2); k++) { const [a, e] = ring[Math.floor(dice(i, k + 20) * ring.length)], u = a + (x - a) * 0.45, v = e + (z - e) * 0.45; if (rings.every((r, q) => inside(r, u, v) === !q) && inside(ring, u + 0.05, v) && inside(ring, u - 0.05, v)) { if (kind === 1) s.box('#8c9298', u, y - 0.01, v, 0.11, 0.05, 0.08, dice(i) * 3); else s.box('#9c5340', u, y - 0.01, v, 0.035, 0.12 + Math.max(0, mode) / 100, 0.035) } }
  })
  s.done(p)
}
/** The same outline, `d` further in. */
const inset = (r: Ring, d: number): Ring => r.map((b, i) => { const a = r[(i + r.length - 1) % r.length], c = r[(i + 1) % r.length], lu = Math.hypot(b[0] - a[0], b[1] - a[1]), lv = Math.hypot(c[0] - b[0], c[1] - b[1]), n1 = [-(b[1] - a[1]) / lu, (b[0] - a[0]) / lu], n2 = [-(c[1] - b[1]) / lv, (c[0] - b[0]) / lv], k = 1 + n1[0] * n2[0] + n1[1] * n2[1]; return [b[0] + ((n1[0] + n2[0]) * d) / k, b[1] + ((n1[1] + n2[1]) * d) / k] })

/** Corners stay corners: a smooth curve would swing out through somebody's kitchen. */
export const firm = (q: P2[], gap = 0.5) => q.flatMap((v, k): P2[] => { const d = q[k + 1]; if (!d) return [v]; const n = Math.ceil(Math.hypot(d[0] - v[0], d[1] - v[1]) / gap); return Array.from({ length: n }, (_, j) => [v[0] + ((d[0] - v[0]) * j) / n, v[1] + ((d[1] - v[1]) * j) / n]) })
export function lay(kit: Kit, p: T.Object3D) {
  for (const rings of LAND) {
    const [o, ...h] = rings.map((r) => r.map(([x, z]) => new T.Vector2(x, -z))), s = new T.Shape(o); s.holes.push(...h.map((q) => new T.Path(q)))
    const up = (y: number, d: number, c: string) => kit.mesh(p, new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }).rotateX(-Math.PI / 2), c, 0, y, 0)
    up(-0.12, G + 0.1, '#a39a8d'); up(G - 0.021, 0.021, '#cfc6b4')
  }
  for (const g of GREEN) kit.area(p, '#8cb566', g, { y: G, h: 0.01, soft: false })
  plan.roads.forEach((b, i) => { const [w, walk, a] = b as [number, number, number[]], u = w / 100; kit.path(p, walk ? '#c3a68f' : w > 19 ? '#85878a' : '#98928c', firm(pts(a)), u, { y: G + 0.014 + (i % 40) * 0.0001 + (w > 19 ? 0.009 : walk ? 0 : 0.0045) }) })
  for (const [x0, z0, x1, z1, w] of plan.bridges.map((b) => b.map((v) => v / 100))) { const g = kit.group(p, (x0 + x1) / 2, 0, (z0 + z1) / 2), L = Math.hypot(x1 - x0, z1 - z0); g.rotation.y = Math.atan2(z0 - z1, x1 - x0); kit.box(g, '#a59d90', L + 0.16, 0.06, w + 0.1, 0, G - 0.05, 0); for (const s of [-1, 1]) kit.box(g, '#8d8478', L + 0.16, 0.07, 0.022, 0, G, s * (w / 2 + 0.05)); for (const s of L > 0.9 ? [-0.25, 0.25] : [0]) kit.box(g, '#8d8478', 0.07, G, w + 0.06, s * L, -0.04, 0) }
  for (const a of [...plan.rails, plan.tram]) { const q = pts(a), y = G + (a === plan.tram ? 0.012 : 0); if (q.length > 1) kit.path(p, '#8b8178', firm(q, 1.5), 0.11, { y: y + 0.012 }); for (const s of [-0.03, 0.03]) kit.path(p, '#5f6468', firm(q, 1.5).map(([x, z], i, l) => { const [c, d] = l[Math.min(l.length - 1, i + 1)], [e, f] = l[Math.max(0, i - 1)], k = Math.hypot(c - e, d - f) || 1; return [x - ((d - f) / k) * s, z + ((c - e) / k) * s] }), 0.012, { y: y + 0.018 }) }
  houses(kit, p)
}
const HOUSES = plan.houses.map((b) => pts(b[5] as number[])), ROADS = plan.roads.map((b) => ({ w: (b[0] as number) / 200, q: pts(b[2] as number[]) }))
/** Nothing may stand here but what is there already. */
export const taken = (x: number, z: number, r = 0.1) => KEEP.some(([a, b, c]) => Math.hypot(x - a, z - b) < c + r) || !dry(x, z) || HOUSES.some((h) => Math.abs(h[0][0] - x) < 4 && Math.abs(h[0][1] - z) < 4 && (inside(h, x, z) || h.some(([a, b]) => Math.hypot(a - x, b - z) < r))) || ROADS.some(({ w, q }) => q.some(([u, v], i) => { const [c, d] = q[i + 1] ?? [u, v], s = c - u, t = d - v, k = Math.min(1, Math.max(0, ((x - u) * s + (z - v) * t) / (s * s + t * t || 1))); return Math.hypot(x - u - s * k, z - v - t * k) < w + r }))
