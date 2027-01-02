// The things of Norrköping: mills straight up out of the water, an iron with seven corners, old and new trams in the same yellow, and a camel.
import * as T from 'three'
import { TAU, dice } from '@/engine/ease'
import type { Kit, P2, Paint } from '@/engine/kit'

type P = T.Object3D
export const OCHRE = '#eec25f', CREAM = '#f3e3b4', BRICK = '#b35f47', TRIM = '#f8efd9', COPPER = '#6fa892', SLATE = '#565a63', TILE = '#99533f', TRAM = '#f0a62c', GOLD = '#e2b04a'

/** A house on any outline, with a row of windows on every floor along every side. `lights` is what the windows are made of. */
export function mill(kit: Kit, p: P, wall: string, outline: P2[], h: number, floors: number, { roof = TILE, rise = 0.12, trim = TRIM, gap = 0.115, lights = [kit.window, kit.windowOff] as Paint[], tall = 0.62, seed = 1 } = {}) {
  const g = kit.group(p), cx = outline.reduce((s, q) => s + q[0], 0) / outline.length, cz = outline.reduce((s, q) => s + q[1], 0) / outline.length, scale = (k: number): P2[] => outline.map(([x, z]) => [cx + (x - cx) * k, cz + (z - cz) * k])
  kit.area(g, wall, outline, { h, soft: false }); kit.area(g, trim, scale(1.03), { y: h - 0.012, h: 0.028, soft: false })
  // The roof: a prism that gets smaller towards the top.
  if (rise) { const a = scale(1.02), b = scale(0.45), pos: number[] = [], y = h + 0.014; outline.forEach((_, i) => { const j = (i + 1) % outline.length, turn = (outline[j][0] - outline[i][0]) * (cz - outline[i][1]) - (outline[j][1] - outline[i][1]) * (cx - outline[i][0]) > 0, [u, v] = turn ? [j, i] : [i, j]; pos.push(a[u][0], y, a[u][1], a[v][0], y, a[v][1], b[v][0], y + rise, b[v][1], a[u][0], y, a[u][1], b[v][0], y + rise, b[v][1], b[u][0], y + rise, b[u][1]) }); const q = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)); q.computeVertexNormals(); kit.mesh(g, q, roof); kit.area(g, roof, scale(0.46), { y: y + rise - 0.02, h: 0.02, soft: false }) }
  outline.forEach(([ax, az], i) => { const [bx, bz] = outline[(i + 1) % outline.length], len = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.floor(len / gap)), e = kit.group(g, (ax + bx) / 2, 0, (az + bz) / 2), nx = (bz - az) / len, nz = -(bx - ax) / len, out = nx * ((ax + bx) / 2 - cx) + nz * ((az + bz) / 2 - cz) > 0 ? 1 : -1; e.rotation.y = Math.atan2(nx * out, nz * out)
    const each = (h - 0.05) / floors; for (let f = 0; f < floors; f++) for (let k = 0; k < n; k++) { const x = ((k + 0.5) / n - 0.5) * (len - 0.03), y = 0.035 + f * each; kit.box(e, trim, 0.052, each * tall + 0.014, 0.01, x, y - 0.007, 0.001); kit.box(e, lights[dice(k + f * 7, i + seed) > 0.42 ? 0 : 1], 0.038, each * tall, 0.018, x, y, 0) } })
  return g
}
const flat = (w: number, d: number): P2[] => [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]]
/** A town house of stone. Its front looks along +z. */
export function stone(kit: Kit, p: P, wall: string, w: number, h: number, d: number, i: number) {
  const g = mill(kit, p, wall, flat(w, d), h, h > 0.42 ? 4 : 3, { roof: [TILE, SLATE, '#7d6a5f', '#a8644c'][i % 4], rise: 0.07 + 0.04 * dice(i, 3), gap: 0.13, tall: 0.5, seed: i })
  if (i % 3 === 0) kit.box(g, TRIM, 0.09, 0.06, 0.03, 0, h, d / 2 - 0.01); if (i % 2) kit.box(g, '#8a5545', 0.05, 0.1, 0.05, w * 0.2, h + 0.05, 0)
  kit.box(g, ['#5b4638', '#3f5a52', '#6b3a32'][i % 3], 0.045, 0.085, 0.02, 0, 0, d / 2); return g
}
/** Strykjärnet, 1917: the nose looks along +z. Seven corners, seven floors, and a restaurant next to the top. */
export const IRON_SHAPE: P2[] = [[-0.28, -0.6], [0.25, -0.62], [0.33, -0.15], [0.26, 0.28], [0.07, 0.7], [-0.09, 0.7], [-0.31, 0.12]]
export function flatIron(kit: Kit, p: P) {
  const g = kit.live(p), still = mill(kit, g, '#f0d592', IRON_SHAPE, 0.94, 7, { roof: '#a9634a', rise: 0.1, gap: 0.1 })
  kit.area(still, '#c9b68c', IRON_SHAPE.map(([x, z]) => [x * 1.05, z * 1.03] as P2), { h: 0.03, soft: false })
  // A flat place on the roof, where the waiter can stand.
  kit.box(still, '#8f8f92', 0.2, 0.02, 0.44, -0.02, 1.045, -0.12); for (const s of [-1, 1]) kit.box(still, '#4a4f57', 0.006, 0.05, 0.44, -0.02 + s * 0.1, 1.06, -0.12)
  kit.box(still, '#f0d592', 0.12, 0.1, 0.12, -0.03, 1.04, -0.42); kit.cone(still, COPPER, 0.1, 0.09, -0.03, 1.14, -0.42, 4).rotation.y = Math.PI / 4
  return g
}
/** The paper mill that became a concert hall: long, yellow, and with a glass front towards the fall (-z). */
export function hall(kit: Kit, p: P) {
  const g = mill(kit, p, '#e9b553', flat(1.42, 0.62), 0.42, 2, { roof: '#7d8288', rise: 0.05, gap: 0.12, tall: 0.66 }); kit.box(g, '#7f3f33', 0.62, 0.42, 0.42, 0.28, 0.2, 0.04); kit.box(g, SLATE, 0.66, 0.03, 0.46, 0.28, 0.62, 0.04)
  const glass = kit.lit('#ffe3a0'); for (let i = 0; i < 7; i++) kit.box(g, glass, 0.07, 0.3, 0.012, -0.56 + i * 0.1, 0.06, 0.32); for (let i = 0; i < 8; i++) kit.box(g, SLATE, 0.012, 0.33, 0.02, -0.61 + i * 0.1, 0.05, 0.322); kit.box(g, '#c9beab', 0.9, 0.03, 0.14, -0.25, 0, 0.38)
  // A bass clef would be cheeky. It is a treble clef.
  kit.tube(g, GOLD, [[0.28, 0.5, 0.262], [0.31, 0.53, 0.262], [0.28, 0.555, 0.262], [0.25, 0.52, 0.262], [0.285, 0.475, 0.262], [0.32, 0.51, 0.262], [0.29, 0.575, 0.262], [0.27, 0.6, 0.262], [0.295, 0.615, 0.262]], 0.008); return g
}
/** The yellow gate tower of the old paper mill. */
export function gateTower(kit: Kit, p: P) {
  const g = kit.group(p); for (const s of [-1, 1]) kit.box(g, OCHRE, 0.1, 0.18, 0.26, s * 0.09, 0, 0); kit.box(g, OCHRE, 0.28, 0.26, 0.26, 0, 0.16, 0); kit.box(g, TRIM, 0.31, 0.02, 0.29, 0, 0.41, 0); for (const y of [0.17]) kit.box(g, TRIM, 0.29, 0.014, 0.27, 0, y, 0); for (const s of [-1, 1]) { const f = kit.disk(g, '#fffdf4', 0.055, 0.012, 0, 0.31, s * 0.132, 0.055, 18); f.rotation.x = (s * Math.PI) / 2; kit.box(g, '#23262f', 0.008, 0.042, 0.012, 0, 0.31, s * 0.14); kit.box(g, '#23262f', 0.03, 0.008, 0.012, 0.012, 0.31, s * 0.14) }
  kit.lathe(g, SLATE, [[0.2, 0], [0.17, 0.06], [0.09, 0.12], [0.075, 0.14]], 0, 0.43, 0, 8); kit.disk(g, OCHRE, 0.07, 0.1, 0, 0.56, 0, 0.07, 8); kit.lathe(g, COPPER, [[0.09, 0], [0.085, 0.04], [0.03, 0.1], [0.012, 0.13], [0, 0.22]], 0, 0.66, 0, 8); kit.ball(g, GOLD, 0.018, 0, 0.88, 0); return g
}
/** The town hall with its tower, which is a good deal taller than it needs to be. */
export function townHall(kit: Kit, p: P) {
  const g = mill(kit, p, '#c98a5e', flat(0.74, 0.62), 0.5, 4, { roof: COPPER, rise: 0.13, gap: 0.12, tall: 0.55 }), x = -0.2, z = 0.16
  kit.box(g, '#c98a5e', 0.22, 1.12, 0.22, x, 0, z); for (const y of [0.62, 0.84, 1.1]) kit.box(g, TRIM, 0.25, 0.022, 0.25, x, y, z); for (const a of [0, 1, 2, 3]) { const q = kit.group(g, x, 0, z); q.rotation.y = (a * Math.PI) / 2; kit.disk(q, '#fffdf4', 0.075, 0.012, 0, 0.97, 0.112, 0.075, 18).rotation.x = Math.PI / 2; kit.box(q, '#23262f', 0.009, 0.06, 0.008, 0, 0.97, 0.12); kit.box(q, '#23262f', 0.04, 0.009, 0.008, 0.016, 0.97, 0.12); for (const u of [-0.05, 0.05]) kit.box(q, '#4a3b36', 0.04, 0.13, 0.014, u, 0.67, 0.11) }
  kit.lathe(g, COPPER, [[0.17, 0], [0.15, 0.08], [0.07, 0.15], [0.06, 0.17]], x, 1.12, z, 8); kit.disk(g, TRIM, 0.055, 0.1, x, 1.28, z, 0.055, 8); kit.lathe(g, COPPER, [[0.08, 0], [0.07, 0.05], [0.02, 0.12], [0, 0.3]], x, 1.38, z, 8); kit.ball(g, GOLD, 0.026, x, 1.68, z)
  kit.cut(g, TRIM, [[-0.13, 0], [0.13, 0], [0, 0.09]], 0.03, 0.12, 0.51, 0.3); return g
}
/** A church of the 1700s, the tower at -x. `tower` picks what is on top. */
export function church(kit: Kit, p: P, wall: string, roof: string, top: 'dome' | 'spire' | 'hood', H = 0.62) {
  const g = kit.group(p); kit.box(g, wall, 0.72, 0.3, 0.42, 0.14, 0, 0); kit.box(g, TRIM, 0.74, 0.02, 0.44, 0.14, 0.29, 0); kit.cut(g, roof, [[-0.23, 0], [0.23, 0], [0.14, 0.13], [0, 0.18], [-0.14, 0.13]], 0.73, 0.14, 0.31, 0).rotation.y = Math.PI / 2
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { kit.box(g, TRIM, 0.08, 0.19, 0.01, -0.1 + i * 0.16, 0.06, s * 0.211); kit.box(g, kit.window, 0.058, 0.17, 0.018, -0.1 + i * 0.16, 0.07, s * 0.211) }
  kit.box(g, wall, 0.25, H, 0.25, -0.32, 0, 0); for (const y of [H * 0.52, H]) kit.box(g, TRIM, 0.28, 0.02, 0.28, -0.32, y - 0.01, 0); for (const a of [0, 1, 2, 3]) { const q = kit.group(g, -0.32, 0, 0); q.rotation.y = (a * Math.PI) / 2; kit.box(q, '#43444d', 0.07, 0.13, 0.016, 0, H * 0.64, 0.125) }
  if (top === 'spire') { kit.cone(g, roof, 0.17, 0.62, -0.32, H, 0, 8); kit.ball(g, GOLD, 0.018, -0.32, H + 0.63, 0) }
  else { kit.lathe(g, roof, top === 'dome' ? [[0.19, 0], [0.18, 0.06], [0.13, 0.13], [0.08, 0.16], [0.07, 0.17]] : [[0.19, 0], [0.14, 0.07], [0.08, 0.12], [0.07, 0.14]], -0.32, H + 0.01, 0, 8); kit.disk(g, wall, 0.06, 0.11, -0.32, H + 0.15, 0, 0.06, 8); kit.lathe(g, roof, [[0.085, 0], [0.075, 0.05], [0.025, 0.1], [0.012, 0.13], [0, 0.24]], -0.32, H + 0.26, 0, 8); kit.ball(g, GOLD, 0.018, -0.32, H + 0.5, 0) }
  return g
}
export function station(kit: Kit, p: P) {
  const g = mill(kit, p, '#eccb7c', flat(1.0, 0.24), 0.26, 2, { roof: SLATE, rise: 0.07, gap: 0.1, tall: 0.55 }); mill(kit, g, '#eccb7c', flat(0.28, 0.32), 0.36, 3, { roof: SLATE, rise: 0.09, gap: 0.09, tall: 0.5 }); kit.disk(g, '#fffdf4', 0.045, 0.012, 0, 0.4, 0.16, 0.045, 16).rotation.x = Math.PI / 2; kit.box(g, '#8b9095', 0.96, 0.016, 0.12, 0, 0.16, -0.18); return g
}
/** Red brick, `h` high. Give it courses a little lighter and it looks laid by hand. */
export function stack(kit: Kit, p: P, h: number, r = 0.062, c = BRICK) { const g = kit.group(p), top = r * 0.68; kit.disk(g, c, r, h, 0, 0, 0, top, 12); for (let i = 1; i < h / 0.07; i++) { const q = r + (top - r) * ((i * 0.07) / h); kit.disk(g, i % 2 ? '#c4745a' : '#a65440', q + 0.0035, 0.012, 0, i * 0.07 - 0.02, 0, q + 0.0025, 12) } kit.disk(g, '#c4745a', top + 0.012, 0.035, 0, h - 0.035, 0, top + 0.014, 12); kit.disk(g, '#2e2422', top * 0.7, 0.012, 0, h - 0.004, 0, top * 0.7, 10); return g }

