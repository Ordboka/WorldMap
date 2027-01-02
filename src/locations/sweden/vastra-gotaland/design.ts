import { defineDesign } from '@/core/types'
import { book, buttons, svg, times } from '@/ui/patterns'

const RED = '#9f3527', DARK = '#7f281d', WHITE = '#fdf9ef', ROCK = '#e3ab98', SHADE = '#c98d7c', PALE = '#f1c8b7', SEA = '#2b7ea6', NIGHT = '#1f4358'
/** A boathouse, gable to the water, on its own four legs. */
const hut = (x: number, w: number, top: number, wall: string, seam: string, door: string) => { const m = x + w / 2, eave = top + w * 0.36; return `<path d="M${x + 3} 48v12M${x + w - 3} 48v12M${m} 48v12" stroke="#6b5240" stroke-width="3"/><path d="M${x} 50V${eave}L${m} ${top}L${x + w} ${eave}V50z" fill="${wall}"/><path d="${times(Math.floor(w / 5) - 1, (i) => `M${x + 5 + i * 5} ${eave}V50`)}" stroke="${seam}" stroke-width="1"/><path d="M${x - 2} ${eave + 1.5}L${m} ${top}L${x + w + 2} ${eave + 1.5}" fill="none" stroke="${WHITE}" stroke-width="3.500" stroke-linejoin="round"/><path d="M${x + 1.5} ${eave + 1}V50M${x + w - 1.5} ${eave + 1}V50" stroke="${WHITE}" stroke-width="2.500"/><path d="M${m - 6} 50V33h12v17z" fill="${door}" stroke="${WHITE}" stroke-width="2"/><path d="M${m - 3} ${eave - 5}h6v6h-6z" fill="${NIGHT}" stroke="${WHITE}" stroke-width="1.500"/>` }

// Smögen, more or less: red boathouses in a row, bare pink rock behind them, and the water right under the floor.
export default defineDesign(() => ({
  about: 'Red boathouses in a row on the pier in Smögen, with bare pink rock behind them and the water right under the floor. The buttons are boathouses too.',
  band: svg(240, 72, `<rect width="240" height="72" fill="#bfe0ea"/><path d="M0 34q22-20 48-14t44-8q30-10 52 8t42-4q28-14 54 18v34H0z" fill="${ROCK}"/><path d="M48 20l-9 22M92 12l7 24M144 20l-6 20M186 16l10 24" stroke="${SHADE}" stroke-width="2" stroke-linecap="round"/><path d="M14 27q14-8 28-6M102 12q18-3 30 6M192 15q16-4 28 6" fill="none" stroke="${PALE}" stroke-width="3" stroke-linecap="round"/><path d="M0 58h240v14H0z" fill="${SEA}"/>${hut(8, 38, 9, RED, DARK, '#2f6b52')}${hut(48, 32, 14, '#e7b84a', '#cc9a30', '#2c5f8a')}${hut(82, 40, 7, RED, DARK, '#2c5f8a')}${hut(126, 34, 13, WHITE, '#e0d8c6', RED)}${hut(162, 38, 9, RED, DARK, '#e7b84a')}${hut(202, 32, 14, RED, DARK, '#2f6b52')}<path d="M0 50h240v4H0z" fill="#b08a62"/><path d="M0 63q10-4 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0" fill="none" stroke="#8fd0de" stroke-width="1.800"/>`),
  paper: '#fdf7f0',
  pen: '#1f5474',
  accent: '#a33a2a',
  stamp: '#b4532f',
  blank: `<path d="M8 34q8-22 16-22t16 22zM24 12v22M16 18l2 16M32 18l-2 16M12 34v6h24v-6"/>`,
  north: '#e7b84a',
  south: WHITE,
  css: `
  ${buttons(48, 52, 0, () => `<path d="M5 20L24 5l19 15v29H5z" fill="${RED}"/><path d="${times(6, (i) => `M${10 + i * 5.5} 19V48`)}" stroke="${DARK}"/><path d="M2 22L24 4l22 18" fill="none" stroke="${WHITE}" stroke-width="4" stroke-linejoin="round"/><path d="M6 22v27M42 22v27" stroke="${WHITE}" stroke-width="3"/><path d="M11 21h26v25H11z" fill="${NIGHT}" stroke="${WHITE}" stroke-width="2"/><path d="M1 48h46v3.5H1z" fill="#b08a62"/>`)}
  & .round { color: #fff; padding-top: 14px; } & .round .icon { width: 18px; height: 18px; } & .needle { height: 22px; width: 8px; }
  ${book(WHITE, `height: 46px; padding: 0 20px; border: solid ${WHITE}; border-width: 3px 5px; box-shadow: 0 4px 0 #b08a62, 0 6px 8px #1b2a4460; background: repeating-linear-gradient(90deg, ${RED} 0 9px, ${DARK} 9px 10.5px);`)}`,
}))
