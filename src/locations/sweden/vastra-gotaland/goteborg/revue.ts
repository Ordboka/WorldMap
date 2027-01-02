// What the celebrations of Göteborg share: the river as paper to write on, streets to follow, carriages by the hundred, and a city that makes room for them.
import * as T from 'three'
import { lerp, part } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import type { Stagehand } from '@/engine/party'
import { V, away, crowd, mould, onLand } from '@/engine/stagecraft'
import { doll, limb } from '../../shared'
import { G, height, ways } from './land'
import { DARK, TRAM } from './models'

export const NAME = 'GÖTEBORG'
/** The widest straight piece of Göta älv, and how the camera has to turn to see it as a line. */
export const WATER: P2 = [4.9, 5.4], SLANT = 32, WIDE = 8.6
export const onRiver = (s: Stagehand, y = 0.02, wide = WIDE) => onLand(s, NAME, () => y, { at: WATER, wide, yaw: SLANT })
/** A spot on that piece of the river: `u` along it, to the right, and `v` towards Hisingen. */
export const river = (u: number, v: number, y = 0) => { const a = (SLANT * Math.PI) / 180; return V(WATER[0] + u * Math.cos(a) + v * Math.sin(a), y, WATER[1] - u * Math.sin(a) + v * Math.cos(a)) }

/** The ground as it is drawn, in facets. */
export function floor(x: number, z: number) { const S = 0.18, i = Math.floor(x / S), j = Math.floor(z / S), u = x / S - i, v = z / S - j, h = (a: number, b: number) => height(a * S, b * S), a = h(i, j), b = h(i + 1, j), d = h(i, j + 1), e = h(i + 1, j + 1); return (i + j) % 2 ? (u + v < 1 ? a + (b - a) * u + (d - a) * v : e + (d - e) * (1 - u) + (b - e) * (1 - v)) : u > v ? a + (b - a) * u + (e - b) * v : a + (e - d) * u + (d - a) * v }

/** The clouds stay away, and so does whatever `where` says yes to: trams (they go by the name of train), boats and what trails behind them, walkers. */
export function quiet({ root }: Stagehand, where: (x: number, z: number, name: string) => boolean) {
  const named = (o: T.Object3D): string => o.name || (o.children.length === 1 ? named(o.children[0]) : '')
  const visit = (o: T.Object3D) => { if (o === root) return; const n = o.name; if (n.startsWith('vehicle')) return away(root, o, () => where(o.position.x, o.position.z, n.slice(8))); if (o.children.some((c) => c.name.startsWith('vehicle'))) return o.children.forEach(visit); if (o.parent === root.parent && o.userData.live && !named(o)) { if (o.position.y > 2.5) away(root, o); else away(root, o, () => (Math.abs(o.position.y - 0.005) < 0.004 && where(o.position.x, o.position.z, 'wake')) || (Math.abs(o.scale.x - 0.36) < 0.01 && where(o.position.x, o.position.z, 'walker'))) } else if (!o.userData.live) o.children.forEach(visit) }
  root.parent?.children.forEach(visit)
}
/** Parts of the map that have been melted into it, and have to go for a while because the real thing comes along. `gone` is GLSL: is the spot `w` in there? */
export function without({ root }: Stagehand, key: string, gone: string) {
  const hook = <M extends T.Material>(m: M, was?: T.Material) => { const old = was?.onBeforeCompile; m.onBeforeCompile = (s, r) => { old?.call(was, s, r); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vHole;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvHole=position;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vHole;').replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>\n{vec3 w=vHole;if(${gone})discard;}`) }; m.customProgramCacheKey = () => key + (was?.customProgramCacheKey() ?? 'depth'); return m }
  const depth = hook(new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking }))
  for (const m of root.parent?.children ?? []) {
    if (!(m instanceof T.Mesh) || m instanceof T.InstancedMesh || !(m.material instanceof T.MeshStandardMaterial)) continue
    let was = m.material as T.MeshStandardMaterial; const mine = hook(was.clone(), was)
    Object.defineProperty(m, 'material', { configurable: true, get: () => { if (!root.visible) return was; mine.color.copy(was.color); mine.emissive.copy(was.emissive); mine.emissiveIntensity = was.emissiveIntensity; return mine }, set: (v) => { was = v } })
    Object.defineProperty(m, 'customDepthMaterial', { configurable: true, get: () => (root.visible ? depth : undefined), set: () => {} })
  }
}

