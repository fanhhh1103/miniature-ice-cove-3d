// 四层能量守恒冰面：自底向上只用 mix（各层权重之和恒为 1），绝不相加
import * as THREE from 'three'
import { U, LOOK_GLSL } from './look.js'
import { DOM_U, DOM_V, toW } from './field.js'
export const AOV = { composite: 0, subice: 1, bubbles: 2, reflection: 3, scratches: 4, mask: 5, scratchMask: 6 }
export function buildIce({ atlas, scratch, tSub, tRefl }) {
  const uniforms = { ...U, ...scratch.uniforms, tBub: { value: atlas.sdf.texture }, tFine: { value: atlas.fine.texture }, tSub: { value: tSub }, tRefl: { value: tRefl }, uRes: { value: new THREE.Vector2(1, 1) }, uRM: { value: new THREE.Matrix4() }, uEye: { value: new THREE.Vector3() }, uLayers: { value: 4 }, uWipe: { value: new THREE.Vector4(0, 0, 0, 0) }, uAov: { value: 0 }, uBub: { value: 0 } }
  const g = new THREE.BufferGeometry(), a = DOM_U / 2 - 1, b = DOM_V / 2 - 1, P = [[-a, -b], [a, -b], [a, b], [-a, b]].flatMap(([u, v]) => { const [x, z] = toW(u, v); return [x, 0, z] }); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex([0, 2, 1, 0, 3, 2])
  const mat = new THREE.ShaderMaterial({ uniforms, vertexShader: 'varying vec3 vW;void main(){vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
    fragmentShader: `${LOOK_GLSL}${scratch.glsl}
uniform sampler2D tBub,tFine,tSub,tRefl;uniform vec2 uRes;uniform mat4 uRM;uniform vec3 uEye;uniform float uLayers,uBub;uniform int uAov;uniform vec4 uWipe;varying vec3 vW;
const vec3 LW=vec3(.2126,.7152,.0722);
void main(){
 vec4 fld=fieldAt(vW.xz);float d=fld.r;if(d>.75)discard;
 vec2 p=vW.xz,r=riv(p);vec4 zn=zoneAt(p);vec3 V=normalize(uEye-vW);float cosT=max(V.y,.05);
 float Ly=uLayers;if(uWipe.w>.5)Ly=mix(uWipe.x,uWipe.y,step(uWipe.z,gl_FragCoord.x/uRes.x));
 float l2=clamp(Ly-1.,0.,1.),l3=clamp(Ly-2.,0.,1.),l4=clamp(Ly-3.,0.,1.);
 vec2 b=brush(p,.36),b2=brush(p+2.3,.9);
 float ed=-d,n1=fbm(p*3.1),n2=vn(p*13.),n3=vn(p*31.),fn=n1*.6+n2*.25+b.x*.35;
 // ---- 表面粗糙度场：岸线霜带（浅滩处加宽成白霜碴）+ 穿冰枝茬与倒木的霜环 + 风吹细雪痕 + 刻痕
 float shoal=zn.r,wd=mix(.42,1.55,shoal*shoal);
 float frost=smoothstep(wd,wd*.18,ed+(fn-.45)*mix(.42,1.25,shoal))*(.60+.40*n3);
 float crumb=smoothstep(.53,.68,vn(p*8.)*.32+vn(p*21.+b2*2.)*.30+vn(p*47.)*.38)*smoothstep(wd*1.9,wd*.5,ed+(n1-.5)*1.1)*shoal;frost=max(frost,crumb*.92);
 float ob=fld.b;frost=max(frost,smoothstep(.155,.02,ob+(fn-.45)*.13)*(.62+.38*n3));
 vec2 wq=vec2(r.x*.86+r.y*.51,-r.x*.51+r.y*.86);vec4 fw=texture2D(tFine,wq/32.);
 float dust=smoothstep(.60,.82,fw.a)*smoothstep(.42,.66,fbm(p*.23+3.))*(.35+.65*n2)*.62*(1.-zn.b*.5);dust=max(dust,smoothstep(.54,.80,fw.a)*smoothstep(2.6,.3,ed)*.50);
 vec4 sc=scratchAt(p);float line=min(sc.r*.96,.92),chip=smoothstep(.42,.80,sc.g),pow_=smoothstep(.04,.60,sc.g)*(.30+.50*n2)*(1.-chip);
 float scratch=max(line,max(pow_*.6,chip));
 // ---- Layer 1：折射采样冰下缓冲（其中已按水深做过 exp(-σd)）
 vec2 su=gl_FragCoord.xy/uRes;vec2 wob=(vec2(vn(p*2.1),vn(p*2.1+31.))-.5)*.0045;
 vec3 sub=texture2D(tSub,su+wob).rgb;vec3 col=sub;
 vec3 Ls=light(vec3(0,1,0),0.)*1.55,Ll=light(vec3(0,1,0),1.);
 // ---- Layer 2：四片冻泡视差 0.55/0.34/0.18/0.06m；帧01/02 的云朵冰斑：互叠圆片 + 锐利凝结亮边 + 内部浓淡
 vec3 bubA=vec3(0.);float bubW=0.;
 vec2 par=V.xz/sqrt(1.72-1.+V.y*V.y),sp=uSun.xz/sqrt(.72+uSun.y*uSun.y),pr=riv(par),sr=riv(sp);
 float open_=zn.b*mix(.58,-.34,smoothstep(-8.6,-2.2,r.y+n1*2.2-1.))+fld.a*.20+zn.a*(1.-fld.a)*.02;      // 冰塘上半、倒木深潭留黑冰窗
 float bias=.34*(.50-vn(p*.21+4.))+open_-uBub-.10*smoothstep(1.6,.2,ed);
 float shT=sunS(vec3(p.x,.02,p.y)),shD=sunS(vec3(p.x,.02,p.y)-vec3(par.x-sp.x,0.,par.y-sp.y)*.42);
 vec4 fi=texture2D(tFine,(r-pr*.10)/32.);
 for(int i=0;i<4;i++){float dep=i==0?.55:i==1?.34:i==2?.18:.06;vec2 q=r-pr*dep;vec4 a=texture2D(tBub,q/32.);float bk=i==3?.30:i==2?.7:1.;float s=(i==0?a.x:i==1?a.y:i==2?a.z:a.w)+bias*bk;
  float aa=max(fwidth(s),.008);float al=1.-smoothstep(-aa*.7,aa*.9,s);
  vec4 a2=texture2D(tBub,(q+sr*(.05+dep*.22))/32.);float s2=(i==0?a2.x:i==1?a2.y:i==2?a2.z:a2.w)+bias*bk;
  col*=1.-.17*l2*(1.-smoothstep(-.03,.05,s2))*(1.-al);
  float th=clamp(-s/.55,0.,1.),rim=smoothstep(.050+aa,.0,abs(s+.022+aa*.5));
  float ov=i==0?fi.b:i==1?texture2D(tFine,(q+9.)/32.).b:.5,op=(i==3?.50:i==2?.52:.54)+.12*th+.20*(ov-.35)+.08*b.x;
  float sh=i<2?shD:shT;vec3 tone=u_scatter*mix(.84,1.05,float(i)/3.)*(1.+b.y*.12+(ov-.4)*.20+rim*.13+(vn(q*5.)-.5)*.10+smoothstep(.10,.32,-s)*.08);vec3 bc=tone*mix(Ls,Ll,sh);
  float w=al*clamp(op,0.,.88)*l2;col=mix(col,bc,w);bubA=mix(bubA,bc,w);bubW=1.-(1.-bubW)*(1.-w);}
 // 浅表层簇状亮白微泡 + 热胀冷缩细裂纹（冰内白面，带一条折射暗边）
 float sk=fi.g*l2*smoothstep(.0,.5,ed)*.88;vec3 snowI=vec3(.90,.93,.97)*mix(Ls*.92,Ll*.95,shT);col=mix(col,snowI,sk);bubW=max(bubW,sk*.9);
 float ck=fi.r*.4,cw=max(fwidth(ck),.004),crk=(1.-smoothstep(.004,.004+cw*1.15,ck))*smoothstep(.20,.6,ed)*(.35+.65*vn(p*.7+3.));float wing=smoothstep(.16,.0,ck)*.16*smoothstep(.45,.7,vn(p*1.3));col=mix(col,snowI,(crk*.42+wing)*l2);
 float hz=(.04+.24*smoothstep(1.8,.1,ed))*l2;col=mix(col,u_scatter*mix(Ls,Ll,shT)*.92,hz*(1.-bubW*.5));
 // ---- Layer 3：平面反射 × 菲涅尔 ×（1 - max(霜, 刻痕)），冻泡面更哑
 float cover=max(max(frost,dust*.7),scratch*.8)*l4;
 float f0=clamp(u_f0+zn.b*u_f0b*(1.-bubW)+fld.a*.05,0.,.9),F=f0+(1.-f0)*pow(1.-cosT,5.);float R=F*(1.-cover)*(1.-mix(.36,.34,u_warm)*bubW)*l3;
 vec4 rp=uRM*vec4(vW.x+wob.x*20.,0.,vW.z+wob.y*26.,1.);vec2 ru=rp.xy/rp.w;float rough=.15+1.1*bubW+cover*4.;
 vec3 refl=textureLod(tRefl,ru,rough).rgb;
 col=mix(col,refl,R);
 // ---- Layer 4：霜 / 细雪痕 / 刻痕是最外层漫散射体。阴影里只降明度、保持消色差冷白（绝不再乘高饱和影色）
 vec3 lit=mix(Ll,vec3(1.,.97,.98)*max(Ll.r,max(Ll.g,Ll.b)),.50)*.98,cold=mix(vec3(.955,.985,1.035),vec3(1.0,.962,1.05),u_warm)*dot(Ls,LW);
 col=mix(col,vec3(.88,.91,.96)*mix(Ls*.98,Ll*.92,shT),frost*.80*l4);
 col=mix(col,vec3(.90,.92,.97)*mix(Ls*.96,Ll*.92,shT),dust*.62*l4);
 float inSh=1.-smoothstep(.15,.75,shT),kill=smoothstep(.03,.13,sc.r+sc.g*.5)*l4;col=mix(col,mix(vec3(.975,.992,1.02),vec3(1.01,.965,1.055),u_warm)*dot(col,LW),kill*.97*inSh);
 vec3 white=mix(cold,lit,shT);
 col=mix(col,white*.96,pow_*.42*l4);col=mix(col,white,line*l4);col=mix(col,white*1.05,chip*.92*l4);
 // 湿冰暗缘（浅滩处没有），深岸接触暗部
 float wetE=smoothstep(.30,.02,ed)*(1.-shoal);col*=mix(1.,.50,wetE*(1.-frost*.35));
 col+=vec3(.75,.8,.9)*lamps(vec3(p.x,0.,p.y),vec3(0,1,0))*(.10+.35*max(cover,bubW*.6));
 if(uAov==1)col=sub;else if(uAov==2)col=bubA;else if(uAov==3)col=refl*F*(1.-max(frost,scratch));else if(uAov==4)col=vec3(max(line,frost*.35),max(max(pow_,chip),frost*.35),line);
else if(uAov==5)col=vec3(bubW,2.,shT);else if(uAov==6)col=vec3(max(line,chip),2.,shT);
 gl_FragColor=vec4(col,1.);}` })
  const mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false; mesh.layers.set(5); mesh.name = 'ice'; return { mesh, uniforms }
}
// 平面反射：镜像相机（y=0），0.5×DPR，带 mip 供粗糙度取样；layer 2 只在这里可见（天空 + 候鸟）
export class Mirror {
  constructor(renderer, scene, samples = 4) {
    this.r = renderer; this.scene = scene; this.cam = new THREE.PerspectiveCamera(); this.cam.layers.set(0); this.cam.layers.enable(2)
    this.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, samples }); this.b = new THREE.Matrix4().set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1)
    // 天空用反射光线方向着色（远机位下仍有渐变），穹顶跟随相机
    const dome = new THREE.Mesh(new THREE.SphereGeometry(140, 24, 12), new THREE.ShaderMaterial({ uniforms: U, side: THREE.BackSide, depthWrite: false, vertexShader: 'varying vec3 d;varying vec3 w;void main(){w=position+cameraPosition;d=position;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}', fragmentShader: `${LOOK_GLSL}varying vec3 d,w;void main(){gl_FragColor=vec4(skyAt(cameraPosition,normalize(d)),1.);}` })); dome.layers.set(2); dome.frustumCulled = false; dome.renderOrder = -10; scene.add(dome); this.dome = dome
  }
  size(w, h) { this.rt.setSize(Math.max(2, w >> 1), Math.max(2, h >> 1)) }
  render(cam, out) {
    const c = this.cam, e = cam.position, d = new THREE.Vector3(); cam.getWorldDirection(d); const u = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion)
    c.position.set(e.x, -e.y, e.z); const f = new THREE.Vector3(e.x + d.x, -(e.y + d.y), e.z + d.z); c.up.set(u.x, -u.y, u.z); c.lookAt(f); c.near = cam.near; c.far = 220; c.projectionMatrix.copy(cam.projectionMatrix); c.projectionMatrixInverse.copy(cam.projectionMatrixInverse); c.updateMatrixWorld()
    out.value.multiplyMatrices(this.b, c.projectionMatrix).multiply(c.matrixWorldInverse)
    const r = this.r, o = r.getRenderTarget(); U.uClip.value = 1; r.setRenderTarget(this.rt); r.clear(); r.render(this.scene, c); r.setRenderTarget(o); U.uClip.value = 0
  }
}
