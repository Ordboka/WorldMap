import type { Landmark } from '@/engine/world'
import { mill, pumpkin } from './models'

// A mill on its post, a wall of loose stones, and the harvest.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#c6b27a', 0.52, 0.07, 0, 0, 0, 0.48, 24)
  const m = mill(kit, g, { size: 0.98, i: 1, live: false }).g; m.position.set(0.02, 0.06, -0.06); m.rotation.y = 0.35
  for (let i = 0; i < 9; i++) { const a = 2.0 + i * 0.3; kit.box(g, ['#d5cfbd', '#b7b1a1', '#c9c3b2'][i % 3], 0.13, 0.09, 0.08, Math.sin(a) * 0.41, 0.06, Math.cos(a) * 0.41).rotation.y = a }
  pumpkin(kit, g, 0.3, 0.06, 0.24, 0.12, 0); pumpkin(kit, g, 0.14, 0.06, 0.36, 0.08, 1); pumpkin(kit, g, -0.27, 0.06, 0.3, 0.1, 3)
}
export default landmark
