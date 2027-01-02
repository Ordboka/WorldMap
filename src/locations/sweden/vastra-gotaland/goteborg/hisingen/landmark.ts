import type { Landmark } from '@/engine/world'
import { TAU } from '@/engine/ease'
import { hull, house } from './stage'

// A ship on its slip, dressed for the day, and behind it the red cog that stands there now.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#8a8f7a', 0.56, 0.06, 0, -0.01, 0, 0.55, 28); kit.disk(g, '#c9c2b4', 0.53, 0.012, 0, 0.045, 0, 0.53, 28);
  const slip = kit.group(g, 0.02, 0.06, 0.17); slip.rotation.y = -0.25; kit.cut(slip, '#9d978d', [[-0.46, 0], [0.46, 0], [0.46, 0.02], [-0.46, 0.12]], 0.3, 0, 0, -0.15); const ship = kit.group(slip, 0, 0.075, 0); ship.rotation.z = -0.108; ship.rotation.y = 0; const body = kit.group(ship); body.rotation.y = Math.PI; hull(kit, body, '#26303c', 0.86, 0.24, 0.23); const top = kit.group(body, 0, 0.2, 0); top.scale.setScalar(0.62); house(kit, top, 0, 0.04, 0.3, 2, '#d8382c')
  for (const x of [-0.34, 0.34]) kit.rod(body, '#f0b23a', [x, 0.23, 0], [x, 0.47, 0], 0.01); for (let i = 0; i < 8; i++) kit.cut(body, ['#ffc53d', '#2f6fa8', '#d8382c'][i % 3], [[-0.026, 0], [0.026, 0], [0, -0.055]], 0.008, -0.3 + i * 0.086, 0.465 - 0.03 * Math.sin((i / 7) * Math.PI), 0); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) kit.rod(slip, '#b98a5c', [-0.3 + i * 0.2, 0.02, s * 0.19], [-0.3 + i * 0.2, 0.2, s * 0.12], 0.012)
  const cog = kit.group(g, -0.2, 0.05, -0.27), REDS = ['#c8352c', '#a82a2a', '#d84a38', '#e0654a']; for (let f = 0; f < 4; f++) { const r = 0.125 + f * 0.014; kit.disk(cog, kit.window, r, 0.13, 0, f * 0.135, 0, r, 20); kit.disk(cog, '#7a2024', r + 0.012, 0.014, 0, f * 0.135 + 0.125, 0, r + 0.014, 20); for (let i = 0; i < 12; i++) { const q = kit.group(cog, 0, f * 0.135, 0); q.rotation.y = ((i + (f % 2) / 2) * TAU) / 12; kit.cut(q, i % 6 === 2 ? '#5f9a6a' : REDS[(i * 3 + f) % 4], [[-0.034, 0], [0.034, 0], [0, 0.125]], 0.014, 0, 0, r - 0.002) } } kit.disk(cog, '#d5dade', 0.19, 0.012, 0, 0.54, 0, 0.19, 20)
  for (const [x, z, s] of [[0.16, -0.36, 1], [0.34, -0.24, 0.85]] as const) { kit.rod(g, '#7a5236', [x, 0.05, z], [x, 0.05 + 0.13 * s, z], 0.016); kit.ball(g, '#6aa54a', 0.085 * s, x, 0.05 + 0.2 * s, z, 0.095 * s) }
}
export default landmark
