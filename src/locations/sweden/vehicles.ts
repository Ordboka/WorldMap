// The real colours of what runs in Sweden today. The shapes are the ones Norway uses: carriages, buses and ferries that point along +x.
// Trains checked against the photos at https://www.nic.funet.fi/pub/pics/railways/Sweden/ and in the article on each type (X 2000, Regina, X60, X61, X62, X31, ER1, X11, X3, X15p, Y1) at https://sv.wikipedia.org. A county adds what it needs here, with where it was seen.
import type * as T from 'three'
import { carries } from '@/core/voyage'
import type { Kit } from '@/engine/kit'
import { AMBER, bus as anyBus, engine, multiple, oval, railcar as anyRailcar, SJ3000, turns as anyTurns, type BusLivery, type Draw, type EngineLivery, type RailLivery, type To } from '@/locations/norway/vehicles'

const RAIL = {
  /** SJ's X 2000, the grey wedge: from Stockholm to the south and the west. */
  sj: { body: '#a7acae', roof: '#83898d', nose: '#8f9598', skirt: '#7b8185', rake: 0.8, form: 'wedge', text: { say: '@sj', ink: '#ffffff', high: 0.24 }, name: { say: '@sj', ink: '#ffffff', up: 0.42, high: 0.17 } },
  /** SJ 3000, paler: nearly every fast train from Stockholm to the north (https://sv.wikipedia.org/wiki/Bombardier_Regina). */
  sj3000: SJ3000,
  /** Tåg i Bergslagen: white and brown, with a red top. Dalarna, Gävle, Örebro, Västerås. */
  bergslagen: { body: '#ece9e2', roof: '#b23a46', nose: '#b23a46', doors: '#dcd6cc', rake: 0.55, form: 'regina', text: [{ say: 'TÅG I BERGSLAGEN', ink: '#6e4a44', high: 0.12 }, { say: '@tib', ink: '#b23a46', high: 0.2, at: 0.9 }], name: { say: '@tib', ink: '#ffffff', up: 0.3, high: 0.18 } },
  /** Inlandsbanan's old railbuses, from Mora or Östersund to Gällivare. */
  inland: { body: '#e4e6e4', roof: '#9aa3a7', skirt: '#cf2f3a', rake: 0.08, form: 'flat', text: { say: 'INLANDSBANAN', ink: '#33505f' } },
  /** Norrtåg: blue with a yellow top. Everything north of Sundsvall. */
  norr: { body: '#1f5fb4', roof: '#f0b83a', nose: '#1f5fb4', ring: '#f0b83a', rake: 0.7, form: 'coradia', art: [['#f0b83a', [[-1, 0.88], [1, 0.88], [1, 0.97], [-1, 0.97]]]], text: { say: 'norrtåg', ink: '#ffffff', high: 0.12 }, name: { say: '»NORRTÅG»', ink: '#f0b83a', up: 0.25, high: 0.075 }, sign: AMBER },
  /** Mälartåg: white with a blue front, two floors. Around Lake Mälaren. */
  malar: { body: '#eef0f1', roof: '#d9dde0', nose: '#2456b8', upper: '#2456b8', chin: '#d3d7da', doors: '#c8404a', rake: 0.55, form: 'dosto', name: [{ say: '@malar', ink: '#ffffff', up: 0.32, high: 0.1 }, { say: 'Mälartåg', ink: '#ffffff', up: 0.235, high: 0.07 }], sign: AMBER },
  /** Västtågen: white and grey, with a yellow band around the front. */
  vast: { body: '#e6e8ea', roof: '#f0b428', ring: '#f0b428', band: '#3b4149', doors: '#e98b2c', rake: 0.6, form: 'regina', name: { say: '@vast', ink: '#2f6fb0', up: 0.27, high: 0.17 }, face: { eyes: [[0.74, 0.35, 0.1, 0.07, 0.5]] } },
  /** The new train of Västtågen, X80: white, with blue around the front and on the doors (https://sv.wikipedia.org/wiki/Avelia_Stream_Nordic). */
  avelia: { body: '#f2f4f6', roof: '#c9ced3', ring: '#2f8fd0', doors: '#2f8fd0', rake: 0.7, form: 'coradia', art: [['#2f8fd0', [[-0.25, 0.02], [0.03, 0.02], [0.25, 0.97], [-0.25, 0.97]]], ['#7cc4ea', [[0.07, 0.02], [0.15, 0.02], [0.37, 0.97], [0.29, 0.97]]]], name: [{ say: '@vast', ink: '#2f8fd0', up: 0.3, high: 0.15 }, { say: '80012', ink: '#8b939a', up: 0.2, high: 0.06 }], sign: AMBER },
  /** Pågatåg: purple. Skåne. */
  paga: { body: '#6f74c4', roof: '#8b90d4', nose: '#7377d4', rake: 0.6, form: 'coradia', art: [['#8d92dd', [[-1, 0.02], [-0.5, 0.02], [-0.3, 0.97], [-1, 0.97]]], ['#5f63b6', [[0.2, 0.02], [0.5, 0.02], [0.7, 0.97], [0.4, 0.97]]]], name: { say: 'Skånetrafiken', ink: '#ffffff', up: 0.3, high: 0.075 }, sign: AMBER },
  /** Öresundståg: grey, with a black front of rubber that is as flat as a door. */
  oresund: { body: '#b9bdc2', roof: '#8d939a', nose: '#24262b', doors: '#a8432f', rake: 0.05, form: 'gate', text: { say: 'ÖRESUNDSTÅG', ink: '#b04a3c', high: 0.11, at: 0.6, up: 0.28 }, name: { say: '4310', ink: '#ffffff', up: 0.36, high: 0.08, on: '#8d9399' } },
  /** Krösatåg: white, with a yellow front and red at the bottom, X11. Småland. */
  krosa: { body: '#f1f1ec', roof: '#f3cf1f', skirt: '#cf3a30', chin: '#cf3a30', upper: '#f3cf1f', doors: '#efb52a', rake: 0.6, form: 'eighties', text: { say: 'KRÖSATÅGEN', ink: '#cf3a30' }, name: { say: 'KRÖSATÅGEN', ink: '#cf3a30', up: 0.32, high: 0.1 }, sign: '#fff4d8' },
  /** Östgötapendeln: white, red and orange. */
  ostgota: { body: '#f4f4f1', roof: '#dfe2e3', ring: '#e2392f', art: [['#ee8a2f', oval(0, 0.3, 0.42, 0.75)], ['#f4f4f1', oval(-0.07, 0.2, 0.3, 0.6)], ['#e2392f', oval(0.62, 0.75, 0.36, 0.8)], ['#f0a040', oval(0.7, 0.85, 0.22, 0.6)]], rake: 0.6, form: 'coradia', sign: AMBER },
  /** Upptåget, a part of Mälartåg since 2022: the same blue train with two floors (https://sv.wikipedia.org/wiki/Upptåget). */
  upp: { body: '#d9dde1', roof: '#c4cace', nose: '#2456b8', upper: '#2456b8', chin: '#d3d7da', doors: '#c8404a', rake: 0.6, form: 'dosto', text: { say: 'Upptåget', ink: '#23272e', up: 0.43, high: 0.11, at: 0.82 }, name: { say: '@ul', ink: '#ffffff', up: 0.29, high: 0.15 }, sign: AMBER },
  /** Värmlandstrafik: white with a yellow top and a green line. */
  varmland: { body: '#eef0ee', roof: '#f0b83a', nose: '#f3c14c', skirt: '#4f9a4c', rake: 0.6, form: 'regina', text: { say: 'Värmlandstrafik', ink: '#3f7f3f' } },
  /** X-tåget, Gävleborg: grey and white, with red. */
  xtag: { body: '#d6d8da', roof: '#d2303a', nose: '#e0453f', slash: '#d2303a', rake: 0.6, form: 'regina', text: { say: 'X-tåget', ink: '#c02a34' }, name: { say: 'X-tåget', ink: '#ffffff' } },
  /** Norrtåg, from the four counties of the north: blue, with yellow under the roof and around the front. */
  norrtag: { body: '#2f4fae', roof: '#e9a63a', ring: '#e9a63a', skirt: '#263c80', rake: 0.75, form: 'coradia', art: [['#e9a63a', [[-1, 0.88], [1, 0.88], [1, 0.97], [-1, 0.97]]]], text: { say: 'norrtåg', ink: '#ffffff', high: 0.12 }, name: { say: '»NORRTÅG»', ink: '#e9a63a', up: 0.25, high: 0.075 }, sign: AMBER },
  /** SL's commuter trains (X60) around Stockholm: white, with blue doors and a blue sweep around the dark front. */
  pendel: { body: '#eef1f5', roof: '#dfe4ea', ring: '#3f8fd0', doors: '#2f7fc6', rake: 0.6, form: 'coradia', art: [['#3f8fd0', [[-1, 0.27], [0.6, 0.27], [0.86, 0.4], [1, 0.62], [1, 0.74], [0.82, 0.48], [0.58, 0.34], [-1, 0.34]]]], face: { glass: [0.25, 0.92, 0.78, 0.2, 0.12, 0.24] }, name: { say: '@sl', ink: '#ffffff', on: '#151a22', up: 0.35, high: 0.15 }, sign: AMBER },
  /** Roslagsbanan, the narrow line to Täby and Kårsta: light blue, the X15p of 2023. */
  roslag: { body: '#3fa4df', roof: '#8fb6cf', skirt: '#2f86bd', doors: '#2f8cc4', rake: 0.3, form: 'flirt', name: [{ say: '@sl', ink: '#2374ae', up: 0.25, high: 0.14 }, { say: '720A', ink: '#ffffff', up: 0.14, at: -0.72, high: 0.06 }], face: { eyes: [[0.62, 0.26, 0.05, 0.05, 0, true], [0.5, 0.36, 0.1, 0.022, 0.1]] }, sign: AMBER },
  /** Snälltåget, Stockholm to Malmö and on to Germany: pale carriages with red ends behind a red engine (https://en.wikipedia.org/wiki/Snälltåget). */
  snall: { body: '#ece8e1', roof: '#8b9093', ends: '#d8262e', rake: 0, form: 'coach', text: { say: 'SNÄLLTÅGET', ink: '#d8262e' } },
  /** SJ InterCity to Falun and Mora: ribbed carriages, all black, behind an Rc6 (https://commons.wikimedia.org/wiki/File:SJ_Rc6_1413_%2B_train,_Stockholm_C,_2019_(01).jpg).
   * SJ 3000 comes to that line in 2030, and not before: https://via.tt.se/pressmeddelande/4663262/sj-moderniserar-snabbtaget-x55-for-ytterligare-20-ar-i-trafik */
  ic: { body: '#3a3d42', roof: '#4b4f55', skirt: '#2b2d31', rake: 0, form: 'coach', text: { say: '@sj', ink: '#e6e8ea', high: 0.22 } },
  /** SJ's night train to Narvik: carriages of ribbed steel, darker below, with a red door at each end (B9, BC4 and WL4 at https://www.jarnvag.net/vagnguide). */
  night: { body: '#cfd2d3', roof: '#82888d', skirt: '#7b8289', ends: '#d3242c', rake: 0, form: 'coach', text: { say: '@sj', ink: '#3d4248', high: 0.22 } },
  /** The airport train to Arlanda, X3: pale grey, with a yellow nose (https://sv.wikipedia.org/wiki/X3_(tåg)). */
  arlanda: { body: '#d5d8dc', roof: '#3b3f45', nose: '#f0dc2e', rake: 0.95, form: 'arrow', art: [['#f0dc2e', [[1, 0.97], [0.5, 0.97], [0.8, 0.55], [1, 0.3]]]], text: { say: 'arlanda express', ink: '#33383f', high: 0.14 }, name: { say: 'A', ink: '#33383f', up: 0.28, high: 0.13 }, face: { glass: [0.5, 0.985, 0.84, 0.1, 0.01, 0.06] }, sign: '#ff5a3c' },
} satisfies Record<string, RailLivery>
/** What goes in front of carriages that have no driver's cab. */
const ENGINES: Partial<Record<Rail, EngineLivery>> = {
  /** An Rc6 of SJ: grey, with a red front (the night train in Boden, February 2026: https://www.railpictures.net/photo/902441). */
  ic: { body: '#34373c', line: '#54585f', roof: '#26282c', vents: '#1f2125', lean: 0.07 },
  night: { body: '#8b9197', line: '#b9bec2', roof: '#3d4248', nose: '#cf2530', lean: 0.07 },
  /** Snälltåget's Vectron: red, with white letters along the side. */
  snall: { body: '#d8232b', line: '#c01d25', vents: '#f4efe8', roof: '#43484e', nose: '#d8232b', lean: 0.26 },
}
/** Vy's trains from Oslo run here too, and are drawn in Norway. */
export type Rail = keyof typeof RAIL | 'vy'
/** The journeys in voyages.ts that you can go on with these trains wherever they are. The others run on many lines, so a scene says which journey a train is on, and only if it looks like the one that really runs there. */
const SERVICE: Partial<Record<Rail, string[]>> = { snall: ['malmo'], night: ['night'], ic: ['dala'], inland: ['inland'] }
type Look = Omit<Parameters<typeof anyRailcar>[3], 'nose'>
/** One carriage. `nose` 1 or -1 puts a driver's cab at that end, 2 at both. */
export const railcar = (kit: Kit, g: T.Object3D, name: Rail, look: Look & { nose?: -1 | 0 | 1 | 2 }) => { g.name ||= `vehicle ${name}`; if (SERVICE[name]) carries(g, ...SERVICE[name]); return anyRailcar(kit, g, name === 'vy' ? name : RAIL[name], look) }
/** Carriage `i` of `n`, with an engine in front where there has to be one. */
const wagon = (kit: Kit, g: T.Object3D, name: Rail, i: number, n: number, look: Look) => { const front = ENGINES[name]; if (!front) return railcar(kit, g, name, { ...look, arm: i === (n > 1 ? 1 : 0) && name !== 'inland', nose: n === 1 ? 2 : i ? (i === n - 1 ? -1 : 0) : 1 }); if (i) return railcar(kit, g, name, look); g.name ||= `vehicle ${name}`; if (SERVICE[name]) carries(g, ...SERVICE[name]); return engine(kit, g, front, look) }
/** A whole train, ready for `run` and `shuttle` in land.ts, which want carriages .48 apart. `to` is where it goes, for both ends or for each. */
export const train = (kit: Kit, root: T.Object3D, name: Rail, n: number, { len = 0.44, h = 0.17, w = 0.16, to }: { len?: number; h?: number; w?: number; to?: To } = {}) => Array.from({ length: n }, (_, i) => wagon(kit, kit.live(root), name, i, n, { len, h, w, to }))
/** Different trains that take turns on one line (see `turns` in Norway): `'sj'`, or `['vy', 'gothenburg']` for one that takes people on a journey. Only a train that really looks like that on the journey gets it. `to` says where each of them goes. */
export const turns = (kit: Kit, root: T.Object3D, every: Parameters<typeof anyTurns>[2], n: number, names: (Rail | [name: Rail, ...voyages: string[]])[], { len = 0.44, h = 0.17, w = 0.16, to, ...look }: Partial<Omit<Look, 'to'>> & { to?: Partial<Record<Rail, To>> } = {}) => anyTurns(kit, root, every, n, names.map((what) => { const [name, ...ids] = [what].flat() as [Rail, ...string[]]; return Object.assign<Draw, { hauled: boolean }>((g, i, n) => { wagon(kit, g, name, i, n, { len, h, w, to: to?.[name], ...look }); if (ids.length) carries(g, ...ids) }, { hauled: !!ENGINES[name] }) }))

