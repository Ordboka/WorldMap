import { defineDesign } from '@/core/types'
import { book, buttons, svg, times } from '@/ui/patterns'

const LEATHER = '#a4562c', DARK = '#5a2c18', LACE = '#fbe6a8', BRASS = '#e2b04a', RAIN = '#2f6f9c', THREAD = '#f0cf94'
/** A rubber boot with a turned-down top. The icon goes on the shaft. */
const boot = (c: string) => `<path d="M8 5h24v26q3 5 10 7 5 2 4 9H8z" fill="${c}" stroke="${DARK}" stroke-width="1.400" stroke-linejoin="round"/><path d="M7 47h40v3.500q0 1.500-2 1.500H7z" fill="${DARK}"/><path d="M6.500 3h27v6h-27z" fill="#fff4d8" stroke="${DARK}" stroke-width="1.200"/><path d="M28 13v16" stroke="#ffffff" stroke-width="2" opacity=".35" stroke-linecap="round"/>`

// For a hundred years this county made the shoes of Sweden, in Kumla and in Örebro. So the cards are laced up, and in April the buttons are boots.
export default defineDesign(() => ({
  about: 'A laced shoe, from one side to the other. In the 1930s half of the shoe factories in Sweden were in this county. The buttons are rubber boots, because it is April here and it has been raining.',
  band: svg(120, 72, `<rect width="120" height="72" fill="${LEATHER}"/>${times(10, (i) => `<path d="M${(i * 37) % 120} ${(i * 23) % 72}q9 3 15-2" stroke="#8f4823" stroke-width="1.500" fill="none" opacity=".6"/>`)}<path d="M0 25h120v22H0z" fill="#6b3319"/><path d="M0 6h120M0 66h120M0 20h120M0 52h120" stroke="${THREAD}" stroke-width="1.800" stroke-dasharray="6 4"/>${times(4, (i) => `<path d="M${i * 30} 16L${i * 30 + 30} 56" stroke="${DARK}" stroke-width="7"/><path d="M${i * 30} 16L${i * 30 + 30} 56" stroke="${LACE}" stroke-width="4.500"/>`)}${times(4, (i) => `<path d="M${i * 30} 56L${i * 30 + 30} 16" stroke="${DARK}" stroke-width="7"/><path d="M${i * 30} 56L${i * 30 + 30} 16" stroke="${LACE}" stroke-width="4.500"/>`)}${times(5, (i) => [16, 56].map((y) => `<circle cx="${i * 30}" cy="${y}" r="5.500" fill="${BRASS}" stroke="${DARK}" stroke-width="1.500"/><circle cx="${i * 30}" cy="${y}" r="2" fill="${DARK}"/>`).join(''))}`),
  paper: '#fff9ec',
  pen: '#6b3319',
  accent: '#a4461a',
  stamp: RAIN,
  blank: `<path d="M10 8h13v16l14 8q5 3 4 8H10zM10 36h31M23 14h-6M23 19h-6M23 24h-6"/>`,
  north: '#e8433f',
  south: '#fff4d8',
  css: `
  ${buttons(48, 54, 6, (i) => boot(['#d9a520', '#c8402f', RAIN, '#4f8a3f'][i]))}
  & .round { color: #fff; padding: 4px 8px 8px 0; } & .round .icon { width: 17px; height: 17px; } & .needle { height: 21px; width: 8px; }
  ${book('#fff4d8', `height: 46px; border-radius: 8px; padding: 0 20px; background: ${LEATHER}; outline: 1.500px dashed ${THREAD}; outline-offset: -5px;`)}`,
}))
