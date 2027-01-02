// What the celebrations of Västerbotten share: people with hats and mouths, and the county itself as an actor. Its snow can go, its birches turn yellow, trees, houses and drifting ice step aside, and there is a way to go along anything.
import * as T from 'three'
import { paint } from '@/engine/bake'
import type { Kit } from '@/engine/kit'
import type { Stroke } from '@/engine/letters'
import type { Stagehand } from '@/engine/party'
import { V, away, band } from '@/engine/stagecraft'
import { doll, limb } from '../shared'
import { SNOW, ground } from './ground'
import { RIME, WARM } from './models'

export const floor = (x: number, z: number) => Math.max(0.02, ground().floor(x, z))
/** Trains, cars, the dogs with their sledge and the clouds go on during a show and would run right through it. Cars and dogs are known by their size. */
export function hush({ root }: Stagehand) { for (const o of root.parent?.children ?? []) if (o !== root && o.userData.live && (o.name.startsWith('vehicle') || o.scale.x === 0.42 || o.children.some((c) => c.scale.x === 0.45) || (o.position.y > 5 && o.position.y < 8))) away(root, o) }
/** Where the ropeway runs, from Kristineberg to Boliden. */
export const line = () => { const l = ground(), a = l.at(65.06, 18.5), b = l.at(64.84, 20.62); return { a: V(a[0], 0, a[1]), b: V(b[0], 0, b[1]), long: Math.hypot(b[0] - a[0], b[1] - a[1]), turn: Math.atan2(b[1] - a[1], b[0] - a[0]) } }
/** A woolly hat with a bobble, its rim at the origin. */
export function woolly(kit: Kit, p: T.Object3D, hat: string, bobble: string) { const g = kit.live(p); kit.ball(g, hat, 0.1, 0, 0.005, 0, 0.078); kit.ring(g, bobble, 0.084, 0.017).rotation.x = Math.PI / 2; kit.ball(g, bobble, 0.034, 0, 0.1, 0); return g }
/** Somebody with arms and a mouth that can open. The head is bare. */
export function local(kit: Kit, p: T.Object3D, coat: string, more: Parameters<typeof doll>[3] = {}) {
  const g = doll(kit, p, coat, { trousers: '#33384a', ...more }), arms = [-1, 1].map((s) => limb(kit, g, coat, s)), mouth = kit.live(g, 0, 0.398, 0.083); kit.ball(mouth, '#6b2433', 0.026, 0, 0, 0, 0.026, 0.012)
  return { g, arms, mouth, gape(k: number) { mouth.visible = k > 0.05; mouth.scale.set(Math.max(0.3, k), Math.max(0.05, k), 1) } }
}

