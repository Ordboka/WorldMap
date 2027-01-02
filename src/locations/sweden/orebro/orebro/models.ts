// The things of Örebro: a castle with four different ideas of a tower, a small knight, a very large rabbit, a lock, and a town in brick and plaster.
import * as T from 'three'
import { TAU, dice } from '@/engine/ease'
import type { Kit, P2, P3, Paint } from '@/engine/kit'
import { FALU, WHITE, doll } from '../../shared'
import { bus as anyBus } from '../../vehicles'
export { mushroom } from '../models'

type P = T.Object3D
export const STONE = '#c3b59b', DEEP = '#a79a83', PALE = '#ddd2ba', SLATE = '#59606b', GOLD = '#e2b04a', BRICK = '#a9553f', COPPER = '#6fa392', GRASS = '#7fb550'

/** Rows of windows on a wall that looks along +z. */
const rows = (kit: Kit, g: P, w: number, z: number, ys: number[], n: number, [a, b]: P2, trim: Paint = WHITE, x0 = 0) => { for (const y of ys) for (let i = 0; i < n; i++) { const x = x0 + ((i + 0.5) / n - 0.5) * w; kit.box(g, trim, a + 0.016, b + 0.018, 0.012, x, y - 0.009, z); kit.box(g, dice(i, y * 9 + w) > 0.4 ? kit.window : kit.windowOff, a, b, 0.02, x, y, z) } }
const around = (kit: Kit, g: P, w: number, d: number, ys: number[], nx: number, nz: number, size: P2, trim: Paint = WHITE) => { for (const [a, len, off, n] of [[0, w, d, nx], [Math.PI, w, d, nx], [Math.PI / 2, d, w, nz], [-Math.PI / 2, d, w, nz]]) { const q = kit.group(g); q.rotation.y = a; rows(kit, q, len * 0.92, off / 2, ys, n, size, trim) } }
/** A hipped roof. `top` is how much of it is left at the ridge. */
const hip = (kit: Kit, g: P, c: Paint, w: number, d: number, h: number, y: number, top = 0.4, x = 0, z = 0) => { const m = kit.mesh(g, new T.CylinderGeometry(top * Math.SQRT1_2, Math.SQRT1_2, h, 4, 1).rotateY(Math.PI / 4).translate(0, h / 2, 0), c, x, y, z); m.scale.set(w, 1, d); return m }
/** A ridge roof along x. */
const ridge = (kit: Kit, g: P, c: Paint, len: number, wide: number, up: number, y: number, x = 0, z = 0) => { const r = kit.cut(g, c, [[-wide / 2, 0], [wide / 2, 0], [0, up]], len, x, y, z); r.rotation.y = Math.PI / 2; return r }

/** Örebro slott, after photographs: four tall wings around a narrow yard. The tower in the south-west has a dome and a spire, the other three have bonnets, and next to it a stepped gable shows where the first tower of all stood.
 *  The front door is in the east, where the bridge is, under a curved gable. */
