import { TAU, ramp } from '@/engine/ease'
import { defineTouches, lantern } from '@/engine/touches'
import type { Arrival } from '@/ui/arrivals'

/** The city of the sun opens like one: yellow all over, and then a hole with rays. */
const sunrise: Arrival = (w, h) => {
  const far = Math.hypot(w, h) * 0.5, x = w / 2, y = h * 0.52, N = 16
  return { seconds: 1.7, noise: 'petals', draw(c, k) {
    const open = ramp(k, 0.16, 1), r = far * 1.12 * open ** 1.5, turn = 0.5 * open, glow = c.createRadialGradient(x, y, 0, x, y, far); glow.addColorStop(0, '#fff0a8'); glow.addColorStop(0.35, '#ffd447'); glow.addColorStop(1, '#f59a2c')
    // The rays reach furthest and the hole follows them. Even-odd: what is inside both is open.
    const star = (size: number, deep: number) => { for (let i = 0; i <= N * 2; i++) { const a = turn + (i / (N * 2)) * TAU, q = size * (i % 2 ? 1 : deep); c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q) } c.closePath() }
    c.fillStyle = glow; c.beginPath(); c.rect(0, 0, w, h); if (r > 0.5) star(r, 1.4); c.fill('evenodd'); if (open >= 1) return
    c.fillStyle = '#fff6cf66'; c.beginPath(); for (let i = 0; i < N; i++) { const a = turn + ((i + 0.5) / N) * TAU; c.moveTo(x + Math.cos(a - 0.05) * (r * 1.4 + 12), y + Math.sin(a - 0.05) * (r * 1.4 + 12)); c.lineTo(x + Math.cos(a - 0.09) * far * 1.6, y + Math.sin(a - 0.09) * far * 1.6); c.lineTo(x + Math.cos(a + 0.09) * far * 1.6, y + Math.sin(a + 0.09) * far * 1.6); c.lineTo(x + Math.cos(a + 0.05) * (r * 1.4 + 12), y + Math.sin(a + 0.05) * (r * 1.4 + 12)); c.closePath() } c.fill()
  } }
}

export default defineTouches({
  arrival: sunrise, found: 'guitar', dusk: { sky: ['#4a5fb8', '#ffb06a'], seconds: 7 },
  // Under the edge, round to the left: what is left of the Sun's Inn, as the archaeologists found it. Somebody has forgotten to put the light out.
  under(c) {
    const { kit } = c, g = c.flank(-42, 0.3, 1.2), low = kit.live(g); g.scale.setScalar(2); kit.ball(g, '#2f2925', 0.95, 0, 0.1, -0.78, 0.5, 0.5); kit.box(g, '#8a7a68', 1.3, 0.06, 0.62, 0, -0.27, -0.12)
    for (let row = 0; row < 3; row++) for (let i = 0; i < 6 - row; i++) kit.box(g, ['#a59a8c', '#8f8578', '#b3a798'][(i + row) % 3], 0.13, 0.075, 0.12, -0.56 + i * 0.14 + (row % 2) * 0.07, -0.21 + row * 0.08, -0.16)
    kit.box(g, '#8a5a34', 0.42, 0.025, 0.2, 0.3, -0.04, 0.02); for (const x of [0.13, 0.47]) kit.box(g, '#6f4628', 0.03, 0.17, 0.16, x, -0.21, 0.02); for (const [x, s] of [[0.2, 1], [0.31, 0.9]] as const) { kit.disk(g, '#c9a06a', 0.035 * s, 0.075 * s, x, -0.015, 0.03, 0.03 * s, 12); kit.ring(g, '#c9a06a', 0.022, 0.007, x + 0.038 * s, 0.02, 0.03) }
    // A sign with a sun on it, a little the worse for wear.
    const sign = kit.group(g, -0.2, 0.12, -0.06); sign.rotation.z = -0.16; const plate = kit.disk(sign, '#5b7f9c', 0.13, 0.02, 0, 0, 0, 0.13, 24); plate.rotation.x = Math.PI / 2; const face = kit.disk(sign, '#f0b83a', 0.06, 0.03, 0, 0, 0, 0.06, 20); face.rotation.x = Math.PI / 2; for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU, r = kit.box(sign, '#f0b83a', 0.012, 0.03, 0.012, Math.cos(a) * 0.09, Math.sin(a) * 0.09, 0.02); r.rotation.z = a - Math.PI / 2 }
    lantern(c, low, 0.46, 0.12, 0.08, { color: '#ffcf5a', size: 1.4, strength: 0.7 }); c.every((t) => { low.rotation.z = 0.05 * Math.sin(t * 1.2) })
  },
})
