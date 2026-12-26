// 全局光照：Hemispheric Split-Toning（暖雪受光 × 钴蓝/靛紫影），色值锚定原片采样；静态 OBB 高分影图 + 角色动态影图
import * as THREE from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'
import { CAL } from './calibrated.js'
import { HASH } from './glsl.js'
import { FIELD_GLSL, toW } from './field.js'
const V = a => new THREE.Vector3(...a), srgb = h => { const c = new THREE.Color(h); return new THREE.Vector3(c.r, c.g, c.b) }
const sunR = (u, v, el) => { const l = Math.hypot(u, v), e = el * Math.PI / 180, [x, z] = toW(u / l, v / l); return V([x * Math.cos(e), Math.sin(e), z * Math.cos(e)]) }
// lit = 受光雪面，shade = 雪面树影（色相收在 215–265° 的钴蓝/靛紫区间）
export const MOODS = {
  day: { sun: sunR(.74, -.40, 34), lit: V([1.0, .905, .985]), shade: srgb('#86aefa'), side: srgb('#93a3ea'),
    skyLow: srgb('#5f658f'), skyMid: srgb('#39487f'), skyHigh: srgb('#122457'), cloud: srgb('#b9b3cd'), cloudAmt: .28, f0: .52, f0b: .08,
    scatter: V([.47, .48, .62]), water: V([.020, .040, .075]), sigma: V([.26, .21, .18]), lamp: .30, key: 1, bed: V([.62, .43, .37]), warm: 0 },
  dusk: { sun: sunR(-.74, -.44, 27), lit: V([1.0, .545, .37]), shade: srgb('#7066b8'), side: srgb('#7d66ab'),
    skyLow: srgb('#f5a593'), skyMid: srgb('#e58a8c'), skyHigh: V([.050, .026, .118]), cloud: srgb('#ffbfa2'), cloudAmt: .55, f0: .50, f0b: .10,
    scatter: srgb('#f6e2ec'), water: V([.014, .016, .080]), sigma: V([.95, .70, .34]), lamp: 1, key: .92, bed: V([.24, .155, .19]), warm: 1 }
}
const keys = ['lit', 'shade', 'side', 'skyLow', 'skyMid', 'skyHigh', 'cloud', 'scatter', 'water', 'sigma', 'bed'], nums = ['cloudAmt', 'f0', 'f0b', 'lamp', 'key', 'warm']
export const U = { uDbg: { value: 0 }, uTime: { value: 0 }, uSun: { value: V([0, 1, 0]) }, uClip: { value: 0 }, tField: { value: null }, tField2: { value: null }, tBrush: { value: null }, tNoise: { value: null }, tSh: { value: null }, tShD: { value: null }, uLM: { value: new THREE.Matrix4() }, uLD: { value: new THREE.Matrix4() },
  uFocus: { value: new THREE.Vector4(9, 9, .2, 1.78) },                 // 主角屏幕焦点圆：近景枝在圆内自动收细到零
  uLamps: { value: [new THREE.Vector4(0, -9, 0, 0), new THREE.Vector4(0, -9, 0, 0)] } }
for (const k of keys) U['u_' + k] = { value: V([0, 0, 0]) }
for (const k of nums) U['u_' + k] = { value: 0 }
// 正午 -> 晚霞连续过渡：颜色线性插值，太阳方向球面插值（影图随之逐帧重烘）
export function blendMood(a, b, k) { const A = MOODS[a], B = MOODS[b]; for (const q of keys) U['u_' + q].value.copy(A[q]).lerp(B[q], k); for (const q of nums) U['u_' + q].value = A[q] + (B[q] - A[q]) * k; const w = Math.acos(Math.min(1, A.sun.dot(B.sun))), s = Math.sin(w); U.uSun.value.copy(A.sun).multiplyScalar(Math.sin((1 - k) * w) / s).addScaledVector(B.sun, Math.sin(k * w) / s).normalize() }
export function setMood(name) { const m = MOODS[name]; for (const k of keys) U['u_' + k].value.copy(m[k]); for (const k of nums) U['u_' + k].value = m[k]; U.uSun.value.copy(m.sun) }