export function castle(kit: Kit, p: P) {
  const g = kit.group(p), X = 0.56, Z = 0.5, D = 0.36, H = 0.78, tone = [STONE, '#b8aa90', '#cbbfa6']
  // The rock it stands on, straight out of the water.
  kit.box(g, '#8f8675', X * 2 + 0.44, 0.34, Z * 2 + 0.44, 0, -0.32, 0)
  const wing = (long: number, x: number, z: number, turn: number, n: number) => {
    const o = kit.group(g, x, 0, z); o.rotation.y = turn; kit.box(o, tone[0], long, H, D); kit.box(o, DEEP, long + 0.01, 0.05, D + 0.025); kit.box(o, PALE, long, 0.018, D + 0.03, 0, H - 0.012, 0)
    // Stones of every colour that the fields had to offer.
    for (let i = 0; i < 26; i++) for (const s of [-1, 1]) kit.box(o, ['#a4957c', '#d3c7ae', '#b29f86', '#94897a'][(i + (s > 0 ? 1 : 0)) % 4], 0.05 + 0.03 * dice(i, turn + 1), 0.022, 0.006, (dice(i, turn + 2) - 0.5) * long * 0.86, 0.06 + dice(i, turn + s) * (H - 0.12), (s * D) / 2)
    rows(kit, o, long * 0.78, D / 2, [0.3, 0.46, 0.62], n, [0.04, 0.075], PALE); rows(kit, o, long * 0.78, D / 2, [0.14], n, [0.03, 0.04], PALE)
    ridge(kit, o, SLATE, long, D + 0.07, 0.3, H); for (let i = 0; i < n - 1; i++) { const u = ((i + 0.5) / (n - 1) - 0.5) * long * 0.6; kit.box(o, SLATE, 0.05, 0.075, 0.09, u, H + 0.07, D * 0.36); kit.box(o, kit.window, 0.03, 0.04, 0.012, u, H + 0.085, D * 0.36 + 0.043) }
    return o
  }
  wing(X * 2, 0, Z - 0.06, 0, 6); wing(X * 2, 0, -Z + 0.06, Math.PI, 6); wing(Z * 2, -X + 0.06, 0, -Math.PI / 2, 5); const east = wing(Z * 2, X - 0.06, 0, Math.PI / 2, 5)
  for (const [x, z] of [[-0.24, Z - 0.08], [0.2, Z - 0.02], [0.1, -Z + 0.1], [-X + 0.08, -0.1]]) { kit.box(g, '#a4594a', 0.07, 0.17, 0.07, x, H + 0.2, z) }
  // The door, with a frame that somebody ordered in the 1890s.
  kit.box(east, PALE, 0.2, 0.27, 0.04, 0, 0, D / 2 + 0.01); kit.box(east, '#3f2f28', 0.1, 0.18, 0.05, 0, 0, D / 2 + 0.012); kit.cut(east, PALE, [[-0.12, 0], [0.12, 0], [0, 0.07]], 0.05, 0, 0.27, D / 2 + 0.01)
  kit.cut(east, STONE, [[-0.22, 0], [0.22, 0], [0.2, 0.1], [0.12, 0.13], [0.12, 0.22], [0.06, 0.26], [0, 0.33], [-0.06, 0.26], [-0.12, 0.22], [-0.12, 0.13], [-0.2, 0.1]], 0.06, 0, H - 0.01, D / 2 - 0.02)
  // The stepped gable, on the corner where the old keep was.
  { const o = kit.group(g, -X + 0.42, 0, Z + D / 2 - 0.076); kit.box(o, STONE, 0.3, H + 0.06, 0.08); for (let i = 0; i < 4; i++) kit.box(o, i % 2 ? PALE : STONE, 0.3 - i * 0.075, 0.075, 0.08, 0, H + 0.05 + i * 0.072, 0); rows(kit, o, 0.1, 0.04, [0.3, 0.46, 0.62, 0.79], 1, [0.045, 0.075], PALE) }
  const tower = (x: number, z: number, r: number, h: number, dome: boolean) => {
    const o = kit.group(g, x, 0, z); kit.disk(o, '#8f8675', r * 1.1, 0.34, 0, -0.32, 0, r * 1.07, 24); kit.disk(o, DEEP, r * 1.05, 0.1, 0, 0, 0, r * 1.02, 24); kit.disk(o, tone[dome ? 0 : 2], r * 1.01, h, 0, 0, 0, r * 0.98, 24)
    for (let i = 0; i < 40; i++) { const a = dice(i, x) * TAU, y = 0.05 + dice(i, z) * (h - 0.1), b = kit.box(o, ['#a4957c', '#d3c7ae', '#b29f86', '#94897a'][i % 4], 0.05, 0.022, 0.012, Math.sin(a) * r * 0.985, y, Math.cos(a) * r * 0.985); b.rotation.y = a }
    for (let i = 0; i < 8; i++) for (const y of h > 0.7 ? [0.26, 0.45, 0.62] : [0.26, 0.42]) { const a = (i / 8) * TAU + 0.2, b = kit.box(o, PALE, 0.055, 0.075, 0.02, Math.sin(a) * r * 0.985, y, Math.cos(a) * r * 0.985); b.rotation.y = a; const q = kit.box(o, kit.window, 0.034, 0.055, 0.028, Math.sin(a) * r * 0.985, y + 0.01, Math.cos(a) * r * 0.985); q.rotation.y = a }
    // A gallery on little brackets goes round under the roof.
    for (let i = 0; i < 22; i++) { const a = (i / 22) * TAU; kit.box(o, PALE, 0.028, 0.05, 0.04, Math.sin(a) * r * 1.03, h - 0.03, Math.cos(a) * r * 1.03).rotation.y = a } kit.disk(o, tone[2], r * 1.08, 0.1, 0, h + 0.015, 0, r * 1.08, 24); kit.disk(o, SLATE, r * 1.13, 0.02, 0, h + 0.112, 0, r * 1.13, 24)
    const y = h + 0.13
    if (dome) {
      kit.disk(o, tone[0], r * 0.9, 0.09, 0, y - 0.01, 0, r * 0.88, 24); kit.lathe(o, SLATE, [[r * 0.98, 0.07], [r * 0.95, 0.13], [r * 0.82, 0.21], [r * 0.58, 0.28], [r * 0.3, 0.32], [0, 0.33]], 0, y, 0, 24)
      kit.disk(o, SLATE, r * 0.27, 0.03, 0, y + 0.31, 0, r * 0.27, 12); for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; kit.rod(o, '#6d747f', [Math.cos(a) * r * 0.2, y + 0.33, Math.sin(a) * r * 0.2], [Math.cos(a) * r * 0.2, y + 0.43, Math.sin(a) * r * 0.2], 0.012) } kit.lathe(o, SLATE, [[r * 0.29, 0], [r * 0.24, 0.05], [r * 0.12, 0.09], [r * 0.05, 0.14], [0.006, 0.26], [0, 0.33]], 0, y + 0.42, 0, 12); kit.ball(o, GOLD, 0.014, 0, y + 0.75, 0)
    } else { kit.lathe(o, SLATE, [[r * 1.06, 0], [r * 1.0, 0.05], [r * 0.82, 0.14], [r * 0.5, 0.24], [r * 0.22, 0.31], [r * 0.1, 0.36], [0.006, 0.46], [0, 0.5]], 0, y - 0.01, 0, 24); kit.ball(o, GOLD, 0.013, 0, y + 0.49, 0) }
  }
  // The two in the west were made higher in the 1890s, because somebody had read a source wrong.
  tower(-X, Z, 0.3, 0.74, true); tower(-X, -Z, 0.25, 0.66, false); tower(X, Z, 0.26, 0.5, false); tower(X, -Z, 0.25, 0.5, false)
  return g
}

