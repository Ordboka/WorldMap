// The ships of Norway and Sweden as they look in the harbours: the shape, the colours and the name on the side. Bow to +x, the sea at y 0.
import * as T from 'three'
import type { Kit } from '@/engine/kit'
import { words } from './letters'

type P = T.Object3D
type P2 = [number, number]
const WHITE = '#f8f9f7', DARK = '#262d37', GREY = '#767d84', STEEL = '#dfe6ea', BOAT = '#f08a24'
export const tag = (g: P, name: string) => { g.name ||= 'vehicle ' + name }

/** The side of a ship between two heights. `plan` gives its outline from above at a height, so a bow can lean forward and widen as it rises, which a flat area with a height cannot. */
function skin(kit: Kit, p: P, color: string, plan: (y: number) => P2[], low: number, high: number, lid = true) {
  const a = plan(low), b = plan(high), n = a.length, v: number[] = [], put = (...q: [P2, number][]) => { for (const [[x, z], y] of q) v.push(x, y, z) }
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; put([a[i], low], [b[i], high], [b[j], high], [a[i], low], [b[j], high], [a[j], low]) }
  if (lid) for (let i = 1; i < n - 1; i++) put([b[0], high], [b[i + 1], high], [b[i], high])
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array((v.length / 3) * 2), 2)); g.computeVertexNormals()
  return kit.mesh(p, g, color)
}
const mirrored = (half: P2[]): P2[] => [...half, ...half.filter(([, z]) => z).reverse().map(([x, z]): P2 => [x, -z])]

