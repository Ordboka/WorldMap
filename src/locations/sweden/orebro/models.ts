// The things of Örebro county: the castle and the Mushroom for its celebrations, a wheel with its walking rods, and the weather of April.
import * as T from 'three'
import { TAU, dice } from '@/engine/ease'
import type { Kit, P3 } from '@/engine/kit'
import { FALU, WHITE } from '../shared'

const STONE = ['#bcb2a0', '#a99f8e', '#c9c0ae'], SLATE = '#4c525e'

/** Örebro Castle: four wings of grey stone and four fat round towers under slate, `w` wide, with a step gable in the west. */
export function castle(kit: Kit, p: T.Object3D, w = 1.2) {
  const g = kit.group(p), a = w * 0.36, h = w * 0.34, t = w * 0.17
  const wing = (long: number, x: number, z: number, turn: number) => {
    const o = kit.group(g, x, 0, z); o.rotation.y = turn; kit.box(o, STONE[0], long, h, t); kit.box(o, STONE[2], long, 0.014, t + 0.02, 0, h - 0.014, 0); kit.box(o, STONE[1], long, h * 0.12, t + 0.02)
    kit.cut(o, SLATE, [[-t * 0.62, 0], [t * 0.62, 0], [0, t * 0.7]], long, 0, h, 0).rotation.y = Math.PI / 2
    for (let i = 0; i < 5; i++) for (const s of [-1, 1]) for (const f of [0.22, 0.48, 0.74]) { const u = ((i + 0.5) / 5 - 0.5) * long * 0.74; kit.box(o, WHITE, w * 0.044, h * 0.16, 0.008, u, h * f, (s * t) / 2); kit.box(o, kit.window, w * 0.03, h * 0.13, 0.014, u, h * (f + 0.015), (s * t) / 2) }
  }
  wing(a * 2, 0, a, 0); wing(a * 2, 0, -a, 0); wing(a * 2, a, 0, Math.PI / 2); wing(a * 2, -a, 0, Math.PI / 2)
  // The two in the west were made higher in the 1890s, because somebody had read a source wrong.
  for (const [x, z, k] of [[1, 1, 1.1], [1, -1, 1.1], [-1, 1, 1.42], [-1, -1, 1.42]]) {
    const o = kit.group(g, x * a, 0, z * a), r = w * 0.155; kit.disk(o, STONE[1], r * 1.1, h * 0.16, 0, 0, 0, r * 1.03, 20); kit.disk(o, STONE[0], r * 1.03, h * k, 0, 0, 0, r * 0.97, 20); kit.disk(o, STONE[2], r * 1.06, 0.022, 0, h * k - 0.02, 0, r * 1.06, 20)
    kit.lathe(o, SLATE, [[r * 1.14, 0], [r * 0.86, r * 0.3], [r * 0.46, r * 0.66], [r * 0.2, r * 0.9], [0, r * 1.5]], 0, h * k, 0, 20); kit.ball(o, '#e2b04a', 0.016, 0, h * k + r * 1.55, 0)
    for (let i = 0; i < 6; i++) for (const f of [0.3, 0.72]) { const q = (i / 6) * TAU + 0.25; kit.box(o, kit.window, 0.032, 0.05, 0.03, Math.sin(q) * r * 0.985, h * k * f, Math.cos(q) * r * 0.985).rotation.y = q }
  }
  for (let i = 0; i < 4; i++) kit.box(g, STONE[2], t * 0.5, h * 0.12, t * (1.1 - i * 0.26), -a - t * 0.36, h * (0.98 + i * 0.12), 0)
  // The gate, in the south here, so that visitors can see it.
  kit.box(g, STONE[2], w * 0.16, h * 0.62, t * 0.2, 0, 0, a + t * 0.5); kit.box(g, '#4a3026', w * 0.085, h * 0.42, 0.012, 0, 0, a + t * 0.61); kit.cut(g, STONE[1], [[-w * 0.1, 0], [w * 0.1, 0], [0, h * 0.2]], t * 0.22, 0, h * 0.62, a + t * 0.5)
  return g
}

