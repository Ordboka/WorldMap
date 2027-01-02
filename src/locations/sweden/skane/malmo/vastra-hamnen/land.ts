// The ground of Västra Hamnen, which is flat and was all made by people. Shores, houses and streets come from OpenStreetMap, in plan.json.
import * as T from 'three'
import { clipper } from '@/engine/clip'
import { dice } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import plan from './plan.json'

/** The rim, the level of the quays (the water is at 0), and the height of a floor: a little more than true, or nobody would see the houses. */
export const R = 17, G = 0.3, FLOOR = 0.078
/** Away from the camera is this bearing: over the houses to the Sound, with Copenhagen behind and the bridge on the left. */
export const AWAY = 280
/** Eighteen units to the kilometre around 55.6142 N, 12.9822 E. */
const A = (AWAY * Math.PI) / 180, EAST = 111.32 * Math.cos((55.613 * Math.PI) / 180) * 18
export const at = (lat: number, lon: number): P2 => { const e = (lon - 12.9822) * EAST, n = (lat - 55.6142) * 110.57 * 18; return [e * Math.cos(A) - n * Math.sin(A), -(e * Math.sin(A) + n * Math.cos(A))] }

const pts = (a: number[]): P2[] => Array.from({ length: a.length / 2 }, (_, i) => [a[i * 2] / 100, a[i * 2 + 1] / 100])
const LAND = plan.land.map((l) => l.map(pts))
const inside = (p: P2[], x: number, z: number) => { let on = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [a, b] = p[i], [c, d] = p[j]; if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) on = !on } return on }
export const dry = (x: number, z: number) => LAND.some(([rim, ...holes]) => inside(rim, x, z) && !holes.some((h) => inside(h, x, z)))

const clip = clipper(Array.from({ length: 72 }, (_, i): P2 => [Math.cos((i / 36) * Math.PI) * (R - 0.02), Math.sin((i / 36) * Math.PI) * (R - 0.02)]))

/** Where a find needs the room: [x, z, r]. Houses that stand there are left out, and so are trees. */
export const KEEP: [number, number, number][] = [[-2.92, -6.25, 0.5], [-7.35, -8.62, 0.62], [-7.58, -9.28, 0.6], [-1.7, -9.55, 0.5], [-7.5, -1.4, 0.55], [-2.62, 10.42, 0.2], [0.1, -3, 1.2], [-7.6, 7.4, 1.5], [9.2, -6.6, 1], [-1.3, 2.3, 1.1], [6.1, -5, 1], [-4.4, -9.9, 0.15], [-5, -11, 0.7], [11.45, -1, 1]]
/** Only trees stay away from here: they would stand in the picture. */
const BARE: [number, number, number][] = [[-2.7, 11.2, 0.95], [-5.4, 12.2, 1.6], [-2.6, 2.6, 1.3], [-4.8, -10.6, 0.8]]
const kept = (x: number, z: number, r = 0) => KEEP.some(([a, b, c]) => Math.hypot(x - a, z - b) < c + r)