/** Water on its way down, `w` wide along x, from `top` to `low`, falling towards +z. `flow(t)` keeps it going, `tint` colours it. */
export function cascade(kit: Kit, p: P, w: number, top: number, low: number, out = 0.17) {
  const g = kit.live(p), water = new T.MeshStandardMaterial({ color: '#cfe9f2', roughness: 0.35, emissive: '#7fb6cf', emissiveIntensity: 0.12 }), foam = new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.8, emissive: '#ffffff', emissiveIntensity: 0.12 })
  const NX = Math.round(w / 0.06), NY = 7, at = (u: number, v: number): [number, number, number] => [(u - 0.5) * w, top + 0.012 - (top - low + 0.02) * v ** 1.7, -0.07 * Math.sin(u * Math.PI) + out * v ** 0.75 + 0.012 * Math.sin(u * 57) * v], pos: number[] = []
  for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) { const [a, b, c, d] = [at(i / NX, j / NY), at((i + 1) / NX, j / NY), at(i / NX, (j + 1) / NY), at((i + 1) / NX, (j + 1) / NY)]; pos.push(...a, ...c, ...b, ...b, ...c, ...d) }
  const q = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)); q.computeVertexNormals(); const curtain = kit.mesh(g, q, water); curtain.castShadow = false
  const n = Math.round(w * 95), drops = new T.InstancedMesh(new T.BoxGeometry(0.016, 0.075, 0.012), foam, n), puffs = new T.InstancedMesh(new T.IcosahedronGeometry(1, 1), foam, Math.round(w * 34)), m = new T.Matrix4(), e = new T.Euler(), r = new T.Quaternion(), v = new T.Vector3(), s = new T.Vector3(); drops.frustumCulled = puffs.frustumCulled = false; g.add(drops, puffs)
  const flow = (t: number, k = 1) => {
    for (let i = 0; i < n; i++) { const u = dice(i, 1), d = (t * (0.9 + 0.5 * dice(i, 2)) + dice(i, 3)) % 1, [x, y, z] = at(u, d); m.compose(v.set(x, y, z + 0.008), r.setFromEuler(e.set(0.9 * (1 - d), 0, 0)), s.set(0.6 + dice(i, 4), (0.5 + d) * k, 1)); drops.setMatrixAt(i, m) }
    for (let i = 0; i < puffs.count; i++) { const u = (i + 0.5) / puffs.count, b = Math.abs(Math.sin(t * (2.2 + dice(i, 5)) + i * 2.1)), [x, , z] = at(u, 1); m.compose(v.set(x + 0.03 * Math.sin(i * 9), low + 0.006 + 0.03 * b, z + 0.02 + 0.09 * dice(i, 6)), r.identity(), s.setScalar((0.022 + 0.026 * dice(i, 7)) * (0.7 + 0.5 * b) * (0.4 + 0.6 * k))); puffs.setMatrixAt(i, m) }
    drops.instanceMatrix.needsUpdate = puffs.instanceMatrix.needsUpdate = true
  }
  const white = new T.Color('#ffffff'), c = new T.Color(); flow(0)
  return { g, flow, /** 0 is water, 1 is lit in this colour. */ tint(color: string | T.Color, k: number) { c.set(color); water.color.set('#cfe9f2').lerp(c, 0.75 * k); water.emissive.set('#7fb6cf').lerp(c, k); water.emissiveIntensity = 0.12 + 0.75 * k; foam.color.copy(white).lerp(c, 0.4 * k); foam.emissive.copy(white).lerp(c, k); foam.emissiveIntensity = 0.12 + 0.6 * k } }
}

