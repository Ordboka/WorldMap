import type { Landmark } from '@/engine/world'
import { birch } from '../models'
import { SHADE, SNOW } from '../ground'
import { puma, townHall } from './models'

// The brick town hall and the puma in the winter of the county map: their red is all the colour there is, and the birches are white to the last twig.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, SNOW, 0.54, 0.06, 0, 0, 0, 0.5, 26); kit.box(g, SHADE, 0.22, 0.008, 0.36, 0, 0.056, 0.28)
  const h = kit.group(g, 0, 0.055, -0.08); townHall(kit, h, SNOW).scale.setScalar(0.62)
  for (const [i, [x, z, s]] of [[-0.43, 0.08, 0.36], [0.43, 0.08, 0.38], [-0.36, 0.27, 0.31], [0.36, 0.26, 0.32], [-0.24, -0.36, 0.42], [0.26, -0.36, 0.44]].entries()) birch(kit, g, x, z, s, 0.05, i)
  const p = puma(kit, g); p.position.set(0, 0.06, 0.3); p.scale.setScalar(0.68); p.rotation.y = -0.4
}
export default landmark
