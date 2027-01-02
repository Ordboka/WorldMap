// What stands still: the church, the town hall, the museums, the mill, the station, and the trees.
import { dice, lerp } from '@/engine/ease'
import type { P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { leafy, petri, station, timbered, townHall } from '../models'
import { G, R, lay, pile, taken } from './land'

/** The long glass roof over the tracks: its middle, how it lies, and how far it goes. */
export const HALL = { x: 3.35, z: -9.35, turn: 0.245, long: 2.9 }
export function town(world: World3D) {
  const { kit, root } = world; lay(kit, root)
  const church = petri(kit, root); church.position.set(6.48, G, -4.3); church.scale.setScalar(1.45); church.rotation.y = 0.12
  const hall = townHall(kit, root); hall.position.set(4.2, G, -3.2); hall.rotation.y = -Math.PI / 2; hall.scale.setScalar(1.05)
  // ---------- the station, and its roof of glass ----------
  const c = station(kit, root); c.position.set(2.35, G, -8.32); c.scale.setScalar(1.75); c.rotation.y = 0.14
  const g = kit.group(root, HALL.x, G, HALL.z); g.rotation.y = HALL.turn
  for (let i = 0; i < 9; i++) { const arc = Array.from({ length: 9 }, (_, k): P2 => [Math.cos((k / 8) * Math.PI) * 0.5, 0.2 + Math.sin((k / 8) * Math.PI) * 0.24]), r = kit.cut(g, i % 2 ? '#c4d3da' : '#9fb1bb', [...arc, ...arc.map(([x, y]): P2 => [x * 0.95, y - 0.02]).reverse()], HALL.long / 9, lerp(-HALL.long / 2, HALL.long / 2, (i + 0.5) / 9), 0, 0); r.rotation.y = Math.PI / 2; for (const s of [-0.48, 0.48]) kit.box(g, '#7c8a92', 0.03, 0.22, 0.03, lerp(-HALL.long / 2, HALL.long / 2, (i + 0.5) / 9), 0, s) }
  // ---------- the houses of Lilla torg ----------
  timbered(kit, root, 1.16, 0.5, 0.78, 0.3, 0.26, Math.PI, G + 0.006); timbered(kit, root, 0.14, 0.52, 0.4, 0.26, 0.22, Math.PI - 0.1, G + 0.006, '#b8664a')
  // ---------- two museums: one for art in brick, and one in a power station that turned orange ----------
  const m = pile(kit); m.box('#e8702a', 14.02, G, 0.42, 0.34, 0.5, 0.36, 0.25); for (let i = 0; i < 6; i++) m.box('#f08a45', 13.89 + i * 0.05, G + 0.06, 0.62 - i * 0.012, 0.012, 0.4, 0.02, 0.25); m.done(root)
  // ---------- trees: the parks are full, the streets have a few ----------
  const grown: P2[] = []; let n = 0; for (let i = 0; i < 2600 && n < 330; i++) { const r = Math.sqrt(dice(i, 1)) * (R - 0.5), q = dice(i, 2) * 6.283, x = Math.cos(q) * r, z = Math.sin(q) * r, west = x < -4 && z > -4 && z < 12; if ((!west && dice(i, 5) > 0.3) || (x > 2.5 && z < -8) || taken(x, z, west ? 0.14 : 0.1) || grown.some(([a, b]) => Math.hypot(a - x, b - z) < 0.24)) continue; n++; grown.push([x, z]); leafy(kit, root, x, z, (west ? 0.5 : 0.32) + 0.25 * dice(i, 3), G, i, 0) }
}
