// The things of Västra Götaland: ground with a gorge in it, cranes, a lobster, cars of 1959, and what stands in Göteborg.
import * as T from 'three'
import { TAU, dice, lerp } from '@/engine/ease'
import type { Kit, P2, Paint } from '@/engine/kit'
import { FALU, WHITE, home } from '../shared'
import * as ships from '../../norway/ships'

export const GRANITE = ['#d9a592', '#e3b5a2', '#cf9a8a', '#e8c2b0']
/** A piece of ground with its own hills and valleys, `r` in every direction, in flat triangles. */
export function dale(kit: Kit, g: T.Object3D, r: number, n: number, height: (x: number, z: number) => number, tint: (y: number, steep: number, wobble: number, x: number, z: number) => string) {
  const pos: number[] = [], col: number[] = [], c = new T.Color(), at = (i: number, j: number) => { const x = ((i / n) * 2 - 1) * r, z = ((j / n) * 2 - 1) * r; return [x, height(x, z), z] }
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const q = [at(i, j), at(i, j + 1), at(i + 1, j), at(i + 1, j + 1)]; for (const tri of [[0, 1, 2], [1, 3, 2]]) {
    const p = tri.map((k) => q[k]); if (p.every(([x, , z]) => Math.hypot(x, z) > r)) continue
    const ys = p.map((v) => v[1]), steep = (Math.max(...ys) - Math.min(...ys)) / ((2 * r) / n)
    c.set(tint((ys[0] + ys[1] + ys[2]) / 3, steep, dice(i * 3 + tri[0], j), p[0][0], p[0][2])).multiplyScalar(0.94 + 0.12 * dice(i, j + tri[0])); for (const v of p) { pos.push(...v); col.push(c.r, c.g, c.b) }
  } }
  return kit.mesh(g, kit.colored(pos, col), '#ffffff')
}
/** A strip of water along a bed, from the top down. `from` and `to` say how much of it is wet. */
export function stream(kit: Kit, g: T.Object3D, paint: Paint, points: { x: number; y: number; z: number; w: number }[]) {
  const pos: number[] = [], ix: number[] = []
  points.forEach((p, i) => { const a = points[Math.max(0, i - 1)], b = points[Math.min(points.length - 1, i + 1)], d = Math.hypot(b.x - a.x, b.z - a.z) || 1, nx = (b.z - a.z) / d, nz = -(b.x - a.x) / d; for (const s of [-1, 1]) pos.push(p.x + nx * p.w * s, p.y, p.z + nz * p.w * s); if (i) { const k = i * 2; ix.push(k - 2, k, k - 1, k - 1, k, k + 1) } })
  const geo = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setIndex(ix); geo.computeVertexNormals()
  const o = kit.live(g), m = kit.mesh(o, geo, paint); m.userData.keep = true; const n = points.length - 1
  return { o, wet(from: number, to: number) { const a = Math.round(from * n), b = Math.round(to * n); o.visible = b > a; geo.setDrawRange(a * 6, Math.max(0, b - a) * 6) } }
}

/** Marks a live part as too small for a shadow that anybody would miss. Every shadow is one more thing to draw. */
export const faint = <O extends T.Object3D>(o: O) => { o.userData.faint = true; return o }
/** Takes those shadows away, once the scene has been baked. */
export const spare = (root: T.Object3D) => root.traverse((o) => { if (o.userData.faint) o.traverse((c) => { c.castShadow = false }) })

