// What the celebrations of Södermanland share: the name on the real ground, a clear view, and the county itself as an actor: its houses, trees and windows can step aside, change or go dark.
import * as T from 'three'
import { paint } from '@/engine/bake'
import type { Kit, P2 } from '@/engine/kit'
import { spell, type Stroke } from '@/engine/letters'
import type { Shot, Stagehand } from '@/engine/party'
import { V, away } from '@/engine/stagecraft'
import { ROUND_D } from '../dalarna/stage'
import { ground } from './ground'

export const NAME = 'SÖDERMANLAND'
export type Floor = (x: number, z: number) => number
/** What you stand on: the land as it is drawn, or the water. */
export const floor: Floor = (x, z) => Math.max(0, ground().floor(x, z))
/** Trains, cars and clouds, and everyday boats and birds within `r` of a spot, stay away while the show is on: they would go right through it. */
export function clear({ root, target }: Stagehand, x: number, z: number, r: number) {
  const stay = ['gripsholm', 'sundby', 'trosa', 'lion', 'harpsund', 'sigurd'].map(target), gone = new Set<T.Object3D>(), hide = (o: T.Object3D, when?: () => boolean) => { if (!gone.has(o)) { gone.add(o); away(root, o, when) } }
  root.parent?.traverse((o) => { if (o.name.startsWith('vehicle') || (o.parent === root.parent && o.scale.x === 0.42)) hide(o) })
  for (const o of root.parent?.children ?? []) if (o !== root && o.userData.live && !stay.includes(o)) hide(o, () => o.position.y > 5 || (Math.hypot(o.position.x - x, o.position.z - z) < r && !!(o.position.x || o.position.z)))
}
/** A phone opens this map with north up and not 8 degrees off, and needs a little more room for the name. */
export const seen = (shots: Shot[]): Shot[] => (typeof innerWidth !== 'undefined' && innerWidth / innerHeight < 0.8 ? shots.map((s) => ({ ...s, turn: (s.turn ?? 0) + 8, near: (s.near ?? 1) * ((s.near ?? 1) > 0.35 ? 1.1 : 1) })) : shots)
/** A big coat, for everybody who is somebody. */
export const lapels = (kit: Kit, d: T.Object3D, c: string) => { for (const s of [-1, 1]) kit.box(d, c, 0.018, 0.16, 0.02, s * 0.03, 0.15, 0.09) }

/** The name on the real fields, seen from `yaw` and stretched `deep` times away from the audience, because they see it at a slant. `at` is [x, z] of the middle. */
export function nameOn(stage: Stagehand, { at, wide, yaw = 0, deep = 1.2, on = floor, own = ROUND_D }: { at: P2; wide: number; yaw?: number; deep?: number; on?: Floor; own?: Parameters<typeof spell>[2] }) {
  const { strokes, wide: letters } = spell(NAME, stage, own), size = wide / letters, a = (yaw * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a)
  const put = (x: number, y: number, z = 0, out = V()) => { const u = x * size, v = -y * size * deep; out.set(at[0] + u * c + v * s, 0, at[1] - u * s + v * c); return out.setY(on(out.x, out.z) + z * size) }
  const near = reach(strokes, strokes.map(() => 0), put)
  return {
    strokes, size, wide: letters, put, near: (x: number, z: number) => near(x, z).far,
    /** Where a spot on the map is on the paper. */
    flat(x: number, z: number) { const u = x - at[0], v = z - at[1]; return V((u * c - v * s) / size, -(u * s + v * c) / size / deep) },
    /** For `repaint`: is it on a letter, or does it stand in front of one? */
    blocks: (x: number, z: number, r = 0.3) => Math.min(near(x, z).far, near(x - s * 0.22, z - c * 0.22).far, near(x - s * 0.42, z - c * 0.42).far + 0.08) < r,
  }
}
/** How far a spot is from the lines of a name on the land, up to `cell`, and how far the pen had come there. */
export function reach(strokes: Stroke[], starts: number[], put: (x: number, y: number) => T.Vector3, cell = 0.8) {
  const grid = new Map<number, [number, number, number][]>(), key = (i: number, j: number) => i * 1000 + j
  strokes.forEach((s, i) => { const n = Math.ceil(s.long / 0.03); for (let k = 0; k <= n; k++) { const a = s.at(k / n), p = put(a.x, a.y), id = key(Math.floor(p.x / cell), Math.floor(p.z / cell)), l = grid.get(id), d: [number, number, number] = [p.x, p.z, starts[i] + (k / n) * s.long]; if (l) l.push(d); else grid.set(id, [d]) } })
  return (x: number, z: number) => { let far = cell, at = 0; const i = Math.floor(x / cell), j = Math.floor(z / cell); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const d of grid.get(key(i + a, j + b)) ?? []) { const e = Math.hypot(d[0] - x, d[1] - z); if (e < far) { far = e; at = d[2] } } return { far, at } }
}
/** A picture of the whole map for a shader: read it at `w.xz/40.+.5`. Values from 0 to 1. */
export const chart = (value: (x: number, z: number) => number, wide = 400) => { const data = new Uint8Array(wide * wide); for (let j = 0; j < wide; j++) for (let i = 0; i < wide; i++) data[j * wide + i] = Math.round(255 * Math.min(1, Math.max(0, value(((i + 0.5) / wide - 0.5) * 40, ((j + 0.5) / wide - 0.5) * 40)))); const t = new T.DataTexture(data, wide, wide, T.RedFormat); t.magFilter = t.minFilter = T.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; return t }

