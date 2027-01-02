// The city around the finds: the big houses everybody knows, and everybody who is on the way to somewhere else.
import * as T from 'three'
import { known } from '@/engine/answers'
import { TAU, dice, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { journey, pave } from '@/locations/norway/buskerud/kongsberg/ways'
import { leafy } from '@/locations/sweden/vastra-gotaland/goteborg/quick'
import { doll } from '../../../shared'
import { bus, train, turns } from '../../../vehicles'
import { steamer, yacht } from '../../models'
import { COPPER, SLATE, WHITE, central, cityHall, domed, ferry, grand, klara, nobles, palace, parliament, riddarholm, ridge, storkyrkan, stone, tramcar } from '../models'
import { HUB, R, SQ, green, ground, hub, kept, out, street, ways, wet } from './ground'
import { housed, houses } from './houses'

type Env = Pick<World3D, 'kit' | 'root' | 'every'>

export function town(env: Env) {
  const { kit, root } = env
  pave(kit, root, ways, ground); bridges(kit, root); houses(kit, root)
  const put = <O extends T.Object3D>(o: O, x: number, z: number, turn = 0, size = 1) => { o.position.set(x, ground(x, z) - 0.008, z); o.rotation.y = turn; o.scale.multiplyScalar(size); return o }

  // ---------- what one steers by ----------
  put(cityHall(kit, root), -9.6, 8.95, 0.13, 1.08); put(palace(kit, root), 5.6, 9.9, 0.52, 1.5); put(storkyrkan(kit, root), 4.45, 11.93, 0.32, 1.3); put(parliament(kit, root), 2.2, 8.75, 0.49, 1.55); put(nobles(kit, root), 0.35, 11.65, 0.68, 1.1)
  put(riddarholm(kit, root), -1.3, 13.35, -0.3, 0.95); put(klara(kit, root), -3.5, 2.3, -0.15, 1.15); put(klara(kit, root), -0.7, -12.1, -0.26, 1.05)
  put(domed(kit, root, '#efe0b8', COPPER, 0.95), -4.9, -9.6, 0.46); put(domed(kit, root, '#e8c27a', COPPER, 1.0), 13.66, -4.81, -0.4)
  put(central(kit, root), -5.95, 5.0, 0.5); put(grand(kit, root), 9.35, 4.75, 0.9, 0.95)
  { const g = put(kit.group(root), 4.55, 3.62, 0.06), c = '#c9765a'; kit.box(g, c, 0.66, 0.36, 0.36, 0.08, 0, 0); ridge(kit, g, COPPER, 0.68, 0.42, 0.2, 0.36, 0.08); for (let i = 0; i < 5; i++) kit.box(g, kit.window, 0.045, 0.2, 0.37, -0.14 + i * 0.115, 0.09, 0); kit.box(g, c, 0.2, 0.62, 0.2, -0.3, 0, 0); kit.box(g, WHITE, 0.22, 0.02, 0.22, -0.3, 0.6, 0); kit.lathe(g, COPPER, [[0.13, 0], [0.12, 0.07], [0.06, 0.13], [0.055, 0.24], [0.02, 0.3], [0, 0.46]], -0.3, 0.62, 0, 8) } // the church of Saint James
  { const g = put(kit.group(root), 6.14, -10.35, -0.38); stone(kit, g, '#e6cf9a', SLATE, 1.5, 0.42, 0.42, 3); const m = stone(kit, g, '#e6cf9a', SLATE, 0.4, 0.5, 0.62, 3); m.position.z = 0.06 } // the national library
  { // Kulturhuset: a shelf for culture, with glass towards the square.
    const g = put(kit.group(root), -0.4, 1.2, 0.44), c = '#d9d6cc'; kit.box(g, kit.window, 2.3, 0.46, 0.3); for (let f = 0; f < 6; f++) kit.box(g, c, 2.36, 0.026, 0.38, 0, f * 0.088, -0.02); for (let i = 0; i <= 14; i++) kit.box(g, '#8f999c', 0.014, 0.46, 0.315, -1.15 + i * 0.164, 0, 0); kit.box(g, c, 2.36, 0.46, 0.06, 0, 0, 0.17); kit.box(g, '#b0aca0', 0.3, 0.1, 0.16, 0.5, 0.46, 0)
    kit.box(g, '#c0392f', 0.2, 0.012, 0.24, -0.5, 0.466, 0); kit.box(g, '#f2c23a', 0.2, 0.012, 0.24, -0.2, 0.466, 0) }
  { // The clock that turns on the roof of NK. Its story is told on the page of the city.
    const g = kit.live(root, 3.2, ground(3.2, -1.1) + 0.6, -1.1); kit.rod(root, '#33363c', [3.2, ground(3.2, -1.1) + 0.4, -1.1], [3.2, ground(3.2, -1.1) + 0.66, -1.1], 0.014); kit.disk(g, kit.lit('#2f8f5a'), 0.13, 0.05, 0, 0.13, -0.025, 0.13, 22).rotation.x = Math.PI / 2; kit.sign(g, 'NK', 0.13, 0, 0.13, 0.03, { bg: '#2f8f5a', ink: '#ffffff' }); env.every((t) => { g.rotation.y = t * 0.5 }) }
  { // Gustav II Adolf on his horse, and the palace of the foreign minister behind him.
    const g = put(kit.group(root), 2.9, 5.45, -0.2); kit.box(g, '#b8aa98', 0.13, 0.14, 0.2); kit.ball(g, '#4f7a6a', 0.045, 0, 0.23, 0, 0.045, 0.085); for (const [x, z] of [[-0.02, -0.05], [0.02, -0.05], [-0.02, 0.05], [0.02, 0.05]]) kit.rod(g, '#4f7a6a', [x, 0.13, z], [x, 0.22, z], 0.01); kit.rod(g, '#4f7a6a', [0, 0.24, 0.06], [0, 0.31, 0.1], 0.02); kit.ball(g, '#4f7a6a', 0.025, 0, 0.32, 0.12); kit.rod(g, '#4f7a6a', [0, 0.25, 0], [0, 0.33, 0], 0.025); kit.ball(g, '#4f7a6a', 0.022, 0, 0.36, 0) }
  { // Molin's fountain in Kungsträdgården.
    const g = put(kit.group(root), 5.95, 3.35); kit.disk(g, '#a49a8a', 0.17, 0.04, 0, 0, 0, 0.17, 8); kit.disk(g, kit.water('#5f9db5', '#bfe6ee'), 0.15, 0.045); kit.disk(g, '#4f7a6a', 0.03, 0.12); kit.disk(g, '#4f7a6a', 0.05, 0.03, 0, 0.12, 0, 0.085); kit.ball(g, '#4f7a6a', 0.03, 0, 0.17, 0) }
  { // Nils Ericson, who built the railways, in front of the station.
    const g = put(kit.group(root), -5.35, 4.15, 1.1); kit.box(g, '#a39b8c', 0.08, 0.14, 0.08); kit.rod(g, '#4f6a5e', [0, 0.14, 0], [0, 0.25, 0], 0.022); kit.ball(g, '#4f6a5e', 0.022, 0, 0.28, 0) }
  { // Hedgehogs of glass and steel by the water: the congress centre.
    const g = put(kit.group(root), -8.25, 5.95, 0.55); kit.area(g, '#cfd9dd', [[-0.45, -0.5], [0.3, -0.5], [0.4, 0.45], [-0.3, 0.5]], { h: 0.3, soft: false }); for (let i = 0; i < 16; i++) kit.box(g, i % 2 ? '#eef4f6' : '#b4c6cc', 0.03, 0.34, 0.02, -0.32 + i * 0.045, 0, 0.49) }
  { // Hötorget: fruit, flowers, and people who shout about both.
    const C = ['#e0503c', '#3f8a5a', '#e9b63e', '#3f78b5']; for (let i = 0; i < 9; i++) { const u = (i % 3) * 0.3, v = Math.floor(i / 3) * 0.24, t = 0.47, x = -3.38 + u * Math.cos(t) + v * Math.sin(t), z = -3.6 - u * Math.sin(t) + v * Math.cos(t); if (street(x, z) < 0.1 || kept(x, z, 0.12)) continue; const g = put(kit.group(root), x, z, t); kit.box(g, '#a87a4a', 0.2, 0.07, 0.11); for (let k = 0; k < 4; k++) kit.box(g, ['#e0503c', '#f2c23a', '#7fb553', '#e88a4a', '#c97aa0'][(i + k) % 5], 0.045, 0.02, 0.1, -0.072 + k * 0.048, 0.07, 0); for (const s of [-1, 1]) kit.rod(g, '#8a7a68', [s * 0.1, 0, -0.05], [s * 0.1, 0.19, -0.05], 0.005); kit.box(g, C[i % 4], 0.24, 0.012, 0.18, 0, 0.18, 0).rotation.x = 0.25 } }
  square(env); gardens(env); traffic(env); water(env); people(env)
}

/** Sergels torg: the fountain in its roundabout, the pattern on the square below, and the way down to the trains. */
function square({ kit, root }: Env) {
  const y = ground(HUB.x, HUB.z) + 0.01, ring = (off: number): P2[] => Array.from({ length: 48 }, (_, i) => hub((i / 48) * TAU, off))
  kit.area(root, '#d3cbbb', ring(-0.125), { y, h: 0.05, soft: false }); kit.area(root, '#a39b8c', ring(-0.16), { y, h: 0.085, soft: false }); kit.area(root, kit.water('#4f93ad', '#bfe6ee'), ring(-0.185), { y, h: 0.092, soft: false })
  // Plattan: black and white triangles, all pointing the same way.
  const pos: number[] = [], col: number[] = [], c = new T.Color(), s = 0.115, h = s * 0.87, t = HUB.turn, X = -1.22, Z = 0.7, g = ground(X, Z) + 0.012
  const shape = (x: number, z: number) => Math.abs(x) < 0.84 && z > -0.36 && z < 0.34 && street(X + x * Math.cos(t) + z * Math.sin(t), Z - x * Math.sin(t) + z * Math.cos(t)) > 0.05
  for (let i = -9; i < 9; i++) for (let j = -5; j < 5; j++) for (const up of [0, 1]) { const o = j % 2 ? s / 2 : 0, a: P2[] = up ? [[i * s + o, j * h], [(i + 0.5) * s + o, (j + 1) * h], [(i + 1) * s + o, j * h]] : [[(i + 0.5) * s + o, (j + 1) * h], [(i + 1.5) * s + o, (j + 1) * h], [(i + 1) * s + o, j * h]]; if (!a.every(([x, z]) => shape(x, z))) continue; c.set(up ? '#4a4c52' : '#eeeade'); for (const [x, z] of a) { pos.push(X + x * Math.cos(t) + z * Math.sin(t), g, Z - x * Math.sin(t) + z * Math.cos(t)); col.push(c.r, c.g, c.b) } }
  kit.mesh(root, kit.colored(pos, col), '#ffffff')
  { const e = kit.group(root, 1.45, ground(1.45, -1.65), -1.65); e.rotation.y = 0.15; kit.box(e, '#d9cfbd', 1.06, 0.03, 0.96, 0, -0.01, 0); for (const [x, z] of [[-0.4, -0.36], [0.4, -0.36], [-0.4, 0.36], [0.4, 0.36]]) { kit.box(e, '#8a7a5a', 0.13, 0.05, 0.13, x, 0.02, z); kit.tree(e, x, z, 0.3, 0.06, '#7fb553') } for (const x of [-0.12, 0.12]) kit.box(e, '#a87a4a', 0.16, 0.04, 0.05, x, 0.02, -0.38) } // where the telephone tower stood
}

/** Parapets and piers. */
function bridges(kit: Kit, root: T.Object3D) {
  for (const w of ways.all) { let since = 0.5; w.dots.forEach((p, i) => { const n = w.dots[i + 1]; if (!p.open || !n) return; const turn = Math.atan2(-p.dz, p.dx)
    for (const s of [-1, 1]) { const x = p.x - p.dz * s * (w.half + 0.012), z = p.z + p.dx * s * (w.half + 0.012); if (ways.near(x, z, (o) => o !== w && !o.rail).d < 0.02) continue; kit.box(root, w.rail ? '#8b9196' : '#b9ad9b', 0.11, w.rail ? 0.05 : 0.065, 0.022, x, p.y - 0.03, z).rotation.y = turn }
    since += 0.1; if (since > 0.8 && p.y > 0.24) { since = 0; const under = wet(p.x, p.z) > 0 ? ground(p.x, p.z) : 0; if (under < p.y - 0.15 && ways.near(p.x, p.z, (o) => o !== w).d > 0.1) { const g = kit.group(root, p.x, -0.1, p.z); g.rotation.y = turn; kit.box(g, '#b3a894', 0.1, p.y + 0.02, w.half * 1.7) } } }) }
}

function gardens({ kit, root }: Env) {
  const leaves = ['#7fb553', '#8fc05a', '#6fa54b', '#9acb66'], planted: P2[] = []
  const free = known((x: number, z: number) => !kept(x, z, 0.06) && street(x, z) > 0.07 && wet(x, z) > 0.12 && out(x, z) < 0.97 && !housed(x, z)), open = known((x: number, z: number) => !housed(x, z, 0.03))
  for (let i = 0, k = 0; i < 9000 && k < 230; i++) { const x = (dice(i, 1) * 2 - 1) * R * SQ, z = (dice(i, 2) * 2 - 1) * R; if (!green(x, z) || planted.some(([a, b]) => Math.abs(a - x) < 0.2 && Math.abs(b - z) < 0.2) || Math.hypot(x + 3.5, z - 2.3) < 0.5 || Math.hypot(x - 6.1, z + 10.3) < 0.95 || Math.hypot(x + 4.9, z + 9.6) < 0.55 || Math.hypot(x - 13.66, z + 4.81) < 0.58 || Math.hypot(x + 0.7, z + 12.1) < 0.5 || Math.hypot(x - 4.55, z - 3.6) < 0.5 || Math.hypot(x - 2.9, z - 5.45) < 0.25 || Math.hypot(x - 5.95, z - 3.35) < 0.25 || !free(x, z)) continue; k++; planted.push([x, z]); leafy(kit.tree(root, x, z, 0.3 + 0.16 * dice(i, 5), ground(x, z) - 0.01, leaves[i % 4])) }
  // Limes along the quays and the widest streets.
  for (const [name, side, every] of [['strand', 1, 4], ['svea', -1, 5], ['svea', 1, 5], ['hantv', 1, 4], ['blas', -1, 6]] as const) { const w = ways.way(name); w.dots.forEach((p, i) => { if (i % every || p.open) return; const d = w.half + (name === 'strand' ? 0.13 : 0.06), x = p.x - p.dz * side * d, z = p.z + p.dx * side * d; if (wet(x, z) < 0.08 || kept(x, z, 0.05) || out(x, z) > 0.96 || street(x, z) < 0.045 || p.z > -1.4 && name === 'svea' || !open(x, z)) return; leafy(kit.tree(root, x, z, 0.24, ground(x, z) - 0.01, leaves[i % 4])) }) }
}

/** From one street to the next, the short way to where they meet. A minus goes the other way, a number stops after so many steps. */
function route(names: string[]) {
  const dots = (n: string) => { const [name, most] = n.replace('-', '').split(':'), d = [...ways.way(name).dots].slice(0, most ? +most : undefined); return n[0] === '-' ? d.reverse() : d }
  const where = (p: { x: number; z: number }) => { let best = 9, a = 0; for (let i = 0; i < 90; i++) { const [x, z] = hub((i / 90) * TAU), d = Math.hypot(x - p.x, z - p.z); if (d < best) { best = d; a = (i / 90) * TAU } } return a }
  let list: { x: number; y: number; z: number }[] = dots(names[0]), round = false
  for (const name of names.slice(1)) {
    if (name === 'ring') { round = true; continue }
    const next = dots(name)
    if (round) { round = false; const a = where(list[list.length - 1]); let b = where(next[0]); if (b > a - 0.3) b -= TAU; const y = ways.way('ring').dots[0].y, n = Math.ceil((a - b) / 0.2); list = [...list.slice(0, -1), ...Array.from({ length: n + 1 }, (_, i) => { const [x, z] = hub(a + ((b - a) * i) / n); return { x, y, z } }), ...next.slice(1)]; continue } // always anticlockwise
    let best = 9, a = 0, b = 0; list.forEach((p, i) => next.forEach((q, j) => { const d = Math.hypot(p.x - q.x, p.z - q.z); if (d < best - 1e-6) { best = d; a = i; b = j } })); list = [...list.slice(0, a), ...next.slice(b)]
  }
  return list
}
const ROUND = 120, SPEED = 0.55, LANE = 0.066
const DRIVES: [string[], string][] = [
  [['strand', '-hamn', 'ring', 'klara:56'], 'tram 7 T-Centralen'], [['-klara:56', 'ring', 'hamn', '-strand'], 'tram 7 Waldemarsudde'], [['-klara', 'ring', '-hamn', 'ring', 'svea'], '#e0503c'],
  [['vasa', 'tegel', 'strom', '-kgg', '-slott'], 'red 65 Kastellholmsbron'], [['-strom', '-tegel', '-vasa'], 'red 53 Karolinska inst'], [['-klara', 'ring', 'svea'], 'red 50 Odenplan'], [['-svea', 'ring', 'klara'], 'blue 6 Solna centrum'], [['-birger', '-hamn', 'ring', 'klara'], 'blue 1 Essingetorget'], [['-klara', 'ring', 'hamn', 'birger'], 'blue 1 Frihamnen'], [['kungs'], 'red 69 Djurgårdsbrunn'], [['-kungs'], 'red 69 Stockholm C'], [['strom', '-slott'], 'red 65 Kastellholmsbron'],
  [['-svea', 'ring', 'hamn', '-strand'], '#f1ede2'], [['strand', '-hamn', 'ring', 'svea'], '#3f7fc0'], [['kungs', '-birger', '-strand'], '#2f4a66'], [['strand', 'birger', '-kungs'], '#c9ccd0'], [['-central', '-tegel', 'hantv'], '#f1ede2'], [['-hantv', 'tegel', 'central'], '#8a2f3a'], [['vasa', 'central'], '#e9b63e'], [['-central', '-vasa'], '#2b2f38'], [['-vasabron', 'tegel', 'strom', '-kgg'], '#5a9a6c'], [['kgg', '-slott'], '#d9a83e'], [['slott', '-kgg', 'hamn', 'birger'], '#e88a4a'], [['-svea', 'kungs'], '#3f78b5'], [['-kungs', 'svea'], '#e0503c'], [['-kungs'], '#f1ede2'], [['kungs'], '#c9ccd0'], [['-birger', '-hamn', 'kgg', 'slott'], '#2b2f38'],
]
function traffic({ kit, root, every }: Env) {
  const o = new T.Object3D(), TICKS = ROUND * 4, N = 5, planned: { f: Float32Array; wide: number }[] = []
  const fleet = DRIVES.flatMap(([names, what], n) => {
    const [kind, ...line] = what.split(' ')
    const way = journey(route(names.filter((v, i) => !(n === 2 && i === 2)))), half = kind === 'tram' ? 0.37 : kind === 'red' ? 0.23 : kind === 'blue' ? 0.28 : 0.1, own = new Float32Array(TICKS * N * 2).fill(99)
    for (let k = 0; k < TICKS; k++) { const s = (k / 4) * SPEED; if (s > way.long) break; for (let i = 0; i < N; i++) { way.put(o, Math.max(0, s + ((i - 2) / 2) * (half - 0.05)), LANE, 0, 0.03); own[(k * N + i) * 2] = o.position.x; own[(k * N + i) * 2 + 1] = o.position.z } }
    // Nobody sets out before there is a gap all the way.
    const free = known((_: number, from: number) => planned.every(({ f, wide }) => { for (let k = 0; k < TICKS; k++) { const q = ((k + from * 4) % TICKS) * N * 2, p = k * N * 2; if (own[q] > 90 || f[p] > 90 || Math.abs(own[q + 4] - f[p + 4]) > 1 || Math.abs(own[q + 5] - f[p + 5]) > 1) continue; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (Math.hypot(own[q + i * 2] - f[p + j * 2], own[q + i * 2 + 1] - f[p + j * 2 + 1]) < wide) return false } return true }))
    for (let i = 0; i < ROUND / 2; i++) { const from = (n * 37 + i * 7) % ROUND; if (!free(n, from)) continue
      planned.push({ f: own.map((_, k) => own[(k + from * 4 * N * 2) % own.length]), wide: 0.12 })
      if (kind === 'tram') { const cars = [1, 0].map((e) => { const g = kit.live(root); tramcar(kit, g, 1 - e, 2, '#1f6fb8', line.join(' ')); return g }); return cars.map((g, e) => ({ way, g, from, size: 1, axle: 0.12, off: 0.19 - e * 0.38 })) }
      const g = what[0] === '#' ? kit.car(root, what) : kit.live(root); let size = 0.34, axle = 0.05
      if (kind === 'red') { bus(kit, g, 'sl', { len: 0.44, h: 0.145, w: 0.1, y: 0.03, to: line.join(' ') }); size = 1; axle = 0.12 } else if (kind === 'blue') { bus(kit, g, 'slBlue', { len: 0.52, h: 0.145, w: 0.1, y: 0.03, to: line.join(' ') }); size = 1; axle = 0.13 }
      return [{ way, g, from, size, axle, off: 0 }] }
    return []
  })
  // The rails of line 7, and wires nobody would see at this size are left out.
  for (const names of [DRIVES[0][0], DRIVES[1][0]]) { const way = journey(route(names)), pos: number[] = [], a = new T.Object3D(); for (const s of [-1, 1]) { let old: number[] | undefined; for (let d = 0.05; d < way.long; d += 0.1) { way.put(a, d, LANE + s * 0.026, 0.006, 0.03); const nx = Math.sin(a.rotation.y) * 0.006, nz = Math.cos(a.rotation.y) * 0.006, { x, y, z } = a.position, now = [x - nx, y, z - nz, x + nx, y, z + nz]; if (old) pos.push(old[0], old[1], old[2], old[3], old[4], old[5], now[0], now[1], now[2], now[0], now[1], now[2], old[3], old[4], old[5], now[3], now[4], now[5]); old = now } } const b = new T.BufferGeometry(); b.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); b.computeVertexNormals(); kit.mesh(root, b, '#6f6d6c') }
  const line = (name: string, set: T.Object3D[], v: number, off: number, back: boolean) => { const w = ways.way(name), way = journey(back ? [...w.dots].reverse() : w.dots), all = (way.long + set.length * 0.47) / v + 14; return (t: number) => { const s = ((t + off) % all) * v; set.forEach((g, i) => { const d = s - i * 0.47; g.visible = d > 0.1 && d < way.long - 0.1; if (g.visible) way.put(g, d, 0, 0.05, 0.14) }) } }
  const trains = [line('rail', turns(kit, root, every, 5, ['night', 'sj3000']), 1.2, 9, false), line('railb', train(kit, root, 'pendel', 4, { to: '41 Märsta' }), 1.1, 2, true)]
  every((t) => { for (const { way, g, from, size, axle, off } of fleet) { const s = ((t + from) % ROUND) * SPEED; g.visible = s < way.long; if (g.visible) { way.put(g, s + off, LANE, 0.004, axle); g.scale.setScalar(Math.max(0.001, size * ramp(Math.min(s, way.long - s), 0.05, 0.4))) } } for (const f of trains) f(t) })
}