/** A crane, about .5 tall. Faces +z. `open` spreads the wings, `bow` lowers the neck, `lean` tips the body. */
export function crane(kit: Kit, p: T.Object3D, size = 1) {
  const g = kit.live(p), GREY = '#a9b0b6', DARK = '#3b3f48'; g.scale.setScalar(size)
  for (const s of [-1, 1]) { kit.rod(g, '#4a4640', [s * 0.025, 0, 0], [s * 0.022, 0.22, -0.005], 0.0075); kit.rod(g, '#4a4640', [s * 0.025, 0.004, 0], [s * 0.03, 0.004, 0.045], 0.006) }
  const body = kit.live(g, 0, 0.21, 0), b = kit.ball(body, GREY, 0.058, 0, 0.03, -0.01, 0.055, 0.12); b.rotation.x = -0.35
  for (const [x, y, z, r] of [[0, 0.0, -0.13, 0.05], [0.025, -0.02, -0.15, 0.035], [-0.025, -0.02, -0.15, 0.035]]) kit.ball(body, DARK, r * 0.8, x, y, z, r * 0.75, r * 1.3) // the bustle
  const neck = faint(kit.live(body, 0, 0.06, 0.085)); kit.tube(neck, DARK, [[0, -0.02, -0.02], [0, 0.05, 0.025], [0, 0.12, 0.022], [0, 0.18, 0.03]], 0.017); kit.tube(neck, '#f2f3f1', [[0, 0.03, -0.004], [0, 0.1, 0.006], [0, 0.17, 0.012], [0, 0.2, 0.02]], 0.014)
  kit.ball(neck, DARK, 0.024, 0, 0.2, 0.034, 0.022, 0.03); kit.ball(neck, '#d8322a', 0.017, 0, 0.218, 0.03, 0.01, 0.02); const beak = kit.cone(neck, '#b8a878', 0.011, 0.085, 0, 0.196, 0.055, 6); beak.rotation.x = Math.PI / 2 + 0.1
  const wings = [-1, 1].map((s) => { const w = faint(kit.live(body, s * 0.04, 0.055, -0.01)), leaf = (c: string, pts: P2[], y: number) => kit.area(w, c, pts.map(([x, z]): P2 => [s * x, z]), { y, h: 0.012, soft: false }); leaf(GREY, [[0, 0.07], [0.15, 0.075], [0.23, 0.02], [0.2, -0.06], [0, -0.09]], 0); leaf(DARK, [[0.2, 0.05], [0.33, 0.045], [0.31, 0.015], [0.34, -0.005], [0.29, -0.025], [0.3, -0.06], [0.2, -0.07]], 0.001); return w })
  const pose = (open: number, bow = 0, lean = 0) => { body.rotation.x = 0.55 * bow + lean; neck.rotation.x = 1.25 * bow - 0.25 * open; wings.forEach((w, i) => { const s = i ? 1 : -1; w.scale.x = lerp(0.16, 1, open); w.rotation.set(-0.15, 0, s * lerp(-1.25, 0.42, open)) }) }
  pose(0); return { g, body, neck, wings, pose }
}
/** One that flies along +x, for a line in the sky. */
export function flyer(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), GREY = '#8f979f', DARK = '#3b3f48'; kit.ball(g, GREY, 0.075, 0, 0, 0, 0.03, 0.03); kit.rod(g, DARK, [0.05, 0, 0], [0.19, 0.012, 0], 0.009); kit.rod(g, DARK, [-0.05, 0, 0], [-0.19, -0.004, 0], 0.007)
  const wings = [-1, 1].map((s) => { const w = kit.live(g); kit.area(w, GREY, [[0.045, 0], [0.05, s * 0.12], [-0.05, s * 0.12], [-0.045, 0]], { y: 0, h: 0.008, soft: false }); kit.area(w, DARK, [[0.05, s * 0.12], [0.02, s * 0.2], [-0.03, s * 0.2], [-0.05, s * 0.12]], { y: 0, h: 0.008, soft: false }); return w })
  return Object.assign(g, { flap(t: number) { wings.forEach((w, i) => { w.rotation.x = (i ? -1 : 1) * (0.1 + 0.4 * Math.sin(t)) }) } })
}

