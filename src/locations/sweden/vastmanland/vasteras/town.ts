// The town around the finds: shops and offices inside the ring, red cottages by the river, the works by the railway, white flats by the harbour, and a town that would rather cycle.
import * as T from 'three'
import { TAU, dice, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { journey, pave } from '@/locations/norway/buskerud/kongsberg/ways'
import { doll, flag, home, limb, show } from '../../shared'
import { bus, train } from '../../vehicles'
import { cyclist } from '../models'
import { DOM, G, HALL, HILL, MOUND, OTTAR, R, SQUARE, TOMB, bare, half, kept, river, ways, wet, type Ground } from './land'
import { WHITE, autumn, concertHall, mound, ottar, pine, round, savings, station, steamer, stone, terrace, townHall, works, yacht } from './models'

type Env = Pick<World3D, 'kit' | 'root' | 'every'>
/** Who strolls through a show makes room for it: 0 is here, 1 is gone. */
export const busy = { tomb: 0, square: 0, park: 0, high: 0, quay: 0, hill: 0 }

function bridges(kit: Kit, root: T.Object3D) {
  for (const w of ways.all) { let since = 0; w.dots.forEach((p, i) => { const n = w.dots[i + 1]; if (!p.open || !n) return
    const turn = Math.atan2(-p.dz, p.dx); for (const s of [-1, 1]) { const g = kit.group(root, (p.x + n.x) / 2 - p.dz * s * (w.half + 0.02), (p.y + n.y) / 2, (p.z + n.z) / 2 + p.dx * s * (w.half + 0.02)); g.rotation.set(0, turn, Math.atan2(n.y - p.y, 0.1), 'YXZ'); kit.box(g, '#c3b9a8', 0.106, 0.1, 0.03, 0, -0.085, 0); kit.box(g, '#4c5a55', 0.106, 0.01, 0.01, 0, 0.07, 0); if (i % 3 === 0) kit.box(g, '#4c5a55', 0.009, 0.07, 0.009) }
    since += 0.1; if (since > 0.5 && p.y > 0.2 && ways.near(p.x, p.z, (o) => o !== w).d > 0.16) { since = 0; const g = kit.group(root, p.x, -0.1, p.z); g.rotation.y = turn; kit.box(g, '#c9c0b0', 0.08, p.y + 0.02, w.half * 1.6) } }) }
}

const WALLS = ['#efd9a8', '#e0a884', '#e9dfca', '#c9745a', '#f3ead4', '#c4cbbb', '#e3bb7c', '#f0e0bc', '#d59c7c', '#ddd6c8', '#d8ddd4', '#ecc9a8']
const CABINS = ['#a63c2c', '#b0432f', '#9b3628', '#e0ac4a', '#a63c2c', '#7f9f95', '#93362a', '#eee4cc', '#a63c2c']
const COATS = ['#c8503c', '#3f6f9a', '#d99a35', '#4f7d62', '#7d5a86', '#8a6a48', '#39506e', '#b8683f', '#5d6b74'], HAIR = ['#5a3f2a', '#c9a25a', '#2f2a2a', '#8a5a3a', '#d8c49a', '#8d8a86']
export function town({ kit, root, every }: Env, ground: Ground) {
  pave(kit, root, ways, ground); bridges(kit, root)
  const put = <O extends T.Object3D>(o: O, [x, z]: P2, turn = 0, size = 1, y = G) => { o.position.set(x, y, z); o.rotation.y = turn; o.scale.setScalar(size); return o }
  const plaza = (c: string, x: number, z: number, w: number, d: number, y = G - 0.03) => kit.box(root, c, w, 0.042, d, x, y, z)
  // Stora torget, the yard by the cathedral, and the space in front of the town hall.
  plaza('#cbbfae', SQUARE[0], SQUARE[1], 2.3, 1.7); for (let i = 0; i < 8; i++) kit.box(root, '#b8ab98', 0.014, 0.004, 1.68, SQUARE[0] - 0.98 + i * 0.28, G + 0.012, SQUARE[1]); for (let i = 0; i < 5; i++) kit.box(root, '#b8ab98', 2.26, 0.004, 0.014, SQUARE[0], G + 0.0125, SQUARE[1] - 0.66 + i * 0.33)
  plaza('#c9bca4', TOMB[0], TOMB[1], 2.6, 0.9, G - 0.031); plaza('#d3cab8', -0.35, 2.33, 1.3, 0.3, G - 0.032)
  const hall = put(townHall(kit, root), HALL, 0, 1.15); every((t) => hall.bells.forEach((b, i) => { b.rotation.z = 0.35 * Math.sin(t * 5 + i * 2) * Math.max(0, Math.sin(t * 0.35)) }))
  put(ottar(kit, root), OTTAR, 0.06); put(concertHall(kit, root), [1.25, 0.72]); put(station(kit, root), [2.82, 3.2], 0.7); put(savings(kit, root), [-2.32, -2.35])

  const homes: [number, number, number][] = [[-2.32, -2.35, 0.4], [-2.32, -2.05, 0.3], [2.82, 3.2, 0.5]]; let nr = 0
  const crossed = (x: number, z: number, w: number, d: number) => { for (const u of [-1, 0, 1]) for (const v of [-1, 0, 1]) if (ways.near(x + (u * w) / 2, z + (v * d) / 2).d < 0.05 || wet(x + (u * w) / 2, z + (v * d) / 2) < 0.12) return true; return false }
  const free = (x: number, z: number, r: number, road = r + 0.05) => Math.hypot(x, z) < R - 0.5 - r && !kept(x, z, r) && wet(x, z) > r + 0.14 && ways.near(x, z, (w) => !w.rail).d > road && ways.near(x, z, (w) => w.rail).d > r + 0.12 && homes.every(([a, b, c]) => Math.hypot(x - a, z - b) > c + r)
  // The Asea works, along the railway.
  for (const [x, z, w, d, a] of [[5.05, -0.9, 0.85, 0.42, 0.9], [4.35, -0.55, 0.9, 0.44, 0], [4.3, -1.2, 0.9, 0.44, 0], [4.2, -1.8, 0.8, 0.4, 0], [3.15, -0.75, 0.8, 0.44, 0], [6.62, -3.9, 0.7, 0.4, 1.5], [6.6, -5.2, 0.9, 0.4, 1.55], [6.0, -6.3, 0.8, 0.4, 1.2]] as const) if (!kept(x, z, 0.3) && ways.near(x, z).d > 0.24) { works(kit, root, x, z, Math.min(ground(x, z), G) - 0.01, w, d, a, ['#b4573d', '#a5503a', '#c06a4a'][Math.round(w * 20) % 3]); homes.push([x, z, 0.46]) }

  // ---------- inside the ring: plaster, in rows ----------
  const row = (x0: number, x1: number, z: number, d: number, tall = 1) => { for (let x = x0; x < x1 - 0.3; ) { const w = Math.min(x1 - x, 0.44 + 0.2 * dice(nr, 1)), c = x + w / 2; if (!kept(c, z, 0.14) && !crossed(c, z, w, d) && homes.every(([a, b, r]) => Math.hypot(c - a, z - b) > r + 0.22)) { put(stone(kit, root, WALLS[(nr * 5) % 12], w - 0.025, (0.3 + 0.2 * dice(nr, 2)) * tall, d, nr), [c, z], 0, 1, Math.min(ground(c, z), G) - 0.005); homes.push([c, z, Math.max(w, d) / 2 + 0.03]) } nr++; x += w } }
  for (let i = 0; i < 11; i++) { const z = -1.95 - i * 0.58; row(-3.3, -2.05, z, 0.34); row(-1.7, 1.45, z, 0.34, i < 5 ? 1.15 : 0.95); row(1.75, 5.9, z, 0.34, i < 5 ? 1.1 : 0.9) }
  row(-1.5, 2.1, -1.02, 0.34); row(-1.2, 2.1, -0.4, 0.34, 0.95); row(0.6, 2.2, 0.1, 0.32, 0.8); row(-0.4, 0.7, 0.55, 0.32, 0.8)
  // West of the river, below the hill.
  for (const [x0, x1, z] of [[-6.6, -5.5, -2.5], [-6.6, -5.4, -1.0], [-6.5, -4.7, -0.4], [-6.4, -4.2, 0.2], [-6.1, -3.6, 0.8], [-5.8, -3.2, 1.4], [-5.4, -4.0, 2.0], [-4.9, -3.9, 2.6]]) row(x0, x1, z, 0.32, 0.8)

  // ---------- the red cottages: Kyrkbacken north of the cathedral, and a handful by the river ----------
  const cabin = (x: number, z: number, turn: number, i: number, y = G, w = 0.22, d = 0.29) => { home(kit, root, 'falu', x, z, { w, d, h: 0.17 + 0.06 * dice(i, 4), y: y - 0.012, turn, i, chimney: i % 2 === 0, wall: CABINS[i % CABINS.length] }); homes.push([x, z, 0.26]) }
  for (let i = 0, a = 0; a < 8; a++) for (let b = 0; b < 7; b++, i++) { const z = -7 + b * 0.42 + 0.06 * (dice(i, 1) - 0.5), x = -6.9 + a * 0.52 + 0.12 * Math.sin(b * 1.7); const hs = [ground(x - 0.2, z), ground(x + 0.2, z), ground(x, z - 0.2), ground(x, z + 0.2)], y = Math.min(...hs); if (free(x, z, 0.23, 0.26) && Math.max(...hs) - y < 0.08) cabin(x, z, (dice(i, 5) > 0.5 ? Math.PI / 2 : 0) + 0.12 * (dice(i, 3) - 0.5), i, y) }
  for (const [i, x, z, a] of [[1, -3.0, -0.35, 0.7], [3, -2.5, -0.1, 0.75], [4, -2.62, 0.42, 0.65], [6, -2.1, 0.25, 2.2], [8, -2.05, -0.45, 0.1], [10, -2.05, 0.85, 0.7]] as const) if (free(x, z, 0.18, 0.18)) cabin(x, z, a, i)

  // ---------- the rest of the town ----------
  const cluster = (x: number, z: number, n: number, wide: number, seed: number, kind: 'wood' | 'flats' | 'work' = 'wood') => { for (let i = 0, k = 0; i < n * 9 && k < n; i++) { const a = i * 2.4 + seed, d = wide * Math.sqrt(i / (n * 2.6)), u = x + Math.cos(a) * d, v = z + Math.sin(a) * d, r = kind === 'wood' ? 0.25 : kind === 'flats' ? 0.36 : 0.44; if (!free(u, v, r)) continue; const hs = [ground(u - 0.15, v), ground(u + 0.15, v), ground(u, v - 0.15), ground(u, v + 0.15)], y = Math.min(...hs); if (Math.max(...hs) - y > 0.14) continue; k++
    if (kind === 'wood') cabin(u, v, 0.12 * (dice(i, seed) - 0.5) + (dice(i, seed + 2) > 0.5 ? Math.PI / 2 : 0), i + seed, y, 0.22, 0.27)
    else if (kind === 'flats') { homes.push([u, v, r]); kit.block(root, ['#ead2a0', '#d59c7c', '#e6e3da', '#c9745a'][(i + seed) % 4], 0.6, 0.34 + 0.24 * dice(i, seed), 0.27, u, v, { y: y - 0.015, turn: dice(i, seed) > 0.5 ? 0 : 0.5, roof: '#8a8580' }) }
    else { homes.push([u, v, r]); works(kit, root, u, v, y - 0.015, 0.74, 0.36, dice(i, seed) > 0.5 ? 0 : 0.5, ['#c3cac8', '#b4573d', '#9fb0b4'][(i + seed) % 3]) } } }
  cluster(-3.7, -9.3, 7, 1.2, 1); cluster(-6.4, -8.3, 8, 1.3, 2); cluster(-1.4, -9.7, 9, 1.4, 3); cluster(1.4, -9.2, 7, 1.1, 4, 'flats'); cluster(4.6, -7.7, 6, 1, 5, 'flats'); cluster(3.5, -11.4, 10, 1.6, 6); cluster(-2.4, -13.2, 9, 1.3, 7); cluster(-6.6, -12.3, 8, 1.4, 8); cluster(0.6, -13.6, 6, 0.9, 9); cluster(5.2, -11.6, 6, 1, 10, 'work')
  cluster(8.9, -5.6, 6, 0.9, 11); cluster(9.4, -2.5, 8, 1.1, 12, 'flats'); cluster(12.3, -5.6, 6, 1, 13); cluster(12.7, -1.5, 8, 1.2, 14); cluster(13.4, 1.6, 7, 1.1, 15); cluster(12, 5.1, 8, 1.2, 16); cluster(10.8, 4.4, 5, 0.9, 17); cluster(9.4, -0.6, 3, 0.7, 18, 'work'); cluster(8.4, -9.6, 7, 1.3, 19, 'work'); cluster(12.4, -11, 6, 1.1, 20, 'work'); cluster(11.4, 2.2, 3, 0.7, 21, 'work'); cluster(14.9, 3.4, 4, 0.8, 22)
  cluster(-10.6, 1.1, 9, 1.3, 23); cluster(-8.2, 1.4, 8, 1.2, 24); cluster(-12.5, -3.3, 9, 1.3, 25, 'flats'); cluster(-15, -3, 6, 1, 26); cluster(-9.5, 4.4, 5, 0.8, 27); cluster(-12.9, 4.2, 7, 1.2, 28); cluster(-6.1, 5.1, 9, 1.4, 29); cluster(-8.1, 6.8, 7, 1.1, 30, 'flats'); cluster(-11.6, -9, 7, 1.3, 31); cluster(-13.4, 1.8, 5, 0.9, 32, 'flats'); cluster(-4.7, 6.5, 7, 1.1, 33); cluster(-10.4, -4.4, 4, 0.8, 34); cluster(-15.2, 3.7, 5, 1, 35); cluster(-10.2, -8.2, 5, 1, 36)
  // White flats where the coal used to lie, and an office that goes round and round.
  for (const [x, z, a] of [[5.7, 5.75, 0.1], [6.25, 5.5, 0.1], [6.8, 5.05, 0.1], [7.25, 4.45, 0.15], [6.5, 4.4, 0.1], [7.45, 3.5, 0.1]] as const) if (wet(x, z) > 0.3 && ways.near(x, z).d > 0.22) { terrace(kit, root, x, z, ground(x, z) - 0.01, a); homes.push([x, z, 0.42]) }
  round(kit, root, 4.35, 3.55, ground(4.35, 3.55) - 0.01); homes.push([4.35, 3.55, 0.42])
  put(mound(kit, root), MOUND, 0, 1, ground(...MOUND) - 0.012)
  harbour(kit, root, every, ground); flag(kit, root, -3.31, G + 0.81, 3.35, 0.4)

  // ---------- trees: it is October ----------
  const planted: P2[] = [], room = (x: number, z: number, r: number) => planted.every(([a, b]) => Math.hypot(a - x, b - z) > r), line = river.getSpacedPoints(300)
  // Along the river, both sides, from the cathedral to the lake.
  line.forEach((p, i) => { if (i % 5) return; const n = line[Math.min(300, i + 1)], q = line[Math.max(0, i - 1)], a = Math.atan2(n.z - q.z, n.x - q.x); for (const s of [-1, 1]) { const o = half(p.z) + 0.2, x = p.x - Math.sin(a) * s * o, z = p.z + Math.cos(a) * s * o; if (Math.hypot(x, z) > R - 0.4 || bare(x, z, 0.05) || ways.near(x, z).d < 0.08 || wet(x, z) < 0.13 || homes.some(([a, b, c]) => Math.hypot(x - a, z - b) < c + 0.02) || !room(x, z, 0.3) || dice(i, s) < 0.25) continue; planted.push([x, z]); autumn(kit, root, x, z, 0.4 + 0.14 * dice(i, s + 3), ground(x, z) - 0.01, i + s) } })
  for (const [name, from, to] of [['ring', 0, 40], ['stora', 0, 8], ['kop', 1, 11], ['sjo', 0, 14], ['vasa', 4, 14], ['bjorn', 1, 9], ['vall', 1, 20]] as const) { const w = ways.way(name); for (let i = Math.round(from / 0.1); i < Math.min(w.dots.length, to / 0.1); i += 5) for (const s of [-1, 1]) { const p = w.dots[i], x = p.x - p.dz * s * (w.half + 0.1), z = p.z + p.dx * s * (w.half + 0.1); if (p.open || bare(x, z, 0) || ways.near(x, z).d < 0.06 || wet(x, z) < 0.16 || homes.some(([a, b, c]) => Math.hypot(x - a, z - b) < c + 0.02) || !room(x, z, 0.26)) continue; planted.push([x, z]); autumn(kit, root, x, z, 0.34 + 0.1 * dice(i, s), ground(x, z) - 0.01, i * 2 + s) } }
  const wood = (x: number, z: number, r: number, n: number, seed: number, mix = 0.4, from = 0.4) => { for (let i = 0; i < n; i++) { const a = dice(i, seed) * TAU, d = Math.sqrt(dice(i, seed + 7)) * r, u = x + Math.cos(a) * d, v = z + Math.sin(a) * d; if (Math.hypot(u, v) > R - 0.3 || bare(u, v, 0.1) || wet(u, v) < 0.2 || ways.near(u, v).d < 0.12 || homes.some(([e, f, c]) => Math.hypot(u - e, v - f) < c + 0.05) || !room(u, v, 0.27)) continue; planted.push([u, v]); const h = from + 0.28 * dice(i, seed + 3), y = ground(u, v) - 0.02; if (dice(i, seed + 5) < mix) autumn(kit, root, u, v, h * 1.05, y, i + seed); else pine(kit, root, u, v, h, y, i) } }
  // Vasaparken between the river and the town hall; the castle's park; Djäkneberget, bare once and now a wood; and the forests outside.
  wood(-1.5, 0.9, 1.1, 40, 1, 1, 0.42); wood(-1.4, 2.7, 0.8, 24, 2, 1, 0.42); wood(-3.1, 4.4, 1.2, 34, 3, 1, 0.42); wood(HILL[0], HILL[1] - 0.2, 2.4, 260, 4, 0.75, 0.4); wood(-1.8, 6.6, 1.5, 40, 5, 0.9); wood(-1.6, 8.3, 1.5, 30, 6, 0.9); wood(0.6, 5.6, 0.9, 18, 7, 0.9); wood(-9.6, 8.8, 2.2, 70, 8, 0.6); wood(0, 0, R, 1500, 9, 0.6, 0.34)
  wood(-13.5, -11, 4, 110, 10, 0.25); wood(-14, 9.5, 5, 210, 11, 0.25); wood(-9, 14, 3.4, 120, 12, 0.3); wood(14.5, 7.5, 2.5, 60, 13, 0.4); wood(8, -14.5, 4, 90, 14, 0.25); wood(15, -8.5, 2.4, 50, 15, 0.3); wood(-1, -16, 4, 60, 16, 0.25); wood(9.6, 12.5, 1.8, 70, 17, 0.5, 0.34); wood(6, 14, 0.8, 16, 18, 0.5, 0.34); wood(4.1, 15.3, 0.7, 12, 19, 0.5, 0.34)
  // Leaves that nobody has raked yet.
  for (let i = 0; i < 420; i++) { const [a, b] = planted[(i * 13) % planted.length], x = a + 0.3 * (dice(i, 41) - 0.5), z = b + 0.3 * (dice(i, 42) - 0.5); if (Math.hypot(a, b) > 11 || wet(x, z) < 0.12 || kept(x, z, 0) || homes.some(([e, f, c]) => Math.hypot(x - e, z - f) < c)) continue; const q = kit.disk(root, ['#e0a02f', '#c8562c', '#e8bd45'][i % 3], 0.022, 0.006, x, ground(x, z) + (ways.near(x, z).d < 0 ? 0.008 : 0.001), z, 0.02, 5); q.rotation.y = i }

  // Smoke, with a little wind from the lake.
  const pots = homes.filter((_, i) => i % 11 === 2).slice(0, 18).map(([x, z], i) => ({ x, z, i, y: ground(x, z) + 0.42, puffs: [0, 1].map(() => { const q = kit.live(root); kit.ball(q, '#f3efe8', 0.045); return q }) })); every((t) => pots.forEach(({ x, z, i, y, puffs }) => puffs.forEach((q, k) => { const u = (t * 0.12 + k / 2 + dice(i, 71)) % 1; q.position.set(x + 0.22 * u, y + 0.45 * u, z - 0.12 * u); show(q, Math.min(1, u * 6) * (1 - u), 0.6 + 1.2 * u) })))
  traffic({ kit, root, every }); people({ kit, root, every }, ground)
  return { homes }
}

/** The harbours: a marina behind its long pier, white ships for the islands, and a small lighthouse that shows them the way home. */
function harbour(kit: Kit, root: T.Object3D, every: World3D['every'], ground: Ground) {
  const pier = (a: P2, b: P2, w = 0.07, c = '#b08d68') => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), g = kit.group(root, (a[0] + b[0]) / 2, 0.05, (a[1] + b[1]) / 2); g.rotation.y = Math.atan2(-(b[1] - a[1]), b[0] - a[0]); kit.box(g, c, l, 0.022, w); for (let i = 0; i <= l / 0.4; i++) kit.disk(g, '#6d5846', 0.014, 0.13, -l / 2 + 0.03 + (i * (l - 0.06)) / Math.max(1, Math.floor(l / 0.4)), -0.11, 0, 0.014, 6) }
  // Boats lie on both sides of a pier with their noses in.
  const moor = (a: P2, b: P2, n: number, seed: number, first = 0.2) => { pier(a, b); const l = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / l, uz = (b[1] - a[1]) / l; for (let i = 0; i < n; i++) for (const s of [-1, 1]) { if (dice(i, seed + s) < 0.22) continue; const k = first + (i * (l - first - 0.1)) / Math.max(1, n - 1), x = a[0] + ux * k - uz * s * 0.21, z = a[1] + uz * k + ux * s * 0.21; if (wet(x, z) > -0.16) continue; const y = yacht(kit, root, ['#fbfbf8', '#eef3f5', '#2f5f8a', '#fbfbf8', '#b8432f'][(i + seed) % 5]); y.position.set(x, 0.004, z); y.rotation.y = Math.atan2(-ux * -s, -uz * s) } }
  moor([-3.1, 9.7], [-2.75, 11.6], 9, 1); moor([-2.2, 9.1], [-1.75, 11.2], 9, 2); moor([-1.2, 8.35], [-0.85, 10.5], 10, 3); moor([-4.6, 9.9], [-4.25, 11.9], 9, 4)
  moor([9.85, 3.3], [8.95, 3.5], 4, 5, 0.15); moor([9.5, 4.3], [8.45, 4.5], 5, 6, 0.15); moor([9.6, 5.3], [8.6, 5.7], 4, 7, 0.15)
  // The breakwater, and the red and white lighthouse at its end.
  pier([-5.5, 13.1], [-1.6, 12.2], 0.12, '#cfc8ba'); pier([-1.1, 12.05], [1.6, 10.6], 0.12, '#cfc8ba'); const l = kit.group(root, 3.6, 0, 8.9); kit.disk(l, '#a59f95', 0.17, 0.09, 0, -0.03, 0, 0.14, 9); kit.disk(l, WHITE, 0.075, 0.2, 0, 0.06, 0, 0.06, 12); kit.disk(l, '#c8402f', 0.071, 0.07, 0, 0.12, 0, 0.067, 12); kit.disk(l, '#fbfaf5', 0.08, 0.014, 0, 0.26, 0, 0.08, 12); kit.disk(l, kit.glow('#ffe08a', '#dff0f2'), 0.04, 0.05, 0, 0.274, 0, 0.04, 10); kit.cone(l, '#c8402f', 0.062, 0.06, 0, 0.324, 0, 12); kit.halo(l, '#ffd070', 0.9, 0, 0.3, 0, { strength: 0.8 }); pier([2.2, 8.0], [3.35, 8.8], 0.1)
  // Two white ships by the quay that have not made up their minds about the winter.
  for (const [x, z, a] of [[3.55, 6.65, 0.9], [5.35, 4.95, 0.95]]) { const s = steamer(kit, root); s.position.set(x, 0.01, z); s.rotation.y = a; s.scale.setScalar(0.85); s.userData.live = false }
  { const y = ground(1.2, 7.35); for (const [x, z, c] of [[0.75, 7.3, '#a63c2c'], [1.35, 7.25, '#eee4cc']] as const) if (ways.near(x, z).d > 0.18) home(kit, root, 'falu', x, z, { w: 0.24, d: 0.36, h: 0.16, y: Math.min(y, ground(x, z)) - 0.01, turn: 1.5, wall: c }) }
  const loop = (pts: P2[]) => new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), true, 'centripetal'), v = new T.Vector3(), w = new T.Vector3()
  const ship = steamer(kit, root), course = loop([[2.6, 9.2], [2.9, 12.2], [2.3, 14.4], [0.8, 15.2], [0.2, 13.4], [1.9, 12.2], [2.5, 10.4]]), sails = [[[4.5, 9.2], [6.8, 8.6], [8.6, 7.6], [9.8, 8.6], [10.9, 9.8], [8.6, 10.6], [6, 10.3]], [[-3.4, 14.6], [-2.6, 13.4], [-0.4, 13.2], [0.1, 15.2], [-1.4, 15.8], [-3.2, 15.6]]].map((c, i) => { const g = kit.live(root); yacht(kit, g, i ? '#2f5f8a' : '#fbfbf8', true).scale.setScalar(1.5); return { g, c: loop(c as P2[]), i } })
  const puffs = [0, 1, 2, 3].map(() => { const q = kit.live(root); kit.ball(q, '#e9e6e0', 0.05); return q })
  every((t) => { const go = (g: T.Object3D, c: T.CatmullRomCurve3, k: number) => { c.getPointAt(((k % 1) + 1) % 1, v); c.getTangentAt(((k % 1) + 1) % 1, w); g.position.set(v.x, 0.008 + 0.005 * Math.sin(t * 1.7 + k), v.z); g.rotation.set(0.03 * Math.sin(t * 1.3), Math.atan2(-w.z, w.x), 0) }; go(ship, course, t * 0.011); puffs.forEach((q, i) => { const k = (t * 0.3 + i / 4) % 1; course.getPointAt((((t - k * 2.6) * 0.011) % 1 + 1) % 1, v); q.position.set(v.x + 0.1 * k, 0.4 + 0.35 * k, v.z); show(q, Math.min(1, k * 6) * (1 - k), 0.5 + 1.3 * k) }); sails.forEach(({ g, c, i }) => { go(g, c, t * (0.011 + 0.003 * i)); g.rotation.x = 0.16 + 0.04 * Math.sin(t * 1.1 + i) }) })
}

