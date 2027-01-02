// What the celebrations of Östergötland share: the name with directions of its own, people with two arms, and the county itself as an actor: its ground can be painted, its trees and houses step aside, and its traffic waits.
import * as T from 'three'
import { paint } from '@/engine/bake'
import type { Kit } from '@/engine/kit'
import type { Stroke, spell } from '@/engine/letters'
import type { Stagehand } from '@/engine/party'
import { V, onLand } from '@/engine/stagecraft'
import { doll, limb } from '../shared'
import { ground, wooded } from './ground'

export const NAME = 'ÖSTERGÖTLAND'
/** The map opens at 5 degrees. */
const OPEN = 5, FINDS = ['berg', 'vadstena', 'brask', 'medevi', 'rok', 'football']
/** The name on a piece of the map that is seen from `yaw`. `on` goes `u` to the right of its middle and `v` towards the audience, in units. */
export function site(stage: Stagehand, { at, wide, yaw, level, own, word = NAME }: { at: [number, number]; wide: number; yaw: number; level?: number | ((x: number, z: number) => number); own?: Parameters<typeof spell>[2]; /** With a line break, if one line is too long for the place. */ word?: string }) {
  const land = ground(), rad = (yaw * Math.PI) / 180, c = Math.cos(rad), n = Math.sin(rad), floor = (x: number, z: number) => (typeof level === 'function' ? level(x, z) : (level ?? Math.max(land.floor(x, z), 0.05))), name = onLand(stage, word, floor, { at, wide, yaw, own })
  return {
    ...name, rad, turn: yaw - OPEN, floor, /** For somebody who looks along +z and goes this way in letters. */ face: (x: number, y: number) => rad + Math.atan2(x, -y), /** For something that points along +x. */ along: (x: number, y: number) => rad + Math.atan2(y, x),
    on(u: number, v: number, h = 0, out = V()) { out.set(at[0] + u * c + v * n, 0, at[1] - u * n + v * c); return out.setY(floor(out.x, out.z) + h) },
  }
}
export type Site = ReturnType<typeof site>
/** Part of a stroke, and it is a stroke again. */
export const piece = (s: Stroke, a: number, b: number): Stroke => ({ letter: s.letter, long: s.long * (b - a), at: (k) => s.at(a + (b - a) * k), way: (k) => s.way(a + (b - a) * k) })
export const letters = (all: Stroke[], from: number, to = from) => all.filter((s) => s.letter >= from && s.letter <= to)
/** The same strokes for `n` pairs of hands, who all have as much to do. */
export function share(all: Stroke[], n: number) {
  const sum = all.reduce((a, s) => a + s.long, 0), out: Stroke[][] = Array.from({ length: n }, () => []); let from = 0
  for (const s of all) { for (let i = 0; i < n; i++) { const a = Math.max(0, ((i * sum) / n - from) / s.long), b = Math.min(1, (((i + 1) * sum) / n - from) / s.long); if (b - a > 0.02) out[i].push(piece(s, a, b)) } from += s.long }
  return out
}
/** Somebody with two arms: 0 is the left one, 1 the right one. */
export function person(kit: Kit, p: T.Object3D, coat: string, look: Parameters<typeof doll>[3] = {}, size = 0.6) { const g = doll(kit, p, coat, look), arms = [-1, 1].map((s) => limb(kit, g, coat, s, 0.17, look.skin)); g.scale.setScalar(size); return { g, arms } }

// ---------- the county as an actor ----------
/** Out of sight during the show, whatever other shows want with the same thing. */
export function hide(root: T.Object3D, o: T.Object3D, when = () => true) {
  const old = Object.getOwnPropertyDescriptor(o, 'visible'); let own = o.visible
  Object.defineProperty(o, 'visible', { configurable: true, get: () => (old?.get ? old.get.call(o) : own) && !(root.visible && when()), set: (v: boolean) => { if (old?.set) old.set.call(o, v); else own = v } })
}
const spot = V()
/** Traffic, boats and combines are out of sight as long as they are where `where` says so, and whatever flies always is. Their places are only known once the map runs, so ask in play(). True when it is done. */
export function quiet(stage: Stagehand, where: (x: number, z: number) => boolean) {
  const { root } = stage, stay = new Set(FINDS.map((k) => stage.target(k))), all = (root.parent?.children ?? []).filter((o) => o !== root && o.userData.live && !stay.has(o))
  for (const o of all) hide(root, o, () => { spot.setFromMatrixPosition(o.matrixWorld); return spot.y > 1.05 || (spot.x > 9 && spot.z < -11.5) || where(spot.x, spot.z) })
  return all.length > 0
}
/** A colour for a shader. */
export const glsl = (hex: string) => { const c = new T.Color(hex); return `vec3(${[c.r, c.g, c.b].map((v) => v.toFixed(3)).join()})` }
const NOISE = 'float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}'