/** A lobster, .62 long with its claws. Looks along +z, lies on y = 0. Alive they are nearly black, with blue. */
export function lobster(kit: Kit, p: T.Object3D, shell = '#24405e', light = '#3d6488', belly = '#c98a4a') {
  const g = kit.live(p); kit.ball(g, shell, 0.066, 0, 0.066, 0.06, 0.06, 0.12); kit.ball(g, light, 0.05, 0, 0.088, 0.06, 0.05, 0.1); kit.cone(g, shell, 0.02, 0.06, 0, 0.09, 0.16, 6).rotation.x = Math.PI / 2
  const tail = kit.live(g, 0, 0.06, -0.05); for (let i = 0; i < 5; i++) kit.ball(tail, i % 2 ? light : shell, 0.056 - i * 0.005, 0, -i * 0.004, -0.03 - i * 0.045, 0.045 - i * 0.003, 0.034)
  for (const a of [-0.8, -0.4, 0, 0.4, 0.8]) { const f = kit.ball(tail, a ? shell : light, 0.026, Math.sin(a) * 0.055, -0.02, -0.25 - Math.cos(a) * 0.035, 0.008, 0.048); f.rotation.y = a }
  for (const s of [-1, 1]) { kit.ball(g, '#14161c', 0.013, s * 0.026, 0.115, 0.155); kit.tube(g, belly, [[s * 0.02, 0.1, 0.17], [s * 0.09, 0.16, 0.26], [s * 0.2, 0.15, 0.24]], 0.0055); for (let i = 0; i < 4; i++) kit.tube(g, i % 2 ? shell : belly, [[s * 0.05, 0.05, 0.1 - i * 0.045], [s * 0.11, 0.07, 0.11 - i * 0.055], [s * 0.15, 0.0, 0.12 - i * 0.065]], 0.009) }
  const claws = [-1, 1].map((s) => { const c = kit.live(g, s * 0.06, 0.06, 0.13), big = s > 0 ? 1.12 : 0.95; kit.tube(c, shell, [[0, 0, 0], [s * 0.07, 0.015, 0.03], [s * 0.075, 0.015, 0.1]], 0.02); kit.ball(c, shell, 0.045 * big, s * 0.075, 0.018, 0.16, 0.03, 0.07 * big); const t = kit.ball(c, light, 0.024, s * 0.098, 0.018, 0.235, 0.02, 0.05); t.rotation.y = s * -0.18; const snap = kit.live(c, s * 0.045, 0.018, 0.19); kit.ball(snap, belly, 0.016, 0, 0, 0.035, 0.016, 0.045); kit.ball(c, belly, 0.03, s * 0.075, 0.0, 0.16, 0.02, 0.055); return { c, snap } })
  return Object.assign(g, { claws, tail })
}