/** A text on both sides: how high the letters are, and where. */
type Name = { say: string; ink: string; on?: string; x: number; y: number; high: number; most?: number; font?: string }
type Side = [color: string, shape: P2[]]
export type Liner = {
  /** At the water, and above it. */ low: string; hull: string
  /** How high the colour of the hull goes, and how high the side of the ship is. */ line?: number; top?: number
  /** A band along the whole side, from a height to a height. */ bands?: [from: number, to: number, color: string][]
  /** Half the width. */ wide?: number; rake?: number
  /** From stern to front, for every deck. */ decks: [from: number, to: number][]
  /** One dark strip instead of windows, for these decks. */ strips?: number[]
  names: Name[]; art?: Side[]; funnel: { at: number; long: number; high: number; color: string; top?: string; band?: string; name?: Name; lean?: number }
  /** How many on a side, on which deck, from where. */ boats?: [n: number, deck: number, from: number]
  bridge: number; boat?: string; ports?: boolean; crane?: boolean; mast?: number
}
const SERIF = '700 46px Georgia, "Times New Roman", serif', ITALIC = 'italic 700 46px Helvetica, Arial, sans-serif'
const colorLine = { low: '#8b2f2c', hull: '#1b2c56', line: 0.17, strips: [], boat: '#f2b632', names: [{ say: 'Color Line', ink: '#ffffff', x: -0.56, y: 0.1, high: 0.1 }] }
/** What each ship looked like on the newest photos that were found. Where they are is in VEHICLES.md. */
export const LINERS = {
  /** The coastal route: black below, a broad red band with the name of the ship, white above. */
  hurtigruten: {
    low: '#7e2a28', hull: '#1b1c22', line: 0.16, top: 0.235, bands: [[0.155, 0.237, '#cf2230']], wide: 0.185, ports: true, crane: true,
    decks: [[-0.95, 0.5], [-0.9, 0.46], [-0.82, 0.4], [-0.6, 0.34]], boats: [3, 2, -0.6], bridge: 0.26, mast: 0.1,
    names: [{ say: 'NORDLYS', ink: '#ffffff', on: '#cf2230', x: 0.3, y: 0.196, high: 0.062 }, { say: 'HURTIGRUTEN', ink: '#ffffff', on: '#1b1c22', x: -0.58, y: 0.1, high: 0.068 }],
    funnel: { at: -0.36, long: 0.22, high: 0.2, color: '#cf2230', top: '#1b1c22', band: '#ffffff' },
  },
  /** The other company on the same route: the blue climbs towards the stern, along a line of gold. */
  havila: {
    low: '#16203f', hull: '#1e2b52', line: 0.15, top: 0.235, bands: [[0.148, 0.162, '#c9a45a']], wide: 0.19, strips: [3],
    decks: [[-0.96, 0.56], [-0.94, 0.52], [-0.9, 0.47], [-0.72, 0.4]], boats: [2, 1, -0.3], bridge: 0.34, mast: 0.18,
    art: [['#c9a45a', [[0.5, 0.148], [0.5, 0.162], [0.2, 0.17], [-0.2, 0.2], [-0.55, 0.285], [-0.8, 0.395], [-0.935, 0.47], [-0.935, 0.148]]], ['#1e2b52', [[0.5, 0.14], [0.5, 0.15], [0.2, 0.157], [-0.2, 0.186], [-0.55, 0.27], [-0.8, 0.378], [-0.935, 0.452], [-0.935, 0.14]]]],
    names: [{ say: 'HAVILA KYSTRUTEN', ink: '#d8b56a', x: -0.44, y: 0.15, high: 0.07 }, { say: 'HAVILA CAPELLA', ink: '#d8b56a', x: 0.5, y: 0.112, high: 0.036, most: 0.24 }],
    funnel: { at: -0.5, long: 0.2, high: 0.14, color: '#f8f9f7', top: '#1e2b52', band: '#c9a45a' },
  },
  /** Oslo to Kiel: three city blocks long, with yellow boats and a shopping street inside. */
  fantasy: {
    ...colorLine, top: 0.2, wide: 0.165, decks: [[-0.97, 0.62], [-0.97, 0.58], [-0.96, 0.54], [-0.94, 0.49], [-0.9, 0.44], [-0.5, 0.38]], strips: [0], boats: [6, 1, -0.66], bridge: 0.34, mast: 0.2,
    names: [...colorLine.names, { say: 'COLOR FANTASY', ink: '#ffffff', x: 0.42, y: 0.135, high: 0.036 }],
    funnel: { at: -0.66, long: 0.26, high: 0.13, color: '#f8f9f7', top: '#1b2c56', name: { say: 'C', ink: '#1b2c56', x: 0, y: 0.06, high: 0.07, font: '900 52px Helvetica, Arial, sans-serif' } },
  },
  /** To Denmark from Kristiansand and Larvik. */
  superspeed: {
    ...colorLine, top: 0.24, wide: 0.13, rake: 0.14, decks: [[-0.94, 0.5], [-0.86, 0.46], [-0.5, 0.36]], strips: [1], boats: [2, 0, -0.2], bridge: 0.3, mast: 0.2,
    names: [...colorLine.names, { say: 'SUPERSPEED', ink: '#ffffff', x: 0.25, y: 0.1, high: 0.06, font: ITALIC }],
    funnel: { at: -0.62, long: 0.2, high: 0.13, color: '#f8f9f7', top: '#1b2c56', name: { say: 'C', ink: '#1b2c56', x: 0, y: 0.06, high: 0.07, font: '900 52px Helvetica, Arial, sans-serif' } },
  },
  /** Stavanger and Bergen to Denmark: red, with the address of the company on the side. */
  fjordline: {
    low: '#23262d', hull: '#c01f37', line: 0.2, top: 0.24, wide: 0.15, decks: [[-0.96, 0.58], [-0.95, 0.54], [-0.9, 0.48], [-0.6, 0.4]], strips: [1], boats: [3, 2, -0.3], bridge: 0.34, mast: 0.2,
    names: [{ say: 'fjordline.com', ink: '#ffffff', x: -0.52, y: 0.12, high: 0.085 }, { say: 'STAVANGERFJORD', ink: '#ffffff', x: 0.5, y: 0.15, high: 0.034 }],
    funnel: { at: -0.6, long: 0.24, high: 0.15, color: '#f8f9f7', top: '#3a3f47', name: { say: 'F', ink: '#ffffff', on: '#c01f37', x: 0, y: 0.07, high: 0.08, font: 'italic 900 50px Helvetica, Arial, sans-serif' } },
  },
  /** Göteborg to Denmark and Germany, Karlskrona to Poland. */
  stena: {
    low: '#1d4f9c', hull: '#f8f9f7', line: 0.24, top: 0.24, bands: [[0.02, 0.05, '#1d4f9c']], wide: 0.15, decks: [[-0.97, 0.58], [-0.96, 0.54], [-0.92, 0.48], [-0.6, 0.4]], strips: [1], boats: [3, 2, -0.3], bridge: 0.34, mast: 0.2,
    names: [{ say: 'Stena Line', ink: '#1b4a98', x: -0.36, y: 0.148, high: 0.13 }, { say: 'Connecting Europe for a sustainable future', ink: '#1b4a98', x: 0.34, y: 0.11, high: 0.03, most: 0.5 }],
    art: [['#3fa34d', [[0.02, 0.17], [0.1, 0.225], [0.3, 0.2], [0.42, 0.14], [0.24, 0.17], [0.12, 0.178]]]],
    funnel: { at: -0.6, long: 0.24, high: 0.18, color: '#d8242f', top: '#1d4f9c', band: '#ffffff', name: { say: 'S', ink: '#ffffff', on: '#d8242f', x: 0, y: 0.055, high: 0.075, font: '900 54px Helvetica, Arial, sans-serif' } },
  },
  /** Nynäshamn and Oskarshamn to Visby. */
  gotland: {
    low: '#a3232f', hull: '#f8f9f7', line: 0.24, top: 0.25, bands: [[0.0, 0.03, '#a3232f']], wide: 0.13, rake: 0.13, decks: [[-0.72, 0.52], [-0.68, 0.47], [-0.5, 0.36]], strips: [1], boats: [2, 1, -0.1], bridge: 0.28, mast: 0.14,
    names: [{ say: 'Destination', ink: '#4a4448', x: -0.3, y: 0.175, high: 0.064, font: SERIF, most: 0.3 }, { say: 'Gotland', ink: '#4a4448', x: -0.33, y: 0.11, high: 0.064, font: SERIF }, { say: 'GOTLAND', ink: '#4a4448', x: 0.62, y: 0.19, high: 0.03 }],
    art: [['#a3232f', [[-0.1, 0.21], [-0.055, 0.21], [-0.08, 0.15], [-0.125, 0.15]]], ['#4a4448', [[-0.125, 0.14], [-0.08, 0.14], [-0.055, 0.08], [-0.1, 0.08]]]],
    funnel: { at: -0.42, long: 0.3, high: 0.16, color: '#a3232f', top: '#33292c', lean: 0.11, name: { say: 'G', ink: '#ffffff', x: 0, y: 0.065, high: 0.09, font: SERIF } },
  },
  /** Ystad to Rønne. */
  bornholm: {
    low: '#27507c', hull: '#eef1f2', line: 0.24, top: 0.24, bands: [[0.0, 0.03, '#27507c']], wide: 0.155, decks: [[-0.95, 0.58], [-0.93, 0.54], [-0.7, 0.46]], strips: [1], boats: [2, 1, -0.2], bridge: 0.38, mast: 0.26,
    names: [{ say: 'BORNHOLMSLINJEN', ink: '#20395c', x: -0.34, y: 0.13, high: 0.085 }, { say: 'HAMMERSHUS', ink: '#20395c', x: 0.58, y: 0.17, high: 0.03 }],
    funnel: { at: -0.56, long: 0.24, high: 0.13, color: '#eef1f2', top: '#b8322c', band: '#20395c' },
  },
  /** Stockholm to Åland and Finland: red, with a wave along the side. */
  viking: {
    low: '#7e1a22', hull: '#c4202e', line: 0.21, top: 0.24, wide: 0.15, decks: [[-0.97, 0.6], [-0.96, 0.56], [-0.94, 0.5], [-0.86, 0.45], [-0.4, 0.38]], strips: [2], boats: [3, 1, -0.3], bridge: 0.34, mast: 0.2,
    names: [{ say: 'VIKING LINE', ink: '#ffffff', x: -0.56, y: 0.12, high: 0.085 }], art: [['#ffffff', [[-0.16, 0.1], [0.0, 0.16], [0.12, 0.13], [0.26, 0.09], [0.4, 0.125], [0.49, 0.18], [0.38, 0.145], [0.26, 0.115], [0.13, 0.155], [0.0, 0.19], [-0.12, 0.15]]]],
    funnel: { at: -0.55, long: 0.26, high: 0.14, color: '#c4202e', top: '#3a2226' },
  },
} satisfies Record<string, Liner>

