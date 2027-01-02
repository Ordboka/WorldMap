// What all the shows of Järvsö need: people with arms, and a way to walk.
import * as T from 'three'
import { lerp, part } from '@/engine/ease'
import type { World3D } from '@/engine/world'
import { doll, limb } from '../../shared'
import type place from './location'

export type Cue = [number, () => void]
export type Key = [t: number, x: number, z: number, y?: number]
export type Stage = World3D<keyof typeof place.secrets> & { ground: (x: number, z: number) => number }
export const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z)
/** Somebody with two arms that can do something. */
export function cast({ kit }: Pick<Stage, 'kit'>, p: T.Object3D, coat: string, dress: Parameters<typeof doll>[3] = {}, size = 0.4) { const g = doll(kit, p, coat, dress), arms = [-1, 1].map((s) => limb(kit, g, coat, s)); g.scale.setScalar(size); return { g, arms, size } }
export type Actor = ReturnType<typeof cast>
/** Moves somebody along [second, x, z, y] and turns them the way they walk. Standing still they look towards `rest`. */
export function stroll(o: T.Object3D, t: number, keys: Key[], rest = 0, step = 12) {
  let i = 0; while (i < keys.length - 2 && t >= keys[i + 1][0]) i++
  const [a, x0, z0, y0 = 0] = keys[i], [b, x1, z1, y1 = 0] = keys[i + 1], k = part(t, a, b), far = Math.hypot(x1 - x0, z1 - z0) > 0.01, go = k > 0 && k < 1 && far
  o.position.set(lerp(x0, x1, k), lerp(y0, y1, k) + (go ? 0.014 * Math.abs(Math.sin(t * step)) : 0), lerp(z0, z1, k)); o.rotation.y = go ? Math.atan2(x1 - x0, z1 - z0) : rest
  return go
}
