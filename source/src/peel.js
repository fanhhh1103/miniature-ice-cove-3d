// 固定机位四层剥离对比片：晴冬 1→4 叠上去、4→1 撕回来；晚霞再叠一遍。物理照常跑，只切 uLayers / uWipe
import { Pilot } from './skater.js'
import { LOOPS } from './routes.js'
import { toW } from './field.js'
import { aimGeese } from './director.js'
const BAR = 1.875, ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
export const PEEL = [['day', 1, 0], ['day', 2, 1], ['day', 3, 1], ['day', 4, 1], ['day', 3, -1, .3333], ['day', 2, -1, .3333], ['day', 1, -1, .3334], ['dusk', 1, 0], ['dusk', 2, 1], ['dusk', 3, 1], ['dusk', 4, 1.0, 1.6]].reduce((o, [mood, n, dir, bars = 1]) => { const t0 = o.length ? o.at(-1).t1 : 0; o.push({ mood, n, dir, t0, t1: t0 + bars * BAR }); return o }, [])
export const PEEL_SEC = PEEL.at(-1).t1, FIX = { tu: -19.4, tv: -1.6, dist: 45, fov: 14.6, pitch: 44.4 }, FORE = [[1, -12.2, 9.4, .86, 2.6], [0, -26.0, 7.6, .90, .4], [0, -10.0, 10.8, .82, 4.0]]
// 四层静帧同一机位、同一时刻（day / dusk 共用一套滑行历史）
export function pose(P, mood) {
  const W = P.w, [x, z] = toW(-18.9, -2.6), F = { ...FIX, az: 38 }; P.mood(mood); P.reset({}); W.practice([['wide', 760, { at: 30 }], ['cross', 420, {}], ['tour', 1500, {}]]); W.reset({ x, z, yaw: 0, v: 4 }); P.pilot('eight', { speed: 4.8 }); P.drive(700); W.props.setFore(FORE); P.layers(4)
  W.camera(0, { ...F, cut: true }); aimGeese(W, { T: [-17.4, -.6], vel: [7.0, 1.5] }, 0); W.geese.sync(W.time); return F
}
export class Peel {
  constructor(W) { this.W = W; this.log = []; W.props.setFore(FORE); this.i = -1; W.mood('day'); W.scratch.clear(); W.practice([['wide', 760, { at: 30 }], ['cross', 420, {}], ['tour', 1500, {}]]); { const [x, z] = toW(-18.9, -2.6); W.reset({ x, z, yaw: 0, v: 4 }) } this.p = new Pilot(LOOPS.eight, { loop: true, speed: 4.8 }); for (let i = 0; i < 560; i++) W.advance(1 / 60, this.p.input(W.skater)) }
  frame(f) {
    const W = this.W, T = f / 60, i = PEEL.findIndex(s => T < s.t1 - 1e-4), k = i < 0 ? PEEL.length - 1 : i, s = PEEL[k], u = T - s.t0; if (k !== this.i) { if (this.i < 0 || PEEL[this.i].mood !== s.mood) { W.mood(s.mood); this.aim = true } this.i = k }
    W.advance(1 / 60, this.p.input(W.skater)); W.camera(1 / 60, { ...FIX, az: 36.6 + T * .22, cut: true }); if (this.aim) { this.aim = false; aimGeese(W, { T: [-17.4, -.6], vel: [7.0, 1.5] }, s.mood === 'day' ? 5.1 : 4.9) } W.geese.sync(W.time)
    const d = s.dir < 0 ? .30 : .46, e = ss(0, d, u) * 1.02 - .01; if (s.dir > 0 && u < d) W.wipe(s.n, s.n - 1, e); else if (s.dir < 0 && u < d) W.wipe(s.n + 1, s.n, 1 - e); else W.layers(s.n)
    const q = W.skater; this.log.push({ f, T: +T.toFixed(4), shot: 'peel', layer: s.n, v: q.speed, scrape: q.scrape, om: q.om, stop: q.stop, phase: q.phase, striding: q.striding, sit: false }); W.render()
  }
}
