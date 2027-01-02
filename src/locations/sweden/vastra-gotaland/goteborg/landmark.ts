import type { Landmark } from '@/engine/world'
import { flag } from '../../shared'
import { fishChurch, gantry, governor, lipstick, tram } from './models'

// A quay with a tram on it, the fish church, the lipstick, a governor's house and the crane, all closer together than they have ever been.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#a8a198', 0.56, 0.06, 0, -0.01, 0, 0.55, 28); kit.disk(g, '#c9c2b3', 0.53, 0.012, 0, 0.045, 0, 0.53, 28); kit.box(g, '#8d9098', 0.98, 0.006, 0.12, 0, 0.056, 0.23); for (const z of [0.2, 0.26]) kit.box(g, '#d3d9dd', 0.98, 0.004, 0.008, 0, 0.061, z)
  const put = (o: { position: { set(x: number, y: number, z: number): unknown }; scale: { setScalar(k: number): unknown }; rotation: { y: number } }, x: number, z: number, k: number, turn = 0) => { o.position.set(x, 0.056, z); o.scale.setScalar(k); o.rotation.y = turn }
  put(lipstick(kit, g), -0.33, -0.1, 0.5, 0.25); const c = fishChurch(kit, g); put(c, 0.03, 0.0, 0.42, 0.55); put(gantry(kit, g), 0.16, -0.34, 0.42, 0.12); put(governor(kit, g, 0, 0.62, 0.26), 0.36, -0.04, 0.42, -0.35)
  for (const [i, x] of [0.13, -0.05, -0.23].entries()) { const t = tram(kit, g, i === 0 ? 1 : i === 2 ? -1 : 0); put(t, x, 0.23, 0.45); t.userData.live = false } c.doors.forEach((d) => (d.userData.live = false)); flag(kit, g, -0.4, 0.05, 0.33, 0.3)
}
export default landmark
