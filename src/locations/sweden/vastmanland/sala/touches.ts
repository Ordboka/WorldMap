import { TAU, dice, lerp, part, ramp, smooth } from '@/engine/ease'
import { defineTouches, gallery, lantern } from '@/engine/touches'
import type { Arrival } from '@/ui/arrivals'
import { horse } from '../models'

/** The last metres of the way up: you stand in the barrel, the rock goes down past you with its lamps, and above you is a round piece of October. */
const hoisted: Arrival = (w, h) => {
  const rock = document.createElement('canvas'), H = Math.ceil(h * 1.5); rock.width = w; rock.height = H
  { const c = rock.getContext('2d')!; c.fillStyle = '#4b4552'; c.fillRect(0, 0, w, H); const n = 9, m = 12; for (let j = 0; j < m; j++) for (let i = -1; i < n; i++) { const x = ((i + (j % 2) * 0.5) * w) / (n - 1), y = (j * H) / m; c.fillStyle = ['#5a5360', '#514a58', '#645c69', '#48414f'][Math.floor(dice(i + 2, j) * 4)]; c.beginPath(); c.moveTo(x + 4, y + 6 * dice(i, j)); c.lineTo(x + w / (n - 1) - 3, y + 3); c.lineTo(x + w / (n - 1) - 6 * dice(j, i), y + H / m - 4); c.lineTo(x + 3, y + H / m - 3); c.fill() }
    c.strokeStyle = '#dfe9ee'; c.lineWidth = 4; c.lineJoin = 'round'; for (let i = 0; i < 9; i++) { let x = dice(i, 5) * w, y = dice(i, 6) * H; c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 6; k++) c.lineTo((x += 18 + 26 * dice(i, k)), (y += 46 * (dice(k, i) - 0.4))); c.stroke() } }
  const small = Math.min(w, h) * 0.1, full = Math.hypot(w, h) * 0.9
  return { seconds: 2.2, noise: 'mine', draw(c, k) {
    const go = smooth(part(k, 0.05, 0.95)) * H * 0.9, x = w / 2 + 10 * Math.sin(k * 9) * (1 - k), y = lerp(h * 0.3, h * 0.5, ramp(k, 0.3, 1)), r = small * (0.7 + k) + full * ramp(k, 0.38, 1) ** 2.2
    for (const s of [0, 1]) c.drawImage(rock, 0, go - s * H + (h - H))
    if (go > H - h) c.drawImage(rock, 0, go - 2 * H + (h - H))
    // Lamps on both sides, going the other way.
    for (let i = 0; i < 4; i++) for (const s of [0.13, 0.87]) { const ly = go * 1.15 + (i * h) / 2.2 - h * 1.1, lx = w * s, g = c.createRadialGradient(lx, ly, 0, lx, ly, h * 0.26); g.addColorStop(0, '#ffd98acc'); g.addColorStop(0.08, '#ffb85c88'); g.addColorStop(1, '#ffb85c00'); c.fillStyle = g; c.fillRect(lx - h * 0.26, ly - h * 0.26, h * 0.52, h * 0.52) }
    // The rope, and the edge of the barrel with its iron.
    const down = ramp(k, 0.55, 0.95) * h * 0.5; c.strokeStyle = '#d8c79c'; c.lineWidth = Math.max(4, h * 0.009); c.beginPath(); c.moveTo(x, y); c.lineTo(w / 2, h * 0.72 + down); c.stroke(); c.fillStyle = '#2f64a8'; c.beginPath(); c.ellipse(w / 2, h * 1.04 + down, Math.max(w * 0.3, h * 0.36), h * 0.2, 0, 0, TAU); c.fill(); c.lineWidth = h * 0.022; c.strokeStyle = '#e2b04a'; c.stroke()
    // Daylight.
    c.globalCompositeOperation = 'destination-out'; const e = ramp(k, 0, 0.08), g = c.createRadialGradient(x, y, r * 0.72, x, y, r); g.addColorStop(0, `rgba(0,0,0,${e})`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); if (k > 0.9) { c.fillStyle = `rgba(0,0,0,${part(k, 0.9, 1)})`; c.fillRect(0, 0, w, h) } c.globalCompositeOperation = 'source-over'
  } }
}
export default defineTouches({
  arrival: hoisted, found: 'anvil', dusk: { sky: ['#3d4a92', '#ffab86'], seconds: 6 },
  // Deeper than the stable: a gallery where a horse is still on its way, and one that belongs to the water, with bubbles from somebody who is looking for a seal.
  under(c) {
    const { kit, root } = c, dry = gallery(c, { from: -46, to: 34, deep: 0.16, fall: 0.07, high: 0.85 }), wet = gallery(c, { from: 40, to: -30, deep: 0.42, fall: 0.04, back: '#1d4a62', floor: '#3f6472', props: null })
    const pony = horse(kit, root, '#d9d0c0', '#5a5250'), lad = kit.person(root, 0, 0, 0, { coat: '#7a6450', trousers: '#4a4650', hair: '#c9a25a' }), low = kit.live(lad.g, 0.1, 0.3, 0.12); pony.scale.setScalar(1.25); lad.g.scale.setScalar(1.05); lantern(c, low, 0, 0, 0, { color: '#ffcf70', size: 1.5 })
    const diver = kit.live(root), kick = [-1, 1].map((s) => { const f = kit.live(diver, -0.26, 0, s * 0.06); kit.box(f, '#2b3038', 0.26, 0.05, 0.05, -0.13, -0.025, 0); kit.box(f, '#f0b83a', 0.16, 0.025, 0.1, -0.32, -0.012, 0); return f }), air = Array.from({ length: 7 }, () => { const q = kit.live(root); kit.ball(q, '#d8f2fa', 0.045); return q }); kit.ball(diver, '#2b3038', 0.28, 0, 0, 0, 0.1, 0.1); kit.ball(diver, '#2b3038', 0.1, 0.33, 0.03, 0); kit.ball(diver, '#9fe0ef', 0.06, 0.4, 0.03, 0.02, 0.05, 0.07); for (const s of [-1, 1]) { const d = kit.disk(diver, '#f0b83a', 0.055, 0.32, 0.14, 0.09, s * 0.055, 0.055, 10); d.rotation.z = Math.PI / 2 } kit.halo(diver, '#fff3c0', 1.6, 0.6, 0, 0.1, { always: true, strength: 0.6 })
    c.every((t) => {
      const k = (t % 44) / 44, back = k > 0.5, u = back ? lerp(0.9, 0.08, part(k, 0.54, 0.96)) : lerp(0.08, 0.9, part(k, 0.04, 0.46)), go = (k > 0.04 && k < 0.46) || (k > 0.54 && k < 0.96), s = back ? -1 : 1; dry.put(lad.g, u + s * 0.055, { up: 0.01 }); lad.g.rotation.y += (s * Math.PI) / 2; lad.walk(go ? t * 6 : 0); dry.put(pony, u, { up: 0.01 }); if (back) pony.rotation.y += Math.PI; pony.trot(go ? 0.4 : 0, go ? t : 0); pony.nod(0.2 + 0.15 * Math.sin(t * 3))
      const q = ((t * 0.7) % 60) / 60, b = q > 0.5, v = b ? lerp(0.92, 0.08, part(q, 0.5, 1)) : lerp(0.08, 0.92, part(q, 0, 0.5)); wet.put(diver, v, { up: 0.34 + 0.05 * Math.sin(t) }); if (b) diver.rotation.y += Math.PI; kick.forEach((f, i) => (f.rotation.z = 0.35 * Math.sin(t * 4 + i * Math.PI))); air.forEach((o, i) => { const a = (t * 0.45 + i / 7) % 1; o.position.copy(diver.position); o.position.y += 0.06 + 0.4 * a; o.position.x += 0.06 * Math.sin(a * 9 + i); o.scale.setScalar(0.4 + 0.8 * a) })
    })
  },
})
