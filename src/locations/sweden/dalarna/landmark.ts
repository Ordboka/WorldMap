import type { Landmark } from '@/engine/world'
import { dalaHorse } from './models'

// The horse, on a hill of its own.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#8bab52', 0.52, 0.07, 0, 0, 0, 0.47, 24)
  const h = dalaHorse(kit, g, 0.95); h.position.y = 0.07; h.rotation.y = 0.25
}
export default landmark
