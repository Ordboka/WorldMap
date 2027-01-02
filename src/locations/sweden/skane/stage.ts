// What the celebrations of Skåne share: the county itself as an actor (its fields can change, its trees and houses step aside), people with two arms, and a few things for them to work with.
import * as T from 'three'
import { paint } from '@/engine/bake'
import type { Kit } from '@/engine/kit'
import type { Stagehand } from '@/engine/party'
import { V, away } from '@/engine/stagecraft'
import { arc, bends, type spell } from '@/engine/letters'
import { doll, limb } from '../shared'
import { ground } from './ground'

type Look = Parameters<typeof doll>[3]
/** Somebody with a left and a right arm, `l` and `r`. Turn those with rotation.x: -1.5 is straight ahead, -2.8 is up. */
export function folk(kit: Kit, p: T.Object3D, coat: string, look: Look = {}) { const g = doll(kit, p, coat, look), [l, r] = [-1, 1].map((s) => limb(kit, g, coat, s)); return { g, l, r } }
export type Folk = ReturnType<typeof folk>
/** Stands somebody on the ground, looking at a point. */
export const stand = (g: T.Object3D, x: number, y: number, z: number, to?: { x: number; z: number }) => { g.position.set(x, y, z); if (to) g.rotation.y = Math.atan2(to.x - x, to.z - z) }
const UP = V(0, 1, 0), d = V()
/** Lays a rod of length 1 (along +y) from a to b. */
export const span = (o: T.Object3D, a: T.Vector3, b: T.Vector3) => { d.subVectors(b, a); o.position.copy(a); o.scale.set(1, Math.max(0.01, d.length()), 1); o.quaternion.setFromUnitVectors(UP, d.normalize()) }

