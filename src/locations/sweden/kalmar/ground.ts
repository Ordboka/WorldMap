// Kalmar: deep forest in the west, a coast of a thousand rocks, a sound, and then Öland, which is long, thin and flat as a table.
import { dice } from '@/engine/ease'
import { kept } from '@/engine/answers'
import { pick, survey, type Plan } from '../land'
import border from './border.json'
import relief from './relief.json'
import water from './water.json'

const plan = {
  relief, border, water, perKm: 0.175, rise: 2.2, rim: 20.5, squeeze: 0.67, turn: -0.16, center: [57.12, 16.3], bank: 0.09,
  spots: {
    kalmar: [56.65, 16.32, 0.85, 0.12], mills: [56.765, 16.665, 1.1], birds: [56.225, 16.42, 0.92, 0.12], tip: [56.165, 16.385, 0.42, 0.11], south: [56.29, 16.45, 0.5, 0.12], stone: [57.25, 16.8, 0.85, 0.1], thermo: [57.385, 15.79, 1.15], carver: [57.275, 16.41, 1.05],
    borgholm: [56.875, 16.655, 0.36], fort: [56.35, 16.495, 0.76], wels: [57.2, 16.2, 0.8], erik: [57.36, 17.09, 0.2, 0.1],
  },
  routes: [
    { name: 'eman', kind: 'river', via: [[57.567, 15.11], [57.545, 15.35], [57.47, 15.55], [57.33, 15.68], [57.26, 15.9], [57.17, 16.02], [57.14, 16.25], [57.14, 16.5]], wide: 0.15 },
    { name: 'kustkust', kind: 'rail', via: [[56.675, 16.35], [56.72, 16.15], [56.745, 15.91], [56.63, 15.54], [56.68, 15.2], [56.85, 14.8]] },
    { name: 'stanga', kind: 'rail', via: [[56.735, 16.335], [56.85, 16.3], [56.98, 16.33], [57.09, 16.18], [57.21, 16.03], [57.33, 15.93], [57.49, 15.85], [57.665, 15.86], [57.83, 15.75], [57.99, 15.63], [58.35, 15.62]] },
    { name: 'tjust', kind: 'rail', via: [[57.755, 16.6], [57.89, 16.42], [58.05, 16.2], [58.2, 16.02], [58.4, 15.95]] },
    { name: 'narrow', kind: 'rail', via: [[57.72, 16.55], [57.7, 16.33], [57.6, 16.15], [57.53, 16.02], [57.49, 15.88]], wide: 0.11 },
    { name: 'e22', kind: 'road', via: [[56.15, 15.6], [56.2, 15.95], [56.39, 16.06], [56.6, 16.2], [56.7, 16.31], [56.87, 16.36], [57.04, 16.42], [57.25, 16.32], [57.45, 16.45], [57.72, 16.47], [57.9, 16.36], [58.05, 16.5], [58.3, 16.5]] },
    { name: 'bridge', kind: 'road', via: [[56.7, 16.31], [56.69, 16.36], [56.683, 16.4], [56.672, 16.45], [56.665, 16.5], [56.66, 16.535]], over: true },
    { name: 'r136', kind: 'road', via: [[56.3, 16.43], [56.42, 16.41], [56.55, 16.45], [56.66, 16.535], [56.77, 16.58], [56.88, 16.7], [57.04, 16.86], [57.18, 16.98], [57.33, 17.04]] },
    { name: 'r47', kind: 'road', via: [[57.25, 16.32], [57.27, 16.1], [57.33, 15.95], [57.44, 15.82], [57.44, 15.6], [57.4, 15.2]] },
  ],
  villages: [
    [56.68, 16.33, 11], [56.72, 16.38, 5], [56.745, 15.91, 7], [56.63, 15.54, 5], [56.4, 16.0, 4], [56.5, 16.15, 4], [56.98, 16.33, 4], [57.04, 16.43, 5], [57.29, 16.46, 7], [57.21, 16.05, 4], [57.49, 15.8, 6], [57.42, 15.86, 4], [57.67, 15.84, 7], [57.75, 16.62, 8], [57.9, 16.42, 5], [57.7, 16.32, 3], [57.16, 15.9, 3], [57.3, 15.57, 4], [56.85, 16.1, 3], [56.95, 16.0, 3], [57.42, 16.6, 3], [57.6, 16.45, 3], [57.98, 16.5, 3], [57.95, 15.9, 3], [57.55, 15.55, 3], [57.4, 16.2, 3], [56.3, 15.9, 3], [57.8, 16.1, 3],
    [56.66, 16.5, 4], [56.52, 16.4, 4], [56.88, 16.67, 6], [57.04, 16.87, 3], [57.17, 17.02, 3], [57.33, 17.03, 3], [56.64, 16.68, 2], [56.42, 16.58, 2], [57.25, 17.05, 2],
  ],
} satisfies Plan
export const ground = kept(() => {
  const made = survey<keyof typeof plan.spots>(plan as Plan<keyof typeof plan.spots>)
  // The bridge has a hump at the end near Kalmar, high enough for ships.
  const { pts } = made.way('bridge'), wet = pts.flatMap((p, i) => (p.bridge ? [i] : [])), top = wet[0] + (wet.at(-1)! - wet[0]) * 0.36
  for (const i of wet) pts[i].y += 0.24 * Math.exp(-(((i - top) / 2.7) ** 2)) * Math.min(1, (i - wet[0]) / 3)
  return made
})
export const ISLE = { r: plan.rim, squeeze: plan.squeeze, turn: plan.turn }
/** The camera looks in from the south-east, over Öland, on every screen. What faces it is turned this much. */
export const YAW = 50, FACE = (YAW * Math.PI) / 180

