import { defineTouches, lantern } from '@/engine/touches'
import { tiles } from '@/ui/arrivals'
import { rabbit } from './models'

const YELLOW = ['#f6cf2e', '#fbdc4e', '#eec022', '#f3c936', '#fad542', '#e9b91c']
export default defineTouches({
  // Something large and yellow is in the way. It is covered in shingles, and they come off.
  arrival: tiles(92, (c, s, x, y) => { c.fillStyle = YELLOW[(x + y * 2) % 6]; c.fillRect(0, 0, s, s); c.fillStyle = '#a8790a55'; c.fillRect(0, s * 0.92, s, s * 0.08); c.fillRect(0, 0, s * 0.03, s); c.strokeStyle = '#b9860f44'; c.lineWidth = s * 0.012; for (const k of [0.24, 0.47, 0.71]) { c.beginPath(); c.moveTo(s * (k + 0.02 * x), s * 0.05); c.lineTo(s * (k - 0.015 * x), s * 0.9); c.stroke() } c.fillStyle = '#7a5a1a'; c.beginPath(); c.arc(s * 0.5, s * 0.12, s * 0.025, 0, 7); c.fill() }, { fall: true, brick: true, from: [0.5, 1], seconds: 1.9 }),
  found: 'anvil', dusk: { sky: ['#3f5aa8', '#ffb27c'], seconds: 6 },
  // Under the edge, round to the left: nobody has ever asked where it went when the summer was over.
  under(c) {
    const { kit } = c, g = c.flank(-46, 0.32, 0.36), low = kit.live(g); g.scale.setScalar(2); kit.ball(g, '#33261f', 0.95, 0, 0.1, -0.42, 0.5, 0.5); kit.box(g, '#7a5f45', 1.2, 0.06, 0.8, 0, -0.27, 0.06); for (let i = 0; i < 26; i++) { const q = kit.box(g, i % 2 ? '#e2c25e' : '#cfa94a', 0.16, 0.014, 0.014, -0.34 + 0.68 * ((i * 0.37) % 1), -0.2 + 0.012 * (i % 3), 0.12 + 0.3 * ((i * 0.61) % 1)); q.rotation.y = i }
    const r = rabbit(kit, g); r.scale.setScalar(0.5); r.position.set(-0.27, -0.065, 0.25); r.rotation.set(0, 0.12, -1.42); r.head.rotation.set(0.1, 0, 0.22); r.ears.forEach((e, i) => (e.rotation.z = i ? -0.35 : 0.1)); r.arms.forEach((a, i) => (a.rotation.z = (i ? 1 : -1) * 0.15))
    lantern(c, low, 0.52, 0.18, 0.3, { color: '#ffb85c', size: 1.4, strength: 0.7 }); c.every((t) => { r.body.scale.y = 1 + 0.02 * Math.sin(t * 1.4); low.rotation.z = 0.05 * Math.sin(t * 1.3) })
  },
})
