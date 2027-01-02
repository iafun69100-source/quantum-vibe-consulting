(()=>{var wm=Object.defineProperty;var Rm=(n,e)=>{for(var t in e)wm(n,t,{get:e[t],enumerable:!0})};var nf=0,Cl=1,rf=2;var wn=1,of=2,$n=3,bi=0,wt=1,ri=2,Qi=0,Rn=1,Eo=2,Pl=3,Ll=4,Gs=5;var ji=100,sf=101,af=102,lf=103,cf=104,ff=200,zs=201,uf=202,hf=203,Vs=204,gr=205,df=206,pf=207,mf=208,xf=209,gf=210,_f=211,Mf=212,vf=213,Sf=214,Ao=0,To=1,bo=2,Cn=3,wo=4,Ro=5,Co=6,Po=7,ks=0,yf=1,Ef=2,di=0,Hs=1,Ws=2,Xs=3,qs=4,Ys=5,Zs=6,_r=7;var Ul=300,pi=301,Bi=302,Mr=303,vr=304,Lo=1e3,ai=1001,Uo=1002,vt=1003,Ks=1004;var Dl=1005;var Ot=1006,Af=1007;var Gi=1008;var kt=1009,Js=1010,$s=1011,fn=1012,Sr=1013,$t=1014,Pt=1015,Ht=1016,yr=1017,Er=1018,un=1020,Qs=35902,js=35899,ea=1021,ta=1022,mi=1023,xi=1026,wi=1027,Ar=1028,Tr=1029,gi=1030,br=1031;var wr=1033,Rr=33776,Cr=33777,Pr=33778,Lr=33779,Do=35840,Fo=35841,Io=35842,No=35843,Oo=36196,Bo=37492,Go=37496,zo=37488,Vo=37489,Qn=37490,ko=37491,Ho=37808,Wo=37809,Xo=37810,qo=37811,Yo=37812,Zo=37813,Ko=37814,Jo=37815,$o=37816,Qo=37817,jo=37818,es=37819,ts=37820,is=37821,ns=36492,rs=36494,os=36495,ss=36283,as=36284,jn=36285,ls=36286;var Tf=3200;var cs=0,bf=1,Ri="",oi="srgb",er="srgb-linear",tr="linear",xt="srgb";var ia=7680;var wf=519,Rf=512,Cf=513,Pf=514,na=515,Lf=516,Uf=517,ra=518,oa=519,Df=35044,Ur=35048;var Fl="300 es",Wt=2e3,hn=2001;function If(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Cm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Cm.Float16Array=Float16Array);function Fr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Nf(){let n=Fr("canvas");return n.style.display="block",n}var Ff={},Dr=null;function Il(...n){let e="THREE."+n.shift();Dr?Dr("log",e,...n):console.log(e,...n)}function Of(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ue(...n){n=Of(n);let e="THREE."+n.shift();if(Dr)Dr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ot(...n){n=Of(n);let e="THREE."+n.shift();if(Dr)Dr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function li(...n){let e=n.join(" ");e in Ff||(Ff[e]=!0,Ue(...n))}function Bf(n,e,t){return new Promise(function(i,r){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}var Gf={[Ao]:Ao,[bo]:Co,[wo]:wo,[Cn]:Ro,[To]:To,[Co]:bo,[Po]:Po,[Ro]:Cn};var ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let o=r.indexOf(t);o!==-1&&r.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let o=0,s=r.length;o<s;o++)r[o].call(this,e);e.target=null}}};var Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sa=Math.PI/180,Nl=180/Math.PI;function Ci(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]).toLowerCase()}function Ze(n,e,t){return Math.max(e,Math.min(t,n))}function zf(n,e){return(n%e+e)%e}function aa(n,e,t){return(1-t)*n+t*e}function Vf(n){return Math.pow(2,Math.floor(Math.log2(n)))}function la(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kf(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=la(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Hf(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=la(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Ol=class Ol{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),o=this.x-e.x,s=this.y-e.y;return this.x=o*i-s*r+e.x,this.y=o*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ol.prototype.isVector2=!0;var te=Ol;var Xt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,o,s,a){let l=i[r+0],c=i[r+1],f=i[r+2],u=i[r+3],h=o[s+0],d=o[s+1],m=o[s+2],M=o[s+3];if(u!==M||l!==h||c!==d||f!==m){let x=l*h+c*d+f*m+u*M;x<0&&(h=-h,d=-d,m=-m,M=-M,x=-x);let g=1-a;if(x<.9995){let v=Math.acos(x),T=Math.sin(v);g=Math.sin(g*v)/T,a=Math.sin(a*v)/T,l=l*g+h*a,c=c*g+d*a,f=f*g+m*a,u=u*g+M*a}else{l=l*g+h*a,c=c*g+d*a,f=f*g+m*a,u=u*g+M*a;let v=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=v,c*=v,f*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,o,s){let a=i[r],l=i[r+1],c=i[r+2],f=i[r+3],u=o[s],h=o[s+1],d=o[s+2],m=o[s+3];return e[t]=a*m+f*u+l*d-c*h,e[t+1]=l*m+f*h+c*u-a*d,e[t+2]=c*m+f*d+a*h-l*u,e[t+3]=f*m-a*u-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,o=e._z,s=e._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(r/2),u=a(o/2),h=l(i/2),d=l(r/2),m=l(o/2);switch(s){case"XYZ":this._x=h*f*u+c*d*m,this._y=c*d*u-h*f*m,this._z=c*f*m+h*d*u,this._w=c*f*u-h*d*m;break;case"YXZ":this._x=h*f*u+c*d*m,this._y=c*d*u-h*f*m,this._z=c*f*m-h*d*u,this._w=c*f*u+h*d*m;break;case"ZXY":this._x=h*f*u-c*d*m,this._y=c*d*u+h*f*m,this._z=c*f*m+h*d*u,this._w=c*f*u-h*d*m;break;case"ZYX":this._x=h*f*u-c*d*m,this._y=c*d*u+h*f*m,this._z=c*f*m-h*d*u,this._w=c*f*u+h*d*m;break;case"YZX":this._x=h*f*u+c*d*m,this._y=c*d*u+h*f*m,this._z=c*f*m-h*d*u,this._w=c*f*u-h*d*m;break;case"XZY":this._x=h*f*u-c*d*m,this._y=c*d*u-h*f*m,this._z=c*f*m+h*d*u,this._w=c*f*u+h*d*m;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],o=t[8],s=t[1],a=t[5],l=t[9],c=t[2],f=t[6],u=t[10],h=i+a+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(o-c)*d,this._z=(s-r)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(f-l)/d,this._x=.25*d,this._y=(r+s)/d,this._z=(o+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(o-c)/d,this._x=(r+s)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(s-r)/d,this._x=(o+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,o=e._z,s=e._w,a=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+s*a+r*c-o*l,this._y=r*f+s*l+o*a-i*c,this._z=o*f+s*c+i*l-r*a,this._w=s*f-i*a-r*l-o*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,o=e._z,s=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,o=-o,s=-s,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+o*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+o*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};var Gl=class Gl{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*r,this.y=o[1]*t+o[4]*i+o[7]*r,this.z=o[2]*t+o[5]*i+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,o=e.elements,s=1/(o[3]*t+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*r+o[12])*s,this.y=(o[1]*t+o[5]*i+o[9]*r+o[13])*s,this.z=(o[2]*t+o[6]*i+o[10]*r+o[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,o=e.x,s=e.y,a=e.z,l=e.w,c=2*(s*r-a*i),f=2*(a*t-o*r),u=2*(o*i-s*t);return this.x=t+l*c+s*u-a*f,this.y=i+l*f+a*c-o*u,this.z=r+l*u+o*f-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r,this.y=o[1]*t+o[5]*i+o[9]*r,this.z=o[2]*t+o[6]*i+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,o=e.z,s=t.x,a=t.y,l=t.z;return this.x=r*l-o*a,this.y=o*s-i*l,this.z=i*a-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Bl.copy(this).projectOnVector(e),this.sub(Bl)}reflect(e){return this.sub(Bl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gl.prototype.isVector3=!0;var R=Gl,Bl=new R,Wf=new Xt;var Vl=class Vl{constructor(e,t,i,r,o,s,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,s,a,l,c)}set(e,t,i,r,o,s,a,l,c){let f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=o,f[5]=l,f[6]=i,f[7]=s,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,o=this.elements,s=i[0],a=i[3],l=i[6],c=i[1],f=i[4],u=i[7],h=i[2],d=i[5],m=i[8],M=r[0],x=r[3],g=r[6],v=r[1],T=r[4],y=r[7],L=r[2],A=r[5],p=r[8];return o[0]=s*M+a*v+l*L,o[3]=s*x+a*T+l*A,o[6]=s*g+a*y+l*p,o[1]=c*M+f*v+u*L,o[4]=c*x+f*T+u*A,o[7]=c*g+f*y+u*p,o[2]=h*M+d*v+m*L,o[5]=h*x+d*T+m*A,o[8]=h*g+d*y+m*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],f=e[8];return t*s*f-t*a*c-i*o*f+i*a*l+r*o*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],f=e[8],u=f*s-a*c,h=a*l-f*o,d=c*o-s*l,m=t*u+i*h+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/m;return e[0]=u*M,e[1]=(r*c-f*i)*M,e[2]=(a*i-r*s)*M,e[3]=h*M,e[4]=(f*t-r*l)*M,e[5]=(r*o-a*t)*M,e[6]=d*M,e[7]=(i*l-c*t)*M,e[8]=(s*t-i*o)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,o,s,a){let l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*s+c*a)+s+e,-r*c,r*l,-r*(-c*s+l*a)+a+t,0,0,1),this}scale(e,t){return li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zl.makeScale(e,t)),this}rotate(e){return li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zl.makeRotation(-e)),this}translate(e,t){return li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Vl.prototype.isMatrix3=!0;var Ne=Vl,zl=new Ne;var Xf=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qf=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pm(){let n={enabled:!0,workingColorSpace:er,spaces:{},convert:function(r,o,s){return this.enabled===!1||o===s||!o||!s||(this.spaces[o].transfer===xt&&(r.r=zi(r.r),r.g=zi(r.g),r.b=zi(r.b)),this.spaces[o].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===xt&&(r.r=ir(r.r),r.g=ir(r.g),r.b=ir(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ri?tr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[er]:{primaries:e,whitePoint:i,transfer:tr,toXYZ:Xf,fromXYZ:qf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:Xf,fromXYZ:qf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}}),n}var Ke=Pm();function zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ir,ca=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ir===void 0&&(Ir=Fr("canvas")),Ir.width=e.width,Ir.height=e.height;let r=Ir.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ir}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),o=r.data;for(let s=0;s<o.length;s++)o[s]=zi(o[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(zi(t[i]/255)*255):t[i]=zi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}};var Lm=0,Pn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let s=0,a=r.length;s<a;s++)r[s].isDataTexture?o.push(kl(r[s].image)):o.push(kl(r[s]))}else o=kl(r);i.url=o}return t||(e.images[this.uuid]=i),i}};function kl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ca.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var Um=0,Hl=new R,Bt=class n extends ci{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ai,r=ai,o=Ot,s=Gi,a=mi,l=kt,c=n.DEFAULT_ANISOTROPY,f=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Ci(),this.name="",this.source=new Pn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=s,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hl).x}get height(){return this.source.getSize(Hl).y}get depth(){return this.source.getSize(Hl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ul)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lo:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case Uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lo:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case Uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=Ul;Bt.DEFAULT_ANISOTROPY=1;var Wl=class Wl{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,o=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*o,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*o,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*o,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ze(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,o,l=e.elements,c=l[0],f=l[4],u=l[8],h=l[1],d=l[5],m=l[9],M=l[2],x=l[6],g=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-M)<.01&&Math.abs(m-x)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+M)<.1&&Math.abs(m+x)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,y=(d+1)/2,L=(g+1)/2,A=(f+h)/4,p=(u+M)/4,_=(m+x)/4;return T>y&&T>L?T<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(T),r=A/i,o=p/i):y>L?y<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(y),i=A/r,o=_/r):L<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(L),i=p/o,r=_/o),this.set(i,r,o,t),this}let v=Math.sqrt((x-m)*(x-m)+(u-M)*(u-M)+(h-f)*(h-f));return Math.abs(v)<.001&&(v=1),this.x=(x-m)/v,this.y=(u-M)/v,this.z=(h-f)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wl.prototype.isVector4=!0;var dt=Wl;var fa=class extends ci{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=new Bt({width:e,height:t,depth:i.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let o=0,s=this.textures.length;o<s;o++){let a=this.textures[o],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Pn(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}};var fi=class extends fa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}};var Nr=class extends Bt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=vt,this.minFilter=vt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ua=class extends Bt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=vt,this.minFilter=vt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var da=class da{constructor(e,t,i,r,o,s,a,l,c,f,u,h,d,m,M,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,s,a,l,c,f,u,h,d,m,M,x)}set(e,t,i,r,o,s,a,l,c,f,u,h,d,m,M,x){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=o,g[5]=s,g[9]=a,g[13]=l,g[2]=c,g[6]=f,g[10]=u,g[14]=h,g[3]=d,g[7]=m,g[11]=M,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new da().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/Or.setFromMatrixColumn(e,0).length(),o=1/Or.setFromMatrixColumn(e,1).length(),s=1/Or.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,o=e.z,s=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(o),u=Math.sin(o);if(e.order==="XYZ"){let h=s*f,d=s*u,m=a*f,M=a*u;t[0]=l*f,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=h-M*c,t[9]=-a*l,t[2]=M-h*c,t[6]=m+d*c,t[10]=s*l}else if(e.order==="YXZ"){let h=l*f,d=l*u,m=c*f,M=c*u;t[0]=h+M*a,t[4]=m*a-d,t[8]=s*c,t[1]=s*u,t[5]=s*f,t[9]=-a,t[2]=d*a-m,t[6]=M+h*a,t[10]=s*l}else if(e.order==="ZXY"){let h=l*f,d=l*u,m=c*f,M=c*u;t[0]=h-M*a,t[4]=-s*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=s*f,t[9]=M-h*a,t[2]=-s*c,t[6]=a,t[10]=s*l}else if(e.order==="ZYX"){let h=s*f,d=s*u,m=a*f,M=a*u;t[0]=l*f,t[4]=m*c-d,t[8]=h*c+M,t[1]=l*u,t[5]=M*c+h,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=s*l}else if(e.order==="YZX"){let h=s*l,d=s*c,m=a*l,M=a*c;t[0]=l*f,t[4]=M-h*u,t[8]=m*u+d,t[1]=u,t[5]=s*f,t[9]=-a*f,t[2]=-c*f,t[6]=d*u+m,t[10]=h-M*u}else if(e.order==="XZY"){let h=s*l,d=s*c,m=a*l,M=a*c;t[0]=l*f,t[4]=-u,t[8]=c*f,t[1]=h*u+M,t[5]=s*f,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*f,t[10]=M*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dm,e,Fm)}lookAt(e,t,i){let r=this.elements;return _i.subVectors(e,t),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),Ln.crossVectors(i,_i),Ln.lengthSq()===0&&(Math.abs(i.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),Ln.crossVectors(i,_i)),Ln.normalize(),ha.crossVectors(_i,Ln),r[0]=Ln.x,r[4]=ha.x,r[8]=_i.x,r[1]=Ln.y,r[5]=ha.y,r[9]=_i.y,r[2]=Ln.z,r[6]=ha.z,r[10]=_i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,o=this.elements,s=i[0],a=i[4],l=i[8],c=i[12],f=i[1],u=i[5],h=i[9],d=i[13],m=i[2],M=i[6],x=i[10],g=i[14],v=i[3],T=i[7],y=i[11],L=i[15],A=r[0],p=r[4],_=r[8],w=r[12],b=r[1],U=r[5],P=r[9],D=r[13],F=r[2],B=r[6],q=r[10],z=r[14],Y=r[3],X=r[7],H=r[11],j=r[15];return o[0]=s*A+a*b+l*F+c*Y,o[4]=s*p+a*U+l*B+c*X,o[8]=s*_+a*P+l*q+c*H,o[12]=s*w+a*D+l*z+c*j,o[1]=f*A+u*b+h*F+d*Y,o[5]=f*p+u*U+h*B+d*X,o[9]=f*_+u*P+h*q+d*H,o[13]=f*w+u*D+h*z+d*j,o[2]=m*A+M*b+x*F+g*Y,o[6]=m*p+M*U+x*B+g*X,o[10]=m*_+M*P+x*q+g*H,o[14]=m*w+M*D+x*z+g*j,o[3]=v*A+T*b+y*F+L*Y,o[7]=v*p+T*U+y*B+L*X,o[11]=v*_+T*P+y*q+L*H,o[15]=v*w+T*D+y*z+L*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],o=e[12],s=e[1],a=e[5],l=e[9],c=e[13],f=e[2],u=e[6],h=e[10],d=e[14],m=e[3],M=e[7],x=e[11],g=e[15],v=l*d-c*h,T=a*d-c*u,y=a*h-l*u,L=s*d-c*f,A=s*h-l*f,p=s*u-a*f;return t*(M*v-x*T+g*y)-i*(m*v-x*L+g*A)+r*(m*T-M*L+g*p)-o*(m*y-M*A+x*p)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],o=e[1],s=e[5],a=e[9],l=e[2],c=e[6],f=e[10];return t*(s*f-a*c)-i*(o*f-a*l)+r*(o*c-s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],f=e[8],u=e[9],h=e[10],d=e[11],m=e[12],M=e[13],x=e[14],g=e[15],v=t*a-i*s,T=t*l-r*s,y=t*c-o*s,L=i*l-r*a,A=i*c-o*a,p=r*c-o*l,_=f*M-u*m,w=f*x-h*m,b=f*g-d*m,U=u*x-h*M,P=u*g-d*M,D=h*g-d*x,F=v*D-T*P+y*U+L*b-A*w+p*_;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/F;return e[0]=(a*D-l*P+c*U)*B,e[1]=(r*P-i*D-o*U)*B,e[2]=(M*p-x*A+g*L)*B,e[3]=(h*A-u*p-d*L)*B,e[4]=(l*b-s*D-c*w)*B,e[5]=(t*D-r*b+o*w)*B,e[6]=(x*y-m*p-g*T)*B,e[7]=(f*p-h*y+d*T)*B,e[8]=(s*P-a*b+c*_)*B,e[9]=(i*b-t*P-o*_)*B,e[10]=(m*A-M*y+g*v)*B,e[11]=(u*y-f*A-d*v)*B,e[12]=(a*w-s*U-l*_)*B,e[13]=(t*U-i*w+r*_)*B,e[14]=(M*T-m*L-x*v)*B,e[15]=(f*L-u*T+h*v)*B,this}scale(e){let t=this.elements,i=e.x,r=e.y,o=e.z;return t[0]*=i,t[4]*=r,t[8]*=o,t[1]*=i,t[5]*=r,t[9]*=o,t[2]*=i,t[6]*=r,t[10]*=o,t[3]*=i,t[7]*=r,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),o=1-i,s=e.x,a=e.y,l=e.z,c=o*s,f=o*a;return this.set(c*s+i,c*a-r*l,c*l+r*a,0,c*a+r*l,f*a+i,f*l-r*s,0,c*l-r*a,f*l+r*s,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,o,s){return this.set(1,i,o,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,o=t._x,s=t._y,a=t._z,l=t._w,c=o+o,f=s+s,u=a+a,h=o*c,d=o*f,m=o*u,M=s*f,x=s*u,g=a*u,v=l*c,T=l*f,y=l*u,L=i.x,A=i.y,p=i.z;return r[0]=(1-(M+g))*L,r[1]=(d+y)*L,r[2]=(m-T)*L,r[3]=0,r[4]=(d-y)*A,r[5]=(1-(h+g))*A,r[6]=(x+v)*A,r[7]=0,r[8]=(m+T)*p,r[9]=(x-v)*p,r[10]=(1-(h+M))*p,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),t.identity(),this;let s=Or.set(r[0],r[1],r[2]).length(),a=Or.set(r[4],r[5],r[6]).length(),l=Or.set(r[8],r[9],r[10]).length();o<0&&(s=-s),Vi.copy(this);let c=1/s,f=1/a,u=1/l;return Vi.elements[0]*=c,Vi.elements[1]*=c,Vi.elements[2]*=c,Vi.elements[4]*=f,Vi.elements[5]*=f,Vi.elements[6]*=f,Vi.elements[8]*=u,Vi.elements[9]*=u,Vi.elements[10]*=u,t.setFromRotationMatrix(Vi),i.x=s,i.y=a,i.z=l,this}makePerspective(e,t,i,r,o,s,a=Wt,l=!1){let c=this.elements,f=2*o/(t-e),u=2*o/(i-r),h=(t+e)/(t-e),d=(i+r)/(i-r),m,M;if(l)m=o/(s-o),M=s*o/(s-o);else if(a===Wt)m=-(s+o)/(s-o),M=-2*s*o/(s-o);else if(a===hn)m=-s/(s-o),M=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,o,s,a=Wt,l=!1){let c=this.elements,f=2/(t-e),u=2/(i-r),h=-(t+e)/(t-e),d=-(i+r)/(i-r),m,M;if(l)m=1/(s-o),M=s/(s-o);else if(a===Wt)m=-2/(s-o),M=-(s+o)/(s-o);else if(a===hn)m=-1/(s-o),M=-o/(s-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};da.prototype.isMatrix4=!0;var ze=da,Or=new R,Vi=new ze,Dm=new R(0,0,0),Fm=new R(1,1,1),Ln=new R,ha=new R,_i=new R;var Yf=new ze,Zf=new Xt,si=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,o=r[0],s=r[4],a=r[8],l=r[1],c=r[5],f=r[9],u=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ze(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zf.setFromEuler(this),this.setFromQuaternion(Zf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}};var Im=0,Kf=new R,Gr=new Xt,dn=new ze,pa=new R,fs=new R,Nm=new R,Om=new Xt,Jf=new R(1,0,0),$f=new R(0,1,0),Qf=new R(0,0,1),jf={type:"added"},Bm={type:"removed"},zr={type:"childadded",child:null},Xl={type:"childremoved",child:null},ql=!0,Yl=!0,Ft=class n extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new R,t=new si,i=new Xt,r=new R(1,1,1);function o(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ze},normalMatrix:{value:new Ne}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=ql,this.matrixWorldAutoUpdate=Yl,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.multiply(Gr),this}rotateOnWorldAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.premultiply(Gr),this}rotateX(e){return this.rotateOnAxis(Jf,e)}rotateY(e){return this.rotateOnAxis($f,e)}rotateZ(e){return this.rotateOnAxis(Qf,e)}translateOnAxis(e,t){return Kf.copy(e).applyQuaternion(this.quaternion),this.position.add(Kf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jf,e)}translateY(e){return this.translateOnAxis($f,e)}translateZ(e){return this.translateOnAxis(Qf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(dn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?pa.copy(e):pa.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dn.lookAt(fs,pa,this.up):dn.lookAt(pa,fs,this.up),this.quaternion.setFromRotationMatrix(dn),r&&(dn.extractRotation(r.matrixWorld),Gr.setFromRotationMatrix(dn),this.quaternion.premultiply(Gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jf),zr.child=e,this.dispatchEvent(zr),zr.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bm),Xl.child=e,this.dispatchEvent(Xl),Xl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jf),zr.child=e,this.dispatchEvent(zr),zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,e,Nm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,Om,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*i-o[8]*r,o[13]+=i-o[1]*t-o[5]*i-o[9]*r,o[14]+=r-o[2]*t-o[6]*i-o[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let o=this.children;for(let s=0,a=o.length;s<a;s++)o[s].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];o(e.shapes,u)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));r.material=a}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(o(e.animations,l))}}if(t){let a=s(e.geometries),l=s(e.materials),c=s(e.textures),f=s(e.images),u=s(e.shapes),h=s(e.skeletons),d=s(e.animations),m=s(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function s(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ql}static set DEFAULT_MATRIX_AUTO_UPDATE(e){li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ql=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yl=e}};Ft.DEFAULT_UP=new R(0,1,0);var eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},nr={h:0,s:0,l:0};function Zl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var De=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=oi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ke.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Ke.workingColorSpace){if(e=zf(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,s=2*i-o;this.r=Zl(s,o,e+1/3),this.g=Zl(s,o,e),this.b=Zl(s,o,e-1/3)}return Ke.colorSpaceToWorking(this,r),this}setStyle(e,t=oi){function i(o){o!==void 0&&parseFloat(o)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,s=r[1],a=r[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,t);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=r[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(o,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=oi){let i=eu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=oi){return Ke.workingToColorSpace(jt.copy(this),e),Math.round(Ze(jt.r*255,0,255))*65536+Math.round(Ze(jt.g*255,0,255))*256+Math.round(Ze(jt.b*255,0,255))}getHexString(e=oi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(jt.copy(this),t);let i=jt.r,r=jt.g,o=jt.b,s=Math.max(i,r,o),a=Math.min(i,r,o),l,c,f=(a+s)/2;if(a===s)l=0,c=0;else{let u=s-a;switch(c=f<=.5?u/(s+a):u/(2-s-a),s){case i:l=(r-o)/u+(r<o?6:0);break;case r:l=(o-i)/u+2;break;case o:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=oi){Ke.workingToColorSpace(jt.copy(this),e);let t=jt.r,i=jt.g,r=jt.b;return e!==oi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(nr),ki.s===0&&(ki.h=nr.h),nr.s===0&&(nr.h=ki.h);let i=aa(ki.h,nr.h,t),r=aa(ki.s,nr.s,t),o=aa(ki.l,nr.l,t);return this.setHSL(i,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*r,this.g=o[1]*t+o[4]*i+o[7]*r,this.b=o[2]*t+o[5]*i+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new De;De.NAMES=eu;var us=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new De(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}};var Vr=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Hi=new R,pn=new R,Kl=new R,mn=new R,kr=new R,Hr=new R,tu=new R,Jl=new R,$l=new R,Ql=new R,jl=new dt,ec=new dt,tc=new dt,hs=class n{constructor(e=new R,t=new R,i=new R){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Hi.subVectors(e,t),r.cross(Hi);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,t,i,r,o){Hi.subVectors(r,t),pn.subVectors(i,t),Kl.subVectors(e,t);let s=Hi.dot(Hi),a=Hi.dot(pn),l=Hi.dot(Kl),c=pn.dot(pn),f=pn.dot(Kl),u=s*c-a*a;if(u===0)return o.set(0,0,0),null;let h=1/u,d=(c*l-a*f)*h,m=(s*f-a*l)*h;return o.set(1-d-m,m,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,mn)===null?!1:mn.x>=0&&mn.y>=0&&mn.x+mn.y<=1}static getInterpolation(e,t,i,r,o,s,a,l){return this.getBarycoord(e,t,i,r,mn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,mn.x),l.addScaledVector(s,mn.y),l.addScaledVector(a,mn.z),l)}static getInterpolatedAttribute(e,t,i,r,o,s){return jl.setScalar(0),ec.setScalar(0),tc.setScalar(0),jl.fromBufferAttribute(e,t),ec.fromBufferAttribute(e,i),tc.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(jl,o.x),s.addScaledVector(ec,o.y),s.addScaledVector(tc,o.z),s}static isFrontFacing(e,t,i,r){return Hi.subVectors(i,t),pn.subVectors(e,t),Hi.cross(pn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hi.subVectors(this.c,this.b),pn.subVectors(this.a,this.b),Hi.cross(pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,o){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,o)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,o=this.c,s,a;kr.subVectors(r,i),Hr.subVectors(o,i),Jl.subVectors(e,i);let l=kr.dot(Jl),c=Hr.dot(Jl);if(l<=0&&c<=0)return t.copy(i);$l.subVectors(e,r);let f=kr.dot($l),u=Hr.dot($l);if(f>=0&&u<=f)return t.copy(r);let h=l*u-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return s=l/(l-f),t.copy(i).addScaledVector(kr,s);Ql.subVectors(e,o);let d=kr.dot(Ql),m=Hr.dot(Ql);if(m>=0&&d<=m)return t.copy(o);let M=d*c-l*m;if(M<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Hr,a);let x=f*m-d*u;if(x<=0&&u-f>=0&&d-m>=0)return tu.subVectors(o,r),a=(u-f)/(u-f+(d-m)),t.copy(r).addScaledVector(tu,a);let g=1/(x+M+h);return s=M*g,a=h*g,t.copy(i).addScaledVector(kr,s).addScaledVector(Hr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}};var Pi=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,a=o.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,Wi):Wi.fromBufferAttribute(o,s),Wi.applyMatrix4(e.matrixWorld),this.expandByPoint(Wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ma.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ma.copy(i.boundingBox)),ma.applyMatrix4(e.matrixWorld),this.union(ma)}let r=e.children;for(let o=0,s=r.length;o<s;o++)this.expandByObject(r[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Wi),Wi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ds),xa.subVectors(this.max,ds),Wr.subVectors(e.a,ds),Xr.subVectors(e.b,ds),qr.subVectors(e.c,ds),!ic(Gm,Wr,Xr,qr,xa)))return!1;Un.subVectors(Xr,Wr),Dn.subVectors(qr,Xr),rr.subVectors(Wr,qr);let t=[0,-Un.z,Un.y,0,-Dn.z,Dn.y,0,-rr.z,rr.y,Un.z,0,-Un.x,Dn.z,0,-Dn.x,rr.z,0,-rr.x,-Un.y,Un.x,0,-Dn.y,Dn.x,0,-rr.y,rr.x,0];return ic(t,Wr,Xr,qr,xa)?(ga.crossVectors(Un,Dn),t=[ga.x,ga.y,ga.z],ic(t,Wr,Xr,qr,xa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xn=[new R,new R,new R,new R,new R,new R,new R,new R],Wi=new R,ma=new Pi,Wr=new R,Xr=new R,qr=new R,Un=new R,Dn=new R,rr=new R,ds=new R,xa=new R,ga=new R,or=new R,Gm=[1,0,0,0,1,0,0,0,1];function ic(n,e,t,i,r){for(let o=0,s=n.length-3;o<=s;o+=3){or.fromArray(n,o);let a=r.x*Math.abs(or.x)+r.y*Math.abs(or.y)+r.z*Math.abs(or.z),l=e.dot(or),c=t.dot(or),f=i.dot(or);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var It=new R,_a=new te,zm=0,lt=class extends ci{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Df,this.updateRanges=[],this.gpuType=Pt,this.version=0,this._normalizationScale=e!==void 0?la(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix3(e),this.setXY(t,_a.x,_a.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):kf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hf(e,this.array)}};var sr=class extends lt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ar=class extends lt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ct=class extends lt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Vm=new Pi,ps=new R,nc=new R,Xi=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Vm.setFromPoints(e).getCenter(i);let r=0;for(let o=0,s=e.length;o<s;o++)r=Math.max(r,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ps.subVectors(e,this.center);let t=ps.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ps,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ps.copy(e.center).add(nc)),this.expandByPoint(ps.copy(e.center).sub(nc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};var km=0,Li=new ze,rc=new Ft,Yr=new R,Mi=new Pi,ms=new Pi,en=new R,Ma=new R,va=new R,je=class n extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(If(e)?ar:sr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new Ne().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Li.makeRotationFromQuaternion(e),this.applyMatrix4(Li),this}rotateX(e){return Li.makeRotationX(e),this.applyMatrix4(Li),this}rotateY(e){return Li.makeRotationY(e),this.applyMatrix4(Li),this}rotateZ(e){return Li.makeRotationZ(e),this.applyMatrix4(Li),this}translate(e,t,i){return Li.makeTranslation(e,t,i),this.applyMatrix4(Li),this}scale(e,t,i){return Li.makeScale(e,t,i),this.applyMatrix4(Li),this}lookAt(e){return rc.lookAt(e),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yr).negate(),this.translate(Yr.x,Yr.y,Yr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,o=e.length;r<o;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ct(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let o=e[r];t.setXYZ(r,o.x,o.y,o.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let o=t[i];Mi.setFromBufferAttribute(o),this.morphTargetsRelative?(Ma.addVectors(this.boundingBox.min,Mi.min),va.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(Ma),this.boundingBox.expandByPoint(va)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let i=this.boundingSphere.center;if(Mi.setFromBufferAttribute(e),t)for(let o=0,s=t.length;o<s;o++){let a=t[o];ms.setFromBufferAttribute(a),this.morphTargetsRelative?(Ma.addVectors(Mi.min,ms.min),va.addVectors(Mi.max,ms.max),Mi.expandByPoint(Ma),Mi.expandByPoint(va)):(Mi.expandByPoint(ms.min),Mi.expandByPoint(ms.max))}Mi.getCenter(i);let r=0;for(let o=0,s=e.count;o<s;o++)en.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared(en));if(t)for(let o=0,s=t.length;o<s;o++){let a=t[o],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)en.fromBufferAttribute(a,c),l&&(Yr.fromBufferAttribute(e,c),en.add(Yr)),r=Math.max(r,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,o=t.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new lt(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let a=[],l=[],c=new Uint8Array(i.count);for(let w=0;w<i.count;w++)a[w]=new R,l[w]=new R;let f=new R,u=new R,h=new R,d=new te,m=new te,M=new te,x=new R,g=new R;function v(w,b,U){c[w]=c[b]=c[U]=1,f.fromBufferAttribute(i,w),u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,U),d.fromBufferAttribute(o,w),m.fromBufferAttribute(o,b),M.fromBufferAttribute(o,U),u.sub(f),h.sub(f),m.sub(d),M.sub(d);let P=1/(m.x*M.y-M.x*m.y);isFinite(P)&&(x.copy(u).multiplyScalar(M.y).addScaledVector(h,-m.y).multiplyScalar(P),g.copy(h).multiplyScalar(m.x).addScaledVector(u,-M.x).multiplyScalar(P),a[w].add(x),a[b].add(x),a[U].add(x),l[w].add(g),l[b].add(g),l[U].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let w=0,b=T.length;w<b;++w){let U=T[w],P=U.start,D=U.count;for(let F=P,B=Math.min(e.count,P+D);F<B;F+=3)v(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new R,L=new R,A=new R,p=new R;function _(w){A.fromBufferAttribute(r,w),p.copy(A);let b=a[w];y.copy(b),y.sub(A.multiplyScalar(A.dot(b))).normalize(),y.lengthSq()===0&&(Math.abs(p.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(p,y).normalize()),L.crossVectors(p,b);let P=L.dot(l[w])<0?-1:1;s.setXYZW(w,y.x,y.y,y.z,P)}for(let w=0,b=i.count;w<b;++w)c[w]&&_(w);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new lt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let r=new R,o=new R,s=new R,a=new R,l=new R,c=new R,f=new R,u=new R;if(e)for(let h=0,d=e.count;h<d;h+=3){let m=e.getX(h+0),M=e.getX(h+1),x=e.getX(h+2);r.fromBufferAttribute(t,m),o.fromBufferAttribute(t,M),s.fromBufferAttribute(t,x),f.subVectors(s,o),u.subVectors(r,o),f.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,x),a.add(f),l.add(f),c.add(f),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),o.fromBufferAttribute(t,h+1),s.fromBufferAttribute(t,h+2),f.subVectors(s,o),u.subVectors(r,o),f.cross(u),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,l){let c=a.array,f=a.itemSize,u=a.normalized,h=new c.constructor(l.length*f),d=0,m=0;for(let M=0,x=l.length;M<x;M++){a.isInterleavedBufferAttribute?d=l[M]*a.data.stride+a.offset:d=l[M]*f;for(let g=0;g<f;g++)h[m++]=c[d++]}return new lt(h,f,u)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let o=this.morphAttributes;for(let a in o){let l=[],c=o[a];for(let f=0,u=c.length;f<u;f++){let h=c[f],d=e(h,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let a=0,l=s.length;a<l;a++){let c=s[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){let d=c[u];f.push(d.toJSON(e.data))}f.length>0&&(r[l]=f,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let f=r[c];this.setAttribute(c,f.clone(t))}let o=e.morphAttributes;for(let c in o){let f=[],u=o[c];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,f=s.length;c<f;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var oc=new R,Hm=new R,Wm=new Ne,vi=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=oc.subVectors(i,t).cross(Hm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(oc),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/o;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Wm.getNormalMatrix(e),r=this.coplanarPoint(oc).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};var Xm=0,Ui=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=Rn,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vs,this.blendDst=gr,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Cn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ia,this.stencilZFail=ia,this.stencilZPass=ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){let s=[];for(let a in o){let l=o[a];delete l.metadata,s.push(l)}return s}if(t){let o=r(e.textures),s=r(e.images);o.length>0&&(i.textures=o),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new vi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new te().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var gn=new R,sc=new R,Sa=new R,ya=new R,Ea=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gn.copy(this.origin).addScaledVector(this.direction,t),gn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){sc.copy(e).add(t).multiplyScalar(.5),Sa.copy(t).sub(e).normalize(),ya.copy(this.origin).sub(sc);let o=e.distanceTo(t)*.5,s=-this.direction.dot(Sa),a=ya.dot(this.direction),l=-ya.dot(Sa),c=ya.lengthSq(),f=Math.abs(1-s*s),u,h,d,m;if(f>0)if(u=s*l-a,h=s*a-l,m=o*f,u>=0)if(h>=-m)if(h<=m){let M=1/f;u*=M,h*=M,d=u*(u+s*h+2*a)+h*(s*u+h+2*l)+c}else h=o,u=Math.max(0,-(s*h+a)),d=-u*u+h*(h+2*l)+c;else h=-o,u=Math.max(0,-(s*h+a)),d=-u*u+h*(h+2*l)+c;else h<=-m?(u=Math.max(0,-(-s*o+a)),h=u>0?-o:Math.min(Math.max(-o,-l),o),d=-u*u+h*(h+2*l)+c):h<=m?(u=0,h=Math.min(Math.max(-o,-l),o),d=h*(h+2*l)+c):(u=Math.max(0,-(s*o+a)),h=u>0?o:Math.min(Math.max(-o,-l),o),d=-u*u+h*(h+2*l)+c);else h=s>0?-o:o,u=Math.max(0,-(s*h+a)),d=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(sc).addScaledVector(Sa,h),d}intersectSphere(e,t){if(e.radius<0)return null;gn.subVectors(e.center,this.origin);let i=gn.dot(this.direction),r=gn.dot(gn)-i*i,o=e.radius*e.radius;if(r>o)return null;let s=Math.sqrt(o-r),a=i-s,l=i+s;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,o,s,a,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),f>=0?(o=(e.min.y-h.y)*f,s=(e.max.y-h.y)*f):(o=(e.max.y-h.y)*f,s=(e.min.y-h.y)*f),i>s||o>r||((o>i||isNaN(i))&&(i=o),(s<r||isNaN(r))&&(r=s),u>=0?(a=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(a=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,gn)!==null}intersectTriangle(e,t,i,r,o){let s=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,u=e.x-s.x,h=e.y-s.y,d=e.z-s.z,m=t.x-s.x,M=t.y-s.y,x=t.z-s.z,g=i.x-s.x,v=i.y-s.y,T=i.z-s.z,y=Math.abs(l),L=Math.abs(c),A=Math.abs(f),p,_,w,b,U,P,D,F,B,q,z,Y;if(y>=L&&y>=A?(w=l,P=u,B=m,Y=g,l>=0?(p=c,_=f,b=h,U=d,D=M,F=x,q=v,z=T):(p=f,_=c,b=d,U=h,D=x,F=M,q=T,z=v)):L>=A?(w=c,P=h,B=M,Y=v,c>=0?(p=f,_=l,b=d,U=u,D=x,F=m,q=T,z=g):(p=l,_=f,b=u,U=d,D=m,F=x,q=g,z=T)):(w=f,P=d,B=x,Y=T,f>=0?(p=l,_=c,b=u,U=h,D=m,F=M,q=g,z=v):(p=c,_=l,b=h,U=u,D=M,F=m,q=v,z=g)),w===0)return null;let X=p/w,H=_/w,j=1/w,K=b-X*P,ue=U-H*P,we=D-X*B,Ve=F-H*B,qe=q-X*Y,pt=z-H*Y,Me=qe*Ve-pt*we,Ge=K*pt-ue*qe,it=we*ue-Ve*K;if(r){if(Me<0||Ge<0||it<0)return null}else if((Me<0||Ge<0||it<0)&&(Me>0||Ge>0||it>0))return null;let et=Me+Ge+it;if(et===0)return null;let ut=j*(Me*P+Ge*B+it*Y);return(et>0?ut<0:ut>0)?null:this.at(ut/et,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};var qi=class extends Ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=ks,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var iu=new ze,lr=new Ea,Aa=new Xi,nu=new R,Ta=new R,ba=new R,wa=new R,ru=new R,ou=new R,su=new R,Ra=new te,Ca=new te,Pa=new te,ac=new dt,La=new dt,au=new R,Ua=new R,st=class extends Ft{constructor(e=new je,t=new qi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){let a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,o=r.attributes[e],s=r.morphAttributes[e],a=r.morphTargetsRelative;i.fromBufferAttribute(o,t);let l=this.morphTargetInfluences;if(s&&l){La.setScalar(0);for(let c=0,f=s.length;c<f;c++){let u=l[c];u!==0&&(ac.fromBufferAttribute(s[c],t),a?La.addScaledVector(ac,u):La.addScaledVector(ac.sub(i),u))}i.add(La)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Aa.copy(i.boundingSphere),Aa.applyMatrix4(o),lr.copy(e.ray).recast(e.near),!(Aa.containsPoint(lr.origin)===!1&&(lr.intersectSphere(Aa,nu)===null||lr.origin.distanceToSquared(nu)>(e.far-e.near)**2))&&(iu.copy(o).invert(),lr.copy(e.ray).applyMatrix4(iu),!(i.boundingBox!==null&&lr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,lr)))}_computeIntersections(e,t,i){let r,o=this.geometry,s=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,f=o.attributes.uv1,u=o.attributes.normal,h=o.groups,d=o.drawRange;if(a!==null)if(Array.isArray(s))for(let m=0,M=h.length;m<M;m++){let x=h[m],g=s[x.materialIndex],v=Math.max(x.start,d.start),T=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let y=v,L=T;y<L;y+=3){let A=a.getX(y),p=a.getX(y+1),_=a.getX(y+2);r=Da(this,g,e,i,c,f,u,A,p,_),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),M=Math.min(a.count,d.start+d.count);for(let x=m,g=M;x<g;x+=3){let v=a.getX(x),T=a.getX(x+1),y=a.getX(x+2);r=Da(this,s,e,i,c,f,u,v,T,y),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let m=0,M=h.length;m<M;m++){let x=h[m],g=s[x.materialIndex],v=Math.max(x.start,d.start),T=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let y=v,L=T;y<L;y+=3){let A=y,p=y+1,_=y+2;r=Da(this,g,e,i,c,f,u,A,p,_),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let x=m,g=M;x<g;x+=3){let v=x,T=x+1,y=x+2;r=Da(this,s,e,i,c,f,u,v,T,y),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function qm(n,e,t,i,r,o,s,a){let l;if(e.side===wt?l=i.intersectTriangle(s,o,r,!0,a):l=i.intersectTriangle(r,o,s,e.side===bi,a),l===null)return null;Ua.copy(a),Ua.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ua);return c<t.near||c>t.far?null:{distance:c,point:Ua.clone(),object:n}}function Da(n,e,t,i,r,o,s,a,l,c){n.getVertexAttribute("position",a,Ta),n.getVertexAttribute("position",l,ba),n.getVertexAttribute("position",c,wa);let f=qm(n,e,t,i,Ta,ba,wa,au);if(f){let u=new R;hs.getBarycoord(au,Ta,ba,wa,u),r&&(n.getVertexAttribute("uv",a,Ra),n.getVertexAttribute("uv",l,Ca),n.getVertexAttribute("uv",c,Pa),f.uv=new te().addScaledVector(Ra,u.x).addScaledVector(Ca,u.y).addScaledVector(Pa,u.z)),o&&(n.getVertexAttribute("uv1",a,Ra),n.getVertexAttribute("uv1",l,Ca),n.getVertexAttribute("uv1",c,Pa),f.uv1=new te().addScaledVector(Ra,u.x).addScaledVector(Ca,u.y).addScaledVector(Pa,u.z)),s&&(n.getVertexAttribute("normal",a,ru),n.getVertexAttribute("normal",l,ou),n.getVertexAttribute("normal",c,su),f.normal=new R().addScaledVector(ru,u.x).addScaledVector(ou,u.y).addScaledVector(su,u.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new R,materialIndex:0};hs.getNormal(Ta,ba,wa,h.normal),f.face=h,f.barycoord=u}return f}var Zr=class extends Bt{constructor(e=null,t=1,i=1,r,o,s,a,l,c=vt,f=vt,u,h){super(null,s,a,l,c,f,r,o,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tn=class extends lt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Kr=new ze,lu=new ze,Fa=[],cu=new Pi,Ym=new ze,xs=new st,gs=new Xi,Si=class extends st{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new tn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Ym)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Kr),cu.copy(e.boundingBox).applyMatrix4(Kr),this.boundingBox.union(cu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Kr),gs.copy(e.boundingSphere).applyMatrix4(Kr),this.boundingSphere.union(gs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,o=i.length+1,s=e*o+1;for(let a=0;a<i.length;a++)i[a]=r[s+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(xs.geometry=this.geometry,xs.material=this.material,xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(i),e.ray.intersectsSphere(gs)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,Kr),lu.multiplyMatrices(i,Kr),xs.matrixWorld=lu,xs.raycast(e,Fa);for(let s=0,a=Fa.length;s<a;s++){let l=Fa[s];l.instanceId=o,l.object=this,t.push(l)}Fa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new tn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zr(new Float32Array(r*this.count),r,this.count,Ar,Pt));let o=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let a=this.geometry.morphTargetsRelative?1:1-s,l=r*e;return o[l]=a,o.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}};var cr=new Xi,Zm=new te(.5,.5),Ia=new R,Yi=class{constructor(e=new vi,t=new vi,i=new vi,r=new vi,o=new vi,s=new vi){this.planes=[e,t,i,r,o,s]}set(e,t,i,r,o,s){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(o),a[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Wt,i=!1){let r=this.planes,o=e.elements,s=o[0],a=o[1],l=o[2],c=o[3],f=o[4],u=o[5],h=o[6],d=o[7],m=o[8],M=o[9],x=o[10],g=o[11],v=o[12],T=o[13],y=o[14],L=o[15];if(r[0].setComponents(c-s,d-f,g-m,L-v).normalize(),r[1].setComponents(c+s,d+f,g+m,L+v).normalize(),r[2].setComponents(c+a,d+u,g+M,L+T).normalize(),r[3].setComponents(c-a,d-u,g-M,L-T).normalize(),i)r[4].setComponents(l,h,x,y).normalize(),r[5].setComponents(c-l,d-h,g-x,L-y).normalize();else if(r[4].setComponents(c-l,d-h,g-x,L-y).normalize(),t===Wt)r[5].setComponents(c+l,d+h,g+x,L+y).normalize();else if(t===hn)r[5].setComponents(l,h,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(e){cr.center.set(0,0,0);let t=Zm.distanceTo(e.center);return cr.radius=.7071067811865476+t,cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ia.x=r.normal.x>0?e.max.x:e.min.x,Ia.y=r.normal.y>0?e.max.y:e.min.y,Ia.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fu=new ze,Na=class n{constructor(){this.coordinateSystem=Wt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let o=t[r];fu.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i[r]===void 0&&(i[r]=new Yi),i[r].setFromProjectionMatrix(fu,o.coordinateSystem,o.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Yi),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Jr=class extends Bt{constructor(e=[],t=pi,i,r,o,s,a,l,c,f){super(e,t,i,r,o,s,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Zi=class extends Bt{constructor(e,t,i=$t,r,o,s,a=vt,l=vt,c,f=xi,u=1){if(f!==xi&&f!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,r,o,s,a,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}};var $r=class extends Zi{constructor(e,t=$t,i=pi,r,o,s=vt,a=vt,l,c=xi){let f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,i,r,o,s,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}};var ui=class n extends je{constructor(e=1,t=1,i=1,r=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:o,depthSegments:s};let a=this;r=Math.floor(r),o=Math.floor(o),s=Math.floor(s);let l=[],c=[],f=[],u=[],h=0,d=0;m("z","y","x",-1,-1,i,t,e,s,o,0),m("z","y","x",1,-1,i,t,-e,s,o,1),m("x","z","y",1,1,e,i,t,r,s,2),m("x","z","y",1,-1,e,i,-t,r,s,3),m("x","y","z",1,-1,e,t,i,r,o,4),m("x","y","z",-1,-1,e,t,-i,r,o,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(u,2));function m(M,x,g,v,T,y,L,A,p,_,w){let b=y/p,U=L/_,P=y/2,D=L/2,F=A/2,B=p+1,q=_+1,z=0,Y=0,X=new R;for(let H=0;H<q;H++){let j=H*U-D;for(let K=0;K<B;K++){let ue=K*b-P;X[M]=ue*v,X[x]=j*T,X[g]=F,c.push(X.x,X.y,X.z),X[M]=0,X[x]=0,X[g]=A>0?1:-1,f.push(X.x,X.y,X.z),u.push(K/p),u.push(1-H/_),z+=1}}for(let H=0;H<_;H++)for(let j=0;j<p;j++){let K=h+j+B*H,ue=h+j+B*(H+1),we=h+(j+1)+B*(H+1),Ve=h+(j+1)+B*H;l.push(K,ue,Ve),l.push(ue,we,Ve),Y+=6}a.addGroup(d,Y,w),d+=Y,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var fr=class n extends je{constructor(e=1,t=1,i=1,r=32,o=1,s=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:o,openEnded:s,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),o=Math.floor(o);let f=[],u=[],h=[],d=[],m=0,M=[],x=i/2,g=0;v(),s===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(f),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(d,2));function v(){let y=new R,L=new R,A=0,p=(t-e)/i;for(let _=0;_<=o;_++){let w=[],b=_/o,U=b*(t-e)+e;for(let P=0;P<=r;P++){let D=P/r,F=D*l+a,B=Math.sin(F),q=Math.cos(F);L.x=U*B,L.y=-b*i+x,L.z=U*q,u.push(L.x,L.y,L.z),y.set(B,p,q).normalize(),h.push(y.x,y.y,y.z),d.push(D,1-b),w.push(m++)}M.push(w)}for(let _=0;_<r;_++)for(let w=0;w<o;w++){let b=M[w][_],U=M[w+1][_],P=M[w+1][_+1],D=M[w][_+1];(e>0||w!==0)&&(f.push(b,U,D),A+=3),(t>0||w!==o-1)&&(f.push(U,P,D),A+=3)}c.addGroup(g,A,0),g+=A}function T(y){let L=m,A=new te,p=new R,_=0,w=y===!0?e:t,b=y===!0?1:-1;for(let P=1;P<=r;P++)u.push(0,x*b,0),h.push(0,b,0),d.push(.5,.5),m++;let U=m;for(let P=0;P<=r;P++){let F=P/r*l+a,B=Math.cos(F),q=Math.sin(F);p.x=w*q,p.y=x*b,p.z=w*B,u.push(p.x,p.y,p.z),h.push(0,b,0),A.x=B*.5+.5,A.y=q*.5*b+.5,d.push(A.x,A.y),m++}for(let P=0;P<r;P++){let D=L+P,F=U+P;y===!0?f.push(F,F+1,D):f.push(F+1,F,D),_+=3}c.addGroup(g,_,y===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Qr=class n extends fr{constructor(e=1,t=1,i=32,r=1,o=!1,s=0,a=Math.PI*2){super(0,e,t,i,r,o,s,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:s,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Oa=class n extends je{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let o=[],s=[];a(r),c(i),f(),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(o.slice(),3)),this.setAttribute("uv",new ct(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let T=new R,y=new R,L=new R;for(let A=0;A<t.length;A+=3)d(t[A+0],T),d(t[A+1],y),d(t[A+2],L),l(T,y,L,v)}function l(v,T,y,L){let A=L+1,p=[];for(let _=0;_<=A;_++){p[_]=[];let w=v.clone().lerp(y,_/A),b=T.clone().lerp(y,_/A),U=A-_;for(let P=0;P<=U;P++)P===0&&_===A?p[_][P]=w:p[_][P]=w.clone().lerp(b,P/U)}for(let _=0;_<A;_++)for(let w=0;w<2*(A-_)-1;w++){let b=Math.floor(w/2);w%2===0?(h(p[_][b+1]),h(p[_+1][b]),h(p[_][b])):(h(p[_][b+1]),h(p[_+1][b+1]),h(p[_+1][b]))}}function c(v){let T=new R;for(let y=0;y<o.length;y+=3)T.x=o[y+0],T.y=o[y+1],T.z=o[y+2],T.normalize().multiplyScalar(v),o[y+0]=T.x,o[y+1]=T.y,o[y+2]=T.z}function f(){let v=new R;for(let T=0;T<o.length;T+=3){v.x=o[T+0],v.y=o[T+1],v.z=o[T+2];let y=x(v)/2/Math.PI+.5,L=g(v)/Math.PI+.5;s.push(y,1-L)}m(),u()}function u(){for(let v=0;v<s.length;v+=6){let T=s[v+0],y=s[v+2],L=s[v+4],A=Math.max(T,y,L),p=Math.min(T,y,L);A>.9&&p<.1&&(T<.2&&(s[v+0]+=1),y<.2&&(s[v+2]+=1),L<.2&&(s[v+4]+=1))}}function h(v){o.push(v.x,v.y,v.z)}function d(v,T){let y=v*3;T.x=e[y+0],T.y=e[y+1],T.z=e[y+2]}function m(){let v=new R,T=new R,y=new R,L=new R,A=new te,p=new te,_=new te;for(let w=0,b=0;w<o.length;w+=9,b+=6){v.set(o[w+0],o[w+1],o[w+2]),T.set(o[w+3],o[w+4],o[w+5]),y.set(o[w+6],o[w+7],o[w+8]),A.set(s[b+0],s[b+1]),p.set(s[b+2],s[b+3]),_.set(s[b+4],s[b+5]),L.copy(v).add(T).add(y).divideScalar(3);let U=x(L);M(A,b+0,v,U),M(p,b+2,T,U),M(_,b+4,y,U)}}function M(v,T,y,L){L<0&&v.x===1&&(s[T]=v.x-1),y.x===0&&y.z===0&&(s[T]=L/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Nn={};Rm(Nn,{ArcCurve:()=>Ba,CatmullRomCurve3:()=>In,CubicBezierCurve:()=>jr,CubicBezierCurve3:()=>Ga,EllipseCurve:()=>Fn,LineCurve:()=>eo,LineCurve3:()=>za,QuadraticBezierCurve:()=>to,QuadraticBezierCurve3:()=>io,SplineCurve:()=>no});var Lt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ue("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),o=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),o+=i.distanceTo(r),t.push(o),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,o=i.length,s;t?s=t:s=e*i[o-1];let a=0,l=o-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-s,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===s)return r/(o-1);let f=i[r],h=i[r+1]-f,d=(s-f)/h;return(r+d)/(o-1)}getTangent(e,t){let r=e-1e-4,o=e+1e-4;r<0&&(r=0),o>1&&(o=1);let s=this.getPoint(r),a=this.getPoint(o),l=t||(s.isVector2?new te:new R);return l.copy(a).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new R,r=[],o=[],s=[],a=new R,l=new ze;for(let d=0;d<=e;d++){let m=d/e;r[d]=this.getTangentAt(m,new R)}o[0]=new R,s[0]=new R;let c=Number.MAX_VALUE,f=Math.abs(r[0].x),u=Math.abs(r[0].y),h=Math.abs(r[0].z);f<=c&&(c=f,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),o[0].crossVectors(r[0],a),s[0].crossVectors(r[0],o[0]);for(let d=1;d<=e;d++){if(o[d]=o[d-1].clone(),s[d]=s[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ze(r[d-1].dot(r[d]),-1,1));o[d].applyMatrix4(l.makeRotationAxis(a,m))}s[d].crossVectors(r[d],o[d])}if(t===!0){let d=Math.acos(Ze(o[0].dot(o[e]),-1,1));d/=e,r[0].dot(a.crossVectors(o[0],o[e]))>0&&(d=-d);for(let m=1;m<=e;m++)o[m].applyMatrix4(l.makeRotationAxis(r[m],d*m)),s[m].crossVectors(r[m],o[m])}return{tangents:r,normals:o,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};var Fn=class extends Lt{constructor(e=0,t=0,i=1,r=1,o=0,s=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=s,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new te){let i=t,r=Math.PI*2,o=this.aEndAngle-this.aStartAngle,s=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(s?o=0:o=r),this.aClockwise===!0&&!s&&(o===r?o=-r:o=o-r);let a=this.aStartAngle+e*o,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*f-d*u+this.aX,c=h*u+d*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}};var Ba=class extends Fn{constructor(e,t,i,r,o,s){super(e,t,i,i,r,o,s),this.isArcCurve=!0,this.type="ArcCurve"}};function uc(){let n=0,e=0,t=0,i=0;function r(o,s,a,l){n=o,e=a,t=-3*o+3*s-2*a-l,i=2*o-2*s+a+l}return{initCatmullRom:function(o,s,a,l,c){r(s,a,c*(a-o),c*(l-s))},initNonuniformCatmullRom:function(o,s,a,l,c,f,u){let h=(s-o)/c-(a-o)/(c+f)+(a-s)/f,d=(a-s)/f-(l-s)/(f+u)+(l-a)/u;h*=f,d*=f,r(s,a,h,d)},calc:function(o){let s=o*o,a=s*o;return n+e*o+t*s+i*a}}}var uu=new R,hu=new R,lc=new uc,cc=new uc,fc=new uc,In=class extends Lt{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new R){let i=t,r=this.points,o=r.length,s=(o-(this.closed?0:1))*e,a=Math.floor(s),l=s-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,f;this.closed||a>0?c=r[(a-1)%o]:(hu.subVectors(r[0],r[1]).add(r[0]),c=hu);let u=r[a%o],h=r[(a+1)%o];if(this.closed||a+2<o?f=r[(a+2)%o]:(uu.subVectors(r[o-1],r[o-2]).add(r[o-1]),f=uu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),M=Math.pow(u.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d);M<1e-4&&(M=1),m<1e-4&&(m=M),x<1e-4&&(x=M),lc.initNonuniformCatmullRom(c.x,u.x,h.x,f.x,m,M,x),cc.initNonuniformCatmullRom(c.y,u.y,h.y,f.y,m,M,x),fc.initNonuniformCatmullRom(c.z,u.z,h.z,f.z,m,M,x)}else this.curveType==="catmullrom"&&(lc.initCatmullRom(c.x,u.x,h.x,f.x,this.tension),cc.initCatmullRom(c.y,u.y,h.y,f.y,this.tension),fc.initCatmullRom(c.z,u.z,h.z,f.z,this.tension));return i.set(lc.calc(l),cc.calc(l),fc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new R().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function hc(n,e,t,i,r){let o=(i-e)*.5,s=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+o+s)*l+(-3*t+3*i-2*o-s)*a+o*n+t}function Km(n,e){let t=1-n;return t*t*e}function Jm(n,e){return 2*(1-n)*n*e}function $m(n,e){return n*n*e}function ur(n,e,t,i){return Km(n,e)+Jm(n,t)+$m(n,i)}function Qm(n,e){let t=1-n;return t*t*t*e}function jm(n,e){let t=1-n;return 3*t*t*n*e}function e0(n,e){return 3*(1-n)*n*n*e}function t0(n,e){return n*n*n*e}function hr(n,e,t,i,r){return Qm(n,e)+jm(n,t)+e0(n,i)+t0(n,r)}var jr=class extends Lt{constructor(e=new te,t=new te,i=new te,r=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new te){let i=t,r=this.v0,o=this.v1,s=this.v2,a=this.v3;return i.set(hr(e,r.x,o.x,s.x,a.x),hr(e,r.y,o.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};var Ga=class extends Lt{constructor(e=new R,t=new R,i=new R,r=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new R){let i=t,r=this.v0,o=this.v1,s=this.v2,a=this.v3;return i.set(hr(e,r.x,o.x,s.x,a.x),hr(e,r.y,o.y,s.y,a.y),hr(e,r.z,o.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};var eo=class extends Lt{constructor(e=new te,t=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new te){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var za=class extends Lt{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var to=class extends Lt{constructor(e=new te,t=new te,i=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new te){let i=t,r=this.v0,o=this.v1,s=this.v2;return i.set(ur(e,r.x,o.x,s.x),ur(e,r.y,o.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var io=class extends Lt{constructor(e=new R,t=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new R){let i=t,r=this.v0,o=this.v1,s=this.v2;return i.set(ur(e,r.x,o.x,s.x),ur(e,r.y,o.y,s.y),ur(e,r.z,o.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};var no=class extends Lt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new te){let i=t,r=this.points,o=(r.length-1)*e,s=Math.floor(o),a=o-s,l=r[s===0?s:s-1],c=r[s],f=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return i.set(hc(a,l.x,c.x,f.x,u.x),hc(a,l.y,c.y,f.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new te().fromArray(r))}return this}};var Va=class extends Lt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nn[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),o=0;for(;o<r.length;){if(r[o]>=i){let s=r[o]-i,a=this.curves[o],l=a.getLength(),c=l===0?0:1-s/l;return a.getPointAt(c,t)}o++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,o=this.curves;r<o.length;r++){let s=o[r],a=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Nn[r.type]().fromJSON(r))}return this.cacheLengths=null,this}};var _n=class extends Va{constructor(e){super(),this.type="Path",this.currentPoint=new te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new eo(this.currentPoint.clone(),new te(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let o=new to(this.currentPoint.clone(),new te(e,t),new te(i,r));return this.curves.push(o),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,o,s){let a=new jr(this.currentPoint.clone(),new te(e,t),new te(i,r),new te(o,s));return this.curves.push(a),this.currentPoint.set(o,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new no(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,o,s){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,o,s),this}absarc(e,t,i,r,o,s){return this.absellipse(e,t,i,i,r,o,s),this}ellipse(e,t,i,r,o,s,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,i,r,o,s,a,l),this}absellipse(e,t,i,r,o,s,a,l){let c=new Fn(e,t,i,r,o,s,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Mn=class extends _n{constructor(e){super(e),this.uuid=Ci(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new _n().fromJSON(r))}return this}};function mc(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,o=pu(n,0,r,t,!0),s=[];if(!o||o.next===o.prev)return s;let a,l,c;if(i&&(o=s0(n,e,o,t)),n.length>80*t){a=n[0],l=n[1];let f=a,u=l;for(let h=t;h<r;h+=t){let d=n[h],m=n[h+1];d<a&&(a=d),m<l&&(l=m),d>f&&(f=d),m>u&&(u=m)}c=Math.max(f-a,u-l),c=c!==0?32767/c:0}return Ms(o,s,t,a,l,c,0),s}function pu(n,e,t,i,r){let o;if(r===g0(n,e,t,i)>0)for(let s=e;s<t;s+=i)o=du(s/i|0,n[s],n[s+1],o);else for(let s=t-i;s>=e;s-=i)o=du(s/i|0,n[s],n[s+1],o);return o&&ro(o,o.next)&&(Ss(o),o=o.next),o}function dr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ro(t,t.next)||Rt(t.prev,t,t.next)===0)){if(Ss(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ms(n,e,t,i,r,o,s){if(!n)return;!s&&o&&u0(n,i,r,o);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(o?n0(n,i,r,o):i0(n)){e.push(l.i,n.i,c.i),Ss(n),n=c.next,a=c.next;continue}if(n=c,n===a){s?s===1?(n=r0(dr(n),e),Ms(n,e,t,i,r,o,2)):s===2&&o0(n,e,t,i,r,o):Ms(dr(n),e,t,i,r,o,1);break}}}function i0(n){let e=n.prev,t=n,i=n.next;if(Rt(e,t,i)>=0)return!1;let r=e.x,o=t.x,s=i.x,a=e.y,l=t.y,c=i.y,f=Math.min(r,o,s),u=Math.min(a,l,c),h=Math.max(r,o,s),d=Math.max(a,l,c),m=i.next;for(;m!==e;){if(m.x>=f&&m.x<=h&&m.y>=u&&m.y<=d&&_s(r,a,o,l,s,c,m.x,m.y)&&Rt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function n0(n,e,t,i){let r=n.prev,o=n,s=n.next;if(Rt(r,o,s)>=0)return!1;let a=r.x,l=o.x,c=s.x,f=r.y,u=o.y,h=s.y,d=Math.min(a,l,c),m=Math.min(f,u,h),M=Math.max(a,l,c),x=Math.max(f,u,h),g=dc(d,m,e,t,i),v=dc(M,x,e,t,i),T=n.prevZ,y=n.nextZ;for(;T&&T.z>=g&&y&&y.z<=v;){if(T.x>=d&&T.x<=M&&T.y>=m&&T.y<=x&&T!==r&&T!==s&&_s(a,f,l,u,c,h,T.x,T.y)&&Rt(T.prev,T,T.next)>=0||(T=T.prevZ,y.x>=d&&y.x<=M&&y.y>=m&&y.y<=x&&y!==r&&y!==s&&_s(a,f,l,u,c,h,y.x,y.y)&&Rt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;T&&T.z>=g;){if(T.x>=d&&T.x<=M&&T.y>=m&&T.y<=x&&T!==r&&T!==s&&_s(a,f,l,u,c,h,T.x,T.y)&&Rt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=M&&y.y>=m&&y.y<=x&&y!==r&&y!==s&&_s(a,f,l,u,c,h,y.x,y.y)&&Rt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function r0(n,e){let t=n;do{let i=t.prev,r=t.next.next;!ro(i,r)&&xu(i,t,t.next,r)&&vs(i,r)&&vs(r,i)&&(e.push(i.i,t.i,r.i),Ss(t),Ss(t.next),t=n=r),t=t.next}while(t!==n);return dr(t)}function o0(n,e,t,i,r,o){let s=n;do{let a=s.next.next;for(;a!==s.prev;){if(s.i!==a.i&&p0(s,a)){let l=gu(s,a);s=dr(s,s.next),l=dr(l,l.next),Ms(s,e,t,i,r,o,0),Ms(l,e,t,i,r,o,0);return}a=a.next}s=s.next}while(s!==n)}function s0(n,e,t,i){let r=[];for(let o=0,s=e.length;o<s;o++){let a=e[o]*i,l=o<s-1?e[o+1]*i:n.length,c=pu(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(d0(c))}r.sort(a0);for(let o=0;o<r.length;o++)t=l0(r[o],t);return t}function a0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function l0(n,e){let t=c0(n,e);if(!t)return e;let i=gu(t,n);return dr(i,i.next),dr(t,t.next)}function c0(n,e){let t=e,i=n.x,r=n.y,o=-1/0,s;if(ro(n,t))return t;do{if(ro(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>o&&(o=u,s=t.x<t.next.x?t:t.next,u===i))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,f=1/0;t=s;do{if(i>=t.x&&t.x>=l&&i!==t.x&&mu(r<c?i:o,r,l,c,r<c?o:i,r,t.x,t.y)){let u=Math.abs(r-t.y)/(i-t.x);vs(t,n)&&(u<f||u===f&&(t.x>s.x||t.x===s.x&&f0(s,t)))&&(s=t,f=u)}t=t.next}while(t!==a);return s}function f0(n,e){return Rt(n.prev,n,e.prev)<0&&Rt(e.next,n,n.next)<0}function u0(n,e,t,i){let r=n;do r.z===0&&(r.z=dc(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,h0(r)}function h0(n){let e,t=1;do{let i=n,r;n=null;let o=null;for(e=0;i;){e++;let s=i,a=0;for(let c=0;c<t&&(a++,s=s.nextZ,!!s);c++);let l=t;for(;a>0||l>0&&s;)a!==0&&(l===0||!s||i.z<=s.z)?(r=i,i=i.nextZ,a--):(r=s,s=s.nextZ,l--),o?o.nextZ=r:n=r,r.prevZ=o,o=r;i=s}o.nextZ=null,t*=2}while(e>1);return n}function dc(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function d0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function mu(n,e,t,i,r,o,s,a){return(r-s)*(e-a)>=(n-s)*(o-a)&&(n-s)*(i-a)>=(t-s)*(e-a)&&(t-s)*(o-a)>=(r-s)*(i-a)}function _s(n,e,t,i,r,o,s,a){return!(n===s&&e===a)&&mu(n,e,t,i,r,o,s,a)}function p0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!m0(n,e)&&(vs(n,e)&&vs(e,n)&&x0(n,e)&&(Rt(n.prev,n,e.prev)||Rt(n,e.prev,e))||ro(n,e)&&Rt(n.prev,n,n.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ro(n,e){return n.x===e.x&&n.y===e.y}function xu(n,e,t,i){let r=Ha(Rt(n,e,t)),o=Ha(Rt(n,e,i)),s=Ha(Rt(t,i,n)),a=Ha(Rt(t,i,e));return!!(r!==o&&s!==a||r===0&&ka(n,t,e)||o===0&&ka(n,i,e)||s===0&&ka(t,n,i)||a===0&&ka(t,e,i))}function ka(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ha(n){return n>0?1:n<0?-1:0}function m0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&xu(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function vs(n,e){return Rt(n.prev,n,n.next)<0?Rt(n,e,n.next)>=0&&Rt(n,n.prev,e)>=0:Rt(n,e,n.prev)<0||Rt(n,n.next,e)<0}function x0(n,e){let t=n,i=!1,r=(n.x+e.x)/2,o=(n.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&r<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function gu(n,e){let t=pc(n.i,n.x,n.y),i=pc(e.i,e.x,e.y),r=n.next,o=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,o.next=i,i.prev=o,i}function du(n,e,t,i){let r=pc(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ss(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function pc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function g0(n,e,t,i){let r=0;for(let o=e,s=t-i;o<t;o+=i)r+=(n[s]-n[o])*(n[o+1]+n[s+1]),s=o;return r}var Wa=class{static triangulate(e,t,i=2){return mc(e,t,i)}};var pr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,o=0;o<t;r=o++)i+=e[r].x*e[o].y-e[o].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],o=[];_u(e),Mu(i,e);let s=e.length;t.forEach(_u);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,Mu(i,t[l]);let a=Wa.triangulate(i,r);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}};function _u(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Mu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var oo=class n extends je{constructor(e=new Mn([new te(.5,.5),new te(-.5,.5),new te(-.5,-.5),new te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];s(c)}this.setAttribute("position",new ct(r,3)),this.setAttribute("uv",new ct(o,2)),this.computeVertexNormals();function s(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:_0,T,y=!1,L,A,p,_;if(g){T=g.getSpacedPoints(f),y=!0,h=!1;let ae=g.isCatmullRomCurve3?g.closed:!1;L=g.computeFrenetFrames(f,ae),A=new R,p=new R,_=new R}h||(x=0,d=0,m=0,M=0);let w=a.extractPoints(c),b=w.shape,U=w.holes;!pr.isClockWise(b)&&(b=b.reverse());for(let ae=0,de=U.length;ae<de;ae++){let le=U[ae];pr.isClockWise(le)&&(U[ae]=le.reverse())}function D(ae){let le=10000000000000001e-36,be=ae[0];for(let pe=1;pe<=ae.length;pe++){let Oe=pe%ae.length,Le=ae[Oe],Je=Le.x-be.x,nt=Le.y-be.y,ht=Je*Je+nt*nt,N=Math.max(Math.abs(Le.x),Math.abs(Le.y),Math.abs(be.x),Math.abs(be.y)),Ae=le*N*N;if(ht<=Ae){ae.splice(Oe,1),pe--;continue}be=Le}}D(b),U.forEach(D);let F=U.length,B=b;for(let ae=0;ae<F;ae++){let de=U[ae];b=b.concat(de)}function q(ae,de,le){return de||ot("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(de,le)}let z=b.length;function Y(ae,de,le){let be,pe,Oe,Le=ae.x-de.x,Je=ae.y-de.y,nt=le.x-ae.x,ht=le.y-ae.y,N=Le*Le+Je*Je,Ae=Le*ht-Je*nt;if(Math.abs(Ae)>Number.EPSILON){let ne=Math.sqrt(N),He=Math.sqrt(nt*nt+ht*ht),ie=de.x-Je/ne,Mt=de.y+Le/ne,Fe=le.x-ht/He,Ye=le.y+nt/He,C=((Fe-ie)*ht-(Ye-Mt)*nt)/(Le*ht-Je*nt);be=ie+Le*C-ae.x,pe=Mt+Je*C-ae.y;let S=be*be+pe*pe;if(S<=2)return new te(be,pe);Oe=Math.sqrt(S/2)}else{let ne=!1;Le>Number.EPSILON?nt>Number.EPSILON&&(ne=!0):Le<-Number.EPSILON?nt<-Number.EPSILON&&(ne=!0):Math.sign(Je)===Math.sign(ht)&&(ne=!0),ne?(be=-Je,pe=Le,Oe=Math.sqrt(N)):(be=Le,pe=Je,Oe=Math.sqrt(N/2))}return new te(be/Oe,pe/Oe)}let X=[];for(let ae=0,de=B.length,le=de-1,be=ae+1;ae<de;ae++,le++,be++)le===de&&(le=0),be===de&&(be=0),X[ae]=Y(B[ae],B[le],B[be]);let H=[],j,K=X.concat();for(let ae=0,de=F;ae<de;ae++){let le=U[ae];j=[];for(let be=0,pe=le.length,Oe=pe-1,Le=be+1;be<pe;be++,Oe++,Le++)Oe===pe&&(Oe=0),Le===pe&&(Le=0),j[be]=Y(le[be],le[Oe],le[Le]);H.push(j),K=K.concat(j)}let ue;if(x===0)ue=pr.triangulateShape(B,U);else{let ae=[],de=[];for(let le=0;le<x;le++){let be=le/x,pe=d*Math.cos(be*Math.PI/2),Oe=m*Math.sin(be*Math.PI/2)+M;for(let Le=0,Je=B.length;Le<Je;Le++){let nt=q(B[Le],X[Le],Oe);Ge(nt.x,nt.y,-pe),be===0&&ae.push(nt)}for(let Le=0,Je=F;Le<Je;Le++){let nt=U[Le];j=H[Le];let ht=[];for(let N=0,Ae=nt.length;N<Ae;N++){let ne=q(nt[N],j[N],Oe);Ge(ne.x,ne.y,-pe),be===0&&ht.push(ne)}be===0&&de.push(ht)}}ue=pr.triangulateShape(ae,de)}let we=ue.length,Ve=m+M;for(let ae=0;ae<z;ae++){let de=h?q(b[ae],K[ae],Ve):b[ae];y?(p.copy(L.normals[0]).multiplyScalar(de.x),A.copy(L.binormals[0]).multiplyScalar(de.y),_.copy(T[0]).add(p).add(A),Ge(_.x,_.y,_.z)):Ge(de.x,de.y,0)}for(let ae=1;ae<=f;ae++)for(let de=0;de<z;de++){let le=h?q(b[de],K[de],Ve):b[de];y?(p.copy(L.normals[ae]).multiplyScalar(le.x),A.copy(L.binormals[ae]).multiplyScalar(le.y),_.copy(T[ae]).add(p).add(A),Ge(_.x,_.y,_.z)):Ge(le.x,le.y,u/f*ae)}for(let ae=x-1;ae>=0;ae--){let de=ae/x,le=d*Math.cos(de*Math.PI/2),be=m*Math.sin(de*Math.PI/2)+M;for(let pe=0,Oe=B.length;pe<Oe;pe++){let Le=q(B[pe],X[pe],be);Ge(Le.x,Le.y,u+le)}for(let pe=0,Oe=U.length;pe<Oe;pe++){let Le=U[pe];j=H[pe];for(let Je=0,nt=Le.length;Je<nt;Je++){let ht=q(Le[Je],j[Je],be);y?Ge(ht.x,ht.y+T[f-1].y,T[f-1].x+le):Ge(ht.x,ht.y,u+le)}}}qe(),pt();function qe(){let ae=r.length/3;if(h){let de=0,le=z*de;for(let be=0;be<we;be++){let pe=ue[be];it(pe[2]+le,pe[1]+le,pe[0]+le)}de=f+x*2,le=z*de;for(let be=0;be<we;be++){let pe=ue[be];it(pe[0]+le,pe[1]+le,pe[2]+le)}}else{for(let de=0;de<we;de++){let le=ue[de];it(le[2],le[1],le[0])}for(let de=0;de<we;de++){let le=ue[de];it(le[0]+z*f,le[1]+z*f,le[2]+z*f)}}i.addGroup(ae,r.length/3-ae,0)}function pt(){let ae=r.length/3,de=0;Me(B,de),de+=B.length;for(let le=0,be=U.length;le<be;le++){let pe=U[le];Me(pe,de),de+=pe.length}i.addGroup(ae,r.length/3-ae,1)}function Me(ae,de){let le=ae.length;for(;--le>=0;){let be=le,pe=le-1;pe<0&&(pe=ae.length-1);for(let Oe=0,Le=f+x*2;Oe<Le;Oe++){let Je=z*Oe,nt=z*(Oe+1),ht=de+be+Je,N=de+pe+Je,Ae=de+pe+nt,ne=de+be+nt;et(ht,N,Ae,ne)}}}function Ge(ae,de,le){l.push(ae),l.push(de),l.push(le)}function it(ae,de,le){ut(ae),ut(de),ut(le);let be=r.length/3,pe=v.generateTopUV(i,r,be-3,be-2,be-1);Tt(pe[0]),Tt(pe[1]),Tt(pe[2])}function et(ae,de,le,be){ut(ae),ut(de),ut(be),ut(de),ut(le),ut(be);let pe=r.length/3,Oe=v.generateSideWallUV(i,r,pe-6,pe-3,pe-2,pe-1);Tt(Oe[0]),Tt(Oe[1]),Tt(Oe[3]),Tt(Oe[1]),Tt(Oe[2]),Tt(Oe[3])}function ut(ae){r.push(l[ae*3+0]),r.push(l[ae*3+1]),r.push(l[ae*3+2])}function Tt(ae){o.push(ae.x),o.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return M0(t,i,e)}static fromJSON(e,t){let i=[];for(let o=0,s=e.shapes.length;o<s;o++){let a=t[e.shapes[o]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Nn[r.type]().fromJSON(r)),new n(i,e.options)}},_0={generateTopUV:function(n,e,t,i,r){let o=e[t*3],s=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],f=e[r*3+1];return[new te(o,s),new te(a,l),new te(c,f)]},generateSideWallUV:function(n,e,t,i,r,o){let s=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],f=e[i*3+1],u=e[i*3+2],h=e[r*3],d=e[r*3+1],m=e[r*3+2],M=e[o*3],x=e[o*3+1],g=e[o*3+2];return Math.abs(a-f)<Math.abs(s-c)?[new te(s,1-l),new te(c,1-u),new te(h,1-m),new te(M,1-g)]:[new te(a,1-l),new te(f,1-u),new te(d,1-m),new te(x,1-g)]}};function M0(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let o=n[i];t.shapes.push(o.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Xa=class n extends Oa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Ut=class n extends je{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let o=e/2,s=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,f=l+1,u=e/a,h=t/l,d=[],m=[],M=[],x=[];for(let g=0;g<f;g++){let v=g*h-s;for(let T=0;T<c;T++){let y=T*u-o;m.push(y,-v,0),M.push(0,0,1),x.push(T/a),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let T=v+c*g,y=v+c*(g+1),L=v+1+c*(g+1),A=v+1+c*g;d.push(T,y,A),d.push(y,L,A)}this.setIndex(d),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(M,3)),this.setAttribute("uv",new ct(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var On=class n extends je{constructor(e=1,t=32,i=16,r=0,o=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:o,thetaStart:s,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+a,Math.PI),c=0,f=[],u=new R,h=new R,d=[],m=[],M=[],x=[];for(let g=0;g<=i;g++){let v=[],T=g/i,y=s+T*a,L=e*Math.cos(y),A=Math.sqrt(e*e-L*L),p=0;g===0&&s===0?p=.5/t:g===i&&l===Math.PI&&(p=-.5/t);for(let _=0;_<=t;_++){let w=_/t,b=r+w*o;u.x=-A*Math.cos(b),u.y=L,u.z=A*Math.sin(b),m.push(u.x,u.y,u.z),h.copy(u).normalize(),M.push(h.x,h.y,h.z),x.push(w+p,1-T),v.push(c++)}f.push(v)}for(let g=0;g<i;g++)for(let v=0;v<t;v++){let T=f[g][v+1],y=f[g][v],L=f[g+1][v],A=f[g+1][v+1];(g!==0||s>0)&&d.push(T,y,A),(g!==i-1||l<Math.PI)&&d.push(y,L,A)}this.setIndex(d),this.setAttribute("position",new ct(m,3)),this.setAttribute("normal",new ct(M,3)),this.setAttribute("uv",new ct(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qa=class n extends je{constructor(e=1,t=.4,i=12,r=48,o=Math.PI*2,s=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:o,thetaStart:s,thetaLength:a},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],f=[],u=[],h=new R,d=new R,m=new R;for(let M=0;M<=i;M++){let x=s+M/i*a;for(let g=0;g<=r;g++){let v=g/r*o;d.x=(e+t*Math.cos(x))*Math.cos(v),d.y=(e+t*Math.cos(x))*Math.sin(v),d.z=t*Math.sin(x),c.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),m.subVectors(d,h).normalize(),f.push(m.x,m.y,m.z),u.push(g/r),u.push(M/i)}}for(let M=1;M<=i;M++)for(let x=1;x<=r;x++){let g=(r+1)*M+x-1,v=(r+1)*(M-1)+x-1,T=(r+1)*(M-1)+x,y=(r+1)*M+x;l.push(g,v,y),l.push(v,T,y)}this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var so=class n extends je{constructor(e=new io(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,i=1,r=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:o};let s=e.computeFrenetFrames(t,o);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let a=new R,l=new R,c=new te,f=new R,u=[],h=[],d=[],m=[];M(),this.setIndex(m),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(d,2));function M(){for(let T=0;T<t;T++)x(T);x(o===!1?t:0),v(),g()}function x(T){f=e.getPointAt(T/t,f);let y=s.normals[T],L=s.binormals[T];for(let A=0;A<=r;A++){let p=A/r*Math.PI*2,_=Math.sin(p),w=-Math.cos(p);l.x=w*y.x+_*L.x,l.y=w*y.y+_*L.y,l.z=w*y.z+_*L.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=f.x+i*l.x,a.y=f.y+i*l.y,a.z=f.z+i*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let T=1;T<=t;T++)for(let y=1;y<=r;y++){let L=(r+1)*(T-1)+(y-1),A=(r+1)*T+(y-1),p=(r+1)*T+y,_=(r+1)*(T-1)+y;m.push(L,A,_),m.push(A,p,_)}}function v(){for(let T=0;T<=t;T++)for(let y=0;y<=r;y++)c.x=T/t,c.y=y/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Nn[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function vn(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(vu(r))r.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(vu(r[0])){let o=[];for(let s=0,a=r.length;s<a;s++)o[s]=r[s].clone();e[t][i]=o}else e[t][i]=r.slice();else e[t][i]=r}}return e}function ei(n){let e={};for(let t=0;t<n.length;t++){let i=vn(n[t]);for(let r in i)e[r]=i[r]}return e}function vu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Su(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ya(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var yu={clone:vn,merge:ei};var Eu=`
void main(){
gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
}
`;var Au=`
void main(){
gl_FragColor=vec4(1.0,0.0,0.0,1.0);
}
`;var qt=class extends Ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Eu,this.fragmentShader=Au,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vn(e.uniforms),this.uniformsGroups=Su(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new De().setHex(r.value);break;case"v2":this.uniforms[i].value=new te().fromArray(r.value);break;case"v3":this.uniforms[i].value=new R().fromArray(r.value);break;case"v4":this.uniforms[i].value=new dt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ne().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ze().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}};var Za=class extends qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ys=class extends Ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cs,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ka=class extends Ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}};var Ja=class extends Ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var Bn=class extends Ft{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Es=class extends Bn{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}};var xc=new ze,Tu=new R,bu=new R,ao=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=kt,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Tu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tu),bu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){xc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(xc,e.coordinateSystem,e.reversedDepth);let o=this._frameExtents,s=r?r.z/o.x:1,a=r?r.w/o.y:1,l=r?r.x/o.x:0,c=r?r.y/o.y:0;e.coordinateSystem===hn||e.reversedDepth?t.set(.5*s,0,0,.5*s+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(xc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var $a=new R,Qa=new Xt,nn=new R,lo=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=Wt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($a,Qa,nn),nn.x===1&&nn.y===1&&nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,Qa,nn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose($a,Qa,nn),nn.x===1&&nn.y===1&&nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,Qa,nn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}};var Gn=new R,wu=new te,Ru=new te,hi=class extends lo{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Nl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Nl*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z)}getViewSize(e,t){return this.getViewBounds(e,wu,Ru),t.subVectors(Ru,wu)}setViewOffset(e,t,i,r,o,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sa*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,o=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;o+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ja=class extends ao{constructor(){super(new hi(90,1,.5,500)),this.isPointLightShadow=!0}};var As=class extends Bn{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new ja}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}};var co=class extends lo{constructor(e=-1,t=1,i=1,r=-1,o=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=o,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,o,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=i-e,s=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,s=o+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(o,s,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var el=class extends ao{constructor(){super(new co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}};var fo=class extends Bn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new el}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ts=class extends je{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var uo=-90,ho=1,zn=class extends Ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new hi(uo,ho,e,t);r.layers=this.layers,this.add(r);let o=new hi(uo,ho,e,t);o.layers=this.layers,this.add(o);let s=new hi(uo,ho,e,t);s.layers=this.layers,this.add(s);let a=new hi(uo,ho,e,t);a.layers=this.layers,this.add(a);let l=new hi(uo,ho,e,t);l.layers=this.layers,this.add(l);let c=new hi(uo,ho,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,o,s,a,l]=t;for(let c of t)this.remove(c);if(e===Wt)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===hn)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,s,a,l,c,f]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,h,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}};function gc(n,e,t,i){let r=v0(i);switch(t){case ea:return n*e;case Ar:return n*e/r.components*r.byteLength;case Tr:return n*e/r.components*r.byteLength;case gi:return n*e*2/r.components*r.byteLength;case br:return n*e*2/r.components*r.byteLength;case ta:return n*e*3/r.components*r.byteLength;case mi:return n*e*4/r.components*r.byteLength;case wr:return n*e*4/r.components*r.byteLength;case Rr:case Cr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Pr:case Lr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fo:case No:return Math.max(n,16)*Math.max(e,8)/4;case Do:case Io:return Math.max(n,8)*Math.max(e,8)/2;case Oo:case Bo:case zo:case Vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Go:case Qn:case ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Xo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case qo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Zo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case $o:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case jo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case es:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ts:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case is:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ns:case rs:case os:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ss:case as:return Math.ceil(n/4)*Math.ceil(e/4)*8;case jn:case ls:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function v0(n){switch(n){case kt:case Js:return{byteLength:1,components:1};case fn:case $s:case Ht:return{byteLength:2,components:1};case yr:case Er:return{byteLength:2,components:4};case $t:case Sr:case Pt:return{byteLength:4,components:1};case Qs:case js:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Cu(){let n=null,e=!1,t=null,i=null;function r(o,s){i=n.requestAnimationFrame(r),t(o,s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function Pu(n){let e=new WeakMap;function t(l,c){let f=l.array,u=l.usage,h=f.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,f,u),l.onUploadCallback();let m;if(f instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)m=n.HALF_FLOAT;else if(f instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=n.SHORT;else if(f instanceof Uint32Array)m=n.UNSIGNED_INT;else if(f instanceof Int32Array)m=n.INT;else if(f instanceof Int8Array)m=n.BYTE;else if(f instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,f){let u=c.array,h=c.updateRanges;if(n.bindBuffer(f,l),h.length===0)n.bufferSubData(f,0,u);else{h.sort(r);let d=0;for(let m=1;m<h.length;m++){let M=h[d],x=h[m];x.start<=M.start+M.count+1?M.count=Math.max(M.count,x.start+x.count-M.start):(++d,h[d]=x)}h.length=d+1;for(let m=0,M=h.length;m<M;m++){let x=h[m];n.bufferSubData(f,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,c),f.version=l.version}}return{get:o,remove:s,update:a}}var tl=class{};var Lu="";var Uu="";var Du=`
#ifdef USE_ALPHAMAP
diffuseColor.a*=texture2D(alphaMap,vAlphaMapUv).g;
#endif
`;var Fu=`
#ifdef USE_ALPHAMAP
uniform sampler2D alphaMap;
#endif
`;var Iu=`
#ifdef USE_ALPHATEST
#ifdef ALPHA_TO_COVERAGE
diffuseColor.a=smoothstep(alphaTest,alphaTest+fwidth(diffuseColor.a),diffuseColor.a);
if(diffuseColor.a==0.0)discard;
#else
if(diffuseColor.a<alphaTest)discard;
#endif
#endif
`;var Nu=`
#ifdef USE_ALPHATEST
uniform float alphaTest;
#endif
`;var Ou=`
#ifdef USE_AOMAP
float ambientOcclusion=(texture2D(aoMap,vAoMapUv).r-1.0)*aoMapIntensity+1.0;
#if defined( STANDARD )
reflectedLight.indirectDiffuse*=computeMultiBounceOcclusion(ambientOcclusion,material.diffuseContribution);
#else
reflectedLight.indirectDiffuse*=ambientOcclusion;
#endif
#if defined( USE_CLEARCOAT )
clearcoatSpecularIndirect*=computeSpecularOcclusion(saturate(dot(geometryClearcoatNormal,geometryViewDir)),ambientOcclusion,material.clearcoatRoughness);
#endif
#if defined( USE_SHEEN )
sheenSpecularIndirect*=ambientOcclusion;
#endif
#if defined( STANDARD )
float dotNV=saturate(dot(geometryNormal,geometryViewDir));
float specularOcclusion=computeSpecularOcclusion(dotNV,ambientOcclusion,material.roughness);
reflectedLight.indirectSpecular*=computeMultiBounceOcclusion(specularOcclusion,material.specularColorBlended);
#endif
#endif
`;var Bu=`
#ifdef USE_AOMAP
uniform sampler2D aoMap;
uniform float aoMapIntensity;
#endif
`;var Gu=`
#ifdef USE_BATCHING
#if ! defined( GL_ANGLE_multi_draw )
#define gl_DrawID _gl_DrawID
uniform int _gl_DrawID;
#endif
uniform highp sampler2D batchingTexture;
uniform highp usampler2D batchingIdTexture;
mat4 getBatchingMatrix(const in float i){
int size=textureSize(batchingTexture,0).x;
int j=int(i)*4;
int x=j % size;
int y=j/size;
vec4 v1=texelFetch(batchingTexture,ivec2(x,y),0);
vec4 v2=texelFetch(batchingTexture,ivec2(x+1,y),0);
vec4 v3=texelFetch(batchingTexture,ivec2(x+2,y),0);
vec4 v4=texelFetch(batchingTexture,ivec2(x+3,y),0);
return mat4(v1,v2,v3,v4);
}
float getIndirectIndex(const in int i){
int size=textureSize(batchingIdTexture,0).x;
int x=i % size;
int y=i/size;
return float(texelFetch(batchingIdTexture,ivec2(x,y),0).r);
}
#endif
#ifdef USE_BATCHING_COLOR
uniform sampler2D batchingColorTexture;
vec4 getBatchingColor(const in float i){
int size=textureSize(batchingColorTexture,0).x;
int j=int(i);
int x=j % size;
int y=j/size;
return texelFetch(batchingColorTexture,ivec2(x,y),0);
}
#endif
`;var zu=`
#ifdef USE_BATCHING
mat4 batchingMatrix=getBatchingMatrix(getIndirectIndex(gl_DrawID));
#endif
`;var Vu=`
vec3 transformed=vec3(position);
#ifdef USE_ALPHAHASH
vPosition=vec3(position);
#endif
`;var ku=`
vec3 objectNormal=vec3(normal);
#ifdef USE_TANGENT
vec3 objectTangent=vec3(tangent.xyz);
#endif
`;var Hu=`
float G_BlinnPhong_Implicit(){
return 0.25;
}
float D_BlinnPhong(const in float shininess,const in float dotNH){
return RECIPROCAL_PI*(shininess*0.5+1.0)*pow(dotNH,shininess);
}
vec3 BRDF_BlinnPhong(const in vec3 lightDir,const in vec3 viewDir,const in vec3 normal,const in vec3 specularColor,const in float shininess){
vec3 halfDir=normalize(lightDir+viewDir);
float dotNH=saturate(dot(normal,halfDir));
float dotVH=saturate(dot(viewDir,halfDir));
vec3 F=F_Schlick(specularColor,1.0,dotVH);
float G=G_BlinnPhong_Implicit();
float D=D_BlinnPhong(shininess,dotNH);
return F*(G*D);
}
`;var Wu="";var Xu="";var qu="";var Yu="";var Zu="";var Ku="";var Ju=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
diffuseColor*=vColor;
#endif
`;var $u=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
varying vec4 vColor;
#endif
`;var Qu=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
varying vec4 vColor;
#endif
`;var ju=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
vColor=vec4(1.0);
#endif
#ifdef USE_COLOR_ALPHA
vColor*=color;
#elif defined( USE_COLOR )
vColor.rgb*=color;
#endif
#ifdef USE_INSTANCING_COLOR
vColor.rgb*=instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
vColor*=getBatchingColor(getIndirectIndex(gl_DrawID));
#endif
`;var eh=`
#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2(const in float x){return x*x;}
vec3 pow2(const in vec3 x){return x*x;}
float pow3(const in float x){return x*x*x;}
float pow4(const in float x){float x2=x*x;return x2*x2;}
float max3(const in vec3 v){return max(max(v.x,v.y),v.z);}
float average(const in vec3 v){return dot(v,vec3(0.3333333));}
highp float rand(const in vec2 uv){
const highp float a=12.9898,b=78.233,c=43758.5453;
highp float dt=dot(uv.xy,vec2(a,b)),sn=mod(dt,PI);
return fract(sin(sn)*c);
}
#ifdef HIGH_PRECISION
float precisionSafeLength(vec3 v){return length(v);}
#else
float precisionSafeLength(vec3 v){
float maxComponent=max3(abs(v));
return length(v/maxComponent)*maxComponent;
}
#endif
struct IncidentLight{
vec3 color;
vec3 direction;
bool visible;
};
struct ReflectedLight{
vec3 directDiffuse;
vec3 directSpecular;
vec3 indirectDiffuse;
vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
varying vec3 vPosition;
#endif
vec3 transformDirection(in vec3 dir,in mat4 matrix){
return normalize((matrix*vec4(dir,0.0)).xyz);
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix(in vec3 normal,in mat4 viewMatrix){
return normalize((vec4(normal,0.0)*viewMatrix).xyz);
}
vec3 transformDirectionByInverseViewMatrix(in vec3 dir,in mat4 viewMatrix){
return normalize((vec4(dir,0.0)*viewMatrix).xyz);
}
bool isPerspectiveMatrix(mat4 m){
return m[ 2 ][ 3 ]==-1.0;
}
vec2 equirectUv(in vec3 dir){
float u=atan(dir.z,dir.x)*RECIPROCAL_PI2+0.5;
float v=asin(clamp(dir.y,-1.0,1.0))*RECIPROCAL_PI+0.5;
return vec2(u,v);
}
vec3 BRDF_Lambert(const in vec3 diffuseColor){
return RECIPROCAL_PI*diffuseColor;
}
vec3 F_Schlick(const in vec3 f0,const in float f90,const in float dotVH){
float fresnel=exp2((-5.55473*dotVH-6.98316)*dotVH);
return f0*(1.0-fresnel)+(f90*fresnel);
}
float F_Schlick(const in float f0,const in float f90,const in float dotVH){
float fresnel=exp2((-5.55473*dotVH-6.98316)*dotVH);
return f0*(1.0-fresnel)+(f90*fresnel);
}
`;var th=`
vec3 transformedNormal=objectNormal;
#ifdef USE_TANGENT
vec3 transformedTangent=objectTangent;
#endif
#ifdef USE_BATCHING
mat3 bm=mat3(batchingMatrix);
transformedNormal/=vec3(dot(bm[ 0 ],bm[ 0 ]),dot(bm[ 1 ],bm[ 1 ]),dot(bm[ 2 ],bm[ 2 ]));
transformedNormal=bm*transformedNormal;
#ifdef USE_TANGENT
transformedTangent=bm*transformedTangent;
#endif
#endif
#ifdef USE_INSTANCING
mat3 im=mat3(instanceMatrix);
transformedNormal/=vec3(dot(im[ 0 ],im[ 0 ]),dot(im[ 1 ],im[ 1 ]),dot(im[ 2 ],im[ 2 ]));
transformedNormal=im*transformedNormal;
#ifdef USE_TANGENT
transformedTangent=im*transformedTangent;
#endif
#endif
transformedNormal=normalMatrix*transformedNormal;
#ifdef FLIP_SIDED
transformedNormal=-transformedNormal;
#endif
#ifdef USE_TANGENT
transformedTangent=(modelViewMatrix*vec4(transformedTangent,0.0)).xyz;
#endif
`;var ih="";var nh="";var rh=`
#ifdef USE_EMISSIVEMAP
vec4 emissiveColor=texture2D(emissiveMap,vEmissiveMapUv);
#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
emissiveColor=sRGBTransferEOTF(emissiveColor);
#endif
totalEmissiveRadiance*=emissiveColor.rgb;
#endif
`;var oh=`
#ifdef USE_EMISSIVEMAP
uniform sampler2D emissiveMap;
#endif
`;var sh=`
gl_FragColor=linearToOutputTexel(gl_FragColor);
`;var ah=`
vec4 LinearTransferOETF(in vec4 value){
return value;
}
vec4 sRGBTransferEOTF(in vec4 value){
return vec4(mix(pow(value.rgb*0.9478672986+vec3(0.0521327014),vec3(2.4)),value.rgb*0.0773993808,vec3(lessThanEqual(value.rgb,vec3(0.04045)))),value.a);
}
vec4 sRGBTransferOETF(in vec4 value){
return vec4(mix(pow(value.rgb,vec3(0.41666))*1.055-vec3(0.055),value.rgb*12.92,vec3(lessThanEqual(value.rgb,vec3(0.0031308)))),value.a);
}
`;var lh=`
#ifdef USE_ENVMAP
#ifdef ENV_WORLDPOS
vec3 cameraToFrag;
if(isOrthographic){
cameraToFrag=normalize(vec3(-viewMatrix[ 0 ][ 2 ],-viewMatrix[ 1 ][ 2 ],-viewMatrix[ 2 ][ 2 ]));
}else{
cameraToFrag=normalize(vWorldPosition-cameraPosition);
}
vec3 worldNormal=transformNormalByInverseViewMatrix(normal,viewMatrix);
#ifdef ENVMAP_MODE_REFLECTION
vec3 reflectVec=reflect(cameraToFrag,worldNormal);
#else
vec3 reflectVec=refract(cameraToFrag,worldNormal,refractionRatio);
#endif
#else
vec3 reflectVec=vReflect;
#endif
#ifdef ENVMAP_TYPE_CUBE
vec4 envColor=textureCube(envMap,envMapRotation*reflectVec);
#ifdef ENVMAP_BLENDING_MULTIPLY
outgoingLight=mix(outgoingLight,outgoingLight*envColor.xyz,specularStrength*reflectivity);
#elif defined( ENVMAP_BLENDING_MIX )
outgoingLight=mix(outgoingLight,envColor.xyz,specularStrength*reflectivity);
#elif defined( ENVMAP_BLENDING_ADD )
outgoingLight+=envColor.xyz*specularStrength*reflectivity;
#endif
#endif
#endif
`;var ch=`
#ifdef USE_ENVMAP
uniform float envMapIntensity;
uniform mat3 envMapRotation;
uniform samplerCube envMap;
#ifdef ENVMAP_TYPE_PMREM
float roughnessToMip(const in float roughness){
float r=clamp(roughness,0.0,1.0);
return ENVMAP_MAX_LOD*r*(2.0-r);
}
#endif
#endif
`;var fh=`
#ifdef USE_ENVMAP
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
#endif
`;var uh=`
#ifdef USE_ENVMAP
#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
#define ENV_WORLDPOS
#endif
#ifdef ENV_WORLDPOS
varying vec3 vWorldPosition;
#else
varying vec3 vReflect;
uniform float refractionRatio;
#endif
#endif
`;var hh=`
#ifdef USE_ENVMAP
#ifdef ENV_WORLDPOS
vWorldPosition=worldPosition.xyz;
#else
vec3 cameraToVertex;
if(isOrthographic){
cameraToVertex=normalize(vec3(-viewMatrix[ 0 ][ 2 ],-viewMatrix[ 1 ][ 2 ],-viewMatrix[ 2 ][ 2 ]));
}else{
cameraToVertex=normalize(worldPosition.xyz-cameraPosition);
}
vec3 worldNormal=transformNormalByInverseViewMatrix(transformedNormal,viewMatrix);
#ifdef ENVMAP_MODE_REFLECTION
vReflect=reflect(cameraToVertex,worldNormal);
#else
vReflect=refract(cameraToVertex,worldNormal,refractionRatio);
#endif
#endif
#endif
`;var dh=`
#ifdef USE_FOG
vFogDepth=-mvPosition.z;
#endif
`;var ph=`
#ifdef USE_FOG
varying float vFogDepth;
#endif
`;var mh=`
#ifdef USE_FOG
#ifdef FOG_EXP2
float fogFactor=1.0-exp(-fogDensity*fogDensity*vFogDepth*vFogDepth);
#else
float fogFactor=smoothstep(fogNear,fogFar,vFogDepth);
#endif
gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,fogFactor);
#endif
`;var xh=`
#ifdef USE_FOG
uniform vec3 fogColor;
varying float vFogDepth;
#ifdef FOG_EXP2
uniform float fogDensity;
#else
uniform float fogNear;
uniform float fogFar;
#endif
#endif
`;var gh=`
#ifdef USE_GRADIENTMAP
uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance(vec3 normal,vec3 lightDirection){
float dotNL=dot(normal,lightDirection);
vec2 coord=vec2(dotNL*0.5+0.5,0.0);
#ifdef USE_GRADIENTMAP
return vec3(textureLod(gradientMap,coord,0.0).r);
#else
vec2 fw=fwidth(coord)*0.5;
return mix(vec3(0.7),vec3(1.0),smoothstep(0.7-fw.x,0.7+fw.x,coord.x));
#endif
}
`;var _h=`
#ifdef USE_LIGHTMAP
uniform sampler2D lightMap;
uniform float lightMapIntensity;
#endif
`;var Mh="";var vh="";var Sh=`
uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance(const in vec3 ambientLightColor){
vec3 irradiance=ambientLightColor;
return irradiance;
}
float getDistanceAttenuation(const in float lightDistance,const in float cutoffDistance,const in float decayExponent){
float distanceFalloff=1.0/max(pow(lightDistance,decayExponent),0.01);
if(cutoffDistance>0.0){
distanceFalloff*=pow2(saturate(1.0-pow4(lightDistance/cutoffDistance)));
}
return distanceFalloff;
}
float getSpotAttenuation(const in float coneCosine,const in float penumbraCosine,const in float angleCosine){
return smoothstep(coneCosine,penumbraCosine,angleCosine);
}
#if NUM_SUN_LIGHTS > 0
struct SunLight{
vec3 direction;
vec3 color;
};
uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
void getSunLightInfo(const in SunLight sunLight,out IncidentLight light){
light.color=sunLight.color;
light.direction=sunLight.direction;
light.visible=true;
}
#endif
#if NUM_DIR_LIGHTS > 0
struct DirectionalLight{
vec3 direction;
vec3 color;
};
uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
void getDirectionalLightInfo(const in DirectionalLight directionalLight,out IncidentLight light){
light.color=directionalLight.color;
light.direction=directionalLight.direction;
light.visible=true;
}
#endif
#if NUM_POINT_LIGHTS > 0
struct PointLight{
vec3 position;
vec3 color;
float distance;
float decay;
};
uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
void getPointLightInfo(const in PointLight pointLight,const in vec3 geometryPosition,out IncidentLight light){
vec3 lVector=pointLight.position-geometryPosition;
light.direction=normalize(lVector);
float lightDistance=length(lVector);
light.color=pointLight.color;
light.color*=getDistanceAttenuation(lightDistance,pointLight.distance,pointLight.decay);
light.visible=(light.color !=vec3(0.0));
}
#endif
#if NUM_SPOT_LIGHTS > 0
struct SpotLight{
vec3 position;
vec3 direction;
vec3 color;
float distance;
float decay;
float coneCos;
float penumbraCos;
};
uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
void getSpotLightInfo(const in SpotLight spotLight,const in vec3 geometryPosition,out IncidentLight light){
vec3 lVector=spotLight.position-geometryPosition;
light.direction=normalize(lVector);
float angleCos=dot(light.direction,spotLight.direction);
float spotAttenuation=getSpotAttenuation(spotLight.coneCos,spotLight.penumbraCos,angleCos);
if(spotAttenuation>0.0){
float lightDistance=length(lVector);
light.color=spotLight.color*spotAttenuation;
light.color*=getDistanceAttenuation(lightDistance,spotLight.distance,spotLight.decay);
light.visible=(light.color !=vec3(0.0));
}else{
light.color=vec3(0.0);
light.visible=false;
}
}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
struct RectAreaLight{
vec3 color;
vec3 position;
vec3 halfWidth;
vec3 halfHeight;
};
uniform sampler2D ltc_1;
uniform sampler2D ltc_2;
uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
struct HemisphereLight{
vec3 direction;
vec3 skyColor;
vec3 groundColor;
};
uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
vec3 getHemisphereLightIrradiance(const in HemisphereLight hemiLight,const in vec3 normal){
float dotNL=dot(normal,hemiLight.direction);
float hemiDiffuseWeight=0.5*dotNL+0.5;
vec3 irradiance=mix(hemiLight.groundColor,hemiLight.skyColor,hemiDiffuseWeight);
return irradiance;
}
vec3 getHemisphereLightRadiance(const in HemisphereLight hemiLight,const in vec3 radianceVec,const in float roughness){
float alpha=pow2(roughness);
float t=2.0*alpha/(1.0+alpha);
float dotRL=dot(radianceVec,hemiLight.direction);
float pixelHalfWidth=0.5*length(vec2(dFdx(dotRL),dFdy(dotRL)));
float lobeWidth2=pow2(t)*(1.0-pow2(dotRL));
float upper=sqrt(pow2(dotRL+pixelHalfWidth)+lobeWidth2);
float lower=sqrt(pow2(dotRL-pixelHalfWidth)+lobeWidth2);
float hemiSpecularWeight=saturate(dotRL/max(upper+lower,2e-4)+0.5);
return mix(hemiLight.groundColor,hemiLight.skyColor,hemiSpecularWeight)*RECIPROCAL_PI;
}
#endif
vec3 getIndirectLightRadiance(const in vec3 lookupVec,const in vec3 lookupNormal,const in float roughness){
vec3 radiance=getAmbientLightIrradiance(ambientLightColor)*RECIPROCAL_PI;
#if ( NUM_HEMI_LIGHTS > 0 )
vec3 radianceVec=normalize(mix(lookupVec,lookupNormal,pow4(roughness)));
#pragma unroll_loop_start
for(int i=0;i<NUM_HEMI_LIGHTS;i++){
radiance+=getHemisphereLightRadiance(hemisphereLights[ i ],radianceVec,roughness);
}
#pragma unroll_loop_end
#endif
return radiance;
}
#include <lightprobes_pars_fragment>
`;var yh=`
#ifdef USE_ANISOTROPY
vec3 getAnisotropyBentNormal(const in vec3 viewDir,const in vec3 normal,const in float roughness,const in vec3 bitangent,const in float anisotropy){
vec3 bentNormal=cross(bitangent,viewDir);
bentNormal=normalize(cross(bentNormal,bitangent));
return normalize(mix(bentNormal,normal,pow2(pow2(1.0-anisotropy*(1.0-roughness)))));
}
#endif
#ifdef USE_ENVMAP
vec3 getIBLIrradiance(const in vec3 normal){
#ifdef ENVMAP_TYPE_PMREM
vec3 worldNormal=transformNormalByInverseViewMatrix(normal,viewMatrix);
vec4 envMapColor=textureLod(envMap,envMapRotation*worldNormal,ENVMAP_MAX_LOD);
return PI*envMapColor.rgb*envMapIntensity;
#else
return vec3(0.0);
#endif
}
vec3 getIBLRadiance(const in vec3 viewDir,const in vec3 normal,const in float roughness){
#ifdef ENVMAP_TYPE_PMREM
vec3 reflectVec=reflect(-viewDir,normal);
reflectVec=normalize(mix(reflectVec,normal,pow4(roughness)));
reflectVec=transformDirectionByInverseViewMatrix(reflectVec,viewMatrix);
vec4 envMapColor=textureLod(envMap,envMapRotation*reflectVec,roughnessToMip(roughness));
return envMapColor.rgb*envMapIntensity;
#else
return vec3(0.0);
#endif
}
#ifdef USE_RETROREFLECTION
vec3 getIBLRetroRadiance(const in vec3 viewDir,const in vec3 normal,const in float roughness){
#ifdef ENVMAP_TYPE_PMREM
vec3 retroVec=normalize(mix(viewDir,normal,pow4(roughness)));
retroVec=transformDirectionByInverseViewMatrix(retroVec,viewMatrix);
vec4 envMapColor=textureLod(envMap,envMapRotation*retroVec,roughnessToMip(roughness));
return envMapColor.rgb*envMapIntensity;
#else
return vec3(0.0);
#endif
}
#endif
#ifdef USE_ANISOTROPY
vec3 getIBLAnisotropyRadiance(const in vec3 viewDir,const in vec3 normal,const in float roughness,const in vec3 bitangent,const in float anisotropy){
#ifdef ENVMAP_TYPE_PMREM
return getIBLRadiance(viewDir,getAnisotropyBentNormal(viewDir,normal,roughness,bitangent,anisotropy),roughness);
#else
return vec3(0.0);
#endif
}
#ifdef USE_RETROREFLECTION
vec3 getIBLAnisotropyRetroRadiance(const in vec3 viewDir,const in vec3 normal,const in float roughness,const in vec3 bitangent,const in float anisotropy){
#ifdef ENVMAP_TYPE_PMREM
return getIBLRetroRadiance(viewDir,getAnisotropyBentNormal(viewDir,normal,roughness,bitangent,anisotropy),roughness);
#else
return vec3(0.0);
#endif
}
#endif
#endif
#endif
`;var Eh="";var Ah="";var Th="";var bh="";var wh=`
PhysicalMaterial material;
material.diffuseColor=diffuseColor.rgb;
material.diffuseContribution=diffuseColor.rgb*(1.0-metalnessFactor);
material.metalness=metalnessFactor;
vec3 dxy=max(abs(dFdx(nonPerturbedNormal)),abs(dFdy(nonPerturbedNormal)));
float geometryRoughness=max(max(dxy.x,dxy.y),dxy.z);
material.roughness=max(roughnessFactor,0.045);
material.roughness+=geometryRoughness;
material.roughness=min(material.roughness,1.0);
#ifdef USE_DIFFUSE_ROUGHNESS
float diffuseRoughnessFactor=diffuseRoughness;
#ifdef USE_DIFFUSE_ROUGHNESSMAP
diffuseRoughnessFactor*=texture2D(diffuseRoughnessMap,vDiffuseRoughnessMapUv).r;
#endif
material.diffuseRoughness=saturate(diffuseRoughnessFactor);
#endif
#ifdef IOR
material.ior=ior;
#ifdef USE_SPECULAR
float specularIntensityFactor=specularIntensity;
vec3 specularColorFactor=specularColor;
#ifdef USE_SPECULAR_COLORMAP
specularColorFactor*=texture2D(specularColorMap,vSpecularColorMapUv).rgb;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
specularIntensityFactor*=texture2D(specularIntensityMap,vSpecularIntensityMapUv).a;
#endif
material.specularF90=mix(specularIntensityFactor,1.0,metalnessFactor);
#else
float specularIntensityFactor=1.0;
vec3 specularColorFactor=vec3(1.0);
material.specularF90=1.0;
#endif
material.specularColor=min(pow2((material.ior-1.0)/(material.ior+1.0))*specularColorFactor,vec3(1.0))*specularIntensityFactor;
material.specularColorBlended=mix(material.specularColor,diffuseColor.rgb,metalnessFactor);
#else
material.specularColor=vec3(0.04);
material.specularColorBlended=mix(material.specularColor,diffuseColor.rgb,metalnessFactor);
material.specularF90=1.0;
#endif
#ifdef USE_CLEARCOAT
material.clearcoat=clearcoat;
material.clearcoatRoughness=clearcoatRoughness;
material.clearcoatF0=vec3(0.04);
material.clearcoatF90=1.0;
#ifdef USE_CLEARCOATMAP
material.clearcoat*=texture2D(clearcoatMap,vClearcoatMapUv).x;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
material.clearcoatRoughness*=texture2D(clearcoatRoughnessMap,vClearcoatRoughnessMapUv).y;
#endif
material.clearcoat=saturate(material.clearcoat);
material.clearcoatRoughness=max(material.clearcoatRoughness,0.045);
material.clearcoatRoughness+=geometryRoughness;
material.clearcoatRoughness=min(material.clearcoatRoughness,1.0);
#endif
#ifdef USE_DISPERSION
material.dispersion=dispersion;
#endif
#ifdef USE_RETROREFLECTION
material.retroreflectivity=retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
material.iridescence=iridescence;
material.iridescenceIOR=iridescenceIOR;
#ifdef USE_IRIDESCENCEMAP
material.iridescence*=texture2D(iridescenceMap,vIridescenceMapUv).r;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
material.iridescenceThickness=(iridescenceThicknessMaximum-iridescenceThicknessMinimum)*texture2D(iridescenceThicknessMap,vIridescenceThicknessMapUv).g+iridescenceThicknessMinimum;
#else
material.iridescenceThickness=iridescenceThicknessMaximum;
#endif
#endif
#ifdef USE_SHEEN
material.sheenColor=sheenColor;
#ifdef USE_SHEEN_COLORMAP
material.sheenColor*=texture2D(sheenColorMap,vSheenColorMapUv).rgb;
#endif
material.sheenRoughness=clamp(sheenRoughness,0.0001,1.0);
#ifdef USE_SHEEN_ROUGHNESSMAP
material.sheenRoughness*=texture2D(sheenRoughnessMap,vSheenRoughnessMapUv).a;
#endif
#endif
#ifdef USE_ANISOTROPY
#ifdef USE_ANISOTROPYMAP
mat2 anisotropyMat=mat2(anisotropyVector.x,anisotropyVector.y,-anisotropyVector.y,anisotropyVector.x);
vec3 anisotropyPolar=texture2D(anisotropyMap,vAnisotropyMapUv).rgb;
vec2 anisotropyV=anisotropyMat*normalize(2.0*anisotropyPolar.rg-vec2(1.0))*anisotropyPolar.b;
#else
vec2 anisotropyV=anisotropyVector;
#endif
material.anisotropy=length(anisotropyV);
if(material.anisotropy==0.0){
anisotropyV=vec2(1.0,0.0);
}else{
anisotropyV/=material.anisotropy;
material.anisotropy=saturate(material.anisotropy);
}
material.alphaT=mix(pow2(material.roughness),1.0,pow2(material.anisotropy));
material.anisotropyT=tbn[ 0 ]*anisotropyV.x+tbn[ 1 ]*anisotropyV.y;
material.anisotropyB=tbn[ 1 ]*anisotropyV.x-tbn[ 0 ]*anisotropyV.y;
#endif
`;var Rh=`
uniform sampler2D dfgLUT;
struct PhysicalMaterial{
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
vec3 clearcoatSpecularDirect=vec3(0.0);
vec3 clearcoatSpecularIndirect=vec3(0.0);
vec3 sheenSpecularDirect=vec3(0.0);
vec3 sheenSpecularIndirect=vec3(0.0);
vec3 Schlick_to_F0(const in vec3 f,const in float f90,const in float dotVH){
float x=clamp(1.0-dotVH,0.0,1.0);
float x2=x*x;
float x5=clamp(x*x2*x2,0.0,0.9999);
return(f-vec3(f90)*x5)/(1.0-x5);
}
#ifdef USE_DIFFUSE_ROUGHNESS
const float EON_EPSILON=1e-7;
float FON_DirectionalAlbedo(const in float mu,const in float roughness,const in float A){
float muComp=1.0-mu;
float gOverPi=muComp*(0.0571085289+muComp*(0.491881867+muComp*(-0.332181442+muComp*0.0714429953)));
return A*(1.0+roughness*gOverPi);
}
vec3 BRDF_EON(const in vec3 lightDir,const in vec3 viewDir,const in vec3 normal,const in vec3 diffuseColor,const in float roughness){
vec3 rho=saturate(diffuseColor);
if(roughness<=EON_EPSILON)return BRDF_Lambert(rho);
float dotNL=saturate(dot(normal,lightDir));
float dotNV=saturate(dot(normal,viewDir));
float s=dot(lightDir,viewDir)-dotNL*dotNV;
float sOverT=(s>0.0)?s/max(max(dotNL,dotNV),EON_EPSILON):s;
float A=1.0/(1.0+(0.5-2.0/(3.0*PI))*roughness);
vec3 singleScatter=rho*RECIPROCAL_PI*A*(1.0+roughness*sOverT);
float averageAlbedo=A*(1.0+(2.0/3.0-28.0/(15.0*PI))*roughness);
float albedoV=FON_DirectionalAlbedo(dotNV,roughness,A);
float albedoL=FON_DirectionalAlbedo(dotNL,roughness,A);
vec3 rhoMultiScatter=rho*rho*averageAlbedo/max(vec3(EON_EPSILON),vec3(1.0)-rho*(1.0-averageAlbedo));
vec3 multiScatter=rhoMultiScatter*RECIPROCAL_PI
*max(EON_EPSILON,1.0-albedoV)
*max(EON_EPSILON,1.0-albedoL)
/max(EON_EPSILON,1.0-averageAlbedo);
return singleScatter+multiScatter;
}
vec3 EON_DirectionalAlbedo(const in vec3 diffuseColor,const in float roughness,const in float dotNV){
vec3 rho=saturate(diffuseColor);
if(roughness<=EON_EPSILON)return rho;
float A=1.0/(1.0+(0.5-2.0/(3.0*PI))*roughness);
float directionalAlbedo=FON_DirectionalAlbedo(dotNV,roughness,A);
float averageAlbedo=A*(1.0+(2.0/3.0-28.0/(15.0*PI))*roughness);
vec3 rhoMultiScatter=rho*rho*averageAlbedo/max(vec3(EON_EPSILON),vec3(1.0)-rho*(1.0-averageAlbedo));
return rho*directionalAlbedo+rhoMultiScatter*(1.0-directionalAlbedo);
}
#endif
float V_GGX_SmithCorrelated(const in float alpha,const in float dotNL,const in float dotNV){
float a2=pow2(alpha);
float gv=dotNL*sqrt(a2+(1.0-a2)*pow2(dotNV));
float gl=dotNV*sqrt(a2+(1.0-a2)*pow2(dotNL));
return 0.5/max(gv+gl,EPSILON);
}
float D_GGX(const in float alpha,const in float dotNH){
float a2=pow2(alpha);
float denom=pow2(dotNH)*(a2-1.0)+1.0;
return RECIPROCAL_PI*a2/pow2(denom);
}
#ifdef USE_ANISOTROPY
float V_GGX_SmithCorrelated_Anisotropic(const in float alphaT,const in float alphaB,const in float dotTV,const in float dotBV,const in float dotTL,const in float dotBL,const in float dotNV,const in float dotNL){
float gv=dotNL*length(vec3(alphaT*dotTV,alphaB*dotBV,dotNV));
float gl=dotNV*length(vec3(alphaT*dotTL,alphaB*dotBL,dotNL));
return 0.5/max(gv+gl,EPSILON);
}
float D_GGX_Anisotropic(const in float alphaT,const in float alphaB,const in float dotNH,const in float dotTH,const in float dotBH){
float a2=alphaT*alphaB;
highp vec3 v=vec3(alphaB*dotTH,alphaT*dotBH,a2*dotNH);
highp float v2=dot(v,v);
float w2=a2/v2;
return RECIPROCAL_PI*a2*pow2(w2);
}
#endif
#ifdef USE_CLEARCOAT
vec3 BRDF_GGX_Clearcoat(const in vec3 lightDir,const in vec3 viewDir,const in vec3 normal,const in PhysicalMaterial material){
vec3 f0=material.clearcoatF0;
float f90=material.clearcoatF90;
float roughness=max(material.clearcoatRoughness,0.045);
float alpha=pow2(roughness);
vec3 halfDir=normalize(lightDir+viewDir);
float dotNL=saturate(dot(normal,lightDir));
float dotNV=saturate(dot(normal,viewDir));
float dotNH=saturate(dot(normal,halfDir));
float dotVH=saturate(dot(viewDir,halfDir));
vec3 F=F_Schlick(f0,f90,dotVH);
float V=V_GGX_SmithCorrelated(alpha,dotNL,dotNV);
float D=D_GGX(alpha,dotNH);
return F*(V*D);
}
#endif
vec3 BRDF_GGX(const in vec3 lightDir,const in vec3 viewDir,const in vec3 normal,const in PhysicalMaterial material){
vec3 f0=material.specularColorBlended;
float f90=material.specularF90;
float roughness=max(material.roughness,0.045);
float alpha=pow2(roughness);
vec3 halfDir=normalize(lightDir+viewDir);
float dotNL=saturate(dot(normal,lightDir));
float dotNV=saturate(dot(normal,viewDir));
float dotNH=saturate(dot(normal,halfDir));
float dotVH=saturate(dot(viewDir,halfDir));
vec3 F=F_Schlick(f0,f90,dotVH);
#ifdef USE_IRIDESCENCE
F=mix(F,material.iridescenceFresnel,material.iridescence);
#endif
#ifdef USE_ANISOTROPY
float dotTL=dot(material.anisotropyT,lightDir);
float dotTV=dot(material.anisotropyT,viewDir);
float dotTH=dot(material.anisotropyT,halfDir);
float dotBL=dot(material.anisotropyB,lightDir);
float dotBV=dot(material.anisotropyB,viewDir);
float dotBH=dot(material.anisotropyB,halfDir);
float alphaT=max(material.alphaT,alpha);
float V=V_GGX_SmithCorrelated_Anisotropic(alphaT,alpha,dotTV,dotBV,dotTL,dotBL,dotNV,dotNL);
float D=D_GGX_Anisotropic(alphaT,alpha,dotNH,dotTH,dotBH);
#else
float V=V_GGX_SmithCorrelated(alpha,dotNL,dotNV);
float D=D_GGX(alpha,dotNH);
#endif
return F*(V*D);
}
vec2 LTC_Uv(const in vec3 N,const in vec3 V,const in float roughness){
const float LUT_SIZE=64.0;
const float LUT_SCALE=(LUT_SIZE-1.0)/LUT_SIZE;
const float LUT_BIAS=0.5/LUT_SIZE;
float dotNV=saturate(dot(N,V));
vec2 uv=vec2(roughness,sqrt(1.0-dotNV));
uv=uv*LUT_SCALE+LUT_BIAS;
return uv;
}
float LTC_ClippedSphereFormFactor(const in vec3 f){
float l=length(f);
return max((l*l+f.z)/(l+1.0),0.0);
}
vec3 LTC_EdgeVectorFormFactor(const in vec3 v1,const in vec3 v2){
float x=dot(v1,v2);
float y=abs(x);
float a=0.8543985+(0.4965155+0.0145206*y)*y;
float b=3.4175940+(4.1616724+y)*y;
float v=a/b;
float theta_sintheta=(x>0.0)?v:0.5*inversesqrt(max(1.0-x*x,1e-7))-v;
return cross(v1,v2)*theta_sintheta;
}
vec3 LTC_Evaluate(const in vec3 N,const in vec3 V,const in vec3 P,const in mat3 mInv,const in vec3 rectCoords[ 4 ]){
vec3 v1=rectCoords[ 1 ]-rectCoords[ 0 ];
vec3 v2=rectCoords[ 3 ]-rectCoords[ 0 ];
vec3 lightNormal=cross(v1,v2);
if(dot(lightNormal,P-rectCoords[ 0 ])<0.0)return vec3(0.0);
vec3 T1,T2;
T1=normalize(V-N*dot(V,N));
T2=-cross(N,T1);
mat3 mat=mInv*transpose(mat3(T1,T2,N));
vec3 coords[ 4 ];
coords[ 0 ]=mat*(rectCoords[ 0 ]-P);
coords[ 1 ]=mat*(rectCoords[ 1 ]-P);
coords[ 2 ]=mat*(rectCoords[ 2 ]-P);
coords[ 3 ]=mat*(rectCoords[ 3 ]-P);
coords[ 0 ]=normalize(coords[ 0 ]);
coords[ 1 ]=normalize(coords[ 1 ]);
coords[ 2 ]=normalize(coords[ 2 ]);
coords[ 3 ]=normalize(coords[ 3 ]);
vec3 vectorFormFactor=vec3(0.0);
vectorFormFactor+=LTC_EdgeVectorFormFactor(coords[ 0 ],coords[ 1 ]);
vectorFormFactor+=LTC_EdgeVectorFormFactor(coords[ 1 ],coords[ 2 ]);
vectorFormFactor+=LTC_EdgeVectorFormFactor(coords[ 2 ],coords[ 3 ]);
vectorFormFactor+=LTC_EdgeVectorFormFactor(coords[ 3 ],coords[ 0 ]);
float result=LTC_ClippedSphereFormFactor(vectorFormFactor);
return vec3(result);
}
#if defined( USE_SHEEN )
float D_Charlie(float roughness,float dotNH){
float alpha=pow2(roughness);
float invAlpha=1.0/alpha;
float cos2h=dotNH*dotNH;
float sin2h=max(1.0-cos2h,0.0078125);
return(2.0+invAlpha)*pow(sin2h,invAlpha*0.5)/(2.0*PI);
}
float V_Neubelt(float dotNV,float dotNL){
return saturate(1.0/(4.0*(dotNL+dotNV-dotNL*dotNV)));
}
vec3 BRDF_Sheen(const in vec3 lightDir,const in vec3 viewDir,const in vec3 normal,vec3 sheenColor,const in float sheenRoughness){
vec3 halfDir=normalize(lightDir+viewDir);
float dotNL=saturate(dot(normal,lightDir));
float dotNV=saturate(dot(normal,viewDir));
float dotNH=saturate(dot(normal,halfDir));
float D=D_Charlie(sheenRoughness,dotNH);
float V=V_Neubelt(dotNV,dotNL);
return sheenColor*(D*V);
}
#endif
float IBLSheenBRDF(const in vec3 normal,const in vec3 viewDir,const in float roughness){
float dotNV=saturate(dot(normal,viewDir));
float r2=roughness*roughness;
float rInv=1.0/(roughness+0.1);
float a=-1.9362+1.0678*roughness+0.4573*r2-0.8469*rInv;
float b=-0.6014+0.5538*roughness-0.4670*r2-0.1255*rInv;
float DG=exp(a*dotNV+b);
return saturate(DG);
}
vec3 EnvironmentBRDF(const in vec3 normal,const in vec3 viewDir,const in vec3 specularColor,const in float specularF90,const in float roughness){
float dotNV=saturate(dot(normal,viewDir));
vec2 fab=textureLod(dfgLUT,vec2(roughness,dotNV),0.0).rg;
return specularColor*fab.x+specularF90*fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence(const in vec2 fab,const in vec3 specularColor,const in float specularF90,const in float iridescence,const in vec3 iridescenceF0,inout vec3 singleScatter,inout vec3 multiScatter){
#else
void computeMultiscattering(const in vec2 fab,const in vec3 specularColor,const in float specularF90,inout vec3 singleScatter,inout vec3 multiScatter){
#endif
#ifdef USE_IRIDESCENCE
vec3 Fr=mix(specularColor,iridescenceF0,iridescence);
#else
vec3 Fr=specularColor;
#endif
vec3 FssEss=Fr*fab.x+specularF90*fab.y;
float Ess=fab.x+fab.y;
float Ems=1.0-Ess;
vec3 Favg=Fr+(1.0-Fr)*0.047619;
vec3 Fms=FssEss*Favg/(1.0-Ems*Favg);
singleScatter+=FssEss;
multiScatter+=Fms*Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
void RE_Direct_RectArea_Physical(const in RectAreaLight rectAreaLight,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in PhysicalMaterial material,inout ReflectedLight reflectedLight){
vec3 normal=geometryNormal;
vec3 viewDir=geometryViewDir;
vec3 position=geometryPosition;
vec3 lightPos=rectAreaLight.position;
vec3 halfWidth=rectAreaLight.halfWidth;
vec3 halfHeight=rectAreaLight.halfHeight;
vec3 lightColor=rectAreaLight.color;
float roughness=material.roughness;
vec3 rectCoords[ 4 ];
rectCoords[ 0 ]=lightPos+halfWidth-halfHeight;
rectCoords[ 1 ]=lightPos-halfWidth-halfHeight;
rectCoords[ 2 ]=lightPos-halfWidth+halfHeight;
rectCoords[ 3 ]=lightPos+halfWidth+halfHeight;
vec2 uv=LTC_Uv(normal,viewDir,roughness);
vec4 t1=textureLod(ltc_1,uv,0.0);
vec4 t2=textureLod(ltc_2,uv,0.0);
mat3 mInv=mat3(
vec3(t1.x,0,t1.y),
vec3(0,1,0),
vec3(t1.z,0,t1.w)
);
vec3 fresnel=(material.specularColorBlended*t2.x+(material.specularF90-material.specularColorBlended)*t2.y);
reflectedLight.directSpecular+=lightColor*fresnel*LTC_Evaluate(normal,viewDir,position,mInv,rectCoords);
reflectedLight.directDiffuse+=lightColor*material.diffuseContribution*LTC_Evaluate(normal,viewDir,position,mat3(1.0),rectCoords);
#ifdef USE_CLEARCOAT
vec3 Ncc=geometryClearcoatNormal;
vec2 uvClearcoat=LTC_Uv(Ncc,viewDir,material.clearcoatRoughness);
vec4 t1Clearcoat=textureLod(ltc_1,uvClearcoat,0.0);
vec4 t2Clearcoat=textureLod(ltc_2,uvClearcoat,0.0);
mat3 mInvClearcoat=mat3(
vec3(t1Clearcoat.x,0,t1Clearcoat.y),
vec3(0,1,0),
vec3(t1Clearcoat.z,0,t1Clearcoat.w)
);
vec3 fresnelClearcoat=material.clearcoatF0*t2Clearcoat.x+(material.clearcoatF90-material.clearcoatF0)*t2Clearcoat.y;
clearcoatSpecularDirect+=lightColor*fresnelClearcoat*LTC_Evaluate(Ncc,viewDir,position,mInvClearcoat,rectCoords);
#endif
}
#endif
void RE_Direct_Physical(const in IncidentLight directLight,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in PhysicalMaterial material,inout ReflectedLight reflectedLight){
float dotNL=saturate(dot(geometryNormal,directLight.direction));
vec3 irradiance=dotNL*directLight.color;
#ifdef USE_CLEARCOAT
float dotNLcc=saturate(dot(geometryClearcoatNormal,directLight.direction));
vec3 ccIrradiance=dotNLcc*directLight.color;
clearcoatSpecularDirect+=ccIrradiance*BRDF_GGX_Clearcoat(directLight.direction,geometryViewDir,geometryClearcoatNormal,material);
#endif
#ifdef USE_SHEEN
sheenSpecularDirect+=irradiance*BRDF_Sheen(directLight.direction,geometryViewDir,geometryNormal,material.sheenColor,material.sheenRoughness);
float sheenAlbedoV=IBLSheenBRDF(geometryNormal,geometryViewDir,material.sheenRoughness);
float sheenAlbedoL=IBLSheenBRDF(geometryNormal,directLight.direction,material.sheenRoughness);
float sheenEnergyComp=1.0-max3(material.sheenColor)*max(sheenAlbedoV,sheenAlbedoL);
irradiance*=sheenEnergyComp;
#endif
vec3 specularBRDF=BRDF_GGX(directLight.direction,geometryViewDir,geometryNormal,material);
#ifdef USE_RETROREFLECTION
vec3 retroViewDir=reflect(-geometryViewDir,geometryNormal);
vec3 retroSpecularBRDF=BRDF_GGX(directLight.direction,retroViewDir,geometryNormal,material);
specularBRDF=mix(specularBRDF,retroSpecularBRDF,saturate(material.retroreflectivity));
#endif
reflectedLight.directSpecular+=irradiance*specularBRDF*material.multiScatteringCompensation;
vec3 halfDir=normalize(directLight.direction+geometryViewDir);
float dotVH=saturate(dot(geometryViewDir,halfDir));
vec3 F=F_Schlick(material.specularColor,material.specularF90,dotVH);
#ifdef USE_RETROREFLECTION
vec3 retroHalfDir=normalize(directLight.direction+retroViewDir);
float dotRetroVH=saturate(dot(retroViewDir,retroHalfDir));
vec3 retroF=F_Schlick(material.specularColor,material.specularF90,dotRetroVH);
F=mix(F,retroF,saturate(material.retroreflectivity));
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
vec3 diffuseBRDF=BRDF_EON(directLight.direction,geometryViewDir,geometryNormal,material.diffuseColor,material.diffuseRoughness)*(1.0-material.metalness);
#else
vec3 diffuseBRDF=BRDF_Lambert(material.diffuseContribution);
#endif
reflectedLight.directDiffuse+=irradiance*diffuseBRDF*(1.0-F);
}
void RE_IndirectDiffuse_Physical(const in vec3 irradiance,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in PhysicalMaterial material,inout ReflectedLight reflectedLight){
vec3 singleScattering=vec3(0.0);
vec3 multiScattering=vec3(0.0);
#ifdef USE_IRIDESCENCE
computeMultiscatteringIridescence(material.dfg,material.specularColor,material.specularF90,material.iridescence,material.iridescenceF0Dielectric,singleScattering,multiScattering);
#else
computeMultiscattering(material.dfg,material.specularColor,material.specularF90,singleScattering,multiScattering);
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
float dotNV=saturate(dot(geometryNormal,geometryViewDir));
vec3 diffuseAlbedo=EON_DirectionalAlbedo(material.diffuseColor,material.diffuseRoughness,dotNV)*(1.0-material.metalness);
vec3 diffuse=irradiance*RECIPROCAL_PI*diffuseAlbedo*(1.0-singleScattering-multiScattering);
#else
vec3 diffuse=irradiance*BRDF_Lambert(material.diffuseContribution)*(1.0-singleScattering-multiScattering);
#endif
#ifdef USE_SHEEN
float sheenAlbedo=IBLSheenBRDF(geometryNormal,geometryViewDir,material.sheenRoughness);
sheenSpecularIndirect+=irradiance*material.sheenColor*sheenAlbedo*RECIPROCAL_PI;
float sheenEnergyComp=1.0-max3(material.sheenColor)*sheenAlbedo;
diffuse*=sheenEnergyComp;
#endif
reflectedLight.indirectDiffuse+=diffuse;
}
void RE_IndirectSpecular_Physical(const in vec3 radiance,const in vec3 clearcoatRadiance,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in PhysicalMaterial material,inout ReflectedLight reflectedLight){
#ifdef USE_CLEARCOAT
clearcoatSpecularIndirect+=clearcoatRadiance*EnvironmentBRDF(geometryClearcoatNormal,geometryViewDir,material.clearcoatF0,material.clearcoatF90,material.clearcoatRoughness);
#endif
vec3 singleScatteringDielectric=vec3(0.0);
vec3 multiScatteringDielectric=vec3(0.0);
vec3 singleScatteringMetallic=vec3(0.0);
vec3 multiScatteringMetallic=vec3(0.0);
#ifdef USE_IRIDESCENCE
computeMultiscatteringIridescence(material.dfg,material.specularColor,material.specularF90,material.iridescence,material.iridescenceF0Dielectric,singleScatteringDielectric,multiScatteringDielectric);
computeMultiscatteringIridescence(material.dfg,material.diffuseColor,material.specularF90,material.iridescence,material.iridescenceF0Metallic,singleScatteringMetallic,multiScatteringMetallic);
#else
computeMultiscattering(material.dfg,material.specularColor,material.specularF90,singleScatteringDielectric,multiScatteringDielectric);
computeMultiscattering(material.dfg,material.diffuseColor,material.specularF90,singleScatteringMetallic,multiScatteringMetallic);
#endif
vec3 singleScattering=mix(singleScatteringDielectric,singleScatteringMetallic,material.metalness);
vec3 multiScattering=mix(multiScatteringDielectric,multiScatteringMetallic,material.metalness);
vec3 indirectSpecular=radiance*(singleScattering+multiScattering);
#ifdef USE_SHEEN
float sheenAlbedo=IBLSheenBRDF(geometryNormal,geometryViewDir,material.sheenRoughness);
float sheenEnergyComp=1.0-max3(material.sheenColor)*sheenAlbedo;
indirectSpecular*=sheenEnergyComp;
#endif
reflectedLight.indirectSpecular+=indirectSpecular;
}
#define RE_Direct RE_Direct_Physical
#define RE_Direct_RectArea RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular RE_IndirectSpecular_Physical
float computeSpecularOcclusion(const in float dotNV,const in float ambientOcclusion,const in float roughness){
return saturate(pow(dotNV+ambientOcclusion,exp2(-16.0*roughness-1.0))-1.0+ambientOcclusion);
}
vec3 computeMultiBounceOcclusion(const in float visibility,const in vec3 albedo){
vec3 a=2.0404*albedo-0.3324;
vec3 b=-4.7951*albedo+0.6417;
vec3 c=2.7552*albedo+0.6903;
return max(vec3(visibility),((visibility*a+b)*visibility+c)*visibility);
}
`;var Ch=`
vec3 geometryPosition=-vViewPosition;
vec3 geometryNormal=normal;
vec3 geometryViewDir=(isOrthographic)?vec3(0,0,1):normalize(vViewPosition);
vec3 geometryClearcoatNormal=vec3(0.0);
#ifdef USE_CLEARCOAT
geometryClearcoatNormal=clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
float dotNVi=saturate(dot(normal,geometryViewDir));
if(material.iridescenceThickness==0.0){
material.iridescence=0.0;
}else{
material.iridescence=saturate(material.iridescence);
}
if(material.iridescence>0.0){
vec3 iridescenceFresnelDielectric=evalIridescence(1.0,material.iridescenceIOR,dotNVi,material.iridescenceThickness,material.specularColor);
vec3 iridescenceFresnelMetallic=evalIridescence(1.0,material.iridescenceIOR,dotNVi,material.iridescenceThickness,material.diffuseColor);
material.iridescenceFresnel=mix(iridescenceFresnelDielectric,iridescenceFresnelMetallic,material.metalness);
material.iridescenceF0Dielectric=Schlick_to_F0(iridescenceFresnelDielectric,1.0,dotNVi);
material.iridescenceF0Metallic=Schlick_to_F0(iridescenceFresnelMetallic,1.0,dotNVi);
}
#endif
#ifdef STANDARD
float dotNVms=saturate(dot(geometryNormal,geometryViewDir));
material.dfg=textureLod(dfgLUT,vec2(material.roughness,dotNVms),0.0).rg;
#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
float EssMs=material.dfg.x+material.dfg.y;
material.multiScatteringCompensation=1.0+material.specularColorBlended*(1.0/EssMs-1.0);
#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
PointLight pointLight;
#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
PointLightShadow pointLightShadow;
#endif
#pragma unroll_loop_start
for(int i=0;i<NUM_POINT_LIGHTS;i++){
pointLight=pointLights[ i ];
getPointLightInfo(pointLight,geometryPosition,directLight);
#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
pointLightShadow=pointLightShadows[ i ];
directLight.color*=(directLight.visible&&receiveShadow)?getPointShadow(pointShadowMap[ i ],pointLightShadow.shadowMapSize,pointLightShadow.shadowIntensity,pointLightShadow.shadowBias,pointLightShadow.shadowRadius,vPointShadowCoord[ i ],pointLightShadow.shadowCameraNear,pointLightShadow.shadowCameraFar):1.0;
#endif
RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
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
for(int i=0;i<NUM_SPOT_LIGHTS;i++){
spotLight=spotLights[ i ];
getSpotLightInfo(spotLight,geometryPosition,directLight);
#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
#else
#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
#endif
#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
spotLightCoord=vSpotLightCoord[ i ].xyz/vSpotLightCoord[ i ].w;
inSpotLightMap=all(lessThan(abs(spotLightCoord*2.-1.),vec3(1.0)));
spotColor=texture2D(spotLightMap[ SPOT_LIGHT_MAP_INDEX ],spotLightCoord.xy);
directLight.color=inSpotLightMap?directLight.color*spotColor.rgb:directLight.color;
#endif
#undef SPOT_LIGHT_MAP_INDEX
#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
spotLightShadow=spotLightShadows[ i ];
directLight.color*=(directLight.visible&&receiveShadow)?getShadow(spotShadowMap[ i ],spotLightShadow.shadowMapSize,spotLightShadow.shadowIntensity,spotLightShadow.shadowBias,spotLightShadow.shadowRadius,vSpotLightCoord[ i ]):1.0;
#endif
RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
}
#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
SunLight sunLight;
#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
SunLightShadow sunLightShadow;
#endif
#pragma unroll_loop_start
for(int i=0;i<NUM_SUN_LIGHTS;i++){
sunLight=sunLights[ i ];
getSunLightInfo(sunLight,directLight);
#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
sunLightShadow=sunLightShadows[ i ];
directLight.color*=(directLight.visible&&receiveShadow)?getSunShadow(sunShadowMap[ i ],sunLightShadow,UNROLLED_LOOP_INDEX):1.0;
#endif
RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
}
#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
DirectionalLight directionalLight;
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
DirectionalLightShadow directionalLightShadow;
#endif
#pragma unroll_loop_start
for(int i=0;i<NUM_DIR_LIGHTS;i++){
directionalLight=directionalLights[ i ];
getDirectionalLightInfo(directionalLight,directLight);
#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
directionalLightShadow=directionalLightShadows[ i ];
directLight.color*=(directLight.visible&&receiveShadow)?getShadow(directionalShadowMap[ i ],directionalLightShadow.shadowMapSize,directionalLightShadow.shadowIntensity,directionalLightShadow.shadowBias,directionalLightShadow.shadowRadius,vDirectionalShadowCoord[ i ]):1.0;
#endif
RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
}
#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
RectAreaLight rectAreaLight;
#pragma unroll_loop_start
for(int i=0;i<NUM_RECT_AREA_LIGHTS;i++){
rectAreaLight=rectAreaLights[ i ];
RE_Direct_RectArea(rectAreaLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
}
#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
vec3 irradiance=getAmbientLightIrradiance(ambientLightColor);
#if ( NUM_HEMI_LIGHTS > 0 )
#pragma unroll_loop_start
for(int i=0;i<NUM_HEMI_LIGHTS;i++){
irradiance+=getHemisphereLightIrradiance(hemisphereLights[ i ],geometryNormal);
}
#pragma unroll_loop_end
#endif
#if NUM_LIGHT_PROBE_GRIDS > 0
vec3 probeWorldPos=((vec4(geometryPosition,1.0)-viewMatrix[ 3 ])*viewMatrix).xyz;
vec3 probeWorldNormal=transformNormalByInverseViewMatrix(geometryNormal,viewMatrix);
int probeGrid=-1;
#pragma unroll_loop_start
for(int i=0;i<NUM_LIGHT_PROBE_GRIDS;i++){
if(isInsideLightProbeGrid(probeWorldPos,probeWorldNormal,probesMin[ i ],probesMax[ i ],probesResolution[ i ]))probeGrid=UNROLLED_LOOP_INDEX;
}
#pragma unroll_loop_end
#pragma unroll_loop_start
for(int i=0;i<NUM_LIGHT_PROBE_GRIDS;i++){
if(probeGrid==UNROLLED_LOOP_INDEX)irradiance+=getLightProbeGridIrradiance(probesSH[ i ],probesMin[ i ],probesMax[ i ],probesResolution[ i ],probeWorldPos,probeWorldNormal)*probesIntensity[ i ];
}
#pragma unroll_loop_end
#endif
#endif
#if defined( RE_IndirectSpecular )
#ifdef USE_ANISOTROPY
vec3 radianceNormal=getAnisotropyBentNormal(geometryViewDir,geometryNormal,material.roughness,material.anisotropyB,material.anisotropy);
#else
vec3 radianceNormal=geometryNormal;
#endif
vec3 radiance=getIndirectLightRadiance(reflect(-geometryViewDir,radianceNormal),radianceNormal,material.roughness);
#ifdef USE_RETROREFLECTION
radiance=mix(radiance,getIndirectLightRadiance(geometryViewDir,radianceNormal,material.roughness),saturate(material.retroreflectivity));
#endif
vec3 clearcoatRadiance=vec3(0.0);
#ifdef USE_CLEARCOAT
clearcoatRadiance+=getIndirectLightRadiance(reflect(-geometryViewDir,geometryClearcoatNormal),geometryClearcoatNormal,material.clearcoatRoughness);
#endif
#endif
`;var Ph=`
#if defined( RE_IndirectDiffuse )
#ifdef USE_LIGHTMAP
vec4 lightMapTexel=texture2D(lightMap,vLightMapUv);
vec3 lightMapIrradiance=lightMapTexel.rgb*lightMapIntensity;
irradiance+=lightMapIrradiance;
#endif
#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
irradiance+=getIBLIrradiance(geometryNormal);
#endif
#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
#ifdef USE_ANISOTROPY
vec3 iblRadiance=getIBLAnisotropyRadiance(geometryViewDir,geometryNormal,material.roughness,material.anisotropyB,material.anisotropy);
#else
vec3 iblRadiance=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness);
#endif
#ifdef USE_RETROREFLECTION
#ifdef USE_ANISOTROPY
vec3 retroIBLRadiance=getIBLAnisotropyRetroRadiance(geometryViewDir,geometryNormal,material.roughness,material.anisotropyB,material.anisotropy);
#else
vec3 retroIBLRadiance=getIBLRetroRadiance(geometryViewDir,geometryNormal,material.roughness);
#endif
iblRadiance=mix(iblRadiance,retroIBLRadiance,saturate(material.retroreflectivity));
#endif
radiance+=iblRadiance;
#ifdef USE_CLEARCOAT
clearcoatRadiance+=getIBLRadiance(geometryViewDir,geometryClearcoatNormal,material.clearcoatRoughness);
#endif
#endif
`;var Lh=`
#if defined( RE_IndirectDiffuse )
RE_IndirectDiffuse(irradiance,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
#endif
#if defined( RE_IndirectSpecular )
RE_IndirectSpecular(radiance,clearcoatRadiance,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
#endif
`;var Uh="";var Dh="";var Fh="";var Ih="";var Nh="";var Oh=`
#ifdef USE_MAP
vec4 sampledDiffuseColor=texture2D(map,vMapUv);
#ifdef DECODE_VIDEO_TEXTURE
sampledDiffuseColor=sRGBTransferEOTF(sampledDiffuseColor);
#endif
diffuseColor*=sampledDiffuseColor;
#endif
`;var Bh=`
#ifdef USE_MAP
uniform sampler2D map;
#endif
`;var Gh=`
#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
#if defined( USE_POINTS_UV )
vec2 uv=vUv;
#else
vec2 uv=(uvTransform*vec3(gl_PointCoord.x,1.0-gl_PointCoord.y,1)).xy;
#endif
#endif
#ifdef USE_MAP
diffuseColor*=texture2D(map,uv);
#endif
#ifdef USE_ALPHAMAP
diffuseColor.a*=texture2D(alphaMap,uv).g;
#endif
`;var zh=`
#if defined( USE_POINTS_UV )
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
#endif
`;var Vh=`
float metalnessFactor=metalness;
#ifdef USE_METALNESSMAP
vec4 texelMetalness=texture2D(metalnessMap,vMetalnessMapUv);
metalnessFactor*=texelMetalness.b;
#endif
`;var kh=`
#ifdef USE_METALNESSMAP
uniform sampler2D metalnessMap;
#endif
`;var Hh="";var Wh="";var Xh="";var qh="";var Yh="";var Zh=`
float faceDirection=gl_FrontFacing?1.0:-1.0;
#ifdef FLAT_SHADED
vec3 fdx=dFdx(vViewPosition);
vec3 fdy=dFdy(vViewPosition);
vec3 normal=normalize(cross(fdx,fdy));
#else
vec3 normal=normalize(vNormal);
#ifdef DOUBLE_SIDED
normal*=faceDirection;
#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
#ifdef USE_TANGENT
mat3 tbn=mat3(normalize(vTangent),normalize(vBitangent),normal);
#else
mat3 tbn=getTangentFrame(-vViewPosition,normal,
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
tbn[0]*=faceDirection;
tbn[1]*=faceDirection;
#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
#ifdef USE_TANGENT
mat3 tbn2=mat3(normalize(vTangent),normalize(vBitangent),normal);
#else
mat3 tbn2=getTangentFrame(-vViewPosition,normal,vClearcoatNormalMapUv);
#endif
#ifdef DOUBLE_SIDED
tbn2[0]*=faceDirection;
tbn2[1]*=faceDirection;
#endif
#endif
vec3 nonPerturbedNormal=normal;
`;var Kh=`
#ifdef USE_NORMALMAP_OBJECTSPACE
normal=texture2D(normalMap,vNormalMapUv).xyz*2.0-1.0;
#ifdef FLIP_SIDED
normal=-normal;
#endif
#ifdef DOUBLE_SIDED
normal=normal*faceDirection;
#endif
normal=normalize(normalMatrix*normal);
#elif defined( USE_NORMALMAP_TANGENTSPACE )
vec3 mapN=texture2D(normalMap,vNormalMapUv).xyz*2.0-1.0;
#if defined( USE_PACKED_NORMALMAP )
mapN=vec3(mapN.xy,sqrt(saturate(1.0-dot(mapN.xy,mapN.xy))));
#endif
mapN.xy*=normalScale;
normal=normalize(tbn*mapN);
#elif defined( USE_BUMPMAP )
normal=perturbNormalArb(-vViewPosition,normal,dHdxy_fwd(),faceDirection);
#endif
`;var Jh=`
#ifndef FLAT_SHADED
varying vec3 vNormal;
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
`;var $h=`
#ifndef FLAT_SHADED
varying vec3 vNormal;
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
`;var Qh=`
#ifndef FLAT_SHADED
vNormal=normalize(transformedNormal);
#ifdef USE_TANGENT
vTangent=normalize(transformedTangent);
vBitangent=normalize(cross(vNormal,vTangent)*tangent.w);
#ifdef FLIP_SIDED
vBitangent=-vBitangent;
#endif
#endif
#endif
`;var jh=`
#ifdef USE_NORMALMAP
uniform sampler2D normalMap;
uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
mat3 getTangentFrame(vec3 eye_pos,vec3 surf_norm,vec2 uv){
vec3 q0=dFdx(eye_pos.xyz);
vec3 q1=dFdy(eye_pos.xyz);
vec2 st0=dFdx(uv.st);
vec2 st1=dFdy(uv.st);
vec3 N=surf_norm;
vec3 q1perp=cross(q1,N);
vec3 q0perp=cross(N,q0);
vec3 T=q1perp*st0.x+q0perp*st1.x;
vec3 B=q1perp*st0.y+q0perp*st1.y;
float det=max(dot(T,T),dot(B,B));
float scale=(det==0.0)?0.0:inversesqrt(det);
return mat3(T*scale,B*scale,N);
}
#endif
`;var ed="";var td="";var id="";var nd="";var rd=`
#ifdef OPAQUE
diffuseColor.a=1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a*=material.transmissionAlpha;
#endif
gl_FragColor=vec4(outgoingLight,diffuseColor.a);
`;var od=`
vec3 packNormalToRGB(const in vec3 normal){
return normalize(normal)*0.5+0.5;
}
vec3 unpackRGBToNormal(const in vec3 rgb){
return 2.0*rgb.xyz-1.0;
}
const float PackUpscale=256./255.;
const float UnpackDownscale=255./256.;
const float ShiftRight8=1./256.;
const float Inv255=1./255.;
const vec4 PackFactors=vec4(1.0,256.0,256.0*256.0,256.0*256.0*256.0);
const vec2 UnpackFactors2=vec2(UnpackDownscale,1.0/PackFactors.g);
const vec3 UnpackFactors3=vec3(UnpackDownscale/PackFactors.rg,1.0/PackFactors.b);
const vec4 UnpackFactors4=vec4(UnpackDownscale/PackFactors.rgb,1.0/PackFactors.a);
vec4 packDepthToRGBA(const in float v){
if(v<=0.0)
return vec4(0.,0.,0.,0.);
if(v>=1.0)
return vec4(1.,1.,1.,1.);
float vuf;
float af=modf(v*PackFactors.a,vuf);
float bf=modf(vuf*ShiftRight8,vuf);
float gf=modf(vuf*ShiftRight8,vuf);
return vec4(vuf*Inv255,gf*PackUpscale,bf*PackUpscale,af);
}
vec3 packDepthToRGB(const in float v){
if(v<=0.0)
return vec3(0.,0.,0.);
if(v>=1.0)
return vec3(1.,1.,1.);
float vuf;
float bf=modf(v*PackFactors.b,vuf);
float gf=modf(vuf*ShiftRight8,vuf);
return vec3(vuf*Inv255,gf*PackUpscale,bf);
}
vec2 packDepthToRG(const in float v){
if(v<=0.0)
return vec2(0.,0.);
if(v>=1.0)
return vec2(1.,1.);
float vuf;
float gf=modf(v*256.,vuf);
return vec2(vuf*Inv255,gf);
}
float unpackRGBAToDepth(const in vec4 v){
return dot(v,UnpackFactors4);
}
float unpackRGBToDepth(const in vec3 v){
return dot(v,UnpackFactors3);
}
float unpackRGToDepth(const in vec2 v){
return v.r*UnpackFactors2.r+v.g*UnpackFactors2.g;
}
vec4 pack2HalfToRGBA(const in vec2 v){
vec4 r=vec4(v.x,fract(v.x*255.0),v.y,fract(v.y*255.0));
return vec4(r.x-r.y/255.0,r.y,r.z-r.w/255.0,r.w);
}
vec2 unpackRGBATo2Half(const in vec4 v){
return vec2(v.x+(v.y/255.0),v.z+(v.w/255.0));
}
float viewZToOrthographicDepth(const in float viewZ,const in float near,const in float far){
return(viewZ+near)/(near-far);
}
float orthographicDepthToViewZ(const in float depth,const in float near,const in float far){
#ifdef USE_REVERSED_DEPTH_BUFFER
return depth*(far-near)-far;
#else
return depth*(near-far)-near;
#endif
}
float viewZToPerspectiveDepth(const in float viewZ,const in float near,const in float far){
return((near+viewZ)*far)/((far-near)*viewZ);
}
float perspectiveDepthToViewZ(const in float depth,const in float near,const in float far){
#ifdef USE_REVERSED_DEPTH_BUFFER
return(near*far)/((near-far)*depth-near);
#else
return(near*far)/((far-near)*depth-far);
#endif
}
`;var sd=`
#ifdef PREMULTIPLIED_ALPHA
gl_FragColor.rgb*=gl_FragColor.a;
#endif
`;var ad=`
vec4 mvPosition=vec4(transformed,1.0);
#ifdef USE_BATCHING
mvPosition=batchingMatrix*mvPosition;
#endif
#ifdef USE_INSTANCING
mvPosition=instanceMatrix*mvPosition;
#endif
mvPosition=modelViewMatrix*mvPosition;
gl_Position=projectionMatrix*mvPosition;
`;var ld=`
#ifdef DITHERING
gl_FragColor.rgb=dithering(gl_FragColor.rgb);
#endif
`;var cd=`
#ifdef DITHERING
vec3 dithering(vec3 color){
float grid_position=rand(gl_FragCoord.xy);
vec3 dither_shift_RGB=vec3(0.25/255.0,-0.25/255.0,0.25/255.0);
dither_shift_RGB=mix(2.0*dither_shift_RGB,-2.0*dither_shift_RGB,grid_position);
return color+dither_shift_RGB;
}
#endif
`;var fd=`
float roughnessFactor=roughness;
#ifdef USE_ROUGHNESSMAP
vec4 texelRoughness=texture2D(roughnessMap,vRoughnessMapUv);
roughnessFactor*=texelRoughness.g;
#endif
`;var ud=`
#ifdef USE_ROUGHNESSMAP
uniform sampler2D roughnessMap;
#endif
`;var hd=`
#if NUM_SPOT_LIGHT_COORDS > 0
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
uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS*SUN_LIGHT_CASCADES ];
uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS*SUN_LIGHT_CASCADES ];
varying vec4 vSunShadowWorldPosition;
varying vec3 vSunShadowWorldNormal;
struct SunLightShadow{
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
struct DirectionalLightShadow{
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
struct SpotLightShadow{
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
struct PointLightShadow{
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
float interleavedGradientNoise(vec2 position){
return fract(52.9829189*fract(dot(position,vec2(0.06711056,0.00583715))));
}
vec2 vogelDiskSample(int sampleIndex,int samplesCount,float phi){
const float goldenAngle=2.399963229728653;
float r=sqrt((float(sampleIndex)+0.5)/float(samplesCount));
float theta=float(sampleIndex)*goldenAngle+phi;
return vec2(cos(theta),sin(theta))*r;
}
#endif
#if defined( SHADOWMAP_TYPE_PCF )
float getShadow(sampler2DShadow shadowMap,vec2 shadowMapSize,float shadowIntensity,float shadowBias,float shadowRadius,vec4 shadowCoord){
float shadow=1.0;
shadowCoord.xyz/=shadowCoord.w;
#ifdef USE_REVERSED_DEPTH_BUFFER
shadowCoord.z-=shadowBias;
#else
shadowCoord.z+=shadowBias;
#endif
bool inFrustum=shadowCoord.x>=0.0&&shadowCoord.x<=1.0&&shadowCoord.y>=0.0&&shadowCoord.y<=1.0;
bool frustumTest=inFrustum&&shadowCoord.z<=1.0;
if(frustumTest){
vec2 texelSize=vec2(1.0)/shadowMapSize;
vec2 radius=shadowRadius*texelSize;
float phi=interleavedGradientNoise(gl_FragCoord.xy)*PI2;
shadow=(
texture(shadowMap,vec3(shadowCoord.xy+vogelDiskSample(0,5,phi)*radius,shadowCoord.z))+
texture(shadowMap,vec3(shadowCoord.xy+vogelDiskSample(1,5,phi)*radius,shadowCoord.z))+
texture(shadowMap,vec3(shadowCoord.xy+vogelDiskSample(2,5,phi)*radius,shadowCoord.z))+
texture(shadowMap,vec3(shadowCoord.xy+vogelDiskSample(3,5,phi)*radius,shadowCoord.z))+
texture(shadowMap,vec3(shadowCoord.xy+vogelDiskSample(4,5,phi)*radius,shadowCoord.z))
)*0.2;
}
return mix(1.0,shadow,shadowIntensity);
}
#elif defined( SHADOWMAP_TYPE_VSM )
float getShadow(sampler2D shadowMap,vec2 shadowMapSize,float shadowIntensity,float shadowBias,float shadowRadius,vec4 shadowCoord){
float shadow=1.0;
shadowCoord.xyz/=shadowCoord.w;
#ifdef USE_REVERSED_DEPTH_BUFFER
shadowCoord.z-=shadowBias;
#else
shadowCoord.z+=shadowBias;
#endif
bool inFrustum=shadowCoord.x>=0.0&&shadowCoord.x<=1.0&&shadowCoord.y>=0.0&&shadowCoord.y<=1.0;
bool frustumTest=inFrustum&&shadowCoord.z<=1.0;
if(frustumTest){
vec2 distribution=textureLod(shadowMap,shadowCoord.xy,0.0).rg;
float mean=distribution.x;
float variance=distribution.y*distribution.y;
#ifdef USE_REVERSED_DEPTH_BUFFER
float hard_shadow=step(mean,shadowCoord.z);
#else
float hard_shadow=step(shadowCoord.z,mean);
#endif
if(hard_shadow==1.0){
shadow=1.0;
}else{
variance=max(variance,0.0000001);
float d=shadowCoord.z-mean;
float p_max=variance/(variance+d*d);
p_max=clamp((p_max-0.3)/0.65,0.0,1.0);
shadow=max(hard_shadow,p_max);
}
}
return mix(1.0,shadow,shadowIntensity);
}
#else
float getShadow(sampler2D shadowMap,vec2 shadowMapSize,float shadowIntensity,float shadowBias,float shadowRadius,vec4 shadowCoord){
float shadow=1.0;
shadowCoord.xyz/=shadowCoord.w;
#ifdef USE_REVERSED_DEPTH_BUFFER
shadowCoord.z-=shadowBias;
#else
shadowCoord.z+=shadowBias;
#endif
bool inFrustum=shadowCoord.x>=0.0&&shadowCoord.x<=1.0&&shadowCoord.y>=0.0&&shadowCoord.y<=1.0;
bool frustumTest=inFrustum&&shadowCoord.z<=1.0;
if(frustumTest){
float depth=textureLod(shadowMap,shadowCoord.xy,0.0).r;
#ifdef USE_REVERSED_DEPTH_BUFFER
shadow=step(depth,shadowCoord.z);
#else
shadow=step(shadowCoord.z,depth);
#endif
}
return mix(1.0,shadow,shadowIntensity);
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
){
vec4 shadowWorldPosition=vec4(vSunShadowWorldPosition.xyz+vSunShadowWorldNormal*sunLightShadow.shadowNormalBias,1.0);
float viewDepth=vSunShadowWorldPosition.w;
int cascadeOffset=shadowIndex*SUN_LIGHT_CASCADES;
float shadow=1.0;
for(int i=SUN_LIGHT_CASCADES-1;i>=0;i--){
vec4 cascade=sunShadowCascade[ cascadeOffset+i ];
if(viewDepth>=cascade.x&&viewDepth<cascade.y){
float cascadeShadow=getShadow(
shadowMap,
sunLightShadow.shadowMapSize,
sunLightShadow.shadowIntensity,
sunLightShadow.shadowBias,
sunLightShadow.shadowRadius,
sunShadowMatrix[ cascadeOffset+i ]*shadowWorldPosition
);
shadow=mix(cascadeShadow,shadow,smoothstep(cascade.z,cascade.y,viewDepth));
}
}
return shadow;
}
#endif
#if NUM_POINT_LIGHT_SHADOWS > 0
#if defined( SHADOWMAP_TYPE_PCF )
float getPointShadow(samplerCubeShadow shadowMap,vec2 shadowMapSize,float shadowIntensity,float shadowBias,float shadowRadius,vec4 shadowCoord,float shadowCameraNear,float shadowCameraFar){
float shadow=1.0;
vec3 lightToPosition=shadowCoord.xyz;
vec3 bd3D=normalize(lightToPosition);
vec3 absVec=abs(lightToPosition);
float viewSpaceZ=max(max(absVec.x,absVec.y),absVec.z);
if(viewSpaceZ-shadowCameraFar<=0.0&&viewSpaceZ-shadowCameraNear>=0.0){
float lightDistance=length(lightToPosition);
float depthRange=shadowCameraFar-shadowCameraNear;
#ifdef USE_REVERSED_DEPTH_BUFFER
float depthA=-shadowCameraNear/depthRange-shadowBias;
float depthB=shadowCameraNear*shadowCameraFar/(depthRange*lightDistance);
#else
float depthA=shadowCameraFar/depthRange+shadowBias;
float depthB=-shadowCameraNear*shadowCameraFar/(depthRange*lightDistance);
#endif
float texelSize=shadowRadius/shadowMapSize.x;
vec3 absDir=abs(bd3D);
vec3 tangent=absDir.x>absDir.z?vec3(0.0,1.0,0.0):vec3(1.0,0.0,0.0);
tangent=normalize(cross(bd3D,tangent));
vec3 bitangent=cross(bd3D,tangent);
float phi=interleavedGradientNoise(gl_FragCoord.xy)*PI2;
shadow=0.0;
for(int i=0;i<5;i++){
vec2 offset=vogelDiskSample(i,5,phi);
vec3 direction=bd3D+(tangent*offset.x+bitangent*offset.y)*texelSize;
vec3 absDirection=abs(direction);
float dp=depthA+depthB/max(max(absDirection.x,absDirection.y),absDirection.z);
shadow+=texture(shadowMap,vec4(direction,dp));
}
shadow*=0.2;
}
return mix(1.0,shadow,shadowIntensity);
}
#elif defined( SHADOWMAP_TYPE_BASIC )
float getPointShadow(samplerCube shadowMap,vec2 shadowMapSize,float shadowIntensity,float shadowBias,float shadowRadius,vec4 shadowCoord,float shadowCameraNear,float shadowCameraFar){
float shadow=1.0;
vec3 lightToPosition=shadowCoord.xyz;
vec3 absVec=abs(lightToPosition);
float viewSpaceZ=max(max(absVec.x,absVec.y),absVec.z);
if(viewSpaceZ-shadowCameraFar<=0.0&&viewSpaceZ-shadowCameraNear>=0.0){
float dp=(shadowCameraFar*(viewSpaceZ-shadowCameraNear))/(viewSpaceZ*(shadowCameraFar-shadowCameraNear));
dp+=shadowBias;
vec3 bd3D=normalize(lightToPosition);
float depth=textureLod(shadowMap,bd3D,0.0).r;
#ifdef USE_REVERSED_DEPTH_BUFFER
depth=1.0-depth;
#endif
shadow=step(dp,depth);
}
return mix(1.0,shadow,shadowIntensity);
}
#endif
#endif
#endif
`;var dd=`
#if NUM_SPOT_LIGHT_COORDS > 0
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
struct DirectionalLightShadow{
float shadowIntensity;
float shadowBias;
float shadowNormalBias;
float shadowRadius;
vec2 shadowMapSize;
};
uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
#endif
#if NUM_SPOT_LIGHT_SHADOWS > 0
struct SpotLightShadow{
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
struct PointLightShadow{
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
#endif
`;var pd=`
#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
#ifdef HAS_NORMAL
vec3 shadowWorldNormal=transformNormalByInverseViewMatrix(transformedNormal,viewMatrix);
#else
vec3 shadowWorldNormal=vec3(0.0);
#endif
vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
#if NUM_SUN_LIGHT_SHADOWS > 0
vSunShadowWorldPosition=vec4(worldPosition.xyz,-mvPosition.z);
vSunShadowWorldNormal=shadowWorldNormal;
#endif
#if NUM_DIR_LIGHT_SHADOWS > 0
#pragma unroll_loop_start
for(int i=0;i<NUM_DIR_LIGHT_SHADOWS;i++){
shadowWorldPosition=worldPosition+vec4(shadowWorldNormal*directionalLightShadows[ i ].shadowNormalBias,0);
vDirectionalShadowCoord[ i ]=directionalShadowMatrix[ i ]*shadowWorldPosition;
}
#pragma unroll_loop_end
#endif
#if NUM_POINT_LIGHT_SHADOWS > 0
#pragma unroll_loop_start
for(int i=0;i<NUM_POINT_LIGHT_SHADOWS;i++){
shadowWorldPosition=worldPosition+vec4(shadowWorldNormal*pointLightShadows[ i ].shadowNormalBias,0);
vPointShadowCoord[ i ]=pointShadowMatrix[ i ]*shadowWorldPosition;
}
#pragma unroll_loop_end
#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
#pragma unroll_loop_start
for(int i=0;i<NUM_SPOT_LIGHT_COORDS;i++){
shadowWorldPosition=worldPosition;
#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
shadowWorldPosition.xyz+=shadowWorldNormal*spotLightShadows[ i ].shadowNormalBias;
#endif
vSpotLightCoord[ i ]=spotLightMatrix[ i ]*shadowWorldPosition;
}
#pragma unroll_loop_end
#endif
`;var md="";var xd="";var gd="";var _d="";var Md="";var vd=`
float specularStrength;
#ifdef USE_SPECULARMAP
vec4 texelSpecular=texture2D(specularMap,vSpecularMapUv);
specularStrength=texelSpecular.r;
#else
specularStrength=1.0;
#endif
`;var Sd=`
#ifdef USE_SPECULARMAP
uniform sampler2D specularMap;
#endif
`;var yd=`
#if defined( TONE_MAPPING )
gl_FragColor.rgb=toneMapping(gl_FragColor.rgb);
#endif
`;var Ed=`
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping(vec3 color){
return saturate(toneMappingExposure*color);
}
vec3 ReinhardToneMapping(vec3 color){
color*=toneMappingExposure;
return saturate(color/(vec3(1.0)+color));
}
vec3 CineonToneMapping(vec3 color){
color*=toneMappingExposure;
color=max(vec3(0.0),color-0.004);
return pow((color*(6.2*color+0.5))/(color*(6.2*color+1.7)+0.06),vec3(2.2));
}
vec3 RRTAndODTFit(vec3 v){
vec3 a=v*(v+0.0245786)-0.000090537;
vec3 b=v*(0.983729*v+0.4329510)+0.238081;
return a/b;
}
vec3 ACESFilmicToneMapping(vec3 color){
const mat3 ACESInputMat=mat3(
vec3(0.59719,0.07600,0.02840),
vec3(0.35458,0.90834,0.13383),
vec3(0.04823,0.01566,0.83777)
);
const mat3 ACESOutputMat=mat3(
vec3(1.60475,-0.10208,-0.00327),
vec3(-0.53108,1.10813,-0.07276),
vec3(-0.07367,-0.00605,1.07602)
);
color*=toneMappingExposure/0.6;
color=ACESInputMat*color;
color=RRTAndODTFit(color);
color=ACESOutputMat*color;
return saturate(color);
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB=mat3(
vec3(1.6605,-0.1246,-0.0182),
vec3(-0.5876,1.1329,-0.1006),
vec3(-0.0728,-0.0083,1.1187)
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020=mat3(
vec3(0.6274,0.0691,0.0164),
vec3(0.3293,0.9195,0.0880),
vec3(0.0433,0.0113,0.8956)
);
vec3 agxDefaultContrastApprox(vec3 x){
vec3 x2=x*x;
vec3 x4=x2*x2;
return+15.5*x4*x2
-40.14*x4*x
+31.96*x4
-6.868*x2*x
+0.4298*x2
+0.1191*x
-0.00232;
}
vec3 AgXToneMapping(vec3 color){
const mat3 AgXInsetMatrix=mat3(
vec3(0.856627153315983,0.137318972929847,0.11189821299995),
vec3(0.0951212405381588,0.761241990602591,0.0767994186031903),
vec3(0.0482516061458583,0.101439036467562,0.811302368396859)
);
const mat3 AgXOutsetMatrix=mat3(
vec3(1.1271005818144368,-0.1413297634984383,-0.14132976349843826),
vec3(-0.11060664309660323,1.157823702216272,-0.11060664309660294),
vec3(-0.016493938717834573,-0.016493938717834257,1.2519364065950405)
);
const float AgxMinEv=-12.47393;
const float AgxMaxEv=4.026069;
color*=toneMappingExposure;
color=LINEAR_SRGB_TO_LINEAR_REC2020*color;
color=AgXInsetMatrix*color;
color=max(color,1e-10);
color=log2(color);
color=(color-AgxMinEv)/(AgxMaxEv-AgxMinEv);
color=clamp(color,0.0,1.0);
color=agxDefaultContrastApprox(color);
color=AgXOutsetMatrix*color;
color=pow(max(vec3(0.0),color),vec3(2.2));
color=LINEAR_REC2020_TO_LINEAR_SRGB*color;
color=clamp(color,0.0,1.0);
return color;
}
vec3 NeutralToneMapping(vec3 color){
const float StartCompression=0.8-0.04;
const float Desaturation=0.15;
color*=toneMappingExposure;
float x=min(color.r,min(color.g,color.b));
float offset=x<0.08?x-6.25*x*x:0.04;
color-=offset;
float peak=max(color.r,max(color.g,color.b));
if(peak<StartCompression)return color;
float d=1.-StartCompression;
float newPeak=1.-d*d/(peak+d-StartCompression);
color*=newPeak/peak;
float g=1.-1./(Desaturation*(peak-newPeak)+1.);
return mix(color,vec3(newPeak),g);
}
vec3 CustomToneMapping(vec3 color){return color;}
`;var Ad="";var Td="";var bd=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif
`;var wd=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif
`;var Rd=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )
vUv=vec3(uv,1).xy;
#endif
#ifdef USE_MAP
vMapUv=(mapTransform*vec3(MAP_UV,1)).xy;
#endif
#ifdef USE_ALPHAMAP
vAlphaMapUv=(alphaMapTransform*vec3(ALPHAMAP_UV,1)).xy;
#endif
#ifdef USE_LIGHTMAP
vLightMapUv=(lightMapTransform*vec3(LIGHTMAP_UV,1)).xy;
#endif
#ifdef USE_AOMAP
vAoMapUv=(aoMapTransform*vec3(AOMAP_UV,1)).xy;
#endif
#ifdef USE_BUMPMAP
vBumpMapUv=(bumpMapTransform*vec3(BUMPMAP_UV,1)).xy;
#endif
#ifdef USE_NORMALMAP
vNormalMapUv=(normalMapTransform*vec3(NORMALMAP_UV,1)).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
vDisplacementMapUv=(displacementMapTransform*vec3(DISPLACEMENTMAP_UV,1)).xy;
#endif
#ifdef USE_EMISSIVEMAP
vEmissiveMapUv=(emissiveMapTransform*vec3(EMISSIVEMAP_UV,1)).xy;
#endif
#ifdef USE_METALNESSMAP
vMetalnessMapUv=(metalnessMapTransform*vec3(METALNESSMAP_UV,1)).xy;
#endif
#ifdef USE_ROUGHNESSMAP
vRoughnessMapUv=(roughnessMapTransform*vec3(ROUGHNESSMAP_UV,1)).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
vDiffuseRoughnessMapUv=(diffuseRoughnessMapTransform*vec3(DIFFUSE_ROUGHNESSMAP_UV,1)).xy;
#endif
#ifdef USE_ANISOTROPYMAP
vAnisotropyMapUv=(anisotropyMapTransform*vec3(ANISOTROPYMAP_UV,1)).xy;
#endif
#ifdef USE_CLEARCOATMAP
vClearcoatMapUv=(clearcoatMapTransform*vec3(CLEARCOATMAP_UV,1)).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
vClearcoatNormalMapUv=(clearcoatNormalMapTransform*vec3(CLEARCOAT_NORMALMAP_UV,1)).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
vClearcoatRoughnessMapUv=(clearcoatRoughnessMapTransform*vec3(CLEARCOAT_ROUGHNESSMAP_UV,1)).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
vIridescenceMapUv=(iridescenceMapTransform*vec3(IRIDESCENCEMAP_UV,1)).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
vIridescenceThicknessMapUv=(iridescenceThicknessMapTransform*vec3(IRIDESCENCE_THICKNESSMAP_UV,1)).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
vSheenColorMapUv=(sheenColorMapTransform*vec3(SHEEN_COLORMAP_UV,1)).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
vSheenRoughnessMapUv=(sheenRoughnessMapTransform*vec3(SHEEN_ROUGHNESSMAP_UV,1)).xy;
#endif
#ifdef USE_SPECULARMAP
vSpecularMapUv=(specularMapTransform*vec3(SPECULARMAP_UV,1)).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
vSpecularColorMapUv=(specularColorMapTransform*vec3(SPECULAR_COLORMAP_UV,1)).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
vSpecularIntensityMapUv=(specularIntensityMapTransform*vec3(SPECULAR_INTENSITYMAP_UV,1)).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
vTransmissionMapUv=(transmissionMapTransform*vec3(TRANSMISSIONMAP_UV,1)).xy;
#endif
#ifdef USE_THICKNESSMAP
vThicknessMapUv=(thicknessMapTransform*vec3(THICKNESSMAP_UV,1)).xy;
#endif
`;var Cd=`
#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
vec4 worldPosition=vec4(transformed,1.0);
#ifdef USE_BATCHING
worldPosition=batchingMatrix*worldPosition;
#endif
#ifdef USE_INSTANCING
worldPosition=instanceMatrix*worldPosition;
#endif
worldPosition=modelMatrix*worldPosition;
#endif
`;var Pd=`
varying vec2 vUv;
uniform mat3 uvTransform;
void main(){
vUv=(uvTransform*vec3(uv,1)).xy;
gl_Position=vec4(position.xy,1.0,1.0);
}
`,Ld=`
uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main(){
vec4 texColor=texture2D(t2D,vUv);
#ifdef DECODE_VIDEO_TEXTURE
texColor=vec4(mix(pow(texColor.rgb*0.9478672986+vec3(0.0521327014),vec3(2.4)),texColor.rgb*0.0773993808,vec3(lessThanEqual(texColor.rgb,vec3(0.04045)))),texColor.w);
#endif
texColor.rgb*=backgroundIntensity;
gl_FragColor=texColor;
#include <tonemapping_fragment>
#include <colorspace_fragment>
}
`;var Ud=`
varying vec3 vWorldDirection;
#include <common>
void main(){
vWorldDirection=transformDirection(position,modelMatrix);
#include <begin_vertex>
#include <project_vertex>
gl_Position.z=gl_Position.w;
}
`,Dd=`
uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main(){
vec4 texColor=textureCube(tCube,vec3(tFlip*vWorldDirection.x,vWorldDirection.yz));
gl_FragColor=texColor;
gl_FragColor.a*=opacity;
#include <tonemapping_fragment>
#include <colorspace_fragment>
}
`;var Fd=`
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main(){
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
vHighPrecisionZW=gl_Position.zw;
}
`,Id=`
#if DEPTH_PACKING == 3200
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
void main(){
vec4 diffuseColor=vec4(1.0);
#include <clipping_planes_fragment>
#if DEPTH_PACKING == 3200
diffuseColor.a=opacity;
#endif
#include <map_fragment>
#include <alphamap_fragment>
#include <alphatest_fragment>
#include <alphahash_fragment>
#include <logdepthbuf_fragment>
#ifdef USE_REVERSED_DEPTH_BUFFER
float fragCoordZ=vHighPrecisionZW[ 0 ]/vHighPrecisionZW[ 1 ];
#else
float fragCoordZ=0.5*vHighPrecisionZW[ 0 ]/vHighPrecisionZW[ 1 ]+0.5;
#endif
#if DEPTH_PACKING == 3200
gl_FragColor=vec4(vec3(1.0-fragCoordZ),opacity);
#elif DEPTH_PACKING == 3201
gl_FragColor=packDepthToRGBA(fragCoordZ);
#elif DEPTH_PACKING == 3202
gl_FragColor=vec4(packDepthToRGB(fragCoordZ),1.0);
#elif DEPTH_PACKING == 3203
gl_FragColor=vec4(packDepthToRG(fragCoordZ),0.0,1.0);
#endif
}
`;var Nd=`
#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main(){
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
vWorldPosition=worldPosition.xyz;
}
`,Od=`
#define DISTANCE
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
void main(){
vec4 diffuseColor=vec4(1.0);
#include <clipping_planes_fragment>
#include <map_fragment>
#include <alphamap_fragment>
#include <alphatest_fragment>
#include <alphahash_fragment>
float dist=length(vWorldPosition-referencePosition);
dist=(dist-nearDistance)/(farDistance-nearDistance);
dist=saturate(dist);
gl_FragColor=vec4(dist,0.0,0.0,1.0);
}
`;var Bd=`
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main(){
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
}
`,Gd=`
uniform vec3 diffuse;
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
void main(){
vec4 diffuseColor=vec4(diffuse,opacity);
#include <clipping_planes_fragment>
#include <logdepthbuf_fragment>
#include <map_fragment>
#include <color_fragment>
#include <alphamap_fragment>
#include <alphatest_fragment>
#include <alphahash_fragment>
#include <specularmap_fragment>
ReflectedLight reflectedLight=ReflectedLight(vec3(0.0),vec3(0.0),vec3(0.0),vec3(0.0));
#ifdef USE_LIGHTMAP
vec4 lightMapTexel=texture2D(lightMap,vLightMapUv);
reflectedLight.indirectDiffuse+=lightMapTexel.rgb*lightMapIntensity*RECIPROCAL_PI;
#else
reflectedLight.indirectDiffuse+=vec3(1.0);
#endif
#include <aomap_fragment>
reflectedLight.indirectDiffuse*=diffuseColor.rgb;
vec3 outgoingLight=reflectedLight.indirectDiffuse;
#include <envmap_fragment>
#include <opaque_fragment>
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
#include <premultiplied_alpha_fragment>
#include <dithering_fragment>
}
`;var zd=`
#define STANDARD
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
void main(){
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
vViewPosition=-mvPosition.xyz;
#include <worldpos_vertex>
#include <shadowmap_vertex>
#include <fog_vertex>
#ifdef USE_TRANSMISSION
vWorldPosition=worldPosition.xyz;
#endif
}
`,Vd=`
#define STANDARD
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
void main(){
vec4 diffuseColor=vec4(diffuse,opacity);
#include <clipping_planes_fragment>
ReflectedLight reflectedLight=ReflectedLight(vec3(0.0),vec3(0.0),vec3(0.0),vec3(0.0));
vec3 totalEmissiveRadiance=emissive;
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
vec3 totalDiffuse=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse;
vec3 totalSpecular=reflectedLight.directSpecular+reflectedLight.indirectSpecular;
#include <transmission_fragment>
vec3 outgoingLight=totalDiffuse+totalSpecular+totalEmissiveRadiance;
#ifdef USE_SHEEN
outgoingLight=outgoingLight+sheenSpecularDirect+sheenSpecularIndirect;
#endif
#ifdef USE_CLEARCOAT
float dotNVcc=saturate(dot(geometryClearcoatNormal,geometryViewDir));
vec3 Fcc=F_Schlick(material.clearcoatF0,material.clearcoatF90,dotNVcc);
outgoingLight=outgoingLight*(1.0-material.clearcoat*Fcc)+(clearcoatSpecularDirect+clearcoatSpecularIndirect)*material.clearcoat;
#endif
#include <opaque_fragment>
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
#include <premultiplied_alpha_fragment>
#include <dithering_fragment>
}
`;var $e={alphahash_fragment:Lu,alphahash_pars_fragment:Uu,alphamap_fragment:Du,alphamap_pars_fragment:Fu,alphatest_fragment:Iu,alphatest_pars_fragment:Nu,aomap_fragment:Ou,aomap_pars_fragment:Bu,batching_pars_vertex:Gu,batching_vertex:zu,begin_vertex:Vu,beginnormal_vertex:ku,bsdfs:Hu,iridescence_fragment:Wu,bumpmap_pars_fragment:Xu,clipping_planes_fragment:qu,clipping_planes_pars_fragment:Yu,clipping_planes_pars_vertex:Zu,clipping_planes_vertex:Ku,color_fragment:Ju,color_pars_fragment:$u,color_pars_vertex:Qu,color_vertex:ju,common:eh,defaultnormal_vertex:th,displacementmap_pars_vertex:ih,displacementmap_vertex:nh,emissivemap_fragment:rh,emissivemap_pars_fragment:oh,colorspace_fragment:sh,colorspace_pars_fragment:ah,envmap_fragment:lh,envmap_common_pars_fragment:ch,envmap_pars_fragment:fh,envmap_pars_vertex:uh,envmap_physical_pars_fragment:yh,envmap_vertex:hh,fog_vertex:dh,fog_pars_vertex:ph,fog_fragment:mh,fog_pars_fragment:xh,gradientmap_pars_fragment:gh,lightmap_pars_fragment:_h,lights_lambert_fragment:Mh,lights_lambert_pars_fragment:vh,lights_pars_begin:Sh,lights_toon_fragment:Eh,lights_toon_pars_fragment:Ah,lights_phong_fragment:Th,lights_phong_pars_fragment:bh,lights_physical_fragment:wh,lights_physical_pars_fragment:Rh,lights_fragment_begin:Ch,lights_fragment_maps:Ph,lights_fragment_end:Lh,lightprobes_pars_fragment:Uh,logdepthbuf_fragment:Dh,logdepthbuf_pars_fragment:Fh,logdepthbuf_pars_vertex:Ih,logdepthbuf_vertex:Nh,map_fragment:Oh,map_pars_fragment:Bh,map_particle_fragment:Gh,map_particle_pars_fragment:zh,metalnessmap_fragment:Vh,metalnessmap_pars_fragment:kh,morphinstance_vertex:Hh,morphcolor_vertex:Wh,morphnormal_vertex:Xh,morphtarget_pars_vertex:qh,morphtarget_vertex:Yh,normal_fragment_begin:Zh,normal_fragment_maps:Kh,normal_pars_fragment:Jh,normal_pars_vertex:$h,normal_vertex:Qh,normalmap_pars_fragment:jh,clearcoat_normal_fragment_begin:ed,clearcoat_normal_fragment_maps:td,clearcoat_pars_fragment:id,iridescence_pars_fragment:nd,opaque_fragment:rd,packing:od,premultiplied_alpha_fragment:sd,project_vertex:ad,dithering_fragment:ld,dithering_pars_fragment:cd,roughnessmap_fragment:fd,roughnessmap_pars_fragment:ud,shadowmap_pars_fragment:hd,shadowmap_pars_vertex:dd,shadowmap_vertex:pd,shadowmask_pars_fragment:md,skinbase_vertex:xd,skinning_pars_vertex:gd,skinning_vertex:_d,skinnormal_vertex:Md,specularmap_fragment:vd,specularmap_pars_fragment:Sd,tonemapping_fragment:yd,tonemapping_pars_fragment:Ed,transmission_fragment:Ad,transmission_pars_fragment:Td,uv_pars_fragment:bd,uv_pars_vertex:wd,uv_vertex:Rd,worldpos_vertex:Cd,background_vert:Pd,background_frag:Ld,backgroundCube_vert:"",backgroundCube_frag:"",cube_vert:Ud,cube_frag:Dd,depth_vert:Fd,depth_frag:Id,distance_vert:Nd,distance_frag:Od,equirect_vert:"",equirect_frag:"",linedashed_vert:"",linedashed_frag:"",meshbasic_vert:Bd,meshbasic_frag:Gd,meshlambert_vert:"",meshlambert_frag:"",meshmatcap_vert:"",meshmatcap_frag:"",meshnormal_vert:"",meshnormal_frag:"",meshphong_vert:"",meshphong_frag:"",meshphysical_vert:zd,meshphysical_frag:Vd,meshtoon_vert:"",meshtoon_frag:"",points_vert:"",points_frag:"",shadow_vert:"",shadow_frag:"",sprite_vert:"",sprite_frag:""};var Se={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}};var Di={basic:{uniforms:ei([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:ei([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:ei([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:ei([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:ei([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new De(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:ei([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:ei([Se.points,Se.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:ei([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:ei([Se.common,Se.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:ei([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:ei([Se.sprite,Se.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:ei([Se.common,Se.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:ei([Se.lights,Se.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Di.physical={uniforms:ei([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var il={r:0,b:0,g:0},w0=new ze,kd=new Ne;kd.set(-1,0,0,0,1,0,0,0,1);function Hd(n,e,t,i,r,o){let s=new De(0),a=r===!0?0:1,l,c,f=null,u=0,h=null,d=new WeakMap,m=null;function M(L){let A=L.isScene===!0?L.background:null;if(A&&A.isTexture){let p=A.mapping;(p===pi||p===Bi||p===Mr||p===vr)&&L.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=x(L):A=e.get(A)}return A}function x(L){let A=L.background,p=d.get(L);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(L,p));let _=L.backgroundBlurriness;if(p.texture!==A||p.version!==A.pmremVersion||p.blurriness!==_){let w=A.image;if(!(w&&(A.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;m===null&&(m=new tl(n)),p.renderTarget=m.fromTexture(A,_,p.renderTarget),p.texture!==A&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),A.addEventListener("dispose",p.onTextureDispose),p.texture=A),p.version=A.pmremVersion,p.blurriness=_}return p.renderTarget.texture}function g(L){let A=!1,p=M(L);p===null?T(s,a):p&&p.isColor&&(T(p,1),A=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(L,A){let p=M(A);p&&p.isCubeTexture?(c===void 0&&(c=new st(new ui(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:vn(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(w0.makeRotationFromEuler(A.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kd),c.material.toneMapped=Ke.getTransfer(p.colorSpace)!==xt,(f!==p||u!==p.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,f=p,u=p.version,h=n.toneMapping),c.layers.enableAll(),L.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new st(new Ut(2,2),new qt({name:"BackgroundMaterial",uniforms:vn(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(p.colorSpace)!==xt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(f!==p||u!==p.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,f=p,u=p.version,h=n.toneMapping),l.layers.enableAll(),L.unshift(l,l.geometry,l.material,0,0,null))}function T(L,A){L.getRGB(il,Ya(n)),t.buffers.color.setClear(il.r,il.g,il.b,A,o)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return s},setClearColor:function(L,A=1){s.set(L),a=A,T(s,a)},getClearAlpha:function(){return a},setClearAlpha:function(L){a=L,T(s,a)},render:g,addToRenderList:v,dispose:y}}function Wd(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),o=r,s=!1;function a(U,P,D,F,B){let q=!1,z=u(U,F,D,P);o!==z&&(o=z,c(o.object)),q=d(U,F,D,B),q&&m(U,F,D,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(q||s)&&(s=!1,y(U,P,D,F),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function f(U){return n.deleteVertexArray(U)}function u(U,P,D,F){let B=F.wireframe===!0,q=i[P.id];q===void 0&&(q={},i[P.id]=q);let z=U.isInstancedMesh===!0?U.id:0,Y=q[z];Y===void 0&&(Y={},q[z]=Y);let X=Y[D.id];X===void 0&&(X={},Y[D.id]=X);let H=X[B];return H===void 0&&(H=h(l()),X[B]=H),H}function h(U){let P=[],D=[],F=[];for(let B=0;B<t;B++)P[B]=0,D[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:F,object:U,attributes:{},index:null}}function d(U,P,D,F){let B=o.attributes,q=P.attributes,z=0,Y=D.getAttributes();for(let X in Y)if(Y[X].location>=0){let j=B[X],K=q[X];if(K===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(K=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(K=U.instanceColor)),j===void 0||j.attribute!==K||K&&j.data!==K.data)return!0;z++}return o.attributesNum!==z||o.index!==F}function m(U,P,D,F){let B={},q=P.attributes,z=0,Y=D.getAttributes();for(let X in Y)if(Y[X].location>=0){let j=q[X];j===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(j=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(j=U.instanceColor));let K={};K.attribute=j,j&&j.data&&(K.data=j.data),B[X]=K,z++}o.attributes=B,o.attributesNum=z,o.index=F}function M(){let U=o.newAttributes;for(let P=0,D=U.length;P<D;P++)U[P]=0}function x(U){g(U,0)}function g(U,P){let D=o.newAttributes,F=o.enabledAttributes,B=o.attributeDivisors;D[U]=1,F[U]===0&&(n.enableVertexAttribArray(U),F[U]=1),B[U]!==P&&(n.vertexAttribDivisor(U,P),B[U]=P)}function v(){let U=o.newAttributes,P=o.enabledAttributes;for(let D=0,F=P.length;D<F;D++)P[D]!==U[D]&&(n.disableVertexAttribArray(D),P[D]=0)}function T(U,P,D,F,B,q,z){z===!0?n.vertexAttribIPointer(U,P,D,B,q):n.vertexAttribPointer(U,P,D,F,B,q)}function y(U,P,D,F){M();let B=F.attributes,q=D.getAttributes(),z=P.defaultAttributeValues;for(let Y in q){let X=q[Y];if(X.location>=0){let H=B[Y];if(H===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(H=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(H=U.instanceColor)),H!==void 0){let j=H.normalized,K=H.itemSize,ue=e.get(H);if(ue===void 0)continue;let we=ue.buffer,Ve=ue.type,qe=ue.bytesPerElement,pt=Ve===n.INT||Ve===n.UNSIGNED_INT||H.gpuType===Sr;if(H.isInterleavedBufferAttribute){let Me=H.data,Ge=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,it=H.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let et=0;et<X.locationSize;et++)g(X.location+et,Me.meshPerAttribute);U.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let et=0;et<X.locationSize;et++)x(X.location+et);n.bindBuffer(n.ARRAY_BUFFER,we);for(let et=0;et<X.locationSize;et++)T(X.location+et,K/X.locationSize,Ve,j,Ge*qe,(it+K/X.locationSize*et)*qe,pt)}else{if(H.isInstancedBufferAttribute){for(let Me=0;Me<X.locationSize;Me++)g(X.location+Me,H.meshPerAttribute);U.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Me=0;Me<X.locationSize;Me++)x(X.location+Me);n.bindBuffer(n.ARRAY_BUFFER,we);for(let Me=0;Me<X.locationSize;Me++)T(X.location+Me,K/X.locationSize,Ve,j,K*qe,K/X.locationSize*Me*qe,pt)}}else if(z!==void 0){let j=z[Y];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(X.location,j);break;case 3:n.vertexAttrib3fv(X.location,j);break;case 4:n.vertexAttrib4fv(X.location,j);break;default:n.vertexAttrib1fv(X.location,j)}}}}v()}function L(){w();for(let U in i){let P=i[U];for(let D in P){let F=P[D];for(let B in F){let q=F[B];for(let z in q)f(q[z].object),delete q[z];delete F[B]}}delete i[U]}}function A(U){if(i[U.id]===void 0)return;let P=i[U.id];for(let D in P){let F=P[D];for(let B in F){let q=F[B];for(let z in q)f(q[z].object),delete q[z];delete F[B]}}delete i[U.id]}function p(U){for(let P in i){let D=i[P];for(let F in D){let B=D[F];if(B[U.id]===void 0)continue;let q=B[U.id];for(let z in q)f(q[z].object),delete q[z];delete B[U.id]}}}function _(U){for(let P in i){let D=i[P],F=U.isInstancedMesh===!0?U.id:0,B=D[F];if(B!==void 0){for(let q in B){let z=B[q];for(let Y in z)f(z[Y].object),delete z[Y];delete B[q]}delete D[F],Object.keys(D).length===0&&delete i[P]}}}function w(){b(),s=!0,o!==r&&(o=r,c(o.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:w,resetDefaultState:b,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfObject:_,releaseStatesOfProgram:p,initAttributes:M,enableAttribute:x,disableUnusedAttributes:v}}function Xd(n,e,t){let i;function r(l){i=l}function o(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function s(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),t.update(c,i,f))}function a(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let h=0;for(let d=0;d<f;d++)h+=c[d];t.update(h,i,1)}this.setMode=r,this.render=o,this.renderInstances=s,this.renderMultiDraw=a}function qd(n,e,t,i){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(p){return!(p!==mi&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let _=p===Ht&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==kt&&p!==Pt&&!_&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(Ue("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:y,maxSamples:L,samples:A}}function Yd(n){let e=this,t=null,i=0,r=!1,o=!1,s=new vi,a=new Ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||i!==0||r;return r=h,i=u.length,d},this.beginShadows=function(){o=!0,f(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,h){t=f(u,h,0)},this.setState=function(u,h,d){let m=u.clippingPlanes,M=u.clipIntersection,x=u.clipShadows,g=n.get(u);if(!r||m===null||m.length===0||o&&!x)o?f(null):c();else{let v=o?0:i,T=v*4,y=g.clippingState||null;l.value=y,y=f(m,h,T,d);for(let L=0;L!==T;++L)y[L]=t[L];g.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,h,d,m){let M=u!==null?u.length:0,x=null;if(M!==0){if(x=l.value,m!==!0||x===null){let g=d+M*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(x===null||x.length<g)&&(x=new Float32Array(g));for(let T=0,y=d;T!==M;++T,y+=4)s.copy(u[T]).applyMatrix4(v,a),s.normal.toArray(x,y),x[y+3]=s.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,x}}var Vn=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Jr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ui(5,5,5),o=new qt({name:"CubemapFromEquirect",uniforms:vn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wt,blending:Qi});o.uniforms.tEquirect.value=t;let s=new st(r,o),a=t.minFilter;return t.minFilter===Gi&&(t.minFilter=Ot),new zn(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let o=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(o)}};var nl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new zn(1,10,null),this._boxMesh=new st(new ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===pi||e.mapping===Bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,o=this._cubeCamera;r.material=i,o.renderTarget=e,o.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),o.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Mc(n,e,t){return new Vn(n,{minFilter:Gi,generateMipmaps:e,type:Ht,colorSpace:er,depthBuffer:t})}function po(n,e,t){return new qt({name:n,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:wt,blending:Qi,depthTest:!1,depthWrite:!1})}function Zd(n){return po(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kd(n){return po(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Jd=256,R0=3,C0=20,$d=256,Qd=16,P0=3,L0=new R,U0=new De,kn=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,o={}){let{size:s=256,position:a=L0}=o,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(U0));let x=new zn(i,r,f);return x.position.copy(a),x.update(l,e),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=m,e.background=M,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jd,Vf(e))}_fromTexture(e,t){e.mapping===pi||e.mapping===Bi?this._setSize(e.image.length===0?Jd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Mc(e,!1,!1),i=Math.log2(e)-R0;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Mc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=D0(),this._integrationMaterial=F0());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/Qd);for(let s=0;s<=i;s++){let a=n.lodToRoughness(s,i);if(s>i-P0)o.roughness.value=a,this._cubeMapGenerator.render(e,s,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/($d*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._cubeMapGenerator.render(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=I0());let i=this._blurMaterial,r=i.uniforms,o=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=o.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(o,0,i)}};function D0(){return po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$d}u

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
	`)}function F0(){return po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qd}},`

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
	`)}function I0(){return po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${C0}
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
	`)}function jd(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,d=!1){return h==null?null:d?s(h):o(h)}function o(h){if(h&&h.isTexture){let d=h.mapping;if(d===Mr||d===vr)if(e.has(h)){let m=e.get(h).texture;return a(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let M=new Vn(m.height);return M.fromEquirectangularTexture(n,h),e.set(h,M),h.addEventListener("dispose",c),a(M.texture,h.mapping)}else return null}}return h}function s(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,m=d===Mr||d===vr,M=d===pi||d===Bi;if(m||M){let x=t.get(h),g=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new kn(n)),x=m?i.fromEquirectangular(h,x):i.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),x.texture;if(x!==void 0)return x.texture;{let v=h.image;return m&&v&&v.height>0||M&&v&&l(v)?(i===null&&(i=new kn(n)),x=m?i.fromEquirectangular(h):i.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),h.addEventListener("dispose",f),x.texture):null}}}return h}function a(h,d){return d===Mr?h.mapping=pi:d===vr&&(h.mapping=Bi),h}function l(h){let d=0,m=6;for(let M=0;M<m;M++)h[M]!==void 0&&d++;return d===m}function c(h){let d=h.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(h){let d=h.target;d.removeEventListener("dispose",f);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:u}}function ep(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&li("WebGLRenderer: "+i+" extension not supported."),r}}}function tp(n,e,t,i){let r={},o=new WeakMap,s=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let x in m.attributes)e.remove(m.attributes[x]);m.removeEventListener("dispose",a),delete r[m.id],s.unregister(m);let M=o.get(m);M&&(e.remove(M),o.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,M){return r[M.id]!==void 0||(M.addEventListener("dispose",a),r[M.id]=new WeakRef(M),s.register(M,M.id,M),t.memory.geometries++),M}function f(m){let M=m.attributes;for(let x in M)e.update(M[x],n.ARRAY_BUFFER)}function u(m){let M=m.index,x=m.attributes.position,g=0;if(x===void 0)return;let v=M!==null?M.count:x.count-1,T=x.count>=65535?ar:sr,y=new T(Math.ceil(v/3)*6,1),L=y.array;if(M!==null){let p=M.array;g=M.version;for(let _=0,w=0;_<v;_+=3){let b=p[_+0],U=p[_+1],P=p[_+2];L[w++]=b,L[w++]=U,L[w++]=U,L[w++]=P,L[w++]=P,L[w++]=b}}else{g=x.version;for(let p=0,_=0;p<v;p+=3){let w=p+0,b=p+1,U=p+2;L[_++]=w,L[_++]=b,L[_++]=b,L[_++]=U,L[_++]=U,L[_++]=w}}y.version=g;let A=o.get(m);A&&e.remove(A),o.set(m,y)}function h(m){let M=o.get(m);if(M){let x=m.index;x!==null&&M.version<x.version&&u(m)}else u(m);return o.get(m)}function d(){for(let m in r){let M=r[m].deref();M!==void 0&&l(M)}}return{get:c,update:f,getWireframeAttribute:h,dispose:d}}function ip(n,e,t){let i;function r(u){i=u}let o,s;function a(u){o=u.type,s=u.bytesPerElement}function l(u,h){n.drawElements(i,h,o,u*s),t.update(h,i,1)}function c(u,h,d){d!==0&&(n.drawElementsInstanced(i,h,o,u*s,d),t.update(h,i,d))}function f(u,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,o,u,0,d);let M=0;for(let x=0;x<d;x++)M+=h[x];t.update(M,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function np(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,s,a){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:ot("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function rp(n,e,t){let i=new WeakMap,r=new dt;function o(s,a,l){let c=s.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,h=i.get(a);if(h===void 0||h.count!==u){let w=function(){p.dispose(),i.delete(a),a.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],T=0;d===!0&&(T=1),m===!0&&(T=2),M===!0&&(T=3);let y=a.attributes.position.count*T,L=1;y>e.maxTextureSize&&(L=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*L*4*u),p=new Nr(A,y,L,u);p.type=Pt,p.needsUpdate=!0;let _=T*4;for(let b=0;b<u;b++){let U=x[b],P=g[b],D=v[b],F=y*L*4*b;for(let B=0;B<U.count;B++){let q=B*_;d===!0&&(r.fromBufferAttribute(U,B),A[F+q+0]=r.x,A[F+q+1]=r.y,A[F+q+2]=r.z,A[F+q+3]=0),m===!0&&(r.fromBufferAttribute(P,B),A[F+q+4]=r.x,A[F+q+5]=r.y,A[F+q+6]=r.z,A[F+q+7]=0),M===!0&&(r.fromBufferAttribute(D,B),A[F+q+8]=r.x,A[F+q+9]=r.y,A[F+q+10]=r.z,A[F+q+11]=D.itemSize===4?r.w:1)}}h={count:u,texture:p,size:new te(y,L)},i.set(a,h),a.addEventListener("dispose",w)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let d=0;for(let M=0;M<c.length;M++)d+=c[M];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:o}}function op(n,e,t,i,r){let o=new WeakMap;function s(c){let f=r.render.frame,u=c.geometry,h=e.get(c,u);if(o.get(h)!==f&&(e.update(h),o.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),o.get(c)!==f&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),o.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;o.get(d)!==f&&(d.update(),o.set(d,f))}return h}function a(){o=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:s,dispose:a}}var N0={[Hs]:"LINEAR_TONE_MAPPING",[Ws]:"REINHARD_TONE_MAPPING",[Xs]:"CINEON_TONE_MAPPING",[qs]:"ACES_FILMIC_TONE_MAPPING",[Zs]:"AGX_TONE_MAPPING",[_r]:"NEUTRAL_TONE_MAPPING",[Ys]:"CUSTOM_TONE_MAPPING"};function sp(n,e,t,i,r,o){let s=new fi(e,t,{type:n,depthBuffer:r,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,f=new je;f.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ct([0,2,0,0,2,0],2));let u=new Za({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new st(f,u),d=new co(-1,1,1,-1,0,1),m=null,M=null,x=!1,g,v=null,T=[],y=!1,L=performance.now();this.setSize=function(A,p){s.setSize(A,p),a!==null&&a.setSize(A,p),l!==null&&l.setSize(A,p);for(let _=0;_<T.length;_++){let w=T[_];w.setSize&&w.setSize(A,p)}},this.setEffects=function(A){T=A,y=T.length>0&&T[0].isRenderPass===!0;let p=s.width,_=s.height;T.length>0&&a===null&&(a=new fi(p,_,{type:Ht,depthBuffer:!1,stencilBuffer:!1}),l=new fi(p,_,{type:Ht,depthBuffer:!1,stencilBuffer:!1}));let w=r===!0&&T.some(b=>b.needsDepthTexture===!0);w!==(s.depthTexture!==null)&&(w===!0&&c===null&&(c=new Zi(p,_),o===!0&&(c.format=wi,c.type=un)),s.dispose(),s.depthTexture=w?c:null,s.resolveDepthBuffer=w,s.storeMultisampledDepthBuffer=w);for(let b=0;b<T.length;b++){let U=T[b];U.setSize&&U.setSize(p,_),w&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(A,p){if(x||A.toneMapping===di&&T.length===0)return!1;if(v=p,p!==null){let _=p.width,w=p.height;(s.width!==_||s.height!==w)&&this.setSize(_,w)}return y===!1&&A.setRenderTarget(s),g=A.toneMapping,A.toneMapping=di,!0},this.hasRenderPass=function(){return y},this.end=function(A){A.toneMapping=g,x=!0;let p=performance.now(),_=(p-L)/1e3;L=p;let w=s,b=a;for(let U=0;U<T.length;U++){let P=T[U];P.enabled!==!1&&(P.render(A,b,w,_),P.needsSwap!==!1&&(w=b,b=b===a?l:a))}if(m!==A.outputColorSpace||M!==A.toneMapping){m=A.outputColorSpace,M=A.toneMapping,u.defines={},Ke.getTransfer(m)===xt&&(u.defines.SRGB_TRANSFER="");let U=N0[M];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=w.texture,A.setRenderTarget(v),A.render(h,d),v=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){s.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),u.dispose()}}var dp=new Bt,pp=new Zi(1,1),mp=new $r(1),xp=new Nr,gp=new ua,_p=new Jr,ap=[],lp=[],cp=new Float32Array(16),fp=new Float32Array(9),up=new Float32Array(4);function mo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,o=ap[r];if(o===void 0&&(o=new Float32Array(r),ap[r]=o),e!==0){i.toArray(o,0);for(let s=1,a=0;s!==e;++s)a+=t,n[s].toArray(o,a)}return o}function Gt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function rl(n,e){let t=lp[e];t===void 0&&(t=new Int32Array(e),lp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function O0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function B0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2fv(this.addr,e),zt(t,e)}}function G0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;n.uniform3fv(this.addr,e),zt(t,e)}}function z0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4fv(this.addr,e),zt(t,e)}}function V0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Gt(t,i))return;up.set(i),n.uniformMatrix2fv(this.addr,!1,up),zt(t,i)}}function k0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Gt(t,i))return;fp.set(i),n.uniformMatrix3fv(this.addr,!1,fp),zt(t,i)}}function H0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Gt(t,i))return;cp.set(i),n.uniformMatrix4fv(this.addr,!1,cp),zt(t,i)}}function W0(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function X0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2iv(this.addr,e),zt(t,e)}}function q0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3iv(this.addr,e),zt(t,e)}}function Y0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4iv(this.addr,e),zt(t,e)}}function Z0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function K0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2uiv(this.addr,e),zt(t,e)}}function J0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3uiv(this.addr,e),zt(t,e)}}function $0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4uiv(this.addr,e),zt(t,e)}}function ol(n){return n.version===0&&(n.compareFunction=oa,n.needsUpdate=!0),n}function Q0(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_2D_SHADOW?o=ol(pp):o=dp,t.setTexture2D(e||o,r)}function j0(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||gp,r)}function ex(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_CUBE_SHADOW?o=ol(mp):o=_p,t.setTextureCube(e||o,r)}function tx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||xp,r)}function ix(n){switch(n){case 5126:return O0;case 35664:return B0;case 35665:return G0;case 35666:return z0;case 35674:return V0;case 35675:return k0;case 35676:return H0;case 5124:case 35670:return W0;case 35667:case 35671:return X0;case 35668:case 35672:return q0;case 35669:case 35673:return Y0;case 5125:return Z0;case 36294:return K0;case 36295:return J0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return tx}}function nx(n,e){n.uniform1fv(this.addr,e)}function rx(n,e){let t=mo(e,this.size,2);n.uniform2fv(this.addr,t)}function ox(n,e){let t=mo(e,this.size,3);n.uniform3fv(this.addr,t)}function sx(n,e){let t=mo(e,this.size,4);n.uniform4fv(this.addr,t)}function ax(n,e){let t=mo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function lx(n,e){let t=mo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function cx(n,e){let t=mo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function fx(n,e){n.uniform1iv(this.addr,e)}function ux(n,e){n.uniform2iv(this.addr,e)}function hx(n,e){n.uniform3iv(this.addr,e)}function dx(n,e){n.uniform4iv(this.addr,e)}function px(n,e){n.uniform1uiv(this.addr,e)}function mx(n,e){n.uniform2uiv(this.addr,e)}function xx(n,e){n.uniform3uiv(this.addr,e)}function gx(n,e){n.uniform4uiv(this.addr,e)}function _x(n,e,t){let i=this.cache,r=e.length,o=rl(t,r);Gt(i,o)||(n.uniform1iv(this.addr,o),zt(i,o));let s;this.type===n.SAMPLER_2D_SHADOW?s=ol(pp):s=dp;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||s,o[a])}function Mx(n,e,t){let i=this.cache,r=e.length,o=rl(t,r);Gt(i,o)||(n.uniform1iv(this.addr,o),zt(i,o));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||gp,o[s])}function vx(n,e,t){let i=this.cache,r=e.length,o=rl(t,r);Gt(i,o)||(n.uniform1iv(this.addr,o),zt(i,o));let s;this.type===n.SAMPLER_CUBE_SHADOW?s=ol(mp):s=_p;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||s,o[a])}function Sx(n,e,t){let i=this.cache,r=e.length,o=rl(t,r);Gt(i,o)||(n.uniform1iv(this.addr,o),zt(i,o));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||xp,o[s])}function yx(n){switch(n){case 5126:return nx;case 35664:return rx;case 35665:return ox;case 35666:return sx;case 35674:return ax;case 35675:return lx;case 35676:return cx;case 5124:case 35670:return fx;case 35667:case 35671:return ux;case 35668:case 35672:return hx;case 35669:case 35673:return dx;case 5125:return px;case 36294:return mx;case 36295:return xx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return _x;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return Sx}}var Sc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ix(t.type)}},yc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yx(t.type)}},Ec=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let o=0,s=r.length;o!==s;++o){let a=r[o];a.setValue(e,t[a.id],i)}}},vc=/(\w+)(\])?(\[|\.)?/g;function hp(n,e){n.seq.push(e),n.map[e.id]=e}function Ex(n,e,t){let i=n.name,r=i.length;for(vc.lastIndex=0;;){let o=vc.exec(i),s=vc.lastIndex,a=o[1],l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&s+2===r){hp(t,c===void 0?new Sc(a,n,e):new yc(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Ec(a),hp(t,u)),t=u}}}var Hn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let a=e.getActiveUniform(t,s),l=e.getUniformLocation(t,a.name);Ex(a,l,this)}let r=[],o=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):o.push(s);r.length>0&&(this.seq=r.concat(o))}setValue(e,t,i,r){let o=this.map[t];o!==void 0&&o.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let o=0,s=t.length;o!==s;++o){let a=t[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,o=e.length;r!==o;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Ac(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Ax=37297,Tx=0;function bx(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let s=r;s<o;s++){let a=s+1;i.push(`${a===e?">":" "} ${a}: ${t[s]}`)}return i.join(`
`)}var Mp=new Ne;function wx(n){Ke._getMatrix(Mp,Ke.workingColorSpace,n);let e=`mat3( ${Mp.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(n)){case tr:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function vp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),o=(n.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";let s=/ERROR: 0:(\d+)/.exec(o);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+o+`

`+bx(n.getShaderSource(e),a)}else return o}function Rx(n,e){let t=wx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cx={[Hs]:"Linear",[Ws]:"Reinhard",[Xs]:"Cineon",[qs]:"ACESFilmic",[Zs]:"AgX",[_r]:"Neutral",[Ys]:"Custom"};function Px(n,e){let t=Cx[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sl=new R;function Lx(){Ke.getLuminanceCoefficients(sl);let n=sl.x.toFixed(4),e=sl.y.toFixed(4),t=sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ux(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bs).join(`
`)}function Dx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Fx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let o=n.getActiveAttrib(e,r),s=o.name,a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[s]={type:o.type,location:n.getAttribLocation(e,s),locationSize:a}}return t}function bs(n){return n!==""}function Sp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function yp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tc(n){return n.replace(Ix,Nx)}function Nx(n,e){let t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Tc(t)}var Ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ep(n){return n.replace(Ox,Bx)}function Bx(n,e,t,i){let r="";for(let o=parseInt(e);o<parseInt(t);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function Ap(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Gx={[wn]:"SHADOWMAP_TYPE_PCF",[$n]:"SHADOWMAP_TYPE_VSM"};function zx(n){return Gx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Vx={[Bi]:"ENVMAP_MODE_REFRACTION"};function kx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Vx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hx={[ks]:"ENVMAP_BLENDING_MULTIPLY",[yf]:"ENVMAP_BLENDING_MIX",[Ef]:"ENVMAP_BLENDING_ADD"};function Wx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Hx[n.combine]||"ENVMAP_BLENDING_NONE"}function Tp(n,e,t,i){let r=n.getContext(),o=t.defines,s=t.vertexShader,a=t.fragmentShader,l=zx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=kx(t),u=Wx(t),h=Ux(t),d=Dx(o),m=r.createProgram(),M,x,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(bs).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(bs).join(`
`),x.length>0&&(x+=`
`)):(M=[Ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bs).join(`
`),x=[Ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?$e.tonemapping_pars_fragment:"",t.toneMapping!==di?Px("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Rx("linearToOutputTexel",t.outputColorSpace),Lx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bs).join(`
`)),s=Tc(s),s=Sp(s,t),s=yp(s,t),a=Tc(a),a=Sp(a,t),a=yp(a,t),s=Ep(s),a=Ep(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",t.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let v=g+M+s,T=g+x+a,y=Ac(r,r.VERTEX_SHADER,v),L=Ac(r,r.FRAGMENT_SHADER,T);r.attachShader(m,y),r.attachShader(m,L),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function A(b){if(n.debug.checkShaderErrors){let U=r.getProgramInfoLog(m)||"",P=r.getShaderInfoLog(y)||"",D=r.getShaderInfoLog(L)||"",F=U.trim(),B=P.trim(),q=D.trim(),z=!0,Y=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,y,L);else{let X=vp(r,y,"vertex"),H=vp(r,L,"fragment");ot("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+F+`
`+X+`
`+H)}else F!==""?Ue("WebGLProgram: Program Info Log:",F):(B===""||q==="")&&(Y=!1);Y&&(b.diagnostics={runnable:z,programLog:F,vertexShader:{log:B,prefix:M},fragmentShader:{log:q,prefix:x}})}r.deleteShader(y),r.deleteShader(L),p=new Hn(r,m),_=Fx(r,m)}let p;this.getUniforms=function(){return p===void 0&&A(this),p};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(m,Ax)),w},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tx++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=L,this}var Xx=0,al=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new bc(e),t.set(e,i)),i}},bc=class{constructor(e){this.id=Xx++,this.code=e,this.usedTimes=0}};function qx(n){return n===gi||n===Qn||n===jn}function bp(n,e,t,i,r,o){let s=new Br,a=new al,l=new Set,c=[],f=new Map,u=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,_,w,b,U,P){let D=b.fog,F=U.geometry,B=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?b.environment:null,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,z=e.get(p.envMap||B,q),Y=h[p.type],X=i.precision;p.precision!==null&&(X=i.getMaxPrecision(p.precision),X!==p.precision&&Ue("WebGLProgram.getParameters:",p.precision,"not supported, using",X,"instead."));let H=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,j=H!==void 0?H.length:0,K=0;F.morphAttributes.position!==void 0&&(K=1),F.morphAttributes.normal!==void 0&&(K=2),F.morphAttributes.color!==void 0&&(K=3);let ue,we,Ve,qe;if(Y){let Ee=Di[Y];ue=Ee.vertexShader,we=Ee.fragmentShader}else{ue=p.vertexShader,we=p.fragmentShader;let Ee=a.getVertexShaderStage(p),rt=a.getFragmentShaderStage(p);a.update(p,Ee,rt),Ve=Ee.id,qe=rt.id}let pt=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),Ge=U.isInstancedMesh===!0,it=U.isBatchedMesh===!0,et=!!p.map,ut=!!p.matcap,Tt=!!z,ae=Tt&&z.isPMREMTexture===!0,de=!!p.aoMap,le=!!p.lightMap,be=!!p.bumpMap&&p.wireframe===!1,pe=!!p.normalMap,Oe=!!p.displacementMap,Le=!!p.emissiveMap,Je=!!p.metalnessMap,nt=!!p.roughnessMap,ht=p.anisotropy>0,N=p.clearcoat>0,Ae=p.diffuseRoughness>0,ne=p.dispersion>0,He=p.retroreflectivity>0,ie=p.iridescence>0,Mt=p.sheen>0,Fe=p.transmission>0,Ye=ht&&!!p.anisotropyMap,C=N&&!!p.clearcoatMap,S=N&&!!p.clearcoatNormalMap,V=N&&!!p.clearcoatRoughnessMap,re=Ae&&!!p.diffuseRoughnessMap,ee=ie&&!!p.iridescenceMap,he=ie&&!!p.iridescenceThicknessMap,xe=Mt&&!!p.sheenColorMap,$=Mt&&!!p.sheenRoughnessMap,Q=!!p.specularMap,me=!!p.specularColorMap,Re=!!p.specularIntensityMap,I=Fe&&!!p.transmissionMap,J=Fe&&!!p.thicknessMap,oe=!!p.gradientMap,fe=!!p.alphaMap,ve=p.alphaTest>0,ye=!!p.alphaHash,We=!!p.extensions,se=di;p.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(se=n.toneMapping);let tt=ae?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Be={shaderID:Y,shaderType:p.type,shaderName:p.name,vertexShader:ue,fragmentShader:we,defines:p.defines,customVertexShaderID:Ve,customFragmentShaderID:qe,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:X,batching:it,batchingColor:it&&U._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&U.instanceColor!==null,instancingMorph:Ge&&U.morphTexture!==null,outputColorSpace:pt===null?n.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:et,matcap:ut,envMap:Tt,envMapMode:Tt&&z.mapping,envMapPMREM:ae,envMapMaxLod:ae?tt.length-1:null,envMapSize:ae?tt[0].width:null,aoMap:de,lightMap:le,bumpMap:be,normalMap:pe,displacementMap:Oe,emissiveMap:Le,normalMapObjectSpace:pe&&p.normalMapType===bf,normalMapTangentSpace:pe&&p.normalMapType===cs,packedNormalMap:pe&&p.normalMapType===cs&&qx(p.normalMap.format),metalnessMap:Je,roughnessMap:nt,anisotropy:ht,anisotropyMap:Ye,clearcoat:N,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:V,diffuseRoughness:Ae,diffuseRoughnessMap:re,dispersion:ne,retroreflection:He,iridescence:ie,iridescenceMap:ee,iridescenceThicknessMap:he,sheen:Mt,sheenColorMap:xe,sheenRoughnessMap:$,specularMap:Q,specularColorMap:me,specularIntensityMap:Re,transmission:Fe,transmissionMap:I,thicknessMap:J,gradientMap:oe,opaque:p.transparent===!1&&p.blending===Rn&&p.alphaToCoverage===!1,alphaMap:fe,alphaTest:ve,alphaHash:ye,combine:p.combine,mapUv:et&&d(p.map.channel),aoMapUv:de&&d(p.aoMap.channel),lightMapUv:le&&d(p.lightMap.channel),bumpMapUv:be&&d(p.bumpMap.channel),normalMapUv:pe&&d(p.normalMap.channel),displacementMapUv:Oe&&d(p.displacementMap.channel),emissiveMapUv:Le&&d(p.emissiveMap.channel),metalnessMapUv:Je&&d(p.metalnessMap.channel),roughnessMapUv:nt&&d(p.roughnessMap.channel),anisotropyMapUv:Ye&&d(p.anisotropyMap.channel),clearcoatMapUv:C&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:he&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(p.sheenRoughnessMap.channel),specularMapUv:Q&&d(p.specularMap.channel),specularColorMapUv:me&&d(p.specularColorMap.channel),specularIntensityMapUv:Re&&d(p.specularIntensityMap.channel),transmissionMapUv:I&&d(p.transmissionMap.channel),thicknessMapUv:J&&d(p.thicknessMap.channel),alphaMapUv:fe&&d(p.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(pe||ht),vertexNormals:!!F.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!F.attributes.uv&&(et||fe),fog:!!D,useFog:p.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||F.attributes.normal===void 0&&pe===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Me,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:K,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:et&&p.map.isVideoTexture===!0&&Ke.getTransfer(p.map.colorSpace)===xt,decodeVideoTextureEmissive:Le&&p.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(p.emissiveMap.colorSpace)===xt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===ri,flipSided:p.side===wt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:We&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&p.extensions.multiDraw===!0||it)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function M(p){let _=[];if(p.shaderID?_.push(p.shaderID):(_.push(p.customVertexShaderID),_.push(p.customFragmentShaderID)),p.defines!==void 0)for(let w in p.defines)_.push(w),_.push(p.defines[w]);return p.isRawShaderMaterial===!1&&(x(_,p),g(_,p)),_.push(p.customProgramCacheKey),_.join()}function x(p,_){p.push(_.precision),p.push(_.outputColorSpace),p.push(_.envMapMode),p.push(_.envMapPMREM),p.push(_.envMapMaxLod),p.push(_.envMapSize),p.push(_.mapUv),p.push(_.alphaMapUv),p.push(_.lightMapUv),p.push(_.aoMapUv),p.push(_.bumpMapUv),p.push(_.normalMapUv),p.push(_.displacementMapUv),p.push(_.emissiveMapUv),p.push(_.metalnessMapUv),p.push(_.roughnessMapUv),p.push(_.anisotropyMapUv),p.push(_.clearcoatMapUv),p.push(_.clearcoatNormalMapUv),p.push(_.clearcoatRoughnessMapUv),p.push(_.diffuseRoughnessMapUv),p.push(_.iridescenceMapUv),p.push(_.iridescenceThicknessMapUv),p.push(_.sheenColorMapUv),p.push(_.sheenRoughnessMapUv),p.push(_.specularMapUv),p.push(_.specularColorMapUv),p.push(_.specularIntensityMapUv),p.push(_.transmissionMapUv),p.push(_.thicknessMapUv),p.push(_.combine),p.push(_.fogExp2),p.push(_.sizeAttenuation),p.push(_.morphTargetsCount),p.push(_.numSunLights),p.push(_.numDirLights),p.push(_.numPointLights),p.push(_.numSpotLights),p.push(_.numSpotLightMaps),p.push(_.numHemiLights),p.push(_.numRectAreaLights),p.push(_.numSunLightShadows),p.push(_.numDirLightShadows),p.push(_.numPointLightShadows),p.push(_.numSpotLightShadows),p.push(_.numSpotLightShadowsWithMaps),p.push(_.numLightProbeGrids),p.push(_.shadowMapType),p.push(_.toneMapping),p.push(_.numClippingPlanes),p.push(_.numClipIntersection),p.push(_.depthPacking)}function g(p,_){s.disableAll(),_.instancing&&s.enable(0),_.instancingColor&&s.enable(1),_.instancingMorph&&s.enable(2),_.matcap&&s.enable(3),_.envMap&&s.enable(4),_.normalMapObjectSpace&&s.enable(5),_.normalMapTangentSpace&&s.enable(6),_.clearcoat&&s.enable(7),_.iridescence&&s.enable(8),_.alphaTest&&s.enable(9),_.vertexColors&&s.enable(10),_.vertexAlphas&&s.enable(11),_.vertexUv1s&&s.enable(12),_.vertexUv2s&&s.enable(13),_.vertexUv3s&&s.enable(14),_.vertexTangents&&s.enable(15),_.anisotropy&&s.enable(16),_.alphaHash&&s.enable(17),_.batching&&s.enable(18),_.dispersion&&s.enable(19),_.retroreflection&&s.enable(24),_.diffuseRoughness&&s.enable(25),_.batchingColor&&s.enable(20),_.gradientMap&&s.enable(21),_.packedNormalMap&&s.enable(22),_.vertexNormals&&s.enable(23),p.push(s.mask),s.disableAll(),_.fog&&s.enable(0),_.useFog&&s.enable(1),_.flatShading&&s.enable(2),_.logarithmicDepthBuffer&&s.enable(3),_.reversedDepthBuffer&&s.enable(4),_.skinning&&s.enable(5),_.morphTargets&&s.enable(6),_.morphNormals&&s.enable(7),_.morphColors&&s.enable(8),_.premultipliedAlpha&&s.enable(9),_.shadowMapEnabled&&s.enable(10),_.doubleSided&&s.enable(11),_.flipSided&&s.enable(12),_.useDepthPacking&&s.enable(13),_.dithering&&s.enable(14),_.transmission&&s.enable(15),_.sheen&&s.enable(16),_.opaque&&s.enable(17),_.pointsUvs&&s.enable(18),_.decodeVideoTexture&&s.enable(19),_.decodeVideoTextureEmissive&&s.enable(20),_.alphaToCoverage&&s.enable(21),_.numLightProbeGrids>0&&s.enable(22),_.hasPositionAttribute&&s.enable(23),p.push(s.mask)}function v(p){let _=h[p.type],w;if(_){let b=Di[_];w=yu.clone(b.uniforms)}else w=p.uniforms;return w}function T(p,_){let w=f.get(_);return w!==void 0?++w.usedTimes:(w=new Tp(n,_,p,r),c.push(w),f.set(_,w)),w}function y(p){if(--p.usedTimes===0){let _=c.indexOf(p);c[_]=c[c.length-1],c.pop(),f.delete(p.cacheKey),p.destroy()}}function L(p){a.remove(p)}function A(){a.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:v,acquireProgram:T,releaseProgram:y,releaseShaderCache:L,programs:c,dispose:A}}function wp(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function i(s){n.delete(s)}function r(s,a,l){n.get(s)[a]=l}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:o}}function Yx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Rp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Cp(){let n=[],e=0,t=[],i=[],r=[];function o(){e=0,t.length=0,i.length=0,r.length=0}function s(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,m,M,x,g){let v=n[e];return v===void 0?(v={id:h.id,object:h,geometry:d,material:m,materialVariant:s(h),groupOrder:M,renderOrder:h.renderOrder,z:x,group:g},n[e]=v):(v.id=h.id,v.object=h,v.geometry=d,v.material=m,v.materialVariant=s(h),v.groupOrder=M,v.renderOrder=h.renderOrder,v.z=x,v.group=g),e++,v}function l(h,d,m,M,x,g,v){v.reversedDepth===!0&&(x=-x);let T=a(h,d,m,M,x,g);m.transmission>0?i.push(T):m.transparent===!0?r.push(T):t.push(T)}function c(h,d,m,M,x,g){let v=a(h,d,m,M,x,g);m.transmission>0?i.unshift(v):m.transparent===!0?r.unshift(v):t.unshift(v)}function f(h,d){t.length>1&&t.sort(h||Yx),i.length>1&&i.sort(d||Rp),r.length>1&&r.sort(d||Rp)}function u(){for(let h=e,d=n.length;h<d;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:o,push:l,unshift:c,finish:u,sort:f}}function Pp(){let n=new WeakMap;function e(i,r){let o=n.get(i),s;return o===void 0?(s=new Cp,n.set(i,[s])):r>=o.length?(s=new Cp,o.push(s)):s=o[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function Zx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new De};break;case"SpotLight":t={position:new R,direction:new R,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new R,halfWidth:new R,halfHeight:new R};break}return n[e.id]=t,t}}}function Kx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Jx=0;function $x(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Lp(n){let e=new Zx,t=Kx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new R,o=new ze,s=new ze;function a(c){let f=0,u=0,h=0,d=0,m=0,M=0,x=0,g=0,v=0,T=0,y=0,L=0,A=0,p=0,_=0,w=0;c.sort($x);for(let U=0,P=c.length;U<P;U++){let D=c[U],F=D.color,B=D.intensity,q=D.distance,z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===gi?z=D.shadow.map.texture:z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)f+=F.r*B,u+=F.g*B,h+=F.b*B;else if(D.isSunLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,H=t.get(D);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[m]=H,i.sunShadowMap[m]=z;let j=X.getViewportCount();for(let K=0;K<j;K++)i.sunShadowMatrix[M+K]=X.getMatrix(K),i.sunShadowCascade[M+K]=X._cascadeData[K];M+=j,m++}i.sun[d]=Y,d++}else if(D.isDirectionalLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,H=t.get(D);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,i.directionalShadow[x]=H,i.directionalShadowMap[x]=z,i.directionalShadowMatrix[x]=D.shadow.matrix,L++}i.directional[x]=Y,x++}else if(D.isSpotLight){let Y=e.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(F).multiplyScalar(B),Y.distance=q,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,i.spot[v]=Y;let X=D.shadow;if(D.map&&(i.spotLightMap[_]=D.map,_++,X.updateMatrices(D),D.castShadow&&w++),i.spotLightMatrix[v]=X.matrix,D.castShadow){let H=t.get(D);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=z,p++}v++}else if(D.isRectAreaLight){let Y=e.get(D);Y.color.copy(F).multiplyScalar(B),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),i.rectArea[T]=Y,T++}else if(D.isPointLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let X=D.shadow,H=t.get(D);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,H.shadowCameraNear=X.camera.near,H.shadowCameraFar=X.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=D.shadow.matrix,A++}i.point[g]=Y,g++}else if(D.isHemisphereLight){let Y=e.get(D);Y.skyColor.copy(D.color).multiplyScalar(B),Y.groundColor.copy(D.groundColor).multiplyScalar(B),i.hemi[y]=Y,y++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=h;let b=i.hash;(b.sunLength!==d||b.directionalLength!==x||b.pointLength!==g||b.spotLength!==v||b.rectAreaLength!==T||b.hemiLength!==y||b.numSunShadows!==m||b.numDirectionalShadows!==L||b.numPointShadows!==A||b.numSpotShadows!==p||b.numSpotMaps!==_)&&(i.sun.length=d,i.directional.length=x,i.spot.length=v,i.rectArea.length=T,i.point.length=g,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.directionalShadowMatrix.length=L,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+_-w,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=w,b.sunLength=d,b.directionalLength=x,b.pointLength=g,b.spotLength=v,b.rectAreaLength=T,b.hemiLength=y,b.numSunShadows=m,b.numDirectionalShadows=L,b.numPointShadows=A,b.numSpotShadows=p,b.numSpotMaps=_,i.version=Jx++)}function l(c,f){let u=0,h=0,d=0,m=0,M=0,x=0,g=f.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let y=c[v];if(y.isSunLight){let L=i.sun[u];L.direction.setFromMatrixPosition(y.matrixWorld),L.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let L=i.directional[h];L.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(g),h++}else if(y.isSpotLight){let L=i.spot[m];L.position.setFromMatrixPosition(y.matrixWorld),L.position.applyMatrix4(g),L.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let L=i.rectArea[M];L.position.setFromMatrixPosition(y.matrixWorld),L.position.applyMatrix4(g),s.identity(),o.copy(y.matrixWorld),o.premultiply(g),s.extractRotation(o),L.halfWidth.set(y.width*.5,0,0),L.halfHeight.set(0,y.height*.5,0),L.halfWidth.applyMatrix4(s),L.halfHeight.applyMatrix4(s),M++}else if(y.isPointLight){let L=i.point[d];L.position.setFromMatrixPosition(y.matrixWorld),L.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let L=i.hemi[x];L.direction.setFromMatrixPosition(y.matrixWorld),L.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function Up(n){let e=new Lp(n),t=[],i=[],r=[];function o(u){f.camera=u,t.length=0,i.length=0,r.length=0}function s(u){u.isLightProbeGrid?r.push(u):t.push(u)}function a(u){i.push(u)}function l(){e.setup(t),r.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){e.setupView(t,u)}let f={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:f,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:a}}function Dp(n){let e=new WeakMap;function t(r,o=0){let s=e.get(r),a;return s===void 0?(a=new Up(n),e.set(r,[a])):o>=s.length?(a=new Up(n),s.push(a)):a=s[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Fp=`
void main(){
gl_Position=vec4(position,1.0);
}
`,Ip=`
uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main(){
const float samples=float(VSM_SAMPLES);
float mean=0.0;
float squared_mean=0.0;
float uvStride=samples<=1.0?0.0:2.0/(samples-1.0);
float uvStart=samples<=1.0?0.0:-1.0;
for(float i=0.0;i<samples;i++){
float uvOffset=uvStart+i*uvStride;
#ifdef HORIZONTAL_PASS
vec2 distribution=textureLod(shadow_pass,(gl_FragCoord.xy+vec2(uvOffset,0.0)*radius)/resolution,0.0).rg;
mean+=distribution.x;
squared_mean+=distribution.y*distribution.y+distribution.x*distribution.x;
#else
float depth=textureLod(shadow_pass,(gl_FragCoord.xy+vec2(0.0,uvOffset)*radius)/resolution,0.0).r;
mean+=depth;
squared_mean+=depth*depth;
#endif
}
mean=mean/samples;
squared_mean=squared_mean/samples;
float std_dev=sqrt(max(0.0,squared_mean-mean*mean));
gl_FragColor=vec4(mean,std_dev,0.0,1.0);
}
`;var jx=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],eg=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Np=new ze,ws=new R,wc=new R;function Op(n,e,t){let i=new Yi,r=new te,o=new te,s=new dt,a=new Ka,l=new Ja,c={},f=t.maxTextureSize,u={[bi]:wt,[wt]:bi,[ri]:ri},h=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:Fp,fragmentShader:Ip}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let m=new je;m.setAttribute("position",new lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new st(m,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wn;let g=this.type;this.render=function(A,p,_){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||A.length===0)return;this.type===of&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wn);let w=n.getRenderTarget(),b=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Qi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=g!==this.type;D&&p.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(B=>B.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,B=A.length;F<B;F++){let q=A[F],z=q.shadow;if(z===void 0){Ue("WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let Y=z.getFrameExtents();r.multiply(Y),o.copy(z.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(o.x=Math.floor(f/Y.x),r.x=o.x*Y.x,z.mapSize.x=o.x),r.y>f&&(o.y=Math.floor(f/Y.y),r.y=o.y*Y.y,z.mapSize.y=o.y));let X=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===$n){if(q.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new fi(r.x,r.y,{format:gi,type:Ht,minFilter:Ot,magFilter:Ot,generateMipmaps:!1}),z.map.texture.name=q.name+".shadowMap",z.map.depthTexture=new Zi(r.x,r.y,Pt),z.map.depthTexture.name=q.name+".shadowMapDepth",z.map.depthTexture.format=xi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=vt,z.map.depthTexture.magFilter=vt}else q.isPointLight?(z.map=new Vn(r.x),z.map.depthTexture=new $r(r.x,$t)):(z.map=new fi(r.x,r.y),z.map.depthTexture=new Zi(r.x,r.y,$t)),z.map.depthTexture.name=q.name+".shadowMap",z.map.depthTexture.format=xi,this.type===wn?(z.map.depthTexture.compareFunction=X?ra:na,z.map.depthTexture.minFilter=Ot,z.map.depthTexture.magFilter=Ot):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=vt,z.map.depthTexture.magFilter=vt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);let H=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();q.isPointLight!==!0&&z.updateMatrices(q,_);let j=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:_.layers;for(let K=0;K<H;K++){let ue=z.getCamera(K);if(q.isPointLight){let we=z.camera,Ve=z.matrix,qe=q.distance||we.far;qe!==we.far&&(we.far=qe,we.updateProjectionMatrix()),ws.setFromMatrixPosition(q.matrixWorld),we.position.copy(ws),wc.copy(we.position),wc.add(jx[K]),we.up.copy(eg[K]),we.lookAt(wc),we.updateMatrixWorld(),Ve.makeTranslation(-ws.x,-ws.y,-ws.z),Np.multiplyMatrices(we.projectionMatrix,we.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Np,we.coordinateSystem,we.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,K),n.clear();else{K===0&&(n.setRenderTarget(z.map),n.clear());let we=z.getViewport(K);s.set(o.x*we.x,o.y*we.y,o.x*we.z,o.y*we.w),P.viewport(s)}i=z.getFrustum(K),y(p,_,ue,q,j,this.type)}z.isPointLightShadow!==!0&&this.type===$n&&v(z,_),z.needsUpdate=!1}g=this.type,x.needsUpdate=!1,n.setRenderTarget(w,b,U)};function v(A,p){let _=e.update(M);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new fi(r.x,r.y,{format:gi,type:Ht}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),h.uniforms.shadow_pass.value=A.map.depthTexture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(p,null,_,h,M,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(p,null,_,d,M,null)}function T(A,p,_,w){let b=null,U=_.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)b=U;else if(b=_.isPointLight===!0?l:a,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let P=b.uuid,D=p.uuid,F=c[P];F===void 0&&(F={},c[P]=F);let B=F[D];B===void 0&&(B=b.clone(),F[D]=B,p.addEventListener("dispose",L)),b=B}if(b.visible=p.visible,b.wireframe=p.wireframe,w===$n?b.side=p.shadowSide!==null?p.shadowSide:p.side:b.side=p.shadowSide!==null?p.shadowSide:u[p.side],b.alphaMap=p.alphaMap,b.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,b.map=p.map,b.clipShadows=p.clipShadows,b.clippingPlanes=p.clippingPlanes,b.clipIntersection=p.clipIntersection,b.displacementMap=p.displacementMap,b.displacementScale=p.displacementScale,b.displacementBias=p.displacementBias,b.wireframeLinewidth=p.wireframeLinewidth,b.linewidth=p.linewidth,_.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let P=n.properties.get(b);P.light=_}return b}function y(A,p,_,w,b,U){if(A.visible===!1)return;if(A.layers.test(b)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&U===$n)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,A.matrixWorld);let F=e.update(A),B=A.material;if(Array.isArray(B)){let q=F.groups;for(let z=0,Y=q.length;z<Y;z++){let X=q[z],H=B[X.materialIndex];if(H&&H.visible){let j=T(A,H,w,U);A.onBeforeShadow(n,A,p,_,F,j,X),n.renderBufferDirect(_,null,F,j,A,X),A.onAfterShadow(n,A,p,_,F,j,X)}}}else if(B.visible){let q=T(A,B,w,U);A.onBeforeShadow(n,A,p,_,F,q,null),n.renderBufferDirect(_,null,F,q,A,null),A.onAfterShadow(n,A,p,_,F,q,null)}}let D=A.children;for(let F=0,B=D.length;F<B;F++)y(D[F],p,_,w,b,U)}function L(A){A.target.removeEventListener("dispose",L);for(let _ in c){let w=c[_],b=A.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}function Bp(n,e){function t(){let I=!1,J=new dt,oe=null,fe=new dt(0,0,0,0);return{setMask:function(ve){oe!==ve&&!I&&(n.colorMask(ve,ve,ve,ve),oe=ve)},setLocked:function(ve){I=ve},setClear:function(ve,ye,We,se,tt){tt===!0&&(ve*=se,ye*=se,We*=se),J.set(ve,ye,We,se),fe.equals(J)===!1&&(n.clearColor(ve,ye,We,se),fe.copy(J))},reset:function(){I=!1,oe=null,fe.set(-1,0,0,0)}}}function i(){let I=!1,J=!1,oe=null,fe=null,ve=null;return{setReversed:function(ye){if(J!==ye){let We=e.get("EXT_clip_control");ye?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),J=ye;let se=ve;ve=null,this.setClear(se)}},getReversed:function(){return J},setTest:function(ye){ye?Me(n.DEPTH_TEST):Ge(n.DEPTH_TEST)},setMask:function(ye){oe!==ye&&!I&&(n.depthMask(ye),oe=ye)},setFunc:function(ye){if(J&&(ye=Gf[ye]),fe!==ye){switch(ye){case Ao:n.depthFunc(n.NEVER);break;case To:n.depthFunc(n.ALWAYS);break;case bo:n.depthFunc(n.LESS);break;case Cn:n.depthFunc(n.LEQUAL);break;case wo:n.depthFunc(n.EQUAL);break;case Ro:n.depthFunc(n.GEQUAL);break;case Co:n.depthFunc(n.GREATER);break;case Po:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=ye}},setLocked:function(ye){I=ye},setClear:function(ye){ve!==ye&&(ve=ye,J&&(ye=1-ye),n.clearDepth(ye))},reset:function(){I=!1,oe=null,fe=null,ve=null,J=!1}}}function r(){let I=!1,J=null,oe=null,fe=null,ve=null,ye=null,We=null,se=null,tt=null;return{setTest:function(Be){I||(Be?Me(n.STENCIL_TEST):Ge(n.STENCIL_TEST))},setMask:function(Be){J!==Be&&!I&&(n.stencilMask(Be),J=Be)},setFunc:function(Be,Ee,rt){(oe!==Be||fe!==Ee||ve!==rt)&&(n.stencilFunc(Be,Ee,rt),oe=Be,fe=Ee,ve=rt)},setOp:function(Be,Ee,rt){(ye!==Be||We!==Ee||se!==rt)&&(n.stencilOp(Be,Ee,rt),ye=Be,We=Ee,se=rt)},setLocked:function(Be){I=Be},setClear:function(Be){tt!==Be&&(n.clearStencil(Be),tt=Be)},reset:function(){I=!1,J=null,oe=null,fe=null,ve=null,ye=null,We=null,se=null,tt=null}}}let o=new t,s=new i,a=new r,l={},c=new WeakMap,f={},u={},h={},d=new WeakMap,m=[],M=null,x=!1,g=null,v=null,T=null,y=null,L=null,A=null,p=null,_=new De(0,0,0),w=0,b=!1,U=null,P=null,D=null,F=null,B=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Y=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=Y>=1):X.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=Y>=2);let H=null,j={},K=n.getParameter(n.SCISSOR_BOX),ue=n.getParameter(n.VIEWPORT),we=new dt().fromArray(K),Ve=new dt().fromArray(ue);function qe(I,J,oe,fe){let ve=new Uint8Array(4),ye=n.createTexture();n.bindTexture(I,ye),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let We=0;We<oe;We++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(J+We,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return ye}let pt={};pt[n.TEXTURE_2D]=qe(n.TEXTURE_2D,n.TEXTURE_2D,1),pt[n.TEXTURE_CUBE_MAP]=qe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[n.TEXTURE_2D_ARRAY]=qe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),pt[n.TEXTURE_3D]=qe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),a.setClear(0),Me(n.DEPTH_TEST),s.setFunc(Cn),pe(!1),Oe(Cl),Me(n.CULL_FACE),le(Qi);function Me(I){f[I]!==!0&&(n.enable(I),f[I]=!0)}function Ge(I){f[I]!==!1&&(n.disable(I),f[I]=!1)}function it(I,J){return I===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===J&&h[n.READ_FRAMEBUFFER]===J?!1:(n.bindFramebuffer(n.FRAMEBUFFER,J),h[n.DRAW_FRAMEBUFFER]=J,h[n.READ_FRAMEBUFFER]=J,!0):h[I]===J?!1:(n.bindFramebuffer(I,J),h[I]=J,!0)}function et(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),h[I]||null}function ut(I,J){let oe=m,fe=!1;if(I){oe=d.get(J),oe===void 0&&(oe=[],d.set(J,oe));let ve=I.textures;if(oe.length!==ve.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,We=ve.length;ye<We;ye++)oe[ye]=n.COLOR_ATTACHMENT0+ye;oe.length=ve.length,fe=!0}}else oe[0]!==n.BACK&&(oe[0]=n.BACK,fe=!0);fe&&n.drawBuffers(oe)}function Tt(I){return M!==I?(n.useProgram(I),M=I,!0):!1}let ae={[ji]:n.FUNC_ADD,[sf]:n.FUNC_SUBTRACT,[af]:n.FUNC_REVERSE_SUBTRACT};ae[lf]=n.MIN,ae[cf]=n.MAX;let de={[ff]:n.ZERO,[zs]:n.ONE,[uf]:n.SRC_COLOR,[Vs]:n.SRC_ALPHA,[gf]:n.SRC_ALPHA_SATURATE,[mf]:n.DST_COLOR,[df]:n.DST_ALPHA,[hf]:n.ONE_MINUS_SRC_COLOR,[gr]:n.ONE_MINUS_SRC_ALPHA,[xf]:n.ONE_MINUS_DST_COLOR,[pf]:n.ONE_MINUS_DST_ALPHA,[_f]:n.CONSTANT_COLOR,[Mf]:n.ONE_MINUS_CONSTANT_COLOR,[vf]:n.CONSTANT_ALPHA,[Sf]:n.ONE_MINUS_CONSTANT_ALPHA};function le(I,J,oe,fe,ve,ye,We,se,tt,Be){if(I===Qi){x===!0&&(Ge(n.BLEND),x=!1);return}if(x===!1&&(Me(n.BLEND),x=!0),I!==Gs){if(I!==g||Be!==b){if((v!==ji||L!==ji)&&(n.blendEquation(n.FUNC_ADD),v=ji,L=ji),Be)switch(I){case Rn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Eo:n.blendFunc(n.ONE,n.ONE);break;case Pl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ll:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ot("WebGLState: Invalid blending: ",I);break}else switch(I){case Rn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Eo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Pl:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ll:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",I);break}T=null,y=null,A=null,p=null,_.set(0,0,0),w=0,g=I,b=Be}return}ve=ve||J,ye=ye||oe,We=We||fe,(J!==v||ve!==L)&&(n.blendEquationSeparate(ae[J],ae[ve]),v=J,L=ve),(oe!==T||fe!==y||ye!==A||We!==p)&&(n.blendFuncSeparate(de[oe],de[fe],de[ye],de[We]),T=oe,y=fe,A=ye,p=We),(se.equals(_)===!1||tt!==w)&&(n.blendColor(se.r,se.g,se.b,tt),_.copy(se),w=tt),g=I,b=!1}function be(I,J){I.side===ri?Ge(n.CULL_FACE):Me(n.CULL_FACE);let oe=I.side===wt;J&&(oe=!oe),pe(oe),I.blending===Rn&&I.transparent===!1?le(Qi):le(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),s.setFunc(I.depthFunc),s.setTest(I.depthTest),s.setMask(I.depthWrite),o.setMask(I.colorWrite);let fe=I.stencilWrite;a.setTest(fe),fe&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Je(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Me(n.SAMPLE_ALPHA_TO_COVERAGE):Ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function pe(I){U!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),U=I)}function Oe(I){I!==nf?(Me(n.CULL_FACE),I!==P&&(I===Cl?n.cullFace(n.BACK):I===rf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ge(n.CULL_FACE),P=I}function Le(I){I!==D&&(z&&n.lineWidth(I),D=I)}function Je(I,J,oe){I?(Me(n.POLYGON_OFFSET_FILL),(F!==J||B!==oe)&&(F=J,B=oe,s.getReversed()&&(J=-J,oe=-oe),n.polygonOffset(J,oe))):Ge(n.POLYGON_OFFSET_FILL)}function nt(I){I?Me(n.SCISSOR_TEST):Ge(n.SCISSOR_TEST)}function ht(I){I===void 0&&(I=n.TEXTURE0+q-1),H!==I&&(n.activeTexture(I),H=I)}function N(I,J,oe){oe===void 0&&(H===null?oe=n.TEXTURE0+q-1:oe=H);let fe=j[oe];fe===void 0&&(fe={type:void 0,texture:void 0},j[oe]=fe),(fe.type!==I||fe.texture!==J)&&(H!==oe&&(n.activeTexture(oe),H=oe),n.bindTexture(I,J||pt[I]),fe.type=I,fe.texture=J)}function Ae(){let I=j[H];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ne(){try{n.compressedTexImage2D(...arguments)}catch(I){ot("WebGLState:",I)}}function He(){try{n.compressedTexImage3D(...arguments)}catch(I){ot("WebGLState:",I)}}function ie(){try{n.texSubImage2D(...arguments)}catch(I){ot("WebGLState:",I)}}function Mt(){try{n.texSubImage3D(...arguments)}catch(I){ot("WebGLState:",I)}}function Fe(){try{n.compressedTexSubImage2D(...arguments)}catch(I){ot("WebGLState:",I)}}function Ye(){try{n.compressedTexSubImage3D(...arguments)}catch(I){ot("WebGLState:",I)}}function C(){try{n.texStorage2D(...arguments)}catch(I){ot("WebGLState:",I)}}function S(){try{n.texStorage3D(...arguments)}catch(I){ot("WebGLState:",I)}}function V(){try{n.texImage2D(...arguments)}catch(I){ot("WebGLState:",I)}}function re(){try{n.texImage3D(...arguments)}catch(I){ot("WebGLState:",I)}}function ee(I){return u[I]!==void 0?u[I]:n.getParameter(I)}function he(I,J){u[I]!==J&&(n.pixelStorei(I,J),u[I]=J)}function xe(I){we.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),we.copy(I))}function $(I){Ve.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),Ve.copy(I))}function Q(I,J){let oe=c.get(J);oe===void 0&&(oe=new WeakMap,c.set(J,oe));let fe=oe.get(I);fe===void 0&&(fe=n.getUniformBlockIndex(J,I.name),n.uniformBlockBinding(J,fe,fe),oe.set(I,fe))}function me(I,J,oe){let ve=c.get(J).get(I);l[ve]!==oe&&(n.bindBufferBase(n.UNIFORM_BUFFER,ve,oe),l[ve]=oe)}function Re(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},u={},H=null,j={},h={},l={},d=new WeakMap,m=[],M=null,x=!1,g=null,v=null,T=null,y=null,L=null,A=null,p=null,_=new De(0,0,0),w=0,b=!1,U=null,P=null,D=null,F=null,B=null,we.set(0,0,n.canvas.width,n.canvas.height),Ve.set(0,0,n.canvas.width,n.canvas.height),o.reset(),s.reset(),a.reset()}return{buffers:{color:o,depth:s,stencil:a},enable:Me,disable:Ge,bindFramebuffer:it,getBoundFramebuffer:et,drawBuffers:ut,useProgram:Tt,setBlending:le,setMaterial:be,setFlipSided:pe,setCullFace:Oe,setLineWidth:Le,setPolygonOffset:Je,setScissorTest:nt,activeTexture:ht,bindTexture:N,unbindTexture:Ae,compressedTexImage2D:ne,compressedTexImage3D:He,texImage2D:V,texImage3D:re,pixelStorei:he,getParameter:ee,updateUBOMapping:Q,uniformBlockBinding:me,texStorage2D:C,texStorage3D:S,texSubImage2D:ie,texSubImage3D:Mt,compressedTexSubImage2D:Fe,compressedTexSubImage3D:Ye,scissor:xe,viewport:$,reset:Re}}function Gp(n,e,t,i,r,o,s){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new te,f=new WeakMap,u=new Set,h,d=new WeakMap,m=new Set,M=new FinalizationRegistry(C=>m.delete(C)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return x?new OffscreenCanvas(C,S):Fr("canvas")}function v(C,S,V){let re=1,ee=Ye(C);if((ee.width>V||ee.height>V)&&(re=V/Math.max(ee.width,ee.height)),re<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let he=Math.floor(re*ee.width),xe=Math.floor(re*ee.height);h===void 0&&(h=g(he,xe));let $=S?g(he,xe):h;return $.width=he,$.height=xe,$.getContext("2d").drawImage(C,0,0,he,xe),Ue("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+he+"x"+xe+")."),$}else return"data"in C&&Ue("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),C;return C}function T(C){return C.type===Pt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){n.generateMipmap(C)}function L(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(C,S,V,re,ee,he=!1){if(C!==null){if(n[C]!==void 0)return n[C];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let xe;re&&(xe=e.get("EXT_texture_norm16"),xe||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=S;if(S===n.RED&&(V===n.FLOAT&&($=n.R32F),V===n.HALF_FLOAT&&($=n.R16F),V===n.UNSIGNED_BYTE&&($=n.R8),V===n.UNSIGNED_SHORT&&xe&&($=xe.R16_EXT),V===n.SHORT&&xe&&($=xe.R16_SNORM_EXT)),S===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.R8UI),V===n.UNSIGNED_SHORT&&($=n.R16UI),V===n.UNSIGNED_INT&&($=n.R32UI),V===n.BYTE&&($=n.R8I),V===n.SHORT&&($=n.R16I),V===n.INT&&($=n.R32I)),S===n.RG&&(V===n.FLOAT&&($=n.RG32F),V===n.HALF_FLOAT&&($=n.RG16F),V===n.UNSIGNED_BYTE&&($=n.RG8),V===n.UNSIGNED_SHORT&&xe&&($=xe.RG16_EXT),V===n.SHORT&&xe&&($=xe.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.RG8UI),V===n.UNSIGNED_SHORT&&($=n.RG16UI),V===n.UNSIGNED_INT&&($=n.RG32UI),V===n.BYTE&&($=n.RG8I),V===n.SHORT&&($=n.RG16I),V===n.INT&&($=n.RG32I)),S===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.RGB8UI),V===n.UNSIGNED_SHORT&&($=n.RGB16UI),V===n.UNSIGNED_INT&&($=n.RGB32UI),V===n.BYTE&&($=n.RGB8I),V===n.SHORT&&($=n.RGB16I),V===n.INT&&($=n.RGB32I)),S===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.RGBA8UI),V===n.UNSIGNED_SHORT&&($=n.RGBA16UI),V===n.UNSIGNED_INT&&($=n.RGBA32UI),V===n.BYTE&&($=n.RGBA8I),V===n.SHORT&&($=n.RGBA16I),V===n.INT&&($=n.RGBA32I)),S===n.RGB&&(V===n.UNSIGNED_SHORT&&xe&&($=xe.RGB16_EXT),V===n.SHORT&&xe&&($=xe.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),S===n.RGBA){let Q=he?tr:Ke.getTransfer(ee);V===n.FLOAT&&($=n.RGBA32F),V===n.HALF_FLOAT&&($=n.RGBA16F),V===n.UNSIGNED_BYTE&&($=Q===xt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&xe&&($=xe.RGBA16_EXT),V===n.SHORT&&xe&&($=xe.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function p(C,S){let V;return C?S===null||S===$t||S===un?V=n.DEPTH24_STENCIL8:S===Pt?V=n.DEPTH32F_STENCIL8:S===fn&&(V=n.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===$t||S===un?V=n.DEPTH_COMPONENT24:S===Pt?V=n.DEPTH_COMPONENT32F:S===fn&&(V=n.DEPTH_COMPONENT16),V}function _(C,S){return T(C)===!0||C.isFramebufferTexture&&C.minFilter!==vt&&C.minFilter!==Ot?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function w(C){let S=new WeakRef(C);i.get(C).__ref=S,m.add(S),M.register(C,S,S)}function b(C){let S=i.get(C).__ref;S!==void 0&&(m.delete(S),M.unregister(S))}function U(C){D(C.target)}function P(C){F(C.target)}function D(C){C.removeEventListener("dispose",U),b(C),q(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&u.delete(C)}function F(C){C.removeEventListener("dispose",P),b(C),Y(C)}function B(){for(let C of m){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?F(S):D(S))}m.clear(),u.clear()}function q(C){let S=i.get(C);if(S.__webglInit===void 0)return;let V=C.source,re=d.get(V);if(re){let ee=re[S.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&z(C),Object.keys(re).length===0&&d.delete(V)}i.remove(C)}function z(C){let S=i.get(C);n.deleteTexture(S.__webglTexture);let V=C.source,re=d.get(V);delete re[S.__cacheKey],s.memory.textures--}function Y(C){let S=i.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let V=C.depthTexture;if(V&&V.renderTarget===C&&D(V),C.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let he=0;he<S.__webglFramebuffer[ee].length;he++)n.deleteFramebuffer(S.__webglFramebuffer[ee][he]);else n.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)n.deleteFramebuffer(S.__webglFramebuffer[ee]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let re=C.textures;for(let ee=0,he=re.length;ee<he;ee++){let xe=i.get(re[ee]);xe.__webglTexture&&(n.deleteTexture(xe.__webglTexture),s.memory.textures--),i.remove(re[ee])}i.remove(C)}let X=0;function H(){X=0}function j(){return X}function K(C){X=C}function ue(){let C=X;return C>=r.maxTextures&&Ue("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),X+=1,C}function we(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function Ve(C,S){let V=i.get(C);if(C.isVideoTexture&&Mt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let re=C.image;if(re===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{le(V,C,S);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+S)}function qe(C,S){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){le(V,C,S);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+S)}function pt(C,S){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){le(V,C,S);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+S)}function Me(C,S){let V=i.get(C);if(C.version>0&&V.__version!==C.version){be(V,C,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+S)}let Ge={[Lo]:n.REPEAT,[ai]:n.CLAMP_TO_EDGE,[Uo]:n.MIRRORED_REPEAT},it={[vt]:n.NEAREST,[Ks]:n.NEAREST_MIPMAP_NEAREST,[Dl]:n.NEAREST_MIPMAP_LINEAR,[Ot]:n.LINEAR,[Af]:n.LINEAR_MIPMAP_NEAREST,[Gi]:n.LINEAR_MIPMAP_LINEAR},et={[Rf]:n.NEVER,[oa]:n.ALWAYS,[Cf]:n.LESS,[na]:n.LEQUAL,[Pf]:n.EQUAL,[ra]:n.GEQUAL,[Lf]:n.GREATER,[Uf]:n.NOTEQUAL};function ut(C,S){let V=S.magFilter,re=S.minFilter;if(S.type===Pt&&S.format!==xi&&S.format!==wi&&e.has("OES_texture_float_linear")===!1&&((V!==vt||re!==vt&&re!==Ks)&&li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=vt,re=re!==vt&&re!==Ot&&S.mipmaps.length>0?Ks:vt),n.texParameteri(C,n.TEXTURE_WRAP_S,Ge[S.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Ge[S.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Ge[S.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,it[V]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,it[re]),S.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,et[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===vt||S.minFilter!==Dl&&S.minFilter!==Gi||S.type===Pt&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Tt(C,S){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",U),w(S));let re=S.source,ee=d.get(re);ee===void 0&&(ee={},d.set(re,ee));let he=we(S);if(he!==C.__cacheKey){ee[he]===void 0&&(ee[he]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,V=!0),ee[he].usedTimes++;let xe=ee[C.__cacheKey];xe!==void 0&&(ee[C.__cacheKey].usedTimes--,xe.usedTimes===0&&z(S)),C.__cacheKey=he,C.__webglTexture=ee[he].texture}return V}function ae(C,S,V){return Math.floor(Math.floor(C/V)/S)}function de(C,S,V,re){let he=C.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,V,re,S.data);else{he.sort((Re,I)=>Re.start-I.start);let xe=0;for(let Re=1;Re<he.length;Re++){let I=he[xe],J=he[Re],oe=I.start+I.count,fe=ae(J.start,S.width,4),ve=ae(I.start,S.width,4);J.start<=oe+1&&fe===ve&&ae(J.start+J.count-1,S.width,4)===fe?I.count=Math.max(I.count,J.start+J.count-I.start):(++xe,he[xe]=J)}he.length=xe+1;let $=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Re=0,I=he.length;Re<I;Re++){let J=he[Re],oe=Math.floor(J.start/4),fe=Math.ceil(J.count/4),ve=oe%S.width,ye=Math.floor(oe/S.width),We=fe,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(n.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(n.TEXTURE_2D,0,ve,ye,We,se,V,re,S.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,$),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function le(C,S,V){let re=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(re=n.TEXTURE_3D);let ee=Tt(C,S),he=S.source;t.bindTexture(re,C.__webglTexture,n.TEXTURE0+V);let xe=i.get(he);if(he.version!==xe.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let se=Ke.getPrimaries(Ke.workingColorSpace),tt=S.colorSpace===Ri?null:Ke.getPrimaries(S.colorSpace),Be=S.colorSpace===Ri||se===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let Q=v(S.image,!1,r.maxTextureSize);Q=Fe(S,Q);let me=o.convert(S.format,S.colorSpace),Re=o.convert(S.type),I=A(S.internalFormat,me,Re,S.normalized,S.colorSpace,S.isVideoTexture);ut(re,S);let J,oe=S.mipmaps,fe=S.isVideoTexture!==!0,ve=xe.__version===void 0||ee===!0,ye=he.dataReady,We=_(S,Q);if(S.isDepthTexture)I=p(S.format===wi,S.type),ve&&(fe?t.texStorage2D(n.TEXTURE_2D,1,I,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,I,Q.width,Q.height,0,me,Re,null));else if(S.isDataTexture)if(oe.length>0){fe&&ve&&t.texStorage2D(n.TEXTURE_2D,We,I,oe[0].width,oe[0].height);for(let se=0,tt=oe.length;se<tt;se++)J=oe[se],fe?ye&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,J.width,J.height,me,Re,J.data):t.texImage2D(n.TEXTURE_2D,se,I,J.width,J.height,0,me,Re,J.data);S.generateMipmaps=!1}else fe?(ve&&t.texStorage2D(n.TEXTURE_2D,We,I,Q.width,Q.height),ye&&de(S,Q,me,Re)):t.texImage2D(n.TEXTURE_2D,0,I,Q.width,Q.height,0,me,Re,Q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){fe&&ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,I,oe[0].width,oe[0].height,Q.depth);for(let se=0,tt=oe.length;se<tt;se++)if(J=oe[se],S.format!==mi)if(me!==null)if(fe){if(ye)if(S.layerUpdates.size>0){let Be=gc(J.width,J.height,S.format,S.type);for(let Ee of S.layerUpdates){let rt=J.data.subarray(Ee*Be/J.data.BYTES_PER_ELEMENT,(Ee+1)*Be/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,Ee,J.width,J.height,1,me,rt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,J.width,J.height,Q.depth,me,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,I,J.width,J.height,Q.depth,0,J.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,J.width,J.height,Q.depth,me,Re,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,I,J.width,J.height,Q.depth,0,me,Re,J.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{fe&&ve&&t.texStorage2D(n.TEXTURE_2D,We,I,oe[0].width,oe[0].height);for(let se=0,tt=oe.length;se<tt;se++)J=oe[se],S.format!==mi?me!==null?fe?ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,J.width,J.height,me,J.data):t.compressedTexImage2D(n.TEXTURE_2D,se,I,J.width,J.height,0,J.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?ye&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,J.width,J.height,me,Re,J.data):t.texImage2D(n.TEXTURE_2D,se,I,J.width,J.height,0,me,Re,J.data)}else if(S.isDataArrayTexture)if(fe){if(ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,I,Q.width,Q.height,Q.depth),ye)if(S.layerUpdates.size>0){let se=gc(Q.width,Q.height,S.format,S.type);for(let tt of S.layerUpdates){let Be=Q.data.subarray(tt*se/Q.data.BYTES_PER_ELEMENT,(tt+1)*se/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,Q.width,Q.height,1,me,Re,Be)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,me,Re,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,I,Q.width,Q.height,Q.depth,0,me,Re,Q.data);else if(S.isData3DTexture)fe?(ve&&t.texStorage3D(n.TEXTURE_3D,We,I,Q.width,Q.height,Q.depth),ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,me,Re,Q.data)):t.texImage3D(n.TEXTURE_3D,0,I,Q.width,Q.height,Q.depth,0,me,Re,Q.data);else if(S.isFramebufferTexture){if(ve)if(fe)t.texStorage2D(n.TEXTURE_2D,We,I,Q.width,Q.height);else{let se=Q.width,tt=Q.height;for(let Be=0;Be<We;Be++)t.texImage2D(n.TEXTURE_2D,Be,I,se,tt,0,me,Re,null),se>>=1,tt>>=1}}else if(S.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let se=n.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==se){se.appendChild(Q),u.add(S),se.onpaint=rt=>{let Dt=rt.changedElements;for(let Ni of u)Dt.includes(Ni.image)&&(Ni.needsUpdate=!0)},se.requestPaint();return}let tt;try{tt=se.getElementImageDefaultSize(Q)}catch(rt){if(rt.name!=="InvalidStateError")throw rt;se.requestPaint();return}let Be=Math.ceil(tt.width),Ee=Math.ceil(tt.height);if(Be===0||Ee===0)return;(ve||C.__width!==Be||C.__height!==Ee)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Be,Ee,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Be,C.__height=Ee),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:Be,height:Ee}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(oe.length>0){if(fe&&ve){let se=Ye(oe[0]);t.texStorage2D(n.TEXTURE_2D,We,I,se.width,se.height)}for(let se=0,tt=oe.length;se<tt;se++)J=oe[se],fe?ye&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,me,Re,J):t.texImage2D(n.TEXTURE_2D,se,I,me,Re,J);S.generateMipmaps=!1}else if(fe){if(ve){let se=Ye(Q);t.texStorage2D(n.TEXTURE_2D,We,I,se.width,se.height)}ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,Re,Q)}else t.texImage2D(n.TEXTURE_2D,0,I,me,Re,Q);T(S)&&S.mipmapsAutoUpdate===!0&&y(re),xe.__version=he.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function be(C,S,V){if(S.image.length!==6)return;let re=Tt(C,S),ee=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+V);let he=i.get(ee);if(ee.version!==he.__version||re===!0){t.activeTexture(n.TEXTURE0+V);let xe=Ke.getPrimaries(Ke.workingColorSpace),$=S.colorSpace===Ri?null:Ke.getPrimaries(S.colorSpace),Q=S.colorSpace===Ri||xe===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let me=S.isCompressedTexture||S.image[0].isCompressedTexture,Re=S.image[0]&&S.image[0].isDataTexture,I=[];for(let Ee=0;Ee<6;Ee++)!me&&!Re?I[Ee]=v(S.image[Ee],!0,r.maxCubemapSize):I[Ee]=Re?S.image[Ee].image:S.image[Ee],I[Ee]=Fe(S,I[Ee]);let J=I[0],oe=o.convert(S.format,S.colorSpace),fe=o.convert(S.type),ve=A(S.internalFormat,oe,fe,S.normalized,S.colorSpace),ye=S.isVideoTexture!==!0,We=he.__version===void 0||re===!0,se=ee.dataReady,tt=_(S,J);ut(n.TEXTURE_CUBE_MAP,S);let Be;if(S.isDepthTexture){if(ve=p(S.format===wi,S.type),We)if(ye)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ve,J.width,J.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ve,J.width,J.height,0,oe,fe,null)}else if(me){ye&&We&&t.texStorage2D(n.TEXTURE_CUBE_MAP,tt,ve,J.width,J.height);for(let Ee=0;Ee<6;Ee++){Be=I[Ee].mipmaps;for(let rt=0;rt<Be.length;rt++){let Dt=Be[rt];S.format!==mi?oe!==null?ye?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt,0,0,Dt.width,Dt.height,oe,Dt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt,ve,Dt.width,Dt.height,0,Dt.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt,0,0,Dt.width,Dt.height,oe,fe,Dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt,ve,Dt.width,Dt.height,0,oe,fe,Dt.data)}}}else{if(Be=S.mipmaps,ye&&We){Be.length>0&&tt++;let Ee=Ye(I[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,tt,ve,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Re){ye?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,I[Ee].width,I[Ee].height,oe,fe,I[Ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ve,I[Ee].width,I[Ee].height,0,oe,fe,I[Ee].data);for(let rt=0;rt<Be.length;rt++){let Ni=Be[rt].image[Ee].image;ye?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt+1,0,0,Ni.width,Ni.height,oe,fe,Ni.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt+1,ve,Ni.width,Ni.height,0,oe,fe,Ni.data)}}else{ye?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,oe,fe,I[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ve,oe,fe,I[Ee]);for(let rt=0;rt<Be.length;rt++){let Dt=Be[rt];ye?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt+1,0,0,oe,fe,Dt.image[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt+1,ve,oe,fe,Dt.image[Ee])}}}T(S)&&S.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),he.__version=ee.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function pe(C,S,V,re,ee,he){let xe=o.convert(V.format,V.colorSpace),$=o.convert(V.type),Q=A(V.internalFormat,xe,$,V.normalized,V.colorSpace),me=i.get(S),Re=i.get(V);if(Re.__renderTarget=S,!me.__hasExternalTextures){let I=Math.max(1,S.width>>he),J=Math.max(1,S.height>>he);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,he,Q,I,J,S.depth,0,xe,$,null):t.texImage2D(ee,he,Q,I,J,0,xe,$,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ie(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,ee,Re.__webglTexture,0,He(S)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,ee,Re.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Oe(C,S,V){if(n.bindRenderbuffer(n.RENDERBUFFER,C),S.depthBuffer){let re=S.depthTexture,ee=re&&re.isDepthTexture?re.type:null,he=p(S.stencilBuffer,ee),xe=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ie(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,He(S),he,S.width,S.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,He(S),he,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,he,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,C)}else{let re=S.textures;for(let ee=0;ee<re.length;ee++){let he=re[ee],xe=o.convert(he.format,he.colorSpace),$=o.convert(he.type),Q=A(he.internalFormat,xe,$,he.normalized,he.colorSpace);ie(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,He(S),Q,S.width,S.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,He(S),Q,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Q,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Le(C,S,V){let re=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(S.depthTexture);ee.__renderTarget=S;let he=re?S.depthTexture.image[0]:S.depthTexture.image;(!ee.__webglTexture||he.width!==S.width||he.height!==S.height)&&(he.width=S.width,he.height=S.height,S.depthTexture.needsUpdate=!0),re?Me(S.depthTexture,0):Ve(S.depthTexture,0);let xe=ee.__webglTexture,$=He(S),Q=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,me=S.depthTexture.format===wi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===xi)ie(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,Q,xe,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,me,Q,xe,0);else if(S.depthTexture.format===wi)ie(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,Q,xe,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,me,Q,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Je(C){let S=i.get(C),V=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let re=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),re){let ee=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,re.removeEventListener("dispose",ee)};re.addEventListener("dispose",ee),S.__depthDisposeCallback=ee}S.__boundDepthTexture=re}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(V)for(let re=0;re<6;re++)Le(S.__webglFramebuffer[re],C,re);else C.texture.mipmaps.length>0?Le(S.__webglFramebuffer[0],C,0):Le(S.__webglFramebuffer,C,0);else if(V){S.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[re]),S.__webglDepthbuffer[re]===void 0)S.__webglDepthbuffer[re]=n.createRenderbuffer(),Oe(S.__webglDepthbuffer[re],C,!1);else{let ee=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=S.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,he)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Oe(S.__webglDepthbuffer,C,!1);else{let ee=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(C,S,V){let re=i.get(C);S!==void 0&&pe(re.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Je(C)}function ht(C){let S=C.texture,V=i.get(C),re=i.get(S);C.addEventListener("dispose",P),w(C);let ee=C.textures,he=C.isWebGLCubeRenderTarget===!0,xe=ee.length>1;if(xe||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=S.version,s.memory.textures++),he){V.__webglFramebuffer=[];for(let $=0;$<6;$++)if(S.mipmaps.length>0){V.__webglFramebuffer[$]=[];for(let Q=0;Q<S.mipmaps.length;Q++)V.__webglFramebuffer[$][Q]=n.createFramebuffer()}else V.__webglFramebuffer[$]=n.createFramebuffer()}else{if(S.mipmaps.length>0){V.__webglFramebuffer=[];for(let $=0;$<S.mipmaps.length;$++)V.__webglFramebuffer[$]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(xe)for(let $=0,Q=ee.length;$<Q;$++){let me=i.get(ee[$]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),s.memory.textures++)}if(C.samples>0&&ie(C)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let $=0;$<ee.length;$++){let Q=ee[$];V.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[$]);let me=o.convert(Q.format,Q.colorSpace),Re=o.convert(Q.type),I=A(Q.internalFormat,me,Re,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),J=He(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,I,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,V.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Oe(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),ut(n.TEXTURE_CUBE_MAP,S);for(let $=0;$<6;$++)if(S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)pe(V.__webglFramebuffer[$][Q],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Q);else pe(V.__webglFramebuffer[$],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);T(S)?y(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let $=0,Q=ee.length;$<Q;$++){let me=ee[$],Re=i.get(me),I=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(I=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(I,Re.__webglTexture),ut(I,me),pe(V.__webglFramebuffer,C,me,n.COLOR_ATTACHMENT0+$,I,0),T(me)&&y(I)}t.unbindTexture()}else{let $=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture($,re.__webglTexture),ut($,S),S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)pe(V.__webglFramebuffer[Q],C,S,n.COLOR_ATTACHMENT0,$,Q);else pe(V.__webglFramebuffer,C,S,n.COLOR_ATTACHMENT0,$,0);T(S)?y($):S.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Je(C)}function N(C){let S=C.textures;for(let V=0,re=S.length;V<re;V++){let ee=S[V];if(T(ee)&&ee.mipmapsAutoUpdate===!0){let he=L(C),xe=i.get(ee).__webglTexture;t.bindTexture(he,xe),y(he),t.unbindTexture()}}}let Ae=[];function ne(C){if(C.samples>0){if(ie(C)===!1){let S=C.textures,V=C.width,re=C.height,ee=n.COLOR_BUFFER_BIT,he=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(C),$=S.length>1;if($)for(let me=0;me<S.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let me=0;me<S.length;me++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);let Re=i.get(S[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Re,0)}n.blitFramebuffer(0,0,V,re,0,0,V,re,ee,n.NEAREST),l===!0&&(Ae.length=0,Ae.push(n.COLOR_ATTACHMENT0+me),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ae.push(he),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ae))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let me=0;me<S.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);let Re=i.get(S[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,Re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function He(C){return Math.min(r.maxSamples,C.samples)}function ie(C){let S=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Mt(C){let S=s.render.frame;f.get(C)!==S&&(f.set(C,S),C.update())}function Fe(C,S){let V=C.colorSpace,re=C.format,ee=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==er&&V!==Ri&&(Ke.getTransfer(V)===xt?(re!==mi||ee!==kt)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",V)),S}function Ye(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ue,this.resetTextureUnits=H,this.getTextureUnits=j,this.setTextureUnits=K,this.setTexture2D=Ve,this.setTexture2DArray=qe,this.setTexture3D=pt,this.setTextureCube=Me,this.rebindTextures=nt,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ie,this.dispose=B}function zp(n,e){function t(i,r=Ri){let o,s=Ke.getTransfer(r);if(i===kt)return n.UNSIGNED_BYTE;if(i===yr)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Er)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Qs)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===js)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Js)return n.BYTE;if(i===$s)return n.SHORT;if(i===fn)return n.UNSIGNED_SHORT;if(i===Sr)return n.INT;if(i===$t)return n.UNSIGNED_INT;if(i===Pt)return n.FLOAT;if(i===Ht)return n.HALF_FLOAT;if(i===ea)return n.ALPHA;if(i===ta)return n.RGB;if(i===mi)return n.RGBA;if(i===xi)return n.DEPTH_COMPONENT;if(i===wi)return n.DEPTH_STENCIL;if(i===Ar)return n.RED;if(i===Tr)return n.RED_INTEGER;if(i===gi)return n.RG;if(i===br)return n.RG_INTEGER;if(i===wr)return n.RGBA_INTEGER;if(i===Rr||i===Cr||i===Pr||i===Lr)if(s===xt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Rr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Cr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Pr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Lr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Rr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Cr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Pr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Lr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Do||i===Fo||i===Io||i===No)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Do)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fo)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Io)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===No)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Oo||i===Bo||i===Go||i===zo||i===Vo||i===Qn||i===ko)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Oo||i===Bo)return s===xt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Go)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===zo)return o.COMPRESSED_R11_EAC;if(i===Vo)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Qn)return o.COMPRESSED_RG11_EAC;if(i===ko)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ho||i===Wo||i===Xo||i===qo||i===Yo||i===Zo||i===Ko||i===Jo||i===$o||i===Qo||i===jo||i===es||i===ts||i===is)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Ho)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wo)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xo)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qo)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yo)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zo)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ko)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jo)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$o)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qo)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jo)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===es)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ts)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===is)return s===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ns||i===rs||i===os)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===ns)return s===xt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rs)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===os)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ss||i===as||i===jn||i===ls)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===ss)return o.COMPRESSED_RED_RGTC1_EXT;if(i===as)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jn)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ls)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===un?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var tg=()=>{},ll=class{constructor(){this.enabled=this.isPresenting=!1,this.cameraAutoUpdate=!0;for(let e of["addEventListener","removeEventListener","dispose","setAnimationLoop","getEnvironmentBlendMode","updateCamera","getCamera","getDepthSensingMesh","hasDepthSensing"])this[e]=tg}};var ig=new ze,Vp=new Ne;Vp.set(-1,0,0,0,1,0,0,0,1);function kp(n,e){function t(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function i(x,g){g.color.getRGB(x.fogColor.value,Ya(n)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function r(x,g,v,T,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?o(x,g):g.isMeshLambertMaterial?(o(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(o(x,g),u(x,g)):g.isMeshPhongMaterial?(o(x,g),f(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(o(x,g),h(x,g),g.isMeshPhysicalMaterial&&d(x,g,y)):g.isMeshMatcapMaterial?(o(x,g),m(x,g)):g.isMeshDepthMaterial?o(x,g):g.isMeshDistanceMaterial?(o(x,g),M(x,g)):g.isMeshNormalMaterial?o(x,g):g.isLineBasicMaterial?(s(x,g),g.isLineDashedMaterial&&a(x,g)):g.isPointsMaterial?l(x,g,v,T):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function o(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,t(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===wt&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,t(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===wt&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,t(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,t(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let v=e.get(g),T=v.envMap,y=v.envMapRotation;T&&(x.envMap.value=T,x.envMapRotation.value.setFromMatrix4(ig.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Vp),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,x.aoMapTransform))}function s(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform))}function a(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,v,T){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*v,x.scale.value=T*.5,g.map&&(x.map.value=g.map,t(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function f(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function u(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function h(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function d(x,g,v){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===wt&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,g){g.matcap&&(x.matcap.value=g.matcap)}function M(x,g){let v=e.get(g).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Hp(n,e,t,i){let r={},o={};function s(v,T){let y=T.program;i.uniformBlockBinding(v,y,r[v.id])}function a(v,T){let y=r[v.id];y===void 0&&(m(v),y=l(v),r[v.id]=y,v.addEventListener("dispose",x));let L=T.program;i.updateUBOMapping(v,L);let A=e.render.frame;o[v.id]!==A&&(c(v),o[v.id]=A)}function l(v){let T=n.createBuffer(),y=v.__size,L=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,y,L),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(v){let T=r[v.id],y=v.uniforms,L=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let A=0,p=y.length;A<p;A++){let _=y[A];if(Array.isArray(_))for(let w=0,b=_.length;w<b;w++)f(_[w],A,w,L);else f(_,A,0,L)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,T,y,L){if(h(v,T,y,L)===!0){let A=v.__offset,p=v.value;if(Array.isArray(p)){let _=0;for(let w=0;w<p.length;w++){let b=p[w],U=M(b,!0);u(b,v.__data,_),_+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,v.__data)}}function u(v,T,y){typeof v=="number"||typeof v=="boolean"?T[y]=v:v.isMatrix3?(T[y]=v.elements[0],T[y+1]=v.elements[1],T[y+2]=v.elements[2],T[y+3]=0,T[y+4]=v.elements[3],T[y+5]=v.elements[4],T[y+6]=v.elements[5],T[y+7]=0,T[y+8]=v.elements[6],T[y+9]=v.elements[7],T[y+10]=v.elements[8],T[y+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-y),y):v.toArray(T,y)}function h(v,T,y,L){let A=v.value,p=T+"_"+y;if(Array.isArray(A)){L[p]===void 0&&(L[p]=[]);let _=L[p],w=!1;for(let b=0;b<A.length;b++)d(A[b],_,b)===!0&&(w=!0);return w}return d(A,L,p)}function d(v,T,y){if(T[y]===void 0)return typeof v=="number"||typeof v=="boolean"?T[y]=v:ArrayBuffer.isView(v)?T[y]=v.slice():T[y]=v.clone(),!0;{let L=T[y];if(typeof v=="number"||typeof v=="boolean"){if(L!==v)return T[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(L.equals(v)===!1)return L.copy(v),!0}}return!1}function m(v){let T=v.uniforms,y=0,L=16;for(let p=0,_=T.length;p<_;p++){let w=Array.isArray(T[p])?T[p]:[T[p]];for(let b=0,U=w.length;b<U;b++){let P=w[b],D=Array.isArray(P.value)?P.value:[P.value],F=Array.isArray(T[p])||Array.isArray(P.value),B=y;for(let z=0,Y=D.length;z<Y;z++){let X=D[z],H=M(X,F),j=y%L,K=j%H.boundary,ue=j+K;y+=K,ue!==0&&L-ue<H.storage&&(y+=L-ue),z===0&&(B=y),y+=H.storage}let q=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new q((y-B)/Float32Array.BYTES_PER_ELEMENT),P.__offset=B}}let A=y%L;return A>0&&(y+=L-A),v.__size=y,v.__cache={},this}function M(v,T){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function x(v){let T=v.target;T.removeEventListener("dispose",x),n.deleteBuffer(r[T.id]),delete r[T.id],delete o[T.id]}function g(){for(let v in r)n.deleteBuffer(r[v]);r={},o={}}return{bind:s,update:a,dispose:g}}var ng=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rn=null;function Wp(){return rn===null&&(rn=new Zr(ng,16,16,gi,Ht),rn.name="DFG_LUT",rn.minFilter=Ot,rn.magFilter=Ot,rn.wrapS=ai,rn.wrapT=ai,rn.generateMipmaps=!1,rn.needsUpdate=!0),rn}var Rs=class{constructor(e={}){let{canvas:t=Nf(),context:i=null,depth:r=!0,stencil:o=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=kt}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=s;let M=d,x=new Set([wr,br,Tr]),g=new Set([kt,$t,fn,un,yr,Er]),v=new Uint32Array(4),T=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,A=null,p=[],_=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,U=!1,P=null,D=null,F=null,B=null;this._outputColorSpace=oi;let q=0,z=0,Y=null,X=-1,H=null,j=new dt,K=new dt,ue=null,we=new De(0),Ve=0,qe=t.width,pt=t.height,Me=1,Ge=null,it=null,et=new dt(0,0,qe,pt),ut=new dt(0,0,qe,pt),Tt=!1,ae=new Yi,de=new Na,le=!1,be=!1,pe=new ze,Oe=new R,Le=new dt,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function ht(){return Y===null?Me:1}let N=i;function Ae(E,O){return t.getContext(E,O)}let ne,He,ie,Mt,Fe,Ye,C,S,V,re,ee,he,xe,$,Q,me,Re,I,J,oe,fe,ve,ye;try{let E={alpha:!0,depth:r,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),N===null){let O="webgl2";if(N=Ae(O,E),N===null)throw Ae(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(E){throw t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),ot("WebGLRenderer: "+E.message),E}function We(){ne=new ep(N),ne.init(),fe=new zp(N,ne),He=new qd(N,ne,e,fe),ie=new Bp(N,ne),He.reversedDepthBuffer&&h&&ie.buffers.depth.setReversed(!0),D=N.createFramebuffer(),F=N.createFramebuffer(),B=N.createFramebuffer(),Mt=new np(N),Fe=new wp,Ye=new Gp(N,ne,ie,Fe,He,fe,Mt),C=new jd(b),S=new Pu(N),ve=new Wd(N,S),V=new tp(N,S,Mt,ve),re=new op(N,V,S,ve,Mt),I=new rp(N,He,Ye),Q=new Yd(Fe),ee=new bp(b,C,ne,He,ve,Q),he=new kp(b,Fe),xe=new Pp,$=new Dp(ne),Re=new Hd(b,C,ie,re,m,l),me=new Op(b,re,He),ye=new Hp(N,Mt,He,ie),J=new Xd(N,ne,Mt),oe=new ip(N,ne,Mt),Mt.programs=ee.programs,b.capabilities=He,b.extensions=ne,b.properties=Fe,b.renderLists=xe,b.shadowMap=me,b.state=ie,b.info=Mt}M!==kt&&(w=new sp(M,t.width,t.height,a,r,o));let se=new ll(b,N);this.xr=se,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let E=ne.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ne.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(E){E===void 0||E===Me||(Me=E,this.setSize(qe,pt,!1))},this.getSize=function(E){return E.set(qe,pt)},this.setSize=function(E,O,Z=!0){if(se.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}qe=E,pt=O,t.width=Math.floor(E*Me),t.height=Math.floor(O*Me),Z===!0&&(t.style.width=E+"px",t.style.height=O+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(qe*Me,pt*Me).floor()},this.setDrawingBufferSize=function(E,O,Z){qe=E,pt=O,Me=Z,t.width=Math.floor(E*Z),t.height=Math.floor(O*Z),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(M===kt){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(j)},this.getViewport=function(E){return E.copy(et)},this.setViewport=function(E,O,Z,k){E.isVector4?et.set(E.x,E.y,E.z,E.w):et.set(E,O,Z,k),ie.viewport(j.copy(et).multiplyScalar(ht()).round())},this.getScissor=function(E){return E.copy(ut)},this.setScissor=function(E,O,Z,k){E.isVector4?ut.set(E.x,E.y,E.z,E.w):ut.set(E,O,Z,k),ie.scissor(K.copy(ut).multiplyScalar(ht()).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(E){ie.setScissorTest(Tt=E)},this.setOpaqueSort=function(E){Ge=E},this.setTransparentSort=function(E){it=E},this.getClearColor=function(E){return E.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,Z=!0){let k=0;if(E){let W=!1;if(Y!==null){let ge=Y.texture.format;W=x.has(ge)}if(W){let ge=Y.texture.type,Ce=g.has(ge),_e=Re.getClearColor(),Te=Re.getClearAlpha(),ke=_e.r,Xe=_e.g,mt=_e.b;Ce?(v[0]=ke,v[1]=Xe,v[2]=mt,v[3]=Te,N.clearBufferuiv(N.COLOR,0,v)):(T[0]=ke,T[1]=Xe,T[2]=mt,T[3]=Te,N.clearBufferiv(N.COLOR,0,T))}else k|=N.COLOR_BUFFER_BIT}O&&(k|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(k|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&N.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),P=E},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),w!==null&&w.dispose(),Re.dispose(),xe.dispose(),$.dispose(),Ye.dispose(),Fe.dispose(),C.dispose(),re.dispose(),V.dispose(),ve.dispose(),ye.dispose(),ee.dispose(),se.dispose(),se.removeEventListener("sessionstart",qc),se.removeEventListener("sessionend",Yc),Zn.stop()};function tt(E){E.preventDefault(),Il("WebGLRenderer: Context Lost."),U=!0}function Be(){Il("WebGLRenderer: Context Restored."),U=!1;let E=Mt.autoReset,O=me.enabled,Z=me.autoUpdate,k=me.needsUpdate,W=me.type;We(),Mt.autoReset=E,me.enabled=O,me.autoUpdate=Z,me.needsUpdate=k,me.type=W}function Ee(E){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function rt(E){let O=E.target;O.removeEventListener("dispose",rt),Dt(O)}function Dt(E){Ni(E),Fe.remove(E)}function Ni(E){let O=Fe.get(E).programs;O!==void 0&&(O.forEach(function(Z){ee.releaseProgram(Z)}),(E.isShaderMaterial||E.isNodeMaterial)&&ee.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,Z,k,W,ge){O===null&&(O=Je);let Ce=W.isMesh&&W.matrixWorld.determinantAffine()<0,_e=Am(E,O,Z,k,W);ie.setMaterial(k,Ce);let Te=Z.index,ke=1;if(k.wireframe===!0){if(Te=V.getWireframeAttribute(Z),Te===void 0)return;ke=2}let Xe=Z.drawRange,mt=Z.attributes.position,Ie=Xe.start*ke,ft=(Xe.start+Xe.count)*ke;ge!==null&&(Ie=Math.max(Ie,ge.start*ke),ft=Math.min(ft,(ge.start+ge.count)*ke)),Te!==null?(Ie=Math.max(Ie,0),ft=Math.min(ft,Te.count)):mt!=null&&(Ie=Math.max(Ie,0),ft=Math.min(ft,mt.count));let Ct=ft-Ie;if(Ct<0||Ct===1/0)return;ve.setup(W,k,_e,Z,Te);let yt,St=J;if(Te!==null&&(yt=S.get(Te),St=oe,St.setIndex(yt)),W.isMesh)k.wireframe===!0?(ie.setLineWidth(k.wireframeLinewidth*ht()),St.setMode(N.LINES)):St.setMode(N.TRIANGLES);else if(W.isLine){let Kt=k.linewidth;Kt===void 0&&(Kt=1),ie.setLineWidth(Kt*ht()),W.isLineSegments?St.setMode(N.LINES):W.isLineLoop?St.setMode(N.LINE_LOOP):St.setMode(N.LINE_STRIP)}else W.isPoints?St.setMode(N.POINTS):W.isSprite&&St.setMode(N.TRIANGLES);if(W.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))St.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Kt=W._multiDrawStarts,Pe=W._multiDrawCounts,ni=W._multiDrawCount,_t=Te?S.get(Te).bytesPerElement:1,Kn=Fe.get(k).currentProgram.getUniforms();for(let Jt=0;Jt<ni;Jt++)Kn.setValue(N,"_gl_DrawID",Jt),St.render(Kt[Jt]/_t,Pe[Jt])}else if(W.isInstancedMesh)St.renderInstances(Ie,Ct,W.count);else if(Z.isInstancedBufferGeometry){let Kt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Pe=Math.min(Z.instanceCount,Kt);St.renderInstances(Ie,Ct,Pe)}else St.render(Ie,Ct)};function Xc(E,O,Z,k){P!==null&&E.isNodeMaterial&&P.setObject(k,E),le===!0&&Q.setState(E,Z,!1),E.transparent===!0&&E.side===ri&&E.forceSinglePass===!1?(E.side=wt,E.needsUpdate=!0,yo(E,O,k),E.side=bi,E.needsUpdate=!0,yo(E,O,k),E.side=ri):yo(E,O,k)}this.compile=function(E,O,Z=null){Z===null&&(Z=E),P!==null&&P.renderStart(E,O,Z),A=$.get(Z),A.init(O),_.push(A),Z.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),E!==Z&&E.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),A.setupLights(),P!==null&&P.updateLights(A.state.lightsArray),be=this.localClippingEnabled,le=Q.init(this.clippingPlanes,be),le===!0&&Q.setGlobalState(this.clippingPlanes,O),P!==null&&me.render(A.state.shadowsArray,Z,O);let k=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ge=W.material;if(ge)if(Array.isArray(ge))for(let Ce=0;Ce<ge.length;Ce++){let _e=ge[Ce];Xc(_e,Z,O,W),k.add(_e)}else Xc(ge,Z,O,W),k.add(ge)}),A=_.pop(),P!==null&&P.renderEnd(),k},this.compileAsync=function(E,O,Z=null){let k=this.compile(E,O,Z);return new Promise(W=>{function ge(){if(k.forEach(function(Ce){let Te=Fe.get(Ce).currentProgram;(Te===void 0||Te.isReady())&&k.delete(Ce)}),k.size===0){W(E);return}setTimeout(ge,10)}ne.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let wl=null;function ym(E){wl&&wl(E)}function qc(){Zn.stop()}function Yc(){Zn.start()}let Zn=new Cu;Zn.setAnimationLoop(ym),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(E){wl=E,se.setAnimationLoop(E),E===null?Zn.stop():Zn.start()},se.addEventListener("sessionstart",qc),se.addEventListener("sessionend",Yc),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;P!==null&&P.renderStart(E,O);let Z=se.enabled===!0&&se.isPresenting===!0,k=w!==null&&(Y===null||Z)&&w.begin(b,Y);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(O),O=se.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,O,Y),A=$.get(E,_.length),A.init(O),A.state.textureUnits=Ye.getTextureUnits(),_.push(A),pe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?de.setFromArrayCamera(O):ae.setFromProjectionMatrix(pe,Wt,O.reversedDepth),be=this.localClippingEnabled,le=Q.init(this.clippingPlanes,be),L=xe.get(E,p.length),L.init(),p.push(L),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Ce=b.xr.getDepthSensingMesh();Ce!==null&&Rl(Ce,O,-1/0,b.sortObjects)}Rl(E,O,0,b.sortObjects),L.finish(),P!==null&&P.updateLights(A.state.lightsArray),b.sortObjects===!0&&L.sort(Ge,it),nt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,nt&&Re.addToRenderList(L,E),this.info.autoReset===!0&&this.info.reset(),le===!0&&Q.beginShadows();let W=A.state.shadowsArray;if(me.render(W,E,O),le===!0&&Q.endShadows(),(k&&w.hasRenderPass())===!1){let Ce=L.opaque,_e=L.transmissive;if(A.setupLights(),O.isArrayCamera){let Te=O.cameras;if(_e.length>0)for(let ke=0,Xe=Te.length;ke<Xe;ke++){let mt=Te[ke];Kc(Ce,_e,E,mt)}nt&&Re.render(E);for(let ke=0,Xe=Te.length;ke<Xe;ke++){let mt=Te[ke];Zc(L,E,mt,mt.viewport)}}else _e.length>0&&Kc(Ce,_e,E,O),nt&&Re.render(E),Zc(L,E,O)}Y!==null&&z===0&&(Ye.updateMultisampleRenderTarget(Y),Ye.updateRenderTargetMipmap(Y)),k&&w.end(b),E.isScene===!0&&E.onAfterRender(b,E,O),ve.resetDefaultState(),X=-1,H=null,_.pop(),_.length>0?(A=_[_.length-1],Ye.setTextureUnits(A.state.textureUnits),le===!0&&Q.setGlobalState(b.clippingPlanes,A.state.camera)):A=null,p.pop(),p.length>0?L=p[p.length-1]:L=null,P!==null&&P.renderEnd()};function Rl(E,O,Z,k){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)A.pushLight(E),E.castShadow&&A.pushShadow(E);else if(E.isSprite){let Ce=O.isArrayCamera?de:ae;if(!E.frustumCulled||E.intersectsFrustum(Ce)){k&&Le.setFromMatrixPosition(E.matrixWorld).applyMatrix4(pe);let _e=re.update(E),Te=E.material;Te.visible&&L.push(E,_e,Te,Z,Le.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let Ce=O.isArrayCamera?de:ae;if(!E.frustumCulled||E.intersectsFrustum(Ce)){let _e=re.update(E),Te=E.material;if(k&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Le.copy(E.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Le.copy(_e.boundingSphere.center)),Le.applyMatrix4(E.matrixWorld).applyMatrix4(pe)),Array.isArray(Te)){let ke=_e.groups;for(let Xe=0,mt=ke.length;Xe<mt;Xe++){let Ie=ke[Xe],ft=Te[Ie.materialIndex];ft&&ft.visible&&L.push(E,_e,ft,Z,Le.z,Ie,O)}}else Te.visible&&L.push(E,_e,Te,Z,Le.z,null,O)}}}let ge=E.children;for(let Ce=0,_e=ge.length;Ce<_e;Ce++)Rl(ge[Ce],O,Z,k)}function Zc(E,O,Z,k){let{opaque:W,transmissive:ge,transparent:Ce}=E;A.setupLightsView(Z),le===!0&&Q.setGlobalState(b.clippingPlanes,Z),k&&ie.viewport(j.copy(k)),W.length>0&&Os(W,O,Z),ge.length>0&&Os(ge,O,Z),Ce.length>0&&Os(Ce,O,Z),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function Kc(E,O,Z,k){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[k.id]===void 0){let Ie=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[k.id]=new fi(1,1,{generateMipmaps:!0,type:Ie?Ht:kt,minFilter:Gi,samples:Math.max(4,He.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}let ge=A.state.transmissionRenderTarget[k.id],Ce=k.viewport||j;ge.setSize(Ce.z*b.transmissionResolutionScale,Ce.w*b.transmissionResolutionScale);let _e=b.getRenderTarget(),Te=b.getActiveCubeFace(),ke=b.getActiveMipmapLevel();b.setRenderTarget(ge),b.getClearColor(we),Ve=b.getClearAlpha(),Ve<1&&b.setClearColor(16777215,.5),b.clear(),nt&&Re.render(Z);let Xe=b.toneMapping;b.toneMapping=di;let mt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),A.setupLightsView(k),le===!0&&Q.setGlobalState(b.clippingPlanes,k),Os(E,Z,k),Ye.updateMultisampleRenderTarget(ge),Ye.updateRenderTargetMipmap(ge),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let ft=0,Ct=O.length;ft<Ct;ft++){let yt=O[ft],{object:St,geometry:Kt,material:Pe,group:ni}=yt;if(Pe.side===ri&&St.layers.test(k.layers)){let _t=Pe.side;Pe.side=wt,Pe.needsUpdate=!0,Jc(St,Z,k,Kt,Pe,ni),Pe.side=_t,Pe.needsUpdate=!0,Ie=!0}}Ie===!0&&(Ye.updateMultisampleRenderTarget(ge),Ye.updateRenderTargetMipmap(ge))}b.setRenderTarget(_e,Te,ke),b.setClearColor(we,Ve),mt!==void 0&&(k.viewport=mt),b.toneMapping=Xe}function Os(E,O,Z){let k=O.isScene===!0?O.overrideMaterial:null;for(let W=0,ge=E.length;W<ge;W++){let Ce=E[W],{object:_e,geometry:Te,group:ke}=Ce,Xe=Ce.material;Xe.allowOverride===!0&&k!==null&&(Xe=k),_e.layers.test(Z.layers)&&Jc(_e,O,Z,Te,Xe,ke)}}function Jc(E,O,Z,k,W,ge){P!==null&&W.isNodeMaterial&&P.setObject(E,W),E.onBeforeRender(b,O,Z,k,W,ge),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(b,O,Z,k,E,ge),W.transparent===!0&&W.side===ri&&W.forceSinglePass===!1?(W.side=wt,W.needsUpdate=!0,b.renderBufferDirect(Z,O,k,W,E,ge),W.side=bi,W.needsUpdate=!0,b.renderBufferDirect(Z,O,k,W,E,ge),W.side=ri):b.renderBufferDirect(Z,O,k,W,E,ge),E.onAfterRender(b,O,Z,k,W,ge)}function $c(E){let O=0;for(let Z of E)Z.texture!==null&&O++;return O}function yo(E,O,Z){O.isScene!==!0&&(O=Je);let k=Fe.get(E),W=A.state.lights,ge=A.state.shadowsArray,Ce=W.state.version,_e=ee.getParameters(E,W.state,ge,O,Z,A.state.lightProbeGridArray),Te=ee.getProgramCacheKey(_e),ke=k.programs;k.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,k.fog=O.fog;let Xe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;k.envMap=C.get(E.envMap||k.environment,Xe),k.envMapRotation=k.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,ke===void 0&&(E.addEventListener("dispose",rt),ke=new Map,k.programs=ke,k.programVariants=new Map);let mt=ke.get(Te);if(mt!==void 0){if(k.currentProgram===mt&&k.lightsStateVersion===Ce)return jc(E,_e),mt}else _e.uniforms=ee.getUniforms(E),P!==null&&E.isNodeMaterial&&P.build(E,Z,_e),E.onBeforeCompile(_e,b),mt=ee.acquireProgram(_e,Te),ke.set(Te,mt),k.uniforms=_e.uniforms;let Ie=k.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ie.clippingPlanes=Q.uniform),jc(E,_e),k.needsLights=bm(E),k.lightsStateVersion=Ce,k.needsLights&&(Ie.ambientLightColor.value=W.state.ambient,Ie.sunLights.value=W.state.sun,Ie.sunLightShadows.value=W.state.sunShadow,Ie.directionalLights.value=W.state.directional,Ie.directionalLightShadows.value=W.state.directionalShadow,Ie.spotLights.value=W.state.spot,Ie.spotLightShadows.value=W.state.spotShadow,Ie.rectAreaLights.value=W.state.rectArea,Ie.ltc_1.value=W.state.rectAreaLTC1,Ie.ltc_2.value=W.state.rectAreaLTC2,Ie.pointLights.value=W.state.point,Ie.pointLightShadows.value=W.state.pointShadow,Ie.hemisphereLights.value=W.state.hemi,Ie.sunShadowMatrix.value=W.state.sunShadowMatrix,Ie.sunShadowCascade.value=W.state.sunShadowCascade,Ie.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ie.spotLightMatrix.value=W.state.spotLightMatrix,Ie.spotLightMap.value=W.state.spotLightMap,Ie.pointShadowMatrix.value=W.state.pointShadowMatrix),k.numLightProbeGrids=$c(A.state.lightProbeGridArray),k.currentProgram=mt,k.uniformsList=null,mt}function Em(E,O,Z,k,W){let ge=Fe.get(E),Ce=ge.currentProgram.id+","+k+","+W,_e=ge.programVariants.get(Ce);return _e===void 0?(_e=yo(E,O,Z),ge.programVariants.set(Ce,_e)):(ge.currentProgram=_e,ge.uniformsList=null,ge.outputColorSpace=k,ge.toneMapping=W),_e}function Qc(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=Hn.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function jc(E,O){let Z=Fe.get(E);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function Am(E,O,Z,k,W){O.isScene!==!0&&(O=Je),Ye.resetTextureUnits();let ge=O.fog,Ce=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?O.environment:null,_e=Y===null?b.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Ke.workingColorSpace,Te=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,ke=C.get(k.envMap||Ce,Te),Xe=k.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,mt=!!Z.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ie=!!Z.morphAttributes.position,ft=!!Z.morphAttributes.normal,Ct=!!Z.morphAttributes.color,yt=di;k.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(yt=b.toneMapping);let St=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Kt=St!==void 0?St.length:0,Pe=Fe.get(k),ni=A.state.lights;if(le===!0&&(be===!0||E!==H)){let bt=E===H&&k.id===X;Q.setState(k,E,bt)}let _t=!1,Kn=!1;k.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==ni.state.version||W.isBatchedMesh&&Pe.batching===!1||!W.isBatchedMesh&&Pe.batching===!0||W.isBatchedMesh&&Pe.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Pe.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Pe.instancing===!1||!W.isInstancedMesh&&Pe.instancing===!0||W.isSkinnedMesh&&Pe.skinning===!1||!W.isSkinnedMesh&&Pe.skinning===!0||W.isInstancedMesh&&Pe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Pe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Pe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Pe.instancingMorph===!1&&W.morphTexture!==null||Pe.envMap!==ke||k.fog===!0&&Pe.fog!==ge||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==Q.numPlanes||Pe.numIntersection!==Q.numIntersection)||Pe.vertexAlphas!==Xe||Pe.vertexTangents!==mt||Pe.morphTargets!==Ie||Pe.morphNormals!==ft||Pe.morphColors!==Ct||Pe.morphTargetsCount!==Kt||Pe.numLightProbeGrids!==$c(A.state.lightProbeGridArray)?_t=!0:(Pe.outputColorSpace!==_e||Pe.toneMapping!==yt)&&(Kn=!0):(_t=!0,Pe.__version=k.version);let Jt=Pe.currentProgram;(_t===!0||Kn===!0)&&(Jt=Kn===!0?Em(k,O,W,_e,yt):yo(k,O,W),P&&k.isNodeMaterial&&P.onUpdateProgram(k,Jt,Pe));let Bs=!1,bn=!1,Jn=!1,gt=Jt.getUniforms(),Vt=Pe.uniforms;if(ie.useProgram(Jt.program)&&(Bs=!0,bn=!0,Jn=!0),k.id!==X&&(X=k.id,bn=!0),Bs||H!==E){ie.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),gt.setValue(N,"projectionMatrix",E.projectionMatrix),gt.setValue(N,"viewMatrix",E.matrixWorldInverse);let Nt=gt.map.cameraPosition;Nt!==void 0&&Nt.setValue(N,Oe.setFromMatrixPosition(E.matrixWorld)),He.logarithmicDepthBuffer&&gt.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&gt.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),H!==E&&(H=E,bn=!0,Jn=!0)}if(Pe.needsLights&&(ni.state.sunShadowMap.length>0&&gt.setValue(N,"sunShadowMap",ni.state.sunShadowMap,Ye),ni.state.directionalShadowMap.length>0&&gt.setValue(N,"directionalShadowMap",ni.state.directionalShadowMap,Ye),ni.state.spotShadowMap.length>0&&gt.setValue(N,"spotShadowMap",ni.state.spotShadowMap,Ye),ni.state.pointShadowMap.length>0&&gt.setValue(N,"pointShadowMap",ni.state.pointShadowMap,Ye)),W.isSkinnedMesh){gt.setOptional(N,W,"bindMatrix"),gt.setOptional(N,W,"bindMatrixInverse");let bt=W.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),gt.setValue(N,"boneTexture",bt.boneTexture,Ye))}W.isBatchedMesh&&(gt.setOptional(N,W,"batchingTexture"),gt.setValue(N,"batchingTexture",W._matricesTexture,Ye),gt.setOptional(N,W,"batchingIdTexture"),gt.setValue(N,"batchingIdTexture",W._indirectTexture,Ye),gt.setOptional(N,W,"batchingColorTexture"),W._colorsTexture!==null&&gt.setValue(N,"batchingColorTexture",W._colorsTexture,Ye));let Oi=Z.morphAttributes;if((Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)&&I.update(W,Z,Jt),(bn||Pe.receiveShadow!==W.receiveShadow)&&(Pe.receiveShadow=W.receiveShadow,gt.setValue(N,"receiveShadow",W.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&O.environment!==null&&(Vt.envMapIntensity.value=O.environmentIntensity),Vt.dfgLUT!==void 0&&(Vt.dfgLUT.value=Wp()),bn){if(gt.setValue(N,"toneMappingExposure",b.toneMappingExposure),Pe.needsLights&&Tm(Vt,Jn),ge&&k.fog===!0&&he.refreshFogUniforms(Vt,ge),he.refreshMaterialUniforms(Vt,k,Me,pt,A.state.transmissionRenderTarget[E.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){let bt=y,Nt=0;for(let $i of A.state.lightProbeGridArray)$i.texture!==null&&(bt.textures[Nt]=$i.texture,bt.min[Nt]=$i.boundingBox.min,bt.max[Nt]=$i.boundingBox.max,bt.resolution[Nt]=$i.resolution,bt.intensity[Nt]=$i.intensity,Nt++);for(let $i in bt)bt[$i].length=Nt;Vt.probesSH.value=bt.textures,Vt.probesMin.value=bt.min,Vt.probesMax.value=bt.max,Vt.probesResolution.value=bt.resolution,Vt.probesIntensity.value=bt.intensity}Hn.upload(N,Qc(Pe),Vt,Ye)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Hn.upload(N,Qc(Pe),Vt,Ye),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&gt.setValue(N,"center",W.center),gt.setValue(N,"modelViewMatrix",W.modelViewMatrix),gt.setValue(N,"normalMatrix",W.normalMatrix),gt.setValue(N,"modelMatrix",W.matrixWorld),k.uniformsGroups!==void 0){let bt=k.uniformsGroups;for(let Nt=0,$i=bt.length;Nt<$i;Nt++){let tf=bt[Nt];ye.update(tf,Jt),ye.bind(tf,Jt)}}return Jt}function Tm(E,O){E.ambientLightColor.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function bm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(E,O,Z){let k=Fe.get(E);k.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Fe.get(E.texture).__webglTexture=O,Fe.get(E.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:Z,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let Z=Fe.get(E);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,Z=0){Y=E,q=O,z=Z;let k=null,W=!1,ge=!1;if(E){let _e=Fe.get(E);if(_e.__useDefaultFramebuffer!==void 0){ie.bindFramebuffer(N.FRAMEBUFFER,_e.__webglFramebuffer),j.copy(E.viewport),K.copy(E.scissor),ue=E.scissorTest,ie.viewport(j),ie.scissor(K),ie.setScissorTest(ue),X=-1;return}else if(_e.__webglFramebuffer===void 0)Ye.setupRenderTarget(E);else if(_e.__hasExternalTextures)Ye.rebindTextures(E,Fe.get(E.texture).__webglTexture,Fe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Xe=E.depthTexture;if(_e.__boundDepthTexture!==Xe){if(Xe!==null&&Fe.has(Xe)&&(E.width!==Xe.image.width||E.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(E)}}let Te=E.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ge=!0);let ke=Fe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ke[O])?k=ke[O][Z]:k=ke[O],W=!0):E.samples>0&&Ye.useMultisampledRTT(E)===!1?k=Fe.get(E).__webglMultisampledFramebuffer:Array.isArray(ke)?k=ke[Z]:k=ke,j.copy(E.viewport),K.copy(E.scissor),ue=E.scissorTest}else j.copy(et).multiplyScalar(Me).round(),K.copy(ut).multiplyScalar(Me).round(),ue=Tt;if(Z!==0&&(k=D),ie.bindFramebuffer(N.FRAMEBUFFER,k)&&ie.drawBuffers(E,k),ie.viewport(j),ie.scissor(K),ie.setScissorTest(ue),W){let _e=Fe.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+O,_e.__webglTexture,Z)}else if(ge){let _e=O;for(let Te=0;Te<E.textures.length;Te++){let ke=Fe.get(E.textures[Te]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Te,ke.__webglTexture,Z,_e)}}else if(E!==null&&Z!==0){let _e=Fe.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,_e.__webglTexture,Z)}X=-1};function ef(E){let O=Fe.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=He.textureFormatReadable(E.format),O.__typeReadable=He.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,Z,k,W,ge,Ce,_e=0){if(!(E&&E.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Fe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ce!==void 0&&(Te=Te[Ce]),Array.isArray(Te)&&(Te=Te[0]),Te){let ke=ie.getBoundFramebuffer(N.READ_FRAMEBUFFER);ie.bindFramebuffer(N.READ_FRAMEBUFFER,Te);try{let Xe=E.textures[_e],mt=Xe.format,Ie=Xe.type;E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+_e);let ft=ef(Xe);if(ft.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-k&&Z>=0&&Z<=E.height-W&&N.readPixels(O,Z,k,W,fe.convert(mt),fe.convert(Ie),ge)}finally{ie.bindFramebuffer(N.READ_FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(E,O,Z,k,W,ge,Ce,_e=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Fe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ce!==void 0&&(Te=Te[Ce]),Array.isArray(Te)&&(Te=Te[0]),Te)if(O>=0&&O<=E.width-k&&Z>=0&&Z<=E.height-W){let ke=ie.getBoundFramebuffer(N.READ_FRAMEBUFFER);ie.bindFramebuffer(N.READ_FRAMEBUFFER,Te);let Xe=E.textures[_e],mt=Xe.format,Ie=Xe.type;E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+_e);let ft=ef(Xe);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ct=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ct),N.bufferData(N.PIXEL_PACK_BUFFER,ge.byteLength,N.STREAM_READ),N.readPixels(O,Z,k,W,fe.convert(mt),fe.convert(Ie),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),ie.bindFramebuffer(N.READ_FRAMEBUFFER,ke);let yt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Bf(N,yt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ct),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ge),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Ct),N.deleteSync(yt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,Z=0){let k=Math.pow(2,-Z),W=Math.floor(E.image.width*k),ge=Math.floor(E.image.height*k),Ce=O!==null?O.x:0,_e=O!==null?O.y:0;Ye.setTexture2D(E,0),ie.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,Z,0,0,Ce,_e,W,ge),ie.unbindTexture()},this.copyTextureToTexture=function(E,O,Z=null,k=null,W=0,ge=0){let Ce,_e,Te,ke,Xe,mt,Ie,ft,Ct,yt=E.isCompressedTexture?E.mipmaps[ge]:E.image;if(Z!==null)Ce=Z.max.x-Z.min.x,_e=Z.max.y-Z.min.y,Te=Z.isBox3?Z.max.z-Z.min.z:1,ke=Z.min.x,Xe=Z.min.y,mt=Z.isBox3?Z.min.z:0;else{let gt=Math.pow(2,-W);Ce=Math.floor(E.width*gt),_e=Math.floor(E.height*gt),E.isDataArrayTexture?Te=yt.depth:E.isData3DTexture?Te=Math.floor(yt.depth*gt):Te=1,ke=0,Xe=0,mt=0}k!==null?(Ie=k.x,ft=k.y,Ct=k.z):(Ie=0,ft=0,Ct=0);let St=fe.convert(O.format),Kt=fe.convert(O.type),Pe;O.isData3DTexture?(Ye.setTexture3D(O,0),Pe=N.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ye.setTexture2DArray(O,0),Pe=N.TEXTURE_2D_ARRAY):(Ye.setTexture2D(O,0),Pe=N.TEXTURE_2D),ie.activeTexture(N.TEXTURE0),ie.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,O.flipY),ie.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ie.pixelStorei(N.UNPACK_ALIGNMENT,O.unpackAlignment);let ni=ie.getParameter(N.UNPACK_ROW_LENGTH),_t=ie.getParameter(N.UNPACK_IMAGE_HEIGHT),Kn=ie.getParameter(N.UNPACK_SKIP_PIXELS),Jt=ie.getParameter(N.UNPACK_SKIP_ROWS),Bs=ie.getParameter(N.UNPACK_SKIP_IMAGES);ie.pixelStorei(N.UNPACK_ROW_LENGTH,yt.width),ie.pixelStorei(N.UNPACK_IMAGE_HEIGHT,yt.height),ie.pixelStorei(N.UNPACK_SKIP_PIXELS,ke),ie.pixelStorei(N.UNPACK_SKIP_ROWS,Xe),ie.pixelStorei(N.UNPACK_SKIP_IMAGES,mt);let bn=E.isDataArrayTexture||E.isData3DTexture,Jn=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let gt=Fe.get(E),Vt=Fe.get(O),Oi=Fe.get(gt.__renderTarget),bt=Fe.get(Vt.__renderTarget);ie.bindFramebuffer(N.READ_FRAMEBUFFER,Oi.__webglFramebuffer),ie.bindFramebuffer(N.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Nt=0;Nt<Te;Nt++)bn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Fe.get(E).__webglTexture,W,mt+Nt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Fe.get(O).__webglTexture,ge,Ct+Nt)),N.blitFramebuffer(ke,Xe,ke+Ce,Xe+_e,Ie,ft,Ie+Ce,ft+_e,N.DEPTH_BUFFER_BIT,N.NEAREST);ie.bindFramebuffer(N.READ_FRAMEBUFFER,null),ie.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||Fe.has(E)){let gt=Fe.get(E),Vt=Fe.get(O);ie.bindFramebuffer(N.READ_FRAMEBUFFER,F),ie.bindFramebuffer(N.DRAW_FRAMEBUFFER,B);for(let Oi=0;Oi<Te;Oi++)bn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,gt.__webglTexture,W,mt+Oi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,gt.__webglTexture,W),Jn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Vt.__webglTexture,ge,Ct+Oi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Vt.__webglTexture,ge),W!==0?N.blitFramebuffer(ke,Xe,ke+Ce,Xe+_e,Ie,ft,Ie+Ce,ft+_e,N.COLOR_BUFFER_BIT,N.NEAREST):Jn?N.copyTexSubImage3D(Pe,ge,Ie,ft,Ct+Oi,ke,Xe,Ce,_e):N.copyTexSubImage2D(Pe,ge,Ie,ft,ke,Xe,Ce,_e);ie.bindFramebuffer(N.READ_FRAMEBUFFER,null),ie.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Jn?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(Pe,ge,Ie,ft,Ct,Ce,_e,Te,St,Kt,yt.data):O.isCompressedArrayTexture?N.compressedTexSubImage3D(Pe,ge,Ie,ft,Ct,yt.width,yt.height,Te,St,yt.data):N.texSubImage3D(Pe,ge,Ie,ft,Ct,Ce,_e,Te,St,Kt,yt):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ge,Ie,ft,Ce,_e,St,Kt,yt.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ge,Ie,ft,yt.width,yt.height,St,yt.data):N.texSubImage2D(N.TEXTURE_2D,ge,Ie,ft,Ce,_e,St,Kt,yt);ie.pixelStorei(N.UNPACK_ROW_LENGTH,ni),ie.pixelStorei(N.UNPACK_IMAGE_HEIGHT,_t),ie.pixelStorei(N.UNPACK_SKIP_PIXELS,Kn),ie.pixelStorei(N.UNPACK_SKIP_ROWS,Jt),ie.pixelStorei(N.UNPACK_SKIP_IMAGES,Bs),ge===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&N.generateMipmap(Pe),ie.unbindTexture()},this.initRenderTarget=function(E){Fe.get(E).__webglFramebuffer===void 0&&Ye.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ye.setTextureCube(E,0):E.isData3DTexture?Ye.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ye.setTexture2DArray(E,0):Ye.setTexture2D(E,0),ie.unbindTexture()},this.resetState=function(){q=0,z=0,Y=null,ie.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var Cs=new R;function Fi(n,e,t,i,r,o){let s=2*Math.PI*r/4,a=Math.max(o-2*r,0),l=Math.PI/4;Cs.copy(e),Cs[i]=0,Cs.normalize();let c=.5*s/(s+a),f=1-Cs.angleTo(n)/l;return Math.sign(Cs[t])===1?f*c:a/(s+a)+c+c*(1-f)}var cl=class n extends ui{constructor(e=1,t=1,i=1,r=2,o=.1){let s=r*2+1;if(o=Math.min(e/2,t/2,i/2,o),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:o},s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new R,c=new R,f=new R(e,t,i).divideScalar(2).subScalar(o),u=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,M=new R,x=.5/s;for(let g=0,v=0;g<u.length;g+=3,v+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),u[g+0]=f.x*Math.sign(l.x)+c.x*o,u[g+1]=f.y*Math.sign(l.y)+c.y*o,u[g+2]=f.z*Math.sign(l.z)+c.z*o,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/m)){case 0:M.set(1,0,0),d[v+0]=Fi(M,c,"z","y",o,i),d[v+1]=1-Fi(M,c,"y","z",o,t);break;case 1:M.set(-1,0,0),d[v+0]=1-Fi(M,c,"z","y",o,i),d[v+1]=1-Fi(M,c,"y","z",o,t);break;case 2:M.set(0,1,0),d[v+0]=1-Fi(M,c,"x","z",o,e),d[v+1]=Fi(M,c,"z","x",o,i);break;case 3:M.set(0,-1,0),d[v+0]=1-Fi(M,c,"x","z",o,e),d[v+1]=1-Fi(M,c,"z","x",o,i);break;case 4:M.set(0,0,1),d[v+0]=1-Fi(M,c,"x","y",o,e),d[v+1]=1-Fi(M,c,"y","x",o,t);break;case 5:M.set(0,0,-1),d[v+0]=Fi(M,c,"x","y",o,e),d[v+1]=1-Fi(M,c,"y","x",o,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var ce={night:727866,blue:1255759,aqua:5497820,teal:752245,orange:16737843,pale:13161448,steel:9348038,dark:660520,warm:16766106,green:5107855,red:16726858,gold:14725216},at=n=>[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255],on=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),At=(n,e,t)=>{let i=on((t-n)/(e-n));return i*i*(3-2*i)},yi=(n,e,t)=>n+(e-n)*t;function Ls(n){let e=n>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function qp(){let n=new ys({vertexColors:!0,envMapIntensity:1});return n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aMat;varying vec3 vMat;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMat=aMat;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vMat;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vMat.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vMat.y;").replace("#include <emissivemap_fragment>",`
        float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
        totalEmissiveRadiance=vColor.rgb*vMat.z+vec3(.16,.24,.36)*rim*(.35+.65*clamp(normal.y,0.,1.))*(1.-clamp(vMat.z,0.,1.))*(1.-.9*max(vColor.r,max(vColor.g,vColor.b)));`)},n}var Sn=new R,Xp=new Ne,fl=new De,rg=new si,Rc=new Xt,Qe=(n=0,e=0,t=0,i=0,r=0,o=0,s=1,a=s,l=s)=>new ze().compose(new R(n,e,t),Rc.setFromEuler(rg.set(i,r,o)).clone(),new R(s,a,l)),ul=new Map,Ps=(n,e)=>{let t=ul.get(n);return t||ul.set(n,t=e()),t},Yp=()=>{ul.forEach(n=>n.dispose()),ul.clear()},G={matte:[.88,0,0],paint:[.42,.1,0],gloss:[.2,.25,0],metal:[.36,.85,0],cast:[.5,.7,0],chrome:[.18,1,0],rubber:[.75,0,0],glass:[.07,.3,0],glow:[1,0,2.2],soft:[1,0,.9]},Et=class{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.i=[],this.stack=[new ze]}get top(){return this.stack[this.stack.length-1]}at(e,t){return this.stack.push(this.top.clone().multiply(e)),t(this),this.stack.pop(),this}add(e,t,i=G.matte,r=null,o=null){let s=r?this.top.clone().multiply(r):this.top,a=e.attributes.position,l=e.attributes.normal;Xp.getNormalMatrix(s),fl.set(t);let c=this.p.length/3,f=s.determinant()<0;for(let d=0;d<a.count;d++){let m=o?o(a.getX(d),a.getY(d),a.getZ(d)):1;Sn.fromBufferAttribute(a,d).applyMatrix4(s),this.p.push(Sn.x,Sn.y,Sn.z),Sn.fromBufferAttribute(l,d).applyMatrix3(Xp).normalize(),this.n.push(Sn.x,Sn.y,Sn.z),this.c.push(fl.r*m,fl.g*m,fl.b*m),this.m.push(i[0],i[1],i[2])}let u=e.index,h=u?u.count:a.count;for(let d=0;d<h;d+=3){let m=u?u.getX(d):d,M=u?u.getX(d+1):d+1,x=u?u.getX(d+2):d+2;this.i.push(c+m,c+(f?x:M),c+(f?M:x))}return this}box(e,t,i,r,o,s,a,l,c=.04,f=1,u=null){c=Math.min(c,e/2.01,t/2.01,i/2.01),Math.min(e,t,i)<.075&&f<2&&(c=0);let h=`b${e.toFixed(3)},${t.toFixed(3)},${i.toFixed(3)},${c.toFixed(3)},${f}`,d=Ps(h,()=>c<.016?new ui(e,t,i):new cl(e,t,i,f,c));return this.add(d,a,l,u?Qe(r,o+t/2,s,...u):Qe(r,o+t/2,s))}cyl(e,t,i,r,o,s,a,l,c=16,f="y"){let u=Ps(`c${e.toFixed(3)},${t.toFixed(3)},${i.toFixed(3)},${c}`,()=>new fr(e,t,i,c));return this.add(u,a,l,f==="x"?Qe(r,o,s,0,0,-Math.PI/2):f==="z"?Qe(r,o,s,Math.PI/2):Qe(r,o,s))}sph(e,t,i,r,o,s,a=1,l=1,c=1,f=14){return this.add(Ps("s"+f,()=>new On(1,f,Math.ceil(f*.7))),o,s,Qe(t,i,r,0,0,0,e*a,e*l,e*c))}ring(e,t,i,r,o,s,a,l="z",c=6,f=24){let u=Ps(`t${e.toFixed(3)},${t.toFixed(3)},${c},${f}`,()=>new qa(e,t,c,f));return this.add(u,s,a,l==="y"?Qe(i,r,o,Math.PI/2):l==="x"?Qe(i,r,o,0,Math.PI/2):Qe(i,r,o))}rod(e,t,i,r,o=G.metal,s=5){let a=new R(...e),l=new R(...t).sub(a),c=l.length();Rc.setFromUnitVectors(Sn.set(0,1,0),l.normalize());let f=new ze().compose(a.addScaledVector(l,c/2),Rc.clone(),new R(i,c,i));return this.add(Ps("rod"+s,()=>new fr(1,1,1,s,1)),r,o,f)}tube(e,t,i,r=G.rubber,o=28,s=7){let a=new so(new In(e.map(l=>new R(...l))),o,t,s);return this.add(a,i,r),a.dispose(),this}patch(e,t,i,r,o,s,a,l,c,{rings:f=3,seg:u=5,grad:h=null,flip:d=!1}={}){let m=[],M=Math.PI/2,x=Math.min(s,r,o);[[1,1],[-1,1],[-1,-1],[1,-1]].forEach(([U,P],D)=>{for(let F=0;F<=u;F++){let B=D*M+M*F/u;m.push([U*(r-x)+x*Math.cos(B),P*(o-x)+x*Math.sin(B)])}});let g=[],v=[],T=[],y=m.length,L=new R,A=new R,p=new R,_=(U,P)=>{let F=e(t+U,i+P);L.copy(e(t+U+.004,i+P)).sub(e(t+U-.004,i+P)),A.copy(e(t+U,i+P+.004)).sub(e(t+U,i+P-.004)),p.crossVectors(L,A).normalize(),d&&p.negate(),g.push(F.x+p.x*a,F.y+p.y*a,F.z+p.z*a),v.push(p.x,p.y,p.z)};_(0,0);for(let U=1;U<=f;U++)m.forEach(([P,D])=>_(P*U/f,D*U/f));let w=(U,P,D)=>d?T.push(U,D,P):T.push(U,P,D);for(let U=0;U<y;U++){let P=(U+1)%y;w(0,1+U,1+P);for(let D=0;D<f-1;D++){let F=1+D*y,B=F+y;w(F+U,B+U,B+P),w(F+U,B+P,F+P)}}let b=new je;return b.setAttribute("position",new lt(new Float32Array(g),3)),b.setAttribute("normal",new lt(new Float32Array(v),3)),b.setIndex(T),this.add(b,l,c,null,h)}geometry(){let e=new je,t=i=>new lt(new Float32Array(i),3);return e.setAttribute("position",t(this.p)),e.setAttribute("normal",t(this.n)),e.setAttribute("color",t(this.c)),e.setAttribute("aMat",t(this.m)),e.setIndex(this.p.length/3>65535?new lt(new Uint32Array(this.i),1):new lt(new Uint16Array(this.i),1)),e.computeBoundingSphere(),this.p=this.n=this.c=this.m=this.i=null,e}mesh(e,t=!0,i=!0){let r=new st(this.geometry(),e);return r.castShadow=t,r.receiveShadow=i,r.matrixAutoUpdate=!1,r}};var ml={uT:{value:0},uFog:{value:new R(20,60,0)}},ti="uniform vec3 uFog;float fogK(float d){return 1.-smoothstep(uFog.x,uFog.y,d);}",Yt=(n,e,t={},i={})=>new qt({vertexShader:n,fragmentShader:e,uniforms:{...ml,...t},transparent:!0,depthWrite:!1,blending:Eo,side:ri,...i}),Ki={blending:Gs,blendEquation:ji,blendSrc:zs,blendDst:gr},hl=class{constructor(e=420){this.max=e,this.n=0;let t=new Ts,i=new Ut(2,2);t.index=i.index,t.setAttribute("position",i.attributes.position),this.a=new Float32Array(e*4),this.b=new Float32Array(e*4),this.ia=new tn(this.a,4).setUsage(Ur),this.ib=new tn(this.b,4).setUsage(Ur),t.setAttribute("iA",this.ia),t.setAttribute("iB",this.ib),this.mesh=new st(t,Yt(`attribute vec4 iA;attribute vec4 iB;varying vec2 vU;varying vec3 vC;${ti}
      void main(){vU=position.xy;vec4 m=viewMatrix*vec4(iA.xyz,1.);float d=-m.z;vC=iB.rgb*iB.a*fogK(d);m.xyz*=1.-min(.3,iA.w)/max(d,.1);m.xy+=position.xy*iA.w;gl_Position=projectionMatrix*m;}`,"varying vec2 vU;varying vec3 vC;void main(){float r=length(vU);if(r>1.)discard;float h=pow(1.-r,3.2)*.55,c=smoothstep(.2,.06,r);float m=max(vC.r,max(vC.g,vC.b));gl_FragColor=vec4(vC*h+mix(vC,vec3(m),.4)*c,clamp(m*(h*1.1+c),0.,1.)*.85);}",{},Ki)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8}begin(){this.n=0}add(e,t,i,r,o,s=1){if(this.n>=this.max||s<=.004)return;let a=this.n++*4;this.a[a]=e,this.a[a+1]=t,this.a[a+2]=i,this.a[a+3]=r,this.b[a]=o[0],this.b[a+1]=o[1],this.b[a+2]=o[2],this.b[a+3]=s}end(){this.mesh.geometry.instanceCount=this.n;for(let e of[this.ia,this.ib])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*4),e.needsUpdate=!0}},dl=class{constructor(){this.items=[]}add(e,t,i,r,o=5,s=1){return this.items.push({x:e,y:t,z:i,r,halo:o,flat:s,c:[0,0,0],k:0}),this.items.length-1}build(){let e=this.items.length,t=new ze,i=new De;return this.mesh=new Si(new On(1,12,8),new qi,e),this.items.forEach((r,o)=>{t.makeScale(r.r,r.r,r.r*r.flat).setPosition(r.x,r.y,r.z),this.mesh.setMatrixAt(o,t),this.mesh.setColorAt(o,i.set(330520))}),this.mesh.instanceColor.setUsage(Ur),this.mesh.frustumCulled=!1,this.mesh}set(e,t,i){let r=this.items[e];r.c=t,r.k=i}flush(e){let t=this.mesh.instanceColor.array;this.items.forEach((i,r)=>{for(let o=0;o<3;o++)t[r*3+o]=(.03+i.c[o]*i.k)**2.2;i.halo&&e.add(i.x,i.y,i.z,i.r*i.halo,i.c,i.k*.7)}),this.mesh.instanceColor.needsUpdate=!0}},pl=class{constructor(){this.p=[],this.u=[],this.s=[],this.c=[],this.i=[]}add(e,t,i,r,o,s,a,l,c=0,f=!1){let u=r+s,h=o+s,d=this.p.length/3,m=Math.cos(c),M=Math.sin(c);[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([x,g])=>{let v=x*u,T=g*h;this.p.push(e+v*m+T*M,t,i-v*M+T*m),this.u.push(v,T),this.s.push(r,o,s),this.c.push(a[0]*l,a[1]*l,a[2]*l,f?0:l)}),this.i.push(d,d+2,d+1,d,d+3,d+2)}shadow(e,t,i,r,o,s=.5,a=.6,l=0){this.add(e,t,i,r,o,s,[.01,.03,.08],a,l)}light(e,t,i,r,o,s=.3){this.add(e,t,i,0,0,r,o,s,0,!0)}build(){let e=new je,t=(r,o)=>new lt(new Float32Array(r),o);e.setAttribute("position",t(this.p,3)),e.setAttribute("aU",t(this.u,2)),e.setAttribute("aS",t(this.s,3)),e.setAttribute("aC",t(this.c,4)),e.setIndex(this.i);let i=new st(e,Yt(`attribute vec2 aU;attribute vec3 aS;attribute vec4 aC;varying vec2 vU;varying vec3 vS;varying vec4 vC;${ti}
      void main(){vU=aU;vS=aS;vec4 m=viewMatrix*vec4(position,1.);vC=aC*fogK(-m.z);gl_Position=projectionMatrix*m;}`,"varying vec2 vU;varying vec3 vS;varying vec4 vC;void main(){vec2 q=max(abs(vU)-vS.xy,0.);float k=1.-clamp(length(q)/vS.z,0.,1.);gl_FragColor=vC*k*k*(3.-2.*k);}",{},{...Ki,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));return i.renderOrder=1,i}};function Cc(){let n=new Ut(1,2,24,1),e={uA:{value:new R},uB:{value:new R},uC:{value:new R},uK:{value:1},uW:{value:.16},uBow:{value:.5}},t=new st(n,Yt(`uniform vec3 uA,uB;uniform float uW,uBow;varying vec2 vU;varying float vL;${ti}varying float vF;
    vec3 pt(float s){vec3 p=mix(uA,uB,s);p.y+=sin(s*3.1416)*uBow;return p;}
    void main(){float s=position.x+.5;vU=vec2(s,position.y);vL=length(uB-uA);vec4 a=viewMatrix*vec4(pt(s),1.),b=viewMatrix*vec4(pt(s+.02),1.);vec2 d=normalize(b.xy/b.z-a.xy/a.z+1e-6);a.xy+=vec2(-d.y,d.x)*position.y*uW;vF=fogK(-a.z);gl_Position=projectionMatrix*a;}`,`uniform float uT,uK;uniform vec3 uC;varying vec2 vU;varying float vL;varying float vF;
    void main(){float y=abs(vU.y),core=smoothstep(.34,.16,y),halo=pow(1.-y,3.)*.5;float d=fract(vU.x*vL*.9-uT*2.2);float dash=.45+.75*smoothstep(0.,.12,d)*smoothstep(.62,.5,d);
    float a=clamp(core*dash+halo,0.,1.)*uK*vF;gl_FragColor=vec4(mix(uC,vec3(1.,.85,.6),core*dash*.35)*a,a*.9);}`,e,Ki));return t.frustumCulled=!1,t.renderOrder=7,t.set=(i,r,o,s)=>{e.uA.value.copy(i),e.uB.value.copy(r),e.uC.value.fromArray(at(o)),e.uK.value=s,t.visible=s>.01},t}function Pc(n){let e={uO:{value:new R},uD:{value:new R},uC:{value:new R(...at(5497820))},uK:{value:1},uS:{value:n}},t=new st(new Ut(1,2),Yt(`uniform vec3 uO,uD;uniform float uS;varying vec2 vU;varying float vF;${ti}
    void main(){vec3 d=normalize(uD-uO);vec3 up=normalize(cross(cross(d,cameraPosition-uO),d));vec3 s=normalize(cross(d,normalize(cameraPosition-uO)));vec2 q=vec2(position.x+.5,position.y*.62);vU=q;
    vec4 m=viewMatrix*vec4(uO+(d*q.x+s*q.y)*uS,1.);vF=fogK(-m.z);gl_Position=projectionMatrix*m;}`,`uniform float uT,uK,uS;uniform vec3 uC;varying vec2 vU;varying float vF;
    void main(){float r=length(vU),a=abs(atan(vU.y,vU.x));float e=smoothstep(.56,.4,a);float w=fract(r*4.2-uT*.55);float l=smoothstep(.0,.05,w)*smoothstep(.2,.07,w);float tail=smoothstep(.55,.0,w)*.22;
    float fade=smoothstep(.06,.16,r)*smoothstep(1.,.35,r);gl_FragColor=vec4(uC*(l+tail)*e*fade*uK*vF,1.);}`,e));return t.frustumCulled=!1,t.renderOrder=6,t.u=e,t}function Zp(n){let e=new st(new Ut(2,2),new qt({vertexShader:"varying vec2 vU;void main(){vU=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform vec3 uC;varying vec2 vU;void main(){vec2 a=abs(vU);
      float s=max(smoothstep(.74,1.,a.x),max(smoothstep(.66,1.,vU.y),smoothstep(.66,1.,-vU.y)));float c=smoothstep(.85,1.28,length(a));gl_FragColor=vec4(uC,1.-(1.-s)*(1.-c));}`,uniforms:{uC:{value:new R(...at(n))}},transparent:!0,depthTest:!1,depthWrite:!1}));return e.frustumCulled=!1,e.renderOrder=100,e}function Kp(){let n=new je,e=[],t=[],i=[];[[-20.2,.3,6.5,.6],[-25.5,.5,9,.85],[-46,0,30,1.9]].forEach(([o,s,a,l],c)=>{e.push(-75,s,o,85,s,o,85,s+a,o,-75,s+a,o);for(let[u,h]of[[0,0],[1,0],[1,1],[0,1]])t.push(u,h,l);let f=c*4;i.push(f,f+1,f+2,f,f+2,f+3)}),n.setAttribute("position",new lt(new Float32Array(e),3)),n.setAttribute("aU",new lt(new Float32Array(t),3)),n.setIndex(i);let r=new st(n,Yt("attribute vec3 aU;varying vec3 vU;varying float vX;void main(){vU=aU;vec4 m=modelViewMatrix*vec4(position,1.);vX=m.x/-m.z;gl_Position=projectionMatrix*m;}","uniform float uT;varying vec3 vU;varying float vX;void main(){float y=vU.y;float n=.75+.25*sin(vU.x*38.+sin(vU.x*17.+uT*.05)*2.);float k=smoothstep(0.,.12,y)*pow(1.-y,2.2)*n*vU.z*exp(-vX*vX*7.);vec3 c=mix(vec3(1.,.47,.24),vec3(.62,.3,.5),smoothstep(0.,.55,y));k=min(k,1.);gl_FragColor=vec4(c*k*.62,k*.3);}",{},Ki));return r.renderOrder=1,r.frustumCulled=!1,r}var Fc=.78,xl=.34,mr=2.08,Ic=(xl+mr)/2,Us=(mr-xl)/2,Wn=5,xo=5.3,Nc=.28,Lc=1.5,Jp=.5,em=xo+Nc,yn=1.6,$p=(n,e)=>Math.sign(n)*Math.abs(n)**e,og=(n,e)=>(Math.abs(n/Fc)**Wn+Math.abs((e-Ic)/Us)**Wn)**(1/Wn),Uc=2.3,Dc=2.6;function Qp(n,e){let t=xo/2,i=t-Lc,r=60,o=[],s=[],a=[],l=(p,_)=>e?i+p*(Lc-Jp*((_-xl)/(2*Us))**1.5):t*p,c=[];if(c.push([-t,1]),c.push([i,1]),e)for(let p=1;p<=20;p++){let _=Math.sin(p/20*Math.PI/2);c.push([null,(1-_**Uc)**(1/Dc)||1e-4,_])}else c.push([t,1]);let f=Array.from({length:1441},(p,_)=>{let w=_/1440*Math.PI*2;return[Fc*$p(Math.cos(w),2/Wn),Us*$p(Math.sin(w),2/Wn)]}),u=[0];for(let p=1;p<f.length;p++)u.push(u[p-1]+Math.hypot(f[p][0]-f[p-1][0],f[p][1]-f[p-1][1]));let h=[];for(let p=0,_=0;p<=r;p++){let w=u.at(-1)*p/r;for(;_<1439&&u[_+1]<w;)_++;let b=(w-u[_])/(u[_+1]-u[_]||1);h.push([yi(f[_][0],f[_+1][0],b),yi(f[_][1],f[_+1][1],b)])}let d=(p,_)=>{let w=Ic+p[1]*h[_][1],b=p[1]*h[_][0];return new R(p[0]===null?l(p[2],w):p[0],w,b)},m=c.map(p=>Array.from({length:r+1},(_,w)=>d(p,w))),M=new R,x=new R,g=new R;m.forEach((p,_)=>p.forEach((w,b)=>{M.copy(m[Math.min(_+1,m.length-1)][b]).sub(m[Math.max(_-(e&&_>=1?1:0),0)][b]),_<=1&&M.set(1,0,0),x.copy(p[(b+1)%r]).sub(p[(b-1+r)%r]),g.crossVectors(M,x).normalize(),_===m.length-1&&e&&g.set(1,0,0),g.lengthSq()<.5&&g.set(1,0,0),o.push(w.x,w.y,w.z),s.push(g.x,g.y,g.z)}));for(let p=0;p<m.length-1;p++)for(let _=0;_<r;_++){let w=p*(r+1)+_,b=w+r+1;a.push(w,b,w+1,w+1,b,b+1)}let v=new je;v.setAttribute("position",new lt(new Float32Array(o),3)),v.setAttribute("normal",new lt(new Float32Array(s),3)),v.setIndex(a),n.add(v,2446233,G.gloss,null,(p,_)=>_>1.96?1.25:_<.55?.35:1),n.box(.06,1.55,1.36,-t+.01,.42,0,793141,G.rubber,.03),n.box(Nc+.1,1.35,1.1,-t-Nc/2,.52,0,462106,G.rubber,.05),e||n.box(.06,1.55,1.36,t-.01,.42,0,793141,G.rubber,.03);let T=p=>(_,w)=>{let b=1;e&&_>i&&(b=(1-Math.min(.995,(_-i)/(Lc-Jp*((w-xl)/(2*Us))**1.5))**Uc)**(1/Dc));let U=Math.max(0,b**Wn-Math.abs((w-Ic)/Us)**Wn);return new R(_,w,p*Fc*U**(1/Wn))},y=(p,_)=>{let w=Math.max(0,1-Math.min(1,og(p,_))**Dc)**(1/Uc);return new R(l(w,_),_,p)},L=(p,_)=>.5+.75*on((_-1.15)/.5)+.12*Math.sin(p*3.1);for(let p of[1,-1]){let _=T(p),w={flip:p<0},b=e?1.95:t-.04,U=(b-t)/2,P=(b+t)/2-.02,D=(z,Y,X,H,j,K,ue)=>{let we=[z,Math.min(Y,i)];if(!e)we[1]=Y;else for(let Ve=i+.1;Ve<Y+.01;Ve+=.1)we.push(Ve);for(let Ve=0;Ve<we.length-1;Ve++)n.patch(_,(we[Ve]+we[Ve+1])/2,X,(we[Ve+1]-we[Ve])/2+.001,H,0,j,K,ue,{...w,rings:1,seg:1})};D(U-P,U+P,.79,.075,.012,ce.aqua,[.35,.1,.55]),D(U-P,U+P,.66,.018,.012,ce.pale,G.paint),D(-t+.1,e?1.6:t-.1,1.44,.33,.01,397346,G.glass);let F=(z,Y)=>{n.patch(_,z,1.44,Y,.25,.09,.02,ce.warm,[.5,0,1.35],{...w,rings:1,seg:4,grad:L})},B=(z,Y)=>{n.patch(_,z,1.43+Y,.05,.06,.06,.028,2760752,G.matte,{...w,rings:1,seg:3}),n.patch(_,z,1.27+Y/2,.095,.085+Y/2,.06,.026,2760752,G.matte,{...w,rings:1,seg:3})};(e?[-1.5,.66]:[-1.45,1.45]).forEach(z=>{n.patch(_,z,1.14,.46,.64,.06,.016,1721216,G.paint,{...w,rings:1,seg:2});for(let Y of[-.225,.225])n.patch(_,z+Y,1.36,.155,.32,.07,.026,ce.warm,[.5,0,1.35],{...w,rings:1,seg:4,grad:L});n.patch(_,z,1.14,.012,.62,.01,.024,330520,G.matte,{...w,rings:1,seg:1}),n.patch(_,z,.79,.44,.03,.01,.024,ce.aqua,[.35,.1,.5],{...w,rings:1,seg:1})}),e?(F(-.72,.27),F(-.1,.29),F(-2.28,.25),B(-.63,.03),B(-.2,-.02),B(-2.3,.02),n.patch(_,1.37,1.44,.17,.25,.09,.026,ce.warm,[.5,0,1.35],{...w,rings:4,seg:4,grad:L})):(F(-.5,.42),F(.5,.42),F(-2.2,.24),F(2.2,.24),B(-.7,0),B(-.38,.05),B(.62,-.01),B(2.2,.03))}if(e){n.patch(y,0,1.38,.63,.43,.24,.02,528934,[.06,.4,.3],{flip:!0,rings:9,seg:6}),n.patch(y,0,1.66,.42,.035,.03,.035,ce.warm,[.5,0,1.2],{flip:!0,rings:3,seg:2});for(let p of[1,-1])n.patch(y,p*.47,.8,.13,.07,.06,.03,16055295,[.3,0,1.6],{flip:!0,rings:3,seg:4}),n.patch(y,p*.2,.8,.1,.018,.015,.03,ce.aqua,[.3,0,1.3],{flip:!0,rings:3,seg:2});n.box(.5,.2,.9,t-.62,.16,0,660520,G.paint,.08,2)}n.box(xo-(e?1.5:.5),.26,1.15,e?-.45:0,.2,0,1055795,G.cast,.05);for(let p of[-1.62,e?1.3:1.62]){n.box(1.35,.16,1.22,p,.16,0,3359583,G.cast,.05);for(let _ of[-.42,.42]){n.cyl(.19,.19,1,p+_,.19,0,9149109,G.metal,14,"z");for(let w of[1,-1])n.cyl(.085,.085,.06,p+_,.19,w*.63,5925770,G.metal,10,"z")}}let A=(p,_,w,b)=>{n.box(_,b,w,p,mr-.05,0,7308973,G.paint,.06,2);for(let U=-2;U<=2;U++)n.box(.035,.02,w*.7,p+U*_*.14,mr-.05+b,0,2242396,G.matte,.005)};A(-1.2,1.5,.84,.2),e?(n.box(.72,.07,.42,.35,mr-.02,0,7308973,G.paint,.03,2),n.sph(.2,.35,mr+.05,0,15857148,G.paint,1.45,.85,.75,18)):A(1.2,1.5,.84,.2)}var sg=new R(-em*0+.35,mr+.24,0),Oc=-30,Bc=38,gl=-5,sn=6,jp=gl-2*sn,Ds=Bc-Oc,Gc=Math.PI*sn,go=2*(Ds+Gc);function Xn(n,e){if(n=(n%go+go)%go,n<Ds)return e.set(Oc+n,yn,gl);if(n-=Ds,n<Gc){let i=n/sn;return e.set(Bc+sn*Math.sin(i),yn,gl-sn+sn*Math.cos(i))}if(n-=Gc,n<Ds)return e.set(Bc-n,yn,jp);n-=Ds;let t=n/sn;return e.set(Oc-sn*Math.sin(t),yn,jp+sn-sn*Math.cos(t))}var _l=class{constructor(e,t,i=4){this.count=i;let r=new Et,o=new Et;Qp(r,!0),Qp(o,!1),this.cab=new Si(r.geometry(),t,i*2),this.mid=new Si(o.geometry(),t,i);for(let a of[this.cab,this.mid])a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,a.instanceMatrix.setUsage(Ur),e.add(a);let s=new Qr(1,1,28,1,!0);s.translate(0,-.5,0),s.rotateZ(Math.PI/2),this.beam=new Si(s,Yt(`varying float vA;varying float vE;${ti}void main(){vec4 w=instanceMatrix*vec4(position,1.);vec4 m=viewMatrix*w;vA=position.x;vec3 n=normalize((viewMatrix*instanceMatrix*vec4(normal,0.)).xyz);vE=abs(dot(n,normalize(m.xyz)));vA=vA;gl_Position=projectionMatrix*m;gl_Position.z=min(gl_Position.z,gl_Position.w);vE*=fogK(-m.z);}`,"varying float vA;varying float vE;void main(){float a=1.-clamp(vA,0.,1.);gl_FragColor=vec4(vec3(1.,.92,.78)*a*a*vE*vE*.34,1.);}"),i),this.beam.frustumCulled=!1,this.beam.renderOrder=5,e.add(this.beam),this.heads=Array.from({length:i},()=>({s:0,ant:new R,x:0,near:!1}))}update(e,t){let i=new R,r=new R,o=new ze,s=new ze,a=new R,l=new ze().makeRotationY(Math.PI),c=new ze,f=u=>{Xn(u-1.5,i),Xn(u+1.5,r);let h=Math.atan2(-(r.z-i.z),r.x-i.x);return o.makeRotationY(h).setPosition((i.x+r.x)/2,yn,(i.z+r.z)/2)};for(let u=0;u<this.count;u++){let h=e+u*go/this.count,d=this.heads[u];for(let m=0;m<3;m++){let M=f(h-m*em);if(m===1){this.mid.setMatrixAt(u,M);continue}if(m===0){this.cab.setMatrixAt(u*2,M),d.ant.copy(sg).applyMatrix4(M),d.x=M.elements[12],d.near=M.elements[14]>gl-1,c.copy(M).multiply(s.copy(Qe(xo/2-.25,.8,0,0,0,-.05,6,1.5,1.7))),this.beam.setMatrixAt(u,c);for(let x of[-.47,.47])a.set(xo/2-.14,.8,x).applyMatrix4(M),a.x>-28.4&&t.add(a.x,a.y,a.z,.75,[1,.95,.84],.9)}else{let x=s.copy(M).multiply(l);this.cab.setMatrixAt(u*2+1,x);for(let g of[-.47,.47])a.set(xo/2-.14,.8,g).applyMatrix4(x),a.x>-28.4&&t.add(a.x,a.y,a.z,.6,at(ce.red),.85)}}}this.cab.instanceMatrix.needsUpdate=this.mid.instanceMatrix.needsUpdate=this.beam.instanceMatrix.needsUpdate=!0}};var vl=-5,Sl=-17,im=yn-.22,Fs=(n,e)=>Math.sin(n*.31+1.7)*Math.cos(e*.27-.6)*.5+Math.sin(n*.73-e*.52)*.28+Math.sin(n*1.5+e*1.9)*.1,nm=(n,e)=>Math.abs(n-3.4-Math.sin(e*.16+.4)*2.2);function an(n,e){let t=im*(1-At(-10.4,-7.2,n+Math.sin(e*.5)*.5)),i=At(-20.5,-31,e)*(3.4+1.6*Fs(n*.55,e*.5))*(1-.6*Math.exp(-((n-4)**2)/60)),r=At(2.9,5,Math.min(Math.abs(e-vl),Math.abs(e-Sl))),o=At(yi(-29.2,-26.4,r),yi(-30.1,-35,r),n)*(4.9+Fs(n*1.4,e*1.4)*1.1)*At(7.5,-2.5,e)*At(-30,-20,e),s=At(-1.9,-3.4,e)*At(-20,-18.6,e);return t+i+o+Fs(n,e)*.1*(1-s)*At(7,10,Math.abs(e-.5)+4)-.34*At(1.5,.75,nm(n,e))*(1-At(-3,1.2,e)*0)}function ag(n){let a=[],l=[],c=[],u=new je;for(let h=0;h<=84;h++)for(let d=0;d<=160;d++){let m=yi(-58,62,d/160),M=yi(-52,20,h/84);a.push(m,an(m,M),M);let x=new R(an(m-.05,M)-an(m+.05,M),2*.05,an(m,M-.05)-an(m,M+.05)).normalize();c.push(x.x,x.y,x.z)}for(let h=0;h<84;h++)for(let d=0;d<160;d++){let m=h*161+d,M=m+160+1;l.push(m,M,m+1,m+1,M,M+1)}u.setAttribute("position",new lt(new Float32Array(a),3)),u.setAttribute("normal",new lt(new Float32Array(c),3)),u.setIndex(l),n.add(u,1855326,G.matte,null,(h,d,m)=>.8+.28*Fs(h*1.3,m*1.3)+.1*Math.sin(h*7.1+m*3.3)*Math.sin(m*8.3))}function Ml(n,e,t,i,r,o,s,a){let l=Math.ceil((i-t)/r),c=[],f=[],u=[],h=new R,d=new R,m=e.length;for(let x=0;x<m-1;x++){let[g,v]=e[x],[T,y]=e[x+1],L=Math.hypot(T-g,y-v),A=-(y-v)/L,p=(T-g)/L,_=c.length/3;for(let w=0;w<=l;w++){let b=yi(t,i,w/l);Xn(b,h),Xn(b+.02,d);let U=(d.x-h.x)/.02,P=(d.z-h.z)/.02,D=-P,F=U;for(let[B,q]of[[g,v],[T,y]])c.push(h.x+D*B,q,h.z+F*B),f.push(D*A,p,F*A);if(w<l){let B=_+w*2;u.push(B,B+1,B+2,B+1,B+3,B+2)}}}let M=new je;M.setAttribute("position",new lt(new Float32Array(c),3)),M.setAttribute("normal",new lt(new Float32Array(f),3)),M.setIndex(u),n.add(M,o,s,null,a),M.dispose()}function lg(n){let e=yn,t=go,i=l=>[[l+.045,e-.06],[l+.045,e+.02],[l-.045,e+.02],[l-.045,e-.06]].reverse(),r=[[-1.32,e-.55],[-1.32,e+.2],[-1.16,e+.2],[-1.16,e-.12],[-.8,e-.07],[.8,e-.07],[1.16,e-.12],[1.16,e+.2],[1.32,e+.2],[1.32,e-.55],[-1.32,e-.55]];Ml(n,r,21.4,t-31.8-20,.9,8754094,G.matte);let o=[[-1.25,e-.32],[-.85,e-.075],[.85,e-.075],[1.25,e-.32]];Ml(n,o,-1,21.6,1.5,3820652,G.matte),Ml(n,o,t-52,t-17,1.5,3820652,G.matte);for(let l of[-.42,.42])Ml(n,i(l),-1,t-18,1,13227758,G.metal);let s=new R,a=new R;for(let l=0;l<t-20;l+=.42)Xn(l,s),Xn(l+.1,a),n.box(.17,.07,1.36,s.x,e-.1,s.z,2767448,G.matte,.012,1,[0,Math.atan2(-(a.z-s.z),a.x-s.x),0])}function cg(n){let t=yn-.55+.5,i=new Mn;i.moveTo(-4.6/2,0),i.lineTo(4.6/2,0),i.lineTo(4.6/2,t),i.lineTo(-4.6/2,t),i.closePath();let r=4.6/2-.36,o=new _n;o.moveTo(-r,.001),o.lineTo(-r,.42),o.absellipse(0,.42,r,.72,Math.PI,0,!0),o.lineTo(r,.001),o.closePath(),i.holes.push(o);let s=new oo(i,{depth:2.1,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1,curveSegments:10}),a=(c,f)=>.55+.45*At(-.1,1.1,f);for(let c=-5.9;c<38;c+=4.6)for(let f of[vl,Sl])n.add(s,8359339,G.matte,Qe(c,-.48,f-1.05),a),n.box(.5,1.5,2.5,c-4.6/2,-.5,f,9477560,G.matte,.06,1);let l=new R;for(let c of[72,77,82,87])Xn(c,l),n.cyl(.55,.7,1.7,l.x,.2,l.z,8359339,G.matte,14);s.dispose()}function tm(n,e){let t=new Mn;t.moveTo(-3.6,-.3),t.lineTo(3.6,-.3),t.lineTo(3.25,4.1),t.lineTo(-3.25,4.1),t.closePath();let i=new _n;i.moveTo(-1.32,-.001),i.lineTo(-1.32,1.5),i.absarc(0,1.5,1.32,Math.PI,0,!0),i.lineTo(1.32,-.001),i.closePath(),t.holes.push(i);let r=new oo(t,{depth:.7,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2,curveSegments:20});n.at(Qe(-28.9,im,e,0,Math.PI/2),()=>{n.add(r,8359339,G.matte,null,(o,s)=>.6+.12*s),n.box(7.2,.28,1.05,0,4.05,.36,10727366,G.matte,.06);for(let o=0;o<=12;o++){let s=Math.PI*o/12;n.box(.34,.34,.16,Math.cos(s)*1.55,1.5+Math.sin(s)*1.55-.17,.8,11779794,G.matte,.04,1,[0,0,s])}n.add(fg(),ce.warm,G.glow,Qe(0,1.5,.55)),n.box(3,3.1,.05,0,-.1,-.12,132106,[1,0,0],.01)}),r.dispose()}var fg=()=>{let n=new Mn;return n.absarc(0,0,1.31,0,Math.PI,!1),n.absarc(0,0,1.2,Math.PI,0,!0),new oo(n,{depth:.05,bevelEnabled:!1,curveSegments:18})},ug=new Ut(1,1);function hg(n,e){let t=Ls(11),i=[2506860,3494527,2243170,4874120,2902900];for(let r=0;r<78;r++){let o=-44+96*(r*.618034%1),s=-21.5-t()*15;if(Math.abs(o-4)<2.6)continue;let a=Math.exp(-((o-16)**2)/260)+.8*Math.exp(-((o+14)**2)/90),l=1.1+t()*1.3,c=1.1+t()*1.1,f=1.3+t()*1.6+a*(1+t()*4.2),u=an(o,s)-.25;n.box(l,f,c,o,u,s,i[r%5],G.matte,.06),n.box(l*.55,.22,c*.5,o+.1,u+f,s,3824786,G.matte,.03);let h=Math.max(2,Math.round(l/.36)),d=Math.floor((f-.6)/.44),m=t()<.25;for(let M=0;M<d;M++)for(let x=0;x<h;x++){let g=t();g<.34||n.add(ug,m?10479344:g>.85?16757864:16767392,[1,0,g<.55?.28:1.1],Qe(o+((x+.5)/h-.5)*l*.9,u+.6+M*.44,s+c/2+.012,0,0,0,l/h*.55,.2,1))}f>5&&r%2&&(n.rod([o,u+f,s],[o,u+f+1.1,s],.03,9348038),e.add(o,u+f+1.15,s,.06,9),e.items.at(-1).beacon=!0)}}function dg(n,e,t){let i=Ls(5),r=[[],[]],o=[[-5,1,6.6],[9,1,5.3],[21.5,1,6.4],[34,1,7.6]];for(let h=0;h<1500;h++){let d=-42+i()*90,m=-40+i()*50;Fs(d*1.9+7,m*1.7)<.02||Math.abs(m-vl)<2.3||Math.abs(m-Sl)<2.2||nm(d,m)<1.3||m>-2&&m<9&&o.some(([x,g,v])=>Math.hypot(d-x,m-g)<v)||d<-9&&d>-26&&m>-3.4||d<-25.5&&m>-24&&m<2||m>2.2||r[i()<.55?0:1].push([d,m,.55+i()*.6])}let s=new Et;s.cyl(.05,.08,.5,0,.25,0,3814736,G.matte,6);let a=new Xa(1,1),l=(h,d)=>.75+.3*d;for(let[h,d,m,M]of[[0,.82,0,.44],[.24,.66,.1,.28],[-.2,.72,-.16,.3]])s.add(a,3112838,G.matte,Qe(h,d,m,0,h*5,0,M),l);let c=new Et;c.cyl(.05,.07,.4,0,.2,0,3814736,G.matte,6);for(let[h,d,m]of[[.55,.42,.7],[.92,.33,.62],[1.25,.23,.52]])c.add(new Qr(d,m,9),2386298,G.matte,Qe(0,h,0,0,h*3),(M,x)=>.8+.5*x);let f=new De,u=new ze;return[s,c].map((h,d)=>{let m=new Si(h.geometry(),e,r[d].length);return m.castShadow=!0,m.receiveShadow=!0,r[d].forEach(([M,x,g],v)=>{let T=an(M,x)-.03;m.setMatrixAt(v,u.copy(Qe(M,T,x,0,M*7,0,g,g*(.9+.3*(M*13%1)),g))),m.setColorAt(v,f.setRGB(.8+.4*((M*9.7%1+1)%1),.9+.2*((x*5.3%1+1)%1),1)),t.shadow(M,T+.06,x,.02,.02,.62*g,.5)}),m.computeBoundingSphere(),n.add(m),m})}function xr(n,e,t,i,r=0,o=1,s=0){n.at(Qe(e,t,i,0,r,0,o),()=>{for(let a of[-.065,.065])n.cyl(.055,.05,.42,a,.23,0,2241626,G.matte,9),n.box(.1,.06,.18,a,0,.03,791590,G.matte,.02);n.cyl(.125,.14,.4,0,.62,0,ce.orange,[.8,0,.12],12),n.sph(.126,0,.82,0,ce.orange,[.8,0,.12],1,.55,1),n.cyl(.142,.144,.045,0,.56,0,16774096,[.5,0,.35],12),n.sph(.095,0,1,0,13209451,G.matte,1,1.1,1),n.sph(.112,0,1.045,0,16054269,G.paint,1,.85,1.05),n.cyl(.125,.13,.02,0,1.03,.02,16054269,G.paint,14),s?(n.rod([.13,.78,0],[.24,.7,.2],.042,ce.orange,G.matte,7),n.rod([.24,.7,.2],[.24,.78,.42],.036,13209451,G.matte,7)):n.rod([.14,.78,0],[.17,.48,.04],.042,ce.orange,G.matte,7),n.rod([-.14,.78,0],[-.17,.5,.05],.042,ce.orange,G.matte,7)})}function Ji(n,e,t,i,r,o,s,a=2835560){let c=[[1,o],[1,o+s-.1],[.994,o+s-.03],[.985,o+s],[0,o+s]],f=[],u=[],h=[];for(let m=0;m<c.length-1;m++){let[M,x]=c[m],[g,v]=c[m+1],T=(M-g)*i,y=v-x,L=Math.hypot(T,y),A=f.length/3;for(let p=0;p<=72;p++){let _=p/72*Math.PI*2,w=Math.cos(_),b=Math.sin(_),U=1/(Math.abs(w)**4+Math.abs(b)**4)**.25;for(let[P,D]of[[M,x],[g,v]])f.push(e+w*U*P*i,D,t+b*U*P*r),u.push(w*y/L,T/L,b*y/L);if(p<72){let P=A+p*2;h.push(P,P+1,P+2,P+1,P+3,P+2)}}}let d=new je;return d.setAttribute("position",new lt(new Float32Array(f),3)),d.setAttribute("normal",new lt(new Float32Array(u),3)),d.setIndex(h),n.add(d,a,[.7,.05,0]),d.dispose(),o+s}function zc(n,e,t,i,r,o,s=0,a=2.1){let l=Math.sin(s)*.42,c=Math.cos(s)*.42;n.cyl(.03,.045,a,i,r+a/2,o,4873600,G.metal,8),n.rod([i,r+a,o],[i+l,r+a+.1,o+c],.026,4873600),n.sph(.1,i+l,r+a+.11,o+c,4873600,G.metal,1.2,.6,1.2,10);let f=e.add(i+l,r+a+.04,o+c,.075,11);e.set(f,[1,.74,.42],1),t.light(i+l,r+.05,o+c,2.1,[1,.56,.25],.42)}function rm(n,e,t,i){let r=new Et;ag(r);let o=r.mesh(e,!1,!0);n.add(o);let s=new Et;lg(s),cg(s),tm(s,vl),tm(s,Sl),n.add(s.mesh(e));let a=new Et;hg(a,t),n.add(a.mesh(e,!1,!1));let l=new Et,c=[],f=[];for(let d=0;d<=70;d++){let m=-48+d*.95,M=3.4+Math.sin(m*.16+.4)*2.2;if(c.push(M-1.5,-.17,m,M+1.5,-.17,m),d<70){let x=d*2;f.push(x,x+2,x+1,x+1,x+2,x+3)}}let u=new je;u.setAttribute("position",new lt(new Float32Array(c),3)),u.setAttribute("normal",new lt(new Float32Array(c.map((d,m)=>m%3===1?1:0)),3)),u.setIndex(f),l.add(u,3110056,[.12,.55,.12]),n.add(l.mesh(e,!1,!0));let h=new Et;for(let d of[-26.3,-18.6,-14.9,-11.2])zc(h,t,i,d,an(d,-8),-8,0);for(let d of[-8.5,15.3,28,41])zc(h,t,i,d,an(d,.5),.5,.4,1.9);for(let d=-30;d<46;d+=5.4)Math.abs(d-4)>2.5&&zc(h,t,i,d,an(d,-20.2),-20.2,0,1.8);n.add(h.mesh(e,!1)),dg(n,e,i)}var Ei=1.38,om=[[-24.2,-2.1],[-12.6,-2.1]],qn=6.6;function pg(n,e,t,i,r){n.at(Qe(e,Ei,t),()=>{n.box(2.1,.22,2.1,0,-.06,0,7177906,G.matte,.06,2);let s=u=>yi(.68,.27,u/qn),a=[[1,1],[-1,1],[-1,-1],[1,-1]],l=12175586,c=[.16,1.05,1.9,2.7,3.45,4.15,4.8,5.4,5.95,qn];for(let[u,h]of a)n.rod([u*s(0),.16,h*s(0)],[u*s(qn),qn,h*s(qn)],.052,l,G.metal,7),n.box(.24,.1,.24,u*s(0),.14,h*s(0),9348038,G.metal,.03);for(let u=0;u<c.length-1;u++)for(let h=0;h<4;h++){let d=a[h],m=a[(h+1)%4],M=c[u],x=c[u+1],g=s(M),v=s(x);n.rod([d[0]*g,M,d[1]*g],[m[0]*v,x,m[1]*v],.022,l),n.rod([m[0]*g,M,m[1]*g],[d[0]*v,x,d[1]*v],.022,l),n.rod([d[0]*v,x,d[1]*v],[m[0]*v,x,m[1]*v],.026,l)}let f=4.8;n.box(1.5,.06,1.5,0,f,0,6255510,G.metal,.02);for(let[u,h]of a)n.rod([u*.72,f,h*.72],[u*.72,f+.42,h*.72],.018,ce.orange,G.paint);for(let u of[.22,.42])for(let h=0;h<4;h++){let d=a[h],m=a[(h+1)%4];n.rod([d[0]*.72,f+u,d[1]*.72],[m[0]*.72,f+u,m[1]*.72],.016,ce.orange,G.paint)}for(let u of[r,r+2.1,r-2.1])n.at(Qe(0,5.75,0,0,u),()=>{n.rod([0,.35,.2],[0,.35,.62],.03,8360885),n.rod([0,-.35,.2],[0,-.35,.62],.03,8360885),n.cyl(.035,.035,1.5,0,0,.56,10465744,G.metal,8),n.box(.36,1.45,.17,0,-.72,.7,15331321,G.paint,.07,3),n.box(.1,.012,.03,.05,.74,.7,ce.orange,G.paint,.005);for(let h of[-.09,.09])n.cyl(.025,.025,.1,h,-.77,.68,ce.gold,G.metal,8)});n.at(Qe(0,3.75,0,0,r-Math.PI/2),()=>{n.rod([.3,0,0],[2,0,0],.03,14148082),[.52,.72,.64,.58,.54,.5,.47].forEach((u,h)=>n.rod([.5+h*.23,0,-u/2],[.5+h*.23,0,u/2],.02,h===1?ce.orange:14148082))}),n.at(Qe(0,2.95,.42,0,.5),()=>{n.cyl(.46,.46,.3,0,0,.2,14411253,G.paint,30,"z"),n.sph(.45,0,0,.34,16054269,G.paint,1,1,.22,24),n.cyl(.1,.2,.2,0,0,-.02,8360885,G.metal,12,"z")});for(let u=0;u<4;u++)n.rod([-.1+u*.05,.3,.6],[-.06+u*.03,5.3,.33],.014,1253176,G.rubber);n.box(.72,1,.5,1.45,0,.5,13030377,G.paint,.05,2),n.box(.6,.86,.02,1.45,.07,.75,14542580,G.paint,.03);for(let u=0;u<5;u++)n.box(.4,.02,.02,1.45,.2+u*.06,.765,5926804,G.matte,.005);n.box(.78,.05,.56,1.45,1,.5,9348038,G.paint,.02),n.rod([0,qn,0],[0,qn+.75,0],.025,l)});let o=i.add(e,Ei+qn+.8,t,.09,8);return i.items[o].beacon=!0,{led:i.add(e+1.65,Ei+.82,t+.775,.035,6),tip:new R(e,Ei+5.75,t-.75)}}function sm(n,e,t,i){let r=new Et,o=om.map(([u,h],d)=>({...pg(r,u,h,t,Math.PI+(d?.45:-.45)),k:d?0:1,x:u}));xr(r,-19.2,Ei-.03,-2.3,2.6,.95,1),xr(r,-18.5,Ei-.03,-2,-2.2,.92),r.cyl(.05,.06,2.3,-16.2,Ei+1.1,-3.3,9348038,G.metal,10),r.box(.34,.86,.26,-16.2,Ei+1.75,-3.3,792368,G.paint,.1,2),r.box(.5,.1,.5,-16.2,Ei-.03,-3.3,7177906,G.matte,.03);let s=[0,1].map(u=>t.add(-16.2+.185,Ei+2.38-u*.36,-3.3,.09,6));n.add(r.mesh(e)),om.forEach(([u,h])=>{i.shadow(u,Ei+.05,h,1,1,.9,.65),i.light(u,Ei+.055,h,3.4,at(ce.aqua),.1)});let a=[Cc(),Cc()],l=[Pc(5.6),Pc(5.6)];n.add(...a,...l);let c=0,f=new R;return{reset(u){c=Math.abs(u-o[0].x)<Math.abs(u-o[1].x)?0:1,o.forEach((h,d)=>{h.k=d===c?1:0})},step(u,h,d){let m=d.heads.filter(x=>x.near&&x.x>-27.4&&x.x<-5).sort((x,g)=>Math.abs(x.x+18)-Math.abs(g.x+18))[0];if(m){let x=o.map(g=>Math.abs(m.x+.4-g.x));x[1-c]<x[c]-1.2&&(c=1-c)}let M=m?At(-27.4,-26,m.x)*(1-At(-7.5,-5.2,m.x)):0;o.forEach((x,g)=>{x.k+=((g===c?1:0)-x.k)*Math.min(1,u*7);let v=x.k*M;m?(a[g].set(x.tip,m.ant,ce.orange,v),f.copy(m.ant)):(a[g].visible=!1,f.set(x.x+(g?-4:4),Ei+1,-5));let T=l[g].u;T.uO.value.copy(x.tip),T.uD.value.copy(f),T.uK.value=.28+.85*x.k,t.set(x.led,at(x.k>.5?ce.orange:ce.aqua),1)}),this.link=m?{a:m.ant,b:o[c].tip,k:M}:null,t.set(s[0],at(ce.green),m?.05:1),t.set(s[1],at(ce.red),m?1:.05)},glow(u){if(this.link&&this.link.k>.01){let{a:h,b:d,k:m}=this.link;u.add(h.x,h.y,h.z,.95,at(ce.orange),m),u.add(d.x,d.y,d.z,.8,at(ce.orange),m*.8)}}}}function lm(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),o={},s={},a=n[0].morphTargetsRelative,l=new je;l.morphTargetsRelative=a;let c=0;for(let f=0;f<n.length;++f){let u=n[f],h=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.attributes[m]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(u.morphAttributes[m]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,f),c+=m}}if(t){let f=0,u=[];for(let h=0;h<n.length;++h){let d=n[h].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+f);f+=n[h].attributes.position.count}l.setIndex(u)}for(let f in o){let u=am(o[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,u)}for(let f in s){let u=s[f][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let h=0;h<u;++h){let d=[];for(let M=0;M<s[f].length;++M)d.push(s[f][M][h]);let m=am(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(m)}}}return l}function am(n){let e,t,i,r=-1,o=0;for(let c=0;c<n.length;++c){let f=n[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=f.isInterleavedBufferAttribute?Pt:f.gpuType;if(r===-1&&(r=u),r!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=f.count*t}let s=new e(o),a=new lt(s,t,i),l=0;for(let c=0;c<n.length;++c){let f=n[c];if(f.isInterleavedBufferAttribute){let u=l/t;for(let h=0,d=f.count;h<d;h++)for(let m=0;m<t;m++){let M=f.getComponent(h,m);a.setComponent(h+u,m,M)}}else s.set(f.array,l);l+=f.count*t}return r!==void 0&&(a.gpuType=r),a}var mg=new Float64Array(1),TP=new Int32Array(mg.buffer);var ln=-3.6,cn=1.3,cm=5,fm=2.75,Ii=6,um=0,Vc=3,hm=n=>Math.PI-n/Ii*Math.PI*2;function xg(n,e,t){let i=t?1.95:1.5,r=1.12,o=.78,s=[];n.box(r+.24,.16,o+.24,0,0,0,9414091,G.matte,.04,2),n.box(r,i,o,0,.16,0,12044e3,G.paint,.06,2),n.box(r+.1,.1,o+.1,0,.16+i,0,7308973,G.paint,.04,2),n.box(r*.5,.1,o*.5,0,.26+i,0,9348038,G.metal,.04),n.box(r-.2,i-.22,.05,0,.27,o/2-.01,528671,G.matte,.04);let a=t?5:4,l=(i-.34)/a;for(let c=0;c<a;c++){let f=.33+c*l;n.box(r-.3,l-.06,.07,0,f,o/2,c%2?2375791:3100808,G.metal,.02);for(let u=0;u<6;u++)n.box(.072,.08,.02,-.31+u*.095,f+.06,o/2+.035,264724,G.matte,.008);for(let u of[.3,.36])s.push([u,f+.1,o/2+.045]);n.box(.5,.014,.02,-.07,f+l-.1,o/2+.03,ce.aqua,[1,0,.9],.004)}for(let c of[-1,1])for(let f=0;f<5;f++)n.box(.02,.03,o*.6,c*r/2,.5+f*.09,0,7308973,G.matte,.005);return n.cyl(.035,.035,.5,-.38,i+.5,-.1,9348038,G.metal,8),{leds:s,h:i}}function dm(n,e,t,i){let r=new Et,o=Ji(r,ln,cn,6.5,4.15,-.4,.72,2902630),s=[],a=[];Ji(r,ln,cn,3.1,1.25,o-.1,.16,2373722);let l=new R;for(let A=0;A<Ii;A++){let p=hm(A),_=ln+cm*Math.cos(p),w=cn+fm*Math.sin(p),b=Math.sin(p)<-.1,U=A===um||A===Vc||b,P=-Math.cos(p)*.3;r.at(Qe(_,o,w,0,P),()=>{let D=xg(r,t,U);D.leds.forEach(F=>{l.set(...F).applyMatrix4(r.top),a.push(t.add(l.x,l.y,l.z,.02,4))}),s.push({x:_,z:w,h:D.h,lamp:t.add(_-.38*Math.cos(P),o+D.h+.8,w+.38*Math.sin(P)*-1-.1,.12,6)})}),i.shadow(_,o+.012,w,.62,.45,.55,.7,P),i.light(_,o+.014,w+.8,1.6,at(ce.aqua),.12)}xr(r,ln-1,o+.06,cn+.25,.9,1,1),r.box(.7,.62,.42,ln+.1,o+.06,cn+.15,9348038,G.paint,.05,2),r.box(.56,.36,.03,ln+.1,o+.72,cn+.02,660520,G.paint,.02,1,[-.35,0,0]),r.box(.48,.28,.02,ln+.1,o+.76,cn+.045,ce.aqua,[1,0,.8],.01,1,[-.35,0,0]),i.shadow(ln-.3,o+.075,cn+.2,.9,.3,.5,.5),n.add(r.mesh(e));let c=s.map((A,p)=>{let _=s[(p+1)%Ii],w=hm(p+.5),b=1.1,U=new R(ln+cm*Math.cos(w)*b,o+.42,cn+fm*Math.sin(w)*b),P=o+1;return new In([new R(A.x,P,A.z),new R().lerpVectors(new R(A.x,P,A.z),U,.45).setY(o+.72),U,new R().lerpVectors(new R(_.x,P,_.z),U,.45).setY(o+.72),new R(_.x,P,_.z)])}),f={value:new Float32Array(Ii)},u=new st(lm(c.map((A,p)=>{let _=new so(A,44,.085,10),w=_.attributes.position.count,b=new Float32Array(w).fill(p);return _.setAttribute("aI",new lt(b,1)),_})),Yt(`attribute float aI;uniform float uS[${Ii}];varying float vU,vS,vE,vF;${ti}void main(){vU=uv.x;vS=uS[int(aI+.5)];vec4 m=modelViewMatrix*vec4(position+normal*.0,1.);vE=1.-abs(dot(normalize(normalMatrix*normal),normalize(m.xyz)));vF=fogK(-m.z);gl_Position=projectionMatrix*m;}`,`uniform float uT;varying float vU,vS,vE,vF;void main(){float gap=vS*.16;float d=abs(vU-.5);if(d<gap)discard;
       vec3 a=vec3(.2,.72,.72)*(.3+vE*.55),r=vec3(.9,.14,.18)*(.3+.3*vE);r+=vec3(1.,.35,.3)*smoothstep(.1,.0,d-gap)*(1.1+.6*sin(uT*9.))*vS;gl_FragColor=vec4(mix(a,r,smoothstep(0.,.5,vS))*vF,mix(.25,.6,vS));}`,{uS:f},Ki));u.renderOrder=4,n.add(u);let h=[],d=0,m=0,M=-1,x=4,g=1,v=new R,T=new R,y=(A,p)=>{let _=(A%Ii+Ii)%Ii,w=Math.floor(_)%Ii;return c[w].getPoint(_-w,p)},L=.85;return{center:[ln,o,cn],reset(){h=[],d=0,m=0,M=-1,x=4,g=1,f.value.fill(0)},step(A,p){let _=d;d+=A;let w=8.5,b=_%w,U=d%w;if(b<2.6&&U>=2.6){M=x===1?4:1,x=M,g=M<3?-1:1;for(let P of h)P.life<90&&!(P.dir>0?P.u>M+.5:P.u<M+.5-(P.dir<0?Ii:0))&&P.dir!==g&&(P.dir=g,P.turn=1)}b<7.2&&U>=7.2&&(M=-1);for(let P=0;P<Ii;P++)f.value[P]+=((P===M?1:0)-f.value[P])*Math.min(1,A*6);for(m+=A;m>.3;)m-=.3,h.push({u:0,dir:g,life:0,turn:0});for(let P of h)P.u+=P.dir*L*A,P.life+=A,P.turn=Math.max(0,P.turn-A);h=h.filter(P=>Math.abs(P.u)<Vc),s.forEach((P,D)=>{let F=M>=0&&(D===M||D===(M+1)%Ii);t.set(P.lamp,at(F?ce.orange:D===um||D===Vc?ce.green:ce.aqua),F?.6+.4*Math.sin(p*9):1)}),a.forEach((P,D)=>t.set(P,at(D%5===3?ce.orange:ce.green),Math.sin(p*(3+D%7)+D*1.9)>-.2?.9:.1))},glow(A){let p=at(9434862),_=at(ce.orange);for(let w of h){y(w.u,v);let b=w.turn>0?_:p;A.add(v.x,v.y,v.z,.7,b,1.35),y(w.u-w.dir*.05,T),A.add(T.x,T.y,T.z,.48,b,.6),y(w.u-w.dir*.1,T),A.add(T.x,T.y,T.z,.3,b,.35)}if(M>=0){let w=f.value[M];for(let b of[-.17,.17])c[M].getPoint(.5+b,v),A.add(v.x,v.y,v.z,.85,at(ce.red),w*(.8+.3*Math.sin(d*11+b*40)))}}}}var ii=4.5,Ai=3,En=1.05,_o=9148595;function Is(n,e,t,i,r=1,o=null){n.at(Qe(e,t,i,0,0,0,r),()=>{n.box(.5,.5,.06,0,-.25,.03,14279150,G.chrome,.04,2);for(let[s,a]of[[1,1],[1,-1],[-1,1],[-1,-1]])n.cyl(.042,.042,.04,s*.185,a*.185,.07,10135746,G.metal,6,"z");n.cyl(.185,.185,.12,0,0,.11,15060886,G.metal,6,"z"),n.cyl(.155,.155,.42,0,0,.27,15331063,G.chrome,24,"z");for(let s=0;s<5;s++)n.ring(.156,.013,0,0,.21+s*.055,16120063,G.chrome,"z",5,22);n.cyl(.115,.115,.02,0,0,.482,660004,G.matte,20,"z"),n.cyl(.06,.06,.05,0,0,.48,16117984,G.matte,14,"z"),n.cyl(.024,.01,.08,0,0,.52,ce.gold,G.metal,8,"z"),o!==null&&(n.cyl(.235,.235,.34,0,0,.4,14016236,G.chrome,10,"z"),n.cyl(.2,.2,.1,0,0,.6,11451606,G.metal,20,"z"),n.cyl(.13,.17,.24,0,0,.74,o,G.rubber,16,"z"))})}function pm(n,e,t,i){n.cyl(.25,.25,.05,e,t,i+.025,9149629,G.metal,6,"z"),n.cyl(.19,.19,.24,e,t,i+.13,14081772,G.chrome,24,"z");for(let r=0;r<3;r++)n.ring(.19,.012,e,t,i+.13+r*.045,16120063,G.chrome,"z",5,22);n.cyl(.15,.15,.02,e,t,i+.247,660004,G.matte,20,"z");for(let r=0;r<5;r++){let o=r*1.2566+.3,s=r?.085:0;n.cyl(.018,.018,.04,e+Math.cos(o)*s,t+Math.sin(o)*s,i+.262,ce.gold,G.metal,7,"z")}}function mm(n,e,t,i){n.box(.5,.46,.14,e,t-.23,i+.03,13621737,G.chrome,.03,2),n.box(.36,.3,.02,e,t-.17,i+.1,330260,G.matte,.02),n.box(.16,.06,.022,e,t-.22,i+.1,330260,G.matte,.01);for(let r=0;r<8;r++)n.box(.014,.09,.02,e-.12+r*.034,t+.02,i+.104,ce.gold,G.metal,.003)}function yl(n,{cables:e={},open:t=!1}={}){n.box(ii+1.15,.13,Ai*.86,0,0,0,10661574,G.cast,.05,2);for(let o of[-1,1])for(let s of[-.95,.95]){let a=o*(ii/2+.3);n.box(.4,.02,.24,a,.125,s,1385796,G.matte,.01),n.cyl(.16,.16,.03,a,.16,s,14081772,G.chrome,20),n.cyl(.11,.11,.12,a,.22,s,15133942,G.chrome,6)}if(!t)n.box(ii,En,Ai,0,.1,0,_o,G.cast,.12,3);else{n.box(ii,.3,Ai,0,.1,0,_o,G.cast,.1,3);let o=.16;for(let s of[-1,1])n.box(ii,En,o,0,.1,s*(Ai-o)/2,_o,G.cast,.07,3),n.box(o,En,Ai,s*(ii-o)/2,.1,0,_o,G.cast,.07,3);for(let s of[-1,1])n.box(ii-.3,.03,.05,0,En+.085,s*(Ai-o)/2,ce.orange,[.7,0,.25],.012),n.box(.05,.03,Ai-.3,s*(ii-o)/2,En+.085,0,ce.orange,[.7,0,.25],.012);gg(n)}for(let o of[-1,1])for(let s=0;s<7;s++)n.box(.13,.72,.07,o*(ii/2+.03),.24,-1.05+s*.35,_o,G.cast,.025,1);let i=Ai/2;n.box(ii-.36,.8,.05,0,.23,i-.015,2375791,G.paint,.05,2),n.box(ii-.36,.028,.02,0,.99,i+.012,ce.aqua,[.6,0,1.1],.008);let r=.6;Is(n,-1.72,r,i,.92,e.a??null),Is(n,-1.06,r,i,.92,e.b??null),pm(n,-.4,r,i),pm(n,.16,r,i),mm(n,.78,r,i),mm(n,1.36,r,i);for(let o=0;o<4;o++)n.box(.15,.1,.03,1.88,.3+o*.165,i+.01,660520,G.matte,.02);for(let o of[-2,2])for(let s of[.3,.92])(o<0||s<0)&&n.cyl(.05,.05,.03,o,s,i+.015,14081772,G.chrome,8,"z")}var El=[0,1,2,3].map(n=>[1.88,.35+n*.165,Ai/2+.035]);function Al(n){n.box(ii,.16,Ai,0,0,0,_o,G.cast,.06,3);let e=21;for(let t=0;t<e;t++){let i=-ii/2+.3+t*(ii-.6)/(e-1),r=t===0||t===e-1;n.box(.07,r?.3:.46,Ai-.36,i,.12,0,10201282,G.cast,.03,1)}for(let t of[-1,1])for(let i of[-1,1])n.cyl(.1,.1,.09,t*(ii/2-.13),.19,i*(Ai/2-.1),15133942,G.chrome,6)}function gg(n){n.box(ii-.46,.05,Ai-.46,0,.52,0,813670,[.45,.1,.12],.02);let t=.52+.05,i=(s,a,l,c)=>{n.box(Math.abs(l-s)+.022,.008,.022,(s+l)/2,t,a,ce.aqua,[1,0,1.3],.002),n.box(.022,.008,Math.abs(c-a)+.022,l,t,(a+c)/2,ce.aqua,[1,0,1.3],.002)};n.box(1,.26,.82,-1.35,t,-.6,14016236,G.metal,.04,2),n.box(.9,.22,.6,-1.35,t,.42,14016236,G.metal,.04,2);for(let s=0;s<4;s++)for(let a=0;a<3;a++)n.cyl(.035,.035,.01,-1.65+s*.2,t+.262,-.8+a*.2,5070720,G.matte,8);n.box(.82,.1,.82,-.1,t,-.42,725538,G.paint,.03,2),n.box(.56,.05,.56,-.1,t+.09,-.42,12175586,G.metal,.03,2);for(let s=0;s<10;s++)for(let a of[-1,1])n.box(.03,.02,.08,-.46+s*.08,t,-.42+a*.45,ce.gold,G.metal,.004),n.box(.08,.02,.03,-.1+a*.45,t,-.78+s*.08,ce.gold,G.metal,.004);for(let s=0;s<3;s++)n.cyl(.14,.14,.3,1.1+s*.33,t+.15,-.85,s===1?ce.orange:2375791,G.paint,16),n.cyl(.12,.12,.01,1.1+s*.33,t+.302,-.85,14016236,G.metal,16);n.box(.5,.22,.5,1.55,t,.55,2764613,G.matte,.06,2),n.cyl(.17,.17,.02,1.55,t+.23,.55,13208138,G.metal,18);for(let s=0;s<7;s++)n.box(.11,.07,.06,.6+s%4*.17,t,.2+Math.floor(s/4)*.16,s%3?12098154:1712694,G.matte,.01);[[-.85,-.5,-.55,-.3],[-.9,.3,-.35,.05],[.35,-.55,.85,.95],[.35,-.3,1.2,.4],[.3,-.15,.5,.95],[-.2,.95,.15,.02]].forEach(s=>i(...s)),n.box(.5,.09,.42,.62-.45,t,.78-.1,725538,G.paint,.03,2)}function xm(n,e=1){n.at(Qe(0,0,0,0,0,0,e),()=>{n.box(.72,.56,.24,0,0,0,15776090,[.28,.75,.16],.09,4),n.cyl(.075,.075,.03,0,.32,.125,1778230,G.matte,16,"z"),n.box(.055,.2,.03,0,.13,.125,1778230,G.matte,.02);let t=[];for(let i=0;i<=10;i++){let r=Math.PI*i/10;t.push([Math.cos(r)*.23,.68+Math.sin(r)*.23,0])}n.tube([[.23,.45,0],...t,[-.23,.45,0]],.062,15133942,G.chrome,36,12)})}var Mo=9.4,vo=1.2,kc=-.2;function gm(n,e,t,i){let r=new Et,o=Ji(r,Mo,vo,5.9,3.9,-.4,.72,2902630),s=Qe(Mo+.1,o+.16,vo+.5,0,kc,0,1);r.at(s,()=>{r.box(6.1,.18,3.3,0,-.17,0,1783653,G.paint,.08,3),yl(r,{open:!0,cables:{a:1452106,b:1452106}})});let a=(K,ue,we)=>new R(K,ue,we).applyMatrix4(s).toArray();r.tube([a(-1.72,.6,2.3),a(-1.74,.56,2.7),a(-2.3,.2,3),a(-3.2,.02,2.5),a(-3.75,0,1.2),a(-3.8,.1,-.6),a(-3.72,.5,-1.3)],.085,1452106,G.rubber,50,9),r.tube([a(-1.06,.6,2.3),a(-1.06,.5,2.75),a(-1.5,.05,3.15),a(-2.6,-.08,3.1),a(-3.9,-.08,2.2),a(-4.15,0,.6),a(-4.1,.1,-.6),a(-3.72,.5,-1.3)],.085,1452106,G.rubber,50,9);let l=new R(Mo+4.1,o,vo-1.5);r.cyl(.34,.4,.14,l.x,o+.07,l.z,7177906,G.metal,24),r.cyl(.07,.08,2.4,l.x,o+1.3,l.z,12175586,G.metal,14),r.at(Qe(l.x,o+2.15,l.z+.18,0,-.35),()=>{r.box(1.15,1.15,.36,0,0,0,15331321,G.paint,.17,4),r.ring(.3,.035,0,.6,.19,ce.aqua,[.6,0,1.6],"z",8,36),r.sph(.1,0,.6,.18,ce.aqua,[.6,0,1.6],1,1,.3);for(let K of[-.36,.36])r.cyl(.05,.05,.14,K,1.2,0,2241626,G.paint,10),r.cyl(.045,.055,.85,K,1.66,0,2241626,G.paint,12),r.sph(.045,K,2.09,0,2241626,G.paint)});let c=Mo-4.75,f=vo+1.75;r.at(Qe(c,o-.02,f,0,.95),()=>{r.cyl(.62,.7,.1,0,.05,0,1318970,G.matte,6),r.box(1,1.25,.42,0,.1,0,5910342,G.paint,.14,3),r.box(.74,.46,.03,0,.72,.21,657168,G.glass,.05,2);for(let K=0;K<6;K++)r.cyl(.05,.05,.03,-.2+K%3*.2,.34+Math.floor(K/3)*.2,.215,5386570,G.matte,10,"z");for(let[K,ue]of[[-.32,.8],[0,1.05],[.32,.8]])r.cyl(.045,.06,ue,K,1.33+ue/2,0,3350575,G.matte,10),r.sph(.05,K,1.33+ue,0,ce.red,[.6,0,1.2]);r.box(.5,.05,.02,0,.92,.228,ce.red,[1,0,2],.01)}),n.add(r.mesh(e)),i.shadow(s.elements[12],o+.012,s.elements[14],2.9,1.6,.8,.75,kc),i.shadow(l.x,o+.012,l.z,.3,.3,.6,.6),i.shadow(c,o+.012,f,.5,.4,.5,.6),i.light(l.x,o+.014,l.z+.5,2.2,at(ce.aqua),.16),i.light(c,o+.014,f+.3,1.5,at(ce.red),.3);let u=El.map(K=>t.add(...a(...K),.05,5)),h=t.add(c+0,o+.95,f,.01,90),d=new Et;Al(d);let m=d.mesh(e);n.add(m);let M=new Et;xm(M,1);let x=M.mesh(e);n.add(x);let g=new Et;g.ring(.2,.062,-.26,0,0,12072451,[.6,0,.25],"z",10,26),g.cyl(.055,.055,.56,.2,0,0,12072451,[.6,0,.25],12,"x"),g.box(.075,.2,.08,.28,-.2,0,12072451,[.6,0,.25],.02),g.box(.075,.15,.08,.43,-.15,0,12072451,[.6,0,.25],.02);let v=3,T=new Si(g.geometry(),e,v);T.frustumCulled=!1,T.castShadow=!1,n.add(T);let y={value:[new dt(0,0,-9),new dt(0,0,-9),new dt(0,0,-9)]},L={value:1},A=new Ut(4.2,4.6,24,1).scale(.82,.82,.82),p=A.attributes.position;for(let K=0;K<p.count;K++)p.setZ(K,-.16*p.getX(K)**2);let _=new st(A,Yt(`varying vec2 vP;varying float vF;${ti}void main(){vP=position.xy/.82;vec4 m=modelViewMatrix*vec4(position,1.);vF=fogK(-m.z);gl_Position=projectionMatrix*m;}`,`uniform float uT,uUp;uniform vec4 uH[3];varying vec2 vP;varying float vF;
     float hex(vec2 p){p*=3.1;vec2 r=vec2(1.,1.732),h=r*.5;vec2 a=mod(p,r)-h,b=mod(p-h,r)-h;vec2 g=dot(a,a)<dot(b,b)?a:b;g=abs(g);return .5-max(dot(g,normalize(vec2(1.,1.732))),g.x);}
     float sd(vec2 p){p.x=abs(p.x);p.y-=.1;float w=p.y>.3?1.62:1.62*sqrt(max(0.,1.-pow((.3-p.y)/2.45,2.)));float top=1.85+.16*p.x-.16*p.x*p.x;return max(max((p.x-w)*.82,p.y-top),-2.12-p.y);}
     void main(){float d=sd(vP);if(d>.06)discard;float h=hex(vP),line=smoothstep(.07,.015,h);float e=smoothstep(.09,.0,abs(d+.03));
     float k=.1+.2*line+.16*smoothstep(-1.1,0.,d);vec3 c=vec3(.33,.89,.86)*(k+e*1.15);c+=vec3(.33,.89,.86)*.28*smoothstep(.16,0.,abs(fract(vP.y*.16-uT*.16)-.5));
     for(int i=0;i<3;i++){float a=uT-uH[i].z;if(a>0.&&a<1.4){float r=length(vP-uH[i].xy);float w=smoothstep(.2,0.,abs(r-a*1.9))*(1.-a/1.4);c+=mix(vec3(1.,.45,.25),vec3(.5,1.,.95),clamp(r*.8,0.,1.))*(w*1.1+line*w*1.4+exp(-r*r*9.)*exp(-a*4.)*2.2);}}
     gl_FragColor=vec4(c*uUp*vF,.28);}`,{uH:y,uUp:L},Ki)),w=new R(c+.25,o+1.5,f),b=new R(Mo-3.15,o+2.1,vo+1.3);_.position.copy(b),_.rotation.set(0,-.62,0),_.renderOrder=5,n.add(_),_.updateMatrixWorld();let U=_.matrixWorld.clone().invert(),P=[0,1,2].map(K=>({i:K,to:new R().copy(b).add(new R([-.1,.25,.05][K],[-.1,.55,-.6][K],[0,.1,.1][K])),hit:-9})),D=new R,F=new R,B=new ze,q=new Xt,z=[],Y=new R(Mo+.3,o+3,vo+1.5),X=new R(l.x-.1,o+2.9,l.z+.7),H=0,j=new R;return{step(K,ue,we,Ve){H=on(H+(Ve?1:-1)*K/1.5);let qe=H*H*(3-2*H),pt=qe*1.5+qe*Math.sin(ue*.9)*.05;m.matrix.copy(s).multiply(Qe(0,En+.1+pt,-qe*.55,qe*.42,0,0)),m.matrixWorldNeedsUpdate=!0,j.set(.18,.66+qe*.24,.6).applyMatrix4(s),x.matrix.compose(j,x.quaternion.setFromAxisAngle(F.set(0,1,0),kc+Math.sin(ue*.8)*.35),F.clone().setScalar(Math.max(.01,.35+.65*qe))),x.visible=qe>.25,x.matrixWorldNeedsUpdate=!0,u.forEach((Me,Ge)=>t.set(Me,at(Ge===3?ce.green:Ge===0?ce.orange:ce.aqua),Ge===3?1:.45+.55*(Math.sin(ue*(5+Ge*3.1))>0?1:0))),t.set(h,at(ce.red),.3+.2*Math.sin(ue*6)),z.length=0;for(let Me=0;Me<v;Me++){let Ge=Me===2,it=(ue*.2+[.1,.6,.45][Me])%1,et=Ge?1-it:it;D.lerpVectors(Y,X,et),D.y+=Math.sin(et*Math.PI)*(Ge?.1:1)-(Ge?.55:.1),Ge&&(D.z+=1);let ut=1.15*At(0,.1,it)*(1-At(.9,1,it));z.push([D.x,D.y,D.z,ut]),B.compose(D,q.setFromAxisAngle(F.set(0,1,0),(Ge?Math.PI:0)+Math.sin(ue*1.5+Me)*.35),F.clone().setScalar(Math.max(ut,.001))),T.setMatrixAt(Me,B)}T.instanceMatrix.needsUpdate=!0,this.red=P.map(Me=>{let Ge=(ue+Me.i*1.1)%3.3/.9;if(Ge<1)return{p:D.lerpVectors(w,Me.to,Ge).clone(),k:1,r:Ge};let it=(Ge-1)*.9;if(it<.5&&it>=0){let et=F.copy(Me.to).applyMatrix4(U);return y.value[Me.i].set(et.x/.82,et.y/.82,ue-it,0),{p:D.lerpVectors(Me.to,w,it*.9).add(F.set(0,it*1.1,0)).clone(),k:1-it*2,r:1}}return null})},glow(K){let ue=at(ce.red),we=at(ce.orange);for(let Ve of this.red)Ve&&K.add(Ve.p.x,Ve.p.y,Ve.p.z,.6,ue,Ve.k*1.1);for(let[Ve,qe,pt,Me]of z)K.add(Ve,qe,pt,1.1*Me,we,.22)}}}var An=21.5,Tn=1,So=5.1,Yn=3,Hc=10,_g=[[-.78,.1],[-.48,-.55],[-.4,.5],[-.08,-.08],[.06,.66],[.2,-.62],[.42,.18],[.72,-.35],[.76,.42]],Ns=[[0,1],[0,2],[1,3],[2,3],[1,5],[3,5],[3,6],[2,4],[4,6],[5,7],[6,7],[6,8],[4,8],[3,4]],Tl=[6,2,7];function _m(n,e,t,i){let r=new Et,o=Ji(r,An,Tn,6.3,4.1,-.4,.72,2902630);Ji(r,An,Tn,So+.28,Yn+.28,o-.02,.5,8688301);let s=Ji(r,An,Tn,So,Yn,o+.3,.22,926535),a=_g.map(([U,P])=>new R(An+U*So*.94,s,Tn+P*Yn*.94)),l=Ls(3);for(let U=0;U<150;U++){let P=(l()*2-1)*.92,D=(l()*2-1)*.9,F=An+P*So,B=Tn+D*Yn;if(P**4+D**4>.72||a.some(z=>Math.hypot(z.x-F,z.z-B)<.62)||Ns.some(([z,Y])=>{let X=a[z],H=a[Y],j=H.x-X.x,K=H.z-X.z,ue=Math.min(1,Math.max(0,((F-X.x)*j+(B-X.z)*K)/(j*j+K*K)));return Math.hypot(X.x+j*ue-F,X.z+K*ue-B)<.3}))continue;let q=.06+l()*.24;r.box(.2+l()*.24,q,.2+l()*.24,F,s-.01,B,4219023,G.matte,.03)}Ns.forEach(([U,P])=>{let D=a[U],F=a[P],B=D.distanceTo(F);r.at(Qe((D.x+F.x)/2,s,(D.z+F.z)/2,0,Math.atan2(-(F.z-D.z),F.x-D.x)),()=>{r.box(B,.022,.1,0,0,0,1736594,[.8,0,.4],.008),r.box(B,.03,.028,0,0,0,ce.aqua,[1,0,.9],.005)})});let c=a.map((U,P)=>(r.cyl(.3,.34,.1,U.x,s+.05,U.z,11123674,G.metal,28),r.cyl(.21,.24,.16,U.x,s+.17,U.z,1783653,G.paint,24),i.shadow(U.x,s+.008,U.z,.24,.24,.4,.55),t.add(U.x,s+.29,U.z,.15,5.5,1))),f=An+.35,u=Tn+Yn+.72;xr(r,f-2.9,o,u-.05,Math.PI-.7,1.28,1),i.shadow(f-2.9,o+.012,u,.12,.12,.35,.7),r.box(.6,.72,.34,f-2.3,o,u-.15,10466262,G.paint,.05,2),r.box(.66,.05,.44,f-2.3,o+.72,u-.15,7308973,G.paint,.02,1,[.25,0,0]);let h=t.add(f-2.3,o+.83,u-.13,.1,6),d=An-.2,m=Tn-Yn-.55,M=6.6,x=2.5,g=s+.55+x/2;for(let U of[-1,1])r.cyl(.06,.08,1.9,d+U*(M/2+.1),o+.95,m,9348038,G.metal,12),r.box(.12,x+.3,.14,d+U*(M/2+.1),g-x/2-.15,m,12044e3,G.metal,.05,2);r.box(M+.34,.1,.16,d,g+x/2+.1,m,12044e3,G.metal,.04,2),r.box(M+.34,.1,.16,d,g-x/2-.2,m,12044e3,G.metal,.04,2),n.add(r.mesh(e));let v={value:new R},T=new st(new Ut(M,x),Yt(`varying vec2 vU;varying float vF;${ti}void main(){vU=uv;vec4 m=modelViewMatrix*vec4(position,1.);vF=fogK(-m.z);gl_Position=projectionMatrix*m;}`,`uniform float uT;uniform vec3 uE;varying vec2 vU;varying float vF;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
     void main(){float n=9.,s=uT*.9;float yy=vU.y*n-s;float row=floor(yy),fy=fract(yy);float len=.35+.6*h(vec2(row,3.));
     float cx=vU.x*13.,ci=floor(cx),fx=fract(cx);float on=step(ci/13.,len)*step(.16,h(vec2(ci,row)));float w=.55+.4*h(vec2(row,ci+7.));
     float d=smoothstep(0.,.08,fx)*smoothstep(w,w-.08,fx)*smoothstep(.28,.36,fy)*smoothstep(.72,.64,fy)*on;
     float hot=step(abs(row-uE.x),.25)*uE.y;vec3 base=mix(vec3(.25,.55,.72),vec3(.45,.95,.92),step(.8,h(vec2(ci+2.,row))));if(ci<1.)base=vec3(.33,.89,.86);
     vec3 flag=mix(vec3(1.,.42,.18),vec3(.3,.95,.55),smoothstep(0.,.25,uE.z));vec3 c=base*d*.62*(1.-hot*.1);c=mix(c,flag*(d*1.25+.34),hot*step(.06,fy)*step(fy,.94));
     float ed=smoothstep(0.,.12,vU.y)*smoothstep(1.,.88,vU.y);c*=ed;gl_FragColor=vec4(mix(vec3(.043,.106,.227),c+vec3(.022,.06,.12),vF),1.);}`,{uE:v},{blending:1,transparent:!1,depthWrite:!0}));T.position.set(d,g,m+.02),T.renderOrder=3,n.add(T);let y={value:new R},L={value:new R},A=new st(new Ut(So*2,Yn*2),Yt(`varying vec2 vP;varying float vF;${ti}void main(){vP=position.xy*vec2(1.,-1.);vec4 m=modelViewMatrix*vec4(position,1.);vF=fogK(-m.z);gl_Position=projectionMatrix*m;}`,`uniform float uT;uniform vec3 uQ,uS;varying vec2 vP;varying float vF;void main(){vec2 n=abs(vP)/vec2(${So.toFixed(1)},${Yn.toFixed(1)});float in1=smoothstep(1.,.96,pow(n.x*n.x*n.x*n.x+n.y*n.y*n.y*n.y,.25));
     float x=mix(-5.6,5.6,uS.x),d=x-vP.x;float sw=(smoothstep(.07,0.,abs(d))*1.1+step(0.,d)*exp(-d*1.1)*.34)*step(.001,uS.x)*step(uS.x,.999);
     vec2 g=abs(fract(vP*1.6)-.5);float gr=smoothstep(.47,.5,max(g.x,g.y))*(.1+sw*.5);
     vec2 p=vP-uQ.xy;float r=length(p);float pulse=0.;for(int i=0;i<2;i++){float a=fract(uT*.7+float(i)*.5);pulse+=smoothstep(.07,0.,abs(r-a*1.5-.2))*(1.-a);}
     vec3 c=vec3(.33,.89,.86)*(sw+gr);c+=vec3(1.,.42,.18)*(pulse*.95+exp(-r*r*3.)*.55)*uS.y*(1.-uS.z);c+=vec3(.3,.95,.55)*(exp(-r*r*3.)*.5)*uS.z;gl_FragColor=vec4(c*in1*vF,clamp(max(c.r,c.g),0.,1.)*in1*.6);}`,{uQ:y,uS:L},Ki));A.rotation.x=-Math.PI/2,A.position.set(An,s+.035,Tn),A.renderOrder=2,n.add(A);let p={uP:{value:new R},uM:{value:new R}},_=new st(new Ut(2,2),Yt(`uniform vec3 uP;varying vec2 vP;varying float vF;${ti}void main(){vP=position.xy*1.25;vec4 m=viewMatrix*vec4(uP,1.);vF=fogK(-m.z);m.xy+=position.xy*1.25*.86;m.z+=.8;gl_Position=projectionMatrix*m;}`,`uniform vec3 uM;varying vec2 vP;varying float vF;float seg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.));}
     void main(){float r=length(vP),a=fract(atan(vP.x,vP.y)/6.28318);float ring=smoothstep(.13,.09,abs(r-.82));vec3 o=vec3(1.,.42,.16),g=vec3(.26,.9,.5);vec3 col=mix(o,g,smoothstep(0.,.2,uM.z));
     float fill=step(a,uM.y);float alpha=smoothstep(.98,.94,r)*.86;vec3 c=vec3(.03,.08,.18);c=mix(c,col*.34,uM.z*step(r,.75));c=mix(c,mix(vec3(.25,.33,.48),col,max(fill,uM.z)),ring);
     float k=uM.z;float t=min(seg(vP,vec2(-.34,-.02),mix(vec2(-.34,-.02),vec2(-.1,-.28),min(k*2.,1.))),k>.5?seg(vP,vec2(-.1,-.28),mix(vec2(-.1,-.28),vec2(.38,.3),k*2.-1.)):9.);c=mix(c,vec3(1.),smoothstep(.1,.06,t)*step(.01,k));
     float ex=min(seg(vP,vec2(0.,.4),vec2(0.,-.02)),length(vP-vec2(0.,-.34)));c=mix(c,o,smoothstep(.1,.06,ex)*(1.-step(.01,k)));
     float halo=exp(-max(r-.9,0.)*9.)*.3*step(.94,r);gl_FragColor=vec4((c*alpha+col*halo*smoothstep(1.25,1.,r))*uM.x*vF,alpha*uM.x);}`,p,Ki));_.frustumCulled=!1,_.renderOrder=20,n.add(_);let w=Array.from({length:34},(U,P)=>({l:P%Ns.length,u:l(),v:.28+l()*.25,d:l()<.5?1:-1})),b=new R;return{step(U,P){let D=Math.floor(P/Hc),F=P-D*Hc,B=Tl[(D%Tl.length+Tl.length)%Tl.length],q=a[B],z=At(1.2,1.5,F)*(1-At(9.3,9.9,F)),Y=At(6.2,6.8,F),X=(F-1.6)/2,H=Math.floor(-.9*(D*Hc+1.3))+1;v.value.set(H,z,Y),y.value.set(q.x-An,q.z-Tn,0),L.value.set(X>0&&X<1?X:0,z,Y);let j=At(3.4,3.9,F)*(1-At(9.3,9.8,F));p.uP.value.set(q.x,s+1.75+Math.sin(P*1.6)*.05,q.z),p.uM.value.set(j,At(4.1,6.2,F),Y),_.visible=j>.01,c.forEach((K,ue)=>t.set(K,at(ue===B&&z>.3?Y>.5?ce.green:ce.orange:ce.aqua),ue===B&&z>.3?1.15:.8)),t.set(h,at(Y>.5&&z>.1?ce.green:j>.3?ce.orange:ce.aqua),1),this.stem=j>.05?[q,j,Y]:null,this.bad=[B,z,Y];for(let K of w)K.u+=K.v*U,K.u>1&&(K.u-=1,K.l=(K.l+5)%Ns.length,K.d=-K.d)},glow(U){let P=at(10352881),D=at(ce.orange);for(let F of w){let[B,q]=Ns[F.l];b.lerpVectors(a[B],a[q],F.d>0?F.u:1-F.u);let z=this.bad[1]>.3&&this.bad[2]<.5&&(B===this.bad[0]||q===this.bad[0]);U.add(b.x,b.y+.09,b.z,.27,z?D:P,.95)}if(this.stem){let[F,B,q]=this.stem,z=q>.5?at(ce.green):D;for(let Y=0;Y<5;Y++)U.add(F.x,s+.42+Y*.16,F.z,.13,z,B*.8)}}}}var Zt=34.2,Ti=1;function Mm(n,e,t,i){let r=new Et,o=Ji(r,Zt,Ti,7.3,4.2,-.4,.6,2902630),s=o+1,a=11.6,l=5.4;r.box(a,.24,l,Zt,s-.24,Ti,14276304,G.paint,.1,3),r.box(a-.3,.1,l-.3,Zt,s-.33,Ti,7308973,G.metal,.03);for(let H of[-1,1]){r.box(1.9,.72,l-.9,Zt+H*(a/2-1.25),o,Ti,4942495,G.paint,.06,2);for(let j=0;j<2;j++)r.box(1.7,.29,.05,Zt+H*(a/2-1.25),o+.06+j*.33,Ti+l/2-.45,6719421,G.paint,.03,2),r.box(.6,.045,.06,Zt+H*(a/2-1.25),o+.24+j*.33,Ti+l/2-.4,15133942,G.chrome,.02)}r.box(a-.7,.03,l-.9,Zt,s-.005,Ti+.15,879978,G.matte,.02,2);let c=s+.025,f=Zt+2.15,u=Ti-.55,h=5.5,d=3.25,m=2.1,M=Qe(f,c+.16,u,-.07,-.1,0),x=(H,j,K,ue)=>new R(j,K,ue).applyMatrix4(H),g=3.5,v=2.3,T=-.72,y=.5+v/2,L=m/2+.03;r.at(M,()=>{r.box(h,d,m,0,0,0,14474975,G.paint,.16,4),r.box(h-.22,d-.22,.1,0,.11,m/2-.02,2309225,G.paint,.1,3),r.box(g+.26,v+.26,.06,T,y-v/2-.13,m/2+.01,396572,G.glass,.06,3),r.tube([[-h/2-.02,2.4,.3],[-h/2-.05,3.3,.45],[-h/2+.35,3.72,.5],[0,3.76,.5],[h/2-.35,3.72,.5],[h/2+.05,3.3,.45],[h/2+.02,2.4,.3]],.1,2241626,G.rubber,60,10);for(let K of[-1,1])r.box(.2,d+.06,m*.34,K*(h/2),-.03,m/2-.3,2241626,G.rubber,.08,3),r.box(.5,.2,1.6,K*1.9,-.17,0,1253176,G.rubber,.05);let H=1.86,j=m/2+.03;r.cyl(.47,.47,.05,H,2.42,j+.02,792368,G.paint,36,"z"),r.cyl(.38,.41,.26,H,2.42,j+.15,15133942,G.metal,36,"z");for(let K=0;K<24;K++){let ue=K/24*6.283;r.box(.03,.03,.2,H+Math.cos(ue)*.4,2.405+Math.sin(ue)*.4,j+.14,10465744,G.metal,.008,1,[0,0,ue])}r.cyl(.06,.06,.02,H+.2,2.55,j+.28,ce.orange,[.6,0,.8],14,"z");for(let K=0;K<4;K++)for(let ue=0;ue<4;ue++)r.box(.19,.14,.08,H-.39+ue*.26,.88+K*.22,j+.02,K===3?ue===0?ce.orange:4942495:14542580,G.paint,.03,1);for(let K=0;K<6;K++)r.box(.13,.2,.07,T+g/2+.27,.62+K*.38,j+.02,9414091,G.paint,.03,1);Is(r,1.55,.46,m/2+.03,.8,1452106),Is(r,2.25,.46,m/2+.03,.8)});let A=.72,p=Qe(Zt-3.35,c,Ti-.35,0,.26,0,A);r.at(p,()=>{yl(r,{cables:{b:1452106}}),r.at(Qe(0,En+.1,0),()=>Al(r))});let _=Zt-.55,w=Ti+1.45;r.at(Qe(_,c,w,0,.08,0),()=>{r.box(1.7,.62,.95,0,0,0,13687788,G.metal,.08,3),r.box(1.5,.02,.78,0,.615,0,2244719,G.paint,.01),r.cyl(.3,.33,.26,.28,.74,0,1452106,G.paint,30),r.cyl(.2,.24,.1,.28,.9,0,15133942,G.metal,24),r.box(.05,.03,.2,.28,.945,-.1,ce.orange,[.6,0,.9],.01);for(let H=0;H<9;H++){let j=-2.4+H*.6;r.box(.03,.01,.09,.28+Math.sin(j)*.44*.98,.632,-Math.cos(j)*.36,H<4?ce.aqua:16054269,[1,0,H<4?1.2:.3],.003,1,[0,-j,0])}for(let H of[-1,1])r.cyl(.14,.14,.2,H*.94,.3,0,15060886,G.metal,6,"x"),r.cyl(.18,.18,.26,H*1.1,.3,0,15133942,G.chrome,10,"x"),r.cyl(.11,.11,.2,H*1.3,.3,0,1452106,G.rubber,12,"x")});let b=1716308,U=x(p,-1.06,.6,2.35),P=x(M,1.55,.46,m/2+.7);r.tube([U.toArray(),[U.x+.02,c+.33,U.z+.25],[U.x+.35,c+.12,U.z+.7],[Zt-3,c+.09,w+.72],[Zt-2.3,c+.2,w+.3],[_-1.4,c+.3,w+.11]],.075,b,[.55,0,.05],60,10),r.tube([[_+1.4,c+.3,w-.11],[_+1.9,c+.16,w+.05],[Zt+2.3,c+.09,w+.55],[Zt+3.2,c+.14,w+.55],[P.x-.02,c+.34,P.z+.35],P.toArray()],.075,b,[.55,0,.05],60,10);let D=Zt-1.72,F=Ti-1.35,B=[];r.cyl(.42,.48,.14,D,c+.07,F,2241626,G.metal,30),r.cyl(.07,.07,.5,D,c+.35,F,14081772,G.chrome,14),r.box(.62,2.86,.36,D,c+.55,F,1781589,G.paint,.16,4);for(let H=0;H<6;H++){let j=c+.84+H*.455;r.ring(.18,.035,D,j,F+.185,12044e3,G.metal,"z",8,26),B.push(t.add(D,j,F+.18,.155,4.2,.6))}n.add(r.mesh(e)),i.shadow(Zt,o+.01,Ti,a/2-.3,l/2-.3,1.1,.75),i.shadow(f,c+.012,u,2.6,1,.6,.65,-.1),i.shadow(Zt-3.35,c+.012,Ti-.35,1.95,1,.5,.65,.26),i.shadow(_,c+.012,w,.8,.42,.35,.6),i.shadow(D,c+.012,F,.35,.3,.4,.5);let q=El.map(H=>t.add(...x(p,...H).toArray(),.04,5)),z=new st(new Ut(g,v,1,1),Yt(`varying vec2 vU;varying float vF;${ti}void main(){vU=uv;vec4 m=modelViewMatrix*vec4(position,1.);vF=fogK(-m.z);gl_Position=projectionMatrix*m;}`,`uniform float uT;varying vec2 vU;varying float vF;
     float h(float n){return fract(sin(n*91.345)*47453.5);}float ns(float x){float i=floor(x),f=fract(x);return mix(h(i),h(i+1.),f*f*(3.-2.*f));}
     float block(float x,float a,float b,float s){return smoothstep(a-s,a,x)*smoothstep(b+s,b,x);}
     float spec(float x){float k=floor(uT*14.);float n=ns(x*70.+k*7.3)*.6+ns(x*150.-k*3.1)*.4;float f=.13+.055*n;float br=.5+.5*sin(uT*.8);
       f+=block(x,.2,.44,.02)*(.44+.05*n);f+=block(x,.56,.66,.012)*(.28+.04*n+.1*br);f+=.62*exp(-pow((x-.83)/.009,2.))*(.92+.08*sin(uT*5.));f+=.1*exp(-pow((x-(.47+.06*sin(uT*.6)))/.008,2.));return f;}
     void main(){vec2 u=vU;float y=(u.y-.04)/.94;float s=spec(u.x),p=spec(u.x-.005),q=spec(u.x+.005),lo=min(s,min(p,q)),hi=max(s,max(p,q));float d=y<lo?lo-y:y>hi?y-hi:min(.006,min(y-lo,hi-y));
      vec3 c=vec3(.016,.05,.1);vec2 g=abs(fract(u*vec2(10.,8.))-.5);c+=vec3(.08,.2,.3)*smoothstep(.475,.5,max(g.x,g.y))*.75;
      c+=mix(vec3(.02,.3,.32),vec3(.1,.75,.72),y/s)*step(y,s)*.5;float mk=u.x<.17?.3:u.x<.47?.73:u.x<.53?.42:u.x<.69?.62:u.x<.79?.4:.9;c+=vec3(1.,.4,.16)*smoothstep(.014,.006,abs(y-mk))*.85;
      float sw=fract(uT*.45);float age=fract(sw-u.x);c+=vec3(.5,1.,.97)*(smoothstep(.022,.009,d)*(1.05-.45*age)+exp(-d*22.)*.28);c+=vec3(.5,1.,.95)*smoothstep(.006,0.,abs(u.x-sw))*.35;
      gl_FragColor=vec4(mix(vec3(.043,.106,.227),c,vF),1.);}`,{},{blending:1,transparent:!1,depthWrite:!0}));z.matrixAutoUpdate=!1,z.matrix.copy(M).multiply(Qe(T,y,m/2+.085)),n.add(z);let Y=x(M,T,y,m/2+.5),X=9.5;return{step(H,j){let K=j%X;B.forEach((ue,we)=>{let Ve=.7+we*1,qe=K-Ve;K>9.1?t.set(ue,at(ce.orange),.12):qe>0?t.set(ue,at(3532935),1+.5*Math.exp(-qe*5)):qe>-.95?t.set(ue,at(ce.orange),.45+.4*Math.sin(j*14)):t.set(ue,at(ce.orange),.12)}),q.forEach((ue,we)=>t.set(ue,at(we===3?ce.green:ce.aqua),we===3||Math.sin(j*(6+we*2.3))>0?1:.2))},glow(H){H.add(Y.x,Y.y,Y.z,2.6,at(ce.aqua),.1)}}}var vm=27,Wc=Math.PI/180,Mg=1.6,bl=[{at:[-18.1,4.75,-4],az:19,el:10,w:16,h:11.2,lamp:[-18,6,2],tint:16763024,t:3.2,d:10.6},{at:[-3.6,1.6,.1],az:4,el:28,w:13.6,h:9.6,lamp:[-3.6,7,3.4],tint:16770764,t:4.3,d:31},{at:[8.75,2.5,.7],az:-8,el:20,w:12.6,h:8.8,lamp:[9,6,5.5],tint:16768184,t:6.05,d:45},{at:[21.4,2.15,.2],az:10,el:27,w:13.2,h:9.2,lamp:[21.5,6,4],tint:16770764,t:7.6,d:56},{at:[34.1,2.75,.3],az:-7,el:17,w:12.4,h:8.6,lamp:[34,6.5,6],tint:16768184,t:5.4,d:27}];function Sm(n){let e=new Vr,t=new st(new On(20,24,12),new qi({color:1454174,side:wt}));e.add(t);let i=(a,l,c,f,u,h,d)=>{let m=new st(new Ut(a,l),new qi({color:new De(h).multiplyScalar(d),side:2}));m.position.set(c,f,u),m.lookAt(0,0,0),e.add(m)};i(34,3.4,0,1.2,-17,16747088,2.2),i(12,9,-11,11,7,13624063,5),i(7,12,14,7,5,5497820,2.2),i(18,5,0,16,0,12374783,4),i(14,2.2,3,3.5,17,16777215,3.2);let r=new st(new ui(40,.1,40),new qi({color:529452}));r.position.y=-4,e.add(r);let o=new kn(n),s=o.fromScene(e,.035);return o.dispose(),e.traverse(a=>{a.isMesh&&(a.geometry.dispose(),a.material.dispose())}),s}function vg({canvas:n,calm:e=!1,rtl:t=!1,onReady:i,onLost:r,onRestored:o}={}){let s=matchMedia("(pointer: coarse)").matches||Math.min(screen.width,screen.height)<600,a=new Rs({canvas:n,antialias:!0,alpha:!1,powerPreference:"high-performance"});a.setClearColor(ce.night,1),a.toneMapping=_r,a.toneMappingExposure=1.12,a.shadowMap.enabled=!0,a.shadowMap.type=wn,a.shadowMap.autoUpdate=!1;let l=new Vr,c=new hi(vm,1.5,1,140);l.fog=new us(ce.night,20,60);let f=Sm(a);l.environment=f.texture,l.environmentIntensity=.75,l.add(new Es(10335462,1713472,.95));let u=new fo(16762771,3.3);u.castShadow=!0,u.shadow.mapSize.set(s?1024:2048,s?1024:2048),Object.assign(u.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:5,far:70}),u.shadow.bias=-6e-4,u.shadow.normalBias=.035,u.shadow.radius=3,l.add(u,u.target);let h=new fo(5818623,1.5);h.position.set(8,7,-20),l.add(h);let d=new As(16777215,105,28,1.7);l.add(d);let m=qp(),M=new dl,x=new hl,g=new pl;rm(l,m,M,g);let v=new _l(l,m),T=[sm,dm,gm,_m,Mm].map(Ae=>Ae(l,m,M,g));l.add(g.build(),M.build(),x.mesh,Kp(),Zp(ce.night)),Yp();let y=Ae=>{let ne=bl[Ae];return{x:ne.at[0],y:ne.at[1],z:ne.at[2],az:ne.az*Wc,el:ne.el*Wc,w:ne.w,h:ne.h,lx:ne.lamp[0],ly:ne.lamp[1],lz:ne.lamp[2],c:new De(ne.tint)}},L=y(0),A=y(0),p=y(0),_=0,w=1,b=0,U=0,P={yaw:0,pitch:0,px:0,py:0,tx:0,ty:0},D=!1,F=0,B=0,q=!1,z=!1,Y=0,X=0,H=16,j=0,K=0,ue=!1,we=1.5,Ve=0,qe=0,pt=s?1.5:1.75,Me=[1,.8,.62,.48],Ge=new R,it=new R;function et(){return Math.max(.6,Math.min(pt,devicePixelRatio||1)*Me[X])}function ut(){if(q)return;let Ae=n.clientWidth||n.width||300,ne=n.clientHeight||n.height||200;Ve=Ae,qe=ne,a.setPixelRatio(et()),a.setSize(Ae,ne,!1),we=Ae/ne,c.aspect=we,ht&&le()}function Tt(Ae){for(let ne of["x","y","z","az","el","w","h","lx","ly","lz"])L[ne]=yi(A[ne],p[ne],Ae);L.c.lerpColors(A.c,p.c,Ae)}function ae(){let Ae=Math.tan(vm*Wc/2),ne=Math.sin(on(w)*Math.PI)*Math.min(1,Math.abs(p.x-A.x)/22),He=Math.max(L.h/2/Ae,L.w/2/(Ae*we))*(1+ne*.28),ie=L.az+P.yaw+P.px*.05,Mt=on(L.el+P.pitch+ne*.1-P.py*.03,.08,1.1);it.set(L.x,L.y,L.z),Ge.set(Math.sin(ie)*Math.cos(Mt),Math.sin(Mt),Math.cos(ie)*Math.cos(Mt)),c.position.copy(it).addScaledVector(Ge,He),c.lookAt(it),c.updateProjectionMatrix(),c.updateMatrixWorld();let Fe=l.fog;Fe.near=He+5,Fe.far=He+40,ml.uFog.value.set(Fe.near,Fe.far,0),u.target.position.set(Math.round(L.x*2)/2,1,-2),u.position.copy(u.target.position).add(Ge.set(-13,19,15)),d.position.set(L.lx,L.ly,L.lz),d.color.copy(L.c)}function de(Ae){b+=Ae,U+=Ae*4.6,ml.uT.value=b,x.begin(),v.update(U,x),T.forEach((ne,He)=>{ne.step(Ae,b,v,He===_),Math.abs(bl[He].at[0]-L.x)<24&&ne.glow?.(x)}),M.items.forEach(ne=>{ne.beacon&&(ne.c=[1,.28,.25],ne.k=.25+.75*Math.max(0,Math.sin(b*1.7+ne.x))**2)}),M.flush(x),x.end()}function le(){z||q||(ae(),a.shadowMap.needsUpdate=e||Y%(X>1?4:2)===0||w<1,a.render(l,c),Y++)}function be(Ae){_=Ae,p=y(Ae),Object.assign(A,y(Ae)),w=1,Tt(1);let ne=bl[Ae];T[1].reset(),b=0,U=ne.d-ne.t*4.6,v.update(U,{add(){}}),de(0);let He=v.heads.filter(ie=>ie.near&&ie.x>-27&&ie.x<-5)[0];T[0].reset(He?He.x:-18);for(let ie=0;ie<ne.t*30;ie++)de(1/30)}function pe(Ae){if(F=0,!D||q||z)return;F=requestAnimationFrame(pe);let ne=B?Ae-B:16;B=Ae;let He=Math.min(.05,ne/1e3);if(w<1){w=Math.min(1,w+Math.min(.1,ne/1e3)/Mg);let ie=w<.5?4*w**3:1-(-2*w+2)**3/2;Tt(ie)}if(!Oe.on){let ie=Math.exp(-He*1.5);P.yaw*=ie,P.pitch*=ie}P.px+=(P.tx-P.px)*Math.min(1,He*4),P.py+=(P.ty-P.py)*Math.min(1,He*4),de(He),le(),ne<400&&(H+=(ne-H)*.06),++j>60&&!ue&&(K&&K<38&&H>K*.93?(X--,ue=!0,ut()):H>28&&X<3?(K=H,X++,j=0,ut()):K=0)}let Oe={on:!1,id:-1,x:0,y:0},Le=new AbortController,Je=(Ae,ne,He)=>Ae.addEventListener(ne,He,{signal:Le.signal,passive:!0});if(!e){n.style.touchAction="pan-y",n.style.cursor="grab",Je(n,"pointerdown",ne=>{if(!ne.button){Oe.on=!0,Oe.id=ne.pointerId,Oe.x=ne.clientX,Oe.y=ne.clientY;try{n.setPointerCapture(ne.pointerId)}catch{}n.style.cursor="grabbing"}}),Je(n,"pointermove",ne=>{if(Oe.on&&ne.pointerId===Oe.id){let He=(ie,Mt,Fe)=>on(ie+Mt*(1-Math.min(1,Math.abs(ie)/Fe)*(ie*Mt>0?1:0)),-Fe,Fe);P.yaw=He(P.yaw,-(ne.clientX-Oe.x)/Ve*1.7,.62),ne.pointerType!=="touch"&&(P.pitch=He(P.pitch,(ne.clientY-Oe.y)/qe*.9,.24)),Oe.x=ne.clientX,Oe.y=ne.clientY}else if(ne.pointerType==="mouse"){let He=n.getBoundingClientRect();P.tx=((ne.clientX-He.left)/He.width-.5)*2,P.ty=((ne.clientY-He.top)/He.height-.5)*2}});let Ae=ne=>{ne.pointerId===Oe.id&&(Oe.on=!1,Oe.id=-1,n.style.cursor="grab")};for(let ne of["pointerup","pointercancel","lostpointercapture"])Je(n,ne,Ae);Je(n,"pointerleave",()=>{P.tx=P.ty=0})}n.addEventListener("webglcontextlost",Ae=>{Ae.preventDefault(),z=!0,cancelAnimationFrame(F),F=0,r?.()},{signal:Le.signal}),n.addEventListener("webglcontextrestored",()=>{q||(z=!1,f=Sm(a),l.environment=f.texture,D&&!e?nt():le(),o?.())},{signal:Le.signal});function nt(){!F&&!q&&!z&&(B=0,F=requestAnimationFrame(pe))}let ht=!1;be(0),ut(),ae();let N=()=>{q||(ht=!0,le(),D&&!e&&nt(),i?.())};return a.compileAsync(l,c).then(N,N),{go(Ae){if(Ae=on(Ae|0,0,4),!q){if(e){be(Ae),ht&&le();return}Ae===_&&w>=1||(Object.assign(A,L),A.c=L.c.clone(),p=y(Ae),_=Ae,w=0)}},setRunning(Ae){Ae=!!Ae,!(q||Ae===D)&&(D=Ae,ht&&(e?Ae&&le():Ae?nt():(cancelAnimationFrame(F),F=0)))},resize:ut,dispose(){q||(q=!0,D=!1,cancelAnimationFrame(F),Le.abort(),l.traverse(Ae=>{Ae.geometry?.dispose(),Ae.material?.dispose?.(),Ae.isInstancedMesh&&Ae.dispose()}),f.dispose(),u.shadow.map?.dispose(),a.dispose(),n.style.cursor=n.style.touchAction="")},stats:()=>({calls:a.info.render.calls,triangles:a.info.render.triangles,programs:a.info.programs?.length,level:X,avg:Math.round(H),ratio:a.getPixelRatio(),geometries:a.info.memory.geometries,textures:a.info.memory.textures}),still(Ae){let ne=e;e=!0,be(Ae),le(),e=ne},debug:{STOPS:bl,view:P,scene:l}}}window.QVCScene={create:vg};})();
