import type { Landmark } from '@/engine/world'
import { rauk, sheep } from './models'

// Three old stones on a beach, and a sheep that has seen them before.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#8fe0d2', 0.6, 0.03, 0, 0, 0, 0.58, 24); kit.disk(g, '#efe6cf', 0.5, 0.05, 0, 0, 0, 0.44, 20)
  const s = kit.group(g, 0, 0.05, 0); rauk(kit, s, -0.02, -0.12, 0.95, 2, 1.15); rauk(kit, s, -0.3, 0.05, 0.6, 1, 1.15); rauk(kit, s, 0.28, 0, 0.7, 4, 1.15)
  const e = sheep(kit, s, 0.8, 0); e.position.set(0.02, 0, 0.27)
}
export default landmark
