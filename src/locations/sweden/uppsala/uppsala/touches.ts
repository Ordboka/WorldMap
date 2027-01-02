import { defineTouches, lamplighter, lantern, strewn } from '@/engine/touches'
import { TAU, dice, ramp } from '@/engine/ease'
import type { P3 } from '@/engine/kit'
import type { Arrival } from '@/ui/arrivals'
import { G, half, river } from './land'
import { EBONY, PURPLE } from './models'

/** A page of the Silver Bible, turned by somebody with clean hands. It is the Lord's Prayer in Gothic, in our letters. */
const page: Arrival = (w, h) => {
  const o = document.createElement('canvas'); o.width = Math.ceil(w); o.height = Math.ceil(h); const p = o.getContext('2d')!, silver = '#d9dee6'; p.fillStyle = '#5d2470'; p.fillRect(0, 0, w, h)
  for (let i = 0; i < 260; i++) { const x = dice(i, 1) * w, y = dice(i, 2) * h, r = (0.02 + 0.09 * dice(i, 3)) * Math.max(w, h), g = p.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, i % 2 ? '#8a4a9820' : '#35124426'); g.addColorStop(1, '#00000000'); p.fillStyle = g; p.fillRect(x - r, y - r, r * 2, r * 2) }
  // Fourteen lines or so, ruled first and then written, and silver arches along the bottom.
  const words = 'ATTA UNSAR ÞU IN HIMINAM · WEIHNAI NAMO ÞEIN · QIMAI ÞIUDINASSUS ÞEINS · WAIRÞAI WILJA ÞEINS · SWE IN HIMINA JAH ANA AIRÞAI · ', size = Math.max(26, Math.min(h * 0.062, w * 0.052)), step = size * 1.55, foot = h - size * 3.6; p.font = `600 ${size}px Georgia, "Times New Roman", serif`; p.textBaseline = 'middle'
  let n = 0; for (let y = size * 1.5; y < foot - size * 0.6; y += step) { p.strokeStyle = '#e8d4ff22'; p.lineWidth = 1; p.beginPath(); p.moveTo(0, y + size * 0.52); p.lineTo(w, y + size * 0.52); p.stroke(); for (let x = w * 0.06; x < w * 0.94; n++) { const c = words[n % words.length]; p.fillStyle = y < size * 2 ? '#e9bf5c' : dice(n, 4) > 0.86 ? '#a7a3b8' : silver; p.fillText(c, x, y); x += p.measureText(c).width + size * 0.16 } }
  const many = Math.max(4, Math.round(w / (size * 4))), wide = w / many; p.strokeStyle = silver; p.lineWidth = Math.max(2, size * 0.09); for (let i = 0; i < many; i++) { const x = (i + 0.5) * wide, r = wide * 0.36; p.beginPath(); p.arc(x, foot + r + size * 0.3, r, Math.PI, 0); p.lineTo(x + r, h + 9); p.moveTo(x - r, foot + r + size * 0.3); p.lineTo(x - r, h + 9); p.stroke(); p.fillStyle = '#e9bf5c'; p.beginPath(); p.arc(x, foot + r + size * 0.3, r * 0.22, 0, TAU); p.fill() }
  return { seconds: 1.9, noise: 'paper', draw(c, k) {
    const u = ramp(k, 0.16, 1), edge = w * (1 - u), lift = Math.sin(u * Math.PI), slices = 48; if (!u) { c.drawImage(o, 0, 0, w, h); return } if (u >= 1) return
    // Bound on the left. The loose edge comes up, over, and is gone.
    const cast = c.createLinearGradient(edge, 0, edge + w * 0.12, 0); cast.addColorStop(0, '#00000055'); cast.addColorStop(1, '#00000000'); c.fillStyle = cast; c.fillRect(edge, 0, w * 0.12, h)
    for (let i = 0; i < slices; i++) { const a = i / slices, b = (i + 1) / slices, bend = (v: number) => edge * (v + 0.16 * lift * Math.sin(v * Math.PI)), x0 = bend(a), x1 = bend(b), grow = 1 + 0.16 * lift * a * a; c.drawImage(o, a * o.width, 0, o.width / slices, o.height, x0, (h - h * grow) / 2, x1 - x0 + 1, h * grow); c.fillStyle = `rgba(20, 4, 28, ${(0.5 * lift * a).toFixed(3)})`; c.fillRect(x0, 0, x1 - x0 + 0.6, h) }
    c.fillStyle = '#e8d4ff'; c.fillRect(edge - 2, 0, 3, h)
  } }
}

