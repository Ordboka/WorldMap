// What the celebration needs: the name, room for it, and a camera that suits a phone.
import type * as T from 'three'
import { arc, type Stroke, type spell } from '@/engine/letters'
import type { Shot, Stagehand } from '@/engine/party'
import { away } from '@/engine/stagecraft'
import { ground } from './ground'

export const NAME = 'VÄRMLAND'
export const floor = (x: number, z: number) => Math.max(0.1, ground().floor(x, z))
/** A D that ends at the bottom right, on its way down and out. */
export const OPEN_D: NonNullable<Parameters<typeof spell>[2]> = { D: [0.68, (p) => [arc(arc(p(), 0.24, 0.5, 0.44, 0.5, -52, -90).lineTo(0, 0).lineTo(0, 1).lineTo(0.24, 1) as T.Path, 0.24, 0.5, 0.44, 0.5, 90, -48)]] }

/** Everyday traffic stays out of this rectangle while the show is on, and the clouds and the scene's own geese stay out of the picture. */
export function quiet({ root }: Stagehand, x0: number, x1: number, z0: number, z1: number, ...stay: T.Object3D[]) {
  for (const o of root.parent?.children ?? []) if (o !== root && o.userData.live && !stay.includes(o)) away(root, o, () => { const { x, y, z } = o.position; return y > 5 || 'flap' in o || (x > x0 && x < x1 && z > z0 && z < z1) })
}
/** From where to where each letter goes, in letters. */
export const spans = (strokes: Stroke[]) => { const out: [number, number][] = []; for (const s of strokes) for (let i = 0; i <= 12; i++) { const { x } = s.at(i / 12), o = (out[s.letter] ??= [x, x]); o[0] = Math.min(o[0], x); o[1] = Math.max(o[1], x) } return out }

/** A phone is narrow, so the pictures with the whole name in them are taken from further away. */
export const phone = (shots: Shot[], from = 0.17, more = 1.1): Shot[] => (typeof innerWidth !== 'undefined' && innerWidth / innerHeight < 0.8 ? shots.map((s) => ((s.near ?? 1) > from ? { ...s, near: s.near! * more } : s)) : shots)
