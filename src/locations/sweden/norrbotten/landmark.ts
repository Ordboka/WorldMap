import type { Landmark } from '@/engine/world'
import { kirunaChurch, trailers } from './models'

// The church of Kiruna, on its way.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#eaf1f5', 0.56, 0.06, 0, 0, 0, 0.52, 24); kit.box(g, '#8f949b', 1.06, 0.012, 0.62, 0, 0.06, 0)
  trailers(kit, g).position.y = 0.07; const c = kirunaChurch(kit, g, 0.98); c.position.y = 0.2
}
export default landmark
