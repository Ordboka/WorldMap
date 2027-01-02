import { dice } from '@/engine/ease'
import { defineTouches } from '@/engine/touches'
import { doors } from '@/ui/arrivals'

// Two gates of old brick, laid the Danish way. Malmö was inside its walls for a long time.
export default defineTouches({
  arrival: doors((c, w, h, side) => {
    const x0 = side < 0 ? 0 : w / 2, b = 46, r = 17; c.fillStyle = '#d8c4a4'; c.fillRect(x0, 0, w / 2 + 1, h)
    for (let j = 0; j * r < h; j++) for (let i = -1; i * b < w / 2 + b; i++) { const x = x0 + i * b + (j % 2) * (b / 2), a = Math.max(x0, x), e = Math.min(x0 + w / 2, x + b - 3); if (e > a) { c.fillStyle = ['#a9523c', '#9c4936', '#b8634a', '#8f4130'][Math.floor(dice(i + side * 40, j) * 4)]; c.fillRect(a, j * r, e - a, r - 3) } }
    // Half of a white arch on each side, which meet in the middle.
    c.strokeStyle = '#f1e6cc'; c.lineWidth = 12; for (const k of [0.26, 0.6]) { c.beginPath(); c.arc(w / 2, h * (k + 0.1), h * 0.1, side < 0 ? Math.PI / 2 : -Math.PI / 2, side < 0 ? Math.PI * 1.5 : Math.PI / 2); c.stroke() }
  }),
  found: 'church', dusk: { sky: ['#4b4f97', '#ffb070'], seconds: 8 },
})
