// The things of Jämtland: the monster, moose and bears, the Thai pavilion, and pieces of ground that a show can move.
import * as T from 'three'
import { dice, lerp } from '@/engine/ease'
import type { Kit, P2, P3, Paint } from '@/engine/kit'

const SKIN = '#3f7a5c', BACK = '#2c5c47', BELLY = '#a9c48a'
/** What people say they saw: a head like a dog's on a long neck, and humps. Looks along +x; the water is at 0. */
export function monster(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), humps = [0.3, -0.12, -0.52, -0.86].map((x, i) => {
    const h = kit.live(g, x, 0, 0), r = [0.17, 0.2, 0.16, 0.11][i], fat = [0.085, 0.09, 0.075, 0.055][i]
    kit.ring(h, SKIN, r, fat); for (let k = 0; k < 5; k++) { const a = 0.45 + k * 0.56, c = kit.cone(h, BACK, fat * 0.42, fat * 0.9, Math.cos(a) * (r + fat * 0.85), Math.sin(a) * (r + fat * 0.85), 0, 5); c.rotation.z = a - Math.PI / 2 }
    return h
  }), neck = kit.live(g, 0.72, 0, 0)
  kit.tube(neck, SKIN, [[-0.04, -0.3, 0], [0, 0, 0], [0.05, 0.22, 0], [0.02, 0.46, 0]], 0.075); kit.tube(neck, BELLY, [[0.03, -0.3, 0], [0.045, 0, 0], [0.095, 0.22, 0], [0.065, 0.42, 0]], 0.045)
  for (let k = 0; k < 4; k++) { const c = kit.cone(neck, BACK, 0.03, 0.07, -0.055 + 0.014 * k, 0.05 + k * 0.11, 0, 5); c.rotation.z = 1.2 }
  const head = kit.live(neck, 0.03, 0.5, 0); kit.ball(head, SKIN, 0.125, 0, 0, 0, 0.105, 0.105); kit.ball(head, SKIN, 0.11, 0.13, -0.035, 0, 0.065, 0.075); kit.ball(head, '#23332b', 0.026, 0.235, -0.01, 0)
  const jaw = kit.live(head, 0.05, -0.075, 0); kit.ball(jaw, BELLY, 0.1, 0.07, 0, 0, 0.024, 0.06)
  for (const s of [-1, 1]) { kit.ball(head, '#fffdf4', 0.036, 0.06, 0.07, s * 0.062); kit.ball(head, '#1d2420', 0.019, 0.088, 0.075, s * 0.07); const ear = kit.ball(head, BACK, 0.05, -0.045, 0.02, s * 0.115, 0.095, 0.022); ear.rotation.x = -s * 0.25 }
  return Object.assign(g, { humps, neck, head, jaw })
}
/** Looks along +x. `antlers` for the bull. About .75 high at size 1. */
export function moose(kit: Kit, p: T.Object3D, size = 1, antlers = true) {
  const g = kit.live(p), dark = '#5a4034', pale = '#b9a994', body = kit.group(g, 0, 0, 0); g.scale.setScalar(size)
  kit.ball(body, dark, 0.27, -0.02, 0.5, 0, 0.145, 0.12); kit.ball(body, dark, 0.15, 0.14, 0.57, 0, 0.14, 0.11)
  for (const x of [-0.18, 0.15]) for (const z of [-0.055, 0.055]) { kit.rod(body, dark, [x, 0.2, z], [x, 0.48, z], 0.036); kit.rod(body, pale, [x + 0.01, 0, z], [x, 0.24, z], 0.02) }
  const head = kit.live(g, 0.24, 0.62, 0); kit.rod(head, dark, [-0.1, -0.04, 0], [0.05, 0.05, 0], 0.075); kit.ball(head, dark, 0.12, 0.12, 0.03, 0, 0.055, 0.052).rotation.z = -0.35; kit.ball(head, dark, 0.055, 0.2, -0.01, 0, 0.048, 0.05); kit.ball(head, '#4a332a', 0.022, 0.07, -0.09, 0, 0.06)
  for (const s of [-1, 1]) {
    kit.ball(head, dark, 0.02, 0.02, 0.12, s * 0.06, 0.045); kit.ball(head, '#1d1a1c', 0.011, 0.11, 0.065, s * 0.048)
    if (antlers) { kit.rod(head, '#d9c7a4', [0.04, 0.09, s * 0.03], [0.03, 0.14, s * 0.14], 0.014); const fan = kit.ball(head, '#d9c7a4', 0.075, 0.03, 0.2, s * 0.2, 0.085, 0.022); fan.rotation.x = s * 0.7; for (let k = 0; k < 4; k++) kit.rod(head, '#d9c7a4', [-0.03 + k * 0.04, 0.22, s * 0.21], [-0.055 + k * 0.057, 0.31, s * 0.275], 0.01) }
  }
  return Object.assign(g, { head })
}
/** A brown bear on all fours, looking along +x. */
export function bear(kit: Kit, p: T.Object3D, size = 1) {
  const g = kit.live(p), fur = '#5d4030'; g.scale.setScalar(size)
  kit.ball(g, fur, 0.26, -0.02, 0.27, 0, 0.17, 0.16); kit.ball(g, fur, 0.14, 0.1, 0.36, 0, 0.13, 0.13)
  for (const x of [-0.16, 0.14]) for (const z of [-0.08, 0.08]) kit.rod(g, '#4c3428', [x, 0, z], [x, 0.24, z], 0.052)
  const head = kit.live(g, 0.27, 0.36, 0); kit.ball(head, fur, 0.115, 0, 0, 0, 0.1, 0.1); kit.ball(head, '#8a6a4c', 0.065, 0.1, -0.025, 0, 0.045, 0.048); kit.ball(head, '#1d1a1c', 0.02, 0.16, -0.01, 0)
  for (const s of [-1, 1]) { kit.ball(head, fur, 0.04, -0.03, 0.09, s * 0.07); kit.ball(head, '#1d1a1c', 0.013, 0.075, 0.035, s * 0.05) }
  return Object.assign(g, { head })
}
/** The biggest wooden bear in the world: it sits in the middle of Sveg, nose in the air, with a scaffold under its chin. Looks along +x. */
export function woodenBear(kit: Kit, p: T.Object3D) {
  const g = kit.group(p, 0, 0, 0), wood = ['#96604a', '#885440', '#a06a52']
  // Stacked boards, wider or narrower as the bear is.
  const body: [y: number, x: number, rx: number, rz: number][] = [[0, 0, 0.27, 0.21], [0.05, 0, 0.28, 0.22], [0.1, -0.01, 0.28, 0.22], [0.15, -0.01, 0.27, 0.215], [0.2, 0, 0.26, 0.205], [0.25, 0.01, 0.24, 0.195], [0.3, 0.02, 0.22, 0.185], [0.35, 0.035, 0.2, 0.175], [0.4, 0.05, 0.185, 0.165], [0.45, 0.065, 0.17, 0.155], [0.5, 0.08, 0.155, 0.145], [0.55, 0.1, 0.15, 0.14], [0.6, 0.125, 0.16, 0.135], [0.65, 0.16, 0.18, 0.13], [0.7, 0.19, 0.18, 0.12], [0.75, 0.19, 0.15, 0.11], [0.8, 0.17, 0.1, 0.085]]
  body.forEach(([y, x, rx, rz], i) => { const d = kit.disk(g, wood[i % 3], 1, 0.052, x, y, 0, 1, 14); d.scale.set(rx, 1, rz) })
  for (let i = 0; i < 4; i++) kit.disk(g, wood[(i + 1) % 3], 0.06, 0.04, 0.36 + i * 0.012, 0.66 + i * 0.036, 0, 0.06, 10)
  kit.ball(g, '#2b2024', 0.028, 0.44, 0.79, 0); for (const s of [-1, 1]) { kit.ball(g, wood[1], 0.045, 0.12, 0.86, s * 0.075); kit.ball(g, '#2b2024', 0.016, 0.31, 0.79, s * 0.075); kit.disk(g, wood[1], 0.075, 0.09, 0.25, 0, s * 0.13, 0.07, 10); kit.rod(g, '#6e5340', [0.38, 0, s * 0.07], [0.38, 0.66, s * 0.07], 0.012) }
  for (const y of [0.18, 0.42]) kit.rod(g, '#6e5340', [0.38, y, -0.07], [0.38, y + 0.16, 0.07], 0.009)
  return g
}
/** Utanede's royal pavilion: white steps, 24 columns, roofs in wine red with gold along every edge, and the spire. The front looks along +z. */
export function pavilion(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), RED = '#94303c', GOLD = '#e0ae3c', GREEN = '#3f7a4c', W = '#f7f3ea'
  for (const [w, y] of [[1.02, 0], [0.92, 0.05], [0.84, 0.1]]) kit.box(g, y ? W : '#d9d3c6', w, 0.055, w, 0, y, 0)
  for (const a of [0, 1, 2, 3]) { const s = kit.group(g, 0, 0, 0); s.rotation.y = a * Math.PI / 2; for (let i = 0; i < 3; i++) kit.box(s, '#e9e4d8', 0.22, 0.05 * (3 - i), 0.05, 0, 0, 0.45 + i * 0.045); for (const x of [-0.13, 0.13]) kit.box(s, W, 0.03, 0.17, 0.17, x, 0, 0.49) }
  for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) if (i % 6 === 0 || j % 6 === 0) { const x = -0.33 + i * 0.11, z = -0.33 + j * 0.11; kit.disk(g, W, 0.019, 0.3, x, 0.155, z, 0.019, 8); kit.disk(g, GOLD, 0.022, 0.03, x, 0.42, z, 0.028, 6) }
  kit.box(g, '#efe7d2', 0.44, 0.28, 0.44, 0, 0.155, 0); for (const a of [0, 1, 2, 3]) { const s = kit.group(g, 0, 0, 0); s.rotation.y = a * Math.PI / 2; kit.box(s, GOLD, 0.13, 0.22, 0.012, 0, 0.155, 0.222); kit.box(s, '#5d2a22', 0.09, 0.18, 0.02, 0, 0.155, 0.222) }
  kit.box(g, GOLD, 0.76, 0.025, 0.76, 0, 0.445, 0)
  // Skirts of roof, one above the other, and gables on four sides that stand in front of each other.
  const skirt = (w: number, top: number, y: number, h: number) => { for (const [c, dw, dy] of [[GOLD, 0.02, -0.012], [GREEN, 0.008, 0], [RED, -0.03, 0.012]] as const) { const m = kit.disk(g, c, (w + dw) * 0.7071, h, 0, y + dy, 0, top * 0.7071, 4); m.rotation.y = Math.PI / 4 } }
  skirt(0.9, 0.56, 0.47, 0.15); skirt(0.62, 0.36, 0.63, 0.13)
  const gable = (s: T.Object3D, w: number, h: number, y: number, z0: number, z1: number) => {
    const mid = (z0 + z1) / 2, long = z1 - z0
    kit.cut(s, GOLD, [[-w * 0.4, 0], [w * 0.4, 0], [0, h * 0.86]], long - 0.03, 0, y, mid)
    for (const e of [-1, 1]) { const len = Math.hypot(w / 2, h), a = Math.atan2(h, w / 2); for (const [c, thick, more] of [[RED, 0.022, 0], [GREEN, 0.018, 0.012]] as const) { const r = kit.box(s, c, len + 0.02, thick, long + more, (e * w) / 4, y + h / 2 - 0.005 + (more ? -0.006 : 0.004), mid); r.rotation.z = -e * a } const rim = kit.rod(s, GOLD, [(e * w) / 2 + e * 0.012, y - 0.012, z1], [0, y + h + 0.012, z1], 0.012); rim.name = 'rim'; const horn = kit.cone(s, GOLD, 0.014, 0.075, (e * w) / 2 + e * 0.01, y - 0.01, z1, 5); horn.rotation.z = -e * 0.75 }
    const tip = kit.cone(s, GOLD, 0.014, 0.1, 0, y + h, z1, 5); tip.rotation.x = 0.4
  }
  for (const a of [0, 1, 2, 3]) { const s = kit.group(g, 0, 0, 0); s.rotation.y = a * Math.PI / 2; gable(s, 0.36, 0.21, 0.5, 0.1, 0.43); gable(s, 0.27, 0.2, 0.6, 0.05, 0.3) }
  kit.lathe(g, GOLD, [[0.17, 0], [0.18, 0.03], [0.13, 0.05], [0.14, 0.08], [0.1, 0.1], [0.105, 0.13], [0.07, 0.16], [0.075, 0.19], [0.045, 0.22], [0.05, 0.25], [0.024, 0.3], [0.014, 0.42], [0.006, 0.58], [0, 0.62]], 0, 0.76, 0, 12)
  return g
}
/** Östersund's town hall: dark brick, a tiled roof that flares, and the green copper onion that a church tower next door gave them the idea for. */
export function townHall(kit: Kit, p: T.Object3D) {
  const g = kit.group(p, 0, 0, 0), BRICK = '#7b3f38', TILE = '#cf5a34', COPPER = '#6fa995'
  kit.box(g, '#cfc6b6', 0.8, 0.04, 0.42); kit.box(g, BRICK, 0.76, 0.34, 0.36, 0, 0.03, 0)
  for (let i = 0; i < 7; i++) for (const f of [0, 1]) for (const s of [-1, 1]) { const x = -0.315 + i * 0.105; if (Math.abs(x) < 0.12) continue; kit.box(g, '#e9e0cc', 0.05, 0.075, 0.37, x, 0.08 + f * 0.13, 0); kit.box(g, kit.window, 0.036, 0.06, 0.375, x, 0.086 + f * 0.13, 0); void s }
  const roof = kit.cut(g, TILE, [[-0.24, 0], [0.24, 0], [0.15, 0.09], [0.05, 0.2], [-0.05, 0.2], [-0.15, 0.09]], 0.84, 0, 0.37, 0); roof.rotation.y = Math.PI / 2
  const t = kit.group(g, 0, 0, 0.08); kit.box(t, BRICK, 0.24, 0.62, 0.26, 0, 0.03, 0); kit.box(t, '#e9e0cc', 0.11, 0.14, 0.27, 0, 0.03, 0); kit.box(t, '#4a2a22', 0.08, 0.12, 0.28, 0, 0.03, 0)
  const cap = (c: string, rows: [r: number, y: number][], turn = Math.PI / 4) => { const m = kit.lathe(t, c, rows.map(([r, y]) => [r * 1.414, y] as [number, number]), 0, 0, 0, 4); m.rotation.y = turn; return m }
  cap(TILE, [[0.155, 0.63], [0.12, 0.68], [0.105, 0.76], [0.1, 0.84]]); kit.lathe(t, COPPER, [[0.15, 0.83], [0.13, 0.88], [0.08, 0.92], [0.085, 0.95], [0.12, 0.99], [0.12, 1.04], [0.07, 1.1], [0.025, 1.14], [0.012, 1.24], [0, 1.26]], 0, 0, 0, 12)
  for (const a of [0, 1, 2, 3]) { const s = kit.group(t, 0, 0.8, 0); s.rotation.y = a * Math.PI / 2; const d = kit.disk(s, '#fbf6e6', 0.05, 0.012, 0, 0, 0.115, 0.05, 14); d.rotation.x = Math.PI / 2; kit.box(s, '#23232b', 0.008, 0.035, 0.006, 0, 0, 0.13); kit.box(s, '#23232b', 0.026, 0.008, 0.006, 0.011, -0.002, 0.13) }
  return g
}
/** White trunk, and leaves in one of the yellows that a birch has for ten days a year. */
export function birch(kit: Kit, p: T.Object3D, x: number, y: number, z: number, h: number, i: number) {
  const g = kit.group(p, x, y, z), c = ['#e8b52f', '#f0c443', '#d99a2b', '#e3c14e', '#c9b04a'][i % 5]; g.scale.setScalar(h)
  kit.disk(g, '#f2efe6', 0.045, 0.5, 0, 0, 0, 0.03, 5); kit.ball(g, c, 0.23, 0, 0.7, 0, 0.36); kit.ball(g, c, 0.14, 0.13, 0.52, 0.06, 0.19); return g
}

