// Dalarna: two rivers that meet, a ring of lakes in the middle, farmland in the south-east and bare mountains in the north-west.
import { kept } from '@/engine/answers'
import { pick, survey, type Plan } from '../land'
import border from './border.json'
import relief from './relief.json'
import water from './water.json'

/** Sälen to Mora, 90 kilometres, as the skiers go. */
export const COURSE: [lat: number, lon: number][] = [[61.155, 13.3], [61.17, 13.5], [61.15, 13.72], [61.12, 13.9], [61.09, 14.08], [61.06, 14.26], [61.02, 14.4], [61.005, 14.5]]
// Falun's pit is 8 kilometres wide on this map. The road and the railway go round it in the north, and in water.json the lake Runn is a little smaller and further east than it is.
const plan = {
  relief, border, water, perKm: 0.112, rise: 1.5, rim: 19, center: [61.06, 14.42],
  spots: {
    mine: [60.607, 15.631, 1.0], paint: [60.9, 15.98, 0.95], toilet: [60.424, 15.4, 1.1], horse: [60.13, 16.22, 1.05], midsummer: [60.66, 15.06, 1.15], dalhalla: [60.98, 15.24, 1.05],
    siljan: [61.1, 14.8, 0.5], gate: [61.05, 14.36, 0.8], mora: [61.005, 14.54, 0.62], salen: [61.155, 13.22, 0.7], tjikko: [61.64, 12.68, 0.85],
  },
  routes: [
    { name: 'osterdal', kind: 'river', via: [4, 0, 5, 1, 6, 3, 7, 2], wide: 0.17 },
    { name: 'vasterdal', kind: 'river', via: [22], wide: 0.13 },
    { name: 'dalabanan', kind: 'rail', via: [[59.9, 16.6], [60.15, 16.0], [60.28, 15.98], [60.35, 15.74], [60.48, 15.42], [60.55, 15.12], [60.73, 15.0], [60.83, 15.12], [60.9, 15.12], [60.99, 14.8], [61.03, 14.56], [61.12, 14.63], [61.3, 14.72], [61.6, 14.8], [62.03, 14.4], [62.3, 14.3]] },
    { name: 'bergslag', kind: 'rail', via: [[60.72, 16.9], [60.68, 16.3], [60.725, 15.75], [60.725, 15.5], [60.63, 15.37], [60.49, 15.44], [60.3, 15.2], [60.15, 15.19], [59.85, 15.05]] },
    { name: 'r70', kind: 'road', via: [[62.0, 12.35], [61.86, 12.74], [61.7, 13.15], [61.4, 13.72], [61.23, 14.05], [61.15, 14.4], [61.17, 14.56]] },
    { name: 'e45', kind: 'road', via: [[60.05, 13.4], [60.4, 13.6], [60.69, 13.72], [60.88, 14.1], [60.96, 14.45]] },
    { name: 'e16', kind: 'road', via: [[60.69, 13.72], [60.51, 14.25], [60.45, 14.8], [60.42, 15.25], [60.61, 15.44], [60.68, 15.52], [60.7, 15.64], [60.68, 15.82], [60.67, 16.1], [60.7, 16.9]] },
  ],
  // The first one is the house that shows/falured.ts paints first: it needs room around it.
  villages: [[60.471, 15.771, 1], [60.6, 15.6, 9], [60.52, 15.2, 7], [61.0, 14.6, 7], [61.13, 14.6, 5], [60.88, 15.1, 6], [60.74, 15.0, 6], [60.69, 13.7, 5], [61.23, 14.03, 5], [61.86, 12.75, 4], [61.69, 13.14, 4], [60.15, 15.2, 6], [60.15, 16.1, 6], [60.28, 16.0, 5], [60.35, 15.73, 4], [60.51, 14.22, 4], [61.17, 13.25, 4], [60.14, 15.45, 4], [60.8, 14.62, 4], [60.95, 14.62, 3], [60.56, 14.95, 4], [60.28, 15.3, 3], [61.02, 15.3, 3], [61.25, 14.65, 3], [60.72, 15.35, 3], [60.33, 14.4, 2], [60.95, 13.4, 3], [60.6, 13.4, 2]],
} satisfies Plan
export const ground = kept(() => survey<keyof typeof plan.spots>(plan as Plan<keyof typeof plan.spots>))

/** Late June: the meadows are in flower, the forest is deep green, and there is still snow in the gullies up north. */
export const june = (m: number, steep: number, wobble: number, x: number, z: number) => {
  if (m > 1080 + wobble * 90) return wobble > 0.75 ? '#f4f8fa' : pick(x, z, wobble, ['#a39d8c', '#989684', '#aea48c'])
  if (m > 860) return pick(x, z, wobble, ['#a3a26c', '#96a064', '#b0a874', '#8d9a62'])
  if (steep > 1.6 && m > 300) return pick(x, z, wobble, ['#8c9085', '#7f8a78'])
  if (m > 330) return pick(x, z, wobble, ['#4f8148', '#578a4b', '#4a7a47', '#62924e'])
  return pick(x, z, wobble, ['#6fa04c', '#83b052', '#9cbc58', '#8fb555', '#b5c460'])
}
