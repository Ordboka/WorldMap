// Västra Götaland: skerries of pink granite in the west, forest in the corners, and a plain between two lakes that are nearly seas.
import { kept, known } from '@/engine/answers'
import { pick, survey, type Plan } from '../land'
import border from './border.json'
import relief from './relief.json'
import water from './water.json'

const plan = {
  relief, border, water, perKm: 0.13, rise: 2, rim: 19, center: [58.2, 12.85],
  spots: {
    falls: [58.276, 12.286, 1.2], cranes: [58.304, 13.545, 1.4], kinnekulle: [58.587, 13.473, 1.15], tanum: [58.7, 11.37, 1.2], lacko: [58.566, 13.086, 0.62, 0.16],
    lobster: [58.338, 11.237, 0.62, 0.12], aqueduct: [58.787, 12.335, 0.85], belt: [57.785, 12.6, 1.1], city: [57.627, 12.044, 1.0],
  },
  routes: [
    { name: 'gota', kind: 'river', via: [2], wide: 0.2 },
    { name: 'city', kind: 'river', via: [[57.889, 12.012], [57.787, 12.008], [57.757, 11.997], [57.732, 11.976], [57.708, 11.9], [57.69, 11.79]], wide: 0.24 },
    { name: 'dalsland', kind: 'river', via: [14], wide: 0.12 },
    { name: 'viskan', kind: 'river', via: [[57.85, 13.05], [57.72, 12.95], [57.5, 12.7], [57.3, 12.4], [57.2, 12.2]], wide: 0.11 },
    { name: 'lidan', kind: 'river', via: [[57.95, 13.4], [58.08, 13.22], [58.25, 13.05], [58.4, 13.08], [58.5, 13.17]], wide: 0.1 },
    { name: 'stambanan', kind: 'rail', via: [[57.72, 12.02], [57.93, 12.53], [58.08, 13.02], [58.13, 13.5], [58.25, 13.74], [58.39, 13.85], [58.71, 14.13], [58.98, 14.6], [59.15, 15.0]] },
    { name: 'norge', kind: 'rail', via: [[57.74, 12.03], [57.96, 12.14], [58.2, 12.34], [58.37, 12.26], [58.7, 12.45], [59.05, 12.68], [59.13, 12.93], [59.35, 13.1], [59.4, 13.6]] },
    { name: 'ed', kind: 'rail', via: [[59.12, 11.38], [59.05, 11.65], [58.91, 11.93], [58.75, 12.25], [58.7, 12.45]] },
    { name: 'bohus', kind: 'rail', via: [[57.735, 12.03], [57.8, 12.04], [57.87, 11.97], [58.07, 11.86], [58.35, 11.95], [58.47, 11.7], [58.6, 11.6], [58.7, 11.55], [58.81, 11.44], [58.94, 11.2]] },
    { name: 'kinne', kind: 'rail', via: [[58.08, 13.0], [58.26, 12.94], [58.48, 13.14], [58.49, 13.4], [58.7, 13.8], [58.86, 14.28]] },
    { name: 'vastkust', kind: 'rail', via: [[57.722, 12.1], [57.69, 12.25], [57.6, 12.25], [57.45, 12.12], [57.11, 12.27], [56.9, 12.5]] },
    { name: 'kust', kind: 'rail', via: [[57.69, 12.25], [57.665, 12.5], [57.67, 12.7], [57.7, 12.94], [57.61, 13.12], [57.53, 13.36], [57.45, 13.6], [57.36, 13.75]] },
    { name: 'e20', kind: 'road', via: [[57.69, 12.38], [57.89, 12.62], [58.02, 12.82], [58.38, 13.36], [58.51, 13.55], [58.68, 13.88], [58.97, 14.68], [59.1, 15.0]] },
    { name: 'e6', kind: 'road', via: [[56.98, 12.42], [57.45, 12.24], [57.69, 12.38], [57.87, 11.98], [58.1, 11.92], [58.33, 11.93], [58.52, 11.79], [58.72, 11.68], [58.87, 11.5], [59.0, 11.3], [59.12, 11.24], [59.35, 11.05]] },
    { name: 'r40', kind: 'road', via: [[57.69, 12.38], [57.7, 12.65], [57.74, 13.0], [57.79, 13.42], [57.76, 14.0], [57.62, 14.6], [57.6, 15.0]] },
    { name: 'r26', kind: 'road', via: [[57.79, 13.42], [58.0, 13.6], [58.2, 13.8], [58.37, 13.92], [58.6, 14.35], [58.8, 14.6]] },
  ],
  villages: [
    [57.72, 12.98, 11], [58.39, 13.83, 9], [58.4, 13.17, 6], [58.35, 11.98, 8], [57.93, 12.5, 6], [58.7, 13.85, 6], [58.18, 13.6, 6], [58.35, 12.35, 6], [58.94, 11.2, 6], [58.27, 11.5, 6], [58.06, 11.86, 5], [57.88, 11.62, 5], [58.08, 13.04, 4], [58.24, 13.0, 4],
    [58.7, 12.48, 4], [59.04, 12.66, 5], [58.5, 11.68, 4], [58.53, 11.42, 4], [58.14, 11.55, 6], [58.0, 11.56, 5], [58.28, 14.24, 5], [58.52, 14.48, 4], [57.79, 13.4, 5], [57.5, 12.7, 4], [57.51, 13.3, 4], [58.41, 13.42, 5], [58.71, 14.1, 4], [58.92, 12.0, 3], [58.98, 12.25, 3], [57.98, 13.7, 3], [58.42, 11.35, 5], [58.16, 13.95, 3], [57.9, 12.05, 4], [58.55, 13.72, 3], [57.6, 12.8, 3],
  ],
} satisfies Plan
export const ground = kept(() => survey<keyof typeof plan.spots>(plan as Plan<keyof typeof plan.spots>))

