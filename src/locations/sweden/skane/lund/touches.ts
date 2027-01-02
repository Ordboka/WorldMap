import { dice, lerp, part, smooth } from '@/engine/ease'
import { defineTouches, gallery } from '@/engine/touches'
import { hear, type Arrival } from '@/ui/arrivals'

// The blackboard after the lecture. Somebody has worked something out on it, and here comes the wet sponge.
const board: Arrival = (w, h) => {
  const el = document.createElement('canvas'); el.width = Math.ceil(w); el.height = Math.ceil(h); const b = el.getContext('2d')!, s = Math.min(w, h) / 100, X = (x: number) => w / 2 + x * s, Y = (y: number) => h / 2 + y * s
  b.fillStyle = '#24493c'; b.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { b.fillStyle = `rgba(214,232,220,${0.012 + 0.02 * dice(i, 1)})`; b.beginPath(); b.ellipse(dice(i, 2) * w, dice(i, 3) * h, w * (0.06 + 0.12 * dice(i, 4)), h * 0.05, -0.2, 0, 7); b.fill() }
  const pen = (c: string, pts: [number, number][]) => { b.strokeStyle = c; b.beginPath(); pts.forEach(([x, y], i) => (i ? b.lineTo(X(x), Y(y)) : b.moveTo(X(x), Y(y)))); b.stroke() }, ring = (c: string, x: number, y: number, r: number, from = 0, to = 6.3) => pen(c, Array.from({ length: 40 }, (_, i): [number, number] => { const a = from + ((to - from) * i) / 39; return [x + r * Math.cos(a), y + r * Math.sin(a)] }))
  b.lineWidth = 0.75 * s; b.lineCap = b.lineJoin = 'round'
  // A clock that says a quarter past, two towers, and a few sums.
  ring('#f4f1e4', 0, -14, 17); for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; pen('#f4f1e4', [[14.5 * Math.cos(a), -14 + 14.5 * Math.sin(a)], [16 * Math.cos(a), -14 + 16 * Math.sin(a)]]) }
  pen('#f3d873', [[0, -14], [12.5, -14]]); pen('#f3d873', [[0, -14], [-6.5, -18]]); ring('#f3d873', 0, -14, 6, -1.57, 0)
  for (const x of [-37, -26]) { pen('#f4f1e4', [[x, 12], [x, -16], [x + 4.5, -27], [x + 9, -16], [x + 9, 12], [x, 12]]); pen('#f4f1e4', [[x, -16], [x + 9, -16]]); for (const y of [-11, -3]) for (const u of [2, 5.5]) pen('#f4f1e4', [[x + u, y + 5], [x + u, y], [x + u + 1.5, y], [x + u + 1.5, y + 5]]) }
  b.fillStyle = '#f4f1e4'; b.font = `italic ${7 * s}px Georgia, serif`; b.textAlign = 'center'; for (const [text, x, y] of [['8 + ¼ = 8', 0, 18], ['10¹⁵', 32, -22], ['λ = c / f', 32, -10], ['∴ kaffe', 32, 3]] as const) b.fillText(text, X(x), Y(y)); pen('#f29a8a', [[23, 5.5], [41, 5.5]])
  return { seconds: 2.1, noise: 'finger', draw(c, k) {
    c.drawImage(el, 0, 0); const rows = 4, r = h / rows / 2, u = part(k, 0.1, 0.96) * rows, now = Math.min(rows - 1, Math.floor(u)), f = smooth(u - now), at = (row: number, q: number) => (row % 2 ? lerp(w + r * 2, -r * 2, q) : lerp(-r * 2, w + r * 2, q)); if (u <= 0) return
    c.globalCompositeOperation = 'destination-out'; c.lineCap = 'round'; c.lineWidth = r * 2.35
    for (let row = 0; row <= now; row++) { c.beginPath(); c.moveTo(at(row, 0), (row * 2 + 1) * r); c.lineTo(at(row, row < now ? 1 : f), (row * 2 + 1) * r); c.stroke() }
    c.globalCompositeOperation = 'source-over'; const x = at(now, f), y = (now * 2 + 1) * r; if (u >= rows) return
    c.save(); c.translate(x, y); c.rotate(now % 2 ? 0.14 : -0.14); c.fillStyle = '#f2c14e'; c.beginPath(); c.roundRect(-r * 0.62, -r * 0.95, r * 1.24, r * 1.9, r * 0.2); c.fill(); c.fillStyle = '#d99f2f'; for (let i = 0; i < 14; i++) { c.beginPath(); c.arc((dice(i, 5) - 0.5) * r, (dice(i, 6) - 0.5) * r * 1.6, r * (0.03 + 0.05 * dice(i, 7)), 0, 7); c.fill() } c.restore()
  } }
}
export default defineTouches({
  arrival: hear('finger', board), found: 'organ', dusk: { sky: ['#5a63b4', '#ffa9a0'], seconds: 7 },
  // The laboratory at Brunnshög begins under the grass: a long straight tunnel, with electrons that are in a great hurry.
  under(c) {
    const { kit } = c, way = gallery(c, { from: -42, to: 40, deep: 0.2, high: 0.6, props: null, back: '#4d5560', floor: '#9aa0a6', wide: 0.55 })
    for (let i = 0; i < 17; i++) { const g = way.put(kit.group(c.root), (i + 0.7) / 18); kit.box(g, '#3f454d', 0.1, 0.16, 0.12); kit.rod(g, '#c4c9ce', [-0.34, 0.23, 0], [0.34, 0.23, 0], 0.03); kit.box(g, i % 3 ? '#e08a2e' : '#3f78b5', 0.3, 0.17, 0.2, 0, 0.145, 0) }
    const bunch = Array.from({ length: 5 }, (_, i) => { const o = kit.live(c.root); kit.ball(o, kit.lit('#9fe8ff'), 0.085 - i * 0.012, 0, 0, 0); return o })
    c.every((t) => bunch.forEach((o, i) => { const u = (t % 3.2) / 1.5 - i * 0.013; o.visible = u > 0 && u < 1; if (o.visible) way.put(o, u, { up: 0.35 }) }))
  },
})
