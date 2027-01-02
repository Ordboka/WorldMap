import type { Landmark } from '@/engine/world'
import { gable, pile } from './land'

// A corner of the old town with its canal: a brick house with stairs for a gable, its neighbours, a bridge, and a table with something red on it.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#4f93b5', 0.56, 0.03, 0, 0, 0, 0.56, 36); kit.disk(g, '#cfc6b4', 0.43, 0.06, 0, 0.02, -0.03, 0.43, 32)
  const s = pile(kit), house = (x: number, z: number, w: number, d: number, h: number, wall: string, top: string, step: boolean) => { const r = [[x + w / 2, z - d / 2], [x + w / 2, z + d / 2], [x - w / 2, z + d / 2], [x - w / 2, z - d / 2]] as [number, number][]; s.walls(wall, [...r], 0.08, h); gable(s, r, 0.08 + h, w * 0.75, wall, top, step) }
  house(0, -0.12, 0.26, 0.32, 0.26, '#a9543c', '#b5573e', true); house(-0.23, -0.1, 0.18, 0.28, 0.18, '#e9cf96', '#a94f3a', true); house(0.22, -0.1, 0.17, 0.28, 0.2, '#f1e6cc', '#bf6547', false); s.done(g)
  for (const [x, w, n, f, z] of [[0, 0.26, 3, 3, 0.043], [-0.23, 0.18, 2, 2, 0.043], [0.22, 0.17, 2, 2, 0.043]]) for (let i = 0; i < n; i++) for (let k = 0; k < f; k++) if (k || i !== 1) kit.box(g, (i + k) % 3 ? kit.window : kit.windowOff, 0.038, 0.05, 0.008, x + ((i + 0.5) / n - 0.5) * w * 0.9, 0.11 + k * 0.08, z); kit.box(g, '#3f2c20', 0.05, 0.07, 0.01, 0, 0.08, 0.043)
  kit.box(g, '#a59d90', 0.1, 0.03, 0.2, 0.2, 0.06, 0.43); for (const x of [0.15, 0.25]) kit.box(g, '#8d8478', 0.014, 0.035, 0.2, x, 0.085, 0.43)
  kit.box(g, '#fbf8ef', 0.24, 0.01, 0.07, -0.12, 0.125, 0.22); for (const x of [-0.21, -0.03]) kit.box(g, '#8a6a4c', 0.014, 0.045, 0.05, x, 0.08, 0.22); for (let i = 0; i < 6; i++) kit.ball(g, '#d8402c', 0.016, -0.21 + i * 0.036, 0.141, 0.22 + (i % 2 ? 0.012 : -0.012), 0.009, 0.011)
}
export default landmark
