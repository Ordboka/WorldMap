import type { Landmark } from '@/engine/world'
import { gripsholm, lion } from './models'

// The castle, and in front of it the one that nobody forgets.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#8fc05c', 0.56, 0.06, 0, 0, 0, 0.54, 26)
  const c = kit.group(g, 0.02, 0.05, -0.16); c.scale.setScalar(0.52); gripsholm(kit, c)
  const l = kit.group(g, -0.02, 0.06, 0.3); l.scale.setScalar(0.62); l.rotation.y = -1.0; kit.box(l, '#8a5a3c', 0.72, 0.09, 0.28, -0.05, -0.01, 0); const o = lion(kit, l); o.position.y = 0.08
}
export default landmark
