// The things of Östersund: the church on Frösön with its two towers, a composer's house, the museum, the theatre, and what stands on the ice.
import * as T from 'three'
import { TAU, dice, lerp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { FALU, WHITE, doll, limb } from '../../shared'

const TAR = '#4a3f3c', SHINGLE = '#5a4d48', GOLD = '#e8b63e', LIME = '#f6f2e8', SNOW = '#fbfcfd', LOG = '#5b4032', IRON = '#3a4150'
/** A pitched roof, ridge along x, with old snow on the side away from the sun. */
export function roof(kit: Kit, g: T.Object3D, c: string, w: number, d: number, y: number, up: number, x = 0, z = 0, over = 0.05, snow = true) {
  const a = d / 2 + over, slope = Math.atan2(up, d / 2), len = a / Math.cos(slope)
  for (const s of [-1, 1]) { const r = kit.box(g, c, w + over * 2, 0.03, len, x, y + up / 2 - (over * Math.tan(slope)) / 2 - 0.004, z + (s * a) / 2); r.rotation.x = s * slope; if (snow && s < 0) { const q = kit.box(g, SNOW, w + over * 2 - 0.02, 0.026, len - 0.03, x, y + up / 2 - (over * Math.tan(slope)) / 2 + 0.022, z + (s * a) / 2); q.rotation.x = s * slope } }
  kit.box(g, snow ? SNOW : c, w + over * 2, 0.03, 0.05, x, y + up - 0.008, z)
}
const gable = (kit: Kit, g: T.Object3D, c: string, w: number, d: number, h: number, up: number, x = 0, z = 0) => { const m = kit.cut(g, c, [[-d / 2, 0], [d / 2, 0], [d / 2, h], [0, h + up], [-d / 2, h]], w, x, 0, z); m.rotation.y = Math.PI / 2; return m }

/** Frösö church: white stone, a steep black roof, a lower choir in the east (+x), and in the west what is left of a tower. 1.5 long. */
export function frosoChurch(kit: Kit, p: T.Object3D) {
  const g = kit.live(p)
  gable(kit, g, LIME, 0.72, 0.46, 0.3, 0.36); roof(kit, g, TAR, 0.72, 0.46, 0.3, 0.36)
  gable(kit, g, LIME, 0.32, 0.34, 0.24, 0.26, 0.5); roof(kit, g, TAR, 0.3, 0.34, 0.24, 0.26, 0.52)
  kit.box(g, LIME, 0.3, 0.3, 0.32, -0.5, 0, 0); gable(kit, g, LIME, 0.3, 0.32, 0.3, 0.16, -0.5); roof(kit, g, TAR, 0.28, 0.32, 0.3, 0.16, -0.51, 0, 0.04)
  kit.box(g, LIME, 0.22, 0.2, 0.22, 0.42, 0, -0.26); kit.box(g, TAR, 0.26, 0.03, 0.26, 0.42, 0.2, -0.26)
  const arch = (x: number, z: number, side: number, h = 0.13) => { const w = kit.group(g, x, 0.13, z); w.rotation.y = side; kit.box(w, '#d9d2c2', 0.08, h, 0.012); kit.box(w, kit.window, 0.055, h - 0.02, 0.018, 0, 0.01, 0); kit.disk(w, kit.window, 0.0275, 0.012, 0, h - 0.01, -0.003, 0.0275, 10).rotation.x = Math.PI / 2 }
  for (const x of [-0.22, 0, 0.22]) { arch(x, 0.231, 0); arch(x, -0.231, Math.PI) } arch(0.52, 0.171, 0, 0.1); arch(0.661, 0, Math.PI / 2, 0.1)
  const door = kit.live(g, -0.55, 0, 0.162); kit.box(door, '#5a3a2a', 0.1, 0.17, 0.014, 0.05, 0, 0); kit.ball(door, GOLD, 0.008, 0.085, 0.08, 0.012); kit.box(g, '#d9d2c2', 0.13, 0.19, 0.008, -0.5, 0, 0.16); kit.box(g, '#23202a', 0.1, 0.17, 0.01, -0.5, 0, 0.16)
  kit.rod(g, IRON, [0.66, 0.5, 0], [0.66, 0.6, 0], 0.006); kit.rod(g, IRON, [0.66, 0.56, -0.025], [0.66, 0.56, 0.025], 0.005)
  return Object.assign(g, { door })
}
/** The bell tower from 1754, 1.5 high. It is built up from below: `parts` are the shed, the posts, the bells' floor, the onion and the cock. */
export function bellTower(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), part = (y: number) => { const q = kit.live(g, 0, y, 0); q.userData.y = y; return q }
  const shed = part(0); kit.box(shed, '#6a4238', 0.4, 0.17, 0.4); for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { kit.box(shed, '#573630', 0.008, 0.17, 0.008, -0.18 + i * 0.045, 0, s * 0.2); kit.box(shed, '#573630', 0.008, 0.17, 0.008, s * 0.2, 0, -0.18 + i * 0.045) } roof(kit, shed, SHINGLE, 0.4, 0.4, 0.17, 0.15, 0, 0, 0.035); kit.box(shed, '#3a2723', 0.1, 0.14, 0.01, 0, 0, 0.202)
  const posts = part(0.2); for (let i = 0; i < 12; i++) { const s = Math.floor(i / 3), k = (i % 3) - 1, a = (s * Math.PI) / 2, x = k * 0.13, z = 0.15, u = k * 0.095, v = 0.105, c = Math.cos(a), q = Math.sin(a); kit.rod(posts, SHINGLE, [x * c + z * q, 0, -x * q + z * c], [u * c + v * q, 0.42, -u * q + v * c], 0.021) }
  const deck = part(0.62); kit.box(deck, SHINGLE, 0.36, 0.025, 0.36); for (const s of [-1, 1]) { kit.box(deck, WHITE, 0.36, 0.016, 0.014, 0, 0.09, s * 0.17); kit.box(deck, WHITE, 0.014, 0.016, 0.36, s * 0.17, 0.09, 0); for (let i = 0; i < 8; i++) { kit.box(deck, WHITE, 0.011, 0.07, 0.011, -0.16 + i * 0.0457, 0.022, s * 0.17); kit.box(deck, WHITE, 0.011, 0.07, 0.011, s * 0.17, 0.022, -0.16 + i * 0.0457) } }
  for (const x of [-1, 1]) for (const z of [-1, 1]) kit.box(deck, SHINGLE, 0.032, 0.25, 0.032, x * 0.12, 0.02, z * 0.12)
  const onion = part(0.88), turn = (rows: [number, number][], c = SHINGLE, sides = 8) => { const m = kit.lathe(onion, c, rows, 0, 0, 0, sides); m.rotation.y = Math.PI / 8; return m }
  turn([[0.27, 0], [0.2, 0.05], [0.14, 0.11], [0.13, 0.13]], TAR, 4).rotation.y = Math.PI / 4; turn([[0.12, 0.12], [0.165, 0.18], [0.17, 0.23], [0.12, 0.3], [0.06, 0.34], [0.05, 0.36]]); turn([[0.055, 0.35], [0.055, 0.42], [0.075, 0.43], [0.02, 0.48], [0.008, 0.62], [0, 0.63]], TAR)
  const cock = part(1.5); kit.ball(cock, GOLD, 0.02, 0, 0.01, 0); kit.rod(cock, IRON, [0, 0, 0], [0, 0.08, 0], 0.004); kit.cut(cock, GOLD, [[0.05, 0.13], [0.03, 0.15], [0.015, 0.11], [-0.015, 0.1], [-0.05, 0.15], [-0.065, 0.11], [-0.03, 0.07], [0.015, 0.075]], 0.01)
  const bells = [bell(kit, deck, 0.062), bell(kit, deck, 0.045)]; bells[0].position.set(-0.05, 0.23, 0); bells[1].position.set(0.07, 0.23, 0)
  return { g, parts: [shed, posts, deck, onion, cock], bells }
}
/** Hangs from its origin. */
export function bell(kit: Kit, p: T.Object3D, r: number) { const b = kit.live(p); kit.lathe(b, '#8f7a3e', [[r, -r * 1.9], [r * 0.82, -r * 1.55], [r * 0.6, -r * 0.8], [r * 0.45, -r * 0.3], [0, -r * 0.1]], 0, 0, 0, 14); kit.ball(b, '#4a3f2c', r * 0.22, 0, -r * 1.9, 0); return b }

