import * as T from 'three'
import { within } from '@/engine/border'
import { TAU, hold, lerp, part, pop, ramp } from '@/engine/ease'
import { defineFinale, type Cue } from '@/engine/party'
import { away, beat, chord, crowd, follow, mould, pace } from '@/engine/stagecraft'
import { ground, isle } from '../ground'
import { ROUND, V, floor, folk, from, hush, nameOn, repaint } from '../stage'

export const title = 'One peppermint, please'
const YAW = -88, RED = '#d8202a', CREAM = '#fff8ec', HALF = 0.088, TWIST = 1.7

/** Red and white around the stick: one broad stripe and two thin ones. */
const stripes = () => { const n = 96, data = new Uint8Array(n * 4), r = new T.Color(RED), w = new T.Color(CREAM); for (let i = 0; i < n; i++) { const k = i / n, c = k < 0.34 || (k > 0.5 && k < 0.58) || (k > 0.76 && k < 0.84) ? r : w; data.set([...c.clone().convertLinearToSRGB().toArray().map((v) => Math.round(v * 255)), 255], i * 4) } const t = new T.DataTexture(data, n, 1); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.magFilter = t.minFilter = T.LinearFilter; t.needsUpdate = true; return t }

export default defineFinale({
  text: 'The water of Vättern is so clean that you can drink it straight from the lake, almost anywhere, and many towns around it do. It has even been called the largest body of drinking water in the world. It does not taste of peppermint. We asked.',
  source: 'https://en.wikipedia.org/wiki/V%C3%A4ttern',

  // A child in Gränna would like one peppermint. The whole lump rolls off the counter, down the hill and into Vättern, and unwinds past Visingsö into the name, until there is nothing left of it. But sugar melts in water, and people here drink from their lake.
  show(stage) {
    const { kit, root, sound, sparks, perform } = stage, land = ground(), g = kit.live(root), s = land.spot('polkagris'), lake = land.lakes.find((l) => l.name === 'Vättern')!, sea = lake.y, NUDGE = 1.45, OFF = 1.85, WET = 2.95, GO = 4.2, DONE = 10.3, SAD = 11.3, MELT = 11.4, SIP = 13.5, JOY = 14.3, PAY = 14.9, WIDE = 16.0, END = 19.0
    hush(stage, (x, z) => z < -6 && x < 5); for (const o of root.parent?.children ?? []) if (o !== root && o.userData.live && o.position.x > 0.7 && o.position.x < 2.3 && Math.abs(o.position.z + 11.85) < 0.5) away(root, o) // the ferry
    const water = sea + 0.01, top = isle(), name = nameOn(stage, { at: [-0.58, -11.7], wide: 9.7, deep: 1.12, yaw: -94, bow: 0.68, own: ROUND, y: (x, z) => (within(top.ring, x, z) ? top.y + 0.01 : Math.max(water, floor(x, z))) }), S = name.size, line = name.line, total = line.long
    const edge = (z: number, side = 1) => { let x = side > 0 ? 3.4 : -3.2; for (let i = 0; i < 90; i++) { const l = land.near(x, z, 0.4); if (l?.l === lake && l.d < 0.13) break; x -= 0.03 * side } return V(x, floor(x, z), z) }, BEACH = edge(-10.95), HIS = edge(-11.25); HIS.x += 0.14; HIS.y = floor(HIS.x, HIS.z)
    const u = repaint(stage, 'peppermint', { ink: name.map, melt: { value: 0 } }, { lakes: `if(w.y<.42&&w.x>-3.4&&w.z<-6.2){${name.glsl('ink')}
      float d=length(max(abs(vec2(lu,lv))-vec2(3.6,.4),0.)),k=1.-smoothstep(melt*13.-1.6,melt*13.,d+n*1.4),sw=lv*1.6+.55*sin(lu*1.3+clock*.35)+.3*sin(lu*2.9-clock*.5+lv*2.)+.25*n,b=fract(sw*1.15);
      float red=smoothstep(.0,.05,b)*(1.-smoothstep(.34,.39,b))+smoothstep(.52,.56,b)*(1.-smoothstep(.62,.66,b)),gone=smoothstep(.05,.3,k)*step(.001,melt);
      float far=smoothstep(.1,.24,I.r);c=mix(c,mix(vec3(.80,.62,.64),mix(vec3(.80,.60,.62),vec3(.72,.22,.26),far*.75),red),gone*.9);}` }, (x, z, house) => (name.blocks(x, z, house ? 0.42 : 0.28) || (!house && Math.hypot(x - BEACH.x, z - BEACH.z) < 0.85) ? 0.9 : -1))

    // ---------- the stick ----------
    const map = stripes(), candy = new T.MeshStandardMaterial({ map, roughness: 0.28 }), float = kit.live(g), R0 = HALF * S
    const cap = new T.SphereGeometry(R0 * 0.995, 12, 8); { const at = cap.attributes.position, uv = cap.attributes.uv; for (let i = 0; i < at.count; i++) uv.setXY(i, Math.atan2(at.getZ(i), at.getX(i)) / TAU + 0.4 * at.getY(i) / R0, 0.5) }
    /** A stick along these points. The second number is how far the pen is at the end of it. */
    const rope = (pts: T.Vector3[], start: number, long: number, into: T.Object3D = float) => {
      const n = pts.length - 1, M = 12, pos: number[] = [], uv: number[] = [], ix: number[] = [], d = V()
      pts.forEach((p, k) => { d.subVectors(pts[Math.min(n, k + 1)], pts[Math.max(0, k - 1)]); const f = Math.hypot(d.x, d.z) || 1; for (let e = 0; e <= M; e++) { const a = (e / M) * TAU, c = Math.cos(a) * R0; pos.push(p.x - (d.z / f) * c, p.y + R0 * (0.55 + Math.sin(a)), p.z + (d.x / f) * c); uv.push(e / M + (start + (k / n) * long) * TWIST, 0.5) } if (k < n) for (let e = 0; e < M; e++) { const q = k * (M + 1) + e; ix.push(q, q + M + 1, q + 1, q + 1, q + M + 1, q + M + 2) } })
      const geo = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(pos, 3)).setAttribute('uv', new T.Float32BufferAttribute(uv, 2)).setIndex(ix); geo.computeVertexNormals(); const m = new T.Mesh(geo, candy); m.userData.keep = m.userData.ghost = true; m.castShadow = m.receiveShadow = true; m.frustumCulled = false; into.add(m)
      const ends = [0, n].map((k) => { const c = new T.Mesh(cap, candy); c.position.copy(pts[k]).y += R0 * 0.55; c.userData.keep = c.userData.ghost = true; into.add(c); return c })
      return (d: number) => { const k = part(d, start, start + long); m.visible = ends[0].visible = k > 0; ends[1].visible = k >= 1; geo.setDrawRange(0, Math.round(k * n) * M * 6) }
    }, ropes = name.strokes.map((st, i) => { const n = Math.ceil(st.long / 0.025); return rope(Array.from({ length: n + 1 }, (_, k) => { const p = st.at(k / n); return name.put(p.x, p.y) }), line.starts[i], st.long) })
    // Down from the main street, into the lake, and round the north end of Visingsö.
    const J = line.at(0), first = name.put(J.x, J.y), TABLE = V(s.x - 0.02, s.y + 0.17, s.z + 0.12), way = new T.CatmullRomCurve3([[s.x - 0.55, s.z + 0.16], [2.35, -11.75], [1.95, -12.25], [1.75, -12.9], [2.1, -13.8], [1.9, -14.7], [1.2, -15.45], [first.x + 0.35, first.z + 0.1], [first.x, first.z]].map(([x, z]) => V(x, 0, z)), false, 'centripetal'), LEAD = Array.from({ length: 181 }, (_, i) => { const q = way.getPointAt(i / 180), l = land.near(q.x, q.z, 0.1); return q.setY(l && l.d < 0 ? water : land.floor(q.x, q.z) + 0.02) }), tail = kit.live(g), lead = rope(LEAD, 0, way.getLength() / S, tail)
    const ball = kit.live(g), skin = (() => { const q = new T.SphereGeometry(1, 40, 28), at = q.attributes.position, uv = q.attributes.uv; for (let i = 0; i < at.count; i++) uv.setXY(i, Math.atan2(at.getZ(i), at.getX(i)) / TAU * 3 + Math.acos(Math.max(-1, Math.min(1, at.getY(i)))) * 1.3, 0.5); return q })()
    { const m = new T.Mesh(skin, candy); m.castShadow = true; m.userData.keep = true; ball.add(m) } // the seam of the stripes is a whole number of turns
    const far = (t: number) => total * pace(t, GO, DONE, 0.05), size = (t: number) => 0.3 * (1 - 0.94 * part(far(t), 0, total)) ** 0.45, gone = (t: number) => part(t, OFF + 0.3, GO) ** 1.15
    const p = V(), q = V(), w = V(), axis = V(), START = TABLE.clone().add(V(0.1, 0, 0))
    const lump = (t: number, o = V()) => {
      const r = size(t); if (t < OFF + 0.3) { const k = part(t, NUDGE + 0.1, OFF + 0.3) ** 1.6; o.copy(START); o.x = lerp(START.x, LEAD[0].x, k); o.z = lerp(START.z, LEAD[0].z, k); o.y = Math.max(LEAD[0].y, START.y - (k > 0.72 ? 0.6 * (k - 0.72) : 0)) + r; return o }
      if (t < GO) { const k = gone(t) * 180, i = Math.min(179, Math.floor(k)); o.lerpVectors(LEAD[i], LEAD[i + 1], k - i); o.y += r + R0 * 0.8 + 0.12 * Math.abs(Math.sin(gone(t) * 19)) * (1 - gone(t)); return o }
      const v = line.at(far(t)); name.put(v.x, v.y, v.z * 0.6, o); o.y += r * 0.8 + R0 * 0.8; return o
    }

    // ---------- the people ----------
    const man = folk(kit, g, '#fffdf6', { hat: RED, trousers: '#33415c', hair: '#8a5a34' }, 0.78); kit.box(man.g, RED, 0.15, 0.2, 0.02, 0, 0.12, 0.1); for (const e of [-1, 1]) { const m = kit.ball(man.g, '#8a5a34', 0.034, e * 0.03, 0.4, 0.088, 0.013, 0.012); m.rotation.z = -e * 0.3 }
    const kid = folk(kit, g, '#2f7fd0', { trousers: '#c9973f', scarf: '#f2c230', hair: '#e2c069' }, 0.62), coin = kit.live(g), mug = kit.live(kid.arms[0], -0.02, -0.2, 0.03); { const c = kit.disk(coin, '#f0c040', 0.05, 0.016, 0, 0, 0.008); c.rotation.x = -Math.PI / 2 } kit.disk(mug, '#ffffff', 0.05, 0.075, 0, -0.03, 0, 0.05, 12); kit.disk(mug, '#e8a0a8', 0.044, 0.01, 0, 0.038, 0, 0.044, 12); kit.ring(mug, '#ffffff', 0.026, 0.008, 0.055, 0.01, 0)
    const DESK = V(s.x + 0.02, s.y + 0.01, s.z - 0.14), FRONT = V(s.x + 0.14, s.y + 0.01, s.z + 0.52)
    // Everybody who lives by the lake has a mug.
    const more = [...[-7.3, -8.0, -8.8, -9.5, -10.2, -10.9, -12.3, -12.9].map((z) => ({ at: edge(z), side: -1 })), ...[-7.6, -8.6, -9.4, -10.3, -11.2, -12.1, -13.1, -14.2].map((z) => ({ at: edge(z, -1), side: 1 })), ...[0, 1, 2, 3, 4, 5].map((i) => { const [a, b] = [top.ring[8 + (i % 2)], top.ring[7 + (i % 2)]], k = i > 2 ? 0.3 : 0.75; return { at: V(lerp(lerp(a[0], b[0], k), top.x, 0.12), top.y, lerp(lerp(a[1], b[1], k), top.z, 0.12)), side: -1 } })]
    const looks = [['#c8453a', '#6d4630'], ['#e2a93a', '#23232b'], ['#4f8a5a', '#e2c069'], ['#8a5aa0', '#a8623a'], ['#3f78b5', '#8a7a6c']].map(([coat, hair]) => crowd(g, mould((o) => { const f = folk(kit, o, coat, { hair, trousers: '#33384a' }, 0.66); f.arms.forEach((a, i) => (a.rotation.x = i ? -0.3 : -2.0)); kit.disk(f.arms[0], '#ffffff', 0.045, 0.07, -0.02, -0.24, 0.02, 0.045, 10) }), 6)); looks.forEach((c) => (c.mesh.castShadow = true))
    const turn = new T.Quaternion(), tip = new T.Quaternion(), X = V(1, 0, 0), plop = (t: number, o: T.Vector3, n = 16): Cue => [t, () => { sound.hiss({ from: 1700, to: 380, dur: 0.5, vol: 0.2 }); sound.glide(260, 640, { dur: 0.16, vol: 0.12 }); sparks.burst(o, { n, colors: ['#ffffff', '#bfe2f4', '#7fbfe4'], up: 1.5, speed: 0.9, size: 0.04 }) }], cross = V(1.92, sea, -12.4)
    const JIG = ['67:.5 72:.5 76:.5 72:.5', '74:.5 71:.5 67:1', '65:.5 69:.5 72:.5 69:.5', '71:.5 74:.5 79:1'], MID: [number, number, number] = [-0.5, 0.3, -11.7]
    return {
      seconds: END,
      cues: [
        [0.6, () => sound.tune('84:.5 88:1', { bpm: 260, voice: 'glass', vol: 0.12 })], [NUDGE, () => sound.note(43, { voice: 'wood', dur: 0.12, vol: 0.25 })], [OFF, () => sound.glide(520, 160, { dur: 0.45, vol: 0.12, type: 'triangle' })], ...beat(OFF + 0.35, 0.16, 6, (i) => sound.note(40 - i, { voice: 'wood', dur: 0.12, vol: 0.25 })), plop(WET, cross, 34),
        // A polka, which is where the sweet has its name from.
        ...beat(GO, 0.4, 15, (i) => { sound.note([48, 55, 47, 55, 53, 57, 43, 55][i % 8], { voice: 'wood', dur: 0.12, vol: 0.17 }); sound.note([64, 67, 65, 69][i % 4], { voice: 'wood', dur: 0.06, vol: 0.08, delay: 0.2 }) }), ...beat(GO, 0.8, 7, (i) => sound.tune(JIG[i % 4], { bpm: 150, voice: 'glass', vol: 0.09 })),
        [DONE + 0.05, () => sound.note(96, { voice: 'glass', dur: 0.3, vol: 0.12 })], chord(sound, DONE + 0.3, [48, 55, 60, 64], { dur: 1.1 }), [SAD + 0.5, () => sound.tune('55:1 54:1 53:2', { bpm: 230, voice: 'wood', vol: 0.15 })], [MELT + 0.6, () => sound.hiss({ from: 2600, to: 4200, dur: 3.5, vol: 0.035 })], ...beat(MELT + 0.9, 0.3, 6, (i) => sound.note([84, 88, 91, 86, 93, 96][i], { voice: 'glass', dur: 0.25, vol: 0.05 })),
        plop(SIP - 0.35, BEACH.clone().add(V(-0.25, 0, 0)), 8), ...beat(SIP + 0.1, 0.17, 3, (i) => sound.glide(200 + i * 30, 330 + i * 40, { dur: 0.1, vol: 0.12 })), [JOY, () => sound.tune('76:.5 79:.5 84:1', { bpm: 260, voice: 'glass', vol: 0.13 })], [PAY + 0.35, () => sound.note(93, { voice: 'bell', dur: 0.4, vol: 0.12 })], [WIDE - 0.2, () => { perform('polkagris'); sound.tune('67:.5 72:.5 76:.5 79:.5 84:2', { bpm: 220, voice: 'brass', vol: 0.07 }) }], chord(sound, WIDE + 0.1, [48, 55, 60, 64, 72], { dur: 2.2 }), ...beat(WIDE + 0.7, 0.5, 3, (i) => sound.tune(['72:.5 76:.5', '79:.5 76:.5', '84:1'][i], { bpm: 200, voice: 'glass', vol: 0.08 })),
      ],
      shots: [{ at: 0, turn: from(-24), pitch: 27, near: 0.12, target: [s.x - 0.25, s.y + 0.25, s.z + 0.1] }, { at: OFF, turn: from(-28), pitch: 28, near: 0.13, target: [s.x - 0.4, s.y + 0.2, s.z + 0.05] }, ...follow((t) => lump(t), OFF + 0.4, GO + 0.2, (t) => ({ turn: from(lerp(-32, -66, ramp(t, OFF, GO))), pitch: lerp(30, 42, ramp(t, OFF, GO)), near: lerp(0.17, 0.27, ramp(t, OFF, GO)), off: [-0.2, -0.2, 0.4] })), { at: GO + 1.7, turn: from(YAW + 6), pitch: 48, near: 0.32, target: [-0.1, 0.3, -12.8] }, { at: DONE - 2, turn: from(YAW), pitch: 52, near: 0.285, target: MID }, { at: DONE + 0.75, turn: from(YAW), pitch: 52, near: 0.285, target: MID },
        { at: SAD + 0.75, turn: from(-48), pitch: 24, near: 0.095, target: [BEACH.x - 0.05, BEACH.y + 0.22, BEACH.z - 0.12] }, { at: PAY + 0.6, turn: from(-52), pitch: 25, near: 0.092, target: [BEACH.x - 0.05, BEACH.y + 0.22, BEACH.z - 0.12] }, { at: WIDE + 0.7, turn: from(YAW), pitch: 50, near: 0.285, target: MID }, { at: END, turn: from(YAW + 2), pitch: 45, near: 0.33, target: [-0.2, 0.3, -11.6] }],
      light: (t) => ({ night: 0, sky: ['#7fb2e0', '#f3e6da'], sun: '#fff0d2', much: 0.8 * hold(t, 0, 0.8, END - 0.8, END) }),
      play(t) {
        u.clock.value = t; u.melt.value = part(t, MELT, WIDE + 1.2) ** 1.3; const d = t < GO ? 0 : far(t); lead(t < OFF + 0.3 ? 0 : (gone(t) * way.getLength()) / S); ropes.forEach((r) => r(d)); tail.position.y = -0.3 * ramp(t, DONE + 0.1, DONE + 1.2); float.position.y = 0.008 * Math.sin(t * 2.2) - 0.035 * ramp(t, MELT, WIDE)
        ball.visible = t < DONE + 0.02; lump(t, ball.position); ball.scale.setScalar(size(t) * (t < 0.4 ? Math.max(0.01, pop(part(t, 0, 0.4))) : 1)); { lump(Math.min(DONE, t + 0.03), q); lump(t, w); q.sub(w).setY(0); if (q.lengthSq() < 1e-7) q.set(-1, 0, 0); axis.set(q.z, 0, -q.x).normalize(); ball.quaternion.setFromAxisAngle(axis, t < OFF ? -0.5 * ramp(t, NUDGE, OFF) : (t - OFF) * 9) }
        // ---------- he bends down for the coin and bumps the lump ----------
        const bend = hold(t, NUDGE - 0.35, NUDGE, OFF, OFF + 0.25), gape = hold(t, OFF + 0.2, OFF + 0.4, GO, GO + 0.5), shore = t > DONE + 0.4, shrug = hold(t, SAD + 0.5, SAD + 0.8, SIP - 0.7, SIP - 0.4), take = ramp(t, PAY, PAY + 0.3)
        man.g.position.copy(shore ? HIS : DESK); man.g.position.y += 0.04 * Math.abs(Math.sin(t * 9)) * (gape + ramp(t, WIDE, WIDE + 0.3)); man.g.rotation.set(0.35 * bend, shore ? lerp(-0.35, 0.1, take) - 0.4 * hold(t, SIP - 0.4, SIP, JOY, JOY + 0.2) : 0.35 * bend - 1.0 * gape, 0); man.arms.forEach((a, i) => { a.rotation.x = -0.9 * bend - 2.4 * gape - 0.75 * shrug - (i ? 0 : 1.5 * take) - 0.2; a.rotation.z = (i ? 1 : -1) * 0.75 * shrug })
        // ---------- one child, one coin ----------
        const come = ramp(t, 0, 0.7), dip = hold(t, SIP - 0.75, SIP - 0.4, SIP - 0.3, SIP - 0.05), sip = hold(t, SIP - 0.1, SIP + 0.1, SIP + 0.6, SIP + 0.8), joy = hold(t, JOY, JOY + 0.15, PAY - 0.15, PAY), pay = hold(t, PAY - 0.1, PAY + 0.2, PAY + 0.5, PAY + 0.8), glum = hold(t, SAD, SAD + 0.4, SIP - 0.9, SIP - 0.7), again = ramp(t, WIDE - 0.1, WIDE + 0.2)
        if (shore) { kid.g.position.copy(BEACH); kid.g.position.y += 0.14 * Math.abs(Math.sin((t - JOY) * 8)) * joy; kid.g.rotation.set(0.32 * glum + 0.75 * dip - 0.28 * sip, lerp(lerp(-1.0, -0.45, glum), lerp(-1.3, -0.5, Math.max(sip, joy)), ramp(t, SIP - 0.9, SIP - 0.7)) - 2.2 * pay, 0) } else { kid.g.position.lerpVectors(V(FRONT.x + 0.75, FRONT.y, FRONT.z + 0.2), FRONT, come); kid.g.position.y += 0.05 * Math.abs(Math.sin(t * 12)) * (come < 1 ? 1 : 0); kid.g.rotation.set(0, lerp(-1.4, Math.PI + 0.3, come) - 1.7 * gape * 1, 0) }
        const show = shore ? 0 : hold(t, 0.4, 0.7, NUDGE + 0.1, OFF); mug.visible = t > SIP - 1.0; kid.arms[0].rotation.x = -1.9 * dip * 0.6 - 2.3 * sip - 2.7 * joy - 2.1 * again - (mug.visible ? 0.5 : 0); kid.arms[1].rotation.x = -2.0 * show - 2.6 * joy - 1.55 * pay - 2.2 * gape
        kid.g.updateMatrixWorld(true); man.g.updateMatrixWorld(true); kid.arms[1].localToWorld(p.set(0.03, -0.2, 0.02)); man.arms[0].localToWorld(q.set(-0.03, -0.2, 0.03)); coin.visible = (show > 0.3 && t < OFF) || (t > PAY && t < WIDE); coin.position.lerpVectors(p, q, ramp(t, PAY + 0.3, PAY + 0.45)); coin.rotation.y = -0.7 + 1.2 * Math.sin(t * 6)
        // ---------- and then everybody ----------
        for (let i = 0; i < 30; i++) { const m = more[i], c = looks[i % 5], j = Math.floor(i / 5), t0 = PAY + 0.75 + 0.05 * i; if (!m) { c.put(j, p, turn.identity(), 0); continue } const k = ramp(t, t0, t0 + 0.4), drink = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.3); p.copy(m.at); p.x -= m.side * 0.5 * (1 - k); p.y = Math.max(m.at.y, floor(p.x, p.z)) + 0.05 * Math.abs(Math.sin(t * 9 + i)) * (k < 1 || drink > 0.7 ? 1 : 0); turn.setFromAxisAngle(V(0, 1, 0), (m.side * Math.PI) / 2 + 0.5 * Math.sin(i * 2)).multiply(tip.setFromAxisAngle(X, -0.2 * drink * k)); c.put(j, p, turn, k > 0 ? 1 : 0) } looks.forEach((c) => c.send())
      },
    }
  },
})