// ---------- houses, all in one piece ----------
type Ring = P2[]
/** Collects flat faces with a colour each, and hands them over as one mesh. */
export function pile(kit: Kit) {
  const pos: number[] = [], col: number[] = [], on: number[] = [], off: number[] = [], c = new T.Color()
  const face = (list: number[], ...v: number[][]) => { for (const k of v.length === 4 ? [0, 1, 2, 0, 2, 3] : [0, 1, 2]) list.push(...v[k]) }
  const paint = (color: string, k: number) => c.set(color).multiplyScalar(k)
  const side = (color: string, k: number, ...v: number[][]) => { face(pos, ...v); paint(color, k); for (let i = 0; i < (v.length === 4 ? 6 : 3); i++) col.push(c.r, c.g, c.b) }
  const roof = (color: string, rings: Ring[], y: number, k = 1) => { const [o, ...h] = rings.map((r) => r.map(([x, z]) => new T.Vector2(x, z))), all = [o, ...h].flat(); for (const [a, b, d] of T.ShapeUtils.triangulateShape(o, h)) { const [p, q, r] = [all[a], all[b], all[d]], up = (q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x) < 0, v = (w: T.Vector2) => [w.x, y, w.y]; side(color, k, v(p), v(up ? q : r), v(up ? r : q)) } }
  const walls = (color: string, ring: Ring, y: number, h: number, k = 1) => ring.forEach(([x0, z0], i) => { const [x1, z1] = ring[(i + 1) % ring.length]; side(color, k, [x0, y, z0], [x0, y + h, z0], [x1, y + h, z1], [x1, y, z1]) })
  /** Windows along every wall that is long enough. */
  const panes = (ring: Ring, y: number, floors: number, { high = 0.5, step = 0.085, band = false } = {}) => ring.forEach(([x0, z0], i) => {
    const [x1, z1] = ring[(i + 1) % ring.length], len = Math.hypot(x1 - x0, z1 - z0), n = band ? 1 : Math.floor((len - 0.02) / step); if (n < 1 || len < 0.09) return
    const ux = (x1 - x0) / len, uz = (z1 - z0) / len, ox = uz * 0.007, oz = -ux * 0.007, w = band ? len * 0.94 : step * 0.52
    for (let f = 0; f < floors; f++) for (let k = 0; k < n; k++) {
      const m = (len * (k + 0.5)) / n, a = m - w / 2, b = m + w / 2, lo = y + (f + 0.28) * FLOOR, hi = lo + FLOOR * high, v = (s: number, q: number) => [x0 + ux * s + ox, q, z0 + uz * s + oz]
      face(dice(x0 * 9 + k * 1.7, z0 * 7 + f * 3.1) > 0.5 ? on : off, v(a, lo), v(a, hi), v(b, hi), v(b, lo))
    }
  })
  const box = (color: string, x: number, y: number, z: number, w: number, h: number, d: number, a = 0) => { const s = Math.sin(a), q = Math.cos(a), ring: Ring = [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]].map(([u, v]) => [x + u * q + v * s, z - u * s + v * q]); walls(color, ring, y, h); roof(color, [ring], y + h) }
  const done = (p: T.Object3D) => {
    kit.mesh(p, kit.colored(pos, col), '#ffffff')
    for (const [list, c] of [[on, kit.window], [off, kit.windowOff]] as const) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(list, 3)); g.computeVertexNormals(); kit.mesh(p, g, c) }
  }
  return { walls, roof, panes, box, done }
}

const LOOK = [
  { wall: ['#f6f1e4', '#f3d9a4', '#e9b98c', '#dfe6e2', '#f0e6cf', '#c96f4f', '#f7f5ee', '#a9c3c4', '#e7c56f'], top: ['#9fb07a', '#8fa56c', '#b7b0a2', '#a7a79f'] }, // Bo01: everybody had a go, and grass on the roof
  { wall: ['#ece5d6', '#b5664a', '#d8d2c6', '#9c5340', '#f1ede2', '#c9a880', '#8d8f93', '#d9b98e'], top: ['#a39f97', '#8f949a', '#8fa56c', '#b3aca0'] },
  { wall: ['#cfd6d9', '#9fb2bd', '#e4e3dc', '#8f5a48', '#b9c4c6', '#d7cfc0'], top: ['#9a9da0', '#8b9197', '#a8a69f'] },
  { wall: ['#a85c45', '#9a5340', '#b9b3a6', '#b06a4e'], top: ['#8f8a84', '#9b948b', '#7f8488'] },
]
function houses(kit: Kit, p: T.Object3D) {
  const s = pile(kit)
  plan.houses.forEach((b, i) => {
    const [kind, floors, rim, ...inner] = b as [number, number, number[], ...number[][]], rings = [rim, ...inner].map(pts), ring = rings[0], x = ring.reduce((q, v) => q + v[0], 0) / ring.length, z = ring.reduce((q, v) => q + v[1], 0) / ring.length
    if (kept(x, z) || ring.some(([a, c]) => kept(a, c, -0.12))) return
    const { wall, top } = LOOK[kind], c = wall[Math.floor(dice(i, kind) * wall.length)], t = top[Math.floor(dice(i, 3) * top.length)], h = floors * FLOOR + 0.02
    for (const r of rings) { s.walls(c, r, G - 0.02, h + 0.02); if (kind !== 3) s.panes(r, G, floors, kind === 2 ? { band: dice(i, 8) > 0.5, high: 0.42 } : {}) }
    s.roof(t, rings, G + h - 0.008)
    // A rim round the roof, and something on top of it: a stair, or the machine that runs the lift.
    const size = Math.abs(T.ShapeUtils.area(ring.map(([a, c]) => new T.Vector2(a, c))))
    if (kind !== 3 && size > 0.12) for (let k = 0; k < Math.min(5, size * 9); k++) { const [a, c2] = ring[Math.floor(dice(i, k + 20) * ring.length)], u = a + (x - a) * 0.3, v = c2 + (z - c2) * 0.3; if (rings.every((r, n) => inside(r, u, v) === !n) && inside(ring, u + 0.05, v) && inside(ring, u - 0.05, v)) s.box(dice(k, i) > 0.5 ? '#e9e5da' : '#8c9298', u, G + h - 0.01, v, 0.07, 0.045, 0.055, dice(i) * 3) }
    // Old halls have windows high up, and light from above.
    if (kind === 3) { s.panes(ring, G + FLOOR * (floors - 1.6), 1, { step: 0.14, high: 0.75 }); if (size > 1) for (let q = -6; q <= 6; q++) for (let w = -6; w <= 6; w++) { const u = x + q * 0.34 + w * 0.13, v = z + w * 0.34 - q * 0.13; if (inside(ring, u, v) && inside(ring, u + 0.16, v + 0.1) && inside(ring, u - 0.16, v - 0.1)) s.box('#cfe0e6', u, G + h - 0.01, v, 0.2, 0.035, 0.09, 0.37) } }
  })
  s.done(p)
}

