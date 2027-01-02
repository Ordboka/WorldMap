// What several of the shows of Västra Götaland share: the name, the county itself as an actor (its ground can change, its trees and houses step aside), quiet traffic, and a crane that costs next to nothing.
import * as T from 'three'
import { paint } from '@/engine/bake'
import type { Kit, P2 } from '@/engine/kit'
import type { Stroke } from '@/engine/letters'
import type { Stagehand } from '@/engine/party'
import { V, away } from '@/engine/stagecraft'
import { ground } from './ground'

export const NAME = 'VÄSTRA\nGÖTALAND'
/** The strokes line by line, for whoever writes both at the same time. Letter 6 is the end of the first line. */
export const lines = (s: Stroke[]) => [s.filter((q) => q.letter < 6), s.filter((q) => q.letter > 6)]
/** A phone is too narrow for the name in one line. */
export const isTall = () => typeof innerWidth !== 'undefined' && innerWidth / innerHeight < 0.8
/** A colour for a shader. */
export const glsl = (hex: string) => { const c = new T.Color(hex); return `vec3(${[c.r, c.g, c.b].map((v) => v.toFixed(3)).join()})` }
export const NOISE = 'float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}'

/** A crane of about 200 triangles that looks along +x, .5 tall. For crowds: one mould for every pose. */
export function bird(kit: Kit, g: T.Object3D, pose: 'up' | 'down' | 'stand' | 'eat' | 'bow' | 'leap') {
  const GREY = '#c3cad0', DARK = '#33373f', fly = pose === 'up' || pose === 'down', ball = new T.SphereGeometry(1, 7, 5), rod = (c: string, a: [number, number, number], b: [number, number, number], r: number, r2 = r) => { const d = new T.Vector3(...b).sub(new T.Vector3(...a)), l = d.length(), m = kit.mesh(g, new T.CylinderGeometry(r2, r, l, 5).translate(0, l / 2, 0), c, ...a); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); return m }
  const Y = fly ? 0 : 0.26, tip = pose === 'bow' ? -0.4 : pose === 'leap' ? 0.35 : 0, egg = (c: string, x: number, y: number, z: number, a: number, b: number, d: number) => { const m = kit.mesh(g, ball, c, x, y, z); m.scale.set(a, b, d); return m }
  egg(GREY, 0, Y, 0, 0.125, 0.062, 0.062).rotation.z = fly ? 0 : 0.25 + tip; egg(DARK, -0.12, Y - 0.035 - tip * 0.05, 0, 0.055, 0.05, 0.05)
  const s: [number, number, number] = [0.09, Y + 0.03 + tip * 0.08, 0], h: [number, number, number] = fly ? [0.3, 0.03, 0] : pose === 'eat' ? [0.23, 0.06, 0] : pose === 'bow' ? [0.27, 0.12, 0] : pose === 'leap' ? [0.12, 0.52, 0] : [0.14, 0.47, 0], mid: [number, number, number] = [(s[0] + h[0]) / 2 + (fly ? 0 : 0.03), (s[1] + h[1]) / 2, 0]
  rod('#f4f5f2', s, mid, 0.024, 0.018); rod(DARK, mid, h, 0.018, 0.015); egg(DARK, ...h, 0.03, 0.023, 0.021); egg('#e03a2c', h[0] - 0.004, h[1] + 0.017, 0, 0.021, 0.012, 0.016)
  const down = pose === 'eat' || pose === 'bow', up = pose === 'leap'; rod('#c9b67e', [h[0] + 0.015, h[1], 0], down ? [h[0] + 0.05, h[1] - 0.075, 0] : up ? [h[0] + 0.05, h[1] + 0.075, 0] : [h[0] + 0.105, h[1] - 0.004, 0], 0.011, 0.002)
  for (const z of [-0.025, 0.025]) fly ? rod('#4a4640', [-0.1, -0.01, z], [-0.32, -0.02, z], 0.009) : rod('#4a4640', [0, Y - 0.03, z], [up ? -0.03 : 0.01, 0, z], 0.01)
  if (fly || up || pose === 'bow') for (const q of [-1, 1]) { const w = kit.group(g, 0, Y + 0.03, 0), leaf = (c: string, p: P2[]) => kit.area(w, c, p.map(([x, z]): P2 => [x, q * z]), { y: 0, h: 0.012, soft: false }); leaf(GREY, [[0.08, 0.03], [0.1, 0.2], [-0.05, 0.22], [-0.09, 0.03]]); leaf(DARK, [[0.1, 0.2], [0.06, 0.36], [-0.05, 0.35], [-0.05, 0.22]]); w.rotation.x = -q * (pose === 'up' ? 0.55 : pose === 'down' ? -0.3 : up ? 0.95 : 0.35) }
  else for (const q of [-1, 1]) egg('#9aa2aa', -0.03, Y + 0.004, q * 0.045, 0.11, 0.042, 0.022).rotation.z = 0.28
}

