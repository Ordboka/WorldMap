import * as T from 'three'
import type { Kit } from '@/engine/kit'

const UP = new T.Vector3(0, 1, 0), d = new T.Vector3()
/** A rope whose two ends can move. */
export function rod(kit: Kit, p: T.Object3D, color: string, r: number) {
  const g = kit.live(p); kit.disk(g, color, r, 1, 0, 0, 0, r, 6)
  return Object.assign(g, { from(a: T.Vector3, b: T.Vector3) { d.subVectors(b, a); const l = Math.max(0.001, d.length()); g.position.copy(a); g.scale.set(1, l, 1); g.quaternion.setFromUnitVectors(UP, d.divideScalar(l)) } })
}
