import { defineTouches, gallery, lantern } from '@/engine/touches'
import { shuttle } from '@/engine/things'
import { petals } from '@/ui/arrivals'

// The flax field blows away. A bicycle bell for whoever finds something, and at the bottom of the Black Hole there is a bell of another kind. Perhaps.
export default defineTouches({
  arrival: petals(['#5b80ea', '#7a9cf5', '#a9c1fb', '#4a6ddb'], { size: 0.85, ground: '#6f92ee' }), found: 'bicycle', dusk: { sky: ['#3a56b8', '#ffc49a'], seconds: 6 },
  under(c) {
    const { kit } = c, way = gallery(c, { from: -8, to: 62, deep: 0.17, fall: 0.03, props: null, floor: '#8d8a6a', back: '#173f5c' }), at = (k: number, ahead = false, out = 0) => { const g = kit.group(c.root); way.put(g, k, { ahead, out }); return g }
    // The bell the king did not get, with weed on it and a crack of light around it.
    const b = at(0.55), gold = kit.lit('#d9a440'); b.rotation.z = 0.24; b.position.y += 0.06; kit.lathe(b, gold, [[0.25, 0], [0.23, 0.04], [0.17, 0.13], [0.15, 0.27], [0.1, 0.34], [0, 0.36]], 0, 0, 0, 20); kit.ring(b, '#a87a26', 0.045, 0.015, 0, 0.39, 0); kit.ring(b, '#a87a26', 0.172, 0.012, 0, 0.12, 0).rotation.x = Math.PI / 2; for (const [x, y] of [[-0.14, 0.12], [0.1, 0.22]]) kit.ball(b, '#4f8f4a', 0.05, x, y, 0.13, 0.06, 0.03); lantern(c, b, 0.05, 0.2, 0.3, { color: '#ffd070', size: 1.5, strength: 0.6 })
    const weed = Array.from({ length: 13 }, (_, i) => { const g = kit.live(c.root); way.put(g, 0.04 + i * 0.077, { ahead: false, out: i % 3 ? -0.05 : 0.1 }); for (const s of [-1, 0, 1]) kit.tube(g, ['#4f8f4a', '#3f7a52', '#6aa04f'][(i + s + 1) % 3], [[s * 0.05, 0, 0], [s * 0.09, 0.14, 0], [s * 0.05, 0.26 + 0.06 * (i % 3), 0]], 0.014); g.scale.setScalar(1.45); return g }), base = weed.map((g) => g.rotation.clone())
    c.every((t) => weed.forEach((g, i) => { g.rotation.copy(base[i]); g.rotation.z = 0.16 * Math.sin(t * 1.1 + i * 0.8) }))
    const fish = (body: string, belly: string, long: number) => (g: import('three').Group) => { kit.ball(g, body, long, 0, 0, 0, long * 0.3, long * 0.2); kit.ball(g, belly, long * 0.8, 0.01, -long * 0.09, 0, long * 0.2, long * 0.17); kit.cut(g, body, [[-long * 1.35, long * 0.3], [-long * 0.85, 0], [-long * 1.35, -long * 0.3], [-long * 1.2, 0]], 0.015); for (const s of [-1, 1]) kit.ball(g, '#f2c230', 0.016, long * 0.68, long * 0.08, s * long * 0.14) }
    shuttle(c, way, [fish('#8fa3a8', '#dfe6e0', 0.07), fish('#8fa3a8', '#dfe6e0', 0.06), fish('#5f7d46', '#c9d2a0', 0.2)], { seconds: 26, rest: 4, gap: 0.75, up: 0.42 })
  },
})
