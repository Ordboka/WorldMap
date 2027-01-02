// What all the shows here share.
import type * as T from 'three'
import type { World3D } from '@/engine/world'
import { limb } from '../../shared'
import type place from './location'
import { coat, local } from './models'
import type { Town } from './town'
export { V, stay, stroll, type Cue, type Stop } from '../../jamtland/ostersund/stage'

export type Stage = World3D<keyof typeof place.secrets> & { ground: (x: number, z: number) => number; town: Town }
/** Somebody with two arms to act with. */
export function actor(kit: Stage['kit'], p: T.Object3D, i: number, d = local(kit, p, i), c = coat(i)) { return { d, arm: limb(kit, d, c, 1), other: limb(kit, d, c, -1) } }
