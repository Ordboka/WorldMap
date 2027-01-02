// What the celebrations of the county share: a name on the real ground, and the county itself as an actor: its hills, trees, houses, windows and lakes can take another colour, light up, bend or step aside.
import * as T from 'three'
import { paint } from '@/engine/bake'
import type { Kit, P2 } from '@/engine/kit'
import { ink } from '@/engine/landscape'
import { arc, bends, dots, spell, type Stroke } from '@/engine/letters'
import type { Stagehand } from '@/engine/party'
import { V, away, pen } from '@/engine/stagecraft'
import { doll, limb } from '../shared'
import { ground } from './ground'

export const NAME = 'JÖNKÖPING', UP = V(0, 1, 0)
/** The map opens at yaw 6. This is what to turn the camera by to look from `yaw`. */
export const from = (yaw: number) => yaw - 6
type Own = NonNullable<Parameters<typeof spell>[2]>
/** Letters with round corners, for whatever does not like to be folded. */
export const ROUND: Own = {
  N: [0.68, () => [bends(0.075, [0.01, 0], [0.01, 1.2], [0.67, -0.2], [0.67, 1])]],
  K: [0.62, (p) => [p([0.01, 0], [0.01, 1]), bends(0.05, [0.58, 1], [0.05, 0.47], [0.61, 0])]],
  P: [0.6, () => [arc(bends(0.09, [0.01, 0], [0.01, 1], [0.3, 1]), 0.3, 0.72, 0.29, 0.28, 90, -90).lineTo(0.13, 0.44) as T.Path]],
  G: [0.74, (p) => [arc(p(), 0.38, 0.5, 0.38, 0.5, 50, 318).lineTo(0.71, 0.4).lineTo(0.69, 0.45).lineTo(0.64, 0.47).lineTo(0.42, 0.47) as T.Path]],
}
/** What to stand on: the ground as it is drawn, or the water of a lake. */
export const floor = (x: number, z: number) => { const l = ground().near(x, z, 0.1), y = ground().floor(x, z); return l && l.d < 0.03 ? Math.max(y, l.l.y) : Math.max(0.05, y) }
/** Everyday trains, cars and clouds would go right through it, and so would the mist where `fog` says so, and the smoke of a house that has made room for a `name`. */
export function hush({ root }: Stagehand, fog: (x: number, z: number) => boolean = () => false, name?: { blocks(x: number, z: number, r?: number): unknown }) {
  const sights = (['polkagris', 'chaparral', 'mower', 'match', 'lan'] as const).map((k) => ground().spot(k)); if (name) root.parent?.children.forEach((o) => { const { x, z } = o.position; if (o !== root && o.userData.live && !o.name && o.scale.x !== 0.42 && name.blocks(x, z, 0.6) && sights.every((s) => Math.hypot(s.x - x, s.z - z) > 0.01)) away(root, o) })
  root.parent?.children.forEach((o) => { if (o === root) return; if (o instanceof T.Sprite) return; if (o.userData.live && (o.name.startsWith('vehicle') || o.scale.x === 0.42 || o.position.y > 5)) away(root, o); else if (o.userData.live && fog(o.position.x, o.position.z)) { let misty = false; o.traverse((q) => { if (q instanceof T.Mesh && (q.material as T.Material).transparent && (q.material as T.MeshStandardMaterial).map) misty = true }); if (misty) away(root, o) } })
  root.parent?.traverse((o) => { if (o.name.startsWith('vehicle')) away(root, o) })
}

