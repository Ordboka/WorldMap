import type { Landmark } from '@/engine/world'
import { farm, nest, stork, willow } from './models'

// A white farm in a yellow field, and somebody tall on the roof.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#f3d21f', 0.54, 0.07, 0, 0, 0, 0.5, 24)
  for (let i = 0; i < 22; i++) { const a = (i / 22) * Math.PI * 2; kit.ball(g, i % 2 ? '#f9dc3e' : '#e6bf14', 0.05, Math.cos(a) * 0.47, 0.075, Math.sin(a) * 0.47, 0.035) }
  farm(kit, g, 0, -0.02, { r: 0.35, y: 0.08, turn: 0.35 })
  const turn = 0.35, x = Math.sin(turn) * 0.273, z = Math.cos(turn) * 0.273 - 0.02; nest(kit, g, x, 0.31, z, 0.13); const b = stork(kit, g, 1.05); b.position.set(x, 0.36, z); b.rotation.y = -0.4
  willow(kit, g, -0.4, 0.2, 0.06, 0.34); willow(kit, g, 0.43, 0.02, 0.06, 0.3)
}
export default landmark
