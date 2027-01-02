import type { Landmark } from '@/engine/world'
import { birch, monster } from './models'

// The lake, and what is in it.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#c9a84a', 0.56, 0.06, 0, 0, 0, 0.52, 26); kit.disk(g, kit.water('#23699a', '#7fc4d8'), 0.46, 0.012, 0, 0.056, 0, 0.46, 26)
  const m = monster(kit, g); m.position.set(-0.02, 0.06, 0.04); m.rotation.y = 0.35; m.scale.set(0.62, 0.95, 0.75); m.neck.position.y = 0.03; m.head.rotation.y = -0.5
  birch(kit, g, -0.36, 0.05, -0.34, 0.42, 1); birch(kit, g, -0.16, 0.05, -0.45, 0.36, 0); kit.spruce(g, 0.24, -0.44, 0.42, 0.05)
}
export default landmark
