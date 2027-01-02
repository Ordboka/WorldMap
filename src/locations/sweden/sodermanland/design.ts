import { defineDesign } from '@/core/types'
import { book, buttons, svg, times } from '@/ui/patterns'

const INK = '#4b2a22', BRICK = '#b35a3c', COPPER = '#5f8a7c', LILAC = '#b79be0', CREAM = '#fdf6e6', MANE = '#a85a26', FUR = '#e6b878'
/** A round brick tower with a copper dome, w wide. */
const tower = (x: number, w: number, h: number) => `<path d="M${x - w} 56V${56 - h}h${2 * w}V56z" fill="${BRICK}" stroke="${INK}" stroke-width="1"/><path d="M${x - w - 1.5} ${56 - h}q0-${w * 1.1} ${w * 0.9}-${w * 1.25}l.6-4h${w * 0.2}l.6 4q${w * 0.9} ${w * 0.2} ${w * 0.9} ${w * 1.25}z" fill="${COPPER}" stroke="${INK}" stroke-width="1"/>${times(Math.floor(h / 9), (i) => `<path d="M${x - w * 0.5} ${60 - h + i * 9}v4M${x + w * 0.5} ${60 - h + i * 9}v4" stroke="#fff3d8" stroke-width="2.200"/>`)}`
const bush = (x: number, y: number, s: number) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 4q9 5 18 0v4H-9z" fill="#5f9450"/>${[[-7, 0], [0, -2], [7, 0], [-3.5, -7], [3.5, -7], [0, -12]].map(([a, b], i) => `<circle cx="${a}" cy="${b}" r="4.600" fill="${i % 2 ? LILAC : '#9c7fd0'}"/>`).join('')}</g>`
/** Leo from the front: eyes too close together, teeth of a man, and a tongue that has nowhere to go. */
const leo = () => `${times(12, (i) => `<circle cx="${(23 + 15.5 * Math.cos(i * 0.5236)).toFixed(1)}" cy="${(27 + 17.5 * Math.sin(i * 0.5236)).toFixed(1)}" r="6.500" fill="${i % 2 ? MANE : '#8f4a20'}" stroke="${INK}" stroke-width=".8"/>`)}<ellipse cx="23" cy="27" rx="15.500" ry="18" fill="${FUR}"/><circle cx="19.500" cy="16" r="3.600" fill="#fff" stroke="${INK}" stroke-width=".8"/><circle cx="27" cy="16" r="3.600" fill="#fff" stroke="${INK}" stroke-width=".8"/><circle cx="20.700" cy="16.500" r="1.500" fill="${INK}"/><circle cx="25.800" cy="16.500" r="1.500" fill="${INK}"/><circle cx="23" cy="29" r="11.500" fill="#f8dfb0"/><path d="M18 41h10v3q-5 2-10 0z" fill="#fff" stroke="${INK}" stroke-width=".7"/><path d="M21.300 41v3.600M24.700 41v3.600" stroke="${INK}" stroke-width=".6"/><path d="M24 44h5v5q-2.500 3-5 0z" fill="#e0483a"/>`

// A lilac evening at Gripsholm. The buttons are the lion, who has seen people but was not seen by the man who stuffed him.
export default defineDesign(() => ({
  about: 'Gripsholm Castle on an evening when the lilacs are out. The buttons are its stuffed lion. People say that whoever stuffed him had never seen one, and once you have met him it is easy to believe.',
  band: svg(240, 72, `<rect width="240" height="72" fill="#cfc6f0"/><path d="M0 34h240v38H0z" fill="#f7e3d0"/><path d="M0 50h240v22H0z" fill="#6fa9c4"/><path d="M76 58V30h88v28z" fill="#c26a48" stroke="${INK}" stroke-width="1"/>${times(9, (i) => `<path d="M${84 + i * 9} 36v5M${84 + i * 9} 46v5" stroke="#fff3d8" stroke-width="2.400"/>`)}${tower(70, 13, 30)}${tower(170, 13, 30)}${tower(104, 10, 38)}<path d="M0 56q60-6 120 0t120 0v16H0z" fill="#8cc05a"/>${[14, 40, 206, 230].map((x, i) => bush(x, 57, i % 2 ? 0.9 : 1.1)).join('')}${times(34, (i) => `<circle cx="${(i * 43) % 240}" cy="${61 + ((i * 7) % 10)}" r="1.400" fill="#fff"/>`)}`),
  paper: '#fdf8f2',
  pen: INK,
  accent: '#7a4fae',
  stamp: '#a5432c',
  blank: `<path d="M8 40V14q0-6 4-6t4 6v26M32 40V14q0-6 4-6t4 6v26M16 18h16M16 40h16V24a8 8 0 0 0-16 0M24 16v24M18 30h12"/>`,
  north: '#a5432c',
  south: CREAM,
  css: `
  ${buttons(46, 54, 12, leo)}
  & .round { color: ${INK}; } & .round .icon { width: 19px; height: 19px; }
  ${book(INK, `height: 46px; border-radius: 6px; padding: 0 20px; background: linear-gradient(${COPPER} 8px, #41665a 8px 10px, #0000 0), #f0cdb4; border: 2px solid ${BRICK}; box-shadow: inset 0 -4px #d99a78;`)}`,
}))
