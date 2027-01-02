import { defineTouches } from '@/engine/touches'
import { boards, doors, hear } from '@/ui/arrivals'

export default defineTouches({
  // The gates of a lock.
  arrival: hear('lock', doors((c, w, h, s) => { boards(c, w, h, '#4a4038', { n: 9 }); c.fillStyle = '#2f2823'; for (const y of [0.1, 0.36, 0.62]) c.fillRect(0, h * y, w, h * 0.055); c.fillStyle = '#e9e4d6'; c.fillRect(0, 0, w, h * 0.035); const g = c.createLinearGradient(0, h * 0.7, 0, h); g.addColorStop(0, '#3f7f8f00'); g.addColorStop(0.15, '#3f7f8fcc'); g.addColorStop(1, '#25586a'); c.fillStyle = g; c.fillRect(0, h * 0.7, w, h * 0.3); c.fillStyle = '#d9d2c0'; c.fillRect(s < 0 ? w - 10 : 0, 0, 10, h) }, { swing: true, seconds: 2 })),
  found: 'tram',
})
