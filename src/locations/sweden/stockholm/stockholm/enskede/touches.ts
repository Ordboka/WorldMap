import { defineTouches } from '@/engine/touches'
import { doors } from '@/ui/arrivals'

export default defineTouches({
  // A garden gate between two hedges. It is not locked. Nothing is dug below: half of this place is a cemetery.
  arrival: doors((c, w, h, side) => {
    c.fillStyle = '#4f8a42'; c.fillRect(-w, -h, w * 3, h * 3); const s = Math.max(26, h / 22)
    for (let y = 0; y * s < h + s; y++) for (let x = -1; x * s < w + s; x++) { c.fillStyle = ['#5f9a4c', '#477d3c', '#6ba855', '#549045'][(x * 7 + y * 5 + 21) % 4]; c.beginPath(); c.arc((x + (y % 2) / 2) * s, y * s, s * 0.62, 0, 7); c.fill() }
    const n = 7, step = w / n, top = h * 0.34; c.fillStyle = '#e4ddcb'; c.fillRect(0, h * 0.5, w, h * 0.035); c.fillRect(0, h * 0.84, w, h * 0.035)
    for (let i = 0; i < n; i++) { const k = side < 0 ? i : n - 1 - i, x = i * step + step * 0.14, a = step * 0.72, y = top + (k / n) * h * 0.1; c.fillStyle = '#fbf8ee'; c.beginPath(); c.moveTo(x, h); c.lineTo(x, y); c.lineTo(x + a / 2, y - a * 0.6); c.lineTo(x + a, y); c.lineTo(x + a, h); c.fill() }
    c.fillStyle = '#3a3e46'; c.fillRect(side < 0 ? w - step * 0.95 : step * 0.2, h * 0.6, step * 0.75, h * 0.018)
  }, { swing: true, seconds: 1.7 }),
  found: 'wood', dusk: { sky: ['#47508f', '#ffb48c'], seconds: 8 },
})
