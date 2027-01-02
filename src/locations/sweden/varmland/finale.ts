import * as T from 'three'
import { boing, dice, hold, hop, lerp, part, pop, ramp } from '@/engine/ease'
import type { Kit } from '@/engine/kit'
import { spell } from '@/engine/letters'
import { defineFinale, type Cue } from '@/engine/party'
import { V, band, beat, chord, pace, pen, steer } from '@/engine/stagecraft'
import { doll, limb } from '../shared'
import { ground } from './ground'
import { goose } from './models'
import { NAME, OPEN_D, floor, phone, quiet, spans } from './stage'

const INK = '#24405a', PAPER = '#fdf8ea', THICK = 0.044, LONG = 0.28, DEEP = 0.18
/** Books she wrote, oldest first. The one about the boy is the one on the desk. */
const BOOKS = [['GÖSTA BERLINGS SAGA', '#8c2f2a'], ['JERUSALEM', '#3f6b57'], ['LILJECRONAS HEM', '#b5742c'], ['KÖRKARLEN', '#3b3a55'], ['KEJSARN AV PORTUGALLIEN', '#6b3f6e'], ['MÅRBACKA', '#2f6f86']] as const
/** A book that flies along +x with its covers for wings. `open` 1 is spread out, 0 is shut, with the back of it on top. */
function volume(kit: Kit, p: T.Object3D, title: string, cloth: string) {
  const g = kit.live(p), back = kit.live(g), halves = [-1, 1].map((s) => { const h = kit.live(g); kit.box(h, PAPER, LONG - 0.014, 0.015, DEEP - 0.01, 0, 0, (s * (DEEP - 0.01)) / 2); kit.box(h, cloth, LONG, 0.006, DEEP, 0, 0.015, (s * DEEP) / 2); for (const z of [0.02, DEEP - 0.02]) kit.box(h, '#e7c36a', LONG - 0.03, 0.001, 0.004, 0, 0.021, s * z); return { h, s } })
  kit.box(back, cloth, LONG, 0.006, THICK, 0, -0.003, 0); for (const x of [-1, 1]) kit.box(back, '#e7c36a', 0.004, 0.001, THICK, x * (LONG / 2 - 0.012), 0.003, 0)
  const name = kit.sign(back, title, 0.034, 0, 0.0045, 0, { bg: cloth, ink: '#fbe3a2', font: '700 84px Georgia, serif' }); name.rotation.x = -Math.PI / 2; name.scale.x = Math.min(1, 0.235 / (0.034 * (0.7 + title.length * 0.5)))
  return Object.assign(g, { pose(open: number, beat = 0) { back.position.y = lerp(0.006, 0.016, open); for (const { h, s } of halves) h.rotation.x = s * ((1 - open) * (Math.PI / 2) + open * (0.1 - 0.6 * Math.sin(beat))) } })
}

