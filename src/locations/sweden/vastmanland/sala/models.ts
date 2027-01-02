// The things of Sala: a tower that stands on four brick legs, another that thinks it is a castle, yellow and red houses, a church, a wheel, a blue barrel, and trees in October.
import * as T from 'three'
import { TAU, dice } from '@/engine/ease'
import type { Kit, Paint } from '@/engine/kit'
import { FALU, WHITE, home } from '../../shared'

type P = T.Object3D
export const BRICK = '#a5503a', DARK = '#3d3d47', YELLOW = '#e6b858', GOLD = '#e2b04a', LOG = '#a07a50', STEEL = '#c3cad0', SILVER = '#eef4f8', ORE = '#8e9299', BARREL = '#2f64a8'
const GOLDS = ['#f0c23c', '#e8b232', '#f4cf57', '#dfa42e'], REDS = ['#d9702c', '#c9512c', '#e59034', '#b8432b']
/** A birch, an aspen or a maple in the first week of October. */
export function leafy(kit: Kit, p: P, x: number, z: number, h: number, y: number, kind: 'birch' | 'maple' | 'lime' = 'birch') {
  const g = kit.group(p, x, y, z), k = dice(x * 7, z * 5), c = (kind === 'maple' ? REDS : kind === 'lime' ? ['#d9b23a', '#b9ab42', '#e3bd45', '#c9a836'] : GOLDS)[Math.floor(k * 4)]; g.scale.setScalar(h); g.rotation.y = k * TAU
  kit.disk(g, kind === 'birch' ? '#f2efe6' : '#6f5544', 0.05, 0.5, 0, 0, 0, 0.035, 5)
  if (kind === 'birch') { kit.ball(g, c, 0.21, 0, 0.6, 0, 0.36); kit.ball(g, c, 0.13, 0.12, 0.46, 0.05, 0.19) } else { kit.ball(g, c, 0.32, 0, 0.66, 0, 0.32); kit.ball(g, c, 0.2, 0.18, 0.52, 0.07); kit.ball(g, kind === 'maple' ? REDS[Math.floor(k * 9) % 4] : c, 0.19, -0.16, 0.56, -0.08) }
  return g
}
const hip = (kit: Kit, p: P, c: Paint, w: number, d: number, h: number, y: number, top = 0.3, x = 0, z = 0) => { const pos: number[] = [], a = w / 2, b = d / 2, u = a * top, v = b * top, q = [[-a, 0, -b], [a, 0, -b], [a, 0, b], [-a, 0, b], [-u, h, -v], [u, h, -v], [u, h, v], [-u, h, v]]; for (const [i, j, k] of [[0, 4, 1], [1, 4, 5], [1, 5, 2], [2, 5, 6], [2, 6, 3], [3, 6, 7], [3, 7, 0], [0, 7, 4], [4, 7, 5], [5, 7, 6]]) pos.push(...q[i], ...q[j], ...q[k]); const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return kit.mesh(p, g, c, x, y, z) }
/** Windows in a row on the front and the back of a wall `w` long and `d` deep. */
const panes = (kit: Kit, p: P, n: number, w: number, d: number, y: number, a = 0.06, b = 0.1, x = 0, z = 0, trim = WHITE) => { for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const u = x + ((i + 0.5) / n - 0.5) * w; kit.box(p, trim, a + 0.022, b + 0.022, 0.012, u, y - 0.011, z + (s * d) / 2); kit.box(p, dice(i + y * 9, s + w) > 0.4 ? kit.window : kit.windowOff, a, b, 0.018, u, y, z + (s * d) / 2) } }
const gable = (kit: Kit, p: P, c: Paint, len: number, d: number, h: number, y: number, x = 0, z = 0, over = 0.05) => { const r = kit.cut(p, c, [[-d / 2 - over, 0], [d / 2 + over, 0], [0, h]], len, x, y, z); r.rotation.y = Math.PI / 2; return r }