function water({ kit, root, every }: Env) {
  const loop = (...p: P2[]) => new T.CatmullRomCurve3(p.map(([x, z]) => new T.Vector3(x, 0, z)), true, 'centripetal')
  const LAKE = loop([-8.6, 11.3], [-6, 10.4], [-5.1, 11.0], [-4.9, 11.7], [-5.5, 12.3], [-7.2, 12.1]), STREAM = loop([8.3, 8.5], [9.1, 9.0], [10.2, 10.1], [10.6, 11.2], [10.1, 11.3], [9.3, 10.1]), BAY = loop([11.3, 1.2], [13, 2.9], [14.8, 3.1], [15.6, 3.5], [14.5, 3.7], [12.7, 3.5])
  const fleet = [[steamer(kit, root, 0.95), LAKE, 0], [yacht(kit, root, 0.45), LAKE, 0.5], [kit.boat(root, 0, 0, { color: '#9c5a32', len: 0.36 }), STREAM, 0.4], [ferry(kit, root), BAY, 0]] as [T.Object3D, T.CatmullRomCurve3, number][], p = new T.Vector3(), q = new T.Vector3()
  every((t) => fleet.forEach(([g, c, off], i) => { const u = (off + (t * 0.2) / c.getLength()) % 1; c.getPointAt(u, p); c.getTangentAt(u, q); g.position.set(p.x, 0.012 + 0.006 * Math.sin(t * 1.7 + i), p.z); g.rotation.y = Math.atan2(-q.z, q.x) }))
  const still = known((x: number, z: number) => { const d = wet(x, z); return d < -0.13 && d > -0.2 && out(x, z) < 0.93 && ways.near(x, z).d > 0.3 && !(x > 9 && x < 12.5 && z > 7.5) && ![LAKE, STREAM, BAY].some((c) => c.getSpacedPoints(40).some((o) => Math.hypot(o.x - x, o.z - z) < 0.4)) })
  for (let i = 0, k = 0; i < 900 && k < 16; i++) { const x = (dice(i, 31) * 2 - 1) * 16, z = dice(i, 32) * 14; if (Math.hypot(x - 4.3, z - 6.1) < 0.9 || !still(x, z)) continue; k++; const e = 0.1, a = Math.atan2(wet(x + e, z) - wet(x - e, z), wet(x, z + e) - wet(x, z - e)), g = i % 3 ? kit.boat(root, x, z, { color: ['#ffffff', '#9c5a32', '#e8e2d2', '#2f5f8f'][k % 4], len: 0.28, turn: a }) : yacht(kit, root, 0.34, ['#ffffff', '#24466e'][k % 2], true); g.position.set(x, 0.01, z); g.rotation.y = a; g.userData.live = false }
  const gulls = Array.from({ length: 6 }, (_, i) => ({ g: kit.gull(root, 0, 0, 0, 0.36), x: [-5, 8.6, 1.5][i % 3], z: [10.6, 8.4, 7.9][i % 3] })); every((t) => gulls.forEach(({ g, x, z }, i) => { const a = t * 0.45 + i * 1.3; g.position.set(x + Math.cos(a) * (0.9 + i * 0.08), 2.0 + 0.14 * Math.sin(t * 0.8 + i) + i * 0.05, z + Math.sin(a) * 0.8); g.rotation.y = -a - Math.PI / 2; g.flap(t * 8 + i) }))
}

