// Kronoberg: one great forest with holes in it, and in every hole a lake, a red cottage or a field full of stones.
import { kept } from '@/engine/answers'
import { dice } from '@/engine/ease'
import { pick, survey, type Coord, type Plan } from '../land'
import border from './border.json'
import relief from './relief.json'
import water from './water.json'

/** The smaller lakes, which the big map leaves out: how far they really reach (OpenStreetMap), and a shore drawn by hand in between. `lean` tips them over. */
const pond = (name: string, s: number, n: number, w: number, e: number, lean = 0) => ({ name, km2: 5, ring: Array.from({ length: 18 }, (_, i): Coord => { const a = (i / 18) * Math.PI * 2, r = 0.8 + 0.2 * Math.sin(a * 3 + s * 90) * Math.cos(a * 2 + w * 70), y = Math.sin(a) * r, x = Math.cos(a) * r + lean * y; return [(s + n) / 2 + (y * (n - s)) / 2, (w + e) / 2 + ((x / (1 + Math.abs(lean))) * (e - w)) / 2] }).flat() })
const ponds = [
  pond('Asasjön', 57.105, 57.166, 14.772, 14.814), pond('Innaren', 56.97, 57.034, 14.883, 14.981, 0.5), pond('Madkroken', 57.071, 57.108, 15.07, 15.163, -0.4), pond('Salen', 56.782, 56.892, 14.534, 14.59, -0.3), pond('Furen', 56.957, 56.985, 14.597, 14.658), pond('Läen', 56.73, 56.791, 15.281, 15.378, 0.6),
  pond('Alstern', 56.985, 57.012, 15.35, 15.415), pond('Tiken', 56.472, 56.528, 14.942, 14.994, 0.3), pond('Unnen', 56.835, 56.951, 13.508, 13.57, 0.2), pond('Viren', 56.614, 56.668, 15.19, 15.24), pond('Virestadsjön', 56.577, 56.636, 14.29, 14.332), pond('Rymmen', 57.021, 57.129, 14.327, 14.386, -0.2), pond('Kösen', 56.758, 56.826, 13.734, 13.787, 0.3), pond('Vederslövssjön', 56.74, 56.79, 14.72, 14.775, 0.4),
]
const plan = {
  relief, border, water: { ...water, lakes: [...water.lakes, ...ponds] }, perKm: 0.225, rise: 2.8, rim: 19.6, squeeze: 0.74, turn: Math.PI / 2, center: [56.79, 14.6], soft: 2,
  spots: {
    vaxjo: [56.866, 14.822, 1.05], thor: [57.055, 14.775, 1.35], glass: [56.86, 15.41, 1.3], flatpack: [56.578, 14.04, 1.05], singer: [56.845, 13.98, 1.25], cake: [56.555, 15.09, 1.0],
    ruin: [56.941, 14.777, 0.2, 0.62],
  },
  routes: [
    { name: 'lagan', kind: 'river', via: [[57.12, 14.03], [57.02, 14.0], [56.9, 13.93], [56.78, 13.87], [56.66, 13.78], [56.55, 13.7], [56.48, 13.6], [56.5, 13.4], [56.52, 13.1], [56.53, 12.9]], wide: 0.17 },
    { name: 'morrumsan', kind: 'river', via: [[56.94, 14.72], [56.9, 14.64], [56.86, 14.57]], wide: 0.13 },
    { name: 'huseby', kind: 'river', via: [[56.8, 14.56], [56.77, 14.6], [56.72, 14.64]], wide: 0.13 },
    { name: 'morrum', kind: 'river', via: [[56.52, 14.71], [56.42, 14.68], [56.3, 14.72], [56.18, 14.74]], wide: 0.15 },
    { name: 'helgea', kind: 'river', via: [6, 0], wide: 0.14 },
    { name: 'stambanan', kind: 'rail', via: [[56.05, 13.7], [56.16, 13.77], [56.38, 13.99], [56.55, 14.2], [56.67, 14.29], [56.79, 14.44], [56.9, 14.53], [57.0, 14.56], [57.17, 14.58], [57.4, 14.66], [57.6, 14.7]] },
    { name: 'kust', kind: 'rail', via: [[57.35, 13.6], [57.18, 14.04], [56.98, 14.3], [56.915, 14.5], [56.915, 14.68], [56.905, 14.82], [56.86, 14.98], [56.79, 15.14], [56.73, 15.26], [56.65, 15.5], [56.72, 15.85], [56.7, 16.3]] },
    { name: 'e4', kind: 'road', via: [[56.1, 13.5], [56.3, 13.56], [56.45, 13.63], [56.56, 13.75], [56.7, 13.84], [56.84, 13.9], [57.0, 13.95], [57.18, 13.98], [57.4, 14.05], [57.6, 14.1]] },
    { name: 'r25', kind: 'road', via: [[56.7, 12.9], [56.82, 13.35], [56.8, 13.65], [56.77, 13.87], [56.83, 14.12], [56.87, 14.4], [56.88, 14.68], [56.82, 14.93], [56.74, 15.12], [56.69, 15.3], [56.7, 15.6], [56.73, 15.9], [56.67, 16.3]] },
    { name: 'r23', kind: 'road', via: [[56.05, 13.9], [56.36, 14.05], [56.5, 14.27], [56.63, 14.38], [56.72, 14.55], [56.79, 14.63], [56.875, 14.7]] },
    { name: 'r27', kind: 'road', via: [[56.81, 14.94], [56.7, 14.93], [56.6, 14.94], [56.53, 14.92], [56.43, 15.05], [56.25, 15.25]] },
    { name: 'r37', kind: 'road', via: [[56.83, 14.91], [56.92, 15.02], [57.0, 15.15], [57.12, 15.33], [57.17, 15.5], [57.2, 15.8], [57.3, 16.2]] },
    { name: 'r28', kind: 'road', via: [[56.69, 15.3], [56.78, 15.46], [56.98, 15.58], [57.1, 15.62], [57.18, 15.6]] },
  ],
  villages: [
    [56.9, 14.78, 6], [56.86, 14.73, 5], [56.84, 14.88, 6], [56.83, 14.8, 4], [56.9, 14.55, 6], [56.84, 13.91, 6], [56.79, 13.93, 4], [56.9, 13.97, 4], [56.55, 14.17, 5], [56.56, 14.09, 3], [56.51, 14.21, 4], [56.525, 14.97, 5], [56.46, 13.6, 5], [56.55, 13.73, 4], [56.75, 15.27, 5], [56.79, 15.13, 4], [56.85, 15.5, 4], [56.81, 15.36, 3], [57.17, 15.34, 5], [57.17, 14.59, 4], [56.79, 14.45, 4], [57.0, 14.57, 3], [56.67, 14.27, 3],
    [56.42, 14.95, 3], [56.53, 14.66, 3], [56.67, 15.0, 3], [57.02, 15.04, 3], [57.1, 15.2, 2], [56.98, 15.3, 3], [57.08, 14.9, 2], [57.1, 14.7, 2], [56.95, 14.4, 2], [56.72, 14.12, 2], [56.62, 13.95, 2], [56.72, 13.65, 2], [56.66, 13.55, 2], [56.95, 14.12, 2], [56.45, 14.3, 3], [56.44, 14.6, 2], [56.67, 15.45, 3], [56.58, 15.25, 2], [57.04, 15.6, 2], [56.93, 15.65, 2], [56.7, 14.78, 2], [57.0, 13.88, 3], [56.74, 14.95, 2], [56.6, 14.5, 2], [56.8, 13.5, 2],
  ],
} satisfies Plan
export const ground = kept(() => survey<keyof typeof plan.spots>(plan as Plan<keyof typeof plan.spots>))
export const ISLE = { r: plan.rim, squeeze: plan.squeeze, turn: plan.turn }

