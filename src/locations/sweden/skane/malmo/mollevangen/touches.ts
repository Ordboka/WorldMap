import { dice } from '@/engine/ease'
import { defineTouches } from '@/engine/touches'
import { tiles } from '@/ui/arrivals'

const FRUIT = ['#e8862c', '#d8402f', '#7fae3f', '#f0cf4a', '#8a3f6a']
// A stall on the square, full to the edges. The crates are sold one after the other, and behind them is the neighbourhood.
export default defineTouches({
  arrival: tiles(120, (c, s, x, y) => {
    c.fillStyle = '#8f6a42'; c.fillRect(0, 0, s, s); c.fillStyle = '#c79d68'; c.fillRect(3, 3, s - 6, s - 6); c.fillStyle = '#5f4329'; c.fillRect(11, 11, s - 22, s - 22)
    const i = Math.floor(dice(x, y) * 5), r = (s - 22) / 6; for (let k = 0; k < 9; k++) { const a = 11 + r * (1 + (k % 3) * 2), b = 11 + r * (1 + Math.floor(k / 3) * 2); c.fillStyle = FRUIT[i]; c.beginPath(); c.arc(a, b, r * 0.97, 0, 7); c.fill(); c.fillStyle = '#ffffff55'; c.beginPath(); c.arc(a - r * 0.3, b - r * 0.35, r * 0.24, 0, 7); c.fill(); c.fillStyle = '#3f6a34'; c.fillRect(a - 1.5, b - r * 0.95, 3, r * 0.4) }
  }, { from: [0.5, 1], fall: true, seconds: 1.9 }),
  found: 'wood', dusk: { sky: ['#54509a', '#ffab7c'], seconds: 8 },
})
