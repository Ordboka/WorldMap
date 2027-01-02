// The real ground around Abisko, measured from the lake: Torneträsk is the sea of this map, so relief.json holds metres above the lake (341 above the sea).
import * as T from 'three'
import { dice, lerp, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import { readRelief, type ReliefData } from '@/engine/relief'
import { network } from '@/locations/norway/finnmark/alta/ways'
import { pick, surface } from '../../land'
import data from './relief.json'

/** The island's edge, and which bearing is away from the camera: you look from the lake towards Lapporten. */
export const R = 16.3, AWAY = 165
const LOOK = { perKm: 1.6, rise: 3.5, rim: R - 0.05, center: [68.318, 18.87] as [number, number], away: AWAY, bank: 0.1, slope: 1.2, soft: 1 }

interface River { name: string; pts: { x: number; z: number; y: number; half: number; dx: number; dz: number }[]; line: P2[]; wide: number }
/** Ábeskoeatnu and what runs into it, from the rim or the mountains to the lake. `deep` is how far the canyon is cut down at the end. */
const RIVERS: { name: string; wide: number; line: P2[] }[] = [
  { name: 'eatnu', wide: 0.2, line: [[16.6, 0.55], [15.6, 0.95], [14, 1.45], [12, 2.15], [10.2, 1.95], [8.7, 2.4], [7.5, 3.2], [6.85, 4.1], [6.2, 5.0], [5.65, 5.9], [5.4, 7], [5.2, 7.7], [4.75, 8.3], [4.2, 8.75], [3.6, 9.2], [3.05, 9.75]] },
  { name: 'nisson', wide: 0.06, line: [[3.05, -11.4], [3.2, -8], [3.15, -5], [3.4, -2.2], [3.95, 0], [4.6, 1.3], [5.7, 2.5], [6.4, 3.4], [6.85, 4.1]] },
  { name: 'ballin', wide: 0.06, line: [[10.5, -9.8], [10.1, -7.5], [9.5, -5], [9.2, -2.2], [8.35, -0.4], [8.1, 1], [8.45, 1.9], [8.7, 2.4]] },
  { name: 'miellet', wide: 0.06, line: [[-2.75, -6.6], [-2.7, -5], [-3.8, -3.9], [-3.35, -2.4], [-3.15, -0.8], [-4.1, 1], [-5.6, 1.85], [-6.6, 2.3], [-6.7, 3.6], [-6.1, 4.6], [-5.9, 5.9], [-5.9, 6.6]] },
]
export interface Site { x: number; z: number; r: number; y: number; soft?: number }
/** How far from a line of points, and the nearest of them. */
const close = <P extends { x: number; z: number }>(pts: P[], x: number, z: number): [number, P] => { let d = Infinity, p = pts[0]; for (const q of pts) { const e = (q.x - x) ** 2 + (q.z - z) ** 2; if (e < d) { d = e; p = q } } return [Math.sqrt(d), p] }

/** September: gold in the birch forest, rust on the heath, grey rock, and the first snow on the tops. Metres above the lake. */
const autumn = (m: number, steep: number, wobble: number, x: number, z: number, y: number) => {
  if (y < 0.075) return pick(x, z, wobble, ['#a8a294', '#9b9688', '#b3ad9d'])
  if (m > 985 + 25 * wobble + 70 * Math.sin(x * 2.1) * Math.sin(z * 1.7) && steep < 2.1) return pick(x, z, wobble, ['#f6f9fb', '#eaf0f5', '#fbfdfe'])
  if (m > 860 + 60 * wobble && steep < 0.9) return pick(x, z, wobble, ['#dfe6ea', '#cfd6da'])
  if (steep > 1.35) return pick(x, z, wobble, ['#77757a', '#68676d', '#85828a'])
  if (m > 720) return pick(x, z, wobble, ['#8f8a86', '#7f7b7a', '#9a9288'])
  if (m > 520) return pick(x, z, wobble, ['#8c7f62', '#9a7c55', '#7f8064', '#8a8478'])
  if (m > 330) return pick(x, z, wobble, ['#a8603a', '#b87a3c', '#8f8a4c', '#a34f36', '#b98b45'])
  return pick(x, z, wobble, ['#b08a3c', '#93924a', '#c29a42', '#a0713a', '#858c4b'])
}

export function makeLand(kit: Kit, root: T.Object3D, sites: Site[], roads: (net: ReturnType<typeof network>) => void) {
  const raw = readRelief(data as ReliefData, LOOK)
  const rivers = RIVERS.map(({ name, wide, line }): River => {
    const c = new T.CatmullRomCurve3(line.map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal'), n = Math.round(c.getLength() / 0.08)
    let low = Infinity
    const pts = Array.from({ length: n + 1 }, (_, i) => { const v = c.getPointAt(i / n), d = c.getTangentAt(i / n); low = Math.min(low, Math.max(0.015, raw.height(Math.abs(v.x) > R - 0.6 ? v.x * 0.96 : v.x, v.z) - 0.06)); return { x: v.x, z: v.z, y: low, half: wide / 2, dx: d.x, dz: d.z } })
    // The canyon: the last stretch before the lake runs deep between walls of slate and dolomite.
    if (name === 'eatnu') for (const p of pts) p.y = Math.max(0.015, lerp(p.y, Math.min(p.y, 0.05), ramp(p.z, 5.4, 7.6)))
    for (let k = 0; k < 6; k++) pts.forEach((p, i) => { if (i && i < n) p.y = (pts[i - 1].y + p.y + pts[i + 1].y) / 3 })
    return { name, pts, line, wide }
  })
  // A stream ends at the height of the one it runs into.
  for (const r of rivers.slice(1, 3)) { const end = close(rivers[0].pts, ...r.line.at(-1)!)[1].y, last = r.pts.at(-1)!.y; r.pts.forEach((p, i) => (p.y = Math.max(end, p.y + (end - last) * ramp(i / r.pts.length, 0.75, 1)))) }
  const nearest = (x: number, z: number) => rivers.map((r) => close(r.pts, x, z)).reduce((a, b) => (b[0] - b[1].half < a[0] - a[1].half ? b : a))
  const canyon = (x: number, z: number) => ramp(z, 4.6, 6.2) * (x > 3.6 && x < 7 ? 1 : 0)
  const before = (y: number, x: number, z: number) => {
    // The banks of the canyon are a little higher than they are, or nobody would see how deep it goes.
    const [d] = close(rivers[0].pts, x, z), c = canyon(x, z); if (c && d < 1.2 && y > 0.05) y += 0.16 * c * (1 - ramp(d, 0.5, 1.2)) * ramp(8.9 - z, 0, 1.2)
    for (const s of sites) { const m = 1 - ramp(Math.hypot(x - s.x, z - s.z), s.r, s.r + (s.soft ?? 0.5)); if (m > 0) y = lerp(y, s.y, m) }
    return y
  }
  const carve = (y: number, x: number, z: number) => { const [d, p] = nearest(x, z), edge = canyon(x, z) ? 0.14 : 0.2; return y > 0 && d < p.half + edge ? lerp(Math.min(y, p.y - 0.07), Math.max(y, p.y + 0.02), ramp(d, p.half * 0.9, p.half + edge)) : y }
  const flat = readRelief(data as ReliefData, { ...LOOK, shape: before }), net = network(flat.height, (x, z) => { const [d, p] = nearest(x, z); return d < p.half + 0.2 }, 0.13)
  roads(net)
  const land = readRelief(data as ReliefData, { ...LOOK, shape: (y, x, z) => carve(net.bed(before(y, x, z), x, z), x, z) })
  const mesh = land.build(kit, root, (m, steep, wobble, x, z) => { const [d, p] = nearest(x, z); return canyon(x, z) && d < p.half + 0.24 && steep > 0.5 ? pick(x, z, wobble, ['#5d5b61', '#c3b9a6', '#6b686c', '#b3a896']) : autumn(m, steep, wobble, x, z, land.height(x, z)) }, 0.17)
  const height = surface(mesh.geometry, land.height); net.settle(height)
  const flow = kit.water('#2b6f8c', '#8cc3cf')
  for (const { pts } of rivers) {
    const pos: number[] = [], ix: number[] = []
    pts.forEach((p, i) => { const h = p.half + 0.035; for (const s of [-1, 1]) pos.push(p.x - s * p.dz * h, p.y, p.z + s * p.dx * h); if (i && Math.hypot(p.x, p.z) < R - 0.03 && (land.height(p.x, p.z) > -0.12 || p.y > 0.05)) { const k = (i - 1) * 2; ix.push(k, k + 1, k + 2, k + 1, k + 3, k + 2) } })
    const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setIndex(ix); g.computeVertexNormals(); kit.mesh(root, g, flow)
  }
  /** The highest and the lowest ground under a rectangle. */
  const under = (x: number, z: number, w: number, d: number, turn: number) => { const hs = [-1, -0.5, 0, 0.5, 1].flatMap((a) => [-1, -0.5, 0, 0.5, 1].map((b) => { const u = (a * w) / 2, v = (b * d) / 2; return height(x + u * Math.cos(turn) + v * Math.sin(turn), z - u * Math.sin(turn) + v * Math.cos(turn)) })); return [Math.max(...hs), Math.min(...hs)] }
  return { ...land, height, under, free: net.free, /** Units to the bank of the nearest river. */ wet: (x: number, z: number) => { const [d, p] = nearest(x, z); return d - p.half } }
}
export type Land = ReturnType<typeof makeLand>
/** Where the rivers come in over the rim, for the grey land. */
export const INFLOW = [{ line: RIVERS[0].line.slice(0, 3).reverse(), width: 0.3 }]

/** A mountain birch in September: white, bent and gold. Few triangles, because there are many of them. */
const crown = new T.IcosahedronGeometry(1, 1), GOLD = ['#e2a92c', '#d98a24', '#efc244', '#c9682a', '#b9a83a', '#e6b437']
export function birch(kit: Kit, p: T.Object3D, x: number, z: number, h: number, y: number, tone = Math.floor(dice(x, z) * 6)) {
  const g = kit.group(p, x, y, z); g.scale.setScalar(h); g.rotation.set(0, dice(z, x) * 6, 0.14)
  kit.disk(g, '#eee9df', 0.035, 0.45, 0, 0, 0, 0.022, 5)
  for (const [u, v, w, r] of [[0.02, 0.62, 0, 0.21], [-0.13, 0.46, 0.05, 0.13], [0.12, 0.45, -0.06, 0.12]]) { const m = kit.mesh(g, crown, GOLD[(tone + (r < 0.2 ? 1 : 0)) % 6], u, v, w); m.scale.set(r, r * 1.05, r) }
  return g
}
