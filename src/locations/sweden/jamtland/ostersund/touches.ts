import { defineTouches } from '@/engine/touches'
import { unravel } from '@/ui/arrivals'

// The animals of Överhogdal, all on their way to the left, and one loose thread. Then the piano of whoever grows flowers in the snow.
const HORSE = ['..x........', '.xxx.......', 'xxxxxxxxxx.', '..xxxxxxxxx', '..xxxxxxx.x', '..x.x.x.x..', '..x.x.x.x..'], row = (a: string, b: string) => HORSE.map((l) => `${l.replaceAll('x', a)}..${l.replaceAll('x', b)}..`)
export default defineTouches({
  arrival: unravel([...row('r', 'b'), '.'.repeat(26), 'ggrrggbbggrrggbbggrrggbbgg', '.'.repeat(26), ...row('b', 'r'), '.'.repeat(26), 'ggbbggrrggbbggrrggbbggrrgg', '.'.repeat(26)], { r: '#b23a2c', b: '#2f5490', g: '#d9a441', '.': '#efe3c6' }, '#d8c9a4'),
  found: 'piano', dusk: { sky: ['#3a55b4', '#ffb49a'], seconds: 6 },
})
