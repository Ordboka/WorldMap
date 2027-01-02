// Västmanland: a plain of clay along Lake Mälaren, and behind it the forest, with rivers that once drove a hammer at every bend.
import { kept } from '@/engine/answers'
import { dice } from '@/engine/ease'
import { pick, survey, type Plan, type Water } from '../land'
import border from './border.json'
import relief from './relief.json'
import baked from './water.json'

/** Åmänningen is a little wider than on the map, or the Oil Island would touch both shores. */
const wider = (ring: number[], lat: number, lon: number, k: number) => ring.map((v, i) => (i % 2 ? lon + (v - lon) * k : lat + (v - lat) * (1 + (k - 1) * 0.35)))
const water: Water = { ...baked, lakes: baked.lakes.map((l, i) => (i === 8 ? { ...l, ring: wider(l.ring, 59.94, 15.96, 1.6) } : l)) }
const plan = {
  relief, border, water, perKm: 0.3, rise: 3.6, rim: 19, center: [59.68, 16.17],
  spots: {
    oil: [59.945, 15.97, 1.0], ships: [59.67, 16.74, 1.2],
    otter: [59.53, 16.62, 0.9], wedding: [59.615, 16.2, 1.3], chemist: [59.545, 15.9, 1.1],
    koping: [59.514, 15.99, 0.5], arboga: [59.394, 15.84, 0.5], castle: [59.525, 16.13, 0.45], works: [59.985, 16.1, 0.5],
    // Where the pages inside stand.
    vasteras: [59.63, 16.54, 0.75], sala: [59.914, 16.59, 0.75],
  },
  routes: [
    { name: 'kolbacksan', kind: 'river', via: [6], wide: 0.17 },
    { name: 'kolbacksan2', kind: 'river', via: [5], wide: 0.18 },
    { name: 'arbogaan', kind: 'river', via: [[59.84, 15.0], [59.62, 15.15], [59.5, 15.35], [59.41, 15.6], [59.4, 15.82], [59.43, 16.0], [59.455, 16.1]], wide: 0.17 },
    { name: 'hedstrommen', kind: 'river', via: [[59.88, 15.5], [59.8, 15.6], [59.7, 15.68], [59.6, 15.78], [59.52, 15.9], [59.47, 16.02], [59.46, 16.12]], wide: 0.15 },
    { name: 'svartan', kind: 'river', via: [[60.02, 16.28], [59.9, 16.26], [59.8, 16.3], [59.71, 16.4], [59.64, 16.42], [59.59, 16.53]], wide: 0.15 },
    { name: 'dalalven', kind: 'river', via: [2, 1, 3, 0], wide: 0.26 },
    { name: 'malarbanan', kind: 'rail', via: [[59.66, 17.4], [59.63, 17.08], [59.6, 16.85], [59.595, 16.62], [59.585, 16.45], [59.565, 16.25], [59.53, 16.0], [59.42, 15.86], [59.38, 15.7], [59.3, 15.3], [59.27, 15.0]] },
    { name: 'dalabanan', kind: 'rail', via: [[59.88, 17.6], [59.94, 16.88], [59.94, 16.6], [60.05, 16.4], [60.14, 16.17], [60.28, 15.98], [60.4, 15.7]] },
    { name: 'salabanan', kind: 'rail', via: [[59.62, 16.66], [59.7, 16.6], [59.8, 16.6], [59.925, 16.64]] },
    { name: 'bergslag', kind: 'rail', via: [[60.14, 16.15], [60.03, 16.02], [60.0, 15.8], [59.93, 15.72], [59.83, 15.68], [59.68, 15.4], [59.5, 15.2], [59.35, 15.1]] },
    { name: 'e18', kind: 'road', via: [[59.66, 17.5], [59.62, 17.0], [59.614, 16.8], [59.624, 16.665], [59.68, 16.58], [59.704, 16.45], [59.67, 16.3], [59.665, 16.18], [59.61, 16.05], [59.6, 15.93], [59.57, 15.8], [59.41, 15.76], [59.35, 15.5], [59.3, 15.1]] },
    { name: 'r56', kind: 'road', via: [[59.68, 16.58], [59.78, 16.52], [59.9, 16.66], [60.05, 16.75], [60.3, 16.9]] },
    { name: 'r66', kind: 'road', via: [[59.67, 16.3], [59.74, 16.22], [59.85, 16.1], [59.95, 15.8], [60.0, 15.7], [60.1, 15.4], [60.2, 15.1]] },
    { name: 'r233', kind: 'road', via: [[59.6, 15.93], [59.65, 15.72], [59.8, 15.7], [59.85, 15.4], [59.9, 15.1]] },
  ],
  villages: [
    [59.63, 16.45, 9], [59.62, 16.62, 8], [59.66, 16.5, 6], [59.515, 16.0, 9], [59.4, 15.84, 9], [59.92, 16.61, 8], [60.0, 15.79, 8], [60.065, 15.92, 5], [59.83, 15.69, 6], [59.71, 16.22, 6], [59.66, 16.23, 5], [59.42, 16.1, 6], [59.6, 16.1, 5], [59.77, 16.18, 4], [59.97, 16.05, 4], [59.7, 16.44, 4],
    [59.74, 16.6, 3], [59.8, 16.4, 3], [59.86, 16.4, 3], [59.98, 16.45, 3], [60.05, 16.55, 3], [59.75, 15.85, 3], [59.65, 15.9, 4], [59.6, 15.7, 3], [59.5, 15.7, 3], [59.72, 15.55, 3], [59.45, 15.55, 3], [60.1, 16.2, 3], [60.08, 15.75, 3], [59.85, 16.75, 3], [59.62, 16.8, 4], [59.37, 15.95, 3], [59.93, 15.55, 2], [59.9, 16.0, 2], [59.55, 15.83, 3],
  ],
} satisfies Plan
export const ground = kept(() => survey<keyof typeof plan.spots>(plan as Plan<keyof typeof plan.spots>))

const STEP = 0.2, start = (v: number, row: number) => { let k = Math.floor(v / STEP); for (let i = 0; i < 9 && dice(k, row) >= 0.2; i++) k--; return k }
/** The forest begins where the ground does: at about sixty metres, with a few tongues out into the fields. */
export const wooded = (x: number, z: number, m: number) => m > 66 + 16 * Math.sin(x * 0.9 + z * 0.6) + 10 * Math.sin(z * 2.1 - x * 1.3)
/** The last week of July. Ripe wheat, barley that is nearly white, oats with some green left in them, and clover. */
export const july = (m: number, _steep: number, wobble: number, x: number, z: number) => {
  if (wooded(x, z, m)) return pick(x, z, 0.5 + (wobble - 0.5) * 0.5, ['#5d8f4a', '#6a9b4e', '#548648', '#7ba657'])
  const band = Math.floor(z / (STEP * 4)), k = dice(start(x + (band % 2) * 0.4, band * 7 + 3) * 3 + 1, band * 5 + 2)
  return k < 0.34 ? '#eebb45' : k < 0.5 ? '#f3d57c' : k < 0.64 ? '#8dbb4e' : k < 0.76 ? '#d9a53c' : k < 0.88 ? '#aecb5f' : '#b98fae'
}