/** The sides between the windows, black on most new buses. */
const GLASS: [string, [number, number][]] = ['#23272e', [[-1, 0.46], [1, 0.46], [1, 0.9], [-1, 0.9]]]
const BUS = {
  /** SL in Stockholm: the ordinary red ones. */
  sl: { body: '#d3222c', text: { say: '@sl', ink: '#ffffff', up: 0.22, high: 0.17, at: -0.3 }, name: { say: '@sl', ink: '#ffffff', up: 0.3, high: 0.1 } },
  /** The blue ones on the trunk lines, 1 to 4 (line 1 in October 2023: https://commons.wikimedia.org/wiki/Category:Buses_in_Stockholm). */
  slBlue: { body: '#1f4f9c', text: { say: '@sl', ink: '#ffffff', up: 0.22, high: 0.17, at: -0.3 }, name: { say: '@sl', ink: '#ffffff', up: 0.3, high: 0.1 } },
  /** Skånetrafiken: yellow between the towns, green inside them (https://sv.wikipedia.org/wiki/Skånetrafiken). */
  skane: { body: '#f2b61d', name: { say: 'Skånetrafiken', ink: '#3b3f44', up: 0.3, high: 0.075 }, text: { say: 'Skånetrafiken', ink: '#3b3f44', high: 0.1 } },
  skaneCity: { body: '#4fbf3a', name: { say: 'Skånetrafiken', ink: '#ffffff', up: 0.3, high: 0.075 }, text: { say: 'Skånetrafiken', ink: '#ffffff', high: 0.1 } },
  /** Östgötatrafiken: white, with rings of orange and red at the back (photos at https://sv.wikipedia.org/wiki/Östgötatrafiken). */
  ostgota: { body: '#f4f4f1', art: [['#f2a13c', oval(-0.62, 0.3, 0.5, 0.8)], ['#f4f4f1', oval(-0.68, 0.2, 0.36, 0.62)], ['#d52f38', oval(-0.74, 0.16, 0.32, 0.54)], ['#f4f4f1', oval(-0.8, 0.1, 0.2, 0.36)]], name: { say: 'Östgötatrafiken', ink: '#d52f38', up: 0.3, high: 0.07 } },
  /** Blekingetrafiken: silver, with a red front and red under the roof (photos at https://commons.wikimedia.org/wiki/Category:Blekingetrafiken). */
  blekinge: { body: '#c3c7cb', front: '#b5202e', roof: '#dfe2e4', art: [['#b5202e', [[-1, 0.9], [1, 0.9], [1, 1], [-1, 1]]], ['#b5202e', [[-0.62, 0.1], [-0.5, 0.26], [-0.62, 0.42], [-0.74, 0.42], [-0.74, 0.1]]]], text: { say: 'Blekingetrafiken', ink: '#a01f2c', high: 0.12 }, name: { say: 'Blekingetrafiken', ink: '#ffffff', up: 0.3, high: 0.07 } },
  // After the photographs in the article on each company at https://sv.wikipedia.org: Dalatrafik, X-trafik, Länstrafiken i Jämtlands län, Kalmar länstrafik, Luleå Lokaltrafik.
  dala: { body: '#eef0f0', text: [{ say: '@dala', ink: '#cf2f2f', up: 0.26, high: 0.26, at: 0.34 }, { say: 'DALATRAFIK', ink: '#b3262a', high: 0.07, up: 0.38, at: -0.1 }], art: [['#2a2f3a', [[-0.98, 0.42], [0.2, 0.42], [0.2, 0.46], [-0.98, 0.46]]]], name: { say: 'DALATRAFIK', ink: '#b3262a', up: 0.31, high: 0.065 } },
  /** Yellow, with a red front and a red X as high as the bus (X-trafik's manual for buses: https://regiongavleborg.se/globalassets/regional-utveckling/samhallsplanering-och-infrastruktur/kollektivtrafik/manualer/fordonsmanual_bussar_2020.pdf, and one in Gävle: https://commons.wikimedia.org/wiki/File:Vy71501-01.jpg). */
  xtrafik: { body: '#f2c51f', front: '#d62a2a', art: [['#d62a2a', [[-0.86, 0], [-0.64, 0], [-0.1, 1], [-0.32, 1]]], ['#d62a2a', [[-0.1, 0], [-0.32, 0], [-0.86, 1], [-0.64, 1]]]], text: { say: 'Xtrafik', ink: '#33261a', up: 0.3, high: 0.11, at: -0.04 }, name: { say: 'Xtrafik', ink: '#33261a', on: '#f2c51f', up: 0.27, at: -0.5, high: 0.08 } },
  /** The town buses of Östersund. */
  ostersund: { body: '#efc23a', art: [['#e8702a', [[-0.99, 0.02], [-0.4, 0.02], [-0.6, 0.5], [-0.99, 0.97]]], ['#efc23a', oval(-0.86, 0.36, 0.1, 0.24)]], text: { say: 'stadsbussarna', ink: '#d85a1c', up: 0.15, high: 0.17 } },
  kalmar: { body: '#f0c323', front: '#d32f2c', rear: '#d32f2c', text: { say: 'Kalmar länstrafik', ink: '#7c6413', high: 0.09 } },
  /** Luleå Lokaltrafik: red all over (https://commons.wikimedia.org/wiki/File:LLT_bus_line_4_at_Luleå_tingsrätt.jpg). */
  lulea: { body: '#d0281f', roof: '#c02018', text: { say: 'LLT', ink: '#ffffff', up: 0.24, high: 0.11, at: -0.3 } },
  /** Din Tur in Västernorrland: white, with a thin green line under dark glass (line 4 in Sundsvall: https://commons.wikimedia.org/wiki/File:Nobina_7863-Din_Tur.jpg). */
  dintur: { body: '#f3f4f2', art: [GLASS, ['#9ccb3b', [[-1, 0.41], [1, 0.41], [1, 0.45], [-1, 0.45]]]], text: { say: '@dintur', ink: '#3f9a3c', up: 0.22, high: 0.2, at: -0.3 }, name: [{ say: '@dintur', ink: '#3f9a3c', up: 0.3, at: -0.22, high: 0.12 }, { say: 'DIN TUR', ink: '#22252b', up: 0.3, at: 0.2, high: 0.08 }] },
  /** Länstrafiken Örebro: white, with a blue wave under dark glass (the town's in 2019: https://www.svt.se/nyheter/lokalt/orebro/exklusiva-bilder-har-ar-de-nya-orebrobussarna, a new one: https://svealandstrafiken.se). Lines 1 and 2 have green ones since 2026. */
  orebro: { body: '#f4f4ef', art: [GLASS, ['#2468d8', [[-1, 0.47], [1, 0.47], [1, 0.22], [0.88, 0.22], [0.74, 0.28], [0.56, 0.37], [0.4, 0.38], [0.2, 0.32], [-0.05, 0.24], [-0.3, 0.2], [-0.5, 0.24], [-0.74, 0.34], [-1, 0.3]]]] },
  /** Värmlandstrafik, outside Karlstad: yellow (one in Karlskoga: https://commons.wikimedia.org/wiki/File:Örebro+Värmland_buss_i_Karlskoga,_20220902.jpg). */
  varmland: { body: '#f2ae22', art: [GLASS], text: { say: 'Värmlandstrafik', ink: '#2f6b3f', up: 0.3, high: 0.1, at: -0.2 } },
  /** The electric Yutongs in Kiruna since July 2026: white, with the name and a Sami pattern (https://kiruna.se/arkiv/nyhetsarkiv/nyheter/2026-07-01-ny-trafikutovare-fran-1-juli.html). */
  kiruna: { body: '#eef0f2', art: [GLASS], text: [{ say: 'KIRUNA', ink: '#1f3843', up: 0.27, high: 0.2, at: -0.16 }, { say: '@kiruna', ink: '#1f3843', up: 0.26, high: 0.19, at: -0.84 }], face: { eyes: [[0.86, 0.22, 0.036, 0.095]] } },
  /** Kiruna Buss, line 950 to Abisko and Narvik: a white coach (https://kirunabuss.se). */
  kirunabuss: { body: '#f1f3f4', art: [GLASS], text: { say: 'KIRUNABUSS', ink: '#2b3540', up: 0.38, high: 0.11, at: -0.64 } },
  /** Skellefteå buss: white, with plum in sharp facets at the front (https://www.tabussen.nu/media/3q4bxhjz/buss-skea.jpg). */
  skelleftea: { body: '#f1eeea', front: '#8a2a66', roof: '#f1eeea', art: [['#23272e', [[-1, 0.46], [1, 0.46], [1, 0.985], [-1, 0.985]]], ['#8a2a66', [[1, 0], [0.34, 0], [0.12, 0.47], [1, 0.47]]], ['#b46a9c', [[0.5, 0.47], [0.3, 0.1], [0.06, 0.47]]], ['#8a2a66', [[0.16, 0.14], [-0.14, 0.22], [-0.22, 0.47], [0.1, 0.47]]]], text: { say: 'skellefteå buss', ink: '#ffffff', on: '#23272e', up: 0.94, high: 0.09, at: 0.5 } },
  /** Granbergs Buss, line 26 between Arvidsjaur and Skellefteå: a white coach with dark red arcs (https://granbergsgruppen.se, and its lines: https://granbergsgruppen.se/linjetrafik). */
  granberg: { body: '#f1f2f4', art: [GLASS, ['#a3262a', [[0.68, 0.16], [0.56, 0.3], [0.4, 0.37], [0.2, 0.36], [0.02, 0.27], [-0.1, 0.16], [0.02, 0.2], [0.06, 0.02], [0.22, 0.02], [0.26, 0.14], [0.34, 0.02], [0.44, 0.02], [0.32, 0.22], [0.44, 0.27]]], ['#a3262a', [[-0.14, 0.34], [-0.34, 0.34], [-0.46, 0.22], [-0.44, 0.14], [-0.3, 0.28]]]], text: { say: 'GRANBERGS BUSS', ink: '#a3262a', up: 0.36, high: 0.1, at: -0.68 }, name: { say: 'GRANBERGS BUSS', ink: '#e04a40', up: 0.31, high: 0.07 }, mask: true },
  /** Ultra in Umeå: green, and dark under the windscreen (https://www.tabussen.nu/ultra, and one of June 2026 at https://commons.wikimedia.org/wiki/File:Nobina_Sverige_5174_Umeå_VDL_Citea_2_SLFA-180_Electric_AAK_23W_2026-06-27.jpg). */
  ultra: { body: '#46b035', name: { say: 'ultra', ink: '#ffffff', up: 0.3, at: -0.35, high: 0.09 }, mask: true },
  /** Västtrafik in Göteborg: blue all over, in two shades (line 18 and the electric buses: https://commons.wikimedia.org/wiki/Category:Västtrafik_buses). */
  vast: { body: '#1f8fd6', art: [['#54b9e6', [[-0.9, 0.02], [-0.6, 0.02], [-0.5, 0.46], [-0.8, 0.46]]], ['#3fc6cf', [[-0.5, 0.02], [-0.3, 0.02], [-0.2, 0.46], [-0.4, 0.46]]]], name: { say: '@vast', ink: '#ffffff', up: 0.29, at: 0.4, high: 0.11 } },
  /** Hallandstrafiken: blue, with pale squares along the bottom and an H. */
  halland: { body: '#1f9be0', art: [['#a9dcf2', [[-0.95, 0.02], [0.2, 0.02], [0.2, 0.1], [0, 0.1], [0, 0.18], [-0.4, 0.18], [-0.4, 0.26], [-0.95, 0.26]]], ['#e9e6cf', [[-0.95, 0.02], [-0.2, 0.02], [-0.2, 0.09], [-0.95, 0.09]]]], text: { say: 'H', ink: '#ffffff', at: -0.3, up: 0.34, high: 0.16 } },
  /** UL: green in the town of Uppsala and yellow around it, both with the letters in a ring and a black field under the glass. */
  ulCity: { body: '#2fb457', text: { say: '@ul', ink: '#17301f', up: 0.22, high: 0.17, at: -0.3 }, name: { say: '@ul', ink: '#ffffff', up: 0.3, high: 0.11 }, mask: true },
  ul: { body: '#f4b41a', text: { say: '@ul', ink: '#2a2a2a', up: 0.22, high: 0.17, at: -0.3 }, name: { say: '@ul', ink: '#ffffff', up: 0.3, high: 0.11 }, mask: true },
  /** VL in Västerås: nearly black, with a blue field at the back and white below the windscreen. */
  vl: { body: '#23272f', front: '#f1f3ee', art: [['#2f7fc4', [[-1, 0], [-0.25, 0], [-0.55, 0.97], [-1, 0.97]]]] },
  /** Karlstadsbuss: red, the long ones too (https://commons.wikimedia.org/wiki/File:MAN_Lion%27s_City_Karlstadsbuss.jpg). */
  karlstad: { body: '#e2401f', roof: '#c8331a' },
} satisfies Record<string, BusLivery>
export type Bus = keyof typeof BUS
export { bound, says } from '@/locations/norway/vehicles'
export const bus = (kit: Kit, g: T.Object3D, name: Bus | BusLivery, look: Parameters<typeof anyBus>[3]) => { g.name ||= `vehicle ${typeof name === 'string' ? name : 'bus'}`; return anyBus(kit, g, typeof name === 'string' ? BUS[name] : name, look) }

