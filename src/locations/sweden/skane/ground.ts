// Skåne: fields to the horizon, a ridge or two across the middle, forest only along the northern edge, and sea on three sides.
import { kept } from '@/engine/answers'
import { dice } from '@/engine/ease'
import { pick, survey, type Plan } from '../land'
import border from './border.json'
import relief from './relief.json'
import water from './water.json'

const plan = {
  relief, border, water, perKm: 0.218, rise: 2.4, rim: 18, center: [55.93, 13.47],
  spots: {
    ales: [55.405, 14.054, 1.15], ven: [55.907, 12.7, 0.95, 0.22], nimis: [56.283, 12.56, 0.95, 0.3], lund: [55.71, 13.22, 0.72],
    stork: [55.92, 13.72, 1.1], spettekaka: [55.62, 13.66, 1.1], apples: [55.69, 14.19, 1.1], ystad: [55.4545, 13.8, 0.75, 0.06], malmo: [55.6, 13.03, 0.75], helsingborg: [56.045, 12.75, 0.5], peberholm: [55.6, 12.77, 0.22, 0.09],
  },
  routes: [
    { name: 'helgea', kind: 'river', via: [1, 5, 0], wide: 0.16 },
    { name: 'ronnea', kind: 'river', via: [[55.93, 13.53], [56.02, 13.43], [56.09, 13.25], [56.17, 13.08], [56.24, 12.88], [56.27, 12.83]], wide: 0.13 },
    { name: 'kavlingean', kind: 'river', via: [[55.66, 13.58], [55.7, 13.5], [55.765, 13.3], [55.79, 13.1], [55.76, 12.98], [55.74, 12.9]], wide: 0.13 },
    { name: 'stam', kind: 'rail', via: [[55.59, 12.99], [55.65, 13.08], [55.71, 13.13], [55.84, 13.3], [55.93, 13.53], [56.05, 13.7], [56.16, 13.77], [56.38, 13.99], [56.56, 14.14], [56.72, 14.25]] },
    { name: 'oresund', kind: 'rail', via: [[55.6, 12.77], [55.575, 12.86], [55.565, 12.93], [55.555, 13.0], [55.54, 13.13], [55.5, 13.23], [55.5, 13.5], [55.495, 13.8], [55.55, 13.95], [55.55, 14.2], [55.56, 14.34]] },
    { name: 'vastkust', kind: 'rail', via: [[55.73, 13.14], [55.79, 13.1], [55.88, 12.86], [56.03, 12.71], [56.12, 12.76], [56.24, 12.86], [56.36, 12.95], [56.43, 12.84], [56.52, 12.95], [56.66, 12.86]] },
    { name: 'tvar', kind: 'rail', via: [[56.05, 12.72], [56.13, 12.95], [56.14, 13.13], [56.13, 13.4], [56.15, 13.74], [56.05, 14.13], [56.1, 14.45], [56.17, 14.8]] },
    { name: 'e6', kind: 'road', via: [[55.38, 13.16], [55.55, 13.07], [55.64, 13.05], [55.78, 13.0], [55.89, 12.9], [56.04, 12.76], [56.18, 12.9], [56.26, 12.93], [56.4, 12.98], [56.56, 12.98], [56.7, 12.95]] },
    { name: 'e22', kind: 'road', via: [[55.64, 13.05], [55.69, 13.24], [55.86, 13.66], [55.93, 13.92], [56.02, 14.13], [56.07, 14.45], [56.1, 14.8]] },
    { name: 'r19', kind: 'road', via: [[55.5, 13.84], [55.56, 13.95], [55.75, 14.05], [55.9, 14.08], [56.01, 14.17]] },
  ],
  villages: [
    [55.7, 13.3, 6], [55.74, 13.22, 4], [55.59, 13.1, 9], [55.55, 13.03, 6], [55.64, 13.12, 5], [56.05, 12.77, 10], [56.08, 12.7, 5], [55.87, 12.88, 6], [56.24, 12.9, 6], [55.38, 13.16, 6], [55.43, 13.82, 7], [55.56, 14.33, 6], [55.55, 13.94, 5], [56.03, 14.15, 8], [56.16, 13.76, 7], [55.84, 13.31, 6], [55.85, 13.65, 4], [55.94, 13.55, 3], [55.92, 14.28, 5], [56.43, 12.86, 5], [56.38, 13.98, 4],
    [55.48, 13.49, 4], [55.54, 13.33, 4], [56.13, 13.12, 4], [56.14, 13.4, 4], [56.06, 14.47, 4], [55.41, 12.87, 4], [55.63, 13.7, 4], [56.28, 14.05, 3], [56.31, 13.55, 3], [55.99, 13.2, 3], [55.76, 13.5, 3], [55.76, 14.1, 3], [56.2, 12.58, 4], [55.45, 13.4, 3], [55.65, 13.95, 3], [56.23, 13.2, 3], [55.99, 12.98, 3], [56.0, 13.9, 3], [55.52, 14.33, 2], [55.36, 13.4, 2], [55.72, 13.75, 2], [55.89, 13.05, 3],
  ],
} satisfies Plan
export const ground = kept(() => survey<keyof typeof plan.spots>(plan as Plan<keyof typeof plan.spots>))

// ---------- the fields: rectangles, as a farmer would draw them, that end where the triangles end ----------
const STEP = 0.2, RAPE = '#f3d21f'
/** The step where the field begins that `v` is in, on this row of fields. */
const start = (v: number, row: number) => { let k = Math.floor(v / STEP); for (let i = 0; i < 9 && dice(k, row) >= 0.2; i++) k--; return k }
/** Which field a spot is in: its number, and how far along the dice are for it. */
export const field = (x: number, z: number) => { const band = Math.floor(z / (STEP * 5)), i = start(x + (band % 2) * 0.4, band * 7 + 3); return { band, i, k: dice(i * 3 + 1, band * 5 + 2) } }
/** Beech on the ridges, and the edge of the great forest in the north. */
export const wooded = (x: number, z: number, m: number) => m > 112 + 14 * Math.sin(x * 1.1 + z * 0.7) || z < -9.3 + 0.9 * Math.sin(x * 0.8) + 0.4 * Math.sin(x * 2.1)
/** Early May: the rape is in flower, the wheat is ankle-high, the sugar beet has only just been sown, and the beech is about to come out. */
export const may = (m: number, _steep: number, wobble: number, x: number, z: number) => {
  if (wooded(x, z, m)) return pick(x, z, wobble, ['#7da650', '#88b159', '#739c4b', '#94b862'])
  if (m < 3) return pick(x, z, wobble, ['#e9d9a8', '#dccf9a', '#b9c47c'])
  const { k } = field(x, z)
  return k < 0.3 ? RAPE : k < 0.52 ? '#7fb648' : k < 0.68 ? '#a3c95c' : k < 0.8 ? '#c2a578' : k < 0.9 ? '#5f9f45' : '#d8cf86'
}
