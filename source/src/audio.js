// 真冰刀采样 + BiquadFilter 耦合侧滑冲量。网页实时与影片离线混音共用这一张图
const BASE = './assets/audio/', FILES = { carve: 'carve.wav', glide: 'glide.wav', wind: 'wind.wav', push0: 'push0.wav', push1: 'push1.wav', push2: 'push2.wav', stop: 'stop.wav', sit: 'sit.wav', geese: 'geese.wav', music: 'glass-bay.mp3' }
export const MID = { from: 4, to: 15, db: -1.8, ramp: .12 }            // v02：影片中段给小提琴让位
export const MUSIC = { filmStart: 12.5, loopStart: 12.52, loopEnd: 12.52 + 26 * 1.875 }
export async function loadBuffers(ctx, base = BASE) { return Object.fromEntries(await Promise.all(Object.entries(FILES).map(async ([k, f]) => { const r = await fetch(base + f); if (!r.ok) throw Error('音频缺失 ' + f); return [k, await ctx.decodeAudioData(await r.arrayBuffer())] }))) }
export class Mix {
  constructor(ctx, buf) {
    this.ctx = ctx; this.buf = buf; const g = (v, to) => { const n = ctx.createGain(); n.gain.value = v; n.connect(to); return n }, bq = (type, f, q, to, gain = 0) => { const n = ctx.createBiquadFilter(); n.type = type; n.frequency.value = f; n.Q.value = q; n.gain.value = gain; n.connect(to); return n }
    this.out = g(1, ctx.destination); this.sfx = g(1, this.out); this.skate = g(1, this.sfx)   // skate = 滑行 + 刻冰 + 蹬冰 + 急刹，中段压低只动这条
    this.duck = g(1, this.out); this.shelf = bq('highshelf', 3200, .7, this.duck, -7); this.music = g(.62, this.shelf)
    // 滑行：低通随速度打开；刻冰：高通 + 峰值滤波，中心频率与增益由侧滑冲量推动
    this.glideG = g(0, this.skate); this.glideF = bq('lowpass', 900, .5, this.glideG); this.carveG = g(0, this.skate); this.carveP = bq('peaking', 4200, .8, this.carveG, 4); this.carveF = bq('highpass', 1700, .6, this.carveP); this.windG = g(.16, this.sfx); this.shotF = bq('highpass', 600, .5, this.skate)
  }
  loops(t = 0) { for (const [n, to] of [['glide', this.glideF], ['carve', this.carveF], ['wind', this.windG]]) { const s = this.ctx.createBufferSource(); s.buffer = this.buf[n]; s.loop = true; s.connect(to); s.start(t) } }
  play(n, t, gain = 1, rate = 1, to = this.shotF) { const s = this.ctx.createBufferSource(), g = this.ctx.createGain(); s.buffer = this.buf[n]; s.playbackRate.value = rate; g.gain.value = gain; s.connect(g); g.connect(to); s.start(t); return s }
  // 每帧参数：s = {v, scrape, stop, om}
  set(s, t, tau) {
    const v = Math.min(1, s.v / 5), k = Math.min(1.15, Math.max(0, s.scrape - .12)), P = (p, x) => tau ? p.setTargetAtTime(x, t, tau) : p.linearRampToValueAtTime(x, t)
    P(this.glideG.gain, .34 * v ** 1.2 * (1 - .35 * Math.min(1, k))); P(this.glideF.frequency, 700 + 1500 * v); P(this.carveG.gain, .43 * k ** 1.35 * Math.min(1, s.v / 1.2)); P(this.carveP.frequency, 3400 + 2600 * Math.min(1, k)); P(this.carveP.gain, 2 + 6 * Math.min(1, k)); P(this.duck.gain, 1 - .10 * Math.min(1, k))
  }
}
export async function createSound() {
  const ctx = new AudioContext({ latencyHint: 'interactive' }), m = new Mix(ctx, await loadBuffers(ctx)); m.out.disconnect(); const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -9; lim.ratio.value = 8; lim.attack.value = .004; lim.release.value = .14; m.out.connect(lim); lim.connect(ctx.destination); m.out.gain.value = 0; m.out.gain.setTargetAtTime(.95, ctx.currentTime, .5); m.loops(ctx.currentTime)
  const mu = ctx.createBufferSource(); mu.buffer = m.buf.music; mu.loop = true; mu.loopStart = MUSIC.loopStart; mu.loopEnd = MUSIC.loopEnd; mu.connect(m.music); mu.start(0, .35)
  let ph = 0, st = 0, sat = false, n = 0, mood = 'day', honk = 0, quiet = false
  return { ctx, mix: m, mood(x) { mood = x }, mute(on) { quiet = on; m.out.gain.setTargetAtTime(on ? 0 : .95, ctx.currentTime, .06) }, resume() { ctx.resume() },
    update(s, w) { const t = ctx.currentTime; m.set({ v: w.sitting ? 0 : s.speed, scrape: w.sitting ? 0 : s.scrape, stop: s.stop }, t, .03); if (s.striding && ph < .36 && s.phase >= .36) m.play('push' + (n++ % 3), t, .20 + .10 * Math.random(), .94 + Math.random() * .14); ph = s.striding ? s.phase : 0; if (s.stop > .35 && st <= .35 && s.speed > 1.2) m.play('stop', t, .55); st = s.stop; if (w.sitting && !sat) m.play('sit', t + .72, .5, .85); sat = w.sitting; if (mood === 'dusk' && t > honk) { honk = t + 24 + Math.random() * 14; w.geese.aim(w.cam, [w.rig.tx, w.rig.tz + 1.5], w.time + 3, [9, -2.4]); m.play('geese', t + .6, .16, 1, m.sfx) } } }
}
// 影片离线混音：直接吃导演日志（每帧 v / scrape / stop / stride）
export async function renderFilm(log, seconds, { music = true, sfx = true, base = BASE, geese = [[2.0, .22], [20.2, .24]], mid = MID } = {}) {
  const ctx = new OfflineAudioContext(2, Math.ceil(seconds * 48000), 48000), m = new Mix(ctx, await loadBuffers(ctx, base)); m.loops(0); if (!music) m.music.gain.value = 0; if (!sfx) m.sfx.gain.value = 0
  const mu = ctx.createBufferSource(); mu.buffer = m.buf.music; mu.connect(m.music); mu.start(0, MUSIC.filmStart); let p = null, n = 0; const cues = []
  for (const q of log) { const t = q.T; if (!p || p.shot !== q.shot) for (const a of [m.glideG.gain, m.carveG.gain]) a.setValueAtTime(a.value, t); m.set(q, t + 1 / 120, 0); const cue = (k, ...a) => { cues.push({ t: +t.toFixed(3), k }); m.play(k, ...a) }; if (p && p.shot === q.shot) { if (q.striding && q.stop < .05 && p.phase < .36 && q.phase >= .36) cue('push' + (n % 3), t, .22, [.97, 1.04, .93][n++ % 3]); if (q.stop > .35 && p.stop <= .35 && q.v > 1.2) cue('stop', t, .55); if (q.sit && !p.sit) cue('sit', t + .72, .55, .85) } p = q }
  if (mid) { const g = m.skate.gain, k = 10 ** (mid.db / 20); g.setValueAtTime(1, 0); g.setValueAtTime(1, mid.from - mid.ramp); g.linearRampToValueAtTime(k, mid.from); g.setValueAtTime(k, mid.to); g.linearRampToValueAtTime(1, mid.to + mid.ramp) }
  for (const [t, g] of geese) { m.play('geese', t, g, 1, m.sfx); cues.push({ t, k: 'geese' }) }
  m.out.gain.setValueAtTime(0, 0); m.out.gain.linearRampToValueAtTime(1, .06); m.out.gain.setValueAtTime(1, seconds - .55); m.out.gain.linearRampToValueAtTime(0, seconds - .01)
  return { buffer: await ctx.startRendering(), cues }
}
