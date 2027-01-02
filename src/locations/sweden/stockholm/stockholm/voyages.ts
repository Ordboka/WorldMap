import { defineVoyage, type Moment } from '@/core/voyage'

const at = (h: number, m = 0): Moment => [1, h + m / 60], place = '/sweden/stockholm/stockholm'

// The whole of line 7. The times are those of a weekday in January 2027, from the open data of Trafiklab, by way of https://transitous.org.
const tram = defineVoyage({
  id: 'tram-stockholm', kind: 'tram',
  by: 'Storstockholms Lokaltrafik',
  name: 'The tram to Djurgården',
  from: 'T-Centralen', to: 'Waldemarsudde',
  source: 'https://sl.se/reseplanering/var-trafik/sparvag-city',
  vessel: () => import('./models').then((m) => (kit, g, i, home) => m.tramcar(kit, g, i, 3, undefined, home ? '7 T-Centralen' : '7 Waldemarsudde')), cars: 3, gap: 0.38,
  stops: [
    { port: 'T-Centralen', place, at: [59.3317, 18.0617], leave: at(12), back: { arrive: at(12, 18) }, note: 'Sergels torg is just outside, black and white all over.' },
    { port: 'Kungsträdgården', place, at: [59.3327, 18.0709], leave: at(12, 3), back: { leave: at(12, 13) }, note: 'The king grew his cabbages here once. Now everybody has the garden.' },
    { port: 'Nybroplan', place, at: [59.3328, 18.0768], leave: at(12, 5), back: { leave: at(12, 11) }, note: 'Between here and Djurgården the track follows the water.' },
    { port: 'Nordiska museet/Vasamuseet', place, at: [59.3293, 18.0955], leave: at(12, 10), back: { leave: at(12, 7) }, note: 'The warship Vasa is in the house down by the water.' },
    { port: 'Liljevalchs/Gröna Lund', place, at: [59.3252, 18.0971], leave: at(12, 13), back: { leave: at(12, 5) }, note: 'The screaming comes from the amusement park.' },
    { port: 'Waldemarsudde', place, at: [59.3227, 18.1119], arrive: at(12, 18), back: { leave: at(12) }, note: 'The house of Prince Eugen, who painted, is a short walk away.' },
  ],
})

// Line 11 goes on to Akalla. We get off at the red one. The times are from the same place.
const metro = defineVoyage({
  id: 'metro-stockholm', kind: 'metro',
  by: 'Storstockholms Lokaltrafik',
  name: 'The blue line under Stockholm',
  from: 'Kungsträdgården', to: 'Solna centrum',
  source: 'https://sl.se/reseplanering/var-trafik/tunnelbana',
  vessel: () => import('./models').then((m) => (kit, g, i, home) => m.metrocar(kit, g, i, home ? '11 Kungsträdgården' : '11 Akalla')), cars: 3, gap: 0.5,
  stops: [
    { port: 'Kungsträdgården', place, at: [59.3309, 18.0736], leave: at(12, 8), back: { arrive: at(12, 10) }, note: 'The deepest station in town, 29 metres below the sea. The stone people come from a palace that is gone.' }, // https://sv.wikipedia.org/wiki/Kungstr%C3%A4dg%C3%A5rden_(tunnelbanestation)
    { port: 'T-Centralen', place, at: [59.3317, 18.0617], leave: at(12, 10), back: { leave: at(12, 9) }, note: 'All the lines meet here. The leaves on the wall are meant to calm everybody down.' }, // https://www.slowtravelstockholm.com/arts-culture/going-underground-stockholm-subway-art/
    { port: 'Rådhuset', place, at: [59.3299, 18.045], leave: at(12, 11), back: { leave: at(12, 7) }, note: 'The artist left the rock as it was, and put out a pile of wood, some baskets and the foot of a chimney.' }, // https://sv.wikipedia.org/wiki/R%C3%A5dhuset_(tunnelbanestation)
    { port: 'Fridhemsplan', place, at: [59.3322, 18.0293], leave: at(12, 13), back: { leave: at(12, 6) }, note: 'A sailing boat, about thirty metres under the street. It has not leaked so far.' }, // https://sv.wikipedia.org/wiki/Fridhemsplan_(tunnelbanestation)
    { port: 'Stadshagen', place, at: [59.3369, 18.0175], leave: at(12, 14), back: { leave: at(12, 4) }, note: 'Football on pleated tin. Seen from the left it is Sweden that plays, and from the right it is Denmark.' }, // https://www.slowtravelstockholm.com/arts-culture/going-underground-stockholm-subway-art/
    { port: 'Västra skogen', place, at: [59.3476, 18.003], leave: at(12, 17), back: { leave: at(12, 2) }, note: 'The face in the tiles is the artist himself. The line divides here.' }, // https://sv.wikipedia.org/wiki/V%C3%A4stra_skogen_(tunnelbanestation)
    { port: 'Solna centrum', place, at: [59.3587, 18.0023], arrive: at(12, 19), back: { leave: at(12) }, note: 'A forest one kilometre long, under a red sky.' }, // https://visitsweden.com/where-to-go/middle-sweden/stockholm/stockholm-metro-art/
  ],
})

export default [tram, metro]
