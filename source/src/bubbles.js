// Layer 2 · 冻泡图集：启动时在 GPU 上一次性烘焙（32m 周期平铺）
//  tBub  RGBA16F 四个深度切片的有符号距离场：云朵冰斑（域扭曲 Metaball，直径跨度约 1:40）
//  tFine RGBA8   冰内细节：R 热裂纹距离  G 簇状亮白微泡  B 冰斑内部浓淡（同片叠压圆数）  A 风吹细雪痕
import * as THREE from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'
import { HASH, BLOB } from './glsl.js'
export const BUBBLE_PERIOD = 32
export function bakeBubbles(renderer, size = 2048) {
  const P = BUBBLE_PERIOD.toFixed(1), old = renderer.getRenderTarget(), run = (type, body, n) => {
    const rt = new THREE.WebGLRenderTarget(n, n, { type, format: THREE.RGBAFormat, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, depthBuffer: false, anisotropy: 8 })
    const q = new FullScreenQuad(new THREE.ShaderMaterial({ vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `varying vec2 v;${HASH}${BLOB}void main(){vec2 p=v*${P};float P=${P};${body}}`, depthTest: false, depthWrite: false })); renderer.setRenderTarget(rt); q.render(renderer); q.material.dispose(); q.dispose(); return rt }
  const sdf = run(THREE.HalfFloatType, 'vec2 w=warp(p,P);gl_FragColor=vec4(slice(0,p+w,P),slice(1,p+w*.8,P),slice(2,p+w*.5,P),slice(3,p+w*.2,P));', size)
  const fine = run(THREE.UnsignedByteType, `vec2 w=warp(p,P);
    float c=min(crack(p+w*2.2,8.,P,3.),crack(p*1.+w*1.6+3.,16./3.*1.5,P,9.)+.05);float gate=smoothstep(.40,.56,pvn(p*.25,8.));c+=(1.-gate)*.4;
    float cl=smoothstep(.62,.80,pvn(p*.5+3.,16.)*.55+pvn(p*1.5,48.)*.45);float sp=max(specks(p,.25,P,cl*.80+.015,1.)*.9,max(specks(p+.11,.125,P,cl*cl*.85,5.)*.75,specks(p+.07,.5,P,cl*.22+.02,7.)));
    float ov=stack(p+w,P);float st=pvn2(vec2(p.x*.5+pvn(p*.5,16.)*2.,p.y*6.+pvn(p*.75,24.)*4.),vec2(16.,192.))*.5+pvn2(vec2(p.x*1.5,p.y*17.+pvn(p*.75,24.)*9.),vec2(48.,544.))*.5;
    gl_FragColor=vec4(clamp(c/.4,0.,1.),sp,ov,st);`, size)
  renderer.setRenderTarget(old); return { sdf, fine }
}
