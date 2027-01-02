import { defineVoyage, type Moment } from '@/core/voyage'

/** `at(2, 9, 13)` is the second day at 09:13. */
const at = (day: number, h: number, m = 0): Moment => [day, h + m / 60]

// The journeys that cross a border are on this map, because Oslo, Trondheim and Narvik are all on it.
// The times are from the timetables that began on 13 December 2026, on a weekday in winter.
const gothenburg = defineVoyage({
  id: 'gothenburg', kind: 'train',
  by: 'Vy',
  name: 'Oslo to Gothenburg and Malmö',
  from: 'Oslo', to: 'Malmö', through: 'Gothenburg',
  source: 'https://www.vy.no/files/eyx1eny7/vyno-production/3a11adc6dfbf2c5521fd7e27ed799ac13a20c7b1.pdf',
  vessel: () => import('./vehicles').then((m) => m.malmoTrain), cars: 4, gap: 0.3,
  stops: [
    { port: 'Oslo', place: '/norway/oslo', at: [59.911, 10.753], leave: at(1, 10, 14), back: { arrive: at(1, 17, 44) } },
    { port: 'Halden', place: '/norway/ostfold', at: [59.12, 11.384], arrive: at(1, 11, 45), leave: at(1, 11, 47), back: { arrive: at(1, 16, 9), leave: at(1, 16, 11) }, via: [[59.72, 10.84], [59.43, 10.7], [59.24, 10.97], [59.285, 11.115]], over: [['norway/oslo', 0.06], ['norway/akershus', 0.45], ['norway/ostfold', 1]] },
    { port: 'Gothenburg', place: 'vastra-gotaland/goteborg', at: [57.72, 12.02], arrive: at(1, 13, 46), leave: at(1, 14), back: { arrive: at(1, 13, 50), leave: at(1, 14, 15) }, via: [[58.91, 11.93], [58.6, 12.2], [58.29, 12.3], [58, 12.13]], over: [['norway/ostfold', 0.18], ['sweden/vastra-gotaland', 1]] },
    { port: 'Varberg', place: 'halland/varberg', at: [57.12, 12.3], arrive: at(1, 14, 40), back: { arrive: at(1, 13, 18) }, via: [[57.49, 12.12]], over: [['sweden/vastra-gotaland', 0.45], ['sweden/halland', 1]] },
    { port: 'Malmö', place: 'skane/malmo', at: [55.62, 13.06], arrive: at(1, 16, 25), back: { leave: at(1, 11, 36) }, via: [[56.67, 12.9], [56.25, 12.9], [56.045, 12.75], [55.82, 13.02]], over: [['sweden/halland', 0.45], ['sweden/skane', 1]] },
  ],
})
const stockholm = defineVoyage({
  id: 'stockholm', kind: 'train',
  by: 'SJ',
  name: 'Oslo to Stockholm',
  from: 'Oslo', to: 'Stockholm',
  // SJ's train 660 there and 629 back. Vy has a train of its own on some days around the weekend, but this is the one that runs every weekday.
  source: 'https://api.entur.io/journey-planner/v3/graphql',
  vessel: () => import('./vehicles').then((m) => m.stockholmTrain), cars: 4, gap: 0.3,
  stops: [
    { port: 'Oslo', place: '/norway/oslo', at: [59.911, 10.753], leave: at(1, 7, 12), back: { arrive: at(1, 16, 15) } },
    { port: 'Kongsvinger', place: '/norway/innlandet', at: [60.187, 12], arrive: at(1, 8, 53), leave: at(1, 8, 55), back: { arrive: at(1, 14, 39), leave: at(1, 14, 45) }, via: [[59.953, 11.045], [60.12, 11.47]], over: [['norway/oslo', 0.06], ['norway/akershus', 0.85], ['sweden/varmland', 1]] },
    { port: 'Karlstad', place: 'varmland/karlstad', at: [59.42, 13.5], arrive: at(1, 10, 23), leave: at(1, 10, 26), back: { arrive: at(1, 13, 6), leave: at(1, 13, 9) }, via: [[59.885, 12.295], [59.655, 12.59], [59.53, 13.2]], over: [['sweden/varmland', 1]] },
    { port: 'Hallsberg', place: 'orebro', at: [59.066, 15.11], arrive: at(1, 11, 38), back: { arrive: at(1, 11, 59) }, via: [[59.35, 14.11], [59.24, 14.5], [59.09, 14.85]], over: [['sweden/varmland', 0.5], ['sweden/orebro', 1]] },
    { port: 'Katrineholm', place: 'sodermanland', at: [58.996, 16.208], arrive: at(1, 12, 10), leave: at(1, 12, 14), back: { arrive: at(1, 11, 31) }, over: [['sweden/orebro', 0.75], ['sweden/sodermanland', 1]] },
    { port: 'Stockholm', place: 'stockholm/stockholm', at: [59.32, 18], arrive: at(1, 13, 20), back: { leave: at(1, 10, 29) }, via: [[59.06, 16.59], [59.13, 17.2], [59.18, 17.6]], over: [['sweden/sodermanland', 0.75], ['sweden/stockholm', 1]] },
  ],
})
const malmo = defineVoyage({
  id: 'malmo', kind: 'train',
  by: 'Snälltåget',
  name: 'The Southern Main Line', own: 'Södra stambanan',
  from: 'Stockholm', to: 'Malmö',
  source: 'https://boka.snalltaget.se/en/day-train-hamburg-copenhagen-stockholm',
  vessel: () => import('./vehicles').then((m) => m.snallTrain), cars: 4, gap: 0.3,
  stops: [
    { port: 'Stockholm', place: 'stockholm/stockholm', at: [59.32, 18], leave: at(1, 10, 45), back: { arrive: at(1, 21, 17) } },
    { port: 'Norrköping', place: 'ostergotland/norrkoping', at: [58.596, 16.14], arrive: at(1, 12, 10), back: { arrive: at(1, 19, 46) }, via: [[59.18, 17.6], [59.13, 17.2], [59.06, 16.59], [58.996, 16.208]], over: [['sweden/stockholm', 0.3], ['sweden/sodermanland', 0.75], ['sweden/ostergotland', 1]] },
    { port: 'Nässjö', place: 'jonkoping', at: [57.652, 14.694], arrive: at(1, 13, 32), back: { arrive: at(1, 18, 25) }, via: [[58.416, 15.625], [58.325, 15.13], [58.035, 14.975]], over: [['sweden/ostergotland', 0.85], ['sweden/jonkoping', 1]] },
    { port: 'Alvesta', place: 'kronoberg', at: [56.899, 14.556], arrive: at(1, 14, 10), back: { arrive: at(1, 17, 45) }, over: [['sweden/jonkoping', 0.6], ['sweden/kronoberg', 1]] },
    { port: 'Malmö', place: 'skane/malmo', at: [55.62, 13.06], arrive: at(1, 15, 41), back: { leave: at(1, 16, 18) }, via: [[56.55, 14.14], [56.158, 13.763], [55.83, 13.32]], over: [['sweden/kronoberg', 0.35], ['sweden/skane', 1]] },
  ],
})
const night = defineVoyage({
  id: 'night', kind: 'train',
  by: 'SJ',
  name: 'The night train to Narvik',
  from: 'Stockholm', to: 'Narvik',
  source: 'https://via.tt.se/pressmeddelande/4679502/sj-borjar-kora-nattag-stockholm-narvik-utan-byte?lang=sv',
  vessel: () => import('./vehicles').then((m) => m.sleeper), cars: 5, gap: 0.3,
  stops: [
    { port: 'Stockholm', place: 'stockholm/stockholm', at: [59.32, 18], leave: at(1, 18, 12), back: { arrive: at(2, 10, 13) } },
    // Between Stockholm and Umeå the table of SJ has no times: these are from https://tagtider.net/en/sundsvall-c/ and https://tågtavlan.se/resa/sundsvall-c/stockholm-c on 1 January 2027.
    { port: 'Uppsala', place: 'uppsala/uppsala', at: [59.858, 17.6], leave: at(1, 19, 1), back: { arrive: at(2, 9, 23) }, over: [['sweden/stockholm', 0.5], ['sweden/uppsala', 1]] },
    { port: 'Gävle', place: 'gavleborg/gavle', at: [60.66, 17.1], arrive: at(1, 19, 53), leave: at(1, 19, 58), back: { arrive: at(2, 8, 26), leave: at(2, 8, 28) }, over: [['sweden/uppsala', 0.75], ['sweden/gavleborg', 1]] },
    { port: 'Sundsvall', place: 'vasternorrland/sundsvall', at: [62.39, 17.2], arrive: at(1, 22, 30), leave: at(1, 22, 49), back: { arrive: at(2, 5, 26), leave: at(2, 5, 38) }, via: [[61.3, 17], [61.75, 17.05]], over: [['sweden/gavleborg', 0.8], ['sweden/vasternorrland', 1]] },
    { port: 'Umeå', place: 'vasterbotten/umea', at: [63.85, 20.2], arrive: at(2, 2, 8), leave: at(2, 2, 10), back: { arrive: at(2, 1, 41), leave: at(2, 1, 44) }, via: [[62.68, 17.75], [63.3, 18.65]], over: [['sweden/vasternorrland', 0.8], ['sweden/vasterbotten', 1]] },
    { port: 'Kiruna', place: 'norrbotten/kiruna', at: [67.868, 20.2], arrive: at(2, 9, 13), back: { arrive: at(1, 18, 32) }, via: [[63.95, 19.8], [64.79, 20.03], [65.05, 20.03], [65.67, 21], [65.85, 21.6], [66.47, 20.88], [67.133, 20.65]], over: [['sweden/vasterbotten', 0.5], ['sweden/norrbotten', 0.9], ['sweden/norrbotten/kiruna', 1]] },
    // The time in Abisko: https://polarkreisportal.de/fahrplanwechsel-nachtzug-nach-narvik-faehrt-wieder-durch
    { port: 'Abisko', place: 'norrbotten/abisko', at: [68.358, 18.783], arrive: at(2, 10, 43), back: { arrive: at(1, 16, 37) }, via: [[68.2, 19.75], [68.33, 18.95]], over: [['sweden/norrbotten/kiruna', 0.25], ['sweden/norrbotten', 0.65], ['sweden/norrbotten/abisko', 1]] },
    { port: 'Narvik', place: '/norway/nordland/narvik', at: [68.43, 17.55], arrive: at(2, 12, 43), back: { leave: at(1, 14, 48) }, via: [[68.42, 18.13]], over: [['sweden/norrbotten/abisko', 0.25], ['norway/nordland/narvik', 1]] },
  ],
})
const jamtland = defineVoyage({
  id: 'jamtland', kind: 'train',
  by: 'SJ Nord',
  name: 'The Meråker Line', own: 'Meråkerbanen',
  from: 'Trondheim', to: 'Östersund',
  source: 'https://www.sj.no/wp-content/uploads/2026/10/meraker-line.pdf',
  vessel: () => import('./vehicles').then((m) => m.merakerTrain), cars: 2, gap: 0.3,
  stops: [
    { port: 'Trondheim', place: '/norway/trondelag/trondheim', at: [63.42, 10.45], leave: at(1, 6, 49), note: 'You change trains on the border, in Storlien.', back: { arrive: at(1, 20, 33) } },
    { port: 'Åre', place: 'jamtland/are', at: [63.399, 13.08], arrive: at(1, 10, 11), back: { arrive: at(1, 17, 44) }, via: [[63.445, 10.95], [63.42, 11.75], [63.316, 12.1]], over: [['norway/trondelag/trondheim', 0.055], ['norway/trondelag', 0.61], ['sweden/jamtland', 1]] },
    { port: 'Östersund', place: 'jamtland/ostersund', at: [63.19, 14.6], arrive: at(1, 11, 25), note: 'On the way to Trondheim you change trains on the border, in Storlien.', back: { leave: at(1, 16, 31) }, via: [[63.345, 13.47], [63.33, 14.4]], over: [['sweden/jamtland', 1]] },
  ],
})
// The times until the end of January 2027. After that some of them move by a quarter of an hour.
const gotland = defineVoyage({
  id: 'gotland', kind: 'ship',
  by: 'Destination Gotland',
  name: 'The Gotland ferry',
  from: 'Nynäshamn', to: 'Visby',
  source: 'https://farjor.avgangstavle.com/nynashamn-visby/',
  vessel: () => import('./gotland/models').then((m) => (kit, g) => void m.liner(kit, g, 0.56)),
  stops: [
    { port: 'Nynäshamn', place: 'stockholm', at: [58.82, 18.08], leave: at(1, 11, 25), back: { arrive: at(1, 19, 45) } },
    { port: 'Visby', place: 'gotland/visby', at: [57.7, 18.02], arrive: at(1, 15), back: { leave: at(1, 16, 30) }, via: [[58.5, 18.1], [58.1, 18.02]], over: [['sweden/stockholm', 0.35], ['sweden/gotland', 1]] },
  ],
})

