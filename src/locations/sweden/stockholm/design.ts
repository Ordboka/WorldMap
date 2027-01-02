import { defineDesign } from '@/core/types'
import { book, buttons, svg, times } from '@/ui/patterns'

const LAND = '#f2d98c', INK = '#23405a', RED = '#cf3a2c', GREEN = '#3f8a5a', DEEP = '#e6f3f6', SHOAL = '#a9d5e6'
/** An island on the chart: a coast of its own, with shallow water around it. */
const isle = (x: number, y: number, r: number, i: number) => {
  const pts = (k: number) => `M${times(11, (n) => { const a = (n / 11) * Math.PI * 2, d = (r + k) * (0.72 + 0.28 * Math.sin(n * 2.3 + i * 1.7)) + k * 0.4; return `${n ? 'L' : ''}${(x + Math.cos(a) * d * 1.5).toFixed(1)} ${(y + Math.sin(a) * d).toFixed(1)}` })}z`
  return `<path d="${pts(5)}" fill="${SHOAL}" stroke="#6fb0cb" stroke-width=".8" stroke-linejoin="round"/><path d="${pts(0)}" fill="${LAND}" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round"/>`
}
const ISLES = [[34, 20, 13], [62, 50, 9], [104, 14, 7], [128, 46, 15], [172, 22, 10], [196, 54, 7], [238, 26, 15], [268, 56, 8], [84, 32, 3], [98, 58, 3.5], [152, 12, 2.5], [160, 60, 3], [205, 14, 3], [214, 38, 3], [282, 16, 3.5], [14, 52, 4], [180, 42, 2.5], [48, 36, 2]]

// A sea chart: yellow land, blue where it is shallow, and the way the boat goes between them.
export default defineDesign(() => ({
  about: 'A sea chart of the archipelago. The land is yellow, the shallow water is blue, the numbers are the depth, and the dotted line is the way the boat goes. The buttons are lifebuoys.',
  band: svg(300, 72, `<rect width="300" height="72" fill="${DEEP}"/><path d="M0 36H300M75 0V72M225 0V72" stroke="#9fc3d1" stroke-width=".8"/>${ISLES.map(([x, y, r], i) => isle(x, y, r, i)).join('')}<path d="M0 38C22 38 26 40 44 40S82 48 90 40 84 24 124 24 150 28 154 40 168 66 182 66 212 62 212 50 232 48 250 46 270 38 300 38" fill="none" stroke="#b0307e" stroke-width="2" stroke-dasharray="7 4"/><g font-family="Georgia, serif" font-style="italic" font-size="8" fill="${INK}" text-anchor="middle">${[[8, 26, 14], [80, 12, 31], [92, 70, 27], [146, 30, 8], [140, 70, 19], [192, 34, 42], [222, 60, 23], [262, 32, 36], [294, 58, 12], [290, 30, 55], [30, 66, 9]].map(([x, y, n]) => `<text x="${x}" y="${y}">${n}</text>`).join('')}</g><path d="M74 30l3 -9 3 9zM166 50l3 -9 3 9z" fill="${GREEN}" stroke="${INK}" stroke-width=".8"/><path d="M116 32v-8h5v8zM246 60v-8h5v8z" fill="${RED}" stroke="${INK}" stroke-width=".8"/><path d="M0 1.500H300M0 70.500H300" stroke="${INK}" stroke-width="3"/><path d="M0 1.500H300M0 70.500H300" stroke="#fff" stroke-width="1.600" stroke-dasharray="15 15"/>`),
  paper: 'linear-gradient(#fdfbf2, #f0f7f9)',
  pen: '#1d4668',
  accent: '#a8301f',
  stamp: '#2f7fa3',
  blank: `<path d="M6 24h36l-6 12H12zM24 24V8M24 10l10 5-10 5M4 41q5-3 10 0t10 0 10 0 10 0"/>`,
  north: '#ff6a4d',
  south: '#fff',
  css: `
  ${buttons(48, 48, 0, () => `<circle cx="24" cy="24" r="17" fill="#1d4668"/><circle cx="24" cy="24" r="19" fill="none" stroke="#fff" stroke-width="8"/>${times(4, (i) => `<path d="M17.500 5.800A19 19 0 0 1 30.500 5.800" transform="rotate(${45 + i * 90} 24 24)" fill="none" stroke="${RED}" stroke-width="8"/>`)}<circle cx="24" cy="24" r="23" fill="none" stroke="#23405a" stroke-opacity=".45" stroke-width="1"/><circle cx="24" cy="24" r="15" fill="none" stroke="#0b2236" stroke-opacity=".5" stroke-width="1.200"/>`)}
  & .round .icon { width: 17px; height: 17px; } & .needle { height: 25px; width: 9px; }
  ${book('#fff', `height: 46px; border-radius: 6px 22px 22px 6px; padding: 0 22px 0 18px; background: linear-gradient(#0000 calc(100% - 9px), ${RED} 0), linear-gradient(#fff 5px, #0000 0), #1d4668; box-shadow: 0 0 0 1.500px #fff;`)}`,
}))
