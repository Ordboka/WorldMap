// What several of the shows need: arms that point, a horse, a crowd, and a place for sparks.
import type * as T from 'three'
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
/** Somebody all in one colour, as statues are. They stand still, so they go into one piece with the rest. */
export function bronze(kit: Kit, p: T.Object3D, c: string, size: number, still = true) { const d = local({ kit }, p, 0, size, { trousers: c, hair: c, skin: c }, c); if (still) d.g.traverse((o) => (o.userData.live = false)); return d }
/** One small round thing that moves by itself: a drop, a flake, a shot. */
export const bead = (kit: Kit, p: T.Object3D, c: Parameters<Kit['ball']>[1], r: number) => { const g = kit.live(p); kit.ball(g, c, r, 0, 0, 0); return g }
/** A horse that looks along +x, about half a unit long. The legs swing. */
export function horse(kit: Kit, p: T.Object3D, c: string, mane = c) {
  const g = kit.live(p), legs = [[-0.13, -0.045], [-0.13, 0.045], [0.12, -0.045], [0.12, 0.045]].map(([x, z]) => { const l = kit.live(g, x, 0.2, z); kit.rod(l, c, [0, 0, 0], [0, -0.19, 0], 0.02); kit.box(l, mane, 0.045, 0.02, 0.035, 0.005, -0.2, 0); return l })
  kit.ball(g, c, 0.19, 0, 0.245, 0, 0.085, 0.078); kit.rod(g, c, [0.13, 0.27, 0], [0.23, 0.43, 0], 0.045); kit.ball(g, c, 0.075, 0.27, 0.43, 0, 0.042, 0.036).rotation.z = -0.5; kit.rod(g, mane, [0.1, 0.33, 0], [0.19, 0.48, 0], 0.016); for (const s of [-1, 1]) kit.cone(g, c, 0.012, 0.035, 0.225, 0.465, s * 0.018, 5); kit.tube(g, mane, [[-0.17, 0.28, 0], [-0.25, 0.25, 0], [-0.26, 0.12, 0]], 0.018)
  return { g, trot(t: number, go: number) { legs.forEach((l, i) => (l.rotation.z = 0.5 * go * Math.sin(t * 11 + (i % 3 ? Math.PI : 0)))) } }
}
/** People in rows, for when something happens in front of them. */
export const crowd = (s: Pick<Stage, 'kit'>, p: T.Object3D, spots: [number, number, number][], from = 0, look = {}, coat?: string) => spots.map(([x, z, turn], i) => { const d = local(s, p, from + i, SIZE * (0.94 + 0.03 * (i % 4)), look, coat); d.g.position.set(x, 0, z); d.g.rotation.y = turn; return { ...d, x, z, turn } })
