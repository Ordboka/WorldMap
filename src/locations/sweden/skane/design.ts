import { defineDesign } from '@/core/types'
import { book, buttons, svg, times } from '@/ui/patterns'

const RAPE = '#f6d126', INK = '#5a3a1c', LIME = '#fbf6ea', BEAM = '#5d4532', SKY = '#a5d8f2', GREEN = '#6fa63c', PINK = '#ef9db5', CAKE = '#f3d98a'
/** Cut back to the knuckles, on a bank between two fields. */
const willow = (x: number, foot: number) => `<g transform="translate(${x} ${foot})"><path d="M-3 0l1-15h4l1 15z" fill="#6b5744"/><circle cy="-16" r="4.500" fill="#7a6652"/>${times(7, (i) => `<path d="M0 -17l${(i - 3) * 3.4} ${-13 + Math.abs(i - 3) * 1.8}" stroke="${i % 2 ? '#93b83c' : GREEN}" stroke-width="2.600" stroke-linecap="round"/>`)}</g>`
/** A long white farmhouse under thatch, w wide. */
const farm = (x: number, foot: number, w: number) => `<g transform="translate(${x} ${foot})"><path d="M0 0v-14h${w}V0z" fill="${LIME}"/>${times(6, (i) => `<path d="M${1 + (i * (w - 2)) / 5} 0v-14" stroke="${BEAM}" stroke-width="1.800"/>`)}<path d="M-5 -12L5 -27h${w - 10}l10 15z" fill="#b8995a"/><path d="M5 -27h${w - 10}" stroke="#94783f" stroke-width="2.500"/><path d="M${w * 0.44} 0v-10h6V0z" fill="#4f7a5a"/></g>`
/** The lace of a spettekaka: tier upon tier, with pink icing. It gets narrower towards the top. */
const cake = () => { const n = 7; return `<path d="M2 51h42l-1 3H3z" fill="#fff" stroke="${INK}" stroke-width="1"/>${times(n, (i) => { const y = 44.5 - i * 6.7, h = 20 - i * 1.35; return `<path d="M${23 - h} ${y}q-3 3.300 0 6.600h${2 * h}q3-3.300 0-6.600z" fill="${i % 2 ? '#f7e3a0' : CAKE}" stroke="#c79a3c" stroke-width="1.200"/>` })}<path d="M7 47l5-9-3-7 6-8-1-6 5-7M39 47l-5-9 3-7-6-8 1-6-5-7" fill="none" stroke="${PINK}" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round"/>` }

// Early May from the road: rape to the horizon, a white farm, and willows in a row. The buttons are cakes.
export default defineDesign(() => ({
  about: 'Early May from the road: yellow rape to the horizon, a white farm with a thatched roof, and willows with their branches cut off. The buttons are “spettekaka”, a tall cake that is baked on a spit.',
  band: svg(240, 72, `<rect width="240" height="72" fill="${SKY}"/><path d="M0 44h240v28H0z" fill="${RAPE}"/><path d="M0 44h240v3H0z" fill="${GREEN}"/>${farm(82, 46, 66)}${[18, 46, 176, 204, 230].map((x) => willow(x, 48)).join('')}<path d="M0 61q60-7 120 0t120 0v11H0z" fill="#e9bd12"/>${times(40, (i) => `<circle cx="${(i * 37) % 240}" cy="${52 + ((i * 11) % 18)}" r="1.500" fill="${i % 3 ? '#fff07a' : '#d6a90c'}"/>`)}`),
  paper: '#fffbea',
  pen: INK,
  accent: '#9a5a12',
  stamp: '#b5442f',
  blank: `<path d="M10 26h28l-3 6H13zM7 23l6 3M41 23l-6 3M12 22l4 4M36 22l-4 4M20 21l2 5M28 21l-2 5M24 32v12"/>`,
  north: '#b5442f',
  south: LIME,
  css: `
  ${buttons(46, 54, 8, cake)}
  & .round { color: ${INK}; } & .round .icon { width: 19px; height: 19px; }
  ${book(INK, `height: 46px; border-radius: 6px; padding: 0 20px; background: linear-gradient(#b8995a 9px, #94783f 9px 11px, #0000 0), linear-gradient(90deg, ${BEAM} 4px, #0000 4px calc(100% - 4px), ${BEAM} 0), ${LIME}; box-shadow: inset 0 -3px ${BEAM};`)}`,
}))
