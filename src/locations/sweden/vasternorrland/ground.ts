// Västernorrland: two great rivers that run down to a coast of steep red hills, and forest on everything in between.
import { kept } from '@/engine/answers'
import { pick, survey, type Coord, type Plan } from '../land'
import border from './border.json'
import relief from './relief.json'
import water from './water.json'

const MID: Coord = [63.05, 17.12]
/** Rivers from the map, end to end. The land slopes down to the rim, and water never runs uphill: a river that began out there would have to dig itself a canyon. */
const bends = (...ids: number[]) => ids.flatMap((i) => { const a = water.rivers[i].at; return Array.from({ length: a.length / 2 }, (_, k): Coord => [a[k * 2], a[k * 2 + 1]]) }).filter(([a, b]) => Math.hypot((b - MID[1]) * 6.66, (a - MID[0]) * 14.6) < 16.1), angerman = bends(0)
/** The great river belongs to the model at two places: where the elk swim, and under the bridge. It stops at the edge there and goes on at the other side. */
const ELK: Coord = [63.775, 17.03], BRIDGE: Coord = [62.797, 17.94]
export const INTO: Coord = [ELK[0] + 0.03, ELK[1] + 0.2], OUT: Coord = [ELK[0] - 0.034, ELK[1] - 0.2]
/** Where the E4 meets the bridge, south-west and north-east of the water. */
export const SOUTH: Coord = [BRIDGE[0] - 0.05, BRIDGE[1] - 0.127], NORTH: Coord = [BRIDGE[0] + 0.05, BRIDGE[1] + 0.127]
const plan = {
  relief, border, water, perKm: 0.132, rise: 2.2, rim: 18, center: MID,
  spots: {
    uplift: [63.076, 18.33, 1.3, 0.2], bridge: [...BRIDGE, 0.8, -0.07], sundsvall: [62.385, 17.235, 1.25, 0.18], elk: [...ELK, 1.15], herring: [63.0, 18.72, 0.85, 0.14], stamp: [63.3, 18.7, 1.1, 0.18],
    harnosand: [62.63, 17.9, 0.42, 0.14], mill: [62.535, 17.33, 0.45, 0.16], jump: [63.245, 18.62, 0.45, 0.2],
  },
  routes: [
    { name: 'angerman', kind: 'river', via: [...angerman.filter((p) => p[0] > 63.84), INTO], wide: 0.2 },
    { name: 'angermanlow', kind: 'river', via: [OUT, [63.72, 16.79], ...angerman.filter((p) => p[0] < 63.695), [62.9, 17.84], [62.86, 17.88]], wide: 0.24 },
    { name: 'mouth', kind: 'river', via: [[62.75, 18.0], [62.71, 18.1], [62.64, 18.24]], wide: 0.75 },
    { name: 'indal', kind: 'river', via: [...bends(2), [62.5, 17.5], [62.48, 17.6]], wide: 0.22 },
    { name: 'ljungan', kind: 'river', via: [...bends(6), ...bends(15, 5).slice(1), [62.32, 17.45]], wide: 0.17 },
    { name: 'faxalven', kind: 'river', via: bends(14, 4), wide: 0.16 },
    { name: 'fjallsjo', kind: 'river', via: bends(12), wide: 0.13 },
    { name: 'ostkust', kind: 'rail', via: [[61.6, 17.05], [61.75, 17.1], [62.05, 17.22], [62.25, 17.3], [62.4, 17.39], [62.49, 17.3], [62.58, 17.58], [62.64, 17.84], [62.78, 17.75], [62.93, 17.72], [63.05, 17.68], [63.12, 17.95], [63.18, 18.25], [63.24, 18.55], [63.36, 18.75], [63.36, 19.15], [63.57, 19.48], [63.85, 20.2]] },
    { name: 'stambanan', kind: 'rail', via: [[61.6, 16.1], [61.83, 16.05], [62.19, 15.63], [62.52, 15.62], [62.72, 15.42], [62.98, 15.85], [63.0, 16.62], [63.16, 17.05], [63.28, 17.6], [63.44, 18.3], [63.68, 19.0], [63.95, 19.9]] },
    { name: 'mittbanan', kind: 'rail', via: [[62.48, 17.24], [62.46, 17.0], [62.42, 16.6], [62.5, 16.1], [62.55, 15.75]] },
    { name: 'e4south', kind: 'road', via: [[61.6, 17.15], [61.75, 17.18], [62.1, 17.4], [62.32, 17.51], [62.42, 17.54], [62.5, 17.55], [62.58, 17.72], [62.67, 17.8], SOUTH] },
    { name: 'e4north', kind: 'road', via: [NORTH, [62.93, 18.12], [63.02, 18.1], [63.17, 18.28], [63.26, 18.5], [63.38, 18.72], [63.34, 19.15], [63.55, 19.5], [63.8, 20.2]] },
    { name: 'e14', kind: 'road', via: [[62.5, 17.55], [62.51, 17.26], [62.44, 16.95], [62.44, 16.55], [62.53, 16.1], [62.56, 15.7], [62.78, 15.3], [63.05, 14.8]] },
    { name: 'r90', kind: 'road', via: [[62.86, 17.72], [63.0, 17.72], [63.15, 17.5], [63.15, 17.25], [63.35, 17.05], [63.54, 17.05], [63.68, 17.3], [63.86, 17.3], [64.1, 17.05], [64.35, 16.9]] },
    { name: 'r86', kind: 'road', via: [[62.5, 17.26], [62.62, 17.12], [62.78, 16.82], [62.98, 16.75], [63.1, 16.6], [63.3, 15.6]] },
  ],
  villages: [
    [62.42, 17.12, 7], [62.29, 17.02, 5], [62.52, 17.22, 6], [62.6, 17.97, 6], [62.62, 17.75, 3], [62.93, 17.78, 7], [63.17, 17.28, 8], [63.36, 18.62, 7], [63.35, 18.85, 4], [63.62, 16.72, 5], [62.52, 15.72, 7], [62.4, 16.55, 4], [62.5, 16.15, 3], [63.04, 18.05, 3], [62.88, 18.42, 4], [63.2, 18.4, 3], [63.44, 18.32, 4], [63.33, 19.05, 4], [63.5, 19.1, 3],
    [62.58, 17.05, 4], [62.85, 16.7, 3], [63.05, 17.4, 4], [63.45, 16.95, 3], [63.4, 17.8, 3], [63.55, 18.0, 3], [63.7, 18.3, 2], [62.75, 17.4, 3], [62.8, 17.65, 3], [62.3, 16.9, 3], [62.2, 17.1, 3], [63.25, 17.9, 3], [63.5, 16.4, 2], [63.12, 16.9, 3], [62.7, 16.3, 2], [62.37, 15.95, 2], [63.8, 17.6, 2],
  ],
} satisfies Plan
export const ground = kept(() => survey<keyof typeof plan.spots>(plan as Plan<keyof typeof plan.spots>))

/** Where the snow of last winter has not given up yet: high up, inland, in patches. */
export const snowy = (m: number, wobble: number, x: number, z: number) => m > 415 + 9 * (z + 6) + 60 * Math.sin(x * 2.1 + z * 1.3) + 70 * wobble
/** The first week of May: last year's grass is still straw, the ploughed fields are dark, the birches have been green since yesterday. */
export const may = (m: number, steep: number, wobble: number, x: number, z: number) => {
  if (snowy(m, wobble, x, z)) return pick(x, z, wobble, ['#f3f7f8', '#e6edee', '#f8fafa'])
  if (steep > 1.05 && x > 4) return pick(x, z, wobble, ['#b4705c', '#c07e68', '#a5695a']) // the red granite of the High Coast
  if (m > 330) return pick(x, z, wobble, ['#7d8a58', '#6f8054', '#8f9160', '#66794f'])
  if (m > 130) return pick(x, z, wobble, ['#6d8f52', '#7f9c58', '#5f8450', '#8ea35f'])
  if (m < 4) return pick(x, z, wobble, ['#b98672', '#c9a184', '#9fae66'])
  return pick(x, z, wobble, ['#8fb457', '#a5c25e', '#c9b673', '#d2c283', '#b8c768', '#7ea650'])
}
