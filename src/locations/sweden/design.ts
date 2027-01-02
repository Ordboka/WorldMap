import { defineDesign } from '@/core/types'
import { book, buttons, svg, times } from '@/ui/patterns'

const RED = '#9b3a2c', DARK = '#7a2a20', WHITE = '#fbf7ec', SKY = '#24456b', GREEN = '#3f7a44', YELLOW = '#f2c230'
const boards = (w: number, h: number) => `<rect width="${w}" height="${h}" fill="${RED}"/>${times(Math.round(w / 10), (i) => `<path d="M${i * 10 + 0.5} 0v${h}" stroke="${DARK}" stroke-width="1.500"/><path d="M${i * 10 + 5} 0v${h}" stroke="#a9483a" stroke-width="3"/>`)}`
/** A window with six panes, white sills, and a pot of geraniums if there is room. */
const pane = (x: number, y: number, w: number, h: number, pot = false) => `<path d="M${x} ${y}h${w}v${h}h-${w}z" fill="${WHITE}"/><path d="M${x + 4} ${y + 4}h${w - 8}v${h - 8}h-${w - 8}z" fill="${SKY}"/><path d="M${x + w / 2} ${y + 2}v${h - 4}M${x + 2} ${y + h * 0.36}h${w - 4}" stroke="${WHITE}" stroke-width="2.600"/><path d="M${x - 3} ${y + h}h${w + 6}v3.500h-${w + 6}z" fill="${WHITE}"/>${pot ? `<path d="M${x + w / 2 - 5} ${y + h - 9}h10l-1.500 8h-7z" fill="#c8693c"/><g fill="${GREEN}"><circle cx="${x + w / 2 - 4}" cy="${y + h - 12}" r="4.500"/><circle cx="${x + w / 2 + 4}" cy="${y + h - 13}" r="4.500"/></g><g fill="#e4483a"><circle cx="${x + w / 2 - 3}" cy="${y + h - 17}" r="3.200"/><circle cx="${x + w / 2 + 4}" cy="${y + h - 18}" r="3.200"/></g>` : ''}`

// A red cottage: boards, white corners, and somebody's geraniums in the window.
export default defineDesign(() => ({
  about: 'A red wooden cottage with white corners, and somebody’s geraniums in the window. The red paint began as a by-product of the copper mine in Falun. The buttons are the windows.',
  band: svg(120, 72, `${boards(120, 72)}<path d="M0 0h120v7H0zM0 66h120v6H0z" fill="${WHITE}"/><path d="M0 7h8v59H0z" fill="${WHITE}"/>${pane(26, 16, 28, 38, true)}${pane(76, 16, 28, 38, true)}`),
  tall: 0.8,
  paper: '#fbf8ef',
  pen: '#1b4f86',
  accent: '#8e3224',
  stamp: '#2d6ba3',
  blank: `<path d="M8 42V22L24 9l16 13v20zM8 42h32M20 42V29h8v13M13 27h4v5h-4zM31 27h4v5h-4z"/>`,
  north: YELLOW,
  south: WHITE,
  css: `
  ${buttons(46, 48, 0, () => `<path d="M1 1h44v42H1z" fill="${WHITE}" stroke="#c9c1ae"/><path d="M6 6h34v32H6z" fill="${SKY}"/><path d="M6 6h34v5H6z" fill="#ffffff" opacity=".13"/><path d="M0 43h46v4H0z" fill="${WHITE}" stroke="#c9c1ae"/>`)}
  & .round { color: #fff; padding-bottom: 4px; } & .round .icon { width: 20px; height: 20px; } & .needle { height: 26px; width: 9px; }
  ${book(WHITE, `height: 46px; padding: 0 22px; border: solid ${WHITE}; border-width: 3px 7px; box-shadow: 0 2px 7px #1b2a4460; background: ${svg(100, 40, boards(100, 40))} center / auto 100%;`)}`,
}))
