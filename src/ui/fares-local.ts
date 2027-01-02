// Tickets for the lines inside a town and on a lake. Each looks like the app or the letterhead of whoever runs it. No logos.
import './fares-local.css'
import type { Print } from './fares'
import { times } from './patterns'

const art = (kind: string, drawing: string) => `<span class="${kind}" aria-hidden="true">${drawing}</span>`
const sheet = (kind: string, inside: string) => `<span class="local ${kind}">${inside}</span>`
const TRAM = 'M7 4h10q3 0 3 3v9q0 3-3 3l2 2.500h-2.500L15 19H9l-1.500 2.500H5L7 19q-3 0-3-3V7q0-3 3-3zm-.500 3v5h11V7zM8 14.500a1.300 1.300 0 1 0 .01 0zm8 0a1.300 1.300 0 1 0 .01 0zM8 1.500h8V3H8z'
const tram = art('t-icon', `<svg viewBox="0 0 24 24"><path fill-rule="evenodd" fill="currentColor" d="${TRAM}"/></svg>`)

/** Ruter: a pale green card with a hand that holds up a ticket, and the line as it is drawn in the app, in the blue of the trams (https://apps.apple.com/no/app/ruter/id993620197). */
export const ruter = ({ from, to, legs, date }: Print) => {
  const x = (i: number) => 8 + (i * 284) / legs.length
  return sheet('ruter', `<small>Enkeltbillett</small><b class="t-where">${from} → ${to}</b>
    ${art('t-line', `<svg viewBox="0 0 300 16">${legs.map((ok, i) => `<path d="M${x(i)} 8H${x(i + 1)}" class="${ok ? 'ok' : ''}"/>`).join('')}${times(legs.length + 1, (i) => `<circle cx="${x(i)}" cy="8" r="5.500" class="${legs[i] || legs[i - 1] ? 'ok' : ''}"/>`)}</svg>`)}
    <span class="t-badge">${tram}12</span>${art('t-hand', '<svg viewBox="0 0 92 60"><path d="M30 60q2-13 12-19l13-9q5-3 8 0t-1 8l-6 5q12-3 14 2 1 5-6 8-9 4-14 5z" fill="#f3b48f"/><path d="M22 60q3-10 12-13l9 13z" fill="#e23b3b"/><g transform="rotate(-14 60 24)"><path d="M34 10h50v9a4.500 4.500 0 0 0 0 9v9H34v-9a4.500 4.500 0 0 0 0-9z" fill="#1c7a4b"/><path d="M69 12v23" stroke="#d3e9dc" stroke-width="2" stroke-dasharray="3 3"/><path d="M41 19h20M41 26h13" stroke="#7fc79f" stroke-width="3"/></g><path d="M50 36q8-7 12-3t-6 9" fill="#f3b48f"/></svg>')}<span class="t-date">${date && `Gyldig ${date}`}</span>`)
}
/** Skyss: a white slip with torn edges on black, and a striped bar that grows as you travel (https://apps.apple.com/no/app/skyss-billett/id589500678). */
export const skyss = ({ from, to, legs, date }: Print) => {
  const done = legs.filter(Boolean).length
  return sheet('skyss', `<span class="t-slip"><span class="t-top"><small>Sone A</small><span class="t-date">${date && `Gyldig ${date}`}</span></span>
    <span class="t-bar"><i style="--done: ${done / legs.length}"></i><b>${done}/${legs.length}</b></span><b class="t-where">${from} → ${to}</b><small class="t-own">Bybanen, linje 1</small></span>
    <span class="t-round">${tram}<b>1</b></span>`)
}
const cells = (() => { let s = 7; const next = () => (s = (s * 16807) % 2147483647) / 2147483647, eye = (x: number, y: number) => [[0, 0], [14, 0], [0, 14]].some(([a, b]) => x >= a && x < a + 7 && y >= b && y < b + 7); return times(21, (y) => times(21, (x) => (!eye(x, y) && next() > 0.52 ? `M${x} ${y}h1v1h-1z` : ''))) + [[0, 0], [14, 0], [0, 14]].map(([x, y]) => `M${x} ${y}h7v7h-7zm1 1v5h5v-5zm1 1h3v3h-3z`).join('') })()
/** AtB: a wave in pale blue, a row of green dashes over the ticket, one for every leg, and a square code (https://apps.apple.com/no/app/atb/id1502395251). The code says nothing. */
export const atb = ({ from, to, marks, date }: Print) => sheet('atb', `${art('t-wave', '<svg viewBox="0 0 500 110" preserveAspectRatio="none"><path d="M0 74q90-44 200-18t300-40v34q-190 60-300 38T0 104z"/></svg>')}
  <span class="t-card"><span class="t-dashes">${marks}</span><small>Gråkallbanen</small><b class="t-where">${from} → ${to}</b>
    <span class="t-chips"><small>Trikk</small><small>Sone A</small>${date && `<small class="t-date">${date}</small>`}</span>
    <span class="t-round">${tram}</span>${date && art('t-code', `<svg viewBox="0 0 21 21" shape-rendering="crispEdges"><path fill-rule="evenodd" d="${cells}"/></svg>`)}</span>`)
