import { defineVoyage, type Moment } from '@/core/voyage'

const at = (h: number, m = 0): Moment => [1, h + m / 60], place = '/sweden/ostergotland/norrkoping'

// Line 3 begins further north, at Vidablick, and ends further west, at Klockaretorpet. We ride as much of it as there is on the map. The times are those of a weekday in January 2027, from the open data of Trafiklab, by way of https://transitous.org.
const tram = defineVoyage({
  id: 'tram-norrkoping', kind: 'tram',
  by: 'Östgötatrafiken',
  name: 'Tram 3 through Norrköping',
  from: 'Marielund', to: 'Lokegatan',
  source: 'https://en.wikipedia.org/wiki/Trams_in_Norrk%C3%B6ping',
  vessel: () => import('../models').then(({ tram }) => (kit, g, _, home) => void tram(kit, g, home ? '3 Vidablick' : '3 Klockaretorpet')), cars: 1,
  stops: [
    { port: 'Marielund', place, at: [58.5968, 16.1666], leave: at(12, 1), back: { arrive: at(12, 21) }, note: 'The line goes on to the north, as far as Vidablick.' },
    { port: 'Centralstation', place, at: [58.5966, 16.1833], leave: at(12, 6), back: { leave: at(12, 17) }, note: 'The railway station is across the street.' },
    { port: 'Rådhuset', place, at: [58.5925, 16.1861], leave: at(12, 8), back: { leave: at(12, 14) }, note: 'The town hall is here, and so is Drottninggatan, a long street that the trams have to themselves.' },
    { port: 'Söder Tull', place, at: [58.5853, 16.1897], leave: at(12, 15), back: { leave: at(12, 12) }, note: 'There are only two lines in town, and this is where they part.' },
    { port: 'Väster Tull', place, at: [58.5863, 16.1771], leave: at(12, 17), back: { leave: at(12, 7) }, note: 'The mills and the falls are just down the hill.' },
    { port: 'Lokegatan', place, at: [58.5813, 16.159], arrive: at(12, 22), back: { leave: at(12, 3) }, note: 'The people who say what the weather will be in all of Sweden work near here.' },
  ],
})

export default [tram]
