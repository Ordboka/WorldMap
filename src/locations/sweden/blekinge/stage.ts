// What the celebrations of Blekinge share: the name on the open sea outside the islands or on the land itself, a clear view, light on water, and the county as an actor: its hills, trees, houses and windows can take another colour, hop or step aside.
import * as T from 'three'
import { paint } from '@/engine/bake'
import { ink } from '@/engine/landscape'
import { dots, spell, type Stroke } from '@/engine/letters'
import type { Stagehand } from '@/engine/party'
import { V, away, pen } from '@/engine/stagecraft'
import { ground } from './ground'

export const NAME = 'BLEKINGE', UP = V(0, 1, 0)
/** South of the last islands: [x, z] of the middle of the name, and how wide it may be. */
export const BAY = { at: [1.5, 9.65] as [number, number], wide: 14.5 }
/** Boats, gulls and clouds would go right through a show at sea, and cars and trains through one on `land`. */
export function hush({ root }: Stagehand, land = false) { for (const o of root.parent?.children ?? []) if (o !== root && o.userData.live) { if (o.position.y < 0.03 || o.position.y > 0.8) away(root, o); else if (land && (o.name.startsWith('vehicle') || o.scale.x === 0.42)) away(root, o) } }
/** Points of the strokes, in the order they are written, each with how far the pen is by then. */
export const along = (strokes: Stroke[], starts: number[], gap: number) => strokes.flatMap((s, i) => dots([s], gap).map((d, k, all) => ({ ...d, stroke: i, at: starts[i] + ((k + 0.5) / all.length) * s.long })))
/** Which way something on the sheet goes, as a direction on the map. */
export const heading = (put: (x: number, y: number) => T.Vector3, w: { x: number; y: number }) => put(w.x, w.y).sub(put(0, 0)).setY(0).normalize()

type Own = NonNullable<Parameters<typeof spell>[2]>
type Range = [number, number]
/** What to stand on: the ground as it is drawn, or the sea. */
export const floor = (x: number, z: number) => Math.max(0.01, ground().floor(x, z))
/** The name on the real land or water. `yaw` is where it is read from, `deep` stretches it away from there because it is seen at a slant, and `bow` bends its line (x runs from -1 to 1). `glsl` turns `w.xz` into letters for `ink`. */
export function nameOn(stage: Stagehand, { at, wide, deep = 1.3, yaw = 0, own, bow = 0, y = floor, begin }: { /** Where each stroke begins, if more than one pen is at work. */ begin?: (strokes: Stroke[]) => number[]; at: [number, number]; wide: number; deep?: number; yaw?: number; own?: Own; bow?: number; y?: (x: number, z: number) => number }) {
  const { strokes, wide: letters } = spell(NAME, stage, own), size = wide / letters, c = Math.cos((yaw * Math.PI) / 180), s = Math.sin((yaw * Math.PI) / 180), line = pen(strokes, 0.3), starts = begin?.(strokes) ?? line.starts
  const put = (x: number, h: number, z = 0, out = V()) => { const u = x * size, e = (2 * x) / letters, v = -h * size * deep + bow * (1 - e * e); out.set(at[0] + u * c + v * s, 0, at[1] - u * s + v * c); return out.setY(y(out.x, out.z) + z * size) }
  const spots: [number, number, number][] = strokes.flatMap((q, i) => { const n = Math.ceil(q.long / 0.03); return Array.from({ length: n + 1 }, (_, k): [number, number, number] => { const a = q.at(k / n), p = put(a.x, a.y); return [p.x, p.z, starts[i] + (k / n) * q.long] }) }), cell = 0.8, grid = new Map<number, typeof spots>(), key = (i: number, j: number) => i * 1000 + j
  for (const d of spots) { const k = key(Math.floor(d[0] / cell), Math.floor(d[1] / cell)), l = grid.get(k); if (l) l.push(d); else grid.set(k, [d]) }
  /** How far a spot is from the letters, and how far the pen had come there. Further than .8 does not count. */
  const near = (x: number, z: number) => { let far = cell, pen = 0; const i = Math.floor(x / cell), j = Math.floor(z / cell); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const d of grid.get(key(i + a, j + b)) ?? []) { const e = Math.hypot(d[0] - x, d[1] - z); if (e < far) { far = e; pen = d[2] } } return { far, pen } }
  const sheet = ink(strokes, starts, letters + 0.1, 1.5), f = (n: number) => n.toFixed(5)
  return {
    strokes, starts, size, wide: letters, put, near, line, map: { value: sheet.map as T.Texture },
    /** Is it on a letter, or does it stand in front of one? */
    blocks: (x: number, z: number, r = 0.3) => { const q = [0, 0.22, 0.44].map((d, i) => ({ ...near(x - s * d, z - c * d), i })).reduce((a, b) => (b.far + b.i * 0.04 < a.far + a.i * 0.04 ? b : a)); return q.far + q.i * 0.04 < r ? q : undefined },
    glsl: (tex: string) => `vec2 d0=w.xz-vec2(${f(at[0])},${f(at[1])});float lu=dot(d0,vec2(${f(c)},${f(-s)}))/${f(size)},le=lu*${f(2 / letters)},lv=-(dot(d0,vec2(${f(s)},${f(c)}))-${f(bow)}*(1.-le*le))/${f(size * deep)};vec2 iv=${sheet.uv('lu', 'lv')};vec4 I=texture2D(${tex},clamp(iv,0.,1.));if(iv.x<0.||iv.y<0.||iv.x>1.||iv.y>1.)I=vec4(9.,0.,0.,0.);`,
  }
}
export type Name = ReturnType<typeof nameOn>

