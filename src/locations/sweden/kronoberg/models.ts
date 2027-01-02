import * as T from 'three'
import { TAU, dice, lerp } from '@/engine/ease'
import type { Kit, P3 } from '@/engine/kit'

/** The colours of the glassworks, in the order of the rainbow. */
export const GLASS = ['#e23b4e', '#f0862e', '#f4c93a', '#45b56a', '#2f9fd8', '#3d59c4', '#8f4fb8']
/** Coloured glass that catches the light. One paint for each colour, so that it can be merged. */
const paints = new WeakMap<Kit, Map<string, T.Material>>()
export const glass = (kit: Kit, color: string, opacity = 0.72) => {
  let all = paints.get(kit); if (!all) paints.set(kit, (all = new Map()))
  const key = color + opacity; let m = all.get(key)
  if (!m) { const q = kit.glass(color, opacity); q.emissive = new T.Color(color); q.emissiveIntensity = 0.32; q.roughness = 0.08; all.set(key, (m = q)) }
  return m
}
export const fine = (m: T.Object3D) => { m.traverse((o) => { o.castShadow = false }); return m }

/** Birch and beech with leaves that are a week old. */
export function leafy(kit: Kit, p: T.Object3D, x: number, z: number, h: number, y: number, i = 0) {
  const g = kit.group(p, x, y, z), birch = i % 3 > 0, c = birch ? ['#a8d64a', '#95cb45', '#b9de62'][i % 3] : ['#8cc63f', '#7dba3c', '#9ed04e'][(i >> 2) % 3]; g.scale.setScalar(h); g.rotation.y = i
  kit.disk(g, birch ? '#f4f1e8' : '#8a7a68', 0.05, 0.5, 0, 0, 0, 0.035, 6)
  if (birch) { kit.ball(g, c, 0.21, 0, 0.66, 0, 0.33, 0.21); kit.ball(g, c, 0.15, 0.1, 0.5, 0.05, 0.2, 0.15) } else { kit.ball(g, c, 0.31, 0, 0.64, 0, 0.29, 0.31); kit.ball(g, c, 0.21, 0.19, 0.52, 0.08, 0.18, 0.2) }
  return g
}
/** An apple tree or a bird cherry, white with a little pink. */
export function blossom(kit: Kit, p: T.Object3D, x: number, z: number, h: number, y: number, i = 0) {
  const g = kit.group(p, x, y, z); g.scale.setScalar(h); g.rotation.y = i * 1.7; kit.disk(g, '#7a6250', 0.05, 0.36, 0, 0, 0, 0.04, 6)
  kit.ball(g, ['#fff3f3', '#fbdbe2', '#ffffff'][i % 3], 0.3, 0, 0.52, 0, 0.24, 0.3); kit.ball(g, ['#fbdbe2', '#ffffff', '#f7c9d4'][i % 3], 0.18, 0.18, 0.44, 0.08, 0.15, 0.18); return g
}
/** A white country church, tower to the west. */
export function church(kit: Kit, p: T.Object3D, x: number, z: number, y: number, size = 1) {
  const g = kit.group(p, x, y, z), roof = '#4b4a50'; g.scale.setScalar(size); g.rotation.y = 0.12 * Math.sin(x * 3)
  kit.box(g, '#f8f4ea', 0.36, 0.2, 0.2, 0.08, 0, 0); const r = kit.cut(g, roof, [[-0.13, 0], [0.13, 0], [0, 0.13]], 0.38, 0.08, 0.2, 0); r.rotation.y = Math.PI / 2
  kit.box(g, '#f8f4ea', 0.15, 0.38, 0.15, -0.16, 0, 0); kit.cone(g, roof, 0.12, 0.2, -0.16, 0.38, 0, 4).rotation.y = Math.PI / 4; kit.ball(g, '#e2b04a', 0.014, -0.16, 0.6, 0)
  for (const u of [0, 0.12]) for (const s of [-1, 1]) kit.box(g, kit.window, 0.04, 0.09, 0.01, u, 0.06, s * 0.1)
}
/** A wall of the stones that somebody carried off the field, one by one. */
export function wall(kit: Kit, p: T.Object3D, a: [number, number], b: [number, number], floor: (x: number, z: number) => number, seed = 1) {
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(long / 0.075)
  for (let i = 0; i <= n; i++) { const k = i / n, x = lerp(a[0], b[0], k), z = lerp(a[1], b[1], k), s = 0.034 + 0.018 * dice(i, seed); kit.box(p, ['#a9a69c', '#8f8d86', '#bdb9ac', '#7f8a72'][Math.floor(dice(i, seed + 1) * 4)], s * 1.8, s * 1.5, s * 1.4, x, floor(x, z) - 0.012, z).rotation.y = dice(i, seed + 2) * 3 }
}
/** A glassworks: a red hall, a chimney, and behind it a heap of everything that broke. */
export function works(kit: Kit, p: T.Object3D, x: number, z: number, y: number) {
  const g = kit.group(p, x, y, z), roof = '#5b5560'
  const hall = kit.group(g, 0, 0, -0.08); kit.box(hall, '#9b3a2c', 0.6, 0.2, 0.3); const r = kit.cut(hall, roof, [[-0.19, 0], [0.19, 0], [0, 0.14]], 0.64, 0, 0.2, 0); r.rotation.y = Math.PI / 2; kit.box(hall, roof, 0.3, 0.09, 0.1, 0, 0.29, 0)
  for (let i = 0; i < 5; i++) { kit.box(hall, '#f8f4ea', 0.085, 0.11, 0.012, -0.22 + i * 0.11, 0.05, 0.151); kit.box(hall, glass(kit, GLASS[(i * 2) % 7], 0.9), 0.065, 0.09, 0.02, -0.22 + i * 0.11, 0.06, 0.151) }
  kit.disk(g, '#a5533e', 0.055, 0.78, 0.38, 0, -0.16, 0.036, 10); kit.disk(g, '#e8e2d4', 0.04, 0.04, 0.38, 0.72, -0.16, 0.039, 10)
  for (let i = 0; i < 26; i++) { const a = i * 2.4, d = 0.17 * Math.sqrt(i / 26); fine(kit.cone(g, glass(kit, GLASS[i % 7], 0.85), 0.035, 0.05 + 0.05 * dice(i, 3), -0.24 + Math.cos(a) * d, 0.11 * (1 - d / 0.19), 0.26 + Math.sin(a) * d * 0.7, 4)).rotation.set(dice(i, 4), i, dice(i, 5)) }
  return Array.from({ length: 3 }, () => { const q = kit.live(g, 0.38, 0.8, -0.16); fine(kit.ball(q, '#f4f2ec', 0.07, 0, 0, 0, 0.055)); return q })
}

