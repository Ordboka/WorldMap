import type { Landmark } from '@/engine/world'
import { flag } from '../../shared'
import { castle, oak } from '../models'
import { cathedral, house, nyckel } from './models'

// The castle that stayed, the town that moved a little way off, and the ship between them. The oaks are in their October coat, because that is what they wear on the map.
const landmark: Landmark = (kit, g) => {
  const calm = <O extends { traverse(f: (o: { userData: Record<string, unknown> }) => void): void }>(o: O) => { o.traverse((q) => { q.userData.live = false }); return o }
  kit.disk(g, '#5f9fb4', 0.66, 0.02, 0, 0, 0, 0.66, 36); kit.disk(g, '#b9b2a1', 0.42, 0.05, -0.2, 0, 0.12, 0.39, 28); kit.disk(g, '#9aa85a', 0.38, 0.012, -0.2, 0.05, 0.12, 0.375, 28)
  const c = castle(kit, g, 0.52, '#f0e2bd'); c.position.set(-0.2, 0.06, 0.08); flag(kit, g, -0.42, 0.06, 0.36, 0.3)
  kit.disk(g, '#b9b2a1', 0.27, 0.05, 0.34, 0, -0.26, 0.255, 24); kit.disk(g, '#cbc3b0', 0.245, 0.01, 0.34, 0.05, -0.26, 0.245, 24)
  const d = calm(cathedral(kit, g)); d.scale.setScalar(0.24); d.position.set(0.34, 0.058, -0.3)
  for (const [x, z, wall, turn] of [[0.2, -0.14, '#e9a878', 0], [0.33, -0.12, '#f0d08a', 0], [0.46, -0.14, '#d98a66', 0]] as const) house(kit, g, x, z, 0.055, 0.115, 0.09, 0.11, turn, { wall, floors: 1 })
  const s = calm(nyckel(kit, g, true).g); s.scale.setScalar(0.27); s.position.set(0.36, 0.035, 0.24); s.rotation.y = 0.5
  oak(kit, g, -0.52, 0.02, 0.055, 0.13, 0); oak(kit, g, -0.04, 0.42, 0.055, 0.12, 4); oak(kit, g, 0.54, -0.3, 0.055, 0.12, 1)
}
export default landmark