interface Dot { x: number; y: number; z: number }
/** From one street to the next, the short way to where they meet. */
export function route(...names: string[]) {
  const dots = (n: string): Dot[] => { const d = [...ways.way(n.replace('-', '')).dots]; return n[0] === '-' ? d.reverse() : d }; let out = dots(names[0])
  for (const name of names.slice(1)) { const next = dots(name); let best = 9, a = 0, b = 0; out.forEach((p, i) => next.forEach((q, j) => { const d = Math.hypot(p.x - q.x, p.z - q.z); if (d < best - 1e-6) { best = d; a = i; b = j } })); out = [...out.slice(0, a), ...next.slice(b)] }
  return out
}
/** [route, what drives, where it is at second 0]. */
const DRIVES: [string[], string, number][] = [[['ring'], '#d8432f', 3], [['ring'], 'bus 4 Finnslätten', 24], [['ring'], '#f1ede2', 45], [['-ring'], '#3f7fc0', 12], [['-ring'], 'bus 1 Skälby', 52], [['-ring'], '#e9b63e', 33], [['e18'], '#f1ede2', 5], [['e18'], '#5a7f9a', 27], [['e18'], '#c8402f', 48], [['-e18'], '#2f4a66', 14], [['-e18'], '#d9dcdf', 38], [['-e18'], '#4f8a6a', 58], [['vasa'], '#8a2f3a', 20], [['-vasa'], 'bus 3 Flygplatsen', 47], [['sjo', 'malm'], '#c9ccd0', 8], [['-malm', '-sjo'], '#e88a4a', 30], [['sjo'], 'bus 5 Hälla', 41], [['stora', 'pil'], 'bus 1 Bjurhovda', 10], [['-pil', '-stora'], '#3f78b5', 36], [['vall'], '#e0a03a', 16], [['-vall'], '#5f6b74', 50], [['bjorn'], '#4f8a8a', 6], [['kop'], '#f1ede2', 22], [['skul'], '#b8432f', 44], [['outer'], '#3f7fc0', 2], [['hamm'], '#d9dcdf', 28]]
/** Those who cycle to work. Nearly everything is flat here, and they know it. */
const RIDES: [string[], number][] = [[['stora'], 4], [['-stora'], 15], [['-kop'], 9], [['kop'], 27], [['ring'], 12], [['-ring'], 30], [['ring'], 40], [['-sjo'], 6], [['sjo'], 25], [['-vasa'], 18], [['-pil', '-stora'], 3], [['stora', 'pil'], 44]]
function traffic({ kit, root, every }: Env) {
  const ROUND = 66, cars = DRIVES.map(([names, what, from]) => { const way = journey(route(...names)); let g: T.Object3D, size = 0.36, axle = 0.055
    if (what.startsWith('bus')) { g = kit.live(root); bus(kit, g, 'vl', { len: 0.46, h: 0.15, w: 0.12, y: 0.03, to: what.slice(4) }); size = 1; axle = 0.12 } else g = kit.car(root, what)
    return { way, g, from, size, axle, speed: Math.max(0.5, (way.long + 1) / ROUND), side: 0.062, stream: names.some((n) => /stora/.test(n)) } })
  const bikes = RIDES.map(([names, from], i) => { const way = journey(route(...names)), g = cyclist(kit, root, COATS[(i * 4) % 9], { cap: ['#e9e4d8', '#c8402f', '#2f4a66', '#e9b63e'][i % 4], legs: ['#3a4660', '#4a4247', '#5a6a58'][i % 3] }); return { way, g, from, i, stream: names.some((n) => /stora/.test(n)) } })
  const rail = ways.way('rail'), way = journey(rail.dots), sets = [{ s: train(kit, root, 'malar', 4, { to: ['Stockholm C', 'Örebro C'] }), v: 1.6 }, { s: train(kit, root, 'bergslagen', 3), v: 1.5 }], GAP = 0.47
  let stop = 0, best = 9; rail.dots.forEach((p, i) => { const d = Math.hypot(p.x - 3.05, p.z - 3.6); if (d < best) { best = d; stop = (i / (rail.dots.length - 1)) * way.long } })
  every((t) => {
    for (const { way, g, from, size, axle, speed, side, stream } of cars) { const s = ((t + from) % ROUND) * speed; g.visible = s < way.long && !(stream && busy.square > 0.5); if (g.visible) { way.put(g, s, side, 0.004, axle); g.scale.setScalar(Math.max(0.001, size * ramp(Math.min(s, way.long - s), 0.05, 0.4))) } }
    for (const { way, g, from, i, stream } of bikes) { const s = ((t * 0.55 + from * 1.3) % (way.long + 2)); g.visible = s < way.long && !(stream && busy.square > 0.5); if (g.visible) { way.put(g, s, 0.092, 0.004, 0.03); g.pedal(s * 26 + i); g.scale.setScalar(Math.max(0.001, 0.46 * ramp(Math.min(s, way.long - s), 0.05, 0.4))) } }
    const REST = 6, halves = (len: number, v: number) => (way.long - len) / v + REST, a = halves(sets[0].s.length * GAP, sets[0].v), b = halves(sets[1].s.length * GAP, sets[1].v), all = a + b + 10, k = (t + 16) % all
    sets.forEach(({ s: set, v }, j) => { const len = set.length * GAP, long = way.long - len, at = Math.min(long - 1, Math.max(1, (j ? way.long - stop : stop) - len / 2)), q = j ? k - a - 5 : k, h = at / v, trip = long / v + REST, s0 = q < h ? at * Math.sin((Math.max(0, Math.min(1, q / h)) * Math.PI) / 2) : q < h + REST ? at : at + (long - at) * (1 - Math.cos((Math.min(1, (q - h - REST) / ((long - at) / v)) * Math.PI) / 2)), s = j ? long - s0 : s0
      set.forEach((c, i) => { way.put(c, s + GAP / 2 + (set.length - 1 - i) * GAP, 0, 0.022, 0.13); c.visible = q >= 0 && q < trip }) })
  })
}

