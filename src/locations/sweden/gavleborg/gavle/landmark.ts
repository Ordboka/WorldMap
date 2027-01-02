import type { Landmark } from '@/engine/world'
import { cottage, goat, spruce } from '../models'
import { SNOW, church } from './models'

// The tower that leans, the houses that were saved, and the goat, all in the same snow.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, SNOW, 0.56, 0.05, 0, 0, 0, 0.53, 26); kit.disk(g, '#eaf1fa', 0.5, 0.012, 0, 0.045, 0, 0.48, 26)
  const c = church(kit, g); c.position.set(-0.08, 0.05, -0.2); c.scale.setScalar(0.52); c.tower.rotation.z = 0.12; c.traverse((o) => { o.userData.live = false })
  const b = goat(kit, g); b.scale.setScalar(0.27); b.position.set(-0.12, 0.055, 0.2); b.rotation.y = -0.4; b.userData.live = false
  cottage(kit, g, 'falu', 0.24, 0.16, { w: 0.13, d: 0.18, h: 0.11, y: 0.05, turn: 0.3, i: 1, chimney: true }); cottage(kit, g, 'falu', 0.38, 0.04, { w: 0.12, d: 0.17, h: 0.1, y: 0.05, turn: -0.5, i: 2, chimney: true, wall: '#e3b85c' })
  spruce(kit, g, 0.4, -0.22, 0.26, 0.05, 1); spruce(kit, g, -0.42, 0.06, 0.24, 0.05, 2)
}
export default landmark