/** What a corner of the map belongs to: the ground, a tree or a house, or a road or anything else that stays. */
const GROUND = 0, THING = 1, OTHER = 4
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
/** While the show is on, the map also goes through this: `now` in the shader is the clock and `there` how much of the show is on. `color` may change the colour `c` of the ground at `w`, `thing` that of trees and houses, and `shape` moves the ground itself: `transformed`. */
export function repaint({ kit, root }: Stagehand, { map, panes }: ReturnType<typeof county>, key: string, uniforms: Record<string, T.IUniform>, head = '', color = '', thing = '', shape = '') {
  const u = { now: { value: 0 }, there: { value: 0 }, ...uniforms }, hook = (m: T.Material, body: string, has: boolean, id: string) => {
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u)
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${has ? 'attribute vec4 home;' : 'const vec4 home=vec4(0.,0.,4.,-1.);'}varying vec3 vW;varying float vKind;uniform float now,there;`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>\nvec3 w=(modelMatrix*vec4(position,1.)).xyz;vW=w;vKind=home.z;if(home.z<.5){${shape}}if(home.w>=0.)transformed.y-=1.6*there*smoothstep(home.w-.45,home.w,now);`)
      if (body) s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW;varying float vKind;uniform float now,there;\n${NOISE}${head}`)
        .replace('#include <color_fragment>', `#include <color_fragment>\n{vec3 w=vW,c=diffuseColor.rgb;if(vKind<.5){${body}}else if(vKind<1.5){${thing}}diffuseColor.rgb=c;}`)
    }
    m.customProgramCacheKey = () => key + id + has; return m
  }
  const lamp = (m: T.MeshStandardMaterial) => Object.defineProperty(m.clone(), 'emissiveIntensity', { get: () => m.emissiveIntensity, set: () => {} }) // It still lights up in the evening.
  const skin = hook(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.86 }), color, true, 'skin'), pane = [kit.window, kit.windowOff].map((m) => hook(lamp(m as T.MeshStandardMaterial), '', true, 'pane')), depth = hook(new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking }), '', true, 'depth')
  const swap = (m: T.Mesh, mine: T.Material) => { let was = m.material; Object.defineProperty(m, 'material', { configurable: true, get: () => (root.visible ? mine : was), set: (v) => { was = v } }); Object.defineProperty(m, 'customDepthMaterial', { configurable: true, get: () => (root.visible ? depth : undefined), set: () => {} }) }
  swap(map, skin); for (const m of panes) swap(m, pane[m.material === kit.window ? 0 : 1])
  return Object.assign(u, { skin })
}
/** The ground with the roads, rails and lakes on it, for what is laid over the county. */
export const over = () => { const { floor, ways, near } = ground(), pts = ways.filter((w) => w.kind !== 'river').flatMap((w) => w.pts); return (x: number, z: number) => { let y = Math.max(0.03, floor(x, z), (near(x, z, 0.03)?.l.y ?? 0) + 0.01); for (const p of pts) if (Math.abs(p.x - x) < 0.14 && Math.abs(p.z - z) < 0.14) y = Math.max(y, p.y + 0.06); return y } }

/** How far a spot is from the lines of a name on the land: under `r` or 9. */
export function reachOf(strokes: Stroke[], put: (x: number, y: number) => T.Vector3, r = 0.7) {
  const dots = strokes.flatMap((s) => { const n = Math.ceil(s.long / 0.06); return Array.from({ length: n + 1 }, (_, k) => { const a = s.at(k / n), p = put(a.x, a.y); return [p.x, p.z] }) })
  return (x: number, z: number) => { let far = 9; for (const [a, b] of dots) if (Math.abs(a - x) < r && Math.abs(b - z) < r) far = Math.min(far, Math.hypot(a - x, b - z)); return far }
}
/** A picture of the whole map for a shader: read it at `w.xz/40.+.5`. */
export function chart(value: (x: number, z: number) => number, wide = 400) {
  const data = new Uint8Array(wide * wide); for (let j = 0; j < wide; j++) for (let i = 0; i < wide; i++) data[j * wide + i] = Math.round(255 * Math.min(1, Math.max(0, value(((i + 0.5) / wide - 0.5) * 40, ((j + 0.5) / wide - 0.5) * 40))))
  const t = new T.DataTexture(data, wide, wide, T.RedFormat); t.magFilter = t.minFilter = T.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; return t
}

const SIGHTS = ['falls', 'cranes', 'kinnekulle', 'tanum', 'lacko', 'lobster', 'aqueduct', 'belt']
/** The parts of the map that move by themselves: sails, trains, cars. Their places are only known once the map has run for a moment, so ask in play(). */
function movers(stage: Stagehand) {
  const stay = new Set(SIGHTS.map((id) => stage.target(id))), found: T.Object3D[] = [], look = (o: T.Object3D) => { if (o === stage.root || stay.has(o)) return; if (o.userData.live) found.push(o); else o.children.forEach(look) }; look(stage.root.parent!); return found
}
const at = new T.Vector3()
/** Hides what is inside this circle now, for the whole show. True when there was something. */
export const nearby = (stage: Stagehand, x: number, z: number, r: number) => movers(stage).filter((o) => { at.setFromMatrixPosition(o.matrixWorld); return Math.hypot(at.x - x, at.z - z) < r }).map((o) => away(stage.root, o)).length > 0
/** Traffic is out of sight as long as it is where `where` says so: no train through the letters. True when it is done. */
export const quiet = (stage: Stagehand, where: (x: number, z: number) => boolean) => { const all = movers(stage); all.forEach((o) => away(stage.root, o, () => { at.setFromMatrixPosition(o.matrixWorld); return where(at.x, at.z) })); return all.length > 0 }