function people({ kit, root, every }: Env, ground: Ground) {
  const loop = (pts: P2[]) => new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), true, 'centripetal'), v = new T.Vector3(), w = new T.Vector3()
  // [where, whose show wants the place, how fast, how many]
  const walks: [P2[], keyof typeof busy, number, number][] = [[[[-4.5, -1.15], [-3.4, -1.02], [-2.6, -1.18], [-2.62, -1.3], [-3.4, -1.16], [-4.5, -1.28]], 'square', 0.02, 7], [[[-4.6, -2.75], [-3.4, -2.8], [-2.75, -2.75], [-2.75, -2.83], [-3.4, -2.9], [-4.6, -2.85]], 'tomb', 0.02, 4], [[[-0.95, 2.3], [0.25, 2.3], [0.25, 2.42], [-0.95, 2.42]], 'park', 0.022, 4], [[[-9.7, -0.95], [-9.2, -0.7], [-8.6, -0.85], [-8.7, -1.0], [-9.2, -0.86], [-9.6, -1.1]], 'hill', 0.02, 2], [[[8.35, 2.22], [10.3, 2.22], [10.3, 2.3], [8.35, 2.3]], 'quay', 0.022, 5]]
  const out = walks.flatMap(([pts, whose, speed, n], j) => { const c = loop(pts); return Array.from({ length: n }, (_, i) => { const q = i + j * 3, coat = COATS[(q * 2) % 9], d = doll(kit, root, coat, { trousers: ['#3a4660', '#4a4247', '#5a5148'][q % 3], hair: HAIR[q % 6], ...(q % 4 === 1 ? { hat: ['#8a3a30', '#39506e'][q % 2] } : {}) }), arms = [-1, 1].map((s) => limb(kit, d, coat, s)); if (q % 3 === 0) kit.disk(d, '#e9b63e', 0.085, 0.05, 0, 0.325, 0.004, 0.078, 12); return { d, arms, c, whose, speed: speed * (0.9 + 0.2 * dice(i, j)), from: i / n + 0.05 * dice(i, j + 3), i } }) })
  every((t) => out.forEach(({ d, arms, c, whose, speed, from, i }) => { const k = (t * speed + from) % 1; c.getPointAt(k, v); c.getTangentAt(k, w); show(d, 1 - busy[whose], 0.4); d.position.set(v.x, Math.max(ground(v.x, v.z), whose === 'square' || whose === 'tomb' || whose === 'park' ? G + 0.012 : 0) + 0.01 * Math.abs(Math.sin(t * 7 + i)), v.z); d.rotation.y = Math.atan2(w.x, w.z); arms.forEach((m, q) => (m.rotation.x = 0.5 * Math.sin(t * 7 + i + q * Math.PI))) }))
  // The jackdaws of the cathedral. They have a meeting round the spire several times a day, and never agree.
  const daws = Array.from({ length: 11 }, (_, i) => { const g = kit.live(root); kit.ball(g, '#2a2a33', 0.026, 0, 0, 0, 0.013, 0.013); kit.ball(g, '#6b7078', 0.012, 0.022, 0.008, 0); const wings = [-1, 1].map((s) => { const q = kit.live(g); kit.ball(q, '#23232b', 0.02, -0.003, 0, s * 0.032, 0.004, 0.034); return q }); return { g, wings, i } })
  every((t) => daws.forEach(({ g, wings, i }) => { const a = t * (0.5 + 0.07 * (i % 4)) + i * 0.75, r = 0.42 + 0.24 * dice(i, 1) + 0.12 * Math.sin(t * 0.6 + i); g.position.set(DOM[0] - 1.11 + Math.cos(a) * r, G + 1.55 + 0.7 * dice(i, 2) + 0.12 * Math.sin(t * 1.1 + i * 2), DOM[1] + Math.sin(a) * r); g.rotation.y = -a - Math.PI / 2; wings.forEach((q, s) => { q.rotation.x = (s ? -1 : 1) * 0.7 * Math.sin(t * 15 + i) }) }))
  const gulls = Array.from({ length: 4 }, () => kit.gull(root, 0, 0, 0, 0.45)); every((t) => gulls.forEach((g, i) => { const a = t * (0.3 + 0.05 * i) + i * 1.9, r = 1 + 0.35 * i; g.position.set(1.4 + Math.cos(a) * r * 1.3, 1.1 + 0.2 * i, 9.6 + Math.sin(a) * r * 0.8); g.rotation.y = -a - Math.PI / 2; g.flap(t * 6 + i) }))
}
