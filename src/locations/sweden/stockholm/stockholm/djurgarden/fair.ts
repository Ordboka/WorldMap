// Gröna Lund: a small park by the water where everything has to go up, round or through something else.
import type * as T from 'three'
import { CatmullRomCurve3, TubeGeometry, Vector3 } from 'three'
import { TAU } from '@/engine/ease'
import type { Kit, P3 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { doll } from '../../../shared'
import { GOLD, WHITE } from '../models'
import { ground } from './ground'

const BULBS = ['#ffd24a', '#ff6a50', '#7ad0ff', '#9be07a']
/** A roller coaster along closed points: two rails, ties, legs down to `floor`, and a train. */
function coaster(kit: Kit, root: T.Object3D, pts: P3[], colour: string, leg: string, floor: (x: number, z: number) => number, cars: number, car: string) {
  const c = new CatmullRomCurve3(pts.map((p) => new Vector3(...p)), true, 'centripetal'), n = Math.round(c.getLength() / 0.13), up = new Vector3(0, 1, 0), o = kit.group(root); c.arcLengthDivisions = 300
  const side = (u: number, s: number): P3 => { const p = c.getPointAt(u), t = c.getTangentAt(u), q = new Vector3().crossVectors(t, up).normalize(); return [p.x + q.x * s, p.y, p.z + q.z * s] }
  for (const s of [-1, 1]) kit.mesh(o, tube(Array.from({ length: n }, (_, i) => side(i / n, s * 0.035))), colour)
  for (let i = 0; i < n; i++) { const a = side(i / n, 0.045), b = side(i / n, -0.045), p = c.getPointAt(i / n); kit.rod(o, leg, a, b, 0.006); if (i % 3 === 0) { const y = floor(p.x, p.z); if (p.y > y + 0.08) { kit.rod(o, leg, [a[0], y, a[2]], a, 0.008); kit.rod(o, leg, [b[0], y, b[2]], b, 0.008) } } }
  const set = Array.from({ length: cars }, (_, i) => { const g = kit.live(root); kit.box(g, i ? car : '#f2c23a', 0.1, 0.045, 0.075, 0, 0.012, 0); kit.ball(g, ['#8a5a3a', '#e2c07a'][i % 2], 0.02, 0, 0.085, 0); kit.ball(g, '#f0c09a', 0.018, 0.006, 0.075, 0); return g })
  return (t: number) => set.forEach((g, i) => { const u = (((t * 0.055 + 0.03 * Math.sin(t * 0.35)) - i * (0.11 / c.getLength())) % 1 + 1) % 1, p = c.getPointAt(u), d = c.getTangentAt(u); g.position.copy(p); g.rotation.set(0, Math.atan2(-d.z, d.x), Math.asin(d.y), 'YXZ') })
}
const tube = (pts: P3[]) => new TubeGeometry(new CatmullRomCurve3(pts.map((p) => new Vector3(...p)), true), pts.length * 2, 0.011, 5, true)

export function fair({ kit, root, every }: World3D) {
  const at = (x: number, z: number, turn = 0) => { const g = kit.group(root, x, ground(x, z), z); g.rotation.y = turn; return g }
  // The tower for free fall: up slowly, and then not slowly.
  const tower = at(-11.25, 5.45); kit.box(tower, '#8f9aa6', 0.3, 0.06, 0.3); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) kit.rod(tower, '#e9edf0', [a * 0.075, 0.05, b * 0.075], [a * 0.05, 2.5, b * 0.05], 0.014); for (let i = 0; i < 12; i++) kit.box(tower, i % 2 ? '#d94a3c' : '#e9edf0', 0.14, 0.02, 0.14, 0, 0.18 + i * 0.2, 0); kit.ball(tower, kit.glow('#ff6a50', '#d94a3c'), 0.05, 0, 2.56, 0)
  const seat = kit.live(root, -11.25, 0.4, 5.45); kit.disk(seat, '#3f5fa8', 0.17, 0.07, 0, 0, 0, 0.17, 12); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; kit.ball(seat, ['#e0503c', '#f2c23a', '#5a9a6c'][i % 3], 0.026, Math.cos(a) * 0.17, 0.07, Math.sin(a) * 0.17, 0.04) }
  // Swings on chains.
  const mast = at(-9.55, 5.3); kit.disk(mast, '#c8402f', 0.14, 0.1); kit.disk(mast, '#f4e6c0', 0.05, 0.75, 0, 0.1, 0, 0.045, 10); const wheel = kit.live(root, -9.55, ground(-9.55, 5.3) + 0.8, 5.3); kit.cone(wheel, '#c8402f', 0.36, 0.16, 0, 0.03, 0, 14); kit.disk(wheel, GOLD, 0.37, 0.05, 0, -0.01, 0, 0.37, 14); kit.ball(wheel, GOLD, 0.03, 0, 0.2, 0); for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU, c = Math.cos(a), s = Math.sin(a); kit.rod(wheel, '#b9bec6', [c * 0.33, 0, s * 0.33], [c * 0.5, -0.34, s * 0.5], 0.004); kit.ball(wheel, BULBS[i % 4], 0.03, c * 0.5, -0.33, s * 0.5, 0.045); kit.ball(wheel, kit.glow(BULBS[i % 4], BULBS[i % 4]), 0.014, c * 0.375, 0.015, s * 0.375) }
  // The old carousel with a roof like a tent.
  const drum = at(-9.75, 4.55); kit.disk(drum, '#b9473a', 0.3, 0.05); const merry = kit.live(root, -9.75, ground(-9.75, 4.55) + 0.05, 4.55); kit.disk(merry, '#f4e6c0', 0.05, 0.3); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; const w = kit.cut(merry, i % 2 ? '#3f7fc0' : WHITE, [[-0.085, 0], [0.085, 0], [0, 0.34]], 0.005, Math.cos(a) * 0.17, 0.29, Math.sin(a) * 0.17); w.rotation.set(-1.15, Math.PI / 2 - a, 0, 'YXZ') } kit.ball(merry, GOLD, 0.025, 0, 0.47, 0); for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU, h = kit.group(merry, Math.cos(a) * 0.22, 0.1, Math.sin(a) * 0.22); h.rotation.y = -a - Math.PI / 2; kit.ball(h, [WHITE, '#8a5a3a', '#d9a85a'][i % 3], 0.05, 0, 0, 0, 0.032, 0.022); kit.ball(h, [WHITE, '#8a5a3a', '#d9a85a'][i % 3], 0.022, 0.05, 0.045, 0, 0.032, 0.014); kit.rod(h, GOLD, [0, -0.1, 0], [0, 0.2, 0], 0.005) }
  // The funhouse, Tyrol and a few stalls.
  { const g = at(-11.6, 4.35, 0.5); kit.box(g, '#f2c23a', 0.5, 0.34, 0.36); kit.box(g, '#d94a3c', 0.54, 0.05, 0.4, 0, 0.34, 0); const w = kit.ball(g, '#f6d7b8', 0.17, 0, 0.42, 0.13); w.scale.z = 0.08; for (const s of [-1, 1]) { kit.ball(g, WHITE, 0.04, s * 0.06, 0.47, 0.24); kit.ball(g, '#26262e', 0.018, s * 0.06, 0.465, 0.275) } kit.ball(g, '#d94a3c', 0.035, 0, 0.41, 0.28); kit.cut(g, '#5a2f2a', [[-0.1, 0.1], [0.1, 0.1], [0.07, 0], [-0.07, 0]], 0.37, 0, 0, 0) }
  { const g = at(-9.1, 5.65, -0.15); kit.box(g, '#f4ead2', 0.5, 0.2, 0.3); kit.box(g, '#8a5a34', 0.52, 0.12, 0.32, 0, 0.2, 0); kit.cut(g, '#7a4a3a', [[-0.32, 0], [0.32, 0], [0, 0.2]], 0.4, 0, 0.32, 0); for (const x of [-0.15, 0, 0.15]) kit.box(g, kit.window, 0.07, 0.08, 0.31, x, 0.06, 0); kit.box(g, '#d94a3c', 0.5, 0.025, 0.03, 0, 0.2, 0.17) }
  for (const [x, z, t, c] of [[-10.35, 5.0, 0.3, '#3f9a6c'], [-10.6, 5.55, 0.1, '#e0503c'], [-12.0, 3.75, 1.2, '#3f7fc0'], [-9.2, 4.2, -0.5, '#c97aa0']] as const) { const g = at(x, z, t); kit.box(g, WHITE, 0.22, 0.1, 0.14); for (let i = 0; i < 4; i++) kit.box(g, i % 2 ? WHITE : c, 0.065, 0.015, 0.2, -0.0975 + i * 0.065, 0.21, 0).rotation.x = 0.25; for (const s of [-1, 1]) kit.rod(g, WHITE, [s * 0.1, 0, 0.09], [s * 0.1, 0.2, 0.09], 0.007) }
  // Twister and its neighbour share the corner by the sea; the tracks go over and under each other.
  const floor = (x: number, z: number) => ground(x, z), wood = coaster(kit, root, [[-12.0, 0.42, 5.85], [-11.4, 0.5, 5.9], [-10.7, 1.0, 5.85], [-10.2, 1.25, 5.8], [-9.9, 0.85, 5.55], [-10.15, 0.45, 5.3], [-10.9, 0.62, 5.2], [-11.55, 1.05, 5.05], [-11.95, 0.8, 4.85], [-12.05, 0.55, 5.3]], '#c98a4a', '#e2c79a', floor, 4, '#c8402f')
  // Strings of bulbs.
  for (const [a, b] of [[[-12.0, 0.75, 3.55], [-11.6, 0.8, 4.35]], [[-10.35, 0.62, 5.0], [-9.55, 0.8, 5.3]]] as [P3, P3][]) for (let i = 0; i <= 8; i++) { const k = i / 8; kit.ball(root, kit.glow(BULBS[i % 4], BULBS[i % 4]), 0.018, a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k - 0.12 * Math.sin(k * Math.PI), a[2] + (b[2] - a[2]) * k) }
  kit.halo(root, '#ffb85c', 4.5, -10.7, 0.9, 4.7, { strength: 0.35 })
  for (let i = 0; i < 9; i++) { const x = -11.9 + i * 0.31, z = 3.12 + 0.1 * (i % 3) + i * -0.09; if (z >= 3) continue; const d = doll(kit, root, ['#e0503c', '#f2c23a', '#3f7fc0', '#ffffff'][i % 4], { hair: ['#e2c07a', '#8a5a3a'][i % 2] }); d.position.set(x, ground(x, z), z); d.rotation.y = i * 2; d.scale.setScalar(0.34); d.userData.live = false }
  every((t) => { const k = (t % 9) / 9, h = k < 0.55 ? k / 0.55 : k < 0.68 ? 1 : k < 0.76 ? 1 - ((k - 0.68) / 0.08) ** 2 : 0; seat.position.y = 0.38 + 2.0 * h; wheel.rotation.y = t * 1.1; merry.rotation.y = t * 0.6; wood(t) })
}
