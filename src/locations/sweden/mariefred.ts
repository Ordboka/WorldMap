// S/S Mariefred from 1903, who has sailed from Stockholm to Mariefred every summer since, with the steam engine she was born with.
import * as T from 'three'
import { carries } from '@/core/voyage'
import type { Kit, P2 } from '@/engine/kit'
import { tag } from '../norway/ships'
import { smoke } from './stockholm/models'

type P = T.Object3D
/** Where her smoke comes out, for a length of 1. */
const TOP: [number, number, number] = [-0.03, 0.345, 0]

/** `len` long along +x, and as wide as 6.33 metres are next to 32.84: white, with a brown strake, small windows in brown frames, big ones in the saloon at the back, a roof over the whole upper deck and a thin black funnel
 *  (https://mariefred.info and https://sv.wikipedia.org/wiki/S/S_Mariefred). */
export function mariefred(kit: Kit, p: P, len: number, boards = true) {
  const g = kit.live(p), o = kit.group(g), WHITE = '#fbfaf6', WOOD = '#8b5433', DARK = '#1d1f23', ROOF = '#dfe3e1', RAIL = '#eef0ee'; tag(g, 'mariefred'); if (boards) carries(g, 'mariefred'); o.scale.setScalar(len)
  const hull = (k: number, bow = 0.5): P2[] => [[-0.5, 0], [-0.475, -0.06 * k], [-0.4, -0.092 * k], [-0.1, -0.104 * k], [0.2, -0.1 * k], [0.37, -0.06 * k], [bow, 0], [0.37, 0.06 * k], [0.2, 0.1 * k], [-0.1, 0.104 * k], [-0.4, 0.092 * k], [-0.475, 0.06 * k]], deck = (from: number, to: number, w: number): P2[] => [[from, -w * 0.5], [from + 0.05, -w * 0.9], [from + 0.14, -w], [to - 0.05, -w], [to, -w * 0.7], [to, w * 0.7], [to - 0.05, w], [from + 0.14, w], [from + 0.05, w * 0.9], [from, w * 0.5]]
  kit.area(o, '#8e3a2e', hull(0.95, 0.49), { y: -0.04, h: 0.05, soft: false }); kit.area(o, WHITE, hull(1), { y: 0.01, h: 0.052, soft: false }); kit.area(o, WOOD, hull(1.03, 0.505), { y: 0.062, h: 0.006, soft: false })
  for (let i = 0; i < 12; i++) kit.box(o, DARK, 0.01, 0.01, 0.209, -0.36 + i * 0.044, 0.034, 0)
  // The foredeck is open, behind a bulwark that rises to the bow.
  kit.area(o, '#b98a5c', [[0.2, -0.088], [0.36, -0.054], [0.47, 0], [0.36, 0.054], [0.2, 0.088]], { y: 0.066, h: 0.006, soft: false })
  for (const s of [-1, 1]) for (const [a, b, h] of [[[0.24, 0.094], [0.37, 0.06], 0.026], [[0.37, 0.06], [0.5, 0], 0.036]] as const) { const w = kit.box(o, WHITE, Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.006, h, 0.008, (a[0] + b[0]) / 2, 0.066, (s * (a[1] + b[1])) / 2); w.rotation.y = Math.atan2(s * (a[1] - b[1]), b[0] - a[0]) }
  for (const s of [-1, 1]) { const n = kit.group(o, 0.345, 0.082, s * 0.078); n.rotation.y = s > 0 ? 0.26 : Math.PI - 0.26; kit.sign(n, 'MARIEFRED', 0.016, 0, 0, 0.002, { bg: WHITE, ink: '#2b2420' }) }
  kit.area(o, WHITE, deck(-0.49, 0.25, 0.1), { y: 0.066, h: 0.06, soft: false })
  for (let i = 0; i < 9; i++) { kit.box(o, WOOD, 0.021, 0.032, 0.203, -0.13 + i * 0.041, 0.082, 0); kit.box(o, kit.window, 0.014, 0.025, 0.206, -0.13 + i * 0.041, 0.0855, 0) }
  kit.box(o, WOOD, 0.2, 0.04, 0.203, -0.27, 0.078, 0); for (let i = 0; i < 6; i++) kit.box(o, kit.window, 0.027, 0.033, 0.206, -0.35 + i * 0.032, 0.0815, 0)
  // The upper deck, and the bridge with her name on it in front.
  kit.area(o, WOOD, deck(-0.5, 0.27, 0.107), { y: 0.126, h: 0.006, soft: false }); kit.area(o, WHITE, deck(0.14, 0.275, 0.106), { y: 0.132, h: 0.028, soft: false }); { const n = kit.group(o, 0.277, 0.146, 0); n.rotation.y = Math.PI / 2; kit.sign(n, 'MARIEFRED', 0.02, 0, 0, 0, { bg: WHITE, ink: '#2b2420' }) }
  for (const [a, b] of [[-0.37, -0.24], [-0.1, 0.25]]) { kit.area(o, WHITE, deck(a, b, 0.064), { y: 0.132, h: 0.066, soft: false }); for (let x = a + 0.03; x < b - 0.02; x += 0.05) { kit.box(o, WOOD, 0.032, 0.03, 0.131, x, 0.16, 0); kit.box(o, kit.window, 0.025, 0.023, 0.134, x, 0.1635, 0) } }
  for (const z of [-0.045, 0, 0.045]) kit.box(o, kit.window, 0.006, 0.028, 0.036, 0.25, 0.164, z)
  kit.area(o, ROOF, deck(-0.49, 0.29, 0.112), { y: 0.198, h: 0.009, soft: false })
  for (const s of [-1, 1]) {
    for (let i = 0; i < 9; i++) kit.rod(o, RAIL, [-0.42 + i * 0.07, 0.132, s * 0.103], [-0.42 + i * 0.07, 0.2, s * 0.103], 0.003)
    for (const y of [0.147, 0.162]) kit.rod(o, RAIL, [-0.44, y, s * 0.102], [0.14, y, s * 0.102], 0.0028)
    for (const x of [-0.07, 0.01, 0.09]) kit.ring(o, '#e2622f', 0.012, 0.0045, x, 0.152, s * 0.108)
  }
  kit.disk(o, DARK, 0.023, 0.14, TOP[0], 0.205, 0, 0.021, 16); kit.rod(o, DARK, [0.005, 0.205, 0], [0.005, 0.335, 0], 0.004); for (const z of [-0.045, 0.045]) kit.box(o, WHITE, 0.07, 0.022, 0.032, 0.02, 0.207, z)
  kit.rod(o, '#5b3328', [-0.13, 0.2, 0], [-0.13, 0.235, 0], 0.011); kit.ball(o, '#5b3328', 0.018, -0.125, 0.238, 0)
  kit.rod(o, DARK, [0.2, 0.205, 0], [0.2, 0.265, 0], 0.0045)
  // The mast is right in the bow, with a blue pennant. The flag is at the other end.
  kit.rod(o, '#a8713f', [0.455, 0.07, 0], [0.455, 0.33, 0], 0.0055); kit.cut(o, '#2459a6', [[0, 0], [-0.075, 0.022], [0, 0.044]], 0.004, 0.452, 0.28, 0); kit.cut(o, '#ffffff', [[-0.012, 0.022], [-0.024, 0.012], [-0.036, 0.022], [-0.024, 0.032]], 0.006, 0.452, 0.28, 0)
  kit.rod(o, '#a8713f', [-0.485, 0.13, 0], [-0.53, 0.24, 0], 0.004); kit.box(o, '#1267a8', 0.075, 0.046, 0.004, -0.566, 0.19, 0); kit.box(o, '#fbcb16', 0.076, 0.01, 0.006, -0.566, 0.208, 0); kit.box(o, '#fbcb16', 0.01, 0.047, 0.006, -0.551, 0.19, 0)
  return g
}
/** She burns coal, and it shows. */
export const steaming = (kit: Kit, g: P, len: number) => smoke(kit, g, [TOP[0] * len, TOP[1] * len, 0], 4, '#8b8d92')
export const vessel = (kit: Kit, g: P) => void mariefred(kit, g, 0.5, false)
