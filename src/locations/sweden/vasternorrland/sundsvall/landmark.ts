import type { Landmark } from '@/engine/world'
import { birch, dragon, palace } from '../models'

// Two palaces that do not agree about towers, a square, and the dragons. On the roof one that is on duty.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#8a9a5e', 0.56, 0.04, 0, 0, 0, 0.52, 26); kit.box(g, '#d3c4a4', 0.62, 0.012, 0.34, 0, 0.036, 0.2); for (let i = 0; i < 4; i++) kit.box(g, '#b9a988', 0.62, 0.003, 0.012, 0, 0.047, 0.08 + i * 0.08)
  const a = kit.group(g, -0.2, 0.036, -0.14), b = kit.group(g, 0.19, 0.036, -0.14); palace(kit, a, '#e3b866', { w: 0.36, d: 0.26, h: 0.33, floors: 3, roof: '#454d5c', towers: [-1], dome: true }); palace(kit, b, '#bb6a4e', { w: 0.36, d: 0.26, h: 0.4, floors: 4, roof: '#454d5c', towers: [1] })
  const guard = dragon(kit, g, '#e8b030', '#fff0c4', '#d8702f'); guard.position.set(0, 0.46, -0.12); guard.scale.setScalar(0.4); guard.rotation.y = 0.2; guard.userData.live = false; kit.box(g, '#d8ccb6', 0.1, 0.1, 0.12, 0, 0.37, -0.12)
  const friend = dragon(kit, g, '#4aa3df', '#fff0c4', '#ff7a4a'); friend.position.set(0.12, 0.048, 0.24); friend.scale.setScalar(0.42); friend.rotation.y = -0.35; friend.userData.live = false
  for (const [i, [x, z]] of [[-0.4, 0.14], [0.42, 0.12], [-0.33, 0.32]].entries()) birch(kit, g, x, 0.036, z, 0.2 + 0.02 * i, i)
}
export default landmark
