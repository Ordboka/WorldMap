// The things of the county: white steamers, sailing boats, jetties, and Stockholm as it looks from far away.
import * as T from 'three'
import { TAU, dice } from '@/engine/ease'
import type { Kit, P3, Paint } from '@/engine/kit'
import { FALU, WHITE, flag, home } from '../shared'

export const GRANITE = ['#c2aa9b', '#b7a79c', '#cbb5a3', '#aaa098']
const HULL: [number, number][] = [[-1, -0.1], [-0.86, -0.2], [0.35, -0.2], [0.78, -0.11], [1, 0], [0.78, 0.11], [0.35, 0.2], [-0.86, 0.2], [-1, 0.1]]
const wider = (k: number, long = 1) => HULL.map(([a, b]): [number, number] => [a * long, b * k])
/** A steamer of the archipelago, as the Storskär: white all over, a tall black funnel with a yellow band, and a pennant. The bow points along +x. */
export function steamer(kit: Kit, p: T.Object3D, len = 1) {
  const g = kit.live(p), o = kit.group(g, 0, 0, 0); g.name = 'vehicle steamer'; o.scale.setScalar(len / 2)
  kit.area(o, '#a8322a', wider(0.98, 0.985), { y: -0.09, h: 0.12, soft: false }); kit.area(o, '#fbfbf8', HULL, { y: 0.03, h: 0.2, soft: false }); kit.cut(o, '#fbfbf8', [[0.5, 0.2], [1.02, 0.2], [1.05, 0.33], [0.5, 0.25]], 0.05)
  for (const s of [-1, 1]) kit.box(o, '#2a3340', 1.3, 0.028, 0.01, -0.15, 0.13, s * 0.199)
  kit.box(o, '#fbfbf8', 1.35, 0.15, 0.33, -0.16, 0.23, 0); kit.box(o, kit.window, 1.26, 0.075, 0.345, -0.16, 0.275, 0); kit.area(o, '#ece7da', wider(0.98, 0.9), { y: 0.38, h: 0.02, soft: false })
  // The upper deck, under a white awning.
  for (const s of [-1, 1]) { kit.rod(o, '#ffffff', [-0.85, 0.47, s * 0.17], [0.5, 0.47, s * 0.17], 0.008); for (let i = 0; i < 6; i++) kit.rod(o, '#ffffff', [-0.82 + i * 0.13, 0.4, s * 0.165], [-0.82 + i * 0.13, 0.58, s * 0.165], 0.007) }
  kit.box(o, '#f4efe2', 0.72, 0.02, 0.36, -0.5, 0.58, 0); kit.box(o, '#8a5a34', 0.24, 0.17, 0.26, 0.36, 0.4, 0); kit.box(o, kit.window, 0.245, 0.07, 0.265, 0.36, 0.47, 0); kit.box(o, '#fbfbf8', 0.28, 0.02, 0.3, 0.36, 0.57, 0)
  kit.disk(o, '#1f2228', 0.075, 0.55, 0.05, 0.4, 0, 0.07, 14); kit.disk(o, '#f2b62a', 0.079, 0.15, 0.05, 0.66, 0, 0.077, 14)
  kit.rod(o, '#d9b27a', [0.56, 0.4, 0], [0.56, 1.05, 0], 0.012); kit.cut(o, '#1f5fa8', [[0, 0], [-0.17, 0.045], [0, 0.09]], 0.012, 0.55, 0.94, 0)
  const aft = flag(kit, o, -0.94, 0.38, 0, 0.36); aft.scale.setScalar(0.75); aft.rotation.y = Math.PI
  return Object.assign(g, { funnel: [0.025 * len, 0.5 * len, 0] as P3, deck: 0.2 * len })
}
/** Puffs that rise from a funnel and stay behind. `speed` 0 goes straight up. */
export function smoke(kit: Kit, p: T.Object3D, [x, y, z]: P3, n = 4, color = '#e9ecee') {
  const puffs = Array.from({ length: n }, () => { const q = kit.live(p); kit.ball(q, color, 0.05); return q })
  return (t: number, speed = 1) => puffs.forEach((q, i) => { const k = (t * 0.45 + i / n) % 1; q.position.set(x - k * 0.35 * speed, y + 0.04 + k * 0.3, z); q.scale.setScalar(Math.max(0.01, (0.5 + 1.4 * k) * (1 - k * k))) })
}
/** A yacht with two white sails, the bow along +x. */
export function yacht(kit: Kit, p: T.Object3D, len = 0.5, hull = '#ffffff', bare = false) {
  const g = kit.live(p), o = kit.group(g, 0, 0, 0); g.name = 'vehicle yacht'; o.scale.setScalar(len)
  kit.area(o, hull, [[-0.5, -0.1], [0.1, -0.13], [0.5, 0], [0.1, 0.13], [-0.5, 0.1]], { y: -0.04, h: 0.14, soft: false }); kit.box(o, '#c9975c', 0.7, 0.012, 0.13, -0.1, 0.1, 0); kit.box(o, '#ffffff', 0.26, 0.06, 0.12, 0, 0.1, 0)
  kit.rod(o, '#e8e4da', [0.06, 0.1, 0], [0.06, 1.15, 0], 0.012)
  if (bare) { kit.rod(o, '#e8e4da', [0.05, 0.24, 0], [-0.42, 0.24, 0], 0.012); kit.rod(o, '#3f78b5', [0.02, 0.26, 0], [-0.4, 0.26, 0], 0.022) }
  else for (const [pts, z, turn] of [[[[0.03, 0.2], [-0.45, 0.22], [-0.3, 0.55], [0.03, 1.12]], 0, 0.12], [[[0.09, 0.2], [0.46, 0.13], [0.09, 0.95]], 0, 0.14]] as const) { const s = kit.cut(o, '#ffffff', pts.map(([a, b]): [number, number] => [a, b]), 0.012, 0, 0, z); s.rotation.y = turn }
  return g
}
/** Planks on posts, from [0, 0] along +z, `long` out into the water. The top is at .1. */
export function jetty(kit: Kit, p: T.Object3D, long = 0.5, wide = 0.13) {
  const g = kit.group(p, 0, 0, 0); kit.box(g, '#a58f76', wide, 0.022, long, 0, 0.078, long / 2)
  for (let i = 0; i < Math.round(long / 0.09); i++) kit.box(g, '#8f7a63', wide * 1.02, 0.004, 0.008, 0, 0.1, 0.05 + i * 0.09)
  for (let z = long; z > 0.05; z -= 0.22) for (const s of [-1, 1]) kit.rod(g, '#6d5a48', [s * wide * 0.44, -0.1, z - 0.02], [s * wide * 0.44, 0.13, z - 0.02], 0.014)
  return g
}
/** Smooth granite, as the ice left it. */
export function skerry(kit: Kit, p: T.Object3D, x: number, z: number, r: number, i: number) {
  const a = dice(i, 31) * TAU
  for (let k = 0; k < 3; k++) { const s = r * (k ? 0.62 : 1), m = kit.ball(p, GRANITE[(i + k) % 4], s, x + Math.cos(a) * r * k * 0.75, -0.01, z + Math.sin(a) * r * k * 0.75, s * (0.3 + 0.12 * dice(i, k)), s * 0.72); m.rotation.y = -a }
}

