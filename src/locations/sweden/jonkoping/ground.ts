// Jönköpings län: a high, stony forest full of small lakes, that falls down to one very long and deep one in the north.
import { kept } from '@/engine/answers'
import { dice, ramp } from '@/engine/ease'
import type { P2 } from '@/engine/kit'
import { pick, survey, type Coord, type Plan, type Water } from '../land'
import border from './border.json'
import relief from './relief.json'
import water from './water.json'

/** The lakes that are too small for the big map, and that make the county what it is: where, how long and wide in kilometres, and how they lie. */
const SMALL: [lat: number, lon: number, long: number, wide: number, turn: number][] = [
  [57.96, 14.57, 7, 2.6, 80], [57.884, 14.826, 9, 2.4, 95], [57.54, 14.846, 7, 3, 60], [57.883, 13.863, 11, 2, 80], [57.868, 14.336, 4.5, 2.4, 80], [57.177, 14.16, 6, 3, 90], [57.801, 14.558, 5, 2.4, 40],
  [57.987, 14.936, 5, 2.2, 70], [57.588, 15.23, 9, 2, 130], [57.307, 13.69, 5, 2, 90], [57.335, 13.965, 4, 2.6, 20], [57.213, 14.602, 6, 3, 60], [57.199, 14.93, 5, 2.6, 80], [57.17, 13.12, 9, 2.6, 60], [57.66, 13.9, 4, 2, 100], [57.36, 15.33, 4.5, 2.2, 30], [57.72, 15.35, 5, 2.4, 120], [57.5, 13.45, 4, 2, 100],
]
const blob = ([lat, lon, long, wide, turn]: (typeof SMALL)[number], n: number) => ({ name: '', km2: long * wide * 0.7, ring: Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2, r = 0.82 + 0.36 * dice(i, n), u = Math.cos(a) * r * long * 0.5, v = Math.sin(a) * r * wide * 0.5, b = (turn * Math.PI) / 180; return [lat + (u * Math.sin(b) + v * Math.cos(b)) / 110.6, lon + (u * Math.cos(b) - v * Math.sin(b)) / 59.8] }).flat() })
const PER_KM = 0.206
const plan = {
  relief, border, water: { lakes: [...water.lakes, ...SMALL.map(blob)], rivers: water.rivers } as Water, perKm: PER_KM, rise: 3, rim: 18.2, center: [57.5, 14.3],
  spots: {
    polkagris: [58.018, 14.56, 1.15, 0.62], chaparral: [57.262, 13.835, 1.2], mower: [57.795, 14.37, 1.0, 0.5], match: [57.42, 15.13, 1.0], lan: [57.705, 14.13, 1.0, 0.55], city: [57.776, 14.17, 0.42],
  },
  routes: [
    { name: 'nissan', kind: 'river', via: [[57.84, 13.86], [57.766, 13.84], [57.72, 13.85], [57.585, 13.725], [57.471, 13.67], [57.382, 13.579], [57.3, 13.545], [57.2, 13.555], [57.161, 13.655], [57.076, 13.739], [56.988, 13.698]], wide: 0.13 },
    { name: 'eman', kind: 'river', via: [3, 13, 2], wide: 0.14 },
    { name: 'lagan', kind: 'river', via: [[57.6, 14.2], [57.5, 14.16], [57.43, 14.07], [57.3, 14.09], [57.186, 14.05], [57.12, 14.03]], wide: 0.13 },
    { name: 'svartan', kind: 'river', via: [[57.72, 14.72], [57.8, 14.8], [57.945, 14.69], [58.0, 14.88], [58.05, 15.0]], wide: 0.12 },
    { name: 'huskvarnaan', kind: 'river', via: [[57.56, 14.54], [57.66, 14.45], [57.73, 14.36], [57.79, 14.27], [57.81, 14.25]], wide: 0.12 },
    { name: 'stambanan', kind: 'rail', via: [[58.3, 15.3], [58.17, 15.13], [58.04, 14.98], [57.92, 14.87], [57.84, 14.77], [57.655, 14.7], [57.51, 14.7], [57.4, 14.66], [57.31, 14.59], [57.1, 14.57], [56.9, 14.55], [56.72, 14.45]] },
    { name: 'jonkopingsbanan', kind: 'rail', via: [[58.22, 13.5], [58.05, 13.67], [57.92, 13.88], [57.91, 14.07], [57.85, 14.12], [57.76, 14.16], [57.755, 14.3], [57.71, 14.33], [57.7, 14.47], [57.66, 14.67]] },
    { name: 'hnj', kind: 'rail', via: [[57.64, 14.68], [57.58, 14.46], [57.52, 14.27], [57.5, 14.12], [57.35, 14.05], [57.19, 14.06], [57.14, 13.84], [57.17, 13.6], [57.13, 13.45], [57.02, 13.2], [56.9, 13.0]] },
    { name: 'kust', kind: 'rail', via: [[57.61, 13.12], [57.53, 13.36], [57.45, 13.59], [57.37, 13.74], [57.33, 13.9], [57.25, 14.0], [57.19, 14.06], [57.08, 14.2], [56.98, 14.3], [56.91, 14.53]] },
    { name: 'eksjobanan', kind: 'rail', via: [[57.665, 14.73], [57.68, 14.95], [57.61, 15.17], [57.61, 15.57], [57.5, 15.84]] },
    { name: 'e4', kind: 'road', via: [[56.72, 13.9], [56.9, 13.98], [57.17, 14.02], [57.33, 14.12], [57.5, 14.2], [57.66, 14.2], [57.74, 14.26], [57.86, 14.42], [57.96, 14.69], [58.1, 14.68], [58.3, 14.73]] },
    { name: 'r40', kind: 'road', via: [[57.78, 12.95], [57.8, 13.42], [57.79, 13.8], [57.74, 14.0], [57.64, 14.14], [57.66, 14.2]] },
    { name: 'r40east', kind: 'road', via: [[57.74, 14.26], [57.68, 14.46], [57.625, 14.57], [57.59, 14.68], [57.59, 14.82], [57.63, 15.02], [57.65, 15.35], [57.65, 15.8]] },
    { name: 'r27', kind: 'road', via: [[57.5, 13.05], [57.31, 13.5], [57.33, 13.75], [57.18, 14.02]] },
    { name: 'r31', kind: 'road', via: [[57.59, 14.82], [57.47, 14.98], [57.34, 15.18], [57.12, 15.35], [56.95, 15.5]] },
  ],
  villages: [
    [57.8, 14.12, 8], [57.76, 14.2, 7], [57.765, 14.05, 5], [57.655, 14.66, 7], [57.68, 15.0, 8], [58.03, 14.93, 7], [57.45, 15.03, 7], [57.405, 14.63, 5], [57.2, 14.0, 7], [57.31, 13.55, 6], [57.37, 13.74, 6], [57.51, 14.09, 5], [57.42, 14.13, 4], [57.91, 14.02, 5], [57.93, 13.8, 5], [57.84, 14.83, 4], [57.86, 14.07, 4], [57.68, 14.05, 4], [57.28, 13.62, 4], [57.17, 13.56, 4], [56.98, 14.32, 4], [57.2, 13.3, 4], [57.47, 13.6, 4],
    [57.37, 14.91, 4], [57.49, 14.96, 3], [57.63, 15.55, 5], [57.51, 14.66, 3], [57.59, 14.45, 3], [57.71, 14.5, 3], [57.72, 14.4, 3], [57.53, 14.3, 3], [57.1, 14.2, 3], [57.16, 13.87, 3], [57.32, 14.55, 3], [57.36, 14.44, 4], [57.22, 14.93, 3], [57.29, 15.1, 3], [58.08, 14.62, 3], [57.93, 14.42, 3], [57.6, 13.75, 3], [57.77, 13.72, 3], [57.3, 14.3, 3], [57.55, 15.35, 3], [57.95, 15.1, 3], [57.78, 15.1, 3], [57.42, 13.4, 3], [57.42, 13.9, 3], [57.42, 15.4, 3], [57.77, 14.7, 2], [57.55, 15.02, 2],
  ],
} satisfies Plan
export const ground = kept(() => survey<keyof typeof plan.spots>(plan as Plan<keyof typeof plan.spots>))

