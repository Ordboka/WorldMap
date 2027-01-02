// Gävleborg in the week before Christmas: forest and frozen lakes, the Ljusnan with its farms, and a coast with open water.
import { kept } from '@/engine/answers'
import { pick, survey, type Plan } from '../land'
import border from './border.json'
import relief from './relief.json'
import water from './water.json'

const plan = {
  relief, border, water, perKm: 0.132, rise: 1.9, rim: 19, squeeze: 0.82, center: [61.27, 16.2],
  spots: {
    gavle: [60.675, 17.142, 1.3], snow: [61.09, 17.09, 1.15], cars: [60.46, 16.86, 1.25], sandviken: [60.63, 16.62, 0.7], jarvso: [61.7105, 16.172, 0.65],
    farm: [61.49, 16.13, 1.3], bandy: [61.86, 15.94, 1.25], staffan: [61.42, 16.95, 1.05],
  },
  routes: [
    { name: 'ljusnan', kind: 'river', via: [18, 22, 17, 24, 16, 23, 15], wide: 0.17 },
    { name: 'stam', kind: 'rail', via: [[60.2, 17.6], [60.45, 17.42], [60.6, 17.3], [60.7, 17.32], [60.8, 17.12], [60.86, 16.88], [60.89, 16.72], [61.1, 16.55], [61.35, 16.42], [61.52, 16.45], [61.62, 16.44], [61.72, 16.38], [61.83, 16.09], [62.1, 15.9], [62.35, 15.75], [62.52, 15.65]] },
    { name: 'kust', kind: 'rail', via: [[60.8, 17.12], [60.88, 16.98], [60.97, 16.97], [61.15, 17.02], [61.3, 17.06], [61.5, 17.05], [61.73, 17.1], [61.98, 17.3], [62.2, 17.35], [62.4, 17.3]] },
    { name: 'bergslag', kind: 'rail', via: [[60.6, 17.335], [60.57, 17.05], [60.58, 16.9], [60.55, 16.72], [60.58, 16.53], [60.55, 16.28], [60.6, 15.9], [60.6, 15.6], [60.5, 15.4]] },
    { name: 'e4', kind: 'road', via: [[60.2, 17.52], [60.45, 17.32], [60.57, 17.12], [60.68, 16.92], [60.8, 16.93], [61.0, 16.9], [61.18, 16.98], [61.31, 16.98], [61.49, 17.16], [61.72, 17.05], [61.95, 17.2], [62.2, 17.42], [62.4, 17.35]] },
    { name: 'r83', kind: 'road', via: [[61.31, 17.03], [61.3, 16.72], [61.36, 16.48], [61.53, 16.53], [61.63, 16.56], [61.73, 16.5], [61.82, 16.12], [62.05, 15.98], [62.3, 15.5], [62.5, 15.3]] },
    { name: 'r84', kind: 'road', via: [[61.72, 17.05], [61.8, 16.6], [61.82, 16.12]] },
    { name: 'r84w', kind: 'road', via: [[61.82, 16.12], [61.8, 15.84], [61.92, 15.3], [61.98, 14.9], [62.04, 14.35], [62.2, 14.0]] },
    { name: 'r50', kind: 'road', via: [[61.36, 16.45], [61.4, 16.1], [61.38, 15.81], [61.25, 15.5], [61.15, 15.2], [61.05, 14.9]] },
  ],
  villages: [
    [60.67, 17.2, 11], [60.62, 17.1, 4], [60.61, 16.78, 7], [60.58, 16.53, 4], [60.55, 16.28, 5], [60.89, 16.71, 5], [60.8, 16.85, 3], [61.3, 17.06, 8], [61.25, 17.1, 4], [61.73, 17.1, 9], [61.78, 16.95, 3], [61.35, 16.39, 6], [61.5, 16.37, 5], [61.71, 16.17, 7], [61.83, 16.1, 8], [61.38, 15.81, 7],
    [61.8, 15.85, 5], [61.85, 16.55, 5], [61.73, 16.8, 4], [61.98, 17.3, 4], [61.99, 16.6, 2], [61.19, 16.85, 4], [61.92, 15.3, 3], [62.03, 14.9, 3], [61.8, 14.6, 2], [61.27, 16.62, 4], [61.46, 16.6, 3], [60.4, 17.0, 2], [60.3, 16.95, 2], [61.62, 15.4, 2], [61.97, 16.1, 3], [61.03, 16.45, 3],
  ],
} satisfies Plan
export const ground = kept(() => survey<keyof typeof plan.spots>(plan as Plan<keyof typeof plan.spots>))

/** What lies on roofs, trees and everything else that has stood still since November. */
export const SNOW = '#c9d8ee', DRIFT = '#dbe6f6'
/** Next door it is winter too, but nobody has put the lights on. */
export const GREY = ['#8792a6', '#8c97ab', '#929db0']
/** Open fields are the lightest thing for miles. The forest floor is in the shade. */
export const field = (x: number, z: number, m: number) => m < 150 && Math.sin(x * 1.1 + 1.5 * Math.sin(z * 0.7)) + Math.sin(z * 1.3 + x * 0.4) > 0.45
/** Blue hour, with the sun already down at half past two. */
export const dusk = (m: number, steep: number, wobble: number, x: number, z: number) => {
  if (m > 470) return pick(x, z, wobble, ['#bccfe9', '#c9d9ef', '#d3e0f3'])
  if (steep > 1.5) return pick(x, z, wobble, ['#8397b6', '#8fa3c1'])
  return field(x, z, m) ? pick(x, z, wobble, ['#b6c9e6', '#c0d1eb', '#afc3e2']) : pick(x, z, wobble, ['#94aacb', '#9db2d2', '#8ca3c6', '#a4b8d6'])
}