/** S:t Nicolai kyrka: grey stone, a tower in the west with a green spire, and gables with points on them. Along x. */
export function nicolai(kit: Kit, p: P) {
  const g = kit.group(p), wall = '#cbbfa8', trim = '#e5dcc8'; kit.box(g, wall, 0.88, 0.36, 0.46, 0.16, 0, 0); kit.box(g, DEEP, 0.9, 0.04, 0.48, 0.16, 0, 0); ridge(kit, g, COPPER, 0.9, 0.52, 0.3, 0.36, 0.16, 0)
  for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) { const x = -0.12 + i * 0.2; kit.box(g, trim, 0.075, 0.2, 0.012, x, 0.08, s * 0.231); kit.box(g, kit.window, 0.052, 0.17, 0.02, x, 0.09, s * 0.231); kit.cone(g, trim, 0.045, 0.05, x, 0.275, s * 0.231, 4); const b = kit.cut(g, trim, [[0, 0], [0.06, 0], [0, 0.28]], 0.035, x + 0.1, 0, s * 0.23); b.rotation.y = (-s * Math.PI) / 2 }
    // A gable in the middle of each long side.
    kit.box(g, wall, 0.26, 0.38, 0.12, 0.28, 0, s * 0.24); kit.cut(g, wall, [[-0.14, 0], [0.14, 0], [0, 0.24]], 0.12, 0.28, 0.37, s * 0.24); kit.box(g, kit.window, 0.09, 0.22, 0.012, 0.28, 0.12, s * 0.302); kit.box(g, '#5b4334', 0.07, 0.1, 0.014, 0.28, 0, s * 0.302); for (const x of [0.15, 0.41]) kit.cone(g, trim, 0.028, 0.16, x, 0.38, s * 0.29, 4) }
  const t = kit.group(g, -0.4, 0, 0); kit.box(t, wall, 0.32, 0.72, 0.32); for (const y of [0.34, 0.7]) kit.box(t, trim, 0.345, 0.022, 0.345, 0, y, 0)
  for (const a of [0, 1, 2, 3]) { const q = kit.group(t); q.rotation.y = (a * Math.PI) / 2; for (const s of [-1, 1]) kit.box(q, '#4a4f58', 0.05, 0.14, 0.014, s * 0.05, 0.47, 0.161); kit.cut(q, wall, [[-0.16, 0], [0.16, 0], [0, 0.24]], 0.02, 0, 0.72, 0.15); const c = kit.disk(q, WHITE, 0.05, 0.014, 0, 0.82, 0.158, 0.05, 16); c.rotation.x = Math.PI / 2; kit.box(q, GOLD, 0.007, 0.038, 0.004, 0, 0.82, 0.175); kit.cone(q, trim, 0.026, 0.17, 0.155, 0.7, 0.155, 4) }
  kit.cone(t, COPPER, 0.2, 0.82, 0, 0.74, 0, 8); kit.ball(t, GOLD, 0.02, 0, 1.57, 0); kit.box(t, GOLD, 0.01, 0.1, 0.01, 0, 1.58, 0); kit.box(t, GOLD, 0.055, 0.01, 0.01, 0, 1.64, 0)
  return g
}
/** Rådhuset, 1863: a town hall that wanted to be a cathedral. Looks along +z. */
export function townHall(kit: Kit, p: P) {
  const g = kit.group(p), wall = '#e6d3a8', trim = '#f7efdc'; kit.box(g, '#b0a898', 0.9, 0.04, 0.42); kit.box(g, wall, 0.88, 0.46, 0.4); for (const y of [0.16, 0.45]) kit.box(g, trim, 0.9, 0.016, 0.42, 0, y, 0); around(kit, g, 0.88, 0.4, [0.05, 0.2, 0.33], 9, 4, [0.038, 0.085], trim); ridge(kit, g, SLATE, 0.88, 0.44, 0.2, 0.46)
  for (const s of [-1, 1]) for (const x of [-0.33, 0, 0.33]) { const w = x ? 0.2 : 0.28, h = x ? 0.18 : 0.27; kit.box(g, wall, w, 0.48, 0.05, x, 0, s * 0.2); kit.cut(g, wall, [[-w / 2, 0], [w / 2, 0], [w / 2, h * 0.3], [w / 4, h * 0.35], [w / 4, h * 0.65], [0, h], [-w / 4, h * 0.65], [-w / 4, h * 0.35], [-w / 2, h * 0.3]], 0.05, x, 0.47, s * 0.2); for (const q of [-1, 1]) kit.cone(g, trim, 0.018, 0.13, x + (q * w) / 2, 0.5, s * 0.21, 4); rows(kit, g, w * 0.8, s * 0.226, [0.05, 0.2, 0.33], x ? 2 : 3, [0.036, 0.09], trim, x) }
  kit.disk(g, WHITE, 0.045, 0.012, 0, 0.56, 0.226, 0.045, 16).rotation.x = Math.PI / 2; kit.box(g, '#5b4334', 0.07, 0.12, 0.02, 0, 0, 0.23); return g
}
/** Stora Hotellet, since 1858, with a view of the castle from the better rooms. */
export function hotel(kit: Kit, p: P) {
  const g = kit.group(p), wall = '#f0e3c4'; kit.box(g, '#b0a898', 0.66, 0.05, 0.62); kit.box(g, wall, 0.64, 0.54, 0.6); for (const y of [0.15, 0.53]) kit.box(g, WHITE, 0.67, 0.02, 0.63, 0, y, 0); around(kit, g, 0.64, 0.6, [0.05, 0.19, 0.31, 0.42], 6, 6, [0.042, 0.07]); hip(kit, g, SLATE, 0.68, 0.64, 0.14, 0.55, 0.62)
  for (const x of [-0.26, 0.26]) for (const z of [-0.24, 0.24]) { kit.box(g, wall, 0.14, 0.13, 0.14, x, 0.54, z); hip(kit, g, SLATE, 0.17, 0.17, 0.15, 0.67, 0.12, x, z) } kit.box(g, '#a33a34', 0.16, 0.012, 0.1, 0, 0.14, 0.35); return g
}
/** The theatre by the bridge, as white as a cake. */
export function theatre(kit: Kit, p: P) {
  const g = kit.group(p), wall = '#f4ead0'; kit.box(g, wall, 0.56, 0.4, 0.5); kit.box(g, WHITE, 0.59, 0.02, 0.53, 0, 0.39, 0); around(kit, g, 0.56, 0.5, [0.05, 0.21], 5, 4, [0.045, 0.11]); hip(kit, g, SLATE, 0.6, 0.54, 0.12, 0.41, 0.5); kit.box(g, wall, 0.34, 0.2, 0.28, 0, 0.42, -0.08); hip(kit, g, SLATE, 0.37, 0.31, 0.08, 0.62, 0.5, 0, -0.08)
  for (const s of [-1, 1]) for (const x of [-0.12, -0.04, 0.04, 0.12]) kit.rod(g, WHITE, [s * 0.29, 0.18, x], [s * 0.29, 0.38, x], 0.014); for (const s of [-1, 1]) { const f = kit.cut(g, WHITE, [[-0.17, 0], [0.17, 0], [0, 0.09]], 0.03, s * 0.285, 0.4, 0); f.rotation.y = Math.PI / 2 } return g
}
/** Karolinska skolan: a long yellow school, for the sort of people who later write novels about their teachers. */
export function school(kit: Kit, p: P) {
  const g = kit.group(p), wall = '#e9c986'; kit.box(g, wall, 1.3, 0.44, 0.36); kit.box(g, wall, 0.38, 0.54, 0.44); for (const w of [1.33, 0.4]) kit.box(g, WHITE, w, 0.018, w > 1 ? 0.39 : 0.47, 0, w > 1 ? 0.43 : 0.53, 0); around(kit, g, 1.3, 0.36, [0.05, 0.18, 0.31], 13, 3, [0.042, 0.08]); rows(kit, g, 0.36, 0.22, [0.05, 0.19, 0.35], 4, [0.045, 0.095]); hip(kit, g, SLATE, 1.34, 0.4, 0.13, 0.45, 0.75); kit.cut(g, wall, [[-0.2, 0], [0.2, 0], [0, 0.12]], 0.44, 0, 0.54, 0); kit.cut(g, WHITE, [[-0.21, 0], [0.21, 0], [0, 0.13]], 0.02, 0, 0.535, 0.22); return g
}
/** Olaus Petri kyrka, 1912: brick, with one tall tower. The tower looks along +z. */
export function olaus(kit: Kit, p: P) {
  const g = kit.group(p), wall = '#a85a44', trim = '#d9c3a0'; kit.box(g, wall, 0.44, 0.4, 0.92, 0, 0, -0.16); kit.box(g, '#8f8a80', 0.46, 0.05, 0.94, 0, 0, -0.16); const r = kit.cut(g, COPPER, [[-0.26, 0], [0.26, 0], [0, 0.34]], 0.94, 0, 0.4, -0.16); void r; kit.box(g, wall, 0.8, 0.38, 0.26, 0, 0, -0.34); ridge(kit, g, COPPER, 0.82, 0.3, 0.24, 0.38, 0, -0.34)
  for (const s of [-1, 1]) for (const z of [-0.02, 0.14, -0.55]) { kit.box(g, trim, 0.012, 0.2, 0.07, s * 0.221, 0.1, z); kit.box(g, kit.window, 0.02, 0.17, 0.045, s * 0.221, 0.11, z) }
  kit.box(g, wall, 0.3, 0.86, 0.3, 0, 0, 0.36); for (const y of [0.4, 0.84]) kit.box(g, trim, 0.32, 0.018, 0.32, 0, y, 0.36); for (const a of [0, 1, 2, 3]) { const q = kit.group(g, 0, 0, 0.36); q.rotation.y = (a * Math.PI) / 2; for (const s of [-1, 1]) kit.box(q, '#3f3f48', 0.045, 0.17, 0.012, s * 0.055, 0.55, 0.152); kit.cut(q, wall, [[-0.15, 0], [0.15, 0], [0, 0.17]], 0.02, 0, 0.85, 0.14); kit.cone(q, COPPER, 0.035, 0.14, 0.13, 0.86, 0.13, 4) } kit.box(g, '#5b4334', 0.09, 0.14, 0.014, 0, 0, 0.512); kit.cone(g, COPPER, 0.19, 0.95, 0, 0.86, 0.36, 8); kit.ball(g, GOLD, 0.018, 0, 1.82, 0.36)
  return g
}
/** The two brothers in bronze, by the church that is named after one of them. */
export function brothers(kit: Kit, p: P) { const g = kit.group(p), b = '#5f6b5a'; kit.box(g, '#a9a398', 0.22, 0.12, 0.14); for (const s of [-1, 1]) { const q = kit.group(g, s * 0.05, 0.12, 0); kit.lathe(q, b, [[0.05, 0], [0.04, 0.09], [0.034, 0.14], [0, 0.155]], 0, 0, 0, 10); kit.ball(q, b, 0.026, 0, 0.175, 0); kit.box(q, '#6f7c69', 0.045, 0.05, 0.02, 0, 0.09, 0.042) } return g }
/** The station from the 1860s: yellow, along z, with the platform on its west side. */
export function station(kit: Kit, p: P) {
  const g = kit.group(p), wall = '#e3b765'; for (const [z, w, h, l] of [[0, 0.32, 0.4, 0.36], [-0.44, 0.24, 0.26, 0.54], [0.44, 0.24, 0.26, 0.54]]) { const q = kit.group(g, 0, 0, z); kit.box(q, wall, w, h, l); kit.box(q, WHITE, w + 0.025, 0.018, l + 0.02, 0, h - 0.015, 0); around(kit, q, w, l, z ? [0.08] : [0.07, 0.24], 2, z ? 5 : 3, [0.045, 0.09]); hip(kit, q, SLATE, w + 0.05, l + 0.05, z ? 0.1 : 0.15, h, 0.4) }
  for (const s of [-1, 1]) kit.disk(g, '#fffdf4', 0.032, 0.012, s * 0.162, 0.36, 0, 0.032, 14).rotation.z = (-s * Math.PI) / 2; kit.box(g, '#b9b5ac', 0.18, 0.05, 1.5, 0.27, 0, 0); return g
}
/** Krämaren, 1963: a department store with two blocks of flats on its head. For a while people came from far away to look. */
export function kramaren(kit: Kit, p: P) {
  const g = kit.group(p); kit.box(g, '#d9d5cb', 0.98, 0.22, 0.6); for (const s of [-1, 1]) kit.box(g, kit.glow('#ffe0a0', '#7f97a6'), 0.9, 0.07, 0.012, 0, 0.03, s * 0.302); kit.box(g, '#5a6470', 1.0, 0.02, 0.62, 0, 0.21, 0)
  for (const s of [-1, 1]) { const q = kit.group(g, s * 0.26, 0.22, 0); kit.box(q, '#efece3', 0.26, 0.92, 0.36); for (let f = 0; f < 8; f++) { kit.box(q, ['#b5774c', '#c98f5c'][f % 2], 0.265, 0.03, 0.365, 0, 0.03 + f * 0.112, 0); for (const v of [-1, 1]) for (let i = 0; i < 3; i++) kit.box(q, dice(f * 3 + i, s) > 0.45 ? kit.window : kit.windowOff, 0.045, 0.05, 0.37, -0.08 + i * 0.08, 0.07 + f * 0.112, v * 0.001) } kit.box(q, '#5a6470', 0.14, 0.06, 0.2, 0, 0.92, 0) } return g
}
/** Conventum: glass and copper, where the town goes for concerts, conferences and coffee. */
export function conventum(kit: Kit, p: P) { const g = kit.group(p); kit.box(g, '#c98a5c', 0.94, 0.38, 0.5); kit.box(g, kit.glow('#ffe0a0', '#9fc3d0'), 0.96, 0.24, 0.2, 0, 0.03, 0.2); for (let i = 0; i < 12; i++) kit.box(g, '#e9ecee', 0.01, 0.25, 0.012, -0.44 + i * 0.08, 0.03, 0.302); kit.box(g, '#e9ecee', 1.02, 0.025, 0.66, 0, 0.29, 0.06); kit.box(g, '#b87a50', 0.42, 0.24, 0.36, -0.18, 0.36, -0.04); return g }
/** The football ground. Green, with somebody on it. */
export function arena(kit: Kit, p: P) {
  const g = kit.group(p); kit.box(g, '#b9b5ac', 1.62, 0.02, 1.02); kit.box(g, '#5cae4a', 1.16, 0.026, 0.72); for (let i = 0; i < 5; i++) kit.box(g, '#6bbd57', 0.116, 0.028, 0.708, -0.464 + i * 0.232, 0, 0); const w = '#f7fbf2'; for (const s of [-1, 1]) { kit.box(g, w, 1.1, 0.03, 0.008, 0, 0, s * 0.33); kit.box(g, w, 0.008, 0.03, 0.66, s * 0.55, 0, 0); kit.box(g, w, 0.008, 0.07, 0.012, s * 0.55, 0.02, -0.06); kit.box(g, w, 0.008, 0.07, 0.012, s * 0.55, 0.02, 0.06); kit.box(g, w, 0.008, 0.008, 0.13, s * 0.55, 0.085, 0) } kit.box(g, w, 0.008, 0.03, 0.66)
  for (const s of [-1, 1]) { const q = kit.group(g, 0, 0, s * 0.45); q.rotation.y = s > 0 ? Math.PI : 0; for (let i = 0; i < 3; i++) kit.box(q, ['#c9ccd0', '#2f3440', '#dfe2e4'][i], 1.2, 0.05 + i * 0.045, 0.055, 0, 0, -i * 0.055 + 0.02); kit.box(q, '#e8ecee', 1.24, 0.014, 0.24, 0, 0.27, -0.05).rotation.x = 0.12; for (const x of [-0.55, 0, 0.55]) kit.rod(q, '#8f969e', [x, 0, -0.12], [x, 0.27, -0.12], 0.011) }
  for (const x of [-0.72, 0.72]) for (const z of [-0.45, 0.45]) { kit.rod(g, '#aab0b6', [x, 0, z], [x, 0.62, z], 0.013); kit.box(g, kit.glow('#fff6da', '#dfe6ea'), 0.1, 0.06, 0.03, x, 0.6, z).rotation.y = Math.atan2(-x, -z) } return g
}

