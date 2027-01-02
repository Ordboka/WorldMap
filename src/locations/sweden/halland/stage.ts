// What the celebrations of Halland share: a floor turned to the audience (x to the right in the picture, z towards it), the name, and a clear view, and the county itself as an actor: its fields, trees and houses can change or step aside.
import * as T from 'three'
import { hop, lerp, part } from '@/engine/ease'
import type { Kit } from '@/engine/kit'
import type { spell, Stroke } from '@/engine/letters'
import type { Stagehand } from '@/engine/party'
import { V, away, onLand } from '@/engine/stagecraft'
import { FACE, ground } from './ground'

export const NAME = 'HALLAND'
export type Own = NonNullable<Parameters<typeof spell>[2]>
/** Everything of a show goes in `g`. `w` is where something in it is on the map. */
export function stand({ kit, root }: Stagehand) {
  const g = kit.live(root), a = FACE, c = Math.cos(a), s = Math.sin(a), land = ground(); g.rotation.y = a
  const w = (x: number, y: number, z: number) => V(x * c + z * s, y, -x * s + z * c)
  return { g, w, to: (x: number, y: number, z: number) => w(x, y, z).toArray() as [number, number, number], floor: (x: number, z: number) => Math.max(0.01, land.floor(x * c + z * s, -x * s + z * c)) }
}
export type Stand = ReturnType<typeof stand>
export const name = (stage: Stagehand, at: [number, number], wide: number, floor: (x: number, z: number) => number, own?: Own) => onLand(stage, NAME, floor, { at, wide, own })
/** Everyday life that would sail, drive or fly right through a show stays away: everything afloat, everything in the sky, and whatever `more` says. */
export function clear({ root }: Stagehand, more: (o: T.Object3D) => boolean = () => false) {
  const land = ground(), bath = land.spot('bath'), out = (o: T.Object3D) => { const { x, y, z } = o.position; return y > 0.95 || (y < 0.05 && land.height(x, z) <= 0 && Math.hypot(x - bath.x, z - bath.z) > 0.1) || more(o) }
  for (const o of root.parent?.children ?? []) if (o !== root && o.userData.live) away(root, o, () => out(o))
}
/** Walks from a to b and looks where it goes. True while it does. */
export function walk(o: T.Object3D, t: number, a: readonly [number, number], b: readonly [number, number], t0: number, t1: number, floor: (x: number, z: number) => number, step = 13, high = 0.035) {
  const k = part(t, t0, t1), on = k > 0 && k < 1, x = lerp(a[0], b[0], k), z = lerp(a[1], b[1], k)
  o.position.set(x, floor(x, z) + (on ? high * Math.abs(Math.sin(t * step)) : 0), z); if (on) o.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1])
  return on
}
/** From a to b through the air, `up` high in the middle. */
export const leap = (o: T.Object3D, k: number, a: T.Vector3, b: T.Vector3, up: number) => { o.position.lerpVectors(a, b, k); o.position.y += up * hop(k, 0, 1) }

/** A seal, nose along +x, `size` 1 is .8 long. `head` turns, `flap` claps the flippers. */
export function seal(kit: Kit, p: T.Object3D, color = '#6f7680', belly = '#a9adb2') {
  const g = kit.live(p); kit.ball(g, color, 0.26, -0.06, 0.12, 0, 0.12, 0.13); kit.ball(g, belly, 0.2, 0, 0.1, 0, 0.105, 0.125); kit.ball(g, color, 0.14, 0.12, 0.17, 0, 0.13, 0.115)
  for (const s of [-1, 1]) { const f = kit.ball(g, color, 0.09, -0.36, 0.06, s * 0.05, 0.018, 0.04); f.rotation.y = s * 0.35 }
  const head = kit.live(g, 0.2, 0.27, 0); kit.ball(head, color, 0.095, 0, 0, 0, 0.09, 0.088); kit.ball(head, belly, 0.05, 0.075, -0.02, 0, 0.038, 0.052); kit.ball(head, '#22222a', 0.017, 0.122, -0.006, 0)
  for (const s of [-1, 1]) { kit.ball(head, '#15151c', 0.02, 0.07, 0.028, s * 0.046); kit.ball(head, '#ffffff', 0.006, 0.086, 0.036, s * 0.049); for (const y of [-0.03, -0.02]) kit.rod(head, '#e8e8ea', [0.1, y, s * 0.03], [0.1, y - 0.012, s * 0.085], 0.0025) }
  const jaw = kit.live(head, 0.05, -0.045, 0); kit.ball(jaw, belly, 0.04, 0.02, 0, 0, 0.016, 0.034)
  const flap = [-1, 1].map((s) => { const f = kit.live(g, 0.12, 0.12, s * 0.1); kit.ball(f, color, 0.045, 0.02, -0.06, s * 0.03, 0.09, 0.018); return f })
  return { g, head, jaw, flap }
}
/** Every straight line a stroke of its own, for letters that are laid with something long: nothing lies across a corner. */
export const SPLIT: Own = {
  A: [0.7, (p) => [p([0, 0], [0.32, 0.96]), p([0.38, 0.96], [0.7, 0]), p([0.2, 0.3], [0.5, 0.3])]],
  L: [0.52, (p) => [p([0, 1.04], [0, -0.04]), p([0.08, 0], [0.56, 0])]],
  N: [0.66, (p) => [p([0, 0], [0, 1.03]), p([0.05, 0.9], [0.61, 0.1]), p([0.66, -0.03], [0.66, 1])]],
}

