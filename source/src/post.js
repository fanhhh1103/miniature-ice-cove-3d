// 后处理：真实景深（主相机 DepthTexture → 线性物距 → 薄透镜弥散圆 CoC → 近/远场分离的散景卷积） + 调色
import * as THREE from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'
import { HASH } from './glsl.js'
const VS = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}'
// uLens = (对焦物距 m, 光圈强度 px·, 清晰半宽 m, 最大弥散圆半径 px@1080)；符号：<0 近景，>0 远景
const COC = `uniform sampler2D tD;uniform vec2 uNF;uniform vec4 uLens;
float lin(vec2 q){float z=texture2D(tD,q).r*2.-1.;return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x));}
float cocZ(float z){float s=z-uLens.x,a=max(abs(s)-uLens.z,0.);return clamp(sign(s)*uLens.y*a/z,-uLens.w,uLens.w);}
float coc(vec2 q){return cocZ(lin(q));}`
export class Post {
  constructor(renderer, taps = 44) {
    this.r = renderer; const o = { type: THREE.HalfFloatType, depthBuffer: false }
    this.main = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4, depthTexture: new THREE.DepthTexture(4, 4, THREE.FloatType) })
    this.p = new THREE.WebGLRenderTarget(4, 4, o); this.a = new THREE.WebGLRenderTarget(4, 4, o); this.b = new THREE.WebGLRenderTarget(4, 4, o)
    this.lens = { value: new THREE.Vector4(50, 38, 2.3, 9.5) }; this.nf = { value: new THREE.Vector2(1, 100) }; this.focus = { value: { w: 1 } }
    const quad = (uniforms, fragmentShader) => new FullScreenQuad(new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms, vertexShader: VS, fragmentShader })), common = { tD: { value: this.main.depthTexture }, uNF: this.nf, uLens: this.lens }
    // 1) 半分辨率预滤：颜色 + 有符号 CoC（取 4 邻域里最靠近镜头的，保住细枝）
    this.pre = quad({ t: { value: this.main.texture }, px: { value: new THREE.Vector2() }, ...common }, `varying vec2 v;uniform sampler2D t;uniform vec2 px;${COC}void main(){vec3 c=vec3(0.);float m=1e9;for(int i=0;i<4;i++){vec2 o=(vec2(i&1,i>>1)-.5)*px;c+=min(texture2D(t,v+o).rgb,vec3(3.));m=min(m,coc(v+o));}gl_FragColor=vec4(c*.25,m);}`)
    // 2) 黄金角圆盘聚集：样本的弥散圆够得着本像素才计入；远景样本不许渗进清晰前景
    this.gather = quad({ t: { value: this.p.texture }, px: { value: new THREE.Vector2() }, uK: { value: 1 }, uMax: { value: 15 } }, `varying vec2 v;uniform sampler2D t;uniform vec2 px;uniform float uK,uMax;void main(){vec4 c0=texture2D(t,v);float cc=abs(c0.a);vec3 far=c0.rgb*.35,near=vec3(0.);float wf=.35,wn=0.,tot=0.;const int N=${taps};
      for(int i=0;i<N;i++){float k=(float(i)+.5)/float(N),a=float(i)*2.39996,r=sqrt(k)*uMax;vec2 q=v+vec2(cos(a),sin(a))*r*uK*px;vec4 s=texture2D(t,q);float sc=abs(s.a);float lum=.55+min(dot(s.rgb,vec3(.33)),1.6);
       float eff=s.a>c0.a+.35?min(sc,cc):sc;float w=smoothstep(r-1.,r+.6,eff)*lum;if(s.a>=0.||c0.a<=s.a){far+=s.rgb*w;wf+=w;}
       float n=s.a<-.6?smoothstep(r-1.,r+.6,sc)*uMax*uMax/max(sc*sc,2.):0.;near+=s.rgb*n*lum;wn+=n*lum;tot+=n;}
      float na=clamp(tot/float(N)*1.15,0.,1.);vec3 f=far/wf,nn=wn>0.?near/wn:f;gl_FragColor=vec4(mix(f,nn,na),na);}`)
    // 3) 9 点收尾平滑，去掉采样颗粒
    this.fill = quad({ t: { value: this.a.texture }, p: { value: this.p.texture }, px: { value: new THREE.Vector2() }, uK: { value: 1 } }, `varying vec2 v;uniform sampler2D t,p;uniform vec2 px;uniform float uK;void main(){vec4 c=texture2D(t,v);float r=clamp(max(abs(texture2D(p,v).a),c.a*12.)*.16,0.,1.9);vec4 s=c;for(int i=0;i<8;i++){float a=float(i)*.7854+.39;s+=texture2D(t,v+vec2(cos(a),sin(a))*r*uK*px);}gl_FragColor=s/9.;}`)
    this.out = quad({ t: { value: this.main.texture }, h: { value: this.b.texture }, ...common, uT: { value: 0 }, uFade: { value: 1 }, uRaw: { value: 0 }, uDof: { value: 1 }, uWarm: { value: 0 }, uAsp: { value: 1.78 } }, `varying vec2 v;uniform sampler2D t,h;uniform float uT,uFade,uRaw,uDof,uWarm,uAsp;${COC}${HASH}
      vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));}
      void main(){vec3 c=texture2D(t,v).rgb;if(uRaw<.5&&uDof>.5){float k=abs(coc(v));vec4 b=texture2D(h,v);c=mix(c,b.rgb,max(smoothstep(.55,2.2,k),smoothstep(.02,.45,b.a)));}
       float mx=max(c.r,max(c.g,c.b));c/=1.+max(mx-.90,0.)*.92;
       vec3 g=srgb(c);if(uRaw<.5){float l=dot(g,vec3(.3,.55,.15));g=mix(vec3(l),g,1.05);g=mix(g,g*g*(3.-2.*g),.16);vec2 e=(v-.5)*vec2(uAsp/1.78,1.);float vg=smoothstep(.34,.88,length(e));g*=mix(vec3(1.),mix(vec3(.70,.66,.86),vec3(.66,.56,.74),uWarm),vg);g+=(h21(gl_FragCoord.xy+fract(uT)*61.)-.5)/255.*1.6;}
       gl_FragColor=vec4(g*uFade,1.);}`)
  }
  size(w, h) { this.main.setSize(w, h); for (const t of [this.p, this.a, this.b]) t.setSize(w >> 1, h >> 1); this.k = h / 1080; this.pre.material.uniforms.px.value.set(1 / w, 1 / h); for (const q of [this.gather, this.fill]) { q.material.uniforms.px.value.set(2 / w, 2 / h); q.material.uniforms.uK.value = this.k / 2 } this.fill.material.uniforms.uK.value = this.k; this.out.material.uniforms.uAsp.value = w / h }
  // 预滤+聚集+收尾，返回半分辨率散景缓冲（门禁用它量近景虚化遮挡面积）
  blur() { const r = this.r; this.gather.material.uniforms.uMax.value = this.lens.value.w; for (const [q, t] of [[this.pre, this.p], [this.gather, this.a], [this.fill, this.b]]) { r.setRenderTarget(t); q.render(r) } return this.b }
  render(target = null) {
    const r = this.r, raw = this.out.material.uniforms.uRaw.value > .5, dof = this.focus.value.w > .01; this.lens.value.y = dof ? this.ap ?? 38 : 0   // 光圈先更新再模糊，切镜首帧才对得上
    this.out.material.uniforms.uDof.value = dof ? 1 : 0; if (!raw && dof) this.blur()
    r.setRenderTarget(target); this.out.render(r)
  }
}
