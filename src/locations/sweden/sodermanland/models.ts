// The things of Södermanland: manors with two wings, round brick towers, a castle with a turret for every month, old oaks, and a lion.
import * as T from 'three'
import { TAU, dice } from '@/engine/ease'
import type { Kit, P3, Paint } from '@/engine/kit'
import { home } from '../shared'

const BRICK = '#c07a5c', RED = '#a8483f', LIME = '#efe6d3', COPPER = '#56716a', SLATE = '#3d3f46', SAND = '#d8bd94', VERDE = '#6f9a88'
/** A roof with four sides, and a second smaller one on top of a band of windows, as the nobility liked it around 1700. */
function hipped(kit: Kit, p: T.Object3D, c: Paint, w: number, d: number, h: number, y: number) {
  const a = w / 2, b = d / 2, r = Math.max(0.01, a - b), v: P3[] = [[-a, 0, b], [a, 0, b], [a, 0, -b], [-a, 0, -b], [-r, h, 0], [r, h, 0]], g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute([0, 1, 5, 0, 5, 4, 1, 2, 5, 2, 3, 4, 2, 4, 5, 3, 0, 4].flatMap((i) => v[i]), 3))
  g.computeVertexNormals(); return kit.mesh(p, g, c, 0, y, 0)
}
/** A manor: the big house at the back, a wing on each side, gravel in between. It looks along +z and is about .95 wide. */
export function manor(kit: Kit, p: T.Object3D, x: number, z: number, y: number, { wall = '#e9c877', roof = SLATE, turn = 0, size = 1, wings = true } = {}) {
  const g = kit.group(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(size)
  kit.disk(g, '#e2d5b4', 0.25, 0.012, 0, 0, 0.16, 0.25, 20); kit.disk(g, '#83b856', 0.13, 0.014, 0, 0.002, 0.16, 0.13, 16); kit.ball(g, '#fff', 0.022, 0, 0.03, 0.16)
  kit.box(g, wall, 0.5, 0.21, 0.22, 0, 0, -0.16); kit.box(g, '#fbf6e8', 0.52, 0.014, 0.24, 0, 0.205, -0.16)
  for (const s of [-1, 1]) kit.box(g, '#fbf6e8', 0.022, 0.21, 0.224, s * 0.242, 0, -0.16)
  hipped(kit, g, roof, 0.56, 0.28, 0.075, 0.218).position.z = -0.16; kit.box(g, '#fbf6e8', 0.34, 0.045, 0.085, 0, 0.268, -0.16); hipped(kit, g, roof, 0.4, 0.145, 0.06, 0.312).position.z = -0.16
  for (const s of [-1, 1]) kit.box(g, '#b06a52', 0.03, 0.08, 0.03, s * 0.12, 0.33, -0.16)
  for (let i = 0; i < 7; i++) for (const f of [0.04, 0.13]) if (i !== 3 || f > 0.1) for (const s of [-1, 1]) kit.box(g, kit.window, 0.026, 0.046, 0.006, -0.195 + i * 0.065, f, -0.16 + s * 0.112)
  kit.box(g, '#5a4636', 0.036, 0.08, 0.008, 0, 0, -0.047)
  if (wings) for (const s of [-1, 1]) { const w = home(kit, g, 'ochre', s * 0.39, 0.13, { w: 0.14, d: 0.24, h: 0.1, wall }); w.name = 'wing' }
  return g
}
/** An oak that has stood alone for four hundred years: thick, low and wide. */
export function oak(kit: Kit, p: T.Object3D, x: number, z: number, y: number, h: number, i: number) {
  const g = kit.group(p, x, y, z), c = ['#8fb84a', '#9cc456', '#83ad48'][i % 3]; g.scale.setScalar(h); g.rotation.y = i
  kit.disk(g, '#6f5c4a', 0.085, 0.38, 0, 0, 0, 0.055, 6); kit.ball(g, c, 0.36, 0, 0.62, 0, 0.25); kit.ball(g, c, 0.24, 0.27, 0.5, 0.06, 0.17); kit.ball(g, c, 0.22, -0.25, 0.53, -0.09, 0.17)
}
/** Bird cherry and apple in flower. For two weeks a year the whole county looks like a wedding. */
export function blossom(kit: Kit, p: T.Object3D, x: number, z: number, y: number, h: number, i: number) {
  const g = kit.group(p, x, y, z); g.scale.setScalar(h); g.rotation.y = i; kit.disk(g, '#5f4a3c', 0.045, 0.35, 0, 0, 0, 0.035, 5)
  kit.ball(g, i % 4 === 1 ? '#f8dfe6' : '#fdfbf4', 0.28, 0, 0.58, 0, 0.28); kit.ball(g, '#eef3dc', 0.17, 0.16, 0.46, 0.05, 0.15)
}
export function birch(kit: Kit, p: T.Object3D, x: number, z: number, y: number, h: number) { const g = kit.group(p, x, y, z); g.scale.setScalar(h); kit.disk(g, '#f2efe6', 0.04, 0.5, 0, 0, 0, 0.03, 5); kit.ball(g, '#b4d568', 0.22, 0, 0.7, 0, 0.34) }
export function lilac(kit: Kit, p: T.Object3D, x: number, z: number, y: number, h = 0.16) { const g = kit.group(p, x, y, z); g.scale.setScalar(h); kit.ball(g, '#6f9f52', 0.42, 0, 0.3, 0, 0.34); for (let i = 0; i < 6; i++) kit.ball(g, i % 2 ? '#a98ad6' : '#c4a8e6', 0.17, Math.cos(i * 1.05) * 0.3, 0.42 + 0.14 * (i % 2), Math.sin(i * 1.05) * 0.3, 0.2) }
/** A grey stone church with a thin spire. */
export function church(kit: Kit, p: T.Object3D, x: number, z: number, y: number, size = 1) {
  const g = kit.group(p, x, y, z); g.scale.setScalar(size); g.rotation.y = 0.25
  const nave = kit.group(g, 0.1, 0, 0); nave.rotation.y = Math.PI / 2; kit.cut(nave, LIME, [[-0.1, 0], [0.1, 0], [0.1, 0.16], [0, 0.3], [-0.1, 0.16]], 0.38); for (const s of [-1, 1]) { const r = kit.box(nave, '#4a4348', 0.19, 0.016, 0.4, s * 0.056, 0.225, 0); r.rotation.z = -s * 0.95 }
  for (let i = 0; i < 3; i++) for (const s of [-1, 1]) kit.box(g, kit.window, 0.03, 0.075, 0.006, i * 0.1, 0.055, s * 0.102)
  kit.box(g, LIME, 0.14, 0.32, 0.14, -0.13, 0, 0); kit.cone(g, '#4a4348', 0.11, 0.1, -0.13, 0.32, 0, 4).rotation.y = Math.PI / 4; kit.cone(g, '#4a4348', 0.045, 0.27, -0.13, 0.37, 0, 6)
}
/** Strängnäs: a long brick cathedral on its hill, with a white tower under a black hood. */
export function cathedral(kit: Kit, p: T.Object3D, x: number, z: number, y: number) {
  const g = kit.group(p, x, y, z); kit.disk(g, '#86b558', 0.42, 0.09, 0, -0.03, 0, 0.36, 20); const o = kit.group(g, 0, 0.06, 0), nave = kit.group(o, 0.1, 0, 0); nave.rotation.y = Math.PI / 2
  kit.cut(nave, '#b3694f', [[-0.13, 0], [0.13, 0], [0.13, 0.2], [0, 0.37], [-0.13, 0.2]], 0.46); for (const s of [-1, 1]) { const r = kit.box(nave, SLATE, 0.23, 0.016, 0.48, s * 0.073, 0.28, 0); r.rotation.z = -s * 0.918 }
  for (let i = 0; i < 4; i++) kit.box(o, kit.window, 0.035, 0.11, 0.006, -0.04 + i * 0.09, 0.05, 0.132)
  kit.box(o, '#b3694f', 0.19, 0.22, 0.19, -0.2, 0, 0); kit.box(o, LIME, 0.185, 0.26, 0.185, -0.2, 0.22, 0); kit.lathe(o, SLATE, [[0.13, 0], [0.12, 0.06], [0.06, 0.12], [0.055, 0.14]], -0.2, 0.48, 0, 8); kit.disk(o, LIME, 0.045, 0.07, -0.2, 0.61, 0, 0.045, 8); kit.lathe(o, SLATE, [[0.06, 0], [0.055, 0.04], [0.012, 0.09], [0, 0.17]], -0.2, 0.68, 0, 8)
}
/** Nyköpingshus: what is left of the castle by the river. */
export function keep(kit: Kit, p: T.Object3D, x: number, z: number, y: number) {
  const g = kit.group(p, x, y, z); kit.disk(g, '#86b558', 0.4, 0.05, 0, -0.03, 0, 0.38, 20); kit.disk(g, LIME, 0.15, 0.27, -0.16, 0.01, 0, 0.145, 16); kit.cone(g, '#8f4f3c', 0.175, 0.13, -0.16, 0.28, 0, 16); const w = home(kit, g, 'town', 0.12, -0.05, { w: 0.18, d: 0.32, h: 0.15, wall: LIME }); w.rotation.y = Math.PI / 2; for (const [u, v] of [[0.3, 0.16], [0.18, 0.24], [0.02, 0.27]]) kit.box(g, '#a9a49a', 0.12, 0.07, 0.05, u, 0, v).rotation.y = u * 3
}

// ---------- Gripsholm ----------
/** The onion on a tower. `lantern` puts a small room with pillars on top. */
function dome(kit: Kit, p: T.Object3D, r: number, y: number, lantern: boolean) {
  kit.disk(p, LIME, r * 1.07, 0.035, 0, y, 0, r * 1.07, 22); kit.lathe(p, COPPER, [[r * 1.04, 0], [r * 1.02, r * 0.35], [r * 0.8, r * 0.8], [r * 0.42, r * 1.02], [r * 0.24, r * 1.1]], 0, y + 0.035, 0, 22); let t = y + 0.035 + r * 1.08
  if (lantern) { for (let i = 0; i < 6; i++) kit.rod(p, COPPER, [Math.cos(i * 1.047) * r * 0.24, t, Math.sin(i * 1.047) * r * 0.24], [Math.cos(i * 1.047) * r * 0.24, t + 0.09, Math.sin(i * 1.047) * r * 0.24], 0.01); t += 0.09 }
  kit.lathe(p, COPPER, [[r * 0.32, 0], [r * 0.3, 0.02], [r * 0.12, 0.07], [r * 0.16, 0.1], [0, 0.2]], 0, t, 0, 12); kit.rod(p, '#e2b04a', [0, t + 0.16, 0], [0, t + 0.29, 0], 0.007); kit.box(p, '#e2b04a', 0.05, 0.026, 0.006, 0.026, t + 0.25, 0)
}
const slits = (kit: Kit, p: T.Object3D, r: number, y: number, n: number, from = 0) => { for (let i = 0; i < n; i++) { const a = from + (i / n) * TAU, w = kit.group(p, Math.sin(a) * r, y, Math.cos(a) * r); w.rotation.y = a; kit.box(w, LIME, 0.055, 0.082, 0.014, 0, -0.011, 0); kit.box(w, kit.window, 0.037, 0.062, 0.022) } }
/** A row of small stepped gables on a wing, facing +z. */
const steps = (kit: Kit, p: T.Object3D, x: number, y: number, z: number, c: string) => { kit.cut(p, c, [[-0.06, 0], [0.06, 0], [0.06, 0.05], [0.036, 0.06], [0.036, 0.1], [0.015, 0.11], [0, 0.16], [-0.015, 0.11], [-0.036, 0.1], [-0.036, 0.06], [-0.06, 0.05]], 0.03, x, y, z); kit.box(p, kit.window, 0.03, 0.045, 0.01, x, y + 0.02, z + 0.014) }
/** Where the cell is, and how big. */
export const CELL = { x: 0.12, z: 0.3, r: 0.28, w: 0.95, h: 0.36 }
/** Brick, black roofs and four round towers. The one in front has a room at the bottom that can be opened: `panel` sinks into the ground, `gate` turns. */
export function gripsholm(kit: Kit, p: T.Object3D) {
  const g = kit.group(p), wing = (x: number, z: number, long: number, turn: number, h: number, wall: string, roof: string = SLATE, rows = 3) => {
    const o = kit.group(g, x, 0, z); o.rotation.y = turn; const a = 0.13
    kit.box(o, wall, long, h, a * 2); const r = kit.cut(o, roof, [[-a * 1.08, 0], [a * 1.08, 0], [0, 0.19]], long, 0, h, 0); r.rotation.y = Math.PI / 2
    const n = Math.floor(long / 0.115); for (let i = 0; i < n; i++) for (let f = 0; f < rows; f++) for (const s of [-1, 1]) { kit.box(o, LIME, 0.046, 0.066, 0.006, ((i + 0.5) / n - 0.5) * long, 0.06 + (f * (h - 0.04)) / rows, s * (a + 0.001)); kit.box(o, kit.window, 0.032, 0.05, 0.01, ((i + 0.5) / n - 0.5) * long, 0.068 + (f * (h - 0.04)) / rows, s * (a + 0.001)) }
    return o
  }
  const front = wing(-0.36, 0.2, 0.62, 0, 0.5, BRICK); for (const x of [-0.17, 0.02, 0.19]) steps(kit, front, x, 0.48, 0.125, BRICK)
  const back = wing(-0.02, -0.52, 1.1, 0, 0.5, BRICK); steps(kit, back, 0, 0.48, 0.125, BRICK); wing(-0.62, -0.16, 0.62, Math.PI / 2, 0.44, BRICK); wing(0.52, -0.12, 0.7, Math.PI / 2, 0.36, '#cf9a86', '#7a4a3c', 2); wing(0.6, 0.26, 0.44, 0, 0.24, '#d9ab98', '#9c5a44', 2)
  const tower = (x: number, z: number, r: number, h: number, c: string, lantern: boolean, from = 0) => { const o = kit.group(g, x, 0, z); kit.disk(o, c, r, h, 0, from, 0, r * 0.95, 22); kit.disk(o, LIME, r * 1.01, 0.016, 0, from + h * 0.62, 0, r * 1.0, 22); slits(kit, o, r * 0.965, from + h * 0.76, 8, 0.2); if (!from) slits(kit, o, r * 0.99, h * 0.36, 7, 0.35); dome(kit, o, r, from + h, lantern); return o }
  tower(-0.74, 0.18, 0.22, 0.76, RED, false); tower(0.5, -0.52, 0.23, 0.98, '#c88a66', true); tower(-0.62, -0.52, 0.17, 0.7, BRICK, false)
  const spire = kit.group(g, -0.12, 0, -0.38); kit.disk(spire, BRICK, 0.07, 0.72, 0, 0, 0, 0.07, 10); kit.cone(spire, SLATE, 0.09, 0.3, 0, 0.72, 0, 10)
  const { x, z, r, w, h } = CELL, o = tower(x, z, r, 0.86 - h, BRICK, false, h), wall = (c: string, k: number, a0: number, a: number) => { const m = kit.mesh(o, new T.CylinderGeometry(r * k, r * k, h, 26, 1, true, a0, a).translate(0, h / 2, 0), new T.MeshStandardMaterial({ color: c, roughness: 0.86, side: T.DoubleSide })); return m }
  wall(BRICK, 1, w, TAU - 2 * w); wall('#e9d9b4', 0.965, w, TAU - 2 * w); kit.disk(o, '#8a6a4c', r * 0.98, 0.02, 0, 0, 0, r * 0.98, 24); for (const s of [-1, 1]) kit.box(o, LIME, 0.03, h, 0.03, s * Math.sin(w) * r, 0, Math.cos(w) * r)
  kit.box(o, '#7a5230', 0.17, 0.05, 0.09, 0.1, 0.02, -0.16); kit.box(o, '#f4efe2', 0.05, 0.03, 0.085, 0.16, 0.07, -0.16); kit.box(o, kit.window, 0.05, 0.07, 0.01, -0.06, 0.19, -0.255)
  const gate = kit.live(o, -Math.sin(w) * r, 0, Math.cos(w) * r), span = 2 * Math.sin(w) * r; for (let i = 0; i < 7; i++) kit.rod(gate, '#2e3038', [0.02 + (i / 6) * (span - 0.04), 0.01, 0], [0.02 + (i / 6) * (span - 0.04), h - 0.02, 0], 0.0065); for (const y of [0.03, h * 0.5, h - 0.04]) kit.box(gate, '#2e3038', span - 0.03, 0.014, 0.012, span / 2, y, 0)
  const panel = kit.live(o), skin = kit.mesh(panel, new T.CylinderGeometry(r * 1.012, r * 1.012, h, 14, 1, true, -w - 0.03, 2 * w + 0.06).translate(0, h / 2, 0), BRICK); skin.name = 'panel'; for (const a of [-0.45, 0.1, 0.6]) { const q = kit.group(panel, Math.sin(a) * r * 1.01, 0.15, Math.cos(a) * r * 1.01); q.rotation.y = a; kit.box(q, LIME, 0.055, 0.082, 0.012, 0, -0.011, 0); kit.box(q, kit.window, 0.037, 0.062, 0.02) }
  return { g, gate, panel }
}
/** Leo, from the front a surprise, from the side a coat of arms. .8 long, the nose along +x. */
export function lion(kit: Kit, p: T.Object3D) {
  const g = kit.group(p), fur = '#d9b27c', mane = '#b9713a', dark = '#8f4f2a'
  kit.ball(g, fur, 0.21, -0.1, 0.36, 0, 0.105, 0.095); kit.ball(g, fur, 0.12, -0.24, 0.35, 0, 0.115, 0.095); kit.ball(g, fur, 0.13, 0.08, 0.37, 0, 0.13, 0.1)
  for (const [x, z, k] of [[0.12, 0.065, 0.07], [0.09, -0.065, -0.02], [-0.24, 0.065, 0.03], [-0.29, -0.065, -0.05]]) { kit.rod(g, fur, [x, 0.32, z], [x + k, 0.03, z], 0.034); kit.ball(g, fur, 0.052, x + k + 0.022, 0.03, z, 0.03, 0.042); for (const c of [-1, 0, 1]) kit.ball(g, '#f4efe2', 0.011, x + k + 0.068, 0.024, z + c * 0.022, 0.009) }
  kit.tube(g, fur, [[-0.33, 0.4, 0], [-0.44, 0.44, 0], [-0.47, 0.56, 0], [-0.4, 0.64, 0]], 0.018); kit.ball(g, dark, 0.05, -0.37, 0.67, 0, 0.055, 0.04)
  for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 0.085 + 0.085 * ((i % 5) / 4); kit.ball(g, i % 3 ? mane : dark, 0.06, 0.13 + 0.03 * (i % 3), 0.5 + Math.sin(a) * r * 1.15 - 0.02, Math.cos(a) * r, 0.055, 0.055) }
  // The face: far too flat, with everything in the middle of it.
  const f = kit.group(g, 0.24, 0.53, 0); kit.ball(f, '#e3c08c', 0.075, 0, 0, 0, 0.13, 0.12); kit.ball(f, '#ecd0a2', 0.06, 0.035, -0.055, 0, 0.055, 0.085)
  for (const s of [-1, 1]) { kit.ball(f, fur, 0.03, -0.03, 0.12, s * 0.1, 0.042, 0.036); kit.ball(f, '#fffdf4', 0.027, 0.062, 0.04, s * 0.031, 0.031, 0.026); kit.ball(f, '#1d1a1c', 0.0125, 0.087, 0.036, s * 0.0195, 0.0145, 0.012); kit.rod(f, dark, [0.075, 0.078, s * 0.012], [0.062, 0.086, s * 0.062], 0.007) }
  kit.box(f, '#c98f63', 0.03, 0.075, 0.026, 0.062, -0.035, 0); kit.ball(f, '#7a3b30', 0.022, 0.09, -0.037, 0, 0.016, 0.026)
  kit.box(f, '#6e2a26', 0.03, 0.036, 0.12, 0.073, -0.101, 0); for (let i = 0; i < 7; i++) for (const y of [-0.079, -0.102]) kit.box(f, '#fffbe9', 0.014, 0.015, 0.0135, 0.088, y, (i - 3) * 0.0163)
  const tongue = kit.tube(f, '#d9433f', [[0.075, -0.1, 0.012], [0.112, -0.112, 0.016], [0.122, -0.16, 0.022]], 0.017); tongue.scale.z = 1.35
  return g
}

