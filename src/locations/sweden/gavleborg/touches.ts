import { defineTouches } from '@/engine/touches'
import { windows } from '@/engine/things'
import { snowy } from '@/ui/arrivals'
import { part, pop } from '@/engine/ease'
import { star } from '@/locations/sweden/gavleborg/models'

export default defineTouches({
  arrival: snowy('#f2f4fa', '#c6cfe6'), found: 'choir',
  // A star in window after window.
  build(c) {
    const spots = windows(c, 60, c.kit.lit('#ff9a4a'))
    spots.forEach(([x, y, z], i) => {
      const a = (c.front * Math.PI) / 180, g = c.kit.live(c.root, x + Math.sin(a) * 0.15, y + 0.12, z + Math.cos(a) * 0.15), h = c.kit.halo(g, '#ffb14a', c.big * 0.7, 0, 0, 0, { strength: 0.6, always: true }), on = 0.1 + 0.85 * (i / spots.length)
      g.rotation.y = a; star(c.kit, g, 0.08 * c.big, 0, 0, 0, '#ffcf6a')
      c.every(() => { const k = part(c.night(), on, on + 0.05); g.visible = k > 0; g.scale.setScalar(Math.max(0.01, pop(k))); h.material.opacity = 0.6 * k })
    })
  },
  dusk: { sky: ['#1c2a66', '#6a6fb0'], seconds: 6 },
})
