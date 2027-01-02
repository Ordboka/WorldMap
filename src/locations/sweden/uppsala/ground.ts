// Uppsala län: a plain of fields around one town, deep forest with ironworks in the north, a ragged coast in the east, and Mälaren along the south.
import { kept } from '@/engine/answers'
import { dice } from '@/engine/ease'
import { pick, survey, type Plan } from '../land'
import border from './border.json'
import relief from './relief.json'
import water from './water.json'

const plan = {
  relief, border, water, perKm: 0.23, rise: 3.6, rim: 18.8, center: [60.13, 17.72],
  // The town and what lies around it share a few kilometres, so they stand further apart here, each in its true direction.
  spots: {
    uppsala: [59.858, 17.638, 1.4], mounds: [59.97, 17.65, 1.15], spanner: [59.69, 17.0, 0.9], linnaeus: [59.787, 17.87, 1.1], tools: [59.703, 17.621, 0.95, 0.34], bruk: [60.4, 17.86, 1.3],
    oregrund: [60.335, 18.42, 0.5], shoes: [60.392, 18.13, 0.95], orskar: [60.525, 18.37, 0.3, 0.14],
  },
  routes: [
    { name: 'dal', kind: 'river', via: [4, 0, 3], wide: 0.24 },
    { name: 'fyrisnorth', kind: 'river', via: [[60.25, 17.68], [60.17, 17.72], [60.08, 17.77], [59.98, 17.765], [59.925, 17.7], [59.911, 17.655]], wide: 0.13 },
    { name: 'fyrissouth', kind: 'river', via: [[59.808, 17.684], [59.79, 17.66], [59.765, 17.64]], wide: 0.15 },
    { name: 'ostkust', kind: 'rail', via: [[59.33, 18.0], [59.5, 17.92], [59.65, 17.93], [59.73, 17.79], [59.8, 17.76], [59.86, 17.78], [59.95, 17.81], [60.05, 17.8], [60.15, 17.7], [60.22, 17.68], [60.35, 17.51], [60.5, 17.42], [60.62, 17.42], [60.68, 17.2], [60.85, 17.1]] },
    { name: 'dalabanan', kind: 'rail', via: [[60.04, 17.775], [60.05, 17.6], [59.98, 17.45], [59.95, 17.2], [59.93, 17.0], [59.94, 16.86], [59.92, 16.6], [60.0, 16.35]] },
    { name: 'malarbanan', kind: 'rail', via: [[59.4, 17.85], [59.56, 17.52], [59.6, 17.35], [59.635, 17.07], [59.61, 16.8], [59.61, 16.55], [59.55, 16.3]] },
    { name: 'lenna', kind: 'rail', via: [[59.865, 17.79], [59.875, 17.95], [59.885, 18.05], [59.92, 18.12]] },
    { name: 'e4', kind: 'road', via: [[59.42, 18.05], [59.6, 18.02], [59.7, 18.0], [59.79, 17.99], [59.87, 17.95], [60.0, 17.9], [60.1, 17.7], [60.15, 17.6], [60.3, 17.55], [60.5, 17.36], [60.6, 17.3], [60.7, 17.1], [60.85, 17.0]] },
    { name: 'r288', kind: 'road', via: [[59.87, 17.95], [59.97, 18.05], [60.08, 18.1], [60.17, 18.2], [60.26, 18.38], [60.31, 18.4]] },
    { name: 'r76', kind: 'road', via: [[60.26, 18.38], [60.35, 18.22], [60.36, 18.05], [60.46, 17.86], [60.56, 17.62], [60.6, 17.45], [60.6, 17.3]] },
    { name: 'r55', kind: 'road', via: [[59.862, 17.518], [59.79, 17.5], [59.73, 17.34], [59.65, 17.1], [59.6, 17.0], [59.52, 16.98], [59.4, 17.0]] },
    { name: 'r72', kind: 'road', via: [[59.8, 17.4715], [59.8, 17.25], [59.84, 17.12], [59.89, 17.02], [59.88, 16.84], [59.86, 16.5], [59.92, 16.3]] },
  ],
  villages: [
    [59.92, 17.52, 3], [59.76, 17.71, 2], [59.9, 17.87, 3], [59.85, 17.85, 2], [59.79, 17.58, 2], [59.95, 17.93, 2], [59.635, 17.08, 6], [59.6, 17.12, 2], [59.57, 17.54, 5], [59.73, 17.8, 4], [59.94, 16.86, 4], [59.93, 17.0, 3], [60.345, 17.52, 6], [60.62, 17.44, 5], [60.57, 17.44, 3], [60.51, 17.44, 2],
    [60.255, 18.38, 4], [60.33, 18.43, 4], [60.3, 18.37, 2], [60.17, 18.19, 4], [60.2, 17.9, 3], [60.22, 17.7, 3], [60.02, 17.74, 3], [60.09, 17.7, 2], [60.35, 18.05, 2], [60.52, 17.65, 3], [60.4, 17.72, 2],
    [60.08, 17.35, 2], [60.07, 16.9, 2], [59.72, 17.35, 2], [59.78, 17.25, 2], [59.83, 17.05, 2], [59.7, 17.0, 2], [59.56, 17.2, 2], [59.6, 17.35, 2], [59.98, 18.0, 2], [60.05, 18.15, 2], [59.94, 18.2, 2], [60.0, 18.3, 2], [60.3, 17.3, 2], [60.44, 17.4, 2], [60.35, 18.55, 2], [60.42, 18.42, 2], [59.99, 17.2, 2], [60.13, 17.5, 2], [59.74, 17.15, 2], [60.1, 18.35, 2], [59.86, 18.1, 2], [59.67, 17.3, 2],
  ],
} satisfies Plan
/** Where the three reactors at Forsmark stand, seen from the spot of that find. */
export const REACTORS = [[-0.3, -0.5], [-0.05, -0.5], [0.27, -0.42]] as const
export type Site = keyof typeof plan.spots
export const ground = kept(() => survey<Site>(plan as Plan<Site>))

