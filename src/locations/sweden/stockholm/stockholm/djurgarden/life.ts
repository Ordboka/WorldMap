// What goes past: the tram over the bridge, old and new, buses and a few cars, the ferry from the old town, and boats on both sides.
import * as T from 'three'
import { dice, ramp } from '@/engine/ease'
import type { Kit, P2 } from '@/engine/kit'
import type { World3D } from '@/engine/world'
import { journey } from '@/locations/norway/buskerud/kongsberg/ways'
import { bus, says } from '../../../vehicles'
import { flag } from '../../../shared'
import { jetty, steamer, yacht } from '../../models'
import { ferry, tramcar } from '../models'
import { ground, out, ways, wet } from './ground'
import { DEEP } from './vasa'

/** The old number 7: one car, blue below and cream above, with a door at both ends. */
export function oldTram(kit: Kit, g: T.Object3D) {
  g.name = 'vehicle old tram'; const blue = '#2a62a8', cream = '#f1e6c8'
  kit.box(g, '#33343c', 0.4, 0.03, 0.08, 0, 0.012, 0); kit.box(g, blue, 0.5, 0.065, 0.11, 0, 0.035, 0); kit.box(g, cream, 0.5, 0.075, 0.108, 0, 0.1, 0); kit.box(g, kit.window, 0.43, 0.052, 0.112, 0, 0.112, 0); for (let i = 0; i < 7; i++) kit.box(g, cream, 0.012, 0.056, 0.115, -0.21 + i * 0.07, 0.11, 0)
  kit.box(g, kit.window, 0.505, 0.05, 0.07, 0, 0.113, 0); kit.box(g, '#8f979c', 0.52, 0.018, 0.115, 0, 0.175, 0); kit.box(g, '#a8b0b4', 0.34, 0.016, 0.08, 0, 0.192, 0); for (const s of [-1, 1]) { kit.ball(g, kit.glow('#fff0c8', '#fff6df'), 0.014, s * 0.253, 0.07, 0); kit.box(g, WHITE, 0.01, 0.022, 0.05, s * 0.258, 0.176, 0) }
  kit.rod(g, '#55585f', [-0.05, 0.2, 0], [0.05, 0.27, 0], 0.005); kit.rod(g, '#55585f', [0.05, 0.27, 0], [0.0, 0.33, 0], 0.005); kit.rod(g, '#55585f', [0, 0.33, -0.05], [0, 0.33, 0.05], 0.005)
  return g
}
const WHITE = '#fbf8ef'

