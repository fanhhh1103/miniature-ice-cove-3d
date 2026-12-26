// Layer 1 · 真实 3D 河床 / 腐殖落叶斑 / 沉木 / 成片水草 / 追影蓝鱼，按水深做 RGB 分通道 Beer-Lambert 消光（渲染到独立缓冲，再被冰面折射采样）
import * as THREE from 'three'
import { U, LOOK_GLSL } from './look.js'
import { rng, Batch } from './geo.js'
import { toW, toR, vnoise, DOM_U, LOG, POND } from './field.js'
const WET = /* glsl */`
uniform vec3 uEye;
// 光线从太阳折射入水再返回眼睛：光程 = 深度·(1/cosθ太阳 + 1/cosθ视线)；深潭与冰塘的水色更靛蓝
vec3 wet(vec3 c,vec3 p){float d=max(-p.y,0.);vec3 v=normalize(uEye-vec3(p.x,0.,p.z));float cv=sqrt(1.-(1.-v.y*v.y)/1.72),cs=sqrt(1.-(1.-uSun.y*uSun.y)/1.72);float path=d*(1./cv+1./cs);vec4 z=zoneAt(p.xz);float dp=fieldAt(p.xz).a;float k=max(z.b,dp);vec3 sg=mix(u_sigma,vec3(.95,.52,.30),k*.8);vec3 wc=mix(mix(u_water,vec3(.012,.050,.052),z.a*(1.-u_warm*.6)),mix(vec3(.012,.045,.13),vec3(.012,.016,.085),u_warm),k);vec3 T=exp(-sg*path);return c*T+wc*(1.-T)*1.15;}
float bedSun(vec3 p){vec3 s=uSun;vec3 q=p+vec3(s.x,0.,s.z)*(-p.y)*.75;q.y=.02;return sunS(q);}
`
export function buildSubIce(field, sunk) {
  const scene = new THREE.Scene(), eye = { value: new THREE.Vector3() }, uni = { ...U, uEye: eye }
  // ---------- 河床（河道系网格）
  const st = .24, nu = Math.round((DOM_U - 4) / st), nv = Math.round(40 / st), P = [], I = [], id = new Int32Array((nu + 1) * (nv + 1)).fill(-1), R = rng(77), Nn = []
  const bedUV = (u, v) => -field.depthUV(u, v) + .07 * Math.sin(u * 1.9 + v * .7) * Math.cos(v * 1.7 - u * .4) + .10 * (vnoise(u * .9, v * .9) - .5), bedY = (x, z) => bedUV(...toR(x, z))
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = -DOM_U / 2 + 2 + i * st, v = -20 + j * st; if (field.sdfUV(u, v) > .8) continue; id[j * (nu + 1) + i] = P.length / 3; const [x, z] = toW(u, v); P.push(x, bedUV(u, v), z); const a = (bedUV(u - .12, v) - bedUV(u + .12, v)) / .24, b = (bedUV(u, v - .12) - bedUV(u, v + .12)) / .24, l = Math.hypot(a, 1, b), n = toW(a / l, b / l); Nn.push(n[0], 1 / l, n[1]) }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const q = [id[j * (nu + 1) + i], id[j * (nu + 1) + i + 1], id[(j + 1) * (nu + 1) + i + 1], id[(j + 1) * (nu + 1) + i]]; if (Math.min(...q) >= 0) I.push(q[0], q[2], q[1], q[0], q[3], q[2]) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3)); g.setIndex(I)
  const bed = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: uni, vertexShader: 'varying vec3 vW,vN;void main(){vW=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
    fragmentShader: `${LOOK_GLSL}${WET}varying vec3 vW,vN;
// 沉底落叶：抖动格里一片片朝向各异的椭圆叶
vec4 litter(vec2 p,float c,float dens,float sd){vec2 q=p/c,i=floor(q),f=q-i;vec4 o=vec4(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);vec4 h=h42(i+g+sd);if(h.z>dens)continue;vec2 e=g+.15+.7*h.xy-f;float a=h.w*6.283;e=mat2(cos(a),-sin(a),sin(a),cos(a))*e;e.y*=2.1+h.x;float r=length(e)/(.26+.18*h.y);if(r<1.){vec3 k=mix(vec3(.30,.150,.060),vec3(.42,.27,.10),h.x);k=mix(k,vec3(.13,.075,.055),step(.62,h.y));o=vec4(k*(.75+.35*smoothstep(.0,.16,abs(e.y))),smoothstep(1.,.8,r));}}return o;}
void main(){vec2 b=brush(vW.xz,.21),b2=brush(vW.xz+5.,.62);vec2 p=vW.xz+b*.5;vec4 z=zoneAt(vW.xz);float f=fbm(p*.34),s=fbm(p*1.7+9.),h=fbm(p*.85+4.);
 vec3 a=u_bed*mix(.62,1.22,smoothstep(.3,.7,f));a=mix(a,u_bed*vec3(.62,.70,.50),smoothstep(.50,.66,fbm(p*.27+21.))*.75);      // 淤泥 / 橄榄藻斑（帧02）
 a=mix(a,u_bed*vec3(.40,.34,.34),smoothstep(.52,.70,h)*.70);                                                                        // 腐殖深斑
 a=mix(a,vec3(.060,.085,.045),z.a*.72);a*=.80+.40*s+b2.x*.18;float pb=vn(vW.xz*7.)*vn(vW.xz*3.3+4.);a=mix(a,u_bed*vec3(.95,1.,1.05),smoothstep(.42,.52,pb)*.55);
 float dn=smoothstep(.40,.66,fbm(p*.55+31.));vec4 l1=litter(vW.xz,.34,.12+.62*dn,3.),l2=litter(vW.xz+7.,.21,.10+.50*dn,11.);a=mix(a,l2.rgb,l2.a*.75);a=mix(a,l1.rgb,l1.a*.85);
 float sh=bedSun(vW);vec3 c=a*light(normalize(vN),sh*.92)*1.12;gl_FragColor=vec4(wet(c,vW),1.);}` })); scene.add(bed)
  // ---------- 沉木与穿冰枝茬的水下半截：折射消光后转暗褐
  const S = new Batch(), V3 = (x, y, z) => new THREE.Vector3(x, y, z), WD = [.115, .070, .050], WD2 = [.17, .115, .08]
  for (const [a, b, r] of sunk) S.limb(a, b, r, r * .82, 5, WD, [0, 0, 0, 1])
  const logs = [[-24, -1.6, 3.4, .10, .5], [-18.6, -7.6, 2.8, .085, 2.4], [-14.4, 1.8, 3.6, .11, 1.1], [-20.2, .8, 2.2, .06, 2.9], [-8.6, 1.4, 3.0, .10, .2], [1.4, 8.4, 4.0, .13, 2.5], [-1.0, 1.0, 3.0, .09, .9], [9.4, .4, 2.6, .08, 1.9], [18.2, -.8, 3.4, .10, .5], [24.4, .2, 3.0, .09, 2.2], [26.2, -5.0, 2.8, .08, 1.0], [-30, -2.4, 3.2, .1, 2.2], [-27.4, 1.2, 2.4, .07, .3], [30.4, -1.0, 2.8, .08, 2.6], [-11.6, -3.0, 2.6, .07, 1.7]]
  for (const [u, v, L, r, an] of logs) { let cu = u, cv = v, a = an, rr = r, prev = null; for (let i = 0; i <= 7; i++) { const [x, z] = toW(cu, cv), q = V3(x, Math.min(-.10, bedUV(cu, cv) + r * .9 + .10 * Math.sin(i * 1.3 + u)), z); if (prev) { S.limb(prev, q, rr, rr * .88, 7, i % 2 ? WD : WD2, [0, 0, 0, 1]); if (i > 1 && R() < .85) { const e = a + (R() > .5 ? 1 : -1) * (.6 + R() * .5), l = L * (.22 + R() * .2), [bx, bz] = toW(cu + Math.cos(e) * l, cv + Math.sin(e) * l), m = V3(bx, Math.min(-.06, q.y + .10 + R() * .22), bz); S.limb(q, m, rr * .5, rr * .22, 5, WD2, [0, 0, 0, 1]) } rr *= .88 } prev = q; cu += Math.cos(a) * L / 7; cv += Math.sin(a) * L / 7; a += (R() - .5) * .35 } }
  const wood = new THREE.Mesh(S.build(), new THREE.ShaderMaterial({ uniforms: uni, side: THREE.DoubleSide, vertexShader: 'attribute vec3 col;varying vec3 vW,vN,vC;varying vec2 vU;void main(){vU=uv;vC=col;vW=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
    fragmentShader: `${LOOK_GLSL}${WET}varying vec3 vW,vN,vC;varying vec2 vU;void main(){if(vW.y>.0)discard;vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;float g=vn(vec2(vU.x*4.,vU.y*22.));vec3 c=vC*(.65+.7*g)*light(N,bedSun(vW))*1.25;gl_FragColor=vec4(wet(c,vW),1.);}` })); wood.frustumCulled = false; scene.add(wood)
  // ---------- 水草：4 段叶片，成片倒伏（帧03 的草甸），顶点按高度摆动
  const blade = new THREE.BufferGeometry(), SG = 4, bp = [], bi = []; for (let i = 0; i <= SG; i++) { const t = i / SG, w = (1 - t ** 1.6) * .5; bp.push(-w, t, 0, w, t, 0) } for (let i = 0; i < SG; i++) { const a = i * 2; bi.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) }
  blade.setAttribute('position', new THREE.Float32BufferAttribute(bp, 3)); blade.setIndex(bi)
  const M4 = [], tint = [], m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0)
  for (let k = 0; k < 150000 && M4.length < 26000; k++) { const u = -40 + R() * 80, v = -17 + R() * 32, d = field.sdfUV(u, v); if (d > -.4) continue; const w = field.grassUV(u, v); if (R() > w) continue; const [x, z] = toW(u, v), y = bedUV(u, v), lg = field.zones(u, v).log, h = Math.min(-y - .07, (.32 + R() * .46) * (.75 + lg * .7)); if (h < .12) continue; q.setFromAxisAngle(up, .66 + (R() - .5) * 1.6); m.compose(new THREE.Vector3(x, y - .02, z), q, new THREE.Vector3(.040 + R() * .040, h, 1)); M4.push(m.clone()); tint.push(R(), R(), lg) }
  const grass = new THREE.InstancedMesh(blade, new THREE.ShaderMaterial({ uniforms: uni, side: THREE.DoubleSide, vertexShader: `attribute vec3 tint;uniform float uTime;uniform vec4 uWake;varying vec3 vW,vT;varying float vH;void main(){vH=position.y;vT=tint;vec4 w=instanceMatrix*vec4(position,1.);float k=vH*vH;float h=length(instanceMatrix[1].xyz);
      w.x+=(sin(uTime*.9+w.x*.8+w.z*.5+tint.x*2.)*.14+(tint.x-.5)*.5+.42)*k*h;w.z+=(cos(uTime*.7+w.z*.9)*.10+(tint.y-.5)*.4-.30)*k*h;vec2 e=w.xz-uWake.xy;float l=dot(e,e);w.xz+=normalize(e+1e-4)*exp(-l*1.3)*.22*k*uWake.w;w.y-=k*h*.12;vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `${LOOK_GLSL}${WET}varying vec3 vW,vT;varying float vH;void main(){float pt=fbm(vW.xz*.7);vec3 a=mix(vec3(.022,.040,.034),mix(mix(vec3(.13,.19,.115),vec3(.22,.215,.115),vT.x),vec3(.10,.17,.17),smoothstep(.4,.65,pt)*.7),vH*vH*.9+.06);a*=.66+.62*vT.y;float sh=bedSun(vW);vec3 c=a*light(vec3(0.,.92,.39),sh)*1.75;gl_FragColor=vec4(wet(c,vW),1.);}` }), M4.length)
  uni.uWake = { value: new THREE.Vector4(0, 0, 0, 0) }; grass.material.uniforms.uWake = uni.uWake
  M4.forEach((a, i) => grass.setMatrixAt(i, a)); blade.setAttribute('tint', new THREE.InstancedBufferAttribute(new Float32Array(tint), 3)); grass.frustumCulled = false; scene.add(grass)
  // 亮蓝小鱼：追逐冰刀投在水下的影子
  const NF = 15, fg = new THREE.SphereGeometry(1, 14, 10), fp = fg.attributes.position
  for (let i = 0; i < fp.count; i++) { let x = fp.getX(i), y = fp.getY(i), z = fp.getZ(i); const t = (z + 1) / 2, w = .30 * Math.sin(Math.PI * Math.min(1, t * .92 + .1)) ** .8; fp.setXYZ(i, x * w * .62, y * w, z * .62) }
  const tail = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -.54, 0, .27, -1.0, 0, .02, -.84, 0, 0, -.54, 0, -.24, -1.0, 0, .02, -.84, 0, .12, .1, 0, .34, -.22, 0, .14, -.3, 0, 0, .1, .3, -.06, -.14, .1, -.03, -.16, 0, 0, .1, -.3, -.06, -.14, -.1, -.03, -.16], 3)), pos = [...fp.array], ix = [...fg.index.array]; const off = pos.length / 3; pos.push(...tail.attributes.position.array); for (let i = 0; i < 15; i++) ix.push(off + i)
  const fishG = new THREE.BufferGeometry(); fishG.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); fishG.setIndex(ix); fishG.computeVertexNormals()
  const beat = new THREE.InstancedBufferAttribute(new Float32Array(NF * 2), 2).setUsage(THREE.DynamicDrawUsage); fishG.setAttribute('beat', beat)
  const fish = new THREE.InstancedMesh(fishG, new THREE.ShaderMaterial({ uniforms: uni, side: THREE.DoubleSide, vertexShader: 'attribute vec2 beat;varying vec3 vW,vN,vL;void main(){vec3 p=position;float k=clamp(.45-p.z,0.,1.5);p.x+=sin(beat.x-p.z*3.2)*.16*k*k*beat.y;vL=position;vec4 w=instanceMatrix*vec4(p,1.);vW=w.xyz;vN=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: `${LOOK_GLSL}${WET}varying vec3 vW,vN,vL;void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 a=mix(vec3(.004,.40,.74),vec3(.02,.12,.42),smoothstep(-.02,.2,vL.y));a=mix(a,vec3(.10,.78,.95),smoothstep(.015,-.03,abs(vL.y-.03)-.02)*step(vL.z,.4));a=mix(a,vec3(.01,.02,.05),step(length(vec2(vL.z-.42,vL.y-.05)),.045));
      vec3 c=a*(light(N,1.)*.75+.55);vec3 w=wet(c,vW);gl_FragColor=vec4(mix(w,c*1.25,.8),1.);}` }), NF); fish.frustumCulled = false; scene.add(fish)
  const F = Array.from({ length: NF }, (_, i) => ({ x: -6 + R() * 6, z: R() * 6, y: -.16 - R() * .16, vx: 0, vz: .1, ph: R() * 6, a: i * 2.399, r: .45 + .9 * Math.sqrt((i + .4) / NF), s: .27 + R() * .12, k: R() }))
  const tmp = { v: new THREE.Vector3(), s: new THREE.Vector3() }
  const school = { list: F,
    warp(x, z) { for (const f of F) { f.x = x + Math.cos(f.a) * f.r * 1.4; f.z = z + Math.sin(f.a) * f.r * 1.4; f.vx = f.vz = 0 } },
    step(dt, t, sx, sz, svx, svz) { // 目标：冰刀阴影后方的环形队位；带加速度上限，所以总是慢半拍地追
      const sp = Math.hypot(svx, svz), dx = sp > .3 ? svx / sp : 0, dz = sp > .3 ? svz / sp : 1, hx = -U.uSun.value.x * .35, hz = -U.uSun.value.z * .35
      for (const f of F) { const an = f.a + t * (.25 + .2 * f.k) * (f.k > .5 ? 1 : -1), back = .25 + f.k * 1.15 * Math.min(1, sp / 3); let tx = sx + hx - dx * back * 1.2 + Math.cos(an) * f.r, tz = sz + hz - dz * back * 1.2 + Math.sin(an) * f.r
        const d = field.sdf(tx, tz); if (d > -.5) { const g = field.grad(tx, tz); tx -= g[0] * (d + .5); tz -= g[1] * (d + .5) }
        let ax = (tx - f.x) * 15 - (f.vx - svx * .92) * 6, az = (tz - f.z) * 15 - (f.vz - svz * .92) * 6; for (const o of F) if (o !== f) { const ex = f.x - o.x, ez = f.z - o.z, l = ex * ex + ez * ez; if (l < .16) { ax += ex * 14; az += ez * 14 } }
        const A = Math.hypot(ax, az), lim = 26; if (A > lim) { ax *= lim / A; az *= lim / A } f.vx += ax * dt; f.vz += az * dt; const v = Math.hypot(f.vx, f.vz), mx = 7.2; if (v > mx) { f.vx *= mx / v; f.vz *= mx / v } f.x += f.vx * dt; f.z += f.vz * dt; f.ph += dt * (5 + v * 4.2) } },
    sync() { F.forEach((f, i) => { const v = Math.hypot(f.vx, f.vz); const yaw = Math.atan2(f.vx, f.vz + 1e-5); f.yaw = f.yaw === undefined ? yaw : f.yaw + Math.atan2(Math.sin(yaw - f.yaw), Math.cos(yaw - f.yaw)) * .25; const y = Math.max(f.y + .04 * Math.sin(f.ph * .3), -field.depth(f.x, f.z) + .12); q.setFromAxisAngle(up, f.yaw); m.compose(tmp.v.set(f.x, y, f.z), q, tmp.s.setScalar(f.s)); fish.setMatrixAt(i, m); beat.setXY(i, f.ph, .5 + Math.min(1, v * .3)) }); fish.instanceMatrix.needsUpdate = true; beat.needsUpdate = true } }
  return { scene, eye, school, wake: uni.uWake, grassCount: M4.length }
}
