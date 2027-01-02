import { TAU } from '@/engine/ease'
import type { Landmark } from '@/engine/world'
import * as T from 'three'

// The whale of the museum with his mouth open, out on the grass. Somebody is sitting in there.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#8a8f7a', 0.56, 0.06, 0, -0.01, 0, 0.55, 28); kit.disk(g, '#8dbb4e', 0.53, 0.012, 0, 0.045, 0, 0.53, 28)
  const skin = '#4f5d70', belly = '#b9b5ac', blue = '#2f4fa8', star = kit.lit('#ffd76a'), w = kit.group(g, -0.06, 0.06, 0.06); w.rotation.y = -0.35
  kit.box(w, '#6b4a30', 0.66, 0.03, 0.16, -0.08, 0.02, 0); const hull = kit.lathe(w, skin, [[0, -0.5], [0.025, -0.44], [0.06, -0.33], [0.13, -0.14], [0.165, 0.02], [0.168, 0.1]], 0, 0.2, 0, 20); hull.rotation.z = -Math.PI / 2; kit.ball(w, belly, 0.25, -0.05, 0.15, 0, 0.11, 0.145); kit.disk(w, blue, 0.15, 0.02, 0.1, 0.2, 0, 0.15, 20).rotation.z = Math.PI / 2
  for (const s of [-1, 1]) { const f = kit.ball(w, skin, 0.11, -0.46, 0.22, s * 0.09, 0.018, 0.06); f.rotation.y = s * 0.6; kit.ball(w, skin, 0.1, -0.06, 0.09, s * 0.17, 0.018, 0.045).rotation.y = -s * 0.5; kit.ball(w, '#ffffff', 0.022, 0.07, 0.25, s * 0.147); kit.ball(w, '#1d1d22', 0.013, 0.078, 0.25, s * 0.16) } kit.cut(w, skin, [[-0.3, 0], [-0.2, 0], [-0.29, 0.07]], 0.016, 0, 0.27, -0.008)
  const half = (up: boolean) => new T.SphereGeometry(0.165, 20, 10, 0, TAU, up ? 0 : Math.PI / 2, Math.PI / 2), lower = kit.mesh(w, half(false), belly, 0.1, 0.18, 0); lower.scale.set(2.3, 0.72, 0.95); kit.disk(w, blue, 0.15, 0.006, 0.1, 0.178, 0, 0.15, 24).scale.x = 2.25; kit.box(w, '#b8323c', 0.3, 0.008, 0.1, 0.26, 0.183, 0)
  const jaw = kit.group(w, 0.06, 0.2, 0); jaw.rotation.z = 0.62; kit.mesh(jaw, half(true), skin, 0.04, 0, 0).scale.set(2.3, 0.8, 0.95); kit.disk(jaw, blue, 0.15, 0.006, 0.04, -0.004, 0, 0.15, 24).scale.x = 2.25
  for (let i = 0; i < 10; i++) kit.ball(jaw, star, 0.012, 0.0 + 0.033 * i, -0.008, 0.095 * Math.sin(i * 2.2)); for (let i = 0; i < 12; i++) { const a = -1.2 + i * 0.218; kit.box(jaw, '#e9e2cf', 0.012, 0.04, 0.012, 0.04 + Math.cos(a) * 0.335, -0.035, Math.sin(a) * 0.14) }
  const who = kit.person(w, 0.36, 0.185, 0, { coat: '#c8402f', hair: '#d9b25a', size: 0.32, turn: 1.2 }).g; who.traverse((o) => { o.userData.live = false })
  for (const [x, z, s] of [[-0.3, -0.3, 1], [-0.05, -0.41, 0.85], [0.3, -0.31, 1.05]] as const) { kit.rod(g, '#7a5236', [x, 0.05, z], [x, 0.05 + 0.13 * s, z], 0.016); kit.ball(g, s === 0.85 ? '#f0b3c4' : '#8cc63f', 0.085 * s, x, 0.05 + 0.2 * s, z, 0.095 * s) }
}
export default landmark