/** What a corner of the map belongs to. */
export const GROUND = 0, TREE = 1, HOUSE = 2, OTHER = 3
/** The map has been melted into one mesh. This finds the trees and houses in it again, once: x, z, kind, and how high it stands. */
function county({ root, kit }: Stagehand) {
  const land = ground(), meshes = root.parent!.children.filter((o): o is T.Mesh => o instanceof T.Mesh && !(o instanceof T.InstancedMesh)), size = (m: T.Mesh) => m.geometry.attributes.position.count
  const map = meshes.filter((m) => m.material === paint).sort((a, b) => size(b) - size(a))[0], panes = meshes.filter((m) => m.material === kit.window || m.material === kit.windowOff)
  if (map.geometry.attributes.home) return { map, panes }
  // A new thing begins where the index never looks back again.
  const parts = (g: T.BufferGeometry) => { const ix = g.index!.array, n = ix.length, least = new Uint32Array(n + 1); least[n] = 4e9; for (let i = n - 1; i >= 0; i--) least[i] = Math.min(least[i + 1], ix[i]); const out: Range[] = []; let from = 0, top = 0; for (let i = 0; i < n; i += 3) { if (i && least[i] > top) { out.push([from, top]); from = least[i] } top = Math.max(top, ix[i], ix[i + 1], ix[i + 2]) } out.push([from, top]); return out }
  // The churches found a place of their own. Their white walls give them away.
  const white = new T.Color('#f8f4e8'), col = map.geometry.attributes.color, at = map.geometry.attributes.position, churches: { x: number; z: number; y: number; n: number }[] = []
  for (const [a] of parts(map.geometry)) if (Math.abs(col.getX(a) - white.r) + Math.abs(col.getY(a) - white.g) + Math.abs(col.getZ(a) - white.b) < 0.002) { const x = at.getX(a), z = at.getZ(a), c = churches.find((q) => Math.hypot(q.x - x, q.z - z) < 0.5); if (c) { c.x = (c.x * c.n + x) / (c.n + 1); c.z = (c.z * c.n + z) / ++c.n } else churches.push({ x, z, y: at.getY(a), n: 1 }) }
  let tree = { x: 99, z: 99, y: 0 }; const trees: (typeof tree)[] = []
  for (const m of [map, ...panes]) {
    const p = m.geometry.attributes.position, home = new Float32Array(p.count * 4), loose: [number, number, number][] = []
    for (const [a, b] of parts(m.geometry)) {
      let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, y0 = 1e9; for (let v = a; v <= b; v++) { const x = p.getX(v), z = p.getZ(v); x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); y0 = Math.min(y0, p.getY(v)) }
      const x = (x0 + x1) / 2, z = (z0 + z1) / 2, wide = Math.max(x1 - x0, z1 - z0); let of = [x, z, OTHER, y0]
      if (b - a === 2 && m === map && [a, a + 1, b].every((v) => Math.abs(p.getY(v) - land.floor(p.getX(v), p.getZ(v))) < 0.02)) of = [x, z, GROUND, y0]
      else if (wide < 0.8) { const h = land.homes.find((q) => Math.hypot(q.x - x, q.z - z) < 0.36) ?? churches.find((q) => Math.hypot(q.x - x, q.z - z) < 0.36); if (h) of = [h.x, h.z, HOUSE, h.y]; else if (b - a > 2 && m === map) { if (Math.hypot(tree.x - x, tree.z - z) > 0.13) trees.push((tree = { x, z, y: y0 })); of = [tree.x, tree.z, TREE, tree.y] } }
      for (let v = a; v <= b; v++) home.set(of, v * 4)
      if (of[2] === OTHER && b - a === 2 && wide < 0.45) loose.push([a, x, z])
    }
    // The walls of a church are loose triangles, and belong to the roof that comes after them.
    if (m === map) for (const [a, x, z] of loose) { const ys = [0, 1, 2].map((v) => p.getY(a + v)); if (Math.max(...ys) - Math.min(...ys) < 0.03) continue; let best = trees[0], d = 9; for (const t of trees) { const e = Math.hypot(t.x - x, t.z - z); if (e < d) { d = e; best = t } } if (d < 0.22) for (let v = a; v < a + 3; v++) home.set([best.x, best.z, TREE, best.y], v * 4) }
    m.geometry.setAttribute('home', new T.BufferAttribute(home, 4))
  }
  return { map, panes }
}
export interface Body { map?: string; live?: string; panes?: string; shape?: string; /** Second attribute: a number for each tree and house, `when` in the shader. */ when?: (x: number, z: number, house: boolean) => number }
/** While the show is on, the real county goes through this. Trees and houses where `gone` gives a second go down into the ground then, in `fall` seconds. The rest is GLSL for the map, the windows and what is `live` (the sights): it may change the colour `c` and add `glow`, and knows `w` (where), `was` (its own colour), `home` and `kind` (what it belongs to), `up` (1 is level ground), `clock`, `when` and `n` (noise). `shape` may move `w`. */
export function repaint<U extends Record<string, T.IUniform>>(stage: Stagehand, key: string, uniforms: U, body: Body, gone: (x: number, z: number, house: boolean) => number = () => -1, fall = 0.6) {
  const { root } = stage, { map, panes } = county(stage), off = `off_${key}`, u = { clock: { value: 0 }, ...uniforms }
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
    m.customProgramCacheKey = () => `blekinge ${key} ${id}${has}`; return m
  }
  const plain = (o: T.MeshStandardMaterialParameters = {}) => new T.MeshStandardMaterial(o.color ? o : { vertexColors: true, roughness: 0.86 }), depth = hook(new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking }), '', 'depth')
  // Several shows may have been built for one visitor, so each asks whoever was there before.
  const swap = (m: T.Mesh, mine: T.Material, casts: boolean) => { for (const [k, v] of [['material', mine], ...(casts ? [['customDepthMaterial', depth] as const] : [])] as [keyof T.Mesh, T.Material][]) { const old = Object.getOwnPropertyDescriptor(m, k), before = old?.get ? () => old.get!.call(m) : ((x) => () => x)(old?.value); let set: unknown; Object.defineProperty(m, k, { configurable: true, get: () => (root.visible ? v : (set ?? before())), set: (x) => { set = x } }) } }
  if (body.live) { const live = hook(plain(), body.live, 'live', false), visit = (o: T.Object3D) => { if (o === root) return; if (o instanceof T.Mesh && !(o instanceof T.InstancedMesh) && o !== map && o.material === paint) swap(o, live, false); o.children.forEach(visit) }; visit(root.parent!) }
  swap(map, hook(plain(), body.map ?? 'c=c;', 'map'), true)
  // Windows keep what day and night do to them.
  panes.forEach((m, i) => { const old = m.material as T.MeshStandardMaterial, mine = hook(old.clone(), body.panes ?? '', `pane${i}`) as T.MeshStandardMaterial, before = m.onBeforeRender; swap(m, mine, true); m.onBeforeRender = (...a) => { before.apply(m, a); mine.emissiveIntensity = old.emissiveIntensity; mine.emissive.copy(old.emissive); mine.color.copy(old.color) } })
  return u
}


