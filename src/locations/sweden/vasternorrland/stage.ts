// What the celebration of Västernorrland needs: the name in two lines, a clear view, a corner with its own directions, and the county itself as an actor: its ground can take another colour, and its trees and houses can move.
import * as T from 'three'
import { paint } from '@/engine/bake'
import type { Kit } from '@/engine/kit'
import type { Stroke } from '@/engine/letters'
import type { Stagehand } from '@/engine/party'
import { V, away } from '@/engine/stagecraft'
import { doll, limb, type Dress } from '@/locations/norway/more-romsdal/parts'
import { ground } from './ground'

export const NAME = 'VÄSTER\nNORRLAND', YAW = 14, UP = V(0, 1, 0)
/** Two letters each, for seven who write at the same time. The dots of the Ä are left to somebody else. */
export const PAIRS = [[0, 1], [2, 3], [4, 5], [7, 8], [9, 10], [11, 12], [13, 14]] as const
export const letters = (strokes: Stroke[], from: number, to = from) => strokes.filter((s) => s.letter >= from && s.letter <= to && s.long > 0.1)
export const umlaut = (strokes: Stroke[]) => strokes.filter((s) => s.long < 0.1).map((s) => s.at(0.5))
/** Clouds, gulls, boats, trains and cars stay away while the show is on. The sights, the finds and the steam of the mill stay. */
export function hush({ root, target }: Stagehand) {
  const stay = new Set<T.Object3D>(['uplift', 'bridge', 'elk', 'herring', 'stamp'].map(target)), mill = ground().spot('mill')
  for (const o of root.parent?.children ?? []) if (o !== root && o.userData.live && !stay.has(o) && Math.hypot(o.position.x - mill.x, o.position.z - mill.z) > 1.2) away(root, o)
}
/** A piece of the map with its own directions: +x to the right and +z towards the audience. `out` says where something in it is on the map. */
export function plot({ kit, root }: Stagehand, at: T.Vector3, yaw = YAW) {
  const g = kit.live(root, at.x, at.y, at.z); g.rotation.y = (yaw * Math.PI) / 180; g.updateMatrixWorld(true); const own = g.matrixWorld.clone(), back = own.clone().invert()
  const out = (x: number, y: number, z: number) => V(x, y, z).applyMatrix4(own)
  return { g, out, aim: (x: number, y: number, z: number) => out(x, y, z).toArray() as [number, number, number], into: (v: T.Vector3) => v.clone().applyMatrix4(back) }
}
export function folk(kit: Kit, p: T.Object3D, coat: string, dress: Dress = {}, size = 0.8) { const g = doll(kit, p, coat, dress), arms = [-1, 1].map((s) => limb(kit, g, coat, s, 0.17, dress.skin)); g.scale.setScalar(size); return { g, arms } }

