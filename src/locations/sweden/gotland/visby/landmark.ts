import type { Landmark } from '@/engine/world'
import { roof, stepped } from '../models'
import { LIME } from '../models'
import { hat, roses, stretch, tower } from './models'

// A bend of the wall with two towers, the white cathedral with its three black hats behind it, a stepped gable, and roses.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#b9b878', 0.56, 0.04, 0, 0, 0, 0.52, 26); kit.disk(g, '#d9ceb4', 0.4, 0.012, 0, 0.034, -0.05, 0.4, 22)
  const c = kit.group(g, 0.02, 0.04, -0.12); kit.box(c, LIME, 0.34, 0.2, 0.17, 0.04); roof(kit, c, '#b5583a', 0.35, 0.2, 0.12, 0.04, 0.2); for (let i = 0; i < 3; i++) kit.box(c, kit.window, 0.03, 0.09, 0.006, -0.05 + i * 0.09, 0.06, 0.087)
  kit.box(c, LIME, 0.15, 0.36, 0.15, -0.2, 0, 0); hat(kit, c, -0.2, 0.36, 0, 0.15); for (const s of [-1, 1]) { kit.disk(c, LIME, 0.045, 0.3, 0.24, 0, s * 0.09, 0.045, 8); hat(kit, c, 0.24, 0.3, s * 0.09, 0.085, 1.15) }
  stepped(kit, kit.group(g, 0, 0.04, 0), -0.24, 0.14, 0.13, 0.15, 0.15, 0.2, 1); stepped(kit, kit.group(g, 0, 0.04, 0), 0.25, 0.13, 0.12, 0.15, 0.13, -0.2, 2)
  const N = 9; for (let i = 0; i < N; i++) { const at = (k: number) => { const a = Math.PI * (0.98 - (0.96 * k) / N); return [Math.cos(a) * 0.45, Math.sin(a) * 0.4] }, [x, z] = at(i), [u, v] = at(i + 1), q = kit.group(g, x, 0.03, z); q.rotation.y = Math.atan2(-(v - z), u - x); stretch(kit, q, Math.hypot(u - x, v - z), 0.12, i); if (i === 2 || i === 6) { const o = kit.group(g, (x + u) / 2, 0.03, (z + v) / 2); o.rotation.y = q.rotation.y; tower(kit, o, 0.24, i, 0.12) } }
  for (const [i, [x, z]] of [[-0.2, 0.44], [0.06, 0.47], [0.27, 0.41]].entries()) roses(kit, g, x, 0.03, z, 0.1, i)
}
export default landmark