let soft: T.DataTexture | undefined
/** Soft pools of light in one draw, lying on the water or standing as you turn them. A dark tint is a weak one. */
export function pools(parent: T.Object3D, n: number, strength = 1) {
  if (!soft) { const N = 64, data = new Uint8Array(N * N * 4); for (let i = 0; i < N * N; i++) { const k = Math.max(0, 1 - Math.hypot((i % N) - 31.5, Math.floor(i / N) - 31.5) / 31.5) ** 2.2 * 255; data.set([k, k, k, 255], i * 4) } soft = new T.DataTexture(data, N, N); soft.magFilter = T.LinearFilter; soft.needsUpdate = true }
  const mesh = new T.InstancedMesh(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: soft, transparent: true, opacity: strength, blending: T.AdditiveBlending, depthWrite: false }), n), m = new T.Matrix4(), s = V(), c = new T.Color(), flat = new T.Quaternion()
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage); mesh.userData.keep = mesh.userData.live = mesh.userData.ghost = true; mesh.frustumCulled = false; parent.add(mesh); for (let i = 0; i < n; i++) mesh.setColorAt(i, c.set('#ffffff'))
  return { mesh, put(i: number, p: T.Vector3, size: number, color: T.ColorRepresentation, k = 1, q = flat) { mesh.setMatrixAt(i, m.compose(p, q, s.setScalar(Math.max(1e-4, size)))); mesh.setColorAt(i, c.set(color).multiplyScalar(k)) }, send() { mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor!.needsUpdate = true } }
}
/** A piece of rope along +x, `long` and `r` thick: three strands that go a third of the way round, so that the next piece goes on where this one ends. */
export function strand(long: number, r: number) {
  const pos: number[] = [], ix: number[] = [], hue: number[] = [], S = 5, E = 6, c = new T.Color('#e2bf7c')
  // Dark in the grooves, or from afar it is a sausage.
  for (let k = 0; k < 3; k++) for (let i = 0; i <= S; i++) { const a = ((k + i / S) * Math.PI * 2) / 3, cy = Math.sin(a) * r * 0.52, cz = Math.cos(a) * r * 0.52; for (let e = 0; e <= E; e++) { const b = (e / E) * Math.PI * 2, out = Math.max(0, Math.sin(b) * Math.sin(a) + Math.cos(b) * Math.cos(a)); pos.push((i / S - 0.5) * long * 1.02, cy + Math.sin(b) * r * 0.54, cz + Math.cos(b) * r * 0.54); const h = 0.5 + 0.75 * out; hue.push(c.r * h, c.g * h, c.b * h); if (i < S && e < E) { const q = (k * (S + 1) + i) * (E + 1) + e; ix.push(q, q + E + 1, q + 1, q + 1, q + E + 1, q + E + 2) } } }
  const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setAttribute('color', new T.Float32BufferAttribute(hue, 3)).setIndex(ix); g.computeVertexNormals(); return g
}
export { V }
