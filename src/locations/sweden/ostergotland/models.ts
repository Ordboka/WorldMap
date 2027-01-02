// The things of Östergötland: stone churches with a lantern on top, long red barns, combines, the castle of Vadstena and the cathedral of Linköping.
import * as T from 'three'
import { TAU, dice } from '@/engine/ease'
import type { Kit } from '@/engine/kit'
import { AMBER, railcar, type To } from '@/locations/norway/vehicles'
import { FALU, WHITE } from '../shared'

const LIME = '#efe9da', COPPER = '#6fa892', SLATE = '#4c4d55'
/** Loose quads, for ground and water that slope: every four corners go around once. */
export function sheet(kit: Kit, p: T.Object3D, paint: string | T.Material, quads: [number, number, number][][]) {
  const pos = quads.flatMap(([a, b, c, d]) => [...a, ...b, ...c, ...a, ...c, ...d]), g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return kit.mesh(p, g, paint)
}
/** A white village church, looking along +x to the choir, with a black roof and a lantern on the tower. */
export function church(kit: Kit, p: T.Object3D, x: number, z: number, y = 0, size = 1, i = 0) {
  const g = kit.group(p, x, y, z); g.scale.setScalar(size)
  kit.box(g, LIME, 0.34, 0.19, 0.19, 0.12, 0, 0); kit.cut(g, i % 2 ? '#8f4f3c' : SLATE, [[-0.115, 0], [0.115, 0], [0, 0.13]], 0.36, 0.12, 0.19, 0).rotation.y = Math.PI / 2
  for (const u of [0.02, 0.13, 0.24]) for (const v of [-1, 1]) kit.box(g, kit.window, 0.035, 0.08, 0.01, u, 0.06, v * 0.097)
  kit.box(g, LIME, 0.17, 0.4, 0.17, -0.12, 0, 0); kit.cone(g, SLATE, 0.135, 0.09, -0.12, 0.4, 0, 4).rotation.y = Math.PI / 4
  if (i % 3) { kit.box(g, LIME, 0.075, 0.07, 0.075, -0.12, 0.46, 0); kit.cone(g, SLATE, 0.07, 0.13, -0.12, 0.53, 0, 8) } else kit.cone(g, SLATE, 0.1, 0.36, -0.12, 0.42, 0, 8)
  for (const v of [-1, 1]) kit.box(g, '#3d3a40', 0.045, 0.07, 0.012, -0.12, 0.29, v * 0.083)
  return g
}
/** The long red barn of a farm on the plain, with a grey roof and a silo beside it. */
export function barn(kit: Kit, p: T.Object3D, x: number, z: number, y: number, turn: number, long: number, silo: boolean) {
  const g = kit.group(p, x, y, z), a = 0.11, h = 0.15; g.rotation.y = turn
  kit.cut(g, FALU, [[-a, 0], [a, 0], [a, h], [0, h + 0.1], [-a, h]], long); kit.cut(g, '#7d7f86', [[-a * 1.2, h - 0.012], [0, h + 0.1], [a * 1.2, h - 0.012], [a * 1.2, h + 0.012], [0, h + 0.125], [-a * 1.2, h + 0.012]], long + 0.04)
  for (const s of [-1, 1]) { kit.box(g, WHITE, 0.012, 0.115, 0.1, s * a, 0, 0); kit.box(g, '#5d2a22', 0.016, 0.1, 0.08, s * a, 0, 0); for (const e of [-1, 1]) kit.box(g, WHITE, 0.014, h, 0.014, s * a, 0, (e * long) / 2) }
  if (silo) { kit.disk(g, '#c9ced2', 0.055, 0.3, a + 0.09, 0, -long * 0.3, 0.055, 12); kit.cone(g, '#aeb4b9', 0.06, 0.05, a + 0.09, 0.3, -long * 0.3, 12) }
}
/** A round bale, lying on its side. */
export const bale = (kit: Kit, p: T.Object3D, x: number, y: number, z: number, turn: number, r = 0.05) => { const g = kit.group(p, x, y + r * 0.95, z); g.rotation.y = turn; const m = kit.disk(g, '#dcb65a', r, r * 1.7, 0, 0, r * 0.85, r, 12); m.rotation.x = -Math.PI / 2; const e = kit.disk(g, '#c79a3e', r * 0.6, r * 1.74, 0, 0, r * 0.87, r * 0.6, 12); e.rotation.x = -Math.PI / 2 }
/** A combine that eats along +x. Turn `reel.rotation.z`. */
export function combine(kit: Kit, p: T.Object3D, color: string) {
  const g = kit.live(p); kit.box(g, color, 0.2, 0.09, 0.13, -0.03, 0.05, 0); kit.box(g, color, 0.12, 0.04, 0.12, -0.07, 0.14, 0); kit.box(g, '#33405a', 0.06, 0.07, 0.1, 0.075, 0.1, 0); kit.box(g, WHITE, 0.07, 0.012, 0.11, 0.075, 0.17, 0); kit.rod(g, color, [-0.02, 0.15, 0.05], [-0.13, 0.19, 0.13], 0.011)
  for (const v of [-0.07, 0.07]) { kit.disk(g, '#23232b', 0.05, 0.03, 0.06, 0.05, v - 0.015, 0.05, 12).rotation.x = Math.PI / 2; kit.disk(g, '#23232b', 0.03, 0.025, -0.1, 0.03, v - 0.012, 0.03, 10).rotation.x = Math.PI / 2 }
  kit.box(g, '#5c6068', 0.05, 0.03, 0.3, 0.15, 0.01, 0); const reel = kit.live(g, 0.17, 0.055, 0); for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU; kit.box(reel, '#c9402f', 0.01, 0.01, 0.29, Math.cos(a) * 0.035, Math.sin(a) * 0.035 - 0.005, 0) }
  return { g, reel }
}
/** Vadstena Castle from the town side, 1.5 wide: the palace at the back, the courtyard, and four round gun towers in the moat. */
export function castle(kit: Kit, p: T.Object3D) {
  const wall = '#e9dfc8', trim = '#c8b592', stone = '#c0a898', roof = SLATE, W = 1.16, D = 0.26, H = 0.5, Z = -0.36
  kit.box(p, kit.water('#2f7a9c', '#8cc8d4'), 2.02, 0.03, 1.66, 0, 0, 0); kit.box(p, '#d2c39c', 1.6, 0.05, 1.24, 0, 0, 0)
  for (const x of [-1.02, 1.02]) kit.box(p, '#b3a996', 0.05, 0.05, 1.72, x, 0, 0); for (const z of [-0.84, 0.84]) kit.box(p, '#b3a996', 2.09, 0.05, 0.05, 0, 0, z)
  // The ramparts are grass on top, and low enough to look over.
  for (const s of [-1, 1]) { kit.box(p, stone, 0.12, 0.13, 1.0, s * 0.74, 0.04, 0.02); kit.box(p, '#86a852', 0.1, 0.02, 1.0, s * 0.74, 0.165, 0.02); kit.box(p, stone, 0.5, 0.11, 0.11, s * 0.4, 0.04, 0.56); kit.box(p, '#86a852', 0.5, 0.02, 0.09, s * 0.4, 0.145, 0.56); kit.box(p, stone, 0.09, 0.17, 0.13, s * 0.16, 0.04, 0.56); kit.ball(p, stone, 0.035, s * 0.16, 0.235, 0.56) }
  for (const [x, z] of [[-0.74, 0.54], [0.74, 0.54], [-0.74, -0.52], [0.74, -0.52]]) { kit.disk(p, stone, 0.185, 0.27, x, 0, z, 0.172, 20); kit.disk(p, trim, 0.182, 0.02, x, 0.26, z, 0.182, 20); kit.disk(p, LIME, 0.13, 0.06, x, 0.27, z, 0.13, 16); kit.ball(p, COPPER, 0.145, x, 0.32, z, 0.125); kit.rod(p, COPPER, [x, 0.42, z], [x, 0.53, z], 0.008); for (let i = 0; i < 6; i++) { const a = i * 1.047 + 0.5; kit.box(p, '#4b4244', 0.03, 0.04, 0.03, x + Math.cos(a) * 0.168, 0.14, z + Math.sin(a) * 0.168) } }
  // The palace: three floors, a gable full of scrolls at each end, and a tower with the chapel in the middle.
  kit.box(p, wall, W, H, D, 0, 0.04, Z); for (const y of [0.2, 0.36, 0.52]) kit.box(p, trim, W + 0.02, 0.014, D + 0.02, 0, y, Z); kit.cut(p, roof, [[-D / 2 - 0.02, 0], [D / 2 + 0.02, 0], [0.02, 0.2], [-0.02, 0.2]], W - 0.05, 0, H + 0.04, Z).rotation.y = Math.PI / 2
  for (const s of [-1, 1]) { const e = kit.cut(p, wall, [[-0.15, 0], [0.15, 0], [0.135, 0.06], [0.1, 0.075], [0.1, 0.13], [0.065, 0.145], [0.06, 0.2], [0, 0.26], [-0.06, 0.2], [-0.065, 0.145], [-0.1, 0.13], [-0.1, 0.075], [-0.135, 0.06]], 0.035, s * (W / 2 - 0.012), H + 0.04, Z); e.rotation.y = Math.PI / 2; kit.rod(p, COPPER, [s * (W / 2 - 0.012), H + 0.29, Z], [s * (W / 2 - 0.012), H + 0.4, Z], 0.007); kit.box(p, wall, 0.11, H + 0.05, 0.09, s * 0.36, 0.04, Z + 0.16); kit.cone(p, roof, 0.085, 0.12, s * 0.36, H + 0.09, Z + 0.16, 4).rotation.y = Math.PI / 4 }
  kit.box(p, wall, 0.24, 0.7, 0.1, 0, 0.04, Z + 0.16); kit.box(p, wall, 0.24, 0.24, 0.24, 0, H + 0.04, Z + 0.09); kit.box(p, trim, 0.27, 0.02, 0.27, 0, 0.77, Z + 0.09); kit.disk(p, roof, 0.17, 0.1, 0, 0.79, Z + 0.09, 0.09, 8); kit.disk(p, LIME, 0.07, 0.09, 0, 0.89, Z + 0.09, 0.07, 8); kit.ball(p, COPPER, 0.085, 0, 0.98, Z + 0.09, 0.06); kit.cone(p, COPPER, 0.03, 0.2, 0, 1.02, Z + 0.09, 8)
  for (let i = 0; i < 9; i++) { const x = -0.51 + i * 0.1275; if (Math.abs(x) < 0.13 || Math.abs(Math.abs(x) - 0.36) < 0.06) continue; for (let f = 0; f < 3; f++) for (const v of [-1, 1]) { if (v > 0 && f === 1 && i === 2) continue; kit.box(p, trim, 0.062, 0.095, 0.012, x, 0.075 + f * 0.16, Z + v * D * 0.5); kit.box(p, kit.window, 0.042, 0.075, 0.018, x, 0.085 + f * 0.16, Z + v * D * 0.5) } }
  for (const f of [1, 2, 3]) kit.box(p, kit.window, 0.05, 0.08, 0.012, 0, 0.09 + f * 0.17, Z + 0.212)
  // The bridge to the town.
  kit.box(p, '#7a5236', 0.2, 0.03, 0.34, 0, 0.05, 0.75); for (const s of [-1, 1]) { kit.box(p, '#5f3f2a', 0.015, 0.05, 0.34, s * 0.1, 0.08, 0.75); kit.rod(p, '#8a3a2c', [s * 0.1, 0.06, 0.66], [s * 0.1, 0.3, 0.66], 0.012); kit.rod(p, '#8a3a2c', [s * 0.1, 0.3, 0.54], [s * 0.1, 0.3, 0.84], 0.01) } kit.rod(p, '#8a3a2c', [-0.12, 0.29, 0.66], [0.12, 0.29, 0.66], 0.012)
}
/** Linköping Cathedral, 1.1 long: grey stone, one great nave, and a tower that can be seen from half the county. The tower is in the west (-x). */
export function cathedral(kit: Kit, p: T.Object3D, x: number, y: number, z: number) {
  const g = kit.group(p, x, y, z), s = '#bdb6a4', dark = '#8f897b'
  kit.box(g, s, 0.72, 0.3, 0.28, 0.1, 0, 0); kit.cut(g, COPPER, [[-0.16, 0], [0.16, 0], [0, 0.17]], 0.74, 0.1, 0.3, 0).rotation.y = Math.PI / 2; kit.box(g, s, 0.16, 0.3, 0.42, 0.12, 0, 0); kit.cut(g, COPPER, [[-0.095, 0], [0.095, 0], [0, 0.13]], 0.44, 0.12, 0.3, 0)
  kit.disk(g, s, 0.14, 0.27, 0.46, 0, 0, 0.14, 8); kit.cone(g, COPPER, 0.155, 0.14, 0.46, 0.27, 0, 8)
  for (let i = 0; i < 6; i++) for (const v of [-1, 1]) { if (i === 3) continue; kit.box(g, kit.window, 0.05, 0.16, 0.012, -0.18 + i * 0.115, 0.08, v * 0.141); kit.box(g, dark, 0.02, 0.27, 0.03, -0.24 + i * 0.115, 0, v * 0.15) }
  kit.box(g, s, 0.24, 0.62, 0.24, -0.36, 0, 0); for (const h of [0.2, 0.4, 0.6]) kit.box(g, dark, 0.255, 0.014, 0.255, -0.36, h, 0)
  for (const v of [-1, 1]) for (const u of [-0.05, 0.05]) { kit.box(g, '#3b3d46', 0.045, 0.11, 0.01, -0.36 + u, 0.44, v * 0.121); kit.box(g, '#3b3d46', 0.01, 0.11, 0.045, -0.36 + v * 0.121, 0.44, u) }
  for (const u of [-1, 1]) for (const v of [-1, 1]) kit.cone(g, COPPER, 0.035, 0.13, -0.36 + u * 0.1, 0.62, v * 0.1, 6)
  kit.cone(g, COPPER, 0.13, 0.62, -0.36, 0.62, 0, 8); kit.rod(g, '#e2b04a', [-0.36, 1.22, 0], [-0.36, 1.34, 0], 0.008); kit.box(g, '#e2b04a', 0.05, 0.01, 0.01, -0.36, 1.29, 0)
}
/** A tram of Norrköping, which has been yellow as long as there have been trams: green on top and at the bottom, and upright in front (photo at https://sv.wikipedia.org/wiki/Norrköpings_spårväg). Points along +x, and `to` is where each end goes. */
export function tram(kit: Kit, p: T.Object3D, to: To = ['3 Vidablick', '3 Klockaretorpet']) {
  const g = kit.live(p); g.name = 'vehicle tram'
  for (const nose of [1, -1] as const) railcar(kit, g, { body: '#f0a62c', roof: '#1f7d6c', chin: '#1f7d6c', doors: '#27303a', cheek: '#27303a', rake: 0.2, form: 'flexity', sign: AMBER, face: { round: 0.16, glass: [0.4, 0.95, 0.86, 0.02, 0.02, 0.02], mask: undefined, eyes: [[0.62, 0.27, 0.05, 0.05, 0, true]] }, name: { say: '37', ink: '#3a2c12', up: 0.2, at: -0.42, high: 0.07 } }, { len: 0.3, h: 0.16, w: 0.12, y: 0.03, x: nose * 0.157, nose, arm: nose > 0, to })
  return g
}
/** Bare rock with a few pines, low in the water. */
export function skerry(kit: Kit, p: T.Object3D, x: number, z: number, r: number, i: number) {
  const m = kit.ball(p, ['#a9a096', '#b7aca0', '#9a948c'][i % 3], r, x, -0.01, z, r * 0.34, r * (0.6 + 0.3 * dice(i, 4))); m.rotation.y = dice(i, 5) * 3
  if (r > 0.13) for (let k = 0; k < 3; k++) pine(kit, p, x + (dice(i, k + 6) - 0.5) * r, z + (dice(i, k + 9) - 0.5) * r * 0.7, r * 0.2, 0.2 + 0.12 * dice(i, k + 12))
}
export function pine(kit: Kit, p: T.Object3D, x: number, z: number, y: number, h: number) { const g = kit.group(p, x, y, z); g.scale.setScalar(h); kit.disk(g, '#a5643e', 0.05, 0.62, 0, 0, 0, 0.035, 5); kit.ball(g, '#3f7a4c', 0.27, 0, 0.72, 0, 0.17); kit.ball(g, '#4a8755', 0.18, 0.06, 0.92, 0.02, 0.13) }
export function oak(kit: Kit, p: T.Object3D, x: number, z: number, y: number, h: number, i: number) { const g = kit.group(p, x, y, z); g.scale.setScalar(h); kit.disk(g, '#6b5140', 0.075, 0.4, 0, 0, 0, 0.055, 5); kit.ball(g, ['#5d8f3c', '#6b9b42', '#528538'][i % 3], 0.38, 0, 0.66, 0, 0.3); kit.ball(g, ['#6b9b42', '#7aa84a'][i % 2], 0.24, 0.2, 0.8, 0.08, 0.2) }
/** A sailing boat that points along +x. */
export function sloop(kit: Kit, p: T.Object3D, len: number, sail = '#ffffff') { const b = kit.boat(p, 0, 0, { len, color: '#f7f5ee', cabin: '' }); kit.rod(b, '#8a6a4c', [len * 0.08, 0, 0], [len * 0.08, len * 1.4, 0], 0.007); kit.cut(b, sail, [[len * 0.02, len * 0.25], [-len * 0.45, len * 0.25], [len * 0.02, len * 1.3]], 0.008); kit.cut(b, '#ffffff', [[len * 0.13, len * 0.22], [len * 0.46, len * 0.18], [len * 0.13, len * 1.15]], 0.008); return b }
/** A holiday motor boat for the locks, .34 long, pointing along +x. */
export function cruiser(kit: Kit, p: T.Object3D) {
  const b = kit.live(p); const hull = kit.cut(b, '#fbfaf5', [[-0.17, 0], [0.13, 0], [0.18, 0.075], [-0.17, 0.065]], 0.115); hull.name = 'hull'; kit.box(b, '#1f5f9a', 0.33, 0.014, 0.118, -0.005, 0.03, 0); kit.box(b, '#c99a63', 0.13, 0.006, 0.095, -0.1, 0.066, 0); kit.box(b, '#fbfaf5', 0.12, 0.05, 0.085, 0.035, 0.066, 0); kit.box(b, '#27303a', 0.122, 0.022, 0.087, 0.035, 0.085, 0); kit.rod(b, '#f2efe8', [-0.16, 0.06, 0], [-0.175, 0.17, 0], 0.005); kit.box(b, '#1267a8', 0.055, 0.036, 0.004, -0.2, 0.13, 0); kit.box(b, '#fbcb16', 0.056, 0.008, 0.006, -0.2, 0.144, 0)
  for (const u of [-0.12, -0.02, 0.08]) for (const v of [-1, 1]) kit.ball(b, '#e8622c', 0.013, u, 0.03, v * 0.065, 0.02)
  return b
}
