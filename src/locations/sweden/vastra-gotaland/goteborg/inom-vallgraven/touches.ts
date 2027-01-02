import { dice, ramp } from '@/engine/ease'
import { defineTouches, lantern } from '@/engine/touches'
import type { Arrival } from '@/ui/arrivals'

// Everybody down. You lie flat in the boat with granite going past your nose, and then the bridge ends.
const bridge: Arrival = (w, h) => {
  const N = 9, cx = w / 2, cy = h * 0.52, big = Math.hypot(w, h), A = 1, SEA = 0.34
  /** The mouth of an arch that stands `s` pixels to the unit, bent back along the water. */
  const mouth = (c: CanvasRenderingContext2D, s: number, back = false) => { const y = cy + SEA * s; if (back) { c.moveTo(cx - A * s, y); c.lineTo(cx + A * s, y); c.ellipse(cx, cy, A * s, 0.72 * s, 0, 0, Math.PI, true) } else { c.moveTo(cx + A * s, y); c.lineTo(cx - A * s, y); c.ellipse(cx, cy, A * s, 0.72 * s, 0, Math.PI, 0) } c.closePath() }
  return { seconds: 2.1, noise: 'hollow', draw(c, k) {
    const u = ramp(k, 0.06, 1), at = u * u * (3 - 2 * u) * (N + 0.1), size = (i: number) => { const d = i - at; return d < 0.02 ? big * 60 : Math.min(big * 60, (big * 0.95) / d) }
    for (let i = N - 1; i >= 0; i--) {
      const s0 = size(i), s1 = size(i + 1); if (s1 > big * 3) continue; const lit = (i + 1) / N, v = 26 + 74 * lit * lit + 9 * dice(i, 4), y0 = cy + SEA * s0, y1 = cy + SEA * s1
      c.beginPath(); mouth(c, s0); mouth(c, s1, true); c.fillStyle = `rgb(${v + 6},${v + 3},${v})`; c.fill()
      // Joints between the stones, and what the water throws up on them.
      c.lineWidth = Math.max(1, s1 * 0.012); c.strokeStyle = `rgba(12,12,14,${0.55 - 0.25 * lit})`; c.beginPath(); mouth(c, s1); c.stroke(); c.beginPath(); for (let q = 0; q < 9; q++) { const a = Math.PI * (1 + (q + (i % 2) * 0.5) / 9), e = Math.min(s0, s1 * 6); c.moveTo(cx + Math.cos(a) * s1, cy + Math.sin(a) * 0.72 * s1); c.lineTo(cx + Math.cos(a) * e, cy + Math.sin(a) * 0.72 * e) } c.stroke()
      c.strokeStyle = `rgba(150,205,225,${0.1 + 0.3 * lit})`; c.lineWidth = Math.max(1, s1 * 0.02); for (let q = 0; q < 4; q++) { const a = Math.PI * (1.12 + 0.25 * q + 0.05 * Math.sin(k * 9 + q + i)), m = s1 * 1.06; c.beginPath(); c.ellipse(cx, cy, m, m * 0.72, 0, a, a + 0.16); c.stroke() }
      c.fillStyle = `rgb(${18 + 40 * lit},${44 + 74 * lit},${58 + 90 * lit})`; c.beginPath(); c.moveTo(cx - A * s0, y0); c.lineTo(cx - A * s1, y1); c.lineTo(cx + A * s1, y1); c.lineTo(cx + A * s0, y0); c.fill(); c.fillStyle = `rgba(214,238,246,${0.12 + 0.4 * lit})`; for (let q = 0; q < 5; q++) c.fillRect(cx + (dice(i, q) - 0.5) * 1.5 * s1, y1 + (Math.min(y0, h) - y1) * (0.15 + 0.17 * q), s1 * (0.1 + 0.2 * dice(q, i)), Math.max(1, s1 * 0.012))
    }
  } }
}

