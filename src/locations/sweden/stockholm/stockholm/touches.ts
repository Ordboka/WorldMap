import { dice } from '@/engine/ease'
import { lights, shuttle, walker } from '@/engine/things'
import { defineTouches, gallery } from '@/engine/touches'
import { AMBER, railcar } from '@/locations/norway/vehicles'
import { tiles } from '@/ui/arrivals'

const BLUE = '#2456a8'
export default defineTouches({
  // Plattan falls away, one black-and-white triangle at a time.
  arrival: tiles(140, (c, s, x, y) => {
    c.fillStyle = ['#e9e7e1', '#e2e0da', '#efede8'][(x + y) % 3]; c.fillRect(0, 0, s, s); c.fillStyle = (x * 3 + y) % 4 ? '#33363c' : '#3c4047'; c.beginPath()
    if ((x + y) % 2) { c.moveTo(0, 0); c.lineTo(s, 0); c.lineTo(0, s) } else { c.moveTo(s, 0); c.lineTo(s, s); c.lineTo(0, s) } c.fill()
    c.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 16; i++) c.fillRect(dice(i, x) * s, dice(i, y + 9) * s, 2, 2)
  }, { fall: true }),
  found: 'rim', dusk: { sky: ['#4a4f9c', '#ff9f8a'], seconds: 8 },
  // Under the edge the blue leaves go on. This is the line that nobody has found on the map yet.
  under(c) {
    const { kit } = c, way = gallery(c, { from: -46, to: 46, deep: 0.17, props: null, floor: '#b9bdc4', back: '#f1f1ec', wide: 0.5 }), n = 26
    for (let i = 0; i < n; i++) { const g = kit.group(c.root); way.put(g, (i + 0.5) / n, { ahead: false, out: -0.14 }); if (i % 5 === 3) { kit.box(g, BLUE, 0.18, 0.24, 0.02, 0, 0.18, 0); kit.disk(g, BLUE, 0.07, 0.02, 0, 0.5, -0.01, 0.07, 14).rotation.x = Math.PI / 2; kit.box(g, BLUE, 0.22, 0.03, 0.02, 0, 0.53, 0); kit.box(g, BLUE, 0.26, 0.04, 0.02, 0.18, 0.34, 0); kit.box(g, BLUE, 0.05, 0.2, 0.02, -0.05, 0, 0); kit.box(g, BLUE, 0.05, 0.2, 0.02, 0.05, 0, 0); continue } kit.box(g, BLUE, 0.025, 0.64, 0.02); for (let k = 0; k < 5; k++) for (const s of [-1, 1]) { const q = kit.group(g, 0, 0.08 + k * 0.11 + 0.02 * dice(i, k), 0); q.rotation.z = s * -0.95; kit.cut(q, BLUE, [[0, 0], [0.04, 0.07], [0, 0.18], [-0.04, 0.07]], 0.02) } }
    lights(c, way, 7, '#fff0c8', 0.62); walker(c, way, { coat: '#f2c23a' }, { seconds: 58, light: '#fff0c8' })
    shuttle(c, way, [1, 0, -1].map((nose) => (g) => railcar(kit, g, { body: '#eceff1', roof: '#9aa3ad', doors: '#2f7fc8', rake: 0.25, form: 'metro', face: { round: 0.1, glass: [0.24, 0.94, 0.72, 0.02, 0.02, 0.02], posts: undefined, eyes: [[0.86, 0.27, 0.025, 0.07]], halo: true }, ring: '#f6fbff', name: { say: '@sl', ink: '#8fd0ff', on: '#151a22', up: 0.33, high: 0.13 }, sign: AMBER }, { to: '13 Norsborg', len: 0.72, h: 0.3, w: 0.24, nose: nose as 1 | 0 | -1 })), { seconds: 15, rest: 6, gap: 0.76 });
  },
})
