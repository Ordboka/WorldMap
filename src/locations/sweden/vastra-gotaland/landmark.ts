import type { Landmark } from '@/engine/world'
import { GRANITE, lobster } from './models'

// A lobster with something to say, on a rock of pink granite with the sea around it.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, kit.water('#2f86b0', '#7fccd8'), 0.54, 0.05, 0, 0, 0, 0.52, 28); kit.ball(g, GRANITE[0], 0.4, 0, 0.04, 0, 0.17, 0.33); kit.ball(g, GRANITE[1], 0.24, 0.17, 0.05, 0.12, 0.13); kit.ball(g, GRANITE[2], 0.2, -0.22, 0.04, 0.08, 0.12)
  const l = lobster(kit, g, '#c8362a', '#e2574a', '#f0a07a'); l.position.set(0, 0.24, -0.02); l.scale.setScalar(1.75); l.rotation.set(-0.95, 0.2, 0, 'YXZ'); l.claws.forEach(({ c }, i) => { c.rotation.set(-0.35, (i ? 1 : -1) * 0.5, 0) })
}
export default landmark
