import type { Landmark } from '@/engine/world'

// A red mountain with a slice missing, straight out of the sea, a lighthouse on its rock, and a sail.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#3a8aa6', 0.56, 0.05, 0, 0, 0, 0.52, 24)
  const half = (s: number): [number, number][] => [[s * 0.04, 0], [s * 0.05, 0.6], [s * 0.13, 0.63], [s * 0.22, 0.55], [s * 0.29, 0.3], [s * 0.35, 0.12], [s * 0.37, 0]]
  for (const [s, c, d] of [[-1, '#b9614b', '#c7745b'], [1, '#a75240', '#b9614b']] as const) { kit.cut(g, c, half(s), 0.26, -0.03, 0.05, -0.2); kit.cut(g, d, half(s).map(([x, y]): [number, number] => [x, y * 0.62]), 0.4, -0.03, 0.05, -0.18) }
  kit.box(g, '#3a2a28', 0.1, 0.36, 0.06, -0.03, 0.05, -0.28)
  for (const [x, y, z, h] of [[-0.12, 0.67, -0.22, 0.2], [-0.2, 0.62, -0.12, 0.17], [0.07, 0.67, -0.14, 0.2], [0.15, 0.62, -0.24, 0.18], [-0.29, 0.38, -0.2, 0.17], [0.24, 0.36, -0.16, 0.17], [-0.3, 0.15, -0.02, 0.15]] as const) kit.spruce(g, x, z, h, y - 0.02, { color: '#2b5b47' })
  kit.disk(g, '#b9614b', 0.12, 0.14, 0.3, 0.05, 0.2, 0.09, 7); kit.disk(g, '#fbfaf4', 0.04, 0.25, 0.32, 0.19, 0.19, 0.032, 12); kit.disk(g, kit.glow('#fff1b8', '#dff0f2', 1.6), 0.026, 0.045, 0.32, 0.44, 0.19, 0.026, 8); kit.cone(g, '#8f3529', 0.04, 0.045, 0.32, 0.485, 0.19, 10); kit.box(g, '#8f3529', 0.1, 0.07, 0.07, 0.25, 0.19, 0.21)
  const b = kit.group(g, -0.16, 0.05, 0.3); b.rotation.y = 0.3; b.scale.setScalar(0.3); kit.area(b, '#ffffff', [[-0.5, -0.1], [0.1, -0.13], [0.5, 0], [0.1, 0.13], [-0.5, 0.1]], { y: 0, h: 0.12, soft: false }); kit.rod(b, '#e8e4da', [0.06, 0.1, 0], [0.06, 1.1, 0], 0.02); kit.cut(b, '#ffffff', [[0.03, 0.2], [-0.45, 0.22], [0.03, 1.05]], 0.02); kit.cut(b, '#ffffff', [[0.09, 0.2], [0.46, 0.15], [0.09, 0.9]], 0.02)
}
export default landmark