/** East of the sound. */
const SOUND: [number, number][] = [[55.9, 16.2], [56.2, 16.25], [56.5, 16.3], [56.68, 16.43], [56.9, 16.55], [57.15, 16.7], [57.45, 16.97], [58.4, 17.6]]
let line: [number, number][] | undefined
export const oland = (x: number, z: number) => {
  line ??= SOUND.map(([a, b]) => ground().at(a, b) as [number, number])
  const i = Math.min(line.length - 2, Math.max(0, line.findIndex(([, v]) => v < z) - 1)), [ax, az] = line[i], [bx, bz] = line[i + 1]
  return x > ax + ((bx - ax) * (z - az)) / (bz - az || 1)
}
/** The bare plain in the south of Öland, where the soil is thinner than a doormat. */
export const alvar = (x: number, z: number) => { const g = ground(), [ax, az] = g.at(56.3, 16.5), [bx, bz] = g.at(56.66, 16.6), k = Math.min(1, Math.max(0, ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / ((bx - ax) ** 2 + (bz - az) ** 2))); return Math.hypot(x - ax - k * (bx - ax), z - az - k * (bz - az)) < 0.75 + 0.12 * Math.sin(z * 3) }
const STEP = 0.2, start = (v: number, row: number) => { let k = Math.floor(v / STEP); for (let i = 0; i < 5 && dice(k, row) >= 0.3; i++) k--; return k }
/** Fields along both sides of the sound; behind them it is forest all the way. */
export const farmed = (x: number, z: number, m: number) => oland(x, z) ? !alvar(x, z) && Math.sin(x * 1.3 + z * 0.8) > -0.75 : m < 38 + 16 * Math.sin(z * 1.3) || (m < 130 && Math.sin(x * 1.9 + 1.3 * Math.sin(z * 1.1)) + Math.sin(z * 1.7 - x * 0.6) > 1.25)
/** The first days of October: stubble, winter wheat coming up, rust on the plain and copper in the oaks. */
export const october = (m: number, _steep: number, wobble: number, x: number, z: number) => {
  if (alvar(x, z)) return pick(x * 1.6, z * 1.6, wobble, ['#cdbf98', '#b98d5e', '#d9cfae', '#a8744c', '#c4a878'])
  if (farmed(x, z, m)) { const band = Math.floor(z / (STEP * 3)), k = dice(start(x, band * 7 + 1) * 3 + 1, band * 5 + 2); return k < 0.28 ? '#e3c169' : k < 0.5 ? '#86ad4f' : k < 0.66 ? '#a9794f' : k < 0.8 ? '#d3b45e' : k < 0.9 ? '#6f9c48' : '#c9853c' }
  return pick(x, z, 0.5 + (wobble - 0.5) * 0.5, ['#6c7f42', '#8a7a3f', '#5f7a45', '#a07a3c', '#667d44'])
}
