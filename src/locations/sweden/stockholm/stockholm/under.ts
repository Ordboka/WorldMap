// The blue line, deep in the rock. When somebody rides it, the city folds flat and the caves come up: seven stations, each painted by somebody else.
import * as T from 'three'
import { carries } from '@/core/voyage'
import { TAU, dice, lerp, ramp } from '@/engine/ease'
import type { Kit, P2, P3 } from '@/engine/kit'
import { onRails } from '@/engine/lane'
import type { World3D } from '@/engine/world'
import { doll } from '../../shared'
import { DOWN, R, wet, type Ground } from './land'
import { cast } from './stage'

/** The stations. The last three are pulled in a little, or they would lie outside the map. */
const STOPS: [x: number, z: number, name: string][] = [[-1.4, -6.25, 'Kungsträdgården'], [-6.4, -6.4, 'T-Centralen'], [-11.7, -4.6, 'Rådhuset'], [-16.2, -4.5, 'Fridhemsplan'], [-19, -7.3, 'Stadshagen'], [-18.3, -11.2, 'Västra skogen'], [-15.6, -14.1, 'Solna centrum']]
const line = new T.CatmullRomCurve3([[1.4, -6.2], ...STOPS, [-12.4, -15.6]].map(([x, z]) => new T.Vector3(x as number, 0, z as number)), false, 'centripetal'), LONG = line.getLength(), STEP = 0.09, N = Math.round(LONG / STEP)
/** Every step on the way: where, which way, and `r`, the way to the platform. That is on the right on the way out, and whoever looks on is always on the left. */
const rows = Array.from({ length: N + 1 }, (_, i) => { const p = line.getPointAt(i / N), t = line.getTangentAt(i / N); return { x: p.x, z: p.z, r: [-t.z, t.x] as P2, st: 0, k: 0, a: 0 } })
const stopAt = STOPS.map(([x, z]) => rows.reduce((b, p, i) => (Math.hypot(p.x - x, p.z - z) < Math.hypot(rows[b].x - x, rows[b].z - z) ? i : b), 0))
rows.forEach((row, i) => { stopAt.forEach((s, k) => { if (Math.abs(i - s) < Math.abs(i - stopAt[row.k])) row.k = k }); row.a = (stopAt[row.k] - i) * STEP; row.st = 1 - ramp(Math.abs(row.a), 1.35, 1.62) })

/** The far side of a tunnel and of a cave, from the floor over the top and down behind: [how far from the track, how high]. The caves lean back, so that the paint can be seen from above. */
const TUNNEL: P2[] = [[0.33, 0], [0.35, 0.16], [0.4, 0.3], [0.5, 0.4], [0.62, 0.45], [0.8, 0.45], [1.1, 0.3], [1.5, 0.08]], CAVE: P2[] = [[0.98, 0.07], [1.02, 0.35], [1.1, 0.62], [1.24, 0.88], [1.46, 1.1], [1.72, 1.17], [2.0, 0.95], [2.3, 0.08]], FOLDS = 21
const wall = (st: number, v: number): P2 => { const q = v * (CAVE.length - 1), i = Math.min(CAVE.length - 2, Math.floor(q)), f = q - i; return [0, 1].map((c) => lerp(lerp(TUNNEL[i][c], CAVE[i][c], st), lerp(TUNNEL[i + 1][c], CAVE[i + 1][c], st), f)) as P2 }
const at = (i: number, u: number, y: number): P3 => { const { x, z, r } = rows[Math.max(0, Math.min(N, Math.round(i)))]; return [x + r[0] * u, y, z + r[1] * u] }