/** A tractor, .5 long, that drives along +x. */
export function tractor(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), red = '#d23a2a', dark = '#2a2a32'
  kit.box(g, red, 0.27, 0.13, 0.15, 0.17, 0.14, 0); kit.box(g, dark, 0.012, 0.1, 0.12, 0.31, 0.15, 0); kit.box(g, '#3a3a44', 0.42, 0.05, 0.12, 0.08, 0.1, 0); kit.rod(g, dark, [0.2, 0.26, 0.05], [0.2, 0.42, 0.05], 0.012)
  kit.box(g, red, 0.2, 0.03, 0.24, -0.06, 0.44, 0); for (const x of [-0.14, 0.03]) for (const z of [-0.1, 0.1]) kit.rod(g, dark, [x, 0.17, z], [x, 0.45, z], 0.009); kit.box(g, dark, 0.09, 0.05, 0.12, -0.09, 0.17, 0)
  for (const s of [-1, 1]) { const f = kit.box(g, red, 0.2, 0.02, 0.07, -0.08, 0.29, s * 0.14); f.rotation.z = 0.05; kit.box(g, kit.glow('#fff2b8', '#fff7dd'), 0.012, 0.03, 0.03, 0.312, 0.21, s * 0.045) }
  const wheels = ([[-0.1, 0.14, 0.13], [0.24, 0.085, 0.09]] as const).flatMap(([x, r, z]) => [-1, 1].map((s) => { const w = kit.live(g, x, r, s * z), t = kit.disk(w, dark, r, 0.06, 0, 0, -0.03, r, 14); t.rotation.x = Math.PI / 2; const h = kit.disk(w, '#f0c93a', r * 0.5, 0.068, 0, 0, -0.034, r * 0.5, 10); h.rotation.x = Math.PI / 2; for (let i = 0; i < 8; i++) { const b = kit.box(w, dark, 0.026, 0.022, 0.062, Math.cos(i * 0.785) * r, Math.sin(i * 0.785) * r, 0); b.rotation.z = i * 0.785 - Math.PI / 2 } return { w, r } }))
  return Object.assign(g, { /** How far it has driven. */ roll(far: number) { for (const { w, r } of wheels) w.rotation.z = -far / r } })
}
/** An Å with a ring that stays open, also in broad strokes. Its ring comes last. */
export const RING = { x: 0.37, y: 1.13, r: 0.165 }
export const WIDER: NonNullable<Parameters<typeof spell>[2]> = { Å: [0.74, (p) => [p([0, 0], [0.37, 0.9], [0.74, 0]), p([0.18, 0.3], [0.56, 0.3]), arc(p(), RING.x, RING.y, RING.r, RING.r, -90, 270)]] }
/** Letters without corners, for what can only go round them: rails, and apple peel. */
export const ROUND: typeof WIDER = {
  K: [0.62, (p) => [p([0, 0], [0, 1]), bends(0.07, [0.6, 1], [0.02, 0.47], [0.62, 0])]], Å: [0.8, (p) => [bends(0.08, [0, 0], [0.4, 1.01], [0.8, 0]), p([0.2, 0.31], [0.6, 0.31]), arc(p(), 0.4, 1.24, RING.r, RING.r, -90, 270)]],
  N: [0.7, (p) => [bends(0.055, [0, 0], [0, 1.14], [0.7, -0.14], [0.7, 1])]], E: [0.56, (p) => [bends(0.09, [0.56, 1], [0, 1], [0, 0], [0.56, 0]), p([0.14, 0.51], [0.5, 0.51])]],
}
/** A Linderöd pig: grey-pink with black patches, 1 long, that looks along +x. `mouth` is where things go in. */
export function pig(kit: Kit, p: T.Object3D) {
  const g = kit.live(p), skin = '#e3b6a4', black = '#35303a', body = kit.live(g, -0.08, 0.36, 0); kit.ball(body, skin, 0.4, 0, 0, 0, 0.25, 0.25); for (const [x, y, z, r] of [[-0.16, 0.12, 0.13, 0.13], [0.12, 0.13, -0.1, 0.12], [0.05, 0.0, 0.18, 0.1], [-0.2, 0.05, -0.17, 0.11], [0.2, 0.05, 0.16, 0.06]]) kit.ball(body, black, r * 1.15, x, y, z, r * 0.95, r * 0.8)
  const legs = [[0.18, 0.13], [0.18, -0.13], [-0.3, 0.13], [-0.3, -0.13]].map(([x, z], i) => { const l = kit.live(g, x, 0.24, z); kit.disk(l, i % 3 ? skin : black, 0.05, 0.24, 0, -0.24, 0, 0.065, 9); kit.disk(l, '#4a3a38', 0.052, 0.04, 0, -0.24, 0, 0.052, 9); return l })
  const tail = kit.live(g, -0.46, 0.42, 0); kit.tube(tail, skin, Array.from({ length: 12 }, (_, i): [number, number, number] => [-i * 0.012, Math.sin(i * 0.75) * 0.05, Math.cos(i * 0.75) * 0.05]), 0.014)
  const head = kit.live(g, 0.28, 0.42, 0); kit.ball(head, skin, 0.19, 0.06, 0, 0, 0.17, 0.165); kit.ball(head, black, 0.1, 0.05, 0.09, 0.09, 0.08, 0.075); const snout = kit.disk(head, '#d99a8c', 0.075, 0.13, 0.19, -0.035, 0, 0.068, 12); snout.rotation.z = -Math.PI / 2; for (const s of [-1, 1]) { kit.ball(head, '#5a3a38', 0.013, 0.322, -0.03, s * 0.027); kit.ball(head, '#1f1b22', 0.021, 0.17, 0.075, s * 0.095); const e = kit.ball(head, s > 0 ? black : skin, 0.085, 0.05, 0.14, s * 0.13, 0.02, 0.065); e.rotation.set(s * 0.6, 0, -0.5) }
  const jaw = kit.live(head, 0.14, -0.09, 0); kit.ball(jaw, '#cf9284', 0.085, 0.06, -0.01, 0, 0.03, 0.055)
  return Object.assign(g, { body, legs, tail, head, jaw, mouth: V(0.6, 0.31, 0) })
}