/** What a corner of the map belongs to. */
export const GROUND = 0, TREE = 1, HOUSE = 2, ICE = 3, OTHER = 4, PILLAR = 6, CROWN = 7
/** The map has been melted into one mesh. This finds its trees, houses and drifting ice again, and says for every corner what it belongs to. */
export function county({ root, kit }: Stagehand) {
  const world = root.parent!, meshes = world.children.filter((o): o is T.Mesh => o instanceof T.Mesh && !(o instanceof T.InstancedMesh)), size = (m: T.Mesh) => m.geometry.attributes.position.count, land = ground()
  const map = meshes.filter((m) => m.material === paint).sort((a, b) => size(b) - size(a))[0], panes = meshes.filter((m) => [kit.window, kit.windowOff, kit.lit(WARM), kit.lit('#ffcf7e')].includes(m.material as T.MeshStandardMaterial))
  // A new thing begins where the index never looks back again.
  const parts = (g: T.BufferGeometry) => { const ix = g.index!.array, n = ix.length, least = new Uint32Array(n + 1); least[n] = 4e9; for (let i = n - 1; i >= 0; i--) least[i] = Math.min(least[i + 1], ix[i]); const out: [number, number][] = []; let from = 0, top = 0; for (let i = 0; i < n; i += 3) { if (i && least[i] > top) { out.push([from, top]); from = least[i] } top = Math.max(top, ix[i], ix[i + 1], ix[i + 2]) } out.push([from, top]); return out }
  let tree = { x: 99, z: 99 }
  const way = line(), rime = RIME.map((c) => new T.Color(c)), post = (x: number, z: number) => { const u = ((x - way.a.x) * Math.cos(way.turn) + (z - way.a.z) * Math.sin(way.turn)) / way.long, v = Math.abs((z - way.a.z) * Math.cos(way.turn) - (x - way.a.x) * Math.sin(way.turn)); return v < 0.26 && u > -0.01 && u < 1.01 && Math.abs(u * 18 - Math.round(u * 18)) * (way.long / 18) < 0.1 }
  const near = (x: number, z: number) => land.homes.find((h) => Math.hypot(h.x - x, h.z - z) < 0.36), marks = (m: T.Mesh, glass: boolean) => {
    const p = m.geometry.attributes.position, col = m.geometry.attributes.color, home = new Float32Array(p.count * 4)
    for (const [a, b] of parts(m.geometry)) {
      let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let v = a; v <= b; v++) { const x = p.getX(v), z = p.getZ(v); x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z) }
      const x = (x0 + x1) / 2, z = (z0 + z1) / 2, wide = Math.max(x1 - x0, z1 - z0), h = wide < 0.8 ? near(x, z) : undefined; let of: number[]
      const white = !glass && wide < 0.3 && rime.some((c) => Math.abs(col.getX(a) - c.r) + Math.abs(col.getY(a) - c.g) + Math.abs(col.getZ(a) - c.b) < 0.006)
      if (white) of = [tree.x, tree.z, CROWN] // the leaves come right after their trunk, facet by facet
      else if (b - a === 2 && !glass && [a, a + 1, b].every((v) => Math.abs(p.getY(v) - land.floor(p.getX(v), p.getZ(v))) < 0.02)) of = [x, z, GROUND]
      else if (h) of = [h.x, h.z, HOUSE]
      else if (b - a === 2) of = [x, z, OTHER] // sleepers and the white lines on a road
      else if (land.height(x, z) < 0 && wide < 1.3) of = [x, z, ICE]
      else if (post(x, z)) of = [x, z, PILLAR]
      else if (glass || wide > 0.8) of = [x, z, OTHER]
      else { if (Math.hypot(tree.x - x, tree.z - z) > 0.13) tree = { x, z }; of = [tree.x, tree.z, TREE] }
      for (let v = a; v <= b; v++) home.set([...of, -1], v * 4)
    }
    m.geometry.setAttribute('home', new T.BufferAttribute(home, 4)); return m
  }
  if (!map.geometry.attributes.home) { marks(map, false); panes.forEach((m) => marks(m, true)) }
  /** Whatever stands where `at` gives a number of seconds goes into the ground at that second. */
  const aside = (at: (x: number, z: number, kind: number) => number) => { const known = new Map<string, number>(); return [map, ...panes].map((m) => { const h = m.geometry.attributes.home, w = new Float32Array(h.count); for (let v = 0; v < h.count; v++) { const kind = h.getZ(v), k = `${h.getX(v)},${h.getY(v)},${kind === CROWN ? TREE : kind}`; if (kind === GROUND || kind === OTHER) { w[v] = -1; continue } let when = known.get(k); if (when === undefined) known.set(k, (when = at(h.getX(v), h.getY(v), kind === CROWN ? TREE : kind))); w[v] = when } return w }) }
  return { map, panes, aside }
}
export type County = ReturnType<typeof county>
const glsl = (c: string) => { const k = new T.Color(c); return `vec3(${k.r.toFixed(3)},${k.g.toFixed(3)},${k.b.toFixed(3)})` }
/** What is under the snow, in GLSL: `bare(was, kind, w)` is a corner of the map without it. High up the snow stays. */
const BARE = `vec3 bare(vec3 was,float kind,vec3 w){
  if(kind==0.){float a=nn(w.xz*.9),b=nn(w.xz*3.1+7.);vec3 g=mix(${glsl('#5f8a3c')},${glsl('#86a548')},smoothstep(.3,.75,a*.7+b*.3));g=mix(g,${glsl('#a58a4a')},smoothstep(.6,.8,nn(w.xz*.55+20.)));return mix(g,was,smoothstep(2.2,2.7,w.y+.4*b));}
  if(distance(was,${glsl(SNOW)})<.03)return kind==1.?${glsl('#2a6a5c')}:${glsl('#7a4a42')};
  if(distance(was,${glsl('#cddcf6')})<.03)return ${glsl('#1f5a55')};
  return was;}`
