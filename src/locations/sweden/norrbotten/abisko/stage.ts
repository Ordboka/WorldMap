import * as T from 'three'
import type { World3D } from '@/engine/world'
import type { Land } from './land'
import type place from './location'

export type Cue = [number, () => void]
type Ids = keyof typeof place.secrets
export type Stage = Pick<World3D<Ids>, 'kit' | 'root' | 'sound' | 'sparks' | 'act' | 'secret' | 'every'> & {
  land: Land
  /** True while a show tells of a time without a road: the traffic of today waits out of sight. */
  past: { on: boolean }
  /** The middle of the track, to put a train on: engine and wagons, the first at `s`, facing the way they go. */
  rail: { long: number; at(s: number): { x: number; y: number; z: number }; run(cars: { g: T.Object3D; back: number }[], s: number, dir?: 1 | -1): void; near(x: number, z: number): number }
}
export const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z)
/** Where things stand. The land is level under them, and nothing grows there. */
export const SPOT = { hotel: [3.02, 8.5], gate: [4.1, 7.2], lab: [1.5, 7.86], sky: [7.42, 9.93], moth: [-2.35, 2.45], bird: [-3.75, 5.95], ice: [0.1, 8.75], tree: [6.32, 10.95] } as const
/** Where the lift begins: clear of the railway, which one has to cross to get there. */
export const LIFT: [number, number] = [5.42, 9.335]
/** The King’s Trail, from the platform through the gate and up the valley, on the near side of the river. */
export const TRAIL: [number, number][] = [[4.05, 7.6], [4.1, 7.2], [4.24, 6.6], [4.6, 5.85], [5.25, 5.05], [5.85, 4.2], [6.15, 3.45], [6.75, 2.75], [7.5, 2.1], [8.2, 1.62], [9.1, 1.5], [10.4, 1.35], [12, 1.5], [13.6, 1], [15.2, 0.45], [16.4, 0.05]]