// ---------- paper figures, flat, seen from the front ----------
type P2 = [number, number]
const flat = (kit: Kit, p: T.Object3D, c: string, pts: P2[], z = 0, k = 1) => kit.cut(p, c, pts.map(([x, y]): P2 => [x * k, y * k]), 0.004, 0, 0, 0.003 + z * 0.0025)
const round = (kit: Kit, p: T.Object3D, c: string, x: number, y: number, r: number, z = 0, ry = r) => flat(kit, p, c, Array.from({ length: 16 }, (_, i): P2 => [x + r * Math.cos(i * 0.3927), y + ry * Math.sin(i * 0.3927)]), z)
const box = (kit: Kit, p: T.Object3D, c: string, x: number, y: number, w: number, h: number, z = 0) => flat(kit, p, c, [[x - w / 2, y], [x + w / 2, y], [x + w / 2, y + h], [x - w / 2, y + h]], z)
const spruce = (kit: Kit, p: T.Object3D, x: number, h: number, c: string, z = 0) => { box(kit, p, '#6b4a35', x, 0, h * 0.07, h * 0.2, z); flat(kit, p, c, [[-0.3, 0.14], [-0.14, 0.36], [-0.23, 0.36], [-0.1, 0.58], [-0.16, 0.58], [0, 1], [0.16, 0.58], [0.1, 0.58], [0.23, 0.36], [0.14, 0.36], [0.3, 0.14]].map(([a, b]): P2 => [x + a * h, b * h]), z) }
const birch = (kit: Kit, p: T.Object3D, x: number, h: number, c: string, z = 0) => { round(kit, p, c, x, h * 0.66, h * 0.22, z, h * 0.34); box(kit, p, '#fffdf5', x, 0, h * 0.06, h * 0.62, z + 1); for (const y of [0.12, 0.27, 0.42]) box(kit, p, '#4a4440', x + h * 0.012, h * y, h * 0.03, h * 0.025, z + 2) }
const gable = (kit: Kit, p: T.Object3D, wall: string, roof: string, x: number, w: number, h: number, z = 0) => { box(kit, p, wall, x, 0, w, h, z); flat(kit, p, roof, [[x - w * 0.58, h], [x + w * 0.58, h], [x + w * 0.44, h * 1.55], [x - w * 0.44, h * 1.55]], z + 1) }
const SPRUCE = ['#26543f', '#2f6148', '#3a6a45']
/** What unfolds behind each letter: the country all her stories are from. */
const SCENES: ((kit: Kit, p: T.Object3D) => void)[] = [
  (k, p) => { spruce(k, p, -0.035, 0.17, SPRUCE[0]); spruce(k, p, 0.035, 0.13, SPRUCE[2], 1); spruce(k, p, 0.002, 0.1, SPRUCE[1], 2) },
  (k, p) => { birch(k, p, 0.045, 0.16, '#eeb02c'); gable(k, p, '#a5402e', '#5b5560', -0.012, 0.08, 0.045, 1); box(k, p, '#fffdf5', -0.03, 0.014, 0.016, 0.018, 3); box(k, p, '#fffdf5', 0.008, 0, 0.018, 0.03, 3) },
  (k, p) => { box(k, p, '#fffaf0', 0.018, 0, 0.07, 0.05); flat(k, p, '#4d4a50', [[-0.02, 0.05], [0.058, 0.05], [0.048, 0.08], [-0.02, 0.08]], 1); box(k, p, '#fffaf0', -0.03, 0, 0.034, 0.095, 1); flat(k, p, '#4d4a50', [[-0.05, 0.095], [-0.01, 0.095], [-0.03, 0.175]], 2); for (const x of [0, 0.022, 0.044]) box(k, p, '#5f7f96', x, 0.014, 0.009, 0.024, 2); round(k, p, '#e2b04a', -0.03, 0.078, 0.008, 2) },
  (k, p) => { box(k, p, '#f1e0ae', 0, 0, 0.17, 0.085); flat(k, p, '#4d4648', [[-0.093, 0.085], [0.093, 0.085], [0.06, 0.135], [-0.06, 0.135]], 1); for (const x of [-0.035, 0.035]) box(k, p, '#8f5a48', x, 0.13, 0.012, 0.03); for (let i = 0; i < 6; i++) box(k, p, '#5f7f96', -0.068 + i * 0.0272, 0.055, 0.012, 0.018, 1); box(k, p, '#fffdf5', 0, 0.042, 0.11, 0.008, 2); for (const x of [-0.05, -0.022, 0.022, 0.05]) box(k, p, '#fffdf5', x, 0, 0.007, 0.042, 2); box(k, p, '#3f5f4c', 0, 0, 0.018, 0.034, 1) },
  (k, p) => { spruce(k, p, 0.022, 0.15, SPRUCE[1]); birch(k, p, -0.022, 0.12, '#d9742c', 1) },
  // Jan, the emperor of Portugallia, with a stick and a crown.
  (k, p) => { birch(k, p, 0.045, 0.17, '#f3c948'); spruce(k, p, -0.045, 0.13, SPRUCE[2]); flat(k, p, '#5a3d78', [[-0.024, 0.012], [0.024, 0.012], [0.014, 0.062], [-0.014, 0.062]], 2); for (const x of [-0.009, 0.009]) box(k, p, '#3a2f2a', x, 0, 0.01, 0.014, 2); round(k, p, '#f0c09a', 0, 0.073, 0.0135, 2); round(k, p, '#e9e4da', 0, 0.063, 0.01, 3, 0.009); flat(k, p, '#eeb02c', [[-0.015, 0.082], [0.015, 0.082], [0.019, 0.108], [0.008, 0.096], [0, 0.112], [-0.008, 0.096], [-0.019, 0.108]], 3); box(k, p, '#7c4f33', 0.03, 0, 0.005, 0.07, 3) },
  (k, p) => { gable(k, p, '#a5402e', '#5b5560', 0.02, 0.07, 0.05, 1); box(k, p, '#fffdf5', 0.02, 0, 0.02, 0.032, 3); spruce(k, p, -0.035, 0.16, SPRUCE[0]) },
  (k, p) => { spruce(k, p, 0.03, 0.18, SPRUCE[1]); spruce(k, p, -0.032, 0.12, SPRUCE[0], 1); birch(k, p, 0.0, 0.1, '#eeb02c', 2) },
]
const HORSE: P2[] = [[-0.05, 0.03], [-0.066, 0.004], [-0.058, 0.002], [-0.038, 0.024], [-0.03, 0.026], [0.018, 0.024], [0.046, 0.006], [0.052, 0.01], [0.034, 0.032], [0.05, 0.05], [0.068, 0.046], [0.071, 0.054], [0.052, 0.07], [0.046, 0.076], [0.044, 0.069], [0.02, 0.052], [-0.03, 0.053], [-0.046, 0.05], [-0.07, 0.038], [-0.068, 0.032]]
const WOLF: P2[] = [[-0.034, 0.016], [-0.046, 0.001], [-0.04, 0.0], [-0.024, 0.014], [0.014, 0.014], [0.034, 0.002], [0.038, 0.006], [0.026, 0.02], [0.034, 0.027], [0.052, 0.022], [0.054, 0.026], [0.04, 0.032], [0.056, 0.033], [0.055, 0.037], [0.038, 0.043], [0.033, 0.052], [0.029, 0.043], [0.014, 0.033], [-0.026, 0.032], [-0.056, 0.02], [-0.058, 0.014]]