/** A big ship, `len` long. */
export function liner(kit: Kit, g: P, name: keyof typeof LINERS | Liner, len: number) {
  const c: Liner = typeof name === 'string' ? LINERS[name] : name; if (typeof name === 'string') tag(g, name)
  const o = kit.group(g), b = c.wide ?? 0.16, top = c.top ?? 0.22, line = c.line ?? top, rake = c.rake ?? 0.1; o.scale.setScalar(len / 2)
  const plan = (k: number, out = 0) => (y: number): P2[] => { const r = Math.max(0, y) / top, w = b * k + out; return mirrored([[1 - rake + rake * r + out, 0], [0.84, w * (0.4 + 0.16 * r)], [0.7, w * (0.72 + 0.13 * r)], [0.5, w], [-0.94, w], [-1 - out, w * 0.93]]) }
  skin(kit, o, c.low, plan(0.97), -0.07, 0.022); skin(kit, o, c.hull, plan(1), 0.02, line); if (line < top) skin(kit, o, WHITE, plan(1), line, top)
  for (const [from, to, color] of c.bands ?? []) skin(kit, o, color, plan(1, 0.003), from, to, to >= top)
  kit.area(o, '#8d9aa0', plan(0.94)(top).map(([x, z]) => [x * 0.985, z]), { y: top, h: 0.006, soft: false })
  ;(c.art ?? []).forEach(([color, shape], i) => { for (const s of [-1, 1]) kit.cut(o, color, shape, 0.01, 0, 0, s * (b + i * 0.002)) })
  const high = 0.075; let y = top
  c.decks.forEach(([from, to], i) => {
    const w = 2 * (b - 0.006 - Math.max(0, i - 1) * 0.012), slope = 0.028; kit.cut(o, WHITE, [[from, y], [to, y], [to - slope, y + high], [from, y + high]], w); kit.box(o, '#d5dade', to - from - slope + 0.006, 0.012, w + 0.014, (from + to - slope) / 2 - 0.003, y + high - 0.006, 0)
    if (c.strips?.includes(i)) kit.box(o, DARK, to - from - 0.09, 0.034, w + 0.008, (from + to) / 2 - 0.02, y + 0.024, 0)
    else { const n = Math.floor((to - from - 0.12) / 0.062); for (let k = 0; k < n; k++) kit.box(o, (k * 7 + i * 3) % 5 ? kit.window : kit.windowOff, 0.036, 0.032, w + 0.008, from + 0.07 + k * 0.062, y + 0.025, 0) }
    kit.box(o, i ? kit.window : DARK, 0.01, 0.032, w * 0.86, to - 0.014, y + 0.022, 0); y += high
  })
  // The bridge looks out over the sides, so they can see the quay.
  kit.box(o, WHITE, 0.15, 0.078, b * 2 + 0.05, c.bridge, y, 0); kit.box(o, DARK, 0.162, 0.034, b * 2 + 0.062, c.bridge, y + 0.03, 0); kit.box(o, WHITE, 0.172, 0.01, b * 2 + 0.072, c.bridge, y + 0.074, 0)
  const m = c.mast ?? 0.15; kit.rod(o, STEEL, [m, y, 0], [m - 0.02, y + 0.26, 0], 0.011); kit.rod(o, STEEL, [m - 0.013, y + 0.17, -0.06], [m - 0.013, y + 0.17, 0.06], 0.007); kit.ball(o, '#ffffff', 0.024, m + 0.08, y + 0.1, 0.05)
  { const f = c.funnel, wide = b * 0.9, q = f.lean ?? 0.05, a = f.at - f.long / 2, z = f.at + f.long / 2, at = (k: number): [number, number] => [a + q * 0.25 * k, z - q * k], ring = (from: number, to: number, color: string, out = 0) => { const [l, r] = at(from), [l2, r2] = at(to); kit.cut(o, color, [[l - out, y + f.high * from], [r + out, y + f.high * from], [r2 + out, y + f.high * to], [l2 - out, y + f.high * to]], wide + out * 2) }
    ring(0, 1, f.color); ring(0.8, 1.02, f.top ?? f.color, 0.004); if (f.band) ring(0.66, 0.8, f.band, 0.003); for (const s of [-1, 1]) kit.disk(o, '#22242a', 0.017, 0.035, f.at - 0.03, y + f.high, s * 0.03, 0.017, 8)
    if (f.name) words(kit, o, f.name.say, f.name.high, f.at + f.name.x - 0.01, y + f.name.y, wide + 0.006, { ink: f.name.ink, bg: f.name.on ?? f.color, font: f.name.font }) }
  if (c.boats) { const [n, deck, from] = c.boats, h = top + deck * high; for (const s of [-1, 1]) for (let i = 0; i < n; i++) { const x = from + i * 0.165; kit.ball(o, c.boat ?? BOAT, 0.064, x, h + 0.042, s * (b + 0.014), 0.027, 0.024); kit.box(o, WHITE, 0.11, 0.009, 0.05, x, h + 0.008, s * (b + 0.008)) } }
  if (c.ports) for (let i = 0; i < 8; i++) kit.box(o, kit.window, 0.026, 0.022, b * 2 + 0.004, -0.2 + i * 0.1, 0.085, 0)
  if (c.crane) { kit.rod(o, '#f2efe6', [0.66, top, 0], [0.64, top + 0.2, 0], 0.014); kit.rod(o, '#f2efe6', [0.64, top + 0.2, 0], [0.84, top + 0.13, 0], 0.01) }
  for (const q of c.names) words(kit, o, q.say, q.high, q.x, q.y, (q.x > 0.5 ? b * 2 * 0.99 : b * 2) + 0.016, { ink: q.ink, bg: q.on ?? c.hull, font: q.font, most: q.most })
  kit.halo(o, '#ffcf80', 1.9, -0.1, 0.4, 0, { strength: 0.5 })
  return g
}

