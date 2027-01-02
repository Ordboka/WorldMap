import { defineDesign } from '@/core/types'
import { book, buttons, svg, times } from '@/ui/patterns'

const INK = '#3a2f2a', SKIN = '#3f8438', WHEAT = '#efbc48', PINK = '#ef8fb0', CREAM = '#fff8e8', BRICK = '#a4523c'
/** A slice of what Västerås is nicknamed after. The seeds keep to the edge. */
const slice = (i: number) => `<circle cx="23" cy="31" r="21.500" fill="${SKIN}"/>${times(16, (k) => `<path d="M23 9.500v3" stroke="#7dba5e" stroke-width="2.400" transform="rotate(${k * 22.5 + i * 7} 23 31)"/>`)}<circle cx="23" cy="31" r="18.600" fill="#cfe6a4"/><circle cx="23" cy="31" r="16" fill="#e6f3c8"/>${times(12, (k) => `<ellipse cx="23" cy="17.800" rx="1.300" ry="2.700" fill="#fbf7dc" stroke="#a9c878" stroke-width=".9" transform="rotate(${k * 30 + i * 11} 23 31)"/>`)}`
/** A worker on the way home, .48 wide. */
const rider = (x: number, coat: string, cap: string) => `<g transform="translate(${x} 57)" fill="none" stroke="${INK}" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"><circle cx="-11" cy="-8" r="7.400"/><circle cx="11" cy="-8" r="7.400"/><path d="M-11-8l7-12 12 1-8 11zM11-8L7-24M4-25h5M-7-20h6"/><path d="M-3-20l5 6-1 9" stroke="#4a5262" stroke-width="3.600"/><path d="M-4-21q-1-10 5-13" stroke="${coat}" stroke-width="7.500"/><path d="M1-32l6 7" stroke="${coat}" stroke-width="3"/><circle cx="3.500" cy="-40" r="4.300" fill="#f0c09a" stroke="none"/><path d="M-1-41q0-5 5-5t5 4h3" fill="${cap}" stroke="${cap}" stroke-width="1.600"/></g>`

// The Asea Stream rides home through the wheat on a summer evening. The buttons are slices of cucumber.
export default defineDesign(() => ({
  about: 'The workers from Asea in Västerås on their way home. There is a sculpture of them in the town, and people call it the Asea Stream. The buttons are slices of cucumber, because the town is nicknamed after them.',
  band: svg(240, 72, `<rect width="240" height="72" fill="#ffd9b0"/><path d="M0 0h240v20H0z" fill="#f9c9b8"/><path d="M0 44q60-6 120 0t120 0v28H0z" fill="${WHEAT}"/>${times(40, (i) => `<path d="M${i * 6 + 2} 72l${(i % 3) - 1}-9" stroke="#d29a2e" stroke-width="1.600"/>`)}<path d="M0 58h240" stroke="#8a7f78" stroke-width="4"/>${[['#4f6a8a', '#5b5148'], ['#a34f3c', '#3b4a5c'], ['#6b7a52', '#6d4630'], ['#8a6a48', '#2f3a4a'], ['#3f7a78', '#5b5148']].map(([a, b], i) => rider(24 + i * 48, a, b)).join('')}`),
  paper: '#fffaec',
  pen: INK,
  accent: BRICK,
  stamp: '#3f7a4a',
  blank: `<path d="M24 6v12M14 18h20v14H14zM18 32v4h12v-4M24 36v6M18 42h12M20 23v3M28 23v3M14 24h-4v6M34 24h4v6"/>`,
  north: '#b5442f',
  south: CREAM,
  css: `
  ${buttons(46, 54, 8, slice)}
  & .round { color: ${INK}; } & .round .icon { width: 19px; height: 19px; }
  ${book(INK, `height: 46px; border-radius: 23px 10px 10px 23px; padding: 0 22px; background: linear-gradient(#0000 27px, #e3e9ed 27px 31px, #0000 0), ${PINK}; box-shadow: inset 0 -4px #cf6d90, inset 0 3px #f9bfd2;`)}`,
}))
