import { defineDesign } from '@/core/types'
import { book, buttons, spruce, svg, times } from '@/ui/patterns'

const INK = '#24405a', GOLD = '#eeb02c', CLOTH = '#2f5f86', PAPER = '#fdf6e6', BEAK = '#e58a2e', SKY = '#f8dcae', LAKE = '#7fa6b8'
/** Seen from below, neck first, on its way south. */
const flying = (x: number, y: number, k: number, c = '#4d4a4c') => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-10 0q8-3 12-1l9-2 3 1-3 2-8 1q-6 3-13-1z" fill="${c}"/><path d="M-3-1Q-9-9-4-14 2-9 3-1z" fill="${c}"/></g>`
const birch = (x: number, foot: number, h: number, c: string) => `<path d="M${x - 1} ${foot}V${foot - h * 0.6}h2V${foot}z" fill="#fbf8ee"/><ellipse cx="${x}" cy="${foot - h * 0.62}" rx="${h * 0.2}" ry="${h * 0.38}" fill="${c}"/>`
/** The far shore, w wide, standing on y = 0. The lake turns it upside down. */
const shore = `${times(25, (i) => (i * 7) % 5 < 2 ? birch(i * 10 + 4, 0, 19 + ((i * 5) % 4) * 3, i % 3 ? GOLD : '#d9742c') : spruce(i * 10 + 4, 0, 22 + ((i * 11) % 5) * 3, i % 2 ? '#26543f' : '#336a4d'))}<path d="M0-3h240v3H0z" fill="#8a7a3e"/>`
/** The goose that carried him. The icon goes on its side. */
const goose = `<path d="M8 6Q3 7-1 11q5 2 9 1 1 6-3 13-4 6-3 12 2 14 20 15 14 0 21-10 4-7 6-16-6 2-10 1-9-6-19-3-6 1-7-3Q14 6 8 6z" fill="#fff" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/><path d="M4 7Q-3 8-6 12q6 1 9-1z" fill="${BEAK}" stroke="${INK}" stroke-width=".8"/><circle cx="8" cy="10" r="1.300" fill="${INK}"/><path d="M36 44q7-5 9-12" stroke="#c9ced2" stroke-width="2" fill="none" stroke-linecap="round"/>`

// A lake in October with the forest in it twice, mist in between, and the geese going south. The Wanderbook is bound like an old school book.
export default defineDesign(() => ({
  about: 'A lake in October, with the forest in it upside down and geese flying south. The buttons are the goose that carried Nils Holgersson, in the book by Selma Lagerlöf, who came from here.',
  band: svg(240, 72, `<rect width="240" height="72" fill="${SKY}"/><g transform="translate(0 46)">${shore}</g><rect y="46" width="240" height="26" fill="${LAKE}"/><g transform="translate(0 46) scale(1 -.62)" opacity=".42">${shore}</g>${times(5, (i) => `<rect x="${(i * 53) % 200}" y="${50 + i * 4}" width="${40 + (i % 3) * 14}" height="1.200" rx=".6" fill="#e6f0f0" opacity=".7"/>`)}<path d="M0 46q30-5 60-1t60 0 60 0 60 1v4q-30 3-60 1t-60 1-60-1-60 0z" fill="#fff8ea" opacity=".75"/>${flying(134, 14, 0.8)}${[1, 2, 3].map((n) => flying(134 - n * 15, 14 - n * 3.4, 0.7) + flying(134 - n * 15, 14 + n * 3.4, 0.7)).join('')}`),
  paper: PAPER,
  pen: INK,
  accent: '#a4541a',
  stamp: '#a4541a',
  blank: `<path d="M10 10h13q1 0 1 2 0-2 1-2h13v28H25q-1 0-1 2 0-2-1-2H10zM24 12v26"/>`,
  north: '#c4472e',
  south: INK,
  css: `
  ${buttons(48, 54, 10, () => `<g transform="translate(3 0)">${goose}</g>`)}
  & .round { color: ${INK}; } & .round .icon { width: 17px; height: 17px; } & .needle { height: 22px; width: 8px; }
  ${book('#ffe9b8', `height: 46px; border-radius: 3px 7px 7px 3px; padding: 0 20px 0 26px; background: linear-gradient(90deg, #1f4463 12px, #ffe9b8 12px 13px, #0000 0), linear-gradient(#ffe9b8 1.5px, #0000 0) 13px 5px / 100% 100% no-repeat, linear-gradient(#ffe9b8 1.5px, #0000 0) 13px calc(100% - 5px) / 100% 1.5px no-repeat, ${CLOTH};`)}`,
}))
