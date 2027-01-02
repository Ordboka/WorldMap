// Stockholms län: a lake with islands in the west, forest and fields in the middle, and a sea with even more islands in the east.
import { kept } from '@/engine/answers'
import { dice } from '@/engine/ease'
import { pick, survey, type Coord, type Plan } from '../land'
import border from './border.json'
import relief from './relief.json'
import water from './water.json'

const PER_KM = 0.225
/** A round pool, `r` units wide, for boats around something. */
const pool = (lat: number, lon: number, r: number, wide = 1): Coord[] => Array.from({ length: 18 }, (_, i) => [lat + (r * Math.sin(i * 0.349)) / PER_KM / 110.57, lon + (r * wide * Math.cos(i * 0.349)) / PER_KM / 56.6])
/** A narrow water, 0.44 units from shore to shore. */
const sound = (...way: Coord[]): Coord[] => { const side = (s: number) => way.map(([a, b], i): Coord => { const [c, d] = way[Math.max(0, i - 1)], [e, f] = way[Math.min(way.length - 1, i + 1)], x = (f - d) * 56.6, y = (e - c) * 110.57, l = Math.hypot(x, y); return [a + (s * 0.22 * x) / l / PER_KM / 110.57, b - (s * 0.22 * y) / l / PER_KM / 56.6] }); return [...side(1), ...side(-1).reverse()] }
/** The centre of the city, on its islands: much bigger than on a real map, or nobody would see that it stands in water. */
export const CITY: Coord = [59.325, 18.07]
/** From the bar on Utö to Sandhamn: over land and through the water, as four friends went in 2002. */
export const COURSE: Coord[] = [[58.962, 18.32], [59.0, 18.42], [59.05, 18.475], [59.1, 18.53], [59.15, 18.64], [59.2, 18.72], [59.24, 18.77], [59.272, 18.85], [59.285, 18.905]]
const plan = {
  relief, border, water, perKm: PER_KM, rise: 2.4, rim: 19, center: [59.435, 18.22], skip: [0], // the shore of Mälaren is in the relief, with its islands (scripts/bake-shore.mjs)
  spots: {
    norrmalm: [59.374, 18.075, 0.76, 0.12], soder: [59.262, 18.085, 0.62, 0.13],
    theatre: [59.325, 17.86, 0.85], birka: [59.34, 17.55, 0.72, 0.12], vaxholm: [59.42, 18.4, 0.44, 0.07], boats: [59.47, 18.93, 0.42, 0.1],
    crayfish: [59.235, 18.5, 0.75, 0.12], swimrun: [58.955, 18.3, 0.5, 0.12], sandhamn: [59.287, 18.93, 0.4, 0.1], jarlabanke: [59.53, 18.1, 0.75], mail: [60.1, 18.8, 0.6, 0.12],
    sigtuna: [59.617, 17.74, 0.62], ytterby: [59.488, 18.36, 0.56, 0.12],
  },
  dig: [
    [[59.342, 17.97], [59.347, 18.08], [59.35, 18.2], [59.36, 18.3], [59.33, 18.3], [59.301, 18.19], [59.289, 18.08], [59.294, 17.97]],
    // The narrow sounds south of Ekerö, where the steamers go from the city to the big lake. The map is too coarse to have them.
    sound([59.3143, 17.9722], [59.2894, 17.9251], [59.2701, 17.8662], [59.2608, 17.8308], [59.26, 17.7876]), sound([59.262, 17.756], [59.2661, 17.701], [59.2801, 17.662], [59.2902, 17.615]),
    pool(59.42, 18.4, 0.95, 1.15), pool(59.33, 17.55, 1.25), pool(59.47, 18.93, 1.15, 1.2), pool(59.287, 18.93, 0.75),
  ],
  routes: [
    { name: 'south', kind: 'rail', via: [[59.265, 18.0], [59.2, 17.93], [59.165, 17.66], [59.08, 17.5], [59.02, 17.25], [58.98, 16.7]] },
    { name: 'north', kind: 'rail', via: [[59.385, 17.985], [59.44, 17.94], [59.62, 17.86], [59.72, 17.8], [59.86, 17.65], [60.1, 17.7], [60.35, 17.6]] },
    { name: 'nynas', kind: 'rail', via: [[59.224, 18.11], [59.17, 18.14], [59.05, 18.05], [58.91, 17.95]] },
    { name: 'roslag', kind: 'rail', via: [[59.412, 18.075], [59.45, 18.06], [59.545, 18.0], [59.6, 18.14], [59.66, 18.27]] },
    { name: 'e18', kind: 'road', via: [[59.41, 18.12], [59.48, 18.2], [59.62, 18.32], [59.74, 18.6], [59.75, 18.84], [59.72, 19.05]] },
    { name: 'r76', kind: 'road', via: [[59.75, 18.66], [59.88, 18.68], [60.02, 18.66], [60.12, 18.55], [60.2, 18.3], [60.3, 18.1]] },
    { name: 'e4', kind: 'road', via: [[59.43, 18.0], [59.545, 17.95], [59.64, 17.925], [59.78, 17.8], [59.93, 17.75], [60.1, 17.79], [60.35, 17.7]] },
    { name: 'e20', kind: 'road', via: [[59.285, 17.98], [59.24, 17.85], [59.2, 17.6], [59.27, 17.3], [59.33, 17.05], [59.36, 16.7]] },
    { name: 'r222', kind: 'road', via: [[59.28, 18.2], [59.305, 18.32], [59.32, 18.45], [59.3, 18.6], [59.29, 18.69]] },
  ],
  villages: [
    [59.76, 18.7, 10], [58.91, 17.96, 7], [59.18, 17.62, 9], [59.62, 17.86, 5], [59.615, 17.72, 7], [59.42, 18.32, 6], [59.2, 18.22, 5], [59.17, 18.12, 5], [59.2, 17.88, 4], [59.48, 17.75, 5], [59.46, 18.12, 4], [59.54, 18.0, 5], [59.66, 18.29, 4], [59.46, 17.95, 3],
    [60.03, 18.6, 4], [59.95, 18.82, 4], [59.88, 18.45, 3], [59.7, 18.5, 3], [59.82, 18.95, 4], [59.62, 18.8, 4], [59.52, 18.62, 4], [59.42, 18.92, 5], [59.44, 18.62, 4], [59.3, 18.45, 5], [59.27, 18.7, 4], [59.13, 18.4, 4], [59.05, 18.42, 4], [59.2, 18.78, 3], [59.1, 17.55, 4], [59.02, 17.75, 3], [59.0, 18.05, 3], [59.38, 17.66, 4], [59.29, 17.72, 4], [59.4, 17.5, 3], [58.96, 18.36, 3], [59.67, 18.05, 3], [59.78, 18.25, 3], [58.98, 17.45, 2], [59.56, 18.3, 3],
  ],
} satisfies Plan
export const ground = kept(() => survey<keyof typeof plan.spots>(plan as Plan<keyof typeof plan.spots>))

