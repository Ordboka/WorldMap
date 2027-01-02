import { lights } from '@/engine/things'
import { defineTouches, gallery } from '@/engine/touches'
import { brush } from '@/ui/arrivals'

export default defineTouches({
  // A prince lived here who would rather paint: the island comes off his brush.
  arrival: brush('#efe6d2', ['#e8b04a', '#8fc05a', '#3f7f9c', '#e0603a']),
  found: 'tram', dusk: { sky: ['#4a5a9a', '#ffb070'], seconds: 9 },
  // The passage that the prince had dug between his house and his gallery, so that he could go to look at a picture in his slippers.
  under(c) {
    const { kit } = c, way = gallery(c, { from: -30, to: 34, deep: 0.3, props: null, floor: '#a8533f', back: '#efe2c4', wide: 0.5 })
    for (let i = 0; i < 7; i++) { const g = kit.group(c.root); way.put(g, 0.12 + i * 0.125, { ahead: false, out: -0.2 }); kit.box(g, '#d9ae4a', 0.34, 0.25, 0.02, 0, 0.2, 0); kit.box(g, ['#e8743c', '#9fc4dc', '#dfe0a8', '#8fb3c9'][i % 4], 0.29, 0.2, 0.03, 0, 0.225, 0); kit.box(g, ['#3a4a78', '#2f6f9a', '#3f6b45', '#4f6a4a'][i % 4], 0.29, 0.07, 0.034, 0, 0.225, 0) }
    lights(c, way, 7, '#ffe2a8', 0.55)
  },
})
