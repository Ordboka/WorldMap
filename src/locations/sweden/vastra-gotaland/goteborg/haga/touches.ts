import { TAU, dice, ramp } from '@/engine/ease'
import { defineTouches, lantern } from '@/engine/touches'
import type { Arrival } from '@/ui/arrivals'
import type { Kit } from '@/engine/kit'
import type * as T from 'three'

// You have been sitting inside the whale. Blue cloth, gold stars, and then he opens his mouth.
const gape: Arrival = (w, h) => {
  const half = (up: boolean) => {
    const el = document.createElement('canvas'), H = Math.ceil(h * 0.75); el.width = Math.ceil(w); el.height = H; const c = el.getContext('2d')!, lip = (x: number) => H * 0.72 + H * 0.16 * Math.sin((x / w) * Math.PI)
    if (!up) { c.translate(0, H); c.scale(1, -1) }
    const edge = (off: number) => { c.beginPath(); c.moveTo(0, 0); for (let i = 0; i <= 40; i++) c.lineTo((i / 40) * w, lip((i / 40) * w) + off); c.lineTo(w, 0); c.closePath() }
    if (up) { const n = Math.round(w / 26); for (let i = 0; i < n; i++) { const x = ((i + 0.5) / n) * w, y = lip(x), long = H * (0.07 + 0.03 * dice(i, 2)); c.fillStyle = i % 2 ? '#e9e2cf' : '#d6ccb4'; c.beginPath(); c.moveTo(x - 9, y - 4); c.lineTo(x + 9, y - 4); c.lineTo(x + 2, y + long); c.lineTo(x - 2, y + long); c.fill() } }
    edge(0); c.fillStyle = up ? '#4f5d70' : '#b9b5ac'; c.fill(); edge(-H * 0.05); const g = c.createLinearGradient(0, 0, 0, H * 0.85); g.addColorStop(0, '#1d3276'); g.addColorStop(1, '#3458b8'); c.fillStyle = g; c.fill(); c.clip()
    const S = Math.max(46, Math.min(w, h) * 0.085); for (let j = 0; j * S < H; j++) for (let i = -1; i * S < w + S; i++) { const x = (i + (j % 2 ? 0.5 : 0)) * S, y = (j + 0.4) * S, r = S * 0.17; c.fillStyle = (i + j) % 3 ? '#e8b93a' : '#ffdf7e'; c.beginPath(); for (let k = 0; k < 10; k++) { const a = (k / 10) * TAU - Math.PI / 2, q = k % 2 ? r * 0.42 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q) } c.fill() }
    if (!up) { c.fillStyle = '#b8323c'; c.beginPath(); c.moveTo(w * 0.3, 0); c.lineTo(w * 0.42, H); c.lineTo(w * 0.58, H); c.lineTo(w * 0.7, 0); c.fill() }
    return el
  }
  const top = half(true), low = half(false), H = top.height
  return { seconds: 2, noise: 'wood', draw(c, k) { const u = ramp(k, 0.14, 1), y = H * 1.02 * u * u * (3 - 2 * u) - h * 0.006 * Math.sin(ramp(k, 0, 0.14) * Math.PI); c.drawImage(low, 0, h - H + y * 0.92); c.drawImage(top, 0, -h * 0.08 - y) } }
}

/** One of those who came up through the brook, at home. */
function rat(kit: Kit, p: T.Object3D, c: string) {
  const g = kit.live(p); kit.ball(g, c, 0.1, 0, 0.1, 0, 0.11, 0.08); const h = kit.live(g, 0, 0.23, 0.02); kit.ball(h, c, 0.065, 0, 0, 0, 0.055, 0.06); const n = kit.cone(h, c, 0.04, 0.08, 0, -0.01, 0.04, 10); n.rotation.x = Math.PI / 2; kit.ball(h, '#e8a5a0', 0.014, 0, -0.01, 0.12); for (const s of [-1, 1]) { kit.ball(h, '#e0aaa0', 0.034, s * 0.05, 0.05, 0, 0.034, 0.012); kit.ball(h, '#1d1d22', 0.011, s * 0.028, 0.018, 0.055) } return { g, h }
}

