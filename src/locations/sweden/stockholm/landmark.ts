import type { Landmark } from '@/engine/world'
import { home } from '../shared'
import { jetty, skerry, steamer } from './models'

// One skerry with a red cottage, and the white boat that goes there.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#3f8fb8', 0.56, 0.04, 0, 0, 0, 0.54, 30); kit.disk(g, '#8fcbd8', 0.4, 0.004, -0.1, 0.04, -0.14, 0.4, 26)
  skerry(kit, g, -0.12, -0.2, 0.27, 3); kit.disk(g, '#b7a79c', 0.3, 0.1, -0.12, 0.02, -0.18, 0.22, 14); kit.disk(g, '#7fa05a', 0.2, 0.012, -0.13, 0.115, -0.2, 0.19, 14)
  home(kit, g, 'falu', -0.12, -0.2, { w: 0.26, d: 0.34, h: 0.18, y: 0.12, turn: 0.35, i: 0, chimney: true })
  for (const [x, z, h] of [[-0.32, -0.24, 0.42], [0.08, -0.34, 0.5]]) { kit.disk(g, '#b5714a', h * 0.05, h * 0.6, x, 0.1, z, h * 0.03, 6); kit.ball(g, '#3f7350', h * 0.26, x, 0.1 + h * 0.7, z, h * 0.13) }
  const pier = kit.group(g, 0.08, 0.04, -0.06); pier.rotation.y = 0.5; jetty(kit, pier, 0.2, 0.08)
  const b = steamer(kit, g, 0.84); b.position.set(0.06, 0.05, 0.27); b.rotation.y = 0.2
}
export default landmark