export type Ferry = {
  low: string; hull: string; /** The wall along the cars. */ wall?: string; trim: string; /** The bridge. */ bridge?: string
  name: Name; names?: Name[]; /** From its middle to its end: the lounge over the cars. */ house: number; /** How many floors it has. */ floors?: number
  wide?: number; funnels?: [color: string, top: string]; masts?: boolean; open?: boolean; art?: Side[]
}
/** The companies of the car ferries. Which of them runs a crossing is in CROSSINGS. */
export const FERRIES = {
  /** White, with the name large under the bridge, and tubes along the open deck. */
  norled: { low: '#22252c', hull: '#22252c', trim: '#22252c', house: 0.34, open: true, name: { say: 'NORLED', ink: '#1f2f55', x: -0.02, y: 0.335, high: 0.07 }, art: [['#d8323c', [[0.15, 0.315], [0.2, 0.315], [0.2, 0.355], [0.15, 0.355]]]] },
  fjord1: { low: '#8b2f2c', hull: '#1f2933', trim: '#dfe5e8', house: 0.42, open: true, masts: true, name: { say: 'fjord1', ink: '#1d3f78', x: -0.03, y: 0.335, high: 0.085 }, art: [['#d8323c', [[0.1, 0.325], [0.16, 0.325], [0.145, 0.345], [0.16, 0.365], [0.1, 0.365]]]] },
  /** Blue as slate (Vestrefjord, 2025). */
  boreal: { low: '#1b222b', hull: '#3c4b5e', trim: '#dfe5e8', house: 0.36, open: true, masts: true, name: { say: 'BOREAL', ink: '#c22f3a', x: 0, y: 0.335, high: 0.07 } },
  torghatten: { low: '#1b2a4a', hull: '#1b2a4a', trim: '#1b2a4a', house: 0.46, open: true, name: { say: 'TORGHATTEN', ink: '#1b2a4a', x: 0, y: 0.335, high: 0.062 } },
  /** The two in the Geirangerfjord, rebuilt to run on batteries and painted as green as the hills. */
  vestlandske: { low: '#178a24', hull: '#1fa32e', trim: '#eef1f2', house: 0.44, open: true, masts: true, name: { say: 'HJØRUNGAVÅG', ink: '#22252c', x: -0.05, y: 0.335, high: 0.05 }, names: [{ say: 'V', ink: '#22252c', x: 0.29, y: 0.33, high: 0.085 }] },
  /** Moss to Horten: long and dark blue below, with an arc of light blue at both ends. */
  basto: {
    low: '#16213d', hull: '#1b2b50', trim: '#1b2b50', house: 0.68, floors: 2, masts: true, wide: 0.22, funnels: ['#1b2b50', '#d8323c'], name: { say: 'TORGHATTEN', ink: '#ffffff', on: '#1b2b50', x: 0, y: 0.072, high: 0.075 },
    art: [-1, 1].map((s): Side => ['#8cc6e6', [[s * 0.84, 0.11], [s * 0.8, 0.11], [s * 0.66, 0.24], [s * 0.7, 0.24]]]),
  },
  /** Helsingborg to Helsingør, four miles of sea with a castle on the other side. */
  oresund: { low: '#1f56a0', hull: '#efe9da', trim: '#1f4f94', bridge: '#1f4f94', house: 0.72, floors: 2, masts: true, wide: 0.24, funnels: ['#1f4f94', '#efe9da'], name: { say: 'ÖRESUNDSLINJEN', ink: '#1b3f7c', on: '#f8f9f7', x: 0, y: 0.18, high: 0.085 } },
} satisfies Record<string, Ferry>

/** Who runs what, with the number that the line has at Entur, so that `npm run operators` can ask whether it is still true. A ferry in a place is drawn from here, never by the name of a company: then nobody has to remember who it was. */
export const CROSSINGS = {
  'Moss–Horten': { line: '1000', by: 'Torghatten Sør', look: 'basto' },
  'Lavik–Oppedal': { line: '1045', by: 'Fjord1', look: 'fjord1' },
  'Vangsnes–Hella–Dragsvik': { line: '1046', by: 'Norled', look: 'norled' },
  'Manheller–Fodnes': { line: '1047', by: 'Norled', look: 'norled' },
  'Kinsarvik–Utne': { line: '1025', by: 'Boreal', look: 'boreal' },
  'Stårheim–Isane': { line: '1038', by: 'Fjord1', look: 'fjord1' },
  'Anda–Lote': { line: '1044', by: 'Fjord1', look: 'fjord1' },
  'Skjersholmane–Ranavik': { line: '1032', by: 'Fjord1', look: 'fjord1' },
  'Halhjem–Sandvikvåg': { line: '1018', by: 'Torghatten', look: 'torghatten' },
  'Molde–Vestnes': { line: '1070', by: 'Boreal', look: 'boreal' },
  'Hareid–Sulesund': { line: '1068', by: 'Fjord1', look: 'fjord1' },
  'Festøya–Solavågen': { line: '1069', by: 'Norled', look: 'norled' },
  'Eidsdal–Linge': { line: '1054', by: 'Fjord1', look: 'fjord1' },
  'Liabygda–Stranda': { line: '1053', by: 'Fjord1', look: 'fjord1' },
  'Halsa–Kanestraum': { line: '1072', by: 'Fjord1', look: 'fjord1' },
  'Seivika–Tømmervåg': { line: '1063', by: 'Fjord1', look: 'fjord1' },
  'Kvanne–Rykkjem': { line: '1061', by: 'Fjord1', look: 'fjord1' },
  'Sølsnes–Åfarnes': { line: '1060', by: 'Fjord1', look: 'fjord1' },
  'Geiranger–Hellesylt': { line: '100', by: 'Vestlandske', look: 'vestlandske' },
  'Jektvik–Kilboghamn': { line: '414', by: 'Torghatten Nord', look: 'torghatten' },
  'Bodø–Moskenes': { line: '782', by: 'Torghatten Nord', look: 'torghatten' },
  'Botnhamn–Brensholmen': { line: '181', by: 'Torghatten Nord', look: 'torghatten' },
  'Lyngseidet–Olderdalen': { line: '190', by: 'Norled', look: 'norled' },
  'Andenes–Gryllefjord': { line: '180', by: 'Torghatten Nord', look: 'torghatten' },
  'Lauvvik–Oanes': { line: '1024', by: 'Høgsfjordferja', look: 'norled' },
} as const satisfies Record<string, { line: string; by: string; look: keyof typeof FERRIES }>
export type Crossing = keyof typeof CROSSINGS