/** What a corner of the map belongs to. */
export const GROUND = 0, LEAF = 1, PINE = 2, HOUSE = 4, OTHER = 5
interface Actor { meshes: T.Mesh[]; /** Where every tree and house stands. */ things: { x: number; z: number; kind: number }[] }
const known = new WeakMap<T.Object3D, Actor>()
/** The map has been melted into one mesh. This finds every tree and house in it again: the attribute `home` is x, z, kind and how high it stands. */
export function county({ root }: Pick<Stagehand, 'root'>): Actor {
  const world = root.parent!, was = known.get(world); if (was) return was
  const land = ground(), c = new T.Color(), things: Actor['things'] = [], meshes: T.Mesh[] = [], TRUNKS: [string, number][] = [['#6b4a35', PINE], ['#b0714a', PINE], ['#8a8478', LEAF]]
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
      const x = (x0 + x1) / 2, z = (z0 + z1) / 2, wide = Math.max(x1 - x0, z1 - z0), house = land.homes.find((h) => Math.hypot(h.x - x, h.z - z) < 0.27), trunk = col && b - a > 12 && wide < 0.09 ? TRUNKS.find(([hex]) => like(a, hex)) : undefined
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
export function repaint(stage: Pick<Stagehand, 'root'>, key: string, uniforms: Record<string, T.IUniform>, gone: (x: number, z: number, kind: number) => number, { head = '', shape = '', color = '' }: { head?: string; shape?: string; color?: string } = {}) {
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
/** How far a spot is from the lines of a name on the land, how far the pen had come there, and in which letter. */
export function reachOf(strokes: Stroke[], starts: number[], put: (x: number, y: number) => T.Vector3) {
  const cell = 0.9, grid = new Map<number, number[][]>(), key = (x: number, z: number) => Math.floor(x / cell) * 1000 + Math.floor(z / cell)
  strokes.forEach((s, i) => { const n = Math.ceil(s.long / 0.03); for (let k = 0; k <= n; k++) { const a = s.at(k / n), p = put(a.x, a.y), id = key(p.x, p.z), d = [p.x, p.z, starts[i] + (k / n) * s.long, s.letter], l = grid.get(id); if (l) l.push(d); else grid.set(id, [d]) } })
  return (x: number, z: number) => { let far = cell, at = 0, letter = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const d of grid.get(key(x + a * cell, z + b * cell)) ?? []) { const e = Math.hypot(d[0] - x, d[1] - z); if (e < far) { far = e; at = d[2]; letter = d[3] } } return { far, at, letter } }
}
/** Would something here stand on a line of the name, or in front of it? `tall` is how far behind itself it hides the ground. */
export const inTheWay = (reach: (x: number, z: number) => { far: number }, x: number, z: number, r = 0.26, tall = 0.4) => reach(x, z).far < r || reach(x, z - tall / 2).far < r * 0.8 || reach(x, z - tall).far < r * 0.7
/** What stands still but has a part that turns, like a wind turbine, has left that part behind when the map was melted. */
export function still({ root }: Stagehand, gone: (x: number, z: number) => boolean) { for (const o of root.parent?.children ?? []) if (o !== root && !o.userData.live && o instanceof T.Group) away(root, o, () => gone(o.position.x, o.position.z)) }
/** How far a spot on the map is from the nearest of these points, up to .9, and which one that is. */
export function close(points: T.Vector3[]) {
  const cell = 0.9, grid = new Map<number, number[]>(), key = (x: number, z: number) => Math.floor(x / cell) * 1000 + Math.floor(z / cell)
  points.forEach((p, i) => { const k = key(p.x, p.z), l = grid.get(k); if (l) l.push(i); else grid.set(k, [i]) })
  return (x: number, z: number) => { let far = cell, at = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const i of grid.get(key(x + a * cell, z + b * cell)) ?? []) { const e = Math.hypot(points[i].x - x, points[i].z - z); if (e < far) { far = e; at = i } } return { far, at } }
}
