// What the celebrations of Gotland share: a clear view, and the island itself as an actor: its fields, trees, houses and churches can take another colour or step aside.
import * as T from 'three'
import { paint } from '@/engine/bake'
import type { Stroke } from '@/engine/letters'
import type { Shot, Stagehand } from '@/engine/party'
import { away } from '@/engine/stagecraft'
import { ground } from './ground'

/** The clouds, the yachts and the big ship stay away while a show is on: they would drift right through it. `more` says which other things have to go. */
export function clear({ root }: Stagehand, more: (o: T.Object3D) => boolean = () => false) {
  for (const o of [...(root.parent?.children ?? [])]) if (o !== root && o.userData.live) { if (o.name === 'vehicle gotland' || more(o)) away(root, o); else if (!o.name) away(root, o, () => o.position.y > 5 || o.position.y === 0.01) }
}
/** A phone steps back until a map this wide fits, so the name may be as wide as on a desk, only seen from further off. */
export const isTall = () => typeof innerWidth !== 'undefined' && innerWidth / innerHeight < 0.8
/** The opening view of a phone looks from another side. `yaw` in these shots is where the camera stands, whatever the screen: 0 is the south, 90 the east. */
export const from = (shots: (Omit<Shot, 'turn'> & { yaw: number; high?: number })[]): Shot[] => { const tall = isTall(); return shots.map(({ yaw, high, near, ...s }) => ({ ...s, turn: yaw + (tall ? 18 : 6), near: tall ? high ?? (near ?? 1) * 0.92 : near })) }

/** All the parish churches as they stand there, in the order they were put, and the lamps in their towers. */
export function churches({ root, kit }: Pick<Stagehand, 'root' | 'kit'>) {
  const all = (root.parent?.children ?? []).filter((o) => o !== root && o.userData.live), lamps = all.filter((o) => o.position.lengthSq() === 0 && o.children.length > 0 && o.children.every((c) => c instanceof T.Mesh && c.material === kit.window))
  return { all: all.filter((o) => o.rotation.y === 0.1 && o.scale.x === 1.3), lamps }
}
/** Whatever moves or can move and stands where `at` says so is not there during the show. The finds are named by themselves, and cars go on wherever they are not in the way. */
export function yieldTo(stage: Stagehand, at: (x: number, z: number) => boolean, ...ids: string[]) {
  const { root } = stage; for (const id of ids) away(root, stage.target(id)); for (const o of churches(stage).lamps) away(root, o)
  const finds = new Set(['raukar', 'russ', 'karlso', 'churches', 'hoard', 'truffle', 'stanga', 'cave'].map((id) => stage.target(id)))
  for (const o of [...(root.parent?.children ?? [])]) if (o !== root && o.userData.live && !finds.has(o) && o.position.lengthSq() > 0) { const { x, z } = o.position; if (o.scale.x === 0.35) away(root, o, () => at(o.position.x, o.position.z)); else if (at(x, z)) away(root, o) }
}