/** The surface of Vättern. By name, because lakes that the island does not reach are not in the list. */
export const vattern = () => ground().lakes.find((l) => l.name === 'Vättern')!.y
/** Visingsö, 14 kilometres long and 3 wide. The map of lakes has no islands, so it is laid on top. A little wider than it is, or nobody could walk there. */
const SHORE: Coord[] = [[58.1, 14.43], [58.11, 14.405], [58.085, 14.36], [58.045, 14.29], [58.0, 14.235], [57.978, 14.222], [57.976, 14.268], [58.0, 14.315], [58.035, 14.365], [58.07, 14.41]]
export const isle = () => { const land = ground(), ring = SHORE.map(([a, b]): P2 => land.at(a, b)), [x, z] = land.at(58.022, 14.305); return { ring, x, z, y: vattern() + 0.12 } }

const STEP = 0.2, start = (v: number, row: number) => { let k = Math.floor(v / STEP); for (let i = 0; i < 4 && dice(k, row) >= 0.34; i++) k--; return k }
/** Small fields, each with its own idea of a corner. */
export const field = (x: number, z: number) => { const band = Math.floor(z / (STEP * 3)), i = start(x + (band % 2) * 0.4, band * 7 + 3); return { band, i, k: dice(i * 3 + 1, band * 5 + 2) } }
let towns: P2[] | undefined
/** Fields lie around the villages, and along the big lake. The rest is forest. */
export const farmed = (x: number, z: number) => { const land = ground(); towns ??= plan.villages.map(([a, b]) => land.at(a, b)); let d = 9; for (const [u, v] of towns) d = Math.min(d, Math.hypot(u - x, v - z)); return d < 0.95 + 0.35 * Math.sin(x * 1.7 + z) + 0.2 * Math.sin(z * 3.1) }
/** Store Mosse, the big bog. */
export const bog = (x: number, z: number) => { const [u, v] = ground().at(57.31, 13.98); return Math.hypot((x - u) / 1.25, z - v) + 0.12 * Math.sin(x * 5) + 0.12 * Math.sin(z * 4) < 0.85 }

/** Late November, just after sunrise: rime on everything the sun has not reached, and the grass bleached like old hay. */
export const frost = (m: number, steep: number, wobble: number, x: number, z: number) => {
  if (bog(x, z)) return pick(x, z, wobble, ['#b98f62', '#c9a677', '#a87c58', '#d6c09a'])
  if (farmed(x, z)) { const { k } = field(x, z); return k < 0.3 ? '#dfe5d8' : k < 0.5 ? '#c5d0b2' : k < 0.66 ? '#e2d5a9' : k < 0.8 ? '#a98f7e' : k < 0.92 ? '#b3c39c' : '#eef1ec' }
  if (steep > 1.3) return pick(x, z, wobble, ['#8f8d84', '#7d8a78'])
  return pick(x, z, wobble, m > 270 + 40 * ramp(wobble, 0, 1) ? ['#9db0a0', '#b4c2b2', '#8ba290'] : ['#7b9580', '#8aa28a', '#6f8a78', '#9bae97'])
}