/** An open car of about 1959, .84 long, along +x. The seat of the driver is at `seat`; `belt` holds a doll of size .55 that sits there. */
export function roadster(kit: Kit, p: T.Object3D, paint: string, pale = '#f4efe3') {
  const g = kit.live(p), W = 0.38
  kit.cut(g, paint, [[-0.42, 0.07], [0.42, 0.07], [0.43, 0.15], [0.39, 0.2], [0.14, 0.225], [0.1, 0.225], [0.1, 0.12], [-0.16, 0.12], [-0.16, 0.225], [-0.25, 0.225], [-0.4, 0.185], [-0.43, 0.13]], W); kit.box(g, paint, 0.27, 0.1, 0.02, -0.03, 0.12, W / 2 - 0.01); kit.box(g, paint, 0.27, 0.1, 0.02, -0.03, 0.12, -W / 2 + 0.01)
  for (const s of [-1, 1]) { kit.ball(g, paint, 0.1, 0.27, 0.14, s * (W / 2 - 0.015), 0.075, 0.035); kit.ball(g, paint, 0.1, -0.27, 0.14, s * (W / 2 - 0.015), 0.07, 0.035); for (const x of [-0.26, 0.27]) { const w = kit.disk(g, '#22202b', 0.075, 0.05, x, 0.075, s * W / 2 - 0.025, 0.075, 16); w.rotation.x = Math.PI / 2; const h = kit.disk(g, '#dfe4e6', 0.036, 0.056, x, 0.075, s * W / 2 - 0.028, 0.036, 12); h.rotation.x = Math.PI / 2 } kit.ball(g, kit.glow('#fff2b8', '#fff7dd'), 0.034, 0.415, 0.155, s * 0.13, 0.034, 0.03); kit.box(g, '#c8302a', 0.015, 0.05, 0.035, -0.425, 0.12, s * 0.14) }
  kit.box(g, '#c9ced1', 0.03, 0.025, W * 1.03, 0.43, 0.075, 0); kit.box(g, '#c9ced1', 0.03, 0.025, W * 1.03, -0.43, 0.075, 0); kit.box(g, '#8d959b', 0.012, 0.055, 0.14, 0.428, 0.115, 0)
  const glass = kit.box(g, kit.glass('#cfe9f2', 0.4), 0.012, 0.11, W * 0.86, 0.105, 0.22, 0); glass.rotation.z = 0.35; kit.rod(g, '#c9ced1', [0.065, 0.325, -W * 0.43], [0.065, 0.325, W * 0.43], 0.008)
  for (const s of [-1, 1]) { kit.box(g, pale, 0.12, 0.05, 0.14, -0.06, 0.12, s * 0.09); const b = kit.box(g, pale, 0.035, 0.17, 0.14, -0.13, 0.12, s * 0.09); b.rotation.z = 0.12 }
  const wheel = kit.ring(g, '#26242b', 0.045, 0.007, 0.05, 0.225, 0.09); wheel.rotation.set(0, Math.PI / 2, 0); wheel.rotation.x = 0.5
  const belt = kit.live(g, -0.075, 0.14, 0.09), strap = '#f2c230'; kit.tube(belt, strap, [[-0.03, 0.17, 0.07], [0.04, 0.16, 0.04], [0.075, 0.1, 0], [0.05, 0.03, -0.055]], 0.0115); kit.tube(belt, strap, [[-0.02, 0.03, 0.062], [0.06, 0.045, 0.045], [0.072, 0.045, -0.02], [0.04, 0.03, -0.062]], 0.0115); kit.box(belt, '#c23b2a', 0.025, 0.03, 0.022, 0.045, 0.015, -0.062)
  belt.visible = false
  return Object.assign(g, { belt, seat: V(-0.075, 0.03, 0.09) })
}
const V = (x: number, y: number, z: number) => new T.Vector3(x, y, z)
/** Somebody who sits in it: a body from the hips up, legs forward along +x. */
export function rider(kit: Kit, p: T.Object3D, coat: string, hair = '#6d4630') {
  const g = kit.live(p); g.scale.setScalar(0.58); kit.lathe(g, coat, [[0, 0], [0.105, 0], [0.1, 0.09], [0.075, 0.19], [0, 0.22]], 0, 0.14, 0, 10); for (const s of [-1, 1]) kit.rod(g, '#3a4660', [0, 0.17, s * 0.045], [0.2, 0.15, s * 0.045], 0.036)
  kit.ball(g, '#f0c09a', 0.09, 0, 0.43, 0); kit.ball(g, hair, 0.095, -0.022, 0.455, 0, 0.08); for (const s of [-1, 1]) kit.ball(g, '#241d2b', 0.012, 0.084, 0.435, s * 0.034)
  const arms = [-1, 1].map((s) => { const a = kit.live(g, 0.01, 0.325, s * 0.085); kit.rod(a, coat, [0, 0, 0], [0.17, -0.05, -s * 0.02], 0.03); kit.ball(a, '#f0c09a', 0.032, 0.185, -0.055, -s * 0.02); return a })
  return Object.assign(g, { arms })
}