const near = new Map<string, number>()
/** How close the open sea is: 1 on the shore, 0 from about ten kilometres inland. The two lakes do not count. */
export const salt = known((x: number, z: number) => {
  if (x > -5) return 0
  const k = `${Math.round(x * 5)},${Math.round(z * 5)}`, was = near.get(k); if (was !== undefined) return was
  const { height } = ground(); let v = 0
  for (const [r, w] of [[0.35, 1], [0.7, 0.7], [1.15, 0.4], [1.6, 0.2]]) if (!v) for (let i = 0; i < 10; i++) if (height(x + r * Math.cos(i * 0.628), z + r * Math.sin(i * 0.628)) <= 0) { v = w; break }
  near.set(k, v); return v
})
/** The fields: 0 in the forest, 1 out on the plain of Vara and Skara. */
export const plain = (x: number, z: number, m: number) => (m > 175 || x < -3.2 || z > 2.2 ? 0 : 1)
/** Early summer. Rock by the sea, and on the plain one long field beside the other, each with its own idea of what to grow. */
export const june = (m: number, steep: number, wobble: number, x: number, z: number) => {
  const s = salt(x, z)
  if (s > 0.9 || (s > 0.3 && wobble < s * 0.8) || (s > 0 && steep > 0.7)) return pick(x * 1.6, z * 1.6, wobble, ['#d9a592', '#e3b5a2', '#cf9a8a', '#e8c2b0', '#b9b287'])
  if (plain(x, z, m)) {
    const u = x * 0.94 + z * 0.34, v = z * 0.94 - x * 0.34, row = Math.floor(v / 0.62), a = Math.sin(row * 12.9 + Math.floor((u + (row % 2) * 0.5) / 1.05) * 78.2) * 43758.5, k = a - Math.floor(a)
    return ['#9cc458', '#ecd64a', '#83b24e', '#d8c87c', '#b4d068', '#6fa24a', '#c9b579', '#a8cc5c'][Math.floor(k * 8)]
  }
  if (m > 215) return pick(x, z, wobble, ['#5b9150', '#669a52', '#528a4d', '#74a558'])
  return pick(x, z, wobble, ['#7dac54', '#93b95a', '#6fa350', '#a5c365', '#88b257'])
}
