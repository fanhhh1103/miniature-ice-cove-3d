// v02 雪地：远景裙边雪原 + 沿岸线扫掠的三态岸（白霜碴缓坡 45% / 犬牙双层雪唇 35% / 露土陡岸 20%），按低频权重无缝过渡
import * as THREE from 'three'
import { U, LOOK_GLSL } from './look.js'
import { toW, toR, vnoise, CABIN, SA, CA } from './field.js'
export const EXT_U = 62, EXT_V0 = -46, EXT_V1 = 38                    // 裙边铺到所有机位视锥之外
const ss = THREE.MathUtils.smoothstep, lerp = THREE.MathUtils.lerp
export function buildTerrain(field) {
  const pad = (u, v) => { const a = u - CABIN.u, b = v - CABIN.v; return Math.exp(-((Math.hypot(a / 7.2, b / 5.0)) ** 4)) }
  const hUV = (u, v) => { const d = field.sdfUV(u, v), k = pad(u, v); let h = field.heightUV(u, v, d); h += (.86 - h) * k * ss(d, .4, 2.2)
    const out = Math.max(0, d - 3.2); h += (1 - Math.exp(-out * .16)) * (1.15 * vnoise(u * .115 + 3, v * .125 + 8) + .42 * vnoise(u * .33, v * .33 + 2) - .35) * (1 - k) + .035 * Math.max(0, -v - 17) * (1 - k); return h }
  const groundH = (x, z) => hUV(...toR(x, z))
  const st = .30, nu = Math.round(EXT_U * 2 / st), nv = Math.round((EXT_V1 - EXT_V0) / st), W = nu + 1, P = [], N = [], I = [], id = new Int32Array(W * (nv + 1)).fill(-1), H = new Float32Array(W * (nv + 1))
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) H[j * W + i] = hUV(-EXT_U + i * st, EXT_V0 + j * st)
  const inner = .9
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = -EXT_U + i * st, v = EXT_V0 + j * st, k = j * W + i; if (field.sdfUV(u, v) < inner - .28) continue; id[k] = P.length / 3; const [x, z] = toW(u, v), hx = (H[j * W + Math.max(0, i - 1)] - H[j * W + Math.min(nu, i + 1)]) / (2 * st), hy = (H[Math.max(0, j - 1) * W + i] - H[Math.min(nv, j + 1) * W + i]) / (2 * st), l = Math.hypot(hx, 1, hy), n = toW(hx / l, hy / l); P.push(x, H[k] - .012, z); N.push(n[0], 1 / l, n[1]) }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = id[j * W + i], b = id[j * W + i + 1], c = id[(j + 1) * W + i + 1], d = id[(j + 1) * W + i]; if (a >= 0 && b >= 0 && c >= 0) I.push(a, c, b); if (a >= 0 && c >= 0 && d >= 0) I.push(a, d, c) }
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); G.setAttribute('kind', new THREE.BufferAttribute(new Float32Array(P.length / 3), 1)); G.setIndex(I)
  // ---------- 三套断面，点数一致可逐点插值： [向陆偏移 m, 高度 m, kind(1=冻土)]；y=null 表示贴地形高
  const S = { slush: [[1.4, null], [1.0, .205], [.76, .165], [.55, .13], [.38, .10], [.24, .078], [.12, .060], [.02, .046], [-.08, .036], [-.18, .028], [-.28, .021], [-.37, .015], [-.45, .010], [-.52, .006], [-.58, .002], [-.62, -.02], [-.62, -.05]],
    cornice: [[1.4, null], [1.0, .56], [.76, .53], [.55, .49], [.38, .455], [.24, .42], [.12, .375], [.03, .32], [-.02, .265], [-.005, .225], [-.10, .215], [-.22, .195], [-.31, .16], [-.345, .115], [-.315, .065], [-.24, .02], [-.20, -.05]],
    earth: [[1.4, null], [1.0, .60], [.76, .575], [.55, .55], [.38, .525], [.24, .495], [.12, .46], [.03, .415], [-.03, .37], [-.045, .33], [-.01, .305], [.035, .30, 1], [.03, .23, 1], [.0, .15, 1], [-.05, .07, 1], [-.10, .0, 1], [-.13, -.06, 1]] }
  const m = S.slush.length, p2 = [], k2 = [], i2 = []
  for (const L of field.loops) {
    const len = L.length, base = p2.length / 3
    for (let a = 0; a <= len; a++) {
      const q = L[a % len], g = field.gradUV(q[0], q[1], .34), w = field.banks(q[0], q[1]), s = a % len
      // 沿岸犬牙：雪唇一段段断开、下层雪台错位再断一次
      const t1 = vnoise(s * .075, 3.1), t2 = vnoise(s * .19, 7.7), t3 = vnoise(s * .055 + 40, 1.3), notch = ss(t1, .60, .72), jag = (t1 - .5) * .34 + (t2 - .5) * .20, low = (t3 - .5) * .42 + (vnoise(s * .31, 5) - .5) * .12
      for (let b = 0; b < m; b++) {
        const A = S.slush[b], C = S.cornice[b], E = S.earth[b], edge = b > 4 ? 1 : b / 5
        let cx = C[0] - edge * (b < 10 ? jag + notch * -.26 : low), cy = C[1] === null ? null : C[1] * (1 - notch * .30 * (b < 10 ? 1 : 0)) * (.86 + .3 * t2)
        const ex = E[0] - edge * jag * .34, ey = E[1] === null ? null : E[1] * (b < 11 ? .94 + .14 * t1 : 1), ax = A[0] - (b > 2 ? ((t2 - .5) * .26 + (t1 - .5) * .42) * Math.min(1, b / 9) : 0)
        const off = ax * w.slush + cx * w.cornice + ex * w.earth, u = q[0] + g[0] * off, v = q[1] + g[1] * off, [x, z] = toW(u, v)
        const lipk = ss(t3, .30, .62) * (.55 + .45 * t2), drop = b === 9 || b === 10 || b === 11 ? lerp(ey, .05 + .10 * t2, Math.max(lipk * .92, 1 - ss(w.earth, .55, .98))) : ey
        let y; if (A[1] === null) y = hUV(u, v); else { y = A[1] * w.slush + cy * w.cornice + drop * w.earth; if (b < 5) y = lerp(y, Math.max(y, hUV(u, v)), 1 - b / 5) }
        p2.push(x, y, z); k2.push((E[2] || 0) * ss(w.earth, .35, .75))
      }
    }
    for (let a = 0; a < len; a++) for (let b = 0; b < m - 1; b++) { const s = base + a * m + b, t = s + m; i2.push(s, s + 1, t, t, s + 1, t + 1) }
  }
  const L = new THREE.BufferGeometry(); L.setAttribute('position', new THREE.Float32BufferAttribute(p2, 3)); L.setAttribute('kind', new THREE.Float32BufferAttribute(k2, 1)); L.setIndex(i2); L.computeVertexNormals()
  { const a = L.attributes.normal; let b = 0; const v = new THREE.Vector3(), t = new THREE.Vector3(); for (const l of field.loops) { const e2 = b + l.length * m; for (let k = 0; k < m; k++) { v.fromBufferAttribute(a, b + k).add(t.fromBufferAttribute(a, e2 + k)).normalize(); a.setXYZ(b + k, v.x, v.y, v.z); a.setXYZ(e2 + k, v.x, v.y, v.z) } b = e2 + m }
    // 凹岸处外圈会折叠：贴地的几圈直接改用地形解析法线
    const nrm = (u, v) => { const e = .12, a = hUV(u - e, v) - hUV(u + e, v), b = hUV(u, v - e) - hUV(u, v + e), l = Math.hypot(a, 2 * e, b), q = toW(a / l, b / l); return [q[0], 2 * e / l, q[1]] }, Pp = L.attributes.position
    let sy = 0; for (let i = 1; i < a.count; i += m) sy += a.getY(i); if (sy < 0) { for (let i = 0; i < a.count; i++) a.setXYZ(i, -a.getX(i), -a.getY(i), -a.getZ(i)); const x = L.index.array; for (let i = 0; i < x.length; i += 3) { const q = x[i]; x[i] = x[i + 1]; x[i + 1] = q } }
    for (let i = 0; i < a.count; i++) { const k = i % m; if (k > 4) continue; const q = nrm(...toR(Pp.getX(i), Pp.getZ(i))), f = k < 3 ? 1 : a.getY(i) < .35 ? 1 : k === 3 ? .6 : .25; v.fromBufferAttribute(a, i).lerp(t.set(...q), f).normalize(); a.setXYZ(i, v.x, v.y, v.z) } }
  const mat = new THREE.ShaderMaterial({ uniforms: U, side: THREE.DoubleSide,
    vertexShader: 'attribute float kind;varying vec3 vW,vN;varying float vK;void main(){vW=position;vN=normal;vK=kind;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
    fragmentShader: `${LOOK_GLSL}varying vec3 vW,vN;varying float vK;
void main(){if(uClip>.5&&vW.y<0.)discard;vec3 N=normalize(vN);float d=fieldAt(vW.xz).r;vec4 zn=zoneAt(vW.xz);
 vec2 b1=brush(vW.xz,.19),b2=brush(vW.xz+3.7,.47),b3=brush(vW.xz+1.9,1.3);
 // 白霜碴：缓坡末端碎成一粒粒冰渣，直接融进冰面
 float cr=vn(vW.xz*7.5)*.46+vn(vW.xz*17.+3.)*.34+vn(vW.xz*39.)*.20;
 float melt=smoothstep(.30,-.52,d)*zn.r;if(melt>0.&&cr<melt*1.02-.10)discard;
 vec3 P=vW+vec3(b1.x,0.,b1.y)*.035+vec3(b2.x,0.,b2.y)*.022;            // 笔触错位：影缘像刀切的颜料
 float sh=sunS(P+vec3(0.,.05,0.)+N*.02);
 float und=fbm(vW.xz*.62+b2*.5),lum=fbm(vW.xz*2.3);
 vec3 n2=normalize(N+vec3(b2.x,0.,b2.y)*.12*step(vK,.5)+vec3(vn(vW.xz*3.1)-.5,0.,vn(vW.xz*3.1+9.)-.5)*(.16+.55*melt+.30*smoothstep(.5,-.2,d)*zn.r));
 vec3 c=vec3(.96)*light(n2,sh);
 c*=1.+(b1.x*.05+b3.y*.06)*(.45+.55*sh)+(und-.5)*.10;c=mix(c,c*vec3(.965,.985,1.03),smoothstep(.45,.62,lum)*.6);
 // 风吹雪纹
 vec2 r=riv(vW.xz);float rip=vn(vec2(r.x*1.1+r.y*.35,r.y*6.5+vn(r*.8)*3.));c*=1.-.045*smoothstep(.52,.75,rip)*smoothstep(.2,1.4,d);
 vec2 g=floor(vW.xz*30.);float tw=h21(g);c+=step(.9972,tw)*sh*(.5+.5*sin(uTime*2.+tw*900.))*.30;
 float ao=smoothstep(.0,.30,vW.y);c*=mix(vec3(.66,.70,.86),vec3(1.),max(mix(ao,1.,smoothstep(.15,.5,N.y)),zn.r));
 if(vK>.4){float s=vn(vec2(vW.x+vW.z,vW.y*5.)*3.)*.6+vn(vec2((vW.x-vW.z)*2.,vW.y*22.))*.4,rt=vn(vec2((vW.x-vW.z)*9.,vW.y*3.));vec3 e=mix(vec3(.080,.046,.042),vec3(.27,.165,.130),s);e*=mix(.55,1.,smoothstep(.34,.20,vW.y));e=mix(e,vec3(.40,.28,.20),smoothstep(.72,.84,rt)*.6);{vec3 l=light(N,sh);e*=mix(l,vec3(dot(l,LUMA))*vec3(1.16,.96,.94),.62)*1.75;}c=mix(c,e,smoothstep(.42,.72,vK+(cr-.5)*1.1));}
 c+=vec3(.96)*lamps(vW,N);
 gl_FragColor=vec4(c,1.);if(uDbg>.5)gl_FragColor=vec4(vK>.3?.3:1.,sh,smoothstep(-.06,.40,dot(n2,uSun)),1.);}` })
  const ground = new THREE.Mesh(G, mat), lip = new THREE.Mesh(L, mat); ground.name = 'snow'; lip.name = 'overhang'
  for (const o of [ground, lip]) { o.frustumCulled = false; o.matrixAutoUpdate = false; o.layers.enable(3) }
  ground.layers.disable(0); ground.layers.enable(5)      // 岸坡主雪面几乎进不了倒影，只在主通道画
  return { ground, lip, groundH, hUV }
}
