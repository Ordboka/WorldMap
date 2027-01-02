// Västerbotten: mountains against Norway, then forest and mires for three hundred kilometres, long lakes that all point the same way, and a flat coast with the two towns.
import { kept } from '@/engine/answers'
import { pick, survey, type Coord, type Plan } from '../land'
import border from './border.json'
import relief from './relief.json'
import water from './water.json'

/** Rivers from the map, end to end (a minus turns one round), and then on to the sea: the map stops a little short of it. */
const flow = (ids: number[], ...mouth: Coord[]): Coord[] => [...ids.flatMap((i) => { const a = water.rivers[Math.abs(i)].at, p = Array.from({ length: a.length / 2 }, (_, k): Coord => [a[k * 2], a[k * 2 + 1]]); return i < 0 ? p.reverse() : p }), ...mouth]
const plan = {
  relief, border, water, perKm: 0.086, rise: 2.6, rim: 19, center: [64.76, 17.7],
  spots: {
    ropeway: [64.95, 19.6, 1.55], vindel: [64.53, 19.35, 0.95, 0.5], tarnaby: [65.7, 15.32, 1.65, 0.95],
    cheese: [64.47, 20.55, 0.9], yes: [64.36, 17.25, 0.85], 
    // Where the pages inside have their landmarks.
    umea: [63.8255, 20.263, 1.2], skelleftea: [64.7503, 20.952, 0.95],
  },
  routes: [
    { name: 'ume', kind: 'river', via: flow([49, 48, 31, 51, 30, 50, 29, 42, 28, 52, 27]), wide: 0.17 },
    { name: 'vindel', kind: 'river', via: flow([10, 44, 9], [63.68, 20.33], [63.5, 20.45]), wide: 0.19 },
    { name: 'skellefte', kind: 'river', via: flow([-5], [64.68, 21.3], [64.66, 21.45]), wide: 0.17 },
    { name: 'angerman', kind: 'river', via: flow([2, -1, 3], [62.8, 17.95]), wide: 0.17 },
    { name: 'pite', kind: 'river', via: flow([54, 37, 55, 36], [65.24, 21.6]), wide: 0.15 },
    { name: 'vojm', kind: 'river', via: flow([-23]), wide: 0.11 },
    { name: 'faxe', kind: 'river', via: flow([39, 11]), wide: 0.14 },
    { name: 'fjallsjo', kind: 'river', via: flow([34, 53, 33]), wide: 0.12 },
    { name: 'stambanan', kind: 'rail', via: [[62.8, 16.2], [63.18, 17.07], [63.43, 18.32], [63.93, 19.75], [64.2, 19.75], [64.31, 19.7], [64.79, 20.03], [65.06, 20.03], [65.67, 21.0], [65.9, 21.7]] },
    { name: 'botnia', kind: 'rail', via: [[62.9, 18.2], [63.29, 18.72], [63.57, 19.45], [63.8, 20.0], [63.93, 19.9]] },
    { name: 'skelleftebanan', kind: 'rail', via: [[64.72, 20.1], [64.86, 20.4], [64.86, 20.75]] },
    { name: 'lyckselebanan', kind: 'rail', via: [[64.33, 19.62], [64.62, 18.72], [65.07, 17.0]] },
    { name: 'inlandsbanan', kind: 'rail', via: [[63.6, 15.2], [64.12, 16.2], [64.62, 16.65], [65.1, 17.0], [65.53, 17.45], [65.59, 19.0], [66.0, 19.9], [66.5, 19.9]] },
    { name: 'e4', kind: 'road', via: [[62.9, 18.0], [63.29, 18.6], [63.55, 19.35], [63.98, 20.05], [64.18, 20.95], [64.4, 21.1], [64.84, 20.95], [65.0, 21.15], [65.33, 21.4], [65.7, 22.1]] },
    { name: 'e12', kind: 'road', via: [[63.98, 20.05], [64.0, 19.6], [64.57, 18.67], [65.12, 17.1], [65.4, 16.2], [65.62, 15.5], [65.9, 15.0], [66.1, 14.6], [66.35, 14.0]] },
    { name: 'e45', kind: 'road', via: [[63.5, 15.3], [64.24, 16.35], [64.6, 16.72], [65.12, 17.1], [65.52, 17.6], [65.6, 19.2], [66.0, 19.75], [66.6, 20.0]] },
    { name: 'r95', kind: 'road', via: [[64.84, 20.95], [65.05, 20.35], [65.6, 19.2], [66.03, 18.4], [66.3, 17.0]] },
    { name: 'r92', kind: 'road', via: [[64.0, 19.6], [63.93, 19.2], [64.08, 18.4], [64.1, 17.4], [64.24, 16.35]] },
  ],
  villages: [
    [63.7, 20.35, 4], [63.92, 20.6, 4], [63.92, 19.72, 5], [63.57, 19.55, 5], [63.93, 19.2, 3], [64.2, 19.68, 4], [64.19, 20.85, 4], [64.36, 21.32, 4], [64.7, 20.98, 7], [64.68, 21.18, 3], [64.95, 21.18, 4], [64.87, 20.4, 3], [64.62, 20.2, 2], [64.97, 20.2, 2], [65.06, 20.0, 2], [64.79, 19.95, 2],
    [64.6, 18.62, 8], [64.92, 19.05, 3], [65.05, 18.6, 2], [65.18, 18.73, 3], [64.16, 17.35, 5], [64.08, 18.4, 2], [64.26, 16.41, 4], [64.62, 16.6, 6], [65.1, 17.05, 6], [65.53, 17.5, 4], [65.8, 15.05, 4], [65.02, 14.95, 2], [64.8, 16.0, 2], [65.35, 16.5, 2], [65.95, 16.2, 2], [64.42, 18.2, 2], [64.35, 19.2, 2], [65.35, 19.3, 2], [63.75, 18.9, 2], [64.9, 18.1, 2],
  ],
} satisfies Plan
export const ground = kept(() => survey<keyof typeof plan.spots>(plan as Plan<keyof typeof plan.spots>))

/** Snow in the shade is blue here, and snow in the sun, for the two hours that there is one, is pink. */
export const SNOW = '#fdf1f4', SHADE = '#cddcf6'
/** 0 to 1, in patches some fifteen kilometres wide: open mires in the forest. */
export const mire = (x: number, z: number) => 0.5 + 0.28 * Math.sin(x * 1.15 + 2 * Math.sin(z * 0.8)) + 0.22 * Math.sin(z * 1.9 - x * 0.6)
/** Next door it is winter too, but the light has not got there. */
export const GREY = ['#a9adc4', '#b1b4ca', '#b9bbd0']
export const midwinter = (m: number, steep: number, wobble: number, x: number, z: number) => {
  if (m > 560) return steep > 1.3 ? pick(x, z, wobble, ['#b7a5d6', '#a797cc', '#c7b1d8']) : pick(x, z, wobble, ['#ffe3e0', '#ffd3d8', '#fff0ec', '#f3d6ea'])
  if (mire(x, z) > 0.72) return pick(x, z, wobble, ['#fff3ee', '#ffe6e4', '#fdeef4'])
  return pick(x, z, wobble, ['#d3def8', '#e3e0f8', '#c6d6f5', '#eee2f4'])
}
