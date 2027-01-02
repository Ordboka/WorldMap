import type { Landmark } from '@/engine/world'
import { SLATE, WHITE } from '../models'
import { home } from '../../../shared'

// A cliff with red cottages on it, stairs up, and the big toothbrush that says good night to the town.
const landmark: Landmark = (kit, spot) => {
  const g = kit.group(spot), rock = ['#9a8f8c', '#8b807e', '#a59a95']
  ;([[-0.27, 0.34, 0.4, 0.42], [0.02, 0.42, 0.42, 0.46], [0.3, 0.3, 0.36, 0.4]] as const).forEach(([x, h, w, d], i) => { const o = kit.box(g, rock[i], w, h, d, x, 0, -0.06); o.rotation.y = [0.2, -0.12, 0.3][i] })
  kit.disk(g, '#8fbd5c', 0.5, 0.03, 0, 0, 0, 0.47, 30)
  home(kit, g, 'falu', -0.27, -0.02, { w: 0.22, d: 0.26, h: 0.15, y: 0.33, turn: 0.25, i: 1, chimney: true })
  home(kit, g, 'ochre', 0.3, 0, { w: 0.2, d: 0.24, h: 0.14, y: 0.29, turn: -0.3, i: 2, chimney: true })
  for (let i = 0; i < 8; i++) kit.box(g, '#b98a55', 0.11, 0.018, 0.05, 0.03, 0.03 + i * 0.05, 0.42 - i * 0.032)
  for (const s of [-1, 1]) kit.rod(g, '#7a5a3a', [0.03 + s * 0.06, 0.1, 0.43], [0.03 + s * 0.06, 0.5, 0.19], 0.008)
  const sign = kit.group(g, 0.02, 0.44, -0.12); for (const s of [-0.24, 0.24]) kit.rod(sign, '#4a4f58', [s, 0, 0], [s, 0.34, 0], 0.014)
  kit.rod(sign, kit.glow('#ff6a50', '#e0503c'), [-0.36, 0.4, 0], [0.34, 0.4, 0], 0.03); for (let i = 0; i < 5; i++) kit.box(sign, kit.glow('#ffffff', WHITE), 0.03, 0.085, 0.04, 0.15 + i * 0.042, 0.42, 0)
  kit.box(sign, SLATE, 0.5, 0.02, 0.05, 0, 0.3, 0)
}
export default landmark