/** So far above the water of the city that it does not shine through. */
const LOW = 0.05
const pick = <C>(all: C[], n: number) => all[Math.floor(n * all.length) % all.length], ROCK = ['#5d5666', '#544e5e', '#666070'], RED = '#d23a1c', BLUE = '#2456a8', GREEN = '#2f9a5c'
/** The paint of each station: `a` runs along the platform, `y` up the wall, and `n` is a number for this facet. */
const PAINT: ((a: number, y: number, n: number) => string)[] = [
  (a, y, n) => (y < 0.72 ? pick(['#b7b8a4', '#a9ad93', '#c4c4b4', '#9ca983'], n) : y < 0.8 ? (Math.floor(a / 0.11) % 2 ? '#22222a' : '#f1ece0') : pick(['#c8321f', '#c8321f', '#f1ece0', '#2a2a33', '#4f93c4', '#7fa83c', '#e88a3a'], dice(Math.floor(a / 0.2 + (Math.floor(y / 0.12) % 2) / 2), Math.floor(y / 0.12)))),
  (_, y, n) => (y < 0.93 ? pick(['#f4f4f0', '#eceeec', '#f8f7f2'], n) : pick([BLUE, '#2b62b8', '#214e9a'], n)),
  (_a, _y, n) => pick(['#c97a5b', '#bd6c4e', '#d48a69', '#c57253'], n),
  (_, y, n) => (y < 0.62 ? pick(['#5fa07c', '#6cab86', '#549371'], n) : pick(['#8f8072', '#9b8c7c', '#857668'], n)),
  (_a, _y, n) => pick(['#b3aea4', '#a7a298', '#bdb8ae'], n),
  (_, y, n) => (y < 0.5 ? pick(['#e7e1d2', '#dcd5c4'], n) : pick(['#a79f94', '#b3aba0', '#9b9388'], n)),
  (a, y, n) => (y < 0.34 + 0.13 * Math.abs(((a / 0.22 + 40) % 1) * 2 - 1) + 0.08 * Math.sin(a * 4) ? pick([GREEN, '#278a50', '#38a868'], n) : pick([RED, '#c42f15', '#e04a26', '#b82a14'], n)),
]
const FLOOR = ['#8a2f24', '#c9ccd2', '#8f6f62', '#8b9a94', '#a9adb2', '#c9c0ae', '#6d5a56']