/** A red boathouse on posts, gable to +z, with a white door frame. */
export function boathouse(kit: Kit, p: T.Object3D, x: number, z: number, { w = 0.22, d = 0.32, h = 0.2, y = 0, turn = 0, wall = FALU, i = 0 } = {}) {
  const g = kit.group(p, x, y, z); g.rotation.y = turn; const up = w * 0.42
  kit.cut(g, wall, [[-w / 2, 0], [w / 2, 0], [w / 2, h], [0, h + up], [-w / 2, h]], d); const a = Math.atan2(up, w / 2), len = Math.hypot(up, w / 2) + 0.03, roof = ['#a8553c', '#5b5560', '#b8674a'][i % 3]
  for (const s of [-1, 1]) { const r = kit.box(g, roof, len, 0.025, d + 0.05, (s * w) / 4 + s * 0.008, h + up / 2 - 0.003, 0); r.rotation.z = -s * a; const b = kit.box(g, WHITE, len, 0.022, 0.012, (s * w) / 4 + s * 0.008, h + up / 2 - 0.018, d / 2 + 0.024); b.rotation.z = -s * a; kit.box(g, WHITE, 0.014, h, 0.014, (s * w) / 2, 0, d / 2) }
  kit.box(g, WHITE, w * 0.5, h * 0.72, 0.012, 0, 0, d / 2); kit.box(g, ['#2f5f6f', '#7a2f27', '#3f6a4a'][i % 3], w * 0.4, h * 0.66, 0.018, 0, 0, d / 2); kit.box(g, WHITE, 0.05, 0.05, 0.012, 0, h + 0.005, d / 2); kit.box(g, kit.window, 0.034, 0.034, 0.018, 0, h + 0.013, d / 2)
  return g
}
/** Like the many small white churches of the plain. The tower is at the western end (-x). */
export function church(kit: Kit, p: T.Object3D, x: number, y: number, z: number, size = 1, spire = '#4d4a50') {
  const g = kit.group(p, x, y, z); g.scale.setScalar(size); g.rotation.y = 0.1; const nave = kit.cut(g, '#f6f1e6', [[-0.09, 0], [0.09, 0], [0.09, 0.15], [0, 0.26], [-0.09, 0.15]], 0.3, 0.09, 0, 0); nave.rotation.y = Math.PI / 2
  for (const s of [-1, 1]) { const r = kit.box(g, '#6b5a58', 0.33, 0.016, 0.155, 0.09, 0.198, s * 0.05); r.rotation.x = s * 0.88; for (const u of [0, 0.09, 0.18]) kit.box(g, kit.window, 0.026, 0.07, 0.012, u, 0.05, s * 0.09) }
  kit.box(g, '#f6f1e6', 0.13, 0.32, 0.13, -0.12, 0, 0); const c = kit.cone(g, spire, 0.1, 0.26, -0.12, 0.32, 0, 4); c.rotation.y = Math.PI / 4; kit.ball(g, '#e2b04a', 0.013, -0.12, 0.59, 0); return g
}
/** The cathedral of Skara: limestone, and two thin green spires that you see from far out on the plain. */
export function skara(kit: Kit, p: T.Object3D, x: number, y: number, z: number) {
  const g = kit.group(p, x, y, z), stone = '#cfc8b8', nave = kit.cut(g, stone, [[-0.1, 0], [0.1, 0], [0.1, 0.2], [0, 0.33], [-0.1, 0.2]], 0.5, 0.08, 0, 0); nave.rotation.y = Math.PI / 2; for (const s of [-1, 1]) { const r = kit.box(g, '#5d8f7a', 0.52, 0.016, 0.175, 0.08, 0.26, s * 0.055); r.rotation.x = s * 0.92; for (const u of [-0.06, 0.04, 0.14, 0.24]) kit.box(g, kit.window, 0.03, 0.1, 0.012, u, 0.06, s * 0.1); kit.box(g, stone, 0.12, 0.42, 0.12, -0.2, 0, s * 0.075); const c = kit.cone(g, '#5d8f7a', 0.085, 0.36, -0.2, 0.42, s * 0.075, 4); c.rotation.y = Math.PI / 4 }
  return g
}
/** Pater Noster: a red iron lighthouse, all legs, on a skerry that sailors said their prayers for. */
export function paternoster(kit: Kit, p: T.Object3D, x: number, z: number) {
  const g = kit.group(p, x, 0, z), red = '#b5382c'; kit.ball(g, GRANITE[0], 0.34, 0, -0.03, 0, 0.12, 0.26); kit.ball(g, GRANITE[1], 0.18, 0.2, -0.02, 0.1, 0.09); for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; kit.rod(g, red, [Math.cos(a) * 0.12, 0.06, Math.sin(a) * 0.12], [Math.cos(a) * 0.05, 0.6, Math.sin(a) * 0.05], 0.009); const b = a + TAU / 6; kit.rod(g, red, [Math.cos(a) * 0.095, 0.25, Math.sin(a) * 0.095], [Math.cos(b) * 0.095, 0.25, Math.sin(b) * 0.095], 0.006) }
  kit.disk(g, red, 0.03, 0.56, 0, 0.06, 0); kit.disk(g, red, 0.085, 0.02, 0, 0.6, 0); kit.disk(g, kit.glow('#fff0b8', '#dff0f4'), 0.045, 0.08, 0, 0.62, 0); kit.cone(g, red, 0.065, 0.06, 0, 0.7, 0); kit.halo(g, '#ffe9a0', 1.1, 0, 0.66, 0); home(kit, g, 'bohus', 0.2, -0.05, { w: 0.13, d: 0.17, h: 0.09, y: 0.05, turn: 0.4 }); return g
}

