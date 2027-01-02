// What the celebrations of Malmö share: a city that makes room, bicycles by the hundred, and people in bathing suits.
import * as T from 'three'
import type { Kit } from '@/engine/kit'
import type { Stagehand } from '@/engine/party'
import { V, away, crowd, mould } from '@/engine/stagecraft'
import { doll, limb } from '../../shared'

export const NAME = 'MALMÖ'
/** On a phone the picture is high and narrow. */
export const tall = () => typeof innerWidth !== 'undefined' && innerWidth / innerHeight < 0.8

/** Clouds and planes stay away, and so does everything that lives its own life where `where` says yes. */
export function quiet({ root }: Stagehand, where: (x: number, z: number, y: number) => boolean) {
  for (const o of root.parent?.children ?? []) if (o !== root && (o.userData.live || o.userData.cloud)) away(root, o, () => o.position.y > 2.4 || where(o.position.x, o.position.z, o.position.y))
}
/** Trees, lamps and houses are part of one big mesh. Those where `where` says yes are left out of it for as long as the show lasts. */
export function clear({ root }: Pick<Stagehand, 'root'>, where: (x: number, y: number, z: number) => boolean) {
  const top = root.parent!, p = V(), m = new T.Matrix4(); top.updateWorldMatrix(true, true); const back = top.matrixWorld.clone().invert()
  top.traverse((o) => {
    if (!(o instanceof T.Mesh) || o instanceof T.InstancedMesh || !o.geometry.index || o.geometry.index.count < 3000) return
    for (let a: T.Object3D | null = o; a && a !== top; a = a.parent) if (a === root || a.userData.live) return
    const g = o.geometry as T.BufferGeometry, own = g.index!, at = g.attributes.position, left: number[] = []; m.multiplyMatrices(back, o.matrixWorld); let gone = 0
    for (let i = 0; i < own.count; i += 3) { const a = own.getX(i), b = own.getX(i + 1), c = own.getX(i + 2); p.set(at.getX(a) + at.getX(b) + at.getX(c), at.getY(a) + at.getY(b) + at.getY(c), at.getZ(a) + at.getZ(b) + at.getZ(c)).divideScalar(3).applyMatrix4(m); if (where(p.x, p.y, p.z)) gone++; else left.push(a, b, c) }
    if (!gone) return
    const less = new T.BufferAttribute(own.array instanceof Uint16Array ? new Uint16Array(left) : new Uint32Array(left), 1); let now: T.BufferAttribute | null = own
    Object.defineProperty(g, 'index', { configurable: true, get: () => (root.visible && now === own ? less : now), set: (v: T.BufferAttribute | null) => { now = v } })
  })
}

/** A parked bicycle along +x, .17 long. Whatever is white takes the colour it is given. */
export function bicycle(kit: Kit, g: T.Object3D) {
  const R = 0.036, L = 0.05, dark = '#2b2d34'
  for (const x of [-L, L]) { kit.mesh(g, new T.TorusGeometry(R, 0.0075, 5, 14), dark, x, R + 0.006, 0); kit.disk(g, '#ffffff', R * 0.9, 0.005, x, R + 0.006, -0.0025, R * 0.9, 14).rotation.x = Math.PI / 2 }
  for (const [a, b] of [[[-L, 0.042], [0.0, 0.09]], [[0.0, 0.034], [-0.02, 0.1]], [[0, 0.034], [L - 0.014, 0.086]], [[-0.014, 0.084], [L - 0.016, 0.09]], [[L, 0.042], [L - 0.02, 0.116]]] as const) kit.rod(g, '#ffffff', [a[0], a[1], 0], [b[0], b[1], 0], 0.0085)
  kit.rod(g, dark, [L - 0.022, 0.118, -0.028], [L - 0.022, 0.118, 0.028], 0.006); kit.box(g, '#5a3a28', 0.036, 0.012, 0.024, -0.022, 0.1, 0); kit.box(g, '#b98a5a', 0.034, 0.028, 0.044, L + 0.002, 0.086, 0)
}
export const SKIN = ['#f0c09a', '#b97a52', '#e3aa80', '#8a5638'], SUITS = ['#e2352a', '#f2b52a', '#f5f2e8', '#e8639a', '#ff7a2f', '#6b3fa8'], CAPS = ['#f5f2e8', '#e2352a', '#ffd23a', '#2f4fa8', '#f5f2e8', '#ff7a2f']
/** Bathers in a few draws: arms down, arms up, and arms out. */
export function bathers(kit: Kit, root: T.Object3D, n: number) {
  const kinds = SUITS.map((c, k) => [[-0.1, 0], [-2.95, 0.25], [0, 1.35]].map(([x, z]) => crowd(root, mould((g) => { const skin = SKIN[k % 4], d = doll(kit, g, c, { trousers: skin, hair: CAPS[k], skin }); for (const s of [-1, 1]) { const a = limb(kit, d, skin, s, 0.17, skin); a.rotation.set(x, 0, s * z) } }), Math.ceil(n / 6))))
  return { put(i: number, pose: 0 | 1 | 2, at: T.Vector3, q: T.Quaternion, size: number) { kinds[i % 6].forEach((c, k) => c.put(Math.floor(i / 6), at, q, k === pose ? size : 0)) }, send() { kinds.forEach((c) => c.forEach((m) => m.send())) } }
}
