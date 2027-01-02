// Södermanland: a great lake in the north, a smaller one in the west, a skerry coast in the south-east, and fields, oaks and manors between.
import { kept } from '@/engine/answers'
import { dice } from '@/engine/ease'
import { pick, survey, type Coord, type Plan } from '../land'
import border from './border.json'
import relief from './relief.json'
import water from './water.json'

const PER_KM = 0.238
/** A round pool, `r` units wide, for boats around something. */
const pool = (lat: number, lon: number, r: number, wide = 1): Coord[] => Array.from({ length: 18 }, (_, i) => [lat + (r * Math.sin(i * 0.349)) / PER_KM / 110.57, lon + (r * wide * Math.cos(i * 0.349)) / PER_KM / 57.4])
const plan = {
  relief, border, water, perKm: PER_KM, rise: 2.4, rim: 17.5, center: [58.98, 16.72], skip: [0], // the shore of Mälaren is in the relief, with its islands (scripts/bake-shore.mjs)
  spots: {
    gripsholm: [59.25, 17.13, 1.7, 0.2], sundby: [59.2, 16.19, 1.25], sigurd: [59.415, 16.67, 0.95, 0.25], harpsund: [59.11, 16.44, 1.15], trosa: [58.905, 17.56, 0.7, 0.12],
    eskilstuna: [59.365, 16.49, 0.75], nykoping: [58.765, 16.97, 0.6], strangnas: [59.375, 17.03, 0.4],
  },
  dig: [pool(58.858, 17.59, 0.88, 1.6)],
  routes: [
    { name: 'eskilsan', kind: 'river', via: [[59.29, 16.42], [59.33, 16.44], [59.39, 16.42], [59.43, 16.45], [59.47, 16.47]], wide: 0.16 },
    { name: 'nykopingsan', kind: 'river', via: [[58.93, 16.5], [58.86, 16.63], [58.83, 16.77], [58.81, 16.88], [58.77, 17.03], [58.74, 17.05], [58.71, 17.08]], wide: 0.16 },
    { name: 'trosaan', kind: 'river', via: [[59.05, 17.35], [58.99, 17.42], [58.94, 17.47], [58.89, 17.47], [58.86, 17.5]], wide: 0.13 },
    { name: 'vastra', kind: 'rail', via: [[59.24, 17.72], [59.16, 17.62], [59.05, 17.31], [59.07, 17.12], [59.09, 17.0], [59.07, 16.82], [59.055, 16.59], [58.995, 16.2], [59.04, 15.87], [59.07, 15.5]] },
    { name: 'svealand', kind: 'rail', via: [[59.23, 17.66], [59.17, 17.47], [59.145, 17.25], [59.145, 17.03], [59.21, 16.9], [59.33, 16.92], [59.35, 16.8], [59.33, 16.6], [59.33, 16.35], [59.42, 16.12], [59.4, 15.85]] },
    { name: 'nykoping', kind: 'rail', via: [[59.12, 17.6], [58.96, 17.46], [58.86, 17.24], [58.78, 17.05], [58.74, 16.85], [58.68, 16.45], [58.6, 16.2], [58.55, 15.95]] },
    { name: 'tgoj', kind: 'rail', via: [[58.68, 17.09], [58.74, 17.0], [58.82, 16.75], [58.92, 16.68], [59.05, 16.63], [59.16, 16.56], [59.27, 16.5], [59.32, 16.5]] },
    { name: 'steam', kind: 'rail', via: [[59.25, 16.95], [59.19, 17.0], [59.166, 17.12], [59.18, 17.25], [59.215, 17.33]], wide: 0.1 },
    { name: 'e4', kind: 'road', via: [[58.55, 16.1], [58.64, 16.4], [58.72, 16.7], [58.8, 16.95], [58.9, 17.25], [58.98, 17.43], [59.14, 17.55], [59.22, 17.62]] },
    { name: 'e20', kind: 'road', via: [[59.22, 17.62], [59.14, 17.45], [59.12, 17.25], [59.12, 17.03], [59.2, 16.85], [59.31, 16.85], [59.32, 16.7], [59.3, 16.5], [59.37, 16.3], [59.42, 16.0], [59.4, 15.7]] },
    { name: 'r55', kind: 'road', via: [[58.62, 16.2], [58.8, 16.2], [58.97, 16.25], [59.03, 16.55], [59.13, 16.73], [59.24, 16.8], [59.31, 16.85]] },
    { name: 'r52', kind: 'road', via: [[58.8, 16.95], [58.8, 16.7], [58.88, 16.42], [58.97, 16.25], [59.03, 15.95], [59.03, 15.6]] },
    { name: 'r53', kind: 'road', via: [[58.8, 16.95], [58.93, 16.9], [59.03, 16.8], [59.13, 16.73], [59.22, 16.6], [59.3, 16.5]] },
    { name: 'r218', kind: 'road', via: [[58.98, 17.43], [58.95, 17.52]] },
  ],
  villages: [
    [59.37, 16.44, 8], [59.36, 16.56, 8], [59.42, 16.47, 5], [58.77, 17.0, 8], [58.75, 16.94, 6], [58.68, 17.07, 6], [59.0, 16.21, 9], [59.37, 17.02, 8], [59.33, 17.1, 5], [59.06, 16.59, 6], [59.05, 17.3, 6], [59.13, 16.72, 4], [59.04, 15.88, 5], [59.17, 16.5, 4], [58.95, 17.49, 4], [58.92, 17.53, 6],
    [58.8, 16.79, 4], [58.86, 17.24, 4], [58.83, 16.52, 4], [59.15, 16.03, 3], [59.28, 16.67, 3], [59.23, 16.95, 3], [59.36, 17.2, 4], [59.07, 16.83, 4], [58.91, 16.63, 3], [58.87, 16.7, 3], [58.64, 16.8, 4], [59.07, 17.14, 3], [59.09, 16.98, 3], [59.08, 16.2, 3], [59.29, 15.97, 3], [59.2, 16.8, 3], [59.42, 16.8, 3], [58.93, 16.35, 3], [58.98, 17.1, 3], [58.78, 17.3, 3], [59.33, 16.75, 3], [58.95, 16.05, 3], [59.15, 16.25, 2], [58.7, 16.6, 3], [59.43, 17.0, 3], [58.9, 16.95, 3],
  ],
} satisfies Plan
export const ground = kept(() => survey<keyof typeof plan.spots>(plan as Plan<keyof typeof plan.spots>))

