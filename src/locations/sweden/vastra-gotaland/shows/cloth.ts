import * as T from 'three'
import { dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { Stroke } from '@/engine/letters'
import { defineFinale } from '@/engine/party'
import { V, beat, chord, onLand, pen } from '@/engine/stagecraft'
import { doll, face, limb } from '../../shared'
import { NAME, county, over, quiet, reachOf, repaint } from '../stage'

export const title = 'The ribbons that hide the pedlars'

const HALF = 0.112, STEP = 0.035, ACROSS = [-1, -0.7, -0.35, 0, 0.35, 0.7, 1], UP = V(0, 1, 0)
/** Pieces of ribbon without a corner in them, a little longer than they have to be: where it turns, it is folded. */
function folded(strokes: Stroke[], starts: number[]) {
  const out: { x: number; y: number; wx: number; wy: number; d: number; fold: number }[][] = []
  strokes.forEach((s, i) => {
    const n = Math.max(3, Math.ceil(s.long / STEP)), ends = [0]; for (let k = 1; k < n; k++) if (s.way((k - 0.5) / n).dot(s.way((k + 0.5) / n)) < 0.9) ends.push(k); ends.push(n)
    for (let e = 0; e + 1 < ends.length; e++) { const [a, b] = [ends[e], ends[e + 1]], row = Array.from({ length: b - a + 1 }, (_, j) => { const k = a + j, p = s.at(k / n), w = s.way(Math.min(1, Math.max(0, (k + (j === 0 ? 0.5 : k === b ? -0.5 : 0)) / n))); return { x: p.x, y: p.y, wx: w.x, wy: w.y, d: starts[i] + (k / n) * s.long, fold: out.length % 2 } })
      const more = s.long < 0.1 ? 0.055 : HALF * 0.8, first = row[0], last = row[row.length - 1]; if (a || s.long < 0.1) row.unshift({ ...first, x: first.x - first.wx * more, y: first.y - first.wy * more }); if (b < n || s.long < 0.1) row.push({ ...last, x: last.x + last.wx * more, y: last.y + last.wy * more }); out.push(row) }
  }); return out
}
/** Red with a pale edge and a row of small yellow diamonds, thread by thread. */
function woven() {
  const w = 24, h = 24, data = new Uint8Array(w * h * 4); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const e = Math.min(y, h - 1 - y), a = Math.abs(x - 11.5), b = Math.abs(y - 11.5), c = e < 4 ? '#fff3da' : a + b < 3.6 ? '#f2c230' : '#c8281f', thread = 0.93 + 0.07 * ((x + y) % 2); for (let i = 0; i < 3; i++) data[(y * w + x) * 4 + i] = parseInt(c.slice(1 + i * 2, 3 + i * 2), 16) * thread; data[(y * w + x) * 4 + 3] = 255 }
  const t = new T.DataTexture(data, w, h); t.colorSpace = T.SRGBColorSpace; t.wrapS = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t
}

/** The middle of the foot of the L: that is where the one sits who pays for all of them. */
const foot = (strokes: Stroke[]): [number, number] => { const l = strokes.find((s) => s.letter === 11)!, p = l.at(1.27 / l.long); return [p.x, p.y] }

