import type { Landmark } from '@/engine/world'
import { TAU } from '@/engine/ease'

// The palace in the People's Park, which has never been to Morocco, and a stall from the square in front of it.
const landmark: Landmark = (kit, g) => {
  const W = '#f4ead2', C = '#3f8f8a', R = '#c8553f'
  kit.disk(g, '#8fbf66', 0.56, 0.03, 0, 0, 0, 0.56, 36); kit.area(g, '#d8c9a4', [[-0.44, 0.02], [0.44, 0.02], [0.3, 0.42], [-0.3, 0.42]], { y: 0.03, h: 0.008, soft: false })
  const h = kit.group(g, 0, 0.03, -0.14); kit.box(h, W, 0.84, 0.17, 0.27); kit.box(h, R, 0.86, 0.016, 0.285, 0, 0.16, 0); kit.box(h, W, 0.34, 0.25, 0.31); kit.box(h, '#7a3f35', 0.08, 0.1, 0.01, 0, 0, 0.158)
  for (const [x, y, z] of [[-0.34, 0.06, 0.137], [-0.25, 0.06, 0.137], [0.25, 0.06, 0.137], [0.34, 0.06, 0.137], [-0.1, 0.13, 0.157], [0, 0.13, 0.157], [0.1, 0.13, 0.157]]) { kit.box(h, kit.window, 0.04, 0.045, 0.006, x, y, z); kit.disk(h, kit.window, 0.024, 0.006, x, y + 0.047, z - 0.003, 0.024, 12).rotation.x = TAU / 4 }
  for (const [x, z, r, y] of [[0, 0, 0.085, 0.33], [-0.175, 0.15, 0.043, 0.3], [0.175, 0.15, 0.043, 0.3], [-0.42, 0.12, 0.04, 0.22], [0.42, 0.12, 0.04, 0.22], [-0.42, -0.12, 0.04, 0.22], [0.42, -0.12, 0.04, 0.22]]) { kit.disk(h, W, r, y, x, 0, z, r, 12); kit.disk(h, R, r * 1.15, 0.014, x, y, z, r * 1.15, 12); kit.lathe(h, C, [[r * 0.8, 0], [r * 1.08, r * 0.5], [r * 0.9, r * 1.1], [r * 0.3, r * 1.7], [0, r * 2.2]], x, y + 0.014, z, 14); kit.ball(h, '#e2b04a', r * 0.18, x, y + 0.014 + r * 2.3, z) }
  const s = kit.group(g, -0.2, 0.036, 0.28); s.rotation.y = 0.3; kit.box(s, '#a9845c', 0.24, 0.07, 0.1); for (const x of [-0.11, 0.11]) for (const z of [-0.06, 0.06]) kit.rod(s, '#e9e2d2', [x, 0, z], [x, 0.19, z], 0.006); for (let i = 0; i < 6; i++) kit.box(s, i % 2 ? '#f3f1ea' : '#d9534a', 0.045, 0.012, 0.18, -0.1125 + i * 0.045, 0.19, 0).rotation.x = 0.18; for (let i = 0; i < 10; i++) kit.ball(s, ['#e0403a', '#f2a22c', '#6fae4a', '#f2d24a', '#8a4a7a'][i % 5], 0.017, -0.09 + (i % 5) * 0.045, 0.08, i < 5 ? -0.02 : 0.022)
  kit.tree(g, 0.34, 0.22, 0.22, 0.03, '#6f9a4d')
}
export default landmark
