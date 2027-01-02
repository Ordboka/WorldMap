// Östergötland: a plain of ripe grain between two forests, the great lake in the west, and a canal from one side to the other.
import { kept } from '@/engine/answers'
import { dice } from '@/engine/ease'
import { pick, survey, type Plan } from '../land'
import border from './border.json'
import relief from './relief.json'
import water from './water.json'

const plan = {
  relief, border, water, perKm: 0.215, rise: 2.6, rim: 18.5, center: [58.36, 15.75],
  spots: {
    berg: [58.482, 15.437, 1.35, 0.2], top: [58.482, 15.282, 0.35, 0.61], vadstena: [58.445, 14.93, 1.2], norrkoping: [58.612, 16.15, 1.28],
    medevi: [58.668, 15.03, 1.28], rok: [58.285, 14.86, 0.95], football: [58.19, 16.02, 1.15], linkoping: [58.4, 15.63, 0.8],
  },
  routes: [
    { name: 'gota', kind: 'river', via: [[58.482, 15.282], [58.485, 15.245], [58.51, 15.225], [58.545, 15.245]], wide: 0.15 },
    { name: 'kanal', kind: 'river', via: [[58.505, 15.93], [58.5, 16.08], [58.49, 16.2], [58.483, 16.32], [58.477, 16.41], [58.455, 16.52], [58.445, 16.62]], wide: 0.15 },
    { name: 'slatbaken', kind: 'river', via: [[58.447, 16.6], [58.44, 16.7], [58.45, 16.82], [58.43, 16.93], [58.42, 17.03]], wide: 0.36 },
    { name: 'strom', kind: 'river', via: [[58.51, 15.92], [58.56, 15.98], [58.6, 16.02], [58.585, 16.1], [58.575, 16.2], [58.6, 16.24], [58.625, 16.3], [58.635, 16.38]], wide: 0.17 },
    { name: 'stangan', kind: 'river', via: [10], wide: 0.13 },
    { name: 'svartan', kind: 'river', via: [[58.06, 15.02], [58.2, 15.06], [58.33, 15.14], [58.38, 15.3], [58.42, 15.45], [58.46, 15.58], [58.49, 15.64]], wide: 0.12 },
    { name: 'stam', kind: 'rail', via: [[59.2, 16.2], [59.0, 16.2], [58.8, 16.15], [58.67, 16.27], [58.6, 16.3], [58.53, 16.19], [58.49, 15.97], [58.425, 15.63], [58.35, 15.3], [58.3, 15.14], [58.195, 15.02], [58.03, 14.97], [57.8, 14.8], [57.6, 14.7]] },
    { name: 'nykoping', kind: 'rail', via: [[58.665, 16.3], [58.7, 16.45], [58.76, 16.95], [58.8, 17.2]] },
    { name: 'godsstrak', kind: 'rail', via: [[58.31, 15.19], [58.43, 15.12], [58.53, 15.08], [58.61, 15.15], [58.68, 15.23], [58.8, 15.2], [58.98, 15.15], [59.15, 15.2]] },
    { name: 'stangadal', kind: 'rail', via: [[58.39, 15.68], [58.25, 15.66], [58.14, 15.62], [57.99, 15.57], [57.8, 15.75], [57.6, 15.85]] },
    { name: 'tjust', kind: 'rail', via: [[58.4, 15.7], [58.3, 15.84], [58.255, 16.0], [58.12, 16.2], [57.95, 16.38], [57.7, 16.4]] },
    { name: 'e4', kind: 'road', via: [[58.85, 17.2], [58.72, 16.8], [58.67, 16.42], [58.6, 16.42], [58.52, 16.28], [58.42, 15.87], [58.45, 15.835], [58.482, 15.815], [58.476, 15.74], [58.45, 15.62], [58.37, 15.25], [58.33, 15.06], [58.24, 14.97], [58.17, 14.77], [58.08, 14.58], [57.92, 14.45]] },
    { name: 'e22', kind: 'road', via: [[58.53, 16.3], [58.5, 16.37], [58.46, 16.4], [58.35, 16.5], [58.2, 16.55], [58.05, 16.48], [57.85, 16.45], [57.6, 16.55]] },
    { name: 'r50', kind: 'road', via: [[58.33, 15.06], [58.42, 15.03], [58.5, 15.01], [58.57, 15.05], [58.64, 15.15], [58.72, 15.16], [58.82, 15.03], [58.95, 14.95], [59.1, 15.0]] },
  ],
  villages: [
    [58.4, 15.56, 9], [58.37, 15.68, 8], [58.44, 15.72, 5], [58.55, 16.1, 5], [58.63, 16.36, 6], [58.66, 16.12, 5], [58.54, 16.18, 5], [58.55, 15.02, 8], [58.42, 14.95, 6], [58.33, 15.1, 8], [58.23, 14.68, 6], [58.19, 15.08, 5], [58.475, 16.34, 7], [58.2, 16.6, 6], [58.2, 16.1, 6], [57.99, 15.65, 6], [58.7, 15.8, 6],
    [58.36, 15.4, 3], [58.57, 15.33, 3], [58.4, 15.15, 3], [58.45, 15.2, 3], [58.32, 15.5, 3], [58.35, 15.88, 4], [58.14, 15.68, 3], [58.07, 15.3, 2], [57.95, 15.45, 2], [57.83, 15.3, 3], [57.85, 15.75, 2], [58.06, 15.95, 2], [58.1, 16.35, 2], [58.35, 16.3, 3], [58.41, 16.7, 3], [58.3, 16.72, 3], [58.55, 16.6, 3], [58.6, 16.75, 3], [58.72, 16.55, 3], [58.8, 16.0, 2], [58.85, 15.65, 2], [58.75, 15.4, 3], [58.63, 15.6, 3], [58.85, 15.15, 2], [58.12, 15.45, 2], [58.25, 15.35, 3], [58.28, 16.25, 2], [58.48, 14.99, 2],
  ],
} satisfies Plan
type Key = keyof typeof plan.spots
export const ground = kept(() => survey<Key>(plan as Plan<Key>))