const STEP = 0.2, start = (v: number, row: number) => { let k = Math.floor(v / STEP); for (let i = 0; i < 5 && dice(k, row) >= 0.36; i++) k--; return k }
/** Clearings: never large, and always where somebody has carried away the stones. */
export const farmed = (x: number, z: number) => Math.sin(x * 1.25 + 1.4 * Math.sin(z * 0.8)) + Math.sin(z * 1.5 - x * 0.55 + 1) > 0.72
/** The orchards of Urshult, on the hills by lake Åsnen. */
export const orchard = (x: number, z: number) => { const [a, b] = ground().at(56.535, 14.82); return Math.hypot((x - a) * 0.8, z - b) < 1.0 }
/** The last week of May, a minute after the rain: hay meadows full of dandelions, oats coming up, and moss that is greener than anything. */
export const may = (_m: number, _steep: number, wobble: number, x: number, z: number) => {
  if (orchard(x, z)) return pick(x, z, wobble, ['#a7d15a', '#98c650'])
  if (farmed(x, z)) { const band = Math.floor(z / (STEP * 3)), k = dice(start(x, band * 7 + 1) * 3 + 1, band * 5 + 2); return k < 0.3 ? '#9ed052' : k < 0.5 ? '#c3dc5a' : k < 0.66 ? '#e6dc4e' : k < 0.78 ? '#a98a62' : k < 0.9 ? '#7fbf52' : '#b4d873' }
  return pick(x, z, 0.5 + (wobble - 0.5) * 0.6, ['#4f8a4a', '#6ba24b', '#437c4a', '#7fb04c', '#578f45'])
}
