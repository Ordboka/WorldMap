import { defineTouches, gallery } from '@/engine/touches'
import { cart, lights, shuttle } from '@/engine/things'
import { hear, tiles } from '@/ui/arrivals'
import { dice } from '@/engine/ease'

export default defineTouches({
  arrival: hear('ice', tiles(170, (c, s, x) => { const g = c.createLinearGradient(0, 0, s * 0.6, s); g.addColorStop(0, ['#e4f4fa', '#d3ecf6', '#eef8fb'][x % 3]); g.addColorStop(1, '#a4d2e6'); c.fillStyle = g; c.fillRect(0, 0, s, s); c.strokeStyle = '#ffffffc0'; c.lineWidth = 5; c.strokeRect(2, 2, s - 4, s - 4); c.fillStyle = '#ffffff80'; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(dice(i, x) * s, dice(x, i) * s, 1 + 3 * dice(i, 4), 0, 7); c.fill() } }, { fall: true, brick: true })),
  found: 'icicle', dusk: { sky: ['#2c3f9a', '#f0a6b8'], seconds: 5 },
  // The ore that the town has to move for.
  under(c) {
    const a = gallery(c, { from: -56, to: 48, deep: 0.17, fall: 0.06, back: '#33302f' }), b = gallery(c, { from: 40, to: -44, deep: 0.45, fall: 0.06, back: '#33302f' })
    lights(c, a, 6); shuttle(c, a, [0, 1, 2, 3, 4].map(() => cart(c, '#3b3a42', '#6d7078')), { seconds: 20, rest: 4 }); shuttle(c, b, [0, 1, 2].map(() => cart(c, '#3b3a42', '#6d7078')), { seconds: 22, rest: 7, back: true })
  },
})
