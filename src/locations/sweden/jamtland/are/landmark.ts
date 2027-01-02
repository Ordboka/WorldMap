import type { Landmark } from '@/engine/world'
import { carriage } from './models'

// The mountain with its first snow, as in September, the slopes in the forest, and the red carriage on its way up.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#b9a860', 0.6, 0.06, 0, 0, 0, 0.57, 26); const top = 0.92, peak = (y: number) => 0.5 * (1 - (y / top) ** 0.8) + 0.02
  for (const [a, b, c] of [[0, 0.3, '#5f7d4c'], [0.3, 0.46, '#b9813c'], [0.46, 0.66, '#9a8f86'], [0.66, top, '#f4f7fa']] as const) kit.disk(g, c, peak(a), b - a, 0, 0.05 + a, -0.08, peak(b), 9)
  const c = carriage(kit, g); c.scale.setScalar(0.4); c.position.set(0.04, 0.2, 0.33); c.rotation.set(0, Math.PI / 2, 0.86, 'YXZ'); for (const s of [-0.03, 0.03]) kit.rod(g, '#59607a', [0.04 + s, 0.05, 0.47], [0.04 + s, 0.43, 0.14], 0.007)
  for (const [x, z, h] of [[-0.3, 0.32, 0.3], [-0.42, 0.14, 0.26], [0.33, 0.3, 0.28], [0.44, 0.1, 0.24], [-0.14, 0.42, 0.22]]) kit.spruce(g, x, z, h, 0.05)
}
export default landmark
