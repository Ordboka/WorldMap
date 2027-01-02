// The things of Värmland: geese, an owl, the house with the columns, rally cars, old cars that come apart, a raft, and birches in October.
import * as T from 'three'
import { dice } from '@/engine/ease'
import type { Kit, Paint } from '@/engine/kit'
import { WHITE } from '../shared'

/** A goose, .5 long, looks along +x. `flap(k)` beats the wings, `fold(k)` puts them away and stands it up. */
export function goose(kit: Kit, p: T.Object3D, { coat = '#8d8478', belly = '#d8d2c6', wing = '#6f675d', beak = '#e58a2e' } = {}) {
  const g = kit.live(p), neck = kit.live(g, 0.13, 0.02, 0)
  kit.ball(g, coat, 0.18, 0, 0, 0, 0.085, 0.09); kit.ball(g, belly, 0.13, -0.05, -0.028, 0, 0.065, 0.075); const tail = kit.cone(g, belly, 0.05, 0.13, -0.14, 0.01, 0, 6); tail.rotation.z = Math.PI / 2 - 0.25; tail.scale.z = 1.4
  kit.rod(neck, coat, [-0.02, 0, 0], [0.17, 0.05, 0], 0.03); kit.ball(neck, coat, 0.048, 0.2, 0.06, 0, 0.038, 0.036); const b = kit.cone(neck, beak, 0.022, 0.07, 0.235, 0.055, 0, 6); b.rotation.z = -Math.PI / 2; for (const s of [-1, 1]) kit.ball(neck, '#1d1a20', 0.009, 0.215, 0.075, s * 0.03)
  const wings = [-1, 1].map((s) => { const w = kit.live(g, 0.02, 0.045, s * 0.05), tip = kit.live(w, 0, 0, s * 0.18); kit.ball(w, coat, 0.085, 0, 0, s * 0.1, 0.016, 0.12); kit.ball(tip, wing, 0.07, -0.02, 0, s * 0.09, 0.012, 0.13); return { w, tip, s } })
  const legs = kit.live(g, -0.01, -0.06, 0); for (const s of [-1, 1]) { kit.rod(legs, beak, [0, 0, s * 0.035], [0, -0.08, s * 0.035], 0.009); kit.box(legs, beak, 0.05, 0.012, 0.035, 0.015, -0.09, s * 0.035) }
  legs.visible = false
  return Object.assign(g, {
    flap(k: number) { wings.forEach(({ w, tip, s }) => { w.rotation.set(-s * Math.sin(k) * 0.55, 0, 0); tip.rotation.x = -s * Math.sin(k - 0.9) * 0.5; w.scale.set(1, 1, 1) }) },
    fold(k: number) { legs.visible = k > 0.4; neck.rotation.z = 1.1 * k; wings.forEach(({ w, tip, s }) => { if (k > 0) { w.rotation.x = s * 1.25 * k + w.rotation.x * (1 - k); w.scale.set(1 + 0.5 * k, 1, 1 - 0.55 * k); tip.rotation.x *= 1 - k } }) },
  })
}
/** A tawny owl, .3 tall, faces +z. */
export function owl(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), coat = '#8a623c'
  kit.ball(g, coat, 0.085, 0, 0.11, 0, 0.12, 0.08); kit.ball(g, '#d9bf94', 0.06, 0, 0.1, 0.035, 0.09, 0.055); for (let i = 0; i < 5; i++) kit.ball(g, '#6b4629', 0.011, (i % 3 - 1) * 0.028, 0.06 + i * 0.022, 0.085, 0.018, 0.008)
  const head = kit.live(g, 0, 0.22, 0); kit.ball(head, coat, 0.085, 0, 0.02, 0, 0.07, 0.075)
  for (const s of [-1, 1]) { kit.ball(head, '#e2cba2', 0.042, s * 0.034, 0.02, 0.05, 0.042, 0.026); kit.ball(head, kit.lit('#ffb52e'), 0.021, s * 0.034, 0.024, 0.071, 0.021, 0.01); kit.ball(head, '#1d1a20', 0.012, s * 0.034, 0.024, 0.08, 0.012, 0.006) }
  const beak = kit.cone(head, '#e0b23a', 0.014, 0.035, 0, 0.01, 0.082, 5); beak.rotation.x = Math.PI * 0.8
  const wings = [-1, 1].map((s) => { const w = kit.live(g, s * 0.06, 0.16, 0); kit.ball(w, '#74502f', 0.13, s * 0.12, 0, 0, 0.018, 0.07); return { w, s } })
  return Object.assign(g, { head, /** `open` 1 is spread out, 0 is put away. */ wing(open: number, k = 0) { wings.forEach(({ w, s }) => { w.rotation.z = s * (-1.35 * (1 - open) + 0.7 * Math.sin(k) * open); w.scale.setScalar(0.6 + 0.4 * open) }) } })
}
/** Mårbacka: pale walls, a balcony on five pairs of columns, and a roof with a break in it. The front looks along +z; about 1.5 wide. */
export function manor(kit: Kit, p: T.Object3D) {
  const g = kit.group(p), wall = '#f1e6c4', roof = '#4d4648', W = 1.42, D = 0.56, H = 0.56
  kit.box(g, '#a9a398', W + 0.05, 0.06, D + 0.05); kit.box(g, wall, W, H, D, 0, 0.05, 0); kit.box(g, WHITE, W + 0.05, 0.035, D + 0.05, 0, H + 0.03, 0)
  const hip = (w0: number, d0: number, w1: number, d1: number, h: number, y: number) => { const m = kit.disk(g, roof, Math.SQRT1_2, 1, 0, 0, 0, Math.SQRT1_2, 4), pos = (m.geometry = m.geometry.clone()).attributes.position; for (let i = 0; i < pos.count; i++) { const up = pos.getY(i) > 0.5, x = pos.getX(i), z = pos.getZ(i), c = Math.SQRT1_2 * 0.999; const u = Math.abs(x) + Math.abs(z) < 0.01 ? [0, 0] : [Math.sign(x * c + z * c) || 1, Math.sign(z * c - x * c) || 1]; pos.setXYZ(i, (u[0] * (up ? w1 : w0)) / 2, y + (up ? h : 0), (u[1] * (up ? d1 : d0)) / 2) } m.geometry = m.geometry.toNonIndexed(); m.geometry.computeVertexNormals(); return m }
  hip(W + 0.12, D + 0.12, W - 0.16, D - 0.14, 0.16, H + 0.06); kit.box(g, WHITE, W - 0.18, 0.05, D - 0.16, 0, H + 0.21, 0); hip(W - 0.1, D - 0.08, W - 0.7, 0.04, 0.2, H + 0.255)
  for (const x of [-0.36, 0.36]) { kit.box(g, '#8f5a48', 0.1, 0.3, 0.1, x, H + 0.3, 0); kit.box(g, WHITE, 0.12, 0.025, 0.12, x, H + 0.6, 0) }
  for (const [i, x] of [-0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6].entries()) for (const [y, h] of [[0.13, 0.16], [0.37, 0.14]]) for (const s of [-1, 1]) { if (i === 3 && y < 0.2 && s > 0) continue; kit.box(g, WHITE, 0.115, h + 0.03, 0.02, x, y - 0.015, (s * D) / 2); kit.box(g, kit.window, 0.08, h, 0.03, x, y, (s * D) / 2); kit.box(g, WHITE, 0.01, h, 0.036, x, y, (s * D) / 2) }
  for (const s of [-1, 1]) for (const z of [-0.14, 0.14]) for (const y of [0.13, 0.37]) { kit.box(g, WHITE, 0.02, 0.17, 0.11, (s * W) / 2, y - 0.01, z); kit.box(g, kit.window, 0.03, 0.14, 0.075, (s * W) / 2, y, z) }
  // The balcony along the middle of the front, on its columns.
  const pz = D / 2 + 0.13; kit.box(g, '#cfc8b8', 1.02, 0.05, 0.28, 0, 0, pz); kit.box(g, WHITE, 1.02, 0.035, 0.28, 0, 0.32, pz)
  for (const x of [-0.45, -0.24, 0.24, 0.45]) for (const k of [-0.022, 0.022]) kit.disk(g, WHITE, 0.017, 0.27, x + k, 0.05, pz + 0.1, 0.014, 8)
  for (let i = 0; i < 17; i++) kit.box(g, WHITE, 0.011, 0.075, 0.011, -0.49 + i * 0.06125, 0.355, pz + 0.125); kit.box(g, WHITE, 1.02, 0.014, 0.02, 0, 0.43, pz + 0.125); for (const s of [-1, 1]) kit.box(g, WHITE, 0.02, 0.014, 0.26, s * 0.5, 0.43, pz)
  kit.box(g, WHITE, 0.19, 0.27, 0.02, 0, 0.05, D / 2); const door = kit.live(g, -0.07, 0.05, D / 2 + 0.012); kit.box(door, '#3f5f4c', 0.14, 0.24, 0.016, 0.07, 0, 0)
  for (let i = 0; i < 2; i++) kit.box(g, '#cfc8b8', 0.4, 0.05 - i * 0.022, 0.06, 0, 0, pz + 0.16 + i * 0.05)
  return Object.assign(g, { door })
}
const BIRCH = ['#f0b92e', '#e8a528', '#f3c948', '#d98f2a']
/** A birch in October. `leaves` can be changed for another season. */
export function birch(kit: Kit, p: T.Object3D, x: number, z: number, h: number, y = 0, color = BIRCH[Math.floor(dice(x, z) * 4)], leaves: T.Object3D | undefined = undefined) {
  const g = kit.group(p, x, y, z), on = leaves ?? g; g.scale.setScalar(h); kit.disk(g, '#f2efe6', 0.045, 0.62, 0, 0, 0, 0.026, 6); for (const [a, b] of [[0.14, 1], [0.3, -1], [0.42, 1]]) kit.box(g, '#4a4440', 0.05, 0.018, 0.03, b * 0.012, a, 0.022)
  if (leaves) g.add(leaves)
  kit.ball(on, color, 0.21, 0, 0.72, 0, 0.32, 0.21); kit.ball(on, color, 0.13, 0.12, 0.55, 0.05, 0.18, 0.13); kit.ball(on, color, 0.12, -0.12, 0.6, -0.04, 0.17, 0.12)
  return g
}
/** A rally car, .3 long, along +x: wide arches, lamps on the nose, a wing on the tail. */
export function rallyCar(kit: Kit, p: T.Object3D, color: string, stripe: string, no: string) {
  const g = kit.live(p), wheels = [-0.095, 0.095].flatMap((x) => [-0.066, 0.066].map((z) => { const w = kit.live(g, x, 0.034, z), d = kit.disk(w, '#1f1f26', 0.036, 0.03, 0, 0, 0, 0.036, 12); d.rotation.x = Math.PI / 2; d.position.z = -0.015; const h = kit.disk(w, '#e8e8ea', 0.018, 0.034, 0, 0, 0, 0.018, 6); h.rotation.x = Math.PI / 2; h.position.z = -0.017; return w }))
  kit.cut(g, color, [[-0.15, 0.035], [0.15, 0.035], [0.155, 0.07], [0.06, 0.095], [-0.14, 0.1], [-0.155, 0.08]], 0.14); kit.cut(g, '#20242e', [[-0.115, 0.095], [0.075, 0.09], [0.02, 0.142], [-0.09, 0.146]], 0.122); kit.cut(g, color, [[-0.09, 0.14], [0.02, 0.137], [0.012, 0.15], [-0.085, 0.153]], 0.124)
  for (const x of [-0.095, 0.095]) for (const s of [-1, 1]) kit.ball(g, color, 0.046, x, 0.052, s * 0.06, 0.034, 0.02)
  kit.box(g, stripe, 0.2, 0.022, 0.146, -0.02, 0.06, 0); kit.box(g, stripe, 0.03, 0.012, 0.15, -0.15, 0.155, 0); for (const s of [-1, 1]) { kit.box(g, stripe, 0.02, 0.06, 0.008, -0.145, 0.095, s * 0.055); const q = kit.sign(g, no, 0.045, -0.045, 0.074, s * 0.0745, { bg: '#ffffff', ink: '#17181f', font: '900 100px system-ui, sans-serif' }); q.scale.x = 0.7; if (s < 0) q.rotation.y = Math.PI }
  for (const z of [-0.045, -0.015, 0.015, 0.045]) kit.ball(g, kit.lit('#fff6cf'), 0.013, 0.15, 0.088, z)
  return Object.assign(g, { spin(k: number) { wheels.forEach((w) => (w.rotation.z = -k)) } })
}
/** A car from the fifties, .6 long, along +x, with a round back and a proud nose. Everything that can be sold comes off. */
export function oldCar(kit: Kit, p: T.Object3D, color: string, { rust = false, wheels: on = true } = {}) {
  const g = kit.live(p), shell = kit.live(g), dark = rust ? '#3a2c28' : '#3c4656', chrome = rust ? '#a08878' : '#e6e9ec'
  kit.cut(shell, color, [[-0.29, 0.07], [0.28, 0.07], [0.29, 0.13], [0.1, 0.155], [-0.2, 0.17], [-0.27, 0.13]], 0.19)
  const cab = new T.SplineCurve([[-0.24, 0.14], [-0.2, 0.22], [-0.11, 0.275], [0.0, 0.275], [0.06, 0.22], [0.1, 0.15]].map(([a, b]) => new T.Vector2(a, b))).getPoints(14).map((v): [number, number] => [v.x, v.y]); kit.cut(shell, color, cab, 0.165)
  for (const [x, w] of [[-0.12, 0.1], [0.0, 0.085]]) kit.box(shell, dark, w, 0.06, 0.172, x, 0.18, 0); const screen = kit.box(shell, dark, 0.012, 0.075, 0.13, 0.07, 0.172, 0); screen.rotation.z = 0.5
  for (const x of [-0.17, 0.17]) for (const s of [-1, 1]) kit.ball(shell, color, 0.085, x, 0.095, s * 0.085, 0.065, 0.035)
  for (const s of [-1, 1]) { kit.ball(shell, rust ? '#8d8a80' : kit.lit('#fff3c4'), 0.024, 0.278, 0.125, s * 0.07); kit.box(shell, '#c23b2a', 0.012, 0.025, 0.02, -0.285, 0.11, s * 0.075) } for (const x of [0.3, -0.3]) kit.box(shell, chrome, 0.022, 0.026, 0.2, x, 0.07, 0)
  for (let i = 0; i < 3; i++) kit.box(shell, chrome, 0.01, 0.009, 0.075, 0.29, 0.09 + i * 0.016, 0)
  const pit = kit.box(shell, '#2a2528', 0.14, 0.012, 0.13, 0.18, 0.146, 0); pit.name = 'pit'
  const hood = kit.live(g, 0.105, 0.155, 0); const lid = kit.cut(hood, color, [[0, -0.012], [0.175, -0.026], [0.15, 0.012], [0.05, 0.026], [0, 0.022]], 0.12); lid.name = 'hood'
  const wheels = [[-0.17, -1], [-0.17, 1], [0.17, 1], [0.17, -1]].map(([x, s]) => { const w = kit.live(g, x, 0.055, s * 0.09), d = kit.disk(w, '#26242b', 0.055, 0.036, 0, 0, 0, 0.055, 14); d.rotation.x = Math.PI / 2; d.position.z = -0.018; const h = kit.disk(w, chrome, 0.027, 0.042, 0, 0, 0, 0.027, 10); h.rotation.x = Math.PI / 2; h.position.z = -0.021; w.visible = on; return w })
  return Object.assign(g, { shell, hood, wheels, spin(k: number) { wheels.forEach((w) => (w.rotation.z = -k)) } })
}
/** A log along x. */
export const log = (kit: Kit, p: T.Object3D, long: number, r: number, i = 0) => { const g = kit.live(p), q = kit.disk(g, ['#b98a55', '#c89a62', '#a97c4a'][i % 3], r, long, long / 2, 0, 0, r, 9); q.rotation.z = Math.PI / 2; for (const s of [-1, 1]) { const e = kit.disk(g, '#ecd2a0', r * 0.9, 0.006, s > 0 ? long / 2 + 0.003 : -long / 2 + 0.003, 0, 0, r * 0.9, 9); e.rotation.z = Math.PI / 2 } return g }
/** A timber lorry with its load, along +x. What you meet on every road here. */
export function lorry(kit: Kit, p: T.Object3D, color: string) {
  const g = kit.live(p); kit.box(g, color, 0.1, 0.125, 0.11, 0.2, 0.03, 0); kit.box(g, '#26303c', 0.012, 0.045, 0.095, 0.25, 0.095, 0); kit.box(g, '#3c3f46', 0.44, 0.022, 0.08, -0.06, 0.035, 0)
  for (const x of [0.19, 0.03, -0.12, -0.21]) for (const s of [-1, 1]) { const w = kit.disk(g, '#22202b', 0.028, 0.022, x, 0.028, s * 0.045 - 0.011, 0.028, 10); w.rotation.x = Math.PI / 2 }
  for (const [y, n] of [[0.075, 4], [0.103, 3], [0.13, 2]]) for (let i = 0; i < n; i++) { const o = log(kit, g, 0.36, 0.0145, i); o.userData.live = false; o.position.set(-0.075, y, (i - (n - 1) / 2) * 0.029) }
  for (const x of [-0.22, 0.05]) for (const s of [-1, 1]) kit.box(g, '#3c3f46', 0.01, 0.1, 0.008, x, 0.05, s * 0.062)
  return g
}
/** A church, along x, with its tower in the west. */
export function church(kit: Kit, p: T.Object3D, x: number, z: number, y: number, { size = 1, wall = '#f5f0e2', roof = '#4d4a50', spire = 0.3 }: { size?: number; wall?: Paint; roof?: string; spire?: number } = {}) {
  const g = kit.group(p, x, y, z); g.scale.setScalar(size); kit.box(g, wall, 0.4, 0.2, 0.2, 0.08, 0, 0); const r = kit.cut(g, roof, [[-0.13, 0], [0.13, 0], [0, 0.13]], 0.44, 0.08, 0.2, 0); r.rotation.y = Math.PI / 2
  kit.box(g, wall, 0.15, 0.36, 0.15, -0.18, 0, 0); const c = kit.cone(g, roof, 0.12, spire, -0.18, 0.36, 0, 4); c.rotation.y = Math.PI / 4; kit.ball(g, '#e2b04a', 0.016, -0.18, 0.37 + spire, 0)
  for (const s of [-1, 1]) for (const u of [-0.02, 0.1, 0.22]) kit.box(g, kit.window, 0.035, 0.1, 0.012, u, 0.06, s * 0.101)
  return g
}
let veil: T.Texture | undefined
/** Mist that lies on a lake: a few soft sheets on top of each other, so that it has no edge. */
export function mist(kit: Kit, p: T.Object3D, x: number, y: number, z: number, r: number, strength = 0.5) {
  if (!veil) { const n = 64, data = new Uint8Array(n * n * 4); for (let i = 0; i < n * n; i++) { const u = (i % n) / 31.5 - 1, v = Math.floor(i / n) / 31.5 - 1, k = Math.max(0, 1 - Math.hypot(u, v)), wisp = 0.78 + 0.22 * Math.sin(u * 7 + 3 * Math.sin(v * 4)) * Math.sin(v * 6 + 1); data.set([255, 255, 255, 255 * k ** 1.3 * wisp], i * 4) } veil = new T.DataTexture(data, n, n); veil.magFilter = T.LinearFilter; veil.needsUpdate = true }
  const g = kit.live(p, x, y, z), m = new T.MeshStandardMaterial({ map: veil, color: '#fff6e8', transparent: true, opacity: strength, depthWrite: false, roughness: 1 })
  for (let i = 0; i < 4; i++) { const a = i * 2.4 + x, q = kit.mesh(g, new T.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), m, Math.cos(a) * r * 0.3 * (i ? 1 : 0), i * 0.055, Math.sin(a) * r * 0.45 * (i ? 1 : 0)); q.scale.set(r * (1.15 - i * 0.13), 1, r * (1.35 - i * 0.17)); q.castShadow = q.receiveShadow = false }
  return g
}
