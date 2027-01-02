import type { Landmark } from '@/engine/world'
import { FLOOR, saraBase, storey } from './models'

// The tower of wood, with everybody at home.
const landmark: Landmark = (kit, g) => {
  g = kit.group(g); g.scale.setScalar(0.52); saraBase(kit, g); for (let i = 0; i < FLOOR.n; i++) storey(kit, kit.group(g, 0.45, 0.34 + i * FLOOR.h, -0.2), i); kit.box(g, '#c6d6fb', 0.86, 0.04, 0.5, 0.45, 0.42 + FLOOR.n * FLOOR.h, -0.2)
}
export default landmark