export const GROUND = 0, THING = 1, OTHER = 2
/** The still part of the map has been melted into one mesh. This finds the ground in it again, and every tree and house, so that a shader knows what belongs together. */
export function county({ kit, root }: Pick<Stagehand, 'kit' | 'root'>) {
  const world = root.parent!, own = world.children.filter((o): o is T.Mesh => o instanceof T.Mesh && !(o instanceof T.InstancedMesh)), size = (m: T.Mesh) => m.geometry.attributes.position.count, map = own.filter((m) => m.material === paint).sort((a, b) => size(b) - size(a))[0], panes = own.filter((m) => m.material === kit.window || m.material === kit.windowOff), { homes } = ground()
  // A new thing begins where the index never looks back again. The longest run of loose triangles is the ground.
  const parts = (g: T.BufferGeometry) => { const ix = g.index!.array, n = ix.length, least = new Uint32Array(n + 1); least[n] = 1e9; for (let i = n - 1; i >= 0; i--) least[i] = Math.min(least[i + 1], ix[i]); const out: [number, number][] = []; let a = 0, top = 0; for (let i = 0; i < n; i += 3) { if (i && least[i] > top) { out.push([a, top]); a = least[i] } top = Math.max(top, ix[i], ix[i + 1], ix[i + 2]) } out.push([a, top]); return out }
  const nearest = (x: number, z: number) => { let d = 0.34, hit: { x: number; z: number } | undefined; for (const h of homes) { const e = Math.hypot(h.x - x, h.z - z); if (e < d) { d = e; hit = h } } return hit }
  const mark = (m: T.Mesh) => {
    const g = m.geometry, pos = g.attributes.position, list = parts(g), at = new Float32Array(pos.count * 4), runs: [number, number][] = []
    list.forEach(([a, b], i) => { if (b - a !== 2) return; const r = runs.at(-1); if (r && r[1] === i - 1) r[1] = i; else runs.push([i, i]) })
    const land = m === map ? runs.reduce((a, b) => (b[1] - b[0] > a[1] - a[0] ? b : a)) : [-1, -1]; let last: { x: number; z: number } | undefined
    list.forEach(([a, b], i) => {
      if (i >= land[0] && i <= land[1]) { for (let v = a; v <= b; v++) at.set([pos.getX(v), pos.getZ(v), GROUND, -1], v * 4); return }
      const box = [1e9, -1e9, 1e9, -1e9]; for (let v = a; v <= b; v++) { const x = pos.getX(v), z = pos.getZ(v); box[0] = Math.min(box[0], x); box[1] = Math.max(box[1], x); box[2] = Math.min(box[2], z); box[3] = Math.max(box[3], z) }
      const x = (box[0] + box[1]) / 2, z = (box[2] + box[3]) / 2; if (Math.max(box[1] - box[0], box[3] - box[2]) > 0.9) { for (let v = a; v <= b; v++) at.set([x, z, OTHER, -1], v * 4); return }
      // The parts of one tree or house follow each other.
      if (!last || Math.hypot(last.x - x, last.z - z) > 0.34) last = { x, z }
      const h = nearest(x, z) ?? last; for (let v = a; v <= b; v++) at.set([h.x, h.z, THING, -1], v * 4)
    })
    g.setAttribute('home', new T.BufferAttribute(at, 4))
  }
  const all = [map, ...panes]; all.forEach(mark)
  /** Whatever stands where `at` gives a second goes into the ground then. Below zero it stays. */
  const aside = (at: (x: number, z: number) => number) => { for (const m of all) { const h = m.geometry.attributes.home as T.BufferAttribute; for (let v = 0; v < h.count; v++) if (h.getZ(v) === THING) h.setW(v, at(h.getX(v), h.getY(v))); h.needsUpdate = true } }
  return { map, panes, aside }
}
/** While the show is on, the still part of the map goes through this: `now` is the second, `there` how much of it is on. `color` is GLSL that may change `c`: `w` is where, and `home` what it belongs to (x, z, kind, when it steps aside). */
export function repaint({ root }: Stagehand, { map, panes }: ReturnType<typeof county>, key: string, more: Record<string, T.IUniform> = {}, color = '') {
  const u = { now: { value: 0 }, there: { value: 0 }, ...more }, head = `uniform float now,there;${Object.keys(more).map((k) => `uniform ${more[k].value instanceof T.Texture ? 'sampler2D' : 'float'} ${k};`).join('')}vec2 uvOf(vec2 a){return a*vec2(1./28.,1./46.)+.5;}float grain(vec2 a){return fract(sin(dot(floor(a),vec2(12.99,78.23)))*43758.55);}`
  const hook = <M extends T.Material>(m: M, body: string, id: string) => {
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u)
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec4 home;varying vec3 vW;varying vec4 vHome;\n${head}`).replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=position;vHome=home;if(home.z==1.&&home.w>=0.)transformed.y-=.95*there*smoothstep(home.w,home.w+.5,now);')
      if (body) s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW;varying vec4 vHome;\n${head}`).replace('#include <color_fragment>', `#include <color_fragment>\n{vec3 w=vW,c=diffuseColor.rgb;vec4 home=vec4(vHome.xy,floor(vHome.z+.5),vHome.w);${body}diffuseColor.rgb=c;}`)
    }
    m.customProgramCacheKey = () => key + id; return m
  }
  const depth = hook(new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking }), '', 'depth')
  for (const m of [map, ...panes]) { let was = m.material; const was0 = was as T.MeshStandardMaterial, mine = m === map ? hook(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.86 }), color, 'skin') : hook(was0.clone(), '', `pane${panes.indexOf(m)}`); Object.defineProperty(m, 'material', { configurable: true, get: () => { if (!root.visible) return was; const a = mine as T.MeshStandardMaterial, b = was as T.MeshStandardMaterial; if (m !== map) { a.color.copy(b.color); a.emissive.copy(b.emissive); a.emissiveIntensity = b.emissiveIntensity } return mine }, set: (v) => { was = v } }); Object.defineProperty(m, 'customDepthMaterial', { configurable: true, get: () => (root.visible ? depth : undefined), set: () => {} }) }
  return u
}
/** A picture of the whole map for a shader: read it at `uvOf(w.xz)`. */
export function chart(value: (x: number, z: number) => number, wide = 280, deep = 460) {
  const data = new Uint8Array(wide * deep); for (let j = 0; j < deep; j++) for (let i = 0; i < wide; i++) data[j * wide + i] = Math.round(255 * Math.min(1, Math.max(0, value(((i + 0.5) / wide - 0.5) * 28, ((j + 0.5) / deep - 0.5) * 46))))
  const t = new T.DataTexture(data, wide, deep, T.RedFormat); t.magFilter = t.minFilter = T.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; return t
}
/** How far a spot is from the lines of a name on the land, and how far the pen had come there. */
export function reachOf(strokes: Stroke[], starts: number[], put: (x: number, y: number) => T.Vector3) {
  const dots = strokes.flatMap((s, i) => { const n = Math.ceil(s.long / 0.03); return Array.from({ length: n + 1 }, (_, k) => { const a = s.at(k / n), p = put(a.x, a.y); return [p.x, p.z, starts[i] + (k / n) * s.long] }) }), cell = 0.7, grid = new Map<number, number[][]>(), key = (i: number, j: number) => i * 1000 + j
  for (const d of dots) { const k = key(Math.floor(d[0] / cell), Math.floor(d[1] / cell)), l = grid.get(k); if (l) l.push(d); else grid.set(k, [d]) }
  return (x: number, z: number) => { let far = cell, at = 0; const i = Math.floor(x / cell), j = Math.floor(z / cell); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const d of grid.get(key(i + a, j + b)) ?? []) { const e = Math.hypot(d[0] - x, d[1] - z); if (e < far) { far = e; at = d[2] } } return { far, at } }
}