const STEP = 0.2, PLAINS = [[59.88, 17.58, 4.3], [59.64, 17.06, 3.2], [60.36, 17.5, 1.7], [59.95, 16.93, 1.9], [60.04, 18.07, 1.7], [60.15, 17.62, 1.2], [60.25, 18.33, 1.3], [59.72, 17.4, 2], [60.55, 17.5, 0.9], [60.34, 18.5, 0.6]] as const
const start = (v: number, row: number) => { let k = Math.floor(v / STEP); for (let i = 0; i < 8 && dice(k, row) >= 0.22; i++) k--; return k }
let plains: [x: number, z: number, r: number][] | undefined
/** Clay and fields where the sea was last, around the towns. The ice left stones on all the rest, and there it is forest. */
export const wooded = (x: number, z: number) => { plains ??= PLAINS.map(([a, b, r]) => [...ground().at(a, b), r]); const edge = 0.5 * Math.sin(x * 1.3 + z * 0.7) + 0.35 * Math.sin(x * 2.3 - z * 1.9) + 0.25 * Math.sin(z * 3.1 + x); return plains.every(([a, b, r]) => Math.hypot(x - a, (z - b) * 1.1) > r + edge * Math.min(1, r / 2)) }
/** The last day of April: winter wheat is up, the rest has just been ploughed or is last year's straw. */
export const april = (_m: number, _steep: number, wobble: number, x: number, z: number) => {
  if (wooded(x, z)) return Math.sin(x * 2.7 + 1) * Math.sin(z * 3.1) + wobble * 0.3 > 0.98 ? '#a3b678' : pick(x, z, wobble, ['#6f8f4c', '#7d9a54', '#667f45', '#8b9c5c'])
  const band = Math.floor(z / (STEP * 4)), k = dice(start(x + (band % 2) * 0.4, band * 7 + 3) * 3 + 1, band * 5 + 2)
  return k < 0.3 ? '#6fb544' : k < 0.47 ? '#94c553' : k < 0.62 ? '#9c7452' : k < 0.74 ? '#b8916a' : k < 0.9 ? '#dcc78a' : '#83a94e'
}
