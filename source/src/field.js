// v02 场地：西南—东北对角 S 形连通冰河。河道坐标系 (u,v)：u 沿对角长轴（默认机位下即画面向右），v 垂直长轴（默认机位下即朝镜头）
// 同一个 SDF 同时驱动冰面裁切、三态岸线网格、霜带、水深、刀痕 OBB、物理碰撞
import * as THREE from 'three'
export const AZ = 38, SA = Math.sin(AZ * Math.PI / 180), CA = Math.cos(AZ * Math.PI / 180)
export const toW = (u, v) => [u * CA + v * SA, -u * SA + v * CA], toR = (x, z) => [x * CA - z * SA, x * SA + z * CA]
export const yawR = (du, dv) => { const [x, z] = toW(du, dv); return Math.atan2(x, z) }      // 河道系方向 -> 世界航向
export const DOM_U = 96, DOM_V = 56, PLAY_U = 72, PLAY_V = 40                                // 场纹理覆盖 96×56m，可玩区 72×40m
const at = (u, v) => { const [x, z] = toW(u, v); return { x, z, u, v } }
export const LOG = { ...at(-5.2, 7.0), yaw: .05, len: 5.4, r: .37, seatY: .62 }
export const POND = { ...at(21.6, -5.8), r: 4.3 }, BAY = at(-20, -3.6), CABIN = { ...at(15.0, -17.0), yaw: (AZ + 36) * Math.PI / 180 }, ISLE = { ...at(-27.0, -9.0), r: 1.5 }
export const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25 }
const smax = (a, b, k) => -smin(-a, -b, k), sst = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
// ---- 可复现值噪声（JS 端）
const h2 = (i, j) => { let n = Math.imul(i | 0, 374761393) + Math.imul(j | 0, 668265263) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296 }
export const vnoise = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); return (h2(i, j) * (1 - f) + h2(i + 1, j) * f) * (1 - g) + (h2(i, j + 1) * (1 - f) + h2(i + 1, j + 1) * f) * g }
// ---- 河道中心线 (u, v, 半宽)：开阔浅滩河湾 → 芦苇倒木湾 → 收窄河颈 → 旧木屋冰塘，首尾继续流出视锥
const CTRL = [[-62, 9, 5.4], [-52, 8, 5.4], [-43, 2.5, 5.4], [-35, -5, 5.6], [-27.5, -8.6, 6.4], [-20, -4.0, 6.7], [-13, 2.6, 6.0], [-5.4, 8.0, 6.3], [2.6, 6.6, 5.0], [8.6, .8, 2.9], [14, -4.4, 3.5], [21.6, -6.2, 6.8], [29.6, -2, 4.6], [38, 4.6, 4.8], [49, 8, 5], [60, 8, 5]]
const cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3)
export const LINE = []; for (let i = 1; i < CTRL.length - 2; i++) for (let k = 0; k < 10; k++) LINE.push([0, 1, 2].map(q => cr(CTRL[i - 1][q], CTRL[i][q], CTRL[i + 1][q], CTRL[i + 2][q], k / 10)))
const BIN = Array.from({ length: 120 }, (_, k) => { let i = 0; while (i < LINE.length - 2 && LINE[i + 1][0] < k - 60) i++; return i })
export const centerV = u => { let k = BIN[Math.max(0, Math.min(119, u + 60 | 0))]; while (k < LINE.length - 2 && LINE[k + 1][0] < u) k++; const a = LINE[k], b = LINE[k + 1], t = Math.min(1, Math.max(0, (u - a[0]) / (b[0] - a[0]))); return a[1] + (b[1] - a[1]) * t }
// 原始隐式场（河道系）：低频蛇曲 + 中频岬湾 + 高频犬牙破边
export function rawUV(u, v) {
  const wu = u + .95 * Math.sin(v * .42 + u * .11 + 1.3) + .34 * Math.sin(v * 1.25 - u * .5) + (vnoise(u * 1.9, v * 1.9) - .5) * .42 + (vnoise(u * 5.2 + 9, v * 5.2) - .5) * .20
  const wv = v + .85 * Math.sin(u * .40 + .6) + .36 * Math.sin(u * 1.12 + v * .45) + (vnoise(u * 1.9 + 40, v * 1.9 + 7) - .5) * .46 + (vnoise(u * 5.2 + 3, v * 5.2 + 31) - .5) * .24
  let d = 1e9
  for (let i = BIN[Math.max(0, Math.min(119, wu - 11 + 60 | 0))]; i + 1 < LINE.length && LINE[i][0] < wu + 11; i++) { const a = LINE[i], b = LINE[i + 1]; const du = b[0] - a[0], dv = b[1] - a[1], h = Math.min(1, Math.max(0, ((wu - a[0]) * du + (wv - a[1]) * dv) / (du * du + dv * dv))), q = Math.hypot(wu - a[0] - du * h, wv - a[1] - dv * h) - (a[2] + (b[2] - a[2]) * h); if (q < d) d = q }
  const ell = (cu, cv, a, b) => { const x = wu - cu, y = wv - cv, k0 = Math.hypot(x / a, y / b), k1 = Math.hypot(x / (a * a), y / (b * b)); return k1 < 1e-6 ? -Math.min(a, b) : k0 * (k0 - 1) / k1 }
  d = smin(d, ell(-32.4, -2.2, 3.4, 2.2), 1.8)                    // 浅滩小汊湾
  d = smax(d, -ell(-12.9, -6.0, 2.8, 2.1), 1.5)                   // 河湾右上雪岬（帧01 右岸）
  d = smax(d, -ell(-22.6, 4.4, 3.4, 2.0), 1.5)                    // 近岸雪岬（帧02 左下岸）
  d = smax(d, -ell(-1.6, .6, 2.6, 1.6), 1.2); d = smax(d, -ell(12.4, 1.8, 2.8, 1.7), 1.2); d = smax(d, -ell(28.4, 3.8, 3.0, 1.8), 1.2)
  return smax(d, Math.abs(u) - 46.6, .6)                           // 河道在 |u|>46.6 才收口，任何机位都看不到
}
export const rawSdf = (x, z) => rawUV(...toR(x, z))
// marching squares -> 闭环 -> 等距重采样（河道系）
function contour(step = .125) {
  const nu = Math.round(DOM_U / step), nv = Math.round(DOM_V / step), ou = -DOM_U / 2, ov = -DOM_V / 2, W = nu + 1, V = new Float32Array(W * (nv + 1)), Z = 8
  for (let J = 0; J <= nv; J += Z) for (let I = 0; I <= nu; I += Z) { const c = rawUV(ou + (I + Z / 2) * step, ov + (J + Z / 2) * step), far = Math.abs(c) > 2.2; for (let j = J; j < Math.min(nv + 1, J + Z); j++) for (let i = I; i < Math.min(nu + 1, I + Z); i++) V[j * W + i] = far ? c : rawUV(ou + i * step, ov + j * step) }
  const seg = new Map(), key = p => Math.round(p[0] * 1e4) + ',' + Math.round(p[1] * 1e4), L = (ax, az, a, bx, bz, b) => { const t = a / (a - b); return [ax + (bx - ax) * t, az + (bz - az) * t] }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const a = V[j * W + i], b = V[j * W + i + 1], c = V[(j + 1) * W + i + 1], d = V[(j + 1) * W + i]; if (a < 0 === b < 0 && b < 0 === c < 0 && c < 0 === d < 0) continue; const x = ou + i * step, z = ov + j * step, p = []
    if (a < 0 !== b < 0) p.push(L(x, z, a, x + step, z, b)); if (b < 0 !== c < 0) p.push(L(x + step, z, b, x + step, z + step, c)); if (c < 0 !== d < 0) p.push(L(x + step, z + step, c, x, z + step, d)); if (d < 0 !== a < 0) p.push(L(x, z + step, d, x, z, a))
    for (let k = 0; k + 1 < p.length; k += 2) for (const [s, e] of [[p[k], p[k + 1]], [p[k + 1], p[k]]]) { const h = key(s); if (!seg.has(h)) seg.set(h, { p: s, n: [] }); seg.get(h).n.push(key(e)) }
  }
  const loops = []; while (seg.size) { let k = seg.keys().next().value; const loop = []; while (seg.has(k)) { const s = seg.get(k); loop.push(s.p); seg.delete(k); k = s.n.find(q => seg.has(q)) ?? '' } if (loop.length > 60) loops.push(loop) }
  return loops.map(l => {
    for (let r = 0; r < 2; r++) l = l.map((p, i) => { const a = l[(i + l.length - 1) % l.length], b = l[(i + 1) % l.length]; return [(a[0] + 2 * p[0] + b[0]) / 4, (a[1] + 2 * p[1] + b[1]) / 4] })
    let len = 0; const acc = [0]; for (let i = 0; i < l.length; i++) { const b = l[(i + 1) % l.length]; len += Math.hypot(b[0] - l[i][0], b[1] - l[i][1]); acc.push(len) }
    const m = Math.round(len / .11), out = []; let k = 0; for (let i = 0; i < m; i++) { const s = len * i / m; while (acc[k + 1] < s) k++; const t = (s - acc[k]) / (acc[k + 1] - acc[k]), a = l[k], b = l[(k + 1) % l.length]; out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]) }
    let area = 0; for (let i = 0; i < m; i++) { const b = out[(i + 1) % m]; area += out[i][0] * b[1] - b[0] * out[i][1] } if (area < 0) out.reverse(); return out
  })
}
export function buildField() {
  const NU = 1152, NV = 672, hu = DOM_U / NU, loops = contour(), sdf = new Float32Array(NU * NV).fill(1e3), sgn = new Int8Array(NU * NV)
  const U = i => (i + .5) * hu - DOM_U / 2, Vv = j => (j + .5) * hu - DOM_V / 2
  for (let J = 0; J < NV; J += 12) for (let I = 0; I < NU; I += 12) { const c = rawUV(U(I + 5.5), Vv(J + 5.5)), far = Math.abs(c) > 2; for (let j = J; j < J + 12; j++) for (let i = I; i < I + 12; i++) sgn[j * NU + i] = (far ? c : rawUV(U(i), Vv(j))) < 0 ? -1 : 1 }
  // 轮廓点附近写入精确距离，其余由四向快速扫描（eikonal）外推
  for (const l of loops) for (const p of l) { const ci = Math.floor((p[0] + DOM_U / 2) / hu), cj = Math.floor((p[1] + DOM_V / 2) / hu); for (let j = Math.max(0, cj - 2); j <= Math.min(NV - 1, cj + 2); j++) for (let i = Math.max(0, ci - 2); i <= Math.min(NU - 1, ci + 2); i++) { const q = Math.hypot(U(i) - p[0], Vv(j) - p[1]); if (q < sdf[j * NU + i]) sdf[j * NU + i] = q } }
  const upd = (i, j) => { const k = j * NU + i, a = Math.min(i ? sdf[k - 1] : 1e3, i < NU - 1 ? sdf[k + 1] : 1e3), b = Math.min(j ? sdf[k - NU] : 1e3, j < NV - 1 ? sdf[k + NU] : 1e3), d = Math.abs(a - b) >= hu ? Math.min(a, b) + hu : (a + b + Math.sqrt(2 * hu * hu - (a - b) ** 2)) / 2; if (d < sdf[k]) sdf[k] = d }
  for (let r = 0; r < 2; r++) { for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) upd(i, j); for (let j = 0; j < NV; j++) for (let i = NU; i--;) upd(i, j); for (let j = NV; j--;) for (let i = 0; i < NU; i++) upd(i, j); for (let j = NV; j--;) for (let i = NU; i--;) upd(i, j) }
  for (let k = 0; k < sdf.length; k++) sdf[k] *= sgn[k]
  const uv = (u, v) => { const a = Math.min(NU - 1.001, Math.max(0, (u + DOM_U / 2) / hu - .5)), b = Math.min(NV - 1.001, Math.max(0, (v + DOM_V / 2) / hu - .5)), i = a | 0, j = b | 0, f = a - i, g = b - j, k = j * NU + i; return (sdf[k] * (1 - f) + sdf[k + 1] * f) * (1 - g) + (sdf[k + NU] * (1 - f) + sdf[k + NU + 1] * f) * g }
  const sample = (x, z) => uv(...toR(x, z)), grad = (x, z, e = .16) => { const gx = sample(x + e, z) - sample(x - e, z), gz = sample(x, z + e) - sample(x, z - e), l = Math.hypot(gx, gz) || 1; return [gx / l, gz / l] }
  const gradUV = (u, v, e = .3) => { const a = uv(u + e, v) - uv(u - e, v), b = uv(u, v + e) - uv(u, v - e), l = Math.hypot(a, b) || 1; return [a / l, b / l] }
  // ---- 岸态：低频打分，按周长分位数切成 45% 白霜碴浅滩 / 35% 双层积雪悬唇 / 20% 露土陡岸（只给背坡急弯，见帧02）
  const side = (u, v) => Math.tanh((centerV(u) - v) / 2.6), s1 = (u, v) => (vnoise(u * .13 + 5.3, v * .16 + 2.1) - .5) * 2 + (vnoise(u * .37 + 1.7, v * .41 + 8) - .5) * .6 + .16 * side(u, v), s2 = (u, v) => (vnoise(u * .15 + 25.3, v * .18 + 12.1) - .5) * 1.8 + (vnoise(u * .4 + 31.7, v * .44 + 18) - .5) * .4 + .85 * side(u, v)
  const pts = loops.flat().filter(p => Math.abs(p[0]) < 40), qt = (a, q) => a.sort((x, y) => x - y)[Math.floor(q * (a.length - 1))], q80 = qt(pts.map(p => s2(...p)), .80), q45 = qt(pts.filter(p => s2(...p) < q80).map(p => s1(...p)), .45 / .80)
  const banks = (u, v) => { const e = sst(q80 - .045, q80 + .045, s2(u, v)), a = (1 - sst(q45 - .055, q45 + .055, s1(u, v))) * (1 - e); return { slush: a, earth: e, cornice: Math.max(0, 1 - a - e) } }
  { let n = 0, a = 0, b = 0, c = 0; for (const p of loops.flat()) if (Math.abs(p[0]) < 40) { const w = banks(...p); n++; w.slush > .5 ? a++ : w.earth > .5 ? c++ : b++ } banks.share = { slush: a / n, cornice: b / n, earth: c / n } }
  const G = (u, v, cu, cv, a, b, p = 2) => Math.exp(-(Math.abs((u - cu) / a) ** p + Math.abs((v - cv) / b) ** p))
  const zones = (u, v) => ({ pond: G(u, v, 21.6, -6.2, 8.0, 8.8, 4), log: G(u, v, -3.6, 7.6, 9.2, 8.2, 4), bay: sst(-10.5, -15, u) })
  // 倒木湾：左半草甸浅、右半骤然变成深潭（帧03）
  const deepR = (u, v) => sst(-3.8, .6, u + .5 * Math.sin(v * .9) - (v - 7.5) * .30) * sst(9.5, 6, u)
  const depthUV = (u, v, d = -uv(u, v)) => { const z = zones(u, v), base = .98 + .20 * Math.sin(u * .55 + 1) * Math.cos(v * .5); let D = base + (.95 - base) * z.log; D += (2.9 - D) * z.log * deepR(u, v); D += (2.7 - D) * z.pond; return .10 + D * (1 - Math.exp(-Math.max(d, 0) * (z.pond > .4 ? 1.0 : .72))) }
  const depth = (x, z) => depthUV(...toR(x, z))
  const grassUV = (u, v) => { const z = zones(u, v), p = vnoise(u * .36 + 11, v * .36), q = vnoise(u * .9, v * .9 + 5); return z.log * (1 - deepR(u, v)) * 1.15 + z.log * deepR(u, v) * sst(.60, .74, p) * .4 + (1 - z.log) * (1 - z.pond) * sst(.60, .78, p * .75 + q * .25) * .55 }
  const heightUV = (u, v, d = uv(u, v)) => { const w = banks(u, v), i = 1 - Math.exp(-Math.max(d, 0) * .38), e0 = .10 * w.slush + .42 * w.cornice + .50 * w.earth; return e0 + i * (.62 + .30 * (vnoise(u * .30, v * .30) - .5) * 2 + .10 * Math.sin(u * 1.1 + v * .7)) }
  const obstacles = [{ x: ISLE.x, z: ISLE.z, r: ISLE.r, kind: 'isle' }], logA = [LOG.x - Math.cos(LOG.yaw) * LOG.len / 2, LOG.z + Math.sin(LOG.yaw) * LOG.len / 2], logB = [LOG.x + Math.cos(LOG.yaw) * LOG.len / 2, LOG.z - Math.sin(LOG.yaw) * LOG.len / 2]
  const cap = (x, z, a, b, r) => { const px = x - a[0], pz = z - a[1], dx = b[0] - a[0], dz = b[1] - a[1], h = Math.min(1, Math.max(0, (px * dx + pz * dz) / (dx * dx + dz * dz))); return Math.hypot(px - dx * h, pz - dz * h) - r }
  const obst = (x, z) => { let d = cap(x, z, logA, logB, LOG.r); for (const o of obstacles) d = Math.min(d, Math.hypot(x - o.x, z - o.z) - o.r); return d }
  // pierce: 穿冰枝茬，只写霜环场（细枝，不参与碰撞）；props 摆放完后调用 bake()
  const pierce = []
  const N2U = 288, N2V = 168, h2u = DOM_U / N2U, mk = (NU, NV) => { const t = new THREE.DataTexture(new Uint16Array(NU * NV * 4), NU, NV, THREE.RGBAFormat, THREE.HalfFloatType); t.minFilter = t.magFilter = THREE.LinearFilter; return t }, tex = mk(NU, NV), tex2 = mk(N2U, N2V), F = THREE.DataUtils.toHalfFloat
  const bake = () => { const A = tex.image.data, B = tex2.image.data, ring = new Float32Array(NU * NV).fill(9)
    for (const p of pierce) { const [pu, pv] = toR(p.x, p.z), ci = Math.floor((pu + DOM_U / 2) / hu), cj = Math.floor((pv + DOM_V / 2) / hu), n = 9; for (let j = Math.max(0, cj - n); j <= Math.min(NV - 1, cj + n); j++) for (let i = Math.max(0, ci - n); i <= Math.min(NU - 1, ci + n); i++) { const q = Math.hypot(U(i) - pu, Vv(j) - pv) - p.r; if (q < ring[j * NU + i]) ring[j * NU + i] = q } }
    for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const k = (j * NU + i) * 4, d = sdf[j * NU + i]; A[k] = F(d); if (d > .6) { A[k + 2] = F(9); continue } const u = U(i), v = Vv(j), [x, z] = toW(u, v), n = zones(u, v); A[k + 1] = F(depthUV(u, v, -d)); A[k + 2] = F(Math.min(obst(x, z), ring[j * NU + i])); A[k + 3] = F(n.log * deepR(u, v)) }
    for (let j = 0; j < N2V; j++) for (let i = 0; i < N2U; i++) { const u = (i + .5) * h2u - DOM_U / 2, v = (j + .5) * h2u - DOM_V / 2, k = (j * N2U + i) * 4, w = banks(u, v), n = zones(u, v); B[k] = F(w.slush); B[k + 1] = F(w.earth); B[k + 2] = F(n.pond); B[k + 3] = F(n.log) } tex.needsUpdate = tex2.needsUpdate = true }
  return { tex, tex2, loops, sdf: sample, sdfUV: uv, grad, gradUV, depth, depthUV, heightUV, banks, zones, grassUV, obst, obstacles, pierce, bake, logA, logB }
}
const f1 = x => x.toFixed(6)
export const FIELD_GLSL = /* glsl */`uniform sampler2D tField,tField2;vec2 riv(vec2 w){return vec2(w.x*${f1(CA)}-w.y*${f1(SA)},w.x*${f1(SA)}+w.y*${f1(CA)});}
vec4 fieldAt(vec2 w){return texture2D(tField,riv(w)/vec2(${f1(DOM_U)},${f1(DOM_V)})+.5);}vec4 zoneAt(vec2 w){return texture2D(tField2,riv(w)/vec2(${f1(DOM_U)},${f1(DOM_V)})+.5);}`
