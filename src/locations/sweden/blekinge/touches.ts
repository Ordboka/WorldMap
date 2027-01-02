import { defineTouches } from '@/engine/touches'
import { petals } from '@/ui/arrivals'

export default defineTouches({
  arrival: petals(['#f7b9cd', '#fbd6e1', '#f29dba', '#fff0f4'], { size: 0.95 }), found: 'sonar',
})