/** The ferry to Denmark or Germany: white from the waterline up, with a red funnel. Along +x. */
export const ferry = (kit: Kit, p: T.Object3D, len: number) => ships.liner(kit, kit.live(p), 'stena', len)
/** A sailing boat with a mainsail and a jib. Along +x. */
export function sailboat(kit: Kit, p: T.Object3D, color = '#ffffff') {
  const g = kit.live(p), sail = (c: string, pts: [number, number][], z: number) => kit.cut(g, c, pts, 0.008, 0, 0, z); kit.area(g, color, [[-0.2, -0.05], [0.05, -0.055], [0.22, 0], [0.05, 0.055], [-0.2, 0.05]], { y: -0.02, h: 0.07, soft: false }); kit.box(g, '#c9a26e', 0.2, 0.02, 0.06, -0.06, 0.05, 0); kit.rod(g, '#8d6a48', [0.03, 0.04, 0], [0.03, 0.56, 0], 0.007); sail('#fffdf6', [[0.02, 0.1], [0.02, 0.54], [-0.19, 0.11]], 0.004); sail('#f3ede0', [[0.045, 0.09], [0.2, 0.08], [0.045, 0.45]], -0.004); return g
}
/** The Viking, four masts, at her quay in the harbour. Along +x. */
export function barque(kit: Kit, p: T.Object3D, x: number, y: number, z: number, turn: number) {
  const g = kit.group(p, x, y, z); g.rotation.y = turn; kit.area(g, '#f7f6f0', [[-0.4, -0.05], [0.28, -0.055], [0.44, 0], [0.28, 0.055], [-0.4, 0.05]], { y: -0.02, h: 0.1, soft: false }); kit.area(g, '#a8553c', [[-0.4, -0.052], [0.28, -0.057], [0.445, 0], [0.28, 0.057], [-0.4, 0.052]], { y: -0.03, h: 0.03, soft: false }); kit.rod(g, '#d9b37a', [0.4, 0.08, 0], [0.56, 0.13, 0], 0.008)
  ;[-0.29, -0.09, 0.11, 0.29].forEach((u, i) => { kit.rod(g, '#d9b37a', [u, 0.08, 0], [u, i ? 0.5 : 0.4, 0], 0.008); if (i) for (const h of [0.2, 0.29, 0.37, 0.44]) kit.rod(g, '#d9b37a', [u, h, -0.12 + h * 0.13], [u, h, 0.12 - h * 0.13], 0.0055) }); return g
}
/** Smooth rock that the ice left, with nothing on it. */
export function skerry(kit: Kit, p: T.Object3D, x: number, z: number, r: number, i: number) {
  const c = GRANITE[i % 4]; const a = kit.ball(p, c, r, x, -0.02, z, r * (0.3 + 0.2 * dice(i, 3)), r * (0.55 + 0.35 * dice(i, 4))); a.rotation.y = dice(i, 5) * 3; if (i % 3) { const b = kit.ball(p, GRANITE[(i + 1) % 4], r * 0.5, x + r * 0.7 * Math.cos(i), -0.02, z + r * 0.6 * Math.sin(i), r * 0.22); b.rotation.y = i } else kit.ball(p, '#8fae62', r * 0.4, x, r * 0.24 + 0.005, z, r * 0.1)
}