export default defineFinale({
  text: '[Selma Lagerlöf](selma) set her first novel here in Värmland. In it a pack of wolves comes after a sledge, and Gösta Berling throws them a French novel in red leather. One of them catches it in his mouth. It was borrowed, too.',
  source: 'https://www.gutenberg.org/ebooks/56158',

  // The author gets no further than crumpled paper, and falls asleep next to an empty book. In her dream a goose lands by the ink, and her other books come flying behind it like the rest of the flock. They prop the empty one up, the boy on the goose writes the name in it, and behind every letter a piece of her stories unfolds. Wolves too, but those can be given a book. Then it falls shut flat, which wakes her.
  show(stage) {
    const { kit, root, sound, sparks } = stage, m = ground().spot('marbacka')
    const NOD = 1.9, LAND = 2.9, DIP = 3.35, OFF = 3.85, GO = 5.0, DONE = 10.5, SLEDGE = 10.3, THROW = 11.75, CAUGHT = 12.2, HALT = 12.9, LEAVE = 13.1, FALL = 14.5, WAKE = 14.65, LOOK = 15.3, JOY = 16.5, END = 19.3
    const X = m.x, Z = m.z + 1.3; quiet(stage, X - 3.5, X + 3.5, Z - 3, Z + 4, stage.target('marbacka'))

    // ---------- the desk in the garden ----------
    const TOP = 0.305, desk = kit.live(root, X, floor(X, Z), Z); kit.box(desk, '#8a5a3a', 1.86, 0.035, 0.82, 0, 0.27, 0); for (const a of [-1, 1]) for (const b of [-1, 1]) kit.box(desk, '#74492e', 0.05, 0.6, 0.05, a * 0.86, -0.33, b * 0.34); kit.box(desk, '#7c4f33', 1.74, 0.06, 0.72, 0, 0.21, 0); for (const x of [-0.5, 0.5]) kit.ball(desk, '#d9a94a', 0.014, x, 0.24, 0.365)
    const WELL = V(-0.36, TOP, 0.24); kit.disk(desk, '#3f6f9a', 0.04, 0.045, WELL.x, TOP, WELL.z, 0.027, 14); kit.disk(desk, INK, 0.023, 0.003, WELL.x, TOP + 0.044, WELL.z, 0.023, 14)
    kit.disk(desk, '#f4efe3', 0.033, 0.05, -0.82, TOP, 0.0, 0.04, 14); kit.disk(desk, '#4a2f20', 0.032, 0.003, -0.82, TOP + 0.049, 0.0, 0.032, 14)
    for (const [i, a] of [0.12, -0.08, 0.03].entries()) kit.box(desk, i % 2 ? '#f3ecd9' : PAPER, 0.24, 0.003, 0.3, -0.52 + i * 0.006, TOP + i * 0.003, -0.2).rotation.y = a
    const selma = doll(kit, desk, '#5d3f6b', { skirt: '#5d3f6b', hair: '#b9aca0' }), hands = [-1, 1].map((k) => limb(kit, selma, '#5d3f6b', k)); kit.ball(selma, '#b9aca0', 0.05, 0, 0.55, -0.02); kit.ball(selma, '#fbf6ea', 0.05, 0, 0.34, 0.07, 0.025, 0.03); const nib = kit.rod(hands[0], '#f4efe3', [-0.02, -0.2, 0.0], [-0.06, -0.06, 0.1], 0.008); nib.name = 'pen'
    const spot = kit.live(selma); kit.ball(spot, INK, 0.014, 0.046, 0.402, 0.07, 0.014, 0.01) // what sleeping on wet ink does
    const balls = Array.from({ length: 10 }, (_, i) => { const g = kit.live(root); for (let k = 0; k < 4; k++) kit.box(g, k % 2 ? PAPER : '#efe7d3', 0.055, 0.05, 0.05, (dice(i, k) - 0.5) * 0.03, -0.025, (dice(i, k + 4) - 0.5) * 0.03).rotation.set(k * 1.1, i + k, k * 0.7); const x = X - 0.55 + (dice(i, 1) - 0.5) * 0.9, z = Z + 0.56 + 0.3 * dice(i, 2), home = V(x, floor(x, z) + 0.025, z); return { g, home, from: i === 8 ? 0.6 : i === 9 ? 1.25 : -9, i } })
    const zzz = [0, 1, 2].map((i) => { const q = kit.live(root); kit.sign(q, 'z', 0.12 + i * 0.03, 0, 0, 0, { bg: '#00000000', ink: '#ffffff', font: 'italic 900 118px Georgia, serif' }); (q.children[0] as unknown as { material: { transparent: boolean } }).material.transparent = true; return q })

    // ---------- the empty book: `page` has x to the right, y up the paper and z out of it ----------
    const BX = 0.17, FRONT = 0.27, WIDE = 0.9, TALL = 0.5, plate = kit.live(desk, BX, TOP, FRONT), page = kit.live(plate, 0, 0.0265, -TALL / 2); page.rotation.x = -Math.PI / 2
    kit.box(plate, '#2f5f86', WIDE, 0.012, TALL, 0, 0, -TALL / 2); for (const s of [-1, 1]) { kit.box(plate, '#efe6cf', WIDE / 2 - 0.012, 0.01, TALL - 0.02, (s * (WIDE - 0.02)) / 4, 0.01, -TALL / 2); kit.box(plate, PAPER, WIDE / 2 - 0.02, 0.0065, TALL - 0.03, (s * (WIDE - 0.03)) / 4, 0.02, -TALL / 2) } kit.box(plate, '#d8ccb0', 0.004, 0.0005, TALL - 0.03, 0, 0.0262, -TALL / 2)
    const name = spell(NAME, stage, OPEN_D), S = 0.83 / name.wide, LOW = -0.112, text = kit.live(page, 0, LOW, 0.001); text.scale.setScalar(S)
    const line = pen(name.strokes, 0.3), ink = band(text, name.strokes, line.starts, new T.MeshStandardMaterial({ color: INK, roughness: 1, side: T.DoubleSide }), { half: 0.082, z: 0.01 }), ends = spans(name.strokes)
    const written = (t: number) => pace(t, GO, DONE, 0.05) * line.long, when = (d: number) => { let t = GO; while (written(t) < d && t < DONE) t += 0.02; return t }
    const ready = ends.map((_, k) => when(Math.max(...name.strokes.map((s, i) => (s.letter === k ? line.starts[i] + s.long : 0)))))
    const pops = SCENES.map((build, k) => { const g = kit.live(page, ((ends[k][0] + ends[k][1]) / 2) * S, 0.034, 0); build(kit, g); return { g, at: ready[k] - 0.1 } })

    // ---------- the sledge, and the wolves that want it ----------
    const actor = (build: (p: T.Object3D) => void) => { const hinge = kit.live(page), g = kit.live(hinge, 0, 0, 0.008); build(g); return { hinge, g } }, ROW = -0.002, BIG = 1.15
    const sledge = actor((p) => {
      flat(kit, p, '#8a4a2c', [[-0.045, 0.014], [0.03, 0.014], [0.046, 0.034], [0.034, 0.032], [0.02, 0.022], [-0.022, 0.024], [-0.05, 0.05], [-0.056, 0.048]], 2, 1.1); flat(kit, p, '#3a2a22', [[-0.06, 0.003], [0.045, 0.003], [0.06, 0.014], [0.055, 0.016], [0.042, 0.007], [-0.06, 0.007]], 1, 1.1)
      for (const [x, c, hair] of [[-0.02, '#b84a5a', '#e0b866'], [0.008, '#2f5a46', '#4a3226']] as const) { flat(kit, p, c, [[x - 0.014, 0.022], [x + 0.014, 0.022], [x + 0.009, 0.058], [x - 0.009, 0.058]], x > 0 ? 1 : 0); round(kit, p, hair, x - 0.002, 0.071, 0.0125, 0); round(kit, p, '#f0c09a', x + 0.002, 0.068, 0.0105, 1) }
      flat(kit, p, '#5a3d2c', [[0.04, 0.03], [0.12, 0.04], [0.12, 0.043], [0.04, 0.034]], 1)
    }), horse = kit.live(sledge.g, 0.145, 0, 0); flat(kit, horse, '#2b2730', HORSE, 0, 1.15); round(kit, horse, '#e2b04a', 0.03, 0.05, 0.005, 2)
    const wolves = Array.from({ length: 4 }, (_, i) => actor((p) => { flat(kit, p, ['#565c66', '#6a7079', '#4b515b', '#616770'][i], WOLF, i % 2, 1.15); round(kit, p, '#ffd25a', 0.044, 0.0435, 0.0026, 2) }))
    const loot = actor((p) => { for (const s of [-1, 1]) { flat(kit, p, '#b02a2a', [[0, 0], [s * 0.022, 0.006], [s * 0.022, 0.034], [0, 0.028]], 0); flat(kit, p, PAPER, [[0, 0.003], [s * 0.019, 0.008], [s * 0.019, 0.032], [0, 0.027]], 1) } })

    // ---------- the goose, the boy with the pen, and the flock of books ----------
    const white = goose(kit, root, { coat: '#fbfaf6', belly: '#ffffff', wing: '#e4e2dc' }), boy = doll(kit, white, '#3f78b5', { trousers: '#c9a03a', hair: '#e8c463' }), reach = [-1, 1].map((k) => limb(kit, boy, '#3f78b5', k)); boy.position.set(0.02, 0.0, 0); boy.rotation.y = Math.PI / 2; boy.scale.setScalar(0.52); kit.ball(boy, '#c8402f', 0.095, 0, 0.5, -0.01, 0.06); const tip = kit.cone(boy, '#c8402f', 0.07, 0.17, 0, 0.51, -0.02, 8); tip.rotation.x = -0.6
    // The pen is a feather of the goose, and stands on its point.
    const quill = kit.live(root), vane = kit.live(quill); kit.rod(quill, '#fff6df', [0, 0, 0], [0, 0.92, 0], 0.018); kit.cone(quill, INK, 0.024, 0.09, 0, 0, 0, 6).rotation.x = Math.PI; quill.children.at(-1)!.position.y = 0.09; for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const b = kit.ball(vane, i % 2 ? '#ffffff' : '#eceae2', 0.075 - Math.abs(i - 4) * 0.007, s * 0.035, 0.42 + i * 0.062, 0, 0.05, 0.01); b.rotation.z = s * -0.7 }
    const feet = Array.from({ length: 11 }, (_, i) => { const f = kit.live(page), k = i / 10; for (const a of [-0.55, 0, 0.55]) kit.box(f, INK, 0.0042, 0.02, 0.0012, 0, 0, 0).rotation.z = a; f.position.set(0.38 - k * 0.7, -0.205 - 0.014 * (i % 2), 0.0006); f.rotation.z = Math.PI / 2 + 0.25 * Math.sin(i * 2); return { f, k } })
    const feather = kit.live(root); kit.ball(feather, '#ffffff', 0.07, 0, 0, 0, 0.008, 0.02); kit.rod(feather, '#fff6df', [-0.1, 0, 0], [0.06, 0, 0], 0.003)

    desk.updateMatrixWorld(true)
    const at = (x: number, y: number, z: number) => desk.localToWorld(V(x, y, z)), UP = V(0, 1, 0), LEAN = Math.atan((BOOKS.length * THICK) / (FRONT + 0.12)), SHUT = new T.Quaternion().setFromAxisAngle(V(1, 0, 0), Math.PI / 2)
    // Each slides in below the page and lifts it a notch. Afterwards they are a pile on the other end of the desk.
    const flock = BOOKS.map(([title, cloth], i) => {
      const g = volume(kit, root, title, cloth), arrive = 3.2 + i * 0.25, go = 13.35 + (BOOKS.length - 1 - i) * 0.13, slot = at(BX + (dice(i, 1) - 0.5) * 0.03, TOP + (i + 0.5) * THICK, -0.12), pile = at(0.765 + (dice(i, 2) - 0.5) * 0.02, TOP + (BOOKS.length - 0.5 - i) * THICK, 0.06 + (dice(i, 3) - 0.5) * 0.02), side = i % 2 ? 1 : -1
      const come = new T.CatmullRomCurve3([at(3.2 + 0.1 * i, 2.1, -1.2), at(1.5, 1.35 + 0.12 * side, 0.5), at(0.3, 0.95 + 0.1 * side, 0.35), at(-0.25, 0.95, -0.15), at(BX - 0.1, 0.72 + 0.02 * i, -0.36), slot], false, 'centripetal'), leave = new T.CatmullRomCurve3([slot, at(BX + 0.1, 0.72, -0.34), at(0.62, 0.98, -0.15), at(0.77, 0.85, 0.05), pile], false, 'centripetal')
      return { g, arrive, go, come, leave, flat: SHUT.clone(), turned: new T.Quaternion().setFromAxisAngle(UP, (dice(i, 4) - 0.5) * 0.22).multiply(SHUT) }
    })
    /** How many of them are under the page, and so how steep it is. */
    const lean = (t: number) => { const n = flock.reduce((a, b) => a + pop(part(t, b.arrive - 0.12, b.arrive + 0.12)), 0) / flock.length; return Math.atan(Math.tan(LEAN) * n) * (1 - part(t, FALL - 0.2, FALL) ** 2) + 0.05 * Math.abs(boing(t, FALL, 22, 9)) }
    plate.rotation.x = LEAN; desk.updateMatrixWorld(true)
    const TILT = page.getWorldQuaternion(new T.Quaternion()), OUT = V(0, 0, 1).applyQuaternion(TILT), on = (x: number, y: number, z: number, o = V()) => page.localToWorld(o.set(x, y, z)), paper = page.matrixWorld.clone(), stay = (x: number, y: number, z: number, o = V()) => o.set(x, y, z).applyMatrix4(paper)
    const p = V(), w = V(), hand = V(), out = V(), q = new T.Quaternion()
    /** Where the white one is while it writes: above and to the right of its own pen, as a hand would be. */
    const writing = (t: number, o = V()) => { const v = V(); for (let i = -3; i <= 3; i++) v.add(line.at(written(t + i * 0.05), p)); v.divideScalar(7); return stay((v.x + 0.62) * S, LOW + (v.y + 0.05) * S, (v.z + 0.85) * S, o) }
    const GOOSE = 0.32, well = at(WELL.x, TOP + 0.045, WELL.z), perch = at(WELL.x - 0.17, TOP + 0.04, WELL.z + 0.0), START = at(3.0, 2.3, -1.0), path = new T.CatmullRomCurve3([START, at(1.3, 1.3, 0.7), at(0.1, 0.75, 0.5), perch]), away = new T.CatmullRomCurve3([perch, at(-0.75, 0.75, 0.3), at(-0.55, 1.0, -0.1), writing(GO)], false, 'centripetal')
    const WALK = -0.198, DOWN = stay(0.42, WALK, 0.04), gone = new T.CatmullRomCurve3([stay(-0.34, WALK, 0.04), at(-0.5, 0.8, 0.5), at(0.3, 1.25, 0.3), at(2.2, 2.3, -1.6)], false, 'centripetal')

    // “Ack Värmeland, du sköna”, which everybody here knows by heart.
    const TUNE = '64:1 69:2 71:1 72:2 74:1 76:3 76:2 76:1 77:2 77:1 77:2 77:1 76:5 76:1 74:2 74:1 74:2 74:1 72:2 74:1 72:2 72:1 71:2 71:1 71:2 71:1 69:5', high = TUNE.replace(/\d+(?=:)/g, (n) => String(+n + 12)), BPM = 312, BAR = 180 / BPM, BASS = [45, 45, 52, 52, 50, 50, 45, 45, 50, 50, 45, 45, 52, 52, 45]
    const honk = (s: number, k = 0, v = 0.06): Cue => [s, () => { sound.glide(430 + k * 45, 300 + k * 20, { dur: 0.2, vol: v, type: 'triangle' }) }], scratch = (s: number): Cue => [s, () => sound.hiss({ from: 5200, to: 3600, dur: 0.12, vol: 0.05 })], crumple = (s: number): Cue => [s, () => sound.hiss({ from: 2400, to: 3600, dur: 0.22, vol: 0.12 })]
    const desky = (x: number, y: number, z: number): [number, number, number] => at(x, y, z).toArray()
    return {
      seconds: END,
      cues: [
        scratch(0.1), scratch(0.27), scratch(0.44), crumple(0.58), scratch(0.95), scratch(1.1), crumple(1.23), [NOD - 0.3, () => sound.glide(330, 190, { dur: 0.6, vol: 0.05 })], [NOD + 0.4, () => sound.note(48, { voice: 'wood', dur: 0.2, vol: 0.16 })],
        honk(2.4, 0), honk(2.65, 1), [LAND, () => sound.note(43, { voice: 'wood', dur: 0.15, vol: 0.14 })], [DIP, () => { sound.glide(500, 1200, { dur: 0.12, vol: 0.09 }); sparks.burst(well, { n: 10, colors: [INK, '#3f6f9a'], up: 0.7, speed: 0.3, size: 0.01, spread: 0.01 }) }],
        ...flock.flatMap(({ arrive }, i): Cue[] => [[arrive - 0.5, () => sound.hiss({ from: 900, to: 2200, dur: 0.3, vol: 0.05 })], [arrive, () => { sound.note(45 + i * 2, { voice: 'wood', dur: 0.12, vol: 0.18 }) }]]),
        [GO - 0.2, () => sound.tune(high, { bpm: BPM, voice: 'glass', vol: 0.085 })], ...BASS.map((n, i): Cue => [GO - 0.2 + 60 / BPM + i * BAR, () => { sound.note(n, { voice: 'organ', dur: BAR, vol: 0.055 }); sound.note(n + 12, { voice: 'wood', dur: 0.1, vol: 0.05 }) }]),
        ...name.strokes.map((s, i): Cue => [when(line.starts[i]), () => sound.hiss({ from: 3400, to: 5200, dur: Math.min(0.5, s.long * 0.2), vol: 0.04 })]), ...pops.map(({ at: s }, i): Cue => [s, () => { sound.hiss({ from: 1400, to: 3000, dur: 0.14, vol: 0.09 }); sound.note([57, 60, 64, 69][i % 4], { voice: 'wood', dur: 0.08, vol: 0.1 }) }]),
        ...beat(SLEDGE + 0.1, 0.16, 15, (i) => sound.note(93 + (i % 2) * 3, { voice: 'glass', dur: 0.06, vol: 0.03 })), [SLEDGE + 0.55, () => sound.glide(300, 520, { dur: 0.5, vol: 0.05 })], [THROW, () => sound.glide(500, 1100, { dur: 0.3, vol: 0.06 })], [CAUGHT, () => { sound.note(50, { voice: 'wood', dur: 0.1, vol: 0.2 }); sound.hiss({ from: 2000, to: 1200, dur: 0.1, vol: 0.12 }) }],
        honk(LEAVE, 2), ...flock.map(({ go }): Cue => [go + 0.6, () => sound.note(50, { voice: 'wood', dur: 0.08, vol: 0.12 })]), [FALL, () => { sound.note(36, { voice: 'wood', dur: 0.35, vol: 0.34 }); sound.hiss({ from: 900, to: 300, dur: 0.3, vol: 0.2 }); for (const x of [-0.3, 0.17, 0.6]) sparks.burst(at(x, TOP + 0.02, FRONT), { n: 7, colors: ['#fff6df', '#e9dcc0'], up: 0.5, speed: 0.4, size: 0.014, spread: 0.1 }) }],
        [WAKE, () => sound.glide(220, 620, { dur: 0.25, vol: 0.07 })], [LOOK + 0.1, () => sound.glide(300, 420, { dur: 0.5, vol: 0.05 })], [JOY, () => sound.tune('69:.5 73:.5 76:.5 81:.5 80:.5 81:2', { bpm: 230, voice: 'glass', vol: 0.09 })], chord(sound, JOY + 0.65, [45, 57, 61, 64, 69], { dur: 1.8 }), honk(END - 0.9, 1, 0.03), honk(END - 0.7, 0, 0.03),
      ],
      shots: phone([
        { at: 0, turn: -8, pitch: 22, near: 0.06, target: desky(-0.2, 0.42, 0) }, { at: NOD, turn: -6, pitch: 24, near: 0.056, target: desky(-0.1, 0.42, 0) }, { at: OFF, turn: -4, pitch: 30, near: 0.046, target: desky(0, 0.42, 0) }, { at: GO + 0.2, turn: -4, pitch: 36, near: 0.03, target: desky(0.1, 0.43, 0.05) },
        { at: DONE - 1, turn: 2, pitch: 34, near: 0.029, target: desky(0.18, 0.45, 0.05) }, { at: HALT, turn: 4, pitch: 32, near: 0.0285, target: desky(0.18, 0.45, 0.05) }, { at: FALL - 0.1, turn: 2, pitch: 34, near: 0.046, target: desky(0.1, 0.42, 0) }, { at: LOOK, turn: -2, pitch: 36, near: 0.047, target: desky(0.1, 0.42, -0.04) }, { at: END, turn: 1, pitch: 40, near: 0.041, target: desky(0.16, 0.38, 0) },
      ], 0.04),
      light: (t) => { const dream = hold(t, NOD, OFF, FALL - 0.6, WAKE); return { night: 0.22 * dream, sky: ['#5d5fa8', '#ffc09a'], sun: '#ffc48c', much: 0.4 * hold(t, 0, 1, END - 1, END) + 0.45 * dream } },
      play(t) {
        // Two lines, two paper balls, and then her head goes down. The bang wakes her, and she has to read it upside down.
        const down = ramp(t, NOD, NOD + 0.5) * (1 - ramp(t, WAKE - 0.1, WAKE + 0.2)), yawn = hold(t, NOD - 0.5, NOD - 0.25, NOD, NOD + 0.2), write = (hold(t, 0, 0.05, 0.5, 0.58) + hold(t, 0.9, 0.95, 1.15, 1.22)) * Math.sin(t * 34), fling = hop(t, 0.5, 0.85) + hop(t, 1.15, 1.5), look = hold(t, LOOK, LOOK + 0.35, JOY - 0.15, JOY + 0.1), joy = ramp(t, JOY, JOY + 0.25), start = hop(t, WAKE, WAKE + 0.35)
        selma.scale.setScalar(0.92); selma.position.set(-0.52 + 0.2 * look + 0.08 * joy, 0.1 + 0.006 * Math.sin(t * 2.2) * down + 0.06 * start + 0.05 * look + 0.05 * Math.abs(Math.sin(t * 8)) * joy * (1 - ramp(t, END - 1.3, END - 0.6)), -0.5 + 0.02 * down)
        selma.rotation.set(0.95 * down - 0.22 * yawn + 0.3 * look, 0.15 * Math.sin(t * 1.3) * (1 - down) * (1 - joy) + 0.35 * look, -0.8 * look); spot.visible = t > WAKE
        hands[1].rotation.set(lerp(-1.1, -2.3, down) - 1.9 * fling, 0, 0.3 - 0.8 * down); hands[0].rotation.set(lerp(-1.15, -2.2, down) - 1.3 * yawn + 0.08 * write, 0.12 * write, -0.2 + 0.8 * down); if (joy > 0) for (const [i, a] of hands.entries()) a.rotation.set(lerp(-1.1, -2.6, joy), 0, (i ? 1 : -1) * 0.45)
        balls.forEach(({ g, home, from, i }) => { const k = part(t, from, from + 0.7); g.visible = t >= from; g.position.lerpVectors(at(-0.4, 0.55, -0.3), home, k); g.position.y += from > 0 ? 0.5 * hop(k, 0, 1) : 0; g.rotation.set(k * 9, i, 0) })
        zzz.forEach((z, i) => { const k = ((t - NOD) * 0.55 + i / 3) % 1, s = hold(t, NOD + 0.4, NOD + 0.7, FALL - 0.5, FALL - 0.1) * hop(k, 0, 1); z.visible = s > 0.02; z.scale.setScalar(Math.max(0.01, s * 0.7)); z.position.set(...at(-0.58 + 0.1 * Math.sin(k * 5), 0.56 + 0.4 * k, -0.2).toArray()) })

        // ---------- the page, and what stands on it ----------
        const steep = lean(t), far = t < GO ? -1 : written(t), rise = Math.PI / 2 - LEAN, lie = part(t, FALL - 0.22, FALL + 0.02) ** 2; plate.rotation.x = steep; plate.updateMatrixWorld(true); ink.shown(far)
        const stand = (from: number) => rise * pop(part(t, from, from + 0.4)) * (1 - lie)
        pops.forEach(({ g, at: from }, i) => { const k = part(t, from, from + 0.12); g.visible = k > 0; g.scale.setScalar(Math.max(0.01, k)); g.rotation.x = stand(from) + 0.05 * boing(t, CAUGHT + 0.02 * i, 16, 4) * (1 - lie) })
        const ride = lerp(-0.5, 0.165, pace(t, SLEDGE, HALT, 0.18)), gallop = 1 - ramp(t, HALT - 0.4, HALT), edge = part(ride, -0.42, -0.3)
        sledge.hinge.visible = edge > 0; sledge.hinge.position.set(ride, ROW, 0); sledge.hinge.scale.setScalar(BIG * Math.max(0.01, edge)); sledge.hinge.rotation.x = rise * (1 - lie); sledge.g.position.y = 0.004 * Math.abs(Math.sin(t * 9)) * gallop; sledge.g.rotation.z = 0.05 * Math.sin(t * 9) * gallop; horse.rotation.z = 0.16 * Math.sin(t * 15) * gallop; horse.position.y = 0.007 * Math.abs(Math.sin(t * 15)) * gallop
        // All four want to read it.
        const SEAT = [-0.145, -0.245, 0, -0.34]
        wolves.forEach(({ hinge, g }, i) => { const a = SLEDGE + 0.42 + i * 0.13, x0 = -0.52, chase = ride - 0.16 - i * 0.1, end = i === 2 ? 0.02 : SEAT[i], k = ramp(t, CAUGHT - 0.05 + i * 0.08, CAUGHT + 0.45 + i * 0.12), x = lerp(Math.max(x0, chase), end, k), run = 1 - k, back = i === 2 ? ramp(t, CAUGHT + 0.35, CAUGHT + 0.6) : 0; hinge.visible = t > a && x > -0.415; hinge.position.set(x, ROW - 0.004 * i, 0.001 * i); hinge.scale.setScalar(BIG * Math.max(0.01, part(x, -0.42, -0.35))); hinge.rotation.x = rise * (1 - lie); g.rotation.z = 0.2 * Math.sin(t * 16 + i * 1.3) * run - 0.06 * k * (1 + Math.sin(t * 5 + i)); g.position.y = 0.01 * Math.abs(Math.sin(t * 16 + i)) * run; g.scale.x = Math.abs(1 - 2 * back) < 0.05 ? 0.05 : 1 - 2 * back })
        const fly = part(t, THROW, CAUGHT), set = ramp(t, CAUGHT + 0.15, CAUGHT + 0.5); loot.hinge.visible = t > THROW; loot.hinge.rotation.x = rise * (1 - lie); loot.hinge.position.set(lerp(lerp(ride - 0.02, wolves[0].hinge.position.x + 0.066, fly), -0.063, set), ROW - 0.006, 0.004); loot.g.position.y = lerp(lerp(0.06, 0.03, fly) + 0.05 * hop(fly, 0, 1), 0, set); loot.g.rotation.z = fly * 6.283 * 1.0

        // ---------- the flock ----------
        flock.forEach(({ g, arrive, go, come, leave, flat: lying, turned }, i) => {
          const back = t > go, k = back ? part(t, go, go + 0.62) : part(t, arrive - 1.5, arrive), e = back ? ramp(k, 0, 1) : 1 - (1 - k) ** 1.6, c = back ? leave : come; g.visible = t > arrive - 1.5
          c.getPoint(e, g.position); c.getTangent(Math.min(0.98, e), w); w.y *= 0.5; steer(q, w); if (back) q.slerp(SHUT, 0.35)
          const shut = back ? Math.max(1 - ramp(k, 0, 0.3), ramp(k, 0.65, 1)) : ramp(k, 0.74, 0.96); g.quaternion.copy(q).slerp(back && k > 0.5 ? turned : lying, shut); g.pose(1 - shut, t * 15 + i)
        })

        // ---------- the white one: to the ink, over the page, and a walk across it when the work is done ----------
        const steps = part(t, DONE + 0.45, LEAVE - 0.1), sit = hold(t, LAND - 0.1, LAND + 0.1, OFF - 0.12, OFF), rest = hold(t, DONE + 0.2, DONE + 0.45, LEAVE - 0.05, LEAVE + 0.1)
        let up = UP
        if (t < LAND) { const k = ramp(t, NOD - 0.1, LAND); path.getPoint(k, out); path.getTangent(k, w) }
        else if (t < OFF) { out.copy(perch); w.set(1, 0, 0.1) }
        else if (t < GO) { const k = ramp(t, OFF, GO); away.getPoint(k, out); away.getTangent(k, w); w.lerp(p.set(1, 0, 0).multiplyScalar(w.length()), ramp(k, 0.55, 1)) }
        else if (t < DONE) { writing(t, out); line.way(far, 0.35, p); w.set(1, 0.25, 0).lerp(p, 0.3).applyQuaternion(TILT); up = OUT }
        else if (t < LEAVE) { const k = ramp(t, DONE, DONE + 0.4); out.lerpVectors(writing(DONE, p), DOWN, k); w.set(1, -0.1, 0); if (steps > 0) { stay(lerp(0.42, -0.34, steps), WALK, 0.04 + 0.006 * Math.abs(Math.sin(steps * 30)), out); w.set(-1, 0, 0) } w.applyQuaternion(TILT); up = p.copy(UP).lerp(OUT, 0.5).clone() }
        else { const k = part(t, LEAVE, FALL + 0.1) ** 1.3; gone.getPoint(k, out); gone.getTangent(k, w) }
        white.visible = t > NOD - 0.1 && t < FALL + 0.1; white.position.copy(out); white.scale.setScalar(GOOSE * (t < LAND ? lerp(1.3, 1, part(t, NOD, LAND)) : 1)); if (t > LAND && t < GO) w.y *= 0.5; steer(white.quaternion, w, up); white.flap(t * 15); white.fold(Math.max(sit, rest))
        // His hand holds the feather, and its point is on the paper.
        quill.visible = white.visible && t < DONE + 0.35; white.updateMatrixWorld(true); hand.set(-0.1, 0.2, 0.05).applyMatrix4(boy.matrixWorld); quill.scale.setScalar(0.2)
        const nibAt = (d: number, o: T.Vector3) => { line.at(d, p); return on(p.x * S, LOW + p.y * S, p.z * S + 0.002, o) }
        if (t >= GO && t < DONE) { nibAt(far, quill.position); quill.quaternion.setFromUnitVectors(UP, w.subVectors(hand, quill.position).normalize()) }
        else { const dip = t < OFF ? hold(t, DIP - 0.3, DIP, DIP + 0.1, DIP + 0.35) : 0, k = ramp(t, GO - 0.4, GO); w.set(0.35, 1, 0.1).normalize(); quill.position.copy(hand).addScaledVector(w, -0.07); quill.position.lerp(well, dip); w.lerp(p.subVectors(hand, well).normalize(), dip); if (k > 0 && t < GO) { quill.position.lerp(nibAt(0, out), k); w.lerp(p.subVectors(hand, quill.position).normalize(), k) } quill.quaternion.setFromUnitVectors(UP, w.normalize()) }
        reach[0].rotation.set(-1.5, 0, -0.3); reach[1].rotation.set(-1.1, 0, 0.1)
        feet.forEach(({ f, k }) => { f.visible = steps > k * 0.95 + 0.02 })
        // One feather, as proof. It comes down where a bookmark goes.
        const f = part(t, JOY - 0.2, END - 0.5), sway = Math.sin(f * 10) * (1 - f); feather.visible = f > 0; feather.position.copy(at(BX + 0.16 * sway, lerp(1.1, TOP + 0.036, f), FRONT - TALL - 0.03)); feather.rotation.set(0.3 * sway, Math.PI / 2 + 0.12 + (1 - f) * 2, 0.5 * Math.cos(f * 10) * (1 - f))
      },
    }
  },
})
