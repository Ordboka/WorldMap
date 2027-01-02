// The town around the finds: the wall, the old houses, the ruins, the harbour, the gardens, and everybody who is on the move.
import * as T from 'three'
import { carries } from '@/core/voyage'
import { TAU, dice, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { journey, pave } from '@/locations/norway/buskerud/kongsberg/ways'
import { doll, flag, home, show } from '../../shared'
import { sloop } from '../../vasternorrland/sundsvall/models'
import { liner, pine, stepped } from '../models'
import { EASTWARD, G, GATES, KLINT, LANDWALL, QUAYS, R, SEAWALL, TOWN, beside, inside, kept, ways, wet, type Ground } from './land'
import { OLD, broken, duck, elm, gate, low, pharmacy, powder, ram, roses, ruin, stretch, tower } from './models'

export const COATS = ['#e0503c', '#3f7fc0', '#e9b63e', '#5a9a6c', '#8a5f9f', '#f1ede2', '#2f4a66', '#e88a4a']
/** Who strolls where a show needs the room makes way: 0 is here, 1 is gone. */
export const busy = { park: 0, square: 0, shore: 0, rams: 0, gate: 0 }
type Env = Pick<World3D, 'kit' | 'root' | 'every'>
export const HIGH = 0.4

/** The wall. The part towards the land is in pieces that can go away and come back, in order from the east gate. */
export function wall(kit: Kit, root: T.Object3D, ground: Ground) {
  const lay = (line: P2[], into: (x: number, z: number) => T.Object3D, away: P2) => {
    let nr = 0, since = 0.35
    for (let i = 1; i < line.length; i++) { const [ax, az] = line[i - 1], [bx, bz] = line[i], l = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(l / 0.2)), turn = Math.atan2(-(bz - az), bx - ax)
      for (let k = 0; k < n; k++) { const x = ax + ((bx - ax) * k) / n, z = az + ((bz - az) * k) / n, mx = x + (bx - ax) / n / 2, mz = z + (bz - az) / n / 2, near = Math.min(...Object.values(GATES).map(([a, b]) => Math.hypot(a - mx, b - mz))), y = Math.min(ground(x, z), ground(x + (bx - ax) / n, z + (bz - az) / n)); nr++
        if (near < 0.17) continue
        const p = into(mx, mz), g = kit.group(p, x - p.position.x, y - p.position.y, z - p.position.z); g.rotation.y = turn; stretch(kit, g, l / n, HIGH, nr); since += l / n
        if (since > 0.62 && near > 0.42 && line !== SEAWALL) { since = 0; const q = kit.group(p, mx - p.position.x, y - p.position.y, mz - p.position.z); q.rotation.y = turn; tower(kit, q, 0.6 + 0.12 * dice(nr, 4), nr) } } }
    void away
  }
  const sea = kit.group(root); lay(SEAWALL, () => sea, [0, 1])
  // The Maiden's Tower is the one in the sea wall, far to the north.
  { const q = kit.group(root, -8.2, ground(-8.2, 2.38), 2.38); tower(kit, q, 0.62, 3); const b = kit.group(root, 0.64, ground(0.64, 0.96), 0.96); tower(kit, b, 0.46, 5, 0.17) }
  const far = [[-8.8, 1.2], [-8.4, -0.6], [-7.7, -2.4], [-6.5, -3.35], [-5.3, -3.65], [-4.1, -3.9], [-2.9, -4.3], [-1.6, -4.47], [-0.4, -4.46], [0.55, -4.42], [1.6, -4.3], [2.6, -4.1], [3.8, -3.77], [5, -3.32], [6.3, -2.84], [7.6, -2.4], [8.4, -1.1], [9, 0.4], [8.9, 1.9]] as P2[]
  const parts = far.map(([x, z]) => ({ x, z, g: kit.live(root, x, ground(x, z) - 0.02, z), late: Math.hypot(x - GATES.east[0], z - GATES.east[1]) })), nearest = (x: number, z: number) => parts.reduce((a, b) => (Math.hypot(a.x - x, a.z - z) < Math.hypot(b.x - x, b.z - z) ? a : b)).g
  lay(LANDWALL, nearest, [0, -1])
  // A gate has a piece of its own, and looks along the street.
  const door = (at: P2, turn: number, h: number, i: number) => { const g = kit.live(root, at[0], ground(...at) - 0.01, at[1]); g.rotation.y = turn; gate(kit, g, h, i); return g }
  const gates = { east: door(GATES.east, 0.04, 0.78, 1), north: door(GATES.north, 0.95, 0.8, 2), south: door(GATES.south, -1.1, 0.72, 3), snack: door(GATES.snack, 1.72, 0.7, 4) }
  for (const g of [gates.north, gates.south, gates.snack]) parts.push({ x: g.position.x, z: g.position.z, g, late: Math.hypot(g.position.x - 1.1, g.position.z + 4.4) })
  // The love gate, by the garden: a plain hole with a round top.
  { const g = kit.group(root, -5.2, ground(-5.2, 2.6), 2.6); g.rotation.y = -0.07; for (const s of [-1, 1]) { const o: [number, number][] = [[-0.07, 0], [0.07, 0]]; for (let i = 0; i <= 8; i++) { const a = (i / 8) * Math.PI; o.push([Math.cos(a) * 0.07, 0.16 + Math.sin(a) * 0.07]) } kit.cut(g, '#4a4038', o, 0.004, 0, 0, s * 0.038) } }
  return { parts, east: gates.east }
}
export type Ring = ReturnType<typeof wall>

