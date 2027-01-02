import { TAU, dice } from '@/engine/ease'
import type { P3 } from '@/engine/kit'
import { defineTouches, lamplighter, lantern } from '@/engine/touches'
import { doors } from '@/ui/arrivals'
import { barrel } from '../../gavleborg/gavle/models'

const LIME = ['#c9bfa8', '#bdb29a', '#d5ccb6', '#b3a892', '#cfc4ab']
export default defineTouches({
  // The gate in the wall, still shut, with roses round it.
  arrival: doors((c, w, h, s) => {
    const B = Math.max(34, h / 13), X = (u: number) => (s < 0 ? w - u : u), reach = Math.min(w * 0.72, h * 0.42), top = h * 0.36
    c.fillStyle = '#8f866f'; c.fillRect(0, 0, w, h)
    for (let j = 0; j * B < h; j++) for (let i = -1; i * B * 1.7 < w; i++) { const long = B * 1.7, x = i * long + (j % 2) * long * 0.5 + dice(i, j) * 5; c.fillStyle = LIME[Math.floor(dice(i + 9, j) * 5)]; c.beginPath(); c.roundRect(x + 2, j * B + 2, long - 4, B - 4, 6); c.fill() }
    const arch = (r: number) => { c.beginPath(); c.moveTo(X(0), h); c.lineTo(X(r), h); c.lineTo(X(r), top + h * 0.12); c.quadraticCurveTo(X(r * 0.92), top - (r - reach) - h * 0.1, X(0), top - (r - reach) - h * 0.16); c.closePath() }
    c.fillStyle = '#e4dcc8'; arch(reach * 1.13); c.fill(); c.strokeStyle = '#8f866f'; c.lineWidth = 3; for (let i = 0; i < 9; i++) { const y = top + h * 0.12 + i * B; c.beginPath(); c.moveTo(X(reach), y); c.lineTo(X(reach * 1.13), y); c.stroke() }
    c.save(); arch(reach); c.clip(); c.fillStyle = '#6f4c31'; c.fillRect(0, 0, w, h); for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#7a5537' : '#66452c'; c.fillRect(X((i + (s < 0 ? 1 : 0)) * (reach / 6)), 0, reach / 6 - 3, h) }
    for (const y of [0.42, 0.62, 0.84]) { c.fillStyle = '#2e2a2c'; c.fillRect(s < 0 ? X(reach) : X(reach * 0.14), h * y, reach * 0.86, h * 0.022); for (let i = 0; i < 6; i++) { c.fillStyle = '#5a5558'; c.beginPath(); c.arc(X(reach * (0.2 + i * 0.15)), h * (y + 0.011), h * 0.007, 0, TAU); c.fill() } } c.restore()
    c.strokeStyle = '#2e2a2c'; c.lineWidth = h * 0.012; c.beginPath(); c.arc(X(reach * 0.12), h * 0.66, h * 0.024, 0, TAU); c.stroke()
    for (let i = 0; i < 70; i++) { const k = i / 70, u = reach * (1.17 + 0.16 * Math.sin(k * 9)) + (dice(i, 1) - 0.5) * h * 0.12, y = h * (1.02 - 0.86 * k), q = h * (0.012 + 0.018 * dice(i, 2)); c.fillStyle = i % 3 === 2 ? ['#e0486a', '#f7a8bb', '#fff3e0'][Math.floor(dice(i, 5) * 3)] : i % 2 ? '#4f7d3f' : '#3f6b38'; c.beginPath(); c.arc(X(u), y, i % 3 === 2 ? q : q * 1.7, 0, TAU); c.fill(); if (i % 3 === 2) { c.fillStyle = '#0000001f'; c.beginPath(); c.arc(X(u), y, q * 0.45, 0, TAU); c.fill() } }
  }, { swing: true, seconds: 1.9 }),
  found: 'zither',
  dusk: { sky: ['#4a5cab', '#ff9a86'], seconds: 6 },
  // The lamps go on along the streets, one by one, from the harbour up to the gate.
  build: (c) => lamplighter(c, ([[1.9, 2.4], [1.5, 3.3], [3.3, 1.4], [2.4, 0.95], [0.75, 0.66], [-0.75, 1.55], [-2.05, 2.2], [-2.62, 1.5], [-2.9, 0.75], [-1.95, 0.35], [-0.6, -0.55], [1.0, -0.8], [2.35, -0.2], [-3.7, -0.45], [-2.5, -0.9], [-1.95, -1.6], [-1.05, -1.65], [-0.1, -2.2], [1.2, -2.7], [0.85, -3.6], [-4.9, 0.7], [-6.4, 0.65], [4.3, 1.3], [4.4, 0.0], [5.9, 0.65], [-5.9, -1.1]] as const).map(([x, z]): P3 => [x, c.top(x, z) + 0.2, z]), { size: 1.1, strength: 0.75 }),
  // Below every rich house was a vaulted cellar. Nobody has been down in this one for a while, except for the cat.
  under(c) {
    const { kit } = c; [-13, 0, 13].forEach((turn, n) => {
      const g = c.flank(turn, 0.38 + 0.02 * (n % 2), 0.7); g.scale.setScalar(1.9); const W = 0.5, o: [number, number][] = [[-W, -0.45], [W, -0.45]]; for (let i = 0; i <= 14; i++) { const a = (i / 14) * Math.PI; o.push([Math.cos(a) * W, Math.sin(a) * W * 0.75]) } kit.cut(g, '#2c2422', o, 0.05, 0, 0, -0.06)
      for (let i = 0; i <= 12; i++) { const a = (i / 12) * Math.PI, b = kit.box(g, LIME[(i + n) % 5], 0.15, 0.11, 0.2, 0, -0.055, 0); b.position.set(Math.cos(a) * (W + 0.05), Math.sin(a) * (W * 0.75 + 0.05), 0.02); b.rotation.z = a + Math.PI / 2 } for (const s of [-1, 1]) for (let i = 0; i < 4; i++) kit.box(g, LIME[(i + n + (s > 0 ? 2 : 0)) % 5], 0.12, 0.115, 0.2, s * (W + 0.05), -0.46 + i * 0.118, 0.02); kit.box(g, '#8d846f', 1.25, 0.06, 0.34, 0, -0.52, 0.06)
      if (n !== 1) for (const [x, y] of [[-0.28, 0], [0, 0], [0.28, 0], [-0.14, 0.235], [0.14, 0.235]]) { const b = barrel(kit, g, 0.125, 0.2); b.userData.live = false; b.rotation.x = Math.PI / 2; b.position.set(x, -0.335 + y, -0.02) }
      else { kit.box(g, '#8a6242', 0.36, 0.17, 0.16, -0.2, -0.46, 0.05); kit.box(g, '#4a4548', 0.03, 0.175, 0.165, -0.3, -0.46, 0.05); kit.box(g, '#4a4548', 0.03, 0.175, 0.165, -0.1, -0.46, 0.05); for (const [x, y] of [[0.2, 0], [0.34, 0], [0.27, 0.13]]) kit.ball(g, '#c4a26a', 0.085, x, -0.39 + y, 0.04, 0.075, 0.07); const cat = kit.live(g, -0.2, -0.29, 0.06), tail = kit.live(cat, -0.08, 0.02, 0); kit.ball(cat, '#e08a3a', 0.09, 0, 0.045, 0, 0.05, 0.055); kit.ball(cat, '#e08a3a', 0.045, 0.085, 0.075, 0.02); for (const s of [-1, 1]) kit.cone(cat, '#c9742c', 0.016, 0.035, 0.085 + s * 0.022, 0.105, 0.02, 4); kit.rod(tail, '#c9742c', [0, 0, 0], [-0.09, 0.07, 0], 0.014); c.every((t) => { cat.scale.y = 1 + 0.06 * Math.sin(t * 1.5); tail.rotation.z = 0.5 * Math.sin(t * 0.9) }) }
      lantern(c, g, 0, 0.22, 0.12, { color: '#ffb85c', size: 1.6, strength: 0.55 })
    })
  },
})