export default defineTouches({
  arrival: page, found: 'zither', dusk: { sky: ['#3d3f8a', '#f7a06a'], seconds: 6 },
  // Half of the Silver Bible has been missing for centuries. It is under Uppsala, and somebody small is reading it.
  under(c) {
    const { kit } = c, leaf = (p: Parameters<typeof kit.group>[0], x: number, y: number, z: number, turn: number, s = 1) => { const g = kit.group(p, x, y, z); g.rotation.set(0, 0, turn); g.scale.setScalar(s); kit.box(g, PURPLE, 0.24, 0.32, 0.012, 0, -0.16, 0); for (let i = 0; i < 8; i++) kit.box(g, i ? '#d5dbe2' : '#e2b04a', 0.17 - 0.03 * dice(i, turn), 0.012, 0.006, 0, 0.1 - i * 0.034, 0.008); return g }
    strewn(c, 9, (g, i) => { leaf(g, 0, 0, 0.04, (dice(i, 6) - 0.5) * 1.6, 1.25) }, { from: -70, to: 74, top: 0.1, low: 0.5, seed: 3 })
    const g = c.flank(24, 0.3, 0.36); g.scale.setScalar(2); kit.ball(g, '#2c2830', 0.62, 0, 0.1, -0.36, 0.42, 0.42); kit.box(g, '#6d5b4c', 0.9, 0.06, 0.5, 0, -0.27, -0.08); for (let i = 0; i < 7; i++) { const q = kit.box(g, i % 2 ? PURPLE : '#7d3f8c', 0.24, 0.014, 0.17, 0.27, -0.21 + i * 0.015, -0.02); q.rotation.y = 0.25 * (dice(i, 2) - 0.5) }
    // A mouse, with glasses, on a cotton reel.
    const m = kit.live(g, -0.12, -0.21, 0.02), grey = '#a59a92'; kit.disk(m, '#d9a35c', 0.07, 0.016, 0, 0, 0); kit.disk(m, '#c9503f', 0.05, 0.05, 0, 0.016, 0); kit.disk(m, '#d9a35c', 0.07, 0.016, 0, 0.066, 0); kit.ball(m, grey, 0.07, 0, 0.15, 0, 0.085, 0.065); kit.tube(m, '#d9a79c', [[-0.05, 0.1, -0.03], [-0.13, 0.06, -0.02], [-0.17, 0.0, 0.02], [-0.22, 0.02, 0.03]], 0.009)
    const head = kit.live(m, 0.03, 0.25, 0.02); kit.ball(head, grey, 0.052, 0.0, 0, 0.01, 0.047, 0.055); kit.ball(head, '#3a2f38', 0.01, 0.02, -0.012, 0.064); for (const s of [-1, 1]) { kit.ball(head, '#d9a79c', 0.034, s * 0.045 - 0.01, 0.042, -0.01, 0.034, 0.01); kit.ring(head, EBONY, 0.018, 0.004, 0.012 + s * 0.021, 0.008, 0.06); kit.ball(head, EBONY, 0.006, 0.012 + s * 0.021, 0.008, 0.054) }
    const sheet = kit.live(m, 0.07, 0.15, 0.12); sheet.rotation.set(-0.5, 0.2, 0); leaf(sheet, 0, 0, 0, 0, 0.42); lantern(c, g, -0.34, 0.12, 0.08, { color: '#ffc873', size: 1.3, strength: 0.75 }); kit.rod(g, '#6b5a4a', [-0.34, 0.12, 0.08], [-0.34, 0.36, -0.02], 0.006)
    c.every((t) => { const line = (t * 0.45) % 1; head.rotation.y = lerpTo(line); head.rotation.x = 0.22 + 0.03 * Math.floor((t * 0.45) % 5); sheet.position.y = 0.15 + 0.004 * Math.sin(t * 1.7) })
  },
  // The lamps along the river, one after the other from the weir to the south.
  build(c) { const line = river.getSpacedPoints(300).filter((p) => p.z > -4.2 && p.z < 7); lamplighter(c, Array.from({ length: 14 }, (_, i): P3 => { const p = line[Math.round((i / 13) * (line.length - 1))], x = p.x + (i % 2 ? 1 : -1) * (half(p.z) + 0.19); return [x, Math.max(G, c.top(x, p.z)) + 0.2, p.z] }), { size: 0.6, strength: 0.75 }) },
})
/** Eyes go slowly along a line, and quickly back. */
const lerpTo = (k: number) => 0.42 - 0.5 * (k < 0.85 ? k / 0.85 : 1 - (k - 0.85) / 0.15)
