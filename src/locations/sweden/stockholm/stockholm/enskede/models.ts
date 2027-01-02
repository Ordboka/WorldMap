// What the suburbs are made of: wooden houses with steep roofs, small cottages, flats of three floors, and pines.
import * as T from 'three'
import { TAU, dice } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'

export const WHITE = '#fbf8ef', TAR = '#3d3a3c', GRANITE = '#8d8f93', PINE = ['#4c7a4c', '#55855a', '#467048'], LEAF = ['#7fb553', '#8fc05a', '#6fa54b', '#9acb66']
type P = T.Object3D
let rough: T.IcosahedronGeometry | undefined
/** A lump with flat sides: crowns of trees, bushes, earth. */
export const lump = (kit: Kit, p: P, c: string, r: number, x = 0, y = 0, z = 0, ry = r, rz = r) => { const m = kit.mesh(p, (rough ??= new T.IcosahedronGeometry(1, 0)), c, x, y, z); m.scale.set(r, ry, rz); m.rotation.y = dice(x * 7 + y, z * 5) * 6; return m }
/** An old Scots pine: a long bare trunk that goes red at the top, and a flat crown. */
export function pine(kit: Kit, p: P, x: number, z: number, h: number, y: number, i: number) {
  const g = kit.group(p, x, y, z), lean = (dice(i, 3) - 0.5) * 0.08, c = PINE[i % 3]; g.scale.setScalar(h); g.rotation.set(lean, dice(i, 4) * TAU, lean)
  kit.disk(g, '#7b5a48', 0.038, 0.5, 0, 0, 0, 0.03, 5); kit.disk(g, '#b9744a', 0.03, 0.32, 0, 0.48, 0, 0.02, 5)
  lump(kit, g, c, 0.2, 0.05, 0.86, 0, 0.11, 0.19); lump(kit, g, c, 0.15, -0.1, 0.74, 0.05, 0.08, 0.14); lump(kit, g, c, 0.12, 0.02, 0.97, -0.03, 0.08, 0.12)
  return g
}
export function leafy(kit: Kit, p: P, x: number, z: number, h: number, y: number, i: number, apples = false) {
  const g = kit.group(p, x, y, z), c = LEAF[i % 4]; g.scale.setScalar(h); g.rotation.y = dice(i, 4) * TAU
  kit.disk(g, '#7a5a42', 0.05, 0.42, 0, 0, 0, 0.035, 5); lump(kit, g, c, 0.28, 0, 0.66, 0, 0.27, 0.27); lump(kit, g, c, 0.19, 0.17, 0.56, 0.06, 0.17); lump(kit, g, c, 0.18, -0.16, 0.58, -0.07, 0.16)
  if (apples) for (let k = 0; k < 7; k++) { const a = k * 2.4, q = 0.27 - 0.012 * k; lump(kit, g, '#d9402f', 0.04, Math.cos(a) * q, 0.5 + 0.05 * k, Math.sin(a) * q) }
  return g
}
const boards = (kit: Kit, g: P, wall: string, w: number, d: number, h: number, up: number) => kit.cut(g, wall, [[-w / 2, 0], [w / 2, 0], [w / 2, h], [0, h + up], [-w / 2, h]], d)
function roof(kit: Kit, g: P, c: string, w: number, d: number, h: number, up: number, t = 0.022) { const a = w / 2, slope = Math.atan2(up, a), len = Math.hypot(up, a) + 0.045; for (const s of [-1, 1]) { const r = kit.box(g, c, len, t, d + 0.06, (s * a) / 2 + s * 0.016, h + up / 2 - 0.006, 0); r.rotation.z = -s * slope } }
const pane = (kit: Kit, g: P, w: number, h: number, x: number, y: number, z: number, side = false) => { kit.box(g, WHITE, side ? 0.012 : w + 0.022, h + 0.022, side ? w + 0.022 : 0.012, x, y - 0.011, z); kit.box(g, kit.window, side ? 0.018 : w, h, side ? w : 0.018, x, y, z) }
/** A wooden villa of Gamla Enskede, gable to +z: a steep roof, white corners, a porch. */
export function villa(kit: Kit, p: P, i: number, w = 0.25, d = 0.3) {
  const g = kit.group(p), wall = ['#e9c46e', '#f3ead2', '#a8442f', '#9fb58c', '#e0a25c', '#d8d3bd', '#8fa9b0', '#b9603f'][Math.floor(dice(i, 5) * 8)], h = 0.17 + 0.05 * (i % 3 === 1 ? 1 : 0), up = w * 0.82
  boards(kit, g, wall, w, d, h, up); roof(kit, g, ['#a5523a', '#8f4a38', '#55525a', '#b0603f'][i % 4], w, d, h, up); kit.box(g, '#8f867a', w + 0.015, 0.02, d + 0.015)
  for (const s of [-1, 1]) { for (const x of [-0.27, 0.27]) pane(kit, g, 0.045, 0.06, x * w, 0.065, (s * d) / 2); pane(kit, g, 0.055, 0.06, 0, h + 0.03, (s * d) / 2); for (const z of [-0.25, 0.25]) pane(kit, g, 0.045, 0.06, (s * w) / 2, 0.065, z * d, true) }
  kit.box(g, '#9c5a48', 0.035, 0.1, 0.035, w * 0.16, h + up * 0.62, -d * 0.2)
  if (i % 2) { kit.box(g, WHITE, 0.09, 0.012, 0.07, 0, 0.115, d / 2 + 0.03); for (const x of [-0.035, 0.035]) kit.box(g, WHITE, 0.01, 0.12, 0.01, x, 0, d / 2 + 0.055) }
  return g
}
/** A cottage of the 1930s that came in pieces: smaller, lower, and all brothers. */
export function cottage(kit: Kit, p: P, i: number, w = 0.2, d = 0.23) {
  const g = kit.group(p), wall = ['#f1e6c6', '#e8cf8c', '#d9b48e', '#c9d3c0', '#f5f0e2', '#b9503a'][Math.floor(dice(i, 6) * 6)], h = 0.135, up = w * 0.5
  boards(kit, g, wall, w, d, h, up); roof(kit, g, ['#a5523a', '#9a5040', '#5b5a60'][i % 3], w, d, h, up); kit.box(g, '#9a958c', w + 0.012, 0.03, d + 0.012)
  for (const s of [-1, 1]) { pane(kit, g, 0.05, 0.05, 0.05 * s, 0.06, (s * d) / 2); pane(kit, g, 0.045, 0.05, (s * w) / 2, 0.06, 0, true) } kit.box(g, '#7a4a38', 0.035, 0.08, 0.014, -0.055, 0.015, d / 2); kit.box(g, '#9c5a48', 0.03, 0.07, 0.03, 0.03, h + up * 0.6, 0)
  return g
}
/** A block of flats from around 1950: three floors, balconies, a tiled roof. Along x. */
export function flats(kit: Kit, p: P, i: number, w = 0.85, d = 0.26, floors = 3) {
  const g = kit.group(p), wall = ['#ead9b0', '#dcb98c', '#e3c27a', '#cfd3c2', '#d9a37c', '#efe6cf'][Math.floor(dice(i, 7) * 6)], h = floors * 0.115 + 0.02
  const m = boards(kit, g, wall, d, w, h, 0.09); m.rotation.y = Math.PI / 2; const top = kit.group(g); top.rotation.y = Math.PI / 2; roof(kit, top, ['#a5523a', '#8f4a38', '#6a5a58'][i % 3], d, w, h, 0.09)
  const n = Math.round(w / 0.14)
  for (let f = 0; f < floors; f++) { for (let k = 0; k < n; k++) { const x = ((k + 0.5) / n - 0.5) * w; kit.box(g, kit.window, 0.055, 0.055, d + 0.012, x, 0.045 + f * 0.115, 0) } for (let k = 0; k < Math.round(w / 0.4); k++) kit.box(g, ['#f4efe2', '#8fb0a0', '#c9785a'][(i + k) % 3], 0.1, 0.035, 0.05, (k + 0.5) * 0.4 - w / 2 + 0.02, 0.025 + f * 0.115, d / 2 + 0.02) }
  return g
}
export const cross = (kit: Kit, p: P, x: number, y: number, z: number, h = 0.9) => { const g = kit.group(p, x, y, z); kit.box(g, '#5d6066', h * 0.1, h, h * 0.07); kit.box(g, '#5d6066', h * 0.52, h * 0.1, h * 0.07, 0, h * 0.68, 0); return g }
/** A plain headstone, and a flower or two. */
export function grave(kit: Kit, p: P, x: number, y: number, z: number, i: number) { const g = kit.group(p, x, y, z); kit.box(g, ['#9a9b9f', '#85878c', '#a9a39b'][i % 3], 0.06, 0.055 + 0.015 * (i % 2), 0.018); kit.box(g, '#6f9a4c', 0.06, 0.01, 0.045, 0, 0.005, 0.035); if (i % 3 === 0) kit.box(g, ['#d9605a', '#f2d25a', '#f6f2ea'][i % 9 / 3 | 0], 0.025, 0.02, 0.02, 0, 0.012, 0.035); return g }
/** A set of points on a ring, for lights and people. */
export const around = (n: number, r: number, from = 0): P2[] => Array.from({ length: n }, (_, i) => [Math.cos(from + (i / n) * TAU) * r, Math.sin(from + (i / n) * TAU) * r])
