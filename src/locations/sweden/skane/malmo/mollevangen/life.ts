// A warm afternoon in May: green buses, far more bicycles than cars, people on rugs in the big park, and swans who own the pond.
import * as T from 'three'
import { TAU, dice, ramp } from '@/engine/ease'
import type { P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { manners } from '../../../manners'
import { show } from '../../../shared'
import { bus } from '../../../vehicles'
import { cyclist } from '../models'
import { local, swing } from '../stage'
import { G, firm } from './land'
import { SIZE, extra } from './parts'

const RING: P2 = [-0.84, 5.97], ROUND = 0.5
/** Bergsgatan and its sequels; the road past the big park; the road past the stadium; the slanting road to the centre; Nobelvägen; and Amiralsgatan. */
const BERG: P2[] = [[9.5, -14.5], [9.1, -11], [8.1, -7], [7.2, -3.8], [6.4, -1.7], [5.75, -0.9], [5.6, -0.1], [5.9, 3.7], [6.1, 4.3], [6.3, 6.3], [6.2, 8], [5.3, 9.2], [4.5, 10.3], [3.8, 11.8], [2.2, 15.9]]
const PILDAMM: [P2[], P2[]] = [[[-3.68, -12.7], [-3.03, -11.49], [-2.77, -10.41], [-2.41, -8.02], [-2.4, -4.3], [-2.2, -1.7], [-1, 4.7], [-0.9, 5.3]], [[-0.94, 6.9], [-1.2, 9.9], [-1.6, 12.4], [-2.9, 16.2]]]
const ERIC: [P2[], P2[]] = [[[-16.8, 1.4], [-14.1, 2.6], [-9.4, 4.1], [-6.5, 5.14], [-4.36, 5.84], [-3.3, 6.1], [-1.5, 6.02]], [[-0.1, 6.15], [0.4, 6.3], [5.2, 9.2]]]
const CARL: P2[] = [[5.7, 1.1], [0.2, -2.3], [-0.6, -3], [-1.79, -4.13], [-2.1, -4.3], [-2.79, -4.39], [-3, -4.51], [-6.9, -8.4], [-8, -10.1], [-10.4, -12.4]], NOBEL: P2[] = [[18.2, -3], [15.4, -0.1], [13.6, 2], [9.8, 7.2], [7.3, 9.4]], AMIRAL: P2[] = [[8.8, -16.2], [9.66, -14.9], [10.23, -14.15], [12.29, -11.59], [12.58, -11.33], [13.23, -10.48], [14.01, -9.91], [14.66, -9.25], [15.55, -8.61], [16.3, -7.95]]
/** A bicycle path past the pond, and one through the park. */
const BALTIC: P2[] = [[-11.19, 3.48], [-11, 3], [-10.79, 2.68], [-9.45, 1.23], [-9.12, 0.73], [-8.76, -0.32], [-8.62, -1.46], [-8.27, -2.3], [-7.86, -2.8], [-7.44, -3.14], [-5.27, -4.53], [-4.07, -5.56]]

/** In, round with the middle on the left hand as in all of Sweden since 1967, and out again. */
function around([a, b]: [P2[], P2[]], back: boolean): P2[] {
  const [from, to] = back ? [[...b].reverse(), [...a].reverse()] : [a, b], at = ([x, z]: P2) => Math.atan2(z - RING[1], x - RING[0]), s = at(from[from.length - 1]) - 0.35; let e = at(to[0]) + 0.35; while (e > s) e -= TAU
  return [...from, ...Array.from({ length: 7 }, (_, i): P2 => { const k = s + ((e - s) * i) / 6; return [RING[0] + Math.cos(k) * ROUND, RING[1] + Math.sin(k) * ROUND] }), ...to]
}

export function life({ kit, root, every }: World3D) {
  const p = new T.Vector3(), q = new T.Vector3(), way = (a: P2[]) => { const c = new T.CatmullRomCurve3(firm(a, 0.6).map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal'); return { c, L: c.getLength() } }, both = (a: P2[]) => [way(a), way([...a].reverse())]
  // Every road twice, once for each direction, so that everybody keeps to the right.
  const roads = [both(BERG), [way(around(PILDAMM, false)), way(around(PILDAMM, true))], [way(around(ERIC, false)), way(around(ERIC, true))], both(CARL), both(NOBEL), both(AMIRAL), both(BALTIC)]
  const roll = (g: T.Object3D, size: [number, number], road: number, back: boolean, off: number, v: number, scale = 1, side = 0.07) => { const { c, L } = roads[road][+back]; return { on: g, size, place(t: number) { const d = (t * v + off * L) % L, k = d / L; c.getPointAt(k, p); c.getTangentAt(k, q); g.position.set(p.x - q.z * side, G + 0.028, p.z + q.x * side); g.rotation.y = Math.atan2(-q.z, q.x); show(g, Math.min(ramp(d, 0.05, 0.6), 1 - ramp(d, L - 0.6, L - 0.05)), scale) } } }
  const buses = ([[0, false, 0.3], [0, true, 0.55], [1, true, 0.2], [4, false, 0.5]] as const).map(([r, b, o], i) => { const g = kit.live(root); bus(kit, g, i === 2 ? 'skane' : 'skaneCity', { len: 0.42, h: 0.14, w: 0.1, y: 0.03, to: ['8 Fullriggaren', '8 Lindängen', '130 Lund', '3 Värnhem'][i] }); return roll(g, [0.21, 0.05], r, b, o, 0.7) })
  const cars = ['#d9dde2', '#2f4f7a', '#8a2f2a', '#3a4048', '#e9e4d8', '#3f6f5a', '#c9a24a', '#5f8f9a'].map((c, i) => roll(kit.car(root, c), [0.1, 0.05], [1, 2, 0, 3, 2, 5, 1, 4][i], i % 2 > 0, 0.1 + dice(i, 8) * 0.8, 0.75, 0.42))
  const wheels = Array.from({ length: 11 }, (_, i) => roll(cyclist(kit, root, i, { cargo: i % 4 === 2 }), [0.08, 0.04], [6, 0, 3, 6, 5, 2, 0, 3, 1, 4, 6][i], i % 2 > 0, (i * 0.37) % 1, 0.5, 1, i % 11 === 0 || [3, 10].includes(i) ? 0.04 : 0.085)), drive = manners([...buses, ...cars, ...wheels])
  // ---------- on foot ----------
  const walks = ([[[6.95, -2.2], [7.5, -2.15]], [[15.25, -5.7], [15.3, -4.5]], [[1.1, -5.9], [2.9, -5.9]], [[2.4, -9.3], [2.9, -10.1]], [[-9.3, -1.5], [-8.4, -3.0]], [[-11.3, 2.2], [-10.2, 0.9]], [[-12, -1.6], [-10.8, -1.6]], [[-3.0, -7.7], [-3.4, -6.4]], [[-10.2, 9.1], [-9.6, 10.9]], [[4.5, 2.4], [4.6, 1.4]]] as [P2, P2][]).map(([a, b], i) => ({ ...local({ kit }, root, i + 2, 0.27), a, b, i }))
  // Rugs on the Plate. Somebody has brought strawberries.
  for (const [i, [x, z, a]] of ([[-11.9, -0.7, 0.4], [-10.9, 0.25, -0.5], [-11.7, 0.5, 1.9], [13.2, -4.35, 0.3]] as const).entries()) { const g = kit.group(root, x, G + 0.02, z); g.rotation.y = a; kit.box(g, ['#d9534a', '#3f6fa3', '#e2b04a', '#5f8f6a'][i], 0.3, 0.008, 0.22); for (const k of [-0.09, 0.03]) kit.box(g, '#fbf6e6', 0.022, 0.012, 0.224, k, 0, 0); extra({ kit }, g, i * 3, -0.1, 0.0, 0.9, {}, undefined, -0.045).g.userData.live = false; extra({ kit }, g, i * 3 + 1, 0.1, -0.03, -0.8, {}, undefined, -0.045).g.userData.live = false; kit.lathe(g, '#b98a52', [[0, 0], [0.03, 0], [0.04, 0.035], [0.03, 0.03]], 0, 0.008, 0.06, 10); for (let j = 0; j < 4; j++) kit.ball(g, '#d8332c', 0.01, Math.cos(j * 1.6) * 0.015, 0.042, 0.06 + Math.sin(j * 1.6) * 0.015) }
  // ---------- two with a ball ----------
  const pals = [0, 1].map((i) => { const d = local({ kit }, root, i * 5 + 3, SIZE * 0.85); d.g.position.set(-11.1 + i * 0.75, G + 0.018, -1.05 + i * 0.12); d.g.rotation.y = i ? -TAU / 4 : TAU / 4; return d }), ball = kit.live(root); kit.ball(ball, '#ffffff', 0.028, 0, 0, 0)
  // ---------- on the pond ----------
  const swans = [0, 1, 2, 3, 4].map((i) => { const g = kit.live(root), c = i < 2 ? '#ffffff' : '#b9b4a9'; kit.ball(g, c, 0.05, 0, 0.02, 0, 0.032, 0.034); kit.tube(g, c, [[0.035, 0.03, 0], [0.06, 0.07, 0], [0.05, 0.1, 0], [0.065, 0.115, 0]], 0.009); kit.cone(g, i < 2 ? '#e9762f' : '#5a5660', 0.007, 0.022, 0.075, 0.113, 0, 6).rotation.z = -TAU / 4; g.scale.setScalar(i < 2 ? 1.15 : 0.6); return g })
  const gulls = Array.from({ length: 6 }, () => kit.gull(root, 0, 0, 0, 0.42))
  const tick = (t: number) => {
    drive(t)
    walks.forEach(({ g, arms, a, b, i }) => { const w = (t / (20 + i) + dice(i)) % 1, k = w < 0.5 ? ramp(w, 0.04, 0.46) : 1 - ramp(w, 0.54, 0.96), go = (w > 0.05 && w < 0.45) || (w > 0.55 && w < 0.95); g.position.set(a[0] + (b[0] - a[0]) * k, G + 0.016 + (go ? 0.01 * Math.abs(Math.sin(t * 9 + i)) : 0), a[1] + (b[1] - a[1]) * k); g.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1]) + (w < 0.5 ? 0 : Math.PI); swing(arms, t, go, 9) })
    { const w = (t / 1.7) % 2, k = w % 1, x = w < 1 ? k : 1 - k; ball.position.set(-11.02 + x * 0.59, G + 0.05 + 0.5 * k * (1 - k), -1.04 + x * 0.1); pals.forEach(({ g, arms }, i) => { const hit = Math.max(0, 1 - Math.abs((i ? 1 : 0) - x) * 6); g.position.y = G + 0.018 + 0.025 * hit; arms.forEach((m, j) => m.rotation.set(-0.4 - 0.5 * hit, 0, (j ? 1 : -1) * 0.5)) }) }
    swans.forEach((g, i) => { const a = t * 0.07 - i * 0.16; g.position.set(-3.7 + Math.cos(a) * 0.9, 0.004, 1.7 + Math.sin(a) * 0.8); g.rotation.y = Math.atan2(-Math.cos(a) * 0.8, -Math.sin(a) * 0.9) })
    gulls.forEach((g, i) => { const a = t * (0.3 + 0.02 * i) + i * 1.7, r = 1.2 + 0.3 * i, [x, z] = [[-4, 0], [8, -3.5], [-11, 10]][i % 3]; g.position.set(x + Math.cos(a) * r, 2 + 0.2 * i, z + Math.sin(a) * r); g.rotation.y = -a - TAU / 4; g.flap(t * (5 + (i % 3))) })
  }; every(tick); tick(0)
}