/** Svampen, `h` high to the roof of the café. Everything is one piece, because that is how it went up. */
export function mushroom(kit: Kit, p: T.Object3D, h = 2) {
  const g = kit.live(p), k = h / 2, light = '#d9d6cd', dark = '#a7a59f', SEG = 48
  // Ribs in two greys, from the foot of the stalk to the edge of the hat.
  const line: [number, number][] = [[0.24, 0], [0.19, 0.25], [0.165, 0.6], [0.17, 0.95], [0.24, 1.18], [0.46, 1.38], [0.76, 1.55], [0.8, 1.6], [0.8, 1.7]], pos: number[] = [], col: number[] = [], c = new T.Color()
  for (let i = 0; i < SEG; i++) for (let n = 0; n < line.length - 1; n++) {
    const at = (j: number, m: number): P3 => { const q = (j / SEG) * TAU; return [Math.cos(q) * line[m][0] * k, line[m][1] * k, Math.sin(q) * line[m][0] * k] }, [A, B, C, D] = [at(i, n), at(i + 1, n), at(i, n + 1), at(i + 1, n + 1)]; c.set(n > 5 ? light : i % 2 ? light : dark)
    for (const v of [A, C, B, B, C, D]) { pos.push(...v); col.push(c.r, c.g, c.b) }
  }
  kit.mesh(g, kit.colored(pos, col), '#ffffff')
  kit.disk(g, '#c3c0b6', 0.79 * k, 0.03 * k, 0, 1.69 * k, 0, 0.79 * k, 36); kit.disk(g, '#b9573f', 0.68 * k, 0.012 * k, 0, 1.715 * k, 0, 0.68 * k, 36)
  const rail = kit.ring(g, '#6f747c', 0.77 * k, 0.008, 0, 1.79 * k, 0); rail.rotation.x = Math.PI / 2; for (let i = 0; i < 20; i++) { const q = (i / 20) * TAU; kit.rod(g, '#6f747c', [Math.cos(q) * 0.77 * k, 1.7 * k, Math.sin(q) * 0.77 * k], [Math.cos(q) * 0.77 * k, 1.79 * k, Math.sin(q) * 0.77 * k], 0.006) }
  kit.disk(g, kit.window, 0.4 * k, 0.15 * k, 0, 1.72 * k, 0, 0.4 * k, 24); for (let i = 0; i < 12; i++) { const q = (i / 12) * TAU; kit.box(g, WHITE, 0.018, 0.15 * k, 0.03, Math.sin(q) * 0.4 * k, 1.72 * k, Math.cos(q) * 0.4 * k).rotation.y = q } kit.disk(g, '#5f6a70', 0.45 * k, 0.03 * k, 0, 1.87 * k, 0, 0.44 * k, 24); kit.disk(g, light, 0.13 * k, 0.1 * k, 0, 1.9 * k, 0, 0.13 * k, 14)
  return g
}
/** One that you can eat, or perhaps better not. */
export function toadstool(kit: Kit, p: T.Object3D, x: number, z: number, h: number, cap = '#d0402e') { const g = kit.live(p, x, 0, z); g.scale.setScalar(h); kit.lathe(g, '#f7f0e0', [[0.2, 0], [0.14, 0.3], [0.13, 0.62]], 0, 0, 0, 10); kit.lathe(g, cap, [[0.02, 0.56], [0.44, 0.52], [0.42, 0.66], [0.28, 0.86], [0, 0.96]], 0, 0, 0, 14); if (cap === '#d0402e') for (let i = 0; i < 6; i++) { const a = i * 1.05, r = i ? 0.3 : 0; kit.ball(g, '#fff8ea', 0.055, Math.cos(a) * r, i ? 0.8 : 0.95, Math.sin(a) * r, 0.03) } return g }