export interface Patch { mesh: T.Mesh; /** Lets the ground change from one shape to the other: 0 is as it is now. */ morph(k: (x: number, z: number) => number, id: number): void }
/** A round piece of ground of its own, `r` wide. With `then` it can turn into another shape, corner by corner. */
export function patch(kit: Kit, p: T.Object3D, r: number, step: number, now: (x: number, z: number) => number, tint: (y: number, steep: number, wobble: number, x: number, z: number) => string, { then = now, lift = 0 }: { then?: (x: number, z: number) => number; lift?: number } = {}): Patch {
  const n = Math.ceil(r / step), at = (i: number, j: number): P2 => { let x = (i + 0.36 * (dice(i, j) - 0.5)) * step, z = (j + 0.36 * (dice(j, i) - 0.5)) * step; const d = Math.hypot(x, z); if (d > r) { x *= r / d; z *= r / d } return [x, z] }
  const xz: P2[] = [], pos: number[] = [], col: number[] = [], c = new T.Color()
  for (let i = -n; i < n; i++) for (let j = -n; j < n; j++) {
    const q = [at(i, j), at(i, j + 1), at(i + 1, j), at(i + 1, j + 1)]
    for (const tri of [[0, 1, 2], [1, 3, 2]]) {
      const [a, b, d] = tri.map((k) => q[k]), flat = Math.abs((b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0])); if (flat < 1e-6) continue
      const ys = [a, b, d].map(([x, z]) => now(x, z)); c.set(tint((ys[0] + ys[1] + ys[2]) / 3, (Math.max(...ys) - Math.min(...ys)) / step, dice(i * 2 + tri[0], j), (a[0] + b[0] + d[0]) / 3, (a[1] + b[1] + d[1]) / 3))
      ;[a, b, d].forEach(([x, z], k) => { xz.push([x, z]); pos.push(x, ys[k] + lift, z); col.push(c.r, c.g, c.b) })
    }
  }
  const mesh = kit.mesh(p, kit.colored(pos, col), then === now ? '#ffffff' : new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.86 })), y = mesh.geometry.getAttribute('position') as T.BufferAttribute, from = xz.map(([x, z]) => now(x, z)), to = xz.map(([x, z]) => then(x, z)); let last = 0
  if (then !== now) mesh.userData.keep = true // merged ground could not move
  return { mesh, morph(k, id) { if (id === last) return; last = id; xz.forEach(([x, z], i) => y.setY(i, lerp(from[i], to[i], k(x, z)) + lift)); y.needsUpdate = true; mesh.geometry.computeVertexNormals() } }
}
/** A flat band through points with a height of their own: falling water, a wire, a run down a slope. */
export function band(kit: Kit, p: T.Object3D, c: Paint, pts: P3[], wide: (k: number) => number) {
  const pos: number[] = [], ix: number[] = [], n = pts.length - 1
  pts.forEach(([x, y, z], i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n, i + 1)], d = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1, w = wide(i / n) / 2; for (const s of [-1, 1]) pos.push(x - (s * (b[2] - a[2]) * w) / d, y, z + (s * (b[0] - a[0]) * w) / d); if (i < n) { const k = i * 2; ix.push(k, k + 1, k + 2, k + 1, k + 3, k + 2) } })
  const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setIndex(ix); g.computeVertexNormals(); return kit.mesh(p, g, c)
}
