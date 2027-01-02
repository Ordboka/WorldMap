import { defineTouches, gallery } from '@/engine/touches'
import { lights, shuttle } from '@/engine/things'
import { TAU, dice, part, ramp } from '@/engine/ease'
import type { Arrival } from '@/ui/arrivals'
import { cyclist } from '../models'

/** Down the slide of the power station: round two bends in the dark, past the coloured lights, and out into the day. */
const slide: Arrival = (w, h) => {
  const far = Math.hypot(w, h), N = 15, PAINT = ['#f0b429', '#1d3f63', '#e8588a', '#1d3f63', '#35a8c9', '#1d3f63']
  return { seconds: 1.9, noise: 'whirl', draw(c, k) {
    // Rings that come towards you. The further away, the more they lean into the next bend.
    const run = 5.5 * k + 4 * k * k, bend = (z: number) => { const f = (1 - Math.min(1, z)) * (1 - ramp(k, 0.55, 0.85)); return [w / 2 + w * 0.2 * f * Math.sin(k * 9), h / 2 + h * 0.13 * f * Math.cos(k * 6)] as const }, out = far * 0.62 * part(k, 0.5, 1) ** 3.2, [ex, ey] = bend(0)
    c.save(); c.beginPath(); c.rect(0, 0, w, h); if (out > 0.5) c.arc(ex, ey, out, 0, TAU, true); c.clip(); c.fillStyle = '#1d3f63'; c.fillRect(0, 0, w, h)
    for (let i = 0; i < N; i++) { const z = (i + 1 - (1 - (run % 1))) / N, u = 1 - z, r = far * 0.66 * Math.max(0, u) ** 2.4, n = i + Math.floor(run), [x, y] = bend(u ** 2); if (r < 2) continue; c.fillStyle = PAINT[((n % 6) + 6) % 6]; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.fillStyle = `rgba(8,20,40,${0.1 + 0.25 * z})`; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.strokeStyle = 'rgba(255,255,255,0.22)'; c.lineWidth = Math.max(1, r * 0.018); c.beginPath(); c.arc(x, y, r * 0.95, 3.6, 5.2); c.stroke() }
    c.restore()
    // A few drops, because there is water in it.
    c.fillStyle = 'rgba(205,240,250,0.85)'; for (let i = 0; i < 26; i++) { const u = (dice(i, 1) + k * (1.4 + dice(i, 2))) % 1, a = dice(i, 3) * TAU, d = far * 0.6 * u * u; if (d < out * 0.9 || k > 0.95) continue; c.beginPath(); c.arc(w / 2 + Math.cos(a) * d, h / 2 + Math.sin(a) * d, 2 + 9 * u, 0, TAU); c.fill() }
  } }
}

export default defineTouches({
  arrival: slide, found: 'bicycle', dusk: { sky: ['#4a4596', '#ffa56e'], seconds: 6 },
  // Under the town the current runs, and it cycles.
  under(c) {
    const way = gallery(c, { from: -52, to: 44, deep: 0.24, fall: 0.06 }), COAT = ['#c8503c', '#3f7fb0', '#d9a035', '#4f8a62', '#8a5a94', '#e8e23a']
    lights(c, way, 12, '#ffe08a'); shuttle(c, way, COAT.map((coat, i) => (g) => { const r = cyclist(c.kit, g, coat, { cap: i === 5 ? '#f4f6f7' : '#4a4650', moving: false }); r.scale.setScalar(1.25); r.userData.live = false; c.kit.ball(g, c.kit.lit('#fff2b0'), 0.03, 0.2, 0.22, 0) }), { seconds: 20, rest: 3, gap: 0.42 })
  },
})
