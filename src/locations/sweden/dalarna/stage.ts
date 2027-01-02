// What the celebration of Dalarna stands on: the real county, with room made in it.
import * as T from 'three'
import { paint } from '@/engine/bake'
import type { P2 } from '@/engine/kit'
import { arc, spell } from '@/engine/letters'
import type { Stagehand } from '@/engine/party'
import { away } from '@/engine/stagecraft'
import { ground } from './ground'

/** A D that begins and ends at the bottom right: whoever walks along it never has to go back over it. */
export const ROUND_D: NonNullable<Parameters<typeof spell>[2]> = { D: [0.68, (p) => [arc(arc(p(), 0.24, 0.5, 0.44, 0.5, -52, -90).lineTo(0, 0).lineTo(0, 1).lineTo(0.24, 1) as T.Path, 0.24, 0.5, 0.44, 0.5, 90, -52)]] }

/** The everyday trains, cars, clouds and gulls would run right through a name on the land. Cars and gulls are known by their size. */
export function hush({ root }: Stagehand) { root.parent?.traverse((o) => { if (o.name.startsWith('vehicle') || (o.parent === root.parent && o.scale.x === 0.42)) away(root, o) }); root.parent?.children.forEach((o) => { if (o !== root && o.userData.live && (o.position.y > 5 || o.scale.x === 0.6)) away(root, o) }) }
/** How far a spot is from these points. Further than `cell` away does not count. */
export function reach(dots: P2[], cell = 0.8) {
  const grid = new Map<number, P2[]>(), key = (x: number, z: number) => Math.floor(x / cell) * 1000 + Math.floor(z / cell)
  for (const d of dots) { const k = key(...d), l = grid.get(k); if (l) l.push(d); else grid.set(k, [d]) }
  return (x: number, z: number) => { let far = cell; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const d of grid.get(key(x + a * cell, z + b * cell)) ?? []) far = Math.min(far, Math.hypot(d[0] - x, d[1] - z)); return far }
}

/** What a corner of the map belongs to. */
const GROUND = 0, TREE = 1, HOUSE = 2, OTHER = 3
/** The map has been melted into one mesh. This finds the trees and houses in it again, once, and says for every corner what it belongs to: x, z and kind. */
function county({ root, kit }: Stagehand) {
  const land = ground(), meshes = root.parent!.children.filter((o): o is T.Mesh => o instanceof T.Mesh && !(o instanceof T.InstancedMesh)), size = (m: T.Mesh) => m.geometry.attributes.position.count
  const map = meshes.filter((m) => m.material === paint).sort((a, b) => size(b) - size(a))[0], panes = meshes.filter((m) => m.material === kit.window || m.material === kit.windowOff)
  if (map.geometry.attributes.home) return { map, panes }
  // A new thing begins where the index never looks back again.
  const parts = (g: T.BufferGeometry) => { const ix = g.index!.array, n = ix.length, least = new Uint32Array(n + 1); least[n] = 4e9; for (let i = n - 1; i >= 0; i--) least[i] = Math.min(least[i + 1], ix[i]); const out: P2[] = []; let from = 0, top = 0; for (let i = 0; i < n; i += 3) { if (i && least[i] > top) { out.push([from, top]); from = least[i] } top = Math.max(top, ix[i], ix[i + 1], ix[i + 2]) } out.push([from, top]); return out }
  let tree = { x: 99, z: 99 }
  for (const m of [map, ...panes]) {
    const p = m.geometry.attributes.position, home = new Float32Array(p.count * 3)
    for (const [a, b] of parts(m.geometry)) {
      let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let v = a; v <= b; v++) { const x = p.getX(v), z = p.getZ(v); x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z) }
      const x = (x0 + x1) / 2, z = (z0 + z1) / 2, wide = Math.max(x1 - x0, z1 - z0); let of = [x, z, OTHER]
      if (b - a === 2 && m === map && [a, a + 1, b].every((v) => Math.abs(p.getY(v) - land.floor(p.getX(v), p.getZ(v))) < 0.02)) of = [x, z, GROUND]
      else if (wide < 0.8) { const h = land.homes.find((q) => Math.hypot(q.x - x, q.z - z) < 0.36); if (h) of = [h.x, h.z, HOUSE]; else if (b - a > 2 && m === map) { if (Math.hypot(tree.x - x, tree.z - z) > 0.13) tree = { x, z }; of = [tree.x, tree.z, TREE] } }
      for (let v = a; v <= b; v++) home.set(of, v * 3)
    }
    m.geometry.setAttribute('home', new T.BufferAttribute(home, 3))
  }
  return { map, panes }
}
/** Trees and houses where `gone` gives a second go down into the ground then, in `fall` seconds, and are back after the show. What comes back is the clock of the show, for play() to set. */
export function clear(stage: Stagehand, gone: (x: number, z: number, house: boolean) => number, fall = 0.6) {
  const { root } = stage, { map, panes } = county(stage), clock = { value: 0 }, known = new Map<string, number>()
  for (const m of [map, ...panes]) { const h = m.geometry.attributes.home, when = new Float32Array(h.count).fill(-1); for (let v = 0; v < h.count; v++) { const kind = h.getZ(v); if (kind !== TREE && kind !== HOUSE) continue; const id = `${h.getX(v)},${h.getY(v)}`; let k = known.get(id); if (k === undefined) known.set(id, (k = gone(h.getX(v), h.getY(v), kind === HOUSE))); when[v] = k } m.geometry.setAttribute('gone', new T.BufferAttribute(when, 1)) }
  const sink = <M extends T.Material>(m: M, id: string) => {
    m.onBeforeCompile = (s) => { s.uniforms.clock = clock; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float gone;uniform float clock;').replace('#include <begin_vertex>', `#include <begin_vertex>\nif(gone>=0.){float k=clamp((clock-gone)/${fall.toFixed(3)},0.,1.);transformed.y-=1.5*k*k;}`) }
    m.customProgramCacheKey = () => `dalarna ${id}`; return m
  }
  const depth = sink(new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking }), 'depth')
  const swap = (m: T.Mesh, mine: T.Material) => { for (const [k, v] of [['material', mine], ['customDepthMaterial', depth]] as [keyof T.Mesh, T.Material][]) { const old = Object.getOwnPropertyDescriptor(m, k), before = old?.get ? () => old.get!.call(m) : ((x) => () => x)(old?.value); let set: unknown; Object.defineProperty(m, k, { configurable: true, get: () => (root.visible ? v : (set ?? before())), set: (x) => { set = x } }) } }
  swap(map, sink(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.86 }), 'map'))
  // Windows keep what day and night do to them, and only go down with their house.
  panes.forEach((m, i) => { const old = m.material as T.MeshStandardMaterial, mine = sink(old.clone(), `pane${i}`), before = m.onBeforeRender; swap(m, mine); m.onBeforeRender = (...a) => { before.apply(m, a); mine.emissiveIntensity = old.emissiveIntensity; mine.emissive.copy(old.emissive); mine.color.copy(old.color) } })
  return clock
}

