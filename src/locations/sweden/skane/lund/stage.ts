// What all the shows of Lund need: people, most of them students, and some of those in the white cap.
import type { World3D } from '@/engine/world'
import { cast } from '../../gavleborg/gavle/stage'
export { V, cast, stroll, swing, type Cast, type Cue, type Key } from '../../gavleborg/gavle/stage'

export type Stage = Pick<World3D, 'kit' | 'root' | 'sound' | 'sparks' | 'act' | 'secret' | 'every' | 'night'>
const COATS = ['#3f6fa3', '#d9a036', '#b8483c', '#5b8a63', '#8a6aa8', '#e9e0cf', '#46586e', '#d47f94', '#5f979f', '#c98a4c'], TROUSERS = ['#2f3a52', '#4a4247', '#5b6b86', '#37454a', '#6a5b4a'], HAIR = ['#6d4630', '#d8b56a', '#2b211c', '#a8743c', '#8d8a86', '#1f1a1a'], SKIN = ['#f0c09a', '#e3aa80', '#f3cdab', '#b97a52', '#8a5638', '#d1956a']
/** Somebody from Lund, or from anywhere, for they come from all over the world to study here. */
export const local = (s: Pick<Stage, 'kit'>, p: Parameters<typeof cast>[1], i: number, size = 0.4, look: Parameters<typeof cast>[3] = {}, coat = COATS[(i * 7) % 10]) => {
  const skin = look.skin ?? SKIN[(i * 11) % 6], c = cast(s, p, coat, { trousers: TROUSERS[i % 5], hair: HAIR[(i * 5) % 6], skin, ...(i % 4 === 1 ? { skirt: TROUSERS[(i + 2) % 5] } : {}), ...look }, size)
  c.arms.forEach((a, k) => s.kit.ball(a, skin, 0.0335, (k ? 1 : -1) * 0.02, -0.185, 0)); return c
}
