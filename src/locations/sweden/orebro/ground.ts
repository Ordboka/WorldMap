// Örebro: a plain like a pancake in the middle, wooded hills in the west, and in the north a hundred lakes between old iron mines.
import { kept } from '@/engine/answers'
import { dice } from '@/engine/ease'
import { pick, survey, type Plan } from '../land'
import border from './border.json'
import lakes from './lakes.json'
import relief from './relief.json'
import nature from './water.json'

// The lakes of Bergslagen are too small for water.json. Their shores are from OpenStreetMap.
const water = { ...nature, lakes: [...nature.lakes, ...lakes] }

const plan = {
  relief, border, water, perKm: 0.21, rise: 2, rim: 19.3, squeeze: 0.7, soft: 2, ashore: true, center: [59.375, 15.03],
  spots: {
    orebro: [59.274, 15.213, 1.3, 0.2], yard: [59.04, 15.06, 1.24], angel: [59.775, 14.53, 1.08], rods: [59.462, 14.975, 1.2], hill: [59.112, 15.275, 1.25], horses: [59.34, 14.53, 1.1], loka: [59.6, 14.525, 0.9],
  },
  routes: [
    { name: 'svartan', kind: 'river', via: [[58.95, 14.66], [59.04, 14.601], [59.12, 14.72], [59.17, 14.88], [59.2, 15.02], [59.2, 15.2], [59.2, 15.36], [59.225, 15.52]], wide: 0.24 },
    { name: 'arbogaan', kind: 'river', via: [[60.05, 14.75], [59.93, 14.9], [59.83, 15.03], [59.7, 15.14], [59.6, 15.21], [59.5, 15.31], [59.44, 15.45], [59.4, 15.75], [59.4, 15.95]], wide: 0.16 },
    { name: 'timsalven', kind: 'river', via: [[59.68, 14.51], [59.64, 14.58], [59.55, 14.64], [59.47, 14.62], [59.42, 14.6], [59.3, 14.5]], wide: 0.14 },
    { name: 'stambanan', kind: 'rail', via: [[58.7, 14.1], [58.87, 14.33], [58.98, 14.6], [59.01, 14.86], [59.045, 15.1], [59.035, 15.3], [59.02, 15.7], [59.0, 16.2]] },
    { name: 'godsstraket', kind: 'rail', via: [[59.06, 15.13], [59.14, 15.11], [59.24, 15.05], [59.33, 15.1], [59.41, 15.19], [59.46, 15.36], [59.6, 15.6], [59.75, 15.75], [59.95, 15.95]] },
    { name: 'bergslagsbanan', kind: 'rail', via: [[59.47, 15.37], [59.59, 15.26], [59.7, 15.18], [59.87, 15.03], [59.98, 15.02], [60.15, 15.15], [60.35, 15.2]] },
    { name: 'noraban', kind: 'rail', via: [[59.435, 15.24], [59.475, 15.17], [59.545, 15.09], [59.56, 14.97], [59.545, 14.88]], wide: 0.13 },
    { name: 'varmland', kind: 'rail', via: [[58.96, 14.58], [59.1, 14.5], [59.23, 14.43], [59.265, 14.2], [59.25, 13.9]] },
    { name: 'e20', kind: 'road', via: [[58.65, 14.0], [58.85, 14.45], [58.95, 14.72], [59.09, 14.93], [59.19, 14.99], [59.29, 14.98], [59.35, 15.02], [59.4, 15.09], [59.41, 15.3], [59.41, 15.62], [59.4, 15.95]] },
    { name: 'e18', kind: 'road', via: [[59.29, 14.98], [59.27, 14.88], [59.28, 14.72], [59.3, 14.5], [59.33, 14.2], [59.36, 13.9]] },
    { name: 'r50', kind: 'road', via: [[58.6, 15.0], [58.78, 14.93], [58.88, 14.91], [58.98, 15.03], [59.09, 14.93]] },
    { name: 'r50n', kind: 'road', via: [[59.4, 15.09], [59.445, 15.13], [59.51, 15.18], [59.62, 15.17], [59.75, 15.06], [59.88, 14.96], [60.0, 14.95], [60.15, 15.05], [60.35, 15.05]] },
    { name: 'r63', kind: 'road', via: [[59.72, 14.1], [59.77, 14.35], [59.79, 14.55], [59.83, 14.75], [59.88, 14.96]] },
  ],
  villages: [
    [59.27, 15.31, 9], [59.335, 15.26, 6], [59.36, 15.22, 5], [59.2, 15.27, 6], [59.31, 15.33, 5], [59.35, 15.1, 3], [59.13, 15.13, 6], [59.05, 15.12, 6], [59.31, 14.6, 5], [59.35, 14.42, 5], [59.24, 14.42, 5], [58.88, 14.9, 6], [58.98, 14.62, 4], [59.17, 14.87, 5],
    [59.52, 15.05, 7], [59.59, 15.23, 7], [59.87, 14.99, 6], [59.78, 14.52, 6], [59.7, 14.54, 4], [59.46, 15.37, 4], [59.43, 15.58, 4], [59.16, 15.53, 5], [59.06, 15.36, 4], [58.82, 15.1, 3], [59.71, 15.12, 3], [59.0, 15.1, 3], [59.42, 15.24, 2], [59.1, 15.6, 3], [58.96, 15.3, 2], [59.95, 14.78, 2], [59.68, 14.85, 2], [59.35, 15.55, 3], [59.24, 15.6, 2], [59.21, 14.65, 2], [59.0, 14.8, 2], [59.65, 15.5, 2],
  ],
} satisfies Plan
export const ground = kept(() => survey<keyof typeof plan.spots>(plan as Plan<keyof typeof plan.spots>))
export const ISLE = { r: plan.rim, squeeze: plan.squeeze }

const STEP = 0.2, start = (v: number, row: number) => { let k = Math.floor(v / STEP); for (let i = 0; i < 5 && dice(k, row) >= 0.3; i++) k--; return k }
/** The plain of Närke, and a few clearings in the north. */
export const farmed = (x: number, z: number, m: number) => (z > -3.2 && z < 8.6 && m < 92 + 16 * Math.sin(x * 1.1) * Math.sin(z * 0.9)) || (m < 135 && Math.sin(x * 1.7 + 1.2 * Math.sin(z)) + Math.sin(z * 1.5 - x * 0.5) > 1.3)
/** The last week of April: winter wheat so green that it looks wrong, earth just turned and wet, and last year's grass. */
export const april = (m: number, steep: number, wobble: number, x: number, z: number) => {
  if (farmed(x, z, m) && steep < 0.5) { const band = Math.floor(z / (STEP * 3)), k = dice(start(x, band * 7 + 1) * 3 + 1, band * 5 + 2); return k < 0.36 ? '#6cc04a' : k < 0.6 ? '#7a5640' : k < 0.76 ? '#8ed05a' : k < 0.9 ? '#d6c083' : '#8f6a4c' }
  if (steep < 0.14 && wobble > 0.6 && m > 160) return pick(x, z, wobble, ['#c0a266', '#b3925a', '#a99a5c'])
  return pick(x, z, 0.5 + (wobble - 0.5) * 0.5, ['#7f9448', '#93a052', '#6c8a45', '#a39a58', '#74924c'])
}