/** How far out at sea: 0 along the coast, 1 where the last bare rocks are. The coast runs from the south-west to the north-east. */
export const outer = (x: number, z: number) => Math.min(1, Math.max(0, ((x - 1.6) * 0.8 + (z - 2) * 0.6 - 0.6) / 5.5))
/** Late August: the corn is ripe, the heather is out, and far from land there is only granite. */
export const august = (m: number, steep: number, wobble: number, x: number, z: number) => {
  const far = outer(x, z)
  if (far > 0.85 || (far > 0.42 && wobble < far - 0.2)) return pick(x, z, wobble, ['#c2aa9b', '#b7a79c', '#cbb5a3', '#aaa098'])
  if (far > 0.1) return pick(x, z, wobble, ['#6f9a58', '#7aa35c', '#86a565', '#648f54', '#9aa86c'])
  if (m > 42) return pick(x, z, wobble, ['#558a4e', '#5f9450', '#4f8249', '#6a9a54'])
  // Fields are square, and lie together.
  const a = Math.floor(x * 1.9 + 0.5 * Math.sin(z)), b = Math.floor(z * 1.9 + 0.5 * Math.sin(x)), corn = 0.5 + 0.3 * Math.sin(x * 0.7 + 1.2) * Math.sin(z * 0.6) + 0.3 * (dice(a, b) - 0.5)
  if (corn > 0.62 && m > 7) return ['#dfc263', '#d6b95a', '#e4cc74'][Math.floor(dice(b, a) * 3)]
  return pick(x, z, wobble * 0.4 + 0.3, ['#7ba850', '#86b057', '#91b65c', '#76a24f'])
}