/** Engelbrekt, 1865. The plinth is granite and does not move; he looks along +z and can turn. */
export function engelbrekt(kit: Kit, p: P) {
  const g = kit.live(p), base = kit.group(g), b = '#4f6a5c', light = '#648271'; kit.box(base, '#a8a298', 0.4, 0.04, 0.4); kit.box(base, '#b7b0a4', 0.3, 0.06, 0.3, 0, 0.04, 0); kit.box(base, '#c4beb1', 0.22, 0.2, 0.22, 0, 0.1, 0); kit.box(base, '#a8a298', 0.26, 0.025, 0.26, 0, 0.29, 0)
  const man = kit.live(g, 0, 0.315, 0); for (const s of [-1, 1]) { kit.rod(man, b, [s * 0.03, 0, 0.005], [s * 0.024, 0.13, 0], 0.02); kit.box(man, b, 0.032, 0.018, 0.055, s * 0.032, 0, 0.014) } kit.lathe(man, light, [[0.052, 0], [0.047, 0.05], [0.058, 0.12], [0.02, 0.15], [0, 0.152]], 0, 0.11, 0, 12); kit.disk(man, b, 0.053, 0.016, 0, 0.145, 0, 0.05, 12)
  const head = kit.live(man, 0, 0.26, 0); kit.ball(head, light, 0.038, 0, 0.034, 0); kit.lathe(head, b, [[0.046, 0.03], [0.045, 0.05], [0.032, 0.076], [0, 0.088]], 0, 0, 0, 12); kit.ball(head, b, 0.024, 0, 0.012, 0.022, 0.026, 0.02); for (const s of [-1, 1]) kit.ball(head, '#22302a', 0.005, s * 0.014, 0.036, 0.036)
  // One hand on the sword, and one for the kingdom.
  const arms = [-1, 1].map((s) => { const a = kit.live(man, s * 0.056, 0.235, 0); kit.rod(a, light, [0, 0, 0], [s * 0.012, -0.085, 0.004], 0.017); kit.ball(a, b, 0.017, s * 0.013, -0.097, 0.005); return a }); arms[0].rotation.x = -0.75; const sword = kit.live(arms[0], -0.013, -0.097, 0.005); sword.rotation.x = 0.75; kit.rod(sword, '#8fa197', [0, 0.03, 0], [0, -0.17, 0], 0.006); kit.rod(sword, '#8fa197', [-0.03, 0.0, 0], [0.03, 0.0, 0], 0.006)
  return Object.assign(g, { man, head, arms })
}
/** The Big Yellow Rabbit that Florentijn Hofman made for Open Art in 2011, .95 tall: a toy, slumped where somebody dropped it. Looks along +z. Drawn after descriptions, in shingles. */
export function rabbit(kit: Kit, p: P) {
  const g = kit.live(p), Y = ['#f6cf2e', '#fbdc4e', '#eec022'], body = kit.live(g), fur = (r: number, x: number, y: number, z: number, ry = r, rz = r, i = 0, q: P = body) => {
    kit.ball(q, Y[i % 3], r, x, y, z, ry, rz)
    // Shingles, row over row.
    const n = Math.round(ry / 0.05); for (let k = 1; k < n * 2; k++) { const v = -1 + k / n, c = Math.sqrt(1 - v * v), m = Math.max(5, Math.round((c * r * TAU) / 0.075)); for (let j = 0; j < m; j++) { const a = ((j + (k % 2) / 2) / m) * TAU, t = kit.box(q, Y[(j * 7 + k * 3) % 3], 0.05, 0.05, 0.012, x + Math.sin(a) * c * r * 1.002, y + v * ry - 0.025, z + Math.cos(a) * c * rz * 1.002); t.rotation.set(-v * 0.9, a, 0, 'YXZ') } }
  }
  fur(0.29, 0, 0.27, 0, 0.3, 0.26); const head = kit.live(body, 0, 0.55, 0.0); fur(0.2, 0, 0.14, 0.02, 0.19, 0.185, 1, head)
  const ears: T.Group[] = []; for (const s of [-1, 1]) { const ear = kit.live(head, s * 0.085, 0.29, -0.02); kit.ball(ear, Y[1], 0.055, 0, 0.17, 0, 0.21, 0.035); kit.ball(ear, '#f7e8a0', 0.03, 0, 0.16, 0.022, 0.15, 0.02); ear.rotation.z = s > 0 ? -0.9 : 0.16; ear.rotation.x = -0.12; ears.push(ear); kit.ball(head, '#2a2320', 0.024, s * 0.075, 0.18, 0.185, 0.026, 0.014); kit.ball(head, '#fbe27a', 0.05, s * 0.04, 0.085, 0.19, 0.04, 0.035) } kit.ball(head, '#e58a7a', 0.026, 0, 0.125, 0.222, 0.018, 0.014)
  const legs = [-1, 1].map((s) => { const l = kit.live(g, s * 0.16, 0.1, 0.16); l.rotation.y = s * 0.42; kit.ball(l, Y[2], 0.11, 0, 0, 0.12, 0.1, 0.2); kit.ball(l, Y[1], 0.1, 0, 0.055, 0.3, 0.145, 0.055); kit.ball(l, '#f7e8a0', 0.055, 0, 0.05, 0.352, 0.08, 0.02); return l })
  const arms = [-1, 1].map((s) => { const a = kit.live(body, s * 0.25, 0.42, 0.04); kit.ball(a, Y[2], 0.075, s * 0.05, -0.13, 0.05, 0.18, 0.075); a.rotation.z = s * 0.35; return a })
  return Object.assign(g, { body, head, ears, legs, arms })
}

