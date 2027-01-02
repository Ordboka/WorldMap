import { defineTouches, gallery } from '@/engine/touches'
import { lights, shuttle } from '@/engine/things'
import { TAU, dice, lerp, part, ramp } from '@/engine/ease'
import type { Arrival } from '@/ui/arrivals'
import { railcar } from '../../vehicles'

/** A windsurfer who is far too close: the sail fills the window, and then it has gone by. */
const gust: Arrival = (w, h) => {
  const BAND = ['#6f5ac0', '#f05a4a', '#ffd23f', '#3fb0c8', '#fbfaf5'], L = Math.max(w, h * 1.1)
  return { seconds: 1.8, noise: 'chute', draw(c, k) {
    // Before the sail everything is sea; behind it there is a town.
    const go = k < 0.45 ? 0 : part(k, 0.45, 1) ** 1.8, x = lerp(0, w + L * 1.15, go), lean = 0.16 + 0.12 * go, flap = Math.sin(k * 26) * 0.012 * w * (1 - go * 0.5)
    c.save(); c.translate(x, 0); c.transform(1, 0, -lean, 1, lean * h * 0.5, 0)
    // The panels, from the boom upwards, each with its own colour. The after edge flutters.
    const edge = (y: number) => -L * 0.06 + flap * Math.sin(y * 7) * 2.2 - L * 0.1 * Math.sin(Math.PI * y), far = w + L * 0.45, Y = (u: number) => h * (-0.42 + 1.75 * u), F = (u: number) => h * (-0.05 + 0.42 * u)
    for (let i = 0; i < 5; i++) { const a = i / 5, b = (i + 1) / 5; c.fillStyle = BAND[i]; c.beginPath(); c.moveTo(far, F(a)); for (let n = 0; n <= 8; n++) { const y = lerp(a, b, n / 8); c.lineTo(edge(y), Y(y)) } c.lineTo(far, F(b)); c.fill() }
    c.fillStyle = 'rgba(255,255,255,0.16)'; c.beginPath(); c.moveTo(edge(0.2) + w * 0.2, 0); c.quadraticCurveTo(w * 0.62, h * 0.5, w * 0.3, h); c.lineTo(w * 0.42, h); c.quadraticCurveTo(w * 0.78, h * 0.5, w * 0.36, 0); c.fill()
    c.strokeStyle = 'rgba(40,40,60,0.3)'; c.lineWidth = Math.max(2, w * 0.006); for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(edge(i / 5), Y(i / 5)); c.lineTo(far, F(i / 5)); c.stroke() }
    c.strokeStyle = '#33343e'; c.lineWidth = Math.max(3, w * 0.012); c.lineCap = 'round'; c.beginPath(); c.moveTo(w * 1.02, -h * 0.05); c.quadraticCurveTo(w * 1.06, h * 0.5, w * 1.02, h * 1.05); c.stroke(); c.restore()
    // And the spray that it takes along.
    c.fillStyle = 'rgba(255,255,255,0.9)'; const a = hold01(k); for (let i = 0; i < 60; i++) { const u = (dice(i, 1) + k * (1.2 + dice(i, 2))) % 1, y = h * (0.35 + 0.75 * dice(i, 3)) - h * 0.3 * Math.sin(u * Math.PI); c.globalAlpha = a * (1 - u); c.beginPath(); c.arc(x - L * 0.5 + u * L * 0.6, y, 2 + 7 * dice(i, 4), 0, TAU); c.fill() } c.globalAlpha = 1
  } }
}
const hold01 = (k: number) => ramp(k, 0.4, 0.55) * (1 - ramp(k, 0.9, 1))

export default defineTouches({
  arrival: gust, found: 'accordion', dusk: { sky: ['#54609c', '#ffb27a'], seconds: 6 },
  // The railway used to cut the town in two. Now it goes underneath, and hardly anybody up there can hear it.
  under(c) {
    const way = gallery(c, { from: -66, to: 58, deep: 0.2, fall: 0.03, props: '#b9b2a8', floor: '#8d857b', back: '#2a2830' })
    lights(c, way, 16, '#fff0c0'); shuttle(c, way, [1, 0, 0, -1].map((nose) => (g) => { railcar(c.kit, g, 'oresund', { len: 0.66, h: 0.27, w: 0.22, nose: nose as -1 | 0 | 1 }) }), { seconds: 15, rest: 5, gap: 0.7 })
  },
})
