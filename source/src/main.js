import { World } from './world.js'
import { Pilot } from './skater.js'
import { Probe } from './probe.js'
import { LOOPS } from './routes.js'
import { LOG, toW, toR, centerV } from './field.js'
const $ = s => document.querySelector(s), Q = new URLSearchParams(location.search)
export async function start({ loader }) {
  const canvas = $('#view'), w = new World(), film = Q.has('film'); if (Q.has('noui') || film) document.body.classList.add('clean')
  const cap = Math.min(devicePixelRatio || 1, /Mobi|Android|iPhone/i.test(navigator.userAgent) ? 1.25 : 1.5)
  await w.init(canvas, loader, { mood: Q.get('mood') || 'day', dpr: film ? 1 : cap, preserve: film, film: film && !Q.has('live'), scratch: +Q.get('scratch') || 0 })
  if (Q.has('layers')) w.layers(+Q.get('layers')); if (Q.has('aov')) w.aov(Q.get('aov'))
  window.__SKATE_PROBE__ = new Probe(w); window.__B113__ = { world: w, live: null, frames: [] }
  if (film) return
  // ---------- 输入 ----------
  const key = {}, map = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'u', KeyW: 'u', Space: 'b', KeyE: 'e' }; let auto = new Pilot(LOOPS.tour, { loop: true, speed: 4.6 }), idle = 0, drag = null, seated = 0
  const mine = () => { if (auto) { auto = null; $('#auto').setAttribute('aria-pressed', 'false') } idle = 0 }
  addEventListener('keydown', e => { const k = map[e.code]; if (!k || e.target.closest?.('button')&&e.code==='Space') return; e.preventDefault(); if (!e.repeat && k === 'e') return toggleSit(); key[k] = 1; mine(); if (w.sitting && k !== 'b') key.stand = 1 }); addEventListener('keyup', e => { const k = map[e.code]; if (k) key[k] = 0 }); addEventListener('blur', () => { for (const k in key) key[k] = 0 })
  canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, dx: 0, dy: 0 }; canvas.setPointerCapture(e.pointerId); mine() }); canvas.addEventListener('pointermove', e => { if (drag) { drag.dx = e.clientX - drag.x; drag.dy = e.clientY - drag.y } }); for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, () => drag = null)
  const toggleSit = () => { if (w.sitting) { key.stand = 1; return } mine(); const s = w.skater; if (Math.hypot(s.x - w.seats.me.x, s.z - w.seats.me.z) < 3.2) key.sit = 1; else { auto = toSeat(s); auto.toSeat = true } }
  // 沿河道中线回到倒木正前方
  const toSeat = s => { const [u] = toR(s.x, s.z), pts = [[s.x, s.z]], end = [LOG.u - .9, LOG.v + 2.1], dir = end[0] > u ? 1 : -1; for (let q = u + dir * 3; (end[0] - q) * dir > 3; q += dir * 3) pts.push(toW(q, centerV(q))); pts.push(toW(end[0] - dir * 2.6, end[1] + .6), toW(...end)); return new Pilot(pts, { speed: 3.9 }) }
  const read = () => { if (auto) { const i = auto.input(w.skater); if (auto.toSeat && Math.hypot(w.skater.x - w.seats.me.x, w.skater.z - w.seats.me.z) < 2.6) { auto = null; return { sit: true } } return i } let turn = (key.l ? 1 : 0) - (key.r ? 1 : 0), push = !!key.u; if (drag) { const l = Math.hypot(drag.dx, drag.dy); if (l > 14) { const want = Math.atan2(drag.dx, drag.dy) + w.rig.az * Math.PI / 180, e = Math.atan2(Math.sin(want - w.skater.yaw), Math.cos(want - w.skater.yaw)); turn = Math.max(-1, Math.min(1, e * 1.7)); push = true } } const o = { turn, push, brake: !!key.b, sit: key.sit, stand: key.stand }; key.sit = key.stand = 0; return o }
  // ---------- 界面 ----------
  const press = (id, on) => $(id).setAttribute('aria-pressed', on)
  $('#mood').onclick = () => { w.mood(w.moodName === 'day' ? 'dusk' : 'day'); $('#mood').textContent = w.moodName === 'day' ? '晴冬正午' : '粉紫晚霞'; sound?.mood(w.moodName) }
  for (const b of document.querySelectorAll('#layers button')) b.onclick = () => { w.layers(+b.dataset.n); document.querySelectorAll('#layers button').forEach(q => q.setAttribute('aria-pressed', q === b)); $('#lname').textContent = b.title }
  $('#auto').onclick = () => { auto = auto ? null : new Pilot(LOOPS.tour, { loop: true, speed: 4.6 }); if (auto) { key.stand = w.sitting ? 1 : 0; let m = 1e9; auto.path.forEach((p, i) => { const d = Math.hypot(p[0] - w.skater.x, p[1] - w.skater.z); if (d < m) { m = d; auto.k = i } }) } press('#auto', !!auto) }
  $('#sit').onclick = toggleSit; $('#hide').onclick = () => { document.body.classList.add('clean'); $('#show').focus?.() }; $('#show').onclick = () => document.body.classList.remove('clean')
  let sound = null; const wake = async () => { if (!sound) { try { const m = await import('./audio.js'); sound = await m.createSound(); sound.mood(w.moodName); if (muted) sound.mute(true) } catch (e) { console.warn(e) } } sound?.resume() }; let muted = Q.has('mute'); addEventListener('pointerdown', wake, { once: true }); addEventListener('keydown', wake, { once: true }); $('#mute').onclick = () => { muted = !muted; sound?.mute(muted); $('#mute').textContent = muted ? '声音 关' : '声音 开'; press('#mute', !muted) }
  let rs = 0; addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(() => { w.resize(innerWidth, innerHeight, w.dpr); w.place() }, 80) }); w.resize(innerWidth, innerHeight, cap)
  // ---------- 主循环：真实时间 -> 1/120s 整数子步 ----------
  let last = performance.now(), acc = 0, slow = 0; const B = window.__B113__
  const tick = now => {
    requestAnimationFrame(tick); const el = Math.min(.1, (now - last) / 1000); last = now; acc += el; const n = Math.min(12, Math.round(acc * 120)); acc -= n / 120; if (B.frames.length < 4000) B.frames.push(now)
    if (n > 0) { w.advance(n / 120, read()); w.camera(n / 120, w.sitting ? { tu: LOG.u + 1.2, tv: LOG.v + .8, dist: 47, pitch: 45, fov: 14.6, rate: 1.4 } : null) }
    w.render(); sound?.update(w.skater, w)
    // 自适应分辨率：持续掉帧才降一档
    slow = el > .024 ? slow + 1 : Math.max(0, slow - .25); if (slow > 90 && w.dpr > .8 && !Q.has('lock')) { slow = 0; w.resize(innerWidth, innerHeight, w.dpr * .82) }
  }
  requestAnimationFrame(tick)
}
