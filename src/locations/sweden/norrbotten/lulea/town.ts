// Houses, streets, bridges and trees: everything that stands still and has no story.
import * as T from 'three'
import { TAU, dice, lerp } from '@/engine/ease'
import type { World3D } from '@/engine/world'
import type { P2, P3 } from '@/engine/kit'
import { pine } from '@/locations/norway/finnmark/shared'
import type { Road } from '@/locations/norway/finnmark/alta/ways'
import { eaves } from '../../eaves'
import { FALU, WHITE, home } from '../../shared'
import { sleeper } from '../models'
import { G, R, spots, type Land, type V2 } from './land'
import { crane } from './models'

export type Taken = [x: number, z: number, r: number][]
/** The streets of the centre run a little north of east. */
export const TURN = 0.26
/** From steps along Storgatan and across it, seen from the cathedral, to the map. */
export const street = (u: number, v: number): V2 => [spots.cathedral[0] + u * Math.cos(TURN) + v * Math.sin(TURN), spots.cathedral[1] - u * Math.sin(TURN) + v * Math.cos(TURN)]
/** A birch as it stands in June. */
export const leafy = (kit: World3D['kit'], p: T.Object3D, x: number, z: number, h: number, y: number) => { const g = kit.group(p, x, y - 0.02, z), c = ['#8fb94a', '#9cc455', '#83ae48'][Math.floor(dice(x, z) * 3)]; g.scale.setScalar(h); g.rotation.y = x * 7; kit.disk(g, '#efeade', 0.034, 0.5, 0, 0, 0, 0.024, 5); kit.ball(g, c, 0.2, 0, 0.62, 0, 0.26); kit.ball(g, c, 0.14, 0.11, 0.48, 0.05, 0.13); kit.ball(g, c, 0.13, -0.1, 0.52, -0.05, 0.13); return g }

