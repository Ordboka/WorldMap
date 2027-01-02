// The houses of Falun: stone round the square, small red cottages where the miners lived, the buildings of the mine, two hills for people who like to fall slowly, and gold leaves on all of it.
import { carries } from '@/core/voyage'
import * as T from 'three'
import { TAU, dice, lerp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { eaves } from '../../eaves'
import { FALU, WHITE, flag, home } from '../../shared'
import { ARENA, CHURCH, HILLZ, HOME, KRISTINE, MEADOW, MUSEUM, OFFICE, PIT, R, ROPES, SHAFT, SQUARE, STATION, WHEEL, YARD, inland, landing, level, pit, pitted, rim, ways } from './land'
import { IRON, STONE, TAR, birch, castle, creutz, hyttnas, kare, kristine, maple, office, oldChurch, oscar, pivot, slag, station, wheelhouse } from './models'

type Height = (x: number, z: number) => number
export type Town = ReturnType<typeof town>
const PLASTER = ['#e3bd84', '#d99a6c', '#efe3c4', '#c9785a', '#d8cfae', '#e8c98a', '#b9604a', '#f1ead8'], VILLA = [FALU, '#dfb45c', '#e9e2d0', FALU, '#a3b59a', '#d9a05a', FALU, FALU], ROOF = ['#5b5560', '#a4533d', '#94503f', '#4d4a50'], TOPS = ['#a5574a', '#6f7680', '#8f5648', '#7a7f86']
/** Where the snow lies when there is any: the straight before the grandstand. */
export const TRACK = ARENA[1] + 0.12

export function town(kit: Kit, root: T.Object3D, ground: Height) {
  const taken: [number, number, number][] = [[...PIT, 2.35], [...SHAFT, 0.62], [...WHEEL, 0.6], [-4.2, 6.5, 0.8], [...OFFICE, 1.3], [...MEADOW, 1.0], [...ARENA, 1.5], [7.6, -7.4, 1.0], [6.6, -7.4, 1.1], [8.8, -7.4, 1.2], [10.1, -7.3, 0.6], [...HOME, 1.3], [11.75, -5.4, 0.95], [11.85, -4.3, 1.0], [12.05, -3.3, 1.0], [12.75, -4.7, 0.8], [11.9, -2.2, 0.5], [5.9, -4.4, 1.2], [5.95, -3.5, 1.1], [-1.2, 0.7, 0.45], [-1.7, 1.75, 0.75], [-0.5, 0.02, 0.4], [-0.65, -3.2, 0.7], [-1.4, -3.25, 0.5], [-0.6, -2.4, 0.45], [-8.75, 7.35, 0.55], [-6.4, 7.5, 0.6], [-7.0, 9.45, 0.7], [-5.95, 8.8, 0.6], [-6.6, 10.4, 0.85], [-1.3, 5.4, 0.6], [...SQUARE, 0.85], [...KRISTINE, 0.7], [...MUSEUM, 0.55], [...CHURCH, 0.9], [...YARD, 0.8], [...ROPES, 1.12], [-1.5, 6.9, 0.6], [...STATION, 0.8], [-9.65, 4.7, 0.45], [-6.9, 2.55, 0.55], [-9.05, 2.95, 0.35], [-2.35, 7.15, 0.4]]
  /** Stands on the highest of its corners, with stone under the others. */
  const stand = (x: number, z: number, turn: number, w: number, d: number) => { const c = Math.cos(turn), s = Math.sin(turn), ys = [-1, 0, 1].flatMap((a) => [-1, 0, 1].map((b) => { const u = (a * w) / 2, v = (b * d) / 2; return ground(x + u * c + v * s, z - u * s + v * c) })), lo = Math.min(...ys), y = Math.max(...ys) + 0.012; return { y, lo, base() { const g = kit.group(root, x, lo - 0.05, z); g.rotation.y = turn; kit.box(g, STONE, w + 0.03, y - lo + 0.05, d + 0.03) } } }
  const put = <O extends T.Object3D>(o: O, [x, z]: P2, y: number, turn = 0, size = 1) => { o.position.set(x, y, z); o.rotation.y = turn; o.scale.setScalar(size); return o }

  // ---------- the mine ----------
  pit(kit, root); const E = level(PIT) + 0.012
  const lave = put(creutz(kit, root), SHAFT, E, 0.12), wheel = put(wheelhouse(kit, root), WHEEL, E, Math.PI / 2)
  put(office(kit, root), OFFICE, E, -0.72, 0.92); put(castle(kit, root), [-9.65, 4.7], E, 1.4); put(pivot(kit, root), [-9.05, 2.95], E); put(oscar(kit, root), [-2.35, 7.2], ground(-2.35, 7.2) - 0.03, 0.2, 0.9)
  { const w = put(wheelhouse(kit, root), [-6.9, 2.55], E, -0.6, 0.7); w.name = 'fredrik' }
  // The rods that carried the power of the wheel to the pumps: over trestles, back and forth.
  const rods = kit.live(root); for (const z of [-0.05, 0.05]) kit.rod(rods, '#8a5f3c', [SHAFT[0] + 0.32, E + 0.3, SHAFT[1] - 0.03 + z], [WHEEL[0] - 0.42, E + 0.3, WHEEL[1] + z], 0.012)
  kit.rod(root, '#6b4a35', [SHAFT[0] + 0.45, E, SHAFT[1] - 0.12], [SHAFT[0] + 0.45, E + 0.3, SHAFT[1] - 0.02], 0.012); kit.rod(root, '#6b4a35', [SHAFT[0] + 0.45, E, SHAFT[1] + 0.06], [SHAFT[0] + 0.45, E + 0.3, SHAFT[1] - 0.02], 0.012)
  // A red fence all the way round, because of what is on the other side of it.
  const guests = kit.live(root), fence = kit.live(root); for (let i = 0; i < 60; i++) { const [a, b] = [i, i + 1].map((k) => { const w = (k / 60) * TAU, r = rim(w) * 1.09; return [PIT[0] + Math.cos(w) * r, PIT[1] + Math.sin(w) * r] }); kit.rod(fence, FALU, [a[0], E - 0.02, a[1]], [a[0], E + 0.11, a[1]], 0.01); for (const h of [0.055, 0.1]) kit.rod(fence, FALU, [a[0], E + h, a[1]], [b[0], E + h, b[1]], 0.007) }
  { const [x, z] = [OFFICE[0] + 1.35, OFFICE[1] + 0.75]; kit.box(root, STONE, 0.42, 0.1, 0.24, x, ground(x, z) - 0.03, z).rotation.y = 0.5; const k = kare(kit, root, 1.35, '#b98a56'); k.position.set(x, ground(x, z) + 0.07, z); k.rotation.y = 0.5; k.plain.visible = false; k.red.visible = true; taken.push([x, z, 0.35]) }
  // The path down into it, and the hut at the bottom where they give you a helmet.
  const path: T.Vector3[] = []; { let last: [number, number, number] | undefined; for (let i = 0; i <= 26; i++) { const a = -0.9 + i * 0.13, k = lerp(0.95, 0.44, i / 26), x = PIT[0] + Math.cos(a) * rim(a) * k, z = PIT[1] + Math.sin(a) * rim(a) * k, y = ground(x, z) + 0.035; if (last) { kit.rod(root, '#c9a878', last, [x, y, z], 0.035) } last = [x, y, z]; path.push(new T.Vector3(x, y + 0.03, z)) } }
  // In the evening the way down is lit.
  for (let i = 1; i < path.length; i += 4) { const q = path[i]; kit.ball(root, kit.glow('#ffcf7a', '#f4ead2', 2.2), 0.024, q.x, q.y + 0.04, q.z).castShadow = false; if (i % 8 === 1) kit.halo(root, '#ffb85c', 1.1, q.x, q.y + 0.1, q.z, { strength: 0.42 }) }
  const hut = home(kit, root, 'falu', PIT[0] - 0.28, PIT[1] - 0.2, { w: 0.22, d: 0.28, h: 0.13, y: ground(PIT[0] - 0.28, PIT[1] - 0.2) - 0.01, turn: 0.7 }); hut.name = 'hut'
  const heaps: [number, number, number, number][] = [[-3.95, 7.55, 0.42, 0.42], [-4.4, 8.6, 0.5, 0.5], [-8.5, 8.2, 0.34, 0.3], [1.3, 4.5, 0.36, 0.3], [2.4, 3.7, 0.3, 0.26], [-3.2, 9.2, 0.38, 0.34], [0.55, 7.3, 0.32, 0.28]]
  heaps.forEach(([x, z, r, h], i) => { if (ways.near(x, z).d < r * 0.9 || inland(x, z) < r * 0.6) return; slag(kit, root, x, ground(x, z), z, r, h, i); taken.push([x, z, r + 0.08]) })

  // ---------- what everybody knows ----------
  put(kristine(kit, root), KRISTINE, level(KRISTINE), -0.14, 0.9); put(oldChurch(kit, root), CHURCH, level(CHURCH), 0.05); put(carries(station(kit, root), 'dala'), [STATION[0], STATION[1] - 0.04], level(STATION), 0.02)
  kit.box(root, '#c9c2b4', 1.5, 0.05, 0.14, STATION[0] + 0.05, level(STATION) - 0.01, STATION[1] + 0.27)
  // The square with the town hall on it, plaster and a small clock tower.
  { const [x, z] = SQUARE, y = level(SQUARE); kit.box(root, '#c3b8a6', 1.3, 0.42, 1.02, x, y - 0.402, z + 0.08); for (let i = 0; i < 8; i++) kit.box(root, '#b3a793', 1.3, 0.004, 0.012, x, y + 0.017, z - 0.38 + i * 0.13); const h = kit.group(root, x + 0.8, y, z + 0.02); h.rotation.y = -Math.PI / 2; h.scale.setScalar(0.9); kit.block(h, '#e8c98a', 0.86, 0.36, 0.28, 0, 0, { roof: '#8f5648', trim: '#f6ecd6', lit: 0.6 }); kit.box(h, '#e8c98a', 0.16, 0.5, 0.16, 0, 0, 0.06); kit.disk(h, WHITE, 0.05, 0.012, 0, 0.43, 0.142, 0.05, 14).rotation.x = Math.PI / 2; kit.lathe(h, '#6fa592', [[0.12, 0], [0.09, 0.05], [0.03, 0.1], [0.03, 0.17], [0, 0.26]], 0, 0.5, 0.06, 8) }
  // Dalarna's museum, by the river.
  { const g = kit.group(root, MUSEUM[0], level(MUSEUM), MUSEUM[1]); g.rotation.y = -0.35; kit.box(g, STONE, 0.76, 0.25, 0.48, -0.02, -0.24, 0); kit.block(g, '#d9c9a5', 0.7, 0.26, 0.42, 0, 0, { roof: '#6fa592', trim: '#efe6d2', lit: 0.5 }); kit.block(g, '#c9b48e', 0.36, 0.38, 0.34, -0.26, 0.05, { roof: '#6fa592', trim: '#efe6d2', lit: 0.5 }) }
  const cottage = put(hyttnas(kit, root), HOME, level(HOME), 0.12, 0.92)

  // ---------- the ski jumps ----------
  const tables = HILLZ.map((z, i) => {
    // The hill, the table where they take off, and the tower that nobody looks down from twice.
    const big = i === 0, half = big ? 0.2 : 0.16, g = kit.group(root), n = 14, x0 = 5.7, x1 = big ? 8.0 : 7.75, top = big ? 1.95 : 1.4, long = big ? 1.75 : 1.4, turf = (a: number, b: number, c: string, w: number, up: number) => { const pos: number[] = []; for (let k = 0; k < n; k++) { const [p, q] = [k, k + 1].map((m) => lerp(a, b, m / n)), y = (v: number, s: number) => Math.max(landing(v), ground(v, z + s)) + up; for (const v of [[p, -w], [p, w], [q, -w], [q, -w], [p, w], [q, w]]) pos.push(v[0], y(v[0], v[1]), z + v[1]) } const m = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)); m.computeVertexNormals(); kit.mesh(g, m, new T.MeshStandardMaterial({ color: c, roughness: 0.9, side: T.DoubleSide })) }
    turf(x0, x1, '#5f9a4c', half, 0.03); turf(6.5, 6.53, '#d8402f', half, 0.036)
    for (const s of [-1, 1]) for (let k = 0; k < n; k++) { const a = lerp(x0, x1, k / n), b = lerp(x0, x1, (k + 1) / n), y = (v: number) => Math.max(landing(v), ground(v, z + s * half)) + 0.05; kit.rod(g, WHITE, [a, y(a) + 0.03, z + s * half], [b, y(b) + 0.03, z + s * half], 0.014) }
    const lip = new T.Vector3(x1 + 0.12, landing(x1 + 0.12) + 0.2, z), gate = new T.Vector3(lip.x + long, lip.y + top * 0.72, z)
    kit.box(g, '#8b8f96', 0.3, 0.42, half * 1.4, lip.x + 0.16, lip.y - 0.44, z)
    const run = Array.from({ length: 13 }, (_, k) => { const u = k / 12; return new T.Vector3(lerp(lip.x, gate.x, u), lip.y + (gate.y - lip.y) * (u * 0.55 + 0.45 * u * u), z) })
    for (let k = 1; k < run.length; k++) { const a = run[k - 1], b = run[k], m = kit.box(g, '#7d8289', a.distanceTo(b) + 0.015, 0.05, half * 1.1, (a.x + b.x) / 2, (a.y + b.y) / 2 - 0.05, z); m.rotation.z = Math.atan2(b.y - a.y, b.x - a.x); for (const s of [-1, 1]) { const e = kit.box(g, WHITE, a.distanceTo(b) + 0.015, 0.05, 0.014, (a.x + b.x) / 2, (a.y + b.y) / 2 - 0.02, z + s * half * 0.58); e.rotation.z = m.rotation.z } const t = kit.box(g, '#dfe6ea', a.distanceTo(b) + 0.015, 0.056, half * 0.5, (a.x + b.x) / 2, (a.y + b.y) / 2 - 0.05, z); t.rotation.z = m.rotation.z }
    const feet = ground(gate.x + 0.1, z); for (const s of [-1, 1]) for (const u of [0, 0.2]) kit.box(g, IRON, 0.045, gate.y - feet + 0.2, 0.045, gate.x + 0.02 + u, feet - 0.05, z + s * half * 0.55); kit.box(g, '#59606b', 0.3, 0.2, half * 1.5, gate.x + 0.14, gate.y + 0.02, z); kit.box(g, kit.window, 0.02, 0.09, half * 1.3, gate.x - 0.015, gate.y + 0.1, z); kit.box(g, TAR, 0.36, 0.03, half * 1.8, gate.x + 0.14, gate.y + 0.22, z)
    const mid = run[6], low = ground(mid.x, z); for (const s of [-1, 1]) kit.box(g, IRON, 0.04, mid.y - low, 0.04, mid.x, low - 0.05, z + s * half * 0.5)
    return { lip, gate, run, z, half }
  })
  // The grandstand by the ski stadium, with its lights and flags.
  { const [x, z] = ARENA, y = level(ARENA), g = kit.group(root, x - 0.5, y, z - 0.62); g.rotation.y = Math.PI; for (let i = 0; i < 4; i++) kit.box(g, i % 2 ? '#a3adb9' : '#8b95a3', 1.5, 0.075 * (i + 1), 0.1, 0, 0, i * 0.1); for (const [u, v] of [[-0.9, 0.1], [0.79, 0.1]]) { kit.rod(g, '#59626f', [u, 0, v], [u, 1.05, v], 0.015); kit.box(g, '#59626f', 0.22, 0.08, 0.03, u, 1.04, v); for (const k of [-0.07, 0, 0.07]) kit.ball(g, kit.glow('#fff6d8', '#f4f6f8', 2), 0.024, u + k, 1.08, v - 0.02); kit.halo(g, '#fff2cc', 1.3, u, 1.06, v - 0.03, { strength: 0.3 }) } }

  // ---------- rows of houses ----------
  const roofs = eaves(0.2), homes: [number, number, number][] = [], free = (x: number, z: number, r: number) => taken.every(([a, b, c]) => Math.hypot(x - a, z - b) > c + r) && homes.every(([a, b, c]) => Math.hypot(x - a, z - b) > c + r) && inland(x, z) > r + 0.1 && Math.hypot(x, z) < R - 0.7
  let n = 0
  type Sort = 'red' | 'villa' | 'town' | 'flat' | 'work'
  // Three gaps, where people and cars came round the corner through the wall.
  for (const [x, z] of [[-6.1, 0.3], [-3.35, -7.9], [0.05, -1.62]]) roofs(x, z, 0.24, 0.28, 0)
  roofs(-7.1, -5.5, 0.1, 0.1, 0); roofs(-2.5, -3.8, 0.1, 0.1, 0); roofs(-2.9, -4.7, 0.1, 0.1, 0); roofs(0.7, -1.6, 0.1, 0.1, 0); roofs(-5.8, 1, 0.1, 0.1, 0); roofs(-1.1, -1.8, 0.1, 0.1, 0) // people walk here
  const row = (name: string, thick: number, from: number, to: number, kind: Sort = 'villa', sides = [-1, 1], gap = 0) => {
    const w = ways.way(name); for (const k of sides) for (let i = Math.round(from / 0.1); i < Math.min(w.dots.length, to / 0.1); i++) {
      const p = w.dots[i], q = n + 1, W = { red: 0.29, villa: 0.36, town: 0.5, flat: 0.74, work: 0.9 }[kind], D = { red: 0.36, villa: 0.42, town: 0.36, flat: 0.34, work: 0.55 }[kind], o = w.half + D / 2 + ({ town: 0.16, red: name === 'trotz' ? 0.14 : 0.07, villa: 0.2, flat: 0.2, work: 0.2 }[kind]) + gap, x = p.x - p.dz * k * o, z = p.z + p.dx * k * o, r = kind === 'red' ? 0.215 : kind === 'villa' ? 0.31 : W / 2 + 0.04
      if (p.open || dice(i, k + 5) > thick || !free(x, z, r) || ways.near(x, z).d < D / 2 + 0.05 || ways.near(x, z, (v) => v !== w && v.half > 0.08).d < { red: 0.3, villa: 0.34, town: 0.32, flat: 0.42, work: 0.5 }[kind] || (kind === 'town' && ways.near(x, z).d < 0.32) || ways.near(x, z, (v) => v.rail).d < 0.36) continue
      const face = Math.atan2(p.x - x, p.z - z), slim = kind === 'red' ? 0.86 : 1, t = stand(x, z, face, W * slim, D * slim); if (t.y - t.lo > 0.26 || !(kind === 'red' ? roofs(x, z, W * slim, D * slim, face + (q % 4 === 0 ? Math.PI / 2 : 0)) : roofs(x, z, W, D, face, kind !== 'villa'))) continue
      homes.push([x, z, r]); n++
      t.base()
      // In the miners' quarters it is one colour, and not by accident.
      if (kind === 'red') home(kit, root, dice(q, 9) > 0.93 ? 'ochre' : 'falu', x, z, { w: W * slim, d: D * slim, h: 0.16 + 0.05 * (q % 3 === 0 ? 1 : 0), y: t.y, turn: face + (q % 4 === 0 ? Math.PI / 2 : 0), i: q % 2 ? 1 : 3, chimney: true })
      else if (kind === 'villa') { const c = VILLA[Math.floor(dice(q, 15) * 8)]; if (c === FALU) home(kit, root, 'falu', x, z, { w: W, d: D, h: 0.22 + 0.07 * (q % 2), y: t.y, turn: face, i: q, chimney: q % 2 > 0 }); else kit.house(root, c, x, z, { w: W, d: D, h: 0.22 + 0.09 * (q % 2), y: t.y, turn: face, roof: ROOF[q % 4], chimney: q % 2 > 0, trim: WHITE }) }
      else { const h = kind === 'town' ? 0.38 + 0.24 * dice(q, 14) : kind === 'flat' ? 0.46 + 0.2 * dice(q, 14) : 0.3, c = kind === 'work' ? ['#c3cad8', '#b9604a', '#d6d9e2'][q % 3] : PLASTER[Math.floor(dice(q, 17) * 8)]; kit.block(root, c, W, h, D, x, z, { y: t.y, turn: face, roof: TOPS[q % 4], trim: '#f6ecd6', lit: 0.6 }) }
    }
  }
  row('els', 1, 0.2, 99, 'red'); row('els2', 1, 0.1, 99, 'red'); row('els', 1, 0.2, 99, 'red', [-1, 1], 0.46); row('els2', 1, 0, 99, 'red', [-1, 1], 0.46); row('herr', 1, 0.1, 99, 'red'); row('herr2', 1, 0, 99, 'red'); row('herr', 1, 0, 99, 'red', [-1, 1], 0.46); row('herr2', 1, 0, 99, 'red', [-1, 1], 0.46)
  row('trotz', 1, 4.4, 9, 'red', [-1]); row('norr', 1, 0, 3.4, 'red'); row('norr', 1, 0, 3.4, 'red', [-1, 1], 0.46)
  row('svard', 1, 0.2, 5, 'town'); row('trotz', 1, 0.3, 4.6, 'town'); row('nybro', 1, 7.6, 99, 'town'); row('gruv', 0.9, 14, 18, 'town', [-1]); row('gruv', 0.8, 18.5, 21, 'flat', [-1]); row('villa', 1, 0.5, 3, 'flat'); row('villa', 1, 3, 99); row('svard', 0.9, 5.2, 9, 'flat')
  row('nybro', 0.8, 0.4, 7); row('slatta', 0.8, 1, 99); row('slatta2', 0.9, 0.5, 99); row('slatta2', 0.6, 0.5, 5, 'flat'); row('kron', 0.4, 0.3, 3); row('hos', 0.9, 0.4, 99); row('fram', 0.9, 2, 99); row('kall', 1, 0.4, 99); row('dag', 0.75, 0.5, 6, 'work'); row('dag', 0.8, 0.5, 99); row('ring', 0.35, 1, 9, 'work'); row('gruv', 0.4, 20, 27, 'work', [-1]); row('ring', 0.4, 17, 26, 'flat'); row('gruv', 0.4, 0.5, 5); row('svard', 0.35, 9.5, 99); row('hem', 0.3, 0.4, 9)

  // ---------- trees: birches first, because this is their week ----------
  const trees: P2[] = []
  for (let i = 0; i < 6600; i++) {
    const x = (dice(i, 1) * 2 - 1) * R, z = (dice(i, 2) * 2 - 1) * R
    if (Math.hypot(x, z) > R - 0.35 || inland(x, z) < 0.2 || pitted(x, z) < 1.4 || taken.some(([a, b, c]) => Math.hypot(x - a, z - b) < c + 0.1) || homes.some(([a, b, c]) => Math.hypot(x - a, z - b) < c + 0.12) || ways.near(x, z).d < 0.24 || Math.hypot(x + 6, z - 1.95) < 0.3 || trees.some(([a, b]) => Math.hypot(x - a, z - b) < 0.29)) continue
    const y = ground(x, z), inTown = homes.some(([a, b]) => Math.hypot(x - a, z - b) < 0.9), wood = Math.hypot(x - 9.5, z + 7.6) < 4 || z < -10.5 || x < -11.2, field = Math.sin(x * 1.3 + 1.3 * Math.sin(z * 0.9)) * Math.cos(z * 1.1)
    if (dice(i, 3) > (inTown ? 0.3 : wood ? 0.8 : field > 0.1 ? 0.55 : 0.12)) continue
    trees.push([x, z]); const k = dice(i, 5), h = 0.42 + 0.22 * dice(i, 6)
    if (k < (wood ? 0.3 : 0.58)) birch(kit, root, x, y - 0.02, z, h * 1.15, i); else if (k < (wood ? 0.36 : 0.78)) maple(kit, root, x, y - 0.02, z, h * 0.95, i); else { const t = kit.spruce(root, x, z, h * 1.15, y - 0.03, { color: i % 2 ? '#2f6350' : '#3a6a4a' }); t.scale.x = t.scale.z = t.scale.y * 0.76 }
  }
  for (const [x, z] of [[SQUARE[0] - 0.52, SQUARE[1] - 0.36], [SQUARE[0] + 0.5, SQUARE[1] + 0.38], [OFFICE[0] + 0.75, OFFICE[1] - 0.35]]) kit.lamp(root, x, z, ground(x, z), 0.5)
  for (const [x, z] of [[OFFICE[0] - 0.95, OFFICE[1] + 0.35], [OFFICE[0] + 0.3, OFFICE[1] + 0.95]] as P2[]) flag(kit, root, x, E, z, 0.75).scale.multiplyScalar(0.7)
  flag(kit, root, HOME[0] + 0.95, ground(HOME[0] + 0.95, HOME[1] + 0.3) - 0.01, HOME[1] + 0.3, 0.8).scale.multiplyScalar(0.7)
  return { fence, guests, path, lave, wheel, rods, cottage, tables }
}
