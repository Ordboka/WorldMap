import { defineTouches } from '@/engine/touches'
import { boards, doors, hear } from '@/ui/arrivals'

export default defineTouches({
  arrival: hear('latch', doors((c, w, h, s) => {
    boards(c, w, h, '#a5382a', { n: 8 }); const x = w * (s < 0 ? 0.14 : 0.14), y = h * 0.14; c.fillStyle = '#fbf6ea'; c.fillRect(0, 0, w, h * 0.05); c.fillRect(0, h * 0.95, w, h * 0.05); c.fillRect(s < 0 ? 0 : w - h * 0.05, 0, h * 0.05, h)
    c.fillRect(x, y, w * 0.72, h * 0.44); c.fillStyle = '#7f9fb0'; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) c.fillRect(x + w * (0.03 + i * 0.345), y + h * (0.025 + j * 0.205), w * 0.315, h * 0.185)
    c.fillStyle = '#2b2326'; c.beginPath(); c.arc(s < 0 ? w * 0.94 : w * 0.06, h * 0.6, h * 0.018, 0, 7); c.fill()
  }, { swing: true, seconds: 1.8 })),
  found: 'keyharp',
})
