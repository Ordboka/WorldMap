import { ramp } from '@/engine/ease'
import { defineTouches, gallery } from '@/engine/touches'
import { shuttle } from '@/engine/things'
import { hear, type Arrival } from '@/ui/arrivals'
import { railcar } from '../../vehicles'

// The tower stands right in front of you, nine blocks of it. Then it turns, from the top down, and there is the city behind it.
const tower: Arrival = (w, h) => ({ seconds: 2, noise: 'steel', draw(c, k) {
  const n = 9, tall = h / n, bays = Math.max(6, Math.round(w / 130))
  for (let i = 0; i < n; i++) {
    const u = ramp(k, 0.05 + i * 0.045, 0.6 + i * 0.045), half = (w / 2) * Math.cos((u * Math.PI) / 2) * 1.02, y = i * tall, mid = w / 2 + w * 0.12 * Math.sin(u * Math.PI); if (half < 1) continue
    c.fillStyle = `rgb(${[247, 247, 243].map((v) => Math.round(v - 46 * u)).join()})`; c.fillRect(mid - half, y - 0.5, half * 2, tall + 1); c.fillStyle = '#8c99a3'; c.fillRect(mid - half * 0.94, y + tall * 0.93, half * 1.88, tall * 0.07)
    for (let f = 0; f < 3; f++) for (let b = 0; b < bays; b++) { const wide = (half * 2) / bays; c.fillStyle = (b * 5 + f * 3 + i * 7) % 11 < 2 ? '#ffd98a' : '#7fa3b8'; c.fillRect(mid - half + wide * (b + 0.14), y + tall * (0.09 + f * 0.28), wide * 0.72, tall * 0.16) }
  }
} })
export default defineTouches({
  arrival: hear('steel', tower), found: 'bicycle', dusk: { sky: ['#4a4a9c', '#ff9a6a'], seconds: 7 },
  // The City Tunnel: under the station, under the old town, and out at Hyllie on the way to Denmark.
  under(c) {
    const way = gallery(c, { from: -44, to: 38, deep: 0.2, fall: 0.06, high: 0.62, props: null, back: '#5b5f6b', floor: '#8a8d94', wide: 0.55 }), car = (nose: -1 | 0 | 1) => (g: Parameters<Parameters<typeof shuttle>[2][number]>[0]) => { const q = c.kit.group(g); railcar(c.kit, q, 'paga', { len: 0.98, h: 0.38, w: 0.34, nose }) }
    shuttle(c, way, [car(1), car(0), car(0), car(-1)], { seconds: 15, rest: 7, gap: 1.03, up: 0.04 })
  },
})
