// What the celebrations of Stockholm share: the name in one row or two, a city that makes room, winter, and people by the dozen.
import * as T from 'three'
import type { Kit } from '@/engine/kit'
import { coat } from '@/engine/landscape'
import type { Stagehand } from '@/engine/party'
import { V, away, crowd, mould } from '@/engine/stagecraft'
import { doll, limb } from '../../shared'
import { height } from './land'

/** A phone is narrow, so there the name has two rows. */
export const tall = () => typeof innerWidth !== 'undefined' && innerWidth / innerHeight < 0.8
export const ROW = 'STOCKHOLM', ROWS = 'STOCK\nHOLM'

/** The ground as it is drawn, in facets. */
export function floor(x: number, z: number) { const S = 0.2, i = Math.floor(x / S), j = Math.floor(z / S), u = x / S - i, v = z / S - j, h = (a: number, b: number) => height(a * S, b * S), a = h(i, j), b = h(i + 1, j), d = h(i, j + 1), e = h(i + 1, j + 1); return (i + j) % 2 ? (u + v < 1 ? a + (b - a) * u + (d - a) * v : e + (d - e) * (1 - u) + (b - e) * (1 - v)) : u > v ? a + (b - a) * u + (e - b) * v : a + (e - d) * u + (d - a) * v }

/** The sheet the whole city stands on. It folds away when somebody takes the metro, so it is a group of its own. */
export const city = ({ root }: Pick<Stagehand, 'root'>) => (root.parent?.children ?? []).reduce<T.Object3D | undefined>((a, o) => (o !== root && o.children.length > (a?.children.length ?? 20) ? o : a), undefined) ?? root.parent!
/** Clouds and balloons stay away, and so does everything that lives its own life where `where` says yes. */
export function quiet(stage: Stagehand, where: (x: number, z: number, name: string) => boolean) {
  const { root } = stage, one = (o: T.Object3D) => { if (o === root || !o.userData.live) return; if (o.name === 'vehicle tram') return o.children.forEach(one); away(root, o, () => o.position.y > 2.5 || where(o.position.x, o.position.z, o.name)) }
  city(stage).children.forEach(one); for (const o of root.parent?.children ?? []) if (o.userData.cloud || (o.userData.live && o.position.y > 2.5)) away(root, o)
}

/** Trees and lamps are part of one big mesh. Those where `where` says yes are left out of it for as long as the show lasts. */
export function clear({ root }: Pick<Stagehand, 'root'>, where: (x: number, y: number, z: number) => boolean) {
  const top = root.parent!, p = V(); top.updateWorldMatrix(true, true); const back = top.matrixWorld.clone().invert(), m = new T.Matrix4()
  top.traverse((o) => {
    if (!(o instanceof T.Mesh) || o instanceof T.InstancedMesh || !o.geometry.index || o.geometry.index.count < 3000) return; for (let a: T.Object3D | null = o; a && a !== top; a = a.parent) if (a === root || a.userData.live) { if (a === root || a !== city({ root })) return }
    const g = o.geometry as T.BufferGeometry, own = g.index!, at = g.attributes.position, left: number[] = []; m.multiplyMatrices(back, o.matrixWorld); let gone = 0
    for (let i = 0; i < own.count; i += 3) { const a = own.getX(i), b = own.getX(i + 1), c = own.getX(i + 2); p.set(at.getX(a) + at.getX(b) + at.getX(c), at.getY(a) + at.getY(b) + at.getY(c), at.getZ(a) + at.getZ(b) + at.getZ(c)).divideScalar(3).applyMatrix4(m); if (where(p.x, p.y, p.z)) gone++; else left.push(a, b, c) }
    if (!gone) return; const less = new T.BufferAttribute(own.array instanceof Uint16Array ? new Uint16Array(left) : new Uint32Array(left), 1); let now: T.BufferAttribute | null = own; Object.defineProperty(g, 'index', { configurable: true, get: () => (root.visible && now === own ? less : now), set: (v: T.BufferAttribute | null) => { now = v } })
  })
}

/** Snow on every roof, tree and street, and ice over all the water. Both from 0 to 1. */
export function winter(stage: Stagehand) {
  const { root, reach } = stage, snow = { value: 0 }, paint = 'vec3 n=normalize(cross(dFdx(at),dFdy(at)));float m=ns(at.xz*1.2)*.6+ns(at.xz*5.)*.4,up=abs(n.y);c.rgb=mix(vec3(.84,.9,.98),vec3(.97,.985,1.),m);c.a=smoothstep(m*.8,m*.8+.2,snow)*smoothstep(.3,.62,up+.12*m)*step(-.02,at.y)*.96;'
  for (const parent of new Set([city(stage), root.parent!])) coat({ root: { add: (g: T.Object3D) => root.add(g), parent } as unknown as T.Group }, { snow }, paint, () => true)
  const m = new T.MeshStandardMaterial({ color: '#dfeaf6', roughness: 0.75, transparent: true }), ice = new T.Mesh(new T.CircleGeometry(reach - 0.06, 90).rotateX(-Math.PI / 2).translate(0, 0.035, 0), m); ice.userData.keep = ice.userData.ghost = true; ice.receiveShadow = true; root.add(ice)
  return (k: number) => { snow.value = k * 1.05; m.opacity = k; ice.visible = k > 0 }
}

const COATS = ['#e9b63e', '#2f6fa8', '#c8402f', '#4c7d62', '#c97aa0', '#e0803c'], HAIR = ['#6d4630', '#d9b25a', '#3a2a22', '#b8b2a8', '#e2c07a', '#8a5a3a']
/** People in a few draws: arms down, and arms up. */
export function townsfolk(kit: Kit, root: T.Object3D, n: number, size = 0.34, hats = false) {
  const kinds = COATS.map((c, k) => [0, 1].map((up) => crowd(root, mould((g) => { const d = doll(kit, g, c, k % 2 ? { skirt: '#3a4660', hair: HAIR[k] } : { trousers: '#33405a', hair: HAIR[k] }); if (hats) { kit.ball(g, COATS[(k + 2) % 6], 0.1, 0, 0.49, -0.016, 0.082, 0.1); kit.ball(g, '#f4efe3', 0.032, 0, 0.585, -0.016) } for (const s of [-1, 1]) { const a = limb(kit, d, c, s); a.rotation.x = up ? -2.8 : -0.1; a.rotation.z = up ? s * 0.5 : 0 } }), Math.ceil(n / 6)))), q = new T.Quaternion(), p = V(), e = new T.Euler(0, 0, 0, 'YXZ')
  return { /** `joy` above a half throws the arms up, and `lean` tips them to a side. */ put(i: number, at: T.Vector3, turn: number, joy = 0, hop = 0, k = 1, lean = 0) { const c = kinds[i % 6], j = Math.floor(i / 6), up = joy > 0.5 ? 1 : 0; q.setFromEuler(e.set(0, turn, lean)); p.copy(at); p.y += hop; c[up].put(j, p, q, size * k); c[1 - up].put(j, p, q, 0) }, send() { kinds.forEach((c) => c.forEach((m) => m.send())) } }
}
