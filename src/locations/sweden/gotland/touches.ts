import type { P3 } from '@/engine/kit'
import { defineTouches, strewn } from '@/engine/touches'
import { surface } from '@/ui/arrivals'
import { TAU, dice } from '@/engine/ease'

export default defineTouches({
  arrival: surface('#8fd6cf', '#1b6f7f'), found: 'horn',
  // The island is an old coral reef, so this is what it is made of.
  under: (c) => strewn(c, 24, (g, i) => {
    const { kit } = c, pale = ['#efe6d2', '#e0d3b8', '#d9c4a8'][i % 3]; g.scale.setScalar(1.5 * Math.max(1, c.big * 0.55)); const o = kit.group(g, 0, 0, 0.05); o.rotation.z = dice(i, 8) * TAU
    if (i % 3 === 0) kit.tube(o, pale, Array.from({ length: 22 }, (_, k): P3 => { const a = k * 0.62, r = 0.03 + k * 0.011; return [Math.cos(a) * r, Math.sin(a) * r, 0] }), 0.028)
    else if (i % 3 === 1) { for (let k = 0; k < 9; k++) kit.box(o, pale, 0.3 * Math.sin(0.5 + k * 0.28), 0.032, 0.06, 0, -0.18 + k * 0.042, 0); kit.ball(o, '#c9b590', 0.13, 0, -0.2, 0, 0.08, 0.05) }
    else for (let k = 0; k < 7; k++) { const a = (k / 7) * TAU; kit.ball(o, pale, 0.075, Math.cos(a) * 0.13, Math.sin(a) * 0.13, 0, 0.075, 0.05); if (!k) kit.ball(o, '#c9b590', 0.09, 0, 0, 0.02, 0.09, 0.05) }
  }, { top: 0.08, low: 0.62 }),
})