/** A Swedish steam-boat day in August: the boat for trips on the canal and the lake. White, along +x, .95 long. */
export function tourBoat(kit: Kit, p: P) {
  const g = kit.live(p), o = (k: number): P2[] => [[-0.46, -0.1 * k], [0.18, -0.115 * k], [0.36, -0.07 * k], [0.48, 0], [0.36, 0.07 * k], [0.18, 0.115 * k], [-0.46, 0.1 * k]]; kit.area(g, '#20557e', o(0.94), { y: -0.03, h: 0.06, soft: false }); kit.area(g, '#fbfaf5', o(1), { y: 0.03, h: 0.055, soft: false }); kit.area(g, '#c79a63', o(0.86).map(([x, z]): P2 => [x * 0.96, z]), { y: 0.08, h: 0.008, soft: false })
  kit.box(g, '#fbfaf5', 0.5, 0.085, 0.16, -0.08, 0.085, 0); for (let i = 0; i < 6; i++) kit.box(g, kit.window, 0.05, 0.042, 0.166, -0.285 + i * 0.082, 0.11, 0); kit.box(g, '#d9cfb8', 0.54, 0.012, 0.19, -0.08, 0.17, 0); kit.box(g, '#fbfaf5', 0.1, 0.08, 0.12, 0.13, 0.18, 0); kit.box(g, kit.window, 0.104, 0.035, 0.1, 0.132, 0.215, 0); kit.box(g, '#d9cfb8', 0.13, 0.01, 0.14, 0.13, 0.26, 0); kit.disk(g, '#e2b04a', 0.026, 0.08, 0.02, 0.18, 0, 0.024, 12); kit.disk(g, '#24262d', 0.027, 0.02, 0.02, 0.255, 0, 0.027, 12)
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const c = ['#c8402f', '#3f78b5', '#e2a93a', '#5b8f6c'][(i + (s > 0 ? 2 : 0)) % 4], u = -0.28 + i * 0.09; kit.lathe(g, c, [[0.018, 0], [0.013, 0.035], [0, 0.04]], u, 0.18, s * 0.045, 8); kit.ball(g, '#f0c09a', 0.014, u, 0.228, s * 0.045) } kit.rod(g, WHITE, [-0.44, 0.08, 0], [-0.47, 0.22, 0], 0.005); kit.box(g, '#1267a8', 0.07, 0.045, 0.004, -0.506, 0.17, 0); kit.box(g, '#fbcb16', 0.07, 0.01, 0.006, -0.506, 0.188, 0); kit.box(g, '#fbcb16', 0.01, 0.045, 0.006, -0.49, 0.17, 0); return g
}
/** One pair of lock gates across a channel along x. `open(k)` swings them against the walls. */
export function gates(kit: Kit, p: P, x: number, half: number, y: number) {
  const g = kit.live(p, x, 0, 0), doors = [-1, 1].map((s) => { const d = kit.live(g, 0, 0, s * half); kit.box(d, '#5b4636', 0.035, y + 0.04, half * 1.02, 0, -0.05, (-s * half) / 2); kit.box(d, '#8a6a4a', 0.028, 0.026, half * 1.7, 0, y + 0.01, s * half * 0.12); kit.box(d, WHITE, 0.03, 0.028, half * 0.3, 0, y + 0.01, s * half * 0.85); return { d, s } })
  return { g, open(k: number) { for (const { d, s } of doors) d.rotation.y = s * (0.3 + 1.2 * k) } }
}

