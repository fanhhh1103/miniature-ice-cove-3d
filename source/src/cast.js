// 角色：复用资产库哑光母本（只读），运行时加挂红尖帽 / 红围巾 / 冰刀，并在真实骨骼上做程序化滑行与坐姿
import * as THREE from 'three'
import { Batch, M, lin, rng } from './geo.js'
import { paint } from './look.js'
const V = (x, y, z) => new THREE.Vector3(x, y, z), RED = lin('#e0212f'), RED2 = lin('#b3142a'), CREAM = lin('#f3e6d4'), STEEL = lin('#dfe8f5')
const X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1), sm = THREE.MathUtils.smoothstep
export class Girl {
  constructor(gltf, { scale, hat = false, scarf = RED }) {
    this.root = new THREE.Group(); this.body = gltf.scene; this.scale = scale; this.body.scale.setScalar(scale); this.tilt = new THREE.Group(); this.root.add(this.tilt); this.tilt.add(this.body)
    this.mesh = this.body.getObjectByProperty('isSkinnedMesh', true); const src = this.mesh.material; const map = src.map; map.anisotropy = 8; this.matte = { metalness: src.metalness, roughness: src.roughness }
    this.mesh.material = paint({ vcol: false, mattr: false, map, figure: true }); this.mesh.frustumCulled = false
    this.bones = Object.fromEntries(this.mesh.skeleton.bones.map(b => [b.name, b])); this.body.updateMatrixWorld(true)
    // 记录每根骨骼静置姿态：以“模型空间欧拉增量”来摆姿势，不受 Tripo 骨骼本地轴翻转影响
    const inv = this.body.matrixWorld.clone().invert(); this.rest = {}
    for (const [n, b] of Object.entries(this.bones)) { const pw = new THREE.Quaternion(); b.parent.updateWorldMatrix(true, false); new THREE.Matrix4().multiplyMatrices(inv, b.parent.matrixWorld).decompose(V(), pw, V()); this.rest[n] = { q: b.quaternion.clone(), p: b.position.clone(), s: b.scale.clone(), pw, pi: pw.clone().invert() } }
    // 真实足端：取左右腿骨权重占优且贴地的蒙皮顶点，算出鞋底中心 -> 存成腿骨本地坐标（此骨架没有独立 Foot 骨）
    const g = this.mesh.geometry, P = g.attributes.position, J = g.attributes.skinIndex, W = g.attributes.skinWeight, names = this.mesh.skeleton.bones.map(b => b.name), acc = { LeftLeg: [0, 0, 0, 0], RightLeg: [0, 0, 0, 0] }
    for (let i = 0; i < P.count; i++) { let k = 0, w = 0; for (let j = 0; j < 4; j++) if (W.getComponent(i, j) > w) { w = W.getComponent(i, j); k = J.getComponent(i, j) } const a = acc[names[k]]; if (a && P.getY(i) < .018 && Math.abs(P.getX(i)) > .01) { a[0] += P.getX(i); a[1] += P.getZ(i); a[2]++; a[3] = Math.max(a[3], w) } }
    this.sole = {}; for (const n of ['LeftLeg', 'RightLeg']) { const a = acc[n]; this.sole[n] = { model: V(a[0] / a[2], 0, a[1] / a[2]), n: a[2] } }
    this.accessories(hat, scarf); this.pose = {}; this.feet = [{ w: V(), h: 0, on: false }, { w: V(), h: 0, on: false }]; this.time = 0
  }
  attach(bone, geo, mat) { const o = new THREE.Mesh(geo, mat), b = this.bones[bone]; o.frustumCulled = false; this.body.updateMatrixWorld(true); const m = new THREE.Matrix4().multiplyMatrices(b.matrixWorld.clone().invert(), this.body.matrixWorld); o.applyMatrix4(m); b.add(o); return o }
  accessories(hat, scarfCol) {
    const cloth = paint({ figure: true, side: THREE.DoubleSide }), B = new Batch()
    if (hat) {
      // 朱砂红尖风帽：贴合头围的细长软帽，先直立再向后上方微弯收尖；细卷边，不加绒球（对标帧01/02 的小红帽）
      const N = 44, H = .56, cl = [], th = t => 1.75 * sm(t, .34, 1), rr = t => Math.max(.274 * Math.pow(Math.max(0, Math.cos(Math.PI / 2 * Math.min(1, t * 1.32) ** 1.18)), .86), .072 * (1 - sm(t, .30, 1.03) * .95)); { let y = .545, z = -.026, x = 0; for (let i = 0; i <= N; i++) { const t = i / N; cl.push([x, y, z]); const d = H / N; y += Math.cos(th(t)) * d; z -= Math.sin(th(t)) * d; x += Math.sin(th(t)) * .34 * d } }
      const cav = y => { for (let i = 0; i < N; i++) if (y <= cl[i + 1][1]) return [cl[i], rr(i / N)]; return [cl[16], rr(16 / N)] }
      const G = this.mesh.geometry, P = G.attributes.position; for (let i = 0; i < P.count; i++) { const y = P.getY(i); if (y < .56) continue; const ys = .56 + (y - .56) * .62, [q, R0] = cav(ys), r = R0 * .90, x = P.getX(i) - q[0], z = P.getZ(i) - q[2], l = Math.hypot(x, z); P.setXYZ(i, l > r ? q[0] + x * r / l : P.getX(i), ys, l > r ? q[2] + z * r / l : P.getZ(i)) } P.needsUpdate = true
      const seg = 44, base = B.count; for (let i = 0; i <= N; i++) { const t = i / N, q = cl[i], a = th(t), u = V(0, Math.sin(a), Math.cos(a)), f = V(0, Math.cos(a), -Math.sin(a)); for (let k = 0; k <= seg; k++) { const g = k / seg * Math.PI * 2, fold = 1 + .035 * Math.sin(t * 30 + Math.sin(g) * 1.8) * sm(t, .30, .6), r = Math.max(.004, rr(t)) * fold, n = V(Math.cos(g), 0, 0).addScaledVector(u, Math.sin(g)).addScaledVector(f, .42).normalize(); B.p.push(q[0] + Math.cos(g) * r * 1.04, q[1] + u.y * Math.sin(g) * r, q[2] + u.z * Math.sin(g) * r * .98); B.n.push(n.x, n.y, n.z); const rib = .93 + .07 * Math.sin(t * 40 + Math.sin(g * 2)); B.c.push(...RED.map(v => v * rib)); B.m.push(0, 0, 0, 1); B.r.push(0); B.u.push(k / seg, t) } }
      for (let i = 0; i < N; i++) for (let k = 0; k < seg; k++) { const a = base + i * (seg + 1) + k, b = a + seg + 1; B.i.push(a, b, a + 1, a + 1, b, b + 1) }
      { const g = new THREE.TorusGeometry(1, .058, 10, 64), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); p.setXYZ(i, x * .280, z * .30, y * .268) } g.computeVertexNormals(); const nn = g.attributes.normal; let s = 0; for (let i = 0; i < p.count; i += 7) s += nn.getY(i) * p.getY(i); if (s < 0) for (let i = 0; i < nn.count; i++) nn.setXYZ(i, -nn.getX(i), -nn.getY(i), -nn.getZ(i)); B.add(g, M(0, .548, -.028, -.12), RED2) }
      this.hat = this.attach('Head', B.build(), cloth)
    }
    // 围巾圈
    const S = new Batch(), tor = new THREE.TorusGeometry(1, .30, 14, 48), p = tor.attributes.position; const y0 = hat ? .258 : .335; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(y, x), r = Math.hypot(x, y); const k = r - 1; p.setXYZ(i, Math.cos(a) * (.118 + k * .125), z * .125 + .008 * Math.sin(a * 3), Math.sin(a) * (.108 + k * .12) + .012) } tor.computeVertexNormals(); { const n = tor.attributes.normal; let s = 0; for (let i = 0; i < p.count; i += 5) s += n.getY(i) * p.getY(i); if (s < 0) for (let i = 0; i < n.count; i++) n.setXYZ(i, -n.getX(i), -n.getY(i), -n.getZ(i)) }
    S.add(tor, M(0, y0, 0), k => scarfCol.map(q => q * (.82 + .18 * Math.cos(k * 1.3)))); S.add(new THREE.SphereGeometry(.042, 12, 10), M(.055, y0 - .012, .118, 0, 0, .4, 1.1, .9, .7), scarfCol); this.collar = this.attach('Chest', S.build(), cloth)
    // 冰刀：鞋底托 + 弧形刀刃，挂在左右腿骨上
    this.bladeH = .044
    for (const n of ['LeftLeg', 'RightLeg']) { const f = this.sole[n].model, b = new Batch(), c = scarfCol === RED ? RED2 : lin('#8a6f5c'); b.add(new THREE.BoxGeometry(.062, .012, .135), M(f.x, -.004, f.z), c); for (const s of [-.036, .036]) b.add(new THREE.BoxGeometry(.012, .03, .016), M(f.x, -.022, f.z + s), STEEL)
      const n2 = 14; for (let i = 0; i < n2; i++) { const z0 = -.085 + i / n2 * .185, z1 = z0 + .185 / n2, e = z => z > .07 ? ((z - .07) / .03) ** 2 * .02 : z < -.075 ? .004 : 0; b.limb(V(f.x, -.038 + e(z0), f.z + z0), V(f.x, -.038 + e(z1), f.z + z1), .0065, .0065, 6, STEEL, [0, 0, 0, 1]) }
      const o = this.attach(n, b.build(), cloth); (this.blades ??= []).push(o) }
    // 飘带：世界空间 Verlet
    this.tails = [0, 1].map(i => ({ side: i ? 1 : -1, n: 14, L: (hat ? .066 : .028) * this.scale * (i ? 1 : .80), p: [], o: [] })); const nv = 2 * 14 * 2, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(nv * 3), 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(nv * 3), 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(nv * 2), 2)); const c = [], m = [], ix = []; for (let r = 0; r < 2; r++) for (let i = 0; i < 14; i++) for (let k = 0; k < 2; k++) { const st = scarfCol.map(q => q * (i % 2 ? .84 : 1)); c.push(...st); m.push(0, 0, 0, 1) } for (let r = 0; r < 2; r++) for (let i = 0; i < 13; i++) { const a = r * 28 + i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) } g.setAttribute('col', new THREE.Float32BufferAttribute(c, 3)); g.setAttribute('mat', new THREE.Float32BufferAttribute(m, 4)); g.setIndex(ix)
    this.ribbon = new THREE.Mesh(g, cloth); this.ribbon.frustumCulled = false
  }
  bounds(cam, W = 1, H = 1) {
    this.root.updateMatrixWorld(true); const v = V(), b = { x0: 9, x1: -9, y0: 9, y1: -9, lo: 9, hi: -9 }, put = () => { b.lo = Math.min(b.lo, v.y); b.hi = Math.max(b.hi, v.y); v.project(cam); b.x0 = Math.min(b.x0, v.x); b.x1 = Math.max(b.x1, v.x); b.y0 = Math.min(b.y0, v.y); b.y1 = Math.max(b.y1, v.y) }
    this.mesh.skeleton.update(); const n = this.mesh.geometry.attributes.position.count; for (let i = 0; i < n; i += 5) { this.mesh.getVertexPosition(i, v); v.applyMatrix4(this.mesh.matrixWorld); put() } for (const o of [this.hat, ...this.blades].filter(Boolean)) { const P = o.geometry.attributes.position; for (let i = 0; i < P.count; i += 2) { v.fromBufferAttribute(P, i).applyMatrix4(o.matrixWorld); put() } }
    return { h: (b.y1 - b.y0) / 2, w: (b.x1 - b.x0) / 2, cx: (b.x0 + b.x1) / 2, cy: (b.y0 + b.y1) / 2, y0: b.y0, y1: b.y1, worldHeight: b.hi - b.lo }
  }
  bone(n, rx = 0, ry = 0, rz = 0) { const r = this.rest[n], b = this.bones[n]; b.quaternion.copy(r.pi).multiply(_q.setFromEuler(_e.set(rx, ry, rz, 'YXZ'))).multiply(r.pw).multiply(r.q) }
  // ---- 滑行姿态：单支撑长弧（蹬冰）<-> 双支撑平行弧（滑行刻弯）
  skate(s, dt) {
    this.time += dt; const t = this.time, k = Math.min(1, s.speed / 3), f = s.striding ? s.phase : 0, on = s.striding ? 1 : 0; this.mix = (this.mix ?? 0) + (on - (this.mix ?? 0)) * (1 - Math.exp(-16 * dt)); const w = this.mix, side = s.foot, st = s.stop
    const push = Math.sin(Math.min(1, f) * Math.PI), rec = Math.sin(Math.min(1, f / .86) * Math.PI) * (f < .86 ? 1 : 0)
    // side=+1 表示右脚支撑（模型 +X 为左）
    const bend = Math.min(1, Math.abs(s.lean) / .4), turn = Math.sign(s.lean)
    for (const [n, sg] of [['LeftLeg', 1], ['RightLeg', -1]]) { const stance = sg !== side; let lift = 0, swing = 0, abd = .05 * sg, ext = 1; if (stance) { abd += sg * .30 * push * w; ext = 1 + .16 * push * w; swing += .10 * push * w } else { lift = rec * w; swing += .62 * rec * w; abd += sg * .34 * rec * w } // 蹬出腿向后外侧收回
      ext *= 1 - sg * Math.min(.32, Math.abs(this.sole[n].model.x) * Math.tan(Math.abs(s.lean)) / .150) * turn * (1 - w)   // 压弯时内侧腿屈、外侧腿伸，双刃都贴冰
      const lead = sg === turn ? -1 : 1; swing += lead * .16 * bend * (1 - w) * (1 - st); abd += sg * .10 * bend * (1 - w); swing += Math.sin(t * 1.6 + sg) * .02 * (1 - k); abd += sg * .12 * st; this.bone(n, swing, st * 0, abd); const b = this.bones[n], r = this.rest[n]; b.scale.set(r.s.x, r.s.y * (ext - lift * .22), r.s.z); b.position.set(r.p.x + sg * .010 * bend, r.p.y + lift * .012, r.p.z) }
    const arm = Math.sin(f * Math.PI) * side * w, bal = .55 + .35 * bend + .2 * Math.sin(t * 2.1) * .2
    this.bone('LeftArm', -.25 * w + arm * .7 - .2 * st, 0, .55 + .5 * bal * (1 - w) + .25 * k); this.bone('RightArm', -.25 * w - arm * .7 - .2 * st, 0, -(.55 + .5 * bal * (1 - w) + .25 * k))
    this.bone('Spine', .06 * w + .04 * k, side * .06 * push * w, -s.lean * .12); this.bone('Chest', .03 * k, -side * .10 * push * w, -s.lean * .12); const look = Math.max(-.5, Math.min(.5, s.om * .22)); const F = this.face(s.yaw, this.camPitch ?? 46, this.camAz ?? .66); this.bone('Head', -s.pitch * .75 - .04 - F.up * .46, look * .6 + F.yaw * .55, s.lean * .5 + side * .03 * push * w)
    const sw = s.lean * .5 + Math.sin(t * 5.2) * .03 * k; for (const n of ['Hair_L', 'Hair_R']) if (this.bones[n]) this.bone(n, .12 * k + .04 * Math.sin(t * 6), 0, sw * .5); this.bone('Hair_Back', .22 * k + .05 * Math.sin(t * 5.6), 0, sw * .4); this.bone('Tail', .1 + .1 * Math.sin(t * 4.2), .35 * Math.sin(t * 3.1) * (.4 + .6 * k), 0); this.bone('Hips', .02, 0, 0)
    this.root.position.set(s.x, 0, s.z); { const cy = s.yaw + s.toe * .8 + s.stop * s.stopSide * 1.36; this.root.quaternion.setFromAxisAngle(this.tiltAxis(), -.15).multiply(_q.setFromAxisAngle(Y, cy)); this.yaw = cy }
    this.tilt.rotation.set(s.pitch * (1 - s.stop * .4), 0, -s.lean * .78, 'ZXY'); this.tilt.position.set(0, 0, 0)
    // 双支撑期数值调平：读真实足高，外侧腿伸、内侧腿屈，直到两片刀刃同时贴冰（蹬冰期 w→1 时放开，回到单支撑）
    const lv = Math.max(0, 1 - w * 2.2); if (lv > .01) for (let it = 0; it < 3; it++) { this.ground(); const [a, b] = this.feet, d = a.h - b.h; if (Math.abs(d) < .002) break; const q = Math.max(-.16, Math.min(.16, d / (.15 * this.scale) * .52)) * lv; for (const [n, sg] of [['LeftLeg', 1], ['RightLeg', -1]]) { const e = this.bones[n].scale; e.y = Math.max(.55, Math.min(1.6, e.y + sg * q)) } }
    this.ground(); this.verlet(dt, V(s.vx, 0, s.vz)); return this
  }
  tiltAxis() { const a = this.camAz ?? .66; return _t.set(Math.cos(a), 0, -Math.sin(a)) }
  // 高俯角下的朝镜补偿：整体朝远离镜头方向微倾，脸在可视扇区内时抬头看向镜头
  face(yaw, pitchDeg, az = 0) { const d = Math.atan2(Math.sin(az - yaw), Math.cos(az - yaw)), w = THREE.MathUtils.smoothstep(Math.cos(d), -.35, .6); return { yaw: Math.max(-.6, Math.min(.6, d)) * w, up: w * Math.min(38, pitchDeg) / 57.3 } }
  // 以最低的刀刃为支点把根节点抬/落到冰面，得到真实触地状态
  ground() {
    this.root.updateMatrixWorld(true); let lo = 1e9; for (const [i, n] of ['LeftLeg', 'RightLeg'].entries()) { const f = this.sole[n].model, r = this.blades[i]; const w = this.feet[i].w.set(f.x, -this.bladeH, f.z).applyMatrix4(r.matrixWorld); lo = Math.min(lo, w.y) }
    this.root.position.y -= lo; this.root.updateMatrixWorld(true); for (const i of [0, 1]) { const f = this.feet[i], n = ['LeftLeg', 'RightLeg'][i], m = this.sole[n].model; f.w.set(m.x, -this.bladeH, m.z).applyMatrix4(this.blades[i].matrixWorld); f.h = f.w.y; f.on = f.h < .017 }
  }
  sit(x, y, z, yaw, dt, { kick = 1, gaze = 0, lean = 0, wave = 0, phase = 0 } = {}) {
    this.time += dt; const t = this.time + phase; this.tilt.rotation.set(0, 0, 0); this.root.quaternion.setFromAxisAngle(this.tiltAxis(), -.12).multiply(_q.setFromAxisAngle(Y, yaw)); this.yaw = yaw; const hips = this.rest.Hips.p.y * this.scale; this.root.position.set(x, y - hips * .62, z)
    for (const [n, sg] of [['LeftLeg', 1], ['RightLeg', -1]]) { this.bone(n, -1.12 + Math.sin(t * 2.3 + sg * 1.4) * .17 * kick, 0, .10 * sg); this.bones[n].scale.copy(this.rest[n].s).multiplyScalar(1); this.bones[n].position.copy(this.rest[n].p) }
    const b = Math.sin(t * 1.3); this.bone('Spine', .03 + .012 * b, 0, lean); this.bone('Chest', .02 + .012 * b, 0, lean * .5); const F = this.face(yaw, this.camPitch ?? 46, this.camAz ?? .66); this.bone('Head', .06 - F.up * .34 + .03 * Math.sin(t * .9), gaze + .08 * Math.sin(t * .55), lean * 1.4 + .03 * Math.sin(t * .8)); this.bone('LeftArm', -.35, 0, .22 + .05 * b); this.bone('RightArm', wave ? -2.5 : -.35, 0, wave ? -.5 - .35 * Math.sin(t * 9) : -.22 - .05 * b); this.bone('Hair_Back', .03 * b, 0, 0); for (const n of ['Hair_L', 'Hair_R']) this.bone(n, .03 * b, 0, 0); this.bone('Tail', .1 * b, .25 * Math.sin(t * 1.9), 0); this.bone('Hips', 0, 0, 0)
    this.root.updateMatrixWorld(true); for (const f of this.feet) f.on = false; this.verlet(dt, V(0, 0, 0)); return this
  }
  verlet(dt, vel) {
    const m = this.collar.matrixWorld, h = Math.min(dt, 1 / 30), y0 = this.hat ? .25 : .325, pos = this.ribbon.geometry.attributes.position, nor = this.ribbon.geometry.attributes.normal, yaw = this.yaw, sp = vel.length(), t = this.time, wd = V(-vel.x, 0, -vel.z)
    const back = V(-Math.sin(yaw), 0, -Math.cos(yaw)), rt = V(Math.cos(yaw), 0, -Math.sin(yaw))
    this.tails.forEach((T, r) => { const a = V(T.side * .055, y0, -.115).applyMatrix4(m); if (!T.p.length || T.p[0].distanceTo(a) > 1.5) { T.p = Array.from({ length: T.n }, (_, i) => a.clone().addScaledVector(back, i * T.L * .6).add(V(0, -i * T.L * .7, 0))); T.o = T.p.map(q => q.clone()) }
      T.p[0].copy(a); T.o[0].copy(a); for (let i = 1; i < T.n; i++) { const p = T.p[i], o = T.o[i], q = p.clone(), v = p.clone().sub(o).multiplyScalar(.90); const fl = Math.sin(t * 11 - i * .62 + r * 1.7) * (.4 + sp * 1.5), up = Math.min(1, sp / 4); const ac = V(0, -7.5 + up * 6.2, 0).addScaledVector(wd, 2.6).addScaledVector(rt, fl * .8 + T.side * 1.4).add(V(0, Math.sin(t * 9 - i * .8 + r) * sp * .7, 0)); p.add(v).addScaledVector(ac, h * h); o.copy(q) }
      for (let it = 0; it < 9; it++) { for (let i = 1; i < T.n; i++) { const p = T.p[i], q = T.p[i - 1], d = p.clone().sub(q), l = d.length() || 1; const e = (l - T.L) / l; if (i > 1) { p.addScaledVector(d, -e * .5); q.addScaledVector(d, e * .5) } else p.addScaledVector(d, -e) } for (let i = 1; i < T.n; i++) { const p = T.p[i]; if (p.y < .05) p.y = .05; const c = V(this.root.position.x, p.y, this.root.position.z), d = p.clone().sub(c), l = Math.hypot(d.x, d.z), R = .20 * this.scale; if (l < R && p.y < this.root.position.y + .75 * this.scale) { p.x = c.x + d.x / l * R; p.z = c.z + d.z / l * R } } }
      for (let i = 0; i < T.n; i++) { const g = i / (T.n - 1), wv = Math.sin(t * 13 - i * .66 + r * 1.9) * g * (.012 + .020 * Math.min(sp, 4)) * this.scale, q = T.p[i].clone().addScaledVector(rt, wv).add(V(0, Math.cos(t * 11 - i * .58 + r) * g * .010 * Math.min(sp, 4) * this.scale, 0)), d = (i ? q.clone().sub(T.p[i - 1]) : T.p[1].clone().sub(q)).normalize(), w = V(0, 1, 0).multiplyScalar(.5).add(rt.clone().multiplyScalar(.85)); w.addScaledVector(d, -w.dot(d)).normalize(); const n = d.clone().cross(w).normalize(), hw = (this.hat ? .024 : .024) * this.scale * (1 - .45 * i / T.n); if (n.y < 0) n.negate(); for (let k = 0; k < 2; k++) { const id = r * 28 + i * 2 + k, s = k ? 1 : -1; pos.setXYZ(id, q.x + w.x * hw * s, q.y + w.y * hw * s, q.z + w.z * hw * s); nor.setXYZ(id, n.x, n.y, n.z) } } })
    pos.needsUpdate = nor.needsUpdate = true
  }
}
const _t = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler()
