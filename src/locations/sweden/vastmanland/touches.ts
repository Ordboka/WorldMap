import { defineTouches, gallery, strewn } from '@/engine/touches'
import { cart, shuttle, walker } from '@/engine/things'
import { doors, hear } from '@/ui/arrivals'
import { dice } from '@/engine/ease'
import * as T from 'three'

export default defineTouches({
  arrival: hear('steel', doors((c, w, h, s) => { const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#9aa5ad'); g.addColorStop(0.5, '#c3ccd2'); g.addColorStop(1, '#7f8b94'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = '#5f6a73'; c.fillRect(0, h * 0.31, w, 5); c.fillRect(0, h * 0.68, w, 5); for (let i = 0; i < 9; i++) for (const y of [0.04, 0.96]) { c.beginPath(); c.arc((w * (i + 0.5)) / 9, h * y, 6, 0, 7); c.fill() } for (let i = -1; i < 9; i++) { c.fillStyle = i % 2 ? '#e2b52f' : '#25272c'; const x = s < 0 ? w - h * 0.07 : 0, y = (i / 8) * h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + h * 0.07, y + h * 0.06); c.lineTo(x + h * 0.07, y + h * 0.185); c.lineTo(x, y + h * 0.125); c.fill() } }, { seconds: 1.8, wait: 0.2 })),
  found: 'coin',
  under(c) {
    const a = gallery(c, { from: -50, to: 40, deep: 0.17, fall: 0.1 }), b = gallery(c, { from: 34, to: -40, deep: 0.43, fall: 0.07 }); walker(c, a, { coat: '#6b5a4a' }); shuttle(c, b, [cart(c, '#cfd8de'), cart(c, '#cfd8de')], { seconds: 26, rest: 5 })
    strewn(c, 16, (g, i) => { for (let k = 0; k < 3; k++) c.kit.mesh(g, new T.OctahedronGeometry(0.07 + 0.05 * dice(i, k)), c.kit.glow('#dfe8ee', '#8fa3b5', 0.35), (k - 1) * 0.09, dice(k, i) * 0.08, 0.05) }, { top: 0.42, low: 0.75 })
  },
})
