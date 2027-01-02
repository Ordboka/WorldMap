import { defineTouches, lantern } from '@/engine/touches'
import { steamed } from '@/ui/arrivals'
import { barrel } from './models'

// Somebody has made coffee, and draws on the window what the tower is leaning on: one line, up through the steam and round the cup.
const curve = (n: number, f: (k: number) => [number, number]) => Array.from({ length: n }, (_, i) => f(i / (n - 1)))
const CUP = [...curve(14, (k): [number, number] => [0.1 * Math.sin(k * 7), -1.05 + 0.6 * k]), ...curve(8, (k): [number, number] => [0.6 * k, -0.28]), ...curve(16, (k): [number, number] => [0.6 - 1.2 * k, -0.28 + 1.0 * Math.sin(k * Math.PI) ** 0.55]), ...curve(8, (k): [number, number] => [-0.6 + 1.2 * k, -0.28]), ...curve(14, (k): [number, number] => [0.56 + 0.42 * Math.sin(k * Math.PI), -0.18 + 0.52 * k])]
export default defineTouches({
  arrival: steamed('#b98f6b', CUP), found: 'guitar', dusk: { sky: ['#33509e', '#ffb389'], seconds: 6 },
  // Under the edge, round to the left: a cellar with the barrels that belong to the king. He never came to fetch these.
  under(c) {
    const { kit } = c, g = c.flank(-48, 0.3, 0.36), low = kit.live(g); g.scale.setScalar(2); kit.ball(g, '#2c2830', 0.95, 0, 0.1, -0.42, 0.5, 0.5); kit.box(g, '#6d5b4c', 1.3, 0.06, 0.62, 0, -0.27, -0.12); for (const x of [-0.56, 0, 0.56]) kit.box(g, '#7a5a3c', 0.05, 0.6, 0.05, x, -0.24, 0.1); kit.box(g, '#7a5a3c', 1.25, 0.05, 0.06, 0, 0.34, 0.1)
    for (const [i, x, y] of [[0, -0.4, 0], [1, -0.22, 0], [2, 0.22, 0], [3, 0.4, 0], [4, -0.31, 0.2], [5, 0.31, 0.2]] as const) { const b = barrel(kit, g, 0.085, 0.2); b.position.set(x, -0.21 + y, 0.0); b.rotation.y = i; b.userData.live = false }
    lantern(c, low, 0, 0.16, 0.1, { color: '#ffb85c', size: 1.4, strength: 0.7 }); c.every((t) => { low.rotation.z = 0.06 * Math.sin(t * 1.3) })
  },
})
