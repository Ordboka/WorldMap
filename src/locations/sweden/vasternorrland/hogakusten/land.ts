// The real ground of the High Coast: heights from the map, hills laid on six times as high as they are wide, and the narrow sounds opened enough for a boat.
import * as T from 'three'
import { dice, lerp, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { readRelief, type ReliefData } from '@/engine/relief'
import { network } from '@/locations/norway/finnmark/alta/ways'
import { pick, surface } from '../../land'
import data from './relief.json'

/** The island's edge, and which bearing is away from the camera: you come from the open sea in the south-east. */
export const R = 18.6, AWAY = 325, RISE = 6.2
const LOOK = { perKm: 0.9, rise: RISE, rim: R - 0.05, center: [63.0326, 18.5157] as [number, number], away: AWAY, bank: 0.075, slope: 1.1, soft: 1 }
const raw = readRelief(data as ReliefData, LOOK)
export const at = raw.at

export interface Site { x: number; z: number; r: number; y: number; soft?: number }
/** How far from a line of points. */
const off = (line: P2[], x: number, z: number) => { let d = Infinity; for (let i = 1; i < line.length; i++) { const [ax, az] = line[i - 1], ux = line[i][0] - ax, uz = line[i][1] - az, k = Math.min(1, Math.max(0, ((x - ax) * ux + (z - az) * uz) / (ux * ux + uz * uz || 1))); d = Math.min(d, Math.hypot(x - ax - ux * k, z - az - uz * k)) } return d }
/** Water that the squares of the relief are too coarse for: the sound between the two Ulvö islands, and the harbour of Trysunda. */
const DIG: { line: P2[]; half: number }[] = [
  { half: 0.2, line: ([[63.0095, 18.622], [63.0155, 18.638], [63.0195, 18.65], [63.0215, 18.662], [63.0245, 18.68]] as P2[]).map(([a, b]) => at(a, b)) },
  { half: 0.2, line: ([[63.1325, 18.783], [63.1355, 18.7885], [63.1368, 18.79]] as P2[]).map(([a, b]) => at(a, b)) },
]
/** July: dark spruce, light meadows down in the valleys, and red granite wherever the sea once washed the soil away. */
const summer = (m: number, steep: number, wobble: number, x: number, z: number, y: number) => {
  if (y < 0.13 && (m < 25 || Math.hypot(x, z) < R - 1.3)) return pick(x, z, wobble, ['#d39a83', '#c98872', '#dcae97'])
  if (steep > 1.15) return pick(x, z, wobble, ['#b9614b', '#c7745b', '#a75240', '#cf8168'])
  if (m > 150 && steep > 0.62) return pick(x, z, wobble, ['#c27f66', '#b76c54', '#8b9058', '#cb8d74'])
  if (m > 90) return pick(x, z, wobble, ['#5d8a49', '#6c9750', '#547f45', '#7a9c55'])
  if (m < 42 && steep < 0.4) return pick(x, z, wobble, ['#9cc65a', '#b4d068', '#86b451', '#c9d678'])
  return pick(x, z, wobble, ['#6d9c50', '#5f8e4a', '#7fab58'])
}

export function makeLand(kit: Kit, root: T.Object3D, sites: Site[], roads: (net: ReturnType<typeof network>) => void) {
  const before = (y: number, x: number, z: number) => {
    for (const { line, half } of DIG) { const d = off(line, x, z); if (d < half + 0.18) y = lerp(-0.3, y, ramp(d, half - 0.02, half + 0.18)) }
    for (const s of sites) { const m = 1 - ramp(Math.hypot(x - s.x, z - s.z), s.r, s.r + (s.soft ?? 0.5)); if (m > 0) y = lerp(y, s.y, m) }
    return y
  }
  const flat = readRelief(data as ReliefData, { ...LOOK, shape: before }), net = network(flat.height, () => false, 0.13)
  roads(net)
  const land = readRelief(data as ReliefData, { ...LOOK, shape: (y, x, z) => { const b = before(y, x, z); return b > 0 ? net.bed(b, x, z) : b } })
  const mesh = land.build(kit, root, (m, steep, wobble, x, z) => summer(m, steep, wobble, x, z, land.height(x, z)), 0.17)
  const height = surface(mesh.geometry, land.height); net.settle(height)
  /** The highest and the lowest ground under a rectangle. */
  const under = (x: number, z: number, w: number, d: number, turn: number) => { const hs = [-1, -0.5, 0, 0.5, 1].flatMap((a) => [-1, -0.5, 0, 0.5, 1].map((b) => { const u = (a * w) / 2, v = (b * d) / 2; return height(x + u * Math.cos(turn) + v * Math.sin(turn), z - u * Math.sin(turn) + v * Math.cos(turn)) })); return [Math.max(...hs), Math.min(...hs)] }
  return { ...land, height, under, free: net.free, net }
}
export type Land = ReturnType<typeof makeLand>

/** Few triangles, because there are very many of them: a spruce in three storeys, and a pine with its red stem. `i` picks the green. */
const storey = [0.27, 0.2, 0.13].map((r, k) => new T.ConeGeometry(r, 0.44 - k * 0.05, 6, 1, true).translate(0, 0.32 + k * 0.25, 0)), tuft = new T.IcosahedronGeometry(1, 0)
export function spruce(kit: Kit, p: T.Object3D, x: number, z: number, h: number, y: number, i: number) {
  const g = kit.group(p, x, y, z); g.scale.set(h * 0.82, h, h * 0.82); g.rotation.y = dice(x, z) * 6; const c = ['#1f4f3a', '#255a41', '#1b4634', '#2d6446'][i % 4]
  kit.disk(g, '#5e4434', 0.035, 0.16, 0, 0, 0, 0.035, 4); for (const s of storey) kit.mesh(g, s, c); return g
}
export function pine(kit: Kit, p: T.Object3D, x: number, z: number, h: number, y: number, i: number) {
  const g = kit.group(p, x, y, z); g.scale.setScalar(h); g.rotation.set(0, dice(z, x) * 6, 0.1 * (dice(i, 2) - 0.5)); kit.disk(g, '#b0674a', 0.036, 0.62, 0, 0, 0, 0.024, 5)
  for (const [u, v, w, r] of [[0, 0.74, 0, 0.18], [0.14, 0.58, 0.04, 0.13], [-0.13, 0.62, -0.05, 0.13]]) { const m = kit.mesh(g, tuft, ['#3f7a4a', '#4a8550', '#37704a'][(i + (r > 0.15 ? 0 : 1)) % 3], u, v, w); m.scale.set(r, r * 0.6, r) }
  return g
}
