// What stands still and has no story of its own: the tall houses, the water tower, the small things in the parks, and the trees.
import { TAU, dice } from '@/engine/ease'
import type { P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { leafy } from '../models'
import { G, R, lay, park, taken } from './land'

export function town(world: World3D) {
  const { kit, root } = world; lay(kit, root)
  const tower = (x: number, z: number, w: number, d: number, h: number, turn: number, c: string, n: number) => { const g = kit.group(root, x, G, z); g.rotation.y = turn; kit.box(g, c, w, h, d); kit.box(g, '#8b9197', w * 0.5, 0.06, d * 0.5, 0, h, 0); for (let f = 0; f < n; f++) for (const s of [-1, 1]) { const y = ((f + 0.35) * h) / n; kit.box(g, dice(f, x + s) > 0.5 ? kit.window : kit.windowOff, w * 0.88, (h / n) * 0.45, 0.006, 0, y, s * (d / 2 + 0.003)); kit.box(g, dice(f, z + s) > 0.5 ? kit.window : kit.windowOff, 0.006, (h / n) * 0.45, d * 0.84, s * (w / 2 + 0.003), y, 0) } }
  tower(-14.94, -14.93, 0.62, 0.26, 1.5, 0.1, '#e8e4da', 16); tower(1.46, -11.45, 0.55, 0.28, 1.3, 0.15, '#5f6e7a', 14)
  // ---------- the water tower of Södervärn: a drum on legs of brick ----------
  { const g = kit.group(root, 11.82, G, 3.43); kit.disk(g, '#b0694c', 0.17, 0.62, 0, 0, 0, 0.15, 16); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; kit.box(g, '#9a5840', 0.03, 0.62, 0.03, Math.cos(a) * 0.165, 0, Math.sin(a) * 0.165) } kit.disk(g, '#c98a66', 0.23, 0.2, 0, 0.62, 0, 0.23, 20); kit.cone(g, '#6fa593', 0.25, 0.15, 0, 0.82, 0, 20); kit.ball(g, '#e2b04a', 0.016, 0, 0.98, 0) }
  // ---------- Far i hatten, a wooden restaurant with lamps in the trees, and the stage for children ----------
  { const g = kit.group(root, 14.34, G, -4.68); kit.box(g, '#d9534a', 0.42, 0.13, 0.26); kit.cone(g, '#8f3a32', 0.34, 0.14, 0, 0.13, 0, 4).rotation.y = TAU / 8; for (let i = 0; i < 4; i++) kit.box(g, kit.window, 0.06, 0.06, 0.006, -0.15 + i * 0.1, 0.04, 0.132) }
  { const g = kit.group(root, 14.75, G, -3.78); kit.disk(g, '#c98a5a', 0.2, 0.04, 0, 0, 0, 0.2, 20); kit.cone(g, '#3f8f8a', 0.24, 0.16, 0, 0.16, 0, 8); for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; kit.rod(g, '#f3f1ea', [Math.cos(a) * 0.18, 0.04, Math.sin(a) * 0.18], [Math.cos(a) * 0.18, 0.17, Math.sin(a) * 0.18], 0.008) } }
  // ---------- the great round lawn in the park, which is as flat as its name: Tallriken, the Plate ----------
  kit.disk(root, '#a3c97a', 1.3, 0.008, -11.4, G + 0.011, -0.34, 1.3, 48); kit.ring(root, '#d8c9a4', 1.33, 0.02, -11.4, G + 0.008, -0.34).rotation.x = TAU / 4
  // ---------- trees: the parks are full, the streets have a few ----------
  const grown: P2[] = []; let n = 0
  for (let i = 0; i < 4200 && n < 360; i++) { const r = Math.sqrt(dice(i, 1)) * (R - 0.4), q = dice(i, 2) * TAU, x = Math.cos(q) * r, z = Math.sin(q) * r, lush = park(x, z); if ((!lush && dice(i, 5) > 0.16) || Math.hypot(x + 11.4, z + 0.34) < 1.5 || Math.hypot(x - 14.5, z + 4.2) < 0.75 || taken(x, z, lush ? 0.14 : 0.09) || grown.some(([a, b]) => Math.hypot(a - x, b - z) < 0.3)) continue; n++; grown.push([x, z]); leafy(kit, root, x, z, (lush ? 0.5 : 0.3) + 0.25 * dice(i, 3), G, i, 0) }
}
