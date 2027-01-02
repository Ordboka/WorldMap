import type { Landmark } from '@/engine/world'
import { icebreaker } from './models'

// An icebreaker, asleep in green water.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, kit.water('#4d8a9f', '#cfeaf0'), 0.6, 0.05, 0, 0, 0, 0.6, 28)
  const s = icebreaker(kit, g); s.scale.setScalar(0.5); s.position.y = 0.1; s.rotation.y = 0.35
}
export default landmark