/** From one street to the next, the short way to where they meet. A minus goes the other way. */
function route(names: string[]) {
  const dots = (n: string) => { const d = [...ways.way(n.replace('-', '')).dots]; return n[0] === '-' ? d.reverse() : d }; let list = dots(names[0]), last = 0
  for (const name of names.slice(1)) { const next = dots(name); let best = 9, a = 0, b = 0; list.forEach((p, i) => i >= last && next.forEach((q, j) => { const d = Math.hypot(p.x - q.x, p.z - q.z); if (d < best - 1e-6) { best = d; a = i; b = j } })); list = [...list.slice(0, a), ...next.slice(b)]; last = a }
  return list
}
const ROUND = 132, SPEED = 0.62, LANE = 0.08, GAP = 0.37
const DRIVES: [string[], string][] = [
  [['strand', 'djur', 'loop', '-djur', '-strand'], 'tram'], [['strand', 'djur', 'loop', '-djur', '-strand'], 'old'], [['strand', 'djur', 'loop', '-djur', '-strand'], 'tram'],
  [['-narva', 'djur', 'manil', '-strand'], 'bus'], [['-narva', 'strand', '-manil', '-djur', 'narva'], 'bus'],
  [['strand', '-manil', '-djur', 'narva'], '#e0503c'], [['-narva', 'djur', 'manil', '-strand'], '#f1ede2'], [['-narva', 'strand', '-manil', '-djur', '-strand'], '#e9b63e'], [['strand', 'narva'], '#5a9a6c'], [['-narva', '-strand'], '#c9ccd0'], [['strand', 'narva'], '#2f4a66'],
]
export function life({ kit, root, every }: World3D) {
  const o = new T.Object3D(), TICKS = ROUND * 3, planned: Float32Array[] = []
  const fleet = DRIVES.flatMap(([names, what], n) => {
    const way = journey(route(names)), tram = what === 'tram', half = tram ? 0.57 : what === 'old' ? 0.26 : what === 'bus' ? 0.24 : 0.1, own = new Float32Array(TICKS * 6).fill(99), back = half - 0.05
    for (let k = 0; k < TICKS; k++) { const s = (k / 3) * SPEED; if (s > way.long) break; for (let i = 0; i < 3; i++) { way.put(o, Math.max(0, s - back + (i - 1) * back), LANE, 0, 0.05); own[k * 6 + i * 2] = o.position.x; own[k * 6 + i * 2 + 1] = o.position.z } }
    // Nobody sets out before there is a gap all the way.
    const free = (from: number) => planned.every((f) => { for (let k = 0; k < TICKS; k++) { const q = ((k + from * 3) % TICKS) * 6; if (own[q] > 90 || f[k * 6] > 90) continue; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const dx = own[q + i * 2] - f[k * 6 + j * 2], dz = own[q + i * 2 + 1] - f[k * 6 + j * 2 + 1]; if (dx * dx + dz * dz < (half > 0.5 ? 0.021 : 0.0175)) return false } } return true })
    for (let i = 0; i < ROUND / 2; i++) { const from = (n * 43 + i * 7) % ROUND; if (!free(from)) continue
      planned.push(own.map((_, k) => own[(k + from * 18) % own.length]))
      const set = tram ? [0, 1, 2].map((c) => { const g = kit.live(root); g.name = 'vehicle tram'; tramcar(kit, g, c, 3, undefined, ['7 Waldemarsudde', '7 T-Centralen']); return g }) : what[0] === '#' ? [kit.car(root, what)] : [kit.live(root)]
      if (what === 'bus') bus(kit, set[0], 'sl', { len: 0.44, h: 0.145, w: 0.1, y: 0.03, to: ['67 Blockhusudden', '67 Frösundavik'] }); if (what === 'old') oldTram(kit, set[0])
      return [{ way, set, from, size: what[0] === '#' ? 0.34 : 1, axle: tram ? 0.1 : what === 'old' ? 0.14 : what === 'bus' ? 0.12 : 0.05, first: tram ? 0.18 : half }] }
    return []
  })
  every((t) => { for (const { way, set, from, size, axle, first } of fleet) { const s = ((t + from) % ROUND) * SPEED; set.forEach((g, i) => { const d = s - first - i * GAP; g.visible = d > 0.02 && d < way.long - 0.02; if (g.visible) { says(g, d > way.long / 2 ? 1 : 0); way.put(g, d, LANE, 0.004, axle); g.scale.setScalar(Math.max(0.001, size * ramp(Math.min(d, way.long - d), 0, 0.35))) } }) } })

  // ---------- on the water ----------
  const loop = (...p: P2[]) => new T.CatmullRomCurve3(p.map(([x, z]) => new T.Vector3(x, 0, z)), true, 'centripetal')
  const SEA = loop([-13.6, 9.6], [-9, 12], [-3, 11.6], [1.2, 10.9], [5, 9.9], [9, 7.6], [11, 7.5], [8, 9.3], [3, 11.3], [-4, 12.4], [-9.5, 12.6], [-14, 10.4]), BAY = loop([-9.4, -7.2], [-7, -7.1], [-4, -7.6], [-1, -7.8], [1.5, -8], [-1, -8.6], [-4, -8.5], [-7.4, -7.6]), EAST = loop([10.5, 6.2], [13.5, 5.9], [16, 6.6], [19, 6.3], [18, 7.2], [14, 7.1])
  const fleet2 = [[steamer(kit, root, 1.0), SEA, 0], [yacht(kit, root, 0.5), SEA, 0.45], [yacht(kit, root, 0.44, '#8a2f2a'), EAST, 0], [kit.boat(root, 0, 0, { color: '#9c5a32', len: 0.34 }), BAY, 0], [yacht(kit, root, 0.4), BAY, 0.5]] as [T.Object3D, T.CatmullRomCurve3, number][], p = new T.Vector3(), q = new T.Vector3()
  const long = fleet2.map(([, c]) => c.getLength()); every((t) => fleet2.forEach(([g, c, off], i) => { const u = (off + (t * 0.24) / long[i]) % 1; c.getPointAt(u, p); c.getTangentAt(u, q); g.position.set(p.x, 0.012 + 0.006 * Math.sin(t * 1.7 + i), p.z); g.rotation.y = Math.atan2(-q.z, q.x) }))
  // The ferry goes to the old town and back. It is the same at both ends, so it never turns round.
  const boat = ferry(kit, root, 0.66), line = new T.CatmullRomCurve3([[-12.95, 3.3], [-13.3, 4.2], [-13.9, 6.4], [-15.3, 7.6], [-17.4, 7.5], [-19.3, 6.3]].map(([x, z]) => new T.Vector3(x, 0, z)), false, 'centripetal')
  every((t) => { const k = (t % 60) / 60, u = k < 0.1 ? 0 : k < 0.5 ? ramp(k, 0.1, 0.5) : k < 0.56 ? 1 : 1 - ramp(k, 0.56, 1); line.getPointAt(u, p); line.getTangentAt(u, q); boat.position.set(p.x, 0.012 + 0.005 * Math.sin(t * 2), p.z); boat.rotation.y = Math.atan2(-q.z, q.x); const s = 1 - ramp(u, 0.94, 1); boat.visible = s > 0.02; boat.scale.setScalar(Math.max(0.01, s)) })
  { const g = jetty(kit, root, 0.5, 0.2); g.position.set(-12.45, 0.18, 3.05); g.rotation.y = -2.0 }
  flag(kit, root, -12.1, ground(-12.1, 2.75), 2.75, 0.55)
  for (let i = 0, k = 0; i < 900 && k < 34; i++) { const x = (dice(i, 31) * 2 - 1) * 19, z = (dice(i, 32) * 2 - 1) * 13; if (out(x, z) > 0.92 || Math.hypot(x + 12.9, z - 4) < 1.3 || Math.hypot(x + 11.4, z + 8) < 1.3 || Math.hypot(x - DEEP[0], z - DEEP[1]) < 2.1 || (x > 8 && z < 1)) continue; const d = wet(x, z); if (d > -0.12 || d < -0.2 || ways.near(x, z).d < 0.35) continue; k++; const e = 0.1, a = Math.atan2(wet(x + e, z) - wet(x - e, z), wet(x, z + e) - wet(x, z - e)), g = i % 3 ? kit.boat(root, x, z, { color: ['#ffffff', '#9c5a32', '#e8e2d2', '#2f5f8f'][k % 4], len: 0.3, turn: a }) : yacht(kit, root, 0.36, ['#ffffff', '#24466e'][k % 2], true); g.position.set(x, 0.01, z); g.rotation.y = a; g.userData.live = false }
  const gulls = Array.from({ length: 6 }, (_, i) => ({ g: kit.gull(root, 0, 0, 0, 0.36), x: [-13.2, -1, 12][i % 3], z: [5.5, 10.9, 6][i % 3] })); every((t) => gulls.forEach(({ g, x, z }, i) => { const a = t * 0.45 + i * 1.3; g.position.set(x + Math.cos(a) * (0.9 + i * 0.08), 1.9 + 0.14 * Math.sin(t * 0.8 + i) + i * 0.05, z + Math.sin(a) * 0.8); g.rotation.y = -a - Math.PI / 2; g.flap(t * 8 + i) }))
}
