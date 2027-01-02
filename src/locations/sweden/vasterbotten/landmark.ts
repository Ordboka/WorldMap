import type { Landmark } from '@/engine/world'
import { SNOW } from './ground'
import { cabin, pillar, spruce } from './models'

// A cabin of the longest ropeway in the world, over a forest full of snow.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, SNOW, 0.56, 0.06, 0, 0, 0, 0.52, 24); const p = pillar(kit, g, 0, 0.06, -0.06, 0.95, Math.PI / 2); p.scale.set(1.5, 1, 1.5)
  for (const z of [-0.3, 0.18]) kit.tube(g, '#2f2b36', [[-0.52, 0.86, z], [-0.25, 0.92, z], [0, 1.02, z], [0.25, 0.92, z], [0.52, 0.86, z]], 0.014)
  const c = cabin(kit, g); c.scale.setScalar(2.7); c.position.set(0.25, 0.94, 0.18); kit.box(c, kit.lit('#ffcf4a'), 0.115, 0.048, 0.137, 0, -0.249, 0); kit.box(c, '#e2342e', 0.176, 0.02, 0.136, 0, -0.34, 0)
  for (const [x, z, h, i] of [[-0.36, 0.12, 0.62, 1], [-0.2, 0.32, 0.46, 2], [0.36, -0.22, 0.55, 3], [-0.32, -0.26, 0.5, 5]] as const) spruce(kit, g, x, z, h, 0.05, i)
}
export default landmark