// ---------- fields that end where the triangles end, as in Skåne, but smaller and with woods in between ----------
export const STEP = 0.2
const start = (v: number, row: number) => { let k = Math.floor(v / STEP); for (let i = 0; i < 6 && dice(k, row) >= 0.27; i++) k--; return k }
export const field = (x: number, z: number) => { const band = Math.floor(z / (STEP * 4)), i = start(x + (band % 2) * 0.4, band * 7 + 5); return dice(i * 3 + 2, band * 5 + 1) }
/** Where the forest is: on the high ground in the south-west, and in patches everywhere else. */
export const wooded = (x: number, z: number, m: number) => m + 16 * Math.sin(x * 0.9 + 1.4 * Math.sin(z * 0.7)) + 14 * Math.sin(z * 1.15 + x * 0.35) > 52
/** The last week of May: everything is as green as it will ever be, and what is not green is white. */
export const may = (m: number, steep: number, wobble: number, x: number, z: number) => {
  if (m < 1.5 && steep > 0.2) return pick(x, z, wobble, ['#b9ab98', '#a9b079', '#94b065'])
  if (wooded(x, z, m)) return pick(x, z, wobble, ['#5f9450', '#6a9e54', '#558a4d', '#77a85a'])
  const k = field(x, z)
  return k < 0.1 ? '#f1dc52' : k < 0.34 ? '#86bb52' : k < 0.52 ? '#a6cd68' : k < 0.66 ? '#70a94b' : k < 0.78 ? '#c4d98c' : k < 0.86 ? '#b89d78' : '#94c35e'
}
