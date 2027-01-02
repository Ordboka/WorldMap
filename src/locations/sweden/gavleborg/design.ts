import { defineDesign } from '@/core/types'
import { book, buttons, svg, times } from '@/ui/patterns'

const STRAW = '#e3bb62', PALE = '#f1d58d', DEEP = '#c29440', INK = '#5e3a12', RED = '#bf2c2a', DARK = '#93201f'
/** A ribbon wound around the sheaf, over the edge and on again. */
const ribbon = (x: number) => `<path d="M${x - 26} 74L${x + 12} -2h17L${x - 9} 74z" fill="${RED}"/><path d="M${x - 26} 74L${x + 12} -2h3L${x - 23} 74z" fill="${DARK}"/>`

// Straw, tied with red ribbon: what the goat is made of, and the stars on the tree at home. The buttons are such stars.
export default defineDesign(() => ({
  about: 'Straw with a red ribbon around it, which is what the giant Christmas goat in Gävle is made of. The buttons are straw stars, as people hang them on the tree. Please keep them away from fire.',
  band: svg(120, 72, `<rect width="120" height="72" fill="${STRAW}"/>${times(20, (i) => `<path d="M${i * 6 + 3} -2v76" stroke="${[PALE, '#d6aa4f', '#ecca7c', '#cf9f46'][i % 4]}" stroke-width="4.600"/><path d="M${i * 6} -2v76" stroke="${DEEP}" stroke-width="1"/>`)}${ribbon(28)}${ribbon(88)}<path d="M0 0h120v5H0zM0 67h120v5H0z" fill="${RED}"/>`),
  paper: '#fffaf0',
  pen: '#8a1f1d',
  accent: '#a02623',
  stamp: '#3f6ea0',
  blank: `<path d="M24 6l4.500 12.500H41L31 26l4 13-11-8-11 8 4-13L7 18.500h12.500zM24 6V2"/>`,
  north: RED,
  south: '#fffaf0',
  css: `
  ${buttons(50, 54, 0, () => `<g transform="translate(25 27)">${times(12, (i) => `<g transform="rotate(${i * 30})"><path d="M-3.600 0L-4.500 -25.500l4.500 3 4.500-3L3.600 0z" fill="${i % 2 ? STRAW : PALE}" stroke="${DEEP}" stroke-width="1"/></g>`)}<circle r="17.500" fill="${PALE}" stroke="${RED}" stroke-width="2.600"/></g>`)}
  & .round { color: ${INK}; } & .round .icon { width: 19px; height: 19px; } & .needle { height: 25px; width: 8px; }
  ${book(INK, `height: 46px; border-radius: 6px; padding: 0 22px; background: linear-gradient(90deg, #0000 10px, ${RED} 10px 15px, #0000 15px calc(100% - 15px), ${RED} calc(100% - 15px) calc(100% - 10px), #0000 0), repeating-linear-gradient(90deg, ${PALE} 0 4px, ${STRAW} 4px 5px, #f5dfa2 5px 9px, ${STRAW} 9px 10px); box-shadow: 0 2px 7px #1b2a4450;`)}`,
}))