/** The house over Queen Christina's shaft. You can walk in under it from all sides, and that is how a king gets to a barrel. */
export function christina(kit: Kit, p: P) {
  const g = kit.group(p), red = '#8e2f28', pale = '#ecd9a0', H = 0.72, W = 1.06, D = 0.92, w = W / 2, d = D / 2
  for (const x of [-1, 1]) for (const z of [-1, 1]) { kit.box(g, BRICK, 0.2, H, 0.2, x * (w - 0.1), 0, z * (d - 0.1)); kit.box(g, '#8f8a83', 0.23, 0.06, 0.23, x * (w - 0.1), 0, z * (d - 0.1)) }
  for (const s of [-1, 1]) { kit.box(g, BRICK, W, 0.13, 0.12, 0, H - 0.05, s * (d - 0.07)); kit.box(g, BRICK, 0.12, 0.13, D, s * (w - 0.07), H - 0.05, 0) }
  kit.box(g, pale, W + 0.05, 0.05, D + 0.05, 0, H + 0.08, 0); kit.box(g, red, W - 0.03, 0.42, D - 0.03, 0, H + 0.13, 0); kit.box(g, pale, W + 0.04, 0.05, D + 0.04, 0, H + 0.52, 0)
  const slit = (o: P, q: number) => { kit.box(o, pale, 0.022, 0.42, 0.03, q - 0.085, 0, 0); kit.cut(o, '#2b2a33', [[-0.036, 0], [0.036, 0], [0.036, 0.2], [0, 0.27], [-0.036, 0.2]], 0.03, q, 0.08, 0) }
  for (const s of [-1, 1]) { const a = kit.group(g, 0, H + 0.13, s * (d - 0.012)); for (let i = 0; i < 6; i++) slit(a, -0.425 + i * 0.17); kit.box(a, pale, 0.022, 0.42, 0.03, 0.51, 0, 0); const b = kit.group(g, s * (w - 0.012), H + 0.13, 0); b.rotation.y = Math.PI / 2; for (let i = 0; i < 5; i++) slit(b, -0.34 + i * 0.17); kit.box(b, pale, 0.022, 0.42, 0.03, 0.42, 0, 0) }
  { const s = kit.sign(g, 'DR CHRISTINAS SCHAKT', 0.075, 0, H - 0.012, d + 0.003, { bg: '#26262d', ink: '#f6ecd2' }); s.scale.x *= 0.95 }
  hip(kit, g, DARK, W + 0.2, D + 0.2, 0.27, H + 0.57, 0.3); kit.box(g, BRICK, 0.32, 0.26, 0.29, 0, H + 0.82, 0); kit.box(g, '#b8644c', 0.38, 0.05, 0.35, 0, H + 1.02, 0); for (const x of [-0.15, -0.05, 0.05, 0.15]) for (const z of [-0.14, 0.14]) kit.box(g, BRICK, 0.055, 0.07, 0.055, x, H + 1.07, z)
  return Object.assign(g, { H })
}
/** The Soldiers' Shaft: a brick tower with battlements, and a red house that keeps it company. */
export function knekt(kit: Kit, p: P) {
  const g = kit.group(p), S = 0.62, H = 1.22, h = S / 2
  for (const s of [-1, 1]) { kit.box(g, BRICK, 0.16, H, S, s * (h - 0.08), 0, 0); kit.box(g, BRICK, S, H - 0.5, 0.1, 0, 0.5, s * (h - 0.05)) }
  kit.box(g, BRICK, S, 0.06, S, 0, H - 0.05, 0); kit.box(g, '#b8644c', S + 0.07, 0.06, S + 0.07, 0, H - 0.09, 0); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const u = -0.27 + i * 0.18; kit.box(g, BRICK, 0.1, 0.1, 0.07, u, H, s * 0.295); kit.box(g, BRICK, 0.07, 0.1, 0.1, s * 0.295, H, u) }
  for (const s of [-1, 1]) { kit.cut(g, WHITE, [[-0.075, 0], [0.075, 0], [0.075, 0.17], [0, 0.26], [-0.075, 0.17]], 0.02, 0, 0.74, s * h); kit.cut(g, kit.window, [[-0.05, 0.02], [0.05, 0.02], [0.05, 0.16], [0, 0.225], [-0.05, 0.16]], 0.03, 0, 0.74, s * h) } kit.box(g, '#c9a27a', 0.5, 0.03, 0.04, 0, 0.5, h + 0.005)
  { const s = kit.group(g, -0.78, 0, -0.06); kit.box(s, '#aaa59c', 0.96, 0.06, 0.46); kit.box(s, FALU, 0.94, 0.42, 0.44, 0, 0.05, 0); for (const x of [-0.47, 0.47]) for (const z of [-0.22, 0.22]) kit.box(s, WHITE, 0.035, 0.42, 0.035, x, 0.05, z); gable(kit, s, '#8f4f3c', 1.02, 0.46, 0.26, 0.46); kit.cut(s, FALU, [[-0.21, 0], [0.21, 0], [0, 0.22]], 0.02, -0.505, 0.46, 0).rotation.y = Math.PI / 2; panes(kit, s, 4, 0.86, 0.44, 0.2, 0.085, 0.14) }
  return g
}
/** Where the ore was sorted: diamonds of windows below, bars in front of them above. */
export function sorting(kit: Kit, p: P) {
  const g = kit.group(p); kit.box(g, '#f4efe3', 1.5, 0.3, 0.42); kit.box(g, YELLOW, 1.54, 0.26, 0.46, 0, 0.3, 0); gable(kit, g, '#9a4a35', 1.62, 0.46, 0.24, 0.56); kit.cut(g, YELLOW, [[-0.21, 0], [0.21, 0], [0, 0.2]], 1.55, 0, 0.56, 0).rotation.y = Math.PI / 2
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const o = kit.box(g, kit.windowOff, 0.1, 0.1, 0.02, -0.6 + i * 0.24, 0.09, s * 0.21); o.rotation.z = Math.PI / 4 } panes(kit, g, 7, 1.44, 0.46, 0.38, 0.09, 0.11); for (let i = 0; i < 7; i++) for (const s of [-1, 1]) kit.box(g, WHITE, 0.01, 0.11, 0.024, -0.617 + i * 0.2057, 0.38, s * 0.23)
  return g
}
/** The yellow house of the man who understood the water, with white pilasters and a red roof. `red` is the older one, with the barrel in it. */
export function manor(kit: Kit, p: P, wall: string, w = 1, h = 0.36, d = 0.46) {
  const g = kit.group(p), n = Math.round(w / 0.17); kit.box(g, '#b3aea4', w + 0.03, 0.05, d + 0.03); kit.box(g, wall, w, h, d, 0, 0.04, 0); for (const s of [-1, 1]) for (const x of [-w / 2 + 0.02, 0, w / 2 - 0.02].filter((x) => wall !== FALU || x)) kit.box(g, WHITE, 0.04, h, 0.02, x, 0.04, (s * d) / 2); kit.box(g, WHITE, w + 0.05, 0.03, d + 0.05, 0, h + 0.03, 0)
  hip(kit, g, '#a8543c', w + 0.12, d + 0.12, 0.13, h + 0.06, 0.72); hip(kit, g, '#a04c36', w * 0.8, d * 0.72, 0.15, h + 0.19, 0.5); for (const x of [-w * 0.24, w * 0.24]) kit.box(g, '#8f4a38', 0.07, 0.16, 0.07, x, h + 0.26, 0)
  panes(kit, g, n, w * 0.94, d, 0.09 + h * 0.3, 0.07, h * 0.42); kit.box(g, WHITE, 0.13, 0.22, 0.02, 0, 0.04, d / 2 + 0.004); kit.box(g, '#26262d', 0.09, 0.19, 0.03, 0, 0.04, d / 2 + 0.006); kit.box(g, '#aaa59c', 0.17, 0.04, 0.09, 0, 0, d / 2 + 0.05)
  return g
}
export function belfry(kit: Kit, p: P) { const g = kit.group(p); kit.box(g, '#9a958c', 0.26, 0.06, 0.26); for (const x of [-1, 1]) for (const z of [-1, 1]) kit.rod(g, FALU, [x * 0.12, 0.05, z * 0.12], [x * 0.07, 0.6, z * 0.07], 0.02); kit.box(g, FALU, 0.2, 0.28, 0.2, 0, 0.06, 0); kit.box(g, WHITE, 0.22, 0.02, 0.22, 0, 0.6, 0); hip(kit, g, DARK, 0.3, 0.3, 0.16, 0.62, 0.2); kit.cone(g, DARK, 0.03, 0.12, 0, 0.77, 0, 6); kit.ball(g, GOLD, 0.02, 0, 0.9, 0); kit.lathe(g, GOLD, [[0, 0.11], [0.03, 0.1], [0.045, 0.02], [0.06, 0], [0, 0]], 0, 0.44, 0, 12); return g }

