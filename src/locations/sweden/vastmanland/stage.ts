// What the celebration of Västmanland needs from the county: where the ground is, trees and houses that step aside, people with two arms, and traffic that waits.
import * as T from 'three'
import { paint } from '@/engine/bake'
import type { Kit, P2 } from '@/engine/kit'
import type { Stagehand } from '@/engine/party'
import { V, away } from '@/engine/stagecraft'
import { doll, limb } from '../shared'
import { ground } from './ground'

export const NAME = 'VÄSTMANLAND', UP = V(0, 1, 0)
/** The map opens at yaw 8. This is what to turn the camera by to look from `yaw`. */
export const from = (yaw: number) => yaw - 8
const FINDS = ['oil', 'ships', 'otter', 'wedding', 'preface']
/** Trains, cars, sails, clouds and balloons are out of the way while a show is on. Sights, finds and the towns with a page stay, except `also`. */
export function hush(stage: Stagehand, ...also: string[]) { const stay = new Set<T.Object3D>([stage.root, ...FINDS.filter((k) => !also.includes(k)).map((k) => stage.target(k))]); for (const o of stage.root.parent?.children ?? []) if (o.userData.live && !o.userData.door && !stay.has(o)) away(stage.root, o) }
/** What to stand on: the ground as it is drawn, or the water of a lake. */
export const floor = (x: number, z: number) => { const l = ground().near(x, z, 0.1), y = ground().floor(x, z); return l && l.d < 0.03 ? Math.max(y, l.l.y) : Math.max(0.05, y) }

/** What a corner of the map belongs to. */
const GROUND = 0, TREE = 1, HOUSE = 2, OTHER = 3
/** The map has been melted into one mesh. This finds the trees and houses in it again, once: x, z, kind, and how high it stands. */
function county({ root, kit }: Stagehand) {
  const land = ground(), meshes = root.parent!.children.filter((o): o is T.Mesh => o instanceof T.Mesh && !(o instanceof T.InstancedMesh)), size = (m: T.Mesh) => m.geometry.attributes.position.count
  const map = meshes.filter((m) => m.material === paint).sort((a, b) => size(b) - size(a))[0], panes = meshes.filter((m) => m.material === kit.window || m.material === kit.windowOff)
  if (map.geometry.attributes.home) return { map, panes }
  // A new thing begins where the index never looks back again.
  const parts = (g: T.BufferGeometry) => { const ix = g.index!.array, n = ix.length, least = new Uint32Array(n + 1); least[n] = 4e9; for (let i = n - 1; i >= 0; i--) least[i] = Math.min(least[i + 1], ix[i]); const out: P2[] = []; let from = 0, top = 0; for (let i = 0; i < n; i += 3) { if (i && least[i] > top) { out.push([from, top]); from = least[i] } top = Math.max(top, ix[i], ix[i + 1], ix[i + 2]) } out.push([from, top]); return out }
  let tree = { x: 99, z: 99, y: 0 }; const trees: (typeof tree)[] = [], loose: { home: Float32Array; a: number; b: number; x: number; z: number }[] = [], big = (['castle', 'works', 'koping', 'arboga'] as const).map((k) => land.spot(k))
  for (const m of [map, ...panes]) {
    const p = m.geometry.attributes.position, home = new Float32Array(p.count * 4)
    for (const [a, b] of parts(m.geometry)) {
      let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, y0 = 1e9; for (let v = a; v <= b; v++) { const x = p.getX(v), z = p.getZ(v); x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); y0 = Math.min(y0, p.getY(v)) }
      const x = (x0 + x1) / 2, z = (z0 + z1) / 2, wide = Math.max(x1 - x0, z1 - z0); let of = [x, z, OTHER, y0]
      if (b - a === 2 && m === map && [a, a + 1, b].every((v) => Math.abs(p.getY(v) - land.floor(p.getX(v), p.getZ(v))) < 0.02)) of = [x, z, GROUND, y0]
      else if (wide < 0.8) { const s = big.find((q) => Math.hypot(q.x - x, q.z - z) < q.r + 0.05), h = land.homes.find((q) => Math.hypot(q.x - x, q.z - z) < 0.36); if (s && y0 > land.floor(x, z) - 0.1) of = [s.x, s.z, TREE, s.y]; else if (h) of = [h.x, h.z, HOUSE, h.y]; else if (b - a > 2 && m === map) { if (Math.hypot(tree.x - x, tree.z - z) > 0.13) trees.push((tree = { x, z, y: y0 })); of = [tree.x, tree.z, TREE, tree.y] } else if (m !== map || y0 > land.floor(x, z) + 0.07) loose.push({ home, a, b, x, z }) }
      for (let v = a; v <= b; v++) home.set(of, v * 4)
    }
    m.geometry.setAttribute('home', new T.BufferAttribute(home, 4))
  }
  // The roofs and windows of the country churches come in single pieces, and belong to the walls beside them.
  for (const { home, a, b, x, z } of loose) { let near = trees[0], d = 0.36; for (const q of trees) { const e = Math.hypot(q.x - x, q.z - z); if (e < d) { d = e; near = q } } if (d < 0.36) for (let v = a; v <= b; v++) home.set([near.x, near.z, TREE, near.y], v * 4) }
  return { map, panes }
}
/** While the show is on, trees and houses where `gone` says so are not there: their corners go down into the ground. */
export function clear(stage: Stagehand, gone: (x: number, z: number, house: boolean) => boolean) {
  const { root } = stage, { map, panes } = county(stage), known = new Map<string, number>()
  for (const m of [map, ...panes]) { const h = m.geometry.attributes.home, off = new Float32Array(h.count); for (let v = 0; v < h.count; v++) { const kind = h.getZ(v); if (kind !== TREE && kind !== HOUSE) continue; const id = `${h.getX(v)},${h.getY(v)}`; if (!known.has(id)) known.set(id, +gone(h.getX(v), h.getY(v), kind === HOUSE)); off[v] = known.get(id)! } m.geometry.setAttribute('off', new T.BufferAttribute(off, 1)) }
  const hook = (m: T.Material, id: string) => { m.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float off;').replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.y-=1.6*off;') }; m.customProgramCacheKey = () => `vastmanland ${id}`; return m }
  const depth = hook(new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking }), 'depth')
  const swap = (m: T.Mesh, mine: T.Material) => { for (const [k, v] of [['material', mine], ['customDepthMaterial', depth]] as [keyof T.Mesh, T.Material][]) { let set: unknown = m[k]; Object.defineProperty(m, k, { configurable: true, get: () => (root.visible ? v : set), set: (x) => { set = x } }) } }
  swap(map, hook(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.86 }), 'map'))
  // Windows keep what day and night do to them.
  panes.forEach((m, i) => { const old = m.material as T.MeshStandardMaterial, mine = hook(old.clone(), `pane${i}`) as T.MeshStandardMaterial, before = m.onBeforeRender; swap(m, mine); m.onBeforeRender = (...a) => { before.apply(m, a); mine.emissiveIntensity = old.emissiveIntensity; mine.emissive.copy(old.emissive); mine.color.copy(old.color) } })
}

/** Somebody with two arms: 0 is the one on the left for who looks at them. */
export function folk(kit: Kit, p: T.Object3D, coat: string, look: Parameters<typeof doll>[3] = {}, size = 0.8) { const g = doll(kit, p, coat, look), arms = [-1, 1].map((s) => limb(kit, g, coat, s, 0.17, look.skin)); g.scale.setScalar(size); return { g, arms } }