/** The name on the real hills, stretched `deep` times away from the audience because they see it at a slant. `at` is [x, z] of the middle. */
export function nameOn(stage: Stagehand, floor: (x: number, z: number) => number, { at, wide, deep = 1.25, own = ROUND_D }: { at: P2; wide: number; deep?: number; own?: Parameters<typeof spell>[2] }) {
  const { strokes, wide: letters } = spell('DALARNA', stage, own), size = wide / letters, put = (x: number, y: number, z = 0, out = new T.Vector3()) => { out.set(at[0] + x * size, 0, at[1] - y * size * deep); return out.setY(floor(out.x, out.z) + z * size) }
  /** How far a spot is from the letters. */
  const near = reach(strokes.flatMap((s) => { const n = Math.ceil(s.long / 0.04); return Array.from({ length: n + 1 }, (_, k): P2 => { const a = s.at(k / n), p = put(a.x, a.y); return [p.x, p.z] }) }))
  return { strokes, size, wide: letters, put, near, /** For `clear`: is it on a letter, or does it stand in front of one? */ blocks: (x: number, z: number, r = 0.3) => Math.min(near(x, z), near(x, z - 0.22), near(x, z - 0.42) + 0.08) < r }
}

/** Along the shore of Siljan, the lake in the middle: the spot at an angle (0 is east, 90 south), so far from the water. */
export function shore(deg: number, more = 0.28) { const { ring } = ground().lakes.find((l) => l.name === 'Siljan')!, a = (deg * Math.PI) / 180, x0 = 1.9, z0 = 2.1; let far = 0.5; for (const [x, z] of ring) { const d = Math.atan2(z - z0, x - x0) - a, r = Math.hypot(x - x0, z - z0); if (Math.abs(Math.atan2(Math.sin(d), Math.cos(d))) < 0.3) far = Math.max(far, r * Math.cos(d)) } return new T.Vector3(x0 + Math.cos(a) * (far + more), 0, z0 + Math.sin(a) * (far + more)) }
