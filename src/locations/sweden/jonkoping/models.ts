// The things of Jönköpings län: sticks of peppermint, frosted spruces, stone walls, oaks as straight as masts, and a town out of a western.
import * as T from 'three'
import { TAU, dice } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { WHITE, home } from '../shared'

export const RED = '#d8262e', CANDY = '#fffaf2', SPRUCE = ['#27513f', '#1f4638', '#2f5c48'], RIME = '#dbe7e2'
/** A stick of peppermint, `h` long and standing up: white, with a red stripe and two thin ones that wind around it. The mesh is twisted, so that the stripes have clean edges. */
export function polkagris(kit: Kit, p: T.Object3D, r: number, h: number, turns = 2, phase = 0) {
  const N = 24, M = Math.max(6, Math.round(turns * 14)), pos: number[] = [], col: number[] = [], c = new T.Color()
  const at = (i: number, j: number) => { const k = j / M, a = (i / N) * TAU + k * turns * TAU + phase, q = j === 0 || j === M ? 0.9 : 1; return [Math.cos(a) * r * q, k * h, Math.sin(a) * r * q] }
  const tri = (...v: number[][]) => { for (const q of v) { pos.push(...q); col.push(c.r, c.g, c.b) } }
  for (let i = 0; i < N; i++) {
    c.set(i % 12 < 4 || i % 12 === 6 || i % 12 === 9 ? RED : CANDY)
    for (let j = 0; j < M; j++) { const [a, b, d, e] = [at(i, j), at(i + 1, j), at(i, j + 1), at(i + 1, j + 1)]; tri(a, d, b); tri(b, d, e) }
    tri(at(i, 0), at(i + 1, 0), [0, 0, 0]); tri(at(i, M), [0, h, 0], at(i + 1, M))
  }
  return kit.mesh(p, kit.colored(pos, col), '#ffffff')
}
/** Dark, with rime on the outermost twigs. Three cones, because there are more than a thousand of them. */
export function spruce(kit: Kit, p: T.Object3D, x: number, z: number, h: number, y: number, i: number) {
  const g = kit.group(p, x, y, z), c = SPRUCE[i % 3]; g.scale.setScalar(h); g.rotation.y = dice(x, z) * TAU
  kit.cone(g, c, 0.27, 0.5, 0, 0.08, 0, 7); kit.cone(g, c, 0.19, 0.42, 0, 0.36, 0, 7); kit.cone(g, i % 3 ? RIME : '#b9cec6', 0.1, 0.27, 0, 0.7, 0, 6)
}
/** Bare, and white in the frost. */
export function birch(kit: Kit, p: T.Object3D, x: number, z: number, h: number, y: number) { const g = kit.group(p, x, y, z); g.scale.setScalar(h); kit.disk(g, '#f2efe6', 0.04, 0.6, 0, 0, 0, 0.02, 5); const low = kit.cone(g, '#bfb3ae', 0.17, 0.26, 0, 0.36, 0, 6); low.rotation.x = Math.PI; low.position.y = 0.6; kit.cone(g, '#e3dedc', 0.17, 0.46, 0, 0.6, 0, 6) }
/** A naval oak: a mast with a crown on top that keeps its brown leaves into the winter. */
export function oak(kit: Kit, p: T.Object3D, x: number, z: number, h: number, y: number, i = 0) {
  const g = kit.group(p, x, y, z), c = ['#a8713a', '#b98547', '#94602f'][i % 3]; g.scale.setScalar(h); g.rotation.y = i * 1.9
  kit.disk(g, '#6d5a4a', 0.045, 0.62, 0, 0, 0, 0.032, 6); kit.ball(g, c, 0.2, 0, 0.76, 0, 0.21, 0.19); kit.ball(g, ['#c4935a', '#a8713a'][i % 2], 0.13, 0.1, 0.68, 0.06, 0.12)
}
/** Stones that had to go somewhere: a dry wall along a line of [x, z], on the ground. */
export function wall(kit: Kit, p: T.Object3D, line: P2[], floor: (x: number, z: number) => number, ok: (x: number, z: number) => boolean) {
  for (let k = 1; k < line.length; k++) { const [a, b] = [line[k - 1], line[k]], long = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(long / 0.058); for (let i = 0; i < n; i++) { const f = i / n, x = a[0] + (b[0] - a[0]) * f + 0.012 * (dice(i, k) - 0.5), z = a[1] + (b[1] - a[1]) * f + 0.012 * (dice(k, i) - 0.5); if (!ok(x, z)) continue; const s = kit.box(p, ['#9a9a97', '#83858a', '#b3b2ac', '#8d8a84'][(i * 3 + k) % 4], 0.06 + 0.02 * dice(i, 3), 0.045 + 0.022 * dice(i, 4), 0.05, x, floor(x, z) - 0.015 + 0.009 * dice(k, i + 9), z); s.rotation.y = dice(i, 7) * 3 } }
}
let veil: T.Texture | undefined
/** Mist that lies on a lake: a few soft sheets on top of each other, so that it has no edge. */
export function mist(kit: Kit, p: T.Object3D, x: number, y: number, z: number, r: number, strength = 0.5) {
  if (!veil) { const n = 64, data = new Uint8Array(n * n * 4); for (let i = 0; i < n * n; i++) { const u = (i % n) / 31.5 - 1, v = Math.floor(i / n) / 31.5 - 1, k = Math.max(0, 1 - Math.hypot(u, v)), wisp = 0.78 + 0.22 * Math.sin(u * 7 + 3 * Math.sin(v * 4)) * Math.sin(v * 6 + 1); data.set([255, 255, 255, 255 * k ** 1.3 * wisp], i * 4) } veil = new T.DataTexture(data, n, n); veil.magFilter = T.LinearFilter; veil.needsUpdate = true }
  const g = kit.live(p, x, y, z), m = new T.MeshStandardMaterial({ map: veil, color: '#fff1ea', transparent: true, opacity: strength, depthWrite: false, roughness: 1 })
  for (let i = 0; i < 3; i++) { const a = i * 2.4 + x, q = kit.mesh(g, new T.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), m, Math.cos(a) * r * 0.3 * (i ? 1 : 0), i * 0.06, Math.sin(a) * r * 0.45 * (i ? 1 : 0)); q.scale.set(r * (1.15 - i * 0.13), 1, r * (1.35 - i * 0.17)); q.castShadow = q.receiveShadow = false }
  return g
}
/** Tiny things and smoke throw no shadow: it costs as much as they do. */
export const faint = <O extends T.Object3D>(o: O) => { o.traverse((m) => { m.castShadow = false }); return o }
/** Three puffs above a chimney. Call the result with the time. */
export function smoke(kit: Kit, p: T.Object3D, x: number, y: number, z: number, size = 1, color = '#f6eeee') {
  const puffs = [0, 1, 2].map(() => { const q = kit.live(p, x, y, z); kit.ball(q, color, 0.05); return faint(q) })
  return (t: number) => puffs.forEach((q, i) => { const k = (t * 0.22 + i / 3 + x) % 1; q.position.set(x + 0.14 * k * size, y + 0.42 * k * size, z); q.scale.setScalar(size * (0.35 + 1.1 * k) * Math.min(1, (1 - k) * 4)) })
}
/** A church of the highlands: white, with a tarred roof and a slim spire. */
export function church(kit: Kit, p: T.Object3D, x: number, z: number, y: number, size = 1) {
  const g = kit.group(p, x, y, z); g.scale.setScalar(size)
  const nave = home(kit, g, 'falu', 0.1, 0, { w: 0.2, d: 0.34, h: 0.18, wall: '#f4f0e6' }); nave.rotation.y = Math.PI / 2
  kit.box(g, '#f4f0e6', 0.15, 0.36, 0.15, -0.13, 0, 0); kit.cone(g, '#4a464c', 0.125, 0.12, -0.13, 0.36, 0, 4).rotation.y = Math.PI / 4; kit.cone(g, '#4a464c', 0.05, 0.3, -0.13, 0.43, 0, 6)
  for (const s of [-1, 1]) kit.box(g, kit.window, 0.035, 0.07, 0.012, -0.13, 0.25, s * 0.076)
}
/** A house of the wild west: a shed behind a front that pretends to be more. Faces +z. */
export function front(kit: Kit, p: T.Object3D, w: number, h: number, color: string, text: string, { porch = false, ink = '#3a2a20', board = '#f3e3bd', low = 0.55 } = {}) {
  const g = kit.live(p); home(kit, g, 'shed', 0, -0.2, { w: w - 0.18, d: 0.22, h: h * low, wall: '#9a7450' })
  kit.box(g, color, w, h, 0.05); kit.box(g, WHITE, w + 0.05, 0.035, 0.08, 0, h - 0.01, 0); for (let i = 1; i < Math.round(w / 0.07); i++) kit.box(g, '#5d4433', 0.006, h * 0.98, 0.054, -w / 2 + i * 0.07, 0, 0)
  kit.sign(g, text, 0.13, 0, h - 0.11, 0.032, { bg: board, ink, font: '700 86px "Rockwell", Georgia, serif' })
  kit.box(g, '#4a3326', 0.11, 0.21, 0.02, 0, 0, 0.028); for (const s of [-1, 1]) { kit.box(g, WHITE, 0.12, 0.14, 0.012, s * w * 0.31, 0.09, 0.026); kit.box(g, kit.window, 0.09, 0.11, 0.018, s * w * 0.31, 0.105, 0.026) }
  if (porch) { kit.box(g, '#8a6242', w + 0.06, 0.025, 0.2, 0, 0.27, 0.1).rotation.x = 0.12; for (const s of [-1, 0.33, -0.33, 1]) kit.rod(g, '#8a6242', [s * w * 0.48, 0, 0.17], [s * w * 0.48, 0.27, 0.17], 0.012) }
  return g
}
/** A telephone pole of the old kind, `h` high, with arms and white insulators. */
export function pole(kit: Kit, p: T.Object3D, h = 0.7) {
  const g = kit.live(p); kit.rod(g, '#7a5638', [0, 0, 0], [0, h, 0], 0.026); kit.cone(g, '#4d3626', 0.03, 0.03, 0, h, 0, 8)
  const arms = kit.live(g); for (const y of [0.88, 0.76]) { kit.box(arms, '#6a4a30', 0.2, 0.02, 0.02, 0, h * y, 0.025); for (const x of [-0.08, 0.08]) kit.ball(arms, '#f4f6f4', 0.016, x, h * y + 0.032, 0.025) }
  return Object.assign(g, { arms })
}
/** A small steam engine and its carriages, narrow gauge. Every part points along +x. */
export function western(kit: Kit, p: T.Object3D) {
  const engine = kit.live(p), k = '#2b2a30'
  const b = kit.disk(engine, k, 0.05, 0.2, 0.02, 0.1, 0, 0.05, 12); b.rotation.z = -Math.PI / 2; kit.box(engine, '#a5322a', 0.3, 0.03, 0.1, 0, 0.035, 0); kit.box(engine, '#a5322a', 0.09, 0.13, 0.11, -0.07, 0.06, 0); kit.box(engine, k, 0.12, 0.015, 0.13, -0.07, 0.19, 0)
  kit.disk(engine, k, 0.016, 0.06, 0.17, 0.14, 0, 0.02, 8); kit.cone(engine, k, 0.04, 0.05, 0.17, 0.24, 0, 8).rotation.x = Math.PI; kit.disk(engine, '#e2b04a', 0.02, 0.03, 0.08, 0.145, 0); const cow = kit.cone(engine, '#a5322a', 0.055, 0.08, 0.22, 0.04, 0, 4); cow.rotation.z = -Math.PI / 2
  for (const x of [-0.09, 0.02, 0.11]) for (const s of [-1, 1]) { const w = kit.disk(engine, '#e2b04a', 0.03, 0.012, x, 0.032, s * 0.055 - 0.006, 0.03, 10); w.rotation.x = Math.PI / 2 }
  const cars = ['#e0b04a', '#3f7a5c'].map((c) => { const g = kit.live(p); kit.box(g, c, 0.24, 0.09, 0.11, 0, 0.05, 0); kit.box(g, kit.window, 0.2, 0.04, 0.114, 0, 0.085, 0); kit.box(g, '#6a4a30', 0.27, 0.015, 0.13, 0, 0.15, 0); for (const x of [-0.08, 0.08]) for (const s of [-1, 1]) { const w = kit.disk(g, k, 0.026, 0.012, x, 0.028, s * 0.05 - 0.006, 0.026, 8); w.rotation.x = Math.PI / 2 } return g })
  return [engine, ...cars]
}
/** A horse that points along +x, with a rider if you give it a coat. `gallop(t)` moves it. */
export function horse(kit: Kit, p: T.Object3D, color = '#8a5a36', coat?: string) {
  const g = kit.live(p), body = kit.live(g), dark = '#3a2a22'
  kit.ball(body, color, 0.15, 0, 0.26, 0, 0.075, 0.065); kit.rod(body, color, [0.1, 0.27, 0], [0.19, 0.4, 0], 0.036); kit.ball(body, color, 0.065, 0.225, 0.405, 0, 0.034, 0.03).rotation.z = -0.5; kit.rod(body, dark, [0.09, 0.33, 0], [0.165, 0.44, 0], 0.018); kit.rod(body, dark, [-0.14, 0.28, 0], [-0.2, 0.14, 0], 0.018)
  const legs = [[0.1, 1], [0.1, -1], [-0.1, 1], [-0.1, -1]].map(([x, s]) => { const l = kit.live(g, x, 0.22, s * 0.035); kit.rod(l, color, [0, 0, 0], [0, -0.2, 0], 0.019); kit.box(l, dark, 0.04, 0.025, 0.032, 0.005, -0.22, 0); return l })
  if (coat) { kit.lathe(body, coat, [[0, 0], [0.05, 0], [0.045, 0.06], [0.03, 0.12], [0, 0.13]], -0.02, 0.32, 0, 8); kit.ball(body, '#f0c09a', 0.045, -0.015, 0.495, 0); kit.disk(body, '#d9b880', 0.085, 0.012, -0.015, 0.515, 0, 0.085, 12); kit.disk(body, '#d9b880', 0.042, 0.05, -0.015, 0.52, 0, 0.035, 10); for (const s of [-1, 1]) kit.rod(body, '#34507a', [-0.02, 0.33, s * 0.05], [0.02, 0.2, s * 0.075], 0.02); kit.rod(body, coat, [0, 0.42, 0.04], [0.09, 0.36, 0.01], 0.014) }
  return Object.assign(g, { gallop(t: number, k = 1) { legs.forEach((l, i) => { l.rotation.z = 0.75 * k * Math.sin(t * 13 + (i < 2 ? 0 : 2.2) + (i % 2) * 0.6) }); body.rotation.z = 0.08 * k * Math.sin(t * 13); body.position.y = 0.03 * k * Math.abs(Math.sin(t * 6.5)) } })
}
/** The ferry to Visingsö: white and yellow, and the same at both ends. */
export function ferry(kit: Kit, p: T.Object3D, len = 0.6) {
  const f = kit.live(p), hull = kit.cut(f, '#f3f3ee', [[-len / 2 + 0.05, 0], [len / 2 - 0.05, 0], [len / 2, 0.09], [-len / 2, 0.09]], len * 0.3); hull.name = 'hull'; kit.box(f, '#e7b93a', len * 0.94, 0.02, len * 0.31, 0, 0.066, 0)
  for (const s of [-1, 1]) kit.box(f, '#f3f3ee', len * 0.62, 0.05, 0.02, 0, 0.09, s * len * 0.14); kit.box(f, '#f3f3ee', 0.13, 0.08, len * 0.3, 0, 0.14, 0); kit.box(f, kit.window, 0.135, 0.03, len * 0.305, 0, 0.17, 0); kit.box(f, '#e7b93a', 0.05, 0.07, 0.05, 0, 0.22, 0); for (const [x, c] of [[-0.16, '#c8402f'], [0.15, '#3f78b5']] as const) kit.box(f, c, 0.09, 0.045, 0.05, x, 0.09, 0)
  return f
}
