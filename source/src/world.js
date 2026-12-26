// 世界装配 + 确定性仿真步进 + 渲染管线
import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { buildField, LOG, AZ, toW, toR } from './field.js'
import { U, setMood, blendMood, bakeBrush, bakeNoise, Shadows, MOODS } from './look.js'
import { buildTerrain } from './terrain.js'
import { buildProps } from './props.js'
import { buildSubIce } from './subice.js'
import { bakeBubbles } from './bubbles.js'
import { ScratchField } from './scratch.js'
import { buildIce, Mirror, AOV } from './ice.js'
import { Girl } from './cast.js'
import { Skater, Pilot } from './skater.js'
import { LOOPS } from './routes.js'
import { rng } from './geo.js'
import { buildSnowfall, Spray, Geese } from './fx.js'
import { Post } from './post.js'
const lerp = THREE.MathUtils.lerp, clamp = THREE.MathUtils.clamp, ss = THREE.MathUtils.smoothstep
export const VIEW = { dist: 50, pitch: 46.5, az: AZ, fov: 15 }, CABIN_VIEW = { dist: 57, pitch: 37, az: AZ, fov: 15.6 }     // 超长焦准正交
export class World {
  async init(canvas, loader, opt = {}) {
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!opt.preserve }); r.outputColorSpace = THREE.LinearSRGBColorSpace; r.autoClear = false; r.info.autoReset = false; r.shadowMap.enabled = false
    const lite = opt.lite ?? (r.capabilities.maxTextureSize < 8192 || /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)); this.lite = lite; const step = async (p, t, d) => { loader?.step(p, t, d); await loader?.paint?.() }
    await step(16, '2/4 正在下载角色…'); const G = new GLTFLoader(); const files = [['dafeiyu', 3154216], ['xiaoke', 2796208]]; let got = 0; const total = files.reduce((a, f) => a + f[1], 0)
    const bufs = await Promise.all(files.map(([n]) => { const u = `./assets/${n}.glb`, on = k => { got += k; loader?.step(16 + 34 * Math.min(1, got / total), '2/4 正在下载角色…', (got / 1048576).toFixed(1) + ' / ' + (total / 1048576).toFixed(1) + ' MB') }; return loader ? loader.bytes(u, on) : fetch(u).then(q => q.arrayBuffer()) }))
    await step(52, '2/4 正在读取角色骨骼…'); const [ga, gb] = await Promise.all(bufs.map(b => G.parseAsync(b, './')))
    await step(56, '3/4 正在勾勒冰河岸线…'); this.field = buildField(); U.tField.value = this.field.tex; U.tField2.value = this.field.tex2; U.tBrush.value = bakeBrush(r); U.tNoise.value = bakeNoise(r)
    const S = this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(15, 16 / 9, 6, 260); this.cam.layers.enable(5)
    await step(64, '3/4 正在堆雪…'); const t = this.terrain = buildTerrain(this.field); S.add(t.ground, t.lip)
    await step(70, '3/4 正在搭旧木屋、种白桦…'); this.props = buildProps(this.field, t.groundH); S.add(this.props.group); this.field.bake()
    await step(78, '3/4 正在铺河床、种水草…'); this.sub = buildSubIce(this.field, this.props.sunk)
    await step(84, '4/4 正在冻住气泡…'); this.atlas = bakeBubbles(r, lite ? 1024 : 2048); this.scratch = new ScratchField(r, { width: opt.scratch || (lite ? 4096 : 8192) })
    this.film = !!opt.film; this.shadow = new Shadows(r, S, lite); this.mirror = new Mirror(r, S, opt.film ? 4 : 2); this.tSub = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: lite ? 0 : opt.film ? 4 : 2 }); this.post = new Post(r, opt.film ? 72 : 28); this.ice = buildIce({ atlas: this.atlas, scratch: this.scratch, tSub: this.tSub.texture, tRefl: this.mirror.rt.texture }); S.add(this.ice.mesh)
    this.fish = new Girl(ga, { scale: 1.03, hat: true }); this.ke = new Girl(gb, { scale: .98, scarf: [.86, .80, .70] }); for (const g of [this.fish, this.ke]) { S.add(g.root, g.ribbon); g.root.traverse(o => o.layers.enable(4)); g.ribbon.layers.enable(4) } this.ke.root.traverse(o => o.layers.enable(3))
    this.snow = buildSnowfall(lite ? 420 : 860); this.spray = new Spray(); this.geese = new Geese(); S.add(this.snow.mesh, this.spray.mesh, this.geese.mesh); this.R = rng(911)
    this.skater = new Skater(this.field); this.time = 0; this.sitK = 0; this.sitting = false; this.last = [null, null]; this.log = []
    const ax = Math.cos(LOG.yaw), az = -Math.sin(LOG.yaw), nx = Math.sin(LOG.yaw), nz = Math.cos(LOG.yaw), seat = (k, y) => ({ x: LOG.x + ax * k + nx * .12, y, z: LOG.z + az * k + nz * .12, yaw: LOG.yaw }); this.seats = { me: seat(.44, LOG.seatY), ke: seat(-.42, LOG.seatY + .01) }
    const [sx, sz] = this.home = toW(-14, -.4); this.view = { ...VIEW }; this.rig = { tx: sx, tz: sz, ty: .4, ...VIEW }; this.reset({ x: sx, z: sz, yaw: -1.2, v: 0 })
    await step(89, '4/4 正在准备光影…'); this.resize(canvas.clientWidth || 1280, canvas.clientHeight || 720, opt.dpr || 1); this.mood(opt.mood || 'day')
    await step(95, '4/4 正在绘制第一帧…'); this.practice([['tour', 1500, {}], ['pond', 420, { at: 20 }], ['wide', 460, { at: 60 }]]); this.reset({ x: sx, z: sz, yaw: -1.2, v: 0 }); this.advance(1 / 60, {}); this.snapCam(); this.render(); return this
  }
  bakeLight() { this.props.full(); this.props.cookies.aim(); this.shadow.bakeStatic(); this.cullAt = null }
  mood(n) { this.moodName = n; setMood(n); this.ke.sit(this.seats.ke.x, this.seats.ke.y, this.seats.ke.z, this.seats.ke.yaw, 1 / 60, { gaze: .35 }); this.bakeLight(); this.post.out.material.uniforms.uWarm.value = n === 'dusk' ? 1 : 0 }
  moodMix(a, b, k) { blendMood(a, b, k); this.moodName = k > .5 ? b : a; this.bakeLight(); this.post.out.material.uniforms.uWarm.value = k }
  resize(w, h, dpr = 1) { this.dpr = dpr; this.r.setPixelRatio(1); const W = this.W = Math.round(w * dpr), H = this.H = Math.round(h * dpr); this.r.setSize(W, H, false); { const k = this.film ? 1 : .75; this.tSub.setSize(Math.round(this.W * k), Math.round(this.H * k)) }; this.mirror.size(W, H); this.post.size(W, H); this.ice.uniforms.uRes.value.set(W, H); this.cam.aspect = W / H; this.snow.uni.uPx.value = this.spray.uni.uPx.value = H / 1080 }
  layers(n) { this.ice.uniforms.uLayers.value = n; this.ice.uniforms.uWipe.value.w = 0 }
  wipe(a, b, x) { this.ice.uniforms.uWipe.value.set(a, b, x, 1) }
  aov(n) { this.ice.uniforms.uAov.value = AOV[n] ?? 0 }
  reset(o = {}) { this.skater.reset(o); this.last = [null, null]; this.sitK = 0; this.sitting = false; this.sub.school.warp(this.skater.x, this.skater.z); for (const T of this.fish.tails) T.p = []; if (o.clear) this.scratch.clear(); return this }
  // 固定 1/120s 物理子步；每次调用产生一次姿态 + 一次刀痕写入
  advance(dt, inp = {}) {
    const n = Math.max(1, Math.round(dt * 120)), s = this.skater; this.time += dt; U.uTime.value = this.time
    if (inp.sit && !this.sitting && Math.hypot(s.x - this.seats.me.x, s.z - this.seats.me.z) < 3.2) { this.sitting = true; this.from = { x: s.x, z: s.z, yaw: s.yaw } } if (this.sitting && inp.stand) { this.sitting = false; this.reset({ x: this.seats.me.x + .3, z: this.seats.me.z + 1.1, yaw: .5, v: .8 }) }
    if (this.sitting) { this.sitK = Math.min(1, this.sitK + dt / .85); const k = THREE.MathUtils.smootherstep(this.sitK, 0, 1), q = this.seats.me, dy = Math.atan2(Math.sin(q.yaw - this.from.yaw), Math.cos(q.yaw - this.from.yaw)); this.fish.sit(lerp(this.from.x, q.x, k), lerp(.12, q.y, k) + Math.sin(k * Math.PI) * .20, lerp(this.from.z, q.z, k), this.from.yaw + dy * k, dt, { gaze: -.3 * k, lean: -.05 * k, phase: 1.3 }); s.x = this.fish.root.position.x; s.z = this.fish.root.position.z; s.vx = s.vz = 0; s.scrape = 0; this.last = [null, null] }
    else { for (let i = 0; i < n; i++) s.step(dt / n, inp); this.fish.skate(s, dt); this.marks(dt, n) }
    const near = Math.hypot(s.x - this.seats.ke.x, s.z - this.seats.ke.z); this.ke.sit(this.seats.ke.x, this.seats.ke.y, this.seats.ke.z, this.seats.ke.yaw, dt, { gaze: this.sitting ? .42 : clamp(Math.atan2(s.x - this.seats.ke.x, s.z - this.seats.ke.z) - this.seats.ke.yaw, -.75, .75) * (near < 14 ? 1 : .3), lean: this.sitting ? .06 : 0, wave: !this.sitting && near < 7 && near > 2 })
    const a = this.sitting ? .9 : 0; this.sub.school.step(dt, this.time, s.x + a * .2, s.z + a * 1.5, s.vx, s.vz); this.sub.school.sync(); this.spray.step(dt); this.geese.sync(this.time); this.sub.wake.value.set(s.x, s.z, 0, .5 + .5 * Math.min(1, s.speed / 3))
  }
  // 进场前先用真实求解器快进几段练习，冰面带着旧刀痕开场（不是贴图）
  practice(list) { const keep = this.log; this.log = null; for (const [route, frames, o] of list) { const p = new Pilot(LOOPS[route], { loop: true, speed: 4.6, ...o }), a = p.path[(o?.at || 0) % p.path.length], b = p.path[((o?.at || 0) + 4) % p.path.length]; this.reset({ x: a[0], z: a[1], yaw: Math.atan2(b[0] - a[0], b[1] - a[1]), v: 3.5 }); p.k = o?.at || 0; for (let i = 0; i < frames; i++) { this.skater.step(1 / 120, p.input(this.skater)); this.skater.step(1 / 120, p.input(this.skater)); this.fish.skate(this.skater, 1 / 60); this.time += 1 / 60; this.marks(1 / 60) } } this.log = keep; for (let i = 0; i < 700; i++) this.spray.l[i * 2] = 0 }
  // 刀痕：普通滑行=发丝级浅痕（半宽 3–4mm，强度 .22–.36）；只有大侧向压刃才提亮到 .92；外弧离散喷印碎冰晶簇
  marks(dt, n) {
    const s = this.skater, seg = [], f = this.fish.feet, R = this.R, st = { t: +this.time.toFixed(4), l: +f[0].on, r: +f[1].on, seg: 0, gap: 0, k: 0 }, press = ss(s.scrape, .34, .92) * (1 - s.stop), v = s.speed || 1, side = Math.abs(s.om) > .4 ? -Math.sign(s.om) : 0, nx = s.vz / v * side, nz = -s.vx / v * side
    f.forEach((q, i) => { const p = this.last[i]; if (q.on) { const w = .0032 + .0008 * Math.min(1, s.stride) + .0022 * press, k = lerp(.235 + .085 * Math.min(1, s.stride) + .035 * Math.sin(this.time * 2.3 + i * 2), .92, press), pw = s.stop > .1 ? .035 + .10 * s.stop : s.scrape > .3 ? .020 + .035 * press : 0; const a = p && Math.hypot(q.w.x - p[0], q.w.z - p[1]) < .6 ? p : null; st.k = Math.max(st.k, k)
      if (a) { seg.push({ ax: a[0], az: a[1], bx: q.w.x, bz: q.w.z, w, k: s.stop > .5 ? .34 : k, pw, pk: Math.min(.86, press * .34 + s.stop * .70 * (.6 + .4 * R())) }); st.seg++ }
      // 弯道外弧：星点状碎冰渣链
      const m = side && s.stop < .3 ? ss(s.scrape, .30, .80) * Math.min(1, v / 3) * 620 * dt : s.stop > .3 ? Math.min(1, v / 2) * 260 * dt : 0; for (let c = Math.floor(m + R()); c-- > 0 && seg.length < 90;) { const o = .015 - Math.log(1 - R() * .985) * .115, t = R(), jx = (R() - .5) * .10, jz = (R() - .5) * .10, x = (p ? lerp(p[0], q.w.x, t) : q.w.x) + nx * o + jx + (s.stop > .3 ? s.vx / v * o * 2 : 0), z = (p ? lerp(p[1], q.w.z, t) : q.w.z) + nz * o + jz + (s.stop > .3 ? s.vz / v * o * 2 : 0); seg.push({ ax: x, az: z, bx: x, bz: z, w: 0, k: 0, pw: .007 + .017 * R() ** 2.2, pk: .60 + .40 * R() }) }
      this.last[i] = [q.w.x, q.w.z] } else this.last[i] = null })
    this.scratch.step(seg, dt * 60); this.stat = st; if (this.log) { this.log.push({ ...st, x: s.x, z: s.z, v: s.speed, foot: s.foot, striding: s.striding, lean: s.lean, scrape: s.scrape, slip: s.slip, fl: [f[0].w.x, f[0].w.z, f[0].h], fr: [f[1].w.x, f[1].w.z, f[1].h] }); if (this.log.length > 20000) this.log.shift() }
    const amt = Math.max(0, s.scrape - .22) * Math.min(1, s.speed / 2.5); if (amt > .02) for (const q of f) if (q.on) this.spray.emit(q.w.x, q.w.z, s.vx, s.vz, amt * .8, dt, s.stop > .3 ? 0 : side)
  }
  // 跟拍：弹簧跟随 + 速度前视。视线中心夹在河道内，画外永远留足雪原裙边
  camera(dt, over) {
    const s = this.skater, R = this.rig, k = r => 1 - Math.exp(-r * dt); let v = { ...this.view, ...(over || {}) }
    let tx, tz; if (v.tu !== undefined) [tx, tz] = toW(v.tu, v.tv); else { const [u, w] = toR(s.x + s.vx * .5, s.z + s.vz * .5), pd = this.field.zones(u, w).pond; if (!over) for (const n of ['dist', 'pitch', 'fov']) v[n] = lerp(VIEW[n], CABIN_VIEW[n], ss(pd, .25, .9)); [tx, tz] = toW(lerp(clamp(u, -25.5, 26), 21.2, pd * .55), lerp(clamp(w, -7.5, 8.2), -6.6, ss(pd, .2, .9) * .8)) }
    if (over?.cut) Object.assign(R, { tx, tz, dist: v.dist, pitch: v.pitch, az: v.az, fov: v.fov, ty: v.ty ?? .4, ap: v.ap }); else { const q = k(v.rate ?? 2.2); R.tx += (tx - R.tx) * q; R.tz += (tz - R.tz) * q; for (const n of ['dist', 'pitch', 'az', 'fov']) R[n] += (v[n] - R[n]) * k(1.1); R.ty += ((v.ty ?? .4) - R.ty) * q }
    this.place()
  }
  snapCam() { this.camera(0, { cut: true }) }
  // 主角焦点：并坐时取两人中点
  hero() { const a = this.fish.root.position, k = this.sitting ? THREE.MathUtils.smootherstep(this.sitK, 0, 1) : 0; return new THREE.Vector3(lerp(a.x, (this.seats.me.x + this.seats.ke.x) / 2, k), a.y + .48 - .1 * k, lerp(a.z, (this.seats.me.z + this.seats.ke.z) / 2, k)) }
  place() {
    const R = this.rig, c = this.cam, p = R.pitch * Math.PI / 180, a = R.az * Math.PI / 180, d = R.dist, asp = c.aspect; c.fov = asp > 1.3 ? R.fov : R.fov * 1.32; c.position.set(R.tx + d * Math.sin(a) * Math.cos(p), R.ty + d * Math.sin(p), R.tz + d * Math.cos(a) * Math.cos(p)); c.lookAt(R.tx, R.ty, R.tz); c.near = Math.max(4, d - 40); c.far = d + 170; c.updateProjectionMatrix(); c.updateMatrixWorld()
    const h = this.hero(), v = h.clone().applyMatrix4(c.matrixWorldInverse), L = this.post.lens.value; L.x = -v.z; this.post.ap = R.ap ?? 38; this.post.nf.value.set(c.near, c.far); h.project(c); const r = .62 / (d * Math.tan(c.fov * Math.PI / 360)); U.uFocus.value.set(h.x, h.y, r * (this.sitting ? 1.75 : 1.4), asp)
    const [u, w] = toR(R.tx, R.tz); if (!this.cullAt || Math.hypot(u - this.cullAt[0], w - this.cullAt[1]) > 1.2) { const hh = d * Math.tan(c.fov * Math.PI / 360); this.props.cull(u, w, hh * asp + 3, -hh / Math.sin(p) - 13, hh / Math.sin(p) + 9); this.cullAt = [u, w] }
  }
  render(target = null) {
    for (const g of [this.fish, this.ke]) { g.camPitch = this.rig.pitch; g.camAz = this.rig.az * Math.PI / 180 }
    const r = this.r, c = this.cam, s = this.skater; r.info.reset(); this.ice.uniforms.uEye.value.copy(c.position); this.sub.eye.value.copy(c.position); this.snow.uni.uC.value.set(this.rig.tx, 0, this.rig.tz)
    this.shadow.dynamic(s.x, s.z)
    r.setClearColor(0x05070d, 1); r.setRenderTarget(this.tSub); r.clear(); r.render(this.sub.scene, c)
    this.mirror.render(c, this.ice.uniforms.uRM)
    r.setRenderTarget(this.post.main); r.setClearColor(0xc8c4e0, 0); r.clear(); r.render(this.scene, c); r.setRenderTarget(null)
    this.post.out.material.uniforms.uT.value = this.time; this.post.render(target); this.calls = r.info.render.calls
  }
}
export { MOODS }
