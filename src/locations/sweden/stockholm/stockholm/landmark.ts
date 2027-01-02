import type { Landmark } from '@/engine/world'
import { chapman, cityHall, german, old } from './models'

// The whole city on two rocks: the tower with the three crowns, and the old town leaning on itself. A white ship lies in between.
const landmark: Landmark = (kit, spot) => {
  const g = kit.group(spot); g.scale.setScalar(1.12)
  const quay = '#cdbfa6', at = (o: ReturnType<typeof kit.group>, x: number, z: number, s: number, turn = 0) => { o.position.set(x, 0.07, z); o.scale.setScalar(s); o.rotation.y = turn; o.userData.live = false; return o }
  kit.area(g, quay, [[-0.72, -0.2], [-0.4, -0.34], [-0.06, -0.24], [-0.02, 0.02], [-0.3, 0.14], [-0.68, 0.08]], { h: 0.07 }); kit.area(g, quay, [[0.02, -0.34], [0.42, -0.4], [0.7, -0.16], [0.66, 0.2], [0.36, 0.38], [0.04, 0.2]], { h: 0.07 })
  at(cityHall(kit, g), -0.37, -0.09, 0.32); at(german(kit, g), 0.33, -0.06, 0.42)
  const walls = ['#e3a64a', '#c9683f', '#eebf62', '#d98a4a', '#b95a3c', '#f0cf8a'], spots = [[0.14, -0.22], [0.31, -0.27], [0.47, -0.22], [0.12, -0.04], [0.56, -0.06], [0.14, 0.13], [0.3, 0.17], [0.46, 0.13], [0.6, 0.09], [0.38, 0.29]]; spots.forEach(([x, z], i) => at(old(kit, g, walls[i % 6], i % 3 ? '#5a5550' : '#a35a40', 0.3, 0.4 + 0.1 * (i % 3), 0.27, i), x, z, 0.46, 0.1 * (i % 3 - 1)))
  at(chapman(kit, g), -0.2, 0.34, 0.26, 0.12).position.y = 0.01; kit.tree(g, -0.64, 0.0, 0.13, 0.07, '#7fae54'); kit.tree(g, -0.08, -0.13, 0.12, 0.07, '#8ab55c')
}
export default landmark
