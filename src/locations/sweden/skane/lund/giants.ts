import type * as T from 'three'
import type { Kit } from '@/engine/kit'

/** Finn from the crypt, or his wife with the child on her arm. About 1 tall, facing +z. */
export function giant(kit: Kit, p: T.Object3D, stone = false, wife = false) {
  const g = kit.live(p), c = (living: string) => (stone ? '#b9b4a8' : living), coat = c(wife ? '#8a4a5a' : '#6b5a3a'), skin = c('#d9a77f'), hair = c(wife ? '#b5762f' : '#8a4a26')
  if (wife) kit.lathe(g, coat, [[0, 0], [0.24, 0], [0.17, 0.3], [0, 0.34]], 0, 0, 0, 12); else for (const s of [-1, 1]) { kit.rod(g, c('#4a4238'), [s * 0.1, 0.02, 0], [s * 0.09, 0.34, 0], 0.075); kit.ball(g, c('#3a322c'), 0.085, s * 0.1, 0.04, 0.05, 0.05, 0.12) }
  kit.lathe(g, coat, [[0, 0], [0.19, 0], [0.21, 0.14], [0.15, 0.36], [0, 0.42]], 0, 0.28, 0, 12); kit.disk(g, c('#3f3226'), 0.205, 0.045, 0, 0.38, 0, 0.205, 14)
  const head = kit.live(g, 0, 0.8, 0.02); kit.ball(head, skin, 0.15); kit.ball(head, hair, 0.16, 0, 0.035, -0.04, 0.14); kit.ball(head, skin, 0.035, 0, -0.01, 0.15); for (const s of [-1, 1]) { kit.ball(head, stone ? '#8b867b' : '#241d2b', 0.02, s * 0.055, 0.03, 0.137); kit.ball(head, wife ? hair : skin, 0.04, s * 0.15, wife ? -0.08 : 0, wife ? 0 : 0, wife ? 0.12 : 0.05) }
  if (!wife) { kit.ball(head, hair, 0.12, 0, -0.12, 0.07, 0.13, 0.07); kit.box(head, hair, 0.16, 0.02, 0.03, 0, 0.055, 0.135) } else { kit.ball(g, c('#f1e6d0'), 0.075, 0.03, 0.52, 0.22, 0.1); kit.ball(g, skin, 0.055, 0.03, 0.63, 0.23) }
  const arms = [-1, 1].map((s) => { const a = kit.live(g, s * 0.17, 0.62, 0); kit.rod(a, coat, [0, 0, 0], [s * 0.03, -0.3, 0], 0.062); kit.ball(a, skin, 0.066, s * 0.03, -0.34, 0); return a })
  return { g, head, arms, hug(k: number) { arms.forEach((a, i) => { a.rotation.set(-1.5 * k - 0.7 * (wife ? 1 : 0), 0, (i ? -1 : 1) * 0.32 * (wife ? 1.5 : k)) }) } }
}
