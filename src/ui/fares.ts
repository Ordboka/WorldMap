// The tickets for the journeys. Each has a design of its own, after the app or the colours of whoever runs it: names and colours, never a logo.
// Seen in the apps of Vy, Go-Ahead Nordic and SJ, and on the pages of SJ Nord, Snälltåget, Inlandsbanan and Destination Gotland. For the others it is the ship.
import type { Place } from '@/core/registry'
import { arrives, clock, leaves, type Voyage } from '@/core/voyage'
import { h } from './dom'
import { times } from './patterns'
import { c, fir, l, p, peak, r } from './stickers/kit'
import './fares.css'
import { atb, caves, hill, ostgota, ruter, skane, skibladner, skyss, sl, vasttrafik } from './fares-local'

export interface Fare { voyage: Voyage; land: Place; legs: boolean[]; when?: Date; says: string; go(): void }
/** What a design gets: the two ends, the hours, the day it was earned ("31. des. 2026"), and one mark for each leg. */
export interface Print { v: Voyage; from: string; to: string; out: string; there: string; date: string; legs: boolean[]; marks: string }

const svg = (w: number, h: number, body: string, kind = '', fit = 'xMidYMid slice') => `<svg class="${kind}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="${fit}" aria-hidden="true">${body}</svg>`
const on = (legs: boolean[], i: number, yes: string, no: string) => (legs[i] ? yes : no)
/** Squares to scan. They say nothing. */
function code(id: string, n = 17) {
  let s = [...id].reduce((a, k) => (a * 31 + k.charCodeAt(0)) % 2147483647, 7)
  const eye = (x: number, y: number) => `M${x} ${y}h5v5h-5zM${x + 1} ${y + 1}v3h3v-3zM${x + 2} ${y + 2}h1v1h-1z`, near = (x: number, y: number) => (x < 6 && y < 6) || (x > n - 7 && y < 6) || (x < 6 && y > n - 7)
  const dots = Array.from({ length: n * n }, (_, i) => { s = (s * 16807) % 2147483647; const x = i % n, y = Math.floor(i / n); return s % 100 < 48 && !near(x, y) ? `M${x} ${y}h1v1h-1z` : '' }).join('')
  return svg(n, n, `<path fill-rule="evenodd" fill="currentColor" d="${eye(0, 0)}${eye(n - 5, 0)}${eye(0, n - 5)}${dots}"/>`, 'code', 'xMidYMid')
}
/** A way with a stop at every corner. The legs that are done are drawn in full. */
const way = (at: number[][], legs: boolean[], done: string, rest: string, w = 3, dot = 3.4) => `${at.slice(1).map(([x, y], i) => l(`M${at[i]}L${x} ${y}`, on(legs, i, done, rest), w)).join('')}${at.map(([x, y], i) => c(x, y, dot, '#fff', `stroke="${legs[i] || legs[i - 1] ? done : rest}" stroke-width="${w * 0.7}"`)).join('')}`
const clockIcon = svg(16, 16, `<g fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="8" r="6.300"/><path d="M8 4.500V8l2.500 1.800"/></g>`, 'glyph'), personIcon = svg(16, 16, `<g fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="5" r="2.800"/><path d="M2.800 14c.5-3.500 2.500-5 5.200-5s4.700 1.500 5.200 5"/></g>`, 'glyph')
const sweep = (colours: string[]) => svg(500, 112, colours.map((k, i) => p(`M${-40 + i * 70} 112Q${120 + i * 80} ${10 + i * 14} 520 ${-20 + i * 34}V${2 + i * 34}Q${190 + i * 80} ${32 + i * 16} ${60 + i * 70} 112z`, k)).join(''), 'back')

/** SJ Nord has five of them, so each has a picture from the way. */
const nord = (view: string) => ({ from, to, out, there, date, marks, v }: Print) => `<div class="side"><header><b>SJ Nord</b><i class="gem"></i><span>${v.own ?? ''}</span></header>
  <ol><li><time>${out}</time><b>${from}</b></li><li><time>${there}</time><b>${to}</b></li></ol><div class="foot"><span class="legs">${marks}</span><small>${date}</small></div></div>${svg(200, 112, view, 'view')}`
