import type * as T from 'three'
import { defineTouches, gallery } from '@/engine/touches'
import { cart, lights, shuttle, walker } from '@/engine/things'
import { hear, tiles } from '@/ui/arrivals'

// The hill falls in, from the middle outwards, and there is Falun. Then an anvil, for the copper, and a sky of the same metal.
export default defineTouches({
  arrival: hear('rock', tiles(132, (c, s, x, y) => {
    const n = x + y * 6; c.fillStyle = ['#a8623a', '#8d4a34', '#b9783f', '#7a4236', '#c08a4c', '#99573c'][(n * 5) % 6]; c.fillRect(0, 0, s, s)
    // Every piece is a lump of ore: a lit side, a dark side, and a thread of copper.
    c.fillStyle = '#ffffff1f'; c.beginPath(); c.moveTo(0, 0); c.lineTo(s, 0); c.lineTo(s * (0.55 + 0.05 * (n % 4)), s * 0.36); c.lineTo(s * 0.16, s * 0.44); c.fill(); c.fillStyle = '#0000002e'; c.beginPath(); c.moveTo(s, 0); c.lineTo(s, s); c.lineTo(0, s); c.lineTo(s * 0.44, s * 0.68); c.lineTo(s * 0.62, s * 0.36); c.fill()
    c.strokeStyle = n % 3 ? '#f0a45a' : '#6fa592'; c.lineWidth = s * 0.022; c.lineJoin = 'round'; c.beginPath(); c.moveTo(0, s * (0.62 + 0.06 * (n % 3))); c.lineTo(s * 0.3, s * 0.5); c.lineTo(s * 0.52, s * 0.63); c.lineTo(s * 0.8, s * 0.42); c.lineTo(s, s * 0.5); c.stroke(); c.strokeStyle = '#2a1a1433'; c.lineWidth = 2; c.strokeRect(0, 0, s, s)
  }, { fall: true, from: [0.38, 0.62], seconds: 2, brick: true })),
  found: 'anvil', dusk: { sky: ['#4a3f86', '#f0935a'], seconds: 6 },
  // A thousand years of galleries: ore on its way to the shaft, somebody looking for more, and the barrel with the hide rope in between.
  under(c) {
    const back = '#3a2a28', a = gallery(c, { from: -56, to: -4, deep: 0.14, fall: 0.08, back }), b = gallery(c, { from: 6, to: 52, deep: 0.24, fall: 0.1, back }), d = gallery(c, { from: 34, to: -40, deep: 0.52, fall: 0.07, back })
    lights(c, a, 4); lights(c, b, 3); lights(c, d, 4); shuttle(c, a, [cart(c, '#d08a48'), cart(c, '#b3402a'), cart(c, '#d08a48')], { seconds: 17, rest: 5 }); shuttle(c, d, [cart(c, '#6fa592'), cart(c, '#d08a48')], { seconds: 22, rest: 5, back: true }); walker(c, b)
    const spots = Array.from({ length: 9 }, (_, i) => { const g = c.flank(1, 0.06 + i * 0.055); g.removeFromParent(); return g.position.clone() }), tub = c.kit.live(c.root), out: T.Vector3 = spots[0].clone().setY(0).normalize().multiplyScalar(0.28); spots.forEach((p) => p.add(out)); for (let i = 1; i < 9; i++) c.kit.rod(c.root, '#c08a5a', spots[i - 1].toArray(), spots[i].toArray(), 0.018)
    c.kit.lathe(tub, '#a5744a', [[0.15, 0], [0.2, 0.15], [0.17, 0.32], [0.13, 0.32], [0.13, 0.05]], 0, 0, 0, 14); for (const h of [0.07, 0.25]) c.kit.ring(tub, '#3e4350', 0.19, 0.011, 0, h, 0).rotation.x = Math.PI / 2; for (let i = 0; i < 5; i++) c.kit.ball(tub, '#d08a48', 0.07, Math.cos(i * 1.3) * 0.08, 0.31, Math.sin(i * 1.3) * 0.08)
    c.every((t) => { const k = (0.5 - 0.5 * Math.cos(t * 0.22)) * 7.9, i = Math.floor(k); tub.position.lerpVectors(spots[i], spots[i + 1], k - i); tub.position.y -= 0.3; tub.rotation.y = 0.4 * Math.sin(t * 0.6) })
  },
})
