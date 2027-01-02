import { defineDesign } from '@/core/types'
import { book, buttons, svg, times } from '@/ui/patterns'

const SKIN = '#2f7358', DARK = '#1f5340', LIGHT = '#a9c98f', LAKE = '#2a6d9c', FOAM = '#cfe8ef', GOLD = '#edb935', INK = '#1d3f38', PAPER = '#fdf8ea'
/** One hump out of the water: feet at (x, 60), with plates along its back. */
const hump = (x: number, r: number, w: number) => `${times(7, (i) => { const a = Math.PI * (0.12 + i * 0.127), u = (k: number) => `${(x + Math.cos(a) * k).toFixed(1)} ${(60 - Math.sin(a) * k).toFixed(1)}`, s = 0.09, v = (d: number) => `${(x + Math.cos(a + d) * (r + w / 2 - 1)).toFixed(1)} ${(60 - Math.sin(a + d) * (r + w / 2 - 1)).toFixed(1)}`; return `<path d="M${v(-s * 1.6)}L${u(r + w / 2 + 6)}L${v(s * 1.6)}z" fill="${DARK}"/>` })}<path d="M${x - r} 62V60a${r} ${r} 0 0 1 ${2 * r} 0v2" fill="none" stroke="${SKIN}" stroke-width="${w}"/><path d="M${x - r + w * 0.3} 62V60a${r - w * 0.3} ${r - w * 0.3} 0 0 1 ${2 * r - w * 0.6} 0v2" fill="none" stroke="${LIGHT}" stroke-width="${w * 0.22}"/>`
const waves = (y: number, colour: string, w: number, at = 0) => `<path d="M${-20 + at} ${y}${times(12, () => 'q5-5 10 0t10 0')}" fill="none" stroke="${colour}" stroke-width="${w}"/>`

// The long animal of Lake Storsjön, past the yellow birches. The four buttons are its head, two humps and its tail.
export default defineDesign(() => ({
  about: 'Something long is said to live in Lake Storsjön, and here it is among the yellow birches. Look at the four buttons together: they are its head, two humps and its tail.',
  band: svg(160, 72, `<rect width="160" height="72" fill="#f6e2a8"/>${times(8, (i) => `<path d="M${10 + i * 20} 34V22" stroke="#fffdf4" stroke-width="2.500"/><ellipse cx="${10 + i * 20}" cy="${15 + (i % 3) * 2}" rx="8" ry="${11 - (i % 2) * 2}" fill="${['#e9a92c', '#f0c443', '#d9862b', '#e8b638'][i % 4]}"/>`)}<path d="M0 32h160v40H0z" fill="${LAKE}"/>${hump(40, 22, 15)}${hump(120, 22, 15)}<path d="M0 60h160v12H0z" fill="${LAKE}"/>${waves(60, FOAM, 2)}${waves(67, '#5fa3c4', 1.6, 6)}`),
  paper: PAPER, blank: `<path d="M4 34q5-4 10 0t10 0 10 0 10 0M4 40q5-4 10 0t10 0 10 0 10 0M14 28q10-8 20 0"/>`, pen: INK, accent: '#a4512a', stamp: LAKE, face: 'Alegreya', north: GOLD, south: '#ffffff',
  css: `
  ${buttons(46, 54, 8, (i) => {
    const water = `<path d="M1 45q5.500-5 11 0t11 0 11 0 11 0v4q0 4-4 4H5q-4 0-4-4z" fill="${LAKE}"/><path d="M2 46q5.500-5 10.500 0t10.500 0 10.500 0 10.500 0" fill="none" stroke="${FOAM}" stroke-width="1.800"/>`, spikes = (list: [number, number, number][]) => list.map(([x, y, a]) => `<path d="M-4.500 2L0-6.500L4.500 2z" transform="translate(${x} ${y}) rotate(${a})" fill="${DARK}"/>`).join('')
    if (i === 0) return `<path d="M14 7Q8 2 7 13q1 8 6 8zM33 7q6-5 7 6-1 8-6 8z" fill="${DARK}"/><path d="M6 50V24Q6 7 23.500 7T41 24v26z" fill="${SKIN}"/><circle cx="16.500" cy="11.500" r="4.200" fill="#fff"/><circle cx="30.500" cy="11.500" r="4.200" fill="#fff"/><circle cx="17.300" cy="12.300" r="2" fill="${INK}"/><circle cx="29.700" cy="12.300" r="2" fill="${INK}"/>${water}`
    if (i === 3) return `${spikes([[9, 20, -50], [18, 9, -25], [30, 7, 12]])}<path d="M3 50V30Q3 8 23 8q11 0 14-7 9 8 3 18 2 5 2 11v20z" fill="${SKIN}"/>${water}`
    return `${spikes([[6.500, 18, -52], [14, 9.500, -26], [23, 7, 0], [32, 9.500, 26], [39.500, 18, 52]])}<path d="M3 50V28Q3 8 23 8t20 20v22z" fill="${SKIN}"/><path d="M8 28q1-14 15-15" fill="none" stroke="#5f9d7c" stroke-width="2.500" stroke-linecap="round"/>${water}`
  })}
  & .round { filter: drop-shadow(0 2px 2px #0004); } & .round .icon { width: 19px; height: 19px; } & .needle { height: 25px; width: 9px; }
  ${book('#fffaf0', `height: 46px; border-radius: 23px 23px 8px 8px; padding: 0 22px; background: linear-gradient(#0000 calc(100% - 9px), ${FOAM} calc(100% - 9px) calc(100% - 7px), ${LAKE} 0), ${SKIN};`)}`,
}))
