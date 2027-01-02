import type { Landmark } from '@/engine/world'
import { cathedral, house, magnolia, university } from './models'

// The cathedral, the white house of the university with a magnolia by it, and a few houses, on a patch of cobbles.
const landmark: Landmark = (kit, g) => {
  const calm = <O extends { traverse(f: (o: { userData: Record<string, unknown> }) => void): void }>(o: O) => { o.traverse((q) => { q.userData.live = false }); return o }
  kit.disk(g, '#cbc5b8', 0.62, 0.035, 0, 0, 0, 0.6, 32)
  const c = calm(cathedral(kit, g).g); c.scale.setScalar(0.56); c.position.set(0.06, 0.035, 0.12); c.rotation.y = 0.35
  const u = calm(university(kit, g)); u.scale.setScalar(0.34); u.position.set(-0.3, 0.035, -0.26); u.rotation.y = 0.25
  for (const [x, z, h] of [[-0.03, -0.24, 0.24], [-0.5, -0.06, 0.2]]) magnolia(kit, g, x, z, 0.035, h, 1)
  for (const [x, z, w, wall, turn] of [[0.2, -0.36, 0.17, '#a4503c', 0.1], [0.38, -0.26, 0.15, '#e8c98a', -0.3], [0.51, -0.1, 0.14, '#c9806a', -0.9]] as const) house(kit, g, x, z, 0.035, w, 0.11, 0.12, turn, { wall, floors: 1 })
}
export default landmark
