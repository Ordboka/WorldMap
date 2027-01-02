// What several of the shows need: arms that point, a crowd, a stall, a banner, and a place for sparks.
import * as T from 'three'
import type { Kit } from '@/engine/kit'
import { V, local, type Cast, type Cue, type Stage } from '../stage'

/** How tall people are here. */
export const SIZE = 0.3
/** Arms: straight up is PI, forward is half of that, and `wide` is out to the sides. */
export const reach = (arms: T.Object3D[], up: number, wide = 0) => arms.forEach((a, i) => a.rotation.set(-up, 0, (i ? 1 : -1) * wide))
/** One arm, the right one unless told otherwise. */
export const point = (c: Cast, up: number, wide = 0, i = 1) => c.arms[i].rotation.set(-up, 0, (i ? 1 : -1) * wide)
export const spot = (g: T.Object3D, x: number, y: number, z: number) => g.localToWorld(V(x, y, z))
/** The same small sound again and again. */
export const beat = (from: number, to: number, gap: number, run: (i: number) => void): Cue[] => Array.from({ length: Math.floor((to - from) / gap) + 1 }, (_, i): Cue => [from + i * gap, () => run(i)])
/** One small round thing that moves by itself: a coin, a crumb, a cough. */
export const bead = (kit: Kit, p: T.Object3D, c: Parameters<Kit['ball']>[1], r: number) => { const g = kit.live(p); kit.ball(g, c, r, 0, 0, 0); return g }
/** Somebody in one piece, for those who only stand and watch, or hop. Cheap, so there can be many. */
export function extra(s: Pick<Stage, 'kit'>, p: T.Object3D, i: number, x: number, z: number, turn: number, look: Parameters<typeof local>[4] = {}, coat?: string, y = 0) { const d = local(s, p, i, SIZE * (0.94 + 0.03 * (i % 4)), look, coat); d.arms.forEach((a) => (a.userData.live = false)); d.g.position.set(x, y, z); d.g.rotation.y = turn; return d }
/** A market stall that looks towards +z, .34 wide. */
export function stall(kit: Kit, p: T.Object3D, c: string, goods: string[], fruit = 0.017) {
  const g = kit.live(p); kit.box(g, '#a9845c', 0.32, 0.075, 0.13); for (const x of [-0.15, 0.15]) for (const z of [-0.08, 0.08]) kit.rod(g, '#e9e2d2', [x, 0, z], [x, z > 0 ? 0.24 : 0.27, z], 0.006)
  for (let i = 0; i < 6; i++) kit.box(g, i % 2 ? '#f3f1ea' : c, 0.06, 0.012, 0.23, -0.15 + i * 0.06, 0.25, 0).rotation.x = 0.18
  for (let i = 0; i < 18; i++) kit.ball(g, goods[Math.floor((i % 6) / 6 * goods.length)], fruit, -0.13 + (i % 6) * 0.052, 0.085 + 0.01 * (i % 2), -0.035 + Math.floor(i / 6) * 0.035)
  return g
}
/** A banner on two poles, or on one, with words that face +z and the same on the back. */
export function banner(kit: Kit, p: T.Object3D, text: string, h: number, c = '#b3202c', ink = '#f6dfa0') {
  const g = kit.live(p), w = h * (0.7 + text.length * 0.5) + 0.03; for (const s of [-1, 1]) kit.rod(g, '#8a6240', [s * w / 2, 0, 0], [s * w / 2, 0.27, 0], 0.006); kit.box(g, c, w, h + 0.03, 0.008, 0, 0.24 - h, 0)
  kit.sign(g, text, h, 0, 0.255 - h / 2, 0.006, { bg: c, ink }); kit.sign(g, text, h, 0, 0.255 - h / 2, -0.006, { bg: c, ink }).rotation.y = Math.PI; return g
}
/** A sign that comes and goes: without this it would become one piece with what it hangs on. */
export const plate = (kit: Kit, p: T.Object3D, ...a: Parameters<Kit['sign']> extends [unknown, ...infer R] ? R : never) => { const g = kit.live(p); kit.sign(g, ...a); return g }
/** A shopping basket, for an arm. */
export const basket = (kit: Kit, p: T.Object3D, x: number, y: number, z: number) => { const g = kit.live(p, x, y, z); kit.lathe(g, '#b98a52', [[0, 0], [0.06, 0], [0.08, 0.07], [0.07, 0.07], [0.055, 0.015]], 0, 0, 0, 12); const r = kit.mesh(g, new T.TorusGeometry(0.065, 0.007, 5, 14, Math.PI), '#9a7040', 0, 0.065, 0); void r; return g }
