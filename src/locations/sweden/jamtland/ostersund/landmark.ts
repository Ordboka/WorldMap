import type { Landmark } from '@/engine/world'
import { townHall } from '../models'
import { bellTower } from './models'

// The town hall on one shore, the bell tower of Frösön on the other, and the water between them.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#b9b661', 0.56, 0.05, 0, 0, 0, 0.53, 24); kit.path(g, kit.water('#23699a', '#7fc4d8'), [[-0.12, -0.53], [-0.16, -0.15], [-0.05, 0.2], [-0.1, 0.53]], 0.2, { y: 0.056 })
  const h = kit.group(g, 0.24, 0.045, -0.04); h.rotation.y = -0.35; h.scale.setScalar(0.62); townHall(kit, h)
  const t = bellTower(kit, g).g; t.scale.setScalar(0.52); t.position.set(-0.36, 0.045, 0.02)
}
export default landmark
