import type { Landmark } from '@/engine/world'

// The bridge, from one red hill with a cap to another.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, kit.water('#2f7a96', '#9ad0d8'), 0.55, 0.05, 0, 0, 0, 0.53, 28)
  for (const e of [-1, 1]) {
    kit.disk(g, '#b4705c', 0.17, 0.2, e * 0.5, 0, -0.06, 0.12, 7); kit.disk(g, '#5f8a4a', 0.125, 0.03, e * 0.5, 0.2, -0.06, 0.1, 7); for (const [x, z] of [[0, -0.04], [0.05, 0.03], [-0.05, 0.02]]) kit.cone(g, '#2c5f48', 0.045, 0.14, e * 0.5 + x, 0.22, -0.06 + z - 0.03, 6)
    for (const v of [-0.055, 0.055]) { kit.rod(g, '#f0efe8', [e * 0.27, 0.04, 0.06 + v * 1.3], [e * 0.27, 0.66, 0.06 + v], 0.018); kit.tube(g, '#ffffff', Array.from({ length: 7 }, (_, i): [number, number, number] => [e * 0.27 * (i / 6), 0.27 + 0.37 * (i / 6) ** 2, 0.06 + v]), 0.01); kit.rod(g, '#ffffff', [e * 0.27, 0.64, 0.06 + v], [e * 0.52, 0.24, 0.06 + v], 0.01) }
    for (const y of [0.36, 0.6]) kit.box(g, '#f0efe8', 0.026, 0.028, 0.12, e * 0.27, y, 0.06)
    for (let i = 1; i < 4; i++) for (const v of [-0.055, 0.055]) kit.rod(g, '#ffffff', [e * 0.27 * (i / 4), 0.22, 0.06 + v], [e * 0.27 * (i / 4), 0.27 + 0.37 * (i / 4) ** 2, 0.06 + v], 0.005)
  }
  kit.box(g, '#6f6e72', 1.0, 0.03, 0.13, 0, 0.21, 0.06); kit.box(g, '#dfe0da', 1.0, 0.022, 0.145, 0, 0.19, 0.06)
}
export default landmark