let shows = 0
/** While the show is on, the real map goes through this: `w` is where a corner is and `home` what it belongs to (x, z, kind). `color` may change `c`, whose own colour is `was`, and add `glow`. `gone` is what `aside` gave, and `clock` the time of the show. */
export function repaint({ root }: Stagehand, { map, panes }: County, clock: { value: number }, uniforms: Record<string, T.IUniform>, { head = '', color = '', shape = '', gone }: { head?: string; color?: string; /** GLSL that may move a corner: `transformed`. */ shape?: string; gone?: Float32Array[] }) {
  const id = `vasterbotten ${shows++}`, sink = `leave${shows}`, noise = 'float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}'
  const hook = (m: T.Material, body: string, part: string) => {
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, uniforms, { clock })
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec4 home;${gone ? `attribute float ${sink};` : ''}uniform float clock;varying vec3 vW;varying vec4 vHome;${shape ? `${noise}\n${head}` : ''}`).replace('#include <begin_vertex>', `#include <begin_vertex>\nvHome=home;vW=position;${shape}${gone ? `if(${sink}>=0.){float k=clamp((clock-${sink})/.45,0.,1.);transformed.y-=1.5*k*k;}` : ''}`)
      if (body) s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform float clock;varying vec3 vW;varying vec4 vHome;\n${noise}\n${head}\n${BARE}`).replace('#include <color_fragment>', `#include <color_fragment>\nvec3 w=vW,c=diffuseColor.rgb,was=c,glow=vec3(0.);float kind=floor(vHome.z+.5),up=abs(normalize(cross(dFdx(vW),dFdy(vW))).y);{${body}}diffuseColor.rgb=c;`).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=glow;')
    }
    m.customProgramCacheKey = () => id + part; return m
  }
  const skin = hook(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.86 }), color || 'c=c;', 'skin'), depth = hook(new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking }), '', 'depth')
  for (const [i, m] of [map, ...panes].entries()) {
    if (gone) m.geometry.setAttribute(sink, new T.BufferAttribute(gone[i], 1))
    // Several shows may have been built for one visitor, so each asks whoever was there before.
    const old = Object.getOwnPropertyDescriptor(m, 'material')!, was = () => (old.get ? old.get.call(m) : old.value) as T.Material, mine = i ? hook((was() as T.MeshStandardMaterial).clone(), '', `pane${i}`) : skin; let set: T.Material | undefined
    if (i && !gone) continue
    Object.defineProperty(m, 'material', { configurable: true, get: () => (root.visible ? mine : (set ?? was())), set: (v) => { set = v } })
    if (gone) { const od = Object.getOwnPropertyDescriptor(m, 'customDepthMaterial'); Object.defineProperty(m, 'customDepthMaterial', { configurable: true, get: () => (root.visible ? depth : od?.get?.call(m)), set: () => {} }) }
  }
}
/** A picture of the whole map for a shader: read it at `w.xz/40.+.5`. */
export const chart = (value: (x: number, z: number) => number, wide = 400) => { const data = new Uint8Array(wide * wide); for (let j = 0; j < wide; j++) for (let i = 0; i < wide; i++) data[j * wide + i] = Math.round(255 * Math.min(1, Math.max(0, value(((i + 0.5) / wide - 0.5) * 40, ((j + 0.5) / wide - 0.5) * 40)))); const t = new T.DataTexture(data, wide, wide, T.RedFormat); t.magFilter = t.minFilter = T.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; return t }
/** How far a spot is from these points, and which number the nearest one carries. Further than `cell` away does not count. */
export function reach(dots: [x: number, z: number, at: number][], cell = 0.7) {
  const grid = new Map<number, typeof dots>(), key = (i: number, j: number) => i * 1000 + j
  for (const d of dots) { const k = key(Math.floor(d[0] / cell), Math.floor(d[1] / cell)), l = grid.get(k); if (l) l.push(d); else grid.set(k, [d]) }
  return (x: number, z: number) => { let far = cell, at = -1; const i = Math.floor(x / cell), j = Math.floor(z / cell); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const d of grid.get(key(i + a, j + b)) ?? []) { const e = Math.hypot(d[0] - x, d[1] - z); if (e < far) { far = e; at = d[2] } } return { far, at } }
}
/** The strokes as points on the map. */
export const spread = (strokes: Stroke[], put: (x: number, y: number) => T.Vector3, at: (stroke: number, k: number) => number) => strokes.flatMap((s, i) => { const n = Math.ceil(s.long / 0.05); return Array.from({ length: n + 1 }, (_, k): [number, number, number] => { const a = s.at(k / n), p = put(a.x, a.y); return [p.x, p.z, at(i, k / n)] }) })

