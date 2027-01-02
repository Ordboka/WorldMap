import type { Landmark } from '@/engine/world'
import { bathhouse, parasol } from './models'

// The bath house on its poles, and a bit of beach.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, kit.water('#2384ba', '#93d8e2'), 0.54, 0.05, 0, 0, 0, 0.52, 28); const sand = kit.disk(g, '#f8e7bd', 0.3, 0.035, -0.2, 0.035, -0.3, 0.27, 16); sand.scale.set(1.2, 1, 0.55)
  const h = kit.group(g, 0.02, 0.07, 0.08); h.scale.setScalar(0.5); h.rotation.y = -0.45; bathhouse(kit, h)
  parasol(kit, g, -0.36, 0.07, -0.26, '#e0503f', 0.55); parasol(kit, g, -0.06, 0.07, -0.36, '#f2c230', 0.5)
}
export default landmark
