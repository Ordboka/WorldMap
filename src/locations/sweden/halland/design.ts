import { defineDesign } from '@/core/types'
import { book, buttons, svg, times } from '@/ui/patterns'

const INK = '#1f4660', SAND = '#f8e6bb', FOAM = '#f4fcfb', PAINT = ['#e0503f', '#3f9fd0', '#f2b92a', '#4fae7a']
/** A bathing hut from the front, striped, `w` wide, standing at (x, foot). */
const hut = (x: number, foot: number, w: number, c: string) => { const h = w * 0.86; return `<g transform="translate(${x} ${foot})"><path d="M0 0v-${h}h${w}V0z" fill="${FOAM}"/>${times(3, (i) => `<path d="M${(w * (i * 2 + 0.5)) / 6} 0v-${h}h${w / 6}V0z" fill="${c}"/>`)}<path d="M-3 -${h - 2}L${w / 2} -${h + w * 0.46}L${w + 3} -${h - 2}z" fill="${FOAM}" stroke="${c}" stroke-width="2.500" stroke-linejoin="round"/><path d="M${w * 0.34} 0v-${h * 0.7}h${w * 0.32}V0z" fill="${FOAM}" stroke="${c}" stroke-width="1.500"/></g>` }
/** A round parasol from above: eight wedges, with a calm middle for the icon. */
const parasol = (i: number) => { const c = PAINT[i % 4]; return `<ellipse cx="25" cy="30" rx="21" ry="21" fill="#0002"/>${times(12, (k) => { const a = (k * Math.PI) / 6, b = a + Math.PI / 6, q = (v: number, r = 21) => `${(23 + Math.cos(v) * r).toFixed(1)} ${(27 + Math.sin(v) * r).toFixed(1)}`; return `<path d="M23 27L${q(a)}Q${q((a + b) / 2, 22.500)} ${q(b)}z" fill="${k % 2 ? '#fffdf6' : c}"/>` })}<circle cx="23" cy="27" r="13.500" fill="#fffdf6"/><circle cx="23" cy="27" r="13.500" fill="none" stroke="${c}" stroke-width="1.500"/>` }

// Seen from the water in July: huts in a row on the sand, a white-hot sky, and small waves. The buttons are parasols, from a gull's point of view.
export default defineDesign(() => ({
  about: 'July, seen from the water: striped bathing huts in a row on the sand. The buttons are parasols, as a gull sees them just before it takes your sandwich.',
  band: svg(240, 72, `<rect width="240" height="72" fill="#d9effa"/><path d="M0 40q30-9 60-3t60 0 60-2 60 5v14H0z" fill="#c9cf8e"/><path d="M0 47q40-6 80-1t80-1 80 2v25H0z" fill="${SAND}"/>${[12, 52, 92, 132, 172, 212].map((x, i) => hut(x, 53, 22, PAINT[[0, 1, 2, 3, 1, 0][i]])).join('')}<path d="M0 62q10-5 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0v10H0z" fill="${FOAM}"/><path d="M0 65q10-5 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0v7H0z" fill="#3fa3c9"/>`),
  paper: '#fffaec',
  pen: INK,
  accent: '#b5402f',
  stamp: '#2384ba',
  blank: `<path d="M13 20h22l-3 20H16zM13 20q0-12 11-12t11 12M12 20h24M4 44q5-3 10 0t10 0 10 0 10 0"/>`,
  north: '#e0503f',
  south: '#fffdf6',
  css: `
  ${buttons(46, 54, 8, parasol)}
  & .round { color: ${INK}; } & .round .icon { width: 19px; height: 19px; }
  ${book(INK, `height: 46px; border-radius: 6px; padding: 0 20px; background: linear-gradient(#fffdf6d9, #fffdf6d9), repeating-linear-gradient(90deg, #3f9fd0 0 10px, #fffdf6 10px 20px); border: 2.500px solid #3f9fd0; box-shadow: inset 0 -3px ${SAND};`)}`,
}))
