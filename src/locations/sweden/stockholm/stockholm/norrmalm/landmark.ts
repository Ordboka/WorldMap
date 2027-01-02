import type { Landmark } from '@/engine/world'
import { doll } from '../../../shared'

// Svampen on Stureplan: a mushroom of concrete for keeping dry under, and for finding each other. A lamp post with a clock would have done, but this is better.
const landmark: Landmark = (kit, spot) => {
  const g = kit.group(spot), stone = '#ece6d6'
  kit.disk(g, '#b5aea0', 0.5, 0.04, 0, 0, 0, 0.5, 30); for (let i = 0; i < 12; i++) kit.box(g, '#a29b8e', 0.012, 0.004, 0.42, 0.28 * Math.sin(i * 0.5236), 0.04, 0.28 * Math.cos(i * 0.5236)).rotation.y = i * 0.5236
  kit.lathe(g, stone, [[0.13, 0.04], [0.085, 0.14], [0.08, 0.42], [0.13, 0.5], [0.3, 0.56], [0.47, 0.575], [0.47, 0.61], [0.36, 0.665], [0.2, 0.71], [0, 0.73]], 0, 0, 0, 36)
  for (let i = 0; i < 10; i++) kit.ball(g, kit.glow('#fff0c0', '#ffe3a0'), 0.017, 0.38 * Math.cos(i * 0.6283), 0.56, 0.38 * Math.sin(i * 0.6283))
  ;([[-0.22, 0.2, 0.5, '#e0503c'], [0.2, 0.24, -0.5, '#3f7fc0'], [0.02, 0.32, 0.1, '#f2c23a']] as const).forEach(([x, z, turn, c]) => { const o = doll(kit, g, c, { hair: '#8a5a3a', trousers: '#3a4660' }); o.position.set(x, 0.04, z); o.rotation.y = turn; o.scale.setScalar(0.5); o.userData.live = false })
}
export default landmark
