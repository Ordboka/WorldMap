// The bigger toys of the Geirangerfjord. They face +x (vehicles, animals) or +z (houses, people), like the ones in the kit.
import * as T from 'three'
import type { Kit, P2, P3, Paint } from '@/engine/kit'
import * as vehicles from '@/locations/norway/vehicles'

type Floor = (x: number, z: number) => number
/** A road or a river that lies on the ground as it is drawn: both edges at one height, and a wall or a bank under them where the ground falls away. `thin` is the share of a river that is still growing. Returns its middle, and how high it is `at` any share of it. */
export function track(kit: Kit, p: T.Object3D, paint: Paint, line: P2[], width: number, floor: Floor, { over = 0.025, side = paint, thin = 0 }: { over?: number; side?: Paint; thin?: number } = {}) {
  const m = kit.path(p, paint, line, width, { y: 0 }), at = m.geometry.attributes.position, n = at.count / 2 - 1, edge = (i: number, s: number) => [at.getX(i * 2 + s), at.getZ(i * 2 + s)]
  if (thin) for (let i = 0; i <= n * thin; i++) { const [a, b] = edge(i, 0), [c, d] = edge(i, 1), k = 0.1 + 0.9 * Math.sqrt(i / (n * thin)), x = (a + c) / 2, z = (b + d) / 2; at.setX(i * 2, x + (a - x) * k); at.setZ(i * 2, z + (b - z) * k); at.setX(i * 2 + 1, x + (c - x) * k); at.setZ(i * 2 + 1, z + (d - z) * k) }
  const across = (i: number, j: number) => { const [a, b] = edge(i, 0), [c, d] = edge(i, 1), [e, f] = edge(j, 0), [g, h] = edge(j, 1); let y = -1; for (const k of [0, 0.25, 0.5, 0.75, 1]) y = Math.max(y, floor(((a + e) * (1 - k) + (c + g) * k) / 2, ((b + f) * (1 - k) + (d + h) * k) / 2)); return y }
  const mid = (i: number) => { const [a, b] = edge(i, 0), [c, d] = edge(i, 1); return floor((a + c) / 2, (b + d) / 2) }
  const ys = Array.from({ length: n + 1 }, (_, i) => (mid(i) <= 0 ? 0.012 : over + Math.max(0.01, across(i, i), i ? across(i - 1, i) : 0, i < n ? across(i, i + 1) : 0)))
  const pos: number[] = []
  for (let i = 0; i <= n; i++) { at.setY(i * 2, ys[i]); at.setY(i * 2 + 1, ys[i]) }
  for (let i = 0; i < n; i++) for (const s of [0, 1]) {
    const [a, b] = edge(i, s), [c, d] = edge(i + 1, s), e = Math.min(ys[i], floor(a, b)) - 0.05, f = Math.min(ys[i + 1], floor(c, d)) - 0.05, q = [[a, ys[i], b], [c, ys[i + 1], d], [a, e, b], [c, f, d]]
    for (const k of s ? [0, 1, 2, 1, 3, 2] : [0, 2, 1, 1, 2, 3]) pos.push(...q[k])
  }
  m.geometry.computeVertexNormals()
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); kit.mesh(p, g, side)
  return Object.assign(m.curve, { at: (k: number) => { const i = Math.min(1, Math.max(0, k)) * n, j = Math.min(n - 1, Math.floor(i)); return ys[j] + (ys[j + 1] - ys[j]) * (i - j) } })
}
/** Falling water: a stream that begins as a trickle. */
export function fall(kit: Kit, p: T.Object3D, paint: Paint, points: P3[], r: number, up = false) {
  const m = kit.tube(p, paint, up ? [...points].reverse() : points, r), g = m.geometry as T.TubeGeometry, { path, tubularSegments: n, radialSegments: s } = g.parameters, at = g.attributes.position
  for (let i = 0; i <= n; i++) { const c = path.getPointAt(i / n), k = Math.min(1, 0.12 + (i / n) * 5); for (let j = 0; j <= s; j++) { const v = i * (s + 1) + j; at.setXYZ(v, c.x + (at.getX(v) - c.x) * k, c.y + (at.getY(v) - c.y) * k, c.z + (at.getZ(v) - c.z) * k) } }
  return m
}

