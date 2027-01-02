import { ramp } from '@/engine/ease'
import { defineTouches, lantern } from '@/engine/touches'
import type { Arrival } from '@/ui/arrivals'

// The bridge is up, as usual. You wait at the bar, the deck goes past your nose, and then there is Hisingen.
const lift: Arrival = (w, h) => {
  const H = Math.ceil(h * 1.45), el = document.createElement('canvas'); el.width = Math.ceil(w); el.height = H; const c = el.getContext('2d')!, m = Math.min(w, h)
  c.fillStyle = '#e9e4da'; c.fillRect(0, 0, w, H); c.fillStyle = '#d6cfc1'; for (let y = 0; y < H; y += m * 0.16) c.fillRect(0, y, w, m * 0.035); for (let i = 0; i < 9; i++) { const x = ((i + 0.5) / 9) * w; c.fillStyle = '#c9c1b1'; c.fillRect(x - m * 0.02, 0, m * 0.04, H); c.fillStyle = '#f6f2ea'; c.fillRect(x - m * 0.02, 0, m * 0.01, H) }
  c.fillStyle = '#8b8d92'; c.fillRect(0, H - m * 0.16, w, m * 0.16); c.fillStyle = '#f0b23a'; c.fillRect(0, H - m * 0.19, w, m * 0.03); c.fillStyle = '#5d636b'; c.fillRect(0, H - m * 0.02, w, m * 0.02)
  return { seconds: 2.2, noise: 'wood', draw(q, k) {
    const up = ramp(k, 0.16, 0.95), y = h * 1.02 - H - up * h * 1.05 + h * 0.008 * Math.sin(ramp(k, 0, 0.16) * Math.PI * 3); q.drawImage(el, 0, y)
    // Two pylons, and the bar with its lamps in front of it all.
    const wide = m * 0.12, out = ramp(k, 0.7, 1) * wide * 1.3; for (const s of [0, 1]) { const x = s ? w - wide + out : -out; q.fillStyle = '#e8b98c'; q.fillRect(x, 0, wide, h); q.fillStyle = '#d09a6a'; q.fillRect(s ? x : x + wide * 0.8, 0, wide * 0.2, h); for (let i = 0; i < 9; i++) q.fillRect(x, (i / 9) * h, wide, h * 0.006) }
    const turn = -1.35 * ramp(k, 0.62, 0.95), n = 12, long = w * 0.98, t = m * 0.045; q.save(); q.translate(w * 0.01, h * 0.72 + out); q.rotate(turn); for (let i = 0; i < n; i++) { q.fillStyle = i % 2 ? '#ffffff' : '#d8202c'; q.fillRect((i / n) * long, -t / 2, long / n + 1, t) } for (let i = 1; i < 5; i++) { q.fillStyle = Math.floor(k * 14 + i) % 2 ? '#ff5a3a' : '#7a1a1a'; q.beginPath(); q.arc((i / 5) * long, -t, t * 0.42, 0, 7); q.fill() } q.restore()
  } }
}