/** A house from the old quarters, as they stand in Wadköping. Its gable looks along +z. */
export function timber(kit: Kit, p: P, wall: string, w: number, h: number, d: number, { roof = '#a4583f', turf = false, n = 3, loft = false }: { roof?: string; turf?: boolean; n?: number; loft?: boolean } = {}) {
  const g = kit.group(p), up = w * (turf ? 0.36 : 0.46), white = wall === FALU || wall === '#8d3b2f' ? WHITE : '#fbf7ea'; kit.box(g, '#a59d90', w + 0.02, 0.035, d + 0.02); kit.cut(g, wall, [[-w / 2, 0.02], [w / 2, 0.02], [w / 2, h], [0, h + up], [-w / 2, h]], d)
  const a = Math.atan2(up, w / 2), len = w / 2 / Math.cos(a) + 0.05; for (const s of [-1, 1]) { const r = kit.box(g, turf ? '#76a84c' : roof, len, turf ? 0.045 : 0.026, d + 0.07, s * w * 0.258, h + up / 2 - 0.006, 0); r.rotation.z = -s * a; if (turf) for (let i = 0; i < 9; i++) { const q = kit.ball(g, ['#8fbf5a', '#e8d36a', '#6a9c46'][i % 3], 0.022, s * w * (0.12 + 0.3 * dice(i, s)), 0, (dice(i, 7 + s) - 0.5) * d); q.position.y = h + up * (1 - Math.abs(q.position.x) / (w / 2)) + 0.03 } }
  for (const x of [-1, 1]) for (const z of [-1, 1]) if (white === WHITE) kit.box(g, WHITE, 0.028, h, 0.028, (x * w) / 2, 0.02, (z * d) / 2)
  for (const s of [-1, 1]) { const q = kit.group(g); q.rotation.y = (s * Math.PI) / 2; rows(kit, q, d * 0.86, w / 2, loft ? [0.07, h * 0.62] : [0.075], n, [0.05, 0.075], white) } rows(kit, g, w * 0.8, d / 2, loft ? [h * 0.62] : [0.075], 2, [0.05, 0.075], white); rows(kit, g, w * 0.3, d / 2, [h + up * 0.12], 1, [0.045, 0.055], white); kit.box(g, '#4f6b5a', 0.075, 0.13, 0.03, 0, 0.02, d / 2); kit.box(g, '#a4594a', 0.06, 0.15, 0.06, w * 0.1, h + up * 0.72, -d * 0.2); return g
}
/** A brick or plaster house in the straight streets: its front looks along +z. */
export function townhouse(kit: Kit, p: P, wall: string, w: number, h: number, d: number, i: number) {
  const g = kit.group(p), f = Math.max(2, Math.round(h / 0.15)); kit.box(g, '#a49d92', w + 0.012, 0.04, d + 0.012); kit.box(g, wall, w, h, d); kit.box(g, '#f2e8d2', w + 0.028, 0.018, d + 0.028, 0, h - 0.014, 0); if (i % 3 === 0) kit.box(g, '#f2e8d2', w + 0.012, 0.009, d + 0.012, 0, h / f, 0)
  around(kit, g, w, d, Array.from({ length: f }, (_, k) => (h / f) * k + (h / f) * 0.27 + (k ? 0 : 0.01)), Math.max(3, Math.round(w / 0.105)), Math.max(2, Math.round(d / 0.12)), [0.04, (h / f) * 0.5], wall === BRICK ? '#e9dcc4' : WHITE); hip(kit, g, ['#7a4a40', '#59606b', '#9a5644', '#6b5a58'][i % 4], w + 0.034, d + 0.034, 0.13, h, 0.55)
  if (i % 4 === 1) kit.cut(g, wall, [[-0.09, 0], [0.09, 0], [0.09, 0.05], [0, 0.13], [-0.09, 0.05]], 0.05, 0, h - 0.01, d / 2 - 0.02); for (const s of i % 2 ? [-1, 1] : [1]) kit.box(g, '#a4594a', 0.045, 0.15, 0.045, s * w * 0.24, h + 0.05, -0.03); return g
}
/** The town's buses: white and blue, https://www.svt.se/nyheter/lokalt/orebro/lanstrafiken-svarar-darfor-blir-de-nya-bussarna-vita-och-bla */
export const townBus = (kit: Kit, p: P, to?: string, len = 0.5) => { const g = kit.live(p); g.name = 'vehicle orebro'; anyBus(kit, g, 'orebro', { len, h: 0.15, w: 0.11, y: 0.03, to }); return g }
/** A lapwing or something like it, .16 tall, along +x. `wing` lets it fly. */
export function wader(kit: Kit, p: P, coat = '#8a7a66', legs = '#d8482f', crest = false) {
  const g = kit.live(p), leg = kit.live(g), body = kit.live(g, 0, 0.09, 0); for (const s of [-1, 1]) kit.rod(leg, legs, [0, 0, s * 0.012], [0, 0.075, s * 0.012], 0.004); kit.ball(body, coat, 0.048, 0, 0, 0, 0.027, 0.026).rotation.z = 0.2; kit.ball(body, '#fbf8ef', 0.038, 0.004, -0.009, 0, 0.022, 0.024)
  const head = kit.live(body, 0.042, 0.022, 0); kit.ball(head, coat, 0.018, 0, 0.012, 0); kit.rod(head, legs, [0.014, 0.012, 0], [0.056, 0.006, 0], 0.0035); if (crest) kit.tube(head, '#22262c', [[-0.008, 0.026, 0], [-0.026, 0.038, 0], [-0.034, 0.052, 0]], 0.003); for (const s of [-1, 1]) kit.ball(head, '#1b1a20', 0.003, 0.009, 0.016, s * 0.015)
  const wings = [-1, 1].map((s) => { const w = kit.live(body, 0, 0.012, s * 0.02); kit.area(w, coat, ([[0.03, 0], [0.012, 0.085], [-0.03, 0.1], [-0.03, 0]] as P2[]).map(([x, z]): P2 => [x, s * z]), { h: 0.004, soft: false }); kit.area(w, '#fbf8ef', ([[-0.012, 0], [-0.022, 0.09], [-0.034, 0.09], [-0.034, 0]] as P2[]).map(([x, z]): P2 => [x, s * z]), { h: 0.0055, soft: false }); return { w, s } })
  return Object.assign(g, { head, leg, wing(k: number, t: number) { for (const { w, s } of wings) { w.visible = k > 0.02; w.scale.z = Math.max(0.02, k); w.rotation.x = -s * (0.15 + 0.75 * Math.sin(t)) * k } leg.scale.y = 1 - 0.6 * k; leg.position.set(-0.05 * k, 0.05 * k, 0); leg.rotation.z = 0.9 * k } })
}
const COATS = ['#d8573c', '#3f78b5', '#e9b63e', '#f1ede2', '#5b8f6c', '#c96f8a', '#7fb0cc', '#e88a4a', '#8a6fb0', '#2f8f8a']
export const coat = (i: number) => COATS[((i % 10) + 10) % 10]
/** Somebody dressed for a warm day in August. */
export const local = (kit: Kit, p: P, i: number, c = coat(i)) => doll(kit, p, c, { trousers: ['#3f5478', '#d9cba8', '#4a4650', '#6f7c8a'][i % 4], hair: ['#d9b05a', '#6d4630', '#3a2a22', '#a8703a', '#c9c2b4'][i % 5], ...(i % 3 === 1 ? { skirt: ['#f1ede2', '#d8573c', '#3f78b5', '#e9b63e'][i % 4] } : {}), ...(i % 7 === 2 ? { hat: '#e6d5a8' } : {}) })
export const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z)
export type { P, P2, P3 }