/** The name on the real land or water. `yaw` is where it is read from, `deep` stretches it away from there because it is seen at a slant, and `bow` bends its line (x runs from -1 to 1). `glsl` turns `w.xz` into letters for `ink`. */
export function nameOn(stage: Stagehand, { at, wide, deep = 1.3, yaw = 0, own, bow = 0, y = floor }: { at: P2; wide: number; deep?: number; yaw?: number; own?: Own; bow?: number; y?: (x: number, z: number) => number }) {
  const { strokes, wide: letters } = spell(NAME, stage, own), size = wide / letters, c = Math.cos((yaw * Math.PI) / 180), s = Math.sin((yaw * Math.PI) / 180), line = pen(strokes, 0.3)
  const put = (x: number, h: number, z = 0, out = V()) => { const u = x * size, e = (2 * x) / letters, v = -h * size * deep + bow * (1 - e * e); out.set(at[0] + u * c + v * s, 0, at[1] - u * s + v * c); return out.setY(y(out.x, out.z) + z * size) }
  const spots: [number, number, number][] = strokes.flatMap((q, i) => { const n = Math.ceil(q.long / 0.03); return Array.from({ length: n + 1 }, (_, k): [number, number, number] => { const a = q.at(k / n), p = put(a.x, a.y); return [p.x, p.z, line.starts[i] + (k / n) * q.long] }) }), cell = 0.8, grid = new Map<number, typeof spots>(), key = (i: number, j: number) => i * 1000 + j
  for (const d of spots) { const k = key(Math.floor(d[0] / cell), Math.floor(d[1] / cell)), l = grid.get(k); if (l) l.push(d); else grid.set(k, [d]) }
  /** How far a spot is from the letters, and how far the pen had come there. Further than .8 does not count. */
  const near = (x: number, z: number) => { let far = cell, pen = 0; const i = Math.floor(x / cell), j = Math.floor(z / cell); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const d of grid.get(key(i + a, j + b)) ?? []) { const e = Math.hypot(d[0] - x, d[1] - z); if (e < far) { far = e; pen = d[2] } } return { far, pen } }
  const sheet = ink(strokes, line.starts, letters + 0.1, 1.5), f = (n: number) => n.toFixed(5)
  return {
    strokes, size, wide: letters, put, near, line, map: { value: sheet.map as T.Texture },
    /** Is it on a letter, or does it stand in front of one? */
    blocks: (x: number, z: number, r = 0.3) => { const q = [0, 0.22, 0.44].map((d, i) => ({ ...near(x - s * d, z - c * d), i })).reduce((a, b) => (b.far + b.i * 0.04 < a.far + a.i * 0.04 ? b : a)); return q.far + q.i * 0.04 < r ? q : undefined },
    glsl: (tex: string) => `vec2 d0=w.xz-vec2(${f(at[0])},${f(at[1])});float lu=dot(d0,vec2(${f(c)},${f(-s)}))/${f(size)},le=lu*${f(2 / letters)},lv=-(dot(d0,vec2(${f(s)},${f(c)}))-${f(bow)}*(1.-le*le))/${f(size * deep)};vec2 iv=${sheet.uv('lu', 'lv')};vec4 I=texture2D(${tex},clamp(iv,0.,1.));if(iv.x<0.||iv.y<0.||iv.x>1.||iv.y>1.)I=vec4(9.,0.,0.,0.);`,
  }
}
export type Name = ReturnType<typeof nameOn>

