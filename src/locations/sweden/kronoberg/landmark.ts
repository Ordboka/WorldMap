import type { Landmark } from '@/engine/world'
import { GLASS, glass } from './models'

// Glass in all colours, on a stone in the moss, with the forest behind it.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#6ba24b', 0.52, 0.07, 0, 0, 0, 0.47, 24); kit.disk(g, '#a9a69c', 0.34, 0.08, 0, 0.05, 0.06, 0.28, 9)
  for (const [x, z, h] of [[-0.36, -0.14, 0.5], [0.36, -0.16, 0.56], [-0.12, -0.32, 0.6], [0.15, -0.33, 0.5]]) kit.spruce(g, x, z, h, 0.05, { color: '#2f6b4a' })
  const bottle = (x: number, z: number, r: number, h: number, c: string) => { kit.lathe(g, glass(kit, c, 0.85), [[0, 0], [r, 0], [r * 1.1, h * 0.35], [r * 0.9, h * 0.6], [r * 0.32, h * 0.75], [r * 0.3, h * 0.95], [r * 0.5, h]], x, 0.12, z, 16) }
  bottle(-0.17, 0.02, 0.085, 0.4, GLASS[4]); bottle(0.03, -0.04, 0.1, 0.56, GLASS[0]); bottle(0.2, 0.05, 0.08, 0.36, GLASS[3])
  kit.lathe(g, glass(kit, GLASS[2], 0.88), [[0.03, 0], [0.06, 0.02], [0.13, 0.1], [0.15, 0.15]], 0.02, 0.12, 0.2, 18); kit.ball(g, glass(kit, GLASS[6], 0.88), 0.06, -0.16, 0.18, 0.2)
}
export default landmark
