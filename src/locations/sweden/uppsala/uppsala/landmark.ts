import type { Landmark } from '@/engine/world'
import { raft } from '../models'
import { castle, cathedral, gustavianum } from './models'

// The cathedral, the dome opposite and the castle on its hill, all on the same side of the river. It is spring out in the county, so a raft is on its way.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#7fb648', 0.6, 0.06, 0, 0, 0, 0.57, 28); const still = (o: ReturnType<typeof kit.group>) => o.traverse((q) => { q.userData.live = false })
  const c = cathedral(kit, g); c.position.set(0.02, 0.06, -0.14); c.rotation.y = -0.35; c.scale.setScalar(0.45); for (const h of c.hats) { h.dutch.removeFromParent(); h.plain.removeFromParent() }
  kit.lathe(g, '#8cc054', [[0.27, 0], [0.24, 0.05], [0.17, 0.085], [0, 0.09]], -0.27, 0.055, 0.24, 20); const s = castle(kit, g); s.position.set(-0.27, 0.142, 0.27); s.rotation.y = 0.25; s.scale.setScalar(0.185)
  const d = gustavianum(kit, g); d.position.set(-0.4, 0.06, -0.14); d.rotation.y = 0.5; d.scale.setScalar(0.27)
  kit.path(g, kit.water('#2f7598', '#9fd2dc'), [[0.47, -0.3], [0.36, -0.02], [0.27, 0.2], [0.16, 0.5]], 0.11, { y: 0.066 }); const r = raft(kit, g, 'dinghy'); r.position.set(0.25, 0.066, 0.24); r.scale.setScalar(0.32); r.rotation.y = -1.15
  for (const [x, z] of [[0.46, 0.08], [0.42, 0.24], [0.02, 0.42], [0.5, -0.12]]) { kit.disk(g, '#6b5a4a', 0.008, 0.05, x, 0.06, z); kit.ball(g, '#a4c45a', 0.038, x, 0.135, z) }
  still(c); still(s); still(d); still(r)
}
export default landmark