const double = (b: number, k: number, out = 0) => (y: number): P2[] => { const r = Math.max(0, y) / 0.12, end = 0.93 + 0.07 * r + out, w = b * k + out; return mirrored([[end, 0], [end - 0.012, w * 0.5], [0.72, w], [-0.72, w], [-end + 0.012, w * 0.5], [-end, 0]]) }
/** A car ferry, `len` long. It is the same at both ends, so it never has to turn. */
export function carFerry(kit: Kit, g: P, of: Crossing | { look: keyof typeof FERRIES }, len: number, { y = 0, cars = true } = {}) {
  const look = typeof of === 'string' ? CROSSINGS[of].look : of.look, c: Ferry = FERRIES[look], o = kit.group(g, 0, y, 0), b = c.wide ?? 0.235, wall = c.wall ?? WHITE, deck = 0.11, lid = 0.27; tag(g, look); o.scale.setScalar(len / 2)
  skin(kit, o, c.low, double(b, 0.97), -0.07, 0.025); skin(kit, o, c.hull, double(b, 1), 0.02, deck); kit.area(o, GREY, double(b, 0.95)(0.1), { y: deck, h: 0.006, soft: false })
  for (const s of [-1, 1]) {
    // The wall along the cars falls away to the ramp at both ends.
    kit.cut(o, wall, [[-0.84, deck], [0.84, deck], [0.7, deck + (c.open ? 0.07 : 0.16)], [-0.7, deck + (c.open ? 0.07 : 0.16)]], 0.018, 0, 0, s * (b - 0.009))
    if (c.open) { for (let i = 0; i < 9; i++) if (Math.abs(i - 4) * 0.16 > c.house - 0.1) kit.box(o, wall, 0.012, 0.16, 0.014, (i - 4) * 0.16, deck, s * (b - 0.012)); kit.rod(o, wall, [-0.7, lid, s * (b - 0.012)], [0.7, lid, s * (b - 0.012)], 0.01); for (const e of [-1, 1]) kit.rod(o, wall, [e * 0.7, lid, s * (b - 0.012)], [e * 0.84, deck + 0.03, s * (b - 0.03)], 0.01) }
    else for (let i = 0; i < 9; i++) if (Math.abs(i - 4) > (c.name.y > deck ? 2 : 0)) kit.box(o, DARK, 0.1, 0.05, 0.02, (i - 4) * 0.145, deck + 0.085, s * (b - 0.008))
    kit.box(o, '#8f979d', 0.13, 0.014, b * 1.1, s * 0.93, deck + 0.02, 0).rotation.z = s * 0.34
  }
  if (cars) for (const [x, z, p] of [[-0.6, 0.07, '#c8402f'], [-0.44, -0.08, '#f0ead8'], [0.42, 0.08, '#3f78b5'], [0.58, -0.07, '#2f3440'], [-0.62, -0.08, '#8f9aa3'], [0.6, 0.08, '#e2a93a']] as const) { kit.box(o, p, 0.12, 0.035, 0.06, x, deck + 0.012, z); kit.box(o, DARK, 0.065, 0.026, 0.054, x, deck + 0.045, z) }
  // The lounge lies across the cars, and the bridge looks both ways.
  const floors = c.floors ?? 1, h = c.open ? 0.115 : 0.085; let top = c.open ? deck : lid
  if (c.open) { const q = c.house; kit.cut(o, WHITE, [[-q, 0], [q, 0], [q - 0.04, 0.16], [-q + 0.04, 0.16]], 0.05, 0, top, b - 0.025); kit.cut(o, WHITE, [[-q, 0], [q, 0], [q - 0.04, 0.16], [-q + 0.04, 0.16]], 0.05, 0, top, -b + 0.025); for (let i = 0; i < 5; i++) kit.box(o, DARK, q * 0.28, 0.05, b * 2 + 0.006, (i - 2) * q * 0.34, top + 0.085, 0); top += 0.16 }
  else kit.box(o, WHITE, 1.44, 0.02, b * 2, 0, top - 0.015, 0)
  for (let i = 0; i < floors; i++) {
    const q = c.house - 0.045 - i * 0.07, w = b * 2 - 0.004 - i * 0.05; kit.cut(o, WHITE, [[-q, top], [q, top], [q - 0.05, top + h], [-q + 0.05, top + h]], w)
    if (c.open) { for (const s of [-1, 1]) kit.box(o, kit.window, 0.012, 0.045, w * 0.84, s * (q - 0.024), top + 0.045, 0) } else for (let k = 0; k < Math.floor((q * 2 - 0.16) / 0.075); k++) kit.box(o, k % 4 ? kit.window : kit.windowOff, 0.052, 0.04, w + 0.004, -q + 0.12 + k * 0.075, top + 0.028, 0)
    top += h; kit.box(o, c.trim, q * 2 - 0.09, 0.012, w + 0.006, 0, top - 0.006, 0)
  }
  const wing = c.open ? b * 1.5 : b * 2 + 0.05, paint = c.bridge ?? WHITE
  if (c.open) { kit.cut(o, WHITE, [[-0.17, top], [0.17, top], [0.11, top + 0.07], [-0.11, top + 0.07]], b * 1.1); top += 0.07 }
  for (const x of c.bridge ? [-0.5, 0.5] : [0]) { kit.cut(o, paint, [[x - 0.1, top], [x + 0.1, top], [x + 0.13, top + 0.09], [x - 0.13, top + 0.09]], wing * 0.72); kit.cut(o, '#22303c', [[x - 0.114, top + 0.035], [x + 0.114, top + 0.035], [x + 0.131, top + 0.078], [x - 0.131, top + 0.078]], wing * 0.72 + 0.008); kit.box(o, paint, 0.29, 0.014, wing * 0.76, x, top + 0.088, 0); kit.rod(o, STEEL, [x, top + 0.1, 0], [x, top + 0.27, 0], 0.01); kit.rod(o, STEEL, [x, top + 0.2, -0.05], [x, top + 0.2, 0.05], 0.006) }
  if (c.masts) for (const s of [-1, 1]) kit.rod(o, STEEL, [s * 0.74, lid - 0.02, 0], [s * 0.74, top + 0.1, 0], 0.011)
  if (c.funnels) for (const s of [-1, 1]) { const x = s * (c.bridge ? 0.16 : 0.3); kit.box(o, c.funnels[0], 0.1, 0.12, 0.09, x, top, 0); kit.box(o, c.funnels[1], 0.104, 0.03, 0.094, x, top + 0.085, 0) }
  for (const [color, shape] of c.art ?? []) for (const s of [-1, 1]) kit.cut(o, color, shape, 0.014, 0, 0, s * (b - 0.003))
  for (const q of [c.name, ...(c.names ?? [])]) words(kit, o, q.say, q.high, q.x, q.y, b * 2 + 0.012, { ink: q.ink, bg: q.on ?? WHITE, font: q.font, most: q.most })
  for (const s of [-1, 1]) kit.ball(o, BOAT, 0.05, s * (c.open ? 0.26 : 0.5), c.open ? top - 0.05 : top + 0.02, c.open ? b * 0.75 : 0.13, 0.022, 0.022)
  return g
}

