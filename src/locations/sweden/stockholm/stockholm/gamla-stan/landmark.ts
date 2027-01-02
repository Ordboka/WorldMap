import type { Landmark } from '@/engine/world'
import { GOLD, WHITE } from '../models'

// The square: the red house and the green one with steps in their gables, and the well in front.
const landmark: Landmark = (kit, spot) => {
  const g = kit.group(spot); kit.disk(g, '#b9ad9a', 0.54, 0.06, 0, 0, 0.06, 0.5, 36)
  ;([[-0.31, '#d9a050', 0.25, 0.5], [0, '#b04a34', 0.33, 0.62], [0.31, '#7d9a72', 0.26, 0.48]] as const).forEach(([x, wall, w, h], i) => {
    const o = kit.group(g, x, 0.06, -0.14), up = w * 0.55, e = h / 4; kit.box(o, wall, w, h, 0.26)
    kit.cut(o, wall, [[-w / 2, 0], [w / 2, 0], [w / 2, up * 0.3], [w * 0.36, up * 0.3], [w * 0.36, up * 0.62], [w * 0.22, up * 0.62], [w * 0.22, up * 0.95], [w * 0.09, up * 0.95], [w * 0.09, up * 1.2], [-w * 0.09, up * 1.2], [-w * 0.09, up * 0.95], [-w * 0.22, up * 0.95], [-w * 0.22, up * 0.62], [-w * 0.36, up * 0.62], [-w * 0.36, up * 0.3], [-w / 2, up * 0.3]], 0.04, 0, h, 0.11)
    kit.cut(o, '#4f4a4c', [[-w / 2 - 0.008, 0], [w / 2 + 0.008, 0], [0, up * 0.9]], 0.22, 0, h, -0.03)
    for (let f = 0; f < 4; f++) for (let k = 0; k < 3; k++) { kit.box(o, kit.window, w * 0.17, e * 0.5, 0.27, ((k + 0.5) / 3 - 0.5) * w * 0.94, f * e + e * 0.26, 0); if (i === 1 && f) kit.box(o, WHITE, w * 0.06, e * 0.16, 0.275, ((k + 1) / 3 - 0.5) * w * 0.94 - (k === 2 ? 0.01 : 0), f * e + e * 0.4, 0) }
    kit.box(o, GOLD, w * 0.24, 0.015, 0.285, 0, e * 1.02, 0)
  })
  const w = kit.group(g, 0.12, 0.06, 0.27), stone = '#e0d8c6', grey = '#a39b8c'; kit.disk(w, grey, 0.13, 0.02, 0, 0, 0, 0.13, 8); kit.disk(w, stone, 0.085, 0.14, 0, 0.02, 0, 0.08, 8); kit.disk(w, grey, 0.097, 0.016, 0, 0.16, 0, 0.092, 8); kit.disk(w, stone, 0.045, 0.06, 0, 0.175, 0); kit.lathe(w, grey, [[0.015, 0], [0.012, 0.02], [0.032, 0.05], [0.028, 0.07], [0, 0.1]], 0, 0.235, 0, 10)
}
export default landmark