/** Waxholmsbolaget's fast boats, such as Värmdö and Vånö: white, with a yellow and a blue line under the bridge and the same colours on the funnel. The bow points along +x.
 *  Photos at https://skargardsguiden.se/bat/B17 and https://skargardsguiden.se/bat/B15 */
export function waxholmBoat(kit: Kit, g: T.Object3D, len: number) {
  g.name ||= 'vehicle waxholm'
  const o = kit.group(g), white = '#f7f8f7', glass = '#2a323c', yellow = '#f0b52c', blue = '#1f78b8', hull = (k: number, tip = 1): [number, number][] => [[-1, -0.25 * k], [0.5, -0.25 * k], [0.84, -0.13 * k], [tip, 0], [0.84, 0.13 * k], [0.5, 0.25 * k], [-1, 0.25 * k]]; o.scale.setScalar(len / 2)
  kit.area(o, '#d9dee1', hull(0.92, 0.9), { y: -0.08, h: 0.14, soft: false }); kit.area(o, white, hull(1), { y: 0.05, h: 0.14, soft: false })
  // Two decks, both sloping back from the bow.
  kit.cut(o, white, [[-0.9, 0], [0.56, 0], [0.42, 0.17], [-0.84, 0.17]], 0.44, 0, 0.19, 0); for (let i = 0; i < 9; i++) kit.box(o, glass, 0.1, 0.075, 0.45, -0.76 + i * 0.125, 0.235, 0)
  kit.cut(o, white, [[-0.46, 0], [0.4, 0], [0.44, 0.09], [0.34, 0.2], [-0.4, 0.2]], 0.4, 0, 0.36, 0); kit.cut(o, glass, [[0.0, 0.1], [0.452, 0.1], [0.38, 0.175], [0.0, 0.175]], 0.41, 0, 0.36, 0); for (let i = 0; i < 3; i++) kit.box(o, glass, 0.07, 0.065, 0.41, -0.32 + i * 0.12, 0.46, 0)
  kit.box(o, yellow, 0.86, 0.018, 0.412, -0.01, 0.418, 0); kit.box(o, blue, 0.86, 0.018, 0.412, -0.01, 0.392, 0); kit.box(o, white, 0.8, 0.02, 0.42, -0.03, 0.56, 0)
  for (const s of [-1, 1]) { kit.box(o, white, 0.13, 0.14, 0.08, -0.62, 0.36, s * 0.13); kit.box(o, blue, 0.14, 0.05, 0.09, -0.62, 0.44, s * 0.13); kit.box(o, yellow, 0.14, 0.03, 0.09, -0.62, 0.41, s * 0.13); kit.box(o, '#25272c', 0.12, 0.05, 0.075, -0.62, 0.49, s * 0.13) }
  kit.rod(o, white, [0.02, 0.57, 0], [-0.04, 0.86, 0], 0.022); kit.rod(o, blue, [-0.02, 0.74, -0.09], [-0.02, 0.74, 0.09], 0.012)
  return g
}

const small = (name: Rail, n: number) => (kit: Kit, g: T.Object3D, i: number) => void wagon(kit, g, name, i, n, { len: 0.28, h: 0.13, w: 0.12, y: 0.03 })
/** What can be boarded, small enough for the map of the country. Vy runs the trains from Oslo, and SJ Nord the ones from Trondheim. */
export const malmoTrain = multiple('vy', 4, ['RE20 Malmö C', 'RE20 Oslo S']), stockholmTrain = multiple('sj3000', 4), merakerTrain = multiple('roros', 2), snallTrain = small('snall', 4), sleeper = small('night', 5), westTrain = small('sj', 5), dalaTrain = small('ic', 5), kustTrain = small('ic', 4), inlandTrain = small('inland', 1), coastTrain = small('oresund', 3)
