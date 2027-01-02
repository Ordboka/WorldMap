import { defineTouches } from '@/engine/touches'
import { boards, doors, hear } from '@/ui/arrivals'

// Everything here is made of wood, so the doors are too.
export default defineTouches({ arrival: hear('wood', doors((c, w, h) => boards(c, w, h, '#c8924e', { n: 7 }), { seconds: 1.7 })), found: 'wood', dusk: { sky: ['#1b2f86', '#f0a0a0'], seconds: 6 } })
