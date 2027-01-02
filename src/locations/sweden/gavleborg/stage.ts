// What the celebrations of Gävleborg share: the name, people with two arms, quiet traffic, and the county itself as an actor: its fields, woods and houses can change colour, dance or step aside.
import * as T from 'three'
import { paint } from '@/engine/bake'
import type { Kit } from '@/engine/kit'
import type { Stroke } from '@/engine/letters'
import type { Stagehand } from '@/engine/party'
import { V, away } from '@/engine/stagecraft'
import { limb } from '../shared'
import { DRIFT, SNOW, field, ground } from './ground'
import { folk } from './models'

export const NAME = 'GÄVLEBORG'
/** Everyday traffic, the clouds and the ship stay away while a show is on: they would go right through it. What else is in the way, `also`. */
export function hush({ root }: Stagehand, also: (o: T.Object3D) => boolean = () => false) {
  const { clear } = ground()
  for (const o of root.parent?.children ?? []) if (o !== root && o.userData.live) {
    if (o.position.y > 5 || o.name.startsWith('vehicle') || Math.abs(o.position.y - 0.01) < 1e-3 || also(o)) { away(root, o); continue }
    // A car is only on its road once the map has run for a moment.
    let car: boolean | undefined; away(root, o, () => { const { x, y, z } = o.position; if (car === undefined && (x || z)) car = clear(x, z) < 0.08 || y > 5 || Math.abs(y - 0.01) < 1e-3; return !!car })
  }
}
export type Hand = T.Group & { l: T.Group; r: T.Group }
/** Somebody for minus fifteen, with two arms. */
export function hand(kit: Kit, p: T.Object3D, i: number, coat: string) { const d = folk(kit, p, i, coat); return Object.assign(d, { l: limb(kit, d, coat, -1), r: limb(kit, d, coat, 1) }) as Hand }
/** A step: how high the feet are. */
export const step = (t: number, i = 0, h = 0.04) => h * Math.abs(Math.sin(t * 10 + i))

/** The ground as you see it, with the lakes and, if you like, the roads and rails on it. */
export function over(ways = true) {
  const land = ground(), pts = ways ? land.ways.filter((w) => w.kind !== 'river').flatMap((w) => w.pts) : []
  return (x: number, z: number) => { let y = Math.max(0.02, land.floor(x, z)); const l = land.near(x, z, 0.1); if (l && l.d < 0.09) y = Math.max(y, l.l.y); for (const p of pts) if (Math.abs(p.x - x) < 0.15 && Math.abs(p.z - z) < 0.15) y = Math.max(y, p.y + 0.055); return y }
}
/** The same without steps or edges, for cloth and other soft things that lie on it. */
export function draped(floor: (x: number, z: number) => number, S = 0.1) {
  const raw = new Map<number, number>(), soft = new Map<number, number>(), key = (i: number, j: number) => (i + 2000) * 5000 + j + 2000
  const at = (i: number, j: number) => { const k = key(i, j); let v = raw.get(k); if (v === undefined) raw.set(k, (v = floor(i * S, j * S))); return v }
  const top = (i: number, j: number) => { let v = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) v = Math.max(v, at(i + a, j + b)); return v }
  const calm = (i: number, j: number) => { const k = key(i, j); let v = soft.get(k); if (v === undefined) { v = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) v += top(i + a, j + b) / 9; soft.set(k, v) } return v }
  return (x: number, z: number) => { const i = Math.floor(x / S), j = Math.floor(z / S), a = x / S - i, b = z / S - j; return (calm(i, j) * (1 - a) + calm(i + 1, j) * a) * (1 - b) + (calm(i, j + 1) * (1 - a) + calm(i + 1, j + 1) * a) * b }
}
/** How far a spot is from the lines of a name on the land: under `r` or 9. */
export function reachOf(strokes: Stroke[], put: (x: number, y: number) => T.Vector3, r = 0.7) {
  const dots = strokes.flatMap((s) => { const n = Math.ceil(s.long / 0.06); return Array.from({ length: n + 1 }, (_, k) => { const a = s.at(k / n), p = put(a.x, a.y); return [p.x, p.z] }) })
  return (x: number, z: number) => { let far = 9; for (const [a, b] of dots) if (Math.abs(a - x) < r && Math.abs(b - z) < r) far = Math.min(far, Math.hypot(a - x, b - z)); return far }
}

