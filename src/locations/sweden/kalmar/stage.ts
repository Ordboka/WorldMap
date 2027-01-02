// What the celebrations of Kalmar county share: a clear view, people with arms, and the county itself as an actor: its trees and houses step aside and its ground takes another colour.
import * as T from 'three'
import { paint } from '@/engine/bake'
import { part } from '@/engine/ease'
import type { Kit } from '@/engine/kit'
import type { Stroke } from '@/engine/letters'
import type { Stagehand } from '@/engine/party'
import { V, away, onLand } from '@/engine/stagecraft'
import { doll, limb } from '../shared'
import { YAW, ground } from './ground'

export const NAME = 'KALMAR', UP = V(0, 1, 0)
/** Yachts, the ferry, gulls, cranes and clouds stay away while the show is on. They would go right through it. Trains stay out of the pale land in the west, where two of the names are written. */
export function hush({ root }: Stagehand) { for (const o of root.parent?.children ?? []) if (o !== root && o.userData.live && (o.position.y < 0.03 || o.position.y > 0.85)) away(root, o); else if (o !== root && o.userData.live) away(root, o, () => o.position.x < -7.2) }
/** A piece of the map with its own directions: +x to the right and +z towards an audience that looks from `yaw`. `aim` is where something in it is on the map. */
export function plot({ kit, root }: Stagehand, x: number, y: number, z: number, yaw: number) {
  const g = kit.live(root, x, y, z); g.rotation.y = (yaw * Math.PI) / 180; g.updateMatrixWorld(true); const own = g.matrixWorld.clone()
  return { g, aim: (a: number, b: number, c: number) => V(a, b, c).applyMatrix4(own).toArray() as [number, number, number], out: (a: number, b: number, c: number) => V(a, b, c).applyMatrix4(own) }
}
/** What to turn the camera by to look from `yaw`. The map opens at 50. */
export const from = (yaw: number) => yaw - YAW
export function folk(kit: Kit, p: T.Object3D, coat: string, look: Parameters<typeof doll>[3] = {}, size = 0.7) { const g = doll(kit, p, coat, look), arms = [-1, 1].map((s) => limb(kit, g, coat, s, 0.17, look.skin)); g.scale.setScalar(size); return { g, arms } }
/** Letters made of things as big as a mill or a sofa need more air between them. */
export const WIDER: NonNullable<Parameters<typeof onLand>[3]['own']> = {
  A: [0.78, (p) => [p([0.04, 0], [0.39, 1], [0.74, 0]), p([0.21, 0.34], [0.57, 0.34])]],
  K: [0.72, (p) => [p([0.02, 0], [0.02, 1]), p([0.68, 1], [0.17, 0.48], [0.71, 0])]],
  M: [0.96, (p) => [p([0.02, 0], [0.02, 1], [0.48, 0.3], [0.94, 1], [0.94, 0])]],
}
export const turnY = (q: T.Quaternion, a: number) => q.setFromAxisAngle(UP, a)
export { V }

