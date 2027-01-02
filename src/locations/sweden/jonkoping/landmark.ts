import type { Landmark } from '@/engine/world'
import { polkagris } from './models'

// Three sticks of peppermint from Gränna, tied together.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#c9d4c2', 0.5, 0.07, 0, 0, 0, 0.45, 24)
  for (const [x, z, lean, turn, h] of [[-0.12, -0.05, 0.2, 0, 0.98], [0.13, -0.05, -0.22, 1, 0.92], [0, 0.09, 0.02, 2, 1.06]]) { const s = kit.group(g, x, 0.03, z); s.rotation.z = lean; polkagris(kit, s, 0.085, h, 2.6, turn) }
  const bow = kit.group(g, 0, 0.42, 0.17); kit.ball(bow, '#2f6b4f', 0.05); for (const s of [-1, 1]) { const w = kit.ball(bow, '#3a8260', 0.12, s * 0.12, 0.02, 0, 0.065, 0.03); w.rotation.z = s * 0.35; kit.rod(bow, '#2f6b4f', [0, 0, 0], [s * 0.09, -0.17, 0], 0.018) }
  const band = kit.ring(g, '#2f6b4f', 0.165, 0.025, 0, 0.42, 0.01); band.rotation.x = Math.PI / 2; band.scale.set(1.15, 1, 1)
}
export default landmark
