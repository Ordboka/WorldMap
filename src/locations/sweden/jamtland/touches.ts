import { defineTouches } from '@/engine/touches'
import { hear, misty } from '@/ui/arrivals'

export default defineTouches({
  arrival: hear('cows', misty('#dfe8e6', '#a9bcbc')), found: 'cowbell',
})
