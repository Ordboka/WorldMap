// What the celebration of the county needs: a clear view, people with arms, a name on the real ground, and the county itself, whose fields, trees and houses can make room for it.
import * as T from 'three'
import { paint } from '@/engine/bake'
import type { Kit, P2 } from '@/engine/kit'
import type { Stagehand } from '@/engine/party'
import { V, away } from '@/engine/stagecraft'
import { arc, spell } from '@/engine/letters'
import { doll, limb, type Dress } from '@/locations/norway/more-romsdal/parts'
import { ground } from './ground'

/** What to turn the camera by to look from `yaw`: 0 is the south, 90 the east. The map opens at -6. */
export const from = (yaw: number) => yaw + 6
export const floor = (x: number, z: number) => Math.max(0.05, ground().floor(x, z))
/** Clouds, showers, cranes and the scene's own rainbow stay away while the show is on, and trains and cars stay out of this rectangle. */
export function quiet({ root, target }: Stagehand, x0: number, x1: number, z0: number, z1: number) {
  const stay = ['rods', 'hill', 'horses', 'loka'].map(target)
  for (const o of root.parent?.children ?? []) if (o !== root && o.userData.live && !stay.includes(o)) away(root, o, () => { const { x, y, z } = o.position; return y > 3 || 'flap' in o || 'set' in o || (x > x0 && x < x1 && z > z0 && z < z1) })
}
/** Somebody with arms: `arms[0]` is on the left as we see it. */
export function folk(kit: Kit, p: T.Object3D, coat: string, look: Dress = {}, size = 0.62) { const g = doll(kit, p, coat, look), arms = [-1, 1].map((s) => limb(kit, g, coat, s, 0.17, look.skin)); g.scale.setScalar(size); return Object.assign(g, { arms }) }
/** The dots of the Ö a little higher and wider, so that they do not grow together with it when they are made of something thick. */
const BARS: NonNullable<Parameters<typeof spell>[2]> = { Ö: [0.76, (p) => [arc(p(), 0.38, 0.5, 0.38, 0.5, -90, 270), ...[0.17, 0.59].map((x) => p([x - 0.07, 1.24], [x + 0.07, 1.24]))]] }

