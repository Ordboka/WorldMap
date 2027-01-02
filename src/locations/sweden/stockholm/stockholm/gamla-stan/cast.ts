// Who plays in the shows of the old town: small people with two arms, and what a stage needs.
import type * as T from 'three'
import type { Kit } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { doll, limb, show } from '../../../shared'

export type Stage = World3D
type Look = Parameters<typeof doll>[3] & { size?: number }
/** How big people are here. A door is about as high as they are. */
export const TALL = 0.62
export function actor(kit: Kit, p: T.Object3D, coat: string, look: Look = {}) {
  const d = doll(kit, p, coat, look), L = limb(kit, d, coat, -1, 0.17, look.skin), R = limb(kit, d, coat, 1, 0.17, look.skin), size = look.size ?? TALL; d.scale.setScalar(size)
  return {
    d, L, R, size,
    /** Arms forward (0 is hanging, 1.5 level, 3 straight up). */
    arms(l: number, r = l) { L.rotation.x = -l; R.rotation.x = -r },
    at(x: number, y: number, z: number, turn?: number) { d.position.set(x, y, z); if (turn !== undefined) d.rotation.y = turn },
    seen(k: number) { show(d, k, size) },
    /** A walk from a to b, `k` of the way, with a spring in it. Looks where it goes. */
    walk([x, z]: [number, number], [a, b]: [number, number], k: number, y = 0) { d.position.set(x + (a - x) * k, y + (k > 0 && k < 1 ? 0.025 * Math.abs(Math.sin(k * Math.hypot(a - x, b - z) * 16)) : 0), z + (b - z) * k); d.rotation.y = Math.atan2(a - x, b - z) },
  }
}
export type Actor = ReturnType<typeof actor>
export const cue = (at: number, run: () => void): [number, () => void] => [at, run]
/** A rod that goes from one point to another, and can be moved. */
export function link(kit: Kit, p: T.Object3D, paint: Parameters<Kit['rod']>[1], r: number, [ax, ay, az]: [number, number, number], [bx, by, bz]: [number, number, number]) { return kit.rod(p, paint, [ax, ay, az], [bx, by, bz], r) }
