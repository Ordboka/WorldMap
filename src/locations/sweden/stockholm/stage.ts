// What the celebrations of the county share: the name, a clear sea, the way through the real islands, and winter.
import * as T from 'three'
import type { Stagehand } from '@/engine/party'
import { coat } from '@/engine/landscape'
import { V, away, band, onLand } from '@/engine/stagecraft'
import { dots, type Stroke } from '@/engine/letters'
import { CITY, ground } from './ground'

export const NAME = 'STOCKHOLMS\nLÄN'
const ROOM = 0.3
/** The second line a little lower, so that there is room for the dots over the A, which everything is about. */
function roomy<S extends { strokes: Stroke[] }>(sheet: S) { for (const s of sheet.strokes) { const { at } = s, low = s.letter > 10 ? ROOM : 0; s.at = (k) => { const v = at(k); v.y += ROOM / 2 - low; return v } } return sheet }
export const lying = (stage: Stagehand, floor: (x: number, z: number) => number, where: { at: [number, number]; wide: number; yaw?: number }) => roomy(onLand(stage, NAME, floor, where))
/** Which strokes belong to these letters. L is 11, Ä is 12, N is 13. The dots of the Ä are left out: they are the end of every show. */
export const letters = (strokes: Stroke[], from: number, to = from) => strokes.filter((s) => s.letter >= from && s.letter <= to && s.long > 0.1)
/** Where the two dots of the Ä belong. */
export const umlaut = (strokes: Stroke[]) => strokes.filter((s) => s.letter === 12 && s.long < 0.1).map((s) => s.at(0.5))
/** Everyday traffic that would run through the show goes home: boats at sea, trains on the pale land. */
export function hush(stage: Stagehand, ...names: string[]) { const all: T.Object3D[] = []; stage.root.parent?.traverse((o) => { if (names.some((n) => o.name === `vehicle ${n}`)) all.push(o) }); stage.root.parent?.children.forEach((o) => { if (o.userData.live && o.position.y > 5) all.push(o) }); /* and the clouds */ all.forEach((o) => away(stage.root, o)) }
export const SHIPS = ['yacht', 'steamer', 'viking', 'fjordboat']
/** Points of the strokes, in the order they are written, each with how far the pen is then. */
export const along = (strokes: Stroke[], starts: number[], gap: number) => strokes.flatMap((s, i) => dots([s], gap).map((d, k, all) => ({ ...d, at: starts[i] + ((k + 0.5) / all.length) * s.long })))

