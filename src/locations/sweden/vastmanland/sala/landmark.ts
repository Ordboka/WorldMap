import type { Landmark } from '@/engine/world'
import { home } from '../../shared'
import { birch, horse } from '../models'
import { SILVER, chunk, christina, oreBarrel } from './models'

// Queen Christina's shaft, the king's barrel, and somebody from Gotland who has come up to look at the summer.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#8dbb55', 0.56, 0.05, 0, 0, 0, 0.53, 26); kit.disk(g, '#97c35d', 0.5, 0.012, 0, 0.045, 0, 0.48, 26); kit.disk(g, '#1c1a20', 0.11, 0.006, -0.08, 0.056, -0.12, 0.11, 16)
  const c = christina(kit, g); c.scale.setScalar(0.46); c.position.set(-0.08, 0.055, -0.12)
  const b = oreBarrel(kit, g, '#2f64a8', true); b.scale.setScalar(0.62); b.position.set(-0.08, 0.085, -0.08); b.userData.live = false
  const h = horse(kit, g, '#b5763f', '#ead9ac'); h.scale.setScalar(0.62); h.position.set(0.17, 0.055, 0.24); h.rotation.y = -0.5; h.nod(0.4); h.traverse((o) => { o.userData.live = false })
  for (let i = 0; i < 9; i++) chunk(kit, g, -0.3 + 0.035 * Math.cos(i * 2.4) * Math.sqrt(i), 0.09 - 0.008 * i, 0.22 + 0.035 * Math.sin(i * 2.4) * Math.sqrt(i), 0.032, i); kit.ball(g, SILVER, 0.012, -0.3, 0.125, 0.22)
  home(kit, g, 'falu', 0.32, -0.08, { w: 0.13, d: 0.19, h: 0.11, y: 0.055, turn: -0.5, i: 0 }); birch(kit, g, -0.42, -0.02, 0.24, 0.055); birch(kit, g, 0.24, -0.33, 0.26, 0.055)
}
export default landmark