export function town({ kit, root, every }: Env, ground: Ground) {
  pave(kit, root, ways, ground)
  const put = (o: T.Object3D, [x, z]: P2, turn = 0, size = 1, y = ground(x, z) - 0.015) => { o.position.set(x, y, z); o.rotation.y = turn; o.scale.setScalar(size); return o }
  const ring = wall(kit, root, ground)

  // ---------- the harbour ----------
  for (const q of QUAYS) { kit.area(root, '#a9a49a', q, { y: -0.1, h: G + 0.105, soft: false }) }
  const mole = kit.group(root), line: P2[] = [[5.9, 7.62], [7.2, 8.65], [8.6, 9.9], [10.3, 11.35]]; for (let i = 1; i < line.length; i++) { const [a, b] = line[i - 1], [c, d] = line[i], l = Math.hypot(c - a, d - b), g = kit.group(mole, (a + c) / 2, 0, (b + d) / 2); g.rotation.y = Math.atan2(-(d - b), c - a); kit.box(g, '#b7b2a6', l + 0.1, 0.2, 0.26, 0, -0.06, 0); kit.box(g, '#c9c4b8', l + 0.1, 0.1, 0.07, 0, 0.13, 0.09); for (let k = 0; k < l / 0.16; k++) kit.box(g, ['#8f8b82', '#a19c92', '#7f7b73'][k % 3], 0.12, 0.13, 0.1, k * 0.16 - l / 2, -0.06 - 0.006 * (k % 5) - 0.002 * (i % 3), 0.17).rotation.y = k * 1.3 }
  { const g = kit.group(root, 10.3, 0.12, 11.35); kit.disk(g, '#f3f1ea', 0.07, 0.42, 0, 0, 0, 0.05, 12); kit.disk(g, '#4f8a5a', 0.069, 0.12, 0, 0.14, 0, 0.063, 12); kit.disk(g, kit.glow('#a9ffc4', '#dfeef2'), 0.045, 0.07, 0, 0.42, 0, 0.045, 10); kit.cone(g, '#4f8a5a', 0.06, 0.06, 0, 0.49, 0, 10); kit.halo(g, '#a9ffc4', 1.2, 0, 0.46, 0) }
  const homes: [number, number, number][] = [], pier = carries(kit.group(root), 'gotland', 'oskarshamn') // the long house at the ferry quay, for when the ferry is away
  for (const [x, z, w, h, d, turn, c, f] of [[11.0, 4.6, 1.3, 0.26, 0.34, -0.13, '#e9e6dc', 2], [13.2, 6.55, 0.9, 0.2, 0.36, 0.05, '#c9d0d2', 1], [6.35, 4.86, 0.62, 0.22, 0.24, -0.5, '#a8503c', 2], [7.95, 3.72, 0.5, 0.24, 0.22, -0.5, '#efe6d2', 2], [6.4, 7.45, 0.5, 0.2, 0.22, -0.55, '#6f8a9a', 1], [5.16, 6.76, 0.42, 0.18, 0.2, -0.8, '#8f3f30', 1], [2.95, 3.2, 0.7, 0.28, 0.42, -0.15, '#d9c7a8', 2], [3.0, 3.85, 0.42, 0.22, 0.24, -0.15, '#f1ece0', 2], [4.75, 4.2, 0.5, 0.24, 0.24, -0.28, '#e3c491', 2]] as const) { kit.block(x === 11.0 ? pier : root, c, w, h, d, x, z, { y: Math.max(G, ground(x, z)) - 0.01, turn, floors: f, bays: Math.round(w / 0.12), roof: '#7a6f68' }); homes.push([x, z, w / 2 + 0.04]) }
  // Boats in the inner basin and along the pier for guests.
  for (let i = 0; i < 13; i++) { const x = i < 7 ? 4.95 + i * 0.36 : 5.35 + (i - 7) * 0.36, z = i < 7 ? 3.62 + i * 0.16 : 6.12 + (i - 7) * 0.09; if (wet(x, z) > -0.14) continue; const b = kit.group(root, x, 0.01, z); b.rotation.y = i < 7 ? 1.15 : 1.35; const h = kit.boat(b, 0, 0, { len: 0.34, color: ['#ffffff', '#f4f1e8', '#2f5f8f', '#ffffff', '#8a2f3a'][i % 5], cabin: i % 3 ? '#f7f5ee' : '' }); h.userData.live = false; if (i % 3 !== 1) kit.rod(b, '#d8dde0', [0.03, 0.04, 0], [0.03, 0.5, 0], 0.007) }

  // ---------- what is known by name ----------
  const old = (x: number, z: number, l: number, w: number, h: number, seed: number, t = 0, turn = EASTWARD) => { put(ruin(kit, root, l, w, h, seed, t), [x, z], turn); homes.push([x, z, Math.max(l, w) / 2 + 0.05]) }
  old(-6.2, -0.5, 0.98, 0.5, 0.56, 1); old(-1.6, -0.42, 0.46, 0.4, 0.36, 4, 0.4); old(-2.15, -0.34, 0.46, 0.34, 0.36, 7, 0.52); old(-4.2, 0.02, 0.66, 0.4, 0.38, 9, 0.42, EASTWARD + 0.35); old(3.55, -1.04, 0.66, 0.56, 0.4, 12); old(-3.6, 1.55, 0.44, 0.36, 0.32, 15, 0.55)
  { const g = put(kit.group(root), [-4.87, -1.62], EASTWARD); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU, q = kit.group(g, Math.cos(a) * 0.2, 0, Math.sin(a) * 0.2); q.rotation.y = Math.PI / 2 - a; broken(kit, q, 0.17, 0.46, i + 40, { holes: [[0, 0.06, i % 2 ? 0.05 : 0.22, 0.36]], rough: 0.14, c: OLD[i % 4] }) } homes.push([-4.87, -1.62, 0.28]) }
  put(powder(kit, root), [-1.57, 2.69], 0.3); put(pharmacy(kit, root), [-1.1, 0.72], 0.45, 0.9); homes.push([-1.1, 0.72, 0.28], [-1.57, 2.69, 0.3])
  // What is left of the castle, and three posts of stone on a hill where nobody wanted to end up.
  { const g = put(kit.group(root), [7.9, 1.55], 0.1); broken(kit, g, 1.1, 0.3, 60, { rough: 0.5 }); homes.push([7.9, 1.55, 0.5]) } { const y = ground(-14.6, -2.4), g = kit.group(root, -14.6, y - 0.02, -2.4); for (let i = 0; i < 3; i++) kit.disk(g, OLD[i], 0.05, 0.5, Math.cos(i * 2.1) * 0.24, 0, Math.sin(i * 2.1) * 0.24, 0.042, 8); homes.push([-14.6, -2.4, 0.5]) }

  // ---------- the old town: houses in rows along the streets, and more behind them ----------
  const clear = (x: number, z: number, r: number) => !kept(x, z, r * 0.8) && beside(KLINT, x, z).d > r + 0.06 && ways.near(x, z).d > r && homes.every(([a, b, c]) => Math.hypot(x - a, z - b) > c + r), hits = (x: number, z: number, line: P2[]) => line.some(([ax, az], i) => { if (!i) return false; const [bx, bz] = line[i - 1], ux = bx - ax, uz = bz - az, q = Math.min(1, Math.max(0, ((x - ax) * ux + (z - az) * uz) / (ux * ux + uz * uz))); return Math.hypot(x - ax - ux * q, z - az - uz * q) < 0.26 })
  let nr = 0
  const build = (x: number, z: number, turn: number, rich: number) => { const i = nr++, ys = [[-0.13, -0.13], [0.13, -0.13], [-0.13, 0.13], [0.13, 0.13]].map(([a, b]) => ground(x + a, z + b)), y = Math.min(...ys), step = Math.max(...ys) - y, g = kit.group(root, x, y - 0.015, z); if (step > 0.04) { const f = kit.box(g, OLD[i % 4], 0.29, step + 0.01, 0.29); f.rotation.y = turn } const up = kit.group(g, 0, step > 0.04 ? step : 0, 0); if (dice(i, 3) < rich) stepped(kit, up, 0, 0, 0.23 + 0.03 * dice(i, 5), 0.29, 0.26 + 0.12 * dice(i, 6), turn, i); else low(kit, up, 0.29, 0.22, 0.13 + 0.05 * dice(i, 7), i).rotation.y = turn; homes.push([x, z, 0.155]) }
  const RICH: Record<string, number> = { strandg: 0.85, hans: 0.6, hast: 0.45, kyrko: 0.4, donner: 0.7, soder: 0.25, norder: 0.2, tran: 0.12, fisk: 0, mur: 0, sodm: 0.05, hamn: 0.6 }
  for (const [name, rich] of Object.entries(RICH)) { const w = ways.way(name); for (const s of [-1, 1]) for (let i = 2; i < w.dots.length - 1; i++) { const p = w.dots[i], o = w.half + 0.185, x = p.x - p.dz * s * o, z = p.z + p.dx * s * o; if (!inside(TOWN, x, z) || hits(x, z, LANDWALL) || hits(x, z, SEAWALL) || wet(x, z) < 0.3 || ways.near(x, z).d < 0.165 || !clear(x, z, 0.153)) continue; build(x, z, Math.atan2(p.dz * s, -p.dx * s), rich) } }
  for (let i = 0; i < 1500; i++) { const x = -9 + 18.2 * dice(i, 71), z = -4.4 + 7 * dice(i, 72); if (!inside(TOWN, x, z) || hits(x, z, LANDWALL) || hits(x, z, SEAWALL) || !clear(x, z, 0.17) || dice(i, 73) < 0.25) continue; const a = ways.near(x, z).dir; build(x, z, a, z > -1.2 && x > -3 ? 0.4 : 0.1) }

  // The klint has stairs. Everybody in the upper town has thighs like a cyclist.
  for (const [x, z] of [[-3.0, -2.82], [-5.0, -2.55], [0.0, -2.58], [2.15, -1.96]] as const) {
    const k = beside(KLINT, x, z), s = ground(k.px + k.dz * 0.3, k.pz - k.dx * 0.3) > ground(k.px - k.dz * 0.3, k.pz + k.dx * 0.3) ? 1 : -1, spot = (d: number): P2 => [k.px + k.dz * s * d, k.pz - k.dx * s * d], a = ground(...spot(-0.24)), b = ground(...spot(0.24)), N = 11, turn = Math.atan2(k.dz * s, -k.dx * s)
    for (let i = 0; i < N; i++) { const [u, v] = spot(-0.24 + (0.48 * i) / (N - 1)), g = kit.group(root, u, a - 0.05, v); g.rotation.y = turn; kit.box(g, i % 2 ? '#d5ccb6' : '#c3b9a2', 0.13, 0.05 + ((b - a) * (i + 1)) / N + 0.012, 0.05); if (i % 2 === 0) for (const o of [-1, 1]) kit.rod(g, '#5d4a3c', [o * 0.06, ((b - a) * (i + 1)) / N, 0], [o * 0.06, ((b - a) * (i + 1)) / N + 0.13, 0], 0.005) }
  }

  // ---------- outside the wall ----------
  const out = (x: number, z: number, r: number) => Math.hypot(x, z) < R - 0.5 - r && !inside(TOWN, x, z) && !hits(x, z, LANDWALL) && !hits(x, z, SEAWALL) && wet(x, z) > r + 0.2 && !kept(x, z, r) && ways.near(x, z).d > r + 0.05 && homes.every(([a, b, c]) => Math.hypot(x - a, z - b) > c + r)
  for (let i = 0; i < 1700; i++) { const a = dice(i, 81) * TAU, d = Math.sqrt(dice(i, 82)) * R, x = Math.cos(a) * d, z = Math.sin(a) * d, big = i < 60, r = big ? 0.4 : 0.28, moat = LANDWALL.some(([u, v]) => Math.hypot(u - x, v - z) < 1.15); if (moat || !out(x, z, r) || (!big && dice(Math.round(x * 0.7), Math.round(z * 0.7)) < 0.28)) continue; const hs = [ground(x - 0.15, z), ground(x + 0.15, z), ground(x, z - 0.15), ground(x, z + 0.15)], y = Math.min(...hs); if (Math.max(...hs) - y > 0.1) continue; homes.push([x, z, r]); const turn = ways.near(x, z).dir + (dice(i, 83) > 0.5 ? 0 : Math.PI / 2)
    if (big) kit.block(root, ['#e4d3ae', '#d8a27c', '#e9e5da', '#c98a6c'][i % 4], 0.66, 0.34, 0.26, x, z, { y: y - 0.015, turn, floors: 3, bays: 6, roof: '#8a5a48' })
    else home(kit, root, i % 9 === 4 ? 'falu' : 'gotland', x, z, { w: 0.26, d: 0.33, h: 0.18, y: y - 0.015, turn, i, chimney: true, wall: i % 9 === 4 ? undefined : ['#f4eee0', '#ecd9b0', '#e9d3c0', '#ece3cf', '#dfe3d6'][i % 5] }) }
  // The hospital by the sea, north of the wall.
  { const y = ground(-11.6, 0) - 0.02; for (const [x, z, w, d, h, f, t] of [[-11.5, 0.05, 1.2, 0.32, 0.44, 5, 0.1], [-12.2, 0.3, 0.3, 0.6, 0.3, 3, 0.1]] as const) { kit.block(root, '#efe9dc', w, h, d, x, z, { y: Math.min(y, ground(x, z) - 0.03), floors: f, bays: Math.round(w / 0.13), roof: '#8a8f92', turn: t }); homes.push([x, z, w / 2]) } }

  // ---------- trees and gardens ----------
  const planted: P2[] = [], room = (x: number, z: number, r: number) => planted.every(([a, b]) => Math.hypot(a - x, b - z) > r)
  const plant = (x: number, z: number, h: number, i: number, kind = 0) => { planted.push([x, z]); if (kind) pine(kit, root, x, ground(x, z) - 0.02, z, h, i); else elm(kit, root, x, z, h, ground(x, z) - 0.02, i) }
  // Almedalen: a crooked pond, a lawn, elms along the wall.
  kit.area(root, kit.water('#4f8f9a', '#bfe0dc'), [[-0.28, 2.42], [-0.1, 2.02], [0.35, 1.72], [0.78, 1.72], [1.02, 1.98], [0.9, 2.3], [0.55, 2.22], [0.2, 2.34], [0, 2.56]], { y: G - 0.045, h: 0.05 }); for (const [x, z, h] of [[-0.74, 2.7, 0.55], [-0.55, 2.5, 0.55], [0.03, 1.98, 0.42], [0.47, 1.56, 0.5], [0.8, 1.38, 0.6], [1.25, 1.55, 0.58], [1.4, 2.0, 0.62], [1.42, 2.5, 0.55]] as const) plant(x, z, h, planted.length)
  // The botanical garden: roses, paths, and trees from far away.
  for (const [x, z, h] of [[-6.55, 1.95, 0.6], [-6.5, 1.35, 0.5], [-4.35, 1.45, 0.62], [-4.05, 1.95, 0.55], [-3.35, 2.15, 0.5], [-4.0, 1.3, 0.55]] as const) plant(x, z, h, planted.length); for (let i = 0; i < 16; i++) { const x = -5.55 + (i % 8) * 0.19, z = 2.22 - 0.72 * Math.floor(i / 8); if (room(x, z, 0.16)) roses(kit, root, x, ground(x, z) - 0.01, z, 0.12, i) } kit.path(root, '#e4d8bc', [[-6.1, 1.82], [-5.4, 1.8], [-4.7, 1.72], [-4.0, 1.7]], 0.09, { y: 0.325 })
  // Roses where people live, and up the wall.
  for (let i = 0; i < 90; i++) { const [a, b, c] = homes[Math.floor(dice(i, 91) * homes.length)], q = i * 2.4, x = a + Math.cos(q) * (c + 0.03), z = b + Math.sin(q) * (c + 0.03); if (!inside(TOWN, x, z) || kept(x, z, 0) || ways.near(x, z).d < 0.03 || homes.some(([u, v, w]) => Math.hypot(u - x, v - z) < w)) continue; roses(kit, root, x, ground(x, z) - 0.01, z, 0.1 + 0.05 * dice(i, 92), i) }
  { const w = ways.way('fisk'); for (let i = 1; i < w.dots.length - 1; i++) for (const s of [-1, 1]) { const p = w.dots[i], x = p.x - p.dz * s * (w.half + 0.012), z = p.z + p.dx * s * (w.half + 0.012); if (i % 2 === (s > 0 ? 1 : 0) && ways.near(x, z).d < 0.05 && ways.near(x, z, (o) => o !== w).d > 0.03) roses(kit, root, x, ground(x, z) - 0.01, z, 0.12, i * 3 + s) } }
  for (let i = 0; i < 26; i++) { const k = 0.3 + i * 0.24, x = -8.9 + k, z = 2.36 + 0.075 * k + (k > 3.9 ? 0.02 : 0); if (Math.abs(x + 5.2) > 0.2 && x < -2 && Math.abs(x + 8.2) > 0.2 && dice(i, 5) > 0.35) roses(kit, root, x, ground(x, z + 0.08) - 0.01, z + 0.07, 0.11 + 0.06 * dice(i, 6), i) }
  const free = (x: number, z: number, r: number) => Math.hypot(x, z) < R - 0.3 && !kept(x, z, 0.08) && wet(x, z) > 0.26 && !QUAYS.some((q) => inside(q, x, z)) && ways.near(x, z).d > 0.17 && !hits(x, z, LANDWALL) && !hits(x, z, SEAWALL) && homes.every(([a, b, c]) => Math.hypot(x - a, z - b) > c + 0.07) && room(x, z, r)
  for (let i = 0; i < 1300; i++) { const a = dice(i, 41) * TAU, d = Math.sqrt(dice(i, 42)) * R, x = Math.cos(a) * d, z = Math.sin(a) * d, town = inside(TOWN, x, z); if (LANDWALL.some(([u, v]) => Math.hypot(u - x, v - z) < 0.9) && !town && dice(i, 43) > 0.12) continue; if (free(x, z, town ? 0.32 : 0.36)) plant(x, z, (town ? 0.32 : 0.42) + 0.2 * dice(i, 44), i, !town && dice(Math.round(x / 2), Math.round(z / 2)) > 0.6 ? 1 : 0) }
  // Rams, where somebody might otherwise have driven through.
  for (const [x, z, turn] of [[-0.93, -1.32, 0.5], [-1.0, -0.82, 2.2], [1.25, 3.72, 2.8], [2.32, 0.98, 1.2], [-3.2, 2.66, 0.1]] as const) { const g = ram(kit, root, 0.42, planted.length); g.userData.live = false; put(g, [x, z], turn) }
  for (const [x, z] of [[1.5, 1.75], [4.2, 2.95]]) flag(kit, root, x, G - 0.01, z, 0.66)
  traffic({ kit, root, every }); people({ kit, root, every }, ground)
  return { homes, ring }
}

