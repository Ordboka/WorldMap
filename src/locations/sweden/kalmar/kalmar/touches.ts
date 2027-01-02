import { TAU, lerp, part, ramp } from '@/engine/ease'
import { defineTouches, gallery } from '@/engine/touches'
import { hear, type Arrival } from '@/ui/arrivals'

/** The town is a key, it says on the ship. So here is the door: the key turns, and both halves swing in on a morning in July. */
const door: Arrival = (w, h) => ({ seconds: 2.1, noise: 'latch', draw(c, k) {
  const open = ramp(k, 0.42, 1), half = (w / 2) * Math.cos((open * Math.PI) / 2), lean = h * 0.16 * Math.sin((open * Math.PI) / 2), turn = ramp(k, 0.12, 0.36) * Math.PI / 2, s = Math.min(w, h)
  for (const m of [-1, 1]) {
    // One leaf of the door, from its hinge at the edge to the middle. It gets narrow, and its free side comes nearer.
    const at = (u: number, v: number): [number, number] => [w / 2 + m * (w / 2 - half * u), h / 2 + (v - 0.5) * (h + 2 * lean * u + 2)], quad = (u0: number, v0: number, u1: number, v1: number, fill: string) => { c.fillStyle = fill; c.beginPath(); c.moveTo(...at(u0, v0)); c.lineTo(...at(u1, v0)); c.lineTo(...at(u1, v1)); c.lineTo(...at(u0, v1)); c.fill() }
    if (half < 1) continue
    quad(0, 0, 1.004, 1, '#2f6f9e'); for (let i = 1; i < 5; i++) quad(i / 5 - 0.004, 0, i / 5 + 0.004, 1, '#28618c')
    for (const [a, b] of [[0.06, 0.36], [0.42, 0.6], [0.66, 0.94]]) { quad(0.12, a, 0.86, b, '#245a83'); quad(0.14, a + 0.012, 0.84, b - 0.012, '#3f86b6') }
    for (const v of [0.14, 0.83]) { quad(0, v, 0.5, v + 0.03, '#23303c'); quad(0.5, v + 0.005, 0.62, v + 0.025, '#23303c') } quad(0.985, 0, 1.004, 1, '#1f4f74')
    if (m > 0) { // The lock is on the right, and goes with it.
      const [x, y] = at(1, 0.5), squash = half / (w / 2), r = s * 0.13; c.save(); c.translate(x + r * 1.15 * squash, y); c.scale(squash, 1); c.fillStyle = '#b98a2c'; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); c.fillStyle = '#e8b63c'; c.beginPath(); c.arc(0, 0, r * 0.88, 0, TAU); c.fill()
      c.rotate(turn); c.fillStyle = '#2a2430'; c.fillRect(-r * 0.09, -r * 0.1, r * 0.18, r * 0.62); c.strokeStyle = '#f6d774'; c.lineWidth = r * 0.17; for (const [px, py] of [[0, -0.72], [-0.36, -0.36], [0.36, -0.36]]) { c.beginPath(); c.arc(px * r, py * r, r * 0.27, 0, TAU); c.stroke() } c.fillStyle = '#f6d774'; c.beginPath(); c.arc(0, 0, r * 0.24, 0, TAU); c.fill(); c.restore() }
  }
  // A little sun through the gap before it is wide.
  const g = ramp(k, 0.36, 0.5) * (1 - part(k, 0.55, 0.85)); if (g > 0) { const a = c.createLinearGradient(w / 2 - s * 0.3, 0, w / 2 + s * 0.3, 0); a.addColorStop(0, '#fff3c000'); a.addColorStop(0.5, `rgba(255,243,192,${0.8 * g})`); a.addColorStop(1, '#fff3c000'); c.fillStyle = a; c.fillRect(w / 2 - s * 0.3, 0, s * 0.6, h) }
} })
export default defineTouches({
  arrival: hear('latch', door), found: 'zither', dusk: { sky: ['#5a68b4', '#ffc49a'], seconds: 8 },
  // At the bottom of the sound: a bronze cannon, a shoal that lives next door, and a crab that has found a tin jar and will not say what is in it.
  under(c) {
    const { kit, root } = c, sea = gallery(c, { from: -34, to: 34, deep: 0.3, fall: 0.03, high: 0.8, back: '#1d5a74', floor: '#8f9a78', props: null }), place = (u: number, up = 0) => { const g = kit.live(root); sea.put(g, u, { up }); return g }
    { const g = place(0.62, 0.05), b = kit.lathe(g, '#6f9a86', [[0, -0.42], [0.07, -0.42], [0.095, -0.34], [0.085, 0], [0.07, 0.32], [0.085, 0.42], [0.045, 0.42], [0.045, 0.32], [0, 0.32]], 0, 0.08, 0, 14); b.rotation.z = -Math.PI / 2 + 0.12; for (const [x, r] of [[-0.55, 0.06], [-0.42, 0.045], [0.6, 0.055]]) kit.ball(g, '#4a4a50', r, x, r * 0.6, 0.06) }
    for (let i = 0; i < 16; i++) { const g = place(0.04 + i * 0.061, 0); for (let k = 0; k < 3; k++) { const q = kit.rod(g, ['#4f8a5a', '#6a9a4a', '#8a7a3a'][(i + k) % 3], [k * 0.05, -0.02, 0], [k * 0.05 + 0.03 * (k - 1), 0.16 + 0.05 * ((i * 3 + k) % 4), 0], 0.012); void q } }
    const fish = Array.from({ length: 9 }, (_, i) => { const g = kit.live(root), s = kit.group(g); kit.ball(s, ['#c9d6dc', '#a9bcc6', '#e0b060'][i % 3], 0.075, 0, 0, 0, 0.04, 0.025); kit.cone(s, ['#a9bcc6', '#8fa4b0', '#c89440'][i % 3], 0.035, 0.06, -0.1, 0, 0, 4).rotation.z = -Math.PI / 2; kit.ball(s, '#1f2228', 0.009, 0.045, 0.012, 0.02); return { g, i } })
    const crab = kit.live(root); kit.ball(crab, '#d9603c', 0.075, 0, 0.06, 0, 0.045, 0.055); for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) kit.rod(crab, '#d9603c', [s * 0.05, 0.05, 0.02 - i * 0.02], [s * 0.12, 0, 0.05 - i * 0.04], 0.009); kit.ball(crab, '#e8784c', 0.03, s * 0.08, 0.13, 0.03); kit.ball(crab, '#1f2228', 0.01, s * 0.025, 0.11, 0.045) } kit.disk(crab, '#4a4346', 0.05, 0.09, 0, 0.13, 0, 0.05, 14); kit.disk(crab, '#5a5254', 0.055, 0.025, 0, 0.215, 0, 0.055, 14)
    c.every((t) => {
      fish.forEach(({ g, i }) => { const k = (t / 50 + i * 0.021 + (i % 3) * 0.02) % 1, back = k > 0.5, u = back ? lerp(0.95, 0.05, part(k, 0.5, 1)) : lerp(0.05, 0.95, part(k, 0, 0.5)); sea.put(g, u, { up: 0.36 + 0.09 * (i % 4) + 0.03 * Math.sin(t * 1.4 + i) }); if (back) g.rotation.y += Math.PI; g.rotation.y += 0.2 * Math.sin(t * 6 + i) })
      const k = (t / 40) % 1; sea.put(crab, lerp(0.12, 0.42, 0.5 - 0.5 * Math.cos(k * TAU)), { up: 0.012 * Math.abs(Math.sin(t * 7)) }); crab.rotation.z = 0.06 * Math.sin(t * 7)
    })
  },
})
