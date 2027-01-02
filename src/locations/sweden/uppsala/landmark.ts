import type { Landmark } from '@/engine/world'
import { bonfire, cathedral } from './models'

// The brick cathedral, on the evening when the plain around it is full of fires.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#7fb648', 0.56, 0.07, 0, 0, 0, 0.52, 24); const c = kit.group(g, 0.02, 0.07, -0.06); c.rotation.y = 0.5; c.scale.setScalar(0.84); cathedral(kit, c)
  bonfire(kit, g, 0.36, 0.07, 0.24, 0.2); bonfire(kit, g, -0.38, 0.07, 0.22, 0.16)
}
export default landmark
