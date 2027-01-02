// What the celebrations of Kronoberg share: people with arms, a clear view, and the county itself as an actor. Its forest, houses and fields can change colour, lie down or step aside.
import * as T from 'three'
import { dice } from '@/engine/ease'
import type { Kit } from '@/engine/kit'
import { arc, type spell, type Stroke } from '@/engine/letters'
import type { Stagehand } from '@/engine/party'
import { V, away } from '@/engine/stagecraft'
import { doll, limb } from '../shared'
import { ground } from './ground'

export const NAME = 'KRONOBERG', YAW = -16, UP = V(0, 1, 0)
export type P3 = [number, number, number]
type Has = Pick<Stagehand, 'root'>
/** What to turn the camera by to look from `yaw`. */
export const from = (yaw: number) => yaw - YAW
/** The shower, the rainbow, the clouds and everything that drives are off. What belongs to a sight stays. */
export function hush({ root }: Has) {
  const land = ground(), spots = (['vaxjo', 'thor', 'glass', 'flatpack', 'singer', 'cake'] as const).map((k) => land.spot(k))
  for (const o of root.parent?.children ?? []) if (o !== root && o.userData.live && !spots.some((s) => Math.hypot(o.position.x - s.x, o.position.z - s.z) < s.r)) away(root, o)
}
export function folk(kit: Kit, p: T.Object3D, coat: string, look: Parameters<typeof doll>[3] = {}, size = 0.7) { const g = doll(kit, p, coat, look), arms = [-1, 1].map((s) => limb(kit, g, coat, s, 0.17, look.skin)); g.scale.setScalar(size); return { g, arms } }