/** The boats to Nesodden: one shape from both ends, black at the water, and a row of tall windows that lean. */
export function nesoddenBoat(kit: Kit, g: P, len: number) {
  tag(g, 'nesodden'); const o = kit.group(g), b = 0.24; o.scale.setScalar(len / 2)
  const plan = (k: number) => (y: number): P2[] => { const r = Math.max(0, y) / 0.2, end = 0.9 + 0.1 * r; return mirrored([[end, 0], [end - 0.02, b * 0.34 * k], [0.8, b * 0.78 * k], [0.6, b * k], [-0.6, b * k], [-0.8, b * 0.78 * k], [-end + 0.02, b * 0.34 * k], [-end, 0]]) }
  skin(kit, o, '#1d2026', plan(0.97), -0.07, 0.05); skin(kit, o, WHITE, plan(1), 0.05, 0.2); kit.area(o, '#a9b1b5', plan(0.95)(0.19), { y: 0.2, h: 0.005, soft: false })
  kit.cut(o, WHITE, [[-0.76, 0.2], [0.76, 0.2], [0.66, 0.34], [-0.66, 0.34]], b * 1.9)
  for (let i = 0; i < 13; i++) { const x = (i - 6) * 0.105; kit.box(o, kit.window, 0.072, 0.055, b * 1.9 + 0.006, x, 0.245, 0); if (Math.abs(i - 6) > 2 && Math.abs(i - 6) < 6) kit.box(o, kit.window, 0.05, 0.036, b * 2 + 0.005, x, 0.115, 0) }
  for (let i = 0; i < 5; i++) { const x = -0.2 + i * 0.1; kit.cut(o, DARK, [[x - 0.045, 0.1], [x + 0.02, 0.1], [x + 0.045, 0.19], [x - 0.02, 0.19]], b * 2 + 0.006) }
  for (const s of [-1, 1]) { kit.cut(o, '#1d2026', [[s * 0.8, 0.18], [s * 0.97, 0.19], [s * 1.0, 0.4], [s * 0.965, 0.4], [s * 0.92, 0.26]], 0.13); kit.cut(o, WHITE, [[s * 0.84, 0.2], [s * 0.93, 0.27], [s * 0.965, 0.4], [s * 0.94, 0.4]], 0.14) }
  words(kit, o, '#', 0.075, 0.5, 0.15, b * 2 + 0.008, { ink: '#b9c0c4', bg: WHITE }); words(kit, o, '#', 0.075, -0.5, 0.15, b * 2 + 0.008, { ink: '#b9c0c4', bg: WHITE })
  kit.box(o, '#cfd6da', 1.2, 0.012, b * 1.94, 0, 0.34, 0)
  kit.cut(o, WHITE, [[-0.24, 0.35], [0.24, 0.35], [0.16, 0.48], [-0.16, 0.48]], b * 1.3); kit.cut(o, DARK, [[-0.219, 0.395], [0.219, 0.395], [0.185, 0.45], [-0.185, 0.45]], b * 1.3 + 0.008); kit.rod(o, STEEL, [0, 0.48, 0], [0, 0.72, 0], 0.011); kit.rod(o, STEEL, [0, 0.62, -0.07], [0, 0.62, 0.07], 0.007)
  return g
}

/** The ferry to Djurgården: round at both ends, black below, with the name of the island along the rail. */
export function djurgardBoat(kit: Kit, g: P, len: number) {
  tag(g, 'djurgard'); const o = kit.group(g), b = 0.3; o.scale.setScalar(len / 2)
  const plan = (k: number) => (y: number): P2[] => { const end = 0.94 + 0.3 * Math.max(0, y) * 1; return mirrored([[end, 0], [end - 0.05, b * 0.45 * k], [0.72, b * 0.85 * k], [0.42, b * k], [-0.42, b * k], [-0.72, b * 0.85 * k], [-end + 0.05, b * 0.45 * k], [-end, 0]]) }
  skin(kit, o, '#1f2228', plan(1), -0.08, 0.17); kit.area(o, '#9a7a58', plan(0.95)(0.16), { y: 0.17, h: 0.006, soft: false }); skin(kit, o, WHITE, (y) => plan(1)(0.17).map(([x, z]) => [x * 1.006 + 0 * y, z * 1.02]), 0.155, 0.18, false)
  kit.box(o, WHITE, 1.16, 0.25, b * 1.7, 0, 0.17, 0); for (let i = 0; i < 9; i++) kit.box(o, kit.window, 0.095, 0.115, b * 1.7 + 0.008, (i - 4) * 0.122, 0.265, 0)
  for (const e of [-1, 1]) for (const s of [-1, 1]) kit.rod(o, WHITE, [e * 0.78, 0.17, s * b * 0.6], [e * 0.72, 0.42, s * b * 0.66], 0.013)
  kit.box(o, WHITE, 1.62, 0.03, b * 1.86, 0, 0.42, 0); kit.box(o, '#1f4f94', 0.34, 0.15, b * 1.05, 0, 0.45, 0); kit.box(o, kit.window, 0.35, 0.07, b * 1.07, 0, 0.505, 0); kit.box(o, WHITE, 0.4, 0.02, b * 1.2, 0, 0.6, 0); kit.rod(o, STEEL, [0, 0.62, 0], [0, 0.84, 0], 0.012)
  words(kit, o, 'DJURGÅRDEN', 0.085, 0, 0.09, b * 2 + 0.01, { ink: '#ffffff', bg: '#1f2228' })
  return g
}

