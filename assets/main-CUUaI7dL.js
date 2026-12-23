import{_ as jf}from"./preload-helper-PPVm8Dsz.js";const Wl="188",ed=0,Oc=1,td=2,ma=1,nd=2,tr=3,gi=0,an=1,Ut=2,Ss=0,rr=1,zc=2,Bc=3,kc=4,Yo=5,Zi=100,id=101,sd=102,rd=103,Ru=104,Cu=200,Ko=201,Lu=202,ad=203,Pu=204,Nu=205,od=206,ld=207,cd=208,hd=209,ud=210,fd=211,dd=212,pd=213,md=214,Zo=0,$o=1,Jo=2,fr=3,Qo=4,jo=5,el=6,tl=7,Iu=0,gd=1,xd=2,pi=0,Du=1,Uu=2,Fu=3,Ou=4,zu=5,Bu=6,ku=7,Vc="attached",vd="detached",Vu=300,Di=301,ts=302,ga=303,xa=304,Tn=1e3,Jn=1001,Ra=1002,Rt=1003,va=1004,nl=1005,Ct=1006,Hu=1007,wn=1008,hn=1009,Gu=1010,Wu=1011,dr=1012,Xl=1013,Bn=1014,Qt=1015,qt=1016,ql=1017,Yl=1018,ws=1020,Xu=35902,qu=35899,Yu=1021,Ku=1022,xn=1023,xi=1026,ui=1027,Wa=1028,Kl=1029,vi=1030,Zl=1031,$l=1033,_a=33776,Ma=33777,ya=33778,Sa=33779,il=35840,sl=35841,rl=35842,al=35843,ol=36196,ll=37492,cl=37496,hl=37488,ul=37489,Ca=37490,fl=37491,dl=37808,pl=37809,ml=37810,gl=37811,xl=37812,vl=37813,_l=37814,Ml=37815,yl=37816,Sl=37817,bl=37818,Tl=37819,wl=37820,El=37821,Al=36492,Rl=36494,Cl=36495,Ll=36283,Pl=36284,La=36285,Nl=36286,pr=2300,mr=2301,ja=2302,Hc=2303,Gc=2400,Wc=2401,Xc=2402,_d=2500,Md=0,Zu=1,Il=2,yd=3200,Dl=0,Sd=1,Pi="",Yt="srgb",un="srgb-linear",Pa="linear",Mt="srgb",eo=7680,bd=519,Td=512,wd=513,Ed=514,Jl=515,Ad=516,Rd=517,$u=518,Ju=519,Qu=35044,Ui=35048,qc="300 es",Un=2e3,gr=2001;function Cd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ld(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function xr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Pd(){const s=xr("canvas");return s.style.display="block",s}const Yc={};function Na(...s){const e="THREE."+s.shift();console.log(e,...s)}function ju(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ge(...s){s=ju(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function tt(...s){s=ju(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Fn(...s){const e=s.join(" ");e in Yc||(Yc[e]=!0,Ge(...s))}function Nd(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Id={[Zo]:Zo,[Jo]:el,[Qo]:Qo,[fr]:jo,[$o]:$o,[el]:Jo,[tl]:tl,[jo]:fr};class is{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const $t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Kc=1234567;const ar=Math.PI/180,Es=180/Math.PI;function kn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[s&255]+$t[s>>8&255]+$t[s>>16&255]+$t[s>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function at(s,e,t){return Math.max(e,Math.min(t,s))}function Ql(s,e){return(s%e+e)%e}function Dd(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Ud(s,e,t){return s!==e?(t-s)/(e-s):0}function or(s,e,t){return(1-t)*s+t*e}function Fd(s,e,t,n){return or(s,e,1-Math.exp(-t*n))}function Od(s,e=1){return e-Math.abs(Ql(s,e*2)-e)}function zd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Bd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function kd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Vd(s,e){return s+Math.random()*(e-s)}function Hd(s){return s*(.5-Math.random())}function Gd(s){s!==void 0&&(Kc=s);let e=Kc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wd(s){return s*ar}function Xd(s){return s*Es}function qd(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Yd(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Ia(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Kd(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*d,o*h,o*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Xa(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jl(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;const t=Xa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function ec(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;const t=Xa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const ei={DEG2RAD:ar,RAD2DEG:Es,generateUUID:kn,clamp:at,euclideanModulo:Ql,mapLinear:Dd,inverseLerp:Ud,lerp:or,damp:Fd,pingpong:Od,smoothstep:zd,smootherstep:Bd,randInt:kd,randFloat:Vd,randFloatSpread:Hd,seededRandom:Gd,degToRad:Wd,radToDeg:Xd,isPowerOfTwo:qd,ceilPowerOfTwo:Yd,floorPowerOfTwo:Ia,setQuaternionFromProperEuler:Kd,normalize:ec,denormalize:jl};class Ie{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class on{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(u!==v||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*v;m<0&&(f=-f,d=-d,p=-p,v=-v,m=-m);let x=1-o;if(m<.9995){const y=Math.acos(m),T=Math.sin(y);x=Math.sin(x*y)/T,o=Math.sin(o*y)/T,l=l*x+f*o,c=c*x+d*o,h=h*x+p*o,u=u*x+v*o}else{l=l*x+f*o,c=c*x+d*o,h=h*x+p*o,u=u*x+v*o;const y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-o*d,e[t+2]=c*p+h*d+o*f-l*u,e[t+3]=h*p-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return to.copy(this).projectOnVector(e),this.sub(to)}reflect(e){return this.sub(to.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const to=new k,Zc=new on;class st{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=i[0],m=i[3],x=i[6],y=i[1],T=i[4],M=i[7],w=i[2],S=i[5],g=i[8];return r[0]=a*v+o*y+l*w,r[3]=a*m+o*T+l*S,r[6]=a*x+o*M+l*g,r[1]=c*v+h*y+u*w,r[4]=c*m+h*T+u*S,r[7]=c*x+h*M+u*g,r[2]=f*v+d*y+p*w,r[5]=f*m+d*T+p*S,r[8]=f*x+d*M+p*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=t*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(o*n-i*a)*v,e[3]=f*v,e[4]=(h*t-i*l)*v,e[5]=(i*r-o*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Fn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(no.makeScale(e,t)),this}rotate(e){return Fn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(no.makeRotation(-e)),this}translate(e,t){return Fn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(no.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const no=new st,$c=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jc=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zd(){const s={enabled:!0,workingColorSpace:un,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Mt&&(i.r=mi(i.r),i.g=mi(i.g),i.b=mi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(i.r=bs(i.r),i.g=bs(i.g),i.b=bs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Pi?Pa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[un]:{primaries:e,whitePoint:n,transfer:Pa,toXYZ:$c,fromXYZ:Jc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:$c,fromXYZ:Jc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),s}const ft=Zd();function mi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function bs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ss;class $d{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ss===void 0&&(ss=xr("canvas")),ss.width=e.width,ss.height=e.height;const i=ss.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ss}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=xr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mi(t[n]/255)*255):t[n]=mi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Jd=0;class tc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=kn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(io(i[a].image)):r.push(io(i[a]))}else r=io(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function io(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?$d.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}let Qd=0;const so=new k;class Xt extends is{constructor(e=Xt.DEFAULT_IMAGE,t=Xt.DEFAULT_MAPPING,n=Jn,i=Jn,r=Ct,a=wn,o=xn,l=hn,c=Xt.DEFAULT_ANISOTROPY,h=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=kn(),this.name="",this.source=new tc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(so).x}get height(){return this.source.getSize(so).y}get depth(){return this.source.getSize(so).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tn:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case Ra:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tn:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case Ra:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=Vu;Xt.DEFAULT_ANISOTROPY=1;class mt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=at(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],v=l[2],m=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,M=(d+1)/2,w=(x+1)/2,S=(h+f)/4,g=(u+v)/4,_=(p+m)/4;return T>M&&T>w?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=S/n,r=g/n):M>w?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=S/i,r=_/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=g/r,i=_/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jd extends is{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Xt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new tc(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nt extends jd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class nc extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ep extends Nt{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new nc(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}}class tp extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class qe{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,l,c,h,u,f,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,f,d,p,v,m)}set(e,t,n,i,r,a,o,l,c,h,u,f,d,p,v,m){const x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=f,x[3]=d,x[7]=p,x[11]=v,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/rs.setFromMatrixColumn(e,0).length(),r=1/rs.setFromMatrixColumn(e,1).length(),a=1/rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=a*h,d=a*u,p=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*h,d=l*u,p=c*h,v=c*u;t[0]=f+v*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*h,d=l*u,p=c*h,v=c*u;t[0]=f-v*o,t[4]=-a*u,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*h,d=a*u,p=o*h,v=o*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=p*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-v*u}else if(e.order==="XZY"){const f=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=a*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(np,e,ip)}lookAt(e,t,n){const i=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Si.crossVectors(n,fn),Si.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Si.crossVectors(n,fn)),Si.normalize(),Cr.crossVectors(fn,Si),i[0]=Si.x,i[4]=Cr.x,i[8]=fn.x,i[1]=Si.y,i[5]=Cr.y,i[9]=fn.y,i[2]=Si.z,i[6]=Cr.z,i[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],m=n[10],x=n[14],y=n[3],T=n[7],M=n[11],w=n[15],S=i[0],g=i[4],_=i[8],R=i[12],A=i[1],D=i[5],F=i[9],z=i[13],W=i[2],V=i[6],X=i[10],G=i[14],J=i[3],ee=i[7],oe=i[11],be=i[15];return r[0]=a*S+o*A+l*W+c*J,r[4]=a*g+o*D+l*V+c*ee,r[8]=a*_+o*F+l*X+c*oe,r[12]=a*R+o*z+l*G+c*be,r[1]=h*S+u*A+f*W+d*J,r[5]=h*g+u*D+f*V+d*ee,r[9]=h*_+u*F+f*X+d*oe,r[13]=h*R+u*z+f*G+d*be,r[2]=p*S+v*A+m*W+x*J,r[6]=p*g+v*D+m*V+x*ee,r[10]=p*_+v*F+m*X+x*oe,r[14]=p*R+v*z+m*G+x*be,r[3]=y*S+T*A+M*W+w*J,r[7]=y*g+T*D+M*V+w*ee,r[11]=y*_+T*F+M*X+w*oe,r[15]=y*R+T*z+M*G+w*be,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],v=e[7],m=e[11],x=e[15],y=l*d-c*f,T=o*d-c*u,M=o*f-l*u,w=a*d-c*h,S=a*f-l*h,g=a*u-o*h;return t*(v*y-m*T+x*M)-n*(p*y-m*w+x*S)+i*(p*T-v*w+x*g)-r*(p*M-v*S+m*g)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],v=e[13],m=e[14],x=e[15],y=t*o-n*a,T=t*l-i*a,M=t*c-r*a,w=n*l-i*o,S=n*c-r*o,g=i*c-r*l,_=h*v-u*p,R=h*m-f*p,A=h*x-d*p,D=u*m-f*v,F=u*x-d*v,z=f*x-d*m,W=y*z-T*F+M*D+w*A-S*R+g*_;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/W;return e[0]=(o*z-l*F+c*D)*V,e[1]=(i*F-n*z-r*D)*V,e[2]=(v*g-m*S+x*w)*V,e[3]=(f*S-u*g-d*w)*V,e[4]=(l*A-a*z-c*R)*V,e[5]=(t*z-i*A+r*R)*V,e[6]=(m*M-p*g-x*T)*V,e[7]=(h*g-f*M+d*T)*V,e[8]=(a*F-o*A+c*_)*V,e[9]=(n*A-t*F-r*_)*V,e[10]=(p*S-v*M+x*y)*V,e[11]=(u*M-h*S-d*y)*V,e[12]=(o*R-a*D-l*_)*V,e[13]=(t*D-n*R+i*_)*V,e[14]=(v*T-p*w-m*y)*V,e[15]=(h*w-u*T+f*y)*V,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,v=a*h,m=a*u,x=o*u,y=l*c,T=l*h,M=l*u,w=n.x,S=n.y,g=n.z;return i[0]=(1-(v+x))*w,i[1]=(d+M)*w,i[2]=(p-T)*w,i[3]=0,i[4]=(d-M)*S,i[5]=(1-(f+x))*S,i[6]=(m+y)*S,i[7]=0,i[8]=(p+T)*g,i[9]=(m-y)*g,i[10]=(1-(f+v))*g,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=rs.set(i[0],i[1],i[2]).length();const o=rs.set(i[4],i[5],i[6]).length(),l=rs.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Rn.copy(this);const c=1/a,h=1/o,u=1/l;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,t.setFromRotationMatrix(Rn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=Un,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i);let p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Un)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===gr)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Un,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i);let p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Un)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===gr)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const rs=new k,Rn=new qe,np=new k(0,0,0),ip=new k(1,1,1),Si=new k,Cr=new k,fn=new k,Qc=new qe,jc=new on;class ti{constructor(e=0,t=0,n=0,i=ti.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jc.setFromEuler(this),this.setFromQuaternion(jc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ti.DEFAULT_ORDER="XYZ";class ef{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let sp=0;const eh=new k,as=new on,si=new qe,Lr=new k,Vs=new k,rp=new k,ap=new on,th=new k(1,0,0),nh=new k(0,1,0),ih=new k(0,0,1),sh={type:"added"},op={type:"removed"},os={type:"childadded",child:null},ro={type:"childremoved",child:null};let ao=!0,oo=!0;class Vt extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Vt.DEFAULT_UP.clone();const e=new k,t=new ti,n=new on,i=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qe},normalMatrix:{value:new st}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=ao,this.matrixWorldAutoUpdate=oo,this.matrixWorldNeedsUpdate=!1,this.layers=new ef,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.multiply(as),this}rotateOnWorldAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.premultiply(as),this}rotateX(e){return this.rotateOnAxis(th,e)}rotateY(e){return this.rotateOnAxis(nh,e)}rotateZ(e){return this.rotateOnAxis(ih,e)}translateOnAxis(e,t){return eh.copy(e).applyQuaternion(this.quaternion),this.position.add(eh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(th,e)}translateY(e){return this.translateOnAxis(nh,e)}translateZ(e){return this.translateOnAxis(ih,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lr.copy(e):Lr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(Vs,Lr,this.up):si.lookAt(Lr,Vs,this.up),this.quaternion.setFromRotationMatrix(si),i&&(si.extractRotation(i.matrixWorld),as.setFromRotationMatrix(si),this.quaternion.premultiply(as.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sh),os.child=e,this.dispatchEvent(os),os.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(op),ro.child=e,this.dispatchEvent(ro),ro.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sh),os.child=e,this.dispatchEvent(os),os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,e,rp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,ap,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ao}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ao=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oo=e}}Vt.DEFAULT_UP=new k(0,1,0);class Qn extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lp={type:"move"};class lo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),x=this._getHandJoint(c,v);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Qn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},Vi={h:0,s:0,l:0};function co(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class nt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ft.workingColorSpace){if(e=Ql(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=co(a,r,e+1/3),this.g=co(a,r,e),this.b=co(a,r,e-1/3)}return ft.colorSpaceToWorking(this,i),this}setStyle(e,t=Yt){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){const n=tf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=bs(e.r),this.g=bs(e.g),this.b=bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return ft.workingToColorSpace(Jt.copy(this),e),Math.round(at(Jt.r*255,0,255))*65536+Math.round(at(Jt.g*255,0,255))*256+Math.round(at(Jt.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(Jt.copy(this),t);const n=Jt.r,i=Jt.g,r=Jt.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=Yt){ft.workingToColorSpace(Jt.copy(this),e);const t=Jt.r,n=Jt.g,i=Jt.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Cn),this.setHSL(Cn.h+e,Cn.s+t,Cn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Cn),e.getHSL(Vi),Cn.s===0&&(Cn.h=Vi.h),Vi.s===0&&(Vi.h=Cn.h);const n=or(Cn.h,Vi.h,t),i=or(Cn.s,Vi.s,t),r=or(Cn.l,Vi.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Jt=new nt;nt.NAMES=tf;class ic extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ln=new k,ri=new k,ho=new k,ai=new k,ls=new k,cs=new k,rh=new k,uo=new k,fo=new k,po=new k,mo=new mt,go=new mt,xo=new mt;class Ni{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ln.subVectors(e,t),i.cross(Ln);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Ln.subVectors(i,t),ri.subVectors(n,t),ho.subVectors(e,t);const a=Ln.dot(Ln),o=Ln.dot(ri),l=Ln.dot(ho),c=ri.dot(ri),h=ri.dot(ho),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ai.x),l.addScaledVector(a,ai.y),l.addScaledVector(o,ai.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return mo.setScalar(0),go.setScalar(0),xo.setScalar(0),mo.fromBufferAttribute(e,t),go.fromBufferAttribute(e,n),xo.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(mo,r.x),a.addScaledVector(go,r.y),a.addScaledVector(xo,r.z),a}static isFrontFacing(e,t,n,i){return Ln.subVectors(n,t),ri.subVectors(e,t),Ln.cross(ri).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Ln.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ni.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ni.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Ni.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Ni.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ni.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;ls.subVectors(i,n),cs.subVectors(r,n),uo.subVectors(e,n);const l=ls.dot(uo),c=cs.dot(uo);if(l<=0&&c<=0)return t.copy(n);fo.subVectors(e,i);const h=ls.dot(fo),u=cs.dot(fo);if(h>=0&&u<=h)return t.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(ls,a);po.subVectors(e,r);const d=ls.dot(po),p=cs.dot(po);if(p>=0&&d<=p)return t.copy(r);const v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(cs,o);const m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return rh.subVectors(r,i),o=(u-h)/(u-h+(d-p)),t.copy(i).addScaledVector(rh,o);const x=1/(m+v+f);return a=v*x,o=f*x,t.copy(n).addScaledVector(ls,a).addScaledVector(cs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Mi{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pn):Pn.fromBufferAttribute(r,a),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pr.copy(n.boundingBox)),Pr.applyMatrix4(e.matrixWorld),this.union(Pr)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Hs),Nr.subVectors(this.max,Hs),hs.subVectors(e.a,Hs),us.subVectors(e.b,Hs),fs.subVectors(e.c,Hs),!vo(cp,hs,us,fs,Nr)))return!1;bi.subVectors(us,hs),Ti.subVectors(fs,us),Hi.subVectors(hs,fs);let t=[0,-bi.z,bi.y,0,-Ti.z,Ti.y,0,-Hi.z,Hi.y,bi.z,0,-bi.x,Ti.z,0,-Ti.x,Hi.z,0,-Hi.x,-bi.y,bi.x,0,-Ti.y,Ti.x,0,-Hi.y,Hi.x,0];return vo(t,hs,us,fs,Nr)?(Ir.crossVectors(bi,Ti),t=[Ir.x,Ir.y,Ir.z],vo(t,hs,us,fs,Nr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const oi=[new k,new k,new k,new k,new k,new k,new k,new k],Pn=new k,Pr=new Mi,hs=new k,us=new k,fs=new k,bi=new k,Ti=new k,Hi=new k,Hs=new k,Nr=new k,Ir=new k,Gi=new k,cp=[1,0,0,0,1,0,0,0,1];function vo(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Gi.fromArray(s,r);const o=i.x*Math.abs(Gi.x)+i.y*Math.abs(Gi.y)+i.z*Math.abs(Gi.z),l=e.dot(Gi),c=t.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const zt=new k,Dr=new Ie;let hp=0;class Bt extends is{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qu,this.updateRanges=[],this.gpuType=Qt,this.version=0,this._normalizationScale=e!==void 0?Xa(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Dr.fromBufferAttribute(this,t),Dr.applyMatrix3(e),this.setXY(t,Dr.x,Dr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jl(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ec(e,this.array)}}class nf extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class sf extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ze extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const up=new Mi,Gs=new k,_o=new k;class ni{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):up.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gs.subVectors(e,this.center);const t=Gs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Gs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_o.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gs.copy(e.center).add(_o)),this.expandByPoint(Gs.copy(e.center).sub(_o))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let fp=0;const vn=new qe,Mo=new Vt,ds=new k,dn=new Mi,Ws=new Mi,Wn=new k,Ur=new k,Fr=new k;class vt extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cd(e)?sf:nf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return Mo.lookAt(e),Mo.updateMatrix(),this.applyMatrix4(Mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ze(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ur.addVectors(this.boundingBox.min,dn.min),Fr.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Ur),this.boundingBox.expandByPoint(Fr)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ws.setFromBufferAttribute(o),this.morphTargetsRelative?(Ur.addVectors(dn.min,Ws.min),Fr.addVectors(dn.max,Ws.max),dn.expandByPoint(Ur),dn.expandByPoint(Fr)):(dn.expandByPoint(Ws.min),dn.expandByPoint(Ws.max))}dn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Wn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Wn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Wn.fromBufferAttribute(o,c),l&&(ds.fromBufferAttribute(e,c),Wn.add(ds)),i=Math.max(i,n.distanceToSquared(Wn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new k,l[R]=new k;const h=new k,u=new k,f=new k,d=new Ie,p=new Ie,v=new Ie,m=new k,x=new k;function y(R,A,D){c[R]=c[A]=c[D]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,D),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),v.fromBufferAttribute(r,D),u.sub(h),f.sub(h),p.sub(d),v.sub(d);const F=1/(p.x*v.y-v.x*p.y);isFinite(F)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(F),x.copy(f).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(F),o[R].add(m),o[A].add(m),o[D].add(m),l[R].add(x),l[A].add(x),l[D].add(x))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let R=0,A=T.length;R<A;++R){const D=T[R],F=D.start,z=D.count;for(let W=F,V=Math.min(e.count,F+z);W<V;W+=3)y(e.getX(W+0),e.getX(W+1),e.getX(W+2))}const M=new k,w=new k,S=new k,g=new k;function _(R){S.fromBufferAttribute(i,R),g.copy(S);const A=o[R];M.copy(A),M.sub(S.multiplyScalar(S.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),w.crossVectors(g,A);const F=w.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,F)}for(let R=0,A=n.count;R<A;++R)c[R]&&_(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,u=new k;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wn.fromBufferAttribute(e,t),Wn.normalize(),e.setXYZ(t,Wn.x,Wn.y,Wn.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let x=0;x<h;x++)f[p++]=c[d++]}return new Bt(f,h,u)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new vt,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class dp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qu,this.updateRanges=[],this.version=0,this.uuid=kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ah(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ah(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function ah(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=kn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const tn=new k;class sc{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Xa(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new sc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jl(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ec(e,this.data.array)}}const yo=new k,pp=new k,mp=new st;class Ci{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=yo.subVectors(n,t).cross(pp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(yo),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||mp.getNormalMatrix(e),i=this.coplanarPoint(yo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let gp=0;class jn extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=kn(),this.name="",this.type="Material",this.blending=rr,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pu,this.blendDst=Nu,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ci().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ie().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const li=new k,So=new k,Or=new k,zr=new k;class qa{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){So.copy(e).add(t).multiplyScalar(.5),Or.copy(t).sub(e).normalize(),zr.copy(this.origin).sub(So);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Or),o=zr.dot(this.direction),l=-zr.dot(Or),c=zr.lengthSq(),h=Math.abs(1-a*a);let u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){const v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(So).addScaledVector(Or,f),d}intersectSphere(e,t){if(e.radius<0)return null;li.subVectors(e.center,this.origin);const n=li.dot(this.direction),i=li.dot(li)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,n,i,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,v=t.y-a.y,m=t.z-a.z,x=n.x-a.x,y=n.y-a.y,T=n.z-a.z,M=Math.abs(l),w=Math.abs(c),S=Math.abs(h);let g,_,R,A,D,F,z,W,V,X,G,J;if(M>=w&&M>=S?(R=l,F=u,V=p,J=x,l>=0?(g=c,_=h,A=f,D=d,z=v,W=m,X=y,G=T):(g=h,_=c,A=d,D=f,z=m,W=v,X=T,G=y)):w>=S?(R=c,F=f,V=v,J=y,c>=0?(g=h,_=l,A=d,D=u,z=m,W=p,X=T,G=x):(g=l,_=h,A=u,D=d,z=p,W=m,X=x,G=T)):(R=h,F=d,V=m,J=T,h>=0?(g=l,_=c,A=u,D=f,z=p,W=v,X=x,G=y):(g=c,_=l,A=f,D=u,z=v,W=p,X=y,G=x)),R===0)return null;const ee=g/R,oe=_/R,be=1/R,_e=A-ee*F,We=D-oe*F,ne=z-ee*V,K=W-oe*V,P=X-ee*J,I=G-oe*J,U=P*K-I*ne,N=_e*I-We*P,O=ne*We-K*_e;if(i){if(U<0||N<0||O<0)return null}else if((U<0||N<0||O<0)&&(U>0||N>0||O>0))return null;const L=U+N+O;if(L===0)return null;const j=be*(U*F+N*V+O*J);return(L>0?j<0:j>0)?null:this.at(j/L,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ji extends jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=Iu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const oh=new qe,Wi=new qa,Br=new ni,lh=new k,kr=new k,Vr=new k,Hr=new k,ch=new k,hh=new k,uh=new k,Gr=new Ie,Wr=new Ie,Xr=new Ie,bo=new mt,qr=new mt,fh=new k,Yr=new k;class Ft extends Vt{constructor(e=new vt,t=new ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){qr.setScalar(0);for(let c=0,h=a.length;c<h;c++){const u=l[c];u!==0&&(bo.fromBufferAttribute(a[c],t),o?qr.addScaledVector(bo,u):qr.addScaledVector(bo.sub(n),u))}n.add(qr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(r),Wi.copy(e.ray).recast(e.near),!(Br.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(Br,lh)===null||Wi.origin.distanceToSquared(lh)>(e.far-e.near)**2))&&(oh.copy(r).invert(),Wi.copy(e.ray).applyMatrix4(oh),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){const m=f[p],x=a[m.materialIndex],y=Math.max(m.start,d.start),T=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,w=T;M<w;M+=3){const S=o.getX(M),g=o.getX(M+1),_=o.getX(M+2);i=Kr(this,x,e,n,c,h,u,S,g,_),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,x=v;m<x;m+=3){const y=o.getX(m),T=o.getX(m+1),M=o.getX(m+2);i=Kr(this,a,e,n,c,h,u,y,T,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){const m=f[p],x=a[m.materialIndex],y=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,w=T;M<w;M+=3){const S=M,g=M+1,_=M+2;i=Kr(this,x,e,n,c,h,u,S,g,_),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,x=v;m<x;m+=3){const y=m,T=m+1,M=m+2;i=Kr(this,a,e,n,c,h,u,y,T,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function xp(s,e,t,n,i,r,a,o){let l;if(e.side===an?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===gi,o),l===null)return null;Yr.copy(o),Yr.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Yr);return c<t.near||c>t.far?null:{distance:c,point:Yr.clone(),object:s}}function Kr(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,kr),s.getVertexAttribute("position",l,Vr),s.getVertexAttribute("position",c,Hr);const h=xp(s,e,t,n,kr,Vr,Hr,fh);if(h){const u=new k;Ni.getBarycoord(fh,kr,Vr,Hr,u),i&&(s.getVertexAttribute("uv",o,Gr),s.getVertexAttribute("uv",l,Wr),s.getVertexAttribute("uv",c,Xr),h.uv=new Ie().addScaledVector(Gr,u.x).addScaledVector(Wr,u.y).addScaledVector(Xr,u.z)),r&&(s.getVertexAttribute("uv1",o,Gr),s.getVertexAttribute("uv1",l,Wr),s.getVertexAttribute("uv1",c,Xr),h.uv1=new Ie().addScaledVector(Gr,u.x).addScaledVector(Wr,u.y).addScaledVector(Xr,u.z)),a&&(s.getVertexAttribute("normal",o,ch),s.getVertexAttribute("normal",l,hh),s.getVertexAttribute("normal",c,uh),h.normal=new k().addScaledVector(ch,u.x).addScaledVector(hh,u.y).addScaledVector(uh,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new k,materialIndex:0};Ni.getNormal(kr,Vr,Hr,f.normal),h.face=f,h.barycoord=u}return h}const Xs=new mt,dh=new mt,ph=new mt,mh=new mt,qs=new mt,Zr=new k,To=new ni,gh=new qe,wo=new qa;class vp extends Ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vc,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Mi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zr),this.boundingBox.expandByPoint(Zr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ni),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zr),this.boundingSphere.expandByPoint(Zr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),To.copy(this.boundingSphere),To.applyMatrix4(i),e.ray.intersectsSphere(To)!==!1&&(gh.copy(i).invert(),wo.copy(e.ray).applyMatrix4(gh),!(this.boundingBox!==null&&wo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,wo)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(qs.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,qs),n.x=qs.x,n.y=qs.y,n.z=qs.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Vc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;dh.fromBufferAttribute(i.attributes.skinIndex,e),ph.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Xs.copy(t),t.set(0,0,0,0)):(Xs.set(t.x,t.y,t.z,1),t.set(0,0,0)),Xs.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=ph.getComponent(r);if(a!==0){const o=dh.getComponent(r);mh.copy(Xs).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(mh,a)}}return t.isVector4&&(t.w=Xs.w),t.applyMatrix4(this.bindMatrixInverse)}}class rf extends Vt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ya extends Xt{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Rt,h=Rt,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const xh=new qe,_p=new qe;class rc{constructor(e=[],t=[]){this.uuid=kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:_p;xh.multiplyMatrices(o,t[r]),xh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new rc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Ya(t,e,e,xn,Qt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Ge("Skeleton: No bone found with UUID:",r),a=new rf),this.bones.push(a),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class _i extends Bt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ps=new qe,vh=new qe,$r=[],_h=new Mi,Mp=new qe,Ys=new Ft,Ks=new ni;class es extends Ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _i(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Mp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ps),_h.copy(e.boundingBox).applyMatrix4(ps),this.boundingBox.union(_h)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ps),Ks.copy(e.boundingSphere).applyMatrix4(ps),this.boundingSphere.union(Ks)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),e.ray.intersectsSphere(Ks)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ps),vh.multiplyMatrices(n,ps),Ys.matrixWorld=vh,Ys.raycast(e,$r);for(let a=0,o=$r.length;a<o;a++){const l=$r[a];l.instanceId=r,l.object=this,t.push(l)}$r.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _i(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ya(new Float32Array(i*this.count),i,this.count,Wa,Qt));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Xi=new ni,yp=new Ie(.5,.5),Jr=new k;class vr{constructor(e=new Ci,t=new Ci,n=new Ci,i=new Ci,r=new Ci,a=new Ci){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Un,n=!1){const i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],v=r[9],m=r[10],x=r[11],y=r[12],T=r[13],M=r[14],w=r[15];if(i[0].setComponents(c-a,d-h,x-p,w-y).normalize(),i[1].setComponents(c+a,d+h,x+p,w+y).normalize(),i[2].setComponents(c+o,d+u,x+v,w+T).normalize(),i[3].setComponents(c-o,d-u,x-v,w-T).normalize(),n)i[4].setComponents(l,f,m,M).normalize(),i[5].setComponents(c-l,d-f,x-m,w-M).normalize();else if(i[4].setComponents(c-l,d-f,x-m,w-M).normalize(),t===Un)i[5].setComponents(c+l,d+f,x+m,w+M).normalize();else if(t===gr)i[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(e){Xi.center.set(0,0,0);const t=yp.distanceTo(e.center);return Xi.radius=.7071067811865476+t,Xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Jr.x=i.normal.x>0?e.max.x:e.min.x,Jr.y=i.normal.y>0?e.max.y:e.min.y,Jr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Mh=new qe;class ac{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const r=t[i];Mh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new vr),n[i].setFromProjectionMatrix(Mh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new vr),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new ac().copy(this)}}class af extends jn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Da=new k,Ua=new k,yh=new qe,Zs=new qa,Qr=new ni,Eo=new k,Sh=new k;class oc extends Vt{constructor(e=new vt,t=new af){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Da.fromBufferAttribute(t,i-1),Ua.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Da.distanceTo(Ua);e.setAttribute("lineDistance",new Ze(n,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(i),Qr.radius+=r,e.ray.intersectsSphere(Qr)===!1)return;yh.copy(i).invert(),Zs.copy(e.ray).applyMatrix4(yh);const o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=c){const x=h.getX(v),y=h.getX(v+1),T=jr(this,e,Zs,l,x,y,v);T&&t.push(T)}if(this.isLineLoop){const v=h.getX(p-1),m=h.getX(d),x=jr(this,e,Zs,l,v,m,p-1);x&&t.push(x)}}else{const d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=c){const x=jr(this,e,Zs,l,v,v+1,v);x&&t.push(x)}if(this.isLineLoop){const v=jr(this,e,Zs,l,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function jr(s,e,t,n,i,r,a){const o=s.geometry.attributes.position;if(Da.fromBufferAttribute(o,i),Ua.fromBufferAttribute(o,r),t.distanceSqToSegment(Da,Ua,Eo,Sh)>n)return;Eo.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Eo);if(!(c<e.near||c>e.far))return{distance:c,point:Sh.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const bh=new k,Th=new k;class Sp extends oc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)bh.fromBufferAttribute(t,i),Th.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+bh.distanceTo(Th);e.setAttribute("lineDistance",new Ze(n,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class bp extends oc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class of extends jn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const wh=new qe,Ul=new qa,ea=new ni,ta=new k;class lc extends Vt{constructor(e=new vt,t=new of){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(i),ea.radius+=r,e.ray.intersectsSphere(ea)===!1)return;wh.copy(i).invert(),Ul.copy(e.ray).applyMatrix4(wh);const o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,v=d;p<v;p++){const m=c.getX(p);ta.fromBufferAttribute(u,m),Eh(ta,m,l,i,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,v=d;p<v;p++)ta.fromBufferAttribute(u,p),Eh(ta,p,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Eh(s,e,t,n,i,r,a){const o=Ul.distanceSqToPoint(s);if(o<t){const l=new k;Ul.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class lf extends Xt{constructor(e=[],t=Di,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Fi extends Xt{constructor(e,t,n=Bn,i,r,a,o=Rt,l=Rt,c,h=xi,u=1){if(h!==xi&&h!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class cf extends Fi{constructor(e,t=Bn,n=Di,i,r,a=Rt,o=Rt,l,c=xi){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class hf extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Oi extends vt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(u,2));function p(v,m,x,y,T,M,w,S,g,_,R){const A=M/g,D=w/_,F=M/2,z=w/2,W=S/2,V=g+1,X=_+1;let G=0,J=0;const ee=new k;for(let oe=0;oe<X;oe++){const be=oe*D-z;for(let _e=0;_e<V;_e++){const We=_e*A-F;ee[v]=We*y,ee[m]=be*T,ee[x]=W,c.push(ee.x,ee.y,ee.z),ee[v]=0,ee[m]=0,ee[x]=S>0?1:-1,h.push(ee.x,ee.y,ee.z),u.push(_e/g),u.push(1-oe/_),G+=1}}for(let oe=0;oe<_;oe++)for(let be=0;be<g;be++){const _e=f+be+V*oe,We=f+be+V*(oe+1),ne=f+(be+1)+V*(oe+1),K=f+(be+1)+V*oe;l.push(_e,We,K),l.push(We,ne,K),J+=6}o.addGroup(d,J,R),d+=J,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Fa extends vt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new k,h=new Ie;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(o,3)),this.setAttribute("uv",new Ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fa(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class cc extends vt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const v=[],m=n/2;let x=0;y(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(f,3)),this.setAttribute("uv",new Ze(d,2));function y(){const M=new k,w=new k;let S=0;const g=(t-e)/n;for(let _=0;_<=r;_++){const R=[],A=_/r,D=A*(t-e)+e;for(let F=0;F<=i;F++){const z=F/i,W=z*l+o,V=Math.sin(W),X=Math.cos(W);w.x=D*V,w.y=-A*n+m,w.z=D*X,u.push(w.x,w.y,w.z),M.set(V,g,X).normalize(),f.push(M.x,M.y,M.z),d.push(z,1-A),R.push(p++)}v.push(R)}for(let _=0;_<i;_++)for(let R=0;R<r;R++){const A=v[R][_],D=v[R+1][_],F=v[R+1][_+1],z=v[R][_+1];(e>0||R!==0)&&(h.push(A,D,z),S+=3),(t>0||R!==r-1)&&(h.push(D,F,z),S+=3)}c.addGroup(x,S,0),x+=S}function T(M){const w=p,S=new Ie,g=new k;let _=0;const R=M===!0?e:t,A=M===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;const D=p;for(let F=0;F<=i;F++){const W=F/i*l+o,V=Math.cos(W),X=Math.sin(W);g.x=R*X,g.y=m*A,g.z=R*V,u.push(g.x,g.y,g.z),f.push(0,A,0),S.x=V*.5+.5,S.y=X*.5*A+.5,d.push(S.x,S.y),p++}for(let F=0;F<i;F++){const z=w+F,W=D+F;M===!0?h.push(W,W+1,z):h.push(W+1,W,z),_+=3}c.addGroup(x,_,M===!0?1:2),x+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class hc extends cc{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new hc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ii{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new Ie:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new k,i=[],r=[],a=[],o=new k,l=new qe;for(let d=0;d<=e;d++){const p=d/e;i[d]=this.getTangentAt(p,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(at(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(at(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class uc extends ii{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ie){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Tp extends uc{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function fc(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return s+e*r+t*a+n*o}}}const Ah=new k,Rh=new k,Ao=new fc,Ro=new fc,Co=new fc;class wp extends ii{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new k){const n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Rh.subVectors(i[0],i[1]).add(i[0]),c=Rh);const u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Ah.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ah),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Ao.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,v,m),Ro.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,v,m),Co.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(Ao.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ro.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Co.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Ao.calc(l),Ro.calc(l),Co.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new k().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ch(s,e,t,n,i){const r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function Ep(s,e){const t=1-s;return t*t*e}function Ap(s,e){return 2*(1-s)*s*e}function Rp(s,e){return s*s*e}function lr(s,e,t,n){return Ep(s,e)+Ap(s,t)+Rp(s,n)}function Cp(s,e){const t=1-s;return t*t*t*e}function Lp(s,e){const t=1-s;return 3*t*t*s*e}function Pp(s,e){return 3*(1-s)*s*s*e}function Np(s,e){return s*s*s*e}function cr(s,e,t,n,i){return Cp(s,e)+Lp(s,t)+Pp(s,n)+Np(s,i)}class uf extends ii{constructor(e=new Ie,t=new Ie,n=new Ie,i=new Ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ie){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(cr(e,i.x,r.x,a.x,o.x),cr(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ip extends ii{constructor(e=new k,t=new k,n=new k,i=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new k){const n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(cr(e,i.x,r.x,a.x,o.x),cr(e,i.y,r.y,a.y,o.y),cr(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ff extends ii{constructor(e=new Ie,t=new Ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ie){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dp extends ii{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class df extends ii{constructor(e=new Ie,t=new Ie,n=new Ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ie){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(lr(e,i.x,r.x,a.x),lr(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Up extends ii{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){const n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(lr(e,i.x,r.x,a.x),lr(e,i.y,r.y,a.y),lr(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pf extends ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ie){const n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Ch(o,l.x,c.x,h.x,u.x),Ch(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new Ie().fromArray(i))}return this}}var Lh=Object.freeze({__proto__:null,ArcCurve:Tp,CatmullRomCurve3:wp,CubicBezierCurve:uf,CubicBezierCurve3:Ip,EllipseCurve:uc,LineCurve:ff,LineCurve3:Dp,QuadraticBezierCurve:df,QuadraticBezierCurve3:Up,SplineCurve:pf});class Fp extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lh[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Lh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Ph extends Fp{constructor(e){super(),this.type="Path",this.currentPoint=new Ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new ff(this.currentPoint.clone(),new Ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new df(this.currentPoint.clone(),new Ie(e,t),new Ie(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){const o=new uf(this.currentPoint.clone(),new Ie(e,t),new Ie(n,i),new Ie(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new pf(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){const c=new uc(e,t,n,i,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class mf extends Ph{constructor(e){super(e),this.uuid=kn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Ph().fromJSON(i))}return this}}function Op(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=gf(s,0,i,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Hp(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,u=l;for(let f=t;f<i;f+=t){const d=s[f],p=s[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return _r(r,a,t,o,l,c,0),a}function gf(s,e,t,n,i){let r;if(i===jp(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=Nh(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Nh(a/n|0,s[a],s[a+1],r);return r&&As(r,r.next)&&(yr(r),r=r.next),r}function ns(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(As(t,t.next)||Pt(t.prev,t,t.next)===0)){if(yr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function _r(s,e,t,n,i,r,a){if(!s)return;!a&&r&&Yp(s,n,i,r);let o=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?Bp(s,n,i,r):zp(s)){e.push(l.i,s.i,c.i),yr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=kp(ns(s),e),_r(s,e,t,n,i,r,2)):a===2&&Vp(s,e,t,n,i,r):_r(ns(s),e,t,n,i,r,1);break}}}function zp(s){const e=s.prev,t=s,n=s.next;if(Pt(e,t,n)>=0)return!1;const i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),f=Math.max(i,r,a),d=Math.max(o,l,c);let p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&nr(i,o,r,l,a,c,p.x,p.y)&&Pt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Bp(s,e,t,n){const i=s.prev,r=s,a=s.next;if(Pt(i,r,a)>=0)return!1;const o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),v=Math.max(o,l,c),m=Math.max(h,u,f),x=Fl(d,p,e,t,n),y=Fl(v,m,e,t,n);let T=s.prevZ,M=s.nextZ;for(;T&&T.z>=x&&M&&M.z<=y;){if(T.x>=d&&T.x<=v&&T.y>=p&&T.y<=m&&T!==i&&T!==a&&nr(o,h,l,u,c,f,T.x,T.y)&&Pt(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&nr(o,h,l,u,c,f,M.x,M.y)&&Pt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=x;){if(T.x>=d&&T.x<=v&&T.y>=p&&T.y<=m&&T!==i&&T!==a&&nr(o,h,l,u,c,f,T.x,T.y)&&Pt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&nr(o,h,l,u,c,f,M.x,M.y)&&Pt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function kp(s,e){let t=s;do{const n=t.prev,i=t.next.next;!As(n,i)&&vf(n,t,t.next,i)&&Mr(n,i)&&Mr(i,n)&&(e.push(n.i,t.i,i.i),yr(t),yr(t.next),t=s=i),t=t.next}while(t!==s);return ns(t)}function Vp(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&$p(a,o)){let l=_f(a,o);a=ns(a,a.next),l=ns(l,l.next),_r(a,e,t,n,i,r,0),_r(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Hp(s,e,t,n){const i=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=gf(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Zp(c))}i.sort(Gp);for(let r=0;r<i.length;r++)t=Wp(i[r],t);return t}function Gp(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Wp(s,e){const t=Xp(s,e);if(!t)return e;const n=_f(t,s);return ns(n,n.next),ns(t,t.next)}function Xp(s,e){let t=e;const n=s.x,i=s.y;let r=-1/0,a;if(As(s,t))return t;do{if(As(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&xf(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){const u=Math.abs(i-t.y)/(n-t.x);Mr(t,s)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&qp(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function qp(s,e){return Pt(s.prev,s,e.prev)<0&&Pt(e.next,s,s.next)<0}function Yp(s,e,t,n){let i=s;do i.z===0&&(i.z=Fl(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Kp(i)}function Kp(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function Fl(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Zp(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function xf(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function nr(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&xf(s,e,t,n,i,r,a,o)}function $p(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Jp(s,e)&&(Mr(s,e)&&Mr(e,s)&&Qp(s,e)&&(Pt(s.prev,s,e.prev)||Pt(s,e.prev,e))||As(s,e)&&Pt(s.prev,s,s.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function As(s,e){return s.x===e.x&&s.y===e.y}function vf(s,e,t,n){const i=ia(Pt(s,e,t)),r=ia(Pt(s,e,n)),a=ia(Pt(t,n,s)),o=ia(Pt(t,n,e));return!!(i!==r&&a!==o||i===0&&na(s,t,e)||r===0&&na(s,n,e)||a===0&&na(t,s,n)||o===0&&na(t,e,n))}function na(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function ia(s){return s>0?1:s<0?-1:0}function Jp(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&vf(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Mr(s,e){return Pt(s.prev,s,s.next)<0?Pt(s,e,s.next)>=0&&Pt(s,s.prev,e)>=0:Pt(s,e,s.prev)<0||Pt(s,s.next,e)<0}function Qp(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function _f(s,e){const t=Ol(s.i,s.x,s.y),n=Ol(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Nh(s,e,t,n){const i=Ol(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function yr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ol(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jp(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class em{static triangulate(e,t,n=2){return Op(e,t,n)}}class hr{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return hr.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];Ih(e),Dh(n,e);let a=e.length;t.forEach(Ih);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Dh(n,t[l]);const o=em.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Ih(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Dh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Ka extends vt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,f=t/l,d=[],p=[],v=[],m=[];for(let x=0;x<h;x++){const y=x*f-a;for(let T=0;T<c;T++){const M=T*u-r;p.push(M,-y,0),v.push(0,0,1),m.push(T/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<o;y++){const T=y+c*x,M=y+c*(x+1),w=y+1+c*(x+1),S=y+1+c*x;d.push(T,M,S),d.push(M,w,S)}this.setIndex(d),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(v,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ka(e.width,e.height,e.widthSegments,e.heightSegments)}}class dc extends vt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let u=e;const f=(t-e)/i,d=new k,p=new Ie;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const x=r+m/n*a;d.x=u*Math.cos(x),d.y=u*Math.sin(x),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let v=0;v<i;v++){const m=v*(n+1);for(let x=0;x<n;x++){const y=x+m,T=y,M=y+n+1,w=y+n+2,S=y+1;o.push(T,M,S),o.push(M,w,S)}}this.setIndex(o),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(c,3)),this.setAttribute("uv",new Ze(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class pc extends vt{constructor(e=new mf([new Ie(0,.5),new Ie(-.5,-.5),new Ie(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],r=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ze(i,3)),this.setAttribute("normal",new Ze(r,3)),this.setAttribute("uv",new Ze(a,2));function c(h){const u=i.length/3,f=h.extractPoints(t);let d=f.shape;const p=f.holes;hr.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,x=p.length;m<x;m++){const y=p[m];hr.isClockWise(y)===!0&&(p[m]=y.reverse())}const v=hr.triangulateShape(d,p);for(let m=0,x=p.length;m<x;m++){const y=p[m];d=d.concat(y)}for(let m=0,x=d.length;m<x;m++){const y=d[m];i.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,x=v.length;m<x;m++){const y=v[m],T=y[0]+u,M=y[1]+u,w=y[2]+u;n.push(T,M,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return tm(t,e)}static fromJSON(e,t){const n=[];for(let i=0,r=e.shapes.length;i<r;i++){const a=t[e.shapes[i]];n.push(a)}return new pc(n,e.curveSegments)}}function tm(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){const i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}class Ns extends vt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new k,f=new k,d=[],p=[],v=[],m=[];for(let x=0;x<=n;x++){const y=[],T=x/n,M=a+T*o,w=e*Math.cos(M),S=Math.sqrt(e*e-w*w);let g=0;x===0&&a===0?g=.5/t:x===n&&l===Math.PI&&(g=-.5/t);for(let _=0;_<=t;_++){const R=_/t,A=i+R*r;u.x=-S*Math.cos(A),u.y=w,u.z=S*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(R+g,1-T),y.push(c++)}h.push(y)}for(let x=0;x<n;x++)for(let y=0;y<t;y++){const T=h[x][y+1],M=h[x][y],w=h[x+1][y],S=h[x+1][y+1];(x!==0||a>0)&&d.push(T,M,S),(x!==n-1||l<Math.PI)&&d.push(M,w,S)}this.setIndex(d),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(v,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ns(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Oa extends vt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],u=[],f=new k,d=new k,p=new k;for(let v=0;v<=n;v++){const m=a+v/n*o;for(let x=0;x<=i;x++){const y=x/i*r;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(x/i),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=i;m++){const x=(i+1)*v+m-1,y=(i+1)*(v-1)+m-1,T=(i+1)*(v-1)+m,M=(i+1)*v+m;l.push(x,y,M),l.push(y,T,M)}this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oa(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Rs(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];if(Uh(i))i.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Uh(i[0])){const r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function sn(s){const e={};for(let t=0;t<s.length;t++){const n=Rs(s[t]);for(const i in n)e[i]=n[i]}return e}function Uh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function nm(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Mf(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const im={clone:Rs,merge:sn};var sm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wt extends jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sm,this.fragmentShader=rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=nm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new nt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ie().fromArray(i.value);break;case"v3":this.uniforms[n].value=new k().fromArray(i.value);break;case"v4":this.uniforms[n].value=new mt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new st().fromArray(i.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class am extends wt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class mc extends jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dl,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Vn extends mc{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ie(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class om extends jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class lm extends jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Li(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ir(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function cm(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Fh(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function hm(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}class Is{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class um extends Is{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gc,endingEnd:Gc}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wc:r=e,o=2*t-n;break;case Xc:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wc:a=e,l=2*n-t;break;case Xc:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),v=p*p,m=v*p,x=-f*m+2*f*v-f*p,y=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,T=(-1-d)*m+(1.5+d)*v+.5*p,M=d*m-d*v;for(let w=0;w!==o;++w)r[w]=x*a[h+w]+y*a[c+w]+T*a[l+w]+M*a[u+w];return r}}class fm extends Is{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}}class dm extends Is{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class pm extends Is{interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){const p=(n-t)/(i-t),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}const f=o*2,d=e-1;for(let p=0;p!==o;++p){const v=a[c+p],m=a[l+p],x=d*f+p*2,y=u[x],T=u[x+1],M=e*f+p*2,w=h[M],S=h[M+1],g=gm(n,t,y,w,i);r[p]=yf(g,v,T,S,m)}return r}}function yf(s,e,t,n,i){const r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function mm(s,e,t,n,i){const r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function gm(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){const o=yf(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;const l=mm(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Hn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Li(t,this.TimeBufferType),this.values=Li(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Li(e.times,Array),values:Li(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),ir(e.settings)&&(n.settings={inTangents:Li(e.settings.inTangents,Array),outTangents:Li(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new um(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new pm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case pr:t=this.InterpolantFactoryMethodDiscrete;break;case mr:t=this.InterpolantFactoryMethodLinear;break;case ja:t=this.InterpolantFactoryMethodSmooth;break;case Hc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return mr;case this.InterpolantFactoryMethodSmooth:return ja;case this.InterpolantFactoryMethodBezier:return Hc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;ir(this.settings)&&(Oh(this.settings.inTangents,e),Oh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;ir(this.settings)&&(zh(this.settings.inTangents,e),zh(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){tt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){tt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Ld(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ja,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{const u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){const v=t[u+p];if(v!==t[f+p]||v!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,ir(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}}function Oh(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function zh(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=mr;class Ds extends Hn{constructor(e,t,n){super(e,t,n)}}Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=pr;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;class Sf extends Hn{constructor(e,t,n,i){super(e,t,n,i)}}Sf.prototype.ValueTypeName="color";class Sr extends Hn{constructor(e,t,n,i){super(e,t,n,i)}}Sr.prototype.ValueTypeName="number";class xm extends Is{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t);let c=e*o;for(let h=c+o;c!==h;c+=4)on.slerpFlat(r,0,a,c-o,a,c,l);return r}}class br extends Hn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new xm(this.times,this.values,this.getValueSize(),e)}}br.prototype.ValueTypeName="quaternion";br.prototype.InterpolantFactoryMethodSmooth=void 0;class Us extends Hn{constructor(e,t,n){super(e,t,n)}}Us.prototype.ValueTypeName="string";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=pr;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;class za extends Hn{constructor(e,t,n,i){super(e,t,n,i)}}za.prototype.ValueTypeName="vector";class vm{constructor(e="",t=-1,n=[],i=_d){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=kn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Mm(n[a]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Hn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=cm(l);l=Fh(l,1,h),c=Fh(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Sr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(c)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function _m(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Sr;case"vector":case"vector2":case"vector3":case"vector4":return za;case"color":return Sf;case"quaternion":return br;case"bool":case"boolean":return Ds;case"string":return Us}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Mm(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=_m(s.type);if(s.times===void 0){const n=[],i=[];hm(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),ir(s.settings)&&(t.settings={inTangents:Li(s.settings.inTangents,Float32Array),outTangents:Li(s.settings.outTangents,Float32Array)}),t}const di={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Bh(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Bh(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Bh(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class ym{constructor(e,t,n){const i=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Sm=new ym;class Fs{constructor(e){this.manager=e!==void 0?e:Sm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Fs.DEFAULT_MATERIAL_NAME="__DEFAULT";const ci={};class bm extends Error{constructor(e,t){super(e),this.response=t}}class bf extends Fs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=di.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ci[e]!==void 0){ci[e].push({onLoad:t,onProgress:n,onError:i});return}ci[e]=[],ci[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ge("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=ci[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let v=0;const m=new ReadableStream({start(x){y();function y(){u.read().then(({done:T,value:M})=>{if(T)x.close();else{v+=M.byteLength;const w=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let S=0,g=h.length;S<g;S++){const _=h[S];_.onProgress&&_.onProgress(w)}x.enqueue(M),y()}},T=>{x.error(T)})}}});return new Response(m)}else throw new bm(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{di.add(`file:${e}`,c);const h=ci[e];delete ci[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=ci[e];if(h===void 0)throw this.manager.itemError(e),c;delete ci[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ms=new WeakMap;class Tm extends Fs{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=di.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=ms.get(a);u===void 0&&(u=[],ms.set(a,u)),u.push({onLoad:t,onError:i})}return a}const o=xr("img");function l(){h(),t&&t(this);const u=ms.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}ms.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),di.remove(`image:${e}`);const f=ms.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(u)}ms.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),di.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class wm extends Fs{constructor(e){super(e)}load(e,t,n,i){const r=new Xt,a=new Tm(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class gc extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Lo=new qe,kh=new k,Vh=new k;class xc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vr,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;kh.setFromMatrixPosition(e.matrixWorld),t.position.copy(kh),Vh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Lo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Lo,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===gr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Lo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const sa=new k,ra=new on,Xn=new k;class vc extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sa,ra,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sa,ra,Xn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(sa,ra,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sa,ra,Xn.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}}const wi=new k,Hh=new Ie,Gh=new Ie;class rn extends vc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Es*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wi.x,wi.y).multiplyScalar(-e/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-e/wi.z)}getViewSize(e,t){return this.getViewBounds(e,Hh,Gh),t.subVectors(Gh,Hh)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ar*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Em extends xc{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Es*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Am extends gc{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Em}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Rm extends xc{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0}}class Cm extends gc{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Rm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Cs extends vc{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Lm extends xc{constructor(){super(new Cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pm extends gc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new Lm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class ur{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Nm extends vt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const Po=new WeakMap;class Im extends Fs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ge("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ge("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=di.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Po.has(a)===!0?(i&&i(Po.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return di.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Po.set(l,c),di.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});di.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const gs=-90,xs=1;class _c extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new rn(gs,xs,e,t);i.layers=this.layers,this.add(i);const r=new rn(gs,xs,e,t);r.layers=this.layers,this.add(r);const a=new rn(gs,xs,e,t);a.layers=this.layers,this.add(a);const o=new rn(gs,xs,e,t);o.layers=this.layers,this.add(o);const l=new rn(gs,xs,e,t);l.layers=this.layers,this.add(l);const c=new rn(gs,xs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Un)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Dm extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Mc="\\[\\]\\.:\\/",Um=new RegExp("["+Mc+"]","g"),yc="[^"+Mc+"]",Fm="[^"+Mc.replace("\\.","")+"]",Om=/((?:WC+[\/:])*)/.source.replace("WC",yc),zm=/(WCOD+)?/.source.replace("WCOD",Fm),Bm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yc),km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yc),Vm=new RegExp("^"+Om+zm+Bm+km+"$"),Hm=["material","materials","bones","map"],aa=["__proto__","constructor","prototype"];class Gm{constructor(e,t,n){const i=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class yt{constructor(e,t,n){this.path=t,this.parsedPath=n||yt.parseTrackName(t),this.node=yt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new yt.Composite(e,t,n):new yt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Um,"")}static parseTrackName(e){const t=Vm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Hm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=yt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(aa.includes(n)||aa.includes(t.objectIndex)||aa.includes(i)||aa.includes(r)){tt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[i];if(a===void 0){const c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){tt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}yt.Composite=Gm;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const fi=Wm();function Wm(){const s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function Xm(s){Math.abs(s)>65504&&Ge("DataUtils.toHalfFloat(): Value out of range."),s=at(s,-65504,65504),fi.floatView[0]=s;const e=fi.uint32View[0],t=e>>23&511;return fi.baseTable[t]+((e&8388607)>>fi.shiftTable[t])}function qm(s){const e=s>>10;return fi.uint32View[0]=fi.mantissaTable[fi.offsetTable[e]+(s&1023)]+fi.exponentTable[e],fi.floatView[0]}class Tf{static toHalfFloat(e){return Xm(e)}static fromHalfFloat(e){return qm(e)}}function Wh(s,e,t,n){const i=Ym(n);switch(t){case Yu:return s*e;case Wa:return s*e/i.components*i.byteLength;case Kl:return s*e/i.components*i.byteLength;case vi:return s*e*2/i.components*i.byteLength;case Zl:return s*e*2/i.components*i.byteLength;case Ku:return s*e*3/i.components*i.byteLength;case xn:return s*e*4/i.components*i.byteLength;case $l:return s*e*4/i.components*i.byteLength;case _a:case Ma:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ya:case Sa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case sl:case al:return Math.max(s,16)*Math.max(e,8)/4;case il:case rl:return Math.max(s,8)*Math.max(e,8)/2;case ol:case ll:case hl:case ul:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case cl:case Ca:case fl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ml:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case gl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case xl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case vl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case _l:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case yl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case bl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case wl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case El:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Al:case Rl:case Cl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ll:case Pl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case La:case Nl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ym(s){switch(s){case hn:case Gu:return{byteLength:1,components:1};case dr:case Wu:case qt:return{byteLength:2,components:1};case ql:case Yl:return{byteLength:2,components:4};case Bn:case Xl:case Qt:return{byteLength:4,components:1};case Xu:case qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wl}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wl);function wf(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Km(s){const e=new WeakMap;function t(l,c){const h=l.array,u=l.usage,f=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){const u=c.array,f=c.updateRanges;if(s.bindBuffer(h,l),f.length===0)s.bufferSubData(h,0,u);else{f.sort(i);let d=0;for(let p=1;p<f.length;p++){const v=f[d],m=f[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){const m=f[p];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$m=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,n0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,s0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,r0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,l0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,c0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,v0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,_0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,M0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,b0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T0="gl_FragColor = linearToOutputTexel( gl_FragColor );",w0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,A0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,R0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,C0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,P0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,D0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,F0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,k0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,V0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,q0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Y0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,K0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Z0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,J0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,sg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,vg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ng=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ig=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ug=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Og=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Gg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ex=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,tx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,nx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ix=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ox=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,lx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,cx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ux=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,dx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,px=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,mx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,gx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,_x=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,bx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Tx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ex=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ax=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,lt={alphahash_fragment:Zm,alphahash_pars_fragment:$m,alphamap_fragment:Jm,alphamap_pars_fragment:Qm,alphatest_fragment:jm,alphatest_pars_fragment:e0,aomap_fragment:t0,aomap_pars_fragment:n0,batching_pars_vertex:i0,batching_vertex:s0,begin_vertex:r0,beginnormal_vertex:a0,bsdfs:o0,iridescence_fragment:l0,bumpmap_pars_fragment:c0,clipping_planes_fragment:h0,clipping_planes_pars_fragment:u0,clipping_planes_pars_vertex:f0,clipping_planes_vertex:d0,color_fragment:p0,color_pars_fragment:m0,color_pars_vertex:g0,color_vertex:x0,common:v0,defaultnormal_vertex:_0,displacementmap_pars_vertex:M0,displacementmap_vertex:y0,emissivemap_fragment:S0,emissivemap_pars_fragment:b0,colorspace_fragment:T0,colorspace_pars_fragment:w0,envmap_fragment:E0,envmap_common_pars_fragment:A0,envmap_pars_fragment:R0,envmap_pars_vertex:C0,envmap_physical_pars_fragment:k0,envmap_vertex:L0,fog_vertex:P0,fog_pars_vertex:N0,fog_fragment:I0,fog_pars_fragment:D0,gradientmap_pars_fragment:U0,lightmap_pars_fragment:F0,lights_lambert_fragment:O0,lights_lambert_pars_fragment:z0,lights_pars_begin:B0,lights_toon_fragment:V0,lights_toon_pars_fragment:H0,lights_phong_fragment:G0,lights_phong_pars_fragment:W0,lights_physical_fragment:X0,lights_physical_pars_fragment:q0,lights_fragment_begin:Y0,lights_fragment_maps:K0,lights_fragment_end:Z0,lightprobes_pars_fragment:$0,logdepthbuf_fragment:J0,logdepthbuf_pars_fragment:Q0,logdepthbuf_pars_vertex:j0,logdepthbuf_vertex:eg,map_fragment:tg,map_pars_fragment:ng,map_particle_fragment:ig,map_particle_pars_fragment:sg,metalnessmap_fragment:rg,metalnessmap_pars_fragment:ag,morphinstance_vertex:og,morphcolor_vertex:lg,morphnormal_vertex:cg,morphtarget_pars_vertex:hg,morphtarget_vertex:ug,normal_fragment_begin:fg,normal_fragment_maps:dg,normal_pars_fragment:pg,normal_pars_vertex:mg,normal_vertex:gg,normalmap_pars_fragment:xg,clearcoat_normal_fragment_begin:vg,clearcoat_normal_fragment_maps:_g,clearcoat_pars_fragment:Mg,iridescence_pars_fragment:yg,opaque_fragment:Sg,packing:bg,premultiplied_alpha_fragment:Tg,project_vertex:wg,dithering_fragment:Eg,dithering_pars_fragment:Ag,roughnessmap_fragment:Rg,roughnessmap_pars_fragment:Cg,shadowmap_pars_fragment:Lg,shadowmap_pars_vertex:Pg,shadowmap_vertex:Ng,shadowmask_pars_fragment:Ig,skinbase_vertex:Dg,skinning_pars_vertex:Ug,skinning_vertex:Fg,skinnormal_vertex:Og,specularmap_fragment:zg,specularmap_pars_fragment:Bg,tonemapping_fragment:kg,tonemapping_pars_fragment:Vg,transmission_fragment:Hg,transmission_pars_fragment:Gg,uv_pars_fragment:Wg,uv_pars_vertex:Xg,uv_vertex:qg,worldpos_vertex:Yg,background_vert:Kg,background_frag:Zg,backgroundCube_vert:$g,backgroundCube_frag:Jg,cube_vert:Qg,cube_frag:jg,depth_vert:ex,depth_frag:tx,distance_vert:nx,distance_frag:ix,equirect_vert:sx,equirect_frag:rx,linedashed_vert:ax,linedashed_frag:ox,meshbasic_vert:lx,meshbasic_frag:cx,meshlambert_vert:hx,meshlambert_frag:ux,meshmatcap_vert:fx,meshmatcap_frag:dx,meshnormal_vert:px,meshnormal_frag:mx,meshphong_vert:gx,meshphong_frag:xx,meshphysical_vert:vx,meshphysical_frag:_x,meshtoon_vert:Mx,meshtoon_frag:yx,points_vert:Sx,points_frag:bx,shadow_vert:Tx,shadow_frag:wx,sprite_vert:Ex,sprite_frag:Ax};class Sc extends Nt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new lf(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Oi(5,5,5),r=new wt({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Ss});r.uniforms.tEquirect.value=t;const a=new Ft(i,r),o=t.minFilter;return t.minFilter===wn&&(t.minFilter=Ct),new _c(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}class Ef{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new _c(1,10,null),this._boxMesh=new Ft(new Oi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Di||e.mapping===ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=qh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ba(s,e,t){return new Sc(s,{minFilter:wn,generateMipmaps:e,type:qt,colorSpace:un,depthBuffer:t})}function Os(s,e,t){return new wt({name:s,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:an,blending:Ss,depthTest:!1,depthWrite:!1})}function Xh(s){return Os(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function qh(s){return Os(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Rx=256,Yh=256,Cx=512;class Lx{constructor(e){this._cubeMapGenerator=new Ef(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Ia(6/r),16),Rx),o=Math.min(2*a,Yh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ba(a,!1,!1),n.texture.minFilter=Ct);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Px());const f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,i=e.mapping===Di||e.mapping===ts?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ia(i),Yh),Cx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ba(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Px(){return Os("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const Ne={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Zn={basic:{uniforms:sn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:sn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:sn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:sn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:sn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new nt(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:sn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:sn([Ne.points,Ne.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:sn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:sn([Ne.common,Ne.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:sn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:sn([Ne.sprite,Ne.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:sn([Ne.common,Ne.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:sn([Ne.lights,Ne.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Zn.physical={uniforms:sn([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};const oa={r:0,b:0,g:0},Nx=new qe,Af=new st;Af.set(-1,0,0,0,1,0,0,0,1);function Ix(s,e,t,n,i,r){const a=new nt(0);let o=i===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function v(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){const g=S.mapping;(g===Di||g===ts||g===ga||g===xa)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(w):S=e.get(S)}return S}function m(w){const S=w.background;let g=d.get(w);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(w,g));const _=w.backgroundBlurriness;if(g.texture!==S||g.version!==S.pmremVersion||g.blurriness!==_){const R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new Lx(s)),g.renderTarget=p.fromTexture(S,_,g.renderTarget),g.texture!==S&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),S.addEventListener("dispose",g.onTextureDispose),g.texture=S),g.version=S.pmremVersion,g.blurriness=_}return g.renderTarget.texture}function x(w){let S=!1;const g=v(w);g===null?T(a,o):g&&g.isColor&&(T(g,1),S=!0);const _=s.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(w,S){const g=v(S);g&&g.isCubeTexture?(c===void 0&&(c=new Ft(new Oi(1,1,1),new wt({name:"BackgroundCubeMaterial",uniforms:Rs(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Nx.makeRotationFromEuler(S.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Af),c.material.toneMapped=ft.getTransfer(g.colorSpace)!==Mt,(h!==g||u!==g.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,f=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Ft(new Ka(2,2),new wt({name:"BackgroundMaterial",uniforms:Rs(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ft.getTransfer(g.colorSpace)!==Mt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,f=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function T(w,S){w.getRGB(oa,Mf(s)),t.buffers.color.setClear(oa.r,oa.g,oa.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,T(a,o)},render:x,addToRenderList:y,dispose:M}}function Dx(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,a=!1;function o(D,F,z,W,V){let X=!1;const G=u(D,W,z,F);r!==G&&(r=G,c(r.object)),X=d(D,W,z,V),X&&p(D,W,z,V),V!==null&&e.update(V,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,M(D,F,z,W),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function u(D,F,z,W){const V=W.wireframe===!0;let X=n[F.id];X===void 0&&(X={},n[F.id]=X);const G=D.isInstancedMesh===!0?D.id:0;let J=X[G];J===void 0&&(J={},X[G]=J);let ee=J[z.id];ee===void 0&&(ee={},J[z.id]=ee);let oe=ee[V];return oe===void 0&&(oe=f(l()),ee[V]=oe),oe}function f(D){const F=[],z=[],W=[];for(let V=0;V<t;V++)F[V]=0,z[V]=0,W[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:z,attributeDivisors:W,object:D,attributes:{},index:null}}function d(D,F,z,W){const V=r.attributes,X=F.attributes;let G=0;const J=z.getAttributes();for(const ee in J)if(J[ee].location>=0){const be=V[ee];let _e=X[ee];if(_e===void 0&&(ee==="instanceMatrix"&&D.instanceMatrix&&(_e=D.instanceMatrix),ee==="instanceColor"&&D.instanceColor&&(_e=D.instanceColor)),be===void 0||be.attribute!==_e||_e&&be.data!==_e.data)return!0;G++}return r.attributesNum!==G||r.index!==W}function p(D,F,z,W){const V={},X=F.attributes;let G=0;const J=z.getAttributes();for(const ee in J)if(J[ee].location>=0){let be=X[ee];be===void 0&&(ee==="instanceMatrix"&&D.instanceMatrix&&(be=D.instanceMatrix),ee==="instanceColor"&&D.instanceColor&&(be=D.instanceColor));const _e={};_e.attribute=be,be&&be.data&&(_e.data=be.data),V[ee]=_e,G++}r.attributes=V,r.attributesNum=G,r.index=W}function v(){const D=r.newAttributes;for(let F=0,z=D.length;F<z;F++)D[F]=0}function m(D){x(D,0)}function x(D,F){const z=r.newAttributes,W=r.enabledAttributes,V=r.attributeDivisors;z[D]=1,W[D]===0&&(s.enableVertexAttribArray(D),W[D]=1),V[D]!==F&&(s.vertexAttribDivisor(D,F),V[D]=F)}function y(){const D=r.newAttributes,F=r.enabledAttributes;for(let z=0,W=F.length;z<W;z++)F[z]!==D[z]&&(s.disableVertexAttribArray(z),F[z]=0)}function T(D,F,z,W,V,X,G){G===!0?s.vertexAttribIPointer(D,F,z,V,X):s.vertexAttribPointer(D,F,z,W,V,X)}function M(D,F,z,W){v();const V=W.attributes,X=z.getAttributes(),G=F.defaultAttributeValues;for(const J in X){const ee=X[J];if(ee.location>=0){let oe=V[J];if(oe===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(oe=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(oe=D.instanceColor)),oe!==void 0){const be=oe.normalized,_e=oe.itemSize,We=e.get(oe);if(We===void 0)continue;const ne=We.buffer,K=We.type,P=We.bytesPerElement,I=K===s.INT||K===s.UNSIGNED_INT||oe.gpuType===Xl;if(oe.isInterleavedBufferAttribute){const U=oe.data,N=U.isInterleavedBuffer===!0?U.stride:U.itemSize,O=oe.offset;if(U.isInstancedInterleavedBuffer||U.isInstancedBufferAttribute){for(let L=0;L<ee.locationSize;L++)x(ee.location+L,U.meshPerAttribute);D.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let L=0;L<ee.locationSize;L++)m(ee.location+L);s.bindBuffer(s.ARRAY_BUFFER,ne);for(let L=0;L<ee.locationSize;L++)T(ee.location+L,_e/ee.locationSize,K,be,N*P,(O+_e/ee.locationSize*L)*P,I)}else{if(oe.isInstancedBufferAttribute){for(let U=0;U<ee.locationSize;U++)x(ee.location+U,oe.meshPerAttribute);D.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let U=0;U<ee.locationSize;U++)m(ee.location+U);s.bindBuffer(s.ARRAY_BUFFER,ne);for(let U=0;U<ee.locationSize;U++)T(ee.location+U,_e/ee.locationSize,K,be,_e*P,_e/ee.locationSize*U*P,I)}}else if(G!==void 0){const be=G[J];if(be!==void 0)switch(be.length){case 2:s.vertexAttrib2fv(ee.location,be);break;case 3:s.vertexAttrib3fv(ee.location,be);break;case 4:s.vertexAttrib4fv(ee.location,be);break;default:s.vertexAttrib1fv(ee.location,be)}}}}y()}function w(){R();for(const D in n){const F=n[D];for(const z in F){const W=F[z];for(const V in W){const X=W[V];for(const G in X)h(X[G].object),delete X[G];delete W[V]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;const F=n[D.id];for(const z in F){const W=F[z];for(const V in W){const X=W[V];for(const G in X)h(X[G].object),delete X[G];delete W[V]}}delete n[D.id]}function g(D){for(const F in n){const z=n[F];for(const W in z){const V=z[W];if(V[D.id]===void 0)continue;const X=V[D.id];for(const G in X)h(X[G].object),delete X[G];delete V[D.id]}}}function _(D){for(const F in n){const z=n[F],W=D.isInstancedMesh===!0?D.id:0,V=z[W];if(V!==void 0){for(const X in V){const G=V[X];for(const J in G)h(G[J].object),delete G[J];delete V[X]}delete z[W],Object.keys(z).length===0&&delete n[F]}}}function R(){A(),a=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Ux(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Fx(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(g){return!(g!==xn&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const _=g===qt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==hn&&g!==Qt&&!_&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Ge("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:M,maxSamples:w,samples:S}}function Ox(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new Ci,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,x=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{const y=r?0:n,T=y*4;let M=x.clippingState||null;l.value=M,M=h(p,f,T,d);for(let w=0;w!==T;++w)M[w]=t[w];x.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const x=d+v*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let T=0,M=d;T!==v;++T,M+=4)a.copy(u[T]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}const Kh=256,zx=3,Bx=20,Rf=256,Cf=16,kx=3,Vx=new k,Hx=new nt;class ka{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ef(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){const{size:a=256,position:o=Vx}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Hx));const m=new _c(n,i,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Kh,Ia(e))}_fromTexture(e,t){e.mapping===Di||e.mapping===ts?this._setSize(e.image.length===0?Kh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Ba(e,!1,!1),n=Math.log2(e)-zx;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ba(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Gx(),this._integrationMaterial=Wx());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Cf);for(let a=0;a<=n;a++){const o=ka.lodToRoughness(a,n);if(a>n-kx)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Rf*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Xx());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}}function Gx(){return Os("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Wx(){return Os("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Xx(){return Os("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function qx(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===ga||d===xa)if(e.has(f)){const p=e.get(f).texture;return o(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const v=new Sc(p.height);return v.fromEquirectangularTexture(s,f),e.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,p=d===ga||d===xa,v=d===Di||d===ts;if(p||v){let m=t.get(f);const x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new ka(s)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const y=f.image;return p&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new ka(s)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===ga?f.mapping=Di:d===xa&&(f.mapping=ts),f}function l(f){let d=0;const p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){const d=f.target;d.removeEventListener("dispose",c);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Yx(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Fn("WebGLRenderer: "+n+" extension not supported."),i}}}function Kx(s,e,t,n){const i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);const v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(p){const v=p.attributes;for(const m in v)e.update(v[m],s.ARRAY_BUFFER)}function u(p){const v=p.index,m=p.attributes.position;let x=0;if(m===void 0)return;const y=v!==null?v.count:m.count-1,T=m.count>=65535?sf:nf,M=new T(Math.ceil(y/3)*6,1),w=M.array;if(v!==null){const g=v.array;x=v.version;for(let _=0,R=0;_<y;_+=3){const A=g[_+0],D=g[_+1],F=g[_+2];w[R++]=A,w[R++]=D,w[R++]=D,w[R++]=F,w[R++]=F,w[R++]=A}}else{x=m.version;for(let g=0,_=0;g<y;g+=3){const R=g+0,A=g+1,D=g+2;w[_++]=R,w[_++]=A,w[_++]=A,w[_++]=D,w[_++]=D,w[_++]=R}}M.version=x;const S=r.get(p);S&&e.remove(S),r.set(p,M)}function f(p){const v=r.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(const p in i){const v=i[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Zx(s,e,t){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];t.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function $x(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Jx(s,e,t){const n=new WeakMap,i=new mt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let R=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let T=0;d===!0&&(T=1),p===!0&&(T=2),v===!0&&(T=3);let M=o.attributes.position.count*T,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const S=new Float32Array(M*w*4*u),g=new nc(S,M,w,u);g.type=Qt,g.needsUpdate=!0;const _=T*4;for(let A=0;A<u;A++){const D=m[A],F=x[A],z=y[A],W=M*w*4*A;for(let V=0;V<D.count;V++){const X=V*_;d===!0&&(i.fromBufferAttribute(D,V),S[W+X+0]=i.x,S[W+X+1]=i.y,S[W+X+2]=i.z,S[W+X+3]=0),p===!0&&(i.fromBufferAttribute(F,V),S[W+X+4]=i.x,S[W+X+5]=i.y,S[W+X+6]=i.z,S[W+X+7]=0),v===!0&&(i.fromBufferAttribute(z,V),S[W+X+8]=i.x,S[W+X+9]=i.y,S[W+X+10]=i.z,S[W+X+11]=z.itemSize===4?i.w:1)}}f={count:u,texture:g,size:new Ie(M,w)},n.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];const p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Qx(s,e,t,n,i){let r=new WeakMap;function a(c){const h=i.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const jx={[Du]:"LINEAR_TONE_MAPPING",[Uu]:"REINHARD_TONE_MAPPING",[Fu]:"CINEON_TONE_MAPPING",[Ou]:"ACES_FILMIC_TONE_MAPPING",[Bu]:"AGX_TONE_MAPPING",[ku]:"NEUTRAL_TONE_MAPPING",[zu]:"CUSTOM_TONE_MAPPING"};function ev(s,e,t,n,i,r){const a=new Nt(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new vt;h.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ze([0,2,0,0,2,0],2));const u=new am({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ft(h,u),d=new Cs(-1,1,1,-1,0,1);let p=null,v=null,m=!1,x,y=null,T=[],M=!1,w=performance.now();this.setSize=function(S,g){a.setSize(S,g),o!==null&&o.setSize(S,g),l!==null&&l.setSize(S,g);for(let _=0;_<T.length;_++){const R=T[_];R.setSize&&R.setSize(S,g)}},this.setEffects=function(S){T=S,M=T.length>0&&T[0].isRenderPass===!0;const g=a.width,_=a.height;T.length>0&&o===null&&(o=new Nt(g,_,{type:qt,depthBuffer:!1,stencilBuffer:!1}),l=new Nt(g,_,{type:qt,depthBuffer:!1,stencilBuffer:!1}));const R=i===!0&&T.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Fi(g,_),r===!0&&(c.format=ui,c.type=ws)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<T.length;A++){const D=T[A];D.setSize&&D.setSize(g,_),R&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(S,g){if(m||S.toneMapping===pi&&T.length===0)return!1;if(y=g,g!==null){const _=g.width,R=g.height;(a.width!==_||a.height!==R)&&this.setSize(_,R)}return M===!1&&S.setRenderTarget(a),x=S.toneMapping,S.toneMapping=pi,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=x,m=!0;const g=performance.now(),_=(g-w)/1e3;w=g;let R=a,A=o;for(let D=0;D<T.length;D++){const F=T[D];F.enabled!==!1&&(F.render(S,A,R,_),F.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,u.defines={},ft.getTransfer(p)===Mt&&(u.defines.SRGB_TRANSFER="");const D=jx[v];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(y),S.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const Lf=new Xt,Pf=new Fi(1,1),Nf=new cf(1),If=new nc,Df=new tp,Uf=new lf,Zh=[],$h=[],Jh=new Float32Array(16),Qh=new Float32Array(9),jh=new Float32Array(4);function zs(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Zh[i];if(r===void 0&&(r=new Float32Array(i),Zh[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Ht(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Gt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Za(s,e){let t=$h[e];t===void 0&&(t=new Int32Array(e),$h[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function tv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function nv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;s.uniform2fv(this.addr,e),Gt(t,e)}}function iv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;s.uniform3fv(this.addr,e),Gt(t,e)}}function sv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;s.uniform4fv(this.addr,e),Gt(t,e)}}function rv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;jh.set(n),s.uniformMatrix2fv(this.addr,!1,jh),Gt(t,n)}}function av(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;Qh.set(n),s.uniformMatrix3fv(this.addr,!1,Qh),Gt(t,n)}}function ov(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;Jh.set(n),s.uniformMatrix4fv(this.addr,!1,Jh),Gt(t,n)}}function lv(s,e){const t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function cv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;s.uniform2iv(this.addr,e),Gt(t,e)}}function hv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;s.uniform3iv(this.addr,e),Gt(t,e)}}function uv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;s.uniform4iv(this.addr,e),Gt(t,e)}}function fv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function dv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;s.uniform2uiv(this.addr,e),Gt(t,e)}}function pv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;s.uniform3uiv(this.addr,e),Gt(t,e)}}function mv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;s.uniform4uiv(this.addr,e),Gt(t,e)}}function $a(s){return s.version===0&&(s.compareFunction=Ju,s.needsUpdate=!0),s}function gv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=$a(Pf):r=Lf,t.setTexture2D(e||r,i)}function xv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Df,i)}function vv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=$a(Nf):r=Uf,t.setTextureCube(e||r,i)}function _v(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||If,i)}function Mv(s){switch(s){case 5126:return tv;case 35664:return nv;case 35665:return iv;case 35666:return sv;case 35674:return rv;case 35675:return av;case 35676:return ov;case 5124:case 35670:return lv;case 35667:case 35671:return cv;case 35668:case 35672:return hv;case 35669:case 35673:return uv;case 5125:return fv;case 36294:return dv;case 36295:return pv;case 36296:return mv;case 35678:case 36198:case 36298:case 36306:case 35682:return gv;case 35679:case 36299:case 36307:return xv;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return _v}}function yv(s,e){s.uniform1fv(this.addr,e)}function Sv(s,e){const t=zs(e,this.size,2);s.uniform2fv(this.addr,t)}function bv(s,e){const t=zs(e,this.size,3);s.uniform3fv(this.addr,t)}function Tv(s,e){const t=zs(e,this.size,4);s.uniform4fv(this.addr,t)}function wv(s,e){const t=zs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Ev(s,e){const t=zs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Av(s,e){const t=zs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Rv(s,e){s.uniform1iv(this.addr,e)}function Cv(s,e){s.uniform2iv(this.addr,e)}function Lv(s,e){s.uniform3iv(this.addr,e)}function Pv(s,e){s.uniform4iv(this.addr,e)}function Nv(s,e){s.uniform1uiv(this.addr,e)}function Iv(s,e){s.uniform2uiv(this.addr,e)}function Dv(s,e){s.uniform3uiv(this.addr,e)}function Uv(s,e){s.uniform4uiv(this.addr,e)}function Fv(s,e,t){const n=this.cache,i=e.length,r=Za(t,i);Ht(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=$a(Pf):a=Lf;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function Ov(s,e,t){const n=this.cache,i=e.length,r=Za(t,i);Ht(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Df,r[a])}function zv(s,e,t){const n=this.cache,i=e.length,r=Za(t,i);Ht(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=$a(Nf):a=Uf;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function Bv(s,e,t){const n=this.cache,i=e.length,r=Za(t,i);Ht(n,r)||(s.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||If,r[a])}function kv(s){switch(s){case 5126:return yv;case 35664:return Sv;case 35665:return bv;case 35666:return Tv;case 35674:return wv;case 35675:return Ev;case 35676:return Av;case 5124:case 35670:return Rv;case 35667:case 35671:return Cv;case 35668:case 35672:return Lv;case 35669:case 35673:return Pv;case 5125:return Nv;case 36294:return Iv;case 36295:return Dv;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return Ov;case 35680:case 36300:case 36308:case 36293:return zv;case 36289:case 36303:case 36311:case 36292:return Bv}}class Vv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Mv(t.type)}}class Hv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kv(t.type)}}class Gv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const No=/(\w+)(\])?(\[|\.)?/g;function eu(s,e){s.seq.push(e),s.map[e.id]=e}function Wv(s,e,t){const n=s.name,i=n.length;for(No.lastIndex=0;;){const r=No.exec(n),a=No.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){eu(t,c===void 0?new Vv(o,s,e):new Hv(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Gv(o),eu(t,u)),t=u}}}class ba{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Wv(o,l,this)}const i=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function tu(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const Xv=37297;let qv=0;function Yv(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const nu=new st;function Kv(s){ft._getMatrix(nu,ft.workingColorSpace,s);const e=`mat3( ${nu.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(s)){case Pa:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function iu(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Yv(s.getShaderSource(e),o)}else return r}function Zv(s,e){const t=Kv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const $v={[Du]:"Linear",[Uu]:"Reinhard",[Fu]:"Cineon",[Ou]:"ACESFilmic",[Bu]:"AgX",[ku]:"Neutral",[zu]:"Custom"};function Jv(s,e){const t=$v[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const la=new k;function Qv(){ft.getLuminanceCoefficients(la);const s=la.x.toFixed(4),e=la.y.toFixed(4),t=la.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sr).join(`
`)}function e_(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function t_(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function sr(s){return s!==""}function su(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ru(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const n_=/^[ \t]*#include +<([\w\d./]+)>/gm;function zl(s){return s.replace(n_,i_)}function i_(s,e){const t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return zl(t)}const s_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function au(s){return s.replace(s_,r_)}function r_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ou(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const a_={[ma]:"SHADOWMAP_TYPE_PCF",[tr]:"SHADOWMAP_TYPE_VSM"};function o_(s){return a_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const l_={[ts]:"ENVMAP_MODE_REFRACTION"};function c_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":l_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const h_={[Iu]:"ENVMAP_BLENDING_MULTIPLY",[gd]:"ENVMAP_BLENDING_MIX",[xd]:"ENVMAP_BLENDING_ADD"};function u_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":h_[s.combine]||"ENVMAP_BLENDING_NONE"}function f_(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=o_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=c_(t),u=u_(t),f=jv(t),d=e_(r),p=i.createProgram();let v,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(sr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(sr).join(`
`),m.length>0&&(m+=`
`)):(v=[ou(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sr).join(`
`),m=[ou(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?lt.tonemapping_pars_fragment:"",t.toneMapping!==pi?Jv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,Zv("linearToOutputTexel",t.outputColorSpace),Qv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sr).join(`
`)),a=zl(a),a=su(a,t),a=ru(a,t),o=zl(o),o=su(o,t),o=ru(o,t),a=au(a),o=au(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=x+v+a,T=x+m+o,M=tu(i,i.VERTEX_SHADER,y),w=tu(i,i.FRAGMENT_SHADER,T);i.attachShader(p,M),i.attachShader(p,w),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(A){if(s.debug.checkShaderErrors){const D=i.getProgramInfoLog(p)||"",F=i.getShaderInfoLog(M)||"",z=i.getShaderInfoLog(w)||"",W=D.trim(),V=F.trim(),X=z.trim();let G=!0,J=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,M,w);else{const ee=iu(i,M,"vertex"),oe=iu(i,w,"fragment");tt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+W+`
`+ee+`
`+oe)}else W!==""?Ge("WebGLProgram: Program Info Log:",W):(V===""||X==="")&&(J=!1);J&&(A.diagnostics={runnable:G,programLog:W,vertexShader:{log:V,prefix:v},fragmentShader:{log:X,prefix:m}})}i.deleteShader(M),i.deleteShader(w),g=new ba(i,p),_=t_(i,p)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(p,Xv)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}let d_=0;class p_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new m_(e),t.set(e,n)),n}}class m_{constructor(e){this.id=d_++,this.code=e,this.usedTimes=0}}function g_(s){return s===vi||s===Ca||s===La}function x_(s,e,t,n,i,r){const a=new ef,o=new p_,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,_,R,A,D,F){const z=A.fog,W=D.geometry,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,G=e.get(g.envMap||V,X),J=f[g.type];let ee=n.precision;g.precision!==null&&(ee=n.getMaxPrecision(g.precision),ee!==g.precision&&Ge("WebGLProgram.getParameters:",g.precision,"not supported, using",ee,"instead."));const oe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,be=oe!==void 0?oe.length:0;let _e=0;W.morphAttributes.position!==void 0&&(_e=1),W.morphAttributes.normal!==void 0&&(_e=2),W.morphAttributes.color!==void 0&&(_e=3);let We,ne,K,P;if(J){const Pe=Zn[J];We=Pe.vertexShader,ne=Pe.fragmentShader}else{We=g.vertexShader,ne=g.fragmentShader;const Pe=o.getVertexShaderStage(g),ot=o.getFragmentShaderStage(g);o.update(g,Pe,ot),K=Pe.id,P=ot.id}const I=s.getRenderTarget(),U=s.state.buffers.depth.getReversed(),N=D.isInstancedMesh===!0,O=D.isBatchedMesh===!0,L=!!g.map,j=!!g.matcap,ae=!!G,Z=ae&&G.isPMREMTexture===!0,ie=!!g.aoMap,se=!!g.lightMap,me=!!g.bumpMap&&g.wireframe===!1,ve=!!g.normalMap,Ee=!!g.displacementMap,pe=!!g.emissiveMap,$e=!!g.metalnessMap,Je=!!g.roughnessMap,it=g.anisotropy>0,H=g.clearcoat>0,xt=g.diffuseRoughness>0,ue=g.dispersion>0,Me=g.retroreflectivity>0,fe=g.iridescence>0,Qe=g.sheen>0,Ue=g.transmission>0,Oe=it&&!!g.anisotropyMap,C=H&&!!g.clearcoatMap,b=H&&!!g.clearcoatNormalMap,Y=H&&!!g.clearcoatRoughnessMap,de=xt&&!!g.diffuseRoughnessMap,le=fe&&!!g.iridescenceMap,Se=fe&&!!g.iridescenceThicknessMap,Te=Qe&&!!g.sheenColorMap,ce=Qe&&!!g.sheenRoughnessMap,he=!!g.specularMap,we=!!g.specularColorMap,Fe=!!g.specularIntensityMap,B=Ue&&!!g.transmissionMap,re=Ue&&!!g.thicknessMap,ge=!!g.gradientMap,ye=!!g.alphaMap,Ae=g.alphaTest>0,Le=!!g.alphaHash,je=!!g.extensions;let xe=pi;g.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(xe=s.toneMapping);const rt=Z?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,He={shaderID:J,shaderType:g.type,shaderName:g.name,vertexShader:We,fragmentShader:ne,defines:g.defines,customVertexShaderID:K,customFragmentShaderID:P,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:ee,batching:O,batchingColor:O&&D._colorsTexture!==null,instancing:N,instancingColor:N&&D.instanceColor!==null,instancingMorph:N&&D.morphTexture!==null,outputColorSpace:I===null?s.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:L,matcap:j,envMap:ae,envMapMode:ae&&G.mapping,envMapPMREM:Z,envMapMaxLod:Z?rt.length-1:null,envMapSize:Z?rt[0].width:null,aoMap:ie,lightMap:se,bumpMap:me,normalMap:ve,displacementMap:Ee,emissiveMap:pe,normalMapObjectSpace:ve&&g.normalMapType===Sd,normalMapTangentSpace:ve&&g.normalMapType===Dl,packedNormalMap:ve&&g.normalMapType===Dl&&g_(g.normalMap.format),metalnessMap:$e,roughnessMap:Je,anisotropy:it,anisotropyMap:Oe,clearcoat:H,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:Y,diffuseRoughness:xt,diffuseRoughnessMap:de,dispersion:ue,retroreflection:Me,iridescence:fe,iridescenceMap:le,iridescenceThicknessMap:Se,sheen:Qe,sheenColorMap:Te,sheenRoughnessMap:ce,specularMap:he,specularColorMap:we,specularIntensityMap:Fe,transmission:Ue,transmissionMap:B,thicknessMap:re,gradientMap:ge,opaque:g.transparent===!1&&g.blending===rr&&g.alphaToCoverage===!1,alphaMap:ye,alphaTest:Ae,alphaHash:Le,combine:g.combine,mapUv:L&&d(g.map.channel),aoMapUv:ie&&d(g.aoMap.channel),lightMapUv:se&&d(g.lightMap.channel),bumpMapUv:me&&d(g.bumpMap.channel),normalMapUv:ve&&d(g.normalMap.channel),displacementMapUv:Ee&&d(g.displacementMap.channel),emissiveMapUv:pe&&d(g.emissiveMap.channel),metalnessMapUv:$e&&d(g.metalnessMap.channel),roughnessMapUv:Je&&d(g.roughnessMap.channel),anisotropyMapUv:Oe&&d(g.anisotropyMap.channel),clearcoatMapUv:C&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:le&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:ce&&d(g.sheenRoughnessMap.channel),specularMapUv:he&&d(g.specularMap.channel),specularColorMapUv:we&&d(g.specularColorMap.channel),specularIntensityMapUv:Fe&&d(g.specularIntensityMap.channel),transmissionMapUv:B&&d(g.transmissionMap.channel),thicknessMapUv:re&&d(g.thicknessMap.channel),alphaMapUv:ye&&d(g.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ve||it),vertexNormals:!!W.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!W.attributes.uv&&(L||ye),fog:!!z,useFog:g.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||W.attributes.normal===void 0&&ve===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:U,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:_e,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:xe,decodeVideoTexture:L&&g.map.isVideoTexture===!0&&ft.getTransfer(g.map.colorSpace)===Mt,decodeVideoTextureEmissive:pe&&g.emissiveMap.isVideoTexture===!0&&ft.getTransfer(g.emissiveMap.colorSpace)===Mt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ut,flipSided:g.side===an,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:je&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&g.extensions.multiDraw===!0||O)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function v(g){const _=[];if(g.shaderID?_.push(g.shaderID):(_.push(g.customVertexShaderID),_.push(g.customFragmentShaderID)),g.defines!==void 0)for(const R in g.defines)_.push(R),_.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(m(_,g),x(_,g)),_.push(g.customProgramCacheKey),_.join()}function m(g,_){g.push(_.precision),g.push(_.outputColorSpace),g.push(_.envMapMode),g.push(_.envMapPMREM),g.push(_.envMapMaxLod),g.push(_.envMapSize),g.push(_.mapUv),g.push(_.alphaMapUv),g.push(_.lightMapUv),g.push(_.aoMapUv),g.push(_.bumpMapUv),g.push(_.normalMapUv),g.push(_.displacementMapUv),g.push(_.emissiveMapUv),g.push(_.metalnessMapUv),g.push(_.roughnessMapUv),g.push(_.anisotropyMapUv),g.push(_.clearcoatMapUv),g.push(_.clearcoatNormalMapUv),g.push(_.clearcoatRoughnessMapUv),g.push(_.diffuseRoughnessMapUv),g.push(_.iridescenceMapUv),g.push(_.iridescenceThicknessMapUv),g.push(_.sheenColorMapUv),g.push(_.sheenRoughnessMapUv),g.push(_.specularMapUv),g.push(_.specularColorMapUv),g.push(_.specularIntensityMapUv),g.push(_.transmissionMapUv),g.push(_.thicknessMapUv),g.push(_.combine),g.push(_.fogExp2),g.push(_.sizeAttenuation),g.push(_.morphTargetsCount),g.push(_.numSunLights),g.push(_.numDirLights),g.push(_.numPointLights),g.push(_.numSpotLights),g.push(_.numSpotLightMaps),g.push(_.numHemiLights),g.push(_.numRectAreaLights),g.push(_.numSunLightShadows),g.push(_.numDirLightShadows),g.push(_.numPointLightShadows),g.push(_.numSpotLightShadows),g.push(_.numSpotLightShadowsWithMaps),g.push(_.numLightProbeGrids),g.push(_.shadowMapType),g.push(_.toneMapping),g.push(_.numClippingPlanes),g.push(_.numClipIntersection),g.push(_.depthPacking)}function x(g,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function y(g){const _=f[g.type];let R;if(_){const A=Zn[_];R=im.clone(A.uniforms)}else R=g.uniforms;return R}function T(g,_){let R=h.get(_);return R!==void 0?++R.usedTimes:(R=new f_(s,_,g,i),c.push(R),h.set(_,R)),R}function M(g){if(--g.usedTimes===0){const _=c.indexOf(g);c[_]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function w(g){o.remove(g)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:T,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:S}}function v_(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function __(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function lu(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function cu(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,v,m,x){let y=s[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:x},s[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=a(f),y.groupOrder=v,y.renderOrder=f.renderOrder,y.z=m,y.group=x),e++,y}function l(f,d,p,v,m,x,y){y.reversedDepth===!0&&(m=-m);const T=o(f,d,p,v,m,x);p.transmission>0?n.push(T):p.transparent===!0?i.push(T):t.push(T)}function c(f,d,p,v,m,x){const y=o(f,d,p,v,m,x);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):t.unshift(y)}function h(f,d){t.length>1&&t.sort(f||__),n.length>1&&n.sort(d||lu),i.length>1&&i.sort(d||lu)}function u(){for(let f=e,d=s.length;f<d;f++){const p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function M_(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new cu,s.set(n,[a])):i>=r.length?(a=new cu,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function y_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new nt};break;case"SpotLight":t={position:new k,direction:new k,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new k,halfWidth:new k,halfHeight:new k};break}return s[e.id]=t,t}}}function S_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let b_=0;function T_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function w_(s){const e=new y_,t=S_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new k,r=new qe,a=new qe;function o(c){let h=0,u=0,f=0,d=0,p=0,v=0,m=0,x=0,y=0,T=0,M=0,w=0,S=0,g=0,_=0,R=0;c.sort(T_);for(let D=0,F=c.length;D<F;D++){const z=c[D],W=z.color,V=z.intensity,X=z.distance;let G=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===vi?G=z.shadow.map.texture:G=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)h+=W.r*V,u+=W.g*V,f+=W.b*V;else if(z.isSunLight){const J=e.get(z);if(J.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const ee=z.shadow,oe=t.get(z);oe.shadowIntensity=ee.intensity,oe.shadowBias=ee.bias,oe.shadowNormalBias=ee.normalBias,oe.shadowRadius=ee.radius,oe.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),n.sunShadow[p]=oe,n.sunShadowMap[p]=G;const be=ee.getViewportCount();for(let _e=0;_e<be;_e++)n.sunShadowMatrix[v+_e]=ee.getMatrix(_e),n.sunShadowCascade[v+_e]=ee._cascadeData[_e];v+=be,p++}n.sun[d]=J,d++}else if(z.isDirectionalLight){const J=e.get(z);if(J.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const ee=z.shadow,oe=t.get(z);oe.shadowIntensity=ee.intensity,oe.shadowBias=ee.bias,oe.shadowNormalBias=ee.normalBias,oe.shadowRadius=ee.radius,oe.shadowMapSize=ee.mapSize,n.directionalShadow[m]=oe,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=z.shadow.matrix,w++}n.directional[m]=J,m++}else if(z.isSpotLight){const J=e.get(z);J.position.setFromMatrixPosition(z.matrixWorld),J.color.copy(W).multiplyScalar(V),J.distance=X,J.coneCos=Math.cos(z.angle),J.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),J.decay=z.decay,n.spot[y]=J;const ee=z.shadow;if(z.map&&(n.spotLightMap[_]=z.map,_++,ee.updateMatrices(z),z.castShadow&&R++),n.spotLightMatrix[y]=ee.matrix,z.castShadow){const oe=t.get(z);oe.shadowIntensity=ee.intensity,oe.shadowBias=ee.bias,oe.shadowNormalBias=ee.normalBias,oe.shadowRadius=ee.radius,oe.shadowMapSize=ee.mapSize,n.spotShadow[y]=oe,n.spotShadowMap[y]=G,g++}y++}else if(z.isRectAreaLight){const J=e.get(z);J.color.copy(W).multiplyScalar(V),J.halfWidth.set(z.width*.5,0,0),J.halfHeight.set(0,z.height*.5,0),n.rectArea[T]=J,T++}else if(z.isPointLight){const J=e.get(z);if(J.color.copy(z.color).multiplyScalar(z.intensity),J.distance=z.distance,J.decay=z.decay,z.castShadow){const ee=z.shadow,oe=t.get(z);oe.shadowIntensity=ee.intensity,oe.shadowBias=ee.bias,oe.shadowNormalBias=ee.normalBias,oe.shadowRadius=ee.radius,oe.shadowMapSize=ee.mapSize,oe.shadowCameraNear=ee.camera.near,oe.shadowCameraFar=ee.camera.far,n.pointShadow[x]=oe,n.pointShadowMap[x]=G,n.pointShadowMatrix[x]=z.shadow.matrix,S++}n.point[x]=J,x++}else if(z.isHemisphereLight){const J=e.get(z);J.skyColor.copy(z.color).multiplyScalar(V),J.groundColor.copy(z.groundColor).multiplyScalar(V),n.hemi[M]=J,M++}}T>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const A=n.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==x||A.spotLength!==y||A.rectAreaLength!==T||A.hemiLength!==M||A.numSunShadows!==p||A.numDirectionalShadows!==w||A.numPointShadows!==S||A.numSpotShadows!==g||A.numSpotMaps!==_)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=T,n.point.length=x,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+_-R,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=R,A.sunLength=d,A.directionalLength=m,A.pointLength=x,A.spotLength=y,A.rectAreaLength=T,A.hemiLength=M,A.numSunShadows=p,A.numDirectionalShadows=w,A.numPointShadows=S,A.numSpotShadows=g,A.numSpotMaps=_,n.version=b_++)}function l(c,h){let u=0,f=0,d=0,p=0,v=0,m=0;const x=h.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){const M=c[y];if(M.isSunLight){const w=n.sun[u];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(x),u++}else if(M.isDirectionalLight){const w=n.directional[f];w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(x),f++}else if(M.isSpotLight){const w=n.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(x),p++}else if(M.isRectAreaLight){const w=n.rectArea[v];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),a.identity(),r.copy(M.matrixWorld),r.premultiply(x),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){const w=n.point[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),d++}else if(M.isHemisphereLight){const w=n.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(x),m++}}}return{setup:o,setupView:l,state:n}}function hu(s){const e=new w_(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function E_(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new hu(s),e.set(i,[o])):r>=a.length?(o=new hu(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const A_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,C_=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],L_=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],uu=new qe,$s=new k,Io=new k;function P_(s,e,t){let n=new vr;const i=new Ie,r=new Ie,a=new mt,o=new om,l=new lm,c={},h=t.maxTextureSize,u={[gi]:an,[an]:gi,[Ut]:Ut},f=new wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:A_,fragmentShader:R_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new vt;p.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ft(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ma;let x=this.type;this.render=function(S,g,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===nd&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ma);const R=s.getRenderTarget(),A=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Ss),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const z=x!==this.type;z&&g.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(V=>V.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,V=S.length;W<V;W++){const X=S[W],G=X.shadow;if(G===void 0){Ge("WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const J=G.getFrameExtents();i.multiply(J),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/J.x),i.x=r.x*J.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/J.y),i.y=r.y*J.y,G.mapSize.y=r.y));const ee=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=ee,G.map===null||z===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===tr){if(X.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Nt(i.x,i.y,{format:vi,type:qt,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),G.map.texture.name=X.name+".shadowMap",G.map.depthTexture=new Fi(i.x,i.y,Qt),G.map.depthTexture.name=X.name+".shadowMapDepth",G.map.depthTexture.format=xi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Rt,G.map.depthTexture.magFilter=Rt}else X.isPointLight?(G.map=new Sc(i.x),G.map.depthTexture=new cf(i.x,Bn)):(G.map=new Nt(i.x,i.y),G.map.depthTexture=new Fi(i.x,i.y,Bn)),G.map.depthTexture.name=X.name+".shadowMap",G.map.depthTexture.format=xi,this.type===ma?(G.map.depthTexture.compareFunction=ee?$u:Jl,G.map.depthTexture.minFilter=Ct,G.map.depthTexture.magFilter=Ct):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Rt,G.map.depthTexture.magFilter=Rt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);const oe=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();X.isPointLight!==!0&&G.updateMatrices(X,_);const be=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:_.layers;for(let _e=0;_e<oe;_e++){const We=G.getCamera(_e);if(X.isPointLight){const ne=G.camera,K=G.matrix,P=X.distance||ne.far;P!==ne.far&&(ne.far=P,ne.updateProjectionMatrix()),$s.setFromMatrixPosition(X.matrixWorld),ne.position.copy($s),Io.copy(ne.position),Io.add(C_[_e]),ne.up.copy(L_[_e]),ne.lookAt(Io),ne.updateMatrixWorld(),K.makeTranslation(-$s.x,-$s.y,-$s.z),uu.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),G._frustum.setFromProjectionMatrix(uu,ne.coordinateSystem,ne.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,_e),s.clear();else{_e===0&&(s.setRenderTarget(G.map),s.clear());const ne=G.getViewport(_e);a.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),F.viewport(a)}n=G.getFrustum(_e),M(g,_,We,X,be,this.type)}G.isPointLightShadow!==!0&&this.type===tr&&y(G,_),G.needsUpdate=!1}x=this.type,m.needsUpdate=!1,s.setRenderTarget(R,A,D)};function y(S,g){const _=e.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Nt(i.x,i.y,{format:vi,type:qt}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(g,null,_,f,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(g,null,_,d,v,null)}function T(S,g,_,R){let A=null;const D=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)A=D;else if(A=_.isPointLight===!0?l:o,s.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const F=A.uuid,z=g.uuid;let W=c[F];W===void 0&&(W={},c[F]=W);let V=W[z];V===void 0&&(V=A.clone(),W[z]=V,g.addEventListener("dispose",w)),A=V}if(A.visible=g.visible,A.wireframe=g.wireframe,R===tr?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:u[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,_.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const F=s.properties.get(A);F.light=_}return A}function M(S,g,_,R,A,D){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===tr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);const W=e.update(S),V=S.material;if(Array.isArray(V)){const X=W.groups;for(let G=0,J=X.length;G<J;G++){const ee=X[G],oe=V[ee.materialIndex];if(oe&&oe.visible){const be=T(S,oe,R,D);S.onBeforeShadow(s,S,g,_,W,be,ee),s.renderBufferDirect(_,null,W,be,S,ee),S.onAfterShadow(s,S,g,_,W,be,ee)}}}else if(V.visible){const X=T(S,V,R,D);S.onBeforeShadow(s,S,g,_,W,X,null),s.renderBufferDirect(_,null,W,X,S,null),S.onAfterShadow(s,S,g,_,W,X,null)}}const z=S.children;for(let W=0,V=z.length;W<V;W++)M(z[W],g,_,R,A,D)}function w(S){S.target.removeEventListener("dispose",w);for(const _ in c){const R=c[_],A=S.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function N_(s,e){function t(){let B=!1;const re=new mt;let ge=null;const ye=new mt(0,0,0,0);return{setMask:function(Ae){ge!==Ae&&!B&&(s.colorMask(Ae,Ae,Ae,Ae),ge=Ae)},setLocked:function(Ae){B=Ae},setClear:function(Ae,Le,je,xe,rt){rt===!0&&(Ae*=xe,Le*=xe,je*=xe),re.set(Ae,Le,je,xe),ye.equals(re)===!1&&(s.clearColor(Ae,Le,je,xe),ye.copy(re))},reset:function(){B=!1,ge=null,ye.set(-1,0,0,0)}}}function n(){let B=!1,re=!1,ge=null,ye=null,Ae=null;return{setReversed:function(Le){if(re!==Le){const je=e.get("EXT_clip_control");Le?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),re=Le;const xe=Ae;Ae=null,this.setClear(xe)}},getReversed:function(){return re},setTest:function(Le){Le?U(s.DEPTH_TEST):N(s.DEPTH_TEST)},setMask:function(Le){ge!==Le&&!B&&(s.depthMask(Le),ge=Le)},setFunc:function(Le){if(re&&(Le=Id[Le]),ye!==Le){switch(Le){case Zo:s.depthFunc(s.NEVER);break;case $o:s.depthFunc(s.ALWAYS);break;case Jo:s.depthFunc(s.LESS);break;case fr:s.depthFunc(s.LEQUAL);break;case Qo:s.depthFunc(s.EQUAL);break;case jo:s.depthFunc(s.GEQUAL);break;case el:s.depthFunc(s.GREATER);break;case tl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ye=Le}},setLocked:function(Le){B=Le},setClear:function(Le){Ae!==Le&&(Ae=Le,re&&(Le=1-Le),s.clearDepth(Le))},reset:function(){B=!1,ge=null,ye=null,Ae=null,re=!1}}}function i(){let B=!1,re=null,ge=null,ye=null,Ae=null,Le=null,je=null,xe=null,rt=null;return{setTest:function(He){B||(He?U(s.STENCIL_TEST):N(s.STENCIL_TEST))},setMask:function(He){re!==He&&!B&&(s.stencilMask(He),re=He)},setFunc:function(He,Pe,ot){(ge!==He||ye!==Pe||Ae!==ot)&&(s.stencilFunc(He,Pe,ot),ge=He,ye=Pe,Ae=ot)},setOp:function(He,Pe,ot){(Le!==He||je!==Pe||xe!==ot)&&(s.stencilOp(He,Pe,ot),Le=He,je=Pe,xe=ot)},setLocked:function(He){B=He},setClear:function(He){rt!==He&&(s.clearStencil(He),rt=He)},reset:function(){B=!1,re=null,ge=null,ye=null,Ae=null,Le=null,je=null,xe=null,rt=null}}}const r=new t,a=new n,o=new i;let l={};const c=new WeakMap;let h={},u={},f={},d=new WeakMap,p=[],v=null,m=!1,x=null,y=null,T=null,M=null,w=null,S=null,g=null,_=new nt(0,0,0),R=0,A=!1,D=null,F=null,z=null,W=null,V=null;const X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,J=0;const ee=s.getParameter(s.VERSION);ee.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(ee)[1]),G=J>=1):ee.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),G=J>=2);let oe=null,be={};const _e=s.getParameter(s.SCISSOR_BOX),We=s.getParameter(s.VIEWPORT),ne=new mt().fromArray(_e),K=new mt().fromArray(We);function P(B,re,ge,ye){const Ae=new Uint8Array(4),Le=s.createTexture();s.bindTexture(B,Le),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let je=0;je<ge;je++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(re,0,s.RGBA,1,1,ye,0,s.RGBA,s.UNSIGNED_BYTE,Ae):s.texImage2D(re+je,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ae);return Le}const I={};I[s.TEXTURE_2D]=P(s.TEXTURE_2D,s.TEXTURE_2D,1),I[s.TEXTURE_CUBE_MAP]=P(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[s.TEXTURE_2D_ARRAY]=P(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),I[s.TEXTURE_3D]=P(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),U(s.DEPTH_TEST),a.setFunc(fr),ve(!1),Ee(Oc),U(s.CULL_FACE),se(Ss);function U(B){h[B]!==!0&&(s.enable(B),h[B]=!0)}function N(B){h[B]!==!1&&(s.disable(B),h[B]=!1)}function O(B,re){return B===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===re&&f[s.READ_FRAMEBUFFER]===re?!1:(s.bindFramebuffer(s.FRAMEBUFFER,re),f[s.DRAW_FRAMEBUFFER]=re,f[s.READ_FRAMEBUFFER]=re,!0):f[B]===re?!1:(s.bindFramebuffer(B,re),f[B]=re,!0)}function L(B){return B===s.FRAMEBUFFER&&(B=s.DRAW_FRAMEBUFFER),f[B]||null}function j(B,re){let ge=p,ye=!1;if(B){ge=d.get(re),ge===void 0&&(ge=[],d.set(re,ge));const Ae=B.textures;if(ge.length!==Ae.length||ge[0]!==s.COLOR_ATTACHMENT0){for(let Le=0,je=Ae.length;Le<je;Le++)ge[Le]=s.COLOR_ATTACHMENT0+Le;ge.length=Ae.length,ye=!0}}else ge[0]!==s.BACK&&(ge[0]=s.BACK,ye=!0);ye&&s.drawBuffers(ge)}function ae(B){return v!==B?(s.useProgram(B),v=B,!0):!1}const Z={[Zi]:s.FUNC_ADD,[id]:s.FUNC_SUBTRACT,[sd]:s.FUNC_REVERSE_SUBTRACT};Z[rd]=s.MIN,Z[Ru]=s.MAX;const ie={[Cu]:s.ZERO,[Ko]:s.ONE,[Lu]:s.SRC_COLOR,[Pu]:s.SRC_ALPHA,[ud]:s.SRC_ALPHA_SATURATE,[cd]:s.DST_COLOR,[od]:s.DST_ALPHA,[ad]:s.ONE_MINUS_SRC_COLOR,[Nu]:s.ONE_MINUS_SRC_ALPHA,[hd]:s.ONE_MINUS_DST_COLOR,[ld]:s.ONE_MINUS_DST_ALPHA,[fd]:s.CONSTANT_COLOR,[dd]:s.ONE_MINUS_CONSTANT_COLOR,[pd]:s.CONSTANT_ALPHA,[md]:s.ONE_MINUS_CONSTANT_ALPHA};function se(B,re,ge,ye,Ae,Le,je,xe,rt,He){if(B===Ss){m===!0&&(N(s.BLEND),m=!1);return}if(m===!1&&(U(s.BLEND),m=!0),B!==Yo){if(B!==x||He!==A){if((y!==Zi||w!==Zi)&&(s.blendEquation(s.FUNC_ADD),y=Zi,w=Zi),He)switch(B){case rr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case zc:s.blendFunc(s.ONE,s.ONE);break;case Bc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case kc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:tt("WebGLState: Invalid blending: ",B);break}else switch(B){case rr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case zc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Bc:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kc:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",B);break}T=null,M=null,S=null,g=null,_.set(0,0,0),R=0,x=B,A=He}return}Ae=Ae||re,Le=Le||ge,je=je||ye,(re!==y||Ae!==w)&&(s.blendEquationSeparate(Z[re],Z[Ae]),y=re,w=Ae),(ge!==T||ye!==M||Le!==S||je!==g)&&(s.blendFuncSeparate(ie[ge],ie[ye],ie[Le],ie[je]),T=ge,M=ye,S=Le,g=je),(xe.equals(_)===!1||rt!==R)&&(s.blendColor(xe.r,xe.g,xe.b,rt),_.copy(xe),R=rt),x=B,A=!1}function me(B,re){B.side===Ut?N(s.CULL_FACE):U(s.CULL_FACE);let ge=B.side===an;re&&(ge=!ge),ve(ge),B.blending===rr&&B.transparent===!1?se(Ss):se(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);const ye=B.stencilWrite;o.setTest(ye),ye&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),$e(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?U(s.SAMPLE_ALPHA_TO_COVERAGE):N(s.SAMPLE_ALPHA_TO_COVERAGE)}function ve(B){D!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),D=B)}function Ee(B){B!==ed?(U(s.CULL_FACE),B!==F&&(B===Oc?s.cullFace(s.BACK):B===td?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):N(s.CULL_FACE),F=B}function pe(B){B!==z&&(G&&s.lineWidth(B),z=B)}function $e(B,re,ge){B?(U(s.POLYGON_OFFSET_FILL),(W!==re||V!==ge)&&(W=re,V=ge,a.getReversed()&&(re=-re,ge=-ge),s.polygonOffset(re,ge))):N(s.POLYGON_OFFSET_FILL)}function Je(B){B?U(s.SCISSOR_TEST):N(s.SCISSOR_TEST)}function it(B){B===void 0&&(B=s.TEXTURE0+X-1),oe!==B&&(s.activeTexture(B),oe=B)}function H(B,re,ge){ge===void 0&&(oe===null?ge=s.TEXTURE0+X-1:ge=oe);let ye=be[ge];ye===void 0&&(ye={type:void 0,texture:void 0},be[ge]=ye),(ye.type!==B||ye.texture!==re)&&(oe!==ge&&(s.activeTexture(ge),oe=ge),s.bindTexture(B,re||I[B]),ye.type=B,ye.texture=re)}function xt(){const B=be[oe];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ue(){try{s.compressedTexImage2D(...arguments)}catch(B){tt("WebGLState:",B)}}function Me(){try{s.compressedTexImage3D(...arguments)}catch(B){tt("WebGLState:",B)}}function fe(){try{s.texSubImage2D(...arguments)}catch(B){tt("WebGLState:",B)}}function Qe(){try{s.texSubImage3D(...arguments)}catch(B){tt("WebGLState:",B)}}function Ue(){try{s.compressedTexSubImage2D(...arguments)}catch(B){tt("WebGLState:",B)}}function Oe(){try{s.compressedTexSubImage3D(...arguments)}catch(B){tt("WebGLState:",B)}}function C(){try{s.texStorage2D(...arguments)}catch(B){tt("WebGLState:",B)}}function b(){try{s.texStorage3D(...arguments)}catch(B){tt("WebGLState:",B)}}function Y(){try{s.texImage2D(...arguments)}catch(B){tt("WebGLState:",B)}}function de(){try{s.texImage3D(...arguments)}catch(B){tt("WebGLState:",B)}}function le(B){return u[B]!==void 0?u[B]:s.getParameter(B)}function Se(B,re){u[B]!==re&&(s.pixelStorei(B,re),u[B]=re)}function Te(B){ne.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),ne.copy(B))}function ce(B){K.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),K.copy(B))}function he(B,re){let ge=c.get(re);ge===void 0&&(ge=new WeakMap,c.set(re,ge));let ye=ge.get(B);ye===void 0&&(ye=s.getUniformBlockIndex(re,B.name),s.uniformBlockBinding(re,ye,ye),ge.set(B,ye))}function we(B,re,ge){const Ae=c.get(re).get(B);l[Ae]!==ge&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ae,ge),l[Ae]=ge)}function Fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},oe=null,be={},f={},l={},d=new WeakMap,p=[],v=null,m=!1,x=null,y=null,T=null,M=null,w=null,S=null,g=null,_=new nt(0,0,0),R=0,A=!1,D=null,F=null,z=null,W=null,V=null,ne.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:U,disable:N,bindFramebuffer:O,getBoundFramebuffer:L,drawBuffers:j,useProgram:ae,setBlending:se,setMaterial:me,setFlipSided:ve,setCullFace:Ee,setLineWidth:pe,setPolygonOffset:$e,setScissorTest:Je,activeTexture:it,bindTexture:H,unbindTexture:xt,compressedTexImage2D:ue,compressedTexImage3D:Me,texImage2D:Y,texImage3D:de,pixelStorei:Se,getParameter:le,updateUBOMapping:he,uniformBlockBinding:we,texStorage2D:C,texStorage3D:b,texSubImage2D:fe,texSubImage3D:Qe,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Oe,scissor:Te,viewport:ce,reset:Fe}}function I_(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ie,h=new WeakMap,u=new Set;let f;const d=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,b){return m?new OffscreenCanvas(C,b):xr("canvas")}function y(C,b,Y){let de=1;const le=Oe(C);if((le.width>Y||le.height>Y)&&(de=Y/Math.max(le.width,le.height)),de<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Se=Math.floor(de*le.width),Te=Math.floor(de*le.height);f===void 0&&(f=x(Se,Te));const ce=b?x(Se,Te):f;return ce.width=Se,ce.height=Te,ce.getContext("2d").drawImage(C,0,0,Se,Te),Ge("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Se+"x"+Te+")."),ce}else return"data"in C&&Ge("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),C;return C}function T(C){return C.type===Qt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){s.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(C,b,Y,de,le,Se=!1){if(C!==null){if(s[C]!==void 0)return s[C];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Te;de&&(Te=e.get("EXT_texture_norm16"),Te||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=b;if(b===s.RED&&(Y===s.FLOAT&&(ce=s.R32F),Y===s.HALF_FLOAT&&(ce=s.R16F),Y===s.UNSIGNED_BYTE&&(ce=s.R8),Y===s.UNSIGNED_SHORT&&Te&&(ce=Te.R16_EXT),Y===s.SHORT&&Te&&(ce=Te.R16_SNORM_EXT)),b===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ce=s.R8UI),Y===s.UNSIGNED_SHORT&&(ce=s.R16UI),Y===s.UNSIGNED_INT&&(ce=s.R32UI),Y===s.BYTE&&(ce=s.R8I),Y===s.SHORT&&(ce=s.R16I),Y===s.INT&&(ce=s.R32I)),b===s.RG&&(Y===s.FLOAT&&(ce=s.RG32F),Y===s.HALF_FLOAT&&(ce=s.RG16F),Y===s.UNSIGNED_BYTE&&(ce=s.RG8),Y===s.UNSIGNED_SHORT&&Te&&(ce=Te.RG16_EXT),Y===s.SHORT&&Te&&(ce=Te.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ce=s.RG8UI),Y===s.UNSIGNED_SHORT&&(ce=s.RG16UI),Y===s.UNSIGNED_INT&&(ce=s.RG32UI),Y===s.BYTE&&(ce=s.RG8I),Y===s.SHORT&&(ce=s.RG16I),Y===s.INT&&(ce=s.RG32I)),b===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ce=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(ce=s.RGB16UI),Y===s.UNSIGNED_INT&&(ce=s.RGB32UI),Y===s.BYTE&&(ce=s.RGB8I),Y===s.SHORT&&(ce=s.RGB16I),Y===s.INT&&(ce=s.RGB32I)),b===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ce=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(ce=s.RGBA16UI),Y===s.UNSIGNED_INT&&(ce=s.RGBA32UI),Y===s.BYTE&&(ce=s.RGBA8I),Y===s.SHORT&&(ce=s.RGBA16I),Y===s.INT&&(ce=s.RGBA32I)),b===s.RGB&&(Y===s.UNSIGNED_SHORT&&Te&&(ce=Te.RGB16_EXT),Y===s.SHORT&&Te&&(ce=Te.RGB16_SNORM_EXT),Y===s.UNSIGNED_INT_5_9_9_9_REV&&(ce=s.RGB9_E5),Y===s.UNSIGNED_INT_10F_11F_11F_REV&&(ce=s.R11F_G11F_B10F)),b===s.RGBA){const he=Se?Pa:ft.getTransfer(le);Y===s.FLOAT&&(ce=s.RGBA32F),Y===s.HALF_FLOAT&&(ce=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(ce=he===Mt?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT&&Te&&(ce=Te.RGBA16_EXT),Y===s.SHORT&&Te&&(ce=Te.RGBA16_SNORM_EXT),Y===s.UNSIGNED_SHORT_4_4_4_4&&(ce=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(ce=s.RGB5_A1)}return(ce===s.R16F||ce===s.R32F||ce===s.RG16F||ce===s.RG32F||ce===s.RGBA16F||ce===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function g(C,b){let Y;return C?b===null||b===Bn||b===ws?Y=s.DEPTH24_STENCIL8:b===Qt?Y=s.DEPTH32F_STENCIL8:b===dr&&(Y=s.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Bn||b===ws?Y=s.DEPTH_COMPONENT24:b===Qt?Y=s.DEPTH_COMPONENT32F:b===dr&&(Y=s.DEPTH_COMPONENT16),Y}function _(C,b){return T(C)===!0||C.isFramebufferTexture&&C.minFilter!==Rt&&C.minFilter!==Ct?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function R(C){const b=new WeakRef(C);n.get(C).__ref=b,p.add(b),v.register(C,b,b)}function A(C){const b=n.get(C).__ref;b!==void 0&&(p.delete(b),v.unregister(b))}function D(C){z(C.target)}function F(C){W(C.target)}function z(C){C.removeEventListener("dispose",D),A(C),X(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function W(C){C.removeEventListener("dispose",F),A(C),J(C)}function V(){for(const C of p){const b=C.deref();b!==void 0&&(b.isRenderTarget===!0?W(b):z(b))}p.clear(),u.clear()}function X(C){const b=n.get(C);if(b.__webglInit===void 0)return;const Y=C.source,de=d.get(Y);if(de){const le=de[b.__cacheKey];le.usedTimes--,le.usedTimes===0&&G(C),Object.keys(de).length===0&&d.delete(Y)}n.remove(C)}function G(C){const b=n.get(C);s.deleteTexture(b.__webglTexture);const Y=C.source,de=d.get(Y);delete de[b.__cacheKey],a.memory.textures--}function J(C){const b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();const Y=C.depthTexture;if(Y&&Y.renderTarget===C&&z(Y),C.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(b.__webglFramebuffer[le]))for(let Se=0;Se<b.__webglFramebuffer[le].length;Se++)s.deleteFramebuffer(b.__webglFramebuffer[le][Se]);else s.deleteFramebuffer(b.__webglFramebuffer[le]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[le])}else{if(Array.isArray(b.__webglFramebuffer))for(let le=0;le<b.__webglFramebuffer.length;le++)s.deleteFramebuffer(b.__webglFramebuffer[le]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let le=0;le<b.__webglColorRenderbuffer.length;le++)b.__webglColorRenderbuffer[le]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[le]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const de=C.textures;for(let le=0,Se=de.length;le<Se;le++){const Te=n.get(de[le]);Te.__webglTexture&&(s.deleteTexture(Te.__webglTexture),a.memory.textures--),n.remove(de[le])}n.remove(C)}let ee=0;function oe(){ee=0}function be(){return ee}function _e(C){ee=C}function We(){const C=ee;return C>=i.maxTextures&&Ge("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),ee+=1,C}function ne(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function K(C,b){const Y=n.get(C);if(C.isVideoTexture&&Qe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Y.__version!==C.version){const de=C.image;if(de===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{se(Y,C,b);return}}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+b)}function P(C,b){const Y=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){se(Y,C,b);return}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+b)}function I(C,b){const Y=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){se(Y,C,b);return}t.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+b)}function U(C,b){const Y=n.get(C);if(C.version>0&&Y.__version!==C.version){me(Y,C,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+b)}const N={[Tn]:s.REPEAT,[Jn]:s.CLAMP_TO_EDGE,[Ra]:s.MIRRORED_REPEAT},O={[Rt]:s.NEAREST,[va]:s.NEAREST_MIPMAP_NEAREST,[nl]:s.NEAREST_MIPMAP_LINEAR,[Ct]:s.LINEAR,[Hu]:s.LINEAR_MIPMAP_NEAREST,[wn]:s.LINEAR_MIPMAP_LINEAR},L={[Td]:s.NEVER,[Ju]:s.ALWAYS,[wd]:s.LESS,[Jl]:s.LEQUAL,[Ed]:s.EQUAL,[$u]:s.GEQUAL,[Ad]:s.GREATER,[Rd]:s.NOTEQUAL};function j(C,b){let Y=b.magFilter,de=b.minFilter;if(b.type===Qt&&b.format!==xi&&b.format!==ui&&e.has("OES_texture_float_linear")===!1&&((Y!==Rt||de!==Rt&&de!==va)&&Fn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Rt,de=de!==Rt&&de!==Ct&&b.mipmaps.length>0?va:Rt),s.texParameteri(C,s.TEXTURE_WRAP_S,N[b.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,N[b.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,N[b.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,O[Y]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,O[de]),b.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,L[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Rt||b.minFilter!==nl&&b.minFilter!==wn||b.type===Qt&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const le=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ae(C,b){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",D),R(b));const de=b.source;let le=d.get(de);le===void 0&&(le={},d.set(de,le));const Se=ne(b);if(Se!==C.__cacheKey){le[Se]===void 0&&(le[Se]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),le[Se].usedTimes++;const Te=le[C.__cacheKey];Te!==void 0&&(le[C.__cacheKey].usedTimes--,Te.usedTimes===0&&G(b)),C.__cacheKey=Se,C.__webglTexture=le[Se].texture}return Y}function Z(C,b,Y){return Math.floor(Math.floor(C/Y)/b)}function ie(C,b,Y,de){const Se=C.updateRanges;if(Se.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,Y,de,b.data);else{Se.sort((Fe,B)=>Fe.start-B.start);let Te=0;for(let Fe=1;Fe<Se.length;Fe++){const B=Se[Te],re=Se[Fe],ge=B.start+B.count,ye=Z(re.start,b.width,4),Ae=Z(B.start,b.width,4);re.start<=ge+1&&ye===Ae&&Z(re.start+re.count-1,b.width,4)===ye?B.count=Math.max(B.count,re.start+re.count-B.start):(++Te,Se[Te]=re)}Se.length=Te+1;const ce=t.getParameter(s.UNPACK_ROW_LENGTH),he=t.getParameter(s.UNPACK_SKIP_PIXELS),we=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let Fe=0,B=Se.length;Fe<B;Fe++){const re=Se[Fe],ge=Math.floor(re.start/4),ye=Math.ceil(re.count/4),Ae=ge%b.width,Le=Math.floor(ge/b.width),je=ye,xe=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(s.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(s.TEXTURE_2D,0,Ae,Le,je,xe,Y,de,b.data)}C.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ce),t.pixelStorei(s.UNPACK_SKIP_PIXELS,he),t.pixelStorei(s.UNPACK_SKIP_ROWS,we)}}function se(C,b,Y){let de=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(de=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(de=s.TEXTURE_3D);const le=ae(C,b),Se=b.source;t.bindTexture(de,C.__webglTexture,s.TEXTURE0+Y);const Te=n.get(Se);if(Se.version!==Te.__version||le===!0){if(t.activeTexture(s.TEXTURE0+Y),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const xe=ft.getPrimaries(ft.workingColorSpace),rt=b.colorSpace===Pi?null:ft.getPrimaries(b.colorSpace),He=b.colorSpace===Pi||xe===rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let he=y(b.image,!1,i.maxTextureSize);he=Ue(b,he);const we=r.convert(b.format,b.colorSpace),Fe=r.convert(b.type);let B=S(b.internalFormat,we,Fe,b.normalized,b.colorSpace,b.isVideoTexture);j(de,b);let re;const ge=b.mipmaps,ye=b.isVideoTexture!==!0,Ae=Te.__version===void 0||le===!0,Le=Se.dataReady,je=_(b,he);if(b.isDepthTexture)B=g(b.format===ui,b.type),Ae&&(ye?t.texStorage2D(s.TEXTURE_2D,1,B,he.width,he.height):t.texImage2D(s.TEXTURE_2D,0,B,he.width,he.height,0,we,Fe,null));else if(b.isDataTexture)if(ge.length>0){ye&&Ae&&t.texStorage2D(s.TEXTURE_2D,je,B,ge[0].width,ge[0].height);for(let xe=0,rt=ge.length;xe<rt;xe++)re=ge[xe],ye?Le&&t.texSubImage2D(s.TEXTURE_2D,xe,0,0,re.width,re.height,we,Fe,re.data):t.texImage2D(s.TEXTURE_2D,xe,B,re.width,re.height,0,we,Fe,re.data);b.generateMipmaps=!1}else ye?(Ae&&t.texStorage2D(s.TEXTURE_2D,je,B,he.width,he.height),Le&&ie(b,he,we,Fe)):t.texImage2D(s.TEXTURE_2D,0,B,he.width,he.height,0,we,Fe,he.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ye&&Ae&&t.texStorage3D(s.TEXTURE_2D_ARRAY,je,B,ge[0].width,ge[0].height,he.depth);for(let xe=0,rt=ge.length;xe<rt;xe++)if(re=ge[xe],b.format!==xn)if(we!==null)if(ye){if(Le)if(b.layerUpdates.size>0){const He=Wh(re.width,re.height,b.format,b.type);for(const Pe of b.layerUpdates){const ot=re.data.subarray(Pe*He/re.data.BYTES_PER_ELEMENT,(Pe+1)*He/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,xe,0,0,Pe,re.width,re.height,1,we,ot)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,xe,0,0,0,re.width,re.height,he.depth,we,re.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,xe,B,re.width,re.height,he.depth,0,re.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?Le&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,xe,0,0,0,re.width,re.height,he.depth,we,Fe,re.data):t.texImage3D(s.TEXTURE_2D_ARRAY,xe,B,re.width,re.height,he.depth,0,we,Fe,re.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ye&&Ae&&t.texStorage2D(s.TEXTURE_2D,je,B,ge[0].width,ge[0].height);for(let xe=0,rt=ge.length;xe<rt;xe++)re=ge[xe],b.format!==xn?we!==null?ye?Le&&t.compressedTexSubImage2D(s.TEXTURE_2D,xe,0,0,re.width,re.height,we,re.data):t.compressedTexImage2D(s.TEXTURE_2D,xe,B,re.width,re.height,0,re.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?Le&&t.texSubImage2D(s.TEXTURE_2D,xe,0,0,re.width,re.height,we,Fe,re.data):t.texImage2D(s.TEXTURE_2D,xe,B,re.width,re.height,0,we,Fe,re.data)}else if(b.isDataArrayTexture)if(ye){if(Ae&&t.texStorage3D(s.TEXTURE_2D_ARRAY,je,B,he.width,he.height,he.depth),Le)if(b.layerUpdates.size>0){const xe=Wh(he.width,he.height,b.format,b.type);for(const rt of b.layerUpdates){const He=he.data.subarray(rt*xe/he.data.BYTES_PER_ELEMENT,(rt+1)*xe/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,rt,he.width,he.height,1,we,Fe,He)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,we,Fe,he.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,B,he.width,he.height,he.depth,0,we,Fe,he.data);else if(b.isData3DTexture)ye?(Ae&&t.texStorage3D(s.TEXTURE_3D,je,B,he.width,he.height,he.depth),Le&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,we,Fe,he.data)):t.texImage3D(s.TEXTURE_3D,0,B,he.width,he.height,he.depth,0,we,Fe,he.data);else if(b.isFramebufferTexture){if(Ae)if(ye)t.texStorage2D(s.TEXTURE_2D,je,B,he.width,he.height);else{let xe=he.width,rt=he.height;for(let He=0;He<je;He++)t.texImage2D(s.TEXTURE_2D,He,B,xe,rt,0,we,Fe,null),xe>>=1,rt>>=1}}else if(b.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){const xe=s.canvas;if(xe.getAttribute("content")!=="drawable"&&xe.setAttribute("content","drawable"),he.hasAttribute("drawable")||he.setAttribute("drawable",""),he.parentNode!==xe){xe.appendChild(he),u.add(b),xe.onpaint=ot=>{const Ot=ot.changedElements;for(const En of u)Ot.includes(En.image)&&(En.needsUpdate=!0)},xe.requestPaint();return}let rt;try{rt=xe.getElementImageDefaultSize(he)}catch(ot){if(ot.name!=="InvalidStateError")throw ot;xe.requestPaint();return}const He=Math.ceil(rt.width),Pe=Math.ceil(rt.height);if(He===0||Pe===0)return;(Ae||C.__width!==He||C.__height!==Pe)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,He,Pe,0,s.RGBA,s.UNSIGNED_BYTE,null),C.__width=He,C.__height=Pe),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,he,{width:He,height:Pe}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ge.length>0){if(ye&&Ae){const xe=Oe(ge[0]);t.texStorage2D(s.TEXTURE_2D,je,B,xe.width,xe.height)}for(let xe=0,rt=ge.length;xe<rt;xe++)re=ge[xe],ye?Le&&t.texSubImage2D(s.TEXTURE_2D,xe,0,0,we,Fe,re):t.texImage2D(s.TEXTURE_2D,xe,B,we,Fe,re);b.generateMipmaps=!1}else if(ye){if(Ae){const xe=Oe(he);t.texStorage2D(s.TEXTURE_2D,je,B,xe.width,xe.height)}Le&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,we,Fe,he)}else t.texImage2D(s.TEXTURE_2D,0,B,we,Fe,he);T(b)&&b.mipmapsAutoUpdate===!0&&M(de),Te.__version=Se.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function me(C,b,Y){if(b.image.length!==6)return;const de=ae(C,b),le=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+Y);const Se=n.get(le);if(le.version!==Se.__version||de===!0){t.activeTexture(s.TEXTURE0+Y);const Te=ft.getPrimaries(ft.workingColorSpace),ce=b.colorSpace===Pi?null:ft.getPrimaries(b.colorSpace),he=b.colorSpace===Pi||Te===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const we=b.isCompressedTexture||b.image[0].isCompressedTexture,Fe=b.image[0]&&b.image[0].isDataTexture,B=[];for(let Pe=0;Pe<6;Pe++)!we&&!Fe?B[Pe]=y(b.image[Pe],!0,i.maxCubemapSize):B[Pe]=Fe?b.image[Pe].image:b.image[Pe],B[Pe]=Ue(b,B[Pe]);const re=B[0],ge=r.convert(b.format,b.colorSpace),ye=r.convert(b.type);let Ae=S(b.internalFormat,ge,ye,b.normalized,b.colorSpace);const Le=b.isVideoTexture!==!0,je=Se.__version===void 0||de===!0,xe=le.dataReady;let rt=_(b,re);j(s.TEXTURE_CUBE_MAP,b);let He;if(b.isDepthTexture){if(Ae=g(b.format===ui,b.type),je)if(Le)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ae,re.width,re.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ae,re.width,re.height,0,ge,ye,null)}else if(we){Le&&je&&t.texStorage2D(s.TEXTURE_CUBE_MAP,rt,Ae,re.width,re.height);for(let Pe=0;Pe<6;Pe++){He=B[Pe].mipmaps;for(let ot=0;ot<He.length;ot++){const Ot=He[ot];b.format!==xn?ge!==null?Le?xe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ot,0,0,Ot.width,Ot.height,ge,Ot.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ot,Ae,Ot.width,Ot.height,0,Ot.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ot,0,0,Ot.width,Ot.height,ge,ye,Ot.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ot,Ae,Ot.width,Ot.height,0,ge,ye,Ot.data)}}}else{if(He=b.mipmaps,Le&&je){He.length>0&&rt++;const Pe=Oe(B[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,rt,Ae,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(Fe){Le?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,B[Pe].width,B[Pe].height,ge,ye,B[Pe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ae,B[Pe].width,B[Pe].height,0,ge,ye,B[Pe].data);for(let ot=0;ot<He.length;ot++){const En=He[ot].image[Pe].image;Le?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ot+1,0,0,En.width,En.height,ge,ye,En.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ot+1,Ae,En.width,En.height,0,ge,ye,En.data)}}else{Le?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,ge,ye,B[Pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ae,ge,ye,B[Pe]);for(let ot=0;ot<He.length;ot++){const Ot=He[ot];Le?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ot+1,0,0,ge,ye,Ot.image[Pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ot+1,Ae,ge,ye,Ot.image[Pe])}}}T(b)&&b.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),Se.__version=le.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ve(C,b,Y,de,le,Se){const Te=r.convert(Y.format,Y.colorSpace),ce=r.convert(Y.type),he=S(Y.internalFormat,Te,ce,Y.normalized,Y.colorSpace),we=n.get(b),Fe=n.get(Y);if(Fe.__renderTarget=b,!we.__hasExternalTextures){const B=Math.max(1,b.width>>Se),re=Math.max(1,b.height>>Se);le===s.TEXTURE_3D||le===s.TEXTURE_2D_ARRAY?t.texImage3D(le,Se,he,B,re,b.depth,0,Te,ce,null):t.texImage2D(le,Se,he,B,re,0,Te,ce,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),fe(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,de,le,Fe.__webglTexture,0,Me(b)):(le===s.TEXTURE_2D||le>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,de,le,Fe.__webglTexture,Se),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ee(C,b,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,C),b.depthBuffer){const de=b.depthTexture,le=de&&de.isDepthTexture?de.type:null,Se=g(b.stencilBuffer,le),Te=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;fe(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Me(b),Se,b.width,b.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,Me(b),Se,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Se,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Te,s.RENDERBUFFER,C)}else{const de=b.textures;for(let le=0;le<de.length;le++){const Se=de[le],Te=r.convert(Se.format,Se.colorSpace),ce=r.convert(Se.type),he=S(Se.internalFormat,Te,ce,Se.normalized,Se.colorSpace);fe(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Me(b),he,b.width,b.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,Me(b),he,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,he,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function pe(C,b,Y){const de=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const le=n.get(b.depthTexture);le.__renderTarget=b;const Se=de?b.depthTexture.image[0]:b.depthTexture.image;(!le.__webglTexture||Se.width!==b.width||Se.height!==b.height)&&(Se.width=b.width,Se.height=b.height,b.depthTexture.needsUpdate=!0),de?U(b.depthTexture,0):K(b.depthTexture,0);const Te=le.__webglTexture,ce=Me(b),he=de?s.TEXTURE_CUBE_MAP_POSITIVE_X+Y:s.TEXTURE_2D,we=b.depthTexture.format===ui?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===xi)fe(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,we,he,Te,0,ce):s.framebufferTexture2D(s.FRAMEBUFFER,we,he,Te,0);else if(b.depthTexture.format===ui)fe(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,we,he,Te,0,ce):s.framebufferTexture2D(s.FRAMEBUFFER,we,he,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(C){const b=n.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const de=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),de){const le=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,de.removeEventListener("dispose",le)};de.addEventListener("dispose",le),b.__depthDisposeCallback=le}b.__boundDepthTexture=de}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(Y)for(let de=0;de<6;de++)pe(b.__webglFramebuffer[de],C,de);else C.texture.mipmaps.length>0?pe(b.__webglFramebuffer[0],C,0):pe(b.__webglFramebuffer,C,0);else if(Y){b.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[de]),b.__webglDepthbuffer[de]===void 0)b.__webglDepthbuffer[de]=s.createRenderbuffer(),Ee(b.__webglDepthbuffer[de],C,!1);else{const le=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=b.__webglDepthbuffer[de];s.bindRenderbuffer(s.RENDERBUFFER,Se),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,Se)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Ee(b.__webglDepthbuffer,C,!1);else{const le=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Se),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,Se)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Je(C,b,Y){const de=n.get(C);b!==void 0&&ve(de.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&$e(C)}function it(C){const b=C.texture,Y=n.get(C),de=n.get(b);C.addEventListener("dispose",F),R(C);const le=C.textures,Se=C.isWebGLCubeRenderTarget===!0,Te=le.length>1;if(Te||(de.__webglTexture===void 0&&(de.__webglTexture=s.createTexture()),de.__version=b.version,a.memory.textures++),Se){Y.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(b.mipmaps.length>0){Y.__webglFramebuffer[ce]=[];for(let he=0;he<b.mipmaps.length;he++)Y.__webglFramebuffer[ce][he]=s.createFramebuffer()}else Y.__webglFramebuffer[ce]=s.createFramebuffer()}else{if(b.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ce=0;ce<b.mipmaps.length;ce++)Y.__webglFramebuffer[ce]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(Te)for(let ce=0,he=le.length;ce<he;ce++){const we=n.get(le[ce]);we.__webglTexture===void 0&&(we.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&fe(C)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ce=0;ce<le.length;ce++){const he=le[ce];Y.__webglColorRenderbuffer[ce]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[ce]);const we=r.convert(he.format,he.colorSpace),Fe=r.convert(he.type),B=S(he.internalFormat,we,Fe,he.normalized,he.colorSpace,C.isXRRenderTarget===!0),re=Me(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,re,B,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,Y.__webglColorRenderbuffer[ce])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),Ee(Y.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Se){t.bindTexture(s.TEXTURE_CUBE_MAP,de.__webglTexture),j(s.TEXTURE_CUBE_MAP,b);for(let ce=0;ce<6;ce++)if(b.mipmaps.length>0)for(let he=0;he<b.mipmaps.length;he++)ve(Y.__webglFramebuffer[ce][he],C,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,he);else ve(Y.__webglFramebuffer[ce],C,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);T(b)?M(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let ce=0,he=le.length;ce<he;ce++){const we=le[ce],Fe=n.get(we);let B=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(B=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(B,Fe.__webglTexture),j(B,we),ve(Y.__webglFramebuffer,C,we,s.COLOR_ATTACHMENT0+ce,B,0),T(we)&&M(B)}t.unbindTexture()}else{let ce=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ce=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,de.__webglTexture),j(ce,b),b.mipmaps.length>0)for(let he=0;he<b.mipmaps.length;he++)ve(Y.__webglFramebuffer[he],C,b,s.COLOR_ATTACHMENT0,ce,he);else ve(Y.__webglFramebuffer,C,b,s.COLOR_ATTACHMENT0,ce,0);T(b)?M(ce):b.mipmaps.length>0&&s.texParameteri(ce,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&$e(C)}function H(C){const b=C.textures;for(let Y=0,de=b.length;Y<de;Y++){const le=b[Y];if(T(le)&&le.mipmapsAutoUpdate===!0){const Se=w(C),Te=n.get(le).__webglTexture;t.bindTexture(Se,Te),M(Se),t.unbindTexture()}}}const xt=[];function ue(C){if(C.samples>0){if(fe(C)===!1){const b=C.textures,Y=C.width,de=C.height;let le=s.COLOR_BUFFER_BIT;const Se=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=n.get(C),ce=b.length>1;if(ce)for(let we=0;we<b.length;we++)t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let we=0;we<b.length;we++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(le|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(le|=s.STENCIL_BUFFER_BIT)),ce){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);const Fe=n.get(b[we]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Fe,0)}s.blitFramebuffer(0,0,Y,de,0,0,Y,de,le,s.NEAREST),l===!0&&(xt.length=0,xt.push(s.COLOR_ATTACHMENT0+we),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&xt.push(Se),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,xt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ce)for(let we=0;we<b.length;we++){t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);const Fe=n.get(b[we]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,Fe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const b=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Me(C){return Math.min(i.maxSamples,C.samples)}function fe(C){const b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Qe(C){const b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Ue(C,b){const Y=C.colorSpace,de=C.format,le=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==un&&Y!==Pi&&(ft.getTransfer(Y)===Mt?(de!==xn||le!==hn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",Y)),b}function Oe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=We,this.resetTextureUnits=oe,this.getTextureUnits=be,this.setTextureUnits=_e,this.setTexture2D=K,this.setTexture2DArray=P,this.setTexture3D=I,this.setTextureCube=U,this.rebindTextures=Je,this.setupRenderTarget=it,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=fe,this.dispose=V}function D_(s,e){function t(n,i=Pi){let r;const a=ft.getTransfer(i);if(n===hn)return s.UNSIGNED_BYTE;if(n===ql)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Yl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Xu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===qu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gu)return s.BYTE;if(n===Wu)return s.SHORT;if(n===dr)return s.UNSIGNED_SHORT;if(n===Xl)return s.INT;if(n===Bn)return s.UNSIGNED_INT;if(n===Qt)return s.FLOAT;if(n===qt)return s.HALF_FLOAT;if(n===Yu)return s.ALPHA;if(n===Ku)return s.RGB;if(n===xn)return s.RGBA;if(n===xi)return s.DEPTH_COMPONENT;if(n===ui)return s.DEPTH_STENCIL;if(n===Wa)return s.RED;if(n===Kl)return s.RED_INTEGER;if(n===vi)return s.RG;if(n===Zl)return s.RG_INTEGER;if(n===$l)return s.RGBA_INTEGER;if(n===_a||n===Ma||n===ya||n===Sa)if(a===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===il||n===sl||n===rl||n===al)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ol||n===ll||n===cl||n===hl||n===ul||n===Ca||n===fl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ol||n===ll)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===hl)return r.COMPRESSED_R11_EAC;if(n===ul)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ca)return r.COMPRESSED_RG11_EAC;if(n===fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===dl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l||n===Ml||n===yl||n===Sl||n===bl||n===Tl||n===wl||n===El)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ml)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_l)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ml)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Al||n===Rl||n===Cl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Al)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ll||n===Pl||n===La||n===Nl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ws?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const U_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class O_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new hf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new wt({vertexShader:U_,fragmentShader:F_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new Ka(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class z_ extends is{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null;const v=typeof XRWebGLBinding<"u",m=new O_,x={},y=t.getContextAttributes();let T=null,M=null;const w=[],S=[],g=new Ie;let _=null,R=null;const A=new rn;A.viewport=new mt;const D=new rn;D.viewport=new mt;const F=[A,D],z=new Dm;let W=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let K=w[ne];return K===void 0&&(K=new lo,w[ne]=K),K.getTargetRaySpace()},this.getControllerGrip=function(ne){let K=w[ne];return K===void 0&&(K=new lo,w[ne]=K),K.getGripSpace()},this.getHand=function(ne){let K=w[ne];return K===void 0&&(K=new lo,w[ne]=K),K.getHandSpace()};function X(ne){const K=S.indexOf(ne.inputSource);if(K===-1)return;const P=w[K];P!==void 0&&(P.update(ne.inputSource,ne.frame,c||a),P.dispatchEvent({type:ne.type,data:ne.inputSource}))}function G(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",J);for(let ne=0;ne<w.length;ne++){const K=S[ne];K!==null&&(S[ne]=null,w[ne].disconnect(K))}W=null,V=null,m.reset();for(const ne in x)delete x[ne];if(e.setRenderTarget(T),d=null,f=null,u=null,i=null,M=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(g.width,g.height,!1),R!==null){const ne=R.camera;ne.fov=R.fov,ne.zoom=R.zoom,ne.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(ne){if(i=ne,i!==null){if(T=e.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",G),i.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let P=null,I=null,U=null;y.depth&&(U=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,P=y.stencil?ui:xi,I=y.stencil?ws:Bn);const N={colorFormat:t.RGBA8,depthFormat:U,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(N),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Nt(f.textureWidth,f.textureHeight,{format:xn,type:hn,depthTexture:new Fi(f.textureWidth,f.textureHeight,I,void 0,void 0,void 0,void 0,void 0,void 0,P),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const P={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,P),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Nt(d.framebufferWidth,d.framebufferHeight,{format:xn,type:hn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),We.setContext(i),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(ne){for(let K=0;K<ne.removed.length;K++){const P=ne.removed[K],I=S.indexOf(P);I>=0&&(S[I]=null,w[I].disconnect(P))}for(let K=0;K<ne.added.length;K++){const P=ne.added[K];let I=S.indexOf(P);if(I===-1){for(let N=0;N<w.length;N++)if(N>=S.length){S.push(P),I=N;break}else if(S[N]===null){S[N]=P,I=N;break}if(I===-1)break}const U=w[I];U&&U.connect(P)}}function ee(ne,K){K===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(K.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(i===null)return;let K=ne.near,P=ne.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(P=m.depthFar)),z.near=D.near=A.near=K,z.far=D.far=A.far=P,(W!==z.near||V!==z.far)&&(i.updateRenderState({depthNear:z.near,depthFar:z.far}),W=z.near,V=z.far),z.layers.mask=ne.layers.mask|6,A.layers.mask=z.layers.mask&-5,D.layers.mask=z.layers.mask&-3;const I=ne.parent,U=z.cameras;ee(z,I);for(let N=0;N<U.length;N++)ee(U[N],I);z.projectionMatrix.copy(A.projectionMatrix),z.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&ne.isPerspectiveCamera&&(R={camera:ne,fov:ne.fov,zoom:ne.zoom}),oe(ne,z,I)};function oe(ne,K,P){P===null?ne.matrix.copy(K.matrixWorld):(ne.matrix.copy(P.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(K.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(K.projectionMatrix),ne.projectionMatrixInverse.copy(K.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Es*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(ne){l=ne,f!==null&&(f.fixedFoveation=ne),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(ne){return x[ne]};let be=null;function _e(ne,K){if(h=K.getViewerPose(c||a),p=K,h!==null){const P=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let I=!1;P.length!==z.cameras.length&&(z.cameras.length=0,I=!0);for(let L=0;L<P.length;L++){const j=P[L];let ae=null;if(d!==null)ae=d.getViewport(j);else{const ie=u.getViewSubImage(f,j);ae=ie.viewport,L===0&&(e.setRenderTargetTextures(M,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(M))}let Z=F[L];Z===void 0&&(Z=new rn,Z.layers.enable(L),Z.viewport=new mt,F[L]=Z),Z.matrix.fromArray(j.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(j.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(ae.x,ae.y,ae.width,ae.height),L===0&&(z.matrix.copy(Z.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),I===!0&&z.cameras.push(Z)}const U=i.enabledFeatures;if(U&&U.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const L=u.getDepthInformation(P[0]);L&&L.isValid&&L.texture&&m.init(L,i.renderState)}if(U&&U.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let L=0;L<P.length;L++){const j=P[L].camera;if(j){let ae=x[j];ae||(ae=new hf,x[j]=ae);const Z=u.getCameraImage(j);ae.sourceTexture=Z}}}}for(let P=0;P<w.length;P++){const I=S[P],U=w[P];I!==null&&U!==void 0&&U.update(I,K,c||a)}be&&be(ne,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),p=null}const We=new wf;We.setAnimationLoop(_e),this.setAnimationLoop=function(ne){be=ne},this.dispose=function(){}}}const B_=new qe,Ff=new st;Ff.set(-1,0,0,0,1,0,0,0,1);function k_(s,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Mf(s)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function i(m,x,y,T,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&d(m,x,M)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),v(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?l(m,x,y,T):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===an&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===an&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);const y=e.get(x),T=y.envMap,M=y.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(B_.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ff),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,y,T){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=T*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,y){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===an&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function v(m,x){const y=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function V_(s,e,t,n){let i={},r={};function a(y,T){const M=T.program;n.uniformBlockBinding(y,M,i[y.id])}function o(y,T){let M=i[y.id];M===void 0&&(p(y),M=l(y),i[y.id]=M,y.addEventListener("dispose",m));const w=T.program;n.updateUBOMapping(y,w);const S=e.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){const T=s.createBuffer(),M=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,M,w),s.bindBuffer(s.UNIFORM_BUFFER,null),T}function c(y){const T=i[y.id],M=y.uniforms,w=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let S=0,g=M.length;S<g;S++){const _=M[S];if(Array.isArray(_))for(let R=0,A=_.length;R<A;R++)h(_[R],S,R,w);else h(_,S,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,T,M,w){if(f(y,T,M,w)===!0){const S=y.__offset,g=y.value;if(Array.isArray(g)){let _=0;for(let R=0;R<g.length;R++){const A=g[R],D=v(A,!0);u(A,y.__data,_),_+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,y.__data)}}function u(y,T,M){typeof y=="number"||typeof y=="boolean"?T[M]=y:y.isMatrix3?(T[M]=y.elements[0],T[M+1]=y.elements[1],T[M+2]=y.elements[2],T[M+3]=0,T[M+4]=y.elements[3],T[M+5]=y.elements[4],T[M+6]=y.elements[5],T[M+7]=0,T[M+8]=y.elements[6],T[M+9]=y.elements[7],T[M+10]=y.elements[8],T[M+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-M),M):y.toArray(T,M)}function f(y,T,M,w){const S=y.value,g=T+"_"+M;if(Array.isArray(S)){w[g]===void 0&&(w[g]=[]);const _=w[g];let R=!1;for(let A=0;A<S.length;A++)d(S[A],_,A)===!0&&(R=!0);return R}return d(S,w,g)}function d(y,T,M){if(T[M]===void 0)return typeof y=="number"||typeof y=="boolean"?T[M]=y:ArrayBuffer.isView(y)?T[M]=y.slice():T[M]=y.clone(),!0;{const w=T[M];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return T[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){const T=y.uniforms;let M=0;const w=16;for(let g=0,_=T.length;g<_;g++){const R=Array.isArray(T[g])?T[g]:[T[g]];for(let A=0,D=R.length;A<D;A++){const F=R[A],z=Array.isArray(F.value)?F.value:[F.value],W=Array.isArray(T[g])||Array.isArray(F.value);let V=M;for(let G=0,J=z.length;G<J;G++){const ee=z[G],oe=v(ee,W),be=M%w,_e=be%oe.boundary,We=be+_e;M+=_e,We!==0&&w-We<oe.storage&&(M+=w-We),G===0&&(V=M),M+=oe.storage}const X=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new X((M-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}const S=M%w;return S>0&&(M+=w-S),y.__size=M,y.__cache={},this}function v(y,T){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){const T=y.target;T.removeEventListener("dispose",m),s.deleteBuffer(i[T.id]),delete i[T.id],delete r[T.id]}function x(){for(const y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:a,update:o,dispose:x}}const H_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let qn=null;function G_(){return qn===null&&(qn=new Ya(H_,16,16,vi,qt),qn.name="DFG_LUT",qn.minFilter=Ct,qn.magFilter=Ct,qn.wrapS=Jn,qn.wrapT=Jn,qn.generateMipmaps=!1,qn.needsUpdate=!0),qn}class W_{constructor(e={}){const{canvas:t=Pd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=hn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const v=d,m=new Set([$l,Zl,Kl]),x=new Set([hn,Bn,dr,ws,ql,Yl]),y=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let w=null,S=null;const g=[],_=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let D=!1,F=null,z=null,W=null,V=null;this._outputColorSpace=Yt;let X=0,G=0,J=null,ee=-1,oe=null;const be=new mt,_e=new mt;let We=null;const ne=new nt(0);let K=0,P=t.width,I=t.height,U=1,N=null,O=null;const L=new mt(0,0,P,I),j=new mt(0,0,P,I);let ae=!1;const Z=new vr,ie=new ac;let se=!1,me=!1;const ve=new qe,Ee=new k,pe=new mt,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Je=!1;function it(){return J===null?U:1}let H=n;function xt(E,q){return t.getContext(E,q)}let ue,Me,fe,Qe,Ue,Oe,C,b,Y,de,le,Se,Te,ce,he,we,Fe,B,re,ge,ye,Ae,Le;try{const E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Wl}`),t.addEventListener("webglcontextlost",rt,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),H===null){const q="webgl2";if(H=xt(q,E),H===null)throw xt(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(E){throw t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),tt("WebGLRenderer: "+E.message),E}function je(){ue=new Yx(H),ue.init(),ye=new D_(H,ue),Me=new Fx(H,ue,e,ye),fe=new N_(H,ue),Me.reversedDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),z=H.createFramebuffer(),W=H.createFramebuffer(),V=H.createFramebuffer(),Qe=new $x(H),Ue=new v_,Oe=new I_(H,ue,fe,Ue,Me,ye,Qe),C=new qx(A),b=new Km(H),Ae=new Dx(H,b),Y=new Kx(H,b,Qe,Ae),de=new Qx(H,Y,b,Ae,Qe),B=new Jx(H,Me,Oe),he=new Ox(Ue),le=new x_(A,C,ue,Me,Ae,he),Se=new k_(A,Ue),Te=new M_,ce=new E_(ue),Fe=new Ix(A,C,fe,de,p,l),we=new P_(A,de,Me),Le=new V_(H,Qe,Me,fe),re=new Ux(H,ue,Qe),ge=new Zx(H,ue,Qe),Qe.programs=le.programs,A.capabilities=Me,A.extensions=ue,A.properties=Ue,A.renderLists=Te,A.shadowMap=we,A.state=fe,A.info=Qe}v!==hn&&(R=new ev(v,t.width,t.height,o,i,r));const xe=new z_(A,H);this.xr=xe,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const E=ue.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ue.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(E){E===void 0||E===U||(U=E,this.setSize(P,I,!1))},this.getSize=function(E){return E.set(P,I)},this.setSize=function(E,q,te=!0){if(xe.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}P=E,I=q,t.width=Math.floor(E*U),t.height=Math.floor(q*U),te===!0&&(t.style.width=E+"px",t.style.height=q+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,E,q)},this.getDrawingBufferSize=function(E){return E.set(P*U,I*U).floor()},this.setDrawingBufferSize=function(E,q,te){P=E,I=q,U=te,t.width=Math.floor(E*te),t.height=Math.floor(q*te),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,E,q)},this.setEffects=function(E){if(v===hn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let q=0;q<E.length;q++)if(E[q].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(be)},this.getViewport=function(E){return E.copy(L)},this.setViewport=function(E,q,te,$){E.isVector4?L.set(E.x,E.y,E.z,E.w):L.set(E,q,te,$),fe.viewport(be.copy(L).multiplyScalar(it()).round())},this.getScissor=function(E){return E.copy(j)},this.setScissor=function(E,q,te,$){E.isVector4?j.set(E.x,E.y,E.z,E.w):j.set(E,q,te,$),fe.scissor(_e.copy(j).multiplyScalar(it()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(E){fe.setScissorTest(ae=E)},this.setOpaqueSort=function(E){N=E},this.setTransparentSort=function(E){O=E},this.getClearColor=function(E){return E.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(E=!0,q=!0,te=!0){let $=0;if(E){let Q=!1;if(J!==null){const Re=J.texture.format;Q=m.has(Re)}if(Q){const Re=J.texture.type,ze=x.has(Re),Ce=Fe.getClearColor(),De=Fe.getClearAlpha(),Ye=Ce.r,et=Ce.g,dt=Ce.b;ze?(y[0]=Ye,y[1]=et,y[2]=dt,y[3]=De,H.clearBufferuiv(H.COLOR,0,y)):(T[0]=Ye,T[1]=et,T[2]=dt,T[3]=De,H.clearBufferiv(H.COLOR,0,T))}else $|=H.COLOR_BUFFER_BIT}q&&($|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&($|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&H.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),R!==null&&R.dispose(),Fe.dispose(),Te.dispose(),ce.dispose(),Oe.dispose(),Ue.dispose(),C.dispose(),de.dispose(),Y.dispose(),Ae.dispose(),Le.dispose(),le.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Ac),xe.removeEventListener("sessionend",Rc),zi.stop()};function rt(E){E.preventDefault(),Na("WebGLRenderer: Context Lost."),D=!0}function He(){Na("WebGLRenderer: Context Restored."),D=!1;const E=Qe.autoReset,q=we.enabled,te=we.autoUpdate,$=we.needsUpdate,Q=we.type;je(),Qe.autoReset=E,we.enabled=q,we.autoUpdate=te,we.needsUpdate=$,we.type=Q}function Pe(E){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ot(E){const q=E.target;q.removeEventListener("dispose",ot),Ot(q)}function Ot(E){En(E),Ue.remove(E)}function En(E){const q=Ue.get(E).programs;q!==void 0&&(q.forEach(function(te){le.releaseProgram(te)}),(E.isShaderMaterial||E.isNodeMaterial)&&le.releaseShaderCache(E))}this.renderBufferDirect=function(E,q,te,$,Q,Re){q===null&&(q=$e);const ze=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ce=$f(E,q,te,$,Q);fe.setMaterial($,ze);let De=te.index,Ye=1;if($.wireframe===!0){if(De=Y.getWireframeAttribute(te),De===void 0)return;Ye=2}const et=te.drawRange,dt=te.attributes.position;let Ve=et.start*Ye,ht=(et.start+et.count)*Ye;Re!==null&&(Ve=Math.max(Ve,Re.start*Ye),ht=Math.min(ht,(Re.start+Re.count)*Ye)),De!==null?(Ve=Math.max(Ve,0),ht=Math.min(ht,De.count)):dt!=null&&(Ve=Math.max(Ve,0),ht=Math.min(ht,dt.count));const Dt=ht-Ve;if(Dt<0||Dt===1/0)return;Ae.setup(Q,$,Ce,te,De);let Tt,St=re;if(De!==null&&(Tt=b.get(De),St=ge,St.setIndex(Tt)),Q.isMesh)$.wireframe===!0?(fe.setLineWidth($.wireframeLinewidth*it()),St.setMode(H.LINES)):St.setMode(H.TRIANGLES);else if(Q.isLine){let Kt=$.linewidth;Kt===void 0&&(Kt=1),fe.setLineWidth(Kt*it()),Q.isLineSegments?St.setMode(H.LINES):Q.isLineLoop?St.setMode(H.LINE_LOOP):St.setMode(H.LINE_STRIP)}else Q.isPoints?St.setMode(H.POINTS):Q.isSprite&&St.setMode(H.TRIANGLES);if(Q.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))St.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Kt=Q._multiDrawStarts,Be=Q._multiDrawCounts,en=Q._multiDrawCount,_t=De?b.get(De).bytesPerElement:1,Bi=Ue.get($).currentProgram.getUniforms();for(let Zt=0;Zt<en;Zt++)Bi.setValue(H,"_gl_DrawID",Zt),St.render(Kt[Zt]/_t,Be[Zt])}else if(Q.isInstancedMesh)St.renderInstances(Ve,Dt,Q.count);else if(te.isInstancedBufferGeometry){const Kt=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Be=Math.min(te.instanceCount,Kt);St.renderInstances(Ve,Dt,Be)}else St.render(Ve,Dt)};function Ec(E,q,te,$){F!==null&&E.isNodeMaterial&&F.setObject($,E),se===!0&&he.setState(E,te,!1),E.transparent===!0&&E.side===Ut&&E.forceSinglePass===!1?(E.side=an,E.needsUpdate=!0,ks(E,q,$),E.side=gi,E.needsUpdate=!0,ks(E,q,$),E.side=Ut):ks(E,q,$)}this.compile=function(E,q,te=null){te===null&&(te=E),F!==null&&F.renderStart(E,q,te),S=ce.get(te),S.init(q),_.push(S),te.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),E!==te&&E.traverseVisible(function(Q){Q.isLight&&Q.layers.test(q.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),me=this.localClippingEnabled,se=he.init(this.clippingPlanes,me),se===!0&&he.setGlobalState(this.clippingPlanes,q),F!==null&&we.render(S.state.shadowsArray,te,q);const $=new Set;return E.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Re=Q.material;if(Re)if(Array.isArray(Re))for(let ze=0;ze<Re.length;ze++){const Ce=Re[ze];Ec(Ce,te,q,Q),$.add(Ce)}else Ec(Re,te,q,Q),$.add(Re)}),S=_.pop(),F!==null&&F.renderEnd(),$},this.compileAsync=function(E,q,te=null){const $=this.compile(E,q,te);return new Promise(Q=>{function Re(){if($.forEach(function(ze){const De=Ue.get(ze).currentProgram;(De===void 0||De.isReady())&&$.delete(ze)}),$.size===0){Q(E);return}setTimeout(Re,10)}ue.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Ja=null;function Kf(E){Ja&&Ja(E)}function Ac(){zi.stop()}function Rc(){zi.start()}const zi=new wf;zi.setAnimationLoop(Kf),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(E){Ja=E,xe.setAnimationLoop(E),E===null?zi.stop():zi.start()},xe.addEventListener("sessionstart",Ac),xe.addEventListener("sessionend",Rc),this.render=function(E,q){if(q!==void 0&&q.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(E,q);const te=xe.enabled===!0&&xe.isPresenting===!0,$=R!==null&&(J===null||te)&&R.begin(A,J);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(q),q=xe.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,q,J),S=ce.get(E,_.length),S.init(q),S.state.textureUnits=Oe.getTextureUnits(),_.push(S),ve.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?ie.setFromArrayCamera(q):Z.setFromProjectionMatrix(ve,Un,q.reversedDepth),me=this.localClippingEnabled,se=he.init(this.clippingPlanes,me),w=Te.get(E,g.length),w.init(),g.push(w),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){const ze=A.xr.getDepthSensingMesh();ze!==null&&Qa(ze,q,-1/0,A.sortObjects)}Qa(E,q,0,A.sortObjects),w.finish(),F!==null&&F.updateLights(S.state.lightsArray),A.sortObjects===!0&&w.sort(N,O),Je=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Je&&Fe.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),se===!0&&he.beginShadows();const Q=S.state.shadowsArray;if(we.render(Q,E,q),se===!0&&he.endShadows(),($&&R.hasRenderPass())===!1){const ze=w.opaque,Ce=w.transmissive;if(S.setupLights(),q.isArrayCamera){const De=q.cameras;if(Ce.length>0)for(let Ye=0,et=De.length;Ye<et;Ye++){const dt=De[Ye];Lc(ze,Ce,E,dt)}Je&&Fe.render(E);for(let Ye=0,et=De.length;Ye<et;Ye++){const dt=De[Ye];Cc(w,E,dt,dt.viewport)}}else Ce.length>0&&Lc(ze,Ce,E,q),Je&&Fe.render(E),Cc(w,E,q)}J!==null&&G===0&&(Oe.updateMultisampleRenderTarget(J),Oe.updateRenderTargetMipmap(J)),$&&R.end(A),E.isScene===!0&&E.onAfterRender(A,E,q),Ae.resetDefaultState(),ee=-1,oe=null,_.pop(),_.length>0?(S=_[_.length-1],Oe.setTextureUnits(S.state.textureUnits),se===!0&&he.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,F!==null&&F.renderEnd()};function Qa(E,q,te,$){if(E.visible===!1)return;if(E.layers.test(q.layers)){if(E.isGroup)te=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(q);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){const ze=q.isArrayCamera?ie:Z;if(!E.frustumCulled||E.intersectsFrustum(ze)){$&&pe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ve);const Ce=de.update(E),De=E.material;De.visible&&w.push(E,Ce,De,te,pe.z,null,q)}}else if(E.isMesh||E.isLine||E.isPoints){const ze=q.isArrayCamera?ie:Z;if(!E.frustumCulled||E.intersectsFrustum(ze)){const Ce=de.update(E),De=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),pe.copy(E.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),pe.copy(Ce.boundingSphere.center)),pe.applyMatrix4(E.matrixWorld).applyMatrix4(ve)),Array.isArray(De)){const Ye=Ce.groups;for(let et=0,dt=Ye.length;et<dt;et++){const Ve=Ye[et],ht=De[Ve.materialIndex];ht&&ht.visible&&w.push(E,Ce,ht,te,pe.z,Ve,q)}}else De.visible&&w.push(E,Ce,De,te,pe.z,null,q)}}}const Re=E.children;for(let ze=0,Ce=Re.length;ze<Ce;ze++)Qa(Re[ze],q,te,$)}function Cc(E,q,te,$){const{opaque:Q,transmissive:Re,transparent:ze}=E;S.setupLightsView(te),se===!0&&he.setGlobalState(A.clippingPlanes,te),$&&fe.viewport(be.copy($)),Q.length>0&&Ar(Q,q,te),Re.length>0&&Ar(Re,q,te),ze.length>0&&Ar(ze,q,te),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Lc(E,q,te,$){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[$.id]===void 0){const Ve=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[$.id]=new Nt(1,1,{generateMipmaps:!0,type:Ve?qt:hn,minFilter:wn,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}const Re=S.state.transmissionRenderTarget[$.id],ze=$.viewport||be;Re.setSize(ze.z*A.transmissionResolutionScale,ze.w*A.transmissionResolutionScale);const Ce=A.getRenderTarget(),De=A.getActiveCubeFace(),Ye=A.getActiveMipmapLevel();A.setRenderTarget(Re),A.getClearColor(ne),K=A.getClearAlpha(),K<1&&A.setClearColor(16777215,.5),A.clear(),Je&&Fe.render(te);const et=A.toneMapping;A.toneMapping=pi;const dt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),S.setupLightsView($),se===!0&&he.setGlobalState(A.clippingPlanes,$),Ar(E,te,$),Oe.updateMultisampleRenderTarget(Re),Oe.updateRenderTargetMipmap(Re),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let ht=0,Dt=q.length;ht<Dt;ht++){const Tt=q[ht],{object:St,geometry:Kt,material:Be,group:en}=Tt;if(Be.side===Ut&&St.layers.test($.layers)){const _t=Be.side;Be.side=an,Be.needsUpdate=!0,Pc(St,te,$,Kt,Be,en),Be.side=_t,Be.needsUpdate=!0,Ve=!0}}Ve===!0&&(Oe.updateMultisampleRenderTarget(Re),Oe.updateRenderTargetMipmap(Re))}A.setRenderTarget(Ce,De,Ye),A.setClearColor(ne,K),dt!==void 0&&($.viewport=dt),A.toneMapping=et}function Ar(E,q,te){const $=q.isScene===!0?q.overrideMaterial:null;for(let Q=0,Re=E.length;Q<Re;Q++){const ze=E[Q],{object:Ce,geometry:De,group:Ye}=ze;let et=ze.material;et.allowOverride===!0&&$!==null&&(et=$),Ce.layers.test(te.layers)&&Pc(Ce,q,te,De,et,Ye)}}function Pc(E,q,te,$,Q,Re){F!==null&&Q.isNodeMaterial&&F.setObject(E,Q),E.onBeforeRender(A,q,te,$,Q,Re),E.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Q.onBeforeRender(A,q,te,$,E,Re),Q.transparent===!0&&Q.side===Ut&&Q.forceSinglePass===!1?(Q.side=an,Q.needsUpdate=!0,A.renderBufferDirect(te,q,$,Q,E,Re),Q.side=gi,Q.needsUpdate=!0,A.renderBufferDirect(te,q,$,Q,E,Re),Q.side=Ut):A.renderBufferDirect(te,q,$,Q,E,Re),E.onAfterRender(A,q,te,$,Q,Re)}function Nc(E){let q=0;for(const te of E)te.texture!==null&&q++;return q}function ks(E,q,te){q.isScene!==!0&&(q=$e);const $=Ue.get(E),Q=S.state.lights,Re=S.state.shadowsArray,ze=Q.state.version,Ce=le.getParameters(E,Q.state,Re,q,te,S.state.lightProbeGridArray),De=le.getProgramCacheKey(Ce);let Ye=$.programs;$.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?q.environment:null,$.fog=q.fog;const et=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;$.envMap=C.get(E.envMap||$.environment,et),$.envMapRotation=$.environment!==null&&E.envMap===null?q.environmentRotation:E.envMapRotation,Ye===void 0&&(E.addEventListener("dispose",ot),Ye=new Map,$.programs=Ye,$.programVariants=new Map);let dt=Ye.get(De);if(dt!==void 0){if($.currentProgram===dt&&$.lightsStateVersion===ze)return Dc(E,Ce),dt}else Ce.uniforms=le.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,te,Ce),E.onBeforeCompile(Ce,A),dt=le.acquireProgram(Ce,De),Ye.set(De,dt),$.uniforms=Ce.uniforms;const Ve=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ve.clippingPlanes=he.uniform),Dc(E,Ce),$.needsLights=Qf(E),$.lightsStateVersion=ze,$.needsLights&&(Ve.ambientLightColor.value=Q.state.ambient,Ve.sunLights.value=Q.state.sun,Ve.sunLightShadows.value=Q.state.sunShadow,Ve.directionalLights.value=Q.state.directional,Ve.directionalLightShadows.value=Q.state.directionalShadow,Ve.spotLights.value=Q.state.spot,Ve.spotLightShadows.value=Q.state.spotShadow,Ve.rectAreaLights.value=Q.state.rectArea,Ve.ltc_1.value=Q.state.rectAreaLTC1,Ve.ltc_2.value=Q.state.rectAreaLTC2,Ve.pointLights.value=Q.state.point,Ve.pointLightShadows.value=Q.state.pointShadow,Ve.hemisphereLights.value=Q.state.hemi,Ve.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ve.sunShadowCascade.value=Q.state.sunShadowCascade,Ve.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ve.spotLightMatrix.value=Q.state.spotLightMatrix,Ve.spotLightMap.value=Q.state.spotLightMap,Ve.pointShadowMatrix.value=Q.state.pointShadowMatrix),$.numLightProbeGrids=Nc(S.state.lightProbeGridArray),$.currentProgram=dt,$.uniformsList=null,dt}function Zf(E,q,te,$,Q){const Re=Ue.get(E),ze=Re.currentProgram.id+","+$+","+Q;let Ce=Re.programVariants.get(ze);return Ce===void 0?(Ce=ks(E,q,te),Re.programVariants.set(ze,Ce)):(Re.currentProgram=Ce,Re.uniformsList=null,Re.outputColorSpace=$,Re.toneMapping=Q),Ce}function Ic(E){if(E.uniformsList===null){const q=E.currentProgram.getUniforms();E.uniformsList=ba.seqWithValue(q.seq,E.uniforms)}return E.uniformsList}function Dc(E,q){const te=Ue.get(E);te.outputColorSpace=q.outputColorSpace,te.batching=q.batching,te.batchingColor=q.batchingColor,te.instancing=q.instancing,te.instancingColor=q.instancingColor,te.instancingMorph=q.instancingMorph,te.skinning=q.skinning,te.morphTargets=q.morphTargets,te.morphNormals=q.morphNormals,te.morphColors=q.morphColors,te.morphTargetsCount=q.morphTargetsCount,te.numClippingPlanes=q.numClippingPlanes,te.numIntersection=q.numClipIntersection,te.vertexAlphas=q.vertexAlphas,te.vertexTangents=q.vertexTangents,te.toneMapping=q.toneMapping}function $f(E,q,te,$,Q){q.isScene!==!0&&(q=$e),Oe.resetTextureUnits();const Re=q.fog,ze=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?q.environment:null,Ce=J===null?A.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ft.workingColorSpace,De=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ye=C.get($.envMap||ze,De),et=$.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,dt=!!te.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ve=!!te.morphAttributes.position,ht=!!te.morphAttributes.normal,Dt=!!te.morphAttributes.color;let Tt=pi;$.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Tt=A.toneMapping);const St=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Kt=St!==void 0?St.length:0,Be=Ue.get($),en=S.state.lights;if(se===!0&&(me===!0||E!==oe)){const Et=E===oe&&$.id===ee;he.setState($,E,Et)}let _t=!1,Bi=!1;$.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==en.state.version||Q.isBatchedMesh&&Be.batching===!1||!Q.isBatchedMesh&&Be.batching===!0||Q.isBatchedMesh&&Be.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Be.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Be.instancing===!1||!Q.isInstancedMesh&&Be.instancing===!0||Q.isSkinnedMesh&&Be.skinning===!1||!Q.isSkinnedMesh&&Be.skinning===!0||Q.isInstancedMesh&&Be.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Be.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Be.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Be.instancingMorph===!1&&Q.morphTexture!==null||Be.envMap!==Ye||$.fog===!0&&Be.fog!==Re||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==he.numPlanes||Be.numIntersection!==he.numIntersection)||Be.vertexAlphas!==et||Be.vertexTangents!==dt||Be.morphTargets!==Ve||Be.morphNormals!==ht||Be.morphColors!==Dt||Be.morphTargetsCount!==Kt||Be.numLightProbeGrids!==Nc(S.state.lightProbeGridArray)?_t=!0:(Be.outputColorSpace!==Ce||Be.toneMapping!==Tt)&&(Bi=!0):(_t=!0,Be.__version=$.version);let Zt=Be.currentProgram;(_t===!0||Bi===!0)&&(Zt=Bi===!0?Zf($,q,Q,Ce,Tt):ks($,q,Q),F&&$.isNodeMaterial&&F.onUpdateProgram($,Zt,Be));let Rr=!1,yi=!1,ki=!1;const gt=Zt.getUniforms(),Wt=Be.uniforms;if(fe.useProgram(Zt.program)&&(Rr=!0,yi=!0,ki=!0),$.id!==ee&&(ee=$.id,yi=!0),Rr||oe!==E){fe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),gt.setValue(H,"projectionMatrix",E.projectionMatrix),gt.setValue(H,"viewMatrix",E.matrixWorldInverse);const kt=gt.map.cameraPosition;kt!==void 0&&kt.setValue(H,Ee.setFromMatrixPosition(E.matrixWorld)),Me.logarithmicDepthBuffer&&gt.setValue(H,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&gt.setValue(H,"isOrthographic",E.isOrthographicCamera===!0),oe!==E&&(oe=E,yi=!0,ki=!0)}if(Be.needsLights&&(en.state.sunShadowMap.length>0&&gt.setValue(H,"sunShadowMap",en.state.sunShadowMap,Oe),en.state.directionalShadowMap.length>0&&gt.setValue(H,"directionalShadowMap",en.state.directionalShadowMap,Oe),en.state.spotShadowMap.length>0&&gt.setValue(H,"spotShadowMap",en.state.spotShadowMap,Oe),en.state.pointShadowMap.length>0&&gt.setValue(H,"pointShadowMap",en.state.pointShadowMap,Oe)),Q.isSkinnedMesh){gt.setOptional(H,Q,"bindMatrix"),gt.setOptional(H,Q,"bindMatrixInverse");const Et=Q.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),gt.setValue(H,"boneTexture",Et.boneTexture,Oe))}Q.isBatchedMesh&&(gt.setOptional(H,Q,"batchingTexture"),gt.setValue(H,"batchingTexture",Q._matricesTexture,Oe),gt.setOptional(H,Q,"batchingIdTexture"),gt.setValue(H,"batchingIdTexture",Q._indirectTexture,Oe),gt.setOptional(H,Q,"batchingColorTexture"),Q._colorsTexture!==null&&gt.setValue(H,"batchingColorTexture",Q._colorsTexture,Oe));const An=te.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&B.update(Q,te,Zt),(yi||Be.receiveShadow!==Q.receiveShadow)&&(Be.receiveShadow=Q.receiveShadow,gt.setValue(H,"receiveShadow",Q.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&q.environment!==null&&(Wt.envMapIntensity.value=q.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=G_()),yi){if(gt.setValue(H,"toneMappingExposure",A.toneMappingExposure),Be.needsLights&&Jf(Wt,ki),Re&&$.fog===!0&&Se.refreshFogUniforms(Wt,Re),Se.refreshMaterialUniforms(Wt,$,U,I,S.state.transmissionRenderTarget[E.id]),Be.needsLights&&Be.numLightProbeGrids>0){const Et=M;let kt=0;for(const Gn of S.state.lightProbeGridArray)Gn.texture!==null&&(Et.textures[kt]=Gn.texture,Et.min[kt]=Gn.boundingBox.min,Et.max[kt]=Gn.boundingBox.max,Et.resolution[kt]=Gn.resolution,Et.intensity[kt]=Gn.intensity,kt++);for(const Gn in Et)Et[Gn].length=kt;Wt.probesSH.value=Et.textures,Wt.probesMin.value=Et.min,Wt.probesMax.value=Et.max,Wt.probesResolution.value=Et.resolution,Wt.probesIntensity.value=Et.intensity}ba.upload(H,Ic(Be),Wt,Oe)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ba.upload(H,Ic(Be),Wt,Oe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&gt.setValue(H,"center",Q.center),gt.setValue(H,"modelViewMatrix",Q.modelViewMatrix),gt.setValue(H,"normalMatrix",Q.normalMatrix),gt.setValue(H,"modelMatrix",Q.matrixWorld),$.uniformsGroups!==void 0){const Et=$.uniformsGroups;for(let kt=0,Gn=Et.length;kt<Gn;kt++){const Fc=Et[kt];Le.update(Fc,Zt),Le.bind(Fc,Zt)}}return Zt}function Jf(E,q){E.ambientLightColor.needsUpdate=q,E.sunLights.needsUpdate=q,E.sunLightShadows.needsUpdate=q,E.directionalLights.needsUpdate=q,E.directionalLightShadows.needsUpdate=q,E.pointLights.needsUpdate=q,E.pointLightShadows.needsUpdate=q,E.spotLights.needsUpdate=q,E.spotLightShadows.needsUpdate=q,E.rectAreaLights.needsUpdate=q,E.hemisphereLights.needsUpdate=q}function Qf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(E,q,te){const $=Ue.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ue.get(E.texture).__webglTexture=q,Ue.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:te,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,q){const te=Ue.get(E);te.__webglFramebuffer=q,te.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(E,q=0,te=0){J=E,X=q,G=te;let $=null,Q=!1,Re=!1;if(E){const Ce=Ue.get(E);if(Ce.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(H.FRAMEBUFFER,Ce.__webglFramebuffer),be.copy(E.viewport),_e.copy(E.scissor),We=E.scissorTest,fe.viewport(be),fe.scissor(_e),fe.setScissorTest(We),ee=-1;return}else if(Ce.__webglFramebuffer===void 0)Oe.setupRenderTarget(E);else if(Ce.__hasExternalTextures)Oe.rebindTextures(E,Ue.get(E.texture).__webglTexture,Ue.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const et=E.depthTexture;if(Ce.__boundDepthTexture!==et){if(et!==null&&Ue.has(et)&&(E.width!==et.image.width||E.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(E)}}const De=E.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Re=!0);const Ye=Ue.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ye[q])?$=Ye[q][te]:$=Ye[q],Q=!0):E.samples>0&&Oe.useMultisampledRTT(E)===!1?$=Ue.get(E).__webglMultisampledFramebuffer:Array.isArray(Ye)?$=Ye[te]:$=Ye,be.copy(E.viewport),_e.copy(E.scissor),We=E.scissorTest}else be.copy(L).multiplyScalar(U).round(),_e.copy(j).multiplyScalar(U).round(),We=ae;if(te!==0&&($=z),fe.bindFramebuffer(H.FRAMEBUFFER,$)&&fe.drawBuffers(E,$),fe.viewport(be),fe.scissor(_e),fe.setScissorTest(We),Q){const Ce=Ue.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ce.__webglTexture,te)}else if(Re){const Ce=q;for(let De=0;De<E.textures.length;De++){const Ye=Ue.get(E.textures[De]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+De,Ye.__webglTexture,te,Ce)}}else if(E!==null&&te!==0){const Ce=Ue.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ce.__webglTexture,te)}ee=-1};function Uc(E){const q=Ue.get(E);return(q.__readFormat!==E.format||q.__readType!==E.type)&&(q.__readFormat=E.format,q.__readType=E.type,q.__formatReadable=Me.textureFormatReadable(E.format),q.__typeReadable=Me.textureTypeReadable(E.type)),q}this.readRenderTargetPixels=function(E,q,te,$,Q,Re,ze,Ce=0){if(!(E&&E.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ue.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ze!==void 0&&(De=De[ze]),Array.isArray(De)&&(De=De[0]),De){const Ye=fe.getBoundFramebuffer(H.READ_FRAMEBUFFER);fe.bindFramebuffer(H.READ_FRAMEBUFFER,De);try{const et=E.textures[Ce],dt=et.format,Ve=et.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ce);const ht=Uc(et);if(ht.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=E.width-$&&te>=0&&te<=E.height-Q&&H.readPixels(q,te,$,Q,ye.convert(dt),ye.convert(Ve),Re)}finally{fe.bindFramebuffer(H.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(E,q,te,$,Q,Re,ze,Ce=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ue.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ze!==void 0&&(De=De[ze]),Array.isArray(De)&&(De=De[0]),De)if(q>=0&&q<=E.width-$&&te>=0&&te<=E.height-Q){const Ye=fe.getBoundFramebuffer(H.READ_FRAMEBUFFER);fe.bindFramebuffer(H.READ_FRAMEBUFFER,De);const et=E.textures[Ce],dt=et.format,Ve=et.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ce);const ht=Uc(et);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Dt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Dt),H.bufferData(H.PIXEL_PACK_BUFFER,Re.byteLength,H.STREAM_READ),H.readPixels(q,te,$,Q,ye.convert(dt),ye.convert(Ve),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(H.READ_FRAMEBUFFER,Ye);const Tt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Nd(H,Tt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Dt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Re),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Dt),H.deleteSync(Tt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,q=null,te=0){const $=Math.pow(2,-te),Q=Math.floor(E.image.width*$),Re=Math.floor(E.image.height*$),ze=q!==null?q.x:0,Ce=q!==null?q.y:0;Oe.setTexture2D(E,0),fe.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,te,0,0,ze,Ce,Q,Re),fe.unbindTexture()},this.copyTextureToTexture=function(E,q,te=null,$=null,Q=0,Re=0){let ze,Ce,De,Ye,et,dt,Ve,ht,Dt;const Tt=E.isCompressedTexture?E.mipmaps[Re]:E.image;if(te!==null)ze=te.max.x-te.min.x,Ce=te.max.y-te.min.y,De=te.isBox3?te.max.z-te.min.z:1,Ye=te.min.x,et=te.min.y,dt=te.isBox3?te.min.z:0;else{const gt=Math.pow(2,-Q);ze=Math.floor(E.width*gt),Ce=Math.floor(E.height*gt),E.isDataArrayTexture?De=Tt.depth:E.isData3DTexture?De=Math.floor(Tt.depth*gt):De=1,Ye=0,et=0,dt=0}$!==null?(Ve=$.x,ht=$.y,Dt=$.z):(Ve=0,ht=0,Dt=0);const St=ye.convert(q.format),Kt=ye.convert(q.type);let Be;q.isData3DTexture?(Oe.setTexture3D(q,0),Be=H.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Oe.setTexture2DArray(q,0),Be=H.TEXTURE_2D_ARRAY):(Oe.setTexture2D(q,0),Be=H.TEXTURE_2D),fe.activeTexture(H.TEXTURE0),fe.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,q.flipY),fe.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),fe.pixelStorei(H.UNPACK_ALIGNMENT,q.unpackAlignment);const en=fe.getParameter(H.UNPACK_ROW_LENGTH),_t=fe.getParameter(H.UNPACK_IMAGE_HEIGHT),Bi=fe.getParameter(H.UNPACK_SKIP_PIXELS),Zt=fe.getParameter(H.UNPACK_SKIP_ROWS),Rr=fe.getParameter(H.UNPACK_SKIP_IMAGES);fe.pixelStorei(H.UNPACK_ROW_LENGTH,Tt.width),fe.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Tt.height),fe.pixelStorei(H.UNPACK_SKIP_PIXELS,Ye),fe.pixelStorei(H.UNPACK_SKIP_ROWS,et),fe.pixelStorei(H.UNPACK_SKIP_IMAGES,dt);const yi=E.isDataArrayTexture||E.isData3DTexture,ki=q.isDataArrayTexture||q.isData3DTexture;if(E.isDepthTexture){const gt=Ue.get(E),Wt=Ue.get(q),An=Ue.get(gt.__renderTarget),Et=Ue.get(Wt.__renderTarget);fe.bindFramebuffer(H.READ_FRAMEBUFFER,An.__webglFramebuffer),fe.bindFramebuffer(H.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let kt=0;kt<De;kt++)yi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ue.get(E).__webglTexture,Q,dt+kt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ue.get(q).__webglTexture,Re,Dt+kt)),H.blitFramebuffer(Ye,et,Ye+ze,et+Ce,Ve,ht,Ve+ze,ht+Ce,H.DEPTH_BUFFER_BIT,H.NEAREST);fe.bindFramebuffer(H.READ_FRAMEBUFFER,null),fe.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Q!==0||E.isRenderTargetTexture||Ue.has(E)){const gt=Ue.get(E),Wt=Ue.get(q);fe.bindFramebuffer(H.READ_FRAMEBUFFER,W),fe.bindFramebuffer(H.DRAW_FRAMEBUFFER,V);for(let An=0;An<De;An++)yi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,gt.__webglTexture,Q,dt+An):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,gt.__webglTexture,Q),ki?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Wt.__webglTexture,Re,Dt+An):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Wt.__webglTexture,Re),Q!==0?H.blitFramebuffer(Ye,et,Ye+ze,et+Ce,Ve,ht,Ve+ze,ht+Ce,H.COLOR_BUFFER_BIT,H.NEAREST):ki?H.copyTexSubImage3D(Be,Re,Ve,ht,Dt+An,Ye,et,ze,Ce):H.copyTexSubImage2D(Be,Re,Ve,ht,Ye,et,ze,Ce);fe.bindFramebuffer(H.READ_FRAMEBUFFER,null),fe.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ki?E.isDataTexture||E.isData3DTexture?H.texSubImage3D(Be,Re,Ve,ht,Dt,ze,Ce,De,St,Kt,Tt.data):q.isCompressedArrayTexture?H.compressedTexSubImage3D(Be,Re,Ve,ht,Dt,Tt.width,Tt.height,De,St,Tt.data):H.texSubImage3D(Be,Re,Ve,ht,Dt,ze,Ce,De,St,Kt,Tt):E.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Re,Ve,ht,ze,Ce,St,Kt,Tt.data):E.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Re,Ve,ht,Tt.width,Tt.height,St,Tt.data):H.texSubImage2D(H.TEXTURE_2D,Re,Ve,ht,ze,Ce,St,Kt,Tt);fe.pixelStorei(H.UNPACK_ROW_LENGTH,en),fe.pixelStorei(H.UNPACK_IMAGE_HEIGHT,_t),fe.pixelStorei(H.UNPACK_SKIP_PIXELS,Bi),fe.pixelStorei(H.UNPACK_SKIP_ROWS,Zt),fe.pixelStorei(H.UNPACK_SKIP_IMAGES,Rr),Re===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&H.generateMipmap(Be),fe.unbindTexture()},this.initRenderTarget=function(E){Ue.get(E).__webglFramebuffer===void 0&&Oe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Oe.setTextureCube(E,0):E.isData3DTexture?Oe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Oe.setTexture2DArray(E,0):Oe.setTexture2D(E,0),fe.unbindTexture()},this.resetState=function(){X=0,G=0,J=null,fe.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}const X_=new Float64Array(1);new Int32Array(X_.buffer);function fu(s,e){if(e===Md)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Il||e===Zu){let t=s.getIndex();if(t===null){const r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Il)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function q_(s){const e=new Map,t=new Map,n=s.clone();return Of(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Of(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Of(s.children[n],e.children[n],t)}class Y_ extends Fs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Q_(t)}),this.register(function(t){return new j_(t)}),this.register(function(t){return new eM(t)}),this.register(function(t){return new cM(t)}),this.register(function(t){return new hM(t)}),this.register(function(t){return new uM(t)}),this.register(function(t){return new nM(t)}),this.register(function(t){return new iM(t)}),this.register(function(t){return new sM(t)}),this.register(function(t){return new rM(t)}),this.register(function(t){return new J_(t)}),this.register(function(t){return new aM(t)}),this.register(function(t){return new tM(t)}),this.register(function(t){return new lM(t)}),this.register(function(t){return new oM(t)}),this.register(function(t){return new Z_(t)}),this.register(function(t){return new du(t,ct.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new du(t,ct.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new fM(t)})}load(e,t,n,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=ur.extractUrlBase(e);a=ur.resolveURL(c,this.path)}else a=ur.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new bf(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===zf){try{a[ct.KHR_BINARY_GLTF]=new dM(e)}catch(u){i&&i(u);return}r=JSON.parse(a[ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new EM(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ct.KHR_MATERIALS_UNLIT:a[u]=new $_;break;case ct.KHR_DRACO_MESH_COMPRESSION:a[u]=new pM(r,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:a[u]=new mM;break;case ct.KHR_MESH_QUANTIZATION:a[u]=new gM;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function K_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function It(s,e,t){const n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Z_{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new nt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],un);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Pm(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Cm(h),c.distance=u;break;case"spot":c=new Am(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Kn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class $_{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return ji}extendParams(e,t,n){const i=[];e.color=new nt(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],un),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Yt))}return Promise.all(i)}}class J_{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=It(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class Q_{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return It(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){const n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ie(r,r)}return Promise.all(i)}}class j_{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return It(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){const n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}}class eM{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){return It(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){const n=It(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class tM{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return It(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){const n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}}class nM{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){return It(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){const n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(t.sheenColor=new nt(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],un)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Yt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}}class iM{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return It(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){const n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}}class sM{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){return It(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){const n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new nt().setRGB(r[0],r[1],r[2],un),Promise.all(i)}}class rM{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){return It(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){const n=It(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class aM{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){return It(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){const n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new nt().setRGB(r[0],r[1],r[2],un),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Yt)),Promise.all(i)}}class oM{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){return It(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){const n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}}class lM{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return It(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){const n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}}class cM{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class hM{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class uM{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class du{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}}class fM{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Sn.TRIANGLES&&c.mode!==Sn.TRIANGLE_STRIP&&c.mode!==Sn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const p of u){const v=new qe,m=new k,x=new on,y=new k(1,1,1),T=new es(p.geometry,p.material,f);for(let w=0;w<f;w++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&x.fromBufferAttribute(l.ROTATION,w),l.SCALE&&y.fromBufferAttribute(l.SCALE,w),T.setMatrixAt(w,v.compose(m,x,y));let M=null;for(const w in l)if(w==="_COLOR_0"){const S=l[w];T.instanceColor=new _i(S.array,S.itemSize,S.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(M===null){const g=T.geometry;M=new vt,M.name=g.name;for(const _ in g.attributes)M.setAttribute(_,g.attributes[_]);for(const _ in g.morphAttributes)M.morphAttributes[_]=g.morphAttributes[_];g.index!==null&&M.setIndex(g.index),M.morphTargetsRelative=g.morphTargetsRelative;for(const _ of g.groups)M.addGroup(_.start,_.count,_.materialIndex);g.boundingBox!==null&&(M.boundingBox=g.boundingBox.clone()),g.boundingSphere!==null&&(M.boundingSphere=g.boundingSphere.clone()),M.drawRange.start=g.drawRange.start,M.drawRange.count=g.drawRange.count,M.userData=Object.assign({},g.userData),T.geometry=M}const S=l[w];M.setAttribute(w,new _i(S.array,S.itemSize,S.normalized))}Vt.prototype.copy.call(T,p),this.parser.assignFinalMaterial(T),d.push(T)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const zf="glTF",Js=12,pu={JSON:1313821514,BIN:5130562};class dM{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Js),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==zf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Js,r=new DataView(e,Js);let a=0;for(;a<i;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===pu.JSON){const c=new Uint8Array(e,Js+a,o);this.content=n.decode(c)}else if(l===pu.BIN){const c=Js+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class pM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const u=Bl[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=Bl[h]||h.toLowerCase();if(a[h]!==void 0){const f=n.accessors[e.attributes[h]],d=Ts[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(const p in d.attributes){const v=d.attributes[p],m=l[p];m!==void 0&&(v.normalized=m)}u(d)},o,c,un,f)})})}}class mM{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class gM{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}}class Bf extends Is{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,p=e*c,v=p-c,m=-2*d+3*f,x=d-f,y=1-m,T=x-f+u;for(let M=0;M!==o;M++){const w=a[v+M+o],S=a[v+M+l]*h,g=a[p+M+o],_=a[p+M]*h;r[M]=y*w+T*S+m*g+x*_}return r}}const xM=new on;class vM extends Bf{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return xM.fromArray(r).normalize().toArray(r),r}}const Sn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ts={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},mu={9728:Rt,9729:Ct,9984:va,9985:Hu,9986:nl,9987:wn},gu={33071:Jn,33648:Ra,10497:Tn},Do={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Bl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ei={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},_M={CUBICSPLINE:void 0,LINEAR:mr,STEP:pr},Uo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function MM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new mc({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:gi})),s.DefaultMaterial}function qi(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Kn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function yM(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(f)}if(i){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(f)}if(r){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function SM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function bM(s){let e;const t=s.extensions&&s.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Fo(t.attributes):e=s.indices+":"+Fo(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Fo(s.targets[n]);return e}function Fo(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function kl(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function TM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const wM=new qe;class EM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new K_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new wm(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Im(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new bf(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return qi(r,o,i),Kn(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())r(h,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){n.load(ur.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=Do[i.type],o=Ts[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Bt(c,a,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=Do[i.type],c=Ts[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let v,m;if(d&&d!==u){const x=Math.floor(f/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+x+":"+i.count;let T=t.cache.get(y);T||(v=new c(o,x*d,i.count*d/h),T=new dp(v,d/h),t.cache.add(y,T)),m=new sc(T,l,f%d/h,p)}else o===null?v=new c(i.count*l):v=new c(o,f,i.count*l),m=new Bt(v,l,p);if(i.sparse!==void 0){const x=Do.SCALAR,y=Ts[i.sparse.indices.componentType],T=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,w=new y(a[1],T,i.sparse.count*x),S=new c(a[2],M,i.sparse.count*l);o!==null&&(m=new Bt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let g=0,_=w.length;g<_;g++){const R=w[g];if(m.setX(R,S[g*l]),l>=2&&m.setY(R,S[g*l+1]),l>=3&&m.setZ(R,S[g*l+2]),l>=4&&m.setW(R,S[g*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const f=(r.samplers||{})[a.sampler]||{};return h.magFilter=mu[f.magFilter]||Ct,h.minFilter=mu[f.minFilter]||wn,h.wrapS=gu[f.wrapS]||Tn,h.wrapT=gu[f.wrapT]||Tn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Rt&&h.minFilter!==Ct,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const a=i.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;const d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let v=d;t.isImageBitmapLoader===!0&&(v=function(m){const x=new Xt(m);x.needsUpdate=!0,d(x)}),t.load(ur.resolveURL(f,r.path),v,void 0,p)})})}const u=h.then(function(f){return c===!0&&o.revokeObjectURL(l),Kn(f,a),f.userData.mimeType=a.mimeType||TM(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ct.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new of,jn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new af,jn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return mc}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[ct.KHR_MATERIALS_UNLIT]){const u=i[ct.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new nt(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],un),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Yt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Ut);const h=r.alphaMode||Uo.OPAQUE;if(h===Uo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Uo.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==ji&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ie(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==ji&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==ji){const u=r.emissiveFactor;o.emissive=new nt().setRGB(u[0],u[1],u[2],un)}return r.emissiveTexture!==void 0&&a!==ji&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Yt)),Promise.all(c).then(function(){const u=new a(o);return r.name&&(u.name=r.name),Kn(u,r),t.associations.set(u,{materials:e}),r.extensions&&qi(i,u,r),u})}createUniqueName(e){const t=yt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){const n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return xu(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=bM(c),u=i[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=xu(new vt,c,t),c.mode===Sn.TRIANGLE_STRIP?f=f.then(d=>fu(d,Zu)):c.mode===Sn.TRIANGLE_FAN&&(f=f.then(d=>fu(d,Il))),i[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?MM(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){const v=h[d],m=a[d];let x;const y=c[d];if(m.mode===Sn.TRIANGLES||m.mode===Sn.TRIANGLE_STRIP||m.mode===Sn.TRIANGLE_FAN||m.mode===void 0){const T=r.isSkinnedMesh===!0,M=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");T&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=T&&M?new vp(v,y):new Ft(v,y),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(m.mode===Sn.LINES)x=new Sp(v,y);else if(m.mode===Sn.LINE_STRIP)x=new oc(v,y);else if(m.mode===Sn.LINE_LOOP)x=new bp(v,y);else if(m.mode===Sn.POINTS)x=new lc(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(x.geometry.morphAttributes).length>0&&SM(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),Kn(x,r),m.extensions&&qi(i,x,m),t.assignFinalMaterial(x),u.push(x)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&qi(i,u[0],r),u[0];const f=new Qn;r.extensions&&qi(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new rn(ei.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Cs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Kn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u){o.push(u);const f=new qe;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new rc(o,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){const d=i.channels[u],p=i.samplers[d.sampler],v=d.target,m=v.node,x=i.parameters!==void 0?i.parameters[p.input]:p.input,y=i.parameters!==void 0?i.parameters[p.output]:p.output;v.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",x)),l.push(this.getDependency("accessor",y)),c.push(p),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],p=u[2],v=u[3],m=u[4],x=[];for(let T=0,M=f.length;T<M;T++){const w=f[T],S=d[T],g=p[T],_=v[T],R=m[T];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();const A=n._createAnimationTracks(w,S,g,_,R);if(A)for(let D=0;D<A.length;D++)x.push(A[D])}const y=new vm(r,void 0,x);return Kn(y,i),y})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,wM)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){const d=h.userData.pivot,p=u[0];h.pivot=new k().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new rf:c.length>1?h=new Qn:c.length===1?h=c[0]:h=new Vt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Kn(h,r),r.extensions&&qi(n,h,r),r.matrix!==void 0){const u=new qe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new Qn;n.name&&(r.name=i.createUniqueName(n.name)),Kn(r,n),n.extensions&&qi(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){const f=l[h];f.parent!==null?r.add(q_(f)):r.add(f)}const c=h=>{const u=new Map;for(const[f,d]of i.associations)(f instanceof jn||f instanceof Xt)&&u.set(f,d);return h.traverse(f=>{const d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Ei[r.path]===Ei.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Ei[r.path]){case Ei.weights:h=Sr;break;case Ei.rotation:h=br;break;case Ei.translation:case Ei.scale:h=za;break;default:n.itemSize===1?h=Sr:h=za;break}const u=i.interpolation!==void 0?_M[i.interpolation]:mr,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){const v=new h(l[d]+"."+Ei[r.path],t.array,f,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=kl(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof br?vM:Bf;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function AM(s,e,t){const n=e.attributes,i=new Mi;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new k(l[0],l[1],l[2]),new k(c[0],c[1],c[2])),o.normalized){const h=kl(Ts[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new k,l=new k;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){const v=kl(Ts[f.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const a=new ni;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function xu(s,e,t){const n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(const a in n){const o=Bl[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){const a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return ft.workingColorSpace!==un&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ft.workingColorSpace}" not supported.`),Kn(s,e),AM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?yM(s,e.targets,t):s})}const Tr=38,Ls=Math.sin(Tr*Math.PI/180),Ps=Math.cos(Tr*Math.PI/180),Ke=(s,e)=>[s*Ps+e*Ls,-s*Ls+e*Ps],jt=(s,e)=>[s*Ps-e*Ls,s*Ls+e*Ps],Ta=(s,e)=>{const[t,n]=Ke(s,e);return Math.atan2(t,n)},cn=96,$n=56,wr=(s,e)=>{const[t,n]=Ke(s,e);return{x:t,z:n,u:s,v:e}},pt={...wr(-5.2,7),yaw:.05,len:5.4,r:.37,seatY:.62},vu={...wr(21.6,-5.8)};wr(-20,-3.6);const $i={...wr(15,-17),yaw:(Tr+36)*Math.PI/180},hi={...wr(-27,-9),r:1.5},kf=(s,e,t)=>{const n=Math.max(t-Math.abs(s-e),0)/t;return Math.min(s,e)-n*n*t*.25},vs=(s,e,t)=>-kf(-s,-e,t),Yi=(s,e,t)=>{const n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)},ca=(s,e)=>{let t=Math.imul(s|0,374761393)+Math.imul(e|0,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},Lt=(s,e)=>{const t=Math.floor(s),n=Math.floor(e);let i=s-t,r=e-n;return i=i*i*(3-2*i),r=r*r*(3-2*r),(ca(t,n)*(1-i)+ca(t+1,n)*i)*(1-r)+(ca(t,n+1)*(1-i)+ca(t+1,n+1)*i)*r},Qs=[[-62,9,5.4],[-52,8,5.4],[-43,2.5,5.4],[-35,-5,5.6],[-27.5,-8.6,6.4],[-20,-4,6.7],[-13,2.6,6],[-5.4,8,6.3],[2.6,6.6,5],[8.6,.8,2.9],[14,-4.4,3.5],[21.6,-6.2,6.8],[29.6,-2,4.6],[38,4.6,4.8],[49,8,5],[60,8,5]],RM=(s,e,t,n,i)=>.5*(2*e+(t-s)*i+(2*s-5*e+4*t-n)*i*i+(3*e-s-3*t+n)*i**3),On=[];for(let s=1;s<Qs.length-2;s++)for(let e=0;e<10;e++)On.push([0,1,2].map(t=>RM(Qs[s-1][t],Qs[s][t],Qs[s+1][t],Qs[s+2][t],e/10)));const Vf=Array.from({length:120},(s,e)=>{let t=0;for(;t<On.length-2&&On[t+1][0]<e-60;)t++;return t}),Hf=s=>{let e=Vf[Math.max(0,Math.min(119,s+60|0))];for(;e<On.length-2&&On[e+1][0]<s;)e++;const t=On[e],n=On[e+1],i=Math.min(1,Math.max(0,(s-t[0])/(n[0]-t[0])));return t[1]+(n[1]-t[1])*i};function Va(s,e){const t=s+.95*Math.sin(e*.42+s*.11+1.3)+.34*Math.sin(e*1.25-s*.5)+(Lt(s*1.9,e*1.9)-.5)*.42+(Lt(s*5.2+9,e*5.2)-.5)*.2,n=e+.85*Math.sin(s*.4+.6)+.36*Math.sin(s*1.12+e*.45)+(Lt(s*1.9+40,e*1.9+7)-.5)*.46+(Lt(s*5.2+3,e*5.2+31)-.5)*.24;let i=1e9;for(let a=Vf[Math.max(0,Math.min(119,t-11+60|0))];a+1<On.length&&On[a][0]<t+11;a++){const o=On[a],l=On[a+1],c=l[0]-o[0],h=l[1]-o[1],u=Math.min(1,Math.max(0,((t-o[0])*c+(n-o[1])*h)/(c*c+h*h))),f=Math.hypot(t-o[0]-c*u,n-o[1]-h*u)-(o[2]+(l[2]-o[2])*u);f<i&&(i=f)}const r=(a,o,l,c)=>{const h=t-a,u=n-o,f=Math.hypot(h/l,u/c),d=Math.hypot(h/(l*l),u/(c*c));return d<1e-6?-Math.min(l,c):f*(f-1)/d};return i=kf(i,r(-32.4,-2.2,3.4,2.2),1.8),i=vs(i,-r(-12.9,-6,2.8,2.1),1.5),i=vs(i,-r(-22.6,4.4,3.4,2),1.5),i=vs(i,-r(-1.6,.6,2.6,1.6),1.2),i=vs(i,-r(12.4,1.8,2.8,1.7),1.2),i=vs(i,-r(28.4,3.8,3,1.8),1.2),vs(i,Math.abs(s)-46.6,.6)}function CM(s=.125){const e=Math.round(cn/s),t=Math.round($n/s),n=-cn/2,i=-$n/2,r=e+1,a=new Float32Array(r*(t+1)),o=8;for(let f=0;f<=t;f+=o)for(let d=0;d<=e;d+=o){const p=Va(n+(d+o/2)*s,i+(f+o/2)*s),v=Math.abs(p)>2.2;for(let m=f;m<Math.min(t+1,f+o);m++)for(let x=d;x<Math.min(e+1,d+o);x++)a[m*r+x]=v?p:Va(n+x*s,i+m*s)}const l=new Map,c=f=>Math.round(f[0]*1e4)+","+Math.round(f[1]*1e4),h=(f,d,p,v,m,x)=>{const y=p/(p-x);return[f+(v-f)*y,d+(m-d)*y]};for(let f=0;f<t;f++)for(let d=0;d<e;d++){const p=a[f*r+d],v=a[f*r+d+1],m=a[(f+1)*r+d+1],x=a[(f+1)*r+d];if(p<0==v<0&&v<0==m<0&&m<0==x<0)continue;const y=n+d*s,T=i+f*s,M=[];p<0!=v<0&&M.push(h(y,T,p,y+s,T,v)),v<0!=m<0&&M.push(h(y+s,T,v,y+s,T+s,m)),m<0!=x<0&&M.push(h(y+s,T+s,m,y,T+s,x)),x<0!=p<0&&M.push(h(y,T+s,x,y,T,p));for(let w=0;w+1<M.length;w+=2)for(const[S,g]of[[M[w],M[w+1]],[M[w+1],M[w]]]){const _=c(S);l.has(_)||l.set(_,{p:S,n:[]}),l.get(_).n.push(c(g))}}const u=[];for(;l.size;){let f=l.keys().next().value;const d=[];for(;l.has(f);){const p=l.get(f);d.push(p.p),l.delete(f),f=p.n.find(v=>l.has(v))??""}d.length>60&&u.push(d)}return u.map(f=>{for(let T=0;T<2;T++)f=f.map((M,w)=>{const S=f[(w+f.length-1)%f.length],g=f[(w+1)%f.length];return[(S[0]+2*M[0]+g[0])/4,(S[1]+2*M[1]+g[1])/4]});let d=0;const p=[0];for(let T=0;T<f.length;T++){const M=f[(T+1)%f.length];d+=Math.hypot(M[0]-f[T][0],M[1]-f[T][1]),p.push(d)}const v=Math.round(d/.11),m=[];let x=0;for(let T=0;T<v;T++){const M=d*T/v;for(;p[x+1]<M;)x++;const w=(M-p[x])/(p[x+1]-p[x]),S=f[x],g=f[(x+1)%f.length];m.push([S[0]+(g[0]-S[0])*w,S[1]+(g[1]-S[1])*w])}let y=0;for(let T=0;T<v;T++){const M=m[(T+1)%v];y+=m[T][0]*M[1]-M[0]*m[T][1]}return y<0&&m.reverse(),m})}function LM(){const t=cn/1152,n=CM(),i=new Float32Array(1152*672).fill(1e3),r=new Int8Array(1152*672),a=P=>(P+.5)*t-cn/2,o=P=>(P+.5)*t-$n/2;for(let P=0;P<672;P+=12)for(let I=0;I<1152;I+=12){const U=Va(a(I+5.5),o(P+5.5)),N=Math.abs(U)>2;for(let O=P;O<P+12;O++)for(let L=I;L<I+12;L++)r[O*1152+L]=(N?U:Va(a(L),o(O)))<0?-1:1}for(const P of n)for(const I of P){const U=Math.floor((I[0]+cn/2)/t),N=Math.floor((I[1]+$n/2)/t);for(let O=Math.max(0,N-2);O<=Math.min(671,N+2);O++)for(let L=Math.max(0,U-2);L<=Math.min(1151,U+2);L++){const j=Math.hypot(a(L)-I[0],o(O)-I[1]);j<i[O*1152+L]&&(i[O*1152+L]=j)}}const l=(P,I)=>{const U=I*1152+P,N=Math.min(P?i[U-1]:1e3,P<1151?i[U+1]:1e3),O=Math.min(I?i[U-1152]:1e3,I<671?i[U+1152]:1e3),L=Math.abs(N-O)>=t?Math.min(N,O)+t:(N+O+Math.sqrt(2*t*t-(N-O)**2))/2;L<i[U]&&(i[U]=L)};for(let P=0;P<2;P++){for(let I=0;I<672;I++)for(let U=0;U<1152;U++)l(U,I);for(let I=0;I<672;I++)for(let U=1152;U--;)l(U,I);for(let I=672;I--;)for(let U=0;U<1152;U++)l(U,I);for(let I=672;I--;)for(let U=1152;U--;)l(U,I)}for(let P=0;P<i.length;P++)i[P]*=r[P];const c=(P,I)=>{const U=Math.min(1150.999,Math.max(0,(P+cn/2)/t-.5)),N=Math.min(672-1.001,Math.max(0,(I+$n/2)/t-.5)),O=U|0,L=N|0,j=U-O,ae=N-L,Z=L*1152+O;return(i[Z]*(1-j)+i[Z+1]*j)*(1-ae)+(i[Z+1152]*(1-j)+i[Z+1152+1]*j)*ae},h=(P,I)=>c(...jt(P,I)),u=(P,I,U=.16)=>{const N=h(P+U,I)-h(P-U,I),O=h(P,I+U)-h(P,I-U),L=Math.hypot(N,O)||1;return[N/L,O/L]},f=(P,I,U=.3)=>{const N=c(P+U,I)-c(P-U,I),O=c(P,I+U)-c(P,I-U),L=Math.hypot(N,O)||1;return[N/L,O/L]},d=(P,I)=>Math.tanh((Hf(P)-I)/2.6),p=(P,I)=>(Lt(P*.13+5.3,I*.16+2.1)-.5)*2+(Lt(P*.37+1.7,I*.41+8)-.5)*.6+.16*d(P,I),v=(P,I)=>(Lt(P*.15+25.3,I*.18+12.1)-.5)*1.8+(Lt(P*.4+31.7,I*.44+18)-.5)*.4+.85*d(P,I),m=n.flat().filter(P=>Math.abs(P[0])<40),x=(P,I)=>P.sort((U,N)=>U-N)[Math.floor(I*(P.length-1))],y=x(m.map(P=>v(...P)),.8),T=x(m.filter(P=>v(...P)<y).map(P=>p(...P)),.45/.8),M=(P,I)=>{const U=Yi(y-.045,y+.045,v(P,I)),N=(1-Yi(T-.055,T+.055,p(P,I)))*(1-U);return{slush:N,earth:U,cornice:Math.max(0,1-N-U)}};{let P=0,I=0,U=0,N=0;for(const O of n.flat())if(Math.abs(O[0])<40){const L=M(...O);P++,L.slush>.5?I++:L.earth>.5?N++:U++}M.share={slush:I/P,cornice:U/P,earth:N/P}}const w=(P,I,U,N,O,L,j=2)=>Math.exp(-(Math.abs((P-U)/O)**j+Math.abs((I-N)/L)**j)),S=(P,I)=>({pond:w(P,I,21.6,-6.2,8,8.8,4),log:w(P,I,-3.6,7.6,9.2,8.2,4),bay:Yi(-10.5,-15,P)}),g=(P,I)=>Yi(-3.8,.6,P+.5*Math.sin(I*.9)-(I-7.5)*.3)*Yi(9.5,6,P),_=(P,I,U=-c(P,I))=>{const N=S(P,I),O=.98+.2*Math.sin(P*.55+1)*Math.cos(I*.5);let L=O+(.95-O)*N.log;return L+=(2.9-L)*N.log*g(P,I),L+=(2.7-L)*N.pond,.1+L*(1-Math.exp(-Math.max(U,0)*(N.pond>.4?1:.72)))},R=(P,I)=>_(...jt(P,I)),A=(P,I)=>{const U=S(P,I),N=Lt(P*.36+11,I*.36),O=Lt(P*.9,I*.9+5);return U.log*(1-g(P,I))*1.15+U.log*g(P,I)*Yi(.6,.74,N)*.4+(1-U.log)*(1-U.pond)*Yi(.6,.78,N*.75+O*.25)*.55},D=(P,I,U=c(P,I))=>{const N=M(P,I),O=1-Math.exp(-Math.max(U,0)*.38);return .1*N.slush+.42*N.cornice+.5*N.earth+O*(.62+.3*(Lt(P*.3,I*.3)-.5)*2+.1*Math.sin(P*1.1+I*.7))},F=[{x:hi.x,z:hi.z,r:hi.r,kind:"isle"}],z=[pt.x-Math.cos(pt.yaw)*pt.len/2,pt.z+Math.sin(pt.yaw)*pt.len/2],W=[pt.x+Math.cos(pt.yaw)*pt.len/2,pt.z-Math.sin(pt.yaw)*pt.len/2],V=(P,I,U,N,O)=>{const L=P-U[0],j=I-U[1],ae=N[0]-U[0],Z=N[1]-U[1],ie=Math.min(1,Math.max(0,(L*ae+j*Z)/(ae*ae+Z*Z)));return Math.hypot(L-ae*ie,j-Z*ie)-O},X=(P,I)=>{let U=V(P,I,z,W,pt.r);for(const N of F)U=Math.min(U,Math.hypot(P-N.x,I-N.z)-N.r);return U},G=[],J=288,ee=168,oe=cn/J,be=(P,I)=>{const U=new Ya(new Uint16Array(P*I*4),P,I,xn,qt);return U.minFilter=U.magFilter=Ct,U},_e=be(1152,672),We=be(J,ee),ne=Tf.toHalfFloat;return{tex:_e,tex2:We,loops:n,sdf:h,sdfUV:c,grad:u,gradUV:f,depth:R,depthUV:_,heightUV:D,banks:M,zones:S,grassUV:A,obst:X,obstacles:F,pierce:G,bake:()=>{const P=_e.image.data,I=We.image.data,U=new Float32Array(1152*672).fill(9);for(const N of G){const[O,L]=jt(N.x,N.z),j=Math.floor((O+cn/2)/t),ae=Math.floor((L+$n/2)/t),Z=9;for(let ie=Math.max(0,ae-Z);ie<=Math.min(671,ae+Z);ie++)for(let se=Math.max(0,j-Z);se<=Math.min(1151,j+Z);se++){const me=Math.hypot(a(se)-O,o(ie)-L)-N.r;me<U[ie*1152+se]&&(U[ie*1152+se]=me)}}for(let N=0;N<672;N++)for(let O=0;O<1152;O++){const L=(N*1152+O)*4,j=i[N*1152+O];if(P[L]=ne(j),j>.6){P[L+2]=ne(9);continue}const ae=a(O),Z=o(N),[ie,se]=Ke(ae,Z),me=S(ae,Z);P[L+1]=ne(_(ae,Z,-j)),P[L+2]=ne(Math.min(X(ie,se),U[N*1152+O])),P[L+3]=ne(me.log*g(ae,Z))}for(let N=0;N<ee;N++)for(let O=0;O<J;O++){const L=(O+.5)*oe-cn/2,j=(N+.5)*oe-$n/2,ae=(N*J+O)*4,Z=M(L,j),ie=S(L,j);I[ae]=ne(Z.slush),I[ae+1]=ne(Z.earth),I[ae+2]=ne(ie.pond),I[ae+3]=ne(ie.log)}_e.needsUpdate=We.needsUpdate=!0},logA:z,logB:W}}const Ai=s=>s.toFixed(6),PM=`uniform sampler2D tField,tField2;vec2 riv(vec2 w){return vec2(w.x*${Ai(Ps)}-w.y*${Ai(Ls)},w.x*${Ai(Ls)}+w.y*${Ai(Ps)});}
vec4 fieldAt(vec2 w){return texture2D(tField,riv(w)/vec2(${Ai(cn)},${Ai($n)})+.5);}vec4 zoneAt(vec2 w){return texture2D(tField2,riv(w)/vec2(${Ai(cn)},${Ai($n)})+.5);}`,NM=new Cs(-1,1,1,-1,0,1);class IM extends vt{constructor(){super(),this.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ze([0,2,0,0,2,0],2))}}const DM=new IM;class Bs{constructor(e){this._mesh=new Ft(DM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,NM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const Er=`
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
vec4 h42(vec2 p){vec4 q=fract(vec4(p.xyxy)*vec4(.1031,.1030,.0973,.1099));q+=dot(q,q.wzxy+33.33);return fract((q.xxyz+q.yzzw)*q.zywx);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<4;i++){s+=a*vn(p);p=m*p;a*=.5;}return s;}
`,UM=`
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
`,mn=s=>new k(...s),_n=s=>{const e=new nt(s);return new k(e.r,e.g,e.b)},_u=(s,e,t)=>{const n=Math.hypot(s,e),i=t*Math.PI/180,[r,a]=Ke(s/n,e/n);return mn([r*Math.cos(i),Math.sin(i),a*Math.cos(i)])},Vl={day:{sun:_u(.74,-.4,34),lit:mn([1,.905,.985]),shade:_n("#86aefa"),side:_n("#93a3ea"),skyLow:_n("#5f658f"),skyMid:_n("#39487f"),skyHigh:_n("#122457"),cloud:_n("#b9b3cd"),cloudAmt:.28,f0:.52,f0b:.08,scatter:mn([.47,.48,.62]),water:mn([.02,.04,.075]),sigma:mn([.26,.21,.18]),lamp:.3,key:1,bed:mn([.62,.43,.37]),warm:0},dusk:{sun:_u(-.74,-.44,27),lit:mn([1,.545,.37]),shade:_n("#7066b8"),side:_n("#7d66ab"),skyLow:_n("#f5a593"),skyMid:_n("#e58a8c"),skyHigh:mn([.05,.026,.118]),cloud:_n("#ffbfa2"),cloudAmt:.55,f0:.5,f0b:.1,scatter:_n("#f6e2ec"),water:mn([.014,.016,.08]),sigma:mn([.95,.7,.34]),lamp:1,key:.92,bed:mn([.24,.155,.19]),warm:1}},bc=["lit","shade","side","skyLow","skyMid","skyHigh","cloud","scatter","water","sigma","bed"],Tc=["cloudAmt","f0","f0b","lamp","key","warm"],ut={uDbg:{value:0},uTime:{value:0},uSun:{value:mn([0,1,0])},uClip:{value:0},tField:{value:null},tField2:{value:null},tBrush:{value:null},tNoise:{value:null},tSh:{value:null},tShD:{value:null},uLM:{value:new qe},uLD:{value:new qe},uFocus:{value:new mt(9,9,.2,1.78)},uLamps:{value:[new mt(0,-9,0,0),new mt(0,-9,0,0)]}};for(const s of bc)ut["u_"+s]={value:mn([0,0,0])};for(const s of Tc)ut["u_"+s]={value:0};function FM(s,e,t){const n=Vl[s],i=Vl[e];for(const o of bc)ut["u_"+o].value.copy(n[o]).lerp(i[o],t);for(const o of Tc)ut["u_"+o].value=n[o]+(i[o]-n[o])*t;const r=Math.acos(Math.min(1,n.sun.dot(i.sun))),a=Math.sin(r);ut.uSun.value.copy(n.sun).multiplyScalar(Math.sin((1-t)*r)/a).addScaledVector(i.sun,Math.sin(t*r)/a).normalize()}function OM(s){const e=Vl[s];for(const t of bc)ut["u_"+t].value.copy(e[t]);for(const t of Tc)ut["u_"+t].value=e[t];ut.uSun.value.copy(e.sun)}const zn=`
precision highp sampler2DShadow;
uniform float uTime,uClip,uDbg;uniform vec3 uSun,u_lit,u_shade,u_side,u_skyLow,u_skyMid,u_skyHigh,u_cloud,u_scatter,u_water,u_sigma,u_bed;uniform float u_cloudAmt,u_f0,u_f0b,u_lamp,u_key,u_warm;
uniform highp sampler2DShadow tSh,tShD;uniform mat4 uLM,uLD;uniform sampler2D tBrush,tNoise;uniform vec4 uLamps[2];
${Er}${PM}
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
`,zM=`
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
}`;function Ji({vcol:s=!0,mattr:e=!0,map:t=null,side:n=gi,sway:i=0,color:r=null,figure:a=!1,rime:o=!1,thin:l=!1,uniforms:c={},extra:h=""}={}){const u=new wt({side:n,uniforms:{...ut,...t?{map:{value:t}}:{},uCol:{value:r||new k(1,1,1)},...c},vertexShader:zM,fragmentShader:`${zn}varying vec3 vW,vN;varying vec2 vU;varying float vI;uniform vec3 uCol;
#ifdef MATTR
varying vec4 vM;
#endif
#ifdef VCOL
varying vec3 vC;
#endif
${t?"uniform sampler2D map;":""}
void main(){if(uClip>.5&&vW.y<.0)discard;vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 a=uCol;float snow=0.,em=0.,ao=1.,wood=0.;
#ifdef VCOL
 a*=vC;
#endif
#ifdef MATTR
 snow=vM.x;em=vM.y;wood=vM.z;ao=vM.w;
#endif
${t?"a*=texture2D(map,vU).rgb;":""}
 vec2 br=brush(vW.xz+vW.y*vec2(.7,.4),.55);
 if(wood>1.5){float t=vU.x*2.,g=vn(vec2(t*7.,vU.y*5.)),l=smoothstep(.70,.78,vn(vec2(t*16.,vU.y*3.+floor(t*4.)*.7)))*smoothstep(.35,.6,vn(vec2(t*2.3,vU.y*4.)));a*=mix(.84,1.08,g);a=mix(a,vec3(.085,.050,.052),l*.85);a=mix(a,vec3(.15,.095,.09),smoothstep(.62,.80,vn(vec2(t*1.7,vU.y*2.)))*.55);}
 else if(wood>0.){float g=vn(vec2(vU.x*3.,vU.y*46.))*.5+vn(vec2(vU.x*9.,vU.y*130.))*.5;a*=mix(1.,.62+.62*g,wood);}
 vec3 P=vW+vec3(br.x,0.,br.y)*.05;float sh=sunS(P+N*.035);
 ${a?`// 角色：保留贴图里的手绘明暗，影里不让脸变蓝
 float n=dot(N,uSun),k=smoothstep(-.25,.55,n)*mix(.30,1.,sh);vec3 amb=mix(u_side,u_shade,smoothstep(-.4,.8,N.y));float al=dot(amb,vec3(.3,.5,.2));amb=mix(vec3(al)*vec3(1.06,1.,1.04),amb,.34)*1.28+.075;
 vec3 key=mix(u_lit,vec3(dot(u_lit,vec3(.33))),.25);vec3 c=a*(amb*.95+key*k*.60);float rim=pow(1.-abs(N.y*.4+dot(N,normalize(vec3(.34,.55,.72)))*.75),3.)*smoothstep(0.,.5,n+.35)*sh;c+=a*key*rim*.35+a*lamps(vW,N);`:o?`// 雾凇：半透散射，影里收掉大半饱和度（不再发紫），丛心靠 AO 透出一点天光蓝
 vec3 L=light(normalize(N+vec3(0.,.55,0.)),mix(sh,1.,.38));float Y=dot(L,LUMA);L=mix(L,vec3(Y)*vec3(1.0,.99,1.03),.36);vec3 c=a*L*mix(vec3(.26,.36,.78),vec3(1.04),smoothstep(0.,1.,ao))*(.95+.10*vI)*mix(.80,1.03,smoothstep(-.3,.75,dot(N,uSun)));`:`float s=smoothstep(.62-snow*.75,.70-snow*.75,N.y+br.x*.35)*step(.001,snow);
 vec3 L=light(N,sh);vec3 c=a*L*ao;vec3 sn=vec3(.96)*L;sn+=lamps(vW,N)*.8;c+=a*lamps(vW,N);c=mix(c,sn,s);`}
 c=mix(c,a*(em*2.0),step(.01,em)*mix(.45,1.,u_lamp));
 ${h}
 gl_FragColor=vec4(uDbg>.5?vec3(0.,0.,${l?"7.":a?"5.":"0."}):c,1.);}`});return s&&(u.defines.VCOL=1),e&&(u.defines.MATTR=1),i&&(u.defines.SWAY=i.toFixed(4)),l&&(u.defines.THIN=1),u}function BM(s,e=512){const t=new Nt(e,e,{wrapS:Tn,wrapT:Tn,minFilter:wn,magFilter:Ct,generateMipmaps:!0,depthBuffer:!1}),n=new Bs(new wt({depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;${Er}void main(){float best=9.;vec2 r=vec2(.5);for(int L=0;L<2;L++){float K=L==0?14.:26.;vec2 q=v*K,i=floor(q);for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 id=i+vec2(x,y);vec2 w=mod(id,K);vec4 h=h42(w+float(L)*31.7);vec2 e=id+h.xy-q;float a=.75+(h.z-.5)*1.5;e=mat2(cos(a),-sin(a),sin(a),cos(a))*e;e.x*=.34;float d=length(e)+(L==0?0.:.12);if(d<best){best=d;r=h22(w+9.1+float(L)*3.);}}}gl_FragColor=vec4(r,best,1.);}`}));return s.setRenderTarget(t),n.render(s),s.setRenderTarget(null),n.material.dispose(),t.texture}function kM(s){const t=new Nt(1024,1024,{type:qt,format:vi,wrapS:Tn,wrapT:Tn,minFilter:wn,magFilter:Ct,generateMipmaps:!0,depthBuffer:!1,anisotropy:4}),n=new Bs(new wt({depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;${Er}float pv(vec2 p,float P){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(mod(i,P)),h21(mod(i+vec2(1,0),P)),f.x),mix(h21(mod(i+vec2(0,1),P)),h21(mod(i+vec2(1,1),P)),f.x),f.y);}
    void main(){vec2 p=v*16.;gl_FragColor=vec4(pv(v*64.,64.),.5*pv(p,16.)+.25*pv(p*2.+vec2(3.7,1.3),32.)+.125*pv(p*4.+vec2(1.1,7.9),64.)+.0625*pv(p*8.+5.3,128.),0.,1.);}`}));return s.setRenderTarget(t),n.render(s),s.setRenderTarget(null),n.material.dispose(),t.texture}class VM{constructor(e,t,n=!1){this.r=e,this.scene=t;const i=(r,a)=>{const o=new Nt(r,a,{format:Wa,depthTexture:new Fi(r,a,Bn),generateMipmaps:!1});return o.depthTexture.compareFunction=Jl,o.depthTexture.minFilter=o.depthTexture.magFilter=Ct,o};this.st=n?i(4096,2048):i(8192,4096),this.dy=i(1024,1024),ut.tSh.value=this.st.depthTexture,ut.tShD.value=this.dy.depthTexture,this.cs=new Cs(-1,1,1,-1,1,200),this.cd=new Cs(-3.2,3.2,3.2,-3.2,1,60),this.cs.layers.set(3),this.cd.layers.set(4),this.mat=new ji({colorWrite:!1,side:Ut}),this.bias=new qe().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1)}out(e,t){e.updateProjectionMatrix(),t.value.multiplyMatrices(this.bias,e.projectionMatrix).multiply(e.matrixWorldInverse)}draw(e,t){const n=this.r,i=n.getRenderTarget(),r=this.scene.overrideMaterial,a=this.scene.background;this.scene.overrideMaterial=this.mat,this.scene.background=null,n.setRenderTarget(e),n.clear(),n.render(this.scene,t),n.setRenderTarget(i),this.scene.overrideMaterial=r,this.scene.background=a}bakeStatic(){const e=ut.uSun.value,[t,n]=Ke(1,0),i=new k(t,0,n);i.addScaledVector(e,-i.dot(e)).normalize();const r=new k().crossVectors(e,i),a=this.cs;a.up.copy(r),a.position.copy(e).multiplyScalar(90),a.lookAt(0,0,0),a.updateMatrixWorld();let o=[1e9,1e9],l=[-1e9,-1e9];const c=new k;for(const h of[-43,43])for(const u of[-28,20])for(const f of[-.2,1.8]){const[d,p]=Ke(h,u);c.set(d,f,p).applyMatrix4(a.matrixWorldInverse),o=[Math.min(o[0],c.x),Math.min(o[1],c.y)],l=[Math.max(l[0],c.x),Math.max(l[1],c.y)]}a.left=o[0],a.right=l[0],a.bottom=o[1],a.top=l[1],a.near=5,a.far=175,this.texel=[(l[0]-o[0])/this.st.width,(l[1]-o[1])/this.st.height],this.out(a,ut.uLM),this.draw(this.st,a)}dynamic(e,t){const i=a=>Math.round(a/.00625)*.00625,r=this.cd;e=i(e),t=i(t),r.position.copy(ut.uSun.value).multiplyScalar(30).add(new k(e,0,t)),r.lookAt(e,0,t),r.updateMatrixWorld(),this.out(r,ut.uLD),this.draw(this.dy,r)}}const wa=62,Ea=-46,Gf=38,js=ei.smoothstep,Mu=ei.lerp;function HM(s){const e=(_,R)=>{const A=_-$i.u,D=R-$i.v;return Math.exp(-(Math.hypot(A/7.2,D/5)**4))},t=(_,R)=>{const A=s.sdfUV(_,R),D=e(_,R);let F=s.heightUV(_,R,A);F+=(.86-F)*D*js(A,.4,2.2);const z=Math.max(0,A-3.2);return F+=(1-Math.exp(-z*.16))*(1.15*Lt(_*.115+3,R*.125+8)+.42*Lt(_*.33,R*.33+2)-.35)*(1-D)+.035*Math.max(0,-R-17)*(1-D),F},n=(_,R)=>t(...jt(_,R)),r=Math.round(wa*2/.3),a=Math.round((Gf-Ea)/.3),o=r+1,l=[],c=[],h=[],u=new Int32Array(o*(a+1)).fill(-1),f=new Float32Array(o*(a+1));for(let _=0;_<=a;_++)for(let R=0;R<=r;R++)f[_*o+R]=t(-wa+R*.3,Ea+_*.3);const d=.9;for(let _=0;_<=a;_++)for(let R=0;R<=r;R++){const A=-wa+R*.3,D=Ea+_*.3,F=_*o+R;if(s.sdfUV(A,D)<d-.28)continue;u[F]=l.length/3;const[z,W]=Ke(A,D),V=(f[_*o+Math.max(0,R-1)]-f[_*o+Math.min(r,R+1)])/(2*.3),X=(f[Math.max(0,_-1)*o+R]-f[Math.min(a,_+1)*o+R])/(2*.3),G=Math.hypot(V,1,X),J=Ke(V/G,X/G);l.push(z,f[F]-.012,W),c.push(J[0],1/G,J[1])}for(let _=0;_<a;_++)for(let R=0;R<r;R++){const A=u[_*o+R],D=u[_*o+R+1],F=u[(_+1)*o+R+1],z=u[(_+1)*o+R];A>=0&&D>=0&&F>=0&&h.push(A,F,D),A>=0&&F>=0&&z>=0&&h.push(A,z,F)}const p=new vt;p.setAttribute("position",new Ze(l,3)),p.setAttribute("normal",new Ze(c,3)),p.setAttribute("kind",new Bt(new Float32Array(l.length/3),1)),p.setIndex(h);const v={slush:[[1.4,null],[1,.205],[.76,.165],[.55,.13],[.38,.1],[.24,.078],[.12,.06],[.02,.046],[-.08,.036],[-.18,.028],[-.28,.021],[-.37,.015],[-.45,.01],[-.52,.006],[-.58,.002],[-.62,-.02],[-.62,-.05]],cornice:[[1.4,null],[1,.56],[.76,.53],[.55,.49],[.38,.455],[.24,.42],[.12,.375],[.03,.32],[-.02,.265],[-.005,.225],[-.1,.215],[-.22,.195],[-.31,.16],[-.345,.115],[-.315,.065],[-.24,.02],[-.2,-.05]],earth:[[1.4,null],[1,.6],[.76,.575],[.55,.55],[.38,.525],[.24,.495],[.12,.46],[.03,.415],[-.03,.37],[-.045,.33],[-.01,.305],[.035,.3,1],[.03,.23,1],[0,.15,1],[-.05,.07,1],[-.1,0,1],[-.13,-.06,1]]},m=v.slush.length,x=[],y=[],T=[];for(const _ of s.loops){const R=_.length,A=x.length/3;for(let D=0;D<=R;D++){const F=_[D%R],z=s.gradUV(F[0],F[1],.34),W=s.banks(F[0],F[1]),V=D%R,X=Lt(V*.075,3.1),G=Lt(V*.19,7.7),J=Lt(V*.055+40,1.3),ee=js(X,.6,.72),oe=(X-.5)*.34+(G-.5)*.2,be=(J-.5)*.42+(Lt(V*.31,5)-.5)*.12;for(let _e=0;_e<m;_e++){const We=v.slush[_e],ne=v.cornice[_e],K=v.earth[_e],P=_e>4?1:_e/5;let I=ne[0]-P*(_e<10?oe+ee*-.26:be),U=ne[1]===null?null:ne[1]*(1-ee*.3*(_e<10?1:0))*(.86+.3*G);const N=K[0]-P*oe*.34,O=K[1]===null?null:K[1]*(_e<11?.94+.14*X:1),j=(We[0]-(_e>2?((G-.5)*.26+(X-.5)*.42)*Math.min(1,_e/9):0))*W.slush+I*W.cornice+N*W.earth,ae=F[0]+z[0]*j,Z=F[1]+z[1]*j,[ie,se]=Ke(ae,Z),me=js(J,.3,.62)*(.55+.45*G),ve=_e===9||_e===10||_e===11?Mu(O,.05+.1*G,Math.max(me*.92,1-js(W.earth,.55,.98))):O;let Ee;We[1]===null?Ee=t(ae,Z):(Ee=We[1]*W.slush+U*W.cornice+ve*W.earth,_e<5&&(Ee=Mu(Ee,Math.max(Ee,t(ae,Z)),1-_e/5))),x.push(ie,Ee,se),y.push((K[2]||0)*js(W.earth,.35,.75))}}for(let D=0;D<R;D++)for(let F=0;F<m-1;F++){const z=A+D*m+F,W=z+m;T.push(z,z+1,W,W,z+1,W+1)}}const M=new vt;M.setAttribute("position",new Ze(x,3)),M.setAttribute("kind",new Ze(y,1)),M.setIndex(T),M.computeVertexNormals();{const _=M.attributes.normal;let R=0;const A=new k,D=new k;for(const V of s.loops){const X=R+V.length*m;for(let G=0;G<m;G++)A.fromBufferAttribute(_,R+G).add(D.fromBufferAttribute(_,X+G)).normalize(),_.setXYZ(R+G,A.x,A.y,A.z),_.setXYZ(X+G,A.x,A.y,A.z);R=X+m}const F=(V,X)=>{const J=t(V-.12,X)-t(V+.12,X),ee=t(V,X-.12)-t(V,X+.12),oe=Math.hypot(J,2*.12,ee),be=Ke(J/oe,ee/oe);return[be[0],2*.12/oe,be[1]]},z=M.attributes.position;let W=0;for(let V=1;V<_.count;V+=m)W+=_.getY(V);if(W<0){for(let X=0;X<_.count;X++)_.setXYZ(X,-_.getX(X),-_.getY(X),-_.getZ(X));const V=M.index.array;for(let X=0;X<V.length;X+=3){const G=V[X];V[X]=V[X+1],V[X+1]=G}}for(let V=0;V<_.count;V++){const X=V%m;if(X>4)continue;const G=F(...jt(z.getX(V),z.getZ(V))),J=X<3||_.getY(V)<.35?1:X===3?.6:.25;A.fromBufferAttribute(_,V).lerp(D.set(...G),J).normalize(),_.setXYZ(V,A.x,A.y,A.z)}}const w=new wt({uniforms:ut,side:Ut,vertexShader:"attribute float kind;varying vec3 vW,vN;varying float vK;void main(){vW=position;vN=normal;vK=kind;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`${zn}varying vec3 vW,vN;varying float vK;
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
 gl_FragColor=vec4(c,1.);if(uDbg>.5)gl_FragColor=vec4(vK>.3?.3:1.,sh,smoothstep(-.06,.40,dot(n2,uSun)),1.);}`}),S=new Ft(p,w),g=new Ft(M,w);S.name="snow",g.name="overhang";for(const _ of[S,g])_.frustumCulled=!1,_.matrixAutoUpdate=!1,_.layers.enable(3);return S.layers.disable(0),S.layers.enable(5),{ground:S,lip:g,groundH:n,hUV:t}}const gn=s=>()=>{s|=0,s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},ha=new nt,Xe=s=>(ha.set(s),[ha.r,ha.g,ha.b]);class bn{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.u=[],this.r=[],this.i=[]}get count(){return this.p.length/3}add(e,t,n,i=[0,0,0,1]){const r=(e.index,e),a=r.attributes.position,o=r.attributes.normal,l=r.attributes.uv,c=this.count,h=new k,u=new st().getNormalMatrix(t),f=t.determinant()<0;for(let p=0;p<a.count;p++){h.fromBufferAttribute(a,p).applyMatrix4(t),this.p.push(h.x,h.y,h.z),h.fromBufferAttribute(o,p).applyMatrix3(u).normalize(),this.n.push(h.x,h.y,h.z);const v=typeof n=="function"?n(p,a):n;this.c.push(...v),this.m.push(...i),this.r.push(0),l?this.u.push(l.getX(p),l.getY(p)):this.u.push(0,0)}const d=r.index?r.index.array:[...Array(a.count).keys()];for(let p=0;p<d.length;p+=3)f?this.i.push(c+d[p],c+d[p+2],c+d[p+1]):this.i.push(c+d[p],c+d[p+1],c+d[p+2]);return this}limb(e,t,n,i,r,a,o){const l=new k().subVectors(t,e),c=l.length();if(c<1e-5)return;l.divideScalar(c);const h=new k(Math.abs(l.y)>.9?1:0,Math.abs(l.y)>.9?0:1,0).cross(l).normalize(),u=new k().crossVectors(l,h),f=this.count;for(let d=0;d<2;d++)for(let p=0;p<=r;p++){const v=p/r*Math.PI*2,m=Math.cos(v),x=Math.sin(v),y=d?i:n,T=d?t:e,M=h.x*m+u.x*x,w=h.y*m+u.y*x,S=h.z*m+u.z*x;this.p.push(T.x+M*y,T.y+w*y,T.z+S*y),this.n.push(M,w,S),this.c.push(...a),this.m.push(...o),this.r.push(y),this.u.push(d*c*.5,p/r)}for(let d=0;d<r;d++){const p=f+d,v=p+r+1;this.i.push(p,p+1,v,v,p+1,v+1)}}tube(e,t,n,i,r){const a=e.length,o=this.count,l=new k,c=new k,h=new k;let u=0;for(let f=0;f<a;f++){l.subVectors(e[Math.min(a-1,f+1)],e[Math.max(0,f-1)]).normalize(),f||c.set(Math.abs(l.y)>.9?1:0,Math.abs(l.y)>.9?0:1,0).cross(l).normalize(),c.addScaledVector(l,-c.dot(l)).normalize(),h.crossVectors(l,c),f&&(u+=e[f].distanceTo(e[f-1]));const d=f&&f<a-1?(t[f-1]-t[f+1])/Math.max(1e-4,e[f-1].distanceTo(e[f+1])):0;for(let p=0;p<=n;p++){const v=p/n*Math.PI*2,m=Math.cos(v),x=Math.sin(v),y=t[f],T=c.x*m+h.x*x,M=c.y*m+h.y*x,w=c.z*m+h.z*x,S=Math.hypot(1,d);this.p.push(e[f].x+T*y,e[f].y+M*y,e[f].z+w*y),this.n.push((T+l.x*d)/S,(M+l.y*d)/S,(w+l.z*d)/S),this.c.push(...i);const g=typeof r=="function"?r(f,e[f]):r;this.m.push(...g),this.r.push(y),this.u.push(u*.5,p/n)}}for(let f=0;f<a-1;f++)for(let d=0;d<n;d++){const p=o+f*(n+1)+d,v=p+n+1;this.i.push(p,p+1,v,v,p+1,v+1)}}build(){const e=new vt,t=(n,i)=>new Bt(new Float32Array(n),i);return e.setAttribute("position",t(this.p,3)),e.setAttribute("normal",t(this.n,3)),e.setAttribute("col",t(this.c,3)),e.setAttribute("mat",t(this.m,4)),e.setAttribute("uv",t(this.u,2)),this.r.length===this.p.length/3&&e.setAttribute("rad",t(this.r,1)),e.setIndex(this.i),e}}const bt=(s,e,t,n=0,i=0,r=0,a=1,o=a,l=a)=>new qe().compose(new k(s,e,t),new on().setFromEuler(new ti(n,i,r,"YXZ")),new k(a,o,l));function Yn(s,e,t,n=.55,i=20){const r=new Ns(1,i,Math.max(10,i>>1)),a=r.attributes.position,o=(l,c)=>Math.sign(l)*Math.abs(l)**c;for(let l=0;l<a.count;l++){let c=a.getX(l),h=a.getY(l),u=a.getZ(l);a.setXYZ(l,o(c,n)*s/2,h>0?o(h,.8)*e:h*e*.25,o(u,n)*t/2)}return r.computeVertexNormals(),r}function Oo(s,e,{h:t=7,r:n=.16,lean:i=0,dir:r=0,bark:a=Xe("#cfc4c0"),twig:o=Xe("#6b4a42"),birch:l=!0,snow:c=.5,depth:h=4,spread:u=.72,first:f=.3,limbs:d=8,dens:p=[1,1,.85,.75],rmin:v=.006,droop:m=0,up:x=.06,root:y=0}){const T=(g,_,R)=>new k(g,_,R),M=T(Math.sin(i)*Math.cos(r),Math.cos(i),Math.sin(i)*Math.sin(r)),w=(g,_,R)=>g.map((A,D)=>A+(_[D]-A)*R),S=(g,_,R,A,D)=>{const F=[9,5,4,3,2][D],z=[9,6,4,3,3][D];let W=g.clone();const V=_.clone(),X=[W.clone()],G=[A];D===0&&y&&(X.unshift(W.clone().addScaledVector(_,-y)),G.unshift(.012));for(let ee=0;ee<F;ee++){const oe=(ee+1)/F,be=Math.max(v,A*(1-oe*(D===0?.8:.72))),_e=D===0?.13:.36;V.add(T((e()-.5)*_e,(e()-.5)*_e*.6+(D===0?.05:D<3?x:-m),(e()-.5)*_e)).normalize();const We=W.clone().addScaledVector(V,R/F);if(X.push(We.clone()),G.push(be),W=We,D<h&&(D>0||oe>f)){const ne=D===0?d/F*1.4:p[D];for(let K=0;K<Math.floor(ne+e());K++){const P=e()*6.283,I=u*(.72+e()*.55),U=T(Math.cos(P),0,Math.sin(P));U.addScaledVector(V,-U.dot(V)).normalize();const N=V.clone().multiplyScalar(Math.cos(I)).addScaledVector(U,Math.sin(I)).normalize();S(W,N,R*(D===0?.42:.56)*(1.2-oe*.55)*(.7+e()*.6),Math.max(v,be*.6),D+1)}}}const J=D===0?a:D===1?w(a,o,.55):o;s.tube(X,G,z,J,[D<3?c:c*.5,0,l&&D<2?2:.5,.82+.18*Math.min(1,D)])};return S(T(0,-.15,0),M,t,n,0),s}const Hl=s=>s.map(([e,t])=>Ke(e,t)),_s=(s,e,t,n,i,r=1,a=1)=>Array.from({length:i},(o,l)=>{const c=n+r*l/i*Math.PI*2;return[s+Math.cos(c)*t*a,e+Math.sin(c)*t]}),Wf={tour:[[-13,1.6],[-16.8,3.4],[-20.4,-.2],[-24.2,-2.8],[-27.4,-5.2],[-24.6,-7.6],[-21,-8.2],[-18.2,-4.6],[-14.6,-1.2],[-10.8,2.2],[-10.2,6.6],[-8.4,10.4],[-4.4,11.8],[-.4,10.4],[2.8,7.4],[6.4,3.4],[9.6,-.2],[13.6,-4.4],[17.6,-7.8],[21.4,-9.8],[25.2,-7.6],[25.2,-3.8],[21.6,-2.2],[18,-3.8],[17.8,-7],[21.2,-8.4],[24,-6],[22,-3.6],[17.6,-4.4],[13.4,-4],[9,.4],[5.6,4.2],[2,5.6],[-1.6,4.8],[-5.4,3.6],[-9.6,2]],pond:_s(vu.u,vu.v,3.7,Math.PI*.5,14,1,1.14),wide:[..._s(-22.2,-4.8,3.6,.7,10,1,1.1),..._s(-15.4,1,3.5,.7+Math.PI,10,-1,1.1)],cross:[[-27,-5.4],[-23,-7.8],[-19,-4.4],[-14.4,-.6],[-10.6,3.6],[-13.4,4.6],[-17,2],[-20.4,-1.6],[-24.6,-2.6],[-27.6,-4.4]],eight:[..._s(-22.4,-4.6,3.7,.7,10,1,1.08),..._s(-15.4,1.2,3.6,.7+Math.PI,10,-1,1.08)],log:[[-10.6,3.4],[-10.2,7],[-8.2,10.6],[-4.4,11.8],[-.6,10.6],[2.4,7.6],[1.8,5.4],[-2,4.6],[-6.8,3]],neck:[[-2,4.8],[2.6,7],[6.4,3.6],[9.8,-.4],[13.8,-4.6],[17.8,-5.4],[13.6,-3.8],[9.2,.4],[6,4.6],[1.6,9.2]]},Ii=Object.fromEntries(Object.entries(Wf).map(([s,e])=>[s,Hl(e)])),Aa={carve:_s(-21.2,-3.4,4.1,0,14,1,1.12),glide:[[-7.4,3.2],[-11.2,2.6],[-15,.4],[-19,-2.8],[-23,-5.4],[-27,-5.8]],stop:[[-19.4,-3.2],[-16.2,-1.4],[-13,.8],[-10.6,3.4],[-8.8,5.9],[-7,7.4],[-5.2,8.4],[-3.4,9.2]]},ke=(s,e,t)=>new k(s,e,t),ln=(s,e,t)=>new Oi(s,e,t),ua=Xe("#8f5236"),zo=Xe("#6a3c2a"),GM=Xe("#2c1b1c"),Mn=[.96,.96,.96],yu=Xe("#7a5548"),WM=Xe("#c98544"),XM=Xe("#b06c38"),Bo=Xe("#d9cfcb");function qM(s,e){const t=new Qn,n=gn(113),i=[],r=[],a=[...Object.values(Wf),...Object.values(Aa)].flatMap(K=>K.flatMap((P,I)=>{const U=K[(I+1)%K.length];return Math.hypot(P[0]-U[0],P[1]-U[1])>7?[P]:[0,.25,.5,.75].map(N=>[P[0]+(U[0]-P[0])*N,P[1]+(U[1]-P[1])*N])})),o=(K,P)=>a.reduce((I,U)=>Math.min(I,Math.hypot(U[0]-K,U[1]-P)),99),l=Ji({side:Ut}),c=Ji({side:Ut,extra:"if(snow<.6)c=mix(c,a*(u_lit*.55+vec3(.50,.40,.34)),.55*(1.-s));"}),h=new bn,u=(K,P=!0)=>(K.frustumCulled=!1,P&&K.layers.enable(3),t.add(K),K),f=(K,P,I,U,{shadow:N=!0,layer:O=0,rad:L=3}={})=>{const j=new es(K,I,Math.max(1,P.length));return j.count=P.length,P.forEach((ae,Z)=>j.setMatrixAt(Z,ae)),j.name=U,j.layers.set(O),u(j,N),r.push({o:j,list:P,rad:L,uv:P.map(ae=>jt(ae.elements[12],ae.elements[14]))}),j};{const K=Math.cos(pt.yaw),P=-Math.sin(pt.yaw),I=34,U=.17,N=se=>{const me=.34*Math.sin((se-.5)*2.6)**2*(se>.5?1:.5);return ke(pt.x+K*(se-.5)*pt.len-P*-me,U+.1*(1-se)+.035*Math.sin(se*9),pt.z+P*(se-.5)*pt.len-K*me)},O=se=>pt.r*(1.02-.4*se+.62*Math.exp(-se*11)+.04*Math.sin(se*31)+.035*Math.sin(se*13+1)),L=Xe("#9c6f66");h.tube(Array.from({length:I+1},(se,me)=>N(me/I)),Array.from({length:I+1},(se,me)=>O(me/I)),26,L,[0,0,.95,1]);for(const[se,me]of[[0,-1],[1,1]]){const ve=new Fa(O(se),26);h.add(ve,new qe().makeTranslation(...N(se).toArray()).multiply(new qe().makeRotationY(me*Math.PI/2+pt.yaw)),(Ee,pe)=>{const $e=Math.hypot(pe.getX(Ee),pe.getY(Ee))/O(se);return Xe($e>.9?"#7d5349":"#cf9f7c")},[0,0,.25,1]);for(const Ee of[.32,.55,.76])h.add(new dc(O(se)*Ee,O(se)*(Ee+.05),26),new qe().makeTranslation(...N(se).add(ke(K*me*.006,0,P*me*.006)).toArray()).multiply(new qe().makeRotationY(me*Math.PI/2+pt.yaw)),Xe("#a87256"),[0,0,0,1])}const j=96,ae=16,Z=h.count;for(let se=0;se<=j;se++){const me=se/j,ve=N(me),Ee=O(me),pe=Math.exp(-(((me-.5)/.24)**4)),$e=.5+.5*Math.sin(me*21+1)*Math.sin(me*8.3),Je=Math.min(1,me*12,(1-me)*12)**.6,it=(.06+.22*$e)*(1-.74*pe)*Je+.012,H=(.6+.32*$e+.12*Math.sin(me*47))*Je;for(let xt=0;xt<=ae;xt++){const ue=xt/ae*2-1,Me=ue*H-.1,fe=Math.sqrt(Math.max(0,1-ue*ue)),Qe=Ee+it*fe**.55+.004;h.p.push(ve.x-P*Math.sin(Me)*Qe,ve.y+Math.cos(Me)*Qe,ve.z+K*Math.sin(Me)*Qe);const Ue=Math.sin(Me*.8+ue*ue*ue*1.05);h.n.push(-P*Ue,Math.sqrt(Math.max(.02,1-Ue*Ue)),K*Ue),h.c.push(...Mn),h.m.push(0,0,0,1),h.r.push(0),h.u.push(0,0)}}for(let se=0;se<j;se++)for(let me=0;me<ae;me++){const ve=Z+se*(ae+1)+me,Ee=ve+ae+1;h.i.push(ve,ve+1,Ee,Ee,ve+1,Ee+1)}for(const[se,me,ve,Ee,pe]of[[.8,.55,1.6,.11,.8],[.9,-.75,1.25,.09,.6],[.7,-1.25,.95,.08,.2],[.965,.1,.9,.075,1.3],[.985,.8,.7,.06,1],[.985,-.5,.6,.05,1.5],[.24,-.85,1.1,.09,-.4],[.03,.15,1.2,.14,-.8],[.02,-1,1.05,.12,-.7],[.03,1.25,1,.11,-.6],[.01,2.1,.75,.09,-.8],[0,-.45,.9,.08,-1.4],[0,.75,.8,.07,-1.2],[.16,.5,.8,.07,-.3]]){const $e=N(se);let Je=ke(K*pe-P*Math.sin(me),Math.max(-.2,Math.cos(me)),P*pe+K*Math.sin(me)).normalize(),it=$e.clone();const H=6,xt=[it.clone()],ue=[Ee*1.2];for(let Me=0;Me<H;Me++){const fe=it.clone().addScaledVector(Je,ve/H);if(xt.push(fe.clone()),ue.push(Ee*(1.05-Me*.15)),Me>1&&Me%2===0){const Qe=Je.clone().add(ke((n()-.5)*1.4,.35,(n()-.5)*1.4)).normalize(),Ue=fe.clone().addScaledVector(Qe,ve*.34);h.limb(fe,Ue,Ee*.42,Ee*.16,6,L,[.8,0,.5,1]),h.limb(Ue,Ue.clone().addScaledVector(Qe.add(ke(n()-.5,n()*.3,n()-.5)).normalize(),ve*.2),Ee*.16,Ee*.06,4,L,[.6,0,.5,1])}Je=Je.clone().add(ke((n()-.5)*.5,.1,(n()-.5)*.5)).normalize(),it=fe}h.tube(xt,ue,10,L,[.8,0,.6,1])}const ie=N(-.02);for(let se=0;se<11;se++){const me=se*.571,ve=.3*(.5+n()*.5),Ee=.55+n()*.75,pe=ie.clone().add(ke(Math.cos(me)*ve,-.1,Math.sin(me)*ve));h.limb(pe,pe.clone().add(ke(Math.cos(me)*.12+(n()-.5)*.16,Ee,Math.sin(me)*.12+(n()-.5)*.16)),.11+n()*.05,.018,6,se%3?L:Xe("#b98a70"),[.45,0,.9,1])}h.add(Yn(.62,.17,.52,.8,14),bt(ie.x-.02,ie.y+.52,ie.z,.1,.3,-.15),Mn);for(let se=0;se<9;se++){const me=n()*1.1-.05,ve=n()>.5?1:-1,Ee=N(Math.min(1,Math.max(0,me))),pe=O(.5)*(.9+n()*.5)*ve;h.add(Yn(.5+n()*.6,.05+n()*.05,.3+n()*.3,.8,12),bt(Ee.x-P*pe,0,Ee.z+K*pe,0,n()*6,0),Mn)}}{const[K,P]=Ke(-.2,11.2),I=Ta(.9,-.42)-Math.PI/2,U=ke(Math.cos(I),.02,-Math.sin(I)),N=ke(K,.1,P),O=N.clone().addScaledVector(U,2.7);h.tube([0,.25,.5,.75,1].map(L=>N.clone().lerp(O,L).add(ke(0,.05*Math.sin(L*5),0))),[.15,.14,.125,.11,.08],12,Bo,[.72,0,2,1]);for(const[L,j,ae]of[[.3,1,.9],[.62,-1,.7],[.82,1,1.1]]){const Z=N.clone().lerp(O,L),ie=ke(U.z*j+U.x*.6,.75,-U.x*j+U.z*.6).normalize(),se=Z.clone().addScaledVector(ie,ae*.6);h.limb(Z,se,.055,.035,6,Bo,[.7,0,2,1]),h.limb(se,se.clone().addScaledVector(ie.add(ke(n()-.5,.2,n()-.5)).normalize(),ae*.5),.035,.012,5,yu,[.7,0,.5,1])}s.obstacles.push({x:N.x*.6+O.x*.4,z:N.z*.6+O.z*.4,r:.8,kind:"log2"},{x:O.x,z:O.z,r:.35,kind:"log2"})}{const K=$i.yaw,P=.8,I=5.8,U=3.5,N=1.66,O=new qe().compose(ke($i.x,P,$i.z),new on().setFromAxisAngle(ke(0,1,0),K),ke(1,1,1)),L=(ue,Me,fe,Qe,Ue,Oe=[0,0,0,1],C=0,b=0,Y=0)=>h.add(ue,O.clone().multiply(bt(Me,fe,Qe,C,b,Y)),Ue,Oe),j=(ue,Me,fe,Qe,Ue,Oe,C)=>h.limb(ue.clone().applyMatrix4(O),Me.clone().applyMatrix4(O),fe,Qe,Ue,Oe,C),ae=["#96553a","#84452f","#a15f40","#77402c","#8d4e35"],Z=ue=>Lt(ue*3.7,1.1)-.5;L(ln(I+.2,.5,U+.2),0,-.22,0,Xe("#4a3a40"),[0,0,.3,.9]);for(let ue=0;ue<8;ue++)for(const Me of[-1,1]){const fe=Z(ue*5+Me)*.3,Qe=.06+ue*.212;j(ke(-I/2-.16+fe,Qe,Me*U/2),ke(I/2+.16+fe*.6,Qe+Z(ue+Me)*.05,Me*U/2),.118,.112,8,Xe(ae[(ue*2+(Me>0?1:0))%5]),[0,0,.85,.72+ue*.04]),j(ke(Me*I/2,Qe+.1,-U/2-.16+fe),ke(Me*I/2,Qe+.1+Z(ue*2)*.04,U/2+.18),.116,.112,8,Xe(ae[(ue*3+1)%5]),[0,0,.85,.72+ue*.04])}const ie=U/2+.11,se=-1.35;L(ln(1.04,1.36,.16),se,.64,ie-.02,Xe("#130c10"),[0,0,0,1]);for(const ue of[-1,1])L(ln(.13,1.5,.2),se+ue*.56,.66,ie+.03,Xe("#a8643f"),[0,0,.9,1],0,0,ue*.02);L(ln(1.34,.15,.22),se,1.42,ie+.03,Xe("#9b5a3a"),[.35,0,.9,1],0,0,.03),L(ln(.3,1.28,.05),se-.36,.62,ie+.06,Xe("#4b2a22"),[0,0,.9,1],0,.5,0);{L(ln(1,.74,.12),1.1,.98,ie,Xe("#a8623c"),[0,0,.9,1]),L(ln(.8,.54,.06),1.1,.98,ie+.05,[.86,.36,.12],[0,.34,0,1]);for(const fe of[-.24,-.08,.08,.24])L(ln(.045,.56,.05),1.1+fe*1.2,.98,ie+.09,Xe("#3b221c"),[0,0,.4,1]);L(ln(.8,.045,.05),1.1,.98,ie+.09,Xe("#3b221c"),[0,0,.4,1]),L(ln(.34,.66,.05),1.1+.74,.95,ie+.08,Xe("#7a4a34"),[0,0,.9,1],0,.25,-.09),L(Yn(1.08,.11,.22),1.1,.58,ie+.08,Mn);const Me=ke(1.1,.98,ie+.5).applyMatrix4(O);ut.uLamps.value[0].set(Me.x,Me.y,Me.z,.55)}const me=1.72,ve=U/2+.62,Ee=Math.hypot(me,ve),pe=I+1.15,$e=(ue,Me)=>-.27*(1-(2*ue/pe)**2)*(1-Me*.55)+.05*Math.sin(ue*1.9+Me*2)*Me,Je=Math.atan2(me,ve),it=(ue,Me,fe)=>[ue,N+me*(1-Me)+$e(ue,Me),fe*ve*Me];for(const ue of[-1,1])for(let Me=0;Me<30;Me++)for(let fe=0;fe<4;fe++){const Qe=((Me+.5)/30-.5)*pe,Ue=(fe+.5)/4,Oe=Me*7+fe*3+ue,C=it(Qe,Ue,ue);ue>0&&Lt(Oe*1.7,3)>.93||L(ln(pe/30*.93,.045,Ee/4*1.16),Qe+Z(Oe)*.02,C[1]+Z(Oe+9)*.035,C[2],Xe(["#5a372b","#6d4432","#4a2d25","#7c5039","#623b2d"][Oe%5<0?0:Oe%5]),[0,0,.9,1],ue*(Je+Z(Oe+4)*.1),Z(Oe+5)*.05,0)}for(const ue of[-1,1])L(new vt().setAttribute("position",new Ze([0,me-.05,0,-U/2,0,0,U/2,0,0],3)).setAttribute("normal",new Ze([0,0,1,0,0,1,0,0,1],3)).setAttribute("uv",new Ze([.5,1,0,0,1,0],2)),ue*I/2,N-.05,0,Xe("#6d3d2b"),[0,0,.9,.85],0,ue*Math.PI/2);const H=new st().setFromMatrix4(O);for(const ue of[-1,1]){const Qe=h.count,Ue=(C,b)=>{const Y=(C-.5)*pe,de=b*Ee;let le=Math.min(Math.min(C,1-C)*pe,(1.04-b)*Ee)*1;if(ue>0){const Se=-.62+2.15*b**.75+.13*Math.sin(de*4.1)+.06*Math.sin(de*9),Te=2.75-.95*b+.1*Math.sin(de*3.3+1);le=Math.min(le,Y<Se?Se-Y:Y>Te?Y-Te:-Math.min(Y-Se,Te-Y))}return le<=0?0:(.3+.07*Math.sin(Y*1.7+ue)*Math.cos(de*2)+.05*b)*Math.sqrt(Math.min(1,le/.3))},Oe=(C,b)=>{const Y=Ue(C,b),de=(C-.5)*pe,le=it(de,b*1.05,ue),Se=Math.max(0,b-.9)*-.5;return[de,le[1]+Y*Math.cos(Je)+(Y>0?.03:-.03)+Se,le[2]+ue*Y*Math.sin(Je)*.8]};for(let C=0;C<=34;C++)for(let b=0;b<=96;b++){const Y=b/96,de=C/34,le=.008,Se=Oe(Y,de),Te=Oe(Math.min(1,Y+le),de),ce=Oe(Math.max(0,Y-le),de),he=Oe(Y,Math.min(1,de+le)),we=Oe(Y,Math.max(0,de-le)),Fe=Te.map((ye,Ae)=>ye-ce[Ae]),B=he.map((ye,Ae)=>ye-we[Ae]),re=ke(B[1]*Fe[2]-B[2]*Fe[1],B[2]*Fe[0]-B[0]*Fe[2],B[0]*Fe[1]-B[1]*Fe[0]).normalize();re.y<0&&re.negate(),re.applyMatrix3(H);const ge=ke(...Se).applyMatrix4(O);h.p.push(ge.x,ge.y,ge.z),h.n.push(re.x,re.y,re.z),h.c.push(...Mn),h.m.push(0,0,0,1),h.r.push(0),h.u.push(Y,de)}for(let C=0;C<34;C++)for(let b=0;b<96;b++){if(Ue((b+.5)/96,(C+.5)/34)<=.02)continue;const Y=Qe+C*97+b,de=Y+96+1;h.i.push(Y,de,Y+1,Y+1,de,de+1)}}for(let ue=0;ue<12;ue++)L(Yn(.5+n()*.9,.14+n()*.26,.4+n()*.5,.75,12),.2+n()*2.6,-.05,ie+.35+n()*.8,Mn,[0,0,0,1],0,n()*6);for(let ue=0;ue<16;ue++){const Me=-3.2+n()*3.6,fe=.08+n()*.26;L(new hc(.02+n()*.014,fe,5),Me,N-.16-fe/2,ve+.03,[.75,.85,1],[0,0,0,1],Math.PI)}L(ln(1.3,.1,.62),se,-.02,ie+.36,ua,[.3,0,.9,1],0,.06,.03);for(let ue=0;ue<6;ue++)j(ke(2.5+ue*.11,-.05,ie+.12),ke(2.42+ue*.13,1.05+n()*.45,ie-.02),.028,.02,5,Xe("#8a6048"),[.5,0,.7,1]);const xt=(ue,Me,fe)=>ke(-4.9+ue,Me-.1,.7+fe);for(const[ue,Me,fe]of[[-1.15,-.75,1.55],[1.1,-.8,1.62],[-1.2,.75,1.14],[1.15,.8,1.06]])j(xt(ue,-.3,Me),xt(ue+Z(ue*9)*.22,fe,Me+Z(Me*7)*.16),.075,.062,7,zo,[.2,0,.8,1]);for(let ue=0;ue<9;ue++)L(ln(2.75,.05,.24),-4.9+Z(ue)*.12,1.44-ue*.063,-.3+ue*.235+.1,Xe(ae[ue%5]),[.1,0,.9,1],.26,Z(ue+3)*.03,.02);L(Yn(2.95,.36,2.25,.5,26),-4.92,1.27,.72,Mn,[0,0,0,1],.26,.03,.03);for(let ue=0;ue<4;ue++)for(let Me=0;Me<9-ue;Me++){const fe=-5.85+Me*.215+ue*.1,Qe=.25+Z(ue*9+Me)*.3;j(ke(fe,.03+ue*.19,Qe-.05),ke(fe+Z(Me)*.08,.03+ue*.19+Z(Me+4)*.06,Qe+.95),.098,.092,7,Xe(["#a8704c","#8e5a40","#b58058","#7a4d38"][(Me*3+ue)%4]),[ue===3?.5:0,0,.7,.9])}for(let ue=0;ue<7;ue++){const Me=xt(1.35+n()*.8,.02,.4+n()*1.3);j(Me,Me.clone().add(ke(n()-.5,.05+n()*.16,n()-.5).multiplyScalar(1.1)),.06,.05,6,ua,[.6,0,.7,1])}}const d=(K,P)=>{const I=gn(P);let U=null;for(let N=0;N+1<K.length;N++){const[O,L]=[K[N],K[N+1]],j=Math.round(Math.hypot(L[0]-O[0],L[1]-O[1])/.62);for(let ae=0;ae<j;ae++){const Z=ae/j,ie=O[0]+(L[0]-O[0])*Z+(I()-.5)*.12,se=O[1]+(L[1]-O[1])*Z+(I()-.5)*.12,[me,ve]=Ke(ie,se),Ee=e(me,ve),pe=.62+I()*.42,$e=ke(me+(I()-.5)*.34,Ee+pe,ve+(I()-.5)*.34),Je=ke(me,Ee-.2,ve);if(I()<.1){U=null;continue}h.limb(Je,$e,.05,.036,6,I()>.5?zo:Xe("#86604f"),[.35,0,.8,1]),h.add(Yn(.12,.07,.12,.9,8),bt($e.x,$e.y-.01,$e.z),Mn);const it=Je.clone().lerp($e,.8),H=Je.clone().lerp($e,.52);U&&(I()<.86&&h.limb(U[0],it,.03,.026,5,Xe("#7d5747"),[.6,0,.8,1]),I()<.62&&h.limb(U[1],H.add(ke(0,I()<.2?-.22:0,0)),.027,.023,5,zo,[.6,0,.8,1])),U=[it,H]}}};d([[21.4,-17.4],[25,-15.8],[28.6,-13],[31.2,-9.6]],5),d([[7,-15.4],[9.4,-12.6],[11.4,-9.8]],8),d([[-14.6,-11.6],[-11,-9],[-7.8,-5.6]],12),d([[-31.4,5.4],[-28,8],[-24.4,9.4]],17);const p=(K,P,I,U)=>{const N=gn(U),[O,L]=Ke(K,P),j=e(O,L),ae=ke(O,j+1.75*I,L);for(let Z=0;Z<3;Z++){const ie=Z*2.094+N(),se=ke(O+Math.cos(ie)*.62*I,j-.1,L+Math.sin(ie)*.62*I),me=ae.clone().addScaledVector(ae.clone().sub(se).normalize(),.26);h.limb(se,me,.04,.026,6,Xe("#8a6250"),[.45,0,.8,1])}h.add(Yn(.22,.1,.22,.9,10),bt(ae.x,ae.y,ae.z),Mn),h.limb(ae,ke(O,j+.82*I,L),.01,.01,4,GM,[0,0,0,1]);for(let Z=0;Z<5;Z++){const ie=Z*1.3;h.limb(ke(O-.26+Math.cos(ie)*.04,j+.76*I+Math.sin(ie)*.05,L-.1),ke(O+.28+Math.cos(ie)*.05,j+.78*I+Math.sin(ie)*.05,L+.1),.026,.022,5,ua,[.5,0,.7,1])}};p(27.4,-11.6,1,4),p(-9.2,-8.4,.9,6);{const K=[26.6,-1];for(let P=0;P<8;P++){const I=P*.27,U=K[0]+I*.82+(n()-.5)*.05,N=K[1]+I*.57+(n()-.5)*.06,[O,L]=Ke(U,N);P!==4&&h.add(ln(1.25+n()*.3,.055,.21),bt(O,Math.max(.16,e(O,L)-.22)+(n()-.5)*.06,L,(n()-.5)*.12,Ta(.82,.57)+(n()-.5)*.14,(n()-.5)*.08),P%2?ua:Xe("#7d4a35"),[.42,0,.9,1])}}const v={pale:{bark:Bo,twig:yu},gold:{bark:Xe("#d2b49e"),twig:WM},dusk:{bark:Xe("#a98f8c"),twig:Xe("#5f434a")}},m=(K,P)=>Oo(new bn,gn(K),{h:8,r:.13,lean:.06,...P}).build(),x=[m(11,{...v.pale,limbs:9}),m(23,{...v.gold,limbs:10,h:7.4,spread:.8,dens:[1,1.15,.95,.75]}),m(37,{...v.dusk,limbs:8,h:8.6}),m(51,{...v.gold,twig:XM,limbs:9,h:6.6,r:.15,spread:.88,first:.2})],y=[[],[],[],[]],T=(K,P,I,U=1,N=n()*6.28)=>{const[O,L]=Ke(P,I);y[K].push(bt(O,e(O,L),L,0,N,0,U,U*(.92+n()*.16),U)),h.add(Yn(.9*U,.15,.8*U,.85,12),bt(O,e(O,L)-.04,L,0,n()*6),Mn)};for(const[K,P,I,U]of[[0,-15.4,-9.8,1],[2,-11.4,-11.6,1.05],[0,-8.4,-4.6,.92],[2,-18.4,-14.4,1.1],[0,-22.6,-15.6,1],[2,-29.4,-17,1],[0,-34,-13,1.05],[1,-5.6,-3.4,.95],[0,-2.4,-1.2,.86],[2,1.4,-2.8,1.05],[3,4.4,-2.6,.95],[1,19.8,-14.6,.92],[1,23,-14.4,1],[3,25.8,-14.2,1.05],[1,29,-11.8,.95],[3,20.6,-18.6,1.1],[1,32.6,-8.6,1],[2,25.6,-19.6,1.15],[3,10.6,-11.4,.9],[1,8,-8.8,.92],[2,6.6,-14.4,1.1],[2,13,-22.6,1.15],[0,18.8,-22.6,1.1],[0,36,-7,1.05],[2,-39,-9.6,1.1]])T(K,P,I,U);for(let K=0;K<16;K++)T([2,0,2,3][K%4],-39+K*5.2+n()*2.4,-19.5-n()*9,.95+n()*.35);for(const[K,P,I,U]of[[0,-20.4,8.2,.72],[1,-31.6,3.6,.8],[3,10.6,5.6,.72],[1,15.4,2.6,.66],[0,31,6.4,.8],[2,6,12.4,.8]])T(K,P,I,U);x.forEach((K,P)=>f(K,y[P],P%2?c:l,"birch-"+P,{rad:9}));const M=[];{const K=m(71,{limbs:12,h:7.5,r:.085,first:.12,spread:.86,dens:[1,1.25,1.05,.85],rmin:.011,root:2.6}),P=m(83,{limbs:10,h:6.5,r:.075,first:.1,spread:.95,dens:[1,1.2,1,.9],rmin:.012,root:2.2}),I=[[],[]];for(const[N,O]of[[-36,4],[-32,4.4],[-28.6,5.6],[-25.6,6.8],[-22.4,5.2],[-19.4,8.4],[-16.4,9.8],[-13.4,12.4],[-10,15.2],[-29,10],[-23,11.4],[-17.6,14],[-1,15.8],[3.4,13.6],[9.6,7.6],[12.4,4.2],[15.6,2.4],[19,3.4],[23,2.6],[27.4,4],[31,6.6],[35,9.6],[11,11],[17,8],[24,8],[-33,-14.6],[-29,-17.4],[-24,-16.6],[-19.6,-13.6],[-16,-10.4],[-13,-8.2],[-10.4,-10.6],[-6.4,-7],[-1.6,-4.2],[4.6,-4.6],[6.6,-6.8],[9,-10.2],[11.4,-13.4],[19.4,-15.4],[23.6,-15],[27.6,-12.4],[31.4,-8.6],[35,-5],[26.6,-18.2],[21,-21],[-14.6,-15.8],[-5.6,-12],[1.6,-10.6],[-20,-20],[-28,-22],[7,-18]])M.push({u:N+(n()-.5),v:O+(n()-.5),s:.72+n()*.45,a:n()*6.28,k:n()>.5?1:0,L:16+n()*6}),I[M.at(-1).k].push(M.at(-1));const U=[K,P].map((N,O)=>{const L=new es(N,l,Math.max(1,I[O].length));return L.name="cookie-"+O,L.frustumCulled=!1,L.layers.set(3),t.add(L),L});M.aim=()=>{const N=ut.uSun.value;I.forEach((O,L)=>{O.forEach((j,ae)=>{const[Z,ie]=Ke(j.u,j.v);U[L].setMatrixAt(ae,bt(Z+N.x*j.L,e(Z,ie)+N.y*j.L-4.2*j.s,ie+N.z*j.L,0,j.a,0,j.s))}),U[L].count=Math.round(O.length*(1-.45*ut.u_warm.value)),U[L].instanceMatrix.needsUpdate=!0})}}{const K=[Oo(new bn,gn(101),{h:13,r:.15,bark:Xe("#a98d88"),twig:Xe("#6d4a42"),limbs:8,first:.42,spread:.74,dens:[1,.95,.75,.4],rmin:.016,snow:0}).build(),Oo(new bn,gn(131),{h:12,r:.13,bark:Xe("#8d6a62"),twig:Xe("#74503f"),limbs:7,first:.46,spread:.86,dens:[1,.95,.75,.4],rmin:.016,snow:0,lean:.16,dir:2.2}).build()],P=Ji({side:Ut,thin:!0,extra:"c=mix(c,a*(u_lit*.62+vec3(.42,.34,.32)),.50);"}),I=K.map((U,N)=>{const O=new es(U,P,12);return O.name="fore-"+N,O.layers.set(5),u(O,!1),O});t.userData.fore=[[0,-30.4,5.4,.92,.4],[1,-13.4,11.6,1,2.6],[0,-17.6,11,.9,1.2],[1,3.4,15,.98,.2],[0,12.6,6,.94,3.6],[1,29.4,5.6,.95,5.1],[0,32.6,8.4,1,2],[1,-37.5,9,1,3]],t.userData.setFore=U=>{const N=[0,0];for(const[O,L,j,ae,Z]of U||t.userData.fore){const[ie,se]=Ke(L,j);I[O].setMatrixAt(N[O]++,bt(ie,e(ie,se),se,0,Z,0,ae))}I.forEach((O,L)=>{O.count=N[L],O.visible=N[L]>0,O.instanceMatrix.needsUpdate=!0})},t.userData.setFore();for(const[,U,N]of t.userData.fore){const[O,L]=Ke(U,N);h.add(Yn(.95,.26,.85,.85,12),bt(O,e(O,L)-.05,L,0,U),Mn)}}const w=(K,P,I,U,N)=>{const O=new bn,L=gn(K),j=[.97,.97,.98],ae=(Z,ie,se,me)=>{const ve=Z.length-1,Ee=Z[ve].clone().sub(Z[ve-1]).normalize();Z.push(Z[ve].clone().addScaledVector(Ee,ie[ve]*.55),Z[ve].clone().addScaledVector(Ee,ie[ve]*.85)),ie.push(ie[ve]*.8,.002),O.tube(Z,ie,5,j,pe=>[0,0,0,se+(me-se)*Math.min(1,pe/ve)])};for(let Z=0;Z<P;Z++){const ie=Z*2.39996+L()*.6,se=Math.sqrt((Z+.3)/P),me=Math.cos(ie)*se,ve=Math.sin(ie)*se,Ee=Math.sqrt(Math.max(0,1-se*se*.96));let pe=ke(me*.74*I,Math.max(-.02,Ee*.46*I-.18),ve*.74*I),$e=ke(me*.95+(L()-.5)*1.15,.3+Ee*.75,ve*.95+(L()-.5)*1.15).normalize();const Je=4,it=I*(.44+L()*.26),H=[pe.clone()],xt=[U*.9];for(let ue=0;ue<Je;ue++){if(pe=pe.clone().addScaledVector($e,it/Je),H.push(pe.clone()),xt.push(U*(1-ue*.05)),ue>0&&L()<.72){const Me=$e.clone().multiplyScalar(.55).add(ke((L()-.5)*1.9,.25+(L()-.5)*.8,(L()-.5)*1.9)).normalize(),fe=pe.clone().addScaledVector(Me,it*(.24+L()*.2)),Qe=fe.clone().addScaledVector(Me.clone().add(ke((L()-.5)*.8,.2,(L()-.5)*.8)).normalize(),it*.14);ae([pe.clone(),fe,Qe],[U*.84,U*.8,U*.72],.16+ue/Je*.6,1)}$e=$e.clone().add(ke((L()-.5)*1.1,.06+(L()-.5)*.3,(L()-.5)*1.1)).normalize()}ae(H,xt,.02,.96)}for(let Z=0;Z<N;Z++){const ie=L()*6.28,se=Math.sqrt(L())*.72;O.add(Yn(.3+L()*.26,.1,.26+L()*.22,.9,9),bt(Math.cos(ie)*se*I,I*(.46*Math.sqrt(1-se*se)+.34),Math.sin(ie)*se*I,(L()-.5)*.5,L()*6),Mn,[0,0,0,1])}return O.build()},S=Ji({side:Ut,rime:!0}),g=[bt(hi.x,0,hi.z,0,.6,0,1,.92,.94),bt(hi.x+.92,0,hi.z+.34,0,2.2,0,.62,.6,.6),bt(hi.x-.88,0,hi.z+.44,0,4.1,0,.58,.56,.6)],_=[],R=(K,P,I)=>{const[U,N]=Ke(K,P);_.push(bt(U,e(U,N)-.05,N,0,n()*6,0,I*(.9+n()*.2),I*(.78+n()*.16),I*(.9+n()*.2)))};for(const[K,P,I,U]of[[-12.4,9.8,6,1.7],[-31.6,.8,5,1.6],[-22.4,4.2,5,1.3],[-32.6,-12,5,1.4],[6.8,8.2,6,1.6],[-1.6,1,5,1.4],[8.8,-5.2,4,1.1],[15.2,1.4,6,1.5],[28,3,5,1.4],[28.4,-9,4,1.3],[-9.6,-1.8,5,1.2],[14.6,-11.4,4,1.2]])for(let N=0;N<I;N++){let O,L,j=0;do O=K+(n()-.5)*2*U*1.3,L=P+(n()-.5)*2*U,j++;while((s.sdfUV(O,L)<.15||s.sdfUV(O,L)>3)&&j<40);s.sdfUV(O,L)>=.15&&R(O,L,.46+n()*.34)}f(w(7,176,1.55,.056,5),g,S,"rime-isle",{rad:3}),f(w(19,56,1.05,.056,2),_,S,"rime-shrub",{rad:2,layer:5});const A=(K,P,I,U,N)=>{const O=new bn,L=gn(K);for(let j=0;j<P;j++){const ae=L()*6.283,Z=Math.sqrt(L())*.3;let ie=ke(Math.cos(ae)*Z,-.05,Math.sin(ae)*Z),se=ke(Math.cos(ae)*(.35+Z*1.6)+(L()-.5)*.3,1,Math.sin(ae)*(.35+Z*1.6)+(L()-.5)*.3).normalize(),me=I*(.6+L()*.6),ve=U;for(let Ee=0;Ee<3;Ee++){const pe=ie.clone().addScaledVector(se,me/3);O.limb(ie,pe,ve,ve*.74,4,N,[.42,0,0,.7+.3*Ee/2]);for(let $e=0;$e<2;$e++)if(L()<.75){const Je=se.clone().add(ke((L()-.5)*1.7,.1,(L()-.5)*1.7)).normalize(),it=pe.clone().addScaledVector(Je,me*(.18+L()*.16));O.limb(pe,it,ve*.6,ve*.3,3,N,[.35,0,0,1]),O.limb(it,it.clone().addScaledVector(Je.clone().add(ke(L()-.5,L()*.3,L()-.5)).normalize(),me*.12),ve*.3,ve*.18,3,N,[.2,0,0,1])}ie=pe,ve*=.74,se=se.clone().add(ke((L()-.5)*.6,.05,(L()-.5)*.6)).normalize()}}return O.build()},D=(K,P,I,U,N,O)=>{const L=new bn,j=gn(K);for(let ae=0;ae<P;ae++){const Z=j()*6.283,ie=I*(.55+j()*.6),se=.25+j()*.75,me=U.map((pe,$e)=>pe+(N[$e]-pe)*j()),ve=[0,.4,.75,1].map(pe=>ke(Math.cos(Z)*(.05+se*ie*pe*pe*.62),ie*(pe-se*.3*pe*pe),Math.sin(Z)*(.05+se*ie*pe*pe*.62))),Ee=.0085+j()*.005;for(let pe=0;pe<3;pe++)L.limb(ve[pe],ve[pe+1],Ee*(1-pe*.26),Ee*(.74-pe*.26),3,me,[.05,0,0,.55+.45*(pe+1)/3]);O&&j()<.4&&L.limb(ve[3],ve[3].clone().add(ke(Math.cos(Z)*.05,.13,Math.sin(Z)*.05)),.02,.006,5,Xe("#8a5a3a"),[.5,0,0,1])}return L.build()},F=[],z=[],W=[],V=(K,P)=>Math.hypot((K-$i.u)/5.6,(P-$i.v)/4.2)<1;for(let K=0;K<16e3&&z.length<420;K++){const P=-40+n()*80,I=-22+n()*38,U=s.sdfUV(P,I);if(U<.35||U>8||V(P,I))continue;const N=Lt(P*.45+3,I*.45);if(n()>(U<2?.75:.45)*(N>.52?1.3:.1))continue;const[O,L]=Ke(P,I);z.push(bt(O,e(O,L)-.04,L,0,n()*6,0,.7+n()*.75))}for(let K=0;K<3e3&&F.length<62;K++){const P=-38+n()*76,I=-19+n()*34,U=s.sdfUV(P,I);if(U<.8||U>7||V(P,I)||Lt(P*.3+20,I*.3)<.46)continue;const[N,O]=Ke(P,I);F.push(bt(N,e(N,O)-.05,O,0,n()*6,0,.62+n()*.62))}let X=0;const G=(K,P,I)=>{const[U,N]=Ke(K,P),O=s.depthUV(K,P);if(I==="reed"){const L=6+Math.floor(n()*7);for(let j=0;j<L;j++){const ae=n()*6.28,Z=Math.sqrt(n())*.26,ie=U+Math.cos(ae)*Z,se=N+Math.sin(ae)*Z,me=.22+n()*.62,ve=(n()-.5)*.8,Ee=(n()-.5)*.8,pe=n()<.4,$e=ke(ie,0,se),Je=ke(ie+ve*me*.6,me,se+Ee*me*.6),it=n()>.5?Xe("#c08f55"):Xe("#a8794b");h.limb(ke(ie-ve*.04,-.05,se-Ee*.04),Je,.0115,.009,4,it,[.3,0,0,1]),pe&&h.limb(Je,Je.clone().add(ke(ve*.5,-.12-n()*.2,Ee*.5)),.009,.005,3,it,[.35,0,0,1]),i.push([ke(ie-ve*O*.5,-O,se-Ee*O*.5),$e,.013])}s.pierce.push({x:U,z:N,r:.2})}else{const L=n()*6.28,j=.7+n()*.9,ae=ke(Math.cos(L),j*.62,Math.sin(L)).normalize(),Z=.55+n()*.85,ie=.03+n()*.035,se=n()>.45?Xe("#8b665c"):Xe("#b9a29b"),me=ke(U,0,N),ve=me.clone().addScaledVector(ae,-.12),Ee=me.clone().addScaledVector(ae,Z*.55),pe=Ee.clone().addScaledVector(ae.clone().add(ke((n()-.5)*.6,.12,(n()-.5)*.6)).normalize(),Z*.5);h.tube([ve,me,Ee,pe],[ie*1.05,ie,ie*.74,ie*.3],7,se,[.66,0,.6,1]);for(let $e=0;$e<4;$e++){const Je=$e<2?me.clone().lerp(Ee,.45+n()*.55):Ee.clone().lerp(pe,n()*.8),it=ae.clone().add(ke((n()-.5)*2,.5*n(),(n()-.5)*2)).normalize(),H=Je.clone().addScaledVector(it,Z*(.22+n()*.24));h.limb(Je,H,ie*.42,ie*.18,5,se,[.6,0,.5,1]),h.limb(H,H.clone().addScaledVector(it.add(ke(n()-.5,n()*.3,n()-.5)).normalize(),Z*.16),ie*.18,ie*.08,3,se,[.5,0,.5,1])}i.push([me.clone().addScaledVector(ae,-Math.min(2.4,O/Math.max(.25,ae.y))),me.clone().addScaledVector(ae,.02),ie]),s.pierce.push({x:U,z:N,r:ie+.02})}X++};for(let K=0;K<9e3&&X<58;K++){const P=-34+n()*68,I=-12+n()*26,U=s.sdfUV(P,I);if(U>-.28||U<-2.1||o(P,I)<.85||s.obst(...Ke(P,I))<.5||s.pierce.some(L=>{const j=jt(L.x,L.z);return Math.hypot(j[0]-P,j[1]-I)<.75}))continue;const N=s.banks(P,I),O=s.zones(P,I).log;n()>.25+N.slush*.5+O*.4||G(P,I,n()<.4+O*.3?"reed":"branch")}for(const K of s.loops)for(let P=0;P<K.length;P+=3){const[I,U]=K[P],N=s.gradUV(I,U),O=s.zones(I,U).log;if(Math.abs(I)>38||V(I,U))continue;if(Lt(I*.5+60,U*.5)+O*.28>.62&&n()<.42){const j=.15+n()*.9,[ae,Z]=Ke(I+N[0]*j,U+N[1]*j);W.push(bt(ae,e(ae,Z)-.06,Z,0,n()*6,(n()-.5)*.3,.75+n()*.55))}else if(s.banks(I,U).earth>.6&&n()<.5){const[j,ae]=Ke(I-N[0]*.06,U-N[1]*.06);for(let Z=0;Z<3;Z++){const ie=ke(j+(n()-.5)*.3,.36,ae+(n()-.5)*.3),[se,me]=Ke(N[0],N[1]);h.limb(ie,ie.clone().add(ke(-se*.1+(n()-.5)*.12,-.16-n()*.14,-me*.1+(n()-.5)*.12)),.008,.003,3,Xe("#7a5238"),[0,0,0,1])}}}const J=Ji({side:Ut,sway:.02});f(A(9,15,1.05,.017,Xe("#5d4148")),F,l,"twigs",{rad:2,layer:5}),f(D(21,20,.62,Xe("#c79a5e"),Xe("#9a6b45"),!1),z,J,"sedge",{rad:1.5,layer:5}),f(D(33,15,1.02,Xe("#c2935a"),Xe("#8e6340"),!0),W,J,"reeds",{rad:2});const ee=(()=>{const K=new mf,P=40;for(let O=0;O<=P;O++){const L=O/P*Math.PI*2,j=Math.abs(Math.cos(L*2.5))**.7,ae=(.42+.58*j)*(1-.2*Math.cos(L));O?K.lineTo(Math.sin(L)*ae,-Math.cos(L)*ae):K.moveTo(Math.sin(L)*ae,-Math.cos(L)*ae)}const I=new pc(K,1).rotateX(-Math.PI/2),U=I.attributes.position;for(let O=0;O<U.count;O++)U.setY(O,.16*U.getX(O)**2+.1*U.getZ(O)**2);I.computeVertexNormals();const N=new bn;return N.add(I,bt(0,0,0),O=>O%3?[.8,.022,.03]:[.62,.012,.03]),N.limb(ke(0,.05,.9),ke(.1,.12,1.5),.05,.03,3,[.36,.03,.03],[0,0,0,1]),N.build()})(),oe=[];for(const[K,P]of[[-28.6,-3.4],[-25,-3.9],[-22.4,-1],[-19.6,-6],[-18.6,-1.9],[-20.8,-9.4],[-14.6,4.8],[-13.4,-.6],[-11.8,5.6],[-8.4,3],[-8.8,8.6],[-2.4,10.4],[1.2,6.6],[4,9],[17.2,-1.9],[23.6,-7.4],[25.8,-2.6],[19.4,-10.2]]){const[I,U]=Ke(K,P),N=.115+n()*.045;oe.push(bt(I,.012,U,(n()-.5)*.3,n()*6,(n()-.5)*.3,N)),s.pierce.push({x:I,z:U,r:.045})}f(ee,oe,l,"red-leaves",{rad:1,layer:5});{const K=new Fa(1,9).rotateX(-Math.PI/2),P=[];for(const[I,U]of[[[[-7,-8],[-11.4,-9.8],[-15.8,-12.4],[-21,-16]],.42],[[[24.4,-13.4],[21.6,-14.6],[18.8,-14.8]],.4],[[[-27.6,4.6],[-24,6.8],[-20.2,7.6],[-15.6,11.4]],.42],[[[-1.6,-6],[2.4,-7.2],[6.4,-8.4]],.44]])for(let N=0;N+1<I.length;N++){const[O,L]=[I[N],I[N+1]],j=Math.hypot(L[0]-O[0],L[1]-O[1]),ae=Math.round(j/U);for(let Z=0;Z<ae;Z++){const ie=Z/ae,se=(Z%2?1:-1)*.07,me=O[0]+(L[0]-O[0])*ie-(L[1]-O[1])/j*se,ve=O[1]+(L[1]-O[1])*ie+(L[0]-O[0])/j*se,[Ee,pe]=Ke(me,ve);P.push(bt(Ee,e(Ee,pe)+.012,pe,0,Ta(L[0]-O[0],L[1]-O[1]),0,.055,1,.085))}}f(K,P,new wt({uniforms:ut,vertexShader:"varying vec3 w;void main(){vec4 q=instanceMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`${YM}`}),"tracks",{shadow:!1,rad:1,layer:5})}const be=u(new Ft(h.build(),l));be.name="props";const _e=(K,P,I=21,U=-30,N=19)=>{for(const{o:O,list:L,rad:j,uv:ae}of r){let Z=0;for(let ie=0;ie<L.length;ie++)Math.abs(ae[ie][0]-K)<I+j&&ae[ie][1]-P>U-j&&ae[ie][1]-P<N+j&&O.setMatrixAt(Z++,L[ie]);O.count=Z,O.instanceMatrix.needsUpdate=!0,O.visible=Z>0}},We=()=>{for(const{o:K,list:P}of r)P.forEach((I,U)=>K.setMatrixAt(U,I)),K.count=P.length,K.visible=!0,K.instanceMatrix.needsUpdate=!0},ne={sedge:z.length,reeds:W.length,twigs:F.length,clumps:z.length+W.length+F.length,pierced:X,leaves:oe.length,trees:y.flat().length,cookies:M.length,rime:_.length+g.length};return{group:t,props:be,sunk:i,cull:_e,full:We,cookies:M,stats:ne,setFore:t.userData.setFore}}const YM="precision highp float;varying vec3 w;uniform vec3 u_shade,u_lit;uniform float uDbg;void main(){gl_FragColor=vec4(uDbg>.5?vec3(1.,.5,1.):mix(u_shade,u_lit,.34)*.86,1.);}",fa=`
uniform vec3 uEye;
// 光线从太阳折射入水再返回眼睛：光程 = 深度·(1/cosθ太阳 + 1/cosθ视线)；深潭与冰塘的水色更靛蓝
vec3 wet(vec3 c,vec3 p){float d=max(-p.y,0.);vec3 v=normalize(uEye-vec3(p.x,0.,p.z));float cv=sqrt(1.-(1.-v.y*v.y)/1.72),cs=sqrt(1.-(1.-uSun.y*uSun.y)/1.72);float path=d*(1./cv+1./cs);vec4 z=zoneAt(p.xz);float dp=fieldAt(p.xz).a;float k=max(z.b,dp);vec3 sg=mix(u_sigma,vec3(.95,.52,.30),k*.8);vec3 wc=mix(mix(u_water,vec3(.012,.050,.052),z.a*(1.-u_warm*.6)),mix(vec3(.012,.045,.13),vec3(.012,.016,.085),u_warm),k);vec3 T=exp(-sg*path);return c*T+wc*(1.-T)*1.15;}
float bedSun(vec3 p){vec3 s=uSun;vec3 q=p+vec3(s.x,0.,s.z)*(-p.y)*.75;q.y=.02;return sunS(q);}
`;function KM(s,e){const t=new ic,n={value:new k},i={...ut,uEye:n},r=.24,a=Math.round((cn-4)/r),o=Math.round(40/r),l=[],c=[],h=new Int32Array((a+1)*(o+1)).fill(-1),u=gn(77),f=[],d=(N,O)=>-s.depthUV(N,O)+.07*Math.sin(N*1.9+O*.7)*Math.cos(O*1.7-N*.4)+.1*(Lt(N*.9,O*.9)-.5);for(let N=0;N<=o;N++)for(let O=0;O<=a;O++){const L=-cn/2+2+O*r,j=-20+N*r;if(s.sdfUV(L,j)>.8)continue;h[N*(a+1)+O]=l.length/3;const[ae,Z]=Ke(L,j);l.push(ae,d(L,j),Z);const ie=(d(L-.12,j)-d(L+.12,j))/.24,se=(d(L,j-.12)-d(L,j+.12))/.24,me=Math.hypot(ie,1,se),ve=Ke(ie/me,se/me);f.push(ve[0],1/me,ve[1])}for(let N=0;N<o;N++)for(let O=0;O<a;O++){const L=[h[N*(a+1)+O],h[N*(a+1)+O+1],h[(N+1)*(a+1)+O+1],h[(N+1)*(a+1)+O]];Math.min(...L)>=0&&c.push(L[0],L[2],L[1],L[0],L[3],L[2])}const p=new vt;p.setAttribute("position",new Ze(l,3)),p.setAttribute("normal",new Ze(f,3)),p.setIndex(c);const v=new Ft(p,new wt({uniforms:i,vertexShader:"varying vec3 vW,vN;void main(){vW=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`${zn}${fa}varying vec3 vW,vN;
// 沉底落叶：抖动格里一片片朝向各异的椭圆叶
vec4 litter(vec2 p,float c,float dens,float sd){vec2 q=p/c,i=floor(q),f=q-i;vec4 o=vec4(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);vec4 h=h42(i+g+sd);if(h.z>dens)continue;vec2 e=g+.15+.7*h.xy-f;float a=h.w*6.283;e=mat2(cos(a),-sin(a),sin(a),cos(a))*e;e.y*=2.1+h.x;float r=length(e)/(.26+.18*h.y);if(r<1.){vec3 k=mix(vec3(.30,.150,.060),vec3(.42,.27,.10),h.x);k=mix(k,vec3(.13,.075,.055),step(.62,h.y));o=vec4(k*(.75+.35*smoothstep(.0,.16,abs(e.y))),smoothstep(1.,.8,r));}}return o;}
void main(){vec2 b=brush(vW.xz,.21),b2=brush(vW.xz+5.,.62);vec2 p=vW.xz+b*.5;vec4 z=zoneAt(vW.xz);float f=fbm(p*.34),s=fbm(p*1.7+9.),h=fbm(p*.85+4.);
 vec3 a=u_bed*mix(.62,1.22,smoothstep(.3,.7,f));a=mix(a,u_bed*vec3(.62,.70,.50),smoothstep(.50,.66,fbm(p*.27+21.))*.75);      // 淤泥 / 橄榄藻斑（帧02）
 a=mix(a,u_bed*vec3(.40,.34,.34),smoothstep(.52,.70,h)*.70);                                                                        // 腐殖深斑
 a=mix(a,vec3(.060,.085,.045),z.a*.72);a*=.80+.40*s+b2.x*.18;float pb=vn(vW.xz*7.)*vn(vW.xz*3.3+4.);a=mix(a,u_bed*vec3(.95,1.,1.05),smoothstep(.42,.52,pb)*.55);
 float dn=smoothstep(.40,.66,fbm(p*.55+31.));vec4 l1=litter(vW.xz,.34,.12+.62*dn,3.),l2=litter(vW.xz+7.,.21,.10+.50*dn,11.);a=mix(a,l2.rgb,l2.a*.75);a=mix(a,l1.rgb,l1.a*.85);
 float sh=bedSun(vW);vec3 c=a*light(normalize(vN),sh*.92)*1.12;gl_FragColor=vec4(wet(c,vW),1.);}`}));t.add(v);const m=new bn,x=(N,O,L)=>new k(N,O,L),y=[.115,.07,.05],T=[.17,.115,.08];for(const[N,O,L]of e)m.limb(N,O,L,L*.82,5,y,[0,0,0,1]);const M=[[-24,-1.6,3.4,.1,.5],[-18.6,-7.6,2.8,.085,2.4],[-14.4,1.8,3.6,.11,1.1],[-20.2,.8,2.2,.06,2.9],[-8.6,1.4,3,.1,.2],[1.4,8.4,4,.13,2.5],[-1,1,3,.09,.9],[9.4,.4,2.6,.08,1.9],[18.2,-.8,3.4,.1,.5],[24.4,.2,3,.09,2.2],[26.2,-5,2.8,.08,1],[-30,-2.4,3.2,.1,2.2],[-27.4,1.2,2.4,.07,.3],[30.4,-1,2.8,.08,2.6],[-11.6,-3,2.6,.07,1.7]];for(const[N,O,L,j,ae]of M){let Z=N,ie=O,se=ae,me=j,ve=null;for(let Ee=0;Ee<=7;Ee++){const[pe,$e]=Ke(Z,ie),Je=x(pe,Math.min(-.1,d(Z,ie)+j*.9+.1*Math.sin(Ee*1.3+N)),$e);if(ve){if(m.limb(ve,Je,me,me*.88,7,Ee%2?y:T,[0,0,0,1]),Ee>1&&u()<.85){const it=se+(u()>.5?1:-1)*(.6+u()*.5),H=L*(.22+u()*.2),[xt,ue]=Ke(Z+Math.cos(it)*H,ie+Math.sin(it)*H),Me=x(xt,Math.min(-.06,Je.y+.1+u()*.22),ue);m.limb(Je,Me,me*.5,me*.22,5,T,[0,0,0,1])}me*=.88}ve=Je,Z+=Math.cos(se)*L/7,ie+=Math.sin(se)*L/7,se+=(u()-.5)*.35}}const w=new Ft(m.build(),new wt({uniforms:i,side:Ut,vertexShader:"attribute vec3 col;varying vec3 vW,vN,vC;varying vec2 vU;void main(){vU=uv;vC=col;vW=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`${zn}${fa}varying vec3 vW,vN,vC;varying vec2 vU;void main(){if(vW.y>.0)discard;vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;float g=vn(vec2(vU.x*4.,vU.y*22.));vec3 c=vC*(.65+.7*g)*light(N,bedSun(vW))*1.25;gl_FragColor=vec4(wet(c,vW),1.);}`}));w.frustumCulled=!1,t.add(w);const S=new vt,g=4,_=[],R=[];for(let N=0;N<=g;N++){const O=N/g,L=(1-O**1.6)*.5;_.push(-L,O,0,L,O,0)}for(let N=0;N<g;N++){const O=N*2;R.push(O,O+1,O+2,O+1,O+3,O+2)}S.setAttribute("position",new Ze(_,3)),S.setIndex(R);const A=[],D=[],F=new qe,z=new on,W=new k(0,1,0);for(let N=0;N<15e4&&A.length<26e3;N++){const O=-40+u()*80,L=-17+u()*32;if(s.sdfUV(O,L)>-.4)continue;const ae=s.grassUV(O,L);if(u()>ae)continue;const[Z,ie]=Ke(O,L),se=d(O,L),me=s.zones(O,L).log,ve=Math.min(-se-.07,(.32+u()*.46)*(.75+me*.7));ve<.12||(z.setFromAxisAngle(W,.66+(u()-.5)*1.6),F.compose(new k(Z,se-.02,ie),z,new k(.04+u()*.04,ve,1)),A.push(F.clone()),D.push(u(),u(),me))}const V=new es(S,new wt({uniforms:i,side:Ut,vertexShader:`attribute vec3 tint;uniform float uTime;uniform vec4 uWake;varying vec3 vW,vT;varying float vH;void main(){vH=position.y;vT=tint;vec4 w=instanceMatrix*vec4(position,1.);float k=vH*vH;float h=length(instanceMatrix[1].xyz);
      w.x+=(sin(uTime*.9+w.x*.8+w.z*.5+tint.x*2.)*.14+(tint.x-.5)*.5+.42)*k*h;w.z+=(cos(uTime*.7+w.z*.9)*.10+(tint.y-.5)*.4-.30)*k*h;vec2 e=w.xz-uWake.xy;float l=dot(e,e);w.xz+=normalize(e+1e-4)*exp(-l*1.3)*.22*k*uWake.w;w.y-=k*h*.12;vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`${zn}${fa}varying vec3 vW,vT;varying float vH;void main(){float pt=fbm(vW.xz*.7);vec3 a=mix(vec3(.022,.040,.034),mix(mix(vec3(.13,.19,.115),vec3(.22,.215,.115),vT.x),vec3(.10,.17,.17),smoothstep(.4,.65,pt)*.7),vH*vH*.9+.06);a*=.66+.62*vT.y;float sh=bedSun(vW);vec3 c=a*light(vec3(0.,.92,.39),sh)*1.75;gl_FragColor=vec4(wet(c,vW),1.);}`}),A.length);i.uWake={value:new mt(0,0,0,0)},V.material.uniforms.uWake=i.uWake,A.forEach((N,O)=>V.setMatrixAt(O,N)),S.setAttribute("tint",new _i(new Float32Array(D),3)),V.frustumCulled=!1,t.add(V);const X=15,G=new Ns(1,14,10),J=G.attributes.position;for(let N=0;N<J.count;N++){let O=J.getX(N),L=J.getY(N),j=J.getZ(N);const ae=(j+1)/2,Z=.3*Math.sin(Math.PI*Math.min(1,ae*.92+.1))**.8;J.setXYZ(N,O*Z*.62,L*Z,j*.62)}const ee=new vt().setAttribute("position",new Ze([0,0,-.54,0,.27,-1,0,.02,-.84,0,0,-.54,0,-.24,-1,0,.02,-.84,0,.12,.1,0,.34,-.22,0,.14,-.3,0,0,.1,.3,-.06,-.14,.1,-.03,-.16,0,0,.1,-.3,-.06,-.14,-.1,-.03,-.16],3)),oe=[...J.array],be=[...G.index.array],_e=oe.length/3;oe.push(...ee.attributes.position.array);for(let N=0;N<15;N++)be.push(_e+N);const We=new vt;We.setAttribute("position",new Ze(oe,3)),We.setIndex(be),We.computeVertexNormals();const ne=new _i(new Float32Array(X*2),2).setUsage(Ui);We.setAttribute("beat",ne);const K=new es(We,new wt({uniforms:i,side:Ut,vertexShader:"attribute vec2 beat;varying vec3 vW,vN,vL;void main(){vec3 p=position;float k=clamp(.45-p.z,0.,1.5);p.x+=sin(beat.x-p.z*3.2)*.16*k*k*beat.y;vL=position;vec4 w=instanceMatrix*vec4(p,1.);vW=w.xyz;vN=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`${zn}${fa}varying vec3 vW,vN,vL;void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 a=mix(vec3(.004,.40,.74),vec3(.02,.12,.42),smoothstep(-.02,.2,vL.y));a=mix(a,vec3(.10,.78,.95),smoothstep(.015,-.03,abs(vL.y-.03)-.02)*step(vL.z,.4));a=mix(a,vec3(.01,.02,.05),step(length(vec2(vL.z-.42,vL.y-.05)),.045));
      vec3 c=a*(light(N,1.)*.75+.55);vec3 w=wet(c,vW);gl_FragColor=vec4(mix(w,c*1.25,.8),1.);}`}),X);K.frustumCulled=!1,t.add(K);const P=Array.from({length:X},(N,O)=>({x:-6+u()*6,z:u()*6,y:-.16-u()*.16,vx:0,vz:.1,ph:u()*6,a:O*2.399,r:.45+.9*Math.sqrt((O+.4)/X),s:.27+u()*.12,k:u()})),I={v:new k,s:new k};return{scene:t,eye:n,school:{list:P,warp(N,O){for(const L of P)L.x=N+Math.cos(L.a)*L.r*1.4,L.z=O+Math.sin(L.a)*L.r*1.4,L.vx=L.vz=0},step(N,O,L,j,ae,Z){const ie=Math.hypot(ae,Z),se=ie>.3?ae/ie:0,me=ie>.3?Z/ie:1,ve=-ut.uSun.value.x*.35,Ee=-ut.uSun.value.z*.35;for(const pe of P){const $e=pe.a+O*(.25+.2*pe.k)*(pe.k>.5?1:-1),Je=.25+pe.k*1.15*Math.min(1,ie/3);let it=L+ve-se*Je*1.2+Math.cos($e)*pe.r,H=j+Ee-me*Je*1.2+Math.sin($e)*pe.r;const xt=s.sdf(it,H);if(xt>-.5){const C=s.grad(it,H);it-=C[0]*(xt+.5),H-=C[1]*(xt+.5)}let ue=(it-pe.x)*15-(pe.vx-ae*.92)*6,Me=(H-pe.z)*15-(pe.vz-Z*.92)*6;for(const C of P)if(C!==pe){const b=pe.x-C.x,Y=pe.z-C.z;b*b+Y*Y<.16&&(ue+=b*14,Me+=Y*14)}const fe=Math.hypot(ue,Me),Qe=26;fe>Qe&&(ue*=Qe/fe,Me*=Qe/fe),pe.vx+=ue*N,pe.vz+=Me*N;const Ue=Math.hypot(pe.vx,pe.vz),Oe=7.2;Ue>Oe&&(pe.vx*=Oe/Ue,pe.vz*=Oe/Ue),pe.x+=pe.vx*N,pe.z+=pe.vz*N,pe.ph+=N*(5+Ue*4.2)}},sync(){P.forEach((N,O)=>{const L=Math.hypot(N.vx,N.vz),j=Math.atan2(N.vx,N.vz+1e-5);N.yaw=N.yaw===void 0?j:N.yaw+Math.atan2(Math.sin(j-N.yaw),Math.cos(j-N.yaw))*.25;const ae=Math.max(N.y+.04*Math.sin(N.ph*.3),-s.depth(N.x,N.z)+.12);z.setFromAxisAngle(W,N.yaw),F.compose(I.v.set(N.x,ae,N.z),z,I.s.setScalar(N.s)),K.setMatrixAt(O,F),ne.setXY(O,N.ph,.5+Math.min(1,L*.3))}),K.instanceMatrix.needsUpdate=!0,ne.needsUpdate=!0}},wake:i.uWake,grassCount:A.length}}const ZM=32;function $M(s,e=2048){const t=ZM.toFixed(1),n=s.getRenderTarget(),i=(o,l,c)=>{const h=new Nt(c,c,{type:o,format:xn,wrapS:Tn,wrapT:Tn,minFilter:wn,magFilter:Ct,generateMipmaps:!0,depthBuffer:!1,anisotropy:8}),u=new Bs(new wt({vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;${Er}${UM}void main(){vec2 p=v*${t};float P=${t};${l}}`,depthTest:!1,depthWrite:!1}));return s.setRenderTarget(h),u.render(s),u.material.dispose(),u.dispose(),h},r=i(qt,"vec2 w=warp(p,P);gl_FragColor=vec4(slice(0,p+w,P),slice(1,p+w*.8,P),slice(2,p+w*.5,P),slice(3,p+w*.2,P));",e),a=i(hn,`vec2 w=warp(p,P);
    float c=min(crack(p+w*2.2,8.,P,3.),crack(p*1.+w*1.6+3.,16./3.*1.5,P,9.)+.05);float gate=smoothstep(.40,.56,pvn(p*.25,8.));c+=(1.-gate)*.4;
    float cl=smoothstep(.62,.80,pvn(p*.5+3.,16.)*.55+pvn(p*1.5,48.)*.45);float sp=max(specks(p,.25,P,cl*.80+.015,1.)*.9,max(specks(p+.11,.125,P,cl*cl*.85,5.)*.75,specks(p+.07,.5,P,cl*.22+.02,7.)));
    float ov=stack(p+w,P);float st=pvn2(vec2(p.x*.5+pvn(p*.5,16.)*2.,p.y*6.+pvn(p*.75,24.)*4.),vec2(16.,192.))*.5+pvn2(vec2(p.x*1.5,p.y*17.+pvn(p*.75,24.)*9.),vec2(48.,544.))*.5;
    gl_FragColor=vec4(clamp(c/.4,0.,1.),sp,ov,st);`,e);return s.setRenderTarget(n),{sdf:r,fine:a}}const ko=96,nn=4,Ri=2,Ki=2,er={u:68,v:34,cu:-1.5,cv:-.4};class JM{constructor(e,{width:t=8192,decay:n=.9998}={}){const i=this.n=t/nn,r=this.tile=er.u/nn;Object.assign(this,{renderer:e,decay:n,w:t,h:t/2,texel:r/(i-2*Ki),pend:new Float32Array(nn*Ri),tick:0}),this.size=[t,t/2],this.u0=er.cu-er.u/2,this.v0=er.cv-er.v/2,this.rt=new ep(i,i,nn*Ri,{type:qt,format:vi,minFilter:Ct,magFilter:Ct,generateMipmaps:!1,depthBuffer:!1}),this.uniforms={tScratch:{value:this.rt.texture}},this.fade=new Bs(new wt({uniforms:{k:{value:1}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform float k;void main(){gl_FragColor=vec4(k);}",blending:Yo,blendEquation:Zi,blendSrc:Cu,blendDst:Lu,depthTest:!1,depthWrite:!1,transparent:!0}));const a=new Nm;a.setAttribute("position",new Bt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),a.setIndex([0,1,2,0,2,3]),this.seg=new _i(new Float32Array(ko*4),4).setUsage(Ui),this.par=new _i(new Float32Array(ko*4),4).setUsage(Ui),a.setAttribute("seg",this.seg),a.setAttribute("par",this.par),this.geo=a,this.mat=new wt({uniforms:{tx:{value:this.texel},org:{value:new Ie},half_:{value:r/2*i/(i-2*Ki)}},vertexShader:`attribute vec4 seg,par;uniform float tx,half_;uniform vec2 org;varying vec2 p;varying vec4 s,q;void main(){vec2 a=seg.xy,b=seg.zw,d=b-a;float l=length(d);d=l>1e-5?d/l:vec2(1,0);vec2 n=vec2(-d.y,d.x);
        float r=max(par.x,par.z)+3.*tx;p=(a+b)*.5+d*position.x*(l*.5+r)+n*position.y*r;s=seg;q=par;gl_Position=vec4((p-org)/half_,0.,1.);}`,fragmentShader:`uniform float tx;varying vec2 p;varying vec4 s,q;void main(){vec2 pa=p-s.xy,ba=s.zw-s.xy;float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-10),0.,1.);vec2 e=pa-ba*h;float d=length(e);
        float hw=max(q.x,.42*tx),aa=.80*tx;float line=q.y*(1.-smoothstep(hw-aa*.4,hw+aa,d));float pow_=q.w*(1.-smoothstep(q.z*.35,q.z+tx*.4,d))*step(1e-4,q.z);
        if(line+pow_<.003)discard;gl_FragColor=vec4(line,pow_,0.,1.);}`,blending:Yo,blendEquation:Ru,blendSrc:Ko,blendDst:Ko,depthTest:!1,depthWrite:!1,transparent:!0}),this.mesh=new Ft(a,this.mat),this.mesh.frustumCulled=!1,this.scene=new ic,this.scene.add(this.mesh),this.cam=new vc,this.clear()}clear(){const e=this.renderer,t=e.getRenderTarget(),n=e.getClearAlpha(),i=e.getClearColor(new nt);e.setClearColor(0,0);for(let r=0;r<nn*Ri;r++)e.setRenderTarget(this.rt,r),e.clear();e.setRenderTarget(t),e.setClearColor(i,n),this.pend.fill(0)}settle(e){this.pend[e]&&(this.fade.material.uniforms.k.value=Math.pow(this.decay,this.pend[e]),this.pend[e]=0,this.fade.render(this.renderer))}step(e,t=1){const n=this.renderer,i=n.getRenderTarget(),r=n.autoClear,a=nn*Ri;n.autoClear=!1;for(let c=0;c<a;c++)this.pend[c]+=t;this.tick++;const o=new Set,l=Math.min(ko,e.length);for(let c=0;c<l;c++){const h=e[c],u=jt(h.ax,h.az),f=jt(h.bx,h.bz),d=Math.max(h.w,h.pw||0)+.05;this.seg.setXYZW(c,u[0],u[1],f[0],f[1]),this.par.setXYZW(c,h.w,h.k,h.pw||0,h.pk||0);for(const p of[Math.min(u[0],f[0])-d,Math.max(u[0],f[0])+d])for(const v of[Math.min(u[1],f[1])-d,Math.max(u[1],f[1])+d]){const m=Math.floor((p-this.u0)/this.tile),x=Math.floor((v-this.v0)/this.tile);m>=0&&x>=0&&m<nn&&x<Ri&&o.add(x*nn+m)}}if(l){this.seg.needsUpdate=this.par.needsUpdate=!0,this.geo.instanceCount=l;for(const c of o)n.setRenderTarget(this.rt,c),this.pend[c]>=8&&this.settle(c),this.mat.uniforms.org.value.set(this.u0+(c%nn+.5)*this.tile,this.v0+(Math.floor(c/nn)+.5)*this.tile),n.render(this.scene,this.cam)}if(this.tick%4===0){const c=this.tick/4%a;o.has(c)||(n.setRenderTarget(this.rt,c),this.settle(c))}n.setRenderTarget(i),n.autoClear=r}pixel(e,t){const[n,i]=jt(e,t),r=(n-this.u0)/this.tile,a=(i-this.v0)/this.tile,o=Math.min(nn-1,Math.max(0,Math.floor(r))),l=Math.min(Ri-1,Math.max(0,Math.floor(a))),c=this.n-2*Ki;return[l*nn+o,Math.floor((r-o)*c+Ki),Math.floor((a-l)*c+Ki)]}get glsl(){const e=i=>i.toFixed(6),t=this.tile,n=this.n-2*Ki;return`uniform highp sampler2DArray tScratch;
vec4 scratchAt(vec2 w){vec2 q=(riv(w)-vec2(${e(this.u0)},${e(this.v0)}))/${e(t)};vec2 c=clamp(floor(q),vec2(0.),vec2(${e(nn-1)},${e(Ri-1)}));if(any(lessThan(q,vec2(0.)))||q.x>${e(nn)}||q.y>${e(Ri)})return vec4(0.);return texture(tScratch,vec3(((q-c)*${e(n)}+${e(Ki)})/${e(this.n)},c.x+c.y*${e(nn)}));}`}}const QM={composite:0,subice:1,bubbles:2,reflection:3,scratches:4,mask:5,scratchMask:6};function jM({atlas:s,scratch:e,tSub:t,tRefl:n}){const i={...ut,...e.uniforms,tBub:{value:s.sdf.texture},tFine:{value:s.fine.texture},tSub:{value:t},tRefl:{value:n},uRes:{value:new Ie(1,1)},uRM:{value:new qe},uEye:{value:new k},uLayers:{value:4},uWipe:{value:new mt(0,0,0,0)},uAov:{value:0},uBub:{value:0}},r=new vt,a=cn/2-1,o=$n/2-1,l=[[-a,-o],[a,-o],[a,o],[-a,o]].flatMap(([u,f])=>{const[d,p]=Ke(u,f);return[d,0,p]});r.setAttribute("position",new Ze(l,3)),r.setIndex([0,2,1,0,3,2]);const c=new wt({uniforms:i,vertexShader:"varying vec3 vW;void main(){vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`${zn}${e.glsl}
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
 gl_FragColor=vec4(col,1.);}`}),h=new Ft(r,c);return h.frustumCulled=!1,h.layers.set(5),h.name="ice",{mesh:h,uniforms:i}}class e1{constructor(e,t,n=4){this.r=e,this.scene=t,this.cam=new rn,this.cam.layers.set(0),this.cam.layers.enable(2),this.rt=new Nt(4,4,{type:qt,generateMipmaps:!0,minFilter:wn,samples:n}),this.b=new qe().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);const i=new Ft(new Ns(140,24,12),new wt({uniforms:ut,side:an,depthWrite:!1,vertexShader:"varying vec3 d;varying vec3 w;void main(){w=position+cameraPosition;d=position;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`${zn}varying vec3 d,w;void main(){gl_FragColor=vec4(skyAt(cameraPosition,normalize(d)),1.);}`}));i.layers.set(2),i.frustumCulled=!1,i.renderOrder=-10,t.add(i),this.dome=i}size(e,t){this.rt.setSize(Math.max(2,e>>1),Math.max(2,t>>1))}render(e,t){const n=this.cam,i=e.position,r=new k;e.getWorldDirection(r);const a=new k(0,1,0).applyQuaternion(e.quaternion);n.position.set(i.x,-i.y,i.z);const o=new k(i.x+r.x,-(i.y+r.y),i.z+r.z);n.up.set(a.x,-a.y,a.z),n.lookAt(o),n.near=e.near,n.far=220,n.projectionMatrix.copy(e.projectionMatrix),n.projectionMatrixInverse.copy(e.projectionMatrixInverse),n.updateMatrixWorld(),t.value.multiplyMatrices(this.b,n.projectionMatrix).multiply(n.matrixWorldInverse);const l=this.r,c=l.getRenderTarget();ut.uClip.value=1,l.setRenderTarget(this.rt),l.clear(),l.render(this.scene,n),l.setRenderTarget(c),ut.uClip.value=0}}const At=(s,e,t)=>new k(s,e,t),Vo=Xe("#e0212f"),Su=Xe("#b3142a");Xe("#f3e6d4");const bu=Xe("#dfe8f5"),Tu=At(0,1,0),Ho=ei.smoothstep;class wu{constructor(e,{scale:t,hat:n=!1,scarf:i=Vo}){this.root=new Qn,this.body=e.scene,this.scale=t,this.body.scale.setScalar(t),this.tilt=new Qn,this.root.add(this.tilt),this.tilt.add(this.body),this.mesh=this.body.getObjectByProperty("isSkinnedMesh",!0);const r=this.mesh.material,a=r.map;a.anisotropy=8,this.matte={metalness:r.metalness,roughness:r.roughness},this.mesh.material=Ji({vcol:!1,mattr:!1,map:a,figure:!0}),this.mesh.frustumCulled=!1,this.bones=Object.fromEntries(this.mesh.skeleton.bones.map(p=>[p.name,p])),this.body.updateMatrixWorld(!0);const o=this.body.matrixWorld.clone().invert();this.rest={};for(const[p,v]of Object.entries(this.bones)){const m=new on;v.parent.updateWorldMatrix(!0,!1),new qe().multiplyMatrices(o,v.parent.matrixWorld).decompose(At(),m,At()),this.rest[p]={q:v.quaternion.clone(),p:v.position.clone(),s:v.scale.clone(),pw:m,pi:m.clone().invert()}}const l=this.mesh.geometry,c=l.attributes.position,h=l.attributes.skinIndex,u=l.attributes.skinWeight,f=this.mesh.skeleton.bones.map(p=>p.name),d={LeftLeg:[0,0,0,0],RightLeg:[0,0,0,0]};for(let p=0;p<c.count;p++){let v=0,m=0;for(let y=0;y<4;y++)u.getComponent(p,y)>m&&(m=u.getComponent(p,y),v=h.getComponent(p,y));const x=d[f[v]];x&&c.getY(p)<.018&&Math.abs(c.getX(p))>.01&&(x[0]+=c.getX(p),x[1]+=c.getZ(p),x[2]++,x[3]=Math.max(x[3],m))}this.sole={};for(const p of["LeftLeg","RightLeg"]){const v=d[p];this.sole[p]={model:At(v[0]/v[2],0,v[1]/v[2]),n:v[2]}}this.accessories(n,i),this.pose={},this.feet=[{w:At(),h:0,on:!1},{w:At(),h:0,on:!1}],this.time=0}attach(e,t,n){const i=new Ft(t,n),r=this.bones[e];i.frustumCulled=!1,this.body.updateMatrixWorld(!0);const a=new qe().multiplyMatrices(r.matrixWorld.clone().invert(),this.body.matrixWorld);return i.applyMatrix4(a),r.add(i),i}accessories(e,t){const n=Ji({figure:!0,side:Ut}),i=new bn;if(e){const m=[],x=_=>1.75*Ho(_,.34,1),y=_=>Math.max(.274*Math.pow(Math.max(0,Math.cos(Math.PI/2*Math.min(1,_*1.32)**1.18)),.86),.072*(1-Ho(_,.3,1.03)*.95));{let _=.545,R=-.026,A=0;for(let D=0;D<=44;D++){const F=D/44;m.push([A,_,R]);const z=.56/44;_+=Math.cos(x(F))*z,R-=Math.sin(x(F))*z,A+=Math.sin(x(F))*.34*z}}const T=_=>{for(let R=0;R<44;R++)if(_<=m[R+1][1])return[m[R],y(R/44)];return[m[16],y(16/44)]},M=this.mesh.geometry,w=M.attributes.position;for(let _=0;_<w.count;_++){const R=w.getY(_);if(R<.56)continue;const A=.56+(R-.56)*.62,[D,F]=T(A),z=F*.9,W=w.getX(_)-D[0],V=w.getZ(_)-D[2],X=Math.hypot(W,V);w.setXYZ(_,X>z?D[0]+W*z/X:w.getX(_),A,X>z?D[2]+V*z/X:w.getZ(_))}w.needsUpdate=!0;const S=44,g=i.count;for(let _=0;_<=44;_++){const R=_/44,A=m[_],D=x(R),F=At(0,Math.sin(D),Math.cos(D)),z=At(0,Math.cos(D),-Math.sin(D));for(let W=0;W<=S;W++){const V=W/S*Math.PI*2,X=1+.035*Math.sin(R*30+Math.sin(V)*1.8)*Ho(R,.3,.6),G=Math.max(.004,y(R))*X,J=At(Math.cos(V),0,0).addScaledVector(F,Math.sin(V)).addScaledVector(z,.42).normalize();i.p.push(A[0]+Math.cos(V)*G*1.04,A[1]+F.y*Math.sin(V)*G,A[2]+F.z*Math.sin(V)*G*.98),i.n.push(J.x,J.y,J.z);const ee=.93+.07*Math.sin(R*40+Math.sin(V*2));i.c.push(...Vo.map(oe=>oe*ee)),i.m.push(0,0,0,1),i.r.push(0),i.u.push(W/S,R)}}for(let _=0;_<44;_++)for(let R=0;R<S;R++){const A=g+_*(S+1)+R,D=A+S+1;i.i.push(A,D,A+1,A+1,D,D+1)}{const _=new Oa(1,.058,10,64),R=_.attributes.position;for(let F=0;F<R.count;F++){const z=R.getX(F),W=R.getY(F),V=R.getZ(F);R.setXYZ(F,z*.28,V*.3,W*.268)}_.computeVertexNormals();const A=_.attributes.normal;let D=0;for(let F=0;F<R.count;F+=7)D+=A.getY(F)*R.getY(F);if(D<0)for(let F=0;F<A.count;F++)A.setXYZ(F,-A.getX(F),-A.getY(F),-A.getZ(F));i.add(_,bt(0,.548,-.028,-.12),Su)}this.hat=this.attach("Head",i.build(),n)}const r=new bn,a=new Oa(1,.3,14,48),o=a.attributes.position,l=e?.258:.335;for(let p=0;p<o.count;p++){const v=o.getX(p),m=o.getY(p),x=o.getZ(p),y=Math.atan2(m,v),M=Math.hypot(v,m)-1;o.setXYZ(p,Math.cos(y)*(.118+M*.125),x*.125+.008*Math.sin(y*3),Math.sin(y)*(.108+M*.12)+.012)}a.computeVertexNormals();{const p=a.attributes.normal;let v=0;for(let m=0;m<o.count;m+=5)v+=p.getY(m)*o.getY(m);if(v<0)for(let m=0;m<p.count;m++)p.setXYZ(m,-p.getX(m),-p.getY(m),-p.getZ(m))}r.add(a,bt(0,l,0),p=>t.map(v=>v*(.82+.18*Math.cos(p*1.3)))),r.add(new Ns(.042,12,10),bt(.055,l-.012,.118,0,0,.4,1.1,.9,.7),t),this.collar=this.attach("Chest",r.build(),n),this.bladeH=.044;for(const p of["LeftLeg","RightLeg"]){const v=this.sole[p].model,m=new bn,x=t===Vo?Su:Xe("#8a6f5c");m.add(new Oi(.062,.012,.135),bt(v.x,-.004,v.z),x);for(const M of[-.036,.036])m.add(new Oi(.012,.03,.016),bt(v.x,-.022,v.z+M),bu);const y=14;for(let M=0;M<y;M++){const w=-.085+M/y*.185,S=w+.185/y,g=_=>_>.07?((_-.07)/.03)**2*.02:_<-.075?.004:0;m.limb(At(v.x,-.038+g(w),v.z+w),At(v.x,-.038+g(S),v.z+S),.0065,.0065,6,bu,[0,0,0,1])}const T=this.attach(p,m.build(),n);(this.blades??=[]).push(T)}this.tails=[0,1].map(p=>({side:p?1:-1,n:14,L:(e?.066:.028)*this.scale*(p?1:.8),p:[],o:[]}));const c=56,h=new vt;h.setAttribute("position",new Bt(new Float32Array(c*3),3).setUsage(Ui)),h.setAttribute("normal",new Bt(new Float32Array(c*3),3).setUsage(Ui)),h.setAttribute("uv",new Bt(new Float32Array(c*2),2));const u=[],f=[],d=[];for(let p=0;p<2;p++)for(let v=0;v<14;v++)for(let m=0;m<2;m++){const x=t.map(y=>y*(v%2?.84:1));u.push(...x),f.push(0,0,0,1)}for(let p=0;p<2;p++)for(let v=0;v<13;v++){const m=p*28+v*2;d.push(m,m+1,m+2,m+1,m+3,m+2)}h.setAttribute("col",new Ze(u,3)),h.setAttribute("mat",new Ze(f,4)),h.setIndex(d),this.ribbon=new Ft(h,n),this.ribbon.frustumCulled=!1}bounds(e,t=1,n=1){this.root.updateMatrixWorld(!0);const i=At(),r={x0:9,x1:-9,y0:9,y1:-9,lo:9,hi:-9},a=()=>{r.lo=Math.min(r.lo,i.y),r.hi=Math.max(r.hi,i.y),i.project(e),r.x0=Math.min(r.x0,i.x),r.x1=Math.max(r.x1,i.x),r.y0=Math.min(r.y0,i.y),r.y1=Math.max(r.y1,i.y)};this.mesh.skeleton.update();const o=this.mesh.geometry.attributes.position.count;for(let l=0;l<o;l+=5)this.mesh.getVertexPosition(l,i),i.applyMatrix4(this.mesh.matrixWorld),a();for(const l of[this.hat,...this.blades].filter(Boolean)){const c=l.geometry.attributes.position;for(let h=0;h<c.count;h+=2)i.fromBufferAttribute(c,h).applyMatrix4(l.matrixWorld),a()}return{h:(r.y1-r.y0)/2,w:(r.x1-r.x0)/2,cx:(r.x0+r.x1)/2,cy:(r.y0+r.y1)/2,y0:r.y0,y1:r.y1,worldHeight:r.hi-r.lo}}bone(e,t=0,n=0,i=0){const r=this.rest[e];this.bones[e].quaternion.copy(r.pi).multiply(Go.setFromEuler(n1.set(t,n,i,"YXZ"))).multiply(r.pw).multiply(r.q)}skate(e,t){this.time+=t;const n=this.time,i=Math.min(1,e.speed/3),r=e.striding?e.phase:0,a=e.striding?1:0;this.mix=(this.mix??0)+(a-(this.mix??0))*(1-Math.exp(-16*t));const o=this.mix,l=e.foot,c=e.stop,h=Math.sin(Math.min(1,r)*Math.PI),u=Math.sin(Math.min(1,r/.86)*Math.PI)*(r<.86?1:0),f=Math.min(1,Math.abs(e.lean)/.4),d=Math.sign(e.lean);for(const[M,w]of[["LeftLeg",1],["RightLeg",-1]]){const S=w!==l;let g=0,_=0,R=.05*w,A=1;S?(R+=w*.3*h*o,A=1+.16*h*o,_+=.1*h*o):(g=u*o,_+=.62*u*o,R+=w*.34*u*o),A*=1-w*Math.min(.32,Math.abs(this.sole[M].model.x)*Math.tan(Math.abs(e.lean))/.15)*d*(1-o),_+=(w===d?-1:1)*.16*f*(1-o)*(1-c),R+=w*.1*f*(1-o),_+=Math.sin(n*1.6+w)*.02*(1-i),R+=w*.12*c,this.bone(M,_,c*0,R);const F=this.bones[M],z=this.rest[M];F.scale.set(z.s.x,z.s.y*(A-g*.22),z.s.z),F.position.set(z.p.x+w*.01*f,z.p.y+g*.012,z.p.z)}const p=Math.sin(r*Math.PI)*l*o,v=.55+.35*f+.2*Math.sin(n*2.1)*.2;this.bone("LeftArm",-.25*o+p*.7-.2*c,0,.55+.5*v*(1-o)+.25*i),this.bone("RightArm",-.25*o-p*.7-.2*c,0,-(.55+.5*v*(1-o)+.25*i)),this.bone("Spine",.06*o+.04*i,l*.06*h*o,-e.lean*.12),this.bone("Chest",.03*i,-l*.1*h*o,-e.lean*.12);const m=Math.max(-.5,Math.min(.5,e.om*.22)),x=this.face(e.yaw,this.camPitch??46,this.camAz??.66);this.bone("Head",-e.pitch*.75-.04-x.up*.46,m*.6+x.yaw*.55,e.lean*.5+l*.03*h*o);const y=e.lean*.5+Math.sin(n*5.2)*.03*i;for(const M of["Hair_L","Hair_R"])this.bones[M]&&this.bone(M,.12*i+.04*Math.sin(n*6),0,y*.5);this.bone("Hair_Back",.22*i+.05*Math.sin(n*5.6),0,y*.4),this.bone("Tail",.1+.1*Math.sin(n*4.2),.35*Math.sin(n*3.1)*(.4+.6*i),0),this.bone("Hips",.02,0,0),this.root.position.set(e.x,0,e.z);{const M=e.yaw+e.toe*.8+e.stop*e.stopSide*1.36;this.root.quaternion.setFromAxisAngle(this.tiltAxis(),-.15).multiply(Go.setFromAxisAngle(Tu,M)),this.yaw=M}this.tilt.rotation.set(e.pitch*(1-e.stop*.4),0,-e.lean*.78,"ZXY"),this.tilt.position.set(0,0,0);const T=Math.max(0,1-o*2.2);if(T>.01)for(let M=0;M<3;M++){this.ground();const[w,S]=this.feet,g=w.h-S.h;if(Math.abs(g)<.002)break;const _=Math.max(-.16,Math.min(.16,g/(.15*this.scale)*.52))*T;for(const[R,A]of[["LeftLeg",1],["RightLeg",-1]]){const D=this.bones[R].scale;D.y=Math.max(.55,Math.min(1.6,D.y+A*_))}}return this.ground(),this.verlet(t,At(e.vx,0,e.vz)),this}tiltAxis(){const e=this.camAz??.66;return t1.set(Math.cos(e),0,-Math.sin(e))}face(e,t,n=0){const i=Math.atan2(Math.sin(n-e),Math.cos(n-e)),r=ei.smoothstep(Math.cos(i),-.35,.6);return{yaw:Math.max(-.6,Math.min(.6,i))*r,up:r*Math.min(38,t)/57.3}}ground(){this.root.updateMatrixWorld(!0);let e=1e9;for(const[t,n]of["LeftLeg","RightLeg"].entries()){const i=this.sole[n].model,r=this.blades[t],a=this.feet[t].w.set(i.x,-this.bladeH,i.z).applyMatrix4(r.matrixWorld);e=Math.min(e,a.y)}this.root.position.y-=e,this.root.updateMatrixWorld(!0);for(const t of[0,1]){const n=this.feet[t],i=["LeftLeg","RightLeg"][t],r=this.sole[i].model;n.w.set(r.x,-this.bladeH,r.z).applyMatrix4(this.blades[t].matrixWorld),n.h=n.w.y,n.on=n.h<.017}}sit(e,t,n,i,r,{kick:a=1,gaze:o=0,lean:l=0,wave:c=0,phase:h=0}={}){this.time+=r;const u=this.time+h;this.tilt.rotation.set(0,0,0),this.root.quaternion.setFromAxisAngle(this.tiltAxis(),-.12).multiply(Go.setFromAxisAngle(Tu,i)),this.yaw=i;const f=this.rest.Hips.p.y*this.scale;this.root.position.set(e,t-f*.62,n);for(const[v,m]of[["LeftLeg",1],["RightLeg",-1]])this.bone(v,-1.12+Math.sin(u*2.3+m*1.4)*.17*a,0,.1*m),this.bones[v].scale.copy(this.rest[v].s).multiplyScalar(1),this.bones[v].position.copy(this.rest[v].p);const d=Math.sin(u*1.3);this.bone("Spine",.03+.012*d,0,l),this.bone("Chest",.02+.012*d,0,l*.5);const p=this.face(i,this.camPitch??46,this.camAz??.66);this.bone("Head",.06-p.up*.34+.03*Math.sin(u*.9),o+.08*Math.sin(u*.55),l*1.4+.03*Math.sin(u*.8)),this.bone("LeftArm",-.35,0,.22+.05*d),this.bone("RightArm",c?-2.5:-.35,0,c?-.5-.35*Math.sin(u*9):-.22-.05*d),this.bone("Hair_Back",.03*d,0,0);for(const v of["Hair_L","Hair_R"])this.bone(v,.03*d,0,0);this.bone("Tail",.1*d,.25*Math.sin(u*1.9),0),this.bone("Hips",0,0,0),this.root.updateMatrixWorld(!0);for(const v of this.feet)v.on=!1;return this.verlet(r,At(0,0,0)),this}verlet(e,t){const n=this.collar.matrixWorld,i=Math.min(e,1/30),r=this.hat?.25:.325,a=this.ribbon.geometry.attributes.position,o=this.ribbon.geometry.attributes.normal,l=this.yaw,c=t.length(),h=this.time,u=At(-t.x,0,-t.z),f=At(-Math.sin(l),0,-Math.cos(l)),d=At(Math.cos(l),0,-Math.sin(l));this.tails.forEach((p,v)=>{const m=At(p.side*.055,r,-.115).applyMatrix4(n);(!p.p.length||p.p[0].distanceTo(m)>1.5)&&(p.p=Array.from({length:p.n},(x,y)=>m.clone().addScaledVector(f,y*p.L*.6).add(At(0,-y*p.L*.7,0))),p.o=p.p.map(x=>x.clone())),p.p[0].copy(m),p.o[0].copy(m);for(let x=1;x<p.n;x++){const y=p.p[x],T=p.o[x],M=y.clone(),w=y.clone().sub(T).multiplyScalar(.9),S=Math.sin(h*11-x*.62+v*1.7)*(.4+c*1.5),g=Math.min(1,c/4),_=At(0,-7.5+g*6.2,0).addScaledVector(u,2.6).addScaledVector(d,S*.8+p.side*1.4).add(At(0,Math.sin(h*9-x*.8+v)*c*.7,0));y.add(w).addScaledVector(_,i*i),T.copy(M)}for(let x=0;x<9;x++){for(let y=1;y<p.n;y++){const T=p.p[y],M=p.p[y-1],w=T.clone().sub(M),S=w.length()||1,g=(S-p.L)/S;y>1?(T.addScaledVector(w,-g*.5),M.addScaledVector(w,g*.5)):T.addScaledVector(w,-g)}for(let y=1;y<p.n;y++){const T=p.p[y];T.y<.05&&(T.y=.05);const M=At(this.root.position.x,T.y,this.root.position.z),w=T.clone().sub(M),S=Math.hypot(w.x,w.z),g=.2*this.scale;S<g&&T.y<this.root.position.y+.75*this.scale&&(T.x=M.x+w.x/S*g,T.z=M.z+w.z/S*g)}}for(let x=0;x<p.n;x++){const y=x/(p.n-1),T=Math.sin(h*13-x*.66+v*1.9)*y*(.012+.02*Math.min(c,4))*this.scale,M=p.p[x].clone().addScaledVector(d,T).add(At(0,Math.cos(h*11-x*.58+v)*y*.01*Math.min(c,4)*this.scale,0)),w=(x?M.clone().sub(p.p[x-1]):p.p[1].clone().sub(M)).normalize(),S=At(0,1,0).multiplyScalar(.5).add(d.clone().multiplyScalar(.85));S.addScaledVector(w,-S.dot(w)).normalize();const g=w.clone().cross(S).normalize(),_=(this.hat,.024*this.scale*(1-.45*x/p.n));g.y<0&&g.negate();for(let R=0;R<2;R++){const A=v*28+x*2+R,D=R?1:-1;a.setXYZ(A,M.x+S.x*_*D,M.y+S.y*_*D,M.z+S.z*_*D),o.setXYZ(A,g.x,g.y,g.z)}}}),a.needsUpdate=o.needsUpdate=!0}}const t1=new k,Go=new on,n1=new ti,Gl={carve:.93,drag:.105,quad:.0052,strideT:.6,kick:5.4,vmax:6,turnMax:3.1,latMax:11.5,stopDecel:8.6,bankW:11,bankZ:.52,bankMax:.56},Xf=s=>Math.atan2(Math.sin(s),Math.cos(s)),Qi=(s,e,t)=>Math.min(t,Math.max(e,s));class i1{constructor(e){this.field=e,this.reset({})}reset({x:e=0,z:t=4,yaw:n=0,v:i=0,foot:r=1}={}){return Object.assign(this,{x:e,z:t,yaw:n,vx:Math.sin(n)*i,vz:Math.cos(n)*i,om:0,lean:0,leanV:0,phase:0,foot:r,striding:!1,stride:0,toe:0,stop:0,stopSide:1,edge:0,slip:0,scrape:0,dist:0,t:0,bump:0,pitch:0,pitchV:0,seat:0}),this}get speed(){return Math.hypot(this.vx,this.vz)}step(e,t){const n=Gl,i=Qi(t.turn||0,-1,1),r=this.speed;this.t+=e;const a=Math.min(n.turnMax,n.latMax/Math.max(r,1.4)),o=i*a*(r<.35?.8:1);this.om+=(o-this.om)*(1-Math.exp(-9*e)),t.brake||(this.yaw+=this.om*e),t.push&&!t.brake&&!this.striding&&(this.striding=!0,this.phase=0);let l=0;if(this.toe=0,this.striding){this.phase+=e/(n.strideT+.016*r);const F=Math.min(1,this.phase);l=F>.3&&F<.94?Math.sin((F-.3)/.64*Math.PI)**2:0,this.toe=-this.foot*.24*Math.sin(F*Math.PI),this.phase>=1&&(this.phase-=1,this.foot*=-1,(!t.push||t.brake)&&(this.striding=!1,this.phase=0))}this.stride=l;const c=t.brake&&r>.05?1:0;c&&this.stop<.02&&(this.stopSide=i?Math.sign(i):this.foot),this.stop+=(c-this.stop)*(1-Math.exp(-(c?17:9)*e)),this.stop>.5&&r<.25&&t.brake&&(this.vx*=Math.exp(-14*e),this.vz*=Math.exp(-14*e));const h=this.yaw+this.toe,u=Math.sin(h),f=Math.cos(h),d=f,p=-u;let v=this.vx*u+this.vz*f,m=this.vx*d+this.vz*p;const x=1-this.stop,y=m*Math.exp(-15*x*e),T=m*m-y*y;if(this.edge=Math.abs(m-y)/e,m=y,v=(v<0?-1:1)*Math.sqrt(v*v+n.carve*T*x),v*=Math.exp(-(n.drag+n.quad*Math.abs(v))*e),v+=l*n.kick*Qi((n.vmax-v)/2.6,0,1)*e,this.vx=u*v+d*m,this.vz=f*v+p*m,this.stop>.02){const F=this.speed,z=Math.min(F,n.stopDecel*this.stop*e);F>1e-4&&(this.vx*=1-z/F,this.vz*=1-z/F)}this.slip=m;const M=this.speed;this.bump=0,this.x+=this.vx*e,this.z+=this.vz*e;const w=(F,z,W)=>{if(F<W){this.x+=z[0]*(W-F),this.z+=z[1]*(W-F);const V=this.vx*z[0]+this.vz*z[1];if(V<0){this.vx-=z[0]*V*1.15,this.vz-=z[1]*V*1.15,this.bump=-V;const X=this.vx,G=this.vz;Math.hypot(X,G)>.3&&(this.yaw+=Xf(Math.atan2(X,G)-this.yaw)*.35)}}};if(!t.ghost){const F=this.field.grad(this.x,this.z);w(-this.field.sdf(this.x,this.z),[-F[0],-F[1]],.5);const z=this.field.obst(this.x,this.z);if(z<.42){const V=this.field.obst(this.x+.06,this.z)-this.field.obst(this.x-.06,this.z),X=this.field.obst(this.x,this.z+.06)-this.field.obst(this.x,this.z-.06),G=Math.hypot(V,X)||1;w(z,[V/G,X/G],.42)}}this.dist+=M*e;const S=Qi(Math.atan(M*this.om/9.81)*1.02+this.toe*.35,-.56,n.bankMax)*(1-this.stop),g=(S-this.lean)*n.bankW**2-this.leanV*2*n.bankZ*n.bankW;this.leanV+=g*e,this.lean+=this.leanV*e;const _=(.1+.02*M+l*.06)*(1-this.stop)-this.stop*.1*Math.min(1,M),R=(_-this.pitch)*90-this.pitchV*13;this.pitchV+=R*e,this.pitch+=this.pitchV*e;const A=Math.abs(M*this.om),D=Qi((A-2.2)/7.5,0,1)+l*.35+this.stop*Qi(M/2.2,0,1)*1.25;return this.scrape+=(D-this.scrape)*(1-Math.exp(-22*e)),this}}class Dn{constructor(e,{speed:t=5,loop:n=!1,look:i=[.75,.2],coast:r=0}={}){this.speed=t,this.loop=n,this.look=i,this.coast=r,this.path=s1(e,n),this.k=0,this.done=!1}input(e){const t=this.path.length,n=this.look[0]+this.look[1]*e.speed;let i=1e9,r=this.k;for(let d=0;d<90;d++){const p=this.loop?(this.k+d)%t:Math.min(t-1,this.k+d),v=this.path[p],m=(v[0]-e.x)**2+(v[1]-e.z)**2;m<i&&(i=m,r=p)}this.k=r;let a=r,o=0;for(;o<n;){const d=this.loop?(a+1)%t:a+1;if(d>=t){this.done=o<n*.5;break}o+=Math.hypot(this.path[d][0]-this.path[a][0],this.path[d][1]-this.path[a][1]),a=d}const l=this.path[a],c=Xf(Math.atan2(l[0]-e.x,l[1]-e.z)-e.yaw),h=Math.max(e.speed,.8),u=2*h*Math.sin(c)/n,f=Math.min(Gl.turnMax,Gl.latMax/Math.max(h,1.4));return{turn:Qi(u/f,-1,1),push:e.speed<this.speed&&Math.abs(u)*h<5.5,brake:!1}}}function s1(s,e){const t=[],n=s.length,i=r=>e?s[(r+n)%n]:s[Qi(r,0,n-1)];for(let r=0;r<(e?n:n-1);r++){const[a,o,l,c]=[i(r-1),i(r),i(r+1),i(r+2)],h=Math.max(2,Math.ceil(Math.hypot(l[0]-o[0],l[1]-o[1])/.1));for(let u=0;u<h;u++){const f=u/h,d=p=>.5*(2*o[p]+(l[p]-a[p])*f+(2*a[p]-5*o[p]+4*l[p]-c[p])*f*f+(3*o[p]-a[p]-3*l[p]+c[p])*f**3);t.push([d(0),d(1)])}}return e||t.push(s[n-1].slice(0,2)),t}function r1(s=620){const e=gn(5),t=[],n=[];for(let o=0;o<s;o++)t.push(e(),e(),e()),n.push(e(),e(),e(),e());const i=new vt;i.setAttribute("position",new Ze(t,3)),i.setAttribute("s",new Ze(n,4));const r={...ut,uC:{value:new k},uPx:{value:1},uAmt:{value:1}},a=new lc(i,new wt({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 s;uniform vec3 uC;uniform float uTime,uPx;varying vec2 vS;varying float vA;void main(){vec3 B=vec3(44.,15.,42.);vec3 q=position*B;q.y-=uTime*(.42+.4*s.x);q.x+=uTime*(.22+.2*s.y)+sin(uTime*.7+s.z*6.3)*.35;q.z+=cos(uTime*.5+s.w*6.3)*.3;
      vec3 o=uC-vec3(B.x*.5,.4,B.z*.5);q=mod(q-o,B)+o;vec4 v=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*v;float big=step(.90,s.w);gl_PointSize=min(uPx*(1.9+2.6*s.x+big*6.5)*40./-v.z,uPx*20.);vS=vec2(big,s.y*6.28+uTime*(s.z-.5));float e=clamp((q.y+.2)*2.,0.,1.);vA=(.45+.5*s.z)*e;}`,fragmentShader:`${zn}uniform float uAmt;varying vec2 vS;varying float vA;void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p);float a=1.-smoothstep(.45,1.,r);if(vS.x>.5){float t=atan(p.y,p.x)+vS.y;float k=abs(cos(t*3.));a=(1.-smoothstep(.25,.95,r/(.38+.62*pow(k,3.))));}if(a<.02)discard;if(uDbg>.5)discard;gl_FragColor=vec4(mix(vec3(.98),u_lit,.35),a*vA*uAmt);}`}));return a.frustumCulled=!1,a.layers.set(5),a.renderOrder=20,{mesh:a,uni:r}}class a1{constructor(e=700){this.n=e,this.k=0,this.R=gn(31),this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.l=new Float32Array(e*2);const t=new vt;this.ap=new Bt(this.p,3).setUsage(Ui),this.al=new Bt(this.l,2).setUsage(Ui),t.setAttribute("position",this.ap),t.setAttribute("l",this.al),this.uni={...ut,uPx:{value:1}},this.mesh=new lc(t,new wt({uniforms:this.uni,transparent:!0,depthWrite:!1,vertexShader:"attribute vec2 l;uniform float uPx;varying float vA;void main(){vec4 v=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;gl_PointSize=l.x>0.?uPx*l.y*36./-v.z:0.;vA=smoothstep(0.,.35,l.x);}",fragmentShader:`${zn}varying float vA;void main(){vec2 p=abs(gl_PointCoord*2.-1.);float a=1.-smoothstep(.55,1.,p.x+p.y*.8);if(a<.02)discard;if(uDbg>.5)discard;gl_FragColor=vec4(mix(u_scatter*2.2,u_lit,.75),a*vA*.95);}`})),this.mesh.frustumCulled=!1,this.mesh.layers.set(0),this.mesh.renderOrder=15}emit(e,t,n,i,r,a,o=0){const l=r*210*a+this.R();for(let c=0;c<Math.floor(l);c++){const h=this.k=(this.k+1)%this.n,u=this.R;this.p.set([e+(u()-.5)*.1,.015,t+(u()-.5)*.1],h*3);const f=Math.hypot(n,i)||1,d=i/f,p=-n/f,v=o*(.5+u()*1.3)*(.6+r);this.v.set([n*(.22+u()*.38)+d*v+(u()-.5)*.7,.5+u()*u()*2.3*(.5+r*.5),i*(.22+u()*.38)+p*v+(u()-.5)*.7],h*3),this.l.set([.45+u()*.75,1.4+u()*u()*4.4],h*2)}}step(e){for(let t=0;t<this.n;t++){if(this.l[t*2]<=0)continue;const n=t*3;if(this.v[n+1]-=6.5*e,this.p[n+1]<=.012&&this.v[n+1]<0){this.v[n+1]*=-.18;const r=Math.exp(-3.4*e);this.v[n]*=r,this.v[n+2]*=r,this.p[n+1]=.012}for(let r=0;r<3;r++)this.p[n+r]+=this.v[n+r]*e;this.l[t*2]-=e*.85}this.ap.needsUpdate=this.al.needsUpdate=!0}}class o1{constructor(e=11){this.n=e;const t=new vt,n=[],i=[],r=[],a=(u,f,d,p,v)=>{for(const[m,x]of[[u,v[0]],[f,v[1]],[d,v[2]]])n.push(...m),i.push(...p),r.push(x)},o=[.018,.012,.03],l=[.1,.055,.06],c=(u,f,d)=>Array.from({length:7},(p,v)=>{const m=v/6*6.2832;return[Math.cos(m)*f,d+Math.sin(m)*f*.8,u]}),h=[[-.62,.03,.02],[-.4,.17,0],[-.05,.235,-.01],[.28,.16,.01],[.5,.075,.05],[.85,.055,.08],[.94,.09,.09],[1.02,.065,.09],[1.16,.012,.08]];for(let u=0;u+1<h.length;u++){const f=c(h[u][0],h[u][1],h[u][2]),d=c(h[u+1][0],h[u+1][1],h[u+1][2]),p=u>3?o:l;for(let v=0;v<6;v++)a(f[v],f[v+1],d[v],p,[0,0,0]),a(d[v],f[v+1],d[v+1],p,[0,0,0])}a([0,0,-.55],[-.17,0,-.86],[.17,0,-.86],o,[0,0,0]);for(const u of[-1,1]){const p=y=>.26+.1*Math.sin(Math.min(1,y/.42)*Math.PI/2)-.5*Math.max(0,y-.42)**1.25,v=y=>.56*(1-y)**.55*(1-.18*y)+.02,m=(y,T)=>[u*(.06+y*1.9),.03,p(y)-v(y)*T],x=(y,T,M)=>y.map((w,S)=>w+(T[S]-w)*Math.min(1,Math.max(0,M)));for(let y=0;y<16;y++){const T=y/16,M=(y+1)/16,w=[0,.13,.62,1];for(let S=0;S<3;S++){const g=x([1,.4,.15],[.34,.09,.08],(T-.55)*1.9),_=S===0?o:S===1?g:x(g,[.3,.08,.08],.42),R=T*1.9,A=M*1.9;a(m(T,w[S]),m(M,w[S]),m(T,w[S+1]),_,[R,A,R]),a(m(T,w[S+1]),m(M,w[S]),m(M,w[S+1]),_,[R,A,A])}}}t.setAttribute("position",new Ze(n,3)),t.setAttribute("col",new Ze(i,3)),t.setAttribute("wing",new Ze(r,1)),this.ph=new _i(new Float32Array(e),1).setUsage(Ui),t.setAttribute("ph",this.ph),this.mesh=new es(t,new wt({uniforms:ut,side:Ut,vertexShader:"attribute vec3 col;attribute float wing,ph;varying vec3 vC;varying float vK;void main(){vec3 p=position;float f=sin(ph),g=sin(ph-.9);p.y+=wing*(.20*f+.07)+max(wing-.8,0.)*g*.16;vC=col;vK=f;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(p,1.);}",fragmentShader:`${zn}varying vec3 vC;varying float vK;void main(){vec3 day=vC*vec3(.62,.72,1.0)*1.15+vec3(.02,.03,.06);vec3 c=mix(day,vC*(1.35+.3*vK)*vec3(1.12,.95,.80)+vec3(.012,.002,.02),u_warm);gl_FragColor=vec4(c,1.);}`}),e),this.mesh.frustumCulled=!1,this.mesh.layers.set(2),this.m=new qe,this.y=24,this.scale=.86,this.vel=[5.2,-1.6],this.set(-14,6,0)}set(e,t,n,i=this.vel){this.o=[e,t],this.t0=n,this.vel=i}aim(e,t,n,i){const r=e.position,a=(r.y+this.y)/r.y;this.o=[r.x+(t[0]-r.x)*a,r.z+(t[1]-r.z)*a],this.t0=n,this.vel=i}sync(e){const t=e-this.t0,n=Math.atan2(this.vel[0],this.vel[1]),i=new on().setFromAxisAngle(new k(0,1,0),n),r=[Math.sin(n),Math.cos(n)],a=[r[1],-r[0]];for(let o=0;o<this.n;o++){const l=Math.ceil(o/2),c=o%2?1:-1,h=.25*Math.sin(t*.9+o*1.7),u=(l*2.35+h)*.74,f=c*l*1.62+.2*Math.sin(t*.6+o);this.m.compose(new k(this.o[0]+this.vel[0]*t-r[0]*u+a[0]*f,this.y+.25*Math.sin(t*1.1+o*2.1),this.o[1]+this.vel[1]*t-r[1]*u+a[1]*f),i,new k(this.scale,this.scale,this.scale)),this.mesh.setMatrixAt(o,this.m),this.ph.setX(o,t*6.4-o*.75)}this.mesh.instanceMatrix.needsUpdate=!0,this.ph.needsUpdate=!0}}const l1="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",Eu=`uniform sampler2D tD;uniform vec2 uNF;uniform vec4 uLens;
float lin(vec2 q){float z=texture2D(tD,q).r*2.-1.;return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x));}
float cocZ(float z){float s=z-uLens.x,a=max(abs(s)-uLens.z,0.);return clamp(sign(s)*uLens.y*a/z,-uLens.w,uLens.w);}
float coc(vec2 q){return cocZ(lin(q));}`;class c1{constructor(e,t=44){this.r=e;const n={type:qt,depthBuffer:!1};this.main=new Nt(4,4,{type:qt,samples:4,depthTexture:new Fi(4,4,Qt)}),this.p=new Nt(4,4,n),this.a=new Nt(4,4,n),this.b=new Nt(4,4,n),this.lens={value:new mt(50,38,2.3,9.5)},this.nf={value:new Ie(1,100)},this.focus={value:{w:1}};const i=(a,o)=>new Bs(new wt({depthTest:!1,depthWrite:!1,uniforms:a,vertexShader:l1,fragmentShader:o})),r={tD:{value:this.main.depthTexture},uNF:this.nf,uLens:this.lens};this.pre=i({t:{value:this.main.texture},px:{value:new Ie},...r},`varying vec2 v;uniform sampler2D t;uniform vec2 px;${Eu}void main(){vec3 c=vec3(0.);float m=1e9;for(int i=0;i<4;i++){vec2 o=(vec2(i&1,i>>1)-.5)*px;c+=min(texture2D(t,v+o).rgb,vec3(3.));m=min(m,coc(v+o));}gl_FragColor=vec4(c*.25,m);}`),this.gather=i({t:{value:this.p.texture},px:{value:new Ie},uK:{value:1},uMax:{value:15}},`varying vec2 v;uniform sampler2D t;uniform vec2 px;uniform float uK,uMax;void main(){vec4 c0=texture2D(t,v);float cc=abs(c0.a);vec3 far=c0.rgb*.35,near=vec3(0.);float wf=.35,wn=0.,tot=0.;const int N=${t};
      for(int i=0;i<N;i++){float k=(float(i)+.5)/float(N),a=float(i)*2.39996,r=sqrt(k)*uMax;vec2 q=v+vec2(cos(a),sin(a))*r*uK*px;vec4 s=texture2D(t,q);float sc=abs(s.a);float lum=.55+min(dot(s.rgb,vec3(.33)),1.6);
       float eff=s.a>c0.a+.35?min(sc,cc):sc;float w=smoothstep(r-1.,r+.6,eff)*lum;if(s.a>=0.||c0.a<=s.a){far+=s.rgb*w;wf+=w;}
       float n=s.a<-.6?smoothstep(r-1.,r+.6,sc)*uMax*uMax/max(sc*sc,2.):0.;near+=s.rgb*n*lum;wn+=n*lum;tot+=n;}
      float na=clamp(tot/float(N)*1.15,0.,1.);vec3 f=far/wf,nn=wn>0.?near/wn:f;gl_FragColor=vec4(mix(f,nn,na),na);}`),this.fill=i({t:{value:this.a.texture},p:{value:this.p.texture},px:{value:new Ie},uK:{value:1}},"varying vec2 v;uniform sampler2D t,p;uniform vec2 px;uniform float uK;void main(){vec4 c=texture2D(t,v);float r=clamp(max(abs(texture2D(p,v).a),c.a*12.)*.16,0.,1.9);vec4 s=c;for(int i=0;i<8;i++){float a=float(i)*.7854+.39;s+=texture2D(t,v+vec2(cos(a),sin(a))*r*uK*px);}gl_FragColor=s/9.;}"),this.out=i({t:{value:this.main.texture},h:{value:this.b.texture},...r,uT:{value:0},uFade:{value:1},uRaw:{value:0},uDof:{value:1},uWarm:{value:0},uAsp:{value:1.78}},`varying vec2 v;uniform sampler2D t,h;uniform float uT,uFade,uRaw,uDof,uWarm,uAsp;${Eu}${Er}
      vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));}
      void main(){vec3 c=texture2D(t,v).rgb;if(uRaw<.5&&uDof>.5){float k=abs(coc(v));vec4 b=texture2D(h,v);c=mix(c,b.rgb,max(smoothstep(.55,2.2,k),smoothstep(.02,.45,b.a)));}
       float mx=max(c.r,max(c.g,c.b));c/=1.+max(mx-.90,0.)*.92;
       vec3 g=srgb(c);if(uRaw<.5){float l=dot(g,vec3(.3,.55,.15));g=mix(vec3(l),g,1.05);g=mix(g,g*g*(3.-2.*g),.16);vec2 e=(v-.5)*vec2(uAsp/1.78,1.);float vg=smoothstep(.34,.88,length(e));g*=mix(vec3(1.),mix(vec3(.70,.66,.86),vec3(.66,.56,.74),uWarm),vg);g+=(h21(gl_FragCoord.xy+fract(uT)*61.)-.5)/255.*1.6;}
       gl_FragColor=vec4(g*uFade,1.);}`)}size(e,t){this.main.setSize(e,t);for(const n of[this.p,this.a,this.b])n.setSize(e>>1,t>>1);this.k=t/1080,this.pre.material.uniforms.px.value.set(1/e,1/t);for(const n of[this.gather,this.fill])n.material.uniforms.px.value.set(2/e,2/t),n.material.uniforms.uK.value=this.k/2;this.fill.material.uniforms.uK.value=this.k,this.out.material.uniforms.uAsp.value=e/t}blur(){const e=this.r;this.gather.material.uniforms.uMax.value=this.lens.value.w;for(const[t,n]of[[this.pre,this.p],[this.gather,this.a],[this.fill,this.b]])e.setRenderTarget(n),t.render(e);return this.b}render(e=null){const t=this.r,n=this.out.material.uniforms.uRaw.value>.5,i=this.focus.value.w>.01;this.lens.value.y=i?this.ap??38:0,this.out.material.uniforms.uDof.value=i?1:0,!n&&i&&this.blur(),t.setRenderTarget(e),this.out.render(t)}}const Nn=ei.lerp,Wo=ei.clamp,da=ei.smoothstep,Xo={dist:50,pitch:46.5,az:Tr,fov:15},h1={dist:57,pitch:37,az:Tr,fov:15.6};class u1{async init(e,t,n={}){const i=this.r=new W_({canvas:e,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!n.preserve});i.outputColorSpace=un,i.autoClear=!1,i.info.autoReset=!1,i.shadowMap.enabled=!1;const r=n.lite??(i.capabilities.maxTextureSize<8192||/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent));this.lite=r;const a=async(g,_,R)=>{t?.step(g,_,R),await t?.paint?.()};await a(16,"2/4 正在下载角色…");const o=new Y_,l=[["dafeiyu",3154216],["xiaoke",2796208]];let c=0;const h=l.reduce((g,_)=>g+_[1],0),u=await Promise.all(l.map(([g])=>{const _=`./assets/${g}.glb`,R=A=>{c+=A,t?.step(16+34*Math.min(1,c/h),"2/4 正在下载角色…",(c/1048576).toFixed(1)+" / "+(h/1048576).toFixed(1)+" MB")};return t?t.bytes(_,R):fetch(_).then(A=>A.arrayBuffer())}));await a(52,"2/4 正在读取角色骨骼…");const[f,d]=await Promise.all(u.map(g=>o.parseAsync(g,"./")));await a(56,"3/4 正在勾勒冰河岸线…"),this.field=LM(),ut.tField.value=this.field.tex,ut.tField2.value=this.field.tex2,ut.tBrush.value=BM(i),ut.tNoise.value=kM(i);const p=this.scene=new ic;this.cam=new rn(15,16/9,6,260),this.cam.layers.enable(5),await a(64,"3/4 正在堆雪…");const v=this.terrain=HM(this.field);p.add(v.ground,v.lip),await a(70,"3/4 正在搭旧木屋、种白桦…"),this.props=qM(this.field,v.groundH),p.add(this.props.group),this.field.bake(),await a(78,"3/4 正在铺河床、种水草…"),this.sub=KM(this.field,this.props.sunk),await a(84,"4/4 正在冻住气泡…"),this.atlas=$M(i,r?1024:2048),this.scratch=new JM(i,{width:n.scratch||(r?4096:8192)}),this.film=!!n.film,this.shadow=new VM(i,p,r),this.mirror=new e1(i,p,n.film?4:2),this.tSub=new Nt(4,4,{type:qt,samples:r?0:n.film?4:2}),this.post=new c1(i,n.film?72:28),this.ice=jM({atlas:this.atlas,scratch:this.scratch,tSub:this.tSub.texture,tRefl:this.mirror.rt.texture}),p.add(this.ice.mesh),this.fish=new wu(f,{scale:1.03,hat:!0}),this.ke=new wu(d,{scale:.98,scarf:[.86,.8,.7]});for(const g of[this.fish,this.ke])p.add(g.root,g.ribbon),g.root.traverse(_=>_.layers.enable(4)),g.ribbon.layers.enable(4);this.ke.root.traverse(g=>g.layers.enable(3)),this.snow=r1(r?420:860),this.spray=new a1,this.geese=new o1,p.add(this.snow.mesh,this.spray.mesh,this.geese.mesh),this.R=gn(911),this.skater=new i1(this.field),this.time=0,this.sitK=0,this.sitting=!1,this.last=[null,null],this.log=[];const m=Math.cos(pt.yaw),x=-Math.sin(pt.yaw),y=Math.sin(pt.yaw),T=Math.cos(pt.yaw),M=(g,_)=>({x:pt.x+m*g+y*.12,y:_,z:pt.z+x*g+T*.12,yaw:pt.yaw});this.seats={me:M(.44,pt.seatY),ke:M(-.42,pt.seatY+.01)};const[w,S]=this.home=Ke(-14,-.4);return this.view={...Xo},this.rig={tx:w,tz:S,ty:.4,...Xo},this.reset({x:w,z:S,yaw:-1.2,v:0}),await a(89,"4/4 正在准备光影…"),this.resize(e.clientWidth||1280,e.clientHeight||720,n.dpr||1),this.mood(n.mood||"day"),await a(95,"4/4 正在绘制第一帧…"),this.practice([["tour",1500,{}],["pond",420,{at:20}],["wide",460,{at:60}]]),this.reset({x:w,z:S,yaw:-1.2,v:0}),this.advance(1/60,{}),this.snapCam(),this.render(),this}bakeLight(){this.props.full(),this.props.cookies.aim(),this.shadow.bakeStatic(),this.cullAt=null}mood(e){this.moodName=e,OM(e),this.ke.sit(this.seats.ke.x,this.seats.ke.y,this.seats.ke.z,this.seats.ke.yaw,1/60,{gaze:.35}),this.bakeLight(),this.post.out.material.uniforms.uWarm.value=e==="dusk"?1:0}moodMix(e,t,n){FM(e,t,n),this.moodName=n>.5?t:e,this.bakeLight(),this.post.out.material.uniforms.uWarm.value=n}resize(e,t,n=1){this.dpr=n,this.r.setPixelRatio(1);const i=this.W=Math.round(e*n),r=this.H=Math.round(t*n);this.r.setSize(i,r,!1);{const a=this.film?1:.75;this.tSub.setSize(Math.round(this.W*a),Math.round(this.H*a))}this.mirror.size(i,r),this.post.size(i,r),this.ice.uniforms.uRes.value.set(i,r),this.cam.aspect=i/r,this.snow.uni.uPx.value=this.spray.uni.uPx.value=r/1080}layers(e){this.ice.uniforms.uLayers.value=e,this.ice.uniforms.uWipe.value.w=0}wipe(e,t,n){this.ice.uniforms.uWipe.value.set(e,t,n,1)}aov(e){this.ice.uniforms.uAov.value=QM[e]??0}reset(e={}){this.skater.reset(e),this.last=[null,null],this.sitK=0,this.sitting=!1,this.sub.school.warp(this.skater.x,this.skater.z);for(const t of this.fish.tails)t.p=[];return e.clear&&this.scratch.clear(),this}advance(e,t={}){const n=Math.max(1,Math.round(e*120)),i=this.skater;if(this.time+=e,ut.uTime.value=this.time,t.sit&&!this.sitting&&Math.hypot(i.x-this.seats.me.x,i.z-this.seats.me.z)<3.2&&(this.sitting=!0,this.from={x:i.x,z:i.z,yaw:i.yaw}),this.sitting&&t.stand&&(this.sitting=!1,this.reset({x:this.seats.me.x+.3,z:this.seats.me.z+1.1,yaw:.5,v:.8})),this.sitting){this.sitK=Math.min(1,this.sitK+e/.85);const o=ei.smootherstep(this.sitK,0,1),l=this.seats.me,c=Math.atan2(Math.sin(l.yaw-this.from.yaw),Math.cos(l.yaw-this.from.yaw));this.fish.sit(Nn(this.from.x,l.x,o),Nn(.12,l.y,o)+Math.sin(o*Math.PI)*.2,Nn(this.from.z,l.z,o),this.from.yaw+c*o,e,{gaze:-.3*o,lean:-.05*o,phase:1.3}),i.x=this.fish.root.position.x,i.z=this.fish.root.position.z,i.vx=i.vz=0,i.scrape=0,this.last=[null,null]}else{for(let o=0;o<n;o++)i.step(e/n,t);this.fish.skate(i,e),this.marks(e,n)}const r=Math.hypot(i.x-this.seats.ke.x,i.z-this.seats.ke.z);this.ke.sit(this.seats.ke.x,this.seats.ke.y,this.seats.ke.z,this.seats.ke.yaw,e,{gaze:this.sitting?.42:Wo(Math.atan2(i.x-this.seats.ke.x,i.z-this.seats.ke.z)-this.seats.ke.yaw,-.75,.75)*(r<14?1:.3),lean:this.sitting?.06:0,wave:!this.sitting&&r<7&&r>2});const a=this.sitting?.9:0;this.sub.school.step(e,this.time,i.x+a*.2,i.z+a*1.5,i.vx,i.vz),this.sub.school.sync(),this.spray.step(e),this.geese.sync(this.time),this.sub.wake.value.set(i.x,i.z,0,.5+.5*Math.min(1,i.speed/3))}practice(e){const t=this.log;this.log=null;for(const[n,i,r]of e){const a=new Dn(Ii[n],{loop:!0,speed:4.6,...r}),o=a.path[(r?.at||0)%a.path.length],l=a.path[((r?.at||0)+4)%a.path.length];this.reset({x:o[0],z:o[1],yaw:Math.atan2(l[0]-o[0],l[1]-o[1]),v:3.5}),a.k=r?.at||0;for(let c=0;c<i;c++)this.skater.step(1/120,a.input(this.skater)),this.skater.step(1/120,a.input(this.skater)),this.fish.skate(this.skater,1/60),this.time+=1/60,this.marks(1/60)}this.log=t;for(let n=0;n<700;n++)this.spray.l[n*2]=0}marks(e,t){const n=this.skater,i=[],r=this.fish.feet,a=this.R,o={t:+this.time.toFixed(4),l:+r[0].on,r:+r[1].on,seg:0,gap:0,k:0},l=da(n.scrape,.34,.92)*(1-n.stop),c=n.speed||1,h=Math.abs(n.om)>.4?-Math.sign(n.om):0,u=n.vz/c*h,f=-n.vx/c*h;r.forEach((p,v)=>{const m=this.last[v];if(p.on){const x=.0032+8e-4*Math.min(1,n.stride)+.0022*l,y=Nn(.235+.085*Math.min(1,n.stride)+.035*Math.sin(this.time*2.3+v*2),.92,l),T=n.stop>.1?.035+.1*n.stop:n.scrape>.3?.02+.035*l:0,M=m&&Math.hypot(p.w.x-m[0],p.w.z-m[1])<.6?m:null;o.k=Math.max(o.k,y),M&&(i.push({ax:M[0],az:M[1],bx:p.w.x,bz:p.w.z,w:x,k:n.stop>.5?.34:y,pw:T,pk:Math.min(.86,l*.34+n.stop*.7*(.6+.4*a()))}),o.seg++);const w=h&&n.stop<.3?da(n.scrape,.3,.8)*Math.min(1,c/3)*620*e:n.stop>.3?Math.min(1,c/2)*260*e:0;for(let S=Math.floor(w+a());S-- >0&&i.length<90;){const g=.015-Math.log(1-a()*.985)*.115,_=a(),R=(a()-.5)*.1,A=(a()-.5)*.1,D=(m?Nn(m[0],p.w.x,_):p.w.x)+u*g+R+(n.stop>.3?n.vx/c*g*2:0),F=(m?Nn(m[1],p.w.z,_):p.w.z)+f*g+A+(n.stop>.3?n.vz/c*g*2:0);i.push({ax:D,az:F,bx:D,bz:F,w:0,k:0,pw:.007+.017*a()**2.2,pk:.6+.4*a()})}this.last[v]=[p.w.x,p.w.z]}else this.last[v]=null}),this.scratch.step(i,e*60),this.stat=o,this.log&&(this.log.push({...o,x:n.x,z:n.z,v:n.speed,foot:n.foot,striding:n.striding,lean:n.lean,scrape:n.scrape,slip:n.slip,fl:[r[0].w.x,r[0].w.z,r[0].h],fr:[r[1].w.x,r[1].w.z,r[1].h]}),this.log.length>2e4&&this.log.shift());const d=Math.max(0,n.scrape-.22)*Math.min(1,n.speed/2.5);if(d>.02)for(const p of r)p.on&&this.spray.emit(p.w.x,p.w.z,n.vx,n.vz,d*.8,e,n.stop>.3?0:h)}camera(e,t){const n=this.skater,i=this.rig,r=c=>1-Math.exp(-c*e);let a={...this.view,...t||{}},o,l;if(a.tu!==void 0)[o,l]=Ke(a.tu,a.tv);else{const[c,h]=jt(n.x+n.vx*.5,n.z+n.vz*.5),u=this.field.zones(c,h).pond;if(!t)for(const f of["dist","pitch","fov"])a[f]=Nn(Xo[f],h1[f],da(u,.25,.9));[o,l]=Ke(Nn(Wo(c,-25.5,26),21.2,u*.55),Nn(Wo(h,-7.5,8.2),-6.6,da(u,.2,.9)*.8))}if(t?.cut)Object.assign(i,{tx:o,tz:l,dist:a.dist,pitch:a.pitch,az:a.az,fov:a.fov,ty:a.ty??.4,ap:a.ap});else{const c=r(a.rate??2.2);i.tx+=(o-i.tx)*c,i.tz+=(l-i.tz)*c;for(const h of["dist","pitch","az","fov"])i[h]+=(a[h]-i[h])*r(1.1);i.ty+=((a.ty??.4)-i.ty)*c}this.place()}snapCam(){this.camera(0,{cut:!0})}hero(){const e=this.fish.root.position,t=this.sitting?ei.smootherstep(this.sitK,0,1):0;return new k(Nn(e.x,(this.seats.me.x+this.seats.ke.x)/2,t),e.y+.48-.1*t,Nn(e.z,(this.seats.me.z+this.seats.ke.z)/2,t))}place(){const e=this.rig,t=this.cam,n=e.pitch*Math.PI/180,i=e.az*Math.PI/180,r=e.dist,a=t.aspect;t.fov=a>1.3?e.fov:e.fov*1.32,t.position.set(e.tx+r*Math.sin(i)*Math.cos(n),e.ty+r*Math.sin(n),e.tz+r*Math.cos(i)*Math.cos(n)),t.lookAt(e.tx,e.ty,e.tz),t.near=Math.max(4,r-40),t.far=r+170,t.updateProjectionMatrix(),t.updateMatrixWorld();const o=this.hero(),l=o.clone().applyMatrix4(t.matrixWorldInverse),c=this.post.lens.value;c.x=-l.z,this.post.ap=e.ap??38,this.post.nf.value.set(t.near,t.far),o.project(t);const h=.62/(r*Math.tan(t.fov*Math.PI/360));ut.uFocus.value.set(o.x,o.y,h*(this.sitting?1.75:1.4),a);const[u,f]=jt(e.tx,e.tz);if(!this.cullAt||Math.hypot(u-this.cullAt[0],f-this.cullAt[1])>1.2){const d=r*Math.tan(t.fov*Math.PI/360);this.props.cull(u,f,d*a+3,-d/Math.sin(n)-13,d/Math.sin(n)+9),this.cullAt=[u,f]}}render(e=null){for(const r of[this.fish,this.ke])r.camPitch=this.rig.pitch,r.camAz=this.rig.az*Math.PI/180;const t=this.r,n=this.cam,i=this.skater;t.info.reset(),this.ice.uniforms.uEye.value.copy(n.position),this.sub.eye.value.copy(n.position),this.snow.uni.uC.value.set(this.rig.tx,0,this.rig.tz),this.shadow.dynamic(i.x,i.z),t.setClearColor(329485,1),t.setRenderTarget(this.tSub),t.clear(),t.render(this.sub.scene,n),this.mirror.render(n,this.ice.uniforms.uRM),t.setRenderTarget(this.post.main),t.setClearColor(13157600,0),t.clear(),t.render(this.scene,n),t.setRenderTarget(null),this.post.out.material.uniforms.uT.value=this.time,this.post.render(e),this.calls=t.info.render.calls}}const Ha=1.875,Ga=(s,e,t)=>{const n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)},yn=(s,e,t)=>s+(e-s)*t,qo=(s,e,t,n)=>{const i=e.path.length,r=e.path[t%i],a=e.path[(t+5)%i];s.reset({x:r[0],z:r[1],yaw:Math.atan2(a[0]-r[0],a[1]-r[1]),v:n}),e.k=t%i},pa=s=>jt(s.skater.x,s.skater.z),Au=[[0,-12.2,15,.94,.6],[1,3,15.4,.84,2]],f1=13*Ha,Ms=[{id:"01-晚霞压弯",kind:"main",fore:[[1,-14.4,9.2,.95,2.6],[0,-27,7,.95,.4],[0,-11.8,10.4,.9,4]],bars:1,mood:"dusk",pre:2.6,label:"四层光学真冰",setup(s){const e=this.p=new Dn(Ii.wide.slice(0,10),{loop:!0,speed:5.6});qo(s,e,60,5)},input(s){return this.p.input(s.skater)},cam:(s,e)=>{const[t,n]=pa(e);return{tu:yn(t,-21.4,.7),tv:yn(n,-2,.7),dist:46.5-s*.4,fov:14.6,pitch:47,az:38-s*.5}},geese:{T:[-15.6,.8],at:1,vel:[-7.6,2.2]}},{id:"02-候鸟倒影交汇",kind:"main",fore:[[0,-21.6,10,.88,.9],[1,-7.8,11.2,.8,2.4],[1,-24.4,8.6,.78,5]],bars:1,mood:"dusk",pre:1.5,label:"四层光学真冰",setup(s){this.p=new Dn(Hl([[-5.4,1.2],[-9.4,.4],[-12.6,.8],[-16.4,-.4],[-20.4,-2.6],[-24.4,-4.2],[-28.4,-3.6]]),{speed:5.2});const[e,t]=Ke(-5.4,1.2);s.reset({x:e,z:t,yaw:Math.atan2(...((n,i)=>[n[0]-i[0],n[1]-i[1]])(Ke(-9.4,.4),Ke(-5.4,1.2))),v:4.6}),this.p.k=0},input(s){return this.p.input(s.skater)},cam:(s,e)=>{const[t,n]=pa(e);return{tu:yn(t,-14.8,.6),tv:yn(n,-.2,.7),dist:48.1,fov:14.4,pitch:46,az:40-s*.6}},geese:{T:[-17.4,1.6],at:1,vel:[7.4,-1.8]}},{id:"03-四层剥离",kind:"main",fore:[[1,-12.2,9.4,.86,2.6],[0,-26,7.6,.9,.4],[0,-10,10.8,.82,4]],bars:4,mood:"day",pre:3.4,layersAt:[1,2,3,4],label:["1 层  冰下水草和鱼","2 层  冻住的气泡","3 层  天空倒影","4 层  留得住的冰刀印"],setup(s){const e=this.p=new Dn(Ii.eight,{loop:!0,speed:5});qo(s,e,40,4.4)},input(s){return this.p.input(s.skater)},cam:(s,e)=>{const[t,n]=pa(e);return{tu:yn(-19.4+s*.25,t,.3),tv:yn(-2,n,.28),dist:47.5-1.2*Ga(4.6,6,s),fov:14.7,pitch:46-s*.22,az:37+s*.35}},geese:{T:[-17,-1],at:4.9,vel:[7.2,1.6]}},{id:"04-木屋冰塘",kind:"cabin",fore:[[0,11.6,4.2,.86,3.6],[1,29.4,3.8,.84,5.1]],bars:2,mood:"day",pre:8.5,setup(s){const e=this.p=new Dn(Ii.pond,{loop:!0,speed:4.8});qo(s,e,60,4.2)},input(s){return this.p.input(s.skater)},cam:s=>({tu:20.4+s*.1,tv:-9.4,dist:57-s*.4,fov:15.95,ap:27,pitch:37,az:39.5-s*.5})},{id:"05-急刹停靠",kind:"main",fore:Au,bars:1.3333,mood:"day",pre:2.12,setup(s){this.p=new Dn(Hl(Aa.stop),{speed:5});const e=Ke(...Aa.stop[0]),t=Ke(...Aa.stop[1]);s.reset({x:e[0],z:e[1],yaw:Math.atan2(t[0]-e[0],t[1]-e[1]),v:4.6}),this.p.k=0,this.b=!1},input(s,e){const t=s.skater,n=this.p.input(t),[i]=pa(s);return i>-8&&(this.b=!0),this.b&&t.speed<.3&&!s.sitting?{sit:!0}:this.b?{turn:0,brake:!0}:n},cam:s=>({tu:-6+s*.25,tv:4.6-s*.1,dist:46.6-s*.4,fov:14.2,pitch:45.5,az:37})},{id:"06-并坐到晚霞",kind:"main",fore:Au,bars:3.6667,mood:"day",cont:!0,turn:[.55,2.05],setup(){},input:()=>({}),cam:s=>{const e=Ga(1.4,7.2,s);return{tu:yn(-5.4,-3.9,e),tv:yn(4.35,4.9,e),dist:yn(45.6,48.6,e),fov:yn(14.2,14.7,e),pitch:yn(45.5,47.5,e),az:yn(37,40.5,e)}},geese:{T:[-2,7.4],at:5,vel:[6.6,-1.6]}}];{let s=0;for(const e of Ms)e.t0=+s.toFixed(5),e.dur=e.bars*Ha,s+=e.dur,e.t1=+s.toFixed(5)}const wc=(s,e,t)=>s.geese.aim(s.cam,Ke(...e.T),s.time+t,Ke(...e.vel));class d1{constructor(e){this.W=e,this.i=-1,this.log=[]}begin(){const e=this.W;e.scratch.clear(),e.time=0,e.mood("dusk"),e.practice([["wide",700,{at:30}],["tour",1900,{}],["cross",420,{at:50}],["log",420,{at:40}],["neck",420,{}]]),Ms.forEach(t=>{t.aimed=!1}),this.log.length=0,this.i=-1}enter(e){const t=this.W,n=this.s=Ms[e];if(this.i=e,n.cont)this.moodK=0;else{t.mood(n.mood),n.setup(t);const i=Math.round(n.pre*60);for(let r=0;r<i;r++)t.advance(1/60,n.input(t,(r-i)/60))}t.props.setFore(n.fore),t.layers(4),this.t=0}frame(e){const t=this.W,n=e/60;let i=Ms.findIndex(c=>n<c.t1-1e-4);i<0&&(i=Ms.length-1),i!==this.i&&this.enter(i);const r=this.s,a=this.t=n-r.t0;if(t.advance(1/60,r.input(t,a)),r.turn){const c=Ga(...r.turn,a);c>0&&this.moodK<1&&(this.moodK=c,t.moodMix("day","dusk",c))}if(t.camera(1/60,{...r.cam(a,t),cut:!0}),r.geese&&!r.aimed){const c=r.cam(r.geese.at,t),h={...t.rig};t.camera(0,{...c,cut:!0}),wc(t,r.geese,r.geese.at-a),Object.assign(t.rig,h),t.place(),r.aimed=!0}r.geese||t.geese.set(0,-900,t.time),t.geese.sync(t.time);let o=4;if(r.layersAt){const c=Math.min(r.layersAt.length-1,Math.floor(a/Ha)),h=a-c*Ha;o=r.layersAt[c],c>0&&h<.42?t.wipe(o,o-1,Ga(0,.42,h)*1.02-.01):t.layers(o)}const l=t.skater;return this.log.push({f:e,T:+n.toFixed(4),shot:r.id,kind:r.kind,layer:o,v:+l.speed.toFixed(3),scrape:t.sitting?0:+l.scrape.toFixed(3),om:+l.om.toFixed(3),lean:+l.lean.toFixed(3),stop:+l.stop.toFixed(3),stride:+l.stride.toFixed(3),foot:l.foot,phase:+l.phase.toFixed(3),striding:l.striding,sit:t.sitting,l:t.fish.feet[0].on,r:t.fish.feet[1].on}),t.render(),r.id}}const p1=1.875,m1=(s,e,t)=>{const n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)},ys=[["day",1,0],["day",2,1],["day",3,1],["day",4,1],["day",3,-1,.3333],["day",2,-1,.3333],["day",1,-1,.3334],["dusk",1,0],["dusk",2,1],["dusk",3,1],["dusk",4,1,1.6]].reduce((s,[e,t,n,i=1])=>{const r=s.length?s.at(-1).t1:0;return s.push({mood:e,n:t,dir:n,t0:r,t1:r+i*p1}),s},[]),g1=ys.at(-1).t1,qf={tu:-19.4,tv:-1.6,dist:45,fov:14.6,pitch:44.4},Yf=[[1,-12.2,9.4,.86,2.6],[0,-26,7.6,.9,.4],[0,-10,10.8,.82,4]];function x1(s,e){const t=s.w,[n,i]=Ke(-18.9,-2.6),r={...qf,az:38};return s.mood(e),s.reset({}),t.practice([["wide",760,{at:30}],["cross",420,{}],["tour",1500,{}]]),t.reset({x:n,z:i,yaw:0,v:4}),s.pilot("eight",{speed:4.8}),s.drive(700),t.props.setFore(Yf),s.layers(4),t.camera(0,{...r,cut:!0}),wc(t,{T:[-17.4,-.6],vel:[7,1.5]},0),t.geese.sync(t.time),r}class v1{constructor(e){this.W=e,this.log=[],e.props.setFore(Yf),this.i=-1,e.mood("day"),e.scratch.clear(),e.practice([["wide",760,{at:30}],["cross",420,{}],["tour",1500,{}]]);{const[t,n]=Ke(-18.9,-2.6);e.reset({x:t,z:n,yaw:0,v:4})}this.p=new Dn(Ii.eight,{loop:!0,speed:4.8});for(let t=0;t<560;t++)e.advance(1/60,this.p.input(e.skater))}frame(e){const t=this.W,n=e/60,i=ys.findIndex(u=>n<u.t1-1e-4),r=i<0?ys.length-1:i,a=ys[r],o=n-a.t0;r!==this.i&&((this.i<0||ys[this.i].mood!==a.mood)&&(t.mood(a.mood),this.aim=!0),this.i=r),t.advance(1/60,this.p.input(t.skater)),t.camera(1/60,{...qf,az:36.6+n*.22,cut:!0}),this.aim&&(this.aim=!1,wc(t,{T:[-17.4,-.6],vel:[7,1.5]},a.mood==="day"?5.1:4.9)),t.geese.sync(t.time);const l=a.dir<0?.3:.46,c=m1(0,l,o)*1.02-.01;a.dir>0&&o<l?t.wipe(a.n,a.n-1,c):a.dir<0&&o<l?t.wipe(a.n+1,a.n,1-c):t.layers(a.n);const h=t.skater;this.log.push({f:e,T:+n.toFixed(4),shot:"peel",layer:a.n,v:h.speed,scrape:h.scrape,om:h.om,stop:h.stop,phase:h.phase,striding:h.striding,sit:!1}),t.render()}}const _1=s=>{let e="";for(let t=0;t<s.length;t+=32768)e+=String.fromCharCode(...s.subarray(t,t+32768));return btoa(e)};class M1{constructor(e){this.w=e,this.dt=1/60}reset(e={}){return this.w.log.length=0,this.w.reset({clear:!0,...e}),this.state()}state(){const e=this.w.skater;return{x:e.x,z:e.z,yaw:e.yaw,v:e.speed,vx:e.vx,vz:e.vz,om:e.om,lean:e.lean,slip:e.slip,scrape:e.scrape,stop:e.stop,stride:e.stride,foot:e.foot,contact:this.w.fish.feet.map(t=>t.on),feet:this.w.fish.feet.map(t=>t.w.toArray()),sitting:this.w.sitting,t:this.w.time}}step(e=1,t={}){for(let n=0;n<e;n++)this.w.advance(this.dt,t);return this.state()}pilot(e,t={}){return this.P=new Dn(Array.isArray(e)?e:Ii[e],{loop:!Array.isArray(e),speed:4.6,...t})}drive(e,t){for(let n=0;n<e;n++)this.w.advance(this.dt,{...this.P.input(this.w.skater),...t});return this.state()}film(){return(this.D=new d1(this.w)).begin(),{frames:Math.round(f1*60),shots:Ms.map(({id:t,kind:n,t0:i,t1:r,label:a})=>({id:t,kind:n,t0:i,t1:r,label:a}))}}peel(){return this.D=new v1(this.w),{frames:Math.round(g1*60),steps:ys}}toW(e,t){return Ke(e,t)}toR(e,t){return jt(e,t)}yawR(e,t){return Ta(e,t)}pose(e){return this.fix=x1(this,e)}log(){return this.w.log}mood(e){this.w.mood(e)}layers(e){this.w.layers(e)}aov(e){this.w.aov(e)}shot(e){return this.w.camera(0,{cut:!0,...e}),this.w.render(),this.w.calls}buffer(e=5){const t=this.w;t.post.out.material.uniforms;const n=t.ice.uniforms.uAov.value;t.ice.uniforms.uAov.value=e,ut.uDbg.value=1,t.render();const i=t.W,r=t.H,a=new Float32Array(i*r*4),o=new Nt(i,r,{type:Qt}),l=this.copy??=new Bs(new wt({uniforms:{t:{value:null}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 v;uniform sampler2D t;void main(){gl_FragColor=texture2D(t,v);}"}));return l.material.uniforms.t.value=t.post.main.texture,t.r.setRenderTarget(o),l.render(t.r),t.r.readRenderTargetPixels(o,0,0,i,r,a),t.r.setRenderTarget(null),o.dispose(),t.ice.uniforms.uAov.value=n,ut.uDbg.value=0,{W:i,H:r,b:a}}mask(e=5){const{W:t,H:n,b:i}=this.buffer(e),r=new Uint8Array(t*n*3),a=o=>Math.round(255*Math.min(1,Math.max(0,o)));for(let o=0;o<n;o++)for(let l=0;l<t;l++){const c=((n-1-o)*t+l)*4,h=(o*t+l)*3,u=i[c+1]>1.5;r[h]=u?200:i[c]>.9?100:i[c]>.2?60:i[c+2]>6?30:i[c+2]>4?20:0,r[h+1]=a(u?i[c]:i[c+1]),r[h+2]=a(i[c+2])}return _1(r)}metrics(){const e=this.w,t=e.cam,n=e.rig,i=e.fish.bounds(t),r=new k,a=(X,G)=>{r.set(X,G,.5).unproject(t).sub(t.position);const J=-t.position.y/r.y;return jt(t.position.x+r.x*J,t.position.z+r.z*J)},o=[[-1,-1],[1,-1],[1,1],[-1,1]].map(X=>a(...X)),l=Math.min(...o.map(([X,G])=>Math.min(wa-Math.abs(X),G-Ea,Gf-G))),{W:c,H:h,b:u}=this.buffer(5),f=e.post.blur(),d=c>>1,p=h>>1,v=new Float32Array(d*p*4),m=new Nt(d,p,{type:Qt});this.copy.material.uniforms.t.value=f.texture,e.r.setRenderTarget(m),this.copy.render(e.r),e.r.readRenderTargetPixels(m,0,0,d,p,v),e.r.setRenderTarget(null),m.dispose();let x=0,y=0,T=0,M=0,w=0,S=0,g=0,_=99,R=-99;const A=(i.cx*.5+.5)*c,D=(i.cy*.5+.5)*h,F=i.h*h*.75;for(let X=0;X<h;X++)for(let G=0;G<c;G++){const J=(X*c+G)*4;u[J+3]<.5&&x++,u[J+1]>1.5?(y++,u[J]>.12&&T++):u[J]>.9&&(M++,(u[J+1]<.5||u[J+2]<.12)&&w++),u[J]<.05&&u[J+2]>6&&Math.hypot(G-A,X-D)<F&&g++}let z=0;{const X=this.buffer(1).b;for(let G=0;G<c*h;G++)u[G*4+1]>1.5&&X[G*4]+X[G*4+1]+X[G*4+2]<.012&&z++}let W=0;for(let X=0;X<p;X++)for(let G=0;G<d;G++){const J=(X*d+G)*4,ee=Math.min(1,Math.max(0,(v[J+2]-1.05)/1.95));S+=ee,ee>.12&&W++}for(let X=0;X<h;X+=8)for(let G=0;G<c;G+=8)if(u[(X*c+G)*4+1]>1.5){const[J,ee]=a(G/c*2-1,X/h*2-1);_=Math.min(_,J),R=Math.max(R,J)}const V=X=>+X.toFixed(4);return{heroHeight:V(i.h),heroWorld:V(i.worldHeight),az:V(n.az),pitch:V(n.pitch),dist:V(n.dist),fov:V(n.fov),viewWidthM:V(2*n.dist*Math.tan(n.fov*Math.PI/360)*c/h),iceSpanM:V(R-_),edgeMarginM:V(l),emptyPx:x,bedHolePx:z,fgCover:V(W/(d*p)),fgIntegral:V(S/(d*p)),fgCenterPx:g,bubbleCover:V(T/Math.max(1,y)),iceShare:V(y/(c*h)),snowShadow:V(w/Math.max(1,M)),snowShare:V(M/(c*h))}}sharp(e){this.w.post.focus.value.w=e?0:1}scratch(e){const t=this.w.scratch,n=this.w.r.getContext(),i=new Uint16Array(18),r=Tf.fromHalfFloat,a=[],o=this.w.r.getRenderTarget();for(const[l,c]of e){const[h,u,f]=t.pixel(l,c);this.w.r.setRenderTarget(t.rt,h),n.readPixels(u-1,f-1,3,3,n.RG,n.HALF_FLOAT,i);let d=0;for(let p=0;p<9;p++)d=Math.max(d,r(i[p*2]));a.push(d)}return this.w.r.setRenderTarget(o),a}}const pn=s=>document.querySelector(s),In=new URLSearchParams(location.search);async function S1({loader:s}){const e=pn("#view"),t=new u1,n=In.has("film");(In.has("noui")||n)&&document.body.classList.add("clean");const i=Math.min(devicePixelRatio||1,/Mobi|Android|iPhone/i.test(navigator.userAgent)?1.25:1.5);if(await t.init(e,s,{mood:In.get("mood")||"day",dpr:n?1:i,preserve:n,film:n&&!In.has("live"),scratch:+In.get("scratch")||0}),In.has("layers")&&t.layers(+In.get("layers")),In.has("aov")&&t.aov(In.get("aov")),window.__SKATE_PROBE__=new M1(t),window.__B113__={world:t,live:null,frames:[]},n)return;const r={},a={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",ArrowUp:"u",KeyW:"u",Space:"b",KeyE:"e"};let o=new Dn(Ii.tour,{loop:!0,speed:4.6}),l=null;const c=()=>{o&&(o=null,pn("#auto").setAttribute("aria-pressed","false"))};addEventListener("keydown",g=>{const _=a[g.code];if(!(!_||g.target.closest?.("button")&&g.code==="Space")){if(g.preventDefault(),!g.repeat&&_==="e")return h();r[_]=1,c(),t.sitting&&_!=="b"&&(r.stand=1)}}),addEventListener("keyup",g=>{const _=a[g.code];_&&(r[_]=0)}),addEventListener("blur",()=>{for(const g in r)r[g]=0}),e.addEventListener("pointerdown",g=>{l={x:g.clientX,y:g.clientY,dx:0,dy:0},e.setPointerCapture(g.pointerId),c()}),e.addEventListener("pointermove",g=>{l&&(l.dx=g.clientX-l.x,l.dy=g.clientY-l.y)});for(const g of["pointerup","pointercancel"])e.addEventListener(g,()=>l=null);const h=()=>{if(t.sitting){r.stand=1;return}c();const g=t.skater;Math.hypot(g.x-t.seats.me.x,g.z-t.seats.me.z)<3.2?r.sit=1:(o=u(g),o.toSeat=!0)},u=g=>{const[_]=jt(g.x,g.z),R=[[g.x,g.z]],A=[pt.u-.9,pt.v+2.1],D=A[0]>_?1:-1;for(let F=_+D*3;(A[0]-F)*D>3;F+=D*3)R.push(Ke(F,Hf(F)));return R.push(Ke(A[0]-D*2.6,A[1]+.6),Ke(...A)),new Dn(R,{speed:3.9})},f=()=>{if(o){const A=o.input(t.skater);return o.toSeat&&Math.hypot(t.skater.x-t.seats.me.x,t.skater.z-t.seats.me.z)<2.6?(o=null,{sit:!0}):A}let g=(r.l?1:0)-(r.r?1:0),_=!!r.u;if(l&&Math.hypot(l.dx,l.dy)>14){const D=Math.atan2(l.dx,l.dy)+t.rig.az*Math.PI/180,F=Math.atan2(Math.sin(D-t.skater.yaw),Math.cos(D-t.skater.yaw));g=Math.max(-1,Math.min(1,F*1.7)),_=!0}const R={turn:g,push:_,brake:!!r.b,sit:r.sit,stand:r.stand};return r.sit=r.stand=0,R},d=(g,_)=>pn(g).setAttribute("aria-pressed",_);pn("#mood").onclick=()=>{t.mood(t.moodName==="day"?"dusk":"day"),pn("#mood").textContent=t.moodName==="day"?"晴冬正午":"粉紫晚霞",p?.mood(t.moodName)};for(const g of document.querySelectorAll("#layers button"))g.onclick=()=>{t.layers(+g.dataset.n),document.querySelectorAll("#layers button").forEach(_=>_.setAttribute("aria-pressed",_===g)),pn("#lname").textContent=g.title};pn("#auto").onclick=()=>{if(o=o?null:new Dn(Ii.tour,{loop:!0,speed:4.6}),o){r.stand=t.sitting?1:0;let g=1e9;o.path.forEach((_,R)=>{const A=Math.hypot(_[0]-t.skater.x,_[1]-t.skater.z);A<g&&(g=A,o.k=R)})}d("#auto",!!o)},pn("#sit").onclick=h,pn("#hide").onclick=()=>{document.body.classList.add("clean"),pn("#show").focus?.()},pn("#show").onclick=()=>document.body.classList.remove("clean");let p=null;const v=async()=>{if(!p)try{p=await(await jf(()=>import("./audio-BomJsXqU.js"),[],import.meta.url)).createSound(),p.mood(t.moodName),m&&p.mute(!0)}catch(g){console.warn(g)}p?.resume()};let m=In.has("mute");addEventListener("pointerdown",v,{once:!0}),addEventListener("keydown",v,{once:!0}),pn("#mute").onclick=()=>{m=!m,p?.mute(m),pn("#mute").textContent=m?"声音 关":"声音 开",d("#mute",!m)};let x=0;addEventListener("resize",()=>{clearTimeout(x),x=setTimeout(()=>{t.resize(innerWidth,innerHeight,t.dpr),t.place()},80)}),t.resize(innerWidth,innerHeight,i);let y=performance.now(),T=0,M=0;const w=window.__B113__,S=g=>{requestAnimationFrame(S);const _=Math.min(.1,(g-y)/1e3);y=g,T+=_;const R=Math.min(12,Math.round(T*120));T-=R/120,w.frames.length<4e3&&w.frames.push(g),R>0&&(t.advance(R/120,f()),t.camera(R/120,t.sitting?{tu:pt.u+1.2,tv:pt.v+.8,dist:47,pitch:45,fov:14.6,rate:1.4}:null)),t.render(),p?.update(t.skater,t),M=_>.024?M+1:Math.max(0,M-.25),M>90&&t.dpr>.8&&!In.has("lock")&&(M=0,t.resize(innerWidth,innerHeight,t.dpr*.82))};requestAnimationFrame(S)}export{S1 as start};