/** Kristina church. It had a tower of eighty metres, and then the town burned in 1736 with everything in it. */
export function church(kit: Kit, p: P) {
  const g = kit.group(p), wall = '#f3ead6', roof = '#6f7a78'; kit.box(g, wall, 0.62, 0.5, 1.05, 0, 0, -0.12); const r = kit.cut(g, roof, [[-0.36, 0], [0.36, 0], [0.2, 0.2], [0, 0.29], [-0.2, 0.2]], 1.1, 0, 0.5, -0.12); void r
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const o = kit.cut(g, kit.window, [[-0.045, 0], [0.045, 0], [0.045, 0.2], [0, 0.26], [-0.045, 0.2]], 0.02, s * 0.312, 0.13, -0.5 + i * 0.25); o.rotation.y = Math.PI / 2 }
  const t = kit.group(g, 0, 0, 0.55); kit.box(t, wall, 0.4, 0.95, 0.4); for (const q of [0, 1, 2, 3]) { const f = kit.group(t); f.rotation.y = (q * Math.PI) / 2; for (const x of [-0.11, 0.11]) kit.cut(f, '#cfc3ab', [[-0.045, 0], [0.045, 0], [0.045, 0.15], [0, 0.2], [-0.045, 0.15]], 0.008, x, 0.27, 0.2) } for (const y of [0.52, 0.93]) kit.box(t, '#fffaf0', 0.44, 0.035, 0.44, 0, y, 0); hip(kit, t, roof, 0.46, 0.46, 0.18, 0.96, 0.6); kit.box(t, wall, 0.24, 0.17, 0.24, 0, 1.13, 0); hip(kit, t, roof, 0.3, 0.3, 0.17, 1.3, 0.12); kit.rod(t, GOLD, [0, 1.46, 0], [0, 1.62, 0], 0.01); kit.box(t, GOLD, 0.07, 0.012, 0.012, 0, 1.56, 0)
  kit.box(t, '#6a4a3a', 0.12, 0.22, 0.02, 0, 0, 0.2); for (const s of [-1, 1]) { const f = kit.disk(t, '#26262d', 0.075, 0.014, 0, 0.75, s * 0.2, 0.075, 18); f.rotation.x = (s * Math.PI) / 2; kit.box(t, GOLD, 0.009, 0.055, 0.012, 0, 0.75, s * 0.213); kit.box(t, GOLD, 0.04, 0.009, 0.012, 0.018, 0.747, s * 0.213) }
  return g
}
/** Ten o'clock, near enough. */
const hands = (kit: Kit, p: P, y: number, z: number) => { kit.box(p, '#26262d', 0.007, 0.04, 0.006, 0, y, z); kit.box(p, '#26262d', 0.007, 0.028, 0.006, -0.011, y, z).rotation.z = 1.0 }
export function townHall(kit: Kit, p: P) { const g = kit.group(p); kit.box(g, '#e9c98a', 1.25, 0.52, 0.42); kit.box(g, WHITE, 1.29, 0.035, 0.46, 0, 0.5, 0); hip(kit, g, '#5b5f66', 1.35, 0.52, 0.2, 0.53, 0.7); for (const y of [0.09, 0.32]) panes(kit, g, 8, 1.18, 0.42, y, 0.07, 0.12); kit.box(g, '#e9c98a', 0.3, 0.6, 0.45); gable(kit, g, '#5b5f66', 0.47, 0.32, 0.12, 0.6).rotation.y = 0; kit.box(g, WHITE, 0.12, 0.2, 0.02, 0, 0, 0.226); kit.box(g, '#7a4a35', 0.085, 0.17, 0.03, 0, 0, 0.226); const c = kit.disk(g, WHITE, 0.055, 0.014, 0, 0.47, 0.225, 0.055, 16); c.rotation.x = Math.PI / 2; hands(kit, g, 0.47, 0.24); kit.box(g, '#e9c98a', 0.15, 0.13, 0.15, 0, 0.72, 0); hip(kit, g, '#5b5f66', 0.2, 0.2, 0.13, 0.85, 0.1); return g }
/** The power station that made light from 1903, and now does it with oil paint. */
export function museum(kit: Kit, p: P) { const g = kit.group(p); kit.box(g, BRICK, 0.95, 0.42, 0.4); gable(kit, g, '#5b5f66', 1, 0.4, 0.17, 0.42); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { const x = -0.36 + i * 0.18; kit.cut(g, WHITE, [[-0.06, 0], [0.06, 0], [0.06, 0.2], [0, 0.26], [-0.06, 0.2]], 0.014, x, 0.09, s * 0.2); kit.cut(g, kit.window, [[-0.045, 0.015], [0.045, 0.015], [0.045, 0.19], [0, 0.235], [-0.045, 0.19]], 0.022, x, 0.09, s * 0.2) } kit.disk(g, '#93452f', 0.05, 0.8, 0.36, 0.1, -0.1, 0.04, 10); return g }
export function station(kit: Kit, p: P) { const g = kit.group(p); kit.box(g, '#f0dfb4', 1.1, 0.36, 0.34); gable(kit, g, '#8f4f3c', 1.16, 0.34, 0.15, 0.36); panes(kit, g, 7, 1.02, 0.34, 0.13, 0.065, 0.13); kit.box(g, '#f0dfb4', 0.34, 0.5, 0.38); const r = kit.cut(g, '#8f4f3c', [[-0.21, 0], [0.21, 0], [0, 0.16]], 0.44, 0, 0.5, 0); void r; panes(kit, g, 2, 0.28, 0.38, 0.32, 0.06, 0.1); const c = kit.disk(g, WHITE, 0.05, 0.02, 0, 0.53, 0.21, 0.05, 16); c.rotation.x = Math.PI / 2; hands(kit, g, 0.53, 0.231); return g }
/** Väsby, a farm of the king's: a white house with a yellow barn on either side. */
export function vasby(kit: Kit, p: P) { const g = kit.group(p); const m = manor(kit, g, '#f3ecdc', 0.95, 0.42, 0.42); m.position.z = -0.18; for (const s of [-1, 1]) { const w = home(kit, g, 'ochre', s * 0.72, 0.12, { w: 0.24, d: 0.62, h: 0.2, i: 0 }); void w } return g }