/** What a corner of the map belongs to. */
const GROUND = 0, TREE = 1, HOUSE = 2, OTHER = 4
interface Thing { x: number; z: number; y: number; top: number; kind: number }
/** The map has been melted into one mesh. This finds its trees and houses again, and tells every corner what it belongs to: x, z, kind, and how high that stands. */
export function county({ root, kit }: Stagehand) {
  const world = root.parent!, meshes = world.children.filter((o): o is T.Mesh => o instanceof T.Mesh && !(o instanceof T.InstancedMesh)), size = (m: T.Mesh) => m.geometry.attributes.position.count, land = ground()
  const map = meshes.filter((m) => m.material === paint).sort((a, b) => size(b) - size(a))[0], panes = meshes.filter((m) => m.material === kit.window || m.material === kit.windowOff), things = new Map<string, Thing>()
  // A new thing begins where the index never looks back again.
  const parts = (g: T.BufferGeometry) => { const ix = g.index!.array, n = ix.length, least = new Uint32Array(n + 1); least[n] = 4e9; for (let i = n - 1; i >= 0; i--) least[i] = Math.min(least[i + 1], ix[i]); const out: [number, number][] = []; let from = 0, top = 0; for (let i = 0; i < n; i += 3) { if (i && least[i] > top) { out.push([from, top]); from = least[i] } top = Math.max(top, ix[i], ix[i + 1], ix[i + 2]) } out.push([from, top]); return out }
  let tree = { x: 99, z: 99 }
  const near = (x: number, z: number) => land.homes.find((h) => Math.hypot(h.x - x, h.z - z) < 0.3), marks = (m: T.Mesh, glass: boolean) => {
    const p = m.geometry.attributes.position, home = new Float32Array(p.count * 4)
    for (const [a, b] of parts(m.geometry)) {
      let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, y0 = 1e9, y1 = -1e9; for (let v = a; v <= b; v++) { const x = p.getX(v), y = p.getY(v), z = p.getZ(v); x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); y0 = Math.min(y0, y); y1 = Math.max(y1, y) }
      const x = (x0 + x1) / 2, z = (z0 + z1) / 2, wide = Math.max(x1 - x0, z1 - z0), h = wide < 0.8 ? near(x, z) : undefined; let of: [number, number, number]
      if (b - a === 2 && !glass && [a, a + 1, b].every((v) => Math.abs(p.getY(v) - land.floor(p.getX(v), p.getZ(v))) < 0.02)) of = [x, z, GROUND]
      else if (h) of = [h.x, h.z, HOUSE]
      else if (b - a === 2 || glass || wide > 0.8 || y1 - y0 < 0.03) of = [x, z, OTHER] // sleepers, the lines on a road, ice
      else { if (Math.hypot(tree.x - x, tree.z - z) > 0.13) tree = { x, z }; of = [tree.x, tree.z, TREE] }
      for (let v = a; v <= b; v++) home.set([...of, 0], v * 4)
      if (of[2] === TREE || of[2] === HOUSE) { const k = `${Math.fround(of[0])},${Math.fround(of[1])}`, t = things.get(k); if (t) { t.y = Math.min(t.y, y0); t.top = Math.max(t.top, y1) } else things.set(k, { x: of[0], z: of[1], y: y0, top: y1, kind: of[2] }) }
    }
    m.geometry.setAttribute('home', new T.BufferAttribute(home, 4))
  }
  const had = map.userData.things as typeof things | undefined
  if (!had) { marks(map, false); panes.forEach((m) => marks(m, true)); for (const m of [map, ...panes]) { const h = m.geometry.attributes.home; for (let v = 0; v < h.count; v++) h.setW(v, things.get(`${h.getX(v)},${h.getY(v)}`)?.y ?? 0) } map.userData.things = things }
  const all = had ?? things
  /** A number for everything that stands on the map, for `off` in the shader. -1 for the rest. */
  const each = (at: (o: Thing) => number) => { const known = new Map([...all].map(([k, o]) => [k, at(o)])); return [map, ...panes].map((m) => { const h = m.geometry.attributes.home, w = new Float32Array(h.count); for (let v = 0; v < h.count; v++) w[v] = known.get(`${h.getX(v)},${h.getY(v)}`) ?? -1; return w }) }
  return { map, panes, things: [...all.values()], each }
}
type County = ReturnType<typeof county>
let shows = 0
/** While the show is on, the real map goes through this. `shape` may move the corner `p` (it knows `home`, and `off` from `each`), `color` may change `c` at `w` and add `glow`. Both know `clock`. */
export function repaint({ root }: Stagehand, { map, panes }: County, clock: { value: number }, { uniforms = {}, head = '', shape = '', color = '', off }: { uniforms?: Record<string, T.IUniform>; head?: string; shape?: string; color?: string; off?: Float32Array[] }) {
  const id = `vasternorrland ${shows++}`, name = `off${shows}`
  const hook = (m: T.Material, body: string, part: string) => {
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, uniforms, { clock })
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec4 home;${off ? `attribute float ${name};` : ''}uniform float clock;varying vec3 vW;varying vec4 vHome;\n${head}`).replace('#include <begin_vertex>', `#include <begin_vertex>\nvHome=home;vW=position;{vec3 p=transformed;float off=${off ? name : '-1.'};float kind=floor(home.z+.5);${shape}transformed=p;}`)
      if (body) s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform float clock;varying vec3 vW;varying vec4 vHome;\n${head}`).replace('#include <color_fragment>', `#include <color_fragment>\nvec3 w=vW,c=diffuseColor.rgb,glow=vec3(0.);float kind=floor(vHome.z+.5);{${body}}diffuseColor.rgb=c;`).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=glow;')
    }
    m.customProgramCacheKey = () => id + part; return m
  }
  const skin = hook(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.86 }), color || 'c=c;', 'skin'), depth = hook(new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking }), '', 'depth')
  for (const [i, m] of [map, ...panes].entries()) {
    if (off) m.geometry.setAttribute(name, new T.BufferAttribute(off[i], 1))
    if (i && !shape) continue
    // Several shows may have been built for one visitor, so each asks whoever was there before.
    const old = Object.getOwnPropertyDescriptor(m, 'material')!, was = () => (old.get ? old.get.call(m) : old.value) as T.Material, mine = i ? hook((was() as T.MeshStandardMaterial).clone(), '', `pane${i}`) : skin; let set: T.Material | undefined
    Object.defineProperty(m, 'material', { configurable: true, get: () => (root.visible ? mine : (set ?? was())), set: (v) => { set = v } })
    if (shape) { const od = Object.getOwnPropertyDescriptor(m, 'customDepthMaterial'); Object.defineProperty(m, 'customDepthMaterial', { configurable: true, get: () => (root.visible ? depth : od?.get?.call(m)), set: () => {} }) }
  }
}
