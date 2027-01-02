// What the shows of Hisingen share: the people of the city, ships, and a few ways of putting things down.
import type { Kit, P2 } from '@/engine/kit'
import type * as T from 'three'
export { P, V, calm, cast, cheer, level, panes, reach, show, steps, stroll, swing, type Cast, type Cue, type Key, type Stage } from '../inom-vallgraven/stage'
/** What the traffic makes way for: the bridge is open from 0 to 1. */
export const busy = { bridge: 0 }
/** A piece of a ship from `from` to `to` along +x, red below. The ship is `len` long, its bow is sharp, and its bottom is at 0. */
export function hull(kit: Kit, p: T.Object3D, c: string, len: number, w: number, h: number, from = -len / 2, to = len / 2, deck = '#8a5a44') {
  const at = (x: number) => { const k = (x / len) * 2; return (w / 2) * (k > 0.45 ? Math.sqrt(Math.max(0.004, 1 - ((k - 0.45) / 0.55) ** 2)) : k < -0.8 ? 1 - (-0.8 - k) * 1.2 : 1) }, n = 10, xs = Array.from({ length: n + 1 }, (_, i) => from + ((to - from) * i) / n), ring = (k: number): P2[] => [...xs.map((x): P2 => [x, -at(x) * k]), ...[...xs].reverse().map((x): P2 => [x, at(x) * k])]
  kit.area(p, '#b23a2e', ring(0.94), { y: 0, h: h * 0.36, soft: false }); kit.area(p, c, ring(1), { y: h * 0.36, h: h * 0.64, soft: false }); kit.area(p, deck, ring(0.9), { y: h, h: 0.008, soft: false })
}
/** Where sailors live: white, with a bridge on top and a funnel behind. */
export function house(kit: Kit, p: T.Object3D, x: number, y: number, w: number, floors: number, funnel: string) {
  for (let i = 0; i < floors; i++) { const k = 1 - i * 0.07; kit.box(p, '#f6f3ea', 0.2 * k, 0.09, w * k, x, y + i * 0.09, 0); kit.box(p, '#3a4654', 0.204 * k, 0.03, w * k * 0.9, x, y + i * 0.09 + 0.04, 0) }
  kit.box(p, '#f6f3ea', 0.13, 0.07, w * 1.1, x + 0.03, y + floors * 0.09, 0); kit.box(p, '#3a4654', 0.134, 0.03, w * 1.05, x + 0.035, y + floors * 0.09 + 0.025, 0); kit.disk(p, funnel, 0.045, 0.16, x - 0.13, y + floors * 0.06, 0, 0.04, 12); kit.rod(p, '#f0b23a', [x + 0.03, y + floors * 0.09, 0], [x + 0.03, y + floors * 0.09 + 0.2, 0], 0.008)
}
/** Water thrown up around a spot, as rings that widen. Give it how far it has come, from 0 to 1. */
export function splash(kit: Kit, p: T.Object3D, x: number, y: number, z: number, size = 0.3) {
  const g = kit.live(p, x, y, z), drops = Array.from({ length: 12 }, (_, i) => { const q = kit.live(g); kit.ball(q, i % 2 ? '#ffffff' : '#d6eef2', 0.035 * (1 + (i % 3) * 0.4)); return q }); g.visible = false
  return (k: number) => { g.visible = k > 0 && k < 1; drops.forEach((q, i) => { const a = i * 2.4, r = size * (0.3 + 0.7 * ((i % 4) / 3)) * k * 1.6; q.position.set(Math.cos(a) * r, size * (1.5 + (i % 3) * 0.6) * 4 * k * (1 - k) * 0.6, Math.sin(a) * r); q.scale.setScalar(Math.max(0.01, 1 - k)) }) }
}
