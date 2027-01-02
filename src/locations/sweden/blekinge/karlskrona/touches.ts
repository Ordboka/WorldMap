import { TAU, ramp } from '@/engine/ease'
import { defineTouches, lantern } from '@/engine/touches'
import type { Arrival } from '@/ui/arrivals'

/** The harbour at Kungsholmen: a round wall of granite, seen from above, whose two gates swing open and let one in. */
const gates: Arrival = (w, h) => {
  const far = Math.hypot(w, h) * 0.56, x = w / 2, y = h * 0.5, N = 26
  return { seconds: 1.8, noise: 'mirrors', draw(c, k) {
    if (k >= 1) return; const open = ramp(k, 0.12, 0.98), turn = (Math.PI / 2) * open, u = Math.min(w, h) * 0.055
    // Each half is a leaf of planks with a rim of stone, hinged at the edge of the picture.
    for (const s of [-1, 1]) {
      c.save(); c.translate(x + s * far, y); c.scale(Math.max(0.0001, Math.cos(turn)), 1 + 0.12 * Math.sin(turn)); c.translate(-s * far, 0); c.beginPath(); c.arc(0, 0, far, -Math.PI / 2, Math.PI / 2, s < 0); c.closePath(); c.rect(-1, -far, 2, far * 2); c.fillStyle = '#8a6845'; c.fill(); c.clip()
      c.fillStyle = '#8a6845'; c.fillRect(s < 0 ? -far : -1, -far, far + 1, far * 2); c.strokeStyle = '#6b4d33'; c.lineWidth = Math.max(1, u * 0.12); c.beginPath(); for (let i = 1; i * u * 1.5 < far; i++) { c.moveTo(s * i * u * 1.5, -far); c.lineTo(s * i * u * 1.5, far) } c.stroke(); c.fillStyle = '#3a3634'; for (const q of [-0.36, 0.3]) c.fillRect(s < 0 ? -far : -1, q * h, far + 1, u * 0.7)
      c.fillStyle = '#e9c25a'; for (const q of [-0.36, 0.3]) for (let i = 0; i * u * 3 < far; i++) { c.beginPath(); c.arc(s * (u + i * u * 3), q * h + u * 0.35, u * 0.17, 0, TAU); c.fill() }
      for (let i = 0; i < N; i++) { const a = (i / N) * TAU; c.fillStyle = i % 2 ? '#b8aea6' : '#a39992'; c.beginPath(); c.arc(0, 0, far, a, a + TAU / N); c.arc(0, 0, far - u * 1.6, a + TAU / N, a, true); c.fill() } c.fillStyle = '#2b2a2e'; if (s > 0) { c.beginPath(); c.arc(u * 1.1, 0, u * 0.42, 0, TAU); c.fill(); c.fillRect(u * 0.95, 0, u * 0.3, u * 0.9) }
      c.restore()
    }
  } }
}

export default defineTouches({
  arrival: gates, found: 'trumpet', dusk: { sky: ['#3f5aa8', '#ffb489'], seconds: 7 },
  // Under the edge: the bottom of the sea, a wreck like the one that the museum shows through the windows of its tunnel, and the lamp of a diver who has forgotten the time.
  under(c) {
    const { kit } = c, g = c.flank(-34, 0.35, 1.2), low = kit.live(g), fish = kit.live(g); g.scale.setScalar(2); kit.ball(g, '#1f3d4f', 0.95, 0, 0.1, -0.78, 0.52, 0.5); kit.box(g, '#6f7f7c', 1.3, 0.06, 0.62, 0, -0.27, -0.12)
    const w = kit.group(g, 0.06, -0.24, -0.08); w.rotation.set(0.12, 0.12, -0.13); for (let i = 0; i < 7; i++) { const x = -0.36 + i * 0.12, h = 0.2 + 0.05 * Math.abs(i - 3); for (const s of [-1, 1]) { kit.rod(w, '#5a4232', [x, 0, 0], [x, h * 0.5, s * 0.1], 0.013); kit.rod(w, '#6b4f3a', [x, h * 0.5, s * 0.1], [x, h, s * 0.085], 0.011) } } kit.box(w, '#5a4232', 0.86, 0.03, 0.04, 0, -0.01, 0); for (const y of [0.06, 0.11]) kit.box(w, '#6b4f3a', 0.72, 0.026, 0.012, -0.02, y, 0.09 + y * 0.12); kit.rod(w, '#6b4f3a', [0.4, 0.06, 0], [0.58, 0.2, 0], 0.012)
    kit.ball(w, '#d8b04a', 0.035, 0.5, 0.2, 0.0); for (const [x, h] of [[-0.55, 0.16], [-0.5, 0.11], [0.6, 0.13]] as const) kit.rod(g, '#4f7a4a', [x, -0.22, 0.06], [x + 0.03, -0.22 + h, 0.06], 0.012); for (let i = 0; i < 3; i++) { const f = kit.group(fish, i * 0.13, (i % 2) * 0.06, 0); kit.ball(f, '#cfd8dc', 0.036, 0, 0, 0, 0.017, 0.012); kit.cone(f, '#cfd8dc', 0.018, 0.03, -0.05, 0, 0, 4).rotation.z = -Math.PI / 2 }
    lantern(c, low, -0.3, 0.1, 0.12, { color: '#bfe8ff', size: 1.4, strength: 0.7 }); c.every((t) => { fish.position.set(-0.3 + 0.35 * Math.sin(t * 0.5), 0.16 + 0.03 * Math.sin(t * 1.3), 0.12); fish.rotation.y = Math.cos(t * 0.5) > 0 ? 0 : Math.PI; low.rotation.z = 0.04 * Math.sin(t * 1.2) })
  },
})
