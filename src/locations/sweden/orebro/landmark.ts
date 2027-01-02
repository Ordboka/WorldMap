import type { Landmark } from '@/engine/world'
import { mushroom, toadstool } from './models'

// The Mushroom, with the kind it is named after.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#7fc04e', 0.5, 0.07, 0, 0, 0, 0.46, 24)
  mushroom(kit, g, 1.28).position.y = 0.06
  for (const [x, z, h, c] of [[0.33, 0.2, 0.26, '#d0402e'], [0.2, 0.34, 0.17, '#d0402e'], [-0.32, 0.24, 0.2, '#c98a4a']] as const) toadstool(kit, g, x, z, h, c).position.y = 0.06
}
export default landmark
