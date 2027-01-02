// What all the shows here share.
import * as T from 'three'
import { hold, lerp, part, ramp, smooth } from '@/engine/ease'
import type { World3D } from '@/engine/world'
import { limb } from '../../shared'
import type place from './location'
import { coat, local } from './models'
import type { bellTower, frosoChurch } from './models'

export type Cue = [number, () => void]
export type Stage = World3D<keyof typeof place.secrets> & { ground: (x: number, z: number) => number; church: ReturnType<typeof frosoChurch>; tower: ReturnType<typeof bellTower> }
export const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z)
/** Somebody with one arm to act with. */
export function actor(kit: Stage['kit'], p: T.Object3D, i: number, d = local(kit, p, i), c = coat(i)) { return { d, arm: limb(kit, d, c, 1), other: limb(kit, d, c, -1) } }
export type Stop = [t: number, x: number, z: number]
/** Walks from stop to stop, nose first, with a bob in the step. The last thing it does is look towards `look`, if there is one. */
export function stroll(o: T.Object3D, t: number, stops: Stop[], y = 0, look?: [number, number], nose = 0) {
  let i = 0; while (i < stops.length - 2 && t > stops[i + 1][0]) i++
  const [a, x, z] = stops[i], [b, u, v] = stops[i + 1], k = part(t, a, b), far = Math.hypot(u - x, v - z), on = k > 0 && k < 1 && far > 0.01, e = smooth(k)
  o.position.set(lerp(x, u, e), y + (on ? 0.012 * Math.abs(Math.sin(t * 11)) : 0), lerp(z, v, e))
  let dx = u - x, dz = v - z; if (far <= 0.01) for (let j = i; j >= 0; j--) { const q = stops[j], r = stops[j + 1]; if (Math.hypot(r[1] - q[1], r[2] - q[2]) > 0.01) { dx = r[1] - q[1]; dz = r[2] - q[2]; break } }
  const way = Math.atan2(dx, dz), still = look && (far <= 0.01 || k >= 1) ? 1 : 0; let turn = way
  if (still) { const to = Math.atan2(look![0] - o.position.x, look![1] - o.position.z), s = far <= 0.01 ? ramp(t, a, a + 0.4) : ramp(t, b, b + 0.4); turn = way + Math.atan2(Math.sin(to - way), Math.cos(to - way)) * s }
  o.rotation.y = turn + nose
  return on
}
/** Comes and goes at the edges of a show. */
export const stay = (t: number, a: number, b: number) => hold(t, a, a + 0.4, b - 0.4, b)