/** What a corner of the map belongs to: the ground, a tree or a house, or a road or anything else that stays. */
const GROUND = 0, THING = 1, OTHER = 4
/** The map has been melted into one mesh. This finds the ground in it again, and every tree and house: `stands`, with how high they are. */
export function county({ kit, root }: Pick<Stagehand, 'kit' | 'root'>) {
  const world = root.parent!, land = ground(), all: T.Mesh[] = [], panes: T.Mesh[] = []
  const visit = (o: T.Object3D) => { if (o === root) return; if (o instanceof T.Mesh && !(o instanceof T.InstancedMesh)) { if (o.material === paint) all.push(o); else if ((o.material === kit.window || o.material === kit.windowOff) && o.parent === world) panes.push(o) } o.children.forEach(visit) }
  visit(world)
  const size = (m: T.Mesh) => m.geometry.attributes.position.count, map = all.filter((m) => m.parent === world).sort((a, b) => size(b) - size(a))[0]
  // A new piece begins where the index never looks back again. The longest run of loose triangles is the ground.
  const parts = (g: T.BufferGeometry) => { const ix = g.index!.array, n = ix.length, least = new Uint32Array(n + 1); least[n] = 1e9; for (let i = n - 1; i >= 0; i--) least[i] = Math.min(least[i + 1], ix[i]); const out: [number, number][] = []; let from = 0, top = 0; for (let i = 0; i < n; i += 3) { if (i && least[i] > top) { out.push([from, top]); from = least[i] } top = Math.max(top, ix[i], ix[i + 1], ix[i + 2]) } out.push([from, top]); return out }
  const pos = map.geometry.attributes.position, list = parts(map.geometry), home = new Float32Array(pos.count * 4).fill(-1); let soil = [0, -1], from = 0
  list.forEach(([a, b], i) => { if (b - a !== 2) from = i + 1; else if (i - from > soil[1] - soil[0]) soil = [from, i] })
  // Pieces that follow each other and stand together are one thing.
  type Thing = { x: number; z: number; low: number; high: number; of: [number, number][] }
  const things: Thing[] = []; let last: Thing | undefined
  const mark = ([a, b]: [number, number], x: number, z: number, kind: number) => { for (let v = a; v <= b; v++) home.set([x, z, kind, -1], v * 4) }
  list.forEach(([a, b], i) => {
    const box = new T.Box3(), p = V(); for (let v = a; v <= b; v++) box.expandByPoint(p.fromBufferAttribute(pos, v)); const x = (box.min.x + box.max.x) / 2, z = (box.min.z + box.max.z) / 2
    if (i >= soil[0] && i <= soil[1]) return mark([a, b], x, z, GROUND)
    if (Math.max(box.max.x - box.min.x, box.max.z - box.min.z) > 0.8 || land.clear(x, z) < 0.05) return mark([a, b], x, z, OTHER)
    const h = land.homes.find((o) => Math.hypot(o.x - x, o.z - z) < 0.285), X = h?.x ?? x, Z = h?.z ?? z
    if (!last || Math.hypot(last.x - X, last.z - Z) > (h ? 0.01 : 0.52)) things.push((last = { x: X, z: Z, low: 9, high: -9, of: [] }))
    last.of.push([a, b]); last.low = Math.min(last.low, box.min.y); last.high = Math.max(last.high, box.max.y)
  })
  for (const t of things) for (const p of t.of) mark(p, t.x, t.z, t.high - t.low > 0.07 ? THING : OTHER)
  const stands = things.filter((t) => t.high - t.low > 0.07), near = (x: number, z: number) => stands.reduce((a, b) => (Math.hypot(b.x - x, b.z - z) < Math.hypot(a.x - x, a.z - z) ? b : a))
  map.geometry.setAttribute('home', new T.BufferAttribute(home, 4))
  for (const m of panes) { const p = m.geometry.attributes.position, h = new Float32Array(p.count * 4); for (const [a, b] of parts(m.geometry)) { const t = near((p.getX(a) + p.getX(b)) / 2, (p.getZ(a) + p.getZ(b)) / 2); for (let v = a; v <= b; v++) h.set([t.x, t.z, THING, -1], v * 4) } m.geometry.setAttribute('home', new T.BufferAttribute(h, 4)) }
  /** A house or a tree goes into the ground when `now` gets to the number that `at` has for its spot. Below zero it stays. */
  const aside = (at: (x: number, z: number) => number) => { for (const m of [map, ...panes]) { const h = m.geometry.attributes.home as T.BufferAttribute; let x = 99, z = 99, w = -1; for (let v = 0; v < h.count; v++) { if (h.getZ(v) === THING && (h.getX(v) !== x || h.getY(v) !== z)) w = at((x = h.getX(v)), (z = h.getY(v))); h.setW(v, h.getZ(v) === THING ? w : -1) } h.needsUpdate = true } }
  return { map, panes, aside, stands }
}
/** While the show is on, the map also goes through this: `now` in the shader is the clock and `there` how much of the show is on. `color` may change the colour `c` of the ground at `w`, `thing` that of trees and houses, and `shape` moves the ground itself: `transformed`. */
function repaint({ kit, root }: Stagehand, { map, panes }: ReturnType<typeof county>, key: string, uniforms: Record<string, T.IUniform>, head = '', color = '', thing = '', shape = '') {
  const u = { now: { value: 0 }, there: { value: 0 }, ...uniforms }, hook = (m: T.Material, body: string, has: boolean, id: string) => {
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u)
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${has ? 'attribute vec4 home;' : 'const vec4 home=vec4(0.,0.,4.,-1.);'}varying vec3 vW;varying float vKind;uniform float now,there;`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>\nvec3 w=(modelMatrix*vec4(position,1.)).xyz;vW=w;vKind=home.z;if(home.z<.5){${shape}}if(home.w>=0.)transformed.y-=1.6*there*smoothstep(home.w-.45,home.w,now);`)
      if (body) s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW;varying float vKind;uniform float now,there;\n${head}`)
        .replace('#include <color_fragment>', `#include <color_fragment>\n{vec3 w=vW,c=diffuseColor.rgb;if(vKind<.5){${body}}else if(vKind<1.5){${thing}}diffuseColor.rgb=c;}`)
    }
    m.customProgramCacheKey = () => key + id + has; return m
  }
  const lamp = (m: T.MeshStandardMaterial) => Object.defineProperty(m.clone(), 'emissiveIntensity', { get: () => m.emissiveIntensity, set: () => {} }) // It still lights up in the evening.
  const skin = hook(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.86 }), color, true, 'skin'), pane = [kit.window, kit.windowOff].map((m) => hook(lamp(m as T.MeshStandardMaterial), '', true, 'pane')), depth = hook(new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking }), '', true, 'depth')
  const swap = (m: T.Mesh, mine: T.Material) => { let was = m.material; Object.defineProperty(m, 'material', { configurable: true, get: () => (root.visible ? mine : was), set: (v) => { was = v } }); Object.defineProperty(m, 'customDepthMaterial', { configurable: true, get: () => (root.visible ? depth : undefined), set: () => {} }) }
  swap(map, skin); for (const m of panes) swap(m, pane[m.material === kit.window ? 0 : 1])
  return u
}
/** The ground with the roads, rails and lakes on it, for what is laid over the county. */
export const over = () => { const { floor, ways, near } = ground(), pts = ways.filter((w) => w.kind !== 'river').flatMap((w) => w.pts); return (x: number, z: number) => { let y = Math.max(0.03, floor(x, z), (near(x, z, 0.03)?.l.y ?? 0) + 0.01); for (const p of pts) if (Math.abs(p.x - x) < 0.14 && Math.abs(p.z - z) < 0.14) y = Math.max(y, p.y + 0.06); return y } }


