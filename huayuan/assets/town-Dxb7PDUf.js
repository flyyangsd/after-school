(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const hc="180",lu=0,zc=1,Au=2,AA=1,fA=2,Xn=3,gi=0,tn=1,Mn=2,ui=0,ur=1,Vc=2,Wc=3,qc=4,fu=5,Di=100,uu=101,hu=102,du=103,pu=104,gu=200,mu=201,Eu=202,_u=203,Ba=204,ba=205,xu=206,vu=207,Cu=208,Iu=209,Su=210,yu=211,Mu=212,wu=213,Bu=214,Ta=0,Ra=1,Da=2,mr=3,La=4,Ua=5,Pa=6,Fa=7,uA=0,bu=1,Tu=2,hi=0,Ru=1,Du=2,Lu=3,hA=4,Uu=5,Pu=6,Fu=7,dA=300,Hi=301,Er=302,co=303,Qa=304,Bo=306,Na=1e3,Pn=1001,Oa=1002,nn=1003,pA=1004,ys=1005,yt=1006,ko=1007,Fn=1008,Ze=1009,gA=1010,mA=1011,ns=1012,dc=1013,mi=1014,Rt=1015,Nt=1016,pc=1017,gc=1018,is=1020,bo=35902,To=35899,EA=1021,rs=1022,Dt=1023,ss=1026,os=1027,Ai=1028,mc=1029,Pi=1030,Ec=1031,_c=1033,hr=33776,Oi=33777,dr=33778,Xr=33779,lo=35840,Ga=35841,_r=35842,as=35843,Ao=36196,cs=37492,ls=37496,Gi=37808,ka=37809,Ha=37810,za=37811,pr=37812,Va=37813,Wa=37814,qa=37815,Xa=37816,Ya=37817,Ka=37818,Ja=37819,ja=37820,Za=37821,xr=36492,$a=36494,fo=36495,uo=36283,ho=36284,po=36285,go=36286,Qu=3200,Nu=3201,_A=0,Ou=1,Un="",Zt="srgb",ti="srgb-linear",mo="linear",lt="srgb",qi=7680,Xc=519,Gu=512,ku=513,Hu=514,xA=515,zu=516,Vu=517,Wu=518,qu=519,Yc=35044,Kc="300 es",Qn=2e3,Eo=2001;class Ir{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Jc=1234567;const Yr=Math.PI/180,As=180/Math.PI;function Sr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]).toLowerCase()}function $e(n,e,t){return Math.max(e,Math.min(t,n))}function xc(n,e){return(n%e+e)%e}function Xu(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Yu(n,e,t){return n!==e?(t-n)/(e-n):0}function Kr(n,e,t){return(1-t)*n+t*e}function Ku(n,e,t,i){return Kr(n,e,1-Math.exp(-t*i))}function Ju(n,e=1){return e-Math.abs(xc(n,e*2)-e)}function ju(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Zu(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function $u(n,e){return n+Math.floor(Math.random()*(e-n+1))}function eh(n,e){return n+Math.random()*(e-n)}function th(n){return n*(.5-Math.random())}function nh(n){n!==void 0&&(Jc=n);let e=Jc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ih(n){return n*Yr}function rh(n){return n*As}function sh(n){return(n&n-1)===0&&n!==0}function oh(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ah(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ch(n,e,t,i,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),A=o((e+i)/2),f=s((e-i)/2),d=o((e-i)/2),g=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*A,l*f,l*d,a*c);break;case"YZY":n.set(l*d,a*A,l*f,a*c);break;case"ZXZ":n.set(l*f,l*d,a*A,a*c);break;case"XZX":n.set(a*A,l*m,l*g,a*c);break;case"YXY":n.set(l*g,a*A,l*m,a*c);break;case"ZYZ":n.set(l*m,l*g,a*A,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function lr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Kt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const vA={DEG2RAD:Yr,RAD2DEG:As,generateUUID:Sr,clamp:$e,euclideanModulo:xc,mapLinear:Xu,inverseLerp:Yu,lerp:Kr,damp:Ku,pingpong:Ju,smoothstep:ju,smootherstep:Zu,randInt:$u,randFloat:eh,randFloatSpread:th,seededRandom:nh,degToRad:ih,radToDeg:rh,isPowerOfTwo:sh,ceilPowerOfTwo:oh,floorPowerOfTwo:ah,setQuaternionFromProperEuler:ch,normalize:Kt,denormalize:lr};class nt{constructor(e=0,t=0){nt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Es{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],A=i[r+2],f=i[r+3];const d=s[o+0],g=s[o+1],m=s[o+2],p=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=A,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=g,e[t+2]=m,e[t+3]=p;return}if(f!==p||l!==d||c!==g||A!==m){let h=1-a;const u=l*d+c*g+A*m+f*p,v=u>=0?1:-1,I=1-u*u;if(I>Number.EPSILON){const S=Math.sqrt(I),y=Math.atan2(S,u*v);h=Math.sin(h*y)/S,a=Math.sin(a*y)/S}const E=a*v;if(l=l*h+d*E,c=c*h+g*E,A=A*h+m*E,f=f*h+p*E,h===1-a){const S=1/Math.sqrt(l*l+c*c+A*A+f*f);l*=S,c*=S,A*=S,f*=S}}e[t]=l,e[t+1]=c,e[t+2]=A,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],A=i[r+3],f=s[o],d=s[o+1],g=s[o+2],m=s[o+3];return e[t]=a*m+A*f+l*g-c*d,e[t+1]=l*m+A*d+c*f-a*g,e[t+2]=c*m+A*g+a*d-l*f,e[t+3]=A*m-a*f-l*d-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),A=a(r/2),f=a(s/2),d=l(i/2),g=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=d*A*f+c*g*m,this._y=c*g*f-d*A*m,this._z=c*A*m+d*g*f,this._w=c*A*f-d*g*m;break;case"YXZ":this._x=d*A*f+c*g*m,this._y=c*g*f-d*A*m,this._z=c*A*m-d*g*f,this._w=c*A*f+d*g*m;break;case"ZXY":this._x=d*A*f-c*g*m,this._y=c*g*f+d*A*m,this._z=c*A*m+d*g*f,this._w=c*A*f-d*g*m;break;case"ZYX":this._x=d*A*f-c*g*m,this._y=c*g*f+d*A*m,this._z=c*A*m-d*g*f,this._w=c*A*f+d*g*m;break;case"YZX":this._x=d*A*f+c*g*m,this._y=c*g*f+d*A*m,this._z=c*A*m-d*g*f,this._w=c*A*f-d*g*m;break;case"XZY":this._x=d*A*f-c*g*m,this._y=c*g*f-d*A*m,this._z=c*A*m+d*g*f,this._w=c*A*f+d*g*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],A=t[6],f=t[10],d=i+a+f;if(d>0){const g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(A-l)*g,this._y=(s-c)*g,this._z=(o-r)*g}else if(i>a&&i>f){const g=2*Math.sqrt(1+i-a-f);this._w=(A-l)/g,this._x=.25*g,this._y=(r+o)/g,this._z=(s+c)/g}else if(a>f){const g=2*Math.sqrt(1+a-i-f);this._w=(s-c)/g,this._x=(r+o)/g,this._y=.25*g,this._z=(l+A)/g}else{const g=2*Math.sqrt(1+f-i-a);this._w=(o-r)/g,this._x=(s+c)/g,this._y=(l+A)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,A=t._w;return this._x=i*A+o*a+r*c-s*l,this._y=r*A+o*l+s*a-i*c,this._z=s*A+o*c+i*l-r*a,this._w=o*A-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const g=1-t;return this._w=g*o+t*this._w,this._x=g*i+t*this._x,this._y=g*r+t*this._y,this._z=g*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),A=Math.atan2(c,a),f=Math.sin((1-t)*A)/c,d=Math.sin(t*A)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,t=0,i=0){z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),A=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*A,this.y=i+l*A+a*c-s*f,this.z=r+l*f+s*A-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ho.copy(this).projectOnVector(e),this.sub(Ho)}reflect(e){return this.sub(Ho.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ho=new z,jc=new Es;class Ke{constructor(e,t,i,r,s,o,a,l,c){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const A=this.elements;return A[0]=e,A[1]=r,A[2]=a,A[3]=t,A[4]=s,A[5]=l,A[6]=i,A[7]=o,A[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],A=i[4],f=i[7],d=i[2],g=i[5],m=i[8],p=r[0],h=r[3],u=r[6],v=r[1],I=r[4],E=r[7],S=r[2],y=r[5],b=r[8];return s[0]=o*p+a*v+l*S,s[3]=o*h+a*I+l*y,s[6]=o*u+a*E+l*b,s[1]=c*p+A*v+f*S,s[4]=c*h+A*I+f*y,s[7]=c*u+A*E+f*b,s[2]=d*p+g*v+m*S,s[5]=d*h+g*I+m*y,s[8]=d*u+g*E+m*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],A=e[8];return t*o*A-t*a*c-i*s*A+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],A=e[8],f=A*o-a*c,d=a*l-A*s,g=c*s-o*l,m=t*f+i*d+r*g;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const p=1/m;return e[0]=f*p,e[1]=(r*c-A*i)*p,e[2]=(a*i-r*o)*p,e[3]=d*p,e[4]=(A*t-r*l)*p,e[5]=(r*s-a*t)*p,e[6]=g*p,e[7]=(i*l-c*t)*p,e[8]=(o*t-i*s)*p,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(zo.makeScale(e,t)),this}rotate(e){return this.premultiply(zo.makeRotation(-e)),this}translate(e,t){return this.premultiply(zo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const zo=new Ke;function CA(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function _o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function lh(){const n=_o("canvas");return n.style.display="block",n}const Zc={};function fs(n){n in Zc||(Zc[n]=!0,console.warn(n))}function Ah(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const $c=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),el=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fh(){const n={enabled:!0,workingColorSpace:ti,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===lt&&(r.r=$n(r.r),r.g=$n(r.g),r.b=$n(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===lt&&(r.r=gr(r.r),r.g=gr(r.g),r.b=gr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Un?mo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return fs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return fs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ti]:{primaries:e,whitePoint:i,transfer:mo,toXYZ:$c,fromXYZ:el,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:i,transfer:lt,toXYZ:$c,fromXYZ:el,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),n}const it=fh();function $n(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function gr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Xi;class uh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Xi===void 0&&(Xi=_o("canvas")),Xi.width=e.width,Xi.height=e.height;const r=Xi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Xi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=_o("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=$n(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor($n(t[i]/255)*255):t[i]=$n(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let hh=0;class vc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hh++}),this.uuid=Sr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Vo(r[o].image)):s.push(Vo(r[o]))}else s=Vo(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Vo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?uh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let dh=0;const Wo=new z;class Gt extends Ir{constructor(e=Gt.DEFAULT_IMAGE,t=Gt.DEFAULT_MAPPING,i=Pn,r=Pn,s=yt,o=Fn,a=Dt,l=Ze,c=Gt.DEFAULT_ANISOTROPY,A=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dh++}),this.uuid=Sr(),this.name="",this.source=new vc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=A,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wo).x}get height(){return this.source.getSize(Wo).y}get depth(){return this.source.getSize(Wo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dA)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Na:e.x=e.x-Math.floor(e.x);break;case Pn:e.x=e.x<0?0:1;break;case Oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Na:e.y=e.y-Math.floor(e.y);break;case Pn:e.y=e.y<0?0:1;break;case Oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=dA;Gt.DEFAULT_ANISOTROPY=1;class dt{constructor(e=0,t=0,i=0,r=1){dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],A=l[4],f=l[8],d=l[1],g=l[5],m=l[9],p=l[2],h=l[6],u=l[10];if(Math.abs(A-d)<.01&&Math.abs(f-p)<.01&&Math.abs(m-h)<.01){if(Math.abs(A+d)<.1&&Math.abs(f+p)<.1&&Math.abs(m+h)<.1&&Math.abs(c+g+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const I=(c+1)/2,E=(g+1)/2,S=(u+1)/2,y=(A+d)/4,b=(f+p)/4,w=(m+h)/4;return I>E&&I>S?I<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(I),r=y/i,s=b/i):E>S?E<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),i=y/r,s=w/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=b/s,r=w/s),this.set(i,r,s,t),this}let v=Math.sqrt((h-m)*(h-m)+(f-p)*(f-p)+(d-A)*(d-A));return Math.abs(v)<.001&&(v=1),this.x=(h-m)/v,this.y=(f-p)/v,this.z=(d-A)/v,this.w=Math.acos((c+g+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ph extends Ir{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new Gt(r);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new vc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ni extends ph{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class IA extends Gt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class SA extends Gt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vi{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,In):In.fromBufferAttribute(s,o),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ms.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ms.copy(i.boundingBox)),Ms.applyMatrix4(e.matrixWorld),this.union(Ms)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(br),ws.subVectors(this.max,br),Yi.subVectors(e.a,br),Ki.subVectors(e.b,br),Ji.subVectors(e.c,br),ii.subVectors(Ki,Yi),ri.subVectors(Ji,Ki),Ci.subVectors(Yi,Ji);let t=[0,-ii.z,ii.y,0,-ri.z,ri.y,0,-Ci.z,Ci.y,ii.z,0,-ii.x,ri.z,0,-ri.x,Ci.z,0,-Ci.x,-ii.y,ii.x,0,-ri.y,ri.x,0,-Ci.y,Ci.x,0];return!qo(t,Yi,Ki,Ji,ws)||(t=[1,0,0,0,1,0,0,0,1],!qo(t,Yi,Ki,Ji,ws))?!1:(Bs.crossVectors(ii,ri),t=[Bs.x,Bs.y,Bs.z],qo(t,Yi,Ki,Ji,ws))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const kn=[new z,new z,new z,new z,new z,new z,new z,new z],In=new z,Ms=new Vi,Yi=new z,Ki=new z,Ji=new z,ii=new z,ri=new z,Ci=new z,br=new z,ws=new z,Bs=new z,Ii=new z;function qo(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Ii.fromArray(n,s);const a=r.x*Math.abs(Ii.x)+r.y*Math.abs(Ii.y)+r.z*Math.abs(Ii.z),l=e.dot(Ii),c=t.dot(Ii),A=i.dot(Ii);if(Math.max(-Math.max(l,c,A),Math.min(l,c,A))>a)return!1}return!0}const gh=new Vi,Tr=new z,Xo=new z;class _s{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):gh.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tr.subVectors(e,this.center);const t=Tr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Tr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tr.copy(e.center).add(Xo)),this.expandByPoint(Tr.copy(e.center).sub(Xo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Hn=new z,Yo=new z,bs=new z,si=new z,Ko=new z,Ts=new z,Jo=new z;class mh{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hn.copy(this.origin).addScaledVector(this.direction,t),Hn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Yo.copy(e).add(t).multiplyScalar(.5),bs.copy(t).sub(e).normalize(),si.copy(this.origin).sub(Yo);const s=e.distanceTo(t)*.5,o=-this.direction.dot(bs),a=si.dot(this.direction),l=-si.dot(bs),c=si.lengthSq(),A=Math.abs(1-o*o);let f,d,g,m;if(A>0)if(f=o*l-a,d=o*a-l,m=s*A,f>=0)if(d>=-m)if(d<=m){const p=1/A;f*=p,d*=p,g=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),g=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-s,-l),s),g=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),g=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Yo).addScaledVector(bs,d),g}intersectSphere(e,t){Hn.subVectors(e.center,this.origin);const i=Hn.dot(this.direction),r=Hn.dot(Hn)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,A=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),A>=0?(s=(e.min.y-d.y)*A,o=(e.max.y-d.y)*A):(s=(e.max.y-d.y)*A,o=(e.min.y-d.y)*A),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Hn)!==null}intersectTriangle(e,t,i,r,s){Ko.subVectors(t,e),Ts.subVectors(i,e),Jo.crossVectors(Ko,Ts);let o=this.direction.dot(Jo),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;si.subVectors(this.origin,e);const l=a*this.direction.dot(Ts.crossVectors(si,Ts));if(l<0)return null;const c=a*this.direction.dot(Ko.cross(si));if(c<0||l+c>o)return null;const A=-a*si.dot(Jo);return A<0?null:this.at(A/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pt{constructor(e,t,i,r,s,o,a,l,c,A,f,d,g,m,p,h){pt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,A,f,d,g,m,p,h)}set(e,t,i,r,s,o,a,l,c,A,f,d,g,m,p,h){const u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=r,u[1]=s,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=A,u[10]=f,u[14]=d,u[3]=g,u[7]=m,u[11]=p,u[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/ji.setFromMatrixColumn(e,0).length(),s=1/ji.setFromMatrixColumn(e,1).length(),o=1/ji.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),A=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=o*A,g=o*f,m=a*A,p=a*f;t[0]=l*A,t[4]=-l*f,t[8]=c,t[1]=g+m*c,t[5]=d-p*c,t[9]=-a*l,t[2]=p-d*c,t[6]=m+g*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*A,g=l*f,m=c*A,p=c*f;t[0]=d+p*a,t[4]=m*a-g,t[8]=o*c,t[1]=o*f,t[5]=o*A,t[9]=-a,t[2]=g*a-m,t[6]=p+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*A,g=l*f,m=c*A,p=c*f;t[0]=d-p*a,t[4]=-o*f,t[8]=m+g*a,t[1]=g+m*a,t[5]=o*A,t[9]=p-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*A,g=o*f,m=a*A,p=a*f;t[0]=l*A,t[4]=m*c-g,t[8]=d*c+p,t[1]=l*f,t[5]=p*c+d,t[9]=g*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,g=o*c,m=a*l,p=a*c;t[0]=l*A,t[4]=p-d*f,t[8]=m*f+g,t[1]=f,t[5]=o*A,t[9]=-a*A,t[2]=-c*A,t[6]=g*f+m,t[10]=d-p*f}else if(e.order==="XZY"){const d=o*l,g=o*c,m=a*l,p=a*c;t[0]=l*A,t[4]=-f,t[8]=c*A,t[1]=d*f+p,t[5]=o*A,t[9]=g*f-m,t[2]=m*f-g,t[6]=a*A,t[10]=p*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Eh,e,_h)}lookAt(e,t,i){const r=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),oi.crossVectors(i,cn),oi.lengthSq()===0&&(Math.abs(i.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),oi.crossVectors(i,cn)),oi.normalize(),Rs.crossVectors(cn,oi),r[0]=oi.x,r[4]=Rs.x,r[8]=cn.x,r[1]=oi.y,r[5]=Rs.y,r[9]=cn.y,r[2]=oi.z,r[6]=Rs.z,r[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],A=i[1],f=i[5],d=i[9],g=i[13],m=i[2],p=i[6],h=i[10],u=i[14],v=i[3],I=i[7],E=i[11],S=i[15],y=r[0],b=r[4],w=r[8],_=r[12],x=r[1],T=r[5],R=r[9],P=r[13],L=r[2],H=r[6],F=r[10],j=r[14],U=r[3],Q=r[7],V=r[11],q=r[15];return s[0]=o*y+a*x+l*L+c*U,s[4]=o*b+a*T+l*H+c*Q,s[8]=o*w+a*R+l*F+c*V,s[12]=o*_+a*P+l*j+c*q,s[1]=A*y+f*x+d*L+g*U,s[5]=A*b+f*T+d*H+g*Q,s[9]=A*w+f*R+d*F+g*V,s[13]=A*_+f*P+d*j+g*q,s[2]=m*y+p*x+h*L+u*U,s[6]=m*b+p*T+h*H+u*Q,s[10]=m*w+p*R+h*F+u*V,s[14]=m*_+p*P+h*j+u*q,s[3]=v*y+I*x+E*L+S*U,s[7]=v*b+I*T+E*H+S*Q,s[11]=v*w+I*R+E*F+S*V,s[15]=v*_+I*P+E*j+S*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],A=e[2],f=e[6],d=e[10],g=e[14],m=e[3],p=e[7],h=e[11],u=e[15];return m*(+s*l*f-r*c*f-s*a*d+i*c*d+r*a*g-i*l*g)+p*(+t*l*g-t*c*d+s*o*d-r*o*g+r*c*A-s*l*A)+h*(+t*c*f-t*a*g-s*o*f+i*o*g+s*a*A-i*c*A)+u*(-r*a*A-t*l*f+t*a*d+r*o*f-i*o*d+i*l*A)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],A=e[8],f=e[9],d=e[10],g=e[11],m=e[12],p=e[13],h=e[14],u=e[15],v=f*h*c-p*d*c+p*l*g-a*h*g-f*l*u+a*d*u,I=m*d*c-A*h*c-m*l*g+o*h*g+A*l*u-o*d*u,E=A*p*c-m*f*c+m*a*g-o*p*g-A*a*u+o*f*u,S=m*f*l-A*p*l-m*a*d+o*p*d+A*a*h-o*f*h,y=t*v+i*I+r*E+s*S;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/y;return e[0]=v*b,e[1]=(p*d*s-f*h*s-p*r*g+i*h*g+f*r*u-i*d*u)*b,e[2]=(a*h*s-p*l*s+p*r*c-i*h*c-a*r*u+i*l*u)*b,e[3]=(f*l*s-a*d*s-f*r*c+i*d*c+a*r*g-i*l*g)*b,e[4]=I*b,e[5]=(A*h*s-m*d*s+m*r*g-t*h*g-A*r*u+t*d*u)*b,e[6]=(m*l*s-o*h*s-m*r*c+t*h*c+o*r*u-t*l*u)*b,e[7]=(o*d*s-A*l*s+A*r*c-t*d*c-o*r*g+t*l*g)*b,e[8]=E*b,e[9]=(m*f*s-A*p*s-m*i*g+t*p*g+A*i*u-t*f*u)*b,e[10]=(o*p*s-m*a*s+m*i*c-t*p*c-o*i*u+t*a*u)*b,e[11]=(A*a*s-o*f*s-A*i*c+t*f*c+o*i*g-t*a*g)*b,e[12]=S*b,e[13]=(A*p*r-m*f*r+m*i*d-t*p*d-A*i*h+t*f*h)*b,e[14]=(m*a*r-o*p*r-m*i*l+t*p*l+o*i*h-t*a*h)*b,e[15]=(o*f*r-A*a*r+A*i*l-t*f*l-o*i*d+t*a*d)*b,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,A=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,A*a+i,A*l-r*o,0,c*l-r*a,A*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,A=o+o,f=a+a,d=s*c,g=s*A,m=s*f,p=o*A,h=o*f,u=a*f,v=l*c,I=l*A,E=l*f,S=i.x,y=i.y,b=i.z;return r[0]=(1-(p+u))*S,r[1]=(g+E)*S,r[2]=(m-I)*S,r[3]=0,r[4]=(g-E)*y,r[5]=(1-(d+u))*y,r[6]=(h+v)*y,r[7]=0,r[8]=(m+I)*b,r[9]=(h-v)*b,r[10]=(1-(d+p))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=ji.set(r[0],r[1],r[2]).length();const o=ji.set(r[4],r[5],r[6]).length(),a=ji.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Sn.copy(this);const c=1/s,A=1/o,f=1/a;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=A,Sn.elements[5]*=A,Sn.elements[6]*=A,Sn.elements[8]*=f,Sn.elements[9]*=f,Sn.elements[10]*=f,t.setFromRotationMatrix(Sn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Qn,l=!1){const c=this.elements,A=2*s/(t-e),f=2*s/(i-r),d=(t+e)/(t-e),g=(i+r)/(i-r);let m,p;if(l)m=s/(o-s),p=o*s/(o-s);else if(a===Qn)m=-(o+s)/(o-s),p=-2*o*s/(o-s);else if(a===Eo)m=-o/(o-s),p=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=A,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Qn,l=!1){const c=this.elements,A=2/(t-e),f=2/(i-r),d=-(t+e)/(t-e),g=-(i+r)/(i-r);let m,p;if(l)m=1/(o-s),p=o/(o-s);else if(a===Qn)m=-2/(o-s),p=-(o+s)/(o-s);else if(a===Eo)m=-1/(o-s),p=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=A,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=m,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ji=new z,Sn=new pt,Eh=new z(0,0,0),_h=new z(1,1,1),oi=new z,Rs=new z,cn=new z,tl=new pt,nl=new Es;class Nn{constructor(e=0,t=0,i=0,r=Nn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],A=r[9],f=r[2],d=r[6],g=r[10];switch(t){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-A,g),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-$e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-A,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-A,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return tl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nl.setFromEuler(this),this.setFromQuaternion(nl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nn.DEFAULT_ORDER="XYZ";class yA{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let xh=0;const il=new z,Zi=new Es,zn=new pt,Ds=new z,Rr=new z,vh=new z,Ch=new Es,rl=new z(1,0,0),sl=new z(0,1,0),ol=new z(0,0,1),al={type:"added"},Ih={type:"removed"},$i={type:"childadded",child:null},jo={type:"childremoved",child:null};class Mt extends Ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xh++}),this.uuid=Sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mt.DEFAULT_UP.clone();const e=new z,t=new Nn,i=new Es,r=new z(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new pt},normalMatrix:{value:new Ke}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yA,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.premultiply(Zi),this}rotateX(e){return this.rotateOnAxis(rl,e)}rotateY(e){return this.rotateOnAxis(sl,e)}rotateZ(e){return this.rotateOnAxis(ol,e)}translateOnAxis(e,t){return il.copy(e).applyQuaternion(this.quaternion),this.position.add(il.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rl,e)}translateY(e){return this.translateOnAxis(sl,e)}translateZ(e){return this.translateOnAxis(ol,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ds.copy(e):Ds.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Rr,Ds,this.up):zn.lookAt(Ds,Rr,this.up),this.quaternion.setFromRotationMatrix(zn),r&&(zn.extractRotation(r.matrixWorld),Zi.setFromRotationMatrix(zn),this.quaternion.premultiply(Zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(al),$i.child=e,this.dispatchEvent($i),$i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ih),jo.child=e,this.dispatchEvent(jo),jo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(al),$i.child=e,this.dispatchEvent($i),$i.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,e,vh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,Ch,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,A=l.length;c<A;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),A=o(e.images),f=o(e.shapes),d=o(e.skeletons),g=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),A.length>0&&(i.images=A),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),g.length>0&&(i.animations=g),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const c in a){const A=a[c];delete A.metadata,l.push(A)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Mt.DEFAULT_UP=new z(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yn=new z,Vn=new z,Zo=new z,Wn=new z,er=new z,tr=new z,cl=new z,$o=new z,ea=new z,ta=new z,na=new dt,ia=new dt,ra=new dt;class wn{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),yn.subVectors(e,t),r.cross(yn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){yn.subVectors(r,t),Vn.subVectors(i,t),Zo.subVectors(e,t);const o=yn.dot(yn),a=yn.dot(Vn),l=yn.dot(Zo),c=Vn.dot(Vn),A=Vn.dot(Zo),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const d=1/f,g=(c*l-a*A)*d,m=(o*A-a*l)*d;return s.set(1-g-m,m,g)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Wn.x),l.addScaledVector(o,Wn.y),l.addScaledVector(a,Wn.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return na.setScalar(0),ia.setScalar(0),ra.setScalar(0),na.fromBufferAttribute(e,t),ia.fromBufferAttribute(e,i),ra.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(na,s.x),o.addScaledVector(ia,s.y),o.addScaledVector(ra,s.z),o}static isFrontFacing(e,t,i,r){return yn.subVectors(i,t),Vn.subVectors(e,t),yn.cross(Vn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),yn.cross(Vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return wn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return wn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return wn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return wn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return wn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;er.subVectors(r,i),tr.subVectors(s,i),$o.subVectors(e,i);const l=er.dot($o),c=tr.dot($o);if(l<=0&&c<=0)return t.copy(i);ea.subVectors(e,r);const A=er.dot(ea),f=tr.dot(ea);if(A>=0&&f<=A)return t.copy(r);const d=l*f-A*c;if(d<=0&&l>=0&&A<=0)return o=l/(l-A),t.copy(i).addScaledVector(er,o);ta.subVectors(e,s);const g=er.dot(ta),m=tr.dot(ta);if(m>=0&&g<=m)return t.copy(s);const p=g*c-l*m;if(p<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(tr,a);const h=A*m-g*f;if(h<=0&&f-A>=0&&g-m>=0)return cl.subVectors(s,r),a=(f-A)/(f-A+(g-m)),t.copy(r).addScaledVector(cl,a);const u=1/(h+p+d);return o=p*u,a=d*u,t.copy(i).addScaledVector(er,o).addScaledVector(tr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const MA={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function sa(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class tt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=it.workingColorSpace){if(e=xc(e,1),t=$e(t,0,1),i=$e(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=sa(o,s,e+1/3),this.g=sa(o,s,e),this.b=sa(o,s,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,t=Zt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){const i=MA[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$n(e.r),this.g=$n(e.g),this.b=$n(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return it.workingToColorSpace(Ht.copy(this),e),Math.round($e(Ht.r*255,0,255))*65536+Math.round($e(Ht.g*255,0,255))*256+Math.round($e(Ht.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Ht.copy(this),t);const i=Ht.r,r=Ht.g,s=Ht.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const A=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=A<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=A,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=Zt){it.workingToColorSpace(Ht.copy(this),e);const t=Ht.r,i=Ht.g,r=Ht.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(Ls);const i=Kr(ai.h,Ls.h,t),r=Kr(ai.s,Ls.s,t),s=Kr(ai.l,Ls.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ht=new tt;tt.NAMES=MA;let Sh=0;class xs extends Ir{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sh++}),this.uuid=Sr(),this.name="",this.type="Material",this.blending=ur,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ba,this.blendDst=ba,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ur&&(i.blending=this.blending),this.side!==gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ba&&(i.blendSrc=this.blendSrc),this.blendDst!==ba&&(i.blendDst=this.blendDst),this.blendEquation!==Di&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==mr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Cc extends xs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=uA,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Jn=yh();function yh(){const n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(i[l]=0,i[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,r[l]=24,r[l|256]=24):(i[l]=31744,i[l|256]=64512,r[l]=13,r[l|256]=13)}const s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,A=0;for(;(c&8388608)===0;)c<<=1,A-=8388608;c&=-8388609,A+=947912704,s[l]=c|A}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function Mh(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=$e(n,-65504,65504),Jn.floatView[0]=n;const e=Jn.uint32View[0],t=e>>23&511;return Jn.baseTable[t]+((e&8388607)>>Jn.shiftTable[t])}function wh(n){const e=n>>10;return Jn.uint32View[0]=Jn.mantissaTable[Jn.offsetTable[e]+(n&1023)]+Jn.exponentTable[e],Jn.floatView[0]}class Us{static toHalfFloat(e){return Mh(e)}static fromHalfFloat(e){return wh(e)}}const It=new z,Ps=new nt;let Bh=0;class Qt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Yc,this.updateRanges=[],this.gpuType=Rt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ps.fromBufferAttribute(this,t),Ps.applyMatrix3(e),this.setXY(t,Ps.x,Ps.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=lr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Kt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=lr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=lr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=lr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=lr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),r=Kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),r=Kt(r,this.array),s=Kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yc&&(e.usage=this.usage),e}}class wA extends Qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class BA extends Qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ut extends Qt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let bh=0;const En=new pt,oa=new Mt,nr=new z,ln=new Vi,Dr=new Vi,bt=new z;class pn extends Ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=Sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(CA(e)?BA:wA)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ke().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,i){return En.makeTranslation(e,t,i),this.applyMatrix4(En),this}scale(e,t,i){return En.makeScale(e,t,i),this.applyMatrix4(En),this}lookAt(e){return oa.lookAt(e),oa.updateMatrix(),this.applyMatrix4(oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ut(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];ln.setFromBufferAttribute(s),this.morphTargetsRelative?(bt.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(bt),bt.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(bt)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Dr.setFromBufferAttribute(a),this.morphTargetsRelative?(bt.addVectors(ln.min,Dr.min),ln.expandByPoint(bt),bt.addVectors(ln.max,Dr.max),ln.expandByPoint(bt)):(ln.expandByPoint(Dr.min),ln.expandByPoint(Dr.max))}ln.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)bt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(bt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,A=a.count;c<A;c++)bt.fromBufferAttribute(a,c),l&&(nr.fromBufferAttribute(e,c),bt.add(nr)),r=Math.max(r,i.distanceToSquared(bt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<i.count;w++)a[w]=new z,l[w]=new z;const c=new z,A=new z,f=new z,d=new nt,g=new nt,m=new nt,p=new z,h=new z;function u(w,_,x){c.fromBufferAttribute(i,w),A.fromBufferAttribute(i,_),f.fromBufferAttribute(i,x),d.fromBufferAttribute(s,w),g.fromBufferAttribute(s,_),m.fromBufferAttribute(s,x),A.sub(c),f.sub(c),g.sub(d),m.sub(d);const T=1/(g.x*m.y-m.x*g.y);isFinite(T)&&(p.copy(A).multiplyScalar(m.y).addScaledVector(f,-g.y).multiplyScalar(T),h.copy(f).multiplyScalar(g.x).addScaledVector(A,-m.x).multiplyScalar(T),a[w].add(p),a[_].add(p),a[x].add(p),l[w].add(h),l[_].add(h),l[x].add(h))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let w=0,_=v.length;w<_;++w){const x=v[w],T=x.start,R=x.count;for(let P=T,L=T+R;P<L;P+=3)u(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const I=new z,E=new z,S=new z,y=new z;function b(w){S.fromBufferAttribute(r,w),y.copy(S);const _=a[w];I.copy(_),I.sub(S.multiplyScalar(S.dot(_))).normalize(),E.crossVectors(y,_);const T=E.dot(l[w])<0?-1:1;o.setXYZW(w,I.x,I.y,I.z,T)}for(let w=0,_=v.length;w<_;++w){const x=v[w],T=x.start,R=x.count;for(let P=T,L=T+R;P<L;P+=3)b(e.getX(P+0)),b(e.getX(P+1)),b(e.getX(P+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,g=i.count;d<g;d++)i.setXYZ(d,0,0,0);const r=new z,s=new z,o=new z,a=new z,l=new z,c=new z,A=new z,f=new z;if(e)for(let d=0,g=e.count;d<g;d+=3){const m=e.getX(d+0),p=e.getX(d+1),h=e.getX(d+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,p),o.fromBufferAttribute(t,h),A.subVectors(o,s),f.subVectors(r,s),A.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,p),c.fromBufferAttribute(i,h),a.add(A),l.add(A),c.add(A),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(p,l.x,l.y,l.z),i.setXYZ(h,c.x,c.y,c.z)}else for(let d=0,g=t.count;d<g;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),A.subVectors(o,s),f.subVectors(r,s),A.cross(f),i.setXYZ(d+0,A.x,A.y,A.z),i.setXYZ(d+1,A.x,A.y,A.z),i.setXYZ(d+2,A.x,A.y,A.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)bt.fromBufferAttribute(e,t),bt.normalize(),e.setXYZ(t,bt.x,bt.y,bt.z)}toNonIndexed(){function e(a,l){const c=a.array,A=a.itemSize,f=a.normalized,d=new c.constructor(l.length*A);let g=0,m=0;for(let p=0,h=l.length;p<h;p++){a.isInterleavedBufferAttribute?g=l[p]*a.data.stride+a.offset:g=l[p]*A;for(let u=0;u<A;u++)d[m++]=c[g++]}return new Qt(d,A,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new pn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let A=0,f=c.length;A<f;A++){const d=c[A],g=e(d,i);l.push(g)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],A=[];for(let f=0,d=c.length;f<d;f++){const g=c[f];A.push(g.toJSON(e.data))}A.length>0&&(r[l]=A,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const A=r[c];this.setAttribute(c,A.clone(t))}const s=e.morphAttributes;for(const c in s){const A=[],f=s[c];for(let d=0,g=f.length;d<g;d++)A.push(f[d].clone(t));this.morphAttributes[c]=A}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,A=o.length;c<A;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ll=new pt,Si=new mh,Fs=new _s,Al=new z,Qs=new z,Ns=new z,Os=new z,aa=new z,Gs=new z,fl=new z,ks=new z;class Ot extends Mt{constructor(e=new pn,t=new Cc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Gs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const A=a[l],f=s[l];A!==0&&(aa.fromBufferAttribute(f,e),o?Gs.addScaledVector(aa,A):Gs.addScaledVector(aa.sub(t),A))}t.add(Gs)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fs.copy(i.boundingSphere),Fs.applyMatrix4(s),Si.copy(e.ray).recast(e.near),!(Fs.containsPoint(Si.origin)===!1&&(Si.intersectSphere(Fs,Al)===null||Si.origin.distanceToSquared(Al)>(e.far-e.near)**2))&&(ll.copy(s).invert(),Si.copy(e.ray).applyMatrix4(ll),!(i.boundingBox!==null&&Si.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Si)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,A=s.attributes.uv1,f=s.attributes.normal,d=s.groups,g=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,p=d.length;m<p;m++){const h=d[m],u=o[h.materialIndex],v=Math.max(h.start,g.start),I=Math.min(a.count,Math.min(h.start+h.count,g.start+g.count));for(let E=v,S=I;E<S;E+=3){const y=a.getX(E),b=a.getX(E+1),w=a.getX(E+2);r=Hs(this,u,e,i,c,A,f,y,b,w),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=h.materialIndex,t.push(r))}}else{const m=Math.max(0,g.start),p=Math.min(a.count,g.start+g.count);for(let h=m,u=p;h<u;h+=3){const v=a.getX(h),I=a.getX(h+1),E=a.getX(h+2);r=Hs(this,o,e,i,c,A,f,v,I,E),r&&(r.faceIndex=Math.floor(h/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,p=d.length;m<p;m++){const h=d[m],u=o[h.materialIndex],v=Math.max(h.start,g.start),I=Math.min(l.count,Math.min(h.start+h.count,g.start+g.count));for(let E=v,S=I;E<S;E+=3){const y=E,b=E+1,w=E+2;r=Hs(this,u,e,i,c,A,f,y,b,w),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=h.materialIndex,t.push(r))}}else{const m=Math.max(0,g.start),p=Math.min(l.count,g.start+g.count);for(let h=m,u=p;h<u;h+=3){const v=h,I=h+1,E=h+2;r=Hs(this,o,e,i,c,A,f,v,I,E),r&&(r.faceIndex=Math.floor(h/3),t.push(r))}}}}function Th(n,e,t,i,r,s,o,a){let l;if(e.side===tn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===gi,a),l===null)return null;ks.copy(a),ks.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ks);return c<t.near||c>t.far?null:{distance:c,point:ks.clone(),object:n}}function Hs(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Qs),n.getVertexPosition(l,Ns),n.getVertexPosition(c,Os);const A=Th(n,e,t,i,Qs,Ns,Os,fl);if(A){const f=new z;wn.getBarycoord(fl,Qs,Ns,Os,f),r&&(A.uv=wn.getInterpolatedAttribute(r,a,l,c,f,new nt)),s&&(A.uv1=wn.getInterpolatedAttribute(s,a,l,c,f,new nt)),o&&(A.normal=wn.getInterpolatedAttribute(o,a,l,c,f,new z),A.normal.dot(i.direction)>0&&A.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new z,materialIndex:0};wn.getNormal(Qs,Ns,Os,d.normal),A.face=d,A.barycoord=f}return A}class yr extends pn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],A=[],f=[];let d=0,g=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(A,3)),this.setAttribute("uv",new Ut(f,2));function m(p,h,u,v,I,E,S,y,b,w,_){const x=E/b,T=S/w,R=E/2,P=S/2,L=y/2,H=b+1,F=w+1;let j=0,U=0;const Q=new z;for(let V=0;V<F;V++){const q=V*T-P;for(let $=0;$<H;$++){const ue=$*x-R;Q[p]=ue*v,Q[h]=q*I,Q[u]=L,c.push(Q.x,Q.y,Q.z),Q[p]=0,Q[h]=0,Q[u]=y>0?1:-1,A.push(Q.x,Q.y,Q.z),f.push($/b),f.push(1-V/w),j+=1}}for(let V=0;V<w;V++)for(let q=0;q<b;q++){const $=d+q+H*V,ue=d+q+H*(V+1),Re=d+(q+1)+H*(V+1),Oe=d+(q+1)+H*V;l.push($,ue,Oe),l.push(ue,Re,Oe),U+=6}a.addGroup(g,U,_),g+=U,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function vr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function jt(n){const e={};for(let t=0;t<n.length;t++){const i=vr(n[t]);for(const r in i)e[r]=i[r]}return e}function Rh(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function bA(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const Dh={clone:vr,merge:jt};var Lh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class dn extends xs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lh,this.fragmentShader=Uh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vr(e.uniforms),this.uniformsGroups=Rh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class TA extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ci=new z,ul=new nt,hl=new nt;class _n extends TA{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=As*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return As*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ci.x,ci.y).multiplyScalar(-e/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ci.x,ci.y).multiplyScalar(-e/ci.z)}getViewSize(e,t){return this.getViewBounds(e,ul,hl),t.subVectors(hl,ul)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Yr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ir=-90,rr=1;class Ph extends Mt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new _n(ir,rr,e,t);r.layers=this.layers,this.add(r);const s=new _n(ir,rr,e,t);s.layers=this.layers,this.add(s);const o=new _n(ir,rr,e,t);o.layers=this.layers,this.add(o);const a=new _n(ir,rr,e,t);a.layers=this.layers,this.add(a);const l=new _n(ir,rr,e,t);l.layers=this.layers,this.add(l);const c=new _n(ir,rr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Qn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Eo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,A]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const p=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=p,e.setRenderTarget(i,5,r),e.render(t,A),e.setRenderTarget(f,d,g),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class RA extends Gt{constructor(e=[],t=Hi,i,r,s,o,a,l,c,A){super(e,t,i,r,s,o,a,l,c,A),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Fh extends ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new RA(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new yr(5,5,5),s=new dn({name:"CubemapFromEquirect",uniforms:vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:ui});s.uniforms.tEquirect.value=t;const o=new Ot(r,s),a=t.minFilter;return t.minFilter===Fn&&(t.minFilter=yt),new Ph(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class jn extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qh={type:"move"};class ca{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const p of e.hand.values()){const h=t.getJointPose(p,i),u=this._getHandJoint(c,p);h!==null&&(u.matrix.fromArray(h.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=h.radius),u.visible=h!==null}const A=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=A.position.distanceTo(f.position),g=.02,m=.005;c.inputState.pinching&&d>g+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=g-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qh)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new jn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Nh extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ro extends Gt{constructor(e=null,t=1,i=1,r,s,o,a,l,c=nn,A=nn,f,d){super(null,o,a,l,c,A,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ec extends Qt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const sr=new pt,dl=new pt,zs=[],pl=new Vi,Oh=new pt,Lr=new Ot,Ur=new _s;class xo extends Ot{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ec(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Oh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,sr),pl.copy(e.boundingBox).applyMatrix4(sr),this.boundingBox.union(pl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _s),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,sr),Ur.copy(e.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(Ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(i),e.ray.intersectsSphere(Ur)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,sr),dl.multiplyMatrices(i,sr),Lr.matrixWorld=dl,Lr.raycast(e,zs);for(let o=0,a=zs.length;o<a;o++){const l=zs[o];l.instanceId=s,l.object=this,t.push(l)}zs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ec(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ro(new Float32Array(r*this.count),r,this.count,Ai,Rt));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const la=new z,Gh=new z,kh=new Ke;class Bi{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=la.subVectors(i,t).cross(Gh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(la),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||kh.getNormalMatrix(e),r=this.coplanarPoint(la).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const yi=new _s,Hh=new nt(.5,.5),Vs=new z;class Ic{constructor(e=new Bi,t=new Bi,i=new Bi,r=new Bi,s=new Bi,o=new Bi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Qn,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],A=s[4],f=s[5],d=s[6],g=s[7],m=s[8],p=s[9],h=s[10],u=s[11],v=s[12],I=s[13],E=s[14],S=s[15];if(r[0].setComponents(c-o,g-A,u-m,S-v).normalize(),r[1].setComponents(c+o,g+A,u+m,S+v).normalize(),r[2].setComponents(c+a,g+f,u+p,S+I).normalize(),r[3].setComponents(c-a,g-f,u-p,S-I).normalize(),i)r[4].setComponents(l,d,h,E).normalize(),r[5].setComponents(c-l,g-d,u-h,S-E).normalize();else if(r[4].setComponents(c-l,g-d,u-h,S-E).normalize(),t===Qn)r[5].setComponents(c+l,g+d,u+h,S+E).normalize();else if(t===Eo)r[5].setComponents(l,d,h,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(e){yi.center.set(0,0,0);const t=Hh.distanceTo(e.center);return yi.radius=.7071067811865476+t,yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Vs.x=r.normal.x>0?e.max.x:e.min.x,Vs.y=r.normal.y>0?e.max.y:e.min.y,Vs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Vs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Do extends Gt{constructor(e,t,i,r,s,o,a,l,c,A,f,d){super(null,o,a,l,c,A,r,s,f,d),this.isCompressedTexture=!0,this.image={width:t,height:i},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}class zh extends Do{constructor(e,t,i,r,s,o){super(e,t,i,s,o),this.isCompressedArrayTexture=!0,this.image.depth=r,this.wrapR=Pn,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vh extends Do{constructor(e,t,i){super(void 0,e[0].width,e[0].height,t,i,Hi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}}class Sc extends Gt{constructor(e,t,i=mi,r,s,o,a=nn,l=nn,c,A=ss,f=1){if(A!==ss&&A!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,r,s,o,a,l,A,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class DA extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class yc extends pn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const A=[],f=[],d=[],g=[];let m=0;const p=[],h=i/2;let u=0;v(),o===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(A),this.setAttribute("position",new Ut(f,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(g,2));function v(){const E=new z,S=new z;let y=0;const b=(t-e)/i;for(let w=0;w<=s;w++){const _=[],x=w/s,T=x*(t-e)+e;for(let R=0;R<=r;R++){const P=R/r,L=P*l+a,H=Math.sin(L),F=Math.cos(L);S.x=T*H,S.y=-x*i+h,S.z=T*F,f.push(S.x,S.y,S.z),E.set(H,b,F).normalize(),d.push(E.x,E.y,E.z),g.push(P,1-x),_.push(m++)}p.push(_)}for(let w=0;w<r;w++)for(let _=0;_<s;_++){const x=p[_][w],T=p[_+1][w],R=p[_+1][w+1],P=p[_][w+1];(e>0||_!==0)&&(A.push(x,T,P),y+=3),(t>0||_!==s-1)&&(A.push(T,R,P),y+=3)}c.addGroup(u,y,0),u+=y}function I(E){const S=m,y=new nt,b=new z;let w=0;const _=E===!0?e:t,x=E===!0?1:-1;for(let R=1;R<=r;R++)f.push(0,h*x,0),d.push(0,x,0),g.push(.5,.5),m++;const T=m;for(let R=0;R<=r;R++){const L=R/r*l+a,H=Math.cos(L),F=Math.sin(L);b.x=_*F,b.y=h*x,b.z=_*H,f.push(b.x,b.y,b.z),d.push(0,x,0),y.x=H*.5+.5,y.y=F*.5*x+.5,g.push(y.x,y.y),m++}for(let R=0;R<r;R++){const P=S+R,L=T+R;E===!0?A.push(L,L+1,P):A.push(L+1,L,P),w+=3}c.addGroup(u,w,E===!0?1:2),u+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class vs extends pn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,A=l+1,f=e/a,d=t/l,g=[],m=[],p=[],h=[];for(let u=0;u<A;u++){const v=u*d-o;for(let I=0;I<c;I++){const E=I*f-s;m.push(E,-v,0),p.push(0,0,1),h.push(I/a),h.push(1-u/l)}}for(let u=0;u<l;u++)for(let v=0;v<a;v++){const I=v+c*u,E=v+c*(u+1),S=v+1+c*(u+1),y=v+1+c*u;g.push(I,E,y),g.push(E,S,y)}this.setIndex(g),this.setAttribute("position",new Ut(m,3)),this.setAttribute("normal",new Ut(p,3)),this.setAttribute("uv",new Ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vs(e.width,e.height,e.widthSegments,e.heightSegments)}}class Mc extends pn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const A=[],f=new z,d=new z,g=[],m=[],p=[],h=[];for(let u=0;u<=i;u++){const v=[],I=u/i;let E=0;u===0&&o===0?E=.5/t:u===i&&l===Math.PI&&(E=-.5/t);for(let S=0;S<=t;S++){const y=S/t;f.x=-e*Math.cos(r+y*s)*Math.sin(o+I*a),f.y=e*Math.cos(o+I*a),f.z=e*Math.sin(r+y*s)*Math.sin(o+I*a),m.push(f.x,f.y,f.z),d.copy(f).normalize(),p.push(d.x,d.y,d.z),h.push(y+E,1-I),v.push(c++)}A.push(v)}for(let u=0;u<i;u++)for(let v=0;v<t;v++){const I=A[u][v+1],E=A[u][v],S=A[u+1][v],y=A[u+1][v+1];(u!==0||o>0)&&g.push(I,E,y),(u!==i-1||l<Math.PI)&&g.push(E,S,y)}this.setIndex(g),this.setAttribute("position",new Ut(m,3)),this.setAttribute("normal",new Ut(p,3)),this.setAttribute("uv",new Ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class LA extends xs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_A,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wh extends xs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class qh extends xs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const gl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Xh{constructor(e,t,i){const r=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(A){a++,s===!1&&r.onStart!==void 0&&r.onStart(A,o,a),s=!0},this.itemEnd=function(A){o++,r.onProgress!==void 0&&r.onProgress(A,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(A){r.onError!==void 0&&r.onError(A)},this.resolveURL=function(A){return l?l(A):A},this.setURLModifier=function(A){return l=A,this},this.addHandler=function(A,f){return c.push(A,f),this},this.removeHandler=function(A){const f=c.indexOf(A);return f!==-1&&c.splice(f,2),this},this.getHandler=function(A){for(let f=0,d=c.length;f<d;f+=2){const g=c[f],m=c[f+1];if(g.global&&(g.lastIndex=0),g.test(A))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Yh=new Xh;class Lo{constructor(e){this.manager=e!==void 0?e:Yh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Lo.DEFAULT_MATERIAL_NAME="__DEFAULT";const qn={};class Kh extends Error{constructor(e,t){super(e),this.response=t}}class $s extends Lo{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=gl.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(qn[e]!==void 0){qn[e].push({onLoad:t,onProgress:i,onError:r});return}qn[e]=[],qn[e].push({onLoad:t,onProgress:i,onError:r});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const A=qn[e],f=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),g=d?parseInt(d):0,m=g!==0;let p=0;const h=new ReadableStream({start(u){v();function v(){f.read().then(({done:I,value:E})=>{if(I)u.close();else{p+=E.byteLength;const S=new ProgressEvent("progress",{lengthComputable:m,loaded:p,total:g});for(let y=0,b=A.length;y<b;y++){const w=A[y];w.onProgress&&w.onProgress(S)}u.enqueue(E),v()}},I=>{u.error(I)})}}});return new Response(h)}else throw new Kh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(A=>new DOMParser().parseFromString(A,a));case"json":return c.json();default:if(a==="")return c.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),d=f&&f[1]?f[1].toLowerCase():void 0,g=new TextDecoder(d);return c.arrayBuffer().then(m=>g.decode(m))}}}).then(c=>{gl.add(`file:${e}`,c);const A=qn[e];delete qn[e];for(let f=0,d=A.length;f<d;f++){const g=A[f];g.onLoad&&g.onLoad(c)}}).catch(c=>{const A=qn[e];if(A===void 0)throw this.manager.itemError(e),c;delete qn[e];for(let f=0,d=A.length;f<d;f++){const g=A[f];g.onError&&g.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Jh extends Lo{constructor(e){super(e)}load(e,t,i,r){const s=this,o=new Ro,a=new $s(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(e,function(l){let c;try{c=s.parse(l)}catch(A){if(r!==void 0)r(A);else{console.error(A);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:Pn,o.wrapT=c.wrapT!==void 0?c.wrapT:Pn,o.magFilter=c.magFilter!==void 0?c.magFilter:yt,o.minFilter=c.minFilter!==void 0?c.minFilter:yt,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=Fn),c.mipmapCount===1&&(o.minFilter=yt),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,t&&t(o,c)},i,r),o}}class UA extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class jh extends UA{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Aa=new pt,ml=new z,El=new z;class Zh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=Ze,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ic,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;ml.setFromMatrixPosition(e.matrixWorld),t.position.copy(ml),El.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(El),t.updateMatrixWorld(),Aa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Aa,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Aa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class wc extends TA{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,A=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=A*this.view.offsetY,l=a-A*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class $h extends Zh{constructor(){super(new wc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ed extends UA{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new $h}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class td extends pn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class nd extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function _l(n,e,t,i){const r=id(i);switch(t){case EA:return n*e;case Ai:return n*e/r.components*r.byteLength;case mc:return n*e/r.components*r.byteLength;case Pi:return n*e*2/r.components*r.byteLength;case Ec:return n*e*2/r.components*r.byteLength;case rs:return n*e*3/r.components*r.byteLength;case Dt:return n*e*4/r.components*r.byteLength;case _c:return n*e*4/r.components*r.byteLength;case hr:case Oi:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case dr:case Xr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ga:case as:return Math.max(n,16)*Math.max(e,8)/4;case lo:case _r:return Math.max(n,8)*Math.max(e,8)/2;case Ao:case cs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ls:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gi:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ka:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ha:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case za:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case pr:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Va:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case qa:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Xa:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ja:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ja:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Za:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case xr:case $a:case fo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case uo:case ho:return Math.ceil(n/4)*Math.ceil(e/4)*8;case po:case go:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function id(n){switch(n){case Ze:case gA:return{byteLength:1,components:1};case ns:case mA:case Nt:return{byteLength:2,components:1};case pc:case gc:return{byteLength:2,components:4};case mi:case dc:case Rt:return{byteLength:4,components:1};case bo:case To:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hc);function PA(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function rd(n){const e=new WeakMap;function t(a,l){const c=a.array,A=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,A),a.onUploadCallback();let g;if(c instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=n.SHORT;else if(c instanceof Uint32Array)g=n.UNSIGNED_INT;else if(c instanceof Int32Array)g=n.INT;else if(c instanceof Int8Array)g=n.BYTE;else if(c instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const A=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,A);else{f.sort((g,m)=>g.start-m.start);let d=0;for(let g=1;g<f.length;g++){const m=f[d],p=f[g];p.start<=m.start+m.count+1?m.count=Math.max(m.count,p.start+p.count-m.start):(++d,f[d]=p)}f.length=d+1;for(let g=0,m=f.length;g<m;g++){const p=f[g];n.bufferSubData(c,p.start*A.BYTES_PER_ELEMENT,A,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const A=e.get(a);(!A||A.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var sd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,od=`#ifdef USE_ALPHAHASH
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
#endif`,ad=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ld=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ad=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fd=`#ifdef USE_AOMAP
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
#endif`,ud=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hd=`#ifdef USE_BATCHING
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
#endif`,dd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,md=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ed=`#ifdef USE_IRIDESCENCE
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
#endif`,_d=`#ifdef USE_BUMPMAP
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
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Md=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bd=`#define PI 3.141592653589793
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
} // validated`,bd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Td=`vec3 transformedNormal = objectNormal;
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
#endif`,Rd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ld=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ud=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qd=`#ifdef USE_ENVMAP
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
#endif`,Nd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Od=`#ifdef USE_ENVMAP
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
#endif`,Gd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qd=`#ifdef USE_GRADIENTMAP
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
}`,Xd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jd=`uniform bool receiveShadow;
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
#endif`,jd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,np=`PhysicalMaterial material;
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
#endif`,ip=`struct PhysicalMaterial {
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
}`,rp=`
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,op=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dp=`#if defined( USE_POINTS_UV )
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
#endif`,pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ep=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xp=`#ifdef USE_MORPHTARGETS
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
#endif`,vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wp=`#ifdef USE_NORMALMAP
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
#endif`,Bp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Np=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Op=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zp=`float getShadowMask() {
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
}`,Vp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wp=`#ifdef USE_SKINNING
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
#endif`,qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,Yp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zp=`#ifdef USE_TRANSMISSION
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
#endif`,$p=`#ifdef USE_TRANSMISSION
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sg=`uniform sampler2D t2D;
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`#include <common>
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
}`,fg=`#if DEPTH_PACKING == 3200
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
}`,ug=`#define DISTANCE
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
}`,hg=`#define DISTANCE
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`uniform float scale;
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
}`,mg=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,_g=`uniform vec3 diffuse;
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
}`,xg=`#define LAMBERT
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
}`,vg=`#define LAMBERT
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
}`,Cg=`#define MATCAP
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
}`,Ig=`#define MATCAP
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
}`,Sg=`#define NORMAL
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
}`,yg=`#define NORMAL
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
}`,Mg=`#define PHONG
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
}`,wg=`#define PHONG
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
}`,Bg=`#define STANDARD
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
}`,bg=`#define STANDARD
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
}`,Tg=`#define TOON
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
}`,Rg=`#define TOON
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
}`,Dg=`uniform float size;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Ug=`#include <common>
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
}`,Pg=`uniform vec3 color;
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
}`,Fg=`uniform float rotation;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:sd,alphahash_pars_fragment:od,alphamap_fragment:ad,alphamap_pars_fragment:cd,alphatest_fragment:ld,alphatest_pars_fragment:Ad,aomap_fragment:fd,aomap_pars_fragment:ud,batching_pars_vertex:hd,batching_vertex:dd,begin_vertex:pd,beginnormal_vertex:gd,bsdfs:md,iridescence_fragment:Ed,bumpmap_pars_fragment:_d,clipping_planes_fragment:xd,clipping_planes_pars_fragment:vd,clipping_planes_pars_vertex:Cd,clipping_planes_vertex:Id,color_fragment:Sd,color_pars_fragment:yd,color_pars_vertex:Md,color_vertex:wd,common:Bd,cube_uv_reflection_fragment:bd,defaultnormal_vertex:Td,displacementmap_pars_vertex:Rd,displacementmap_vertex:Dd,emissivemap_fragment:Ld,emissivemap_pars_fragment:Ud,colorspace_fragment:Pd,colorspace_pars_fragment:Fd,envmap_fragment:Qd,envmap_common_pars_fragment:Nd,envmap_pars_fragment:Od,envmap_pars_vertex:Gd,envmap_physical_pars_fragment:jd,envmap_vertex:kd,fog_vertex:Hd,fog_pars_vertex:zd,fog_fragment:Vd,fog_pars_fragment:Wd,gradientmap_pars_fragment:qd,lightmap_pars_fragment:Xd,lights_lambert_fragment:Yd,lights_lambert_pars_fragment:Kd,lights_pars_begin:Jd,lights_toon_fragment:Zd,lights_toon_pars_fragment:$d,lights_phong_fragment:ep,lights_phong_pars_fragment:tp,lights_physical_fragment:np,lights_physical_pars_fragment:ip,lights_fragment_begin:rp,lights_fragment_maps:sp,lights_fragment_end:op,logdepthbuf_fragment:ap,logdepthbuf_pars_fragment:cp,logdepthbuf_pars_vertex:lp,logdepthbuf_vertex:Ap,map_fragment:fp,map_pars_fragment:up,map_particle_fragment:hp,map_particle_pars_fragment:dp,metalnessmap_fragment:pp,metalnessmap_pars_fragment:gp,morphinstance_vertex:mp,morphcolor_vertex:Ep,morphnormal_vertex:_p,morphtarget_pars_vertex:xp,morphtarget_vertex:vp,normal_fragment_begin:Cp,normal_fragment_maps:Ip,normal_pars_fragment:Sp,normal_pars_vertex:yp,normal_vertex:Mp,normalmap_pars_fragment:wp,clearcoat_normal_fragment_begin:Bp,clearcoat_normal_fragment_maps:bp,clearcoat_pars_fragment:Tp,iridescence_pars_fragment:Rp,opaque_fragment:Dp,packing:Lp,premultiplied_alpha_fragment:Up,project_vertex:Pp,dithering_fragment:Fp,dithering_pars_fragment:Qp,roughnessmap_fragment:Np,roughnessmap_pars_fragment:Op,shadowmap_pars_fragment:Gp,shadowmap_pars_vertex:kp,shadowmap_vertex:Hp,shadowmask_pars_fragment:zp,skinbase_vertex:Vp,skinning_pars_vertex:Wp,skinning_vertex:qp,skinnormal_vertex:Xp,specularmap_fragment:Yp,specularmap_pars_fragment:Kp,tonemapping_fragment:Jp,tonemapping_pars_fragment:jp,transmission_fragment:Zp,transmission_pars_fragment:$p,uv_pars_fragment:eg,uv_pars_vertex:tg,uv_vertex:ng,worldpos_vertex:ig,background_vert:rg,background_frag:sg,backgroundCube_vert:og,backgroundCube_frag:ag,cube_vert:cg,cube_frag:lg,depth_vert:Ag,depth_frag:fg,distanceRGBA_vert:ug,distanceRGBA_frag:hg,equirect_vert:dg,equirect_frag:pg,linedashed_vert:gg,linedashed_frag:mg,meshbasic_vert:Eg,meshbasic_frag:_g,meshlambert_vert:xg,meshlambert_frag:vg,meshmatcap_vert:Cg,meshmatcap_frag:Ig,meshnormal_vert:Sg,meshnormal_frag:yg,meshphong_vert:Mg,meshphong_frag:wg,meshphysical_vert:Bg,meshphysical_frag:bg,meshtoon_vert:Tg,meshtoon_frag:Rg,points_vert:Dg,points_frag:Lg,shadow_vert:Ug,shadow_frag:Pg,sprite_vert:Fg,sprite_frag:Qg},de={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Ln={basic:{uniforms:jt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:jt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new tt(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:jt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:jt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:jt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new tt(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:jt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:jt([de.points,de.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:jt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:jt([de.common,de.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:jt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:jt([de.sprite,de.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:jt([de.common,de.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:jt([de.lights,de.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Ln.physical={uniforms:jt([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const Ws={r:0,b:0,g:0},Mi=new Nn,Ng=new pt;function Og(n,e,t,i,r,s,o){const a=new tt(0);let l=s===!0?0:1,c,A,f=null,d=0,g=null;function m(I){let E=I.isScene===!0?I.background:null;return E&&E.isTexture&&(E=(I.backgroundBlurriness>0?t:e).get(E)),E}function p(I){let E=!1;const S=m(I);S===null?u(a,l):S&&S.isColor&&(u(S,1),E=!0);const y=n.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function h(I,E){const S=m(E);S&&(S.isCubeTexture||S.mapping===Bo)?(A===void 0&&(A=new Ot(new yr(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:vr(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),A.geometry.deleteAttribute("uv"),A.onBeforeRender=function(y,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(A.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(A)),Mi.copy(E.backgroundRotation),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),A.material.uniforms.envMap.value=S,A.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,A.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,A.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,A.material.uniforms.backgroundRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(Mi)),A.material.toneMapped=it.getTransfer(S.colorSpace)!==lt,(f!==S||d!==S.version||g!==n.toneMapping)&&(A.material.needsUpdate=!0,f=S,d=S.version,g=n.toneMapping),A.layers.enableAll(),I.unshift(A,A.geometry,A.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Ot(new vs(2,2),new dn({name:"BackgroundMaterial",uniforms:vr(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=it.getTransfer(S.colorSpace)!==lt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||d!==S.version||g!==n.toneMapping)&&(c.material.needsUpdate=!0,f=S,d=S.version,g=n.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null))}function u(I,E){I.getRGB(Ws,bA(n)),i.buffers.color.setClear(Ws.r,Ws.g,Ws.b,E,o)}function v(){A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(I,E=1){a.set(I),l=E,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(I){l=I,u(a,l)},render:p,addToRenderList:h,dispose:v}}function Gg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(x,T,R,P,L){let H=!1;const F=f(P,R,T);s!==F&&(s=F,c(s.object)),H=g(x,P,R,L),H&&m(x,P,R,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,E(x,T,R,P),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function A(x){return n.deleteVertexArray(x)}function f(x,T,R){const P=R.wireframe===!0;let L=i[x.id];L===void 0&&(L={},i[x.id]=L);let H=L[T.id];H===void 0&&(H={},L[T.id]=H);let F=H[P];return F===void 0&&(F=d(l()),H[P]=F),F}function d(x){const T=[],R=[],P=[];for(let L=0;L<t;L++)T[L]=0,R[L]=0,P[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:R,attributeDivisors:P,object:x,attributes:{},index:null}}function g(x,T,R,P){const L=s.attributes,H=T.attributes;let F=0;const j=R.getAttributes();for(const U in j)if(j[U].location>=0){const V=L[U];let q=H[U];if(q===void 0&&(U==="instanceMatrix"&&x.instanceMatrix&&(q=x.instanceMatrix),U==="instanceColor"&&x.instanceColor&&(q=x.instanceColor)),V===void 0||V.attribute!==q||q&&V.data!==q.data)return!0;F++}return s.attributesNum!==F||s.index!==P}function m(x,T,R,P){const L={},H=T.attributes;let F=0;const j=R.getAttributes();for(const U in j)if(j[U].location>=0){let V=H[U];V===void 0&&(U==="instanceMatrix"&&x.instanceMatrix&&(V=x.instanceMatrix),U==="instanceColor"&&x.instanceColor&&(V=x.instanceColor));const q={};q.attribute=V,V&&V.data&&(q.data=V.data),L[U]=q,F++}s.attributes=L,s.attributesNum=F,s.index=P}function p(){const x=s.newAttributes;for(let T=0,R=x.length;T<R;T++)x[T]=0}function h(x){u(x,0)}function u(x,T){const R=s.newAttributes,P=s.enabledAttributes,L=s.attributeDivisors;R[x]=1,P[x]===0&&(n.enableVertexAttribArray(x),P[x]=1),L[x]!==T&&(n.vertexAttribDivisor(x,T),L[x]=T)}function v(){const x=s.newAttributes,T=s.enabledAttributes;for(let R=0,P=T.length;R<P;R++)T[R]!==x[R]&&(n.disableVertexAttribArray(R),T[R]=0)}function I(x,T,R,P,L,H,F){F===!0?n.vertexAttribIPointer(x,T,R,L,H):n.vertexAttribPointer(x,T,R,P,L,H)}function E(x,T,R,P){p();const L=P.attributes,H=R.getAttributes(),F=T.defaultAttributeValues;for(const j in H){const U=H[j];if(U.location>=0){let Q=L[j];if(Q===void 0&&(j==="instanceMatrix"&&x.instanceMatrix&&(Q=x.instanceMatrix),j==="instanceColor"&&x.instanceColor&&(Q=x.instanceColor)),Q!==void 0){const V=Q.normalized,q=Q.itemSize,$=e.get(Q);if($===void 0)continue;const ue=$.buffer,Re=$.type,Oe=$.bytesPerElement,Z=Re===n.INT||Re===n.UNSIGNED_INT||Q.gpuType===dc;if(Q.isInterleavedBufferAttribute){const ee=Q.data,Ae=ee.stride,Ce=Q.offset;if(ee.isInstancedInterleavedBuffer){for(let he=0;he<U.locationSize;he++)u(U.location+he,ee.meshPerAttribute);x.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let he=0;he<U.locationSize;he++)h(U.location+he);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let he=0;he<U.locationSize;he++)I(U.location+he,q/U.locationSize,Re,V,Ae*Oe,(Ce+q/U.locationSize*he)*Oe,Z)}else{if(Q.isInstancedBufferAttribute){for(let ee=0;ee<U.locationSize;ee++)u(U.location+ee,Q.meshPerAttribute);x.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ee=0;ee<U.locationSize;ee++)h(U.location+ee);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let ee=0;ee<U.locationSize;ee++)I(U.location+ee,q/U.locationSize,Re,V,q*Oe,q/U.locationSize*ee*Oe,Z)}}else if(F!==void 0){const V=F[j];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(U.location,V);break;case 3:n.vertexAttrib3fv(U.location,V);break;case 4:n.vertexAttrib4fv(U.location,V);break;default:n.vertexAttrib1fv(U.location,V)}}}}v()}function S(){w();for(const x in i){const T=i[x];for(const R in T){const P=T[R];for(const L in P)A(P[L].object),delete P[L];delete T[R]}delete i[x]}}function y(x){if(i[x.id]===void 0)return;const T=i[x.id];for(const R in T){const P=T[R];for(const L in P)A(P[L].object),delete P[L];delete T[R]}delete i[x.id]}function b(x){for(const T in i){const R=i[T];if(R[x.id]===void 0)continue;const P=R[x.id];for(const L in P)A(P[L].object),delete P[L];delete R[x.id]}}function w(){_(),o=!0,s!==r&&(s=r,c(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:w,resetDefaultState:_,dispose:S,releaseStatesOfGeometry:y,releaseStatesOfProgram:b,initAttributes:p,enableAttribute:h,disableUnusedAttributes:v}}function kg(n,e,t){let i;function r(c){i=c}function s(c,A){n.drawArrays(i,c,A),t.update(A,i,1)}function o(c,A,f){f!==0&&(n.drawArraysInstanced(i,c,A,f),t.update(A,i,f))}function a(c,A,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,A,0,f);let g=0;for(let m=0;m<f;m++)g+=A[m];t.update(g,i,1)}function l(c,A,f,d){if(f===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<c.length;m++)o(c[m],A[m],d[m]);else{g.multiDrawArraysInstancedWEBGL(i,c,0,A,0,d,0,f);let m=0;for(let p=0;p<f;p++)m+=A[p]*d[p];t.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Hg(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(b){return!(b!==Dt&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const w=b===Nt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Ze&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Rt&&!w)}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const A=l(c);A!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",A,"instead."),c=A);const f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),h=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,y=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:m,maxTextureSize:p,maxCubemapSize:h,maxAttributes:u,maxVertexUniforms:v,maxVaryings:I,maxFragmentUniforms:E,vertexTextures:S,maxSamples:y}}function zg(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Bi,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const g=f.length!==0||d||i!==0||r;return r=d,i=f.length,g},this.beginShadows=function(){s=!0,A(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=A(f,d,0)},this.setState=function(f,d,g){const m=f.clippingPlanes,p=f.clipIntersection,h=f.clipShadows,u=n.get(f);if(!r||m===null||m.length===0||s&&!h)s?A(null):c();else{const v=s?0:i,I=v*4;let E=u.clippingState||null;l.value=E,E=A(m,d,I,g);for(let S=0;S!==I;++S)E[S]=t[S];u.clippingState=E,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function A(f,d,g,m){const p=f!==null?f.length:0;let h=null;if(p!==0){if(h=l.value,m!==!0||h===null){const u=g+p*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(h===null||h.length<u)&&(h=new Float32Array(u));for(let I=0,E=g;I!==p;++I,E+=4)o.copy(f[I]).applyMatrix4(v,a),o.normal.toArray(h,E),h[E+3]=o.constant}l.value=h,l.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,h}}function Vg(n){let e=new WeakMap;function t(o,a){return a===co?o.mapping=Hi:a===Qa&&(o.mapping=Er),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===co||a===Qa)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Fh(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Ar=4,xl=[.125,.215,.35,.446,.526,.582],Li=20,fa=new wc,vl=new tt;let ua=null,ha=0,da=0,pa=!1;const bi=(1+Math.sqrt(5))/2,or=1/bi,Cl=[new z(-bi,or,0),new z(bi,or,0),new z(-or,0,bi),new z(or,0,bi),new z(0,bi,-or),new z(0,bi,or),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Wg=new z;class tc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=Wg}=s;ua=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),da=this._renderer.getActiveMipmapLevel(),pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ua,ha,da),this._renderer.xr.enabled=pa,e.scissorTest=!1,qs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hi||e.mapping===Er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ua=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),da=this._renderer.getActiveMipmapLevel(),pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:yt,minFilter:yt,generateMipmaps:!1,type:Nt,format:Dt,colorSpace:ti,depthBuffer:!1},r=Il(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Il(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qg(s)),this._blurMaterial=Xg(s,e,t)}return r}_compileMaterial(e){const t=new Ot(this._lodPlanes[0],e);this._renderer.compile(t,fa)}_sceneToCubeUV(e,t,i,r,s){const l=new _n(90,1,t,i),c=[1,-1,1,1,1,1],A=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,g=f.toneMapping;f.getClearColor(vl),f.toneMapping=hi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const p=new Cc({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),h=new Ot(new yr,p);let u=!1;const v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,u=!0):(p.color.copy(vl),u=!0);for(let I=0;I<6;I++){const E=I%3;E===0?(l.up.set(0,c[I],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+A[I],s.y,s.z)):E===1?(l.up.set(0,0,c[I]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+A[I],s.z)):(l.up.set(0,c[I],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+A[I]));const S=this._cubeSize;qs(r,E*S,I>2?S:0,S,S),f.setRenderTarget(r),u&&f.render(h,l),f.render(e,l)}h.geometry.dispose(),h.material.dispose(),f.toneMapping=g,f.autoClear=d,e.background=v}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Hi||e.mapping===Er;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=yl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sl());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ot(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;qs(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,fa)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Cl[(r-s-1)%Cl.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const A=3,f=new Ot(this._lodPlanes[r],c),d=c.uniforms,g=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*g):2*Math.PI/(2*Li-1),p=s/m,h=isFinite(s)?1+Math.floor(A*p):Li;h>Li&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${Li}`);const u=[];let v=0;for(let b=0;b<Li;++b){const w=b/p,_=Math.exp(-w*w/2);u.push(_),b===0?v+=_:b<h&&(v+=2*_)}for(let b=0;b<u.length;b++)u[b]=u[b]/v;d.envMap.value=e.texture,d.samples.value=h,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:I}=this;d.dTheta.value=m,d.mipInt.value=I-i;const E=this._sizeLods[r],S=3*E*(r>I-Ar?r-I+Ar:0),y=4*(this._cubeSize-E);qs(t,S,y,3*E,2*E),l.setRenderTarget(t),l.render(f,fa)}}function qg(n){const e=[],t=[],i=[];let r=n;const s=n-Ar+1+xl.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-Ar?l=xl[o-n+Ar-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),A=-c,f=1+c,d=[A,A,f,A,f,f,A,A,f,f,A,f],g=6,m=6,p=3,h=2,u=1,v=new Float32Array(p*m*g),I=new Float32Array(h*m*g),E=new Float32Array(u*m*g);for(let y=0;y<g;y++){const b=y%3*2/3-1,w=y>2?0:-1,_=[b,w,0,b+2/3,w,0,b+2/3,w+1,0,b,w,0,b+2/3,w+1,0,b,w+1,0];v.set(_,p*m*y),I.set(d,h*m*y);const x=[y,y,y,y,y,y];E.set(x,u*m*y)}const S=new pn;S.setAttribute("position",new Qt(v,p)),S.setAttribute("uv",new Qt(I,h)),S.setAttribute("faceIndex",new Qt(E,u)),e.push(S),r>Ar&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Il(n,e,t){const i=new ni(n,e,t);return i.texture.mapping=Bo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qs(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Xg(n,e,t){const i=new Float32Array(Li),r=new z(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Bc(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Sl(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bc(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function yl(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Bc(){return`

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
	`}function Yg(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===co||l===Qa,A=l===Hi||l===Er;if(c||A){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new tc(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const g=a.image;return c&&g&&g.height>0||A&&g&&r(g)?(t===null&&(t=new tc(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let A=0;A<c;A++)a[A]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Kg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&fs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Jg(n,e,t,i){const r={},s=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete r[d.id];const g=s.get(d);g&&(e.remove(g),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const g in d)e.update(d[g],n.ARRAY_BUFFER)}function c(f){const d=[],g=f.index,m=f.attributes.position;let p=0;if(g!==null){const v=g.array;p=g.version;for(let I=0,E=v.length;I<E;I+=3){const S=v[I+0],y=v[I+1],b=v[I+2];d.push(S,y,y,b,b,S)}}else if(m!==void 0){const v=m.array;p=m.version;for(let I=0,E=v.length/3-1;I<E;I+=3){const S=I+0,y=I+1,b=I+2;d.push(S,y,y,b,b,S)}}else return;const h=new(CA(d)?BA:wA)(d,1);h.version=p;const u=s.get(f);u&&e.remove(u),s.set(f,h)}function A(f){const d=s.get(f);if(d){const g=f.index;g!==null&&d.version<g.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:A}}function jg(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,g){n.drawElements(i,g,s,d*o),t.update(g,i,1)}function c(d,g,m){m!==0&&(n.drawElementsInstanced(i,g,s,d*o,m),t.update(g,i,m))}function A(d,g,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,s,d,0,m);let h=0;for(let u=0;u<m;u++)h+=g[u];t.update(h,i,1)}function f(d,g,m,p){if(m===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let u=0;u<d.length;u++)c(d[u]/o,g[u],p[u]);else{h.multiDrawElementsInstancedWEBGL(i,g,0,s,d,0,p,0,m);let u=0;for(let v=0;v<m;v++)u+=g[v]*p[v];t.update(u,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=A,this.renderMultiDrawInstances=f}function Zg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function $g(n,e,t){const i=new WeakMap,r=new dt;function s(o,a,l){const c=o.morphTargetInfluences,A=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=A!==void 0?A.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let _=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let I=0;g===!0&&(I=1),m===!0&&(I=2),p===!0&&(I=3);let E=a.attributes.position.count*I,S=1;E>e.maxTextureSize&&(S=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const y=new Float32Array(E*S*4*f),b=new IA(y,E,S,f);b.type=Rt,b.needsUpdate=!0;const w=I*4;for(let x=0;x<f;x++){const T=h[x],R=u[x],P=v[x],L=E*S*4*x;for(let H=0;H<T.count;H++){const F=H*w;g===!0&&(r.fromBufferAttribute(T,H),y[L+F+0]=r.x,y[L+F+1]=r.y,y[L+F+2]=r.z,y[L+F+3]=0),m===!0&&(r.fromBufferAttribute(R,H),y[L+F+4]=r.x,y[L+F+5]=r.y,y[L+F+6]=r.z,y[L+F+7]=0),p===!0&&(r.fromBufferAttribute(P,H),y[L+F+8]=r.x,y[L+F+9]=r.y,y[L+F+10]=r.z,y[L+F+11]=P.itemSize===4?r.w:1)}}d={count:f,texture:b,size:new nt(E,S)},i.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const m=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function e0(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,A=l.geometry,f=e.get(l,A);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const FA=new Gt,Ml=new Sc(1,1),QA=new IA,NA=new SA,OA=new RA,wl=[],Bl=[],bl=new Float32Array(16),Tl=new Float32Array(9),Rl=new Float32Array(4);function Mr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=wl[r];if(s===void 0&&(s=new Float32Array(r),wl[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function wt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Uo(n,e){let t=Bl[e];t===void 0&&(t=new Int32Array(e),Bl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function t0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function n0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2fv(this.addr,e),Bt(t,e)}}function i0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;n.uniform3fv(this.addr,e),Bt(t,e)}}function r0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4fv(this.addr,e),Bt(t,e)}}function s0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(wt(t,i))return;Rl.set(i),n.uniformMatrix2fv(this.addr,!1,Rl),Bt(t,i)}}function o0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(wt(t,i))return;Tl.set(i),n.uniformMatrix3fv(this.addr,!1,Tl),Bt(t,i)}}function a0(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(wt(t,i))return;bl.set(i),n.uniformMatrix4fv(this.addr,!1,bl),Bt(t,i)}}function c0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function l0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2iv(this.addr,e),Bt(t,e)}}function A0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;n.uniform3iv(this.addr,e),Bt(t,e)}}function f0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4iv(this.addr,e),Bt(t,e)}}function u0(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function h0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2uiv(this.addr,e),Bt(t,e)}}function d0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;n.uniform3uiv(this.addr,e),Bt(t,e)}}function p0(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4uiv(this.addr,e),Bt(t,e)}}function g0(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Ml.compareFunction=xA,s=Ml):s=FA,t.setTexture2D(e||s,r)}function m0(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||NA,r)}function E0(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||OA,r)}function _0(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||QA,r)}function x0(n){switch(n){case 5126:return t0;case 35664:return n0;case 35665:return i0;case 35666:return r0;case 35674:return s0;case 35675:return o0;case 35676:return a0;case 5124:case 35670:return c0;case 35667:case 35671:return l0;case 35668:case 35672:return A0;case 35669:case 35673:return f0;case 5125:return u0;case 36294:return h0;case 36295:return d0;case 36296:return p0;case 35678:case 36198:case 36298:case 36306:case 35682:return g0;case 35679:case 36299:case 36307:return m0;case 35680:case 36300:case 36308:case 36293:return E0;case 36289:case 36303:case 36311:case 36292:return _0}}function v0(n,e){n.uniform1fv(this.addr,e)}function C0(n,e){const t=Mr(e,this.size,2);n.uniform2fv(this.addr,t)}function I0(n,e){const t=Mr(e,this.size,3);n.uniform3fv(this.addr,t)}function S0(n,e){const t=Mr(e,this.size,4);n.uniform4fv(this.addr,t)}function y0(n,e){const t=Mr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function M0(n,e){const t=Mr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function w0(n,e){const t=Mr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function B0(n,e){n.uniform1iv(this.addr,e)}function b0(n,e){n.uniform2iv(this.addr,e)}function T0(n,e){n.uniform3iv(this.addr,e)}function R0(n,e){n.uniform4iv(this.addr,e)}function D0(n,e){n.uniform1uiv(this.addr,e)}function L0(n,e){n.uniform2uiv(this.addr,e)}function U0(n,e){n.uniform3uiv(this.addr,e)}function P0(n,e){n.uniform4uiv(this.addr,e)}function F0(n,e,t){const i=this.cache,r=e.length,s=Uo(t,r);wt(i,s)||(n.uniform1iv(this.addr,s),Bt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||FA,s[o])}function Q0(n,e,t){const i=this.cache,r=e.length,s=Uo(t,r);wt(i,s)||(n.uniform1iv(this.addr,s),Bt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||NA,s[o])}function N0(n,e,t){const i=this.cache,r=e.length,s=Uo(t,r);wt(i,s)||(n.uniform1iv(this.addr,s),Bt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||OA,s[o])}function O0(n,e,t){const i=this.cache,r=e.length,s=Uo(t,r);wt(i,s)||(n.uniform1iv(this.addr,s),Bt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||QA,s[o])}function G0(n){switch(n){case 5126:return v0;case 35664:return C0;case 35665:return I0;case 35666:return S0;case 35674:return y0;case 35675:return M0;case 35676:return w0;case 5124:case 35670:return B0;case 35667:case 35671:return b0;case 35668:case 35672:return T0;case 35669:case 35673:return R0;case 5125:return D0;case 36294:return L0;case 36295:return U0;case 36296:return P0;case 35678:case 36198:case 36298:case 36306:case 35682:return F0;case 35679:case 36299:case 36307:return Q0;case 35680:case 36300:case 36308:case 36293:return N0;case 36289:case 36303:case 36311:case 36292:return O0}}class k0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=x0(t.type)}}class H0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=G0(t.type)}}class z0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const ga=/(\w+)(\])?(\[|\.)?/g;function Dl(n,e){n.seq.push(e),n.map[e.id]=e}function V0(n,e,t){const i=n.name,r=i.length;for(ga.lastIndex=0;;){const s=ga.exec(i),o=ga.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Dl(t,c===void 0?new k0(a,n,e):new H0(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new z0(a),Dl(t,f)),t=f}}}class eo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);V0(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Ll(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const W0=37297;let q0=0;function X0(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Ul=new Ke;function Y0(n){it._getMatrix(Ul,it.workingColorSpace,n);const e=`mat3( ${Ul.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case mo:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Pl(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+X0(n.getShaderSource(e),a)}else return s}function K0(n,e){const t=Y0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function J0(n,e){let t;switch(e){case Ru:t="Linear";break;case Du:t="Reinhard";break;case Lu:t="Cineon";break;case hA:t="ACESFilmic";break;case Pu:t="AgX";break;case Fu:t="Neutral";break;case Uu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Xs=new z;function j0(){it.getLuminanceCoefficients(Xs);const n=Xs.x.toFixed(4),e=Xs.y.toFixed(4),t=Xs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function $0(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function em(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Or(n){return n!==""}function Fl(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ql(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const tm=/^[ \t]*#include +<([\w\d./]+)>/gm;function nc(n){return n.replace(tm,im)}const nm=new Map;function im(n,e){let t=je[e];if(t===void 0){const i=nm.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return nc(t)}const rm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nl(n){return n.replace(rm,sm)}function sm(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ol(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function om(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===AA?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===fA?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Xn&&(e="SHADOWMAP_TYPE_VSM"),e}function am(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Hi:case Er:e="ENVMAP_TYPE_CUBE";break;case Bo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function cm(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Er:e="ENVMAP_MODE_REFRACTION";break}return e}function lm(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case uA:e="ENVMAP_BLENDING_MULTIPLY";break;case bu:e="ENVMAP_BLENDING_MIX";break;case Tu:e="ENVMAP_BLENDING_ADD";break}return e}function Am(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function fm(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=om(t),c=am(t),A=cm(t),f=lm(t),d=Am(t),g=Z0(t),m=$0(s),p=r.createProgram();let h,u,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Or).join(`
`),h.length>0&&(h+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Or).join(`
`),u.length>0&&(u+=`
`)):(h=[Ol(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+A:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),u=[Ol(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+A:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?je.tonemapping_pars_fragment:"",t.toneMapping!==hi?J0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,K0("linearToOutputTexel",t.outputColorSpace),j0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Or).join(`
`)),o=nc(o),o=Fl(o,t),o=Ql(o,t),a=nc(a),a=Fl(a,t),a=Ql(a,t),o=Nl(o),a=Nl(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,h=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,u=["#define varying in",t.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const I=v+h+o,E=v+u+a,S=Ll(r,r.VERTEX_SHADER,I),y=Ll(r,r.FRAGMENT_SHADER,E);r.attachShader(p,S),r.attachShader(p,y),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function b(T){if(n.debug.checkShaderErrors){const R=r.getProgramInfoLog(p)||"",P=r.getShaderInfoLog(S)||"",L=r.getShaderInfoLog(y)||"",H=R.trim(),F=P.trim(),j=L.trim();let U=!0,Q=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,S,y);else{const V=Pl(r,S,"vertex"),q=Pl(r,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+H+`
`+V+`
`+q)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(F===""||j==="")&&(Q=!1);Q&&(T.diagnostics={runnable:U,programLog:H,vertexShader:{log:F,prefix:h},fragmentShader:{log:j,prefix:u}})}r.deleteShader(S),r.deleteShader(y),w=new eo(r,p),_=em(r,p)}let w;this.getUniforms=function(){return w===void 0&&b(this),w};let _;this.getAttributes=function(){return _===void 0&&b(this),_};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(p,W0)),x},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=q0++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=y,this}let um=0;class hm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new dm(e),t.set(e,i)),i}}class dm{constructor(e){this.id=um++,this.code=e,this.usedTimes=0}}function pm(n,e,t,i,r,s,o){const a=new yA,l=new hm,c=new Set,A=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures;let g=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return c.add(_),_===0?"uv":`uv${_}`}function h(_,x,T,R,P){const L=R.fog,H=P.geometry,F=_.isMeshStandardMaterial?R.environment:null,j=(_.isMeshStandardMaterial?t:e).get(_.envMap||F),U=j&&j.mapping===Bo?j.image.height:null,Q=m[_.type];_.precision!==null&&(g=r.getMaxPrecision(_.precision),g!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",g,"instead."));const V=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,q=V!==void 0?V.length:0;let $=0;H.morphAttributes.position!==void 0&&($=1),H.morphAttributes.normal!==void 0&&($=2),H.morphAttributes.color!==void 0&&($=3);let ue,Re,Oe,Z;if(Q){const ot=Ln[Q];ue=ot.vertexShader,Re=ot.fragmentShader}else ue=_.vertexShader,Re=_.fragmentShader,l.update(_),Oe=l.getVertexShaderID(_),Z=l.getFragmentShaderID(_);const ee=n.getRenderTarget(),Ae=n.state.buffers.depth.getReversed(),Ce=P.isInstancedMesh===!0,he=P.isBatchedMesh===!0,qe=!!_.map,At=!!_.matcap,D=!!j,Fe=!!_.aoMap,Ge=!!_.lightMap,Ue=!!_.bumpMap,ge=!!_.normalMap,st=!!_.displacementMap,Ie=!!_.emissiveMap,Ve=!!_.metalnessMap,W=!!_.roughnessMap,le=_.anisotropy>0,B=_.clearcoat>0,C=_.dispersion>0,O=_.iridescence>0,X=_.sheen>0,te=_.transmission>0,J=le&&!!_.anisotropyMap,_e=B&&!!_.clearcoatMap,ae=B&&!!_.clearcoatNormalMap,xe=B&&!!_.clearcoatRoughnessMap,Me=O&&!!_.iridescenceMap,ie=O&&!!_.iridescenceThicknessMap,Ee=X&&!!_.sheenColorMap,He=X&&!!_.sheenRoughnessMap,be=!!_.specularMap,pe=!!_.specularColorMap,Ye=!!_.specularIntensityMap,N=te&&!!_.transmissionMap,oe=te&&!!_.thicknessMap,fe=!!_.gradientMap,Se=!!_.alphaMap,re=_.alphaTest>0,ne=!!_.alphaHash,Be=!!_.extensions;let We=hi;_.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(We=n.toneMapping);const ht={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:ue,fragmentShader:Re,defines:_.defines,customVertexShaderID:Oe,customFragmentShaderID:Z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:g,batching:he,batchingColor:he&&P._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&P.instanceColor!==null,instancingMorph:Ce&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:ti,alphaToCoverage:!!_.alphaToCoverage,map:qe,matcap:At,envMap:D,envMapMode:D&&j.mapping,envMapCubeUVHeight:U,aoMap:Fe,lightMap:Ge,bumpMap:Ue,normalMap:ge,displacementMap:d&&st,emissiveMap:Ie,normalMapObjectSpace:ge&&_.normalMapType===Ou,normalMapTangentSpace:ge&&_.normalMapType===_A,metalnessMap:Ve,roughnessMap:W,anisotropy:le,anisotropyMap:J,clearcoat:B,clearcoatMap:_e,clearcoatNormalMap:ae,clearcoatRoughnessMap:xe,dispersion:C,iridescence:O,iridescenceMap:Me,iridescenceThicknessMap:ie,sheen:X,sheenColorMap:Ee,sheenRoughnessMap:He,specularMap:be,specularColorMap:pe,specularIntensityMap:Ye,transmission:te,transmissionMap:N,thicknessMap:oe,gradientMap:fe,opaque:_.transparent===!1&&_.blending===ur&&_.alphaToCoverage===!1,alphaMap:Se,alphaTest:re,alphaHash:ne,combine:_.combine,mapUv:qe&&p(_.map.channel),aoMapUv:Fe&&p(_.aoMap.channel),lightMapUv:Ge&&p(_.lightMap.channel),bumpMapUv:Ue&&p(_.bumpMap.channel),normalMapUv:ge&&p(_.normalMap.channel),displacementMapUv:st&&p(_.displacementMap.channel),emissiveMapUv:Ie&&p(_.emissiveMap.channel),metalnessMapUv:Ve&&p(_.metalnessMap.channel),roughnessMapUv:W&&p(_.roughnessMap.channel),anisotropyMapUv:J&&p(_.anisotropyMap.channel),clearcoatMapUv:_e&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:ae&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:He&&p(_.sheenRoughnessMap.channel),specularMapUv:be&&p(_.specularMap.channel),specularColorMapUv:pe&&p(_.specularColorMap.channel),specularIntensityMapUv:Ye&&p(_.specularIntensityMap.channel),transmissionMapUv:N&&p(_.transmissionMap.channel),thicknessMapUv:oe&&p(_.thicknessMap.channel),alphaMapUv:Se&&p(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ge||le),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!H.attributes.uv&&(qe||Se),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ae,skinning:P.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:$,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:We,decodeVideoTexture:qe&&_.map.isVideoTexture===!0&&it.getTransfer(_.map.colorSpace)===lt,decodeVideoTextureEmissive:Ie&&_.emissiveMap.isVideoTexture===!0&&it.getTransfer(_.emissiveMap.colorSpace)===lt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Mn,flipSided:_.side===tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Be&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&_.extensions.multiDraw===!0||he)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht}function u(_){const x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(const T in _.defines)x.push(T),x.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(v(x,_),I(x,_),x.push(n.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function v(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function I(_,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),_.push(a.mask)}function E(_){const x=m[_.type];let T;if(x){const R=Ln[x];T=Dh.clone(R.uniforms)}else T=_.uniforms;return T}function S(_,x){let T;for(let R=0,P=A.length;R<P;R++){const L=A[R];if(L.cacheKey===x){T=L,++T.usedTimes;break}}return T===void 0&&(T=new fm(n,x,_,s),A.push(T)),T}function y(_){if(--_.usedTimes===0){const x=A.indexOf(_);A[x]=A[A.length-1],A.pop(),_.destroy()}}function b(_){l.remove(_)}function w(){l.dispose()}return{getParameters:h,getProgramCacheKey:u,getUniforms:E,acquireProgram:S,releaseProgram:y,releaseShaderCache:b,programs:A,dispose:w}}function gm(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function mm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Gl(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function kl(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,d,g,m,p,h){let u=n[e];return u===void 0?(u={id:f.id,object:f,geometry:d,material:g,groupOrder:m,renderOrder:f.renderOrder,z:p,group:h},n[e]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=g,u.groupOrder=m,u.renderOrder=f.renderOrder,u.z=p,u.group=h),e++,u}function a(f,d,g,m,p,h){const u=o(f,d,g,m,p,h);g.transmission>0?i.push(u):g.transparent===!0?r.push(u):t.push(u)}function l(f,d,g,m,p,h){const u=o(f,d,g,m,p,h);g.transmission>0?i.unshift(u):g.transparent===!0?r.unshift(u):t.unshift(u)}function c(f,d){t.length>1&&t.sort(f||mm),i.length>1&&i.sort(d||Gl),r.length>1&&r.sort(d||Gl)}function A(){for(let f=e,d=n.length;f<d;f++){const g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:A,sort:c}}function Em(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new kl,n.set(i,[o])):r>=s.length?(o=new kl,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function _m(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new tt};break;case"SpotLight":t={position:new z,direction:new z,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function xm(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let vm=0;function Cm(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Im(n){const e=new _m,t=xm(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);const r=new z,s=new pt,o=new pt;function a(c){let A=0,f=0,d=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let g=0,m=0,p=0,h=0,u=0,v=0,I=0,E=0,S=0,y=0,b=0;c.sort(Cm);for(let _=0,x=c.length;_<x;_++){const T=c[_],R=T.color,P=T.intensity,L=T.distance,H=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)A+=R.r*P,f+=R.g*P,d+=R.b*P;else if(T.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(T.sh.coefficients[F],P);b++}else if(T.isDirectionalLight){const F=e.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const j=T.shadow,U=t.get(T);U.shadowIntensity=j.intensity,U.shadowBias=j.bias,U.shadowNormalBias=j.normalBias,U.shadowRadius=j.radius,U.shadowMapSize=j.mapSize,i.directionalShadow[g]=U,i.directionalShadowMap[g]=H,i.directionalShadowMatrix[g]=T.shadow.matrix,v++}i.directional[g]=F,g++}else if(T.isSpotLight){const F=e.get(T);F.position.setFromMatrixPosition(T.matrixWorld),F.color.copy(R).multiplyScalar(P),F.distance=L,F.coneCos=Math.cos(T.angle),F.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),F.decay=T.decay,i.spot[p]=F;const j=T.shadow;if(T.map&&(i.spotLightMap[S]=T.map,S++,j.updateMatrices(T),T.castShadow&&y++),i.spotLightMatrix[p]=j.matrix,T.castShadow){const U=t.get(T);U.shadowIntensity=j.intensity,U.shadowBias=j.bias,U.shadowNormalBias=j.normalBias,U.shadowRadius=j.radius,U.shadowMapSize=j.mapSize,i.spotShadow[p]=U,i.spotShadowMap[p]=H,E++}p++}else if(T.isRectAreaLight){const F=e.get(T);F.color.copy(R).multiplyScalar(P),F.halfWidth.set(T.width*.5,0,0),F.halfHeight.set(0,T.height*.5,0),i.rectArea[h]=F,h++}else if(T.isPointLight){const F=e.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),F.distance=T.distance,F.decay=T.decay,T.castShadow){const j=T.shadow,U=t.get(T);U.shadowIntensity=j.intensity,U.shadowBias=j.bias,U.shadowNormalBias=j.normalBias,U.shadowRadius=j.radius,U.shadowMapSize=j.mapSize,U.shadowCameraNear=j.camera.near,U.shadowCameraFar=j.camera.far,i.pointShadow[m]=U,i.pointShadowMap[m]=H,i.pointShadowMatrix[m]=T.shadow.matrix,I++}i.point[m]=F,m++}else if(T.isHemisphereLight){const F=e.get(T);F.skyColor.copy(T.color).multiplyScalar(P),F.groundColor.copy(T.groundColor).multiplyScalar(P),i.hemi[u]=F,u++}}h>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=A,i.ambient[1]=f,i.ambient[2]=d;const w=i.hash;(w.directionalLength!==g||w.pointLength!==m||w.spotLength!==p||w.rectAreaLength!==h||w.hemiLength!==u||w.numDirectionalShadows!==v||w.numPointShadows!==I||w.numSpotShadows!==E||w.numSpotMaps!==S||w.numLightProbes!==b)&&(i.directional.length=g,i.spot.length=p,i.rectArea.length=h,i.point.length=m,i.hemi.length=u,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=I,i.pointShadowMap.length=I,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=I,i.spotLightMatrix.length=E+S-y,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=b,w.directionalLength=g,w.pointLength=m,w.spotLength=p,w.rectAreaLength=h,w.hemiLength=u,w.numDirectionalShadows=v,w.numPointShadows=I,w.numSpotShadows=E,w.numSpotMaps=S,w.numLightProbes=b,i.version=vm++)}function l(c,A){let f=0,d=0,g=0,m=0,p=0;const h=A.matrixWorldInverse;for(let u=0,v=c.length;u<v;u++){const I=c[u];if(I.isDirectionalLight){const E=i.directional[f];E.direction.setFromMatrixPosition(I.matrixWorld),r.setFromMatrixPosition(I.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(h),f++}else if(I.isSpotLight){const E=i.spot[g];E.position.setFromMatrixPosition(I.matrixWorld),E.position.applyMatrix4(h),E.direction.setFromMatrixPosition(I.matrixWorld),r.setFromMatrixPosition(I.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(h),g++}else if(I.isRectAreaLight){const E=i.rectArea[m];E.position.setFromMatrixPosition(I.matrixWorld),E.position.applyMatrix4(h),o.identity(),s.copy(I.matrixWorld),s.premultiply(h),o.extractRotation(s),E.halfWidth.set(I.width*.5,0,0),E.halfHeight.set(0,I.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),m++}else if(I.isPointLight){const E=i.point[d];E.position.setFromMatrixPosition(I.matrixWorld),E.position.applyMatrix4(h),d++}else if(I.isHemisphereLight){const E=i.hemi[p];E.direction.setFromMatrixPosition(I.matrixWorld),E.direction.transformDirection(h),p++}}}return{setup:a,setupView:l,state:i}}function Hl(n){const e=new Im(n),t=[],i=[];function r(A){c.camera=A,t.length=0,i.length=0}function s(A){t.push(A)}function o(A){i.push(A)}function a(){e.setup(t)}function l(A){e.setupView(t,A)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Sm(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Hl(n),e.set(r,[a])):s>=o.length?(a=new Hl(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const ym=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mm=`uniform sampler2D shadow_pass;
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
}`;function wm(n,e,t){let i=new Ic;const r=new nt,s=new nt,o=new dt,a=new Wh({depthPacking:Nu}),l=new qh,c={},A=t.maxTextureSize,f={[gi]:tn,[tn]:gi,[Mn]:Mn},d=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:ym,fragmentShader:Mm}),g=d.clone();g.defines.HORIZONTAL_PASS=1;const m=new pn;m.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const p=new Ot(m,d),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=AA;let u=this.type;this.render=function(y,b,w){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||y.length===0)return;const _=n.getRenderTarget(),x=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),R=n.state;R.setBlending(ui),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const P=u!==Xn&&this.type===Xn,L=u===Xn&&this.type!==Xn;for(let H=0,F=y.length;H<F;H++){const j=y[H],U=j.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);const Q=U.getFrameExtents();if(r.multiply(Q),s.copy(U.mapSize),(r.x>A||r.y>A)&&(r.x>A&&(s.x=Math.floor(A/Q.x),r.x=s.x*Q.x,U.mapSize.x=s.x),r.y>A&&(s.y=Math.floor(A/Q.y),r.y=s.y*Q.y,U.mapSize.y=s.y)),U.map===null||P===!0||L===!0){const q=this.type!==Xn?{minFilter:nn,magFilter:nn}:{};U.map!==null&&U.map.dispose(),U.map=new ni(r.x,r.y,q),U.map.texture.name=j.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();const V=U.getViewportCount();for(let q=0;q<V;q++){const $=U.getViewport(q);o.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),R.viewport(o),U.updateMatrices(j,q),i=U.getFrustum(),E(b,w,U.camera,j,this.type)}U.isPointLightShadow!==!0&&this.type===Xn&&v(U,w),U.needsUpdate=!1}u=this.type,h.needsUpdate=!1,n.setRenderTarget(_,x,T)};function v(y,b){const w=e.update(p);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,g.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new ni(r.x,r.y)),d.uniforms.shadow_pass.value=y.map.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(b,null,w,d,p,null),g.uniforms.shadow_pass.value=y.mapPass.texture,g.uniforms.resolution.value=y.mapSize,g.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(b,null,w,g,p,null)}function I(y,b,w,_){let x=null;const T=w.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(T!==void 0)x=T;else if(x=w.isPointLight===!0?l:a,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const R=x.uuid,P=b.uuid;let L=c[R];L===void 0&&(L={},c[R]=L);let H=L[P];H===void 0&&(H=x.clone(),L[P]=H,b.addEventListener("dispose",S)),x=H}if(x.visible=b.visible,x.wireframe=b.wireframe,_===Xn?x.side=b.shadowSide!==null?b.shadowSide:b.side:x.side=b.shadowSide!==null?b.shadowSide:f[b.side],x.alphaMap=b.alphaMap,x.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,x.map=b.map,x.clipShadows=b.clipShadows,x.clippingPlanes=b.clippingPlanes,x.clipIntersection=b.clipIntersection,x.displacementMap=b.displacementMap,x.displacementScale=b.displacementScale,x.displacementBias=b.displacementBias,x.wireframeLinewidth=b.wireframeLinewidth,x.linewidth=b.linewidth,w.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const R=n.properties.get(x);R.light=w}return x}function E(y,b,w,_,x){if(y.visible===!1)return;if(y.layers.test(b.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&x===Xn)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,y.matrixWorld);const P=e.update(y),L=y.material;if(Array.isArray(L)){const H=P.groups;for(let F=0,j=H.length;F<j;F++){const U=H[F],Q=L[U.materialIndex];if(Q&&Q.visible){const V=I(y,Q,_,x);y.onBeforeShadow(n,y,b,w,P,V,U),n.renderBufferDirect(w,null,P,V,y,U),y.onAfterShadow(n,y,b,w,P,V,U)}}}else if(L.visible){const H=I(y,L,_,x);y.onBeforeShadow(n,y,b,w,P,H,null),n.renderBufferDirect(w,null,P,H,y,null),y.onAfterShadow(n,y,b,w,P,H,null)}}const R=y.children;for(let P=0,L=R.length;P<L;P++)E(R[P],b,w,_,x)}function S(y){y.target.removeEventListener("dispose",S);for(const w in c){const _=c[w],x=y.target.uuid;x in _&&(_[x].dispose(),delete _[x])}}}const Bm={[Ta]:Ra,[Da]:Pa,[La]:Fa,[mr]:Ua,[Ra]:Ta,[Pa]:Da,[Fa]:La,[Ua]:mr};function bm(n,e){function t(){let N=!1;const oe=new dt;let fe=null;const Se=new dt(0,0,0,0);return{setMask:function(re){fe!==re&&!N&&(n.colorMask(re,re,re,re),fe=re)},setLocked:function(re){N=re},setClear:function(re,ne,Be,We,ht){ht===!0&&(re*=We,ne*=We,Be*=We),oe.set(re,ne,Be,We),Se.equals(oe)===!1&&(n.clearColor(re,ne,Be,We),Se.copy(oe))},reset:function(){N=!1,fe=null,Se.set(-1,0,0,0)}}}function i(){let N=!1,oe=!1,fe=null,Se=null,re=null;return{setReversed:function(ne){if(oe!==ne){const Be=e.get("EXT_clip_control");ne?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),oe=ne;const We=re;re=null,this.setClear(We)}},getReversed:function(){return oe},setTest:function(ne){ne?ee(n.DEPTH_TEST):Ae(n.DEPTH_TEST)},setMask:function(ne){fe!==ne&&!N&&(n.depthMask(ne),fe=ne)},setFunc:function(ne){if(oe&&(ne=Bm[ne]),Se!==ne){switch(ne){case Ta:n.depthFunc(n.NEVER);break;case Ra:n.depthFunc(n.ALWAYS);break;case Da:n.depthFunc(n.LESS);break;case mr:n.depthFunc(n.LEQUAL);break;case La:n.depthFunc(n.EQUAL);break;case Ua:n.depthFunc(n.GEQUAL);break;case Pa:n.depthFunc(n.GREATER);break;case Fa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Se=ne}},setLocked:function(ne){N=ne},setClear:function(ne){re!==ne&&(oe&&(ne=1-ne),n.clearDepth(ne),re=ne)},reset:function(){N=!1,fe=null,Se=null,re=null,oe=!1}}}function r(){let N=!1,oe=null,fe=null,Se=null,re=null,ne=null,Be=null,We=null,ht=null;return{setTest:function(ot){N||(ot?ee(n.STENCIL_TEST):Ae(n.STENCIL_TEST))},setMask:function(ot){oe!==ot&&!N&&(n.stencilMask(ot),oe=ot)},setFunc:function(ot,Gn,Tn){(fe!==ot||Se!==Gn||re!==Tn)&&(n.stencilFunc(ot,Gn,Tn),fe=ot,Se=Gn,re=Tn)},setOp:function(ot,Gn,Tn){(ne!==ot||Be!==Gn||We!==Tn)&&(n.stencilOp(ot,Gn,Tn),ne=ot,Be=Gn,We=Tn)},setLocked:function(ot){N=ot},setClear:function(ot){ht!==ot&&(n.clearStencil(ot),ht=ot)},reset:function(){N=!1,oe=null,fe=null,Se=null,re=null,ne=null,Be=null,We=null,ht=null}}}const s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let A={},f={},d=new WeakMap,g=[],m=null,p=!1,h=null,u=null,v=null,I=null,E=null,S=null,y=null,b=new tt(0,0,0),w=0,_=!1,x=null,T=null,R=null,P=null,L=null;const H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,j=0;const U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(U)[1]),F=j>=1):U.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),F=j>=2);let Q=null,V={};const q=n.getParameter(n.SCISSOR_BOX),$=n.getParameter(n.VIEWPORT),ue=new dt().fromArray(q),Re=new dt().fromArray($);function Oe(N,oe,fe,Se){const re=new Uint8Array(4),ne=n.createTexture();n.bindTexture(N,ne),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<fe;Be++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(oe,0,n.RGBA,1,1,Se,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(oe+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return ne}const Z={};Z[n.TEXTURE_2D]=Oe(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=Oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=Oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=Oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(n.DEPTH_TEST),o.setFunc(mr),Ue(!1),ge(zc),ee(n.CULL_FACE),Fe(ui);function ee(N){A[N]!==!0&&(n.enable(N),A[N]=!0)}function Ae(N){A[N]!==!1&&(n.disable(N),A[N]=!1)}function Ce(N,oe){return f[N]!==oe?(n.bindFramebuffer(N,oe),f[N]=oe,N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=oe),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=oe),!0):!1}function he(N,oe){let fe=g,Se=!1;if(N){fe=d.get(oe),fe===void 0&&(fe=[],d.set(oe,fe));const re=N.textures;if(fe.length!==re.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let ne=0,Be=re.length;ne<Be;ne++)fe[ne]=n.COLOR_ATTACHMENT0+ne;fe.length=re.length,Se=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,Se=!0);Se&&n.drawBuffers(fe)}function qe(N){return m!==N?(n.useProgram(N),m=N,!0):!1}const At={[Di]:n.FUNC_ADD,[uu]:n.FUNC_SUBTRACT,[hu]:n.FUNC_REVERSE_SUBTRACT};At[du]=n.MIN,At[pu]=n.MAX;const D={[gu]:n.ZERO,[mu]:n.ONE,[Eu]:n.SRC_COLOR,[Ba]:n.SRC_ALPHA,[Su]:n.SRC_ALPHA_SATURATE,[Cu]:n.DST_COLOR,[xu]:n.DST_ALPHA,[_u]:n.ONE_MINUS_SRC_COLOR,[ba]:n.ONE_MINUS_SRC_ALPHA,[Iu]:n.ONE_MINUS_DST_COLOR,[vu]:n.ONE_MINUS_DST_ALPHA,[yu]:n.CONSTANT_COLOR,[Mu]:n.ONE_MINUS_CONSTANT_COLOR,[wu]:n.CONSTANT_ALPHA,[Bu]:n.ONE_MINUS_CONSTANT_ALPHA};function Fe(N,oe,fe,Se,re,ne,Be,We,ht,ot){if(N===ui){p===!0&&(Ae(n.BLEND),p=!1);return}if(p===!1&&(ee(n.BLEND),p=!0),N!==fu){if(N!==h||ot!==_){if((u!==Di||E!==Di)&&(n.blendEquation(n.FUNC_ADD),u=Di,E=Di),ot)switch(N){case ur:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vc:n.blendFunc(n.ONE,n.ONE);break;case Wc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Wc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,I=null,S=null,y=null,b.set(0,0,0),w=0,h=N,_=ot}return}re=re||oe,ne=ne||fe,Be=Be||Se,(oe!==u||re!==E)&&(n.blendEquationSeparate(At[oe],At[re]),u=oe,E=re),(fe!==v||Se!==I||ne!==S||Be!==y)&&(n.blendFuncSeparate(D[fe],D[Se],D[ne],D[Be]),v=fe,I=Se,S=ne,y=Be),(We.equals(b)===!1||ht!==w)&&(n.blendColor(We.r,We.g,We.b,ht),b.copy(We),w=ht),h=N,_=!1}function Ge(N,oe){N.side===Mn?Ae(n.CULL_FACE):ee(n.CULL_FACE);let fe=N.side===tn;oe&&(fe=!fe),Ue(fe),N.blending===ur&&N.transparent===!1?Fe(ui):Fe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const Se=N.stencilWrite;a.setTest(Se),Se&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ie(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ee(n.SAMPLE_ALPHA_TO_COVERAGE):Ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(N){x!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),x=N)}function ge(N){N!==lu?(ee(n.CULL_FACE),N!==T&&(N===zc?n.cullFace(n.BACK):N===Au?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ae(n.CULL_FACE),T=N}function st(N){N!==R&&(F&&n.lineWidth(N),R=N)}function Ie(N,oe,fe){N?(ee(n.POLYGON_OFFSET_FILL),(P!==oe||L!==fe)&&(n.polygonOffset(oe,fe),P=oe,L=fe)):Ae(n.POLYGON_OFFSET_FILL)}function Ve(N){N?ee(n.SCISSOR_TEST):Ae(n.SCISSOR_TEST)}function W(N){N===void 0&&(N=n.TEXTURE0+H-1),Q!==N&&(n.activeTexture(N),Q=N)}function le(N,oe,fe){fe===void 0&&(Q===null?fe=n.TEXTURE0+H-1:fe=Q);let Se=V[fe];Se===void 0&&(Se={type:void 0,texture:void 0},V[fe]=Se),(Se.type!==N||Se.texture!==oe)&&(Q!==fe&&(n.activeTexture(fe),Q=fe),n.bindTexture(N,oe||Z[N]),Se.type=N,Se.texture=oe)}function B(){const N=V[Q];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function O(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function X(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function te(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _e(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xe(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Me(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ie(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ee(N){ue.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),ue.copy(N))}function He(N){Re.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Re.copy(N))}function be(N,oe){let fe=c.get(oe);fe===void 0&&(fe=new WeakMap,c.set(oe,fe));let Se=fe.get(N);Se===void 0&&(Se=n.getUniformBlockIndex(oe,N.name),fe.set(N,Se))}function pe(N,oe){const Se=c.get(oe).get(N);l.get(oe)!==Se&&(n.uniformBlockBinding(oe,Se,N.__bindingPointIndex),l.set(oe,Se))}function Ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),A={},Q=null,V={},f={},d=new WeakMap,g=[],m=null,p=!1,h=null,u=null,v=null,I=null,E=null,S=null,y=null,b=new tt(0,0,0),w=0,_=!1,x=null,T=null,R=null,P=null,L=null,ue.set(0,0,n.canvas.width,n.canvas.height),Re.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ee,disable:Ae,bindFramebuffer:Ce,drawBuffers:he,useProgram:qe,setBlending:Fe,setMaterial:Ge,setFlipSided:Ue,setCullFace:ge,setLineWidth:st,setPolygonOffset:Ie,setScissorTest:Ve,activeTexture:W,bindTexture:le,unbindTexture:B,compressedTexImage2D:C,compressedTexImage3D:O,texImage2D:Me,texImage3D:ie,updateUBOMapping:be,uniformBlockBinding:pe,texStorage2D:ae,texStorage3D:xe,texSubImage2D:X,texSubImage3D:te,compressedTexSubImage2D:J,compressedTexSubImage3D:_e,scissor:Ee,viewport:He,reset:Ye}}function Tm(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,A=new WeakMap;let f;const d=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(B,C){return g?new OffscreenCanvas(B,C):_o("canvas")}function p(B,C,O){let X=1;const te=le(B);if((te.width>O||te.height>O)&&(X=O/Math.max(te.width,te.height)),X<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){const J=Math.floor(X*te.width),_e=Math.floor(X*te.height);f===void 0&&(f=m(J,_e));const ae=C?m(J,_e):f;return ae.width=J,ae.height=_e,ae.getContext("2d").drawImage(B,0,0,J,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+J+"x"+_e+")."),ae}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),B;return B}function h(B){return B.generateMipmaps}function u(B){n.generateMipmap(B)}function v(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function I(B,C,O,X,te=!1){if(B!==null){if(n[B]!==void 0)return n[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let J=C;if(C===n.RED&&(O===n.FLOAT&&(J=n.R32F),O===n.HALF_FLOAT&&(J=n.R16F),O===n.UNSIGNED_BYTE&&(J=n.R8)),C===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.R8UI),O===n.UNSIGNED_SHORT&&(J=n.R16UI),O===n.UNSIGNED_INT&&(J=n.R32UI),O===n.BYTE&&(J=n.R8I),O===n.SHORT&&(J=n.R16I),O===n.INT&&(J=n.R32I)),C===n.RG&&(O===n.FLOAT&&(J=n.RG32F),O===n.HALF_FLOAT&&(J=n.RG16F),O===n.UNSIGNED_BYTE&&(J=n.RG8)),C===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.RG8UI),O===n.UNSIGNED_SHORT&&(J=n.RG16UI),O===n.UNSIGNED_INT&&(J=n.RG32UI),O===n.BYTE&&(J=n.RG8I),O===n.SHORT&&(J=n.RG16I),O===n.INT&&(J=n.RG32I)),C===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.RGB8UI),O===n.UNSIGNED_SHORT&&(J=n.RGB16UI),O===n.UNSIGNED_INT&&(J=n.RGB32UI),O===n.BYTE&&(J=n.RGB8I),O===n.SHORT&&(J=n.RGB16I),O===n.INT&&(J=n.RGB32I)),C===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),O===n.UNSIGNED_INT&&(J=n.RGBA32UI),O===n.BYTE&&(J=n.RGBA8I),O===n.SHORT&&(J=n.RGBA16I),O===n.INT&&(J=n.RGBA32I)),C===n.RGB&&(O===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),C===n.RGBA){const _e=te?mo:it.getTransfer(X);O===n.FLOAT&&(J=n.RGBA32F),O===n.HALF_FLOAT&&(J=n.RGBA16F),O===n.UNSIGNED_BYTE&&(J=_e===lt?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function E(B,C){let O;return B?C===null||C===mi||C===is?O=n.DEPTH24_STENCIL8:C===Rt?O=n.DEPTH32F_STENCIL8:C===ns&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===mi||C===is?O=n.DEPTH_COMPONENT24:C===Rt?O=n.DEPTH_COMPONENT32F:C===ns&&(O=n.DEPTH_COMPONENT16),O}function S(B,C){return h(B)===!0||B.isFramebufferTexture&&B.minFilter!==nn&&B.minFilter!==yt?Math.log2(Math.max(C.width,C.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?C.mipmaps.length:1}function y(B){const C=B.target;C.removeEventListener("dispose",y),w(C),C.isVideoTexture&&A.delete(C)}function b(B){const C=B.target;C.removeEventListener("dispose",b),x(C)}function w(B){const C=i.get(B);if(C.__webglInit===void 0)return;const O=B.source,X=d.get(O);if(X){const te=X[C.__cacheKey];te.usedTimes--,te.usedTimes===0&&_(B),Object.keys(X).length===0&&d.delete(O)}i.remove(B)}function _(B){const C=i.get(B);n.deleteTexture(C.__webglTexture);const O=B.source,X=d.get(O);delete X[C.__cacheKey],o.memory.textures--}function x(B){const C=i.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),i.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(C.__webglFramebuffer[X]))for(let te=0;te<C.__webglFramebuffer[X].length;te++)n.deleteFramebuffer(C.__webglFramebuffer[X][te]);else n.deleteFramebuffer(C.__webglFramebuffer[X]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[X])}else{if(Array.isArray(C.__webglFramebuffer))for(let X=0;X<C.__webglFramebuffer.length;X++)n.deleteFramebuffer(C.__webglFramebuffer[X]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let X=0;X<C.__webglColorRenderbuffer.length;X++)C.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[X]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const O=B.textures;for(let X=0,te=O.length;X<te;X++){const J=i.get(O[X]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(O[X])}i.remove(B)}let T=0;function R(){T=0}function P(){const B=T;return B>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+r.maxTextures),T+=1,B}function L(B){const C=[];return C.push(B.wrapS),C.push(B.wrapT),C.push(B.wrapR||0),C.push(B.magFilter),C.push(B.minFilter),C.push(B.anisotropy),C.push(B.internalFormat),C.push(B.format),C.push(B.type),C.push(B.generateMipmaps),C.push(B.premultiplyAlpha),C.push(B.flipY),C.push(B.unpackAlignment),C.push(B.colorSpace),C.join()}function H(B,C){const O=i.get(B);if(B.isVideoTexture&&Ve(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&O.__version!==B.version){const X=B.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(O,B,C);return}}else B.isExternalTexture&&(O.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+C)}function F(B,C){const O=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&O.__version!==B.version){Z(O,B,C);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+C)}function j(B,C){const O=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&O.__version!==B.version){Z(O,B,C);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+C)}function U(B,C){const O=i.get(B);if(B.version>0&&O.__version!==B.version){ee(O,B,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+C)}const Q={[Na]:n.REPEAT,[Pn]:n.CLAMP_TO_EDGE,[Oa]:n.MIRRORED_REPEAT},V={[nn]:n.NEAREST,[pA]:n.NEAREST_MIPMAP_NEAREST,[ys]:n.NEAREST_MIPMAP_LINEAR,[yt]:n.LINEAR,[ko]:n.LINEAR_MIPMAP_NEAREST,[Fn]:n.LINEAR_MIPMAP_LINEAR},q={[Gu]:n.NEVER,[qu]:n.ALWAYS,[ku]:n.LESS,[xA]:n.LEQUAL,[Hu]:n.EQUAL,[Wu]:n.GEQUAL,[zu]:n.GREATER,[Vu]:n.NOTEQUAL};function $(B,C){if(C.type===Rt&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===yt||C.magFilter===ko||C.magFilter===ys||C.magFilter===Fn||C.minFilter===yt||C.minFilter===ko||C.minFilter===ys||C.minFilter===Fn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(B,n.TEXTURE_WRAP_S,Q[C.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,Q[C.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,Q[C.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,V[C.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,V[C.minFilter]),C.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,q[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===nn||C.minFilter!==ys&&C.minFilter!==Fn||C.type===Rt&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(B,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function ue(B,C){let O=!1;B.__webglInit===void 0&&(B.__webglInit=!0,C.addEventListener("dispose",y));const X=C.source;let te=d.get(X);te===void 0&&(te={},d.set(X,te));const J=L(C);if(J!==B.__cacheKey){te[J]===void 0&&(te[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),te[J].usedTimes++;const _e=te[B.__cacheKey];_e!==void 0&&(te[B.__cacheKey].usedTimes--,_e.usedTimes===0&&_(C)),B.__cacheKey=J,B.__webglTexture=te[J].texture}return O}function Re(B,C,O){return Math.floor(Math.floor(B/O)/C)}function Oe(B,C,O,X){const J=B.updateRanges;if(J.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,O,X,C.data);else{J.sort((ie,Ee)=>ie.start-Ee.start);let _e=0;for(let ie=1;ie<J.length;ie++){const Ee=J[_e],He=J[ie],be=Ee.start+Ee.count,pe=Re(He.start,C.width,4),Ye=Re(Ee.start,C.width,4);He.start<=be+1&&pe===Ye&&Re(He.start+He.count-1,C.width,4)===pe?Ee.count=Math.max(Ee.count,He.start+He.count-Ee.start):(++_e,J[_e]=He)}J.length=_e+1;const ae=n.getParameter(n.UNPACK_ROW_LENGTH),xe=n.getParameter(n.UNPACK_SKIP_PIXELS),Me=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let ie=0,Ee=J.length;ie<Ee;ie++){const He=J[ie],be=Math.floor(He.start/4),pe=Math.ceil(He.count/4),Ye=be%C.width,N=Math.floor(be/C.width),oe=pe,fe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),t.texSubImage2D(n.TEXTURE_2D,0,Ye,N,oe,fe,O,X,C.data)}B.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ae),n.pixelStorei(n.UNPACK_SKIP_PIXELS,xe),n.pixelStorei(n.UNPACK_SKIP_ROWS,Me)}}function Z(B,C,O){let X=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(X=n.TEXTURE_3D);const te=ue(B,C),J=C.source;t.bindTexture(X,B.__webglTexture,n.TEXTURE0+O);const _e=i.get(J);if(J.version!==_e.__version||te===!0){t.activeTexture(n.TEXTURE0+O);const ae=it.getPrimaries(it.workingColorSpace),xe=C.colorSpace===Un?null:it.getPrimaries(C.colorSpace),Me=C.colorSpace===Un||ae===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let ie=p(C.image,!1,r.maxTextureSize);ie=W(C,ie);const Ee=s.convert(C.format,C.colorSpace),He=s.convert(C.type);let be=I(C.internalFormat,Ee,He,C.colorSpace,C.isVideoTexture);$(X,C);let pe;const Ye=C.mipmaps,N=C.isVideoTexture!==!0,oe=_e.__version===void 0||te===!0,fe=J.dataReady,Se=S(C,ie);if(C.isDepthTexture)be=E(C.format===os,C.type),oe&&(N?t.texStorage2D(n.TEXTURE_2D,1,be,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,be,ie.width,ie.height,0,Ee,He,null));else if(C.isDataTexture)if(Ye.length>0){N&&oe&&t.texStorage2D(n.TEXTURE_2D,Se,be,Ye[0].width,Ye[0].height);for(let re=0,ne=Ye.length;re<ne;re++)pe=Ye[re],N?fe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,pe.width,pe.height,Ee,He,pe.data):t.texImage2D(n.TEXTURE_2D,re,be,pe.width,pe.height,0,Ee,He,pe.data);C.generateMipmaps=!1}else N?(oe&&t.texStorage2D(n.TEXTURE_2D,Se,be,ie.width,ie.height),fe&&Oe(C,ie,Ee,He)):t.texImage2D(n.TEXTURE_2D,0,be,ie.width,ie.height,0,Ee,He,ie.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){N&&oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,be,Ye[0].width,Ye[0].height,ie.depth);for(let re=0,ne=Ye.length;re<ne;re++)if(pe=Ye[re],C.format!==Dt)if(Ee!==null)if(N){if(fe)if(C.layerUpdates.size>0){const Be=_l(pe.width,pe.height,C.format,C.type);for(const We of C.layerUpdates){const ht=pe.data.subarray(We*Be/pe.data.BYTES_PER_ELEMENT,(We+1)*Be/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,We,pe.width,pe.height,1,Ee,ht)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,pe.width,pe.height,ie.depth,Ee,pe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,be,pe.width,pe.height,ie.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,pe.width,pe.height,ie.depth,Ee,He,pe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,be,pe.width,pe.height,ie.depth,0,Ee,He,pe.data)}else{N&&oe&&t.texStorage2D(n.TEXTURE_2D,Se,be,Ye[0].width,Ye[0].height);for(let re=0,ne=Ye.length;re<ne;re++)pe=Ye[re],C.format!==Dt?Ee!==null?N?fe&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,pe.width,pe.height,Ee,pe.data):t.compressedTexImage2D(n.TEXTURE_2D,re,be,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?fe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,pe.width,pe.height,Ee,He,pe.data):t.texImage2D(n.TEXTURE_2D,re,be,pe.width,pe.height,0,Ee,He,pe.data)}else if(C.isDataArrayTexture)if(N){if(oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,be,ie.width,ie.height,ie.depth),fe)if(C.layerUpdates.size>0){const re=_l(ie.width,ie.height,C.format,C.type);for(const ne of C.layerUpdates){const Be=ie.data.subarray(ne*re/ie.data.BYTES_PER_ELEMENT,(ne+1)*re/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,ie.width,ie.height,1,Ee,He,Be)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Ee,He,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,be,ie.width,ie.height,ie.depth,0,Ee,He,ie.data);else if(C.isData3DTexture)N?(oe&&t.texStorage3D(n.TEXTURE_3D,Se,be,ie.width,ie.height,ie.depth),fe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Ee,He,ie.data)):t.texImage3D(n.TEXTURE_3D,0,be,ie.width,ie.height,ie.depth,0,Ee,He,ie.data);else if(C.isFramebufferTexture){if(oe)if(N)t.texStorage2D(n.TEXTURE_2D,Se,be,ie.width,ie.height);else{let re=ie.width,ne=ie.height;for(let Be=0;Be<Se;Be++)t.texImage2D(n.TEXTURE_2D,Be,be,re,ne,0,Ee,He,null),re>>=1,ne>>=1}}else if(Ye.length>0){if(N&&oe){const re=le(Ye[0]);t.texStorage2D(n.TEXTURE_2D,Se,be,re.width,re.height)}for(let re=0,ne=Ye.length;re<ne;re++)pe=Ye[re],N?fe&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,Ee,He,pe):t.texImage2D(n.TEXTURE_2D,re,be,Ee,He,pe);C.generateMipmaps=!1}else if(N){if(oe){const re=le(ie);t.texStorage2D(n.TEXTURE_2D,Se,be,re.width,re.height)}fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,He,ie)}else t.texImage2D(n.TEXTURE_2D,0,be,Ee,He,ie);h(C)&&u(X),_e.__version=J.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function ee(B,C,O){if(C.image.length!==6)return;const X=ue(B,C),te=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+O);const J=i.get(te);if(te.version!==J.__version||X===!0){t.activeTexture(n.TEXTURE0+O);const _e=it.getPrimaries(it.workingColorSpace),ae=C.colorSpace===Un?null:it.getPrimaries(C.colorSpace),xe=C.colorSpace===Un||_e===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);const Me=C.isCompressedTexture||C.image[0].isCompressedTexture,ie=C.image[0]&&C.image[0].isDataTexture,Ee=[];for(let ne=0;ne<6;ne++)!Me&&!ie?Ee[ne]=p(C.image[ne],!0,r.maxCubemapSize):Ee[ne]=ie?C.image[ne].image:C.image[ne],Ee[ne]=W(C,Ee[ne]);const He=Ee[0],be=s.convert(C.format,C.colorSpace),pe=s.convert(C.type),Ye=I(C.internalFormat,be,pe,C.colorSpace),N=C.isVideoTexture!==!0,oe=J.__version===void 0||X===!0,fe=te.dataReady;let Se=S(C,He);$(n.TEXTURE_CUBE_MAP,C);let re;if(Me){N&&oe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,Ye,He.width,He.height);for(let ne=0;ne<6;ne++){re=Ee[ne].mipmaps;for(let Be=0;Be<re.length;Be++){const We=re[Be];C.format!==Dt?be!==null?N?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Be,0,0,We.width,We.height,be,We.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Be,Ye,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Be,0,0,We.width,We.height,be,pe,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Be,Ye,We.width,We.height,0,be,pe,We.data)}}}else{if(re=C.mipmaps,N&&oe){re.length>0&&Se++;const ne=le(Ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,Ye,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(ie){N?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ee[ne].width,Ee[ne].height,be,pe,Ee[ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ye,Ee[ne].width,Ee[ne].height,0,be,pe,Ee[ne].data);for(let Be=0;Be<re.length;Be++){const ht=re[Be].image[ne].image;N?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Be+1,0,0,ht.width,ht.height,be,pe,ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Be+1,Ye,ht.width,ht.height,0,be,pe,ht.data)}}else{N?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,be,pe,Ee[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ye,be,pe,Ee[ne]);for(let Be=0;Be<re.length;Be++){const We=re[Be];N?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Be+1,0,0,be,pe,We.image[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Be+1,Ye,be,pe,We.image[ne])}}}h(C)&&u(n.TEXTURE_CUBE_MAP),J.__version=te.version,C.onUpdate&&C.onUpdate(C)}B.__version=C.version}function Ae(B,C,O,X,te,J){const _e=s.convert(O.format,O.colorSpace),ae=s.convert(O.type),xe=I(O.internalFormat,_e,ae,O.colorSpace),Me=i.get(C),ie=i.get(O);if(ie.__renderTarget=C,!Me.__hasExternalTextures){const Ee=Math.max(1,C.width>>J),He=Math.max(1,C.height>>J);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,J,xe,Ee,He,C.depth,0,_e,ae,null):t.texImage2D(te,J,xe,Ee,He,0,_e,ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,B),Ie(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,te,ie.__webglTexture,0,st(C)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,te,ie.__webglTexture,J),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ce(B,C,O){if(n.bindRenderbuffer(n.RENDERBUFFER,B),C.depthBuffer){const X=C.depthTexture,te=X&&X.isDepthTexture?X.type:null,J=E(C.stencilBuffer,te),_e=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=st(C);Ie(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,J,C.width,C.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,J,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,J,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,B)}else{const X=C.textures;for(let te=0;te<X.length;te++){const J=X[te],_e=s.convert(J.format,J.colorSpace),ae=s.convert(J.type),xe=I(J.internalFormat,_e,ae,J.colorSpace),Me=st(C);O&&Ie(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,xe,C.width,C.height):Ie(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me,xe,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,xe,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(B,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,B),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=i.get(C.depthTexture);X.__renderTarget=C,(!X.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),H(C.depthTexture,0);const te=X.__webglTexture,J=st(C);if(C.depthTexture.format===ss)Ie(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(C.depthTexture.format===os)Ie(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function qe(B){const C=i.get(B),O=B.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==B.depthTexture){const X=B.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),X){const te=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,X.removeEventListener("dispose",te)};X.addEventListener("dispose",te),C.__depthDisposeCallback=te}C.__boundDepthTexture=X}if(B.depthTexture&&!C.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const X=B.texture.mipmaps;X&&X.length>0?he(C.__webglFramebuffer[0],B):he(C.__webglFramebuffer,B)}else if(O){C.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[X]),C.__webglDepthbuffer[X]===void 0)C.__webglDepthbuffer[X]=n.createRenderbuffer(),Ce(C.__webglDepthbuffer[X],B,!1);else{const te=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=C.__webglDepthbuffer[X];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,J)}}else{const X=B.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),Ce(C.__webglDepthbuffer,B,!1);else{const te=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,J)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function At(B,C,O){const X=i.get(B);C!==void 0&&Ae(X.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&qe(B)}function D(B){const C=B.texture,O=i.get(B),X=i.get(C);B.addEventListener("dispose",b);const te=B.textures,J=B.isWebGLCubeRenderTarget===!0,_e=te.length>1;if(_e||(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=C.version,o.memory.textures++),J){O.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(C.mipmaps&&C.mipmaps.length>0){O.__webglFramebuffer[ae]=[];for(let xe=0;xe<C.mipmaps.length;xe++)O.__webglFramebuffer[ae][xe]=n.createFramebuffer()}else O.__webglFramebuffer[ae]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){O.__webglFramebuffer=[];for(let ae=0;ae<C.mipmaps.length;ae++)O.__webglFramebuffer[ae]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(_e)for(let ae=0,xe=te.length;ae<xe;ae++){const Me=i.get(te[ae]);Me.__webglTexture===void 0&&(Me.__webglTexture=n.createTexture(),o.memory.textures++)}if(B.samples>0&&Ie(B)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ae=0;ae<te.length;ae++){const xe=te[ae];O.__webglColorRenderbuffer[ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[ae]);const Me=s.convert(xe.format,xe.colorSpace),ie=s.convert(xe.type),Ee=I(xe.internalFormat,Me,ie,xe.colorSpace,B.isXRRenderTarget===!0),He=st(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,He,Ee,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,O.__webglColorRenderbuffer[ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Ce(O.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),$(n.TEXTURE_CUBE_MAP,C);for(let ae=0;ae<6;ae++)if(C.mipmaps&&C.mipmaps.length>0)for(let xe=0;xe<C.mipmaps.length;xe++)Ae(O.__webglFramebuffer[ae][xe],B,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,xe);else Ae(O.__webglFramebuffer[ae],B,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);h(C)&&u(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let ae=0,xe=te.length;ae<xe;ae++){const Me=te[ae],ie=i.get(Me);let Ee=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Ee=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ee,ie.__webglTexture),$(Ee,Me),Ae(O.__webglFramebuffer,B,Me,n.COLOR_ATTACHMENT0+ae,Ee,0),h(Me)&&u(Ee)}t.unbindTexture()}else{let ae=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ae=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,X.__webglTexture),$(ae,C),C.mipmaps&&C.mipmaps.length>0)for(let xe=0;xe<C.mipmaps.length;xe++)Ae(O.__webglFramebuffer[xe],B,C,n.COLOR_ATTACHMENT0,ae,xe);else Ae(O.__webglFramebuffer,B,C,n.COLOR_ATTACHMENT0,ae,0);h(C)&&u(ae),t.unbindTexture()}B.depthBuffer&&qe(B)}function Fe(B){const C=B.textures;for(let O=0,X=C.length;O<X;O++){const te=C[O];if(h(te)){const J=v(B),_e=i.get(te).__webglTexture;t.bindTexture(J,_e),u(J),t.unbindTexture()}}}const Ge=[],Ue=[];function ge(B){if(B.samples>0){if(Ie(B)===!1){const C=B.textures,O=B.width,X=B.height;let te=n.COLOR_BUFFER_BIT;const J=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(B),ae=C.length>1;if(ae)for(let Me=0;Me<C.length;Me++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);const xe=B.texture.mipmaps;xe&&xe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Me=0;Me<C.length;Me++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[Me]);const ie=i.get(C[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ie,0)}n.blitFramebuffer(0,0,O,X,0,0,O,X,te,n.NEAREST),l===!0&&(Ge.length=0,Ue.length=0,Ge.push(n.COLOR_ATTACHMENT0+Me),B.depthBuffer&&B.resolveDepthBuffer===!1&&(Ge.push(J),Ue.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ue)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ge))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ae)for(let Me=0;Me<C.length;Me++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,_e.__webglColorRenderbuffer[Me]);const ie=i.get(C[Me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,ie,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){const C=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function st(B){return Math.min(r.maxSamples,B.samples)}function Ie(B){const C=i.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ve(B){const C=o.render.frame;A.get(B)!==C&&(A.set(B,C),B.update())}function W(B,C){const O=B.colorSpace,X=B.format,te=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||O!==ti&&O!==Un&&(it.getTransfer(O)===lt?(X!==Dt||te!==Ze)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),C}function le(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=R,this.setTexture2D=H,this.setTexture2DArray=F,this.setTexture3D=j,this.setTextureCube=U,this.rebindTextures=At,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=Ie}function Rm(n,e){function t(i,r=Un){let s;const o=it.getTransfer(r);if(i===Ze)return n.UNSIGNED_BYTE;if(i===pc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bo)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===To)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===gA)return n.BYTE;if(i===mA)return n.SHORT;if(i===ns)return n.UNSIGNED_SHORT;if(i===dc)return n.INT;if(i===mi)return n.UNSIGNED_INT;if(i===Rt)return n.FLOAT;if(i===Nt)return n.HALF_FLOAT;if(i===EA)return n.ALPHA;if(i===rs)return n.RGB;if(i===Dt)return n.RGBA;if(i===ss)return n.DEPTH_COMPONENT;if(i===os)return n.DEPTH_STENCIL;if(i===Ai)return n.RED;if(i===mc)return n.RED_INTEGER;if(i===Pi)return n.RG;if(i===Ec)return n.RG_INTEGER;if(i===_c)return n.RGBA_INTEGER;if(i===hr||i===Oi||i===dr||i===Xr)if(o===lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===hr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oi)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===dr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===hr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oi)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===dr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lo||i===Ga||i===_r||i===as)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===lo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ga)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_r)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===as)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ao||i===cs||i===ls)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ao||i===cs)return o===lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ls)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Gi||i===ka||i===Ha||i===za||i===pr||i===Va||i===Wa||i===qa||i===Xa||i===Ya||i===Ka||i===Ja||i===ja||i===Za)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Gi)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ka)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ha)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===za)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pr)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Va)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wa)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qa)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xa)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ya)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ka)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ja)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ja)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Za)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xr||i===$a||i===fo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===xr)return o===lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$a)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uo||i===ho||i===po||i===go)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===uo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ho)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===po)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===go)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===is?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Dm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lm=`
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

}`;class Um{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new DA(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new dn({vertexShader:Dm,fragmentShader:Lm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new vs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Pm extends Ir{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,A=null,f=null,d=null,g=null,m=null;const p=typeof XRWebGLBinding<"u",h=new Um,u={},v=t.getContextAttributes();let I=null,E=null;const S=[],y=[],b=new nt;let w=null;const _=new _n;_.viewport=new dt;const x=new _n;x.viewport=new dt;const T=[_,x],R=new nd;let P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ee=S[Z];return ee===void 0&&(ee=new ca,S[Z]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Z){let ee=S[Z];return ee===void 0&&(ee=new ca,S[Z]=ee),ee.getGripSpace()},this.getHand=function(Z){let ee=S[Z];return ee===void 0&&(ee=new ca,S[Z]=ee),ee.getHandSpace()};function H(Z){const ee=y.indexOf(Z.inputSource);if(ee===-1)return;const Ae=S[ee];Ae!==void 0&&(Ae.update(Z.inputSource,Z.frame,c||o),Ae.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",j);for(let Z=0;Z<S.length;Z++){const ee=y[Z];ee!==null&&(y[Z]=null,S[Z].disconnect(ee))}P=null,L=null,h.reset();for(const Z in u)delete u[Z];e.setRenderTarget(I),g=null,d=null,f=null,r=null,E=null,Oe.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return f===null&&p&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(I=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",F),r.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(b),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Ce=null,he=null;v.depth&&(he=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=v.stencil?os:ss,Ce=v.stencil?is:mi);const qe={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(qe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new ni(d.textureWidth,d.textureHeight,{format:Dt,type:Ze,depthTexture:new Sc(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,t,Ae),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),E=new ni(g.framebufferWidth,g.framebufferHeight,{format:Dt,type:Ze,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Oe.setContext(r),Oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function j(Z){for(let ee=0;ee<Z.removed.length;ee++){const Ae=Z.removed[ee],Ce=y.indexOf(Ae);Ce>=0&&(y[Ce]=null,S[Ce].disconnect(Ae))}for(let ee=0;ee<Z.added.length;ee++){const Ae=Z.added[ee];let Ce=y.indexOf(Ae);if(Ce===-1){for(let qe=0;qe<S.length;qe++)if(qe>=y.length){y.push(Ae),Ce=qe;break}else if(y[qe]===null){y[qe]=Ae,Ce=qe;break}if(Ce===-1)break}const he=S[Ce];he&&he.connect(Ae)}}const U=new z,Q=new z;function V(Z,ee,Ae){U.setFromMatrixPosition(ee.matrixWorld),Q.setFromMatrixPosition(Ae.matrixWorld);const Ce=U.distanceTo(Q),he=ee.projectionMatrix.elements,qe=Ae.projectionMatrix.elements,At=he[14]/(he[10]-1),D=he[14]/(he[10]+1),Fe=(he[9]+1)/he[5],Ge=(he[9]-1)/he[5],Ue=(he[8]-1)/he[0],ge=(qe[8]+1)/qe[0],st=At*Ue,Ie=At*ge,Ve=Ce/(-Ue+ge),W=Ve*-Ue;if(ee.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(W),Z.translateZ(Ve),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),he[10]===-1)Z.projectionMatrix.copy(ee.projectionMatrix),Z.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const le=At+Ve,B=D+Ve,C=st-W,O=Ie+(Ce-W),X=Fe*D/B*le,te=Ge*D/B*le;Z.projectionMatrix.makePerspective(C,O,X,te,le,B),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function q(Z,ee){ee===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ee.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let ee=Z.near,Ae=Z.far;h.texture!==null&&(h.depthNear>0&&(ee=h.depthNear),h.depthFar>0&&(Ae=h.depthFar)),R.near=x.near=_.near=ee,R.far=x.far=_.far=Ae,(P!==R.near||L!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),P=R.near,L=R.far),R.layers.mask=Z.layers.mask|6,_.layers.mask=R.layers.mask&3,x.layers.mask=R.layers.mask&5;const Ce=Z.parent,he=R.cameras;q(R,Ce);for(let qe=0;qe<he.length;qe++)q(he[qe],Ce);he.length===2?V(R,_,x):R.projectionMatrix.copy(_.projectionMatrix),$(Z,R,Ce)};function $(Z,ee,Ae){Ae===null?Z.matrix.copy(ee.matrixWorld):(Z.matrix.copy(Ae.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ee.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ee.projectionMatrix),Z.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=As*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&g===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Z)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(R)},this.getCameraTexture=function(Z){return u[Z]};let ue=null;function Re(Z,ee){if(A=ee.getViewerPose(c||o),m=ee,A!==null){const Ae=A.views;g!==null&&(e.setRenderTargetFramebuffer(E,g.framebuffer),e.setRenderTarget(E));let Ce=!1;Ae.length!==R.cameras.length&&(R.cameras.length=0,Ce=!0);for(let D=0;D<Ae.length;D++){const Fe=Ae[D];let Ge=null;if(g!==null)Ge=g.getViewport(Fe);else{const ge=f.getViewSubImage(d,Fe);Ge=ge.viewport,D===0&&(e.setRenderTargetTextures(E,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(E))}let Ue=T[D];Ue===void 0&&(Ue=new _n,Ue.layers.enable(D),Ue.viewport=new dt,T[D]=Ue),Ue.matrix.fromArray(Fe.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(Fe.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),D===0&&(R.matrix.copy(Ue.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Ce===!0&&R.cameras.push(Ue)}const he=r.enabledFeatures;if(he&&he.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&p){f=i.getBinding();const D=f.getDepthInformation(Ae[0]);D&&D.isValid&&D.texture&&h.init(D,r.renderState)}if(he&&he.includes("camera-access")&&p){e.state.unbindTexture(),f=i.getBinding();for(let D=0;D<Ae.length;D++){const Fe=Ae[D].camera;if(Fe){let Ge=u[Fe];Ge||(Ge=new DA,u[Fe]=Ge);const Ue=f.getCameraImage(Fe);Ge.sourceTexture=Ue}}}}for(let Ae=0;Ae<S.length;Ae++){const Ce=y[Ae],he=S[Ae];Ce!==null&&he!==void 0&&he.update(Ce,ee,c||o)}ue&&ue(Z,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),m=null}const Oe=new PA;Oe.setAnimationLoop(Re),this.setAnimationLoop=function(Z){ue=Z},this.dispose=function(){}}}const wi=new Nn,Fm=new pt;function Qm(n,e){function t(h,u){h.matrixAutoUpdate===!0&&h.updateMatrix(),u.value.copy(h.matrix)}function i(h,u){u.color.getRGB(h.fogColor.value,bA(n)),u.isFog?(h.fogNear.value=u.near,h.fogFar.value=u.far):u.isFogExp2&&(h.fogDensity.value=u.density)}function r(h,u,v,I,E){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(h,u):u.isMeshToonMaterial?(s(h,u),f(h,u)):u.isMeshPhongMaterial?(s(h,u),A(h,u)):u.isMeshStandardMaterial?(s(h,u),d(h,u),u.isMeshPhysicalMaterial&&g(h,u,E)):u.isMeshMatcapMaterial?(s(h,u),m(h,u)):u.isMeshDepthMaterial?s(h,u):u.isMeshDistanceMaterial?(s(h,u),p(h,u)):u.isMeshNormalMaterial?s(h,u):u.isLineBasicMaterial?(o(h,u),u.isLineDashedMaterial&&a(h,u)):u.isPointsMaterial?l(h,u,v,I):u.isSpriteMaterial?c(h,u):u.isShadowMaterial?(h.color.value.copy(u.color),h.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(h,u){h.opacity.value=u.opacity,u.color&&h.diffuse.value.copy(u.color),u.emissive&&h.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(h.map.value=u.map,t(u.map,h.mapTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,t(u.alphaMap,h.alphaMapTransform)),u.bumpMap&&(h.bumpMap.value=u.bumpMap,t(u.bumpMap,h.bumpMapTransform),h.bumpScale.value=u.bumpScale,u.side===tn&&(h.bumpScale.value*=-1)),u.normalMap&&(h.normalMap.value=u.normalMap,t(u.normalMap,h.normalMapTransform),h.normalScale.value.copy(u.normalScale),u.side===tn&&h.normalScale.value.negate()),u.displacementMap&&(h.displacementMap.value=u.displacementMap,t(u.displacementMap,h.displacementMapTransform),h.displacementScale.value=u.displacementScale,h.displacementBias.value=u.displacementBias),u.emissiveMap&&(h.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,h.emissiveMapTransform)),u.specularMap&&(h.specularMap.value=u.specularMap,t(u.specularMap,h.specularMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest);const v=e.get(u),I=v.envMap,E=v.envMapRotation;I&&(h.envMap.value=I,wi.copy(E),wi.x*=-1,wi.y*=-1,wi.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),h.envMapRotation.value.setFromMatrix4(Fm.makeRotationFromEuler(wi)),h.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=u.reflectivity,h.ior.value=u.ior,h.refractionRatio.value=u.refractionRatio),u.lightMap&&(h.lightMap.value=u.lightMap,h.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,h.lightMapTransform)),u.aoMap&&(h.aoMap.value=u.aoMap,h.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,h.aoMapTransform))}function o(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,u.map&&(h.map.value=u.map,t(u.map,h.mapTransform))}function a(h,u){h.dashSize.value=u.dashSize,h.totalSize.value=u.dashSize+u.gapSize,h.scale.value=u.scale}function l(h,u,v,I){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.size.value=u.size*v,h.scale.value=I*.5,u.map&&(h.map.value=u.map,t(u.map,h.uvTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,t(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)}function c(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.rotation.value=u.rotation,u.map&&(h.map.value=u.map,t(u.map,h.mapTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,t(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)}function A(h,u){h.specular.value.copy(u.specular),h.shininess.value=Math.max(u.shininess,1e-4)}function f(h,u){u.gradientMap&&(h.gradientMap.value=u.gradientMap)}function d(h,u){h.metalness.value=u.metalness,u.metalnessMap&&(h.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,h.metalnessMapTransform)),h.roughness.value=u.roughness,u.roughnessMap&&(h.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,h.roughnessMapTransform)),u.envMap&&(h.envMapIntensity.value=u.envMapIntensity)}function g(h,u,v){h.ior.value=u.ior,u.sheen>0&&(h.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),h.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(h.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,h.sheenColorMapTransform)),u.sheenRoughnessMap&&(h.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,h.sheenRoughnessMapTransform))),u.clearcoat>0&&(h.clearcoat.value=u.clearcoat,h.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(h.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,h.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(h.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===tn&&h.clearcoatNormalScale.value.negate())),u.dispersion>0&&(h.dispersion.value=u.dispersion),u.iridescence>0&&(h.iridescence.value=u.iridescence,h.iridescenceIOR.value=u.iridescenceIOR,h.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(h.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,h.iridescenceMapTransform)),u.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),u.transmission>0&&(h.transmission.value=u.transmission,h.transmissionSamplerMap.value=v.texture,h.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(h.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,h.transmissionMapTransform)),h.thickness.value=u.thickness,u.thicknessMap&&(h.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=u.attenuationDistance,h.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(h.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(h.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=u.specularIntensity,h.specularColor.value.copy(u.specularColor),u.specularColorMap&&(h.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,h.specularColorMapTransform)),u.specularIntensityMap&&(h.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,h.specularIntensityMapTransform))}function m(h,u){u.matcap&&(h.matcap.value=u.matcap)}function p(h,u){const v=e.get(u).light;h.referencePosition.value.setFromMatrixPosition(v.matrixWorld),h.nearDistance.value=v.shadow.camera.near,h.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Nm(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,I){const E=I.program;i.uniformBlockBinding(v,E)}function c(v,I){let E=r[v.id];E===void 0&&(m(v),E=A(v),r[v.id]=E,v.addEventListener("dispose",h));const S=I.program;i.updateUBOMapping(v,S);const y=e.render.frame;s[v.id]!==y&&(d(v),s[v.id]=y)}function A(v){const I=f();v.__bindingPointIndex=I;const E=n.createBuffer(),S=v.__size,y=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,S,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,I,E),E}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const I=r[v.id],E=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let y=0,b=E.length;y<b;y++){const w=Array.isArray(E[y])?E[y]:[E[y]];for(let _=0,x=w.length;_<x;_++){const T=w[_];if(g(T,y,_,S)===!0){const R=T.__offset,P=Array.isArray(T.value)?T.value:[T.value];let L=0;for(let H=0;H<P.length;H++){const F=P[H],j=p(F);typeof F=="number"||typeof F=="boolean"?(T.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,R+L,T.__data)):F.isMatrix3?(T.__data[0]=F.elements[0],T.__data[1]=F.elements[1],T.__data[2]=F.elements[2],T.__data[3]=0,T.__data[4]=F.elements[3],T.__data[5]=F.elements[4],T.__data[6]=F.elements[5],T.__data[7]=0,T.__data[8]=F.elements[6],T.__data[9]=F.elements[7],T.__data[10]=F.elements[8],T.__data[11]=0):(F.toArray(T.__data,L),L+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(v,I,E,S){const y=v.value,b=I+"_"+E;if(S[b]===void 0)return typeof y=="number"||typeof y=="boolean"?S[b]=y:S[b]=y.clone(),!0;{const w=S[b];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return S[b]=y,!0}else if(w.equals(y)===!1)return w.copy(y),!0}return!1}function m(v){const I=v.uniforms;let E=0;const S=16;for(let b=0,w=I.length;b<w;b++){const _=Array.isArray(I[b])?I[b]:[I[b]];for(let x=0,T=_.length;x<T;x++){const R=_[x],P=Array.isArray(R.value)?R.value:[R.value];for(let L=0,H=P.length;L<H;L++){const F=P[L],j=p(F),U=E%S,Q=U%j.boundary,V=U+Q;E+=Q,V!==0&&S-V<j.storage&&(E+=S-V),R.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=E,E+=j.storage}}}const y=E%S;return y>0&&(E+=S-y),v.__size=E,v.__cache={},this}function p(v){const I={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(I.boundary=4,I.storage=4):v.isVector2?(I.boundary=8,I.storage=8):v.isVector3||v.isColor?(I.boundary=16,I.storage=12):v.isVector4?(I.boundary=16,I.storage=16):v.isMatrix3?(I.boundary=48,I.storage=48):v.isMatrix4?(I.boundary=64,I.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),I}function h(v){const I=v.target;I.removeEventListener("dispose",h);const E=o.indexOf(I.__bindingPointIndex);o.splice(E,1),n.deleteBuffer(r[I.id]),delete r[I.id],delete s[I.id]}function u(){for(const v in r)n.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:l,update:c,dispose:u}}class Om{constructor(e={}){const{canvas:t=lh(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const m=new Uint32Array(4),p=new Int32Array(4);let h=null,u=null;const v=[],I=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let S=!1;this._outputColorSpace=Zt;let y=0,b=0,w=null,_=-1,x=null;const T=new dt,R=new dt;let P=null;const L=new tt(0);let H=0,F=t.width,j=t.height,U=1,Q=null,V=null;const q=new dt(0,0,F,j),$=new dt(0,0,F,j);let ue=!1;const Re=new Ic;let Oe=!1,Z=!1;const ee=new pt,Ae=new z,Ce=new dt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qe=!1;function At(){return w===null?U:1}let D=i;function Fe(M,G){return t.getContext(M,G)}try{const M={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:A,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${hc}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",re,!1),D===null){const G="webgl2";if(D=Fe(G,M),D===null)throw Fe(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Ge,Ue,ge,st,Ie,Ve,W,le,B,C,O,X,te,J,_e,ae,xe,Me,ie,Ee,He,be,pe,Ye;function N(){Ge=new Kg(D),Ge.init(),be=new Rm(D,Ge),Ue=new Hg(D,Ge,e,be),ge=new bm(D,Ge),Ue.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),st=new Zg(D),Ie=new gm,Ve=new Tm(D,Ge,ge,Ie,Ue,be,st),W=new Vg(E),le=new Yg(E),B=new rd(D),pe=new Gg(D,B),C=new Jg(D,B,st,pe),O=new e0(D,C,B,st),ie=new $g(D,Ue,Ve),ae=new zg(Ie),X=new pm(E,W,le,Ge,Ue,pe,ae),te=new Qm(E,Ie),J=new Em,_e=new Sm(Ge),Me=new Og(E,W,le,ge,O,g,l),xe=new wm(E,O,Ue),Ye=new Nm(D,st,Ue,ge),Ee=new kg(D,Ge,st),He=new jg(D,Ge,st),st.programs=X.programs,E.capabilities=Ue,E.extensions=Ge,E.properties=Ie,E.renderLists=J,E.shadowMap=xe,E.state=ge,E.info=st}N();const oe=new Pm(E,D);this.xr=oe,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const M=Ge.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Ge.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(M){M!==void 0&&(U=M,this.setSize(F,j,!1))},this.getSize=function(M){return M.set(F,j)},this.setSize=function(M,G,Y=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=M,j=G,t.width=Math.floor(M*U),t.height=Math.floor(G*U),Y===!0&&(t.style.width=M+"px",t.style.height=G+"px"),this.setViewport(0,0,M,G)},this.getDrawingBufferSize=function(M){return M.set(F*U,j*U).floor()},this.setDrawingBufferSize=function(M,G,Y){F=M,j=G,U=Y,t.width=Math.floor(M*Y),t.height=Math.floor(G*Y),this.setViewport(0,0,M,G)},this.getCurrentViewport=function(M){return M.copy(T)},this.getViewport=function(M){return M.copy(q)},this.setViewport=function(M,G,Y,K){M.isVector4?q.set(M.x,M.y,M.z,M.w):q.set(M,G,Y,K),ge.viewport(T.copy(q).multiplyScalar(U).round())},this.getScissor=function(M){return M.copy($)},this.setScissor=function(M,G,Y,K){M.isVector4?$.set(M.x,M.y,M.z,M.w):$.set(M,G,Y,K),ge.scissor(R.copy($).multiplyScalar(U).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(M){ge.setScissorTest(ue=M)},this.setOpaqueSort=function(M){Q=M},this.setTransparentSort=function(M){V=M},this.getClearColor=function(M){return M.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(M=!0,G=!0,Y=!0){let K=0;if(M){let k=!1;if(w!==null){const se=w.texture.format;k=se===_c||se===Ec||se===mc}if(k){const se=w.texture.type,me=se===Ze||se===mi||se===ns||se===is||se===pc||se===gc,we=Me.getClearColor(),ve=Me.getClearAlpha(),ke=we.r,ze=we.g,Pe=we.b;me?(m[0]=ke,m[1]=ze,m[2]=Pe,m[3]=ve,D.clearBufferuiv(D.COLOR,0,m)):(p[0]=ke,p[1]=ze,p[2]=Pe,p[3]=ve,D.clearBufferiv(D.COLOR,0,p))}else K|=D.COLOR_BUFFER_BIT}G&&(K|=D.DEPTH_BUFFER_BIT),Y&&(K|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",re,!1),Me.dispose(),J.dispose(),_e.dispose(),Ie.dispose(),W.dispose(),le.dispose(),O.dispose(),pe.dispose(),Ye.dispose(),X.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Tn),oe.removeEventListener("sessionend",Qc),xi.stop()};function fe(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const M=st.autoReset,G=xe.enabled,Y=xe.autoUpdate,K=xe.needsUpdate,k=xe.type;N(),st.autoReset=M,xe.enabled=G,xe.autoUpdate=Y,xe.needsUpdate=K,xe.type=k}function re(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ne(M){const G=M.target;G.removeEventListener("dispose",ne),Be(G)}function Be(M){We(M),Ie.remove(M)}function We(M){const G=Ie.get(M).programs;G!==void 0&&(G.forEach(function(Y){X.releaseProgram(Y)}),M.isShaderMaterial&&X.releaseShaderCache(M))}this.renderBufferDirect=function(M,G,Y,K,k,se){G===null&&(G=he);const me=k.isMesh&&k.matrixWorld.determinant()<0,we=iu(M,G,Y,K,k);ge.setMaterial(K,me);let ve=Y.index,ke=1;if(K.wireframe===!0){if(ve=C.getWireframeAttribute(Y),ve===void 0)return;ke=2}const ze=Y.drawRange,Pe=Y.attributes.position;let et=ze.start*ke,ct=(ze.start+ze.count)*ke;se!==null&&(et=Math.max(et,se.start*ke),ct=Math.min(ct,(se.start+se.count)*ke)),ve!==null?(et=Math.max(et,0),ct=Math.min(ct,ve.count)):Pe!=null&&(et=Math.max(et,0),ct=Math.min(ct,Pe.count));const xt=ct-et;if(xt<0||xt===1/0)return;pe.setup(k,K,we,Y,ve);let gt,ft=Ee;if(ve!==null&&(gt=B.get(ve),ft=He,ft.setIndex(gt)),k.isMesh)K.wireframe===!0?(ge.setLineWidth(K.wireframeLinewidth*At()),ft.setMode(D.LINES)):ft.setMode(D.TRIANGLES);else if(k.isLine){let Qe=K.linewidth;Qe===void 0&&(Qe=1),ge.setLineWidth(Qe*At()),k.isLineSegments?ft.setMode(D.LINES):k.isLineLoop?ft.setMode(D.LINE_LOOP):ft.setMode(D.LINE_STRIP)}else k.isPoints?ft.setMode(D.POINTS):k.isSprite&&ft.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)fs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ft.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))ft.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Qe=k._multiDrawStarts,Et=k._multiDrawCounts,rt=k._multiDrawCount,on=ve?B.get(ve).bytesPerElement:1,Wi=Ie.get(K).currentProgram.getUniforms();for(let an=0;an<rt;an++)Wi.setValue(D,"_gl_DrawID",an),ft.render(Qe[an]/on,Et[an])}else if(k.isInstancedMesh)ft.renderInstances(et,xt,k.count);else if(Y.isInstancedBufferGeometry){const Qe=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Et=Math.min(Y.instanceCount,Qe);ft.renderInstances(et,xt,Et)}else ft.render(et,xt)};function ht(M,G,Y){M.transparent===!0&&M.side===Mn&&M.forceSinglePass===!1?(M.side=tn,M.needsUpdate=!0,Ss(M,G,Y),M.side=gi,M.needsUpdate=!0,Ss(M,G,Y),M.side=Mn):Ss(M,G,Y)}this.compile=function(M,G,Y=null){Y===null&&(Y=M),u=_e.get(Y),u.init(G),I.push(u),Y.traverseVisible(function(k){k.isLight&&k.layers.test(G.layers)&&(u.pushLight(k),k.castShadow&&u.pushShadow(k))}),M!==Y&&M.traverseVisible(function(k){k.isLight&&k.layers.test(G.layers)&&(u.pushLight(k),k.castShadow&&u.pushShadow(k))}),u.setupLights();const K=new Set;return M.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const se=k.material;if(se)if(Array.isArray(se))for(let me=0;me<se.length;me++){const we=se[me];ht(we,Y,k),K.add(we)}else ht(se,Y,k),K.add(se)}),u=I.pop(),K},this.compileAsync=function(M,G,Y=null){const K=this.compile(M,G,Y);return new Promise(k=>{function se(){if(K.forEach(function(me){Ie.get(me).currentProgram.isReady()&&K.delete(me)}),K.size===0){k(M);return}setTimeout(se,10)}Ge.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let ot=null;function Gn(M){ot&&ot(M)}function Tn(){xi.stop()}function Qc(){xi.start()}const xi=new PA;xi.setAnimationLoop(Gn),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(M){ot=M,oe.setAnimationLoop(M),M===null?xi.stop():xi.start()},oe.addEventListener("sessionstart",Tn),oe.addEventListener("sessionend",Qc),this.render=function(M,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(G),G=oe.getCamera()),M.isScene===!0&&M.onBeforeRender(E,M,G,w),u=_e.get(M,I.length),u.init(G),I.push(u),ee.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Re.setFromProjectionMatrix(ee,Qn,G.reversedDepth),Z=this.localClippingEnabled,Oe=ae.init(this.clippingPlanes,Z),h=J.get(M,v.length),h.init(),v.push(h),oe.enabled===!0&&oe.isPresenting===!0){const se=E.xr.getDepthSensingMesh();se!==null&&Oo(se,G,-1/0,E.sortObjects)}Oo(M,G,0,E.sortObjects),h.finish(),E.sortObjects===!0&&h.sort(Q,V),qe=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,qe&&Me.addToRenderList(h,M),this.info.render.frame++,Oe===!0&&ae.beginShadows();const Y=u.state.shadowsArray;xe.render(Y,M,G),Oe===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=h.opaque,k=h.transmissive;if(u.setupLights(),G.isArrayCamera){const se=G.cameras;if(k.length>0)for(let me=0,we=se.length;me<we;me++){const ve=se[me];Oc(K,k,M,ve)}qe&&Me.render(M);for(let me=0,we=se.length;me<we;me++){const ve=se[me];Nc(h,M,ve,ve.viewport)}}else k.length>0&&Oc(K,k,M,G),qe&&Me.render(M),Nc(h,M,G);w!==null&&b===0&&(Ve.updateMultisampleRenderTarget(w),Ve.updateRenderTargetMipmap(w)),M.isScene===!0&&M.onAfterRender(E,M,G),pe.resetDefaultState(),_=-1,x=null,I.pop(),I.length>0?(u=I[I.length-1],Oe===!0&&ae.setGlobalState(E.clippingPlanes,u.state.camera)):u=null,v.pop(),v.length>0?h=v[v.length-1]:h=null};function Oo(M,G,Y,K){if(M.visible===!1)return;if(M.layers.test(G.layers)){if(M.isGroup)Y=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(G);else if(M.isLight)u.pushLight(M),M.castShadow&&u.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Re.intersectsSprite(M)){K&&Ce.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ee);const me=O.update(M),we=M.material;we.visible&&h.push(M,me,we,Y,Ce.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Re.intersectsObject(M))){const me=O.update(M),we=M.material;if(K&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ce.copy(M.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Ce.copy(me.boundingSphere.center)),Ce.applyMatrix4(M.matrixWorld).applyMatrix4(ee)),Array.isArray(we)){const ve=me.groups;for(let ke=0,ze=ve.length;ke<ze;ke++){const Pe=ve[ke],et=we[Pe.materialIndex];et&&et.visible&&h.push(M,me,et,Y,Ce.z,Pe)}}else we.visible&&h.push(M,me,we,Y,Ce.z,null)}}const se=M.children;for(let me=0,we=se.length;me<we;me++)Oo(se[me],G,Y,K)}function Nc(M,G,Y,K){const k=M.opaque,se=M.transmissive,me=M.transparent;u.setupLightsView(Y),Oe===!0&&ae.setGlobalState(E.clippingPlanes,Y),K&&ge.viewport(T.copy(K)),k.length>0&&Is(k,G,Y),se.length>0&&Is(se,G,Y),me.length>0&&Is(me,G,Y),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Oc(M,G,Y,K){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[K.id]===void 0&&(u.state.transmissionRenderTarget[K.id]=new ni(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?Nt:Ze,minFilter:Fn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const se=u.state.transmissionRenderTarget[K.id],me=K.viewport||T;se.setSize(me.z*E.transmissionResolutionScale,me.w*E.transmissionResolutionScale);const we=E.getRenderTarget(),ve=E.getActiveCubeFace(),ke=E.getActiveMipmapLevel();E.setRenderTarget(se),E.getClearColor(L),H=E.getClearAlpha(),H<1&&E.setClearColor(16777215,.5),E.clear(),qe&&Me.render(Y);const ze=E.toneMapping;E.toneMapping=hi;const Pe=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),u.setupLightsView(K),Oe===!0&&ae.setGlobalState(E.clippingPlanes,K),Is(M,Y,K),Ve.updateMultisampleRenderTarget(se),Ve.updateRenderTargetMipmap(se),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let ct=0,xt=G.length;ct<xt;ct++){const gt=G[ct],ft=gt.object,Qe=gt.geometry,Et=gt.material,rt=gt.group;if(Et.side===Mn&&ft.layers.test(K.layers)){const on=Et.side;Et.side=tn,Et.needsUpdate=!0,Gc(ft,Y,K,Qe,Et,rt),Et.side=on,Et.needsUpdate=!0,et=!0}}et===!0&&(Ve.updateMultisampleRenderTarget(se),Ve.updateRenderTargetMipmap(se))}E.setRenderTarget(we,ve,ke),E.setClearColor(L,H),Pe!==void 0&&(K.viewport=Pe),E.toneMapping=ze}function Is(M,G,Y){const K=G.isScene===!0?G.overrideMaterial:null;for(let k=0,se=M.length;k<se;k++){const me=M[k],we=me.object,ve=me.geometry,ke=me.group;let ze=me.material;ze.allowOverride===!0&&K!==null&&(ze=K),we.layers.test(Y.layers)&&Gc(we,G,Y,ve,ze,ke)}}function Gc(M,G,Y,K,k,se){M.onBeforeRender(E,G,Y,K,k,se),M.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),k.onBeforeRender(E,G,Y,K,M,se),k.transparent===!0&&k.side===Mn&&k.forceSinglePass===!1?(k.side=tn,k.needsUpdate=!0,E.renderBufferDirect(Y,G,K,k,M,se),k.side=gi,k.needsUpdate=!0,E.renderBufferDirect(Y,G,K,k,M,se),k.side=Mn):E.renderBufferDirect(Y,G,K,k,M,se),M.onAfterRender(E,G,Y,K,k,se)}function Ss(M,G,Y){G.isScene!==!0&&(G=he);const K=Ie.get(M),k=u.state.lights,se=u.state.shadowsArray,me=k.state.version,we=X.getParameters(M,k.state,se,G,Y),ve=X.getProgramCacheKey(we);let ke=K.programs;K.environment=M.isMeshStandardMaterial?G.environment:null,K.fog=G.fog,K.envMap=(M.isMeshStandardMaterial?le:W).get(M.envMap||K.environment),K.envMapRotation=K.environment!==null&&M.envMap===null?G.environmentRotation:M.envMapRotation,ke===void 0&&(M.addEventListener("dispose",ne),ke=new Map,K.programs=ke);let ze=ke.get(ve);if(ze!==void 0){if(K.currentProgram===ze&&K.lightsStateVersion===me)return Hc(M,we),ze}else we.uniforms=X.getUniforms(M),M.onBeforeCompile(we,E),ze=X.acquireProgram(we,ve),ke.set(ve,ze),K.uniforms=we.uniforms;const Pe=K.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Pe.clippingPlanes=ae.uniform),Hc(M,we),K.needsLights=su(M),K.lightsStateVersion=me,K.needsLights&&(Pe.ambientLightColor.value=k.state.ambient,Pe.lightProbe.value=k.state.probe,Pe.directionalLights.value=k.state.directional,Pe.directionalLightShadows.value=k.state.directionalShadow,Pe.spotLights.value=k.state.spot,Pe.spotLightShadows.value=k.state.spotShadow,Pe.rectAreaLights.value=k.state.rectArea,Pe.ltc_1.value=k.state.rectAreaLTC1,Pe.ltc_2.value=k.state.rectAreaLTC2,Pe.pointLights.value=k.state.point,Pe.pointLightShadows.value=k.state.pointShadow,Pe.hemisphereLights.value=k.state.hemi,Pe.directionalShadowMap.value=k.state.directionalShadowMap,Pe.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Pe.spotShadowMap.value=k.state.spotShadowMap,Pe.spotLightMatrix.value=k.state.spotLightMatrix,Pe.spotLightMap.value=k.state.spotLightMap,Pe.pointShadowMap.value=k.state.pointShadowMap,Pe.pointShadowMatrix.value=k.state.pointShadowMatrix),K.currentProgram=ze,K.uniformsList=null,ze}function kc(M){if(M.uniformsList===null){const G=M.currentProgram.getUniforms();M.uniformsList=eo.seqWithValue(G.seq,M.uniforms)}return M.uniformsList}function Hc(M,G){const Y=Ie.get(M);Y.outputColorSpace=G.outputColorSpace,Y.batching=G.batching,Y.batchingColor=G.batchingColor,Y.instancing=G.instancing,Y.instancingColor=G.instancingColor,Y.instancingMorph=G.instancingMorph,Y.skinning=G.skinning,Y.morphTargets=G.morphTargets,Y.morphNormals=G.morphNormals,Y.morphColors=G.morphColors,Y.morphTargetsCount=G.morphTargetsCount,Y.numClippingPlanes=G.numClippingPlanes,Y.numIntersection=G.numClipIntersection,Y.vertexAlphas=G.vertexAlphas,Y.vertexTangents=G.vertexTangents,Y.toneMapping=G.toneMapping}function iu(M,G,Y,K,k){G.isScene!==!0&&(G=he),Ve.resetTextureUnits();const se=G.fog,me=K.isMeshStandardMaterial?G.environment:null,we=w===null?E.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:ti,ve=(K.isMeshStandardMaterial?le:W).get(K.envMap||me),ke=K.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ze=!!Y.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Pe=!!Y.morphAttributes.position,et=!!Y.morphAttributes.normal,ct=!!Y.morphAttributes.color;let xt=hi;K.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(xt=E.toneMapping);const gt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ft=gt!==void 0?gt.length:0,Qe=Ie.get(K),Et=u.state.lights;if(Oe===!0&&(Z===!0||M!==x)){const Xt=M===x&&K.id===_;ae.setState(K,M,Xt)}let rt=!1;K.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==Et.state.version||Qe.outputColorSpace!==we||k.isBatchedMesh&&Qe.batching===!1||!k.isBatchedMesh&&Qe.batching===!0||k.isBatchedMesh&&Qe.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Qe.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Qe.instancing===!1||!k.isInstancedMesh&&Qe.instancing===!0||k.isSkinnedMesh&&Qe.skinning===!1||!k.isSkinnedMesh&&Qe.skinning===!0||k.isInstancedMesh&&Qe.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Qe.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Qe.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Qe.instancingMorph===!1&&k.morphTexture!==null||Qe.envMap!==ve||K.fog===!0&&Qe.fog!==se||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==ae.numPlanes||Qe.numIntersection!==ae.numIntersection)||Qe.vertexAlphas!==ke||Qe.vertexTangents!==ze||Qe.morphTargets!==Pe||Qe.morphNormals!==et||Qe.morphColors!==ct||Qe.toneMapping!==xt||Qe.morphTargetsCount!==ft)&&(rt=!0):(rt=!0,Qe.__version=K.version);let on=Qe.currentProgram;rt===!0&&(on=Ss(K,G,k));let Wi=!1,an=!1,Br=!1;const _t=on.getUniforms(),gn=Qe.uniforms;if(ge.useProgram(on.program)&&(Wi=!0,an=!0,Br=!0),K.id!==_&&(_=K.id,an=!0),Wi||x!==M){ge.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),_t.setValue(D,"projectionMatrix",M.projectionMatrix),_t.setValue(D,"viewMatrix",M.matrixWorldInverse);const sn=_t.map.cameraPosition;sn!==void 0&&sn.setValue(D,Ae.setFromMatrixPosition(M.matrixWorld)),Ue.logarithmicDepthBuffer&&_t.setValue(D,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&_t.setValue(D,"isOrthographic",M.isOrthographicCamera===!0),x!==M&&(x=M,an=!0,Br=!0)}if(k.isSkinnedMesh){_t.setOptional(D,k,"bindMatrix"),_t.setOptional(D,k,"bindMatrixInverse");const Xt=k.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),_t.setValue(D,"boneTexture",Xt.boneTexture,Ve))}k.isBatchedMesh&&(_t.setOptional(D,k,"batchingTexture"),_t.setValue(D,"batchingTexture",k._matricesTexture,Ve),_t.setOptional(D,k,"batchingIdTexture"),_t.setValue(D,"batchingIdTexture",k._indirectTexture,Ve),_t.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&_t.setValue(D,"batchingColorTexture",k._colorsTexture,Ve));const mn=Y.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&ie.update(k,Y,on),(an||Qe.receiveShadow!==k.receiveShadow)&&(Qe.receiveShadow=k.receiveShadow,_t.setValue(D,"receiveShadow",k.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(gn.envMap.value=ve,gn.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&G.environment!==null&&(gn.envMapIntensity.value=G.environmentIntensity),an&&(_t.setValue(D,"toneMappingExposure",E.toneMappingExposure),Qe.needsLights&&ru(gn,Br),se&&K.fog===!0&&te.refreshFogUniforms(gn,se),te.refreshMaterialUniforms(gn,K,U,j,u.state.transmissionRenderTarget[M.id]),eo.upload(D,kc(Qe),gn,Ve)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(eo.upload(D,kc(Qe),gn,Ve),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&_t.setValue(D,"center",k.center),_t.setValue(D,"modelViewMatrix",k.modelViewMatrix),_t.setValue(D,"normalMatrix",k.normalMatrix),_t.setValue(D,"modelMatrix",k.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Xt=K.uniformsGroups;for(let sn=0,Go=Xt.length;sn<Go;sn++){const vi=Xt[sn];Ye.update(vi,on),Ye.bind(vi,on)}}return on}function ru(M,G){M.ambientLightColor.needsUpdate=G,M.lightProbe.needsUpdate=G,M.directionalLights.needsUpdate=G,M.directionalLightShadows.needsUpdate=G,M.pointLights.needsUpdate=G,M.pointLightShadows.needsUpdate=G,M.spotLights.needsUpdate=G,M.spotLightShadows.needsUpdate=G,M.rectAreaLights.needsUpdate=G,M.hemisphereLights.needsUpdate=G}function su(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(M,G,Y){const K=Ie.get(M);K.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ie.get(M.texture).__webglTexture=G,Ie.get(M.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Y,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,G){const Y=Ie.get(M);Y.__webglFramebuffer=G,Y.__useDefaultFramebuffer=G===void 0};const ou=D.createFramebuffer();this.setRenderTarget=function(M,G=0,Y=0){w=M,y=G,b=Y;let K=!0,k=null,se=!1,me=!1;if(M){const ve=Ie.get(M);if(ve.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(D.FRAMEBUFFER,null),K=!1;else if(ve.__webglFramebuffer===void 0)Ve.setupRenderTarget(M);else if(ve.__hasExternalTextures)Ve.rebindTextures(M,Ie.get(M.texture).__webglTexture,Ie.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Pe=M.depthTexture;if(ve.__boundDepthTexture!==Pe){if(Pe!==null&&Ie.has(Pe)&&(M.width!==Pe.image.width||M.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(M)}}const ke=M.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(me=!0);const ze=Ie.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(ze[G])?k=ze[G][Y]:k=ze[G],se=!0):M.samples>0&&Ve.useMultisampledRTT(M)===!1?k=Ie.get(M).__webglMultisampledFramebuffer:Array.isArray(ze)?k=ze[Y]:k=ze,T.copy(M.viewport),R.copy(M.scissor),P=M.scissorTest}else T.copy(q).multiplyScalar(U).floor(),R.copy($).multiplyScalar(U).floor(),P=ue;if(Y!==0&&(k=ou),ge.bindFramebuffer(D.FRAMEBUFFER,k)&&K&&ge.drawBuffers(M,k),ge.viewport(T),ge.scissor(R),ge.setScissorTest(P),se){const ve=Ie.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,ve.__webglTexture,Y)}else if(me){const ve=G;for(let ke=0;ke<M.textures.length;ke++){const ze=Ie.get(M.textures[ke]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+ke,ze.__webglTexture,Y,ve)}}else if(M!==null&&Y!==0){const ve=Ie.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ve.__webglTexture,Y)}_=-1},this.readRenderTargetPixels=function(M,G,Y,K,k,se,me,we=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Ie.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&me!==void 0&&(ve=ve[me]),ve){ge.bindFramebuffer(D.FRAMEBUFFER,ve);try{const ke=M.textures[we],ze=ke.format,Pe=ke.type;if(!Ue.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=M.width-K&&Y>=0&&Y<=M.height-k&&(M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+we),D.readPixels(G,Y,K,k,be.convert(ze),be.convert(Pe),se))}finally{const ke=w!==null?Ie.get(w).__webglFramebuffer:null;ge.bindFramebuffer(D.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(M,G,Y,K,k,se,me,we=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Ie.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&me!==void 0&&(ve=ve[me]),ve)if(G>=0&&G<=M.width-K&&Y>=0&&Y<=M.height-k){ge.bindFramebuffer(D.FRAMEBUFFER,ve);const ke=M.textures[we],ze=ke.format,Pe=ke.type;if(!Ue.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,et),D.bufferData(D.PIXEL_PACK_BUFFER,se.byteLength,D.STREAM_READ),M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+we),D.readPixels(G,Y,K,k,be.convert(ze),be.convert(Pe),0);const ct=w!==null?Ie.get(w).__webglFramebuffer:null;ge.bindFramebuffer(D.FRAMEBUFFER,ct);const xt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Ah(D,xt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,et),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,se),D.deleteBuffer(et),D.deleteSync(xt),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,G=null,Y=0){const K=Math.pow(2,-Y),k=Math.floor(M.image.width*K),se=Math.floor(M.image.height*K),me=G!==null?G.x:0,we=G!==null?G.y:0;Ve.setTexture2D(M,0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,me,we,k,se),ge.unbindTexture()};const au=D.createFramebuffer(),cu=D.createFramebuffer();this.copyTextureToTexture=function(M,G,Y=null,K=null,k=0,se=null){se===null&&(k!==0?(fs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=k,k=0):se=0);let me,we,ve,ke,ze,Pe,et,ct,xt;const gt=M.isCompressedTexture?M.mipmaps[se]:M.image;if(Y!==null)me=Y.max.x-Y.min.x,we=Y.max.y-Y.min.y,ve=Y.isBox3?Y.max.z-Y.min.z:1,ke=Y.min.x,ze=Y.min.y,Pe=Y.isBox3?Y.min.z:0;else{const mn=Math.pow(2,-k);me=Math.floor(gt.width*mn),we=Math.floor(gt.height*mn),M.isDataArrayTexture?ve=gt.depth:M.isData3DTexture?ve=Math.floor(gt.depth*mn):ve=1,ke=0,ze=0,Pe=0}K!==null?(et=K.x,ct=K.y,xt=K.z):(et=0,ct=0,xt=0);const ft=be.convert(G.format),Qe=be.convert(G.type);let Et;G.isData3DTexture?(Ve.setTexture3D(G,0),Et=D.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ve.setTexture2DArray(G,0),Et=D.TEXTURE_2D_ARRAY):(Ve.setTexture2D(G,0),Et=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);const rt=D.getParameter(D.UNPACK_ROW_LENGTH),on=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Wi=D.getParameter(D.UNPACK_SKIP_PIXELS),an=D.getParameter(D.UNPACK_SKIP_ROWS),Br=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,gt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,gt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ke),D.pixelStorei(D.UNPACK_SKIP_ROWS,ze),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Pe);const _t=M.isDataArrayTexture||M.isData3DTexture,gn=G.isDataArrayTexture||G.isData3DTexture;if(M.isDepthTexture){const mn=Ie.get(M),Xt=Ie.get(G),sn=Ie.get(mn.__renderTarget),Go=Ie.get(Xt.__renderTarget);ge.bindFramebuffer(D.READ_FRAMEBUFFER,sn.__webglFramebuffer),ge.bindFramebuffer(D.DRAW_FRAMEBUFFER,Go.__webglFramebuffer);for(let vi=0;vi<ve;vi++)_t&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ie.get(M).__webglTexture,k,Pe+vi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ie.get(G).__webglTexture,se,xt+vi)),D.blitFramebuffer(ke,ze,me,we,et,ct,me,we,D.DEPTH_BUFFER_BIT,D.NEAREST);ge.bindFramebuffer(D.READ_FRAMEBUFFER,null),ge.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||M.isRenderTargetTexture||Ie.has(M)){const mn=Ie.get(M),Xt=Ie.get(G);ge.bindFramebuffer(D.READ_FRAMEBUFFER,au),ge.bindFramebuffer(D.DRAW_FRAMEBUFFER,cu);for(let sn=0;sn<ve;sn++)_t?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,mn.__webglTexture,k,Pe+sn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,mn.__webglTexture,k),gn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Xt.__webglTexture,se,xt+sn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Xt.__webglTexture,se),k!==0?D.blitFramebuffer(ke,ze,me,we,et,ct,me,we,D.COLOR_BUFFER_BIT,D.NEAREST):gn?D.copyTexSubImage3D(Et,se,et,ct,xt+sn,ke,ze,me,we):D.copyTexSubImage2D(Et,se,et,ct,ke,ze,me,we);ge.bindFramebuffer(D.READ_FRAMEBUFFER,null),ge.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else gn?M.isDataTexture||M.isData3DTexture?D.texSubImage3D(Et,se,et,ct,xt,me,we,ve,ft,Qe,gt.data):G.isCompressedArrayTexture?D.compressedTexSubImage3D(Et,se,et,ct,xt,me,we,ve,ft,gt.data):D.texSubImage3D(Et,se,et,ct,xt,me,we,ve,ft,Qe,gt):M.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,se,et,ct,me,we,ft,Qe,gt.data):M.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,se,et,ct,gt.width,gt.height,ft,gt.data):D.texSubImage2D(D.TEXTURE_2D,se,et,ct,me,we,ft,Qe,gt);D.pixelStorei(D.UNPACK_ROW_LENGTH,rt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,on),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Wi),D.pixelStorei(D.UNPACK_SKIP_ROWS,an),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Br),se===0&&G.generateMipmaps&&D.generateMipmap(Et),ge.unbindTexture()},this.initRenderTarget=function(M){Ie.get(M).__webglFramebuffer===void 0&&Ve.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ve.setTextureCube(M,0):M.isData3DTexture?Ve.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ve.setTexture2DArray(M,0):Ve.setTexture2D(M,0),ge.unbindTexture()},this.resetState=function(){y=0,b=0,w=null,ge.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}class Gm{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(e){if(!this.workers[e]){const t=this.workerCreator();t.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){const i=this.workersResolve[e];if(i&&i(t),this.queue.length){const{resolve:r,msg:s,transfer:o}=this.queue.shift();this.workersResolve[e]=r,this.workers[e].postMessage(s,o)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(i=>{const r=this._getIdleWorker();r!==-1?(this._initWorker(r),this.workerStatus|=1<<r,this.workersResolve[r]=i,this.workers[r].postMessage(e,t)):this.queue.push({resolve:i,msg:e,transfer:t})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}}const km=0,zl=2,Hm=1,Vl=2,zm=0,Vm=1,Wm=10,qm=0,GA=9,kA=15,HA=16,zA=22,VA=37,WA=43,qA=76,XA=83,YA=97,KA=100,JA=103,jA=109,ZA=122,$A=123,ef=131,tf=132,nf=133,rf=134,sf=137,of=138,af=139,cf=140,lf=141,Af=142,ff=145,uf=146,hf=148,df=152,pf=157,gf=158,mf=165,Ef=166,_f=1000054e3,xf=1000054001,vf=1000054004,Cf=1000054005,bc=1000066e3,If=1000066004;class Pr{constructor(e,t,i,r){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(e.buffer,e.byteOffset+t,i),this._littleEndian=r,this._offset=0}_nextUint8(){const e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){const e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){const e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){const e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){const e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint8Array(e){const t=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,e);return this._offset+=e,t}_skip(e){return this._offset+=e,this}_scan(e,t=0){const i=this._offset;let r=0;for(;this._dataView.getUint8(this._offset)!==t&&r<e;)r++,this._offset++;return r<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+i,r)}}const Yt=[171,75,84,88,32,50,48,187,13,10,26,10];function Wl(n){return new TextDecoder().decode(n)}function Xm(n){const e=new Uint8Array(n.buffer,n.byteOffset,Yt.length);if(e[0]!==Yt[0]||e[1]!==Yt[1]||e[2]!==Yt[2]||e[3]!==Yt[3]||e[4]!==Yt[4]||e[5]!==Yt[5]||e[6]!==Yt[6]||e[7]!==Yt[7]||e[8]!==Yt[8]||e[9]!==Yt[9]||e[10]!==Yt[10]||e[11]!==Yt[11])throw new Error("Missing KTX 2.0 identifier.");const t={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},i=17*Uint32Array.BYTES_PER_ELEMENT,r=new Pr(n,Yt.length,i,!0);t.vkFormat=r._nextUint32(),t.typeSize=r._nextUint32(),t.pixelWidth=r._nextUint32(),t.pixelHeight=r._nextUint32(),t.pixelDepth=r._nextUint32(),t.layerCount=r._nextUint32(),t.faceCount=r._nextUint32(),t.levelCount=r._nextUint32(),t.supercompressionScheme=r._nextUint32();const s=r._nextUint32(),o=r._nextUint32(),a=r._nextUint32(),l=r._nextUint32(),c=r._nextUint64(),A=r._nextUint64(),f=3*Math.max(t.levelCount,1)*8,d=new Pr(n,Yt.length+i,f,!0);for(let q=0,$=Math.max(t.levelCount,1);q<$;q++)t.levels.push({levelData:new Uint8Array(n.buffer,n.byteOffset+d._nextUint64(),d._nextUint64()),uncompressedByteLength:d._nextUint64()});const g=new Pr(n,s,o,!0);g._skip(4);const m=g._nextUint16(),p=g._nextUint16(),h=g._nextUint16(),u=g._nextUint16(),v={vendorId:m,descriptorType:p,versionNumber:h,colorModel:g._nextUint8(),colorPrimaries:g._nextUint8(),transferFunction:g._nextUint8(),flags:g._nextUint8(),texelBlockDimension:[g._nextUint8(),g._nextUint8(),g._nextUint8(),g._nextUint8()],bytesPlane:[g._nextUint8(),g._nextUint8(),g._nextUint8(),g._nextUint8(),g._nextUint8(),g._nextUint8(),g._nextUint8(),g._nextUint8()],samples:[]},I=(u/4-6)/4;for(let q=0;q<I;q++){const $={bitOffset:g._nextUint16(),bitLength:g._nextUint8(),channelType:g._nextUint8(),samplePosition:[g._nextUint8(),g._nextUint8(),g._nextUint8(),g._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&$.channelType?($.sampleLower=g._nextInt32(),$.sampleUpper=g._nextInt32()):($.sampleLower=g._nextUint32(),$.sampleUpper=g._nextUint32()),v.samples[q]=$}t.dataFormatDescriptor.length=0,t.dataFormatDescriptor.push(v);const E=new Pr(n,a,l,!0);for(;E._offset<l;){const q=E._nextUint32(),$=E._scan(q),ue=Wl($);if(t.keyValue[ue]=E._nextUint8Array(q-$.byteLength-1),ue.match(/^ktx/i)){const Re=Wl(t.keyValue[ue]);t.keyValue[ue]=Re.substring(0,Re.lastIndexOf("\0"))}E._skip(q%4?4-q%4:0)}if(A<=0)return t;const S=new Pr(n,c,A,!0),y=S._nextUint16(),b=S._nextUint16(),w=S._nextUint32(),_=S._nextUint32(),x=S._nextUint32(),T=S._nextUint32(),R=[];for(let q=0,$=Math.max(t.levelCount,1);q<$;q++)R.push({imageFlags:S._nextUint32(),rgbSliceByteOffset:S._nextUint32(),rgbSliceByteLength:S._nextUint32(),alphaSliceByteOffset:S._nextUint32(),alphaSliceByteLength:S._nextUint32()});const P=c+S._offset,L=P+w,H=L+_,F=H+x,j=new Uint8Array(n.buffer,n.byteOffset+P,w),U=new Uint8Array(n.buffer,n.byteOffset+L,_),Q=new Uint8Array(n.buffer,n.byteOffset+H,x),V=new Uint8Array(n.buffer,n.byteOffset+F,T);return t.globalData={endpointCount:y,selectorCount:b,imageDescs:R,endpointsData:j,selectorsData:U,tablesData:Q,extendedData:V},t}let ma,Yn,ic;const Ea={env:{emscripten_notify_memory_growth:function(n){ic=new Uint8Array(Yn.exports.memory.buffer)}}};class Ym{init(){return ma||(ma=typeof fetch<"u"?fetch("data:application/wasm;base64,"+ql).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,Ea)).then(this._init):WebAssembly.instantiate(Buffer.from(ql,"base64"),Ea).then(this._init),ma)}_init(e){Yn=e.instance,Ea.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!Yn)throw new Error("ZSTDDecoder: Await .init() before decoding.");const i=e.byteLength,r=Yn.exports.malloc(i);ic.set(e,r),t=t||Number(Yn.exports.ZSTD_findDecompressedSize(r,i));const s=Yn.exports.malloc(t),o=Yn.exports.ZSTD_decompress(s,t,r,i),a=ic.slice(s,s+o);return Yn.exports.free(r),Yn.exports.free(s),a}}const ql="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",Km="display-p3",Jm="display-p3-linear";({...it.spaces[Zt]});const _a=new WeakMap;let xa=0,va;class xn extends Lo{constructor(e){super(e),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Gm,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(e){return this.transcoderPath=e,this}setWorkerLimit(e){return this.workerPool.setWorkerLimit(e),this}async detectSupportAsync(e){return this.workerConfig={astcSupported:await e.hasFeatureAsync("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:await e.hasFeatureAsync("texture-compression-etc2"),etc2Supported:await e.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await e.hasFeatureAsync("texture-compression-bc"),bptcSupported:await e.hasFeatureAsync("texture-compression-bc"),pvrtcSupported:await e.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(e){return e.isWebGPURenderer===!0?this.workerConfig={astcSupported:e.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:e.hasFeature("texture-compression-etc2"),etc2Supported:e.hasFeature("texture-compression-etc2"),dxtSupported:e.hasFeature("texture-compression-bc"),bptcSupported:e.hasFeature("texture-compression-bc"),pvrtcSupported:e.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:e.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:e.extensions.has("WEBGL_compressed_texture_astc")&&e.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:e.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:e.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:e.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:e.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:e.extensions.has("WEBGL_compressed_texture_pvrtc")||e.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){const e=new $s(this.manager);e.setPath(this.transcoderPath),e.setWithCredentials(this.withCredentials);const t=e.loadAsync("basis_transcoder.js"),i=new $s(this.manager);i.setPath(this.transcoderPath),i.setResponseType("arraybuffer"),i.setWithCredentials(this.withCredentials);const r=i.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([t,r]).then(([s,o])=>{const a=xn.BasisWorker.toString(),l=["/* constants */","let _EngineFormat = "+JSON.stringify(xn.EngineFormat),"let _EngineType = "+JSON.stringify(xn.EngineType),"let _TranscoderFormat = "+JSON.stringify(xn.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(xn.BasisFormat),"/* basis_transcoder.js */",s,"/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([l])),this.transcoderBinary=o,this.workerPool.setWorkerCreator(()=>{const c=new Worker(this.workerSourceURL),A=this.transcoderBinary.slice(0);return c.postMessage({type:"init",config:this.workerConfig,transcoderBinary:A},[A]),c})}),xa>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),xa++}return this.transcoderPending}load(e,t,i,r){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");const s=new $s(this.manager);s.setPath(this.path),s.setCrossOrigin(this.crossOrigin),s.setWithCredentials(this.withCredentials),s.setResponseType("arraybuffer"),s.load(e,o=>{this.parse(o,t,r)},i,r)}parse(e,t,i){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(_a.has(e))return _a.get(e).promise.then(t).catch(i);this._createTexture(e).then(r=>t?t(r):null).catch(i)}_createTextureFrom(e,t){const{type:i,error:r,data:{faces:s,width:o,height:a,format:l,type:c,dfdFlags:A}}=e;if(i==="error")return Promise.reject(r);let f;if(t.faceCount===6)f=new Vh(s,l,c);else{const d=s[0].mipmaps;f=t.layerCount>1?new zh(d,o,a,t.layerCount,l,c):new Do(d,o,a,l,c)}return f.minFilter=s[0].mipmaps.length===1?yt:Fn,f.magFilter=yt,f.generateMipmaps=!1,f.needsUpdate=!0,f.colorSpace=Sf(t),f.premultiplyAlpha=!!(A&Hm),f}async _createTexture(e,t={}){const i=Xm(new Uint8Array(e)),r=i.vkFormat===bc&&i.dataFormatDescriptor[0].colorModel===167;if(!(i.vkFormat===qm||r&&!this.workerConfig.astcHDRSupported))return Zm(i);const o=t,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:e,taskConfig:o},[e])).then(l=>this._createTextureFrom(l.data,i));return _a.set(e,{promise:a}),a}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),xa--}}xn.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};xn.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};xn.EngineFormat={RGBAFormat:Dt,RGBA_ASTC_4x4_Format:Gi,RGB_BPTC_UNSIGNED_Format:fo,RGBA_BPTC_Format:xr,RGBA_ETC2_EAC_Format:ls,RGBA_PVRTC_4BPPV1_Format:_r,RGBA_S3TC_DXT5_Format:Xr,RGB_ETC1_Format:Ao,RGB_ETC2_Format:cs,RGB_PVRTC_4BPPV1_Format:lo,RGBA_S3TC_DXT1_Format:Oi};xn.EngineType={UnsignedByteType:Ze,HalfFloatType:Nt,FloatType:Rt};xn.BasisWorker=function(){let n,e,t;const i=_EngineFormat,r=_EngineType,s=_TranscoderFormat,o=_BasisFormat;self.addEventListener("message",function(m){const p=m.data;switch(p.type){case"init":n=p.config,a(p.transcoderBinary);break;case"transcode":e.then(()=>{try{const{faces:h,buffers:u,width:v,height:I,hasAlpha:E,format:S,type:y,dfdFlags:b}=l(p.buffer);self.postMessage({type:"transcode",id:p.id,data:{faces:h,width:v,height:I,hasAlpha:E,format:S,type:y,dfdFlags:b}},u)}catch(h){console.error(h),self.postMessage({type:"error",id:p.id,error:h.message})}});break}});function a(m){e=new Promise(p=>{t={wasmBinary:m,onRuntimeInitialized:p},BASIS(t)}).then(()=>{t.initializeBasis(),t.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function l(m){const p=new t.KTX2File(new Uint8Array(m));function h(){p.close(),p.delete()}if(!p.isValid())throw h(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let u;if(p.isUASTC())u=o.UASTC;else if(p.isETC1S())u=o.ETC1S;else if(p.isHDR())u=o.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");const v=p.getWidth(),I=p.getHeight(),E=p.getLayers()||1,S=p.getLevels(),y=p.getFaces(),b=p.getHasAlpha(),w=p.getDFDFlags(),{transcoderFormat:_,engineFormat:x,engineType:T}=f(u,v,I,b);if(!v||!I||!S)throw h(),new Error("THREE.KTX2Loader:	Invalid texture");if(!p.startTranscoding())throw h(),new Error("THREE.KTX2Loader: .startTranscoding failed");const R=[],P=[];for(let L=0;L<y;L++){const H=[];for(let F=0;F<S;F++){const j=[];let U,Q;for(let q=0;q<E;q++){const $=p.getImageLevelInfo(F,q,L);L===0&&F===0&&q===0&&($.origWidth%4!==0||$.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),S>1?(U=$.origWidth,Q=$.origHeight):(U=$.width,Q=$.height);let ue=new Uint8Array(p.getImageTranscodedSizeInBytes(F,q,0,_));const Re=p.transcodeImage(ue,F,q,L,_,0,-1,-1);if(T===r.HalfFloatType&&(ue=new Uint16Array(ue.buffer,ue.byteOffset,ue.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!Re)throw h(),new Error("THREE.KTX2Loader: .transcodeImage failed.");j.push(ue)}const V=g(j);H.push({data:V,width:U,height:Q}),P.push(V.buffer)}R.push({mipmaps:H,width:v,height:I,format:x,type:T})}return h(),{faces:R,buffers:P,width:v,height:I,hasAlpha:b,dfdFlags:w,format:x,type:T}}const c=[{if:"astcSupported",basisFormat:[o.UASTC],transcoderFormat:[s.ASTC_4x4,s.ASTC_4x4],engineFormat:[i.RGBA_ASTC_4x4_Format,i.RGBA_ASTC_4x4_Format],engineType:[r.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[s.BC7_M5,s.BC7_M5],engineFormat:[i.RGBA_BPTC_Format,i.RGBA_BPTC_Format],engineType:[r.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[s.BC1,s.BC3],engineFormat:[i.RGBA_S3TC_DXT1_Format,i.RGBA_S3TC_DXT5_Format],engineType:[r.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[s.ETC1,s.ETC2],engineFormat:[i.RGB_ETC2_Format,i.RGBA_ETC2_EAC_Format],engineType:[r.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[s.ETC1],engineFormat:[i.RGB_ETC1_Format],engineType:[r.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[s.PVRTC1_4_RGB,s.PVRTC1_4_RGBA],engineFormat:[i.RGB_PVRTC_4BPPV1_Format,i.RGBA_PVRTC_4BPPV1_Format],engineType:[r.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[o.UASTC_HDR],transcoderFormat:[s.BC6H],engineFormat:[i.RGB_BPTC_UNSIGNED_Format],engineType:[r.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[s.RGBA32,s.RGBA32],engineFormat:[i.RGBAFormat,i.RGBAFormat],engineType:[r.UnsignedByteType,r.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[s.RGBA_HALF],engineFormat:[i.RGBAFormat],engineType:[r.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],A={[o.ETC1S]:c.filter(m=>m.basisFormat.includes(o.ETC1S)).sort((m,p)=>m.priorityUASTC-p.priorityUASTC),[o.UASTC]:c.filter(m=>m.basisFormat.includes(o.UASTC)).sort((m,p)=>m.priorityUASTC-p.priorityUASTC),[o.UASTC_HDR]:c.filter(m=>m.basisFormat.includes(o.UASTC_HDR)).sort((m,p)=>m.priorityHDR-p.priorityHDR)};function f(m,p,h,u){const v=A[m];for(let I=0;I<v.length;I++){const E=v[I];if(E.if&&!n[E.if]||!E.basisFormat.includes(m)||u&&E.transcoderFormat.length<2||E.needsPowerOfTwo&&!(d(p)&&d(h)))continue;const S=E.transcoderFormat[u?1:0],y=E.engineFormat[u?1:0],b=E.engineType[0];return{transcoderFormat:S,engineFormat:y,engineType:b}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function d(m){return m<=2?!0:(m&m-1)===0&&m!==0}function g(m){if(m.length===1)return m[0];let p=0;for(let v=0;v<m.length;v++){const I=m[v];p+=I.byteLength}const h=new Uint8Array(p);let u=0;for(let v=0;v<m.length;v++){const I=m[v];h.set(I,u),u+=I.byteLength}return h}};const jm=new Set([Dt,rs,Pi,Ai]),Ca={[jA]:Dt,[JA]:Pi,[KA]:Ai,[YA]:Dt,[XA]:Pi,[qA]:Ai,[WA]:Dt,[VA]:Dt,[zA]:Pi,[HA]:Pi,[kA]:Ai,[GA]:Ai,[$A]:rs,[ZA]:rs,[df]:ls,[hf]:cs,[bc]:Gi,[gf]:Gi,[pf]:Gi,[If]:pr,[Ef]:pr,[mf]:pr,[rf]:Oi,[nf]:Oi,[tf]:hr,[ef]:hr,[of]:dr,[sf]:dr,[cf]:ho,[af]:uo,[Af]:go,[lf]:po,[uf]:xr,[ff]:xr,[Cf]:_r,[xf]:_r,[vf]:as,[_f]:as},ar={[jA]:Rt,[JA]:Rt,[KA]:Rt,[YA]:Nt,[XA]:Nt,[qA]:Nt,[WA]:Ze,[VA]:Ze,[zA]:Ze,[HA]:Ze,[kA]:Ze,[GA]:Ze,[$A]:bo,[ZA]:To,[df]:Ze,[hf]:Ze,[bc]:Nt,[gf]:Ze,[pf]:Ze,[If]:Nt,[Ef]:Ze,[mf]:Ze,[rf]:Ze,[nf]:Ze,[tf]:Ze,[ef]:Ze,[of]:Ze,[sf]:Ze,[cf]:Ze,[af]:Ze,[Af]:Ze,[lf]:Ze,[uf]:Ze,[ff]:Ze,[Cf]:Ze,[xf]:Ze,[vf]:Ze,[_f]:Ze};async function Zm(n){const{vkFormat:e}=n;if(Ca[e]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+e);ar[e]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+e);let t;n.supercompressionScheme===zl&&(va||(va=new Promise(async o=>{const a=new Ym;await a.init(),o(a)})),t=await va);const i=[];for(let o=0;o<n.levels.length;o++){const a=Math.max(1,n.pixelWidth>>o),l=Math.max(1,n.pixelHeight>>o),c=n.pixelDepth?Math.max(1,n.pixelDepth>>o):0,A=n.levels[o];let f;if(n.supercompressionScheme===km)f=A.levelData;else if(n.supercompressionScheme===zl)f=t.decode(A.levelData,A.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let d;ar[e]===Rt?d=new Float32Array(f.buffer,f.byteOffset,f.byteLength/Float32Array.BYTES_PER_ELEMENT):ar[e]===Nt?d=new Uint16Array(f.buffer,f.byteOffset,f.byteLength/Uint16Array.BYTES_PER_ELEMENT):ar[e]===bo||ar[e]===To?d=new Uint32Array(f.buffer,f.byteOffset,f.byteLength/Uint32Array.BYTES_PER_ELEMENT):d=f,i.push({data:d,width:a,height:l,depth:c})}const r=n.levelCount===0||i.length>1;let s;if(jm.has(Ca[e]))s=n.pixelDepth===0?new Ro(i[0].data,n.pixelWidth,n.pixelHeight):new SA(i[0].data,n.pixelWidth,n.pixelHeight,n.pixelDepth),s.minFilter=r?pA:nn,s.magFilter=nn,s.generateMipmaps=n.levelCount===0;else{if(n.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");s=new Do(i,n.pixelWidth,n.pixelHeight),s.minFilter=r?Fn:yt,s.magFilter=yt}return s.mipmaps=i,s.type=ar[e],s.format=Ca[e],s.colorSpace=Sf(n),s.needsUpdate=!0,Promise.resolve(s)}function Sf(n){const e=n.dataFormatDescriptor[0];return e.colorPrimaries===Vm?e.transferFunction===Vl?Zt:ti:e.colorPrimaries===Wm?e.transferFunction===Vl?Km:Jm:(e.colorPrimaries===zm||console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${e.colorPrimaries}"`),Un)}class $m extends Jh{constructor(e){super(e),this.type=Nt}parse(e){const o=function(w,_){switch(w){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(_||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(_||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(_||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(_||""))}},f=function(w,_,x){_=_||1024;let R=w.pos,P=-1,L=0,H="",F=String.fromCharCode.apply(null,new Uint16Array(w.subarray(R,R+128)));for(;0>(P=F.indexOf(`
`))&&L<_&&R<w.byteLength;)H+=F,L+=F.length,R+=128,F+=String.fromCharCode.apply(null,new Uint16Array(w.subarray(R,R+128)));return-1<P?(w.pos+=L+P+1,H+F.slice(0,P)):!1},d=function(w){const _=/^#\?(\S+)/,x=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,T=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*FORMAT=(\S+)\s*$/,P=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,L={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let H,F;for((w.pos>=w.byteLength||!(H=f(w)))&&o(1,"no header found"),(F=H.match(_))||o(3,"bad initial token"),L.valid|=1,L.programtype=F[1],L.string+=H+`
`;H=f(w),H!==!1;){if(L.string+=H+`
`,H.charAt(0)==="#"){L.comments+=H+`
`;continue}if((F=H.match(x))&&(L.gamma=parseFloat(F[1])),(F=H.match(T))&&(L.exposure=parseFloat(F[1])),(F=H.match(R))&&(L.valid|=2,L.format=F[1]),(F=H.match(P))&&(L.valid|=4,L.height=parseInt(F[1],10),L.width=parseInt(F[2],10)),L.valid&2&&L.valid&4)break}return L.valid&2||o(3,"missing format specifier"),L.valid&4||o(3,"missing image size specifier"),L},g=function(w,_,x){const T=_;if(T<8||T>32767||w[0]!==2||w[1]!==2||w[2]&128)return new Uint8Array(w);T!==(w[2]<<8|w[3])&&o(3,"wrong scanline width");const R=new Uint8Array(4*_*x);R.length||o(4,"unable to allocate buffer space");let P=0,L=0;const H=4*T,F=new Uint8Array(4),j=new Uint8Array(H);let U=x;for(;U>0&&L<w.byteLength;){L+4>w.byteLength&&o(1),F[0]=w[L++],F[1]=w[L++],F[2]=w[L++],F[3]=w[L++],(F[0]!=2||F[1]!=2||(F[2]<<8|F[3])!=T)&&o(3,"bad rgbe scanline format");let Q=0,V;for(;Q<H&&L<w.byteLength;){V=w[L++];const $=V>128;if($&&(V-=128),(V===0||Q+V>H)&&o(3,"bad scanline data"),$){const ue=w[L++];for(let Re=0;Re<V;Re++)j[Q++]=ue}else j.set(w.subarray(L,L+V),Q),Q+=V,L+=V}const q=T;for(let $=0;$<q;$++){let ue=0;R[P]=j[$+ue],ue+=T,R[P+1]=j[$+ue],ue+=T,R[P+2]=j[$+ue],ue+=T,R[P+3]=j[$+ue],P+=4}U--}return R},m=function(w,_,x,T){const R=w[_+3],P=Math.pow(2,R-128)/255;x[T+0]=w[_+0]*P,x[T+1]=w[_+1]*P,x[T+2]=w[_+2]*P,x[T+3]=1},p=function(w,_,x,T){const R=w[_+3],P=Math.pow(2,R-128)/255;x[T+0]=Us.toHalfFloat(Math.min(w[_+0]*P,65504)),x[T+1]=Us.toHalfFloat(Math.min(w[_+1]*P,65504)),x[T+2]=Us.toHalfFloat(Math.min(w[_+2]*P,65504)),x[T+3]=Us.toHalfFloat(1)},h=new Uint8Array(e);h.pos=0;const u=d(h),v=u.width,I=u.height,E=g(h.subarray(h.pos),v,I);let S,y,b;switch(this.type){case Rt:b=E.length/4;const w=new Float32Array(b*4);for(let x=0;x<b;x++)m(E,x*4,w,x*4);S=w,y=Rt;break;case Nt:b=E.length/4;const _=new Uint16Array(b*4);for(let x=0;x<b;x++)p(E,x*4,_,x*4);S=_,y=Nt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:v,height:I,data:S,header:u.string,gamma:u.gamma,exposure:u.exposure,type:y}}setDataType(e){return this.type=e,this}load(e,t,i,r){function s(o,a){switch(o.type){case Rt:case Nt:o.colorSpace=ti,o.minFilter=yt,o.magFilter=yt,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,s,i,r)}}const Ia="./sample-assets/",e1=()=>new Promise(n=>requestAnimationFrame(n));async function t1(n,e){const t=await fetch(Ia+"index.json",{cache:"no-cache"});if(!t.ok)throw Error("未找到样板区资源清单");const i=await t.json(),s=await globalThis.caches?.open("huayuan-town-b").catch(()=>null),o=new Map,a=new Map,l={network:0,cached:0,hits:0,released:0,ktx:0},c=v=>Ia+v+"?v="+i.files[v].v;if(s){const v=new Set(Object.keys(i.files).map(I=>new URL(c(I),location.href).href));s.keys().then(I=>Promise.all(I.filter(E=>!v.has(E.url)).map(E=>s.delete(E)))).catch(()=>{})}const A=new xn().setTranscoderPath(Ia).setWorkerLimit(e?1:2).detectSupport(n);async function f(v){return o.has(v)||o.set(v,(async()=>{const I=c(v);let E=await s?.match(I).catch(()=>null);if(E)l.hits++,l.cached+=i.files[v].bytes;else{if(E=await fetch(I),!E.ok)throw Error(v+" 加载失败 "+E.status);l.network+=i.files[v].bytes,s&&s.put(I,E.clone()).catch(()=>{})}const S=await E.arrayBuffer();if(S.byteLength!==i.files[v].bytes)throw await s?.delete(I),Error("文件不完整 "+v);return S})().finally(()=>o.delete(v))),o.get(v)}let d=0,g=Promise.resolve();function m(v){const I=g.then(async()=>(performance.now()-d>3&&(await e1(),d=performance.now()),v()));return g=I.catch(()=>{}),I}function p(v){const{name:I,flip:E=!0,space:S="",wrap:y=[1e3,1e3],repeat:b=[1,1],offset:w=[0,0]}=v,_=JSON.stringify([I,E,S,y,b,w]);let x=a.get(_);return x||(x={refs:0,bytes:0},a.set(_,x),x.ready=(async()=>{const T=await f(I);let R;if(I.endsWith(".ktx2"))R=await new Promise((P,L)=>A.parse(T,P,L)),l.ktx++,x.bytes=R.mipmaps.reduce((P,L)=>P+L.data.byteLength,0);else if(I.endsWith(".hdr")){const P=new $m().parse(T);R=new Ro(P.data,P.width,P.height,Dt,P.type),R.mapping=co,R.minFilter=R.magFilter=yt,R.flipY=!0,R.colorSpace=ti,x.bytes=P.data.byteLength}else{const P=await createImageBitmap(new Blob([T]),{imageOrientation:E?"flipY":"none",premultiplyAlpha:"none",colorSpaceConversion:"none"});R=new Gt(P),R.flipY=!1,x.bytes=Math.round(P.width*P.height*16/3)}return I.endsWith(".hdr")||(R.wrapS=y[0],R.wrapT=y[1],R.colorSpace=S,R.repeat.set(...b),R.offset.set(...w),R.anisotropy=Math.min(e?4:8,n.capabilities.getMaxAnisotropy())),R.name=I,R.needsUpdate=!0,await m(()=>n.initTexture(R)),R})()),x.refs++,{ready:x.ready,release:()=>{--x.refs===0&&(a.delete(_),x.ready.then(T=>{T.dispose(),T.image?.close?.()}).catch(()=>{}))}}}const h=(v,I={})=>p({name:v,...I}).ready;function u(){return[...a.values()].reduce((v,I)=>v+I.bytes,0)}return{index:i,read:f,acquire:p,fixed:h,enqueue:m,memory:u,count:l}}const Tc=new Worker(new URL(""+new URL("mesh-worker-CfMsGQWZ.js",import.meta.url).href,import.meta.url),{type:"module"});let n1=0;const us=new Map;Tc.onmessage=({data:{id:n,value:e,error:t}})=>{const i=us.get(n);us.delete(n),t?i.reject(Error(t)):i.resolve(e)};Tc.onerror=n=>{for(const{reject:e}of us.values())e(Error(n.message));us.clear()};async function yf(n,e){const t=n1++,i=await new Promise((s,o)=>{us.set(t,{resolve:s,reject:o}),Tc.postMessage({id:t,buffer:n},[n])}),r=[];for(const{indices:s,pos:o,normal:a,color:l,uv:c,finish:A}of i.geometry)await e.enqueue(()=>{const f=new pn;f.setIndex(new Qt(s,1)),f.setAttribute("position",new Qt(o,3)),f.setAttribute("normal",new Qt(a,3,!0)),c&&f.setAttribute("uv",new Qt(c,2)),l&&f.setAttribute("color",new Qt(l,3,!0)),A&&f.setAttribute("finish",new Qt(A,2,!0)),f.computeBoundingBox(),f.computeBoundingSphere(),r.push(f)});return{...i,geometry:r}}const i1=["wetfront-albedo","powder-normal","rainbead-normal","frostfern-albedo"],r1=n=>vA.clamp(n,0,1),Ys=(n,e,t)=>n+Math.sign(e-n)*Math.min(Math.abs(e-n),t),s1=`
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
`,rc=`uniform int wxCount;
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
`,o1=`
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
${rc}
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
`,a1=`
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
`,c1=`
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
`,l1=`
  if(wxCover>0.||wxWet>0.||wxGlaze>0.){
    float facing=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
    float sheen=wxWet*(1.-wxCover)*(.022+.27*pow(facing,3.)+.073*wxWetPool);
    outgoingLight+=vec3(.53,.73,.91)*(sheen+wxGlaze);
    if(wxOpen>.5||wxGlass>.5)
      outgoingLight=mix(outgoingLight,vec3(.63,.79,.92),wxIce*.73);
  }
`;function A1(){const n=new dt(0,0,0,0),e={value:0},t={value:1},i={value:0},r=Array.from({length:6},()=>new dt),s=Array.from({length:6},()=>new dt),o={wxState:{value:n},wxSeconds:e,wxExposure:t,wxPool:{value:null},wxDrops:{value:null},wxGrain:{value:null},wxFrost:{value:null},wxCount:i,wxBox:{value:r},wxOpening:{value:s}};let a="sun",l=1;function c(p,h=1){if(!["sun","rain","snow"].includes(p)||!Number.isFinite(h))throw Error("无效天气");a=p,l=r1(h)}function A(p){t.value={outside:1,edge:.36,inside:0}[p]}function f(p){if(p.length>r.length)throw Error("每个可见分区最多支持 6 组遮挡");i.value=p.length,p.forEach(({center:h,halfSize:u,roofY:v,opening:I},E)=>{r[E].set(...h,...u),s[E].set(...I??[0,0,0],v)})}function d(p){const h=Math.max(0,p);if(!Number.isFinite(h))throw Error("时间间隔必须为有限数值");e.value+=h;const u=a==="rain"?l:0,v=a==="snow"?l:0;n.x=Ys(n.x,u,h*1.35),n.y=Ys(n.y,v,h*1.22);const I=n.w>v;n.w=Ys(n.w,v,h*(I?.44:.51));const E=Math.max(u,I?Math.min(.87,n.w*2):0);return n.z=Ys(n.z,E,h*(n.z<E?.86:.4)),n.x!==u||n.y!==v||n.w!==v||n.z!==u}function g(p){const[h,u,v,I]=p;o.wxPool.value=h,o.wxGrain.value=u,o.wxDrops.value=v,o.wxFrost.value=I}function m(p,h){const{kind:u,id:v}=h,I=u==="glass"||u==="ice"||u==="icicle",E=v==="blades",S=u==="water",y=["layer","wet","cover","rainfx"].includes(u),b=["cloth","weave"].includes(u),w=S||I?.08:["木作","自然","石材","地面","织物"].includes(h.category)?.52:.31,_=S||I||y||E||b?0:.041,x={rainsplash:1,rainring:2,puddlefield:3}[v]??0,T={wxResponse:{value:new dt(w,b?.78:1,+I,+S)},wxRoad:{value:v==="road"?1:0},wxLayer:{value:+y},wxWind:{value:E?.46:b?.035:0},wxGrass:{value:+E},wxEffect:{value:x},wxDrift:{value:_},wxDrip:{value:v==="raintrail"?.28:v==="rainbead"?.089:0}},R=p.onBeforeCompile.bind(p),P=p.customProgramCacheKey();p.customProgramCacheKey=()=>P+"-weather-v3",p.onBeforeCompile=(L,H)=>{R(L,H),Object.assign(L.uniforms,o,T),L.vertexShader=s1+rc+L.vertexShader.replace("#include <project_vertex>",a1),L.fragmentShader=o1+L.fragmentShader.replace("#include <clearcoat_normal_fragment_begin>",c1+`
#include <clearcoat_normal_fragment_begin>`).replace("#include <opaque_fragment>",l1+`
#include <opaque_fragment>`)},p.needsUpdate=!0}return{set:c,tick:d,setExposure:A,setShelters:f,maps:g,bind:m,state:n,clock:e,amount:t,shelterChunk:rc,shelterUniforms:{wxCount:i,wxBox:o.wxBox,wxOpening:o.wxOpening,wxExposure:t},get mode(){return a},get strength(){return l}}}function f1(n,e=1650){const t=new td;t.setAttribute("position",new Ut([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),t.setIndex([0,1,2,1,3,2]);let i=43056;const r=Float32Array.from({length:4*e},()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296);t.setAttribute("spawn",new ec(r,4));const s=new dn({depthWrite:!1,transparent:!0,toneMapped:!1,uniforms:{clock:n.clock,weather:{value:n.state},...n.shelterUniforms},vertexShader:`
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
  }`}),o=new Ot(t,s);return o.frustumCulled=!1,o.renderOrder=5,o}function u1(n,e){n.onBeforeCompile=t=>{t.uniforms.granite={value:e},t.vertexShader=`varying vec3 hyStone;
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
   `)},n.customProgramCacheKey=()=>"engraved-v1"}const Tt=4.08,h1=12.5,Mf=10.6+h1,wf=14.7,Ei=n=>Mf-n,Bf=n=>wf-n,to=Ei(0)/2,ei=Ei(3.32),Sa=(n,e,t,i)=>[n,e,Number((t-n).toFixed(4)),i],Xl={garden:Sa(3.32,-1.1,ei,16.96),bridge:Sa(3.45,15.86,Ei(3.45),3),link:Sa(7.18,-4.34,Ei(3.45),3.24)},d1=(n,e)=>n>=ei+.19&&e>=-4.67,p1=(n,e)=>n>2.96&&n<ei+.38&&e>=16.19&&e<=18.53,g1=(n,e)=>e>=-4.05&&e<=-1.38&&n>=7.55&&n<=ei+.38,m1=(n,e)=>Math.abs(e-7.36)<1.21&&n>=2.94&&n<=ei+.4,E1=[[7.21,2.96,4.63,5.12],[15.9,2.96,4.63,5.12],[7.21,11.76,4.63,5.12],[15.9,11.76,4.63,5.12]],_1=[[7.21,5.86],[15.9,5.86],[7.21,8.86],[15.9,8.86]];function bf(n,e){if(Math.hypot(n-to,e-7.36)<1.53)return!1;if(m1(n,e))return!0;if(n<3.68||n>ei-.36||e<-.8&&Math.abs(n-to)>1.2||e>15.54&&Math.abs(n-to)>1.2)return!1;for(const[t,i,r,s]of E1)if(Math.abs(n-t)<r*.5+.21&&Math.abs(e-i)<s*.5+.21)return!1;for(const[t,i]of _1)if(Math.abs(n-t)<1.31&&Math.abs(e-i)<.44)return!1;return!0}const Fi=n=>Number(n).toFixed(5);`${Fi(Mf)}${Fi(wf)}`;const Yl=([n,e,t,i],r)=>`(${r}-vec2(${Fi(n)},${Fi(e)}))/vec2(${Fi(t)},${Fi(i)})`,x1=`
uniform sampler2D campusLighting;
vec3 readChart(vec2 location,vec2 size,vec2 uv){
 vec2 edge=vec2(1.5);
 vec2 loc=location+clamp(size*uv,edge,size-edge);
 return texture2D(campusLighting,loc/1024.).rgb;
}
vec3 roomLighting(vec3 p,bool east){
 float level=floor((p.y+.05)/${Tt});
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
`;`${Tt}${Fi(Ei(3.45))}${Yl(Xl.bridge,"p.xz")}${Yl(Xl.link,"p.xz")}`;const vo=(n,e,t,i,r=24.7)=>({center:[(n+e)/2,(t+i)/2],halfSize:[(e-n)/2,(i-t)/2],roofY:r}),v1=[vo(-33.45,33.45,-23.84,21.54),vo(-3.85,3.85,-25.39,-23.84,3.9)];function ya(n){return n.replace("return exposed;",`
 if(world.z>-11.169999999999998&&world.z<5.79&&(abs(world.x-(-13.94))<8.1||abs(world.x-(15.92))<8.1))exposed=wxExposure;
 if(world.y<6.65&&abs(world.x+30.6)<9.8&&world.z>22.3&&world.z<28.42)exposed=0.;
 if(abs(world.x+4.14)<13.63&&abs(world.z+116.64)<1.56&&world.y<5.71&&later>.5)exposed=0.;
 if(abs(world.x+46.34)<9.0&&abs(world.z-306.75)<6.0&&world.y<4.)exposed=0.;
   if(abs(world.x-1770.07)<9.&&abs(world.z-15.8)<15.&&world.y<5.4)exposed=0.;
   if(abs(world.x-1667.46)<23.&&abs(world.z-937.9+.158*(world.x-1667.46))<12.&&world.y<-.75)exposed=0.;
   if(abs(world.x-1643.34)<32.&&abs(world.z-1459.39+.106*(world.x-1643.34))<14.&&world.y<-.75)exposed=0.;
   return exposed;`)}const C1=`
uniform float later;
uniform sampler2D survey;
`+x1,I1=`
 vec3 localP=wxPosition;
 bool facingEast=localP.x<0.||localP.z<0.;
 localP.xz=vec2((localP.z>0.?9.24:-20.38)-localP.z, localP.x-(localP.x<0.?-22.45:14.45));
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
 if(abs(wxPosition.x)<3.6&&wxPosition.z< -21.18&&wxPosition.z> -24.22&&wxPosition.y<4.06){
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
 if(wxPosition.y<4.1&&abs(wxPosition.z+24.2)<6.8&&abs(wxPosition.x)<5.83){
  outgoingLight+=vec3(.96,.82,.53)*exp(-.085*pow(abs(wxPosition.z+24.2),2.)-.092*wxPosition.x*wxPosition.x)*storm*.37;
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
`,S1=`
 vec4 treePoint=vec4(position,1.);
 #ifdef USE_INSTANCING
 treePoint=instanceMatrix*treePoint;
 #endif
 float gust=sin(dot(treePoint.xyz,vec3(.58,.23,.7))+wxSeconds*1.42);
 float wave=sin(dot(treePoint.xyz,vec3(1.32,1.44,.46))+wxSeconds*2.73);
 transformed.xz+=vec2(-1.,.48)*(.023+.049*wxState.x+.036*wxState.y)*(.75*gust+.42*wave)*smoothstep(.2,2.,treePoint.y);
`;async function y1(n,e,t){const i=A1(),r={value:0},s=new Map,[o,a,l,c,...A]=await Promise.all([n.fixed("school-light.png",{flip:!1,wrap:[1001,1001]}),n.fixed("river-shale.png"),n.fixed("clouds.webp",{space:Zt}),n.fixed("masonry.webp"),...i1.map(p=>n.fixed(p+"-256.webp"))]);i.maps(A);const f=f1(i,t?4200:8600);f.material.uniforms.later=r,f.material.vertexShader=`uniform float later;
`+ya(f.material.vertexShader),f.scale.set(3.2,2.75,4.3),e.add(f);function d(p){r.value=+(p===2016),i.setShelters([...v1,r.value?vo(-5.05,5.0440000000000005,-41.92,-24.77,4.15):vo(-33.45,33.45,-23.84,21.54)])}d(2004);function g(p,h,u){const v=n.index.materials[p];if(v.finish==="pane"){const{vertex:S,fragment:y}=n.index.glass,b=new dn({transparent:!0,side:Mn,depthWrite:!1,vertexShader:S,uniforms:{wipe:{value:u.get(v.map)},state:{value:i.state},seconds:i.clock,bead:{value:A[2]},ice:{value:A[3]}},fragmentShader:y.replace("uniform float storm;","uniform vec4 state;uniform float seconds;uniform sampler2D bead,ice;").replace("void main(){","void main(){float storm=state.x;").replace("vec2 p=vec2(pos.z",`
 float rain=outside?state.x:0.;
 vec2 drops=texture2D(bead,pos.zy*vec2(.86,.71)+vec2(0.,.086*seconds)).rg-.5;
 slope+=drops*.38*rain;
 vec2 p=vec2(pos.z`).replace("gl_FragColor=vec4(col,",`
 float frost=outside?state.w*texture2D(ice,local*.65).a:0.;
 col=mix(col,vec3(.51,.65,.79),frost);
 opacity+=frost*.49+rain*length(drops)*.81;
 gl_FragColor=vec4(col,`)});return b.forceSinglePass=!0,b}const I=v.basic?new Cc:new LA;I.color.fromArray(v.color),I.side=v.side,I.vertexColors=v.vertexColors,I.transparent=v.transparent,I.opacity=v.opacity,I.alphaTest=v.alphaTest,I.depthWrite=v.depthWrite,v.offset&&(I.polygonOffset=!0,[I.polygonOffsetFactor,I.polygonOffsetUnits]=v.offset);for(const S of["map","alphaMap","normalMap","roughnessMap"])v[S]!=null&&(I[S]=u.get(v[S]));if(v.basic)return I;I.roughness=v.roughness??.75,I.metalness=v.metalness??0,v.emissive&&I.emissive.fromArray(v.emissive),v.normalScale&&I.normalScale.fromArray(v.normalScale),I.emissiveIntensity=v.emissiveIntensity??1,v.finish==="cement"&&I.color.multiplyScalar(.67),v.finish==="wall"&&I.color.multiplyScalar(.92),v.finish==="floor"&&I.color.multiplyScalar(.84),v.rock&&u1(I,a),v.glass&&(I.roughness=.126,I.envMapIntensity=1.27),(v.finish==="floor"||v.finish==="cement")&&(I.defines.HY_JOINT=1,I.defines.JOINT_SIZE=v.finish==="floor"?"0.60":"3.42"),v.leaf&&(I.defines.HY_LEAF=1),v.glass&&(I.defines.HY_GLASS=1),i.bind(I,{id:v.finish,kind:v.glass?"glass":"solid",category:v.finish==="road"?"地面":"建筑"});const E=I.onBeforeCompile;return I.customProgramCacheKey=()=>["campus2",+["cement","wall","porcelain","ivory","road","floor"].includes(v.finish),h,+!!v.leaf,+!!v.glass,+!!v.rock].join("/"),I.onBeforeCompile=(S,y)=>{E(S,y),S.vertexShader=`uniform float later;
`+ya(S.vertexShader),S.fragmentShader=ya(S.fragmentShader),S.uniforms.later=r,S.uniforms.survey={value:c},S.uniforms.campusLighting={value:o},S.uniforms.wxDrift.value=0,v.leaf&&(S.vertexShader=S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+S1),S.fragmentShader=S.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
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
 `)),S.fragmentShader=C1+S.fragmentShader.replace("#include <opaque_fragment>",I1+`
#include <opaque_fragment>`)},I}async function m(p){const h=new Map,u=[],v=new Set,I=()=>{for(const E of v){const S=s.get(E);--S.refs||(S.mat.dispose(),s.delete(E))}for(const E of u)E.release()};try{await Promise.all(p.tx.map(async E=>{const S=n.acquire(n.index.textures[E]);u.push(S),h.set(E,await S.ready)}))}catch(E){throw I(),E}return{release:I,get(E,S){const y=+!!S.attributes.finish,b=E+"/"+y;s.has(b)||s.set(b,{mat:g(E,y,h),refs:0});const w=s.get(b);return v.has(b)||(w.refs++,v.add(b)),w.mat}}}return{weather:i,year:r,period:d,lease:m,clouds:l,rain:f}}const M1=new wc(-1,1,1,-1,0,1);class w1 extends pn{constructor(){super(),this.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ut([0,2,0,0,2,0],2))}}const B1=new w1;class Tf{constructor(e){this._mesh=new Ot(B1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,M1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const b1=`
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
`;async function T1(n,e,t,i,r,s){const o=await i.fixed("daylight.hdr"),a=new tc(n),l=a.fromEquirectangular(o);e.environment=l.texture,a.dispose();const c=new jh(14149887,15120791,1.12),A=new ed(16770492,3.06),f=new z(-.72,.55,-.48).normalize();e.add(c,A,A.target),n.shadowMap.enabled=!0,n.shadowMap.type=fA,n.shadowMap.autoUpdate=!1,A.castShadow=!0;const d=s?1536:3072;A.shadow.mapSize.set(d,d),Object.assign(A.shadow.camera,{left:-41,right:41,bottom:-41,top:41,near:1,far:189}),A.shadow.camera.updateProjectionMatrix(),A.shadow.bias=-13e-5,A.shadow.normalBias=.026,A.shadow.radius=2;const g={value:r.weather.state},m=new Ot(new Mc(225,48,24),new dn({side:tn,depthWrite:!1,uniforms:{clouds:{value:r.clouds},weather:g,sunDir:{value:f}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w;}",fragmentShader:`varying vec3 v;uniform vec3 sunDir;uniform vec4 weather;uniform sampler2D clouds;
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
 }`}));m.frustumCulled=!1,m.renderOrder=100,e.add(m);const p=n.extensions.has("EXT_color_buffer_float"),h=new ni(1,1,{type:p?Nt:Ze,depthTexture:new Sc(1,1,mi),samples:s?0:2});n.toneMapping=hA,n.toneMappingExposure=.99;const u={photo:{value:h.texture},zbuffer:{value:h.depthTexture},pixel:{value:new nt},unproject:{value:t.projectionMatrixInverse},eye:{value:t.matrixWorld},weather:g,era:r.year,indoors:{value:0},seconds:r.weather.clock,sunDir:{value:f}},v=new Tf(new dn({uniforms:u,defines:{AO_TAPS:s?6:10,REFLECT_TAPS:s?9:14},vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:b1,depthTest:!1,depthWrite:!1})),I=new z(1/0,0,0);function E(b,w){const _=t.position,x=r.weather.state,T=Math.max(x.x,x.y);e.environmentIntensity=.244-.133*x.x+.037*x.y,A.intensity=3.68-3.42*T,c.intensity=.54-.06*x.x+.44*x.y,m.position.copy(_),(w||_.distanceToSquared(I)>64)&&(I.copy(_),A.target.position.copy(_),A.position.copy(_).addScaledVector(f,90),n.shadowMap.needsUpdate=!0),r.rain.position.copy(_),r.rain.visible=T>.001;const R=_.y<24.6&&Rf(_.x,_.z);u.indoors.value=vA.damp(u.indoors.value,+R,3.7,b),n.info.reset(),n.setRenderTarget(h),n.render(e,t),n.setRenderTarget(null),v.render(n)}function S(){const b=n.domElement.width,w=n.domElement.height;h.setSize(b,w),u.pixel.value.set(1/b,1/w)}function y(){return(p?12:8)*h.width*h.height*(h.samples+1)+d**2*8+l.width*l.height*8}return{draw:E,resize:S,memory:y,target:h}}function Rf(n,e){return e>-23.84&&e<21.59?Math.abs(n)<33.48&&!(e>-11.169999999999998&&e<5.79&&(Math.abs(n- -13.94)<8.1||Math.abs(n-15.92)<8.1)):e<=-23.84?!1:n>-9.27&&n<3.4&&e>=-11&&e<19||n>19.75&&n<32.45&&e>=-4.65&&e<25.8||n>-32.5&&n<32.5&&e>=-21.2&&e<-11||n>-41.9&&n<17.52&&e>-34.48&&e<-21.2}const Gr=4.08;function R1(n,e){if(n.z>=-26||e.min.z<=-23.85||e.min.y<13.4||e.max.y>21.9)return!1;for(const t of[e.min.x,e.max.x])for(const i of[e.min.z,e.max.z]){const r=(-23.9-n.z)/(i-n.z);if(Math.abs(n.x+(t-n.x)*r)>3.1||n.y+(e.min.y-n.y)*r<13.6||n.y+(e.max.y-n.y)*r>21.65)return!1}return!0}const D1={land:[-200,-180,200,100,200],street:[-65,-155,65,-119,37],gate:[-29,-125,21,-85,44],approach:[-60,-86,49,-34,33],stairs:[-49,-34,34,-11,41],wing:[-46,-23,33,27,39],north:[-63,20,37,53,47],desks:[-33.5,-23.9,33.5,21.6,21]},Ks=(n,[e,t,i,r])=>Math.hypot(Math.max(e-n.x,n.x-i,0),Math.max(t-n.z,n.z-r,0));function Kl(n,e,t){const i={x:n.x+e.x*2.4,z:n.z+e.z*2.4},r=new Set;for(const[o,a]of Object.entries(D1)){const l=Math.min(Ks(n,a),Ks(i,a));l<=a[4]?r.add(o+".hy"):l<155&&o!=="desks"&&r.add(o+"-far.hy")}if((n.z<-12||i.z<-12)&&r.add(t===2016?"gate16.hy":"gate04.hy"),t===2016&&(n.z<13||i.z<13)&&r.add("porch16.hy"),Math.min(i.z,n.z)<43&&Math.max(i.z,n.z)>-67&&r.add("detail.hy"),r.has("desks.hy"))for(let o=0;o<6;o++)Math.abs(n.y-o*Gr)<3.32&&r.add("level"+o+".hy");for(const o of r)(o.startsWith("street")||o.startsWith("land"))&&r.delete(o);const s=Math.min(Ks(n,[-63,-126,53,48]),Ks(i,[-63,-126,53,48]));if(n.y>150){if(r.clear(),s<Math.max(305,n.y*1.44))for(const o of["gate","approach","north","wing","stairs"])r.add(o+"-far.hy");return r}return s>235&&r.clear(),s>72&&(r.delete("detail.hy"),r.delete("porch16.hy")),s<=235&&s>100&&(r.add("wing-far.hy"),r.add("stairs-far.hy")),s>155&&(r.delete("gate16.hy"),r.delete("gate04.hy")),r}function L1(n,e,t,i,r,s,o){const a=new Map,l=new Map,c=new Map;let A=new Set,f=!0,d=new Set,g=2004,m=-1,p="";const h=new z;function u(E){if(a.has(E))return Promise.resolve();if(l.has(E))return l.get(E);const S=(async()=>{const y=n.index.tiles[E];if(!y)throw Error("缺少分区 "+E);const[b,w]=await Promise.all([n.read(E).then(R=>yf(R,n)),e.lease(y)]),_=new jn,x=[];_.name=E;for(const R of b.list){const P=b.geometry[R.g],L=w.get(R.a,P);E==="desks.hy"&&R.n>24&&await n.enqueue(()=>{});const H=new Map;for(let F=0;F<R.n;F++){let j="all";if(E==="desks.hy"){const U=P.boundingSphere.center.clone().applyMatrix4(new pt().fromArray(R.transforms,F*16)),Q=U.z>0,V=Math.floor((33.45-Math.abs(U.x))/10);j=[Math.floor((U.y+.05)/Gr),Q,U.x<0,V].join("/")}H.has(j)||H.set(j,[]),H.get(j).push(F)}for(const F of H.values()){const j=F.length>1||R.colors,U=j?new xo(P,L,F.length):new Ot(P,L);if(j){for(let q=0;q<F.length;q++){const $=F[q];U.instanceMatrix.array.set(R.transforms.subarray($*16,$*16+16),q*16),R.colors&&U.setColorAt(q,new tt().fromArray(R.colors,$*3))}U.computeBoundingBox(),U.computeBoundingSphere()}else U.matrix.fromArray(R.transforms,F[0]*16),U.matrixAutoUpdate=!1;U.castShadow=!!R.cast&&!E.includes("-far"),U.receiveShadow=!E.includes("-far");const Q=j?U.boundingBox:P.boundingBox.clone().applyMatrix4(U.matrix),V=Q.getCenter(new z);x.push({mesh:U,box:Q,mid:V,z:R.z}),_.add(U)}}_.updateMatrixWorld(!0),t.setRenderTarget(o);const T=t.compileAsync(_,r,i);t.setRenderTarget(null),await T,_.visible=!1,i.add(_),a.set(E,{root:_,items:x,bytes:b.bytes,touched:performance.now(),release(){i.remove(_);for(const{mesh:R}of x)R.dispose?.();for(const R of b.geometry)R.dispose();w.release(),n.count.released++}}),f=!0})().finally(()=>l.delete(E));return l.set(E,S),S}async function v(E,S,y=()=>{}){let b=0;const w=Kl(E,h,S);A=w;try{await Promise.all([...w].map(_=>u(_).then(()=>y(++b/w.size))))}finally{A=new Set}g=S,e.period(g),d=w,f=!0,m=-1}function I(E,S,y){if(y-m<160&&!f)return;m=y;const b={x:E.x,y:E.y-1.64,z:E.z};d=Kl(b,S,g),c.clear();for(const _ of d)if(!a.has(_)){const x=_.includes("-far")?_.replace("-far",""):_.replace(".hy","-far.hy");a.has(x)&&c.set(x,!0),l.has(_)||u(_).catch(T=>{p=T.message,console.error(T)})}const w=Rf(E.x,E.z);E.x>11.55;for(const[_,x]of a){if(!(d.has(_)||c.has(_))){x.root.visible=!1,!A.has(_)&&y-x.touched>(s?800:2100)&&(x.release(),a.delete(_));continue}if(x.touched=y,x.root.visible=!0,E.y>150){for(const{mesh:R,box:P}of x.items)R.visible=P.max.distanceTo(P.min)>Math.min(6,E.y*.005);continue}if(w&&E.z>-10&&(_.startsWith("street")||_.startsWith("gate"))&&(x.root.visible=!1),_==="detail.hy")for(const{mesh:R,z:P,box:L}of x.items)R.visible=(P===220||P===(g===2016?226:224))&&L.distanceToPoint(E)<31;if(_==="desks.hy"||_.startsWith("level"))for(const{box:R,mesh:P,mid:L}of x.items){const H=Math.max(0,Math.floor((L.y+.014)/Gr)),F=Math.abs(b.y-H*Gr)>2.8&&R.max.y-R.min.y<Gr,j=L.z>0,U=R.max.z-R.min.z<14&&R.max.x-R.min.x<11,Q=Math.abs(E.x)>3.45&&(E.z>9.94&&E.z<18.45||E.z>-19.68&&E.z<-11.17),V=U&&(j?E.z<-12.8:E.z>8.9),q=E.z>27||E.z<-27||Math.abs(E.x)>39,$=Re=>Math.floor((33.45-Math.abs(Re))/10),ue=U&&Q&&(E.x<0!=L.x<0||$(E.x)!==$(L.x));P.visible=!F&&!V&&!q&&!ue&&R.distanceToPoint(E)<(s?20:28)}if(_.startsWith("wing")||_==="approach.hy"||_.startsWith("north")||_==="street.hy"||_==="stairs-far.hy")for(const{box:R,mesh:P}of x.items)P.visible=(_.includes("-far")||R.distanceToPoint(E)<(_==="street.hy"?100:91))&&!R1(E,R)}}return{tick:I,prepare:v,get year(){return g},get error(){return p},get pending(){return l.size},changed(){const E=f;return f=!1,E},stats(){return{active:[...a].filter(([,E])=>E.root.visible).map(([E])=>E),pending:l.size,resident:a.size,geometry:[...a.values()].reduce((E,S)=>E+S.bytes,0)}}}}const mt=(n,e)=>[-4.14-n,-116.4-e],Df=mt,U1={S0:{p:[[0,0],[0,26.576]],w:6,kind:"foot",name:"南门接路",src:"AWP"},S1:{p:[[-499.133,-71.753],[-136.865,3.175],[0,26.576],[133.335,49.375]],w:22,kind:"street",name:"汇通大道",src:"OAG"},S2:{p:[[-499.133,-71.753],[-478.842,-201.998],[-474.562,-278.678],[-474.069,-287.507],[-478.251,-377.928],[-481.413,-404.397],[-486.949,-450.742],[-498.732,-508.642],[-537.168,-624.546],[-623.053,-886.225],[-641.333,-940.136],[-648.25,-958.288]],w:22,kind:"street",name:"北京路",src:"OAG"},S3:{p:[[-648.25,-958.288],[-655.631,-957.844],[-704.395,-965.252],[-715.825,-975.941],[-796.061,-994.859],[-985.901,-1032.293],[-1153.937,-1042.959],[-1573.968,-1068.707],[-1578.816,-1069.007],[-1671.598,-1054.305]],w:16,kind:"street",name:"花园大道西行 · 涵洞东坡",src:"OMHAGRU"},S4:{p:[[-1671.598,-1054.305],[-1696.022,-1050.434],[-1773.666,-1028.933]],w:16,kind:"street",name:"涵洞西坡 · 市场口",src:"OMHLRU"},S5:{p:[[-1773.666,-1028.933],[-1813.067,-977.371],[-1958.696,-703.712],[-1963.756,-693.734],[-2039.999,-506.602],[-2047.429,-489.527],[-2089.467,-392.853]],w:11,kind:"street",name:"八一路方向",src:"OAM"},S6:{p:[[-2089.467,-392.853],[-2076.722,-406.8]],w:5,kind:"foot",name:"二中桥头西门接线",src:"ARP"},S7:{p:[[-2089.467,-392.853],[-2012.356,-113.942]],w:10,kind:"street",name:"中山街",src:"OAR"},S8:{p:[[-2012.356,-113.942],[-1816.637,-138.289],[-1798.736,-134.635]],w:10,kind:"street",name:"胜利路 · 旧站入口",src:"OAJR"},K8:{p:[[-1798.736,-134.635],[-1786.509,-132.137]],w:4,kind:"foot",name:"站前步道",src:"OJ"},S9:{p:[[-136.865,3.175],[-137.381,-150.514],[-137.427,-164.752],[-137.763,-264.418],[-137.934,-315.274],[-138.078,-357.986],[-138.214,-398.666],[-138.39,-450.964]],w:8,kind:"street",name:"罗马街",src:"OAC"},S10:{p:[[-486.949,-450.742],[-374.096,-453.512],[-138.39,-450.964],[26.572,-450.565],[173.858,-450.209]],w:9,kind:"street",name:"兴隆街",src:"AO"},S11:{p:[[-1816.637,-138.289],[-1777.286,-525.772],[-1934.166,-513.056],[-2047.429,-489.527]],w:8,kind:"street",name:"环城路",src:"AO"},S12:{p:[[-1773.666,-1028.933],[-2098.734,-1029.167],[-2210.626,-1029.243],[-2218.819,-1026.128]],w:9,kind:"street",name:"慧然路一带",src:"OA"},S13:{p:[[-1793.158,-585.714],[-1938.616,-691.205],[-1958.696,-703.712],[-2118.663,-842.049],[-2218.819,-1026.128],[-2253.569,-1136.978],[-2283.213,-1423.778],[-2283.169,-1491.403]],w:8,kind:"street",name:"沿河老街联络线",src:"OEP"},S14:{p:[[-1209.178,-1613.112],[-1392.939,-1600.426],[-1543.781,-1586.731],[-1647.479,-1575.794],[-1881.279,-1551.135],[-2017.109,-1531.983],[-2220.38,-1499.349]],w:20,kind:"street",name:"古城大道",src:"OAG"},S15:{p:[[-2818.973,-1423.59],[-2830.813,-1422.559],[-3432.998,-1331.907]],w:18,kind:"street",name:"博士湾大道",src:"OA"},S16:{p:[[-2089.467,-392.853],[-2213.672,-381.431],[-2226.21,-380.278]],w:9,kind:"street",name:"老街桥头",src:"OAG"},S17:{p:[[-2726.211,-325.948],[-2919.612,-305.535]],w:9,kind:"street",name:"老桥西引道",src:"OAG"},B1:{p:[[-2226.21,-380.278],[-2726.211,-325.948]],w:9,kind:"bridge",name:"花园大桥 · 老街",src:"OTVQR"},B2:{p:[[-2220.38,-1499.349],[-2283.169,-1491.403],[-2818.973,-1423.59]],w:18,kind:"bridge",name:"北桥 · 澴水河大桥",src:"OABG"},R18:{p:[[-474.562,-278.678],[-386.32,-274.59],[-288.207,-266.454],[-259.539,-266.065],[-137.763,-264.418]],w:5,kind:"street",name:"罗马街巷口 18",src:"EWAP"},R19:{p:[[-286.162,-26.442],[-259.539,-266.065]],w:5,kind:"street",name:"罗马街巷口 19",src:"EWAP"},R20:{p:[[-484.433,-134.243],[-271.855,-156.618],[-137.381,-150.514]],w:5,kind:"street",name:"罗马街巷口 20",src:"EWAP"},R26:{p:[[-481.413,-404.397],[-361.791,-402.732],[-138.214,-398.666]],w:5,kind:"street",name:"罗马街巷口 26",src:"EWAP"},R27:{p:[[-457.86,-362.052],[-361.791,-362.052],[-138.078,-357.986]],w:5,kind:"street",name:"罗马街巷口 27",src:"EWAP"},R28:{p:[[-468.08,-317.304],[-361.791,-317.304],[-137.934,-315.274]],w:5,kind:"street",name:"罗马街巷口 28",src:"EWAP"},M:{p:[[-1813.067,-977.371],[-1829.396,-960.047],[-1902.981,-960.047],[-1990.874,-960.047],[-2109.426,-960.047]],w:5,kind:"street",name:"北集贸市场侧路",src:"AEP"},K1:{p:[[0,0],[0,-30.51],[12.264,-42.714],[0,-61.019]],w:5,kind:"foot",name:"校园南轴线",src:"YWA"},K2:{p:[[26.572,-138.311],[20.44,-146.447],[26.572,-156.618],[23.048,-165.385],[21.638,-168.891],[14.308,-187.128],[14.308,-329.507],[14.308,-364.086],[12.264,-447.479],[26.572,-450.565]],w:5,kind:"foot",name:"北园步行轴",src:"YMW"},K3:{p:[[-137.427,-164.752],[-134.905,-164.754],[-128.773,-164.754],[-67.453,-164.754],[-47.012,-170.856],[21.638,-168.891]],w:4,kind:"foot",name:"一中侧门步道",src:"MPR"},K4:{p:[[12.264,-42.714],[65.409,-38.646],[65.409,-166.787],[23.048,-165.385]],w:5,kind:"foot",name:"教学楼东侧通道",src:"AP"},K5:{p:[[-2076.722,-406.8],[-2033.798,-412.902],[-2005.181,-298.997],[-1915.245,-321.371]],w:4,kind:"foot",name:"二中内院通路",src:"JP"},K6:{p:[[-2209.584,-248.148],[-2213.672,-381.431],[-2236.156,-718.002],[-2258.64,-1023.102],[-2297.476,-1322.099],[-2315.873,-1486.853]],w:4,kind:"foot",name:"东堤步行候选",src:"EVR"},K7:{p:[[-2213.672,-381.431],[-2209.584,-248.148],[-2234.112,-252.216]],w:3,kind:"art",name:"桥头到拟设码头",src:"ZR"},W1:{p:[[-2234.112,-252.216],[-2279.08,-250.182],[-2322.004,-270.522],[-2342.445,-319.338],[-2348.577,-392.561],[-2381.281,-557.316],[-2448.734,-774.954],[-2473.262,-958.014],[-2473.262,-1189.889],[-2493.702,-1332.269],[-2499.834,-1466.513],[-2514.142,-1686.184],[-2546.847,-1810.258],[-2595.903,-1885.516],[-2675.62,-1932.299],[-2794.172,-1991.285],[-2900.461,-2048.236],[-2949.518,-2074.678],[-3033.323,-2117.392],[-3172.316,-2145.868],[-3276.561,-2141.8],[-3366.498,-2092.985],[-3462.566,-2062.474]],w:3,kind:"boat",name:"北行水路 · 创作",src:"Z"},W2:{p:[[-2949.518,-2074.678],[-2972.002,-2056.372],[-3008.795,-2033.998]],w:2,kind:"boat",name:"靠岸支线",src:"Z"},W3:{p:[[-2726.211,-325.948],[-2783.953,-317.304],[-2790.085,-382.391],[-2788.041,-482.058],[-2720.588,-573.588],[-2694.016,-667.152],[-2694.016,-813.6],[-2724.676,-929.538],[-2749.205,-992.592],[-2743.072,-1047.51],[-2693.488,-1116.919],[-2685.908,-1122.409],[-2660.786,-1163.193],[-2657.215,-1201.327],[-2731.307,-1324.389],[-2761.017,-1372.593],[-2778.021,-1448.219],[-2780.366,-1458.631],[-2776.782,-1588.294],[-2780.592,-1646.8],[-2790.148,-1711.249],[-2825.823,-1792.457],[-2925.051,-1922.79],[-2976.091,-1960.774],[-3008.795,-2033.998]],w:3,kind:"art",name:"西岸步行候选",src:"OZ"},W4:{p:[[-3008.795,-2033.998],[-3037.411,-2005.523],[-3029.235,-1966.877],[-3053.763,-1932.299],[-3121.215,-1918.06],[-3149.832,-1887.551],[-3139.612,-1865.176],[-3104.863,-1846.871],[-3106.908,-1824.497],[-3147.788,-1810.258],[-3211.152,-1800.088],[-3231.593,-1749.239]],w:2,kind:"art",name:"林下石阶",src:"Z"},W5:{p:[[-3008.795,-2033.998],[-2978.135,-1985.182],[-2988.354,-1946.537],[-3014.926,-1916.026],[-3039.455,-1863.142],[-3031.278,-1814.327],[-3063.983,-1779.748],[-3117.128,-1761.442],[-3166.184,-1720.763],[-3200.932,-1720.763],[-3231.593,-1749.239]],w:2,kind:"art",name:"松林小径",src:"Z"},K9:{p:[[-2047.429,-489.527],[-2039.693,-480.917],[-2041.974,-443.412],[-2033.798,-412.902]],w:4,kind:"foot",name:"二中西北门接内院",src:"ARJ"}},P1=[{id:"206587384",p:[[-1742.298,259.844],[-1720.657,-68.283],[-1706.824,-361.574],[-1697.995,-519.963],[-1697.271,-533.267],[-1685.992,-741.258],[-1684.706,-765.019],[-1682.935,-796.943],[-1669.998,-1030.728]],trunk:!0},{id:"355843577",p:[[-1655.994,-1602.045],[-1659.138,-1679.003],[-1660.509,-1753.943],[-1677.123,-1858.714],[-1711.605,-1978.194],[-1750.957,-2083.443],[-1813.017,-2195.548],[-1881.795,-2290.809],[-1890.1473090380298,-2300]],trunk:!0},{id:"355843578",p:[[-1675.762,-1030.918],[-1685.477,-854.546],[-1690.031,-771.949],[-1694.422,-684.532],[-1696.631,-640.535],[-1712.368,-368.68],[-1727.725,-68.472],[-1747.881,259.435],[-1749.2925151454313,285]],trunk:!1},{id:"355843580",p:[[-1673.198,-1076.713],[-1675.762,-1030.918]],trunk:!0},{id:"355843581",p:[[-1635.228,-1599.483],[-1639.695,-1540.977]],trunk:!1},{id:"355843582",p:[[-1596.214184661945,-2300],[-1635.228,-1599.483]],trunk:!1},{id:"355843583",p:[[-1654.948,-1536.63],[-1655.994,-1602.045]],trunk:!0},{id:"355843584",p:[[-1654.948,-1536.63],[-1653.86,-1473.245],[-1653.946,-1402.387],[-1673.198,-1076.713]],trunk:!0},{id:"440388035",p:[[-1703.215,-258.735],[-1734.3022023841925,285]],trunk:!1},{id:"440388037",p:[[-1669.998,-1030.728],[-1667.588,-1077.135]],trunk:!1},{id:"440388040",p:[[-1667.588,-1077.135],[-1639.695,-1540.977]],trunk:!1},{id:"440388042",p:[[-1696.631,-640.535],[-1706.434,-573.717],[-1713.055,-529.354],[-1716.55,-496.645],[-1717.799,-484.958],[-1734.478,-176.698],[-1761.0537154850083,285]],trunk:!1},{id:"896984756",p:[[-1742.298,259.844],[-1743.710912436559,285]],trunk:!0},{id:"1229830683",p:[[-1706.434,-573.717],[-1711.663,-469.202],[-1754.4862845444268,285]],trunk:!1},{id:"1229830684",p:[[-1766.4529146116845,285],[-1740.097,-186.876],[-1738.402,-215.548],[-1731.124,-338.799],[-1726.428,-432.746],[-1722.466,-512.089]],trunk:!1},{id:"1229830685",p:[[-1716.55,-496.645],[-1726.428,-432.746]],trunk:!1},{id:"1229830689",p:[[-1727.7216741984573,285],[-1698.27,-257.935],[-1689.773,-423.242],[-1692.222,-462.86],[-1694.25,-491.155],[-1697.271,-533.267]],trunk:!1},{id:"1229830690",p:[[-1694.25,-491.155],[-1694.936,-429.796],[-1696.069,-393.328],[-1703.215,-258.735]],trunk:!1},{id:"1229830691",p:[[-1685.477,-854.546],[-1682.935,-796.943]],trunk:!1},{id:"1229830692",p:[[-1685.992,-741.258],[-1694.422,-684.532]],trunk:!1},{id:"1229830693",p:[[-1738.402,-215.548],[-1739.251,-279.634],[-1735.678,-339.642],[-1733.82,-383.138],[-1732.477,-414.738],[-1732.477,-446.274],[-1734.163,-496.934],[-1736.193,-527.125],[-1732.477,-576.445],[-1714.606,-893.145]],trunk:!1},{id:"1229830694",p:[[-1733.82,-383.138],[-1737.203,-429.786],[-1746.976,-470.71],[-1761.141,-509.962],[-1790.47,-566.665]],trunk:!1},{id:"1229830695",p:[[-1738.889,-412.344],[-1741.918,-357.992],[-1741.242,-325.117],[-1739.251,-279.634]],trunk:!1}],F1=[[-2836.34,-2294.82],[-2825.88,-2295.54],[-2785.87,-2296.25],[-2787.56,-2296.97],[-2780.11,-2297.68],[-2770.06,-2298.4],[-2758.35,-2299.11],[-2736.73,-2299.83],[-2728.65,-2300.54],[-2730.52,-2301.26],[-2730.45,-2301.97],[-2729.72,-2302.25],[-2728.98,-2299.77],[-2728.25,-2297.94],[-2727.17,-2299.09],[-2725.32,-2300.25],[-2723.48,-2301.4],[-2722.25,-2308.71],[-2722.73,-2319.42],[-2723.2,-2324.2],[-2723.68,-2326.29],[-2724.16,-2333.08],[-2721.84,-2342.97],[-2719.49,-2352.87],[-2717.14,-2358.32],[-2716.28,-2353.18],[-2716.84,-2352.58],[-2717.4,-2351.98],[-2718.56,-2351.37],[-2720.91,-2350.77],[-2723.26,-2350.17],[-2725.44,-2351.14],[-2725.52,-2353.81],[-2725.59,-2352.75],[-2725.66,-2351.05],[-2727.11,-2349.35],[-2730.31,-2347.66],[-2733.51,-2345.96],[-2733.53,-2344.27],[-2731.12,-2342.57],[-2731.85,-2340.87],[-2733,-2339.18],[-2734.2,-2337.48],[-2737.81,-2335.78],[-2739.71,-2334.09],[-2739.64,-2333.15],[-2739.57,-2332.4],[-2739.51,-2331.65],[-2739.79,-2330.9],[-2739.03,-2330.15],[-2734.2,-2329.4],[-2729.9,-2328.65],[-2727.87,-2327.9],[-2725.56,-2327.15],[-2718.56,-2326.4],[-2636.43,-2325.65],[-2625.39,-2324.9],[-2622.32,-2324.15],[-2623.1,-2323.4],[-2625.36,-2322.64],[-2627.61,-2321.97],[-2626.59,-2321.71],[-2624.67,-2321.46],[-2622.76,-2321.21],[-2622.32,-2320.96],[-2622.95,-2320.71],[-2621.32,-2320.46],[-2617.65,-2320.21],[-2613.97,-2319.96],[-2611.05,-2319.71],[-2609.28,-2319.46],[-2607.51,-2319.21],[-2608.25,-2318.96],[-2607.74,-2318.71],[-2604.11,-2318.45],[-2604.46,-2318.2],[-2604.81,-2317.95],[-2605.16,-2317.7],[-2607.75,-2317.45],[-2613.11,-2315.95],[-2607.45,-2314.21],[-2603.45,-2312.47],[-2599.68,-2310.72],[-2599.17,-2308.98],[-2601.45,-2307.24],[-2603.73,-2305.49],[-2606.01,-2303.75],[-2608.28,-2302.01],[-2610.56,-2300.26],[-2611.58,-2299.02],[-2612.31,-2297.85],[-2613.04,-2296.68],[-2613.77,-2295.51],[-2614.51,-2294.34],[-2615.24,-2293.17],[-2615.56,-2292],[-2615.54,-2290.83],[-2615.51,-2289.67],[-2615.49,-2288.5],[-2615.46,-2287.33],[-2615.44,-2286.16],[-2615.41,-2284.99],[-2615.39,-2283.82],[-2615.36,-2282.65],[-2615.34,-2281.48],[-2615.45,-2280.31],[-2615.85,-2279.14],[-2616.25,-2277.97],[-2616.66,-2276.8],[-2617.06,-2275.63],[-2617.46,-2274.46],[-2616.08,-2273.3],[-2613.48,-2272.13],[-2610.89,-2270.96],[-2609.44,-2269.79],[-2610.17,-2268.62],[-2610.91,-2267.45],[-2611.64,-2266.28],[-2612.38,-2265.11],[-2611.22,-2263.94],[-2609.64,-2262.77],[-2609.57,-2261.6],[-2610.72,-2260.43],[-2611.86,-2259.24],[-2610.96,-2258],[-2608.99,-2256.75],[-2607.32,-2255.51],[-2608.43,-2254.27],[-2603.92,-2253.02],[-2599.4,-2251.78],[-2594.88,-2250.54],[-2617.81,-2249.3],[-2623.03,-2248.05],[-2624.2,-2246.81],[-2629.59,-2245.57],[-2635.23,-2244.32],[-2636.49,-2243.08],[-2635.67,-2241.84],[-2634.86,-2240.59],[-2611.8,-2239.35],[-2563.96,-2238.11],[-2556.09,-2236.87],[-2549.67,-2235.99],[-2547.69,-2236.41],[-2545.7,-2236.83],[-2543.71,-2237.25],[-2541.73,-2237.67],[-2539.74,-2235.57],[-2537.76,-2233.34],[-2538.17,-2231.12],[-2539.14,-2228.89],[-2540.1,-2226.7],[-2541.06,-2226.64],[-2542.03,-2226.58],[-2542.99,-2226.52],[-2539.64,-2226.46],[-2534.56,-2225.13],[-2535.8,-2223.49],[-2538.1,-2221.84],[-2538.36,-2221.26],[-2538.61,-2221.58],[-2538.87,-2221.9],[-2540.7,-2221.74],[-2542.92,-2220.74],[-2545.15,-2219.74],[-2547.37,-2218.75],[-2549.59,-2217.75],[-2551.82,-2216.75],[-2551.02,-2215.75],[-2549.58,-2214.89],[-2548.13,-2214.59],[-2546.69,-2214.28],[-2548.12,-2213.98],[-2550.49,-2213.67],[-2552.85,-2214.42],[-2555.22,-2220.6],[-2557.58,-2226.79],[-2557.97,-2225.49],[-2556.85,-2217.21],[-2555.73,-2208.92],[-2555.72,-2203.19],[-2510.97,-2202.41],[-2552.92,-2201.63],[-2551.04,-2200.86],[-2549.17,-2200.08],[-2547.3,-2199.3],[-2538.47,-2198.52],[-2539.11,-2197.75],[-2539.75,-2196.97],[-2540.38,-2196.19],[-2579.31,-2195.41],[-2580.59,-2194.63],[-2578.82,-2193.86],[-2575.16,-2193.08],[-2571.5,-2192.3],[-2572.66,-2191.52],[-2584.92,-2190.75],[-2586.26,-2191.83],[-2587.6,-2193.08],[-2588.94,-2194.34],[-2590.28,-2195.59],[-2591.62,-2196.85],[-2592.95,-2198.36],[-2594.29,-2200.02],[-2595.63,-2201.68],[-2596.97,-2203.34],[-2598.31,-2205.01],[-2599.65,-2206.67],[-2600.99,-2208.33],[-2602.45,-2209.99],[-2603.94,-2211.65],[-2605.44,-2213.31],[-2606.93,-2214.98],[-2608.43,-2216.64],[-2609.93,-2218.3],[-2611.42,-2219.96],[-2612.92,-2221.62],[-2614.41,-2223.29],[-2615.91,-2224.95],[-2617.4,-2226.61],[-2618.9,-2228.27],[-2620.39,-2229.15],[-2621.89,-2227.72],[-2623.38,-2226.28],[-2624.88,-2224.85],[-2626.38,-2224.72],[-2627.87,-2227.16],[-2629.35,-2229.6],[-2630.81,-2232.04],[-2632.28,-2234.47],[-2633.74,-2236.83],[-2635.2,-2238.43],[-2636.67,-2240.03],[-2638.13,-2241.64],[-2639.59,-2243.24],[-2641.05,-2244.84],[-2642.52,-2246.45]],Q1={"01-01":[0,0],"01-02":[26.57,-449.51],"01-03":[-134.91,-164.75],"01-10":[26.57,-146.45],"01-16":[65.41,-292.9],"01-18":[-14.31,-256.28],"01-19":[-14.31,-325.44],"01-21":[42.92,-410.87],"01-22":[-108.33,-227.81],"01-23":[-71.54,-227.81],"01-25":[-102.2,-126.11],"03-01":[-1671.6,-1054.3],"03-02":[-1647.48,-1575.79],"03-03":[-1892.76,-968.18],"04-01":[-2076.72,-406.8],"04-19":[-2039.69,-480.92],"04-02":[-1972.48,-374.26],"04-03":[-1954.08,-333.58],"05-01":[-1774.21,-130.18],"05-04":[-1729.24,-4.07],"06-01":[-2476.21,-353.11],"06-02":[-2519.68,-1461.47],"06-03":[-2234.11,-252.22],"06-07":[-2250.46,-248.15],"06-08":[-2217.76,-187.13],"07-01":[-3008.79,-2019.76],"07-02":[-3231.59,-1749.24]},N1={west:[[0,0],[0,26.576],[-136.865,3.175],[-499.133,-71.753],[-478.842,-201.998],[-474.069,-287.507],[-478.251,-377.928],[-486.949,-450.742],[-498.732,-508.642],[-537.168,-624.546],[-623.053,-886.225],[-641.333,-940.136],[-648.25,-958.288],[-655.631,-957.844],[-704.395,-965.252],[-715.825,-975.941],[-796.061,-994.859],[-985.901,-1032.293],[-1153.937,-1042.959],[-1573.968,-1068.707],[-1578.816,-1069.007],[-1671.598,-1054.305],[-1696.022,-1050.434],[-1773.666,-1028.933],[-1813.067,-977.371],[-1958.696,-703.712],[-1963.756,-693.734],[-2039.999,-506.602],[-2047.429,-489.527],[-2089.467,-392.853],[-2076.722,-406.8]],north:[[0,0],[0,26.576],[-136.865,3.175],[-499.133,-71.753],[-478.842,-201.998],[-474.069,-287.507],[-478.251,-377.928],[-486.949,-450.742],[-498.732,-508.642],[-537.168,-624.546],[-623.053,-886.225],[-641.333,-940.136],[-648.25,-958.288],[-655.631,-957.844],[-704.395,-965.252],[-715.825,-975.941],[-796.061,-994.859],[-985.901,-1032.293],[-1153.937,-1042.959],[-1573.968,-1068.707],[-1578.816,-1069.007],[-1671.598,-1054.305],[-1696.022,-1050.434],[-1773.666,-1028.933],[-1813.067,-977.371],[-1958.696,-703.712],[-1963.756,-693.734],[-2039.999,-506.602],[-2047.429,-489.527],[-2039.693,-480.917]],station:[[-2089.467,-392.853],[-2012.356,-113.942],[-1816.637,-138.289],[-1786.509,-132.137]]},O1={links:U1,rail:P1,bank:F1,anchors:Q1,trips:N1},$t=(n,e)=>[n>=1694?(n-1834)*2:-280+(n-1694)*.89,e>=781?(e-1003)*2.01:-446.22+(e-781)*1.07],Vt=([n,e],t,i)=>[n+t,e+i],Lf=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1]),sc=(n,e,t)=>[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t],G1=(n,e,t,i)=>{const r=Lf(n,e)||1,s=(e[0]-n[0])/r,o=(e[1]-n[1])/r;return[n[0]+t*s-i*o,n[1]+t*o+i*s]},qt=(...n)=>n.map(e=>$t(...e)),oc=$t(1834,1003),Jl=[26.46,-432.15],k1=$t(1767,1005),Po=$t(812,810),Rc=Vt(Po,22,-7),ac=$t(966,938),jl=$t(1016,485),H1=$t(1766.5,904),Zl=[-5.44,-120.4],z1=[oc,...qt([1834,1016],[1767,1005],[1590,968])],V1=qt([1590,968],[1600,904],[1602,862],[1600,817],[1596,781],[1590,753],[1571,696],[1520,541],[1517,532]),W1=qt([1517,532],[1489,528],[1445,514],[1352,495],[1269,490],[1064,478],[1016,485],[966,497]),q1=qt([966,497],[947,522],[876,657],[832,762],[812,810]);qt([1025,216],[1025,313],[1016,485],[1009,639],[999,825],[992,969],[982,1131]);const $l=qt([942,532],[903,531],[860,531]);function Uf(n,e,t,i){const r=Math.cos(i),s=Math.sin(i);return{origin:n,angle:i,point:(l,c)=>[n[0]+r*(l-e)-s*(c-t),n[1]+s*(l-e)+r*(c-t)],local:([l,c])=>[e+r*(l-n[0])+s*(c-n[1]),t-s*(l-n[0])+r*(c-n[1])]}}const Ti=Uf(Rc,-76,-205,1.41),Ri=Uf(Vt(ac,3.85,0),70,-215,Math.PI/2+.02152);[...qt([849,947],[945,935],[953,938],[966,938])];qt([832,762],[888,751],[964,745],[945,935]);const Cs=qt([745,816],[500,843]),hs=qt([475,300],[717,270]),fi=qt([718,1130],[710,1e3],[694,879],[685,810],[669,729],[636,622],[624,532],[624,418],[614,348],[611,282],[604,174],[588,113],[564,76],[525,53],[467,24],[415,-4],[350,-38],[282,-52],[231,-50],[187,-26],[140,-11],[40,-17]),Dc=Vt(fi[2],45,0);Vt(fi[2],28,0);const Pf=sc(fi[16],fi[17],.69);Vt(Pf,-15,22);const ds=Vt(Pf,-27,42),ps=$t(253,143);[Cs[1],...qt([472,847],[469,815],[470,766],[503,721],[516,675],[508,603],[501,546],[489,515],[492,488],[516,454],[534,412],[483,328]),hs[0],...qt([475,222],[469,162],[451,122],[403,58],[378,39])];[hs[1],...qt([717,303],[731,444],[748,499],[807,497],[966,497])];[...qt([348,22],[352,36],[340,53],[307,60],[293,75],[298,86],[315,95],[314,106],[294,113],[263,118])];[...qt([377,27],[372,46],[359,61],[347,87],[351,111],[335,128],[309,137],[285,157],[268,157]),Vt(ps,6,0)];Cs[0],$t(749,879);const X1=[[[-135,-406],[-318,-406]],[[-135,-231],[-259,-231]],[[-135,-115],[-267,-115]],[[-135,-91],[-190,-91]]];for(const n of X1);Cs[0];[...z1,...V1.slice(1),...W1.slice(1),...q1.slice(1)];const Y1=[Cs,hs];Y1.flatMap(([n,e],t)=>(t?[.435,.695]:[.135,.374]).flatMap(i=>[-1,1].map(r=>G1(n,e,Lf(n,e)*i,(t?15:12)*r*.28))));function Rn(n,e,t,i,r=0,s=0){const o=mt(e,t);return{name:n,p:o,spawn:o,yaw:i,level:r,pitch:s}}Vt(oc,0,21),Vt(k1,0,-8),Vt(jl,44,-6),$l[1],Vt($l[0],0,0),Vt(Po,0,0),Vt(ac,-32,-2),Math.PI/2,sc(...Cs,.5),sc(...hs,.5),hs[0],Vt(ps,0,13),Vt(Jl,0,8),Vt(ds,0,-3.6),Rn("崇德楼正门",-2.8,-70,0,0,.29),Rn("楼底花园",11.55,14.75,Math.PI,0,-.1),Rn("高一（1）班",-2.05,7.87,2.65,0,-.11),Rn("微机室门口",1.35,.46,Math.PI/2,2*Tt),Rn("六楼中廊",1.35,-7,0,5*Tt),Rn("沁园春·雪",-30.6,42.36,Math.PI,0,.19),Rn("篮球场",-9.3,134,.41),Rn("田径场",-42.5,166,1.65),Rn("草坪长廊",-18,305,-1.3),Rn("学生食堂",-46.34,295.7,0,0,.09),Ti.point(-76,-214),Ti.point(-76,-214),Ti.angle,Ti.point(-54,-224.8),Ti.point(-54,-224.8),Ti.angle-Math.PI/2,Ri.point(70,-209),Ri.point(70,-209),Ri.angle-.42,Ri.point(71,-225.4),Ri.point(71,-225.4),Ri.angle+.89;$t(1670,987),$t(1695,781),$t(1599,855),$t(1290,491),$t(878,654),$t(1004,725),fi[6],fi[21],fi[18],fi[15];const Dn=3.6,K1=[-226.6,-246.6],Ff=-52.42,Co=-226,kr=4.5,{abs:no,round:eA}=Math,J1=(n,e)=>no(n-Ff)<2.35&&e<Co&&e>=Co-kr-2.36;function j1(n,e,t){const i=eA(t/Dn);if(J1(n,e)){const a=Co-e,l=n-Ff;if(no(l)>2.03)return;if(a>=kr)return no(l)<.31&&a<kr+.32||a>kr+2.05?void 0:t<Dn?Dn*.5:Dn*1.5;if(no(l)<.31)return;const c=(l<0?1:-1)*a/kr*Dn*.5,A=eA((t-c)/Dn)*Dn+c;return A>=0&&A<=2*Dn?A:void 0}if(i===0)return 0;if(i<0||i>2)return;const r=n>-100.05&&n<-97.14&&e>-245.96&&e<-223.64,s=n>=-97.3&&n<-50.4&&e>=(n<-55.1?-226.36:Co)&&e<-223.64,o=n>=-97.3&&n<-55.38&&e>=-246.32&&e<-243.64;if(r||s||o||n>-96.68&&n<-55.32&&K1.some(a=>e<=a+.35&&e>a-7.46))return i*Dn}const Z1=(n,e)=>Math.floor(n/6)*1024+Math.floor(e/6);function tA(n){const e=new Map;for(const t of n)for(let i=Math.floor((t.x-t.w-.3)/6);i<=Math.floor((t.x+t.w+.3)/6);i++)for(let r=Math.floor((t.z-t.d-.3)/6);r<=Math.floor((t.z+t.d+.3)/6);r++){const s=i*1024+r;e.has(s)||e.set(s,[]),e.get(s).push(t)}return e}let Qf=new Map,Nf=new Map;function $1({second:n=[],station:e=[]}){Qf=tA(n),Nf=tA(e)}function e2(n,e){const t=n[1]<-300,[i,r]=(t?Ti:Ri).local(n),s=t?Qf:Nf;for(const o of s.get(Z1(i,r))??[])if((o.floor===void 0||o.floor===Math.round(e/Dn))&&Math.abs(i-o.x)<o.w+.22&&Math.abs(r-o.z)<o.d+.22)return;return t?j1(i,r,e):0}const t2=[147.7,154.4,161.1].flatMap(n=>[12.1,6.1,.1,-5.9].map(e=>({x:e,z:n})));t2[0].z;const n2={left:-58.6,right:-2.6,back:26.2,top:29.98,lip:32.3,foot:38.76,h:1.92,side:3.2,rest:1.18},Of={left:-23.53,right:17.63,back:-39.62,top:-37.86,lip:-34.06,foot:-32.3,h:.6,side:1.76,rest:0};function io(n,e){const t=e<0?Of:n2;if(e<=t.back||e>=t.foot||n<=t.left||n>=t.right)return 0;const i=t.foot-t.lip-t.rest,r=Math.max((t.foot-t.rest-e)/i,Math.min(.5,(t.foot-e)/i));return t.h*Math.min(1,(n-t.left)/t.side,(t.right-n)/t.side,(e-t.back)/(t.top-t.back),r)}const Io={name:"中楼梯",x:3.4,dir:1,deck:-3.32},Fo=[{name:"东楼梯",x:-21.36,dir:-1,deck:-16.57},Io,{name:"西楼梯",x:22.2,dir:1,deck:17.52}],Lc=-17.7,ro=5.04,wr=8.37,so=1.82,oo=3.41,nA=Tt/2,i2=(n,e)=>n>=-21.35&&n<=22.2&&e>=-14.27&&e<=-10.98,r2=(n,e)=>n>2.91&&n<22.61&&e>=-11.31&&e<-4.04;function s2(n,e){if(!(Math.abs(e-Lc)>oo+.03))return Fo.find(t=>(n-t.deck)*t.dir>=0&&(n-t.x)*t.dir<=wr)}function Gf(n,e,t,i){const r=(e-n.x)*n.dir,s=t-Lc,o=Math.round(i/Tt);if(r<0)return r>-.29&&(Math.abs(s)<.6||Math.abs(s)>3.02||o===0&&s<0||o===5&&s>0)||s>3.1&&e<-21.35||s<-3.08&&(o||n===Fo[2])?void 0:o*Tt;if(Math.abs(s)>3.02||r>wr-.29||r<ro+.29&&Math.abs(s)<.6)return;if(r<ro){const l=Math.sign(s)*nA*r/ro,c=Math.round((i-l)/Tt)*Tt+l;return c>=0&&c<=Tt*5?c:void 0}const a=Math.floor(i/Tt)*Tt+nA;if(a>0&&a<5*Tt)return a}const{abs:at,min:o2,max:a2,hypot:c2,round:l2}=Math,A2=n=>a2(0,o2(2,Math.floor((n+11)/10))),f2=(n,e)=>e<-24.16&&e>-33.85&&n>3.4&&n<6.66,u2=[[2.919,9.22,.25],[2.938,-.913,.203],[2.931,-5.62,.162]];function kf(n,e,t=1,i=.22){return t!==1&&t!==5?!1:at(n+.362)<.168+i&&at(e-6.34)<.191+i||at(n-2.936)<.168+i&&at(e-3.78)<.191+i||t===5&&at(n-2.961)<.22+i&&at(e-13.17)<.18+i?!0:n>2.18&&u2.some(([r,s,o])=>c2(r-n,s-e)<i+o)}function h2(n,e){return e<-34||e>21.74||n<-32.12||n>3.01||e<-11.1&&n>-16.68?!1:e>18.6&&n>-9.52?n>.02&&n<2.77||e>19.34:n<-9.49}let Hf=[],Hr=new Map;function zf(n,e){return(n+64)*1024+e}function d2(n){$1(n),Hf=n.floors,Hr.clear();for(const e of n.barriers)for(let t=Math.floor((e.x-e.w-.4)/8);t<=Math.floor((e.x+e.w+.4)/8);t++)for(let i=Math.floor((e.z-e.d-.4)/8);i<=Math.floor((e.z+e.d+.4)/8);i++){const r=zf(t,i);Hr.has(r)||Hr.set(r,[]),Hr.get(r).push(e)}}function p2(n,e=0){if(n[0]<-875&&n[0]>-1100&&n[1]>-500&&n[1]<-55)return e2(n,e);const[t,i]=Df(...n);if(t<-99||t>69||i<-129||i>322)return 0;const r=Hr.get(zf(Math.floor(t/8),Math.floor(i/8)))||[],s=l2(e/Tt),o=s*Tt;if(i<-34||i>26.1||t<-46.6||t>33.1||i>=21.65&&t<=3.01&&t>=-32.5||t>=17.42&&i<=-26){if(s)return;for(const c of r)if(at(t-c.x)<c.w+.22&&at(i-c.z)<c.d+.22)return;if(i<-34){if(i>-34.36&&at(t)>3&&t>=-46.6&&t<17.42)return;for(const c of[-1,1])for(const A of[0,1])if(at(t-c*(5.7+6*A))<.29&&at(i+56+A*12)<3.42)return}return i>21.64&&i<26.14&&t>-32.35&&t<3.16&&i<22.4&&at(t-1.29)>1.14?void 0:io(t,i)}if(s<0||s>5)return;const a=s2(t,i);if(a)return Gf(a,t,i,e);if(i2(t,i)){if(i<-13.95&&(t<-21.02||t>21.94||t>-16.82&&t<-3.02||t>3.11&&t<17.81)||i>-11.3&&(t<-.31&&(s||t>-9.49)||t>21.98))return;for(const c of[-21.29,-15.39,-9.24,3.36,11.78,17.45,22.21])if(at(t-c)<.36&&at(i+11.04)<.36)return;return o}if(i<-14.24&&i>-21.13&&t>-32.4&&t<32.45)return;if(i<-21.13&&t>=Io.deck&&t<=3.36&&!s){if(t<-3.08||t>3.12&&at(i+26.35)>.53)return;for(const c of r)if(c.z<-24&&at(t-c.x)<c.w+.22&&at(i-c.z)<c.d+.22)return;return io(t,i)}if(!s&&f2(t,i)&&t<6.43&&i<-24.38&&i>-33.59){if(t<3.74&&at(i+26.35)>.53)return;for(const c of r)if(c.studio&&at(t-c.x)<c.w+.22&&at(i-c.z)<c.d+.22)return;return 0}if(!s&&t>3.32&&t<=3.43&&at(i+26.35)<.53)return 0;if(r2(t,i)){if(t<3.81&&i>-8.35||i>-4.72&&!(t>7.55&&t<10.35||t>20.14&&t<22.95))return;if(i<-10.69){for(const c of[3.36,11.78,17.45,22.21])if(at(t-c)<.36)return}return o}if(h2(t,i)&&!s){if(i<-21.1&&t<-21.36&&i>-21.42||i<-33.61)return;for(const c of r)if(at(t-c.x)<c.w+.22&&at(i-c.z)<c.d+.22)return;return io(t,i)}if(i<-10.71&&(t<-.31||t>3.43))return;if(p1(t,i)||g1(t,i)||t>=7.55&&t<=10.35&&i>=-4.7&&i<-4.04)return o;if(!s&&t>2.94&&t<ei+.4&&i>=-1.39&&i<=16.2&&bf(t,i))return 0;if(i>=-4.67&&t>3.43&&t<ei+.19||t>=ei+.19&&i<-4.04&&t>=22.61)return;const l=d1(t,i);if(t<=3.43||l){const c=l?Ei(t):t,A=l?Bf(i):i;if(!l&&kf(t,i,s)||c<-8.78||l&&A<-10.65||A>18.65&&(!l||t>Ei(.29))||c>2.965&&(l||i>-8.35||i<-10.64))return;const f=A-(A2(A)*10-6);if(c<-.38&&at(f)>4.66||at(c+.7)<.325&&at(at(f)-3.55)>.445)return;if(c<-.32){for(const d of Hf[s]??[])if(at(t-d.x)<d.w/2+.22&&at(i-d.z)<d.d/2+.22)return}return o}}const{abs:Xe,round:iA,floor:g2}=Math,Bn=-20.38,Zn=9.24,Kn=Bn+9.21,cc=Zn-3.45,Lt=Bn-1.9,rn=Zn-1.4,ut=(Kn+cc)*.5,Vf=ut-wr*.5,m2=Vf+wr,Cr=[-13.94,15.92],ao=8.1,bn=[-28.45,so,28.45],zr=-20.55,gs=Bn-3.45,E2=gs-Of.foot,lc={x:.95,z:gs-9.1},_2=[lc.x-6.04,lc.x+4.41],Fr={dx:26.35,dz:23.2},x2=(n,e)=>io(n,e-E2);function v2(n,e,t,i){return t>2||n<Fr.dx+3.08||e<Fr.dz-34.25||e>Fr.dz-23.73?!1:(n-=Fr.dx,e-=Fr.dz,n>6.33||e<-33.57||e>-24.4||n<3.76&&Xe(e+26.35)>.51?!0:i.some(r=>r.studio&&Xe(n-r.x)<r.w+.22&&Xe(e-r.z)<r.d+.22))}function Qo(n){const t=n===so?Vf:zr;return{c:n,dir:1,z:t,turn:t+1*wr,landing:t-1*1.81,up:n-1*so,down:n+1*so}}const Uc=[Cr[0]-ao-.47,ut-.54],C2=[-18.3,-364.132],I2=[[-12.05,-340,16],[-24.55,-351,8]],Wf=n=>n?-22.45:14.45;function So(n,e,t,i){return[Wf(n)+i,e-t]}function rA(n,e,t,i,r){const s=Qo(n),o=s.dir*(n-e),a=(t-s.z)*s.dir;if(a<0)return a>-.3&&(Xe(o)<.6||Xe(o)>3.02||!r&&o<0||r===5&&o>0)?void 0:r*Tt;if(!(a>wr||Xe(o)>3.02))return Gf(Io,Io.x+a,Lc+o,i)}const S2=(n,e)=>e>=-23.84&&e<21.65&&n>-46.6&&n<33.73;function y2(n,e,t,i){const r=iA(t/Tt),s=r*Tt;if(r<0||r>5||Xe(n)>33.1||!r&&n<-2.5&&n>-3.47&&e>-19.58&&e<-15.14||e<gs+.425&&(Xe(n)>3.04||r)||e>zr-.32&&e<zr+.32&&Xe(n)>31.4)return;if(e>=21.07)return!r&&Xe(n-1.29)<1.05?0:void 0;const o=Xe((Xe(n)-3.45)/5-iA((Xe(n)-3.45)/5))<.089;if(e>=18.45)return Xe(n)>3.12&&e<18.8?void 0:s;if(e<Kn&&Xe(n)>23.45){const a=n<0?bn[0]:bn[2],l=Qo(a);return e<-23.42||e>zr-.32&&Xe(n)<23.77?void 0:e>l.turn+.34?s:Xe(n-a)>oo-.01&&e>zr-.3?Xe(n-a)<oo+.36||Xe(n)<23.8?void 0:s:rA(a,n,e,t,r)}if(e<Kn||e>cc){const a=e>cc?Zn:Bn,l=n<0;if(Xe(n)<3.45)return e<Kn&&e<-23.42&&r||(e<Kn&&e>Bn+.37||e>Zn+.37&&e<18.75)&&Xe(n)>3.1?void 0:s;const c=a-e,A=n-Wf(l),f=g2((A+11)/10);if(c>-.38)return c>3.04&&(a===Bn&&e<-23.42||a===Zn&&Cr.some(h=>Xe(n-h)<ao+.24&&(r||Xe(n-h)>1.1))||o)||!l&&a===Zn&&kf(c,A,r)?void 0:s;if(c<-8.79||f<0||f>2)return;const d=A-(f*10-6);if(Xe(d)>4.66||Xe(c+.7)<.325&&Xe(Xe(d)-3.55)>.445)return;const g=a===Bn||l,m=g?Ei(c):c,p=g?Bf(A):A;for(const h of i[r]||[])if(Xe(m-h.x)<h.w*.5+.22&&Xe(p-h.z)<h.d*.5+.22)return;return s}if(!(e<Kn+.37&&Xe(n)>3.12&&Xe(n)<23.75)&&!(Xe(e-Kn)<.61&&[12.35,22.35,-4.55,-14.55].some(a=>Xe(n-a)<.28))){if(!r&&e<Kn+1.28&&Xe(n)<32.98)return s;if(!(r&&e<Kn+.12&&Xe(n)>3.12&&Xe(n)<23.78)){if(Xe(n-bn[1])<oo+.26&&e<=m2+.34)return rA(bn[1],n,e,t,r);for(const a of Cr){if(Xe(n-a)>ao+.32)continue;const l=n-a,c=e-ut;return r?void 0:Xe(l)>ao-.32?Xe(c)<1.1?0:void 0:Xe(c)>8.03&&Xe(l)>1.1?void 0:bf(to+l,7.36+c)?0:void 0}return s}}}function Ac(n,e=!0){const{up:t,down:i,landing:r,z:s,dir:o}=Qo(n),a=s+o*(ro+1.48),l=[[t,r]];for(let c=0;c<5;c++)l.push([t,a],[i,a],[i,r],[t,r]);return e?l:l.reverse()}const{anchors:Pt,links:Te,trips:Jr,rail:Pc,bank:jr}=O1,{PI:Ne,cos:_i,sin:hn,atan2:M2,hypot:Cn,abs:ce,min:zi,max:fn,floor:en,round:ms}=Math,vt=(n,e=0,t=1)=>fn(e,zi(t,n)),zt=n=>vt(n)**2*(3-2*vt(n)),vn=(n,e,t)=>n+(e-n)*t,Ft=(n,e)=>Cn(n[0]-e[0],n[1]-e[1]),di=(n,e)=>M2(e[1]-n[1],e[0]-n[0]),Le=([n,e],t,i,r=0)=>[n+i*_i(t)-r*hn(t),e+i*hn(t)+r*_i(t)],Zr=([n,e],t,[i,r])=>[(i-n)*_i(t)+(r-e)*hn(t),(r-e)*_i(t)-(i-n)*hn(t)],un=(n,e,t)=>[vn(n[0],e[0],t),vn(n[1],e[1],t)],qf=(n,e)=>en(n/128)+","+en(e/128),Xf=(n,e)=>"HY_"+[n,e].map(t=>(t=en(t/128),(t<0?"-":"+")+String(ce(t)).padStart(2,"0"))).join("_"),fr=n=>n.slice(1).reduce((e,t,i)=>e+Ft(n[i],t),0);function Qi(n,e){for(let t=1;t<n.length;t++){const i=n[t-1],r=n[t],s=Ft(i,r);if(e<=s||t===n.length-1)return[un(i,r,vt(e/s)),di(i,r)];e-=s}}function Wt(n,e,t){let i=1/0,r=0,s;for(let o=1;o<n.length;o++){const[a,l]=n[o-1],c=n[o][0]-a,A=n[o][1]-l,f=c*c+A*A,d=vt(((e-a)*c+(t-l)*A)/(f||1)),g=e-a-d*c,m=t-l-d*A,p=g*g+m*m;p<i&&(i=p,s=[Math.sqrt(i),r+d*Math.sqrt(f),(m*c-g*A)/Math.sqrt(f),o,d]),r+=Math.sqrt(f)}return s}const An=[["03-01","S3",24,5.95,12],["03-02","S14",33,6.2,14]].map(([n,e,t,i,r])=>{const s=Pt[n],o=Te[e].p,a=n==="03-01"?o.length-1:3;return{id:n,p:s,a:di(s,o[a-1]),half:t,drop:i,span:r}}),Yf=(n,e)=>n.id==="03-01"?fn(0,-24.73-e)*.11342+fn(0,e-93.94)*.2226:0,Fc=(n,e)=>n.id==="03-01"&&e<0?75:144,Kf=(n,e,t=0)=>Le(n.p,n.a,e,t+Yf(n,e));function Jf(n,e){const[t,i]=Zr(n.p,n.a,e);return[t,i-Yf(n,t)]}const No=["B1","B2"].map(n=>({...Te[n],id:n,l:fr(Te[n].p)})),yo=-8.1,fc=-7.47,$r=[42.2,-423.15],pi=[-1774.21,-132.2],Ma=Te.K7.p.at(-1),Mo=Te.W2.p.at(-1),ki=Pt["07-02"];function w2(n){const e=vt((n+1880)/10,0,jr.length-1.001),t=en(e),i=o=>vn(jr[t][o],jr[t+1][o],e-t);let r=i(0),s=i(1);if(n<-1880){const o=zt((-1880-n)/142),a=-2590+1.9*(n+1880);r=vn(r,a-62,o),s=vn(s,a+62,o)}return[r,s]}function St(n,e){if(n>-1410)return 0;if(n>-1910){for(const a of An){const[l,c]=Jf(a,[n,e]),A=Fc(a,l);if(ce(l)>a.half+A||ce(c)>a.span+11)continue;const f=zt((ce(c)-a.span)/11),d=vt((ce(l)-a.half)/A),g=d<.1?d*d/.18:d>.9?1-(1-d)**2/.18:(d-.05)/.9;return-a.drop*(1-g)*(1-f)}return 0}if(n>-2150)return 0;const[t,i]=w2(e),r=fn(t-n,n-i),s=fn(r,0);let o=0;if(n<-2740&&e<-1490){const a=Cn((n-ki[0])*.85,e-ki[1]);o=57*(1-zt((a-16)/351))*(1+.058*hn(n/25)*hn(e/39)*zt((a-20)/100)),o*=zt((-e-1490)/160)}if(n<-2180&&e<-1810){const a=Ft([n,e],Mo);let l=Wt(Te.W1.p,n,e)[0];n<-2920&&(l=zi(l,Wt(Te.W2.p,n,e)[0]+30));const c=l-37,A=vn(-10.8,o,zt((c+4)/34)),f=o-10.8*(1-zt(s/13));return vn(f,vn(-1,A,zt(a/46)),zt((-e-1880)/150))}if(n>-2237&&n<-2207&&ce(e+250)<11){const a=Wt(Te.K7.p.slice(-2),n,e)[0];if(a<6)return zi(-10.8*(1-zt(s/13)),vn(-8.5*vt((-2209.5-n)/14),0,zt((a-2)/4)))}if(n>-2245&&n<-2188&&ce(e+181)<33){const a=o-10.8*(1-zt(s/13)),l=-7.79+.06*hn(e*.66+n*.31)+.09*_i(e*.29);return vn(a,fn(a,l),1-zt((Cn((n+2216)*1.43,e+181)-20)/12))}return r<0?-10.8:o-10.8*(1-zt(s/13))}function jf(n,e){return n.id==="B2"&&["K6","W3","S13"].some(t=>Wt(Te[t].p,...e)[0]<Te[t].w/2+1.2)}function Zf(n,e){return 1.85*hn(Ne*vt((e-102)/(n.l-204)))**2}function B2(n,e){if(n[0]==="B"){const t=No[n==="B1"?0:1];return Zf(t,Wt(t.p,...e)[1])}return n==="K7"||n==="K6"||n==="S16"||n==="S17"||n==="S15"||n==="S13"||n==="S14"&&e[0]<-2e3?0:n==="W3"&&Ft(e,Mo)<42?vn(-1,St(...e),zt(Ft(e,Mo)/42)):St(...e)}function Ni(n,e){if(["W3","W4","W5"].includes(n)){const t=Ft(e,Mo);return vn(-1,St(...e),zt(t/48))}return n==="K7"?fc*vt((-2210.6-e[0])/13):B2(n,e)}const $f=Object.entries(Te).filter(([,n])=>n.kind==="street"),b2=$f.flatMap(([n,e])=>e.p.map(t=>({id:n,p:t,w:e.w}))),T2=$f.flatMap(([n,e])=>b2.flatMap(t=>{if(t.id===n)return[];const[i,r]=Wt(e.p,...t.p);return i>1||["S3","S4"].includes(n)&&["S3","S4"].includes(t.id)?[]:[{id:n,along:r,buffer:t.w/2+2.2}]}));function R2(){const n=new Map,e=new Map;function t(p){const h=qf(...p);return n.has(h)||n.set(h,{k:h,objects:[],lots:[],spans:[]}),n.get(h)}function i(p,h,u,v=0,I={}){const E=Cn(h,u)/2+.35,S={p,w:h/2,d:u/2,a:v,...I};for(let y=en((p[0]-E)/128);y<=en((p[0]+E)/128);y++)for(let b=en((p[1]-E)/128);b<=en((p[1]+E)/128);b++){const w=y+","+b;e.has(w)||e.set(w,[]),e.get(w).push(S)}}function r(p,h,u=0,v=0,I=1,E=215,S=!1){t(h).objects.push({id:"old-"+p,p:h,a:u,y:v,size:I,range:E,review:S})}function s(p,h,u,v,I,E="街坊"){t(p).lots.push({p,w:h,d:u,a:v,floors:I,tag:E}),i(p,h,u,v,{review:!0})}function o(p,h,u,v){let I=0;for(let E=1;E<h.length;E++){const S=h[E-1],y=h[E],b=Ft(S,y),w=Math.ceil(b/42);for(let _=0;_<w;_++){const x=un(S,y,_/w),T=un(S,y,(_+1)/w);t(un(x,T,.5)).spans.push({id:p,p:x,q:T,w:u,kind:v,d:I+b*_/w,l:b/w})}I+=b}}for(const[p,h]of Object.entries(Te))if(h.kind!=="boat"&&p!=="K7"){const u=p==="K2"?[...h.p.slice(0,-2),[14.308,-405],[26.57,-405],[26.57,-449.51]]:h.p;o(p,u,h.w,h.kind)}o("K7",Te.K7.p.slice(-2),3,"art");for(const p of Pc)o("rail"+p.id,p.p,1.435,"rail");let a=186;const l=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296,c=Object.entries(Te).filter(([,p])=>p.kind==="street"||p.kind==="foot"),A=(p,h,u)=>c.every(([v,I])=>v===u||Wt(I.p,...p)[0]>I.w/2+h),f=[];function d(p,h,u,v,I=23){const E=Te[p];for(let S=u;S<zi(v,fr(E.p)-8);S+=I){const[y,b]=Qi(E.p,S),w=9+l()*3,_=I-1-l()*3,x=Le(y,b,0,h*(E.w/2+w/2+4.6)),T=b+(h>0?Ne:0);if(!A(x,Cn(_,w)/2+1.3,p)||f.some(([P,L])=>Ft(P,x)<L+_*.5+.6)||x[0]<-1450&&x[0]>-1870&&x[1]<-800||p==="S2"&&x[1]>-448&&h===1)continue;f.push([x,_/2]);const R=2+en(l()*3);if(!(p==="S9"&&(Ft(x,[-151,-419])<8||Ft(x,[-151,-159])<8))&&(s(x,_,w,T,R,"商住"),p==="S9"||p==="R18"||p==="S2"&&S<401)){const P=_/ms(_/3.45);r("hood",Le(x,T,-_/2+P*.5,w/2+.56),T,2.32,1,118,!0),r("bay",Le(x,T,_/2-P*.5,w/2+.22),T,4.36,1,117,!0),r("balcony",Le(x,T,-_/2+P*1.5,w/2+.62),T,3.75,1,110,!0)}}}d("S9",-1,23,450,16);for(const p of["S1","S2","S3","S5","S7","S8","S10","S12","S14"])for(const h of[-1,1])p==="S1"&&h===-1||p==="S10"&&h===1||p==="S7"&&h===-1||d(p,h,p==="S3"?32:22,p==="S5"?505:p==="S14"?306:p==="S8"?176:1e4,p==="S3"?34:24);for(const p of["R18","R26","R27","R28","R20"])d(p,-1,38,302,26);for(const[p,h]of c)if(!(!p.startsWith("S")||h.kind!=="street"))for(let u=13;u<fr(h.p)-10;u+=14+l()*6){const[v,I]=Qi(h.p,u);for(const E of[-1,1]){const S=Le(v,I,0,E*(h.w/2+1.18));!A(S,3.5,p)||ce(S[0]+1661)<159&&S[1]<-800||ce(S[0])<32&&ce(S[1])<48||p==="S9"&&E===1||p==="S13"||p==="S16"||St(...S)<-.1||(r("shade-tree",S,l()*6,0,.76+.46*l(),270),i(S,.38,.38))}}for(const p of[-105,-70])for(const h of[-264,-231,-198])s([p,h],27,13,0,4,"宿舍");for(let p=0;p<3;p++)for(let h=0;h<3;h++){const u=-33+18.5*p,v=-290+33.6*h;for(const I of[-1,1])r("goal",[u,v+13.4*I],I>0?0:Ne),i([u,v+14.8*I],.48,.8)}for(const p of[-31,-23,-15,-7])for(const h of[-333,-326,-319])r("ping",[p,h]),i([p,h],1.81,2.74);for(const p of[-184,-217,-247,-284])for(const h of[-115,-101,-77,-62]){const u=[h,p+3.6];r("shade-tree",u,(h+p)*.45,-.03,.86,162),i(u,.4,.4)}for(const p of[-183,-217,-245,-282])for(const h of[-87,-49])r("promenade",[h+2.54,p+2.86],0,0,1,118);for(const p of[-44,12])for(const h of[-307,-206])r("lights",[p,h]);for(let p=-402;p<-189;p+=11)for(const h of[8,19])(p<-370||p>-341)&&(r("shade-tree",[h,p],l()*6),i([h,p],.38,.38));r("grandstand",[114,-296]),i([114,-296],6.7,77),r("arbor",C2,-Ne/2,-.208);for(const[p,h,u]of I2)for(const v of[-1,1]){const I=p+v*1.36;for(let E=0;E<=u;E++)i([I,h-3*E],.26,.26),E&&E%3===0&&i([I,h-3*E+1.5],.46,2.49)}r("dining",$r,Ne),r("bike-shed",[-102,-126]);for(let p=0;p<10;p++)r("citybike",[-108+p*1.3,-126],.27,0,1,56);i([-102,-126],15,2),r("booth",[-144.5,-159],1.57),i([-144.5,-159],2.42,2.12),r("studio-print",[-151,-419],-Ne/2,0,1,143,!0),i([-151,-419],6.7,5.4,-Ne/2,{review:!0});for(let p=0;p<7;p++)for(const h of[-1,1]){const u=[-1848-p*16,-960+h*7];r("booth",u,h===1?Ne:0,0,1,125),i(u,2.15,2.45)}for(const p of[-967,-953])for(let h=0;h<15;h++){const u=-1952+h*8;i([u,p+(p===-967?-2.1:2.1)],6.8,1.36)}for(let p=0;p<4;p++)r("citybike",[-1818-p*.92,-979],.32);for(let p=0;p<5;p++)r("booth",[-2201,-402-5*p],Ne/2,0,1,130),i([-2201,-402-5*p],2.45,2.16);const g=Le(Pt["04-01"],-.14,12),m=1.71;r("second",Le(g,m,-1,-5),m);for(const[p,h]of[[[-2032,-483],[-1900,-509]],[[-1900,-509],[-1876,-410]],[[-2047,-474],[-2062,-436]],[[-2057,-381],[-2011,-208]]])i(un(p,h,.5),Ft(p,h),.35,di(p,h));for(const p of[-2020,-2006,-1992,-1978,-1964,-1950,-1936])for(const h of[-452,-436,-273])r("shade-tree",[p,h],l()*Ne,0,1,250),i([p,h],.35,.35);for(const p of[-1,1])i(Le(g,m,p*16.7,0),24.4,1.6,m);for(const[p,h]of[["04-02",-.21],["04-03",-.26]]){const u=Pt[p];r("classwing",u,h),i(u,50,18,h)}s([-1916,-377],34,12,1.35,3,"校舍"),s([-1960,-226],48,23,-.2,3,"校舍"),r("station",pi,Ne/2),r("platform",[-1756,-198],Ne/2,.515),r("station-sign",[-1755,-165],-Ne/2,.5),r("footbridge",[-1728,-4],Ne/2);for(const p of[-1711,-1754])for(const h of[-76,-95])r("promenade",[p,h]);for(const p of[-1,1])i(Le([-2039.69,-480.92],-.21,p*5.12),4.16,2.66,-.21);for(const p of[-1,1])i([26.57+p*6.21,-443],4.21,2.73);for(const p of[-967,-953])for(let h=0;h<16;h++)for(const u of[-1,1])i([-1956+h*8,p+3.66*u],.14,.14);for(let p=0;p<4;p++)r("carriage",[-1726+1.32*p,-109-p*24.45],-1.516,.19);for(let p=0;p<5;p++)r("promenade",[-1791,-107-p*12]);for(let p=0;p<4;p++)r("promenade",[-2216,-274-p*24]);r("ferry",Pt["06-07"],Ne/2,yo-.23),r("pavilion",[-3007,-2016],-.33,St(-3007,-2016));for(const p of[[-3007,-2016],Le(ki,0,-6,-9)])i(p,8.12,11.94,p[0]<-3100?.6:-.33);for(let p=0;p<80;p++){const h=[-3008+l()*115,-2020+l()*88];St(...h)<-.1||Ft(h,[-3007,-2016])<8||["W3","W4","W5"].some(u=>Wt(Te[u].p,...h)[0]<5)||r("pine-tree",h,l()*6,St(...h)-.14,.8+l()*.69,255)}r("pavilion",Le(ki,0,-6,-9),.6,57);for(const p of["W4","W5"])for(let h=30;h<fr(Te[p].p)-16;h+=36){const[u,v]=Qi(Te[p].p,h),I=Le(u,v,0,2);r("stone-lamp",I,v,St(...I))}for(let p=0;p<1200;p++){const h=[-2800-l()*798,-2010+l()*510];St(...h)<1||Ft(h,ki)<24||["W3","W4","W5","S15"].some(u=>Wt(Te[u].p,...h)[0]<6)||r("pine-tree",h,l()*6,St(...h)-.26,.8+l()*.7,355)}for(const p of["K6","W3"])for(let h=30;h<fr(Te[p].p);h+=11){const[u,v]=Qi(Te[p].p,h),I=Le(u,v,0,6);ce(I[1]+379)<18||ce(I[1]+1460)<54||St(...I)<-1||r("shade-tree",I,l()*6,St(...I),.8+l()*.54,225)}return{cells:n,solids:e}}function D2(n,e){e.barriers=e.barriers.filter(s=>!(s.x===-22.05&&s.z===-109.31)),d2(e);const t={review:!0,year:2004};function i(s,o,a=0){if(s<-3655||s>380||o<-2330||o>278)return;const l=[s,o];if(s>-76&&s<62&&o>-161&&o<11){const[c,A]=Df(s,o);if(c>-51&&c<37&&A<44&&A>-127)return t.year===2004&&Cn(c+22.05,A+109.31)<1.37||t.year===2016&&ce(A-lc.z+8.56)<.32&&_2.some(f=>ce(c-f)<.32)||t.year===2016&&ce(A+117.72)<.64&&ce(ce(c+4.14)-4.35)<.54||A>-82.63&&A<-80.09&&c>-15.62&&c<-10.06?void 0:A<gs&&A>-40.1&&Math.abs(c)<33.73?a>1.2||A>gs-.36&&ce(c)>3.04?void 0:x2(c,A):S2(c,A)?v2(c,A,a,e.barriers)?void 0:y2(c,A,a,e.floors):p2(l,a)}if(!(ce(s-24)<.27&&o<-202&&o>-375&&(o+375)%35<30)&&!(ce(s-108)<.24&&o>-381&&o<-202||s>24&&s<108&&(ce(o+202)<.24||ce(o+381)<.24))&&!(s>=-131&&s<=126&&o>-443&&o<1&&(o>-1&&ce(s)>21||o<-441.9&&ce(s-26.57)>4||s>124.9||s<-129.48&&(t.year===2016||ce(o+164.75)>2.7)))&&!(ce(s+130)<.45&&o>-443&&o<0&&(t.year===2016||ce(o+164.75)>2.7))&&!(ce(o+164.75)<3.05&&ce(s+132.5)<.26&&t.year===2016)){for(const c of n.solids.get(qf(s,o))||[]){if(!t.review&&c.review||ce(s-c.p[0])>c.w+c.d+.25||ce(o-c.p[1])>c.w+c.d+.25)continue;const[A,f]=Zr(c.p,c.a,l);if(ce(A)<c.w+.22&&ce(f)<c.d+.22)return}if(ce(s-$r[0])<9.3&&ce(o-$r[1])<6.25){const[c,A]=Zr($r,Ne,l);return ce(A+5.9)<.35&&ce(c)>1.12||A>3.36||c<-8.56||c>8.56&&(A<2.17||A>3.14)||[-6,-2.8,2.8,6].some(f=>ce(c-f)<1.13)&&[-4,-1.55,.9].some(f=>ce(A-f)<1.06)||c<-7.6&&ce(A+3)<1.25?void 0:.12}if(s<-1755&&ce(s-pi[0])<10.3&&ce(o-pi[1])<15.3){const[c,A]=Zr(pi,Ne/2,l);return ce(c)>14.6||A<-9&&ce(c)>1.15||ce(A-6.74)<.6&&ce(c)>1.19||ce(A+2.4)<1.1&&c<-2.79||A>6&&ce(c)>1.22&&ce(c)<1.8?void 0:.07}if(s<-1440&&s>-1910){const c=ce(s+1728),A=ce(c-28);if(A<1.56&&o>=-5.53&&o<=11.68)return 7.385*vt((11.68-o)/13.94);if(c<28.3&&ce(o+4)<1.54&&a>6.96)return 7.385;if(c<30&&ce(o+4)<1.95&&a>5||A<1.94&&o>-5.95&&o<11.68)return;if(ce(s+1756)<4.05&&o>-292&&o<-56)return .518;if(ce(s+1756)<4.05&&o>-56&&o<-49)return .518*(-49-o)/7;if(ce(o+132.2)<2&&s>=-1764&&s<=-1760)return .518*(s+1764)/4;if(ce(s+1728)<6&&o<-95&&o>-202&&ce(s+1726+.054*(o+109))<1.9)return;for(const f of An){const[d,g]=Jf(f,l);if(ce(d)<f.half+Fc(f,d)&&ce(g)<f.span+.34)return ce(g)>f.span-.37||ce(d)<f.half+.2&&f.id==="03-01"&&ce(g-1.65)<.55||ce(d)<f.half+.22&&ce(ce(g)-(f.span-2.82))<.17||ce(ce(d)-f.half-11)<.33&&ce(ce(g)-(f.span-3.32))<.27?void 0:St(s,o)+(ce(g)>f.span-2.76?1.15*vt(1-(ce(d)-f.half)/50):0)}if(Pc.some(f=>Wt(f.p,s,o)[0]<2.08))return}if(s<-2150){for(const A of No){const[f,d]=Wt(A.p,s,o);if(f<A.w/2+1.72)return d>.4&&d<A.l-.4&&f>A.w/2+1.12&&!jf(A,l)?void 0:Zf(A,d)+.03}if(s>-2240&&s<-2209&&ce(o+250)<10){const[A]=Wt(Te.K7.p.slice(-2),s,o);if(A<1.43||s<-2225&&ce(o+252)<4.1)return Ni("K7",l)}if(o<-1440&&s<-2770){for(const A of["W3","W4","W5"])if(Wt(Te[A].p,s,o)[0]<Te[A].w/2+.1)return Ni(A,l)}if(Wt(Te.K6.p,s,o)[0]<2.17||Wt(Te.S16.p,s,o)[0]<6.5||Wt(Te.S13.p,s,o)[0]<6)return 0;const c=St(s,o);return ce(s+2216)<23&&ce(o+181)<32&&c>=yo+.061?c:c<yo+.3?void 0:c}return St(s,o)}}function r(s,o,a){const l=Math.ceil(Cn(o,a)/.078);let c=0;function A(f,d){const g=i(f,d,s.y);return g==null||ce(g-s.y)>.239?!1:(c+=Cn(s.x-f,s.z-d),s.x=f,s.z=d,s.y=g,!0)}for(let f=0;f<l;f++)A(s.x+o/l,s.z+a/l)||(A(s.x+o/l,s.z),A(s.x,s.z+a/l));return c}return Object.assign(t,{ground:i,walk:r})}const uc=new yr,L2=new yc(.5,.5,1,9);new pt;const Qr=new Mt,U2=new tt;async function P2(n,e){const t=Object.values(e.index.terrain),i=["map","normalMap","roughnessMap"],r=await n.lease({tx:[...new Set(t.flatMap(l=>i.map(c=>e.index.materials[l][c]).filter(c=>c!=null)))]}),s={};for(const[l,c]of Object.entries(e.index.terrain)){const A=r.get(c,uc);s[l]=A}for(const l of Object.values(s))l.metalness=0;s.grass.color.setRGB(.69,1.18,.93);function o(l,c,A="solid"){const f=new LA(c);n.weather.bind(f,{id:l,kind:A,category:l==="line"?"地面":"建筑"});const d=f.onBeforeCompile;f.onBeforeCompile=(g,m)=>{d(g,m),g.uniforms.wxDrift.value=0},s[l]=f}o("mass",{roughness:.78}),o("line",{roughness:.78,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),o("window",{roughness:.21,metalness:.4,envMapIntensity:1.4},"glass"),o("sand",{roughness:.95,map:s.pave.map,color:new tt().setRGB(4.29,3.27,1.94)}),o("river",{color:4353647,roughness:.23,metalness:.3,envMapIntensity:1.14,side:Mn},"water");const a=s.river.onBeforeCompile;return s.river.customProgramCacheKey=()=>"huayuan-wave",s.river.onBeforeCompile=(l,c)=>{a(l,c),l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  vec2 ripple=wxPosition.xz;
  ripple+=vec2(sin(.54*ripple.y+sin(.39*ripple.x)),cos(ripple.x*.36+sin(ripple.y)))+.26*sin(ripple*1.55+wxSeconds*.6);
  float wave=sin(ripple.x*2.4+sin(ripple.y*2.8+wxSeconds*.8)+wxSeconds*1.5)*.053+sin(ripple.x*7.+ripple.y*4.-wxSeconds*.8)*.034;
  normal=normalize(normal+mat3(viewMatrix)*vec3(wave,.0,cos(ripple.x*8.-ripple.y*11.+wxSeconds)*.041));
  `)},s}function wo(n,e){const t=new jn,i={},r={};function s(f,d,g,m,p,h,u,v,I=0,E=0,S=!0){const y=f+d.id+(S?"c":"n"),b=i[y]??={g:d,m:n[f],cast:S,rows:[]};Qr.position.set(g[0],m,g[1]),Qr.rotation.set(0,-I,E,"YXZ"),Qr.scale.set(p,h,u),Qr.updateMatrix(),b.rows.push([Qr.matrix.clone(),v])}const o=(f,d,g,m,p,h,u=0,v="mass",I=!0)=>s(v,uc,f,d,g,m,p,h,u,0,I);function a(f,d,g,m,p){s("mass",L2,f,d,g,m,g,p)}function l(f,d,g,m,p,h,u,v="mass",I=!0){const E=Ft(f,d);s(v,uc,un(f,d,.5),(g+m)/2,Math.hypot(E,m-g)+.015,h,p,u,di(f,d),Math.atan2(m-g,E),I)}function c(f,d,g,m,p,h=4){const u=r[f]??={pos:[],idx:[],uv:[]},v=u.pos.length/3;for(const I of[d,g,m,p])u.pos.push(...I),u.uv.push(I[0]/h,I[2]/h);u.idx.push(v,v+2,v+1,v+1,v+2,v+3)}function A(){for(const{g:f,m:d,rows:g,cast:m}of Object.values(i)){const p=new xo(f,d,g.length);g.forEach(([h,u],v)=>{p.setMatrixAt(v,h),p.setColorAt(v,U2.setHex(u))}),p.castShadow=e&&m,p.receiveShadow=e,p.computeBoundingSphere(),t.add(p)}for(const[f,{pos:d,idx:g,uv:m}]of Object.entries(r)){const p=new pn;p.setAttribute("position",new Ut(d,3)),p.setAttribute("uv",new Ut(m,2)),p.setIndex(g),p.computeVertexNormals(),p.computeBoundingSphere();const h=new Ot(p,n[f]);h.receiveShadow=e,t.add(h)}return t}return{box:o,rod:a,beam:l,strip:c,finish:A}}function wa(n){n.removeFromParent(),n.traverse(e=>{e.isInstancedMesh?e.dispose():e.geometry&&e.geometry.dispose()})}function F2(n,e,t){const i=n*256,r=e*256,s=n>=-8&&n<=-6&&[-4,-5,-6,-7].includes(e),o=n<-8&&n>=-15&&e>=-10&&e<=1,a=s||n===-9&&e===-1?128:o?64:1,l=new vs(256,256,a,a);l.rotateX(-Ne/2),l.translate(i+128,0,r+128);const c=l.attributes.position,A=l.attributes.uv;for(let d=0;d<c.count;d++){const g=c.getX(d),m=c.getZ(d);A.setXY(d,g/4.5,m/4.5),c.setY(d,St(g,m)-.07)}l.computeVertexNormals();const f=new Ot(l,t.grass);return f.receiveShadow=!0,f}const Jt=16248535,Ui=4018517,es=15394263,ts=10000530;function Q2(n,e,t){const{p:i,q:r,id:s,kind:o,w:a,l}=e,{box:c,beam:A,rod:f,strip:d}=n,g=di(i,r),m=o==="street",p=o==="bridge",h=o==="rail";if(s==="K7"||s==="S0")return;const u=p||s==="K7",v=m?T2.filter(b=>b.id===s&&b.along+b.buffer>e.d-3&&b.along-b.buffer<e.d+l+3):[],I=Math.ceil(l/(v.length?2:u||s[0]==="W"?2.5:s==="S3"||s==="S4"||s==="S14"?3.5:12)),E=b=>Ni(s,b),S=m||p,y=p?1.62:m?a>=22?3.45:a>6?2.25:1.6:0;for(let b=0;b<I;b++){const w=un(i,r,b/I),_=un(i,r,(b+1)/I),x=E(w),T=E(_);if(h){const H=An.some(F=>ce(Zr(F.p,F.a,un(w,_,.5))[1])<F.span+2);A(w,_,H?.07:-.095,H?.07:-.095,3.22,.27,6314836,"mass",!1);for(const F of[-1,1])A(Le(w,g,0,F*.72),Le(_,g,0,F*.72),.22,.22,.082,.16,9734010,"mass",!1);if(t)for(let F=0;F<Ft(w,_);F+=.79)c(Le(w,g,F),.1,.21,.12,2.57,5326912,g,"mass",!1);continue}const R=(H,F,j,U)=>{const Q=Le(H,g,F,j);return[Q[0],(H===w?x:T)+U,Q[1]]},P=S?.024:.045,L=(H,F,j,U,Q=4,V=.025)=>d(H,R(w,-V,F,U),R(_,V,F,U),R(w,-V,j,U),R(_,V,j,U),Q);if(S){const H=v.some(F=>ce(e.d+(b+.5)*l/I-F.along)<F.buffer);if(L("road",-a/2,a/2,P,5,H?.95:.06),H)continue;for(const F of[-1,1]){const j=F*a/2;L("pave",zi(j,j+F*y),fn(j,j+F*y),.103,3),(t||p)&&(A(Le(w,g,0,j),Le(_,g,0,j),x+.073,T+.073,.145,.126,11644834,"mass",!1),a>=8&&A(Le(w,g,0,j-F*.31),Le(_,g,0,j-F*.31),x+.04,T+.04,.11,.009,14868427,"line",!1))}a>=8&&A(Le(w,g,0,-.13),Le(_,g,0,-.13),x+.04,T+.04,.126,.012,15183171,"line",!1)}else s==="K1"||s==="K2"&&w[1]>-162||s==="K3"&&w[0]>-63||s==="K4"&&w[1]>-63||(L("pave",-a/2,a/2,P,3),(s==="K7"||s[0]==="W")&&A(w,_,x-.22,T-.22,a,.46,s==="K7"?9401944:ts));if(p){const H=No[s==="B1"?0:1],F=un(w,_,.5);if(A(w,_,x-.54,T-.54,a+2*y,1.07,10525582),!jf(H,F))for(const j of[-1,1]){const U=j*(a/2+1.32),Q=Le(w,g,0,U),V=Le(_,g,0,U);if(A(Q,V,x+1.23,T+1.23,.22,.17,es),A(Q,V,x+.3,T+.3,.32,.39,ts),c(Q,x+.77,.23,1.38,.28,es,g),t)for(let q=1;q<4;q++)c(un(Q,V,q/4),x+.78,.09,.71,.1,es,g)}}}if(!h)for(let b=Math.ceil(e.d/6)*6;b<e.d+l;b+=6){const w=Le(i,g,b-e.d),_=E(w);if(!v.some(x=>ce(b-x.along)<x.buffer+2)){if(t&&a>=14&&S)for(const x of[-1,1])c(Le(w,g,0,x*a*.25),_+.045,2.95,.011,.112,15262676,g,"line",!1);if(b%30===0&&a>=8&&S&&b>0&&!(w[0]<-1500&&w[0]>-1840&&w[1]<-900))for(const x of p?[-1,1]:[1]){const T=Le(w,g,0,(a/2+y-.67)*x);if(f(T,_+4.07,.16,8.1,Ui),t){const R=Le(T,g,0,-x*1.77);A(T,R,_+7.77,_+8.5,.12,.12,Ui),c(R,_+8.44,.38,.14,.99,Jt,g)}}}}}function N2(n,e,t,i,r,s,o,a){const{box:l}=n,c=(h,u)=>Le(e,r,h,u),A=3.78+3.12*(s-1),f=i/2,d=ce(ms(e[0]+e[1]))%6,g=[14866631,12693919,14605003,13343358,13223865,14337452][d];if(l(e,A/2-.2,t,A+.4,i,g,r),l(e,A+.07,t+.42,.24,i+.76,8880506,r),!o)return;const m=ms(t/3.45),p=t/m;for(const h of[1,-1])for(let u=0;u<s;u++){const v=u===0?0:3.78+(u-1)*3.12,I=!u&&h===1&&a==="商住",E=h*f;l(c(0,E),v+3.1,t,.145,.55,es,r);for(let S=0;S<m;S++){const y=(S+.5)*p-t/2,b=[3757154,4544864,3622727,6848124][(u+d+S)%4];I?(l(c(y,E+.05),1.35,p-.23,2.78,.15,S%3===0?6451569:b,r),l(c(y,E+.16),3.15,p-.05,.85,.32,[9455672,5796979,4544117,10056260][(d+S)%4],r),l(c(y,E+.45),2.66,p,.105,.96,10787721,r),S%3!==0&&l(c(y,E+.14),1.21,.069,2.44,.048,12042941,r)):(l(c(y,E+h*.03),v+1.72,1.93,1.56,.15,es,r),l(c(y,E+h*.11),v+1.72,1.78,1.42,.055,b,r,"window"),l(c(y,E+h*.15),v+1.72,.056,1.42,.07,11975349,r),l(c(y,E+h*.17),v+.91,2.07,.13,.45,11513763,r),(d+S+u)%4===1&&h===1&&l(c(y-1,E+.24),v+1.16,.65,.54,.57,10329492,r))}}}function sA(n,e,t){const i=wo(t,e),r=wo(t,e);for(const s of n.spans)Q2(i,s,e);for(const s of n.lots)N2(r,s.p,s.w,s.d,s.a,s.floors,e,s.tag);return[i.finish(),r.finish()]}function O2(n,e){const t=[];function i(o,a,l,c=0){const A=wo(n,!0);l(A),t.push({p:o,r:a,root:A.finish(),era:c})}const r=(o,a,l,c=!1)=>{const A=Ft(a,l),f=di(a,l);o.beam(a,l,.28,.28,.35,.57,9342598),o.beam(a,l,2,2,.15,.12,6846060),c&&o.beam(a,l,1.25,1.25,.28,1.63,12499371);for(let d=.12;d<A;d+=c?4:.29){const g=c||d%3.48<.29;o.box(Le(a,f,d),1.07,g?.27:.042,g?2.26:1.85,g?.36:.042,g?12827818:5859164,f)}};function s(o,a,l,c){for(const A of[-1,1])o.box(Le(a,l,A*c/2),1.72,.91,3.55,1.33,13223352,l),o.box(Le(a,l,A*c/2),3.53,1.14,.21,1.63,6584947,l),o.box(Le(a,l,A*(c/2+1.9)),1.38,3.1,2.8,2.62,15131089,l),o.box(Le(a,l,A*(c/2+1.9),1.33),1.67,2.45,1.22,.077,4413797,l,"window"),o.box(Le(a,l,A*(c/2+1.9)),2.88,3.5,.19,3.38,5466198,l)}i([0,-199],512,o=>{for(const[a,l,c,A]of[[-130,-443,-130,-167.8],[-130,-161.7,-130,0],[-130,0,-21,0],[21,0,126,0],[126,0,126,-443],[-130,-443,22,-443],[31,-443,126,-443]])r(o,[a,l],[c,A],!0);s(o,[26.57,-443],0,9),o.box([26.57,-447],.021,9,.06,12,11775908);for(const a of[-167.8,-161.7])o.box([-132.5,a],1.55,.72,3.12,.52,10722960);for(const a of[33.2])for(const l of[-426.55,-425.04])o.box([a,l],1.41,.41,2.8,.125,3699562);o.box([33.2,-425.8],2.86,.8,.17,1.88,4356466),o.box([42,-422],-.08,28,.13,27,11184542),o.box([26,-425],.02,15,.05,3.8,13223091),o.box([42.2,-412],.034,3,.08,14,12565422),o.box([26,-405],.018,34,.05,3,12565422),o.box([26.57,-423],.012,4.12,.07,40,12433838),o.box([-78,-165],-.012,78,.068,4.33,12894132);for(const a of[-184,-217,-247,-284])o.box([-85,a],-.022,86,.071,4.2,12894132);o.box([-87,-225],-.008,4.46,.068,121,12894132),o.box([-49,-237],-.021,4,.065,146,12039337),o.box([-39,-181],.016,4.29,.066,39,12894132),o.box([-13,-198],.005,55,.062,3.98,12894132),o.box([65.41,-98],.01,5,.06,139,12039337),o.box([48,-30],.011,36,.06,4.93,12039337),o.box([41,-164.75],.016,53,.065,4.23,12039337),o.box([57,-396],-.018,90,.07,4.38,12039337),o.box([65,-292],-.061,64,.084,103,6521173),o.box([0,7.55],-.033,15,.11,15,12236719);for(let a=-4;a<=4;a++)o.box([a*1.02,26.54+a*.168],.059,.59,.012,20.5,Jt,.167,"line");for(let a=0;a<5;a++)r(o,[24,-375+a*35],[24,-345+a*35]);for(const[a,l]of[[[24,-202],[108,-202]],[[108,-202],[108,-381]],[[108,-381],[24,-381]]])r(o,a,l)});for(const o of[2004,2016])i([-132,-165],260,a=>{o===2016&&r(a,[-130,-168],[-130,-161.5],!0);for(const l of[-1,1]){const c=o===2004?[-131,-164.75+l*2.76]:[-132.5,-164.75+l*1.48],A=o===2004?0:Ne/2;for(let f=-7;f<=7;f++)a.box(Le(c,A,f*.196),1.2,.055,2.21,.058,3691341,A);for(const f of[.18,.94,2.19])a.box(c,f,2.94,.077,.086,2707019,A);a.box(c,.5,2.94,.84,.04,4682860,A)}},o),i([-14,-256],376,a=>{for(let l=0;l<3;l++)for(let c=0;c<3;c++){const A=[-33+18.5*l,-290+33.6*c];a.box(A,-.04,18.32,.13,33.35,o===2004?10921882:6328194),a.box(A,.03,15,.016,28,o===2004?11512475:10249040);for(const f of[-1,1]){a.box(Le(A,0,7.5*f),.053,.066,.018,28,Jt),a.box(Le(A,0,0,14*f),.053,15,.018,.08,Jt);for(const d of[-1,1])a.box(Le(A,0,2.45*d,11*f),.054,.07,.015,6,Jt);a.box(Le(A,0,0,8*f),.055,4.96,.014,.08,Jt)}a.box(A,.05,15,.018,.065,Jt);for(let f=0;f<20;f++){const d=2*Ne*f/20,g=2*Ne*(f+1)/20;a.beam(Le(A,d,1.8),Le(A,g,1.8),.055,.055,.076,.015,Jt)}}a.box([-15,-326],-.044,49,.15,25,9604220)},o),i(Pt["01-16"],410,a=>{for(let c=0;c<72;c++){const A=2*Ne*c/72,f=2*Ne*(c+1)/72,d=(g,m)=>{const p=c<36?1:-1;return[65+_i(g)*m,-292+hn(g)*m+p*49]};for(let g=0;g<9;g++){const m=32+g*1.15;a.beam(d(A,m),d(f,m),.028,.028,.06,.017,Jt),g<8&&a.beam(d(A,m+.575),d(f,m+.575),-.035,-.035,1.25,.104,o===2004?10387298:10506561)}}for(const c of[-1,1])for(let A=0;A<9;A++){const f=32+A*1.15;a.box([65+c*f,-292],.028,.057,.017,98,Jt),A<8&&a.box([65+c*(f+.575),-292],-.033,1.16,.102,98,o===2004?10387298:10506561)}for(const c of[-1,1])a.box([65+29*c,-292],.023,.123,.034,98,Jt),a.box([65,-292+49*c],.023,58,.034,.123,Jt);a.box([65,-292],.023,58,.032,.123,Jt)},o);for(const o of An)i(o.p,490,a=>{const{p:l,a:c,half:A,span:f,drop:d}=o,g=(m,p)=>Kf(o,m,p);a.box(l,-.49,2*A,1.03,f*2+4,9407357,c);for(const m of[-1,1]){a.box(g(0,m*f),-d/2,2*A,d+.08,.73,10197649,c),a.box(g(0,m*(f-1.44)),-d+.49,2*A,1.37,2.79,11841959,c);for(let p=-A+2;p<A;p+=5.6)a.box(g(p,m*(f-2.82)),-d+1.72,.072,1.02,.07,Jt,c),a.box(g(p,m*f*.5),-1.06,1.36,.082,.27,16771250,c);a.box(g(0,m*(f-2.82)),-d+2.23,2*A,.082,.08,Jt,c),a.box(g(m*A,0),.42,.88,.88,f*2+3,7762794,c);for(let p=-f;p<f;p+=.81)a.box(g(m*(A+.45),p),-.61,.12,.49,.78,Math.floor((f+p)/.81)%2?2369834:15383604,c);for(const p of[-1,1]){for(let u=A;u<A+Fc(o,m);u+=3){const v=St(...g((u+1.5)*m,0)),I=g((u+1.5)*m,p*f);a.box(I,v/2-.15,3.17,-v+.42,.73,11249305,di(g(u*m,p*f),g((u+3)*m,p*f)));const E=g(m*u,p*(f-1.4)),S=g(m*(u+3),p*(f-1.4)),y=b=>St(...g(b*m,0))+1.15*fn(0,1-(b-A)/50);a.beam(E,S,y(u)-.62,y(u+3)-.62,2.76,1.25,11775393)}const h=g(m*(A+11),p*(f-3.32));a.rod(h,-d+2.64,.19,5.24,14068541)}a.box(g(m*(A+11),0),-d+5.15,.21,.18,2*f-6.55,13742412,c)}if(o.id==="03-01"){a.box(g(0,1.65),-d/2,2*A,d,.78,9473664,c);for(const m of[-1,1])for(let p=0;p<15;p++)a.box(g(m*(A+.024),1.65),-d+.18+p*.338,.106,.34,.81,p%2?15185719:2435888,c)}});i([-1890,-960],319,o=>{for(const a of[-967,-953]){o.box([-1896,a],-.058,126,.16,11,10263700);for(let l=0;l<15;l++){const c=[-1952+l*8,a+(a===-967?-2.1:2.1)];o.box(c,.42,6.8,.79,1.36,9146497),o.box(c,.87,7,.115,1.55,13023908);for(let A=0;A<7;A++)o.box(Le(c,0,A-.5*6),1.07,.92,.29,1.25,[7890762,8161342,12091995,4746592][(l+A)%4]);for(const A of[-1,1])o.beam(Le(c,0,3.8*A,-1),Le(c,0,3.8*A,1),4.23,4.23,.16,.28,Ui)}for(const l of[-1,1])o.beam([-1958,a+2*l],[-1834,a+2*l],4.41,4.41,4.42,.17,5336691);for(let l=0;l<16;l++)for(const c of[-1,1])o.rod([-1956+l*8,a+3.66*c],2.2,.132,4.44,Ui)}}),i([-2e3,-375],392,o=>{s(o,[-2040,-481],-.21,7),o.box([-1977,-364],-.073,128,.108,195,12564906,-.19);for(const a of[Pt["04-02"],Pt["04-03"]]){o.box(a,-.13,51,.258,23.72,11184289,-.22);for(const l of[-1,1])o.box(Le(a,-.22,0,14.4*l),-.05,54,.099,4.21,11646373,-.22)}for(const[a,l]of[[[-2032,-483],[-1900,-509]],[[-1900,-509],[-1876,-410]],[[-2047,-474],[-2062,-436]],[[-2057,-381],[-2011,-208]]])r(o,a,l);o.box([-2065,-409],-.06,44,.1,15,12564902,-.13),o.box([-2042,-442],-.046,14,.08,75,11052953)}),i(pi,389,o=>{o.box([-1793,-132],-.05,34,.113,61,11315352),o.box([-1756,-174],.173,8.1,.69,236,10064519),o.box([-1752.45,-174],.54,.23,.055,236,15388771),o.beam([-1756,-56],[-1756,-49],.4,-.115,8.1,.23,ts),o.beam([-1764,-132.2],[-1760,-132.2],-.1,.413,4,.215,ts);for(const a of[-1806,-1790])for(const l of[-106,-158])o.rod([a,l],3.5,.13,7,Ui);for(const a of[-1,1]){const l=-1728+28*a;o.box([-1728+19*a,-4],7.15,21.18,.47,3.7,11644325);for(const c of[-1,1]){o.box([-1728+(c===1?17.32:19)*a,-4+1.75*c],7.97,c===1?17.68:21.12,1.2,.14,8949643),o.beam([l+c*1.69,-2.26],[l+c*1.69,11.68],8.39,1.04,.095,.12,Ui);for(let A=0;A<=41;A+=2)o.rod([l+c*1.69,-2.26+A*.34],(41-A)*.18+.51,.067,1,Ui)}o.box([l+1.72*a,-4],7.97,.14,1.2,3.7,8949643);for(let c=0;c<41;c++)o.box([l,-2.09+c*.34],(41-c)*.09,3.42,(41-c)*.18,.35,ts)}});for(const o of No)i(un(o.p[0],o.p.at(-1),.5),972,a=>{const l=di(o.p[0],o.p.at(-1)),c=o.id==="B1"?15:10,A=o.l/c,f=(d,g)=>Le(o.p[0],l,d,g);for(let d=0;d<=c;d++){const g=Ni(o.id,f(d*A,0));if(a.box(f(d*A,0),g-6.4,3.77,11.4,o.w+1.6,8486256,l),o.id==="B1"&&d<c)for(let m=0;m<16;m++){const p=(d+m/16)*A,h=p+A/16,u=v=>Ni(o.id,f(v,0))-1.32-5.2*(1-hn(Ne*(v/A-d)));if(a.beam(f(p,0),f(h,0),u(p),u(h),o.w+2.44,1,11315862),m%2===0){const v=u(p),I=Ni(o.id,f(p,0))-.85;a.box(f(p,0),(v+I)/2,1,I-v,o.w+1.5,8751225,l)}}}});return i(Ma,445,o=>{o.box([-2205,-411],-.044,14,.118,32,11905686),o.box(Ma,fc-.28,14,.53,8.6,8872521);for(const l of[-1,1])for(let c=0;c<5;c++)o.rod(Le(Ma,0,c*3-6,l*3.76),-8.6,.28,3.67,5652272);for(let l=0;l<44;l++){const c=un(Te.K7.p[1],Te.K7.p[2],(1+13*(l+.5)/44)/24.528);o.box(c,Ni("K7",c)-.14,.34,.34,3.2,12367269,.164)}o.box([-2210.13,-248.24],-.12,1.32,.28,3.2,12367269,.164),o.box([-2225.8,-250.84],fc-.21,4.95,.46,3.24,8872521,.164);const a=(l,c)=>[l,St(l,c)+.016,c];for(let l=-212;l<-149;l++)for(let c=-2240;c<-2192;c++){const A=St(c+.5,l+.5);A>-6.72||A<-9.52||o.strip("sand",a(c,l),a(c+1,l),a(c,l+1),a(c+1,l+1),6)}}),t}function G2(n){const e=wo(n,!1);return e.box([-2790,-1140],yo-.12,1840,.24,3510,16777215,0,"river",!1),e.finish()}function k2(n,e,t,i,r,s,o){const a=new Map,l=new Map,c=new Map,A=O2(t),f=G2(t);for(const Q of A)e.add(Q.root);e.add(f);let d=!0,g=0,m=0,p=0,h="",u=0,v=0;const I=s?494:710,E=s?840:2160,S=new z;function y(Q){let V=c.get(Q);if(!V){const q=Q+".hy",$=i.index.tiles[q];V={refs:0,id:Q,bytes:0},c.set(Q,V),V.job=(async()=>{const ue=await r.lease($);try{const Re=await yf(await i.read(q),i);V.bytes=Re.bytes;const Oe=Re.list.map(ee=>({g:Re.geometry[ee.g],mat:ue.get(ee.a,Re.geometry[ee.g]),cast:ee.cast})),Z=new jn;for(const ee of Oe)Z.add(new xo(ee.g,ee.mat,1));await o(Z);for(const ee of Z.children)ee.dispose();return V.drop=()=>{ue.release();for(const ee of Re.geometry)ee.dispose()},Oe}catch(Re){throw ue.release(),Re}})()}return V.refs++,V}function b(Q){if(--Q.refs)return;function V(){Q.refs||c.get(Q.id)!==Q||(c.delete(Q.id),m++,Q.drop?.())}Q.job.then(V,V)}function w(Q,V,q){const $=y(q);Q.refs.push($),p++;const ue=$.job.then(Re=>{if(!Q.dead){for(const{g:Oe,mat:Z,cast:ee}of Re){const Ae=new xo(Oe,Z,V.length),Ce=new Mt;V.forEach(({p:he,a:qe,y:At,size:D},Fe)=>{Ce.position.set(he[0],At,he[1]),Ce.rotation.y=-qe,Ce.scale.setScalar(D),Ce.updateMatrix(),Ae.setMatrixAt(Fe,Ce.matrix)}),Ae.castShadow=ee,Ae.receiveShadow=!0,Ae.computeBoundingSphere(),(V[0].review?Q.houses:Q.models).add(Ae)}d=!0}}).catch(Re=>{h=String(Re),console.error(Re)}).finally(()=>p--);Q.jobs.push(ue)}function _(Q,V,q,$){const[ue,Re]=sA(Q,V,t),Oe=new jn,Z={base:ue,houses:Re,models:Oe,near:V,load:q,refs:[],jobs:[],time:$};if(e.add(ue,Re,Oe),q){const ee={};for(const Ae of Q.objects)(V||Ae.range>160)&&(ee[Ae.id]??=[]).push(Ae);for(const[Ae,Ce]of Object.entries(ee))w(Z,Ce,Ae)}return Z}function x(Q){Q.dead=!0;for(const V of[Q.base,Q.houses,Q.models])wa(V);for(const V of Q.refs)b(V);g++}const T=(Q,V,q,$)=>Cn(fn(0,ce(q-128*Q-64)-64),fn(0,ce($-128*V-64)-64));let R,P,L;function H(Q,V){if(Q){if(!L){const q=[...n.cells.values()];L=sA({spans:q.flatMap($=>$.spans),lots:q.flatMap($=>$.lots)},!1,t),e.add(...L)}L[1].visible=V}else if(L){for(const q of L)wa(q);L=null}}function F(Q,V,q,$,ue=!1){if(!ue&&u>q&&R===$.review&&P===$.year)return;const Re=performance.now();u=q+115;const{x:Oe,z:Z}=Q,ee=Oe+vt(V.x*2.4,-130,130),Ae=Z+vt(V.z*2.4,-130,130),Ce=Q.y>790;H(Ce,$.review);const he=fn(I,zi(2680,Q.y*1.76));for(const D of A)D.root.visible=(!D.era||D.era===$.year)&&Cn(Oe-D.p[0],Z-D.p[1])<fn(D.r,Q.y*1.4);f.visible=Oe<-1485||Q.y>350;const qe=[];for(let D=en((Oe-he-165)/128);D<=en((Oe+he+165)/128);D++)for(let Fe=en((Z-he-165)/128);Fe<=en((Z+he+165)/128);Fe++){const Ge=D+","+Fe,Ue=T(D,Fe,Oe,Z),ge=zi(Ue,T(D,Fe,ee,Ae));ge>he+65||Q.y>750&&(D<-32||Fe<-21||D>5||Fe>4)||qe.push({k:Ge,i:D,j:Fe,d:Ue,r:ge})}qe.sort((D,Fe)=>D.r-Fe.r);let At=!1;for(const{k:D,i:Fe,j:Ge,d:Ue,r:ge}of qe){const st=n.cells.get(D),Ie=en(Fe/2),Ve=en(Ge/2),W=Ie+","+Ve,le=a.get(W);if(le)le.time=q;else if(ue||ge<132||performance.now()-Re<2){const X=F2(Ie,Ve,t);e.add(X),a.set(W,{g:X,time:q})}else At=!0;if(Ce||!st||ge>fn(s?358:490,Q.y*1.42))continue;let B=l.get(D);B&&(B.time=q);const C=Q.y<248&&ge<(s?93:125)+(B?.near?26:0),O=Q.y<850&&st.objects.length>0&&ge<(s?166:214)+(B?.load?26:0)+(st.objects.some(X=>X.id==="old-pavilion")?176:0);if(!B||B.near!==C||B.load!==O){if(!ue&&ge>42&&performance.now()-Re>2.2){At=!0;continue}const X=B;B=_(st,C,O,q),l.set(D,B),X&&x(X),d=!0}B.houses.visible=$.review,B.base.visible=B.models.visible=!0}for(const[D,Fe]of l)(Fe.time!==q||Ce)&&(Fe.houses.visible=Fe.base.visible=Fe.models.visible=!1,q-Fe.time>E&&(x(Fe),l.delete(D)));for(const[D,Fe]of a)q-Fe.time>E&&(wa(Fe.g),a.delete(D));At&&(u=0),(P!==$.year||R!==$.review)&&(d=!0),P=$.year,R=$.review,v=+At}async function j(Q,V){F(Q,S,performance.now(),V,!0),await Promise.all([...l.entries()].filter(([q])=>T(...q.split(",").map(Number),Q.x,Q.z)<70).flatMap(([,q])=>q.jobs))}function U(){let Q=0;e.traverse(V=>{V.isInstancedMesh?Q+=V.instanceMatrix.array.byteLength+(V.instanceColor?.array.byteLength||0):V.geometry&&(Q+=Object.values(V.geometry.attributes).reduce((q,$)=>q+$.array.byteLength,0)+(V.geometry.index?.array.byteLength||0))});for(const V of c.values())Q+=V.bytes;return Q}return{tick:F,prepare:j,changed(){const Q=d;return d=!1,Q},stats:()=>({freed:g,discarded:m,leases:c.size,overview:!!L,tiles:l.size,terrain:a.size,waiting:p+v,failed:h,bytes:U()})}}const On=n=>n.map(e=>mt(...e)),[Js,js]=Cr,H2=[[1.29,16.5],[1.29,23]],eu=[[0,-9.7],[-4.05,-9.7],[-4.05,rn],[1.29,rn]],Vr=(n,e)=>[...[1.35,-1.68].map(t=>So(n,e,t,.45)),...[-1.68,1.35].map(t=>So(n,e,t,7.55))],Ct={西北门:Jr.north,桥头西门:Jr.west,二中双门:[...Te.K9.p,...Te.K5.p.slice(0,1),...Te.S6.p.slice(0,1)],老站:Jr.station,老花园大桥:[...Te.S16.p,...Te.B1.p.slice(1),...Te.S17.p.slice(1)],北桥与古城大道:[...Te.S14.p,...Te.B2.p.slice(1),...Te.S15.p.slice(1)],东堤:Te.K6.p,码头:Te.K7.p,西岸上山:[...Te.W3.p,...Te.W4.p.slice(1),...Te.W5.p.slice(0,-1).reverse()],罗马街:Te.S9.p,站房:[[pi[0]-12,pi[1]],pi,[-1757,-132.2],[-1757,-47]],跨站天桥:[[-1756,-47],[-1759,-47],[-1759,13],[-1756,13],[-1756,-4],[-1700,-4],[-1700,14]],市场棚区:Te.M.p,侧门内至食堂:[[-117,-164.75],[-50,-164.75],[-46,-169],[14,-169],[14,-337],[14,-405],[26,-405],[26.57,-449]],东侧田径入口:[[14,-198],[18,-198],[18,-307],[18,-343],[25,-343],[61,-343],[61,-295]],食堂双门:[[42.2,-414],$r,[42.2,-425.8],[32,-425.8]],校园中轴:[[-4.14,-124],[-4.14,-110],[1,-109],[1,-94],[0,-92],[0,-38],[0,-35],...eu,[1.29,rn],...Vr(!1,Zn),[1.29,rn],[1.29,23],[-30.6,23],[-30.6,28.6],[-35.22,28.6],[-35.22,32.01],[-30.6,32],[-30.6,42]].map(n=>mt(...n))};Ct.南门到北门=[...Ct.校园中轴,[26.46,-166.5],[21.638,-168.891],[14.308,-187.128],[14.308,-405],[26.57,-405],[26.57,-449.51]];Ct.教学楼东侧=[...Ct.校园中轴.slice(0,5),[-4.14,-30],[65.4,-30],[65.4,-39],[65.4,-165],[24,-165],[14,-169]];for(const n of An)for(const e of[-1,1]){const t=[];for(let i=n.half+52;i>=-n.half-52;i-=1)t.push(Kf(n,i,e*(n.span-1.4)));Ct[(n.id==="03-01"?"涵洞慢道":"古城慢道")+(e===1?"南":"北")]=t}for(const[n,e]of bn.entries()){const t=[[0,-31],[0,Lt],[n===1?0:e,Lt],...Ac(e)];Ct[Fo[n].name]=On(t.concat(t.slice(0,-1).reverse()))}Ct.右翼花园环廊=On([[0,-32],[0,Lt],[-24.25,Lt],[-24.25,-12.85],[-24.26,ut],Uc,[-24.26,ut],[-24.26,rn],[-4.05,rn],[-4.05,-10.3],[0,-10.3],[0,-32]]);Ct.右翼到后门=On([Uc,[-24.26,ut],[-24.26,rn],[-4.05,rn],[1.29,rn],...H2]);Ct.两院穿行=On([[-24.26,ut],[Js-1.66,ut],[Js-1.66,ut+1.66],[Js+1.66,ut+1.66],[Js+1.66,ut],[-4.05,ut],[-4.05,rn],[6.02,rn],[6.02,ut],[js-1.66,ut],[js-1.66,ut+1.66],[js+1.66,ut+1.66],[js+1.66,ut],[25.47,ut]]);Ct.南北排教室=On([...Vr(!0,Bn),[0,Lt],...Vr(!1,Bn),[0,Lt],...eu,[1.29,rn],...Vr(!0,Zn),[1.29,rn],...Vr(!1,Zn)]);for(const n of[0,2])Ct["中楼梯上"+(n===0?"东":"西")+"梯下"]=On([...Ac(bn[1]),[0,Lt],[bn[n],Lt],...Ac(bn[n],!1)]);Ct.南门台阶到教室=On([[0,-49],[0,Lt],[-14.9,Lt],[-14.9,-18.8]]);Ct.西侧广播室=On([[0,Lt],[24.23,Lt],[24.23,-11.35],[26,-11.35],[26,-3.15],[31.2,-3.15],[31.2,-6]]);Ct.南门外廊两角=On([[-32,Lt],[32,Lt]]);Ct.中庭外侧贯通=On([[-28.45,-11.46],[-28.45,ut],[-26.01,ut],[-26.01,rn],[26.01,rn],[26.01,ut],[28.45,ut],[28.45,-11.46]]);Ct.乒乓长廊到北门=[[-12.05,-311],[-12.05,-335.8],[-12.05,-348.465],[-12.05,-398],[14,-398],[14,-405],[26.57,-405],[26.57,-449.51]];const z2=[["一中南门",-4.14,-139.55,0,.128],["校园主路",-4.14,-110,0,.1],["崇德楼",-2.8,-70,0,.29],["楼外台阶",-.6,-45,0,.16],["门厅",0,-32,0,.02],["教室走廊",1.36,-8.7,0,.01],["高一教室",-2.05,7.87,2.65,-.11],["楼底花园",11.55,14.75,Math.PI,-.1],["西侧天井",-12.35,-9.98,.43,.05],...Fo.map(n=>[n.name,n.x-1.83*n.dir,-15.88,-n.dir*Math.PI/2,.205]),["六楼中廊",1.35,-7,0,0,20.4],["题诗石",-30.6,42.36,Math.PI,.19],["草坪长廊",-36.95,28.75,1.546,.035],["校外街景",-4,-130,Math.PI,.04],["石刻近看",-30.65,34.72,3.14,.204,.96],["北侧草坪",-45.64,44.81,-2.69,.084]],ye=(n,e,t=0,i=0,r=0,s=!1)=>({n,p:e,yaw:t,pitch:i,y:r,fly:s}),Wr=[ye("一中南门",[0,20],0,.075),...[2,5,6,7,9,10,11,13,14].map(n=>{const[e,t,i,r,s,o]=z2[n];if(n>=9&&n<=11){const{up:a,landing:l}=Qo(bn[n-9]);return ye(e,mt(a,l),0,.19)}return n===5?ye(e,mt(-21.55,Lt),-Ne/2,s):n===6?ye(e,mt(...So(!0,Bn,t,i)),r-Ne/2,s,o):n===7?ye("右翼中庭花园",mt(Cr[0],ut+7.22),Ne,-.1):ye(e,mt(t,i),r,s,o)}),ye("篮球场",[-8,-205],-.36,-.02),ye("乒乓球场",[-15,-311],-.16,-.1),ye("田径场",[61,-210],.3),ye("宿舍区",[-49,-217],-1.05,.18),ye("北门食堂",[42.2,-404],0,.16),ye("北门",[26.57,-449.3],Ne),ye("罗马街侧门",[-138,-164.75],Ne/2),ye("罗马街",[-137,-82],-.095),ye("北京路",[-478,-282],.04),ye("花园大道涵洞",Le(An[0].p,An[0].a,54),-1.73,.035),ye("北集贸市场",[-1828,-960],-Ne/2),ye("八一路",Qi(Te.S5.p,401)[0],-2.72),ye("二中西门",Te.S6.p[0],1.13,.19),ye("二中西北门",Te.K9.p[0],2.65,.025),ye("二中内院",Te.K5.p[1],2.01,.045),ye("胜利路",Te.S8.p[0],1.46),ye("花园老站",[-1810,-132.2],Ne/2,.09),ye("站台与天桥",[-1761,-55],2.72,.055),ye("老花园大桥",Qi(Te.B1.p,96)[0],-1.69,.013),ye("老桥下游",[-2328,-259],-.55,-.08,-2.7,!0),ye("码头",[-2212,-248],-1.36,-.2),ye("古城大道下穿",Le(An[1].p,An[1].a,55),-1.69),ye("北桥",Qi(Te.B2.p,116)[0],-1.694,.04),ye("西岸林道",Te.W3.p.at(-3),-.5,.04),ye("河湾靠岸",Te.W2.p.at(-1),Ne,-.09),ye("山顶亭",Le(ki,0,0,12),-.26,.08,57),ye("校园俯视",[8,-183],0,-1.52,372,!0),ye("桥站俯视",[-2160,-325],0,-1.48,485,!0),ye("双桥俯视",[-2480,-860],0,-1.561,1085,!0),ye("食堂侧门",[28,-425.8],Ne/2),ye("食堂内",[42.2,-420],-.32,.04,.12),ye("天桥西梯",[-1756,19],0,.35),ye("天桥上",[-1732,-4],.06,-.21,7.385),ye("老桥下",[-2330,-382],-1.32,.14,-7.27,!0),ye("涵洞人行道",Le(An[0].p,An[0].a,49,-10.46),-1.73),ye("涵洞西口",Le(An[0].p,An[0].a,-38),-1.92,.15),ye("站前广场",[-1803,-145],2.18,.05),ye("河滩",[-2208,-189],-1.27,-.19),ye("山林俯视",[-3100,-1846],0,-1.23,405,!0),ye("全镇俯视",[-1640,-1025],0,-Ne/2,2110,!0),ye("六楼中廊",mt(-3.68,-4),-Ne/2,0,20.4),ye("校门外",[0,35],0,.088),ye("桥头河摊",[-2212,-391],.42,.035),ye("右翼花园看中梯",mt(...Uc),-Ne/2+.08,.29),ye("四楼中梯看右翼",mt(-5.36,ut),Ne/2,-.21,12.24),ye("教学楼正门看中梯",mt(0,-31),0,.095),ye("乒乓长廊朝北门",[-12.05,-348.465],-.16,-.1),ye("左翼中庭花园",mt(Cr[1],ut+6.9),Ne,-.1),ye("左翼花园看中梯",mt(24.55,ut-.54),Ne/2-.08,.29),ye("右翼临窗教室",mt(...So(!0,Bn,-8.12,4.4)),.13,.07),ye("双中庭俯视",mt(0,ut),0,-Ne/2,62,!0),ye("四楼外廊看南门",mt(-11.94,Lt),Ne+.082,-.1,12.24),ye("一楼外廊看南门",mt(-6.68,Lt),Ne+.027,.012),ye("东角梯平台",mt(bn[0],-23.12),0,.18),ye("西角梯平台",mt(bn[2],-23.12),0,.18),ye("西廊广播室",mt(26.05,-3.15),-Ne/2,.05),ye("四楼教室走廊",mt(-20.5,Lt),-Ne/2-.24,-.065,12.24)];function V2(n){const e=l=>document.getElementById(l),t=e("map"),i=e("mapbox"),r=t.getContext("2d"),s=[["一中",0,-72],["罗马街",-145,-186],["北京路",-477,-260],["花园大道涵洞",...Pt["03-01"]],["北集贸市场",...Pt["03-03"]],["二中",-2030,-408],["老站",-1778,-132],["花园大桥",...Pt["06-01"]],["北桥",...Pt["06-02"]],["八一路",-1960,-690],["胜利路",-1939,-130],["中山街",-2076,-277],["河湾山林",...ki],["北门食堂",...Pt["01-21"]],["田径场",...Pt["01-16"]],["篮球场",...Pt["01-18"]],["码头",...Pt["06-03"]],["古城大道",...Pt["03-02"]]],o=()=>{i.classList.toggle("large"),a()};i.onclick=o;function a(){const{x:l,z:c}=n.pos,A=i.classList.contains("large"),f=A?1640:532,d=A?1096:356;t.width!==f&&(t.width=f,t.height=d);const g=A?.39:1.37,m=A?-1680:l,p=A?-1e3:c,h=([S,y])=>[f/2+(S-m)*g,d/2+(y-p)*g];r.fillStyle="#edeadf",r.fillRect(0,0,f,d);function u(S,y,b,w){r.beginPath(),S.forEach((_,x)=>r[x?"lineTo":"moveTo"](...h(_))),w?(r.fillStyle=y,r.fill()):(r.strokeStyle=y,r.lineWidth=b,r.stroke())}u([...jr.map(([S],y)=>[S,-1880+y*10]),...jr.map(([,S],y)=>[S,-1880+y*10]).reverse()],"#86bec8",1,!0),u([[-130,0],[126,0],[126,-443],[-130,-443]],"#c2d5b2",1,!0),u([[-2077,-407],[-2040,-481],[-1920,-496],[-1870,-230],[-1990,-205]],"#c2d5b2",1,!0),u(Te.W1.p,"#80b4c4",g*67),u(Te.W2.p,"#80b4c4",g*10);for(const S of n.world.cells.values())for(const y of S.lots){if(!n.sim.review)break;u([[-1,-1],[1,-1],[1,1],[-1,1]].map(([b,w])=>Le(y.p,y.a,b*y.w/2,w*y.d/2)),"#cac2b4",1,!0)}for(const[S,y]of Object.entries(Te))y.kind!=="boat"&&u(S==="K2"?Ct.南门到北门:S==="K4"?Ct.教学楼东侧:y.p,y.kind==="art"?"#87659c":y.kind==="bridge"?"#587879":"#fffefa",Math.max(2,y.w*g));u(Jr.west,"#da673f",A?5:4),u(Jr.station,"#356480",4),n.path&&u(n.path,"#ab2749",A?7:6);for(const S of Pc)u(S.p,"#3c5557",S.trunk?2.6:1);const v=[];r.font="600 "+(A?21:22)+"px Microsoft YaHei",r.textAlign="center";for(const[S,y,b]of s){let[w,_]=h([y,b]);const x=r.measureText(S).width+20;w<5||_<5||w>f||_>d||(w=vt(w,x/2+1,f-x/2-1),_=vt(_-12,30,d-5),!v.some(([T,R,P,L])=>w+x/2>=T&&w-x/2<=P&&_+6>=R&&_-26<=L)&&(v.push([w-x/2,_-26,w+x/2,_+6]),r.fillStyle="#184842",r.fillRect(w-x/2,_-25,x,32),r.fillStyle="#fff",r.fillText(S,w,_)))}r.fillStyle="#344c47",r.fillText("↑ 北",f-42,36),r.fillRect(16,d-18,(A?500:50)*g,5),r.textAlign="left",r.fillText(A?"500 m":"50 m",16,d-25),r.save(),r.translate(...h([l,c])),r.rotate(n.yaw),r.beginPath(),r.moveTo(0,-20),r.lineTo(-13,13),r.lineTo(0,7),r.lineTo(13,13),r.closePath(),r.strokeStyle="white",r.lineWidth=6,r.stroke(),r.fillStyle="#c33721",r.fill(),r.restore(),e("pos").textContent="X "+ms(l)+"  Z "+ms(c)+"  Y "+n.pos.y.toFixed(1),e("expand").textContent=A?"收起 ↙":"全图 ↗";const I=S=>Math.hypot(S.p[0]-l,S.p[1]-c,n.pos.y-S.y),E=Wr.reduce((S,y)=>y.fly||I(S)<I(y)?S:y);e("place").textContent=n.fly?"空中踏勘":Ft(E.p,[l,c])<60?E.n:l<-2800?"河湾山林":l<-2160?"澴河两岸":c<-1300?"古城大道":c<-920?"花园大道":l<-1750?"老街片区":l<-320?"北京路片区":"一中片区"}return{render:a,toggle:o}}const oA="huayuan-review-1",tu={sun:"晴天",rain:"暴雨",snow:"暴雪"},W2=n=>typeof n=="string"&&/^[a-f0-9]{32}$/.test(n);function nu(n){const e=i=>Array.isArray(i)&&i.length===3&&i.every(r=>Number.isFinite(r)&&Math.abs(r)<1e4),t=(i,r)=>typeof i=="string"&&i.trim().length>0&&i.length<=r;if(!n||!W2(n.id)||!t(n.text,600)||!t(n.place,48)||!t(n.cell,40)||!t(n.build,50)||!t(n.created,32)||!Number.isFinite(Date.parse(n.created))||![2004,2016].includes(n.year)||!Object.keys(tu).includes(n.weather)||!e(n.position)||typeof n.fly!="boolean"||typeof n.blocks!="boolean"||!Number.isFinite(n.yaw)||!Number.isFinite(n.pitch)||Math.abs(n.pitch)>1.58||!Number.isFinite(n.fov)||n.fov<=0||n.fov>120||!Number.isFinite(n.aspect)||n.aspect<=0||n.aspect>40||!(n.uv===null||Array.isArray(n.uv)&&n.uv.length===2&&n.uv.every(i=>Number.isFinite(i)&&i>=0&&i<=1))||!(n.target===null||n.uv&&e(n.target))||!t(n.image,16e5)||!/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+=*$/.test(n.image))throw Error("建议记录不完整，请核对文件");return n}const qr=!!document.querySelector('meta[name="hy-review"][content="project"]');async function q2(n,e){const t=await new Promise((i,r)=>{const s=indexedDB.open("huayuan-map-feedback",1);s.onupgradeneeded=()=>s.result.createObjectStore("notes",{keyPath:"id"}),s.onsuccess=()=>i(s.result),s.onerror=()=>r(s.error)});try{return await new Promise((i,r)=>{const s=t.transaction("notes",n==="list"?"readonly":"readwrite"),o=s.objectStore("notes"),a=n==="list"?o.getAll():n==="add"?o.add(e):o.delete(e);s.oncomplete=()=>i(a.result),s.onabort=()=>r(s.error)})}finally{t.close()}}async function Zs(n,e){if(n==="add"&&nu(e),!qr)return q2(n,e);const t=n!=="list",i=await fetch("./_notes",{method:t?"POST":"GET",cache:"no-store",headers:{"X-HY-Review":"1","Content-Type":"application/json"},body:t?JSON.stringify(n==="add"?{action:n,record:e}:{action:n,id:e}):void 0,signal:AbortSignal.timeout?.(12e3)});if(!i.ok)throw Error("无法读写项目建议单，请检查本机服务");return i.json()}function X2(n,e,t){const i=new nt,r=new ni(1,1,{depthBuffer:!1}),s=new Uint8Array(4),o=new Tf(new dn({uniforms:{surface:{value:e.depthTexture},pos:{value:i}},vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:["#include <packing>","uniform highp sampler2D surface; uniform vec2 pos;","void main(){gl_FragColor=packDepthToRGBA(texture2D(surface,pos).r);}"].join(`
`),depthWrite:!1,depthTest:!1,toneMapped:!1}));return(a,l)=>{const c=(I,E)=>(Math.min(E-1,Math.floor(E*I))+.5)/E;i.set(c(a,e.width),c(1-l,e.height));const A=n.getRenderTarget();try{n.setRenderTarget(r),o.render(n),n.readRenderTargetPixels(r,0,0,1,1,s)}finally{n.setRenderTarget(A)}const[f,d,g,m]=s,p=(f+(d+(g+m/255)/256)/256)/256;if(p>=1||p<=0)return null;const h=new z(2*i.x-1,2*i.y-1,2*p-1).unproject(t),[u,v]=mt(h.x,h.z);return[u,h.y,v].map(I=>+I.toFixed(3))}}function Y2(n,e){const t=Math.min(1,1280/Math.max(n.width,n.height));e.width=Math.round(n.width*t),e.height=Math.round(n.height*t),e.getContext("2d").drawImage(n,0,0,e.width,e.height)}function K2(n,e){if(!e)return n.toDataURL("image/jpeg",.83);const t=document.createElement("canvas");t.width=n.width,t.height=n.height;const i=t.getContext("2d");i.drawImage(n,0,0);const r=Math.max(9,Math.max(t.width,t.height)*.017);i.translate(e[0]*t.width,e[1]*t.height);for(const s of[r,r*.18])i.beginPath(),i.arc(0,0,s,0,Math.PI*2),i.strokeStyle="white",i.lineWidth=r*.36,i.stroke(),i.strokeStyle="#e64317",i.lineWidth=r*.19,i.stroke();return t.toDataURL("image/jpeg",.85)}const Je=n=>document.getElementById(n),J2=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,"0")).join("");function li(n,e,t){const i=document.createElement(n);return t!==void 0&&(i.textContent=t),e.append(i),i}function aA(n,e){n.hidden=!e,e&&(n.style.left=100*e[0]+"%",n.style.top=100*e[1]+"%")}const cA=n=>n.year+" · "+tu[n.weather]+(n.fly?" · 飞行":""),lA=n=>n.target?"标记点距你约 "+Math.hypot(...n.target.map((e,t)=>e-n.position[t])).toFixed(1)+" 米":n.uv?"已标记画面，未读到表面深度":"记录当前视角";function j2({player:n,renderer:e,camera:t,gpu:i,kit:r,version:s,stop:o,view:a,look:l,restore:c,resize:A,notify:f,busy:d}){const g=Je("notes"),m=Je("still"),p=Je("opinion"),h=Je("saveNote"),u=Je("noteItems");let v,I,E=[],S=!1,y=!1,b=0,w;Je("noteHelp").textContent=qr?"截图、位置和视角将一起保存到本机项目。":"连同截图和位置保存在此浏览器。请导出建议单发给开发者。",Je("bookHelp").textContent=qr?"已存入本机项目，可直接复查。":"仅保存在此浏览器，可导出并分享。",h.textContent=qr?"保存到项目":"保存建议";function _(U=""){Je("noteStatus").hidden=!U,Je("noteStatus").textContent=U}function x(U){S=U,Je("writeNote").inert=Je("noteBook").inert=U,h.disabled=U||!p.value.trim()}function T(U){Je("writeNote").hidden=U,Je("noteBook").hidden=!U,Je("bookTab").classList.toggle("selected",U),Je("writeTab").classList.toggle("selected",!U),g.scrollTop=0}Je("writeTab").onclick=()=>T(!1),Je("bookTab").onclick=async()=>{if(T(!0),y)return;y=!0;const U=++b;u.setAttribute("aria-busy","true");try{const Q=await Zs("list");if(U!==b)return;E=Q,F(),Je("readNotes").disabled=!1}catch(Q){U===b&&(y=!1,_("建议单读取失败 · "+Q.message))}finally{U===b&&u.removeAttribute("aria-busy")}};function R(){return!S&&(!p.value.trim()||confirm("这条建议还没保存，放弃它吗？"))}Je("closeNotes").onclick=()=>{R()&&g.close()},g.oncancel=U=>{R()||U.preventDefault()},g.onclose=()=>{b++,y=!1,E=[],u.replaceChildren(),m.width=m.height=1,v=null,A()};function P(){aA(Je("pin"),v.uv),Je("markInfo").textContent=v.uv?lA(v):"点一下图中要改的位置，也可以直接写建议",Je("unpin").hidden=!v.uv;const[U,,Q]=v.target||v.position;v.cell=Xf(U,Q)}Je("unpin").onclick=()=>{v.uv=v.target=null,P()},m.onclick=U=>{const Q=m.getBoundingClientRect();v.uv=[vt((U.clientX-Q.left)/Q.width),vt((U.clientY-Q.top)/Q.height)];try{I??=X2(e,i.target,t),v.target=I(...v.uv)}catch{v.target=null}P()},p.oninput=()=>{h.disabled=S||!p.value.trim()},p.onkeydown=U=>{!U.isComposing&&U.key==="Enter"&&(U.ctrlKey||U.metaKey)&&(U.preventDefault(),h.click())};async function L(){if(!(S||!p.value.trim())){x(!0),_();try{const U={...v,id:J2(),text:p.value.trim(),image:K2(m,v.uv)};await Zs("add",U),g.close(),f(qr?"已保存到项目 · 可在「建议单」复查":"已保存到浏览器 · 在「建议单」导出")}catch(U){_("保存失败，内容已保留。"+U.message)}finally{x(!1)}}}h.onclick=L;async function H(U){if(R()){g.close();try{await c(U);const[Q,V]=U.uv||[.5,.5],q=Math.tan(U.fov*Math.PI/360)/Math.tan(t.fov*Math.PI/360),$=[.5+(Q-.5)*q*U.aspect/t.aspect,.5+(V-.5)*q];if(U.uv&&$.every(ue=>ue>=0&&ue<=1)){const ue=Je("replayDot");aA(ue,$),clearTimeout(w),w=setTimeout(()=>ue.hidden=!0,4200)}f(U.place+" · "+U.text.slice(0,42),4200)}catch(Q){f("回到现场失败 · "+Q.message)}}}function F(){u.replaceChildren(),Je("noteCount").textContent=E.length,Je("exportNotes").disabled=!E.length;for(const U of E.sort((Q,V)=>V.created.localeCompare(Q.created))){const Q=li("div",u);Q.className="note-entry";const V=li("img",Q);V.alt="现场截图",V.loading="lazy",V.src=U.image;const q=li("div",Q);li("strong",q,U.place+" · "+cA(U)),li("small",q,lA(U)+" · "+new Date(U.created).toLocaleString("zh-CN",{hour12:!1})),li("p",q,U.text),li("button",Q,"回到现场").onclick=()=>H(U),li("button",Q,"撤回").onclick=async()=>{if(!(S||!confirm("从建议单撤回「"+U.text.slice(0,26)+"」？"))){x(!0);try{await Zs("remove",U.id),E=E.filter($=>$.id!==U.id),F()}catch($){_("撤回失败 · "+$.message)}finally{x(!1)}}}}}Je("exportNotes").onclick=()=>{const U=JSON.stringify({format:oA,notes:E},null,2),Q=document.createElement("a");Q.href=URL.createObjectURL(new Blob([U],{type:"application/json"})),Q.download="花园镇-地图建议单-"+new Date().toISOString().slice(0,10)+".json",document.body.append(Q),Q.click(),Q.remove(),setTimeout(()=>URL.revokeObjectURL(Q.href),3e4)},Je("readNotes").onclick=()=>Je("noteFile").click(),Je("noteFile").onchange=async U=>{const Q=U.target.files[0];if(!Q||S)return;U.target.value="",x(!0);let V=0;try{if(Q.size>64*1024*1024)throw Error("文件超过 64 MB，请分批导入");const q=JSON.parse(await Q.text());if(q.format!==oA||!Array.isArray(q.notes))throw Error("请选择花园镇地图建议单");const $=new Set(E.map(ue=>ue.id));q.notes.forEach(nu);for(const ue of q.notes)$.has(ue.id)||(await Zs("add",ue),$.add(ue.id),E.push(ue),V++);_("新增 "+V+" 条建议，跳过 "+(q.notes.length-V)+" 条重复记录")}catch(q){_("已导入 "+V+" 条，导入中止 · "+q.message)}finally{F(),x(!1)}};function j(){g.open||d()||(o(),Je("list").hidden=!0,Je("mapbox").classList.remove("large"),Je("replayDot").hidden=!0,a.render(),l(),i.draw(0,!1),Y2(e.domElement,m),v={build:s,created:new Date().toISOString(),place:Je("place").textContent,year:n.sim.year,weather:r.weather.mode,fly:n.fly,blocks:n.sim.review,position:n.pos.toArray(),yaw:n.yaw,pitch:n.pitch,aspect:t.aspect,fov:t.fov,uv:null,target:null},p.value="",h.disabled=!0,Je("notePlace").textContent=v.place,Je("noteEra").textContent=cA(v),P(),T(!1),_(),Je("noteCount").textContent="",Je("readNotes").disabled=Je("exportNotes").disabled=!0,g.showModal())}return Je("suggest").onclick=j,{open:j}}const De=n=>document.getElementById(n),cr=De("scene");function Nr(n,e){De("progress").textContent=e+"　"+Math.round(100*n)+"%",document.querySelector(".bar i").style.width=n*100+"%"}async function Z2(){const n=matchMedia("(pointer:coarse)").matches,e=new Om({canvas:cr,powerPreference:"high-performance"});e.info.autoReset=!1;const t=new Nh,i=new _n(65,1,.083,n?555:790),r=new jn;r.position.set(-4.14,0,-116.4),r.rotation.y=Ne,t.add(r);const s=await t1(e,n);Nr(.07,"读取地形控制点");const[o,a]=await Promise.all([y1(s,t,n),s.read("foot.json")]),l=R2(),c=D2(l,JSON.parse(new TextDecoder().decode(a))),A={pos:new z,vel:new z,yaw:0,pitch:0,fly:!1,sim:c,world:l},{pos:f,vel:d}=A,g=V2(A);Nr(.15,"准备天空与路面");const[m,p]=await Promise.all([T1(e,t,i,s,o,n),P2(o,s)]),h=L1(s,o,e,t,i,n,m.target);function u(W){e.setRenderTarget(m.target);const le=e.compileAsync(W,i,t);return e.setRenderTarget(null),le}const v=k2(l,r,p,s,o,n,u),I=De("notes");function E(){I.open||(e.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt((n?146e4:32e5)/(innerWidth*innerHeight)))),e.setSize(innerWidth,innerHeight,!1),i.aspect=innerWidth/innerHeight,i.fov=i.aspect<.8?86:65,i.updateProjectionMatrix(),m.resize())}E(),addEventListener("resize",E);const S=new Set,y=new nt,b=De("pad");let w=!1,_=0,x=!1,T,R=!1,P=0,L=null,H=0,F=0,j=0,U=[],Q=0,V=0;function q(){De("replayDot").hidden=!0,De("halt").hidden=!0,A.path=null,S.clear(),y.set(0,0),b.firstElementChild.style.transform="",P=0,x=!1,R=!1,T=null,L=null,d.set(0,0,0),De("go").classList.remove("active")}function $(W){De("toast").hidden=!W,De("toast").textContent=W}function ue(W,le=2400){$(W),setTimeout(()=>{De("toast").textContent===W&&$("")},le)}const Re=W=>new z(-4.14-W.x,W.y,-116.4-W.z);function Oe(){const W=f.y>95,le=W?4150:n?555:790,B=f.y>1450?Math.min(65,360/Ne*Math.atan(1.06/i.aspect)):i.aspect<.8?86:65;(i.far!==le||i.fov!==B)&&(i.fov=B,i.near=W?1.2:.083,i.far=le,i.updateProjectionMatrix()),i.position.copy(Re(f)),i.position.y+=1.64,i.rotation.set(A.pitch,Ne-A.yaw,0,"YXZ"),i.updateMatrixWorld()}function Z(W,le,B=!0){for(let C=0;C<(B?110:1);C++){const O=C*.33;for(let X=0;X<(C?20:1);X++){const te=W[0]+O*_i(X*Ne*.1),J=W[1]+O*hn(X*Ne*.1),_e=c.ground(te,J,le);if(Number.isFinite(_e))return new z(te,_e,J)}}}function ee(W){if(!W&&A.fly){const le=Z([f.x,f.z],0);if(!le)return $("下方无可行走地面，请飞向岸边或使用地标"),!1;f.copy(le)}return $(""),A.fly=W,De("height").hidden=!W,De("fly").classList.toggle("active",W),De("fly").textContent=W?"落地":"飞行",!0}function Ae(W){o.weather.set(W);for(const le of De("skies").children)le.classList.toggle("active",le.dataset.w===W)}async function Ce(W,le=c.year){if(w)return;w=!0,q(),De("list").hidden=!0;const B=c.year,C=typeof W=="object"?W:Wr[W];c.year=le;try{const O=C?.p||[f.x,f.z],X=C?C.y:f.y,te=C?C.fly:A.fly;!te&&!C&&le===2016&&ce(O[1]+164.75)<3.15&&O[0]>-132.85&&O[0]<-129.35&&(O[0]=O[0]<=-130?-133:-129);const J=te?new z(O[0],X,O[1]):Z(O,X);if(!J)throw Error("目标无可走位置");_&&$("准备"+(C?.n||le+" 年")+"…"),Nr(.24,"加载近景分区"),await Promise.all([h.prepare(Re(J),le,_e=>Nr(.24+_e*.71,"加载校园分区")),v.prepare(J,c)]),A.fly=!1,ee(te),f.copy(J),C&&(A.yaw=C.yaw,A.pitch=C.pitch);for(const _e of De("years").children)_e.classList.toggle("active",+_e.dataset.y===le);Oe(),g.render(),$("")}catch(O){throw c.year=B,$("加载异常 "+O.message),O}finally{w=!1}}const he=W=>+S.has(W);function qe(W){if(L){if(L.done)return;let te=W*L.speed;for(;te>1e-5&&L.at<L.path.length;){const J=L.path[L.at],_e=J[0]-f.x,ae=J[1]-f.z,xe=Cn(_e,ae);if(xe<1e-5){L.at++;continue}const Me=Math.min(xe,te);d.set(_e/xe,0,ae/xe).multiplyScalar(L.speed),A.yaw=Math.atan2(_e,-ae),A.pitch=.013;const ie=c.walk(f,_e/xe*Me,ae/xe*Me);if(L.sum+=ie,te-=Me,ie<Me-.026){L.fail=!0;break}}if((L.fail||L.at>=L.path.length)&&(L.done=!0,d.set(0,0,0),L.ui)){const J=(L.fail?"受阻，请核查":"抵达")+" · "+L.name+"　"+L.sum.toFixed(1)+" m";q(),$(J),setTimeout(()=>{De("toast").textContent===J&&$("")},3500)}return}const le=y.y+he("KeyW")+he("ArrowUp")-he("KeyS")-he("ArrowDown")+ +(R||x),B=y.x+he("KeyD")+he("ArrowRight")-he("KeyA")-he("ArrowLeft"),C=(A.fly?S.has("ShiftLeft")?122:39:S.has("ShiftLeft")?8.5:3.23)/Math.max(1,Cn(le,B));let O=_i(A.yaw),X=hn(A.yaw);d.set((le*X+B*O)*C,A.fly?(he("KeyE")-he("KeyQ")+P+le*hn(A.pitch))*C:0,(-le*O+B*X)*C),A.fly?(f.addScaledVector(d,W),f.x=vt(f.x,-3650,370),f.z=vt(f.z,-2330,275),f.y=vt(f.y,-9,2180)):(le||B)&&(H+=c.walk(f,d.x*W,d.z*W))}function At(){q(),A.fly||(f.y+=6),ee(!A.fly)}async function D(W,le=110,B=!1){if(w)return;const C=Ct[W],O=C[0],X=C[1];await Ce({p:O,n:W,y:0,yaw:Math.atan2(X[0]-O[0],O[1]-X[1]),pitch:0,fly:!1}),L={name:W,speed:le,path:C,at:1,sum:0,done:!1,ui:B},B&&(De("halt").hidden=!1,De("halt").textContent="停止踏勘",A.path=C)}De("halt").onclick=q;for(const[W,le]of Object.entries(Ct)){const B=document.createElement("button");B.textContent=W+" · "+Math.round(fr(le))+" m",B.onclick=()=>D(W,+De("pace").value,!0),De("routes").appendChild(B)}for(const W of["sites","roads"])De(W).onclick=()=>{De("places").hidden=W!=="sites",De("follow").hidden=W==="sites";for(const le of["sites","roads"])De(le).classList.toggle("active",W===le)};De("fly").onclick=At,De("go").onclick=()=>{L&&q(),x=!x,De("go").classList.toggle("active",x)},De("jump").onclick=()=>{De("list").hidden=!De("list").hidden,De("mapbox").classList.remove("large")},De("exit").onclick=()=>De("list").hidden=!0,De("review").onchange=()=>{if(c.review=De("review").checked,!A.fly&&c.ground(f.x,f.z,f.y)==null){const W=Z([f.x,f.z],0);W?f.copy(W):At()}},De("meter").onclick=()=>De("status").hidden=!De("status").hidden;for(const[W,le]of Wr.entries()){const B=document.createElement("button");B.textContent=le.n,B.onclick=()=>Ce(W),De("places").appendChild(B)}for(const W of De("skies").children)W.onclick=()=>Ae(W.dataset.w);for(const W of De("years").children)W.onclick=()=>Ce(null,+W.dataset.y);const Fe=j2({player:A,renderer:e,camera:i,gpu:m,kit:o,version:s.index.version,stop:q,view:g,look:Oe,resize:E,notify:ue,busy:()=>w||!_,async restore(W){const le=c.review,[B,C,O]=W.position;c.review=W.blocks;try{await Ce({p:[B,O],y:C,n:W.place,yaw:W.yaw,pitch:W.pitch,fly:W.fly},W.year),Ae(W.weather),De("review").checked=W.blocks}catch(X){throw c.review=le,X}}});addEventListener("keydown",W=>{if(!(I.open||W.repeat||w||W.isComposing)){if(W.code==="KeyN"&&!W.ctrlKey&&!W.altKey&&!W.metaKey){W.preventDefault(),Fe.open();return}L&&["KeyW","KeyA","KeyD","KeyS","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(W.code)&&q(),S.add(W.code),W.code==="KeyF"&&At(),W.code==="KeyM"&&g.toggle(),W.code==="KeyH"&&document.body.classList.toggle("clean"),W.code==="Escape"&&(q(),De("list").hidden=!0,De("mapbox").classList.remove("large"),document.body.classList.remove("clean"),$(""))}}),addEventListener("keyup",W=>S.delete(W.code)),addEventListener("blur",q),cr.oncontextmenu=W=>W.preventDefault(),cr.onpointerdown=W=>{cr.setPointerCapture(W.pointerId),T=[W.pointerId,W.clientX,W.clientY],R=W.button===2,De("list").hidden=!0},cr.onpointermove=W=>{!T||T[0]!==W.pointerId||(De("replayDot").hidden=!0,A.yaw+=(W.clientX-T[1])*.0044,A.pitch=vt(A.pitch-(W.clientY-T[2])*.0044,-Ne/2,1.49),T=[W.pointerId,W.clientX,W.clientY])},cr.onlostpointercapture=()=>{T=null,R=!1};function Ge(W){if(I.open||!b.hasPointerCapture(W.pointerId))return;const le=b.getBoundingClientRect();y.set((W.clientX-le.x-52)/38,(le.y+52-W.clientY)/38).clampLength(0,1),b.firstElementChild.style.transform="translate("+y.x*32+"px,"+-y.y*32+"px)"}b.onpointerdown=W=>{L&&q(),b.setPointerCapture(W.pointerId),Ge(W)},b.onpointermove=Ge,b.onlostpointercapture=()=>{y.set(0,0),b.firstElementChild.style.transform=""};for(const W of["up","down"])De(W).onpointerdown=le=>{le.currentTarget.setPointerCapture(le.pointerId),P=W==="up"?1:-1},De(W).onlostpointercapture=()=>P=0;function Ue(){const W=h.stats(),le=v.stats(),B=[...U].sort((O,X)=>O-X),C=O=>+(B[Math.floor(O*B.length)]||0).toFixed(2);return{ready:_,compact:n,year:c.year,weather:o.weather.mode,xyz:f.toArray(),yaw:A.yaw,fly:A.fly,walked:H,fps:Q,p95:C(.95),p99:C(.99),max:C(.999),draw:e.info.render.calls,triangles:e.info.render.triangles,vram:+((le.bytes+W.geometry+m.memory()+s.memory())/1048576).toFixed(2),...s.count,...le,campus:W.resident,active:W.active,pending:W.pending+le.waiting,error:h.error||le.failed}}function ge(W){F=W-j;const le=vt(F/1e3,1e-4,.066);if(j=W,I.open){requestAnimationFrame(ge);return}w||qe(le),d.lengthSq()&&(De("replayDot").hidden=!0),Oe(),o.weather.tick(le),w||(v.tick(f,d,W,c),h.tick(i.position,new z(-d.x,d.y,-d.z),W));const B=v.changed();if(m.draw(le,h.changed()||B),F>0&&_&&W>_+45&&(U.push(F),U.length>180&&U.shift()),W-V>242&&(L?.ui&&(De("halt").textContent=L.name+"　"+L.sum.toFixed(0)+" m　停止 ×"),V=W,g.render(),Q=st(U),!De("status").hidden)){const C=Ue();De("status").textContent=C.fps+" FPS    P95 "+C.p95+` ms
`+C.draw+" 次绘制   "+(C.triangles/1e4).toFixed(1)+` 万面
估计显存 `+C.vram+` MiB
分区 `+(C.overview?"全域远景":C.tiles)+"   模型引用 "+C.leases+`
累计回收 `+C.freed+"   队列 "+C.pending+`
`+Xf(f.x,f.z)+"   "+(H/1e3).toFixed(2)+` km
X `+f.x.toFixed(1)+"   Z "+f.z.toFixed(1)+"   Y "+f.y.toFixed(1),C.error&&$(C.error)}requestAnimationFrame(ge)}const st=W=>Math.round(1e3*W.length/(W.reduce((le,B)=>le+B,0)||1)),Ie=new URLSearchParams(location.search).get("view"),Ve={south:"四楼外廊看南门",studio:"西廊广播室",upper:"四楼教室走廊",corridor:"教室走廊",ground:"一楼外廊看南门",east:"东角梯平台",west:"西角梯平台",right:"右翼花园看中梯",left:"左翼花园看中梯",plan:"双中庭俯视",room:"右翼临窗教室",reverse:"四楼中梯看右翼",hall:"教学楼正门看中梯",arbor:"乒乓长廊朝北门"};await Ce(Math.max(0,Wr.findIndex(W=>W.n===Ve[Ie]))),await u(r),Nr(1,"进入花园镇"),ge(performance.now()),requestAnimationFrame(()=>{U.length=0,_=+performance.now().toFixed(2),De("load").hidden=!0,window.town={visit:Ce,places:Wr,stats:Ue,player:A,weather:Ae,renderer:e,walks:Ct,traverse:D,get route(){return L},turn(W,le){A.yaw=W,A.pitch=le},stop:q}})}Z2().catch(n=>{console.error(n),De("progress").textContent="加载未完成 · "+n.message});
