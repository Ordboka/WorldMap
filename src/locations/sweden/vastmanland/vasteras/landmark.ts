import type { Landmark } from '@/engine/world'
import { birch, cyclist } from '../models'
import { BRONZE, cathedral, skrapan } from './models'

// The spire that nobody trusted, the house that somebody ran down, and one of those who were on their way home. In July, like the county.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#93bf58', 0.6, 0.05, 0, 0, 0, 0.57, 28); kit.disk(g, '#d3c8b6', 0.3, 0.012, -0.02, 0.045, 0.24, 0.3, 24)
  const c = cathedral(kit, g); c.position.set(-0.06, 0.05, -0.14); c.scale.setScalar(0.46); const s = skrapan(kit, g); s.position.set(0.4, 0.05, -0.2); s.scale.setScalar(0.4)
  kit.box(g, '#8f6f68', 0.46, 0.07, 0.09, -0.02, 0.055, 0.26); const r = cyclist(kit, g, BRONZE, { bronze: BRONZE, moving: false }); r.position.set(-0.02, 0.128, 0.26); r.rotation.y = Math.PI; r.scale.setScalar(0.72); r.userData.live = false; const q = kit.ring(r, '#d8352c', 0.03, 0.013, 0, 0.318, 0); q.rotation.x = Math.PI / 2
  birch(kit, g, -0.46, 0.08, 0.3, 0.05); birch(kit, g, 0.42, 0.16, 0.27, 0.05); birch(kit, g, 0.16, -0.42, 0.28, 0.05)
}
export default landmark
