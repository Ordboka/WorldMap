// An August day: green buses along the canal, purple trains, the old tram that only runs in summer, round boats with too many people in them, and bicycles.
import * as T from 'three'
import { TAU, dice, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { manners } from '../../../manners'
import { show } from '../../../shared'
import { bus, turns } from '../../../vehicles'
import { cyclist } from '../models'
import { local, swing } from '../stage'
import { G, firm, pts } from './land'
import plan from './plan.json'

/** Along the canal in the north, down the edge of the park, and out over the bridge in the south. */
const WEST: P2[] = [[16.1, -8.9], [10.5, -8.0], [8.9, -7.36], [7.5, -7.09], [5.0, -6.72], [1.42, -5.98], [0.2, -5.5], [-1.3, -4.68], [-7.15, -2.45], [-7.42, -2.1], [-7.2, -1.35], [-6.45, 0.31], [-4.44, 5.08], [-4.26, 5.6], [-3.86, 7.1], [-3.62, 8.1], [-3.1, 9.9], [-3.02, 11.4], [-2.87, 12.5], [-2.53, 16.0]]
const SOUTH: P2[] = [[18.0, 1.95], [12.4, 5.28], [7.6, 7.84], [6.6, 8.11], [3.44, 8.96], [-1.72, 10.06], [-5.2, 10.8], [-13.3, 12.65]]
/** From the station round to the castle. East of the station the ships of the evening find have the water to themselves. */
const CANAL: P2[] = [[5.1, -7.72], [3.6, -7.3], [2.2, -6.78], [0.9, -6.5], [-0.2, -6.25], [-1.2, -5.85], [-2.3, -5.35], [-3.3, -4.95], [-4, -4.5], [-4.8, -4.05], [-6, -3.7], [-7.4, -3.45], [-8.8, -3.2], [-9.5, -2.6], [-9.95, -1.7], [-9.95, -0.8], [-9.8, 0], [-9.75, 0.4]]

/** The museum line: small, wooden, with an open platform at each end, so that nobody has to turn it round. */
function oldTram(kit: Kit, root: T.Object3D) {
  const g = kit.live(root), RED = '#8f3a2e', CREAM = '#f0e4c6'
  kit.box(g, '#2f2a28', 0.5, 0.03, 0.1, 0, 0.012, 0); kit.box(g, RED, 0.36, 0.06, 0.135, 0, 0.04, 0); kit.box(g, CREAM, 0.36, 0.075, 0.13, 0, 0.1, 0); kit.box(g, '#6b5a4a', 0.52, 0.014, 0.145, 0, 0.175, 0); kit.box(g, '#857462', 0.34, 0.018, 0.08, 0, 0.189, 0)
  for (const e of [-1, 1]) { kit.box(g, RED, 0.012, 0.065, 0.12, e * 0.245, 0.035, 0); for (const z of [-0.058, 0.058]) kit.rod(g, '#3a3a40', [e * 0.243, 0.1, z], [e * 0.243, 0.176, z], 0.005); kit.ball(g, kit.glow('#fff2b8', '#fff7dd'), 0.012, e * 0.253, 0.085, 0) }
  for (const z of [-0.066, 0.066]) for (let i = 0; i < 5; i++) kit.box(g, kit.window, 0.05, 0.05, 0.005, -0.136 + i * 0.068, 0.112, z)
  kit.rod(g, '#3a3a40', [0, 0.2, 0], [-0.13, 0.33, 0], 0.005); return g
}

export function life({ kit, root, every }: World3D) {
  const p = new T.Vector3(), q = new T.Vector3(), curve = (a: P2[]) => new T.CatmullRomCurve3(firm(a, 0.6).map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal')
  const ride = (g: T.Object3D, c: T.Curve<T.Vector3>, long: number, d: number, side: number, y: number, back = false) => { const k = Math.min(1, Math.max(0, d / long)), s = back ? -1 : 1; c.getPointAt(k, p); c.getTangentAt(k, q); g.position.set(p.x - q.z * side * s, y, p.z + q.x * side * s); g.rotation.y = Math.atan2(-q.z * s, q.x * s) }
  const lines = [WEST, SOUTH].map((a) => { const c = curve(a); return { c, L: c.getLength() } }), ends = (d: number, L: number) => Math.min(ramp(d, 0.05, 0.6), 1 - ramp(d, L - 0.6, L - 0.05))
  const roll = (g: T.Object3D, size: [number, number], on: number, off: number, v: number, back: boolean, scale = 1) => ({ on: g, size, place(t: number) { const { c, L } = lines[on], d = (t * v + off * L) % L; ride(g, c, L, back ? L - d : d, 0.074, G + 0.03, back); show(g, ends(d, L), scale) } })
  const buses = [0, 1, 2].map((i) => { const g = kit.live(root); bus(kit, g, i < 2 ? 'skaneCity' : 'skane', { len: 0.4, h: 0.14, w: 0.095, y: 0.03, to: ['2 Kastanjegården', '8 Fullriggaren', 'SkE 1 Kristianstad'][i] }); return roll(g, [0.2, 0.05], i % 2, 0.25 + i * 0.3, 0.7, i === 1) })
  const cars = ['#d9dde2', '#2f4f7a', '#8a2f2a', '#3a4048', '#e9e4d8', '#3f6f5a', '#c9a24a'].map((c, i) => roll(kit.car(root, c), [0.1, 0.05], i % 2, i / 7 + 0.05, 0.75, i % 4 > 1, 0.42))
  const wheels = Array.from({ length: 6 }, (_, i) => roll(cyclist(kit, root, i, { cargo: i === 2 }), [0.08, 0.04], i % 2, i / 6, 0.5, i % 3 > 0)), drive = manners([...buses, ...cars, ...wheels])
  // ---------- on rails ----------
  const ways = [[[3.5, -9.25], [6.92, -10.12], [9.23, -10.62], [15.0, -10.62]], [[3.6, -9.55], [7.29, -11.1], [10.82, -11.27], [13.9, -11.3]]] as P2[][], tracks = ways.map((a) => { const c = curve(a); return { c, L: c.getLength() } })
  const trains = ([['snall', 'paga'], [['vy', 'gothenburg'], 'oresund']] as Parameters<typeof turns>[4][]).map((names, j) => ({ j, cars: turns(kit, root, every, 3, names, { len: 0.52, h: 0.18, w: 0.13, to: { paga: ['Helsingborg C', 'Malmö C'] } }) }))
  const rail = curve(pts(plan.tram)), RL = rail.getLength(), old = oldTram(kit, root)
  // ---------- on the water ----------
  const canal = curve(CANAL), CL = canal.getLength(), boats = [0, 1].map((i) => { const g = kit.live(root); kit.area(g, i ? '#f4f1e6' : '#2f6fb0', [[-0.26, -0.09], [0.2, -0.09], [0.3, 0], [0.2, 0.09], [-0.26, 0.09]], { y: 0, h: 0.055, soft: false }); for (let k = 0; k < 6; k++) { const d = local({ kit }, g, k * 3 + i, 0.17); d.g.position.set(-0.17 + Math.floor(k / 2) * 0.13, 0.03, k % 2 ? 0.04 : -0.04); d.g.rotation.y = TAU / 4; d.g.userData.live = false; d.arms.forEach((a) => (a.userData.live = false)) } return g })
  const ducks = Array.from({ length: 5 }, (_, i) => { const g = kit.live(root); kit.ball(g, i ? '#8a6a4c' : '#5f6a6e', 0.035, 0, 0.012, 0, 0.022, 0.022); kit.ball(g, i ? '#8a6a4c' : '#2f6a4a', 0.016, 0.032, 0.036, 0); kit.cone(g, '#e9a63a', 0.006, 0.018, 0.05, 0.034, 0, 5).rotation.z = -TAU / 4; return g })
  const walks = ([[[1.1, -2.9], [1.1, -1.6]], [[3.84, 0.9], [3.9, 3.0]], [[1.6, 4.6], [3.6, 4.35]], [[-7.2, 3.2], [-5.9, 6.6]], [[-12.2, 5.6], [-9.3, 7.4]], [[-16.6, 1.9], [-12.4, 2.05]], [[4.9, -7.1], [6.2, -7.1]], [[-0.4, 6.4], [0.7, 7.9]], [[5.4, 6.7], [7.6, 6.2]]] as [P2, P2][]).map(([a, b], i) => ({ ...local({ kit }, root, i + 2, 0.27), a, b, i })), gulls = Array.from({ length: 6 }, () => kit.gull(root, 0, 0, 0, 0.42))
  const tick = (t: number) => {
    drive(t)
    trains.forEach(({ cars: list, j }) => { const { c, L } = tracks[j], w = (t / 34 + j * 0.5) % 1, out = w > 0.5, far = L + 0.4, d = out ? 1.75 + (far - 1.75 + 1.6) * ramp(w, 0.56, 0.98) : far + 1.6 - (far - 0.15) * ramp(w, 0.02, 0.46); list.forEach((g, i) => { const x = d - i * 0.535; ride(g, c, L, x, 0, G + 0.02); show(g, Math.min(1, Math.max(0, (L - x) * 3)) * (x < 0 ? 0 : 1)) }) })
    { const w = (t / 70) % 1, out = w < 0.5, far = RL - 0.9, d = 0.45 + (out ? ramp(w, 0.02, 0.46) : 1 - ramp(w, 0.54, 0.98)) * (far - 0.45) ; ride(old, rail, RL, d, 0, G + 0.02) }
    boats.forEach((g, i) => { const w = (t / 58 + i * 0.5) % 1, back = w > 0.5, k = back ? 1 - ramp(w, 0.52, 0.98) : ramp(w, 0.02, 0.48); ride(g, canal, CL, 0.3 + k * (CL - 0.6), 0.1, 0.01 + 0.005 * Math.sin(t * 2 + i), back) })
    ducks.forEach((g, i) => { const a = t * 0.13 - i * 0.13; g.position.set(-11.7 + Math.cos(a) * 0.5, 0.005, 9.0 + Math.sin(a) * 0.35); g.rotation.y = -a - TAU / 4 })
    walks.forEach(({ g, arms, a, b, i }) => { const w = (t / (20 + i) + dice(i)) % 1, k = w < 0.5 ? ramp(w, 0.04, 0.46) : 1 - ramp(w, 0.54, 0.96), go = (w > 0.05 && w < 0.45) || (w > 0.55 && w < 0.95); g.position.set(a[0] + (b[0] - a[0]) * k, G + 0.015 + (go ? 0.01 * Math.abs(Math.sin(t * 9 + i)) : 0), a[1] + (b[1] - a[1]) * k); g.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1]) + (w < 0.5 ? 0 : Math.PI); swing(arms, t, go, 9) })
    gulls.forEach((g, i) => { const a = t * (0.3 + 0.02 * i) + i * 1.7, r = 1.2 + 0.3 * i, [x, z] = [[1, -8], [-9, -9.5], [9, -8.5]][i % 3]; g.position.set(x + Math.cos(a) * r, 1.9 + 0.2 * i, z + Math.sin(a) * r); g.rotation.y = -a - TAU / 4; g.flap(t * (5 + (i % 3))) })
  }; every(tick); tick(0)
}
