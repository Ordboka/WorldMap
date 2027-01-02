// What the celebrations in shows/ share: the name in one line or two, a clear sky, and the county itself as an actor: its hills, trees and houses can take another colour or step aside.
import * as T from 'three'
import { paint } from '@/engine/bake'
import { ramp } from '@/engine/ease'
import type { Stroke } from '@/engine/letters'
import type { Shot, Stagehand } from '@/engine/party'
import { V, away } from '@/engine/stagecraft'
import { ground as survey } from './ground'
export { ROUND_D } from '../dalarna/stage'

/** A phone is too narrow for the name in one line. */
export const isTall = () => typeof innerWidth !== 'undefined' && innerWidth / innerHeight < 0.8
export const spelt = (tall: boolean) => (tall ? 'JÄMT\nLAND' : 'JÄMTLAND')
/** The same shots on a phone, which starts 4 degrees further round and from further away. `high` is `near` on a phone. */
export const seen = (tall: boolean, shots: (Shot & { high?: number })[]): Shot[] => shots.map(({ high, ...s }) => (tall ? { ...s, turn: (s.turn ?? 0) + 4, near: high ?? (s.near ?? 1) * 0.8 } : s))
/** The strokes of a letter, and apart from them the two dots of the Ä. */
export const dotted = (strokes: Stroke[]) => ({ lines: strokes.filter((s) => s.long > 0.2), dots: strokes.filter((s) => s.long <= 0.2) })
/** Along an arc from one point to another, `up` high in the middle. */
export const arch = (a: T.Vector3, b: T.Vector3, k: number, up: number, out = V()) => { out.lerpVectors(a, b, k); out.y += 4 * up * k * (1 - k); return out }
/** Clouds and cranes have the day off, and so has whatever comes into the box between these corners. */
export function clear({ root, target }: Stagehand, [x0, z0, x1, z1]: [number, number, number, number] = [0, 0, 0, 0], ...ids: string[]) {
  const mine = ids.map((id) => target(id)); for (const o of mine) away(root, o)
  for (const o of root.parent?.children ?? []) if (o !== root && o.userData.live && !mine.includes(o)) away(root, o, () => o.position.y > 3.3 || (o.position.x > x0 && o.position.x < x1 && o.position.z > z0 && o.position.z < z1 && Math.hypot(o.position.x, o.position.z) > 0.01))
}
// ---------- the county as an actor ----------
/** What a corner of the map belongs to: the land, a tree, something small like a house, or what never moves (roads, rails). */
const LAND = 0, OTHER = 4
export const TREE = 1, HOUSE = 3
interface Home { x: number; z: number; kind: number }
/** How high the uppermost of these triangles is. The land has a second, lower layer in some places. */
function skin(a: number[]) {
  const C = 0.3, W = 200, bins: number[][] = [], at = (v: number) => Math.floor(v / C) + W / 2
  for (let i = 0; i < a.length; i += 9) for (let u = at(Math.min(a[i], a[i + 3], a[i + 6])); u <= at(Math.max(a[i], a[i + 3], a[i + 6])); u++) for (let v = at(Math.min(a[i + 2], a[i + 5], a[i + 8])); v <= at(Math.max(a[i + 2], a[i + 5], a[i + 8])); v++) (bins[u * W + v] ??= []).push(i)
  return (x: number, z: number) => { let y = 0; for (const i of bins[at(x) * W + at(z)] ?? []) { const ax = a[i], az = a[i + 2], bx = a[i + 3], bz = a[i + 5], cx = a[i + 6], cz = a[i + 8], d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz), u = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / d, v = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / d; if (u > -1e-4 && v > -1e-4 && u + v < 1.0001) y = Math.max(y, u * a[i + 1] + v * a[i + 4] + (1 - u - v) * a[i + 7]) } return y }
}
/** The map has been melted into one mesh. This finds the land, the trees and the houses in it again: `ground` is exactly what you see, `homes` is where every tree and farm stands. */
export function county({ kit, root }: Pick<Stagehand, 'kit' | 'root'>) {
  const world = root.parent!, all: T.Mesh[] = [], panes: T.Mesh[] = []
  const visit = (o: T.Object3D) => { if (o === root) return; if (o instanceof T.Mesh && !(o instanceof T.InstancedMesh)) { const m = o.material; if (m === paint || (m instanceof T.MeshStandardMaterial && m.vertexColors)) all.push(o); else if (m === kit.window || m === kit.windowOff) panes.push(o) } o.children.forEach(visit) }
  visit(world)
  const size = (m: T.Mesh) => m.geometry.attributes.position.count, map = all.filter((m) => m.parent === world && m.material === paint).sort((a, b) => size(b) - size(a))[0], own = panes.filter((m) => m.parent === world)
  // A new thing begins where the index never looks back again. The longest run of loose triangles is the land, with the roads laid over it.
  const parts = (g: T.BufferGeometry) => { const ix = g.index!.array, n = ix.length, least = new Uint32Array(n + 1); least[n] = 4e9; for (let i = n - 1; i >= 0; i--) least[i] = Math.min(least[i + 1], ix[i]); const out: [number, number][] = []; let from = 0, top = 0; for (let i = 0; i < n; i += 3) { if (i && least[i] > top) { out.push([from, top]); from = least[i] } top = Math.max(top, ix[i], ix[i + 1], ix[i + 2]) } out.push([from, top]); return out }
  const g = map.geometry, pos = g.attributes.position, col = g.attributes.color, list = parts(g), run = { a: 0, b: -1 }; for (let i = 0, from = 0; i <= list.length; i++) if (i === list.length || list[i][1] - list[i][0] !== 2) { if (i - from > run.b - run.a + 1) { run.a = from; run.b = i - 1 } from = i + 1 }
  const c = new T.Color(), like = (v: number, hexes: string[]) => hexes.some((h) => { c.set(h); return Math.abs(col.getX(v) - c.r) + Math.abs(col.getY(v) - c.g) + Math.abs(col.getZ(v) - c.b) < 0.02 }), WAYS = ['#5a4a40', '#4c4650', '#f2efe6', '#fff3d6'], WOOD = ['#2a5a45', '#254f3c', '#336449', '#6b4a35', '#f2efe6', '#e8b52f', '#f0c443', '#d99a2b', '#e3c14e', '#c9b04a']
  // Whatever touches belongs together: a farm with its barn, a tree with its trunk.
  const n = list.length, box = new Float32Array(n * 6), up = Int32Array.from({ length: n }, (_, i) => i), top = (i: number): number => { while (up[i] !== i) i = up[i] = up[up[i]]; return i }, cells = new Map<number, number[]>(), home = new Float32Array(pos.count * 4), tri: number[] = [], kind = new Uint8Array(n)
  list.forEach(([a, b], i) => { const o = i * 6; box.set([1e9, 1e9, 1e9, -1e9, -1e9, -1e9], o); for (let v = a; v <= b; v++) for (let k = 0; k < 3; k++) { const q = pos.getComponent(v, k); if (q < box[o + k]) box[o + k] = q; if (q > box[o + 3 + k]) box[o + 3 + k] = q }
    kind[i] = i >= run.a && i <= run.b ? LAND : b - a === 2 && like(a, WAYS) ? OTHER : Math.max(box[o + 3] - box[o], box[o + 5] - box[o + 2]) > 1.3 ? OTHER : like(a, WOOD) ? TREE : HOUSE; if (kind[i] === LAND) { for (let v = a; v <= b; v++) tri.push(pos.getX(v), pos.getY(v), pos.getZ(v)); return } if (kind[i] === OTHER) return
    for (let x = Math.floor(box[o] / 0.5); x <= box[o + 3] / 0.5; x++) for (let z = Math.floor(box[o + 2] / 0.5); z <= box[o + 5] / 0.5; z++) { const key = x * 4096 + z, l = cells.get(key) ?? []; if (!l.length) cells.set(key, l); for (const j of l) if (kind[j] === kind[i] && [0, 1, 2].every((k) => box[o + k] < box[j * 6 + 3 + k] + 0.004 && box[j * 6 + k] < box[o + 3 + k] + 0.004)) up[top(i)] = top(j); l.push(i) } })
  const whole = new Map<number, number[]>(); list.forEach((_, i) => { if (kind[i] === LAND || kind[i] === OTHER) return; const r = top(i), w = whole.get(r) ?? [1e9, 1e9, -1e9, -1e9]; whole.set(r, [Math.min(w[0], box[i * 6]), Math.min(w[1], box[i * 6 + 2]), Math.max(w[2], box[i * 6 + 3]), Math.max(w[3], box[i * 6 + 5])]) })
  const homes: Home[] = [], at = new Map<number, Home>(); for (const [r, [x0, z0, x1, z1]] of whole) { const h = { x: (x0 + x1) / 2, z: (z0 + z1) / 2, kind: kind[r] === HOUSE && Math.max(x1 - x0, z1 - z0) > 2.2 ? OTHER : kind[r] }; at.set(r, h); homes.push(h) }
  list.forEach(([a, b], i) => { const h = kind[i] === LAND || kind[i] === OTHER ? { x: (box[i * 6] + box[i * 6 + 3]) / 2, z: (box[i * 6 + 2] + box[i * 6 + 5]) / 2, kind: kind[i] } : at.get(top(i))!; for (let v = a; v <= b; v++) home.set([h.x, h.z, h.kind, -1], v * 4) })
  const stands = homes.filter((h) => h.kind === HOUSE), near = (x: number, z: number) => stands.reduce((a, b) => (Math.hypot(b.x - x, b.z - z) < Math.hypot(a.x - x, a.z - z) ? b : a), stands[0])
  for (const m of own) { const p = m.geometry.attributes.position, h4 = new Float32Array(p.count * 4); for (const [a, b] of parts(m.geometry)) { const x = (p.getX(a) + p.getX(b)) / 2, z = (p.getZ(a) + p.getZ(b)) / 2, h = near(x, z), mine = h && Math.hypot(h.x - x, h.z - z) < 0.6; for (let v = a; v <= b; v++) h4.set(mine ? [h.x, h.z, HOUSE, -1] : [x, z, OTHER, -1], v * 4) } m.geometry.setAttribute('home', new T.BufferAttribute(h4, 4)) }
  g.setAttribute('home', new T.BufferAttribute(home, 4))
  const ground = skin(tri)
  /** Whatever stands where `when` gives a number gets that number, for the shader. */
  const aside = (when: (x: number, z: number, kind: number) => number) => { for (const m of [map, ...own]) { const h = m.geometry.attributes.home as T.BufferAttribute; let hx = NaN, hz = NaN, hk = -1, w = -1; for (let v = 0; v < h.count; v++) { const x = h.getX(v), z = h.getY(v), k = h.getZ(v); if (k === LAND || k === OTHER) { h.setW(v, -1); continue } if (x !== hx || z !== hz || k !== hk) { hx = x; hz = z; hk = k; w = when(x, z, k) } h.setW(v, w) } h.needsUpdate = true } }
  /** The same ground when every corner of it has moved by `lift`: what you see, and stand on, after the shader has done so. */
  const moved = (lift: (x: number, z: number) => number) => { const t = tri.slice(); for (let i = 0; i < t.length; i += 3) t[i + 1] += lift(t[i], t[i + 2]); return skin(t) }
  return { map, all, panes, own, ground, moved, homes, aside }
}
type County = ReturnType<typeof county>

