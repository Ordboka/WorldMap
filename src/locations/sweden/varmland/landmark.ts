import type { Landmark } from '@/engine/world'
import { doll, limb } from '../shared'
import { birch, log } from './models'

// A raft on the river, with a tent, a pole and nobody in a hurry.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#8f8a46', 0.54, 0.08, 0, -0.01, 0, 0.5, 24)
  kit.area(g, kit.water('#2b6f93', '#8fcbd6'), [[-0.5, 0.02], [-0.2, -0.16], [0.2, -0.13], [0.5, -0.06], [0.44, 0.24], [0.15, 0.4], [-0.2, 0.42], [-0.44, 0.26]], { y: 0.06, h: 0.02 })
  const raft = kit.group(g, 0.0, 0.1, 0.12); raft.rotation.y = 0.18
  for (let i = 0; i < 5; i++) log(kit, raft, 0.56, 0.036, i).position.set(0, 0, (i - 2) * 0.074)
  for (const x of [-0.19, 0.19]) { const o = log(kit, raft, 0.4, 0.028, 1); o.position.set(x, 0.055, 0); o.rotation.y = Math.PI / 2 }
  kit.cut(raft, '#e2702e', [[-0.13, 0], [0.13, 0], [0, 0.22]], 0.24, -0.06, 0.075, 0);
  const man = doll(kit, raft, '#2f6fae', { hair: '#e2c069', hat: '#e9dcc0' }), arm = limb(kit, man, '#2f6fae', 1); man.scale.setScalar(0.62); man.position.set(0.19, 0.07, 0.04); man.rotation.y = 0.4; arm.rotation.x = -1.3; kit.rod(raft, '#c9a26e', [0.27, -0.08, 0.16], [0.24, 0.52, 0.12], 0.013)
  for (const [x, z, h] of [[-0.3, -0.27, 0.72], [-0.02, -0.36, 0.86], [0.26, -0.28, 0.66]]) kit.spruce(g, x, z, h, 0.06, { color: '#26543f' })
  birch(kit, g, 0.42, -0.14, 0.52, 0.06, '#f0b92e'); birch(kit, g, -0.43, -0.06, 0.46, 0.06, '#e8a528')
}
export default landmark