// ---------- the fields: long strips that follow the triangles, all of them ready at once ----------
const STEP = 0.2
const start = (v: number, row: number) => { let k = Math.floor(v / STEP); for (let i = 0; i < 8 && dice(k, row) >= 0.22; i++) k--; return k }
/** Which field a spot is in, as a number from 0 to 1. */
export const field = (x: number, z: number) => { const band = Math.floor(z / (STEP * 4)), i = start(x + (band % 2) * 0.4, band * 7 + 5); return dice(i * 3 + 1, band * 5 + 4) }
/** Kolmården in the north, the highland of Småland in the south, and pines on the islands. What lies between them is the plain. */
export const wooded = (x: number, z: number, m: number) => {
  const north = -4.9 - 0.9 * Math.sin(x * 0.55 + 1) - 0.5 * Math.sin(x * 1.7), south = 3.9 + 0.8 * Math.sin(x * 0.6) + 0.4 * Math.sin(x * 1.9 + 1), hill = 150 + 14 * Math.sin(x * 1.1 + z * 0.7)
  return z < north || z > south || m > hill || (x > 9.6 && Math.sin(x * 1.9) * Math.sin(z * 1.6) > -0.25) || (x < -11.4 && z > 0.2 && m > 118) // Omberg
}
const RIPE = ['#e9bf4c', '#e2b248', '#efcb62']
/** August: wheat and barley as yellow as they get, stubble where the combine has been, and beet that is still green. */
export const august = (m: number, _steep: number, wobble: number, x: number, z: number) => {
  if (wooded(x, z, m)) return pick(x, z, wobble, z > 0 ? ['#6f9a4a', '#7da551', '#648f46', '#93a655'] : ['#5f8f49', '#6c994c', '#578546', '#7f9f50'])
  if (m < 2) return pick(x, z, wobble, ['#b7b06a', '#c9bd84', '#9fb05c'])
  const k = field(x, z)
  return k < 0.46 ? RIPE[Math.floor(k * 6.5)] : k < 0.63 ? '#f0dfa0' : k < 0.76 ? '#8bab4b' : k < 0.86 ? '#d9b26a' : k < 0.94 ? '#6f9c48' : '#a98a63'
}