/** A cruise ship, 2.3 long. The funnel is at [-0.55, 1, 0]. */
export function liner(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), hull: [number, number][] = [[-1.1, -0.21], [0.65, -0.21], [0.98, -0.1], [1.15, 0], [0.98, 0.1], [0.65, 0.21], [-1.1, 0.21]]
  kit.area(g, '#22406b', hull, { y: -0.08, h: 0.24, soft: false }); kit.area(g, '#f7f8f8', hull.map(([x, z]) => [x * 0.985, z * 0.98]), { y: 0.16, h: 0.1, soft: false })
  for (let i = 0; i < 4; i++) { const l = 1.7 - i * 0.13; kit.box(g, kit.window, l, 0.05, 0.385 - i * 0.02, -0.18 - i * 0.02, 0.27 + i * 0.125, 0); kit.box(g, '#ffffff', l + 0.05, 0.075, 0.41 - i * 0.02, -0.18 - i * 0.02, 0.32 + i * 0.125, 0) }
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) kit.box(g, '#e8873a', 0.17, 0.05, 0.05, -0.8 + i * 0.27, 0.275, s * 0.215)
  kit.box(g, '#2b3a52', 0.06, 0.06, 0.36, 0.5, 0.67, 0); kit.box(g, '#6fc3d8', 0.4, 0.02, 0.2, 0.05, 0.77, 0)
  kit.box(g, '#22406b', 0.28, 0.24, 0.17, -0.55, 0.76, 0).rotation.z = 0.12; kit.box(g, '#e2b04a', 0.29, 0.05, 0.175, -0.555, 0.88, 0).rotation.z = 0.12
  kit.rod(g, '#dfe5e8', [0.4, 0.75, 0], [0.36, 1.02, 0], 0.014)
  return g
}
/** A sightseeing coach, 0.75 long. Nobody has found out what the real ones look like, so it has no name on it. */
export const coach = (kit: Kit, p: T.Object3D) => vehicles.bus(kit, kit.live(p), { body: '#d8433a', roof: '#ffffff' }, { len: 0.74, h: 0.26, w: 0.25 })
/** FRAM's line 211 goes over the Eagle Road (the timetable of January 2027). */
export const lineBus = (kit: Kit, p: T.Object3D) => vehicles.bus(kit, kit.live(p), 'fram', { len: 0.74, h: 0.26, w: 0.25, to: '211 Ålesund' })
/** An American car from the 1920s, open, with room for four hats. */
export function tourer(kit: Kit, p: T.Object3D, color: string) {
  const g = kit.live(p)
  kit.box(g, color, 0.42, 0.13, 0.22, -0.08, 0.09, 0); kit.box(g, color, 0.24, 0.12, 0.15, 0.24, 0.1, 0); kit.box(g, '#d9dde0', 0.02, 0.13, 0.14, 0.37, 0.1, 0)
  kit.box(g, '#1d1b22', 0.36, 0.03, 0.17, -0.08, 0.2, 0); for (const x of [-0.2, 0.01]) kit.box(g, '#7a4a35', 0.05, 0.1, 0.18, x - 0.05, 0.19, 0)
  kit.box(g, kit.glass('#d5edf4', 0.55), 0.015, 0.11, 0.19, 0.12, 0.22, 0); kit.box(g, '#f0d9a0', 0.1, 0.06, 0.2, -0.32, 0.2, 0)
  for (const s of [-1, 1]) { for (const x of [-0.2, 0.24]) { const w = kit.disk(g, '#22202b', 0.08, 0.03, x, 0.08, s * 0.125 - 0.015, 0.08, 14); w.rotation.x = Math.PI / 2; kit.disk(g, '#e9dfca', 0.045, 0.035, x, 0.08, s * 0.127 - 0.0175, 0.045, 10).rotation.x = Math.PI / 2; kit.box(g, '#1d1b22', 0.2, 0.02, 0.05, x, 0.165, s * 0.125) } kit.ball(g, kit.glow('#ffe9a8', '#fff3cf'), 0.032, 0.37, 0.2, s * 0.07) }
  return g
}
/** About 0.5 long, faces +x. */
export function goat(kit: Kit, p: T.Object3D, c: string, size = 1.25) {
  const g = kit.live(p), head = kit.live(g, 0.12, 0.2, 0)
  g.scale.setScalar(size)
  kit.ball(g, c, 0.12, 0, 0.17, 0, 0.075, 0.065); kit.ball(head, c, 0.055, 0.02, 0.05, 0); kit.cone(head, '#f4f1ea', 0.02, 0.07, 0.04, -0.05, 0, 5)
  for (const s of [-1, 1]) { kit.rod(head, '#6d5b48', [0, 0.09, s * 0.02], [-0.05, 0.18, s * 0.04], 0.01); kit.ball(head, '#241d2b', 0.01, 0.055, 0.065, s * 0.035); for (const u of [-0.07, 0.07]) kit.rod(g, c, [u, 0.13, s * 0.04], [u, 0, s * 0.04], 0.015) }
  return Object.assign(g, { head })
}
export function sheep(kit: Kit, p: T.Object3D, size = 1) {
  const g = kit.live(p); g.scale.setScalar(size)
  kit.ball(g, '#f3efe4', 0.13, 0, 0.18, 0, 0.1, 0.09); kit.ball(g, '#2f2a2c', 0.05, 0.14, 0.22, 0); for (const u of [-0.06, 0.06]) for (const s of [-1, 1]) kit.rod(g, '#2f2a2c', [u, 0.1, s * 0.04], [u, 0, s * 0.04], 0.014)
  return g
}
/** An eagle, 1 across, faces +x. Flap it. */
export function eagle(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), brown = '#5f4632'
  kit.ball(g, brown, 0.17, 0, 0, 0, 0.065, 0.07); kit.ball(g, '#e9dcc0', 0.055, 0.17, 0.045, 0); kit.cone(g, '#f0b33a', 0.022, 0.07, 0.21, 0.035, 0, 6).rotation.z = -Math.PI / 2 - 0.3; kit.box(g, '#f7f4ea', 0.13, 0.015, 0.12, -0.2, 0, 0)
  for (const s of [-1, 1]) kit.ball(g, '#241d2b', 0.01, 0.2, 0.065, s * 0.03)
  const wings = [-1, 1].map((s) => { const w = kit.live(g, 0.02, 0.03, s * 0.05); kit.box(w, brown, 0.17, 0.018, 0.26, 0, 0, s * 0.13); kit.box(w, '#4a3626', 0.13, 0.016, 0.2, -0.015, 0.002, s * 0.34); for (let i = 0; i < 3; i++) kit.box(w, '#3a2a20', 0.03, 0.012, 0.1, 0.03 - i * 0.045, 0.002, s * 0.47); return w })
  return Object.assign(g, { /** `k` from -1 (down) to 1 (up), `fold` 1 when it sits. */ flap(k: number, fold = 0) { wings.forEach((w, i) => { w.rotation.set((i ? -1 : 1) * k * 0.6, (i ? -1 : 1) * 1.4 * fold, 0); w.scale.z = 1 - 0.45 * fold }) } })
}
/** Text that can be read from both sides. Faces +z. */
export function board(kit: Kit, p: T.Object3D, text: string, h: number, y = 0, look?: { bg?: string; ink?: string }) {
  const g = kit.live(p, 0, y, 0), font = '800 84px system-ui, sans-serif'
  kit.sign(g, text, h, 0, 0, 0.012, { ...look, font }); kit.sign(g, text, h, 0, 0, -0.012, { ...look, font }).rotation.y = Math.PI
  return g
}
/** Geiranger church, eight-sided and white, from 1842. */
export function church(kit: Kit, p: T.Object3D) {
  const g = kit.group(p), turn = Math.PI / 8
  kit.disk(g, '#f9f7ef', 0.42, 0.45, 0, 0, 0, 0.42, 8).rotation.y = turn; kit.disk(g, '#4c4f57', 0.48, 0.36, 0, 0.45, 0, 0.1, 8).rotation.y = turn
  kit.box(g, '#f9f7ef', 0.17, 0.24, 0.17, 0, 0.78, 0); kit.cone(g, '#4c4f57', 0.15, 0.4, 0, 1.02, 0, 4).rotation.y = Math.PI / 4
  kit.box(g, '#f9f7ef', 0.26, 0.3, 0.2, 0, 0, 0.42); kit.box(g, '#7a3f35', 0.13, 0.22, 0.02, 0, 0, 0.525)
  for (let i = 1; i < 8; i++) if (i !== 4) { const a = (i * Math.PI) / 4, w = kit.box(g, kit.window, 0.09, 0.2, 0.02, Math.sin(a) * 0.39, 0.13, Math.cos(a) * 0.39); w.rotation.y = a }
  return g
}
