import { lights, shuttle } from '@/engine/things'
import { defineTouches, gallery } from '@/engine/touches'
import { tiles } from '@/ui/arrivals'

export default defineTouches({
  // A wall of light bulbs that goes out from one end to the other, like the sign on the roof.
  arrival: tiles(54, (c, s, x, y) => {
    c.fillStyle = '#1b2233'; c.fillRect(0, 0, s, s); const m = s / 2, on = (x + y * 2) % 5 !== 3, g = c.createRadialGradient(m, m, 2, m, m, s * 0.5); g.addColorStop(0, on ? '#fffbe6' : '#59607a'); g.addColorStop(0.34, on ? '#ffd98a' : '#3b435c'); g.addColorStop(0.46, on ? '#ffb85c66' : '#2a314655'); g.addColorStop(1, '#1b223300'); c.fillStyle = g; c.fillRect(0, 0, s, s)
  }, { from: [0, 0.5], seconds: 1.9 }),
  found: 'accordion', dusk: { sky: ['#4a4a92', '#ffa46a'], seconds: 9 },
  // The commuter trains run through the rock, under the bedrooms.
  under(c) {
    const { kit } = c, way = gallery(c, { from: -46, to: 46, deep: 0.3, props: null, floor: '#6f6a68', back: '#4b4a52', wide: 0.56 })
    for (let i = 0; i < 30; i++) { const g = kit.group(c.root); way.put(g, (i + 0.5) / 30, { ahead: false }); kit.box(g, '#4a3c34', 0.05, 0.03, 0.4, 0, 0.005, 0) }
    for (let i = 0; i < 3; i++) { const g = kit.group(c.root); way.put(g, 0.44 + i * 0.06, { ahead: false, out: -0.2 }); kit.box(g, '#cfc8bc', 0.9, 0.09, 0.2); kit.box(g, '#8a5a34', 0.3, 0.05, 0.08, 0, 0.09, 0) }
    const car = (front: boolean, back: boolean) => (g: Parameters<typeof kit.box>[0]) => { kit.box(g, '#e9edf0', 0.72, 0.26, 0.24, 0, 0.06, 0); kit.box(g, '#1f5fae', 0.725, 0.06, 0.245, 0, 0.06, 0); kit.box(g, kit.lit('#ffe3a8'), 0.6, 0.09, 0.246, 0, 0.17, 0); for (const x of [-0.18, 0.18]) kit.box(g, '#1f5fae', 0.07, 0.2, 0.248, x, 0.08, 0); if (front || back) kit.box(g, '#26303f', 0.02, 0.12, 0.2, front ? 0.355 : -0.355, 0.17, 0) }
    shuttle(c, way, [car(true, false), car(false, false), car(false, false), car(false, true)], { seconds: 9, rest: 7, gap: 0.76 }); lights(c, way, 9, '#fff0c8', 0.6)
  },
})
