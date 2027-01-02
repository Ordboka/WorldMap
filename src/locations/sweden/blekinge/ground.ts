// Blekinge: forest in the north, rivers that all run south, and a coast that comes apart into a thousand small islands. Everybody lives on the last few kilometres.
import { kept } from '@/engine/answers'
import { dice } from '@/engine/ease'
import { pick, survey, type Coord, type Plan } from '../land'
import border from './border.json'
import relief from './relief.json'
import water from './water.json'

const PER_KM = 0.33
/** A round pool, `r` units wide, for boats around something. */
const pool = (lat: number, lon: number, r: number, wide = 1): Coord[] => Array.from({ length: 18 }, (_, i) => [lat + (r * Math.sin(i * 0.349)) / PER_KM / 110.57, lon + (r * wide * Math.cos(i * 0.349)) / PER_KM / 61.8])
/** Where the submarine sits: on open water, so it is not one of the spots. */
export const ROCK: Coord = [56.062, 15.74]
/** The bridge of Sölvesborg goes over water as well. */
export const BRIDGE: Coord = [56.0253, 14.563]
const plan = {
  relief, border, water, perKm: PER_KM, rise: 3.6, rim: 21, squeeze: 0.62, turn: Math.PI / 2, center: [56.25, 15.21], bank: 0.09,
  spots: {
    // Karlskrona has a page of its own. Here it is a landmark, on a piece of ground that is large enough for the ropewalk of the celebration.
    karlskrona: [56.15, 15.56, 1.15, 0.1], emigrants: [56.147, 14.882, 0.78, 0.12],
    brunn: [56.196, 15.275, 1.1, 0.2], runestone: [56.217, 15.415, 0.8, 0.3], rock: [56.115, 14.685, 1.3, 0.16],
    utklippan: [55.955, 15.7, 0.16, 0.08], kristianopel: [56.256, 16.04, 0.34, 0.1],
  },
  dig: [pool(...ROCK, 1.3, 1.1), pool(56.117, 15.575, 1.15, 1.25), pool(55.955, 15.7, 0.5), pool(...BRIDGE, 0.95, 1.35), pool(56.119, 14.882, 0.72, 1.7)],
  routes: [
    { name: 'morrum', kind: 'river', via: [[56.6, 14.71], [56.5, 14.72], [56.42, 14.7], [56.34, 14.7], [56.27, 14.76], [56.22, 14.72], [56.185, 14.745], [56.15, 14.745], [56.12, 14.76]], wide: 0.17 },
    { name: 'ronneby', kind: 'river', via: [[56.6, 15.2], [56.46, 15.168], [56.407, 15.219], [56.33, 15.23], [56.267, 15.29], [56.22, 15.32], [56.19, 15.335], [56.175, 15.318], [56.163, 15.3]], wide: 0.14 },
    { name: 'lyckeby', kind: 'river', via: [[56.6, 15.6], [56.521, 15.592], [56.42, 15.6], [56.33, 15.65], [56.25, 15.69], [56.205, 15.68], [56.185, 15.7]], wide: 0.12 },
    { name: 'kustbana', kind: 'rail', via: [[56.192, 15.6], [56.205, 15.5], [56.222, 15.38], [56.228, 15.27], [56.235, 15.11], [56.195, 14.97], [56.19, 14.86], [56.2, 14.72], [56.145, 14.62], [56.06, 14.58], [56.09, 14.4], [56.08, 14.2]] },
    { name: 'emmaboda', kind: 'rail', via: [[56.192, 15.6], [56.225, 15.63], [56.3, 15.6], [56.42, 15.545], [56.52, 15.53], [56.6, 15.54]] },
    { name: 'e22', kind: 'road', via: [[56.03, 14.2], [56.07, 14.45], [56.085, 14.58], [56.16, 14.64], [56.215, 14.8], [56.212, 14.95], [56.205, 15.12], [56.24, 15.29], [56.24, 15.42], [56.222, 15.52], [56.215, 15.67], [56.205, 15.84], [56.27, 15.96], [56.38, 16.03], [56.5, 16.12]] },
    { name: 'r27', kind: 'road', via: [[56.24, 15.29], [56.3, 15.2], [56.38, 15.13], [56.47, 15.03], [56.58, 14.97]] },
    { name: 'r29', kind: 'road', via: [[56.215, 14.8], [56.29, 14.83], [56.38, 14.86], [56.48, 14.88], [56.58, 14.9]] },
    { name: 'r28', kind: 'road', via: [[56.222, 15.52], [56.3, 15.47], [56.4, 15.41], [56.5, 15.42], [56.58, 15.5]] },
    { name: 'r15', kind: 'road', via: [[56.085, 14.58], [56.18, 14.55], [56.275, 14.53], [56.36, 14.45], [56.45, 14.3]] },
  ],
  villages: [
    [56.178, 15.59, 9], [56.2, 15.56, 6], [56.165, 15.5, 5], [56.2, 15.65, 6], [56.17, 14.865, 12], [56.19, 14.89, 5], [56.05, 14.58, 9], [56.275, 14.53, 8], [56.212, 15.29, 8], [56.25, 15.27, 5], [56.19, 14.76, 5], [56.26, 14.78, 5], [56.235, 15.1, 5], [56.19, 14.98, 3],
    [56.26, 15.61, 5], [56.2, 15.52, 4], [56.19, 15.84, 5], [56.09, 15.83, 4], [56.31, 15.15, 4], [56.37, 15.12, 4], [56.43, 15.37, 4], [56.42, 15.53, 4], [56.28, 15.5, 4], [56.35, 14.58, 5], [56.23, 14.53, 4], [56.05, 14.66, 4], [56.02, 14.71, 5], [56.12, 14.62, 4],
    [56.11, 15.65, 4], [56.12, 15.44, 3], [56.15, 15.2, 3], [56.17, 15.05, 3], [56.28, 14.98, 3], [56.33, 14.8, 3], [56.33, 15.35, 3], [56.35, 15.75, 3], [56.28, 15.85, 3], [56.25, 16.02, 2], [56.15, 14.6, 3], [56.4, 15.7, 2], [56.4, 14.72, 2], [56.19, 15.4, 3],
  ],
} satisfies Plan
export const ground = kept(() => survey<keyof typeof plan.spots>(plan as Plan<keyof typeof plan.spots>))
export const ISLE = { r: plan.rim, squeeze: plan.squeeze, turn: plan.turn }