// The next two are from the open data of Trafiklab, by way of https://transitous.org, for Tuesday 12 January 2027. It is X 2000 that runs to Göteborg: the data says so itself.
const west = defineVoyage({
  id: 'west', kind: 'train',
  by: 'SJ',
  name: 'The Western Main Line', own: 'Västra stambanan',
  from: 'Stockholm', to: 'Gothenburg',
  // Train 429 there, and 438 back.
  source: 'https://transitous.org',
  vessel: () => import('./vehicles').then((m) => m.westTrain), cars: 5, gap: 0.3,
  stops: [
    { port: 'Stockholm', place: 'stockholm/stockholm', at: [59.32, 18], leave: at(1, 10, 18), back: { arrive: at(1, 17, 27) } },
    { port: 'Katrineholm', place: 'sodermanland', at: [58.996, 16.208], arrive: at(1, 11, 13), leave: at(1, 11, 14), back: { arrive: at(1, 16, 31), leave: at(1, 16, 32) }, via: [[59.18, 17.6], [59.13, 17.2], [59.06, 16.59]], over: [['sweden/stockholm', 0.3], ['sweden/sodermanland', 1]] },
    { port: 'Skövde', place: 'vastra-gotaland', at: [58.5, 14.3], arrive: at(1, 12, 19), leave: at(1, 12, 21), back: { arrive: at(1, 15, 22), leave: at(1, 15, 23) }, via: [[59.066, 15.11], [58.85, 14.66]], over: [['sweden/sodermanland', 0.2], ['sweden/orebro', 0.65], ['sweden/vastra-gotaland', 1]] },
    { port: 'Gothenburg', place: 'vastra-gotaland/goteborg', at: [57.72, 12.02], arrive: at(1, 13, 47), back: { leave: at(1, 14, 11) }, via: [[58.2, 14.2], [58.0, 13.7], [58.02, 13.02], [57.98, 12.4]], over: [['sweden/vastra-gotaland', 1]] },
  ],
})
const dala = defineVoyage({
  id: 'dala', kind: 'train',
  by: 'SJ',
  name: 'The Dala Line', own: 'Dalabanan',
  from: 'Stockholm', to: 'Falun',
  // Train 20 there, and 17 back.
  source: 'https://transitous.org',
  vessel: () => import('./vehicles').then((m) => m.dalaTrain), cars: 5, gap: 0.3,
  stops: [
    { port: 'Stockholm', place: 'stockholm/stockholm', at: [59.32, 18], leave: at(1, 13, 43), back: { arrive: at(1, 12, 15) } },
    { port: 'Uppsala', place: 'uppsala/uppsala', at: [59.858, 17.6], arrive: at(1, 14, 23), leave: at(1, 14, 24), back: { arrive: at(1, 11, 35), leave: at(1, 11, 36) }, over: [['sweden/stockholm', 0.5], ['sweden/uppsala', 1]] },
    { port: 'Sala', place: 'vastmanland/sala', at: [59.925, 16.6], arrive: at(1, 14, 59), leave: at(1, 15), back: { arrive: at(1, 10, 57), leave: at(1, 10, 59) }, via: [[59.95, 17.2]], over: [['sweden/uppsala', 0.7], ['sweden/vastmanland', 1]] },
    { port: 'Borlänge', place: 'dalarna', at: [60.5, 15.38], arrive: at(1, 16, 7), back: { arrive: at(1, 9, 54), leave: at(1, 9, 55) }, via: [[60.14, 16.17], [60.28, 15.98]], over: [['sweden/vastmanland', 0.4], ['sweden/dalarna', 1]] },
    { port: 'Falun', place: 'dalarna/falun', at: [60.74, 15.75], arrive: at(1, 16, 25), back: { leave: at(1, 9, 36) }, via: [[60.64, 15.44]], over: [['sweden/dalarna', 1]] },
  ],
})
// It runs for two months in the summer. These are the times of 2026, as those of 2027 are not out yet.
const inland = defineVoyage({
  id: 'inland', kind: 'train',
  by: 'Inlandsbanan',
  name: 'The Inland Line', own: 'Inlandsbanan',
  from: 'Mora', to: 'Gällivare',
  source: 'https://res.inlandsbanan.se/upload/pdf/tidtabeller/a4_tidtabell_2026.pdf',
  vessel: () => import('./vehicles').then((m) => m.inlandTrain), cars: 1,
  stops: [
    { port: 'Mora', place: 'dalarna/mora', at: [61.33, 14.62], leave: at(1, 13, 52), back: { arrive: at(2, 12, 36) }, note: 'The real one only runs from the middle of June to the middle of August.' },
    { port: 'Östersund', place: 'jamtland/ostersund', at: [63.19, 14.6], arrive: at(1, 20, 13), leave: at(2, 7, 29), back: { arrive: at(1, 22, 1), leave: at(2, 7, 7) }, note: 'Everybody gets off and finds a bed. The train goes on in the morning.', via: [[61.6, 14.66], [62.03, 14.4], [62.65, 14.2], [62.98, 14.25]], over: [['sweden/dalarna', 0.42], ['sweden/jamtland', 1]] },
    { port: 'Vilhelmina', place: 'vasterbotten', at: [64.62, 16.65], arrive: at(2, 11, 27), back: { arrive: at(1, 17, 59) }, note: 'There is an hour for lunch in the timetable, at a halt just north of here.', via: [[63.83, 15.6], [64.12, 16.2]], over: [['sweden/jamtland', 0.65], ['sweden/vasterbotten', 1]] },
    { port: 'Jokkmokk', place: 'norrbotten', at: [66.36, 19.78], arrive: at(2, 20, 12), back: { arrive: at(1, 9, 29) }, note: 'Just south of here the train stops for ten minutes, so that everybody can look at the Arctic Circle.', via: [[65.1, 17.11], [65.53, 17.53], [65.59, 19.17], [66.02, 19.62]], over: [['sweden/vasterbotten', 0.55], ['sweden/norrbotten', 1]] },
    { port: 'Gällivare', place: 'norrbotten', at: [67.133, 20.65], arrive: at(2, 21, 39), back: { leave: at(1, 8) }, note: 'The line ends here, among the mines.', via: [[66.44, 20.3], [66.66, 20.74]], over: [['sweden/norrbotten', 1]] },
  ],
})

