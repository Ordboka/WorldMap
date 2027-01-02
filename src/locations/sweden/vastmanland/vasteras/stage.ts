// What all the shows of Västerås need: people with arms, and a way to walk.
import * as T from 'three'
import { lerp, part } from '@/engine/ease'
import type { World3D } from '@/engine/world'
import { doll, limb } from '../../shared'

export type Cue = [number, () => void]
export type Key = [t: number, x: number, z: number, y?: number]
export type Stage = Pick<World3D, 'kit' | 'root' | 'sound' | 'sparks' | 'act' | 'secret' | 'every' | 'night'>
export const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z)
type Look = Parameters<typeof doll>[3] & { /** A woolly hat with a bobble. */ wool?: string; /** A shawl round the neck. */ shawl?: string }
/** Somebody with two arms that can do something. */
export const cast = ({ kit }: Pick<Stage, 'kit'>, p: T.Object3D, coat: string, look: Look = {}, size = 0.42) => {
  const g = doll(kit, p, coat, look), arms = [-1, 1].map((s) => limb(kit, g, coat, s)); g.scale.setScalar(size); g.rotation.order = 'YXZ'
  if (look.wool) { kit.ball(g, look.wool, 0.101, 0, 0.475, -0.012, 0.075); kit.ball(g, '#fff6e6', 0.032, 0, 0.562, -0.01); kit.disk(g, look.wool, 0.104, 0.03, 0, 0.462, -0.004, 0.1, 12) }
  if (look.shawl) kit.disk(g, look.shawl, 0.085, 0.05, 0, 0.325, 0.004, 0.078, 12)
  return { g, arms }
}
export type Cast = ReturnType<typeof cast>
/** Moves somebody along [second, x, z, y] and turns them the way they walk. Standing still they look towards `rest`. */
export function stroll(o: T.Object3D, t: number, keys: Key[], rest = 0, step = 12) {
  let i = 0; while (i < keys.length - 2 && t >= keys[i + 1][0]) i++
  const [a, x0, z0, y0 = 0] = keys[i], [b, x1, z1, y1 = 0] = keys[i + 1] ?? keys[i], k = b > a ? part(t, a, b) : 0, go = k > 0 && k < 1 && Math.hypot(x1 - x0, z1 - z0) > 0.01
  o.position.set(lerp(x0, x1, k), lerp(y0, y1, k) + (go ? 0.012 * Math.abs(Math.sin(t * step)) : 0), lerp(z0, z1, k)); o.rotation.y = go ? Math.atan2(x1 - x0, z1 - z0) : rest
  return go
}
/** Arms that swing while somebody walks, and hang while they do not. */
export const swing = (arms: T.Object3D[], t: number, go: boolean, step = 12) => arms.forEach((m, k) => { m.rotation.x = go ? 0.5 * Math.sin(t * step + k * Math.PI) : -0.12; m.rotation.z = 0 })
/** Puts something in front of somebody, where their hands are when both arms point forward. */
export function carry(o: T.Object3D, who: Cast, y = 0.135, z = 0.1) { const a = who.g.rotation.y; o.position.set(who.g.position.x + Math.sin(a) * z, who.g.position.y + y, who.g.position.z + Math.cos(a) * z); o.rotation.set(0, a, 0) }
/** Both arms forward by `k`, on top of what they were doing. */
export const reach = (arms: T.Object3D[], k: number) => arms.forEach((m) => (m.rotation.x = lerp(m.rotation.x, -1.45, k)))
