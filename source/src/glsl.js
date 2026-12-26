// 共享 GLSL：哈希 / 值噪声 / 平滑并 / 云朵冰斑距离场
export const HASH = /* glsl */`
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
vec4 h42(vec2 p){vec4 q=fract(vec4(p.xyxy)*vec4(.1031,.1030,.0973,.1099));q+=dot(q,q.wzxy+33.33);return fract((q.xxyz+q.yzzw)*q.zywx);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<4;i++){s+=a*vn(p);p=m*p;a*=.5;}return s;}
`
export const BLOB = /* glsl */`
float sminP(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float pvn(vec2 p,float per){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(mod(i,per)),h21(mod(i+vec2(1,0),per)),f.x),mix(h21(mod(i+vec2(0,1),per)),h21(mod(i+vec2(1,1),per)),f.x),f.y);}
float pvn2(vec2 p,vec2 per){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(mod(i,per)),h21(mod(i+vec2(1,0),per)),f.x),mix(h21(mod(i+vec2(0,1),per)),h21(mod(i+vec2(1,1),per)),f.x),f.y);}
// 周期域扭曲：把正圆推成不规则云朵
vec2 warp(vec2 p,float P){vec2 a=vec2(pvn(p*.5+7.,P*.5),pvn(p*.5+23.,P*.5))-.5,b=vec2(pvn(p*1.25+3.,P*1.25),pvn(p*1.25+51.,P*1.25))-.5,c=vec2(pvn(p*4.,P*4.),pvn(p*4.+17.,P*4.))-.5;return a*.95+b*.50+c*.085;}
float blobs(vec2 p,float cell,vec2 rad,float k,float dens,float seed,float per){
  vec2 q=p/cell,i=floor(q),f=q-i;float d=cell;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),id=mod(i+g,per);vec4 r=h42(id+seed*17.31);if(r.z>dens)continue;
    vec2 e=(g+.14+.72*r.xy-f)*cell;float an=r.w*6.2832,ec=1.+.42*(r.x-.5);e=mat2(cos(an),-sin(an),sin(an),cos(an))*e;e.x*=ec;
    d=sminP(d,length(e)-mix(rad.x,rad.y,r.w*r.w*.6+r.w*.4),k);}return d;}
// 4 个冰内切片（深 -> 浅），返回有符号距离（米，<0 在气泡内）。半径 6cm ~ 2.4m
// 小泡只在低频团簇里成群出现，不再均匀撒点
float cl(vec2 p,float P,float s,float a){return a*smoothstep(.62,.36,pvn(p*.5+s,P*.5)*.65+pvn(p*1.25+s,P*1.25)*.35);}
float slice(int n,vec2 p,float P){
  if(n==0)return sminP(blobs(p,16./3.,vec2(.9,2.4),1.5,.62,3.,P*3./16.),blobs(p+.7,2.,vec2(.24,.80),.7,.56,11.,P/2.)+cl(p,P,3.,.45),.45);
  if(n==1)return sminP(blobs(p+2.1,4.,vec2(.6,1.75),1.1,.56,5.,P/4.),blobs(p+.3,4./3.,vec2(.13,.46),.4,.56,13.,P*.75)+cl(p,P,9.,.42),.28);
  if(n==2)return sminP(blobs(p+1.3,8./3.,vec2(.34,1.10),.7,.50,7.,P*.375),blobs(p+.4,.8,vec2(.06,.25),.2,.62,17.,P*1.25)+cl(p,P,15.,.30),.12);
  return min(blobs(p,1.6,vec2(.12,.52),.30,.44,9.,P*.625)+cl(p,P,21.,.40),blobs(p+.2,.5,vec2(.03,.11),.04,.62,19.,P*2.)+cl(p,P,27.,.14));}
// 叠压：每个圆单独计层，内部留下一圈圈深浅（帧01/02 的透明圆片互叠）
float stack(vec2 p,float P){float s=0.;for(int L=0;L<3;L++){float cell=L==0?4.:L==1?2.:1.,per=P/cell;vec2 q=p/cell,i=floor(q),f=q-i;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),id=mod(i+g,per);vec4 r=h42(id+float(L)*41.7+2.);if(r.z>.62)continue;vec2 e=(g+.1+.8*r.xy-f)*cell;float d=length(e)-cell*mix(.14,.52,r.w);s+=(L==0?.30:L==1?.24:.18)*(smoothstep(.03,-.03,d)+.55*smoothstep(.055,.0,abs(d+.035)));}}return clamp(s,0.,1.);}
// 热裂纹：稀疏 Voronoi 边界距离
float crack(vec2 p,float cell,float P,float seed){float per=P/cell;vec2 q=p/cell,i=floor(q),f=q-i,mr;float md=9.;vec2 mg;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);vec2 r=g+.1+.8*h22(mod(i+g,per)+seed)-f;float d=dot(r,r);if(d<md){md=d;mr=r;mg=g;}}md=9.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 g=mg+vec2(x,y);vec2 r=g+.1+.8*h22(mod(i+g,per)+seed)-f;if(dot(mr-r,mr-r)>1e-5)md=min(md,dot(.5*(mr+r),normalize(r-mr)));}return md*cell;}
float specks(vec2 p,float cell,float P,float dens,float seed){vec2 q=p/cell,i=floor(q),f=q-i;float s=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);vec4 r=h42(mod(i+g,P/cell)+seed*7.7);if(r.z>dens)continue;float R=mix(.013,.034,r.w*r.w)*(cell>.3?1.5:1.);s=max(s,smoothstep(R+.010,R-.008,length((g+.15+.7*r.xy-f)*cell))*(.55+.45*r.w));}return s;}
`
