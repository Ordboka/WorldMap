// What all the shows of Stockholm need: people with arms, a way to walk, and a word for whoever strolls through a show.
import * as T from 'three'
import { lerp, part, ramp } from '@/engine/ease'
import type { World3D } from '@/engine/world'
import { doll, limb } from '../../shared'

export type Cue = [number, () => void]
export type Key = [t: number, x: number, z: number, y?: number]
export type Stage = Pick<World3D, 'kit' | 'root' | 'sound' | 'sparks' | 'act' | 'secret' | 'every' | 'night'>
export const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z)
type Look = Parameters<typeof doll>[3]
/** Somebody with two arms that can do something. */
export const cast = ({ kit }: Pick<Stage, 'kit'>, p: T.Object3D, coat: string, look: Look = {}, size = 0.42) => { const g = doll(kit, p, coat, look), arms = [-1, 1].map((s) => limb(kit, g, coat, s, 0.17, look?.skin)); g.scale.setScalar(size); return { g, arms } }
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
/** Boards with different words in the same place: gives back what shows one of them, or none. */
export const boards = ({ kit }: Pick<Stage, 'kit'>, p: T.Object3D, words: string[], h: number, look: Parameters<World3D['kit']['sign']>[6] = {}) => { const all = words.map((w) => { const q = kit.live(p); kit.sign(q, w, h, 0, 0, 0, look); return q }); return (n: number) => all.forEach((q, i) => (q.visible = i === n)) }
/** A notice on a pole. */
export const notice = (s: Pick<Stage, 'kit'>, p: T.Object3D, words: string[], h: number, x: number, z: number, tall = 0.34, look: Parameters<World3D['kit']['sign']>[6] = {}) => { const g = s.kit.live(p, x, 0, z), top = s.kit.live(g, 0, tall, 0.012); s.kit.rod(g, '#4a4f58', [0, 0, 0], [0, tall + h * 0.4, 0], 0.009); return { g, say: boards(s, top, words, h, look) } }
/** Grows from nothing between two seconds, a little too far, and settles. */
export const pop = (t: number, a: number, b: number) => { const k = part(t, a, b); return k <= 0 ? 0 : k >= 1 ? 1 : ramp(k, 0, 0.7) * 1.16 - 0.16 * ramp(k, 0.7, 1) }
