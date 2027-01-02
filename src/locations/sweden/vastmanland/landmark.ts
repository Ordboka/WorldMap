import { TAU } from '@/engine/ease'
import type { Landmark } from '@/engine/world'
import { bale, robot } from './models'

// The first robot from Västerås, in a field of wheat, with what the town was famous for before that: a cucumber.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#d9a53c', 0.52, 0.07, 0, 0, 0, 0.5, 26)
  for (let i = 0; i < 30; i++) { const a = (i / 30) * TAU; kit.cone(g, i % 2 ? '#f0c14c' : '#e2ac3a', 0.035, 0.12, Math.cos(a) * 0.46, 0.06, Math.sin(a) * 0.46, 5) }
  const { g: bot, wrist, reach } = robot(kit, g); bot.position.set(-0.14, 0.07, 0); bot.scale.setScalar(1.45); reach(0.36, 0.5, 0.1, 0.5)
  const c = kit.group(wrist, 0.09, 0.02, 0); c.rotation.set(0, 1.1, 0.25); kit.ball(c, '#3f8f3a', 0.17, 0, 0, 0, 0.052, 0.052); for (let i = 0; i < 6; i++) kit.ball(c, '#6db554', 0.014, -0.11 + i * 0.045, 0.045 - Math.abs(i - 2.5) * 0.004, i % 2 ? 0.022 : -0.022); kit.ball(c, '#f2cf3f', 0.026, 0.172, 0, 0, 0.022)
  bale(kit, g, 0.24, 0.25, 0.07, 0.5); bale(kit, g, 0.1, 0.36, 0.07, 1.4)
}
export default landmark
