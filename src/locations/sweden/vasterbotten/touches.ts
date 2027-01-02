import { defineTouches } from '@/engine/touches'
import { snowy } from '@/ui/arrivals'

export default defineTouches({
  arrival: snowy('#e9ecfb', '#f0b9cf'), found: 'drop', dusk: { sky: ['#5a6fd0', '#f79ab8'], seconds: 6 },
})
