// An ordinary summer day: the green bus to the centre, a good many bicycles, and everybody else on or in the water.
import * as T from 'three'
import { TAU, dice, hold, lerp, part, ramp } from '@/engine/ease'
import type { P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { manners } from '../../../manners'
import { show } from '../../../shared'
import { bus } from '../../../vehicles'
import { cyclist } from '../models'
import { local, swing } from '../stage'
import { G } from './land'
import { reach } from './sights'

/** From the far north along the tower, down the big street and over the bridge to the centre. Every corner has a point on each side of it. */
const LINE: P2[] = [[6.6, -7.5], [5.6, -8.0], [4.5, -8.46], [3.9, -8.38], [3.1, -8.1], [0.3, -6.88], [-2.9, -5.48], [-5.4, -4.4], [-8.4, -3.09], [-9.02, -2.78], [-9.0, -2.4], [-8.1, -0.45], [-7.3, 1.3], [-6.93, 1.72], [-6.42, 1.72], [-6.12, 2.2], [-5.55, 3.28], [-5.0, 4.45], [-4.4, 5.4], [-3.8, 6.22], [-3.5, 6.42], [-3.12, 6.52], [-2.96, 6.9], [-2.75, 7.5], [-1.98, 8.65], [-0.99, 11.55], [-0.82, 12.6], [-0.9, 13.6], [-1.2, 15.0]]
/** Along the sea, from the bathing place in the north to the little harbour. */
const PROM: P2[] = [[9.8, -6.9], [8.2, -7.95], [6, -8.9], [4, -9.85], [2, -10.8], [0.4, -11.55], [-0.4, -11.75], [-1.1, -12.3], [-2.8, -11.72], [-4.2, -11.15]]

export function life({ kit, root, every }: World3D) {
  const p = new T.Vector3(), q = new T.Vector3(), curve = (a: P2[], closed = false) => new T.CatmullRomCurve3(a.map(([x, z]) => new T.Vector3(x, 0, z)), closed, 'centripetal')
  const ride = (g: T.Object3D, c: T.Curve<T.Vector3>, long: number, d: number, side: number, y: number, back: boolean) => { const k = Math.min(1, Math.max(0, d / long)), s = back ? -1 : 1; c.getPointAt(k, p); c.getTangentAt(k, q); g.position.set(p.x - q.z * side * s, y, p.z + q.x * side * s); g.rotation.y = Math.atan2(-q.z * s, q.x * s) }
  // ---------- on wheels ----------
  const line = curve(LINE), LL = line.getLength(), prom = curve(PROM), PL = prom.getLength(), PAINT = ['#d9dde2', '#2f4f7a', '#8a2f2a', '#3a4048', '#e9e4d8', '#3f6f5a']
  const roll = (g: T.Object3D, size: [number, number], off: number, v: number, back: boolean, scale: number) => ({ on: g, size, place(t: number) { const d = (((t * v + off * LL) % LL) + LL) % LL; ride(g, line, LL, back ? LL - d : d, 0.074, G + 0.028, back); const k = Math.min(ramp(d, 0.1, 0.7), 1 - ramp(d, LL - 0.7, LL - 0.1)); g.visible = k > 0.02; g.scale.setScalar(scale * Math.max(0.01, k)) } })
  const buses = [0, 1].map((i) => { const g = kit.live(root); bus(kit, g, 'skaneCity', { len: 0.42, h: 0.14, w: 0.1, y: 0.03, to: ['5 Fullriggaren', '5 Stenkällan'][i] }); return roll(g, [0.42, 0.1], 0.3 + i * 0.35, 0.75, i > 0, 1) })
  const cars = PAINT.map((c, i) => roll(kit.car(root, c), [0.2, 0.1], i / 6 + 0.04, 0.8, i % 2 > 0, 0.44))
  const drive = manners([...buses, ...cars])
  const bikes = Array.from({ length: 7 }, (_, i) => ({ g: cyclist(kit, root, i, { cargo: i % 4 === 1 }), off: i / 7, back: i % 2 > 0, v: 0.6 }))
  const walkers = Array.from({ length: 9 }, (_, i) => ({ ...local({ kit }, root, i + 2, 0.27), d: 1 + (i / 9) * (PL - 2), i }))
  // ---------- on the water ----------
  const sails = ([[[6, -13.5], [1, -15.6], [-5, -14.6], [-9, -12.6], [-5, -12.9], [1, -14]], [[9, -10.4], [13, -8], [15, -3.5], [13.4, -5], [10.6, -9]], [[12.5, 2.2], [14.8, 5], [13.3, 9.6], [10.6, 9.3], [11.6, 6.4]]] as P2[][]).map((a, i) => { const g = kit.boat(root, 0, 0, { color: ['#ffffff', '#2f4f7a', '#f4f1e6'][i], len: 0.5, cabin: '' }), c = curve(a, true); kit.rod(g, '#e9e5da', [0.04, 0.03, 0], [0.04, 0.72, 0], 0.008); kit.cut(g, '#fdfbf4', [[0.02, 0.12], [0.02, 0.7], [-0.21, 0.13]], 0.008); kit.cut(g, ['#e0503c', '#f4f1e6', '#f2c230'][i], [[0.06, 0.1], [0.06, 0.62], [0.24, 0.07]], 0.008); return { g, c, L: c.getLength(), i } })
  /** Two with a kite, who cannot believe how much wind there is. */
  const kites = [0, 1].map((i) => { const g = kit.live(root), d = local({ kit }, g, i * 3 + 1, 0.3, { trousers: '#26262e' }, '#26262e'), wing = kit.live(g), c = ['#e0503c', '#f2c230'][i]; kit.box(g, ['#f2c230', '#3f8f8a'][i], 0.2, 0.012, 0.06, 0, 0.01, 0); for (let k = 0; k < 5; k++) { const a = (k / 4 - 0.5) * 1.9, b = kit.box(wing, k % 2 ? '#fff6e6' : c, 0.1, 0.05, 0.012, Math.sin(a) * 0.2, Math.cos(a) * 0.1, 0); b.rotation.z = -a * 0.8 } wing.position.set(0.25, 0.95, -0.35); for (const s of [-1, 1]) kit.rod(g, '#e9e5da', [0.05, 0.14, -0.03], [0.25 + s * 0.17, 0.97, -0.35], 0.0025); d.g.position.y = 0.02; d.g.rotation.y = 2.4; reach(d.arms, 1.6); return { g, wing, i } })
  const gulls = Array.from({ length: 7 }, (_, i) => kit.gull(root, 0, 0, 0, 0.45)), swans = [0, 1, 2].map((i) => { const g = kit.live(root); kit.ball(g, i ? '#b9b4a9' : '#ffffff', 0.05, 0, 0.02, 0, 0.032, 0.034); kit.tube(g, i ? '#b9b4a9' : '#ffffff', [[0.035, 0.03, 0], [0.06, 0.07, 0], [0.05, 0.1, 0], [0.065, 0.115, 0]], 0.009); kit.cone(g, '#e9762f', 0.007, 0.022, 0.075, 0.113, 0, 6).rotation.z = -TAU / 4; g.scale.setScalar(i ? 0.6 : 1.1); return g })
  // ---------- and in it: the three jetties of Scaniabadet ----------
  const divers = ([[4.62, -10.0], [5.02, -9.82], [5.5, -9.6]] as P2[]).map(([x, z], i) => ({ ...local({ kit }, root, i * 2 + 1, 0.27, { trousers: ['#e0503c', '#2f6fb0', '#f2c230'][i] }, ['#e0503c', '#b97a52', '#f0c09a'][i]), x, z, i }))
  const tick = (t: number) => {
    drive(t)
    bikes.forEach(({ g, off, back, v }) => { const d = (t * v + off * PL) % PL, k = Math.min(ramp(d, 0, 0.5), 1 - ramp(d, PL - 0.5, PL)); ride(g, prom, PL, back ? PL - d : d, 0.05, G + 0.022, back); show(g, k) })
    walkers.forEach(({ g, arms, d, i }) => { const w = (t / 30 + dice(i, 3)) % 1, a = w < 0.5 ? ramp(w, 0.05, 0.45) : 1 - ramp(w, 0.55, 0.95), go = hold(w, 0.05, 0.09, 0.41, 0.45) + hold(w, 0.55, 0.59, 0.91, 0.95) > 0.1; ride(g, prom, PL, d + (a - 0.5) * 1.5, 0.15, G + 0.016, w >= 0.5); g.rotation.y += go ? TAU / 4 : 0; swing(arms, t, go, 9) })
    sails.forEach(({ g, c, L, i }) => { const k = ((t * 0.38) / L + i * 0.3) % 1; c.getPointAt(k, p); c.getTangentAt(k, q); g.position.set(p.x, 0.02 + 0.008 * Math.sin(t * 1.7 + i), p.z); g.rotation.set(0.14 + 0.04 * Math.sin(t * 1.1 + i), Math.atan2(-q.z, q.x), 0, 'YXZ') })
    kites.forEach(({ g, wing, i }) => { const w = (t / 15 + i * 0.5) % 1, back = w > 0.5, k = back ? 1 - ramp(w, 0.5, 1) : ramp(w, 0, 0.5), jump = Math.max(0, Math.sin(w * TAU * 4 + i)) ** 6; g.position.set(lerp(3, 9.2, k) + i * 1.1, 0.015 + 0.32 * jump, lerp(-12.4, -9.6, k) - i * 0.9); g.rotation.set(0, back ? Math.PI - 0.43 : -0.43, 0.15 * jump); wing.rotation.z = 0.25 * Math.sin(t * 2 + i) })
    gulls.forEach((g, i) => { const a = t * (0.32 + 0.02 * i) + i * 1.7, r = 1.5 + 0.3 * i, [x, z] = [[10, 6.5], [-4, -13], [-5, 12.5], [11.5, -6]][i % 4]; g.position.set(x + Math.cos(a) * r, 2.1 + 0.22 * i + 0.2 * Math.sin(t + i), z + Math.sin(a) * r); g.rotation.y = -a - TAU / 4; g.flap(t * (5 + i % 3)) })
    swans.forEach((g, i) => { const k = 0.5 - 0.5 * Math.cos(t * 0.09 - i * 0.05), a = lerp(0, 1, k), back = Math.sin(t * 0.09 - i * 0.05) < 0; g.position.set(lerp(-8.4, -5.3, a), 0.0, lerp(-5.62, -7.05, a)); g.rotation.y = 0.43 + (back ? Math.PI : 0) })
    divers.forEach(({ g, arms, x, z, i }) => { const w = (t + i * 3.1) % 9.3, k = part(w, 3, 3.8), ux = 0.42, uz = -0.9; g.visible = w < 8.9; if (w < 3) { const a = ramp(w, 0, 1.6); g.position.set(x - ux * 0.5 * (1 - a), 0.15, z - uz * 0.5 * (1 - a)); g.rotation.set(0, 2.7, 0); reach(arms, 2.9 * ramp(w, 2, 2.6)) } else if (k < 1) { g.position.set(x + ux * 0.4 * k, lerp(0.15, -0.14, k) + 0.9 * k * (1 - k), z + uz * 0.4 * k); g.rotation.set(2.5 * ramp(k, 0.2, 0.9), 2.7, 0); reach(arms, 3) } else { g.position.set(x + ux * 0.55, -0.085 + 0.01 * Math.sin(t * 4), z + uz * 0.55); g.rotation.set(0, 2.7 + Math.sin(t), 0); reach(arms, 1.5 + Math.sin(t * 6), 0.5) } g.scale.setScalar(0.27 * Math.max(0.01, hold(w, 0, 0.3, 8.5, 8.9))) })
  }; every(tick); tick(0)
}
