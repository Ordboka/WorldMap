// Halland: sand, then a strip of fields, then forest, and that for 150 kilometres. Four rivers cross it on their way to the sea.
import { kept } from '@/engine/answers'
import { dice } from '@/engine/ease'
import { pick, survey, type Plan } from '../land'
import border from './border.json'
import relief from './relief.json'
import water from './water.json'

const plan = {
  relief, border, water, perKm: 0.262, rise: 2.7, rim: 21, squeeze: 0.56, turn: 0.46, center: [57.0, 12.71], bank: 0.09,
  spots: {
    onsala: [57.395, 11.94, 0.95, 0.12], bath: [57.09, 12.13, 0.95, -0.2], grimeton: [57.12, 12.47, 1.35], ullared: [57.13, 12.8, 1.3], beach: [56.675, 12.77, 0.95, 0.08], laholm: [56.52, 13.09, 1.05],
    varberg: [57.108, 12.305, 0.75], tange: [56.925, 12.375, 0.26, 0.1], halmstad: [56.672, 12.89, 0.66],
  },
  routes: [
    { name: 'viskan', kind: 'river', via: [[57.6, 12.78], [57.5, 12.68], [57.38, 12.5], [57.3, 12.36], [57.24, 12.28], [57.225, 12.2]], wide: 0.13 },
    { name: 'atran', kind: 'river', via: [[57.55, 13.38], [57.4, 13.2], [57.27, 12.98], [57.16, 12.96], [57.04, 12.8], [56.96, 12.66], [56.905, 12.51], [56.88, 12.46]], wide: 0.15 },
    { name: 'nissan', kind: 'river', via: [[57.3, 13.55], [57.12, 13.42], [56.95, 13.2], [56.82, 13.06], [56.72, 12.94], [56.665, 12.855], [56.64, 12.83]], wide: 0.15 },
    { name: 'lagan', kind: 'river', via: [[56.763, 13.651], [56.62, 13.5], [56.53, 13.32], [56.47, 13.2], [56.5, 13.03], [56.545, 12.95], [56.55, 12.92]], wide: 0.16 },
    { name: 'vastkust', kind: 'rail', via: [[57.75, 11.95], [57.6, 12.05], [57.48, 12.1], [57.3, 12.2], [57.19, 12.3], [57.09, 12.36], [56.94, 12.52], [56.82, 12.69], [56.72, 12.9], [56.6, 13.0], [56.5, 12.98], [56.42, 12.88], [56.28, 12.88]] },
    { name: 'viskadal', kind: 'rail', via: [[57.19, 12.36], [57.28, 12.42], [57.42, 12.63], [57.55, 12.76], [57.7, 12.93]] },
    { name: 'hnj', kind: 'rail', via: [[56.73, 13.0], [56.83, 13.1], [56.97, 13.12], [57.0, 13.25], [57.06, 13.5], [57.15, 13.75]] },
    { name: 'e6', kind: 'road', via: [[57.75, 12.04], [57.6, 12.13], [57.47, 12.12], [57.33, 12.23], [57.2, 12.32], [57.06, 12.44], [56.92, 12.58], [56.86, 12.69], [56.79, 12.81], [56.7, 12.98], [56.58, 13.02], [56.45, 13.02], [56.3, 12.95]] },
    { name: 'r153', kind: 'road', via: [[57.06, 12.44], [57.05, 12.58], [57.08, 12.7], [57.1, 12.95], [57.2, 13.08], [57.23, 13.3], [57.28, 13.6]] },
    { name: 'r154', kind: 'road', via: [[56.92, 12.58], [56.99, 12.68], [57.075, 12.72]] },
    { name: 'e4', kind: 'road', via: [[56.7, 12.98], [56.68, 13.15], [56.72, 13.33], [56.85, 13.45], [56.88, 13.7]] },
  ],
  villages: [
    [57.49, 12.08, 8], [57.43, 11.97, 3], [57.53, 12.0, 4], [57.33, 12.15, 3], [57.12, 12.31, 9], [57.06, 12.3, 4], [57.27, 12.27, 4], [56.9, 12.52, 9], [56.98, 12.45, 3], [56.945, 12.42, 3], [56.86, 12.65, 3], [56.8, 12.72, 3], [56.695, 12.86, 9], [56.67, 12.97, 6], [56.6, 12.96, 4], [56.71, 12.72, 4], [56.46, 13.05, 5], [56.58, 13.12, 3],
    [57.18, 12.75, 3], [57.08, 12.86, 3], [57.12, 13.25, 4], [57.05, 13.2, 3], [57.0, 13.25, 4], [56.97, 13.05, 3], [56.8, 13.05, 4], [56.85, 12.9, 3], [56.62, 13.3, 3], [56.72, 13.2, 3], [57.28, 12.6, 3], [57.2, 12.55, 3], [57.38, 12.3, 3], [57.35, 12.45, 3], [56.95, 12.85, 2], [56.5, 13.35, 3], [57.02, 12.55, 2],
  ],
} satisfies Plan
export const ground = kept(() => survey<keyof typeof plan.spots>(plan as Plan<keyof typeof plan.spots>))
export const ISLE = { r: plan.rim, squeeze: plan.squeeze, turn: plan.turn }
/** The camera stands out at sea and looks in over the beaches. What faces it is turned this much. */
export const YAW = -50, FACE = (YAW * Math.PI) / 180
/** Towards the camera, and to the right in the picture. */
export const AHEAD = [Math.sin(FACE), Math.cos(FACE)] as const, RIGHT = [Math.cos(FACE), -Math.sin(FACE)] as const

const STEP = 0.2, start = (v: number, row: number) => { let k = Math.floor(v / STEP); for (let i = 0; i < 6 && dice(k, row) >= 0.28; i++) k--; return k }
/** Forest from the first hills on, with a clearing here and there. */
export const wooded = (x: number, z: number, m: number) => m > 52 + 16 * Math.sin(x * 1.2 + z * 0.8) && Math.sin(x * 1.7 + 1.2 * Math.sin(z)) + Math.sin(z * 1.5 - x * 0.7) < 1.2
/** Heather and grass, kept open by cows. In July it is dry. */
export const heath = (x: number, z: number, m: number) => m > 22 && Math.sin(x * 2.3 + 2 * Math.sin(z * 0.9)) + Math.sin(z * 2.1 + x) > 1.05
/** July: the barley is white, the wheat nearly ripe, the grass burnt, and only the potatoes are really green. */
export const july = (m: number, _steep: number, wobble: number, x: number, z: number) => {
  if (m < 4.5) return pick(x, z, wobble, ['#fbeecb', '#f6e4b8', '#fdf4da'])
  if (m < 8) return pick(x, z, wobble, ['#e6dca2', '#cfcf8c', '#eee0b0'])
  if (wooded(x, z, m)) return pick(x, z, wobble, ['#6f9a52', '#7ba65a', '#668f4e', '#86ae5e'])
  if (heath(x, z, m)) return pick(x * 1.5, z * 1.5, wobble, ['#b9b06a', '#b58a9a', '#c4b878', '#a97f94'])
  const band = Math.floor(z / (STEP * 4)), k = dice(start(x + (band % 2) * 0.4, band * 7 + 2) * 3 + 1, band * 5 + 4)
  return k < 0.3 ? '#f1dc94' : k < 0.5 ? '#e2c468' : k < 0.66 ? '#8fbf5a' : k < 0.8 ? '#b8cc74' : k < 0.9 ? '#6fa84e' : '#efe5b4'
}
