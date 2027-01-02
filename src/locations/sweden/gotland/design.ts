import { defineDesign } from '@/core/types'
import { book, buttons, noise, svg, times } from '@/ui/patterns'

const STONE = '#e4dcc8', DARK = '#c9bea4', OCHRE = '#a63f26', INK = '#4a3a30', SEA = '#1f7f8f'
/** Six arms that turn around each other: the wheel on the oldest of the picture stones, drawn afresh. */
const whirl = (x: number, y: number, r: number, c = OCHRE) => `<g transform="translate(${x} ${y})" fill="none" stroke="${c}" stroke-linecap="round"><circle r="${r}" stroke-width="2.4"/>${times(6, (i) => `<path transform="rotate(${i * 60})" d="M0 0C${r * 0.35} ${-r * 0.1} ${r * 0.7} ${-r * 0.35} ${r * 0.5} ${-r * 0.72}" stroke-width="2.6"/>`)}</g>`
/** A ship with a chequered sail, a crew and a curl at both ends. */
const ship = (x: number, y: number) => `<g transform="translate(${x} ${y})"><path d="M-37 2C-41-8-34-12-31-7M37 2C41-8 34-12 31-7" fill="none" stroke="${OCHRE}" stroke-width="2.6" stroke-linecap="round"/><path d="M-37 1Q0 9 37 1 28 15 0 15-28 15-37 1z" fill="${OCHRE}"/><path d="M0 4v-37" stroke="${OCHRE}" stroke-width="2.4"/><path d="M-21-33h42v23h-42z" fill="none" stroke="${OCHRE}" stroke-width="2"/>${times(12, (i) => (Math.floor(i / 4) + i) % 2 ? '' : `<path d="M${-21 + (i % 4) * 10.5} ${-33 + Math.floor(i / 4) * 7.7}h10.500v7.700h-10.500z" fill="${OCHRE}"/>`)}${times(4, (i) => `<circle cx="${[-26, -14, 13, 25][i]}" cy="-3" r="2.700" fill="${OCHRE}"/>`)}</g>`
/** The outline that only the stones of Gotland have: a foot, a waist and a round head. */
const slab = 'M6 53L8.500 24Q3 21 4 13 6 1 23 1t19 12q1 8-4.500 11L40 53z'

// The picture stones that stand along the old roads, with their carvings filled in with red again.
export default defineDesign(() => ({
  about: 'The picture stones, put up from about the year 400. There are more of them on Gotland than anywhere else. The oldest have whirling wheels, and many later ones have a ship with a chequered sail. The buttons have the shape of the stones.',
  band: svg(220, 72, `${noise(220, 72, STONE, DARK, '.05 .09', 4)}<path d="M0 5h220M0 67h220" stroke="${OCHRE}" stroke-width="2.200"/><path d="M0 61.500${times(20, () => 'l5.500-3 5.500 3')}" fill="none" stroke="${OCHRE}" stroke-width="1.300"/>${whirl(48, 33, 21)}${ship(142, 43)}${whirl(204, 24, 8)}${whirl(83, 24, 8)}`),
  paper: '#fbf7ec',
  pen: OCHRE,
  accent: '#93351f',
  stamp: SEA,
  blank: `<path d="M7 40V22h4v-4h5v4h4v-4h8v4h4v-4h5v4h4v18zM19 40V31q5-6 10 0v9M4 40h40"/>`,
  face: 'Almendra',
  north: OCHRE,
  south: INK,
  css: `
  ${buttons(46, 54, -1, () => `<path d="${slab}" fill="${STONE}" stroke="#8f8468" stroke-width="1.500"/><path d="M10 50l2-24Q7 21 8 14 10 5 23 5t15 9q1 7-4 12l2 24z" fill="none" stroke="${OCHRE}" stroke-width="1.200"/><path d="M12 44q11 5 22 0" fill="none" stroke="${OCHRE}" stroke-width="2" stroke-linecap="round"/>`)}
  & .round { color: ${INK}; } & .round .icon { width: 18px; height: 18px; } & .needle { height: 24px; width: 9px; }
  ${book('#fbf7ec', `border-radius: 5px; background: linear-gradient(#0000 3px, ${STONE} 3px 5px, #0000 5px calc(100% - 5px), ${STONE} calc(100% - 5px) calc(100% - 3px), #0000 0), ${OCHRE};`)}`,
}))
