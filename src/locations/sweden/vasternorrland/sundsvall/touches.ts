import { defineTouches, lantern } from '@/engine/touches'
import { tiles } from '@/ui/arrivals'

// A palace wall with all its windows, and it opens stone by stone. What a timber baron would like to hear is a trumpet.
const WALL = ['#e3b866', '#d9ab5a', '#e8c27a', '#dcb062', '#e5bd70', '#d6a856']
export default defineTouches({
  arrival: tiles(150, (c, s, x, y) => {
    c.fillStyle = WALL[x]; c.fillRect(0, 0, s, s); c.fillStyle = '#0000001c'; c.fillRect(0, s * 0.96, s, s * 0.04); c.fillRect(s * 0.97, 0, s * 0.03, s)
    if (y) { for (let i = 0; i < 2; i++) for (let k = 0; k < 2; k++) { c.fillStyle = (i + k + x) % 2 ? '#f6ecd6' : '#eadbb9'; c.fillRect(s * (0.03 + i * 0.48), s * (0.03 + k * 0.48), s * 0.45, s * 0.43) } return }
    c.fillStyle = '#f6ecd6'; c.fillRect(s * 0.24, s * 0.2, s * 0.52, s * 0.68); c.beginPath(); c.moveTo(s * 0.2, s * 0.2); c.lineTo(s * 0.5, s * 0.05); c.lineTo(s * 0.8, s * 0.2); c.fill(); c.fillRect(s * 0.18, s * 0.86, s * 0.64, s * 0.06)
    c.fillStyle = x % 3 === 1 ? '#ffd78a' : '#3d5068'; for (const i of [0, 1]) for (const k of [0, 1, 2]) c.fillRect(s * (0.3 + i * 0.21), s * (0.26 + k * 0.19), s * 0.19, s * 0.165)
  }, { fall: true, from: [0.5, 1], seconds: 2 }),
  found: 'trumpet',
  dusk: { sky: ['#2f4fa8', '#ffb072'], seconds: 6 },
  // Under the shore of Alnön, as far round as you can see from the front: the chamber where the magma waited. It is pale limestone now, and nearly cold.
  under(c) {
    const { kit } = c, g = c.flank(64, 0.34, 0.5), low = kit.live(g); g.scale.setScalar(2.2); kit.ball(g, '#2f2724', 1.45, 0, 0, -0.4, 0.62, 0.46)
    for (let i = 0; i < 5; i++) kit.ball(g, i % 2 ? '#e9e1cf' : '#8d8590', 1.12 - i * 0.05, 0, -0.42 + i * 0.075, -0.12 + i * 0.01, 0.075, 0.36)
    kit.ball(low, kit.lit('#ff7a3a'), 0.2, 0, -0.07, 0.1, 0.035, 0.14); lantern(c, low, 0, -0.03, 0.14, { color: '#ff8a4a', size: 1.5, strength: 0.6 })
    c.every((t) => low.scale.setScalar(1 + 0.05 * Math.sin(t * 0.8)))
  },
})