/** Sommarhagen: a fortress of dark logs with a steep roof, white windows and a veranda. The front, with the view, looks along +z. */
export function sommarhagen(kit: Kit, p: T.Object3D) {
  const g = kit.live(p); kit.box(g, '#9a958c', 0.94, 0.09, 0.62)
  const b = kit.group(g, 0, 0.09, 0); gable(kit, b, LOG, 0.9, 0.56, 0.34, 0.34); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) kit.box(b, '#4b3429', 0.905, 0.008, 0.012, 0, 0.05 + i * 0.05, s * 0.28); roof(kit, b, '#6b5a50', 0.9, 0.56, 0.34, 0.34, 0, 0, 0.09)
  const f = kit.group(g, 0.16, 0.09, 0.26); kit.cut(f, LOG, [[-0.2, 0], [0.2, 0], [0.2, 0.38], [0, 0.66], [-0.2, 0.38]], 0.2); for (const s of [-1, 1]) { const r = kit.box(f, '#6b5a50', 0.4, 0.03, 0.3, s * 0.12, 0.5, 0); r.rotation.z = -s * 0.95 }
  const pane = (q: T.Object3D, x: number, y: number, z: number, w: number, h: number) => { kit.box(q, '#c8453a', w + 0.035, h + 0.035, 0.015, x, y - 0.017, z); kit.box(q, WHITE, w + 0.012, h + 0.012, 0.018, x, y - 0.006, z); kit.box(q, kit.window, w, h, 0.024, x, y, z); kit.box(q, WHITE, 0.008, h, 0.028, x, y, z); kit.box(q, WHITE, w, 0.008, 0.028, x, y + h / 2, z) }
  pane(f, 0, 0.12, 0.1, 0.22, 0.24); pane(f, 0, 0.45, 0.1, 0.07, 0.08); for (const x of [-0.34, -0.16]) pane(b, x, 0.12, 0.28, 0.09, 0.13)
  for (const s of [-1, 1]) { kit.tube(b, '#6b5a50', [[s * 0.52, 0.63, 0], [s * 0.6, 0.72, 0], [s * 0.67, 0.73, 0]], 0.014); kit.box(b, '#c8453a', 0.01, 0.12, 0.1, s * 0.452, 0.36, 0); kit.box(b, kit.window, 0.014, 0.1, 0.07, s * 0.452, 0.37, 0) }
  kit.box(b, '#8a7a70', 0.09, 0.26, 0.09, -0.2, 0.56, -0.06); kit.box(b, SNOW, 0.1, 0.02, 0.1, -0.2, 0.82, -0.06); kit.box(g, '#8a6a4c', 0.44, 0.09, 0.2, -0.26, 0, 0.4); for (const x of [-0.46, -0.32, -0.18, -0.06]) kit.box(g, WHITE, 0.012, 0.1, 0.012, x, 0.09, 0.49); kit.box(g, WHITE, 0.42, 0.012, 0.014, -0.26, 0.19, 0.49)
  return g
}
/** A grand piano, keys towards -x. The lid is up. */
export function piano(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), P: P2[] = [[-0.16, -0.14], [-0.16, 0.14], [0.02, 0.13], [0.1, 0.03], [0.2, -0.01], [0.22, -0.1], [0.17, -0.14]]
  kit.area(g, '#1d1b22', P, { y: 0.14, h: 0.055, soft: false }); kit.box(g, '#1d1b22', 0.06, 0.03, 0.27, -0.18, 0.13, 0); kit.box(g, '#ffffff', 0.045, 0.008, 0.25, -0.185, 0.16, 0); for (let i = 0; i < 9; i++) kit.box(g, '#1d1b22', 0.026, 0.008, 0.012, -0.176, 0.166, -0.11 + i * 0.027)
  for (const [x, z] of [[-0.13, -0.11], [-0.13, 0.11], [0.15, -0.08]]) kit.rod(g, '#1d1b22', [x, 0, z], [x, 0.14, z], 0.014); const lid = kit.group(g, 0, 0.195, -0.14); lid.rotation.x = -0.75; kit.area(lid, '#2b2833', P.map(([x, z]): P2 => [x, z + 0.14]), { h: 0.012, soft: false }); kit.rod(g, '#8a6a3c', [0.05, 0.19, 0.06], [0.05, 0.33, -0.02], 0.005)
  kit.box(g, '#1d1b22', 0.02, 0.09, 0.16, -0.1, 0.19, 0).rotation.z = 0.3; kit.box(g, '#fffdf4', 0.006, 0.08, 0.12, -0.112, 0.2, 0).rotation.z = 0.3
  const stool = kit.group(g, -0.32, 0, 0); kit.box(stool, '#1d1b22', 0.1, 0.03, 0.13, 0, 0.09, 0); for (const s of [-1, 1]) kit.box(stool, '#1d1b22', 0.02, 0.09, 0.02, 0, 0, s * 0.045)
  return g
}
/** Jamtli's museum house: long, low and pale, with a wall of glass, and the flag of the republic, which hangs there like any other. */
export function museum(kit: Kit, p: T.Object3D) {
  const g = kit.group(p); kit.box(g, '#d8c8a4', 1.15, 0.4, 0.5); kit.box(g, '#b9a67e', 1.17, 0.05, 0.52); kit.box(g, '#6b727a', 1.2, 0.035, 0.55, 0, 0.4, 0); kit.box(g, SNOW, 1.16, 0.03, 0.51, 0, 0.43, 0)
  kit.box(g, '#a8503c', 0.34, 0.56, 0.42, -0.42, 0, 0.12); kit.box(g, SNOW, 0.36, 0.03, 0.44, -0.42, 0.56, 0.12); kit.box(g, kit.window, 0.62, 0.24, 0.02, 0.2, 0.08, 0.25); for (let i = 0; i < 8; i++) kit.box(g, WHITE, 0.012, 0.26, 0.03, -0.11 + i * 0.0886, 0.07, 0.25); kit.box(g, '#3a4150', 0.12, 0.2, 0.02, -0.42, 0, 0.335)
  const s = kit.sign(g, 'JAMTLI', 0.1, -0.42, 0.4, 0.333, { bg: '#a8503c', ink: '#fff6e0' }); s.position.z = 0.336
  return g
}
/** Storsjöteatern on the main square: yellow plaster and tall windows. The doors look along +z. */
export function theatre(kit: Kit, p: T.Object3D) {
  const g = kit.group(p); kit.box(g, '#e6bd6a', 0.95, 0.52, 0.42); kit.box(g, '#8a8480', 0.97, 0.05, 0.44); kit.box(g, WHITE, 1.0, 0.03, 0.47, 0, 0.5, 0); kit.cut(g, '#e6bd6a', [[-0.2, 0], [0.2, 0], [0, 0.13]], 0.05, 0, 0.53, 0.19); const r = kit.box(g, '#6a5a58', 0.96, 0.09, 0.4, 0, 0.53, 0); r.scale.z = 0.36; kit.box(g, SNOW, 0.92, 0.03, 0.33, 0, 0.62, 0)
  for (const x of [-0.36, -0.22, 0.22, 0.36]) for (const y of [0.08, 0.3]) { kit.box(g, WHITE, 0.085, 0.15, 0.02, x, y - 0.01, 0.21); kit.box(g, kit.window, 0.06, 0.125, 0.03, x, y, 0.21) } for (const x of [-0.09, 0, 0.09]) { kit.box(g, WHITE, 0.075, 0.2, 0.02, x, 0.04, 0.21); kit.box(g, '#7a3a34', 0.055, 0.175, 0.03, x, 0.04, 0.21); kit.box(g, kit.window, 0.055, 0.12, 0.03, x, 0.31, 0.21) }
  kit.box(g, '#8f2f3a', 0.4, 0.02, 0.12, 0, 0.27, 0.26); const s = kit.sign(g, 'TEATER', 0.075, 0, 0.545, 0.218, { bg: '#e6bd6a', ink: '#5a3a2a' }); s.position.z = 0.22
  return g
}
/** Arctura, full of hot water for the radiators of the town, with a restaurant on top. */
export function arctura(kit: Kit, p: T.Object3D, x: number, y: number, z: number) {
  const g = kit.group(p, x, y, z); kit.disk(g, '#e3e8ec', 0.2, 1.15, 0, 0, 0); for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU; kit.box(g, '#c3cdd6', 0.012, 1.14, 0.012, Math.cos(a) * 0.2, 0, Math.sin(a) * 0.2) } kit.disk(g, '#55606c', 0.27, 0.03, 0, 1.12, 0); kit.disk(g, kit.window, 0.25, 0.09, 0, 1.15, 0, 0.27); kit.disk(g, '#d9dfe4', 0.29, 0.04, 0, 1.24, 0); kit.rod(g, IRON, [0, 1.28, 0], [0, 1.6, 0], 0.01)
}
/** The lookout on top of Frösön, with its café. */
export function lookout(kit: Kit, p: T.Object3D, x: number, y: number, z: number) {
  const g = kit.group(p, x, y, z); for (const a of [-1, 1]) for (const b of [-1, 1]) kit.rod(g, '#6b727a', [a * 0.13, 0, b * 0.13], [a * 0.09, 0.95, b * 0.09], 0.017); for (const h of [0.3, 0.6]) for (const s of [-1, 1]) { const w = lerp(0.13, 0.09, h); kit.rod(g, '#6b727a', [-w, h, s * w], [w, h, s * w], 0.009); kit.rod(g, '#6b727a', [s * w, h, -w], [s * w, h, w], 0.009); kit.rod(g, '#6b727a', [-w, h - 0.28, s * w], [w, h, s * w], 0.007) }
  kit.box(g, '#a8503c', 0.3, 0.05, 0.3, 0, 0.93, 0); kit.box(g, kit.window, 0.27, 0.09, 0.27, 0, 0.98, 0); kit.box(g, '#6b727a', 0.34, 0.03, 0.34, 0, 1.07, 0); kit.box(g, SNOW, 0.32, 0.025, 0.32, 0, 1.1, 0); kit.house(g, FALU, 0.36, 0.05, { w: 0.24, d: 0.34, h: 0.18, roof: '#eef3f6', trim: WHITE })
}
/** The steamer, asleep in the ice until May. Points along +x. */
export function steamer(kit: Kit, p: T.Object3D) {
  const g = kit.group(p), hull = new T.Shape(([[-0.55, -0.1], [-0.6, 0], [-0.55, 0.1], [0.3, 0.12], [0.62, 0], [0.3, -0.12]] as P2[]).map(([x, z]) => new T.Vector2(x, z))); kit.mesh(g, new T.ExtrudeGeometry(hull, { depth: 0.12, bevelEnabled: false }).rotateX(-Math.PI / 2), '#2b2f38'); const s = kit.mesh(g, new T.ExtrudeGeometry(hull, { depth: 0.03, bevelEnabled: false }).rotateX(-Math.PI / 2), WHITE, 0, 0.12, 0); s.scale.set(1.01, 1, 1.03)
  kit.box(g, WHITE, 0.72, 0.13, 0.17, -0.1, 0.15, 0); for (let i = 0; i < 8; i++) kit.box(g, kit.window, 0.045, 0.05, 0.18, -0.4 + i * 0.085, 0.2, 0); kit.box(g, SNOW, 0.86, 0.025, 0.2, -0.08, 0.28, 0); kit.box(g, '#8a5a3a', 0.14, 0.11, 0.13, 0.2, 0.3, 0); kit.box(g, kit.window, 0.15, 0.045, 0.14, 0.2, 0.34, 0); kit.box(g, SNOW, 0.17, 0.02, 0.16, 0.2, 0.41, 0); kit.disk(g, '#e2b04a', 0.045, 0.24, -0.02, 0.3, 0, 0.04, 14); kit.disk(g, '#23212a', 0.043, 0.05, -0.02, 0.5, 0, 0.04, 14); kit.rod(g, '#c99a62', [0.42, 0.15, 0], [0.42, 0.55, 0], 0.01); kit.rod(g, '#c99a62', [-0.48, 0.15, 0], [-0.48, 0.45, 0], 0.008)
}
/** An animal from the weave, looking to the left (-x), drawn the way wool on a loom would do it: all corners. Its middle is at x 0, its feet at 0. */
export function woven(kit: Kit, p: T.Object3D, kind: number, c: string, c2: string) {
  const g = kit.live(p), b = (x: number, y: number, w: number, h: number, q = c) => kit.box(g, q, w, h, 0.012, x, y, 0)
  if (kind === 2) { b(0, 0.05, 0.03, 0.06); b(-0.012, 0, 0.012, 0.05); b(0.012, 0, 0.012, 0.05); b(0, 0.11, 0.024, 0.026, c2); b(-0.025, 0.085, 0.03, 0.012); return g } // one of the three hundred people
  b(0, 0.065, 0.13, 0.05); b(0, 0.083, 0.07, 0.014, c2); for (const x of [-0.055, -0.03, 0.035, 0.058]) b(x, 0, 0.014, 0.07); b(-0.075, 0.1, 0.03, 0.05); b(-0.1, 0.135, 0.055, 0.026); b(0.075, 0.085, 0.024, 0.014); b(0.09, 0.05, 0.012, 0.045)
  if (kind) { b(-0.085, 0.16, 0.012, 0.045, c2); b(-0.105, 0.19, 0.05, 0.012, c2); b(-0.062, 0.175, 0.03, 0.012, c2); b(-0.05, 0.175, 0.012, 0.03, c2) } else b(-0.078, 0.16, 0.012, 0.02)
  return g
}
/** The flag of the republic, blue over white over green. Hangs from the top of its pole, along +x. */
export function republic(kit: Kit, p: T.Object3D, x: number, y: number, z: number, h = 0.5, size = 0.6) {
  const g = kit.group(p, x, y, z); kit.rod(g, '#f2efe8', [0, 0, 0], [0, h, 0], 0.009); ;['#3f9a4c', '#ffffff', '#2f6fc0'].forEach((c, i) => kit.box(g, c, 0.42 * size, 0.093 * size, 0.012, 0.21 * size + 0.01, h - (0.3 - i * 0.093) * size, 0)); kit.disk(g, '#8a93a0', 0.034 * size, 0.018, 0.21 * size + 0.01, h - 0.16 * size, -0.009, 0.034 * size, 10).rotation.x = Math.PI / 2; return g
}
const COATS = ['#2f6fae', '#d8402f', '#e8b63e', '#3f7a5c', '#7a4a94', '#c96a3c', '#f4f1ea', '#e0679a', '#5a8fa8', '#b8322c'], HATS = ['#d8402f', '#f4f1ea', '#2f5a86', '#e8b63e', '#3f7a5c']
export const coat = (i: number) => COATS[i % 10]
/** Somebody dressed for a fine day in March. */
export const local = (kit: Kit, p: T.Object3D, i: number, size = 0.5) => { const d = doll(kit, p, coat(i), { hat: HATS[(i * 3) % 5], hair: ['#e2c069', '#6d4630', '#c9c5bd', '#3a2a22'][i % 4], skirt: i % 5 === 2 ? '#3a4660' : undefined, trousers: ['#333a52', '#4a4238', '#2f4a66'][i % 3] }); d.scale.setScalar(size); return d }
/** Long skates on somebody, and arms behind the back. `g` leans; turn it as a whole. */
export function skater(kit: Kit, p: T.Object3D, i: number, size = 0.5) {
  const g = kit.live(p), d = local(kit, g, i, size); d.position.y = 0.016; for (const s of [-1, 1]) kit.box(d, '#c3ccd6', 0.012, 0.026, 0.19, s * 0.045, -0.03, 0.02); const arms = [-1, 1].map((s) => { const a = limb(kit, d, coat(i), s); a.rotation.x = 0.6; return a }); return { g, d, arms }
}
/** A birch as it is in March: no leaves, and a brown haze of twigs. */
export function bareBirch(kit: Kit, p: T.Object3D, x: number, y: number, z: number, h: number, i: number) {
  const g = kit.group(p, x, y, z); g.scale.setScalar(h); g.rotation.y = dice(i, 1) * TAU; kit.disk(g, '#f2efe6', 0.04, 0.72, 0, 0, 0, 0.018, 5); kit.box(g, '#4a4440', 0.05, 0.03, 0.05, 0, 0.16, 0); for (let k = 0; k < 6; k++) { const a = k * 2.4, y0 = 0.3 + k * 0.075, l = 0.3 - k * 0.03; kit.rod(g, '#8a6a60', [0, y0, 0], [Math.cos(a) * l, y0 + 0.26, Math.sin(a) * l], 0.011) } kit.rod(g, '#8a6a60', [0, 0.7, 0], [0.02, 0.98, 0], 0.01); return g
}
