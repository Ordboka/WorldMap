import { dice } from '@/engine/ease'
import { defineTouches, lantern } from '@/engine/touches'
import { passing } from '@/ui/arrivals'
import { PLANK, cod } from './models'

// One has to let the tram go first. White above, blue below, rain on the windows, and people inside who are drier than you.
export default defineTouches({
  arrival: passing((c, w, h, i) => {
    c.fillStyle = '#f3f6f7'; c.fillRect(0, 0, w, h); c.fillStyle = '#c3ccd1'; c.fillRect(0, 0, w, h * 0.07); c.fillStyle = '#2f9fdc'; c.fillRect(0, h * 0.66, w, h * 0.27); c.fillStyle = '#1f6fa8'; c.fillRect(0, h * 0.66, w, h * 0.02); c.fillStyle = '#2b2f38'; c.fillRect(0, h * 0.93, w, h * 0.07)
    const door = i % 2 ? 0.36 : 0.64, pane = (x: number, y: number, a: number, b: number, who: number) => {
      const g = c.createLinearGradient(0, y, 0, y + b); g.addColorStop(0, '#4a5a68'); g.addColorStop(1, '#8a8478'); c.save(); c.beginPath(); c.roundRect(x, y, a, b, h * 0.025); c.fillStyle = g; c.fill(); c.clip(); c.fillStyle = '#ffe6b033'; c.fillRect(x, y, a, b * 0.2)
      const coat = ['#c8402f', '#e9b63e', '#3f7fb5', '#4c7d62', '#7d5a93'][who % 5], m = x + a * (0.35 + 0.3 * dice(who, 2)), r = h * 0.055; c.fillStyle = coat; c.beginPath(); c.ellipse(m, y + b * 1.02, r * 1.9, b * 0.36, 0, 0, 7); c.fill(); c.fillStyle = '#efc49c'; c.beginPath(); c.arc(m, y + b * 0.52, r, 0, 7); c.fill(); c.fillStyle = ['#6d4630', '#d9b25a', '#2f2622'][who % 3]; c.beginPath(); c.arc(m, y + b * 0.49, r * 1.06, Math.PI, 0); c.fill()
      for (let k = 0; k < 70; k++) { const u = x + dice(k, who) * a, v = y + dice(k, who + 9) * b, q = h * (0.002 + 0.005 * dice(k, 4)); c.fillStyle = '#dbe8efaa'; c.beginPath(); c.arc(u, v, q, 0, 7); c.fill(); if (k % 7 === 0) { c.fillStyle = '#dbe8ef55'; c.fillRect(u - q * 0.6, v - h * 0.07 * dice(k, 5), q * 1.2, h * 0.07 * dice(k, 5)) } } c.restore() }
    for (const [k, x] of [0.03, 0.31, 0.75].entries()) { const a = 0.22, b = Math.abs(x + a / 2 - door) < 0.2 ? 0 : a; if (b) pane(w * x, h * 0.16, w * b, h * 0.4, i * 3 + k) }
    c.fillStyle = '#dfe6e9'; c.fillRect(w * (door - 0.085), h * 0.1, w * 0.17, h * 0.83); for (const s of [0, 1]) pane(w * (door - 0.075 + s * 0.08), h * 0.15, w * 0.068, h * 0.66, i * 5 + s + 2)
  }, { cars: 3, seconds: 2.1 }),
  found: 'tram', dusk: { sky: ['#3d5f8f', '#ffb27a'], seconds: 6 },
  // Under the edge, to the right: down in the blue clay two cod have come across a tea set from China. Hardly used.
  under(c) {
    const { kit } = c, g = c.flank(44, 0.3, 0.5); g.scale.setScalar(2); kit.ball(g, '#26343c', 1.0, 0, 0.1, -0.46, 0.5, 0.5); kit.box(g, '#4a5a60', 1.3, 0.06, 0.6, 0, -0.27, -0.12); for (const x of [-0.6, 0.6]) kit.box(g, PLANK, 0.05, 0.62, 0.05, x, -0.25, 0.08); kit.box(g, PLANK, 1.3, 0.05, 0.06, 0, 0.35, 0.08)
    kit.box(g, '#a87b4c', 0.4, 0.2, 0.26, 0, -0.21, 0.02); kit.box(g, '#8a6238', 0.42, 0.02, 0.28, 0, -0.02, 0.02); kit.ball(g, '#ffffff', 0.055, 0, 0.045, 0.02, 0.045); kit.disk(g, '#3f6fc0', 0.057, 0.012, 0, 0.04, 0.02, 0.057, 14); kit.ball(g, '#3f6fc0', 0.012, 0, 0.095, 0.02); kit.rod(g, '#ffffff', [0.05, 0.04, 0.02], [0.09, 0.075, 0.02], 0.01); for (const s of [-1, 1]) { kit.disk(g, '#ffffff', 0.05, 0.008, s * 0.13, 0, 0.06, 0.054, 14); kit.disk(g, '#ffffff', 0.02, 0.03, s * 0.13, 0.008, 0.06, 0.032, 12) } for (let i = 0; i < 6; i++) kit.disk(g, i % 2 ? '#3f6fc0' : '#ffffff', 0.07, 0.012, -0.46, -0.21 + i * 0.013, 0.05, 0.075, 16)
    const lamp = kit.live(g), fish = [-1, 1].map((s) => { const f = cod(kit, g, s < 0 ? '#8f9a86' : '#a08f78'); f.position.set(s * 0.33, 0.06, 0.04); f.rotation.y = s < 0 ? 0 : Math.PI; f.scale.setScalar(1.15); return f }); lantern(c, lamp, 0, 0.26, 0.06, { color: '#ffd08a', size: 1.5, strength: 0.75 })
    c.every((t) => fish.forEach((f, i) => { f.position.y = 0.07 + 0.012 * Math.sin(t * 1.4 + i * 2); f.rotation.z = -0.16 * Math.max(0, Math.sin(t * 0.7 + i * 3)); f.jaw.rotation.z = -0.35 * Math.max(0, Math.sin(t * 2.3 + i * 3)); f.tail.rotation.y = 0.3 * Math.sin(t * 3 + i) }))
  },
})
