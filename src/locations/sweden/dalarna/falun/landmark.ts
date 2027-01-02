import type { Landmark } from '@/engine/world'
import { creutz, wheelhouse } from './models'

// The pit in small, with the headframe and its wheelhouse on the rim. The ground round it is green, because on the county's page it is Midsummer.
const landmark: Landmark = (kit, g) => {
  const X = -0.2, Z = 0.14, S = 0.44, H = 0.3
  kit.lathe(g, '#8f9a5c', [[S * 1.8, -0.08], [S * 1.45, 0.14], [S * 1.12, H], [S, H]], X, 0, Z, 26)
  for (const [a, y, b, h, c] of [[1, H, 0.88, 0.23, '#d0913f'], [0.88, 0.23, 0.78, 0.225, '#c9905a'], [0.78, 0.225, 0.64, 0.15, '#b0683c'], [0.64, 0.15, 0.52, 0.145, '#a35436'], [0.52, 0.145, 0.02, 0.1, '#6e4a3a']] as const) kit.lathe(g, c, [[S * a, y], [S * b, h]], X, 0, Z, 26)
  for (let i = 0; i < 20; i++) { const [p, q] = [i, i + 1].map((k) => [X + Math.cos((k / 20) * Math.PI * 2) * S * 1.06, Z + Math.sin((k / 20) * Math.PI * 2) * S * 1.06]); kit.rod(g, '#9b3a2c', [p[0], H + 0.035, p[1]], [q[0], H + 0.035, q[1]], 0.005); kit.rod(g, '#9b3a2c', [p[0], H - 0.01, p[1]], [p[0], H + 0.04, p[1]], 0.006) }
  kit.disk(g, '#8f9a5c', 0.36, H + 0.08, 0.34, -0.08, -0.2, 0.27, 18)
  const c = creutz(kit, g), w = wheelhouse(kit, g); c.scale.setScalar(0.42); c.position.set(0.22, H, -0.2); c.rotation.y = 0.12; w.scale.setScalar(0.4); w.position.set(0.47, H, -0.28); w.rotation.y = 0.12
}
export default landmark