export function town({ kit, root }: World3D, land: Land, south: Road) {
  const { height, under, free } = land, asphalt = '#8b8781'
  const taken: Taken = [[spots.cathedral[0], spots.cathedral[1], 0.95], [spots.shopping[0], spots.shopping[1], 0.98], [...spots.church, 1.05], [...spots.stage, 1.35], [-8.6, -7.3, 0.6], [-6.95, -7.3, 0.5], [...spots.harbour, 1.35], [...spots.pole, 0.95], [spots.hall[0], spots.hall[1], 1.25], [-2.15, -5.15, 0.7], [-2.15, -7.1, 0.9], [...spots.crane, 0.6], [5.0, 6.3, 1.2], [4.9, 5.4, 0.7], [5.0, 7.5, 0.7], [...spots.works, 1.75], [3.95, 1.05, 0.45], [...spots.arena, 0.55], [spots.hill[0], spots.hill[1], 0.9], [5.6, -2.3, 0.6], [-2.9, 10.6, 0.7], [-1.7, 11.1, 0.7], [-0.6, 11.6, 0.6], [-5.2, -8.1, 0.85], [-3.1, -8.6, 0.45], [-1.0, -5.75, 0.35], [-2.65, 2.9, 0.62], [-0.85, 3.3, 0.5], [-2.1, 4.7, 0.9], [5.3, 8.3, 0.7], [6.3, 9.9, 1.0], [7.0, 10.9, 0.9], [-6.1, -7.9, 0.5], [-1.3, 4.0, 0.9], [-1.25, 1.1, 0.42], [-0.7, 1.05, 0.2]]
  const clear = (x: number, z: number, r: number, low = 0.12) => Math.hypot(x, z) < R - 0.5 && height(x, z) > low && free(x, z) > r + 0.03 && taken.every(([a, b, c]) => Math.hypot(x - a, z - b) > c + r) && [0, 1, 2, 3, 4, 5, 6, 7].every((i) => height(x + Math.cos(i * 0.785) * (r + 0.06), z + Math.sin(i * 0.785) * (r + 0.06)) > 0.1)

  // Trains are wide, and longer than the bends are: nobody builds right beside the track.
  const rails = land.net.roads.find((r) => r.half === 0.07)!.pts, track = (x: number, z: number) => rails.reduce((d, p) => Math.min(d, Math.hypot(p.x - x, p.z - z)), 9)

  // ---------- the centre: a tidy grid, planned after the fire ----------
  const roofs = eaves(), pave = (a: P2, b: P2, w = 0.2) => { const p = [a, [lerp(a[0], b[0], 0.33), lerp(a[1], b[1], 0.33)], [lerp(a[0], b[0], 0.67), lerp(a[1], b[1], 0.67)], b] as P2[], y = Math.max(...p.map(([x, z]) => height(x, z))) + 0.018; kit.path(root, asphalt, p, w, { y }); for (let k = 0; k <= 8; k++) taken.push([lerp(a[0], b[0], k / 8), lerp(a[1], b[1], k / 8), w / 2]) }
  pave(street(-0.95, -0.5), street(2.75, -0.5), 0.17); pave(street(-0.98, -0.5), street(-0.92, 0.72)); pave(street(2.62, -1.6), street(2.62, 0.35), 0.17)
  const colors = ['#e8c98f', '#d99a72', '#eee3cb', '#c9756a', '#d8d2bf', '#e3b46a', '#b9c2b4', '#cfa58a'], block = (u: number, v: number, w: number, h: number, d: number, i: number) => { let [x, z] = street(u, v); for (let k = 0; k < 12; k++) { const c = Math.cos(TURN), s = Math.sin(TURN), p = rails.find((p) => { const a = p.x - x, b = p.z - z; return Math.abs(a * c - b * s) < w / 2 + 0.13 && Math.abs(a * s + b * c) < d / 2 + 0.13 }); if (!p) break; const l = Math.hypot(x - p.x, z - p.z) || 1; x += ((x - p.x) / l) * 0.03; z += ((z - p.z) / l) * 0.03 } if (!clear(x, z, Math.min(w, d) / 2, 0.15) || !roofs(x, z, w, d, TURN, true)) return; const [y, low] = under(x, z, w, d, TURN); kit.box(root, '#a59f92', w + 0.03, y - low + 0.05, d + 0.03, x, low - 0.04, z).rotation.y = TURN; kit.block(root, colors[i % 8], w, h, d, x, z, { y, turn: TURN, roof: ['#8a4a3a', '#5b6068', '#75564a'][i % 3] }); taken.push([x, z, Math.max(w, d) / 2 + 0.02]) }
  ;([[-0.55, -0.88, 0.5, 0.52, 0.34], [0.12, -0.9, 0.52, 0.6, 0.34], [2.25, -0.12, 0.4, 0.62, 0.34], [2.18, -1.35, 0.4, 0.5, 0.32], [1.6, 0.1, 0.44, 0.66, 0.34], [3.0, -0.25, 0.4, 0.5, 0.36], [3.05, -0.95, 0.42, 0.56, 0.34], [3.05, -1.65, 0.4, 0.46, 0.34], [2.95, -2.35, 0.46, 0.52, 0.34], [2.2, -2.1, 0.46, 0.44, 0.34], [2.1, -2.75, 0.5, 0.52, 0.32], [2.8, -3.05, 0.42, 0.44, 0.32], [1.5, -2.6, 0.36, 0.44, 0.3], [-1.35, 0.3, 0.4, 0.44, 0.32], [-1.4, -0.25, 0.4, 0.4, 0.3], [2.9, 0.35, 0.36, 0.44, 0.3], [2.1, -3.4, 0.42, 0.42, 0.3], [2.95, -3.75, 0.44, 0.44, 0.32], [1.75, -3.95, 0.4, 0.42, 0.3]] as [number, number, number, number, number][]).forEach((b, i) => block(...b, i))
  // The culture house by the north harbour, all wood and glass, and the red warehouses with the theatre.
  { const [x, z] = [0.92, 0.55]; if (clear(x + 0.25, z, 0.2)) { kit.block(root, '#d9b98a', 0.42, 0.6, 0.3, x + 0.25, z, { y: height(x + 0.25, z), turn: TURN, roof: '#5b6068' }); taken.push([x + 0.25, z, 0.32]) } }
  for (let i = 0; i < 3; i++) { const x = -0.38 + i * 0.13, z = 1.7 - i * 0.55; const y = Math.max(0.12, height(x, z)); kit.box(root, '#8a7a66', 0.42, y + 0.32, 0.29, x, -0.3, z).rotation.y = 0.26; kit.house(root, FALU, x, z, { w: 0.28, d: 0.36, h: 0.2 + (i === 1 ? 0.08 : 0), y: y + 0.02, turn: 0.26 - Math.PI / 2, roof: '#4e4d55', trim: WHITE, pitch: 0.5, chimney: false }); taken.push([x, z, 0.28]) }

  // ---------- the south harbour, with the crane, ice cream and somebody's boat ----------
  { const [x, z] = spots.crane, c = crane(kit, root); c.position.set(x + 0.12, G, z + 0.05); c.rotation.y = 0.35; c.scale.setScalar(1.25); kit.box(root, '#bdb6a6', 1.15, 0.6, 0.34, x, -0.35, z + 0.36).rotation.y = 0.1; for (let i = 0; i < 6; i++) kit.disk(root, '#33343c', 0.018, 0.05, x - 0.5 + i * 0.2, 0.25, z + 0.5 - i * 0.02, 0.022, 8) }

  // ---------- Bergnäsbron: five arches over the river ----------
  { const wet = south.pts.filter((p) => p.open && p.x > -5.4 && p.x < -2 && p.z > 3), n = 5; if (wet.length > 20) for (let a = 0; a < n; a++) { const p = wet[Math.floor((a / n) * (wet.length - 1))], q = wet[Math.floor(((a + 1) / n) * (wet.length - 1))]; for (const s of [-1, 1]) { const w = s * (south.half + 0.035), at = (k: number, up: number): P3 => [lerp(p.x - p.dz * w, q.x - q.dz * w, k), lerp(p.y, q.y, k) + up, lerp(p.z + p.dx * w, q.z + q.dx * w, k)]; kit.tube(root, '#c9d4cf', Array.from({ length: 9 }, (_, i): P3 => at(i / 8, 0.02 + 0.3 * Math.sin((i / 8) * Math.PI))), 0.014); for (let i = 1; i < 8; i++) kit.rod(root, '#c9d4cf', at(i / 8, 0), at(i / 8, 0.02 + 0.3 * Math.sin((i / 8) * Math.PI)), 0.005) } if (a) kit.box(root, '#bdb8ab', 0.3, p.y + 0.27, 0.08, p.x, -0.3, p.z).rotation.y = Math.atan2(p.dx, p.dz) } }

  // ---------- Gammelstad: cottages in lanes around the church ----------
  const shut = kit.group(root), never = kit.group(root); never.visible = false
  roofs(spots.harbour[0] - 0.98, spots.harbour[1] - 0.62, 0.28, 0.36, 1.2) // the boathouse there
  roofs(11.8, 2.8, 0.1, 0.1, 0) // cars turn here
  const rings: [x: number, z: number, turn: number][] = []
  for (let i = 0; i < 8; i++) rings.push([-9.5 + i * 0.44, -6.62 + 0.03 * Math.sin(i * 3), Math.PI + 0.06 * Math.sin(i * 5)])
  for (let i = 0; i < 7; i++) rings.push([-8.75 + i * 0.44, -10.0 - 0.1 * Math.sin(i * 0.5), 0.08 * Math.sin(i * 3)], [-8.6 + i * 0.44, -10.65 - 0.08 * Math.sin(i), Math.PI + 0.1 * Math.sin(i * 7)])
  for (let i = 0; i < 5; i++) rings.push([-9.45 + 0.05 * Math.sin(i * 2), -9.75 + i * 0.45, 1.45 + 0.12 * Math.sin(i * 3)], [-10.0 + 0.04 * i, -9.55 + i * 0.45, -1.6 + 0.1 * Math.sin(i * 5)])
  for (let i = 0; i < 4; i++) rings.push([-6.62 + 0.03 * i, -9.75 + i * 0.44 - 0.1, -1.5]) 
  for (const [x, z, turn] of rings) if (free(x, z) > 0.25 && track(x, z) > 0.42 && height(x, z) > 0.12 && taken.every(([a, b, c], i) => (i === 2 ? Math.hypot((x - a) * 0.75, z - b) > 0.95 : Math.hypot(x - a, z - b) > c + 0.08)) && roofs(x, z, 0.245, 0.275, turn)) { const [y] = under(x, z, 0.24, 0.3, turn), i = rings.findIndex((q) => q[0] === x && q[1] === z), g = kit.group(shut, 0, y, 0), h = kit.group(never); sleeper(kit, g, g, h, x, z, turn, i, 1.02); taken.push([x, z, 0.17]) }

  // ---------- the rest: suburbs in all colours, red farms, forest ----------
  const styles = ['falu', 'falu', 'ochre', 'town', 'falu', 'bohus'] as const, house = (x: number, z: number, turn: number, i: number, farm: boolean) => { const [y, low] = under(x, z, 0.3, 0.38, turn); if (y - low > 0.13 || low < 0.09 || !roofs(x, z, 0.26, 0.35, turn)) return false; kit.box(root, '#99948a', 0.25, y - low + 0.05, 0.34, x, low - 0.045, z).rotation.y = turn; home(kit, root, farm ? (i % 4 === 3 ? 'shed' : 'falu') : styles[i % 6], x, z, { w: 0.26, d: 0.35, h: 0.2, y, turn, i }); taken.push([x, z, 0.26]); return true }
  const suburb = (x: number, z: number, n: number, wide: number, seed: number, farm = false) => { for (let i = 0, built = 0; i < 220 && built < n; i++) { const a = i * 2.4 + seed, d = wide * Math.sqrt(i / (n * 2.2)), u = x + Math.cos(a) * d, v = z + Math.sin(a) * d * 0.85; if (clear(u, v, 0.23) && track(u, v) > 0.42 && house(u, v, seed * 0.7 + (dice(i, seed) > 0.5 ? Math.PI / 2 : 0) + 0.12 * (dice(i, seed + 3) - 0.5), i + seed, farm)) built++ } }
  suburb(2.2, -0.9, 12, 1.5, 1); suburb(-0.9, 2.9, 7, 0.9, 2); suburb(-3.2, 1.2, 8, 1.1, 3); suburb(-6.0, 4.6, 14, 1.8, 4); suburb(7.6, 1.6, 12, 1.4, 5); suburb(9.9, 1.6, 12, 1.5, 6); suburb(5.6, 0.6, 8, 1.1, 7); suburb(3.6, -4.9, 9, 1.2, 8); suburb(0.6, -4.55, 7, 1.0, 9); suburb(-2.2, -2.4, 8, 1.2, 10); suburb(2.4, -1.4, 6, 1.0, 11)
  suburb(-9.0, -11.6, 9, 1.4, 12); suburb(-6.0, -7.3, 5, 0.8, 13); suburb(-12.6, -12.0, 6, 1.4, 14, true); suburb(-13.2, 0.6, 7, 1.5, 15, true); suburb(-7.4, 0.2, 7, 1.4, 16); suburb(-7.4, 9.6, 6, 1.4, 17, true); suburb(-10.6, 13, 6, 1.3, 18, true); suburb(-0.2, -10.4, 7, 1.4, 19, true); suburb(3.5, -8.5, 6, 1.5, 20, true); suburb(8.4, -8, 5, 1.4, 21, true); suburb(7.8, 12.4, 6, 1.3, 22, true); suburb(6.9, 5.2, 4, 0.5, 23); suburb(-15, -3.2, 4, 1, 24, true); suburb(11.6, -4.6, 5, 1.2, 25, true); suburb(-3.4, -13.6, 5, 1.2, 26, true)
  // The university, in brick.
  for (const [x, z, w, i] of [[0.1, -6.2, 0.6, 1], [0.75, -5.95, 0.46, 3], [0.55, -6.7, 0.6, 7]] as const) if (clear(x, z, 0.26)) { kit.block(root, i === 7 ? '#b9694a' : '#c98a66', w, 0.34, 0.3, x, z, { y: height(x, z), turn: 0.1, roof: '#5b6068' }); taken.push([x, z, 0.34]) }

  const trees = kit.group(root), fir = pine(kit)
  for (let i = 0, n = 0; i < 5200 && n < 1500; i++) {
    const a = dice(i, 1) * TAU, d = Math.sqrt(dice(i, 2)) * (R - 0.35), x = Math.cos(a) * d, z = Math.sin(a) * d, y = height(x, z), m = land.metres(x, z), wild = 0.5 + 0.5 * Math.sin(x * 0.9 + 2 * Math.sin(z * 0.6)) * Math.cos(z * 0.8 - x * 0.3), town = Math.hypot(x - 1, z - 1.6) < 3.4
    if (y < 0.13 || free(x, z) < 0.17 || (land.marsh(x, z) < 1 && dice(i, 5) > 0.12) || taken.some(([p, q, r]) => Math.hypot(x - p, z - q) < r + 0.12)) continue
    if (dice(i, 6) > (town ? 0.25 : m > 22 ? 1 : 0.18 + 0.75 * wild)) continue
    n++; const big = 0.62 + 0.4 * dice(i, 3), kind = dice(i, 7); taken.push([x, z, 0.02])
    if (town || kind > 0.62) leafy(kit, trees, x, z, big * 0.7, y); else if (kind > 0.3) { const s = kit.spruce(trees, x, z, big * 0.62, y - 0.02, { color: ['#3f6f45', '#365f42', '#4a7a4a'][i % 3] }); s.scale.x = s.scale.z = s.scale.y * 0.75 } else fir(trees, x, z, big * 0.72, y - 0.02)
  }
  // The churchyard has old birches, and Hägnan too.
  for (const [u, v] of [[0.1, 0.62], [0.55, 0.6], [-0.35, -0.62], [0.45, -0.6]] as const) { const [x, z] = street(u, v); leafy(kit, trees, x, z, 0.62, height(x, z)) }
  return { taken, clear }
}