/** Västtrafik: a white tag with a corner cut off and a torn edge along a blue foot, on a pale sky with confetti for whoever has travelled it all (https://apps.apple.com/se/app/v%C3%A4sttrafik-to-go/id424903083). The line has the colour of number 10. */
export const vasttrafik = ({ from, to, legs, date }: Print) => {
  const x = (i: number) => 5 + (i * 290) / legs.length
  return sheet('vasttrafik', `${date && art('t-party', times(26, (i) => `<i style="left: ${(i * 37 + 5) % 100}%; top: ${(i * 53 + 7) % 92}%; rotate: ${i * 47}deg; background: ${['#c4188f', '#f2c811', '#0f7fbd', '#19d67c'][i % 4]}"></i>`))}
    <span class="t-tag"><small>Enkelbiljett · Zon A</small><b class="t-where">${from} → ${to}</b>
      <span class="t-trip"><b>10</b>${art('t-line', `<svg viewBox="0 0 300 12">${legs.map((ok, i) => `<path d="M${x(i)} 6H${x(i + 1)}" class="${ok ? 'ok' : ''}"/>`).join('')}${times(legs.length + 1, (i) => `<circle cx="${x(i)}" cy="6" r="4" class="${legs[i] || legs[i - 1] ? 'ok' : ''}"/>`)}</svg>`)}</span></span>
    <span class="t-foot"><b>90</b><small>minuter</small><span class="t-date">${date}</span></span>`)
}
/** SL: a white card on the blue cloth of the seats, a square code, and the stops down a black line (https://apps.apple.com/se/app/sl-reseplanerare-och-biljetter/id918418291). The code says nothing here either. */
export const sl = ({ from, to, legs, date }: Print) => sheet('sl', `${art('t-cloth', `<svg viewBox="0 0 500 112" preserveAspectRatio="xMidYMid slice">${times(30, (i) => { const x = (i % 10) * 56 - 20 + (i > 9 && i < 20 ? 28 : 0), y = Math.floor(i / 10) * 40 - 8; return `<path d="M${x} ${y}l34 ${i % 3 ? 6 : 26} ${i % 2 ? -8 : 12} 30z" fill="${['#2a3a55', '#50617f', '#1f2c44'][i % 3]}"/>` })}</svg>`)}
  <span class="t-white"><span class="t-code"><svg viewBox="0 0 21 21" shape-rendering="crispEdges" aria-hidden="true"><path fill-rule="evenodd" d="${cells}"/></svg></span>
    <span class="t-ends"><b>${from}</b><b>${to}</b></span>${art('t-stops', `<svg viewBox="0 0 16 80"><path d="M8 8V72" stroke-width="4"/>${legs.map((ok, i) => `<path d="M8 ${8 + (i * 64) / legs.length}v${64 / legs.length}" class="${ok ? 'ok' : ''}" stroke-width="4"/>`).join('')}${times(legs.length + 1, (i) => `<circle cx="8" cy="${8 + (i * 64) / legs.length}" r="${i % legs.length ? 2.6 : 5}" class="${legs[i] || legs[i - 1] ? 'ok' : ''}"/>`)}</svg>`)}
    <span class="t-seven">${tram}7</span></span><span class="t-pill"><b>Enkelbiljett</b><span class="t-date">${date}</span></span>`)
