// The things of Abisko: the brick hotel, the gate of the King's Trail, a chairlift, people with rucksacks, and what an observer needs.
import type * as T from 'three'
import type { Kit, PersonLook } from '@/engine/kit'
import { FALU, WHITE } from '../../shared'

const BRICK = '#9a5240', ROOF = '#45474f'
/** The tourist hotel of 1952, .96 long and two floors under a steep roof. In pieces, from the bottom up, because that is how it came. The front is +z. */
export function hotel(kit: Kit, p: T.Object3D) {
  const parts: T.Group[] = [], piece = (x: number, y: number, z: number) => { const g = kit.live(p, x, y, z); parts.push(g); return g }
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) {
    const g = piece(s * 0.24, i * 0.085, 0), c = i % 2 ? BRICK : '#a2594a'; kit.box(g, c, 0.48, 0.085, 0.3)
    if (i % 2) for (let k = 0; k < 4; k++) for (const z of [-1, 1]) { const x = -0.18 + k * 0.12; kit.box(g, WHITE, 0.066, 0.07, 0.012, x, 0.002, z * 0.15); kit.box(g, kit.window, 0.05, 0.054, 0.018, x, 0.01, z * 0.15) }
    else if (!i && s < 0) { kit.box(g, WHITE, 0.1, 0.08, 0.02, 0.12, 0, 0.15); kit.box(g, '#5a3a2a', 0.075, 0.07, 0.03, 0.12, 0, 0.15) }
  }
  for (const s of [-1, 1]) { const g = piece(s * 0.24, 0.34, 0), t = kit.group(g); t.rotation.y = Math.PI / 2; kit.cut(t, BRICK, [[-0.15, 0], [0.15, 0], [0, 0.15]], 0.47); for (const z of [-1, 1]) { const r = kit.box(g, ROOF, 0.51, 0.025, 0.235, 0, 0.065, z * 0.083); r.rotation.x = z * 0.785 } for (const x of [-0.12, 0.1]) { kit.box(g, BRICK, 0.09, 0.09, 0.1, x, 0.03, 0.1); kit.box(g, kit.window, 0.055, 0.05, 0.105, x, 0.05, 0.1); kit.box(g, ROOF, 0.11, 0.015, 0.13, x, 0.12, 0.1) } }
  const stack = piece(0.12, 0.42, -0.03); kit.box(stack, '#8a4738', 0.06, 0.13, 0.06); kit.box(stack, '#3a3a40', 0.07, 0.015, 0.07, 0, 0.13, 0)
  const board = piece(-0.12, 0.1, 0.17); kit.box(board, ROOF, 0.2, 0.014, 0.07); kit.sign(board, 'ABISKO', 0.055, 0, 0.04, 0.03, { bg: '#f7f3e6', ink: '#23314a', font: '800 84px system-ui, sans-serif' })
  return parts
}
/** The gate: heavy logs, a small roof, and the name. You walk through it along z. */
export function gate(kit: Kit, p: T.Object3D) {
  const wood = '#8a6440', dark = '#5d432e'
  for (const s of [-1, 1]) { kit.disk(p, wood, 0.034, 0.56, s * 0.25, -0.06, 0, 0.028, 8); kit.rod(p, dark, [s * 0.25, 0.32, 0], [s * 0.13, 0.46, 0], 0.014); kit.ball(p, '#8d8982', 0.055, s * 0.29, 0.005, 0.05, 0.04) }
  kit.rod(p, wood, [-0.33, 0.48, 0], [0.33, 0.48, 0], 0.03); for (const s of [-1, 1]) { const r = kit.box(p, dark, 0.74, 0.016, 0.11, 0, 0.545, s * 0.042); r.rotation.x = s * 0.55 }
  for (const [z, r] of [[0.034, 0], [-0.034, Math.PI]]) { kit.box(p, '#6b4c30', 0.46, 0.095, 0.02, 0, 0.36, z * 0.6); kit.sign(p, 'KUNGSLEDEN', 0.078, 0, 0.408, z, { bg: '#6b4c30', ink: '#fff3d6', font: '800 80px Georgia, serif' }).rotation.y = r }
}
/** Somebody with a rucksack. `load` can be scaled. */
export function hiker(kit: Kit, p: T.Object3D, look: PersonLook, bag: string, big = 1) {
  const h = kit.person(p, 0, 0, 0, { size: 0.5, ...look }), load = kit.live(h.g, 0, 0.17, -0.09); load.scale.setScalar(big)
  kit.box(load, bag, 0.15, 0.21, 0.1, 0, 0, -0.05); kit.box(load, '#3a4452', 0.16, 0.05, 0.11, 0, 0.19, -0.05); const mat = kit.rod(load, '#e8c23c', [-0.1, 0.27, -0.05], [0.1, 0.27, -0.05], 0.034); void mat
  const stick = kit.live(h.armR, 0.03, -0.15, 0.02); kit.rod(stick, '#c9ccd0', [0, 0.02, 0], [0.02, -0.17, 0.07], 0.008)
  return { ...h, load }
}
/** A chair for two on the lift, hanging from y = 0. Goes along +x. */
export function chair(kit: Kit, p: T.Object3D, coats?: string[]) {
  const g = kit.live(p); g.name = 'vehicle chair'; kit.rod(g, '#5a606a', [0, 0, 0], [0, -0.17, 0], 0.007); kit.box(g, '#d8402f', 0.05, 0.012, 0.15, 0.02, -0.19, 0); kit.box(g, '#d8402f', 0.012, 0.06, 0.15, -0.01, -0.18, 0); kit.rod(g, '#5a606a', [0, -0.17, -0.07], [0, -0.17, 0.07], 0.006)
  coats?.forEach((c, i) => { const z = coats.length > 1 ? (i - 0.5) * 0.07 : 0; kit.ball(g, c, 0.028, 0.012, -0.14, z, 0.045); kit.ball(g, '#f0c09a', 0.02, 0.014, -0.085, z); kit.ball(g, i ? '#e8b63e' : '#3f6fa8', 0.021, 0.01, -0.076, z, 0.017); kit.rod(g, '#2f3646', [0.02, -0.17, z], [0.055, -0.17, z], 0.012); kit.rod(g, '#2f3646', [0.055, -0.17, z], [0.06, -0.22, z], 0.011) })
  return g
}
/** The white slatted box on legs that every weather station has. */
export function screen(kit: Kit, p: T.Object3D, x: number, y: number, z: number) {
  const g = kit.group(p, x, y, z); for (const a of [-1, 1]) for (const b of [-1, 1]) kit.rod(g, WHITE, [a * 0.045, -0.02, b * 0.045], [a * 0.035, 0.15, b * 0.035], 0.007)
  kit.box(g, WHITE, 0.11, 0.1, 0.1, 0, 0.14, 0); for (let i = 0; i < 4; i++) kit.box(g, '#cfd6da', 0.114, 0.006, 0.104, 0, 0.155 + i * 0.022, 0); const r = kit.box(g, WHITE, 0.14, 0.012, 0.13, 0, 0.245, 0); r.rotation.x = 0.12
}
/** The bluethroat, about .3 long, facing +x: grey-brown, a blue bib with a red spot, rust in the tail. */
export function bluethroat(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), brown = '#7d6a56', head = kit.live(g, 0.07, 0.13, 0)
  const body = kit.ball(g, brown, 0.1, 0, 0.07, 0, 0.066, 0.062); body.rotation.z = 0.5; kit.ball(g, '#efe6d4', 0.075, 0.012, 0.05, 0, 0.056, 0.055)
  const bib = kit.live(g, 0.06, 0.09, 0); kit.ball(bib, '#1f6fd8', 0.052, 0, 0, 0, 0.055, 0.05); kit.ball(bib, '#d9562e', 0.022, 0.036, 0.004, 0, 0.022, 0.024); kit.box(bib, '#23222a', 0.07, 0.01, 0.09, 0.006, -0.045, 0); kit.box(bib, '#d9683a', 0.066, 0.012, 0.084, 0.002, -0.058, 0)
  kit.ball(head, brown, 0.05, 0, 0.03, 0); for (const s of [-1, 1]) { kit.ball(head, '#1c1a20', 0.009, 0.034, 0.04, s * 0.033); kit.rod(head, '#f3ead6', [0.036, 0.057, s * 0.026], [-0.02, 0.062, s * 0.04], 0.006) }
  const up = kit.live(head, 0.046, 0.032, 0), low = kit.live(head, 0.046, 0.026, 0); for (const [b, y] of [[up, 0.003], [low, -0.003]] as const) kit.cone(b, '#2b2630', 0.011, 0.045, 0, y, 0, 6).rotation.z = -Math.PI / 2
  const tail = kit.live(g, -0.07, 0.04, 0); kit.box(tail, '#c4632f', 0.05, 0.012, 0.05, -0.02, 0, 0); kit.box(tail, '#4a3f38', 0.05, 0.014, 0.055, -0.065, 0, 0)
  const wings = [-1, 1].map((s) => { const w = kit.live(g, 0, 0.09, s * 0.045); const m = kit.ball(w, '#6b5a49', 0.075, -0.025, -0.015, s * 0.012, 0.035, 0.015); m.rotation.z = 0.45; return w })
  for (const s of [-1, 1]) kit.rod(g, '#3a3036', [0.01, 0.03, s * 0.02], [0.015, -0.035, s * 0.02], 0.006)
  return { g, head, bib, up, low, tail, wings }
}
/** The research station: long low houses, red-brown wood. */
export function lab(kit: Kit, p: T.Object3D) {
  for (const [x, z, w, d, c, t] of [[0, 0, 0.62, 0.2, '#7f3f30', 0], [-0.2, -0.26, 0.24, 0.2, FALU, 0], [0.24, -0.25, 0.22, 0.2, '#7f3f30', 0]] as const) {
    const g = kit.group(p, x, 0, z), roof = kit.group(g, 0, 0.13, 0); g.rotation.y = t; kit.box(g, '#8f8b83', w + 0.01, 0.1, d + 0.01, 0, -0.09, 0); kit.box(g, c, w, 0.14, d); roof.rotation.y = Math.PI / 2; kit.cut(roof, c, [[-d / 2, 0], [d / 2, 0], [0, 0.065]], w); for (const s of [-1, 1]) { const r = kit.box(roof, '#3f424a', d * 0.64, 0.016, w + 0.05, s * d * 0.26, 0.024, 0); r.rotation.z = -s * 0.58 }
    const n = Math.round(w / 0.12); for (let i = 0; i < n; i++) for (const s of [-1, 1]) if (!(i === 1 && s > 0)) { const u = -w / 2 + (w * (i + 0.5)) / n; kit.box(g, WHITE, 0.062, 0.06, 0.012, u, 0.045, s * d * 0.5); kit.box(g, kit.window, 0.046, 0.044, 0.018, u, 0.053, s * d * 0.5) } else kit.box(g, '#e9e2d2', 0.05, 0.1, 0.014, -w / 2 + (w * 1.5) / n, 0, d / 2)
  }
}
