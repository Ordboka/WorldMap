import { defineDesign } from '@/core/types'
import { book, buttons, svg, times } from '@/ui/patterns'

const WHEAT = '#e9bd48', STRAW = '#f6dc8c', INK = '#4a3418', WATER = '#2f86b0', FOAM = '#bfe3ee', STONE = '#c4b89d', IRON = '#33303a'
/** One lock: a wall, the water in it, and the gate at its upper end. */
const lock = (x: number, y: number, w: number) => `<path d="M${x} ${y}h${w}v72h-${w}z" fill="${STONE}"/><path d="M${x} ${y + 5}h${w}v9h-${w}z" fill="${WATER}"/><path d="M${x + 5} ${y + 9}q4-3 8 0t8 0" fill="none" stroke="${FOAM}" stroke-width="1.500"/><path d="M${x} ${y + 21}h${w}M${x} ${y + 30}h${w}M${x + w / 3} ${y + 14}v7M${x + w * 0.6} ${y + 21}v9" stroke="#a5987c" stroke-width="1.200"/><path d="M${x + w - 3} ${y - 12}h5v30h-5z" fill="${IRON}"/><path d="M${x + w - 12} ${y - 15}h22v4h-22z" fill="#fff"/>`
/** A round bale of straw, seen from the end. */
const bale = (i: number) => `<g transform="rotate(${i * 80} 23 27)"><circle cx="23" cy="27" r="22" fill="${WHEAT}" stroke="#a97b22" stroke-width="1.500"/><path d="M23 27q3-4 6-1t-3 7-10-1-1-13 15-1 1 18-19 2-3-23 20-6 2 27" fill="none" stroke="#c4922c" stroke-width="1.600" opacity=".55"/><circle cx="23" cy="27" r="13.500" fill="${STRAW}"/></g>${times(9, (k) => { const a = k * 0.7 + i; return `<path d="M${23 + Math.cos(a) * 20} ${27 + Math.sin(a) * 20}l${Math.cos(a + 0.5) * 6} ${Math.sin(a + 0.5) * 6}" stroke="#d3a334" stroke-width="1.500" stroke-linecap="round"/>` })}`

// The staircase at Berg in a field of wheat. The buttons are bales of straw.
export default defineDesign(() => ({
  about: 'The locks at Berg, where the Göta Canal climbs a hill like a staircase and the boats go up one step at a time. The buttons are round bales of straw from the fields beside it.',
  band: svg(240, 72, `<rect width="240" height="72" fill="#a9d3ec"/><path d="M0 34h240v38H0z" fill="${WHEAT}"/>${times(48, (i) => `<path d="M${i * 5 + 2} ${46 + (i % 3) * 2}v-13m-2 2l2 3 2-3m-4-3l2 3 2-3" stroke="${i % 2 ? '#c9952c' : STRAW}" stroke-width="1.300" fill="none"/>`)}${lock(24, 52, 38)}${lock(62, 44, 38)}${lock(100, 36, 38)}<path d="M138 41h38v31h-38z" fill="${STONE}"/><path d="M138 41h38v9h-38z" fill="${WATER}"/><path d="M72 48h16l5-1-4 7H75z" fill="#fff"/><path d="M78 48v-5h7l3 5z" fill="#fff"/><path d="M74 51h16" stroke="#1f5f9a" stroke-width="1.500"/><circle cx="75" cy="42" r="2.200" fill="#6d4630"/><path d="M73 45h4v4h-4z" fill="#e2503c"/>`),
  paper: '#fffaea', pen: INK, accent: '#1f6a96', stamp: '#c08a1e', blank: `<path d="M6 10v32M42 10v32M8 12l16 6 16-6M8 38l16-6 16 6M24 18v14M8 25l16 0 16 0M4 42h40"/>`, north: '#c8402f', south: '#fffaea',
  css: `
  ${buttons(46, 54, 4, bale)}
  & .round { color: ${INK}; } & .round .icon { width: 19px; height: 19px; }
  ${book(INK, `height: 46px; border-radius: 6px; padding: 0 20px; background: repeating-linear-gradient(90deg, #0000 0 34px, #a5987c 34px 36px), linear-gradient(#fff 5px, ${IRON} 5px 8px, #0000 0), ${STONE}; box-shadow: inset 0 -5px ${WATER};`)}`,
}))