const kust = defineVoyage({
  id: 'kust', kind: 'train',
  by: 'SJ',
  name: 'The Coast-to-Coast Line', own: 'Kust till kust-banan',
  from: 'Gothenburg', to: 'Kalmar',
  // Train 327 there, and 336 back.
  source: 'https://transitous.org',
  vessel: () => import('./vehicles').then((m) => m.kustTrain), cars: 4, gap: 0.3,
  stops: [
    { port: 'Gothenburg', place: 'vastra-gotaland/goteborg', at: [57.72, 12.02], leave: at(1, 10, 4), back: { arrive: at(1, 15, 55) } },
    { port: 'Borås', place: 'vastra-gotaland', at: [57.52, 13.05], arrive: at(1, 10, 57), leave: at(1, 10, 59), back: { arrive: at(1, 14, 55), leave: at(1, 14, 57) }, via: [[57.6, 12.06], [57.42, 12.35], [57.42, 12.75]], over: [['sweden/vastra-gotaland', 1]] },
    { port: 'Värnamo', place: 'jonkoping', at: [57.19, 14.04], arrive: at(1, 12, 9), back: { arrive: at(1, 13, 46), leave: at(1, 13, 47) }, via: [[57.4, 13.5]], over: [['sweden/vastra-gotaland', 0.45], ['sweden/jonkoping', 1]] },
    { port: 'Växjö', place: 'kronoberg', at: [57.1, 14.95], arrive: at(1, 12, 47), leave: at(1, 12, 48), back: { arrive: at(1, 13, 6) }, via: [[57.13, 14.45]], over: [['sweden/jonkoping', 0.35], ['sweden/kronoberg', 1]] },
    { port: 'Kalmar', place: 'kalmar/kalmar', at: [56.67, 16.3], arrive: at(1, 14, 6), back: { leave: at(1, 11, 52) }, via: [[56.96, 15.45], [56.72, 15.62], [56.72, 15.95]], over: [['sweden/kronoberg', 0.5], ['sweden/kalmar', 1]] },
  ],
})

