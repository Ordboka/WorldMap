// Värmland: long narrow lakes between long wooded ridges, all of them running the same way, and one river that comes down from Norway to the great lake.
import { kept } from '@/engine/answers'
import { dice } from '@/engine/ease'
import { pick, survey, type Plan } from '../land'
import border from './border.json'
import relief from './relief.json'
import water from './water.json'

const plan = {
  relief, border, water, perKm: 0.136, rise: 2.1, rim: 19.2, squeeze: 0.76, soft: 3, ashore: true, center: [59.93, 13.08],
  spots: {
    marbacka: [59.795, 13.37, 1.1, 0.34], crest: [60.13, 13.29, 1.3, 0.42], raft: [60.69, 12.86, 0.6, 0.24], ironclad: [59.665, 14.2, 1.2, 0.57], karlstad: [59.38, 13.504, 0.75], elk: [59.88, 12.5, 1.05], cars: [59.4, 11.98, 1.1],
    // Banks of sand that the river has to go around: Klarälven is known for its bends.
    bend1: [60.608, 13.047, 0.36, 0.22], bend2: [60.522, 13.1, 0.36, 0.21], bend3: [60.442, 13.24, 0.36, 0.2], bend4: [60.27, 13.56, 0.38],
  },
  routes: [
    { name: 'klaralven', kind: 'river', via: [10, 8, 11], wide: 0.3 },
    { name: 'rottnan', kind: 'river', via: [18, 37], wide: 0.12 },
    { name: 'norsalven', kind: 'river', via: [17], wide: 0.14 },
    { name: 'byalven', kind: 'river', via: [20, 39], wide: 0.12 },
    { name: 'byalven2', kind: 'river', via: [40, 19], wide: 0.14 },
    { name: 'svartalven', kind: 'river', via: [16], wide: 0.12 },
    { name: 'varmlandsbanan', kind: 'rail', via: [[58.95, 14.9], [59.24, 14.43], [59.32, 14.11], [59.42, 13.88], [59.43, 13.5], [59.5, 13.31], [59.6, 12.95], [59.67, 12.59], [59.88, 12.27], [59.98, 12.12], [60.19, 11.98], [60.2, 11.4]] },
    { name: 'fryksdalsbanan', kind: 'rail', via: [[59.51, 13.3], [59.66, 13.18], [59.84, 13.12], [60.0, 13.03], [60.13, 13.0]] },
    { name: 'vanerbanan', kind: 'rail', via: [[59.5, 13.31], [59.36, 13.09], [59.14, 12.95], [59.04, 12.71], [58.7, 12.45]] },
    { name: 'e18', kind: 'road', via: [[59.55, 11.5], [59.5, 11.86], [59.39, 12.15], [59.36, 12.7], [59.34, 13.05], [59.37, 13.4], [59.4, 13.8], [59.3, 14.1], [59.33, 14.55], [59.3, 15.0]] },
    { name: 'r62', kind: 'road', via: [[59.434, 13.61], [59.6, 13.5], [59.83, 13.56], [60.17, 13.52], [60.41, 13.46], [60.54, 13.3], [60.66, 13.12], [60.8, 12.92], [61.0, 12.72], [61.15, 12.75]] },
    { name: 'e45', kind: 'road', via: [[58.85, 12.55], [59.1, 12.9], [59.34, 13.05], [59.6, 13.13], [59.84, 13.18], [60.14, 13.03], [60.38, 13.24], [60.55, 13.5], [60.75, 13.9]] },
    { name: 'r63', kind: 'road', via: [[59.4, 13.8], [59.55, 14.0], [59.71, 14.17], [59.85, 14.25], [60.1, 14.5]] },
  ],
  villages: [
    [59.42, 13.38, 6], [59.38, 13.66, 6], [59.43, 13.55, 4], [59.31, 14.1, 8], [59.71, 14.17, 6], [59.66, 12.6, 7], [59.13, 12.93, 6], [59.84, 13.12, 5], [60.14, 13.01, 5], [60.03, 13.7, 5], [59.84, 13.54, 3], [59.89, 12.29, 4], [59.43, 12.2, 4], [59.35, 13.1, 4], [59.51, 13.32, 4], [59.53, 13.48, 3], [59.53, 14.27, 3], [59.24, 14.43, 3],
    [60.17, 13.52, 3], [60.38, 13.4, 2], [60.84, 12.62, 3], [60.97, 12.62, 2], [59.51, 11.85, 2], [59.3, 12.5, 2], [59.62, 12.85, 2], [60.55, 12.8, 2], [59.7, 13.55, 2], [59.45, 13.8, 2], [59.57, 13.75, 4], [59.0, 13.2, 3], [59.2, 12.7, 2], [60.25, 12.9, 2], [59.98, 14.15, 2], [59.7, 12.25, 2], [59.72, 13.8, 1], [59.55, 12.3, 1],
  ],
} satisfies Plan
export const ground = kept(() => survey<keyof typeof plan.spots>(plan as Plan<keyof typeof plan.spots>))

/** Farmland lies low, by the lakes and in the south. The rest is forest. */
export const farmed = (x: number, z: number, m: number) => m < 118 + 26 * Math.sin(x * 0.9 + 1) * Math.sin(z * 0.7) && z > -4
/** The first week of October: stubble and new rye in the fields, bilberry leaves gone red under the trees, bogs the colour of a fox. */
export const october = (m: number, steep: number, wobble: number, x: number, z: number) => {
  if (farmed(x, z, m) && steep > 0.42) return pick(x, z, wobble, ['#7d8f4a', '#8a9a50', '#74853f']) // nobody ploughs a slope
  if (farmed(x, z, m)) { const k = dice(Math.floor(x / 0.6) * 3 + 1, Math.floor(z / 0.4) * 5 + 2); return k < 0.34 ? '#dcc074' : k < 0.58 ? '#8fb255' : k < 0.8 ? '#c9b566' : '#a8bd62' }
  if (m > 560) return pick(x, z, wobble, ['#a8895a', '#9c8f5c', '#b0744c', '#8f8a58'])
  if (steep < 0.12 && wobble > 0.55 && m > 200) return pick(x, z, wobble, ['#c08a4a', '#b9793e', '#c9a052'])
  return pick(x, z, wobble, ['#6f7a40', '#7d8246', '#8a6e42', '#62743f', '#94894a'])
}
