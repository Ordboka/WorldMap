import { defineDesign } from '@/core/types'
import { book, buttons, svg, times } from '@/ui/patterns'

const INK = '#4a3222', PUMPKIN = '#e8792b', PALE = '#f6efdf', STONE = ['#cfc8b6', '#b9b2a1', '#dcd6c6', '#aaa392'], RUST = '#a4522a'
/** A post mill from the front, with its foot at (x, foot). */
const mill = (x: number, foot: number, turn: number, wood: string) => `<g transform="translate(${x} ${foot})"><path d="M-8 0L0-13 8 0M0 0v-14" stroke="${INK}" stroke-width="2" fill="none"/><path d="M-8-12h16v-19l-3-6-5-3-5 3-3 6z" fill="${wood}"/><path d="M-9-31l4-7 5-3 5 3 4 7" fill="none" stroke="${INK}" stroke-width="2"/><g transform="translate(0 -31) rotate(${turn})">${times(4, (i) => `<g transform="rotate(${i * 90})"><path d="M0 0v-22" stroke="${INK}" stroke-width="1.600"/><path d="M1-6h5v-15H1z" fill="#fff8e6" stroke="${INK}" stroke-width=".7"/></g>`)}</g></g>`
/** Ribs from side to side: the outer ones first, the middle one last. */
const pumpkin = (i: number) => `<path d="M22 13q-1-7 4-10l3 2q-3 3-2 9z" fill="#6a7f3c" stroke="${INK}" stroke-width="1"/>${[[-14, 8.5], [14, 8.5], [-7.5, 10], [7.5, 10], [0, 9]].map(([x, r], k) => `<ellipse cx="${23 + x}" cy="33" rx="${r}" ry="${k < 2 ? 17.5 : 20}" fill="${k === 4 ? '#f7a552' : k < 2 ? '#dd6c22' : PUMPKIN}" stroke="${INK}" stroke-width=".9"/>`).join('')}${i % 2 ? `<path d="M29 9q8-2 9 4" fill="none" stroke="#6a7f3c" stroke-width="1.600"/>` : ''}<circle cx="23" cy="33" r="14" fill="#fbc27c"/>`

// Early October on Öland: a low sky, mills in a row behind a stone wall, and pumpkins along the road for buttons.
export default defineDesign(() => ({
  about: 'The windmills of Öland, which stand in rows behind stone walls. The buttons are pumpkins, because in the autumn the farms along the road put theirs out for sale and for show.',
  band: svg(240, 72, `<rect width="240" height="72" fill="#ffdcae"/><path d="M0 0h240v18H0z" fill="#f8cf9f"/><path d="M0 50h240v22H0z" fill="#c79a4e"/>${[24, 72, 120, 168, 216].map((x, i) => mill(x, 54, [20, 48, 70, 8, 35][i], ['#8d8578', '#a03c2c', '#7f776b', '#9a9184', '#a03c2c'][i])).join('')}${times(22, (i) => `<rect x="${i * 10.910 - 0.5}" y="${54 + (i % 3)}" width="11" height="9" rx="2.500" fill="${STONE[(i * 3) % 4]}"/>`)}${times(20, (i) => `<rect x="${i * 12}" y="62" width="11.400" height="10" rx="2.500" fill="${STONE[(i * 5 + 1) % 4]}"/>`)}`),
  paper: '#fff8ea',
  pen: INK,
  accent: RUST,
  stamp: '#2f6d93',
  blank: `<path d="M24 14q-6-4-11 0-6 4-6 12t6 11q5 3 11 0 6 3 11 0 6-3 6-11t-6-12q-5-4-11 0zM24 14q-7 11 0 23 7-12 0-23M24 14q-1-6 4-8"/>`,
  north: '#b5382c',
  south: PALE,
  css: `
  ${buttons(46, 54, 11, pumpkin)}
  & .round { color: ${INK}; } & .round .icon { width: 20px; height: 20px; }
  ${book(INK, `height: 46px; border-radius: 9px; padding: 0 20px; background: ${PALE}; border: 3px solid ${RUST}; box-shadow: inset 0 -4px #e3cfa4;`)}`,
}))
