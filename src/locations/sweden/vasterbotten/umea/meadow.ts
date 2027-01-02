// The meadow south of Teg, on both sides of the road out of town: in the first week of June it is white with dandelion clocks. The celebration lives here.
import { dice } from '@/engine/ease'
import type { P2 } from '@/engine/kit'
import { R, ways } from './land'

/** Its middle, and half of its width and depth. */
export const MEADOW = { x: -0.95, z: 13.75, w: 6.6, d: 3.3 }
/** 0 in the middle, 1 where it ends. */
export const inMeadow = (x: number, z: number) => (((x - MEADOW.x) / MEADOW.w) ** 4 + ((z - MEADOW.z) / MEADOW.d) ** 4) ** 0.25
/** Where the first `n` of them grow. */
export function clocks(n: number) {
  const out: P2[] = []
  for (let i = 0; out.length < n && i < n * 4; i++) { const x = MEADOW.x + (dice(i, 31) * 2 - 1) * MEADOW.w, z = MEADOW.z + (dice(i, 32) * 2 - 1) * MEADOW.d; if (inMeadow(x, z) < 0.9 + 0.1 * dice(i, 33) && Math.hypot(x, z) < R - 0.4 && ways.near(x, z).d > 0.26) out.push([x, z]) }
  return out
}
