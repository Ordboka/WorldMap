import { lights, shuttle } from '@/engine/things'
import { defineTouches, gallery } from '@/engine/touches'
import { tiles } from '@/ui/arrivals'
import { metrocar } from '../models'

export default defineTouches({
  // The floor of Plattan, one triangle after another.
  arrival: tiles(66, (c, s) => {
    c.fillStyle = '#eeeade'; c.fillRect(0, 0, s, s); c.fillStyle = '#34373f'; c.beginPath(); c.moveTo(0, s); c.lineTo(s / 2, 0); c.lineTo(s, s); c.closePath(); c.fill()
  }, { from: [0, 1], seconds: 1.8 }),
  found: 'trumpet', dusk: { sky: ['#3d4690', '#ff9fa0'], seconds: 8 },
  // Every line of the metro meets down here.
  under(c) {
    const { kit } = c, way = gallery(c, { from: -48, to: 44, deep: 0.3, props: null, floor: '#55565c', back: '#dfe6ea', wide: 0.56 })
    for (let i = 0; i < 4; i++) { const g = kit.group(c.root); way.put(g, 0.41 + i * 0.06, { ahead: false, out: -0.2 }); kit.box(g, '#c9c4ba', 0.9, 0.09, 0.2); kit.box(g, '#f4f1e6', 0.9, 0.012, 0.03, 0, 0.09, 0.07); kit.box(g, '#8a5a34', 0.26, 0.05, 0.07, 0, 0.09, -0.03) }
    shuttle(c, way, [0, 1, 1, 2].map((n) => (g: Parameters<typeof metrocar>[1]) => { const o = kit.group(g); o.scale.setScalar(1.35); metrocar(kit, o, n) }), { seconds: 8, rest: 6, gap: 0.68 }); lights(c, way, 9, '#f2f7ff', 0.6)
  },
})
