import { dice } from '@/engine/ease'
import { lights, walker } from '@/engine/things'
import { defineTouches, gallery } from '@/engine/touches'
import { doors } from '@/ui/arrivals'

const WALLS = ['#d98e3f', '#b5523a', '#e3b35a', '#c8673c', '#7d9a72']
export default defineTouches({
  // Two rows of houses that stand so close that you have to wait for them to move.
  arrival: doors((c, w, h, side) => {
    const n = 3, b = w / 2 / n + 1
    for (let i = 0; i < n; i++) {
      const x = side < 0 ? w / 2 - (i + 1) * (w / 2 / n) : w / 2 + i * (w / 2 / n), k = i + (side > 0 ? 2 : 0); c.fillStyle = WALLS[k % 5]; c.fillRect(x, 0, b, h); c.fillStyle = 'rgba(0,0,0,.14)'; c.fillRect(side < 0 ? x : x + b - 5, 0, 5, h)
      const rows = Math.ceil(h / 120); for (let r = 0; r < rows; r++) for (let j = 0; j < 2; j++) { const u = b * 0.24, y = 30 + r * 120, a = x + b * (0.16 + j * 0.44); c.fillStyle = '#fbf3e0'; c.fillRect(a - 4, y - 4, u + 8, 70); c.fillStyle = dice(r + k * 9, j) > 0.6 ? '#ffd98a' : '#39424e'; c.fillRect(a, y, u, 62); c.fillStyle = '#fbf3e0'; c.fillRect(a + u / 2 - 1.5, y, 3, 62); c.fillRect(a, y + 24, u, 3) }
    }
  }),
  found: 'church', dusk: { sky: ['#3f4a8a', '#ffb27a'], seconds: 8 },
  // Under the houses are the cellars of the merchants: vaults, barrels, and somebody with a lamp who is looking for the good one.
  under(c) {
    const { kit } = c, way = gallery(c, { from: -44, to: 44, deep: 0.3, props: null, floor: '#8d7f6e', back: '#4a3a32', wide: 0.5 }), n = 12
    for (let i = 0; i < n; i++) {
      const g = kit.group(c.root); way.put(g, (i + 0.5) / n, { ahead: false, out: -0.12 }); for (const s of [-1, 1]) kit.box(g, '#a8674c', 0.12, 0.5, 0.1, s * 0.5, 0, 0); kit.tube(g, '#a8674c', [[-0.5, 0.48, 0], [-0.3, 0.66, 0], [0, 0.72, 0], [0.3, 0.66, 0], [0.5, 0.48, 0]], 0.05)
      if (i % 3 !== 1) for (const [x, y] of [[-0.2, 0.13], [0.12, 0.13], [-0.04, 0.36]]) { const b = kit.group(g, x, y, 0); b.rotation.x = Math.PI / 2; kit.lathe(b, '#a87a4a', [[0, -0.14], [0.1, -0.14], [0.135, 0], [0.1, 0.14], [0, 0.14]], 0, 0, 0, 14); for (const y2 of [-0.08, 0.08]) kit.ring(b, '#4a4a50', 0.122, 0.01, 0, y2, 0).rotation.x = Math.PI / 2 }
      else for (let k = 0; k < 4; k++) kit.box(g, ['#b98a55', '#a5744a'][k % 2], 0.26, 0.16, 0.2, -0.16 + (k % 2) * 0.3, Math.floor(k / 2) * 0.17, 0)
    }
    lights(c, way, 7, '#ffb85c', 0.58); walker(c, way, { coat: '#7a3f35', hat: '#26262e' }, { seconds: 54 })
  },
})