/** How far a spot is from the lines of a name on the land, and how far the pen had come there. */
export function reachOf(strokes: Stroke[], starts: number[], put: (x: number, y: number) => T.Vector3) {
  const dots = strokes.flatMap((s, i) => { const n = Math.ceil(s.long / 0.03); return Array.from({ length: n + 1 }, (_, k) => { const a = s.at(k / n), p = put(a.x, a.y); return [p.x, p.z, starts[i] + (k / n) * s.long] }) }), cell = 0.7, grid = new Map<number, number[][]>(), key = (i: number, j: number) => i * 1000 + j
  for (const d of dots) { const k = key(Math.floor(d[0] / cell), Math.floor(d[1] / cell)), l = grid.get(k); if (l) l.push(d); else grid.set(k, [d]) }
  return (x: number, z: number) => { let far = cell, at = 0; const i = Math.floor(x / cell), j = Math.floor(z / cell); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const d of grid.get(key(i + a, j + b)) ?? []) { const e = Math.hypot(d[0] - x, d[1] - z); if (e < far) { far = e; at = d[2] } } return { far, at } }
}

const SIGHTS = ['mills', 'fort', 'birds', 'stone', 'thermo', 'carver', 'wels']
/** The parts of the map that move by themselves: sails, trains, cars. Their places are only known once the map has run for a moment, so ask in play(). */
function movers(stage: Stagehand) {
  const stay = new Set(SIGHTS.map((id) => stage.target(id))), found: T.Object3D[] = [], look = (o: T.Object3D) => { if (o === stage.root || stay.has(o)) return; if (o.userData.live) found.push(o); else o.children.forEach(look) }; look(stage.root.parent!); return found
}
const at = new T.Vector3()
/** Traffic is out of sight as long as it is where `where` says so: no train through the letters. True when it is done. */
export const quiet = (stage: Stagehand, where: (x: number, z: number) => boolean) => { const all = movers(stage); all.forEach((o) => away(stage.root, o, () => { at.setFromMatrixPosition(o.matrixWorld); return where(at.x, at.z) })); return all.length > 0 }

/** The ground where a name goes: trees and houses step aside just ahead of whatever writes it, and the soil takes another colour behind it. `when` is the second at which the pen gets to a distance. */
export function patch(stage: Stagehand, name: Pick<ReturnType<typeof onLand>, 'put'>, strokes: Stroke[], starts: number[], tone: string, when: (d: number) => number, yard: (x: number, z: number) => boolean) {
  const map = county(stage), reach = reachOf(strokes, starts, (x, y) => name.put(x, y)), c = new T.Color(tone), chart = (value: (r: { far: number; at: number }) => number) => { const n = 400, data = new Uint8Array(n * n); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) data[j * n + i] = Math.round(255 * Math.min(1, Math.max(0, value(reach(((i + 0.5) / n - 0.5) * 42, ((j + 0.5) / n - 0.5) * 42))))); const t = new T.DataTexture(data, n, n, T.RedFormat); t.magFilter = t.minFilter = T.LinearFilter; t.needsUpdate = true; return t }
  map.aside((x, z) => { const r = reach(x, z); return yard(x, z) ? 0 : r.far < 0.46 ? Math.max(0, when(r.at) - 0.1) : -1 })
  const u = repaint(stage, map, `kalmar ${tone}`, { close: { value: chart((r) => 1 - r.far / 0.7) }, turn: { value: chart((r) => when(r.at) / 20) } }, 'uniform sampler2D close,turn;', `vec2 q=w.xz/42.+.5;c=mix(c,vec3(${[c.r, c.g, c.b].map((v) => v.toFixed(3)).join()})*(.92+.16*fract(sin(dot(floor(w.xz*5.),vec2(12.99,78.23)))*43758.55)),there*smoothstep(.3,.42,texture2D(close,q).r)*smoothstep(0.,.4,now-texture2D(turn,q).r*20.));`)
  let still = false
  return { ...map, reach, /** Call it in play(). */ show(t: number, end: number) { still ||= quiet(stage, (x, z) => reach(x, z).far < 0.5 || yard(x, z)); u.now.value = t; u.there.value = 1 - part(t, end - 0.4, end) } }
}
