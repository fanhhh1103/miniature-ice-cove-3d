// 程序化几何工具：顶点色 + mat(积雪,自发光,木纹,AO) 的合批构建器
import * as THREE from 'three'
export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }
const C = new THREE.Color()
export const lin = h => { C.set(h); return [C.r, C.g, C.b] }
export class Batch {
  constructor() { this.p = []; this.n = []; this.c = []; this.m = []; this.u = []; this.r = []; this.i = [] }
  get count() { return this.p.length / 3 }
  add(geo, matrix, color, mat = [0, 0, 0, 1]) {
    const g = geo.index ? geo : geo, P = g.attributes.position, N = g.attributes.normal, T = g.attributes.uv, b = this.count, v = new THREE.Vector3(), nm = new THREE.Matrix3().getNormalMatrix(matrix), flip = matrix.determinant() < 0
    for (let k = 0; k < P.count; k++) { v.fromBufferAttribute(P, k).applyMatrix4(matrix); this.p.push(v.x, v.y, v.z); v.fromBufferAttribute(N, k).applyMatrix3(nm).normalize(); this.n.push(v.x, v.y, v.z); const c = typeof color === 'function' ? color(k, P) : color; this.c.push(...c); this.m.push(...mat); this.r.push(0); T ? this.u.push(T.getX(k), T.getY(k)) : this.u.push(0, 0) }
    const I = g.index ? g.index.array : [...Array(P.count).keys()]; for (let k = 0; k < I.length; k += 3) flip ? this.i.push(b + I[k], b + I[k + 2], b + I[k + 1]) : this.i.push(b + I[k], b + I[k + 1], b + I[k + 2])
    return this
  }
  // 锥形枝段（两端半径不同），带连续 UV
  limb(a, b, r0, r1, sides, color, mat) {
    const d = new THREE.Vector3().subVectors(b, a), L = d.length(); if (L < 1e-5) return; d.divideScalar(L)
    const x = new THREE.Vector3(Math.abs(d.y) > .9 ? 1 : 0, Math.abs(d.y) > .9 ? 0 : 1, 0).cross(d).normalize(), y = new THREE.Vector3().crossVectors(d, x), base = this.count
    for (let e = 0; e < 2; e++) for (let k = 0; k <= sides; k++) { const t = k / sides * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), r = e ? r1 : r0, q = e ? b : a, nx = x.x * c + y.x * s, ny = x.y * c + y.y * s, nz = x.z * c + y.z * s; this.p.push(q.x + nx * r, q.y + ny * r, q.z + nz * r); this.n.push(nx, ny, nz); this.c.push(...color); this.m.push(...mat); this.r.push(r); this.u.push(e * L * .5, k / sides) }
    for (let k = 0; k < sides; k++) { const o = base + k, t = o + sides + 1; this.i.push(o, o + 1, t, t, o + 1, t + 1) }
  }
  tube(pts, radii, sides, color, mat) {
    const n = pts.length, base = this.count, d = new THREE.Vector3(), x = new THREE.Vector3(), y = new THREE.Vector3(); let len = 0
    for (let i = 0; i < n; i++) {
      d.subVectors(pts[Math.min(n - 1, i + 1)], pts[Math.max(0, i - 1)]).normalize(); if (!i) x.set(Math.abs(d.y) > .9 ? 1 : 0, Math.abs(d.y) > .9 ? 0 : 1, 0).cross(d).normalize(); x.addScaledVector(d, -x.dot(d)).normalize(); y.crossVectors(d, x); if (i) len += pts[i].distanceTo(pts[i - 1])
      const sl = i && i < n - 1 ? (radii[i - 1] - radii[i + 1]) / Math.max(1e-4, pts[i - 1].distanceTo(pts[i + 1])) : 0
      for (let k = 0; k <= sides; k++) { const t = k / sides * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), r = radii[i], a = x.x * c + y.x * s, b = x.y * c + y.y * s, e = x.z * c + y.z * s, l = Math.hypot(1, sl); this.p.push(pts[i].x + a * r, pts[i].y + b * r, pts[i].z + e * r); this.n.push((a + d.x * sl) / l, (b + d.y * sl) / l, (e + d.z * sl) / l); this.c.push(...color); const q = typeof mat === 'function' ? mat(i, pts[i]) : mat; this.m.push(...q); this.r.push(r); this.u.push(len * .5, k / sides) }
    }
    for (let i = 0; i < n - 1; i++) for (let k = 0; k < sides; k++) { const a = base + i * (sides + 1) + k, b = a + sides + 1; this.i.push(a, a + 1, b, b, a + 1, b + 1) }
  }
  build() {
    const g = new THREE.BufferGeometry(), f = (a, n) => new THREE.BufferAttribute(new Float32Array(a), n)
    g.setAttribute('position', f(this.p, 3)); g.setAttribute('normal', f(this.n, 3)); g.setAttribute('col', f(this.c, 3)); g.setAttribute('mat', f(this.m, 4)); g.setAttribute('uv', f(this.u, 2)); if (this.r.length === this.p.length / 3) g.setAttribute('rad', f(this.r, 1)); g.setIndex(this.i); return g
  }
}
export const M = (x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(sx, sy, sz))
// 圆角雪块：超椭球，底平顶圆
export function pillow(w, h, d, e = .55, seg = 20) {
  const g = new THREE.SphereGeometry(1, seg, Math.max(10, seg >> 1)), p = g.attributes.position, s = (v, k) => Math.sign(v) * Math.abs(v) ** k
  for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); p.setXYZ(i, s(x, e) * w / 2, y > 0 ? s(y, .8) * h : y * h * .25, s(z, e) * d / 2) }
  g.computeVertexNormals(); return g
}
// 五级细梢裸树：主干（白桦皮孔）→ 大枝 → 小枝 → 细梢 → 毛梢；末端半径不小于 rmin，影图里才不会断线
export function tree(B, R, { h = 7, r = .16, lean = 0, dir = 0, bark = lin('#cfc4c0'), twig = lin('#6b4a42'), birch = true, snow = .5, depth = 4, spread = .72, first = .30, limbs = 8, dens = [1, 1.0, .85, .75], rmin = .006, droop = 0, up = .06, root = 0 }) {
  const v = (a, b, c) => new THREE.Vector3(a, b, c), top = v(Math.sin(lean) * Math.cos(dir), Math.cos(lean), Math.sin(lean) * Math.sin(dir)), mixc = (a, b, k) => a.map((q, i) => q + (b[i] - q) * k)
  const grow = (p, d, len, rad, lv) => {
    const n = [9, 5, 4, 3, 2][lv], side = [9, 6, 4, 3, 3][lv]; let q = p.clone(); const e = d.clone(), line = [q.clone()], rs = [rad]; if (lv === 0 && root) { line.unshift(q.clone().addScaledVector(d, -root)); rs.unshift(.012) }
    for (let i = 0; i < n; i++) {
      const t = (i + 1) / n, nr = Math.max(rmin, rad * (1 - t * (lv === 0 ? .80 : .72))), wob = lv === 0 ? .13 : .36
      e.add(v((R() - .5) * wob, (R() - .5) * wob * .6 + (lv === 0 ? .05 : lv < 3 ? up : -droop), (R() - .5) * wob)).normalize()
      const w = q.clone().addScaledVector(e, len / n); line.push(w.clone()); rs.push(nr); q = w
      if (lv < depth && (lv > 0 || t > first)) { const c = lv === 0 ? limbs / n * 1.4 : dens[lv]; for (let k = 0; k < Math.floor(c + R()); k++) { const a = R() * 6.283, s = spread * (.72 + R() * .55), o = v(Math.cos(a), 0, Math.sin(a)); o.addScaledVector(e, -o.dot(e)).normalize(); const nd = e.clone().multiplyScalar(Math.cos(s)).addScaledVector(o, Math.sin(s)).normalize(); grow(q, nd, len * (lv === 0 ? .42 : .56) * (1.2 - t * .55) * (.7 + R() * .6), Math.max(rmin, nr * .60), lv + 1) } }
    }
    const col = lv === 0 ? bark : lv === 1 ? mixc(bark, twig, .55) : twig; B.tube(line, rs, side, col, [lv < 3 ? snow : snow * .5, 0, birch && lv < 2 ? 2 : .5, .82 + .18 * Math.min(1, lv)])
  }
  grow(v(0, -.15, 0), top, h, r, 0); return B
}
