// window.__SKATE_PROBE__ ：确定性复现 + v02 视角/尺度/密度自动测算接口。所有输入序列都走真实物理求解器与真实骨骼足端
import { Pilot } from './skater.js'
import { LOOPS } from './routes.js'
import * as THREE from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'
import { U } from './look.js'
import { Director, SHOTS, DURATION } from './director.js'
import { Peel, PEEL, PEEL_SEC, pose } from './peel.js'
import { toR, toW, yawR } from './field.js'
import { EXT_U, EXT_V0, EXT_V1 } from './terrain.js'
const b64 = o => { let t = ''; for (let i = 0; i < o.length; i += 32768) t += String.fromCharCode(...o.subarray(i, i + 32768)); return btoa(t) }
export class Probe {
  constructor(w) { this.w = w; this.dt = 1 / 60 }
  reset(o = {}) { this.w.log.length = 0; this.w.reset({ clear: true, ...o }); return this.state() }
  state() { const s = this.w.skater; return { x: s.x, z: s.z, yaw: s.yaw, v: s.speed, vx: s.vx, vz: s.vz, om: s.om, lean: s.lean, slip: s.slip, scrape: s.scrape, stop: s.stop, stride: s.stride, foot: s.foot, contact: this.w.fish.feet.map(f => f.on), feet: this.w.fish.feet.map(f => f.w.toArray()), sitting: this.w.sitting, t: this.w.time } }
  step(n = 1, inp = {}) { for (let i = 0; i < n; i++) this.w.advance(this.dt, inp); return this.state() }
  pilot(name, o = {}) { return this.P = new Pilot(Array.isArray(name) ? name : LOOPS[name], { loop: !Array.isArray(name), speed: 4.6, ...o }) }
  drive(n, extra) { for (let i = 0; i < n; i++) this.w.advance(this.dt, { ...this.P.input(this.w.skater), ...extra }); return this.state() }
  film() { const d = this.D = new Director(this.w); d.begin(); return { frames: Math.round(DURATION * 60), shots: SHOTS.map(({ id, kind, t0, t1, label }) => ({ id, kind, t0, t1, label })) } }
  peel() { this.D = new Peel(this.w); return { frames: Math.round(PEEL_SEC * 60), steps: PEEL } }
  toW(u, v) { return toW(u, v) } toR(x, z) { return toR(x, z) } yawR(du, dv) { return yawR(du, dv) }
  pose(mood) { return this.fix = pose(this, mood) }
  log() { return this.w.log }
  mood(m) { this.w.mood(m) } layers(n) { this.w.layers(n) } aov(n) { this.w.aov(n) }
  shot(o) { this.w.camera(0, { cut: true, ...o }); this.w.render(); return this.w.calls }
  // ---- 掩码渲染：几何分类缓冲（线性浮点）。冰=(冻泡权重,2,日照) 雪=(1,日照,N·L) 冻土=(.3,…) 近景枝=(0,0,7) 角色=(0,0,5) 其他=0；alpha=0 表示什么都没画到（露底）
  buffer(aov = 5) {
    const w = this.w, u = w.post.out.material.uniforms, a = w.ice.uniforms.uAov.value; w.ice.uniforms.uAov.value = aov; U.uDbg.value = 1; w.render()
    const W = w.W, H = w.H, b = new Float32Array(W * H * 4), rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.FloatType }), m = this.copy ??= new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: { t: { value: null } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 v;uniform sampler2D t;void main(){gl_FragColor=texture2D(t,v);}' }))
    m.material.uniforms.t.value = w.post.main.texture; w.r.setRenderTarget(rt); m.render(w.r); w.r.readRenderTargetPixels(rt, 0, 0, W, H, b); w.r.setRenderTarget(null); rt.dispose(); w.ice.uniforms.uAov.value = a; U.uDbg.value = 0; return { W, H, b }
  }
  // 供像素门禁用的 8 位掩码：R 类别(200 冰/100 雪/60 冻土/30 近景枝/20 角色/0 其他) G 冻泡权重|日照 B 日照|N·L。aov=6 时 G=刃线强度
  mask(aov = 5) { const { W, H, b } = this.buffer(aov), o = new Uint8Array(W * H * 3), q = v => Math.round(255 * Math.min(1, Math.max(0, v))); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const s = ((H - 1 - y) * W + x) * 4, d = (y * W + x) * 3, ice = b[s + 1] > 1.5; o[d] = ice ? 200 : b[s] > .9 ? 100 : b[s] > .2 ? 60 : b[s + 2] > 6 ? 30 : b[s + 2] > 4 ? 20 : 0; o[d + 1] = q(ice ? b[s] : b[s + 1]); o[d + 2] = q(b[s + 2]) } return b64(o) }
  // ---- v02 门禁自动测算：主角占屏、机位、露边、近景枝遮挡、冰面跨度、冻泡/碎影覆盖
  metrics() {
    const w = this.w, c = w.cam, R = w.rig, B = w.fish.bounds(c), v = new THREE.Vector3(), corner = (x, y) => { v.set(x, y, .5).unproject(c).sub(c.position); const t = -c.position.y / v.y; return toR(c.position.x + v.x * t, c.position.z + v.z * t) }, cs = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(q => corner(...q)), margin = Math.min(...cs.map(([u, z]) => Math.min(EXT_U - Math.abs(u), z - EXT_V0, EXT_V1 - z)))
    const { W, H, b } = this.buffer(5), F = w.post.blur(), hw = W >> 1, hh = H >> 1, f = new Float32Array(hw * hh * 4), rt = new THREE.WebGLRenderTarget(hw, hh, { type: THREE.FloatType }); this.copy.material.uniforms.t.value = F.texture; w.r.setRenderTarget(rt); this.copy.render(w.r); w.r.readRenderTargetPixels(rt, 0, 0, hw, hh, f); w.r.setRenderTarget(null); rt.dispose()
    let empty = 0, ice = 0, bub = 0, snow = 0, shd = 0, fg = 0, mid = 0, midGeo = 0, u0 = 99, u1 = -99, v0 = 99, v1 = -99; const cx = (B.cx * .5 + .5) * W, cy = (B.cy * .5 + .5) * H, rad = B.h * H * .75
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const s = (y * W + x) * 4; if (b[s + 3] < .5) empty++; if (b[s + 1] > 1.5) { ice++; if (b[s] > .12) bub++ } else if (b[s] > .9) { snow++; if (b[s + 1] < .5 || b[s + 2] < .12) shd++ } if (b[s] < .05 && b[s + 2] > 6 && Math.hypot(x - cx, y - cy) < rad) midGeo++ }
    // 透冰露底：冰面处冰下缓冲仍是清屏色 = 河床网格没铺到（冰面不透明，emptyPx 查不出来）
    let hole = 0; { const q = this.buffer(1).b; for (let i = 0; i < W * H; i++) if (b[i * 4 + 1] > 1.5 && q[i * 4] + q[i * 4 + 1] + q[i * 4 + 2] < .012) hole++ }
    // 近景枝虚化后的遮挡（细枝弥散后等效覆盖率 = 虚化掩码积分，阈值口径 >0.12 另报）
    let cov = 0; for (let y = 0; y < hh; y++) for (let x = 0; x < hw; x++) { const s = (y * hw + x) * 4, k = Math.min(1, Math.max(0, (f[s + 2] - 1.05) / 1.95)); fg += k; if (k > .12) cov++ }
    for (let gy = 0; gy < H; gy += 8) for (let gx = 0; gx < W; gx += 8) if (b[(gy * W + gx) * 4 + 1] > 1.5) { const [p, q] = corner(gx / W * 2 - 1, gy / H * 2 - 1); u0 = Math.min(u0, p); u1 = Math.max(u1, p); v0 = Math.min(v0, q); v1 = Math.max(v1, q) }
    const r = n => +n.toFixed(4); return { heroHeight: r(B.h), heroWorld: r(B.worldHeight), az: r(R.az), pitch: r(R.pitch), dist: r(R.dist), fov: r(R.fov), viewWidthM: r(2 * R.dist * Math.tan(R.fov * Math.PI / 360) * W / H), iceSpanM: r(u1 - u0), edgeMarginM: r(margin), emptyPx: empty, bedHolePx: hole, fgCover: r(cov / (hw * hh)), fgIntegral: r(fg / (hw * hh)), fgCenterPx: midGeo, bubbleCover: r(bub / Math.max(1, ice)), iceShare: r(ice / (W * H)), snowShadow: r(shd / Math.max(1, snow)), snowShare: r(snow / (W * H)) }
  }
  sharp(on) { this.w.post.focus.value.w = on ? 0 : 1 }
  // 读回刀痕缓冲（R 通道，0–1）
  scratch(pts) { const s = this.w.scratch, gl = this.w.r.getContext(), b = new Uint16Array(3 * 3 * 2), h = THREE.DataUtils.fromHalfFloat, o = []; const old = this.w.r.getRenderTarget(); for (const [x, z] of pts) { const [L, px, py] = s.pixel(x, z); this.w.r.setRenderTarget(s.rt, L); gl.readPixels(px - 1, py - 1, 3, 3, gl.RG, gl.HALF_FLOAT, b); let m = 0; for (let i = 0; i < 9; i++) m = Math.max(m, h(b[i * 2])); o.push(m) } this.w.r.setRenderTarget(old); return o }
}