/** What a corner of the map belongs to. */
export const GROUND = 0, LEAF = 1, PINE = 2, BLOOM = 3, HOUSE = 4, OTHER = 5
interface Actor { meshes: T.Mesh[]; /** Where every tree and house stands. */ things: { x: number; z: number; kind: number }[] }
const known = new WeakMap<T.Object3D, Actor>()
/** The map has been melted into one mesh. This finds every tree and house in it again: the attribute `home` is x, z, kind and how high it stands. */
export function county({ root }: Has): Actor {
  const world = root.parent!, was = known.get(world); if (was) return was
  const land = ground(), c = new T.Color(), things: Actor['things'] = [], meshes: T.Mesh[] = [], TRUNKS: [string, number][] = [['#6b4a35', PINE], ['#f4f1e8', LEAF], ['#8a7a68', LEAF], ['#7a6250', BLOOM]]
  for (const o of world.children) {
    if (!(o instanceof T.Mesh) || o instanceof T.InstancedMesh || !o.geometry.index || !(o.material instanceof T.MeshStandardMaterial)) continue
    const g = o.geometry as T.BufferGeometry, ix = g.index!.array, n = ix.length, pos = g.attributes.position, col = g.attributes.color, home = new Float32Array(pos.count * 4)
    // A new part begins where the index never looks back again.
    const least = new Uint32Array(n + 1); least[n] = 4e9; for (let i = n - 1; i >= 0; i--) least[i] = Math.min(least[i + 1], ix[i])
    const list: [number, number][] = []; let start = 0, top = 0; for (let i = 0; i < n; i += 3) { if (i && least[i] > top) { list.push([start, top]); start = least[i] } top = Math.max(top, ix[i], ix[i + 1], ix[i + 2]) } list.push([start, top])
    const like = (v: number, hex: string) => { c.set(hex); return Math.abs(col.getX(v) - c.r) + Math.abs(col.getY(v) - c.g) + Math.abs(col.getZ(v) - c.b) < 0.01 }
    let last = { x: 1e9, z: 1e9, kind: OTHER, r: 0 }
    for (const [a, b] of list) {
      let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, off = 0; for (let v = a; v <= b; v++) { const x = pos.getX(v), z = pos.getZ(v); x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); if (b - a === 2) off = Math.max(off, Math.abs(pos.getY(v) - land.floor(x, z))) }
      const x = (x0 + x1) / 2, z = (z0 + z1) / 2, wide = Math.max(x1 - x0, z1 - z0), house = land.homes.find((h) => Math.hypot(h.x - x, h.z - z) < 0.27), trunk = col && b - a > 12 && wide < 0.075 ? TRUNKS.find(([hex]) => like(a, hex)) : undefined
      let h: { x: number; z: number; kind: number }
      if (b - a === 2 && off < 0.05) h = { x, z, kind: GROUND }
      else if (wide > 0.85) h = { x, z, kind: OTHER }
      else if (trunk && !house) { last = { x, z, kind: trunk[1], r: 0.19 }; things.push(last); h = last }
      else if (last.r === 0.19 && Math.hypot(last.x - x, last.z - z) < last.r) h = last
      else if (house) h = { x: house.x, z: house.z, kind: HOUSE }
      else { if (last.r !== 0.6 || Math.hypot(last.x - x, last.z - z) > last.r) last = { x, z, kind: OTHER, r: 0.6 }; h = last }
      const y = h.kind === GROUND || wide > 0.85 ? -9 : land.floor(h.x, h.z); for (let v = a; v <= b; v++) home.set([h.x, h.z, h.kind, y], v * 4)
    }
    g.setAttribute('home', new T.BufferAttribute(home, 4)); meshes.push(o)
  }
  for (const { x, z } of land.homes) things.push({ x, z, kind: HOUSE })
  const made = { meshes, things }; known.set(world, made); return made
}
/** While the show is on, everything on the map also goes through this shader. `gone` is a number for each thing (a tree with all its branches), or -1; `w` is where the corner is and `home` what it belongs to. `shape` may move `w`, and `color` may change `c` and add `glow`. Without a `shape`, what has a `gone` sinks into the ground at that second. */
export function repaint(stage: Has, key: string, uniforms: Record<string, T.IUniform>, gone: (x: number, z: number, kind: number) => number, { head = '', shape = '', color = '' }: { head?: string; shape?: string; color?: string } = {}) {
  const { root } = stage, name = `gone_${key}`, seen = new Map<string, number>()
  for (const m of county(stage).meshes) {
    const h = m.geometry.attributes.home, out = new Float32Array(h.count).fill(-1)
    for (let v = 0; v < h.count; v++) { if (h.getW(v) < -8) continue; const id = `${h.getX(v)},${h.getY(v)}`; let k = seen.get(id); if (k === undefined) seen.set(id, (k = gone(h.getX(v), h.getY(v), h.getZ(v)))); out[v] = k }
    m.geometry.setAttribute(name, new T.BufferAttribute(out, 1))
    const plain = m.material as T.MeshStandardMaterial, hook = (mat: T.Material, before?: T.Material) => {
      mat.onBeforeCompile = (s, r) => {
        before?.onBeforeCompile(s, r); Object.assign(s.uniforms, uniforms)
        s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec4 home;attribute float ${name};varying vec3 vW;varying vec4 vHome;\n${head}`)
          .replace('#include <begin_vertex>', `#include <begin_vertex>\nvec3 w=position,w0=w;float gone=${name};vHome=home;{${shape || 'if(gone>=0.){float k=smoothstep(gone,gone+.5,now);w=mix(w,vec3(home.x,home.w-.1,home.y),k);}'}}vW=w;transformed+=w-w0;`)
        if (before && color && !plain.userData.water) s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW;varying vec4 vHome;\n${head}`)
          .replace('#include <color_fragment>', `#include <color_fragment>\nvec3 w=vW,c=diffuseColor.rgb,glow=vec3(0.);vec4 home=vec4(vHome.xy,floor(vHome.z+.5),vHome.w);{${color}}diffuseColor.rgb=c;`).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=glow;')
      }
      mat.customProgramCacheKey = () => `${key}${before ? before.customProgramCacheKey() : 'depth'}`; return mat
    }
    const mine = hook(plain.clone(), plain) as T.MeshStandardMaterial, depth = hook(new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking })); let old: T.Material = plain, deep = m.customDepthMaterial
    Object.defineProperty(m, 'material', { configurable: true, get: () => { if (!root.visible) return old; if (plain.userData.day) { mine.color.copy(plain.color); mine.emissiveIntensity = plain.emissiveIntensity } return mine }, set: (v) => { old = v } })
    Object.defineProperty(m, 'customDepthMaterial', { configurable: true, get: () => (root.visible ? depth : deep), set: (v) => { deep = v } })
  }
}
/** For the head of a shader: reads a `chart` at a spot of the map. */
export const UV = 'vec2 uvOf(vec2 a){return a/42.+.5;}float grain(vec2 a){return fract(sin(dot(floor(a),vec2(12.99,78.23)))*43758.55);}'
/** A picture of the whole map for a shader, r g b a from 0 to 1. */
export function chart(value: (x: number, z: number) => [number, number, number, number], n = 420) {
  const data = new Uint8Array(n * n * 4); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) data.set(value(((i + 0.5) / n - 0.5) * 42, ((j + 0.5) / n - 0.5) * 42).map((v) => Math.round(255 * Math.min(1, Math.max(0, v)))), (j * n + i) * 4)
  const t = new T.DataTexture(data, n, n); t.magFilter = t.minFilter = T.LinearFilter; t.needsUpdate = true; return t
}
/** How far a spot is from the lines of a name on the land, how far the pen had come there, and in which letter. */
export function reachOf(strokes: Stroke[], starts: number[], put: (x: number, y: number) => T.Vector3) {
  const cell = 0.9, grid = new Map<number, number[][]>(), key = (x: number, z: number) => Math.floor(x / cell) * 1000 + Math.floor(z / cell)
  strokes.forEach((s, i) => { const n = Math.ceil(s.long / 0.03); for (let k = 0; k <= n; k++) { const a = s.at(k / n), p = put(a.x, a.y), id = key(p.x, p.z), d = [p.x, p.z, starts[i] + (k / n) * s.long, s.letter], l = grid.get(id); if (l) l.push(d); else grid.set(id, [d]) } })
  return (x: number, z: number) => { let far = cell, at = 0, letter = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const d of grid.get(key(x + a * cell, z + b * cell)) ?? []) { const e = Math.hypot(d[0] - x, d[1] - z); if (e < far) { far = e; at = d[2]; letter = d[3] } } return { far, at, letter } }
}
/** Would something here stand on a line of the name, or in front of it? `tall` is how far behind itself it hides the ground. */
export const inTheWay = (reach: (x: number, z: number) => { far: number }, x: number, z: number, r = 0.26, tall = 0.4) => reach(x, z).far < r || reach(x, z - tall / 2).far < r * 0.8 || reach(x, z - tall).far < r * 0.7
/** Over land and lakes: nobody gets wet, and a line does not dive into a pond. */
export const dry = () => { const land = ground(); return (x: number, z: number) => { const l = land.near(x, z, 0.12); return Math.max(land.floor(x, z), l ? l.l.y + 0.03 : -1) } }
/** The middle of a curve from one spot to another that stays out of the lakes, as far as there is one. */
export function around(a: T.Vector3, b: T.Vector3, i = 0) {
  const land = ground(), wet = (m: T.Vector3) => { let n = 0; for (let k = 1; k < 24; k++) { const u = k / 24, x = (1 - u) ** 2 * a.x + 2 * u * (1 - u) * m.x + u * u * b.x, z = (1 - u) ** 2 * a.z + 2 * u * (1 - u) * m.z + u * u * b.z; if (land.near(x, z, 0.06)) n++ } return n }; let best = V(), least = 99
  for (let k = 0; k < 26 && least; k++) { const r = (0.5 + k * 0.3) * (k % 2 ? 1 : -1), l = Math.hypot(b.x - a.x, b.z - a.z) || 1, s = r * (0.6 + 0.4 * dice(i, k)), m = V((a.x + b.x) / 2 - ((b.z - a.z) / l) * s, 0, (a.z + b.z) / 2 + ((b.x - a.x) / l) * s), n = wet(m); if (n < least) { least = n; best = m } }
  return best
}
/** A field of the county, the way ground.ts scatters them. For a shader. */
export const FARMED = 'float farmed(vec2 a){return smoothstep(.66,.8,sin(a.x*1.25+1.4*sin(a.y*.8))+sin(a.y*1.5-a.x*.55+1.));}'
/** Letters that grow out of their lowest corner, each new stroke out of an older one. */
export const GROWN: NonNullable<Parameters<typeof spell>[2]> = {
  K: [0.62, (p) => [p([0, 0], [0, 1]), p([0, 0.42], [0.57, 1]), p([0.2, 0.61], [0.62, 0])]],
  E: [0.55, (p) => [p([0.55, 0], [0, 0], [0, 1], [0.55, 1]), p([0, 0.52], [0.46, 0.52])]],
  R: [0.62, (p) => [arc(p([0, 0], [0, 1], [0.3, 1]), 0.3, 0.74, 0.29, 0.26, 90, -90).lineTo(0, 0.48) as T.Path, p([0.27, 0.48], [0.62, 0])]],
  G: [0.74, (p) => [arc(p([0.44, 0.46], [0.73, 0.46]), 0.38, 0.5, 0.38, 0.5, -35, -310)]],
}
/** Where a name lies: `put` stands on dry ground, `aim` is the same for the camera, with a height in units. */
export function lie(sheet: { size: number; put(x: number, y: number, z?: number, out?: T.Vector3): T.Vector3 }) { return { put: sheet.put, aim: (x: number, y: number, up = 0.3): P3 => { const p = sheet.put(x, y); return [p.x, p.y + up, p.z] } } }
export { V }
