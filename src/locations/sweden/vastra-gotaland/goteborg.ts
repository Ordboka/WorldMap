// The harbour of Göteborg on the map of its county. The city itself has a page of its own, and its landmark stands on the quay.
import * as T from 'three'
import { TAU, ramp } from '@/engine/ease'
import type { Kit } from '@/engine/kit'
import { ground } from './ground'
import { barque, ferry as ship } from './models'

export function goteborg(kit: Kit, root: T.Object3D) {
  const s = ground().spot('city'), g = kit.group(root, s.x, s.y, s.z)
  barque(kit, root, -7.68, 0.02, 8.95, Math.PI / 2)
  const boat = ship(kit, root, 1.3), route = new T.CatmullRomCurve3([[-8.42, 7.72], [-9.4, 7.86], [-11.6, 8.1], [-14.2, 9.2], [-15.2, 10.6]].map(([x, z]) => new T.Vector3(x, 0, z)))

  // A bald man, a stroller, a baby that will not sleep. Round the lawn they go. Nobody counts him.
  const PX = 0.25, PZ = 0.6, R = 0.17; kit.disk(g, '#86b45a', 0.29, 0.02, PX, 0, PZ, 0.28, 30); kit.disk(g, '#d9ccae', R + 0.05, 0.004, PX, 0.02, PZ, R + 0.05, 34); kit.disk(g, '#8fbd60', R - 0.05, 0.006, PX, 0.02, PZ, R - 0.05, 26)
  const pair = kit.live(g), dad = kit.person(pair, 0, 0, 0, { coat: '#3f5f7a', trousers: '#3a3f4c', hair: '#f0c09a', size: 0.44 }), pram = kit.live(pair, 0, 0, 0.125); { const c = '#2f3a4a', w = 0.032
    for (const x of [-1, 1]) { for (const z of [-0.03, 0.036]) { const q = kit.disk(pram, '#22202b', 0.015, 0.007, x * w - 0.0035, 0.015, z, 0.015, 12); q.rotation.z = Math.PI / 2; q.position.x = x * w + 0.0035 } kit.rod(pram, '#9aa3ab', [x * w * 0.9, 0.016, 0.034], [x * w * 0.9, 0.105, -0.062], 0.003); kit.rod(pram, '#9aa3ab', [x * w * 0.9, 0.016, -0.03], [x * w * 0.9, 0.055, 0.02], 0.003) } kit.rod(pram, '#26242b', [-w, 0.106, -0.063], [w, 0.106, -0.063], 0.004)
    kit.box(pram, c, 0.05, 0.022, 0.088, 0, 0.04, 0.004); for (const x of [-1, 1]) kit.box(pram, c, 0.004, 0.018, 0.088, x * 0.025, 0.06, 0.004); kit.box(pram, c, 0.05, 0.02, 0.004, 0, 0.06, 0.047); const hood = kit.mesh(pram, new T.SphereGeometry(0.031, 12, 8, 0, TAU, 0, Math.PI / 2), '#d8953a', 0, 0.07, -0.02); hood.rotation.x = -0.75; hood.scale.set(0.9, 1.05, 1)
    kit.box(pram, '#f4e3b0', 0.044, 0.012, 0.048, 0, 0.062, 0.02); kit.ball(pram, '#f3c6a2', 0.0135, 0, 0.079, -0.006); kit.ball(pram, '#ffffff', 0.0138, 0, 0.0825, -0.0095, 0.012); for (const x of [-1, 1]) kit.ball(pram, '#241d2b', 0.0018, x * 0.005, 0.08, 0.007) } const fist = kit.live(pram, 0.014, 0.07, 0.01); kit.ball(fist, '#f3c6a2', 0.0055)
  for (const [x, z] of [[0.62, 0.46], [-0.03, 0.8], [0.47, 0.76]]) kit.tree(g, x, z, 0.3, 0)

  return {
    /** Out past the skerries, and back stern first, as she really leaves her berth. */
    ferry(t: number) { const q = (t * 0.028) % 2.3, k = q < 0.15 ? 0 : q < 1.15 ? ramp(q, 0.15, 1.15) : q < 1.3 ? 1 : 1 - ramp(q, 1.3, 2.3), v = route.getPointAt(k), d = route.getTangentAt(k); boat.position.set(v.x, 0.01 * Math.sin(t), v.z); boat.rotation.y = Math.atan2(-d.z, d.x) },
    stroll(t: number) { const a = -t * 0.42, x = PX + Math.cos(a) * R, z = PZ + Math.sin(a) * R; pair.position.set(x, 0.0245, z); pair.rotation.y = Math.atan2(Math.sin(a), -Math.cos(a)); dad.walk(t * 4.6, 0.42); dad.armL.rotation.set(-1.06, 0, 0.12); dad.armR.rotation.set(-1.06, 0, -0.12); dad.g.position.y = 0.002 * Math.abs(Math.sin(t * 4.6)); dad.head.rotation.x = 0.22 + 0.08 * Math.sin(t * 0.7); fist.position.y = 0.072 + 0.006 * Math.max(0, Math.sin(t * 5)) * Math.max(0, Math.sin(t * 0.8)) },
  }
}
