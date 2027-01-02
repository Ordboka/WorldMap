import { defineTouches, gallery } from '@/engine/touches'
import { cart, lights, shuttle } from '@/engine/things'
import { lamp } from '@/ui/arrivals'

// A lamp on a helmet: the reason why the town is here, and why it has to move.
export default defineTouches({
  arrival: lamp('#26282e', '#aab6c4', '#ffdf9c'), found: 'church', dusk: { sky: ['#1b2f78', '#e58aa0'], seconds: 6 },
  under(c) {
    const a = gallery(c, { from: -50, to: 44, deep: 0.2, fall: 0.07, back: '#302f33' }), b = gallery(c, { from: 42, to: -40, deep: 0.48, fall: 0.06, back: '#302f33' })
    lights(c, a, 6); lights(c, b, 4); shuttle(c, a, [0, 1, 2, 3].map(() => cart(c, '#3b3a42', '#d9a23a')), { seconds: 19, rest: 4 }); shuttle(c, b, [0, 1, 2].map(() => cart(c, '#3b3a42', '#d9a23a')), { seconds: 17, rest: 6, back: true })
  },
})