interface Dot { x: number; y: number; z: number }
/** From one street to the next, the short way to where they meet. */
function route(...names: string[]) {
  const dots = (n: string): Dot[] => { const d = [...ways.way(n.replace('-', '')).dots]; return n[0] === '-' ? d.reverse() : d }; let out = dots(names[0])
  for (const name of names.slice(1)) { const next = dots(name); let best = 9, a = 0, b = 0; out.forEach((p, i) => next.forEach((q, j) => { const d = Math.hypot(p.x - q.x, p.z - q.z); if (d < best - 1e-6) { best = d; a = i; b = j } })); out = [...out.slice(0, a), ...next.slice(b)] }
  return out
}
/** [route, colour, where it is at second 0]. */
const DRIVES: [string[], string, number][] = [[['magnus'], '#e0503c', 4], [['magnus'], '#f1ede2', 26], [['magnus'], '#3f7fc0', 45], [['-magnus'], '#e9b63e', 12], [['-magnus'], '#2f4a66', 33], [['-magnus'], '#c9ccd0', 52], [['-oster', 'hansa'], '#5a9a6c', 8], [['-hansa', 'oster'], '#8a2f3a', 30], [['farje'], '#f1ede2', 15], [['farje'], '#e88a4a', 40], [['-farje'], '#3f7fc0', 3], [['-farje'], '#e0503c', 29], [['-goran'], '#c9ccd0', 18], [['-hansa'], '#e9b63e', 50]]
function traffic({ kit, root, every }: Env) {
  const ROUND = 60, cars = DRIVES.map(([names, colour, from]) => { const way = journey(route(...names)); return { way, g: kit.car(root, colour), from, speed: Math.max(0.5, (way.long + 1) / ROUND) } })
  // The white ship to the mainland: in from the open sea, round the tip of the breakwater, a rest at the quay, and out again.
  const ship = carries(liner(kit, root, 2.3), 'gotland', 'oskarshamn'), course = new T.CatmullRomCurve3(([[-6, 14.4], [1, 14], [7.5, 13.6], [11.4, 12.4], [12.6, 10.4], [12.4, 8.7], [11.6, 7.55], [10.9, 7.3]] as P2[]).map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal'), v = new T.Vector3(), w = new T.Vector3()
  every((t) => {
    for (const { way, g, from, speed } of cars) { const s = ((t + from) % ROUND) * speed; g.visible = s < way.long; if (g.visible) { way.put(g, s, 0.075, 0.004, 0.055); g.scale.setScalar(Math.max(0.001, 0.36 * ramp(Math.min(s, way.long - s), 0.05, 0.4))) } }
    const k = ((t + 66) % 150) / 150, go = k < 0.4 ? 1 - (1 - k / 0.4) ** 2 : k < 0.6 ? 1 : 1 - ((k - 0.6) / 0.4) ** 2; course.getPointAt(go, v); course.getTangentAt(go, w); const rim = Math.hypot(v.x, v.z); ship.position.set(v.x, 0.02 + 0.005 * Math.sin(t), v.z); ship.rotation.y = Math.atan2(-w.z, w.x); ship.scale.setScalar(Math.max(0.01, ramp(R - rim, 0.15, 1.1))); ship.visible = rim < R - 0.15
  })
}

function people({ kit, root, every }: Env, ground: Ground) {
  const loop = (pts: P2[]) => new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), true, 'centripetal')
  /** Out along a street on one side, and back on the other. */
  const along = (name: string, a: number, b: number, o = 0.052) => { const d = ways.way(name).dots, n = d.length - 1, pick = Array.from({ length: 30 }, (_, i) => d[Math.round((a + ((b - a) * i) / 29) * n)]); return loop([...pick.map((p): P2 => [p.x - p.dz * o, p.z + p.dx * o]), ...pick.reverse().map((p): P2 => [p.x + p.dz * o, p.z - p.dx * o])]) }
  const paths: [T.CatmullRomCurve3, keyof typeof busy | '', number][] = [[along('strandv', 0.03, 0.62, 0.062), 'shore', 9], [along('strandg', 0.2, 0.32, 0.03), '', 1], [along('hans', 0.05, 0.5, 0.047), '', 1], [along('soder', 0.36, 0.94, 0.065), '', 7], [loop([[-1.95, -1.0], [-1.55, -0.95], [-1.15, -1.0], [-1.1, -1.26], [-1.5, -1.34], [-1.9, -1.25]]), 'square', 5], [loop([[-0.35, 2.85], [0.3, 2.65], [1.1, 2.6], [1.2, 3.05], [0.5, 3.15], [-0.2, 3.02]]), 'park', 5], [along('kyrko', 0.48, 0.9, 0.04), '', 1]]
  const v = new T.Vector3(), w = new T.Vector3(), walkers = paths.flatMap(([c, where, n], k) => Array.from({ length: n }, (_, j) => { const i = k * 5 + j, d = doll(kit, root, COATS[i % 8], i % 3 === 1 ? { skirt: COATS[(i + 4) % 8], hair: '#d9b05a' } : { hair: ['#5a3f2a', '#d9b05a', '#2f2a2a', '#b9b4ac'][i % 4], hat: i % 6 === 0 ? '#e9dcb0' : undefined }); return { d, c, where, from: j / n + 0.05 * dice(i, 3), v: 0.09 / c.getLength() } }))
  every((t) => walkers.forEach(({ d, c, where, from, v: s }, i) => { const k = (t * s + from) % 1; c.getPointAt(k, v); c.getTangentAt(k, w); show(d, 1 - (where ? Math.max(busy[where], where === 'shore' && v.x > 1 ? busy.rams : 0, where === 'shore' && v.x > -1 ? busy.park : 0) : 0), where ? 0.34 : 0.3); d.position.set(v.x, Math.max(where === 'shore' ? 0.17 : 0, ground(v.x, v.z)) + 0.05 + 0.008 * Math.abs(Math.sin(t * 7 + i)), v.z); d.rotation.y = Math.atan2(w.x, w.z) }))
  // Stalls on the big square, under red and white cloth.
  for (const [x, z, i] of [[-1.8, -1.52, 0], [-1.28, -1.52, 1]] as const) { const g = kit.live(root, x, ground(x, z), z); kit.box(g, '#a57c52', 0.24, 0.08, 0.13); for (let k = 0; k < 5; k++) { kit.box(g, k % 2 ? '#fbf6ea' : ['#c8402f', '#3f6b8a'][i], 0.056, 0.012, 0.22, -0.112 + k * 0.056, 0.24, 0.01).rotation.x = 0.25; kit.ball(g, ['#e8503c', '#f2b832', '#7a9a4a'][(k + i) % 3], 0.02, -0.09 + k * 0.045, 0.095, 0.02) } for (const s of [-1, 1]) for (const b of [-1, 1]) kit.rod(g, '#8a6242', [s * 0.12, 0, b * 0.08], [s * 0.12, 0.245, b * 0.08], 0.006); every(() => show(g, 1 - busy.square)) }
  // On the sea: sails on their way home, and gulls that have seen somebody with a sandwich.
  const course: [T.CatmullRomCurve3, number, string][] = [[loop([[-9, 6], [-5, 5.6], [-3, 7.4], [-7, 8.6]]), 0.1, '#ffffff'], [loop([[-3, 10], [2, 8.6], [4.4, 10.6], [0, 12]]), 0.55, '#2f5f8f'], [loop([[-11, 5], [-12.4, 7], [-9.6, 9.6], [-7.6, 7.4]]), 0.4, '#a5303a'], [loop([[1.6, 7.4], [3.2, 8.2], [1, 10.4], [-1.4, 8]]), 0.2, '#ffffff']]
  const fleet = course.map(([c, from, hull], i) => ({ c, from, g: sloop(kit, root, hull, 0.72), i })); every((t) => fleet.forEach(({ c, from, g, i }) => { const k = (t * (0.15 / c.getLength()) + from) % 1; c.getPointAt(k, v); c.getTangentAt(k, w); g.visible = !(i === 3 && busy.rams) && !(i === 0 && busy.shore); g.position.set(v.x, 0.012 + 0.01 * Math.sin(t * 1.6 + i), v.z); g.rotation.y = Math.atan2(-w.z, w.x); g.lean.rotation.x = 0.16 + 0.05 * Math.sin(t + i); g.lean.rotation.z = 0.03 * Math.sin(t * 1.7 + i) }))
  const gulls = Array.from({ length: 7 }, () => kit.gull(root, 0, 0, 0, 0.5)); every((t) => gulls.forEach((g, i) => { const a = t * (0.26 + 0.04 * i) + i * 1.9, r = 1.1 + 0.4 * i, low = i > 4; g.position.set((low ? 6.4 : -2.5) + Math.cos(a) * r * 1.5, 1.7 + 0.16 * i, (low ? 5.8 : 4.2) + Math.sin(a) * r * 0.6); g.rotation.y = -a - Math.PI / 2; g.flap(t * 5 + i) }))
  const ducks = [0, 1, 2].map((i) => duck(kit, root, 0.62, i !== 1)); every((t) => ducks.forEach((d, i) => { const a = t * 0.16 + i * 0.55; d.visible = !busy.park; d.position.set(0.62 + Math.cos(a) * 0.26, G - 0.02, 1.98 + Math.sin(a) * 0.13); d.rotation.y = -a - Math.PI / 2 }))
}