export function under({ kit, root, every, waters }: Pick<World3D, 'kit' | 'root' | 'every' | 'waters'>, city: T.Object3D, high: Ground) {
  const deep = kit.live(root, 0, LOW, 0), pos: number[] = [], col: number[] = [], c = new T.Color()
  const face = (a: P3, b: P3, d: P3, tone: string) => { c.set(tone); for (const q of [a, b, d]) { pos.push(...q); col.push(c.r, c.g, c.b) } }, quad = (a: P3, b: P3, d: P3, e: P3, tone: (n: number) => string, n: number) => { face(a, b, d, tone(dice(n, 1))); face(b, e, d, tone(dice(n, 2))) }
  /** A strip along the whole way, between two distances from the track. */
  const strip = (u: (i: number) => number, v: (i: number) => number, y: (i: number) => number, y2: (i: number) => number, tone: (i: number, n: number) => string, on = (_: number) => true) => { for (let i = 0; i < N; i++) if (on(i)) { const c = tone(i, dice(Math.floor(i / 5) * 7 + u(i), 1)); quad(at(i, u(i), y(i)), at(i, v(i), y2(i)), at(i + 1, u(i + 1), y(i + 1)), at(i + 1, v(i + 1), y2(i + 1)), () => c, i) } }

  // The wall on the far side: rough rock, and wherever there is a platform, paint.
  const rough = Array.from({ length: N + 1 }, (_, i) => Array.from({ length: FOLDS }, (_, k) => { const [u, y] = wall(rows[i].st, k / (FOLDS - 1)), much = k && k < FOLDS - 1 ? 0.035 + 0.02 * rows[i].st : 0; return at(i, u + much * (dice(i, k) - 0.5) * 2, y + much * (dice(k, i + 9) - 0.5)) }))
  for (let i = 0; i < N; i++) for (let k = 0; k < FOLDS - 1; k++) { const { st, k: s, a } = rows[i], inner = k / (FOLDS - 1) < 0.66 && st > 0.55; quad(rough[i][k], rough[i][k + 1], rough[i + 1][k], rough[i + 1][k + 1], (n) => (inner ? PAINT[s](a + 60, (rough[i][k][1] + rough[i][k + 1][1]) / 2, n) : pick(ROCK, n)), i * 31 + k) }
  // The bed of the track, the low edge on this side, and the platforms.
  strip(() => -0.36, () => 0.36, () => 0, () => 0, (_, n) => pick(['#3b3843', '#35323d', '#413e49'], n)); strip(() => -0.43, () => -0.34, () => 0.17, () => 0, (_, n) => pick(ROCK, n)); strip(() => -0.8, () => -0.43, () => 0.15, () => 0.17, (_, n) => pick(ROCK, n)); strip(() => -1.5, () => -0.8, () => 0.03, () => 0.15, (_, n) => pick(ROCK, n))
  const edge = (i: number) => rows[i].st > 0.3, wide = (i: number) => wall(rows[i].st, 0)[0] + 0.03
  strip(() => 0.29, wide, () => 0.075, () => 0.075, (i, n) => { const { k, a } = rows[i]; return k === 0 && Math.abs(a) < 1.2 ? (Math.floor(a / 0.15) % 2 ? '#24242c' : '#efe9dc') : n > 0.5 ? FLOOR[k] : '#' + c.set(FLOOR[k]).multiplyScalar(0.95).getHexString() }, edge)
  strip(() => 0.29, () => 0.33, () => 0.079, () => 0.079, (i) => (rows[i].k === 5 ? pick(['#d8402f', '#f2c23a', '#2f7ab8', '#f4f1e6'], (Math.floor(i / 2) % 4) / 4) : '#f4f1e6'), edge); strip(() => 0.29, () => 0.29, () => 0.075, () => 0, () => '#77737c', edge)
  // The rock all round it, with the lakes and the sea above drawn on it, so that you know where you are.
  const CELL = 0.42, M = Math.ceil(R / CELL), spots = new Map<number, P3>(), spot = (i: number, j: number): P3 => { const k = (i + M) * (2 * M + 1) + j + M, old = spots.get(k); if (old) return old; const x = i * CELL, z = j * CELL, d = Math.max(1, Math.hypot(x, z) / (R - 0.05)), p: P3 = [x / d, 0.1 + 0.3 * dice(i, j) * ramp(near(x / d, z / d).d, 1.6, 3), z / d]; spots.set(k, p); return p }
  const near = (x: number, z: number) => { let d = 99, i = 0; for (let k = 0; k <= N; k += 3) { const a = rows[k].x - x, b = rows[k].z - z; if (a > d || a < -d || b > d || b < -d) continue; const e = Math.hypot(a, b); if (e < d) { d = e; i = k } } const { r, x: a, z: b, st } = rows[i], u = (x - a) * r[0] + (z - b) * r[1]; return { d, in: d < 2.4 && u > -0.8 && u < wall(st, 1)[0] - 0.25 && Math.abs((x - a) * r[1] - (z - b) * r[0]) < 0.4 } }
  for (let i = -M; i < M; i++) for (let j = -M; j < M; j++) { if (Math.hypot((i + 0.5) * CELL, (j + 0.5) * CELL) > R + CELL) continue; const x = (i + 0.5) * CELL, z = (j + 0.5) * CELL; if (near(x, z).in) continue; const q = [spot(i, j), spot(i, j + 1), spot(i + 1, j), spot(i + 1, j + 1)] as const; quad(...q, (n) => (wet(x, z) < 0 ? pick(['#35587a', '#305070', '#3a5f82'], n) : pick(['#4f4959', '#57505f', '#494353'], n)), i * 97 + j) }
  kit.mesh(deep, kit.colored(pos, col), '#ffffff'); kit.disk(deep, ROCK[1], R - 0.06, 0.03, 0, -0.04, 0, R - 0.06, 90)
  for (const u of [-0.11, 0.11]) for (let i = 0; i < N; i += 60) kit.tube(deep, '#9aa0a8', Array.from({ length: 16 }, (_, k) => at(Math.min(N, i + k * 4), u, 0.012)), 0.012)
  // A lamp every few metres, and a hole at either end where the tunnel goes on.
  for (let i = 8; i < N; i += 13) if (rows[i].st < 0.05) { const [x, y, z] = at(i, 0.36, 0.25); kit.ball(deep, kit.lit('#ffe2a0'), 0.022, x, y, z) }
  for (const [i, way] of [[4, -1], [N - 4, 1]] as const) { const [x, , z] = at(i, 0, 0), { r } = rows[i], g = kit.group(deep, x, 0, z); g.rotation.y = Math.atan2(-r[1] * way, r[0] * way); for (const [a, b, s] of [[0, -0.6, 0.6], [-0.5, -0.8, 0.45], [0.5, -0.75, 0.48], [0.1, -1.1, 0.42]]) kit.ball(g, ROCK[1], s, a, 0, b, s * 0.85); const hole: P2[] = [[-0.27, 0], [0.27, 0], [0.27, 0.24], [0.17, 0.38], [0, 0.43], [-0.17, 0.38], [-0.27, 0.24]]; kit.cut(g, ROCK[2], hole.map(([a, b]): P2 => [a * 1.35, b * 1.2]), 0.12, 0, 0, 0.02); kit.cut(g, '#121016', hole, 0.14, 0, 0, 0.03) }

  /** A place on the wall of station `s`, facing the platform and leaning back with the rock. `a` is to the right for whoever looks at it. */
  const on = (s: number, a: number, y: number, out = 0.02) => { let v = 0; while (v < 0.6 && wall(1, v)[1] < y) v += 0.01; const [u] = wall(1, v), [u2, y2] = wall(1, v + 0.08), [u1, y1] = wall(1, Math.max(0, v - 0.04)), i = stopAt[s] - a / STEP, [x, h, z] = at(i, u - out - 0.03, y), { r } = rows[Math.round(i)], g = kit.group(deep, x, h, z); g.rotation.set(-Math.atan2(u2 - u1, y2 - y1), Math.atan2(-r[0], -r[1]), 0, 'YXZ'); return g }
  /** A place on the platform. */
  const stand = (s: number, a: number, u = 0.7, live = false) => { const i = stopAt[s] - a / STEP, [x, y, z] = at(i, u, 0.077), { r } = rows[Math.round(i)], g = live ? kit.live(deep, x, y, z) : kit.group(deep, x, y, z); g.rotation.y = Math.atan2(-r[0], -r[1]); return g }
  STOPS.forEach(([, , name], s) => { for (const a of [-0.95, 0.95]) { const g = stand(s, a, 0.9); for (const k of [-0.19, 0.19]) kit.rod(g, '#22262f', [k, 0, 0], [k, 0.27, 0], 0.008); kit.sign(g, name, 0.075, 0, 0.27, 0.012, { bg: '#1c2f5e', ink: '#ffffff', font: '700 60px Arial, sans-serif' }) } })
  art(kit, on, stand)

  // People who have seen it before, and one who has not.
  const COATS = ['#e0503c', '#f2c23a', '#3f7fc0', '#ffffff', '#5a9a6c', '#c97aa0', '#2f3a4a']
  STOPS.forEach((_, s) => { for (let i = 0; i < 5; i++) { const a = -1.15 + i * 0.55 + 0.25 * dice(s, i), g = stand(s, a, 0.44 + 0.18 * dice(i, s + 3)); const p = doll(kit, g, COATS[(s * 3 + i) % 7], { skirt: i % 3 === 1 ? COATS[(s + i) % 7] : undefined, hair: ['#e2c07a', '#8a5a3a', '#4a3528', '#d9a85a'][(s + i) % 4], trousers: '#3a4660' }); p.scale.setScalar(0.5); p.rotation.y = i === 2 ? Math.PI : (dice(s, i + 8) - 0.5) * 1.6; p.userData.live = false } })

  // The way down, for whoever has a ticket.
  for (const [x, z, turn] of DOWN) { const g = carries(kit.group(city, x, high(x, z), z), 'metro-stockholm'); g.rotation.y = turn; kit.box(g, '#6a6f78', 0.34, 0.02, 0.24); kit.box(g, '#1d1a20', 0.26, 0.024, 0.15); for (let i = 0; i < 4; i++) kit.box(g, '#8d929b', 0.05, 0.028 - i * 0.001, 0.15, 0.1 - i * 0.055, 0, 0); for (const s of [-1, 1]) kit.box(g, kit.glass(), 0.3, 0.1, 0.012, 0, 0.02, s * 0.1); kit.box(g, '#2a4f8a', 0.36, 0.016, 0.26, 0, 0.2, 0); for (const a of [-0.15, 0.15]) for (const s of [-0.1, 0.1]) kit.rod(g, '#3a4450', [a, 0, s], [a, 0.2, s], 0.007); kit.rod(g, '#3a4450', [0.22, 0, 0.1], [0.22, 0.46, 0.1], 0.009); kit.disk(g, '#ffffff', 0.075, 0.02, 0.22, 0.5, 0.09, 0.075, 20).rotation.x = Math.PI / 2; kit.sign(g, 'T', 0.12, 0.22, 0.44, 0.114, { ink: '#1f5fb0', font: '900 100px Arial, sans-serif' }) }

  let open = 0, goal = 0; deep.visible = false; city.userData.folded = false; deep.userData.folded = true
  waters('metro-stockholm', { lane: onRails([[{ long: LONG, at: (d) => { const p = line.getPointAt(Math.min(1, Math.max(0, d / LONG))); return { x: p.x, y: LOW + 0.03, z: p.z } } }]], STOPS), size: 1.55, far: 1.45, hills: () => 0, names: 1.5, watch: (at) => { goal = at ? 1 : 0; city.userData.folded = !!at; deep.userData.folded = !at } })
  // The city goes flat, and then the caves come up. On the way out it is the other way round.
  every((_, dt) => { if (open === goal) return; open = goal > open ? Math.min(1, open + dt / 1.7) : Math.max(0, open - dt / 1.2); const up = 1 - ramp(open, 0, 0.5), down = ramp(open, 0.42, 1); city.visible = up > 0.001; city.scale.y = Math.max(0.001, up); deep.visible = down > 0.001; deep.scale.y = Math.max(0.001, down) })
}

