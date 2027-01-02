// What stands all over Sweden: the flag, the red cottage and its relatives, maypoles and a few animals.
import type * as T from 'three'
import type { Kit } from '@/engine/kit'

export const BLUE = '#1267a8', YELLOW = '#fbcb16', FALU = '#9b3a2c', WHITE = '#f8f4ea'
/** The people, arms and little helpers that the Norwegian maps use too. */
export { doll, face, limb, rowboat, show } from '@/locations/norway/more-romsdal/parts'
export const flag = (kit: Kit, p: T.Object3D, x: number, y: number, z: number, h = 1) => kit.flag(p, x, y, z, { h, field: BLUE, edge: YELLOW, cross: YELLOW })

const HOMES = {
  /** Falu red with white corners: everywhere but in the far south and in the towns. */
  falu: { wall: FALU, trim: WHITE, roofs: ['#a4533d', '#5b5560', '#b05c42', '#94503f'], corners: true, pitch: 0.42 },
  /** Yellow ochre, for the vicar, the manager and the station master. */
  ochre: { wall: '#dfb45c', trim: WHITE, roofs: ['#8f4f3c', '#4d4a50'], corners: true, pitch: 0.42 },
  /** The long white farmhouses of Skåne, thatched or with red tiles. */
  skane: { wall: '#f4efe3', trim: '#c9bfa8', roofs: ['#b4a078', '#a8553c', '#b89f6c'], corners: false, pitch: 0.62 },
  /** Gotland limestone, plastered. */
  gotland: { wall: '#ece3cf', trim: '#b9ab8d', roofs: ['#a8553c', '#8d8778', '#b8674a'], corners: false, pitch: 0.55 },
  /** White wood on the west coast, side by side. */
  bohus: { wall: '#fbfaf5', trim: '#dfe5e4', roofs: ['#a8553c', '#b8674a', '#9c4c38'], corners: false, pitch: 0.42 },
  /** Boathouses and barns, without a door in white. */
  shed: { wall: '#93362a', trim: '#93362a', roofs: ['#55525a', '#6b6460'], corners: false, pitch: 0.4 },
  /** Plaster in the warm colours of Swedish towns. */
  town: { wall: '#e3bd84', trim: '#f6ecd6', roofs: ['#5b5f66', '#8f4f3c'], corners: false, pitch: 0.35 },
} as const
export type Style = keyof typeof HOMES
/** A Swedish house, gable to +z. `i` picks the roof. For villages keep `w` near .24. */
export function home(kit: Kit, p: T.Object3D, style: Style, x: number, z: number, { w = 0.24, d = 0.34, h = 0.19, y = 0, turn = 0, i = 0, wall, chimney = false, floors = 1 }: { w?: number; d?: number; h?: number; y?: number; turn?: number; i?: number; wall?: string; chimney?: boolean; floors?: number } = {}) {
  const s = HOMES[style], long = style === 'skane' ? 1.5 : 1, g = kit.house(p, wall ?? s.wall, x, z, { w, d: d * long, h, y, turn, roof: s.roofs[i % s.roofs.length], trim: s.trim, pitch: s.pitch, chimney, floors })
  if (s.corners) for (const a of [-1, 1]) for (const b of [-1, 1]) kit.box(g, WHITE, w * 0.09, h, w * 0.09, (a * w) / 2, 0, (b * d) / 2)
  return g
}
/** A maypole as they stand on greens all over the country at Midsummer, `h` high. `bare` has not been dressed yet. */
export function maypole(kit: Kit, p: T.Object3D, h = 1.6, bare = false) {
  const g = kit.live(p), green = bare ? '#b08a5c' : '#4f8f3f'
  kit.rod(g, green, [0, 0, 0], [0, h, 0], h * 0.018); kit.rod(g, green, [-h * 0.24, h * 0.8, 0], [h * 0.24, h * 0.8, 0], h * 0.016)
  if (!bare) {
    for (const s of [-1, 1]) { const r = kit.ring(g, '#4f8f3f', h * 0.095, h * 0.017, s * h * 0.2, h * 0.68, 0); r.scale.z = 1.2; for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; kit.ball(g, ['#f2c230', '#ffffff', '#3f6fc0'][i % 3], h * 0.017, s * h * 0.2 + Math.cos(a) * h * 0.095, h * 0.68 + Math.sin(a) * h * 0.095, h * 0.014) } }
    kit.box(g, BLUE, h * 0.012, h * 0.1, h * 0.012, 0, h, 0); kit.box(g, YELLOW, h * 0.11, h * 0.05, 0.008, h * 0.06, h * 1.04, 0)
  }
  return g
}
