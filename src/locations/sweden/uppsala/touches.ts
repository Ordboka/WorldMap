import { defineTouches } from '@/engine/touches'
import { ashore } from '@/engine/things'
import { TAU, dice, part, ramp } from '@/engine/ease'
import type { Arrival } from '@/ui/arrivals'

/** Everybody's white cap, seen from a window above the crowd. At three o'clock they all go up in the air. */
const caps: Arrival = (w, h) => {
  const d = Math.max(96, Math.min(190, w * 0.1)), nx = Math.ceil(w / (d * 0.68)) + 2, ny = Math.ceil(h / (d * 0.6)) + 2, one = document.createElement('canvas'); one.width = one.height = Math.ceil(d * 1.1)
  const p = one.getContext('2d')!, disc = (r: number, colour: string | CanvasGradient, x = 0, y = 0) => { p.fillStyle = colour; p.beginPath(); p.arc(x, y, r * d, 0, TAU); p.fill() }, top = p.createRadialGradient(-d * 0.12, -d * 0.16, 0, 0, 0, d * 0.5); top.addColorStop(0, '#ffffff'); top.addColorStop(0.75, '#f3f1ea'); top.addColorStop(1, '#d5d3cf')
  p.translate(d * 0.55, d * 0.55); p.fillStyle = '#14161d'; p.beginPath(); p.ellipse(0, d * 0.36, d * 0.3, d * 0.17, 0, 0, TAU); p.fill(); disc(0.48, '#1c202b'); disc(0.46, top); disc(0.05, '#24539c', 0, d * 0.37); disc(0.028, '#f3bf2b', 0, d * 0.37); p.strokeStyle = '#0000001f'; p.lineWidth = 2; p.beginPath(); p.arc(0, 0, d * 0.34, 0, TAU); p.stroke()
  const all = Array.from({ length: nx * ny }, (_, i) => { const u = i % nx, v = Math.floor(i / nx); return { x: (u - 0.5 + (v % 2 ? 0.5 : 0)) * d * 0.68, y: (v - 0.5) * d * 0.6, a: (dice(u, v) - 0.5) * 0.9, late: 0.12 + 0.2 * dice(v, u), side: dice(u, v + 9) - 0.5, high: 0.8 + 0.5 * dice(u + 5, v) } }).reverse()
  return { seconds: 1.8, noise: 'petals', draw(c, k) {
    c.globalAlpha = 1 - ramp(k, 0.12, 0.3); c.fillStyle = '#1c202b'; c.fillRect(0, 0, w, h); c.globalAlpha = 1
    for (const { x, y, a, late, side, high } of all) { const u = part(k, late, late + 0.66); if (u >= 1) continue; const big = 1 + 0.5 * Math.sin(u * Math.PI * 0.6); c.save(); c.translate(x + side * d * 5 * u, y - h * 1.35 * high * u * (1.75 - 0.75 * u)); c.rotate(a + side * 9 * u); c.scale(big, big * (u ? 0.65 + 0.35 * Math.cos(u * 13 * side) : 1)); c.drawImage(one, -d * 0.55, -d * 0.55); c.restore() }
  } }
}

export default defineTouches({
  arrival: caps, found: 'choir', dusk: { sky: ['#3a3a86', '#f2a05a'], seconds: 7 },
  // The last of April: one bonfire after the other, all the way round. By day they would only be big sticks on the neighbours' land.
  build(c) {
    for (let i = 0; i < 11; i++) {
      const g = c.kit.live(c.root, ...ashore(c, -80 + i * 16)), on = 0.1 + 0.075 * i; g.scale.setScalar(c.big * 0.9)
      for (let k = 0; k < 6; k++) c.kit.rod(g, '#6b4a32', [0.17 * Math.cos(k * 1.05), 0, 0.17 * Math.sin(k * 1.05)], [0.02 * Math.cos(k), 0.3, 0.02 * Math.sin(k)], 0.02)
      const f = c.kit.live(g, 0, 0.04, 0), h = c.kit.halo(f, '#ff8a2e', 2.6, 0, 0.3, 0, { strength: 0.8, always: true }); c.kit.cone(f, c.kit.lit('#ff7a2a'), 0.15, 0.5, 0, 0, 0, 7); c.kit.cone(f, c.kit.lit('#ffd45a'), 0.085, 0.32, 0, 0, 0.05, 7)
      c.every((t) => { const n = c.night(), k = part(n, on, on + 0.12); g.visible = n > 0.02; f.visible = k > 0; f.scale.set(k, k * (1 + 0.16 * Math.sin(t * 9 + i * 2)), k); h.material.opacity = k * (0.7 + 0.1 * Math.sin(t * 11 + i)) })
    }
  },
})