const STEP = 0.2, start = (v: number, row: number) => { let k = Math.floor(v / STEP); for (let i = 0; i < 5 && dice(k, row) >= 0.32; i++) k--; return k }
/** Fields where the sea once was: along the coast, and all over the flat corner in the south-west. */
export const farmed = (x: number, z: number, m: number) => m < 62 && Math.sin(x * 1.2 + 1.7 * Math.sin(z * 0.8)) + Math.sin(z * 1.5 - x * 0.5) > (x < -10 && z > 0 ? -1.5 : 0.1)
/** Beech and oak near the sea, spruce and pine up in the north. */
export const leafy = (x: number, z: number, m: number) => m < 88 + 14 * Math.sin(x * 0.9) + 10 * Math.sin(z * 1.7 + x)
/** Wood anemones: white floors under the beeches, for the two weeks before the leaves close. */
export const anemones = (x: number, z: number) => Math.sin(x * 1.9 + 2 * Math.sin(z * 1.3)) + Math.sin(z * 2.3 - x * 0.7) > 1.15
/** The first days of May. The beech came out this week, and the oak is still thinking about it. */
export const may = (m: number, _steep: number, wobble: number, x: number, z: number) => {
  if (farmed(x, z, m)) { const band = Math.floor(z / (STEP * 3)), k = dice(start(x, band * 7 + 1) * 3 + 1, band * 5 + 2); return k < 0.34 ? '#9ccb62' : k < 0.56 ? '#7fb850' : k < 0.7 ? '#bf9d78' : k < 0.86 ? '#b8d982' : '#d9c79a' }
  if (!leafy(x, z, m)) return pick(x, z, wobble, ['#6f9d58', '#7aa75c', '#64934f', '#86ae62'])
  if (anemones(x, z) && wobble > 0.25) return wobble > 0.62 ? '#f1f4e8' : '#d9e6c4'
  return pick(x, z, wobble, ['#95c55a', '#a5cf66', '#88bb54', '#b2d676'])
}
