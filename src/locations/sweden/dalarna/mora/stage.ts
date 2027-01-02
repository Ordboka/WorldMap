// What all the shows here share.
import type { World3D } from '@/engine/world'
import type place from './location'

export { V, stay, stroll, type Cue, type Stop } from '../../jamtland/ostersund/stage'
export type Stage = World3D<keyof typeof place.secrets> & { ground: (x: number, z: number) => number }
