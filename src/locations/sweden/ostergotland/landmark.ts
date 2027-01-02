import type { Landmark } from '@/engine/world'
import { TAU } from '@/engine/ease'
import { cruiser } from './models'

// Three locks up a hill in ripe grain, with a boat halfway.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#e6b84a', 0.54, 0.07, 0, 0, 0, 0.5, 24)
  for (let i = 0; i < 20; i++) { const a = (i / 20) * TAU; kit.ball(g, i % 2 ? '#f0cc66' : '#d7a63a', 0.05, Math.cos(a) * 0.46, 0.075, Math.sin(a) * 0.46, 0.035) }
  const water = kit.water('#2f86b0', '#9fd6e0')
  for (let i = 0; i < 3; i++) {
    const x = 0.3 - i * 0.3, h = 0.12 + i * 0.13
    kit.box(g, '#7fae4c', 0.3, h, 0.56, x, 0.03, 0); kit.box(g, '#b9b09c', 0.3, h + 0.04, 0.28, x, 0.03, 0); kit.box(g, water, 0.3, 0.02, 0.2, x, h + 0.055, 0)
    kit.box(g, '#2b2a30', 0.03, h + 0.08, 0.22, x + 0.15, 0.03, 0); kit.box(g, '#ffffff', 0.035, 0.03, 0.42, x + 0.15, h + 0.1, 0)
  }
  const b = cruiser(kit, g); b.scale.setScalar(0.78); b.position.set(0, 0.325, 0); b.rotation.y = Math.PI
}
export default landmark
