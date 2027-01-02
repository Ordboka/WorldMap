// Norrbotten: bare mountains in the west, then forest and marsh for four hundred kilometres, and big rivers that all run south-east to the sea.
import { kept } from '@/engine/answers'
import { pick, survey, type Coord, type Plan } from '../land'
import border from './border.json'
import relief from './relief.json'
import water from './water.json'

/** Rivers from the map, end to end, and then on to the sea: the map stops a little short of it. */
const flow = (ids: number[], ...mouth: Coord[]): Coord[] => [...ids.flatMap((i) => { const a = water.rivers[Math.abs(i)].at, p = Array.from({ length: a.length / 2 }, (_, k): Coord => [a[k * 2], a[k * 2 + 1]]); return i < 0 ? p.reverse() : p }), ...mouth]
const plan = {
  relief, border, water, perKm: 0.077, rise: 1.5, rim: 19, center: [66.95, 20.6],
  spots: {
    icehotel: [67.87, 21.05, 1.02], kebnekaise: [67.9, 18.55, 1.2], market: [66.6, 20.0, 1.15],
    // Where the pages inside have their landmarks.
    kiruna: [67.8535, 20.255, 1.05], abisko: [68.349, 18.83, 0.8, 0.85], lulea: [65.583, 22.155, 0.7],
    cars: [66.04, 17.85, 1.25], golf: [65.95, 23.7, 0.95], mirror: [66.2, 20.75, 0.85], palt: [65.4, 21.3, 0.85],
  },
  routes: [
    { name: 'torne', kind: 'river', via: flow([22, 47, 8], [65.7, 24.15]), wide: 0.19 },
    { name: 'muonio', kind: 'river', via: [17, 10], wide: 0.15 },
    { name: 'kalix', kind: 'river', via: flow([12, 13, -11, 14, 15, 16], [65.66, 23.25]), wide: 0.17 },
    { name: 'kaitum', kind: 'river', via: [41], wide: 0.11 },
    { name: 'lule', kind: 'river', via: flow([3, 5, 9], [65.62, 21.9], [65.45, 22.3]), wide: 0.2 },
    { name: 'lillalule', kind: 'river', via: [40, 51, 39], wide: 0.14 },
    { name: 'pite', kind: 'river', via: flow([44, 60, 43, 63, 42], [65.24, 21.6]), wide: 0.16 },
    { name: 'lainio', kind: 'river', via: [20], wide: 0.12 },
    { name: 'rane', kind: 'river', via: flow([28], [65.72, 22.42]), wide: 0.11 },
    { name: 'malmbanan', kind: 'rail', via: [[68.6, 17.3], [68.43, 18.1], [68.33, 18.9], [68.2, 19.75], [67.98, 20.45], [67.55, 20.35], [67.13, 20.45], [66.48, 21.05], [66.2, 21.5], [66.1, 22.2], [65.9, 22.36]] },
    { name: 'haparandabanan', kind: 'rail', via: [[66.12, 22.15], [66.08, 22.7], [66.06, 23.2], [66.14, 23.7], [66.1, 24.3]] },
    { name: 'inlandsbanan', kind: 'rail', via: [[67.09, 20.4], [66.95, 19.95], [66.6, 19.85], [66.2, 19.4], [65.76, 18.85], [65.1, 17.1]] },
    { name: 'e4', kind: 'road', via: [[65.86, 24.7], [65.8, 23.1], [65.88, 22.5], [65.52, 21.75], [65.35, 21.5], [64.75, 21.0]] },
    { name: 'e10', kind: 'road', via: [[65.83, 22.52], [66.33, 22.8], [66.85, 21.6], [67.1, 20.75], [67.6, 20.6], [67.98, 20.3], [68.27, 19.6], [68.38, 18.7], [68.45, 17.7]] },
    { name: 'e45', kind: 'road', via: [[68.44, 22.45], [67.7, 21.75], [67.1, 20.75], [66.62, 20.0], [65.95, 19.5], [65.58, 19.2], [65.1, 17.7]] },
    { name: 'r95', kind: 'road', via: [[66.6, 15.6], [66.3, 17.0], [66.02, 18.6], [65.58, 19.2], [65.3, 20.3], [65.12, 21.31]] },
  ],
  villages: [[67.88, 20.4, 6], [67.13, 20.75, 7], [66.6, 19.8, 5], [66.1, 21.75, 5], [65.6, 22.15, 9], [65.5, 21.75, 4], [65.3, 21.1, 3], [65.67, 21.0, 3], [65.59, 19.15, 5], [66.0, 18.3, 4], [65.87, 23.1, 4], [65.88, 24.0, 4], [66.39, 23.6, 3], [67.21, 23.3, 4], [66.35, 22.85, 3], [68.42, 22.4, 2], [67.68, 21.65, 2], [66.97, 19.8, 2], [66.95, 17.75, 2], [68.34, 18.85, 2], [66.02, 20.45, 2], [67.2, 22.6, 2], [66.75, 23.6, 2], [66.5, 21.6, 2], [65.85, 20.3, 2], [65.75, 19.9, 2]],
  // Uddjaure: the cars bring a lake of their own, in the same place.
  skip: [1],
} satisfies Plan
export const ground = kept(() => survey<keyof typeof plan.spots>(plan as Plan<keyof typeof plan.spots>))

/** 0 to 1, in patches some ten kilometres wide: where the marshes are. */
export const wet = (x: number, z: number) => 0.5 + 0.26 * Math.sin(x * 1.25 + 2.2 * Math.sin(z * 0.7)) + 0.24 * Math.sin(z * 1.6 - x * 0.7 + 1.5 * Math.sin(x * 0.5))
/** April. People here call it a season of its own, spring-winter: snow and sun at once. The marshes and the coast come up first. */
export const april = (m: number, steep: number, wobble: number, x: number, z: number) => {
  if (steep > 1.35 && m > 500) return pick(x, z, wobble, ['#97a1ae', '#8791a0', '#a5afb9'])
  if (steep > 0.95 && m > 700) return pick(x, z, wobble, ['#d3dde6', '#c6d2dd', '#e0e8ee'])
  if (m > 760) return pick(x, z, wobble, ['#f7fafc', '#edf3f8', '#fbfdfe'])
  if (m > 520) return pick(x, z, wobble, ['#e4ebee', '#f0f5f7', '#cfc9b6', '#eaf0f2'])
  const bare = wet(x, z) + (z - 6) * 0.045 + 0.2 * (wobble - 0.5)
  if (m < 60 && bare > 0.55) return pick(x, z, wobble, ['#b5b06c', '#c6b878', '#a4a661', '#cfc592'])
  if (bare > 0.86) return pick(x, z, wobble, ['#c4a765', '#b3995c', '#d1b97a'])
  if (bare > 0.7) return pick(x, z, wobble, ['#d8cda2', '#c9bb8c', '#e2dfcd'])
  return pick(x, z, wobble, ['#e6eef1', '#dde8ec', '#eff5f7'])
}
