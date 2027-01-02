// The things of Norrbotten: Kiruna's church and what carries it, a mountain with two tops, the stone church and its cottages, and cars that hide.
import type * as T from 'three'
import { TAU, dice } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { FALU, WHITE, home } from '../shared'

const RED = '#94392c', ROOF = '#a2473a', GOLD = '#e8b63e', GREEN = '#4f8f7a'
/** Kiruna's church, .8 wide at size 1: one big red roof on another, walls that hardly show, gold men along the eaves. The door looks along +z. */
export function kirunaChurch(kit: Kit, p: T.Object3D, size = 1) {
  const g = kit.live(p); g.scale.setScalar(size)
  kit.box(g, RED, 0.72, 0.13, 0.72); kit.box(g, WHITE, 0.727, 0.035, 0.55, 0, 0.06, 0); kit.box(g, WHITE, 0.55, 0.035, 0.727, 0, 0.06, 0)
  for (const s of [-1, 1]) { kit.box(g, kit.window, 0.734, 0.026, 0.54, 0, 0.0645, 0); for (let i = 0; i < 7; i++) { kit.box(g, RED, 0.014, 0.05, 0.014, -0.27 + i * 0.09, 0.055, s * 0.364); kit.box(g, RED, 0.014, 0.05, 0.014, s * 0.364, 0.055, -0.27 + i * 0.09) } }
  const skirt = kit.disk(g, ROOF, 0.58, 0.23, 0, 0.12, 0, 0.36, 4); skirt.rotation.y = Math.PI / 4
  kit.box(g, RED, 0.52, 0.05, 0.52, 0, 0.33, 0)
  for (const a of [0, 1]) {
    const w = kit.group(g, 0, 0.37, 0); w.rotation.y = (a * Math.PI) / 2
    kit.cut(w, RED, [[-0.24, 0], [0.24, 0], [0, 0.4]], 0.56)
    for (const s of [-1, 1]) {
      const r = kit.box(w, a ? '#9c4235' : ROOF, 0.036, 0.5, 0.62, s * 0.265, -0.035, 0); r.rotation.z = s * Math.atan2(0.24, 0.4)
      // The gables are nearly all window.
      kit.cut(w, WHITE, [[-0.17, 0.03], [0.17, 0.03], [0.17, 0.06], [0, 0.33], [-0.17, 0.06]], 0.012, 0, 0, s * 0.282); kit.cut(w, kit.glow('#ffd98a', '#a9c4d6'), [[-0.155, 0.042], [0.155, 0.042], [0.155, 0.056], [0, 0.305], [-0.155, 0.056]], 0.012, 0, 0, s * 0.287)
      for (let i = -2; i <= 2; i++) kit.box(w, WHITE, 0.01, 0.27 - Math.abs(i) * 0.085, 0.01, i * 0.056, 0.035, s * 0.292); kit.box(w, WHITE, 0.23, 0.01, 0.01, 0, 0.115, s * 0.292); kit.box(w, WHITE, 0.12, 0.01, 0.01, 0, 0.19, s * 0.292)
      kit.ball(w, GOLD, 0.014, 0, 0.44, s * 0.29)
    }
  }
  kit.box(g, RED, 0.07, 0.08, 0.07, 0, 0.72, 0); kit.cone(g, GREEN, 0.055, 0.24, 0, 0.8, 0, 8); kit.ball(g, GOLD, 0.02, 0, 1.05, 0)
  // Twelve gilded figures stand on the edge of the roof, one for every state of mind.
  for (const [x, z] of [-0.2, 0, 0.2].flatMap((k): P2[] => [[k, 0.35], [k, -0.35], [0.35, k], [-0.35, k]])) if (!(x === 0 && z > 0)) { kit.disk(g, GOLD, 0.014, 0.065, x, 0.19, z, 0.01, 6); kit.ball(g, GOLD, 0.014, x, 0.265, z) }
  const porch = kit.group(g, 0, 0, 0.42); kit.cut(porch, RED, [[-0.13, 0], [0.13, 0], [0.13, 0.08], [0, 0.23], [-0.13, 0.08]], 0.2); for (const s of [-1, 1]) { const r = kit.box(porch, ROOF, 0.03, 0.235, 0.24, s * 0.148, 0.05, 0); r.rotation.z = s * Math.atan2(0.13, 0.15) }
  kit.box(porch, '#5a221c', 0.08, 0.1, 0.02, 0, 0, 0.1)
  return g
}
/** What carries it: beams on two long rows of wheels, along x. `wheels` turn. */
export function trailers(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), wheels: T.Object3D[] = []
  for (const s of [-1, 1]) {
    kit.box(g, '#d8362e', 0.9, 0.035, 0.14, 0, 0.065, s * 0.22); kit.box(g, '#c42e28', 0.13, 0.08, 0.14, -0.5, 0.06, s * 0.22)
    for (let i = 0; i < 9; i++) { const w = kit.live(g, -0.4 + i * 0.1, 0.038, s * 0.22); const d = kit.disk(w, '#23222a', 0.038, 0.16, 0, 0, -0.08, 0.038, 10); d.rotation.x = Math.PI / 2; kit.box(w, '#c9cdd0', 0.05, 0.012, 0.165, 0, -0.006, 0); wheels.push(w) }
  }
  for (const x of [-0.24, 0, 0.24]) kit.box(g, '#f0b428', 0.06, 0.045, 0.74, x, 0.1, 0)
  return Object.assign(g, { roll(d: number) { for (const w of wheels) w.rotation.z = -d / 0.038 } })
}
/** The stone church at Gammelstad with its white bell tower. Lies along x. */
export function stoneChurch(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), stone = '#b3a49a', roof = '#4e4a4c'
  const nave = kit.group(g); nave.rotation.y = Math.PI / 2; kit.cut(nave, stone, [[-0.17, 0], [0.17, 0], [0.17, 0.27], [0, 0.6], [-0.17, 0.27]], 0.86)
  for (let i = 0; i < 46; i++) { const s = i % 2 ? 1 : -1; kit.box(g, ['#c9b8a8', '#9a8d88', '#b98f7c', '#8d8587'][i % 4], 0.045, 0.026, 0.012, -0.38 + 0.76 * dice(i, 1), 0.01 + 0.22 * dice(i, 2), s * 0.17) }
  for (const s of [-1, 1]) { const r = kit.box(g, roof, 0.92, 0.41, 0.03, 0, 0.235, s * 0.2); r.rotation.x = -s * Math.atan2(0.17, 0.33); for (const x of [-0.26, 0, 0.26]) { kit.box(g, WHITE, 0.075, 0.15, 0.012, x, 0.06, s * 0.172); kit.box(g, kit.window, 0.05, 0.125, 0.02, x, 0.07, s * 0.172) } kit.cut(nave, '#a4473a', [[-0.1, 0.31], [0.1, 0.31], [0, 0.5]], 0.012, 0, 0, s * 0.432) }
  kit.box(g, '#4a3a3a', 0.02, 0.1, 0.02, 0, 0.58, 0); kit.ball(g, GOLD, 0.02, 0, 0.7, 0)
  const porch = kit.group(g, -0.12, 0, 0.23); kit.cut(porch, stone, [[-0.08, 0], [0.08, 0], [0.08, 0.13], [0, 0.26], [-0.08, 0.13]], 0.14); for (const s of [-1, 1]) { const r = kit.box(porch, roof, 0.02, 0.19, 0.17, s * 0.095, 0.1, 0.005); r.rotation.z = s * Math.atan2(0.08, 0.13) } kit.box(porch, '#6b3a2c', 0.06, 0.1, 0.02, 0, 0, 0.07)
  const tower = kit.group(g, 0.62, 0, -0.12); kit.box(tower, WHITE, 0.2, 0.5, 0.2); kit.box(tower, '#e5ae3f', 0.23, 0.03, 0.23, 0, 0.5, 0); kit.box(tower, '#e5ae3f', 0.17, 0.12, 0.17, 0, 0.53, 0); const cap = kit.cone(tower, '#4e4a4c', 0.15, 0.13, 0, 0.65, 0, 4); cap.rotation.y = Math.PI / 4; kit.ball(tower, GOLD, 0.022, 0, 0.8, 0)
  for (const z of [-0.1, 0.1]) kit.box(tower, '#3e3a40', 0.07, 0.09, 0.02, 0, 0.36, z); const bell = kit.live(tower, 0, 0.45, 0.112); kit.cone(bell, GOLD, 0.032, 0.06, 0, -0.07, 0, 8)
  return Object.assign(g, { bell })
}
/** A cottage of the church town: one door, one window, and shutters that are nearly always closed. Give the parts that change a group of their own. */
export function sleeper(kit: Kit, p: T.Object3D, shut: T.Object3D, open: T.Object3D, x: number, z: number, turn: number, i: number, size = 1) {
  const g = home(kit, p, 'falu', x, z, { w: 0.24 * size, d: 0.27 * size, h: 0.17 * size, turn, i }); kit.box(g, '#e9e2d2', 0.05 * size, 0.09 * size, 0.05 * size, 0.04 * size, 0.23 * size, -0.05 * size)
  for (const [q, on] of [[shut, false], [open, true]] as const) { const f = kit.group(q, x, 0, z); f.rotation.y = turn; f.scale.setScalar(size); kit.box(f, WHITE, 0.084, 0.084, 0.012, 0.055, 0.05, 0.142); if (on) { kit.box(f, kit.lit('#ffd98a'), 0.066, 0.066, 0.014, 0.055, 0.059, 0.144); for (const s of [-1, 1]) kit.box(f, '#3f6b57', 0.04, 0.08, 0.012, 0.055 + s * 0.064, 0.052, 0.146) } else { kit.box(f, '#3f6b57', 0.076, 0.076, 0.016, 0.055, 0.054, 0.144); kit.box(f, WHITE, 0.006, 0.076, 0.018, 0.055, 0.054, 0.144) } }
  return g
}
/** A car nobody may recognise: white with black worms all over. .42 long, along +x. */
export function secretCar(kit: Kit, p: T.Object3D, base = '#f4f5f6', worm = '#22242c') {
  const g = kit.live(p), body: [number, number][] = [[-0.21, 0.045], [0.21, 0.045], [0.215, 0.09], [0.19, 0.115], [0.09, 0.13], [0.03, 0.19], [-0.1, 0.195], [-0.17, 0.15], [-0.21, 0.135]]
  kit.cut(g, base, body, 0.19); kit.cut(g, '#2f3a4a', [[-0.145, 0.142], [0.073, 0.132], [0.024, 0.18], [-0.095, 0.184]], 0.194); kit.box(g, '#2f3a4a', 0.012, 0.05, 0.15, 0.063, 0.133, 0).rotation.z = 0.8
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const x = -0.175 + i * 0.068, y = 0.092 + 0.012 * (i % 2), w = 0.014 + 0.008 * dice(i, 3), f = i % 2 ? 1 : -1; kit.tube(g, worm, [[x - 0.03, y - w * f, s * 0.096], [x - 0.014, y + w * f, s * 0.097], [x + 0.006, y - w * f, s * 0.097], [x + 0.024, y + w * f, s * 0.096]], 0.0065) }
  for (let i = 0; i < 5; i++) { const x = i < 2 ? 0.125 + i * 0.05 : -0.085 + (i - 2) * 0.045, y = i < 2 ? 0.127 - i * 0.008 : 0.196; kit.tube(g, worm, [[x - 0.015, y, -0.075], [x + 0.016, y, -0.035], [x - 0.016, y, 0.0], [x + 0.016, y, 0.038], [x - 0.012, y, 0.075]], 0.0065) }
  for (const u of [-0.13, 0.13]) for (const v of [-0.09, 0.09]) { const w = kit.disk(g, '#22202b', 0.047, 0.03, u, 0.047, v - 0.015, 0.047, 12); w.rotation.x = Math.PI / 2; const h = kit.disk(g, '#b9bec4', 0.022, 0.034, u, 0.047, v - 0.017, 0.022, 8); h.rotation.x = Math.PI / 2 }
  for (const v of [-0.07, 0.07]) { kit.box(g, kit.glow('#fff2b8', '#fff7dd'), 0.02, 0.022, 0.035, 0.205, 0.085, v); kit.box(g, '#d8362e', 0.02, 0.022, 0.035, -0.205, 0.1, v) }
  return g
}
/** A horse of the north in front of a sleigh, both along +x. */
export function sleigh(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), h = kit.group(g, 0.34, 0, 0), coat = '#b98a55', mane = '#efe3c6'
  kit.ball(h, coat, 0.13, 0, 0.2, 0, 0.075, 0.065); kit.rod(h, coat, [0.09, 0.22, 0], [0.17, 0.32, 0], 0.036); kit.ball(h, coat, 0.055, 0.2, 0.33, 0, 0.034, 0.032); kit.rod(h, mane, [0.06, 0.27, 0], [0.15, 0.37, 0], 0.018); kit.rod(h, mane, [-0.12, 0.22, 0], [-0.17, 0.09, 0], 0.017)
  for (const x of [-0.08, 0.08]) for (const z of [-0.035, 0.035]) kit.rod(h, '#8f6a40', [x, 0, z], [x, 0.17, z], 0.016)
  for (const z of [-0.08, 0.08]) { kit.rod(g, '#6b4a35', [-0.05, 0.12, z], [0.42, 0.2, z], 0.009); kit.tube(g, '#3b2f33', [[-0.36, 0.015, z], [0.02, 0.015, z], [0.09, 0.06, z]], 0.011) }
  kit.box(g, '#2f5a86', 0.3, 0.06, 0.18, -0.17, 0.05, 0); kit.box(g, '#2f5a86', 0.03, 0.13, 0.18, -0.32, 0.05, 0); kit.box(g, '#e9e2d2', 0.24, 0.03, 0.16, -0.17, 0.1, 0)
  return g
}
/** Bare birches, as they stand in April. */
export function birch(kit: Kit, p: T.Object3D, x: number, z: number, h: number, y: number) {
  const g = kit.group(p, x, y, z); g.scale.setScalar(h); g.rotation.y = dice(x, z) * TAU; kit.disk(g, '#f4f1ea', 0.032, 0.62, 0, 0, 0, 0.018, 5)
  for (const [a, y0, l] of [[0.4, 0.26, 0.3], [2.6, 0.34, 0.3], [4.5, 0.42, 0.28], [1.5, 0.5, 0.26], [3.6, 0.55, 0.24], [5.6, 0.6, 0.22]]) kit.rod(g, '#8a6a68', [0, y0, 0], [Math.cos(a) * l * 0.55, y0 + l, Math.sin(a) * l * 0.55], 0.013)
  kit.rod(g, '#8a6a68', [0, 0.6, 0], [0.01, 0.92, 0], 0.012)
}
export { FALU, GOLD }
