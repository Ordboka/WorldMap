import { TAU, dice } from '@/engine/ease'
import type { P2 } from '@/engine/kit'
import type { Landmark } from '@/engine/world'
import { COPPER, GRANITE, tram } from '../models'
import { rider } from './horse'

// The town in its zigzag moat, as on the old maps, with a king in the middle whose horse is far too big for it.
const landmark: Landmark = (kit, g) => {
  const star = (r: number, dent: number): P2[] => Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * TAU + 0.22, k = r * (i % 2 ? 1 - dent : 1); return [Math.cos(a) * k, Math.sin(a) * k] })
  kit.disk(g, '#8dbb4e', 0.56, 0.06, 0, -0.01, 0, 0.55, 32); kit.area(g, '#4f9cc4', star(0.55, 0.16), { y: 0.05, h: 0.012, soft: false }); kit.area(g, GRANITE, star(0.455, 0.19), { y: 0.05, h: 0.045, soft: false }); kit.area(g, '#d9ceb4', star(0.425, 0.19), { y: 0.05, h: 0.052, soft: false })
  const Y = 0.1, WALL = ['#e3b765', '#efe4cc', '#c9694a', '#d8c6a0', '#e0a070']
  for (let i = 0; i < 13; i++) { const a = (i / 15) * TAU + 2.2, r = 0.315, h = 0.1 + 0.05 * dice(i, 3), b = kit.group(g, Math.cos(a) * r, Y, Math.sin(a) * r); b.rotation.y = -a + Math.PI / 2; kit.box(b, WALL[i % 5], 0.115, h, 0.085); const roof = i % 4 === 1 ? COPPER : i % 3 ? '#a5543f' : '#4d525d'; kit.cut(b, roof, [[-0.05, 0], [0.05, 0], [0, 0.05]], 0.122, 0, h, 0).rotation.y += Math.PI / 2; for (const y of [0.3, 0.68]) for (const x of [-0.034, 0, 0.034]) for (const z of [-0.0435, 0.0435]) kit.box(b, '#3a4654', 0.016, 0.024, 0.002, x, h * y, z) }
  const plinth = kit.group(g, 0, Y, 0); plinth.rotation.y = -0.3; kit.box(plinth, GRANITE, 0.36, 0.025, 0.22); kit.box(plinth, '#9a948c', 0.3, 0.12, 0.155, 0, 0.025, 0); kit.box(plinth, GRANITE, 0.33, 0.016, 0.185, 0, 0.14, 0); const horse = rider(kit, plinth, '#6f9a86', '#517c6b'); horse.position.y = 0.155; horse.scale.setScalar(0.62); horse.traverse((o) => { o.userData.live = false })
  // A tram on its way out over the water.
  const way = kit.group(g, 0.25, Y, 0.36); way.rotation.y = 0.5; kit.box(way, '#b4aea2', 0.62, 0.012, 0.11, 0.02, -0.012, 0); for (const z of [-0.022, 0.022]) kit.box(way, '#e9e6dc', 0.6, 0.004, 0.006, 0.02, 0, z); [1, -1].forEach((n, i) => { const c = tram(kit, way, n as 1 | -1); c.position.set(0.1 - i * 0.2, 0.002, 0); c.scale.setScalar(0.5) })
}
export default landmark
