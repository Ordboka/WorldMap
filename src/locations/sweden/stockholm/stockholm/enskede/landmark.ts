import type { Landmark } from '@/engine/world'
import { leafy, pine, villa } from './models'

// A yellow house with an apple tree, pines behind it, and the metro going past on its bridge.
const landmark: Landmark = (kit, spot) => {
  const g = kit.group(spot); kit.disk(g, '#8fbd5c', 0.5, 0.05, 0, 0, 0, 0.47, 30)
  const h = villa(kit, g, 8, 0.3, 0.34); h.position.set(0.14, 0.05, 0.14); h.rotation.y = 0.35; leafy(kit, g, -0.2, 0.26, 0.36, 0.05, 3, true)
  for (const [x, z, s, i] of [[-0.34, 0.02, 0.62, 1], [0.38, -0.08, 0.56, 2], [-0.05, 0.02, 0.5, 4]]) pine(kit, g, x, z, s, 0.05, i)
  for (const x of [-0.3, 0, 0.3]) kit.box(g, '#b3afa4', 0.06, 0.2, 0.12, x, 0.05, -0.24); kit.box(g, '#a8a59c', 0.94, 0.035, 0.2, 0, 0.24, -0.24)
  for (const x of [-0.24, 0.05]) { kit.box(g, '#dfe5ea', 0.27, 0.12, 0.13, x, 0.285, -0.24); kit.box(g, '#1f5fb0', 0.272, 0.025, 0.132, x, 0.285, -0.24); kit.box(g, kit.window, 0.22, 0.04, 0.134, x, 0.345, -0.24); kit.box(g, '#b9c2c9', 0.25, 0.015, 0.11, x, 0.405, -0.24) } kit.box(g, '#1f5fb0', 0.012, 0.1, 0.125, 0.19, 0.29, -0.24)
}
export default landmark