export default defineTouches({
  arrival: lift,
  dusk: { sky: ['#47568e', '#ffbd8c'], seconds: 6 },
  // Under the edge, in the clay: a badger who has found out what it is good for. One of the tower's legs comes down through his ceiling.
  under(c) {
    const { kit } = c, g = c.flank(20, 0.34, 1.4); g.scale.setScalar(3.4); kit.ball(g, '#3a4046', 1, 0, 0.12, -0.5, 0.58, 0.5); kit.box(g, '#8b9aa3', 1.5, 0.07, 0.62, 0, -0.28, -0.12); kit.ball(g, '#82919b', 0.2, -0.66, -0.2, 0, 0.1, 0.2); kit.ball(g, '#94a2aa', 0.16, 0.7, -0.2, 0.02, 0.08, 0.2); kit.disk(g, '#e6e2d8', 0.1, 0.95, 0.45, -0.25, 0.04, 0.1, 18); kit.disk(g, '#8b9aa3', 0.14, 0.03, 0.45, -0.23, 0.04, 0.11, 18)
    // A shelf with what has been finished. None of it stands quite straight.
    kit.box(g, '#7a5a3c', 0.5, 0.025, 0.14, -0.4, 0.12, 0.02); for (const [x, color, s] of [[-0.58, '#c8704a', 1], [-0.43, '#7f9fb0', 0.8], [-0.29, '#d9b25a', 1.1]] as const) kit.lathe(g, color, [[0.03 * s, 0], [0.055 * s, 0.05 * s], [0.03 * s, 0.1 * s], [0.04 * s, 0.13 * s]], x + 0.02, 0.145, 0.03, 14).rotation.z = (s - 0.95) * 0.9
    kit.disk(g, '#6b4a30', 0.13, 0.1, 0.1, -0.21, 0.1, 0.1, 16); const wheel = kit.live(g, 0.1, -0.1, 0.1); kit.disk(wheel, '#a87c50', 0.13, 0.025, 0, 0, 0, 0.13, 20); kit.box(wheel, '#8a6240', 0.02, 0.004, 0.24, 0.05, 0.025, 0); const pot = kit.live(wheel, 0, 0.025, 0); kit.lathe(pot, '#93a3ad', [[0.05, 0], [0.075, 0.06], [0.045, 0.13], [0.055, 0.17], [0.045, 0.17], [0, 0.05]], 0, 0, 0, 18)
    const who = kit.live(g, -0.18, -0.21, 0.06); who.rotation.y = 0.95; kit.ball(who, '#5f6068', 0.12, 0, 0.12, 0, 0.14, 0.11); kit.ball(who, '#e9e4da', 0.085, 0, 0.11, 0.05, 0.1, 0.07); const head = kit.live(who, 0, 0.29, 0.03); kit.ball(head, '#f2efe8', 0.08, 0, 0, 0, 0.065, 0.085); for (const s of [-1, 1]) { kit.ball(head, '#26262c', 0.026, s * 0.04, 0.012, 0.03, 0.05, 0.066); kit.ball(head, '#ffffff', 0.008, s * 0.046, 0.014, 0.094); kit.ball(head, '#26262c', 0.024, s * 0.055, 0.062, -0.01) } kit.ball(head, '#26262c', 0.018, 0, -0.012, 0.088); const paws = [-1, 1].map((s) => { const q = kit.live(who, s * 0.085, 0.19, 0.03); kit.rod(q, '#4a4b52', [0, 0, 0], [0, -0.03, 0.15], 0.026); return q })
    lantern(c, kit.live(g), -0.05, 0.44, 0.02, { color: '#ffcf8a', size: 1.5, strength: 0.8 })
    // It grows, it is nearly beautiful, and then it sits down.
    c.every((t) => { const k = t % 12, up = ramp(k, 0.5, 6), flop = ramp(k, 7.4, 8), tall = 0.25 + 0.95 * up - 0.95 * flop; wheel.rotation.y = -t * 5; pot.scale.set(1.25 - 0.3 * up + 0.3 * flop, tall, 1.25 - 0.3 * up + 0.3 * flop); pot.rotation.z = 0.12 * Math.sin(t * 9) * ramp(k, 6, 7.4) * (1 - flop); paws.forEach((q, i) => { q.rotation.x = -0.25 * up + 0.25 * flop - 0.9 * (ramp(k, 8.2, 8.6) - ramp(k, 10.2, 10.8)) + 0.04 * Math.sin(t * 6 + i) }); head.rotation.x = 0.2 - 0.35 * (ramp(k, 8.4, 8.8) - ramp(k, 10.2, 10.8)); head.rotation.y = 0.25 * Math.sin(k * 6) * (ramp(k, 8.6, 8.9) - ramp(k, 9.9, 10.2)) })
  },
})
