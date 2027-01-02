import { TAU } from '@/engine/ease'
import type { Landmark } from '@/engine/world'
import { GOLD, WHITE } from '../models'
import { oldTram } from './life'
import { oak } from './town'

// A green island where somebody has put a carousel under the oaks, and the old tram goes past.
const landmark: Landmark = (kit, spot) => {
  const g = kit.group(spot), red = '#d2483a'
  kit.disk(g, '#c9b48c', 0.6, 0.05, 0, 0, 0, 0.56, 30); kit.disk(g, '#8fc05a', 0.56, 0.05, 0, 0.03, 0, 0.53, 30)
  oak(kit, g, -0.3, -0.16, 0.62, 0.06, '#5f9444'); oak(kit, g, 0.02, -0.36, 0.44, 0.06, '#6b9f49')
  // The chains fly out, so it must be going round.
  const ride = kit.group(g, 0.22, 0.07, -0.04); kit.disk(ride, red, 0.13, 0.07, 0, 0, 0, 0.12, 16); kit.disk(ride, WHITE, 0.045, 0.56, 0, 0.06, 0, 0.04, 12)
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU, b = a + TAU / 24; kit.ball(ride, i % 2 ? GOLD : red, 0.028, Math.cos(a) * 0.27, 0.6, Math.sin(a) * 0.27); if (i % 2) continue; const x = Math.cos(b), z = Math.sin(b); kit.rod(ride, '#5a5f68', [x * 0.24, 0.59, z * 0.24], [x * 0.37, 0.36, z * 0.37], 0.006); kit.ball(ride, ['#3f7fc0', '#f2c23a', '#5a9a6c'][(i / 2) % 3], 0.036, x * 0.375, 0.35, z * 0.375) }
  kit.disk(ride, red, 0.28, 0.05, 0, 0.58, 0, 0.28, 24); kit.cone(ride, red, 0.28, 0.15, 0, 0.63, 0, 24); kit.ball(ride, GOLD, 0.035, 0, 0.8, 0)
  for (const z of [0.36, 0.42]) kit.rod(g, '#8a8f98', [-0.38, 0.085, z], [0.38, 0.085, z], 0.007)
  const tram = kit.group(g, -0.1, 0.085, 0.39); tram.scale.setScalar(0.95); oldTram(kit, tram)
}
export default landmark