/** What a corner of the map belongs to. */
const GROUND = 0, TREE = 1, HOUSE = 2, OTHER = 3
/** The map has been melted into one mesh. This finds the trees and houses in it again, once: x, z, kind, and how high it stands. */
function county({ root, kit }: Stagehand) {
  const land = ground(), meshes = root.parent!.children.filter((o): o is T.Mesh => o instanceof T.Mesh && !(o instanceof T.InstancedMesh)), size = (m: T.Mesh) => m.geometry.attributes.position.count
  const map = meshes.filter((m) => m.material === paint).sort((a, b) => size(b) - size(a))[0], panes = meshes.filter((m) => m.material === kit.window || m.material === kit.windowOff), lakes = meshes.filter((m) => (m.material as T.Material).userData.water)
  if (map.geometry.attributes.home) return { map, panes, lakes }
  // A new thing begins where the index never looks back again.
  const parts = (g: T.BufferGeometry) => { const ix = g.index!.array, n = ix.length, least = new Uint32Array(n + 1); least[n] = 4e9; for (let i = n - 1; i >= 0; i--) least[i] = Math.min(least[i + 1], ix[i]); const out: P2[] = []; let from = 0, top = 0; for (let i = 0; i < n; i += 3) { if (i && least[i] > top) { out.push([from, top]); from = least[i] } top = Math.max(top, ix[i], ix[i + 1], ix[i + 2]) } out.push([from, top]); return out }
  const closest = (x: number, z: number) => { let best = trees[0], d = 9; for (const t of trees) { const e = Math.hypot(t.x - x, t.z - z); if (e < d) { d = e; best = t } } return d < 0.36 ? best : undefined }
  let tree = { x: 99, z: 99, y: 0 }; const trees: (typeof tree)[] = []
  for (const m of [map, ...panes]) {
    const p = m.geometry.attributes.position, home = new Float32Array(p.count * 4), loose: [number, number, number][] = []
    for (const [a, b] of parts(m.geometry)) {
      let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, y0 = 1e9; for (let v = a; v <= b; v++) { const x = p.getX(v), z = p.getZ(v); x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); y0 = Math.min(y0, p.getY(v)) }
      const x = (x0 + x1) / 2, z = (z0 + z1) / 2, wide = Math.max(x1 - x0, z1 - z0); let of = [x, z, OTHER, y0]
      if (b - a === 2 && m === map && [a, a + 1, b].every((v) => Math.abs(p.getY(v) - land.floor(p.getX(v), p.getZ(v))) < 0.02)) of = [x, z, GROUND, y0]
      else if (wide < 0.8) { const h = land.homes.find((q) => Math.hypot(q.x - x, q.z - z) < 0.36); if (h) of = [h.x, h.z, HOUSE, h.y]; else if (b - a > 2 && m === map) { if (Math.hypot(tree.x - x, tree.z - z) > 0.13) trees.push((tree = { x, z, y: y0 })); of = [tree.x, tree.z, TREE, tree.y] } else if (m !== map) { const t = closest(x, z); if (t) of = [t.x, t.z, TREE, t.y] } }
      for (let v = a; v <= b; v++) home.set(of, v * 4)
      if (of[2] === OTHER && b - a === 2 && wide < 0.45) loose.push([a, x, z])
    }
    // The walls of a church are loose triangles, and belong to the roof that comes after them.
    if (m === map) for (const [a, x, z] of loose) { const ys = [0, 1, 2].map((v) => p.getY(a + v)); if (Math.max(...ys) - Math.min(...ys) < 0.03) continue; const best = closest(x, z); if (best) for (let v = a; v < a + 3; v++) home.set([best.x, best.z, TREE, best.y], v * 4) }
    m.geometry.setAttribute('home', new T.BufferAttribute(home, 4))
  }
  return { map, panes, lakes }
}
export interface Body { map?: string; lakes?: string; live?: string; panes?: string; shape?: string; /** Second attribute: a number for each tree and house, `when` in the shader. */ when?: (x: number, z: number, house: boolean) => number }
/** While the show is on, the real county goes through this. Trees and houses where `gone` gives a second go down into the ground then, in `fall` seconds. The rest is GLSL for the map, the lakes, the windows and what is `live` (the sights): it may change the colour `c` and add `glow`, and knows `w` (where), `was` (its own colour), `home` and `kind` (what it belongs to), `up` (1 is level ground), `clock`, `when` and `n` (noise). `shape` may move `w`. */
export function repaint<U extends Record<string, T.IUniform>>(stage: Stagehand, key: string, uniforms: U, body: Body, gone: (x: number, z: number, house: boolean) => number = () => -1, fall = 0.6) {
  const { root } = stage, { map, panes, lakes } = county(stage), off = `off_${key}`, u = { clock: { value: 0 }, ...uniforms }
  const known = new Map<string, [number, number]>(); for (const m of [map, ...panes]) { const h = m.geometry.attributes.home, two = new Float32Array(h.count * 2).fill(-1); for (let v = 0; v < h.count; v++) { const kind = h.getZ(v); if (kind !== TREE && kind !== HOUSE) continue; const id = `${h.getX(v)},${h.getY(v)}`; let k = known.get(id); if (!k) known.set(id, (k = [gone(h.getX(v), h.getY(v), kind === HOUSE), body.when?.(h.getX(v), h.getY(v), kind === HOUSE) ?? -1])); two.set(k, v * 2) } m.geometry.setAttribute(off, new T.BufferAttribute(two, 2)) }
  const NOISE = 'float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}'
  const uni = `uniform float clock;${Object.entries(uniforms).map(([k, v]) => `uniform ${v.value instanceof T.Texture ? 'sampler2D' : 'float'} ${k};`).join('')}`
  const hook = (m: T.Material, paints: string, id: string, has = true) => {
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u)
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${has ? `attribute vec4 home;attribute vec2 ${off};` : `const vec4 home=vec4(0.,0.,4.,0.);const vec2 ${off}=vec2(-1.);`}${uni}varying vec3 vW;varying vec4 vHome;varying float vWhen;`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>\nvHome=home;vWhen=${off}.y;vec3 w=(modelMatrix*vec4(position,1.)).xyz,w0=w;vW=w;{float kind=floor(home.z+.5),when=${off}.y;${body.shape ?? ''}}transformed+=(inverse(modelMatrix)*vec4(w-w0,0.)).xyz;if(${off}.x>=0.){float k=clamp((clock-${off}.x)/${fall.toFixed(3)},0.,1.);transformed.y-=1.6*k*k;}`)
      if (paints) s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\n${uni}varying vec3 vW;varying vec4 vHome;varying float vWhen;${NOISE}`).replace('#include <color_fragment>', `#include <color_fragment>\nvec3 w=vW,c=diffuseColor.rgb,was=c,glow=vec3(0.);float lamp=1.;vec2 home=vHome.xy;float when=vWhen,kind=floor(vHome.z+.5),up=abs(normalize(cross(dFdx(vW),dFdy(vW))).y),n=nn(w.xz*1.1)*.6+nn(w.xz*4.3)*.4;{${paints}}diffuseColor.rgb=c;`).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance*=lamp;totalEmissiveRadiance+=glow;')
    }
    m.customProgramCacheKey = () => `jonkoping ${key} ${id}${has}`; return m
  }
  const plain = (o: T.MeshStandardMaterialParameters = {}) => new T.MeshStandardMaterial(o.color ? o : { vertexColors: true, roughness: 0.86 }), depth = hook(new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking }), '', 'depth')
  // Several shows may have been built for one visitor, so each asks whoever was there before.
  const swap = (m: T.Mesh, mine: T.Material, casts: boolean) => { for (const [k, v] of [['material', mine], ...(casts ? [['customDepthMaterial', depth] as const] : [])] as [keyof T.Mesh, T.Material][]) { const old = Object.getOwnPropertyDescriptor(m, k), before = old?.get ? () => old.get!.call(m) : ((x) => () => x)(old?.value); let set: unknown; Object.defineProperty(m, k, { configurable: true, get: () => (root.visible ? v : (set ?? before())), set: (x) => { set = x } }) } }
  if (body.live) { const live = hook(plain(), body.live, 'live', false), visit = (o: T.Object3D) => { if (o === root) return; if (o instanceof T.Mesh && !(o instanceof T.InstancedMesh) && o !== map && o.material === paint) swap(o, live, false); o.children.forEach(visit) }; visit(root.parent!) }
  swap(map, hook(plain(), body.map ?? 'c=c;', 'map'), true)
  // The glitter of the real water, by hand, so that nobody sees it change.
  if (body.lakes) lakes.forEach((m) => { const old = m.material as T.MeshStandardMaterial; swap(m, hook(plain({ color: old.color, roughness: 0.32 }), `vec2 q=w.xz*1.15;float a=sin(q.x*1.7+clock*.7+sin(q.y*1.3+clock*.4)*1.6)*sin(q.y*2.1-clock*.5+sin(q.x*.9)*1.8),b=sin(q.x*4.3-clock*.9+q.y*1.1)*sin(q.y*3.7+clock*.6);c=mix(c,vec3(.275,.52,.63),.2+.09*a+.42*smoothstep(.74,.8,a*.6+b*.42));${body.lakes}`, `lake${old.color.getHexString()}`, false), false) })
  // Windows keep what day and night do to them.
  panes.forEach((m, i) => { const old = m.material as T.MeshStandardMaterial, mine = hook(old.clone(), body.panes ?? '', `pane${i}`) as T.MeshStandardMaterial, before = m.onBeforeRender; swap(m, mine, true); m.onBeforeRender = (...a) => { before.apply(m, a); mine.emissiveIntensity = old.emissiveIntensity; mine.emissive.copy(old.emissive); mine.color.copy(old.color) } })
  return u
}