// She sails from May to September, and the programme says that all times are about right. This is the one of 2026.
const juno = defineVoyage({
  id: 'juno', kind: 'ship',
  by: 'Rederi AB Göta Kanal',
  name: 'The Göta Canal', own: 'Göta kanal',
  from: 'Gothenburg', to: 'Stockholm',
  // The other way: https://www.gotacanal.se/globalassets/misc/dagsprogram/2026/classic-canal-cruise-sto-4days-2026.pdf
  source: 'https://www.gotacanal.se/globalassets/misc/dagsprogram/2026/classic-canal-cruise-got-4days-2026.pdf',
  vessel: () => import('./canal').then((m) => m.vessel),
  stops: [
    { port: 'Gothenburg', place: 'vastra-gotaland/goteborg', at: [57.72, 11.7], leave: at(1, 9), back: { arrive: at(4, 16) }, note: 'Juno is from 1874. She only sails from May to September, and here she makes an exception.' },
    { port: 'Trollhättan', place: 'vastra-gotaland', at: [58.22, 12.5], arrive: at(1, 14, 45), leave: at(1, 17, 30), back: { arrive: at(4, 8, 30), leave: at(4, 11, 15) }, note: 'Four locks lift her 32 metres, past the falls.', mark: () => import('./canal').then((m) => m.lock), via: [[57.9, 11.85], [58.03, 12.2]] },
    { port: 'Sjötorp', place: 'vastra-gotaland', at: [58.85, 14.02], arrive: at(2, 3, 30), leave: at(2, 5, 45), back: { arrive: at(3, 21, 30), leave: at(3, 23) }, note: 'The Göta Canal begins here. It has 58 narrow locks.', mark: () => import('./canal').then((m) => m.lock), via: [[58.45, 12.5], [58.75, 12.75], [58.97, 13.3], [58.95, 13.75]] },
    { port: 'Karlsborg', place: 'vastra-gotaland', at: [58.5, 14.62], arrive: at(2, 17), leave: at(2, 19, 15), back: { arrive: at(3, 8), leave: at(3, 10) }, note: 'In a war, the king, the government and the gold were to move into this fortress.', mark: () => import('./canal').then((m) => m.fortress), via: [[58.72, 14.2], [58.62, 14.47]] },
    { port: 'Motala', place: 'ostergotland', at: [58.54, 15.03], arrive: at(2, 21, 30), leave: at(3, 4), back: { arrive: at(2, 22, 15), leave: at(3, 5, 45) }, note: 'She sleeps here tonight. She was built in this town.', mark: () => import('./canal').then((m) => m.works) },
    { port: 'Berg', place: 'ostergotland', at: [58.49, 15.5], arrive: at(3, 10, 20), leave: at(3, 13), back: { arrive: at(2, 12, 55), leave: at(2, 15, 35) }, note: 'Fifteen locks take two hours and a half. There is time to walk to the church in Vreta and back.', via: [[58.55, 15.27]] },
    { port: 'Söderköping', place: 'ostergotland', at: [58.47, 16.35], arrive: at(3, 20, 30), leave: at(3, 21, 30), back: { arrive: at(2, 4, 30), leave: at(2, 5) }, note: 'One hour in town, which is known for its ice cream.', mark: () => import('./canal').then((m) => m.ice), via: [[58.48, 15.9]] },
    { port: 'Stockholm', place: 'stockholm/stockholm', at: [59.32, 17.62], arrive: at(4, 16), back: { leave: at(1, 9) }, via: [[58.45, 16.8], [58.5, 17.2], [58.75, 17.65], [59.0, 17.8], [59.16, 17.72], [59.25, 17.58]] },
  ],
})