export type Track = ReturnType<typeof track>
/** A line to drive along, through points a small step apart. */
export function track(pts: T.Vector3[]) {
  const far = [0]; for (let i = 1; i < pts.length; i++) far.push(far[i - 1] + pts[i].distanceTo(pts[i - 1]))
  const long = far[far.length - 1], at = (d: number, out = V()) => { const x = Math.min(long, Math.max(0, d)); let a = 0, b = pts.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (far[m] <= x) a = m; else b = m } return out.lerpVectors(pts[a], pts[b], (x - far[a]) / (far[b] - far[a] || 1)) }, a = V(), b = V()
  return { pts, far, long, at, /** The rotation.y of something that points along +x, `r` long. */ turn(d: number, r = 0.15) { at(Math.max(0, d - r), a); at(Math.min(long, d + r), b); return Math.atan2(-(b.z - a.z), b.x - a.x) }, /** How steep it is. */ tilt(d: number, r = 0.15) { at(Math.max(0, d - r), a); at(Math.min(long, d + r), b); return Math.atan2(b.y - a.y, Math.hypot(b.x - a.x, b.z - a.z) || 1) } }
}
/** Rounds off a way through these places and lays it on the ground. */
export const lay = (spots: [number, number][], up: (x: number, z: number) => number, step = 0.1) => { const c = new T.CatmullRomCurve3(spots.map(([x, z]) => V(x, 0, z)), false, 'centripetal'); c.arcLengthDivisions = 600; return c.getSpacedPoints(Math.max(2, Math.round(c.getLength() / step))).map((p) => p.setY(up(p.x, p.z))) }
/** Rivers, roads and rails lie on top of a name that is painted on the ground. Where the strokes cross one, this lays them over it. One band for each letter. */
export function crossings(root: T.Object3D, letters: { own: Stroke[]; starts: number[] }[], put: (x: number, y: number) => T.Vector3, color: string, half: number) {
  const { ways, near } = ground(), pts = ways.flatMap((w) => w.pts.map((p) => ({ x: p.x, z: p.z, y: p.y, r: w.wide / 2 + 0.13 }))), paint = new T.MeshStandardMaterial({ color, roughness: 0.95, side: T.DoubleSide })
  const over = (x: number, y: number) => { const v = put(x, y), low = v.y; let top = -1; for (const p of pts) if (Math.abs(p.x - v.x) < p.r && Math.hypot(p.x - v.x, p.z - v.z) < p.r) top = Math.max(top, p.y + 0.075); const l = near(v.x, v.z, 0.04); if (l) top = Math.max(top, l.l.y + 0.02); return v.setY(top < 0 ? low - 0.06 : Math.max(top, low + 0.02)) }
  return letters.map(({ own, starts }) => band(root, own, starts, paint, { half, step: 0.03, put: over }))
}
/** The snow around these sights and secrets goes too, as `front` moves away from `from`. */
export function thaw({ root, target }: Stagehand, ids: string[], front: { value: number }, from: { x: number; z: number }) {
  const sheets = ids.map((id) => {
    const g = target(id), m = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.86 }), k = { value: 0 }; m.onBeforeCompile = (s) => { s.uniforms.gone = k; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float high;').replace('#include <begin_vertex>', '#include <begin_vertex>\nhigh=position.y;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float high;uniform float gone;').replace('#include <color_fragment>', `#include <color_fragment>\nif(distance(diffuseColor.rgb,${glsl(SNOW)})<.05)diffuseColor.rgb=mix(diffuseColor.rgb,high<.06?${glsl('#7f9c45')}:${glsl('#7a4a42')},gone);`) }; m.customProgramCacheKey = () => 'vasterbotten thaw'
    g.traverse((o) => { if (!(o instanceof T.Mesh) || o.material !== paint) return; let was = o.material as T.Material; Object.defineProperty(o, 'material', { configurable: true, get: () => (root.visible ? m : was), set: (v) => { was = v } }) }); return { k, d: Math.hypot(g.position.x - from.x, g.position.z - from.z) }
  })
  return () => sheets.forEach(({ k, d }) => (k.value = Math.min(1, Math.max(0, (front.value - d) / 1.5))))
}