/** How far a spot is from these points. Further than `cell` away does not count. */
function reach(points: P2[], cell = 0.8) {
  const grid = new Map<number, P2[]>(), key = (x: number, z: number) => Math.floor(x / cell) * 1000 + Math.floor(z / cell)
  for (const d of points) { const k = key(...d), l = grid.get(k); if (l) l.push(d); else grid.set(k, [d]) }
  return (x: number, z: number) => { let far = cell; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const d of grid.get(key(x + a * cell, z + b * cell)) ?? []) far = Math.min(far, Math.hypot(d[0] - x, d[1] - z)); return far }
}
/** The name on the real ground, stretched `deep` times away from the audience because they see it at a slant. `at` is [x, z] of the middle. */
export function nameOn(stage: Stagehand, { at, wide, deep = 1.2, word }: { at: P2; wide: number; deep?: number; word: string }) {
  const { strokes, wide: letters } = spell(word, stage, BARS), size = wide / letters, put = (x: number, y: number, z = 0, out = V()) => { out.set(at[0] + x * size, 0, at[1] - y * size * deep); return out.setY(floor(out.x, out.z) + z * size) }
  /** Spots `gap` apart on the map along the strokes, in the order they are written: `at` goes from 0 to 1. */
  const row = (gap: number, some = strokes) => { const all = some.flatMap((s) => { const n = Math.ceil(s.long / 0.01), line = Array.from({ length: n + 1 }, (_, k) => { const a = s.at(k / n); return put(a.x, a.y) }), run = [0]; line.forEach((p, k) => { if (k) run.push(run[k - 1] + Math.hypot(p.x - line[k - 1].x, p.z - line[k - 1].z)) }); const m = Math.max(1, Math.round(run[n] / gap)); return Array.from({ length: m }, (_, i) => { const k = run.findIndex((d) => d >= ((i + 0.5) / m) * run[n]), a = line[Math.max(0, k - 3)], b = line[Math.min(n, k + 3)]; return { p: line[k], turn: Math.atan2(a.z - b.z, b.x - a.x), letter: s.letter } }) }); return all.map((d, i) => ({ ...d, i, at: (i + 0.5) / all.length })) }
  return { strokes, size, wide: letters, put, row, near: reach(strokes.flatMap((s) => { const n = Math.ceil(s.long / 0.04); return Array.from({ length: n + 1 }, (_, k): P2 => { const a = s.at(k / n), p = put(a.x, a.y); return [p.x, p.z] }) })) }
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
  // No tree has a box in it. So a box that is not a house begins a church or a furnace, and what comes next and stands close is part of it.
  let tree = { x: 99, z: 99 }, stone = false; const built: P2[] = []
  for (const m of [map, ...panes]) {
    const p = m.geometry.attributes.position, home = new Float32Array(p.count * 3), loose: P2[] = []
    for (const [a, b] of parts(m.geometry)) {
      let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let v = a; v <= b; v++) { const x = p.getX(v), z = p.getZ(v); x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z) }
      const x = (x0 + x1) / 2, z = (z0 + z1) / 2, wide = Math.max(x1 - x0, z1 - z0); let of = [x, z, OTHER]
      if (b - a === 2 && m === map && [a, a + 1, b].every((v) => Math.abs(p.getY(v) - land.floor(p.getX(v), p.getZ(v))) < 0.02)) of = [x, z, GROUND]
      else if (wide < 0.8) { const h = land.homes.find((q) => Math.hypot(q.x - x, q.z - z) < 0.36); if (h) of = [h.x, h.z, HOUSE]; else if (b - a > 2 && m === map) { if (Math.hypot(tree.x - x, tree.z - z) > (stone || b - a === 3 ? 0.42 : 0.13)) { tree = { x, z }; stone = b - a === 3; if (stone) built.push([x, z]) } of = [tree.x, tree.z, TREE] } else loose.push([a, b]) }
      for (let v = a; v <= b; v++) home.set(of, v * 3)
    }
    // Some roofs are loose triangles, and windows are in a mesh of their own.
    for (const [a, b] of loose) { const far = ([x, z]: P2) => Math.hypot(home[a * 3] - x, home[a * 3 + 1] - z), at = built.length ? built.reduce((m, q) => (far(q) < far(m) ? q : m)) : undefined; if (at && far(at) < 0.5) for (let v = a; v <= b; v++) home.set([...at, TREE], v * 3) }
    m.geometry.setAttribute('home', new T.BufferAttribute(home, 3))
  }
  return { map, panes }
}
/** A picture of the whole map for a shader: read it at `w.xz/40.+.5`. */
const chart = (value: (x: number, z: number) => number, wide = 640) => { const data = new Uint8Array(wide * wide); for (let j = 0; j < wide; j++) for (let i = 0; i < wide; i++) data[j * wide + i] = Math.round(255 * value(((i + 0.5) / wide - 0.5) * 40, ((j + 0.5) / wide - 0.5) * 40)); const t = new T.DataTexture(data, wide, wide, T.RedFormat); t.magFilter = t.minFilter = T.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; return t }
/** The real county makes room while the show is on: trees and houses go down into the ground at the second that `gone` gives (-1: they stay), and the ground turns into `soil` where `bed` is 1, from the west as far as x = `front`. Set `clock` to t. */
export function makeRoom({ root, kit }: Stagehand, key: string, { gone, bed, soil = '#3f6b31', fall = 0.6 }: { gone: (x: number, z: number, house: boolean) => number; bed: (x: number, z: number) => number; soil?: string; fall?: number }) {
  const { map, panes } = county({ root, kit } as Stagehand), off = `off_${key}`, tone = new T.Color(soil), u = { clock: { value: 0 }, front: { value: -99 }, bed: { value: chart(bed) } }
  const known = new Map<string, number>(); for (const m of [map, ...panes]) { const h = m.geometry.attributes.home, when = new Float32Array(h.count).fill(-1); for (let v = 0; v < h.count; v++) { const kind = h.getZ(v); if (kind !== TREE && kind !== HOUSE) continue; const id = `${h.getX(v)},${h.getY(v)}`; let k = known.get(id); if (k === undefined) known.set(id, (k = gone(h.getX(v), h.getY(v), kind === HOUSE))); when[v] = k } m.geometry.setAttribute(off, new T.BufferAttribute(when, 1)) }
  const hook = <M extends T.Material>(m: M, skin: boolean, id: string) => {
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u)
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec3 home;attribute float ${off};uniform float clock;varying vec3 vW;varying float vKind;`).replace('#include <begin_vertex>', `#include <begin_vertex>\nvKind=home.z;vW=position;if(${off}>=0.){float k=clamp((clock-${off})/${fall.toFixed(3)},0.,1.);transformed.y-=1.6*k*k;}`)
      if (skin) s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform float front;uniform sampler2D bed;varying vec3 vW;varying float vKind;`).replace('#include <color_fragment>', `#include <color_fragment>\nif(vKind<.5||vKind>2.5){float up=abs(normalize(cross(dFdx(vW),dFdy(vW))).y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${tone.r.toFixed(4)},${tone.g.toFixed(4)},${tone.b.toFixed(4)})*(.8+.6*dot(diffuseColor.rgb,vec3(.3,.6,.1))),texture2D(bed,vW.xz/40.+.5).r*smoothstep(0.,1.,front-vW.x)*(vKind<.5?1.:smoothstep(.9,.97,up)));}`)
    }
    m.customProgramCacheKey = () => `orebro ${key} ${id}`; return m
  }
  // Several shows may have been built for one visitor, so each asks whoever was there before.
  const depth = hook(new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking }), false, 'depth')
  const swap = (m: T.Mesh, mine: T.Material) => { for (const [k, v] of [['material', mine], ['customDepthMaterial', depth]] as [keyof T.Mesh, T.Material][]) { const old = Object.getOwnPropertyDescriptor(m, k), before = old?.get ? () => old.get!.call(m) : ((x) => () => x)(old?.value); let set: unknown; Object.defineProperty(m, k, { configurable: true, get: () => (root.visible ? v : (set ?? before())), set: (x) => { set = x } }) } }
  swap(map, hook(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.86 }), true, 'map'))
  // Windows keep what day and night do to them, and only go down with their house.
  panes.forEach((m, i) => { const old = m.material as T.MeshStandardMaterial, mine = hook(old.clone(), false, `pane${i}`), before = m.onBeforeRender; swap(m, mine); m.onBeforeRender = (...a) => { before.apply(m, a); mine.emissiveIntensity = old.emissiveIntensity; mine.emissive.copy(old.emissive); mine.color.copy(old.color) } })
  return { clock: u.clock, front: u.front }
}
/** A soft bed around the lines of a name: 1 up to `inner` away, 0 from `outer`. */
export const bedOf = (near: (x: number, z: number) => number, inner = 0.16, outer = 0.34) => (x: number, z: number) => { const k = Math.min(1, Math.max(0, (outer - near(x, z)) / (outer - inner))); return k * k * (3 - 2 * k) }
/** What stands on a name, or in front of it as the audience in the south sees it. */
export const blocks = (near: (x: number, z: number) => number, x: number, z: number, r = 0.26) => Math.min(near(x, z), near(x, z - 0.2), near(x, z - 0.42) + 0.06) < r
/** A walk over the real ground through these points: `at(k)` with k from 0 to 1, and its points for `reach`. */
export function trail(...points: P2[]) { const c = new T.CatmullRomCurve3(points.map(([x, z]) => V(x, 0, z)), false, 'centripetal'), long = c.getLength(); return { long, at: (k: number, out = V()) => { c.getPointAt(Math.min(1, Math.max(0, k)), out); return out.setY(floor(out.x, out.z)) }, way: (k: number, out = V()) => c.getTangentAt(Math.min(0.999, Math.max(0.001, k)), out), points: c.getSpacedPoints(Math.ceil(long / 0.1)).map((p): P2 => [p.x, p.z]) } }
