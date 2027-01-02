import { defineDesign } from '@/core/types'
import { book, buttons, svg, times } from '@/ui/patterns'

const SNOW = '#fbfeff', EDGE = '#eefaff', DEEP = '#3d8fb8', INK = '#164a69', ICE = ['#a9dcee', '#93cfe6', '#b9e5f2', '#84c3de']
/** A block as it comes out of the river: clear, with a bright rim, a few cracks and air that froze on its way up. */
const block = (x: number, y: number, w: number, h: number, i: number) => `<path d="M${x + 1} ${y + 1}h${w - 2}v${h - 2}h-${w - 2}z" fill="${ICE[i % 4]}" stroke="${DEEP}" stroke-width="1.200"/><path d="M${x + 3.5} ${y + h - 4}V${y + 3.5}H${x + w - 4}" fill="none" stroke="${EDGE}" stroke-width="2"/><path d="M${x + w * 0.62} ${y + 5}l-${w * 0.14} ${h * 0.3} ${w * 0.08} ${h * 0.2}-${w * 0.1} ${h * 0.24}" fill="none" stroke="${EDGE}" stroke-width="1" opacity=".8"/>${times(3, (k) => `<circle cx="${x + w * (0.2 + 0.09 * k)}" cy="${y + h * (0.72 - 0.17 * k)}" r="${1.7 - 0.4 * k}" fill="${EDGE}" opacity=".85"/>`)}`

// The walls of the Icehotel, but the ice is everybody's: it lies on every lake and river here for half the year.
export default defineDesign(() => ({
  about: 'The walls of the Icehotel in Jukkasjärvi, which is built again every winter from blocks of ice out of the river. The buttons are ice cubes. In spring they go back to where they came from.',
  band: svg(160, 72, `<rect width="160" height="72" fill="${DEEP}"/>${block(0, 8, 58, 31, 0)}${block(58, 8, 44, 31, 1)}${block(102, 8, 58, 31, 2)}${block(-30, 39, 60, 33, 3)}${block(30, 39, 52, 33, 2)}${block(82, 39, 48, 33, 0)}${block(130, 39, 60, 33, 3)}<path d="M0 0h160v10q-10 8-20 1-9-6-18 2-10 7-22-1-10-6-19 1-11 7-22 0-9-7-19 0-10 7-20 0-11-6-20-1z" fill="${SNOW}"/>`),
  tall: 0.85,
  paper: '#f6fbfd',
  pen: INK,
  accent: '#a03c2e',
  stamp: '#3f88b0',
  blank: `<path d="M8 42V24a16 16 0 0 1 32 0v18zM18 42V28a6 6 0 0 1 12 0v14M8 32h10M30 32h10M12 15l8 6M36 15l-8 6M24 8v14"/>`,
  north: '#d8402f',
  south: SNOW,
  css: `
  ${buttons(46, 48, 2, (i) => `<path d="M4 9l6-6h33v34l-6 7H4z" fill="${ICE[i % 4]}" stroke="${DEEP}" stroke-width="1.500"/><path d="M4 9h33v35M37 9l6-6" fill="none" stroke="${EDGE}" stroke-width="2"/><circle cx="9" cy="38" r="1.600" fill="${EDGE}"/><circle cx="12" cy="34" r="1.100" fill="${EDGE}"/><path d="M3 9l7-7h34l-1 3q-6 3-11 1-6-2-10 3-5 3-9 1-5-2-7 2z" fill="${SNOW}"/>`)}
  & .round { color: ${INK}; padding-right: 5px; } & .round .icon { width: 19px; height: 19px; } & .needle { height: 25px; width: 9px; }
  ${book(INK, `height: 46px; padding: 0 22px; border: 2px solid ${DEEP}; border-radius: 5px; box-shadow: inset 0 0 0 2px ${EDGE}, 0 2px 7px #1b2a4450; background: linear-gradient(${SNOW} 7px, #0000 7px), linear-gradient(115deg, ${ICE[0]}, ${ICE[2]} 40%, ${ICE[1]} 41%, ${ICE[0]});`)}`,
}))
