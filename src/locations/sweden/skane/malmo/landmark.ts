import type { Landmark } from '@/engine/world'
import { castle, house, petri, torso } from './models'

// The tower that turns, the red castle, the church, and a street of houses, on a patch of cobbles. Nothing here tells what month it is.
const landmark: Landmark = (kit, g) => {
  const calm = <O extends { traverse(f: (o: { userData: Record<string, unknown> }) => void): void }>(o: O) => { o.traverse((q) => { q.userData.live = false }); return o }
  kit.disk(g, '#cbc5b8', 0.6, 0.035, 0, 0, 0, 0.58, 32)
  const t = torso(kit, g, 0.33, false); t.g.position.set(-0.26, 0.035, -0.24); calm(t.g)
  const c = calm(castle(kit, g)); c.scale.setScalar(0.4); c.position.set(-0.16, 0.035, 0.24); c.rotation.y = -0.2
  const p = calm(petri(kit, g)); p.scale.setScalar(0.42); p.position.set(0.26, 0.035, -0.2); p.rotation.y = -0.2
  for (const [x, z, w, wall, turn] of [[0.28, 0.06, 0.17, '#e8c98a', -0.2], [0.42, 0.1, 0.14, '#a4503c', -0.2], [0.3, 0.26, 0.16, '#c9806a', 0.5], [0.16, 0.4, 0.15, '#e9dcc0', 0.2], [0.0, -0.4, 0.16, '#b8674a', 0.1]] as const) house(kit, g, x, z, 0.035, w, 0.11, 0.12, turn, { wall, floors: 1 })
}
export default landmark
