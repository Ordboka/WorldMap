import { defineDesign } from '@/core/types'
import { book, buttons, svg, times } from '@/ui/patterns'

const RED = '#b8322a', TIP = '#6e2a22', WOOD = '#ecd3a0', EDGE = '#cfae74', YELLOW = '#e6bf3c', INK = '#2a2320', PAPER = '#fdf4dc', FOREST = '#24503f'
const match = (x: number, y: number, h: number, turn = 0) => `<g transform="translate(${x} ${y}) rotate(${turn})"><path d="M-2.500 0h5v${h}h-5z" fill="${WOOD}"/><path d="M1 0h1.500v${h}h-1.500z" fill="${EDGE}"/><ellipse cx="0" cy="-1" rx="4.200" ry="6" fill="${TIP}"/><ellipse cx="-1.300" cy="-3" rx="1.200" ry="2" fill="#a9594c"/></g>`
const flame = (x: number, y: number, k: number) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0-24q10 10 9 19-1 8-9 8t-9-8q0-6 4-10 1 4 3 4 3-5 2-13z" fill="#f08a2c"/><path d="M0-12q5 6 4 10-1 4-4 4t-4-4q0-4 4-10z" fill="#fff0b0"/></g>`
const fir = (x: number, y: number, k: number) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0-22L6-12H3L9-2H2V2H-2V-2H-9L-3-12H-6z" fill="${FOREST}"/>`

// A box of matches from the inside: a row of them, side by side, and one that has been lit.
export default defineDesign(() => ({
  about: 'Matches in a box, and two that have been lit. The safety match became famous from Jönköping, which sold it to the whole world. The buttons are matchboxes.',
  band: svg(160, 72, `<rect width="160" height="72" fill="#4f7fa8"/><path d="M0 0h160v6H0z" fill="#3b6489"/>${times(13, (i) => (i === 6 ? '' : match(8 + i * 12, 26 + ((i * 5) % 3) * 2, 60)))}${match(80, 34, 60)}${flame(80, 33, 1.05)}<path d="M0 58h160v14H0z" fill="${YELLOW}"/><path d="M0 58h160v2.500H0z" fill="${INK}" opacity=".25"/><path d="M0 63h160M0 68h160" stroke="${RED}" stroke-width="2"/>`),
  paper: '#fffaf0',
  pen: '#7a2620',
  accent: '#9a2c22',
  stamp: FOREST,
  blank: `<path d="M6 14h26v20H6zM32 18h10v12H32M11 19h16v10H11z"/>`,
  face: 'Alegreya',
  north: RED,
  south: '#8a7a5c',
  css: `
  ${buttons(46, 54, 13, (i) => `${[8, 17, 27, 37].map((x, k) => match(x, 9 + ((k + i) % 3) * 2, 20)).join('')}<path d="M1 17h44v36H1z" fill="${YELLOW}" stroke="${INK}" stroke-width="1.200"/><path d="M4 20h38v30H4z" fill="${PAPER}" stroke="${RED}" stroke-width="1.800"/><path d="M1 17h3v36H1zM42 17h3v36h-3z" fill="${TIP}"/>`)}
  & .round { color: ${INK}; } & .round .icon { width: 21px; height: 21px; } & .needle { height: 26px; width: 9px; }
  ${book(INK, `height: 46px; padding: 0 22px; border-radius: 3px; border: solid ${TIP}; border-width: 0 7px; box-shadow: 0 2px 7px #1b2a4460; background: linear-gradient(${RED} 3px, #0000 3px calc(100% - 3px), ${RED} 0), ${svg(60, 40, `<rect width="60" height="40" fill="${YELLOW}"/>${fir(12, 36, 0.9)}${fir(30, 38, 1.2)}${fir(48, 36, 0.9)}<rect width="60" height="40" fill="${YELLOW}" opacity=".72"/>`)} center / auto 100%;`)}`,
}))