export default defineTouches({
  arrival: bridge,
  dusk: { sky: ['#3f5a8c', '#ffc59a'], seconds: 6 },
  // Under the edge, in a room in the old wall: a guard nobody told. The wall over his head was taken down two hundred years ago, and he is still on duty.
  under(c) {
    const { kit } = c, g = c.flank(24, 0.36, 1.4), STONE = ['#8f8a80', '#7f7a72', '#9a948a']; g.scale.setScalar(3.3); kit.ball(g, '#27231f', 1, 0, 0.1, -0.5, 0.56, 0.5); kit.box(g, '#6f6a62', 1.5, 0.06, 0.6, 0, -0.27, -0.12); for (let i = 0; i < 11; i++) { const a = Math.PI * (i / 10), b = kit.box(g, STONE[i % 3], 0.2, 0.17, 0.16, Math.cos(a) * 0.72, -0.02 + Math.sin(a) * 0.66, 0.14); b.rotation.z = a - Math.PI / 2 } for (const s of [-1, 1]) kit.box(g, STONE[1], 0.18, 0.2, 0.16, s * 0.72, -0.21, 0.02)
    // His gun, which has been polished every day, with the washing on it. Balls in a heap, and coffee.
    const gun = kit.group(g, 0.34, -0.06, 0.02); gun.rotation.z = 0.12; kit.rod(gun, '#3a3f47', [-0.24, 0, 0], [0.3, 0, 0], 0.062); kit.rod(gun, '#3a3f47', [0.27, 0, 0], [0.32, 0, 0], 0.075); kit.ball(gun, '#3a3f47', 0.05, -0.27, 0, 0); for (const z of [-0.09, 0.09]) { const w = kit.disk(g, '#6b4a30', 0.09, 0.03, 0.28, -0.12, z, 0.09, 16); w.rotation.x = Math.PI / 2 } for (const [x, color] of [[0.02, '#c8402f'], [0.13, '#f3efe2']] as const) kit.box(gun, color, 0.07, 0.13, 0.012, x, -0.08, 0.072)
    for (const [x, y] of [[-0.66, 0], [-0.56, 0], [-0.61, 0.08]]) kit.ball(g, '#33373e', 0.05, x, -0.16 + y, 0.12)
    kit.box(g, '#8a6444', 0.2, 0.13, 0.16, 0.02, -0.21, 0.12); kit.lathe(g, '#b87a4a', [[0.045, 0], [0.05, 0.03], [0.03, 0.08], [0.034, 0.1]], 0.05, -0.08, 0.12, 12); kit.disk(g, '#fbf7ea', 0.024, 0.035, -0.04, -0.08, 0.14, 0.02, 12)
    const who = kit.person(g, -0.24, -0.21, 0, { coat: '#2f5fa8', trousers: '#e9c85a', hair: '#d9d4c8', size: 0.78 }).g; who.rotation.y = 0.35; kit.ball(who, '#e6e1d4', 0.06, 0, 0.35, 0.06, 0.085, 0.04); kit.disk(who, '#22242c', 0.1, 0.05, 0, 0.455, 0, 0.13, 3); const glass = kit.live(who, 0.05, 0.43, 0.09), tube = kit.rod(glass, '#d8a83c', [0, 0, 0], [0, 0, 0.2], 0.018); kit.rod(glass, '#a87a28', [0, 0, 0.18], [0, 0, 0.29], 0.025); tube.userData.live = true
    const steam = [0, 1, 2].map(() => kit.live(g)); steam.forEach((m) => kit.ball(m, kit.lit('#e9e6dd'), 0.018)); const mole = kit.live(g, -0.44, -0.21, 0.1); kit.ball(mole, '#4a4038', 0.07, 0, 0.05, 0, 0.1, 0.06); kit.ball(mole, '#e8a5a0', 0.018, 0, 0.1, 0.058); for (const s of [-1, 1]) { kit.ball(mole, '#e8b5a8', 0.022, s * 0.06, 0.05, 0.045); kit.ball(mole, '#15151a', 0.007, s * 0.022, 0.125, 0.048) }
    lantern(c, kit.live(g), 0, 0.42, 0.04, { color: '#ffcf8a', size: 1.5, strength: 0.8 })
    c.every((t) => { const k = t % 11, up = ramp(k, 5, 5.5) - ramp(k, 8.6, 9), spy = 1 - (ramp(k, 5.6, 6) - ramp(k, 9.4, 9.9)); glass.visible = spy > 0.05; glass.scale.setScalar(Math.max(0.01, spy)); glass.rotation.x = -0.1 + 0.05 * Math.sin(t * 0.9); who.rotation.y = 0.35 + 0.55 * Math.sin(t * 0.55) * spy + 0.75 * (1 - spy); who.position.y = -0.21 + 0.03 * Math.abs(Math.sin(ramp(k, 5.5, 5.9) * Math.PI)); mole.scale.setScalar(Math.max(0.01, up)); mole.rotation.y = 0.5 * Math.sin(t * 2) * up; steam.forEach((m, i) => { const u = (t * 0.3 + i / 3) % 1; m.position.set(0.05 + 0.02 * Math.sin(t * 2 + i * 2), 0.04 + 0.18 * u, 0.12); m.scale.setScalar(Math.max(0.01, Math.sin(u * Math.PI))) }) })
  },
})