/** What the artists made. The walls themselves are in `PAINT`. */
function art(kit: Kit, on: (s: number, a: number, y: number, out?: number) => T.Group, stand: (s: number, a: number, u?: number, live?: boolean) => T.Group) {
  // Kungsträdgården, Ulrik Samuelson, 1977: what is left of a palace, with moss on it, and a god of war from the roof of the House of Nobility.
  { const g = stand(0, 0.05, 0.86); kit.box(g, '#d9d4c6', 0.2, 0.09, 0.15); const m = cast({ kit }, kit.group(g, 0, 0.09, 0), '#e9e5da', { trousers: '#e9e5da', hair: '#e9e5da', skin: '#e9e5da' }, 0.72); kit.cone(m.g, '#d9d4c6', 0.09, 0.14, 0, 0.44, 0, 8); m.arms[1].rotation.x = -2.6; kit.rod(g, '#d9d4c6', [0.13, 0.02, 0.06], [0.13, 0.52, 0.06], 0.009); kit.disk(g, '#d9d4c6', 0.07, 0.015, -0.13, 0.24, 0.05, 0.07, 14).rotation.x = Math.PI / 2; for (const o of [m.g, ...m.arms]) o.userData.live = false }
  for (const a of [-1.2, -0.62, 0.5, 1.2]) { const g = on(0, a, 0.7, 0.0); for (let i = 0; i < 7; i++) kit.ball(g, i % 2 ? '#6f9a3a' : '#86b04a', 0.045 - 0.003 * i, 0.04 * Math.sin(i * 2 + a * 9), -i * 0.075, 0.01) }
  for (const a of [-0.35, 0.8]) { const g = on(0, a, 0.5, 0.02); kit.box(g, '#1d2430', 0.08, 0.02, 0.07, 0, 0.13, 0.03); kit.box(g, kit.lit('#7fd0f4'), 0.06, 0.12, 0.05, 0, 0.01, 0.03); kit.box(g, '#1d2430', 0.05, 0.015, 0.05, 0, -0.005, 0.03) }
  { const g = stand(0, -0.62, 0.84); for (const [x, h] of [[-0.1, 0.34], [0.06, 0.2]] as const) { kit.disk(g, '#cfc8b6', 0.045, h, x, 0, 0, 0.04, 10); kit.box(g, '#dcd6c6', 0.11, 0.025, 0.11, x, h, 0) } }
  // T-Centralen, Per Olof Ultvedt, 1975: big calm leaves, and the people who dug the cave.
  for (const [a, h, lean] of [[-1.25, 0.85, 0.1], [-0.78, 0.72, -0.12], [0.62, 0.8, 0.1], [1.2, 0.86, -0.08]] as const) { const g = on(1, a, 0.1, 0.03), q = (k: number): P3 => [lean * Math.sin(k * 5) + 0.03 * Math.sin(k * 9), k * h, 0]; kit.tube(g, BLUE, Array.from({ length: 9 }, (_, i) => q(i / 8)), 0.014); for (let i = 1; i < 9; i++) for (const s of [-1, 1]) { const [x, y] = q(i / 8), leaf = kit.group(g, x, y, 0.004); leaf.rotation.z = s * -0.95; kit.cut(leaf, BLUE, [[0, 0], [0.04, 0.07], [0, 0.18], [-0.04, 0.07]], 0.012) } }
  for (const [a, job] of [[-0.3, 0], [0.02, 1], [0.32, 2]] as const) { const g = on(1, a, 0.13, 0.03); g.scale.setScalar(1.35); kit.cut(g, BLUE, [[-0.05, 0.16], [0.05, 0.16], [0.06, 0.3], [-0.06, 0.3]], 0.01); kit.disk(g, BLUE, 0.042, 0.01, 0, 0.355, 0, 0.042, 14).rotation.x = Math.PI / 2; kit.box(g, BLUE, 0.13, 0.016, 0.01, 0, 0.378, 0); for (const s of [-1, 1]) kit.cut(g, BLUE, [[s * 0.012, 0.17], [s * 0.05, 0.17], [s * 0.065, 0], [s * 0.025, 0]], 0.01); const arm = kit.group(g, 0.045, 0.27, 0.002); arm.rotation.z = [0, 0.7, -0.4][job]; kit.box(arm, BLUE, 0.13, 0.026, 0.01, 0.06, -0.013, 0); kit.box(arm, BLUE, [0.16, 0.02, 0.05][job], [0.04, 0.17, 0.06][job], 0.01, 0.15, [-0.02, -0.07, -0.03][job], 0) }
  // Rådhuset, Sigvard Olsson, 1975: the rock as it was, the foot of a chimney, a pile of wood, and baskets that somebody forgot.
  { const g = stand(2, 0.12, 0.82); kit.lathe(g, '#b0573c', [[0.21, 0], [0.21, 0.1], [0.17, 0.12], [0.17, 0.42], [0.2, 0.45], [0.2, 0.52], [0, 0.52]], 0, 0, 0, 8) }
  { const g = on(2, -0.62, 0.16, 0.04); for (let r = 0; r < 4; r++) for (let i = 0; i < 4 - r; i++) kit.disk(g, r % 2 ? '#33254a' : '#3c2d56', 0.036, 0.07, (i - (3 - r) / 2) * 0.1, r * 0.085, 0.03, 0.046, 10) }
  { const g = stand(2, 0.75, 0.88); for (let r = 0; r < 5; r++) for (let i = 0; i < 6; i++) { const m = kit.disk(g, i % 2 ? '#d9b27a' : '#c99a60', 0.032, 0.16, (i - 2.5 + (r % 2) / 2) * 0.066, 0.034 + r * 0.058, 0, 0.032, 8); m.rotation.x = Math.PI / 2 } }
  for (const a of [-1.15, -0.3, 1.2]) kit.tube(on(2, a, 0.1, 0.02), '#ecd9c4', Array.from({ length: 8 }, (_, i): P3 => [0.03 * Math.sin(i * 1.9 + a), i * 0.11, 0]), 0.012)
  // Fridhemsplan, Ingegerd Möller, 1975: the sea. A sailing boat on dry land, a compass, and small waves on the wall.
  { const g = stand(3, 0.1, 0.82), hull = kit.cut(g, '#a8612f', [[-0.3, 0.13], [0.36, 0.15], [0.24, 0.03], [-0.24, 0.03]], 0.15, 0, 0, 0); void hull; kit.box(g, '#f4f1e6', 0.6, 0.016, 0.17, 0.02, 0.13, 0); kit.rod(g, '#d9b27a', [0.03, 0.14, 0], [0.03, 0.84, 0], 0.011); kit.cut(g, '#fbf8ef', [[0.05, 0.2], [0.33, 0.2], [0.05, 0.8]], 0.01); kit.cut(g, '#f0e6d0', [[0.01, 0.22], [-0.25, 0.22], [0.01, 0.7]], 0.01); for (const s of [-0.16, 0.18]) kit.box(g, '#6a4a34', 0.03, 0.05, 0.18, s, 0, 0) }
  { const g = on(3, -0.72, 0.5, 0.03); kit.disk(g, '#f4f1e6', 0.2, 0.012, 0, 0, 0, 0.2, 28).rotation.x = Math.PI / 2; for (let i = 0; i < 8; i++) { const q = kit.group(g, 0, 0, 0.014); q.rotation.z = (i / 8) * TAU; kit.cut(q, i % 2 ? '#c89a3a' : i ? '#24406f' : '#d8402f', [[-0.03, 0.02], [0.03, 0.02], [0, i % 2 ? 0.11 : 0.18]], 0.008) } }
  for (let i = 0; i < 16; i++) { const a = -1.3 + i * 0.175; if (Math.abs(a + 0.72) < 0.27) continue; const g = on(3, a, 0.2 + 0.36 * dice(i, 4), 0.02); g.rotateZ((dice(i, 6) - 0.5) * 1.4); kit.tube(g, i % 2 ? '#d8402f' : '#2f62b0', Array.from({ length: 6 }, (_, k): P3 => [k * 0.024 - 0.06, 0.016 * Math.sin(k * 2.2), 0]), 0.009) }
  // Stadshagen, Lasse Lindqvist, 1975: pleated tin. From one side Sweden plays football, from the other side it is Denmark.
  for (const [n, a] of [-0.98, -0.33, 0.33, 0.98].entries()) { const g = on(4, a, 0.2, 0.05), W = 0.52, H = 0.5; kit.box(g, '#d9dde0', W + 0.04, H + 0.04, 0.012, 0, -0.02, -0.01); for (let i = 0; i < 10; i++) for (const s of [-1, 1]) { const x = (i - 4.5) * (W / 10) + s * (W / 40), mid = Math.abs(i - 4.5), q = kit.box(g, s < 0 ? (n % 2 ? (mid < 1.5 ? '#f4f1e6' : '#7fb8dc') : mid < 1.5 ? '#f2c23a' : '#2f62b0') : n % 2 ? (mid < 1.5 ? '#2f7a4a' : '#dfe9ee') : mid < 1.5 ? '#f4f1e6' : '#c8321f', W / 18, H, 0.006, x, 0, 0.018); q.rotation.y = s * -0.75 } }
  // Västra skogen, Sivert Lindblom, 1975: tiles in every colour, and his own profile, as high as the cave.
  { const g = on(5, 0.1, 0.12, 0.05), P: [number, number][] = [[0.3, 0], [-0.1, 0], [-0.12, 0.14], [-0.24, 0.16], [-0.25, 0.25], [-0.22, 0.28], [-0.27, 0.32], [-0.23, 0.38], [-0.34, 0.45], [-0.23, 0.6], [-0.22, 0.76], [-0.08, 0.92], [0.16, 0.94], [0.32, 0.8], [0.34, 0.55], [0.26, 0.3]]; kit.cut(g, '#e9b63e', P, 0.05); const half = P.map(([x, y]): [number, number] => [x * 0.72 + 0.045, y * 0.8 + 0.06]); kit.cut(g, '#c8402f', half, 0.06, 0, 0, 0.012); kit.cut(g, '#2f7ab8', P.map(([x, y]): [number, number] => [x * 0.44 + 0.08, y * 0.58 + 0.13]), 0.07, 0, 0, 0.024) }
  for (const [n, a] of [-1.2, -0.85, -0.5, 0.65, 0.95, 1.25].entries()) { const g = on(5, a, 0.12, 0.04), c = [['#d8402f', '#f4f1e6'], ['#2f7ab8', '#f2c23a'], ['#3f9a6a', '#f4f1e6']][n % 3]; for (let i = 0; i < 6 + (n % 3); i++) kit.box(g, c[i % 2], 0.2 - 0.014 * i, 0.062, 0.05, 0, i * 0.066, 0.01) }
  // Solna centrum, Karl-Olov Björk and Anders Åberg, 1975: a kilometre of spruce under a red sky, and small rooms that tell what became of the countryside.
  for (let i = 0; i < 24; i++) { const a = -1.32 + i * 0.115, h = 0.2 + 0.2 * dice(i, 3), g = on(6, a, 0.2 + 0.1 * dice(i, 7), 0.0); for (let k = 0; k < 3; k++) kit.cut(g, pick(['#1f7a46', '#278a50', '#1a6a3c'], dice(i, 5)), [[-0.075 + k * 0.02, k * h * 0.27], [0.075 - k * 0.02, k * h * 0.27], [0, h * (0.5 + k * 0.25)]], 0.014) }
  for (const [n, a] of [-0.6, 0.55].entries()) { const g = on(6, a, 0.17, 0.09); kit.box(g, '#2a2024', 0.32, 0.24, 0.05); kit.box(g, kit.lit(n ? '#ffd58a' : '#bfe4f2'), 0.28, 0.2, 0.012, 0, 0.02, 0.024); kit.box(g, n ? '#a8301f' : '#6a4a34', 0.09, 0.07, 0.03, -0.05, 0.02, 0.034); kit.cut(g, '#33303a', [[-0.055, 0], [0.055, 0], [0, 0.045]], 0.03, -0.05, 0.09, 0.034); kit.cone(g, '#1f7a46', 0.03, 0.11, 0.07, 0.02, 0.036, 6) }
}