function people({ kit, root }: Env) {
  const COATS = ['#e0503c', '#f2c23a', '#3f7fc0', '#ffffff', '#5a9a6c', '#c97aa0', '#f1ede2', '#2f4a66', '#e88a4a'], spots: P2[] = [], walk = ways.way('drott')
  const add = (x: number, z: number, i: number) => { spots.push([x, z]); const g = doll(kit, root, COATS[i % 9], { skirt: i % 3 === 1 ? COATS[(i * 4) % 9] : undefined, hair: ['#e2c07a', '#8a5a3a', '#4a3528', '#d9a85a'][i % 4], trousers: ['#3a4660', '#8a7a68', '#2f3440'][i % 3] }); g.position.set(x, ground(x, z) + 0.035 * (1 - ramp(street(x, z), 0, 0.02)), z); g.rotation.y = dice(i, 41) * TAU; g.scale.setScalar(0.34); g.userData.live = false }
  const free = known((x: number, z: number) => { const s = street(x, z); return wet(x, z) > 0.08 && out(x, z) < 0.95 && !kept(x, z, 0.05) && s > 0.022 && s < 0.05 })
  for (let i = 0, k = 0; i < 5000 && k < 90; i++) { const x = (dice(i, 43) * 2 - 1) * 15, z = (dice(i, 44) * 2 - 1) * 13; if (spots.some(([a, b]) => Math.hypot(a - x, b - z) < 0.3) || !free(x, z)) continue; k++; add(x, z, i) }
  // Drottninggatan has belonged to people on foot for a long time.
  walk.dots.forEach((p, i) => { if (i % 5 !== 2 || ways.near(p.x, p.z, (w) => w !== walk).d < 0.08 || p.open) return; const s = (dice(i, 47) - 0.5) * 0.1; add(p.x - p.dz * s, p.z + p.dx * s, i) })
}
