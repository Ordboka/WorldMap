import { defineDesign } from '@/core/types'
import { book, buttons, svg, times } from '@/ui/patterns'

const RED = '#d8481c', INK = '#7d2410', WHITE = '#fff8ea', BLUE = '#24539c', YELLOW = '#f3bf2b', GREEN = '#3c8b4c'
/** Two colours on one brush: a petal with a pale edge. */
const petal = (x: number, y: number, turn: number, long: number, colour: string, edge = WHITE) => `<g transform="translate(${x} ${y}) rotate(${turn})"><path d="M0 0C${long * 0.2} ${-long * 0.38} ${long * 0.75} ${-long * 0.42} ${long} 0 ${long * 0.75} ${long * 0.3} ${long * 0.25} ${long * 0.24} 0 0z" fill="${colour}"/><path d="M${long * 0.1} ${-long * 0.05}C${long * 0.3} ${-long * 0.34} ${long * 0.72} ${-long * 0.36} ${long * 0.94} ${-long * 0.04}" fill="none" stroke="${edge}" stroke-width="${long * 0.09}" stroke-linecap="round"/></g>`
const flower = (x: number, y: number, r: number, a: string, b: string) => `${times(8, (i) => petal(x, y, i * 45, r, i % 2 ? a : b))}<circle cx="${x}" cy="${y}" r="${r * 0.24}" fill="${YELLOW}" stroke="${INK}" stroke-width="1"/>`
const horse = `M9 52V34Q5 26 9 19q8-4 17 0 4-1 6-7 3-8 9-10l1-2 2 3q3 3 6 9-1 5-5 3l-5-1q1 6-1 11v23h-9V36q-8 2-13 0v16z`

// Painted as the horses and the cupboards are: petals with a white edge, on red.
export default defineDesign(() => ({
  about: '“Kurbits”, the big flowers that people in Dalarna painted on walls, cupboards and horses. Two colours on one brush give the petals their pale edge. The buttons are Dala horses.',
  band: svg(200, 72, `<rect width="200" height="72" fill="${RED}"/><path d="M0 4h200M0 68h200" stroke="${YELLOW}" stroke-width="3"/><path d="M0 40q25-30 50-4t50 4q25-30 50-4t50 4" fill="none" stroke="${GREEN}" stroke-width="3.500"/>${flower(50, 36, 22, BLUE, YELLOW)}${flower(150, 36, 22, WHITE, BLUE)}${[0, 100, 200].map((x) => petal(x, 38, -60, 24, YELLOW) + petal(x, 38, -120, 24, GREEN) + petal(x, 38, 60, 22, GREEN) + petal(x, 38, 120, 22, YELLOW) + petal(x, 38, 90, 24, WHITE) + petal(x, 38, -90, 26, WHITE)).join('')}`),
  paper: '#fffaf0',
  pen: INK,
  accent: '#a5330f',
  stamp: BLUE,
  blank: `<path d="M10 42V28Q6 22 10 16q7-3 14 0 4-1 5-6 2-6 7-8l1-1 2 3q2 2 4 7-1 4-4 2l-4-1q1 5-1 9v19h-7V29q-6 2-10 0v13z"/>`,
  face: 'Alegreya',
  north: YELLOW,
  south: WHITE,
  css: `
  ${buttons(48, 54, -2, () => `<path d="${horse}" transform="translate(-2 0) scale(1.05 1)" fill="${RED}" stroke="${INK}" stroke-width="1.500"/><path d="M29 15q4 3 9 1M41 10q2 3 1 6" stroke="${WHITE}" stroke-width="1.800" fill="none" stroke-linecap="round"/>`)}
  & .round { color: #fff; } & .round .icon { width: 16px; height: 16px; margin: 0 8px 0 0; } & .needle { height: 22px; width: 8px; margin-right: 8px; }
  ${book(WHITE, `height: 46px; border-radius: 6px; padding: 0 20px; background: linear-gradient(${YELLOW} 3px, #0000 3px 5px, ${WHITE} 5px 6px, #0000 6px calc(100% - 6px), ${WHITE} calc(100% - 6px) calc(100% - 5px), #0000 calc(100% - 5px) calc(100% - 3px), ${YELLOW} 0), ${BLUE};`)}`,
}))