export default defineTouches({
  arrival: gape,
  dusk: { sky: ['#46548c', '#ffbf8f'], seconds: 6 },
  // Under the edge, to the left: a family of rats has made itself a parlour from what falls down. It is sorted better than it was upstairs.
  under(c) {
    const { kit } = c, g = c.flank(-28, 0.3, 1.4); g.scale.setScalar(3.6); kit.ball(g, '#2c2622', 1, 0, 0.16, -0.46, 0.6, 0.5); kit.box(g, '#6f5138', 1.34, 0.06, 0.6, 0, -0.27, -0.12); kit.box(g, '#a8434a', 0.7, 0.008, 0.36, 0, -0.21, 0)
    kit.rod(g, '#8d99a3', [0.5, 0.75, -0.06], [0.5, 0.3, -0.06], 0.075); kit.rod(g, '#6d747d', [0.5, 0.33, -0.06], [0.5, 0.29, -0.06], 0.09); kit.box(g, '#4c7d62', 0.24, 0.16, 0.2, 0.5, -0.21, -0.06); kit.box(g, '#3a604c', 0.26, 0.02, 0.22, 0.5, -0.06, -0.06)
    // A tin with a lid to sit on, a matchbox for a table, a spoon for a looking-glass.
    kit.box(g, '#d9a441', 0.44, 0.1, 0.2, -0.22, -0.21, -0.04); kit.box(g, '#c8402f', 0.44, 0.16, 0.05, -0.22, -0.12, -0.15); kit.box(g, '#e9d9a8', 0.18, 0.06, 0.12, 0.13, -0.21, 0.1); kit.box(g, '#2f6fa8', 0.182, 0.03, 0.122, 0.13, -0.195, 0.1); kit.disk(g, '#ffffff', 0.025, 0.03, 0.13, -0.15, 0.1, 0.03, 12); kit.ball(g, '#cfd6da', 0.07, -0.55, 0.14, -0.06, 0.1, 0.02); kit.rod(g, '#cfd6da', [-0.55, 0.05, -0.06], [-0.55, -0.2, -0.06], 0.012)
    const a = rat(kit, g, '#7d7168'), b = rat(kit, g, '#8d8076'); a.g.position.set(-0.32, -0.12, -0.03); b.g.position.set(-0.11, -0.12, -0.03); b.g.scale.setScalar(0.9); kit.disk(a.h, '#23232b', 0.06, 0.01, 0, 0.05, 0, 0.06, 16); kit.disk(a.h, '#23232b', 0.036, 0.07, 0, 0.05, 0, 0.036, 16); const news = kit.live(b.g, 0, 0.12, 0.11); kit.box(news, '#f3efe2', 0.16, 0.12, 0.006); for (let i = 0; i < 4; i++) kit.box(news, '#6a6a6a', 0.13, 0.006, 0.008, 0, 0.02 + i * 0.022, 0)
    const bag = kit.live(g, 0.5, 0, -0.06); kit.ball(bag, '#f3f0e6', 0.05, 0, 0.05, 0, 0.055); kit.cone(bag, '#f3f0e6', 0.022, 0.035, 0, 0.095, 0, 8); lantern(c, kit.live(g), -0.02, 0.33, 0.06, { color: '#ffcf8a', size: 1.5, strength: 0.75 })
    c.every((t) => { const k = t % 7, f = Math.min(1, k / 0.55); bag.visible = k < 0.55; bag.position.y = 0.34 - 0.38 * f * f; const look = Math.max(0, Math.sin(Math.min(1, k / 2.2) * Math.PI)); a.h.rotation.y = 0.9 * look; b.h.rotation.y = 0.7 * Math.max(0, Math.sin(Math.min(1, Math.max(0, k - 0.3) / 2) * Math.PI)); b.h.rotation.x = 0.25 * (1 - look); a.g.scale.y = 1 + 0.02 * Math.sin(t * 2.2); news.rotation.x = -0.3 + 0.03 * Math.sin(t * 1.3) })
  },
})
