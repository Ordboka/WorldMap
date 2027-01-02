import { defineTouches } from '@/engine/touches'
import { clockwise } from '@/ui/arrivals'

// The hand of a Mora clock goes round once. Finds are played on a horn, and the evening goes pink over the lake.
export default defineTouches({ arrival: clockwise('#f4eedc', '#2b2529'), found: 'horn', dusk: { sky: ['#6a66b0', '#ffae86'], seconds: 7 } })