const karlskrona = defineVoyage({
  id: 'karlskrona', kind: 'train',
  by: 'Öresundståg',
  name: 'The Blekinge Coast Line', own: 'Blekinge kustbana',
  from: 'Malmö', to: 'Karlskrona',
  // Train 1044 there, and 1077 back, which goes on over the bridge to Copenhagen. Tuesday 12 January 2027, like the others from there.
  source: 'https://transitous.org',
  vessel: () => import('./vehicles').then((m) => m.coastTrain), cars: 3, gap: 0.3,
  stops: [
    { port: 'Malmö', place: 'skane/malmo', at: [55.62, 13.06], leave: at(1, 10, 27), back: { arrive: at(1, 13, 33) } },
    { port: 'Lund', place: 'skane/lund', at: [55.83, 13.32], arrive: at(1, 10, 39), leave: at(1, 10, 41), back: { arrive: at(1, 13, 19), leave: at(1, 13, 21) }, over: [['sweden/skane', 1]] },
    // https://sv.wikipedia.org/wiki/Kristianstads_centralstation
    { port: 'Kristianstad', place: 'skane', at: [56.2, 14.3], arrive: at(1, 11, 33), leave: at(1, 11, 40), back: { arrive: at(1, 12, 20), leave: at(1, 12, 25) }, note: 'The train turns round here, so whoever sat facing forwards now rides backwards.', via: [[56.17, 13.85]], over: [['sweden/skane', 1]] },
    { port: 'Karlshamn', place: 'blekinge', at: [56.34, 14.66], arrive: at(1, 12, 21), back: { arrive: at(1, 11, 36) }, over: [['sweden/skane', 0.35], ['sweden/blekinge', 1]] },
    { port: 'Karlskrona', place: 'blekinge/karlskrona', at: [56.38, 15.69], arrive: at(1, 13, 12), back: { leave: at(1, 10, 48) }, via: [[56.5, 14.74], [56.57, 15.17], [56.52, 15.56]], over: [['sweden/blekinge', 1]] },
  ],
})

