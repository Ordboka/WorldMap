import { defineDesign } from '@/core/types'
import { book, buttons, svg, times } from '@/ui/patterns'

const INK = '#25473a', LEAF = ['#8fc857', '#a7d468', '#7ab54c'], GRANITE = '#b9aaa2'
/** A low island with oaks on it, sitting in the water at (x, 56). */
const isle = (x: number, w: number, i: number) => `<g transform="translate(${x} 56)"><ellipse cx="0" cy="0" rx="${w}" ry="7" fill="${GRANITE}"/><ellipse cx="0" cy="-3" rx="${w * 0.88}" ry="6" fill="${LEAF[i % 3]}"/>${times(Math.round(w / 6), (k) => { const u = (k - (Math.round(w / 6) - 1) / 2) * 10, h = 12 + ((k * 7 + i * 3) % 5) * 2; return `<path d="M${u} -4v-${h}" stroke="#6d5846" stroke-width="2"/><circle cx="${u - 4}" cy="${-h - 3}" r="6" fill="${LEAF[(k + i) % 3]}"/><circle cx="${u + 4}" cy="${-h - 4}" r="6.500" fill="${LEAF[(k + i + 1) % 3]}"/><circle cx="${u}" cy="${-h - 9}" r="6" fill="${LEAF[(k + i + 2) % 3]}"/>` })}</g>`
const sail = (x: number, s: number) => `<g transform="translate(${x} 60) scale(${s})"><path d="M-9 0h19l-4 5H-6z" fill="#fff" stroke="${INK}" stroke-width="1"/><path d="M0-1v-27" stroke="${INK}" stroke-width="1.400"/><path d="M-1.500-3v-23L-10-3zM1.500-4v-20L9-4z" fill="#fff" stroke="${INK}" stroke-width=".8"/></g>`
/** A wood anemone: six petals, and room for the icon in the middle. */
const anemone = (i: number) => `<path d="M7 40q-4 6 2 9 6 0 8-6M39 40q4 6-2 9-6 0-8-6" fill="#6fae4a" stroke="${INK}" stroke-width=".9"/><g transform="translate(23 26) rotate(${i * 13})">${times(6, (k) => `<ellipse cx="0" cy="-12.500" rx="9" ry="11" transform="rotate(${k * 60})" fill="${k % 2 ? '#ffffff' : '#f6eff6'}" stroke="#8a9a90" stroke-width=".9"/>`)}${times(14, (k) => `<circle cx="${(15 * Math.sin(k * 0.449)).toFixed(1)}" cy="${(-15 * Math.cos(k * 0.449)).toFixed(1)}" r="1.300" fill="#f2c62f"/>`)}<circle r="13.500" fill="#fffef4"/></g>`

// A morning in May in the archipelago: green islands, white sails, a red cottage, and the white flowers of the beech wood for buttons.
export default defineDesign(() => ({
  about: 'A May morning in the archipelago: green islands with oaks, white sails and a red cottage. The buttons are wood anemones, the small white flowers that cover the forest floor in spring.',
  band: svg(260, 72, `<rect width="260" height="72" fill="#cdeaf4"/><path d="M0 46q32-9 65 0t65 0 65 0 65 0v26H0z" fill="#a9d7c4"/><rect y="54" width="260" height="18" fill="#3f9ab8"/>${isle(46, 34, 0)}${isle(178, 42, 1)}<path d="M36 51V40l8-6 8 6v11z" fill="#a5392b"/><path d="M34 41l10-8 10 8" fill="none" stroke="#fff" stroke-width="1.800"/><rect x="41" y="43" width="6" height="8" fill="#fff"/>${sail(108, 1.05)}${sail(243, 0.8)}<path d="M0 66q6.500-4 13 0t13 0 13 0 13 0 13 0 13 0 13 0 13 0 13 0 13 0 13 0 13 0 13 0 13 0 13 0 13 0 13 0 13 0 13 0 13 0" fill="none" stroke="#c9ecf0" stroke-width="1.800"/>`),
  paper: '#fbfdf2',
  pen: INK,
  accent: '#a5392b',
  stamp: '#2f7f9c',
  blank: `<path d="M5 32q2-6 10-6h20q8 0 8 6-2 5-10 5H14q-8 0-9-5zM18 26v-8h10v8M23 18V9h5M4 43q5-3 10 0t10 0 10 0 10 0"/>`,
  north: '#d2503c',
  south: '#ffffff',
  css: `
  ${buttons(46, 52, 7, anemone)}
  & .round { color: ${INK}; } & .round .icon { width: 20px; height: 20px; }
  ${book(INK, `height: 46px; border-radius: 23px; padding: 0 20px; background: #dff0b8; border: 3px solid #5f9a45; box-shadow: inset 0 -4px #bfdc88;`)}`,
}))
