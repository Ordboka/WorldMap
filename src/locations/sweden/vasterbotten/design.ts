import { defineDesign } from '@/core/types'
import { book, buttons, svg, times } from '@/ui/patterns'

const DUSK = '#4753b0', PINK = '#ffb3c1', SNOW = '#fdf3f7', GREEN = '#1f6b57', INK = '#2a2450', RED = '#e2342e', YELLOW = '#ffd23f'
/** A spruce that has been standing in the snow since November. */
const tree = (x: number, h: number) => times(3, (k) => { const top = 66 - h + k * h * 0.27, w = h * (0.15 + 0.06 * k), long = h * 0.42; return `<path d="M${x} ${top}l${w} ${long}h${-2 * w}z" fill="${GREEN}"/><path d="M${x} ${top - 1}l${w * 0.72} ${long * 0.66}-${w * 0.36}-${long * 0.12}-${w * 0.36} ${long * 0.16}-${w * 0.36}-${long * 0.16}-${w * 0.36} ${long * 0.12}z" fill="${SNOW}"/>` })
const hanger = (x: number) => `<path d="M${x} 13v9" stroke="${INK}" stroke-width="2.500"/><rect x="${x - 9}" y="21" width="18" height="14" rx="3" fill="#fff" stroke="${INK}" stroke-width="1.300"/><path d="M${x - 8.4} 30.500h16.800" stroke="${RED}" stroke-width="3"/><path d="M${x - 6} 24h5v4h-5zM${x + 1} 24h5v4h-5z" fill="${YELLOW}"/>`

// The long ropeway over the forest, in the two hours of pink that pass for a day. The four buttons are cabins on the line.
export default defineDesign(() => ({
  about: 'The ropeway that carried ore over the forest, 96 kilometres of it, in the pink light of a short winter day. The four buttons are cabins hanging on the line.',
  band: svg(200, 72, `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${DUSK}"/><stop offset=".45" stop-color="#a98bd0"/><stop offset="1" stop-color="${PINK}"/></linearGradient></defs><rect width="200" height="72" fill="url(#g)"/>${times(14, (i) => `<circle cx="${(i * 61) % 200}" cy="${4 + ((i * 17) % 40)}" r="1.100" fill="#fff"/>`)}${times(10, (i) => tree(10 + i * 20, 26 + ((i * 13) % 11)))}<path d="M0 66q25-5 50 0t50 0 50 0 50 0v6H0z" fill="${SNOW}"/><path d="M0 13h200" stroke="${INK}" stroke-width="1.800"/>${hanger(50)}${hanger(150)}`),
  paper: '#fffafc',
  pen: '#37408f',
  accent: '#a02a4c',
  stamp: GREEN,
  blank: `<ellipse cx="24" cy="30" rx="18" ry="9"/><ellipse cx="24" cy="30" rx="11" ry="5"/><path d="M14 14l2 2M24 9v4M34 14l-2 2"/>`,
  north: RED,
  south: '#9fb4ee',
  css: `
  ${buttons(48, 54, 9, () => `<path d="M-2 4h52" stroke="${INK}" stroke-width="2"/><path d="M24 4v9" stroke="${INK}" stroke-width="4"/><circle cx="19" cy="4" r="3" fill="${YELLOW}"/><circle cx="29" cy="4" r="3" fill="${YELLOW}"/><rect x="3" y="12" width="42" height="39" rx="8" fill="#fff" stroke="${INK}" stroke-width="1.800"/><path d="M4 43h40" stroke="${RED}" stroke-width="4"/><rect x="9" y="17" width="30" height="22" rx="4" fill="#ffe08a" stroke="${INK}" stroke-width="1.300"/>`)}
  & .round { color: ${INK}; padding-bottom: 5px; } & .round .icon { width: 18px; height: 18px; } & .needle { height: 20px; width: 7px; }
  ${book(INK, `height: 46px; border-radius: 8px; padding: 0 22px; background: linear-gradient(#0000 35px, ${RED} 35px 39px, #0000 39px), #fff; border: 2px solid ${INK}; box-shadow: 0 2px 7px #1b2a4450;`)}`,
}))
