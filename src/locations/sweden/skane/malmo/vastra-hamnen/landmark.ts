import type { Landmark } from '@/engine/world'

// The row of houses that takes the wind, a wooden deck to jump from, and a skateboarder's bowl behind it. The tower stands on the map of Malmö already.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#4f93b5', 0.56, 0.03, 0, 0, 0, 0.56, 36); kit.area(g, '#d5cdbd', [[-0.5, -0.12], [0.5, -0.12], [0.44, 0.33], [0.2, 0.51], [-0.2, 0.51], [-0.44, 0.33]], { y: 0.03, h: 0.05, soft: false })
  const row = (x: number, z: number, w: number, h: number, d: number, c: string, top: string, floors: number) => { kit.box(g, c, w, h, d, x, 0.08, z); kit.box(g, top, w * 0.96, 0.014, d * 0.94, x, 0.08 + h, z); for (let f = 0; f < floors; f++) for (const u of [-0.25, 0.25]) for (const s of [-1, 1]) kit.box(g, (f * 2 + u * 4 + x * 30) % 3 > 1 ? kit.windowOff : kit.window, w * 0.24, 0.032, 0.006, x + u * w, 0.105 + f * 0.062, z + s * d * 0.5) }
  for (const [i, c] of ['#f6f1e4', '#e9b98c', '#dfe6e2', '#f3d9a4', '#c96f4f', '#f7f5ee'].entries()) row(-0.35 + i * 0.14, -0.02, 0.138, [0.3, 0.34, 0.27, 0.36, 0.31, 0.28][i], 0.13, c, '#b7b0a2', 4)
  row(-0.28, 0.2, 0.13, 0.12, 0.11, '#e7c56f', '#8fa56c', 2); row(-0.1, 0.17, 0.11, 0.15, 0.1, '#a9c3c4', '#8fa56c', 2)
  // The deck on the sea side, with a ladder and somebody who has just let go.
  kit.box(g, '#c6c0b3', 0.5, 0.03, 0.06, -0.05, 0.05, -0.15); kit.box(g, '#b08d62', 0.5, 0.025, 0.12, -0.05, 0.035, -0.23)
  const q = kit.group(g, 0.18, 0.08, 0.24); kit.lathe(q, '#c9c6bd', [[0.2, 0], [0.16, 0.075], [0.14, 0.075], [0.125, 0.04], [0.08, 0.012], [0, 0.01]], 0, 0, 0, 26); kit.ring(q, '#3f7fb5', 0.14, 0.006, 0, 0.076, 0).rotation.x = Math.PI / 2; kit.disk(q, '#e58f7a', 0.07, 0.004, 0, 0.012, 0, 0.07, 20)
  const m = kit.person(q, 0.09, 0.06, 0.01, { coat: '#f2c230', trousers: '#39506e', size: 0.24, turn: 0.5 }); m.g.rotation.z = 0.5; m.g.userData.live = false; for (const a of [m.armL, m.armR, m.legL, m.legR, m.head]) a.userData.live = false; m.armL.rotation.z = -1.2; m.armR.rotation.z = 1.2; const b = kit.box(q, '#e0503c', 0.07, 0.006, 0.022, 0.09, 0.054, 0.01); b.rotation.z = 0.5
}
export default landmark