export default defineFinale({
  text: 'Pedlars from these parts sold their goods all over Sweden, and paid no duty on any of it. In 1620 the king gave them a choice: stop, or found a town, where he could tax them. The town is Borås. People still call it the textile town.',
  source: 'https://sv.wikipedia.org/wiki/Bor%C3%A5s',

  // At a loom in the woods by Borås fourteen pedlars fill their packs. Off they go, over the real hills, and a ribbon unrolls behind each of them: a letter each. Then the taxman comes. What pedlars? There are only ribbons here, with a few lumps in them.
  show(stage) {
    const { kit, root, sound } = stage, GO = 1.9, LAID = 9.3, COMES = 9.7, HIDE = 10.6, COIN = 14.9, END = 18, floor = over(), S = 1.1, name = onLand(stage, NAME, floor, { at: [1.05, 9.0], wide: 7.22 * S }), LOOM = V(-2.9, 0, 8.35), K = 0.56, LUMP = name.put(...foot(name.strokes)), STAND = V(LUMP.x - 0.64, 0, LUMP.z + 0.06), mid: [number, number, number] = [0.85, 0.5, 9.0]; LOOM.y = floor(LOOM.x, LOOM.z); STAND.y = floor(STAND.x, STAND.z)
    const map = county(stage), near = reachOf(name.strokes, (x, y) => name.put(x, y)); map.aside((x, z) => (near(x, z) < 0.5 || Math.hypot(x - LOOM.x - 0.3, z - LOOM.z) < 1.25 || (x > LOOM.x - 0.8 && x < LOOM.x + 1.6 && z > LOOM.z && z < LOOM.z + 2) || (x > 0 && x < 5.4 && z > 10 && z < 11.1) || (Math.abs(x - STAND.x) < 0.9 && z > 10 && z < 12.4) ? 0 : -1)); const clock = repaint(stage, map, 'gotaland cloth', {})

    // ---------- the ribbons ----------
    const cloth = new T.MeshStandardMaterial({ map: woven(), roughness: 0.95, side: T.DoubleSide }), p = V(), w = V()
    const ribbons = [...new Set(name.strokes.map((s) => s.letter))].map((letter, i) => {
      const strokes = name.strokes.filter((s) => s.letter === letter), line = pen(strokes, 0.02), rows = folded(strokes, line.starts), pos: number[] = [], uv: number[] = [], ix: number[] = [], when: number[] = [], base: { x: number; y: number; z: number; ox: number; oz: number; u: number; fold: number }[] = []
      for (const row of rows) row.forEach((r, j) => { name.put(r.x, r.y, 0, p); for (const u of ACROSS) { name.put(r.x - r.wy * HALF * u, r.y + r.wx * HALF * u, 0, w); base.push({ x: p.x, y: 0, z: p.z, ox: w.x - p.x, oz: w.z - p.z, u, fold: r.fold }); pos.push(0, 0, 0); uv.push(r.d * 3.4, (u + 1) / 2) } if (j) { const q = base.length - ACROSS.length * 2, m = ACROSS.length; for (let e = 0; e < m - 1; e++) ix.push(q + e, q + e + 1, q + m + e, q + e + 1, q + m + e + 1, q + m + e); when.push(r.d) } })
      for (const b of base) b.y = floor(b.x + b.ox, b.z + b.oz) + 0.035 + 0.008 * b.fold
      const g = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setAttribute('uv', new T.Float32BufferAttribute(uv, 2)).setIndex(ix), m = new T.Mesh(g, cloth); m.userData.keep = m.userData.ghost = true; m.frustumCulled = false; m.castShadow = m.receiveShadow = true; root.add(m)
      const go = GO + 0.09 * i, there = go + 0.7 + 0.13 * (letter < 6 ? letter : letter - 6)
      return { letter, i, line, base, g, m, when, go, there, end: LAID - 0.9 + 0.8 * dice(i, 4), flat: -1 }
    })
    type Ribbon = (typeof ribbons)[number]
    /** Lays it on the ground, over whoever is under it: `lump` is where, and `k` how much of him. */
    const drape = (r: Ribbon, lump: T.Vector3, k: number) => { if (!k && r.flat === 0) return; r.flat = k; const a = r.g.attributes.position as T.BufferAttribute; r.base.forEach((b, i) => { const h = k * Math.exp(-(((b.x - lump.x) ** 2 + (b.z - lump.z) ** 2) / 0.021)), o = 1 + 0.45 * h; a.setXYZ(i, b.x + b.ox * o, b.y + 0.27 * h * (1 - 0.86 * Math.abs(b.u) ** 3), b.z + b.oz * o) }); a.needsUpdate = true; r.g.computeVertexNormals() }

    // ---------- the pedlars, each with a pack and a roll of ribbon on it ----------
    const COATS = ['#3f4a5f', '#6a4c34', '#4f5a3c', '#5a3a4a', '#38505a'], men = ribbons.map((r, i) => { const c = COATS[(i * 3) % 5], g = doll(kit, root, c, { trousers: '#d9c59a', hat: '#2b2622', hair: ['#6d4630', '#c9a04a', '#3f2f26'][i % 3] }), a = [-1, 1].map((q) => limb(kit, g, c, q, 0.19)); g.scale.setScalar(K); kit.ball(g, '#c9a46a', 0.1, 0, 0.27, -0.14, 0.11, 0.075); const roll = kit.live(g, 0, 0.42, -0.17); kit.rod(roll, '#c22f2a', [-0.12, 0, 0], [0.12, 0, 0], 0.075); for (const s of [-1, 1]) { kit.rod(roll, '#24487c', [s * 0.12, 0, 0], [s * 0.145, 0, 0], 0.076); kit.rod(roll, '#e8d9b4', [s * 0.145, 0, 0], [s * 0.18, 0, 0], 0.02) } return { r, g, a, roll, from: V(LOOM.x + 0.75 + 0.25 * (i % 5) + (i % 2) * 0.05, 0, LOOM.z + 0.32 - 0.33 * Math.floor(i / 5)) } })
    // ---------- a loom, and the one who can work it ----------
    const loom = kit.live(root, LOOM.x, LOOM.y, LOOM.z), wood = '#a9764a', dark = '#7d5434'; loom.scale.setScalar(0.62); loom.rotation.y = -0.25; { for (const x of [0, 0.95]) for (const z of [-0.4, 0.4]) kit.box(loom, wood, 0.08, 1.05, 0.08, x, -0.04, z); for (const z of [-0.4, 0.4]) for (const y of [0.98, 0.3]) kit.box(loom, wood, 1.03, 0.07, 0.07, 0.475, y, z); for (const x of [0, 0.95]) kit.box(loom, wood, 0.07, 0.07, 0.87, x, 1, 0); kit.rod(loom, dark, [0, 0.42, -0.4], [0, 0.42, 0.4], 0.04); kit.rod(loom, '#c22f2a', [0.95, 0.42, -0.26], [0.95, 0.42, 0.26], 0.1); for (let i = 0; i < 17; i++) { const z = -0.24 + i * 0.03; kit.rod(loom, i % 4 ? '#e2605a' : '#fff3da', [0.05, 0.45, z], [0.85, 0.46, z], 0.005) } kit.box(loom, '#c22f2a', 0.3, 0.012, 0.5, 0.76, 0.462, 0); for (const z of [-0.24, 0.24]) kit.box(loom, '#24487c', 0.3, 0.014, 0.04, 0.76, 0.463, z) }
    const frames = [0, 1].map((k) => { const g = kit.live(loom, 0.36 + k * 0.08, 0, 0); for (const y of [0.32, 0.62]) kit.box(g, wood, 0.025, 0.03, 0.62, 0, y, 0); for (let i = 0; i < 12; i++) kit.rod(g, '#f4efe3', [0, 0.33, -0.25 + i * 0.045], [0, 0.63, -0.25 + i * 0.045], 0.004); return g }), beater = kit.live(loom, 0.56, 1, 0); for (const s of [-1, 1]) kit.box(beater, wood, 0.03, 0.6, 0.04, 0, -0.6, s * 0.32); kit.box(beater, dark, 0.05, 0.07, 0.68, 0, -0.6, 0)
    const weaver = doll(kit, loom, '#2f6f78', { skirt: '#24487c', scarf: '#f4efe3' }), wa = [-1, 1].map((s) => limb(kit, weaver, '#2f6f78', s, 0.19)); weaver.position.set(0.52, 0.02, 0.62); weaver.rotation.y = Math.PI
    // ---------- and the one with the book ----------
    const tax = doll(kit, root, '#26242b', { trousers: '#f4efe3', hat: '#26242b', tall: true, hair: '#e8e4da' }), hands = [-1, 1].map((s) => limb(kit, tax, '#26242b', s, 0.18)); tax.scale.setScalar(0.76); for (const s of [-1, 1]) kit.ball(tax, '#e8e4da', 0.04, s * 0.085, 0.4, -0.01, 0.055); kit.box(tax, '#e0b23c', 0.03, 0.2, 0.215, 0, 0.15, 0).rotation.z = 0.5; kit.cone(tax, '#e0b23c', 0.03, 0.035, 0, 0.55, 0.09, 5); const book = kit.live(hands[0], -0.02, -0.2, 0.05); kit.box(book, '#7a2f27', 0.19, 0.02, 0.24); kit.box(book, '#fbf6e6', 0.17, 0.018, 0.22, 0, 0.014, 0)
    const helper = kit.live(root); kit.rod(helper, '#5f7fb8', [0, 0, 0], [0, 0.33, 0], 0.024); kit.ball(helper, '#f0c09a', 0.03, 0, 0.35, 0); const coin = kit.live(root), disc = kit.disk(coin, '#f5c93a', 0.05, 0.016, 0, 0, 0, 0.05, 16); disc.rotation.x = Math.PI / 2; kit.halo(coin, '#ffe9a0', 0.45, 0, 0, 0.02, { always: true, strength: 0.6 })

    let cleared = false
    const payer = ribbons.find((r) => r.letter === 11)!, nest = ribbons.map((r) => (r === payer ? 1.27 : r.line.long * (0.45 + 0.35 * dice(r.i, 7))))
    const sneaks = [[11.6, 12.3], [13.1, 13.8]], stir = (t: number) => sneaks.reduce((v, [a, b]) => v + hold(t, a, a + 0.1, b - 0.1, b), 0), creep = (t: number, i: number) => (ribbons[i] === payer ? 0 : (i % 2 ? 1 : -1) * 0.3 * (ramp(t, 11.6, 12.3) - 2 * ramp(t, 13.1, 13.8)) * (i % 3 ? 1 : 0.3))
    const spot = (r: Ribbon, d: number, out: T.Vector3) => { r.line.at(Math.min(r.line.long, Math.max(0, d)), w); return name.put(w.x, w.y, 0, out) }
    // A walking tune with a stick on the ground, made up for this.
    const TUNE = ['57:.5 60:.5 64:1', '62:.5 60:.5 59:1', '60:.5 64:.5 69:1', '67:.5 64:.5 62:.5 59:.5'], B = 0.86
    return {
      seconds: END,
      cues: [
        ...beat(0.3, 0.32, 5, (i) => { sound.hiss({ from: i % 2 ? 1400 : 2100, to: i % 2 ? 2300 : 1200, dur: 0.12, vol: 0.07 }); sound.note(i % 2 ? 43 : 38, { voice: 'wood', dur: 0.09, vol: 0.26, delay: 0.16 }) }), [GO - 0.1, () => sound.tune('69:.5 72:.5 76:1', { bpm: 260, voice: 'brass', vol: 0.08 })],
        ...beat(GO + 0.5, B, 8, (i) => { sound.tune(TUNE[i % 4], { bpm: 140, voice: 'brass', vol: 0.06 }); sound.note([45, 40, 41, 40][i % 4], { voice: 'organ', dur: 0.8, vol: 0.055 }) }), ...beat(GO + 0.3, B / 4, 32, (i) => { sound.note(i % 2 ? 74 : 69, { voice: 'wood', dur: 0.03, vol: i % 4 ? 0.05 : 0.13 }); if (i % 2) sound.hiss({ from: 2600, to: 1500, dur: 0.15, vol: 0.035 }) }), chord(sound, LAID - 0.1, [45, 57, 60, 64], { dur: 0.5 }),
        // Heavy steps, and then very light ones.
        ...beat(COMES, 0.27, 7, (i) => sound.note(i % 2 ? 36 : 33, { voice: 'brass', dur: 0.2, vol: 0.11 })), [HIDE, () => { sound.glide(700, 180, { dur: 0.35, vol: 0.09 }); sound.hiss({ from: 900, to: 250, dur: 0.5, vol: 0.14 }) }], ...sneaks.flatMap(([a]) => beat(a + 0.05, 0.1, 6, (i) => sound.note(i % 2 ? 76 : 73, { voice: 'wood', dur: 0.03, vol: 0.09 }))), [12.45, () => sound.tune('45:.5 50:1', { bpm: 200, voice: 'brass', vol: 0.09 })],
        [COIN - 0.35, () => sound.glide(400, 800, { dur: 0.3, vol: 0.06 })], [COIN + 0.35, () => { sound.note(93, { voice: 'glass', dur: 0.9, vol: 0.16 }); sound.note(98, { voice: 'glass', dur: 0.9, vol: 0.12, delay: 0.09 }) }], [COIN + 0.9, () => sound.tune('64:.5 69:.5 73:.5 76:2', { bpm: 210, voice: 'brass', vol: 0.09 })], chord(sound, COIN + 1.35, [45, 57, 61, 64, 69], { dur: 1.3 }),
      ],
      shots: [
        { at: 0, turn: -6, pitch: 27, near: 0.08, target: [LOOM.x + 0.65, LOOM.y + 0.25, LOOM.z] }, { at: GO, turn: -8, pitch: 29, near: 0.09, target: [LOOM.x + 0.85, LOOM.y + 0.22, LOOM.z] }, { at: GO + 1.8, turn: -9, pitch: 40, near: 0.17, target: [-0.6, 0.4, 8.8] }, { at: 7.2, turn: -9, pitch: 50, near: 0.285, target: mid }, { at: COMES + 0.1, turn: -9, pitch: 50, near: 0.28, target: mid },
        { at: HIDE + 0.1, turn: -9, pitch: 36, near: 0.15, target: [1.5, 0.45, 9.8] }, { at: 13.8, turn: -9, pitch: 36, near: 0.14, target: [1.0, 0.45, 9.8] }, { at: COIN, turn: -4, pitch: 27, near: 0.068, target: [STAND.x + 0.32, STAND.y + 0.2, STAND.z - 0.1] }, { at: COIN + 0.7, turn: -4, pitch: 27, near: 0.068, target: [STAND.x + 0.32, STAND.y + 0.2, STAND.z - 0.1] }, { at: COIN + 1.9, turn: -9, pitch: 50, near: 0.275, target: mid }, { at: END, turn: -9, pitch: 49, near: 0.27, target: mid },
      ],
      light: (t) => ({ night: 0, sky: ['#6aa8dc', '#fbeed8'], sun: '#ffeccb', much: 0.6 * hold(t, 0, 0.8, END - 0.8, END) }),
      play(t) {
        clock.now.value = t; clock.there.value = hold(t, 0, 0.3, END - 0.3, END); if (!cleared) cleared = quiet(stage, (x, z) => (Math.abs(x - 1) < 4.4 && Math.abs(z - 9.2) < 2) || Math.hypot(x - LOOM.x, z - LOOM.z) < 1.4)
        // The loom.
        const busy = 1 - ramp(t, GO + 4.6, GO + 5), thump = Math.sin((t - 0.3) * (Math.PI / 0.32)) * busy; frames.forEach((f, i) => (f.position.y = 0.05 * thump * (i ? 1 : -1))); beater.rotation.z = -0.32 * Math.max(0, Math.cos((t - 0.3) * (Math.PI / 0.16))) * busy; const bye = hold(t, GO, GO + 0.3, GO + 1.6, GO + 1.9); wa.forEach((a, i) => a.rotation.set(-1.45 + 0.3 * Math.sin(t * 19 + i * 3) * busy - (i ? 1.3 * bye : 0), 0, i ? (0.4 * Math.sin(t * 14)) * bye : 0)); weaver.rotation.y = lerp(Math.PI, 0.9, bye)
        const down = ramp(t, HIDE + 0.1, HIDE + 0.5), nod = 0.16 * Math.abs(Math.sin((t - COIN) * 7)) * hold(t, COIN + 1, COIN + 1.3, END, END + 1)
        men.forEach(({ r, g, a, roll, from }, i) => {
          const far = t < r.there ? 0 : r.line.long * Math.min(1, part(t, r.there, r.end)), laying = t > r.there && t < r.end; let n = 0; while (n < r.when.length && r.when[n] <= far) n++; r.m.visible = laying || far > 0; r.g.setDrawRange(0, n * (ACROSS.length - 1) * 6)
          from.y = floor(from.x, from.z); const back = ramp(t, HIDE - 0.5, HIDE + 0.05), d = lerp(Math.min(r.line.long, far + 0.08), nest[i], back) + creep(t, i); spot(r, d, g.position); r.line.way(Math.min(r.line.long - 0.02, Math.max(0.02, d)), 0.08, w); let walk = laying
          if (t < r.there) { const k = part(t, r.go, r.there); walk = k > 0 && k < 1; p.copy(g.position); g.position.lerpVectors(from, p, k); g.position.y = floor(g.position.x, g.position.z); face(g, k > 0 ? p.x - from.x : -0.4 + 0.3 * Math.sin(i), k > 0 ? p.z - from.z : 0.4) } else if (laying) face(g, w.x, -w.y); else { const fright = ramp(t, COMES + 0.3, COMES + 0.6); face(g, 0.25 * Math.sin(i * 2) + 1.2 * fright, 1); walk = back > 0 && back < 1 }
          g.position.y += (walk ? 0.03 * Math.abs(Math.sin(t * 15 + i)) : 0) + 0.06 * hop(t, COMES + 0.3 + 0.03 * i, COMES + 0.55 + 0.03 * i) + (t < GO ? 0.02 * Math.max(0, Math.sin(t * 7 + i * 1.3)) : 0); g.rotation.z = walk ? 0.07 * Math.sin(t * 15 + i) : 0; g.visible = down < 0.85; g.scale.set(K, K * (1 - 0.55 * down), K)
          a.forEach((o, s) => o.rotation.set(walk ? 0.7 * Math.sin(t * 15 + i + s * Math.PI) : -0.15, 0, 0)); roll.scale.set(1, lerp(1, 0.35, far / r.line.long), lerp(1, 0.35, far / r.line.long)); roll.rotation.x = -far * 9
          spot(r, nest[i] + creep(t, i), p); const shake = 1 + 0.07 * Math.sin(t * 25 + i) * stir(t) + 0.03 * Math.sin(t * 9 + i * 2); drape(r, p, down * shake * (1 + (r === payer ? 0.5 : 1) * nod * Math.sin(i + 2)))
        })
        // He looks one way, and something moves the other way.
        const x = lerp(5.1, STAND.x + 0.05, ramp(t, COMES, HIDE + 1) * 0.55 + 0.45 * ramp(t, 12.4, 13.1)), going = (t > COMES && t < HIDE + 0.95) || (t > 12.4 && t < 13.05); tax.visible = t > COMES - 0.05; tax.position.set(x, floor(x, STAND.z) + (going ? 0.02 * Math.abs(Math.sin(t * 11)) : 0), STAND.z); tax.scale.setScalar(0.76 * pop(part(t, COMES - 0.05, COMES + 0.2)))
        const turned = hold(t, 11.45, 11.6, 12.2, 12.4) + hold(t, 13.0, 13.15, 13.75, 13.9), to = ramp(t, COIN - 0.7, COIN - 0.4), pleased = ramp(t, COIN + 0.8, COIN + 1.1), a = going ? -Math.PI / 2 : lerp(lerp(Math.PI, 0.3, Math.min(1, turned)), 1.25, to); tax.rotation.y = lerp(a, 0.1, pleased); tax.rotation.x = 0.28 * to * (1 - pleased)
        const ask = hold(t, COIN - 0.6, COIN - 0.3, COIN + 0.8, COIN + 1); hands[0].rotation.set(-1.15, 0, 0.1); hands[1].rotation.set(-1.3 * ask - 2.3 * Math.min(1, turned) - 2.6 * pleased, 0, -0.3 * Math.min(1, turned) + 0.3 * pleased)
        // One arm comes out from under the ribbon, and pays.
        const reach = hold(t, COIN - 0.3, COIN, COIN + 0.45, COIN + 0.75), palm = V(0.02, -0.2, 0.03); tax.updateMatrixWorld(true); hands[1].localToWorld(palm); spot(payer, nest[payer.i], p); helper.position.set(p.x - 0.1, p.y + 0.1, p.z + 0.1); w.copy(palm).sub(helper.position); const long = w.length(); helper.quaternion.setFromUnitVectors(UP, w.clone().normalize()); helper.scale.set(1, Math.max(0.01, (Math.max(0, long - 0.03) / 0.36) * reach), 1); helper.visible = reach > 0.02
        coin.visible = t > COIN - 0.25; const given = ramp(t, COIN + 0.15, COIN + 0.35); p.copy(helper.position).addScaledVector(w, reach); p.y += 0.05; coin.position.lerpVectors(p, palm.setY(palm.y + 0.06), given); coin.rotation.y = 0.3 + 5 * given
      },
    }
  },
})