/** Seven bands in the sky, or what is left of them near the ground. */
export function rainbow(kit: Kit, p: T.Object3D, r: number, wide: number) {
  const pos: number[] = [], col: number[] = [], n = 72, c = new T.Color(), last = GLASS.length
  for (let b = 0; b < last; b++) { c.set(GLASS[b]); for (let i = 0; i < n; i++) { const at = (a: number, q: number) => { const k = (a / n) * Math.PI, d = r - (q * wide) / last; return [Math.cos(k) * d, Math.sin(k) * d, 0] }, quad = [at(i, b), at(i + 1, b), at(i, b + 1), at(i + 1, b + 1)]; for (const q of [0, 2, 1, 1, 2, 3]) { pos.push(...quad[q]); col.push(c.r, c.g, c.b) } } }
  const g = kit.live(p), m = new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.5, side: T.DoubleSide, depthWrite: false }), arc = kit.mesh(g, kit.colored(pos, col), m)
  fine(arc); arc.receiveShadow = false; arc.userData.keep = true; return { g, m }
}

/** The steamer Thor: points along +x, .66 long, white, with a roof for everybody and a black funnel through it. */
export function thor(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), hull = kit.group(g), white = '#fbfaf4', wood = '#a86a3c'
  const shape = new T.Shape([[-0.32, -0.05], [-0.26, -0.085], [0.12, -0.085], [0.25, -0.05], [0.34, 0], [0.25, 0.05], [0.12, 0.085], [-0.26, 0.085], [-0.32, 0.05]].map(([u, v]) => new T.Vector2(u, v))), deck = (y: number, h: number, c: string, k = 1) => { const m = kit.mesh(hull, new T.ExtrudeGeometry(shape, { depth: h, bevelEnabled: false }).rotateX(-Math.PI / 2), c, 0, y, 0); m.scale.set(k, 1, k); return m }
  deck(-0.05, 0.065, '#2f3b52', 0.95).name = 'hull'; deck(0.015, 0.065, white); deck(0.078, 0.006, wood, 1.02); deck(0.082, 0.004, '#c9995c', 0.94)
  for (const s of [-1, 1]) { const q = kit.sign(hull, 'THOR', 0.036, 0.13, 0.05, s * 0.0865, { bg: white, ink: '#23262e' }); q.rotation.y = s > 0 ? 0 : Math.PI }
  for (const x of [-0.27, -0.14, 0, 0.14]) for (const z of [-0.07, 0.07]) kit.rod(hull, white, [x, 0.08, z], [x, 0.21, z], 0.005); kit.box(hull, '#f4f1e6', 0.47, 0.012, 0.17, -0.065, 0.205, 0); kit.box(hull, wood, 0.485, 0.008, 0.178, -0.065, 0.202, 0)
  for (const z of [-0.055, 0.055]) kit.box(hull, wood, 0.3, 0.028, 0.022, -0.1, 0.085, z); kit.box(hull, white, 0.07, 0.1, 0.1, 0.13, 0.085, 0); kit.box(hull, kit.window, 0.074, 0.04, 0.085, 0.13, 0.135, 0)
  kit.disk(hull, '#1f2128', 0.024, 0.27, 0.03, 0.085, 0, 0.024, 12); kit.disk(hull, '#d9a441', 0.027, 0.014, 0.03, 0.32, 0, 0.027, 12)
  // Firewood, and the flag at the stern.
  for (let i = 0; i < 6; i++) kit.rod(hull, ['#d9b483', '#c49a68'][i % 2], [-0.02 - (i % 3) * 0.024, 0.095 + Math.floor(i / 3) * 0.022, -0.035], [-0.02 - (i % 3) * 0.024, 0.095 + Math.floor(i / 3) * 0.022, 0.035], 0.011)
  kit.rod(hull, '#e8e2d4', [-0.31, 0.08, 0], [-0.34, 0.27, 0], 0.005); const f = kit.group(hull, -0.375, 0.2, 0); kit.box(f, '#1267a8', 0.085, 0.052, 0.005); kit.box(f, '#fbcb16', 0.085, 0.011, 0.007, 0, 0.02, 0); kit.box(f, '#fbcb16', 0.011, 0.052, 0.007, 0.012, 0, 0)
  return g
}

