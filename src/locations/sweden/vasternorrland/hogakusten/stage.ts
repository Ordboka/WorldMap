import * as T from 'three'
import type { P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { at, type Land } from './land'
import type place from './location'

export type Cue = [number, () => void]
export type Stage = Pick<World3D<keyof typeof place.secrets>, 'kit' | 'root' | 'sound' | 'sparks' | 'act' | 'secret' | 'every'> & { land: Land }
export const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z)
const spot = (lat: number, lon: number, dx = 0, dz = 0): P2 => { const [x, z] = at(lat, lon); return [x + dx, z + dz] }
/** Where things stand. The land is level under them, and nothing grows there. */
export const SPOT = {
  crack: spot(63.1082, 18.5013), cave: spot(63.0738, 18.3535, 0, -0.25), chapel: spot(63.0224, 18.65, 0, -0.42), light: spot(62.8668, 18.4763), trysunda: spot(63.1392, 18.7905, -0.1, -0.75),
  deep: [3.4, 13] as P2, moving: spot(63.0702, 18.6906), beard: spot(63.092, 18.44),
}
/** Out of sight and into it. */
export const seen = (o: T.Object3D, k: number, size = 1) => { o.visible = k > 0.01; o.scale.setScalar(Math.max(0.001, k * size)) }
