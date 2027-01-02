import type { Landmark } from '@/engine/world'

// Lapporten, the U between two mountains, with gold birches in front of it.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#b98a3c', 0.56, 0.05, 0, 0, 0, 0.52, 24)
  // One skyline, cut out in three slices: rock, a darker foot, snow on the tops.
  const line: [number, number][] = [[-0.52, 0], [-0.47, 0.16], [-0.36, 0.4], [-0.27, 0.47], [-0.2, 0.36], [-0.14, 0.24], [-0.07, 0.175], [0, 0.16], [0.07, 0.18], [0.13, 0.26], [0.19, 0.42], [0.26, 0.56], [0.36, 0.5], [0.45, 0.24], [0.52, 0]]
  kit.cut(g, '#7d7a80', line, 0.26, 0, 0.05, -0.14); kit.cut(g, '#a2623c', line.map(([x, y]): [number, number] => [x * 0.99, Math.min(y, 0.11 + 0.32 * Math.abs(x) * (y > 0.17 ? 1 : 0.4)) * 0.8]), 0.36, 0, 0.05, -0.12)
  kit.cut(g, '#f6f9fb', [[-0.36, 0.4], [-0.27, 0.485], [-0.2, 0.37], [-0.24, 0.39], [-0.28, 0.36], [-0.32, 0.39]], 0.275, 0, 0.05, -0.14); kit.cut(g, '#f6f9fb', [[0.195, 0.43], [0.26, 0.575], [0.365, 0.51], [0.39, 0.4], [0.33, 0.44], [0.28, 0.4], [0.24, 0.44]], 0.275, 0, 0.05, -0.14)
  kit.area(g, '#3f86ad', [[-0.4, 0.2], [0, 0.16], [0.4, 0.22], [0.3, 0.42], [0, 0.5], [-0.32, 0.4]], { y: 0.05, h: 0.012 })
  for (const [x, z, h, c] of [[-0.42, 0.14, 0.2, '#e2a92c'], [-0.25, 0.1, 0.17, '#efc244'], [0.2, 0.1, 0.2, '#d98a24'], [0.41, 0.13, 0.17, '#e6b437'], [0.03, 0.09, 0.16, '#e2a92c']] as const) { kit.disk(g, '#eee9df', 0.01, h, x, 0.05, z, 0.008, 5); kit.ball(g, c, 0.062, x, 0.05 + h, z, 0.075) }
}
export default landmark
