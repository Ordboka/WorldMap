import { defineDesign } from '@/core/types'
import { book, buttons, svg, times } from '@/ui/patterns'

const SEA = '#2f7a96', FOAM = '#d6eef0', ROCK = '#b9705a', DARK = '#8f4f40', FOREST = '#2c5f48', INK = '#23414a', GOLD = '#e8b832', TIN = '#cfd8dc', RED = '#c23b2a', PAPER = '#fdf9ef'
/** A mountain with a cap: forest where the waves never came, and below it one old beach after the other. */
const cap = (x: number, w: number, h: number) => { const y = (k: number) => 58 - h * k, at = (k: number, s: number) => x + s * w * (0.5 - 0.3 * k); return `<path d="M${at(0, -1)} 60L${at(1, -1)} ${y(1)}H${at(1, 1)}L${at(0, 1)} 60z" fill="${ROCK}"/>${times(4, (i) => { const k = 0.14 + i * 0.22; return `<path d="M${at(k, -1).toFixed(1)} ${y(k).toFixed(1)}H${at(k, 1).toFixed(1)}" stroke="#eacbb8" stroke-width="1.600" stroke-dasharray="7 3 3 3"/>` })}<path d="M${at(1, 1)} ${y(1)}L${at(0, 1)} 60h-9L${at(1, 1) - 6} ${y(1)}z" fill="${DARK}" opacity=".45"/>${times(5, (i) => { const u = at(1, -1) + ((at(1, 1) - at(1, -1)) * (i + 0.5)) / 5; return `<path d="M${u - 5.5} ${y(1) + 1}L${u} ${y(1) - 13 - (i % 2) * 4}L${u + 5.5} ${y(1) + 1}z" fill="${FOREST}"/>` })}` }
/** A tin from the side, under pressure. */
const tin = (swell: number) => `<path d="M3 17Q23 ${17 - swell * 2} 43 17z" fill="${TIN}" stroke="${INK}" stroke-width="1.200"/><path d="M3 47Q23 ${47 + swell * 1.2} 43 47z" fill="#aab6bb" stroke="${INK}" stroke-width="1.200"/><path d="M3 16h40v32H3z" fill="${GOLD}"/><path d="M3 21.500h40v21H3z" fill="${RED}"/><path d="M3 21.500h40M3 42.500h40" stroke="#fff3cf" stroke-width="1.300"/><rect x="1.500" y="14.500" width="43" height="4" rx="2" fill="${TIN}" stroke="${INK}" stroke-width="1"/><rect x="1.500" y="45.500" width="43" height="4" rx="2" fill="${TIN}" stroke="${INK}" stroke-width="1"/><path d="M7 24v16" stroke="#fff" stroke-width="2" opacity=".35" stroke-linecap="round"/>`

// The High Coast from the sea. The buttons are tins of fermented herring, and they are not to be left in the sun.
export default defineDesign(() => ({
  about: 'The High Coast, where the land is still rising from the sea. The pale lines are old beaches. The buttons are tins of “surströmming”, fermented herring, and they bulge because it is not finished yet.',
  band: svg(240, 72, `<rect width="240" height="72" fill="#f6dcd2"/><circle cx="121" cy="22" r="9" fill="#fff6e0"/>${cap(48, 88, 36)}${cap(178, 100, 30)}${cap(112, 46, 17)}<path d="M0 57h240v15H0z" fill="${SEA}"/><path d="M0 58q5-4 10 0${times(23, () => 't10 0')}" fill="none" stroke="${FOAM}" stroke-width="2"/><path d="M6 66q5-4 10 0t10 0M86 67q5-4 10 0t10 0M150 65q5-4 10 0t10 0M206 67q5-4 10 0t10 0" fill="none" stroke="#7fbccb" stroke-width="1.600"/>`),
  paper: PAPER, blank: `<ellipse cx="24" cy="17" rx="16" ry="6"/><path d="M8 17v14q0 6 16 6t16-6V17"/><ellipse cx="24" cy="17" rx="11" ry="3.6"/>`, pen: INK, accent: '#a5432f', stamp: SEA, north: RED, south: '#ffffff',
  css: `
  ${buttons(46, 56, 5, (i) => tin([5, 8, 6, 7][i % 4]))}
  & .round { color: #fff8e6; } & .round .icon { width: 19px; height: 19px; } & .needle { height: 21px; width: 8px; }
  ${book('#fff8e6', `height: 46px; border-radius: 8px; padding: 0 20px; background: linear-gradient(${TIN} 5px, ${GOLD} 5px 10px, #0000 10px calc(100% - 10px), ${GOLD} calc(100% - 10px) calc(100% - 5px), #aab6bb 0), ${RED};`)}`,
}))
