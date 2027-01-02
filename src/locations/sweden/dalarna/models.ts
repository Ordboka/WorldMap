// The things of Dalarna: the horse, the old loft at Ornäs, and people in the costume of their parish.
import * as T from 'three'
import { TAU } from '@/engine/ease'
import type { Kit, Paint } from '@/engine/kit'
import { FALU, WHITE, doll } from '../shared'

const RED = '#e2521f', BLUE = '#2a5aa8', GREEN = '#3f8f4f', YELLOW = '#f2c230'
const BODY: [number, number][] = [[-0.36, 0.36], [-0.43, 0.5], [-0.42, 0.66], [-0.3, 0.74], [-0.08, 0.71], [0.08, 0.75], [0.17, 0.92], [0.27, 1.08], [0.36, 1.11], [0.46, 1.02], [0.6, 0.86], [0.61, 0.77], [0.53, 0.73], [0.42, 0.76], [0.38, 0.66], [0.41, 0.52], [0.36, 0.38], [0.1, 0.33], [-0.12, 0.33]]
/** Extruded with rounded edges, as if somebody had been at it with a knife. */
function carve(kit: Kit, p: T.Object3D, paint: Paint, outline: [number, number][], depth: number, x = 0, y = 0, z = 0, smooth = true) {
  const v = outline.map(([a, b]) => new T.Vector2(a, b)), g = new T.ExtrudeGeometry(new T.Shape(smooth ? new T.SplineCurve([...v, v[0]]).getPoints(60).slice(0, -1) : v), { depth: depth - 0.07, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.035, bevelSegments: 2 }).translate(0, 0, -(depth - 0.07) / 2)
  return kit.mesh(p, g, paint, x, y, z)
}
/** A Dala horse, 1.15 tall at size 1. Looks along +x. `bare` is fresh wood; `coat` holds the red and `flowers` the pattern, so that a show can put them on. Most are red, but not all: `paint` is the colour of the coat. */
export function dalaHorse(kit: Kit, p: T.Object3D, size = 1, { parts = false, paint = RED } = {}) {
  const g = kit.live(p); g.scale.setScalar(size)
  const make = (on: T.Object3D, paint: string, fat = 1) => {
    const o = kit.group(on, 0, 0, 0); if (fat !== 1) o.scale.set(1.005, 1.003, fat)
    carve(kit, o, paint, BODY, 0.36)
    for (const [x, lean] of [[0.29, 0.02], [-0.32, -0.03]]) for (const s of [-1, 1]) carve(kit, o, paint, [[-0.075, 0], [0.075, 0], [0.095 + lean, 0.46], [-0.095 + lean, 0.46]], 0.14, x, 0.03, s * 0.1, false)
    for (const s of [-1, 1]) { const e = kit.cone(o, paint, 0.045, 0.13, 0.32, 1.06, s * 0.07, 5); e.rotation.z = 0.15 }
  }
  const wood = parts ? kit.live(g) : g, coat = parts ? kit.live(g) : g, flowers = parts ? kit.live(g) : g
  if (parts) make(wood, '#dcb883')
  make(coat, paint, parts ? 1.04 : 1)
  const side = 0.187
  for (const s of [-1, 1]) {
    const z = s * side, petal = (x: number, y: number, a: number, long: number, c: string) => { const q = kit.ball(flowers, c, long, x + Math.cos(a) * long, y + Math.sin(a) * long, z, long * 0.36, 0.012); q.rotation.z = a }
    // The saddle.
    const saddle = kit.cut(flowers, paint === RED ? BLUE : RED, [[-0.2, 0.7], [0.1, 0.72], [0.13, 0.5], [0.04, 0.4], [-0.14, 0.4], [-0.22, 0.5]], 0.012, 0, 0, z); saddle.name = 'saddle'
    kit.cut(flowers, YELLOW, [[-0.16, 0.67], [0.07, 0.69], [0.09, 0.52], [0.02, 0.44], [-0.12, 0.44], [-0.18, 0.52]], 0.016, 0, 0, z)
    kit.cut(flowers, GREEN, [[-0.13, 0.64], [0.05, 0.66], [0.06, 0.53], [0, 0.47], [-0.1, 0.47], [-0.14, 0.54]], 0.02, 0, 0, z)
    for (let i = 0; i < 6; i++) petal(-0.04, 0.565, (i / 6) * TAU, 0.032, '#ffffff'); kit.ball(flowers, YELLOW, 0.022, -0.04, 0.565, z + s * 0.012, 0.022, 0.012)
    // The harness: over the chest, along the neck, and around the nose.
    const line = (c: string, pts: [number, number][], r = 0.013) => kit.tube(flowers, c, pts.map(([x, y]): [number, number, number] => [x, y, z]), r)
    line('#ffffff', [[0.12, 0.62], [0.25, 0.58], [0.38, 0.6]]); line(BLUE, [[0.13, 0.55], [0.25, 0.51], [0.39, 0.54]]); line('#ffffff', [[-0.22, 0.6], [-0.32, 0.56], [-0.42, 0.58]])
    line('#ffffff', [[0.16, 0.82], [0.27, 0.86], [0.38, 0.78]]); line(BLUE, [[0.43, 0.99], [0.44, 0.88], [0.42, 0.79]]); line('#ffffff', [[0.55, 0.9], [0.53, 0.82], [0.52, 0.76]])
    for (let i = 0; i < 4; i++) petal(0.2 + i * 0.035, 0.72 + i * 0.05, 2.6 - i * 0.2, 0.035, i % 2 ? YELLOW : GREEN)
    for (const [x, y, a, c] of [[-0.32, 0.66, 2.2, YELLOW], [-0.32, 0.66, 1.4, '#ffffff'], [0.26, 0.45, 0.4, YELLOW], [0.26, 0.45, 1.2, '#ffffff'], [0.26, 0.45, 2, GREEN]] as const) petal(x, y, a, 0.045, c)
    kit.ball(flowers, '#1c1b26', 0.022, 0.44, 0.95, z * 0.93, 0.022, 0.015)
  }
  for (let i = 0; i < 6; i++) { const [x, y] = [[0.1, 0.8], [0.14, 0.88], [0.18, 0.95], [0.23, 1.03], [0.29, 1.09], [0.06, 0.755]][i]; kit.ball(flowers, i % 2 ? '#ffffff' : YELLOW, 0.035, x, y, 0, 0.025, 0.12) }
  return Object.assign(g, { wood, coat, flowers })
}
/** Somebody dressed for Midsummer: a blue or black skirt with a striped apron, or yellow breeches. */
export function parish(kit: Kit, p: T.Object3D, i: number) {
  const her = i % 2 === 0, d = doll(kit, p, her ? ['#f4efe3', '#b8322c', '#f4efe3'][i % 3] : ['#26324f', '#f4efe3', '#2f5a3f'][i % 3], her ? { skirt: ['#22315e', '#23232b', '#2c4f3c'][i % 3], hair: ['#e2c069', '#8a5a34', '#d9b05a'][i % 3] } : { trousers: '#e0b84c', hair: '#8a5a34', hat: '#23232b' })
  if (her) { const a = kit.cut(d, ['#d8402f', '#e8b23a'][i % 2 ? 1 : (i / 2) % 2], [[-0.055, 0.04], [0.055, 0.04], [0.04, 0.17], [-0.04, 0.17]], 0.012, 0, 0, 0.115); a.rotation.x = -0.35; const w = kit.ring(d, '#5fa04a', 0.082, 0.02, 0, 0.5, -0.02); w.rotation.x = Math.PI / 2; for (let k = 0; k < 6; k++) kit.ball(d, ['#ffffff', '#f2c230', '#5b7fd0'][k % 3], 0.02, Math.cos(k * 1.05) * 0.085, 0.515, Math.sin(k * 1.05) * 0.085 - 0.02) }
  else kit.box(d, '#b8322c', 0.08, 0.13, 0.02, 0, 0.18, 0.085)
  return d
}
/** The loft at Ornäs: logs below, a wider floor on top with a gallery, a steep shingled roof, and the famous box at its end (+x). The front looks along +z. */
export function loft(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), W = 1.15, D = 0.58, log = '#8f3a2c', dark = '#5d2a22', tar = '#4b4340'
  kit.box(g, '#8f8a80', W * 0.98, 0.06, D * 0.92)
  for (let i = 0; i < 5; i++) { kit.box(g, i % 2 ? log : '#853428', W * 0.94, 0.072, D * 0.84, 0, 0.05 + i * 0.075, 0); kit.box(g, dark, W * 1.0, 0.05, 0.05, 0, 0.06 + i * 0.075, D * 0.36); kit.box(g, dark, W * 1.0, 0.05, 0.05, 0, 0.06 + i * 0.075, -D * 0.36) }
  kit.box(g, dark, W * 1.06, 0.05, D * 1.12, 0, 0.42, 0)
  for (let i = 0; i < 4; i++) kit.box(g, i % 2 ? log : '#853428', W, 0.075, D * 0.86, 0, 0.47 + i * 0.077, -0.02)
  // The gallery under the eaves, with its row of small arches.
  kit.box(g, log, W * 1.02, 0.12, 0.03, 0, 0.47, D * 0.54); for (let i = 0; i < 9; i++) kit.box(g, dark, 0.03, 0.2, 0.035, -W / 2 + 0.02 + i * (W - 0.04) / 8, 0.58, D * 0.54); kit.box(g, log, W * 1.02, 0.05, 0.035, 0, 0.75, D * 0.54)
  for (const x of [-0.34, 0.3]) { kit.box(g, WHITE, 0.2, 0.26, 0.03, x, 0.08, D * 0.43); kit.box(g, '#4a2a22', 0.15, 0.23, 0.045, x, 0.08, D * 0.43) }
  kit.box(g, kit.window, 0.1, 0.1, 0.03, -0.02, 0.6, D * 0.43); kit.box(g, kit.window, 0.1, 0.1, 0.03, 0.36, 0.6, D * 0.43)
  const roof = kit.cut(g, tar, [[-D * 0.72, 0], [D * 0.72, 0], [0, 0.5]], W * 1.12, 0, 0.77, 0); roof.rotation.y = Math.PI / 2; kit.box(g, '#5f554f', W * 1.14, 0.035, 0.05, 0, 1.25, 0)
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const a = Math.atan2(0.5, D * 0.72), b = kit.box(g, '#5a504b', W * 1.13, 0.012, 0.03, 0, 0.83 + i * 0.115, s * (D * 0.72 - 0.09 - i * 0.096)); b.rotation.x = s * (Math.PI / 2 - a) }
  // It hangs on the wall, over nothing.
  const box = kit.group(g, W / 2 + 0.11, 0.42, -0.05); kit.box(box, log, 0.22, 0.34, 0.26); const lid = kit.cut(box, tar, [[-0.13, 0], [0.13, 0], [-0.13, 0.1]], 0.3, 0, 0.34, 0); lid.name = 'lid'; kit.box(box, dark, 0.012, 0.06, 0.06, 0.112, 0.2, 0)
  kit.rod(box, dark, [-0.1, -0.16, -0.09], [0.08, 0, -0.09], 0.018); kit.rod(box, dark, [-0.1, -0.16, 0.09], [0.08, 0, 0.09], 0.018)
  const flap = kit.live(box, -0.07, 0.0, 0); kit.box(flap, dark, 0.15, 0.015, 0.15, 0.075, -0.015, 0)
  return Object.assign(g, { flap, hatch: [W / 2 + 0.12, 0.42, -0.05] as const, red: FALU })
}
