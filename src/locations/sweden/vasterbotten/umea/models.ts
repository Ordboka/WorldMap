// What stands in Umeå: birches that have just come into leaf, brick from the years after the fire, and white, glass and larch from the years after that. After photographs.
import * as T from 'three'
import { TAU, dice } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { bus as anyBus } from '../../vehicles'

type P = T.Object3D
export const LEAF = ['#a9d65a', '#bade6a', '#9ccc50'], BRICK = '#a9452f', STONE = '#ead9b8', COPPER = '#5f9a86', SLATE = '#3f454d', LARCH = '#c08a55'

/** A birch in the first week of June, `h` times about 1 high: a white stem, hanging twigs, and green that is nearly yellow. */
export function birch(kit: Kit, p: P, x: number, z: number, h = 0.6, y = 0, i = Math.floor(x * 7 + z * 13)) {
  const g = kit.group(p, x, y, z); g.scale.setScalar(h); g.rotation.y = dice(x, z) * TAU; const c = LEAF[((i % 3) + 3) % 3]
  kit.disk(g, '#fbf8f2', 0.032, 0.72, 0, 0, 0, 0.016, 6); for (const v of [0.1, 0.22, 0.33]) kit.box(g, '#3a3536', 0.05, 0.018, 0.05, 0.003, v, 0)
  for (const [u, v, w, r] of [[0, 0.78, 0, 0.17], [0.13, 0.6, 0.05, 0.13], [-0.12, 0.63, -0.06, 0.13], [0.02, 0.56, -0.13, 0.11], [-0.03, 0.54, 0.13, 0.11], [0, 0.98, 0, 0.1]] as const) kit.mesh(g, new T.IcosahedronGeometry(r, 0), v > 0.9 || w > 0.1 ? LEAF[(((i + 1) % 3) + 3) % 3] : c, u, v, w).scale.y = 1.35
  return g
}
/** A pine of the north: a long red stem and a small dark crown. */
export function pine(kit: Kit, p: P, x: number, z: number, h = 0.8, y = 0) {
  const g = kit.group(p, x, y, z); g.scale.setScalar(h); g.rotation.y = dice(x, z) * TAU; kit.disk(g, '#a9664a', 0.036, 0.8, 0, 0, 0, 0.022, 6)
  for (const [u, v, w, r] of [[0, 0.92, 0, 0.17], [0.12, 0.76, 0.03, 0.13], [-0.11, 0.8, -0.05, 0.12], [0.01, 0.7, -0.12, 0.1]] as const) kit.mesh(g, new T.IcosahedronGeometry(r, 0), dice(x, v) > 0.5 ? '#4d7f4a' : '#437444', u, v, w).scale.y = 0.72
  return g
}
const windows = (kit: Kit, g: P, w: number, d: number, ys: number[], n: number, m: number, size: [number, number], trim: string) => { for (const y of ys) { for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const x = ((i + 0.5) / n - 0.5) * w; kit.box(g, trim, size[0] + 0.02, size[1] + 0.02, 0.012, x, y - 0.01, (s * d) / 2); kit.box(g, dice(i, y * 9 + s) > 0.4 ? kit.window : kit.windowOff, size[0], size[1], 0.018, x, y, (s * d) / 2) } for (let i = 0; i < m; i++) for (const s of [-1, 1]) { const z = ((i + 0.5) / m - 0.5) * d; kit.box(g, trim, 0.012, size[1] + 0.02, size[0] + 0.02, (s * w) / 2, y - 0.01, z); kit.box(g, dice(i + 3, y * 9 + s) > 0.4 ? kit.window : kit.windowOff, 0.018, size[1], size[0], (s * w) / 2, y, z) } } }
/** A roof with a flat top, sloping to all four sides. */
const hip = (kit: Kit, g: P, c: string, w: number, d: number, h: number, y: number, x = 0, z = 0, top = 0.62) => { const m = kit.mesh(g, new T.CylinderGeometry(top * Math.SQRT1_2, Math.SQRT1_2, h, 4, 1).rotateY(Math.PI / 4).translate(0, h / 2, 0), c, x, y, z); m.scale.set(w, 1, d); return m }
/** A stepped gable with a clock in it, as on the town hall. */
const stepped = (kit: Kit, g: P, c: string, w: number, h: number, depth: number, x: number, y: number, z: number, clock: boolean) => { const a = w / 2, o: P2[] = [[-a, 0]]; for (let i = 0; i < 4; i++) o.push([-a * (1 - i * 0.24), (h * (i + 1)) / 4 - h * 0.06], [-a * (1 - (i + 1) * 0.24), (h * (i + 1)) / 4 - h * 0.06]); const all = [...o, ...o.map(([u, v]): P2 => [-u, v]).reverse()]; kit.cut(g, c, all, depth, x, y, z); if (clock) for (const s of [-1, 1]) { const f = kit.disk(g, '#fffdf4', w * 0.17, 0.012, x, y + h * 0.42, z + (s * depth) / 2 - 0.006, w * 0.17, 18); f.rotation.x = Math.PI / 2; kit.box(g, '#26222a', 0.008, w * 0.12, 0.018, x, y + h * 0.42, z + (s * depth) / 2); kit.box(g, '#26222a', w * 0.09, 0.008, 0.018, x + w * 0.04, y + h * 0.42, z + (s * depth) / 2) } }

