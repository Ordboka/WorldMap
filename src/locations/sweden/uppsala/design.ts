import { defineDesign } from '@/core/types'
import { book, buttons, svg, times } from '@/ui/patterns'

const INK = '#232838', BRICK = '#b5583f', COPPER = '#4f7067', DUSK = '#ffc795', FIRE = '#ff8a2a', HAY = '#e2cd8d', WHEAT = '#6fae46', PINK = '#e9a395'
/** Wood in a heap, and what it was for. */
const fire = (x: number, foot: number, k: number) => `<g transform="translate(${x} ${foot}) scale(${k})"><path d="M-8 0q-5-9 1-14 0 4 2 5-1-9 5-15 0 6 4 9 2-2 2-5 6 9 1 20z" fill="${FIRE}"/><path d="M-4 0q-2-6 1-9 1 3 2 3 0-5 3-7 1 7 2 13z" fill="#ffe07a"/><path d="M-10 1L6-4M10 1L-6-4M-11 1h22" stroke="#4a372c" stroke-width="2.400" stroke-linecap="round"/></g>`
/** The two spires of the cathedral, which can be seen from everywhere on the plain. */
const dome = (x: number, foot: number) => `<g transform="translate(${x} ${foot})"><path d="M0 0v-17h44V0z" fill="${BRICK}"/><path d="M-1 -17l4-7h38l4 7z" fill="${COPPER}"/><path d="M27 -23l2-9 2 9z" fill="${COPPER}"/>${times(5, (i) => `<path d="M${10 + i * 7} -4v-6q1.500-3 3 0v6z" fill="#ffd98a"/>`)}${times(2, (i) => `<g transform="translate(${-13 + i * 11} 0)"><path d="M0 0v-26h9V0z" fill="${BRICK}"/><path d="M-1 -26l5.500-24L10-26z" fill="${COPPER}"/><path d="M3 -8v-9q1.500-3 3 0v9z" fill="${INK}"/><path d="M0 -20h9" stroke="#e6cfae" stroke-width="1.200"/></g>`)}</g>`
const castle = (x: number, foot: number) => `<g transform="translate(${x} ${foot})"><path d="M0 0v-14h40V0z" fill="${PINK}"/><path d="M0 -14l4-5h32l4 5z" fill="#4d5257"/>${times(2, (i) => `<g transform="translate(${i * 38 - 4} 0)"><path d="M0 0v-17h10V0z" fill="${PINK}"/><path d="M-1 -17q1-7 6-9 5 2 6 9z" fill="#4d5257"/></g>`)}${times(5, (i) => `<path d="M${9 + i * 5} -4h2v-5h-2z" fill="${INK}"/>`)}</g>`
/** The white cap: a soft crown, a black band with a cockade, and a peak. */
const cap = () => `<path d="M4 34Q-1 21 3 13 8 3 23 3t20 10q4 8-1 21z" fill="#fff" stroke="${INK}" stroke-width="1.400"/><path d="M4 32q19 5 38 0l-1 9q-18 5-36 0z" fill="${INK}"/><path d="M5 40q18 5 36 0 1 8-6 10-12 3-24 0-7-2-6-10z" fill="#10131c"/><path d="M11 46q12 4 24 0" fill="none" stroke="#5a6070" stroke-width="1.300"/><circle cx="23" cy="38.500" r="3.200" fill="#fbcb16"/><circle cx="23" cy="38.500" r="1.500" fill="#1267a8"/>`

// The last evening of April: fires on the plain, the cathedral against the sky, and a white cap for whoever wants one.
export default defineDesign(() => ({
  about: 'The last evening of April, when bonfires are lit on the plain and Uppsala says that it is spring. The buttons are the white caps that the students put on at three o’clock that day.',
  band: svg(240, 72, `<rect width="240" height="72" fill="${DUSK}"/><path d="M0 0h240v18H0z" fill="#b9b3d6"/><path d="M0 18h240v12H0z" fill="#dcbcb8"/><path d="M0 53q60-6 120-2t120 2v19H0z" fill="${WHEAT}"/><path d="M0 60q50-5 110 0t130-1v13H0z" fill="${HAY}"/><path d="M60 60l50-1 24 13H40z" fill="#9c7452"/>${dome(92, 53)}${castle(158, 53)}${fire(22, 58, 0.9)}${fire(58, 63, 0.7)}${fire(218, 62, 1)}`),
  paper: '#fffaf1',
  pen: INK,
  accent: '#a1452f',
  stamp: '#5a6aa8',
  blank: `<path d="M10 26q0-13 14-13t14 13zM10 26v6h28v-6M10 32q-6 1-6 5 8 2 18-2"/><circle cx="24" cy="29" r="1.6"/>`,
  north: BRICK,
  south: '#e9e3d6',
  css: `
  ${buttons(46, 54, -14, cap)}
  & .round { color: ${INK}; } & .round .icon { width: 19px; height: 19px; }
  ${book('#fff', `height: 46px; border-radius: 6px; padding: 0 20px; background: linear-gradient(#e6cfae 3px, #0000 3px calc(100% - 3px), #e6cfae 0), repeating-linear-gradient(90deg, #0000 0 22px, #8f412d 22px 23px), repeating-linear-gradient(${BRICK} 0 7px, #8f412d 7px 8px); text-shadow: 0 1px 2px #0008;`)}`,
}))
