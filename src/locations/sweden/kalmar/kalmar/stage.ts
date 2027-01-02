// What the shows of Kalmar share: people in summer clothes, a way to walk, and room for them.
import type * as T from 'three'
import type { World3D } from '@/engine/world'
import { cast } from '../../gavleborg/gavle/stage'

export { V, cast, stroll, swing, type Cast, type Cue, type Key } from '../../gavleborg/gavle/stage'
export type Stage = Pick<World3D, 'kit' | 'root' | 'sound' | 'sparks' | 'act' | 'secret' | 'every' | 'night'>
const TOPS = ['#e8604c', '#3f8fc9', '#f2c04a', '#58a878', '#fbf4e6', '#d77fa6', '#4a6fb0', '#f0905a'], LEGS = ['#e9dcc0', '#4a6a94', '#f4efe2', '#7a8a6a'], HAIR = ['#6d4630', '#e2c069', '#3a2c26', '#b9b4aa', '#a8683a'], SKIN = ['#f0c09a', '#e3aa80', '#b97a52', '#f0c09a', '#8a5a3c']
/** Somebody in July: short trousers, a frock or a straw hat. */
export const local = (s: Pick<Stage, 'kit'>, p: T.Object3D, i: number, size = 0.36, look: Parameters<typeof cast>[3] = {}, coat = TOPS[(i * 3) % 8]) => cast(s, p, coat, { trousers: LEGS[(i * 5) % 4], hair: HAIR[(i * 7) % 5], skin: SKIN[(i * 3) % 5], ...(i % 4 === 1 ? { skirt: coat } : {}), ...(i % 5 === 2 ? { hat: '#f0dfae' } : {}), ...look }, size)
/** Who has to make room while a show is on, 0 to 1. */
export const busy = { quay: 0, jar: 0, sea: 0, bridge: 0, castle: 0, bay: 0 }
