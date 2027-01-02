import { defineTouches } from '@/engine/touches'
import { scroll } from '@/ui/arrivals'
import { TAU, dice } from '@/engine/ease'

export default defineTouches({
  arrival: scroll('#eef3ea', '#c9ab78', (c, w, h) => {
    c.fillStyle = '#cfe3ea'; c.fillRect(0, 0, w, h); const n = 90
    for (let i = 0; i < n; i++) { const x = dice(i, 1) * w, y = dice(i, 2) * h, r = (0.012 + 0.06 * dice(i, 3) ** 3) * Math.max(w, h); for (const [k, paint] of [[1.7, '#b9d8e4'], [1.3, '#a3cbdc'], [1, '#efe2b4']] as [number, string][]) { c.fillStyle = paint; c.beginPath(); for (let a = 0; a < 14; a++) { const t = (a / 14) * TAU, d = r * k * (0.75 + 0.45 * dice(a, i)); c.lineTo(x + Math.cos(t) * d * 1.3, y + Math.sin(t) * d) } c.closePath(); c.fill() } }
    c.strokeStyle = '#8a3a5a'; c.lineWidth = 2; c.setLineDash([14, 8]); c.beginPath(); c.moveTo(0, h * 0.6); c.bezierCurveTo(w * 0.3, h * 0.3, w * 0.6, h * 0.8, w, h * 0.35); c.stroke(); c.setLineDash([])
    c.translate(w * 0.82, h * 0.78); const u = Math.min(w, h) * 0.11; c.strokeStyle = '#8a3a5a'; c.beginPath(); c.arc(0, 0, u, 0, 7); c.stroke(); c.fillStyle = '#8a3a5a'; for (let i = 0; i < 8; i++) { c.rotate(Math.PI / 4); c.beginPath(); c.moveTo(0, -u * (i % 2 ? 1.25 : 0.7)); c.lineTo(u * 0.12, 0); c.lineTo(-u * 0.12, 0); c.fill() }
  }),
  found: 'steam',
})