// ---------- Stora Sundby ----------
export interface Pane { x: number; y: number; z: number }
/** The castle that is a year, looking along +z: four big towers, twelve turrets. Returns the windows of the front, from left to right. */
export function sundby(kit: Kit, p: T.Object3D) {
  const g = kit.group(p), panes: Pane[] = [], trim = '#c9a77a'
  const wall = (x: number, z: number, w: number, d: number, h: number) => { kit.box(g, SAND, w, h, d, x, 0, z); kit.box(g, trim, w + 0.02, 0.022, d + 0.02, x, h - 0.03, z) }
  const pane = (x: number, y: number, z: number, side = 0, keep = false) => { const o = kit.group(g, x, y, z); o.rotation.y = side; kit.box(o, '#b5634a', 0.062, 0.09, 0.008, 0, -0.008, 0); kit.box(o, '#fdfaf0', 0.05, 0.078, 0.012, 0, -0.004, 0); kit.box(o, kit.window, 0.038, 0.066, 0.016, 0, 0.002, 0); if (keep) panes.push({ x, y, z }) }
  wall(0, 0, 0.86, 0.62, 0.56); wall(0, 0.18, 0.56, 0.36, 0.4)
  for (const s of [-1, 1]) for (const f of [-1, 1]) {
    wall(s * 0.42, f * 0.22, 0.3, 0.32, 0.72); if (f > 0) wall(s * 0.62, 0.12, 0.17, 0.4, 0.38)
    // One of the four seasons, and three of the twelve months.
    const o = kit.group(g, s * 0.42, 0.72, f * 0.22); kit.box(o, SAND, 0.17, 0.1, 0.17); kit.box(o, trim, 0.19, 0.014, 0.19, 0, 0.09, 0); kit.box(o, kit.window, 0.05, 0.05, 0.174, 0, 0.03, 0); kit.cone(o, VERDE, 0.145, 0.07, 0, 0.1, 0, 4).rotation.y = Math.PI / 4; kit.cone(o, VERDE, 0.05, 0.13, 0, 0.14, 0, 4).rotation.y = Math.PI / 4
    for (const [u, v] of [[s, f], [-s, f], [s, -f]]) { const x = s * 0.42 + u * 0.145, z = f * 0.22 + v * 0.155; kit.disk(g, SAND, 0.034, 0.79, x, 0, z, 0.034, 8); kit.disk(g, trim, 0.042, 0.02, x, 0.77, z, 0.042, 8); kit.cone(g, VERDE, 0.045, 0.12, x, 0.79, z, 8) }
    for (const y of [0.09, 0.28, 0.5]) for (const u of [-0.062, 0.062]) pane(s * 0.42 + u, y, f * 0.385, f < 0 ? Math.PI : 0, f > 0); if (f < 0) for (const y of [0.28, 0.5]) pane(s * 0.573, y, -0.22, (s * Math.PI) / 2)
  }
  for (const s of [-1, 1]) { for (const y of [0.09, 0.25]) { pane(s * 0.64, y, 0.323, 0, true); pane(s * 0.708, y, 0.1, (s * Math.PI) / 2) } }
  for (let i = 0; i < 5; i++) for (const y of [0.1, 0.27]) if (i !== 2 || y > 0.2) pane((i - 2) * 0.095, y, 0.363, 0, true)
  kit.box(g, '#8a5a34', 0.06, 0.12, 0.012, 0, 0.02, 0.363); kit.box(g, '#cfc6b4', 0.14, 0.02, 0.09, 0, 0, 0.4)
  return panes.sort((a, b) => a.x - b.x || a.y - b.y)
}
/** Trosa's old town hall, with a clock on the roof. */
export function townHall(kit: Kit, p: T.Object3D) {
  const g = kit.group(p); kit.box(g, '#ecc877', 0.3, 0.16, 0.2); for (const x of [-0.145, 0.145]) kit.box(g, '#fdf8ea', 0.02, 0.16, 0.204, x, 0, 0); hipped(kit, g, '#a4533d', 0.35, 0.25, 0.11, 0.16); kit.box(g, '#fdf8ea', 0.09, 0.11, 0.09, 0, 0.24, 0); kit.disk(g, '#33303a', 0.03, 0.006, 0, 0.3, 0.045, 0.03, 14).rotation.x = Math.PI / 2; kit.cone(g, SLATE, 0.075, 0.1, 0, 0.35, 0, 8)
  for (const x of [-0.09, 0.09]) for (const z of [-1, 1]) kit.box(g, kit.window, 0.04, 0.06, 0.006, x, 0.06, z * 0.102); kit.box(g, '#5f7f6a', 0.045, 0.1, 0.008, 0, 0, 0.102)
  return g
}
/** The little steam train of Mariefred: a tank engine and three wooden carriages, .34 apart. */
export function steamTrain(kit: Kit, root: T.Object3D) {
  const engine = kit.live(root); engine.name = 'vehicle steam'; const green = '#2f6a48'
  kit.box(engine, '#23242a', 0.27, 0.035, 0.11, 0, 0.025, 0); const boiler = kit.disk(engine, green, 0.043, 0.16, 0.13, 0.105, 0, 0.043, 12); boiler.rotation.z = Math.PI / 2; kit.box(engine, green, 0.1, 0.12, 0.114, -0.075, 0.05, 0); kit.box(engine, kit.window, 0.05, 0.04, 0.12, -0.075, 0.115, 0); kit.box(engine, '#23242a', 0.13, 0.014, 0.125, -0.075, 0.17, 0); kit.disk(engine, '#23242a', 0.016, 0.075, 0.1, 0.14, 0, 0.024, 10); kit.ball(engine, '#e0ad3f', 0.024, 0.035, 0.15, 0); kit.box(engine, '#b8322c', 0.014, 0.03, 0.12, 0.14, 0.03, 0)
  const coaches = ['#8a3a2c', '#7a5230', '#8a3a2c'].map((c) => { const o = kit.live(root); o.name = 'vehicle coach'; kit.box(o, '#23242a', 0.29, 0.025, 0.1, 0, 0.03, 0); kit.box(o, c, 0.28, 0.095, 0.11, 0, 0.05, 0); kit.box(o, '#f1dfae', 0.24, 0.04, 0.114, 0, 0.088, 0); kit.box(o, '#d8d2c4', 0.3, 0.014, 0.125, 0, 0.145, 0); return o })
  return [engine, ...coaches]
}
export const scatter = (n: number, f: (i: number, a: number, b: number) => void, seed = 1) => { for (let i = 0; i < n; i++) f(i, dice(i, seed), dice(i, seed + 1)) }