/** Roads that cars drive on, as curves in the height of the ground. */
export function lay(kit: Kit, p: T.Object3D) {
  for (const rings of LAND) {
    const [o, ...h] = rings.map((r) => r.map(([x, z]) => new T.Vector2(x, -z))), s = new T.Shape(o); s.holes.push(...h.map((q) => new T.Path(q)))
    const up = (y: number, d: number, c: string) => kit.mesh(p, new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }).rotateX(-Math.PI / 2), c, 0, y, 0)
    up(-0.12, G + 0.1, '#a9a298'); up(G - 0.021, 0.021, '#cdc6b6')
  }
  for (const [c, a] of plan.green as [string, number[]][]) { const q = clip(pts(a)); if (q.length > 2) kit.area(p, c === 's' ? '#ead9ac' : c === 'p' ? '#7fae6a' : '#8fb567', q, { y: G, h: c === 'p' ? 0.012 : 0.01, soft: false }) }
  const roads = (plan.roads as [number, number[], number?][]).map(([w, a, over], i) => {
    const q = pts(a), line: P2[] = []
    // Corners stay corners: a smooth curve would swing out through somebody's kitchen.
    q.forEach((v, k) => { const d = q[k + 1]; line.push(v); if (d) { const n = Math.ceil(Math.hypot(d[0] - v[0], d[1] - v[1]) / 0.5); for (let j = 1; j < n; j++) line.push([v[0] + ((d[0] - v[0]) * j) / n, v[1] + ((d[1] - v[1]) * j) / n]) } })
    const y = G + 0.014 + (i % 40) * 0.0001 + (w < 0.17 ? 0 : w < 0.25 ? 0.0045 : 0.009), m = kit.path(p, w < 0.17 ? '#b9ab97' : w < 0.25 ? '#8f8f8e' : '#808285', line, w, { y })
    if (over) for (let k = 0; k < line.length - 1; k++) { const [x0, z0] = line[k], [x1, z1] = line[k + 1], x = (x0 + x1) / 2, z = (z0 + z1) / 2; if (!dry(x, z) || !dry(x1, z1)) { const b = kit.box(p, '#a59d90', Math.hypot(x1 - x0, z1 - z0) + 0.1, 0.05, w + 0.06, x, G - 0.042, z); b.rotation.y = Math.atan2(z0 - z1, x1 - x0) } }
    return { curve: m.curve, w }
  })
  for (const [flat, a] of plan.piers as [number, number[]][]) { const q = pts(a); if (flat) kit.area(p, '#b08d62', q, { y: 0.09, h: 0.05, soft: false }); else q.slice(1).forEach(([x, z], k) => { const [u, v] = q[k], b = kit.box(p, '#b08d62', Math.hypot(x - u, z - v) + 0.04, 0.035, 0.09, (x + u) / 2, 0.11, (z + v) / 2); b.rotation.y = Math.atan2(v - z, x - u) }) }
  houses(kit, p); return roads
}
/** Nothing may stand here but what is there already. */
export const taken = (x: number, z: number, r = 0.1) => kept(x, z, r) || BARE.some(([a, b, c]) => Math.hypot(x - a, z - b) < c) || !dry(x, z) || plan.houses.some((b) => inside(pts(b[2] as number[]), x, z) || (b[2] as number[]).some((_, i, a) => i % 2 === 0 && Math.hypot(a[i] / 100 - x, a[i + 1] / 100 - z) < r)) || plan.roads.some((b) => { const q = pts(b[1] as number[]); return q.some(([u, v], i) => { const [c, d] = q[i + 1] ?? [u, v], s = c - u, t = d - v, k = Math.min(1, Math.max(0, ((x - u) * s + (z - v) * t) / (s * s + t * t || 1))); return Math.hypot(x - u - s * k, z - v - t * k) < (b[0] as number) / 2 + r }) })