export const LOOK_GLSL = /* glsl */`
precision highp sampler2DShadow;
uniform float uTime,uClip,uDbg;uniform vec3 uSun,u_lit,u_shade,u_side,u_skyLow,u_skyMid,u_skyHigh,u_cloud,u_scatter,u_water,u_sigma,u_bed;uniform float u_cloudAmt,u_f0,u_f0b,u_lamp,u_key,u_warm;
uniform highp sampler2DShadow tSh,tShD;uniform mat4 uLM,uLD;uniform sampler2D tBrush,tNoise;uniform vec4 uLamps[2];
${HASH}${FIELD_GLSL}
// 值噪声 / fbm 全部查预烘焙表（64 周期），每次 1 次采样
float vnT(vec2 p){return texture2D(tNoise,p/64.).r;}float fbmT(vec2 p){return texture2D(tNoise,p/16.).g;}
#define vn vnT
#define fbm fbmT
// 油画刀笔触：每个笔触胞元一个常量偏移，把影缘/雪缘切成手绘边
vec2 brush(vec2 w,float s){return texture2D(tBrush,w*s).rg-.5;}
float sunS(vec3 p){vec4 a=uLM*vec4(p,1.);vec3 q=a.xyz/a.w;float s=1.;if(all(lessThan(abs(q-.5),vec3(.4995)))){vec2 e=vec2(.00010,.00020);s=texture(tSh,vec3(q.xy,q.z-.0005));s+=texture(tSh,vec3(q.xy+vec2(e.x,-e.y),q.z-.0005));s*=.5;}
  vec4 b=uLD*vec4(p,1.);vec3 r=b.xyz/b.w;if(all(lessThan(abs(r-.5),vec3(.495)))){float d=0.;for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)-.5;d+=texture(tShD,vec3(r.xy+o*.0022,r.z-.004));}s=min(s,d*.25);}return s;}
vec3 lamps(vec3 p,vec3 N){vec3 c=vec3(0.);for(int i=0;i<2;i++){vec3 d=uLamps[i].xyz-p;float l=dot(d,d);float n=max(dot(N,normalize(d))*.6+.4,0.);c+=vec3(1.0,.36,.09)*uLamps[i].w*n*exp(-l*.30)/(1.+l*.6);}return c*u_lamp*2.2;}
// 白雪(albedo≈.96) 在此光照下正好回到标定的 lit / shade 色
vec3 light(vec3 N,float sh){float n=dot(N,uSun),k=smoothstep(-.06,.40,n)*sh;k*=mix(.93,1.05,smoothstep(.3,.95,n));vec3 amb=mix(u_side,u_shade,smoothstep(-.35,.75,N.y))*mix(.78,1.,smoothstep(-.8,.6,N.y));amb+=u_lit*.085*smoothstep(.6,-.5,N.y);return (amb+(u_lit-u_shade)*k*u_key)/.96;}
// 天空（只在倒影里可见）：云层放在 70m 高的平面上求交，远机位下倒影仍有大块云形与靛蓝天窗
vec3 skyAt(vec3 o,vec3 d){float e=max(d.y,.06);vec2 h=o.xz+d.xz/e*(70.-o.y),q=h*.052;q+=brush(q,.55)*.10;float a=fbm(q+vec2(3.1,uTime*.004)),b=fbm(q*2.7+a*.8+7.);
  float hi=smoothstep(mix(.40,.43,u_warm),mix(.62,.55,u_warm),a+(b-.5)*.22);vec3 c=mix(mix(u_skyLow,u_skyMid,smoothstep(.35,.62,b)),u_skyHigh,(1.-hi)*mix(.72,.96,u_warm));
  c=mix(c,u_cloud,smoothstep(.52,.74,a*.6+b*.4)*u_cloudAmt);vec4 z=zoneAt(o.xz+d.xz/e*(-o.y));c=mix(c,mix(vec3(.026,.100,.36),vec3(.05,.045,.19),u_warm)*(1.+(b-.5)*.9),z.b*.96*(1.-.14*hi));return c;}
const vec3 LUMA=vec3(.2126,.7152,.0722);
`
const VTX = /* glsl */`
#include <common>
#include <skinning_pars_vertex>
#ifdef MATTR
attribute vec4 mat;varying vec4 vM;
#endif
#ifdef VCOL
attribute vec3 col;varying vec3 vC;
#endif
#ifdef SWAY
uniform float uTime;
#endif
#ifdef THIN
attribute float rad;uniform vec4 uFocus;
#endif
varying vec3 vW,vN;varying vec2 vU;varying float vI;
void main(){
 vU=uv;vI=0.;
 #include <beginnormal_vertex>
 #include <skinbase_vertex>
 #include <skinnormal_vertex>
 #include <begin_vertex>
 #include <skinning_vertex>
 vec4 w=vec4(transformed,1.);vec3 n=objectNormal;
 #ifdef USE_INSTANCING
  w=instanceMatrix*w;n=mat3(instanceMatrix)*n;vI=fract(instanceMatrix[3].x*7.13+instanceMatrix[3].z*3.71);
 #endif
 w=modelMatrix*w;n=mat3(modelMatrix)*n;
 #ifdef SWAY
  float sw=SWAY*max(transformed.y,0.);w.xz+=vec2(sin(uTime*1.1+w.x*.7+w.z*.4),cos(uTime*.83+w.z*.8))*sw;
 #endif
 #ifdef THIN
  {float s=length(instanceMatrix[1].xyz);vec3 ax=w.xyz-normalize(n)*rad*s;vec4 c=projectionMatrix*viewMatrix*vec4(ax,1.);vec2 q=c.xy/c.w-uFocus.xy;q.x*=uFocus.w;w.xyz=ax+normalize(n)*rad*s*smoothstep(uFocus.z,uFocus.z*1.75,length(q));if(length(q)<uFocus.z)w.xyz=ax;}
 #endif
 #ifdef MATTR
  vM=mat;
 #endif
 #ifdef VCOL
  vC=col;
 #endif
 vW=w.xyz;vN=normalize(n);gl_Position=projectionMatrix*viewMatrix*w;
}`
// mat: x=积雪量 y=自发光 z=木纹(0–1 木纹, 2 白桦皮孔) w=AO
export function paint({ vcol = true, mattr = true, map = null, side = THREE.FrontSide, sway = 0, color = null, figure = false, rime = false, thin = false, uniforms = {}, extra = '' } = {}) {
  const m = new THREE.ShaderMaterial({ side, uniforms: { ...U, ...(map ? { map: { value: map } } : {}), uCol: { value: color || new THREE.Vector3(1, 1, 1) }, ...uniforms }, vertexShader: VTX,
    fragmentShader: `${LOOK_GLSL}varying vec3 vW,vN;varying vec2 vU;varying float vI;uniform vec3 uCol;
#ifdef MATTR
varying vec4 vM;
#endif
#ifdef VCOL
varying vec3 vC;
#endif
${map ? 'uniform sampler2D map;' : ''}
void main(){if(uClip>.5&&vW.y<.0)discard;vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 a=uCol;float snow=0.,em=0.,ao=1.,wood=0.;
#ifdef VCOL
 a*=vC;
#endif
#ifdef MATTR
 snow=vM.x;em=vM.y;wood=vM.z;ao=vM.w;
#endif
${map ? 'a*=texture2D(map,vU).rgb;' : ''}
 vec2 br=brush(vW.xz+vW.y*vec2(.7,.4),.55);
 if(wood>1.5){float t=vU.x*2.,g=vn(vec2(t*7.,vU.y*5.)),l=smoothstep(.70,.78,vn(vec2(t*16.,vU.y*3.+floor(t*4.)*.7)))*smoothstep(.35,.6,vn(vec2(t*2.3,vU.y*4.)));a*=mix(.84,1.08,g);a=mix(a,vec3(.085,.050,.052),l*.85);a=mix(a,vec3(.15,.095,.09),smoothstep(.62,.80,vn(vec2(t*1.7,vU.y*2.)))*.55);}
 else if(wood>0.){float g=vn(vec2(vU.x*3.,vU.y*46.))*.5+vn(vec2(vU.x*9.,vU.y*130.))*.5;a*=mix(1.,.62+.62*g,wood);}
 vec3 P=vW+vec3(br.x,0.,br.y)*.05;float sh=sunS(P+N*.035);
 ${figure ? `// 角色：保留贴图里的手绘明暗，影里不让脸变蓝
 float n=dot(N,uSun),k=smoothstep(-.25,.55,n)*mix(.30,1.,sh);vec3 amb=mix(u_side,u_shade,smoothstep(-.4,.8,N.y));float al=dot(amb,vec3(.3,.5,.2));amb=mix(vec3(al)*vec3(1.06,1.,1.04),amb,.34)*1.28+.075;
 vec3 key=mix(u_lit,vec3(dot(u_lit,vec3(.33))),.25);vec3 c=a*(amb*.95+key*k*.60);float rim=pow(1.-abs(N.y*.4+dot(N,normalize(vec3(.34,.55,.72)))*.75),3.)*smoothstep(0.,.5,n+.35)*sh;c+=a*key*rim*.35+a*lamps(vW,N);`
    : rime ? `// 雾凇：半透散射，影里收掉大半饱和度（不再发紫），丛心靠 AO 透出一点天光蓝
 vec3 L=light(normalize(N+vec3(0.,.55,0.)),mix(sh,1.,.38));float Y=dot(L,LUMA);L=mix(L,vec3(Y)*vec3(1.0,.99,1.03),.36);vec3 c=a*L*mix(vec3(.26,.36,.78),vec3(1.04),smoothstep(0.,1.,ao))*(.95+.10*vI)*mix(.80,1.03,smoothstep(-.3,.75,dot(N,uSun)));`
    : `float s=smoothstep(.62-snow*.75,.70-snow*.75,N.y+br.x*.35)*step(.001,snow);
 vec3 L=light(N,sh);vec3 c=a*L*ao;vec3 sn=vec3(.96)*L;sn+=lamps(vW,N)*.8;c+=a*lamps(vW,N);c=mix(c,sn,s);`}
 c=mix(c,a*(em*2.0),step(.01,em)*mix(.45,1.,u_lamp));
 ${extra}
 gl_FragColor=vec4(uDbg>.5?vec3(0.,0.,${thin ? '7.' : figure ? '5.' : '0.'}):c,1.);}` })
  if (vcol) m.defines.VCOL = 1; if (mattr) m.defines.MATTR = 1; if (sway) m.defines.SWAY = sway.toFixed(4); if (thin) m.defines.THIN = 1
  return m
}
export function bakeBrush(renderer, size = 512) {
  const rt = new THREE.WebGLRenderTarget(size, size, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, depthBuffer: false })
  const q = new FullScreenQuad(new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `varying vec2 v;${HASH}void main(){float best=9.;vec2 r=vec2(.5);for(int L=0;L<2;L++){float K=L==0?14.:26.;vec2 q=v*K,i=floor(q);for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 id=i+vec2(x,y);vec2 w=mod(id,K);vec4 h=h42(w+float(L)*31.7);vec2 e=id+h.xy-q;float a=.75+(h.z-.5)*1.5;e=mat2(cos(a),-sin(a),sin(a),cos(a))*e;e.x*=.34;float d=length(e)+(L==0?0.:.12);if(d<best){best=d;r=h22(w+9.1+float(L)*3.);}}}gl_FragColor=vec4(r,best,1.);}` }))
  renderer.setRenderTarget(rt); q.render(renderer); renderer.setRenderTarget(null); q.material.dispose(); return rt.texture
}
export function bakeNoise(renderer) {
  const n = 1024, rt = new THREE.WebGLRenderTarget(n, n, { type: THREE.HalfFloatType, format: THREE.RGFormat, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, depthBuffer: false, anisotropy: 4 })
  const q = new FullScreenQuad(new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `varying vec2 v;${HASH}float pv(vec2 p,float P){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(mod(i,P)),h21(mod(i+vec2(1,0),P)),f.x),mix(h21(mod(i+vec2(0,1),P)),h21(mod(i+vec2(1,1),P)),f.x),f.y);}
    void main(){vec2 p=v*16.;gl_FragColor=vec4(pv(v*64.,64.),.5*pv(p,16.)+.25*pv(p*2.+vec2(3.7,1.3),32.)+.125*pv(p*4.+vec2(1.1,7.9),64.)+.0625*pv(p*8.+5.3,128.),0.,1.);}` })); renderer.setRenderTarget(rt); q.render(renderer); renderer.setRenderTarget(null); q.material.dispose(); return rt.texture
}
// ---- 影图：静态影图的长边对齐河道长轴，8192×4096 覆盖 86×46m（光空间约 1cm/texel），细枝碎影不糊
export class Shadows {
  constructor(renderer, scene, lite = false) {
    this.r = renderer; this.scene = scene
    const mk = (w, h) => { const t = new THREE.WebGLRenderTarget(w, h, { format: THREE.RedFormat, depthTexture: new THREE.DepthTexture(w, h, THREE.UnsignedIntType), generateMipmaps: false }); t.depthTexture.compareFunction = THREE.LessEqualCompare; t.depthTexture.minFilter = t.depthTexture.magFilter = THREE.LinearFilter; return t }
    this.st = lite ? mk(4096, 2048) : mk(8192, 4096); this.dy = mk(1024, 1024); U.tSh.value = this.st.depthTexture; U.tShD.value = this.dy.depthTexture
    this.cs = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 200); this.cd = new THREE.OrthographicCamera(-3.2, 3.2, 3.2, -3.2, 1, 60); this.cs.layers.set(3); this.cd.layers.set(4)
    this.mat = new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide }); this.bias = new THREE.Matrix4().set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1)
  }
  out(c, out) { c.updateProjectionMatrix(); out.value.multiplyMatrices(this.bias, c.projectionMatrix).multiply(c.matrixWorldInverse) }
  draw(rt, c) { const r = this.r, o = r.getRenderTarget(), m = this.scene.overrideMaterial, bg = this.scene.background; this.scene.overrideMaterial = this.mat; this.scene.background = null; r.setRenderTarget(rt); r.clear(); r.render(this.scene, c); r.setRenderTarget(o); this.scene.overrideMaterial = m; this.scene.background = bg }
  bakeStatic() {
    const s = U.uSun.value, [ux, uz] = toW(1, 0), x = new THREE.Vector3(ux, 0, uz); x.addScaledVector(s, -x.dot(s)).normalize(); const y = new THREE.Vector3().crossVectors(s, x), c = this.cs; c.up.copy(y); c.position.copy(s).multiplyScalar(90); c.lookAt(0, 0, 0); c.updateMatrixWorld()
    let a = [1e9, 1e9], b = [-1e9, -1e9]; const v = new THREE.Vector3(); for (const u of [-43, 43]) for (const w of [-28, 20]) for (const h of [-.2, 1.8]) { const [px, pz] = toW(u, w); v.set(px, h, pz).applyMatrix4(c.matrixWorldInverse); a = [Math.min(a[0], v.x), Math.min(a[1], v.y)]; b = [Math.max(b[0], v.x), Math.max(b[1], v.y)] }
    c.left = a[0]; c.right = b[0]; c.bottom = a[1]; c.top = b[1]; c.near = 5; c.far = 175; this.texel = [(b[0] - a[0]) / this.st.width, (b[1] - a[1]) / this.st.height]; this.out(c, U.uLM); this.draw(this.st, c)
  }
  dynamic(x, z) { const t = 6.4 / 1024, s = v => Math.round(v / t) * t, c = this.cd; x = s(x); z = s(z); c.position.copy(U.uSun.value).multiplyScalar(30).add(new THREE.Vector3(x, 0, z)); c.lookAt(x, 0, z); c.updateMatrixWorld(); this.out(c, U.uLD); this.draw(this.dy, c) }
}