/** Skibladner: gold on white with a flourish, like her own letterhead (https://www.skibladner.no/). A puff of steam for every leg. */
export const skibladner = ({ from, to, legs, date }: Print) => sheet('swan', `${art('t-steamer', `<svg viewBox="0 0 190 100"><path d="M4 88q14-7 28 0t28 0 28 0 28 0 28 0 28 0M22 95q14-6 28 0t28 0 28 0 28 0 28 0" class="thin"/><path d="M14 66q-4-8 4-9l138 1 22-6q-8 26-22 28H34q-14-2-20-14z"/><path d="M40 56V44h92v12M32 44h106M96 44v-9h22v9" class="thin"/><path d="M82 44V17h9v27M81 17h11v5H81z"/><path d="M48 44V20M150 57V22M48 20 86 14l64 8 26 30M48 20 16 56" class="thin"/><path d="M16 56V36l-13 3v7l13-3"/><path d="M50 50h4m6 0h4m6 0h4m34 0h4m6 0h4" class="wide"/><circle cx="87" cy="66" r="17" class="wheel"/><circle cx="87" cy="66" r="4"/><path d="M87 49v34M70 66h34M75 54l24 24M75 78l24-24" class="thin light"/>${legs.map((ok, i) => `<g transform="translate(${100 + i * 27} ${13 - i * 2}) scale(${0.8 + i * 0.16})" class="puff${ok ? ' ok' : ''}"><path d="M-9 5a5 5 0 0 1 1-9 7 7 0 0 1 13-1 5 5 0 0 1 3 10z"/></g>`).join('')}</svg>`)}
  <b class="t-name">Skibladner</b>${art('t-scroll', '<svg viewBox="0 0 240 14"><path d="M2 7q30-12 52 0t40 0q-9-8-13 0t10 4h58q14-4 10-4t-13 0q18 7 40 0t52 0"/></svg>')}
  <span class="t-where">${from} – ${to}</span><span class="t-date">${date && `Mjøsa, ${date}`}</span>`)
