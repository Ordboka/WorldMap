// What people drive, county by county. Towns without a line of their own have that of their county.
import type { Fleet } from '@/engine/cars'

/** `electric`: how many of a hundred cars. `tractors`: the A-tractors, next to them. `rough`: vans, pickups and off-roaders. `sunny`: the old Beetles that come out in summer. How many there are of each model is a guess. */
const mix = (electric: number, tractors: number, rough = 8, sunny = 0): Fleet => { const rest = 100 - electric; return {
  swoop: electric * 0.35, saloon: electric * 0.2, pod: electric * 0.3, buzz: electric * 0.15,
  hatch: rest * 0.25, bmw: rest * 0.08, saab: rest * 0.07, brick: rest * 0.08, estate: rest * 0.24, volvo: rest * 0.16, suv: rest * 0.12,
  van: rough * 0.45, pickup: rough * 0.3, boxy: rough * 0.25, tractor: tractors, beetle: sunny } }

// Electric: 8.6 of a hundred in the whole country, 23 in the city of Stockholm and less than one in parts of the north (Trafikanalys, 2025: https://www.trafa.se/globalassets/statistik/vagtrafik/fordon/2026/fordon-i-lan-och-kommuner-2025.pdf).
// There is no list of all counties, so between those it is a guess. The county of Stockholm has the most, then Halland and Västra Götaland: https://www.borskollen.se/nyheter/27/elbilar-fortsatter-oka-i-stora-delar-av-sverige-men-har-ar-de-fortfarande-en-sallsynt-syn
// The most common cars are the Volvo V70 and the Golf: https://www.vibilagare.se/nyheter/volvo-v70-hotad-som-sveriges-vanligaste-bil
// The Volvo 240 and the Saab 900 were the two best-selling cars of 1979 (https://bestsellingcarsblog.com/1981/01/sweden-1979-volvo-240-and-saab-900-dominate). There are fewer left than here.
// A-tractors: 11 for every thousand people in Västernorrland and Dalarna, 1.2 in Stockholm (https://www.trafa.se/globalassets/statistik/vagtrafik/fordon/2022/fordon-2021.pdf), and many in all of the north (counted by county: https://via.tt.se/pressmeddelande/3327526/nu-nastan-50-000-registrerade-a-traktorer?publisherId=3235769).
// Here there are about five times as many, or nobody would ever meet one.
const few = 3, some = 6, many = 11
export default {
  '': mix(9, few),
  stockholm: mix(16, 0), 'stockholm/stockholm': mix(23, 0), uppsala: mix(10, some), halland: mix(11, few, 8, 6), 'vastra-gotaland': mix(11, few), 'vastra-gotaland/goteborg': mix(14, 0), skane: mix(10, 0),
  ostergotland: mix(8, few), sodermanland: mix(8, few), vastmanland: mix(8, few), orebro: mix(8, some), jonkoping: mix(8, some), kronoberg: mix(7, some), kalmar: mix(7, some, 8, 6), blekinge: mix(7, some, 8, 6), gotland: mix(7, some, 8, 6),
  varmland: mix(6, many, 12), dalarna: mix(6, many, 12), gavleborg: mix(6, many, 12), vasternorrland: mix(5, many, 12), jamtland: mix(5, many, 16), vasterbotten: mix(5, many, 14), norrbotten: mix(4, many, 18),
} satisfies Record<string, Fleet>
