// 滑冰动力学（纯数值，无渲染依赖）：各向异性冰刀摩擦 + 离散节拍蹬冰脉冲 + 压刃急刹 + 二阶弹簧压弯
export const P = { grip: 15, carve: .93, drag: .105, quad: .0052, strideT: .60, kick: 5.4, vmax: 6.0, turnMax: 3.1, latMax: 11.5, stopDecel: 8.6, bankW: 11, bankZ: .52, bankMax: .56 }
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), clamp = (v, a, b) => Math.min(b, Math.max(a, v))
export class Skater {
  constructor(field) { this.field = field; this.reset({}) }
  reset({ x = 0, z = 4, yaw = 0, v = 0, foot = 1 } = {}) { Object.assign(this, { x, z, yaw, vx: Math.sin(yaw) * v, vz: Math.cos(yaw) * v, om: 0, lean: 0, leanV: 0, phase: 0, foot, striding: false, stride: 0, toe: 0, stop: 0, stopSide: 1, edge: 0, slip: 0, scrape: 0, dist: 0, t: 0, bump: 0, pitch: 0, pitchV: 0, seat: 0 }); return this }
  get speed() { return Math.hypot(this.vx, this.vz) }
  step(dt, inp) {
    const p = P, turn = clamp(inp.turn || 0, -1, 1), v0 = this.speed; this.t += dt
    // ---- 转向：角速度受侧向加速度上限约束
    const wmax = Math.min(p.turnMax, p.latMax / Math.max(v0, 1.4)), want = turn * wmax * (v0 < .35 ? .8 : 1); this.om += (want - this.om) * (1 - Math.exp(-9 * dt)); if (!inp.brake) this.yaw += this.om * dt
    // ---- 离散节拍蹬冰：只在每一步的蹬出相位给脉冲，松键则滑完当前这步再转入双刃滑行
    if (inp.push && !inp.brake && !this.striding) { this.striding = true; this.phase = 0 }
    let env = 0; this.toe = 0
    if (this.striding) {
      this.phase += dt / (p.strideT + .016 * v0); const f = Math.min(1, this.phase); env = f > .30 && f < .94 ? Math.sin((f - .30) / .64 * Math.PI) ** 2 : 0; this.toe = -this.foot * .24 * Math.sin(f * Math.PI)
      if (this.phase >= 1) { this.phase -= 1; this.foot *= -1; if (!inp.push || inp.brake) { this.striding = false; this.phase = 0 } }
    }
    this.stride = env
    // ---- 急刹：身体横过来，双刃刮冰
    const st = inp.brake && v0 > .05 ? 1 : 0; if (st && this.stop < .02) this.stopSide = turn ? Math.sign(turn) : this.foot
    this.stop += (st - this.stop) * (1 - Math.exp(-(st ? 17 : 9) * dt))
    if (this.stop > .5 && v0 < .25 && inp.brake) { this.vx *= Math.exp(-14 * dt); this.vz *= Math.exp(-14 * dt) }
    // ---- 各向异性摩擦：沿刃近乎无阻，垂直于刃强咬合；侧滑能量按 carve 转回前进方向（刻弯不掉速）
    const yb = this.yaw + this.toe, fx = Math.sin(yb), fz = Math.cos(yb), nx = fz, nz = -fx; let vt = this.vx * fx + this.vz * fz, vn = this.vx * nx + this.vz * nz
    const k = 1 - this.stop, v1 = vn * Math.exp(-p.grip * k * dt), lost = vn * vn - v1 * v1; this.edge = Math.abs(vn - v1) / dt; vn = v1
    vt = (vt < 0 ? -1 : 1) * Math.sqrt(vt * vt + p.carve * lost * k); vt *= Math.exp(-(p.drag + p.quad * Math.abs(vt)) * dt)
    vt += env * p.kick * clamp((p.vmax - vt) / 2.6, 0, 1) * dt
    this.vx = fx * vt + nx * vn; this.vz = fz * vt + nz * vn
    if (this.stop > .02) { const v = this.speed, d = Math.min(v, p.stopDecel * this.stop * dt); if (v > 1e-4) { this.vx *= 1 - d / v; this.vz *= 1 - d / v } }
    this.slip = vn; const v = this.speed
    // ---- 岸线 / 障碍碰撞：沿 SDF 法向推回并去掉法向速度
    this.bump = 0; this.x += this.vx * dt; this.z += this.vz * dt
    const hit = (d, g, r) => { if (d < r) { this.x += g[0] * (r - d); this.z += g[1] * (r - d); const q = this.vx * g[0] + this.vz * g[1]; if (q < 0) { this.vx -= g[0] * q * 1.15; this.vz -= g[1] * q * 1.15; this.bump = -q; const tx = this.vx, tz = this.vz; if (Math.hypot(tx, tz) > .3) this.yaw += wrap(Math.atan2(tx, tz) - this.yaw) * .35 } } }
    if (!inp.ghost) { const g = this.field.grad(this.x, this.z); hit(-this.field.sdf(this.x, this.z), [-g[0], -g[1]], .5); const o = this.field.obst(this.x, this.z); if (o < .42) { const e = .06, a = this.field.obst(this.x + e, this.z) - this.field.obst(this.x - e, this.z), b = this.field.obst(this.x, this.z + e) - this.field.obst(this.x, this.z - e), l = Math.hypot(a, b) || 1; hit(o, [a / l, b / l], .42) } }
    this.dist += v * dt
    // ---- 二阶弹簧阻尼压弯：目标倾角 = atan(v·ω/g)
    const tl = clamp(Math.atan(v * this.om / 9.81) * 1.02 + this.toe * .35, -p.bankMax, p.bankMax) * (1 - this.stop), a = (tl - this.lean) * p.bankW ** 2 - this.leanV * 2 * p.bankZ * p.bankW; this.leanV += a * dt; this.lean += this.leanV * dt
    const tp = (.10 + .02 * v + env * .06) * (1 - this.stop) - this.stop * .10 * Math.min(1, v), b = (tp - this.pitch) * 90 - this.pitchV * 13; this.pitchV += b * dt; this.pitch += this.pitchV * dt
    // 刮冰冲量（驱动拟音、冰屑、霜粉）：压弯侧向力 + 蹬冰 + 急刹
    const lat = Math.abs(v * this.om), raw = clamp((lat - 2.2) / 7.5, 0, 1) + env * .35 + this.stop * clamp(v / 2.2, 0, 1) * 1.25; this.scrape += (raw - this.scrape) * (1 - Math.exp(-22 * dt))
    return this
  }
}
// ---------- 自动驾驶：纯追踪（pure pursuit），只输出按键级输入，轨迹完全由上面的求解器决定 ----------
export class Pilot {
  constructor(pts, { speed = 5, loop = false, look = [.75, .2], coast = 0 } = {}) { this.speed = speed; this.loop = loop; this.look = look; this.coast = coast; this.path = spline(pts, loop); this.k = 0; this.done = false }
  input(s) {
    const n = this.path.length, L = this.look[0] + this.look[1] * s.speed; let best = 1e9, bi = this.k
    for (let j = 0; j < 90; j++) { const i = this.loop ? (this.k + j) % n : Math.min(n - 1, this.k + j), q = this.path[i], d = (q[0] - s.x) ** 2 + (q[1] - s.z) ** 2; if (d < best) { best = d; bi = i } } this.k = bi
    let i = bi, acc = 0; while (acc < L) { const j = this.loop ? (i + 1) % n : i + 1; if (j >= n) { this.done = acc < L * .5; break } acc += Math.hypot(this.path[j][0] - this.path[i][0], this.path[j][1] - this.path[i][1]); i = j }
    const t = this.path[i], e = wrap(Math.atan2(t[0] - s.x, t[1] - s.z) - s.yaw), v = Math.max(s.speed, .8), w = 2 * v * Math.sin(e) / L, wm = Math.min(P.turnMax, P.latMax / Math.max(v, 1.4))
    return { turn: clamp(w / wm, -1, 1), push: s.speed < this.speed && Math.abs(w) * v < 5.5, brake: false }
  }
}
export function spline(pts, loop) {
  const o = [], n = pts.length, g = i => loop ? pts[(i + n) % n] : pts[clamp(i, 0, n - 1)]
  for (let i = 0; i < (loop ? n : n - 1); i++) { const [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)], m = Math.max(2, Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / .1)); for (let k = 0; k < m; k++) { const t = k / m, h = q => .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t ** 3); o.push([h(0), h(1)]) } }
  if (!loop) o.push(pts[n - 1].slice(0, 2)); return o
}
export { wrap, clamp }