/** While the show is on, everything painted on the map also goes through this: `w` is where it is and `home` what it belongs to (x, z, kind, what `aside` said). `shape` may move `w`, `color` may change `c` and add `glow`, and `lamp` does the same for the windows. */
export function repaint({ root }: Stagehand, { map, all, panes, own }: County, key: string, uniforms: Record<string, T.IUniform>, { head = '', shape = '', color = '', lamp = '' }: { head?: string; shape?: string; color?: string; lamp?: string }) {
  const hook = (m: T.Material, body: string, has: boolean, id: string) => {
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, uniforms)
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${has ? 'attribute vec4 home;' : 'const vec4 home=vec4(0.,0.,5.,-1.);'}varying vec3 vW;varying vec4 vHome;\n${NOISE}${head}`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>\nvec3 w=(modelMatrix*vec4(position,1.)).xyz,w0=w;vHome=home;{${shape}}vW=w;transformed+=(inverse(modelMatrix)*vec4(w-w0,0.)).xyz;`)
      if (body) s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW;varying vec4 vHome;\n${NOISE}${head}`)
        .replace('#include <color_fragment>', `#include <color_fragment>\nvec3 w=vW,c=diffuseColor.rgb,glow=vec3(0.);vec4 home=vec4(vHome.xy,floor(vHome.z+.5),vHome.w);{${body}}diffuseColor.rgb=c;`).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=glow;')
    }
    m.customProgramCacheKey = () => key + id + has; return m
  }
  const kinds = [true, false].map((has) => ({ skin: hook(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.86 }), color || 'c=c;', has, 'skin'), pane: hook(new T.MeshStandardMaterial({ color: '#5d7389', roughness: 0.35 }), lamp || 'c=c;', has, 'pane'), depth: hook(new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking }), '', has, 'depth') }))
  const swap = (m: T.Mesh, mine: T.Material, depth: T.Material) => {
    let was = m.material; Object.defineProperty(m, 'material', { configurable: true, get: () => (root.visible ? mine : was), set: (v) => { was = v } })
    if (shape) Object.defineProperty(m, 'customDepthMaterial', { configurable: true, get: () => (root.visible ? depth : undefined), set: () => {} })
  }
  for (const m of all) { const k = kinds[m === map ? 0 : 1]; swap(m, k.skin, k.depth) }
  for (const m of lamp ? panes : own) { const k = kinds[own.includes(m) ? 0 : 1]; swap(m, k.pane, k.depth) }
}
const NOISE = 'float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}vec2 uvOf(vec2 a){return a*vec2(1./40.,1./46.)+.5;}vec2 rd(sampler2D m,vec4 b,vec2 p){vec2 u=(p-b.xy)/b.zw;return u.x<0.||u.y<0.||u.x>1.||u.y>1.?vec2(9.,0.):texture2D(m,u).rg;}\n'
/** A picture of the whole map for a shader: read it at `uvOf(w.xz)`. */
function chart(value: (x: number, z: number) => number, wide = 480, deep = 552) {
  const data = new Uint8Array(wide * deep); for (let j = 0; j < deep; j++) for (let i = 0; i < wide; i++) data[j * wide + i] = Math.round(255 * Math.min(1, Math.max(0, value(((i + 0.5) / wide - 0.5) * 40, ((j + 0.5) / deep - 0.5) * 46))))
  const t = new T.DataTexture(data, wide, deep, T.RedFormat); t.magFilter = t.minFilter = T.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; return t
}
/** A line through many spots [x, z, when], as a picture for the shader: `rd(map, box, w.xz)` is how far it is to the line (up to `R`, in units) and when the pen came by. */
export function trace(spots: [x: number, z: number, at: number][], R = 0.75, fine = 36) {
  const xs = spots.map((s) => s[0]), zs = spots.map((s) => s[1]), x0 = Math.min(...xs) - R - 0.1, z0 = Math.min(...zs) - R - 0.1, W = Math.max(...xs) + R + 0.1 - x0, H = Math.max(...zs) + R + 0.1 - z0, w = Math.ceil(W * fine), h = Math.ceil(H * fine), far = new Float32Array(w * h).fill(R), when = new Float32Array(w * h), r = R * fine
  for (const [x, z, at] of spots) { const px = (x - x0) * fine - 0.5, pz = (z - z0) * fine - 0.5; for (let v = Math.max(0, Math.ceil(pz - r)); v <= Math.min(h - 1, pz + r); v++) for (let u = Math.max(0, Math.ceil(px - r)); u <= Math.min(w - 1, px + r); u++) { const d = Math.hypot(u - px, v - pz) / fine, q = v * w + u; if (d < far[q]) { far[q] = d; when[q] = at } } }
  const data = new Uint16Array(w * h * 2); for (let i = 0; i < w * h; i++) { data[i * 2] = T.DataUtils.toHalfFloat(far[i]); data[i * 2 + 1] = T.DataUtils.toHalfFloat(when[i]) }
  const map = new T.DataTexture(data, w, h, T.RGFormat, T.HalfFloatType); map.minFilter = map.magFilter = T.LinearFilter; map.needsUpdate = true
  return { map: { value: map }, box: { value: new T.Vector4(x0, z0, w / fine, h / fine) }, near(x: number, z: number) { const u = Math.round((x - x0) * fine - 0.5), v = Math.round((z - z0) * fine - 0.5); return u < 0 || v < 0 || u >= w || v >= h ? R : far[v * w + u] } }
}
/** Lays a softer bed under a name on the hills: `bed` is how much every spot rises or sinks (for the shader: `(texture2D(bed,uvOf(p)).r-.5)*2.`), `floor` what to stand on afterwards. Rivers and lakes stay as they are, and so do their banks. */
export function bedding({ ground, moved }: County, near: (x: number, z: number) => number, much = 0.8, inner = 0.3, outer = 0.7) {
  const land = survey(), streams = land.ways.filter((w) => w.kind === 'river'), bank = (x: number, z: number) => { let d = 9; for (const w of streams) for (let i = 0; i < w.pts.length; i += 2) d = Math.min(d, Math.hypot(x - w.pts[i].x, z - w.pts[i].z)); return Math.min(d - 0.05, land.near(x, z, 0.5)?.d ?? 9) }
  const calm = (x: number, z: number) => { let sum = 0; for (let i = 0; i < 12; i++) sum += Math.max(0, ground(x + Math.cos(i * 2.4) * 0.3 * Math.sqrt(i), z + Math.sin(i * 2.4) * 0.3 * Math.sqrt(i))); return sum / 12 }
  const lift = (x: number, z: number) => { const far = near(x, z); if (far >= outer) return 0; const k = Math.min(1, (outer - far) / (outer - inner)), y = ground(x, z); return y < 0.03 ? 0 : much * k * k * (3 - 2 * k) * (calm(x, z) - y) * ramp(bank(x, z), 0.08, 0.45) }
  const top = moved(lift)
  return { bed: { value: chart((x, z) => 0.5 + lift(x, z) / 2) }, floor: (x: number, z: number) => Math.max(0.02, top(x, z)) }
}
