import type { Landmark } from '@/engine/world'
import { belfry, churchBoat } from './models'

// The red belfry on its point, and a church boat that comes home over the lake.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#7fa650', 0.54, 0.05, 0, 0, 0, 0.51, 24); kit.area(g, kit.water('#2a6f9c', '#8fcbdc'), [[-0.5, 0.02], [-0.12, 0.1], [0.12, 0.02], [0.5, 0.06], [0.36, 0.36], [0, 0.51], [-0.36, 0.36]], { y: 0.047, h: 0.008 })
  const b = belfry(kit, g); b.scale.setScalar(0.72); b.position.set(-0.08, 0.05, -0.16); b.rotation.y = 0.3
  const c = churchBoat(kit, g, 5, 0.74, ['#b03a2e', '#f4efe3', '#26283a']); c.position.set(0.02, 0.06, 0.28); c.rotation.y = 0.14; c.scale.setScalar(0.92)
  for (const [x, z] of [[-0.36, -0.2], [0.24, -0.3], [0.36, -0.12]]) { kit.disk(g, '#f2efe6', 0.014, 0.16, x, 0.05, z, 0.01, 5); kit.ball(g, '#8fb552', 0.075, x, 0.27, z, 0.11) }
}
export default landmark
