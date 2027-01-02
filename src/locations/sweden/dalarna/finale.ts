import * as T from 'three'
import { boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import { dots } from '@/engine/letters'
import { SUNRISE, defineFinale, type Cue } from '@/engine/party'
import { V, away, beat, chord, crowd, follow, mould } from '@/engine/stagecraft'
import { FALU, WHITE, doll, limb } from '../shared'
import { ground } from './ground'
import { dalaHorse } from './models'
import { clear, hush, nameOn, reach, shore } from './stage'

/** The real Nusnäs, on the east shore of Siljan. The yard lies along the railway, `TURN` from the east. */
const YARD = [2.85, 0.76], TURN = -0.571, ALONG = [Math.cos(TURN), -Math.sin(TURN)], MID: [number, number] = [-2.6, -4.45], PAINT = '#e2521f', BLUE = '#3f78c8', CHIPS = ['#ecd2a0', '#e6c793']

export default defineFinale({
  text: 'Workshops in the village of Nusnäs by Lake Siljan have made Dala horses since 1928. Each one passes through several pairs of hands: one carves it, one dips it in paint, one adds the flowers. No two are quite alike. They come in many colours, but red is best known.',
  source: 'https://nilsolsson.se/en/our-craftsmanship/',

  // One horse is carved in Nusnäs, dives into the paint, gets its flowers and neighs. The doors of the workshop fly open and the rest of the stock comes out, over the workbench, once around the real lake and up into the forests of the north, where they line up as the name. One is missing: it overslept, and nobody has painted it. So the painter runs after it with the bucket. And the giant in Avesta, who has stood still since 1989, cannot help jumping for joy. That is felt all the way to the north.
  show(stage) {
    const { kit, root, sound, sparks, perform } = stage, land = ground(), y = (x: number, z: number) => Math.max(land.floor(x, z), 0.05)
    const CARVED = 1.7, DIVE = 1.8, RISE = 2.6, STAND = 3.05, FLOWERS = 3.8, NEIGH = 4.15, LEAP = 4.45, RUN = 4.5, STOOD = 11.4, LATE = 11.5, HOME = 14.1, BLOOM = 14.75, GIANT = 16.5, LAND = 17.05, END = 19.95
    hush(stage)
    const name = nameOn(stage, y, { at: MID, wide: 10.2, deep: 1.55 }), spots = dots(name.strokes, 0.138).map((d) => name.put(d.x, d.y))
    // The hole is at the front foot of the last A, where nobody can miss it.
    spots.push(...spots.splice(spots.reduce((a, p, i) => (p.x + p.z > spots[a].x + spots[a].z ? i : a), 0), 1))
    const S = 0.72, gap = spots.length - 1, last = spots[gap], FLOOR = y(YARD[0], YARD[1]), at = (x: number, up: number, z: number) => V(YARD[0] + (x * ALONG[0] - z * ALONG[1]) * S, FLOOR + up * S, YARD[1] + (x * ALONG[1] + z * ALONG[0]) * S), DOOR = at(-0.24, 0, -0.66)

    // ---------- the way: along the shore of Siljan, south about, past Mora and up along the river ----------
    // In the south they go through the shallow water, or they would run over the people around the maypole.
    const round = [...[-12, 15, 38, 60, 85, 110, 135, 158, 180].map((d) => shore(d, d > 30 && d < 90 ? -0.3 : 0.26)), V(-0.75, 0, 0.5), V(-1.3, 0, -0.9), V(-1.9, 0, -2.4)], line = (...p: T.Vector3[]) => new T.CatmullRomCurve3(p, false, 'centripetal')
    const way0 = line(V(3.3, 0, 1.64), ...round), late0 = line(at(-0.24, 0, -0.75), at(0.05, 0, -0.5), at(0.72, 0, -0.62), at(0.92, 0, -1.3), V(3.2, 0, -1.1), V(last.x + 0.15, 0, -2.6), last.clone().setY(0))
    const track = reach([...way0.getSpacedPoints(160), ...late0.getSpacedPoints(60)].map((p) => [p.x, p.z] as [number, number]))
    const clock = clear(stage, (x, z) => x > 1.5 && x < 4 && z > -0.55 && z < 2.3 ? 0.01 : track(x, z) < 0.36 || Math.hypot(x + 2.1, z + 2.9) < 0.6 ? 2.6 + 1.2 * dice(x, z) : name.blocks(x, z, 0.36) ? 5 + 2 * dice(x, z) : -1)

    // ---------- the workshop, with the stock behind two doors ----------
    const SHED = at(-0.24, 0, -1.01), house = kit.live(root, SHED.x, FLOOR - 0.02, SHED.z), W = 1.05, H = 0.52, GATE = 0.25; house.rotation.y = TURN
    kit.box(house, FALU, W, H, 0.5); kit.cut(house, FALU, [[-0.25, 0], [0.25, 0], [0, 0.26]], W, 0, H, 0).rotation.y = Math.PI / 2
    for (const a of [-1, 1]) { for (const b of [-1, 1]) kit.box(house, WHITE, 0.05, H, 0.05, a * (W / 2 - 0.01), 0, b * 0.235); const r = kit.box(house, '#5b5560', W + 0.14, 0.035, 0.42, 0, H + 0.11, a * 0.145); r.rotation.x = a * Math.atan2(0.26, 0.25); kit.box(house, WHITE, 0.17, 0.19, 0.02, a * 0.385, 0.19, 0.25); kit.box(house, kit.window, 0.13, 0.15, 0.03, a * 0.385, 0.21, 0.25) }
    kit.box(house, '#2b2026', GATE * 2, 0.46, 0.02, 0, 0, 0.246); kit.box(house, WHITE, GATE * 2 + 0.08, 0.04, 0.04, 0, 0.45, 0.255)
    const doors = [-1, 1].map((a) => { const d = kit.live(house, a * GATE, 0.03, 0.265); kit.box(d, '#3f6f55', GATE - 0.01, 0.42, 0.02, (-a * GATE) / 2, 0, 0); for (const h of [0.06, 0.32]) kit.box(d, WHITE, GATE - 0.03, 0.03, 0.03, (-a * GATE) / 2, h, 0); return d })

    // ---------- the yard: a bench, a tub of paint and a stool ----------
    const yard = kit.live(root, YARD[0], FLOOR, YARD[1]); yard.scale.setScalar(S); yard.rotation.y = TURN
    kit.box(yard, '#b98a58', 0.98, 0.05, 0.42, -0.5, 0.3, 0); for (const a of [-0.93, -0.07]) for (const b of [-1, 1]) kit.box(yard, '#9a6f45', 0.06, 0.34, 0.06, a, -0.04, b * 0.15)
    for (let i = 0; i < 34; i++) { const up = i % 3 > 0, c = kit.ring(yard, CHIPS[i % 2], 0.022, 0.007, -0.5 + (dice(i) - 0.5) * (up ? 0.9 : 1.2), up ? 0.36 : 0.02, (dice(i, 2) - 0.5) * (up ? 0.36 : 0.8)); c.rotation.set(dice(i, 3) * 3, dice(i, 4) * 3, 0) }
    kit.disk(yard, '#a97c4a', 0.3, 0.4, 0.32, -0.04, 0, 0.28, 20); for (const h of [0.06, 0.26]) kit.ring(yard, '#565c66', 0.297, 0.012, 0.32, h, 0).rotation.x = Math.PI / 2; kit.disk(yard, PAINT, 0.265, 0.012, 0.32, 0.355, 0, 0.265, 20)
    for (let i = 0; i < 5; i++) { const a = 0.5 + i * 0.55; kit.ball(yard, PAINT, 0.024, 0.32 + Math.cos(a) * 0.298, 0.32 - 0.1 * dice(i, 5), Math.sin(a) * 0.298, 0.07 + 0.05 * dice(i, 6), 0.012) }
    kit.disk(yard, '#8f6a45', 0.27, 0.13, 0.87, 0, 0, 0.25, 18)
    for (const [i, c] of ['#2a5aa8', '#f2c230', '#ffffff'].entries()) { kit.disk(yard, '#8d969c', 0.045, 0.08, 1.16 + i * 0.11, 0, 0.14 - i * 0.05); kit.disk(yard, c, 0.038, 0.006, 1.16 + i * 0.11, 0.08, 0.14 - i * 0.05) }

    // ---------- those who do it ----------
    const carver = doll(kit, yard, '#33507a', { hat: '#3a3a44', hair: '#c9c2b6' }), cutL = limb(kit, carver, '#33507a', -1), cutR = limb(kit, carver, '#33507a', 1); kit.box(cutR, '#d9dee2', 0.012, 0.13, 0.03, 0.02, -0.3, 0.02)
    const painter = doll(kit, root, '#3f6fa3', { scarf: '#f4efe3', skirt: '#33415e' }), armL = limb(kit, painter, '#3f6fa3', -1), armR = limb(kit, painter, '#3f6fa3', 1); kit.box(armR, '#8a6a4c', 0.014, 0.15, 0.014, 0.02, -0.33, 0.02); kit.box(armR, '#f2c230', 0.03, 0.05, 0.025, 0.02, -0.36, 0.02)
    // An apron, and what will be on it.
    kit.cut(painter, '#f4efe3', [[-0.075, 0.03], [0.075, 0.03], [0.05, 0.25], [-0.05, 0.25]], 0.012, 0, 0, 0.125).rotation.x = -0.25
    const stains = kit.live(painter); for (const [a, b, c, r] of [[-0.03, 0.1, 0.135, 0.022], [0.035, 0.15, 0.125, 0.028], [0.0, 0.22, 0.105, 0.018], [0.045, 0.44, 0.078, 0.018], [-0.03, 0.4, 0.083, 0.014]]) kit.ball(stains, PAINT, r, a, b, c)
    const bucket = kit.live(root), BUCKET = at(1.3, 0, -0.68); kit.disk(bucket, '#aab2b8', 0.062, 0.11, 0, 0, 0, 0.05, 14); const full = kit.live(bucket); kit.disk(full, PAINT, 0.054, 0.006, 0, 0.108, 0); kit.tube(bucket, '#565c66', [[-0.06, 0.1, 0], [-0.045, 0.16, 0], [0, 0.185, 0], [0.045, 0.16, 0], [0.06, 0.1, 0]], 0.006)
    const blobs = Array.from({ length: 14 }, (_, i) => { const b = kit.live(root); kit.ball(b, PAINT, 0.05 + 0.035 * dice(i, 41)); return b })

    const first = dalaHorse(kit, root, 1, { parts: true }), block = kit.live(yard, -0.5, 0.35, 0); kit.box(block, '#e6c793', 0.52, 0.56, 0.17)
    // The one that overslept.
    const late = dalaHorse(kit, root, 1, { parts: true })
    // The real one stands in for itself, so that it can jump.
    const big = stage.target('horse').getObjectByName('giant horse')!, giant = dalaHorse(kit, root, 1.5), G = big.getWorldPosition(V()); away(root, big); giant.position.copy(G)

    // ---------- the herd ----------
    const herds = [PAINT, BLUE].map((paint) => ({ paint, n: 0 })), kinds = spots.slice(0, gap).map((_, i) => { const h = herds[i % 9 === 4 ? 1 : 0]; return { h, k: h.n++ } }), crowds = new Map(herds.map((h) => { const c = crowd(root, mould((g) => dalaHorse(kit, g, 1, { paint: h.paint })), h.n); c.mesh.castShadow = true; return [h, c] }))
    // Out of the doors, over the bench, and from there nobody keeps to the middle of the road. Each has its own place to go.
    const runs = spots.slice(0, gap).map((home, i) => {
      const u = i / gap, side = (dice(i, 1) - 0.5) * 0.62, x = -0.24 + 0.28 * (dice(i, 2) - 0.5), pts = way0.getSpacedPoints(26), curve = line(at(x, 0, -0.95), at(x, 0, -0.45), at(x + 0.02, 0, 0), at(x + 0.14, 0, 0.62), V(2.72, 0, 1.46 + 0.1 * dice(i, 3)), V(3.25, 0, 1.68 + 0.1 * dice(i, 3)), ...pts.slice(2).map((p, k) => { const a = pts[k + 1], l = Math.hypot(p.x - a.x, p.z - a.z); return V(p.x - ((p.z - a.z) / l) * side, 0, p.z + ((p.x - a.x) / l) * side) }), V(lerp(-2.1, home.x, 0.55), 0, lerp(-2.8, home.z + 0.5, 0.6)), home.clone().setY(0))
      return { home, curve, go: RUN + u * 2.4 + dice(i, 6) * 0.25, long: 3.9 + 0.3 * dice(i, 7), i, size: 0.265 + 0.05 * dice(i, 9), felt: LAND + home.distanceTo(G) / 19 }
    })
    const PROUD = V(-2.1, 0, -3.0), q = new T.Quaternion(), e = new T.Euler(), p = V(), w = V(), way = V(), hoof = (t: number, i: number, s: number) => [Math.abs(Math.sin(t * 11 + i)) * 0.34 * s, Math.sin(t * 11 + i) * 0.22] as const
    const out = (p: T.Vector3) => (p.z - YARD[1]) * ALONG[0] - (p.x - YARD[0]) * ALONG[1], over = (p: T.Vector3) => 0.42 * Math.max(0, 1 - (out(p) / 0.4) ** 2)
    const late1 = (t: number, out = V()) => { late0.getPointAt(ramp(part(t, LATE, HOME - 0.35), -0.12, 1.05), out); return out.setY(y(out.x, out.z)) }
    const lead = (t: number, out = V()) => { const g = part(t, LEAP + 0.45, STOOD - 2.4); way0.getPointAt(Math.min(0.999, 0.12 * g + 0.88 * ramp(g, -0.15, 1.05)), out); return out }
    const trot = (at: number, n: number, v = 0.06): Cue[] => beat(at, 0.143, n, (i) => sound.note(i % 2 ? 79 : 74, { voice: 'wood', dur: 0.05, vol: v * (0.7 + 0.3 * (i % 4 === 0 ? 1 : 0)) }))
    const splash = (at: T.Vector3, n: number) => { sound.hiss({ from: 1800, to: 300, dur: 0.35, vol: 0.16 }); sound.glide(420, 130, { dur: 0.22, vol: 0.1 }); sparks.burst(at, { n, colors: ['#b82400', '#c83000'], up: 2, speed: 0.9, size: 0.045 }) }
    // A walking tune in the manner of Dalarna, made up for this.
    const TUNE = '69:.5 74:1 76:.5 77:.5 76:.5 74:1 72:.5 74:.5 76:.5 72:.5 69:1.5 69:.5 74:1 76:.5 77:.5 79:.5 81:1 79:.5 77:.5 76:.5 72:.5 74:1.5'
    const tub = at(0.32, 0.38, 0), close = at(0.02, 0.42, 0.05).toArray() as [number, number, number], FACE = V(last.x + 0.42, 0, last.z + 0.2), us = last.clone().add(V(0.1, 0.18, 0)).toArray() as [number, number, number]
    return {
      seconds: END,
      cues: [
        ...beat(0.4, 0.24, 6, (i) => { sound.hiss({ from: 2600, to: 900, dur: 0.12, vol: 0.09 }); sparks.burst(at(-0.5 + (i % 2 ? 0.2 : -0.2), 0.8, 0), { n: 7, colors: CHIPS, up: 1, speed: 0.7, size: 0.03 }) }),
        [DIVE, () => sound.glide(330, 660, { dur: 0.25, vol: 0.06 })], [DIVE + 0.5, () => splash(tub, 26)], ...beat(DIVE + 0.62, 0.1, 2, (i) => sound.note(52 + i * 5, { voice: 'glass', dur: 0.1, vol: 0.07 })), [RISE, () => splash(tub, 16)], [STAND, () => sound.note(57, { voice: 'wood', dur: 0.15, vol: 0.16 })],
        ...[74, 78, 81, 86, 90, 93].map((n, i): Cue => [STAND + 0.2 + i * 0.11, () => sound.note(n, { voice: 'glass', dur: 0.4, vol: 0.06 })]),
        [NEIGH - 0.15, () => sound.tune('86:.3 90:.3 86:.3 81:.6', { bpm: 420, voice: 'brass', vol: 0.05 })], [RUN - 0.1, () => { sound.note(38, { voice: 'wood', dur: 0.25, vol: 0.2 }); sound.note(45, { voice: 'wood', dur: 0.2, vol: 0.16, delay: 0.07 }); sparks.burst(DOOR.clone().setY(FLOOR + 0.2), { n: 18, colors: CHIPS, up: 1.2, speed: 1, size: 0.035 }) }],
        [RUN, () => sound.tune(TUNE, { bpm: 190, voice: 'brass', vol: 0.055 })], ...trot(RUN, 48),
        ...beat(RUN, 0.632, 10, (i) => { for (const n of [[50, 57], [50, 57], [48, 55], [45, 52], [50, 57], [53, 60], [48, 55], [45, 52], [50, 57], [50, 57]][i]) sound.note(n, { voice: 'organ', dur: 0.65, vol: 0.035 }) }),
        [STOOD, () => sound.note(50, { voice: 'wood', dur: 0.3, vol: 0.2 })], [LATE - 0.35, () => sound.tune('62:.5 62:.5', { bpm: 200, voice: 'wood', vol: 0.1 })], ...trot(LATE, 16, 0.1),
        [HOME, () => { const s = last.clone(); s.y += 0.2; splash(s, 40) }], ...[74, 78, 81, 86, 90, 93].map((n, i): Cue => [BLOOM - 0.45 + i * 0.09, () => sound.note(n, { voice: 'glass', dur: 0.4, vol: 0.06 })]), [BLOOM, () => { perform('midsummer', 'dalhalla'); sound.tune('74:.5 78:.5 81:.5 86:1.5', { bpm: 240, voice: 'brass', vol: 0.07 }) }],
        ...beat(GIANT - 0.75, 0.2, 3, (i) => sound.note(36 + i * 2, { voice: 'wood', dur: 0.2, vol: 0.2 })), [GIANT, () => sound.glide(90, 260, { dur: 0.5, vol: 0.09 })],
        [LAND, () => { sound.note(26, { voice: 'wood', dur: 1.2, vol: 0.34 }); sound.note(38, { voice: 'organ', dur: 0.8, vol: 0.12 }); sound.hiss({ from: 400, to: 90, dur: 0.7, vol: 0.18 }); sparks.burst(G.clone(), { n: 60, colors: ['#d9d3c4', '#b9b4aa', '#9fcb66'], up: 1.3, speed: 2.4, size: 0.08 }) }],
        // It goes through the county like a wave.
        ...beat(LAND + 0.1, 0.09, 10, (i) => { const k = (i + 1) / 11, x = lerp(G.x, MID[0], k), z = lerp(G.z, MID[1], k); sound.note(33 + i, { voice: 'wood', dur: 0.12, vol: 0.1 }); sparks.burst([x, y(x, z) + 0.05, z], { n: 9, colors: ['#9fcb66', '#d9d3c4'], up: 1.2, speed: 1.2, size: 0.05 }) }),
        ...beat(LAND + 1.45, 0.045, 10, (i) => sound.note(69 + ((i * 5) % 12), { voice: 'wood', dur: 0.05, vol: 0.09 })), chord(sound, LAND + 1.55, [50, 57, 62, 66, 69, 74], { dur: 2.4 }), [LAND + 1.55, () => sound.tune('81:.5 86:2', { bpm: 220, voice: 'brass', vol: 0.07 })],
      ],
      shots: [
        { at: 0, turn: -46, pitch: 22, near: 0.06, target: close }, { at: NEIGH, turn: -38, pitch: 20, near: 0.06, target: [close[0] + 0.12, close[1], close[2]] }, { at: RUN + 0.5, turn: -30, pitch: 26, near: 0.088, target: [2.8, close[1], 1] }, { at: RUN + 1.1, turn: -22, pitch: 32, near: 0.12, target: [3.0, 0.5, 1.5] },
        ...follow((t) => lead(t), RUN + 1.5, RUN + 3.4, (t) => ({ turn: lerp(-18, 2, part(t, RUN + 1.5, RUN + 3.4)), pitch: 36, near: lerp(0.15, 0.21, part(t, RUN + 1.5, RUN + 3.4)), off: [0.5, 0.2, 0] })),
        { at: RUN + 4.9, turn: -4, pitch: 48, near: 0.4, target: [-1.8, 0.6, -3.1] }, { at: STOOD - 0.2, turn: -4, pitch: 50, near: 0.38, target: [-1.6, 0.6, -3] }, { at: LATE + 0.35, turn: 10, pitch: 30, near: 0.14, target: [3.1, 0.6, 0.3] },
        ...follow((t) => late1(t), LATE + 0.7, HOME - 0.6, (t) => ({ turn: 24, pitch: 31, near: lerp(0.15, 0.1, part(t, LATE + 0.7, HOME - 0.6)), off: [0.05, 0.2, 0] })), { at: HOME - 0.1, turn: 14, pitch: 24, near: 0.075, target: us }, { at: BLOOM + 0.25, turn: 8, pitch: 24, near: 0.075, target: us },
        { at: GIANT - 0.5, turn: 32, pitch: 27, near: 0.36, target: [G.x - 2.2, 1, G.z - 2.6] }, { at: LAND + 0.15, turn: 32, pitch: 27, near: 0.36, target: [G.x - 2.2, 1, G.z - 2.6] }, { at: LAND + 1.5, turn: 0, pitch: 48, near: 0.4, target: [-1.9, 0.6, -3.3] }, { at: END, turn: -4, pitch: 47, near: 0.44, target: [-1.5, 0.6, -2.6] },
      ],
      light: (t) => ({ night: 0, ...SUNRISE, much: 0.35 * hold(t, 0, 1, END - 1, END) }),
      play(t) {
        clock.value = t
        // From a block to a horse, and head first into the red.
        const k = part(t, 0.3, CARVED); block.visible = k < 0.98; block.scale.set(1 - 0.12 * k, 1 - 0.3 * k, 1 - 0.3 * k)
        first.wood.visible = k > 0.35 && t < RISE - 0.1; first.coat.visible = t > RISE - 0.15; first.flowers.visible = t > STAND + 0.2; first.flowers.scale.set(1, 1, Math.max(0.01, pop(part(t, STAND + 0.2, FLOWERS))))
        const SIZE = 0.38, tip = t < RISE - 0.15 ? -Math.PI / 2 * ramp(t, DIVE, DIVE + 0.4) : Math.PI / 2 * (1 - ramp(t, RISE + 0.1, STAND)), BENCH = at(-0.5, 0.35, 0), STOOL = at(0.87, 0.13, 0), HALF = 0.57 * SIZE
        if (t < LEAP) {
          // Turned around its belly, or it would miss the tub.
          if (t < DIVE + 0.45) { const j = part(t, DIVE, DIVE + 0.45); p.copy(BENCH).lerp(tub, j); p.y = lerp(BENCH.y + HALF, tub.y + 0.12, j) + 0.42 * hop(j, 0, 1) } else if (t < RISE) { p.copy(tub); p.y = lerp(tub.y + 0.12, FLOOR - 0.35, part(t, DIVE + 0.45, DIVE + 0.65)) } else { const up = part(t, RISE, RISE + 0.15), o = part(t, RISE + 0.12, STAND); p.copy(tub).lerp(STOOL, o); p.y = lerp(lerp(FLOOR - 0.35, tub.y + 0.25, up), STOOL.y + HALF, o) + 0.22 * hop(o, 0, 1) }
          const proud = hold(t, NEIGH - 0.2, NEIGH, LEAP - 0.12, LEAP), shake = hold(t, FLOWERS + 0.05, FLOWERS + 0.12, NEIGH - 0.25, NEIGH - 0.15) * Math.sin(t * 34) * 0.14, a = tip + 0.35 * proud
          p.x += HALF * Math.sin(a) * ALONG[0]; p.z += HALF * Math.sin(a) * ALONG[1]; p.y -= HALF * Math.cos(a); p.y += 0.1 * proud; first.rotation.set(shake, TURN, a, 'YXZ')
        } else {
          const j = part(t, LEAP, LEAP + 0.45), g = part(t, LEAP + 0.45, STOOD - 2.4)
          if (j < 1) { lead(0, w).setY(y(w.x, w.z)); p.copy(STOOL).lerp(w, j); p.y += 0.3 * hop(j, 0, 1); lead(LEAP + 0.5, way).sub(w); first.rotation.set(0, lerp(TURN, Math.atan2(-way.z, way.x), j), 0.3 * Math.sin(j * Math.PI * 2), 'YXZ') }
          else { lead(t, p); way.copy(lead(t + 0.03, w)).sub(p); if (way.lengthSq() < 1e-8) way.set(1, 0, 0); p.lerp(PROUD, ramp(g, 0.93, 1)); const [up, lean] = hoof(t, 0, g < 1 ? 0.3 : 0); p.y = y(p.x, p.z) + up + 0.3 * hop(t, LAND + 1.1, LAND + 1.55); first.rotation.set(0, Math.atan2(-way.z, way.x) * (1 - ramp(g, 0.9, 1)), g < 1 ? lean : 0, 'YXZ') }
        }
        first.position.copy(p); first.scale.setScalar(lerp(SIZE, 0.36, ramp(t, LEAP + 0.4, LEAP + 1.4)))
        // He carves, looks up, and gets down when they come.
        const duck = hold(t, RUN, RUN + 0.2, RUN + 3.3, RUN + 3.7), cut = t < CARVED ? Math.sin(t * 24) : 0; carver.position.set(-0.94, 0.02 - 0.16 * duck, -0.36); carver.rotation.set(0.25 * duck, lerp(1.0, 0.7, duck), 0); cutL.rotation.x = lerp(-1.15, -2.7, duck); cutR.rotation.x = lerp(-1.25, -2.5, duck) + 0.28 * cut
        doors.forEach((d, i) => { d.rotation.y = (i ? 1 : -1) * (2.0 * ramp(t, RUN - 0.15, RUN + 0.08) + 0.15 * boing(t, RUN + 0.08, 22, 6)) })
        // The rest of the stock.
        for (const { home, curve, go, long, i, size, felt } of runs) {
          const k = part(t, go, go + long), u = k < 0.6 ? k * 1.12 : 0.672 + 0.328 * (1 - (1 - (k - 0.6) * 2.5) ** 1.4); let turn = 0, tip = 0
          curve.getPointAt(Math.min(1, u), p); const jump = u < 0.12 ? over(p) : 0; p.y = y(p.x, p.z)
          if (k < 1) { curve.getTangentAt(Math.min(1, u), way); const [up, lean] = hoof(t, i * 1.7, 0.3), low = 1 - Math.min(1, jump * 4); p.y += up * low + jump; tip = lean * low + (jump ? out(p) * -1.1 : 0); turn = lerp(Math.atan2(-way.z, way.x), 0, ramp(k, 0.9, 1)) } else { p.copy(home); const j = part(t, felt, felt + 0.5); p.y += 0.1 * hop(t, BLOOM + i * 0.002, BLOOM + 0.3 + i * 0.002) + 0.5 * hop(j, 0, 1); tip = 0.35 * Math.sin(j * Math.PI * 2) * (dice(i, 12) - 0.3) }
          const peek = hold(t, STOOD + 0.2, STOOD + 0.4, GIANT - 0.5, GIANT) * -0.5 * (home.z > MID[1] ? 1 : 0.6), { h, k: n } = kinds[i]
          crowds.get(h)!.put(n, p, q.setFromEuler(e.set(0, turn + peek, tip, 'YXZ')), size * pop(part(t, go - 0.05, go)))
        }
        for (const c of crowds.values()) c.send()
        // Bare wood, and in a hurry.
        const l = part(t, LATE, HOME - 0.35), red = ramp(t, HOME, HOME + 0.16), run = l > 0 && l < 1; late.visible = t > LATE - 0.05; late.wood.visible = red < 1; late.coat.visible = red > 0; late.coat.scale.set(1, Math.max(0.01, red), 1); late.flowers.visible = t > BLOOM - 0.5; late.flowers.scale.set(1, 1, Math.max(0.01, pop(part(t, BLOOM - 0.5, BLOOM))))
        late1(t, p); if (run) late1(t + 0.05, way).sub(p); else way.set(1, 0, 0); const [up, lean] = run ? hoof(t * 1.3, 0, 0.26) : [0, 0]
        late.position.copy(p); late.position.y += up + 0.16 * hop(t, BLOOM + 0.1, BLOOM + 0.45) + 0.5 * hop(t, LAND + last.distanceTo(G) / 19, LAND + last.distanceTo(G) / 19 + 0.5); late.rotation.set(Math.sin(t * 36) * 0.13 * hold(t, HOME + 0.25, HOME + 0.3, HOME + 0.5, HOME + 0.6), Math.atan2(-way.z, way.x) * (1 - ramp(l, 0.9, 1)), lean, 'YXZ'); late.scale.setScalar(0.33)
        // She has seen it go, and takes the bucket along.
        const spot = at(1.36, 0, -0.36), after = ramp(t, LATE + 0.15, LATE + 0.75), b = Math.min(t, HOME - 0.3) - 0.26, stop = ramp(t, HOME - 0.65, HOME - 0.25), speed = after * (1 - stop); late1(b, w); late1(b + 0.06, way).sub(w); w.lerp(FACE, stop); w.lerp(spot, 1 - after); const toward = Math.atan2(last.x + 0.05 - FACE.x, last.z - FACE.z)
        painter.position.copy(w).setY(y(w.x, w.z) + 0.05 * Math.abs(Math.sin(t * 15)) * speed + 0.09 * Math.abs(Math.sin(t * 8)) * hold(t, BLOOM + 0.1, BLOOM + 0.2, END - 0.4, END)); painter.scale.setScalar(lerp(S, 0.66, after)); const head = lerp(-0.95 + TURN, Math.atan2(way.x, way.z), after); painter.rotation.y = lerp(head, head + Math.atan2(Math.sin(toward - head), Math.cos(toward - head)), stop)
        const throws = hold(t, HOME - 0.2, HOME - 0.02, HOME + 0.3, HOME + 0.5), cheer = ramp(t, BLOOM, BLOOM + 0.2), dab = Math.max(hold(t, STAND + 0.1, STAND + 0.25, FLOWERS, FLOWERS + 0.2), hold(t, HOME + 0.45, HOME + 0.6, BLOOM - 0.1, BLOOM)); armR.rotation.x = -0.5 - 0.85 * dab - 0.25 * dab * Math.sin(t * 22) - 2.1 * Math.max(cheer, hold(t, NEIGH, NEIGH + 0.2, RUN + 2, RUN + 2.4)); armL.rotation.x = -0.35 * after - 1.1 * throws - 2.2 * cheer
        stains.visible = t > HOME + 0.1; full.visible = t < HOME - 0.05
        // The bucket hangs from her hand from the moment she takes it, and is put down when it is empty.
        const held = ramp(t, LATE + 0.05, LATE + 0.25) * (1 - ramp(t, HOME + 0.3, HOME + 0.45)), s = painter.scale.x, reachY = 0.325 - 0.185 * Math.cos(armL.rotation.x), reachZ = -0.185 * Math.sin(armL.rotation.x); painter.updateMatrix(); p.set(-0.105, reachY, reachZ).applyMatrix4(painter.matrix); const lift = 0.185 * s * 1.1 * (1 - throws); p.y -= lift
        bucket.scale.setScalar(1.1 * s); if (t < HOME) w.copy(BUCKET); else w.set(FACE.x + 0.14, 0, FACE.z + 0.12); w.y = y(w.x, w.z); bucket.position.copy(w).lerp(p, held); bucket.rotation.set(1.5 * throws * held, painter.rotation.y * held, 0, 'YXZ')
        blobs.forEach((o, i) => { const k = part(t, HOME - 0.14 + 0.07 * dice(i, 31), HOME + 0.06 + 0.07 * dice(i, 31)); o.visible = k > 0 && k < 1; o.position.set(lerp(FACE.x - 0.1, last.x + 0.24 * (dice(i, 32) - 0.5), k), last.y + lerp(0.2, 0.08 + 0.26 * dice(i, 33), k) + 0.1 * hop(k, 0, 1), lerp(FACE.z - 0.05, last.z + 0.06, k)) })
        // Concrete, and 67 tonnes of it.
        const warm = hold(t, GIANT - 0.8, GIANT - 0.6, GIANT - 0.1, GIANT), flat = boing(t, LAND, 18, 6); giant.position.set(G.x, G.y + 1.5 * hop(t, GIANT, LAND), G.z); giant.rotation.z = 0.1 * warm * Math.sin(t * 15) + 0.25 * Math.sin(part(t, GIANT, LAND) * Math.PI * 2); giant.scale.set(1.5 * (1 + 0.1 * flat), 1.5 * (1 - 0.18 * flat - 0.08 * ramp(t, GIANT - 0.25, GIANT - 0.05) * (1 - ramp(t, GIANT - 0.05, GIANT + 0.05))), 1.5 * (1 + 0.1 * flat))
      },
    }
  },
})