const views = {
  // The Arctic Circle, on Saltfjellet.
  nordland: r(0, 0, 200, 112, '#141d3b') + l('M-5 40q50-34 96-8t110-22M-5 54q60-30 104-6t106-26', '#4fd6a0', 9, 'opacity=".45"') + l('M10 30q50-22 90 0t100-20', '#9b7be0', 5, 'opacity=".5"') + times(14, (i) => c((i * 47) % 200, (i * 29) % 46, 0.9, '#fff')) + peak(44, 94, 90, 40, '#3a4a78') + peak(170, 94, 110, 50, '#33426c') + r(0, 92, 200, 20, '#e6ecf4') + p('M88 96l8-26h12l8 26z', '#8a8f9c') + `<g fill="none" stroke="#e9eef6" stroke-width="1.600"><circle cx="102" cy="58" r="12"/><ellipse cx="102" cy="58" rx="5" ry="12"/><path d="M90 58h24M92 51h20M92 65h20"/></g>`,
  // Snøhetta, and a musk ox.
  dovre: r(0, 0, 200, 112, '#f3d9b4') + c(150, 30, 11, '#fff3d6') + peak(76, 84, 150, 62, '#7b8698') + peak(160, 84, 100, 40, '#8f99a8') + p('M0 82q60-10 110 0t90-4v34H0z', '#b0703c') + p('M0 96q70-8 200 2v14H0z', '#8c5430') + p('M118 92q-2-20 14-22 16-4 26 4 8 4 7 18l-3 6-4-6h-26l-3 6-4-6-3 4z', '#3c2a22') + p('M120 78q-10 0-11 9 1 6 7 6 7-1 8-9z', '#2d1f1a') + l('M112 80q-6 2-4-5M121 79q2 4 5 1', '#efe3c8', 2),
  // The church, the wooden street and the slag heaps.
  roros: r(0, 0, 200, 112, '#cfe0ea') + p('M0 70q40-30 76-6t124-8v60H0z', '#6d5a50') + p('M112 92V42h22v50z', '#f7f4ec') + p('M110 42l13-24 13 24z', '#3a3f4a') + r(119, 50, 8, 8, '#3a3f4a') + p('M134 92V62h40v30z', '#f7f4ec') + p('M132 63l8-13h28l8 13z', '#3a3f4a') + times(3, (i) => p(`M${144 + i * 10} 84v-12q2-4 4 0v12z`, '#6f8797')) + times(4, (i) => p(`M${i * 26 - 4} 98V80l13-10 13 10v18z`, ['#a5432f', '#c98a35', '#7a4a2c', '#96382c'][i]) + r(5 + i * 26, 84, 7, 7, '#fbf1d8')) + r(0, 96, 200, 16, '#f2f6f8'),
  // Trollveggen, and the bridge at Kylling.
  rauma: r(0, 0, 200, 112, '#bfdde2') + p('M58 86L84 30l8 8 8-24 9 12 8-20 10 18 9-10 8 22 9-6 30 56z', '#5f6d78') + p('M100 14l9 12-5 26-10 18zM117 6l10 18-6 40-9-20zM136 14l8 22-8 34-6-24z', '#4a5762') + p('M0 60q40 0 66 26H0zM200 66q-30 2-50 20h50z', '#4d7a4c') + r(0, 84, 200, 28, '#4d7a4c') + p('M0 104q100-10 200 4v6H0z', '#3fb0ae') + p('M20 76h120v28h-10q-1-14-9-14t-9 14h-10q-2-22-22-22t-22 22H58q-1-14-9-14t-9 14H20z', '#b9b2a4') + r(44, 67, 56, 8, '#2b3f73', 'rx="3"') + r(48, 69, 48, 3, '#dfe9f2'),
  // The lake, and the one who lives in it.
  jamtland: r(0, 0, 200, 112, '#f4cfa6') + c(56, 40, 12, '#fff0cf') + p('M0 62q50-26 92-6t108-8v24H0z', '#5a7d86') + times(9, (i) => fir(8 + i * 24, 72, 20 + ((i * 7) % 12), i % 2 ? '#2c5b4c' : '#37705a')) + r(0, 70, 200, 42, '#3c8296') + times(3, (i) => p(`M${86 + i * 24} 94q10-18 20 0z`, '#2f5c3f')) + p('M74 94q-2-22 8-30l12 2q-2 5-9 5-4 8 0 23z', '#2f5c3f') + c(85, 67, 1.3, '#fff') + l('M14 90h26M150 104h30M46 102h22', '#bfe0e2', 1.6),
}