const BRICK = '#c4573b', PALE = '#ecd9c2', COPPER = '#74ac9a'
/** Växjö Cathedral without its hat: a broad tower to the west (-x), and a nave under a high roof. */
export function cathedral(kit: Kit, p: T.Object3D) {
  const g = kit.group(p), nave = kit.group(g, 0.32, 0, 0)
  kit.box(nave, BRICK, 1.02, 0.4, 0.6); const L = 0.53, W = 0.33, H = 0.38, y = 0.4, ridge = 0.3, v: P3[] = [[-L, y, -W], [L, y, -W], [L, y, W], [-L, y, W], [-L, y + H, 0], [ridge, y + H, 0]], f = [[0, 4, 5], [0, 5, 1], [2, 5, 4], [2, 4, 3], [1, 5, 2], [0, 3, 4]], roof = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(f.flat().flatMap((i) => v[i]), 3)); roof.computeVertexNormals(); kit.mesh(nave, roof, COPPER)
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const x = -0.36 + i * 0.25; kit.box(nave, PALE, 0.12, 0.27, 0.02, x, 0.07, s * 0.3); kit.box(nave, kit.window, 0.085, 0.22, 0.03, x, 0.09, s * 0.3); if (i < 3) kit.box(nave, BRICK, 0.045, 0.36, 0.06, x + 0.125, 0, s * 0.32) }
  kit.box(g, BRICK, TOWER.w, TOWER.h, TOWER.d, TOWER.x, 0, 0); kit.box(g, PALE, TOWER.w + 0.03, 0.025, TOWER.d + 0.03, TOWER.x, TOWER.h - 0.02, 0); kit.box(g, PALE, TOWER.w + 0.02, 0.018, TOWER.d + 0.02, TOWER.x, 0.52, 0)
  // Blind arches under the roof, the door, and a clock to every side.
  for (let i = 0; i < 6; i++) kit.box(g, PALE, TOWER.w + 0.012, 0.13, 0.045, TOWER.x, 0.75, (i - 2.5) * 0.095); for (let i = 0; i < 3; i++) kit.box(g, PALE, 0.045, 0.13, TOWER.d + 0.012, TOWER.x + (i - 1) * 0.1, 0.75, 0)
  const x0 = TOWER.x - TOWER.w / 2; kit.box(g, PALE, 0.02, 0.27, 0.19, x0 - 0.006, 0, 0); kit.box(g, '#5f4032', 0.03, 0.22, 0.13, x0 - 0.008, 0, 0); for (const z of [-0.19, 0.19]) for (const h of [0.14, 0.58]) kit.box(g, kit.window, 0.016, 0.12, 0.05, x0 - 0.002, h, z); kit.box(g, kit.window, 0.016, 0.13, 0.08, x0 - 0.002, 0.32, 0)
  const dial = kit.disk(g, '#26304a', 0.075, 0.014, x0 - 0.01, 0.635, 0, 0.075, 20); dial.rotation.z = Math.PI / 2; kit.box(g, '#f0c33a', 0.01, 0.055, 0.01, x0 - 0.024, 0.635, 0); kit.box(g, '#f0c33a', 0.01, 0.01, 0.04, x0 - 0.024, 0.63, 0.02)
  return g
}
export const TOWER = { x: -0.36, w: 0.34, d: 0.62, h: 0.92 }
/** What the tower has worn. Each stands on y = 0, over the middle of the tower. */
export function hats(kit: Kit, p: T.Object3D) {
  const { w, d } = TOWER, spires = kit.live(p), one = [-1, 1].map((s) => { const o = kit.live(spires, 0, 0, s * d * 0.25); kit.lathe(o, COPPER, [[0.23, 0], [0.15, 0.06], [0.095, 0.17], [0.085, 0.22], [0.085, 0.34], [0.065, 0.37], [0, 0.86]], 0, 0, 0, 8).rotation.y = Math.PI / 8; for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2; kit.box(o, '#2f4a46', 0.04, 0.09, 0.04, Math.cos(a) * 0.066, 0.235, Math.sin(a) * 0.066) } kit.ball(o, '#f0c33a', 0.022, 0, 0.87, 0); kit.rod(o, '#f0c33a', [0, 0.85, 0], [0, 0.98, 0], 0.007); kit.rod(o, '#f0c33a', [0, 0.94, -0.03], [0, 0.94, 0.03], 0.006); return o })
  const cap = kit.live(p), brim = kit.group(cap); brim.scale.set(0.74, 1, 1.32); kit.lathe(brim, '#4d5458', [[0.36, 0], [0.33, 0.06], [0.2, 0.13], [0.13, 0.2]], 0, 0, 0, 4).rotation.y = Math.PI / 4; const wide = kit.group(cap)
  kit.box(wide, PALE, 0.17, 0.15, 0.22, 0, 0.18, 0); for (const z of [-0.05, 0.05]) kit.box(wide, '#3b3d46', 0.174, 0.09, 0.05, 0, 0.21, z); kit.ball(wide, '#4d5458', 0.13, 0, 0.33, 0, 0.1, 0.14); kit.rod(wide, '#f0c33a', [0, 0.42, 0], [0, 0.54, 0], 0.008); kit.ball(wide, '#f0c33a', 0.026, 0, 0.5, 0)
  // Stepped gables, put up one course at a time.
  const steps = kit.live(p), courses = [0, 1, 2, 3].map((i) => { const o = kit.live(steps, 0, i * 0.1, 0), k = 1 - i * 0.25; for (const s of [-1, 1]) { kit.box(o, '#b8624c', 0.04, 0.1, d * k, (s * (w - 0.04)) / 2, 0, 0); kit.box(o, PALE, 0.05, 0.014, d * k + 0.01, (s * (w - 0.04)) / 2, 0.092, 0); kit.box(o, '#b8624c', w * k, 0.1, 0.04, 0, 0, (s * (d - 0.04)) / 2); kit.box(o, PALE, w * k + 0.01, 0.014, 0.05, 0, 0.092, (s * (d - 0.04)) / 2) } return o })
  return { spires, one, cap, steps, courses }
}
/** A barrel, a crate, a stall with a striped awning: whatever a fair needs. */
export function stall(kit: Kit, p: T.Object3D, x: number, z: number, turn: number, stripe: string, goods: string[]) {
  const g = kit.group(p, x, 0, z); g.rotation.y = turn; kit.box(g, '#a87a4c', 0.44, 0.16, 0.18); for (const u of [-0.2, 0.2]) kit.rod(g, '#7a5236', [u, 0, 0.09], [u, 0.4, 0.09], 0.011), kit.rod(g, '#7a5236', [u, 0, -0.09], [u, 0.46, -0.09], 0.011)
  for (let i = 0; i < 6; i++) { const m = kit.box(g, i % 2 ? '#fbf5e6' : stripe, 0.083, 0.012, 0.3, (i - 2.5) * 0.083, 0.42, 0.01); m.rotation.x = 0.28 } for (let i = 0; i < 10; i++) kit.ball(g, goods[i % goods.length], 0.032, -0.17 + (i % 5) * 0.085, 0.185, -0.03 + Math.floor(i / 5) * 0.07); return g
}
/** A three-legged table with a top like a leaf. The legs come off. */
export function leafTable(kit: Kit, p: T.Object3D, size = 1, wood = '#7a4426') {
  const g = kit.live(p), top = kit.live(g, 0, 0.2, 0), n = 22, outline = Array.from({ length: n }, (_, i): [number, number] => { const a = (i / n) * TAU, c = Math.cos(a); return [c * 0.21 + (c > 0.9 ? 0.03 : 0), Math.sin(a) * 0.135 * (1 - 0.28 * c)] })
  g.scale.setScalar(size); const m = kit.cut(top, wood, outline, 0.02); m.rotation.x = -Math.PI / 2; kit.box(top, '#e0b070', 0.4, 0.006, 0.01, 0, 0.009, 0); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) kit.rod(top, '#e0b070', [-0.12 + i * 0.075, 0.012, 0], [-0.07 + i * 0.075, 0.012, s * 0.085], 0.004)
  const legs = ([[0.12, 0], [-0.1, 0.08], [-0.1, -0.08]] as const).map(([x, z]) => { const l = kit.live(g, x, 0.19, z); kit.rod(l, '#2f2622', [0, 0, 0], [x * 0.35, -0.15, z * 0.35], 0.011); kit.rod(l, '#f0c33a', [x * 0.35, -0.15, z * 0.35], [x * 0.44, -0.19, z * 0.44], 0.01); return { l, x, z } })
  return { g, top, legs }
}
