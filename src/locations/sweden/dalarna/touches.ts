import { defineTouches, gallery } from '@/engine/touches'
import { cart, shuttle, walker } from '@/engine/things'
import { brush } from '@/ui/arrivals'

export default defineTouches({
  arrival: brush('#c23a1c', ['#fff8ea', '#24539c', '#f3bf2b', '#3c8b4c', '#d8481c', '#d8481c'], { rows: 7 }), found: 'fiddle',
  // Falun: copper for the roofs, and red paint from what was left.
  under(c) {
    const a = gallery(c, { from: -50, to: 40, deep: 0.16, fall: 0.1 }), b = gallery(c, { from: 36, to: -38, deep: 0.42, fall: 0.08 })
    shuttle(c, a, [cart(c, '#b3402a'), cart(c, '#c98a4a'), cart(c, '#b3402a')], { seconds: 24, rest: 4 }); walker(c, b)
  },
})
