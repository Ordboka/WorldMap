// What the shows of Sala share: people with arms, a way to walk, and room for them in the streets.
import * as T from 'three'
import type { World3D } from '@/engine/world'
import { doll, limb } from '../../shared'

export { stroll, swing, V, type Cue, type Key } from '../../gavleborg/gavle/stage'
export type Stage = Pick<World3D, 'kit' | 'root' | 'sound' | 'sparks' | 'act' | 'secret' | 'every' | 'night'>
type Look = Parameters<typeof doll>[3] & { helmet?: string }
/** Somebody with two arms that can do something. */
export const cast = ({ kit }: Pick<Stage, 'kit'>, p: T.Object3D, coat: string, look: Look = {}, size = 0.44) => { const g = doll(kit, p, coat, look), arms = [-1, 1].map((s) => limb(kit, g, coat, s)); g.scale.setScalar(size); if (look.helmet) { kit.ball(g, look.helmet, 0.1, 0, 0.47, -0.006, 0.072); kit.disk(g, look.helmet, 0.12, 0.014, 0, 0.462, 0.004) } return { g, arms } }
export type Cast = ReturnType<typeof cast>
/** Who strolls through a show makes room for it: 0 is here, 1 is gone. */
export const busy = { square: 0, park: 0, mine: 0, river: 0 }