/** Somebody with arms: `arms[0]` is on their right. */
export function folk(kit: Kit, p: T.Object3D, coat: string, look: Parameters<typeof doll>[3] = {}, size = 0.7) { const g = doll(kit, p, coat, look), arms = [-1, 1].map((s) => limb(kit, g, coat, s, 0.17, look.skin)); g.scale.setScalar(size); return { g, arms } }
/** Points of the strokes in the order they are written, each with how far the pen is then. */
export const along = (strokes: Stroke[], starts: number[], gap: number) => strokes.flatMap((s, i) => dots([s], gap).map((d, k, all) => ({ ...d, at: starts[i] + ((k + 0.5) / all.length) * s.long, stroke: i })))
/** An arm with an elbow, for somebody big: from the shoulder to wherever the hand has to be. The elbow goes towards `bend`. */
export function joint(kit: Kit, p: T.Object3D, color: string, r: number, upper: number, lower: number) {
  const parts = [upper, lower].map((l, i) => { const o = kit.live(p); kit.disk(o, color, r * (i ? 0.9 : 1.1), 1, 0, 0, 0, r * (i ? 0.72 : 0.95), 10); return { o, l } }), knob = kit.live(p); kit.ball(knob, color, r)
  const d = V(), e = V(), q = V()
  return (from: T.Vector3, to: T.Vector3, bend: T.Vector3) => {
    d.subVectors(to, from); const far = Math.max(0.05, d.length()), k = Math.max(1, far / ((upper + lower) * 0.995)), u = upper * k, w = lower * k, x = (u * u - w * w + far * far) / (2 * far), h = Math.sqrt(Math.max(0, u * u - x * x)); d.normalize(); q.copy(bend).addScaledVector(d, -bend.dot(d)).normalize(); e.copy(from).addScaledVector(d, x).addScaledVector(q, h)
    for (const [i, a, b] of [[0, from, e], [1, e, to]] as const) { const { o } = parts[i]; o.position.copy(a); q.subVectors(b, a); o.scale.set(1, q.length(), 1); o.quaternion.setFromUnitVectors(UP, q.normalize()) } knob.position.copy(e)
  }
}
export const turnY = (q: T.Quaternion, a: number) => q.setFromAxisAngle(UP, a)
export { V }
