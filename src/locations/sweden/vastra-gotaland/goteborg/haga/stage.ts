// What the shows of Haga and Linné share, on top of what the city has already.
import * as T from 'three'
import type { Kit } from '@/engine/kit'
import { swing, type Cast, type Cue } from '../stage'

export { V, cast, stroll, swing, type Cast, type Cue, type Key, type Stage } from '../stage'
export { show } from '../../../shared'
/** How tall people are here. */
export const P = 0.5
/** Both arms up, as people do who are happy. */
export const cheer = (arms: T.Object3D[], t: number, k: number, i = 0) => arms.forEach((m, j) => { m.rotation.x -= (2.7 + 0.25 * Math.sin(t * 13 + i + j)) * k; m.rotation.z = (j ? -0.25 : 0.25) * k })
/** Both arms forward: carrying something, or pulling at it. */
export const reach = (arms: T.Object3D[], k: number, up = 1.45) => arms.forEach((m) => (m.rotation.x = -up * k - 0.12 * (1 - k)))
export const calm = (c: Cast, t = 0) => swing(c.arms, t, false)
/** The same small sound again and again. */
export const steps = (from: number, to: number, gap: number, run: (i: number) => void): Cue[] => Array.from({ length: Math.floor((to - from) / gap) + 1 }, (_, i): Cue => [from + i * gap, () => run(i)])
/** A wooden house with a roof of tiles, one floor and a bit, as they were before anybody counted. */
export function cottage(kit: Kit, p: T.Object3D, i: number, w = 0.42, d = 0.3) {
  const g = kit.live(p), h = 0.2, c = ['#c9774a', '#d9b56a', '#8f6a4a', '#b5563f', '#a9b28a', '#cf9a63'][i % 6]; kit.box(g, c, w, h, d); for (const x of [-w / 2, w / 2]) kit.box(g, '#f1e6cf', 0.02, h, d + 0.012, x, 0, 0); kit.cut(g, c, [[-d / 2, 0], [d / 2, 0], [0, 0.17]], w - 0.02, -w / 2 + 0.01, h, 0).rotation.y = Math.PI / 2
  for (const s of [-1, 1]) { const r = kit.box(g, ['#a5543f', '#8e4b3c'][i % 2], w + 0.05, 0.022, d * 0.5 + 0.1, 0, h + 0.072, s * d * 0.27); r.rotation.x = s * Math.atan2(0.17, d / 2) } for (const x of [-0.11, 0.11]) kit.box(g, kit.window, 0.065, 0.07, 0.012, x, 0.08, d / 2 + 0.002); kit.box(g, '#4f3a2c', 0.06, 0.13, 0.014, 0, 0, d / 2 + 0.002); kit.box(g, '#8f5445', 0.05, 0.11, 0.05, w * 0.25, h + 0.1, -0.03); return g
}
