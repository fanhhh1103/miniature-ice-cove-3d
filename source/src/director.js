// 影片导演：96 BPM，1 小节 = 1.875s，所有硬切落在小节线。动作全部由 Pilot -> 物理求解器跑出，镜头只负责看
// v02 机位：超长焦准正交（FOV 14–16°，44–58m），水平方位 36–42°，主滑行俯角 44–49°，木屋远景 35–38°
import { Pilot } from './skater.js'
import { LOOPS, FILM, W2 } from './routes.js'
import { LOG, toR, toW } from './field.js'
const BAR = 1.875, ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }, mix = (a, b, k) => a + (b - a) * k
const startOn = (W, p, i, v) => { const n = p.path.length, a = p.path[i % n], b = p.path[(i + 5) % n]; W.reset({ x: a[0], z: a[1], yaw: Math.atan2(b[0] - a[0], b[1] - a[1]), v }); p.k = i % n }
const hero = W => toR(W.skater.x, W.skater.z)
const LOGFORE = [[0, -12.2, 15.0, .94, .6], [1, 3.0, 15.4, .84, 2.0]]
export const DURATION = 13 * BAR                                     // 24.375s
export const SHOTS = [
  { id: '01-晚霞压弯', kind: 'main', fore: [[1, -14.4, 9.2, .95, 2.6], [0, -27.0, 7.0, .95, .4], [0, -11.8, 10.4, .9, 4.0]], bars: 1, mood: 'dusk', pre: 2.6, label: '四层光学真冰',
    setup(W) { const p = this.p = new Pilot(LOOPS.wide.slice(0, 10), { loop: true, speed: 5.6 }); startOn(W, p, 60, 5.0) },
    input(W) { return this.p.input(W.skater) }, cam: (t, W) => { const [u, v] = hero(W); return { tu: mix(u, -21.4, .70), tv: mix(v, -2.0, .70), dist: 46.5 - t * .4, fov: 14.6, pitch: 47, az: 38 - t * .5 } }, geese: { T: [-15.6, .8], at: 1.0, vel: [-7.6, 2.2] } },
  { id: '02-候鸟倒影交汇', kind: 'main', fore: [[0, -21.6, 10.0, .88, .9], [1, -7.8, 11.2, .80, 2.4], [1, -24.4, 8.6, .78, 5.0]], bars: 1, mood: 'dusk', pre: 1.5, label: '四层光学真冰',
    setup(W) { this.p = new Pilot(W2([[-5.4, 1.2], ...[[-9.4, .4], [-12.6, .8], [-16.4, -.4], [-20.4, -2.6], [-24.4, -4.2], [-28.4, -3.6]]]), { speed: 5.2 }); const [x, z] = toW(-5.4, 1.2); W.reset({ x, z, yaw: Math.atan2(...((a, b) => [a[0] - b[0], a[1] - b[1]])(toW(-9.4, .4), toW(-5.4, 1.2))), v: 4.6 }); this.p.k = 0 },
    input(W) { return this.p.input(W.skater) }, cam: (t, W) => { const [u, v] = hero(W); return { tu: mix(u, -14.8, .60), tv: mix(v, -.2, .7), dist: 48.1, fov: 14.4, pitch: 46.0, az: 40 - t * .6 } }, geese: { T: [-17.4, 1.6], at: 1.0, vel: [7.4, -1.8] } },
  { id: '03-四层剥离', kind: 'main', fore: [[1, -12.2, 9.4, .86, 2.6], [0, -26.0, 7.6, .90, .4], [0, -10.0, 10.8, .82, 4.0]], bars: 4, mood: 'day', pre: 3.4, layersAt: [1, 2, 3, 4], label: ['1 层  冰下水草和鱼', '2 层  冻住的气泡', '3 层  天空倒影', '4 层  留得住的冰刀印'],
    setup(W) { const p = this.p = new Pilot(LOOPS.eight, { loop: true, speed: 5.0 }); startOn(W, p, 40, 4.4) },
    input(W) { return this.p.input(W.skater) }, cam: (t, W) => { const [u, v] = hero(W); return { tu: mix(-19.4 + t * .25, u, .30), tv: mix(-2.0, v, .28), dist: 47.5 - 1.2 * ss(4.6, 6.0, t), fov: 14.7, pitch: 46.0 - t * .22, az: 37 + t * .35 } }, geese: { T: [-17, -1.0], at: 4.9, vel: [7.2, 1.6] } },
  { id: '04-木屋冰塘', kind: 'cabin', fore: [[0, 11.6, 4.2, .86, 3.6], [1, 29.4, 3.8, .84, 5.1]], bars: 2, mood: 'day', pre: 8.5,
    setup(W) { const p = this.p = new Pilot(LOOPS.pond, { loop: true, speed: 4.8 }); startOn(W, p, 60, 4.2) },
    input(W) { return this.p.input(W.skater) }, cam: (t) => ({ tu: 20.4 + t * .10, tv: -9.4, dist: 57 - t * .4, fov: 15.95, ap: 27, pitch: 37, az: 39.5 - t * .5 }) },
  { id: '05-急刹停靠', kind: 'main', fore: LOGFORE, bars: 1.3333, mood: 'day', pre: 2.12,
    setup(W) { this.p = new Pilot(W2(FILM.stop), { speed: 5.0 }); const a = toW(...FILM.stop[0]), b = toW(...FILM.stop[1]); W.reset({ x: a[0], z: a[1], yaw: Math.atan2(b[0] - a[0], b[1] - a[1]), v: 4.6 }); this.p.k = 0; this.b = false },
    input(W, t) { const s = W.skater, i = this.p.input(s), [u] = hero(W); if (u > -8.0) this.b = true; if (this.b && s.speed < .3 && !W.sitting) return { sit: true }; return this.b ? { turn: 0, brake: true } : i }, cam: (t) => ({ tu: -6.0 + t * .25, tv: 4.6 - t * .1, dist: 46.6 - t * .4, fov: 14.2, pitch: 45.5, az: 37 }) },
  { id: '06-并坐到晚霞', kind: 'main', fore: LOGFORE, bars: 3.6667, mood: 'day', cont: true, turn: [.55, 2.05],
    setup() { }, input: () => ({}), cam: (t) => { const k = ss(1.4, 7.2, t); return { tu: mix(-5.4, -3.9, k), tv: mix(4.35, 4.9, k), dist: mix(45.6, 48.6, k), fov: mix(14.2, 14.7, k), pitch: mix(45.5, 47.5, k), az: mix(37, 40.5, k) } }, geese: { T: [-2.0, 7.4], at: 5.0, vel: [6.6, -1.6] } }
]
{ let t = 0; for (const s of SHOTS) { s.t0 = +t.toFixed(5); s.dur = s.bars * BAR; t += s.dur; s.t1 = +t.toFixed(5) } }
// 候鸟：T、vel 都写在河道系，换到世界坐标
export const aimGeese = (W, g, dt) => W.geese.aim(W.cam, toW(...g.T), W.time + dt, toW(...g.vel))
export class Director {
  constructor(W) { this.W = W; this.i = -1; this.log = [] }
  begin() { const W = this.W; W.scratch.clear(); W.time = 0; W.mood('dusk'); W.practice([['wide', 700, { at: 30 }], ['tour', 1900, {}], ['cross', 420, { at: 50 }], ['log', 420, { at: 40 }], ['neck', 420, {}]]); SHOTS.forEach(q => { q.aimed = false }); this.log.length = 0; this.i = -1 }
  enter(n) {
    const W = this.W, s = this.s = SHOTS[n]; this.i = n; if (s.cont) { this.moodK = 0 } else { W.mood(s.mood); s.setup(W); const f = Math.round(s.pre * 60); for (let i = 0; i < f; i++) W.advance(1 / 60, s.input(W, (i - f) / 60)) }
    W.props.setFore(s.fore); W.layers(4); this.t = 0
  }
  // 渲染第 f 帧（60fps 绝对帧号）
  frame(f) {
    const W = this.W, T = f / 60; let n = SHOTS.findIndex(s => T < s.t1 - 1e-4); if (n < 0) n = SHOTS.length - 1; if (n !== this.i) this.enter(n); const s = this.s, t = this.t = T - s.t0
    W.advance(1 / 60, s.input(W, t)); if (s.turn) { const k = ss(...s.turn, t); if (k > 0 && this.moodK < 1) { this.moodK = k; W.moodMix('day', 'dusk', k) } }
    W.camera(1 / 60, { ...s.cam(t, W), cut: true })
    if (s.geese && !s.aimed) { const g = s.cam(s.geese.at, W), keep = { ...W.rig }; W.camera(0, { ...g, cut: true }); aimGeese(W, s.geese, s.geese.at - t); Object.assign(W.rig, keep); W.place(); s.aimed = true } if (!s.geese) W.geese.set(0, -900, W.time); W.geese.sync(W.time)
    let layer = 4; if (s.layersAt) { const b = Math.min(s.layersAt.length - 1, Math.floor(t / BAR)), u = t - b * BAR; layer = s.layersAt[b]; if (b > 0 && u < .42) W.wipe(layer, layer - 1, ss(0, .42, u) * 1.02 - .01); else W.layers(layer) }
    const k = W.skater; this.log.push({ f, T: +T.toFixed(4), shot: s.id, kind: s.kind, layer, v: +k.speed.toFixed(3), scrape: W.sitting ? 0 : +k.scrape.toFixed(3), om: +k.om.toFixed(3), lean: +k.lean.toFixed(3), stop: +k.stop.toFixed(3), stride: +k.stride.toFixed(3), foot: k.foot, phase: +k.phase.toFixed(3), striding: k.striding, sit: W.sitting, l: W.fish.feet[0].on, r: W.fish.feet[1].on })
    W.render(); return s.id
  }
}