/** What is outside on the way to each stop on the Dala line: the cathedral in Uppsala, the mine in Sala, the river at Borlänge, and the pit in Falun. */
const dalarna = [
  r(0, 0, 100, 44, '#bcdcea') + p('M0 34q30-8 100-2v12H0z', '#7fa35a') + p('M36 38V20l4-16 4 16h12l4-16 4 16v18z', '#a8503a') + p('M35 20l5-17 5 17zM55 20l5-17 5 17z', '#3b5a52') + c(50, 26, 3, '#f3e3c0') + times(6, (i) => c(6 + i * 18, 40, 5, '#4f7d47')),
  r(0, 0, 100, 44, '#f4d6a4') + p('M0 32q50-9 100 0v12H0z', '#c99a3c') + p('M42 36V14h14v22z', '#a03325') + p('M39 15l10-9 10 9z', '#2f2a28') + p('M56 24h22v12H56z', '#a03325') + p('M54 25l4-6h18l5 6z', '#2f2a28') + times(5, (i) => fir(8 + i * 7, 38, 15 + (i % 3) * 4, '#3c6a4a')),
  r(0, 0, 100, 44, '#cfe6ee') + p('M0 26q24-14 50-4t50-6v28H0z', '#5d8a58') + p('M0 36q40-10 100-2v10H0z', '#3f8fb0') + times(8, (i) => fir(6 + i * 13, 32, 14 + ((i * 5) % 9), i % 2 ? '#2f5f45' : '#3d7452')),
  r(0, 0, 100, 44, '#f6dcb8') + p('M0 26h100v18H0z', '#8fa657') + p('M26 27h50l-9 17H36z', '#b5622f') + p('M32 31h38l-4 6H38z', '#8b4522') + times(3, (i) => p(`M${4 + i * 9} 30v-8l4-4 4 4v8z`, '#a5281e')) + p('M80 30V14h9v16z', '#a5281e') + p('M78 15l6-7 7 7z', '#2f2a28'),
]

/** How high the water is on each leg of the Göta Canal, in metres: the sea, Vänern, Viken, Vättern, Boren, Roxen, and the sea again. */
const stairs = [0, 44, 92, 89, 73, 33, 0]
/** Juno, from the side. */
const steamer = (x: number, y: number) => `<g transform="translate(${x} ${y})">${p('M-31-8h59l6-2-5 10h-56z', '#fff') + r(-26, -14, 46, 6, '#fff') + r(-29, -15, 52, 1.6, '#c9ced2') + r(-10, -20, 26, 5, '#8a4f2c') + r(-28, -22, 48, 2, '#5d646b') + r(-5, -33, 6, 11, '#22252b') + r(-5, -30, 6, 3, '#fff') + l('M16-22v-11M-31-8v-10', '#fff', 1.2) + r(-40, -18, 9, 6, '#1267a8') + r(-40, -15.8, 9, 1.6, '#fbcb16') + r(-37.5, -18, 1.6, 6, '#fbcb16') + times(8, (i) => c(-22 + i * 6, -4.5, 1, '#22252b') + r(-23 + i * 5.4, -12.6, 3, 3, '#33414f'))}</g>`