/** A water wheel that turns around z, `r` in radius. Turn `rotation.z`. */
export function wheel(kit: Kit, p: T.Object3D, r = 0.5, deep = 0.2) {
  const g = kit.live(p), wood = ['#8a6238', '#9c7244', '#7a5530']
  for (const s of [-1, 1]) { kit.ring(g, wood[0], r, r * 0.05, 0, 0, s * deep * 0.5); kit.ring(g, wood[2], r * 0.86, r * 0.025, 0, 0, s * deep * 0.5); for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI; kit.rod(g, wood[1], [Math.cos(a) * -r, Math.sin(a) * -r, s * deep * 0.42], [Math.cos(a) * r, Math.sin(a) * r, s * deep * 0.42], r * 0.035) } }
  for (let i = 0; i < 20; i++) { const a = (i / 20) * TAU, q = kit.box(g, wood[i % 3], r * 0.19, 0.016, deep, Math.cos(a) * r * 0.93, Math.sin(a) * r * 0.93, 0); q.rotation.z = a + 0.5 }
  kit.disk(g, '#5b4030', r * 0.1, deep * 1.7, 0, 0, -deep * 0.85, r * 0.1, 12).rotation.x = Math.PI / 2
  return g
}

let drops: T.MeshBasicMaterial | undefined
/** A grey cloud with rain under it, `tall` down to the ground. Call `fall(t)` to let it rain. */
export function shower(kit: Kit, p: T.Object3D, { size = 1, tall = 4, n = 46, color = '#8d9bb0' } = {}) {
  const g = kit.live(p), head = kit.live(g), under = kit.live(g), STEP = 0.8
  drops ??= new T.MeshBasicMaterial({ color: '#e4f1fb', transparent: true, opacity: 0.62, depthWrite: false, side: T.DoubleSide })
  for (const [u, v, w, r] of [[0, 0, 0, 0.62], [0.6, -0.06, 0.05, 0.46], [-0.62, -0.05, -0.05, 0.48], [0.24, 0.24, -0.1, 0.44], [-0.28, 0.2, 0.1, 0.42], [0.1, -0.05, 0.4, 0.42], [-0.15, -0.05, -0.4, 0.4]]) kit.ball(head, v > 0.1 ? '#aab6c6' : color, r * size, u * size, v * size, w * size, r * size * 0.62, r * size * 0.85)
  // Every streak comes again after STEP, so moving them that far and back is endless rain.
  const pos: number[] = [], count = Math.ceil(tall / STEP) + 1
  for (let i = 0; i < n; i++) { const a = i * 2.4, r = Math.sqrt((i + 0.5) / n) * 0.85 * size, x = Math.cos(a) * r, z = Math.sin(a) * r * 0.8, off = dice(i, 1) * STEP; for (let k = 0; k < count; k++) { const y = -off - k * STEP, w = 0.008; pos.push(x - w, y, z, x + w, y, z, x - 0.02, y - 0.2, z, x, y, z - w, x, y, z + w, x - 0.02, y - 0.2, z) } }
  const m = new T.Mesh(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)), drops); m.geometry.computeVertexNormals(); under.add(m); m.castShadow = m.receiveShadow = false; head.traverse((o) => { o.castShadow = false })
  return Object.assign(g, { under, head, fall(t: number) { under.position.y = 0.1 - ((t * 3.4) % STEP) } })
}
/** A rainbow that faces the visitor. `set(k)` lets it come and go. */
export function rainbow(kit: Kit, p: T.Object3D, r = 7, wide = 1.1) {
  const g = kit.live(p), pos: number[] = [], col: number[] = [], C = ['#e8433f', '#f08a35', '#f7d63e', '#5dbb4e', '#3f8fd8', '#4a55b8', '#8a4fae'].map((c) => new T.Color(c)), N = 48
  for (let i = 0; i < N; i++) for (let b = 0; b < 7; b++) { const at = (j: number, n: number) => { const a = (j / N) * Math.PI, q = r - (n / 7) * wide; return [Math.cos(a) * q, Math.sin(a) * q, 0] }, [A, B, D, E] = [at(i, b), at(i + 1, b), at(i, b + 1), at(i + 1, b + 1)]; for (const v of [A, B, D, B, E, D]) { pos.push(...v); col.push(C[b].r, C[b].g, C[b].b) } }
  const m = new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.4, depthWrite: false, side: T.DoubleSide }), q = new T.Mesh(kit.colored(pos, col), m); q.userData.keep = true; g.add(q); q.castShadow = q.receiveShadow = false
  return Object.assign(g, { set(k: number) { m.opacity = 0.46 * k; g.visible = k > 0.02 } })
}
/** A birch with leaves the size of a mouse's ear. */
export function birch(kit: Kit, p: T.Object3D, x: number, z: number, h: number, y: number, i: number) { const g = kit.group(p, x, y, z), c = ['#b7d65c', '#a5cc52', '#c6dd72', '#b4a86a'][i % 4]; g.scale.setScalar(h); g.rotation.y = i; kit.disk(g, '#f2efe6', 0.045, 0.55, 0, 0, 0, 0.03, 6); kit.ball(g, c, 0.115, 0, 0.7, 0, 0.13).scale.multiplyScalar(1.9); kit.ball(g, c, 0.12, 0.13, 0.55, 0.05, 0.13) }
/** The church of a parish: white, with a tall spire, or red with a shingled roof. */
export { church } from '../varmland/models'
/** One of Nobel's Russian Orlov horses: tall and light, with a long neck that is carried high. Faces +x, .8 tall.
 *  Orlovs: https://nobelkarlskoga.se/?p=672. The shape: https://en.wikipedia.org/wiki/Orlov_Trotter */
