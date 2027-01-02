import * as T from 'three'
import { dice, hold, hop, lerp, part, ramp } from '@/engine/ease'
import type { P2 } from '@/engine/kit'
import { defineFinale } from '@/engine/party'
import { V, beat, chord, crowd, follow, mould, onLand, pace, pen, steer } from '@/engine/stagecraft'
import { doll, limb } from '../shared'
import { HOUSE, TREE, bedding, clear, county, dotted, isTall, repaint, seen, spelt, trace } from './stage'

/** South of the valley of Åre, on the real mountains. */
const MID: P2 = [-6.35, 4.85]

export default defineFinale({
  text: 'The stripes on a freshly made ski slope are not just for show. They give the snow a bigger surface, so that the cold night air can freeze it harder. The people who make them drive up and down while everybody else sleeps, and only when the slopes are closed.',
  source: 'https://www.skistar.com/en/inspiration/preparation-of-slopes/',

  // It has snowed on the mountains. Two snow groomers leave Åre in the dark and write the name on them, each from its own end. The sun comes up, the drivers take the very first run, and fall asleep where they stop.
  show(stage) {
    const { kit, root, sound, sparks } = stage, tall = isTall(), GO = 2.2, DONE = 11.6, FIRST = 12.7, STOP = 15.5, END = 19.2; clear(stage, [-12.5, 0.7, -2.4, 2.4]); const land = county(stage)
    const sheet = onLand(stage, spelt(tall), land.ground, { at: MID, wide: tall ? 5.6 : 10.6, own: { Ä: [0.7, (p) => [p([0, 0], [0.35, 1], [0.7, 0]), p([0.17, 0.34], [0.53, 0.34]), ...[0.12, 0.58].map((x) => p([x - 0.07, 1.2], [x + 0.07, 1.2]))]] } }), page = { ...sheet, put: (x: number, y: number, z = 0, out = V()) => sheet.put(x, y * 1.16, z, out) }, { lines, dots } = dotted(page.strokes), S = page.size, WIDE = page.wide * S, DEEP = page.tall * S * 1.16, HALF = 0.112 * S, TOP = MID[1] - DEEP / 2 - 0.55, LOW = MID[1] + DEEP / 2 + 0.32
    // From the valley to where each of them begins. The dots are the last thing the first one does.
    const teams = [[...lines.filter((s) => s.letter < 4), ...dots], lines.filter((s) => s.letter > 3)].map((own, i) => {
      const line = pen(own, 0), a = page.put(own[0].at(0).x, own[0].at(0).y), up = new T.CatmullRomCurve3([[-7.0 + i * 0.9, 1.95], ...(i ? [] : [[-8.4, 2.3], [-9.8, 2.55]]), [a.x + (i ? 0.2 : 0.5), a.z - 0.7], [a.x, a.z]].map(([x, z]) => V(x, 0, z)), false, 'centripetal'), lead = up.getLength() / S
      const far = (t: number) => (t < GO ? lead * ramp(t, 0.2, GO) : lead + line.long * pace(t, GO, DONE, 0.06)), when = (d: number) => { let a = GO, b = DONE; for (let k = 0; k < 20; k++) { const m = (a + b) / 2; if (far(m) < d) a = m; else b = m } return a }
      return { own, line, up, lead, far, when }
    })
    // The first run: down both sides of the name, and together at the bottom.
    const X0 = MID[0] - 0.1, Z0 = TOP + 0.05, Z1 = LOW + 0.1, W = WIDE / 2 - 0.05, /** Beside the small lake. */ OFF = 1.15, bend = (k: number, i: number, out = V()) => { const s = i ? 1 : -1, u = Math.min(1, k); return out.set(X0 + OFF * ramp(u, 0.6, 1) + s * (0.1 + (W + 0.45) * Math.sin((Math.min(1, u * 3.3) * Math.PI) / 2) * (1 - ramp(u, 0.68, 1))) + 0.13 * Math.sin(u * 34) * hold(u, 0.05, 0.15, 0.8, 0.95), 0, lerp(Z0, Z1, u)) }, gone = (t: number) => part(t, FIRST, STOP) ** 1.15
    const ink = trace(teams.flatMap(({ own, line, lead, when }) => own.flatMap((s, j) => { const n = Math.ceil(s.long / 0.02); return Array.from({ length: n + 1 }, (_, k): [number, number, number] => { const o = s.at(k / n), v = page.put(o.x, o.y); return [v.x, v.z, when(lead + line.starts[j] + (k / n) * s.long)] }) })), 0.75), thin = trace([0, 1].flatMap((i) => Array.from({ length: 401 }, (_, k): [number, number, number] => { const v = bend(k / 400, i); return [v.x, v.z, FIRST + (STOP - FIRST) * (k / 400) ** (1 / 1.15)] })), 0.6, 40)
    const { bed, floor } = bedding(land, (x, z) => Math.min(ink.near(x, z), thin.near(x, z) + (thin.near(x, z) > 0.55 ? 1 : 0.1)), 0.9, 0.34, 0.75), put = (x: number, y: number, z = 0, out = V()) => { page.put(x, y, 0, out); return out.setY(floor(out.x, out.z) + z * S) }
    land.aside((x, z, kind) => (kind === TREE || kind === HOUSE) && (ink.near(x, z) < 0.42 || thin.near(x, z) < 0.25 || Math.hypot(x - X0 - OFF, z - Z1 - 0.2) < 0.8 || (Math.abs(z - TOP) < 0.3 && Math.abs(x - X0) < 2.6)) ? 0 : -1)
    const u = { ink: ink.map, box: ink.box, thin: thin.map, boxT: thin.box, bed, now: { value: 0 }, there: { value: 0 }, wide: { value: HALF } }
    repaint(stage, land, 'jamtland nightshift', u, {
      head: 'uniform sampler2D ink,thin,bed;uniform vec4 box,boxT;uniform float now,there,wide;', shape: 'vec2 at=home.z==1.||home.z==3.?home.xy:w.xz;w.y+=(texture2D(bed,uvOf(at)).r-.5)*2.*there;if(home.w>=0.)w.y-=1.4*there;',
      color: `{vec3 n=normalize(cross(dFdx(w),dFdy(w)));float up=abs(n.y),g=ns(w.xz*2.3),high=smoothstep(.55,1.15,w.y+.3*(g-.5)+(home.z==0.?0.:-.1)),lie=smoothstep(0.,.9,there*1.6-g*.6)*high*(home.z==0.?smoothstep(.12,.42,up+.1*(g-.5)):home.z==4.?.7*step(.7,up):.8*smoothstep(.35,.6,up));
        vec3 snow=mix(vec3(.55,.64,.83),vec3(.80,.84,.92),smoothstep(.5,.98,up))*(.95+.07*g);c=mix(c,snow,lie);
        if(home.z==0.){vec2 t=rd(thin,boxT,w.xz);float s=smoothstep(.016,.03,t.x)*(1.-smoothstep(.05,.066,t.x))*smoothstep(0.,.03,now-t.y)*there;c=mix(c,vec3(.33,.45,.70),s*step(t.x,.5)*.8);
          vec2 r=rd(ink,box,w.xz);if(r.x<.7){float on=smoothstep(0.,.05,now-r.y)*there;c=mix(c,vec3(.93,.95,1.),(1.-smoothstep(wide+.03,wide+.12,r.x))*on);float rib=smoothstep(-.35,.35,cos(r.x/wide*15.7));c=mix(c,mix(vec3(.06,.18,.45),vec3(.27,.43,.72),rib),(1.-smoothstep(wide-.012,wide+.012,r.x))*on);}}}`,
    })
    const crews = teams.map(({ far, up, lead, line }, i) => {
      const g = kit.live(root), RED = ['#d8402f', '#e8a02c'][i]
      kit.box(g, '#23262e', 0.44, 0.09, 0.09, 0, 0, 0.14); kit.box(g, '#23262e', 0.44, 0.09, 0.09, 0, 0, -0.14); for (const s of [-1, 1]) for (let k = 0; k < 4; k++) { const w = kit.disk(g, '#8d95a0', 0.036, 0.01, -0.15 + k * 0.1, 0.045, s * 0.19, 0.036, 10); w.rotation.x = Math.PI / 2 }
      kit.box(g, RED, 0.4, 0.1, 0.24, 0, 0.09, 0); kit.box(g, RED, 0.19, 0.03, 0.23, 0.06, 0.35, 0); kit.box(g, kit.glow('#ffe2a0', '#8fb6d0'), 0.17, 0.16, 0.21, 0.06, 0.19, 0); kit.box(g, '#4a4f58', 0.12, 0.05, 0.2, -0.13, 0.19, 0)
      const blade = kit.box(g, '#e9edf2', 0.03, 0.13, 0.46, 0.3, 0.005, 0); blade.rotation.z = -0.2; kit.rod(g, '#4a4f58', [0.18, 0.07, 0], [0.29, 0.07, 0], 0.02); kit.box(g, '#23262e', 0.13, 0.05, 0.42, -0.3, 0.015, 0); kit.rod(g, '#4a4f58', [-0.18, 0.08, 0], [-0.3, 0.05, 0], 0.02)
      const lamp = kit.live(g, 0.06, 0.39, 0); kit.ball(lamp, kit.lit('#ffb52e'), 0.032); const flash = kit.live(lamp); kit.halo(flash, '#ffa52e', 1.1, 0, 0.05, 0, { always: true, strength: 0.75 })
      const beams = kit.live(g); for (const s of [-1, 1]) { kit.ball(g, kit.lit('#fff6d0'), 0.026, 0.2, 0.17, s * 0.085); kit.halo(beams, '#fff0bd', 0.8, 0.42, 0.1, s * 0.12, { always: true, strength: 0.7 }) } kit.halo(beams, '#fff0bd', 1.7, 0.8, 0.08, 0, { always: true, strength: 0.45 })
      return { line, g, flash, beams, i, spot(t: number, out = V(), more = 0) { const d = far(t) + more; if (d < lead) { up.getPointAt(Math.max(0, d / lead), out); return out.setY(floor(out.x, out.z) + 0.01) } line.at(Math.min(line.long, d - lead), out); return put(out.x, out.y, 0.006, out) } }
    })
    const BIG = tall ? 0.6 : 0.5, flakes = crowd(root, mould((g) => kit.ball(g, '#ffffff', 0.05)), 70)

    const SUITS = ['#e2453a', '#2a8fc0', '#f2c230', '#7a4fa8', '#2f8f5f']
    // The queue at the top. Everybody wants to be the first.
    const skier = (g: T.Object3D, c: string) => { const d = doll(kit, g, c, { trousers: '#23283a', hat: c }); d.position.y = 0.03; for (const s of [-1, 1]) { kit.box(g, '#f2c230', 0.035, 0.014, 0.6, s * 0.05, 0.005, 0.05); const a = limb(kit, d, c, s); a.rotation.x = -0.9; kit.rod(a, '#3a3f4c', [s * 0.03, -0.17, 0], [s * 0.06, -0.3, -0.24], 0.009) } }
    const queue = SUITS.map((c) => crowd(root, mould((g) => skier(g, c)), 4))
    // ---------- the drivers ----------
    const team = crews.map((_, i) => { const g = kit.live(root), c = ['#d8402f', '#e8a02c'][i], lean = kit.live(g), d = doll(kit, lean, c, { trousers: '#3b414c', hat: '#2b3350' }), arms = [-1, 1].map((s) => limb(kit, d, c, s)); d.position.y = 0.03; const skis = kit.live(g); for (const s of [-1, 1]) kit.box(skis, '#2a6fc0', 0.04, 0.016, 0.66, s * 0.055, 0.006, 0.05); kit.box(d, '#e9f05a', 0.16, 0.03, 0.17, 0, 0.22, 0); const lids = kit.live(d); for (const s of [-1, 1]) kit.ball(lids, '#e2ac86', 0.018, s * 0.034, 0.437, 0.081); return { g, lean, arms, lids } })
    const run = (k: number, i: number, out = V()) => { bend(k, i, out); return out.setY(floor(out.x, out.z)) }
    const zs = [0, 1, 2].map(() => { const g = kit.live(root); for (const [a, b] of [[[-0.5, 0.5], [0.5, 0.5]], [[0.5, 0.5], [-0.5, -0.5]], [[-0.5, -0.5], [0.5, -0.5]]]) kit.rod(g, '#2b4f8a', [a[0] * 0.2, a[1] * 0.2, 0], [b[0] * 0.2, b[1] * 0.2, 0], 0.026); return g })

    const q = new T.Quaternion(), e = new T.Euler(), p = V(), w = V(), up = V(), slope = (x: number, z: number, out: T.Vector3) => out.set(floor(x - 0.2, z) - floor(x + 0.2, z), 0.4, floor(x, z - 0.2) - floor(x, z + 0.2)).normalize()
    const sun = (t: number) => ramp(t, DONE - 1.2, FIRST)
    const lull = [57, 64, 61, 64, 59, 66, 62, 66]
    const ALL: [number, number, number] = [MID[0] + 0.2, 1.4, MID[1] - 0.1], BED: [number, number, number] = [X0 + OFF, floor(X0 + OFF, Z1) + 0.3, Z1]
    return {
      seconds: END,
      cues: [
        [0.3, () => sound.glide(40, 95, { dur: 1.2, vol: 0.14, type: 'sawtooth' })], [1.1, () => sound.tune('81 81', { bpm: 340, voice: 'brass', vol: 0.05 })], ...beat(GO, 0.6, 16, (i) => { sound.glide(62 + (i % 3) * 5, 58, { dur: 0.6, vol: 0.055, type: 'sawtooth' }); sound.hiss({ from: 600, to: 420, dur: 0.5, vol: 0.05 }) }),
        // The radio in the cab.
        ...beat(GO + 0.4, 0.3, 30, (i) => sound.note(lull[i % 8] + (i > 15 ? 12 : 0), { voice: 'glass', dur: 0.5, vol: 0.05 })), ...beat(GO + 0.4, 1.2, 8, (i) => [[45, 52], [47, 54]][i % 2].forEach((n) => sound.note(n, { voice: 'organ', dur: 1.1, vol: 0.03 }))),
        [DONE, () => sound.hiss({ from: 900, to: 200, dur: 0.7, vol: 0.16 })], chord(sound, DONE + 0.2, [45, 57, 61, 64], { dur: 2.4 }), [DONE + 0.3, () => sound.tune('69:.5 73:.5 76:.5 81:1.5', { bpm: 170, voice: 'brass', vol: 0.06 })],
        ...beat(FIRST, 0.28, 10, (i): void => { sound.hiss({ from: i % 2 ? 2800 : 2100, to: 3600, dur: 0.24, vol: 0.09 }); sound.note([69, 73, 76, 78, 81, 78, 76, 73, 71, 69][i], { voice: 'wood', dur: 0.12, vol: 0.12 }) }),
        [STOP - 0.1, () => { sound.hiss({ from: 3400, to: 500, dur: 0.5, vol: 0.24 }); for (const i of [0, 1]) sparks.burst(run(1, i), { n: 26, colors: ['#ffffff', '#dfeef8'], up: 1.6, speed: 1.3, size: 0.05 }) }],
        ...beat(STOP + 0.75, 1.15, 3, (): void => { sound.glide(75, 130, { dur: 0.45, vol: 0.1, type: 'sawtooth' }); sound.glide(520, 300, { dur: 0.4, vol: 0.04, delay: 0.5 }) }), [STOP + 1, () => sound.tune('81:1 76:1 73:1 69:3', { bpm: 130, voice: 'glass', vol: 0.08 })],
      ],
      shots: seen(tall, [
        { at: 0, turn: -2, pitch: 26, near: 0.12, target: [-7.1, 1.5, 1.8] }, ...follow((t) => crews[0].spot(t), 0.6, 5, (t) => ({ turn: -6, pitch: lerp(26, 34, part(t, 0.6, 5)), near: lerp(0.11, 0.2, part(t, 0.6, 5)), off: [0.2, 0.1, 0.1] })),
        { at: 7, turn: -6, pitch: 47, near: 0.33, high: 0.27, target: ALL }, { at: FIRST - 0.4, turn: -6, pitch: 46, near: 0.33, high: 0.27, target: ALL }, { at: STOP - 0.6, turn: -6, pitch: 45, near: 0.31, high: 0.26, target: ALL }, { at: STOP + 0.4, turn: -4, pitch: 25, near: 0.105, target: BED }, { at: STOP + 1.7, turn: -4, pitch: 25, near: 0.105, target: BED }, { at: STOP + 2.8, turn: -6, pitch: 46, near: 0.33, high: 0.27, target: ALL }, { at: END, turn: -6, pitch: 46, near: 0.33, high: 0.27, target: ALL },
      ]),
      light: (t) => ({ night: 0.75 * hold(t, 0, 0.7, DONE - 1.4, FIRST), sky: t < DONE - 0.6 ? ['#101c44', '#3b5694'] : ['#6f9fdc', '#ffcfae'], sun: t < DONE - 0.6 ? '#9db8ff' : '#ffd2a8', much: t < DONE - 0.6 ? 0.8 * hold(t, 0, 0.7, DONE - 1.3, DONE - 0.6) : 0.8 * hold(t, DONE - 0.6, FIRST, END - 1, END) }),
      play(t) {
        u.now.value = t; u.there.value = hold(t, 0, 0.7, END - 0.3, END); let n = 0
        crews.forEach(({ g, flash, beams, spot }, i) => {
          spot(t, p, -0.07); spot(t, w, 0.07); up.subVectors(w, p); spot(t, p); steer(g.quaternion, up, slope(p.x, p.z, w))
          // When they are done they roll down off the name, and stand there.
          const park = ramp(t, DONE + 0.1, FIRST + 0.2); if (park > 0) { const x = MID[0] + (i ? 2.6 : -2.3), z = LOW - 0.15; w.set(x, floor(x, z), z); p.lerp(w, park); p.y = floor(p.x, p.z); up.set(i ? 0.6 : -0.6, 0, 1); steer(o2.identity(), up, slope(p.x, p.z, w)); g.quaternion.slerp(o2, Math.min(1, park * 3)) }
          g.position.copy(p); g.position.y += 0.004 * Math.sin(t * 40); g.scale.setScalar(S * BIG); g.visible = t < END; flash.visible = Math.sin(t * 9 + i * 2) > 0 && sun(t) < 0.7; beams.visible = sun(t) < 0.6
          for (let k = 0; k < 35; k++, n++) { const life = (t * 1.9 + dice(k, i)) % 1, on = t > GO && t < DONE; w.set(-0.42 - 0.25 * life, 0.05 + 0.3 * life * (1 - life) * 4 * dice(k, 3), (dice(k, 4) - 0.5) * 0.5).multiplyScalar(S * BIG).applyQuaternion(g.quaternion).add(p); flakes.put(n, w, q.identity(), on ? (1 - life) * 0.8 : 0) }
        }); flakes.send()
        queue.forEach((c, k) => { for (let i = 0; i < c.n; i++) { const m = k + i * 5, side = m % 2 ? 1 : -1, x = MID[0] + side * (0.45 + 0.21 * Math.floor(m / 2)), z = TOP - 0.05 + 0.08 * Math.sin(m * 2), late = STOP + 0.9 + 0.12 * Math.floor(m / 2), go = part(t, late, late + 3.4), come = part(t, DONE - 1.9 + 0.05 * m, DONE + 0.05 * m)
          // They come up from Åre. Behind the drivers the others may start, down the two sides and never over the letters.
          const gx = MID[0] + side * lerp(Math.abs(x - MID[0]), W + 0.55 - 0.02 * m, ramp(go, 0, 0.26)) + 0.12 * Math.sin(go * 40 + m) * hold(go, 0.02, 0.1, 0.9, 1), gz = lerp(z, LOW + 0.1, go) - 1.5 * (1 - come); p.set(gx, floor(gx, gz) + 0.07 * Math.abs(Math.sin(t * 8 + m)) * hold(t, FIRST - 0.6, FIRST - 0.3, STOP - 0.6, STOP), gz); c.put(i, p, q.setFromEuler(e.set(go > 0 && go < 1 ? 0.35 : 0.1, go > 0 && go < 1 ? side * lerp(1.1, 0.1, ramp(go, 0.2, 0.4)) + 0.5 * Math.cos(go * 40 + m) : 0, 0)), Math.min(1, come * 8) * 0.55) } c.send() })
        // The first run of the day belongs to those who made it.
        const k = gone(t), tired = ramp(t, STOP + 0.35, STOP + 1)
        team.forEach(({ g, lean, arms, lids }, i) => { g.visible = t > DONE + 0.3 && t < END; run(k, i, p); run(Math.min(1, k + 0.01), i, w).sub(p); g.position.copy(p); g.rotation.set(0, k > 0 && k < 0.985 ? Math.atan2(w.x, w.z) : 0, 0); g.scale.setScalar(0.66 * ramp(t, DONE + 0.3, DONE + 0.7) + 0.001); lean.rotation.set(k > 0 && k < 1 ? 0.35 : 0.06 * tired, 0, (i ? 1 : -1) * (0.3 * tired - 0.05 * hop(t, STOP, STOP + 0.4)) + (k < 1 ? 0.25 * Math.cos(k * 34) * hold(k, 0.03, 0.1, 0.85, 1) : 0) + 0.02 * tired * Math.sin(t * 2.7)); arms.forEach((a, s) => { a.rotation.x = k > 0 && k < 1 ? -0.9 : -2.7 * hold(t, STOP, STOP + 0.15, STOP + 0.4, STOP + 0.7); a.rotation.z = (s ? 1 : -1) * (k > 0 && k < 1 ? 0.5 : 0.05) }); lids.visible = tired > 0.7 })
        zs.forEach((z, i) => { const u = ((t - STOP - 0.9) * 0.45 + i / 3) % 1; z.visible = t > STOP + 0.9 + i * 0.35 && t < END; z.position.set(X0 + OFF + 0.1 + 0.35 * u + 0.05 * Math.sin(t * 3 + i), floor(X0 + OFF, Z1) + 0.45 + 0.7 * u, Z1); z.scale.setScalar(0.25 + 0.7 * Math.sin(u * Math.PI)) })
      },
    }
  },
})
const o2 = new T.Quaternion()
