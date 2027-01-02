import type { Landmark } from '@/engine/world'
import { ALOFT, fort, opened, rig } from './models'

// The fortress on its rock, all of it, and somebody who has been waiting for this wind since Tuesday. In July, like the county.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#8fb95a', 0.66, 0.05, 0, 0, -0.04, 0.63, 28); const f = kit.group(g, 0, 0.09, -0.12); f.scale.setScalar(0.21); fort(kit, f, -0.2)
  const a = kit.group(f, -1.76, ALOFT, 0.42); opened(kit, a, 1.2, 0.34, 0.31, { small: true, n: 8, wall: '#efd9a0', roof: '#a8553c' }); const b = kit.group(f, 1.24, ALOFT, 0.12); opened(kit, b, 1.36, 0.52, 0.34, { n: 6 })
  kit.flag(g, 0.01, 0.34, -0.23, { h: 0.2, field: '#1267a8', edge: '#fbcb16', cross: '#fbcb16' })
  kit.disk(g, '#6fc0d4', 0.24, 0.012, 0.12, 0.045, 0.34, 0.23, 20).scale.z = 0.62; const r = rig(kit, g, '#f05a4a', '#ffe14a'); r.g.position.set(0.12, 0.062, 0.34); r.g.scale.setScalar(0.62); r.sail.rotation.x = -0.25; r.g.userData.live = false; r.sail.userData.live = false
}
export default landmark
