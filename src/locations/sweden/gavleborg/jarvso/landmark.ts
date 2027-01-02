import type { Landmark } from '@/engine/world'

// The church that has no room to turn around, on its island in the ice, with the lights on for Christmas.
const landmark: Landmark = (kit, g) => {
  const snow = '#dbe6f6', wall = '#f7f3e8', slate = '#4a4a55', warm = kit.lit('#ffcf7a')
  kit.ball(g, '#9dbbd8', 0.62, 0, 0, 0, 0.035, 0.5); kit.ball(g, '#8b7f7c', 0.5, 0, 0.0, 0, 0.1, 0.27); kit.ball(g, snow, 0.47, 0, 0.03, 0, 0.1, 0.25)
  const h = kit.group(g, 0.08, 0.11, 0); kit.box(h, wall, 0.56, 0.2, 0.26); for (const s of [-1, 1]) { const r = kit.box(h, snow, 0.6, 0.03, 0.18, 0, 0.225, s * 0.07); r.rotation.x = s * 0.45; for (let i = 0; i < 4; i++) kit.box(h, warm, 0.045, 0.11, 0.012, -0.19 + i * 0.13, 0.05, s * 0.13) }
  const e = kit.group(h, 0.28, 0.2, 0); e.rotation.y = Math.PI / 2; kit.cut(e, wall, [[-0.13, 0], [0.13, 0], [0, 0.065]], 0.02); kit.box(e, '#8a4436', 0.07, 0.12, 0.02, 0, -0.2, 0.005)
  const t = kit.group(g, -0.29, 0.11, 0); kit.box(t, wall, 0.17, 0.46, 0.17); kit.box(t, slate, 0.2, 0.025, 0.2, 0, 0.46, 0); for (let i = 0; i < 4; i++) { const f = kit.group(t); f.rotation.y = (i * Math.PI) / 2; kit.box(f, warm, 0.045, 0.1, 0.01, 0, 0.3, 0.085) }
  const cap = kit.lathe(t, slate, [[0.135, 0], [0.13, 0.05], [0.08, 0.11], [0, 0.12]], 0, 0.48, 0, 4); cap.rotation.y = Math.PI / 4; kit.ball(t, snow, 0.075, 0, 0.58, 0, 0.03); kit.box(t, '#39332c', 0.07, 0.1, 0.07, 0, 0.59, 0); const hat = kit.lathe(t, '#6f8f7c', [[0.07, 0], [0.055, 0.04], [0, 0.06]], 0, 0.69, 0, 4); hat.rotation.y = Math.PI / 4; kit.box(t, '#e3b95a', 0.012, 0.09, 0.012, 0, 0.75, 0); kit.box(t, '#e3b95a', 0.05, 0.012, 0.012, 0, 0.8, 0)
  for (const [x, z, s] of [[0.42, 0.13, 0.24], [-0.43, 0.08, 0.22], [0.3, -0.19, 0.26], [-0.14, -0.2, 0.22], [0.02, 0.21, 0.17]]) { kit.spruce(g, x, z, s, 0.07); kit.cone(g, snow, s * 0.17, s * 0.3, x, 0.09 + s * 0.78, z, 7) }
}
export default landmark