/** A wheel that water falls on, `r` in radius, that turns round z. Eighteen buckets. */
export function wheel(kit: Kit, p: P, r = 0.42, deep = 0.2) {
  const g = kit.live(p); for (const s of [-1, 1]) { kit.ring(g, '#6b4a35', r, 0.022, 0, 0, (s * deep) / 2); kit.ring(g, '#7d5a40', r * 0.8, 0.014, 0, 0, (s * deep) / 2); for (let i = 0; i < 3; i++) { const b = kit.box(g, '#7d5a40', r * 1.96, 0.032, 0.022, 0, -0.016, (s * deep) / 2), o = b.position.clone(); b.rotation.z = (i * Math.PI) / 3; b.position.set(o.x + 0.016 * Math.sin(b.rotation.z), 0, o.z) } }
  for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU, b = kit.box(g, i % 2 ? '#8a6446' : '#7a563c', 0.1, 0.014, deep, Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9 - 0.007, 0); b.rotation.z = a + 0.5 } const ax = kit.disk(g, DARK, 0.035, deep + 0.18, 0, 0, -deep / 2 - 0.09, 0.035, 10); ax.rotation.x = Math.PI / 2; return g
}
/** An ore barrel, .2 high. In blue, and with a bench, it is a royal coach. */
export function oreBarrel(kit: Kit, p: P, c = '#8a6446', bench = false) { const g = kit.live(p); kit.lathe(g, c, [[0, 0.012], [0.115, 0.012], [0.115, 0], [0.13, 0], [0.15, 0.1], [0.14, 0.2], [0.122, 0.2], [0.13, 0.1], [0.115, 0.02], [0, 0.02]], 0, 0, 0, 14); for (const y of [0.035, 0.15]) kit.disk(g, bench ? GOLD : DARK, 0.148 - (y < 0.1 ? 0.007 : 0.0), 0.02, 0, y, 0, 0.149, 14); if (bench) kit.box(g, '#d9b06a', 0.24, 0.02, 0.09, 0, 0.13, -0.05); for (const s of [-1, 1]) kit.rod(g, DARK, [s * 0.135, 0.19, 0], [0, 0.44, 0], 0.007); return g }
/** A barge that somebody has to pull. It points along +x, .8 long. */
export function pram(kit: Kit, p: P) { const g = kit.live(p), c = '#6f5038'; kit.cut(g, c, [[-0.34, -0.03], [0.34, -0.03], [0.42, 0.09], [-0.42, 0.09]], 0.24); kit.box(g, '#8a6a4c', 0.7, 0.012, 0.2, 0, 0.088, 0); for (const s of [-1, 1]) kit.box(g, '#87633f', 0.84, 0.025, 0.018, 0, 0.09, s * 0.115); return g }
export const chunk = (kit: Kit, p: P, x: number, y: number, z: number, r: number, i: number) => { const o = kit.mesh(p, new T.IcosahedronGeometry(r, 0), i % 4 === 0 ? SILVER : i % 2 ? ORE : '#767b84', x, y, z); o.rotation.set(i, i * 2, 0); o.scale.y = 0.8; return o }
/** A Swedish red-and-white, .3 tall, along +x. `nod` lets her graze. */
export function cow(kit: Kit, p: P, i = 0) {
  const g = kit.live(p), c = ['#a8482e', '#b5552f', '#96402b'][i % 3], w = '#fbf4e6'; kit.ball(g, c, 0.15, 0, 0.2, 0, 0.078, 0.075); kit.ball(g, w, 0.07, -0.04, 0.185, 0.03, 0.06, 0.052); kit.ball(g, w, 0.06, 0.07, 0.17, -0.025, 0.055, 0.056); kit.ball(g, '#f2b8a8', 0.032, -0.07, 0.125, 0)
  const n = kit.live(g, 0.13, 0.22, 0); kit.ball(n, c, 0.055, 0.05, 0.03, 0, 0.042, 0.04); kit.ball(n, '#f2c4b2', 0.027, 0.098, 0.018, 0); for (const s of [-1, 1]) { kit.ball(n, c, 0.024, 0.02, 0.045, s * 0.05, 0.012); kit.ball(n, '#241d2b', 0.007, 0.075, 0.048, s * 0.026); kit.rod(g, w, [-0.13, 0.22, 0], [-0.165, 0.09, 0], 0.007) } kit.ball(n, w, 0.02, 0.08, 0.05, 0)
  const legs = [[0.09, 1], [0.09, -1], [-0.1, 1], [-0.1, -1]].map(([x, s]) => { const l = kit.live(g, x, 0.15, s * 0.042); kit.rod(l, c, [0, 0, 0], [0, -0.09, 0], 0.017); kit.rod(l, w, [0, -0.08, 0], [0, -0.15, 0], 0.015); return l })
  return Object.assign(g, { walk(k: number, t: number) { legs.forEach((l, j) => (l.rotation.z = 0.4 * k * Math.sin(t * 6 + (j % 3 ? Math.PI : 0)))) }, nod(k: number) { n.rotation.z = -1.0 * k } })
}
export function cock(kit: Kit, p: P) { const g = kit.live(p); kit.ball(g, '#c9672e', 0.075, 0, 0.12, 0, 0.055, 0.05); for (const [a, c] of [[0.6, '#1f4f46'], [1, '#2a6b5a'], [1.4, '#173d38']] as const) kit.ball(g, c, 0.055, -0.1 + 0.02 * a, 0.12 + 0.055 * a, 0, 0.022, 0.016).rotation.z = -a; for (const s of [-1, 1]) kit.rod(g, '#e8a83a', [0.01, 0.075, s * 0.02], [0.012, 0, s * 0.022], 0.007); const n = kit.live(g, 0.05, 0.14, 0); kit.rod(n, '#e2983a', [0, 0, 0], [0.025, 0.08, 0], 0.028); kit.ball(n, '#e2983a', 0.03, 0.03, 0.1, 0); for (let i = 0; i < 3; i++) kit.ball(n, '#d8302a', 0.014, 0.012 + i * 0.016, 0.133, 0); kit.ball(n, '#d8302a', 0.012, 0.05, 0.078, 0, 0.018); kit.cone(n, '#e8b93a', 0.01, 0.035, 0.052, 0.1, 0, 5).rotation.z = -Math.PI / 2; for (const s of [-1, 1]) kit.ball(n, '#241d2b', 0.006, 0.042, 0.108, s * 0.022); return Object.assign(g, { neck: n }) }
export function duck(kit: Kit, p: P, drake = true) { const g = kit.live(p); kit.ball(g, drake ? '#b9b4aa' : '#9a7a58', 0.055, 0, 0.03, 0, 0.034, 0.036); kit.cone(g, drake ? '#4a4038' : '#7a5e44', 0.02, 0.04, -0.045, 0.035, 0, 6).rotation.z = 1.1; const n = kit.live(g, 0.035, 0.045, 0); if (drake) kit.disk(n, '#ffffff', 0.017, 0.007, 0, 0.004, 0); kit.ball(n, drake ? '#1f7a4c' : '#8a6a4a', 0.024, 0.008, 0.032, 0, 0.026); kit.box(n, '#efb03a', 0.028, 0.008, 0.02, 0.038, 0.024, 0); for (const s of [-1, 1]) kit.ball(n, '#1d1a22', 0.005, 0.02, 0.04, s * 0.018); return Object.assign(g, { neck: n }) }
/** A town house of wood in one of the colours of Sala, .3 deep, along the street. */
export function rowHouse(kit: Kit, p: P, wall: string, w: number, h: number, d: number, i: number) {
  const g = kit.group(p), roof = ['#a8543c', '#8f4f3c', '#5b5f66', '#b0603f'][i % 4]; kit.box(g, '#a39e95', w + 0.01, 0.03, d + 0.01); kit.box(g, wall, w, h, d, 0, 0.02, 0); gable(kit, g, roof, w + 0.03, d, 0.13 + 0.04 * dice(i, 3), h + 0.02); const n = Math.max(2, Math.round(w / 0.13)), fl = h > 0.3 ? 2 : 1; for (let f = 0; f < fl; f++) panes(kit, g, n, w * 0.94, d, 0.07 + (f * h) / fl, 0.05, 0.085)
  kit.box(g, ['#5a7a6a', '#7a4a35', '#3f5670'][i % 3], 0.055, 0.12, 0.026, ((i % n) + 0.5 - n / 2) * ((w * 0.94) / n), 0.02, d / 2 + 0.002); kit.box(g, '#8f4a38', 0.05, 0.12, 0.05, w * 0.22, h + 0.1, 0); return g
}
export function excavator(kit: Kit, p: P) { const g = kit.live(p), y = '#efb32e'; for (const s of [-1, 1]) kit.box(g, '#2c2b33', 0.3, 0.08, 0.07, 0, 0, s * 0.09); const top = kit.live(g, 0, 0.09, 0); kit.box(top, y, 0.24, 0.12, 0.2, -0.05, 0, 0); kit.box(top, '#33405a', 0.1, 0.13, 0.09, 0.05, 0.04, 0.06); const arm = kit.live(top, 0.08, 0.08, -0.03); kit.rod(arm, y, [0, 0, 0], [0.2, 0.2, 0], 0.022); const fore = kit.live(arm, 0.2, 0.2, 0); kit.rod(fore, y, [0, 0, 0], [0.12, -0.2, 0], 0.018); kit.box(fore, '#3b3a42', 0.09, 0.07, 0.1, 0.11, -0.26, 0); return { g, top, arm, fore } }
