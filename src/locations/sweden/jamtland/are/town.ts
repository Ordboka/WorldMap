// What stands still in Åre: hotels of dark wood, cottages up the hillside, the forest between the slopes, and the ice.
import type * as T from 'three'
import { dice, lerp, part } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { birch } from '../../norrbotten/models'
import { flag } from '../../shared'
import { AIR, BROOK, CABLE, CHURCH, CREST, FALL, GOAL, ICE, LAKE, LIFTS, MINE, PEAK, PISTES, R, SQUARE, STATION, UPPER, at, level, offIce, own, slope, ways } from './land'
import { BROWN, SNOW, STONE, base, crest, grand, lodge } from './models'

type Height = (x: number, z: number) => number
/** How far a spot is from a straight line. */
export const off = (x: number, z: number, [a, b]: P2, [c, e]: P2) => { const k = part((x - a) * (c - a) + (z - b) * (e - b), 0, (c - a) ** 2 + (e - b) ** 2); return Math.hypot(x - lerp(a, c, k), z - lerp(b, e, k)) }

export function town(kit: Kit, root: T.Object3D, ground: Height) {
  const taken: [number, number, number][] = [[...SQUARE, 1.2], [...UPPER, 0.95], [...CHURCH, 1.35], [...CABLE, 0.75], [...GOAL, 1.25], [...AIR, 1.3], [...MINE, 2.0], [...CREST, 0.9], [...PEAK, 1.1], [...STATION, 0.45]]
  /** Stands on the highest of its corners, with stone under the others. */
  const stand = (x: number, z: number, turn: number, w: number, d: number) => { const c = Math.cos(turn), s = Math.sin(turn), ys = [-1, 0, 1].flatMap((a) => [-1, 0, 1].map((b) => { const u = (a * w) / 2, v = (b * d) / 2; return ground(x + u * c + v * s, z - u * s + v * c) })), lo = Math.min(...ys), y = Math.max(...ys) + 0.012; return { y, lo, base() { const g = kit.group(root, x, lo - 0.05, z); g.rotation.y = turn; kit.box(g, STONE, w + 0.03, y - lo + 0.05, d + 0.03) } } }
  const place = (raw: P2, turn: number, w: number, d: number) => { const [x, z] = at(raw), s = stand(x, z, turn, w, d); s.base(); const g = kit.group(root, x, s.y, z); g.rotation.y = turn; taken.push([x, z, Math.max(w, d) / 2 + 0.05]); return g }

  // ---------- the houses people know ----------
  grand(kit, place([0.75, 7.45], -0.25, 1.24, 0.5)); lodge(kit, place([-1.2, 7.8], 0.75, 0.62, 0.36), 0.62, 0.46, 0.36, '#e2b45a', 3); lodge(kit, place([0.75, 5.75], 0.1, 0.8, 0.36), 0.8, 0.34, 0.36, BROWN, 2)
  { const g = kit.group(root, UPPER[0] + 0.62, 0, UPPER[1] - 0.3), s = stand(g.position.x, g.position.z, 0.15, 1.35, 0.42); s.base(); g.position.y = s.y; g.rotation.y = 0.15; lodge(kit, g, 1.3, 0.42, 0.42, BROWN, 3) }
  // The railway station of 1882, yellow, with its platform.
  { const g = kit.group(root, STATION[0], level(STATION), STATION[1]); g.rotation.y = -1.142; kit.box(g, '#b9bccb', 1.5, 0.05, 0.16, 0, -0.02, 0.2); kit.house(g, '#d9b25c', 0, 0, { w: 0.24, d: 0.62, h: 0.24, turn: Math.PI / 2, roof: SNOW, trim: '#f8f4ea', chimney: false }); kit.sign(g, 'ÅRE', 0.08, 0, 0.25, 0.14, { bg: '#1d4f8f', ink: '#ffffff' }) }
  { const g = kit.group(root, CABLE[0], level(CABLE), CABLE[1]); base(kit, g) } { const g = kit.group(root, CREST[0], level(CREST), CREST[1]); crest(kit, g) }
  { const [x, z] = at([-1.72, 7.52]); flag(kit, root, x, ground(x, z), z, 0.8) }

  // ---------- cottages along the roads ----------
  const PAINT = ['#a5412f', '#8a3b2c', BROWN, '#e0b45a', '#6b4a38', '#efe7d6', '#5c6f62', BROWN, '#a5412f', '#c98a4a'], homes: [number, number, number][] = [], track = (x: number, z: number) => off(x, z, SQUARE, UPPER)
  const clear = (x: number, z: number, r: number) => Math.min(...Object.values(LIFTS).map((l) => off(x, z, l.from, l.to)), off(x, z, CABLE, CREST)) > r && track(x, z) > r + 0.42
  const free = (x: number, z: number, r: number) => Math.hypot(x, z) < R - 0.8 && offIce(x, z) > r + 0.12 && slope(x, z) > r + 0.32 && clear(x, z, r + 0.32) && [...taken, ...homes].every(([a, b, c]) => Math.hypot(x - a, z - b) > c + r) && Math.hypot(x - FALL.x, z - FALL.z) > 3.2 + r && BROOK.every(([a, b]) => Math.hypot(x - a, z - b) > 0.5 + r)
  let n = 0
  const row = (name: string, thick: number, from: number, to: number, big = 0, sides = [-1, 1]) => {
    const w = ways.way(name); for (const k of sides) for (let i = Math.round(from / 0.1); i < Math.min(w.dots.length, to / 0.1); i++) {
      const p = w.dots[i], q = n + 1, large = dice(q, 21) < big, W = large ? 0.66 : 0.34, D = large ? 0.32 : 0.42, o = w.half + D / 2 + 0.16, x = p.x - p.dz * k * o, z = p.z + p.dx * k * o, r = large ? 0.44 : 0.29
      if (dice(i, k + 5) > thick || !free(x, z, r) || ways.near(x, z).d < (large ? 0.3 : D / 2 + 0.1)) continue
      const turn = Math.atan2(p.x - x, p.z - z), t = stand(x, z, turn, W, D); if (t.y - t.lo > 0.34) continue
      t.base(); homes.push([x, z, r]); n++
      if (large) { const g = kit.group(root, x, t.y, z); g.rotation.y = turn; lodge(kit, g, W, 0.36, D, PAINT[Math.floor(dice(q, 15) * 10)], 2) } else kit.house(root, PAINT[Math.floor(dice(q, 15) * 10)], x, z, { w: W, d: D, h: 0.24 + 0.07 * (q % 2), y: t.y, turn, roof: q % 3 ? SNOW : '#e9eef8', chimney: q % 2 > 0, trim: '#f8f4ea' })
    }
  }
  row('tott', 1, 0.3, 99, 0.35); row('hill', 1, 0.3, 99, 0.6); row('kurort', 1, 0.4, 99, 0.3); row('olav', 1, 0.4, 99, 0.45); row('e14', 0.55, 6.5, 13, 0.1); row('e14', 0.7, 14.5, 25, 0.3); row('e14', 0.35, 25, 40, 0.1); row('froa', 0.5, 0.6, 6.5, 0.1)
  // Holiday cottages up in the forest, east of the slopes, as in Björnen.
  for (let i = 0; i < 260 && n < 92; i++) { const x = 8.6 + 6 * dice(i, 31), z = 8.4 + 6.4 * dice(i, 32), t = stand(x, z, 0.3, 0.32, 0.4); if (!free(x, z, 0.36) || ways.near(x, z).d < 0.4 || t.y - t.lo > 0.3) continue; t.base(); homes.push([x, z, 0.36]); n++; kit.house(root, [BROWN, '#6b4a38', '#a5412f'][i % 3], x, z, { w: 0.32, d: 0.4, h: 0.22, y: t.y, turn: 0.3 + (i % 3) * 0.3, roof: SNOW, trim: '#f8f4ea', chimney: true }) }

  // ---------- ice ----------
  kit.area(root, '#c4d6ec', LAKE, { y: ICE, h: 0.02, rim: R - 0.03 }); const [cx, cz] = [-4.5, 10.2]; kit.area(root, '#e9f0f9', LAKE.slice(0).map(([x, z]): P2 => { const k = 0.9; return [cx + (x - cx) * (x > 2 ? 0.965 : k), cz + (z - cz) * (x > 2 ? 0.965 : k)] }), { y: ICE, h: 0.026, rim: R - 0.4 })
  // The brook from the waterfall is the only water awake in the valley. It goes under the road in a pipe.
  for (const pts of [[BROOK[0], [-13.42, 3.94]], [[-13.2, 4.42], ...BROOK.slice(2)]] as P2[][]) { const m = kit.path(root, kit.water('#2d6f93', '#9fd0de'), pts, 0.3, { y: 0 }), p = m.geometry.attributes.position; for (let i = 0; i < p.count; i += 2) { const y = Math.max(ground(p.getX(i), p.getZ(i)), ground(p.getX(i + 1), p.getZ(i + 1)), ground((p.getX(i) + p.getX(i + 1)) / 2, (p.getZ(i) + p.getZ(i + 1)) / 2)) + 0.02; p.setY(i, y); p.setY(i + 1, y) } m.geometry.computeVertexNormals(); delete m.userData.way }

  // ---------- lamps along the slopes that are open in the evening, and in the village ----------
  for (const [name, a, b] of [['stort', 38, 74], ['gast', 0, 99], ['slalom', 0, 99], ['world', 0, 99]] as const) { const l = PISTES[name]; for (let i = a + 3; i < Math.min(b, l.length - 2); i += 5) { const [x, z] = l[i], [u, w] = l[i + 1], d = Math.hypot(u - x, w - z), s = Math.floor(i / 5) % 2 ? 0.44 : -0.44, px = x - ((w - z) / d) * s, pz = z + ((u - x) / d) * s; if (slope(px, pz) < 0.3 || !clear(px, pz, 0.32)) continue; const y = ground(px, pz); kit.rod(root, '#4b525e', [px, y - 0.05, pz], [px, y + 0.62, pz], 0.014); kit.ball(root, kit.glow('#ffd58a', '#f4f1ea', 1.4), 0.045, px, y + 0.63, pz); kit.halo(root, '#ffb866', 1.6, px, y + 0.5, pz, { strength: 0.5 }) } }
  for (const [name, step] of [['olav', 13], ['tott', 17], ['kurort', 14], ['e14', 0]] as const) if (step) { const w = ways.way(name); for (let i = 7; i < w.dots.length; i += step) { const p = w.dots[i], o = w.half + 0.1; if (Math.hypot(p.x - AIR[0], p.z - AIR[1]) < 1.9 || (Math.hypot(p.x - CHURCH[0], p.z - CHURCH[1]) < 1.9 && p.z > CHURCH[1])) continue; kit.lamp(root, p.x - p.dz * o, p.z + p.dx * o, p.y - 0.01, 0.5) } }

  // ---------- trees: spruce up to about 800 metres, then bare birches, and then nothing ----------
  const VIEWS: [P2, number, number][] = [[AIR, 0.95, 3.4], [GOAL, 1.7, 1.9], [[FALL.x, FALL.z], 1.9, 4.6], [MINE, 1.5, 3.2], [CHURCH, 1.2, 2.2]], view = (x: number, z: number) => VIEWS.some(([[a, b], w, l]) => Math.abs(x - a - 0.12 * (z - b)) < w && z > b - 0.4 && z < b + l)
  const cells = new Map<string, P2[]>(), key = (x: number, z: number) => `${Math.floor(x / 0.5)},${Math.floor(z / 0.5)}`, close = (x: number, z: number, d: number) => { for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (const [u, v] of cells.get(key(x + a * 0.5, z + b * 0.5)) ?? []) if (Math.hypot(u - x, v - z) < d) return true; return false }
  for (let i = 0; i < 15000; i++) {
    const x = (dice(i, 1) * 2 - 1) * R, z = (dice(i, 2) * 2 - 1) * R; if (Math.hypot(x, z) > R - 0.35 || offIce(x, z) < 0.22) continue
    const y = ground(x, z); if (y > 4.7 || (y > 3.7 && dice(i, 3) > 0.42)) continue
    const thin = 0.5 + 0.5 * Math.sin(x * 0.9 + 1.3) * Math.sin(z * 0.8 + 0.4), near = Math.min(...homes.map(([a, b]) => Math.hypot(x - a, z - b))); if (dice(i, 3) > (near < 1.1 ? 0.3 : y < 0.75 ? 0.35 : 0.74 + 0.5 * thin)) continue
    const [u, v] = own(x, z); if ((Math.abs(u) < 1.75 && v > -4 && v < 3.3) || (Math.abs(u) < 2.35 && v > -1 && v < 1)) continue
    if (view(x, z) || slope(x, z) < 0.46 || !clear(x, z, 0.36) || near < 0.42 || ways.near(x, z).d < 0.22 || taken.some(([a, b, c]) => Math.hypot(x - a, z - b) < c + 0.1) || BROOK.some(([a, b]) => Math.hypot(x - a, z - b) < 0.45) || close(x, z, 0.285)) continue
    const k = key(x, z); cells.set(k, [...(cells.get(k) ?? []), [x, z]])
    if (y > 3.9 || dice(i, 5) > 0.86) birch(kit, root, x, z, 0.34 + 0.16 * dice(i, 6), y - 0.02)
    else { const t = kit.spruce(root, x, z, (y > 3 ? 0.34 : 0.44) + 0.26 * dice(i, 6), y - 0.03, { snow: dice(i, 8) > 0.45, color: ['#2a5148', '#25483f', '#315a4c'][i % 3] }); t.scale.x = t.scale.z = t.scale.y * 0.76 }
  }
}