/** From one street to the next, the short way to where they meet. A minus in front turns a street round. */
export function streets(...names: string[]) {
  const dots = (n: string) => { const d = ways.way(n.replace('-', '')).dots.map((p) => V(p.x, p.y, p.z)); return n[0] === '-' ? d.reverse() : d }; let out = dots(names[0]), since = 0
  for (const n of names.slice(1)) { const next = dots(n); let best = 9, a = 0, b = 0; out.forEach((p, i) => i >= since && next.forEach((q, j) => { const d = Math.hypot(p.x - q.x, p.z - q.z); if (d < best - 1e-6) { best = d; a = i; b = j } })); since = a; out = [...out.slice(0, a), ...next.slice(b)] }
  return out
}
/** Corners taken as a tram takes them. */
export function soft(line: T.Vector3[], times = 8) { for (let k = 0; k < times; k++) { const old = line.map((p) => p.clone()); for (let i = 1; i < line.length - 1; i++) line[i].copy(old[i]).multiplyScalar(0.5).addScaledVector(old[i - 1], 0.25).addScaledVector(old[i + 1], 0.25) } return line }
/** A way through points close together, by distance. */
export function track(points: T.Vector3[]) {
  const line = points.filter((p, i) => !i || p.distanceTo(points[i - 1]) > 1e-4), run = [0]; for (let i = 1; i < line.length; i++) run.push(run[i - 1] + line[i].distanceTo(line[i - 1])); const long = run[run.length - 1], a = V(), b = V()
  const at = (d: number, out = V()) => { d = Math.min(long, Math.max(0, d)); let lo = 0, hi = line.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (run[m] > d) hi = m; else lo = m } return out.lerpVectors(line[lo], line[hi], part(d, run[lo], run[hi])) }
  return { long, at, /** Which way it goes there, looked at over `r` to both sides. */ way(d: number, r = 0.1, out = V()) { at(Math.min(long - 2 * r, d - r), a); at(Math.max(2 * r, d + r), b); return out.subVectors(b, a).normalize() } }
}
/** Through [second, value] without a jerk, and never backwards on the way up. */
export function along(t: number, keys: [number, number][]) {
  const n = keys.length; if (t <= keys[0][0]) return keys[0][1]; if (t >= keys[n - 1][0]) return keys[n - 1][1]
  const s = (i: number) => (i < 0 || i > n - 2 ? 0 : (keys[i + 1][1] - keys[i][1]) / (keys[i + 1][0] - keys[i][0])), m = (i: number) => { const a = s(i - 1), b = s(i); return a * b <= 0 ? 0 : (2 * a * b) / (a + b) }
  let i = 0; while (t > keys[i + 1][0]) i++; const [a, u] = keys[i], [b, v] = keys[i + 1], h = b - a, k = (t - a) / h
  return u * (1 + 2 * k) * (1 - k) ** 2 + h * m(i) * k * (1 - k) ** 2 + v * k * k * (3 - 2 * k) + h * m(i + 1) * k * k * (k - 1)
}

/** One short carriage, white above and blue below, along +x and `len` long. */
export function carriage(kit: Kit, g: T.Object3D, len = 0.27, end: -1 | 0 | 1 = 0) {
  kit.box(g, '#2b2f38', len * 0.8, 0.03, 0.1, 0, 0.005, 0); kit.box(g, TRAM, len, 0.05, 0.14, 0, 0.03, 0); kit.box(g, '#fbfcfb', len, 0.1, 0.136, 0, 0.08, 0); kit.box(g, '#26323e', len * 0.86, 0.05, 0.142, 0, 0.1, 0); kit.box(g, '#ffffff', len * 0.98, 0.016, 0.13, 0, 0.18, 0)
  if (end) { kit.box(g, TRAM, 0.035, 0.148, 0.144, end * (len / 2), 0.034, 0); kit.box(g, '#26323e', 0.012, 0.062, 0.12, end * (len / 2 + 0.017), 0.1, 0); for (const z of [-0.045, 0.045]) kit.ball(g, '#fff3c4', 0.012, end * (len / 2 + 0.018), 0.06, z) } else for (const s of [-1, 1]) kit.box(g, DARK, 0.02, 0.06, 0.006, s * 0.02, 0.196, 0)
}
/** A name for three kinds of carriage: the first of a tram, one in the middle, and the last. */
export const carriages = (kit: Kit, root: T.Object3D, n: number, len = 0.27) => ([1, 0, -1] as const).map((end) => crowd(root, mould((g) => carriage(kit, g, len, end)), n))

const COATS = ['#e9b63e', '#2f6fa8', '#c8402f', '#4c7d62', '#3a4660', '#e0803c', '#7d5a93', '#d9d3c4'], HAIR = ['#6d4630', '#d9b25a', '#3a2a22', '#b8b2a8']
/** People enough for a whole city in a few draws: arms down, and arms up. Put each of them as often as you like. */
export function townsfolk(kit: Kit, root: T.Object3D, n: number, size = 0.34) {
  const kinds = Array.from({ length: 4 }, (_, k) => [0, 1].map((up) => crowd(root, mould((g) => { const d = doll(kit, g, COATS[k * 2], k % 2 ? { skirt: '#3a4660', hair: HAIR[k] } : { trousers: '#33405a', hair: HAIR[k] }); for (const s of [-1, 1]) { const a = limb(kit, d, COATS[k * 2], s); a.rotation.x = up ? -2.8 : -0.1; a.rotation.z = up ? -s * 0.3 : 0 } }), Math.ceil(n / 4)))), q = new T.Quaternion(), Y = V(0, 1, 0), p = V()
  return { /** `joy` above a half throws the arms up. */ put(i: number, at: T.Vector3, turn: number, joy: number, hop = 0, k = 1) { const c = kinds[i % 4], j = Math.floor(i / 4), up = joy > 0.5 ? 1 : 0; q.setFromAxisAngle(Y, turn); p.copy(at); p.y += hop; c[up].put(j, p, q, size * k); c[1 - up].put(j, p, q, 0) }, send() { kinds.forEach((c) => c.forEach((m) => m.send())) } }
}
export const QUAY = G + 0.02
export { lerp }
