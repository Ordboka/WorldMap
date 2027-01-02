import { defineDesign } from '@/core/types'
import { book, buttons, spruce, svg, times } from '@/ui/patterns'

const RAINBOW = ['#e23b4e', '#f0862e', '#f4c93a', '#45b56a', '#2f9fd8', '#3d59c4', '#8f4fb8'], INK = '#1f4636', PAPER = '#f8fbf1', shine = '#ffffff'
/** What stands on the shelf: foot on y = 0, about 34 high. */
const FORMS = ['M-7 0q-6-6-5-15 1-6 6-9v-9h12v9q5 3 6 9 1 9-5 15z', 'M-4 0v-9q-11-4-12-20h32q-1 16-12 20v9z', 'M-9 0q-7-11 2-22 4-5 3-11h8q-1 6 3 11 9 11 2 22z', 'M-6 0v-2l4-3v-10q-9-3-8-17h20q1 14-8 17v10l4 3v2z']
const piece = (x: number, foot: number, i: number, k = 1) => `<g transform="translate(${x} ${foot}) scale(${k})"><path d="${FORMS[i % 4]}" fill="${RAINBOW[(i * 3) % 7]}" fill-opacity=".86" stroke="${RAINBOW[(i * 3) % 7]}" stroke-width="1"/><path d="M-6-20q-2 6 0 11" stroke="${shine}" stroke-width="2" stroke-linecap="round" fill="none" opacity=".85"/></g>`

// A shelf in the window of a glassworks, with the wet forest behind it. The buttons are blown bowls, each in its own colour, and the Wanderbook has every colour along the edge.
export default defineDesign(() => ({
  about: 'A shelf in the window of a glassworks, with the forest behind it. The forest is why they are here: the ovens burned wood day and night. The buttons are bowls, each blown in its own colour.',
  band: svg(240, 72, `<rect width="240" height="72" fill="#d9ebee"/>${times(16, (i) => spruce(i * 16 - 2, 60, 34 + ((i * 7) % 4) * 6, i % 2 ? '#9cc3ae' : '#b0d0bd'))}${times(9, (i) => piece(14 + i * 26.6, 58, i, 0.95 + (i % 3) * 0.12))}<rect y="58" width="240" height="6" fill="#c9a070"/><rect y="64" width="240" height="8" fill="#a87a4c"/>${times(9, (i) => `<ellipse cx="${18 + i * 26.6}" cy="61" rx="10" ry="2" fill="${RAINBOW[(i * 3) % 7]}" opacity=".55"/>`)}`),
  paper: PAPER,
  pen: INK,
  accent: '#a3263a',
  stamp: '#2f6f9f',
  blank: `<path d="M14 6h20q2 14-6 19-2 1-2 4v9h8v3H14v-3h8v-9q0-3-2-4-8-5-6-19z"/>`,
  north: '#e23b4e',
  south: INK,
  css: `
  ${buttons(48, 54, 9, (i) => { const c = RAINBOW[[4, 3, 1, 6][i % 4]]; return `<path d="M17 52h14l-2-6h-10z" fill="${c}"/><path d="M2 8Q1 32 10 40q6 7 14 7t14-7Q47 32 46 8q-4-5-22-5T2 8z" fill="${c}"/><path d="M5 11q0 20 8 27 5 5 11 5t11-5q8-7 8-27-4 4-19 4T5 11z" fill="#fff" opacity=".8"/><ellipse cx="24" cy="8" rx="20" ry="3.500" fill="#fff" opacity=".6"/><path d="M8 18q1 9 5 14" stroke="#fff" stroke-width="2.500" stroke-linecap="round" fill="none"/>` })}
  & .round { color: ${INK}; } & .round .icon { width: 18px; height: 18px; } & .needle { height: 22px; width: 8px; }
  ${book('#f8fbf1', `height: 46px; border-radius: 5px; padding: 0 20px 0 24px; background: linear-gradient(${RAINBOW.map((c, i) => `${c} ${(i * 100) / 7}% ${((i + 1) * 100) / 7}%`).join(', ')}) 0 0 / 9px 100% no-repeat, linear-gradient(#ffffff55, #ffffff00 45%), ${INK};`)}`,
}))
