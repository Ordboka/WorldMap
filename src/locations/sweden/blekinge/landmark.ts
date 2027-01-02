import type { Landmark } from '@/engine/world'
import { islet, warship } from './models'

// A ship of the line under full sail, and one of the thousand islands behind it.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, kit.water('#2f86a8', '#a5dfe0'), 0.52, 0.06, 0, 0, 0, 0.52, 28)
  const s = warship(kit, g, 0.82, false, -0.5).g; s.position.set(-0.03, 0.08, 0.1); s.rotation.y = 0.3
  const i = kit.group(g, 0, 0.06, 0); islet(kit, i, -0.22, -0.3, 0.19, 5); islet(kit, i, 0.3, -0.27, 0.16, 9)
}
export default landmark
