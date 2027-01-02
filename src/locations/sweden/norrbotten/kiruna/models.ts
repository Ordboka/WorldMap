// The things of Kiruna: the iron tower and the round town hall, the houses that look like ink bottles, and what works in the mine.
import * as T from 'three'
import { TAU, dice } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { doll, limb } from '../../shared'

const IRON = '#2f3442', GOLD = '#e3b145', STONE = '#eceef4', GLASS = '#28303f'
/** The clock tower of iron, 1.75 high with its golden foot. It comes apart in six. The dial looks along +z. */
export function clockTower(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), foot = kit.group(g); kit.box(foot, '#c9a04c', 0.3, 0.36, 0.3); for (let i = -2; i <= 2; i++) for (const s of [-1, 1]) { kit.box(foot, '#e6c274', 0.012, 0.34, 0.012, i * 0.06, 0, s * 0.15); kit.box(foot, '#e6c274', 0.012, 0.34, 0.012, s * 0.15, 0, i * 0.06) }
  const TALL = [0.2, 0.2, 0.2, 0.26, 0.26, 0.24], wide = (y: number) => 0.125 - 0.03 * (y / 0.9), bells: T.Object3D[] = [], hands: T.Object3D[] = []; let y = 0
  const parts = TALL.map((h, n) => {
    const s = kit.live(g, 0, 0.36 + y, 0), a = wide(y), b = wide(y + h); s.userData.y = 0.36 + y; y += h
    if (n < 5) for (const u of [-1, 1]) for (const v of [-1, 1]) kit.rod(s, IRON, [u * a, 0, v * a], [u * b, h, v * b], 0.016)
    if (n < 5) kit.box(s, IRON, b * 2.25, 0.022, b * 2.25, 0, h - 0.022, 0)
    if (n < 3) for (const q of [0, 1, 2, 3]) { const f = kit.group(s); f.rotation.y = (q * Math.PI) / 2; kit.rod(f, IRON, [-a, 0, a], [b, h, b], 0.008); kit.rod(f, IRON, [a, 0, a], [-b, h, b], 0.008); if (n === 1) kit.ring(f, GOLD, 0.03, 0.008, 0, h / 2, (a + b) / 2 + 0.005) }
    if (n === 3) for (const q of [0, 1, 2, 3]) { const f = kit.group(s); f.rotation.y = (q * Math.PI) / 2; const d = kit.disk(f, '#fff7e2', 0.105, 0.014, 0, h / 2 - 0.01, a - 0.004, 0.105, 20); d.rotation.x = Math.PI / 2; kit.ring(f, IRON, 0.105, 0.012, 0, h / 2 - 0.01, a + 0.01); for (let i = 0; i < 12; i++) kit.box(f, IRON, 0.008, 0.02, 0.004, Math.sin((i / 12) * TAU) * 0.086, h / 2 - 0.02 + Math.cos((i / 12) * TAU) * 0.086, a + 0.011)
      const at = q ? f : kit.live(f); for (const [l, w, turn] of [[0.055, 0.016, -5.2], [0.082, 0.011, 0]] as const) { const r = q ? kit.group(at, 0, h / 2 - 0.01, a + 0.016) : kit.live(at, 0, h / 2 - 0.01, a + 0.016); kit.box(r, GOLD, w, l, 0.006); r.rotation.z = turn; if (!q) hands.push(r) } }
    if (n === 4) for (let i = 0; i < 9; i++) { const u = (i % 3 - 1) * 0.062, w = (Math.floor(i / 3) - 1) * 0.062, b2 = kit.live(s, u, 0.2 - 0.06 * ((i * 2) % 3), w); kit.cone(b2, GOLD, 0.03, 0.055, 0, -0.055, 0, 8); kit.ball(b2, GOLD, 0.014, 0, -0.008, 0); bells.push(b2) }
    // A crown of iron thorns, with small golden people in it.
    if (n === 5) { kit.box(s, IRON, 0.22, 0.02, 0.22); for (let i = 0; i < 8; i++) { const q = (i / 8) * TAU, r = 0.095; kit.rod(s, IRON, [Math.cos(q) * r, 0, Math.sin(q) * r], [Math.cos(q) * 0.06, 0.15 + 0.05 * (i % 2), Math.sin(q) * 0.06], 0.008); if (i % 2) kit.ball(s, GOLD, 0.017, Math.cos(q) * 0.062, 0.21, Math.sin(q) * 0.062, 0.026) } kit.rod(s, IRON, [0, 0, 0], [0, 0.22, 0], 0.01); kit.ball(s, GOLD, 0.022, 0, 0.23, 0) }
    return s
  })
  return { g, parts, bells, hands, tall: TALL }
}
/** The round town hall: white stone and dark glass in rings, a little wider with every floor, so that there is no corner for the snow. */
export function crystal(kit: Kit, p: T.Object3D) {
  const g = kit.group(p); kit.disk(g, GLASS, 0.4, 0.13, 0, 0, 0, 0.41, 36); for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU; if (i % 3) kit.box(g, kit.window, 0.09, 0.09, 0.02, Math.cos(a) * 0.402, 0.015, Math.sin(a) * 0.402).rotation.y = Math.PI / 2 - a }
  for (let i = 0; i < 4; i++) { const r = 0.43 + i * 0.018, y = 0.13 + i * 0.125; kit.disk(g, STONE, r, 0.085, 0, y, 0, r + 0.008, 40); kit.disk(g, kit.window, r - 0.012, 0.04, 0, y + 0.085, 0, r - 0.01, 40); for (let k = 0; k < 20; k++) if (dice(k, i) > 0.45) { const a = ((k + 0.5 * i) / 20) * TAU; kit.box(g, GLASS, 0.125, 0.041, 0.012, Math.cos(a) * (r - 0.012), y + 0.085, Math.sin(a) * (r - 0.012)).rotation.y = Math.PI / 2 - a } }
  kit.disk(g, STONE, 0.5, 0.05, 0, 0.63, 0, 0.504, 40); kit.disk(g, '#eef2fc', 0.46, 0.012, 0, 0.68, 0, 0.45, 32)
  // What it is named after sits in the middle, and only just looks over the edge.
  for (const [x, z, r, h, t] of [[0, 0, 0.17, 0.15, 0.2], [0.13, 0.07, 0.12, 0.11, 0.9], [-0.12, 0.05, 0.13, 0.12, 1.7]]) kit.disk(g, kit.glow('#ffcf7a', '#d8b25e'), r, h, x, 0.68, z, r * 0.45, 5).rotation.y = t
  return g
}
/** The hotel with a curve in its side. */
export function hotel(kit: Kit, p: T.Object3D) {
  const g = kit.group(p); for (const [w, h, x, d] of [[0.5, 1.02, 0.1, 0.36]]) { kit.cut(g, '#f3f4f8', [[x - w / 2 - 0.16, 0], [x + w / 2, 0], [x + w / 2 - 0.03, h], [x - 0.06, h - 0.1], [x - 0.17, h - 0.3], [x - 0.22, h - 0.55]], d); for (let i = 0; i < 5; i++) for (let k = 0; k < 8; k++) { const u = x - 0.13 + i * 0.08 + 0.02 * (k % 2), y = 0.08 + k * 0.108; if (k > 5 && i < 1) continue; for (const s of [-1, 1]) kit.box(g, dice(i, k + s) > 0.45 ? kit.window : GLASS, 0.032, 0.036, 0.012, u, y, (s * d) / 2) } }
  return g
}
/** A worker's house in the shape of an ink bottle: wide at the bottom, a roof like shoulders, and a chimney for a neck. */
export function inkwell(kit: Kit, p: T.Object3D, wall: string, x: number, y: number, z: number, turn = 0, size = 1) {
  const g = kit.group(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(size); kit.box(g, '#8f8c98', 0.43, 0.06, 0.43, 0, -0.04, 0); kit.box(g, wall, 0.4, 0.24, 0.4)
  for (const u of [-1, 1]) for (const v of [-1, 1]) kit.box(g, '#f8f4ea', 0.03, 0.24, 0.03, u * 0.2, 0, v * 0.2)
  for (const s of [-1, 1]) for (const k of [-0.1, 0.1]) { kit.box(g, '#f8f4ea', 0.085, 0.11, 0.02, k, 0.08, s * 0.2); kit.box(g, kit.window, 0.062, 0.088, 0.03, k, 0.09, s * 0.2); kit.box(g, '#f8f4ea', 0.02, 0.11, 0.085, s * 0.2, 0.08, k); kit.box(g, kit.window, 0.03, 0.088, 0.062, s * 0.2, 0.09, k) }
  for (const [r, h, y0, t, c] of [[0.34, 0.12, 0.23, 0.2, '#5a4a55'], [0.2, 0.09, 0.35, 0.1, '#5a4a55'], [0.3, 0.03, 0.26, 0.21, '#e8edf9'], [0.17, 0.025, 0.385, 0.11, '#e8edf9']] as const) kit.disk(g, c, r, h, 0, y0, 0, t, 4).rotation.y = Math.PI / 4
  kit.box(g, '#9c5a4c', 0.1, 0.14, 0.1, 0, 0.42, 0); kit.box(g, '#e8edf9', 0.12, 0.025, 0.12, 0, 0.555, 0); kit.box(g, '#7a3f35', 0.075, 0.13, 0.02, 0, 0, 0.206)
  return g
}
/** The bells of the church hang in a tower of their own, on crooked legs. */
export function bellTower(kit: Kit, p: T.Object3D) {
  const g = kit.group(p), red = '#94392c'; for (const u of [-1, 1]) for (const v of [-1, 1]) { kit.rod(g, red, [u * 0.17, 0, v * 0.17], [u * 0.07, 0.42, v * 0.07], 0.02); kit.rod(g, red, [u * 0.17, 0, v * 0.17], [-u * 0.09, 0.26, v * 0.11], 0.012) }
  kit.box(g, red, 0.2, 0.03, 0.2, 0, 0.4, 0); for (const u of [-1, 1]) for (const v of [-1, 1]) kit.box(g, red, 0.025, 0.16, 0.025, u * 0.085, 0.42, v * 0.085); kit.disk(g, '#7c3428', 0.19, 0.16, 0, 0.58, 0, 0.03, 4).rotation.y = Math.PI / 4; kit.disk(g, '#eef2fc', 0.172, 0.15, 0, 0.61, 0, 0.034, 4).rotation.y = Math.PI / 4; kit.ball(g, GOLD, 0.02, 0, 0.77, 0)
  const bell = kit.live(g, 0, 0.57, 0); kit.cone(bell, GOLD, 0.055, 0.1, 0, -0.11, 0, 10); return Object.assign(g, { bell })
}
/** A loader without anybody in it, .62 long, along +x. `lift` tips the bucket. */
export function loader(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), Y = '#f0b428'; kit.box(g, Y, 0.3, 0.12, 0.2, -0.14, 0.07, 0); kit.box(g, '#4a4d5c', 0.12, 0.06, 0.18, 0.06, 0.08, 0); kit.box(g, Y, 0.12, 0.1, 0.17, 0.14, 0.07, 0); kit.box(g, '#23262f', 0.1, 0.05, 0.1, -0.2, 0.19, 0)
  for (const x of [-0.17, 0.14]) for (const s of [-1, 1]) { const w = kit.disk(g, '#22202b', 0.07, 0.05, x, 0.07, s * 0.105 - 0.025, 0.07, 12); w.rotation.x = Math.PI / 2; kit.disk(g, Y, 0.03, 0.056, x, 0.07, s * 0.105 - 0.028, 0.03, 8).rotation.x = Math.PI / 2 }
  for (const s of [-1, 1]) kit.ball(g, kit.lit('#fff4c4'), 0.016, 0.205, 0.14, s * 0.06); const eye = kit.lit('#ff5a3a'); kit.ball(g, eye, 0.016, -0.2, 0.255, 0)
  const arm = kit.live(g, 0.17, 0.1, 0), bucket = kit.live(arm, 0.12, -0.05, 0); kit.rod(arm, '#4a4d5c', [0, 0, 0], [0.12, -0.03, 0], 0.022); kit.cut(bucket, '#6b7086', [[-0.02, -0.03], [0.13, -0.03], [0.1, 0], [0.02, 0], [0, 0.1], [-0.03, 0.1]], 0.24); for (const s of [-1, 1]) kit.cut(bucket, '#6b7086', [[-0.02, -0.03], [0.13, -0.03], [0, 0.1]], 0.012, 0, 0, s * 0.118)
  const load = kit.live(bucket); lumps(kit, load, 9, 0.09, 0.05); load.position.set(0.045, 0.02, 0)
  return { g, arm, bucket, load }
}
/** A heap of ore. */
export function lumps(kit: Kit, p: T.Object3D, n: number, wide: number, size: number) { for (let i = 0; i < n; i++) { const a = i * 2.4, r = wide * Math.sqrt(i / n); kit.mesh(p, new T.IcosahedronGeometry(size * (0.6 + 0.6 * dice(i, 3)), 0), ['#3b4058', '#4b5270', '#2f3346'][i % 3], Math.cos(a) * r, size * 0.5 + (1 - i / n) * wide * 0.45, Math.sin(a) * r).rotation.set(i, i * 2, 0) } }
/** The trains of the iron ore line: an engine or a wagon with a round belly, along +x. */
export function ore(kit: Kit, p: T.Object3D, first: boolean, k = 1) {
  const g = kit.live(p); g.name = 'vehicle ore'; g.scale.setScalar(k)
  if (first) { kit.box(g, '#39404f', 0.6, 0.18, 0.18, 0, 0.055, 0); kit.box(g, '#f0c92e', 0.606, 0.035, 0.186, 0, 0.075, 0); for (const s of [-1, 1]) { kit.box(g, '#bfd3e4', 0.02, 0.055, 0.14, s * 0.295, 0.16, 0); kit.box(g, kit.lit('#fff2c4'), 0.012, 0.025, 0.12, s * 0.302, 0.08, 0) } kit.box(g, '#59616d', 0.4, 0.025, 0.12, 0, 0.235, 0) }
  else { kit.cut(g, '#33353f', [[-0.2, 0.17], [-0.19, 0.075], [-0.12, 0.045], [0.12, 0.045], [0.19, 0.075], [0.2, 0.17]], 0.17); kit.box(g, '#4a4152', 0.36, 0.03, 0.14, 0, 0.165, 0); for (const x of [-0.08, 0.06]) kit.ball(g, '#5b5068', 0.075, x, 0.185, 0, 0.03, 0.05) }
  for (const x of first ? [-0.2, 0.2] : [-0.13, 0.13]) kit.box(g, '#23222a', 0.12, 0.05, 0.14, x, 0.008, 0); return g
}
/** The kick sledge, how everybody gets their shopping home. Rider and all, along +z. */
export function kicksled(kit: Kit, p: T.Object3D, coat: string, dress: Parameters<typeof doll>[3]) {
  const g = kit.live(p), d = doll(kit, g, coat, dress); d.position.set(0, 0.02, -0.12); for (const s of [-1, 1]) { kit.tube(g, '#8a5a3a', [[s * 0.07, 0.012, -0.3], [s * 0.07, 0.012, 0.2], [s * 0.07, 0.05, 0.3]], 0.011); kit.rod(g, '#c99a62', [s * 0.07, 0.01, 0.03], [s * 0.07, 0.3, 0], 0.011); const a = limb(kit, d, coat, s); a.rotation.x = -1.15 } kit.rod(g, '#c99a62', [-0.09, 0.3, 0], [0.09, 0.3, 0], 0.011); kit.box(g, '#c99a62', 0.15, 0.015, 0.13, 0, 0.14, 0.09); kit.box(g, '#d8c9a0', 0.1, 0.1, 0.09, 0, 0.155, 0.09); return g
}
/** The bird the town is named after, all in white. About .3 long, along +x. */
export function ptarmigan(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), W = '#ffffff'; const tail = kit.live(g, -0.1, 0.11, 0); kit.box(tail, '#1f222c', 0.1, 0.02, 0.07, -0.05, 0, 0).rotation.z = -0.15; kit.box(tail, W, 0.09, 0.026, 0.05, -0.035, 0.002, 0)
  kit.ball(g, W, 0.125, 0, 0.115, 0, 0.095, 0.09); const head = kit.live(g, 0.095, 0.19, 0); kit.ball(head, W, 0.058, 0, 0.01, 0, 0.056, 0.05); kit.cone(head, '#23262f', 0.014, 0.045, 0.05, 0.005, 0, 6).rotation.z = -Math.PI / 2; for (const s of [-1, 1]) { kit.ball(head, '#1b1d26', 0.0125, 0.03, 0.022, s * 0.043); kit.ball(head, '#d8372d', 0.016, 0.018, 0.047, s * 0.038, 0.007, 0.007) }
  const wings = [-1, 1].map((s) => { const w = kit.live(g, 0.02, 0.14, s * 0.075); kit.ball(w, '#eef2fb', 0.085, -0.03, -0.01, s * 0.012, 0.055, 0.02); return w }), feet = [-1, 1].map((s) => { const f = kit.live(g, 0.01, 0.045, s * 0.035); kit.box(f, W, 0.03, 0.045, 0.03, 0, -0.04, 0); kit.box(f, W, 0.075, 0.016, 0.045, 0.018, -0.045, 0); return f })
  return { g, head, tail, wings, feet }
}
/** A sounding rocket, .95 tall: a long needle on a short fat one. The nose comes home on its own. */
export function rocket(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), nose = kit.live(g, 0, 0.6, 0); kit.disk(g, '#f4f6fb', 0.05, 0.34, 0, 0.06, 0); kit.disk(g, '#2f6fae', 0.051, 0.05, 0, 0.32, 0); kit.disk(g, '#f4f6fb', 0.05, 0.05, 0, 0.4, 0, 0.034); kit.disk(g, '#d8dce8', 0.034, 0.16, 0, 0.44, 0)
  for (let i = 0; i < 4; i++) { const f = kit.group(g); f.rotation.y = (i * Math.PI) / 2; kit.cut(f, '#d8402f', [[0.04, 0.05], [0.13, 0.02], [0.13, 0.09], [0.04, 0.2]], 0.012) }
  payload(kit, nose); return { g, nose }
}
export const payload = (kit: Kit, p: T.Object3D) => { kit.disk(p, '#f4f6fb', 0.034, 0.2); kit.disk(p, '#d8402f', 0.0345, 0.05, 0, 0.06, 0); kit.cone(p, '#d8402f', 0.034, 0.14, 0, 0.2, 0, 14) }
/** Where to go when something is about to come down: a room in a heap of stones, with a radio mast and a red cross. The door looks along +z. */
export function shelter(kit: Kit, p: T.Object3D) {
  const g = kit.group(p), wood = '#7d6a5c'; for (let i = 0; i < 34; i++) { const a = i * 2.4, r = 0.62 * Math.sqrt(i / 34), x = Math.cos(a) * r, z = Math.sin(a) * r - 0.28; if (Math.abs(x) < 0.2 && z > -0.2) continue; kit.mesh(g, new T.DodecahedronGeometry(0.13 + 0.05 * dice(i, 1), 0), ['#8f90a0', '#a3a4b2', '#7c7e90'][i % 3], x, 0.4 * (1 - (r / 0.66) ** 2) + 0.02, z).rotation.set(i, i, i) }
  kit.lathe(g, '#e6ecfa', [[0.42, 0.33], [0.3, 0.47], [0.14, 0.55], [0, 0.57]], 0, 0, -0.3, 12); kit.box(g, wood, 0.42, 0.46, 0.3, 0, 0, -0.02); kit.box(g, '#5e4e46', 0.46, 0.035, 0.36, 0, 0.46, -0.02); kit.box(g, '#e6ecfa', 0.45, 0.04, 0.35, 0, 0.49, -0.02); for (let i = 0; i < 6; i++) if (Math.abs(i - 2.5) > 1.6) kit.box(g, '#6b5a4e', 0.012, 0.44, 0.012, -0.18 + i * 0.072, 0.01, 0.131)
  kit.box(g, '#2a2530', 0.2, 0.36, 0.02, 0, 0, 0.126); const door = kit.live(g, -0.1, 0, 0.145); kit.box(door, '#94816f', 0.2, 0.36, 0.02, 0.1, 0, 0); kit.box(door, '#d8402f', 0.09, 0.02, 0.008, 0.1, 0.26, 0.012)
  for (const x of [-0.27, 0.27]) kit.rod(g, '#cfc3b2', [x, 0, 0.12], [x, 0.6, 0.12], 0.014); kit.rod(g, '#cfc3b2', [-0.17, 0.4, -0.1], [-0.17, 0.95, -0.1], 0.012); for (const r of [-0.8, 0.8]) kit.box(g, '#e04a36', 0.2, 0.035, 0.015, -0.17, 0.92, -0.09).rotation.z = r; kit.rod(g, '#b9bdca', [0.12, 0.45, -0.12], [0.12, 1.02, -0.12], 0.009); for (const y of [0.82, 0.92]) kit.rod(g, '#b9bdca', [-0.02, y, -0.12], [0.26, y, -0.12], 0.006); return Object.assign(g, { door })
}
/** And the small green house next to it. `door` swings. */
export function privy(kit: Kit, p: T.Object3D) {
  const g = kit.group(p), G = '#3f7a68'; kit.box(g, G, 0.24, 0.42, 0.02, 0, 0, -0.11); for (const s of [-1, 1]) kit.box(g, G, 0.02, 0.42, 0.24, s * 0.11, 0, 0); kit.box(g, '#a58a68', 0.2, 0.13, 0.12, 0, 0, -0.05); const r = kit.box(g, '#5e4e46', 0.3, 0.025, 0.32, 0, 0.42, 0); r.rotation.x = 0.12; const s = kit.box(g, '#e6ecfa', 0.3, 0.035, 0.32, 0, 0.445, 0); s.rotation.x = 0.12
  const door = kit.live(g, -0.1, 0.01, 0.12); kit.box(door, '#4a8a76', 0.2, 0.4, 0.018, 0.1, 0, 0); kit.ball(door, '#f7e7a8', 0.028, 0.1, 0.32, 0.006, 0.028, 0.012); return Object.assign(g, { door })
}
/** Shiitake on a stick: brown caps that open as `k` grows. */
export function mushroom(kit: Kit, p: T.Object3D, size: number, tone = 0) { const g = kit.live(p); kit.rod(g, '#f1e6cf', [0, 0, 0], [0, size * 0.75, 0], size * 0.14); kit.lathe(g, ['#8a5a36', '#9b6a42', '#7a4c2e'][tone % 3], [[size * 0.5, size * 0.6], [size * 0.52, size * 0.68], [size * 0.38, size * 0.92], [size * 0.15, size * 1.05], [0, size * 1.08]], 0, 0, 0, 12); kit.disk(g, '#f6ecd6', size * 0.49, size * 0.03, 0, size * 0.59, 0, size * 0.49, 12); for (let i = 0; i < 5; i++) { const a = i * 1.3 + tone; kit.ball(g, '#e9d6b2', size * 0.045, Math.cos(a) * size * 0.34, size * 0.93, Math.sin(a) * size * 0.34) } return g }
/** Points close together on a small round, for people out for a walk. */
export const oval = ([x, z]: P2, a: number, b: number, y: number) => Array.from({ length: 40 }, (_, i) => ({ x: x + a * Math.cos((i / 40) * TAU), y, z: z + b * Math.sin((i / 40) * TAU) }))