/** The boats to the islands off Oslo, five sisters that were new in 2021: two long dark windows, one on the other, in a white frame. */
export function islandBoat(kit: Kit, g: P, len: number) {
  tag(g, 'island boat'); const o = kit.group(g), b = 0.3; o.scale.setScalar(len / 2)
  const plan = (k: number, out = 0) => (y: number): P2[] => { const end = 0.9 + 0.3 * Math.max(0, y) + out; return mirrored([[end, 0], [end - 0.02, b * 0.55 * k + out], [0.7, b * k + out], [-0.7, b * k + out], [-end + 0.02, b * 0.55 * k + out], [-end, 0]]) }
  skin(kit, o, '#c5ccd0', plan(0.97), -0.07, 0.03); skin(kit, o, WHITE, plan(1), 0.03, 0.17); skin(kit, o, '#2a3346', plan(1, 0.006), 0.07, 0.085, false); kit.area(o, '#a9b1b5', plan(0.96)(0.16), { y: 0.17, h: 0.005, soft: false })
  kit.cut(o, WHITE, [[-0.86, 0.17], [0.86, 0.17], [0.52, 0.36], [-0.52, 0.36]], b * 1.96); kit.cut(o, DARK, [[-0.5, 0.18], [0.5, 0.18], [0.64, 0.235], [0.5, 0.315], [-0.5, 0.315], [-0.64, 0.235]], b * 1.96 + 0.008)
  kit.cut(o, WHITE, [[-0.46, 0.36], [0.46, 0.36], [0.27, 0.56], [-0.27, 0.56]], b * 1.9); kit.cut(o, DARK, [[-0.33, 0.39], [0.33, 0.39], [0.21, 0.525], [-0.21, 0.525]], b * 1.9 + 0.008)
  for (const s of [-1, 1]) { kit.box(o, kit.window, 0.012, 0.1, b * 1.3, s * 0.43, 0.38, 0).rotation.z = s * 0.75; words(kit, o, '#', 0.07, s * 0.76, 0.125, b * 1.9, { ink: '#8d979c', bg: WHITE }) }
  kit.cut(o, WHITE, [[-0.14, 0.56], [0.14, 0.56], [0.18, 0.62], [-0.18, 0.62]], b * 1.0); kit.cut(o, '#22303c', [[-0.16, 0.62], [0.16, 0.62], [0.2, 0.74], [-0.2, 0.74]], b * 1.0); kit.box(o, WHITE, 0.46, 0.03, b * 1.16, 0, 0.74, 0); kit.rod(o, STEEL, [0, 0.76, 0], [0, 1.0, 0], 0.011); kit.rod(o, STEEL, [-0.07, 0.86, 0], [0.07, 0.86, 0], 0.008)
  return g
}
/** Over the Göta river for the price of a tram: blue below, and a white side that swells like a loaf, with a blue edge. */
export function riverBoat(kit: Kit, g: P, len: number) {
  tag(g, 'alvsnabben'); const o = kit.group(g), b = 0.28, blue = '#1f5fb4', arch: P2[] = Array.from({ length: 13 }, (_, i) => { const x = 0.86 - (i / 12) * 1.72; return [x, 0.15 + 0.25 * Math.cos((x / 0.86) * 1.35)] as P2 }); o.scale.setScalar(len / 2)
  skin(kit, o, blue, double(b, 1), -0.07, 0.13); kit.area(o, GREY, double(b, 0.95)(0.12), { y: 0.13, h: 0.005, soft: false })
  for (const s of [-1, 1]) { kit.cut(o, WHITE, [[-0.86, 0.13], [0.86, 0.13], ...arch], 0.03, 0, 0, s * (b - 0.016)); kit.cut(o, DARK, [[-0.6, 0.2], [0.6, 0.2], [0.55, 0.285], [0.28, 0.33], [-0.28, 0.33], [-0.55, 0.285]], 0.04, 0, 0, s * (b - 0.016)); kit.tube(o, blue, arch.map(([x, y]) => [x, y + 0.008, s * (b - 0.016)]), 0.016) ; kit.cut(o, blue, [[s * 0.9, 0.12], [s * 0.94, 0.12], [s * 0.99, 0.25], [s * 0.96, 0.25]], b) }
  kit.box(o, WHITE, 1.1, 0.16, b * 1.84, 0, 0.13, 0); for (const s of [-1, 1]) kit.box(o, kit.window, 0.012, 0.09, b * 1.5, s * 0.552, 0.17, 0)
  kit.cut(o, WHITE, [[-0.2, 0.29], [0.2, 0.29], [0.15, 0.5], [-0.15, 0.5]], b * 1.1); kit.cut(o, '#22303c', [[-0.16, 0.5], [0.16, 0.5], [0.2, 0.6], [-0.2, 0.6]], b * 1.24); kit.box(o, blue, 0.43, 0.03, b * 1.36, 0, 0.6, 0); kit.box(o, blue, 0.34, 0.02, b * 1.26, 0, 0.485, 0); kit.rod(o, STEEL, [0, 0.62, 0], [0, 0.86, 0], 0.011)
  words(kit, o, 'ÄLVSNABBEN', 0.055, 0, 0.065, b * 2 + 0.012, { ink: '#ffffff', bg: blue })
  return g
}

