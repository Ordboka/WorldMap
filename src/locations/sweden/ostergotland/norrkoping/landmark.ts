import type { Landmark } from '@/engine/world'
import { tram } from '../models'
import { cactus, cascade, flatIron, mill, stack } from './models'

// The iron and the mills over the fall, and the tram that goes past all of it.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#c8bb9c', 0.6, 0.06, 0, 0, 0, 0.57, 28); kit.box(g, '#b7a88c', 0.74, 0.2, 0.44, 0, 0.03, -0.18); kit.box(g, kit.water('#2b6f8f', '#9fd2d8'), 0.3, 0.012, 0.44, 0, 0.226, -0.176); kit.box(g, kit.water('#2b6f8f', '#9fd2d8'), 0.42, 0.012, 0.16, 0, 0.056, 0.13)
  const c = cascade(kit, g, 0.3, 0.232, 0.065, 0.05); c.g.position.set(0, 0, 0.05); c.g.traverse((o) => { o.userData.live = false })
  const house = flatIron(kit, g); house.scale.setScalar(0.44); house.position.set(0, 0.2, -0.2); house.userData.live = false
  const left = mill(kit, g, '#b35f47', [[-0.36, -0.36], [-0.18, -0.36], [-0.18, 0.02], [-0.36, 0.02]], 0.26, 3, { roof: '#565a63', rise: 0.07 }); left.position.y = 0.2; const right = mill(kit, g, '#eec25f', [[0.18, -0.36], [0.36, -0.36], [0.36, 0.02], [0.18, 0.02]], 0.32, 4, { rise: 0.07 }); right.position.y = 0.2
  stack(kit, g, 0.62, 0.032).position.set(-0.42, 0.05, -0.16)
  kit.box(g, '#8f8a84', 0.98, 0.012, 0.11, 0, 0.056, 0.3); for (const z of [-0.022, 0.022]) kit.box(g, '#dfe3e4', 0.98, 0.006, 0.008, 0, 0.068, 0.3 + z); const t = tram(kit, g); t.name = ''; t.scale.setScalar(0.62); t.position.set(-0.14, 0.066, 0.3); t.userData.live = false
  cactus(kit, g, 0.17, 1).position.set(0.38, 0.06, 0.2); cactus(kit, g, 0.12, 2).position.set(-0.4, 0.06, 0.2)
}
export default landmark