export function orlov(kit: Kit, p: T.Object3D, coat = '#9aa0a8', mane = '#e4e4e2') {
  const g = kit.live(p), body = kit.live(g)
  kit.ball(body, coat, 0.24, 0, 0.47, 0, 0.125, 0.11); kit.ball(body, coat, 0.13, -0.15, 0.5, 0, 0.125, 0.11); kit.ball(body, coat, 0.12, 0.14, 0.48, 0, 0.13, 0.1)
  kit.tube(body, coat, [[0.17, 0.5, 0], [0.27, 0.62, 0], [0.31, 0.76, 0]], 0.06); kit.tube(body, mane, [[0.13, 0.61, 0], [0.21, 0.71, 0], [0.27, 0.83, 0]], 0.024)
  kit.tube(body, mane, [[-0.26, 0.55, 0], [-0.35, 0.52, 0], [-0.38, 0.22, 0]], 0.03)
  const head = kit.live(body, 0.32, 0.79, 0); kit.ball(head, coat, 0.115, 0.07, -0.02, 0, 0.052, 0.046).rotation.z = -0.45; kit.ball(head, '#3a363c', 0.028, 0.155, -0.065, 0, 0.026, 0.03)
  for (const s of [-1, 1]) { kit.cone(head, coat, 0.018, 0.07, -0.015, 0.03, s * 0.028, 6); kit.ball(head, '#241d2b', 0.013, 0.05, 0.015, s * 0.042) }
  const legs = [[0.16, 0.05], [0.16, -0.05], [-0.19, 0.05], [-0.19, -0.05]].map(([x, z]) => { const l = kit.live(g, x, 0.42, z); kit.rod(l, coat, [0, 0.02, 0], [0, -0.2, 0], 0.033); kit.rod(l, coat, [0, -0.18, 0], [0, -0.39, 0], 0.021); kit.box(l, '#2c262a', 0.06, 0.03, 0.05, 0.008, -0.42, 0); return l })
  return { g, body, head, walk(k: number, amount = 0.5) { legs.forEach((l, i) => (l.rotation.z = Math.sin(k + (i === 0 || i === 3 ? 0 : Math.PI)) * amount)) } }
}
export { steamTrain } from '@/locations/norway/buskerud/models'
/** Björkborn: a white manor under a dark hipped roof, two floors and a door in the middle. Looks along +z. */
export function manor(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), W = 0.86, D = 0.42, H = 0.42, wall = '#f6f1e4', roof = '#4a4b52'
  kit.box(g, '#a39b8f', W + 0.03, 0.05, D + 0.03); kit.box(g, wall, W, H, D, 0, 0.05, 0); kit.box(g, WHITE, W + 0.03, 0.02, D + 0.03, 0, H * 0.5 + 0.05, 0)
  // Two slopes on every side, the lower one steep.
  const A = [[W / 2 + 0.05, D / 2 + 0.05, 0], [W / 2 - 0.03, D / 2 - 0.04, 0.15], [W / 2 - 0.2, 0.012, 0.29]], pos: number[] = [], quad = (a: P3, b: P3, c: P3, d: P3) => pos.push(...a, ...b, ...c, ...b, ...d, ...c); for (let n = 0; n < 2; n++) { const [x, z, y] = A[n], [u, v, t] = A[n + 1]; quad([-x, y, z], [x, y, z], [-u, t, v], [u, t, v]); quad([x, y, -z], [-x, y, -z], [u, t, -v], [-u, t, -v]); quad([x, y, z], [x, y, -z], [u, t, v], [u, t, -v]); quad([-x, y, -z], [-x, y, z], [-u, t, -v], [-u, t, v]) }
  const m = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)); m.computeVertexNormals(); kit.mesh(g, m, roof, 0, H + 0.05, 0)
  for (const x of [-0.22, 0.22]) kit.box(g, '#b9654a', 0.07, 0.16, 0.07, x, H + 0.25, 0)
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) for (const f of [0, 1]) { if (i === 2 && !f && s > 0) continue; const x = (i - 2) * 0.165; kit.box(g, '#c9c3b5', 0.084, 0.13, 0.01, x, 0.09 + f * 0.21, (s * D) / 2); kit.box(g, kit.window, 0.062, 0.11, 0.018, x, 0.1 + f * 0.21, (s * D) / 2) }
  kit.box(g, '#5d7a4c', 0.09, 0.19, 0.02, 0, 0.04, D / 2); kit.box(g, WHITE, 0.24, 0.02, 0.13, 0, 0.245, D / 2 + 0.06); for (const x of [-0.1, 0.1]) kit.rod(g, WHITE, [x, 0.03, D / 2 + 0.11], [x, 0.25, D / 2 + 0.11], 0.012); kit.box(g, '#a39b8f', 0.26, 0.03, 0.15, 0, 0, D / 2 + 0.07)
  return g
}
/** A blast furnace: a square tower of stone with a red house for the bellows, as they stood by every brook up here. */
export function furnace(kit: Kit, g: T.Object3D, i: number) {
  kit.cut(g, STONE[i % 3], [[-0.15, 0], [0.15, 0], [0.11, 0.42], [-0.11, 0.42]], 0.26, -0.08); kit.box(g, FALU, 0.25, 0.1, 0.27, -0.08, 0.42, 0); kit.cone(g, '#4d4a50', 0.2, 0.12, -0.08, 0.52, 0, 4).rotation.y = Math.PI / 4
  kit.box(g, FALU, 0.28, 0.2, 0.3, 0.2, 0, 0); kit.cut(g, '#5b5560', [[-0.19, 0], [0.19, 0], [0, 0.13]], 0.32, 0.2, 0.2, 0).rotation.y = Math.PI / 2; kit.box(g, '#2a1d1a', 0.08, 0.1, 0.02, -0.08, 0, 0.13); kit.ball(g, '#3c3636', 0.16, 0.12, 0, 0.32, 0.07, 0.1)
}
let soft: T.Texture | undefined
const vapours = new Map<number, T.SpriteMaterial>()
/** A breath of steam or smoke, without an edge. */
export function puff(kit: Kit, p: T.Object3D, size: number, strength = 0.8) {
  if (!soft) { const n = 64, data = new Uint8Array(n * n * 4); for (let i = 0; i < n * n; i++) { const u = (i % n) / 31.5 - 1, v = Math.floor(i / n) / 31.5 - 1; data.set([255, 255, 255, 255 * Math.max(0, 1 - Math.hypot(u, v) * (1 + 0.12 * Math.sin(Math.atan2(v, u) * 5))) ** 0.9], i * 4) } soft = new T.DataTexture(data, n, n); soft.magFilter = T.LinearFilter; soft.needsUpdate = true }
  let m = vapours.get(strength); if (!m) vapours.set(strength, (m = new T.SpriteMaterial({ map: soft, color: '#fbfaf6', transparent: true, opacity: strength, depthWrite: false })))
  const g = kit.live(p), s = new T.Sprite(m); s.scale.setScalar(size); g.add(s); return g
}
