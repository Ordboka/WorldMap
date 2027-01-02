// Animals of Swedish breeds. What looks the same on both sides of the border (elk, reindeer) comes from the Norwegian maps.
import type * as T from 'three'
import type { Kit } from '@/engine/kit'

/** A North Swedish horse, .85 tall, along +x: heavy, with a thick crest, a long full mane and hair over its hooves.
 *  Drawn from the photos at https://www.nordgen.org/our-work/farm-animals/nordic-native-breeds/north-swedish-horse/ and https://en.nordensark.se/animals/native-breeds/north-swedish-horse/ */
export function northSwedish(kit: Kit, p: T.Object3D, x = 0, y = 0, z = 0, { coat = '#8f4a2c', mane = '#2b201d', socks = '#2b201d', dapple = '', size = 1 } = {}) {
  const g = kit.live(p, x, y, z); g.scale.setScalar(size)
  kit.ball(g, coat, 0.23, 0.1, 0.5, 0, 0.19, 0.17); kit.ball(g, coat, 0.24, -0.13, 0.51, 0, 0.19, 0.175); kit.ball(g, coat, 0.2, 0, 0.45, 0, 0.16, 0.165)
  kit.rod(g, coat, [0.17, 0.52, 0], [0.35, 0.77, 0], 0.105)
  // The mane falls to one side, and there is a lot of it.
  kit.tube(g, mane, [[0.09, 0.69, 0], [0.2, 0.83, 0], [0.33, 0.91, 0]], 0.045); for (let i = 0; i < 5; i++) kit.ball(g, mane, 0.05, 0.13 + i * 0.05, 0.66 + i * 0.045, 0.085, 0.09, 0.03)
  kit.tube(g, mane, [[-0.33, 0.6, 0], [-0.42, 0.48, 0], [-0.41, 0.14, 0]], 0.055)
  if (dapple) for (const [u, v, s] of [[-0.2, 0.58, 1], [-0.08, 0.5, 1], [0.05, 0.57, 1], [0.14, 0.48, 1], [-0.16, 0.44, 1], [-0.14, 0.56, -1], [0.04, 0.5, -1], [0.13, 0.57, -1]] as const) kit.ball(g, dapple, 0.034, u, v, s * 0.155, 0.034, 0.026)
  const head = kit.live(g, 0.36, 0.8, 0)
  kit.ball(head, coat, 0.14, 0.07, -0.03, 0, 0.082, 0.07).rotation.z = -0.6; kit.ball(head, '#b9a08c', 0.05, 0.155, -0.095, 0, 0.042, 0.048)
  kit.ball(head, mane, 0.055, 0.03, 0.07, 0, 0.045, 0.05)
  for (const s of [-1, 1]) { kit.cone(head, coat, 0.025, 0.075, -0.02, 0.05, s * 0.045, 6); kit.ball(head, '#1f1a22', 0.014, 0.06, 0.02, s * 0.062) }
  const legs = [[-0.2, -1], [-0.2, 1], [0.18, -1], [0.18, 1]].map(([u, s]) => {
    const l = kit.live(g, u, 0.4, s * 0.085)
    kit.rod(l, coat, [0, 0.02, 0], [0, -0.2, 0], 0.055); kit.rod(l, socks, [0, -0.18, 0], [0, -0.33, 0], 0.042); kit.cone(l, socks, 0.075, 0.13, 0, -0.38, 0, 10); kit.box(l, '#2c262a', 0.1, 0.03, 0.09, 0.01, -0.4, 0)
    return l
  })
  return Object.assign(g, { head, trot: (k: number, amount = 0.5) => legs.forEach((l, i) => (l.rotation.z = Math.sin(k + (i % 3 ? Math.PI : 0)) * amount)) })
}