// The evening boat of Fridays and Sundays in the winter. On other days she is not there until after midnight.
const oskarshamn = defineVoyage({
  id: 'oskarshamn', kind: 'ship',
  by: 'Destination Gotland',
  name: 'The ferry from Småland',
  from: 'Oskarshamn', to: 'Visby',
  source: 'https://farjor.avgangstavle.com/oskarshamn-visby/',
  vessel: () => import('./gotland/models').then((m) => (kit, g) => void m.liner(kit, g, 0.56)),
  stops: [
    { port: 'Oskarshamn', place: 'kalmar', at: [57.37, 17.0], leave: at(1, 20, 10), back: { arrive: at(1, 19, 15) } },
    { port: 'Visby', place: 'gotland/visby', at: [57.7, 18.02], arrive: at(1, 23, 5), back: { leave: at(1, 16, 20) }, via: [[57.5, 17.4]], over: [['sweden/kalmar', 0.35], ['sweden/gotland', 1]] },
  ],
})

// Her summer of 2026, from June to the beginning of August. The times of 2027 are not out yet.
const mariefred = defineVoyage({
  id: 'mariefred', kind: 'ship',
  by: 'Gripsholms-Mariefreds Ångfartygs AB',
  name: 'The steamer to Mariefred',
  from: 'Stockholm', to: 'Mariefred',
  source: 'https://mariefred.info/turlista-priser/',
  vessel: () => import('./mariefred').then((m) => m.vessel),
  stops: [
    { port: 'Stockholm', place: 'stockholm/stockholm', at: [59.326, 18.05], leave: at(1, 10), back: { arrive: at(1, 20) }, note: 'S/S Mariefred has sailed this way since 1903. She only does it in the summer, and here she makes an exception.' },
    // The piers are where OpenStreetMap has them.
    { port: 'Sandviken', place: 'stockholm', at: [59.273, 17.513], arrive: at(1, 11, 50), back: { arrive: at(1, 17, 50) }, over: [['sweden/stockholm', 1]] },
    { port: 'Enhörna-Ekensberg', place: 'stockholm', at: [59.308, 17.408], arrive: at(1, 12, 25), back: { arrive: at(1, 17, 30) }, over: [['sweden/stockholm', 1]] },
    { port: 'Mariefred', place: 'sodermanland', at: [59.2575, 17.227], arrive: at(1, 13, 30), back: { leave: at(1, 16, 30) }, note: 'The castle is right beside the pier.', over: [['sweden/stockholm', 0.35], ['sweden/sodermanland', 1]] },
  ],
})

export default [gothenburg, stockholm, malmo, night, jamtland, gotland, west, dala, kust, inland, juno, karlskrona, oskarshamn, mariefred]
