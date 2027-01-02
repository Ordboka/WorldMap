import type { Landmark } from '@/engine/world'
import { kirunaChurch } from '../models'
import { clockTower } from './models'

// The mountain in steps, and below it what had to move: the red church and the iron clock.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#dbe5f3', 0.56, 0.06, 0, 0, 0, 0.53, 24)
  const m = kit.group(g, -0.12, 0.05, -0.2); for (const [r, y, h, c] of [[0.36, 0, 0.16, '#8b8da0'], [0.35, 0.16, 0.02, '#fff0e8'], [0.27, 0.17, 0.15, '#7d8094'], [0.26, 0.32, 0.02, '#fff0e8'], [0.18, 0.33, 0.14, '#8b8da0'], [0.17, 0.47, 0.025, '#ffe2d3']] as const) kit.disk(m, c, r, h, 0, y, 0, r * 0.93, 9)
  kirunaChurch(kit, g, 0.5).position.set(-0.12, 0.06, 0.3); const t = clockTower(kit, g).g; t.scale.setScalar(0.5); t.position.set(0.36, 0.06, 0.12)
}
export default landmark
