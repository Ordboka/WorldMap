// The things of Skåne: farms around a square yard, white churches, pollarded willows, storks, and the big buildings of the towns.
import * as T from 'three'
import { TAU, dice } from '@/engine/ease'
import type { Kit } from '@/engine/kit'
import { home } from '../shared'

const LIME = '#f6f1e6', THATCH = '#b59d6d', TILE = '#a8553c', BEAM = '#5a4636'
/** Four long white houses around a yard, with half-timbered walls. `r` is half its width. */
export function farm(kit: Kit, p: T.Object3D, x: number, z: number, { r = 0.3, y = 0, turn = 0, i = 0 } = {}) {
  const g = kit.group(p, x, y, z), w = r * 0.44, h = r * 0.42, up = w * 0.62, a = w / 2, e = a * 1.28, low = h - (e - a) * 1.24, thick = r * 0.09; g.rotation.y = turn
  kit.box(g, '#d8c9a4', r * 1.8, 0.03, r * 1.8, 0, -0.012, 0)
  for (let k = 0; k < 4; k++) {
    const b = (k * TAU) / 4, s = kit.group(g, Math.sin(b) * (r - a), 0, Math.cos(b) * (r - a)), long = k % 2 ? (r - w) * 2 : r * 2, brick = k === 1 && i % 2; s.rotation.y = b + Math.PI / 2
    kit.cut(s, brick ? '#a9523c' : LIME, [[-a, 0], [a, 0], [a, h], [0, h + up], [-a, h]], long); kit.cut(s, (k === 2 && i % 2) || i % 3 === 2 ? TILE : THATCH, [[-e, low], [0, h + up], [e, low], [e, low + thick], [0, h + up + thick], [-e, low + thick]], long + (k % 2 ? 0 : r * 0.1))
    if (!brick) for (let n = 0; n < 7; n++) for (const q of [-1, 1]) kit.box(s, BEAM, 0.008, h * 0.94, r * 0.03, q * a, 0, ((n - 3) / 6.2) * long)
    for (let n = 0; n < 4; n++) for (const q of [-1, 1]) kit.box(s, n === 1 ? '#4f7a5a' : kit.window, 0.012, h * (n === 1 ? 0.7 : 0.36), r * 0.12, q * a, n === 1 ? 0 : h * 0.34, ((n - 1.5) / 4.13) * long)
  }
  return g
}
/** A white village church: a stout tower with stepped gables, looking along +x to the choir. */
export function church(kit: Kit, p: T.Object3D, x: number, z: number, y = 0, size = 1) {
  const g = kit.group(p, x, y, z); g.scale.setScalar(size)
  const nave = home(kit, g, 'skane', 0.12, 0, { w: 0.2, d: 0.26, h: 0.2, i: 1 }); nave.rotation.y = Math.PI / 2
  kit.box(g, LIME, 0.17, 0.42, 0.19, -0.14, 0, 0)
  for (const s of [-1, 1]) for (let k = 0; k < 4; k++) kit.box(g, LIME, 0.03, 0.045, 0.19 - k * 0.05, -0.14 + s * 0.07, 0.42 + k * 0.045, 0)
  const roof = kit.cut(g, TILE, [[-0.085, 0], [0.085, 0], [0, 0.14]], 0.12, -0.14, 0.42, 0); roof.rotation.y = Math.PI / 2
  for (const s of [-1, 1]) kit.box(g, '#3d3a40', 0.04, 0.07, 0.012, -0.14, 0.3, s * 0.093)
  return g
}
/** Cut back to the knuckles every few years, so it is all fist and hair. */
export function willow(kit: Kit, p: T.Object3D, x: number, z: number, y: number, h = 0.3) {
  const g = kit.group(p, x, y, z); g.rotation.y = dice(x, z) * TAU; g.scale.setScalar(h)
  kit.disk(g, '#6d5a48', 0.13, 0.55, 0, 0, 0, 0.1, 6); kit.ball(g, '#7a6652', 0.17, 0, 0.58, 0, 0.12)
  for (let i = 0; i < 5; i++) { const a = i * 1.257; const c = kit.cone(g, i % 2 ? '#a9c94e' : '#bcd65f', 0.11, 0.5, Math.cos(a) * 0.09, 0.58, Math.sin(a) * 0.09, 5); c.rotation.set(Math.sin(a) * 0.55, 0, -Math.cos(a) * 0.55) }
}
export function beech(kit: Kit, p: T.Object3D, x: number, z: number, y: number, h: number, i: number) {
  const g = kit.group(p, x, y, z); g.scale.setScalar(h)
  kit.disk(g, '#8d8f8a', 0.05, 0.4, 0, 0, 0, 0.04, 5); kit.ball(g, ['#8cc63f', '#7ab83a', '#9ed04c'][i % 3], 0.33, 0, 0.62, 0, 0.3); kit.ball(g, ['#9ed04c', '#8cc63f'][i % 2], 0.2, 0.17, 0.78, 0.06, 0.18)
}
export function blossom(kit: Kit, p: T.Object3D, x: number, z: number, y: number, h = 0.3) {
  const g = kit.group(p, x, y, z); g.scale.setScalar(h); kit.disk(g, '#6b5140', 0.05, 0.35, 0, 0, 0, 0.04, 5); kit.ball(g, dice(x, z) > 0.5 ? '#fdf3f3' : '#f8d9e0', 0.32, 0, 0.55, 0, 0.27)
}
/** A Dutch windmill. Turn `sails.rotation.z`. */
export function mill(kit: Kit, p: T.Object3D, x: number, z: number, y: number, h = 0.8) {
  const g = kit.group(p, x, y, z); g.scale.setScalar(h); g.rotation.y = 0.35
  kit.disk(g, LIME, 0.25, 0.2, 0, 0, 0, 0.24, 8); kit.disk(g, '#6f5a47', 0.24, 0.52, 0, 0.2, 0, 0.14, 8); kit.disk(g, '#8b7a68', 0.3, 0.025, 0, 0.21, 0, 0.3, 12); kit.ball(g, '#3f3a3c', 0.15, 0, 0.73, 0, 0.13)
  const sails = kit.live(g, 0, 0.74, 0.2)
  for (let i = 0; i < 4; i++) { const s = kit.group(sails); s.rotation.z = i * TAU / 4; kit.box(s, '#4d3f35', 0.025, 0.55, 0.02); kit.box(s, '#f1ead9', 0.1, 0.4, 0.012, 0.055, 0.13, 0) }
  return sails
}
/** A brick castle in its own moat. */
export function castle(kit: Kit, p: T.Object3D, x: number, z: number, y: number, brick = '#a5533e') {
  const g = kit.group(p, x, y, z)
  kit.box(g, kit.water('#3f7f95', '#8fc4cf'), 0.94, 0.03, 0.8, 0, -0.01, 0); kit.box(g, '#8db85a', 0.72, 0.045, 0.58, 0, -0.01, 0); kit.box(g, '#b9a98a', 0.09, 0.05, 0.2, 0, 0, 0.36)
  for (const [u, v, w, d] of [[-0.23, 0, 0.13, 0.42], [0.23, 0, 0.13, 0.42]] as const) home(kit, g, 'skane', u, v, { w, d: d / 1.5, h: 0.2, wall: brick, i: 1 })
  const back = home(kit, g, 'skane', 0, -0.17, { w: 0.13, d: 0.4 / 1.5, h: 0.24, wall: brick, i: 1 }); back.rotation.y = Math.PI / 2
  for (const [u, v] of [[-0.27, 0.22], [0.27, -0.22]]) { kit.disk(g, brick, 0.09, 0.42, u, 0.02, v, 0.09, 12); kit.cone(g, '#4d5a56', 0.115, 0.22, u, 0.44, v, 12) }
}
/** Kärnan, the brick keep above Helsingborg. */
export function karnan(kit: Kit, p: T.Object3D, x: number, z: number, y: number) {
  const g = kit.group(p, x, y, z), b = '#a4553f'; kit.disk(g, '#86b551', 0.34, 0.12, 0, -0.04, 0, 0.26, 16); kit.box(g, b, 0.24, 0.62, 0.24, 0, 0.08, 0); kit.box(g, b, 0.1, 0.78, 0.1, 0.12, 0.08, -0.1)
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { kit.box(g, b, 0.045, 0.05, 0.03, -0.1 + i * 0.066, 0.7, s * 0.105); kit.box(g, b, 0.03, 0.05, 0.045, s * 0.105, 0.7, -0.1 + i * 0.066) }
  for (const h of [0.25, 0.48]) kit.box(g, kit.window, 0.05, 0.08, 0.01, 0, h, 0.121)
}
/** A stork, .5 tall, that looks along +x. `neck` bends back when it clatters, `fly(t)` flaps. */
export function stork(kit: Kit, p: T.Object3D, size = 1) {
  const g = kit.live(p); g.scale.setScalar(size); const red = '#e0482c', white = '#fbfbf8', black = '#23232b'
  const legs = kit.live(g, 0, 0.27, 0); for (const s of [-1, 1]) { kit.rod(legs, red, [0, 0, s * 0.03], [0, -0.27, s * 0.03], 0.01); kit.box(legs, red, 0.05, 0.01, 0.02, 0.015, -0.27, s * 0.03) }
  kit.ball(g, white, 0.14, 0, 0.31, 0, 0.075, 0.075).rotation.z = 0.2; const tail = kit.ball(g, black, 0.08, -0.13, 0.28, 0, 0.03, 0.05); tail.rotation.z = 0.25
  const neck = kit.live(g, 0.1, 0.35, 0); kit.tube(neck, white, [[0, 0, 0], [0.045, 0.06, 0], [0.03, 0.14, 0], [0.055, 0.19, 0]], 0.022); kit.ball(neck, white, 0.04, 0.06, 0.2, 0, 0.034, 0.034); for (const s of [-1, 1]) kit.ball(neck, black, 0.009, 0.075, 0.208, s * 0.03)
  const bill = [0.2, -0.2].map((k) => { const b = kit.live(neck, 0.09, 0.2, 0), c = kit.cone(b, red, 0.012, 0.16, 0, k * 0.03, 0, 6); c.rotation.z = -Math.PI / 2; return b })
  const wings = [-1, 1].map((s) => { const w = kit.live(g, 0, 0.34, s * 0.045); kit.ball(w, white, 0.095, 0.01, 0, s * 0.13, 0.014, 0.15); kit.ball(w, black, 0.085, -0.03, -0.004, s * 0.27, 0.012, 0.14); return w })
  const pose = { /** Wings folded at 0, spread at 1. */ spread(k: number, flap = 0) { wings.forEach((w, i) => { const s = i ? 1 : -1; w.scale.set(1, 1, 0.3 + 0.7 * k); w.rotation.set(s * ((1 - k) * 1.25) - s * k * 0.5 * Math.sin(flap), (1 - k) * s * 0.35, 0) }); legs.rotation.z = -1.45 * k; neck.rotation.z = -0.95 * k }, /** Head back, bill going like castanets. */ clatter(k: number, t: number) { neck.rotation.z = 1.5 * k; bill.forEach((b, i) => { b.rotation.z = (i ? -1 : 1) * 0.14 * k * Math.abs(Math.sin(t * 34)) }) } }
  pose.spread(0); return Object.assign(g, pose)
}
/** A nest: years of sticks. */
export function nest(kit: Kit, p: T.Object3D, x: number, y: number, z: number, r = 0.2) {
  const g = kit.group(p, x, y, z); kit.disk(g, '#6f5a44', r * 0.75, 0.08, 0, 0, 0, r, 12); kit.disk(g, '#a08a62', r * 0.8, 0.01, 0, 0.08, 0, r * 0.8, 12)
  for (let i = 0; i < 26; i++) { const a = i * 2.4, b = a + 1.2 + dice(i, 2), h = 0.02 + 0.08 * dice(i, 3); kit.rod(g, ['#8a7355', '#5f4d3b', '#9c8767'][i % 3], [Math.cos(a) * r * 0.95, h, Math.sin(a) * r * 0.95], [Math.cos(b) * r * 1.05, h + 0.03, Math.sin(b) * r * 1.05], 0.009) }
  return g
}
