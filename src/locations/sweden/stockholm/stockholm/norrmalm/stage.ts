// What the shows of Norrmalm share: a floor, some bronze, and a few short ways of saying things.
import * as T from 'three'
import { TAU } from '@/engine/ease'
import type { Kit, Paint } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { cue } from '../gamla-stan/cast'
import { ground } from './ground'

export type Stage = World3D
/** How big people are in the shows. */
export const SIZE = 0.5
/** A level floor: the height of its highest corner, with a wall under it down to the lowest. Returns what stands on it. */
export function pad(kit: Kit, root: T.Object3D, x: number, z: number, w: number, d: number, turn: number, top = '#d8cfbe', wall = '#a39b8c') {
  let low = 9, high = 0; const c = Math.cos(turn), s = Math.sin(turn)
  for (const u of [-0.5, -0.25, 0, 0.25, 0.5]) for (const v of [-0.5, 0, 0.5]) { const y = ground(x + u * w * c + v * d * s, z - u * w * s + v * d * c); low = Math.min(low, y); high = Math.max(high, y) }
  const o = kit.group(root, x, low, z); o.rotation.y = turn; kit.box(o, wall, w, high - low + 0.03, d, 0, -0.03, 0); kit.box(o, top, w - 0.03, 0.02, d - 0.03, 0, high - low - 0.008, 0)
  const g = kit.live(root, x, high + 0.014, z); g.rotation.y = turn; return g
}
export const spot = (g: T.Object3D, x: number, y: number, z: number) => g.localToWorld(new T.Vector3(x, y, z))
/** Anything that can be shown and hidden, at a place. */
export function prop(kit: Kit, p: T.Object3D, x: number, y: number, z: number, build: (g: T.Group) => void) { const g = kit.live(p, x, y, z); build(g); return g }
export const board = (kit: Kit, p: T.Object3D, text: string, h: number, x: number, y: number, z: number, bg = '#fbf5e4', ink = '#33251d') => prop(kit, p, x, y, z, (g) => kit.sign(g, text, h, 0, 0, 0, { bg, ink }))
export const tick = (sound: Stage['sound'], t: number, n = 60, vol = 0.1, voice: 'wood' | 'glass' | 'bell' | 'brass' | 'organ' = 'wood', dur = 0.12) => cue(t, () => sound.note(n, { voice, dur, vol }))
/** Somebody of bronze: one piece, so it only stands. `up` is for the arms, from 0 (down) to 1 (to the sky). */
export function bronze(kit: Kit, p: T.Object3D, h: number, paint: Paint = '#4f7a6a', up = 0, x = 0, y = 0, z = 0, turn = 0) {
  const g = kit.group(p, x, y, z); g.rotation.y = turn; g.scale.setScalar(h)
  for (const s of [-1, 1]) { kit.rod(g, paint, [s * 0.05, 0, 0.01 * s], [s * 0.045, 0.48, 0], 0.045); const a = -Math.PI / 2 + up * 2.7; kit.rod(g, paint, [s * 0.1, 0.78, 0], [s * (0.1 + 0.17 * Math.cos(a) + 0.05), 0.78 + 0.34 * Math.sin(a), 0.05], 0.03) }
  kit.disk(g, paint, 0.075, 0.36, 0, 0.46, 0, 0.105, 10); kit.rod(g, paint, [0, 0.8, 0], [0, 0.88, 0], 0.035); kit.ball(g, paint, 0.07, 0, 0.94, 0.005, 0.085); return g
}
/** Balls that fly up from somewhere and fall down again: water. `at` is a time of its own for each. */
export function jets(kit: Kit, p: T.Object3D, n: number, r: number, high: number, size = 0.014) {
  const o = Array.from({ length: n }, () => { const b = kit.live(p); kit.ball(b, '#dff3f8', size); return b })
  return (t: number, k = 1) => o.forEach((b, i) => { const a = (i / n) * TAU, q = (t * 0.9 + i * 0.37) % 1; b.visible = k > 0.02; b.position.set(Math.cos(a) * r * q, 0.02 + high * k * 4 * q * (1 - q), Math.sin(a) * r * q) })
}