/** What a corner of the map belongs to: the ground, a tree or a house, or a road or anything else that stays. */
const GROUND = 0, THING = 1, OTHER = 4
/** The map has been melted into one mesh. This finds the ground in it again, and every tree and house. */
export function county({ kit, root }: Pick<Stagehand, 'kit' | 'root'>) {
  const land = ground(), meshes = root.parent!.children.filter((o): o is T.Mesh => o instanceof T.Mesh && !(o instanceof T.InstancedMesh)), size = (m: T.Mesh) => m.geometry.attributes.position.count
  const map = meshes.filter((m) => m.material === paint).sort((a, b) => size(b) - size(a))[0], panes = meshes.filter((m) => m.material === kit.window || m.material === kit.windowOff)
  if (map.geometry.attributes.home) return { map, panes }
  // A new piece begins where the index never looks back again. The longest run of loose triangles is the ground.
  const parts = (g: T.BufferGeometry) => { const ix = g.index!.array, n = ix.length, least = new Uint32Array(n + 1); least[n] = 1e9; for (let i = n - 1; i >= 0; i--) least[i] = Math.min(least[i + 1], ix[i]); const out: [number, number][] = []; let from = 0, top = 0; for (let i = 0; i < n; i += 3) { if (i && least[i] > top) { out.push([from, top]); from = least[i] } top = Math.max(top, ix[i], ix[i + 1], ix[i + 2]) } out.push([from, top]); return out }
  const pos = map.geometry.attributes.position, list = parts(map.geometry), home = new Float32Array(pos.count * 3); let soil = [0, -1], from = 0
  list.forEach(([a, b], i) => { if (b - a !== 2) from = i + 1; else if (i - from > soil[1] - soil[0]) soil = [from, i] })
  // Pieces that follow each other and stand together are one thing.
  type Thing = { x: number; z: number; low: number; high: number; of: [number, number][] }
  const things: Thing[] = [], p = V(); let last: Thing | undefined
  const mark = ([a, b]: [number, number], x: number, z: number, kind: number) => { for (let v = a; v <= b; v++) home.set([x, z, kind], v * 3) }
  list.forEach(([a, b], i) => {
    if (i >= soil[0] && i <= soil[1]) return mark([a, b], 0, 0, GROUND)
    const box = new T.Box3(); for (let v = a; v <= b; v++) box.expandByPoint(p.fromBufferAttribute(pos, v)); const x = (box.min.x + box.max.x) / 2, z = (box.min.z + box.max.z) / 2
    if (Math.max(box.max.x - box.min.x, box.max.z - box.min.z) > 0.8 || land.clear(x, z) < 0.05) return mark([a, b], x, z, OTHER)
    const h = land.homes.find((o) => Math.hypot(o.x - x, o.z - z) < 0.285), X = h?.x ?? x, Z = h?.z ?? z
    if (!last || Math.hypot(last.x - X, last.z - Z) > (h ? 0.01 : 0.52)) things.push((last = { x: X, z: Z, low: 9, high: -9, of: [] }))
    last.of.push([a, b]); last.low = Math.min(last.low, box.min.y); last.high = Math.max(last.high, box.max.y)
  })
  for (const t of things) for (const o of t.of) mark(o, t.x, t.z, t.high - t.low > 0.05 ? THING : OTHER)
  const stands = things.filter((t) => t.high - t.low > 0.05), near = (x: number, z: number) => stands.reduce((a, b) => (Math.hypot(b.x - x, b.z - z) < Math.hypot(a.x - x, a.z - z) ? b : a))
  map.geometry.setAttribute('home', new T.BufferAttribute(home, 3))
  for (const m of panes) { const q = m.geometry.attributes.position, h = new Float32Array(q.count * 3); for (const [a, b] of parts(m.geometry)) { const t = near((q.getX(a) + q.getX(b)) / 2, (q.getZ(a) + q.getZ(b)) / 2); for (let v = a; v <= b; v++) h.set([t.x, t.z, THING], v * 3) } m.geometry.setAttribute('home', new T.BufferAttribute(h, 3)) }
  return { map, panes }
}
/** While the show is on, the map also goes through this. `now` in the shader is the clock and `there` how much of the show is on. `color` may change the colour `c` of the ground at `w`, and add `glow`. Whatever stands where `aside` gives a number goes into the ground at that second, and stays if that is below zero. */
export function repaint(stage: Stagehand, key: string, { uniforms = {}, head = '', color = '', aside }: { uniforms?: Record<string, T.IUniform>; head?: string; color?: string; aside(x: number, z: number): number }) {
  const { kit, root } = stage, { map, panes } = county(stage), id = `leave_${key}`, u = { now: { value: 0 }, there: { value: 0 }, ...uniforms }
  for (const m of [map, ...panes]) { const h = m.geometry.attributes.home, out = new Float32Array(h.count).fill(-1); let x = 99, z = 99, w = -1; for (let v = 0; v < h.count; v++) if (h.getZ(v) === THING) { if (h.getX(v) !== x || h.getY(v) !== z) w = aside((x = h.getX(v)), (z = h.getY(v))); out[v] = w } m.geometry.setAttribute(id, new T.BufferAttribute(out, 1)) }
  const hook = (m: T.Material, body: string, what: string) => {
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u)
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec3 home;attribute float ${id};varying vec3 vW;varying float vKind;uniform float now,there;`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>\nvW=position;vKind=home.z;if(${id}>=0.)transformed.y-=1.6*there*smoothstep(${id}-.45,${id},now);`)
      if (body) s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW;varying float vKind;uniform float now,there;\n${NOISE}${head}`)
        .replace('#include <color_fragment>', `#include <color_fragment>\nvec3 glow=vec3(0.);if(vKind<.5){vec3 w=vW,c=diffuseColor.rgb;${body}diffuseColor.rgb=c;}`).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=glow;')
    }
    m.customProgramCacheKey = () => `ostergotland ${key} ${what}`; return m
  }
  const lamp = (m: T.MeshStandardMaterial) => Object.defineProperty(m.clone(), 'emissiveIntensity', { get: () => m.emissiveIntensity, set: () => {} }) // It still lights up in the evening.
  const skin = hook(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.86 }), color, 'skin'), pane = [kit.window, kit.windowOff].map((m) => hook(lamp(m as T.MeshStandardMaterial), '', 'pane')), depth = hook(new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking }), '', 'depth')
  const swap = (m: T.Mesh, mine: T.Material) => {
    const old = Object.getOwnPropertyDescriptor(m, 'material')!, deep = Object.getOwnPropertyDescriptor(m, 'customDepthMaterial'); let was = m.material
    Object.defineProperty(m, 'material', { configurable: true, get: () => (root.visible ? mine : old.get ? old.get.call(m) : was), set: (v) => { if (old.set) old.set.call(m, v); else was = v } })
    Object.defineProperty(m, 'customDepthMaterial', { configurable: true, get: () => (root.visible ? depth : deep?.get?.call(m)), set: () => {} })
  }
  for (const m of panes) swap(m, pane[m.material === kit.window ? 0 : 1]); swap(map, skin)
  return u
}
export interface Dot { x: number; z: number; /** Two numbers that the shader gets to know there: when it is written, say. */ a: number; b?: number }
/** The strokes as dots on the map. `at` gives the numbers for a part `k` of stroke `i`. */
export const trace = (strokes: Stroke[], put: (x: number, y: number) => T.Vector3, at: (i: number, k: number) => [a: number, b?: number]): Dot[] => strokes.flatMap((s, i) => { const n = Math.max(2, Math.ceil(s.long / 0.018)); return Array.from({ length: n + 1 }, (_, k) => { const v = s.at(k / n), p = put(v.x, v.y), [a, b = 0] = at(i, k / n); return { x: p.x, z: p.z, a, b } }) })
/** Dots as a picture for the shader: `ink(w)` is how far it is to the nearest one, and its two numbers. For lines on the ground itself, that no hill and no road can get in front of. */
export function etch(name: string, dots: Dot[], R = 0.3, fine = 64) {
  const e = R + 0.1, x0 = Math.min(...dots.map((d) => d.x)) - e, z0 = Math.min(...dots.map((d) => d.z)) - e, wide = Math.max(...dots.map((d) => d.x)) + e - x0, deep = Math.max(...dots.map((d) => d.z)) + e - z0, w = Math.round(wide * fine), h = Math.round(deep * fine), far = new Float32Array(w * h).fill(R), data = new Uint16Array(w * h * 4), half = T.DataUtils.toHalfFloat, r = R * fine
  for (const d of dots) { const x = (d.x - x0) * fine - 0.5, y = (d.z - z0) * fine - 0.5, a = half(d.a), b = half(d.b ?? 0); for (let v = Math.ceil(y - r); v <= y + r; v++) for (let u = Math.ceil(x - r); u <= x + r; u++) { const q = v * w + u, k = Math.hypot(u - x, v - y) / fine; if (k < far[q]) { far[q] = k; data[q * 4 + 1] = a; data[q * 4 + 2] = b } } }
  for (let i = 0; i < w * h; i++) data[i * 4] = half(far[i])
  const map = new T.DataTexture(data, w, h, T.RGBAFormat, T.HalfFloatType); map.minFilter = map.magFilter = T.LinearFilter; map.needsUpdate = true
  return { uniforms: { [name]: { value: map } }, head: `uniform sampler2D ${name};vec3 ink_${name}(vec3 w){return texture2D(${name},(w.xz-vec2(${x0.toFixed(4)},${z0.toFixed(4)}))/vec2(${(w / fine).toFixed(4)},${(h / fine).toFixed(4)})).rgb;}\n` }
}
/** A picture of the whole map for a shader: read it at `w.xz/40.+.5`. */
export function chart(value: (x: number, z: number) => number, wide = 320) {
  const data = new Uint8Array(wide * wide); for (let j = 0; j < wide; j++) for (let i = 0; i < wide; i++) data[j * wide + i] = Math.round(255 * Math.min(1, Math.max(0, value(((i + 0.5) / wide - 0.5) * 40, ((j + 0.5) / wide - 0.5) * 40))))
  const t = new T.DataTexture(data, wide, wide, T.RedFormat); t.magFilter = t.minFilter = T.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; return t
}
/** Where the plain is, from 0 to 1: the county's own ground without its forests. */
export const plain = () => chart((x, z) => { const l = ground(); let s = 0; for (let i = 0; i < 9; i++) { const a = x + 0.2 * ((i % 3) - 1), b = z + 0.2 * (Math.floor(i / 3) - 1); s += l.own(a, b) && !wooded(a, b, l.metres(a, b)) && l.metres(a, b) > 2 ? 1 : 0 } return s / 9 })
/** The ground with the roads, rails, rivers and lakes on it, for whoever crosses the county. */
export const over = () => { const { floor, ways, near } = ground(), pts = ways.flatMap((w) => w.pts.map((p) => ({ x: p.x, z: p.z, y: p.y + (w.kind === 'river' ? 0.04 : 0.05), r: w.wide / 2 + 0.05 }))); return (x: number, z: number) => { let y = Math.max(0.03, floor(x, z), near(x, z, 0.03)?.l.y ?? 0); for (const p of pts) if (Math.abs(p.x - x) < p.r && Math.abs(p.z - z) < p.r) y = Math.max(y, p.y); return y } }
/** How far a spot is from these dots, under `r` or 9, and the first number of the nearest one. */
export const reach = (dots: Dot[], r = 0.7) => { const few = dots.filter((_, i) => i % 4 === 0); return (x: number, z: number) => { let far = 9, a = -1; for (const d of few) if (Math.abs(d.x - x) < r && Math.abs(d.z - z) < r) { const e = Math.hypot(d.x - x, d.z - z); if (e < far) { far = e; a = d.a } } return { far, a } } }
export { V }
/** When something gets to a part `k` of its way, if `run(t)` says how far it is between `a` and `b`. */
export const moment = (run: (t: number) => number, a: number, b: number) => (k: number) => { let lo = a, hi = b; for (let i = 0; i < 14; i++) { const m = (lo + hi) / 2; if (run(m) < k) lo = m; else hi = m } return hi }