/** The town hall of 1890, with its front to the river. `snow` is what lies on the roof in winter. */
export function townHall(kit: Kit, p: P, snow?: string) {
  const g = kit.group(p), W = 1.3, D = 0.42, H = 0.4
  kit.box(g, '#8d8478', W + 0.03, 0.05, D + 0.03); kit.box(g, BRICK, W, H, D, 0, 0.04, 0); for (const y of [0.24, 0.43]) kit.box(g, STONE, W + 0.02, 0.014, D + 0.02, 0, y, 0)
  windows(kit, g, W, D, [0.1, 0.285], 11, 3, [0.05, 0.095], STONE); hip(kit, g, snow ?? SLATE, W + 0.05, D + 0.05, 0.17, H + 0.04)
  for (const x of [-0.42, 0, 0.42]) { kit.box(g, BRICK, x ? 0.26 : 0.3, H + 0.03, D + 0.1, x, 0.03, 0); stepped(kit, g, BRICK, x ? 0.26 : 0.32, x ? 0.22 : 0.32, D + 0.1, x, H + 0.06, 0, !x); for (const y of [0.1, 0.285]) for (const s of [-1, 1]) for (const u of [-0.06, 0.06]) kit.box(g, kit.window, 0.05, 0.095, 0.012, x + u, y, s * (D / 2 + 0.053)) }
  for (const s of [-1, 1]) { const t = kit.group(g, s * (W / 2), 0, D / 2 - 0.02); kit.disk(t, BRICK, 0.09, 0.62, 0, 0.02, 0, 0.09, 8); kit.disk(t, STONE, 0.1, 0.02, 0, 0.6, 0, 0.1, 8); kit.lathe(t, snow ?? COPPER, [[0.1, 0], [0.105, 0.05], [0.06, 0.13], [0.03, 0.15], [0.03, 0.2], [0.012, 0.24], [0, 0.36]], 0, 0.62, 0, 10); for (const a of [0.5, 1.6, 2.7]) kit.box(t, kit.window, 0.035, 0.09, 0.02, Math.cos(a) * 0.086, 0.4, Math.sin(a) * 0.086).rotation.y = Math.PI / 2 - a }
  for (const x of [-0.25, 0.22]) kit.box(g, '#b8573c', 0.06, 0.16, 0.05, x, H + 0.14, -0.05); kit.box(g, '#5a2f26', 0.09, 0.14, 0.02, 0, 0.04, D / 2 + 0.05); return g
}
/** The town church, in brick, rebuilt after the fire. The door faces +z. */
export function church(kit: Kit, p: P) {
  const g = kit.group(p), wall = '#a84a36', roof = '#4b555c', W = 0.36, H = 0.36
  const nave = (w: number, d: number, h: number, up: number, x: number, z: number, turn: number) => { const n = kit.group(g, x, 0, z); n.rotation.y = turn; kit.cut(n, wall, [[-w / 2, 0], [w / 2, 0], [w / 2, h], [0, h + up], [-w / 2, h]], d); const s = Math.atan2(up, w / 2), l = Math.hypot(up, w / 2) + 0.04; for (const k of [-1, 1]) { const r = kit.box(n, roof, l, 0.025, d + 0.03, (k * w) / 4 + k * 0.012, h + up / 2 - 0.004, 0); r.rotation.z = -k * s } for (const k of [-1, 1]) for (let i = 0; i < Math.round(d / 0.16); i++) { const v = (i + 0.5) * 0.16 - Math.round(d / 0.16) * 0.08; kit.box(n, STONE, 0.014, 0.2, 0.06, (k * w) / 2, 0.09, v); kit.box(n, kit.window, 0.02, 0.18, 0.042, (k * w) / 2, 0.1, v) } return n }
  nave(W, 1, H, 0.27, 0, -0.1, 0); nave(0.34, 0.74, H, 0.25, 0, -0.22, Math.PI / 2)
  const apse = kit.disk(g, wall, 0.16, H, 0, 0, -0.6, 0.16, 10); void apse; kit.cone(g, roof, 0.18, 0.2, 0, H, -0.6, 10)
  const t = kit.group(g, 0, 0, 0.5); kit.box(t, wall, 0.24, 0.82, 0.24); for (const y of [0.4, 0.8]) kit.box(t, STONE, 0.255, 0.018, 0.255, 0, y, 0); for (const s of [-1, 1]) { kit.box(t, kit.window, 0.045, 0.15, 0.25, s * 0.05, 0.56, 0); kit.box(t, kit.window, 0.25, 0.15, 0.045, 0, 0.56, s * 0.05) } kit.box(t, '#5a2f26', 0.1, 0.17, 0.25, 0, 0, 0.004)
  for (const a of [0, 1, 2, 3]) { const q = kit.group(t); q.rotation.y = (a * Math.PI) / 2; kit.cut(q, wall, [[-0.12, 0], [0.12, 0], [0, 0.2]], 0.02, 0, 0.81, 0.11); const f = kit.disk(q, '#fffdf4', 0.045, 0.01, 0, 0.875, 0.118, 0.045, 14); f.rotation.x = Math.PI / 2; kit.cone(t, COPPER, 0.03, 0.14, Math.cos((a + 0.5) * Math.PI / 2) * 0.15, 0.82, Math.sin((a + 0.5) * Math.PI / 2) * 0.15, 6) }
  kit.cone(t, COPPER, 0.135, 0.74, 0, 0.84, 0, 8); kit.ball(t, '#f0c04a', 0.018, 0, 1.6, 0); kit.box(t, '#f0c04a', 0.01, 0.08, 0.01, 0, 1.6, 0); kit.box(t, '#f0c04a', 0.045, 0.01, 0.01, 0, 1.645, 0); return g
}
/** The station of 1896: dark brick, a green roof, and a clock over the door. The front looks along +z. */
export function station(kit: Kit, p: P) {
  const g = kit.group(p), wall = '#8f3f31', band = '#d3a25f', roof = COPPER, W = 1.3, D = 0.32, H = 0.27
  kit.box(g, '#7b7268', W + 0.03, 0.04, D + 0.03); kit.box(g, wall, W, H, D, 0, 0.03, 0); windows(kit, g, W, D, [0.09], 12, 2, [0.045, 0.12], band); kit.box(g, band, W + 0.015, 0.014, D + 0.015, 0, 0.245, 0); hip(kit, g, roof, W + 0.06, D + 0.07, 0.15, H + 0.03, 0, 0, 0.75)
  for (const x of [-0.5, 0, 0.5]) { kit.box(g, wall, 0.26, H + 0.1, D + 0.07, x, 0.03, 0); kit.cut(g, wall, [[-0.13, 0], [0.13, 0], [0.03, 0.15], [-0.03, 0.15]], D + 0.07, x, H + 0.13, 0); const s = Math.atan2(0.17, 0.14); for (const k of [-1, 1]) { const r = kit.box(g, roof, 0.2, 0.018, D + 0.1, x + k * 0.085, H + 0.195, 0); r.rotation.z = -k * s } for (const z of [-1, 1]) for (const u of [-0.06, 0.06]) kit.box(g, kit.window, 0.05, 0.09, 0.012, x + u, 0.24, z * (D / 2 + 0.038)) }
  for (const z of [-1, 1]) { const f = kit.disk(g, '#fffdf4', 0.05, 0.012, 0, 0.42, z * (D / 2 + 0.045) - 0.006, 0.05, 18); f.rotation.x = Math.PI / 2; kit.box(g, '#26222a', 0.007, 0.038, 0.018, 0, 0.42, z * (D / 2 + 0.045)); kit.box(g, '#5a2f26', 0.1, 0.15, 0.02, 0, 0.03, z * (D / 2 + 0.036)) }
  return g
}
/** “Green Fire” by Vicke Lindstrand: three flames of glass in front of the station. */
export function greenFire(kit: Kit, p: P) {
  const g = kit.group(p), glass = new T.MeshStandardMaterial({ color: '#2f9a55', emissive: '#1f7a3c', emissiveIntensity: 0.35, roughness: 0.15 }); kit.disk(g, '#55504d', 0.2, 0.04, 0, 0, 0, 0.19, 20)
  for (const [x, z, h, a] of [[0, 0, 0.62, 0.3], [-0.09, 0.03, 0.46, 1.2], [0.09, 0.02, 0.52, -0.5]]) for (let i = 0; i < 9; i++) { const k = i / 8, w = 0.1 * (0.45 + 1.1 * Math.sin(Math.min(1, k * 1.05) * Math.PI) * (1 - k * 0.35)); kit.box(g, glass, w, h / 9 + 0.003, w * 0.42, x + 0.014 * Math.sin(k * 5 + a), 0.04 + (i * h) / 9, z).rotation.y = a + k * 1.5 }
  return g
}
/** Kulturväven by the river: white bands like bark, round corners, and a tower with a hotel in it. */
export function vaven(kit: Kit, p: P) {
  const g = kit.group(p), white = '#f7f7f3', dark = kit.glow('#ffd89a', '#46566b', 0.9)
  const slab = (c: string | T.Material, w: number, d: number, h: number, x: number, y: number, z: number) => { const r = Math.min(w, d) * 0.3, s = new T.Shape(), a = w / 2, b = d / 2; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b); return kit.mesh(g, new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 4 }).rotateX(-Math.PI / 2), c, x, y, z) }
  for (let i = 0; i < 5; i++) { const w = 0.92 + 0.05 * Math.sin(i * 1.7), off = 0.03 * Math.sin(i * 2.1); slab(dark, w - 0.03, 0.4, 0.05, 0.12 + off, i * 0.115, 0); slab(white, w, 0.43, 0.066, 0.12 + off, 0.05 + i * 0.115, 0) }
  for (let i = 0; i < 9; i++) { const off = 0.012 * Math.sin(i * 1.9); slab(dark, 0.38, 0.36, 0.05, -0.48 + off, i * 0.115, -0.02); slab(white, 0.4, 0.38, 0.066, -0.48 + off, 0.05 + i * 0.115, -0.02) }
  return g
}
/** Bildmuseet: seven floors in larch, with windows wherever somebody wanted to look out. The glass faces the river (+z). */
export function bildmuseet(kit: Kit, p: P) {
  const g = kit.group(p), glass = kit.glow('#ffdf9e', '#7fa9b4', 0.9), H = 0.98
  kit.box(g, LARCH, 0.42, H, 0.42); for (let f = 0; f < 7; f++) for (let i = 0; i < 12; i++) if ((i + f) % 2) for (const s of [-1, 1]) { kit.box(g, f % 2 ? '#b57e4b' : '#cb9763', 0.018, H / 7, 0.006, -0.19 + i * 0.0345, (f * H) / 7, s * 0.211); kit.box(g, f % 2 ? '#b57e4b' : '#cb9763', 0.006, H / 7, 0.018, s * 0.211, (f * H) / 7, -0.19 + i * 0.0345) }
  kit.box(g, glass, 0.36, 0.27, 0.43, 0, 0.03, 0); kit.box(g, LARCH, 0.43, 0.03, 0.434, 0, 0.29, 0)
  for (const [x, y, w, h] of [[-0.1, 0.38, 0.1, 0.08], [0.1, 0.42, 0.13, 0.06], [-0.05, 0.54, 0.2, 0.05], [0.13, 0.6, 0.07, 0.09], [-0.12, 0.68, 0.07, 0.07], [0.04, 0.74, 0.13, 0.05], [-0.1, 0.86, 0.09, 0.06], [0.12, 0.86, 0.06, 0.06]]) { kit.box(g, glass, w, h, 0.432, x, y, 0); kit.box(g, glass, 0.432, h, w, 0, y + 0.03, -x) }
  // The schools of art, design and architecture around it are in larch as well, and lower.
  for (const [x, z, w, h, d] of [[-0.62, -0.05, 0.6, 0.36, 0.36], [0.6, -0.12, 0.6, 0.3, 0.38]]) { kit.box(g, LARCH, w, h, d, x, 0, z); for (let i = 0; i < 6; i++) for (const y of h > 0.33 ? [0.05, 0.15, 0.25] : [0.05, 0.17]) for (const s of [-1, 1]) kit.box(g, dice(i, y * 7) > 0.4 ? glass : kit.windowOff, w / 11, 0.055, 0.012, x + ((i + 0.5) / 6 - 0.5) * w, y, z + (s * d) / 2) }
  return g
}
/** Ultra's electric buses. Points along +x. */
export const greenBus = (kit: Kit, p: P, to?: string, len = 0.62) => { const g = kit.live(p); anyBus(kit, g, 'ultra', { len, h: 0.17, w: 0.13, y: 0.035, to }); return g }
/** Where they charge: a green arm that reaches over the roof. The bus stands under it along +x, and the arm comes from -z. */
export function charger(kit: Kit, p: P) { const g = kit.group(p), c = '#3f9f38'; kit.box(g, c, 0.09, 0.44, 0.06, 0.02, 0, -0.16); kit.box(g, c, 0.09, 0.05, 0.26, 0.02, 0.4, -0.05); kit.box(g, c, 0.2, 0.05, 0.16, 0, 0.36, 0.03); for (const x of [-0.05, 0, 0.05]) kit.rod(g, '#33394a', [x, 0.37, 0.03], [x * 0.7, 0.23, 0.03], 0.006); return g }
/** The puma of Listen: she has just jumped onto the roof of her cage. Looks along +x. */
export function puma(kit: Kit, p: P) {
  const g = kit.live(p), red = new T.MeshStandardMaterial({ color: '#d0142c', roughness: 0.22, emissive: '#7a0616', emissiveIntensity: 0.25 }), gold = '#f3c13a', bar = '#d9dcdd', H = 0.46
  kit.box(g, '#8d8a86', 0.46, 0.04, 0.3); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const x = -0.18 + i * 0.072; kit.tube(g, bar, [[x, 0.04, s * 0.12], [x, H * 0.6, s * 0.12], [x + (i > 3 ? 0.03 : 0), H - 0.01, s * (i > 3 ? 0.15 : 0.12)]], 0.008) } kit.box(g, bar, 0.46, 0.025, 0.28, 0, H - 0.01, 0)
  const c = kit.live(g, 0, H + 0.015, 0)
  // Sitting on her haunches, with straight front legs and her neck stretched out.
  kit.ball(c, red, 0.1, -0.1, 0.085, 0, 0.1, 0.085); const back = kit.ball(c, red, 0.17, 0, 0.15, 0, 0.075, 0.07); back.rotation.z = 0.72; for (const s of [-1, 1]) { kit.ball(c, red, 0.062, -0.08, 0.055, s * 0.066, 0.055, 0.036); kit.rod(c, red, [-0.06, 0.014, s * 0.075], [0.02, 0.014, s * 0.08], 0.018); kit.rod(c, red, [0.075, 0.2, s * 0.045], [0.1, 0.02, s * 0.05], 0.024); kit.ball(c, red, 0.03, 0.115, 0.016, s * 0.05, 0.016, 0.024) } kit.ball(c, red, 0.075, 0.08, 0.215, 0, 0.082, 0.07)
  kit.tube(c, red, [[-0.17, 0.05, 0], [-0.24, 0.04, 0.02], [-0.27, 0.0, 0.05], [-0.25, -0.05, 0.08]], 0.016)
  const head = kit.live(c, 0.115, 0.27, 0); kit.rod(head, red, [-0.05, -0.05, 0], [0.06, 0.045, 0], 0.046); kit.ball(head, red, 0.052, 0.075, 0.06, 0, 0.044, 0.044); const up = kit.group(head, 0.1, 0.062, 0); up.rotation.z = 0.5; kit.box(up, red, 0.072, 0.026, 0.05, 0.03, 0, 0); kit.box(up, gold, 0.06, 0.012, 0.038, 0.03, -0.01, 0); for (const s of [-1, 1]) { kit.cone(up, '#fff8e0', 0.007, 0.024, 0.058, -0.03, s * 0.014, 5).rotation.x = 0; const e = kit.cone(head, red, 0.016, 0.032, 0.05, 0.09, s * 0.03, 5); e.rotation.x = s * 0.3; kit.ball(head, gold, 0.008, 0.105, 0.082, s * 0.028) }
  const jaw = kit.live(head, 0.095, 0.04, 0); kit.box(jaw, red, 0.066, 0.02, 0.042, 0.03, -0.012, 0); kit.box(jaw, gold, 0.056, 0.01, 0.032, 0.03, 0.006, 0); jaw.rotation.z = -0.55
  return Object.assign(g, { cat: c, head, jaw })
}
/** One of the hospital's red houses from the 1930s. */
export function ward(kit: Kit, p: P, x: number, z: number, y: number, turn = 0, w = 0.8, wall = '#c4523c') { const g = kit.group(p, x, y, z); g.rotation.y = turn; kit.box(g, '#9a948a', w + 0.02, 0.04, 0.34); kit.box(g, wall, w, 0.42, 0.32, 0, 0.03, 0); windows(kit, g, w, 0.32, [0.08, 0.2, 0.32], Math.round(w / 0.11), 2, [0.045, 0.07], '#f6efe0'); hip(kit, g, '#5d5f63', w + 0.06, 0.38, 0.13, 0.45, 0, 0, 0.7); kit.box(g, '#5a3528', 0.07, 0.1, 0.012, 0, 0.03, 0.164); return g }
/** Two arms and a cross of iron on a long red bicycle: how most people here get about. Points along +x. */
export function bicycle(kit: Kit, p: P, c: string) { const g = kit.live(p); for (const x of [-0.075, 0.075]) kit.ring(g, '#26242b', 0.045, 0.006, x, 0.05, 0); for (const [a, b] of [[[-0.075, 0.05, 0], [-0.02, 0.12, 0]], [[-0.02, 0.12, 0], [0.055, 0.115, 0]], [[-0.075, 0.05, 0], [0, 0.05, 0]], [[0, 0.05, 0], [0.055, 0.115, 0]], [[0, 0.05, 0], [-0.025, 0.14, 0]], [[0.075, 0.05, 0], [0.05, 0.15, 0]]] as [[number, number, number], [number, number, number]][]) kit.rod(g, c, a, b, 0.007); kit.rod(g, '#33394a', [0.05, 0.15, -0.03], [0.05, 0.15, 0.03], 0.006); kit.box(g, '#33394a', 0.04, 0.012, 0.022, -0.027, 0.14, 0); return g }
