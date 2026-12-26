// Layer 4 · 解析胶囊 SDF 持久刀痕。定向包围盒 FBO：长边贴合 38° 对角河道，68×34m，总分辨率 8192×4096（8.3mm/texel）
// 拆成 4×2 张 2048² 图层（纹理数组），每帧只写主角脚下那一两张，避免整张 134MB 附件每帧进出显存；相邻图层留 2 texel 重叠，跨缝无断点
// RG16F：R=刃线刻痕（发丝级→压刃提亮）  G=冰粉宽带 + 外弧碎冰晶簇
import * as THREE from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'
import { toR } from './field.js'
const MAX = 96, NX = 4, NY = 2, PAD = 2
export const OBB = { u: 68, v: 34, cu: -1.5, cv: -.4 }
export class ScratchField {
  constructor(renderer, { width = 8192, decay = 0.9998 } = {}) {
    const n = this.n = width / NX, tile = this.tile = OBB.u / NX; Object.assign(this, { renderer, decay, w: width, h: width / 2, texel: tile / (n - 2 * PAD), pend: new Float32Array(NX * NY), tick: 0 }); this.size = [width, width / 2]; this.u0 = OBB.cu - OBB.u / 2; this.v0 = OBB.cv - OBB.v / 2
    this.rt = new THREE.WebGLArrayRenderTarget(n, n, NX * NY, { type: THREE.HalfFloatType, format: THREE.RGFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false, depthBuffer: false })
    this.uniforms = { tScratch: { value: this.rt.texture } }
    // 衰减：整层乘法混合（dst *= k），轮流给各层补账，折合每帧 0.9998；避开半精度逐帧截断
    this.fade = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: { k: { value: 1 } }, vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'uniform float k;void main(){gl_FragColor=vec4(k);}', blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor, depthTest: false, depthWrite: false, transparent: true }))
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3])
    this.seg = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4).setUsage(THREE.DynamicDrawUsage); this.par = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4).setUsage(THREE.DynamicDrawUsage); g.setAttribute('seg', this.seg); g.setAttribute('par', this.par); this.geo = g
    this.mat = new THREE.ShaderMaterial({ uniforms: { tx: { value: this.texel }, org: { value: new THREE.Vector2() }, half_: { value: tile / 2 * n / (n - 2 * PAD) } },
      vertexShader: `attribute vec4 seg,par;uniform float tx,half_;uniform vec2 org;varying vec2 p;varying vec4 s,q;void main(){vec2 a=seg.xy,b=seg.zw,d=b-a;float l=length(d);d=l>1e-5?d/l:vec2(1,0);vec2 n=vec2(-d.y,d.x);
        float r=max(par.x,par.z)+3.*tx;p=(a+b)*.5+d*position.x*(l*.5+r)+n*position.y*r;s=seg;q=par;gl_Position=vec4((p-org)/half_,0.,1.);}`,
      fragmentShader: `uniform float tx;varying vec2 p;varying vec4 s,q;void main(){vec2 pa=p-s.xy,ba=s.zw-s.xy;float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-10),0.,1.);vec2 e=pa-ba*h;float d=length(e);
        float hw=max(q.x,.42*tx),aa=.80*tx;float line=q.y*(1.-smoothstep(hw-aa*.4,hw+aa,d));float pow_=q.w*(1.-smoothstep(q.z*.35,q.z+tx*.4,d))*step(1e-4,q.z);
        if(line+pow_<.003)discard;gl_FragColor=vec4(line,pow_,0.,1.);}`,
      blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, depthTest: false, depthWrite: false, transparent: true })
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.scene = new THREE.Scene(); this.scene.add(this.mesh); this.cam = new THREE.Camera(); this.clear()
  }
  clear() { const r = this.renderer, o = r.getRenderTarget(), a = r.getClearAlpha(), c = r.getClearColor(new THREE.Color()); r.setClearColor(0, 0); for (let i = 0; i < NX * NY; i++) { r.setRenderTarget(this.rt, i); r.clear() } r.setRenderTarget(o); r.setClearColor(c, a); this.pend.fill(0) }
  settle(i) { if (!this.pend[i]) return; this.fade.material.uniforms.k.value = Math.pow(this.decay, this.pend[i]); this.pend[i] = 0; this.fade.render(this.renderer) }
  // segs（世界坐标）: [{ax,az,bx,bz,w 半宽,k 刻痕强度,pw 冰粉半宽,pk 冰粉强度}]
  step(segs, frames = 1) {
    const r = this.renderer, old = r.getRenderTarget(), auto = r.autoClear, N = NX * NY; r.autoClear = false; for (let i = 0; i < N; i++) this.pend[i] += frames; this.tick++
    const hit = new Set(), n = Math.min(MAX, segs.length); for (let i = 0; i < n; i++) { const s = segs[i], a = toR(s.ax, s.az), b = toR(s.bx, s.bz), m = Math.max(s.w, s.pw || 0) + .05; this.seg.setXYZW(i, a[0], a[1], b[0], b[1]); this.par.setXYZW(i, s.w, s.k, s.pw || 0, s.pk || 0); for (const u of [Math.min(a[0], b[0]) - m, Math.max(a[0], b[0]) + m]) for (const v of [Math.min(a[1], b[1]) - m, Math.max(a[1], b[1]) + m]) { const i = Math.floor((u - this.u0) / this.tile), j = Math.floor((v - this.v0) / this.tile); if (i >= 0 && j >= 0 && i < NX && j < NY) hit.add(j * NX + i) } }
    if (n) { this.seg.needsUpdate = this.par.needsUpdate = true; this.geo.instanceCount = n; for (const i of hit) { r.setRenderTarget(this.rt, i); if (this.pend[i] >= 8) this.settle(i); this.mat.uniforms.org.value.set(this.u0 + (i % NX + .5) * this.tile, this.v0 + (Math.floor(i / NX) + .5) * this.tile); r.render(this.scene, this.cam) } }
    if (this.tick % 4 === 0) { const i = this.tick / 4 % N; if (!hit.has(i)) { r.setRenderTarget(this.rt, i); this.settle(i) } }
    r.setRenderTarget(old); r.autoClear = auto
  }
  // 世界坐标 -> [图层, px, py]
  pixel(x, z) { const [u, v] = toR(x, z), a = (u - this.u0) / this.tile, b = (v - this.v0) / this.tile, i = Math.min(NX - 1, Math.max(0, Math.floor(a))), j = Math.min(NY - 1, Math.max(0, Math.floor(b))), m = this.n - 2 * PAD; return [j * NX + i, Math.floor((a - i) * m + PAD), Math.floor((b - j) * m + PAD)] }
  get glsl() { const f = x => x.toFixed(6), T = this.tile, m = this.n - 2 * PAD; return `uniform highp sampler2DArray tScratch;
vec4 scratchAt(vec2 w){vec2 q=(riv(w)-vec2(${f(this.u0)},${f(this.v0)}))/${f(T)};vec2 c=clamp(floor(q),vec2(0.),vec2(${f(NX - 1)},${f(NY - 1)}));if(any(lessThan(q,vec2(0.)))||q.x>${f(NX)}||q.y>${f(NY)})return vec4(0.);return texture(tScratch,vec3(((q-c)*${f(m)}+${f(PAD)})/${f(this.n)},c.x+c.y*${f(NX)}));}` }
}