/** Line 1 in Oslo: a winter evening, in the orange of the metro. The line climbs the hill from stop to stop, and somebody has taken the sledge down. */
export const hill = ({ from, to, legs, date }: Print) => {
  const P = [[40, 100], [214, 86], [330, 70], [456, 34]], on = legs.concat(false)
  return sheet('hill', `${art('t-back', `<svg viewBox="0 0 500 112" preserveAspectRatio="none"><path d="M0 102q120-4 214-16t116-16 170-50v94H0z" fill="#f4f8fc"/><path d="M0 110q150-4 270-18t230-46v66H0z" fill="#d9e6f2"/></svg>`)}
    ${art('t-back', `<svg viewBox="0 0 500 112" preserveAspectRatio="xMaxYMax slice">${times(22, (i) => `<circle cx="${345 + ((i * i * 31 + i * 17) % 155)}" cy="${(i * i * 13 + i * 29 + 6) % 44}" r="${1 + (i % 3) * 0.5}" fill="#fff" opacity=".8"/>`)}${times(13, (i) => { const x = 236 + i * 21, y = 98 - (x - 236) * 0.19 + (i % 3) * 7, h = 17 + (i % 4) * 4; return `<path d="M${x} ${y - h}l${h * 0.36} ${h}h${-h * 0.72}z" fill="${i % 2 ? '#1f5a4c' : '#2b6d5b'}"/><path d="M${x} ${y - h}l${h * 0.15} ${h * 0.42}h${-h * 0.3}z" fill="#fff"/>` })}
      ${legs.map((ok, i) => `<path d="M${P[i].join(' ')}L${P[i + 1].join(' ')}" class="way${ok ? ' ok' : ''}"/>`).join('')}${P.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="5.500" class="stop${on[i] || on[i - 1] ? ' ok' : ''}"/>`).join('')}
      <g transform="translate(150 104) rotate(-6)"><path d="M-15 4h30q5 0 5-5M-10 4v-5M8 4v-5M-14-1h26" fill="none" stroke="#7a4a26" stroke-width="2.400"/><path d="M-6-2q0-11 7-11t6 11z" fill="#d8342c"/><circle cx="1" cy="-16" r="4" fill="#f3c79f"/><path d="M-4-17q5-8 10 0z" fill="#2456a8"/><path d="M5-19q8-3 13 1" stroke="#f2c23a" stroke-width="2.600" fill="none"/></g></svg>`)}
    <span class="t-one">1</span><small>T-bane · Enkeltbillett</small><b class="t-where">${from} <span>→ ${to}</span></b><span class="t-date">${date && `Gyldig ${date}`}</span>`)
}
/** What is painted on the wall of each station, on a field of 60 by 52. */
const WALLS = [
  `<path d="M0 0h60v52H0z" fill="#b9bca6"/><path d="M0 0h20l-8 14L0 18zM36 0h24v10L44 16z" fill="#c8321f"/><path d="M20 0h16l8 16-18 4-14-6z" fill="#f1ece0"/><path d="M60 10v14L44 16z" fill="#7fa83c"/>${times(6, (i) => `<path d="M${i * 10} 42h5v10h-5z" fill="#23232b"/><path d="M${i * 10 + 5} 42h5v10h-5z" fill="#fff"/>`)}<path d="M26 42V28q4-6 8 0v14z" fill="#f4f0e4"/>`,
  '<path d="M0 0h60v52H0z" fill="#f6f6f2"/><path d="M0 0h60v13q-30-9-60 0z" fill="#2456a8"/><g fill="#2456a8"><path d="M29 52V18h2v34z"/><path d="M30 24q10-9 15-5-4 8-15 9zM30 24q-10-9-15-5 4 8 15 9zM30 35q12-9 18-4-5 8-18 9zM30 35q-12-9-18-4 5 8 18 9z"/></g>',
  '<path d="M0 0h60v52H0z" fill="#c4704f"/><path d="M0 0h26L12 22 0 26zM60 14v26L40 30z" fill="#d48a69"/><path d="M23 52V30h14v22z" fill="#9a452c"/><path d="M20 26h20v6H20zM20 46h20v6H20z" fill="#b0573c"/><path d="M9 6q3 20-1 42" stroke="#f1dcc6" stroke-width="1.500" fill="none"/>',
  '<path d="M0 0h60v52H0z" fill="#5fa07c"/><path d="M0 0h60v12L38 18 14 11 0 17z" fill="#8f8072"/><path d="M12 40h38l-6 8H18z" fill="#a8612f"/><path d="M32 38V12l14 26z" fill="#fff"/><path d="M29 38V17L17 38z" fill="#f0e6d0"/>',
  `<path d="M0 0h60v52H0z" fill="#b3aea4"/><path d="M6 10h48v32H6z" fill="#dfe4e8"/>${times(8, (i) => `<path d="M${i * 6 + 6} 10h3v32h-3z" fill="${i === 3 || i === 4 ? '#f2c23a' : '#2f62b0'}"/><path d="M${i * 6 + 9} 10h3v32h-3z" fill="${i === 2 || i === 3 ? '#fff' : '#c8321f'}"/>`)}`,
  '<path d="M0 0h60v52H0z" fill="#dcd5c4"/><path d="M44 52V38q8-26-14-28-14 1-12 15l-6 8 5 2-1 4 3 3v10z" fill="#e9b63e"/><path d="M40 52V38q6-20-10-21-9 1-7 11l-4 6 5 1v17z" fill="#c8402f"/><path d="M36 52V38q3-13-6-14-5 1-3 8l-2 4 3 1v15z" fill="#2f7ab8"/>',
  `<path d="M0 0h60v52H0z" fill="#d23a1c"/>${times(7, (i) => `<path d="M${i * 10 - 5} 52l8-${24 + (i % 3) * 5} 8 ${24 + (i % 3) * 5}z" fill="${i % 2 ? '#1f7a46' : '#2f9a5c'}"/>`)}`,
]
/** The blue line in Stockholm: rock, and a row of caves. A cave gets its paint when you have been there. */
export const caves = ({ from, to, legs, date }: Print) => sheet('caves', `<span class="t-top"><span class="t-t">T</span><b class="t-where">${from} → ${to}</b><small>Linje 11</small></span>
  <span class="t-row" aria-hidden="true">${WALLS.map((wall, i) => `<i class="${legs[i] || legs[i - 1] ? 'ok' : ''}"><svg viewBox="0 0 60 52" preserveAspectRatio="xMidYMax slice">${wall}</svg></i>`).join('')}</span><span class="t-date">${date}</span>`)
/** Östgötatrafiken: a red headline in an old-fashioned letter on the colour of skin, a red ribbon and yellow dots (https://apps.apple.com/se/app/%C3%B6stg%C3%B6tatrafiken/id1472976003). The yellow tram lights a window for every leg. */
export const ostgota = ({ from, to, legs, date }: Print) => sheet('ostgota', `${art('t-ribbon', '<svg viewBox="0 0 500 112" preserveAspectRatio="none"><path d="M-10 92H70c60 0 50-14 110-14s60 22 120 22 60-60 120-60h90" fill="none" stroke="#d9141e" stroke-width="13"/></svg>')}
  <b class="t-where">${from} – ${to}</b><small>Enkelbiljett · Stadszon Norrköping · Linje 3</small>${art('t-yellow', `<svg viewBox="0 0 190 62"><path d="M92 16l12-12h16M96 4h24" fill="none" stroke="#4a4f57" stroke-width="2"/><path d="M8 16h172q7 0 8 8l2 28H0l2-28q1-8 6-8z" fill="#f7b50c"/><path d="M1 46h188l.500 8H.500z" fill="#2e6f6a"/><path d="M95 16v38" stroke="#4a4f57" stroke-width="5"/>${legs.map((ok, i) => `<rect x="${9 + (i * 176) / legs.length}" y="22" width="${176 / legs.length - 7}" height="17" rx="2.500" class="${ok ? 'ok' : ''}"/>`).join('')}<circle cx="34" cy="55" r="6"/><circle cx="60" cy="55" r="6"/><circle cx="130" cy="55" r="6"/><circle cx="156" cy="55" r="6"/></svg>`)}<span class="t-date">${date}</span>`)
/** Skånetrafiken: heavy black letters on pale grey, and a thick orange line that finds its way past them (https://apps.apple.com/se/app/sk%C3%A5netrafiken/id1180539331). The green dots are the stops, as on its live map. */
export const skane = ({ from, to, legs, date }: Print) => {
  const P = [[22, 88], [96, 88], [168, 88], [240, 88], [318, 60], [390, 28], [474, 28]], bend = ['H96', 'H168', 'H240', 'H282q18 0 18-14 0-14 18-14', 'H336q18 0 18-16 0-16 18-16h18', 'H474']
  return sheet('skane', `<b class="t-where">${from} → ${to}</b><small>Enkelbiljett · Lund</small>${art('t-way', `<svg viewBox="0 0 500 112" preserveAspectRatio="none">${legs.map((ok, i) => `<path d="M${P[i].join(' ')}${bend[i]}" class="${ok ? 'ok' : ''}"/>`).join('')}</svg>`)}${P.map(([x, y], i) => `<i class="t-dot${legs[i] || legs[i - 1] ? ' ok' : ''}" style="left: ${x / 5}%; top: ${y / 1.12}%" aria-hidden="true">${i ? '' : '1'}</i>`).join('')}<span class="t-date">${date}</span>`)
}
