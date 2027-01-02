import type { Landmark } from '@/engine/world'
import { mushroom } from '../models'
import { castle, timber } from './models'

// The castle in its river, two houses from Wadköping, and the Mushroom looking over the roofs.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#86b552', 0.56, 0.05, 0, 0, 0, 0.53, 26); kit.disk(g, kit.water('#3f7f9c', '#a9d6d2'), 0.4, 0.012, -0.06, 0.042, 0.08, 0.4, 26); kit.disk(g, '#93b957', 0.33, 0.03, -0.06, 0.045, 0.1, 0.31, 22); kit.box(g, '#b3a48a', 0.2, 0.02, 0.06, 0.32, 0.055, 0.1)
  const c = castle(kit, g); c.position.set(-0.06, 0.07, 0.04); c.scale.setScalar(0.4); c.traverse((o) => { o.userData.live = false })
  const m = mushroom(kit, g, 0.62); m.position.set(0.2, 0.045, -0.32); m.userData.live = false
  for (const [x, z, turn, wall, h] of [[-0.3, -0.34, 0.2, '#a8382a', 0.3], [-0.13, -0.4, -0.1, '#e0b65c', 0.26]] as const) { const t = timber(kit, g, wall, 0.4, h, 0.5); t.position.set(x, 0.045, z); t.rotation.y = turn; t.scale.setScalar(0.34) }
  for (const [x, z, h] of [[0.42, -0.1, 0.17], [0.4, 0.27, 0.15], [-0.46, -0.12, 0.17], [-0.02, -0.46, 0.14]] as const) { kit.disk(g, '#6b5444', 0.01, h * 0.5, x, 0.045, z, 0.008, 6); kit.ball(g, '#6fae50', h * 0.3, x, 0.045 + h * 0.65, z, h * 0.36) }
}
export default landmark
