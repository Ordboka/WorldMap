import { defineTouches, lantern } from '@/engine/touches'
import { hear, passing } from '@/ui/arrivals'
import { cactus } from './models'

export default defineTouches({
  // Line 3 goes by, close up. Everything stops for it.
  arrival: hear('steel', passing((c, w, h, i) => {
    c.fillStyle = '#f0a62c'; c.fillRect(0, 0, w, h); c.fillStyle = '#2e6f6a'; c.fillRect(0, h * 0.8, w, h * 0.2); c.fillStyle = '#f7c869'; c.fillRect(0, h * 0.1, w, h * 0.02)
    const n = Math.max(3, Math.round(w / (h * 0.42))), s = w / n; for (let k = 0; k < n; k++) { const x = k * s + s * 0.08, door = (k + i) % 3 === 1; c.fillStyle = '#27303a'; c.beginPath(); c.roundRect(x, h * (door ? 0.16 : 0.2), s * 0.84, h * (door ? 0.72 : 0.38), 22); c.fill(); c.fillStyle = '#ffe9b4'; c.beginPath(); c.roundRect(x + 12, h * (door ? 0.18 : 0.22), s * 0.84 - 24, h * (door ? 0.66 : 0.34), 14); c.fill(); if (door) { c.fillStyle = '#27303a'; c.fillRect(x + s * 0.42 - 5, h * 0.16, 10, h * 0.7) } else if ((k + i) % 2) { c.fillStyle = '#4f8f56'; c.beginPath(); c.roundRect(x + s * 0.36, h * 0.3, s * 0.12, h * 0.26, 30); c.roundRect(x + s * 0.24, h * 0.36, s * 0.08, h * 0.1, 20); c.roundRect(x + s * 0.24, h * 0.43, s * 0.2, h * 0.04, 12); c.fill() } }
  })), found: 'bicycle', dusk: { sky: ['#4a3f8c', '#ffb45e'], seconds: 7 },
  // Under the edge, round to the right: a cactus that was put away for the winter in 1926. It has got used to it.
  under(c) {
    const { kit } = c, g = c.flank(46, 0.3, 0.36), low = kit.live(g); g.scale.setScalar(2); kit.ball(g, '#2c2830', 0.95, 0, 0.1, -0.42, 0.5, 0.5); kit.box(g, '#6d5b4c', 1.3, 0.06, 0.62, 0, -0.27, -0.12); for (const x of [-0.56, 0.56]) kit.box(g, '#7a5a3c', 0.05, 0.6, 0.05, x, -0.24, 0.1); kit.box(g, '#7a5a3c', 1.25, 0.05, 0.06, 0, 0.34, 0.1)
    for (const [i, x, h] of [[0, -0.32, 0.2], [1, 0.02, 0.44], [2, 0.34, 0.16]] as const) { kit.disk(g, '#b8683f', 0.055 + 0.03 * h, 0.09, x, -0.21, 0, 0.07 + 0.04 * h, 12); cactus(kit, g, h, i).position.set(x, -0.13, 0) } kit.rod(g, '#c8402f', [-0.07, 0.1, 0.07], [0.11, 0.1, 0.07], 0.03); kit.box(g, '#c8402f', 0.045, 0.14, 0.02, 0.07, -0.04, 0.09)
    lantern(c, low, -0.24, 0.17, 0.1, { color: '#ffb85c', size: 1.4, strength: 0.7 }); c.every((t) => { low.rotation.z = 0.05 * Math.sin(t * 1.2) })
  },
})
