import { defineVoyage, type Moment } from '@/core/voyage'

const at = (h: number, m = 0): Moment => [1, h + m / 60], place = '/sweden/skane/lund'

// The whole line. The times are those of a weekday in January 2027, from the open data of Trafiklab, by way of https://transitous.org.
const tram = defineVoyage({
  id: 'tram-lund', kind: 'tram',
  by: 'Skånetrafiken',
  name: 'The green tram in Lund',
  from: 'Lund C', to: 'ESS',
  source: 'https://en.wikipedia.org/wiki/Lund_tramway',
  vessel: () => import('./models').then(({ tramPart }) => (kit, g, i, home) => void tramPart(kit, g, i ? (i === 2 ? 1 : 0) : -1, home ? '1 Lund C' : '1 Lund ESS')), cars: 3, gap: 0.25,
  stops: [
    { port: 'Lund C', place, at: [55.7081, 13.1869], leave: at(12, 6), back: { arrive: at(12, 17) }, note: 'The tram stands on the square next to the railway station.' },
    { port: 'Universitetssjukhuset', place, at: [55.7134, 13.1971], leave: at(12, 8), back: { leave: at(12, 14) }, note: 'The hospital. The first picture of a beating heart was drawn in Lund, in 1953.' }, // https://hekint.org/2017/01/27/echocardiogram-the-first-ultrasound-picture-of-the-moving-heart/
    { port: 'LTH', place, at: [55.7123, 13.208], leave: at(12, 10), back: { leave: at(12, 11) }, note: 'This is where Lund trains its engineers.' }, // https://en.wikipedia.org/wiki/Faculty_of_Engineering_(LTH),_Lund_University
    { port: 'Ideontorget', place, at: [55.7156, 13.2144], leave: at(12, 12), back: { leave: at(12, 9) }, note: 'A park of offices, with a round tower that can be seen from far away.' },
    { port: 'Solbjer', place, at: [55.7184, 13.2342], leave: at(12, 15), back: { leave: at(12, 6) }, note: 'We are in Brunnshög, a part of town that was fields when the trams were planned.' }, // https://sv.wikipedia.org/wiki/Brunnsh%C3%B6g
    { port: 'MAX IV', place, at: [55.7254, 13.2359], leave: at(12, 18), back: { leave: at(12, 4) }, note: 'The big ring is a laboratory, where electrons race round and give off X-rays.' }, // https://en.wikipedia.org/wiki/MAX_IV_Laboratory
    { port: 'ESS', place, at: [55.7304, 13.2436], arrive: at(12, 21), back: { leave: at(12, 2) }, note: 'One more laboratory, this one for neutrons.' }, // https://en.wikipedia.org/wiki/European_Spallation_Source
  ],
})

export default [tram]