/** A band with a round patch on every sharp corner: without it there is a hole in the top of an A. */
export function ink(parent: T.Object3D, strokes: Stroke[], starts: number[], material: T.Material, opts: { half: number; z?: number; step?: number; put(x: number, y: number, z: number, out?: T.Vector3): T.Vector3 }) {
  const line = band(parent, strokes, starts, material, opts), { half, z = 0, put } = opts, a = put(0, 0, z), size = put(1, 0, z).setY(a.y).distanceTo(a)
  const patches = strokes.flatMap((s, i) => { const n = Math.ceil(s.long / 0.02), out: { m: T.Mesh; at: number }[] = []; for (let k = 1; k <= n; k++) if (s.way((k - 1) / n).dot(s.way(k / n)) < 0.75) { const p = s.at((k - 0.5) / n), m = new T.Mesh(new T.CircleGeometry(half * size, 18).rotateX(-Math.PI / 2), material); m.position.copy(put(p.x, p.y, z)); m.position.y += 0.0015; m.userData.keep = m.userData.ghost = true; parent.add(m); out.push({ m, at: starts[i] + (k / n) * s.long }) } return out })
  return { shown(d: number) { line.shown(d); for (const { m, at } of patches) m.visible = d >= at } }
}
const S = 0.2, N = 190, HALF = (S * N) / 2, cell = (v: number) => Math.min(N - 1, Math.max(0, Math.floor((v + HALF) / S)))
/** The real water between the real islands, with every rock, jetty and pier in it. `way` is a line from one spot to others that keeps clear of all that. */
export function waters({ root }: Stagehand) {
  const { height, out, locate } = ground(), city = locate(...CITY), high = new Float32Array(N * N).fill(-1), room = new Float32Array(N * N).fill(9), at = (i: number) => (i + 0.5) * S - HALF, dry = new Uint8Array(N * N)
  for (const o of root.parent?.children ?? []) if (o instanceof T.Mesh && !(o instanceof T.InstancedMesh) && o.geometry.attributes.color) { const p = o.geometry.attributes.position; for (let v = 0; v < p.count; v++) { const k = cell(p.getZ(v)) * N + cell(p.getX(v)); high[k] = Math.max(high[k], p.getY(v)) } }
  let edge: number[] = []
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const k = j * N + i, x = at(i), z = at(j); dry[k] = out(x, z) > 18.5 || height(x, z) > -0.03 || (Math.abs(x - city.x) < 0.88 && Math.abs(z - city.z) < 0.47) ? 2 : high[k] > 0.03 ? 1 : 0; if (dry[k]) { room[k] = 0; edge.push(k) } }
  for (let d = 1; edge.length; d++) { const next: number[] = []; for (const k of edge) for (const q of [k - 1, k + 1, k - N, k + N]) if (q >= 0 && q < N * N && room[q] === 9) { room[q] = Math.min(8, d); next.push(q) } edge = d < 8 ? next : [] }
  const spot = (x: number, z: number) => room[cell(z) * N + cell(x)]
  /** Everything within reach of `to`, and from everywhere which square is next on the way there. */
  const flow = (x: number, z: number) => {
    const next = new Int32Array(N * N).fill(-1), cost = new Float64Array(N * N).fill(1e9), start = cell(z) * N + cell(x), heap: [number, number][] = [[0, start]]; cost[start] = 0
    const push = (v: [number, number]) => { let i = heap.push(v) - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= v[0]) break; heap[i] = heap[p]; i = p } heap[i] = v }
    const take = () => { const top = heap[0], v = heap.pop()!; if (heap.length) { let i = 0; for (;;) { let c = i * 2 + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= v[0]) break; heap[i] = heap[c]; i = c } heap[i] = v } return top }
    while (heap.length) { const [c, k] = take(); if (c > cost[k]) continue; const i = k % N; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const q = k + b * N + a; if ((!a && !b) || i + a < 0 || i + a >= N || q < 0 || q >= N * N) continue; const w = c + Math.hypot(a, b) * (dry[q] ? 60 * dry[q] : 1 + 4 / room[q] ** 2); if (w < cost[q]) { cost[q] = w; next[q] = k; push([w, q]) } } }
    return next
  }
  /** From a spot down the stream to where `to` leads, rounded off. `more` is put at the end. */
  const way = (x: number, z: number, to: Int32Array, ...more: T.Vector3[]) => {
    let k = cell(z) * N + cell(x), pts = [V(x, 0, z)]; for (let n = 0; n < 900 && to[k] >= 0; n++) { k = to[k]; pts.push(V(at(k % N), 0, at(Math.floor(k / N)))) }
    for (let n = 0; n < 24; n++) pts = pts.map((p, i) => { if (!i || i === pts.length - 1) return p; const m = p.clone().add(pts[i - 1].clone().add(pts[i + 1]).multiplyScalar(0.5)).multiplyScalar(0.5); return spot(m.x, m.z) >= Math.min(2, spot(p.x, p.z)) ? m : p })
    const some = pts.filter((p, i) => i === 0 || (i % 3 === 0 && (!more.length || p.distanceTo(more[0]) > 0.5))), c = new T.CatmullRomCurve3([...some, ...(more.length ? more : [pts[pts.length - 1]])], false, 'centripetal'); c.arcLengthDivisions = 400; return c
  }
  /** How far what stands there reaches over the ground: a roof, a tree, a pier. */
  const tall = (x: number, z: number) => high[cell(z) * N + cell(x)] - Math.max(0, height(x, z))
  return { spot, flow, way, tall }
}
/** A picture of the whole map for a shader: read it at `at.xz/40.+.5`. */
const chart = (value: (x: number, z: number) => number, wide = 400) => { const data = new Uint8Array(wide * wide); for (let j = 0; j < wide; j++) for (let i = 0; i < wide; i++) data[j * wide + i] = Math.round(255 * Math.min(1, Math.max(0, value(((i + 0.5) / wide - 0.5) * 40, ((j + 0.5) / wide - 0.5) * 40)))); const t = new T.DataTexture(data, wide, wide, T.RedFormat); t.magFilter = t.minFilter = T.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; return t }
/** The sea freezes out from every real shore, and the same ground, trees and roofs as always turn white. Both from 0 to 1. */
export function winter(stage: Stagehand, sea: ReturnType<typeof waters>) {
  const { height } = ground(), k = { value: 0 }, snow = { value: 0 }, shore = { value: chart((x, z) => { let sum = 0; for (let i = 0; i < 24; i++) sum += sea.spot(x + 0.2 * Math.sqrt(i) * Math.cos(i * 2.4), z + 0.2 * Math.sqrt(i) * Math.sin(i * 2.4)); return sum / 192 }) }
  const white = coat(stage, { snow }, 'vec3 n=normalize(cross(dFdx(at),dFdy(at)));float m=ns(at.xz*1.2)*.6+ns(at.xz*5.)*.4,up=abs(n.y);c.rgb=mix(vec3(.86,.91,.98),vec3(.97,.985,1.),m);c.a=smoothstep(m*.8,m*.8+.2,snow)*smoothstep(.3,.62,up+.12*m)*step(-.02,at.y)*.96;', (x, z) => height(x, z) > -0.05)
  const m = new T.MeshStandardMaterial({ color: '#5f97bb', roughness: 0.4 }); m.customProgramCacheKey = () => 'stockholm ice'
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, { k, shore }); s.vertexShader = `varying vec3 at;\n${s.vertexShader}`.replace('#include <begin_vertex>', '#include <begin_vertex>\nat=position;'); s.fragmentShader = `varying vec3 at;uniform float k;uniform sampler2D shore;float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}\n${s.fragmentShader}`.replace('#include <color_fragment>', `#include <color_fragment>
      float d=texture2D(shore,at.xz/40.+.5).r+max(0.,length(at.xz-vec2(3.,4.))/15.-.3)+.22*ns(at.xz*1.3)+.08*ns(at.xz*4.),f=k*2.-d;if(f<0.)discard;
      float a=ns(at.xz*.55)*.6+ns(at.xz*2.1)*.4,e=abs(ns(at.xz*.7+3.*ns(at.xz*.3))-.5),b=abs(ns(at.xz*.5+17.)-.5);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.6,.75,.86),.75*smoothstep(.4,.8,a));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.97,1.),max(max(.75*(1.-smoothstep(.0,.007,e)),.6*(1.-smoothstep(.0,.006,b))),1.-smoothstep(.0,.1,f)));`) }
  const ice = new T.Mesh(new T.CircleGeometry(18.93, 96).rotateX(-Math.PI / 2).translate(0, 0.03, 0), m); ice.userData.keep = ice.userData.ghost = true; ice.receiveShadow = true; stage.root.add(ice)
  // The lawns of the sights are not part of the ground, so they get their own.
  const lawns = (['birka', 'boats', 'crayfish', 'swimrun', 'sandhamn', 'jarlabanke', 'theatre', 'sigtuna', 'ytterby'] as const).map((id) => { const l = ground().spot(id), d = new T.Mesh(new T.CylinderGeometry(l.r + 0.04, l.r + 0.05, 0.03, 40), new T.MeshStandardMaterial({ color: '#f2f7fd', roughness: 0.9 })); d.position.set(l.x, l.y + 0.012, l.z); d.userData.keep = d.userData.ghost = true; d.receiveShadow = true; stage.root.add(d); return d })
  for (const o of [white, ice, ...lawns]) o.name = 'the land itself'
  return (a: number, b: number) => { lawns.forEach((l) => (l.visible = b > 0.7)); k.value = a; snow.value = b * 1.05; ice.visible = a > 0 }
}
/** Which way something on the sheet goes, as a direction on the map. */
export const heading = (put: (x: number, y: number, z?: number, out?: T.Vector3) => T.Vector3, w: T.Vector3) => { const a = put(0, 0), b = put(w.x, w.y); return b.sub(a).setY(0).normalize() }
export { V }
