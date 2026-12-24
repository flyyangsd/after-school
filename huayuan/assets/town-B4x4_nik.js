(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Qa="180",gf=0,fc=1,mf=2,yl=1,wl=2,Nn=3,ii=0,Jt=1,_n=2,$n=0,tr=1,uc=2,hc=3,dc=4,Ef=5,_i=100,_f=101,xf=102,vf=103,Cf=104,If=200,Sf=201,Mf=202,yf=203,ta=204,na=205,wf=206,Bf=207,bf=208,Tf=209,Rf=210,Df=211,Uf=212,Lf=213,Pf=214,ia=0,ra=1,sa=2,or=3,oa=4,aa=5,ca=6,la=7,Bl=0,Ff=1,Qf=2,ei=0,Nf=1,Of=2,Gf=3,bl=4,kf=5,Hf=6,zf=7,Tl=300,Ti=301,ar=302,Fs=303,Aa=304,Zs=306,fa=1e3,wn=1001,ua=1002,Kt=1003,Rl=1004,as=1005,xt=1006,Ao=1007,Bn=1008,Ye=1009,Dl=1010,Ul=1011,Or=1012,Na=1013,ri=1014,yt=1015,Rt=1016,Oa=1017,Ga=1018,Gr=1020,$s=35902,eo=35899,Ll=1021,kr=1022,wt=1023,Hr=1026,zr=1027,jn=1028,ka=1029,Ii=1030,Ha=1031,za=1033,nr=33776,wi=33777,ir=33778,Tr=33779,Qs=35840,ha=35841,cr=35842,Vr=35843,Ns=36196,Wr=37492,qr=37496,Bi=37808,da=37809,pa=37810,ga=37811,rr=37812,ma=37813,Ea=37814,_a=37815,xa=37816,va=37817,Ca=37818,Ia=37819,Sa=37820,Ma=37821,lr=36492,ya=36494,Os=36495,Gs=36283,ks=36284,Hs=36285,zs=36286,Vf=3200,Wf=3201,Pl=0,qf=1,yn="",qt="srgb",Vn="srgb-linear",Vs="linear",at="srgb",Pi=7680,pc=519,Xf=512,Yf=513,Jf=514,Fl=515,Kf=516,jf=517,Zf=518,$f=519,gc=35044,mc="300 es",bn=2e3,Ws=2001;class ur{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ec=1234567;const Rr=Math.PI/180,Xr=180/Math.PI;function hr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[i&255]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]).toLowerCase()}function Ke(n,e,t){return Math.max(e,Math.min(t,n))}function Va(n,e){return(n%e+e)%e}function eu(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function tu(n,e,t){return n!==e?(t-n)/(e-n):0}function Dr(n,e,t){return(1-t)*n+t*e}function nu(n,e,t,i){return Dr(n,e,1-Math.exp(-t*i))}function iu(n,e=1){return e-Math.abs(Va(n,e*2)-e)}function ru(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function su(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ou(n,e){return n+Math.floor(Math.random()*(e-n+1))}function au(n,e){return n+Math.random()*(e-n)}function cu(n){return n*(.5-Math.random())}function lu(n){n!==void 0&&(Ec=n);let e=Ec+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Au(n){return n*Rr}function fu(n){return n*Xr}function uu(n){return(n&n-1)===0&&n!==0}function hu(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function du(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function pu(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),A=o((e+i)/2),f=s((e-i)/2),d=o((e-i)/2),g=s((i-e)/2),E=o((i-e)/2);switch(r){case"XYX":n.set(a*A,l*f,l*d,a*c);break;case"YZY":n.set(l*d,a*A,l*f,a*c);break;case"ZXZ":n.set(l*f,l*d,a*A,a*c);break;case"XZX":n.set(a*A,l*E,l*g,a*c);break;case"YXY":n.set(l*g,a*A,l*E,a*c);break;case"ZYZ":n.set(l*E,l*g,a*A,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Zi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ht(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ql={DEG2RAD:Rr,RAD2DEG:Xr,generateUUID:hr,clamp:Ke,euclideanModulo:Va,mapLinear:eu,inverseLerp:tu,lerp:Dr,damp:nu,pingpong:iu,smoothstep:ru,smootherstep:su,randInt:ou,randFloat:au,randFloatSpread:cu,seededRandom:lu,degToRad:Au,radToDeg:fu,isPowerOfTwo:uu,ceilPowerOfTwo:hu,floorPowerOfTwo:du,setQuaternionFromProperEuler:pu,normalize:Ht,denormalize:Zi};class tt{constructor(e=0,t=0){tt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class es{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],A=i[r+2],f=i[r+3];const d=s[o+0],g=s[o+1],E=s[o+2],p=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=A,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=g,e[t+2]=E,e[t+3]=p;return}if(f!==p||l!==d||c!==g||A!==E){let h=1-a;const u=l*d+c*g+A*E+f*p,v=u>=0?1:-1,C=1-u*u;if(C>Number.EPSILON){const S=Math.sqrt(C),B=Math.atan2(S,u*v);h=Math.sin(h*B)/S,a=Math.sin(a*B)/S}const m=a*v;if(l=l*h+d*m,c=c*h+g*m,A=A*h+E*m,f=f*h+p*m,h===1-a){const S=1/Math.sqrt(l*l+c*c+A*A+f*f);l*=S,c*=S,A*=S,f*=S}}e[t]=l,e[t+1]=c,e[t+2]=A,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],A=i[r+3],f=s[o],d=s[o+1],g=s[o+2],E=s[o+3];return e[t]=a*E+A*f+l*g-c*d,e[t+1]=l*E+A*d+c*f-a*g,e[t+2]=c*E+A*g+a*d-l*f,e[t+3]=A*E-a*f-l*d-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),A=a(r/2),f=a(s/2),d=l(i/2),g=l(r/2),E=l(s/2);switch(o){case"XYZ":this._x=d*A*f+c*g*E,this._y=c*g*f-d*A*E,this._z=c*A*E+d*g*f,this._w=c*A*f-d*g*E;break;case"YXZ":this._x=d*A*f+c*g*E,this._y=c*g*f-d*A*E,this._z=c*A*E-d*g*f,this._w=c*A*f+d*g*E;break;case"ZXY":this._x=d*A*f-c*g*E,this._y=c*g*f+d*A*E,this._z=c*A*E+d*g*f,this._w=c*A*f-d*g*E;break;case"ZYX":this._x=d*A*f-c*g*E,this._y=c*g*f+d*A*E,this._z=c*A*E-d*g*f,this._w=c*A*f+d*g*E;break;case"YZX":this._x=d*A*f+c*g*E,this._y=c*g*f+d*A*E,this._z=c*A*E-d*g*f,this._w=c*A*f-d*g*E;break;case"XZY":this._x=d*A*f-c*g*E,this._y=c*g*f-d*A*E,this._z=c*A*E+d*g*f,this._w=c*A*f+d*g*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],A=t[6],f=t[10],d=i+a+f;if(d>0){const g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(A-l)*g,this._y=(s-c)*g,this._z=(o-r)*g}else if(i>a&&i>f){const g=2*Math.sqrt(1+i-a-f);this._w=(A-l)/g,this._x=.25*g,this._y=(r+o)/g,this._z=(s+c)/g}else if(a>f){const g=2*Math.sqrt(1+a-i-f);this._w=(s-c)/g,this._x=(r+o)/g,this._y=.25*g,this._z=(l+A)/g}else{const g=2*Math.sqrt(1+f-i-a);this._w=(o-r)/g,this._x=(s+c)/g,this._y=(l+A)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,A=t._w;return this._x=i*A+o*a+r*c-s*l,this._y=r*A+o*l+s*a-i*c,this._z=s*A+o*c+i*l-r*a,this._w=o*A-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const g=1-t;return this._w=g*o+t*this._w,this._x=g*i+t*this._x,this._y=g*r+t*this._y,this._z=g*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),A=Math.atan2(c,a),f=Math.sin((1-t)*A)/c,d=Math.sin(t*A)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{constructor(e=0,t=0,i=0){V.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_c.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_c.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),A=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*A,this.y=i+l*A+a*c-s*f,this.z=r+l*f+s*A-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fo.copy(this).projectOnVector(e),this.sub(fo)}reflect(e){return this.sub(fo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fo=new V,_c=new es;class qe{constructor(e,t,i,r,s,o,a,l,c){qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const A=this.elements;return A[0]=e,A[1]=r,A[2]=a,A[3]=t,A[4]=s,A[5]=l,A[6]=i,A[7]=o,A[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],A=i[4],f=i[7],d=i[2],g=i[5],E=i[8],p=r[0],h=r[3],u=r[6],v=r[1],C=r[4],m=r[7],S=r[2],B=r[5],w=r[8];return s[0]=o*p+a*v+l*S,s[3]=o*h+a*C+l*B,s[6]=o*u+a*m+l*w,s[1]=c*p+A*v+f*S,s[4]=c*h+A*C+f*B,s[7]=c*u+A*m+f*w,s[2]=d*p+g*v+E*S,s[5]=d*h+g*C+E*B,s[8]=d*u+g*m+E*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],A=e[8];return t*o*A-t*a*c-i*s*A+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],A=e[8],f=A*o-a*c,d=a*l-A*s,g=c*s-o*l,E=t*f+i*d+r*g;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const p=1/E;return e[0]=f*p,e[1]=(r*c-A*i)*p,e[2]=(a*i-r*o)*p,e[3]=d*p,e[4]=(A*t-r*l)*p,e[5]=(r*s-a*t)*p,e[6]=g*p,e[7]=(i*l-c*t)*p,e[8]=(o*t-i*s)*p,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(uo.makeScale(e,t)),this}rotate(e){return this.premultiply(uo.makeRotation(-e)),this}translate(e,t){return this.premultiply(uo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const uo=new qe;function Nl(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function qs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gu(){const n=qs("canvas");return n.style.display="block",n}const xc={};function Yr(n){n in xc||(xc[n]=!0,console.warn(n))}function mu(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const vc=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cc=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Eu(){const n={enabled:!0,workingColorSpace:Vn,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===at&&(r.r=Hn(r.r),r.g=Hn(r.g),r.b=Hn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===at&&(r.r=sr(r.r),r.g=sr(r.g),r.b=sr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===yn?Vs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Yr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Yr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vn]:{primaries:e,whitePoint:i,transfer:Vs,toXYZ:vc,fromXYZ:Cc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:i,transfer:at,toXYZ:vc,fromXYZ:Cc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),n}const nt=Eu();function Hn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function sr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Fi;class _u{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Fi===void 0&&(Fi=qs("canvas")),Fi.width=e.width,Fi.height=e.height;const r=Fi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Fi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=qs("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Hn(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Hn(t[i]/255)*255):t[i]=Hn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let xu=0;class Wa{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=hr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ho(r[o].image)):s.push(ho(r[o]))}else s=ho(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function ho(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_u.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vu=0;const po=new V;class Ut extends ur{constructor(e=Ut.DEFAULT_IMAGE,t=Ut.DEFAULT_MAPPING,i=wn,r=wn,s=xt,o=Bn,a=wt,l=Ye,c=Ut.DEFAULT_ANISOTROPY,A=yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=hr(),this.name="",this.source=new Wa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=A,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(po).x}get height(){return this.source.getSize(po).y}get depth(){return this.source.getSize(po).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fa:e.x=e.x-Math.floor(e.x);break;case wn:e.x=e.x<0?0:1;break;case ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fa:e.y=e.y-Math.floor(e.y);break;case wn:e.y=e.y<0?0:1;break;case ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=Tl;Ut.DEFAULT_ANISOTROPY=1;class ft{constructor(e=0,t=0,i=0,r=1){ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],A=l[4],f=l[8],d=l[1],g=l[5],E=l[9],p=l[2],h=l[6],u=l[10];if(Math.abs(A-d)<.01&&Math.abs(f-p)<.01&&Math.abs(E-h)<.01){if(Math.abs(A+d)<.1&&Math.abs(f+p)<.1&&Math.abs(E+h)<.1&&Math.abs(c+g+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const C=(c+1)/2,m=(g+1)/2,S=(u+1)/2,B=(A+d)/4,w=(f+p)/4,y=(E+h)/4;return C>m&&C>S?C<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(C),r=B/i,s=w/i):m>S?m<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(m),i=B/r,s=y/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=w/s,r=y/s),this.set(i,r,s,t),this}let v=Math.sqrt((h-E)*(h-E)+(f-p)*(f-p)+(d-A)*(d-A));return Math.abs(v)<.001&&(v=1),this.x=(h-E)/v,this.y=(f-p)/v,this.z=(d-A)/v,this.w=Math.acos((c+g+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cu extends ur{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new Ut(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Wa(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class si extends Cu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ol extends Ut{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gl extends Ut{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ui{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gn):gn.fromBufferAttribute(s,o),gn.applyMatrix4(e.matrixWorld),this.expandByPoint(gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cs.copy(i.boundingBox)),cs.applyMatrix4(e.matrixWorld),this.union(cs)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gn),gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mr),ls.subVectors(this.max,mr),Qi.subVectors(e.a,mr),Ni.subVectors(e.b,mr),Oi.subVectors(e.c,mr),Wn.subVectors(Ni,Qi),qn.subVectors(Oi,Ni),li.subVectors(Qi,Oi);let t=[0,-Wn.z,Wn.y,0,-qn.z,qn.y,0,-li.z,li.y,Wn.z,0,-Wn.x,qn.z,0,-qn.x,li.z,0,-li.x,-Wn.y,Wn.x,0,-qn.y,qn.x,0,-li.y,li.x,0];return!go(t,Qi,Ni,Oi,ls)||(t=[1,0,0,0,1,0,0,0,1],!go(t,Qi,Ni,Oi,ls))?!1:(As.crossVectors(Wn,qn),t=[As.x,As.y,As.z],go(t,Qi,Ni,Oi,ls))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Dn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Dn=[new V,new V,new V,new V,new V,new V,new V,new V],gn=new V,cs=new Ui,Qi=new V,Ni=new V,Oi=new V,Wn=new V,qn=new V,li=new V,mr=new V,ls=new V,As=new V,Ai=new V;function go(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Ai.fromArray(n,s);const a=r.x*Math.abs(Ai.x)+r.y*Math.abs(Ai.y)+r.z*Math.abs(Ai.z),l=e.dot(Ai),c=t.dot(Ai),A=i.dot(Ai);if(Math.max(-Math.max(l,c,A),Math.min(l,c,A))>a)return!1}return!0}const Iu=new Ui,Er=new V,mo=new V;class ts{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Iu.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Er.subVectors(e,this.center);const t=Er.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Er,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Er.copy(e.center).add(mo)),this.expandByPoint(Er.copy(e.center).sub(mo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Un=new V,Eo=new V,fs=new V,Xn=new V,_o=new V,us=new V,xo=new V;class Su{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Eo.copy(e).add(t).multiplyScalar(.5),fs.copy(t).sub(e).normalize(),Xn.copy(this.origin).sub(Eo);const s=e.distanceTo(t)*.5,o=-this.direction.dot(fs),a=Xn.dot(this.direction),l=-Xn.dot(fs),c=Xn.lengthSq(),A=Math.abs(1-o*o);let f,d,g,E;if(A>0)if(f=o*l-a,d=o*a-l,E=s*A,f>=0)if(d>=-E)if(d<=E){const p=1/A;f*=p,d*=p,g=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*l)+c;else d<=-E?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),g=-f*f+d*(d+2*l)+c):d<=E?(f=0,d=Math.min(Math.max(-s,-l),s),g=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),g=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Eo).addScaledVector(fs,d),g}intersectSphere(e,t){Un.subVectors(e.center,this.origin);const i=Un.dot(this.direction),r=Un.dot(Un)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,A=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),A>=0?(s=(e.min.y-d.y)*A,o=(e.max.y-d.y)*A):(s=(e.max.y-d.y)*A,o=(e.min.y-d.y)*A),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,i,r,s){_o.subVectors(t,e),us.subVectors(i,e),xo.crossVectors(_o,us);let o=this.direction.dot(xo),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xn.subVectors(this.origin,e);const l=a*this.direction.dot(us.crossVectors(Xn,us));if(l<0)return null;const c=a*this.direction.dot(_o.cross(Xn));if(c<0||l+c>o)return null;const A=-a*Xn.dot(xo);return A<0?null:this.at(A/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ut{constructor(e,t,i,r,s,o,a,l,c,A,f,d,g,E,p,h){ut.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,A,f,d,g,E,p,h)}set(e,t,i,r,s,o,a,l,c,A,f,d,g,E,p,h){const u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=r,u[1]=s,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=A,u[10]=f,u[14]=d,u[3]=g,u[7]=E,u[11]=p,u[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ut().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Gi.setFromMatrixColumn(e,0).length(),s=1/Gi.setFromMatrixColumn(e,1).length(),o=1/Gi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),A=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=o*A,g=o*f,E=a*A,p=a*f;t[0]=l*A,t[4]=-l*f,t[8]=c,t[1]=g+E*c,t[5]=d-p*c,t[9]=-a*l,t[2]=p-d*c,t[6]=E+g*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*A,g=l*f,E=c*A,p=c*f;t[0]=d+p*a,t[4]=E*a-g,t[8]=o*c,t[1]=o*f,t[5]=o*A,t[9]=-a,t[2]=g*a-E,t[6]=p+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*A,g=l*f,E=c*A,p=c*f;t[0]=d-p*a,t[4]=-o*f,t[8]=E+g*a,t[1]=g+E*a,t[5]=o*A,t[9]=p-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*A,g=o*f,E=a*A,p=a*f;t[0]=l*A,t[4]=E*c-g,t[8]=d*c+p,t[1]=l*f,t[5]=p*c+d,t[9]=g*c-E,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,g=o*c,E=a*l,p=a*c;t[0]=l*A,t[4]=p-d*f,t[8]=E*f+g,t[1]=f,t[5]=o*A,t[9]=-a*A,t[2]=-c*A,t[6]=g*f+E,t[10]=d-p*f}else if(e.order==="XZY"){const d=o*l,g=o*c,E=a*l,p=a*c;t[0]=l*A,t[4]=-f,t[8]=c*A,t[1]=d*f+p,t[5]=o*A,t[9]=g*f-E,t[2]=E*f-g,t[6]=a*A,t[10]=p*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mu,e,yu)}lookAt(e,t,i){const r=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),Yn.crossVectors(i,en),Yn.lengthSq()===0&&(Math.abs(i.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Yn.crossVectors(i,en)),Yn.normalize(),hs.crossVectors(en,Yn),r[0]=Yn.x,r[4]=hs.x,r[8]=en.x,r[1]=Yn.y,r[5]=hs.y,r[9]=en.y,r[2]=Yn.z,r[6]=hs.z,r[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],A=i[1],f=i[5],d=i[9],g=i[13],E=i[2],p=i[6],h=i[10],u=i[14],v=i[3],C=i[7],m=i[11],S=i[15],B=r[0],w=r[4],y=r[8],x=r[12],_=r[1],T=r[5],D=r[9],U=r[13],L=r[2],Q=r[6],P=r[10],J=r[14],O=r[3],z=r[7],W=r[11],K=r[15];return s[0]=o*B+a*_+l*L+c*O,s[4]=o*w+a*T+l*Q+c*z,s[8]=o*y+a*D+l*P+c*W,s[12]=o*x+a*U+l*J+c*K,s[1]=A*B+f*_+d*L+g*O,s[5]=A*w+f*T+d*Q+g*z,s[9]=A*y+f*D+d*P+g*W,s[13]=A*x+f*U+d*J+g*K,s[2]=E*B+p*_+h*L+u*O,s[6]=E*w+p*T+h*Q+u*z,s[10]=E*y+p*D+h*P+u*W,s[14]=E*x+p*U+h*J+u*K,s[3]=v*B+C*_+m*L+S*O,s[7]=v*w+C*T+m*Q+S*z,s[11]=v*y+C*D+m*P+S*W,s[15]=v*x+C*U+m*J+S*K,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],A=e[2],f=e[6],d=e[10],g=e[14],E=e[3],p=e[7],h=e[11],u=e[15];return E*(+s*l*f-r*c*f-s*a*d+i*c*d+r*a*g-i*l*g)+p*(+t*l*g-t*c*d+s*o*d-r*o*g+r*c*A-s*l*A)+h*(+t*c*f-t*a*g-s*o*f+i*o*g+s*a*A-i*c*A)+u*(-r*a*A-t*l*f+t*a*d+r*o*f-i*o*d+i*l*A)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],A=e[8],f=e[9],d=e[10],g=e[11],E=e[12],p=e[13],h=e[14],u=e[15],v=f*h*c-p*d*c+p*l*g-a*h*g-f*l*u+a*d*u,C=E*d*c-A*h*c-E*l*g+o*h*g+A*l*u-o*d*u,m=A*p*c-E*f*c+E*a*g-o*p*g-A*a*u+o*f*u,S=E*f*l-A*p*l-E*a*d+o*p*d+A*a*h-o*f*h,B=t*v+i*C+r*m+s*S;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/B;return e[0]=v*w,e[1]=(p*d*s-f*h*s-p*r*g+i*h*g+f*r*u-i*d*u)*w,e[2]=(a*h*s-p*l*s+p*r*c-i*h*c-a*r*u+i*l*u)*w,e[3]=(f*l*s-a*d*s-f*r*c+i*d*c+a*r*g-i*l*g)*w,e[4]=C*w,e[5]=(A*h*s-E*d*s+E*r*g-t*h*g-A*r*u+t*d*u)*w,e[6]=(E*l*s-o*h*s-E*r*c+t*h*c+o*r*u-t*l*u)*w,e[7]=(o*d*s-A*l*s+A*r*c-t*d*c-o*r*g+t*l*g)*w,e[8]=m*w,e[9]=(E*f*s-A*p*s-E*i*g+t*p*g+A*i*u-t*f*u)*w,e[10]=(o*p*s-E*a*s+E*i*c-t*p*c-o*i*u+t*a*u)*w,e[11]=(A*a*s-o*f*s-A*i*c+t*f*c+o*i*g-t*a*g)*w,e[12]=S*w,e[13]=(A*p*r-E*f*r+E*i*d-t*p*d-A*i*h+t*f*h)*w,e[14]=(E*a*r-o*p*r-E*i*l+t*p*l+o*i*h-t*a*h)*w,e[15]=(o*f*r-A*a*r+A*i*l-t*f*l-o*i*d+t*a*d)*w,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,A=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,A*a+i,A*l-r*o,0,c*l-r*a,A*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,A=o+o,f=a+a,d=s*c,g=s*A,E=s*f,p=o*A,h=o*f,u=a*f,v=l*c,C=l*A,m=l*f,S=i.x,B=i.y,w=i.z;return r[0]=(1-(p+u))*S,r[1]=(g+m)*S,r[2]=(E-C)*S,r[3]=0,r[4]=(g-m)*B,r[5]=(1-(d+u))*B,r[6]=(h+v)*B,r[7]=0,r[8]=(E+C)*w,r[9]=(h-v)*w,r[10]=(1-(d+p))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Gi.set(r[0],r[1],r[2]).length();const o=Gi.set(r[4],r[5],r[6]).length(),a=Gi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],mn.copy(this);const c=1/s,A=1/o,f=1/a;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=A,mn.elements[5]*=A,mn.elements[6]*=A,mn.elements[8]*=f,mn.elements[9]*=f,mn.elements[10]*=f,t.setFromRotationMatrix(mn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=bn,l=!1){const c=this.elements,A=2*s/(t-e),f=2*s/(i-r),d=(t+e)/(t-e),g=(i+r)/(i-r);let E,p;if(l)E=s/(o-s),p=o*s/(o-s);else if(a===bn)E=-(o+s)/(o-s),p=-2*o*s/(o-s);else if(a===Ws)E=-o/(o-s),p=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=A,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=E,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=bn,l=!1){const c=this.elements,A=2/(t-e),f=2/(i-r),d=-(t+e)/(t-e),g=-(i+r)/(i-r);let E,p;if(l)E=1/(o-s),p=o/(o-s);else if(a===bn)E=-2/(o-s),p=-(o+s)/(o-s);else if(a===Ws)E=-1/(o-s),p=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=A,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=E,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Gi=new V,mn=new ut,Mu=new V(0,0,0),yu=new V(1,1,1),Yn=new V,hs=new V,en=new V,Ic=new ut,Sc=new es;class Tn{constructor(e=0,t=0,i=0,r=Tn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],A=r[9],f=r[2],d=r[6],g=r[10];switch(t){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-A,g),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ke(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-A,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-A,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ic.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ic,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sc.setFromEuler(this),this.setFromQuaternion(Sc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Tn.DEFAULT_ORDER="XYZ";class kl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let wu=0;const Mc=new V,ki=new es,Ln=new ut,ds=new V,_r=new V,Bu=new V,bu=new es,yc=new V(1,0,0),wc=new V(0,1,0),Bc=new V(0,0,1),bc={type:"added"},Tu={type:"removed"},Hi={type:"childadded",child:null},vo={type:"childremoved",child:null};class Ct extends ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ct.DEFAULT_UP.clone();const e=new V,t=new Tn,i=new es,r=new V(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ut},normalMatrix:{value:new qe}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=Ct.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.multiply(ki),this}rotateOnWorldAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.premultiply(ki),this}rotateX(e){return this.rotateOnAxis(yc,e)}rotateY(e){return this.rotateOnAxis(wc,e)}rotateZ(e){return this.rotateOnAxis(Bc,e)}translateOnAxis(e,t){return Mc.copy(e).applyQuaternion(this.quaternion),this.position.add(Mc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yc,e)}translateY(e){return this.translateOnAxis(wc,e)}translateZ(e){return this.translateOnAxis(Bc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ds.copy(e):ds.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(_r,ds,this.up):Ln.lookAt(ds,_r,this.up),this.quaternion.setFromRotationMatrix(Ln),r&&(Ln.extractRotation(r.matrixWorld),ki.setFromRotationMatrix(Ln),this.quaternion.premultiply(ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bc),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tu),vo.child=e,this.dispatchEvent(vo),vo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ln),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bc),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,Bu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,bu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,A=l.length;c<A;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),A=o(e.images),f=o(e.shapes),d=o(e.skeletons),g=o(e.animations),E=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),A.length>0&&(i.images=A),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),g.length>0&&(i.animations=g),E.length>0&&(i.nodes=E)}return i.object=r,i;function o(a){const l=[];for(const c in a){const A=a[c];delete A.metadata,l.push(A)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Ct.DEFAULT_UP=new V(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const En=new V,Pn=new V,Co=new V,Fn=new V,zi=new V,Vi=new V,Tc=new V,Io=new V,So=new V,Mo=new V,yo=new ft,wo=new ft,Bo=new ft;class xn{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),En.subVectors(e,t),r.cross(En);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){En.subVectors(r,t),Pn.subVectors(i,t),Co.subVectors(e,t);const o=En.dot(En),a=En.dot(Pn),l=En.dot(Co),c=Pn.dot(Pn),A=Pn.dot(Co),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const d=1/f,g=(c*l-a*A)*d,E=(o*A-a*l)*d;return s.set(1-g-E,E,g)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Fn.x),l.addScaledVector(o,Fn.y),l.addScaledVector(a,Fn.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return yo.setScalar(0),wo.setScalar(0),Bo.setScalar(0),yo.fromBufferAttribute(e,t),wo.fromBufferAttribute(e,i),Bo.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(yo,s.x),o.addScaledVector(wo,s.y),o.addScaledVector(Bo,s.z),o}static isFrontFacing(e,t,i,r){return En.subVectors(i,t),Pn.subVectors(e,t),En.cross(Pn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),En.cross(Pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return xn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return xn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;zi.subVectors(r,i),Vi.subVectors(s,i),Io.subVectors(e,i);const l=zi.dot(Io),c=Vi.dot(Io);if(l<=0&&c<=0)return t.copy(i);So.subVectors(e,r);const A=zi.dot(So),f=Vi.dot(So);if(A>=0&&f<=A)return t.copy(r);const d=l*f-A*c;if(d<=0&&l>=0&&A<=0)return o=l/(l-A),t.copy(i).addScaledVector(zi,o);Mo.subVectors(e,s);const g=zi.dot(Mo),E=Vi.dot(Mo);if(E>=0&&g<=E)return t.copy(s);const p=g*c-l*E;if(p<=0&&c>=0&&E<=0)return a=c/(c-E),t.copy(i).addScaledVector(Vi,a);const h=A*E-g*f;if(h<=0&&f-A>=0&&g-E>=0)return Tc.subVectors(s,r),a=(f-A)/(f-A+(g-E)),t.copy(r).addScaledVector(Tc,a);const u=1/(h+p+d);return o=p*u,a=d*u,t.copy(i).addScaledVector(zi,o).addScaledVector(Vi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Hl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},ps={h:0,s:0,l:0};function bo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class et{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=nt.workingColorSpace){if(e=Va(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=bo(o,s,e+1/3),this.g=bo(o,s,e),this.b=bo(o,s,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,t=qt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){const i=Hl[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}copyLinearToSRGB(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return nt.workingToColorSpace(Pt.copy(this),e),Math.round(Ke(Pt.r*255,0,255))*65536+Math.round(Ke(Pt.g*255,0,255))*256+Math.round(Ke(Pt.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Pt.copy(this),t);const i=Pt.r,r=Pt.g,s=Pt.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const A=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=A<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=A,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=qt){nt.workingToColorSpace(Pt.copy(this),e);const t=Pt.r,i=Pt.g,r=Pt.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+t,Jn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Jn),e.getHSL(ps);const i=Dr(Jn.h,ps.h,t),r=Dr(Jn.s,ps.s,t),s=Dr(Jn.l,ps.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pt=new et;et.NAMES=Hl;let Ru=0;class ns extends ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=hr(),this.name="",this.type="Material",this.blending=tr,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ta,this.blendDst=na,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pi,this.stencilZFail=Pi,this.stencilZPass=Pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==tr&&(i.blending=this.blending),this.side!==ii&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ta&&(i.blendSrc=this.blendSrc),this.blendDst!==na&&(i.blendDst=this.blendDst),this.blendEquation!==_i&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Pi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Pi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class qa extends ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Gn=Du();function Du(){const n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(i[l]=0,i[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,r[l]=24,r[l|256]=24):(i[l]=31744,i[l|256]=64512,r[l]=13,r[l|256]=13)}const s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,A=0;for(;(c&8388608)===0;)c<<=1,A-=8388608;c&=-8388609,A+=947912704,s[l]=c|A}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function Uu(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=Ke(n,-65504,65504),Gn.floatView[0]=n;const e=Gn.uint32View[0],t=e>>23&511;return Gn.baseTable[t]+((e&8388607)>>Gn.shiftTable[t])}function Lu(n){const e=n>>10;return Gn.uint32View[0]=Gn.mantissaTable[Gn.offsetTable[e]+(n&1023)]+Gn.exponentTable[e],Gn.floatView[0]}class gs{static toHalfFloat(e){return Uu(e)}static fromHalfFloat(e){return Lu(e)}}const mt=new V,ms=new tt;let Pu=0;class Tt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gc,this.updateRanges=[],this.gpuType=yt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ms.fromBufferAttribute(this,t),ms.applyMatrix3(e),this.setXY(t,ms.x,ms.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix3(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix4(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mt.fromBufferAttribute(this,t),mt.applyNormalMatrix(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mt.fromBufferAttribute(this,t),mt.transformDirection(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Zi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ht(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array),r=Ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array),r=Ht(r,this.array),s=Ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gc&&(e.usage=this.usage),e}}class zl extends Tt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Vl extends Tt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Bt extends Tt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Fu=0;const An=new ut,To=new Ct,Wi=new V,tn=new Ui,xr=new Ui,Mt=new V;class an extends ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nl(e)?Vl:zl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,i){return An.makeTranslation(e,t,i),this.applyMatrix4(An),this}scale(e,t,i){return An.makeScale(e,t,i),this.applyMatrix4(An),this}lookAt(e){return To.lookAt(e),To.updateMatrix(),this.applyMatrix4(To.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Mt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Mt),Mt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Mt)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const i=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];xr.setFromBufferAttribute(a),this.morphTargetsRelative?(Mt.addVectors(tn.min,xr.min),tn.expandByPoint(Mt),Mt.addVectors(tn.max,xr.max),tn.expandByPoint(Mt)):(tn.expandByPoint(xr.min),tn.expandByPoint(xr.max))}tn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Mt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Mt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,A=a.count;c<A;c++)Mt.fromBufferAttribute(a,c),l&&(Wi.fromBufferAttribute(e,c),Mt.add(Wi)),r=Math.max(r,i.distanceToSquared(Mt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let y=0;y<i.count;y++)a[y]=new V,l[y]=new V;const c=new V,A=new V,f=new V,d=new tt,g=new tt,E=new tt,p=new V,h=new V;function u(y,x,_){c.fromBufferAttribute(i,y),A.fromBufferAttribute(i,x),f.fromBufferAttribute(i,_),d.fromBufferAttribute(s,y),g.fromBufferAttribute(s,x),E.fromBufferAttribute(s,_),A.sub(c),f.sub(c),g.sub(d),E.sub(d);const T=1/(g.x*E.y-E.x*g.y);isFinite(T)&&(p.copy(A).multiplyScalar(E.y).addScaledVector(f,-g.y).multiplyScalar(T),h.copy(f).multiplyScalar(g.x).addScaledVector(A,-E.x).multiplyScalar(T),a[y].add(p),a[x].add(p),a[_].add(p),l[y].add(h),l[x].add(h),l[_].add(h))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let y=0,x=v.length;y<x;++y){const _=v[y],T=_.start,D=_.count;for(let U=T,L=T+D;U<L;U+=3)u(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const C=new V,m=new V,S=new V,B=new V;function w(y){S.fromBufferAttribute(r,y),B.copy(S);const x=a[y];C.copy(x),C.sub(S.multiplyScalar(S.dot(x))).normalize(),m.crossVectors(B,x);const T=m.dot(l[y])<0?-1:1;o.setXYZW(y,C.x,C.y,C.z,T)}for(let y=0,x=v.length;y<x;++y){const _=v[y],T=_.start,D=_.count;for(let U=T,L=T+D;U<L;U+=3)w(e.getX(U+0)),w(e.getX(U+1)),w(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,g=i.count;d<g;d++)i.setXYZ(d,0,0,0);const r=new V,s=new V,o=new V,a=new V,l=new V,c=new V,A=new V,f=new V;if(e)for(let d=0,g=e.count;d<g;d+=3){const E=e.getX(d+0),p=e.getX(d+1),h=e.getX(d+2);r.fromBufferAttribute(t,E),s.fromBufferAttribute(t,p),o.fromBufferAttribute(t,h),A.subVectors(o,s),f.subVectors(r,s),A.cross(f),a.fromBufferAttribute(i,E),l.fromBufferAttribute(i,p),c.fromBufferAttribute(i,h),a.add(A),l.add(A),c.add(A),i.setXYZ(E,a.x,a.y,a.z),i.setXYZ(p,l.x,l.y,l.z),i.setXYZ(h,c.x,c.y,c.z)}else for(let d=0,g=t.count;d<g;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),A.subVectors(o,s),f.subVectors(r,s),A.cross(f),i.setXYZ(d+0,A.x,A.y,A.z),i.setXYZ(d+1,A.x,A.y,A.z),i.setXYZ(d+2,A.x,A.y,A.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Mt.fromBufferAttribute(e,t),Mt.normalize(),e.setXYZ(t,Mt.x,Mt.y,Mt.z)}toNonIndexed(){function e(a,l){const c=a.array,A=a.itemSize,f=a.normalized,d=new c.constructor(l.length*A);let g=0,E=0;for(let p=0,h=l.length;p<h;p++){a.isInterleavedBufferAttribute?g=l[p]*a.data.stride+a.offset:g=l[p]*A;for(let u=0;u<A;u++)d[E++]=c[g++]}return new Tt(d,A,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new an,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let A=0,f=c.length;A<f;A++){const d=c[A],g=e(d,i);l.push(g)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],A=[];for(let f=0,d=c.length;f<d;f++){const g=c[f];A.push(g.toJSON(e.data))}A.length>0&&(r[l]=A,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const A=r[c];this.setAttribute(c,A.clone(t))}const s=e.morphAttributes;for(const c in s){const A=[],f=s[c];for(let d=0,g=f.length;d<g;d++)A.push(f[d].clone(t));this.morphAttributes[c]=A}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,A=o.length;c<A;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Rc=new ut,fi=new Su,Es=new ts,Dc=new V,_s=new V,xs=new V,vs=new V,Ro=new V,Cs=new V,Uc=new V,Is=new V;class Dt extends Ct{constructor(e=new an,t=new qa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Cs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const A=a[l],f=s[l];A!==0&&(Ro.fromBufferAttribute(f,e),o?Cs.addScaledVector(Ro,A):Cs.addScaledVector(Ro.sub(t),A))}t.add(Cs)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Es.copy(i.boundingSphere),Es.applyMatrix4(s),fi.copy(e.ray).recast(e.near),!(Es.containsPoint(fi.origin)===!1&&(fi.intersectSphere(Es,Dc)===null||fi.origin.distanceToSquared(Dc)>(e.far-e.near)**2))&&(Rc.copy(s).invert(),fi.copy(e.ray).applyMatrix4(Rc),!(i.boundingBox!==null&&fi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,A=s.attributes.uv1,f=s.attributes.normal,d=s.groups,g=s.drawRange;if(a!==null)if(Array.isArray(o))for(let E=0,p=d.length;E<p;E++){const h=d[E],u=o[h.materialIndex],v=Math.max(h.start,g.start),C=Math.min(a.count,Math.min(h.start+h.count,g.start+g.count));for(let m=v,S=C;m<S;m+=3){const B=a.getX(m),w=a.getX(m+1),y=a.getX(m+2);r=Ss(this,u,e,i,c,A,f,B,w,y),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=h.materialIndex,t.push(r))}}else{const E=Math.max(0,g.start),p=Math.min(a.count,g.start+g.count);for(let h=E,u=p;h<u;h+=3){const v=a.getX(h),C=a.getX(h+1),m=a.getX(h+2);r=Ss(this,o,e,i,c,A,f,v,C,m),r&&(r.faceIndex=Math.floor(h/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let E=0,p=d.length;E<p;E++){const h=d[E],u=o[h.materialIndex],v=Math.max(h.start,g.start),C=Math.min(l.count,Math.min(h.start+h.count,g.start+g.count));for(let m=v,S=C;m<S;m+=3){const B=m,w=m+1,y=m+2;r=Ss(this,u,e,i,c,A,f,B,w,y),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=h.materialIndex,t.push(r))}}else{const E=Math.max(0,g.start),p=Math.min(l.count,g.start+g.count);for(let h=E,u=p;h<u;h+=3){const v=h,C=h+1,m=h+2;r=Ss(this,o,e,i,c,A,f,v,C,m),r&&(r.faceIndex=Math.floor(h/3),t.push(r))}}}}function Qu(n,e,t,i,r,s,o,a){let l;if(e.side===Jt?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===ii,a),l===null)return null;Is.copy(a),Is.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Is);return c<t.near||c>t.far?null:{distance:c,point:Is.clone(),object:n}}function Ss(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,_s),n.getVertexPosition(l,xs),n.getVertexPosition(c,vs);const A=Qu(n,e,t,i,_s,xs,vs,Uc);if(A){const f=new V;xn.getBarycoord(Uc,_s,xs,vs,f),r&&(A.uv=xn.getInterpolatedAttribute(r,a,l,c,f,new tt)),s&&(A.uv1=xn.getInterpolatedAttribute(s,a,l,c,f,new tt)),o&&(A.normal=xn.getInterpolatedAttribute(o,a,l,c,f,new V),A.normal.dot(i.direction)>0&&A.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new V,materialIndex:0};xn.getNormal(_s,xs,vs,d.normal),A.face=d,A.barycoord=f}return A}class dr extends an{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],A=[],f=[];let d=0,g=0;E("z","y","x",-1,-1,i,t,e,o,s,0),E("z","y","x",1,-1,i,t,-e,o,s,1),E("x","z","y",1,1,e,i,t,r,o,2),E("x","z","y",1,-1,e,i,-t,r,o,3),E("x","y","z",1,-1,e,t,i,r,s,4),E("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(A,3)),this.setAttribute("uv",new Bt(f,2));function E(p,h,u,v,C,m,S,B,w,y,x){const _=m/w,T=S/y,D=m/2,U=S/2,L=B/2,Q=w+1,P=y+1;let J=0,O=0;const z=new V;for(let W=0;W<P;W++){const K=W*T-U;for(let re=0;re<Q;re++){const xe=re*_-D;z[p]=xe*v,z[h]=K*C,z[u]=L,c.push(z.x,z.y,z.z),z[p]=0,z[h]=0,z[u]=B>0?1:-1,A.push(z.x,z.y,z.z),f.push(re/w),f.push(1-W/y),J+=1}}for(let W=0;W<y;W++)for(let K=0;K<w;K++){const re=d+K+Q*W,xe=d+K+Q*(W+1),De=d+(K+1)+Q*(W+1),Ne=d+(K+1)+Q*W;l.push(re,xe,Ne),l.push(xe,De,Ne),O+=6}a.addGroup(g,O,x),g+=O,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ar(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Vt(n){const e={};for(let t=0;t<n.length;t++){const i=Ar(n[t]);for(const r in i)e[r]=i[r]}return e}function Nu(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Wl(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const Ou={clone:Ar,merge:Vt};var Gu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ku=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pn extends ns{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gu,this.fragmentShader=ku,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ar(e.uniforms),this.uniformsGroups=Nu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class ql extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Kn=new V,Lc=new tt,Pc=new tt;class fn extends ql{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(Rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z)}getViewSize(e,t){return this.getViewBounds(e,Lc,Pc),t.subVectors(Pc,Lc)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Rr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const qi=-90,Xi=1;class Hu extends Ct{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new fn(qi,Xi,e,t);r.layers=this.layers,this.add(r);const s=new fn(qi,Xi,e,t);s.layers=this.layers,this.add(s);const o=new fn(qi,Xi,e,t);o.layers=this.layers,this.add(o);const a=new fn(qi,Xi,e,t);a.layers=this.layers,this.add(a);const l=new fn(qi,Xi,e,t);l.layers=this.layers,this.add(l);const c=new fn(qi,Xi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===bn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ws)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,A]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const p=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=p,e.setRenderTarget(i,5,r),e.render(t,A),e.setRenderTarget(f,d,g),e.xr.enabled=E,i.texture.needsPMREMUpdate=!0}}class Xl extends Ut{constructor(e=[],t=Ti,i,r,s,o,a,l,c,A){super(e,t,i,r,s,o,a,l,c,A),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class zu extends si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Xl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new dr(5,5,5),s=new pn({name:"CubemapFromEquirect",uniforms:Ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jt,blending:$n});s.uniforms.tEquirect.value=t;const o=new Dt(r,s),a=t.minFilter;return t.minFilter===Bn&&(t.minFilter=xt),new Hu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class kn extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vu={type:"move"};class Do{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const p of e.hand.values()){const h=t.getJointPose(p,i),u=this._getHandJoint(c,p);h!==null&&(u.matrix.fromArray(h.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=h.radius),u.visible=h!==null}const A=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=A.position.distanceTo(f.position),g=.02,E=.005;c.inputState.pinching&&d>g+E?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=g-E&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vu)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new kn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Wu extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class to extends Ut{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Kt,A=Kt,f,d){super(null,o,a,l,c,A,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wa extends Tt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Yi=new ut,Fc=new ut,Ms=[],Qc=new Ui,qu=new ut,vr=new Dt,Cr=new ts;class Xs extends Dt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,qu)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Yi),Qc.copy(e.boundingBox).applyMatrix4(Yi),this.boundingBox.union(Qc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Yi),Cr.copy(e.boundingSphere).applyMatrix4(Yi),this.boundingSphere.union(Cr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(i),e.ray.intersectsSphere(Cr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Yi),Fc.multiplyMatrices(i,Yi),vr.matrixWorld=Fc,vr.raycast(e,Ms);for(let o=0,a=Ms.length;o<a;o++){const l=Ms[o];l.instanceId=s,l.object=this,t.push(l)}Ms.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new wa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new to(new Float32Array(r*this.count),r,this.count,jn,yt));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Uo=new V,Xu=new V,Yu=new qe;class pi{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Uo.subVectors(i,t).cross(Xu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Uo),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Yu.getNormalMatrix(e),r=this.coplanarPoint(Uo).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ui=new ts,Ju=new tt(.5,.5),ys=new V;class Xa{constructor(e=new pi,t=new pi,i=new pi,r=new pi,s=new pi,o=new pi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=bn,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],A=s[4],f=s[5],d=s[6],g=s[7],E=s[8],p=s[9],h=s[10],u=s[11],v=s[12],C=s[13],m=s[14],S=s[15];if(r[0].setComponents(c-o,g-A,u-E,S-v).normalize(),r[1].setComponents(c+o,g+A,u+E,S+v).normalize(),r[2].setComponents(c+a,g+f,u+p,S+C).normalize(),r[3].setComponents(c-a,g-f,u-p,S-C).normalize(),i)r[4].setComponents(l,d,h,m).normalize(),r[5].setComponents(c-l,g-d,u-h,S-m).normalize();else if(r[4].setComponents(c-l,g-d,u-h,S-m).normalize(),t===bn)r[5].setComponents(c+l,g+d,u+h,S+m).normalize();else if(t===Ws)r[5].setComponents(l,d,h,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(e){ui.center.set(0,0,0);const t=Ju.distanceTo(e.center);return ui.radius=.7071067811865476+t,ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(ys.x=r.normal.x>0?e.max.x:e.min.x,ys.y=r.normal.y>0?e.max.y:e.min.y,ys.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ys)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class no extends Ut{constructor(e,t,i,r,s,o,a,l,c,A,f,d){super(null,o,a,l,c,A,r,s,f,d),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}class Ku extends no{constructor(e,t,i,r,s,o){super(e,t,i,s,o),this.isCompressedArrayTexture=!0,this.image.depth=r,this.wrapR=wn,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ju extends no{constructor(e,t,i){super(void 0,e[0].width,e[0].height,t,i,Ti),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}}class Ya extends Ut{constructor(e,t,i=ri,r,s,o,a=Kt,l=Kt,c,A=Hr,f=1){if(A!==Hr&&A!==zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,r,s,o,a,l,A,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Yl extends Ut{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ja extends an{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const A=[],f=[],d=[],g=[];let E=0;const p=[],h=i/2;let u=0;v(),o===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(A),this.setAttribute("position",new Bt(f,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(g,2));function v(){const m=new V,S=new V;let B=0;const w=(t-e)/i;for(let y=0;y<=s;y++){const x=[],_=y/s,T=_*(t-e)+e;for(let D=0;D<=r;D++){const U=D/r,L=U*l+a,Q=Math.sin(L),P=Math.cos(L);S.x=T*Q,S.y=-_*i+h,S.z=T*P,f.push(S.x,S.y,S.z),m.set(Q,w,P).normalize(),d.push(m.x,m.y,m.z),g.push(U,1-_),x.push(E++)}p.push(x)}for(let y=0;y<r;y++)for(let x=0;x<s;x++){const _=p[x][y],T=p[x+1][y],D=p[x+1][y+1],U=p[x][y+1];(e>0||x!==0)&&(A.push(_,T,U),B+=3),(t>0||x!==s-1)&&(A.push(T,D,U),B+=3)}c.addGroup(u,B,0),u+=B}function C(m){const S=E,B=new tt,w=new V;let y=0;const x=m===!0?e:t,_=m===!0?1:-1;for(let D=1;D<=r;D++)f.push(0,h*_,0),d.push(0,_,0),g.push(.5,.5),E++;const T=E;for(let D=0;D<=r;D++){const L=D/r*l+a,Q=Math.cos(L),P=Math.sin(L);w.x=x*P,w.y=h*_,w.z=x*Q,f.push(w.x,w.y,w.z),d.push(0,_,0),B.x=Q*.5+.5,B.y=P*.5*_+.5,g.push(B.x,B.y),E++}for(let D=0;D<r;D++){const U=S+D,L=T+D;m===!0?A.push(L,L+1,U):A.push(L+1,L,U),y+=3}c.addGroup(u,y,m===!0?1:2),u+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ja(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class is extends an{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,A=l+1,f=e/a,d=t/l,g=[],E=[],p=[],h=[];for(let u=0;u<A;u++){const v=u*d-o;for(let C=0;C<c;C++){const m=C*f-s;E.push(m,-v,0),p.push(0,0,1),h.push(C/a),h.push(1-u/l)}}for(let u=0;u<l;u++)for(let v=0;v<a;v++){const C=v+c*u,m=v+c*(u+1),S=v+1+c*(u+1),B=v+1+c*u;g.push(C,m,B),g.push(m,S,B)}this.setIndex(g),this.setAttribute("position",new Bt(E,3)),this.setAttribute("normal",new Bt(p,3)),this.setAttribute("uv",new Bt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new is(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ka extends an{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const A=[],f=new V,d=new V,g=[],E=[],p=[],h=[];for(let u=0;u<=i;u++){const v=[],C=u/i;let m=0;u===0&&o===0?m=.5/t:u===i&&l===Math.PI&&(m=-.5/t);for(let S=0;S<=t;S++){const B=S/t;f.x=-e*Math.cos(r+B*s)*Math.sin(o+C*a),f.y=e*Math.cos(o+C*a),f.z=e*Math.sin(r+B*s)*Math.sin(o+C*a),E.push(f.x,f.y,f.z),d.copy(f).normalize(),p.push(d.x,d.y,d.z),h.push(B+m,1-C),v.push(c++)}A.push(v)}for(let u=0;u<i;u++)for(let v=0;v<t;v++){const C=A[u][v+1],m=A[u][v],S=A[u+1][v],B=A[u+1][v+1];(u!==0||o>0)&&g.push(C,m,B),(u!==i-1||l<Math.PI)&&g.push(m,S,B)}this.setIndex(g),this.setAttribute("position",new Bt(E,3)),this.setAttribute("normal",new Bt(p,3)),this.setAttribute("uv",new Bt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ka(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Jl extends ns{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pl,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Zu extends ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class $u extends ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Nc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class eh{constructor(e,t,i){const r=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(A){a++,s===!1&&r.onStart!==void 0&&r.onStart(A,o,a),s=!0},this.itemEnd=function(A){o++,r.onProgress!==void 0&&r.onProgress(A,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(A){r.onError!==void 0&&r.onError(A)},this.resolveURL=function(A){return l?l(A):A},this.setURLModifier=function(A){return l=A,this},this.addHandler=function(A,f){return c.push(A,f),this},this.removeHandler=function(A){const f=c.indexOf(A);return f!==-1&&c.splice(f,2),this},this.getHandler=function(A){for(let f=0,d=c.length;f<d;f+=2){const g=c[f],E=c[f+1];if(g.global&&(g.lastIndex=0),g.test(A))return E}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const th=new eh;class io{constructor(e){this.manager=e!==void 0?e:th,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}io.DEFAULT_MATERIAL_NAME="__DEFAULT";const Qn={};class nh extends Error{constructor(e,t){super(e),this.response=t}}class Ds extends io{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Nc.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Qn[e]!==void 0){Qn[e].push({onLoad:t,onProgress:i,onError:r});return}Qn[e]=[],Qn[e].push({onLoad:t,onProgress:i,onError:r});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const A=Qn[e],f=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),g=d?parseInt(d):0,E=g!==0;let p=0;const h=new ReadableStream({start(u){v();function v(){f.read().then(({done:C,value:m})=>{if(C)u.close();else{p+=m.byteLength;const S=new ProgressEvent("progress",{lengthComputable:E,loaded:p,total:g});for(let B=0,w=A.length;B<w;B++){const y=A[B];y.onProgress&&y.onProgress(S)}u.enqueue(m),v()}},C=>{u.error(C)})}}});return new Response(h)}else throw new nh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(A=>new DOMParser().parseFromString(A,a));case"json":return c.json();default:if(a==="")return c.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),d=f&&f[1]?f[1].toLowerCase():void 0,g=new TextDecoder(d);return c.arrayBuffer().then(E=>g.decode(E))}}}).then(c=>{Nc.add(`file:${e}`,c);const A=Qn[e];delete Qn[e];for(let f=0,d=A.length;f<d;f++){const g=A[f];g.onLoad&&g.onLoad(c)}}).catch(c=>{const A=Qn[e];if(A===void 0)throw this.manager.itemError(e),c;delete Qn[e];for(let f=0,d=A.length;f<d;f++){const g=A[f];g.onError&&g.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class ih extends io{constructor(e){super(e)}load(e,t,i,r){const s=this,o=new to,a=new Ds(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(e,function(l){let c;try{c=s.parse(l)}catch(A){if(r!==void 0)r(A);else{console.error(A);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:wn,o.wrapT=c.wrapT!==void 0?c.wrapT:wn,o.magFilter=c.magFilter!==void 0?c.magFilter:xt,o.minFilter=c.minFilter!==void 0?c.minFilter:xt,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=Bn),c.mipmapCount===1&&(o.minFilter=xt),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,t&&t(o,c)},i,r),o}}class Kl extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class rh extends Kl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Lo=new ut,Oc=new V,Gc=new V;class sh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=Ye,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xa,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Oc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Oc),Gc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gc),t.updateMatrixWorld(),Lo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lo,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Lo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class ja extends ql{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,A=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=A*this.view.offsetY,l=a-A*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class oh extends sh{constructor(){super(new ja(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ah extends Kl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new oh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ch extends an{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class lh extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function kc(n,e,t,i){const r=Ah(i);switch(t){case Ll:return n*e;case jn:return n*e/r.components*r.byteLength;case ka:return n*e/r.components*r.byteLength;case Ii:return n*e*2/r.components*r.byteLength;case Ha:return n*e*2/r.components*r.byteLength;case kr:return n*e*3/r.components*r.byteLength;case wt:return n*e*4/r.components*r.byteLength;case za:return n*e*4/r.components*r.byteLength;case nr:case wi:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ir:case Tr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ha:case Vr:return Math.max(n,16)*Math.max(e,8)/4;case Qs:case cr:return Math.max(n,8)*Math.max(e,8)/2;case Ns:case Wr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bi:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case da:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case pa:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ga:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case rr:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ma:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ea:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case _a:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case xa:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case va:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ca:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ia:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Sa:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ma:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case lr:case ya:case Os:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Gs:case ks:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Hs:case zs:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ah(n){switch(n){case Ye:case Dl:return{byteLength:1,components:1};case Or:case Ul:case Rt:return{byteLength:2,components:1};case Oa:case Ga:return{byteLength:2,components:4};case ri:case Na:case yt:return{byteLength:4,components:1};case $s:case eo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qa);function jl(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function fh(n){const e=new WeakMap;function t(a,l){const c=a.array,A=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,A),a.onUploadCallback();let g;if(c instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=n.SHORT;else if(c instanceof Uint32Array)g=n.UNSIGNED_INT;else if(c instanceof Int32Array)g=n.INT;else if(c instanceof Int8Array)g=n.BYTE;else if(c instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const A=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,A);else{f.sort((g,E)=>g.start-E.start);let d=0;for(let g=1;g<f.length;g++){const E=f[d],p=f[g];p.start<=E.start+E.count+1?E.count=Math.max(E.count,p.start+p.count-E.start):(++d,f[d]=p)}f.length=d+1;for(let g=0,E=f.length;g<E;g++){const p=f[g];n.bufferSubData(c,p.start*A.BYTES_PER_ELEMENT,A,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const A=e.get(a);(!A||A.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var uh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hh=`#ifdef USE_ALPHAHASH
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
#endif`,dh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ph=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Eh=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,_h=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xh=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,vh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ch=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ih=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mh=`#ifdef USE_IRIDESCENCE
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
#endif`,yh=`#ifdef USE_BUMPMAP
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
#endif`,wh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Th=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Uh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lh=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ph=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Fh=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Qh=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Nh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Oh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hh="gl_FragColor = linearToOutputTexel( gl_FragColor );",zh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Wh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qh=`#ifdef USE_ENVMAP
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
#endif`,Xh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Jh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$h=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ed=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,td=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,id=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,rd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,sd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ad=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ld=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Ad=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,fd=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ud=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,hd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,md=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ed=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_d=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vd=`#if defined( USE_POINTS_UV )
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
#endif`,Cd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Id=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Md=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wd=`#ifdef USE_MORPHTARGETS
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
#endif`,Bd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Td=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Rd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ud=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ld=`#ifdef USE_NORMALMAP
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
#endif`,Pd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Od=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,kd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Yd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Jd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Kd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,jd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zd=`#ifdef USE_SKINNING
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
#endif`,$d=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ep=`#ifdef USE_SKINNING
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
#endif`,tp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sp=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,op=`#ifdef USE_TRANSMISSION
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ap=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,up=`uniform sampler2D t2D;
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
}`,hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`#include <common>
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
}`,Ep=`#if DEPTH_PACKING == 3200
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
}`,_p=`#define DISTANCE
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
}`,xp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ip=`uniform float scale;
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
}`,Sp=`uniform vec3 diffuse;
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
}`,Mp=`#include <common>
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
}`,yp=`uniform vec3 diffuse;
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
}`,wp=`#define LAMBERT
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
}`,Bp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,bp=`#define MATCAP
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
}`,Tp=`#define MATCAP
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
}`,Rp=`#define NORMAL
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
}`,Dp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Up=`#define PHONG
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
}`,Lp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Pp=`#define STANDARD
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
}`,Fp=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Qp=`#define TOON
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
}`,Np=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Op=`uniform float size;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,kp=`#include <common>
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
}`,Hp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,zp=`uniform float rotation;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:uh,alphahash_pars_fragment:hh,alphamap_fragment:dh,alphamap_pars_fragment:ph,alphatest_fragment:gh,alphatest_pars_fragment:mh,aomap_fragment:Eh,aomap_pars_fragment:_h,batching_pars_vertex:xh,batching_vertex:vh,begin_vertex:Ch,beginnormal_vertex:Ih,bsdfs:Sh,iridescence_fragment:Mh,bumpmap_pars_fragment:yh,clipping_planes_fragment:wh,clipping_planes_pars_fragment:Bh,clipping_planes_pars_vertex:bh,clipping_planes_vertex:Th,color_fragment:Rh,color_pars_fragment:Dh,color_pars_vertex:Uh,color_vertex:Lh,common:Ph,cube_uv_reflection_fragment:Fh,defaultnormal_vertex:Qh,displacementmap_pars_vertex:Nh,displacementmap_vertex:Oh,emissivemap_fragment:Gh,emissivemap_pars_fragment:kh,colorspace_fragment:Hh,colorspace_pars_fragment:zh,envmap_fragment:Vh,envmap_common_pars_fragment:Wh,envmap_pars_fragment:qh,envmap_pars_vertex:Xh,envmap_physical_pars_fragment:rd,envmap_vertex:Yh,fog_vertex:Jh,fog_pars_vertex:Kh,fog_fragment:jh,fog_pars_fragment:Zh,gradientmap_pars_fragment:$h,lightmap_pars_fragment:ed,lights_lambert_fragment:td,lights_lambert_pars_fragment:nd,lights_pars_begin:id,lights_toon_fragment:sd,lights_toon_pars_fragment:od,lights_phong_fragment:ad,lights_phong_pars_fragment:cd,lights_physical_fragment:ld,lights_physical_pars_fragment:Ad,lights_fragment_begin:fd,lights_fragment_maps:ud,lights_fragment_end:hd,logdepthbuf_fragment:dd,logdepthbuf_pars_fragment:pd,logdepthbuf_pars_vertex:gd,logdepthbuf_vertex:md,map_fragment:Ed,map_pars_fragment:_d,map_particle_fragment:xd,map_particle_pars_fragment:vd,metalnessmap_fragment:Cd,metalnessmap_pars_fragment:Id,morphinstance_vertex:Sd,morphcolor_vertex:Md,morphnormal_vertex:yd,morphtarget_pars_vertex:wd,morphtarget_vertex:Bd,normal_fragment_begin:bd,normal_fragment_maps:Td,normal_pars_fragment:Rd,normal_pars_vertex:Dd,normal_vertex:Ud,normalmap_pars_fragment:Ld,clearcoat_normal_fragment_begin:Pd,clearcoat_normal_fragment_maps:Fd,clearcoat_pars_fragment:Qd,iridescence_pars_fragment:Nd,opaque_fragment:Od,packing:Gd,premultiplied_alpha_fragment:kd,project_vertex:Hd,dithering_fragment:zd,dithering_pars_fragment:Vd,roughnessmap_fragment:Wd,roughnessmap_pars_fragment:qd,shadowmap_pars_fragment:Xd,shadowmap_pars_vertex:Yd,shadowmap_vertex:Jd,shadowmask_pars_fragment:Kd,skinbase_vertex:jd,skinning_pars_vertex:Zd,skinning_vertex:$d,skinnormal_vertex:ep,specularmap_fragment:tp,specularmap_pars_fragment:np,tonemapping_fragment:ip,tonemapping_pars_fragment:rp,transmission_fragment:sp,transmission_pars_fragment:op,uv_pars_fragment:ap,uv_pars_vertex:cp,uv_vertex:lp,worldpos_vertex:Ap,background_vert:fp,background_frag:up,backgroundCube_vert:hp,backgroundCube_frag:dp,cube_vert:pp,cube_frag:gp,depth_vert:mp,depth_frag:Ep,distanceRGBA_vert:_p,distanceRGBA_frag:xp,equirect_vert:vp,equirect_frag:Cp,linedashed_vert:Ip,linedashed_frag:Sp,meshbasic_vert:Mp,meshbasic_frag:yp,meshlambert_vert:wp,meshlambert_frag:Bp,meshmatcap_vert:bp,meshmatcap_frag:Tp,meshnormal_vert:Rp,meshnormal_frag:Dp,meshphong_vert:Up,meshphong_frag:Lp,meshphysical_vert:Pp,meshphysical_frag:Fp,meshtoon_vert:Qp,meshtoon_frag:Np,points_vert:Op,points_frag:Gp,shadow_vert:kp,shadow_frag:Hp,sprite_vert:zp,sprite_frag:Vp},he={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Mn={basic:{uniforms:Vt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Vt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new et(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Vt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Vt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Vt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new et(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Vt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Vt([he.points,he.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Vt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Vt([he.common,he.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Vt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Vt([he.sprite,he.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:Vt([he.common,he.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:Vt([he.lights,he.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Mn.physical={uniforms:Vt([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const ws={r:0,b:0,g:0},hi=new Tn,Wp=new ut;function qp(n,e,t,i,r,s,o){const a=new et(0);let l=s===!0?0:1,c,A,f=null,d=0,g=null;function E(C){let m=C.isScene===!0?C.background:null;return m&&m.isTexture&&(m=(C.backgroundBlurriness>0?t:e).get(m)),m}function p(C){let m=!1;const S=E(C);S===null?u(a,l):S&&S.isColor&&(u(S,1),m=!0);const B=n.xr.getEnvironmentBlendMode();B==="additive"?i.buffers.color.setClear(0,0,0,1,o):B==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||m)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function h(C,m){const S=E(m);S&&(S.isCubeTexture||S.mapping===Zs)?(A===void 0&&(A=new Dt(new dr(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Ar(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),A.geometry.deleteAttribute("uv"),A.onBeforeRender=function(B,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(A.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(A)),hi.copy(m.backgroundRotation),hi.x*=-1,hi.y*=-1,hi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),A.material.uniforms.envMap.value=S,A.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,A.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,A.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,A.material.uniforms.backgroundRotation.value.setFromMatrix4(Wp.makeRotationFromEuler(hi)),A.material.toneMapped=nt.getTransfer(S.colorSpace)!==at,(f!==S||d!==S.version||g!==n.toneMapping)&&(A.material.needsUpdate=!0,f=S,d=S.version,g=n.toneMapping),A.layers.enableAll(),C.unshift(A,A.geometry,A.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Dt(new is(2,2),new pn({name:"BackgroundMaterial",uniforms:Ar(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=nt.getTransfer(S.colorSpace)!==at,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||d!==S.version||g!==n.toneMapping)&&(c.material.needsUpdate=!0,f=S,d=S.version,g=n.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function u(C,m){C.getRGB(ws,Wl(n)),i.buffers.color.setClear(ws.r,ws.g,ws.b,m,o)}function v(){A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(C,m=1){a.set(C),l=m,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,u(a,l)},render:p,addToRenderList:h,dispose:v}}function Xp(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(_,T,D,U,L){let Q=!1;const P=f(U,D,T);s!==P&&(s=P,c(s.object)),Q=g(_,U,D,L),Q&&E(_,U,D,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,m(_,T,D,U),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function A(_){return n.deleteVertexArray(_)}function f(_,T,D){const U=D.wireframe===!0;let L=i[_.id];L===void 0&&(L={},i[_.id]=L);let Q=L[T.id];Q===void 0&&(Q={},L[T.id]=Q);let P=Q[U];return P===void 0&&(P=d(l()),Q[U]=P),P}function d(_){const T=[],D=[],U=[];for(let L=0;L<t;L++)T[L]=0,D[L]=0,U[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:D,attributeDivisors:U,object:_,attributes:{},index:null}}function g(_,T,D,U){const L=s.attributes,Q=T.attributes;let P=0;const J=D.getAttributes();for(const O in J)if(J[O].location>=0){const W=L[O];let K=Q[O];if(K===void 0&&(O==="instanceMatrix"&&_.instanceMatrix&&(K=_.instanceMatrix),O==="instanceColor"&&_.instanceColor&&(K=_.instanceColor)),W===void 0||W.attribute!==K||K&&W.data!==K.data)return!0;P++}return s.attributesNum!==P||s.index!==U}function E(_,T,D,U){const L={},Q=T.attributes;let P=0;const J=D.getAttributes();for(const O in J)if(J[O].location>=0){let W=Q[O];W===void 0&&(O==="instanceMatrix"&&_.instanceMatrix&&(W=_.instanceMatrix),O==="instanceColor"&&_.instanceColor&&(W=_.instanceColor));const K={};K.attribute=W,W&&W.data&&(K.data=W.data),L[O]=K,P++}s.attributes=L,s.attributesNum=P,s.index=U}function p(){const _=s.newAttributes;for(let T=0,D=_.length;T<D;T++)_[T]=0}function h(_){u(_,0)}function u(_,T){const D=s.newAttributes,U=s.enabledAttributes,L=s.attributeDivisors;D[_]=1,U[_]===0&&(n.enableVertexAttribArray(_),U[_]=1),L[_]!==T&&(n.vertexAttribDivisor(_,T),L[_]=T)}function v(){const _=s.newAttributes,T=s.enabledAttributes;for(let D=0,U=T.length;D<U;D++)T[D]!==_[D]&&(n.disableVertexAttribArray(D),T[D]=0)}function C(_,T,D,U,L,Q,P){P===!0?n.vertexAttribIPointer(_,T,D,L,Q):n.vertexAttribPointer(_,T,D,U,L,Q)}function m(_,T,D,U){p();const L=U.attributes,Q=D.getAttributes(),P=T.defaultAttributeValues;for(const J in Q){const O=Q[J];if(O.location>=0){let z=L[J];if(z===void 0&&(J==="instanceMatrix"&&_.instanceMatrix&&(z=_.instanceMatrix),J==="instanceColor"&&_.instanceColor&&(z=_.instanceColor)),z!==void 0){const W=z.normalized,K=z.itemSize,re=e.get(z);if(re===void 0)continue;const xe=re.buffer,De=re.type,Ne=re.bytesPerElement,j=De===n.INT||De===n.UNSIGNED_INT||z.gpuType===Na;if(z.isInterleavedBufferAttribute){const $=z.data,le=$.stride,Se=z.offset;if($.isInstancedInterleavedBuffer){for(let Ee=0;Ee<O.locationSize;Ee++)u(O.location+Ee,$.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Ee=0;Ee<O.locationSize;Ee++)h(O.location+Ee);n.bindBuffer(n.ARRAY_BUFFER,xe);for(let Ee=0;Ee<O.locationSize;Ee++)C(O.location+Ee,K/O.locationSize,De,W,le*Ne,(Se+K/O.locationSize*Ee)*Ne,j)}else{if(z.isInstancedBufferAttribute){for(let $=0;$<O.locationSize;$++)u(O.location+$,z.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let $=0;$<O.locationSize;$++)h(O.location+$);n.bindBuffer(n.ARRAY_BUFFER,xe);for(let $=0;$<O.locationSize;$++)C(O.location+$,K/O.locationSize,De,W,K*Ne,K/O.locationSize*$*Ne,j)}}else if(P!==void 0){const W=P[J];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(O.location,W);break;case 3:n.vertexAttrib3fv(O.location,W);break;case 4:n.vertexAttrib4fv(O.location,W);break;default:n.vertexAttrib1fv(O.location,W)}}}}v()}function S(){y();for(const _ in i){const T=i[_];for(const D in T){const U=T[D];for(const L in U)A(U[L].object),delete U[L];delete T[D]}delete i[_]}}function B(_){if(i[_.id]===void 0)return;const T=i[_.id];for(const D in T){const U=T[D];for(const L in U)A(U[L].object),delete U[L];delete T[D]}delete i[_.id]}function w(_){for(const T in i){const D=i[T];if(D[_.id]===void 0)continue;const U=D[_.id];for(const L in U)A(U[L].object),delete U[L];delete D[_.id]}}function y(){x(),o=!0,s!==r&&(s=r,c(s.object))}function x(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:y,resetDefaultState:x,dispose:S,releaseStatesOfGeometry:B,releaseStatesOfProgram:w,initAttributes:p,enableAttribute:h,disableUnusedAttributes:v}}function Yp(n,e,t){let i;function r(c){i=c}function s(c,A){n.drawArrays(i,c,A),t.update(A,i,1)}function o(c,A,f){f!==0&&(n.drawArraysInstanced(i,c,A,f),t.update(A,i,f))}function a(c,A,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,A,0,f);let g=0;for(let E=0;E<f;E++)g+=A[E];t.update(g,i,1)}function l(c,A,f,d){if(f===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let E=0;E<c.length;E++)o(c[E],A[E],d[E]);else{g.multiDrawArraysInstancedWEBGL(i,c,0,A,0,d,0,f);let E=0;for(let p=0;p<f;p++)E+=A[p]*d[p];t.update(E,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Jp(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==wt&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const y=w===Rt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Ye&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==yt&&!y)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const A=l(c);A!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",A,"instead."),c=A);const f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),E=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),h=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),m=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=E>0,B=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:E,maxTextureSize:p,maxCubemapSize:h,maxAttributes:u,maxVertexUniforms:v,maxVaryings:C,maxFragmentUniforms:m,vertexTextures:S,maxSamples:B}}function Kp(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new pi,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const g=f.length!==0||d||i!==0||r;return r=d,i=f.length,g},this.beginShadows=function(){s=!0,A(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=A(f,d,0)},this.setState=function(f,d,g){const E=f.clippingPlanes,p=f.clipIntersection,h=f.clipShadows,u=n.get(f);if(!r||E===null||E.length===0||s&&!h)s?A(null):c();else{const v=s?0:i,C=v*4;let m=u.clippingState||null;l.value=m,m=A(E,d,C,g);for(let S=0;S!==C;++S)m[S]=t[S];u.clippingState=m,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function A(f,d,g,E){const p=f!==null?f.length:0;let h=null;if(p!==0){if(h=l.value,E!==!0||h===null){const u=g+p*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(h===null||h.length<u)&&(h=new Float32Array(u));for(let C=0,m=g;C!==p;++C,m+=4)o.copy(f[C]).applyMatrix4(v,a),o.normal.toArray(h,m),h[m+3]=o.constant}l.value=h,l.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,h}}function jp(n){let e=new WeakMap;function t(o,a){return a===Fs?o.mapping=Ti:a===Aa&&(o.mapping=ar),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Fs||a===Aa)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new zu(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const $i=4,Hc=[.125,.215,.35,.446,.526,.582],xi=20,Po=new ja,zc=new et;let Fo=null,Qo=0,No=0,Oo=!1;const gi=(1+Math.sqrt(5))/2,Ji=1/gi,Vc=[new V(-gi,Ji,0),new V(gi,Ji,0),new V(-Ji,0,gi),new V(Ji,0,gi),new V(0,gi,-Ji),new V(0,gi,Ji),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Zp=new V;class Ba{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=Zp}=s;Fo=this._renderer.getRenderTarget(),Qo=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),Oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fo,Qo,No),this._renderer.xr.enabled=Oo,e.scissorTest=!1,Bs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ti||e.mapping===ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fo=this._renderer.getRenderTarget(),Qo=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),Oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:xt,minFilter:xt,generateMipmaps:!1,type:Rt,format:wt,colorSpace:Vn,depthBuffer:!1},r=Wc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wc(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$p(s)),this._blurMaterial=eg(s,e,t)}return r}_compileMaterial(e){const t=new Dt(this._lodPlanes[0],e);this._renderer.compile(t,Po)}_sceneToCubeUV(e,t,i,r,s){const l=new fn(90,1,t,i),c=[1,-1,1,1,1,1],A=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,g=f.toneMapping;f.getClearColor(zc),f.toneMapping=ei,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const p=new qa({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),h=new Dt(new dr,p);let u=!1;const v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,u=!0):(p.color.copy(zc),u=!0);for(let C=0;C<6;C++){const m=C%3;m===0?(l.up.set(0,c[C],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+A[C],s.y,s.z)):m===1?(l.up.set(0,0,c[C]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+A[C],s.z)):(l.up.set(0,c[C],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+A[C]));const S=this._cubeSize;Bs(r,m*S,C>2?S:0,S,S),f.setRenderTarget(r),u&&f.render(h,l),f.render(e,l)}h.geometry.dispose(),h.material.dispose(),f.toneMapping=g,f.autoClear=d,e.background=v}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Ti||e.mapping===ar;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qc());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Dt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Bs(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Po)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Vc[(r-s-1)%Vc.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const A=3,f=new Dt(this._lodPlanes[r],c),d=c.uniforms,g=this._sizeLods[i]-1,E=isFinite(s)?Math.PI/(2*g):2*Math.PI/(2*xi-1),p=s/E,h=isFinite(s)?1+Math.floor(A*p):xi;h>xi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${xi}`);const u=[];let v=0;for(let w=0;w<xi;++w){const y=w/p,x=Math.exp(-y*y/2);u.push(x),w===0?v+=x:w<h&&(v+=2*x)}for(let w=0;w<u.length;w++)u[w]=u[w]/v;d.envMap.value=e.texture,d.samples.value=h,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:C}=this;d.dTheta.value=E,d.mipInt.value=C-i;const m=this._sizeLods[r],S=3*m*(r>C-$i?r-C+$i:0),B=4*(this._cubeSize-m);Bs(t,S,B,3*m,2*m),l.setRenderTarget(t),l.render(f,Po)}}function $p(n){const e=[],t=[],i=[];let r=n;const s=n-$i+1+Hc.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-$i?l=Hc[o-n+$i-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),A=-c,f=1+c,d=[A,A,f,A,f,f,A,A,f,f,A,f],g=6,E=6,p=3,h=2,u=1,v=new Float32Array(p*E*g),C=new Float32Array(h*E*g),m=new Float32Array(u*E*g);for(let B=0;B<g;B++){const w=B%3*2/3-1,y=B>2?0:-1,x=[w,y,0,w+2/3,y,0,w+2/3,y+1,0,w,y,0,w+2/3,y+1,0,w,y+1,0];v.set(x,p*E*B),C.set(d,h*E*B);const _=[B,B,B,B,B,B];m.set(_,u*E*B)}const S=new an;S.setAttribute("position",new Tt(v,p)),S.setAttribute("uv",new Tt(C,h)),S.setAttribute("faceIndex",new Tt(m,u)),e.push(S),r>$i&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Wc(n,e,t){const i=new si(n,e,t);return i.texture.mapping=Zs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Bs(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function eg(n,e,t){const i=new Float32Array(xi),r=new V(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Za(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function qc(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Za(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Xc(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Za(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Za(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function tg(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Fs||l===Aa,A=l===Ti||l===ar;if(c||A){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ba(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const g=a.image;return c&&g&&g.height>0||A&&g&&r(g)?(t===null&&(t=new Ba(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let A=0;A<c;A++)a[A]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function ng(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Yr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function ig(n,e,t,i){const r={},s=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const E in d.attributes)e.remove(d.attributes[E]);d.removeEventListener("dispose",o),delete r[d.id];const g=s.get(d);g&&(e.remove(g),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const g in d)e.update(d[g],n.ARRAY_BUFFER)}function c(f){const d=[],g=f.index,E=f.attributes.position;let p=0;if(g!==null){const v=g.array;p=g.version;for(let C=0,m=v.length;C<m;C+=3){const S=v[C+0],B=v[C+1],w=v[C+2];d.push(S,B,B,w,w,S)}}else if(E!==void 0){const v=E.array;p=E.version;for(let C=0,m=v.length/3-1;C<m;C+=3){const S=C+0,B=C+1,w=C+2;d.push(S,B,B,w,w,S)}}else return;const h=new(Nl(d)?Vl:zl)(d,1);h.version=p;const u=s.get(f);u&&e.remove(u),s.set(f,h)}function A(f){const d=s.get(f);if(d){const g=f.index;g!==null&&d.version<g.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:A}}function rg(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,g){n.drawElements(i,g,s,d*o),t.update(g,i,1)}function c(d,g,E){E!==0&&(n.drawElementsInstanced(i,g,s,d*o,E),t.update(g,i,E))}function A(d,g,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,s,d,0,E);let h=0;for(let u=0;u<E;u++)h+=g[u];t.update(h,i,1)}function f(d,g,E,p){if(E===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let u=0;u<d.length;u++)c(d[u]/o,g[u],p[u]);else{h.multiDrawElementsInstancedWEBGL(i,g,0,s,d,0,p,0,E);let u=0;for(let v=0;v<E;v++)u+=g[v]*p[v];t.update(u,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=A,this.renderMultiDrawInstances=f}function sg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function og(n,e,t){const i=new WeakMap,r=new ft;function s(o,a,l){const c=o.morphTargetInfluences,A=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=A!==void 0?A.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let x=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,E=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let C=0;g===!0&&(C=1),E===!0&&(C=2),p===!0&&(C=3);let m=a.attributes.position.count*C,S=1;m>e.maxTextureSize&&(S=Math.ceil(m/e.maxTextureSize),m=e.maxTextureSize);const B=new Float32Array(m*S*4*f),w=new Ol(B,m,S,f);w.type=yt,w.needsUpdate=!0;const y=C*4;for(let _=0;_<f;_++){const T=h[_],D=u[_],U=v[_],L=m*S*4*_;for(let Q=0;Q<T.count;Q++){const P=Q*y;g===!0&&(r.fromBufferAttribute(T,Q),B[L+P+0]=r.x,B[L+P+1]=r.y,B[L+P+2]=r.z,B[L+P+3]=0),E===!0&&(r.fromBufferAttribute(D,Q),B[L+P+4]=r.x,B[L+P+5]=r.y,B[L+P+6]=r.z,B[L+P+7]=0),p===!0&&(r.fromBufferAttribute(U,Q),B[L+P+8]=r.x,B[L+P+9]=r.y,B[L+P+10]=r.z,B[L+P+11]=U.itemSize===4?r.w:1)}}d={count:f,texture:w,size:new tt(m,S)},i.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const E=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",E),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function ag(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,A=l.geometry,f=e.get(l,A);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const Zl=new Ut,Yc=new Ya(1,1),$l=new Ol,eA=new Gl,tA=new Xl,Jc=[],Kc=[],jc=new Float32Array(16),Zc=new Float32Array(9),$c=new Float32Array(4);function pr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Jc[r];if(s===void 0&&(s=new Float32Array(r),Jc[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function It(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function St(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ro(n,e){let t=Kc[e];t===void 0&&(t=new Int32Array(e),Kc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function cg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function lg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2fv(this.addr,e),St(t,e)}}function Ag(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;n.uniform3fv(this.addr,e),St(t,e)}}function fg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4fv(this.addr,e),St(t,e)}}function ug(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),St(t,e)}else{if(It(t,i))return;$c.set(i),n.uniformMatrix2fv(this.addr,!1,$c),St(t,i)}}function hg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),St(t,e)}else{if(It(t,i))return;Zc.set(i),n.uniformMatrix3fv(this.addr,!1,Zc),St(t,i)}}function dg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),St(t,e)}else{if(It(t,i))return;jc.set(i),n.uniformMatrix4fv(this.addr,!1,jc),St(t,i)}}function pg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function gg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2iv(this.addr,e),St(t,e)}}function mg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3iv(this.addr,e),St(t,e)}}function Eg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4iv(this.addr,e),St(t,e)}}function _g(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function xg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2uiv(this.addr,e),St(t,e)}}function vg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3uiv(this.addr,e),St(t,e)}}function Cg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4uiv(this.addr,e),St(t,e)}}function Ig(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Yc.compareFunction=Fl,s=Yc):s=Zl,t.setTexture2D(e||s,r)}function Sg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||eA,r)}function Mg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||tA,r)}function yg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||$l,r)}function wg(n){switch(n){case 5126:return cg;case 35664:return lg;case 35665:return Ag;case 35666:return fg;case 35674:return ug;case 35675:return hg;case 35676:return dg;case 5124:case 35670:return pg;case 35667:case 35671:return gg;case 35668:case 35672:return mg;case 35669:case 35673:return Eg;case 5125:return _g;case 36294:return xg;case 36295:return vg;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return yg}}function Bg(n,e){n.uniform1fv(this.addr,e)}function bg(n,e){const t=pr(e,this.size,2);n.uniform2fv(this.addr,t)}function Tg(n,e){const t=pr(e,this.size,3);n.uniform3fv(this.addr,t)}function Rg(n,e){const t=pr(e,this.size,4);n.uniform4fv(this.addr,t)}function Dg(n,e){const t=pr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ug(n,e){const t=pr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Lg(n,e){const t=pr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Pg(n,e){n.uniform1iv(this.addr,e)}function Fg(n,e){n.uniform2iv(this.addr,e)}function Qg(n,e){n.uniform3iv(this.addr,e)}function Ng(n,e){n.uniform4iv(this.addr,e)}function Og(n,e){n.uniform1uiv(this.addr,e)}function Gg(n,e){n.uniform2uiv(this.addr,e)}function kg(n,e){n.uniform3uiv(this.addr,e)}function Hg(n,e){n.uniform4uiv(this.addr,e)}function zg(n,e,t){const i=this.cache,r=e.length,s=ro(t,r);It(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Zl,s[o])}function Vg(n,e,t){const i=this.cache,r=e.length,s=ro(t,r);It(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||eA,s[o])}function Wg(n,e,t){const i=this.cache,r=e.length,s=ro(t,r);It(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||tA,s[o])}function qg(n,e,t){const i=this.cache,r=e.length,s=ro(t,r);It(i,s)||(n.uniform1iv(this.addr,s),St(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||$l,s[o])}function Xg(n){switch(n){case 5126:return Bg;case 35664:return bg;case 35665:return Tg;case 35666:return Rg;case 35674:return Dg;case 35675:return Ug;case 35676:return Lg;case 5124:case 35670:return Pg;case 35667:case 35671:return Fg;case 35668:case 35672:return Qg;case 35669:case 35673:return Ng;case 5125:return Og;case 36294:return Gg;case 36295:return kg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return qg}}class Yg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=wg(t.type)}}class Jg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xg(t.type)}}class Kg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Go=/(\w+)(\])?(\[|\.)?/g;function el(n,e){n.seq.push(e),n.map[e.id]=e}function jg(n,e,t){const i=n.name,r=i.length;for(Go.lastIndex=0;;){const s=Go.exec(i),o=Go.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){el(t,c===void 0?new Yg(a,n,e):new Jg(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Kg(a),el(t,f)),t=f}}}class Us{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);jg(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function tl(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Zg=37297;let $g=0;function em(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const nl=new qe;function tm(n){nt._getMatrix(nl,nt.workingColorSpace,n);const e=`mat3( ${nl.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case Vs:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function il(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+em(n.getShaderSource(e),a)}else return s}function nm(n,e){const t=tm(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function im(n,e){let t;switch(e){case Nf:t="Linear";break;case Of:t="Reinhard";break;case Gf:t="Cineon";break;case bl:t="ACESFilmic";break;case Hf:t="AgX";break;case zf:t="Neutral";break;case kf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const bs=new V;function rm(){nt.getLuminanceCoefficients(bs);const n=bs.x.toFixed(4),e=bs.y.toFixed(4),t=bs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function om(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function am(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function yr(n){return n!==""}function rl(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sl(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ba(n){return n.replace(cm,Am)}const lm=new Map;function Am(n,e){let t=Xe[e];if(t===void 0){const i=lm.get(e);if(i!==void 0)t=Xe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ba(t)}const fm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ol(n){return n.replace(fm,um)}function um(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function al(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function hm(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===yl?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===wl?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Nn&&(e="SHADOWMAP_TYPE_VSM"),e}function dm(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ti:case ar:e="ENVMAP_TYPE_CUBE";break;case Zs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function pm(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ar:e="ENVMAP_MODE_REFRACTION";break}return e}function gm(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Bl:e="ENVMAP_BLENDING_MULTIPLY";break;case Ff:e="ENVMAP_BLENDING_MIX";break;case Qf:e="ENVMAP_BLENDING_ADD";break}return e}function mm(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Em(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=hm(t),c=dm(t),A=pm(t),f=gm(t),d=mm(t),g=sm(t),E=om(s),p=r.createProgram();let h,u,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(yr).join(`
`),h.length>0&&(h+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(yr).join(`
`),u.length>0&&(u+=`
`)):(h=[al(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+A:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),u=[al(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+A:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?Xe.tonemapping_pars_fragment:"",t.toneMapping!==ei?im("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,nm("linearToOutputTexel",t.outputColorSpace),rm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yr).join(`
`)),o=ba(o),o=rl(o,t),o=sl(o,t),a=ba(a),a=rl(a,t),a=sl(a,t),o=ol(o),a=ol(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,h=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,u=["#define varying in",t.glslVersion===mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const C=v+h+o,m=v+u+a,S=tl(r,r.VERTEX_SHADER,C),B=tl(r,r.FRAGMENT_SHADER,m);r.attachShader(p,S),r.attachShader(p,B),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function w(T){if(n.debug.checkShaderErrors){const D=r.getProgramInfoLog(p)||"",U=r.getShaderInfoLog(S)||"",L=r.getShaderInfoLog(B)||"",Q=D.trim(),P=U.trim(),J=L.trim();let O=!0,z=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,S,B);else{const W=il(r,S,"vertex"),K=il(r,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+Q+`
`+W+`
`+K)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(P===""||J==="")&&(z=!1);z&&(T.diagnostics={runnable:O,programLog:Q,vertexShader:{log:P,prefix:h},fragmentShader:{log:J,prefix:u}})}r.deleteShader(S),r.deleteShader(B),y=new Us(r,p),x=am(r,p)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let x;this.getAttributes=function(){return x===void 0&&w(this),x};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(p,Zg)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$g++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=B,this}let _m=0;class xm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new vm(e),t.set(e,i)),i}}class vm{constructor(e){this.id=_m++,this.code=e,this.usedTimes=0}}function Cm(n,e,t,i,r,s,o){const a=new kl,l=new xm,c=new Set,A=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures;let g=r.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return c.add(x),x===0?"uv":`uv${x}`}function h(x,_,T,D,U){const L=D.fog,Q=U.geometry,P=x.isMeshStandardMaterial?D.environment:null,J=(x.isMeshStandardMaterial?t:e).get(x.envMap||P),O=J&&J.mapping===Zs?J.image.height:null,z=E[x.type];x.precision!==null&&(g=r.getMaxPrecision(x.precision),g!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",g,"instead."));const W=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,K=W!==void 0?W.length:0;let re=0;Q.morphAttributes.position!==void 0&&(re=1),Q.morphAttributes.normal!==void 0&&(re=2),Q.morphAttributes.color!==void 0&&(re=3);let xe,De,Ne,j;if(z){const rt=Mn[z];xe=rt.vertexShader,De=rt.fragmentShader}else xe=x.vertexShader,De=x.fragmentShader,l.update(x),Ne=l.getVertexShaderID(x),j=l.getFragmentShaderID(x);const $=n.getRenderTarget(),le=n.state.buffers.depth.getReversed(),Se=U.isInstancedMesh===!0,Ee=U.isBatchedMesh===!0,ze=!!x.map,lt=!!x.matcap,R=!!J,Le=!!x.aoMap,Oe=!!x.lightMap,k=!!x.bumpMap,ee=!!x.normalMap,Me=!!x.displacementMap,ne=!!x.emissiveMap,me=!!x.metalnessMap,Je=!!x.roughnessMap,$e=x.anisotropy>0,b=x.clearcoat>0,I=x.dispersion>0,H=x.iridescence>0,Y=x.sheen>0,ie=x.transmission>0,Z=$e&&!!x.anisotropyMap,Te=b&&!!x.clearcoatMap,fe=b&&!!x.clearcoatNormalMap,ye=b&&!!x.clearcoatRoughnessMap,we=H&&!!x.iridescenceMap,ae=H&&!!x.iridescenceThicknessMap,ge=Y&&!!x.sheenColorMap,Ge=Y&&!!x.sheenRoughnessMap,Be=!!x.specularMap,de=!!x.specularColorMap,We=!!x.specularIntensityMap,F=ie&&!!x.transmissionMap,ce=ie&&!!x.thicknessMap,ue=!!x.gradientMap,ve=!!x.alphaMap,se=x.alphaTest>0,te=!!x.alphaHash,Ie=!!x.extensions;let Ve=ei;x.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ve=n.toneMapping);const At={shaderID:z,shaderType:x.type,shaderName:x.name,vertexShader:xe,fragmentShader:De,defines:x.defines,customVertexShaderID:Ne,customFragmentShaderID:j,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:g,batching:Ee,batchingColor:Ee&&U._colorsTexture!==null,instancing:Se,instancingColor:Se&&U.instanceColor!==null,instancingMorph:Se&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Vn,alphaToCoverage:!!x.alphaToCoverage,map:ze,matcap:lt,envMap:R,envMapMode:R&&J.mapping,envMapCubeUVHeight:O,aoMap:Le,lightMap:Oe,bumpMap:k,normalMap:ee,displacementMap:d&&Me,emissiveMap:ne,normalMapObjectSpace:ee&&x.normalMapType===qf,normalMapTangentSpace:ee&&x.normalMapType===Pl,metalnessMap:me,roughnessMap:Je,anisotropy:$e,anisotropyMap:Z,clearcoat:b,clearcoatMap:Te,clearcoatNormalMap:fe,clearcoatRoughnessMap:ye,dispersion:I,iridescence:H,iridescenceMap:we,iridescenceThicknessMap:ae,sheen:Y,sheenColorMap:ge,sheenRoughnessMap:Ge,specularMap:Be,specularColorMap:de,specularIntensityMap:We,transmission:ie,transmissionMap:F,thicknessMap:ce,gradientMap:ue,opaque:x.transparent===!1&&x.blending===tr&&x.alphaToCoverage===!1,alphaMap:ve,alphaTest:se,alphaHash:te,combine:x.combine,mapUv:ze&&p(x.map.channel),aoMapUv:Le&&p(x.aoMap.channel),lightMapUv:Oe&&p(x.lightMap.channel),bumpMapUv:k&&p(x.bumpMap.channel),normalMapUv:ee&&p(x.normalMap.channel),displacementMapUv:Me&&p(x.displacementMap.channel),emissiveMapUv:ne&&p(x.emissiveMap.channel),metalnessMapUv:me&&p(x.metalnessMap.channel),roughnessMapUv:Je&&p(x.roughnessMap.channel),anisotropyMapUv:Z&&p(x.anisotropyMap.channel),clearcoatMapUv:Te&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:fe&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(x.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&p(x.sheenRoughnessMap.channel),specularMapUv:Be&&p(x.specularMap.channel),specularColorMapUv:de&&p(x.specularColorMap.channel),specularIntensityMapUv:We&&p(x.specularIntensityMap.channel),transmissionMapUv:F&&p(x.transmissionMap.channel),thicknessMapUv:ce&&p(x.thicknessMap.channel),alphaMapUv:ve&&p(x.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(ee||$e),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!Q.attributes.uv&&(ze||ve),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:le,skinning:U.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:re,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ve,decodeVideoTexture:ze&&x.map.isVideoTexture===!0&&nt.getTransfer(x.map.colorSpace)===at,decodeVideoTextureEmissive:ne&&x.emissiveMap.isVideoTexture===!0&&nt.getTransfer(x.emissiveMap.colorSpace)===at,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_n,flipSided:x.side===Jt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ie&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&x.extensions.multiDraw===!0||Ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return At.vertexUv1s=c.has(1),At.vertexUv2s=c.has(2),At.vertexUv3s=c.has(3),c.clear(),At}function u(x){const _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(const T in x.defines)_.push(T),_.push(x.defines[T]);return x.isRawShaderMaterial===!1&&(v(_,x),C(_,x),_.push(n.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function v(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function C(x,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),x.push(a.mask)}function m(x){const _=E[x.type];let T;if(_){const D=Mn[_];T=Ou.clone(D.uniforms)}else T=x.uniforms;return T}function S(x,_){let T;for(let D=0,U=A.length;D<U;D++){const L=A[D];if(L.cacheKey===_){T=L,++T.usedTimes;break}}return T===void 0&&(T=new Em(n,_,x,s),A.push(T)),T}function B(x){if(--x.usedTimes===0){const _=A.indexOf(x);A[_]=A[A.length-1],A.pop(),x.destroy()}}function w(x){l.remove(x)}function y(){l.dispose()}return{getParameters:h,getProgramCacheKey:u,getUniforms:m,acquireProgram:S,releaseProgram:B,releaseShaderCache:w,programs:A,dispose:y}}function Im(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Sm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function cl(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ll(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,d,g,E,p,h){let u=n[e];return u===void 0?(u={id:f.id,object:f,geometry:d,material:g,groupOrder:E,renderOrder:f.renderOrder,z:p,group:h},n[e]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=g,u.groupOrder=E,u.renderOrder=f.renderOrder,u.z=p,u.group=h),e++,u}function a(f,d,g,E,p,h){const u=o(f,d,g,E,p,h);g.transmission>0?i.push(u):g.transparent===!0?r.push(u):t.push(u)}function l(f,d,g,E,p,h){const u=o(f,d,g,E,p,h);g.transmission>0?i.unshift(u):g.transparent===!0?r.unshift(u):t.unshift(u)}function c(f,d){t.length>1&&t.sort(f||Sm),i.length>1&&i.sort(d||cl),r.length>1&&r.sort(d||cl)}function A(){for(let f=e,d=n.length;f<d;f++){const g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:A,sort:c}}function Mm(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new ll,n.set(i,[o])):r>=s.length?(o=new ll,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function ym(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new et};break;case"SpotLight":t={position:new V,direction:new V,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function wm(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Bm=0;function bm(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Tm(n){const e=new ym,t=wm(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);const r=new V,s=new ut,o=new ut;function a(c){let A=0,f=0,d=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let g=0,E=0,p=0,h=0,u=0,v=0,C=0,m=0,S=0,B=0,w=0;c.sort(bm);for(let x=0,_=c.length;x<_;x++){const T=c[x],D=T.color,U=T.intensity,L=T.distance,Q=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)A+=D.r*U,f+=D.g*U,d+=D.b*U;else if(T.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(T.sh.coefficients[P],U);w++}else if(T.isDirectionalLight){const P=e.get(T);if(P.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const J=T.shadow,O=t.get(T);O.shadowIntensity=J.intensity,O.shadowBias=J.bias,O.shadowNormalBias=J.normalBias,O.shadowRadius=J.radius,O.shadowMapSize=J.mapSize,i.directionalShadow[g]=O,i.directionalShadowMap[g]=Q,i.directionalShadowMatrix[g]=T.shadow.matrix,v++}i.directional[g]=P,g++}else if(T.isSpotLight){const P=e.get(T);P.position.setFromMatrixPosition(T.matrixWorld),P.color.copy(D).multiplyScalar(U),P.distance=L,P.coneCos=Math.cos(T.angle),P.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),P.decay=T.decay,i.spot[p]=P;const J=T.shadow;if(T.map&&(i.spotLightMap[S]=T.map,S++,J.updateMatrices(T),T.castShadow&&B++),i.spotLightMatrix[p]=J.matrix,T.castShadow){const O=t.get(T);O.shadowIntensity=J.intensity,O.shadowBias=J.bias,O.shadowNormalBias=J.normalBias,O.shadowRadius=J.radius,O.shadowMapSize=J.mapSize,i.spotShadow[p]=O,i.spotShadowMap[p]=Q,m++}p++}else if(T.isRectAreaLight){const P=e.get(T);P.color.copy(D).multiplyScalar(U),P.halfWidth.set(T.width*.5,0,0),P.halfHeight.set(0,T.height*.5,0),i.rectArea[h]=P,h++}else if(T.isPointLight){const P=e.get(T);if(P.color.copy(T.color).multiplyScalar(T.intensity),P.distance=T.distance,P.decay=T.decay,T.castShadow){const J=T.shadow,O=t.get(T);O.shadowIntensity=J.intensity,O.shadowBias=J.bias,O.shadowNormalBias=J.normalBias,O.shadowRadius=J.radius,O.shadowMapSize=J.mapSize,O.shadowCameraNear=J.camera.near,O.shadowCameraFar=J.camera.far,i.pointShadow[E]=O,i.pointShadowMap[E]=Q,i.pointShadowMatrix[E]=T.shadow.matrix,C++}i.point[E]=P,E++}else if(T.isHemisphereLight){const P=e.get(T);P.skyColor.copy(T.color).multiplyScalar(U),P.groundColor.copy(T.groundColor).multiplyScalar(U),i.hemi[u]=P,u++}}h>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2)),i.ambient[0]=A,i.ambient[1]=f,i.ambient[2]=d;const y=i.hash;(y.directionalLength!==g||y.pointLength!==E||y.spotLength!==p||y.rectAreaLength!==h||y.hemiLength!==u||y.numDirectionalShadows!==v||y.numPointShadows!==C||y.numSpotShadows!==m||y.numSpotMaps!==S||y.numLightProbes!==w)&&(i.directional.length=g,i.spot.length=p,i.rectArea.length=h,i.point.length=E,i.hemi.length=u,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=C,i.pointShadowMap.length=C,i.spotShadow.length=m,i.spotShadowMap.length=m,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=C,i.spotLightMatrix.length=m+S-B,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=B,i.numLightProbes=w,y.directionalLength=g,y.pointLength=E,y.spotLength=p,y.rectAreaLength=h,y.hemiLength=u,y.numDirectionalShadows=v,y.numPointShadows=C,y.numSpotShadows=m,y.numSpotMaps=S,y.numLightProbes=w,i.version=Bm++)}function l(c,A){let f=0,d=0,g=0,E=0,p=0;const h=A.matrixWorldInverse;for(let u=0,v=c.length;u<v;u++){const C=c[u];if(C.isDirectionalLight){const m=i.directional[f];m.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(h),f++}else if(C.isSpotLight){const m=i.spot[g];m.position.setFromMatrixPosition(C.matrixWorld),m.position.applyMatrix4(h),m.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(h),g++}else if(C.isRectAreaLight){const m=i.rectArea[E];m.position.setFromMatrixPosition(C.matrixWorld),m.position.applyMatrix4(h),o.identity(),s.copy(C.matrixWorld),s.premultiply(h),o.extractRotation(s),m.halfWidth.set(C.width*.5,0,0),m.halfHeight.set(0,C.height*.5,0),m.halfWidth.applyMatrix4(o),m.halfHeight.applyMatrix4(o),E++}else if(C.isPointLight){const m=i.point[d];m.position.setFromMatrixPosition(C.matrixWorld),m.position.applyMatrix4(h),d++}else if(C.isHemisphereLight){const m=i.hemi[p];m.direction.setFromMatrixPosition(C.matrixWorld),m.direction.transformDirection(h),p++}}}return{setup:a,setupView:l,state:i}}function Al(n){const e=new Tm(n),t=[],i=[];function r(A){c.camera=A,t.length=0,i.length=0}function s(A){t.push(A)}function o(A){i.push(A)}function a(){e.setup(t)}function l(A){e.setupView(t,A)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Rm(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Al(n),e.set(r,[a])):s>=o.length?(a=new Al(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Dm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Um=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Lm(n,e,t){let i=new Xa;const r=new tt,s=new tt,o=new ft,a=new Zu({depthPacking:Wf}),l=new $u,c={},A=t.maxTextureSize,f={[ii]:Jt,[Jt]:ii,[_n]:_n},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:Dm,fragmentShader:Um}),g=d.clone();g.defines.HORIZONTAL_PASS=1;const E=new an;E.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const p=new Dt(E,d),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yl;let u=this.type;this.render=function(B,w,y){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||B.length===0)return;const x=n.getRenderTarget(),_=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),D=n.state;D.setBlending($n),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const U=u!==Nn&&this.type===Nn,L=u===Nn&&this.type!==Nn;for(let Q=0,P=B.length;Q<P;Q++){const J=B[Q],O=J.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);const z=O.getFrameExtents();if(r.multiply(z),s.copy(O.mapSize),(r.x>A||r.y>A)&&(r.x>A&&(s.x=Math.floor(A/z.x),r.x=s.x*z.x,O.mapSize.x=s.x),r.y>A&&(s.y=Math.floor(A/z.y),r.y=s.y*z.y,O.mapSize.y=s.y)),O.map===null||U===!0||L===!0){const K=this.type!==Nn?{minFilter:Kt,magFilter:Kt}:{};O.map!==null&&O.map.dispose(),O.map=new si(r.x,r.y,K),O.map.texture.name=J.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();const W=O.getViewportCount();for(let K=0;K<W;K++){const re=O.getViewport(K);o.set(s.x*re.x,s.y*re.y,s.x*re.z,s.y*re.w),D.viewport(o),O.updateMatrices(J,K),i=O.getFrustum(),m(w,y,O.camera,J,this.type)}O.isPointLightShadow!==!0&&this.type===Nn&&v(O,y),O.needsUpdate=!1}u=this.type,h.needsUpdate=!1,n.setRenderTarget(x,_,T)};function v(B,w){const y=e.update(p);d.defines.VSM_SAMPLES!==B.blurSamples&&(d.defines.VSM_SAMPLES=B.blurSamples,g.defines.VSM_SAMPLES=B.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new si(r.x,r.y)),d.uniforms.shadow_pass.value=B.map.texture,d.uniforms.resolution.value=B.mapSize,d.uniforms.radius.value=B.radius,n.setRenderTarget(B.mapPass),n.clear(),n.renderBufferDirect(w,null,y,d,p,null),g.uniforms.shadow_pass.value=B.mapPass.texture,g.uniforms.resolution.value=B.mapSize,g.uniforms.radius.value=B.radius,n.setRenderTarget(B.map),n.clear(),n.renderBufferDirect(w,null,y,g,p,null)}function C(B,w,y,x){let _=null;const T=y.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(T!==void 0)_=T;else if(_=y.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const D=_.uuid,U=w.uuid;let L=c[D];L===void 0&&(L={},c[D]=L);let Q=L[U];Q===void 0&&(Q=_.clone(),L[U]=Q,w.addEventListener("dispose",S)),_=Q}if(_.visible=w.visible,_.wireframe=w.wireframe,x===Nn?_.side=w.shadowSide!==null?w.shadowSide:w.side:_.side=w.shadowSide!==null?w.shadowSide:f[w.side],_.alphaMap=w.alphaMap,_.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,_.map=w.map,_.clipShadows=w.clipShadows,_.clippingPlanes=w.clippingPlanes,_.clipIntersection=w.clipIntersection,_.displacementMap=w.displacementMap,_.displacementScale=w.displacementScale,_.displacementBias=w.displacementBias,_.wireframeLinewidth=w.wireframeLinewidth,_.linewidth=w.linewidth,y.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const D=n.properties.get(_);D.light=y}return _}function m(B,w,y,x,_){if(B.visible===!1)return;if(B.layers.test(w.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&_===Nn)&&(!B.frustumCulled||i.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,B.matrixWorld);const U=e.update(B),L=B.material;if(Array.isArray(L)){const Q=U.groups;for(let P=0,J=Q.length;P<J;P++){const O=Q[P],z=L[O.materialIndex];if(z&&z.visible){const W=C(B,z,x,_);B.onBeforeShadow(n,B,w,y,U,W,O),n.renderBufferDirect(y,null,U,W,B,O),B.onAfterShadow(n,B,w,y,U,W,O)}}}else if(L.visible){const Q=C(B,L,x,_);B.onBeforeShadow(n,B,w,y,U,Q,null),n.renderBufferDirect(y,null,U,Q,B,null),B.onAfterShadow(n,B,w,y,U,Q,null)}}const D=B.children;for(let U=0,L=D.length;U<L;U++)m(D[U],w,y,x,_)}function S(B){B.target.removeEventListener("dispose",S);for(const y in c){const x=c[y],_=B.target.uuid;_ in x&&(x[_].dispose(),delete x[_])}}}const Pm={[ia]:ra,[sa]:ca,[oa]:la,[or]:aa,[ra]:ia,[ca]:sa,[la]:oa,[aa]:or};function Fm(n,e){function t(){let F=!1;const ce=new ft;let ue=null;const ve=new ft(0,0,0,0);return{setMask:function(se){ue!==se&&!F&&(n.colorMask(se,se,se,se),ue=se)},setLocked:function(se){F=se},setClear:function(se,te,Ie,Ve,At){At===!0&&(se*=Ve,te*=Ve,Ie*=Ve),ce.set(se,te,Ie,Ve),ve.equals(ce)===!1&&(n.clearColor(se,te,Ie,Ve),ve.copy(ce))},reset:function(){F=!1,ue=null,ve.set(-1,0,0,0)}}}function i(){let F=!1,ce=!1,ue=null,ve=null,se=null;return{setReversed:function(te){if(ce!==te){const Ie=e.get("EXT_clip_control");te?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),ce=te;const Ve=se;se=null,this.setClear(Ve)}},getReversed:function(){return ce},setTest:function(te){te?$(n.DEPTH_TEST):le(n.DEPTH_TEST)},setMask:function(te){ue!==te&&!F&&(n.depthMask(te),ue=te)},setFunc:function(te){if(ce&&(te=Pm[te]),ve!==te){switch(te){case ia:n.depthFunc(n.NEVER);break;case ra:n.depthFunc(n.ALWAYS);break;case sa:n.depthFunc(n.LESS);break;case or:n.depthFunc(n.LEQUAL);break;case oa:n.depthFunc(n.EQUAL);break;case aa:n.depthFunc(n.GEQUAL);break;case ca:n.depthFunc(n.GREATER);break;case la:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=te}},setLocked:function(te){F=te},setClear:function(te){se!==te&&(ce&&(te=1-te),n.clearDepth(te),se=te)},reset:function(){F=!1,ue=null,ve=null,se=null,ce=!1}}}function r(){let F=!1,ce=null,ue=null,ve=null,se=null,te=null,Ie=null,Ve=null,At=null;return{setTest:function(rt){F||(rt?$(n.STENCIL_TEST):le(n.STENCIL_TEST))},setMask:function(rt){ce!==rt&&!F&&(n.stencilMask(rt),ce=rt)},setFunc:function(rt,Rn,Cn){(ue!==rt||ve!==Rn||se!==Cn)&&(n.stencilFunc(rt,Rn,Cn),ue=rt,ve=Rn,se=Cn)},setOp:function(rt,Rn,Cn){(te!==rt||Ie!==Rn||Ve!==Cn)&&(n.stencilOp(rt,Rn,Cn),te=rt,Ie=Rn,Ve=Cn)},setLocked:function(rt){F=rt},setClear:function(rt){At!==rt&&(n.clearStencil(rt),At=rt)},reset:function(){F=!1,ce=null,ue=null,ve=null,se=null,te=null,Ie=null,Ve=null,At=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let A={},f={},d=new WeakMap,g=[],E=null,p=!1,h=null,u=null,v=null,C=null,m=null,S=null,B=null,w=new et(0,0,0),y=0,x=!1,_=null,T=null,D=null,U=null,L=null;const Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,J=0;const O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(O)[1]),P=J>=1):O.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),P=J>=2);let z=null,W={};const K=n.getParameter(n.SCISSOR_BOX),re=n.getParameter(n.VIEWPORT),xe=new ft().fromArray(K),De=new ft().fromArray(re);function Ne(F,ce,ue,ve){const se=new Uint8Array(4),te=n.createTexture();n.bindTexture(F,te),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<ue;Ie++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ce,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,se):n.texImage2D(ce+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,se);return te}const j={};j[n.TEXTURE_2D]=Ne(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=Ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=Ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=Ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(n.DEPTH_TEST),o.setFunc(or),k(!1),ee(fc),$(n.CULL_FACE),Le($n);function $(F){A[F]!==!0&&(n.enable(F),A[F]=!0)}function le(F){A[F]!==!1&&(n.disable(F),A[F]=!1)}function Se(F,ce){return f[F]!==ce?(n.bindFramebuffer(F,ce),f[F]=ce,F===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ce),F===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ce),!0):!1}function Ee(F,ce){let ue=g,ve=!1;if(F){ue=d.get(ce),ue===void 0&&(ue=[],d.set(ce,ue));const se=F.textures;if(ue.length!==se.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let te=0,Ie=se.length;te<Ie;te++)ue[te]=n.COLOR_ATTACHMENT0+te;ue.length=se.length,ve=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,ve=!0);ve&&n.drawBuffers(ue)}function ze(F){return E!==F?(n.useProgram(F),E=F,!0):!1}const lt={[_i]:n.FUNC_ADD,[_f]:n.FUNC_SUBTRACT,[xf]:n.FUNC_REVERSE_SUBTRACT};lt[vf]=n.MIN,lt[Cf]=n.MAX;const R={[If]:n.ZERO,[Sf]:n.ONE,[Mf]:n.SRC_COLOR,[ta]:n.SRC_ALPHA,[Rf]:n.SRC_ALPHA_SATURATE,[bf]:n.DST_COLOR,[wf]:n.DST_ALPHA,[yf]:n.ONE_MINUS_SRC_COLOR,[na]:n.ONE_MINUS_SRC_ALPHA,[Tf]:n.ONE_MINUS_DST_COLOR,[Bf]:n.ONE_MINUS_DST_ALPHA,[Df]:n.CONSTANT_COLOR,[Uf]:n.ONE_MINUS_CONSTANT_COLOR,[Lf]:n.CONSTANT_ALPHA,[Pf]:n.ONE_MINUS_CONSTANT_ALPHA};function Le(F,ce,ue,ve,se,te,Ie,Ve,At,rt){if(F===$n){p===!0&&(le(n.BLEND),p=!1);return}if(p===!1&&($(n.BLEND),p=!0),F!==Ef){if(F!==h||rt!==x){if((u!==_i||m!==_i)&&(n.blendEquation(n.FUNC_ADD),u=_i,m=_i),rt)switch(F){case tr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uc:n.blendFunc(n.ONE,n.ONE);break;case hc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case hc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}v=null,C=null,S=null,B=null,w.set(0,0,0),y=0,h=F,x=rt}return}se=se||ce,te=te||ue,Ie=Ie||ve,(ce!==u||se!==m)&&(n.blendEquationSeparate(lt[ce],lt[se]),u=ce,m=se),(ue!==v||ve!==C||te!==S||Ie!==B)&&(n.blendFuncSeparate(R[ue],R[ve],R[te],R[Ie]),v=ue,C=ve,S=te,B=Ie),(Ve.equals(w)===!1||At!==y)&&(n.blendColor(Ve.r,Ve.g,Ve.b,At),w.copy(Ve),y=At),h=F,x=!1}function Oe(F,ce){F.side===_n?le(n.CULL_FACE):$(n.CULL_FACE);let ue=F.side===Jt;ce&&(ue=!ue),k(ue),F.blending===tr&&F.transparent===!1?Le($n):Le(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const ve=F.stencilWrite;a.setTest(ve),ve&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ne(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):le(n.SAMPLE_ALPHA_TO_COVERAGE)}function k(F){_!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),_=F)}function ee(F){F!==gf?($(n.CULL_FACE),F!==T&&(F===fc?n.cullFace(n.BACK):F===mf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):le(n.CULL_FACE),T=F}function Me(F){F!==D&&(P&&n.lineWidth(F),D=F)}function ne(F,ce,ue){F?($(n.POLYGON_OFFSET_FILL),(U!==ce||L!==ue)&&(n.polygonOffset(ce,ue),U=ce,L=ue)):le(n.POLYGON_OFFSET_FILL)}function me(F){F?$(n.SCISSOR_TEST):le(n.SCISSOR_TEST)}function Je(F){F===void 0&&(F=n.TEXTURE0+Q-1),z!==F&&(n.activeTexture(F),z=F)}function $e(F,ce,ue){ue===void 0&&(z===null?ue=n.TEXTURE0+Q-1:ue=z);let ve=W[ue];ve===void 0&&(ve={type:void 0,texture:void 0},W[ue]=ve),(ve.type!==F||ve.texture!==ce)&&(z!==ue&&(n.activeTexture(ue),z=ue),n.bindTexture(F,ce||j[F]),ve.type=F,ve.texture=ce)}function b(){const F=W[z];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function I(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ie(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Te(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function fe(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ye(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function we(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ae(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ge(F){xe.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),xe.copy(F))}function Ge(F){De.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),De.copy(F))}function Be(F,ce){let ue=c.get(ce);ue===void 0&&(ue=new WeakMap,c.set(ce,ue));let ve=ue.get(F);ve===void 0&&(ve=n.getUniformBlockIndex(ce,F.name),ue.set(F,ve))}function de(F,ce){const ve=c.get(ce).get(F);l.get(ce)!==ve&&(n.uniformBlockBinding(ce,ve,F.__bindingPointIndex),l.set(ce,ve))}function We(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),A={},z=null,W={},f={},d=new WeakMap,g=[],E=null,p=!1,h=null,u=null,v=null,C=null,m=null,S=null,B=null,w=new et(0,0,0),y=0,x=!1,_=null,T=null,D=null,U=null,L=null,xe.set(0,0,n.canvas.width,n.canvas.height),De.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:$,disable:le,bindFramebuffer:Se,drawBuffers:Ee,useProgram:ze,setBlending:Le,setMaterial:Oe,setFlipSided:k,setCullFace:ee,setLineWidth:Me,setPolygonOffset:ne,setScissorTest:me,activeTexture:Je,bindTexture:$e,unbindTexture:b,compressedTexImage2D:I,compressedTexImage3D:H,texImage2D:we,texImage3D:ae,updateUBOMapping:Be,uniformBlockBinding:de,texStorage2D:fe,texStorage3D:ye,texSubImage2D:Y,texSubImage3D:ie,compressedTexSubImage2D:Z,compressedTexSubImage3D:Te,scissor:ge,viewport:Ge,reset:We}}function Qm(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,A=new WeakMap;let f;const d=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(b,I){return g?new OffscreenCanvas(b,I):qs("canvas")}function p(b,I,H){let Y=1;const ie=$e(b);if((ie.width>H||ie.height>H)&&(Y=H/Math.max(ie.width,ie.height)),Y<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const Z=Math.floor(Y*ie.width),Te=Math.floor(Y*ie.height);f===void 0&&(f=E(Z,Te));const fe=I?E(Z,Te):f;return fe.width=Z,fe.height=Te,fe.getContext("2d").drawImage(b,0,0,Z,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Z+"x"+Te+")."),fe}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),b;return b}function h(b){return b.generateMipmaps}function u(b){n.generateMipmap(b)}function v(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function C(b,I,H,Y,ie=!1){if(b!==null){if(n[b]!==void 0)return n[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Z=I;if(I===n.RED&&(H===n.FLOAT&&(Z=n.R32F),H===n.HALF_FLOAT&&(Z=n.R16F),H===n.UNSIGNED_BYTE&&(Z=n.R8)),I===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.R8UI),H===n.UNSIGNED_SHORT&&(Z=n.R16UI),H===n.UNSIGNED_INT&&(Z=n.R32UI),H===n.BYTE&&(Z=n.R8I),H===n.SHORT&&(Z=n.R16I),H===n.INT&&(Z=n.R32I)),I===n.RG&&(H===n.FLOAT&&(Z=n.RG32F),H===n.HALF_FLOAT&&(Z=n.RG16F),H===n.UNSIGNED_BYTE&&(Z=n.RG8)),I===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RG8UI),H===n.UNSIGNED_SHORT&&(Z=n.RG16UI),H===n.UNSIGNED_INT&&(Z=n.RG32UI),H===n.BYTE&&(Z=n.RG8I),H===n.SHORT&&(Z=n.RG16I),H===n.INT&&(Z=n.RG32I)),I===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),H===n.UNSIGNED_INT&&(Z=n.RGB32UI),H===n.BYTE&&(Z=n.RGB8I),H===n.SHORT&&(Z=n.RGB16I),H===n.INT&&(Z=n.RGB32I)),I===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),H===n.UNSIGNED_INT&&(Z=n.RGBA32UI),H===n.BYTE&&(Z=n.RGBA8I),H===n.SHORT&&(Z=n.RGBA16I),H===n.INT&&(Z=n.RGBA32I)),I===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),I===n.RGBA){const Te=ie?Vs:nt.getTransfer(Y);H===n.FLOAT&&(Z=n.RGBA32F),H===n.HALF_FLOAT&&(Z=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Z=Te===at?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function m(b,I){let H;return b?I===null||I===ri||I===Gr?H=n.DEPTH24_STENCIL8:I===yt?H=n.DEPTH32F_STENCIL8:I===Or&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===ri||I===Gr?H=n.DEPTH_COMPONENT24:I===yt?H=n.DEPTH_COMPONENT32F:I===Or&&(H=n.DEPTH_COMPONENT16),H}function S(b,I){return h(b)===!0||b.isFramebufferTexture&&b.minFilter!==Kt&&b.minFilter!==xt?Math.log2(Math.max(I.width,I.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?I.mipmaps.length:1}function B(b){const I=b.target;I.removeEventListener("dispose",B),y(I),I.isVideoTexture&&A.delete(I)}function w(b){const I=b.target;I.removeEventListener("dispose",w),_(I)}function y(b){const I=i.get(b);if(I.__webglInit===void 0)return;const H=b.source,Y=d.get(H);if(Y){const ie=Y[I.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&x(b),Object.keys(Y).length===0&&d.delete(H)}i.remove(b)}function x(b){const I=i.get(b);n.deleteTexture(I.__webglTexture);const H=b.source,Y=d.get(H);delete Y[I.__cacheKey],o.memory.textures--}function _(b){const I=i.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),i.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(I.__webglFramebuffer[Y]))for(let ie=0;ie<I.__webglFramebuffer[Y].length;ie++)n.deleteFramebuffer(I.__webglFramebuffer[Y][ie]);else n.deleteFramebuffer(I.__webglFramebuffer[Y]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[Y])}else{if(Array.isArray(I.__webglFramebuffer))for(let Y=0;Y<I.__webglFramebuffer.length;Y++)n.deleteFramebuffer(I.__webglFramebuffer[Y]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let Y=0;Y<I.__webglColorRenderbuffer.length;Y++)I.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[Y]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}const H=b.textures;for(let Y=0,ie=H.length;Y<ie;Y++){const Z=i.get(H[Y]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(H[Y])}i.remove(b)}let T=0;function D(){T=0}function U(){const b=T;return b>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+r.maxTextures),T+=1,b}function L(b){const I=[];return I.push(b.wrapS),I.push(b.wrapT),I.push(b.wrapR||0),I.push(b.magFilter),I.push(b.minFilter),I.push(b.anisotropy),I.push(b.internalFormat),I.push(b.format),I.push(b.type),I.push(b.generateMipmaps),I.push(b.premultiplyAlpha),I.push(b.flipY),I.push(b.unpackAlignment),I.push(b.colorSpace),I.join()}function Q(b,I){const H=i.get(b);if(b.isVideoTexture&&me(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&H.__version!==b.version){const Y=b.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(H,b,I);return}}else b.isExternalTexture&&(H.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+I)}function P(b,I){const H=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&H.__version!==b.version){j(H,b,I);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+I)}function J(b,I){const H=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&H.__version!==b.version){j(H,b,I);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+I)}function O(b,I){const H=i.get(b);if(b.version>0&&H.__version!==b.version){$(H,b,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+I)}const z={[fa]:n.REPEAT,[wn]:n.CLAMP_TO_EDGE,[ua]:n.MIRRORED_REPEAT},W={[Kt]:n.NEAREST,[Rl]:n.NEAREST_MIPMAP_NEAREST,[as]:n.NEAREST_MIPMAP_LINEAR,[xt]:n.LINEAR,[Ao]:n.LINEAR_MIPMAP_NEAREST,[Bn]:n.LINEAR_MIPMAP_LINEAR},K={[Xf]:n.NEVER,[$f]:n.ALWAYS,[Yf]:n.LESS,[Fl]:n.LEQUAL,[Jf]:n.EQUAL,[Zf]:n.GEQUAL,[Kf]:n.GREATER,[jf]:n.NOTEQUAL};function re(b,I){if(I.type===yt&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===xt||I.magFilter===Ao||I.magFilter===as||I.magFilter===Bn||I.minFilter===xt||I.minFilter===Ao||I.minFilter===as||I.minFilter===Bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,z[I.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,z[I.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,z[I.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,W[I.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,W[I.minFilter]),I.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,K[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Kt||I.minFilter!==as&&I.minFilter!==Bn||I.type===yt&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(b,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,r.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function xe(b,I){let H=!1;b.__webglInit===void 0&&(b.__webglInit=!0,I.addEventListener("dispose",B));const Y=I.source;let ie=d.get(Y);ie===void 0&&(ie={},d.set(Y,ie));const Z=L(I);if(Z!==b.__cacheKey){ie[Z]===void 0&&(ie[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ie[Z].usedTimes++;const Te=ie[b.__cacheKey];Te!==void 0&&(ie[b.__cacheKey].usedTimes--,Te.usedTimes===0&&x(I)),b.__cacheKey=Z,b.__webglTexture=ie[Z].texture}return H}function De(b,I,H){return Math.floor(Math.floor(b/H)/I)}function Ne(b,I,H,Y){const Z=b.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,H,Y,I.data);else{Z.sort((ae,ge)=>ae.start-ge.start);let Te=0;for(let ae=1;ae<Z.length;ae++){const ge=Z[Te],Ge=Z[ae],Be=ge.start+ge.count,de=De(Ge.start,I.width,4),We=De(ge.start,I.width,4);Ge.start<=Be+1&&de===We&&De(Ge.start+Ge.count-1,I.width,4)===de?ge.count=Math.max(ge.count,Ge.start+Ge.count-ge.start):(++Te,Z[Te]=Ge)}Z.length=Te+1;const fe=n.getParameter(n.UNPACK_ROW_LENGTH),ye=n.getParameter(n.UNPACK_SKIP_PIXELS),we=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let ae=0,ge=Z.length;ae<ge;ae++){const Ge=Z[ae],Be=Math.floor(Ge.start/4),de=Math.ceil(Ge.count/4),We=Be%I.width,F=Math.floor(Be/I.width),ce=de,ue=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,We),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),t.texSubImage2D(n.TEXTURE_2D,0,We,F,ce,ue,H,Y,I.data)}b.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,we)}}function j(b,I,H){let Y=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(Y=n.TEXTURE_3D);const ie=xe(b,I),Z=I.source;t.bindTexture(Y,b.__webglTexture,n.TEXTURE0+H);const Te=i.get(Z);if(Z.version!==Te.__version||ie===!0){t.activeTexture(n.TEXTURE0+H);const fe=nt.getPrimaries(nt.workingColorSpace),ye=I.colorSpace===yn?null:nt.getPrimaries(I.colorSpace),we=I.colorSpace===yn||fe===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let ae=p(I.image,!1,r.maxTextureSize);ae=Je(I,ae);const ge=s.convert(I.format,I.colorSpace),Ge=s.convert(I.type);let Be=C(I.internalFormat,ge,Ge,I.colorSpace,I.isVideoTexture);re(Y,I);let de;const We=I.mipmaps,F=I.isVideoTexture!==!0,ce=Te.__version===void 0||ie===!0,ue=Z.dataReady,ve=S(I,ae);if(I.isDepthTexture)Be=m(I.format===zr,I.type),ce&&(F?t.texStorage2D(n.TEXTURE_2D,1,Be,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,Be,ae.width,ae.height,0,ge,Ge,null));else if(I.isDataTexture)if(We.length>0){F&&ce&&t.texStorage2D(n.TEXTURE_2D,ve,Be,We[0].width,We[0].height);for(let se=0,te=We.length;se<te;se++)de=We[se],F?ue&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,de.width,de.height,ge,Ge,de.data):t.texImage2D(n.TEXTURE_2D,se,Be,de.width,de.height,0,ge,Ge,de.data);I.generateMipmaps=!1}else F?(ce&&t.texStorage2D(n.TEXTURE_2D,ve,Be,ae.width,ae.height),ue&&Ne(I,ae,ge,Ge)):t.texImage2D(n.TEXTURE_2D,0,Be,ae.width,ae.height,0,ge,Ge,ae.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){F&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,Be,We[0].width,We[0].height,ae.depth);for(let se=0,te=We.length;se<te;se++)if(de=We[se],I.format!==wt)if(ge!==null)if(F){if(ue)if(I.layerUpdates.size>0){const Ie=kc(de.width,de.height,I.format,I.type);for(const Ve of I.layerUpdates){const At=de.data.subarray(Ve*Ie/de.data.BYTES_PER_ELEMENT,(Ve+1)*Ie/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,Ve,de.width,de.height,1,ge,At)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,de.width,de.height,ae.depth,ge,de.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,Be,de.width,de.height,ae.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,de.width,de.height,ae.depth,ge,Ge,de.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,Be,de.width,de.height,ae.depth,0,ge,Ge,de.data)}else{F&&ce&&t.texStorage2D(n.TEXTURE_2D,ve,Be,We[0].width,We[0].height);for(let se=0,te=We.length;se<te;se++)de=We[se],I.format!==wt?ge!==null?F?ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,de.width,de.height,ge,de.data):t.compressedTexImage2D(n.TEXTURE_2D,se,Be,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ue&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,de.width,de.height,ge,Ge,de.data):t.texImage2D(n.TEXTURE_2D,se,Be,de.width,de.height,0,ge,Ge,de.data)}else if(I.isDataArrayTexture)if(F){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,Be,ae.width,ae.height,ae.depth),ue)if(I.layerUpdates.size>0){const se=kc(ae.width,ae.height,I.format,I.type);for(const te of I.layerUpdates){const Ie=ae.data.subarray(te*se/ae.data.BYTES_PER_ELEMENT,(te+1)*se/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,ae.width,ae.height,1,ge,Ge,Ie)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ge,Ge,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Be,ae.width,ae.height,ae.depth,0,ge,Ge,ae.data);else if(I.isData3DTexture)F?(ce&&t.texStorage3D(n.TEXTURE_3D,ve,Be,ae.width,ae.height,ae.depth),ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ge,Ge,ae.data)):t.texImage3D(n.TEXTURE_3D,0,Be,ae.width,ae.height,ae.depth,0,ge,Ge,ae.data);else if(I.isFramebufferTexture){if(ce)if(F)t.texStorage2D(n.TEXTURE_2D,ve,Be,ae.width,ae.height);else{let se=ae.width,te=ae.height;for(let Ie=0;Ie<ve;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,Be,se,te,0,ge,Ge,null),se>>=1,te>>=1}}else if(We.length>0){if(F&&ce){const se=$e(We[0]);t.texStorage2D(n.TEXTURE_2D,ve,Be,se.width,se.height)}for(let se=0,te=We.length;se<te;se++)de=We[se],F?ue&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,ge,Ge,de):t.texImage2D(n.TEXTURE_2D,se,Be,ge,Ge,de);I.generateMipmaps=!1}else if(F){if(ce){const se=$e(ae);t.texStorage2D(n.TEXTURE_2D,ve,Be,se.width,se.height)}ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,Ge,ae)}else t.texImage2D(n.TEXTURE_2D,0,Be,ge,Ge,ae);h(I)&&u(Y),Te.__version=Z.version,I.onUpdate&&I.onUpdate(I)}b.__version=I.version}function $(b,I,H){if(I.image.length!==6)return;const Y=xe(b,I),ie=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+H);const Z=i.get(ie);if(ie.version!==Z.__version||Y===!0){t.activeTexture(n.TEXTURE0+H);const Te=nt.getPrimaries(nt.workingColorSpace),fe=I.colorSpace===yn?null:nt.getPrimaries(I.colorSpace),ye=I.colorSpace===yn||Te===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);const we=I.isCompressedTexture||I.image[0].isCompressedTexture,ae=I.image[0]&&I.image[0].isDataTexture,ge=[];for(let te=0;te<6;te++)!we&&!ae?ge[te]=p(I.image[te],!0,r.maxCubemapSize):ge[te]=ae?I.image[te].image:I.image[te],ge[te]=Je(I,ge[te]);const Ge=ge[0],Be=s.convert(I.format,I.colorSpace),de=s.convert(I.type),We=C(I.internalFormat,Be,de,I.colorSpace),F=I.isVideoTexture!==!0,ce=Z.__version===void 0||Y===!0,ue=ie.dataReady;let ve=S(I,Ge);re(n.TEXTURE_CUBE_MAP,I);let se;if(we){F&&ce&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,We,Ge.width,Ge.height);for(let te=0;te<6;te++){se=ge[te].mipmaps;for(let Ie=0;Ie<se.length;Ie++){const Ve=se[Ie];I.format!==wt?Be!==null?F?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ie,0,0,Ve.width,Ve.height,Be,Ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ie,We,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ie,0,0,Ve.width,Ve.height,Be,de,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ie,We,Ve.width,Ve.height,0,Be,de,Ve.data)}}}else{if(se=I.mipmaps,F&&ce){se.length>0&&ve++;const te=$e(ge[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,We,te.width,te.height)}for(let te=0;te<6;te++)if(ae){F?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ge[te].width,ge[te].height,Be,de,ge[te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,We,ge[te].width,ge[te].height,0,Be,de,ge[te].data);for(let Ie=0;Ie<se.length;Ie++){const At=se[Ie].image[te].image;F?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ie+1,0,0,At.width,At.height,Be,de,At.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ie+1,We,At.width,At.height,0,Be,de,At.data)}}else{F?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Be,de,ge[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,We,Be,de,ge[te]);for(let Ie=0;Ie<se.length;Ie++){const Ve=se[Ie];F?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ie+1,0,0,Be,de,Ve.image[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ie+1,We,Be,de,Ve.image[te])}}}h(I)&&u(n.TEXTURE_CUBE_MAP),Z.__version=ie.version,I.onUpdate&&I.onUpdate(I)}b.__version=I.version}function le(b,I,H,Y,ie,Z){const Te=s.convert(H.format,H.colorSpace),fe=s.convert(H.type),ye=C(H.internalFormat,Te,fe,H.colorSpace),we=i.get(I),ae=i.get(H);if(ae.__renderTarget=I,!we.__hasExternalTextures){const ge=Math.max(1,I.width>>Z),Ge=Math.max(1,I.height>>Z);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,Z,ye,ge,Ge,I.depth,0,Te,fe,null):t.texImage2D(ie,Z,ye,ge,Ge,0,Te,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,b),ne(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,ie,ae.__webglTexture,0,Me(I)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,ie,ae.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(b,I,H){if(n.bindRenderbuffer(n.RENDERBUFFER,b),I.depthBuffer){const Y=I.depthTexture,ie=Y&&Y.isDepthTexture?Y.type:null,Z=m(I.stencilBuffer,ie),Te=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=Me(I);ne(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,Z,I.width,I.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,Z,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Z,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,b)}else{const Y=I.textures;for(let ie=0;ie<Y.length;ie++){const Z=Y[ie],Te=s.convert(Z.format,Z.colorSpace),fe=s.convert(Z.type),ye=C(Z.internalFormat,Te,fe,Z.colorSpace),we=Me(I);H&&ne(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,we,ye,I.width,I.height):ne(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we,ye,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,ye,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ee(b,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,b),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(I.depthTexture);Y.__renderTarget=I,(!Y.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),Q(I.depthTexture,0);const ie=Y.__webglTexture,Z=Me(I);if(I.depthTexture.format===Hr)ne(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(I.depthTexture.format===zr)ne(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function ze(b){const I=i.get(b),H=b.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==b.depthTexture){const Y=b.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),Y){const ie=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,Y.removeEventListener("dispose",ie)};Y.addEventListener("dispose",ie),I.__depthDisposeCallback=ie}I.__boundDepthTexture=Y}if(b.depthTexture&&!I.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const Y=b.texture.mipmaps;Y&&Y.length>0?Ee(I.__webglFramebuffer[0],b):Ee(I.__webglFramebuffer,b)}else if(H){I.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[Y]),I.__webglDepthbuffer[Y]===void 0)I.__webglDepthbuffer[Y]=n.createRenderbuffer(),Se(I.__webglDepthbuffer[Y],b,!1);else{const ie=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=I.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,Z)}}else{const Y=b.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),Se(I.__webglDepthbuffer,b,!1);else{const ie=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,Z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(b,I,H){const Y=i.get(b);I!==void 0&&le(Y.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&ze(b)}function R(b){const I=b.texture,H=i.get(b),Y=i.get(I);b.addEventListener("dispose",w);const ie=b.textures,Z=b.isWebGLCubeRenderTarget===!0,Te=ie.length>1;if(Te||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=I.version,o.memory.textures++),Z){H.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(I.mipmaps&&I.mipmaps.length>0){H.__webglFramebuffer[fe]=[];for(let ye=0;ye<I.mipmaps.length;ye++)H.__webglFramebuffer[fe][ye]=n.createFramebuffer()}else H.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){H.__webglFramebuffer=[];for(let fe=0;fe<I.mipmaps.length;fe++)H.__webglFramebuffer[fe]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Te)for(let fe=0,ye=ie.length;fe<ye;fe++){const we=i.get(ie[fe]);we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture(),o.memory.textures++)}if(b.samples>0&&ne(b)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let fe=0;fe<ie.length;fe++){const ye=ie[fe];H.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[fe]);const we=s.convert(ye.format,ye.colorSpace),ae=s.convert(ye.type),ge=C(ye.internalFormat,we,ae,ye.colorSpace,b.isXRRenderTarget===!0),Ge=Me(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,ge,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,H.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Se(H.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),re(n.TEXTURE_CUBE_MAP,I);for(let fe=0;fe<6;fe++)if(I.mipmaps&&I.mipmaps.length>0)for(let ye=0;ye<I.mipmaps.length;ye++)le(H.__webglFramebuffer[fe][ye],b,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ye);else le(H.__webglFramebuffer[fe],b,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);h(I)&&u(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let fe=0,ye=ie.length;fe<ye;fe++){const we=ie[fe],ae=i.get(we);let ge=n.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ge=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,ae.__webglTexture),re(ge,we),le(H.__webglFramebuffer,b,we,n.COLOR_ATTACHMENT0+fe,ge,0),h(we)&&u(ge)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(fe=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,Y.__webglTexture),re(fe,I),I.mipmaps&&I.mipmaps.length>0)for(let ye=0;ye<I.mipmaps.length;ye++)le(H.__webglFramebuffer[ye],b,I,n.COLOR_ATTACHMENT0,fe,ye);else le(H.__webglFramebuffer,b,I,n.COLOR_ATTACHMENT0,fe,0);h(I)&&u(fe),t.unbindTexture()}b.depthBuffer&&ze(b)}function Le(b){const I=b.textures;for(let H=0,Y=I.length;H<Y;H++){const ie=I[H];if(h(ie)){const Z=v(b),Te=i.get(ie).__webglTexture;t.bindTexture(Z,Te),u(Z),t.unbindTexture()}}}const Oe=[],k=[];function ee(b){if(b.samples>0){if(ne(b)===!1){const I=b.textures,H=b.width,Y=b.height;let ie=n.COLOR_BUFFER_BIT;const Z=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(b),fe=I.length>1;if(fe)for(let we=0;we<I.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);const ye=b.texture.mipmaps;ye&&ye.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let we=0;we<I.length;we++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);const ae=i.get(I[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,H,Y,0,0,H,Y,ie,n.NEAREST),l===!0&&(Oe.length=0,k.length=0,Oe.push(n.COLOR_ATTACHMENT0+we),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Oe.push(Z),k.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,k)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let we=0;we<I.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);const ae=i.get(I[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){const I=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function Me(b){return Math.min(r.maxSamples,b.samples)}function ne(b){const I=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function me(b){const I=o.render.frame;A.get(b)!==I&&(A.set(b,I),b.update())}function Je(b,I){const H=b.colorSpace,Y=b.format,ie=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||H!==Vn&&H!==yn&&(nt.getTransfer(H)===at?(Y!==wt||ie!==Ye)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),I}function $e(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=Q,this.setTexture2DArray=P,this.setTexture3D=J,this.setTextureCube=O,this.rebindTextures=lt,this.setupRenderTarget=R,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=le,this.useMultisampledRTT=ne}function Nm(n,e){function t(i,r=yn){let s;const o=nt.getTransfer(r);if(i===Ye)return n.UNSIGNED_BYTE;if(i===Oa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ga)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$s)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===eo)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Dl)return n.BYTE;if(i===Ul)return n.SHORT;if(i===Or)return n.UNSIGNED_SHORT;if(i===Na)return n.INT;if(i===ri)return n.UNSIGNED_INT;if(i===yt)return n.FLOAT;if(i===Rt)return n.HALF_FLOAT;if(i===Ll)return n.ALPHA;if(i===kr)return n.RGB;if(i===wt)return n.RGBA;if(i===Hr)return n.DEPTH_COMPONENT;if(i===zr)return n.DEPTH_STENCIL;if(i===jn)return n.RED;if(i===ka)return n.RED_INTEGER;if(i===Ii)return n.RG;if(i===Ha)return n.RG_INTEGER;if(i===za)return n.RGBA_INTEGER;if(i===nr||i===wi||i===ir||i===Tr)if(o===at)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===nr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wi)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ir)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Tr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===nr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wi)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ir)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Tr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qs||i===ha||i===cr||i===Vr)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Qs)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ha)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cr)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vr)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ns||i===Wr||i===qr)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ns||i===Wr)return o===at?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===qr)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Bi||i===da||i===pa||i===ga||i===rr||i===ma||i===Ea||i===_a||i===xa||i===va||i===Ca||i===Ia||i===Sa||i===Ma)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Bi)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===da)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pa)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ga)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rr)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ma)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ea)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_a)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xa)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===va)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ca)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ia)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sa)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ma)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lr||i===ya||i===Os)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===lr)return o===at?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ya)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Os)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gs||i===ks||i===Hs||i===zs)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Gs)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ks)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Hs)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zs)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Om=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gm=`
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

}`;class km{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Yl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new pn({vertexShader:Om,fragmentShader:Gm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new is(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hm extends ur{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,A=null,f=null,d=null,g=null,E=null;const p=typeof XRWebGLBinding<"u",h=new km,u={},v=t.getContextAttributes();let C=null,m=null;const S=[],B=[],w=new tt;let y=null;const x=new fn;x.viewport=new ft;const _=new fn;_.viewport=new ft;const T=[x,_],D=new lh;let U=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let $=S[j];return $===void 0&&($=new Do,S[j]=$),$.getTargetRaySpace()},this.getControllerGrip=function(j){let $=S[j];return $===void 0&&($=new Do,S[j]=$),$.getGripSpace()},this.getHand=function(j){let $=S[j];return $===void 0&&($=new Do,S[j]=$),$.getHandSpace()};function Q(j){const $=B.indexOf(j.inputSource);if($===-1)return;const le=S[$];le!==void 0&&(le.update(j.inputSource,j.frame,c||o),le.dispatchEvent({type:j.type,data:j.inputSource}))}function P(){r.removeEventListener("select",Q),r.removeEventListener("selectstart",Q),r.removeEventListener("selectend",Q),r.removeEventListener("squeeze",Q),r.removeEventListener("squeezestart",Q),r.removeEventListener("squeezeend",Q),r.removeEventListener("end",P),r.removeEventListener("inputsourceschange",J);for(let j=0;j<S.length;j++){const $=B[j];$!==null&&(B[j]=null,S[j].disconnect($))}U=null,L=null,h.reset();for(const j in u)delete u[j];e.setRenderTarget(C),g=null,d=null,f=null,r=null,m=null,Ne.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return f===null&&p&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return E},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(C=e.getRenderTarget(),r.addEventListener("select",Q),r.addEventListener("selectstart",Q),r.addEventListener("selectend",Q),r.addEventListener("squeeze",Q),r.addEventListener("squeezestart",Q),r.addEventListener("squeezeend",Q),r.addEventListener("end",P),r.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(w),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,Se=null,Ee=null;v.depth&&(Ee=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=v.stencil?zr:Hr,Se=v.stencil?Gr:ri);const ze={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(ze),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),m=new si(d.textureWidth,d.textureHeight,{format:wt,type:Ye,depthTexture:new Ya(d.textureWidth,d.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const le={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,t,le),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),m=new si(g.framebufferWidth,g.framebufferHeight,{format:wt,type:Ye,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ne.setContext(r),Ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function J(j){for(let $=0;$<j.removed.length;$++){const le=j.removed[$],Se=B.indexOf(le);Se>=0&&(B[Se]=null,S[Se].disconnect(le))}for(let $=0;$<j.added.length;$++){const le=j.added[$];let Se=B.indexOf(le);if(Se===-1){for(let ze=0;ze<S.length;ze++)if(ze>=B.length){B.push(le),Se=ze;break}else if(B[ze]===null){B[ze]=le,Se=ze;break}if(Se===-1)break}const Ee=S[Se];Ee&&Ee.connect(le)}}const O=new V,z=new V;function W(j,$,le){O.setFromMatrixPosition($.matrixWorld),z.setFromMatrixPosition(le.matrixWorld);const Se=O.distanceTo(z),Ee=$.projectionMatrix.elements,ze=le.projectionMatrix.elements,lt=Ee[14]/(Ee[10]-1),R=Ee[14]/(Ee[10]+1),Le=(Ee[9]+1)/Ee[5],Oe=(Ee[9]-1)/Ee[5],k=(Ee[8]-1)/Ee[0],ee=(ze[8]+1)/ze[0],Me=lt*k,ne=lt*ee,me=Se/(-k+ee),Je=me*-k;if($.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Je),j.translateZ(me),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Ee[10]===-1)j.projectionMatrix.copy($.projectionMatrix),j.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const $e=lt+me,b=R+me,I=Me-Je,H=ne+(Se-Je),Y=Le*R/b*$e,ie=Oe*R/b*$e;j.projectionMatrix.makePerspective(I,H,Y,ie,$e,b),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function K(j,$){$===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices($.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let $=j.near,le=j.far;h.texture!==null&&(h.depthNear>0&&($=h.depthNear),h.depthFar>0&&(le=h.depthFar)),D.near=_.near=x.near=$,D.far=_.far=x.far=le,(U!==D.near||L!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,L=D.far),D.layers.mask=j.layers.mask|6,x.layers.mask=D.layers.mask&3,_.layers.mask=D.layers.mask&5;const Se=j.parent,Ee=D.cameras;K(D,Se);for(let ze=0;ze<Ee.length;ze++)K(Ee[ze],Se);Ee.length===2?W(D,x,_):D.projectionMatrix.copy(x.projectionMatrix),re(j,D,Se)};function re(j,$,le){le===null?j.matrix.copy($.matrixWorld):(j.matrix.copy(le.matrixWorld),j.matrix.invert(),j.matrix.multiply($.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy($.projectionMatrix),j.projectionMatrixInverse.copy($.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Xr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&g===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=j)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(D)},this.getCameraTexture=function(j){return u[j]};let xe=null;function De(j,$){if(A=$.getViewerPose(c||o),E=$,A!==null){const le=A.views;g!==null&&(e.setRenderTargetFramebuffer(m,g.framebuffer),e.setRenderTarget(m));let Se=!1;le.length!==D.cameras.length&&(D.cameras.length=0,Se=!0);for(let R=0;R<le.length;R++){const Le=le[R];let Oe=null;if(g!==null)Oe=g.getViewport(Le);else{const ee=f.getViewSubImage(d,Le);Oe=ee.viewport,R===0&&(e.setRenderTargetTextures(m,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(m))}let k=T[R];k===void 0&&(k=new fn,k.layers.enable(R),k.viewport=new ft,T[R]=k),k.matrix.fromArray(Le.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(Le.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),R===0&&(D.matrix.copy(k.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Se===!0&&D.cameras.push(k)}const Ee=r.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&p){f=i.getBinding();const R=f.getDepthInformation(le[0]);R&&R.isValid&&R.texture&&h.init(R,r.renderState)}if(Ee&&Ee.includes("camera-access")&&p){e.state.unbindTexture(),f=i.getBinding();for(let R=0;R<le.length;R++){const Le=le[R].camera;if(Le){let Oe=u[Le];Oe||(Oe=new Yl,u[Le]=Oe);const k=f.getCameraImage(Le);Oe.sourceTexture=k}}}}for(let le=0;le<S.length;le++){const Se=B[le],Ee=S[le];Se!==null&&Ee!==void 0&&Ee.update(Se,$,c||o)}xe&&xe(j,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),E=null}const Ne=new jl;Ne.setAnimationLoop(De),this.setAnimationLoop=function(j){xe=j},this.dispose=function(){}}}const di=new Tn,zm=new ut;function Vm(n,e){function t(h,u){h.matrixAutoUpdate===!0&&h.updateMatrix(),u.value.copy(h.matrix)}function i(h,u){u.color.getRGB(h.fogColor.value,Wl(n)),u.isFog?(h.fogNear.value=u.near,h.fogFar.value=u.far):u.isFogExp2&&(h.fogDensity.value=u.density)}function r(h,u,v,C,m){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(h,u):u.isMeshToonMaterial?(s(h,u),f(h,u)):u.isMeshPhongMaterial?(s(h,u),A(h,u)):u.isMeshStandardMaterial?(s(h,u),d(h,u),u.isMeshPhysicalMaterial&&g(h,u,m)):u.isMeshMatcapMaterial?(s(h,u),E(h,u)):u.isMeshDepthMaterial?s(h,u):u.isMeshDistanceMaterial?(s(h,u),p(h,u)):u.isMeshNormalMaterial?s(h,u):u.isLineBasicMaterial?(o(h,u),u.isLineDashedMaterial&&a(h,u)):u.isPointsMaterial?l(h,u,v,C):u.isSpriteMaterial?c(h,u):u.isShadowMaterial?(h.color.value.copy(u.color),h.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(h,u){h.opacity.value=u.opacity,u.color&&h.diffuse.value.copy(u.color),u.emissive&&h.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(h.map.value=u.map,t(u.map,h.mapTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,t(u.alphaMap,h.alphaMapTransform)),u.bumpMap&&(h.bumpMap.value=u.bumpMap,t(u.bumpMap,h.bumpMapTransform),h.bumpScale.value=u.bumpScale,u.side===Jt&&(h.bumpScale.value*=-1)),u.normalMap&&(h.normalMap.value=u.normalMap,t(u.normalMap,h.normalMapTransform),h.normalScale.value.copy(u.normalScale),u.side===Jt&&h.normalScale.value.negate()),u.displacementMap&&(h.displacementMap.value=u.displacementMap,t(u.displacementMap,h.displacementMapTransform),h.displacementScale.value=u.displacementScale,h.displacementBias.value=u.displacementBias),u.emissiveMap&&(h.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,h.emissiveMapTransform)),u.specularMap&&(h.specularMap.value=u.specularMap,t(u.specularMap,h.specularMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest);const v=e.get(u),C=v.envMap,m=v.envMapRotation;C&&(h.envMap.value=C,di.copy(m),di.x*=-1,di.y*=-1,di.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),h.envMapRotation.value.setFromMatrix4(zm.makeRotationFromEuler(di)),h.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=u.reflectivity,h.ior.value=u.ior,h.refractionRatio.value=u.refractionRatio),u.lightMap&&(h.lightMap.value=u.lightMap,h.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,h.lightMapTransform)),u.aoMap&&(h.aoMap.value=u.aoMap,h.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,h.aoMapTransform))}function o(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,u.map&&(h.map.value=u.map,t(u.map,h.mapTransform))}function a(h,u){h.dashSize.value=u.dashSize,h.totalSize.value=u.dashSize+u.gapSize,h.scale.value=u.scale}function l(h,u,v,C){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.size.value=u.size*v,h.scale.value=C*.5,u.map&&(h.map.value=u.map,t(u.map,h.uvTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,t(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)}function c(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.rotation.value=u.rotation,u.map&&(h.map.value=u.map,t(u.map,h.mapTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,t(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)}function A(h,u){h.specular.value.copy(u.specular),h.shininess.value=Math.max(u.shininess,1e-4)}function f(h,u){u.gradientMap&&(h.gradientMap.value=u.gradientMap)}function d(h,u){h.metalness.value=u.metalness,u.metalnessMap&&(h.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,h.metalnessMapTransform)),h.roughness.value=u.roughness,u.roughnessMap&&(h.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,h.roughnessMapTransform)),u.envMap&&(h.envMapIntensity.value=u.envMapIntensity)}function g(h,u,v){h.ior.value=u.ior,u.sheen>0&&(h.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),h.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(h.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,h.sheenColorMapTransform)),u.sheenRoughnessMap&&(h.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,h.sheenRoughnessMapTransform))),u.clearcoat>0&&(h.clearcoat.value=u.clearcoat,h.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(h.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,h.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(h.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Jt&&h.clearcoatNormalScale.value.negate())),u.dispersion>0&&(h.dispersion.value=u.dispersion),u.iridescence>0&&(h.iridescence.value=u.iridescence,h.iridescenceIOR.value=u.iridescenceIOR,h.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(h.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,h.iridescenceMapTransform)),u.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),u.transmission>0&&(h.transmission.value=u.transmission,h.transmissionSamplerMap.value=v.texture,h.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(h.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,h.transmissionMapTransform)),h.thickness.value=u.thickness,u.thicknessMap&&(h.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=u.attenuationDistance,h.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(h.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(h.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=u.specularIntensity,h.specularColor.value.copy(u.specularColor),u.specularColorMap&&(h.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,h.specularColorMapTransform)),u.specularIntensityMap&&(h.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,h.specularIntensityMapTransform))}function E(h,u){u.matcap&&(h.matcap.value=u.matcap)}function p(h,u){const v=e.get(u).light;h.referencePosition.value.setFromMatrixPosition(v.matrixWorld),h.nearDistance.value=v.shadow.camera.near,h.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Wm(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,C){const m=C.program;i.uniformBlockBinding(v,m)}function c(v,C){let m=r[v.id];m===void 0&&(E(v),m=A(v),r[v.id]=m,v.addEventListener("dispose",h));const S=C.program;i.updateUBOMapping(v,S);const B=e.render.frame;s[v.id]!==B&&(d(v),s[v.id]=B)}function A(v){const C=f();v.__bindingPointIndex=C;const m=n.createBuffer(),S=v.__size,B=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,m),n.bufferData(n.UNIFORM_BUFFER,S,B),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,C,m),m}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const C=r[v.id],m=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let B=0,w=m.length;B<w;B++){const y=Array.isArray(m[B])?m[B]:[m[B]];for(let x=0,_=y.length;x<_;x++){const T=y[x];if(g(T,B,x,S)===!0){const D=T.__offset,U=Array.isArray(T.value)?T.value:[T.value];let L=0;for(let Q=0;Q<U.length;Q++){const P=U[Q],J=p(P);typeof P=="number"||typeof P=="boolean"?(T.__data[0]=P,n.bufferSubData(n.UNIFORM_BUFFER,D+L,T.__data)):P.isMatrix3?(T.__data[0]=P.elements[0],T.__data[1]=P.elements[1],T.__data[2]=P.elements[2],T.__data[3]=0,T.__data[4]=P.elements[3],T.__data[5]=P.elements[4],T.__data[6]=P.elements[5],T.__data[7]=0,T.__data[8]=P.elements[6],T.__data[9]=P.elements[7],T.__data[10]=P.elements[8],T.__data[11]=0):(P.toArray(T.__data,L),L+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(v,C,m,S){const B=v.value,w=C+"_"+m;if(S[w]===void 0)return typeof B=="number"||typeof B=="boolean"?S[w]=B:S[w]=B.clone(),!0;{const y=S[w];if(typeof B=="number"||typeof B=="boolean"){if(y!==B)return S[w]=B,!0}else if(y.equals(B)===!1)return y.copy(B),!0}return!1}function E(v){const C=v.uniforms;let m=0;const S=16;for(let w=0,y=C.length;w<y;w++){const x=Array.isArray(C[w])?C[w]:[C[w]];for(let _=0,T=x.length;_<T;_++){const D=x[_],U=Array.isArray(D.value)?D.value:[D.value];for(let L=0,Q=U.length;L<Q;L++){const P=U[L],J=p(P),O=m%S,z=O%J.boundary,W=O+z;m+=z,W!==0&&S-W<J.storage&&(m+=S-W),D.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=m,m+=J.storage}}}const B=m%S;return B>0&&(m+=S-B),v.__size=m,v.__cache={},this}function p(v){const C={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(C.boundary=4,C.storage=4):v.isVector2?(C.boundary=8,C.storage=8):v.isVector3||v.isColor?(C.boundary=16,C.storage=12):v.isVector4?(C.boundary=16,C.storage=16):v.isMatrix3?(C.boundary=48,C.storage=48):v.isMatrix4?(C.boundary=64,C.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),C}function h(v){const C=v.target;C.removeEventListener("dispose",h);const m=o.indexOf(C.__bindingPointIndex);o.splice(m,1),n.deleteBuffer(r[C.id]),delete r[C.id],delete s[C.id]}function u(){for(const v in r)n.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:l,update:c,dispose:u}}class qm{constructor(e={}){const{canvas:t=gu(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const E=new Uint32Array(4),p=new Int32Array(4);let h=null,u=null;const v=[],C=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const m=this;let S=!1;this._outputColorSpace=qt;let B=0,w=0,y=null,x=-1,_=null;const T=new ft,D=new ft;let U=null;const L=new et(0);let Q=0,P=t.width,J=t.height,O=1,z=null,W=null;const K=new ft(0,0,P,J),re=new ft(0,0,P,J);let xe=!1;const De=new Xa;let Ne=!1,j=!1;const $=new ut,le=new V,Se=new ft,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ze=!1;function lt(){return y===null?O:1}let R=i;function Le(M,N){return t.getContext(M,N)}try{const M={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:A,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Qa}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",se,!1),R===null){const N="webgl2";if(R=Le(N,M),R===null)throw Le(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Oe,k,ee,Me,ne,me,Je,$e,b,I,H,Y,ie,Z,Te,fe,ye,we,ae,ge,Ge,Be,de,We;function F(){Oe=new ng(R),Oe.init(),Be=new Nm(R,Oe),k=new Jp(R,Oe,e,Be),ee=new Fm(R,Oe),k.reversedDepthBuffer&&d&&ee.buffers.depth.setReversed(!0),Me=new sg(R),ne=new Im,me=new Qm(R,Oe,ee,ne,k,Be,Me),Je=new jp(m),$e=new tg(m),b=new fh(R),de=new Xp(R,b),I=new ig(R,b,Me,de),H=new ag(R,I,b,Me),ae=new og(R,k,me),fe=new Kp(ne),Y=new Cm(m,Je,$e,Oe,k,de,fe),ie=new Vm(m,ne),Z=new Mm,Te=new Rm(Oe),we=new qp(m,Je,$e,ee,H,g,l),ye=new Lm(m,H,k),We=new Wm(R,Me,k,ee),ge=new Yp(R,Oe,Me),Ge=new rg(R,Oe,Me),Me.programs=Y.programs,m.capabilities=k,m.extensions=Oe,m.properties=ne,m.renderLists=Z,m.shadowMap=ye,m.state=ee,m.info=Me}F();const ce=new Hm(m,R);this.xr=ce,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const M=Oe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Oe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(M){M!==void 0&&(O=M,this.setSize(P,J,!1))},this.getSize=function(M){return M.set(P,J)},this.setSize=function(M,N,q=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=M,J=N,t.width=Math.floor(M*O),t.height=Math.floor(N*O),q===!0&&(t.style.width=M+"px",t.style.height=N+"px"),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(P*O,J*O).floor()},this.setDrawingBufferSize=function(M,N,q){P=M,J=N,O=q,t.width=Math.floor(M*q),t.height=Math.floor(N*q),this.setViewport(0,0,M,N)},this.getCurrentViewport=function(M){return M.copy(T)},this.getViewport=function(M){return M.copy(K)},this.setViewport=function(M,N,q,X){M.isVector4?K.set(M.x,M.y,M.z,M.w):K.set(M,N,q,X),ee.viewport(T.copy(K).multiplyScalar(O).round())},this.getScissor=function(M){return M.copy(re)},this.setScissor=function(M,N,q,X){M.isVector4?re.set(M.x,M.y,M.z,M.w):re.set(M,N,q,X),ee.scissor(D.copy(re).multiplyScalar(O).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(M){ee.setScissorTest(xe=M)},this.setOpaqueSort=function(M){z=M},this.setTransparentSort=function(M){W=M},this.getClearColor=function(M){return M.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,q=!0){let X=0;if(M){let G=!1;if(y!==null){const oe=y.texture.format;G=oe===za||oe===Ha||oe===ka}if(G){const oe=y.texture.type,pe=oe===Ye||oe===ri||oe===Or||oe===Gr||oe===Oa||oe===Ga,Ce=we.getClearColor(),_e=we.getClearAlpha(),Qe=Ce.r,ke=Ce.g,Ue=Ce.b;pe?(E[0]=Qe,E[1]=ke,E[2]=Ue,E[3]=_e,R.clearBufferuiv(R.COLOR,0,E)):(p[0]=Qe,p[1]=ke,p[2]=Ue,p[3]=_e,R.clearBufferiv(R.COLOR,0,p))}else X|=R.COLOR_BUFFER_BIT}N&&(X|=R.DEPTH_BUFFER_BIT),q&&(X|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",se,!1),we.dispose(),Z.dispose(),Te.dispose(),ne.dispose(),Je.dispose(),$e.dispose(),H.dispose(),de.dispose(),We.dispose(),Y.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Cn),ce.removeEventListener("sessionend",sc),ai.stop()};function ue(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const M=Me.autoReset,N=ye.enabled,q=ye.autoUpdate,X=ye.needsUpdate,G=ye.type;F(),Me.autoReset=M,ye.enabled=N,ye.autoUpdate=q,ye.needsUpdate=X,ye.type=G}function se(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function te(M){const N=M.target;N.removeEventListener("dispose",te),Ie(N)}function Ie(M){Ve(M),ne.remove(M)}function Ve(M){const N=ne.get(M).programs;N!==void 0&&(N.forEach(function(q){Y.releaseProgram(q)}),M.isShaderMaterial&&Y.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,q,X,G,oe){N===null&&(N=Ee);const pe=G.isMesh&&G.matrixWorld.determinant()<0,Ce=Af(M,N,q,X,G);ee.setMaterial(X,pe);let _e=q.index,Qe=1;if(X.wireframe===!0){if(_e=I.getWireframeAttribute(q),_e===void 0)return;Qe=2}const ke=q.drawRange,Ue=q.attributes.position;let je=ke.start*Qe,ot=(ke.start+ke.count)*Qe;oe!==null&&(je=Math.max(je,oe.start*Qe),ot=Math.min(ot,(oe.start+oe.count)*Qe)),_e!==null?(je=Math.max(je,0),ot=Math.min(ot,_e.count)):Ue!=null&&(je=Math.max(je,0),ot=Math.min(ot,Ue.count));const gt=ot-je;if(gt<0||gt===1/0)return;de.setup(G,X,Ce,q,_e);let ht,ct=ge;if(_e!==null&&(ht=b.get(_e),ct=Ge,ct.setIndex(ht)),G.isMesh)X.wireframe===!0?(ee.setLineWidth(X.wireframeLinewidth*lt()),ct.setMode(R.LINES)):ct.setMode(R.TRIANGLES);else if(G.isLine){let Pe=X.linewidth;Pe===void 0&&(Pe=1),ee.setLineWidth(Pe*lt()),G.isLineSegments?ct.setMode(R.LINES):G.isLineLoop?ct.setMode(R.LINE_LOOP):ct.setMode(R.LINE_STRIP)}else G.isPoints?ct.setMode(R.POINTS):G.isSprite&&ct.setMode(R.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Yr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))ct.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Pe=G._multiDrawStarts,dt=G._multiDrawCounts,it=G._multiDrawCount,Zt=_e?b.get(_e).bytesPerElement:1,Li=ne.get(X).currentProgram.getUniforms();for(let $t=0;$t<it;$t++)Li.setValue(R,"_gl_DrawID",$t),ct.render(Pe[$t]/Zt,dt[$t])}else if(G.isInstancedMesh)ct.renderInstances(je,gt,G.count);else if(q.isInstancedBufferGeometry){const Pe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,dt=Math.min(q.instanceCount,Pe);ct.renderInstances(je,gt,dt)}else ct.render(je,gt)};function At(M,N,q){M.transparent===!0&&M.side===_n&&M.forceSinglePass===!1?(M.side=Jt,M.needsUpdate=!0,os(M,N,q),M.side=ii,M.needsUpdate=!0,os(M,N,q),M.side=_n):os(M,N,q)}this.compile=function(M,N,q=null){q===null&&(q=M),u=Te.get(q),u.init(N),C.push(u),q.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(u.pushLight(G),G.castShadow&&u.pushShadow(G))}),M!==q&&M.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(u.pushLight(G),G.castShadow&&u.pushShadow(G))}),u.setupLights();const X=new Set;return M.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const oe=G.material;if(oe)if(Array.isArray(oe))for(let pe=0;pe<oe.length;pe++){const Ce=oe[pe];At(Ce,q,G),X.add(Ce)}else At(oe,q,G),X.add(oe)}),u=C.pop(),X},this.compileAsync=function(M,N,q=null){const X=this.compile(M,N,q);return new Promise(G=>{function oe(){if(X.forEach(function(pe){ne.get(pe).currentProgram.isReady()&&X.delete(pe)}),X.size===0){G(M);return}setTimeout(oe,10)}Oe.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let rt=null;function Rn(M){rt&&rt(M)}function Cn(){ai.stop()}function sc(){ai.start()}const ai=new jl;ai.setAnimationLoop(Rn),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(M){rt=M,ce.setAnimationLoop(M),M===null?ai.stop():ai.start()},ce.addEventListener("sessionstart",Cn),ce.addEventListener("sessionend",sc),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(N),N=ce.getCamera()),M.isScene===!0&&M.onBeforeRender(m,M,N,y),u=Te.get(M,C.length),u.init(N),C.push(u),$.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),De.setFromProjectionMatrix($,bn,N.reversedDepth),j=this.localClippingEnabled,Ne=fe.init(this.clippingPlanes,j),h=Z.get(M,v.length),h.init(),v.push(h),ce.enabled===!0&&ce.isPresenting===!0){const oe=m.xr.getDepthSensingMesh();oe!==null&&co(oe,N,-1/0,m.sortObjects)}co(M,N,0,m.sortObjects),h.finish(),m.sortObjects===!0&&h.sort(z,W),ze=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,ze&&we.addToRenderList(h,M),this.info.render.frame++,Ne===!0&&fe.beginShadows();const q=u.state.shadowsArray;ye.render(q,M,N),Ne===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=h.opaque,G=h.transmissive;if(u.setupLights(),N.isArrayCamera){const oe=N.cameras;if(G.length>0)for(let pe=0,Ce=oe.length;pe<Ce;pe++){const _e=oe[pe];ac(X,G,M,_e)}ze&&we.render(M);for(let pe=0,Ce=oe.length;pe<Ce;pe++){const _e=oe[pe];oc(h,M,_e,_e.viewport)}}else G.length>0&&ac(X,G,M,N),ze&&we.render(M),oc(h,M,N);y!==null&&w===0&&(me.updateMultisampleRenderTarget(y),me.updateRenderTargetMipmap(y)),M.isScene===!0&&M.onAfterRender(m,M,N),de.resetDefaultState(),x=-1,_=null,C.pop(),C.length>0?(u=C[C.length-1],Ne===!0&&fe.setGlobalState(m.clippingPlanes,u.state.camera)):u=null,v.pop(),v.length>0?h=v[v.length-1]:h=null};function co(M,N,q,X){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)u.pushLight(M),M.castShadow&&u.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||De.intersectsSprite(M)){X&&Se.setFromMatrixPosition(M.matrixWorld).applyMatrix4($);const pe=H.update(M),Ce=M.material;Ce.visible&&h.push(M,pe,Ce,q,Se.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||De.intersectsObject(M))){const pe=H.update(M),Ce=M.material;if(X&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Se.copy(M.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Se.copy(pe.boundingSphere.center)),Se.applyMatrix4(M.matrixWorld).applyMatrix4($)),Array.isArray(Ce)){const _e=pe.groups;for(let Qe=0,ke=_e.length;Qe<ke;Qe++){const Ue=_e[Qe],je=Ce[Ue.materialIndex];je&&je.visible&&h.push(M,pe,je,q,Se.z,Ue)}}else Ce.visible&&h.push(M,pe,Ce,q,Se.z,null)}}const oe=M.children;for(let pe=0,Ce=oe.length;pe<Ce;pe++)co(oe[pe],N,q,X)}function oc(M,N,q,X){const G=M.opaque,oe=M.transmissive,pe=M.transparent;u.setupLightsView(q),Ne===!0&&fe.setGlobalState(m.clippingPlanes,q),X&&ee.viewport(T.copy(X)),G.length>0&&ss(G,N,q),oe.length>0&&ss(oe,N,q),pe.length>0&&ss(pe,N,q),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function ac(M,N,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[X.id]===void 0&&(u.state.transmissionRenderTarget[X.id]=new si(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?Rt:Ye,minFilter:Bn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));const oe=u.state.transmissionRenderTarget[X.id],pe=X.viewport||T;oe.setSize(pe.z*m.transmissionResolutionScale,pe.w*m.transmissionResolutionScale);const Ce=m.getRenderTarget(),_e=m.getActiveCubeFace(),Qe=m.getActiveMipmapLevel();m.setRenderTarget(oe),m.getClearColor(L),Q=m.getClearAlpha(),Q<1&&m.setClearColor(16777215,.5),m.clear(),ze&&we.render(q);const ke=m.toneMapping;m.toneMapping=ei;const Ue=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),u.setupLightsView(X),Ne===!0&&fe.setGlobalState(m.clippingPlanes,X),ss(M,q,X),me.updateMultisampleRenderTarget(oe),me.updateRenderTargetMipmap(oe),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let ot=0,gt=N.length;ot<gt;ot++){const ht=N[ot],ct=ht.object,Pe=ht.geometry,dt=ht.material,it=ht.group;if(dt.side===_n&&ct.layers.test(X.layers)){const Zt=dt.side;dt.side=Jt,dt.needsUpdate=!0,cc(ct,q,X,Pe,dt,it),dt.side=Zt,dt.needsUpdate=!0,je=!0}}je===!0&&(me.updateMultisampleRenderTarget(oe),me.updateRenderTargetMipmap(oe))}m.setRenderTarget(Ce,_e,Qe),m.setClearColor(L,Q),Ue!==void 0&&(X.viewport=Ue),m.toneMapping=ke}function ss(M,N,q){const X=N.isScene===!0?N.overrideMaterial:null;for(let G=0,oe=M.length;G<oe;G++){const pe=M[G],Ce=pe.object,_e=pe.geometry,Qe=pe.group;let ke=pe.material;ke.allowOverride===!0&&X!==null&&(ke=X),Ce.layers.test(q.layers)&&cc(Ce,N,q,_e,ke,Qe)}}function cc(M,N,q,X,G,oe){M.onBeforeRender(m,N,q,X,G,oe),M.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),G.onBeforeRender(m,N,q,X,M,oe),G.transparent===!0&&G.side===_n&&G.forceSinglePass===!1?(G.side=Jt,G.needsUpdate=!0,m.renderBufferDirect(q,N,X,G,M,oe),G.side=ii,G.needsUpdate=!0,m.renderBufferDirect(q,N,X,G,M,oe),G.side=_n):m.renderBufferDirect(q,N,X,G,M,oe),M.onAfterRender(m,N,q,X,G,oe)}function os(M,N,q){N.isScene!==!0&&(N=Ee);const X=ne.get(M),G=u.state.lights,oe=u.state.shadowsArray,pe=G.state.version,Ce=Y.getParameters(M,G.state,oe,N,q),_e=Y.getProgramCacheKey(Ce);let Qe=X.programs;X.environment=M.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(M.isMeshStandardMaterial?$e:Je).get(M.envMap||X.environment),X.envMapRotation=X.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Qe===void 0&&(M.addEventListener("dispose",te),Qe=new Map,X.programs=Qe);let ke=Qe.get(_e);if(ke!==void 0){if(X.currentProgram===ke&&X.lightsStateVersion===pe)return Ac(M,Ce),ke}else Ce.uniforms=Y.getUniforms(M),M.onBeforeCompile(Ce,m),ke=Y.acquireProgram(Ce,_e),Qe.set(_e,ke),X.uniforms=Ce.uniforms;const Ue=X.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ue.clippingPlanes=fe.uniform),Ac(M,Ce),X.needsLights=uf(M),X.lightsStateVersion=pe,X.needsLights&&(Ue.ambientLightColor.value=G.state.ambient,Ue.lightProbe.value=G.state.probe,Ue.directionalLights.value=G.state.directional,Ue.directionalLightShadows.value=G.state.directionalShadow,Ue.spotLights.value=G.state.spot,Ue.spotLightShadows.value=G.state.spotShadow,Ue.rectAreaLights.value=G.state.rectArea,Ue.ltc_1.value=G.state.rectAreaLTC1,Ue.ltc_2.value=G.state.rectAreaLTC2,Ue.pointLights.value=G.state.point,Ue.pointLightShadows.value=G.state.pointShadow,Ue.hemisphereLights.value=G.state.hemi,Ue.directionalShadowMap.value=G.state.directionalShadowMap,Ue.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ue.spotShadowMap.value=G.state.spotShadowMap,Ue.spotLightMatrix.value=G.state.spotLightMatrix,Ue.spotLightMap.value=G.state.spotLightMap,Ue.pointShadowMap.value=G.state.pointShadowMap,Ue.pointShadowMatrix.value=G.state.pointShadowMatrix),X.currentProgram=ke,X.uniformsList=null,ke}function lc(M){if(M.uniformsList===null){const N=M.currentProgram.getUniforms();M.uniformsList=Us.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function Ac(M,N){const q=ne.get(M);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function Af(M,N,q,X,G){N.isScene!==!0&&(N=Ee),me.resetTextureUnits();const oe=N.fog,pe=X.isMeshStandardMaterial?N.environment:null,Ce=y===null?m.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:Vn,_e=(X.isMeshStandardMaterial?$e:Je).get(X.envMap||pe),Qe=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ke=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ue=!!q.morphAttributes.position,je=!!q.morphAttributes.normal,ot=!!q.morphAttributes.color;let gt=ei;X.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(gt=m.toneMapping);const ht=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ct=ht!==void 0?ht.length:0,Pe=ne.get(X),dt=u.state.lights;if(Ne===!0&&(j===!0||M!==_)){const Gt=M===_&&X.id===x;fe.setState(X,M,Gt)}let it=!1;X.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==dt.state.version||Pe.outputColorSpace!==Ce||G.isBatchedMesh&&Pe.batching===!1||!G.isBatchedMesh&&Pe.batching===!0||G.isBatchedMesh&&Pe.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Pe.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Pe.instancing===!1||!G.isInstancedMesh&&Pe.instancing===!0||G.isSkinnedMesh&&Pe.skinning===!1||!G.isSkinnedMesh&&Pe.skinning===!0||G.isInstancedMesh&&Pe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Pe.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Pe.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Pe.instancingMorph===!1&&G.morphTexture!==null||Pe.envMap!==_e||X.fog===!0&&Pe.fog!==oe||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==fe.numPlanes||Pe.numIntersection!==fe.numIntersection)||Pe.vertexAlphas!==Qe||Pe.vertexTangents!==ke||Pe.morphTargets!==Ue||Pe.morphNormals!==je||Pe.morphColors!==ot||Pe.toneMapping!==gt||Pe.morphTargetsCount!==ct)&&(it=!0):(it=!0,Pe.__version=X.version);let Zt=Pe.currentProgram;it===!0&&(Zt=os(X,N,G));let Li=!1,$t=!1,gr=!1;const pt=Zt.getUniforms(),cn=Pe.uniforms;if(ee.useProgram(Zt.program)&&(Li=!0,$t=!0,gr=!0),X.id!==x&&(x=X.id,$t=!0),Li||_!==M){ee.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),pt.setValue(R,"projectionMatrix",M.projectionMatrix),pt.setValue(R,"viewMatrix",M.matrixWorldInverse);const jt=pt.map.cameraPosition;jt!==void 0&&jt.setValue(R,le.setFromMatrixPosition(M.matrixWorld)),k.logarithmicDepthBuffer&&pt.setValue(R,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&pt.setValue(R,"isOrthographic",M.isOrthographicCamera===!0),_!==M&&(_=M,$t=!0,gr=!0)}if(G.isSkinnedMesh){pt.setOptional(R,G,"bindMatrix"),pt.setOptional(R,G,"bindMatrixInverse");const Gt=G.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),pt.setValue(R,"boneTexture",Gt.boneTexture,me))}G.isBatchedMesh&&(pt.setOptional(R,G,"batchingTexture"),pt.setValue(R,"batchingTexture",G._matricesTexture,me),pt.setOptional(R,G,"batchingIdTexture"),pt.setValue(R,"batchingIdTexture",G._indirectTexture,me),pt.setOptional(R,G,"batchingColorTexture"),G._colorsTexture!==null&&pt.setValue(R,"batchingColorTexture",G._colorsTexture,me));const ln=q.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&ae.update(G,q,Zt),($t||Pe.receiveShadow!==G.receiveShadow)&&(Pe.receiveShadow=G.receiveShadow,pt.setValue(R,"receiveShadow",G.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(cn.envMap.value=_e,cn.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&N.environment!==null&&(cn.envMapIntensity.value=N.environmentIntensity),$t&&(pt.setValue(R,"toneMappingExposure",m.toneMappingExposure),Pe.needsLights&&ff(cn,gr),oe&&X.fog===!0&&ie.refreshFogUniforms(cn,oe),ie.refreshMaterialUniforms(cn,X,O,J,u.state.transmissionRenderTarget[M.id]),Us.upload(R,lc(Pe),cn,me)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Us.upload(R,lc(Pe),cn,me),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&pt.setValue(R,"center",G.center),pt.setValue(R,"modelViewMatrix",G.modelViewMatrix),pt.setValue(R,"normalMatrix",G.normalMatrix),pt.setValue(R,"modelMatrix",G.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Gt=X.uniformsGroups;for(let jt=0,lo=Gt.length;jt<lo;jt++){const ci=Gt[jt];We.update(ci,Zt),We.bind(ci,Zt)}}return Zt}function ff(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function uf(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(M,N,q){const X=ne.get(M);X.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ne.get(M.texture).__webglTexture=N,ne.get(M.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:q,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){const q=ne.get(M);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0};const hf=R.createFramebuffer();this.setRenderTarget=function(M,N=0,q=0){y=M,B=N,w=q;let X=!0,G=null,oe=!1,pe=!1;if(M){const _e=ne.get(M);if(_e.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(R.FRAMEBUFFER,null),X=!1;else if(_e.__webglFramebuffer===void 0)me.setupRenderTarget(M);else if(_e.__hasExternalTextures)me.rebindTextures(M,ne.get(M.texture).__webglTexture,ne.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Ue=M.depthTexture;if(_e.__boundDepthTexture!==Ue){if(Ue!==null&&ne.has(Ue)&&(M.width!==Ue.image.width||M.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(M)}}const Qe=M.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(pe=!0);const ke=ne.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(ke[N])?G=ke[N][q]:G=ke[N],oe=!0):M.samples>0&&me.useMultisampledRTT(M)===!1?G=ne.get(M).__webglMultisampledFramebuffer:Array.isArray(ke)?G=ke[q]:G=ke,T.copy(M.viewport),D.copy(M.scissor),U=M.scissorTest}else T.copy(K).multiplyScalar(O).floor(),D.copy(re).multiplyScalar(O).floor(),U=xe;if(q!==0&&(G=hf),ee.bindFramebuffer(R.FRAMEBUFFER,G)&&X&&ee.drawBuffers(M,G),ee.viewport(T),ee.scissor(D),ee.setScissorTest(U),oe){const _e=ne.get(M.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+N,_e.__webglTexture,q)}else if(pe){const _e=N;for(let Qe=0;Qe<M.textures.length;Qe++){const ke=ne.get(M.textures[Qe]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Qe,ke.__webglTexture,q,_e)}}else if(M!==null&&q!==0){const _e=ne.get(M.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,_e.__webglTexture,q)}x=-1},this.readRenderTargetPixels=function(M,N,q,X,G,oe,pe,Ce=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=ne.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&pe!==void 0&&(_e=_e[pe]),_e){ee.bindFramebuffer(R.FRAMEBUFFER,_e);try{const Qe=M.textures[Ce],ke=Qe.format,Ue=Qe.type;if(!k.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!k.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-X&&q>=0&&q<=M.height-G&&(M.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ce),R.readPixels(N,q,X,G,Be.convert(ke),Be.convert(Ue),oe))}finally{const Qe=y!==null?ne.get(y).__webglFramebuffer:null;ee.bindFramebuffer(R.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(M,N,q,X,G,oe,pe,Ce=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=ne.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&pe!==void 0&&(_e=_e[pe]),_e)if(N>=0&&N<=M.width-X&&q>=0&&q<=M.height-G){ee.bindFramebuffer(R.FRAMEBUFFER,_e);const Qe=M.textures[Ce],ke=Qe.format,Ue=Qe.type;if(!k.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!k.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const je=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,je),R.bufferData(R.PIXEL_PACK_BUFFER,oe.byteLength,R.STREAM_READ),M.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ce),R.readPixels(N,q,X,G,Be.convert(ke),Be.convert(Ue),0);const ot=y!==null?ne.get(y).__webglFramebuffer:null;ee.bindFramebuffer(R.FRAMEBUFFER,ot);const gt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await mu(R,gt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,je),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,oe),R.deleteBuffer(je),R.deleteSync(gt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,q=0){const X=Math.pow(2,-q),G=Math.floor(M.image.width*X),oe=Math.floor(M.image.height*X),pe=N!==null?N.x:0,Ce=N!==null?N.y:0;me.setTexture2D(M,0),R.copyTexSubImage2D(R.TEXTURE_2D,q,0,0,pe,Ce,G,oe),ee.unbindTexture()};const df=R.createFramebuffer(),pf=R.createFramebuffer();this.copyTextureToTexture=function(M,N,q=null,X=null,G=0,oe=null){oe===null&&(G!==0?(Yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=G,G=0):oe=0);let pe,Ce,_e,Qe,ke,Ue,je,ot,gt;const ht=M.isCompressedTexture?M.mipmaps[oe]:M.image;if(q!==null)pe=q.max.x-q.min.x,Ce=q.max.y-q.min.y,_e=q.isBox3?q.max.z-q.min.z:1,Qe=q.min.x,ke=q.min.y,Ue=q.isBox3?q.min.z:0;else{const ln=Math.pow(2,-G);pe=Math.floor(ht.width*ln),Ce=Math.floor(ht.height*ln),M.isDataArrayTexture?_e=ht.depth:M.isData3DTexture?_e=Math.floor(ht.depth*ln):_e=1,Qe=0,ke=0,Ue=0}X!==null?(je=X.x,ot=X.y,gt=X.z):(je=0,ot=0,gt=0);const ct=Be.convert(N.format),Pe=Be.convert(N.type);let dt;N.isData3DTexture?(me.setTexture3D(N,0),dt=R.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(me.setTexture2DArray(N,0),dt=R.TEXTURE_2D_ARRAY):(me.setTexture2D(N,0),dt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,N.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,N.unpackAlignment);const it=R.getParameter(R.UNPACK_ROW_LENGTH),Zt=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Li=R.getParameter(R.UNPACK_SKIP_PIXELS),$t=R.getParameter(R.UNPACK_SKIP_ROWS),gr=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,ht.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ht.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Qe),R.pixelStorei(R.UNPACK_SKIP_ROWS,ke),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ue);const pt=M.isDataArrayTexture||M.isData3DTexture,cn=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){const ln=ne.get(M),Gt=ne.get(N),jt=ne.get(ln.__renderTarget),lo=ne.get(Gt.__renderTarget);ee.bindFramebuffer(R.READ_FRAMEBUFFER,jt.__webglFramebuffer),ee.bindFramebuffer(R.DRAW_FRAMEBUFFER,lo.__webglFramebuffer);for(let ci=0;ci<_e;ci++)pt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ne.get(M).__webglTexture,G,Ue+ci),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ne.get(N).__webglTexture,oe,gt+ci)),R.blitFramebuffer(Qe,ke,pe,Ce,je,ot,pe,Ce,R.DEPTH_BUFFER_BIT,R.NEAREST);ee.bindFramebuffer(R.READ_FRAMEBUFFER,null),ee.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(G!==0||M.isRenderTargetTexture||ne.has(M)){const ln=ne.get(M),Gt=ne.get(N);ee.bindFramebuffer(R.READ_FRAMEBUFFER,df),ee.bindFramebuffer(R.DRAW_FRAMEBUFFER,pf);for(let jt=0;jt<_e;jt++)pt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ln.__webglTexture,G,Ue+jt):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ln.__webglTexture,G),cn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Gt.__webglTexture,oe,gt+jt):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Gt.__webglTexture,oe),G!==0?R.blitFramebuffer(Qe,ke,pe,Ce,je,ot,pe,Ce,R.COLOR_BUFFER_BIT,R.NEAREST):cn?R.copyTexSubImage3D(dt,oe,je,ot,gt+jt,Qe,ke,pe,Ce):R.copyTexSubImage2D(dt,oe,je,ot,Qe,ke,pe,Ce);ee.bindFramebuffer(R.READ_FRAMEBUFFER,null),ee.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else cn?M.isDataTexture||M.isData3DTexture?R.texSubImage3D(dt,oe,je,ot,gt,pe,Ce,_e,ct,Pe,ht.data):N.isCompressedArrayTexture?R.compressedTexSubImage3D(dt,oe,je,ot,gt,pe,Ce,_e,ct,ht.data):R.texSubImage3D(dt,oe,je,ot,gt,pe,Ce,_e,ct,Pe,ht):M.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,oe,je,ot,pe,Ce,ct,Pe,ht.data):M.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,oe,je,ot,ht.width,ht.height,ct,ht.data):R.texSubImage2D(R.TEXTURE_2D,oe,je,ot,pe,Ce,ct,Pe,ht);R.pixelStorei(R.UNPACK_ROW_LENGTH,it),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Zt),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Li),R.pixelStorei(R.UNPACK_SKIP_ROWS,$t),R.pixelStorei(R.UNPACK_SKIP_IMAGES,gr),oe===0&&N.generateMipmaps&&R.generateMipmap(dt),ee.unbindTexture()},this.initRenderTarget=function(M){ne.get(M).__webglFramebuffer===void 0&&me.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?me.setTextureCube(M,0):M.isData3DTexture?me.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?me.setTexture2DArray(M,0):me.setTexture2D(M,0),ee.unbindTexture()},this.resetState=function(){B=0,w=0,y=null,ee.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}class Xm{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(e){if(!this.workers[e]){const t=this.workerCreator();t.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){const i=this.workersResolve[e];if(i&&i(t),this.queue.length){const{resolve:r,msg:s,transfer:o}=this.queue.shift();this.workersResolve[e]=r,this.workers[e].postMessage(s,o)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(i=>{const r=this._getIdleWorker();r!==-1?(this._initWorker(r),this.workerStatus|=1<<r,this.workersResolve[r]=i,this.workers[r].postMessage(e,t)):this.queue.push({resolve:i,msg:e,transfer:t})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}}const Ym=0,fl=2,Jm=1,ul=2,Km=0,jm=1,Zm=10,$m=0,nA=9,iA=15,rA=16,sA=22,oA=37,aA=43,cA=76,lA=83,AA=97,fA=100,uA=103,hA=109,dA=122,pA=123,gA=131,mA=132,EA=133,_A=134,xA=137,vA=138,CA=139,IA=140,SA=141,MA=142,yA=145,wA=146,BA=148,bA=152,TA=157,RA=158,DA=165,UA=166,LA=1000054e3,PA=1000054001,FA=1000054004,QA=1000054005,$a=1000066e3,NA=1000066004;class Ir{constructor(e,t,i,r){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(e.buffer,e.byteOffset+t,i),this._littleEndian=r,this._offset=0}_nextUint8(){const e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){const e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){const e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){const e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){const e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint8Array(e){const t=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,e);return this._offset+=e,t}_skip(e){return this._offset+=e,this}_scan(e,t=0){const i=this._offset;let r=0;for(;this._dataView.getUint8(this._offset)!==t&&r<e;)r++,this._offset++;return r<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+i,r)}}const kt=[171,75,84,88,32,50,48,187,13,10,26,10];function hl(n){return new TextDecoder().decode(n)}function e0(n){const e=new Uint8Array(n.buffer,n.byteOffset,kt.length);if(e[0]!==kt[0]||e[1]!==kt[1]||e[2]!==kt[2]||e[3]!==kt[3]||e[4]!==kt[4]||e[5]!==kt[5]||e[6]!==kt[6]||e[7]!==kt[7]||e[8]!==kt[8]||e[9]!==kt[9]||e[10]!==kt[10]||e[11]!==kt[11])throw new Error("Missing KTX 2.0 identifier.");const t={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},i=17*Uint32Array.BYTES_PER_ELEMENT,r=new Ir(n,kt.length,i,!0);t.vkFormat=r._nextUint32(),t.typeSize=r._nextUint32(),t.pixelWidth=r._nextUint32(),t.pixelHeight=r._nextUint32(),t.pixelDepth=r._nextUint32(),t.layerCount=r._nextUint32(),t.faceCount=r._nextUint32(),t.levelCount=r._nextUint32(),t.supercompressionScheme=r._nextUint32();const s=r._nextUint32(),o=r._nextUint32(),a=r._nextUint32(),l=r._nextUint32(),c=r._nextUint64(),A=r._nextUint64(),f=3*Math.max(t.levelCount,1)*8,d=new Ir(n,kt.length+i,f,!0);for(let K=0,re=Math.max(t.levelCount,1);K<re;K++)t.levels.push({levelData:new Uint8Array(n.buffer,n.byteOffset+d._nextUint64(),d._nextUint64()),uncompressedByteLength:d._nextUint64()});const g=new Ir(n,s,o,!0);g._skip(4);const E=g._nextUint16(),p=g._nextUint16(),h=g._nextUint16(),u=g._nextUint16(),v={vendorId:E,descriptorType:p,versionNumber:h,colorModel:g._nextUint8(),colorPrimaries:g._nextUint8(),transferFunction:g._nextUint8(),flags:g._nextUint8(),texelBlockDimension:[g._nextUint8(),g._nextUint8(),g._nextUint8(),g._nextUint8()],bytesPlane:[g._nextUint8(),g._nextUint8(),g._nextUint8(),g._nextUint8(),g._nextUint8(),g._nextUint8(),g._nextUint8(),g._nextUint8()],samples:[]},C=(u/4-6)/4;for(let K=0;K<C;K++){const re={bitOffset:g._nextUint16(),bitLength:g._nextUint8(),channelType:g._nextUint8(),samplePosition:[g._nextUint8(),g._nextUint8(),g._nextUint8(),g._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&re.channelType?(re.sampleLower=g._nextInt32(),re.sampleUpper=g._nextInt32()):(re.sampleLower=g._nextUint32(),re.sampleUpper=g._nextUint32()),v.samples[K]=re}t.dataFormatDescriptor.length=0,t.dataFormatDescriptor.push(v);const m=new Ir(n,a,l,!0);for(;m._offset<l;){const K=m._nextUint32(),re=m._scan(K),xe=hl(re);if(t.keyValue[xe]=m._nextUint8Array(K-re.byteLength-1),xe.match(/^ktx/i)){const De=hl(t.keyValue[xe]);t.keyValue[xe]=De.substring(0,De.lastIndexOf("\0"))}m._skip(K%4?4-K%4:0)}if(A<=0)return t;const S=new Ir(n,c,A,!0),B=S._nextUint16(),w=S._nextUint16(),y=S._nextUint32(),x=S._nextUint32(),_=S._nextUint32(),T=S._nextUint32(),D=[];for(let K=0,re=Math.max(t.levelCount,1);K<re;K++)D.push({imageFlags:S._nextUint32(),rgbSliceByteOffset:S._nextUint32(),rgbSliceByteLength:S._nextUint32(),alphaSliceByteOffset:S._nextUint32(),alphaSliceByteLength:S._nextUint32()});const U=c+S._offset,L=U+y,Q=L+x,P=Q+_,J=new Uint8Array(n.buffer,n.byteOffset+U,y),O=new Uint8Array(n.buffer,n.byteOffset+L,x),z=new Uint8Array(n.buffer,n.byteOffset+Q,_),W=new Uint8Array(n.buffer,n.byteOffset+P,T);return t.globalData={endpointCount:B,selectorCount:w,imageDescs:D,endpointsData:J,selectorsData:O,tablesData:z,extendedData:W},t}let ko,On,Ta;const Ho={env:{emscripten_notify_memory_growth:function(n){Ta=new Uint8Array(On.exports.memory.buffer)}}};class t0{init(){return ko||(ko=typeof fetch<"u"?fetch("data:application/wasm;base64,"+dl).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,Ho)).then(this._init):WebAssembly.instantiate(Buffer.from(dl,"base64"),Ho).then(this._init),ko)}_init(e){On=e.instance,Ho.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!On)throw new Error("ZSTDDecoder: Await .init() before decoding.");const i=e.byteLength,r=On.exports.malloc(i);Ta.set(e,r),t=t||Number(On.exports.ZSTD_findDecompressedSize(r,i));const s=On.exports.malloc(t),o=On.exports.ZSTD_decompress(s,t,r,i),a=Ta.slice(s,s+o);return On.exports.free(r),On.exports.free(s),a}}const dl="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",n0="display-p3",i0="display-p3-linear";({...nt.spaces[qt]});const zo=new WeakMap;let Vo=0,Wo;class un extends io{constructor(e){super(e),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Xm,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(e){return this.transcoderPath=e,this}setWorkerLimit(e){return this.workerPool.setWorkerLimit(e),this}async detectSupportAsync(e){return this.workerConfig={astcSupported:await e.hasFeatureAsync("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:await e.hasFeatureAsync("texture-compression-etc2"),etc2Supported:await e.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await e.hasFeatureAsync("texture-compression-bc"),bptcSupported:await e.hasFeatureAsync("texture-compression-bc"),pvrtcSupported:await e.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(e){return e.isWebGPURenderer===!0?this.workerConfig={astcSupported:e.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:e.hasFeature("texture-compression-etc2"),etc2Supported:e.hasFeature("texture-compression-etc2"),dxtSupported:e.hasFeature("texture-compression-bc"),bptcSupported:e.hasFeature("texture-compression-bc"),pvrtcSupported:e.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:e.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:e.extensions.has("WEBGL_compressed_texture_astc")&&e.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:e.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:e.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:e.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:e.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:e.extensions.has("WEBGL_compressed_texture_pvrtc")||e.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){const e=new Ds(this.manager);e.setPath(this.transcoderPath),e.setWithCredentials(this.withCredentials);const t=e.loadAsync("basis_transcoder.js"),i=new Ds(this.manager);i.setPath(this.transcoderPath),i.setResponseType("arraybuffer"),i.setWithCredentials(this.withCredentials);const r=i.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([t,r]).then(([s,o])=>{const a=un.BasisWorker.toString(),l=["/* constants */","let _EngineFormat = "+JSON.stringify(un.EngineFormat),"let _EngineType = "+JSON.stringify(un.EngineType),"let _TranscoderFormat = "+JSON.stringify(un.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(un.BasisFormat),"/* basis_transcoder.js */",s,"/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([l])),this.transcoderBinary=o,this.workerPool.setWorkerCreator(()=>{const c=new Worker(this.workerSourceURL),A=this.transcoderBinary.slice(0);return c.postMessage({type:"init",config:this.workerConfig,transcoderBinary:A},[A]),c})}),Vo>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Vo++}return this.transcoderPending}load(e,t,i,r){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");const s=new Ds(this.manager);s.setPath(this.path),s.setCrossOrigin(this.crossOrigin),s.setWithCredentials(this.withCredentials),s.setResponseType("arraybuffer"),s.load(e,o=>{this.parse(o,t,r)},i,r)}parse(e,t,i){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(zo.has(e))return zo.get(e).promise.then(t).catch(i);this._createTexture(e).then(r=>t?t(r):null).catch(i)}_createTextureFrom(e,t){const{type:i,error:r,data:{faces:s,width:o,height:a,format:l,type:c,dfdFlags:A}}=e;if(i==="error")return Promise.reject(r);let f;if(t.faceCount===6)f=new ju(s,l,c);else{const d=s[0].mipmaps;f=t.layerCount>1?new Ku(d,o,a,t.layerCount,l,c):new no(d,o,a,l,c)}return f.minFilter=s[0].mipmaps.length===1?xt:Bn,f.magFilter=xt,f.generateMipmaps=!1,f.needsUpdate=!0,f.colorSpace=OA(t),f.premultiplyAlpha=!!(A&Jm),f}async _createTexture(e,t={}){const i=e0(new Uint8Array(e)),r=i.vkFormat===$a&&i.dataFormatDescriptor[0].colorModel===167;if(!(i.vkFormat===$m||r&&!this.workerConfig.astcHDRSupported))return s0(i);const o=t,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:e,taskConfig:o},[e])).then(l=>this._createTextureFrom(l.data,i));return zo.set(e,{promise:a}),a}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Vo--}}un.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};un.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};un.EngineFormat={RGBAFormat:wt,RGBA_ASTC_4x4_Format:Bi,RGB_BPTC_UNSIGNED_Format:Os,RGBA_BPTC_Format:lr,RGBA_ETC2_EAC_Format:qr,RGBA_PVRTC_4BPPV1_Format:cr,RGBA_S3TC_DXT5_Format:Tr,RGB_ETC1_Format:Ns,RGB_ETC2_Format:Wr,RGB_PVRTC_4BPPV1_Format:Qs,RGBA_S3TC_DXT1_Format:wi};un.EngineType={UnsignedByteType:Ye,HalfFloatType:Rt,FloatType:yt};un.BasisWorker=function(){let n,e,t;const i=_EngineFormat,r=_EngineType,s=_TranscoderFormat,o=_BasisFormat;self.addEventListener("message",function(E){const p=E.data;switch(p.type){case"init":n=p.config,a(p.transcoderBinary);break;case"transcode":e.then(()=>{try{const{faces:h,buffers:u,width:v,height:C,hasAlpha:m,format:S,type:B,dfdFlags:w}=l(p.buffer);self.postMessage({type:"transcode",id:p.id,data:{faces:h,width:v,height:C,hasAlpha:m,format:S,type:B,dfdFlags:w}},u)}catch(h){console.error(h),self.postMessage({type:"error",id:p.id,error:h.message})}});break}});function a(E){e=new Promise(p=>{t={wasmBinary:E,onRuntimeInitialized:p},BASIS(t)}).then(()=>{t.initializeBasis(),t.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function l(E){const p=new t.KTX2File(new Uint8Array(E));function h(){p.close(),p.delete()}if(!p.isValid())throw h(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let u;if(p.isUASTC())u=o.UASTC;else if(p.isETC1S())u=o.ETC1S;else if(p.isHDR())u=o.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");const v=p.getWidth(),C=p.getHeight(),m=p.getLayers()||1,S=p.getLevels(),B=p.getFaces(),w=p.getHasAlpha(),y=p.getDFDFlags(),{transcoderFormat:x,engineFormat:_,engineType:T}=f(u,v,C,w);if(!v||!C||!S)throw h(),new Error("THREE.KTX2Loader:	Invalid texture");if(!p.startTranscoding())throw h(),new Error("THREE.KTX2Loader: .startTranscoding failed");const D=[],U=[];for(let L=0;L<B;L++){const Q=[];for(let P=0;P<S;P++){const J=[];let O,z;for(let K=0;K<m;K++){const re=p.getImageLevelInfo(P,K,L);L===0&&P===0&&K===0&&(re.origWidth%4!==0||re.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),S>1?(O=re.origWidth,z=re.origHeight):(O=re.width,z=re.height);let xe=new Uint8Array(p.getImageTranscodedSizeInBytes(P,K,0,x));const De=p.transcodeImage(xe,P,K,L,x,0,-1,-1);if(T===r.HalfFloatType&&(xe=new Uint16Array(xe.buffer,xe.byteOffset,xe.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!De)throw h(),new Error("THREE.KTX2Loader: .transcodeImage failed.");J.push(xe)}const W=g(J);Q.push({data:W,width:O,height:z}),U.push(W.buffer)}D.push({mipmaps:Q,width:v,height:C,format:_,type:T})}return h(),{faces:D,buffers:U,width:v,height:C,hasAlpha:w,dfdFlags:y,format:_,type:T}}const c=[{if:"astcSupported",basisFormat:[o.UASTC],transcoderFormat:[s.ASTC_4x4,s.ASTC_4x4],engineFormat:[i.RGBA_ASTC_4x4_Format,i.RGBA_ASTC_4x4_Format],engineType:[r.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[s.BC7_M5,s.BC7_M5],engineFormat:[i.RGBA_BPTC_Format,i.RGBA_BPTC_Format],engineType:[r.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[s.BC1,s.BC3],engineFormat:[i.RGBA_S3TC_DXT1_Format,i.RGBA_S3TC_DXT5_Format],engineType:[r.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[s.ETC1,s.ETC2],engineFormat:[i.RGB_ETC2_Format,i.RGBA_ETC2_EAC_Format],engineType:[r.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[s.ETC1],engineFormat:[i.RGB_ETC1_Format],engineType:[r.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[s.PVRTC1_4_RGB,s.PVRTC1_4_RGBA],engineFormat:[i.RGB_PVRTC_4BPPV1_Format,i.RGBA_PVRTC_4BPPV1_Format],engineType:[r.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[o.UASTC_HDR],transcoderFormat:[s.BC6H],engineFormat:[i.RGB_BPTC_UNSIGNED_Format],engineType:[r.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[s.RGBA32,s.RGBA32],engineFormat:[i.RGBAFormat,i.RGBAFormat],engineType:[r.UnsignedByteType,r.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[s.RGBA_HALF],engineFormat:[i.RGBAFormat],engineType:[r.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],A={[o.ETC1S]:c.filter(E=>E.basisFormat.includes(o.ETC1S)).sort((E,p)=>E.priorityUASTC-p.priorityUASTC),[o.UASTC]:c.filter(E=>E.basisFormat.includes(o.UASTC)).sort((E,p)=>E.priorityUASTC-p.priorityUASTC),[o.UASTC_HDR]:c.filter(E=>E.basisFormat.includes(o.UASTC_HDR)).sort((E,p)=>E.priorityHDR-p.priorityHDR)};function f(E,p,h,u){const v=A[E];for(let C=0;C<v.length;C++){const m=v[C];if(m.if&&!n[m.if]||!m.basisFormat.includes(E)||u&&m.transcoderFormat.length<2||m.needsPowerOfTwo&&!(d(p)&&d(h)))continue;const S=m.transcoderFormat[u?1:0],B=m.engineFormat[u?1:0],w=m.engineType[0];return{transcoderFormat:S,engineFormat:B,engineType:w}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function d(E){return E<=2?!0:(E&E-1)===0&&E!==0}function g(E){if(E.length===1)return E[0];let p=0;for(let v=0;v<E.length;v++){const C=E[v];p+=C.byteLength}const h=new Uint8Array(p);let u=0;for(let v=0;v<E.length;v++){const C=E[v];h.set(C,u),u+=C.byteLength}return h}};const r0=new Set([wt,kr,Ii,jn]),qo={[hA]:wt,[uA]:Ii,[fA]:jn,[AA]:wt,[lA]:Ii,[cA]:jn,[aA]:wt,[oA]:wt,[sA]:Ii,[rA]:Ii,[iA]:jn,[nA]:jn,[pA]:kr,[dA]:kr,[bA]:qr,[BA]:Wr,[$a]:Bi,[RA]:Bi,[TA]:Bi,[NA]:rr,[UA]:rr,[DA]:rr,[_A]:wi,[EA]:wi,[mA]:nr,[gA]:nr,[vA]:ir,[xA]:ir,[IA]:ks,[CA]:Gs,[MA]:zs,[SA]:Hs,[wA]:lr,[yA]:lr,[QA]:cr,[PA]:cr,[FA]:Vr,[LA]:Vr},Ki={[hA]:yt,[uA]:yt,[fA]:yt,[AA]:Rt,[lA]:Rt,[cA]:Rt,[aA]:Ye,[oA]:Ye,[sA]:Ye,[rA]:Ye,[iA]:Ye,[nA]:Ye,[pA]:$s,[dA]:eo,[bA]:Ye,[BA]:Ye,[$a]:Rt,[RA]:Ye,[TA]:Ye,[NA]:Rt,[UA]:Ye,[DA]:Ye,[_A]:Ye,[EA]:Ye,[mA]:Ye,[gA]:Ye,[vA]:Ye,[xA]:Ye,[IA]:Ye,[CA]:Ye,[MA]:Ye,[SA]:Ye,[wA]:Ye,[yA]:Ye,[QA]:Ye,[PA]:Ye,[FA]:Ye,[LA]:Ye};async function s0(n){const{vkFormat:e}=n;if(qo[e]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+e);Ki[e]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+e);let t;n.supercompressionScheme===fl&&(Wo||(Wo=new Promise(async o=>{const a=new t0;await a.init(),o(a)})),t=await Wo);const i=[];for(let o=0;o<n.levels.length;o++){const a=Math.max(1,n.pixelWidth>>o),l=Math.max(1,n.pixelHeight>>o),c=n.pixelDepth?Math.max(1,n.pixelDepth>>o):0,A=n.levels[o];let f;if(n.supercompressionScheme===Ym)f=A.levelData;else if(n.supercompressionScheme===fl)f=t.decode(A.levelData,A.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let d;Ki[e]===yt?d=new Float32Array(f.buffer,f.byteOffset,f.byteLength/Float32Array.BYTES_PER_ELEMENT):Ki[e]===Rt?d=new Uint16Array(f.buffer,f.byteOffset,f.byteLength/Uint16Array.BYTES_PER_ELEMENT):Ki[e]===$s||Ki[e]===eo?d=new Uint32Array(f.buffer,f.byteOffset,f.byteLength/Uint32Array.BYTES_PER_ELEMENT):d=f,i.push({data:d,width:a,height:l,depth:c})}const r=n.levelCount===0||i.length>1;let s;if(r0.has(qo[e]))s=n.pixelDepth===0?new to(i[0].data,n.pixelWidth,n.pixelHeight):new Gl(i[0].data,n.pixelWidth,n.pixelHeight,n.pixelDepth),s.minFilter=r?Rl:Kt,s.magFilter=Kt,s.generateMipmaps=n.levelCount===0;else{if(n.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");s=new no(i,n.pixelWidth,n.pixelHeight),s.minFilter=r?Bn:xt,s.magFilter=xt}return s.mipmaps=i,s.type=Ki[e],s.format=qo[e],s.colorSpace=OA(n),s.needsUpdate=!0,Promise.resolve(s)}function OA(n){const e=n.dataFormatDescriptor[0];return e.colorPrimaries===jm?e.transferFunction===ul?qt:Vn:e.colorPrimaries===Zm?e.transferFunction===ul?n0:i0:(e.colorPrimaries===Km||console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${e.colorPrimaries}"`),yn)}class o0 extends ih{constructor(e){super(e),this.type=Rt}parse(e){const o=function(y,x){switch(y){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(x||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(x||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(x||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(x||""))}},f=function(y,x,_){x=x||1024;let D=y.pos,U=-1,L=0,Q="",P=String.fromCharCode.apply(null,new Uint16Array(y.subarray(D,D+128)));for(;0>(U=P.indexOf(`
`))&&L<x&&D<y.byteLength;)Q+=P,L+=P.length,D+=128,P+=String.fromCharCode.apply(null,new Uint16Array(y.subarray(D,D+128)));return-1<U?(y.pos+=L+U+1,Q+P.slice(0,U)):!1},d=function(y){const x=/^#\?(\S+)/,_=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,T=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*FORMAT=(\S+)\s*$/,U=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,L={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let Q,P;for((y.pos>=y.byteLength||!(Q=f(y)))&&o(1,"no header found"),(P=Q.match(x))||o(3,"bad initial token"),L.valid|=1,L.programtype=P[1],L.string+=Q+`
`;Q=f(y),Q!==!1;){if(L.string+=Q+`
`,Q.charAt(0)==="#"){L.comments+=Q+`
`;continue}if((P=Q.match(_))&&(L.gamma=parseFloat(P[1])),(P=Q.match(T))&&(L.exposure=parseFloat(P[1])),(P=Q.match(D))&&(L.valid|=2,L.format=P[1]),(P=Q.match(U))&&(L.valid|=4,L.height=parseInt(P[1],10),L.width=parseInt(P[2],10)),L.valid&2&&L.valid&4)break}return L.valid&2||o(3,"missing format specifier"),L.valid&4||o(3,"missing image size specifier"),L},g=function(y,x,_){const T=x;if(T<8||T>32767||y[0]!==2||y[1]!==2||y[2]&128)return new Uint8Array(y);T!==(y[2]<<8|y[3])&&o(3,"wrong scanline width");const D=new Uint8Array(4*x*_);D.length||o(4,"unable to allocate buffer space");let U=0,L=0;const Q=4*T,P=new Uint8Array(4),J=new Uint8Array(Q);let O=_;for(;O>0&&L<y.byteLength;){L+4>y.byteLength&&o(1),P[0]=y[L++],P[1]=y[L++],P[2]=y[L++],P[3]=y[L++],(P[0]!=2||P[1]!=2||(P[2]<<8|P[3])!=T)&&o(3,"bad rgbe scanline format");let z=0,W;for(;z<Q&&L<y.byteLength;){W=y[L++];const re=W>128;if(re&&(W-=128),(W===0||z+W>Q)&&o(3,"bad scanline data"),re){const xe=y[L++];for(let De=0;De<W;De++)J[z++]=xe}else J.set(y.subarray(L,L+W),z),z+=W,L+=W}const K=T;for(let re=0;re<K;re++){let xe=0;D[U]=J[re+xe],xe+=T,D[U+1]=J[re+xe],xe+=T,D[U+2]=J[re+xe],xe+=T,D[U+3]=J[re+xe],U+=4}O--}return D},E=function(y,x,_,T){const D=y[x+3],U=Math.pow(2,D-128)/255;_[T+0]=y[x+0]*U,_[T+1]=y[x+1]*U,_[T+2]=y[x+2]*U,_[T+3]=1},p=function(y,x,_,T){const D=y[x+3],U=Math.pow(2,D-128)/255;_[T+0]=gs.toHalfFloat(Math.min(y[x+0]*U,65504)),_[T+1]=gs.toHalfFloat(Math.min(y[x+1]*U,65504)),_[T+2]=gs.toHalfFloat(Math.min(y[x+2]*U,65504)),_[T+3]=gs.toHalfFloat(1)},h=new Uint8Array(e);h.pos=0;const u=d(h),v=u.width,C=u.height,m=g(h.subarray(h.pos),v,C);let S,B,w;switch(this.type){case yt:w=m.length/4;const y=new Float32Array(w*4);for(let _=0;_<w;_++)E(m,_*4,y,_*4);S=y,B=yt;break;case Rt:w=m.length/4;const x=new Uint16Array(w*4);for(let _=0;_<w;_++)p(m,_*4,x,_*4);S=x,B=Rt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:v,height:C,data:S,header:u.string,gamma:u.gamma,exposure:u.exposure,type:B}}setDataType(e){return this.type=e,this}load(e,t,i,r){function s(o,a){switch(o.type){case yt:case Rt:o.colorSpace=Vn,o.minFilter=xt,o.magFilter=xt,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,s,i,r)}}const Xo="./sample-assets/",a0=()=>new Promise(n=>requestAnimationFrame(n));async function c0(n,e){const t=await fetch(Xo+"index.json",{cache:"no-cache"});if(!t.ok)throw Error("未找到样板区资源清单");const i=await t.json(),s=await globalThis.caches?.open("huayuan-town-b").catch(()=>null),o=new Map,a=new Map,l={network:0,cached:0,hits:0,released:0,ktx:0},c=v=>Xo+v+"?v="+i.files[v].v;if(s){const v=new Set(Object.keys(i.files).map(C=>new URL(c(C),location.href).href));s.keys().then(C=>Promise.all(C.filter(m=>!v.has(m.url)).map(m=>s.delete(m)))).catch(()=>{})}const A=new un().setTranscoderPath(Xo).setWorkerLimit(e?1:2).detectSupport(n);async function f(v){return o.has(v)||o.set(v,(async()=>{const C=c(v);let m=await s?.match(C).catch(()=>null);if(m)l.hits++,l.cached+=i.files[v].bytes;else{if(m=await fetch(C),!m.ok)throw Error(v+" 加载失败 "+m.status);l.network+=i.files[v].bytes,s&&s.put(C,m.clone()).catch(()=>{})}const S=await m.arrayBuffer();if(S.byteLength!==i.files[v].bytes)throw await s?.delete(C),Error("文件不完整 "+v);return S})().finally(()=>o.delete(v))),o.get(v)}let d=0,g=Promise.resolve();function E(v){const C=g.then(async()=>(performance.now()-d>3&&(await a0(),d=performance.now()),v()));return g=C.catch(()=>{}),C}function p(v){const{name:C,flip:m=!0,space:S="",wrap:B=[1e3,1e3],repeat:w=[1,1],offset:y=[0,0]}=v,x=JSON.stringify([C,m,S,B,w,y]);let _=a.get(x);return _||(_={refs:0,bytes:0},a.set(x,_),_.ready=(async()=>{const T=await f(C);let D;if(C.endsWith(".ktx2"))D=await new Promise((U,L)=>A.parse(T,U,L)),l.ktx++,_.bytes=D.mipmaps.reduce((U,L)=>U+L.data.byteLength,0);else if(C.endsWith(".hdr")){const U=new o0().parse(T);D=new to(U.data,U.width,U.height,wt,U.type),D.mapping=Fs,D.minFilter=D.magFilter=xt,D.flipY=!0,D.colorSpace=Vn,_.bytes=U.data.byteLength}else{const U=await createImageBitmap(new Blob([T]),{imageOrientation:m?"flipY":"none",premultiplyAlpha:"none",colorSpaceConversion:"none"});D=new Ut(U),D.flipY=!1,_.bytes=Math.round(U.width*U.height*16/3)}return C.endsWith(".hdr")||(D.wrapS=B[0],D.wrapT=B[1],D.colorSpace=S,D.repeat.set(...w),D.offset.set(...y),D.anisotropy=Math.min(e?4:8,n.capabilities.getMaxAnisotropy())),D.name=C,D.needsUpdate=!0,await E(()=>n.initTexture(D)),D})()),_.refs++,{ready:_.ready,release:()=>{--_.refs===0&&(a.delete(x),_.ready.then(T=>{T.dispose(),T.image?.close?.()}).catch(()=>{}))}}}const h=(v,C={})=>p({name:v,...C}).ready;function u(){return[...a.values()].reduce((v,C)=>v+C.bytes,0)}return{index:i,read:f,acquire:p,fixed:h,enqueue:E,memory:u,count:l}}const ec=new Worker(new URL(""+new URL("mesh-worker-CfMsGQWZ.js",import.meta.url).href,import.meta.url),{type:"module"});let l0=0;const Jr=new Map;ec.onmessage=({data:{id:n,value:e,error:t}})=>{const i=Jr.get(n);Jr.delete(n),t?i.reject(Error(t)):i.resolve(e)};ec.onerror=n=>{for(const{reject:e}of Jr.values())e(Error(n.message));Jr.clear()};async function GA(n,e){const t=l0++,i=await new Promise((s,o)=>{Jr.set(t,{resolve:s,reject:o}),ec.postMessage({id:t,buffer:n},[n])}),r=[];for(const{indices:s,pos:o,normal:a,color:l,uv:c,finish:A}of i.geometry)await e.enqueue(()=>{const f=new an;f.setIndex(new Tt(s,1)),f.setAttribute("position",new Tt(o,3)),f.setAttribute("normal",new Tt(a,3,!0)),c&&f.setAttribute("uv",new Tt(c,2)),l&&f.setAttribute("color",new Tt(l,3,!0)),A&&f.setAttribute("finish",new Tt(A,2,!0)),f.computeBoundingBox(),f.computeBoundingSphere(),r.push(f)});return{...i,geometry:r}}const A0=["wetfront-albedo","powder-normal","rainbead-normal","frostfern-albedo"],f0=n=>Ql.clamp(n,0,1),Ts=(n,e,t)=>n+Math.sign(e-n)*Math.min(Math.abs(e-n),t),u0=`
varying vec3 wxPosition;
varying vec3 wxUp;
varying vec2 wxUv;
varying float wxHeight;
uniform vec4 wxState;
uniform float wxSeconds;
uniform float wxWind;
uniform float wxExposure;
uniform float wxGrass;
uniform float wxDrift;
uniform float wxDrip;
`,Ra=`uniform int wxCount;
uniform vec4 wxBox[6];
uniform vec4 wxOpening[6];
float wxReach(vec3 world){
  float exposed=wxExposure;
  for(int i=0;i<6;i++){
    if(i>=wxCount)break;
    vec4 roof=wxBox[i];
    vec4 hole=wxOpening[i];
    if(world.y>=hole.w)continue;
    vec2 d=abs(world.xz-roof.xy)-roof.zw;
    float edge=smoothstep(-.37,.04,max(d.x,d.y));
    float doorway=hole.z>0.?.62*(1.-smoothstep(.0,hole.z,distance(world.xz,hole.xy))):0.;
    exposed=min(exposed,max(edge,doorway));
  }
  return exposed;
}
`,h0=`
varying vec3 wxPosition;
varying vec3 wxUp;
varying vec2 wxUv;
varying float wxHeight;
uniform vec4 wxState;
uniform float wxSeconds;
uniform float wxExposure;
uniform vec4 wxResponse; // wet darkening, snow adhesion, glass, open water
uniform float wxGrass;
uniform float wxLayer;
uniform float wxEffect;
uniform sampler2D wxPool;
uniform sampler2D wxGrain;
uniform sampler2D wxDrops;
uniform sampler2D wxFrost;
uniform float wxRoad;
${Ra}
float wxHash(vec2 p) {
  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));
  q+=dot(q,q.yzx+19.19);
  return fract((q.x+q.y)*q.z);
}
vec3 wxRing(vec2 uv, float sec) {
  vec2 tile=floor(uv);
  float random=wxHash(tile);
  vec2 offset=fract(uv)-.5+vec2(random-.5,wxHash(tile+27.)-.5)*.19;
  float dist=length(offset)+.0001;
  float t=fract(sec*1.45+random*11.);
  float delta=dist-t*.39;
  float wave=exp(-delta*delta*470.)*(1.-t)*smoothstep(.0,.085,t);
  return vec3(normalize(offset+vec2(.00001))*cos(155.*delta)*wave,wave);
}
`,d0=`
  wxUv=uv;
  wxHeight=position.y;
  wxUp=inverseTransformDirection(normalize(transformedNormal),viewMatrix);
  if(wxDrip>0.){
    #ifdef USE_MAP
      vMapUv.y+=wxSeconds*wxDrip;
    #endif
    #ifdef USE_NORMALMAP
      vNormalMapUv.y+=wxSeconds*wxDrip;
    #endif
    #ifdef USE_ROUGHNESSMAP
      vRoughnessMapUv.y+=wxSeconds*wxDrip;
    #endif
  }
  vec4 wxBefore=vec4(transformed,1.);
  #ifdef USE_INSTANCING
    wxBefore=instanceMatrix*wxBefore;
  #endif
  float reach=wxReach((modelMatrix*wxBefore).xyz);
  if(wxWind>0. && reach>0.){
    float phase=wxSeconds*4.+position.x*5.+position.z*2.;
    float flex=wxGrass>.5?max(0.,position.y):max(0.,1.-uv.y);
    transformed.x+=sin(phase)*flex*wxWind*(wxState.x+.6*wxState.y)*reach;
    transformed.y-=flex*wxGrass*wxState.w*.31*reach;
  }
  if(wxDrift>0.&&reach>0.){
    transformed+=objectNormal*wxDrift*wxState.w*smoothstep(.4,.99,wxUp.y)*reach;
  }
  #include <project_vertex>
  wxPosition=(vec4(mvPosition.xyz,1.)*viewMatrix).xyz;
  wxPosition+=cameraPosition;
`,p0=`
  float wxIce=0.;
  float wxCover=0.;
  float wxWet=0.;
  float wxWetPool=0.;
  float wxGlaze=0.;
  vec3 wxGeo=normalize(wxUp);
  vec2 wxRipple=vec2(0.);
  vec2 wxCrystal=vec2(0.);
  float wxAccess=wxReach(wxPosition);
  float wxOpen=wxResponse.w;
  float wxGlass=wxResponse.z;
  if(wxEffect>=1. && wxEffect<=3.){
    vec3 rings=wxRing(wxUv*5.,wxSeconds)+wxRing(wxUv*7.+.59,wxSeconds*.85);
    if(wxEffect==3.){
      float mask=texture2D(wxPool,wxUv).a;
      diffuseColor.a=opacity*smoothstep(.36,.54,mask+.105*sin(wxSeconds*.79));
    }else{
      diffuseColor.a=opacity*clamp(diffuseColor.a*.41+rings.z*1.33,.0,1.);
    }
    normal=normalize(normal+vec3(rings.xy*.56,0.));
    if(wxEffect==2.){
      wxGlaze+=.5*rings.z;
      diffuseColor.rgb*=vec3(.4,.68,.79);
      diffuseColor.a=opacity*min(1.,.34+.55*diffuseColor.a+rings.z*.4);
    }
  }
  if(wxAccess>.0&&dot(wxState,vec4(1.))>.00001){
    float wxTop=smoothstep(.12,.93,wxGeo.y);
    float wxSide=1.-abs(wxGeo.y);
    vec2 wxGround=wxPosition.xz;
    vec2 wxPlane=abs(wxGeo.x)>.65?wxPosition.zy:wxPosition.xy;
    vec2 wxCoord=mix(wxPlane,wxGround,smoothstep(.42,.86,abs(wxGeo.y)));
    float wxNoise=texture2D(wxPool,wxCoord*.54).a;
    float wxFringe=texture2D(wxPool,wxCoord*2.7+vec2(.26,.71)).a;
    float roughPatch=.69*wxNoise+.31*wxFringe;
    float wxRain=wxState.x*wxAccess;
    float wxSnow=wxState.w*wxAccess;
    float wxDamp=wxState.z*wxAccess;
    float wxRun=texture2D(wxPool,wxPlane*vec2(7.,.59)-vec2(0.,-wxSeconds*.16)).a;
    float wxFilm=clamp(wxDamp*(.68+wxTop*.57+wxSide*wxRun*.59),.0,1.);
    wxWet=wxFilm*smoothstep(.0,.33,wxDamp*.78+roughPatch*.31-.14);
    wxWetPool=wxTop*smoothstep(.927,1.06,wxDamp*.64+roughPatch*.55)*wxDamp;
    if(wxSnow>0.){
      wxCrystal=texture2D(wxGrain,wxCoord*1.47).rg*2.-1.;
      float top=wxTop;
      if(wxGrass>.5) top=clamp(.19+wxHeight*1.92+wxGeo.y*.19,.0,1.);
      float edge=abs(fract(wxUv.y)-.5)*2.;
      float rim=smoothstep(.84,1.,edge);
      float mass=wxSnow*(.86*top+.21+.16*wxSide*rim+.38*roughPatch);
      wxCover=smoothstep(.65,1.29,mass+.28*roughPatch+wxCrystal.x*.25)*wxResponse.y;
      if(wxRoad>.5){
        float lane=(abs(mod(wxGround.x+.04*sin(4.*wxGround.y)+1.84,3.68)-1.84)-.79)*6.1;
        float wheel=1.-smoothstep(.71,1.1,abs(lane)+.27*wxFringe);
        float printTread=smoothstep(.25,.62,cos(70.*wxGround.y+3.*abs(lane)));
        wxCover*=1.-wheel*(.46+.24*printTread+.24*wxNoise);
        wxWet=max(wxWet,wheel*wxSnow);
      }
      if(wxGlass>.5){
        float fern=texture2D(wxFrost,wxUv).a;
        wxIce=wxSnow*clamp(fern*1.46+.11*roughPatch,.0,1.);
        wxCover=max(wxCover*.45,wxIce*.88);
      }
      if(wxOpen>.5){
        float bank=smoothstep(.56,.91,abs(fract(wxUv.x)-.5)*2.);
        wxIce=wxSnow*smoothstep(.41,.99,bank*.71+roughPatch*.52);
        wxCover=wxIce*(.38+.36*wxFringe);
      }
    }
    if(wxRain>0.){
      if(wxTop>.03||wxOpen>.5){
        vec3 wave=wxRing(wxGround*3.2,wxSeconds)+wxRing(wxGround*4.6+vec2(1.3,2.1),wxSeconds*.78);
        wxRipple+=wave.xy*wxRain*(.074+.29*wxWetPool+.36*wxOpen);
        wxGlaze+=wxRain*wave.z*(.084+.065*wxWetPool)*wxTop;
      }
      if(wxSide>.04){
        vec2 dropUv=wxPlane*vec2(.99,.73);
        dropUv.y+=wxSeconds*(.055+.21*wxGlass);
        vec2 drops=texture2D(wxDrops,dropUv).rg*2.-1.;
        drops*=.4+.67*smoothstep(.24,.81,wxRun);
        drops+=.46*(texture2D(wxDrops,wxPlane*1.42).rg*2.-1.);
        drops.x+=.32*wxGlass*(smoothstep(.61,.84,wxRun)-smoothstep(.88,.98,wxRun));
        wxRipple+=drops*wxRain*wxSide*(.42+1.4*wxGlass);
        wxGlaze+=length(drops)*wxRain*wxSide*(.14+.14*wxGlass);
      }
    }
    vec3 snowColour=vec3(.75,.837,.94)*(.72+.25*wxFringe+.29*wxCrystal.x+.08*wxNoise);
    diffuseColor.rgb*=1.-wxWet*wxResponse.x;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.04,.069,.082),wxWetPool*.43*(1.-wxOpen));
    diffuseColor.rgb=mix(diffuseColor.rgb,snowColour,wxCover);
    if(wxLayer>.5)diffuseColor.a*=1.-wxCover*.84;
    roughnessFactor=mix(roughnessFactor,max(.063,roughnessFactor*.32),wxWet*.93);
    roughnessFactor=mix(roughnessFactor,.058,wxWetPool);
    roughnessFactor=mix(roughnessFactor,.69+.13*wxFringe,wxCover);
    metalnessFactor*=1.-wxCover;
    vec3 geoView=normalize(mat3(viewMatrix)*wxGeo);
    normal=normalize(mix(normal,geoView,max(.64*wxCover,.88*wxWetPool)));
    vec3 disturbance=abs(wxGeo.y)>.5?vec3(wxRipple.x,0.,wxRipple.y):vec3(wxRipple,0.);
    normal=normalize(normal+mat3(viewMatrix)*disturbance+vec3(wxCrystal*.33*wxCover,0.));
  }
`,g0=`
  if(wxCover>0.||wxWet>0.||wxGlaze>0.){
    float facing=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
    float sheen=wxWet*(1.-wxCover)*(.022+.27*pow(facing,3.)+.073*wxWetPool);
    outgoingLight+=vec3(.53,.73,.91)*(sheen+wxGlaze);
    if(wxOpen>.5||wxGlass>.5)
      outgoingLight=mix(outgoingLight,vec3(.63,.79,.92),wxIce*.73);
  }
`;function m0(){const n=new ft(0,0,0,0),e={value:0},t={value:1},i={value:0},r=Array.from({length:6},()=>new ft),s=Array.from({length:6},()=>new ft),o={wxState:{value:n},wxSeconds:e,wxExposure:t,wxPool:{value:null},wxDrops:{value:null},wxGrain:{value:null},wxFrost:{value:null},wxCount:i,wxBox:{value:r},wxOpening:{value:s}};let a="sun",l=1;function c(p,h=1){if(!["sun","rain","snow"].includes(p)||!Number.isFinite(h))throw Error("无效天气");a=p,l=f0(h)}function A(p){t.value={outside:1,edge:.36,inside:0}[p]}function f(p){if(p.length>r.length)throw Error("每个可见分区最多支持 6 组遮挡");i.value=p.length,p.forEach(({center:h,halfSize:u,roofY:v,opening:C},m)=>{r[m].set(...h,...u),s[m].set(...C??[0,0,0],v)})}function d(p){const h=Math.max(0,p);if(!Number.isFinite(h))throw Error("时间间隔必须为有限数值");e.value+=h;const u=a==="rain"?l:0,v=a==="snow"?l:0;n.x=Ts(n.x,u,h*1.35),n.y=Ts(n.y,v,h*1.22);const C=n.w>v;n.w=Ts(n.w,v,h*(C?.44:.51));const m=Math.max(u,C?Math.min(.87,n.w*2):0);return n.z=Ts(n.z,m,h*(n.z<m?.86:.4)),n.x!==u||n.y!==v||n.w!==v||n.z!==u}function g(p){const[h,u,v,C]=p;o.wxPool.value=h,o.wxGrain.value=u,o.wxDrops.value=v,o.wxFrost.value=C}function E(p,h){const{kind:u,id:v}=h,C=u==="glass"||u==="ice"||u==="icicle",m=v==="blades",S=u==="water",B=["layer","wet","cover","rainfx"].includes(u),w=["cloth","weave"].includes(u),y=S||C?.08:["木作","自然","石材","地面","织物"].includes(h.category)?.52:.31,x=S||C||B||m||w?0:.041,_={rainsplash:1,rainring:2,puddlefield:3}[v]??0,T={wxResponse:{value:new ft(y,w?.78:1,+C,+S)},wxRoad:{value:v==="road"?1:0},wxLayer:{value:+B},wxWind:{value:m?.46:w?.035:0},wxGrass:{value:+m},wxEffect:{value:_},wxDrift:{value:x},wxDrip:{value:v==="raintrail"?.28:v==="rainbead"?.089:0}},D=p.onBeforeCompile.bind(p),U=p.customProgramCacheKey();p.customProgramCacheKey=()=>U+"-weather-v3",p.onBeforeCompile=(L,Q)=>{D(L,Q),Object.assign(L.uniforms,o,T),L.vertexShader=u0+Ra+L.vertexShader.replace("#include <project_vertex>",d0),L.fragmentShader=h0+L.fragmentShader.replace("#include <clearcoat_normal_fragment_begin>",p0+`
#include <clearcoat_normal_fragment_begin>`).replace("#include <opaque_fragment>",g0+`
#include <opaque_fragment>`)},p.needsUpdate=!0}return{set:c,tick:d,setExposure:A,setShelters:f,maps:g,bind:E,state:n,clock:e,amount:t,shelterChunk:Ra,shelterUniforms:{wxCount:i,wxBox:o.wxBox,wxOpening:o.wxOpening,wxExposure:t},get mode(){return a},get strength(){return l}}}function E0(n,e=1650){const t=new ch;t.setAttribute("position",new Bt([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),t.setIndex([0,1,2,1,3,2]);let i=43056;const r=Float32Array.from({length:4*e},()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296);t.setAttribute("spawn",new wa(r,4));const s=new pn({depthWrite:!1,transparent:!0,toneMapped:!1,uniforms:{clock:n.clock,weather:{value:n.state},...n.shelterUniforms},vertexShader:`
  attribute vec4 spawn;
  uniform float clock,wxExposure;
  ${n.shelterChunk}
  uniform vec4 weather;
  varying vec2 local;
  varying float flake,amount;
  void main(){
    flake=step(.49,spawn.w);
    float size=fract(spawn.w*31.7);
    vec3 p=(spawn.xyz-.5)*vec3(5.8,4.0,4.1);
    float t=clock*(.72+size*.52);
    p.y=mod(p.y-t*mix(6.6,1.08,flake),4.)-2.;
    p.x=mod(p.x+t*mix(1.4,.57,flake)+flake*.18*sin(p.y+t*2.+14.*spawn.x),5.8)-2.9;
    vec4 v=modelViewMatrix*vec4(p,1.);
    float amountScale=mix(weather.x,weather.y,flake);
    local=position.xy;
    amount=amountScale*wxReach((modelMatrix*vec4(p,1.)).xyz)*mix(.24,.84,size)*smoothstep(.66,1.85,-v.z);
    vec2 offset=position.xy*mix(vec2(.0051,.102),vec2(.006+.011*size),flake);
    offset.x-=offset.y*.21*(1.-flake);
    v.xy+=offset;
    gl_Position=projectionMatrix*v;
  }`,fragmentShader:`
  varying vec2 local;
  varying float flake,amount;
  void main(){
    float d=mix(abs(local.x),length(local),flake);
    float a=(1.-smoothstep(.12,1.,d))*(1.-abs(local.y)*.5);
    gl_FragColor=vec4(mix(vec3(.66,.84,1.),vec3(.96,.98,1.),flake),amount*a*mix(.72,1.,flake));
  }`}),o=new Dt(t,s);return o.frustumCulled=!1,o.renderOrder=5,o}function _0(n,e){n.onBeforeCompile=t=>{t.uniforms.granite={value:e},t.vertexShader=`varying vec3 hyStone;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 hyStone=position;`),t.fragmentShader=`uniform sampler2D granite;varying vec3 hyStone;
`+t.fragmentShader.replace("#include <map_fragment>",`
    vec3 pRock=hyStone;
    vec2 coord=pRock.xy+vec2(.71,-.58)*pRock.z;
    vec3 strata=texture2D(granite,coord*vec2(.18,.27)).rgb;
    vec3 rubble=texture2D(granite,coord*.73+.03*strata.xy).rgb;
    float grit=texture2D(granite,coord*4.6).r;
    float face=smoothstep(.33,.435,pRock.z);
    float mask=texture2D(map,vMapUv).r;
    float ink=smoothstep(.455,.78,mask);
    float landscape=min(mask,.44)*(1.-ink);
    vec2 t=vec2(1./2048.,1./960.);
    float lower=texture2D(map,vMapUv+1.6*t).r;
    float upper=texture2D(map,vMapUv-1.6*t).r;
    vec3 stone=mix(vec3(.35,.252,.208),vec3(.63,.486,.392),strata.g);
    float cut=clamp((.46-strata.b)*2.1,0.,.46);
    float salt=(grit-.5)*.79+(rubble.r-.5)*.37;
    float value=.92+.26*strata.r+salt*(1.-.35*face)-cut*(1.-.82*face);
    stone*=value*mix(.78,1.12,face)*(1.-1.49*landscape);
    float water=texture2D(granite,vec2(coord.x*1.13,coord.y*.066)).g;
    float fleck=smoothstep(.61,.79,rubble.g);
    float pale=smoothstep(.71,.94,grit);
    stone*=.92+.15*water+.21*pale-.18*fleck;
    float lode=abs(strata.b-.51+(rubble.g-.5)*.22);
    stone+=.044*(1.-smoothstep(.003,.023,lode));
    float cleft=1.-smoothstep(.0,.035,abs(coord.x-.25*coord.y+strata.b*.34+.64));
    stone*=1.-cleft*.38*smoothstep(2.68,3.49,pRock.y);
    float moss=1.-smoothstep(.21,.63,pRock.y-.28*rubble.b);
    stone=mix(stone,vec3(.095,.111,.058),moss*.55);
    vec3 red=vec3(.52,.027,.014)*(.87+.24*rubble.g+.14*grit);
    vec3 stoneColor=mix(stone,red,ink);
    stoneColor+=clamp(lower-upper,-1.,1.)*vec3(.22,.185,.16)*(.97-.49*ink);
    diffuseColor.rgb*=max(vec3(.005),stoneColor)*mix(1.,.83,0.);
   `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
    roughnessFactor=clamp(.95-.32*face-.07*ink+.12*(rubble.r-.5)-.16*0.,.34,.99);
   `).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
    totalEmissiveRadiance+=vec3(.052,.003,.001)*ink*(.14+.86*0.);
   `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
    float heightRock=.0013*(grit+.8*rubble.r)+.003*strata.b-.007*ink-.009*landscape;
    vec3 dxRock=dFdx(-vViewPosition),dyRock=dFdy(-vViewPosition);
    vec3 rRock=cross(dyRock,normal),sRock=cross(normal,dxRock);
    float detRock=dot(dxRock,rRock);
    vec3 slopeRock=(rRock*dFdx(heightRock)+sRock*dFdy(heightRock))*sign(detRock);
    normal=normalize(normal-slopeRock/max(abs(detRock),.000001));
   `)},n.customProgramCacheKey=()=>"engraved-v1"}const Wt=4.08,x0=12.5,kA=10.6+x0,HA=14.7,Ri=n=>kA-n,v0=n=>HA-n,Yo=Ri(0)/2,zn=Ri(3.32),Jo=(n,e,t,i)=>[n,e,Number((t-n).toFixed(4)),i],pl={garden:Jo(3.32,-1.1,zn,16.96),bridge:Jo(3.45,15.86,Ri(3.45),3),link:Jo(7.18,-4.34,Ri(3.45),3.24)},C0=(n,e)=>n>=zn+.19&&e>=-4.67,I0=(n,e)=>n>2.96&&n<zn+.38&&e>=16.19&&e<=18.53,S0=(n,e)=>e>=-4.05&&e<=-1.38&&n>=7.55&&n<=zn+.38,M0=(n,e)=>Math.abs(e-7.36)<1.21&&n>=2.94&&n<=zn+.4,y0=[[7.21,2.96,4.63,5.12],[15.9,2.96,4.63,5.12],[7.21,11.76,4.63,5.12],[15.9,11.76,4.63,5.12]],w0=[[7.21,5.86],[15.9,5.86],[7.21,8.86],[15.9,8.86]];function B0(n,e){if(Math.hypot(n-Yo,e-7.36)<1.53)return!1;if(M0(n,e))return!0;if(n<3.68||n>zn-.36||e<-.8&&Math.abs(n-Yo)>1.2||e>15.54&&Math.abs(n-Yo)>1.2)return!1;for(const[t,i,r,s]of y0)if(Math.abs(n-t)<r*.5+.21&&Math.abs(e-i)<s*.5+.21)return!1;for(const[t,i]of w0)if(Math.abs(n-t)<1.31&&Math.abs(e-i)<.44)return!1;return!0}const Si=n=>Number(n).toFixed(5);`${Si(kA)}${Si(HA)}`;const gl=([n,e,t,i],r)=>`(${r}-vec2(${Si(n)},${Si(e)}))/vec2(${Si(t)},${Si(i)})`,b0=`
uniform sampler2D campusLighting;
vec3 readChart(vec2 location,vec2 size,vec2 uv){
 vec2 edge=vec2(1.5);
 vec2 loc=location+clamp(size*uv,edge,size-edge);
 return texture2D(campusLighting,loc/1024.).rgb;
}
vec3 roomLighting(vec3 p,bool east){
 float level=floor((p.y+.05)/${Wt});
 float room=floor((p.z+11.)*.1);
 vec2 uv=vec2((p.x+9.1)/8.4,(p.z+11.)*.1-room);
 vec2 loc=vec2(0.),size=vec2(512.,544.);
 if(!east){
  if(level==0.&&room==0.){loc=vec2(512,0);size=vec2(256,272);}
  if(room==1.&&level>=2.&&level<=4.){
   loc=vec2(level==3.?512.:768.,level==2.?0.:272.);
   size=vec2(256,272);
  }
 }
 return readChart(loc,size,uv);
}
`;`${Wt}${Si(Ri(3.45))}${gl(pl.bridge,"p.xz")}${gl(pl.link,"p.xz")}`;const vi=(n,e,t,i,r=24.7)=>({center:[(n+e)/2,(t+i)/2],halfSize:[(e-n)/2,(i-t)/2],roofY:r}),T0=[vi(-9.28,3.5,-11.18,19.1),vi(19.65,32.4,-4.42,25.8),vi(-32.5,32.5,-21.15,-11),vi(-41.9,17.52,-34.5,-21.15),vi(3.3,19.74,15.86,18.94)];function Ko(n){return n.replace("return exposed;",`
 if(world.y<24.55&&world.x>7.18&&world.x<19.83&&world.z> -4.34&&world.z< -1.1)exposed=0.;
 if(world.y<3.95&&world.x> -32.43&&world.x<3.42&&world.z>18.99&&world.z<22.13)exposed=0.;
 if(world.y<6.65&&abs(world.x+30.6)<9.8&&world.z>22.3&&world.z<28.42)exposed=0.;
 if(world.y<24.55&&abs(world.x+30.6)<27.9&&world.z>19.4&&world.z<22.66)exposed=0.;
 if(world.x> -32.35&&world.x< -22.08&&world.y<13.7&&
  ((world.z> -11.04&&world.z<1.)||(world.z>4.6&&world.z<16.3)))exposed=0.;
 if(abs(world.x+4.14)<13.63&&abs(world.z+116.64)<1.56&&world.y<5.71&&later>.5)exposed=0.;
 if(abs(world.x+46.34)<9.0&&abs(world.z-306.75)<6.0&&world.y<4.)exposed=0.;
   if(abs(world.x-1770.07)<9.&&abs(world.z-15.8)<15.&&world.y<5.4)exposed=0.;
   if(abs(world.x-1667.46)<23.&&abs(world.z-937.9+.158*(world.x-1667.46))<12.&&world.y<-.75)exposed=0.;
   if(abs(world.x-1643.34)<32.&&abs(world.z-1459.39+.106*(world.x-1643.34))<14.&&world.y<-.75)exposed=0.;
   return exposed;`)}const R0=`
uniform float later;
uniform sampler2D survey;
`+b0,D0=`
 vec3 localP=wxPosition;
 bool facingEast=localP.x>=19.67;
 if(facingEast)localP.xz=vec2(23.1,14.7)-localP.xz;
 bool classBlock=localP.x> -9.28&&localP.x<3.48&&localP.z>=-11.1&&localP.z<19.12&&localP.y<24.48;
 float h=mod(localP.y+.04,4.08)-.04;
 float height=h>3.94?0.:h;
 float sheltered=1.-wxReach(wxPosition);
 
 float storm=max(wxState.x,wxState.y);
 float warm=1.-later;
 float sky=classBlock?smoothstep(-3.7,3.28,localP.x):0.;
 float bounce=sheltered*(.16+sky*.1);
 if(classBlock){
  float rz=mod(localP.z+11.,10.);
  float window=smoothstep(.5,1.2,rz)*(1.-smoothstep(8.9,9.6,rz));
  float fromWindow=window*exp(-abs(localP.x+9.)*.32);
  float fromGarden=exp(-abs(localP.x-3.34)*.38);
  float shadow=.0;
  float cove=.0;
  if(abs(h)<.045&&wxUp.y>.64){
   if(localP.x<-.65){
     vec3 mask=roomLighting(localP,facingEast);
     shadow=1.-mask.r;cove=mask.b;
     fromWindow*=.24+mask.g;
   }else{
     vec2 uv=vec2((localP.z+11.)/30.,(localP.x+.6)*.25);
     float mask=localP.y<1.?readChart(vec2(512,896),vec2(512,128),uv).r:readChart(vec2(0,544),vec2(1024,128),uv).r;
     shadow=1.-mask;
   }
  }
  outgoingLight*=1.-shadow*.64;
  vec3 incidence=vec3(1.,.78,.52)*fromWindow*(1.-storm*.71)+vec3(.56,.72,.9)*fromGarden;
  outgoingLight+=diffuseColor.rgb*(incidence*.39+vec3(.85,.94,.89)*cove*.17);
  if(height<.32&&abs(wxUp.y)<.42)outgoingLight*=mix(.69,1.,smoothstep(0.,.29,height));
 }
 outgoingLight*=1.-sheltered*.36;
 // Cool sky with warmer spill below the actual fluorescent fixtures.
 if(abs(wxPosition.x)<3.6&&wxPosition.z< -21.18&&wxPosition.z> -34.42&&wxPosition.y<4.06){
  vec2 lamp=vec2(abs(abs(wxPosition.x)-1.675),min(abs(wxPosition.z+31.2),abs(wxPosition.z+25.4)));
  float r2=dot(lamp,lamp);
  outgoingLight+=vec3(1.,.89,.69)*diffuseColor.rgb*(.16+.25*storm)*exp(-r2*.184);
 }
 float eave=abs(wxPosition.z+118.6);
 if(eave<6.6&&abs(wxPosition.x+4.14)<14.6){
  float station=abs(abs(wxPosition.x+4.14)-7.74);
  float w=exp(-.27*station*station-.23*eave*eave);
  outgoingLight+=vec3(1.,.77,.46)*(.008+storm*.111)*w*exp(-.16*pow(abs(wxPosition.y-2.87),2.));
 }
 if(wxPosition.y<4.1&&abs(wxPosition.z+34.4)<6.8&&abs(wxPosition.x)<5.83){
  outgoingLight+=vec3(.96,.82,.53)*exp(-.085*pow(abs(wxPosition.z+34.4),2.)-.092*wxPosition.x*wxPosition.x)*storm*.37;
 }
 if(classBlock&&localP.x<-.4){
  // Analytic sunlight cut by the old window bays and mullions.
  float reach=localP.x+9.11;
  vec2 projected=vec2(localP.z-.385*reach,h+.55*reach);
  float along=mod(projected.x+11.,10.);
  float lit=(1.-smoothstep(4.35,4.88,abs(along-5.)))*smoothstep(.94,1.13,projected.y)*(1.-smoothstep(2.98,3.22,projected.y));
  float bar=smoothstep(.027,.105,abs(mod(along+.33,.82)-.41))*smoothstep(.027,.11,abs(projected.y-2.54));
  float angle=max(0.,dot(normal,normalize(mat3(viewMatrix)*vec3(-.79,.63,-.46))));
  outgoingLight+=vec3(1.,.73,.395)*diffuseColor.rgb*lit*bar*angle*1.45*(1.-storm)*(facingEast?.09:1.);
  float channel=abs(abs(localP.x+5.02)-1.82);
  float row=abs(mod(localP.z+1.55,3.1)-1.55);
  outgoingLight+=diffuseColor.rgb*vec3(.82,.91,.79)*(.092+.23*storm)*exp(-.84*channel*channel-.66*row*row);
 }
 outgoingLight+=diffuseColor.rgb*bounce*vec3(.76,.74,.69);
 outgoingLight*=mix(vec3(1.),vec3(1.04,1.,.93),warm*.5);
 #ifdef HY_LEAF
  vec3 through=normalize(mat3(viewMatrix)*vec3(-.61,.71,-.32));
  outgoingLight*=mix(vec3(1.),vec3(.34,.49,.31),wxState.x);
  float scatter=pow(max(0.,dot(normalize(-vViewPosition),through)),4.);
  outgoingLight+=diffuseColor.rgb*vec3(.52,.62,.21)*(.4+scatter*1.61)*(1.-storm*.61);
 #endif
 #ifdef HY_GLASS
  vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
  float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
  outgoingLight+=vec3(.14,.2,.26)*smoothstep(-.3,.6,ray.y)*(.4+edge);
 #endif
`,U0=`
 vec4 treePoint=vec4(position,1.);
 #ifdef USE_INSTANCING
 treePoint=instanceMatrix*treePoint;
 #endif
 float gust=sin(dot(treePoint.xyz,vec3(.58,.23,.7))+wxSeconds*1.42);
 float wave=sin(dot(treePoint.xyz,vec3(1.32,1.44,.46))+wxSeconds*2.73);
 transformed.xz+=vec2(-1.,.48)*(.023+.049*wxState.x+.036*wxState.y)*(.75*gust+.42*wave)*smoothstep(.2,2.,treePoint.y);
`;async function L0(n,e,t){const i=m0(),r={value:0},s=new Map,[o,a,l,c,...A]=await Promise.all([n.fixed("school-light.png",{flip:!1,wrap:[1001,1001]}),n.fixed("river-shale.png"),n.fixed("clouds.webp",{space:qt}),n.fixed("masonry.webp"),...A0.map(p=>n.fixed(p+"-256.webp"))]);i.maps(A);const f=E0(i,t?4200:8600);f.material.uniforms.later=r,f.material.vertexShader=`uniform float later;
`+Ko(f.material.vertexShader),f.scale.set(3.2,2.75,4.3),e.add(f);function d(p){r.value=+(p===2016),i.setShelters([...T0,r.value?vi(-8.73,1.4,-54.05,-36.89,4.15):vi(7.22,19.7,-4.34,-1.1)])}d(2004);function g(p,h,u){const v=n.index.materials[p];if(v.finish==="pane"){const{vertex:S,fragment:B}=n.index.glass,w=new pn({transparent:!0,side:_n,depthWrite:!1,vertexShader:S,uniforms:{wipe:{value:u.get(v.map)},state:{value:i.state},seconds:i.clock,bead:{value:A[2]},ice:{value:A[3]}},fragmentShader:B.replace("uniform float storm;","uniform vec4 state;uniform float seconds;uniform sampler2D bead,ice;").replace("void main(){","void main(){float storm=state.x;").replace("vec2 p=vec2(pos.z",`
 float rain=outside?state.x:0.;
 vec2 drops=texture2D(bead,pos.zy*vec2(.86,.71)+vec2(0.,.086*seconds)).rg-.5;
 slope+=drops*.38*rain;
 vec2 p=vec2(pos.z`).replace("gl_FragColor=vec4(col,",`
 float frost=outside?state.w*texture2D(ice,local*.65).a:0.;
 col=mix(col,vec3(.51,.65,.79),frost);
 opacity+=frost*.49+rain*length(drops)*.81;
 gl_FragColor=vec4(col,`)});return w.forceSinglePass=!0,w}const C=v.basic?new qa:new Jl;C.color.fromArray(v.color),C.side=v.side,C.vertexColors=v.vertexColors,C.transparent=v.transparent,C.opacity=v.opacity,C.alphaTest=v.alphaTest,C.depthWrite=v.depthWrite,v.offset&&(C.polygonOffset=!0,[C.polygonOffsetFactor,C.polygonOffsetUnits]=v.offset);for(const S of["map","alphaMap","normalMap","roughnessMap"])v[S]!=null&&(C[S]=u.get(v[S]));if(v.basic)return C;C.roughness=v.roughness??.75,C.metalness=v.metalness??0,v.emissive&&C.emissive.fromArray(v.emissive),v.normalScale&&C.normalScale.fromArray(v.normalScale),C.emissiveIntensity=v.emissiveIntensity??1,v.finish==="cement"&&C.color.multiplyScalar(.67),v.finish==="wall"&&C.color.multiplyScalar(.92),v.finish==="floor"&&C.color.multiplyScalar(.84),v.rock&&_0(C,a),v.glass&&(C.roughness=.126,C.envMapIntensity=1.27),(v.finish==="floor"||v.finish==="cement")&&(C.defines.HY_JOINT=1,C.defines.JOINT_SIZE=v.finish==="floor"?"0.60":"3.42"),v.leaf&&(C.defines.HY_LEAF=1),v.glass&&(C.defines.HY_GLASS=1),i.bind(C,{id:v.finish,kind:v.glass?"glass":"solid",category:v.finish==="road"?"地面":"建筑"});const m=C.onBeforeCompile;return C.customProgramCacheKey=()=>["campus2",+["cement","wall","porcelain","ivory","road","floor"].includes(v.finish),h,+!!v.leaf,+!!v.glass,+!!v.rock].join("/"),C.onBeforeCompile=(S,B)=>{m(S,B),S.vertexShader=`uniform float later;
`+Ko(S.vertexShader),S.fragmentShader=Ko(S.fragmentShader),S.uniforms.later=r,S.uniforms.survey={value:c},S.uniforms.campusLighting={value:o},S.uniforms.wxDrift.value=0,v.leaf&&(S.vertexShader=S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+U0),S.fragmentShader=S.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal*=faceDirection;`)),v.rock&&(S.vertexShader=S.vertexShader.replace("hyStone=position;","hyStone=position-vec3(-30.6,1.92,30.47);")),h&&(S.vertexShader=`attribute vec2 finish; varying vec2 rm;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 rm=finish;`),S.fragmentShader=`varying vec2 rm;
`+S.fragmentShader.replace("#include <metalnessmap_fragment>",`
 #include <metalnessmap_fragment>
 roughnessFactor=clamp(rm.x,.09,1.);
 metalnessFactor=rm.y;
 vec2 patinaUV=abs(wxUp.x)>.7?wxPosition.zy:(abs(wxUp.y)>.7?wxPosition.xz:wxPosition.xy);
 float micro=texture2D(wxPool,patinaUV*1.38).a;
 float dust=texture2D(wxPool,patinaUV*.16).a;
 diffuseColor.rgb*=.95+micro*.16+dust*.076;
 `)),(["cement","wall","porcelain","ivory","road","floor"].includes(v.finish)||h)&&(S.fragmentShader=S.fragmentShader.replace("#include <clearcoat_normal_fragment_begin>",`
 vec2 plane=abs(wxUp.y)>.65?wxPosition.xz:(abs(wxUp.x)>.64?wxPosition.zy:wxPosition.xy);
 vec3 patina=texture2D(survey,plane*.238+.25).rgb;
 float vertical=1.-smoothstep(.36,.78,abs(wxUp.y));
 float toe=vertical*(1.-smoothstep(.04,.49+.53*patina.b,abs(wxPosition.y)));
 float streak=smoothstep(.05,.63,1.-patina.b);
 float soot=clamp((.54-patina.g)*.57+(.5-patina.b)*.26,-.28,.37);
 diffuseColor.rgb*=1.-soot*(.33+.19*vertical)-.20*toe-.065*streak*vertical;
 diffuseColor.rgb*=mix(vec3(1.),vec3(.66,.71,.58),toe*streak*.72);
 roughnessFactor=clamp(roughnessFactor+.125*soot,.065,1.);
 #ifdef HY_JOINT
  if(wxUp.y>.8){
   vec2 pitch=plane/JOINT_SIZE;
   vec2 gap=abs(fract(pitch+.5)-.5);
   vec2 pix=max(fwidth(pitch),vec2(.0001));
   vec2 lines=1.-smoothstep(vec2(.001),.002+pix*.63,gap);
   lines*=clamp(.006/pix,0.,1.);
   float seam=max(lines.x,lines.y);
   float tint=fract(52.982*fract(dot(floor(pitch),vec2(.06711056,.00583715))));
   diffuseColor.rgb*=.95+.087*tint-.46*seam;
   roughnessFactor+=.11*seam;
  }
 #endif
 #include <clearcoat_normal_fragment_begin>
 `)),S.fragmentShader=R0+S.fragmentShader.replace("#include <opaque_fragment>",D0+`
#include <opaque_fragment>`)},C}async function E(p){const h=new Map,u=[],v=new Set,C=()=>{for(const m of v){const S=s.get(m);--S.refs||(S.mat.dispose(),s.delete(m))}for(const m of u)m.release()};try{await Promise.all(p.tx.map(async m=>{const S=n.acquire(n.index.textures[m]);u.push(S),h.set(m,await S.ready)}))}catch(m){throw C(),m}return{release:C,get(m,S){const B=+!!S.attributes.finish,w=m+"/"+B;s.has(w)||s.set(w,{mat:g(m,B,h),refs:0});const y=s.get(w);return v.has(w)||(y.refs++,v.add(w)),y.mat}}}return{weather:i,year:r,period:d,lease:E,clouds:l,rain:f}}const P0=new ja(-1,1,1,-1,0,1);class F0 extends an{constructor(){super(),this.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Bt([0,2,0,0,2,0],2))}}const Q0=new F0;class N0{constructor(e){this._mesh=new Dt(Q0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,P0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const O0=`
varying vec2 coord;
uniform sampler2D photo,zbuffer;
uniform mat4 unproject,eye;
uniform vec2 pixel;
uniform vec4 weather;
uniform float era,indoors,seconds;
uniform vec3 sunDir;
vec3 at(vec2 uv){
 float d=texture2D(zbuffer,uv).r;
 vec4 p=unproject*vec4(uv*2.-1.,d*2.-1.,1.);
 return p.xyz/p.w;
}
float contact(vec3 p,vec3 n,float spread){
 vec2 uv=coord;
 float occlusion=0.;
 vec2 axis=vec2(.976,.217);
 float rad=clamp(spread/(-p.z+.1),.001,.092);
 for(int i=0;i<AO_TAPS;i++){
  float reach=(float(i)+.83)/float(AO_TAPS);
  vec3 delta=at(uv+axis*rad*vec2(pixel.x/pixel.y,1.)*reach)-p;
  float len=length(delta);
  float facing=max(dot(n,delta)/(.0006+len)-.109,0.);
  occlusion+=facing*(1.-smoothstep(.045,spread*2.5,len))*smoothstep(.002,.015,len);
  axis=mat2(-.737,.675,-.675,-.737)*axis;
 }
 return 1.-min(.45,2.27*occlusion/float(AO_TAPS));
}
void main(){
 vec3 p=at(coord);
 vec3 rgb=texture2D(photo,coord).rgb;
 vec3 normal=normalize(cross(dFdx(p),dFdy(p)));
 vec3 ray=mat3(eye)*normalize(p);
 vec3 world=(eye*vec4(p,1.)).xyz;
 float storm=max(weather.x,weather.y);
 float distanceM=length(p);
 if(-p.z<244.){
  if(distanceM<42.){
   float occlusion=contact(p,normal,.326);
   rgb*=mix(occlusion,1.,smoothstep(24.,42.,distanceM));
  }
  // Depth-marched screen-space reflection for exterior paving. Outside the
  // view frustum the BRDF still sees the HDR environment.
  if(weather.z>.01&&world.y<2.2&&distanceM<48.&&ray.y<-.02&&indoors<.8){
   vec3 N=mat3(eye)*normal;
   if(N.y>.87){
    vec3 R=reflect(ray,vec3(0.,1.,0.));
    vec3 rd=R*mat3(eye);
    float ramp=.28;
    vec2 distortion=vec2(sin(world.z*80.+seconds*2.),cos(world.x*37.-seconds))*.0015;
    for(int i=0;i<REFLECT_TAPS;i++){
     ramp=ramp*1.34+.12;
     vec3 q=p+rd*ramp;
     vec2 u=.5-.5*(q.xy/q.z)/vec2(unproject[0][0],unproject[1][1])+distortion;
     if(min(u.x,u.y)<.001||max(u.x,u.y)>.999||q.z>-.04)break;
     float dz=at(u).z-q.z;
     if(dz>=-.06&&dz<.51+.38*ramp){
      float falloff=smoothstep(0.,.116,min(min(u.x,u.y),1.-max(u.x,u.y)));
      float patches=.72+.19*sin(world.x*3.+sin(world.z*4.))+.09*cos(world.z*9.);
      rgb=mix(rgb,texture2D(photo,u).rgb,falloff*patches*weather.z*.43*pow(1.+ray.y,1.68));break;
     }
    }
   }
  }
 }
 // Analytical line integral through a height-varying participating medium.
 float d=min(distanceM,520.);
 float fall=clamp(ray.y*.027*d,-3.,9.);
 float density=mix(.00165,.0108,storm)*exp(-max(eye[3].y,0.)*.062);
 float tau=density*d*(abs(fall)<.001?1.:(1.-exp(-fall))/fall);
 float phase=pow(max(0.,dot(ray,sunDir)),8.);
 float fog=1.-exp(-max(0.,tau)*mix(1.,.36,indoors));
 if(texture2D(zbuffer,coord).x>.999999)fog*=.84*(1.-smoothstep(.0,.32,ray.y));
 vec3 mist=mix(vec3(.48,.56,.71)+phase*vec3(.85,.55,.28),mix(vec3(.135,.21,.29),vec3(.57,.67,.8),weather.y),storm);
 rgb=mix(rgb,mist,clamp(fog,0.,.97));
 rgb*=.94+indoors*.11;
 rgb=max(vec3(.0),rgb-.008)*1.04;
 vec3 graded=mix(rgb*vec3(1.046,1.015,.942),rgb*vec3(.973,1.,1.028),era);
 float l=dot(graded,vec3(.24,.65,.11));
 rgb=mix(vec3(l),graded,1.105-.22*storm);
 rgb*=1.-.37*dot(coord-.5,coord-.5);
 gl_FragColor=vec4(max(rgb,vec3(0.)),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}
`;async function G0(n,e,t,i,r,s){const o=await i.fixed("daylight.hdr"),a=new Ba(n),l=a.fromEquirectangular(o);e.environment=l.texture,a.dispose();const c=new rh(14149887,15120791,1.12),A=new ah(16770492,3.06),f=new V(-.72,.55,-.48).normalize();e.add(c,A,A.target),n.shadowMap.enabled=!0,n.shadowMap.type=wl,n.shadowMap.autoUpdate=!1,A.castShadow=!0;const d=s?1536:3072;A.shadow.mapSize.set(d,d),Object.assign(A.shadow.camera,{left:-41,right:41,bottom:-41,top:41,near:1,far:189}),A.shadow.camera.updateProjectionMatrix(),A.shadow.bias=-13e-5,A.shadow.normalBias=.026,A.shadow.radius=2;const g={value:r.weather.state},E=new Dt(new Ka(225,48,24),new pn({side:Jt,depthWrite:!1,uniforms:{clouds:{value:r.clouds},weather:g,sunDir:{value:f}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w;}",fragmentShader:`varying vec3 v;uniform vec3 sunDir;uniform vec4 weather;uniform sampler2D clouds;
 void main(){
 vec3 r=normalize(v);
 float a=atan(r.z,r.x)-atan(sunDir.z,sunDir.x);
 vec2 uv=vec2(a*.15915494+.53,.5+asin(clamp(r.y,-1.,1.))*.31831);
 vec3 color=texture2D(clouds,uv).rgb;
 float day=max(dot(r,sunDir),0.);
 float storm=max(weather.x,weather.y);
 float value=dot(color,vec3(.3,.55,.15));
 vec3 c=mix(color*1.13+vec3(.005,.025,.059),vec3(.124,.19,.27)*(.46+value*.89),weather.x);
 c=mix(c,vec3(.77,.86,.96)*(.73+.27*value),weather.y);
 c+=vec3(1.,.78,.58)*(pow(day,22.)*.45+pow(day,1100.)*15.)*(1.-storm);
 gl_FragColor=vec4(c,1.);
 }`}));E.frustumCulled=!1,E.renderOrder=100,e.add(E);const p=n.extensions.has("EXT_color_buffer_float"),h=new si(1,1,{type:p?Rt:Ye,depthTexture:new Ya(1,1,ri),samples:s?0:2});n.toneMapping=bl,n.toneMappingExposure=.99;const u={photo:{value:h.texture},zbuffer:{value:h.depthTexture},pixel:{value:new tt},unproject:{value:t.projectionMatrixInverse},eye:{value:t.matrixWorld},weather:g,era:r.year,indoors:{value:0},seconds:r.weather.clock,sunDir:{value:f}},v=new N0(new pn({uniforms:u,defines:{AO_TAPS:s?6:10,REFLECT_TAPS:s?9:14},vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:O0,depthTest:!1,depthWrite:!1})),C=new V(1/0,0,0);function m(w,y){const x=t.position,_=r.weather.state,T=Math.max(_.x,_.y);e.environmentIntensity=.244-.133*_.x+.037*_.y,A.intensity=3.68-3.42*T,c.intensity=.54-.06*_.x+.44*_.y,E.position.copy(x),(y||x.distanceToSquared(C)>64)&&(C.copy(x),A.target.position.copy(x),A.position.copy(x).addScaledVector(f,90),n.shadowMap.needsUpdate=!0),r.rain.position.copy(x),r.rain.visible=T>.001;const D=x.y<24.6&&zA(x.x,x.z);u.indoors.value=Ql.damp(u.indoors.value,+D,3.7,w),n.info.reset(),n.setRenderTarget(h),n.render(e,t),n.setRenderTarget(null),v.render(n)}function S(){const w=n.domElement.width,y=n.domElement.height;h.setSize(w,y),u.pixel.value.set(1/w,1/y)}function B(){return(p?12:8)*h.width*h.height*(h.samples+1)+d**2*8+l.width*l.height*8}return{draw:m,resize:S,memory:B,target:h}}function zA(n,e){return n>-9.27&&n<3.4&&e>=-11&&e<19||n>19.75&&n<32.45&&e>=-4.65&&e<25.8||n>-32.5&&n<32.5&&e>=-21.2&&e<-11||n>-41.9&&n<17.52&&e>-34.48&&e<-21.2}const wr=4.08;function k0(n,e){if(n.z>=-37||e.min.z<=-29||e.min.y<0||e.max.y>23.3)return!1;const t=(-31-n.z)/(e.min.z-n.z),i=(-31-n.z)/(e.max.z-n.z),r=n.x+Math.min((e.min.x-n.x)*t,(e.min.x-n.x)*i),s=n.x+Math.max((e.max.x-n.x)*t,(e.max.x-n.x)*i);return r>-36&&s<15.7&&(r>3.6||s<-3.6||e.min.y>6.8)}const H0={land:[-200,-180,200,100,200],street:[-65,-155,65,-119,37],gate:[-29,-125,21,-85,44],approach:[-60,-86,49,-34,33],stairs:[-49,-34,34,-11,41],wing:[-46,-23,33,27,39],north:[-63,20,37,53,47],desks:[-10,-12,33,26,21]},Rs=(n,[e,t,i,r])=>Math.hypot(Math.max(e-n.x,n.x-i,0),Math.max(t-n.z,n.z-r,0));function ml(n,e,t){const i={x:n.x+e.x*2.4,z:n.z+e.z*2.4},r=new Set;for(const[o,a]of Object.entries(H0)){const l=Math.min(Rs(n,a),Rs(i,a));l<=a[4]?r.add(o+".hy"):l<155&&o!=="desks"&&r.add(o+"-far.hy")}if((n.z<-49||i.z<-49)&&r.add(t===2016?"gate16.hy":"gate04.hy"),t===2016&&(n.z<13||i.z<13)&&r.add("porch16.hy"),Math.min(i.z,n.z)<43&&Math.max(i.z,n.z)>-67&&r.add("detail.hy"),r.has("desks.hy"))for(let o=0;o<6;o++)Math.abs(n.y-o*wr)<3.32&&r.add("level"+o+".hy");for(const o of r)(o.startsWith("street")||o.startsWith("land"))&&r.delete(o);const s=Math.min(Rs(n,[-63,-126,53,48]),Rs(i,[-63,-126,53,48]));if(n.y>150){if(r.clear(),s<Math.max(305,n.y*1.44))for(const o of["gate","approach","north","wing","stairs"])r.add(o+"-far.hy");return r}return s>235&&r.clear(),s>72&&(r.delete("detail.hy"),r.delete("porch16.hy")),s<=235&&s>100&&(r.add("wing-far.hy"),r.add("stairs-far.hy")),s>155&&(r.delete("gate16.hy"),r.delete("gate04.hy")),r}function z0(n,e,t,i,r,s,o){const a=new Map,l=new Map,c=new Map;let A=new Set,f=!0,d=new Set,g=2004,E=-1,p="";const h=new V;function u(m){if(a.has(m))return Promise.resolve();if(l.has(m))return l.get(m);const S=(async()=>{const B=n.index.tiles[m];if(!B)throw Error("缺少分区 "+m);const[w,y]=await Promise.all([n.read(m).then(D=>GA(D,n)),e.lease(B)]),x=new kn,_=[];x.name=m;for(const D of w.list){const U=w.geometry[D.g],L=y.get(D.a,U);m==="desks.hy"&&D.n>24&&await n.enqueue(()=>{});const Q=new Map;for(let P=0;P<D.n;P++){let J="all";if(m==="desks.hy"){const O=U.boundingSphere.center.clone().applyMatrix4(new ut().fromArray(D.transforms,P*16)),z=O.x>11.55,W=Math.floor(((z?14.7-O.z:O.z)+11)/10);J=[Math.floor((O.y+.05)/wr),z,W].join("/")}Q.has(J)||Q.set(J,[]),Q.get(J).push(P)}for(const P of Q.values()){const J=P.length>1||D.colors,O=J?new Xs(U,L,P.length):new Dt(U,L);if(J){for(let K=0;K<P.length;K++){const re=P[K];O.instanceMatrix.array.set(D.transforms.subarray(re*16,re*16+16),K*16),D.colors&&O.setColorAt(K,new et().fromArray(D.colors,re*3))}O.computeBoundingBox(),O.computeBoundingSphere()}else O.matrix.fromArray(D.transforms,P[0]*16),O.matrixAutoUpdate=!1;O.castShadow=!!D.cast&&!m.includes("-far"),O.receiveShadow=!m.includes("-far");const z=J?O.boundingBox:U.boundingBox.clone().applyMatrix4(O.matrix),W=z.getCenter(new V);_.push({mesh:O,box:z,mid:W,z:D.z}),x.add(O)}}x.updateMatrixWorld(!0),t.setRenderTarget(o);const T=t.compileAsync(x,r,i);t.setRenderTarget(null),await T,x.visible=!1,i.add(x),a.set(m,{root:x,items:_,bytes:w.bytes,touched:performance.now(),release(){i.remove(x);for(const{mesh:D}of _)D.dispose?.();for(const D of w.geometry)D.dispose();y.release(),n.count.released++}}),f=!0})().finally(()=>l.delete(m));return l.set(m,S),S}async function v(m,S,B=()=>{}){let w=0;const y=ml(m,h,S);A=y;try{await Promise.all([...y].map(x=>u(x).then(()=>B(++w/y.size))))}finally{A=new Set}g=S,e.period(g),d=y,f=!0,E=-1}function C(m,S,B){if(B-E<160&&!f)return;E=B;const w={x:m.x,y:m.y-1.64,z:m.z};d=ml(w,S,g),c.clear();for(const _ of d)if(!a.has(_)){const T=_.includes("-far")?_.replace("-far",""):_.replace(".hy","-far.hy");a.has(T)&&c.set(T,!0),l.has(_)||u(_).catch(D=>{p=D.message,console.error(D)})}const y=zA(m.x,m.z),x=m.x>11.55?1:0;for(const[_,T]of a){if(!(d.has(_)||c.has(_))){T.root.visible=!1,!A.has(_)&&B-T.touched>(s?800:2100)&&(T.release(),a.delete(_));continue}if(T.touched=B,T.root.visible=!0,m.y>150){for(const{mesh:U,box:L}of T.items)U.visible=L.max.distanceTo(L.min)>Math.min(6,m.y*.005);continue}if(y&&m.z>-20&&(_.startsWith("street")||_.startsWith("gate"))&&(T.root.visible=!1),_==="detail.hy")for(const{mesh:U,z:L,box:Q}of T.items)U.visible=(L===220||L===(g===2016?226:224))&&Q.distanceToPoint(m)<31;if(_==="desks.hy"||_.startsWith("level"))for(const{box:U,mesh:L,mid:Q}of T.items){const P=Math.max(0,Math.floor((Q.y+.014)/wr)),J=Math.abs(w.y-P*wr)>2.8&&U.max.y-U.min.y<wr,O=y&&m.z>-10.85&&(m.x<-.74||m.x>23.84)&&+(Q.x>11.55)!==x&&U.max.x-U.min.x<14,z=m.z<-21.4||m.z>28||m.x<-15,W=+(Q.x>11.55)===x,K=Q.x>11.55?Math.floor((25.7-Q.z)/10)===Math.floor((25.7-m.z)/10):Math.floor((Q.z+11)/10)===Math.floor((m.z+11)/10),re=y&&m.z>-10.85&&W&&(m.x<-1.08||m.x>24.18)&&!K&&U.max.z-U.min.z<9.98;L.visible=!J&&!O&&!z&&!re&&U.distanceToPoint(m)<(s?20:28)}if(_.startsWith("wing")||_==="approach.hy"||_.startsWith("north")||_==="street.hy"||_==="stairs-far.hy")for(const{box:U,mesh:L}of T.items)L.visible=(_.includes("-far")||U.distanceToPoint(m)<(_==="street.hy"?100:91))&&!k0(m,U)}}return{tick:C,prepare:v,get year(){return g},get error(){return p},get pending(){return l.size},changed(){const m=f;return f=!1,m},stats(){return{active:[...a].filter(([,m])=>m.root.visible).map(([m])=>m),pending:l.size,resident:a.size,geometry:[...a.values()].reduce((m,S)=>m+S.bytes,0)}}}}const fr=(n,e)=>[-4.14-n,-116.4-e],VA=fr,V0={S0:{p:[[0,0],[0,26.576]],w:6,kind:"foot",name:"南门接路",src:"AWP"},S1:{p:[[-499.133,-71.753],[-136.865,3.175],[0,26.576],[133.335,49.375]],w:22,kind:"street",name:"汇通大道",src:"OAG"},S2:{p:[[-499.133,-71.753],[-478.842,-201.998],[-474.562,-278.678],[-474.069,-287.507],[-478.251,-377.928],[-481.413,-404.397],[-486.949,-450.742],[-498.732,-508.642],[-537.168,-624.546],[-623.053,-886.225],[-641.333,-940.136],[-648.25,-958.288]],w:22,kind:"street",name:"北京路",src:"OAG"},S3:{p:[[-648.25,-958.288],[-655.631,-957.844],[-704.395,-965.252],[-715.825,-975.941],[-796.061,-994.859],[-985.901,-1032.293],[-1153.937,-1042.959],[-1573.968,-1068.707],[-1578.816,-1069.007],[-1671.598,-1054.305]],w:16,kind:"street",name:"花园大道西行 · 涵洞东坡",src:"OMHAGRU"},S4:{p:[[-1671.598,-1054.305],[-1696.022,-1050.434],[-1773.666,-1028.933]],w:16,kind:"street",name:"涵洞西坡 · 市场口",src:"OMHLRU"},S5:{p:[[-1773.666,-1028.933],[-1813.067,-977.371],[-1958.696,-703.712],[-1963.756,-693.734],[-2039.999,-506.602],[-2047.429,-489.527],[-2089.467,-392.853]],w:11,kind:"street",name:"八一路方向",src:"OAM"},S6:{p:[[-2089.467,-392.853],[-2076.722,-406.8]],w:5,kind:"foot",name:"二中桥头西门接线",src:"ARP"},S7:{p:[[-2089.467,-392.853],[-2012.356,-113.942]],w:10,kind:"street",name:"中山街",src:"OAR"},S8:{p:[[-2012.356,-113.942],[-1816.637,-138.289],[-1798.736,-134.635]],w:10,kind:"street",name:"胜利路 · 旧站入口",src:"OAJR"},K8:{p:[[-1798.736,-134.635],[-1786.509,-132.137]],w:4,kind:"foot",name:"站前步道",src:"OJ"},S9:{p:[[-136.865,3.175],[-137.381,-150.514],[-137.427,-164.752],[-137.763,-264.418],[-137.934,-315.274],[-138.078,-357.986],[-138.214,-398.666],[-138.39,-450.964]],w:8,kind:"street",name:"罗马街",src:"OAC"},S10:{p:[[-486.949,-450.742],[-374.096,-453.512],[-138.39,-450.964],[26.572,-450.565],[173.858,-450.209]],w:9,kind:"street",name:"兴隆街",src:"AO"},S11:{p:[[-1816.637,-138.289],[-1777.286,-525.772],[-1934.166,-513.056],[-2047.429,-489.527]],w:8,kind:"street",name:"环城路",src:"AO"},S12:{p:[[-1773.666,-1028.933],[-2098.734,-1029.167],[-2210.626,-1029.243],[-2218.819,-1026.128]],w:9,kind:"street",name:"慧然路一带",src:"OA"},S13:{p:[[-1793.158,-585.714],[-1938.616,-691.205],[-1958.696,-703.712],[-2118.663,-842.049],[-2218.819,-1026.128],[-2253.569,-1136.978],[-2283.213,-1423.778],[-2283.169,-1491.403]],w:8,kind:"street",name:"沿河老街联络线",src:"OEP"},S14:{p:[[-1209.178,-1613.112],[-1392.939,-1600.426],[-1543.781,-1586.731],[-1647.479,-1575.794],[-1881.279,-1551.135],[-2017.109,-1531.983],[-2220.38,-1499.349]],w:20,kind:"street",name:"古城大道",src:"OAG"},S15:{p:[[-2818.973,-1423.59],[-2830.813,-1422.559],[-3432.998,-1331.907]],w:18,kind:"street",name:"博士湾大道",src:"OA"},S16:{p:[[-2089.467,-392.853],[-2213.672,-381.431],[-2226.21,-380.278]],w:9,kind:"street",name:"老街桥头",src:"OAG"},S17:{p:[[-2726.211,-325.948],[-2919.612,-305.535]],w:9,kind:"street",name:"老桥西引道",src:"OAG"},B1:{p:[[-2226.21,-380.278],[-2726.211,-325.948]],w:9,kind:"bridge",name:"花园大桥 · 老街",src:"OTVQR"},B2:{p:[[-2220.38,-1499.349],[-2283.169,-1491.403],[-2818.973,-1423.59]],w:18,kind:"bridge",name:"北桥 · 澴水河大桥",src:"OABG"},R18:{p:[[-474.562,-278.678],[-386.32,-274.59],[-288.207,-266.454],[-259.539,-266.065],[-137.763,-264.418]],w:5,kind:"street",name:"罗马街巷口 18",src:"EWAP"},R19:{p:[[-286.162,-26.442],[-259.539,-266.065]],w:5,kind:"street",name:"罗马街巷口 19",src:"EWAP"},R20:{p:[[-484.433,-134.243],[-271.855,-156.618],[-137.381,-150.514]],w:5,kind:"street",name:"罗马街巷口 20",src:"EWAP"},R26:{p:[[-481.413,-404.397],[-361.791,-402.732],[-138.214,-398.666]],w:5,kind:"street",name:"罗马街巷口 26",src:"EWAP"},R27:{p:[[-457.86,-362.052],[-361.791,-362.052],[-138.078,-357.986]],w:5,kind:"street",name:"罗马街巷口 27",src:"EWAP"},R28:{p:[[-468.08,-317.304],[-361.791,-317.304],[-137.934,-315.274]],w:5,kind:"street",name:"罗马街巷口 28",src:"EWAP"},M:{p:[[-1813.067,-977.371],[-1829.396,-960.047],[-1902.981,-960.047],[-1990.874,-960.047],[-2109.426,-960.047]],w:5,kind:"street",name:"北集贸市场侧路",src:"AEP"},K1:{p:[[0,0],[0,-30.51],[12.264,-42.714],[0,-61.019]],w:5,kind:"foot",name:"校园南轴线",src:"YWA"},K2:{p:[[26.572,-138.311],[20.44,-146.447],[26.572,-156.618],[23.048,-165.385],[21.638,-168.891],[14.308,-187.128],[14.308,-329.507],[14.308,-364.086],[12.264,-447.479],[26.572,-450.565]],w:5,kind:"foot",name:"北园步行轴",src:"YMW"},K3:{p:[[-137.427,-164.752],[-134.905,-164.754],[-128.773,-164.754],[-67.453,-164.754],[-47.012,-170.856],[21.638,-168.891]],w:4,kind:"foot",name:"一中侧门步道",src:"MPR"},K4:{p:[[12.264,-42.714],[65.409,-38.646],[65.409,-166.787],[23.048,-165.385]],w:5,kind:"foot",name:"教学楼东侧通道",src:"AP"},K5:{p:[[-2076.722,-406.8],[-2033.798,-412.902],[-2005.181,-298.997],[-1915.245,-321.371]],w:4,kind:"foot",name:"二中内院通路",src:"JP"},K6:{p:[[-2209.584,-248.148],[-2213.672,-381.431],[-2236.156,-718.002],[-2258.64,-1023.102],[-2297.476,-1322.099],[-2315.873,-1486.853]],w:4,kind:"foot",name:"东堤步行候选",src:"EVR"},K7:{p:[[-2213.672,-381.431],[-2209.584,-248.148],[-2234.112,-252.216]],w:3,kind:"art",name:"桥头到拟设码头",src:"ZR"},W1:{p:[[-2234.112,-252.216],[-2279.08,-250.182],[-2322.004,-270.522],[-2342.445,-319.338],[-2348.577,-392.561],[-2381.281,-557.316],[-2448.734,-774.954],[-2473.262,-958.014],[-2473.262,-1189.889],[-2493.702,-1332.269],[-2499.834,-1466.513],[-2514.142,-1686.184],[-2546.847,-1810.258],[-2595.903,-1885.516],[-2675.62,-1932.299],[-2794.172,-1991.285],[-2900.461,-2048.236],[-2949.518,-2074.678],[-3033.323,-2117.392],[-3172.316,-2145.868],[-3276.561,-2141.8],[-3366.498,-2092.985],[-3462.566,-2062.474]],w:3,kind:"boat",name:"北行水路 · 创作",src:"Z"},W2:{p:[[-2949.518,-2074.678],[-2972.002,-2056.372],[-3008.795,-2033.998]],w:2,kind:"boat",name:"靠岸支线",src:"Z"},W3:{p:[[-2726.211,-325.948],[-2783.953,-317.304],[-2790.085,-382.391],[-2788.041,-482.058],[-2720.588,-573.588],[-2694.016,-667.152],[-2694.016,-813.6],[-2724.676,-929.538],[-2749.205,-992.592],[-2743.072,-1047.51],[-2693.488,-1116.919],[-2685.908,-1122.409],[-2660.786,-1163.193],[-2657.215,-1201.327],[-2731.307,-1324.389],[-2761.017,-1372.593],[-2778.021,-1448.219],[-2780.366,-1458.631],[-2776.782,-1588.294],[-2780.592,-1646.8],[-2790.148,-1711.249],[-2825.823,-1792.457],[-2925.051,-1922.79],[-2976.091,-1960.774],[-3008.795,-2033.998]],w:3,kind:"art",name:"西岸步行候选",src:"OZ"},W4:{p:[[-3008.795,-2033.998],[-3037.411,-2005.523],[-3029.235,-1966.877],[-3053.763,-1932.299],[-3121.215,-1918.06],[-3149.832,-1887.551],[-3139.612,-1865.176],[-3104.863,-1846.871],[-3106.908,-1824.497],[-3147.788,-1810.258],[-3211.152,-1800.088],[-3231.593,-1749.239]],w:2,kind:"art",name:"林下石阶",src:"Z"},W5:{p:[[-3008.795,-2033.998],[-2978.135,-1985.182],[-2988.354,-1946.537],[-3014.926,-1916.026],[-3039.455,-1863.142],[-3031.278,-1814.327],[-3063.983,-1779.748],[-3117.128,-1761.442],[-3166.184,-1720.763],[-3200.932,-1720.763],[-3231.593,-1749.239]],w:2,kind:"art",name:"松林小径",src:"Z"},K9:{p:[[-2047.429,-489.527],[-2039.693,-480.917],[-2041.974,-443.412],[-2033.798,-412.902]],w:4,kind:"foot",name:"二中西北门接内院",src:"ARJ"}},W0=[{id:"206587384",p:[[-1742.298,259.844],[-1720.657,-68.283],[-1706.824,-361.574],[-1697.995,-519.963],[-1697.271,-533.267],[-1685.992,-741.258],[-1684.706,-765.019],[-1682.935,-796.943],[-1669.998,-1030.728]],trunk:!0},{id:"355843577",p:[[-1655.994,-1602.045],[-1659.138,-1679.003],[-1660.509,-1753.943],[-1677.123,-1858.714],[-1711.605,-1978.194],[-1750.957,-2083.443],[-1813.017,-2195.548],[-1881.795,-2290.809],[-1890.1473090380298,-2300]],trunk:!0},{id:"355843578",p:[[-1675.762,-1030.918],[-1685.477,-854.546],[-1690.031,-771.949],[-1694.422,-684.532],[-1696.631,-640.535],[-1712.368,-368.68],[-1727.725,-68.472],[-1747.881,259.435],[-1749.2925151454313,285]],trunk:!1},{id:"355843580",p:[[-1673.198,-1076.713],[-1675.762,-1030.918]],trunk:!0},{id:"355843581",p:[[-1635.228,-1599.483],[-1639.695,-1540.977]],trunk:!1},{id:"355843582",p:[[-1596.214184661945,-2300],[-1635.228,-1599.483]],trunk:!1},{id:"355843583",p:[[-1654.948,-1536.63],[-1655.994,-1602.045]],trunk:!0},{id:"355843584",p:[[-1654.948,-1536.63],[-1653.86,-1473.245],[-1653.946,-1402.387],[-1673.198,-1076.713]],trunk:!0},{id:"440388035",p:[[-1703.215,-258.735],[-1734.3022023841925,285]],trunk:!1},{id:"440388037",p:[[-1669.998,-1030.728],[-1667.588,-1077.135]],trunk:!1},{id:"440388040",p:[[-1667.588,-1077.135],[-1639.695,-1540.977]],trunk:!1},{id:"440388042",p:[[-1696.631,-640.535],[-1706.434,-573.717],[-1713.055,-529.354],[-1716.55,-496.645],[-1717.799,-484.958],[-1734.478,-176.698],[-1761.0537154850083,285]],trunk:!1},{id:"896984756",p:[[-1742.298,259.844],[-1743.710912436559,285]],trunk:!0},{id:"1229830683",p:[[-1706.434,-573.717],[-1711.663,-469.202],[-1754.4862845444268,285]],trunk:!1},{id:"1229830684",p:[[-1766.4529146116845,285],[-1740.097,-186.876],[-1738.402,-215.548],[-1731.124,-338.799],[-1726.428,-432.746],[-1722.466,-512.089]],trunk:!1},{id:"1229830685",p:[[-1716.55,-496.645],[-1726.428,-432.746]],trunk:!1},{id:"1229830689",p:[[-1727.7216741984573,285],[-1698.27,-257.935],[-1689.773,-423.242],[-1692.222,-462.86],[-1694.25,-491.155],[-1697.271,-533.267]],trunk:!1},{id:"1229830690",p:[[-1694.25,-491.155],[-1694.936,-429.796],[-1696.069,-393.328],[-1703.215,-258.735]],trunk:!1},{id:"1229830691",p:[[-1685.477,-854.546],[-1682.935,-796.943]],trunk:!1},{id:"1229830692",p:[[-1685.992,-741.258],[-1694.422,-684.532]],trunk:!1},{id:"1229830693",p:[[-1738.402,-215.548],[-1739.251,-279.634],[-1735.678,-339.642],[-1733.82,-383.138],[-1732.477,-414.738],[-1732.477,-446.274],[-1734.163,-496.934],[-1736.193,-527.125],[-1732.477,-576.445],[-1714.606,-893.145]],trunk:!1},{id:"1229830694",p:[[-1733.82,-383.138],[-1737.203,-429.786],[-1746.976,-470.71],[-1761.141,-509.962],[-1790.47,-566.665]],trunk:!1},{id:"1229830695",p:[[-1738.889,-412.344],[-1741.918,-357.992],[-1741.242,-325.117],[-1739.251,-279.634]],trunk:!1}],q0=[[-2836.34,-2294.82],[-2825.88,-2295.54],[-2785.87,-2296.25],[-2787.56,-2296.97],[-2780.11,-2297.68],[-2770.06,-2298.4],[-2758.35,-2299.11],[-2736.73,-2299.83],[-2728.65,-2300.54],[-2730.52,-2301.26],[-2730.45,-2301.97],[-2729.72,-2302.25],[-2728.98,-2299.77],[-2728.25,-2297.94],[-2727.17,-2299.09],[-2725.32,-2300.25],[-2723.48,-2301.4],[-2722.25,-2308.71],[-2722.73,-2319.42],[-2723.2,-2324.2],[-2723.68,-2326.29],[-2724.16,-2333.08],[-2721.84,-2342.97],[-2719.49,-2352.87],[-2717.14,-2358.32],[-2716.28,-2353.18],[-2716.84,-2352.58],[-2717.4,-2351.98],[-2718.56,-2351.37],[-2720.91,-2350.77],[-2723.26,-2350.17],[-2725.44,-2351.14],[-2725.52,-2353.81],[-2725.59,-2352.75],[-2725.66,-2351.05],[-2727.11,-2349.35],[-2730.31,-2347.66],[-2733.51,-2345.96],[-2733.53,-2344.27],[-2731.12,-2342.57],[-2731.85,-2340.87],[-2733,-2339.18],[-2734.2,-2337.48],[-2737.81,-2335.78],[-2739.71,-2334.09],[-2739.64,-2333.15],[-2739.57,-2332.4],[-2739.51,-2331.65],[-2739.79,-2330.9],[-2739.03,-2330.15],[-2734.2,-2329.4],[-2729.9,-2328.65],[-2727.87,-2327.9],[-2725.56,-2327.15],[-2718.56,-2326.4],[-2636.43,-2325.65],[-2625.39,-2324.9],[-2622.32,-2324.15],[-2623.1,-2323.4],[-2625.36,-2322.64],[-2627.61,-2321.97],[-2626.59,-2321.71],[-2624.67,-2321.46],[-2622.76,-2321.21],[-2622.32,-2320.96],[-2622.95,-2320.71],[-2621.32,-2320.46],[-2617.65,-2320.21],[-2613.97,-2319.96],[-2611.05,-2319.71],[-2609.28,-2319.46],[-2607.51,-2319.21],[-2608.25,-2318.96],[-2607.74,-2318.71],[-2604.11,-2318.45],[-2604.46,-2318.2],[-2604.81,-2317.95],[-2605.16,-2317.7],[-2607.75,-2317.45],[-2613.11,-2315.95],[-2607.45,-2314.21],[-2603.45,-2312.47],[-2599.68,-2310.72],[-2599.17,-2308.98],[-2601.45,-2307.24],[-2603.73,-2305.49],[-2606.01,-2303.75],[-2608.28,-2302.01],[-2610.56,-2300.26],[-2611.58,-2299.02],[-2612.31,-2297.85],[-2613.04,-2296.68],[-2613.77,-2295.51],[-2614.51,-2294.34],[-2615.24,-2293.17],[-2615.56,-2292],[-2615.54,-2290.83],[-2615.51,-2289.67],[-2615.49,-2288.5],[-2615.46,-2287.33],[-2615.44,-2286.16],[-2615.41,-2284.99],[-2615.39,-2283.82],[-2615.36,-2282.65],[-2615.34,-2281.48],[-2615.45,-2280.31],[-2615.85,-2279.14],[-2616.25,-2277.97],[-2616.66,-2276.8],[-2617.06,-2275.63],[-2617.46,-2274.46],[-2616.08,-2273.3],[-2613.48,-2272.13],[-2610.89,-2270.96],[-2609.44,-2269.79],[-2610.17,-2268.62],[-2610.91,-2267.45],[-2611.64,-2266.28],[-2612.38,-2265.11],[-2611.22,-2263.94],[-2609.64,-2262.77],[-2609.57,-2261.6],[-2610.72,-2260.43],[-2611.86,-2259.24],[-2610.96,-2258],[-2608.99,-2256.75],[-2607.32,-2255.51],[-2608.43,-2254.27],[-2603.92,-2253.02],[-2599.4,-2251.78],[-2594.88,-2250.54],[-2617.81,-2249.3],[-2623.03,-2248.05],[-2624.2,-2246.81],[-2629.59,-2245.57],[-2635.23,-2244.32],[-2636.49,-2243.08],[-2635.67,-2241.84],[-2634.86,-2240.59],[-2611.8,-2239.35],[-2563.96,-2238.11],[-2556.09,-2236.87],[-2549.67,-2235.99],[-2547.69,-2236.41],[-2545.7,-2236.83],[-2543.71,-2237.25],[-2541.73,-2237.67],[-2539.74,-2235.57],[-2537.76,-2233.34],[-2538.17,-2231.12],[-2539.14,-2228.89],[-2540.1,-2226.7],[-2541.06,-2226.64],[-2542.03,-2226.58],[-2542.99,-2226.52],[-2539.64,-2226.46],[-2534.56,-2225.13],[-2535.8,-2223.49],[-2538.1,-2221.84],[-2538.36,-2221.26],[-2538.61,-2221.58],[-2538.87,-2221.9],[-2540.7,-2221.74],[-2542.92,-2220.74],[-2545.15,-2219.74],[-2547.37,-2218.75],[-2549.59,-2217.75],[-2551.82,-2216.75],[-2551.02,-2215.75],[-2549.58,-2214.89],[-2548.13,-2214.59],[-2546.69,-2214.28],[-2548.12,-2213.98],[-2550.49,-2213.67],[-2552.85,-2214.42],[-2555.22,-2220.6],[-2557.58,-2226.79],[-2557.97,-2225.49],[-2556.85,-2217.21],[-2555.73,-2208.92],[-2555.72,-2203.19],[-2510.97,-2202.41],[-2552.92,-2201.63],[-2551.04,-2200.86],[-2549.17,-2200.08],[-2547.3,-2199.3],[-2538.47,-2198.52],[-2539.11,-2197.75],[-2539.75,-2196.97],[-2540.38,-2196.19],[-2579.31,-2195.41],[-2580.59,-2194.63],[-2578.82,-2193.86],[-2575.16,-2193.08],[-2571.5,-2192.3],[-2572.66,-2191.52],[-2584.92,-2190.75],[-2586.26,-2191.83],[-2587.6,-2193.08],[-2588.94,-2194.34],[-2590.28,-2195.59],[-2591.62,-2196.85],[-2592.95,-2198.36],[-2594.29,-2200.02],[-2595.63,-2201.68],[-2596.97,-2203.34],[-2598.31,-2205.01],[-2599.65,-2206.67],[-2600.99,-2208.33],[-2602.45,-2209.99],[-2603.94,-2211.65],[-2605.44,-2213.31],[-2606.93,-2214.98],[-2608.43,-2216.64],[-2609.93,-2218.3],[-2611.42,-2219.96],[-2612.92,-2221.62],[-2614.41,-2223.29],[-2615.91,-2224.95],[-2617.4,-2226.61],[-2618.9,-2228.27],[-2620.39,-2229.15],[-2621.89,-2227.72],[-2623.38,-2226.28],[-2624.88,-2224.85],[-2626.38,-2224.72],[-2627.87,-2227.16],[-2629.35,-2229.6],[-2630.81,-2232.04],[-2632.28,-2234.47],[-2633.74,-2236.83],[-2635.2,-2238.43],[-2636.67,-2240.03],[-2638.13,-2241.64],[-2639.59,-2243.24],[-2641.05,-2244.84],[-2642.52,-2246.45]],X0={"01-01":[0,0],"01-02":[26.57,-449.51],"01-03":[-134.91,-164.75],"01-10":[26.57,-146.45],"01-16":[65.41,-292.9],"01-18":[-14.31,-256.28],"01-19":[-14.31,-325.44],"01-21":[42.92,-410.87],"01-22":[-108.33,-227.81],"01-23":[-71.54,-227.81],"01-25":[-102.2,-126.11],"03-01":[-1671.6,-1054.3],"03-02":[-1647.48,-1575.79],"03-03":[-1892.76,-968.18],"04-01":[-2076.72,-406.8],"04-19":[-2039.69,-480.92],"04-02":[-1972.48,-374.26],"04-03":[-1954.08,-333.58],"05-01":[-1774.21,-130.18],"05-04":[-1729.24,-4.07],"06-01":[-2476.21,-353.11],"06-02":[-2519.68,-1461.47],"06-03":[-2234.11,-252.22],"06-07":[-2250.46,-248.15],"06-08":[-2217.76,-187.13],"07-01":[-3008.79,-2019.76],"07-02":[-3231.59,-1749.24]},Y0={west:[[0,0],[0,26.576],[-136.865,3.175],[-499.133,-71.753],[-478.842,-201.998],[-474.069,-287.507],[-478.251,-377.928],[-486.949,-450.742],[-498.732,-508.642],[-537.168,-624.546],[-623.053,-886.225],[-641.333,-940.136],[-648.25,-958.288],[-655.631,-957.844],[-704.395,-965.252],[-715.825,-975.941],[-796.061,-994.859],[-985.901,-1032.293],[-1153.937,-1042.959],[-1573.968,-1068.707],[-1578.816,-1069.007],[-1671.598,-1054.305],[-1696.022,-1050.434],[-1773.666,-1028.933],[-1813.067,-977.371],[-1958.696,-703.712],[-1963.756,-693.734],[-2039.999,-506.602],[-2047.429,-489.527],[-2089.467,-392.853],[-2076.722,-406.8]],north:[[0,0],[0,26.576],[-136.865,3.175],[-499.133,-71.753],[-478.842,-201.998],[-474.069,-287.507],[-478.251,-377.928],[-486.949,-450.742],[-498.732,-508.642],[-537.168,-624.546],[-623.053,-886.225],[-641.333,-940.136],[-648.25,-958.288],[-655.631,-957.844],[-704.395,-965.252],[-715.825,-975.941],[-796.061,-994.859],[-985.901,-1032.293],[-1153.937,-1042.959],[-1573.968,-1068.707],[-1578.816,-1069.007],[-1671.598,-1054.305],[-1696.022,-1050.434],[-1773.666,-1028.933],[-1813.067,-977.371],[-1958.696,-703.712],[-1963.756,-693.734],[-2039.999,-506.602],[-2047.429,-489.527],[-2039.693,-480.917]],station:[[-2089.467,-392.853],[-2012.356,-113.942],[-1816.637,-138.289],[-1786.509,-132.137]]},J0={links:V0,rail:W0,bank:q0,anchors:X0,trips:Y0},Xt=(n,e)=>[n>=1694?(n-1834)*2:-280+(n-1694)*.89,e>=781?(e-1003)*2.01:-446.22+(e-781)*1.07],Qt=([n,e],t,i)=>[n+t,e+i],WA=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1]),Da=(n,e,t)=>[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t],K0=(n,e,t,i)=>{const r=WA(n,e)||1,s=(e[0]-n[0])/r,o=(e[1]-n[1])/r;return[n[0]+t*s-i*o,n[1]+t*o+i*s]},Ot=(...n)=>n.map(e=>Xt(...e)),Ua=Xt(1834,1003),El=[26.46,-432.15],j0=Xt(1767,1005),so=Xt(812,810),tc=Qt(so,22,-7),La=Xt(966,938),_l=Xt(1016,485),Z0=Xt(1766.5,904),xl=[-5.44,-120.4],$0=[Ua,...Ot([1834,1016],[1767,1005],[1590,968])],e1=Ot([1590,968],[1600,904],[1602,862],[1600,817],[1596,781],[1590,753],[1571,696],[1520,541],[1517,532]),t1=Ot([1517,532],[1489,528],[1445,514],[1352,495],[1269,490],[1064,478],[1016,485],[966,497]),n1=Ot([966,497],[947,522],[876,657],[832,762],[812,810]);Ot([1025,216],[1025,313],[1016,485],[1009,639],[999,825],[992,969],[982,1131]);const vl=Ot([942,532],[903,531],[860,531]);function qA(n,e,t,i){const r=Math.cos(i),s=Math.sin(i);return{origin:n,angle:i,point:(l,c)=>[n[0]+r*(l-e)-s*(c-t),n[1]+s*(l-e)+r*(c-t)],local:([l,c])=>[e+r*(l-n[0])+s*(c-n[1]),t-s*(l-n[0])+r*(c-n[1])]}}const mi=qA(tc,-76,-205,1.41),Ei=qA(Qt(La,3.85,0),70,-215,Math.PI/2+.02152);[...Ot([849,947],[945,935],[953,938],[966,938])];Ot([832,762],[888,751],[964,745],[945,935]);const rs=Ot([745,816],[500,843]),Kr=Ot([475,300],[717,270]),Zn=Ot([718,1130],[710,1e3],[694,879],[685,810],[669,729],[636,622],[624,532],[624,418],[614,348],[611,282],[604,174],[588,113],[564,76],[525,53],[467,24],[415,-4],[350,-38],[282,-52],[231,-50],[187,-26],[140,-11],[40,-17]),nc=Qt(Zn[2],45,0);Qt(Zn[2],28,0);const XA=Da(Zn[16],Zn[17],.69);Qt(XA,-15,22);const jr=Qt(XA,-27,42),Zr=Xt(253,143);[rs[1],...Ot([472,847],[469,815],[470,766],[503,721],[516,675],[508,603],[501,546],[489,515],[492,488],[516,454],[534,412],[483,328]),Kr[0],...Ot([475,222],[469,162],[451,122],[403,58],[378,39])];[Kr[1],...Ot([717,303],[731,444],[748,499],[807,497],[966,497])];[...Ot([348,22],[352,36],[340,53],[307,60],[293,75],[298,86],[315,95],[314,106],[294,113],[263,118])];[...Ot([377,27],[372,46],[359,61],[347,87],[351,111],[335,128],[309,137],[285,157],[268,157]),Qt(Zr,6,0)];rs[0],Xt(749,879);const i1=[[[-135,-406],[-318,-406]],[[-135,-231],[-259,-231]],[[-135,-115],[-267,-115]],[[-135,-91],[-190,-91]]];for(const n of i1);rs[0];[...$0,...e1.slice(1),...t1.slice(1),...n1.slice(1)];const r1=[rs,Kr];r1.flatMap(([n,e],t)=>(t?[.435,.695]:[.135,.374]).flatMap(i=>[-1,1].map(r=>K0(n,e,WA(n,e)*i,(t?15:12)*r*.28))));function In(n,e,t,i,r=0,s=0){const o=fr(e,t);return{name:n,p:o,spawn:o,yaw:i,level:r,pitch:s}}Qt(Ua,0,21),Qt(j0,0,-8),Qt(_l,44,-6),vl[1],Qt(vl[0],0,0),Qt(so,0,0),Qt(La,-32,-2),Math.PI/2,Da(...rs,.5),Da(...Kr,.5),Kr[0],Qt(Zr,0,13),Qt(El,0,8),Qt(jr,0,-3.6),In("崇德楼正门",-2.8,-70,0,0,.29),In("楼底花园",11.55,14.75,Math.PI,0,-.1),In("高一（1）班",-2.05,7.87,2.65,0,-.11),In("微机室门口",1.35,.46,Math.PI/2,2*Wt),In("六楼中廊",1.35,-7,0,5*Wt),In("沁园春·雪",-30.6,42.36,Math.PI,0,.19),In("篮球场",-9.3,134,.41),In("田径场",-42.5,166,1.65),In("草坪长廊",-18,305,-1.3),In("学生食堂",-46.34,295.7,0,0,.09),mi.point(-76,-214),mi.point(-76,-214),mi.angle,mi.point(-54,-224.8),mi.point(-54,-224.8),mi.angle-Math.PI/2,Ei.point(70,-209),Ei.point(70,-209),Ei.angle-.42,Ei.point(71,-225.4),Ei.point(71,-225.4),Ei.angle+.89;Xt(1670,987),Xt(1695,781),Xt(1599,855),Xt(1290,491),Xt(878,654),Xt(1004,725),Zn[6],Zn[21],Zn[18],Zn[15];const Sn=3.6,s1=[-226.6,-246.6],YA=-52.42,Ys=-226,Br=4.5,{abs:Ls,round:Cl}=Math,o1=(n,e)=>Ls(n-YA)<2.35&&e<Ys&&e>=Ys-Br-2.36;function a1(n,e,t){const i=Cl(t/Sn);if(o1(n,e)){const a=Ys-e,l=n-YA;if(Ls(l)>2.03)return;if(a>=Br)return Ls(l)<.31&&a<Br+.32||a>Br+2.05?void 0:t<Sn?Sn*.5:Sn*1.5;if(Ls(l)<.31)return;const c=(l<0?1:-1)*a/Br*Sn*.5,A=Cl((t-c)/Sn)*Sn+c;return A>=0&&A<=2*Sn?A:void 0}if(i===0)return 0;if(i<0||i>2)return;const r=n>-100.05&&n<-97.14&&e>-245.96&&e<-223.64,s=n>=-97.3&&n<-50.4&&e>=(n<-55.1?-226.36:Ys)&&e<-223.64,o=n>=-97.3&&n<-55.38&&e>=-246.32&&e<-243.64;if(r||s||o||n>-96.68&&n<-55.32&&s1.some(a=>e<=a+.35&&e>a-7.46))return i*Sn}const c1=(n,e)=>Math.floor(n/6)*1024+Math.floor(e/6);function Il(n){const e=new Map;for(const t of n)for(let i=Math.floor((t.x-t.w-.3)/6);i<=Math.floor((t.x+t.w+.3)/6);i++)for(let r=Math.floor((t.z-t.d-.3)/6);r<=Math.floor((t.z+t.d+.3)/6);r++){const s=i*1024+r;e.has(s)||e.set(s,[]),e.get(s).push(t)}return e}let JA=new Map,KA=new Map;function l1({second:n=[],station:e=[]}){JA=Il(n),KA=Il(e)}function A1(n,e){const t=n[1]<-300,[i,r]=(t?mi:Ei).local(n),s=t?JA:KA;for(const o of s.get(c1(i,r))??[])if((o.floor===void 0||o.floor===Math.round(e/Sn))&&Math.abs(i-o.x)<o.w+.22&&Math.abs(r-o.z)<o.d+.22)return;return t?a1(i,r,e):0}const f1=[147.7,154.4,161.1].flatMap(n=>[12.1,6.1,.1,-5.9].map(e=>({x:e,z:n})));f1[0].z;const u1={left:-58.6,right:-2.6,back:26.2,top:29.98,lip:32.3,foot:38.76,h:1.92,side:3.2,rest:1.18},h1={left:-23.53,right:17.63,back:-39.62,top:-37.86,lip:-34.06,foot:-32.3,h:.6,side:1.76,rest:0};function jo(n,e){const t=e<0?h1:u1;if(e<=t.back||e>=t.foot||n<=t.left||n>=t.right)return 0;const i=t.foot-t.lip-t.rest,r=Math.max((t.foot-t.rest-e)/i,Math.min(.5,(t.foot-e)/i));return t.h*Math.min(1,(n-t.left)/t.side,(t.right-n)/t.side,(e-t.back)/(t.top-t.back),r)}const jA={name:"中楼梯",x:3.4,dir:1,deck:-3.32},oo=[{name:"东楼梯",x:-21.36,dir:-1,deck:-16.57},jA,{name:"西楼梯",x:22.2,dir:1,deck:17.52}],ZA=-17.7,Zo=5.04,$A=8.37,d1=3.41,Sl=Wt/2,p1=(n,e)=>n>=-21.35&&n<=22.2&&e>=-14.27&&e<=-10.98,g1=(n,e)=>n>2.91&&n<22.61&&e>=-11.31&&e<-4.04;function m1(n,e){if(!(Math.abs(e-ZA)>d1+.03))return oo.find(t=>(n-t.deck)*t.dir>=0&&(n-t.x)*t.dir<=$A)}function E1(n,e,t,i){const r=(e-n.x)*n.dir,s=t-ZA,o=Math.round(i/Wt);if(r<0)return r>-.29&&(Math.abs(s)<.6||Math.abs(s)>3.02||o===0&&s<0||o===5&&s>0)||s>3.1&&e<-21.35||s<-3.08&&(o||n===oo[2])?void 0:o*Wt;if(Math.abs(s)>3.02||r>$A-.29||r<Zo+.29&&Math.abs(s)<.6)return;if(r<Zo){const l=Math.sign(s)*Sl*r/Zo,c=Math.round((i-l)/Wt)*Wt+l;return c>=0&&c<=Wt*5?c:void 0}const a=Math.floor(i/Wt)*Wt+Sl;if(a>0&&a<5*Wt)return a}const{abs:st,min:_1,max:x1,hypot:v1,round:C1}=Math,I1=n=>x1(0,_1(2,Math.floor((n+11)/10))),S1=(n,e)=>e<-24.16&&e>-33.85&&n>3.4&&n<6.66,M1=[[2.919,9.22,.25],[2.938,-.913,.203],[2.931,-5.62,.162]];function y1(n,e,t=1,i=.22){return t!==1&&t!==5?!1:st(n+.362)<.168+i&&st(e-6.34)<.191+i||st(n-2.936)<.168+i&&st(e-3.78)<.191+i||t===5&&st(n-2.961)<.22+i&&st(e-13.17)<.18+i?!0:n>2.18&&M1.some(([r,s,o])=>v1(r-n,s-e)<i+o)}function w1(n,e){return e<-34||e>21.74||n<-32.12||n>3.01||e<-11.1&&n>-16.68?!1:e>18.6&&n>-9.52?n>.02&&n<2.77||e>19.34:n<-9.49}let ef=[],br=new Map;function tf(n,e){return(n+64)*1024+e}function B1(n){l1(n),ef=n.floors,br.clear();for(const e of n.barriers)for(let t=Math.floor((e.x-e.w-.4)/8);t<=Math.floor((e.x+e.w+.4)/8);t++)for(let i=Math.floor((e.z-e.d-.4)/8);i<=Math.floor((e.z+e.d+.4)/8);i++){const r=tf(t,i);br.has(r)||br.set(r,[]),br.get(r).push(e)}}function b1(n,e=0){if(n[0]<-875&&n[0]>-1100&&n[1]>-500&&n[1]<-55)return A1(n,e);const[t,i]=VA(...n);if(t<-99||t>69||i<-129||i>322)return 0;const r=br.get(tf(Math.floor(t/8),Math.floor(i/8)))||[],s=C1(e/Wt),o=s*Wt;if(i<-34||i>26.1||t<-46.6||t>33.1||i>=21.65&&t<=3.01&&t>=-32.5||t>=17.42&&i<=-26){if(s)return;for(const c of r)if(st(t-c.x)<c.w+.22&&st(i-c.z)<c.d+.22)return;if(i<-34){if(i>-34.36&&st(t)>3&&t>=-46.6&&t<17.42)return;for(const c of[-1,1])for(const A of[0,1])if(st(t-c*(5.7+6*A))<.29&&st(i+56+A*12)<3.42)return}return i>21.64&&i<26.14&&t>-32.35&&t<3.16&&i<22.4&&st(t-1.29)>1.14?void 0:jo(t,i)}if(s<0||s>5)return;const a=m1(t,i);if(a)return E1(a,t,i,e);if(p1(t,i)){if(i<-13.95&&(t<-21.02||t>21.94||t>-16.82&&t<-3.02||t>3.11&&t<17.81)||i>-11.3&&(t<-.31&&(s||t>-9.49)||t>21.98))return;for(const c of[-21.29,-15.39,-9.24,3.36,11.78,17.45,22.21])if(st(t-c)<.36&&st(i+11.04)<.36)return;return o}if(i<-14.24&&i>-21.13&&t>-32.4&&t<32.45)return;if(i<-21.13&&t>=jA.deck&&t<=3.36&&!s){if(t<-3.08||t>3.12&&st(i+26.35)>.53)return;for(const c of r)if(c.z<-24&&st(t-c.x)<c.w+.22&&st(i-c.z)<c.d+.22)return;return jo(t,i)}if(!s&&S1(t,i)&&t<6.43&&i<-24.38&&i>-33.59){if(t<3.74&&st(i+26.35)>.53)return;for(const c of r)if(c.studio&&st(t-c.x)<c.w+.22&&st(i-c.z)<c.d+.22)return;return 0}if(!s&&t>3.32&&t<=3.43&&st(i+26.35)<.53)return 0;if(g1(t,i)){if(t<3.81&&i>-8.35||i>-4.72&&!(t>7.55&&t<10.35||t>20.14&&t<22.95))return;if(i<-10.69){for(const c of[3.36,11.78,17.45,22.21])if(st(t-c)<.36)return}return o}if(w1(t,i)&&!s){if(i<-21.1&&t<-21.36&&i>-21.42||i<-33.61)return;for(const c of r)if(st(t-c.x)<c.w+.22&&st(i-c.z)<c.d+.22)return;return jo(t,i)}if(i<-10.71&&(t<-.31||t>3.43))return;if(I0(t,i)||S0(t,i)||t>=7.55&&t<=10.35&&i>=-4.7&&i<-4.04)return o;if(!s&&t>2.94&&t<zn+.4&&i>=-1.39&&i<=16.2&&B0(t,i))return 0;if(i>=-4.67&&t>3.43&&t<zn+.19||t>=zn+.19&&i<-4.04&&t>=22.61)return;const l=C0(t,i);if(t<=3.43||l){const c=l?Ri(t):t,A=l?v0(i):i;if(!l&&y1(t,i,s)||c<-8.78||l&&A<-10.65||A>18.65&&(!l||t>Ri(.29))||c>2.965&&(l||i>-8.35||i<-10.64))return;const f=A-(I1(A)*10-6);if(c<-.38&&st(f)>4.66||st(c+.7)<.325&&st(st(f)-3.55)>.445)return;if(c<-.32){for(const d of ef[s]??[])if(st(t-d.x)<d.w/2+.22&&st(i-d.z)<d.d/2+.22)return}return o}}const{anchors:bt,links:be,trips:Ur,rail:ic,bank:Lr}=J0,{PI:Ze,cos:oi,sin:on,atan2:T1,hypot:dn,abs:Ae,min:Di,max:rn,floor:Yt,round:$r}=Math,_t=(n,e=0,t=1)=>rn(e,Di(t,n)),Ft=n=>_t(n)**2*(3-2*_t(n)),hn=(n,e,t)=>n+(e-n)*t,vt=(n,e)=>dn(n[0]-e[0],n[1]-e[1]),ti=(n,e)=>T1(e[1]-n[1],e[0]-n[0]),Re=([n,e],t,i,r=0)=>[n+i*oi(t)-r*on(t),e+i*on(t)+r*oi(t)],Pr=([n,e],t,[i,r])=>[(i-n)*oi(t)+(r-e)*on(t),(r-e)*oi(t)-(i-n)*on(t)],sn=(n,e,t)=>[hn(n[0],e[0],t),hn(n[1],e[1],t)],nf=(n,e)=>Yt(n/128)+","+Yt(e/128),R1=(n,e)=>"HY_"+[n,e].map(t=>(t=Yt(t/128),(t<0?"-":"+")+String(Ae(t)).padStart(2,"0"))).join("_"),er=n=>n.slice(1).reduce((e,t,i)=>e+vt(n[i],t),0);function Mi(n,e){for(let t=1;t<n.length;t++){const i=n[t-1],r=n[t],s=vt(i,r);if(e<=s||t===n.length-1)return[sn(i,r,_t(e/s)),ti(i,r)];e-=s}}function Nt(n,e,t){let i=1/0,r=0,s;for(let o=1;o<n.length;o++){const[a,l]=n[o-1],c=n[o][0]-a,A=n[o][1]-l,f=c*c+A*A,d=_t(((e-a)*c+(t-l)*A)/(f||1)),g=e-a-d*c,E=t-l-d*A,p=g*g+E*E;p<i&&(i=p,s=[Math.sqrt(i),r+d*Math.sqrt(f),(E*c-g*A)/Math.sqrt(f),o,d]),r+=Math.sqrt(f)}return s}const nn=[["03-01","S3",24,5.95,12],["03-02","S14",33,6.2,14]].map(([n,e,t,i,r])=>{const s=bt[n],o=be[e].p,a=n==="03-01"?o.length-1:3;return{id:n,p:s,a:ti(s,o[a-1]),half:t,drop:i,span:r}}),rf=(n,e)=>n.id==="03-01"?rn(0,-24.73-e)*.11342+rn(0,e-93.94)*.2226:0,rc=(n,e)=>n.id==="03-01"&&e<0?75:144,sf=(n,e,t=0)=>Re(n.p,n.a,e,t+rf(n,e));function of(n,e){const[t,i]=Pr(n.p,n.a,e);return[t,i-rf(n,t)]}const ao=["B1","B2"].map(n=>({...be[n],id:n,l:er(be[n].p)})),Js=-8.1,Pa=-7.47,Fr=[42.2,-423.15],ni=[-1774.21,-132.2],$o=be.K7.p.at(-1),Ks=be.W2.p.at(-1),bi=bt["07-02"];function D1(n){const e=_t((n+1880)/10,0,Lr.length-1.001),t=Yt(e),i=o=>hn(Lr[t][o],Lr[t+1][o],e-t);let r=i(0),s=i(1);if(n<-1880){const o=Ft((-1880-n)/142),a=-2590+1.9*(n+1880);r=hn(r,a-62,o),s=hn(s,a+62,o)}return[r,s]}function Et(n,e){if(n>-1410)return 0;if(n>-1910){for(const a of nn){const[l,c]=of(a,[n,e]),A=rc(a,l);if(Ae(l)>a.half+A||Ae(c)>a.span+11)continue;const f=Ft((Ae(c)-a.span)/11),d=_t((Ae(l)-a.half)/A),g=d<.1?d*d/.18:d>.9?1-(1-d)**2/.18:(d-.05)/.9;return-a.drop*(1-g)*(1-f)}return 0}if(n>-2150)return 0;const[t,i]=D1(e),r=rn(t-n,n-i),s=rn(r,0);let o=0;if(n<-2740&&e<-1490){const a=dn((n-bi[0])*.85,e-bi[1]);o=57*(1-Ft((a-16)/351))*(1+.058*on(n/25)*on(e/39)*Ft((a-20)/100)),o*=Ft((-e-1490)/160)}if(n<-2180&&e<-1810){const a=vt([n,e],Ks);let l=Nt(be.W1.p,n,e)[0];n<-2920&&(l=Di(l,Nt(be.W2.p,n,e)[0]+30));const c=l-37,A=hn(-10.8,o,Ft((c+4)/34)),f=o-10.8*(1-Ft(s/13));return hn(f,hn(-1,A,Ft(a/46)),Ft((-e-1880)/150))}if(n>-2237&&n<-2207&&Ae(e+250)<11){const a=Nt(be.K7.p.slice(-2),n,e)[0];if(a<6)return Di(-10.8*(1-Ft(s/13)),hn(-8.5*_t((-2209.5-n)/14),0,Ft((a-2)/4)))}if(n>-2245&&n<-2188&&Ae(e+181)<33){const a=o-10.8*(1-Ft(s/13)),l=-7.79+.06*on(e*.66+n*.31)+.09*oi(e*.29);return hn(a,rn(a,l),1-Ft((dn((n+2216)*1.43,e+181)-20)/12))}return r<0?-10.8:o-10.8*(1-Ft(s/13))}function af(n,e){return n.id==="B2"&&["K6","W3","S13"].some(t=>Nt(be[t].p,...e)[0]<be[t].w/2+1.2)}function cf(n,e){return 1.85*on(Ze*_t((e-102)/(n.l-204)))**2}function U1(n,e){if(n[0]==="B"){const t=ao[n==="B1"?0:1];return cf(t,Nt(t.p,...e)[1])}return n==="K7"||n==="K6"||n==="S16"||n==="S17"||n==="S15"||n==="S13"||n==="S14"&&e[0]<-2e3?0:n==="W3"&&vt(e,Ks)<42?hn(-1,Et(...e),Ft(vt(e,Ks)/42)):Et(...e)}function yi(n,e){if(["W3","W4","W5"].includes(n)){const t=vt(e,Ks);return hn(-1,Et(...e),Ft(t/48))}return n==="K7"?Pa*_t((-2210.6-e[0])/13):U1(n,e)}const lf=Object.entries(be).filter(([,n])=>n.kind==="street"),L1=lf.flatMap(([n,e])=>e.p.map(t=>({id:n,p:t,w:e.w}))),P1=lf.flatMap(([n,e])=>L1.flatMap(t=>{if(t.id===n)return[];const[i,r]=Nt(e.p,...t.p);return i>1||["S3","S4"].includes(n)&&["S3","S4"].includes(t.id)?[]:[{id:n,along:r,buffer:t.w/2+2.2}]}));function F1(){const n=new Map,e=new Map;function t(p){const h=nf(...p);return n.has(h)||n.set(h,{k:h,objects:[],lots:[],spans:[]}),n.get(h)}function i(p,h,u,v=0,C={}){const m=dn(h,u)/2+.35,S={p,w:h/2,d:u/2,a:v,...C};for(let B=Yt((p[0]-m)/128);B<=Yt((p[0]+m)/128);B++)for(let w=Yt((p[1]-m)/128);w<=Yt((p[1]+m)/128);w++){const y=B+","+w;e.has(y)||e.set(y,[]),e.get(y).push(S)}}function r(p,h,u=0,v=0,C=1,m=215,S=!1){t(h).objects.push({id:"old-"+p,p:h,a:u,y:v,size:C,range:m,review:S})}function s(p,h,u,v,C,m="街坊"){t(p).lots.push({p,w:h,d:u,a:v,floors:C,tag:m}),i(p,h,u,v,{review:!0})}function o(p,h,u,v){let C=0;for(let m=1;m<h.length;m++){const S=h[m-1],B=h[m],w=vt(S,B),y=Math.ceil(w/42);for(let x=0;x<y;x++){const _=sn(S,B,x/y),T=sn(S,B,(x+1)/y);t(sn(_,T,.5)).spans.push({id:p,p:_,q:T,w:u,kind:v,d:C+w*x/y,l:w/y})}C+=w}}for(const[p,h]of Object.entries(be))if(h.kind!=="boat"&&p!=="K7"){const u=p==="K2"?[...h.p.slice(0,-2),[14.308,-405],[26.57,-405],[26.57,-449.51]]:h.p;o(p,u,h.w,h.kind)}o("K7",be.K7.p.slice(-2),3,"art");for(const p of ic)o("rail"+p.id,p.p,1.435,"rail");let a=186;const l=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296,c=Object.entries(be).filter(([,p])=>p.kind==="street"||p.kind==="foot"),A=(p,h,u)=>c.every(([v,C])=>v===u||Nt(C.p,...p)[0]>C.w/2+h),f=[];function d(p,h,u,v,C=23){const m=be[p];for(let S=u;S<Di(v,er(m.p)-8);S+=C){const[B,w]=Mi(m.p,S),y=9+l()*3,x=C-1-l()*3,_=Re(B,w,0,h*(m.w/2+y/2+4.6)),T=w+(h>0?Ze:0);if(!A(_,dn(x,y)/2+1.3,p)||f.some(([U,L])=>vt(U,_)<L+x*.5+.6)||_[0]<-1450&&_[0]>-1870&&_[1]<-800||p==="S2"&&_[1]>-448&&h===1)continue;f.push([_,x/2]);const D=2+Yt(l()*3);if(!(p==="S9"&&(vt(_,[-151,-419])<8||vt(_,[-151,-159])<8))&&(s(_,x,y,T,D,"商住"),p==="S9"||p==="R18"||p==="S2"&&S<401)){const U=x/$r(x/3.45);r("hood",Re(_,T,-x/2+U*.5,y/2+.56),T,2.32,1,118,!0),r("bay",Re(_,T,x/2-U*.5,y/2+.22),T,4.36,1,117,!0),r("balcony",Re(_,T,-x/2+U*1.5,y/2+.62),T,3.75,1,110,!0)}}}d("S9",-1,23,450,16);for(const p of["S1","S2","S3","S5","S7","S8","S10","S12","S14"])for(const h of[-1,1])p==="S1"&&h===-1||p==="S10"&&h===1||p==="S7"&&h===-1||d(p,h,p==="S3"?32:22,p==="S5"?505:p==="S14"?306:p==="S8"?176:1e4,p==="S3"?34:24);for(const p of["R18","R26","R27","R28","R20"])d(p,-1,38,302,26);for(const[p,h]of c)if(!(!p.startsWith("S")||h.kind!=="street"))for(let u=13;u<er(h.p)-10;u+=14+l()*6){const[v,C]=Mi(h.p,u);for(const m of[-1,1]){const S=Re(v,C,0,m*(h.w/2+1.18));!A(S,3.5,p)||Ae(S[0]+1661)<159&&S[1]<-800||Ae(S[0])<32&&Ae(S[1])<48||p==="S9"&&m===1||p==="S13"||p==="S16"||Et(...S)<-.1||(r("shade-tree",S,l()*6,0,.76+.46*l(),270),i(S,.38,.38))}}for(const p of[-105,-70])for(const h of[-264,-231,-198])s([p,h],27,13,0,4,"宿舍");for(let p=0;p<3;p++)for(let h=0;h<3;h++){const u=-33+18.5*p,v=-290+33.6*h;for(const C of[-1,1])r("goal",[u,v+13.4*C],C>0?0:Ze),i([u,v+14.8*C],.48,.8)}for(const p of[-31,-23,-15,-7])for(const h of[-333,-326,-319])r("ping",[p,h]),i([p,h],1.81,2.74);for(const p of[-184,-217,-247,-284])for(const h of[-115,-101,-77,-62]){const u=[h,p+3.6];r("shade-tree",u,(h+p)*.45,-.03,.86,162),i(u,.4,.4)}for(const p of[-183,-217,-245,-282])for(const h of[-87,-49])r("promenade",[h+2.54,p+2.86],0,0,1,118);for(const p of[-44,12])for(const h of[-307,-206])r("lights",[p,h]);for(let p=-402;p<-189;p+=11)for(const h of[8,19])(p<-370||p>-341)&&(r("shade-tree",[h,p],l()*6),i([h,p],.38,.38));r("grandstand",[114,-296]),i([114,-296],6.7,77),r("arbor",[-17,-357]),r("dining",Fr,Ze),r("bike-shed",[-102,-126]);for(let p=0;p<10;p++)r("citybike",[-108+p*1.3,-126],.27,0,1,56);i([-102,-126],15,2),r("booth",[-144.5,-159],1.57),i([-144.5,-159],2.42,2.12),r("studio-print",[-151,-419],-Ze/2,0,1,143,!0),i([-151,-419],6.7,5.4,-Ze/2,{review:!0});for(let p=0;p<7;p++)for(const h of[-1,1]){const u=[-1848-p*16,-960+h*7];r("booth",u,h===1?Ze:0,0,1,125),i(u,2.15,2.45)}for(const p of[-967,-953])for(let h=0;h<15;h++){const u=-1952+h*8;i([u,p+(p===-967?-2.1:2.1)],6.8,1.36)}for(let p=0;p<4;p++)r("citybike",[-1818-p*.92,-979],.32);for(let p=0;p<5;p++)r("booth",[-2201,-402-5*p],Ze/2,0,1,130),i([-2201,-402-5*p],2.45,2.16);const g=Re(bt["04-01"],-.14,12),E=1.71;r("second",Re(g,E,-1,-5),E);for(const[p,h]of[[[-2032,-483],[-1900,-509]],[[-1900,-509],[-1876,-410]],[[-2047,-474],[-2062,-436]],[[-2057,-381],[-2011,-208]]])i(sn(p,h,.5),vt(p,h),.35,ti(p,h));for(const p of[-2020,-2006,-1992,-1978,-1964,-1950,-1936])for(const h of[-452,-436,-273])r("shade-tree",[p,h],l()*Ze,0,1,250),i([p,h],.35,.35);for(const p of[-1,1])i(Re(g,E,p*16.7,0),24.4,1.6,E);for(const[p,h]of[["04-02",-.21],["04-03",-.26]]){const u=bt[p];r("classwing",u,h),i(u,50,18,h)}s([-1916,-377],34,12,1.35,3,"校舍"),s([-1960,-226],48,23,-.2,3,"校舍"),r("station",ni,Ze/2),r("platform",[-1756,-198],Ze/2,.515),r("station-sign",[-1755,-165],-Ze/2,.5),r("footbridge",[-1728,-4],Ze/2);for(const p of[-1711,-1754])for(const h of[-76,-95])r("promenade",[p,h]);for(const p of[-1,1])i(Re([-2039.69,-480.92],-.21,p*5.12),4.16,2.66,-.21);for(const p of[-1,1])i([26.57+p*6.21,-443],4.21,2.73);for(const p of[-967,-953])for(let h=0;h<16;h++)for(const u of[-1,1])i([-1956+h*8,p+3.66*u],.14,.14);for(let p=0;p<4;p++)r("carriage",[-1726+1.32*p,-109-p*24.45],-1.516,.19);for(let p=0;p<5;p++)r("promenade",[-1791,-107-p*12]);for(let p=0;p<4;p++)r("promenade",[-2216,-274-p*24]);r("ferry",bt["06-07"],Ze/2,Js-.23),r("pavilion",[-3007,-2016],-.33,Et(-3007,-2016));for(const p of[[-3007,-2016],Re(bi,0,-6,-9)])i(p,8.12,11.94,p[0]<-3100?.6:-.33);for(let p=0;p<80;p++){const h=[-3008+l()*115,-2020+l()*88];Et(...h)<-.1||vt(h,[-3007,-2016])<8||["W3","W4","W5"].some(u=>Nt(be[u].p,...h)[0]<5)||r("pine-tree",h,l()*6,Et(...h)-.14,.8+l()*.69,255)}r("pavilion",Re(bi,0,-6,-9),.6,57);for(const p of["W4","W5"])for(let h=30;h<er(be[p].p)-16;h+=36){const[u,v]=Mi(be[p].p,h),C=Re(u,v,0,2);r("stone-lamp",C,v,Et(...C))}for(let p=0;p<1200;p++){const h=[-2800-l()*798,-2010+l()*510];Et(...h)<1||vt(h,bi)<24||["W3","W4","W5","S15"].some(u=>Nt(be[u].p,...h)[0]<6)||r("pine-tree",h,l()*6,Et(...h)-.26,.8+l()*.7,355)}for(const p of["K6","W3"])for(let h=30;h<er(be[p].p);h+=11){const[u,v]=Mi(be[p].p,h),C=Re(u,v,0,6);Ae(C[1]+379)<18||Ae(C[1]+1460)<54||Et(...C)<-1||r("shade-tree",C,l()*6,Et(...C),.8+l()*.54,225)}return{cells:n,solids:e}}function Q1(n,e){e.barriers=e.barriers.filter(s=>!(s.x===-22.05&&s.z===-109.31)),B1(e);const t={review:!0,year:2004};function i(s,o,a=0){if(s<-3655||s>380||o<-2330||o>278)return;const l=[s,o];if(s>-76&&s<62&&o>-161&&o<11){const[c,A]=VA(s,o);if(c>-51&&c<37&&A<44&&A>-127)return t.year===2004&&dn(c+22.05,A+109.31)<1.37||A>-34&&A<26&&c>-18.23&&c<-13.97&&[-5.88,3.17,12.77].some(f=>Ae(A-f)<3.42)||t.year===2016&&Ae(A+53.62)<.32&&(Ae(c+8.74)<.32||Ae(c-1.68)<.32)||t.year===2016&&Ae(A+117.72)<.64&&Ae(Ae(c+4.14)-4.35)<.54||A>-82.63&&A<-80.09&&c>-15.62&&c<-10.06?void 0:b1(l,a)}if(!(Ae(s-24)<.27&&o<-202&&o>-375&&(o+375)%35<30)&&!(Ae(s-108)<.24&&o>-381&&o<-202||s>24&&s<108&&(Ae(o+202)<.24||Ae(o+381)<.24))&&!(s>=-131&&s<=126&&o>-443&&o<1&&(o>-1&&Ae(s)>21||o<-441.9&&Ae(s-26.57)>4||s>124.9||s<-129.48&&(t.year===2016||Ae(o+164.75)>2.7)))&&!(Ae(s+130)<.45&&o>-443&&o<0&&(t.year===2016||Ae(o+164.75)>2.7))&&!(Ae(o+164.75)<3.05&&Ae(s+132.5)<.26&&t.year===2016)){for(const c of n.solids.get(nf(s,o))||[]){if(!t.review&&c.review||Ae(s-c.p[0])>c.w+c.d+.25||Ae(o-c.p[1])>c.w+c.d+.25)continue;const[A,f]=Pr(c.p,c.a,l);if(Ae(A)<c.w+.22&&Ae(f)<c.d+.22)return}if(Ae(s-Fr[0])<9.3&&Ae(o-Fr[1])<6.25){const[c,A]=Pr(Fr,Ze,l);return Ae(A+5.9)<.35&&Ae(c)>1.12||A>3.36||c<-8.56||c>8.56&&(A<2.17||A>3.14)||[-6,-2.8,2.8,6].some(f=>Ae(c-f)<1.13)&&[-4,-1.55,.9].some(f=>Ae(A-f)<1.06)||c<-7.6&&Ae(A+3)<1.25?void 0:.12}if(s<-1755&&Ae(s-ni[0])<10.3&&Ae(o-ni[1])<15.3){const[c,A]=Pr(ni,Ze/2,l);return Ae(c)>14.6||A<-9&&Ae(c)>1.15||Ae(A-6.74)<.6&&Ae(c)>1.19||Ae(A+2.4)<1.1&&c<-2.79||A>6&&Ae(c)>1.22&&Ae(c)<1.8?void 0:.07}if(s<-1440&&s>-1910){const c=Ae(s+1728),A=Ae(c-28);if(A<1.56&&o>=-5.53&&o<=11.68)return 7.385*_t((11.68-o)/13.94);if(c<28.3&&Ae(o+4)<1.54&&a>6.96)return 7.385;if(c<30&&Ae(o+4)<1.95&&a>5||A<1.94&&o>-5.95&&o<11.68)return;if(Ae(s+1756)<4.05&&o>-292&&o<-56)return .518;if(Ae(s+1756)<4.05&&o>-56&&o<-49)return .518*(-49-o)/7;if(Ae(o+132.2)<2&&s>=-1764&&s<=-1760)return .518*(s+1764)/4;if(Ae(s+1728)<6&&o<-95&&o>-202&&Ae(s+1726+.054*(o+109))<1.9)return;for(const f of nn){const[d,g]=of(f,l);if(Ae(d)<f.half+rc(f,d)&&Ae(g)<f.span+.34)return Ae(g)>f.span-.37||Ae(d)<f.half+.2&&f.id==="03-01"&&Ae(g-1.65)<.55||Ae(d)<f.half+.22&&Ae(Ae(g)-(f.span-2.82))<.17||Ae(Ae(d)-f.half-11)<.33&&Ae(Ae(g)-(f.span-3.32))<.27?void 0:Et(s,o)+(Ae(g)>f.span-2.76?1.15*_t(1-(Ae(d)-f.half)/50):0)}if(ic.some(f=>Nt(f.p,s,o)[0]<2.08))return}if(s<-2150){for(const A of ao){const[f,d]=Nt(A.p,s,o);if(f<A.w/2+1.72)return d>.4&&d<A.l-.4&&f>A.w/2+1.12&&!af(A,l)?void 0:cf(A,d)+.03}if(s>-2240&&s<-2209&&Ae(o+250)<10){const[A]=Nt(be.K7.p.slice(-2),s,o);if(A<1.43||s<-2225&&Ae(o+252)<4.1)return yi("K7",l)}if(o<-1440&&s<-2770){for(const A of["W3","W4","W5"])if(Nt(be[A].p,s,o)[0]<be[A].w/2+.1)return yi(A,l)}if(Nt(be.K6.p,s,o)[0]<2.17||Nt(be.S16.p,s,o)[0]<6.5||Nt(be.S13.p,s,o)[0]<6)return 0;const c=Et(s,o);return Ae(s+2216)<23&&Ae(o+181)<32&&c>=Js+.061?c:c<Js+.3?void 0:c}return Et(s,o)}}function r(s,o,a){const l=Math.ceil(dn(o,a)/.078);let c=0;function A(f,d){const g=i(f,d,s.y);return g==null||Ae(g-s.y)>.239?!1:(c+=dn(s.x-f,s.z-d),s.x=f,s.z=d,s.y=g,!0)}for(let f=0;f<l;f++)A(s.x+o/l,s.z+a/l)||(A(s.x+o/l,s.z),A(s.x,s.z+a/l));return c}return Object.assign(t,{ground:i,walk:r})}const Fa=new dr,N1=new Ja(.5,.5,1,9);new ut;const Sr=new Ct,O1=new et;async function G1(n,e){const t=[42,33,47,13],i=["map","normalMap","roughnessMap"],r=await n.lease({tx:[...new Set(t.flatMap(l=>i.map(c=>e.index.materials[l][c]).filter(c=>c!=null)))]}),s={};for(const[l,c]of Object.entries({road:42,pave:33,grass:47,wall:13})){const A=r.get(c,Fa);s[l]=A}for(const l of Object.values(s))l.metalness=0;s.grass.color.setRGB(.69,1.18,.93);function o(l,c,A="solid"){const f=new Jl(c);n.weather.bind(f,{id:l,kind:A,category:l==="line"?"地面":"建筑"});const d=f.onBeforeCompile;f.onBeforeCompile=(g,E)=>{d(g,E),g.uniforms.wxDrift.value=0},s[l]=f}o("mass",{roughness:.78}),o("line",{roughness:.78,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),o("window",{roughness:.21,metalness:.4,envMapIntensity:1.4},"glass"),o("sand",{roughness:.95,map:s.pave.map,color:new et().setRGB(4.29,3.27,1.94)}),o("river",{color:4353647,roughness:.23,metalness:.3,envMapIntensity:1.14,side:_n},"water");const a=s.river.onBeforeCompile;return s.river.customProgramCacheKey=()=>"huayuan-wave",s.river.onBeforeCompile=(l,c)=>{a(l,c),l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  vec2 ripple=wxPosition.xz;
  ripple+=vec2(sin(.54*ripple.y+sin(.39*ripple.x)),cos(ripple.x*.36+sin(ripple.y)))+.26*sin(ripple*1.55+wxSeconds*.6);
  float wave=sin(ripple.x*2.4+sin(ripple.y*2.8+wxSeconds*.8)+wxSeconds*1.5)*.053+sin(ripple.x*7.+ripple.y*4.-wxSeconds*.8)*.034;
  normal=normalize(normal+mat3(viewMatrix)*vec3(wave,.0,cos(ripple.x*8.-ripple.y*11.+wxSeconds)*.041));
  `)},s}function js(n,e){const t=new kn,i={},r={};function s(f,d,g,E,p,h,u,v,C=0,m=0,S=!0){const B=f+d.id+(S?"c":"n"),w=i[B]??={g:d,m:n[f],cast:S,rows:[]};Sr.position.set(g[0],E,g[1]),Sr.rotation.set(0,-C,m,"YXZ"),Sr.scale.set(p,h,u),Sr.updateMatrix(),w.rows.push([Sr.matrix.clone(),v])}const o=(f,d,g,E,p,h,u=0,v="mass",C=!0)=>s(v,Fa,f,d,g,E,p,h,u,0,C);function a(f,d,g,E,p){s("mass",N1,f,d,g,E,g,p)}function l(f,d,g,E,p,h,u,v="mass",C=!0){const m=vt(f,d);s(v,Fa,sn(f,d,.5),(g+E)/2,Math.hypot(m,E-g)+.015,h,p,u,ti(f,d),Math.atan2(E-g,m),C)}function c(f,d,g,E,p,h=4){const u=r[f]??={pos:[],idx:[],uv:[]},v=u.pos.length/3;for(const C of[d,g,E,p])u.pos.push(...C),u.uv.push(C[0]/h,C[2]/h);u.idx.push(v,v+2,v+1,v+1,v+2,v+3)}function A(){for(const{g:f,m:d,rows:g,cast:E}of Object.values(i)){const p=new Xs(f,d,g.length);g.forEach(([h,u],v)=>{p.setMatrixAt(v,h),p.setColorAt(v,O1.setHex(u))}),p.castShadow=e&&E,p.receiveShadow=e,p.computeBoundingSphere(),t.add(p)}for(const[f,{pos:d,idx:g,uv:E}]of Object.entries(r)){const p=new an;p.setAttribute("position",new Bt(d,3)),p.setAttribute("uv",new Bt(E,2)),p.setIndex(g),p.computeVertexNormals(),p.computeBoundingSphere();const h=new Dt(p,n[f]);h.receiveShadow=e,t.add(h)}return t}return{box:o,rod:a,beam:l,strip:c,finish:A}}function ea(n){n.removeFromParent(),n.traverse(e=>{e.isInstancedMesh?e.dispose():e.geometry&&e.geometry.dispose()})}function k1(n,e,t){const i=n*256,r=e*256,s=n>=-8&&n<=-6&&[-4,-5,-6,-7].includes(e),o=n<-8&&n>=-15&&e>=-10&&e<=1,a=s||n===-9&&e===-1?128:o?64:1,l=new is(256,256,a,a);l.rotateX(-Ze/2),l.translate(i+128,0,r+128);const c=l.attributes.position,A=l.attributes.uv;for(let d=0;d<c.count;d++){const g=c.getX(d),E=c.getZ(d);A.setXY(d,g/4.5,E/4.5),c.setY(d,Et(g,E)-.07)}l.computeVertexNormals();const f=new Dt(l,t.grass);return f.receiveShadow=!0,f}const zt=16248535,Ci=4018517,Qr=15394263,Nr=10000530;function H1(n,e,t){const{p:i,q:r,id:s,kind:o,w:a,l}=e,{box:c,beam:A,rod:f,strip:d}=n,g=ti(i,r),E=o==="street",p=o==="bridge",h=o==="rail";if(s==="K7"||s==="S0")return;const u=p||s==="K7",v=E?P1.filter(w=>w.id===s&&w.along+w.buffer>e.d-3&&w.along-w.buffer<e.d+l+3):[],C=Math.ceil(l/(v.length?2:u||s[0]==="W"?2.5:s==="S3"||s==="S4"||s==="S14"?3.5:12)),m=w=>yi(s,w),S=E||p,B=p?1.62:E?a>=22?3.45:a>6?2.25:1.6:0;for(let w=0;w<C;w++){const y=sn(i,r,w/C),x=sn(i,r,(w+1)/C),_=m(y),T=m(x);if(h){const Q=nn.some(P=>Ae(Pr(P.p,P.a,sn(y,x,.5))[1])<P.span+2);A(y,x,Q?.07:-.095,Q?.07:-.095,3.22,.27,6314836,"mass",!1);for(const P of[-1,1])A(Re(y,g,0,P*.72),Re(x,g,0,P*.72),.22,.22,.082,.16,9734010,"mass",!1);if(t)for(let P=0;P<vt(y,x);P+=.79)c(Re(y,g,P),.1,.21,.12,2.57,5326912,g,"mass",!1);continue}const D=(Q,P,J,O)=>{const z=Re(Q,g,P,J);return[z[0],(Q===y?_:T)+O,z[1]]},U=S?.024:.045,L=(Q,P,J,O,z=4,W=.025)=>d(Q,D(y,-W,P,O),D(x,W,P,O),D(y,-W,J,O),D(x,W,J,O),z);if(S){const Q=v.some(P=>Ae(e.d+(w+.5)*l/C-P.along)<P.buffer);if(L("road",-a/2,a/2,U,5,Q?.95:.06),Q)continue;for(const P of[-1,1]){const J=P*a/2;L("pave",Di(J,J+P*B),rn(J,J+P*B),.103,3),(t||p)&&(A(Re(y,g,0,J),Re(x,g,0,J),_+.073,T+.073,.145,.126,11644834,"mass",!1),a>=8&&A(Re(y,g,0,J-P*.31),Re(x,g,0,J-P*.31),_+.04,T+.04,.11,.009,14868427,"line",!1))}a>=8&&A(Re(y,g,0,-.13),Re(x,g,0,-.13),_+.04,T+.04,.126,.012,15183171,"line",!1)}else s==="K1"||s==="K2"&&y[1]>-162||s==="K3"&&y[0]>-63||s==="K4"&&y[1]>-63||(L("pave",-a/2,a/2,U,3),(s==="K7"||s[0]==="W")&&A(y,x,_-.22,T-.22,a,.46,s==="K7"?9401944:Nr));if(p){const Q=ao[s==="B1"?0:1],P=sn(y,x,.5);if(A(y,x,_-.54,T-.54,a+2*B,1.07,10525582),!af(Q,P))for(const J of[-1,1]){const O=J*(a/2+1.32),z=Re(y,g,0,O),W=Re(x,g,0,O);if(A(z,W,_+1.23,T+1.23,.22,.17,Qr),A(z,W,_+.3,T+.3,.32,.39,Nr),c(z,_+.77,.23,1.38,.28,Qr,g),t)for(let K=1;K<4;K++)c(sn(z,W,K/4),_+.78,.09,.71,.1,Qr,g)}}}if(!h)for(let w=Math.ceil(e.d/6)*6;w<e.d+l;w+=6){const y=Re(i,g,w-e.d),x=m(y);if(!v.some(_=>Ae(w-_.along)<_.buffer+2)){if(t&&a>=14&&S)for(const _ of[-1,1])c(Re(y,g,0,_*a*.25),x+.045,2.95,.011,.112,15262676,g,"line",!1);if(w%30===0&&a>=8&&S&&w>0&&!(y[0]<-1500&&y[0]>-1840&&y[1]<-900))for(const _ of p?[-1,1]:[1]){const T=Re(y,g,0,(a/2+B-.67)*_);if(f(T,x+4.07,.16,8.1,Ci),t){const D=Re(T,g,0,-_*1.77);A(T,D,x+7.77,x+8.5,.12,.12,Ci),c(D,x+8.44,.38,.14,.99,zt,g)}}}}}function z1(n,e,t,i,r,s,o,a){const{box:l}=n,c=(h,u)=>Re(e,r,h,u),A=3.78+3.12*(s-1),f=i/2,d=Ae($r(e[0]+e[1]))%6,g=[14866631,12693919,14605003,13343358,13223865,14337452][d];if(l(e,A/2-.2,t,A+.4,i,g,r),l(e,A+.07,t+.42,.24,i+.76,8880506,r),!o)return;const E=$r(t/3.45),p=t/E;for(const h of[1,-1])for(let u=0;u<s;u++){const v=u===0?0:3.78+(u-1)*3.12,C=!u&&h===1&&a==="商住",m=h*f;l(c(0,m),v+3.1,t,.145,.55,Qr,r);for(let S=0;S<E;S++){const B=(S+.5)*p-t/2,w=[3757154,4544864,3622727,6848124][(u+d+S)%4];C?(l(c(B,m+.05),1.35,p-.23,2.78,.15,S%3===0?6451569:w,r),l(c(B,m+.16),3.15,p-.05,.85,.32,[9455672,5796979,4544117,10056260][(d+S)%4],r),l(c(B,m+.45),2.66,p,.105,.96,10787721,r),S%3!==0&&l(c(B,m+.14),1.21,.069,2.44,.048,12042941,r)):(l(c(B,m+h*.03),v+1.72,1.93,1.56,.15,Qr,r),l(c(B,m+h*.11),v+1.72,1.78,1.42,.055,w,r,"window"),l(c(B,m+h*.15),v+1.72,.056,1.42,.07,11975349,r),l(c(B,m+h*.17),v+.91,2.07,.13,.45,11513763,r),(d+S+u)%4===1&&h===1&&l(c(B-1,m+.24),v+1.16,.65,.54,.57,10329492,r))}}}function Ml(n,e,t){const i=js(t,e),r=js(t,e);for(const s of n.spans)H1(i,s,e);for(const s of n.lots)z1(r,s.p,s.w,s.d,s.a,s.floors,e,s.tag);return[i.finish(),r.finish()]}function V1(n,e){const t=[];function i(o,a,l,c=0){const A=js(n,!0);l(A),t.push({p:o,r:a,root:A.finish(),era:c})}const r=(o,a,l,c=!1)=>{const A=vt(a,l),f=ti(a,l);o.beam(a,l,.28,.28,.35,.57,9342598),o.beam(a,l,2,2,.15,.12,6846060),c&&o.beam(a,l,1.25,1.25,.28,1.63,12499371);for(let d=.12;d<A;d+=c?4:.29){const g=c||d%3.48<.29;o.box(Re(a,f,d),1.07,g?.27:.042,g?2.26:1.85,g?.36:.042,g?12827818:5859164,f)}};function s(o,a,l,c){for(const A of[-1,1])o.box(Re(a,l,A*c/2),1.72,.91,3.55,1.33,13223352,l),o.box(Re(a,l,A*c/2),3.53,1.14,.21,1.63,6584947,l),o.box(Re(a,l,A*(c/2+1.9)),1.38,3.1,2.8,2.62,15131089,l),o.box(Re(a,l,A*(c/2+1.9),1.33),1.67,2.45,1.22,.077,4413797,l,"window"),o.box(Re(a,l,A*(c/2+1.9)),2.88,3.5,.19,3.38,5466198,l)}i([0,-199],512,o=>{for(const[a,l,c,A]of[[-130,-443,-130,-167.8],[-130,-161.7,-130,0],[-130,0,-21,0],[21,0,126,0],[126,0,126,-443],[-130,-443,22,-443],[31,-443,126,-443]])r(o,[a,l],[c,A],!0);s(o,[26.57,-443],0,9),o.box([26.57,-447],.021,9,.06,12,11775908);for(const a of[-167.8,-161.7])o.box([-132.5,a],1.55,.72,3.12,.52,10722960);for(const a of[33.2])for(const l of[-426.55,-425.04])o.box([a,l],1.41,.41,2.8,.125,3699562);o.box([33.2,-425.8],2.86,.8,.17,1.88,4356466),o.box([42,-422],-.08,28,.13,27,11184542),o.box([26,-425],.02,15,.05,3.8,13223091),o.box([42.2,-412],.034,3,.08,14,12565422),o.box([26,-405],.018,34,.05,3,12565422),o.box([26.57,-423],.012,4.12,.07,40,12433838),o.box([-78,-165],-.012,78,.068,4.33,12894132);for(const a of[-184,-217,-247,-284])o.box([-85,a],-.022,86,.071,4.2,12894132);o.box([-87,-225],-.008,4.46,.068,121,12894132),o.box([-49,-237],-.021,4,.065,146,12039337),o.box([-39,-181],.016,4.29,.066,39,12894132),o.box([-13,-198],.005,55,.062,3.98,12894132),o.box([65.41,-98],.01,5,.06,139,12039337),o.box([48,-30],.011,36,.06,4.93,12039337),o.box([41,-164.75],.016,53,.065,4.23,12039337),o.box([57,-396],-.018,90,.07,4.38,12039337),o.box([65,-292],-.061,64,.084,103,6521173),o.box([0,7.55],-.033,15,.11,15,12236719);for(let a=-4;a<=4;a++)o.box([a*1.02,26.54+a*.168],.059,.59,.012,20.5,zt,.167,"line");for(let a=0;a<5;a++)r(o,[24,-375+a*35],[24,-345+a*35]);for(const[a,l]of[[[24,-202],[108,-202]],[[108,-202],[108,-381]],[[108,-381],[24,-381]]])r(o,a,l)});for(const o of[2004,2016])i([-132,-165],260,a=>{o===2016&&r(a,[-130,-168],[-130,-161.5],!0);for(const l of[-1,1]){const c=o===2004?[-131,-164.75+l*2.76]:[-132.5,-164.75+l*1.48],A=o===2004?0:Ze/2;for(let f=-7;f<=7;f++)a.box(Re(c,A,f*.196),1.2,.055,2.21,.058,3691341,A);for(const f of[.18,.94,2.19])a.box(c,f,2.94,.077,.086,2707019,A);a.box(c,.5,2.94,.84,.04,4682860,A)}},o),i([-14,-256],376,a=>{for(let l=0;l<3;l++)for(let c=0;c<3;c++){const A=[-33+18.5*l,-290+33.6*c];a.box(A,-.04,18.32,.13,33.35,o===2004?10921882:6328194),a.box(A,.03,15,.016,28,o===2004?11512475:10249040);for(const f of[-1,1]){a.box(Re(A,0,7.5*f),.053,.066,.018,28,zt),a.box(Re(A,0,0,14*f),.053,15,.018,.08,zt);for(const d of[-1,1])a.box(Re(A,0,2.45*d,11*f),.054,.07,.015,6,zt);a.box(Re(A,0,0,8*f),.055,4.96,.014,.08,zt)}a.box(A,.05,15,.018,.065,zt);for(let f=0;f<20;f++){const d=2*Ze*f/20,g=2*Ze*(f+1)/20;a.beam(Re(A,d,1.8),Re(A,g,1.8),.055,.055,.076,.015,zt)}}a.box([-15,-326],-.044,49,.15,25,9604220)},o),i(bt["01-16"],410,a=>{for(let c=0;c<72;c++){const A=2*Ze*c/72,f=2*Ze*(c+1)/72,d=(g,E)=>{const p=c<36?1:-1;return[65+oi(g)*E,-292+on(g)*E+p*49]};for(let g=0;g<9;g++){const E=32+g*1.15;a.beam(d(A,E),d(f,E),.028,.028,.06,.017,zt),g<8&&a.beam(d(A,E+.575),d(f,E+.575),-.035,-.035,1.25,.104,o===2004?10387298:10506561)}}for(const c of[-1,1])for(let A=0;A<9;A++){const f=32+A*1.15;a.box([65+c*f,-292],.028,.057,.017,98,zt),A<8&&a.box([65+c*(f+.575),-292],-.033,1.16,.102,98,o===2004?10387298:10506561)}for(const c of[-1,1])a.box([65+29*c,-292],.023,.123,.034,98,zt),a.box([65,-292+49*c],.023,58,.034,.123,zt);a.box([65,-292],.023,58,.032,.123,zt)},o);for(const o of nn)i(o.p,490,a=>{const{p:l,a:c,half:A,span:f,drop:d}=o,g=(E,p)=>sf(o,E,p);a.box(l,-.49,2*A,1.03,f*2+4,9407357,c);for(const E of[-1,1]){a.box(g(0,E*f),-d/2,2*A,d+.08,.73,10197649,c),a.box(g(0,E*(f-1.44)),-d+.49,2*A,1.37,2.79,11841959,c);for(let p=-A+2;p<A;p+=5.6)a.box(g(p,E*(f-2.82)),-d+1.72,.072,1.02,.07,zt,c),a.box(g(p,E*f*.5),-1.06,1.36,.082,.27,16771250,c);a.box(g(0,E*(f-2.82)),-d+2.23,2*A,.082,.08,zt,c),a.box(g(E*A,0),.42,.88,.88,f*2+3,7762794,c);for(let p=-f;p<f;p+=.81)a.box(g(E*(A+.45),p),-.61,.12,.49,.78,Math.floor((f+p)/.81)%2?2369834:15383604,c);for(const p of[-1,1]){for(let u=A;u<A+rc(o,E);u+=3){const v=Et(...g((u+1.5)*E,0)),C=g((u+1.5)*E,p*f);a.box(C,v/2-.15,3.17,-v+.42,.73,11249305,ti(g(u*E,p*f),g((u+3)*E,p*f)));const m=g(E*u,p*(f-1.4)),S=g(E*(u+3),p*(f-1.4)),B=w=>Et(...g(w*E,0))+1.15*rn(0,1-(w-A)/50);a.beam(m,S,B(u)-.62,B(u+3)-.62,2.76,1.25,11775393)}const h=g(E*(A+11),p*(f-3.32));a.rod(h,-d+2.64,.19,5.24,14068541)}a.box(g(E*(A+11),0),-d+5.15,.21,.18,2*f-6.55,13742412,c)}if(o.id==="03-01"){a.box(g(0,1.65),-d/2,2*A,d,.78,9473664,c);for(const E of[-1,1])for(let p=0;p<15;p++)a.box(g(E*(A+.024),1.65),-d+.18+p*.338,.106,.34,.81,p%2?15185719:2435888,c)}});i([-1890,-960],319,o=>{for(const a of[-967,-953]){o.box([-1896,a],-.058,126,.16,11,10263700);for(let l=0;l<15;l++){const c=[-1952+l*8,a+(a===-967?-2.1:2.1)];o.box(c,.42,6.8,.79,1.36,9146497),o.box(c,.87,7,.115,1.55,13023908);for(let A=0;A<7;A++)o.box(Re(c,0,A-.5*6),1.07,.92,.29,1.25,[7890762,8161342,12091995,4746592][(l+A)%4]);for(const A of[-1,1])o.beam(Re(c,0,3.8*A,-1),Re(c,0,3.8*A,1),4.23,4.23,.16,.28,Ci)}for(const l of[-1,1])o.beam([-1958,a+2*l],[-1834,a+2*l],4.41,4.41,4.42,.17,5336691);for(let l=0;l<16;l++)for(const c of[-1,1])o.rod([-1956+l*8,a+3.66*c],2.2,.132,4.44,Ci)}}),i([-2e3,-375],392,o=>{s(o,[-2040,-481],-.21,7),o.box([-1977,-364],-.073,128,.108,195,12564906,-.19);for(const a of[bt["04-02"],bt["04-03"]]){o.box(a,-.13,51,.258,23.72,11184289,-.22);for(const l of[-1,1])o.box(Re(a,-.22,0,14.4*l),-.05,54,.099,4.21,11646373,-.22)}for(const[a,l]of[[[-2032,-483],[-1900,-509]],[[-1900,-509],[-1876,-410]],[[-2047,-474],[-2062,-436]],[[-2057,-381],[-2011,-208]]])r(o,a,l);o.box([-2065,-409],-.06,44,.1,15,12564902,-.13),o.box([-2042,-442],-.046,14,.08,75,11052953)}),i(ni,389,o=>{o.box([-1793,-132],-.05,34,.113,61,11315352),o.box([-1756,-174],.173,8.1,.69,236,10064519),o.box([-1752.45,-174],.54,.23,.055,236,15388771),o.beam([-1756,-56],[-1756,-49],.4,-.115,8.1,.23,Nr),o.beam([-1764,-132.2],[-1760,-132.2],-.1,.413,4,.215,Nr);for(const a of[-1806,-1790])for(const l of[-106,-158])o.rod([a,l],3.5,.13,7,Ci);for(const a of[-1,1]){const l=-1728+28*a;o.box([-1728+19*a,-4],7.15,21.18,.47,3.7,11644325);for(const c of[-1,1]){o.box([-1728+(c===1?17.32:19)*a,-4+1.75*c],7.97,c===1?17.68:21.12,1.2,.14,8949643),o.beam([l+c*1.69,-2.26],[l+c*1.69,11.68],8.39,1.04,.095,.12,Ci);for(let A=0;A<=41;A+=2)o.rod([l+c*1.69,-2.26+A*.34],(41-A)*.18+.51,.067,1,Ci)}o.box([l+1.72*a,-4],7.97,.14,1.2,3.7,8949643);for(let c=0;c<41;c++)o.box([l,-2.09+c*.34],(41-c)*.09,3.42,(41-c)*.18,.35,Nr)}});for(const o of ao)i(sn(o.p[0],o.p.at(-1),.5),972,a=>{const l=ti(o.p[0],o.p.at(-1)),c=o.id==="B1"?15:10,A=o.l/c,f=(d,g)=>Re(o.p[0],l,d,g);for(let d=0;d<=c;d++){const g=yi(o.id,f(d*A,0));if(a.box(f(d*A,0),g-6.4,3.77,11.4,o.w+1.6,8486256,l),o.id==="B1"&&d<c)for(let E=0;E<16;E++){const p=(d+E/16)*A,h=p+A/16,u=v=>yi(o.id,f(v,0))-1.32-5.2*(1-on(Ze*(v/A-d)));if(a.beam(f(p,0),f(h,0),u(p),u(h),o.w+2.44,1,11315862),E%2===0){const v=u(p),C=yi(o.id,f(p,0))-.85;a.box(f(p,0),(v+C)/2,1,C-v,o.w+1.5,8751225,l)}}}});return i($o,445,o=>{o.box([-2205,-411],-.044,14,.118,32,11905686),o.box($o,Pa-.28,14,.53,8.6,8872521);for(const l of[-1,1])for(let c=0;c<5;c++)o.rod(Re($o,0,c*3-6,l*3.76),-8.6,.28,3.67,5652272);for(let l=0;l<44;l++){const c=sn(be.K7.p[1],be.K7.p[2],(1+13*(l+.5)/44)/24.528);o.box(c,yi("K7",c)-.14,.34,.34,3.2,12367269,.164)}o.box([-2210.13,-248.24],-.12,1.32,.28,3.2,12367269,.164),o.box([-2225.8,-250.84],Pa-.21,4.95,.46,3.24,8872521,.164);const a=(l,c)=>[l,Et(l,c)+.016,c];for(let l=-212;l<-149;l++)for(let c=-2240;c<-2192;c++){const A=Et(c+.5,l+.5);A>-6.72||A<-9.52||o.strip("sand",a(c,l),a(c+1,l),a(c,l+1),a(c+1,l+1),6)}}),t}function W1(n){const e=js(n,!1);return e.box([-2790,-1140],Js-.12,1840,.24,3510,16777215,0,"river",!1),e.finish()}function q1(n,e,t,i,r,s,o){const a=new Map,l=new Map,c=new Map,A=V1(t),f=W1(t);for(const z of A)e.add(z.root);e.add(f);let d=!0,g=0,E=0,p=0,h="",u=0,v=0;const C=s?494:710,m=s?840:2160,S=new V;function B(z){let W=c.get(z);if(!W){const K=z+".hy",re=i.index.tiles[K];W={refs:0,id:z,bytes:0},c.set(z,W),W.job=(async()=>{const xe=await r.lease(re);try{const De=await GA(await i.read(K),i);W.bytes=De.bytes;const Ne=De.list.map($=>({g:De.geometry[$.g],mat:xe.get($.a,De.geometry[$.g]),cast:$.cast})),j=new kn;for(const $ of Ne)j.add(new Xs($.g,$.mat,1));await o(j);for(const $ of j.children)$.dispose();return W.drop=()=>{xe.release();for(const $ of De.geometry)$.dispose()},Ne}catch(De){throw xe.release(),De}})()}return W.refs++,W}function w(z){--z.refs||(c.delete(z.id),E++,z.job.then(()=>z.drop()).catch(()=>{}))}function y(z,W,K){const re=B(K);z.refs.push(re),p++;const xe=re.job.then(De=>{if(!z.dead){for(const{g:Ne,mat:j,cast:$}of De){const le=new Xs(Ne,j,W.length),Se=new Ct;W.forEach(({p:Ee,a:ze,y:lt,size:R},Le)=>{Se.position.set(Ee[0],lt,Ee[1]),Se.rotation.y=-ze,Se.scale.setScalar(R),Se.updateMatrix(),le.setMatrixAt(Le,Se.matrix)}),le.castShadow=$,le.receiveShadow=!0,le.computeBoundingSphere(),(W[0].review?z.houses:z.models).add(le)}d=!0}}).catch(De=>{h=String(De),console.error(De)}).finally(()=>p--);z.jobs.push(xe)}function x(z,W,K,re){const[xe,De]=Ml(z,W,t),Ne=new kn,j={base:xe,houses:De,models:Ne,near:W,load:K,refs:[],jobs:[],time:re};if(e.add(xe,De,Ne),K){const $={};for(const le of z.objects)(W||le.range>160)&&($[le.id]??=[]).push(le);for(const[le,Se]of Object.entries($))y(j,Se,le)}return j}function _(z){z.dead=!0;for(const W of[z.base,z.houses,z.models])ea(W);for(const W of z.refs)w(W);g++}const T=(z,W,K,re)=>dn(rn(0,Ae(K-128*z-64)-64),rn(0,Ae(re-128*W-64)-64));let D,U,L;function Q(z,W){if(z){if(!L){const K=[...n.cells.values()];L=Ml({spans:K.flatMap(re=>re.spans),lots:K.flatMap(re=>re.lots)},!1,t),e.add(...L)}L[1].visible=W}else if(L){for(const K of L)ea(K);L=null}}function P(z,W,K,re,xe=!1){if(!xe&&u>K&&D===re.review&&U===re.year)return;const De=performance.now();u=K+115;const{x:Ne,z:j}=z,$=Ne+_t(W.x*2.4,-130,130),le=j+_t(W.z*2.4,-130,130),Se=z.y>790;Q(Se,re.review);const Ee=rn(C,Di(2680,z.y*1.76));for(const R of A)R.root.visible=(!R.era||R.era===re.year)&&dn(Ne-R.p[0],j-R.p[1])<rn(R.r,z.y*1.4);f.visible=Ne<-1485||z.y>350;const ze=[];for(let R=Yt((Ne-Ee-165)/128);R<=Yt((Ne+Ee+165)/128);R++)for(let Le=Yt((j-Ee-165)/128);Le<=Yt((j+Ee+165)/128);Le++){const Oe=R+","+Le,k=T(R,Le,Ne,j),ee=Di(k,T(R,Le,$,le));ee>Ee+65||z.y>750&&(R<-32||Le<-21||R>5||Le>4)||ze.push({k:Oe,i:R,j:Le,d:k,r:ee})}ze.sort((R,Le)=>R.r-Le.r);let lt=!1;for(const{k:R,i:Le,j:Oe,d:k,r:ee}of ze){const Me=n.cells.get(R),ne=Yt(Le/2),me=Yt(Oe/2),Je=ne+","+me,$e=a.get(Je);if($e)$e.time=K;else if(xe||ee<132||performance.now()-De<2){const Y=k1(ne,me,t);e.add(Y),a.set(Je,{g:Y,time:K})}else lt=!0;if(Se||!Me||ee>rn(s?358:490,z.y*1.42))continue;let b=l.get(R);b&&(b.time=K);const I=z.y<248&&ee<(s?93:125)+(b?.near?26:0),H=z.y<850&&Me.objects.length>0&&ee<(s?166:214)+(b?.load?26:0)+(Me.objects.some(Y=>Y.id==="old-pavilion")?176:0);if(!b||b.near!==I||b.load!==H){if(!xe&&ee>42&&performance.now()-De>2.2){lt=!0;continue}const Y=b;b=x(Me,I,H,K),l.set(R,b),Y&&_(Y),d=!0}b.houses.visible=re.review,b.base.visible=b.models.visible=!0}for(const[R,Le]of l)(Le.time!==K||Se)&&(Le.houses.visible=Le.base.visible=Le.models.visible=!1,K-Le.time>m&&(_(Le),l.delete(R)));for(const[R,Le]of a)K-Le.time>m&&(ea(Le.g),a.delete(R));lt&&(u=0),(U!==re.year||D!==re.review)&&(d=!0),U=re.year,D=re.review,v=+lt}async function J(z,W){P(z,S,performance.now(),W,!0),await Promise.all([...l.entries()].filter(([K])=>T(...K.split(",").map(Number),z.x,z.z)<70).flatMap(([,K])=>K.jobs))}function O(){let z=0;e.traverse(W=>{W.isInstancedMesh?z+=W.instanceMatrix.array.byteLength+(W.instanceColor?.array.byteLength||0):W.geometry&&(z+=Object.values(W.geometry.attributes).reduce((K,re)=>K+re.array.byteLength,0)+(W.geometry.index?.array.byteLength||0))});for(const W of c.values())z+=W.bytes;return z}return{tick:P,prepare:J,changed(){const z=d;return d=!1,z},stats:()=>({freed:g,discarded:E,leases:c.size,overview:!!L,tiles:l.size,terrain:a.size,waiting:p+v,failed:h,bytes:O()})}}const vn={西北门:Ur.north,桥头西门:Ur.west,二中双门:[...be.K9.p,...be.K5.p.slice(0,1),...be.S6.p.slice(0,1)],老站:Ur.station,老花园大桥:[...be.S16.p,...be.B1.p.slice(1),...be.S17.p.slice(1)],北桥与古城大道:[...be.S14.p,...be.B2.p.slice(1),...be.S15.p.slice(1)],东堤:be.K6.p,码头:be.K7.p,西岸上山:[...be.W3.p,...be.W4.p.slice(1),...be.W5.p.slice(0,-1).reverse()],罗马街:be.S9.p,站房:[[ni[0]-12,ni[1]],ni,[-1757,-132.2],[-1757,-47]],跨站天桥:[[-1756,-47],[-1759,-47],[-1759,13],[-1756,13],[-1756,-4],[-1700,-4],[-1700,14]],市场棚区:be.M.p,侧门内至食堂:[[-117,-164.75],[-50,-164.75],[-46,-169],[14,-169],[14,-337],[14,-405],[26,-405],[26.57,-449]],东侧田径入口:[[14,-198],[18,-198],[18,-307],[18,-343],[25,-343],[61,-343],[61,-295]],食堂双门:[[42.2,-414],Fr,[42.2,-425.8],[32,-425.8]],校园中轴:[[-4.14,-124],[-4.14,-110],[1,-109],[1,-94],[0,-92],[0,-38],[0,-35],[0,-23],[0,-12.6],[1.35,-12.6],[1.35,.45],[-1.68,.45],[-1.68,7.55],[1.35,7.55],[9.91,7.55],[9.91,9.1],[11.55,9.1],[11.55,14.75],[11.55,9.1],[9.91,9.1],[9.91,7.55],[1.35,7.55],[1.35,23],[-30.6,23],[-30.6,28.6],[-35.22,28.6],[-35.22,32.01],[-30.6,32],[-30.6,42]].map(n=>fr(...n))};vn.南门到北门=[...vn.校园中轴,[26.46,-166.5],[21.638,-168.891],[14.308,-187.128],[14.308,-405],[26.57,-405],[26.57,-449.51]];vn.教学楼东侧=[...vn.校园中轴.slice(0,5),[-4.14,-30],[65.4,-30],[65.4,-39],[65.4,-165],[24,-165],[14,-169]];for(const n of nn)for(const e of[-1,1]){const t=[];for(let i=n.half+52;i>=-n.half-52;i-=1)t.push(sf(n,i,e*(n.span-1.4)));vn[(n.id==="03-01"?"涵洞慢道":"古城慢道")+(e===1?"南":"北")]=t}for(const n of oo){const e=n.x-1.83*n.dir,t=n.x+6.48*n.dir,i=[[1.36,-12.58],[e,-12.58],[e,-15.88]];for(let r=0;r<5;r++)i.push([t,-15.88],[t,-19.52],[e,-19.52],[e,-15.88]);vn[n.name]=i.concat(i.slice(0,-1).reverse()).map(r=>fr(...r))}const X1=[["一中南门",-4.14,-139.55,0,.128],["校园主路",-4.14,-110,0,.1],["崇德楼",-2.8,-70,0,.29],["楼外台阶",-.6,-45,0,.16],["门厅",0,-32,0,.02],["教室走廊",1.36,-8.7,0,.01],["高一教室",-2.05,7.87,2.65,-.11],["楼底花园",11.55,14.75,Math.PI,-.1],["西侧天井",-12.35,-9.98,.43,.05],...oo.map(n=>[n.name,n.x-1.83*n.dir,-15.88,-n.dir*Math.PI/2,.205]),["六楼中廊",1.35,-7,0,0,20.4],["题诗石",-30.6,42.36,Math.PI,.19],["草坪长廊",-36.95,28.75,1.546,.035],["校外街景",-4,-130,Math.PI,.04],["石刻近看",-30.65,34.72,3.14,.204,.96],["北侧草坪",-45.64,44.81,-2.69,.084]],He=(n,e,t=0,i=0,r=0,s=!1)=>({n,p:e,yaw:t,pitch:i,y:r,fly:s}),Ps=[He("一中南门",[0,20],0,.075),...[2,5,6,7,9,10,11,13,14].map(n=>{const[e,t,i,r,s,o]=X1[n];return He(e,fr(t,i),r,s,o)}),He("篮球场",[-8,-205],-.36,-.02),He("乒乓球场",[-15,-311],-.16,-.1),He("田径场",[61,-210],.3),He("宿舍区",[-49,-217],-1.05,.18),He("北门食堂",[42.2,-404],0,.16),He("北门",[26.57,-449.3],Ze),He("罗马街侧门",[-138,-164.75],Ze/2),He("罗马街",[-137,-82],-.095),He("北京路",[-478,-282],.04),He("花园大道涵洞",Re(nn[0].p,nn[0].a,54),-1.73,.035),He("北集贸市场",[-1828,-960],-Ze/2),He("八一路",Mi(be.S5.p,401)[0],-2.72),He("二中西门",be.S6.p[0],1.13,.19),He("二中西北门",be.K9.p[0],2.65,.025),He("二中内院",be.K5.p[1],2.01,.045),He("胜利路",be.S8.p[0],1.46),He("花园老站",[-1810,-132.2],Ze/2,.09),He("站台与天桥",[-1761,-55],2.72,.055),He("老花园大桥",Mi(be.B1.p,96)[0],-1.69,.013),He("老桥下游",[-2328,-259],-.55,-.08,-2.7,!0),He("码头",[-2212,-248],-1.36,-.2),He("古城大道下穿",Re(nn[1].p,nn[1].a,55),-1.69),He("北桥",Mi(be.B2.p,116)[0],-1.694,.04),He("西岸林道",be.W3.p.at(-3),-.5,.04),He("河湾靠岸",be.W2.p.at(-1),Ze,-.09),He("山顶亭",Re(bi,0,0,12),-.26,.08,57),He("校园俯视",[8,-183],0,-1.52,372,!0),He("桥站俯视",[-2160,-325],0,-1.48,485,!0),He("双桥俯视",[-2480,-860],0,-1.561,1085,!0),He("食堂侧门",[28,-425.8],Ze/2),He("食堂内",[42.2,-420],-.32,.04,.12),He("天桥西梯",[-1756,19],0,.35),He("天桥上",[-1732,-4],.06,-.21,7.385),He("老桥下",[-2330,-382],-1.32,.14,-7.27,!0),He("涵洞人行道",Re(nn[0].p,nn[0].a,49,-10.46),-1.73),He("涵洞西口",Re(nn[0].p,nn[0].a,-38),-1.92,.15),He("站前广场",[-1803,-145],2.18,.05),He("河滩",[-2208,-189],-1.27,-.19),He("山林俯视",[-3100,-1846],0,-1.23,405,!0),He("全镇俯视",[-1640,-1025],0,-Ze/2,2110,!0),He("六楼中廊",fr(1.35,-7),0,0,20.4),He("校门外",[0,35],0,.088),He("桥头河摊",[-2212,-391],.42,.035)];function Y1(n){const e=l=>document.getElementById(l),t=e("map"),i=e("mapbox"),r=t.getContext("2d"),s=[["一中",0,-72],["罗马街",-145,-186],["北京路",-477,-260],["花园大道涵洞",...bt["03-01"]],["北集贸市场",...bt["03-03"]],["二中",-2030,-408],["老站",-1778,-132],["花园大桥",...bt["06-01"]],["北桥",...bt["06-02"]],["八一路",-1960,-690],["胜利路",-1939,-130],["中山街",-2076,-277],["河湾山林",...bi],["北门食堂",...bt["01-21"]],["田径场",...bt["01-16"]],["篮球场",...bt["01-18"]],["码头",...bt["06-03"]],["古城大道",...bt["03-02"]]],o=()=>{i.classList.toggle("large"),a()};i.onclick=o;function a(){const{x:l,z:c}=n.pos,A=i.classList.contains("large"),f=A?1640:532,d=A?1096:356;t.width!==f&&(t.width=f,t.height=d);const g=A?.39:1.37,E=A?-1680:l,p=A?-1e3:c,h=([m,S])=>[f/2+(m-E)*g,d/2+(S-p)*g];r.fillStyle="#edeadf",r.fillRect(0,0,f,d);function u(m,S,B,w){r.beginPath(),m.forEach((y,x)=>r[x?"lineTo":"moveTo"](...h(y))),w?(r.fillStyle=S,r.fill()):(r.strokeStyle=S,r.lineWidth=B,r.stroke())}u([...Lr.map(([m],S)=>[m,-1880+S*10]),...Lr.map(([,m],S)=>[m,-1880+S*10]).reverse()],"#86bec8",1,!0),u([[-130,0],[126,0],[126,-443],[-130,-443]],"#c2d5b2",1,!0),u([[-2077,-407],[-2040,-481],[-1920,-496],[-1870,-230],[-1990,-205]],"#c2d5b2",1,!0),u(be.W1.p,"#80b4c4",g*67),u(be.W2.p,"#80b4c4",g*10);for(const m of n.world.cells.values())for(const S of m.lots){if(!n.sim.review)break;u([[-1,-1],[1,-1],[1,1],[-1,1]].map(([B,w])=>Re(S.p,S.a,B*S.w/2,w*S.d/2)),"#cac2b4",1,!0)}for(const[m,S]of Object.entries(be))S.kind!=="boat"&&u(m==="K2"?vn.南门到北门:m==="K4"?vn.教学楼东侧:S.p,S.kind==="art"?"#87659c":S.kind==="bridge"?"#587879":"#fffefa",Math.max(2,S.w*g));u(Ur.west,"#da673f",A?5:4),u(Ur.station,"#356480",4),n.path&&u(n.path,"#ab2749",A?7:6);for(const m of ic)u(m.p,"#3c5557",m.trunk?2.6:1);const v=[];r.font="600 "+(A?21:22)+"px Microsoft YaHei",r.textAlign="center";for(const[m,S,B]of s){let[w,y]=h([S,B]);const x=r.measureText(m).width+20;w<5||y<5||w>f||y>d||(w=_t(w,x/2+1,f-x/2-1),y=_t(y-12,30,d-5),!v.some(([_,T,D,U])=>w+x/2>=_&&w-x/2<=D&&y+6>=T&&y-26<=U)&&(v.push([w-x/2,y-26,w+x/2,y+6]),r.fillStyle="#184842",r.fillRect(w-x/2,y-25,x,32),r.fillStyle="#fff",r.fillText(m,w,y)))}r.fillStyle="#344c47",r.fillText("↑ 北",f-42,36),r.fillRect(16,d-18,(A?500:50)*g,5),r.textAlign="left",r.fillText(A?"500 m":"50 m",16,d-25),r.save(),r.translate(...h([l,c])),r.rotate(n.yaw),r.beginPath(),r.moveTo(0,-20),r.lineTo(-13,13),r.lineTo(0,7),r.lineTo(13,13),r.closePath(),r.strokeStyle="white",r.lineWidth=6,r.stroke(),r.fillStyle="#c33721",r.fill(),r.restore(),e("pos").textContent="X "+$r(l)+"  Z "+$r(c)+"  Y "+n.pos.y.toFixed(1),e("expand").textContent=A?"收起 ↙":"全图 ↗";const C=Ps.reduce((m,S)=>vt(m.p,[l,c])<vt(S.p,[l,c])?m:S);e("place").textContent=n.fly?"空中踏勘":vt(C.p,[l,c])<60?C.n:l<-2800?"河湾山林":l<-2160?"澴河两岸":c<-1300?"古城大道":c<-920?"花园大道":l<-1750?"老街片区":l<-320?"北京路片区":"一中片区"}return{render:a,toggle:o}}const Fe=n=>document.getElementById(n),ji=Fe("scene");function Mr(n,e){Fe("progress").textContent=e+"　"+Math.round(100*n)+"%",document.querySelector(".bar i").style.width=n*100+"%"}async function J1(){const n=matchMedia("(pointer:coarse)").matches,e=new qm({canvas:ji,powerPreference:"high-performance"});e.info.autoReset=!1;const t=new Wu,i=new fn(65,1,.083,n?555:790),r=new kn;r.position.set(-4.14,0,-116.4),r.rotation.y=Ze,t.add(r);const s=await c0(e,n);Mr(.07,"读取地形控制点");const[o,a]=await Promise.all([L0(s,t,n),s.read("foot.json")]),l=F1(),c=Q1(l,JSON.parse(new TextDecoder().decode(a))),A={pos:new V,vel:new V,yaw:0,pitch:0,fly:!1,sim:c,world:l},{pos:f,vel:d}=A,g=Y1(A);Mr(.15,"准备天空与路面");const[E,p]=await Promise.all([G0(e,t,i,s,o,n),G1(o,s)]),h=z0(s,o,e,t,i,n,E.target);function u(k){e.setRenderTarget(E.target);const ee=e.compileAsync(k,i,t);return e.setRenderTarget(null),ee}const v=q1(l,r,p,s,o,n,u);function C(){e.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt((n?146e4:32e5)/(innerWidth*innerHeight)))),e.setSize(innerWidth,innerHeight,!1),i.aspect=innerWidth/innerHeight,i.fov=i.aspect<.8?86:65,i.updateProjectionMatrix(),E.resize()}C(),addEventListener("resize",C);const m=new Set,S=new tt,B=Fe("pad");let w=!1,y=0,x=!1,_,T=!1,D=0,U=null,L=0,Q=0,P=0,J=[],O=0,z=0;function W(){Fe("halt").hidden=!0,A.path=null,m.clear(),S.set(0,0),B.firstElementChild.style.transform="",D=0,x=!1,T=!1,_=null,U=null,d.set(0,0,0),Fe("go").classList.remove("active")}function K(k){Fe("toast").hidden=!k,Fe("toast").textContent=k}const re=k=>new V(-4.14-k.x,k.y,-116.4-k.z);function xe(){const k=f.y>95,ee=k?4150:n?555:790,Me=f.y>1450?Math.min(65,360/Ze*Math.atan(1.06/i.aspect)):i.aspect<.8?86:65;(i.far!==ee||i.fov!==Me)&&(i.fov=Me,i.near=k?1.2:.083,i.far=ee,i.updateProjectionMatrix()),i.position.copy(re(f)),i.position.y+=1.64,i.rotation.set(A.pitch,Ze-A.yaw,0,"YXZ"),i.updateMatrixWorld()}function De(k,ee,Me=!0){for(let ne=0;ne<(Me?110:1);ne++){const me=ne*.33;for(let Je=0;Je<(ne?20:1);Je++){const $e=k[0]+me*oi(Je*Ze*.1),b=k[1]+me*on(Je*Ze*.1),I=c.ground($e,b,ee);if(Number.isFinite(I))return new V($e,I,b)}}}function Ne(k){if(!k&&A.fly){const ee=De([f.x,f.z],0);if(!ee)return K("下方无可行走地面，请飞向岸边或使用地标"),!1;f.copy(ee)}return K(""),A.fly=k,Fe("height").hidden=!k,Fe("fly").classList.toggle("active",k),Fe("fly").textContent=k?"落地":"飞行",!0}function j(k){o.weather.set(k);for(const ee of Fe("skies").children)ee.classList.toggle("active",ee.dataset.w===k)}async function $(k,ee=c.year){if(w)return;w=!0,W(),Fe("list").hidden=!0;const Me=c.year,ne=typeof k=="object"?k:Ps[k];c.year=ee;try{const me=ne?.p||[f.x,f.z],Je=ne?ne.y:f.y,$e=ne?ne.fly:A.fly;!$e&&!ne&&ee===2016&&Ae(me[1]+164.75)<3.15&&me[0]>-132.85&&me[0]<-129.35&&(me[0]=me[0]<=-130?-133:-129);const b=$e?new V(me[0],Je,me[1]):De(me,Je);if(!b)throw Error("目标无可走位置");y&&K("准备"+(ne?.n||ee+" 年")+"…"),Mr(.24,"加载近景分区"),await Promise.all([h.prepare(re(b),ee,I=>Mr(.24+I*.71,"加载校园分区")),v.prepare(b,c)]),A.fly=!1,Ne($e),f.copy(b),ne&&(A.yaw=ne.yaw,A.pitch=ne.pitch);for(const I of Fe("years").children)I.classList.toggle("active",+I.dataset.y===ee);xe(),g.render(),K("")}catch(me){throw c.year=Me,K("加载异常 "+me.message),me}finally{w=!1}}const le=k=>+m.has(k);function Se(k){if(U){if(U.done)return;let $e=k*U.speed;for(;$e>1e-5&&U.at<U.path.length;){const b=U.path[U.at],I=b[0]-f.x,H=b[1]-f.z,Y=dn(I,H);if(Y<1e-5){U.at++;continue}const ie=Math.min(Y,$e);d.set(I/Y,0,H/Y).multiplyScalar(U.speed),A.yaw=Math.atan2(I,-H),A.pitch=.013;const Z=c.walk(f,I/Y*ie,H/Y*ie);if(U.sum+=Z,$e-=ie,Z<ie-.026){U.fail=!0;break}}if((U.fail||U.at>=U.path.length)&&(U.done=!0,d.set(0,0,0),U.ui)){const b=(U.fail?"受阻，请核查":"抵达")+" · "+U.name+"　"+U.sum.toFixed(1)+" m";W(),K(b),setTimeout(()=>{Fe("toast").textContent===b&&K("")},3500)}return}const ee=S.y+le("KeyW")+le("ArrowUp")-le("KeyS")-le("ArrowDown")+ +(T||x),Me=S.x+le("KeyD")+le("ArrowRight")-le("KeyA")-le("ArrowLeft"),ne=(A.fly?m.has("ShiftLeft")?122:39:m.has("ShiftLeft")?8.5:3.23)/Math.max(1,dn(ee,Me));let me=oi(A.yaw),Je=on(A.yaw);d.set((ee*Je+Me*me)*ne,A.fly?(le("KeyE")-le("KeyQ")+D+ee*on(A.pitch))*ne:0,(-ee*me+Me*Je)*ne),A.fly?(f.addScaledVector(d,k),f.x=_t(f.x,-3650,370),f.z=_t(f.z,-2330,275),f.y=_t(f.y,-9,2180)):(ee||Me)&&(L+=c.walk(f,d.x*k,d.z*k))}function Ee(){W(),A.fly||(f.y+=6),Ne(!A.fly)}async function ze(k,ee=110,Me=!1){if(w)return;const ne=vn[k],me=ne[0],Je=ne[1];await $({p:me,n:k,y:0,yaw:Math.atan2(Je[0]-me[0],me[1]-Je[1]),pitch:0,fly:!1}),U={name:k,speed:ee,path:ne,at:1,sum:0,done:!1,ui:Me},Me&&(Fe("halt").hidden=!1,Fe("halt").textContent="停止踏勘",A.path=ne)}Fe("halt").onclick=W;for(const[k,ee]of Object.entries(vn)){const Me=document.createElement("button");Me.textContent=k+" · "+Math.round(er(ee))+" m",Me.onclick=()=>ze(k,+Fe("pace").value,!0),Fe("routes").appendChild(Me)}for(const k of["sites","roads"])Fe(k).onclick=()=>{Fe("places").hidden=k!=="sites",Fe("follow").hidden=k==="sites";for(const ee of["sites","roads"])Fe(ee).classList.toggle("active",k===ee)};Fe("fly").onclick=Ee,Fe("go").onclick=()=>{U&&W(),x=!x,Fe("go").classList.toggle("active",x)},Fe("jump").onclick=()=>{Fe("list").hidden=!Fe("list").hidden,Fe("mapbox").classList.remove("large")},Fe("exit").onclick=()=>Fe("list").hidden=!0,Fe("review").onchange=()=>{if(c.review=Fe("review").checked,!A.fly&&c.ground(f.x,f.z,f.y)==null){const k=De([f.x,f.z],0);k?f.copy(k):Ee()}},Fe("meter").onclick=()=>Fe("status").hidden=!Fe("status").hidden;for(const[k,ee]of Ps.entries()){const Me=document.createElement("button");Me.textContent=ee.n,Me.onclick=()=>$(k),Fe("places").appendChild(Me)}for(const k of Fe("skies").children)k.onclick=()=>j(k.dataset.w);for(const k of Fe("years").children)k.onclick=()=>$(null,+k.dataset.y);addEventListener("keydown",k=>{k.repeat||w||(U&&["KeyW","KeyA","KeyD","KeyS","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(k.code)&&W(),m.add(k.code),k.code==="KeyF"&&Ee(),k.code==="KeyM"&&g.toggle(),k.code==="KeyH"&&document.body.classList.toggle("clean"),k.code==="Escape"&&(W(),Fe("list").hidden=!0,Fe("mapbox").classList.remove("large"),document.body.classList.remove("clean"),K("")))}),addEventListener("keyup",k=>m.delete(k.code)),addEventListener("blur",W),ji.oncontextmenu=k=>k.preventDefault(),ji.onpointerdown=k=>{ji.setPointerCapture(k.pointerId),_=[k.pointerId,k.clientX,k.clientY],T=k.button===2,Fe("list").hidden=!0},ji.onpointermove=k=>{!_||_[0]!==k.pointerId||(A.yaw+=(k.clientX-_[1])*.0044,A.pitch=_t(A.pitch-(k.clientY-_[2])*.0044,-Ze/2,1.49),_=[k.pointerId,k.clientX,k.clientY])},ji.onlostpointercapture=()=>{_=null,T=!1};function lt(k){if(!B.hasPointerCapture(k.pointerId))return;const ee=B.getBoundingClientRect();S.set((k.clientX-ee.x-52)/38,(ee.y+52-k.clientY)/38).clampLength(0,1),B.firstElementChild.style.transform="translate("+S.x*32+"px,"+-S.y*32+"px)"}B.onpointerdown=k=>{U&&W(),B.setPointerCapture(k.pointerId),lt(k)},B.onpointermove=lt,B.onlostpointercapture=()=>{S.set(0,0),B.firstElementChild.style.transform=""};for(const k of["up","down"])Fe(k).onpointerdown=ee=>{ee.currentTarget.setPointerCapture(ee.pointerId),D=k==="up"?1:-1},Fe(k).onlostpointercapture=()=>D=0;function R(){const k=h.stats(),ee=v.stats(),Me=[...J].sort((me,Je)=>me-Je),ne=me=>+(Me[Math.floor(me*Me.length)]||0).toFixed(2);return{ready:y,compact:n,year:c.year,weather:o.weather.mode,xyz:f.toArray(),yaw:A.yaw,fly:A.fly,walked:L,fps:O,p95:ne(.95),p99:ne(.99),max:ne(.999),draw:e.info.render.calls,triangles:e.info.render.triangles,vram:+((ee.bytes+k.geometry+E.memory()+s.memory())/1048576).toFixed(2),...s.count,...ee,campus:k.resident,active:k.active,pending:k.pending+ee.waiting,error:h.error||ee.failed}}function Le(k){Q=k-P;const ee=_t(Q/1e3,1e-4,.066);P=k,w||Se(ee),xe(),o.weather.tick(ee),w||(v.tick(f,d,k,c),h.tick(i.position,new V(-d.x,d.y,-d.z),k));const Me=v.changed();if(E.draw(ee,h.changed()||Me),Q>0&&y&&k>y+45&&(J.push(Q),J.length>180&&J.shift()),k-z>242&&(U?.ui&&(Fe("halt").textContent=U.name+"　"+U.sum.toFixed(0)+" m　停止 ×"),z=k,g.render(),O=Oe(J),!Fe("status").hidden)){const ne=R();Fe("status").textContent=ne.fps+" FPS    P95 "+ne.p95+` ms
`+ne.draw+" 次绘制   "+(ne.triangles/1e4).toFixed(1)+` 万面
估计显存 `+ne.vram+` MiB
分区 `+(ne.overview?"全域远景":ne.tiles)+"   模型引用 "+ne.leases+`
累计回收 `+ne.freed+"   队列 "+ne.pending+`
`+R1(f.x,f.z)+"   "+(L/1e3).toFixed(2)+` km
X `+f.x.toFixed(1)+"   Z "+f.z.toFixed(1)+"   Y "+f.y.toFixed(1),ne.error&&K(ne.error)}requestAnimationFrame(Le)}const Oe=k=>Math.round(1e3*k.length/(k.reduce((ee,Me)=>ee+Me,0)||1));await $(0),await u(r),Mr(1,"进入花园镇"),Le(performance.now()),requestAnimationFrame(()=>{J.length=0,y=+performance.now().toFixed(2),Fe("load").hidden=!0,window.town={visit:$,places:Ps,stats:R,player:A,weather:j,renderer:e,walks:vn,traverse:ze,get route(){return U},turn(k,ee){A.yaw=k,A.pitch=ee},stop:W}})}J1().catch(n=>{console.error(n),Fe("progress").textContent="加载未完成 · "+n.message});
