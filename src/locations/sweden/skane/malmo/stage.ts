// What all the shows of Malmö need. The people are the same as in Gävle, only that here nobody wears a woolly hat before November.
import type { World3D } from '@/engine/world'
import { cast } from '../../gavleborg/gavle/stage'
export { V, cast, stroll, swing, type Cast, type Cue, type Key } from '../../gavleborg/gavle/stage'

export type Stage = Pick<World3D, 'kit' | 'root' | 'sound' | 'sparks' | 'act' | 'secret' | 'every' | 'night'>
const COATS = ['#c8503c', '#3f6fa3', '#d99a35', '#4c7d62', '#7d5a93', '#e0b84a', '#39506e', '#c96f8a', '#5f8f9a', '#ece4d4'], TROUSERS = ['#2f3a52', '#4a4247', '#37454a', '#5b6b86', '#23252e'], HAIR = ['#6d4630', '#c9a25a', '#2b211c', '#a8743c', '#8d8a86', '#1f1a1a'], SKIN = ['#f0c09a', '#e3aa80', '#b97a52', '#8a5638', '#f3cdab', '#d1956a']
/** Somebody from Malmö, who may have come from anywhere: people here were born in nearly every country there is. */
export const local = (s: Pick<Stage, 'kit'>, p: Parameters<typeof cast>[1], i: number, size = 0.4, look: Parameters<typeof cast>[3] = {}, coat = COATS[(i * 7) % 10]) => {
  const skin = look.skin ?? SKIN[(i * 11) % 6], c = cast(s, p, coat, { trousers: TROUSERS[i % 5], hair: HAIR[(i * 5) % 6], skin, ...(i % 4 === 1 ? { skirt: TROUSERS[(i + 2) % 5] } : {}), ...look }, size)
  c.arms.forEach((a, k) => s.kit.ball(a, skin, 0.0335, (k ? 1 : -1) * 0.02, -0.185, 0)); return c
}