/** By the id of the voyage. */
export const designs: Record<string, (t: Print) => string> = {
  'tram-oslo': ruter, 'tram-bergen': skyss, 'tram-trondheim': atb, 'tram-goteborg': vasttrafik, 'tram-stockholm': sl, skibladner, 'metro-oslo': hill, 'metro-stockholm': caves, 'tram-norrkoping': ostgota, 'tram-lund': skane,
  // Vy: the ticket as it lies in the app, on their green with the long curves.
  bergen: ({ v, from, to, out, there, date, marks }) => `${sweep(['#ffffff14', '#ffffff1c', '#ffffff12'])}<div class="paper-white"><header><b>Vy tog</b><span>${v.own}</span></header><strong>${from} → ${to}</strong><p>${clockIcon}${date ? `${date} ` : ''}kl. ${out}–${there}</p><p>${personIcon}1 voksen</p></div><div class="scan">${code(v.id)}<span class="legs">${marks}</span></div>`,
  // The same company once more, as a message on a phone that is asleep.
  gothenburg: ({ v, from, to, out, there, date, marks }) => `${sweep(['#ffffff0c', '#ffffff10', '#ffffff0a'])}<div class="lock"><small>${date || 'Any day now'}</small><time>${out}</time><span class="legs">${marks}</span></div><div class="note"><header><b>Vy</b><small>now</small></header><strong>${from} to ${to}</strong><p>Your train goes by ${v.through} and is there at ${there}. Tickets, please.</p></div>`,
  // Go-Ahead: pale blue, with a bite at each side.
  sorland: ({ from, to, out, there, date, marks }) => `<header><b>Sørtoget</b><small>${date || 'Enkeltbillett'}</small></header><div class="ends"><span><small>${from}</small><b>${out}</b></span><span class="legs">${marks}</span><span><small>${to}</small><b>${there}</b></span></div><div class="foot"><small>Reisende</small><b>1 voksen</b></div>`,
  ...Object.fromEntries(Object.entries(views).map(([id, view]) => [id, nord(view)])),
  // SJ: where we are on the map, and the sheet that comes up from below.
  stockholm: ({ from, to, out, there, date, marks, legs }) => `${svg(500, 56, r(0, 0, 500, 56, '#a9d8f5') + p('M0 0h476q-24 12-6 26t-14 30H84Q92 44 62 40T60 18Q40 12 0 18z', '#cfeabf') + p('M196 40q24-20 46-8t18 24h-64zM296 40q14-8 22 0t-6 12-16-12z', '#a9d8f5') + p('M140 0q-14 16 4 28t-10 28', 'none', 'stroke="#9aa79a" stroke-width="1.500" stroke-dasharray="4 3"') + way([[66, 28], [128, 14], [200, 26], [276, 30], [340, 16], [436, 20]], legs, '#14a83c', '#8a8f8a', 3.5, 4.2), 'back', 'none')}<div class="sheet"><strong>${from}–${to}</strong><span class="legs">${marks}</span><p><b>${out}</b><small>${date}</small><b>${there}</b></p></div>`,
  // SJ once more, for the fast train: the silver train itself, out of Stockholm with its nose first.
  west: ({ from, to, out, there, date, marks }) => `<header><b>SJ</b><small>Snabbtåg${date ? ` · ${date}` : ''}</small></header><strong>${from}–${to}</strong><p><b>${out}</b><span class="legs">${marks}</span><b>${there}</b></p>${svg(500, 40, r(0, 0, 500, 40, '#d5ebf3') + p('M0 24q90-16 190-6t180-6 130 4v24H0z', '#a9c98b') + p('M0 30h500v10H0z', '#7d8577') + p('M0 9h404q30 1 50 12 12 7 10 12H0z', '#c3c8cd') + p('M0 27h465l-1 6H0z', '#7b828a') + p('M0 14h396v8H0z', '#2b3138') + p('M410 13q18 1 30 9h-30z', '#2b3138') + times(3, (i) => r(88 + i * 130, 9, 2, 24, '#7b828a') + r(98 + i * 130, 12, 9, 19, '#9da4ab')) + r(0, 34, 500, 2, '#4d5348'), 'silver', 'xMaxYMax slice')}`,
  // And for the slow black coaches: one window for each leg, with what is outside.
  dala: ({ from, to, out, there, date, legs }) => `<header><b>SJ</b><small>InterCity${date ? ` · ${date}` : ''}</small></header><strong>${from}–${to}</strong><small class="hours">${out}–${there}</small><div class="panes">${legs.map((yes, i) => `<i${yes ? ' data-on' : ''}>${svg(100, 44, dalarna[i])}</i>`).join('')}</div>`,
  // From one coast to the other: a sea at each end, and the woods of Småland between them.
  kust: ({ v, from, to, out, there, date, legs }) => `<header><b>SJ</b><small>${v.own}${date ? ` · ${date}` : ''}</small></header><div class="ends"><span><b>${from}</b><small>${out}</small></span><span><b>${to}</b><small>${there}</small></span></div>${svg(500, 50, r(0, 0, 500, 50, '#dcedf2') + p('M66 50q8-26 40-28 60-10 130-4t120-2 76 10 20 24z', '#b9cf9a') + times(21, (i) => fir(126 + i * 12.5, 34 - ((i * 5) % 4), 15 + ((i * 7) % 9), i % 2 ? '#4f7d58' : '#5f8d63')) + p('M0 36q20-5 40 0t40 0v14H0zM426 36q20-5 40 0t34 0v14h-74z', '#3f8fb5') + p('M38 37q8-9 24-6l8 6z', '#b58f86') + r(49, 12, 7, 20, '#f6f4ee') + r(49, 17, 7, 5, '#c8402f') + r(48.500, 8, 8, 4, '#3a3f4a') + p('M436 36V20h7v-5h5v5h9v-9h6v9h9v-5h5v5h7v16z', '#c9b28e') + p('M442 15l3.500-6 3.500 6zM456 11l4-7 4 7zM471 15l3.500-6 3.500 6z', '#4f7d74') + way([[92, 42], [158, 42], [256, 42], [322, 42], [412, 42]], legs, '#0a9a36', '#8d9488', 3, 3.6), 'coasts', 'xMidYMax slice')}`,
  // The Göta Canal: up to the highest lake and down again, each step as high as the water there. What she has sailed is filled.
  juno: ({ from, to, out, there, date, legs }) => `${svg(500, 66, stairs.map((m, i) => { const y = 54 - m * 0.3, x = i * 71.43; return r(x, y, 71.6, 70, on(legs, i, '#2f86b5', '#b9c9c6')) + r(x, y, 71.6, 2.4, on(legs, i, '#8fd0e4', '#d3dedb')) + (i ? r(x - 2.5, Math.min(y, 54 - stairs[i - 1] * 0.3) - 4, 5, 74, '#8b7f6c') : '') + `<text x="${x + 37}" y="62" text-anchor="middle">${m} m</text>` }).join('') + steamer(71.43 * (Math.max(0, legs.lastIndexOf(true)) + 0.53), 55 - stairs[Math.max(0, legs.lastIndexOf(true))] * 0.3), 'stairs', 'none')}<header><b>M/S Juno</b><small>Göta kanal${date ? ` · ${date}` : ''}</small></header><strong>${from}–${to}</strong><small class="hours">${out}–${there}</small>`,
  // Inlandsbanan: white and red like their pages, with the stops in the red row where the menu is. The picture is the railcar in the woods.
  inland: ({ v, from, to, out, there, date, legs }) => `<header><b>Inlandsbanan</b><small>${date || 'Enkelbiljett'}</small></header><div class="stops">${v.stops.map(({ port }, i) => `${i ? `<i${legs[i - 1] ? ' data-on' : ''}>›</i>` : ''}<span${legs[i] || legs[i - 1] ? ' data-on' : ''}>${port}</span>`).join('')}</div><div class="woods">${svg(500, 54, r(0, 0, 500, 54, '#cfdfe6') + p('M0 30q70-22 150-8t160-10 190 8v34H0z', '#8fa9a6') + p('M0 40q120-10 260-4t240-4v22H0z', '#5f8a8f') + times(26, (i) => fir(226 + i * 11, 46, 22 + ((i * 7) % 17), i % 2 ? '#2c5a45' : '#3a6c50')) + p('M0 45h500v9H0z', '#8a7a5c') + r(0, 47, 500, 1.6, '#4c443a') + r(312, 27, 74, 18, '#d8202c', 'rx="4"') + r(312, 25, 74, 4, '#eceae6', 'rx="2"') + times(6, (i) => r(324 + i * 9, 31, 7, 6, '#23313b')) + r(314, 31, 6, 7, '#23313b') + r(378, 31, 6, 7, '#23313b') + times(4, (i) => c([322, 330, 368, 376][i], 46, 2.4, '#2b2b2b')), 'back')}<strong>${from} – ${to}</strong><p>${out}–${there}</p></div>`,
  // SJ by night. The windows are lit one by one.
  night: ({ from, to, out, there, date, marks }) => `${svg(500, 112, times(46, (i) => c(((i * i * 31 + i * 97) % 280) + 215, (i * i * 13 + i * 41) % 72, 0.7 + (i % 3) * 0.4, '#fff', 'opacity=".8"')) + p('M452 14a17 17 0 1 0 14 28 20 20 0 0 1-14-28z', '#ffe9a8') + p('M0 92q80-30 170-10t170-8 160 0v40H0z', '#101a33'), 'back')}<header><b>SJ</b><small>Night train${date ? ` · ${date}` : ''}</small></header><strong>${from}–${to}</strong><p>${out} <i></i> ${there}</p><div class="cars"><span class="legs">${marks}</span></div>`,
  // Snälltåget: red, and letters from an older time.
  malmo: ({ from, to, out, there, date, marks }) => `<header>Snälltåget</header><div class="pair"><fieldset><legend>Från</legend><b>${from}</b><small>${out}</small></fieldset><fieldset><legend>Till</legend><b>${to}</b><small>${there}</small></fieldset></div><div class="foot"><span class="legs">${marks}</span><small>${date || 'Enkel biljett'}</small></div>`,
  // The coastal ship: the coast itself, with every port.
  coast: ({ from, to, out, date, legs }) => `${svg(500, 62, p('M0 62L40 50 88 54 120 38 152 44 196 32 240 40 262 24 300 32 340 18 384 26 420 10 470 16 500 6V62z', '#6d8290') + p('M0 62L70 58 140 50 210 52 280 40 350 42 420 28 500 26V62z', '#3b4650') + way([[24, 46], [70, 50], [98, 38], [130, 42], [168, 34], [222, 40], [252, 28], [290, 35], [322, 22], [372, 28], [404, 13], [440, 20], [478, 11]], legs, '#e8493c', '#dfe6ea', 3, 3.6), 'back', 'none')}<div class="hull"><small>Kystruten</small><strong>${from} <i>til</i> ${to}</strong><p>${out} · 7 dager · 13 havner</p></div><small class="day">${date}</small>`,
  // Fjord Line: the side of the ship, with a porthole for the leg.
  fjord: ({ from, to, out, there, date, marks }) => `<div class="decks"><small>Fjord Line</small><small>${date || 'Boardingkort'}</small></div><div class="side"><b>${from}</b><span class="legs">${marks}</span><b>${to}</b><time>${out}</time><i>5½ timer til sjøs</i><time>${there}</time></div><div class="sea"></div>`,
  // Destination Gotland: the form where it is booked, and the two flags.
  gotland: ({ from, to, out, there, date, marks }) => `<header><b>Destination Gotland</b><i class="flags"></i></header><div class="form"><span><small>→ Avresa</small><b>${from}</b> ${out}</span><span><small>Ankomst</small><b>${to}</b> ${there}</span></div><div class="foot"><small>1 vuxen${date ? ` · ${date}` : ''}</small><span class="legs">${marks}</span></div>`,
}
const plain = ({ v, from, to, out, there, date, marks }: Print) => `<header><b>${v.name}</b><small>${date}</small></header><strong>${from} → ${to}</strong><p>${out}–${there}</p><span class="legs">${marks}</span>`
const TONGUE: Record<string, string> = { norway: 'nb', sweden: 'sv' }

/** Until all the legs are done it is pale, and says how to get on. */
export function fare({ voyage: v, land, legs, when, says, go }: Fare) {
  const n = legs.filter(Boolean).length, out = leaves(v.stops[0]), there = arrives(v.stops.at(-1)!), nights = Math.floor(there / 24) - Math.floor(out / 24)
  const face = h('span.face', {})
  face.innerHTML = (designs[v.id] ?? plain)({ v, from: v.from, to: v.to, out: clock(out), there: clock(there) + (nights ? ` +${nights}` : ''), date: when?.toLocaleDateString(TONGUE[land.path] ?? 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) ?? '', legs, marks: legs.map((yes) => `<i${yes ? ' data-on' : ''}></i>`).join('') })
  return h('button.fare', { 'data-id': v.id, 'data-line': v.id in views ? 'nord' : undefined, 'data-earned': !!when, 'aria-label': says, title: says, onclick: go }, face, when ? null : h('span.rest', {}, h('b', {}, `${n}/${legs.length}`), n ? 'Go on' : 'Start'))
}
