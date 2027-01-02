import { defineTouches } from '@/engine/touches'
import { ashore } from '@/engine/things'
import { petals } from '@/ui/arrivals'
import { part } from '@/engine/ease'
import { ground } from '@/locations/sweden/kalmar/ground'
import { pumpkin } from '@/locations/sweden/kalmar/models'

const AUTUMN = ['#e8792b', '#f0b13a', '#b8432a', '#d9a02f']
export default defineTouches({
  arrival: petals(AUTUMN, { kind: 'leaf' }), found: 'willow',
  build(c) {
    // Every pumpkin gets a face when it is dark. The town of Kalmar has no room for one this big.
    const town = ground().spot('kalmar')
    for (let i = 0; i < 9; i++) { const [x, y, z] = ashore(c, -66 + i * 16.5); if (c.wet(x, z) || Math.hypot(x - town.x, z - town.z) < 1.3) continue; const a = (c.front * Math.PI) / 180, g = c.kit.live(c.root, x, y, z), on = 0.15 + 0.08 * i; g.scale.setScalar(c.big); pumpkin(c.kit, g, 0, 0, 0, 0.16, i); const face = c.kit.live(g); face.rotation.y = a; for (const s of [-1, 1]) c.kit.cone(face, c.kit.lit('#ffd86a'), 0.028, 0.05, s * 0.055, 0.125, 0.165, 3); c.kit.box(face, c.kit.lit('#ffd86a'), 0.12, 0.02, 0.02, 0, 0.07, 0.168); const h = c.kit.halo(face, '#ff9a3a', 1.1, 0, 0.1, 0.2, { strength: 0.7, always: true }); c.every((t) => { const k = part(c.night(), on, on + 0.1); face.visible = k > 0; h.material.opacity = k * (0.6 + 0.12 * Math.sin(t * 7 + i * 3)) }) }
  },
})
