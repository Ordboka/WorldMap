import { defineTouches } from '@/engine/touches'
import { field } from '@/ui/arrivals'

export default defineTouches({
  arrival: field('#d9b02c', '#f7dc4a', '#fbe667'), found: 'church',
  // The giant of the cathedral in Lund, and what he sleeps on.
  under(c) {
    const { kit } = c, g = c.flank(0, 0.36, 0.7), skin = '#b9a78c', m = kit.live(g); g.scale.setScalar(2.4 * Math.max(1, c.reach / 13)); kit.ball(g, '#4b423b', 1.4, 0, 0, -0.35, 0.58, 0.42)
    kit.ball(m, '#7d6a52', 0.42, 0, -0.08, 0.14, 0.21, 0.16); kit.rod(m, '#6b5a46', [0.3, -0.12, 0.16], [0.75, -0.04, 0.2], 0.1); kit.rod(m, '#6b5a46', [0.75, -0.04, 0.2], [1.05, -0.24, 0.16], 0.09); kit.ball(m, '#4a3a2e', 0.15, 1.12, -0.22, 0.18, 0.1, 0.09)
    kit.ball(m, skin, 0.19, -0.56, 0.03, 0.16, 0.175, 0.15); kit.ball(m, '#8d7a62', 0.2, -0.44, -0.1, 0.2, 0.12, 0.13); kit.ball(m, '#8d7a62', 0.17, -0.7, 0.09, 0.1, 0.17, 0.13); kit.ball(m, skin, 0.045, -0.5, 0.05, 0.31); for (const x of [-0.6, -0.44]) kit.tube(m, '#3a2f28', [[x - 0.03, 0.09, 0.29], [x, 0.075, 0.31], [x + 0.03, 0.09, 0.3]], 0.009)
    kit.rod(m, '#7d6a52', [-0.28, 0, 0.24], [0.05, -0.16, 0.34], 0.07); kit.ball(m, skin, 0.075, 0.08, -0.17, 0.35)
    c.every((t) => { m.scale.y = 1 + 0.035 * Math.sin(t * 0.9) })
  },
})
