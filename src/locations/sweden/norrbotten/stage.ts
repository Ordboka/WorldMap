// What the celebrations of Norrbotten share: the county itself as an actor. Its ground can take another colour, trees, houses and drifting ice step aside, and there is a way to drive along anything.
import * as T from 'three'
import { paint } from '@/engine/bake'
import { dice } from '@/engine/ease'
import type { Stroke } from '@/engine/letters'
import type { P2 } from '@/engine/kit'
import type { Stagehand } from '@/engine/party'
import { V, away, crowd, mould } from '@/engine/stagecraft'
import { ground } from './ground'

export const floor = (x: number, z: number) => Math.max(0.02, ground().floor(x, z))
export const isTall = () => typeof innerWidth !== 'undefined' && innerWidth / innerHeight < 0.8
/** Trains, cars and clouds go on during a show and would run right through it. The cars are known by their size. */
export function hush({ root }: Stagehand) { root.parent?.traverse((o) => { if (o.name.startsWith('vehicle') || (o.parent === root.parent && o.scale.x === 0.42)) away(root, o) }); root.parent?.children.forEach((o) => { if (o !== root && o.userData.live && o.position.y > 4.5) away(root, o) }) }

/** What a corner of the map belongs to. */
export const GROUND = 0, TREE = 1, HOUSE = 2, ICE = 3, OTHER = 4
/** The map has been melted into one mesh. This finds its trees, houses and drifting ice again, and says for every corner what it belongs to. */
export function county({ root, kit }: Stagehand) {
  const world = root.parent!, meshes = world.children.filter((o): o is T.Mesh => o instanceof T.Mesh && !(o instanceof T.InstancedMesh)), size = (m: T.Mesh) => m.geometry.attributes.position.count, land = ground()
  const map = meshes.filter((m) => m.material === paint).sort((a, b) => size(b) - size(a))[0], panes = meshes.filter((m) => m.material === kit.window || m.material === kit.windowOff)
  // A new thing begins where the index never looks back again.
  const parts = (g: T.BufferGeometry) => { const ix = g.index!.array, n = ix.length, least = new Uint32Array(n + 1); least[n] = 4e9; for (let i = n - 1; i >= 0; i--) least[i] = Math.min(least[i + 1], ix[i]); const out: [number, number][] = []; let from = 0, top = 0; for (let i = 0; i < n; i += 3) { if (i && least[i] > top) { out.push([from, top]); from = least[i] } top = Math.max(top, ix[i], ix[i + 1], ix[i + 2]) } out.push([from, top]); return out }
  let tree = { x: 99, z: 99 }
  const near = (x: number, z: number) => land.homes.find((h) => Math.hypot(h.x - x, h.z - z) < 0.36), marks = (m: T.Mesh, glass: boolean) => {
    const p = m.geometry.attributes.position, home = new Float32Array(p.count * 4)
    for (const [a, b] of parts(m.geometry)) {
      let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let v = a; v <= b; v++) { const x = p.getX(v), z = p.getZ(v); x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z) }
      const x = (x0 + x1) / 2, z = (z0 + z1) / 2, wide = Math.max(x1 - x0, z1 - z0), h = wide < 0.8 ? near(x, z) : undefined; let of: number[]
      if (b - a === 2 && !glass && [a, a + 1, b].every((v) => Math.abs(p.getY(v) - land.floor(p.getX(v), p.getZ(v))) < 0.02)) of = [x, z, GROUND]
      else if (h) of = [h.x, h.z, HOUSE]
      else if (b - a === 2) of = [x, z, OTHER] // sleepers and the white lines on a road
      else if (glass || wide > 0.8) of = [x, z, OTHER]
      else if (land.height(x, z) < 0) of = [x, z, ICE]
      else { if (Math.hypot(tree.x - x, tree.z - z) > 0.13) tree = { x, z }; of = [tree.x, tree.z, TREE] }
      for (let v = a; v <= b; v++) home.set([...of, -1], v * 4)
    }
    m.geometry.setAttribute('home', new T.BufferAttribute(home, 4)); return m
  }
  if (!map.geometry.attributes.home) { marks(map, false); panes.forEach((m) => marks(m, true)) }
  /** Whatever stands where `at` gives a number of seconds goes into the ground at that second. */
  const aside = (at: (x: number, z: number, kind: number) => number) => { const known = new Map<string, number>(); return [map, ...panes].map((m) => { const h = m.geometry.attributes.home, w = new Float32Array(h.count); for (let v = 0; v < h.count; v++) { const kind = h.getZ(v), k = `${h.getX(v)},${h.getY(v)}`; if (kind === GROUND || kind === OTHER) { w[v] = -1; continue } let when = known.get(k); if (when === undefined) known.set(k, (when = at(h.getX(v), h.getY(v), kind))); w[v] = when } return w }) }
  return { map, panes, aside }
}
export type County = ReturnType<typeof county>
let shows = 0
/** While the show is on, the real map goes through this: `w` is where a corner is and `home` what it belongs to (x, z, kind). `color` may change `c`, whose own colour is `was`, and add `glow`. `gone` is what `aside` gave, and `clock` the time of the show. */
export function repaint({ root }: Stagehand, { map, panes }: County, clock: { value: number }, uniforms: Record<string, T.IUniform>, { head = '', color = '', gone }: { head?: string; color?: string; gone?: Float32Array[] }) {
  const id = `norrbotten ${shows++}`, sink = `leave${shows}`, noise = 'float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}'
  const hook = (m: T.Material, body: string, part: string) => {
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, uniforms, { clock })
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec4 home;${gone ? `attribute float ${sink};` : ''}uniform float clock;varying vec3 vW;varying vec4 vHome;`).replace('#include <begin_vertex>', `#include <begin_vertex>\nvHome=home;vW=position;${gone ? `if(${sink}>=0.){float k=clamp((clock-${sink})/.45,0.,1.);transformed.y-=1.5*k*k;}` : ''}`)
      if (body) s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform float clock;varying vec3 vW;varying vec4 vHome;\n${noise}\n${head}`).replace('#include <color_fragment>', `#include <color_fragment>\nvec3 w=vW,c=diffuseColor.rgb,was=c,glow=vec3(0.);float kind=floor(vHome.z+.5),up=abs(normalize(cross(dFdx(vW),dFdy(vW))).y);{${body}}diffuseColor.rgb=c;`).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=glow;')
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
/** Another time of the year on the real ground: the snow goes, the birches get leaves, and only the high mountains stay white. `turn` is how far that has come. Whatever `more` paints comes on top, on ground that is ours. */
export function season(stage: Stagehand, map: County, clock: { value: number }, turn: { value: number }, [low, high, dry, leaf]: [low: string, high: string, dry: string, leaf: string], { head = '', more = '', uniforms = {}, gone }: { head?: string; more?: string; uniforms?: Record<string, T.IUniform>; gone?: Float32Array[] } = {}) {
  const v = (c: string) => { const k = new T.Color(c); return `vec3(${k.r.toFixed(3)},${k.g.toFixed(3)},${k.b.toFixed(3)})` }, land = ground(), ours = { value: chart((x, z) => (land.own(x, z) ? 1 : 0)) }
  repaint(stage, map, clock, { turn, ours, ...uniforms }, { gone, head: `uniform float turn;uniform sampler2D ours;${head}`, color: `
    if(kind==0.&&texture2D(ours,w.xz/40.+.5).r>.5){float a=nn(w.xz*.9),b=nn(w.xz*3.1+7.);vec3 g=mix(${v(low)},${v(high)},smoothstep(.3,.75,a*.7+b*.3));g=mix(g,${v(dry)},smoothstep(.62,.8,nn(w.xz*.55+20.)));g=mix(g*(.86+.2*up),was,smoothstep(1.15,1.75,w.y+.4*b));c=mix(was,g,smoothstep(a*.6,a*.6+.4,turn));${more}}
    if(kind==1.&&was.b>.9)c=mix(was,vec3(.055,.13,.085),smoothstep(.2,.7,turn));` })
  // And the ice on the lakes is water.
  const blue = stage.kit.water('#23699a', '#7fc4d8'); for (const { ring, y } of land.lakes) { const s = ring.reduce((a, [x, z], i) => { const [u, v] = ring.at(i - 1)!; return a + u * z - x * v }, 0) > 0 ? 1 : -1, r = ring.map(([x, z], i): P2 => { const [a, b] = [ring.at(i - 1)!, ring[(i + 1) % ring.length]], dx = b[0] - a[0], dz = b[1] - a[1], d = Math.hypot(dx, dz) || 1, u = x + (s * dz * 0.1) / d, v = z - (s * dx * 0.1) / d, k = Math.min(1, 18.85 / Math.hypot(u, v)); return [u * k, v * k] }); if (ring.some(([x, z]) => Math.hypot(x, z) < 18.5)) stage.kit.area(stage.root, blue, r, { y: y - 0.008, h: 0.02, soft: false }).name = 'a lake' }
  const g = map.map.geometry, col = g.attributes.color, home = g.attributes.home, pos = g.attributes.position, trunk = new T.Color('#f4f1ea'), found = new Map<string, [T.Vector3, number, number]>()
  for (let i = 0; i < col.count; i++) if (home.getZ(i) === TREE && Math.abs(col.getX(i) - trunk.r) + Math.abs(col.getY(i) - trunk.g) + Math.abs(col.getZ(i) - trunk.b) < 0.01) { const k = `${home.getX(i)},${home.getY(i)}`, y = pos.getY(i), o = found.get(k); if (!o) found.set(k, [V(home.getX(i), y, home.getY(i)), y, gone ? gone[0][i] : -1]); else { o[0].y = Math.min(o[0].y, y); o[1] = Math.max(o[1], y) } }
  const all = [...found.values()], crowns = crowd(stage.root, mould((m) => { stage.kit.ball(m, '#ffffff', 0.5, 0, 0.62, 0, 0.6); stage.kit.ball(m, '#dddddd', 0.36, 0.22, 0.42, 0.12, 0.34); stage.kit.ball(m, '#eeeeee', 0.34, -0.22, 0.45, 0.05, 0.36) }), all.length), q = new T.Quaternion(), tone = new T.Color(leaf), at = V()
  all.forEach((_, i) => crowns.tint(i, new T.Color(tone).multiplyScalar(0.8 + 0.4 * dice(i, 3)))); crowns.mesh.castShadow = true
  return (t: number) => { all.forEach(([p, top, off], i) => { const h = top - p.y, away = off < 0 ? 0 : Math.min(1, Math.max(0, (t - off) / 0.45)); crowns.put(i, at.copy(p).setY(p.y + h * 0.35 - 1.5 * away * away), q, h * 1.35 * Math.min(1, Math.max(0, turn.value * 1.6 - 0.5 * dice(i, 5)))) }); crowns.send() }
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
/** A flat ribbon along a line, `half` wide to each side, that grows. `skip` says where there is none. */
export function ribbon(parent: T.Object3D, { pts, far }: Track, half: number, material: T.Material, { over = 0, from = 0, skip = () => false as boolean, side = 0 }: { over?: number; from?: number; skip?: (i: number) => boolean; side?: number } = {}) {
  const pos: number[] = [], ix: number[] = [], ends: number[] = [], d = V(); let sum = 0
  pts.forEach((p, i) => { d.subVectors(pts[Math.min(pts.length - 1, i + 1)], pts[Math.max(0, i - 1)]); const l = Math.hypot(d.x, d.z) || 1; for (const e of [-1, 1]) { const o = side + e * half; pos.push(p.x - (d.z / l) * o, p.y + over, p.z + (d.x / l) * o) } if (i && far[i] > from && !skip(i) && !skip(i - 1)) { const q = i * 2 - 2; ix.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); sum += 6 } ends.push(sum) })
  const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setAttribute('normal', new T.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)).setIndex(ix), m = new T.Mesh(g, material); m.userData.keep = m.userData.ghost = true; m.frustumCulled = false; m.receiveShadow = true; parent.add(m)
  return { m, shown(head: number) { let a = 0, b = far.length - 1; while (a < b) { const c = (a + b + 1) >> 1; if (far[c] <= head) a = c; else b = c - 1 } m.visible = ends[a] > 0; g.setDrawRange(0, ends[a]) } }
}
