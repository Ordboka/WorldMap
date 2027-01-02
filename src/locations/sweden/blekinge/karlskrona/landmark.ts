import type { Landmark } from '@/engine/world'
import { cherry, warship } from '../models'
import { belfry, fredrik } from './models'

// The town on its island in the first week of May: Fredrik's church, the clock of the shipyard, a few houses, and a ship of the line that has come in for a new mast. The snow it keeps to itself.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, kit.water('#2f86a8', '#a5dfe0'), 0.6, 0.05, 0, 0, 0, 0.6, 30); kit.disk(g, '#b3aca2', 0.5, 0.05, 0, 0.03, -0.1, 0.48, 22); kit.disk(g, '#9ccb62', 0.46, 0.014, 0, 0.08, -0.1, 0.45, 22)
  const may = (o: { position: { set(x: number, y: number, z: number): unknown }; rotation: { y: number }; scale: { setScalar(k: number): unknown } }, x: number, z: number, turn: number, k: number) => { o.position.set(x, 0.092, z); o.rotation.y = turn; o.scale.setScalar(k) }
  may(fredrik(kit, g, '#66707a'), 0.12, -0.24, -0.35, 0.44); may(belfry(kit, g, '#66707a'), -0.2, -0.14, 0.2, 0.42)
  for (const [x, z, h, i] of [[-0.36, -0.26, 0.2, 0], [0.38, -0.12, 0.2, 1], [-0.05, -0.46, 0.2, 2], [0.02, 0.08, 0.16, 3]] as const) cherry(kit, g, x, z, 0.09, h, i)
  const s = warship(kit, g, 0.56, false, -0.5).g; s.position.set(-0.02, 0.06, 0.42); s.rotation.y = 0.12
}
export default landmark
