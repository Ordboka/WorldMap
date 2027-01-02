// What the finds of Djurgården stand on, and a few things that several of them need.
import type * as T from 'three'
import { Vector3 } from 'three'
import type { Kit, Paint } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { cue } from '../gamla-stan/cast'
import { ground } from './ground'

export type Stage = World3D
/** A level floor on a slope: the height of the highest corner, with a wall under it down to the lowest. */
export function pad(kit: Kit, root: T.Object3D, x: number, z: number, w: number, d: number, turn: number, top: Paint, wall: string) {
  let low = 9, high = 0; const c = Math.cos(turn), s = Math.sin(turn)
  for (const u of [-0.5, -0.25, 0, 0.25, 0.5]) for (const v of [-0.5, 0, 0.5]) { const y = ground(x + u * w * c + v * d * s, z - u * w * s + v * d * c); low = Math.min(low, y); high = Math.max(high, y) }
  const o = kit.group(root, x, low, z); o.rotation.y = turn; kit.box(o, wall, w, high - low + 0.02, d, 0, -0.03, 0); kit.box(o, top, w - 0.03, 0.02, d - 0.03, 0, high - low - 0.01, 0)
  const g = kit.live(root, x, high + 0.01, z); g.rotation.y = turn; return g
}
export const spot = (g: T.Object3D, x: number, y: number, z: number) => g.localToWorld(new Vector3(x, y, z))
export const knock = (sound: Stage['sound'], t: number, n = 40, vol = 0.13) => cue(t, () => sound.note(n, { voice: 'wood', dur: 0.08, vol }))
/** A painting in a gilded frame, standing on its lower edge. 0 is a red evening, 1 the sea, 2 a wood, 3 somebody. */
export function painting(kit: Kit, p: T.Object3D, n: number, w = 0.2, h = 0.15) {
  const g = kit.live(p), sky = ['#e8743c', '#9fc4dc', '#dfe0a8', '#c9b08a'][n % 4], low = ['#3a4a78', '#2f6f9a', '#3f6b45', '#5a4a5e'][n % 4]
  kit.box(g, '#d9ae4a', w, h, 0.014); kit.box(g, sky, w - 0.03, h - 0.03, 0.02, 0, 0.015, 0); kit.box(g, low, w - 0.03, h * 0.34, 0.022, 0, 0.015, 0)
  if (n % 4 === 3) { kit.ball(g, '#f0c09a', h * 0.14, 0, h * 0.62, 0.008, h * 0.16, 0.01); kit.box(g, '#26262e', w * 0.3, h * 0.36, 0.026, 0, 0.015, 0) } else if (n % 4 === 2) for (const x of [-0.25, 0, 0.27]) kit.box(g, '#4a3c34', w * 0.05, h * 0.62, 0.025, x * w, h * 0.16, 0); else kit.ball(g, '#fff0b8', h * 0.1, w * 0.18, h * 0.66, 0.008, h * 0.1, 0.01)
  return g
}
/** A flower on a stem, `h` high. */
export function flower(kit: Kit, p: T.Object3D, colour: string, h = 0.12, r = 0.022) { kit.rod(p, '#4f8a45', [0, 0, 0], [0, h, 0], 0.006); for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2; kit.ball(p, colour, r, Math.cos(a) * r, h, Math.sin(a) * r, r * 0.7) } kit.ball(p, '#f7d55a', r * 0.7, 0, h + r * 0.5, 0) }
