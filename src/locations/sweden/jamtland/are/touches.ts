import { defineTouches, gallery } from '@/engine/touches'
import { cart, lights, shuttle, walker } from '@/engine/things'
import { tiles } from '@/ui/arrivals'

// The waffle from the summit, eaten from the middle. The ice sings when something is found, and under the wheel is the mine.
export default defineTouches({
  arrival: tiles(118, (c, s, x, y) => {
    c.fillStyle = ['#e3a743', '#dfa03a', '#e8b050'][(x + y) % 3]; c.fillRect(0, 0, s, s)
    const a = s * 0.15, b = s * 0.7, r = s * 0.09; c.fillStyle = '#f3c873'; c.beginPath(); c.roundRect(a, a, b, b, r); c.fill(); c.fillStyle = '#b87722'; c.beginPath(); c.roundRect(a, a, b * 0.97, b * 0.97, r); c.fill(); c.fillStyle = '#cf9130'; c.beginPath(); c.roundRect(a + s * 0.06, a + s * 0.07, b * 0.88, b * 0.87, r); c.fill()
    if ((x * 2 + y) % 5 === 3) { c.fillStyle = '#c8233a'; c.beginPath(); c.arc(s * 0.52, s * 0.54, s * 0.24, 0, 7); c.fill(); c.fillStyle = '#ee7f8c'; c.beginPath(); c.arc(s * 0.45, s * 0.46, s * 0.06, 0, 7); c.fill() } else if ((x * 2 + y) % 5 === 1) { c.fillStyle = '#fffaf0'; for (const [u, v, q] of [[0.44, 0.52, 0.2], [0.6, 0.48, 0.17], [0.53, 0.62, 0.17]]) { c.beginPath(); c.arc(s * u, s * v, s * q, 0, 7); c.fill() } }
  }, { fall: true, from: [0.5, 0.45] }), found: 'icicle', dusk: { sky: ['#3d5cc0', '#ffb07c'], seconds: 6 },
  under(c) {
    const a = gallery(c, { from: 12, to: 88, deep: 0.17, fall: 0.06 }), b = gallery(c, { from: 84, to: 30, deep: 0.44, fall: 0.08 })
    lights(c, a, 4); lights(c, b, 3); shuttle(c, a, [cart(c, '#c9803a'), cart(c, '#3f9f86'), cart(c, '#c9803a')], { seconds: 24, rest: 5 }); walker(c, b, { coat: '#5b6a7a' })
  },
})