/** Number 1 from 1903: short, open at both ends, and exactly as yellow as the others. Points along +x. */
export function oldTram(kit: Kit, p: P) {
  const g = kit.live(p); kit.box(g, '#4b3f3a', 0.4, 0.025, 0.11, 0, 0.03, 0); kit.box(g, TRAM, 0.26, 0.055, 0.12, 0, 0.055, 0); kit.box(g, '#6b4430', 0.26, 0.055, 0.112, 0, 0.11, 0); for (const x of [-0.09, -0.03, 0.03, 0.09]) for (const s of [-1, 1]) kit.box(g, '#ffe9b4', 0.045, 0.045, 0.004, x, 0.114, s * 0.058)
  kit.box(g, '#f4ead2', 0.44, 0.016, 0.126, 0, 0.165, 0); kit.box(g, '#f4ead2', 0.24, 0.018, 0.08, 0, 0.181, 0); for (const s of [-1, 1]) { kit.box(g, TRAM, 0.01, 0.06, 0.12, s * 0.205, 0.05, 0); for (const v of [-1, 1]) kit.rod(g, GOLD, [s * 0.2, 0.05, v * 0.052], [s * 0.2, 0.166, v * 0.052], 0.005); kit.disk(g, kit.lit('#fff0b8'), 0.015, 0.012, s * 0.208, 0.09, 0, 0.015, 10).rotation.z = Math.PI / 2; kit.disk(g, '#33303a', 0.026, 0.128, s * 0.08, 0.026, -0.064, 0.026, 10).rotation.x = Math.PI / 2 }
  kit.rod(g, '#4a4f57', [0, 0.19, 0], [-0.07, 0.32, 0], 0.006); kit.rod(g, '#4a4f57', [-0.07, 0.32, -0.035], [-0.07, 0.32, 0.035], 0.006); return g
}
/** A cactus with arms, `h` high. */
export function cactus(kit: Kit, p: P, h: number, i = 0) { const g = kit.group(p), c = ['#4f8f56', '#5d9a60', '#458050'][i % 3], r = h * 0.13; kit.disk(g, c, r, h * 0.86, 0, 0, 0, r * 0.94, 9); kit.ball(g, c, r * 0.95, 0, h * 0.86, 0); for (const [s, y] of [[1, 0.42], [-1, 0.56]]) { kit.rod(g, c, [0, h * y, 0], [s * h * 0.27, h * y, 0], r * 0.6); kit.rod(g, c, [s * h * 0.27, h * y, 0], [s * h * 0.27, h * (y + 0.27), 0], r * 0.6); kit.ball(g, c, r * 0.6, s * h * 0.27, h * (y + 0.27), 0); kit.ball(g, c, r * 0.6, s * h * 0.27, h * y, 0) } kit.ball(g, '#e87aa0', r * 0.5, 0, h * 0.99, 0); return g }
/** Two humps and an opinion. Looks along +x; `head` and `legs` move. */
export function camel(kit: Kit, p: P) {
  const g = kit.live(p), c = '#c9925a', wool = '#a8713f'; kit.ball(g, c, 0.17, 0, 0.3, 0, 0.1, 0.09); for (const x of [-0.075, 0.075]) { kit.ball(g, wool, 0.062, x, 0.4, 0, 0.085, 0.052) } kit.ball(g, wool, 0.022, -0.18, 0.31, 0, 0.05)
  const legs = [[-0.1, -0.05], [-0.1, 0.05], [0.1, -0.05], [0.1, 0.05]].map(([x, z]) => { const l = kit.live(g, x, 0.27, z); kit.rod(l, c, [0, 0, 0], [0, -0.25, 0], 0.019); kit.ball(l, '#7a5232', 0.026, 0.008, -0.255, 0, 0.014); return l })
  const head = kit.live(g, 0.14, 0.31, 0); kit.tube(head, c, [[0, 0, 0], [0.09, -0.02, 0], [0.14, 0.07, 0], [0.13, 0.17, 0]], 0.03); kit.ball(head, wool, 0.034, 0.1, -0.005, 0, 0.05, 0.028); kit.ball(head, c, 0.052, 0.16, 0.2, 0, 0.034, 0.034); const jaw = kit.live(head, 0.19, 0.185, 0); kit.ball(jaw, '#d8a873', 0.028, 0.008, 0, 0, 0.018, 0.026); kit.ball(head, wool, 0.03, 0.13, 0.235, 0, 0.018); for (const s of [-1, 1]) { kit.ball(head, '#1f1a18', 0.008, 0.175, 0.215, s * 0.031); kit.box(head, wool, 0.02, 0.008, 0.012, 0.172, 0.226, s * 0.031) }
  return { g, legs, head, jaw }
}
/** The crane of somebody who takes houses down. `ball` hangs from the top of the arm. */
export function wrecker(kit: Kit, p: P) {
  const g = kit.live(p); for (const s of [-1, 1]) kit.box(g, '#3b3f49', 0.34, 0.07, 0.07, 0, 0, s * 0.1); kit.box(g, '#d9742c', 0.26, 0.13, 0.2, -0.02, 0.08, 0); kit.box(g, '#33405a', 0.1, 0.12, 0.09, 0.06, 0.16, 0.06); kit.box(g, '#d9742c', 0.12, 0.014, 0.11, 0.06, 0.28, 0.06)
  const TIP = [0.32, 1.12] as const; for (const s of [-1, 1]) { kit.rod(g, '#e8a13a', [0.05, 0.17, s * 0.03], [TIP[0], TIP[1], s * 0.012], 0.01); for (let i = 0; i < 7; i++) { const a = i / 7, b = (i + 1) / 7, q = (k: number, o: number): [number, number, number] => [0.05 + 0.27 * k, 0.17 + 0.95 * k, o * (0.03 - 0.018 * k)]; kit.rod(g, '#e8a13a', q(a, s), q(b, -s), 0.005) } }
  const ball = kit.live(g, TIP[0], TIP[1], 0); kit.rod(ball, '#2b2b33', [0, 0, 0], [0, -0.42, 0], 0.006); const iron = kit.live(ball, 0, -0.48, 0), mirror = kit.live(ball, 0, -0.48, 0); kit.ball(iron, '#3a3d46', 0.075); const tiles = ['#ffffff', '#cfe6ff', '#ffd9ec', '#fff0b0', '#c9ffe6']; kit.ball(mirror, '#b9c4d2', 0.074); for (let i = 0; i < 9; i++) { const v = (i + 0.5) / 9 * Math.PI, r = Math.sin(v), n = Math.max(3, Math.round(r * 15)); for (let k = 0; k < n; k++) { const a = (k / n) * TAU, q = kit.box(mirror, kit.lit(tiles[(i * 3 + k) % 5]), 0.024, 0.02, 0.01, Math.cos(a) * r * 0.074, Math.cos(v) * 0.074 - 0.01, Math.sin(a) * r * 0.074); q.rotation.y = -a + Math.PI / 2 } } mirror.visible = false
  return { g, ball, iron, mirror }
}
/** Where all the weather for Sweden is described: low, brown, and with a white ball on the roof. */
export function weatherHouse(kit: Kit, p: P) {
  const g = kit.group(p), brown = '#9a5f46'; for (const [x, z, w, d, h] of [[-0.42, -0.3, 0.6, 0.36, 0.3], [0.12, -0.38, 0.62, 0.32, 0.42], [0.62, -0.22, 0.44, 0.4, 0.26]] as const) { kit.box(g, brown, w, h, d, x, 0, z); for (let f = 0; f < Math.round(h / 0.13); f++) { kit.box(g, TRIM, w + 0.01, 0.055, d + 0.01, x, 0.045 + f * 0.13, z); kit.box(g, f % 2 ? kit.windowOff : kit.window, w + 0.018, 0.04, d + 0.018, x, 0.052 + f * 0.13, z) } kit.box(g, '#6d5a50', w + 0.03, 0.022, d + 0.03, x, h, z) }
  kit.disk(g, '#c9ced2', 0.04, 0.16, 0.16, 0.44, -0.4, 0.04, 10); kit.ball(g, '#ffffff', 0.13, 0.16, 0.7, -0.4); for (const y of [0.64, 0.7, 0.76]) { const r = Math.sqrt(0.0172 - (y - 0.7) ** 2); kit.ring(g, '#d7dde2', r, 0.003, 0.16, y, -0.4).rotation.x = Math.PI / 2 }
  kit.rod(g, '#c9ced2', [-0.5, 0.3, -0.34], [-0.5, 0.86, -0.34], 0.01); for (const y of [0.5, 0.66, 0.82]) kit.rod(g, '#c9402f', [-0.5, y, -0.34], [-0.5, y + 0.06, -0.34], 0.0115)
  return g
}
