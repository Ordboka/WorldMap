import type { Landmark } from '@/engine/world'
import { goat, spruce } from './models'

// The goat on its square, in the snow. So far, so good.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#eaf1fa', 0.52, 0.07, 0, 0, 0, 0.48, 24)
  const b = goat(kit, g); b.scale.setScalar(0.72); b.position.set(-0.04, 0.06, 0.02); b.rotation.y = -0.4
  spruce(kit, g, -0.36, -0.24, 0.42, 0.05, 1); spruce(kit, g, 0.33, -0.3, 0.36, 0.05, 2)
}
export default landmark
