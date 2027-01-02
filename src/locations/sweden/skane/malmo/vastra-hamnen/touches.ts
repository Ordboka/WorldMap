import { defineTouches } from '@/engine/touches'
import { surface } from '@/ui/arrivals'

// Head first from the promenade, like everybody else here.
export default defineTouches({ arrival: surface('#8fd0dc', '#14506f'), found: 'bicycle', dusk: { sky: ['#5661a8', '#ffb98a'], seconds: 8 } })