// ---------- Stockholm from far away: enough to know it by, no more. Its stories wait for its own page. ----------
const TOWN = ['#d9914e', '#e2b066', '#c9704a', '#e8c98a', '#b85a42', '#dfa35c', '#efdcb0'], ROOFS = ['#5b5f66', '#4c5058', '#7d4a3a', '#6f7f78']
/** A tall narrow house with a stepped or pointed gable to +z. */
function old(kit: Kit, p: T.Object3D, x: number, z: number, h: number, i: number, y = 0, turn = 0, w = 0.105) {
  const g = kit.group(p, x, y, z); g.rotation.y = turn; const a = w / 2, up = w * 0.75, wall = TOWN[i % 7]
  kit.cut(g, wall, [[-a, 0], [a, 0], [a, h], [a * 0.45, h + up * 0.6], [a * 0.3, h + up], [-a * 0.3, h + up], [-a * 0.45, h + up * 0.6], [-a, h]], 0.15)
  for (const s of [-1, 1]) { const r = kit.box(g, ROOFS[i % 4], w * 0.72, 0.014, 0.14, s * a * 0.62, h + up * 0.34, 0); r.rotation.z = -s * 0.95 }
  for (let f = 0; f < Math.floor(h / 0.055); f++) for (const s of [-1, 1]) for (const d of [-1, 1]) kit.box(g, dice(i + f, s * 3 + d) > 0.35 ? kit.window : '#4b5a68', 0.02, 0.028, 0.006, s * w * 0.23, 0.02 + f * 0.055, d * 0.076)
}
/** The parts north and south of the old town, which stands between them on rocks of its own (stockholm/landmark.ts). */
export function city(kit: Kit, root: T.Object3D, { norr, soder }: Record<'norr' | 'soder', { x: number; y: number; z: number; r: number }>) {
  const quay = (s: typeof norr, c = '#b5aea2') => kit.disk(root, c, s.r + 0.05, 0.16, s.x, s.y - 0.15, s.z, s.r + 0.03, 40)
  quay(norr); quay(soder)
  const blocks = (s: typeof norr, n: number, skip: (x: number, z: number) => boolean) => { const built: [number, number][] = []; for (let i = 0; i < 700 && built.length < n; i++) { const a = i * 2.4, d = Math.sqrt(i / 700) * s.r, x = Math.cos(a) * d, z = Math.sin(a) * d; if (d > s.r - 0.12 || skip(x, z) || built.some(([p, q]) => Math.hypot(p - x, q - z) < 0.25)) continue; built.push([x, z]); const h = 0.17 + 0.15 * dice(i, 4); if (i % 3) kit.block(root, TOWN[(i * 3) % 7], 0.18, h, 0.16, s.x + x, s.z + z, { y: s.y, floors: Math.round(h / 0.07), bays: 2, roof: ROOFS[i % 4], turn: 0.1 * (i % 3) }); else old(kit, root, s.x + x, s.z + z, h, i, s.y, i, 0.16) } }
  blocks(norr, 32, (x, z) => Math.abs(z + 0.28 - x * 0.6) < 0.21 && x > -0.14 && x < 0.64)
  // Five towers from the time when everything had to be modern.
  for (let i = 0; i < 5; i++) kit.block(root, i % 2 ? '#cfd6d8' : '#e3e7e6', 0.1, 0.5, 0.07, norr.x + i * 0.125, norr.z - 0.28 + i * 0.075, { y: norr.y, floors: 7, bays: 2, roof: '#8f979c' })
  blocks(soder, 19, (x, z) => Math.hypot(x - 0.18, z - 0.26) < 0.36)
  const ball = kit.group(root, soder.x + 0.19, soder.y, soder.z + 0.28); ball.scale.setScalar(1.45); kit.disk(ball, '#c9cdd0', 0.17, 0.05); kit.ball(ball, '#f7f9fa', 0.17, 0, 0.18, 0); for (const y of [0.1, 0.18, 0.26]) { const r = Math.sqrt(0.17 ** 2 - (y - 0.18) ** 2); kit.ring(ball, '#cfd8dc', r + 0.001, 0.004, 0, y, 0).rotation.x = Math.PI / 2 }
}
/** A red cottage right at the water with its own jetty along +z, and a boat. For the shores of every island. */
export function summerhouse(kit: Kit, p: T.Object3D, x: number, y: number, z: number, turn: number, i: number, reach: number) {
  const g = kit.group(p, x, y, z); g.rotation.y = turn; home(kit, g, i % 4 === 2 ? 'ochre' : 'falu', 0, 0, { w: 0.2, d: 0.26, h: 0.15, i }); kit.box(g, '#a59a90', 0.19, 0.16, 0.25, 0, -0.16, 0) // on stone, for the slope
  const j = jetty(kit, g, reach, 0.075); j.position.set(0.03, -y + 0.003, 0.16)
  if (i % 3 !== 1) { const b = kit.group(g, 0.13, -y, 0.1 + reach); b.rotation.y = Math.PI / 2; b.scale.setScalar(0.26); kit.area(b, ['#ffffff', '#2f5f8f', '#c9975c'][i % 3], [[-0.5, -0.17], [0.2, -0.17], [0.5, 0], [0.2, 0.17], [-0.5, 0.17]], { y: -0.06, h: 0.2, soft: false }); kit.box(b, '#8a6a4c', 0.1, 0.03, 0.3, -0.1, 0.14, 0) }
  if (i % 4 === 0) flag(kit, g, -0.21, -0.06, 0.2, 1.2).scale.setScalar(0.42)
}
/** Stones of the Vikings: a tall slab with a snake on it, painted red as they were, facing +z. */
export function runestone(kit: Kit, p: T.Object3D, h = 0.6, w = 0.3, i = 0) {
  const g = kit.live(p), a = w / 2, red: Paint = '#b83226'
  const m = kit.cut(g, ['#a9a49c', '#b8a49a', '#9f9c97', '#b0aaa0'][i % 4], [[-a, -0.08], [a, -0.08], [a * 0.96, h * 0.62], [a * 0.6, h * 0.92], [0, h], [-a * 0.7, h * 0.9], [-a, h * 0.58]], 0.09); m.name = 'stone'
  const z = 0.048, run = (k: number): P3[] => [[-0.32, 0.08], [-0.76, 0.18], [-0.78, 0.55], [-0.5, 0.8], [0, 0.9], [0.5, 0.8], [0.76, 0.55], [0.74, 0.18], [0.3, 0.08]].map(([x, y]): P3 => [x * a * k, h * (0.5 + (y - 0.5) * k), z])
  kit.tube(g, red, run(1), 0.0075); kit.tube(g, red, run(0.74), 0.0075); kit.ball(g, red, 0.022, -0.3 * a, h * 0.1, z, 0.016, 0.006)
  // The writing runs between the two lines. A cross in the middle, for the new god.
  const out = new T.CatmullRomCurve3(run(1).map((v) => new T.Vector3(...v))), inn = new T.CatmullRomCurve3(run(0.74).map((v) => new T.Vector3(...v)))
  for (let k = 1; k < 24; k++) { const u = out.getPoint(k / 24), v = inn.getPoint(k / 24); kit.rod(g, red, [u.x, u.y, z], [v.x, v.y, z], 0.005); if (k % 3) { const q = inn.getPoint((k + 0.45) / 24); kit.rod(g, red, [(u.x + v.x) / 2, (u.y + v.y) / 2, z], [q.x, q.y, z], 0.004) } }
  kit.box(g, red, 0.014, h * 0.3, 0.008, 0, h * 0.33, z); kit.box(g, red, a * 0.62, 0.014, 0.008, 0, h * 0.5, z)
  return g
}
export { FALU, WHITE }