/** What a corner of the map belongs to. */
const GROUND = 0, TREE = 1, HOUSE = 2, OTHER = 3
interface County { map: T.Mesh; panes: T.Mesh[]; trees: P2[]; manors: P2[] }
const known = new WeakMap<T.Object3D, County>()
/** The map has been melted into one mesh. This finds the trees, houses and manors in it again, once, and says for every corner what it belongs to: x, z and kind. */
export function county({ root, kit }: Stagehand): County {
  const old = known.get(root.parent!); if (old) return old
  const land = ground(), meshes = root.parent!.children.filter((o): o is T.Mesh => o instanceof T.Mesh && !(o instanceof T.InstancedMesh)), size = (m: T.Mesh) => m.geometry.attributes.position.count
  const map = meshes.filter((m) => m.material === paint).sort((a, b) => size(b) - size(a))[0], panes = meshes.filter((m) => m.material === kit.window || m.material === kit.windowOff), trees: P2[] = [], manors: P2[] = [], big: [x: number, z: number, r: number][] = []
  // A new thing begins where the index never looks back again.
  const parts = (g: T.BufferGeometry) => { const ix = g.index!.array, n = ix.length, least = new Uint32Array(n + 1); least[n] = 4e9; for (let i = n - 1; i >= 0; i--) least[i] = Math.min(least[i + 1], ix[i]); const out: P2[] = []; let from = 0, top = 0; for (let i = 0; i < n; i += 3) { if (i && least[i] > top) { out.push([from, top]); from = least[i] } top = Math.max(top, ix[i], ix[i + 1], ix[i + 2]) } out.push([from, top]); return out }
  const box = (p: T.BufferAttribute | T.InterleavedBufferAttribute, a: number, b: number) => { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let v = a; v <= b; v++) { const x = p.getX(v), z = p.getZ(v); x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z) } return [(x0 + x1) / 2, (z0 + z1) / 2, Math.max(x1 - x0, z1 - z0)] }
  // A manor and a church are many pieces, and go together. They are known by their gravel and by the colour of their walls.
  { const p = map.geometry.attributes.position, c = map.geometry.attributes.color, like = (v: number, k: T.Color) => Math.abs(c.getX(v) - k.r) + Math.abs(c.getY(v) - k.g) + Math.abs(c.getZ(v) - k.b) < 0.01, gravel = new T.Color('#e2d5b4'), lime = new T.Color('#efe6d3'); for (const [a, b] of parts(map.geometry)) { const court = like(a, gravel); if (!court && !like(a, lime)) continue; const [x, z, wide] = box(p, a, b); if (court && wide > 0.3) { manors.push([x, z - 0.32 * wide]); big.push([x, z - 0.32 * wide, 1.15 * wide]) } else if (!court && wide > 0.3 && wide < 0.5) big.push([x, z, 0.34]) } }
  let tree: P2 = [99, 99]
  for (const m of [map, ...panes]) {
    const p = m.geometry.attributes.position, home = new Float32Array(p.count * 3)
    for (const [a, b] of parts(m.geometry)) {
      const [x, z, wide] = box(p, a, b); let of = [x, z, OTHER]
      if (b - a === 2 && m === map && [a, a + 1, b].every((v) => Math.abs(p.getY(v) - land.floor(p.getX(v), p.getZ(v))) < 0.02)) of = [x, z, GROUND]
      else if (wide < 0.8) {
        const lot = big.find((q) => Math.hypot(q[0] - x, q[1] - z) < q[2]), h = lot ? undefined : land.homes.find((q) => Math.hypot(q.x - x, q.z - z) < 0.36)
        if (lot) of = [lot[0], lot[1], HOUSE]; else if (h) of = [h.x, h.z, HOUSE]; else if (b - a > 2 && m === map) { if (Math.hypot(tree[0] - x, tree[1] - z) > 0.13) trees.push((tree = [x, z])); of = [...tree, TREE] }
      }
      for (let v = a; v <= b; v++) home.set(of, v * 3)
    }
    m.geometry.setAttribute('home', new T.BufferAttribute(home, 3))
  }
  const found = { map, panes, trees, manors }; known.set(root.parent!, found); return found
}
/** While the show is on, the real county goes through this. Trees and houses where `gone` gives a second go down into the ground then. `body` is GLSL: `map` may change the colour `c` and add `glow`, and knows `w` (where), `home` and `kind` (what it belongs to); `panes` may set `on`, how brightly a window is lit, and knows `at`, the house it is in. Set `clock` to t in play(). */
export function repaint(stage: Stagehand, key: string, uniforms: Record<string, T.IUniform>, body: { map?: string; panes?: string } = {}, gone: (x: number, z: number, house: boolean) => number = () => -1, fall = 0.6) {
  const { root, kit } = stage, { map, panes } = county(stage), off = `off_${key}`, u = { clock: { value: 0 }, ...uniforms }, asked = new Map<string, number>()
  for (const m of [map, ...panes]) { const h = m.geometry.attributes.home, when = new Float32Array(h.count).fill(-1); for (let v = 0; v < h.count; v++) { const kind = h.getZ(v); if (kind !== TREE && kind !== HOUSE) continue; const id = `${h.getX(v)},${h.getY(v)}`; let k = asked.get(id); if (k === undefined) asked.set(id, (k = gone(h.getX(v), h.getY(v), kind === HOUSE))); when[v] = k } m.geometry.setAttribute(off, new T.BufferAttribute(when, 1)) }
  const head = `uniform float clock;${Object.entries(uniforms).map(([k, v]) => `uniform ${v.value instanceof T.Texture ? 'sampler2D' : 'float'} ${k};`).join('')}varying vec3 vW;varying vec3 vHome;`
  const hook = (m: T.Material, code: string, id: string, has = true) => {
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u)
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${has ? `attribute vec3 home;attribute float ${off};` : `const vec3 home=vec3(0.);const float ${off}=-1.;`}uniform float clock;varying vec3 vW;varying vec3 vHome;`).replace('#include <begin_vertex>', `#include <begin_vertex>\nvHome=home;vW=(modelMatrix*vec4(position,1.)).xyz;if(${off}>=0.){float k=clamp((clock-${off})/${fall.toFixed(3)},0.,1.);transformed.y-=1.5*k*k;}`)
      if (code) s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${head}`).replace('#include <color_fragment>', `#include <color_fragment>\nvec3 w=vW,c=diffuseColor.rgb,glow=vec3(0.);float on=1.;vec2 home=vHome.xy,at=home.x==0.&&home.y==0.?w.xz:home;float kind=floor(vHome.z+.5);{${code}}diffuseColor.rgb=c;`).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance=totalEmissiveRadiance*on+glow;')
    }
    m.customProgramCacheKey = () => `sodermanland ${key} ${id}${has}`; return m
  }
  const depth = hook(new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking }), '', 'depth')
  // Several shows may have been built for one visitor, so each asks whoever was there before.
  const swap = (m: T.Mesh, mine: T.Material, casts: boolean) => { for (const [k, v] of [['material', mine], ...(casts ? [['customDepthMaterial', depth] as const] : [])] as [keyof T.Mesh, T.Material][]) { const old = Object.getOwnPropertyDescriptor(m, k), before = old?.get ? () => old.get!.call(m) : ((x) => () => x)(old?.value); let set: unknown; Object.defineProperty(m, k, { configurable: true, get: () => (root.visible ? v : (set ?? before())), set: (x) => { set = x } }) } }
  swap(map, hook(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.86 }), body.map ?? '', 'map'), true)
  // Windows keep what day and night do to them. Those of the castles are not in the big mesh.
  const all: [T.Mesh, boolean][] = panes.map((m) => [m, true]); if (body.panes) { const visit = (o: T.Object3D) => { if (o === root) return; if (o instanceof T.Mesh && !panes.includes(o) && o.material === kit.window) all.push([o, false]); o.children.forEach(visit) }; visit(root.parent!) }
  all.forEach(([m, has], i) => { const old = m.material as T.MeshStandardMaterial, mine = hook(old.clone(), body.panes ?? '', `pane${i}`, has) as T.MeshStandardMaterial, before = m.onBeforeRender; swap(m, mine, has); m.onBeforeRender = (...a) => { before.apply(m, a); mine.emissiveIntensity = old.emissiveIntensity; mine.emissive.copy(old.emissive); mine.color.copy(old.color) } })
  return u.clock
}