// ---------- the county as an actor ----------
/** What a corner of the map belongs to. */
export const GROUND = 0, HOUSE = 1, TREE = 2, OTHER = 4
export interface Thing { x: number; y: number; z: number; kind: number }
const WOOD = ['#274d4f', '#22454b', '#2f5856', '#54453f']
/** The map has been melted into a few meshes. This finds every tree and house in them again. */
export function county({ root }: Pick<Stagehand, 'root'>) {
  const world = root.parent!, land = ground(), size = (m: T.Mesh) => m.geometry.attributes.position.count, own = world.children.filter((o): o is T.Mesh => o instanceof T.Mesh && !(o instanceof T.InstancedMesh) && !!o.geometry.index && !(o.material as T.Material).transparent)
  const map = own.filter((m) => m.material === paint).sort((a, b) => size(b) - size(a))[0], lamps = own.filter((m) => m.material instanceof T.MeshBasicMaterial && !m.material.map)
  // A new piece begins where the index never looks back again. The longest run of loose triangles is the ground.
  const parts = (g: T.BufferGeometry) => { const ix = g.index!.array, n = ix.length, least = new Uint32Array(n + 1); least[n] = 4e9; for (let i = n - 1; i >= 0; i--) least[i] = Math.min(least[i + 1], ix[i]); const out: [number, number][] = []; let from = 0, top = 0; for (let i = 0; i < n; i += 3) { if (i && least[i] > top) { out.push([from, top]); from = least[i] } top = Math.max(top, ix[i], ix[i + 1], ix[i + 2]) } out.push([from, top]); return out }
  const pos = map.geometry.attributes.position, col = map.geometry.attributes.color, list = parts(map.geometry), c = new T.Color(), like = (v: number, hex: string) => { c.set(hex); return Math.abs(col.getX(v) - c.r) + Math.abs(col.getY(v) - c.g) + Math.abs(col.getZ(v) - c.b) < 0.012 }
  let soil = [0, -1], from = 0; list.forEach(([a, b], i) => { if (b - a !== 2) from = i + 1; else if (i - from > soil[1] - soil[0]) soil = [from, i] })
  const home = new Float32Array(pos.count * 4), summer = new Float32Array(col.array), things: (Thing & { of: [number, number][] })[] = []; let last: (typeof things)[number] | undefined
  const mark = ([a, b]: [number, number], x: number, y: number, z: number, kind: number) => { for (let v = a; v <= b; v++) home.set([x, y, z, kind], v * 4) }, dye = ([a, b]: [number, number], hex: string, much = 1) => { c.set(hex).multiplyScalar(much); for (let v = a; v <= b; v++) c.toArray(summer, v * 3) }
  const box = new T.Box3(), p = V()
  list.forEach(([a, b], i) => {
    box.makeEmpty(); for (let v = a; v <= b; v++) box.expandByPoint(p.fromBufferAttribute(pos, v)); const x = (box.min.x + box.max.x) / 2, z = (box.min.z + box.max.z) / 2, big = Math.max(box.max.x - box.min.x, box.max.z - box.min.z), white = like(a, SNOW) || like(a, DRIFT)
    if (i >= soil[0] && i <= soil[1]) {
      // Meadows and flax where the snow lies open, the floor of the woods, and next door a paler green.
      const tone = 0.86 + 0.28 * Math.abs(Math.sin(x * 7.3 + z * 5.1)), m = (Math.max(0, box.min.y) / 1.9 / 0.132) * 1000, flax = field(x, z, 60) && box.min.y > 0.02
      dye([a, b], box.max.y < 0 ? '#7f9a8c' : !land.own(x, z) ? '#8ea672' : flax ? (m > 0 && Math.sin(x * 2.1 + 3 * z) > -0.55 ? '#6f8fdd' : '#8cb45a') : '#5f9148', tone); return mark([a, b], x, 0, z, GROUND)
    }
    if (like(a, '#a3c4e4')) dye([a, b], '#3f86b4'); else if (big > 0.8 || land.clear(x, z) < 0.05) { if (white) dye([a, b], '#8cb45a') } else if (like(a, '#7f97bd')) dye([a, b], '#6d9a50')
    if (big > 0.8 || land.clear(x, z) < 0.05) return mark([a, b], x, 0, z, OTHER)
    const wood = WOOD.some((h) => like(a, h)), h = land.homes.find((o) => Math.hypot(o.x - x, o.z - z) < 0.285), X = h?.x ?? x, Z = h?.z ?? z
    if (!last || Math.hypot(last.x - X, last.z - Z) > (h ? 0.01 : last.kind === TREE ? (wood || white ? 0.12 : 0) : 0.4) || (wood && last.kind !== TREE)) things.push((last = { x: X, y: box.min.y, z: Z, kind: wood ? TREE : HOUSE, of: [] }))
    last.of.push([a, b]); last.y = Math.min(last.y, box.min.y); if (white) dye([a, b], last.kind === TREE ? ['#3f7d4c', '#4a8a52'][i % 2] : ['#8d5546', '#6d6468', '#9a5f4a'][Math.floor(Math.abs(X * 7)) % 3]); else if (wood && !like(a, '#54453f')) dye([a, b], ['#2f6a44', '#35724a'][i % 2])
  })
  for (const t of things) for (const q of t.of) mark(q, t.x, t.y, t.z, t.kind)
  const near = (x: number, z: number) => things.reduce((a, b) => (Math.hypot(b.x - x, b.z - z) < Math.hypot(a.x - x, a.z - z) ? b : a)), put = (m: T.Mesh, h: Float32Array) => { m.geometry.setAttribute('home', new T.BufferAttribute(h, 4)); m.geometry.setAttribute('when', new T.BufferAttribute(new Float32Array(h.length / 4).fill(-1), 1)) }
  put(map, home); map.geometry.setAttribute('summer', new T.BufferAttribute(summer, 3))
  for (const m of lamps) { const q = m.geometry.attributes.position, h = new Float32Array(q.count * 4); for (const [a, b] of parts(m.geometry)) { const x = (q.getX(a) + q.getX(b)) / 2, z = (q.getZ(a) + q.getZ(b)) / 2, h0 = land.homes.find((o) => Math.hypot(o.x - x, o.z - z) < 0.285), t = near(h0?.x ?? x, h0?.z ?? z), mine = Math.hypot(t.x - x, t.z - z) < 0.4; for (let v = a; v <= b; v++) h.set(mine ? [t.x, t.y, t.z, HOUSE] : [x, 0, z, OTHER], v * 4) } put(m, h) }
  /** A house or a tree goes into the ground when `now` gets to the number that `at` has for it. Below zero it stays. */
  const aside = (at: (t: Thing) => number) => { const when = new Map(things.map((t) => [`${Math.fround(t.x)},${Math.fround(t.z)}`, at(t)])); for (const m of [map, ...lamps]) { const h = m.geometry.attributes.home, w = m.geometry.attributes.when as T.BufferAttribute; for (let v = 0; v < w.count; v++) { const k = h.getW(v); if (k === HOUSE || k === TREE) w.setX(v, when.get(`${h.getX(v)},${h.getZ(v)}`) ?? -1) } w.needsUpdate = true } }
  return { map, lamps, things: things as Thing[], aside }
}
/** While the show is on, the map also goes through this. `now` is its clock and `there` how much of the show is on. `warm` in `color` is how much summer there is at `w`, and `sway` may move a tree or a house: `q` is where a corner is, seen from its foot at `home.xyz`. */
export function repaint<U extends Record<string, T.IUniform>>({ root }: Stagehand, { map, lamps }: ReturnType<typeof county>, key: string, uniforms: U, { warm = '0.', sway = '', head = '', snap = false }: { warm?: string; sway?: string; head?: string; /** Houses are gone at once, because something else takes over. */ snap?: boolean }) {
  const u = { now: { value: 0 }, there: { value: 0 }, ...uniforms }, snow = [SNOW, DRIFT].map((h) => { const c = new T.Color(h); return `vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})` })
  const hook = <M extends T.Material>(m: M, id: 'map' | 'lamp' | 'live') => {
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u); const mine = id !== 'live'
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${mine ? 'attribute vec4 home;attribute float when;' : 'const vec4 home=vec4(0.,0.,0.,4.);const float when=-1.;'}${id === 'map' ? 'attribute vec3 summer;' : 'const vec3 summer=vec3(0.);'}varying vec3 vW,vSummer;varying float vUp;uniform float now,there;\n${head}`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>\nvUp=normalize(mat3(modelMatrix)*normal).y;vec3 w=(modelMatrix*vec4(position,1.)).xyz;vW=w;vSummer=summer;${mine ? `if(home.w>.5&&home.w<2.5){vec3 q=transformed-home.xyz;${sway}transformed=home.xyz+q;}` : ''}if(when>=0.)transformed.y-=1.6*there*${snap ? '(home.w<1.5?step(when,now):smoothstep(when-.3,when,now))' : 'smoothstep(when-.3,when,now)'};`)
      if (id !== 'lamp') s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW,vSummer;varying float vUp;uniform float now,there;\n${head}`)
        .replace('#include <color_fragment>', `#include <color_fragment>\n{vec3 w=vW;float k=clamp(${warm},0.,1.);${id === 'map' ? 'diffuseColor.rgb=mix(diffuseColor.rgb,vSummer,k);' : `if(distance(diffuseColor.rgb,${snow[0]})<.03)diffuseColor.rgb=mix(diffuseColor.rgb,vUp>.98&&w.y<.35?vec3(.24,.44,.1):vec3(.23,.11,.08),k);else if(distance(diffuseColor.rgb,${snow[1]})<.03)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.24,.44,.1),k);`}}`)
    }
    m.customProgramCacheKey = () => key + id; return m
  }
  const skin = () => new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.86 }), deep = hook(new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking }), 'lamp'), swap = (m: T.Mesh, mine: T.Material, depth = false) => { let was = m.material; Object.defineProperty(m, 'material', { configurable: true, get: () => (root.visible ? mine : was), set: (v) => { was = v } }); if (depth) Object.defineProperty(m, 'customDepthMaterial', { configurable: true, get: () => (root.visible ? deep : undefined), set: () => {} }) }
  swap(map, hook(skin(), 'map'), true); for (const m of lamps) swap(m, hook((m.material as T.MeshBasicMaterial).clone(), 'lamp'))
  if (warm !== '0.') { const all: T.Mesh[] = [], look = (o: T.Object3D) => { if (o === root || o === map) return; if (o instanceof T.Mesh && !(o instanceof T.InstancedMesh) && o.material === paint) all.push(o); o.children.forEach(look) }; look(root.parent!); const coat = hook(skin(), 'live'); for (const m of all) swap(m, coat) }
  return u
}