const CATS = {
  norled: { hull: '#22252c', streak: '#d8323c', name: 'NORLED', ink: '#1f2f55' },
  fjord1: { hull: '#1c2a4a', streak: '#2f8fd0', name: 'fjord1', ink: '#1d3f78' },
  torghatten: { hull: '#1d2127', streak: '#2c4fa0', name: 'TORGHATTEN', ink: '#1b2a4a' },
  boreal: { hull: '#3c4b5e', streak: '#c22f3a', name: 'BOREAL', ink: '#c22f3a' },
  plain: { hull: '#2a3a4c', streak: '#8fb0c4', name: '', ink: '#22252c' },
}
/** An express boat: two narrow hulls with air between them, and a cabin that is one long slope. The bow points along +x. */
export function fastCat(kit: Kit, g: P, name: keyof typeof CATS, len: number) {
  tag(g, `${name} express`); const c = CATS[name], o = kit.group(g), b = 0.26; o.scale.setScalar(len / 2)
  for (const s of [-1, 1]) { const m = kit.group(o, 0, 0, s * (b - 0.065)); skin(kit, m, c.hull, (y) => { const r = Math.max(0, y) / 0.15, w = 0.045 + 0.02 * r; return mirrored([[0.84 + 0.14 * r, 0], [0.5, w], [-0.96, w], [-0.965, w * 0.9]]) }, -0.06, 0.15) }
  kit.area(o, c.hull, [[-0.95, -b], [0.5, -b], [0.9, -0.12], [0.9, 0.12], [0.5, b], [-0.95, b]], { y: 0.1, h: 0.05, soft: false }); kit.area(o, WHITE, [[-0.95, -b], [0.5, -b], [0.9, -0.12], [0.9, 0.12], [0.5, b], [-0.95, b]], { y: 0.15, h: 0.03, soft: false })
  kit.cut(o, WHITE, [[-0.78, 0.18], [0.66, 0.18], [0.42, 0.33], [-0.78, 0.33]], b * 1.84); kit.cut(o, DARK, [[-0.72, 0.225], [0.598, 0.225], [0.51, 0.28], [-0.72, 0.28]], b * 1.84 + 0.008)
  for (const s of [-1, 1]) kit.cut(o, c.streak, [[-0.95, 0.15], [-0.35, 0.15], [-0.6, 0.225], [-0.78, 0.33], [-0.9, 0.18]], 0.012, 0, 0, s * (b - 0.008))
  kit.cut(o, WHITE, [[-0.5, 0.33], [0.36, 0.33], [0.14, 0.46], [-0.42, 0.46]], b * 1.25); kit.cut(o, DARK, [[0.02, 0.375], [0.29, 0.375], [0.205, 0.43], [0.02, 0.43]], b * 1.25 + 0.008)
  if (c.name) words(kit, o, c.name, 0.06, -0.22, 0.4, b * 1.25 + 0.012, { ink: c.ink, bg: WHITE })
  kit.rod(o, STEEL, [-0.1, 0.46, 0], [-0.16, 0.66, 0], 0.014); kit.rod(o, STEEL, [-0.13, 0.57, -0.08], [-0.13, 0.57, 0.08], 0.008)
  return g
}

/** The yellow road ferries of Sweden, which cost nothing, since they are a piece of road: the same at both ends, with the bridge on one side. */
export function roadFerry(kit: Kit, g: P, len: number) {
  tag(g, 'road ferry'); const o = kit.group(g), b = 0.27, yellow = '#f2bf1f', deck = 0.1; o.scale.setScalar(len / 2)
  skin(kit, o, '#3a4046', double(b, 0.97), -0.07, 0.015); skin(kit, o, yellow, double(b, 1), 0.01, deck); kit.area(o, GREY, double(b, 0.95)(0.09), { y: deck, h: 0.006, soft: false })
  for (const s of [-1, 1]) { kit.cut(o, yellow, [[-0.78, deck], [0.78, deck], [0.7, deck + 0.075], [-0.7, deck + 0.075]], 0.02, 0, 0, s * (b - 0.01)); kit.box(o, '#8f979d', 0.15, 0.014, b * 1.2, s * 0.92, deck + 0.025, 0).rotation.z = s * 0.36; kit.box(o, '#2a2d33', 0.02, 0.03, b * 1.2, s * 0.84, deck + 0.02, 0) }
  for (const [x, p] of [[-0.5, '#c8402f'], [0.02, '#f0ead8'], [0.46, '#3f78b5']] as const) { kit.box(o, p, 0.18, 0.05, 0.09, x, deck + 0.015, 0.08); kit.box(o, DARK, 0.095, 0.036, 0.08, x - 0.01, deck + 0.062, 0.08) }
  kit.box(o, yellow, 0.46, 0.2, 0.1, 0, deck, -b + 0.06); for (let i = 0; i < 4; i++) kit.box(o, kit.window, 0.06, 0.045, 0.104, -0.15 + i * 0.1, deck + 0.05, -b + 0.06)
  kit.cut(o, WHITE, [[-0.12, 0.3], [0.12, 0.3], [0.15, 0.42], [-0.15, 0.42]], 0.24, 0, 0, -b + 0.13); kit.cut(o, '#22303c', [[-0.13, 0.34], [0.13, 0.34], [0.148, 0.4], [-0.148, 0.4]], 0.248, 0, 0, -b + 0.13); kit.box(o, yellow, 0.33, 0.018, 0.27, 0, 0.42, -b + 0.13); kit.rod(o, STEEL, [0, 0.43, -b + 0.13], [0, 0.66, -b + 0.13], 0.011)
  words(kit, o, 'FÄRJEREDERIET', 0.05, 0, 0.055, b * 2 + 0.012, { ink: '#22252c', bg: yellow })
  return g
}

/** Several ships that take turns on one lane: whenever `g` is out of sight, the next one comes back. Call the answer every frame. */
export function relay(kit: Kit, g: P, ...draws: ((p: P) => void)[]) {
  const all = draws.map((draw, i) => { const q = kit.live(g); draw(q); q.visible = !i; return q }); let n = 0, seen = true
  return () => { if (seen && !g.visible) { all[n].visible = false; n = (n + 1) % all.length; all[n].visible = true } seen = g.visible }
}
