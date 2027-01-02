// Jämtland and Härjedalen: the great lake with farmland around it in the middle, forest and bog everywhere else, and mountains along Norway.
import { kept } from '@/engine/answers'
import { pick, survey, type Coord, type Plan } from '../land'
import border from './border.json'
import relief from './relief.json'
import water from './water.json'

/** The old lake bed at the Dead Fall is part of the model there: the river ends at one side of it and goes on at the other. */
const FALL: Coord = [63.14, 16.35], bends = (i: number) => { const a = water.rivers[i].at; return Array.from({ length: a.length / 2 }, (_, k): Coord => [a[k * 2], a[k * 2 + 1]]) }, indal = bends(11)
export const INTO: Coord = [FALL[0] + 0.02, FALL[1] - 0.255], OUT: Coord = [FALL[0] - 0.113, FALL[1] + 0.1]
/** Kallsjön lies right behind Åreskutan, and at this size the mountain needs that room: the lake begins where the model ends. */
const ARE: Coord = [63.45, 13.1], [EW, NS] = [5.24, 11.61], lakes = water.lakes.map((l) => ({ ...l, ring: l.ring.map((v, i, all) => { const k = i - (i % 2), z = (all[k] - ARE[0]) * NS, x = (all[k + 1] - ARE[1]) * EW, d = Math.hypot(x, z), more = d < 2.2 ? 2.2 / (d || 1) : 1; return ARE[i % 2] + (v - ARE[i % 2]) * more }) }))
const plan = {
  relief, border, water: { ...water, lakes }, perKm: 0.105, rise: 1.85, rim: 21.5, squeeze: 0.76, center: [63.37, 14.4],
  spots: {
    are: [63.412, 13.08, 1.05], deadfall: [...FALL, 1.3], pavilion: [62.965, 16.55, 0.85], runner: [62.83, 15.95, 1.15], berries: [62.33, 14.62, 0.95], ostersund: [63.19, 14.68, 0.8], sveg: [62.06, 14.42, 0.42],
  },
  routes: [
    { name: 'upper', kind: 'river', via: [12, 10, 9], wide: 0.15 },
    { name: 'indal', kind: 'river', via: [...indal.filter((p) => p[1] < 16), INTO], wide: 0.17 },
    { name: 'lower', kind: 'river', via: [OUT, [62.99, 16.37], [62.9, 16.38], ...indal.filter((p) => p[0] < 62.88)], wide: 0.18 },
    { name: 'ljungan', kind: 'river', via: [18, 43, 17], wide: 0.13 },
    { name: 'ljusnan', kind: 'river', via: [33, 55, 32, 56, 31], wide: 0.13 },
    { name: 'fax', kind: 'river', via: [41, 13], wide: 0.14 },
    { name: 'mittbanan', kind: 'rail', via: [[63.42, 11.3], [63.32, 12.1], [63.3, 12.6], [63.31, 13.08], [63.34, 13.5], [63.36, 14.0], [63.35, 14.42], [63.25, 14.72], [63.12, 14.84], [63.0, 14.98], [62.75, 15.42], [62.52, 15.66], [62.46, 16.4], [62.3, 17.3]] },
    { name: 'south', kind: 'rail', via: [[61.3, 14.5], [61.7, 14.62], [62.03, 14.5], [62.33, 14.42], [62.65, 14.36], [62.9, 14.62], [63.0, 14.78], [63.055, 14.955]] },
    { name: 'north', kind: 'rail', via: [[63.27, 14.74], [63.42, 15.0], [63.6, 15.32], [63.83, 15.6], [64.12, 16.2], [64.62, 16.65], [65.1, 17.1]] },
    { name: 'stambanan', kind: 'rail', via: [[62.77, 15.44], [62.98, 15.85], [62.97, 16.1], [63.06, 16.9], [63.2, 17.3]] },
    { name: 'e14', kind: 'road', via: [[63.5, 11.3], [63.37, 12.1], [63.25, 12.6], [63.27, 13.1], [63.29, 13.5], [63.32, 13.95], [63.31, 14.45], [63.245, 14.6], [63.187, 14.58], [63.12, 14.63], [63.06, 14.76], [62.93, 14.93], [62.7, 15.33], [62.45, 15.6], [62.4, 16.4], [62.35, 17.3]] },
    { name: 'e45', kind: 'road', via: [[61.4, 14.2], [61.8, 14.3], [62.03, 14.3], [62.3, 14.3], [62.65, 14.28], [62.84, 14.4], [62.98, 14.47], [63.12, 14.63]] },
    { name: 'e45n', kind: 'road', via: [[63.245, 14.6], [63.44, 14.92], [63.62, 15.24], [63.86, 15.52], [64.15, 16.12], [64.62, 16.55], [65.0, 17.0]] },
    { name: 'r84', kind: 'road', via: [[62.62, 11.8], [62.54, 12.54], [62.41, 13.5], [62.2, 14.05], [62.03, 14.3]] },
    { name: 'r87', kind: 'road', via: [[63.09, 14.9], [63.22, 15.5], [63.27, 16.3], [63.2, 16.75], [63.18, 17.4]] },
    { name: 'wild', kind: 'road', via: [[63.86, 15.52], [64.1, 14.9], [64.5, 14.15], [64.72, 13.95], [64.86, 14.4], [65.02, 14.9]] },
  ],
  villages: [[63.2, 14.75, 8], [63.33, 14.35, 5], [63.4, 14.6, 5], [63.23, 13.85, 4], [63.05, 14.6, 5], [63.02, 14.12, 4], [63.38, 13.5, 4], [63.35, 13.85, 3], [63.0, 14.75, 4], [62.75, 15.35, 5], [62.98, 16.0, 3], [63.25, 16.4, 4], [63.86, 15.6, 6], [63.6, 15.3, 4], [64.5, 14.2, 3], [64.12, 16.1, 3], [62.03, 14.3, 7], [62.42, 13.5, 4], [62.54, 12.6, 4], [62.65, 14.4, 3], [62.5, 14.0, 3], [62.75, 14.2, 2], [63.3, 12.3, 2], [63.75, 14.6, 3], [64.0, 15.3, 2], [62.35, 15.1, 3], [63.45, 15.8, 3], [64.75, 14.1, 2], [62.9, 13.8, 2], [63.36, 12.75, 3]],
} satisfies Plan
export const ground = kept(() => survey<keyof typeof plan.spots>(plan as Plan<keyof typeof plan.spots>))
export const ISLE = { r: plan.rim, squeeze: plan.squeeze }

/** The third week of September: birches yellow, moors red, bogs like rust, and the first snow on the highest tops. */
export const autumn = (m: number, steep: number, wobble: number, x: number, z: number) => {
  if (m > 1230 + wobble * 180) return '#f3f7f9'
  if (m > 980 + wobble * 90) return pick(x, z, wobble, ['#938d86', '#a0958a', '#8b8a88'])
  if (m > 700) return pick(x, z, wobble, ['#b0563a', '#c0703c', '#a8804a', '#b4623f', '#9c8a55'])
  if (steep > 1.7 && m > 400) return pick(x, z, wobble, ['#8c8a80', '#7f8a78'])
  const calm = 0.5 + (wobble - 0.5) * 0.45
  if (m > 560) return pick(x, z, calm, ['#c78f3a', '#98904a', '#cf9f43', '#b08240'])
  if (m > 370) return pick(x, z, calm, ['#66804a', '#74884a', '#5f7a48', '#988a48', '#6f8548'])
  return pick(x, z, calm, ['#8fae58', '#b9b661', '#83a554', '#d2c474', '#9cac56'])
}
