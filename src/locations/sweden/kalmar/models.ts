// The things of Kalmar county: the castle, post mills, stone walls, oaks in their October coat, and pumpkins.
import type * as T from 'three'
import { TAU, dice } from '@/engine/ease'
import type { Kit } from '@/engine/kit'
import { FALU, WHITE, home } from '../shared'

const LIMESTONE = ['#c9c3b2', '#b7b1a1', '#d5cfbd', '#a9a497']
/** The wings and towers of Kalmar Castle, `w` wide, with its gate towards +z. */
export function castle(kit: Kit, p: T.Object3D, w = 1.2, wall = '#e8d9b2') {
  const g = kit.group(p), d = w * 0.7, roof = '#66595a', lead = '#6d817d', a = w / 2, b = d / 2, h = w * 0.27, t = w * 0.13
  const wing = (long: number, x: number, z: number, turn: number, tall = h) => { const o = kit.group(g, x, 0, z); o.rotation.y = turn; kit.box(o, wall, long, tall, t); kit.box(o, WHITE, long + 0.01, 0.012, t + 0.015, 0, tall - 0.012, 0); const r = kit.cut(o, roof, [[-t * 0.62, 0], [t * 0.62, 0], [0, t * 0.62]], long, 0, tall, 0); r.rotation.y = Math.PI / 2; const n = Math.round(long / (w * 0.1)); for (let i = 0; i < n; i++) for (const s of [-1, 1]) for (const f of [0.3, 0.66]) kit.box(o, kit.window, w * 0.026, tall * 0.18, 0.01, ((i + 0.5) / n - 0.5) * long * 0.9, tall * f, (s * t) / 2) }
  wing(w * 0.96, 0, -b, 0, h * 1.12); wing(w * 0.96, 0, b, 0); wing(d, -a + t * 0.4, 0, Math.PI / 2); wing(d, a - t * 0.4, 0, Math.PI / 2)
  const dome = (o: T.Object3D, r: number, y: number) => { kit.disk(o, lead, r * 1.14, 0.014, 0, y, 0, r * 1.14, 16); kit.lathe(o, lead, [[r * 1.1, 0], [r * 1.05, r * 0.35], [r * 0.72, r * 0.85], [r * 0.34, r * 1.1], [r * 0.3, r * 1.3]], 0, y + 0.01, 0, 16); kit.disk(o, wall, r * 0.24, r * 0.5, 0, y + r * 1.25, 0, r * 0.24, 8); kit.cone(o, lead, r * 0.36, r * 0.95, 0, y + r * 1.75, 0, 8); kit.ball(o, '#e2b04a', r * 0.09, 0, y + r * 2.75, 0) }
  for (const [x, z, k] of [[-1, 1, 1], [1, 1, 1], [1, -1, 1.12], [-1, -1, 1.05]]) { const o = kit.group(g, x * a, 0, z * b), r = w * 0.092; kit.disk(o, wall, r * 1.06, h * 1.22 * k, 0, 0, 0, r, 18); for (let i = 0; i < 5; i++) { const q = (i / 5) * TAU + 0.3; kit.box(o, kit.window, 0.022, 0.04, 0.022, Math.sin(q) * r * 0.99, h * 0.82, Math.cos(q) * r * 0.99) } dome(o, r, h * 1.22 * k) }
  { const o = kit.group(g, a * 0.44, 0, -b + 0.01), r = w * 0.085; kit.box(o, wall, r * 2, h * 1.85, r * 2); for (const y of [1.3, 1.6]) for (const s of [-0.4, 0.4]) kit.box(o, kit.window, r * 0.34, h * 0.15, r * 2.03, s * r, h * y, 0); kit.box(o, WHITE, r * 2.12, 0.014, r * 2.12, 0, h * 1.84, 0); dome(o, r * 0.96, h * 1.86) }
  // The gate, with a step gable over it.
  kit.box(g, wall, w * 0.17, h * 1.12, t * 1.2, 0, 0, b); for (let i = 0; i < 3; i++) kit.box(g, wall, w * (0.17 - i * 0.045), h * 0.13, t * 0.5, 0, h * (1.12 + i * 0.12), b + t * 0.3); kit.box(g, '#3a2c28', w * 0.075, h * 0.5, 0.012, 0, 0, b + t * 0.6)
  return g
}
/** A post mill: the whole house turns on its post. `house.rotation.y` 0 has the sails towards +z and the tail beam behind. */
export function mill(kit: Kit, p: T.Object3D, { size = 0.6, i = 0, live = true } = {}) {
  const g = kit.group(p), wood = ['#8d8578', FALU, '#7f776b', '#9a9184'][i % 4], dark = '#5b5148'; g.scale.setScalar(size)
  for (const a of [0, 1, 2, 3]) { const q = (a * TAU) / 4 + 0.78; kit.rod(g, dark, [Math.cos(q) * 0.2, 0.02, Math.sin(q) * 0.2], [0, 0.26, 0], 0.024); kit.ball(g, LIMESTONE[a], 0.055, Math.cos(q) * 0.21, 0.02, Math.sin(q) * 0.21, 0.04) } kit.disk(g, dark, 0.05, 0.36, 0, 0, 0, 0.05, 8)
  const house = live ? kit.live(g, 0, 0.3, 0) : kit.group(g, 0, 0.3, 0), w = 0.34, d = 0.42, h = 0.46
  kit.cut(house, wood, [[-w / 2, 0], [w / 2, 0], [w / 2, h], [w * 0.3, h + 0.13], [0, h + 0.19], [-w * 0.3, h + 0.13], [-w / 2, h]], d)
  for (const s of [-1, 1]) { kit.box(house, dark, 0.03, 0.02, d + 0.05, s * w * 0.4, h + 0.055, 0).rotation.z = -s * 0.9; const r = kit.box(house, dark, 0.13, 0.022, d + 0.05, s * w * 0.17, h + 0.15, 0); r.rotation.z = -s * 0.5 }
  for (let k = -2; k <= 2; k++) kit.box(house, dark, 0.006, h, 0.006, k * 0.066, 0, d / 2)
  kit.box(house, dark, 0.09, 0.17, 0.012, 0, 0.02, -d / 2); kit.box(house, '#eae2cf', 0.05, 0.05, 0.012, 0.08, 0.2, d / 2)
  kit.rod(house, dark, [0, 0.0, -d / 2], [0, -0.24, -0.66], 0.02); for (const s of [-1, 1]) kit.rod(house, dark, [s * 0.05, 0.02, -d / 2], [s * 0.05, -0.28, -0.42], 0.01)
  const sails = live ? kit.live(house, 0, h * 0.86, d / 2 + 0.06) : kit.group(house, 0, h * 0.86, d / 2 + 0.06); kit.rod(house, dark, [0, h * 0.86, 0.1], [0, h * 0.86, d / 2 + 0.07], 0.025); sails.rotation.z = 0.4 + i * 0.5
  for (let k = 0; k < 4; k++) { const s = kit.group(sails); s.rotation.z = (k * TAU) / 4; kit.box(s, dark, 0.022, 0.56, 0.016); for (const x of [0.045, 0.085]) kit.box(s, '#cfc6b2', 0.007, 0.42, 0.008, x, 0.13, 0); for (let n = 0; n < 7; n++) kit.box(s, '#cfc6b2', 0.09, 0.008, 0.008, 0.045, 0.13 + n * 0.07, 0) }
  return { g, house, sails }
}
/** An oak in the first week of October. Small balls in a big scale: few corners, and nobody counts them. */
export function oak(kit: Kit, p: T.Object3D, x: number, z: number, y: number, h: number, i: number) {
  const g = kit.group(p, x, y, z), c = ['#b5702c', '#c98a34', '#8f7a35', '#a85f2c', '#d6a23c', '#7d8240'][i % 6]; g.scale.setScalar(h * 3); g.rotation.y = i
  kit.disk(g, '#6a5442', 0.022, 0.13, 0, 0, 0, 0.018, 5); kit.ball(g, c, 0.125, 0, 0.215, 0, 0.092); kit.ball(g, c, 0.08, 0.075, 0.185, 0.03, 0.06); kit.ball(g, c, 0.075, -0.07, 0.2, -0.035, 0.06)
}
/** A pine: bare red trunk, and a crown that has seen some wind. */
export function pine(kit: Kit, p: T.Object3D, x: number, z: number, y: number, h: number, i: number) {
  const g = kit.group(p, x, y, z), c = ['#3f6a45', '#47754a', '#38613f'][i % 3]; g.scale.setScalar(h * 3); g.rotation.y = i
  kit.disk(g, '#a5643f', 0.016, 0.25, 0, 0, 0, 0.012, 5); kit.ball(g, c, 0.095, 0, 0.27, 0, 0.06); kit.ball(g, c, 0.07, 0.03, 0.325, 0.01, 0.04); kit.ball(g, c, 0.05, -0.06, 0.225, 0.02, 0.028)
}
export function pumpkin(kit: Kit, p: T.Object3D, x: number, y: number, z: number, r: number, i = 0) {
  const g = kit.group(p, x, y, z), c = ['#e8792b', '#f0912f', '#d9661f', '#e9a53c'][i % 4]; for (let k = 0; k < 5; k++) { const a = (k / 5) * TAU + i; kit.ball(g, c, r * 0.62, Math.cos(a) * r * 0.42, r * 0.7, Math.sin(a) * r * 0.42, r * 0.7) } kit.box(g, '#5f7a3c', r * 0.22, r * 0.4, r * 0.22, 0, r * 1.3, 0)
  return g
}
/** A dry stone wall through [x, z] points, one stone after the other. */
export function wall(kit: Kit, p: T.Object3D, pts: [number, number][], y: (x: number, z: number) => number, h = 0.045) {
  for (let n = 1; n < pts.length; n++) { const [ax, az] = pts[n - 1], [bx, bz] = pts[n], long = Math.hypot(bx - ax, bz - az), k = Math.max(1, Math.round(long / 0.085)); for (let i = 0; i < k; i++) { const f = (i + 0.5) / k, x = ax + (bx - ax) * f, z = az + (bz - az) * f, b = kit.box(p, LIMESTONE[Math.floor(dice(i, n) * 4)], 0.095, h * (0.85 + 0.4 * dice(i, n + 3)), 0.05, x, y(x, z) - 0.01 + 0.004 * (i % 2) + 0.0025 * (n % 3), z); b.rotation.y = Math.atan2(-(bz - az), bx - ax) + 0.2 * (dice(i, n + 7) - 0.5) } }
}
/** A white church with a tower and a little lantern on top, looking along +x. */
export function church(kit: Kit, p: T.Object3D, x: number, z: number, y: number, size = 1) {
  const g = kit.group(p, x, y, z), c = '#f5f0e4'; g.scale.setScalar(size)
  const n = home(kit, g, 'town', 0.12, 0, { w: 0.2, d: 0.32, h: 0.19, wall: c, i: 1 }); n.rotation.y = Math.PI / 2
  kit.box(g, c, 0.17, 0.4, 0.17, -0.14); kit.cone(g, '#4c4a50', 0.14, 0.12, -0.14, 0.4, 0, 4).rotation.y = TAU / 8; kit.box(g, c, 0.06, 0.09, 0.06, -0.14, 0.49, 0); kit.cone(g, '#4c4a50', 0.05, 0.13, -0.14, 0.58, 0, 6); for (const s of [-1, 1]) kit.box(g, '#4c4a50', 0.04, 0.06, 0.01, -0.14, 0.3, s * 0.086)
  return g
}
/** Borgholm: a royal palace that burnt in 1806 and has been open to the sky ever since. `r` is half its width. */
export function ruin(kit: Kit, p: T.Object3D, r = 0.3) {
  const g = kit.group(p), c = '#c9b99a'
  for (let k = 0; k < 4; k++) { const s = kit.group(g); s.rotation.y = (k * TAU) / 4; for (const q of [-0.86, 0.86]) for (let i = 0; i < 6; i++) { const x = ((i - 2.5) / 6) * r * 2, h = r * (0.62 + 0.14 * dice(i, k)); kit.box(s, c, r * 0.35, h * 0.38, r * 0.09, x, 0, q * r); kit.box(s, c, r * 0.16, h, r * 0.09, x + r * 0.08, 0, q * r); kit.box(s, c, r * 0.35, h * 0.2, r * 0.09, x, h * 0.75, q * r) } }
  for (const a of [-1, 1]) for (const b of [-1, 1]) kit.disk(g, '#bfae8f', r * 0.24, r * 0.82, a * r * 0.9, 0, b * r * 0.9, r * 0.22, 12)
  return g
}
/** A lighthouse. `h` high, white, with a band if you like. Returns its lantern. */
export function lighthouse(kit: Kit, p: T.Object3D, h: number, band = '') {
  const g = kit.group(p), r = h * 0.075; kit.disk(g, '#efece2', r * 1.5, h * 0.1, 0, 0, 0, r * 1.35, 20); kit.disk(g, '#fbf9f2', r * 1.18, h * 0.78, 0, h * 0.09, 0, r * 0.86, 20); if (band) kit.disk(g, band, r * 1.045, h * 0.1, 0, h * 0.5, 0, r * 1.005, 20)
  kit.disk(g, '#4a4a50', r * 1.25, h * 0.018, 0, h * 0.87, 0, r * 1.25, 20); for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU; kit.rod(g, '#4a4a50', [Math.cos(a) * r * 1.2, h * 0.88, Math.sin(a) * r * 1.2], [Math.cos(a) * r * 1.2, h * 0.92, Math.sin(a) * r * 1.2], h * 0.003) } kit.ring(g, '#4a4a50', r * 1.2, h * 0.004, 0, h * 0.92, 0).rotation.x = Math.PI / 2
  kit.disk(g, kit.glow('#ffe39a', '#cfe4ea'), r * 0.62, h * 0.075, 0, h * 0.885, 0, r * 0.62, 12); kit.halo(g, '#ffe39a', h * 0.9, 0, h * 0.92, 0, { strength: 0.7 }); kit.disk(g, '#b5352b', r * 0.72, h * 0.012, 0, h * 0.955, 0, r * 0.72, 12); kit.ball(g, '#b5352b', r * 0.66, 0, h * 0.965, 0, r * 0.6); kit.rod(g, '#b5352b', [0, h * 0.99, 0], [0, h * 1.05, 0], h * 0.004)
  for (const y of [0.25, 0.42, 0.68]) kit.box(g, '#4a4a50', r * 0.22, h * 0.03, 0.01, 0, h * y, r * (1.18 - (y - 0.09) * 0.41))
  return h * 0.92
}
/** The boat that takes people out to the islands. Points along +x. */
export function tourboat(kit: Kit, p: T.Object3D, color = '#f7f6f0', stripe = '#2f5f8a', len = 0.7) {
  const b = kit.boat(p, 0, 0, { color, len, cabin: '' }); kit.box(b, stripe, len * 0.62, 0.022, len * 0.35, -len * 0.15, len * 0.055, 0); kit.box(b, WHITE, len * 0.2, len * 0.2, len * 0.22, len * 0.06, len * 0.1, 0); kit.box(b, kit.window, len * 0.21, len * 0.07, len * 0.23, len * 0.06, len * 0.2, 0); kit.box(b, '#c9a26e', len * 0.44, 0.012, len * 0.28, -len * 0.27, len * 0.1, 0)
  return b
}
