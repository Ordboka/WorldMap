import { defineVoyage, type Moment } from '@/core/voyage'

const at = (h: number, m = 0): Moment => [1, h + m / 60], place = '/sweden/vastra-gotaland/goteborg'

// Line 10 goes on up the hill to Doktor Sydows gata. We get off at Chalmers. The times are those of a weekday in January 2027, from the open data of Trafiklab, by way of https://transitous.org.
const tram = defineVoyage({
  id: 'tram-goteborg', kind: 'tram',
  by: 'Västtrafik',
  name: 'Tram 10 in Göteborg',
  from: 'Lindholmen', to: 'Chalmers',
  source: 'https://www.vasttrafik.se/reseplanering/tidtabeller/linje/9011014501000000/',
  vessel: () => import('./models').then(({ tram }) => (kit, g, i, home) => void tram(kit, g, i ? (i === 2 ? -1 : 0) : 1, false, home ? '10 Lindholmen' : '10 Doktor Sydows gata')), cars: 3, gap: 0.41,
  stops: [
    { port: 'Lindholmen', place, at: [57.7081, 11.9381], leave: at(12, 3), back: { arrive: at(12, 26) }, note: 'The track out here is from 2025.' }, // https://www.mynewsdesk.com/se/trafikgoteborg/pressreleases/nu-oeppnar-nya-spaarvaegen-till-lindholmen-3420937
    { port: 'Lilla Bommen', place, at: [57.7096, 11.966], leave: at(12, 11), back: { leave: at(12, 16) }, note: 'The bridge over the river is just round the corner.' },
    { port: 'Brunnsparken', place, at: [57.7069, 11.9679], leave: at(12, 12), back: { leave: at(12, 16) }, note: 'This is where the trams meet, and everybody who is changing from one to another.' },
    { port: 'Valand', place, at: [57.7003, 11.9745], leave: at(12, 16), back: { leave: at(12, 12) }, note: 'This is where we meet Avenyn. Poseidon stands at the top of it.' },
    { port: 'Vasaplatsen', place, at: [57.6991, 11.9698], leave: at(12, 17), back: { leave: at(12, 11) }, note: 'The University of Gothenburg has its main building in the park next door.' },
    { port: 'Chalmers', place, at: [57.69, 11.973], arrive: at(12, 20), back: { leave: at(12, 7) }, note: 'The university of technology is up here on the hill.' },
  ],
})

export default [tram]