/** What a corner of the map belongs to: the ground, a tree or a house, or a road or anything else that stays. */
export const GROUND = 0, THING = 1, OTHER = 4
/** The map has been melted into one mesh. This finds the ground in it again, and every tree and house. */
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
  return { map, panes, aside }
}
/** While the show is on, the map also goes through this: `now` in the shader is the clock and `there` how much of the show is on. `color` may change the colour `c` of the ground at `w`, and `thing` that of trees and houses. */
export function repaint({ kit, root }: Stagehand, { map, panes }: ReturnType<typeof county>, key: string, uniforms: Record<string, T.IUniform>, head = '', color = '', thing = '') {
  const u = { now: { value: 0 }, there: { value: 0 }, ...uniforms }, hook = (m: T.Material, body: string, has: boolean, id: string) => {
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u)
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${has ? 'attribute vec4 home;' : 'const vec4 home=vec4(0.,0.,4.,-1.);'}varying vec3 vW;varying float vKind;uniform float now,there;`)
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvec3 w=(modelMatrix*vec4(position,1.)).xyz;vW=w;vKind=home.z;if(home.w>=0.)transformed.y-=1.6*there*smoothstep(home.w-.45,home.w,now);')
      if (body) s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW;varying float vKind;uniform float now,there;${head}`)
        .replace('#include <color_fragment>', `#include <color_fragment>\n{vec3 w=vW,c=diffuseColor.rgb;if(vKind<.5){${body}}else if(vKind<1.5){${thing}}diffuseColor.rgb=c;}`)
    }
    m.customProgramCacheKey = () => key + id + has; return m
  }
  const lamp = (m: T.MeshStandardMaterial) => Object.defineProperty(m.clone(), 'emissiveIntensity', { get: () => m.emissiveIntensity, set: () => {} }) // It still lights up in the evening.
  const skin = (has: boolean) => hook(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.86 }), color, has, 'skin'), pane = [kit.window, kit.windowOff].map((m) => hook(lamp(m as T.MeshStandardMaterial), '', true, 'pane')), depth = hook(new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking }), '', true, 'depth')
  const swap = (m: T.Mesh, mine: T.Material) => { let was = m.material; Object.defineProperty(m, 'material', { configurable: true, get: () => (root.visible ? mine : was), set: (v) => { was = v } }); Object.defineProperty(m, 'customDepthMaterial', { configurable: true, get: () => (root.visible ? depth : undefined), set: () => {} }) }
  swap(map, skin(true)); for (const m of panes) swap(m, pane[m.material === kit.window ? 0 : 1])
  return u
}
/** Trains, cars, buses and boats, and the harbour of Ystad, where the last letter has to be, are out of sight while they are where `where` says so. The mills go on. Their places are only known once the map runs, so this asks every time. */
export function quiet({ root }: Pick<Stagehand, 'root'>, where: (x: number, z: number) => boolean) {
  const land = ground(), spots = (['ales', 'ven', 'nimis', 'lund', 'stork', 'spettekaka', 'apples', 'malmo'] as const).map((k) => land.spot(k)), at = V(), found: T.Object3D[] = [], look = (o: T.Object3D) => { if (o === root) return; if (o.userData.live) found.push(o); else o.children.forEach(look) }
  look(root.parent!); const all = found.filter((o) => o.position.y !== 0.74 && !spots.some((s) => Math.hypot(o.position.x - s.x, o.position.z - s.z) < 0.02))
  for (const o of all) away(root, o, () => { at.setFromMatrixPosition(o.matrixWorld); return where(at.x, at.z) })
}
/** The sails of the windmills, the nearest one first, with the hub `at` and the `foot` of the mill. They turn by themselves, so a mill that steps aside has to take them along: `away`. */
export function mills({ root }: Pick<Stagehand, 'root'>, x = 0, z = 0) {
  const all: { o: T.Object3D; at: T.Vector3; foot: T.Vector3 }[] = []; root.parent!.updateMatrixWorld(true)
  root.parent!.traverse((o) => { if (o.userData.live && o.position.y === 0.74) all.push({ o, at: V().setFromMatrixPosition(o.matrixWorld), foot: V(0, -0.74, -0.2).applyMatrix4(o.parent!.matrixWorld.clone().multiply(new T.Matrix4().setPosition(o.position))) }) })
  return all.sort((a, b) => Math.hypot(a.at.x - x, a.at.z - z) - Math.hypot(b.at.x - x, b.at.z - z))
}
/** The ground with the roads and rails on it, for what is laid over the county. */
export const over = () => { const { floor, ways } = ground(), pts = ways.filter((w) => w.kind !== 'river').flatMap((w) => w.pts); return (x: number, z: number) => { let y = Math.max(0.03, floor(x, z)); for (const p of pts) if (Math.abs(p.x - x) < 0.14 && Math.abs(p.z - z) < 0.14) y = Math.max(y, p.y + 0.06); return y } }
/** What a line over the county runs into: `at` of the first point of it that comes within `r`, or -1. */
export const inWay = (line: { x: number; z: number; at: number; r: number }[]) => (x: number, z: number) => { for (const p of line) if (Math.abs(p.x - x) < p.r && Math.abs(p.z - z) < p.r && Math.hypot(p.x - x, p.z - z) < p.r) return p.at; return -1 }
