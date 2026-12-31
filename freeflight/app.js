(()=>{var Ku=0,Wc=1,Qu=2;var Xc=1,ef=2,hi=3,$n=0,en=1,Lt=2,Fi=0,mr=1,Pn=2,qc=3,Yc=4,tf=5,tr=100,nf=101,rf=102,sf=103,af=104,of=200,lf=201,cf=202,hf=203,co=204,ho=205,uf=206,ff=207,df=208,pf=209,mf=210,gf=211,vf=212,xf=213,yf=214,Do=0,Lo=1,Uo=2,gr=3,Fo=4,No=5,zo=6,Oo=7,Zc=0,_f=1,Mf=2,Ni=0,bf=1,Sf=2,wf=3,Tf=4,Ef=5,Af=6,Cf=7;var Jc=300,_r=301,Mr=302,Bo=303,ko=304,ua=306,Ei=1e3,Qi=1001,uo=1002,Nt=1003,Rf=1004;var fa=1005;var An=1006,Vo=1007;var ui=1008;var Qn=1009,$c=1010,jc=1011,gs=1012,Ho=1013,kn=1014,ei=1015,vs=1016,Go=1017,Wo=1018,xs=1020,Kc=35902,Qc=35899,eh=1021,th=1022,xn=1023,rs=1026,ys=1027,Xo=1028,qo=1029,nh=1030,Yo=1031;var Zo=1033,da=33776,pa=33777,ma=33778,ga=33779,Jo=35840,$o=35841,jo=35842,Ko=35843,Qo=36196,el=37492,tl=37496,nl=37808,il=37809,rl=37810,sl=37811,al=37812,ol=37813,ll=37814,cl=37815,hl=37816,ul=37817,fl=37818,dl=37819,pl=37820,ml=37821,gl=36492,vl=36494,xl=36495,yl=36283,_l=36284,Ml=36285,bl=36286;var Ws=2300,fo=2301,oo=2302,Nc=2400,zc=2401,Oc=2402;var Sl=3200,Pf=3201;var ih=0,If=1,zi="",En="srgb",vr="srgb-linear",Xs="linear",dt="srgb";var pr=7680;var Bc=519,Df=512,Lf=513,Uf=514,rh=515,Ff=516,Nf=517,zf=518,Of=519,po=35044,br=35048;var sh="300 es",Zn=2e3,qs=2001;var Ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fc=Math.PI/180,mo=180/Math.PI;function er(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function it(n,e,t){return Math.max(e,Math.min(t,n))}function fm(n,e){return(n%e+e)%e}function dc(n,e,t){return(1-t)*n+t*e}function oi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function vt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var qe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ci=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],l=i[r+1],f=i[r+2],h=i[r+3],u=s[a+0],d=s[a+1],m=s[a+2],g=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=h;return}if(o===1){e[t+0]=u,e[t+1]=d,e[t+2]=m,e[t+3]=g;return}if(h!==g||c!==u||l!==d||f!==m){let p=1-o,v=c*u+l*d+f*m+h*g,_=v>=0?1:-1,M=1-v*v;if(M>Number.EPSILON){let w=Math.sqrt(M),S=Math.atan2(w,v*_);p=Math.sin(p*S)/w,o=Math.sin(o*S)/w}let y=o*_;if(c=c*p+u*y,l=l*p+d*y,f=f*p+m*y,h=h*p+g*y,p===1-o){let w=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=w,l*=w,f*=w,h*=w}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],c=i[r+1],l=i[r+2],f=i[r+3],h=s[a],u=s[a+1],d=s[a+2],m=s[a+3];return e[t]=o*m+f*h+c*d-l*u,e[t+1]=c*m+f*u+l*h-o*d,e[t+2]=l*m+f*d+o*u-c*h,e[t+3]=f*m-o*h-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),f=o(r/2),h=o(s/2),u=c(i/2),d=c(r/2),m=c(s/2);switch(a){case"XYZ":this._x=u*f*h+l*d*m,this._y=l*d*h-u*f*m,this._z=l*f*m+u*d*h,this._w=l*f*h-u*d*m;break;case"YXZ":this._x=u*f*h+l*d*m,this._y=l*d*h-u*f*m,this._z=l*f*m-u*d*h,this._w=l*f*h+u*d*m;break;case"ZXY":this._x=u*f*h-l*d*m,this._y=l*d*h+u*f*m,this._z=l*f*m+u*d*h,this._w=l*f*h-u*d*m;break;case"ZYX":this._x=u*f*h-l*d*m,this._y=l*d*h+u*f*m,this._z=l*f*m-u*d*h,this._w=l*f*h+u*d*m;break;case"YZX":this._x=u*f*h+l*d*m,this._y=l*d*h+u*f*m,this._z=l*f*m-u*d*h,this._w=l*f*h-u*d*m;break;case"XZY":this._x=u*f*h-l*d*m,this._y=l*d*h-u*f*m,this._z=l*f*m+u*d*h,this._w=l*f*h+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],f=t[6],h=t[10],u=i+o+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-c)*d,this._y=(s-l)*d,this._z=(a-r)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(f-c)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+l)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(s-l)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(c+f)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-r)/d,this._x=(s+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,f=t._w;return this._x=i*f+a*o+r*l-s*c,this._y=r*f+a*c+s*o-i*l,this._z=s*f+a*l+i*c-r*o,this._w=a*f-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,o),h=Math.sin((1-t)*f)/l,u=Math.sin(t*f)/l;return this._w=a*h+this._w*u,this._x=i*h+this._x*u,this._y=r*h+this._y*u,this._z=s*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ru.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ru.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),f=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+c*l+a*h-o*f,this.y=i+c*f+o*l-s*h,this.z=r+c*h+s*f-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return pc.copy(this).projectOnVector(e),this.sub(pc)}reflect(e){return this.sub(pc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pc=new H,Ru=new Ci,Ye=class n{constructor(e,t,i,r,s,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l)}set(e,t,i,r,s,a,o,c,l){let f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=c,f[6]=i,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],f=i[4],h=i[7],u=i[2],d=i[5],m=i[8],g=r[0],p=r[3],v=r[6],_=r[1],M=r[4],y=r[7],w=r[2],S=r[5],E=r[8];return s[0]=a*g+o*_+c*w,s[3]=a*p+o*M+c*S,s[6]=a*v+o*y+c*E,s[1]=l*g+f*_+h*w,s[4]=l*p+f*M+h*S,s[7]=l*v+f*y+h*E,s[2]=u*g+d*_+m*w,s[5]=u*p+d*M+m*S,s[8]=u*v+d*y+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8];return t*a*f-t*o*l-i*s*f+i*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],h=f*a-o*l,u=o*c-f*s,d=l*s-a*c,m=t*h+i*u+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=h*g,e[1]=(r*l-f*i)*g,e[2]=(o*i-r*a)*g,e[3]=u*g,e[4]=(f*t-r*c)*g,e[5]=(r*s-o*t)*g,e[6]=d*g,e[7]=(i*c-l*t)*g,e[8]=(a*t-i*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(mc.makeScale(e,t)),this}rotate(e){return this.premultiply(mc.makeRotation(-e)),this}translate(e,t){return this.premultiply(mc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mc=new Ye;function ah(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ss(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bf(){let n=ss("canvas");return n.style.display="block",n}var Pu={};function as(n){n in Pu||(Pu[n]=!0,console.warn(n))}function kf(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Iu=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Du=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dm(){let n={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===dt&&(r.r=Ti(r.r),r.g=Ti(r.g),r.b=Ti(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(r.r=is(r.r),r.g=is(r.g),r.b=is(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===zi?Xs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return as("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return as("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[vr]:{primaries:e,whitePoint:i,transfer:Xs,toXYZ:Iu,fromXYZ:Du,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:Iu,fromXYZ:Du,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),n}var lt=dm();function Ti(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function is(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Gr,go=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Gr===void 0&&(Gr=ss("canvas")),Gr.width=e.width,Gr.height=e.height;let r=Gr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Gr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ss("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ti(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ti(t[i]/255)*255):t[i]=Ti(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pm=0,os=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=er(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(gc(r[a].image)):s.push(gc(r[a]))}else s=gc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function gc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?go.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mm=0,vc=new H,zt=class n extends Ai{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Qi,r=Qi,s=An,a=ui,o=xn,c=Qn,l=n.DEFAULT_ANISOTROPY,f=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=er(),this.name="",this.source=new os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vc).x}get height(){return this.source.getSize(vc).y}get depth(){return this.source.getSize(vc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ei:e.x=e.x-Math.floor(e.x);break;case Qi:e.x=e.x<0?0:1;break;case uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ei:e.y=e.y-Math.floor(e.y);break;case Qi:e.y=e.y<0?0:1;break;case uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=Jc;zt.DEFAULT_ANISOTROPY=1;var Rt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],f=c[4],h=c[8],u=c[1],d=c[5],m=c[9],g=c[2],p=c[6],v=c[10];if(Math.abs(f-u)<.01&&Math.abs(h-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+g)<.1&&Math.abs(m+p)<.1&&Math.abs(l+d+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,y=(d+1)/2,w=(v+1)/2,S=(f+u)/4,E=(h+g)/4,R=(m+p)/4;return M>y&&M>w?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=S/i,s=E/i):y>w?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=S/r,s=R/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=E/s,r=R/s),this.set(i,r,s,t),this}let _=Math.sqrt((p-m)*(p-m)+(h-g)*(h-g)+(u-f)*(u-f));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(h-g)/_,this.z=(u-f)/_,this.w=Math.acos((l+d+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vo=class extends Ai{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new zt(r);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new os(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kt=class extends vo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ys=class extends zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xo=class extends zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var li=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Xn):Xn.fromBufferAttribute(s,a),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ka.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ka.copy(i.boundingBox)),ka.applyMatrix4(e.matrixWorld),this.union(ka)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Os),Va.subVectors(this.max,Os),Wr.subVectors(e.a,Os),Xr.subVectors(e.b,Os),qr.subVectors(e.c,Os),qi.subVectors(Xr,Wr),Yi.subVectors(qr,Xr),hr.subVectors(Wr,qr);let t=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-hr.z,hr.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,hr.z,0,-hr.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-hr.y,hr.x,0];return!xc(t,Wr,Xr,qr,Va)||(t=[1,0,0,0,1,0,0,0,1],!xc(t,Wr,Xr,qr,Va))?!1:(Ha.crossVectors(qi,Yi),t=[Ha.x,Ha.y,Ha.z],xc(t,Wr,Xr,qr,Va))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new H,new H,new H,new H,new H,new H,new H,new H],Xn=new H,ka=new li,Wr=new H,Xr=new H,qr=new H,qi=new H,Yi=new H,hr=new H,Os=new H,Va=new H,Ha=new H,ur=new H;function xc(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){ur.fromArray(n,s);let o=r.x*Math.abs(ur.x)+r.y*Math.abs(ur.y)+r.z*Math.abs(ur.z),c=e.dot(ur),l=t.dot(ur),f=i.dot(ur);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}var gm=new li,Bs=new H,yc=new H,jn=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):gm.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bs.subVectors(e,this.center);let t=Bs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Bs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bs.copy(e.center).add(yc)),this.expandByPoint(Bs.copy(e.center).sub(yc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Mi=new H,_c=new H,Ga=new H,Zi=new H,Mc=new H,Wa=new H,bc=new H,Zs=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){_c.copy(e).add(t).multiplyScalar(.5),Ga.copy(t).sub(e).normalize(),Zi.copy(this.origin).sub(_c);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Ga),o=Zi.dot(this.direction),c=-Zi.dot(Ga),l=Zi.lengthSq(),f=Math.abs(1-a*a),h,u,d,m;if(f>0)if(h=a*c-o,u=a*o-c,m=s*f,h>=0)if(u>=-m)if(u<=m){let g=1/f;h*=g,u*=g,d=h*(h+a*u+2*o)+u*(a*h+u+2*c)+l}else u=s,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*c)+l;else u=-s,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*c)+l;else u<=-m?(h=Math.max(0,-(-a*s+o)),u=h>0?-s:Math.min(Math.max(-s,-c),s),d=-h*h+u*(u+2*c)+l):u<=m?(h=0,u=Math.min(Math.max(-s,-c),s),d=u*(u+2*c)+l):(h=Math.max(0,-(a*s+o)),u=h>0?s:Math.min(Math.max(-s,-c),s),d=-h*h+u*(u+2*c)+l);else u=a>0?-s:s,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(_c).addScaledVector(Ga,u),d}intersectSphere(e,t){Mi.subVectors(e.center,this.origin);let i=Mi.dot(this.direction),r=Mi.dot(Mi)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c,l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),f>=0?(s=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,i,r,s){Mc.subVectors(t,e),Wa.subVectors(i,e),bc.crossVectors(Mc,Wa);let a=this.direction.dot(bc),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Zi.subVectors(this.origin,e);let c=o*this.direction.dot(Wa.crossVectors(Zi,Wa));if(c<0)return null;let l=o*this.direction.dot(Mc.cross(Zi));if(l<0||c+l>a)return null;let f=-o*Zi.dot(bc);return f<0?null:this.at(f/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xt=class n{constructor(e,t,i,r,s,a,o,c,l,f,h,u,d,m,g,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l,f,h,u,d,m,g,p)}set(e,t,i,r,s,a,o,c,l,f,h,u,d,m,g,p){let v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=r,v[1]=s,v[5]=a,v[9]=o,v[13]=c,v[2]=l,v[6]=f,v[10]=h,v[14]=u,v[3]=d,v[7]=m,v[11]=g,v[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Yr.setFromMatrixColumn(e,0).length(),s=1/Yr.setFromMatrixColumn(e,1).length(),a=1/Yr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),f=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let u=a*f,d=a*h,m=o*f,g=o*h;t[0]=c*f,t[4]=-c*h,t[8]=l,t[1]=d+m*l,t[5]=u-g*l,t[9]=-o*c,t[2]=g-u*l,t[6]=m+d*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*f,d=c*h,m=l*f,g=l*h;t[0]=u+g*o,t[4]=m*o-d,t[8]=a*l,t[1]=a*h,t[5]=a*f,t[9]=-o,t[2]=d*o-m,t[6]=g+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*f,d=c*h,m=l*f,g=l*h;t[0]=u-g*o,t[4]=-a*h,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*f,t[9]=g-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*f,d=a*h,m=o*f,g=o*h;t[0]=c*f,t[4]=m*l-d,t[8]=u*l+g,t[1]=c*h,t[5]=g*l+u,t[9]=d*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,d=a*l,m=o*c,g=o*l;t[0]=c*f,t[4]=g-u*h,t[8]=m*h+d,t[1]=h,t[5]=a*f,t[9]=-o*f,t[2]=-l*f,t[6]=d*h+m,t[10]=u-g*h}else if(e.order==="XZY"){let u=a*c,d=a*l,m=o*c,g=o*l;t[0]=c*f,t[4]=-h,t[8]=l*f,t[1]=u*h+g,t[5]=a*f,t[9]=d*h-m,t[2]=m*h-d,t[6]=o*f,t[10]=g*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vm,e,xm)}lookAt(e,t,i){let r=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ji.crossVectors(i,wn),Ji.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ji.crossVectors(i,wn)),Ji.normalize(),Xa.crossVectors(wn,Ji),r[0]=Ji.x,r[4]=Xa.x,r[8]=wn.x,r[1]=Ji.y,r[5]=Xa.y,r[9]=wn.y,r[2]=Ji.z,r[6]=Xa.z,r[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],f=i[1],h=i[5],u=i[9],d=i[13],m=i[2],g=i[6],p=i[10],v=i[14],_=i[3],M=i[7],y=i[11],w=i[15],S=r[0],E=r[4],R=r[8],x=r[12],b=r[1],C=r[5],F=r[9],D=r[13],z=r[2],V=r[6],L=r[10],O=r[14],U=r[3],X=r[7],$=r[11],N=r[15];return s[0]=a*S+o*b+c*z+l*U,s[4]=a*E+o*C+c*V+l*X,s[8]=a*R+o*F+c*L+l*$,s[12]=a*x+o*D+c*O+l*N,s[1]=f*S+h*b+u*z+d*U,s[5]=f*E+h*C+u*V+d*X,s[9]=f*R+h*F+u*L+d*$,s[13]=f*x+h*D+u*O+d*N,s[2]=m*S+g*b+p*z+v*U,s[6]=m*E+g*C+p*V+v*X,s[10]=m*R+g*F+p*L+v*$,s[14]=m*x+g*D+p*O+v*N,s[3]=_*S+M*b+y*z+w*U,s[7]=_*E+M*C+y*V+w*X,s[11]=_*R+M*F+y*L+w*$,s[15]=_*x+M*D+y*O+w*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],f=e[2],h=e[6],u=e[10],d=e[14],m=e[3],g=e[7],p=e[11],v=e[15];return m*(+s*c*h-r*l*h-s*o*u+i*l*u+r*o*d-i*c*d)+g*(+t*c*d-t*l*u+s*a*u-r*a*d+r*l*f-s*c*f)+p*(+t*l*h-t*o*d-s*a*h+i*a*d+s*o*f-i*l*f)+v*(-r*o*f-t*c*h+t*o*u+r*a*h-i*a*u+i*c*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],h=e[9],u=e[10],d=e[11],m=e[12],g=e[13],p=e[14],v=e[15],_=h*p*l-g*u*l+g*c*d-o*p*d-h*c*v+o*u*v,M=m*u*l-f*p*l-m*c*d+a*p*d+f*c*v-a*u*v,y=f*g*l-m*h*l+m*o*d-a*g*d-f*o*v+a*h*v,w=m*h*c-f*g*c-m*o*u+a*g*u+f*o*p-a*h*p,S=t*_+i*M+r*y+s*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=_*E,e[1]=(g*u*s-h*p*s-g*r*d+i*p*d+h*r*v-i*u*v)*E,e[2]=(o*p*s-g*c*s+g*r*l-i*p*l-o*r*v+i*c*v)*E,e[3]=(h*c*s-o*u*s-h*r*l+i*u*l+o*r*d-i*c*d)*E,e[4]=M*E,e[5]=(f*p*s-m*u*s+m*r*d-t*p*d-f*r*v+t*u*v)*E,e[6]=(m*c*s-a*p*s-m*r*l+t*p*l+a*r*v-t*c*v)*E,e[7]=(a*u*s-f*c*s+f*r*l-t*u*l-a*r*d+t*c*d)*E,e[8]=y*E,e[9]=(m*h*s-f*g*s-m*i*d+t*g*d+f*i*v-t*h*v)*E,e[10]=(a*g*s-m*o*s+m*i*l-t*g*l-a*i*v+t*o*v)*E,e[11]=(f*o*s-a*h*s-f*i*l+t*h*l+a*i*d-t*o*d)*E,e[12]=w*E,e[13]=(f*g*r-m*h*r+m*i*u-t*g*u-f*i*p+t*h*p)*E,e[14]=(m*o*r-a*g*r-m*i*c+t*g*c+a*i*p-t*o*p)*E,e[15]=(a*h*r-f*o*r+f*i*c-t*h*c-a*i*u+t*o*u)*E,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,f=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,f*o+i,f*c-r*a,0,l*c-r*o,f*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,f=a+a,h=o+o,u=s*l,d=s*f,m=s*h,g=a*f,p=a*h,v=o*h,_=c*l,M=c*f,y=c*h,w=i.x,S=i.y,E=i.z;return r[0]=(1-(g+v))*w,r[1]=(d+y)*w,r[2]=(m-M)*w,r[3]=0,r[4]=(d-y)*S,r[5]=(1-(u+v))*S,r[6]=(p+_)*S,r[7]=0,r[8]=(m+M)*E,r[9]=(p-_)*E,r[10]=(1-(u+g))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Yr.set(r[0],r[1],r[2]).length(),a=Yr.set(r[4],r[5],r[6]).length(),o=Yr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],qn.copy(this);let l=1/s,f=1/a,h=1/o;return qn.elements[0]*=l,qn.elements[1]*=l,qn.elements[2]*=l,qn.elements[4]*=f,qn.elements[5]*=f,qn.elements[6]*=f,qn.elements[8]*=h,qn.elements[9]*=h,qn.elements[10]*=h,t.setFromRotationMatrix(qn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=Zn,c=!1){let l=this.elements,f=2*s/(t-e),h=2*s/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r),m,g;if(c)m=s/(a-s),g=a*s/(a-s);else if(o===Zn)m=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===qs)m=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Zn,c=!1){let l=this.elements,f=2/(t-e),h=2/(i-r),u=-(t+e)/(t-e),d=-(i+r)/(i-r),m,g;if(c)m=1/(a-s),g=a/(a-s);else if(o===Zn)m=-2/(a-s),g=-(a+s)/(a-s);else if(o===qs)m=-1/(a-s),g=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Yr=new H,qn=new xt,vm=new H(0,0,0),xm=new H(1,1,1),Ji=new H,Xa=new H,wn=new H,Lu=new xt,Uu=new Ci,Kn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],f=r[9],h=r[2],u=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-it(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(it(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Lu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uu.setFromEuler(this),this.setFromQuaternion(Uu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var Js=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ym=0,Fu=new H,Zr=new Ci,bi=new xt,qa=new H,ks=new H,_m=new H,Mm=new Ci,Nu=new H(1,0,0),zu=new H(0,1,0),Ou=new H(0,0,1),Bu={type:"added"},bm={type:"removed"},Jr={type:"childadded",child:null},Sc={type:"childremoved",child:null},It=class n extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new Kn,i=new Ci,r=new H(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xt},normalMatrix:{value:new Ye}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.premultiply(Zr),this}rotateX(e){return this.rotateOnAxis(Nu,e)}rotateY(e){return this.rotateOnAxis(zu,e)}rotateZ(e){return this.rotateOnAxis(Ou,e)}translateOnAxis(e,t){return Fu.copy(e).applyQuaternion(this.quaternion),this.position.add(Fu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nu,e)}translateY(e){return this.translateOnAxis(zu,e)}translateZ(e){return this.translateOnAxis(Ou,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?qa.copy(e):qa.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(ks,qa,this.up):bi.lookAt(qa,ks,this.up),this.quaternion.setFromRotationMatrix(bi),r&&(bi.extractRotation(r.matrixWorld),Zr.setFromRotationMatrix(bi),this.quaternion.premultiply(Zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bu),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bm),Sc.child=e,this.dispatchEvent(Sc),Sc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bu),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,e,_m),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,Mm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),f=a(e.images),h=a(e.shapes),u=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};It.DEFAULT_UP=new H(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=new H,Si=new H,wc=new H,wi=new H,$r=new H,jr=new H,ku=new H,Tc=new H,Ec=new H,Ac=new H,Cc=new Rt,Rc=new Rt,Pc=new Rt,Ki=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Yn.subVectors(e,t),r.cross(Yn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Yn.subVectors(r,t),Si.subVectors(i,t),wc.subVectors(e,t);let a=Yn.dot(Yn),o=Yn.dot(Si),c=Yn.dot(wc),l=Si.dot(Si),f=Si.dot(wc),h=a*l-o*o;if(h===0)return s.set(0,0,0),null;let u=1/h,d=(l*c-o*f)*u,m=(a*f-o*c)*u;return s.set(1-d-m,m,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,wi.x),c.addScaledVector(a,wi.y),c.addScaledVector(o,wi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return Cc.setScalar(0),Rc.setScalar(0),Pc.setScalar(0),Cc.fromBufferAttribute(e,t),Rc.fromBufferAttribute(e,i),Pc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Cc,s.x),a.addScaledVector(Rc,s.y),a.addScaledVector(Pc,s.z),a}static isFrontFacing(e,t,i,r){return Yn.subVectors(i,t),Si.subVectors(e,t),Yn.cross(Si).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Yn.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;$r.subVectors(r,i),jr.subVectors(s,i),Tc.subVectors(e,i);let c=$r.dot(Tc),l=jr.dot(Tc);if(c<=0&&l<=0)return t.copy(i);Ec.subVectors(e,r);let f=$r.dot(Ec),h=jr.dot(Ec);if(f>=0&&h<=f)return t.copy(r);let u=c*h-f*l;if(u<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(i).addScaledVector($r,a);Ac.subVectors(e,s);let d=$r.dot(Ac),m=jr.dot(Ac);if(m>=0&&d<=m)return t.copy(s);let g=d*l-c*m;if(g<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(jr,o);let p=f*m-d*h;if(p<=0&&h-f>=0&&d-m>=0)return ku.subVectors(s,r),o=(h-f)/(h-f+(d-m)),t.copy(r).addScaledVector(ku,o);let v=1/(p+g+u);return a=g*v,o=u*v,t.copy(i).addScaledVector($r,a).addScaledVector(jr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Ya={h:0,s:0,l:0};function Ic(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=lt.workingColorSpace){if(e=fm(e,1),t=it(t,0,1),i=it(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Ic(a,s,e+1/3),this.g=Ic(a,s,e),this.b=Ic(a,s,e-1/3)}return lt.colorSpaceToWorking(this,r),this}setStyle(e,t=En){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=En){let i=Vf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return lt.workingToColorSpace(an.copy(this),e),Math.round(it(an.r*255,0,255))*65536+Math.round(it(an.g*255,0,255))*256+Math.round(it(an.b*255,0,255))}getHexString(e=En){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(an.copy(this),t);let i=an.r,r=an.g,s=an.b,a=Math.max(i,r,s),o=Math.min(i,r,s),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=f<=.5?h/(a+o):h/(2-a-o),a){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=En){lt.workingToColorSpace(an.copy(this),e);let t=an.r,i=an.g,r=an.b;return e!==En?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(Ya);let i=dc($i.h,Ya.h,t),r=dc($i.s,Ya.s,t),s=dc($i.l,Ya.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Ke;Ke.NAMES=Vf;var Sm=0,Ri=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=er(),this.name="",this.type="Material",this.blending=mr,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=co,this.blendDst=ho,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pr,this.stencilZFail=pr,this.stencilZPass=pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==mr&&(i.blending=this.blending),this.side!==$n&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==co&&(i.blendSrc=this.blendSrc),this.blendDst!==ho&&(i.blendDst=this.blendDst),this.blendEquation!==tr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==gr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==pr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==pr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Pi=class extends Ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ft=new H,Za=new qe,wm=0,Qt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=po,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Za.fromBufferAttribute(this,t),Za.applyMatrix3(e),this.setXY(t,Za.x,Za.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=oi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=vt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=oi(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=oi(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=oi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=oi(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),r=vt(r,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==po&&(e.usage=this.usage),e}};var $s=class extends Qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var js=class extends Qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Bt=class extends Qt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Tm=0,zn=new xt,Dc=new It,Kr=new H,Tn=new li,Vs=new li,qt=new H,pt=class n extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ah(e)?js:$s)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ye().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,i){return zn.makeTranslation(e,t,i),this.applyMatrix4(zn),this}scale(e,t,i){return zn.makeScale(e,t,i),this.applyMatrix4(zn),this}lookAt(e){return Dc.lookAt(e),Dc.updateMatrix(),this.applyMatrix4(Dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Bt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Tn.setFromBufferAttribute(s),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Vs.setFromBufferAttribute(o),this.morphTargetsRelative?(qt.addVectors(Tn.min,Vs.min),Tn.expandByPoint(qt),qt.addVectors(Tn.max,Vs.max),Tn.expandByPoint(qt)):(Tn.expandByPoint(Vs.min),Tn.expandByPoint(Vs.max))}Tn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)qt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(qt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)qt.fromBufferAttribute(o,l),c&&(Kr.fromBufferAttribute(e,l),qt.add(Kr)),r=Math.max(r,i.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<i.count;R++)o[R]=new H,c[R]=new H;let l=new H,f=new H,h=new H,u=new qe,d=new qe,m=new qe,g=new H,p=new H;function v(R,x,b){l.fromBufferAttribute(i,R),f.fromBufferAttribute(i,x),h.fromBufferAttribute(i,b),u.fromBufferAttribute(s,R),d.fromBufferAttribute(s,x),m.fromBufferAttribute(s,b),f.sub(l),h.sub(l),d.sub(u),m.sub(u);let C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(g.copy(f).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(C),p.copy(h).multiplyScalar(d.x).addScaledVector(f,-m.x).multiplyScalar(C),o[R].add(g),o[x].add(g),o[b].add(g),c[R].add(p),c[x].add(p),c[b].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,x=_.length;R<x;++R){let b=_[R],C=b.start,F=b.count;for(let D=C,z=C+F;D<z;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let M=new H,y=new H,w=new H,S=new H;function E(R){w.fromBufferAttribute(r,R),S.copy(w);let x=o[R];M.copy(x),M.sub(w.multiplyScalar(w.dot(x))).normalize(),y.crossVectors(S,x);let C=y.dot(c[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,C)}for(let R=0,x=_.length;R<x;++R){let b=_[R],C=b.start,F=b.count;for(let D=C,z=C+F;D<z;D+=3)E(e.getX(D+0)),E(e.getX(D+1)),E(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let r=new H,s=new H,a=new H,o=new H,c=new H,l=new H,f=new H,h=new H;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),g=e.getX(u+1),p=e.getX(u+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,p),f.subVectors(a,s),h.subVectors(r,s),f.cross(h),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,p),o.add(f),c.add(f),l.add(f),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,s),h.subVectors(r,s),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(o,c){let l=o.array,f=o.itemSize,h=o.normalized,u=new l.constructor(c.length*f),d=0,m=0;for(let g=0,p=c.length;g<p;g++){o.isInterleavedBufferAttribute?d=c[g]*o.data.stride+o.offset:d=c[g]*f;for(let v=0;v<f;v++)u[m++]=l[d++]}return new Qt(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let f=0,h=l.length;f<h;f++){let u=l[f],d=e(u,i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];f.push(d.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let f=r[l];this.setAttribute(l,f.clone(t))}let s=e.morphAttributes;for(let l in s){let f=[],h=s[l];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,f=a.length;l<f;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vu=new xt,fr=new Zs,Ja=new jn,Hu=new H,$a=new H,ja=new H,Ka=new H,Lc=new H,Qa=new H,Gu=new H,eo=new H,Dt=class extends It{constructor(e=new pt,t=new Pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Qa.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let f=o[c],h=s[c];f!==0&&(Lc.fromBufferAttribute(h,e),a?Qa.addScaledVector(Lc,f):Qa.addScaledVector(Lc.sub(t),f))}t.add(Qa)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ja.copy(i.boundingSphere),Ja.applyMatrix4(s),fr.copy(e.ray).recast(e.near),!(Ja.containsPoint(fr.origin)===!1&&(fr.intersectSphere(Ja,Hu)===null||fr.origin.distanceToSquared(Hu)>(e.far-e.near)**2))&&(Vu.copy(s).invert(),fr.copy(e.ray).applyMatrix4(Vu),!(i.boundingBox!==null&&fr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fr)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,u=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=u.length;m<g;m++){let p=u[m],v=a[p.materialIndex],_=Math.max(p.start,d.start),M=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,w=M;y<w;y+=3){let S=o.getX(y),E=o.getX(y+1),R=o.getX(y+2);r=to(this,v,e,i,l,f,h,S,E,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let p=m,v=g;p<v;p+=3){let _=o.getX(p),M=o.getX(p+1),y=o.getX(p+2);r=to(this,a,e,i,l,f,h,_,M,y),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,g=u.length;m<g;m++){let p=u[m],v=a[p.materialIndex],_=Math.max(p.start,d.start),M=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,w=M;y<w;y+=3){let S=y,E=y+1,R=y+2;r=to(this,v,e,i,l,f,h,S,E,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let p=m,v=g;p<v;p+=3){let _=p,M=p+1,y=p+2;r=to(this,a,e,i,l,f,h,_,M,y),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function Em(n,e,t,i,r,s,a,o){let c;if(e.side===en?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===$n,o),c===null)return null;eo.copy(o),eo.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(eo);return l<t.near||l>t.far?null:{distance:l,point:eo.clone(),object:n}}function to(n,e,t,i,r,s,a,o,c,l){n.getVertexPosition(o,$a),n.getVertexPosition(c,ja),n.getVertexPosition(l,Ka);let f=Em(n,e,t,i,$a,ja,Ka,Gu);if(f){let h=new H;Ki.getBarycoord(Gu,$a,ja,Ka,h),r&&(f.uv=Ki.getInterpolatedAttribute(r,o,c,l,h,new qe)),s&&(f.uv1=Ki.getInterpolatedAttribute(s,o,c,l,h,new qe)),a&&(f.normal=Ki.getInterpolatedAttribute(a,o,c,l,h,new H),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new H,materialIndex:0};Ki.getNormal($a,ja,Ka,u.normal),f.face=u,f.barycoord=h}return f}var nr=class n extends pt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],f=[],h=[],u=0,d=0;m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,r,a,2),m("x","z","y",1,-1,e,i,-t,r,a,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(h,2));function m(g,p,v,_,M,y,w,S,E,R,x){let b=y/E,C=w/R,F=y/2,D=w/2,z=S/2,V=E+1,L=R+1,O=0,U=0,X=new H;for(let $=0;$<L;$++){let N=$*C-D;for(let ee=0;ee<V;ee++){let ye=ee*b-F;X[g]=ye*_,X[p]=N*M,X[v]=z,l.push(X.x,X.y,X.z),X[g]=0,X[p]=0,X[v]=S>0?1:-1,f.push(X.x,X.y,X.z),h.push(ee/E),h.push(1-$/R),O+=1}}for(let $=0;$<R;$++)for(let N=0;N<E;N++){let ee=u+N+V*$,ye=u+N+V*($+1),je=u+(N+1)+V*($+1),Pe=u+(N+1)+V*$;c.push(ee,ye,Pe),c.push(ye,je,Pe),U+=6}o.addGroup(d,U,x),d+=U,u+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Sr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function on(n){let e={};for(let t=0;t<n.length;t++){let i=Sr(n[t]);for(let r in i)e[r]=i[r]}return e}function Am(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function oh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var Hf={clone:Sr,merge:on},Cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends Ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cm,this.fragmentShader=Rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sr(e.uniforms),this.uniformsGroups=Am(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ks=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ji=new H,Wu=new qe,Xu=new qe,Kt=class extends Ks{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mo*2*Math.atan(Math.tan(fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,Wu,Xu),t.subVectors(Xu,Wu)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fc*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qr=-90,es=1,ls=class extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Kt(Qr,es,e,t);r.layers=this.layers,this.add(r);let s=new Kt(Qr,es,e,t);s.layers=this.layers,this.add(s);let a=new Kt(Qr,es,e,t);a.layers=this.layers,this.add(a);let o=new Kt(Qr,es,e,t);o.layers=this.layers,this.add(o);let c=new Kt(Qr,es,e,t);c.layers=this.layers,this.add(c);let l=new Kt(Qr,es,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===Zn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===qs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,f]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,f),e.setRenderTarget(h,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Qs=class extends zt{constructor(e=[],t=_r,i,r,s,a,o,c,l,f){super(e,t,i,r,s,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cs=class extends kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Qs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nr(5,5,5),s=new bt({name:"CubemapFromEquirect",uniforms:Sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:Fi});s.uniforms.tEquirect.value=t;let a=new Dt(r,s),o=t.minFilter;return t.minFilter===ui&&(t.minFilter=An),new ls(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},Jn=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pm={type:"move"},hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let g of e.hand.values()){let p=t.getJointPose(g,i),v=this._getHandJoint(l,g);p!==null&&(v.matrix.fromArray(p.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=p.radius),v.visible=p!==null}let f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pm)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Jn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var xr=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},yo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=po,this.updateRanges=[],this.version=0,this.uuid=er()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=er()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=er()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new H,ea=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=oi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=vt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=oi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=oi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=oi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=oi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),r=vt(r,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var us=class extends zt{constructor(e=null,t=1,i=1,r,s,a,o,c,l=Nt,f=Nt,h,u){super(null,a,o,c,l,f,r,s,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var On=class extends Qt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ts=new xt,qu=new xt,no=[],Yu=new li,Im=new xt,Hs=new Dt,Gs=new jn,Ii=class extends Dt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new On(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Im)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ts),Yu.copy(e.boundingBox).applyMatrix4(ts),this.boundingBox.union(Yu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ts),Gs.copy(e.boundingSphere).applyMatrix4(ts),this.boundingSphere.union(Gs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(i),e.ray.intersectsSphere(Gs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ts),qu.multiplyMatrices(i,ts),Hs.matrixWorld=qu,Hs.raycast(e,no);for(let a=0,o=no.length;a<o;a++){let c=no[a];c.instanceId=s,c.object=this,t.push(c)}no.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new On(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new us(new Float32Array(r*this.count),r,this.count,Xo,ei));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Uc=new H,Dm=new H,Lm=new Ye,ai=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Uc.subVectors(i,t).cross(Dm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Uc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Lm.getNormalMatrix(e),r=this.coplanarPoint(Uc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},dr=new jn,Um=new qe(.5,.5),io=new H,fs=class{constructor(e=new ai,t=new ai,i=new ai,r=new ai,s=new ai,a=new ai){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Zn,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],f=s[4],h=s[5],u=s[6],d=s[7],m=s[8],g=s[9],p=s[10],v=s[11],_=s[12],M=s[13],y=s[14],w=s[15];if(r[0].setComponents(l-a,d-f,v-m,w-_).normalize(),r[1].setComponents(l+a,d+f,v+m,w+_).normalize(),r[2].setComponents(l+o,d+h,v+g,w+M).normalize(),r[3].setComponents(l-o,d-h,v-g,w-M).normalize(),i)r[4].setComponents(c,u,p,y).normalize(),r[5].setComponents(l-c,d-u,v-p,w-y).normalize();else if(r[4].setComponents(l-c,d-u,v-p,w-y).normalize(),t===Zn)r[5].setComponents(l+c,d+u,v+p,w+y).normalize();else if(t===qs)r[5].setComponents(c,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(e){dr.center.set(0,0,0);let t=Um.distanceTo(e.center);return dr.radius=.7071067811865476+t,dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(io.x=r.normal.x>0?e.max.x:e.min.x,io.y=r.normal.y>0?e.max.y:e.min.y,io.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(io)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var _o=class extends Ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zu=new xt,kc=new Zs,ro=new jn,so=new H,Di=class extends It{constructor(e=new pt,t=new _o){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ro.copy(i.boundingSphere),ro.applyMatrix4(r),ro.radius+=s,e.ray.intersectsSphere(ro)===!1)return;Zu.copy(r).invert(),kc.copy(e.ray).applyMatrix4(Zu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,h=i.attributes.position;if(l!==null){let u=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=u,g=d;m<g;m++){let p=l.getX(m);so.fromBufferAttribute(h,p),Ju(so,p,c,r,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let m=u,g=d;m<g;m++)so.fromBufferAttribute(h,m),Ju(so,m,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ju(n,e,t,i,r,s,a){let o=kc.distanceSqToPoint(n);if(o<t){let c=new H;kc.closestPointToPoint(n,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Bn=class extends zt{constructor(e,t,i,r,s,a,o,c,l){super(e,t,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Li=class extends zt{constructor(e,t,i=kn,r,s,a,o=Nt,c=Nt,l,f=rs,h=1){if(f!==rs&&f!==ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,r,s,a,o,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new os(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ta=class extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var na=class n extends pt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let f=[],h=[],u=[],d=[],m=0,g=[],p=i/2,v=0;_(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(f),this.setAttribute("position",new Bt(h,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(d,2));function _(){let y=new H,w=new H,S=0,E=(t-e)/i;for(let R=0;R<=s;R++){let x=[],b=R/s,C=b*(t-e)+e;for(let F=0;F<=r;F++){let D=F/r,z=D*c+o,V=Math.sin(z),L=Math.cos(z);w.x=C*V,w.y=-b*i+p,w.z=C*L,h.push(w.x,w.y,w.z),y.set(V,E,L).normalize(),u.push(y.x,y.y,y.z),d.push(D,1-b),x.push(m++)}g.push(x)}for(let R=0;R<r;R++)for(let x=0;x<s;x++){let b=g[x][R],C=g[x+1][R],F=g[x+1][R+1],D=g[x][R+1];(e>0||x!==0)&&(f.push(b,C,D),S+=3),(t>0||x!==s-1)&&(f.push(C,F,D),S+=3)}l.addGroup(v,S,0),v+=S}function M(y){let w=m,S=new qe,E=new H,R=0,x=y===!0?e:t,b=y===!0?1:-1;for(let F=1;F<=r;F++)h.push(0,p*b,0),u.push(0,b,0),d.push(.5,.5),m++;let C=m;for(let F=0;F<=r;F++){let z=F/r*c+o,V=Math.cos(z),L=Math.sin(z);E.x=x*L,E.y=p*b,E.z=x*V,h.push(E.x,E.y,E.z),u.push(0,b,0),S.x=V*.5+.5,S.y=L*.5*b+.5,d.push(S.x,S.y),m++}for(let F=0;F<r;F++){let D=w+F,z=C+F;y===!0?f.push(z,z+1,D):f.push(z+1,z,D),R+=3}l.addGroup(v,R,y===!0?1:2),v+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Cn=class n extends pt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,f=c+1,h=e/o,u=t/c,d=[],m=[],g=[],p=[];for(let v=0;v<f;v++){let _=v*u-a;for(let M=0;M<l;M++){let y=M*h-s;m.push(y,-_,0),g.push(0,0,1),p.push(M/o),p.push(1-v/c)}}for(let v=0;v<c;v++)for(let _=0;_<o;_++){let M=_+l*v,y=_+l*(v+1),w=_+1+l*(v+1),S=_+1+l*v;d.push(M,y,S),d.push(y,w,S)}this.setIndex(d),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(g,3)),this.setAttribute("uv",new Bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ia=class n extends pt{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],c=[],l=[],f=[],h=e,u=(t-e)/r,d=new H,m=new qe;for(let g=0;g<=r;g++){for(let p=0;p<=i;p++){let v=s+p/i*a;d.x=h*Math.cos(v),d.y=h*Math.sin(v),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,f.push(m.x,m.y)}h+=u}for(let g=0;g<r;g++){let p=g*(i+1);for(let v=0;v<i;v++){let _=v+p,M=_,y=_+i+1,w=_+i+2,S=_+1;o.push(M,y,S),o.push(y,w,S)}}this.setIndex(o),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ra=class n extends pt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,f=[],h=new H,u=new H,d=[],m=[],g=[],p=[];for(let v=0;v<=i;v++){let _=[],M=v/i,y=0;v===0&&a===0?y=.5/t:v===i&&c===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let S=w/t;h.x=-e*Math.cos(r+S*s)*Math.sin(a+M*o),h.y=e*Math.cos(a+M*o),h.z=e*Math.sin(r+S*s)*Math.sin(a+M*o),m.push(h.x,h.y,h.z),u.copy(h).normalize(),g.push(u.x,u.y,u.z),p.push(S+y,1-M),_.push(l++)}f.push(_)}for(let v=0;v<i;v++)for(let _=0;_<t;_++){let M=f[v][_+1],y=f[v][_],w=f[v+1][_],S=f[v+1][_+1];(v!==0||a>0)&&d.push(M,y,S),(v!==i-1||c<Math.PI)&&d.push(y,w,S)}this.setIndex(d),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(g,3)),this.setAttribute("uv",new Bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ds=class extends Ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ps=class extends Ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Mo=class extends Ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ao(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Fm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var yr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bo=class extends yr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nc,endingEnd:Nc}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case zc:s=e,o=2*t-i;break;case Oc:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case zc:a=e,c=2*i-t;break;case Oc:a=1,c=i+r[1]-r[0];break;default:a=e-1,c=t}let l=(i-t)*.5,f=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-t)/(r-t),g=m*m,p=g*m,v=-u*p+2*u*g-u*m,_=(1+u)*p+(-1.5-2*u)*g+(-.5+u)*m+1,M=(-1-d)*p+(1.5+d)*g+.5*m,y=d*p-d*g;for(let w=0;w!==o;++w)s[w]=v*a[f+w]+_*a[l+w]+M*a[c+w]+y*a[h+w];return s}},So=class extends yr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=(i-t)/(r-t),h=1-f;for(let u=0;u!==o;++u)s[u]=a[l+u]*h+a[c+u]*f;return s}},wo=class extends yr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Rn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ao(t,this.TimeBufferType),this.values=ao(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ao(e.times,Array),values:ao(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new So(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ws:t=this.InterpolantFactoryMethodDiscrete;break;case fo:t=this.InterpolantFactoryMethodLinear;break;case oo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ws;case this.InterpolantFactoryMethodLinear:return fo;case this.InterpolantFactoryMethodSmooth:return oo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&Fm(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===oo,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],f=e[o+1];if(l!==f&&(o!==1||l!==e[0]))if(r)c=!0;else{let h=o*i,u=h-i,d=h+i;for(let m=0;m!==i;++m){let g=t[h+m];if(g!==t[u+m]||g!==t[d+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=fo;var ir=class extends Rn{constructor(e,t,i){super(e,t,i)}};ir.prototype.ValueTypeName="bool";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=Ws;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends Rn{constructor(e,t,i,r){super(e,t,i,r)}};To.prototype.ValueTypeName="color";var Eo=class extends Rn{constructor(e,t,i,r){super(e,t,i,r)}};Eo.prototype.ValueTypeName="number";var Ao=class extends yr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let f=l+o;l!==f;l+=4)Ci.slerpFlat(s,0,a,l-o,a,l,c);return s}},sa=class extends Rn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Ao(this.times,this.values,this.getValueSize(),e)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var rr=class extends Rn{constructor(e,t,i){super(e,t,i)}};rr.prototype.ValueTypeName="string";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=Ws;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends Rn{constructor(e,t,i,r){super(e,t,i,r)}};Co.prototype.ValueTypeName="vector";var lo={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Ro=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,h){return l.push(f,h),this},this.removeHandler=function(f){let h=l.indexOf(f);return h!==-1&&l.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Gf=new Ro,ms=class{constructor(e){this.manager=e!==void 0?e:Gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ms.DEFAULT_MATERIAL_NAME="__DEFAULT";var ns=new WeakMap,Po=class extends ms{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=lo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let h=ns.get(a);h===void 0&&(h=[],ns.set(a,h)),h.push({onLoad:t,onError:r})}return a}let o=ss("img");function c(){f(),t&&t(this);let h=ns.get(this)||[];for(let u=0;u<h.length;u++){let d=h[u];d.onLoad&&d.onLoad(this)}ns.delete(this),s.manager.itemEnd(e)}function l(h){f(),r&&r(h),lo.remove(`image:${e}`);let u=ns.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onError&&m.onError(h)}ns.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),lo.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var aa=class extends ms{constructor(e){super(e)}load(e,t,i,r){let s=new zt,a=new Po(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},oa=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},la=class extends oa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Fc=new xt,$u=new H,ju=new H,Vc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;$u.setFromMatrixPosition(e.matrixWorld),t.position.copy($u),ju.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ju),t.updateMatrixWorld(),Fc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Fc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ui=class extends Ks{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hc=class extends Vc{constructor(){super(new Ui(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ca=class extends oa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Hc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ci=class extends pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Io=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var lh="\\[\\]\\.:\\/",Nm=new RegExp("["+lh+"]","g"),ch="[^"+lh+"]",zm="[^"+lh.replace("\\.","")+"]",Om=/((?:WC+[\/:])*)/.source.replace("WC",ch),Bm=/(WCOD+)?/.source.replace("WCOD",zm),km=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ch),Vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ch),Hm=new RegExp("^"+Om+Bm+km+Vm+"$"),Gm=["material","materials","bones","map"],Gc=class{constructor(e,t,i){let r=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Nm,"")}static parseTrackName(e){let t=Hm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Gm.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Gc;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y_=new Float32Array(1);var ha=class extends yo{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};function hh(n,e,t,i){let r=Wm(i);switch(t){case eh:return n*e;case Xo:return n*e/r.components*r.byteLength;case qo:return n*e/r.components*r.byteLength;case nh:return n*e*2/r.components*r.byteLength;case Yo:return n*e*2/r.components*r.byteLength;case th:return n*e*3/r.components*r.byteLength;case xn:return n*e*4/r.components*r.byteLength;case Zo:return n*e*4/r.components*r.byteLength;case da:case pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ma:case ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $o:case Ko:return Math.max(n,16)*Math.max(e,8)/4;case Jo:case jo:return Math.max(n,8)*Math.max(e,8)/2;case Qo:case el:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case il:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case rl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case sl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case al:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ol:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ll:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case cl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case hl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ul:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case fl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case dl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case pl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ml:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case gl:case vl:case xl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case yl:case _l:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ml:case bl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wm(n){switch(n){case Qn:case $c:return{byteLength:1,components:1};case gs:case jc:case vs:return{byteLength:2,components:1};case Go:case Wo:return{byteLength:2,components:4};case kn:case Ho:case ei:return{byteLength:4,components:1};case Kc:case Qc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function dd(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function qm(n){let e=new WeakMap;function t(o,c){let l=o.array,f=o.usage,h=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,f),o.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){let f=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,f);else{h.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<h.length;d++){let m=h[u],g=h[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++u,h[u]=g)}h.length=u+1;for(let d=0,m=h.length;d<m;d++){let g=h[d];n.bufferSubData(l,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var Ym=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zm=`#ifdef USE_ALPHAHASH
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
#endif`,$m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qm=`#ifdef USE_AOMAP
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
#endif`,e0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t0=`#ifdef USE_BATCHING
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
#endif`,n0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,i0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a0=`#ifdef USE_IRIDESCENCE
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
#endif`,o0=`#ifdef USE_BUMPMAP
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
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,f0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,d0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,p0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,m0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,g0=`#define PI 3.141592653589793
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
} // validated`,v0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,x0=`vec3 transformedNormal = objectNormal;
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
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,b0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S0="gl_FragColor = linearToOutputTexel( gl_FragColor );",w0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,A0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L0=`#ifdef USE_FOG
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
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,F0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N0=`LambertMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O0=`uniform bool receiveShadow;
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
#endif`,B0=`#ifdef USE_ENVMAP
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
#endif`,k0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,W0=`PhysicalMaterial material;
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
#endif`,X0=`struct PhysicalMaterial {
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
}`,q0=`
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
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Z0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ng=`#if defined( USE_POINTS_UV )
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
#endif`,ig=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ag=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`#ifdef USE_MORPHTARGETS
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
#endif`,cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mg=`#ifdef USE_NORMALMAP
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
#endif`,gg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xg=`#ifdef USE_CLEARCOATMAP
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
#endif`,_g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Eg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ig=`float getShadowMask() {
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
}`,Dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lg=`#ifdef USE_SKINNING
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
#endif`,Ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fg=`#ifdef USE_SKINNING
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
#endif`,Ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yg=`uniform sampler2D t2D;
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$g=`varying vec3 vWorldDirection;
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
}`,Kg=`#include <common>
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
}`,Qg=`#if DEPTH_PACKING == 3200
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
}`,e1=`#define DISTANCE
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
}`,t1=`#define DISTANCE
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r1=`uniform float scale;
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
}`,s1=`uniform vec3 diffuse;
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
}`,a1=`#include <common>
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
}`,o1=`uniform vec3 diffuse;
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
}`,l1=`#define LAMBERT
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
}`,c1=`#define LAMBERT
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
}`,h1=`#define MATCAP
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
}`,u1=`#define MATCAP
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
}`,f1=`#define NORMAL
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
}`,d1=`#define NORMAL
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
}`,p1=`#define PHONG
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
}`,m1=`#define PHONG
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
}`,g1=`#define STANDARD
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
}`,v1=`#define STANDARD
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
}`,x1=`#define TOON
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
}`,y1=`#define TOON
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
}`,_1=`uniform float size;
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
}`,M1=`uniform vec3 diffuse;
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
}`,b1=`#include <common>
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
}`,S1=`uniform vec3 color;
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
}`,w1=`uniform float rotation;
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
}`,T1=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Ym,alphahash_pars_fragment:Zm,alphamap_fragment:Jm,alphamap_pars_fragment:$m,alphatest_fragment:jm,alphatest_pars_fragment:Km,aomap_fragment:Qm,aomap_pars_fragment:e0,batching_pars_vertex:t0,batching_vertex:n0,begin_vertex:i0,beginnormal_vertex:r0,bsdfs:s0,iridescence_fragment:a0,bumpmap_pars_fragment:o0,clipping_planes_fragment:l0,clipping_planes_pars_fragment:c0,clipping_planes_pars_vertex:h0,clipping_planes_vertex:u0,color_fragment:f0,color_pars_fragment:d0,color_pars_vertex:p0,color_vertex:m0,common:g0,cube_uv_reflection_fragment:v0,defaultnormal_vertex:x0,displacementmap_pars_vertex:y0,displacementmap_vertex:_0,emissivemap_fragment:M0,emissivemap_pars_fragment:b0,colorspace_fragment:S0,colorspace_pars_fragment:w0,envmap_fragment:T0,envmap_common_pars_fragment:E0,envmap_pars_fragment:A0,envmap_pars_vertex:C0,envmap_physical_pars_fragment:B0,envmap_vertex:R0,fog_vertex:P0,fog_pars_vertex:I0,fog_fragment:D0,fog_pars_fragment:L0,gradientmap_pars_fragment:U0,lightmap_pars_fragment:F0,lights_lambert_fragment:N0,lights_lambert_pars_fragment:z0,lights_pars_begin:O0,lights_toon_fragment:k0,lights_toon_pars_fragment:V0,lights_phong_fragment:H0,lights_phong_pars_fragment:G0,lights_physical_fragment:W0,lights_physical_pars_fragment:X0,lights_fragment_begin:q0,lights_fragment_maps:Y0,lights_fragment_end:Z0,logdepthbuf_fragment:J0,logdepthbuf_pars_fragment:$0,logdepthbuf_pars_vertex:j0,logdepthbuf_vertex:K0,map_fragment:Q0,map_pars_fragment:eg,map_particle_fragment:tg,map_particle_pars_fragment:ng,metalnessmap_fragment:ig,metalnessmap_pars_fragment:rg,morphinstance_vertex:sg,morphcolor_vertex:ag,morphnormal_vertex:og,morphtarget_pars_vertex:lg,morphtarget_vertex:cg,normal_fragment_begin:hg,normal_fragment_maps:ug,normal_pars_fragment:fg,normal_pars_vertex:dg,normal_vertex:pg,normalmap_pars_fragment:mg,clearcoat_normal_fragment_begin:gg,clearcoat_normal_fragment_maps:vg,clearcoat_pars_fragment:xg,iridescence_pars_fragment:yg,opaque_fragment:_g,packing:Mg,premultiplied_alpha_fragment:bg,project_vertex:Sg,dithering_fragment:wg,dithering_pars_fragment:Tg,roughnessmap_fragment:Eg,roughnessmap_pars_fragment:Ag,shadowmap_pars_fragment:Cg,shadowmap_pars_vertex:Rg,shadowmap_vertex:Pg,shadowmask_pars_fragment:Ig,skinbase_vertex:Dg,skinning_pars_vertex:Lg,skinning_vertex:Ug,skinnormal_vertex:Fg,specularmap_fragment:Ng,specularmap_pars_fragment:zg,tonemapping_fragment:Og,tonemapping_pars_fragment:Bg,transmission_fragment:kg,transmission_pars_fragment:Vg,uv_pars_fragment:Hg,uv_pars_vertex:Gg,uv_vertex:Wg,worldpos_vertex:Xg,background_vert:qg,background_frag:Yg,backgroundCube_vert:Zg,backgroundCube_frag:Jg,cube_vert:$g,cube_frag:jg,depth_vert:Kg,depth_frag:Qg,distanceRGBA_vert:e1,distanceRGBA_frag:t1,equirect_vert:n1,equirect_frag:i1,linedashed_vert:r1,linedashed_frag:s1,meshbasic_vert:a1,meshbasic_frag:o1,meshlambert_vert:l1,meshlambert_frag:c1,meshmatcap_vert:h1,meshmatcap_frag:u1,meshnormal_vert:f1,meshnormal_frag:d1,meshphong_vert:p1,meshphong_frag:m1,meshphysical_vert:g1,meshphysical_frag:v1,meshtoon_vert:x1,meshtoon_frag:y1,points_vert:_1,points_frag:M1,shadow_vert:b1,shadow_frag:S1,sprite_vert:w1,sprite_frag:T1},fe={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},fi={basic:{uniforms:on([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:on([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:on([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:on([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:on([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:on([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:on([fe.points,fe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:on([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:on([fe.common,fe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:on([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:on([fe.sprite,fe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:on([fe.common,fe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:on([fe.lights,fe.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};fi.physical={uniforms:on([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var wl={r:0,b:0,g:0},wr=new Kn,E1=new xt;function A1(n,e,t,i,r,s,a){let o=new Ke(0),c=s===!0?0:1,l,f,h=null,u=0,d=null;function m(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function g(M){let y=!1,w=m(M);w===null?v(o,c):w&&w.isColor&&(v(w,1),y=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(M,y){let w=m(y);w&&(w.isCubeTexture||w.mapping===ua)?(f===void 0&&(f=new Dt(new nr(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:Sr(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(S,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),wr.copy(y.backgroundRotation),wr.x*=-1,wr.y*=-1,wr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),f.material.uniforms.envMap.value=w,f.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(E1.makeRotationFromEuler(wr)),f.material.toneMapped=lt.getTransfer(w.colorSpace)!==dt,(h!==w||u!==w.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,h=w,u=w.version,d=n.toneMapping),f.layers.enableAll(),M.unshift(f,f.geometry,f.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Dt(new Cn(2,2),new bt({name:"BackgroundMaterial",uniforms:Sr(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=lt.getTransfer(w.colorSpace)!==dt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||u!==w.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=w,u=w.version,d=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function v(M,y){M.getRGB(wl,oh(n)),i.buffers.color.setClear(wl.r,wl.g,wl.b,y,a)}function _(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),c=y,v(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,v(o,c)},render:g,addToRenderList:p,dispose:_}}function C1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,a=!1;function o(b,C,F,D,z){let V=!1,L=h(D,F,C);s!==L&&(s=L,l(s.object)),V=d(b,D,F,z),V&&m(b,D,F,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,y(b,C,F,D),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function f(b){return n.deleteVertexArray(b)}function h(b,C,F){let D=F.wireframe===!0,z=i[b.id];z===void 0&&(z={},i[b.id]=z);let V=z[C.id];V===void 0&&(V={},z[C.id]=V);let L=V[D];return L===void 0&&(L=u(c()),V[D]=L),L}function u(b){let C=[],F=[],D=[];for(let z=0;z<t;z++)C[z]=0,F[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:F,attributeDivisors:D,object:b,attributes:{},index:null}}function d(b,C,F,D){let z=s.attributes,V=C.attributes,L=0,O=F.getAttributes();for(let U in O)if(O[U].location>=0){let $=z[U],N=V[U];if(N===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(N=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(N=b.instanceColor)),$===void 0||$.attribute!==N||N&&$.data!==N.data)return!0;L++}return s.attributesNum!==L||s.index!==D}function m(b,C,F,D){let z={},V=C.attributes,L=0,O=F.getAttributes();for(let U in O)if(O[U].location>=0){let $=V[U];$===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&($=b.instanceColor));let N={};N.attribute=$,$&&$.data&&(N.data=$.data),z[U]=N,L++}s.attributes=z,s.attributesNum=L,s.index=D}function g(){let b=s.newAttributes;for(let C=0,F=b.length;C<F;C++)b[C]=0}function p(b){v(b,0)}function v(b,C){let F=s.newAttributes,D=s.enabledAttributes,z=s.attributeDivisors;F[b]=1,D[b]===0&&(n.enableVertexAttribArray(b),D[b]=1),z[b]!==C&&(n.vertexAttribDivisor(b,C),z[b]=C)}function _(){let b=s.newAttributes,C=s.enabledAttributes;for(let F=0,D=C.length;F<D;F++)C[F]!==b[F]&&(n.disableVertexAttribArray(F),C[F]=0)}function M(b,C,F,D,z,V,L){L===!0?n.vertexAttribIPointer(b,C,F,z,V):n.vertexAttribPointer(b,C,F,D,z,V)}function y(b,C,F,D){g();let z=D.attributes,V=F.getAttributes(),L=C.defaultAttributeValues;for(let O in V){let U=V[O];if(U.location>=0){let X=z[O];if(X===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(X=b.instanceColor)),X!==void 0){let $=X.normalized,N=X.itemSize,ee=e.get(X);if(ee===void 0)continue;let ye=ee.buffer,je=ee.type,Pe=ee.bytesPerElement,K=je===n.INT||je===n.UNSIGNED_INT||X.gpuType===Ho;if(X.isInterleavedBufferAttribute){let te=X.data,de=te.stride,Fe=X.offset;if(te.isInstancedInterleavedBuffer){for(let Y=0;Y<U.locationSize;Y++)v(U.location+Y,te.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Y=0;Y<U.locationSize;Y++)p(U.location+Y);n.bindBuffer(n.ARRAY_BUFFER,ye);for(let Y=0;Y<U.locationSize;Y++)M(U.location+Y,N/U.locationSize,je,$,de*Pe,(Fe+N/U.locationSize*Y)*Pe,K)}else{if(X.isInstancedBufferAttribute){for(let te=0;te<U.locationSize;te++)v(U.location+te,X.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let te=0;te<U.locationSize;te++)p(U.location+te);n.bindBuffer(n.ARRAY_BUFFER,ye);for(let te=0;te<U.locationSize;te++)M(U.location+te,N/U.locationSize,je,$,N*Pe,N/U.locationSize*te*Pe,K)}}else if(L!==void 0){let $=L[O];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(U.location,$);break;case 3:n.vertexAttrib3fv(U.location,$);break;case 4:n.vertexAttrib4fv(U.location,$);break;default:n.vertexAttrib1fv(U.location,$)}}}}_()}function w(){R();for(let b in i){let C=i[b];for(let F in C){let D=C[F];for(let z in D)f(D[z].object),delete D[z];delete C[F]}delete i[b]}}function S(b){if(i[b.id]===void 0)return;let C=i[b.id];for(let F in C){let D=C[F];for(let z in D)f(D[z].object),delete D[z];delete C[F]}delete i[b.id]}function E(b){for(let C in i){let F=i[C];if(F[b.id]===void 0)continue;let D=F[b.id];for(let z in D)f(D[z].object),delete D[z];delete F[b.id]}}function R(){x(),a=!0,s!==r&&(s=r,l(s.object))}function x(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:x,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:p,disableUnusedAttributes:_}}function R1(n,e,t){let i;function r(l){i=l}function s(l,f){n.drawArrays(i,l,f),t.update(f,i,1)}function a(l,f,h){h!==0&&(n.drawArraysInstanced(i,l,f,h),t.update(f,i,h))}function o(l,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,h);let d=0;for(let m=0;m<h;m++)d+=f[m];t.update(d,i,1)}function c(l,f,h,u){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)a(l[m],f[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,f,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=f[g]*u[g];t.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function P1(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(E){return!(E!==xn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let R=E===vs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Qn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ei&&!R)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:v,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:w,maxSamples:S}}function I1(n){let e=this,t=null,i=0,r=!1,s=!1,a=new ai,o=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||r;return r=u,i=h.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=f(h,u,0)},this.setState=function(h,u,d){let m=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,v=n.get(h);if(!r||m===null||m.length===0||s&&!p)s?f(null):l();else{let _=s?0:i,M=_*4,y=v.clippingState||null;c.value=y,y=f(m,u,M,d);for(let w=0;w!==M;++w)y[w]=t[w];v.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,u,d,m){let g=h!==null?h.length:0,p=null;if(g!==0){if(p=c.value,m!==!0||p===null){let v=d+g*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<v)&&(p=new Float32Array(v));for(let M=0,y=d;M!==g;++M,y+=4)a.copy(h[M]).applyMatrix4(_,o),a.normal.toArray(p,y),p[y+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function D1(n){let e=new WeakMap;function t(a,o){return o===Bo?a.mapping=_r:o===ko&&(a.mapping=Mr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Bo||o===ko)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new cs(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Ms=4,Wf=[.125,.215,.35,.446,.526,.582],Ar=20,uh=new Ui,Xf=new Ke,fh=null,dh=0,ph=0,mh=!1,Er=(1+Math.sqrt(5))/2,_s=1/Er,qf=[new H(-Er,_s,0),new H(Er,_s,0),new H(-_s,0,Er),new H(_s,0,Er),new H(0,Er,-_s),new H(0,Er,_s),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],L1=new H,Al=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=L1}=s;fh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),ph=this._renderer.getActiveMipmapLevel(),mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fh,dh,ph),this._renderer.xr.enabled=mh,e.scissorTest=!1,Tl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_r||e.mapping===Mr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fh=this._renderer.getRenderTarget(),dh=this._renderer.getActiveCubeFace(),ph=this._renderer.getActiveMipmapLevel(),mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:An,minFilter:An,generateMipmaps:!1,type:vs,format:xn,colorSpace:vr,depthBuffer:!1},r=Yf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yf(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=U1(s)),this._blurMaterial=F1(s,e,t)}return r}_compileMaterial(e){let t=new Dt(this._lodPlanes[0],e);this._renderer.compile(t,uh)}_sceneToCubeUV(e,t,i,r,s){let c=new Kt(90,1,t,i),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Xf),h.toneMapping=Ni,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let g=new Pi({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),p=new Dt(new nr,g),v=!1,_=e.background;_?_.isColor&&(g.color.copy(_),e.background=null,v=!0):(g.color.copy(Xf),v=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+f[M],s.y,s.z)):y===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+f[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+f[M]));let w=this._cubeSize;Tl(r,y*w,M>2?w:0,w,w),h.setRenderTarget(r),v&&h.render(p,c),h.render(e,c)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===_r||e.mapping===Mr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zf());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Dt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;Tl(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,uh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=qf[(r-s-1)%qf.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new Dt(this._lodPlanes[r],l),u=l.uniforms,d=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Ar-1),g=s/m,p=isFinite(s)?1+Math.floor(f*g):Ar;p>Ar&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ar}`);let v=[],_=0;for(let E=0;E<Ar;++E){let R=E/g,x=Math.exp(-R*R/2);v.push(x),E===0?_+=x:E<p&&(_+=2*x)}for(let E=0;E<v.length;E++)v[E]=v[E]/_;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=v,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:M}=this;u.dTheta.value=m,u.mipInt.value=M-i;let y=this._sizeLods[r],w=3*y*(r>M-Ms?r-M+Ms:0),S=4*(this._cubeSize-y);Tl(t,w,S,3*y,2*y),c.setRenderTarget(t),c.render(h,uh)}};function U1(n){let e=[],t=[],i=[],r=n,s=n-Ms+1+Wf.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let c=1/o;a>n-Ms?c=Wf[a-n+Ms-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),f=-l,h=1+l,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,m=6,g=3,p=2,v=1,_=new Float32Array(g*m*d),M=new Float32Array(p*m*d),y=new Float32Array(v*m*d);for(let S=0;S<d;S++){let E=S%3*2/3-1,R=S>2?0:-1,x=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];_.set(x,g*m*S),M.set(u,p*m*S);let b=[S,S,S,S,S,S];y.set(b,v*m*S)}let w=new pt;w.setAttribute("position",new Qt(_,g)),w.setAttribute("uv",new Qt(M,p)),w.setAttribute("faceIndex",new Qt(y,v)),e.push(w),r>Ms&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Yf(n,e,t){let i=new kt(n,e,t);return i.texture.mapping=ua,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Tl(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function F1(n,e,t){let i=new Float32Array(Ar),r=new H(0,1,0);return new bt({name:"SphericalGaussianBlur",defines:{n:Ar,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Th(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Zf(){return new bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Th(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Jf(){return new bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Th(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Th(){return`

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
	`}function N1(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===Bo||c===ko,f=c===_r||c===Mr;if(l||f){let h=e.get(o),u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Al(n)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let d=o.image;return l&&d&&d.height>0||f&&d&&r(d)?(t===null&&(t=new Al(n)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let c=0,l=6;for(let f=0;f<l;f++)o[f]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function z1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&as("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function O1(n,e,t,i){let r={},s=new WeakMap;function a(h){let u=h.target;u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete r[u.id];let d=s.get(u);d&&(e.remove(d),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,t.memory.geometries++),u}function c(h){let u=h.attributes;for(let d in u)e.update(u[d],n.ARRAY_BUFFER)}function l(h){let u=[],d=h.index,m=h.attributes.position,g=0;if(d!==null){let _=d.array;g=d.version;for(let M=0,y=_.length;M<y;M+=3){let w=_[M+0],S=_[M+1],E=_[M+2];u.push(w,S,S,E,E,w)}}else if(m!==void 0){let _=m.array;g=m.version;for(let M=0,y=_.length/3-1;M<y;M+=3){let w=M+0,S=M+1,E=M+2;u.push(w,S,S,E,E,w)}}else return;let p=new(ah(u)?js:$s)(u,1);p.version=g;let v=s.get(h);v&&e.remove(v),s.set(h,p)}function f(h){let u=s.get(h);if(u){let d=h.index;d!==null&&u.version<d.version&&l(h)}else l(h);return s.get(h)}return{get:o,update:c,getWireframeAttribute:f}}function B1(n,e,t){let i;function r(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function c(u,d){n.drawElements(i,d,s,u*a),t.update(d,i,1)}function l(u,d,m){m!==0&&(n.drawElementsInstanced(i,d,s,u*a,m),t.update(d,i,m))}function f(u,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,m);let p=0;for(let v=0;v<m;v++)p+=d[v];t.update(p,i,1)}function h(u,d,m,g){if(m===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<u.length;v++)l(u[v]/a,d[v],g[v]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,s,u,0,g,0,m);let v=0;for(let _=0;_<m;_++)v+=d[_]*g[_];t.update(v,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function k1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function V1(n,e,t){let i=new WeakMap,r=new Rt;function s(a,o,c){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==h){let x=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",x)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;d===!0&&(M=1),m===!0&&(M=2),g===!0&&(M=3);let y=o.attributes.position.count*M,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*w*4*h),E=new Ys(S,y,w,h);E.type=ei,E.needsUpdate=!0;let R=M*4;for(let b=0;b<h;b++){let C=p[b],F=v[b],D=_[b],z=y*w*4*b;for(let V=0;V<C.count;V++){let L=V*R;d===!0&&(r.fromBufferAttribute(C,V),S[z+L+0]=r.x,S[z+L+1]=r.y,S[z+L+2]=r.z,S[z+L+3]=0),m===!0&&(r.fromBufferAttribute(F,V),S[z+L+4]=r.x,S[z+L+5]=r.y,S[z+L+6]=r.z,S[z+L+7]=0),g===!0&&(r.fromBufferAttribute(D,V),S[z+L+8]=r.x,S[z+L+9]=r.y,S[z+L+10]=r.z,S[z+L+11]=D.itemSize===4?r.w:1)}}u={count:h,texture:E,size:new qe(y,w)},i.set(o,u),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function H1(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==l&&(u.update(),r.set(u,l))}return h}function a(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}var pd=new zt,$f=new Li(1,1),md=new Ys,gd=new xo,vd=new Qs,jf=[],Kf=[],Qf=new Float32Array(16),ed=new Float32Array(9),td=new Float32Array(4);function Ss(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=jf[r];if(s===void 0&&(s=new Float32Array(r),jf[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Vt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ht(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Rl(n,e){let t=Kf[e];t===void 0&&(t=new Int32Array(e),Kf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function G1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function W1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2fv(this.addr,e),Ht(t,e)}}function X1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;n.uniform3fv(this.addr,e),Ht(t,e)}}function q1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4fv(this.addr,e),Ht(t,e)}}function Y1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,i))return;td.set(i),n.uniformMatrix2fv(this.addr,!1,td),Ht(t,i)}}function Z1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,i))return;ed.set(i),n.uniformMatrix3fv(this.addr,!1,ed),Ht(t,i)}}function J1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,i))return;Qf.set(i),n.uniformMatrix4fv(this.addr,!1,Qf),Ht(t,i)}}function $1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function j1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2iv(this.addr,e),Ht(t,e)}}function K1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3iv(this.addr,e),Ht(t,e)}}function Q1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4iv(this.addr,e),Ht(t,e)}}function ev(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function tv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;n.uniform2uiv(this.addr,e),Ht(t,e)}}function nv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;n.uniform3uiv(this.addr,e),Ht(t,e)}}function iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;n.uniform4uiv(this.addr,e),Ht(t,e)}}function rv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?($f.compareFunction=rh,s=$f):s=pd,t.setTexture2D(e||s,r)}function sv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||gd,r)}function av(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||vd,r)}function ov(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||md,r)}function lv(n){switch(n){case 5126:return G1;case 35664:return W1;case 35665:return X1;case 35666:return q1;case 35674:return Y1;case 35675:return Z1;case 35676:return J1;case 5124:case 35670:return $1;case 35667:case 35671:return j1;case 35668:case 35672:return K1;case 35669:case 35673:return Q1;case 5125:return ev;case 36294:return tv;case 36295:return nv;case 36296:return iv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return sv;case 35680:case 36300:case 36308:case 36293:return av;case 36289:case 36303:case 36311:case 36292:return ov}}function cv(n,e){n.uniform1fv(this.addr,e)}function hv(n,e){let t=Ss(e,this.size,2);n.uniform2fv(this.addr,t)}function uv(n,e){let t=Ss(e,this.size,3);n.uniform3fv(this.addr,t)}function fv(n,e){let t=Ss(e,this.size,4);n.uniform4fv(this.addr,t)}function dv(n,e){let t=Ss(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function pv(n,e){let t=Ss(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function mv(n,e){let t=Ss(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function gv(n,e){n.uniform1iv(this.addr,e)}function vv(n,e){n.uniform2iv(this.addr,e)}function xv(n,e){n.uniform3iv(this.addr,e)}function yv(n,e){n.uniform4iv(this.addr,e)}function _v(n,e){n.uniform1uiv(this.addr,e)}function Mv(n,e){n.uniform2uiv(this.addr,e)}function bv(n,e){n.uniform3uiv(this.addr,e)}function Sv(n,e){n.uniform4uiv(this.addr,e)}function wv(n,e,t){let i=this.cache,r=e.length,s=Rl(t,r);Vt(i,s)||(n.uniform1iv(this.addr,s),Ht(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||pd,s[a])}function Tv(n,e,t){let i=this.cache,r=e.length,s=Rl(t,r);Vt(i,s)||(n.uniform1iv(this.addr,s),Ht(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||gd,s[a])}function Ev(n,e,t){let i=this.cache,r=e.length,s=Rl(t,r);Vt(i,s)||(n.uniform1iv(this.addr,s),Ht(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||vd,s[a])}function Av(n,e,t){let i=this.cache,r=e.length,s=Rl(t,r);Vt(i,s)||(n.uniform1iv(this.addr,s),Ht(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||md,s[a])}function Cv(n){switch(n){case 5126:return cv;case 35664:return hv;case 35665:return uv;case 35666:return fv;case 35674:return dv;case 35675:return pv;case 35676:return mv;case 5124:case 35670:return gv;case 35667:case 35671:return vv;case 35668:case 35672:return xv;case 35669:case 35673:return yv;case 5125:return _v;case 36294:return Mv;case 36295:return bv;case 36296:return Sv;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return Ev;case 36289:case 36303:case 36311:case 36292:return Av}}var vh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=lv(t.type)}},xh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cv(t.type)}},yh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},gh=/(\w+)(\])?(\[|\.)?/g;function nd(n,e){n.seq.push(e),n.map[e.id]=e}function Rv(n,e,t){let i=n.name,r=i.length;for(gh.lastIndex=0;;){let s=gh.exec(i),a=gh.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){nd(t,l===void 0?new vh(o,n,e):new xh(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new yh(o),nd(t,h)),t=h}}}var bs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);Rv(s,a,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function id(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Pv=37297,Iv=0;function Dv(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var rd=new Ye;function Lv(n){lt._getMatrix(rd,lt.workingColorSpace,n);let e=`mat3( ${rd.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case Xs:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function sd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Dv(n.getShaderSource(e),o)}else return s}function Uv(n,e){let t=Lv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Fv(n,e){let t;switch(e){case bf:t="Linear";break;case Sf:t="Reinhard";break;case wf:t="Cineon";break;case Tf:t="ACESFilmic";break;case Af:t="AgX";break;case Cf:t="Neutral";break;case Ef:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var El=new H;function Nv(){lt.getLuminanceCoefficients(El);let n=El.x.toFixed(4),e=El.y.toFixed(4),t=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(va).join(`
`)}function Ov(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Bv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function va(n){return n!==""}function ad(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function od(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var kv=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(n){return n.replace(kv,Hv)}var Vv=new Map;function Hv(n,e){let t=Je[e];if(t===void 0){let i=Vv.get(e);if(i!==void 0)t=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return _h(t)}var Gv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ld(n){return n.replace(Gv,Wv)}function Wv(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function cd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Xv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Xc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ef?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===hi&&(e="SHADOWMAP_TYPE_VSM"),e}function qv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case _r:case Mr:e="ENVMAP_TYPE_CUBE";break;case ua:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Yv(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Mr&&(e="ENVMAP_MODE_REFRACTION"),e}function Zv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Zc:e="ENVMAP_BLENDING_MULTIPLY";break;case _f:e="ENVMAP_BLENDING_MIX";break;case Mf:e="ENVMAP_BLENDING_ADD";break}return e}function Jv(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function $v(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Xv(t),l=qv(t),f=Yv(t),h=Zv(t),u=Jv(t),d=zv(t),m=Ov(s),g=r.createProgram(),p,v,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(va).join(`
`),p.length>0&&(p+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(va).join(`
`),v.length>0&&(v+=`
`)):(p=[cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),v=[cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?Je.tonemapping_pars_fragment:"",t.toneMapping!==Ni?Fv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Uv("linearToOutputTexel",t.outputColorSpace),Nv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(va).join(`
`)),a=_h(a),a=ad(a,t),a=od(a,t),o=_h(o),o=ad(o,t),o=od(o,t),a=ld(a),o=ld(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["#define varying in",t.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let M=_+p+a,y=_+v+o,w=id(r,r.VERTEX_SHADER,M),S=id(r,r.FRAGMENT_SHADER,y);r.attachShader(g,w),r.attachShader(g,S),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function E(C){if(n.debug.checkShaderErrors){let F=r.getProgramInfoLog(g)||"",D=r.getShaderInfoLog(w)||"",z=r.getShaderInfoLog(S)||"",V=F.trim(),L=D.trim(),O=z.trim(),U=!0,X=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,w,S);else{let $=sd(r,w,"vertex"),N=sd(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+$+`
`+N)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(L===""||O==="")&&(X=!1);X&&(C.diagnostics={runnable:U,programLog:V,vertexShader:{log:L,prefix:p},fragmentShader:{log:O,prefix:v}})}r.deleteShader(w),r.deleteShader(S),R=new bs(r,g),x=Bv(r,g)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let x;this.getAttributes=function(){return x===void 0&&E(this),x};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(g,Pv)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Iv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=S,this}var jv=0,Mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new bh(e),t.set(e,i)),i}},bh=class{constructor(e){this.id=jv++,this.code=e,this.usedTimes=0}};function Kv(n,e,t,i,r,s,a){let o=new Js,c=new Mh,l=new Set,f=[],h=r.logarithmicDepthBuffer,u=r.vertexTextures,d=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,C,F,D){let z=F.fog,V=D.geometry,L=x.isMeshStandardMaterial?F.environment:null,O=(x.isMeshStandardMaterial?t:e).get(x.envMap||L),U=O&&O.mapping===ua?O.image.height:null,X=m[x.type];x.precision!==null&&(d=r.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let $=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,N=$!==void 0?$.length:0,ee=0;V.morphAttributes.position!==void 0&&(ee=1),V.morphAttributes.normal!==void 0&&(ee=2),V.morphAttributes.color!==void 0&&(ee=3);let ye,je,Pe,K;if(X){let ft=fi[X];ye=ft.vertexShader,je=ft.fragmentShader}else ye=x.vertexShader,je=x.fragmentShader,c.update(x),Pe=c.getVertexShaderID(x),K=c.getFragmentShaderID(x);let te=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),Fe=D.isInstancedMesh===!0,Y=D.isBatchedMesh===!0,he=!!x.map,et=!!x.matcap,P=!!O,Ge=!!x.aoMap,be=!!x.lightMap,me=!!x.bumpMap,ge=!!x.normalMap,st=!!x.displacementMap,we=!!x.emissiveMap,We=!!x.metalnessMap,Ut=!!x.roughnessMap,St=x.anisotropy>0,I=x.clearcoat>0,T=x.dispersion>0,q=x.iridescence>0,Q=x.sheen>0,ie=x.transmission>0,j=St&&!!x.anisotropyMap,Le=I&&!!x.clearcoatMap,ce=I&&!!x.clearcoatNormalMap,Re=I&&!!x.clearcoatRoughnessMap,Ie=q&&!!x.iridescenceMap,ae=q&&!!x.iridescenceThicknessMap,xe=Q&&!!x.sheenColorMap,Be=Q&&!!x.sheenRoughnessMap,De=!!x.specularMap,pe=!!x.specularColorMap,Ze=!!x.specularIntensityMap,k=ie&&!!x.transmissionMap,oe=ie&&!!x.thicknessMap,ue=!!x.gradientMap,Se=!!x.alphaMap,re=x.alphaTest>0,ne=!!x.alphaHash,Ce=!!x.extensions,Xe=Ni;x.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Xe=n.toneMapping);let Mt={shaderID:X,shaderType:x.type,shaderName:x.name,vertexShader:ye,fragmentShader:je,defines:x.defines,customVertexShaderID:Pe,customFragmentShaderID:K,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:Y,batchingColor:Y&&D._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&D.instanceColor!==null,instancingMorph:Fe&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:vr,alphaToCoverage:!!x.alphaToCoverage,map:he,matcap:et,envMap:P,envMapMode:P&&O.mapping,envMapCubeUVHeight:U,aoMap:Ge,lightMap:be,bumpMap:me,normalMap:ge,displacementMap:u&&st,emissiveMap:we,normalMapObjectSpace:ge&&x.normalMapType===If,normalMapTangentSpace:ge&&x.normalMapType===ih,metalnessMap:We,roughnessMap:Ut,anisotropy:St,anisotropyMap:j,clearcoat:I,clearcoatMap:Le,clearcoatNormalMap:ce,clearcoatRoughnessMap:Re,dispersion:T,iridescence:q,iridescenceMap:Ie,iridescenceThicknessMap:ae,sheen:Q,sheenColorMap:xe,sheenRoughnessMap:Be,specularMap:De,specularColorMap:pe,specularIntensityMap:Ze,transmission:ie,transmissionMap:k,thicknessMap:oe,gradientMap:ue,opaque:x.transparent===!1&&x.blending===mr&&x.alphaToCoverage===!1,alphaMap:Se,alphaTest:re,alphaHash:ne,combine:x.combine,mapUv:he&&g(x.map.channel),aoMapUv:Ge&&g(x.aoMap.channel),lightMapUv:be&&g(x.lightMap.channel),bumpMapUv:me&&g(x.bumpMap.channel),normalMapUv:ge&&g(x.normalMap.channel),displacementMapUv:st&&g(x.displacementMap.channel),emissiveMapUv:we&&g(x.emissiveMap.channel),metalnessMapUv:We&&g(x.metalnessMap.channel),roughnessMapUv:Ut&&g(x.roughnessMap.channel),anisotropyMapUv:j&&g(x.anisotropyMap.channel),clearcoatMapUv:Le&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:ce&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Be&&g(x.sheenRoughnessMap.channel),specularMapUv:De&&g(x.specularMap.channel),specularColorMapUv:pe&&g(x.specularColorMap.channel),specularIntensityMapUv:Ze&&g(x.specularIntensityMap.channel),transmissionMapUv:k&&g(x.transmissionMap.channel),thicknessMapUv:oe&&g(x.thicknessMap.channel),alphaMapUv:Se&&g(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ge||St),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(he||Se),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:de,skinning:D.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:ee,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xe,decodeVideoTexture:he&&x.map.isVideoTexture===!0&&lt.getTransfer(x.map.colorSpace)===dt,decodeVideoTextureEmissive:we&&x.emissiveMap.isVideoTexture===!0&&lt.getTransfer(x.emissiveMap.colorSpace)===dt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Lt,flipSided:x.side===en,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ce&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&x.extensions.multiDraw===!0||Y)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Mt.vertexUv1s=l.has(1),Mt.vertexUv2s=l.has(2),Mt.vertexUv3s=l.has(3),l.clear(),Mt}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)b.push(C),b.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(_(b,x),M(b,x),b.push(n.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function _(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapCubeUVHeight),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.morphAttributeCount),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function M(x,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),x.push(o.mask)}function y(x){let b=m[x.type],C;if(b){let F=fi[b];C=Hf.clone(F.uniforms)}else C=x.uniforms;return C}function w(x,b){let C;for(let F=0,D=f.length;F<D;F++){let z=f[F];if(z.cacheKey===b){C=z,++C.usedTimes;break}}return C===void 0&&(C=new $v(n,b,x,s),f.push(C)),C}function S(x){if(--x.usedTimes===0){let b=f.indexOf(x);f[b]=f[f.length-1],f.pop(),x.destroy()}}function E(x){c.remove(x)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:w,releaseProgram:S,releaseShaderCache:E,programs:f,dispose:R}}function Qv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function ex(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function hd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ud(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h,u,d,m,g,p){let v=n[e];return v===void 0?(v={id:h.id,object:h,geometry:u,material:d,groupOrder:m,renderOrder:h.renderOrder,z:g,group:p},n[e]=v):(v.id=h.id,v.object=h,v.geometry=u,v.material=d,v.groupOrder=m,v.renderOrder=h.renderOrder,v.z=g,v.group=p),e++,v}function o(h,u,d,m,g,p){let v=a(h,u,d,m,g,p);d.transmission>0?i.push(v):d.transparent===!0?r.push(v):t.push(v)}function c(h,u,d,m,g,p){let v=a(h,u,d,m,g,p);d.transmission>0?i.unshift(v):d.transparent===!0?r.unshift(v):t.unshift(v)}function l(h,u){t.length>1&&t.sort(h||ex),i.length>1&&i.sort(u||hd),r.length>1&&r.sort(u||hd)}function f(){for(let h=e,u=n.length;h<u;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:f,sort:l}}function tx(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new ud,n.set(i,[a])):r>=s.length?(a=new ud,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function nx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Ke};break;case"SpotLight":t={position:new H,direction:new H,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function ix(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var rx=0;function sx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ax(n){let e=new nx,t=ix(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new H);let r=new H,s=new xt,a=new xt;function o(l){let f=0,h=0,u=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let d=0,m=0,g=0,p=0,v=0,_=0,M=0,y=0,w=0,S=0,E=0;l.sort(sx);for(let x=0,b=l.length;x<b;x++){let C=l[x],F=C.color,D=C.intensity,z=C.distance,V=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)f+=F.r*D,h+=F.g*D,u+=F.b*D;else if(C.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(C.sh.coefficients[L],D);E++}else if(C.isDirectionalLight){let L=e.get(C);if(L.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let O=C.shadow,U=t.get(C);U.shadowIntensity=O.intensity,U.shadowBias=O.bias,U.shadowNormalBias=O.normalBias,U.shadowRadius=O.radius,U.shadowMapSize=O.mapSize,i.directionalShadow[d]=U,i.directionalShadowMap[d]=V,i.directionalShadowMatrix[d]=C.shadow.matrix,_++}i.directional[d]=L,d++}else if(C.isSpotLight){let L=e.get(C);L.position.setFromMatrixPosition(C.matrixWorld),L.color.copy(F).multiplyScalar(D),L.distance=z,L.coneCos=Math.cos(C.angle),L.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),L.decay=C.decay,i.spot[g]=L;let O=C.shadow;if(C.map&&(i.spotLightMap[w]=C.map,w++,O.updateMatrices(C),C.castShadow&&S++),i.spotLightMatrix[g]=O.matrix,C.castShadow){let U=t.get(C);U.shadowIntensity=O.intensity,U.shadowBias=O.bias,U.shadowNormalBias=O.normalBias,U.shadowRadius=O.radius,U.shadowMapSize=O.mapSize,i.spotShadow[g]=U,i.spotShadowMap[g]=V,y++}g++}else if(C.isRectAreaLight){let L=e.get(C);L.color.copy(F).multiplyScalar(D),L.halfWidth.set(C.width*.5,0,0),L.halfHeight.set(0,C.height*.5,0),i.rectArea[p]=L,p++}else if(C.isPointLight){let L=e.get(C);if(L.color.copy(C.color).multiplyScalar(C.intensity),L.distance=C.distance,L.decay=C.decay,C.castShadow){let O=C.shadow,U=t.get(C);U.shadowIntensity=O.intensity,U.shadowBias=O.bias,U.shadowNormalBias=O.normalBias,U.shadowRadius=O.radius,U.shadowMapSize=O.mapSize,U.shadowCameraNear=O.camera.near,U.shadowCameraFar=O.camera.far,i.pointShadow[m]=U,i.pointShadowMap[m]=V,i.pointShadowMatrix[m]=C.shadow.matrix,M++}i.point[m]=L,m++}else if(C.isHemisphereLight){let L=e.get(C);L.skyColor.copy(C.color).multiplyScalar(D),L.groundColor.copy(C.groundColor).multiplyScalar(D),i.hemi[v]=L,v++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;let R=i.hash;(R.directionalLength!==d||R.pointLength!==m||R.spotLength!==g||R.rectAreaLength!==p||R.hemiLength!==v||R.numDirectionalShadows!==_||R.numPointShadows!==M||R.numSpotShadows!==y||R.numSpotMaps!==w||R.numLightProbes!==E)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=p,i.point.length=m,i.hemi.length=v,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+w-S,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=E,R.directionalLength=d,R.pointLength=m,R.spotLength=g,R.rectAreaLength=p,R.hemiLength=v,R.numDirectionalShadows=_,R.numPointShadows=M,R.numSpotShadows=y,R.numSpotMaps=w,R.numLightProbes=E,i.version=rx++)}function c(l,f){let h=0,u=0,d=0,m=0,g=0,p=f.matrixWorldInverse;for(let v=0,_=l.length;v<_;v++){let M=l[v];if(M.isDirectionalLight){let y=i.directional[h];y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(p),h++}else if(M.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(p),d++}else if(M.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(p),a.identity(),s.copy(M.matrixWorld),s.premultiply(p),a.extractRotation(s),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){let y=i.point[u];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(p),u++}else if(M.isHemisphereLight){let y=i.hemi[g];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:i}}function fd(n){let e=new ax(n),t=[],i=[];function r(f){l.camera=f,t.length=0,i.length=0}function s(f){t.push(f)}function a(f){i.push(f)}function o(){e.setup(t)}function c(f){e.setupView(t,f)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function ox(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new fd(n),e.set(r,[o])):s>=a.length?(o=new fd(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cx=`uniform sampler2D shadow_pass;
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
}`;function hx(n,e,t){let i=new fs,r=new qe,s=new qe,a=new Rt,o=new ps({depthPacking:Pf}),c=new Mo,l={},f=t.maxTextureSize,h={[$n]:en,[en]:$n,[Lt]:Lt},u=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:lx,fragmentShader:cx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new pt;m.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Dt(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xc;let v=this.type;this.render=function(S,E,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let x=n.getRenderTarget(),b=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Fi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=v!==hi&&this.type===hi,z=v===hi&&this.type!==hi;for(let V=0,L=S.length;V<L;V++){let O=S[V],U=O.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let X=U.getFrameExtents();if(r.multiply(X),s.copy(U.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/X.x),r.x=s.x*X.x,U.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/X.y),r.y=s.y*X.y,U.mapSize.y=s.y)),U.map===null||D===!0||z===!0){let N=this.type!==hi?{minFilter:Nt,magFilter:Nt}:{};U.map!==null&&U.map.dispose(),U.map=new kt(r.x,r.y,N),U.map.texture.name=O.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();let $=U.getViewportCount();for(let N=0;N<$;N++){let ee=U.getViewport(N);a.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),F.viewport(a),U.updateMatrices(O,N),i=U.getFrustum(),y(E,R,U.camera,O,this.type)}U.isPointLightShadow!==!0&&this.type===hi&&_(U,R),U.needsUpdate=!1}v=this.type,p.needsUpdate=!1,n.setRenderTarget(x,b,C)};function _(S,E){let R=e.update(g);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new kt(r.x,r.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(E,null,R,u,g,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(E,null,R,d,g,null)}function M(S,E,R,x){let b=null,C=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)b=C;else if(b=R.isPointLight===!0?c:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let F=b.uuid,D=E.uuid,z=l[F];z===void 0&&(z={},l[F]=z);let V=z[D];V===void 0&&(V=b.clone(),z[D]=V,E.addEventListener("dispose",w)),b=V}if(b.visible=E.visible,b.wireframe=E.wireframe,x===hi?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:h[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let F=n.properties.get(b);F.light=R}return b}function y(S,E,R,x,b){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===hi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let D=e.update(S),z=S.material;if(Array.isArray(z)){let V=D.groups;for(let L=0,O=V.length;L<O;L++){let U=V[L],X=z[U.materialIndex];if(X&&X.visible){let $=M(S,X,x,b);S.onBeforeShadow(n,S,E,R,D,$,U),n.renderBufferDirect(R,null,D,$,S,U),S.onAfterShadow(n,S,E,R,D,$,U)}}}else if(z.visible){let V=M(S,z,x,b);S.onBeforeShadow(n,S,E,R,D,V,null),n.renderBufferDirect(R,null,D,V,S,null),S.onAfterShadow(n,S,E,R,D,V,null)}}let F=S.children;for(let D=0,z=F.length;D<z;D++)y(F[D],E,R,x,b)}function w(S){S.target.removeEventListener("dispose",w);for(let R in l){let x=l[R],b=S.target.uuid;b in x&&(x[b].dispose(),delete x[b])}}}var ux={[Do]:Lo,[Uo]:zo,[Fo]:Oo,[gr]:No,[Lo]:Do,[zo]:Uo,[Oo]:Fo,[No]:gr};function fx(n,e){function t(){let k=!1,oe=new Rt,ue=null,Se=new Rt(0,0,0,0);return{setMask:function(re){ue!==re&&!k&&(n.colorMask(re,re,re,re),ue=re)},setLocked:function(re){k=re},setClear:function(re,ne,Ce,Xe,Mt){Mt===!0&&(re*=Xe,ne*=Xe,Ce*=Xe),oe.set(re,ne,Ce,Xe),Se.equals(oe)===!1&&(n.clearColor(re,ne,Ce,Xe),Se.copy(oe))},reset:function(){k=!1,ue=null,Se.set(-1,0,0,0)}}}function i(){let k=!1,oe=!1,ue=null,Se=null,re=null;return{setReversed:function(ne){if(oe!==ne){let Ce=e.get("EXT_clip_control");ne?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),oe=ne;let Xe=re;re=null,this.setClear(Xe)}},getReversed:function(){return oe},setTest:function(ne){ne?te(n.DEPTH_TEST):de(n.DEPTH_TEST)},setMask:function(ne){ue!==ne&&!k&&(n.depthMask(ne),ue=ne)},setFunc:function(ne){if(oe&&(ne=ux[ne]),Se!==ne){switch(ne){case Do:n.depthFunc(n.NEVER);break;case Lo:n.depthFunc(n.ALWAYS);break;case Uo:n.depthFunc(n.LESS);break;case gr:n.depthFunc(n.LEQUAL);break;case Fo:n.depthFunc(n.EQUAL);break;case No:n.depthFunc(n.GEQUAL);break;case zo:n.depthFunc(n.GREATER);break;case Oo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Se=ne}},setLocked:function(ne){k=ne},setClear:function(ne){re!==ne&&(oe&&(ne=1-ne),n.clearDepth(ne),re=ne)},reset:function(){k=!1,ue=null,Se=null,re=null,oe=!1}}}function r(){let k=!1,oe=null,ue=null,Se=null,re=null,ne=null,Ce=null,Xe=null,Mt=null;return{setTest:function(ft){k||(ft?te(n.STENCIL_TEST):de(n.STENCIL_TEST))},setMask:function(ft){oe!==ft&&!k&&(n.stencilMask(ft),oe=ft)},setFunc:function(ft,yi,si){(ue!==ft||Se!==yi||re!==si)&&(n.stencilFunc(ft,yi,si),ue=ft,Se=yi,re=si)},setOp:function(ft,yi,si){(ne!==ft||Ce!==yi||Xe!==si)&&(n.stencilOp(ft,yi,si),ne=ft,Ce=yi,Xe=si)},setLocked:function(ft){k=ft},setClear:function(ft){Mt!==ft&&(n.clearStencil(ft),Mt=ft)},reset:function(){k=!1,oe=null,ue=null,Se=null,re=null,ne=null,Ce=null,Xe=null,Mt=null}}}let s=new t,a=new i,o=new r,c=new WeakMap,l=new WeakMap,f={},h={},u=new WeakMap,d=[],m=null,g=!1,p=null,v=null,_=null,M=null,y=null,w=null,S=null,E=new Ke(0,0,0),R=0,x=!1,b=null,C=null,F=null,D=null,z=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,O=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(U)[1]),L=O>=1):U.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),L=O>=2);let X=null,$={},N=n.getParameter(n.SCISSOR_BOX),ee=n.getParameter(n.VIEWPORT),ye=new Rt().fromArray(N),je=new Rt().fromArray(ee);function Pe(k,oe,ue,Se){let re=new Uint8Array(4),ne=n.createTexture();n.bindTexture(k,ne),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ce=0;Ce<ue;Ce++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(oe,0,n.RGBA,1,1,Se,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(oe+Ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return ne}let K={};K[n.TEXTURE_2D]=Pe(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=Pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=Pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=Pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(n.DEPTH_TEST),a.setFunc(gr),me(!1),ge(Wc),te(n.CULL_FACE),Ge(Fi);function te(k){f[k]!==!0&&(n.enable(k),f[k]=!0)}function de(k){f[k]!==!1&&(n.disable(k),f[k]=!1)}function Fe(k,oe){return h[k]!==oe?(n.bindFramebuffer(k,oe),h[k]=oe,k===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=oe),k===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=oe),!0):!1}function Y(k,oe){let ue=d,Se=!1;if(k){ue=u.get(oe),ue===void 0&&(ue=[],u.set(oe,ue));let re=k.textures;if(ue.length!==re.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let ne=0,Ce=re.length;ne<Ce;ne++)ue[ne]=n.COLOR_ATTACHMENT0+ne;ue.length=re.length,Se=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,Se=!0);Se&&n.drawBuffers(ue)}function he(k){return m!==k?(n.useProgram(k),m=k,!0):!1}let et={[tr]:n.FUNC_ADD,[nf]:n.FUNC_SUBTRACT,[rf]:n.FUNC_REVERSE_SUBTRACT};et[sf]=n.MIN,et[af]=n.MAX;let P={[of]:n.ZERO,[lf]:n.ONE,[cf]:n.SRC_COLOR,[co]:n.SRC_ALPHA,[mf]:n.SRC_ALPHA_SATURATE,[df]:n.DST_COLOR,[uf]:n.DST_ALPHA,[hf]:n.ONE_MINUS_SRC_COLOR,[ho]:n.ONE_MINUS_SRC_ALPHA,[pf]:n.ONE_MINUS_DST_COLOR,[ff]:n.ONE_MINUS_DST_ALPHA,[gf]:n.CONSTANT_COLOR,[vf]:n.ONE_MINUS_CONSTANT_COLOR,[xf]:n.CONSTANT_ALPHA,[yf]:n.ONE_MINUS_CONSTANT_ALPHA};function Ge(k,oe,ue,Se,re,ne,Ce,Xe,Mt,ft){if(k===Fi){g===!0&&(de(n.BLEND),g=!1);return}if(g===!1&&(te(n.BLEND),g=!0),k!==tf){if(k!==p||ft!==x){if((v!==tr||y!==tr)&&(n.blendEquation(n.FUNC_ADD),v=tr,y=tr),ft)switch(k){case mr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pn:n.blendFunc(n.ONE,n.ONE);break;case qc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case mr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}_=null,M=null,w=null,S=null,E.set(0,0,0),R=0,p=k,x=ft}return}re=re||oe,ne=ne||ue,Ce=Ce||Se,(oe!==v||re!==y)&&(n.blendEquationSeparate(et[oe],et[re]),v=oe,y=re),(ue!==_||Se!==M||ne!==w||Ce!==S)&&(n.blendFuncSeparate(P[ue],P[Se],P[ne],P[Ce]),_=ue,M=Se,w=ne,S=Ce),(Xe.equals(E)===!1||Mt!==R)&&(n.blendColor(Xe.r,Xe.g,Xe.b,Mt),E.copy(Xe),R=Mt),p=k,x=!1}function be(k,oe){k.side===Lt?de(n.CULL_FACE):te(n.CULL_FACE);let ue=k.side===en;oe&&(ue=!ue),me(ue),k.blending===mr&&k.transparent===!1?Ge(Fi):Ge(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),s.setMask(k.colorWrite);let Se=k.stencilWrite;o.setTest(Se),Se&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),we(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):de(n.SAMPLE_ALPHA_TO_COVERAGE)}function me(k){b!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),b=k)}function ge(k){k!==Ku?(te(n.CULL_FACE),k!==C&&(k===Wc?n.cullFace(n.BACK):k===Qu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):de(n.CULL_FACE),C=k}function st(k){k!==F&&(L&&n.lineWidth(k),F=k)}function we(k,oe,ue){k?(te(n.POLYGON_OFFSET_FILL),(D!==oe||z!==ue)&&(n.polygonOffset(oe,ue),D=oe,z=ue)):de(n.POLYGON_OFFSET_FILL)}function We(k){k?te(n.SCISSOR_TEST):de(n.SCISSOR_TEST)}function Ut(k){k===void 0&&(k=n.TEXTURE0+V-1),X!==k&&(n.activeTexture(k),X=k)}function St(k,oe,ue){ue===void 0&&(X===null?ue=n.TEXTURE0+V-1:ue=X);let Se=$[ue];Se===void 0&&(Se={type:void 0,texture:void 0},$[ue]=Se),(Se.type!==k||Se.texture!==oe)&&(X!==ue&&(n.activeTexture(ue),X=ue),n.bindTexture(k,oe||K[k]),Se.type=k,Se.texture=oe)}function I(){let k=$[X];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function T(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function q(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ie(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Le(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ce(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Re(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ie(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ae(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xe(k){ye.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),ye.copy(k))}function Be(k){je.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),je.copy(k))}function De(k,oe){let ue=l.get(oe);ue===void 0&&(ue=new WeakMap,l.set(oe,ue));let Se=ue.get(k);Se===void 0&&(Se=n.getUniformBlockIndex(oe,k.name),ue.set(k,Se))}function pe(k,oe){let Se=l.get(oe).get(k);c.get(oe)!==Se&&(n.uniformBlockBinding(oe,Se,k.__bindingPointIndex),c.set(oe,Se))}function Ze(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},X=null,$={},h={},u=new WeakMap,d=[],m=null,g=!1,p=null,v=null,_=null,M=null,y=null,w=null,S=null,E=new Ke(0,0,0),R=0,x=!1,b=null,C=null,F=null,D=null,z=null,ye.set(0,0,n.canvas.width,n.canvas.height),je.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:te,disable:de,bindFramebuffer:Fe,drawBuffers:Y,useProgram:he,setBlending:Ge,setMaterial:be,setFlipSided:me,setCullFace:ge,setLineWidth:st,setPolygonOffset:we,setScissorTest:We,activeTexture:Ut,bindTexture:St,unbindTexture:I,compressedTexImage2D:T,compressedTexImage3D:q,texImage2D:Ie,texImage3D:ae,updateUBOMapping:De,uniformBlockBinding:pe,texStorage2D:ce,texStorage3D:Re,texSubImage2D:Q,texSubImage3D:ie,compressedTexSubImage2D:j,compressedTexSubImage3D:Le,scissor:xe,viewport:Be,reset:Ze}}function dx(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qe,f=new WeakMap,h,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,T){return d?new OffscreenCanvas(I,T):ss("canvas")}function g(I,T,q){let Q=1,ie=St(I);if((ie.width>q||ie.height>q)&&(Q=q/Math.max(ie.width,ie.height)),Q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let j=Math.floor(Q*ie.width),Le=Math.floor(Q*ie.height);h===void 0&&(h=m(j,Le));let ce=T?m(j,Le):h;return ce.width=j,ce.height=Le,ce.getContext("2d").drawImage(I,0,0,j,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+j+"x"+Le+")."),ce}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),I;return I}function p(I){return I.generateMipmaps}function v(I){n.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(I,T,q,Q,ie=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let j=T;if(T===n.RED&&(q===n.FLOAT&&(j=n.R32F),q===n.HALF_FLOAT&&(j=n.R16F),q===n.UNSIGNED_BYTE&&(j=n.R8)),T===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(j=n.R8UI),q===n.UNSIGNED_SHORT&&(j=n.R16UI),q===n.UNSIGNED_INT&&(j=n.R32UI),q===n.BYTE&&(j=n.R8I),q===n.SHORT&&(j=n.R16I),q===n.INT&&(j=n.R32I)),T===n.RG&&(q===n.FLOAT&&(j=n.RG32F),q===n.HALF_FLOAT&&(j=n.RG16F),q===n.UNSIGNED_BYTE&&(j=n.RG8)),T===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(j=n.RG8UI),q===n.UNSIGNED_SHORT&&(j=n.RG16UI),q===n.UNSIGNED_INT&&(j=n.RG32UI),q===n.BYTE&&(j=n.RG8I),q===n.SHORT&&(j=n.RG16I),q===n.INT&&(j=n.RG32I)),T===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(j=n.RGB8UI),q===n.UNSIGNED_SHORT&&(j=n.RGB16UI),q===n.UNSIGNED_INT&&(j=n.RGB32UI),q===n.BYTE&&(j=n.RGB8I),q===n.SHORT&&(j=n.RGB16I),q===n.INT&&(j=n.RGB32I)),T===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),q===n.UNSIGNED_INT&&(j=n.RGBA32UI),q===n.BYTE&&(j=n.RGBA8I),q===n.SHORT&&(j=n.RGBA16I),q===n.INT&&(j=n.RGBA32I)),T===n.RGB&&(q===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),T===n.RGBA){let Le=ie?Xs:lt.getTransfer(Q);q===n.FLOAT&&(j=n.RGBA32F),q===n.HALF_FLOAT&&(j=n.RGBA16F),q===n.UNSIGNED_BYTE&&(j=Le===dt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function y(I,T){let q;return I?T===null||T===kn||T===xs?q=n.DEPTH24_STENCIL8:T===ei?q=n.DEPTH32F_STENCIL8:T===gs&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===kn||T===xs?q=n.DEPTH_COMPONENT24:T===ei?q=n.DEPTH_COMPONENT32F:T===gs&&(q=n.DEPTH_COMPONENT16),q}function w(I,T){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==Nt&&I.minFilter!==An?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function S(I){let T=I.target;T.removeEventListener("dispose",S),R(T),T.isVideoTexture&&f.delete(T)}function E(I){let T=I.target;T.removeEventListener("dispose",E),b(T)}function R(I){let T=i.get(I);if(T.__webglInit===void 0)return;let q=I.source,Q=u.get(q);if(Q){let ie=Q[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&x(I),Object.keys(Q).length===0&&u.delete(q)}i.remove(I)}function x(I){let T=i.get(I);n.deleteTexture(T.__webglTexture);let q=I.source,Q=u.get(q);delete Q[T.__cacheKey],a.memory.textures--}function b(I){let T=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let ie=0;ie<T.__webglFramebuffer[Q].length;ie++)n.deleteFramebuffer(T.__webglFramebuffer[Q][ie]);else n.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)n.deleteFramebuffer(T.__webglFramebuffer[Q]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let q=I.textures;for(let Q=0,ie=q.length;Q<ie;Q++){let j=i.get(q[Q]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),a.memory.textures--),i.remove(q[Q])}i.remove(I)}let C=0;function F(){C=0}function D(){let I=C;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),C+=1,I}function z(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function V(I,T){let q=i.get(I);if(I.isVideoTexture&&We(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&q.__version!==I.version){let Q=I.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(q,I,T);return}}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+T)}function L(I,T){let q=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){K(q,I,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+T)}function O(I,T){let q=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){K(q,I,T);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+T)}function U(I,T){let q=i.get(I);if(I.version>0&&q.__version!==I.version){te(q,I,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+T)}let X={[Ei]:n.REPEAT,[Qi]:n.CLAMP_TO_EDGE,[uo]:n.MIRRORED_REPEAT},$={[Nt]:n.NEAREST,[Rf]:n.NEAREST_MIPMAP_NEAREST,[fa]:n.NEAREST_MIPMAP_LINEAR,[An]:n.LINEAR,[Vo]:n.LINEAR_MIPMAP_NEAREST,[ui]:n.LINEAR_MIPMAP_LINEAR},N={[Df]:n.NEVER,[Of]:n.ALWAYS,[Lf]:n.LESS,[rh]:n.LEQUAL,[Uf]:n.EQUAL,[zf]:n.GEQUAL,[Ff]:n.GREATER,[Nf]:n.NOTEQUAL};function ee(I,T){if(T.type===ei&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===An||T.magFilter===Vo||T.magFilter===fa||T.magFilter===ui||T.minFilter===An||T.minFilter===Vo||T.minFilter===fa||T.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,X[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,X[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,X[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,$[T.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,$[T.minFilter]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,N[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Nt||T.minFilter!==fa&&T.minFilter!==ui||T.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ye(I,T){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",S));let Q=T.source,ie=u.get(Q);ie===void 0&&(ie={},u.set(Q,ie));let j=z(T);if(j!==I.__cacheKey){ie[j]===void 0&&(ie[j]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ie[j].usedTimes++;let Le=ie[I.__cacheKey];Le!==void 0&&(ie[I.__cacheKey].usedTimes--,Le.usedTimes===0&&x(T)),I.__cacheKey=j,I.__webglTexture=ie[j].texture}return q}function je(I,T,q){return Math.floor(Math.floor(I/q)/T)}function Pe(I,T,q,Q){let j=I.updateRanges;if(j.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,q,Q,T.data);else{j.sort((ae,xe)=>ae.start-xe.start);let Le=0;for(let ae=1;ae<j.length;ae++){let xe=j[Le],Be=j[ae],De=xe.start+xe.count,pe=je(Be.start,T.width,4),Ze=je(xe.start,T.width,4);Be.start<=De+1&&pe===Ze&&je(Be.start+Be.count-1,T.width,4)===pe?xe.count=Math.max(xe.count,Be.start+Be.count-xe.start):(++Le,j[Le]=Be)}j.length=Le+1;let ce=n.getParameter(n.UNPACK_ROW_LENGTH),Re=n.getParameter(n.UNPACK_SKIP_PIXELS),Ie=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let ae=0,xe=j.length;ae<xe;ae++){let Be=j[ae],De=Math.floor(Be.start/4),pe=Math.ceil(Be.count/4),Ze=De%T.width,k=Math.floor(De/T.width),oe=pe,ue=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ze),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),t.texSubImage2D(n.TEXTURE_2D,0,Ze,k,oe,ue,q,Q,T.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ce),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Re),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ie)}}function K(I,T,q){let Q=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Q=n.TEXTURE_3D);let ie=ye(I,T),j=T.source;t.bindTexture(Q,I.__webglTexture,n.TEXTURE0+q);let Le=i.get(j);if(j.version!==Le.__version||ie===!0){t.activeTexture(n.TEXTURE0+q);let ce=lt.getPrimaries(lt.workingColorSpace),Re=T.colorSpace===zi?null:lt.getPrimaries(T.colorSpace),Ie=T.colorSpace===zi||ce===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let ae=g(T.image,!1,r.maxTextureSize);ae=Ut(T,ae);let xe=s.convert(T.format,T.colorSpace),Be=s.convert(T.type),De=M(T.internalFormat,xe,Be,T.colorSpace,T.isVideoTexture);ee(Q,T);let pe,Ze=T.mipmaps,k=T.isVideoTexture!==!0,oe=Le.__version===void 0||ie===!0,ue=j.dataReady,Se=w(T,ae);if(T.isDepthTexture)De=y(T.format===ys,T.type),oe&&(k?t.texStorage2D(n.TEXTURE_2D,1,De,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,De,ae.width,ae.height,0,xe,Be,null));else if(T.isDataTexture)if(Ze.length>0){k&&oe&&t.texStorage2D(n.TEXTURE_2D,Se,De,Ze[0].width,Ze[0].height);for(let re=0,ne=Ze.length;re<ne;re++)pe=Ze[re],k?ue&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,pe.width,pe.height,xe,Be,pe.data):t.texImage2D(n.TEXTURE_2D,re,De,pe.width,pe.height,0,xe,Be,pe.data);T.generateMipmaps=!1}else k?(oe&&t.texStorage2D(n.TEXTURE_2D,Se,De,ae.width,ae.height),ue&&Pe(T,ae,xe,Be)):t.texImage2D(n.TEXTURE_2D,0,De,ae.width,ae.height,0,xe,Be,ae.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){k&&oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,De,Ze[0].width,Ze[0].height,ae.depth);for(let re=0,ne=Ze.length;re<ne;re++)if(pe=Ze[re],T.format!==xn)if(xe!==null)if(k){if(ue)if(T.layerUpdates.size>0){let Ce=hh(pe.width,pe.height,T.format,T.type);for(let Xe of T.layerUpdates){let Mt=pe.data.subarray(Xe*Ce/pe.data.BYTES_PER_ELEMENT,(Xe+1)*Ce/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,Xe,pe.width,pe.height,1,xe,Mt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,pe.width,pe.height,ae.depth,xe,pe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,De,pe.width,pe.height,ae.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,pe.width,pe.height,ae.depth,xe,Be,pe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,De,pe.width,pe.height,ae.depth,0,xe,Be,pe.data)}else{k&&oe&&t.texStorage2D(n.TEXTURE_2D,Se,De,Ze[0].width,Ze[0].height);for(let re=0,ne=Ze.length;re<ne;re++)pe=Ze[re],T.format!==xn?xe!==null?k?ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,pe.width,pe.height,xe,pe.data):t.compressedTexImage2D(n.TEXTURE_2D,re,De,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?ue&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,pe.width,pe.height,xe,Be,pe.data):t.texImage2D(n.TEXTURE_2D,re,De,pe.width,pe.height,0,xe,Be,pe.data)}else if(T.isDataArrayTexture)if(k){if(oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,De,ae.width,ae.height,ae.depth),ue)if(T.layerUpdates.size>0){let re=hh(ae.width,ae.height,T.format,T.type);for(let ne of T.layerUpdates){let Ce=ae.data.subarray(ne*re/ae.data.BYTES_PER_ELEMENT,(ne+1)*re/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,ae.width,ae.height,1,xe,Be,Ce)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,xe,Be,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,De,ae.width,ae.height,ae.depth,0,xe,Be,ae.data);else if(T.isData3DTexture)k?(oe&&t.texStorage3D(n.TEXTURE_3D,Se,De,ae.width,ae.height,ae.depth),ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,xe,Be,ae.data)):t.texImage3D(n.TEXTURE_3D,0,De,ae.width,ae.height,ae.depth,0,xe,Be,ae.data);else if(T.isFramebufferTexture){if(oe)if(k)t.texStorage2D(n.TEXTURE_2D,Se,De,ae.width,ae.height);else{let re=ae.width,ne=ae.height;for(let Ce=0;Ce<Se;Ce++)t.texImage2D(n.TEXTURE_2D,Ce,De,re,ne,0,xe,Be,null),re>>=1,ne>>=1}}else if(Ze.length>0){if(k&&oe){let re=St(Ze[0]);t.texStorage2D(n.TEXTURE_2D,Se,De,re.width,re.height)}for(let re=0,ne=Ze.length;re<ne;re++)pe=Ze[re],k?ue&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,xe,Be,pe):t.texImage2D(n.TEXTURE_2D,re,De,xe,Be,pe);T.generateMipmaps=!1}else if(k){if(oe){let re=St(ae);t.texStorage2D(n.TEXTURE_2D,Se,De,re.width,re.height)}ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,Be,ae)}else t.texImage2D(n.TEXTURE_2D,0,De,xe,Be,ae);p(T)&&v(Q),Le.__version=j.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function te(I,T,q){if(T.image.length!==6)return;let Q=ye(I,T),ie=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+q);let j=i.get(ie);if(ie.version!==j.__version||Q===!0){t.activeTexture(n.TEXTURE0+q);let Le=lt.getPrimaries(lt.workingColorSpace),ce=T.colorSpace===zi?null:lt.getPrimaries(T.colorSpace),Re=T.colorSpace===zi||Le===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Ie=T.isCompressedTexture||T.image[0].isCompressedTexture,ae=T.image[0]&&T.image[0].isDataTexture,xe=[];for(let ne=0;ne<6;ne++)!Ie&&!ae?xe[ne]=g(T.image[ne],!0,r.maxCubemapSize):xe[ne]=ae?T.image[ne].image:T.image[ne],xe[ne]=Ut(T,xe[ne]);let Be=xe[0],De=s.convert(T.format,T.colorSpace),pe=s.convert(T.type),Ze=M(T.internalFormat,De,pe,T.colorSpace),k=T.isVideoTexture!==!0,oe=j.__version===void 0||Q===!0,ue=ie.dataReady,Se=w(T,Be);ee(n.TEXTURE_CUBE_MAP,T);let re;if(Ie){k&&oe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,Ze,Be.width,Be.height);for(let ne=0;ne<6;ne++){re=xe[ne].mipmaps;for(let Ce=0;Ce<re.length;Ce++){let Xe=re[Ce];T.format!==xn?De!==null?k?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ce,0,0,Xe.width,Xe.height,De,Xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ce,Ze,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ce,0,0,Xe.width,Xe.height,De,pe,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ce,Ze,Xe.width,Xe.height,0,De,pe,Xe.data)}}}else{if(re=T.mipmaps,k&&oe){re.length>0&&Se++;let ne=St(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,Ze,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(ae){k?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,xe[ne].width,xe[ne].height,De,pe,xe[ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ze,xe[ne].width,xe[ne].height,0,De,pe,xe[ne].data);for(let Ce=0;Ce<re.length;Ce++){let Mt=re[Ce].image[ne].image;k?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ce+1,0,0,Mt.width,Mt.height,De,pe,Mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ce+1,Ze,Mt.width,Mt.height,0,De,pe,Mt.data)}}else{k?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,De,pe,xe[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ze,De,pe,xe[ne]);for(let Ce=0;Ce<re.length;Ce++){let Xe=re[Ce];k?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ce+1,0,0,De,pe,Xe.image[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ce+1,Ze,De,pe,Xe.image[ne])}}}p(T)&&v(n.TEXTURE_CUBE_MAP),j.__version=ie.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function de(I,T,q,Q,ie,j){let Le=s.convert(q.format,q.colorSpace),ce=s.convert(q.type),Re=M(q.internalFormat,Le,ce,q.colorSpace),Ie=i.get(T),ae=i.get(q);if(ae.__renderTarget=T,!Ie.__hasExternalTextures){let xe=Math.max(1,T.width>>j),Be=Math.max(1,T.height>>j);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,j,Re,xe,Be,T.depth,0,Le,ce,null):t.texImage2D(ie,j,Re,xe,Be,0,Le,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),we(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,ie,ae.__webglTexture,0,st(T)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,ie,ae.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(I,T,q){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){let Q=T.depthTexture,ie=Q&&Q.isDepthTexture?Q.type:null,j=y(T.stencilBuffer,ie),Le=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=st(T);we(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,j,T.width,T.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,j,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,j,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Le,n.RENDERBUFFER,I)}else{let Q=T.textures;for(let ie=0;ie<Q.length;ie++){let j=Q[ie],Le=s.convert(j.format,j.colorSpace),ce=s.convert(j.type),Re=M(j.internalFormat,Le,ce,j.colorSpace),Ie=st(T);q&&we(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,Re,T.width,T.height):we(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie,Re,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Re,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Y(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(T.depthTexture);Q.__renderTarget=T,(!Q.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),V(T.depthTexture,0);let ie=Q.__webglTexture,j=st(T);if(T.depthTexture.format===rs)we(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(T.depthTexture.format===ys)we(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function he(I){let T=i.get(I),q=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let Q=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Q){let ie=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Q.removeEventListener("dispose",ie)};Q.addEventListener("dispose",ie),T.__depthDisposeCallback=ie}T.__boundDepthTexture=Q}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let Q=I.texture.mipmaps;Q&&Q.length>0?Y(T.__webglFramebuffer[0],I):Y(T.__webglFramebuffer,I)}else if(q){T.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[Q]),T.__webglDepthbuffer[Q]===void 0)T.__webglDepthbuffer[Q]=n.createRenderbuffer(),Fe(T.__webglDepthbuffer[Q],I,!1);else{let ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=T.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,j)}}else{let Q=I.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Fe(T.__webglDepthbuffer,I,!1);else{let ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,j)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function et(I,T,q){let Q=i.get(I);T!==void 0&&de(Q.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&he(I)}function P(I){let T=I.texture,q=i.get(I),Q=i.get(T);I.addEventListener("dispose",E);let ie=I.textures,j=I.isWebGLCubeRenderTarget===!0,Le=ie.length>1;if(Le||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=T.version,a.memory.textures++),j){q.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer[ce]=[];for(let Re=0;Re<T.mipmaps.length;Re++)q.__webglFramebuffer[ce][Re]=n.createFramebuffer()}else q.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer=[];for(let ce=0;ce<T.mipmaps.length;ce++)q.__webglFramebuffer[ce]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Le)for(let ce=0,Re=ie.length;ce<Re;ce++){let Ie=i.get(ie[ce]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&we(I)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ce=0;ce<ie.length;ce++){let Re=ie[ce];q.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[ce]);let Ie=s.convert(Re.format,Re.colorSpace),ae=s.convert(Re.type),xe=M(Re.internalFormat,Ie,ae,Re.colorSpace,I.isXRRenderTarget===!0),Be=st(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,xe,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,q.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Fe(q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),ee(n.TEXTURE_CUBE_MAP,T);for(let ce=0;ce<6;ce++)if(T.mipmaps&&T.mipmaps.length>0)for(let Re=0;Re<T.mipmaps.length;Re++)de(q.__webglFramebuffer[ce][Re],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re);else de(q.__webglFramebuffer[ce],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);p(T)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let ce=0,Re=ie.length;ce<Re;ce++){let Ie=ie[ce],ae=i.get(Ie),xe=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(xe=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,ae.__webglTexture),ee(xe,Ie),de(q.__webglFramebuffer,I,Ie,n.COLOR_ATTACHMENT0+ce,xe,0),p(Ie)&&v(xe)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ce=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,Q.__webglTexture),ee(ce,T),T.mipmaps&&T.mipmaps.length>0)for(let Re=0;Re<T.mipmaps.length;Re++)de(q.__webglFramebuffer[Re],I,T,n.COLOR_ATTACHMENT0,ce,Re);else de(q.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,ce,0);p(T)&&v(ce),t.unbindTexture()}I.depthBuffer&&he(I)}function Ge(I){let T=I.textures;for(let q=0,Q=T.length;q<Q;q++){let ie=T[q];if(p(ie)){let j=_(I),Le=i.get(ie).__webglTexture;t.bindTexture(j,Le),v(j),t.unbindTexture()}}}let be=[],me=[];function ge(I){if(I.samples>0){if(we(I)===!1){let T=I.textures,q=I.width,Q=I.height,ie=n.COLOR_BUFFER_BIT,j=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=i.get(I),ce=T.length>1;if(ce)for(let Ie=0;Ie<T.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);let Re=I.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ie=0;Ie<T.length;Ie++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Ie]);let ae=i.get(T[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,q,Q,0,0,q,Q,ie,n.NEAREST),c===!0&&(be.length=0,me.length=0,be.push(n.COLOR_ATTACHMENT0+Ie),I.depthBuffer&&I.resolveDepthBuffer===!1&&(be.push(j),me.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,me)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let Ie=0;Ie<T.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Ie]);let ae=i.get(T[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function st(I){return Math.min(r.maxSamples,I.samples)}function we(I){let T=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function We(I){let T=a.render.frame;f.get(I)!==T&&(f.set(I,T),I.update())}function Ut(I,T){let q=I.colorSpace,Q=I.format,ie=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==vr&&q!==zi&&(lt.getTransfer(q)===dt?(Q!==xn||ie!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),T}function St(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=F,this.setTexture2D=V,this.setTexture2DArray=L,this.setTexture3D=O,this.setTextureCube=U,this.rebindTextures=et,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=de,this.useMultisampledRTT=we}function px(n,e){function t(i,r=zi){let s,a=lt.getTransfer(r);if(i===Qn)return n.UNSIGNED_BYTE;if(i===Go)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Qc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===$c)return n.BYTE;if(i===jc)return n.SHORT;if(i===gs)return n.UNSIGNED_SHORT;if(i===Ho)return n.INT;if(i===kn)return n.UNSIGNED_INT;if(i===ei)return n.FLOAT;if(i===vs)return n.HALF_FLOAT;if(i===eh)return n.ALPHA;if(i===th)return n.RGB;if(i===xn)return n.RGBA;if(i===rs)return n.DEPTH_COMPONENT;if(i===ys)return n.DEPTH_STENCIL;if(i===Xo)return n.RED;if(i===qo)return n.RED_INTEGER;if(i===nh)return n.RG;if(i===Yo)return n.RG_INTEGER;if(i===Zo)return n.RGBA_INTEGER;if(i===da||i===pa||i===ma||i===ga)if(a===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===da)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===da)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ma)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ga)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jo||i===$o||i===jo||i===Ko)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Jo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$o)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ko)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Qo||i===el||i===tl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Qo||i===el)return a===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===tl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===nl||i===il||i===rl||i===sl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===fl||i===dl||i===pl||i===ml)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===nl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===il)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===al)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ol)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ll)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ul)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pl)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ml)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gl||i===vl||i===xl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===gl)return a===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yl||i===_l||i===Ml||i===bl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===yl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===_l)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ml)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var mx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gx=`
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

}`,Sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ta(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new bt({vertexShader:mx,fragmentShader:gx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new Cn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wh=class extends Ai{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,f=null,h=null,u=null,d=null,m=null,g=typeof XRWebGLBinding<"u",p=new Sh,v={},_=t.getContextAttributes(),M=null,y=null,w=[],S=[],E=new qe,R=null,x=new Kt;x.viewport=new Rt;let b=new Kt;b.viewport=new Rt;let C=[x,b],F=new Io,D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let te=w[K];return te===void 0&&(te=new hs,w[K]=te),te.getTargetRaySpace()},this.getControllerGrip=function(K){let te=w[K];return te===void 0&&(te=new hs,w[K]=te),te.getGripSpace()},this.getHand=function(K){let te=w[K];return te===void 0&&(te=new hs,w[K]=te),te.getHandSpace()};function V(K){let te=S.indexOf(K.inputSource);if(te===-1)return;let de=w[te];de!==void 0&&(de.update(K.inputSource,K.frame,l||a),de.dispatchEvent({type:K.type,data:K.inputSource}))}function L(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",O);for(let K=0;K<w.length;K++){let te=S[K];te!==null&&(S[K]=null,w[K].disconnect(te))}D=null,z=null,p.reset();for(let K in v)delete v[K];e.setRenderTarget(M),d=null,u=null,h=null,r=null,y=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",L),r.addEventListener("inputsourceschange",O),_.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Fe=null,Y=null;_.depth&&(Y=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=_.stencil?ys:rs,Fe=_.stencil?xs:kn);let he={colorFormat:t.RGBA8,depthFormat:Y,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(he),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new kt(u.textureWidth,u.textureHeight,{format:xn,type:Qn,depthTexture:new Li(u.textureWidth,u.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let de={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,de),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new kt(d.framebufferWidth,d.framebufferHeight,{format:xn,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Pe.setContext(r),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function O(K){for(let te=0;te<K.removed.length;te++){let de=K.removed[te],Fe=S.indexOf(de);Fe>=0&&(S[Fe]=null,w[Fe].disconnect(de))}for(let te=0;te<K.added.length;te++){let de=K.added[te],Fe=S.indexOf(de);if(Fe===-1){for(let he=0;he<w.length;he++)if(he>=S.length){S.push(de),Fe=he;break}else if(S[he]===null){S[he]=de,Fe=he;break}if(Fe===-1)break}let Y=w[Fe];Y&&Y.connect(de)}}let U=new H,X=new H;function $(K,te,de){U.setFromMatrixPosition(te.matrixWorld),X.setFromMatrixPosition(de.matrixWorld);let Fe=U.distanceTo(X),Y=te.projectionMatrix.elements,he=de.projectionMatrix.elements,et=Y[14]/(Y[10]-1),P=Y[14]/(Y[10]+1),Ge=(Y[9]+1)/Y[5],be=(Y[9]-1)/Y[5],me=(Y[8]-1)/Y[0],ge=(he[8]+1)/he[0],st=et*me,we=et*ge,We=Fe/(-me+ge),Ut=We*-me;if(te.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ut),K.translateZ(We),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Y[10]===-1)K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let St=et+We,I=P+We,T=st-Ut,q=we+(Fe-Ut),Q=Ge*P/I*St,ie=be*P/I*St;K.projectionMatrix.makePerspective(T,q,Q,ie,St,I),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function N(K,te){te===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(te.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let te=K.near,de=K.far;p.texture!==null&&(p.depthNear>0&&(te=p.depthNear),p.depthFar>0&&(de=p.depthFar)),F.near=b.near=x.near=te,F.far=b.far=x.far=de,(D!==F.near||z!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),D=F.near,z=F.far),F.layers.mask=K.layers.mask|6,x.layers.mask=F.layers.mask&3,b.layers.mask=F.layers.mask&5;let Fe=K.parent,Y=F.cameras;N(F,Fe);for(let he=0;he<Y.length;he++)N(Y[he],Fe);Y.length===2?$(F,x,b):F.projectionMatrix.copy(x.projectionMatrix),ee(K,F,Fe)};function ee(K,te,de){de===null?K.matrix.copy(te.matrixWorld):(K.matrix.copy(de.matrixWorld),K.matrix.invert(),K.matrix.multiply(te.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=mo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(K){c=K,u!==null&&(u.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(K){return v[K]};let ye=null;function je(K,te){if(f=te.getViewerPose(l||a),m=te,f!==null){let de=f.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Fe=!1;de.length!==F.cameras.length&&(F.cameras.length=0,Fe=!0);for(let P=0;P<de.length;P++){let Ge=de[P],be=null;if(d!==null)be=d.getViewport(Ge);else{let ge=h.getViewSubImage(u,Ge);be=ge.viewport,P===0&&(e.setRenderTargetTextures(y,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(y))}let me=C[P];me===void 0&&(me=new Kt,me.layers.enable(P),me.viewport=new Rt,C[P]=me),me.matrix.fromArray(Ge.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(Ge.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(be.x,be.y,be.width,be.height),P===0&&(F.matrix.copy(me.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Fe===!0&&F.cameras.push(me)}let Y=r.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){h=i.getBinding();let P=h.getDepthInformation(de[0]);P&&P.isValid&&P.texture&&p.init(P,r.renderState)}if(Y&&Y.includes("camera-access")&&g){e.state.unbindTexture(),h=i.getBinding();for(let P=0;P<de.length;P++){let Ge=de[P].camera;if(Ge){let be=v[Ge];be||(be=new ta,v[Ge]=be);let me=h.getCameraImage(Ge);be.sourceTexture=me}}}}for(let de=0;de<w.length;de++){let Fe=S[de],Y=w[de];Fe!==null&&Y!==void 0&&Y.update(Fe,te,l||a)}ye&&ye(K,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),m=null}let Pe=new dd;Pe.setAnimationLoop(je),this.setAnimationLoop=function(K){ye=K},this.dispose=function(){}}},Tr=new Kn,vx=new xt;function xx(n,e){function t(p,v){p.matrixAutoUpdate===!0&&p.updateMatrix(),v.value.copy(p.matrix)}function i(p,v){v.color.getRGB(p.fogColor.value,oh(n)),v.isFog?(p.fogNear.value=v.near,p.fogFar.value=v.far):v.isFogExp2&&(p.fogDensity.value=v.density)}function r(p,v,_,M,y){v.isMeshBasicMaterial||v.isMeshLambertMaterial?s(p,v):v.isMeshToonMaterial?(s(p,v),h(p,v)):v.isMeshPhongMaterial?(s(p,v),f(p,v)):v.isMeshStandardMaterial?(s(p,v),u(p,v),v.isMeshPhysicalMaterial&&d(p,v,y)):v.isMeshMatcapMaterial?(s(p,v),m(p,v)):v.isMeshDepthMaterial?s(p,v):v.isMeshDistanceMaterial?(s(p,v),g(p,v)):v.isMeshNormalMaterial?s(p,v):v.isLineBasicMaterial?(a(p,v),v.isLineDashedMaterial&&o(p,v)):v.isPointsMaterial?c(p,v,_,M):v.isSpriteMaterial?l(p,v):v.isShadowMaterial?(p.color.value.copy(v.color),p.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function s(p,v){p.opacity.value=v.opacity,v.color&&p.diffuse.value.copy(v.color),v.emissive&&p.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(p.map.value=v.map,t(v.map,p.mapTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,t(v.alphaMap,p.alphaMapTransform)),v.bumpMap&&(p.bumpMap.value=v.bumpMap,t(v.bumpMap,p.bumpMapTransform),p.bumpScale.value=v.bumpScale,v.side===en&&(p.bumpScale.value*=-1)),v.normalMap&&(p.normalMap.value=v.normalMap,t(v.normalMap,p.normalMapTransform),p.normalScale.value.copy(v.normalScale),v.side===en&&p.normalScale.value.negate()),v.displacementMap&&(p.displacementMap.value=v.displacementMap,t(v.displacementMap,p.displacementMapTransform),p.displacementScale.value=v.displacementScale,p.displacementBias.value=v.displacementBias),v.emissiveMap&&(p.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,p.emissiveMapTransform)),v.specularMap&&(p.specularMap.value=v.specularMap,t(v.specularMap,p.specularMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest);let _=e.get(v),M=_.envMap,y=_.envMapRotation;M&&(p.envMap.value=M,Tr.copy(y),Tr.x*=-1,Tr.y*=-1,Tr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Tr.y*=-1,Tr.z*=-1),p.envMapRotation.value.setFromMatrix4(vx.makeRotationFromEuler(Tr)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=v.reflectivity,p.ior.value=v.ior,p.refractionRatio.value=v.refractionRatio),v.lightMap&&(p.lightMap.value=v.lightMap,p.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,p.lightMapTransform)),v.aoMap&&(p.aoMap.value=v.aoMap,p.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,p.aoMapTransform))}function a(p,v){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,v.map&&(p.map.value=v.map,t(v.map,p.mapTransform))}function o(p,v){p.dashSize.value=v.dashSize,p.totalSize.value=v.dashSize+v.gapSize,p.scale.value=v.scale}function c(p,v,_,M){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,p.size.value=v.size*_,p.scale.value=M*.5,v.map&&(p.map.value=v.map,t(v.map,p.uvTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,t(v.alphaMap,p.alphaMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest)}function l(p,v){p.diffuse.value.copy(v.color),p.opacity.value=v.opacity,p.rotation.value=v.rotation,v.map&&(p.map.value=v.map,t(v.map,p.mapTransform)),v.alphaMap&&(p.alphaMap.value=v.alphaMap,t(v.alphaMap,p.alphaMapTransform)),v.alphaTest>0&&(p.alphaTest.value=v.alphaTest)}function f(p,v){p.specular.value.copy(v.specular),p.shininess.value=Math.max(v.shininess,1e-4)}function h(p,v){v.gradientMap&&(p.gradientMap.value=v.gradientMap)}function u(p,v){p.metalness.value=v.metalness,v.metalnessMap&&(p.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,p.metalnessMapTransform)),p.roughness.value=v.roughness,v.roughnessMap&&(p.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,p.roughnessMapTransform)),v.envMap&&(p.envMapIntensity.value=v.envMapIntensity)}function d(p,v,_){p.ior.value=v.ior,v.sheen>0&&(p.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),p.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(p.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,p.sheenColorMapTransform)),v.sheenRoughnessMap&&(p.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,p.sheenRoughnessMapTransform))),v.clearcoat>0&&(p.clearcoat.value=v.clearcoat,p.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(p.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,p.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(p.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===en&&p.clearcoatNormalScale.value.negate())),v.dispersion>0&&(p.dispersion.value=v.dispersion),v.iridescence>0&&(p.iridescence.value=v.iridescence,p.iridescenceIOR.value=v.iridescenceIOR,p.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(p.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,p.iridescenceMapTransform)),v.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),v.transmission>0&&(p.transmission.value=v.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),v.transmissionMap&&(p.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,p.transmissionMapTransform)),p.thickness.value=v.thickness,v.thicknessMap&&(p.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=v.attenuationDistance,p.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(p.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(p.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=v.specularIntensity,p.specularColor.value.copy(v.specularColor),v.specularColorMap&&(p.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,p.specularColorMapTransform)),v.specularIntensityMap&&(p.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,v){v.matcap&&(p.matcap.value=v.matcap)}function g(p,v){let _=e.get(v).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function yx(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,M){let y=M.program;i.uniformBlockBinding(_,y)}function l(_,M){let y=r[_.id];y===void 0&&(m(_),y=f(_),r[_.id]=y,_.addEventListener("dispose",p));let w=M.program;i.updateUBOMapping(_,w);let S=e.render.frame;s[_.id]!==S&&(u(_),s[_.id]=S)}function f(_){let M=h();_.__bindingPointIndex=M;let y=n.createBuffer(),w=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,w,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,y),y}function h(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let M=r[_.id],y=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let S=0,E=y.length;S<E;S++){let R=Array.isArray(y[S])?y[S]:[y[S]];for(let x=0,b=R.length;x<b;x++){let C=R[x];if(d(C,S,x,w)===!0){let F=C.__offset,D=Array.isArray(C.value)?C.value:[C.value],z=0;for(let V=0;V<D.length;V++){let L=D[V],O=g(L);typeof L=="number"||typeof L=="boolean"?(C.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,F+z,C.__data)):L.isMatrix3?(C.__data[0]=L.elements[0],C.__data[1]=L.elements[1],C.__data[2]=L.elements[2],C.__data[3]=0,C.__data[4]=L.elements[3],C.__data[5]=L.elements[4],C.__data[6]=L.elements[5],C.__data[7]=0,C.__data[8]=L.elements[6],C.__data[9]=L.elements[7],C.__data[10]=L.elements[8],C.__data[11]=0):(L.toArray(C.__data,z),z+=O.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,M,y,w){let S=_.value,E=M+"_"+y;if(w[E]===void 0)return typeof S=="number"||typeof S=="boolean"?w[E]=S:w[E]=S.clone(),!0;{let R=w[E];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return w[E]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function m(_){let M=_.uniforms,y=0,w=16;for(let E=0,R=M.length;E<R;E++){let x=Array.isArray(M[E])?M[E]:[M[E]];for(let b=0,C=x.length;b<C;b++){let F=x[b],D=Array.isArray(F.value)?F.value:[F.value];for(let z=0,V=D.length;z<V;z++){let L=D[z],O=g(L),U=y%w,X=U%O.boundary,$=U+X;y+=X,$!==0&&w-$<O.storage&&(y+=w-$),F.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=O.storage}}}let S=y%w;return S>0&&(y+=w-S),_.__size=y,_.__cache={},this}function g(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function p(_){let M=_.target;M.removeEventListener("dispose",p);let y=a.indexOf(M.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function v(){for(let _ in r)n.deleteBuffer(r[_]);a=[],r={},s={}}return{bind:c,update:l,dispose:v}}var Cl=class{constructor(e={}){let{canvas:t=Bf(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let m=new Uint32Array(4),g=new Int32Array(4),p=null,v=null,_=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=En;let S=0,E=0,R=null,x=-1,b=null,C=new Rt,F=new Rt,D=null,z=new Ke(0),V=0,L=t.width,O=t.height,U=1,X=null,$=null,N=new Rt(0,0,L,O),ee=new Rt(0,0,L,O),ye=!1,je=new fs,Pe=!1,K=!1,te=new xt,de=new H,Fe=new Rt,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function et(){return R===null?U:1}let P=i;function Ge(A,G){return t.getContext(A,G)}try{let A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",re,!1),P===null){let G="webgl2";if(P=Ge(G,A),P===null)throw Ge(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let be,me,ge,st,we,We,Ut,St,I,T,q,Q,ie,j,Le,ce,Re,Ie,ae,xe,Be,De,pe,Ze;function k(){be=new z1(P),be.init(),De=new px(P,be),me=new P1(P,be,e,De),ge=new fx(P,be),me.reversedDepthBuffer&&u&&ge.buffers.depth.setReversed(!0),st=new k1(P),we=new Qv,We=new dx(P,be,ge,we,me,De,st),Ut=new D1(y),St=new N1(y),I=new qm(P),pe=new C1(P,I),T=new O1(P,I,st,pe),q=new H1(P,T,I,st),ae=new V1(P,me,We),ce=new I1(we),Q=new Kv(y,Ut,St,be,me,pe,ce),ie=new xx(y,we),j=new tx,Le=new ox(be),Ie=new A1(y,Ut,St,ge,q,d,c),Re=new hx(y,q,me),Ze=new yx(P,st,me,ge),xe=new R1(P,be,st),Be=new B1(P,be,st),st.programs=Q.programs,y.capabilities=me,y.extensions=be,y.properties=we,y.renderLists=j,y.shadowMap=Re,y.state=ge,y.info=st}k();let oe=new wh(y,P);this.xr=oe,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let A=be.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=be.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(A){A!==void 0&&(U=A,this.setSize(L,O,!1))},this.getSize=function(A){return A.set(L,O)},this.setSize=function(A,G,Z=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=A,O=G,t.width=Math.floor(A*U),t.height=Math.floor(G*U),Z===!0&&(t.style.width=A+"px",t.style.height=G+"px"),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(L*U,O*U).floor()},this.setDrawingBufferSize=function(A,G,Z){L=A,O=G,U=Z,t.width=Math.floor(A*Z),t.height=Math.floor(G*Z),this.setViewport(0,0,A,G)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(N)},this.setViewport=function(A,G,Z,J){A.isVector4?N.set(A.x,A.y,A.z,A.w):N.set(A,G,Z,J),ge.viewport(C.copy(N).multiplyScalar(U).round())},this.getScissor=function(A){return A.copy(ee)},this.setScissor=function(A,G,Z,J){A.isVector4?ee.set(A.x,A.y,A.z,A.w):ee.set(A,G,Z,J),ge.scissor(F.copy(ee).multiplyScalar(U).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(A){ge.setScissorTest(ye=A)},this.setOpaqueSort=function(A){X=A},this.setTransparentSort=function(A){$=A},this.getClearColor=function(A){return A.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,Z=!0){let J=0;if(A){let W=!1;if(R!==null){let se=R.texture.format;W=se===Zo||se===Yo||se===qo}if(W){let se=R.texture.type,ve=se===Qn||se===kn||se===gs||se===xs||se===Go||se===Wo,Ee=Ie.getClearColor(),Me=Ie.getClearAlpha(),Oe=Ee.r,Ve=Ee.g,Ne=Ee.b;ve?(m[0]=Oe,m[1]=Ve,m[2]=Ne,m[3]=Me,P.clearBufferuiv(P.COLOR,0,m)):(g[0]=Oe,g[1]=Ve,g[2]=Ne,g[3]=Me,P.clearBufferiv(P.COLOR,0,g))}else J|=P.COLOR_BUFFER_BIT}G&&(J|=P.DEPTH_BUFFER_BIT),Z&&(J|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",re,!1),Ie.dispose(),j.dispose(),Le.dispose(),we.dispose(),Ut.dispose(),St.dispose(),q.dispose(),pe.dispose(),Ze.dispose(),Q.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",si),oe.removeEventListener("sessionend",Su),lr.stop()};function ue(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let A=st.autoReset,G=Re.enabled,Z=Re.autoUpdate,J=Re.needsUpdate,W=Re.type;k(),st.autoReset=A,Re.enabled=G,Re.autoUpdate=Z,Re.needsUpdate=J,Re.type=W}function re(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ne(A){let G=A.target;G.removeEventListener("dispose",ne),Ce(G)}function Ce(A){Xe(A),we.remove(A)}function Xe(A){let G=we.get(A).programs;G!==void 0&&(G.forEach(function(Z){Q.releaseProgram(Z)}),A.isShaderMaterial&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,Z,J,W,se){G===null&&(G=Y);let ve=W.isMesh&&W.matrixWorld.determinant()<0,Ee=am(A,G,Z,J,W);ge.setMaterial(J,ve);let Me=Z.index,Oe=1;if(J.wireframe===!0){if(Me=T.getWireframeAttribute(Z),Me===void 0)return;Oe=2}let Ve=Z.drawRange,Ne=Z.attributes.position,tt=Ve.start*Oe,gt=(Ve.start+Ve.count)*Oe;se!==null&&(tt=Math.max(tt,se.start*Oe),gt=Math.min(gt,(se.start+se.count)*Oe)),Me!==null?(tt=Math.max(tt,0),gt=Math.min(gt,Me.count)):Ne!=null&&(tt=Math.max(tt,0),gt=Math.min(gt,Ne.count));let Pt=gt-tt;if(Pt<0||Pt===1/0)return;pe.setup(W,J,Ee,Z,Me);let wt,_t=xe;if(Me!==null&&(wt=I.get(Me),_t=Be,_t.setIndex(wt)),W.isMesh)J.wireframe===!0?(ge.setLineWidth(J.wireframeLinewidth*et()),_t.setMode(P.LINES)):_t.setMode(P.TRIANGLES);else if(W.isLine){let ze=J.linewidth;ze===void 0&&(ze=1),ge.setLineWidth(ze*et()),W.isLineSegments?_t.setMode(P.LINES):W.isLineLoop?_t.setMode(P.LINE_LOOP):_t.setMode(P.LINE_STRIP)}else W.isPoints?_t.setMode(P.POINTS):W.isSprite&&_t.setMode(P.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)as("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))_t.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let ze=W._multiDrawStarts,At=W._multiDrawCounts,ct=W._multiDrawCount,bn=Me?I.get(Me).bytesPerElement:1,Hr=we.get(J).currentProgram.getUniforms();for(let Sn=0;Sn<ct;Sn++)Hr.setValue(P,"_gl_DrawID",Sn),_t.render(ze[Sn]/bn,At[Sn])}else if(W.isInstancedMesh)_t.renderInstances(tt,Pt,W.count);else if(Z.isInstancedBufferGeometry){let ze=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,At=Math.min(Z.instanceCount,ze);_t.renderInstances(tt,Pt,At)}else _t.render(tt,Pt)};function Mt(A,G,Z){A.transparent===!0&&A.side===Lt&&A.forceSinglePass===!1?(A.side=en,A.needsUpdate=!0,Ba(A,G,Z),A.side=$n,A.needsUpdate=!0,Ba(A,G,Z),A.side=Lt):Ba(A,G,Z)}this.compile=function(A,G,Z=null){Z===null&&(Z=A),v=Le.get(Z),v.init(G),M.push(v),Z.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),A!==Z&&A.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),v.setupLights();let J=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let se=W.material;if(se)if(Array.isArray(se))for(let ve=0;ve<se.length;ve++){let Ee=se[ve];Mt(Ee,Z,W),J.add(Ee)}else Mt(se,Z,W),J.add(se)}),v=M.pop(),J},this.compileAsync=function(A,G,Z=null){let J=this.compile(A,G,Z);return new Promise(W=>{function se(){if(J.forEach(function(ve){we.get(ve).currentProgram.isReady()&&J.delete(ve)}),J.size===0){W(A);return}setTimeout(se,10)}be.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let ft=null;function yi(A){ft&&ft(A)}function si(){lr.stop()}function Su(){lr.start()}let lr=new dd;lr.setAnimationLoop(yi),typeof self<"u"&&lr.setContext(self),this.setAnimationLoop=function(A){ft=A,oe.setAnimationLoop(A),A===null?lr.stop():lr.start()},oe.addEventListener("sessionstart",si),oe.addEventListener("sessionend",Su),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(G),G=oe.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,G,R),v=Le.get(A,M.length),v.init(G),M.push(v),te.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),je.setFromProjectionMatrix(te,Zn,G.reversedDepth),K=this.localClippingEnabled,Pe=ce.init(this.clippingPlanes,K),p=j.get(A,_.length),p.init(),_.push(p),oe.enabled===!0&&oe.isPresenting===!0){let se=y.xr.getDepthSensingMesh();se!==null&&hc(se,G,-1/0,y.sortObjects)}hc(A,G,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(X,$),he=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,he&&Ie.addToRenderList(p,A),this.info.render.frame++,Pe===!0&&ce.beginShadows();let Z=v.state.shadowsArray;Re.render(Z,A,G),Pe===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=p.opaque,W=p.transmissive;if(v.setupLights(),G.isArrayCamera){let se=G.cameras;if(W.length>0)for(let ve=0,Ee=se.length;ve<Ee;ve++){let Me=se[ve];Tu(J,W,A,Me)}he&&Ie.render(A);for(let ve=0,Ee=se.length;ve<Ee;ve++){let Me=se[ve];wu(p,A,Me,Me.viewport)}}else W.length>0&&Tu(J,W,A,G),he&&Ie.render(A),wu(p,A,G);R!==null&&E===0&&(We.updateMultisampleRenderTarget(R),We.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(y,A,G),pe.resetDefaultState(),x=-1,b=null,M.pop(),M.length>0?(v=M[M.length-1],Pe===!0&&ce.setGlobalState(y.clippingPlanes,v.state.camera)):v=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function hc(A,G,Z,J){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)v.pushLight(A),A.castShadow&&v.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||je.intersectsSprite(A)){J&&Fe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(te);let ve=q.update(A),Ee=A.material;Ee.visible&&p.push(A,ve,Ee,Z,Fe.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||je.intersectsObject(A))){let ve=q.update(A),Ee=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Fe.copy(A.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Fe.copy(ve.boundingSphere.center)),Fe.applyMatrix4(A.matrixWorld).applyMatrix4(te)),Array.isArray(Ee)){let Me=ve.groups;for(let Oe=0,Ve=Me.length;Oe<Ve;Oe++){let Ne=Me[Oe],tt=Ee[Ne.materialIndex];tt&&tt.visible&&p.push(A,ve,tt,Z,Fe.z,Ne)}}else Ee.visible&&p.push(A,ve,Ee,Z,Fe.z,null)}}let se=A.children;for(let ve=0,Ee=se.length;ve<Ee;ve++)hc(se[ve],G,Z,J)}function wu(A,G,Z,J){let W=A.opaque,se=A.transmissive,ve=A.transparent;v.setupLightsView(Z),Pe===!0&&ce.setGlobalState(y.clippingPlanes,Z),J&&ge.viewport(C.copy(J)),W.length>0&&Oa(W,G,Z),se.length>0&&Oa(se,G,Z),ve.length>0&&Oa(ve,G,Z),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Tu(A,G,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[J.id]===void 0&&(v.state.transmissionRenderTarget[J.id]=new kt(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?vs:Qn,minFilter:ui,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let se=v.state.transmissionRenderTarget[J.id],ve=J.viewport||C;se.setSize(ve.z*y.transmissionResolutionScale,ve.w*y.transmissionResolutionScale);let Ee=y.getRenderTarget(),Me=y.getActiveCubeFace(),Oe=y.getActiveMipmapLevel();y.setRenderTarget(se),y.getClearColor(z),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),he&&Ie.render(Z);let Ve=y.toneMapping;y.toneMapping=Ni;let Ne=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),v.setupLightsView(J),Pe===!0&&ce.setGlobalState(y.clippingPlanes,J),Oa(A,Z,J),We.updateMultisampleRenderTarget(se),We.updateRenderTargetMipmap(se),be.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let gt=0,Pt=G.length;gt<Pt;gt++){let wt=G[gt],_t=wt.object,ze=wt.geometry,At=wt.material,ct=wt.group;if(At.side===Lt&&_t.layers.test(J.layers)){let bn=At.side;At.side=en,At.needsUpdate=!0,Eu(_t,Z,J,ze,At,ct),At.side=bn,At.needsUpdate=!0,tt=!0}}tt===!0&&(We.updateMultisampleRenderTarget(se),We.updateRenderTargetMipmap(se))}y.setRenderTarget(Ee,Me,Oe),y.setClearColor(z,V),Ne!==void 0&&(J.viewport=Ne),y.toneMapping=Ve}function Oa(A,G,Z){let J=G.isScene===!0?G.overrideMaterial:null;for(let W=0,se=A.length;W<se;W++){let ve=A[W],Ee=ve.object,Me=ve.geometry,Oe=ve.group,Ve=ve.material;Ve.allowOverride===!0&&J!==null&&(Ve=J),Ee.layers.test(Z.layers)&&Eu(Ee,G,Z,Me,Ve,Oe)}}function Eu(A,G,Z,J,W,se){A.onBeforeRender(y,G,Z,J,W,se),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(y,G,Z,J,A,se),W.transparent===!0&&W.side===Lt&&W.forceSinglePass===!1?(W.side=en,W.needsUpdate=!0,y.renderBufferDirect(Z,G,J,W,A,se),W.side=$n,W.needsUpdate=!0,y.renderBufferDirect(Z,G,J,W,A,se),W.side=Lt):y.renderBufferDirect(Z,G,J,W,A,se),A.onAfterRender(y,G,Z,J,W,se)}function Ba(A,G,Z){G.isScene!==!0&&(G=Y);let J=we.get(A),W=v.state.lights,se=v.state.shadowsArray,ve=W.state.version,Ee=Q.getParameters(A,W.state,se,G,Z),Me=Q.getProgramCacheKey(Ee),Oe=J.programs;J.environment=A.isMeshStandardMaterial?G.environment:null,J.fog=G.fog,J.envMap=(A.isMeshStandardMaterial?St:Ut).get(A.envMap||J.environment),J.envMapRotation=J.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Oe===void 0&&(A.addEventListener("dispose",ne),Oe=new Map,J.programs=Oe);let Ve=Oe.get(Me);if(Ve!==void 0){if(J.currentProgram===Ve&&J.lightsStateVersion===ve)return Cu(A,Ee),Ve}else Ee.uniforms=Q.getUniforms(A),A.onBeforeCompile(Ee,y),Ve=Q.acquireProgram(Ee,Me),Oe.set(Me,Ve),J.uniforms=Ee.uniforms;let Ne=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ne.clippingPlanes=ce.uniform),Cu(A,Ee),J.needsLights=lm(A),J.lightsStateVersion=ve,J.needsLights&&(Ne.ambientLightColor.value=W.state.ambient,Ne.lightProbe.value=W.state.probe,Ne.directionalLights.value=W.state.directional,Ne.directionalLightShadows.value=W.state.directionalShadow,Ne.spotLights.value=W.state.spot,Ne.spotLightShadows.value=W.state.spotShadow,Ne.rectAreaLights.value=W.state.rectArea,Ne.ltc_1.value=W.state.rectAreaLTC1,Ne.ltc_2.value=W.state.rectAreaLTC2,Ne.pointLights.value=W.state.point,Ne.pointLightShadows.value=W.state.pointShadow,Ne.hemisphereLights.value=W.state.hemi,Ne.directionalShadowMap.value=W.state.directionalShadowMap,Ne.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ne.spotShadowMap.value=W.state.spotShadowMap,Ne.spotLightMatrix.value=W.state.spotLightMatrix,Ne.spotLightMap.value=W.state.spotLightMap,Ne.pointShadowMap.value=W.state.pointShadowMap,Ne.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=Ve,J.uniformsList=null,Ve}function Au(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=bs.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Cu(A,G){let Z=we.get(A);Z.outputColorSpace=G.outputColorSpace,Z.batching=G.batching,Z.batchingColor=G.batchingColor,Z.instancing=G.instancing,Z.instancingColor=G.instancingColor,Z.instancingMorph=G.instancingMorph,Z.skinning=G.skinning,Z.morphTargets=G.morphTargets,Z.morphNormals=G.morphNormals,Z.morphColors=G.morphColors,Z.morphTargetsCount=G.morphTargetsCount,Z.numClippingPlanes=G.numClippingPlanes,Z.numIntersection=G.numClipIntersection,Z.vertexAlphas=G.vertexAlphas,Z.vertexTangents=G.vertexTangents,Z.toneMapping=G.toneMapping}function am(A,G,Z,J,W){G.isScene!==!0&&(G=Y),We.resetTextureUnits();let se=G.fog,ve=J.isMeshStandardMaterial?G.environment:null,Ee=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:vr,Me=(J.isMeshStandardMaterial?St:Ut).get(J.envMap||ve),Oe=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ve=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ne=!!Z.morphAttributes.position,tt=!!Z.morphAttributes.normal,gt=!!Z.morphAttributes.color,Pt=Ni;J.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Pt=y.toneMapping);let wt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,_t=wt!==void 0?wt.length:0,ze=we.get(J),At=v.state.lights;if(Pe===!0&&(K===!0||A!==b)){let fn=A===b&&J.id===x;ce.setState(J,A,fn)}let ct=!1;J.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==At.state.version||ze.outputColorSpace!==Ee||W.isBatchedMesh&&ze.batching===!1||!W.isBatchedMesh&&ze.batching===!0||W.isBatchedMesh&&ze.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&ze.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&ze.instancing===!1||!W.isInstancedMesh&&ze.instancing===!0||W.isSkinnedMesh&&ze.skinning===!1||!W.isSkinnedMesh&&ze.skinning===!0||W.isInstancedMesh&&ze.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&ze.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&ze.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&ze.instancingMorph===!1&&W.morphTexture!==null||ze.envMap!==Me||J.fog===!0&&ze.fog!==se||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ce.numPlanes||ze.numIntersection!==ce.numIntersection)||ze.vertexAlphas!==Oe||ze.vertexTangents!==Ve||ze.morphTargets!==Ne||ze.morphNormals!==tt||ze.morphColors!==gt||ze.toneMapping!==Pt||ze.morphTargetsCount!==_t)&&(ct=!0):(ct=!0,ze.__version=J.version);let bn=ze.currentProgram;ct===!0&&(bn=Ba(J,G,W));let Hr=!1,Sn=!1,zs=!1,Ct=bn.getUniforms(),Fn=ze.uniforms;if(ge.useProgram(bn.program)&&(Hr=!0,Sn=!0,zs=!0),J.id!==x&&(x=J.id,Sn=!0),Hr||b!==A){ge.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ct.setValue(P,"projectionMatrix",A.projectionMatrix),Ct.setValue(P,"viewMatrix",A.matrixWorldInverse);let vn=Ct.map.cameraPosition;vn!==void 0&&vn.setValue(P,de.setFromMatrixPosition(A.matrixWorld)),me.logarithmicDepthBuffer&&Ct.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ct.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,Sn=!0,zs=!0)}if(W.isSkinnedMesh){Ct.setOptional(P,W,"bindMatrix"),Ct.setOptional(P,W,"bindMatrixInverse");let fn=W.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Ct.setValue(P,"boneTexture",fn.boneTexture,We))}W.isBatchedMesh&&(Ct.setOptional(P,W,"batchingTexture"),Ct.setValue(P,"batchingTexture",W._matricesTexture,We),Ct.setOptional(P,W,"batchingIdTexture"),Ct.setValue(P,"batchingIdTexture",W._indirectTexture,We),Ct.setOptional(P,W,"batchingColorTexture"),W._colorsTexture!==null&&Ct.setValue(P,"batchingColorTexture",W._colorsTexture,We));let Nn=Z.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&ae.update(W,Z,bn),(Sn||ze.receiveShadow!==W.receiveShadow)&&(ze.receiveShadow=W.receiveShadow,Ct.setValue(P,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Fn.envMap.value=Me,Fn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&G.environment!==null&&(Fn.envMapIntensity.value=G.environmentIntensity),Sn&&(Ct.setValue(P,"toneMappingExposure",y.toneMappingExposure),ze.needsLights&&om(Fn,zs),se&&J.fog===!0&&ie.refreshFogUniforms(Fn,se),ie.refreshMaterialUniforms(Fn,J,U,O,v.state.transmissionRenderTarget[A.id]),bs.upload(P,Au(ze),Fn,We)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(bs.upload(P,Au(ze),Fn,We),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ct.setValue(P,"center",W.center),Ct.setValue(P,"modelViewMatrix",W.modelViewMatrix),Ct.setValue(P,"normalMatrix",W.normalMatrix),Ct.setValue(P,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let fn=J.uniformsGroups;for(let vn=0,uc=fn.length;vn<uc;vn++){let cr=fn[vn];Ze.update(cr,bn),Ze.bind(cr,bn)}}return bn}function om(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function lm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,G,Z){let J=we.get(A);J.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),we.get(A.texture).__webglTexture=G,we.get(A.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){let Z=we.get(A);Z.__webglFramebuffer=G,Z.__useDefaultFramebuffer=G===void 0};let cm=P.createFramebuffer();this.setRenderTarget=function(A,G=0,Z=0){R=A,S=G,E=Z;let J=!0,W=null,se=!1,ve=!1;if(A){let Me=we.get(A);if(Me.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(P.FRAMEBUFFER,null),J=!1;else if(Me.__webglFramebuffer===void 0)We.setupRenderTarget(A);else if(Me.__hasExternalTextures)We.rebindTextures(A,we.get(A.texture).__webglTexture,we.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ne=A.depthTexture;if(Me.__boundDepthTexture!==Ne){if(Ne!==null&&we.has(Ne)&&(A.width!==Ne.image.width||A.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(A)}}let Oe=A.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(ve=!0);let Ve=we.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ve[G])?W=Ve[G][Z]:W=Ve[G],se=!0):A.samples>0&&We.useMultisampledRTT(A)===!1?W=we.get(A).__webglMultisampledFramebuffer:Array.isArray(Ve)?W=Ve[Z]:W=Ve,C.copy(A.viewport),F.copy(A.scissor),D=A.scissorTest}else C.copy(N).multiplyScalar(U).floor(),F.copy(ee).multiplyScalar(U).floor(),D=ye;if(Z!==0&&(W=cm),ge.bindFramebuffer(P.FRAMEBUFFER,W)&&J&&ge.drawBuffers(A,W),ge.viewport(C),ge.scissor(F),ge.setScissorTest(D),se){let Me=we.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+G,Me.__webglTexture,Z)}else if(ve){let Me=G;for(let Oe=0;Oe<A.textures.length;Oe++){let Ve=we.get(A.textures[Oe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Oe,Ve.__webglTexture,Z,Me)}}else if(A!==null&&Z!==0){let Me=we.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Me.__webglTexture,Z)}x=-1},this.readRenderTargetPixels=function(A,G,Z,J,W,se,ve,Ee=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=we.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ve!==void 0&&(Me=Me[ve]),Me){ge.bindFramebuffer(P.FRAMEBUFFER,Me);try{let Oe=A.textures[Ee],Ve=Oe.format,Ne=Oe.type;if(!me.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!me.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-J&&Z>=0&&Z<=A.height-W&&(A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ee),P.readPixels(G,Z,J,W,De.convert(Ve),De.convert(Ne),se))}finally{let Oe=R!==null?we.get(R).__webglFramebuffer:null;ge.bindFramebuffer(P.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(A,G,Z,J,W,se,ve,Ee=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=we.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ve!==void 0&&(Me=Me[ve]),Me)if(G>=0&&G<=A.width-J&&Z>=0&&Z<=A.height-W){ge.bindFramebuffer(P.FRAMEBUFFER,Me);let Oe=A.textures[Ee],Ve=Oe.format,Ne=Oe.type;if(!me.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!me.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,tt),P.bufferData(P.PIXEL_PACK_BUFFER,se.byteLength,P.STREAM_READ),A.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ee),P.readPixels(G,Z,J,W,De.convert(Ve),De.convert(Ne),0);let gt=R!==null?we.get(R).__webglFramebuffer:null;ge.bindFramebuffer(P.FRAMEBUFFER,gt);let Pt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await kf(P,Pt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,tt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,se),P.deleteBuffer(tt),P.deleteSync(Pt),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,Z=0){let J=Math.pow(2,-Z),W=Math.floor(A.image.width*J),se=Math.floor(A.image.height*J),ve=G!==null?G.x:0,Ee=G!==null?G.y:0;We.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,Z,0,0,ve,Ee,W,se),ge.unbindTexture()};let hm=P.createFramebuffer(),um=P.createFramebuffer();this.copyTextureToTexture=function(A,G,Z=null,J=null,W=0,se=null){se===null&&(W!==0?(as("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=W,W=0):se=0);let ve,Ee,Me,Oe,Ve,Ne,tt,gt,Pt,wt=A.isCompressedTexture?A.mipmaps[se]:A.image;if(Z!==null)ve=Z.max.x-Z.min.x,Ee=Z.max.y-Z.min.y,Me=Z.isBox3?Z.max.z-Z.min.z:1,Oe=Z.min.x,Ve=Z.min.y,Ne=Z.isBox3?Z.min.z:0;else{let Nn=Math.pow(2,-W);ve=Math.floor(wt.width*Nn),Ee=Math.floor(wt.height*Nn),A.isDataArrayTexture?Me=wt.depth:A.isData3DTexture?Me=Math.floor(wt.depth*Nn):Me=1,Oe=0,Ve=0,Ne=0}J!==null?(tt=J.x,gt=J.y,Pt=J.z):(tt=0,gt=0,Pt=0);let _t=De.convert(G.format),ze=De.convert(G.type),At;G.isData3DTexture?(We.setTexture3D(G,0),At=P.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(We.setTexture2DArray(G,0),At=P.TEXTURE_2D_ARRAY):(We.setTexture2D(G,0),At=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,G.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,G.unpackAlignment);let ct=P.getParameter(P.UNPACK_ROW_LENGTH),bn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Hr=P.getParameter(P.UNPACK_SKIP_PIXELS),Sn=P.getParameter(P.UNPACK_SKIP_ROWS),zs=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,wt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,wt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Oe),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ve),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ne);let Ct=A.isDataArrayTexture||A.isData3DTexture,Fn=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let Nn=we.get(A),fn=we.get(G),vn=we.get(Nn.__renderTarget),uc=we.get(fn.__renderTarget);ge.bindFramebuffer(P.READ_FRAMEBUFFER,vn.__webglFramebuffer),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,uc.__webglFramebuffer);for(let cr=0;cr<Me;cr++)Ct&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,we.get(A).__webglTexture,W,Ne+cr),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,we.get(G).__webglTexture,se,Pt+cr)),P.blitFramebuffer(Oe,Ve,ve,Ee,tt,gt,ve,Ee,P.DEPTH_BUFFER_BIT,P.NEAREST);ge.bindFramebuffer(P.READ_FRAMEBUFFER,null),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||we.has(A)){let Nn=we.get(A),fn=we.get(G);ge.bindFramebuffer(P.READ_FRAMEBUFFER,hm),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,um);for(let vn=0;vn<Me;vn++)Ct?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Nn.__webglTexture,W,Ne+vn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Nn.__webglTexture,W),Fn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,fn.__webglTexture,se,Pt+vn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,fn.__webglTexture,se),W!==0?P.blitFramebuffer(Oe,Ve,ve,Ee,tt,gt,ve,Ee,P.COLOR_BUFFER_BIT,P.NEAREST):Fn?P.copyTexSubImage3D(At,se,tt,gt,Pt+vn,Oe,Ve,ve,Ee):P.copyTexSubImage2D(At,se,tt,gt,Oe,Ve,ve,Ee);ge.bindFramebuffer(P.READ_FRAMEBUFFER,null),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Fn?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(At,se,tt,gt,Pt,ve,Ee,Me,_t,ze,wt.data):G.isCompressedArrayTexture?P.compressedTexSubImage3D(At,se,tt,gt,Pt,ve,Ee,Me,_t,wt.data):P.texSubImage3D(At,se,tt,gt,Pt,ve,Ee,Me,_t,ze,wt):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,se,tt,gt,ve,Ee,_t,ze,wt.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,se,tt,gt,wt.width,wt.height,_t,wt.data):P.texSubImage2D(P.TEXTURE_2D,se,tt,gt,ve,Ee,_t,ze,wt);P.pixelStorei(P.UNPACK_ROW_LENGTH,ct),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,bn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Hr),P.pixelStorei(P.UNPACK_SKIP_ROWS,Sn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,zs),se===0&&G.generateMipmaps&&P.generateMipmap(At),ge.unbindTexture()},this.initRenderTarget=function(A){we.get(A).__webglFramebuffer===void 0&&We.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?We.setTextureCube(A,0):A.isData3DTexture?We.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?We.setTexture2DArray(A,0):We.setTexture2D(A,0),ge.unbindTexture()},this.resetState=function(){S=0,E=0,R=null,ge.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var xd=`uniform sampler2D tileAtlas;
uniform sampler2D daySky;
uniform sampler2D eveningSky;
uniform sampler2D depthNear;
uniform sampler2D depthFar;
uniform mat4 shadowNear;
uniform mat4 shadowFar;
uniform vec3 sunlight;
uniform vec3 atmosphere;
uniform vec3 sunDir;
uniform vec3 skyLight;
uniform float night;
uniform float golden;
uniform float elapsed;
uniform float horizon;
uniform float shadowScale;
uniform float vis;
uniform float exposure;
uniform sampler2D illuminance;
uniform float beneath;
vec3 spill(vec2 at){
   vec2 b=(at-vec2(1352.,4640.))/vec2(440.,1600.);
   if(night<.001||min(b.x,b.y)<0.||max(b.x,b.y)>1.)return vec3(0.);
   return texture2D(illuminance,b).rgb*night;
}
const float PI=3.14159265;
const vec3 LUMA=vec3(.299,.587,.114);
float sat(float x){return clamp(x,0.,1.);}
float hash2(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*.1031);
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 v){
 vec2 p=floor(v),f=fract(v);
 f=f*f*(3.-2.*f);
 return mix(mix(hash2(p),hash2(p+vec2(1,0)),f.x),mix(hash2(p+vec2(0,1)),hash2(p+vec2(1,1)),f.x),f.y);
}
vec3 texel(float i,vec2 uv){
 vec2 grid=vec2(4.,3.);
 vec2 p=vec2(mod(i,4.),floor(i/4.));
 vec2 loc=(p+fract(uv)*.995+.0025)/grid;
 vec2 m=uv/grid;
 return textureGrad(tileAtlas,vec2(loc.x,1.-loc.y),dFdx(m),dFdy(m)).rgb;
}
float gray(float i,vec2 coord){return dot(texel(i,coord),LUMA);}
float shadowFilter(sampler2D tex,vec3 uv,float stepSize,float bias){
 float z=uv.z-bias;
 vec2 offset=vec2(stepSize,.375*stepSize);
 float s=0.;
 s+=step(z,texture2D(tex,uv.xy).r)*.28;
 s+=step(z,texture2D(tex,uv.xy+offset).r)*.18;
 s+=step(z,texture2D(tex,uv.xy-offset).r)*.18;
 s+=step(z,texture2D(tex,uv.xy+vec2(-offset.y,offset.x)).r)*.18;
 s+=step(z,texture2D(tex,uv.xy+vec2(offset.y,-offset.x)).r)*.18;
 return s;
}
float shadowAt(vec3 p,vec3 n){
 if(shadowScale<.1)return .95;
 vec3 pos=p+n*.047*shadowScale;
 vec3 uv=(shadowNear*vec4(pos,1.)).xyz*.5+.5;
 float nearEdge=max(abs(uv.x-.5),abs(uv.y-.5));
 float nearS=1.;
 if(nearEdge<.497) {
   nearS=shadowFilter(depthNear,uv,.00036*shadowScale,.00012*shadowScale);
   if(nearEdge<.43)return nearS;
 }
 vec3 farUV=(shadowFar*vec4(p+n*.32,1.)).xyz*.5+.5;
 float farEdge=max(abs(farUV.x-.5),abs(farUV.y-.5));
 float farS=1.;
 if(farEdge<.498)farS=mix(shadowFilter(depthFar,farUV,.00049,.00029),.94,smoothstep(.412,.495,farEdge));
 return mix(nearS,farS,smoothstep(.43,.496,nearEdge));
}
vec3 skyColor(vec3 dir){
 float a=atan(dir.x,dir.z)-atan(sunDir.x,sunDir.z);
 float u=a*.15915494+.597;
 float v=asin(clamp(dir.y,0.,1.))*.63661977;
 // Preserve continuous mip gradients where longitude wraps across the sky.
 vec2 coord=vec2(u,max(.004,v));
 vec2 dx=dFdx(coord),dy=dFdy(coord);
 dx.x-=floor(dx.x+.5);dy.x-=floor(dy.x+.5);
 vec3 c=textureGrad(daySky,coord,dx,dy).rgb;
 vec3 sunset=textureGrad(eveningSky,coord,dx,dy).rgb;
 vec3 warm=mix(c*vec3(.91,.79,.755),sunset,.85);
 c=mix(c,warm,golden);
 float rim=smoothstep(.001,.22,dir.y);
 c=mix(atmosphere,c,rim);
 float sun=sat(dot(dir,sunDir));
 vec3 nightSky=mix(vec3(.132,.198,.322),vec3(.026,.056,.135),smoothstep(-.03,.45,dir.y));
 nightSky+=max(c.r-.503,0.)*vec3(.093,.149,.241);
 vec2 festivalRange=max(abs(cameraPosition.xz-vec2(1572.,5450.))-vec2(177.,691.),vec2(0.));
 float warmSky=1.-smoothstep(.0,515.,length(festivalRange));
 nightSky+=vec3(.128,.053,.032)*warmSky*exp(-max(.0,dir.y)*6.7)*(.65+.418*c.r);
 c=mix(c,nightSky,night);
 c+=vec3(1.,.84,.64)*pow(sun,440.)*.34*(1.-night);
 if(night>.45){
    float star=hash2(floor(dir.xz*1900.));
    c+=vec3(.48,.53,.7)*smoothstep(.9995,.99999,star)*night*smoothstep(.05,.55,dir.y);
 }
 return c;
}
vec3 haze(vec3 color,vec3 p){
 float d=length(p-cameraPosition);
 float sun=sat(dot(normalize(p-cameraPosition),sunDir));
 float level=clamp(exp(-.0015*max(0.,(p.y+cameraPosition.y)*.5-65.)),.46,1.);
 float farView=smoothstep(62.,246.,cameraPosition.y);
 float f=1.-exp(-pow(d/vis,1.11)*level*mix(1.,.72,farView));
 f=max(f,smoothstep(horizon*.78,horizon*1.01,d));
 vec3 mist=atmosphere+vec3(.13,.092,.046)*pow(sun,7.)*(1.-night);
 return mix(color,mist,sat(f));
}
vec3 lighting(vec3 base,vec3 p,vec3 n,float shadow,float ao){
 float nl=max(dot(n,sunDir),0.);
 vec3 amb=skyLight*(.83+.17*n.y+.056*n.x);
 vec3 bounce=vec3(.075,.05,.025)*(1.-night)*max(0.,-n.y);
 vec3 factor=(amb+bounce)*ao+sunlight*(nl*shadow);
 return base*factor;
}
vec4 outputColor(vec3 c){
 c*=exposure;
 c=mix(c,1.-.165*exp((.835-c)*6.1),step(.835,c));
 c=clamp(c,0.,1.);
 c=mix(vec3(dot(c,LUMA)),c,1.07);
 return vec4(c,1.);
}

`;var Eh=`#ifdef MOVING_VEHICLE
varying float opacityFromRoad;
#endif
varying vec3 P;
varying vec3 eyeSpace;
varying vec3 C;
varying vec2 V;
varying float K;
uniform samplerCube localEnv;
uniform float inProbe;
float line(float x,float w){
 float a=max(fwidth(x)*.56,.001);
 return 1.-smoothstep(w-a,w+a,abs(fract(x+.5)-.5));
}
float frame(float v,float lo,float hi){
 float a=max(.005,fwidth(v)*.7);
 return smoothstep(lo-a,lo+a,v)*(1.-smoothstep(hi-a,hi+a,v));
}
vec3 facade(float k,vec2 v,vec3 n,vec3 eye,vec3 col,float d,out vec3 glow){
  vec2 xy=v;
  float large=step(22.,k);
  bool glass=k>22.5&&k<23.5;
  vec2 cell=vec2(glass?1.67:mix(2.92,3.63,large),glass?3.67:3.24);
  if(k==25.||k==26.)cell=vec2(2.,3.31);
  vec2 f=fract(xy/cell),id=floor(xy/cell);
  float variant=hash2(floor(col.xy*173.+col.z*21.)+vec2(17.,8.));
  float a=hash2(id+vec2(12.3,44.9)+variant*55.),b=hash2(id+7.33+variant*47.);
  float shutter=hash2(floor(id*vec2(.342,.999))+floor(variant*82.));
  vec2 hi=glass?vec2(.955,.91):vec2(.813+.1*large,.859);
  vec2 lo=glass?vec2(.045,.035):vec2(.18-.095*large,.316-.066*large);
  if(k==21.)lo.x=.108;
  if(k==25.){lo.y=.325;hi.y=.825;}
  float win=frame(f.x,lo.x,hi.x)*frame(f.y,lo.y,hi.y);
  float panel=frame(f.x,.065,.935)*frame(f.y,.035,.931);
  if(glass)win=max(win,1.-.41*line(f.y,.108));
  float metal=line(f.x*2.,.021)+line(f.y-.703,.022);
  vec3 glassCol=mix(vec3(.101,.152,.179),vec3(.233,.355,.432),b);
  if(glass)glassCol=mix(vec3(.142,.263,.341),vec3(.364,.469,.523),(.72*variant+.29*b));
  else col=mix(col,vec3(.512,.414,.357),.367*step(variant,.295));
  vec3 reflectDir=reflect(-eye,n);
  glassCol+=vec3(.16,.18,.21)*sat(.76+reflectDir.y*.94)*(.68+.32*noise(P.xy*.22+P.yz*.2));
  if(a>.63&&!glass){
    glassCol=mix(glassCol,vec3(.66,.632,.571),frame(f.x,.2,a-.1)*.76);
  }
  if(glass){
    float edge=pow(1.-abs(dot(n,eye)),2.1);
    glassCol=mix(glassCol,skyColor(reflectDir)*vec3(.77,.89,.97),(.329+.44*edge)*smoothstep(-.37,.39,reflectDir.y));
    glassCol*=.82+.18*shutter+.054*hash2(floor(id*vec2(.137,.3)));
  }
  glassCol*=.83+.17*(1.-smoothstep(.33,hi.y,f.y));
  glassCol=mix(glassCol,glass?vec3(.18,.237,.235):vec3(.465,.469,.451),.76*sat(metal));
  float worn=gray(2.,v*.106);
  col*=.84+.34*worn;
  col*=1.-.127*line(f.y,.038)-.059*line(f.x,.01);
  col*=1.-.147*frame(f.x,lo.x-.03,hi.x+.03)*frame(f.y,lo.y-.07,lo.y+.025);
  col+=vec3(.092)*frame(f.y,lo.y-.044,lo.y)*frame(f.x,lo.x-.028,hi.x+.028);
  if(k<=21.&&d<370.){
    float ac=frame(f.x,.017,.22)*frame(f.y,.186,.354)*step(.54,a);
    float vents=step(.028,length((f-vec2(.119,.27))*vec2(.7,1.)));
    col=mix(col,mix(vec3(.27),vec3(.76,.73,.67),vents),ac);
  }
  if(k==22.)col*=.95+.05*panel;
  if(k==26.)col=mix(col,vec3(.58,.133,.079),line(f.x,.062));
  float nearWin=1.-smoothstep(540.,1710.,d);
  if(k<=22.){
    float bay=frame(fract(xy.x/(4.*cell.x)),.265,.72);
    float colour=step(variant,.499)*smoothstep(9.,15.,v.y);
    col*=1.-.224*bay*colour;
    col*=.96+.045*step(.64,shutter);
  }
  vec3 finalColor=mix(col,glassCol,mix(glass?.81:.305,win,nearWin));
  if(glass)finalColor*=.78+.195*frame(f.y,.156,.944)+.05*a;
  float lightOn=step(.651+.056*large,.56*a+.44*shutter);
  glow=vec3(1.,.698,.374)*win*lightOn*(.3+.56*b);
  if(b>.71)glow=vec3(.58,.774,.92)*win*lightOn*.74;
  if(v.y<3.8&&k<25.){
    float bottom=smoothstep(.05,.35,v.y);
    finalColor*=.64+.36*bottom;
    if(v.y>2.36&&v.y<3.48&&k>=21.){
      vec3 awning=mix(vec3(.54,.115,.09),vec3(.12,.24,.27),step(.53,variant));
      finalColor=mix(finalColor,awning,.82);
      glow+=awning*.26;
    }
  }
  return finalColor;
}
void main(){
  vec3 n=normalize(cross(dFdx(eyeSpace),dFdy(eyeSpace)));
  vec3 eye=normalize(cameraPosition-P);
  float d=length(cameraPosition-P);
  float k=floor(K+.5);
  vec3 co=C,em=vec3(0.);
  float spec=.0,rough=38.,ao=1.;
  vec2 plane=abs(n.y)>.685?P.xz:vec2(dot(P.xz,normalize(vec2(n.z,-n.x)+.00001)),P.y);
  float shadow=shadowAt(P,n);
  if(k<14.5){
    if(k==1.||k==10.){
      float s=gray(k==1.?9.:5.,plane*(k==1.?vec2(.235,.314):vec2(.295,.368)));
      float patina=gray(2.,plane*.105);
      float grain=gray(7.,plane*.11);
      co*=.86+1.09*(s-(k==1.?.435:.59))+.43*patina+.23*(grain-.36);
      co*=.84+.16*smoothstep(0.,4.8,P.y);
    }else if(k==2.){
      vec2 q=V;
      if(abs(V.x)+abs(V.y)<.00001)q=P.xz;
      float seam=line(q.x*3.75,.13);
      float row=line(q.y*3.42,.041);
      float profile=sin(q.x*23.562);
      float tile=hash2(floor(q*vec2(3.75,3.42)));
      float nearF=(1.-smoothstep(45.,238.,d));
      co=mix(co,vec3(dot(co,LUMA)),.12);co*=(.955+(.206*profile+.165*seam-.189*row+.09*(tile-.5))*nearF);
      co*=.84+.295*gray(2.,P.xz*.095);
      spec=.116+.146*seam*nearF;rough=24.;
    }else if(k==3.||k==7.||k==9.){
      co*=.775+.49*gray(k==3.?1.:2.,plane*(k==3.?.148:.34));
      vec2 bowl=P.xz-vec2(6968.,-12982.);
      if(k==3.&&length(bowl)<208.){
        float r=length(bowl*vec2(1.,.9231));
        float a=atan(bowl.x,bowl.y)*8.9127;
        float joint=line(a,.014);
        float band=frame(fract((r+5.)*.106),.172,.43);
        co*=.955+.041*cos(r*.92)-.106*joint-.082*band-.077*line(r*.108,.035);
        co*=.82+.18*smoothstep(138.,148.,r);
      }
    }else if(k==4.||k==11.){
      vec2 q=plane;
      float a=line(q.x*1.15,.049),b=line(q.y*1.26,.039);
      float glass=1.-max(a,b);
      float slat=max(line(q.x*6.9,.084),line(q.y*6.35,.084));
      co=mix(co*vec3(.37,.52,.64),co*1.53,max(max(a,b),slat*.72));
      em=vec3(.91,.489,.155)*glass*(1.-slat*.84)*.78;
    }else if(k==5.){
      spec=.64;rough=22.;co*=1.09;
      em=C*.47;
    }else if(k==6.){
      em=vec3(1.,.19,.035)*1.38;
      co*=1.22;
    }else if(k==8.){
      vec2 p=plane*vec2(.97,2.2);
      float pattern=max(line(p.y,.064),line(p.x,.035));
      float diamond=abs(fract(p.x+.5)-.5)+abs(fract(p.y+.5)-.5);
      co=mix(co,vec3(.928,.665,.281),max(line(diamond+.67,.037),pattern)*.8);
    }else if(k==12.){
      co=mix(co,vec3(.831,.586,.277),line(V.x*4.,.28)*step(.24,V.y));
    }else if(k==13.)spec=.4;
    if(k!=6.&&k!=5.&&k!=0.){
      float accent=step(.07,C.r-C.g);
      vec3 wash=vec3(1.,.561,.225)*(.23+.95*accent)*(.42+.56*C.r);
      em+=wash*(.65+.35*max(n.y,0.));
      if(k==2.)em=.24*em+co*vec3(.39,.45,.42);
      if(k==1.||k==7.||k==10.)em+=vec3(.365,.197,.046)*smoothstep(0.,4.,P.y);
    }
  }else if(k>=20.&&k<=26.){
    co=facade(k,V,n,eye,C,d,em);
    ao=.71+.29*smoothstep(0.,6.,P.y);
    spec=k==23.?.29:.034;
  }else if(k==30.||k==31.){
    float weather=gray(2.,P.xz*.067);
    co*=.75+.45*weather;
    co*=.93+.12*noise(P.xz*.6);
    if(k==31.)co*=.88+.12*line(plane.x*3.1,.24);
    if(k==30.){
       vec2 slab=plane*vec2(.261,.37);
       co*=1.-.128*max(line(slab.x,.008),line(slab.y,.011));
       co*=.844+.216*noise(plane*.11)+.045*hash2(floor(slab));
    }
  }else if(k==67.){
    float slats=line(plane.y*5.4,.17),seam=line(plane.x*.41,.03);
    co*=.849+.09*slats-.246*seam-.128*line(plane.y*.64,.093);
    spec=.13;
  }else if(k==32.){
    co*=.68+1.12*gray(9.,plane*.155);
    em+=vec3(.38,.191,.065)*(.28+.45*sin(P.x*.35+P.z*.21))*(1.-sat(P.y/15.));
  }else if(k==33.){
    co*=.78+.59*gray(1.,P.xz*.22);
  }else if(k==34.){
    em=co*1.25;
  }else if(k==35.){
    co*=.87+.29*noise(P.xz*1.72);
  }else if(k==36.){
    spec=.41; rough=42.;
  }else if(k==37.){
    co+=vec3(.13,.167,.225)*sat(n.y+.26);
    spec=.54;
  }else if(k==38.){
    co*=.87+.42*gray(2.,plane*.215);
  }else if(k==41.||k==42.){
    float grain=hash2(floor((P.xz+P.y*.373)*13.));
    float shadeLeaf=(.84+.35*gray(3.,plane*.821))*(.79+.333*grain);
    co*=shadeLeaf;
    if(k==42.){
      co=mix(co,vec3(.207,.241,.082),step(grain,.225)*.64);
      em=co*vec3(.278,.191,.162);
    }
    ao=.8+.2*sat(P.y/2.);
  }else if(k==46.){
    co*=.924+.15*noise(P.xy*2.);
    em=co*.28;
    ao=1.22;
  }else if(k==51.||k==58.){
    if(k==51.){
      vec2 tile=plane/vec2(2.46,3.41);
      vec3 refl=reflect(-eye,n);
      float trim=sat(line(tile.x,.037)+line(tile.y,.049));
      vec3 env=skyColor(refl)*(.57+.32*max(0.,refl.y));
      co=mix(C*.79,mix(env,vec3(.56,.62,.64),trim),.494);
      co*=.81+.316*hash2(floor(tile));
      em=mix(vec3(.28,.74,.93),vec3(.97,.709,.32),step(.61,hash2(floor(tile*.37))))*(.48-.28*trim);
      spec=.31;rough=54.;
    }else{
      co*=.872+.28*gray(2.,plane*.34);
      spec=.223;rough=18.;
    }
  }else if(k==52.||k==53.){
    float joints=.054*line(plane.x*.526,.012)+.062*line(plane.y*.169,.018);
    co*=.66+.111*gray(2.,plane*.161)-joints;
    if(k==53.){
       float holes=smoothstep(.16,.39,length(fract(plane*vec2(15.,12.))-.5));
       co*=.89+.035*line(P.y*2.36,.22)+.125*mix(holes,.74,smoothstep(8.,31.,d));
    }
    float angle=atan(P.x-6968.,P.z+12982.);
    vec2 deltaBowl=P.xz-vec2(6968.,-12982.);
    if(k==52.&&length(deltaBowl)<183.){
      // Longitudinal ribs and slight soiling at the membrane joints.
      vec2 localBowl=deltaBowl+vec2(deltaBowl.y,-deltaBowl.x)*.01;
      float radius=length(localBowl*vec2(1.,.9));
      float side=mix(.8415,.9407,sat((radius-92.)/59.));
      float u=atan(localBowl.x,localBowl.y*side)*4.456338;
      float radial=length(localBowl*vec2(1.,side));
      float edge=line(u+.5,.018);
      float rib=line(4.*u,.028);
      float runoff=gray(2.,vec2(u*6.1,radial*.056))-.5;
      co*=.974+.041*cos(u*6.283185)+.155*runoff-.108*edge-.034*rib;
      co*=1.-.112*line((radial-97.)/13.4,.014);
    }
    float a=.5+.5*cos(angle*7.+elapsed*.31+P.y*.036);
    float band=.5+.5*sin(angle*14.+elapsed*.361);
    vec3 light=mix(vec3(.159,.566,.97),vec3(1.,.542,.247),smoothstep(.17,.96,a));
    if(P.x>7190.)light=mix(vec3(.255,.732,.89),vec3(.765,.328,.506),band*.47);
    em+=light*(.72+.23*band)*co+vec3(.057,.052,.026);
    spec=.094;rough=22.;
  }else if(k==54.){
    float a=atan(P.x-6968.,P.z+12982.)*162.;
    float h=hash2(vec2(floor(a),floor(P.y*2.17)));
    co=mix(co,vec3(.797,.777,.671),step(.806,h)*.78);
    co*=.79+.216*n.y+.067*h-.31*line(a,.063);
    em=co*.68;
  }else if(k==55.||k==56.){
    co*=.7+.727*gray(k==55.?3.:0.,plane*.138);
    em=co*.72;
  }else if(k==57.){
    em=co*1.53;
  }else if(k>=60.&&k<65.){
    vec2 uv=V;
    if(abs(uv.x)+abs(uv.y)<.0001)uv=plane;
    vec2 cell=uv/vec2(k==62.?1.843:k==61.?1.672:1.574,k==63.?4.97:k==61.?4.552:4.294);
    vec2 id=floor(cell);
    float r=hash2(id+floor(dot(n.xz,vec2(6.2,5.28))));
    float suite=hash2(floor(cell*vec2(.29,1.))+.72);
    vec3 dir=reflect(-eye,n);
    dir=normalize(dir+vec3(r-.5,suite-.5,.012)*.013);
    float fres=pow(1.-abs(dot(n,eye)),2.6);
    vec3 sky=skyColor(dir);
    float lower=1.-smoothstep(-.49,.215,dir.y);
    vec3 env=mix(sky,vec3(.243,.275,.302),lower);
    if(inProbe>.5){
      vec3 probe=textureCube(localEnv,dir).rgb;
      env=mix(env,probe,.41+.56*lower);
    }
    float blind=step(.681,r)*frame(fract(cell.y),.51,.91);
    vec3 reflected=env*mix(vec3(.805,.907,1.),vec3(.541,.889,.99),step(60.9,k)*step(k,61.1));
    co=mix(co*vec3(.29,.414,.53),reflected,.512+.306*fres);
    co*=.884+.098*r+.092*suite;
    co+=vec3(.089,.075,.058)*blind;
    float post=line(cell.x,k==62.?.057:.023);
    float band=line(cell.y,.105);
    vec3 metal=vec3(.299,.348,.369);
    if(k==62.)metal=vec3(.566,.586,.574);
    co=mix(co,co*.63+metal*.34,band);
    co=mix(co,metal,.94*post);
    co*=1.-.167*line(cell.y-.124,.019)-.25*line(cell.y-.86,.009);
    if(k==64.){
      co=mix(co,vec3(.475,.515,.535),.245);
      co*=.928+.133*line(uv.y*2.5,.27);
    }
    vec3 indoor=mix(vec3(1.,.791,.498),vec3(.688,.845,1.),smoothstep(.16,.79,r));
    if(k==63.)indoor=vec3(1.,.655,.335);
    float on=step(k==63.?.34:.715,suite);
    em=indoor*(.27+.414*r)*on*frame(fract(cell.y),.184,.865)*(1.-post*.918);
    em+=env*.32;
    float center=(P.y-20.)/319.;
    if(k==60.||k==61.){
      float t=sin(P.y*.043-.66*elapsed+P.z*.019+P.x*.011);
      vec3 panel=mix(vec3(.021,.182,.52),vec3(.163,.536,.785),.5+.5*t);
      em=mix(em,panel*(.497+.283*post+.096*band+.093*r),k==60.?.653:.461);
    }
    if(k==64.)em=co*.52;
    ao=.881+.27*fres;spec=.23;rough=74.;
  }else if(k==65.){
     spec=.29;rough=33.;
     em=co*.19;
  }
  vec3 lit=lighting(co,P,n,shadow,ao);
  // Vertical curtain walls reflect incident sky radiance even on their shaded side.
  if(k>=60.&&k<65.)lit=mix(lit,co*1.13,(.64-.15*max(0.,dot(sunDir,n)))*(1.-night));
  if(spec>.001){
    lit+=sunlight*spec*shadow*pow(max(0.,dot(n,normalize(eye+sunDir))),rough);
    lit+=vec3(.112,.168,.235)*spec*pow(1.-sat(dot(n,eye)),3.)*(1.-night);
  }
  if(k==0.&&C.g<C.r*.53&&P.y>6.)em=vec3(.492,.135,.043);
  if(k==0.&&C.g>C.r*1.13&&P.y>12.)em=co*vec3(.491,.392,.253);
  // The southern view down the promenade terminates at the pagoda. Model
  // reflected amber uplight from each projecting cornice and a dim brick face.
  vec2 goose=abs(P.xz-vec2(1573.7,4571.9));
  float frontage=max(goose.x,goose.y);
  if(k<14.5&&night>.01&&frontage<24.){
     float h=P.y;
     float edge=min(goose.x,goose.y);
     float base=h<13.97?4.12:h<21.69?13.97:h<29.17?21.69:h<36.44?29.17:h<43.52?36.44:h<50.49?43.52:50.49;
     float span=h<13.97?9.85:h<21.69?7.72:h<29.17?7.48:h<36.44?7.27:h<43.52?7.08:h<50.49?6.97:9.25;
     float stepHeight=h-base;
     float cornice=span-(h<50.49?1.94:4.08);
     float t=sat(stepHeight/cornice);
     vec3 warm=vec3(1.,.616,.284);
     if(k==10.){
       float archBeam=exp(-edge*edge/3.26-abs(stepHeight-cornice+.06)*1.43);
       float bricks=gray(5.,plane*vec2(.245,.332));
       float flicker=.71+.25*noise(plane*.224)+.283*bricks;
       float key=.274+.111*n.z+.082*n.x+.089*(1.-t);
       float accent=.173*pow(t,3.)+.056*pow(.5+.5*cos(edge*2.337),2.);
       float outside=step(cornice,stepHeight);
       float horizontal=smoothstep(.12,.61,abs(n.y));
       float shade=(key+accent)*mix(1.,.462,outside)*mix(1.,.43,horizontal);
       em=warm*(.35*co+.59)*shade*flicker+vec3(.393,.318,.119)*archBeam;
       if(h>59.65)em=warm*vec3(.553,.522,.386)*(.85+.31*n.x);
       em*=1.+.494*smoothstep(270.,910.,d);
     }else if(k==0.&&C.r<.174&&h>4.12&&edge<1.2){
       em=vec3(.98,.708,.224)*(.59+.594*exp(-stepHeight*stepHeight*.55));
     }else if(h<4.45){
       float apron=.153+.212*exp(-abs(frontage-13.)*.262);
       em=co*warm*apron;
     }
  }else if(k<14.5&&night>.01&&frontage<208.&&abs(P.x-1574.)<112.){
     if(k==2.)em=mix(em,vec3(.232,.129,.066),.473);
     if(k==1.||k==3.||k==7.)em*=.433;
     if(k==4.||k==11.)em*=.716;
  }
  lit+=em*(night+.11*golden);
  gl_FragColor=outputColor(haze(lit,P));
  #ifdef MOVING_VEHICLE
    gl_FragColor.a=opacityFromRoad;
  #endif
}

`;var yd=`// Tang Revival timber, clay tiles, shopfronts, cast bronze and festival lighting.
varying vec3 P;
varying vec3 eyeSpace;
varying vec3 C;
varying vec2 V;
varying float K;
uniform sampler2D river;
uniform sampler2D silk;
uniform float hasRiver;
uniform vec2 screen;

float rule(float x,float w){
  float a=max(.001,fwidth(x)*.57);
  return (1.-smoothstep(w-a,w+a,abs(fract(x+.5)-.5)))*(1.-smoothstep(.64,1.28,a));
}
float threshold(float x,float w){
  float a=max(.001,fwidth(x)*.65);
  return 1.-smoothstep(w-a,w+a,abs(x));
}
vec3 groundRefl(vec2 offset){
   if(hasRiver<.5||beneath>.5)return atmosphere;
   vec2 uv=gl_FragCoord.xy/screen;
   uv.y=1.-uv.y;
   vec2 size=vec2(.0024,.0046);
   uv+=offset;
   vec3 c=texture2D(river,uv).rgb*.42;
   c+=(texture2D(river,uv+size).rgb+texture2D(river,uv-size).rgb)*.18;
   size=vec2(-.003,.0093);
   c+=(texture2D(river,uv+size).rgb+texture2D(river,uv-size).rgb)*.11;
   return c;
}
vec3 shopfront(vec2 q,float k,vec3 n,vec3 eye,vec3 paint,out vec3 em){
    vec2 st=q*vec2(.556,.249)+vec2(.857,.0321);
    vec2 id=floor(st);
    float h=hash2(id+floor(P.xz*.009));
    float b=hash2(floor(vec2(st.x*.25,st.y)));
    vec2 uv=fract(st);
    float edge=rule(st.x,.044)+rule(st.y,.068);
    float lintel=rule(st.y-.77,.046);
    float shade=smoothstep(.63,.92,uv.y);
    float transom=step(.76,uv.y)*rule(st.x*6.,.085);
    float screen=sat(edge+lintel+transom);
    vec3 env=skyColor(reflect(-eye,n));
    vec3 glass=mix(vec3(.124,.149,.154),env*.493,.42+.26*h);
    vec3 warm=mix(vec3(1.,.569,.281),vec3(.977,.854,.724),b);
    // Interior transoms and fretwork are world anchored. A shallow parallax
    // shift separates the room lights behind the actual structural posts.
    vec2 projection=vec2(dot(eye.xz,vec2(n.z,-n.x)),eye.y)/max(.28,dot(n,eye));
    vec2 shelf=st+projection*vec2(.435,.25);
    float shelves=rule(shelf.y*6.,.094)*step(.62,h);
    float divider=rule(shelf.x*.55,.105);
    float ceiling=smoothstep(.25,.68,fract(shelf.y))*step(.35,h);
    float fixtures=.41*ceiling*rule(shelf.x*2.,.045)+.115*rule(shelf.y*3.,.091);
    float light=(.31+.37*h+.24*b)*(.941-.24*divider-.181*shelves)+fixtures;
    vec3 interior=warm*(light+.141*shade);
    if(k==83.){
       vec2 f=q*vec2(3.59,3.63);
       float lattice=sat(rule(f.x,.071)+rule(f.y,.068)+rule(st.x*2.,.045));
       screen=sat(.803*screen+.58*lattice+.34*rule(st.y*2.,.063));
       interior=mix(interior,vec3(.983,.613,.242),.34);
       glass=mix(glass,paint,.36);
    }
    em=mix(interior,paint*vec3(.55,.32,.16),screen);
    return mix(glass+paint*.113,paint*.91,screen);
}
vec3 silkColumn(vec2 uv){
   // Scrolling gilded spiral and wave motifs on a red cylindrical LED matrix.
   float phi=uv.x*6.2831853;
   float y=uv.y*13.04;
   float z=phi*2.+y*1.435+elapsed*.326;
   float ebb=sin(phi*3.-elapsed*.757)*.235+sin(phi*7.+elapsed*.293)*.179;
   float crest=y-ebb;
   vec3 red=mix(vec3(.68,.042,.021),vec3(1.14,.177,.021),.5+.5*sin(z*.51));
   float wave=rule((y-.55*ebb)*1.71+.258*sin(phi*2.+y*2.-elapsed*.34),.076);
   vec3 sea=mix(vec3(.046,.244,.676),vec3(.365,.736,.959),.5+.5*sin(z));
   sea+=vec3(.78,.774,.636)*wave;
   vec3 lamp=mix(sea,red,smoothstep(2.6,2.85,crest));
   float strip=sin(z)+.421*sin(phi*4.-y*.864+elapsed*.292);
   float spine=smoothstep(.519,.781,strip)*smoothstep(1.36,3.11,y);
   float scale=rule(uv.x*14.+.63*sin(7.*y+phi*3.),.127);
   vec3 gold=mix(vec3(1.,.638,.039),vec3(1.,.941,.62),scale);
   lamp=mix(lamp,gold,spine*(.51+.36*scale));
   lamp+=vec3(.47,.568,.48)*threshold(crest-2.676,.128);
   vec3 scroll=texture2D(silk,vec2(uv.x*2.+elapsed*.014,.004+.992*uv.y)).rgb;
   float shimmer=.93+.107*pow(max(0.,cos(y*.773-elapsed*.736)),6.);
   return mix(lamp,scroll*1.098,.842)*shimmer*(.966+.034*sin(y*147.));
}
void main(){
  vec3 n=normalize(cross(dFdx(eyeSpace),dFdy(eyeSpace)));
  float k=floor(K+.5);
  if(beneath>.5&&(k==88.||k==92.))discard;
  vec3 eye=normalize(-eyeSpace);
  float d=length(eyeSpace);
  vec2 plane=abs(n.y)>.75?P.xz:vec2(dot(P.xz,normalize(vec2(n.z,-n.x)+.00001)),P.y);
  vec3 co=C,em=vec3(0.);
  float shadow=shadowAt(P,n);
  float ao=.974;
  float spec=.029;
  float rough=26.;
  float region=1.-smoothstep(74.,195.,abs(P.x-1572.));
  vec3 indirect=spill(P.xz);
  if(k==80.){
    float uv=V.x*4.1;
    float weather=gray(2.,P.xz*.063);
    float along=sat(V.y);
    float detail=1.-smoothstep(.27,1.11,fwidth(uv));
    float flutes=1.+(.173*cos(uv*6.283185)-.168*rule(uv+.5,.065))*detail;
    float slope=1.-.096*rule(along*18.,.046);
    float tiles=flutes*slope*(.831+.315*weather);
    co*=tiles*(.85+.25*along);
    vec3 amber=mix(vec3(.695,.276,.042),vec3(1.13,.687,.131),.289+.591*weather);
    float spot=.085*pow(.5+.5*cos(V.x*1.181),1.8)*exp(-along*3.19);
    float wash=.52+.301*pow(1.-along,3.1)+.188*pow(along,4.)+spot;
    wash+=.135*noise(P.xz*.279)-.089+.133*noise(P.xz*.08)-.062;
    float eave=exp(-along*12.)+exp(-(1.-along)*22.);
    em=amber*tiles*wash*vec3(1.04,1.075,.98)+vec3(.227,.167,.066)*eave;
    em*=.84+.16*sat(n.y);
    if(n.y<-.01)em*=.27;
    spec=.134;
  }else if(k==81.){
    co*=.78;
    em=vec3(1.371,1.087,.638)*C+vec3(.151,.126,.075);
  }else if(k==82.||k==99.){
    float timber=gray(2.,plane*vec2(.31,.037));
    co*=.741+.466*timber;
    float a=.5+.5*cos(P.x*1.131+P.z*1.234);
    em=co*vec3(.63,.321,.098)*(.51+.348*a+.135*smoothstep(3.,13.,P.y));
    if(k==99.)em=co*.113;
  }else if(k==83.||k==85.){
    co=shopfront(plane,k,n,eye,C,em);
    spec=.149;
  }else if(k==84.){
    vec2 uv=abs(V.x)+abs(V.y)<.001?plane:V;
    float w=length(vec2(dFdx(uv.x),dFdy(uv.x)));
    float rib=rule(uv.x*6.917,.176)*(1.-smoothstep(.154,.467,w));
    float panel=rule(uv.x*.314,.027);
    float s=.5+.5*cos(uv.y*.807);
    float fall=.63+.224*s+.214*pow(.5+.5*cos(uv.x*.906),2.72);
    co*=.85-.385*rib-.23*panel;
    em=vec3(.987,.041,.115)*fall*(1.-.488*rib-.322*panel)*(.88+.135*pow(abs(cos(uv.x*.391)),2.));
    em*=.882+.146*noise(P.xz*.17+P.y*.27);
  }else if(k==86.){
    float ribs=rule(V.x*12.,.059)+rule(V.y*15.,.038);
    float bulb=.548+.482*sin(3.141593*V.y);
    co*=.86+.126*noise(plane*28.);
    em=(C*vec3(1.11,.949,.912)+vec3(.111,.019,.017))*bulb*(1.-.357*ribs);
    em+=vec3(.29,.117,.043)*pow(sat(dot(n,eye)),4.);
  }else if(k==87.||k==91.){
    float p=.72+.54*gray(2.,plane*.33);
    float patina=.78+.256*noise(P.xy*5.+P.z*.33);
    co*=p*patina;
    float edg=pow(1.-sat(dot(n,eye)),2.);
    float up=max(0.,dot(normalize(vec3(-.52,-.64,.57)),n));
    float accent=sat(dot(n,normalize(vec3(.7,.25,-.63))));
    em=co*vec3(1.067,.909,.692)*(.075+.867*up+.471*accent)+vec3(.334,.191,.073)*edg;
    if(k==87.)em+=vec3(.213,.119,.027)*(.588+.261*n.y);
    if(abs(P.x-1572.)<6.&&abs(P.z-5432.)<7.&&P.y>16.){
       em+=co*vec3(.168,.12,.064)*(.67+.29*n.z);
    }
    if(k==91.&&P.z>4830.&&P.z<4837.&&abs(P.x-1572.)<2.6){
       em+=vec3(.463,.259,.059)*(.38+.82*up)*(.43+.72*sat(n.z));
    }
    spec=.648;rough=29.;
  }else if(k==88.){
    vec2 p=P.xz;
    vec2 tu=p*vec2(.86,1.233);
    float m=gray(1.,p*.128);
    float grout=max(rule(tu.x,.016),rule(tu.y,.013));
    float glint=gray(2.,p*.06);
    float a=hash2(floor(tu));
    float aoR=smoothstep(.18,.69,m);
    co*=.77+.288*m+.15*glint-.149*grout+.099*(a-.5);
    em=co*vec3(.105,.081,.07);
    float f=pow(1.-sat(n.y*eye.y),1.9);
    if(hasRiver>.5){
       vec2 shift=vec2(noise(p*vec2(2.,.645)),noise(p*vec2(1.8,2.9)))-.5;
       vec3 ref=groundRefl(shift*vec2(.009,.048));
       em+=ref*(.068+.275*f)*(.44+1.03*aoR)*(.75+.288*a)*(1.-.827*grout);
       co+=ref*.024*(1.-night);
    }
    em+=indirect*co*(.469+.274*glint);
    spec=.162;rough=47.;
  }else if(k==89.){
    float pat=rule(plane.x*1.86,.09)+rule(plane.y*1.395,.088);
    co=mix(co,vec3(.97,.564,.095),.45*sat(pat));
    em=co*vec3(.696,.455,.264);
  }else if(k==90.){
    em=C*1.398;
    co*=.501;
  }else if(k==92.){
    vec2 w=P.xz;
    float ripple=noise(w*vec2(1.23,5.)+vec2(.92,.63)*elapsed);
    float r=noise(w*vec2(9.,2.1)-vec2(.37,.794)*elapsed);
    vec3 ref=groundRefl(vec2(ripple-.5,r-.5)*vec2(.023,.044));
    float fres=.24+.47*pow(1.-abs(dot(eye,n)),2.);
    float glitter=pow(r*ripple,2.44);
    co=C*(.46+.641*ripple)+ref*fres*.717;
    em=ref*fres+vec3(.077,.507,.594)*(.21+.309*r+.831*glitter);
    if(P.z>5976.)em.rb=em.br;
    spec=.48;rough=85.;
  }else if(k==93.){
    vec3 map=silkColumn(V);
    em=map*.967;
    co=mix(C*.678,map,.172);
  }else if(k==94.){
    float stone=gray(2.,plane*.169);
    co*=.774+.485*stone;
    co*=1.-.119*max(rule(plane.x*.896,.012),rule(plane.y*1.478,.018));
    float side=.55+.24*n.z+.19*n.x;
    em=co*vec3(.616,.403,.241)*(.213+.449*side);
    if(P.y>3.&&abs(P.x-1572.)<5.){
       float al=.79+.21*n.z;
       em+=co*vec3(.249,.211,.183)*al;
    }
    if((abs(P.z-4913.8)<.98||abs(P.z-5958.2)<.98)&&abs(P.x-1572.)<4.78){
       float strip=pow(.5+.5*cos((P.x-1572.)*6.951),1.71);
       em+=vec3(.773,.558,.282)*(.311+.614*strip)*exp(-1.34*max(.01,P.y-.54));
    }
  }else if(k==100.){
    co*=.57+.78*gray(3.,plane*.525);
    em=co*vec3(.238,.34,.189);
  }else if(k==30.){
    co*=.78+.34*gray(2.,P.xz*.079);
  }
  vec3 lit=lighting(co,P,n,shadow,ao);
  lit+=indirect*co*exp(-P.y*.171)*(.272+.163*sat(-n.y));
  lit+=sunlight*spec*shadow*pow(sat(dot(n,normalize(eye+sunDir))),rough);
  lit+=em*(night+.019*golden)*(.972+.028*region);
  gl_FragColor=outputColor(haze(lit,P));
}
`;var Ah=`uniform sampler2D base;
uniform sampler2D lens;
uniform sampler2D halation;
uniform float lanterns;
uniform sampler2D zBuffer;
uniform vec2 meters;
uniform vec2 pixel;
uniform vec2 planes;
uniform float night;
uniform float dusk;
uniform float grain;
varying vec2 coord;
float depthAt(vec2 p){
  float z=texture2D(zBuffer,p).r;
  return planes.x*planes.y/(planes.y-z*(planes.y-planes.x));
}
vec3 positionAt(vec2 p,float d){
 return vec3((p*2.-1.)*meters*d,-d);
}
float sampleShade(vec3 p,vec3 n,vec2 du,float radius){
  vec2 q=coord+du;
  vec3 delta=positionAt(q,depthAt(q))-p;
  float d2=dot(delta,delta)+.000013;
  float cosine=dot(delta,n)*inversesqrt(d2);
  return max(0.,cosine-.121)*clamp(1.-d2/(radius*radius),0.,1.);
}
float contact(float d){
  vec3 eye=positionAt(coord,d);
  vec3 dx=dFdx(eye), dy=dFdy(eye);
  vec3 n=normalize(cross(dx,dy));
  float scale=mix(1.27,7.9,smoothstep(18.,260.,d));
  float span=clamp(scale/(d*meters.y*pixel.y*2.),3.5,44.);
  float sum=0.;
  vec2 vector=vec2(.867,.499);
  mat2 turn=mat2(-.737369,.67549,-.67549,-.737369);
  for(int i=0;i<AO_PAIRS;i++){
    float r=(float(i)+.7)/float(AO_PAIRS);
    vec2 du=vector*pixel*(1.4+r*r*span);
    sum+=sampleShade(eye,n,du,scale)+sampleShade(eye,n,-du,scale);
    vector=turn*vector;
  }
  float edge=smoothstep(.0,.023,min(min(coord.x,coord.y),min(1.-coord.x,1.-coord.y)));
  return clamp(sum*(.69/float(AO_PAIRS)),0.,.424)*edge*(1.-smoothstep(136.,515.,d));
}
float rand(vec2 s){return fract(52.982*.9999*fract(dot(s,vec2(.06711056,.00583715))));}
void main(){
  vec3 c=texture2D(base,coord).rgb;
  float d=depthAt(coord);
  float shade=contact(d);
  c*=1.-shade*(1.-night*.34);
  float l=dot(c,vec3(.279,.602,.119));
  vec3 glow=texture2D(lens,coord).rgb;
  c+=glow*mix(.081,.71-.1*lanterns,night)*(1.-c*.29);
  if(lanterns>.01){
    vec3 halo=texture2D(halation,coord).rgb;
    c+=lanterns*.229*halo*(1.-c*.671);
    c+=lanterns*(c-.315)*vec3(.083,.093,.108);
    c+=(-.008+vec3(-.003,.004,.019))*(1.-smoothstep(.09,.39,l))*lanterns;
  }
  c+=(c-vec3(l))*(-.088+.012*dusk);
  c+=(c-.43)*vec3(.068,.071,.075)*(1.-night*.9);
  // A cool shadow response and very slight highlight warmth, as in a graded camera image.
  c+=vec3(-.014,.0034,.014)*(1.-smoothstep(.18,.59,l))*(1.-night);
  c+=vec3(.012,.002,-.012)*smoothstep(.54,.89,l)*(1.-night);
  vec2 corner=(coord-.5)*vec2(1.32,1.);
  c*=1.-.164*dot(corner,corner);
  c+=(rand(gl_FragCoord.xy)-.5)*grain;
  gl_FragColor=vec4(clamp(c,0.,1.),1.);
}
`;var wx="varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",_d=`
uniform sampler2D base;
uniform vec2 delta;
uniform float night;
varying vec2 coord;
vec3 fetch(vec2 uv){
  vec3 c=texture2D(base,uv).rgb;
#ifdef EXTRACT
  float v=dot(c,vec3(.439,.442,.119));
  c*=smoothstep(.775-night*.42,.936-night*.276,v);
#endif
  return c;
}
void main(){
 vec3 sum=fetch(coord)*.221;
 sum+=.194*(fetch(coord+delta)+fetch(coord-delta));
 sum+=.126*(fetch(coord+delta*2.)+fetch(coord-delta*2.));
 sum+=.052*(fetch(coord+delta*3.43)+fetch(coord-delta*3.43));
 sum+=.0175*(fetch(coord+delta*5.)+fetch(coord-delta*5.));
 gl_FragColor=vec4(sum,1.);
}`,di=n=>({value:n});function Md(n,e,t,i){let r=new xr,s=new Ui(-1,1,1,-1,0,2),a=0,o=0,c=null,l=null,f=null,h=null,u=null,d=null,m={base:di(null),lens:di(null),halation:di(null),lanterns:di(0),zBuffer:di(null),night:i.night,dusk:i.golden,grain:di(.006),planes:di(new qe),pixel:di(new qe),meters:di(new qe),delta:di(new qe)},g=(R,x={})=>new bt({uniforms:m,defines:x,vertexShader:wx,fragmentShader:R,depthTest:!1,depthWrite:!1,toneMapped:!1}),p=g(_d,{EXTRACT:1}),v=g(_d),_=g(Ah,{AO_PAIRS:5}),M=g(Ah,{AO_PAIRS:9}),y=new Dt(new Cn(2,2),p);y.frustumCulled=!1,r.add(y);function w(){c?.dispose(),l?.dispose(),f?.dispose(),h?.dispose(),u?.dispose(),a=o=0,c=l=f=h=u=null}function S(R,x,b){w(),a=x,o=b,d=R,c=new kt(x,b,{samples:Math.min(R.samples,n.capabilities.maxSamples),stencilBuffer:!1,depthBuffer:!0}),c.depthTexture=new Li(x,b,kn),c.depthTexture.minFilter=c.depthTexture.magFilter=Nt;let C=Math.max(16,Math.ceil(x/3.5)),F=Math.max(16,Math.ceil(b/3.5));l=new kt(C,F,{depthBuffer:!1}),f=new kt(C,F,{depthBuffer:!1}),h=new kt(Math.ceil(x/14),Math.ceil(b/14),{depthBuffer:!1}),u=new kt(h.width,h.height,{depthBuffer:!1}),m.halation.value=h.texture,m.lens.value=f.texture,m.zBuffer.value=c.depthTexture,m.pixel.value.set(1/x,1/b)}function E(R,x,b){m.base.value=b.texture,y.material=R,n.setRenderTarget(x),n.render(r,s)}return function(x){if(!x.samples){c&&w(),n.render(e,t);return}let{width:b,height:C}=n.domElement;(b!==a||C!==o||d!==x)&&S(x,b,C),m.planes.value.set(t.near,t.far);let F=t.projectionMatrix.elements;m.meters.value.set(1/F[0],1/F[5]),n.setRenderTarget(c),n.render(e,t),m.delta.value.set(1.126/l.width,0),E(p,l,c),m.delta.value.set(0,1.126/l.height),E(v,f,l);let D=t.position,z=Math.max(0,Math.abs(D.x-1572)-168),V=Math.max(0,Math.abs(D.z-5450)-726);m.lanterns.value=Math.max(0,1-Math.hypot(z,V)/410)*i.night.value,m.lanterns.value>.01&&(m.delta.value.set(1.71/h.width,0),E(v,u,f),m.delta.value.set(0,1.71/h.height),E(v,h,u)),E(x.samples>2?M:_,null,c)}}var In=Uint8Array,ws=Uint16Array,Tx=Int32Array,bd=new In([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Sd=new In([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ex=new In([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),wd=function(n,e){for(var t=new ws(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new Tx(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},Td=wd(bd,2),Ed=Td.b,Ax=Td.r;Ed[28]=258,Ax[258]=28;var Ad=wd(Sd,0),Cx=Ad.b,p3=Ad.r,Ph=new ws(32768);for(ht=0;ht<32768;++ht)Oi=(ht&43690)>>1|(ht&21845)<<1,Oi=(Oi&52428)>>2|(Oi&13107)<<2,Oi=(Oi&61680)>>4|(Oi&3855)<<4,Ph[ht]=((Oi&65280)>>8|(Oi&255)<<8)>>1;var Oi,ht,xa=(function(n,e,t){for(var i=n.length,r=0,s=new ws(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new ws(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new ws(1<<e);var c=15-e;for(r=0;r<i;++r)if(n[r])for(var l=r<<4|n[r],f=e-n[r],h=a[n[r]-1]++<<f,u=h|(1<<f)-1;h<=u;++h)o[Ph[h]>>c]=l}else for(o=new ws(i),r=0;r<i;++r)n[r]&&(o[r]=Ph[a[n[r]-1]++]>>15-n[r]);return o}),ya=new In(288);for(ht=0;ht<144;++ht)ya[ht]=8;var ht;for(ht=144;ht<256;++ht)ya[ht]=9;var ht;for(ht=256;ht<280;++ht)ya[ht]=7;var ht;for(ht=280;ht<288;++ht)ya[ht]=8;var ht,Cd=new In(32);for(ht=0;ht<32;++ht)Cd[ht]=5;var ht;var Rx=xa(ya,9,1);var Px=xa(Cd,5,1),Ch=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},ti=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},Rh=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},Ix=function(n){return(n+7)/8|0},Dx=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new In(n.subarray(e,t))};var Lx=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],ni=function(n,e,t){var i=new Error(e||Lx[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,ni),!t)throw i;return i},Ux=function(n,e,t,i){var r=n.length,s=i?i.length:0;if(!r||e.f&&!e.l)return t||new In(0);var a=!t,o=a||e.i!=2,c=e.i;a&&(t=new In(r*3));var l=function(he){var et=t.length;if(he>et){var P=new In(Math.max(et*2,he));P.set(t),t=P}},f=e.f||0,h=e.p||0,u=e.b||0,d=e.l,m=e.d,g=e.m,p=e.n,v=r*8;do{if(!d){f=ti(n,h,1);var _=ti(n,h+1,3);if(h+=3,_)if(_==1)d=Rx,m=Px,g=9,p=5;else if(_==2){var S=ti(n,h,31)+257,E=ti(n,h+10,15)+4,R=S+ti(n,h+5,31)+1;h+=14;for(var x=new In(R),b=new In(19),C=0;C<E;++C)b[Ex[C]]=ti(n,h+C*3,7);h+=E*3;for(var F=Ch(b),D=(1<<F)-1,z=xa(b,F,1),C=0;C<R;){var V=z[ti(n,h,D)];h+=V&15;var M=V>>4;if(M<16)x[C++]=M;else{var L=0,O=0;for(M==16?(O=3+ti(n,h,3),h+=2,L=x[C-1]):M==17?(O=3+ti(n,h,7),h+=3):M==18&&(O=11+ti(n,h,127),h+=7);O--;)x[C++]=L}}var U=x.subarray(0,S),X=x.subarray(S);g=Ch(U),p=Ch(X),d=xa(U,g,1),m=xa(X,p,1)}else ni(1);else{var M=Ix(h)+4,y=n[M-4]|n[M-3]<<8,w=M+y;if(w>r){c&&ni(0);break}o&&l(u+y),t.set(n.subarray(M,w),u),e.b=u+=y,e.p=h=w*8,e.f=f;continue}if(h>v){c&&ni(0);break}}o&&l(u+131072);for(var $=(1<<g)-1,N=(1<<p)-1,ee=h;;ee=h){var L=d[Rh(n,h)&$],ye=L>>4;if(h+=L&15,h>v){c&&ni(0);break}if(L||ni(2),ye<256)t[u++]=ye;else if(ye==256){ee=h,d=null;break}else{var je=ye-254;if(ye>264){var C=ye-257,Pe=bd[C];je=ti(n,h,(1<<Pe)-1)+Ed[C],h+=Pe}var K=m[Rh(n,h)&N],te=K>>4;K||ni(3),h+=K&15;var X=Cx[te];if(te>3){var Pe=Sd[te];X+=Rh(n,h)&(1<<Pe)-1,h+=Pe}if(h>v){c&&ni(0);break}o&&l(u+131072);var de=u+je;if(u<X){var Fe=s-X,Y=Math.min(X,de);for(Fe+u<0&&ni(3);u<Y;++u)t[u]=i[Fe+u]}for(;u<de;++u)t[u]=t[u-X]}}e.l=d,e.p=ee,e.b=u,e.f=f,d&&(f=1,e.m=g,e.d=m,e.n=p)}while(!f);return u!=t.length&&a?Dx(t,0,u):t.subarray(0,u)};var Fx=new In(0);var Nx=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&ni(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},zx=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function Rd(n,e){var t=Nx(n);return t+8>n.length&&ni(6,"invalid gzip data"),Ux(n.subarray(t,-8),{i:2},e&&e.out||new In(zx(n)),e&&e.dictionary)}var Ox=typeof TextDecoder<"u"&&new TextDecoder,Bx=0;try{Ox.decode(Fx,{stream:!0}),Bx=1}catch{}var le=Math.PI,He=le*2,Gt=le/180,Ih=180/le,Ae=(n,e,t)=>Math.min(t,Math.max(e,n)),_a=(n,e,t)=>n+(e-n)*t,Dh=n=>(n%He+He)%He,Rr=(n,e)=>Math.atan2(Math.sin(e-n),Math.cos(e-n)),ii=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i)),Pd=()=>new Promise(n=>requestAnimationFrame(n));var ln=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Yt=n=>()=>{n=n+1831565813|0;let e=n;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296},at=(n,e=0)=>{let t=Math.imul(n*89|0,31527)^Math.imul(e*121|0,789221);return t=Math.imul(t^t>>>16,73244475),((t^t>>>16)>>>0)/4294967296},Ts=n=>[n>>16&255,n>>8&255,n&255];function Vn(n,e){let t=Ts(n);return Ae(Math.round(t[0]*e),0,255)*65536+Ae(Math.round(t[1]*e),0,255)*256+Ae(Math.round(t[2]*e),0,255)}function Dn(n,e){return n[Math.min(n.length-1,Math.floor(n.length*e))]}function Pl(n){let e=window.__WEB_ASSETS__;if(e&&e.has(n)){let a=e.get(n);return e.delete(n),a}let t=document.getElementById("file-"+n);if(!t)throw new Error("Missing web asset: "+n);let i=t.textContent.trim();if(t.remove?.(),Uint8Array.fromBase64)return Uint8Array.fromBase64(i);let r=atob(i),s=new Uint8Array(r.length);for(let a=0;a<r.length;a++)s[a]=r.charCodeAt(a);return s}function Id(n){return Rd(Pl(n))}function Dd(){return JSON.parse(new TextDecoder().decode(Id("city")))}async function pi(n,e=!1,t=2,i=null){let r=["wide","canopy"].includes(n)?"image/webp":"image/jpeg",s=new Blob([Pl(n)],{type:r}),a;if(window.createImageBitmap)try{let o={imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"};i&&Object.assign(o,{resizeWidth:i[0],resizeHeight:i[1],resizeQuality:"high"});let c=await createImageBitmap(s,o);a=new zt(c),a.flipY=!1,a.needsUpdate=!0,a.onUpdate=()=>{c.close(),a.onUpdate=null}}catch{}if(!a){let o=URL.createObjectURL(s);try{if(i&&window.__MOBILE__){let c=await new Promise((f,h)=>{let u=new Image;u.onload=()=>f(u),u.onerror=h,u.src=o}),l=document.createElement("canvas");l.width=i[0],l.height=i[1],l.getContext("2d",{alpha:!1}).drawImage(c,0,0,i[0],i[1]),a=new Bn(l)}else a=await new aa().loadAsync(o)}finally{URL.revokeObjectURL(o)}}return a.anisotropy=t,e&&(a.wrapS=a.wrapT=Ei),a}var rt=(n,e,t=!1)=>new Qt(n,e,t);function Ld(n){let e=Id(n),i=new DataView(e.buffer,e.byteOffset,e.byteLength).getUint32(12,!0),r=JSON.parse(new TextDecoder().decode(e.subarray(20,20+i))),s=28+i+e.byteOffset,a=(c,l,f=1)=>{let h=r.accessors[c],u=r.bufferViews[h.bufferView];return new l(e.buffer,s+u.byteOffset,h.count*f)},o=Array.from({length:256},(c,l)=>Math.round(255*Ae(l<=.798?l/255*12.92:1.055*Math.pow(l/255,1/2.4)-.055,0,1)));return r.nodes.map(c=>{let l=r.meshes[c.mesh].primitives[0],f=l.attributes,h=new pt,u=a(f.POSITION,Float32Array,3),d=a(f.COLOR_0,Uint8Array,4),m=new Uint8Array(u.length);for(let g=0,p=0;g<d.length;g+=4)m[p++]=o[d[g]],m[p++]=o[d[g+1]],m[p++]=o[d[g+2]];return h.setAttribute("position",rt(u,3)),h.setAttribute("uv",rt(a(f.TEXCOORD_0,Float32Array,2),2)),h.setAttribute("tint",rt(m,3,!0)),h.setAttribute("kind",rt(a(f._SURFACE,Float32Array),1)),h.setIndex(rt(a(l.indices,Uint32Array),1)),h.computeBoundingSphere(),{name:c.name,g:h,...c.extras}})}function mn(n,e,t,i=.1){let r=!1;for(let s=0,a=n.length-2;s<n.length;a=s,s+=2){let o=n[s]*i,c=n[s+1]*i,l=n[a]*i,f=n[a+1]*i;c>t!=f>t&&e<(l-o)*(t-c)/(f-c)+o&&(r=!r)}return r}function Es(n,e=.1){let t=1/0,i=t,r=-t,s=-t;for(let a=0;a<n.length;a+=2){let o=n[a]*e,c=n[a+1]*e;o<t&&(t=o),c<i&&(i=c),o>r&&(r=o),c>s&&(s=c)}return{a:t,b:i,c:r,d:s,x:(t+r)*.5,z:(i+s)*.5}}function Qe(n,e,t,i,r){let s=Math.cos(t),a=Math.sin(t);return[n+i*s+r*a,e-i*a+r*s]}function Ud(n,e){if(!n.copies){for(let t of n.collisions)e.box(...t);return}for(let[t,i,r,s]of n.copies)for(let[a,o,c,l,f,h,u]of n.collisions){let[d,m]=Qe(t,i,r,a*s,c*s);e.box(d,o*s,m,l*s,f*s,h*s,u+r)}}var Cr=class{constructor(e=250){this.size=e,this.map=new Map}key(e,t){return e*1e5+t}add(e,t=0){let{a:i,b:r,c:s,d:a}=e,o=this.size;for(let c=Math.floor((i-t)/o);c<=Math.floor((s+t)/o);c++)for(let l=Math.floor((r-t)/o);l<=Math.floor((a+t)/o);l++){let f=this.key(c,l);this.map.has(f)||this.map.set(f,[]),this.map.get(f).push(e)}}at(e,t){return this.map.get(this.key(Math.floor(e/this.size),Math.floor(t/this.size)))||[]}near(e,t,i){let r=new Set,s=this.size;for(let a=Math.floor((e-i)/s);a<=Math.floor((e+i)/s);a++)for(let o=Math.floor((t-i)/s);o<=Math.floor((t+i)/s);o++){let c=this.map.get(this.key(a,o));if(c)for(let l of c)l.a<=e+i&&l.b<=t+i&&l.c>=e-i&&l.d>=t-i&&r.add(l)}return[...r]}};var Lh=`
  uniform float elapsed;
  attribute vec3 tint;
  attribute float kind;
  #ifdef MOVING_VEHICLE
    attribute float vehicleVisibility;
    varying float opacityFromRoad;
  #endif
  varying vec3 P;
  varying vec3 eyeSpace;
  varying vec2 V;
  varying vec3 C;
  varying float K;
  void main(){
    #ifdef MOVING_VEHICLE
      opacityFromRoad=vehicleVisibility;
    #endif
    vec4 wp=vec4(position,1.);
    #ifdef USE_INSTANCING
      wp=instanceMatrix*wp;
    #endif
    wp=modelMatrix*wp;
    if(kind==46.){
       wp.z+=uv.x*.083*sin(elapsed*4.34+wp.x*1.61+uv.x*7.);
       wp.y+=uv.x*.048*sin(elapsed*4.83-uv.x*3.1+wp.z);
    }
    P=wp.xyz;C=tint;K=kind;V=uv;
    #ifdef USE_INSTANCING_COLOR
      if(kind==36.)C=instanceColor;
    #endif
    eyeSpace=wp.xyz-cameraPosition;
    gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*eyeSpace,1.);
  }`,kx=`
  varying vec3 ray;
  void main(){
    vec4 v=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);
    gl_Position=v.xyww;
    ray=position;
  }`,Vx=`
uniform sampler2D skyline;
varying vec3 ray;
void main(){
  vec3 dir=normalize(ray);
  vec3 sky=skyColor(dir);
  float theta=atan(dir.x,dir.z);
  vec4 ranges=vec4(22250.,37600.,51300.,73000.);
  float turn=cameraPosition.x*dir.z-cameraPosition.z*dir.x;
  float toward=dot(cameraPosition.xz,dir.xz);
  vec4 pos=(theta+turn/ranges)*.15915494+.5;
  vec4 DEM=vec4(texture2D(skyline,vec2(pos.x,.5)).r,texture2D(skyline,vec2(pos.y,.5)).g,texture2D(skyline,vec2(pos.z,.5)).b,texture2D(skyline,vec2(pos.w,.5)).a);
  vec4 ridges=(DEM*(255./2450.)*ranges-cameraPosition.y)/(ranges-toward);
  vec4 f=smoothstep(vec4(dir.y-.0009),vec4(dir.y+.0011),ridges);
  float weight=max(max(f.r*.81,f.g*.65),max(f.b*.52,f.a*.35))*smoothstep(-.003,.022,dir.y);
  sky=mix(sky,atmosphere*vec3(.697,.772,.879),weight);
  sky=mix(sky,atmosphere,smoothstep(-.008,.004,-dir.y));
  gl_FragColor=outputColor(sky);
}`,yt=n=>({value:n}),sr=[{label:"\u6674\u65E5",clock:"14:30",sun:[-.66,1,.56],sky:[.553,.627,.727],light:[.837,.747,.596],mist:[.797,.85,.889],night:0,gold:0,vis:1570,exp:1.015},{label:"\u843D\u65E5",clock:"18:40",sun:[-.95,.267,.23],sky:[.641,.566,.601],light:[.854,.518,.298],mist:[.882,.714,.611],night:.11,gold:1,vis:1530,exp:1.055},{label:"\u534E\u706F",clock:"20:10",sun:[-.38,.73,.39],sky:[.219,.262,.374],light:[.071,.08,.091],mist:[.129,.174,.255],night:1,gold:.41,vis:1770,exp:1.06}],Il=[window.__MOBILE__?{title:"\u6D41\u7545",px:56e4,near:768,far:512,range:1300,tree:280,detail:200,samples:0}:{title:"\u6D41\u7545",px:108e4,near:1280,far:1024,range:1920,tree:510,detail:330,samples:0},{title:"\u5747\u8861",px:204e4,near:2304,far:2048,range:2710,tree:770,detail:490,samples:2},{title:"\u7CBE\u7EC6",px:415e4,near:4096,far:3072,range:3420,tree:970,detail:650,samples:4}];function cn(n,e,t,i={}){return new bt({uniforms:n,side:Lt,vertexShader:e,fragmentShader:xd+`
`+t,...i})}function Fd(n){let e=new kt(n,n,{depthBuffer:!0,stencilBuffer:!1,minFilter:Nt,magFilter:Nt});return e.depthTexture=new Li(n,n,kn),e.depthTexture.minFilter=e.depthTexture.magFilter=Nt,e}var Uh=class{constructor(e,t,i,r){this.r=e,this.scene=t,this.camera=i,this.u=r,this.sun=new Ui(-1,1,1,-1,1,1500),this.sun.layers.set(1),this.depth=new ps({depthPacking:Sl,side:Lt}),this.maps=[]}set(e){for(let t of this.maps)t.target.dispose();this.maps=[{target:Fd(e.near),matrix:this.u.shadowNear.value,span:246,last:null,far:940},{target:Fd(e.far),matrix:this.u.shadowFar.value,span:1720,last:null,far:4040}],this.u.depthNear.value=this.maps[0].target.depthTexture,this.u.depthFar.value=this.maps[1].target.depthTexture,this.u.shadowScale.value=2304/e.near}invalidate(){this.maps.forEach(e=>e.last=null)}render(e=!1){let{r:t,scene:i,sun:r,camera:s,u:a}=this,o=s.position;for(let c of this.maps){let l=new H(o.x,25,o.z),f=new H;s.getWorldDirection(f),f.y=0,l.addScaledVector(f,c.span*.173),!(!e&&c.last&&c.last.distanceTo(l)<c.span*.158)&&(c.last=l.clone(),r.left=r.bottom=-c.span/2,r.right=r.top=c.span/2,r.near=2,r.far=c.far,r.position.copy(l).addScaledVector(a.sunDir.value,c.far*.48),r.lookAt(l),r.updateProjectionMatrix(),r.updateMatrixWorld(),c.matrix.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i.overrideMaterial=this.depth,t.setRenderTarget(c.target),t.render(i,r),t.setRenderTarget(null),i.overrideMaterial=null)}}};async function Nd(n,e=1,t=0){let i=new Cl({canvas:n,antialias:!window.__MOBILE__,alpha:!1,powerPreference:window.__MOBILE__?"default":"high-performance",preserveDrawingBuffer:!1});i.setClearColor(11781068),i.info.autoReset=!1;let r=new xr,s=new Kt(58,1,.16,4200),[a,o,c,l]=await Promise.all([pi("surfaces",!0,8),pi("sky0"),pi("sky2"),pi("brocade",!0,4)]);o.wrapS=c.wrapS=Ei;let f=new us(Pl("skyline"),4096,1,xn);f.wrapS=Ei,f.magFilter=f.minFilter=An,f.needsUpdate=!0;let h={skyline:yt(f),silk:yt(l),tileAtlas:yt(a),daySky:yt(o),eveningSky:yt(c),sunlight:yt(new H),skyLight:yt(new H),sunDir:yt(new H),atmosphere:yt(new H),golden:yt(0),night:yt(0),elapsed:yt(0),horizon:yt(2500),vis:yt(1840),exposure:yt(1),shadowScale:yt(1),depthNear:yt(null),depthFar:yt(null),shadowNear:yt(new xt),shadowFar:yt(new xt),localEnv:yt(null),inProbe:yt(0),river:yt(null),hasRiver:yt(0),screen:yt(new qe),illuminance:yt(null),beneath:yt(0),leafTex:yt(null)},u=cn(h,Lh,Eh),d=cn(h,Lh,Eh,{defines:{MOVING_VEHICLE:1},transparent:!0,depthWrite:!0,forceSinglePass:!0}),m=cn(h,Lh,yd),g=new Dt(new ra(1400,36,20),cn(h,kx,Vx,{side:en,depthWrite:!1,depthTest:!0}));g.frustumCulled=!1,g.renderOrder=80,r.add(g);let p=new Uh(i,r,s,h),v=Md(i,r,s,h),_=new cs(window.__MOBILE__?64:256,{generateMipmaps:!0,minFilter:ui}),M=new ls(.85,3800,_),y=new kt(window.__MOBILE__?256:768,window.__MOBILE__?144:448,{depthBuffer:!0}),w=new Kt,S={nearWater:!1,object:null},E=!0;function R(){let{x:L,y:O,z:U}=s.position,X=x.samples>0&&Math.abs(L+6050)<1240&&Math.abs(U-7300)<1240;h.inProbe.value=0,X&&E&&(M.position.set(-6024,156,7266),g.position.copy(M.position),h.localEnv.value=null,M.update(i,r),h.localEnv.value=_.texture,E=!1,g.position.copy(s.position)),h.inProbe.value=X?1:0;let $=Math.abs(L-1572)<315&&U>4590&&U<6290,N=(S.nearWater||$)&&x.samples>0&&O<410;if(h.hasRiver.value=N?1:0,!N)return;let ee=s.getWorldDirection(new H);w.copy(s,!1),w.position.set(L,-O,U),w.up.set(0,1,0).applyQuaternion(s.quaternion).multiply(new H(-1,1,-1)),ee.y=-ee.y,ee.add(w.position),w.lookAt(ee),g.position.copy(w.position),S.object.visible=!1,h.beneath.value=1,h.river.value=null,i.setRenderTarget(y),i.render(r,w),i.setRenderTarget(null),g.position.copy(s.position),S.object.visible=!0,h.beneath.value=0,h.river.value=y.texture,h.screen.value.set(n.width,n.height)}let x=Il[e],b=1;function C(L,O=0){let U=sr[L];h.sunDir.value.fromArray(U.sun).normalize(),h.sunlight.value.fromArray(U.light),h.skyLight.value.fromArray(U.sky),h.atmosphere.value.fromArray(U.mist),h.night.value=U.night,h.golden.value=U.gold,h.vis.value=U.vis,b=U.exp,h.exposure.value=b*Math.pow(2,O*.58),E=!0,p.invalidate()}function F(L=1){let O=innerWidth,U=innerHeight,X=Math.min(window.devicePixelRatio||1,Math.sqrt(x.px/(O*U)))*L;i.setPixelRatio(X),i.setSize(O,U,!1),s.aspect=O/U,s.updateProjectionMatrix()}function D(L){x=Il[L],p.set(x),h.horizon.value=x.range*2.7,s.far=x.range*2.7+694,F()}D(e),C(t);function z(L){i.info.reset();let O=Ae(s.position.y*.0105,.14,s.userData.nearCap||3.5);Math.abs(s.near-O)>.035&&(s.near=O,s.updateProjectionMatrix()),h.elapsed.value=L,g.position.copy(s.position),p.render(),R(),v(x)}function V(L,O=!0,U=u){let X=new Dt(L,U);return X.matrixAutoUpdate=!1,X.updateMatrix(),O&&X.layers.enable(1),r.add(X),X}return{r:i,scene:r,camera:s,shadows:p,u:h,solidMat:u,movingMat:d,tangMat:m,mesh:V,frame:z,setTime:C,setQuality:D,resize:F,terrain:S,get quality(){return x},setEV(L){h.exposure.value=b*Math.pow(2,L*.58)}}}var zd=(n,e)=>Qe(6968,-12982,-.133,n,e),ar=(n,e,t,i=1)=>[...zd(n,e),-.133,t,i],Cs=[ar(-114,339,34,2),ar(2,339,32,2),ar(105,339,29,2),ar(262,340,31,2),ar(681,327,45,2),ar(11,-296,35),ar(232,-296,30),ar(538,-296,36),[-6087,7329,0,23,1],[-5942,7460,0,27,1],[-5814,7431,0,22,1],[-6249,7133,0,21,1],[-6104,7211,0,21,1]];function Od(n){for(let[e,t,i,r,s]of Cs)for(let a=0;a<s;a++)for(let o of[-1,1])for(let c=0;c<r;c++){let l=(c-(r-1)*.5)*2.79,f=(a-(s-1)*.5)*19.25+5.97*o,h=at(e+c,t+a+o*.27);if(h>(e>0?.526:.706))continue;let[u,d]=Qe(e,t,i,l+(at(c,e+t)-.5)*.35,f+.38*(h-.26));n(u,d,i+(at(u,d)>.56?Math.PI:0)+.043*(h-.27),h)}}function mt(n,e,t,i,r,s){n.fillStyle=s,n.fillRect(e-i*.5,t-r*.5,i,r)}function As(n,e,t,i,r,s){n.fillStyle=s,n.beginPath(),n.ellipse(e,t,i,r,0,0,He),n.fill()}function hn(n,e,t,i){n.beginPath();for(let r of e)n.lineTo(...r);n.strokeStyle=i,n.lineWidth=t,n.stroke()}function yn(n,e,t=6.9){hn(n,e,t+1.56,"#d0caba"),hn(n,e,t+.43,"#656362"),hn(n,e,t,"#747675")}function Bd(n,e,t,i,r,s){n.save(),n.translate(e,t),n.rotate(-i);let a=r*2.79,o=(s-1)*19.25+17.7;mt(n,0,0,a+14.8,o+2.45,"#b8b3a6"),mt(n,0,0,a+13.3,o+.95,"#797878");for(let c=0;c<s;c++){let l=(c-(s-1)*.5)*19.25;mt(n,0,l,a+1,6.43,"#696b6d");for(let f=0;f<r;f+=5)mt(n,(f-(r-1)*.5)*2.79,l,3.8,.13,"#d3cda6");for(let f of[-1,1]){for(let h=0;h<=r;h++){let u=(h-r*.5)*2.79;mt(n,u,l+5.97*f,.134,5.32,"#d8d4bc"),h<r&&mt(n,u+1.39,l+8.16*f,1.47,.22,"#353e3e")}mt(n,0,l+3.31*f,a,.141,"#d9d4c5")}c>0&&mt(n,0,l-9.625,a+1.8,1.64,"#516333")}n.restore()}function kd(n){let e=(i,r,s,a,o,c,l=!1)=>{for(let f=0;f<s;f++){let h=at(i+13*f,r),u=i+a*f+h*.67,d=r+o*f+at(f,r)*.84,[m,g]=l?zd(u,d):[u,d];n(m,g,c*(.79+.39*h))}};for(let[i,r,s,a,o]of Cs)if(!(o<2))for(let c=0;c<a;c+=3){let[l,f]=Qe(i,r,s,(c-(a-1)*.5)*2.79,0);n(l,f,4.47+at(l,f)*1.79)}let t=(i,r,s,a,o,c)=>e(i,r,s,a,o,c,!0);for(let i of[-265,-95,186,495]){let r=i===-265?17:i===-95?28:i===186?31:37;for(let s of[-351,-358,-397])t(i,s,s===-397&&i===495?28:r,8.7,0,8.85);for(let s of[-459,-466])t(i===-265?-201:i,s,i===-265?9:r,8.7,0,7.54)}for(let i of[-99,101,187,454,505,710])t(i,-453,6,0,8.02,7.58),t(i,-388,4,0,7.44,7.65);for(let i of[286,293,365])t(-170,i,35,8.38,0,7.95),t(172,i,17,8.43,0,8.66),t(604,i,24,8.08,0,7.3);for(let i of[776,793,822,830])t(i,-56,12,0,8.16,8.74),t(i,69,5,0,8.16,8.23),t(i,139,22,0,8.22,7.98);for(let i of[416,424])t(-207,i,38,8.16,0,9.76),t(205,i,31,8.05,0,8.74),t(507,i,38,8.2,0,8.45);for(let i=-2;i<3;i++)t(-262+i*5.92,60,25,0,8.4,9.1);for(let[i,r,s,a,o]of[[-6124,7347,11,6.81,0],[-6039,7315,21,0,7.21],[-5875,7314,16,0,7.5],[-5990,7478,15,6.62,0],[-5933,7302,6,6.27,0],[-5982,7302,6,6.41,0],[-6294,7161,12,0,5.88],[-6190,7144,14,0,6.39],[-6050,7134,15,0,6.68],[-6132,7231,10,6.6,0],[-6281,7238,12,7.1,0],[-5850,7407,11,6.93,0],[-5771,7332,13,0,8.43],[-6140,7365,14,0,7.24]])e(i,r,s,a,o,6.71)}function Vd(n){n.save();for(let[e,t,i,r]of[[-6092,7376,114,161],[-5944,7380,125,157],[-5812,7377,90,155],[-6249,7189,118,111],[-6101,7177,105,136],[-5818,7494,91,65]]){mt(n,e,t,i,r,"#b4b0aa");for(let s=0;s<r-1;s+=4.16)mt(n,e,t+s-r*.5,i,.149,"#8e8c83");for(let s=0;s<i-1;s+=4.16)mt(n,e+s-i*.5,t,.136,r,"#938d84");for(let s of[-1,1])mt(n,e+s*(i*.5-1.97),t,1.08,r-4,"#8a8175"),mt(n,e,t+s*(r*.5-1.97),i-4,1.08,"#8a8175")}yn(n,[[-6162,7312],[-6031,7312],[-6029,7479],[-6159,7479]]),yn(n,[[-6029,7434],[-6029,7450],[-5871,7451],[-5862,7443],[-5862,7316],[-5747,7316]]),yn(n,[[-6028,7324],[-5988,7324],[-5982,7313],[-5906,7313],[-5901,7324],[-5862,7324]]),yn(n,[[-5821,7418],[-5780,7418],[-5780,7469],[-5861,7469],[-5861,7441]]),yn(n,[[-6321,7234],[-6304,7234],[-6304,7132],[-6299,7125],[-6180,7125]]),yn(n,[[-6166,7224],[-6179,7224],[-6181,7231],[-6294,7231],[-6303,7223]]),yn(n,[[-6160,7200],[-6054,7200],[-6054,7120],[-6144,7120],[-6152,7131],[-6152,7185]]);for(let[e,t,i,r]of[[-6243,7238,89,5],[-5940,7302,87,6],[-5816,7305,54,7],[-6140,7407,5,114],[-5876,7376,8,122],[-6039,7408,6,121],[-5814,7407,85,6],[-5940,7478,107,5],[-6097,7231,73,4],[-6046,7170,6,90],[-6190,7175,6,88],[-6090,7347,80,5]])mt(n,e,t,i+1.02,r+1.02,"#d3cebc"),mt(n,e,t,i,r,"#546737"),mt(n,e,t,i*.89,r*.81,"#728b4a");for(let[e,t,i,r]of[[-6090,7361,64,5],[-5945,7323,64,7.8],[-6242,7226,64,5]])for(let s of[-1,1]){let a=e+s*(i*.31);mt(n,a,t,i*.41,r,"#796c5d"),mt(n,a,t,i*.41-1.42,r-1.31,"#6c8754"),mt(n,a,t,i*.41-2.7,1.19,"#aa4733")}for(let e of Cs)e[0]<0&&Bd(n,...e);n.restore()}function Hd(n){n.save(),n.translate(6968,-12982),n.rotate(.133);for(let[e,t,i,r]of[[-12,319,382,95],[208,320,249,93],[689,320,225,93],[783,30,101,519],[210,-297,1042,39],[-261,166,94,214]])mt(n,e,t,i,r,"#7a8d50");for(let[e,t]of[[-243,200],[5,216],[319,264],[661,304]]){mt(n,e,-407,t,122,"#829459"),mt(n,e,-405,t-14,91,"#667c47"),mt(n,e,-405,t-26,79,"#9c9c7c");for(let i of[-1,1])for(let r=0;r<3;r++){let s=e+(r-1)*(t-33)/3;mt(n,s,-405+i*24,(t-49)/3,28,i===1?"#748745":"#737e46"),mt(n,s,-405+i*24,(t-66)/3,20,"#62763e")}yn(n,[[e-t*.53,-403],[e+t*.5,-403]],5.16),hn(n,[[e,-477],[e,-348]],6.81,"#bfb7a3"),n.beginPath(),n.ellipse(e,-403,18.41,16.21,0,0,He),n.lineWidth=4.8,n.strokeStyle="#c4bcaa",n.stroke(),As(n,e,-403,14,12,"#61713f"),As(n,e,-403,8.9,6.7,"#9c533d")}for(let[e,t]of[[-23,334],[311,272],[668,342]]){mt(n,e,456,t,84,"#82925c"),mt(n,e,453,t-17,45,"#74864f"),hn(n,[[e-t*.5,440],[e+t*.5,440]],6.2,"#bdb29b");for(let i of[-1,1])hn(n,[[e+t*.4*i,403],[e+t*.36*i,445],[e+t*.2*i,494]],6,"#bdb49b")}for(let e of[312,359])yn(n,[[-203,e],[-185,e-6],[320,e-6],[351,e],[567,e+1],[809,e+1]],6.6);yn(n,[[-171,375],[-171,302],[-163,290],[279,290],[312,304],[313,369]]),yn(n,[[189,377],[189,287]]),yn(n,[[585,375],[585,303],[603,295],[779,295],[797,307],[802,379]]),yn(n,[[810,302],[810,136],[801,114],[801,-89],[812,-106],[810,-189]]);for(let e of[-281,-309])yn(n,[[-311,e],[318,e],[382,e],[714,e]],4.94);for(let e of[-273,-102,133,314,646])hn(n,[[e,-327],[e,-273],[e+12,-246]],8.4,"#bcb2a0");for(let[e,t]of[[-216,98],[217,-124],[217,132],[654,-173],[641,186]]){n.beginPath(),n.ellipse(e,t,42,37,0,0,He),n.lineWidth=4.8,n.strokeStyle="#b2a38d",n.stroke(),As(n,e,t,33,30,"#657c47"),As(n,e,t,14,12,"#ada18e"),As(n,e,t,10,8,"#596a2f");for(let i=0;i<5;i++){let r=He*i/5;hn(n,[[e+Math.cos(r)*12,t+Math.sin(r)*10],[e+Math.cos(r)*41,t+Math.sin(r)*36]],3.25,"#b7a792")}}for(let e of[-1,1])hn(n,[[-201,e*33],[-224,e*39],[-287,e*39],[-341,e*29]],8.5,"#b6b1a3"),hn(n,[[192,e*56],[213,e*68],[247,e*69],[293,e*64],[358,e*59],[656,e*59],[708,e*42],[772,e*29]],5.23,"#bdb09c"),hn(n,[[688,e*14],[730,e*23],[774,e*18],[846,e*32]],7.5,"#bcb8a8");for(let e of[-1,1]){let t=[];for(let i=0;i<=62;i++){let r=(i/62-.5)*2.501;t.push([229*Math.sin(r),e*242*Math.cos(r)])}hn(n,t,6.27,"#b9ac93"),hn(n,t,4.2,"#c0b398")}for(let e=0;e<12;e++){let t=He*e/12;if(Math.abs(Math.sin(t))>.998||Math.sin(t)<-.68&&Math.cos(t)<0)continue;let i=[188*Math.sin(t),198*Math.cos(t)],r=[229*Math.sin(t),242*Math.cos(t)];hn(n,[i,r],12.6,"#b4ae9d"),hn(n,[i,r],9.9,"#cbc1ad"),As(n,r[0],r[1],8,9,"#b3a998")}mt(n,-233,-165,110,193,"#90967b"),mt(n,-233,-165,103,189,"#586e40"),n.beginPath(),n.ellipse(415,190,145,146,0,0,He),n.lineWidth=6,n.strokeStyle="#bbaf96",n.stroke();for(let[e,t]of[[421,80],[604,90],[534,-64],[734,8]])hn(n,[[e,t],[e+45,t+2],[e+76,t-10]],6.5,"#b9ad92");n.restore();for(let e of Cs)e[0]>0&&Bd(n,...e)}var Hx=`
varying vec3 P;
void main(){
 P=(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*(P-cameraPosition),1.);
}`,Gx=`
varying vec3 P;
uniform sampler2D wideMap;
uniform sampler2D districtMap;
uniform vec3 districtRegion;
uniform sampler2D patchMap;
uniform sampler2D previousPatch;
uniform vec3 previousRegion;
uniform float transition;
uniform sampler2D trueColor;
uniform sampler2D river;
uniform vec2 screen;
uniform float hasRiver;
uniform vec3 region;
void main(){
 vec2 uv=(P.xz-vec2(-10900.,-17800.))/vec2(23000.,29400.);
 vec3 base=texture2D(wideMap,vec2(uv.x,1.-uv.y)).rgb;
 // The two high starting views extend well past the moving lane-marking tile.
 // Weight in a one-metre district survey of the same vector paths and shadows.
 vec2 midUV=(P.xz-districtRegion.xy)/districtRegion.z;
 float district=1.-smoothstep(.393,.496,max(abs(midUV.x),abs(midUV.y)));
 base=mix(base,texture2D(districtMap,midUV+.5).rgb,district);
 vec2 nearUV=(P.xz-region.xy)/region.z;
 float fade=1.-smoothstep(.38,.499,max(abs(nearUV.x),abs(nearUV.y)));
 vec3 closeC=texture2D(patchMap,nearUV+.5).rgb;
 vec3 now=mix(base,closeC,fade);
 if(transition<.999){
    vec2 lastUV=(P.xz-previousRegion.xy)/previousRegion.z;
    float f=1.-smoothstep(.38,.499,max(abs(lastUV.x),abs(lastUV.y)));
    vec3 last=mix(base,texture2D(previousPatch,lastUV+.5).rgb,f);
    now=mix(last,now,transition);
 }
 base=now;
 vec3 col=base;
 float d=length(P-cameraPosition);
 vec2 locEarth=(P.xz-vec2(-19000.,-25000.))/vec2(40000.,44000.);
 vec3 earth=texture2D(trueColor,vec2(locEarth.x,1.-locEarth.y)).rgb;
 earth=min(vec3(.688,.695,.709),pow(earth,vec3(.943,.911,.89))*vec3(.819,.866,.934));
 float aerial=smoothstep(170.,1530.,d);
 float boundary=smoothstep(.474,.503,max(abs(uv.x-.5),abs(uv.y-.5)));
 float green=smoothstep(.025,.084,base.g-base.r);
 float water=green*smoothstep(-.009,.045,base.b-base.g);
 vec3 em=vec3(0.);
 float light=1.;
 if(water>.25){
   vec2 q=P.xz*.076;
   float a=noise(q*vec2(1.7,6.)+vec2(.22,.13)*elapsed);
   float b=noise(q*vec2(6.,32.)+vec2(.61,.39)*elapsed);
   vec3 n=normalize(vec3((a-.46)*.19,1.,(b-.46)*.185));
   vec3 ray=normalize(P-cameraPosition);
   vec3 reflection=reflect(ray,n);
   float fresnel=pow(1.-sat(-dot(ray,n)),2.8);
   vec3 reflected=skyColor(reflection);
   if(hasRiver>.5){
      vec2 loc=gl_FragCoord.xy/screen;loc.y=1.-loc.y;
      loc+=vec2(a-.5,b-.5)*vec2(.014,.031);
      float edge=smoothstep(0.,.06,min(min(loc.x,1.-loc.x),min(loc.y,1.-loc.y)));
      reflected=mix(reflected,texture2D(river,loc).rgb,edge);
   }
   vec3 deep=base*vec3(1.026,.843,.754);
   col=deep*(.8-.47*fresnel);
   em=reflected*(.251+.52*fresnel);
   col+=sunlight*pow(sat(dot(reflection,sunDir)),330.)*.75;
   col*=.936+.092*b+.04*a;
   em+=col*night*.21;
 }else{
   float asphalt=smoothstep(-.015,.028,base.b-base.r)*(1.-smoothstep(.385,.62,base.r));
   float mixM=gray(2.,P.xz*.027);
   float pave=gray(1.,P.xz*.183);
   float road=gray(0.,P.xz*.116);
   float lawn=gray(3.,P.xz*.082);
   float ground=mix(.723+.53*pave,.691+.79*road,asphalt);
   ground=mix(ground,.49+1.02*lawn,green*.84);
   col*=ground*(.787+.385*mixM);
   col*=.91+.164*noise(P.xz*.084);
   float unpaved=1.-smoothstep(.014,.081,length(base-vec3(.643,.619,.565)));
   float w=max(max(unpaved*.56,green*.21),.068);
   float layer=max(district,fade);
   float surfaceDetail=mix(.76,.33,layer);
   float nearby=mix(w,surfaceDetail,aerial)*(1.-asphalt*.76*(1.-aerial*.33))*(1.-.49*green*(1.-smoothstep(780.,1510.,d)));
   nearby*=1.-.33*layer;
   col=mix(col,earth*(.893+.22*mixM)*(.876+.216*lawn),max(nearby,boundary));
   float pattern=smoothstep(.045,.12,base.r-base.b)*(1.-green);
   em+=vec3(.081,.051,.03)*night*pattern;
   float ringLights=abs(length(P.xz-vec2(-.4,.8))-57.);
   float rings=(.77+.23*cos(16.*atan(P.x,P.z)))*(1.-smoothstep(.1,22.,ringLights));
   em+=vec3(.94,.674,.405)*night*(.205*rings+.095*asphalt*(.63+.36*cos(P.z*.211+P.x*.17)));
 }
 vec3 lit=lighting(col,P,vec3(0.,1.,0.),shadowAt(P,vec3(0.,1.,0.)),1.);
 if(d>1280.){
     float town=dot(earth,LUMA);
     float cityLights=night*smoothstep(.402,.65,town)*(.78+.47*noise(P.xz*.1));
     vec3 farCol=earth*(skyLight*.84+.765*sunlight)+vec3(.49,.34,.163)*cityLights;
     lit=mix(lit,farCol,smoothstep(1280.,2540.,d));
 }
 lit+=spill(P.xz)*base*.62;
 gl_FragColor=outputColor(haze(lit+em,P));
}`,Wx=["","#829161","#7b9855","#667946","#63915a","#bdb6a8","#396d79"];function Ll(n,e,t=!0){t&&n.beginPath(),n.moveTo(e[0]*.1,e[1]*.1);for(let i=2;i<e.length;i+=2)n.lineTo(e[i]*.1,e[i+1]*.1)}function Dl(n,e){n.beginPath();for(let t of e)Ll(n,t,!1),n.closePath()}function Xx(n,e,t,i){let{k:r,w:s,mode:a,p:o}=e;if((a&4)!==0)return;let c=a&1,l=a&2;if(r===0){t===1&&(Ll(n,o),n.lineWidth=3.6,n.strokeStyle="#735f4d",n.stroke(),n.lineWidth=2.5,n.strokeStyle="#46433c",n.stroke(),n.lineWidth=1.6,n.strokeStyle="#998b75",n.stroke());return}if(!(r===1&&t===0)){if(t===0)Ll(n,o),n.lineWidth=s+(r<3?1.3:r<5?3.6:6.8),n.strokeStyle=l?"#88837b":r<3?"#afa99f":"#b6ad9f",n.stroke(),n.lineWidth=s+.76,n.strokeStyle="#807f79",n.stroke();else if(t===1)Ll(n,o),n.lineWidth=s,n.strokeStyle=r===1?"#c2b7a2":r===2?"#959390":r<4?"#77777a":"#585c64",n.stroke();else if(i&&r>=4&&s>=6){let f=Ae(Math.round((s-1.25)/3.5),2,6);for(let h=0;h<=f;h++){let u=h===0||h===f,d=(s-1.32)*(h/f-.5),m=h===Math.floor(f/2)&&!c;n.lineWidth=u?.136:m?.19:.145,n.strokeStyle=m?"#e8b756":u?"#ddddd1":"#dad8c8",!u&&!m&&n.setLineDash([3.8,5.75]),n.beginPath();for(let g=0;g<o.length;g+=2){let p=Math.max(0,g-2),v=Math.min(g+2,o.length-2),_=o[v]-o[p],M=o[v+1]-o[p+1],y=Math.hypot(_,M)||1,w=o[g]*.1-M/y*d,S=o[g+1]*.1+_/y*d;g===0?n.moveTo(w,S):n.lineTo(w,S)}n.stroke(),n.setLineDash([])}}}}function qx(n,e){n.save(),n.translate(-.4,.8),n.lineCap="butt";function t(r,s){n.beginPath(),n.arc(0,0,r,0,He),n.fillStyle=s,n.fill()}function i(r,s,a,o=[]){n.beginPath(),n.arc(0,0,r,0,He),n.lineWidth=a,n.strokeStyle=s,n.setLineDash(o),n.stroke(),n.setLineDash([])}t(64.65,"#555962"),t(45.5,"#c8bfa8"),t(44.35,"#657b38"),i(46.22,"#d7d6bc",.29),i(47.02,"#c9c3a0",.18),i(50.38,"#dbd9cf",.18,[3.3,5.25]),i(54.08,"#e4e2db",.17,[3.3,5.25]),i(57.87,"#e8e6db",.19,[3.54,5.76]),i(61.61,"#e6e4db",.18,[3.54,6.7]);for(let r=0;r<4;r++){n.rotate(le/2),n.strokeStyle="#eae8df",n.lineWidth=.18,n.beginPath(),n.arc(0,0,63.94,.49,1.09),n.stroke(),n.fillStyle="#e5e1cb";for(let s=0;s<3;s++){let a=49.04+s*4;n.beginPath(),n.moveTo(-1.9,a-.094),n.lineTo(.86,a-.094),n.lineTo(.86,a-.352),n.lineTo(2,a),n.lineTo(.86,a+.353),n.lineTo(.86,a+.093),n.lineTo(-1.9,a+.093),n.fill()}}t(42,"#9d946e"),t(41.35,"#626b32"),t(40.6,"#ba8a3b"),t(37,"#982d16"),n.fillStyle="#c7bfaf",n.fillRect(-20.7,-21.65,42,41.3);for(let r=0;r<4;r++)n.rotate(le/2),n.fillRect(-2.55,18.7,5.71,23.18);n.restore()}function Yx(n){n.fillStyle="#bbb29f",n.fillRect(-51,1019,102,59),n.fillRect(-80,1006,160,24),n.fillRect(-4,721,8,356),n.fillRect(-53,846,105,112);for(let e of[-1,1])n.save(),n.scale(e,1),n.fillStyle="#829849",n.fillRect(29,1013,46,16),n.fillRect(41,1042,20,15),n.fillStyle="#a19b86",n.fillRect(36,1029,41,6),n.fillStyle="#878568",n.fillRect(39,855,2.1,98),n.fillStyle="#99907f",n.fillRect(31,1040,2.7,37),n.restore()}function Zx(n){n.fillStyle="#c1b6a5",n.fillRect(1539,4094,70,333),n.fillRect(1545,4446,60,310),n.fillRect(1503,4508,143,73);for(let e=0;e<9;e++){n.fillStyle="#578994",n.fillRect(1548.5,4137+e*29.15,50.4,24.5),n.fillStyle="#b9b09e";for(let t=0;t<4;t++)n.fillRect(1548.5,4139+e*29.15+6*t,50.4,.69)}n.fillStyle="#ada495",n.fillRect(1528,4470,92,25);for(let e=0;e<7;e++)n.fillRect(1551,4825+e*145,46.8,111)}function Jx(n){n.save(),n.fillStyle="#b6ae9d",n.fillRect(-490,2213,60,61),n.fillRect(-467,2174,14,221),n.fillRect(-482,2271,44,25),n.fillRect(2378,5170,168,23),n.fillRect(2439,5114,46,252),n.fillRect(1458,-2403,245,83),n.fillStyle="#84915b";for(let e of[-1,1])n.fillRect(-460+e*22-5.1,2229,10.2,34),n.fillRect(2462+e*33-9,5174,18,16),n.fillRect(1581+e*65-18,-2379,36,42);n.fillStyle="#977f6a";for(let e=0;e<9;e++)n.fillRect(1472,-2391+e*7,218,.38);n.restore()}function $x(n){n.save(),n.translate(6968,-12982),n.rotate(.133);function e(a,o,c){n.strokeStyle=c,n.lineWidth=o,n.beginPath();for(let l of a)n.lineTo(l[0],l[1]);n.stroke()}function t(a,o,c,l,f){n.beginPath(),n.ellipse(a,o,c,l,0,0,He),n.fillStyle=f,n.fill()}n.fillStyle="#697f44",n.fillRect(-321,-278,1090,561);let i="#566f39",r="#bdb7aa",s="#ab9b82";for(let a of[-1,1]){let o=[];for(let c=0;c<75;c++){let l=-298+14*c,f=a*(216+24*Math.sin(l*.039)+7*Math.sin(l*.105));o.push([l,f]),t(l,f+23*a,11,19,i)}e(o,5.4,s);for(let c=0;c<8;c++){let l=189+c*11.1,f=[];for(let h=0;h<=20;h++)f.push([l*Math.sin(h*le/20),a*(l-36)*Math.cos(h*le/20)]);c%3===0&&e(f,5.9,r)}e([[221,a*18],[301,a*26],[366,a*54],[659,a*54],[728,a*26]],10.15,r),e([[286,a*12],[684,a*12]],4.5,s),e([[296,a*37],[472,a*36],[566,a*39],[709,a*44]],6.7,i);for(let c=0;c<11;c++)t(337+c*30,26*a,10.2,5.8,"#425c29")}e([[-632,0],[-123,0]],38,r),e([[-607,6],[-205,6]],3.6,"#817c72");for(let a=-533;a<-169;a+=31)for(let o of[-27,27])t(a,o,11,5,i);t(0,0,186,194,r),t(260,0,75,75,r),t(415,190,141,139,r),n.fillStyle=r,n.fillRect(379,-273,217,175),n.restore()}function jx(n){n.save(),n.fillStyle="#aea79b",n.fillRect(-6311,7122,260,109),n.fillRect(-6142,7299,379,161),n.fillStyle="#6e8037";for(let e=-6688;e<-5483;e+=34)if(!(Math.abs(e+6166)<36||Math.abs(e+5747)<42)){n.fillRect(e,7265.8,30.4,5.5);for(let t of[-1,1])n.fillRect(e,7266+22*t,27.43,5.09)}n.fillStyle="#bdb9a7";for(let e=0;e<23;e++)n.fillRect(-6139,7248+1.73*e,5.33,.848),n.fillRect(-6200,7248+1.73*e,5.33,.848),n.fillRect(-5778,7248+1.73*e,5.33,.848);n.restore()}function Wd(n){let e=[],t=[],i=[],r=[],s=new Cr(350);for(let[a,o,c,l]of n.b){let f={...Es(c[0]),type:3,flag:a,h:o*.1,rs:c,tri:l};e.push(f),s.add(f,3)}for(let[a,o]of n.l){let c={...Es(o[0]),type:1,k:a,rs:o};t.push(c),s.add(c)}for(let[a,o,c,l]of n.r){let f={...Es(l),type:2,k:a,w:o*.1,mode:c,p:l};i.push(f),s.add(f,f.w)}for(let a=0;a<n.t.length;a+=window.__MOBILE__?9:3){let o=n.t[a]*.5,c=n.t[a+1]*.5,l=n.t[a+2]*.1;if(Math.abs(o)<90&&Math.abs(c)<84||Math.abs(o)<61&&c>814&&c<1002||Math.abs(o)<10&&c>965&&c<1053)continue;let f={x:o,z:c,h:l,type:4,a:o-5,b:c-5,c:o+5,d:c+5};r.push(f),s.add(f)}return n.b=n.l=n.r=n.t=null,{blocks:e,roads:i,land:t,trees:r,world:s,wall:n.w}}function Gd(n,e,t,i,r,s){let{width:a,height:o}=n.canvas;n.resetTransform(),n.fillStyle="#a49e90",n.fillRect(0,0,a,o),n.scale(a/r,a/r),n.translate(r/2-t,r/a*o/2-i);let c,l,f,h;if(s){let d=e.world.near(t,i,r*.5+35);f=d.filter(m=>m.type===1).sort((m,g)=>m.k-g.k),l=d.filter(m=>m.type===2).sort((m,g)=>m.k-g.k),c=d.filter(m=>m.type===3),h=d.filter(m=>m.type===4)}else({blocks:c,land:f,roads:l,trees:h}=e);let u=(d,m,g)=>!s||Math.abs(d-t)<g+r/2&&Math.abs(m-i)<g+r/2;for(let d of f)Dl(n,d.rs),n.fillStyle=Wx[d.k],n.fill("evenodd"),d.k===6&&(n.strokeStyle="#948e72",n.lineWidth=.91,n.stroke());if(n.lineJoin="round",n.lineCap="round",s&&(u(7120,-12982,1260)||u(-6022,7304,1260)))for(let d of c)d.h<7||d.c-d.a<8||d.d-d.b<8||(Dl(n,d.rs),n.strokeStyle=d.h>28?"#81875b":"#9a9680",n.lineWidth=d.h>28?19:9,n.stroke(),n.strokeStyle="#b6b1a6",n.lineWidth=d.h>28?14.4:7,n.stroke(),n.strokeStyle="#8c8982",n.lineWidth=d.h>28?10.2:4.8,n.stroke(),n.strokeStyle="#b3afa4",n.lineWidth=d.h>28?4.6:2.2,n.stroke());u(1574,4600,800)&&Zx(n),u(7154,-12978,1300)&&$x(n),s&&u(7120,-12982,1170)&&Hd(n),Jx(n);for(let d=0;d<(s?3:2);d++)for(let m of l)Xx(n,m,d,s);if(u(0,0,80)&&qx(n,s),u(0,899,250)&&Yx(n),u(-6010,7247,800)&&jx(n),s&&u(-6010,7247,816)&&Vd(n),u(-200,-65,220)){n.fillStyle="#b9ae9c",n.fillRect(-349,-64,62,23);for(let d=-258;d<=-162;d+=8.1)for(let m=-56;m<=-21;m+=8.2)n.fillStyle="#72834c",n.fillRect(d,m,5.93,5.93)}if(n.save(),n.globalCompositeOperation="multiply",n.strokeStyle="rgba(52,48,43,.19)",s)for(let d of c)Dl(n,d.rs),n.lineWidth=6.8,n.globalAlpha=.35,n.stroke(),n.lineWidth=2.42,n.globalAlpha=.6,n.stroke(),n.lineWidth=.86,n.globalAlpha=1,n.stroke();else{n.fillStyle="rgba(54,56,49,.42)";for(let{rs:d,h:m}of c)n.save(),n.translate(m*.24,-m*.21),Dl(n,d),n.fill("evenodd"),n.restore()}if(n.fillStyle="rgba(26,43,19,.27)",s)for(let d of h)n.beginPath(),n.arc(d.x,d.z,d.h*.31,0,He),n.fill(),n.beginPath(),n.ellipse(d.x+.28*d.h,d.z-.27*d.h,d.h*.54,d.h*.37,-.61,0,He),n.fill();else for(let d of h)n.fillRect(d.x-2.75,d.z-2.75,5.5,5.5);n.restore()}async function Xd(n,e){let t=document.createElement("canvas");t.width=t.height=window.__MOBILE__?896:n.quality.samples===0?1792:2560;let i=t.getContext("2d",{alpha:!1,willReadFrequently:!0}),r=n.r.capabilities.maxTextureSize,s=n.quality.samples===0,a=!s&&n.quality.samples<=2,o=window.__MOBILE__?[1024,1308]:s?[2300,2940]:a||r<5880?[3174,4057]:null,c=window.__MOBILE__?[1024,1126]:s?[2140,2354]:a||r<4400?[2880,3168]:null,[l,f]=await Promise.all([pi("wide",!1,4,o),pi("sentinel",!1,2,c)]),h=new Bn(t);l.anisotropy=4,h.anisotropy=8,h.flipY=!1;let u=new H(1e5,1e5,750),d={value:u.clone()},m={value:1},g={value:h},p={value:h},v=[[-6022,7304],[7120,-12982]].map(([L,O])=>{let U=window.__MOBILE__?640:s?1280:a?2304:Math.min(r,3072),X=2290,$=document.createElement("canvas");$.width=$.height=U,Gd($.getContext("2d",{alpha:!1,willReadFrequently:!0}),e,L,O,X,!0);let N=new Bn($);return N.flipY=!1,N.anisotropy=4,{texture:N,center:new H(L,O,X)}}),_={value:v[0].texture},M={value:v[0].center},y=cn({...n.u,wideMap:{value:l},districtMap:_,districtRegion:M,patchMap:g,previousPatch:p,previousRegion:d,transition:m,trueColor:{value:f},region:{value:u}},Hx,Gx),w=new Cn(35e3,43e3);w.rotateX(-Math.PI/2);let S=n.mesh(w,!1,y);S.renderOrder=3,n.terrain.object=S;let E=e.land.filter(L=>L.k===6&&(L.c-L.a)*(L.d-L.b)>450),R=null,x=!1,b=0,C=-1,F=1/0,D=1/0,z=document.getElementById("groundWorker")?.textContent;if(z&&window.Worker&&window.OffscreenCanvas){let L=URL.createObjectURL(new Blob([z],{type:"text/javascript"}));try{R=new Worker(L),R.onmessage=O=>{let{image:U,x:X,z:$,token:N}=O.data;if(N!==b){U.close();return}x=!1;let ee=new zt(U);ee.flipY=!1,ee.anisotropy=8,ee.needsUpdate=!0,ee.onUpdate=()=>{U.close(),ee.onUpdate=null},p.value!==g.value&&p.value!==h&&p.value.dispose(),p.value=g.value,d.value.copy(u),g.value=ee,u.set(X,$,750),C=performance.now(),m.value=0},R.onerror=O=>{O.preventDefault(),R?.terminate(),x=!1,R=null}}catch{R=null}URL.revokeObjectURL(L)}function V(L,O){b++,x=!1;for(let U of new Set([p.value,g.value]))U!==h&&U.dispose();u.set(L,O,750),Gd(i,e,L,O,750,!0),h.needsUpdate=!0,d.value.copy(u),p.value=g.value=h,m.value=1,C=-1}return function(O,U,X=!1){let $=v[U<-6100?1:0];_.value=$.texture,M.value=$.center,C>=0&&(m.value=Math.min(1,(performance.now()-C)/670),m.value>=1&&(C=-1,p.value!==h&&p.value.dispose(),p.value=g.value)),(X||Math.max(Math.abs(O-F),Math.abs(U-D))>92)&&(F=O,D=U,n.terrain.nearWater=E.some(Pe=>Pe.a<O+465&&Pe.c>O-465&&Pe.b<U+465&&Pe.d>U-465&&((Pe.c-Pe.a)*(Pe.d-Pe.b)>2200||Pe.a<O+160&&Pe.c>O-160&&Pe.b<U+160&&Pe.d>U-160)));let N=Math.max(Math.abs(u.x-O),Math.abs(u.y-U));if(N<130&&!X)return;let ee=Math.round(O/90)*90,ye=Math.round(U/90)*90;if(ee===u.x&&ye===u.y)return;if(X||!R||N>277){V(ee,ye);return}if(x)return;x=!0;let je=e.world.near(ee,ye,410);try{R.postMessage({token:++b,x:ee,z:ye,width:t.width,span:750,items:je})}catch{R.terminate(),R=null,V(ee,ye)}}}var Zt=class{constructor(){this.pos=[],this.idx=[],this.color=[],this.type=[],this.uv=[]}v(e,t,i,r,s,a=0,o=0){this.pos.push(e,t,i),this.color.push(r>>16&255,r>>8&255,r&255),this.type.push(s),this.uv.push(a,o)}quad(e,t,i,r,s,a=0,o=1,c=1){let l=this.type.length;this.v(...e,s,a,0,0),this.v(...t,s,a,o,0),this.v(...i,s,a,o,c),this.v(...r,s,a,0,c),this.idx.push(l,l+1,l+2,l,l+2,l+3)}tri(e,t,i,r,s=0){let a=this.type.length;this.v(...e,r,s),this.v(...t,r,s),this.v(...i,r,s),this.idx.push(a,a+1,a+2)}box(e,t,i,r,s,a,o,c=0,l=0){let f=Math.cos(l),h=Math.sin(l),u=this.type.length;for(let d=-1;d<=1;d+=2)for(let m=0;m<4;m++){let g=(m===0||m===3?-.5:.5)*r,p=(m<2?.5:-.5)*a;this.v(e+g*f+p*h,t+s*.5*d,i+p*f-g*h,o,c)}this.idx.push(u,u+1,u+5,u,u+5,u+4,u+1,u+2,u+6,u+1,u+6,u+5,u+2,u+3,u+7,u+2,u+7,u+6,u+3,u,u+4,u+3,u+4,u+7,u+4,u+5,u+6,u+4,u+6,u+7,u+2,u+1,u,u+3,u+2,u)}rod(e,t,i,r,s=0,a=6,o=i){let c=new H(...e),l=new H(...t),f=l.clone().sub(c).normalize(),h=new H(0,Math.abs(f.y)<.995?1:0,Math.abs(f.y)<.995?0:1).cross(f).normalize(),u=f.clone().cross(h),d=this.type.length;for(let m=0;m<a;m++){let g=m/a*He,p=h.clone().multiplyScalar(Math.cos(g)).addScaledVector(u,Math.sin(g));this.v(...c.clone().addScaledVector(p,i).toArray(),r,s),this.v(...l.clone().addScaledVector(p,o).toArray(),r,s);let v=d+m*2,_=d+(m+1)%a*2;this.idx.push(v,_,_+1,v,_+1,v+1),m>0&&m<a-1&&this.idx.push(d,_,v,d+1,v+1,_+1)}}ring(e,t,i,r,s,a,o=0,c=90,l=t){let f=this.type.length;for(let h=0;h<=c;h++){let u=h/c*He,d=Math.cos(u),m=Math.sin(u);if(this.v(e+d*r,t,i+m*r,a,o,h/c*He*r,0),this.v(e+d*s,l,i+m*s,a,o,h/c*He*s,r-s),h){let g=f+2*h;this.idx.push(g-2,g-1,g,g,g-1,g+1)}}}roof(e,t,i,r,s=30){let a=this.type.length;for(let o of e)for(let c=0;c<o.length;c+=2)this.v(o[c]*.1,i,o[c+1]*.1,r,s);for(let o=0;o<t.length;o+=3)this.idx.push(a+t[o],a+t[o+2],a+t[o+1])}geo(){let e=new pt;return e.setIndex(this.idx),e.setAttribute("position",rt(new Float32Array(this.pos),3)),e.setAttribute("tint",rt(new Uint8Array(this.color),3,!0)),e.setAttribute("kind",rt(new Uint8Array(this.type),1)),e.setAttribute("uv",rt(new Float32Array(this.uv),2)),e.computeBoundingSphere(),e}get length(){return this.type.length}};function Bi(n,e,t=!0){let i=n.length-(t?0:2);for(let r=0;r<i;r+=2){let s=(r+2)%n.length,a=n[r]*.1,o=n[r+1]*.1,c=n[s]*.1,l=n[s+1]*.1,f=c-a,h=l-o,u=Math.sqrt(f*f+h*h);u<.02||e(a,o,c,l,f/u,h/u,u,r)}}function Ma(n,e,t,i,r,s,a,o,c=5527380){let l=(p,v,_)=>{let[M,y]=Qe(e,i,o,p,_);return[M,t+v,y]},f=l(-r/2,0,s/2),h=l(r/2,0,s/2),u=l(r/2,0,-s/2),d=l(-r/2,0,-s/2),m=l(-r*.34,a,0),g=l(r*.34,a,0);n.quad(f,h,g,m,c,2,r,s/2),n.quad(u,d,m,g,c,2,r,s/2),n.tri(d,f,m,c,2),n.tri(h,u,g,c,2),n.box(e,t+a,i,r*.74,.2,.2,Vn(c,1.32),0,o)}function Fh(n){let{x:e,z:t,flag:i,h:r,a:s,b:a,c:o,d:c,rs:l}=n,f=i%8,h=i>>3,u=o-s,d=c-a;if(r<25||Math.min(u,d)<11||u*d<172||f>4)return[];let m=l[0],g=0,p=0;for(let x=0;x<m.length;x+=2){let b=(x+2)%m.length,C=(m[b]-m[x])*.1,F=(m[b+1]-m[x+1])*.1,D=Math.hypot(C,F);D>g&&(g=D,p=-Math.atan2(F,C))}let v=Math.min(32,Math.min(u,d)),_=f===3||r>86,M=Math.min(Math.max(2.05,g*(_?.194:.126)),_?10.4:6.42),y=v*(_?.209:.155),w=_?4.68+h%6*.512:3.01+h%4*.46,S=[],E=(x,b)=>mn(m,x,b)&&!(l.length>1&&l.slice(1).some(C=>mn(C,x,b))),R=g>76?[-.324,0,.324]:g>46?[-.264,.264]:[(h%3-1)*.162];for(let x of R){let[b,C]=Qe(e,t,p,x*g,(h%5-2)*.053*v);if(!E(b,C))continue;let F=!0;for(let D of[-M,M])for(let z of[-y,y])E(...Qe(b,C,p,D*1.04,z*1.04))||(F=!1);F&&S.push([b,r+w*.5,C,M*2,w,y*2,p])}return S}function Nh(n,e,t){let i=e.flag>>3;for(let[r,s,a,o,c,l,f]of Fh(e)){let h=s+c*.5;if(!t){n.box(r,s,a,o,c,l,[8617072,9998212,7762795,7895417,10723737][i%5],67,f),n.box(r,h,a,o+.41,.27,l+.41,11644581,30,f),i%3!==0&&n.box(r,h+.56,a,o*.77,1.08,l*.72,7239029,67,f);continue}for(let d of[-1,1]){let[m,g]=Qe(r,a,f,d*(o*.5-.47),l*.5-.38);n.rod([m,h,g],[m,h+1.53,g],.072,6118486,38,4),n.box(m,h+1.62,g,.23,.22,.23,15086872,34)}if(e.h>54&&i%4===1){let[d,m]=Qe(r,a,f,o*.24,-l*.27);n.box(d,h+3.45,m,.17,6.9,.17,7829108,38);for(let g=0;g<3;g++)n.box(d,h+5.33+g*.6,m,2.25-g*.4,.117,.12,5591636,38,f)}let u=Math.max(2,Math.min(8,Math.floor(o/2.2)));for(let d=0;d<u;d++){let[m,g]=Qe(r,a,f,(d-(u-1)/2)*2.08,l/2+1.79),p=(_,M)=>mn(e.rs[0],...Qe(m,g,f,_,M));if(!p(-1,1.46)||!p(1,1.46)||!p(-1,-1.46)||!p(1,-1.46))continue;let v=e.h+1.63;n.box(m,v-.86,g,1.82,1.55,2.76,11515052,67,f);for(let _ of[-.63,.63]){let[M,y]=Qe(m,g,f,0,_);n.rod([M,v-.14,y],[M,v+.044,y],.53,4738123,38,8),n.box(M,v+.06,y,.09,.05,1.07,8816514,38,f)}}}}var Hn=3554105,Nl=11381664,Kx=13223087,Fl=10253121;function zh(n,e,t,i,r,s,a=Nl){n.ring(e,s,t,i,i-r,a,38,168),n.ring(e,s,t,i,i,Vn(a,.81),38,168,.016),n.ring(e,s,t,i-r,i-r,Vn(a,.78),38,168,.016)}function Bh(n,e,t,i,r,s,a,o=41,c=4,l=7,f=33){let h=n.length;for(let u=0;u<=c;u++){let d=(u/c-.5)*le,m=Math.max(.015,Math.cos(d))*r;for(let g=0;g<l;g++){let p=(g+u*.4)*He/l,v=o===41?.86+.25*at(f+g*19,u*62):1;if(n.v(e+m*Math.cos(p)*v,t+Math.sin(d)*s*v,i+m*Math.sin(p)*v,Vn(a,.73+.27*u/c),o),u>0){let _=h+u*l+g,M=h+u*l+(g+1)%l;n.idx.push(_-l,_,M,M,M-l,_-l)}}}}function Qx(n,e,t){let i=Yt(1231),r=-.4,s=.8;zh(n,r,s,45.52,.74,.22),zh(n,r,s,42.04,.364,.33,13155493),zh(n,r,s,40.85,.47,.24),n.ring(r,.248,s,44.78,42.16,4478506,41,148),n.ring(r,.329,s,44.65,42.34,5858084,41,229,.59);for(let a=0;a<338;a++){let o=He*a/338,c=r+43.53*Math.sin(o),l=s+43.53*Math.cos(o),f=.48+(a%17>=11?.25:0)+i()*.07;n.box(c,f*.5+.08,l,.858,f,1.87,Vn(6452009,.857+i()*.19),41,o),a%4===0&&n.box(r+44.82*Math.sin(o),.27,s+44.82*Math.cos(o),.081,.131,.178,Hn,38,o)}for(let a=0;a<4;a++){let o=a*le/2,c=(h,u)=>{let d=Math.sin(h),m=Math.cos(h),g=20.7/Math.max(m,d),p=g+(40.47-g)*u,v=h/(le/2)*(le/2-2*Math.asin(2.72/p))+Math.asin(2.72/p),_=p*Math.sin(v+o),M=p*Math.cos(v+o),y=Math.sin(v*13+u*4.44+.6*a)*.67+.35*Math.sin(v*18-u*5.7),w=u+y*.089,S=w>.765?14393390:w>.33?11869464:w>.21?15174433:a%2?12859468:13386035,E=.528+.162*Math.sin(u*le)+.088*y+Math.sin(v*50)*.033;return[_,E,M,S]},l=99,f=27;for(let h=0;h<l;h++)for(let u=0;u<f;u++){let d=h/l*le/2,m=u/f,g=[c(d,m),c(d+le*.5/l,m),c(d+le*.5/l,m+1/f),c(d,m+1/f)],p=Vn(g[0][3],.87+i()*.2),[v,_,M,y]=g.map(w=>w.slice(0,3));if(n.quad(v,_,M,y,p,42),u===0||u===f-1||h===0||h===l-1){let[w,S]=u===0?[v,_]:u===f-1?[M,y]:h===0?[v,y]:[_,M];n.quad(w,S,[S[0],.12,S[2]],[w[0],.12,w[2]],4345883,41),n.quad([w[0],.16,w[2]],[S[0],.16,S[2]],[S[0],0,S[2]],[w[0],0,w[2]],Kx,38)}for(let w=0;w<2;w++){let[S,E,R,x]=c(d+i()*le*.5/l,m+i()/f),b=.063+.115*i(),C=E+.04+i()*.126,F=Vn(i()<.17?7893541:x,.94+i()*.32);e.tri([S-b,E-.012,R+.023],[S+b*.88,C-.013,R-.069],[S+.016,C,R+b],F,42),e.tri([S-b*.47,C-.029,R-.11],[S+b*.29,C+.019,R+.053],[S+.022,E-.024,R],F,42)}}}for(let a=0;a<24;a++){let o=a*le/12+.13,c=r+41.6*Math.sin(o),l=s+41.6*Math.cos(o);n.box(c,.415,l,.65,.31,.39,4801343,38,o),n.box(c-.174*Math.sin(o),.582,l-.174*Math.cos(o),.48,.072,.23,16764540,34,o),t.push([c,.73,l,.48])}}function Oh(n,e,t,i=1.09,r=0){let[s,a]=e,[o,c]=t,l=Math.hypot(s-o,a-c),f=-Math.atan2(c-a,o-s),h=Math.max(1,Math.ceil(l/2.3)),u=r?4666924:12238005;for(let d=0;d<=h;d++){let m=d/h,g=s+(o-s)*m,p=a+(c-a)*m;n.box(g,i*.51,p,.119,i*1.02,.119,u,38,f),n.box(g,.154,p,.214,.301,.22,r?Nl:6316375,38,f),n.box(g,i+.06,p,.157,.13,.16,r?Fl:u,38,f)}for(let d of[.25,.77,1])n.box((s+o)*.5,d*i,(a+c)*.5,l,.071,.085,u,38,f);for(let d=0;d<h*5;d++)if(d%5){let m=d/(h*5);n.box(s+(o-s)*m,.552*i,a+(c-a)*m,.038,.825*i,.054,u,38,f)}}function gn(n,e,t,i,r,s=1,a=!0){let o=(f,h,u=0)=>{let[d,m]=Qe(t,i,r,f*s,u*s);return[d,h*s,m]},c=(f,h,u,d,m=u)=>n.rod(o(...f),o(...h),u*s,d,38,7,m*s);c([0,.025],[0,.36],.39,Nl,.32),c([0,.33],[0,1.31],.243,Hn,.19),c([0,1.23],[0,7.98],.145,Hn,.092);for(let f of[1.22,5.7,6.21,7.76])c([0,f],[0,f+.14],.184,Fl);let l=(f,h,u,d)=>{c([f,u-.26,h],[f,u,h],d*.48,Fl,d*.697),Bh(n,...o(f,u+d*.6,h),d*s,d*s*1.087,16573103,34,4,8)};if(a){for(let f of[-1,1]){c([0,6.5],[f*.33,7.04],.079,Hn),c([f*.33,7.04],[f*1.44,7.53],.078,Hn),c([0,7.54],[f*1.43,7.53],.076,Hn),l(1.43*f,0,7.81,.34);for(let h of[-.61,.61])c([0,7.63],[f*.61,8.01,h],.055,Hn),l(f*.61,h,8.18,.31)}c([0,7.7],[0,8.72],.114,Hn),l(0,0,8.73,.393),e.push([...o(0,8.14),2.35*s])}else c([0,7.65],[1.85,8.56],.079,Hn),n.box(...o(2.12,8.58),.95*s,.191,.54*s,5524804,38,r),n.box(...o(2.12,8.49),.78*s,.058,.51*s,16768418,34,r),e.push([...o(2.1,8.35),1.14*s])}function or(n,e,t,i){for(let r of[-1,1]){let[s,a]=Qe(e,t,i,.9*r,0);n.box(s,.32,a,.28,.641,.68,7630695,38,i)}for(let r=-2;r<=2;r++){let[s,a]=Qe(e,t,i,0,r*.133);n.box(s,.635,a,2.74,.105,.118,9066809,38,i)}}function ri(n,e,t,i,r,s,a){n.box(e,s*.5,t,r,s,r*.431,8551794,38,i),n.box(e,s,t,r+.16,.165,r*.431+.16,11774356,38,i);let o=Math.ceil(r*.96);for(let c=0;c<o;c++){let[l,f]=Qe(e,t,i,r*((c+.5)/o-.5),0);Bh(n,l,s+.18,f,.76,.662,a,41,4,7,c)}}function ey(n,e,t){Qx(n,e,t);for(let i=0;i<4;i++){let r=le/4+le*i*.5,s=(a,o=66.13)=>[-.4+o*Math.sin(r+a),.8+o*Math.cos(r+a)];for(let a=-6;a<6;a++){let o=a*.052,[c,l]=s(o,65.12),[f,h]=s(o+.052,65.12);n.box((c+f)*.5,.092,(l+h)*.5,3.401,.18,.42,Nl,38,r+o+.026),a!==0&&a!==-1&&Oh(n,s(o),s(o+.052))}for(let a of[-.32,0,.32]){let[o,c]=s(a,67.15);gn(n,t,o,c,r+a,1.18)}for(let a of[-.176,.175]){let[o,c]=s(a,68.73);ri(n,o,c,r+a,4.08,.623,6386227),or(n,...s(a,74.84),r+a+le)}for(let a of[-2,-1,0,1,2]){let[o,c]=s(a*.0314,66.4);n.rod([o,.014,c],[o,.82,c],.105,Hn,38,7),n.rod([o,.64,c],[o,.729,c],.11,Fl,38,7)}}for(let i of[-1,1]){for(let r=-115;r>=-570;r-=39)gn(n,t,(i>0?16:-14)-(r+96)*.011,r,i>0?le:0,1.08,!1);if(i===1)for(let r=0;r<5;r++)Oh(n,[1.02+r*.64,-92-r*53],[1.62+r*.64,-141-r*53],.882);for(let r=112;r<=680;r+=42)gn(n,t,i>0?10:-15,r,i>0?le:0,1.069,!1);for(let r=115;r<=565;r+=41)gn(n,t,r,(i>0?14:-15)-(r-98)*.034,i*le/2,1.034,!1);for(let r=-117;r>=-397;r-=34)gn(n,t,r,(i>0?26:-4)-(r+103)*.044,i*le/2,1.07,!0)}for(let i=0;i<16;i++){let r=-308+12.7*i;or(n,r,-34,0),i%2===1&&ri(n,r,-37,.04,4.81,.68,5466412)}}function ty(n,e,t){for(let i of[-1,1]){for(let r=15;r<104;r+=12){let s=1008+9*Math.cos(.011*r);gn(n,t,r*i,s,i*le/2,1.182,!0),r<50&&ri(n,r*i,s+2.73,0,4.8,.623,5993771)}for(let r=0;r<5;r++)Oh(n,[i*8.47,1009.1+r*13.1],[i*8.47,1021.8+r*13.1],.956,1);for(let r=0;r<7;r++)gn(n,t,110*i,1011-38*r,-i*le/2,1.13,!1);for(let r=0;r<7;r++)or(n,i*(12.6+r*6.71),1040,.02),ri(n,i*(12.6+r*6.71),1043,.012,4.87,.698,6449701);for(let r=0;r<13;r++){let s=879+r*7.3;r%3===0&&ri(n,22.8*i,s,le/2,3.96,.78,4283696)}}}function Ul(n,e,t,i,r){let s=Dn([3558955,3886117,4743211,4350524,4743228],at(e,t));n.rod([e,.028,t],[e,i*.65,t],i*.024,4535846,38,6,i*.016);for(let a=0;a<6;a++){let o=at(r,a)*.76;Bh(n,e+.176*Math.cos(a),i*(.29+a*.112),t+.178*Math.sin(a),i*(.188-.019*a),i*.196,Vn(s,.88+o*.215),41,4,9,r+20*a)}}function qd(n,e,t,i=!0){let r=i?1573.7:-460,s=i?4571.9:2240.8;for(let a of[-1,1]){for(let o=-2;o<=2;o++){let c=s+o*(i?18.23:13.21),l=r+a*(i?31:19.88);Ul(n,l,c,6.9+at(l,c)*3.15,o+ny(a)),o!==2&&(or(n,l-a*2.1,c+4,le/2),ri(n,l-a*2.2,c+7.52,le/2,3.56,.625,6188331)),i&&o%2===0&&Ul(n,l+6.4*a,c+3.62,7+at(l,c)*4.88,o+3)}for(let o of[-1,1]){let c=r+(i?20.41:10.6)*a,l=s+o*(i?24.47:13.4),f=i?8.4:5;for(let h=0;h<2;h++)ri(n,c-a*(h+.56)*f*.8,l,0,4.12,.61,4943918);gn(n,t,c,l,0,.61)}for(let o=0;o<8;o++){let c=r+(i?14.2:18.86)*a,l=s+45.12+17.15*o;i&&[4,6].includes(o)||Ul(n,c,l,6.36+at(c,l)*1.94,o+2)}}if(i)for(let a of[-1,1])for(let o=0;o<11;o++){let c=r+a*35.51,l=4122+o*29.1;gn(n,t,c,l,le/2,1.13);for(let f=0;f<3;f++)ri(n,c-6*a,l+9.6*f,le/2,6.7,.66,6783287)}}function ny(n){return n<0?19:0}function Yd(n,e,t,i,r,s){for(let a of[-1,1]){for(let o=0;o<10;o++){let c=i+a*(s?46:19),l=r+(s?1:-1)*(o*9.04+(s?25:51));o%3===0&&gn(n,t,c,l,0,s?.884:.77),ri(n,c+a*2.8,l,le*.5,6.45,.489,4878382),o%2&&(!s&&o<4||s)&&Ul(n,c+a*7.41,l,7.73+at(c,l)*2.5,o+8)}for(let o=0;o<5;o++){let c=i+a*(o*12.8+15),l=r+(s?36:-64);or(n,c,l,0)}}}function iy(n,e){let t=new pt;t.setAttribute("position",rt(new Float32Array(e.flatMap(a=>a.slice(0,3))),3)),t.setAttribute("size",rt(new Float32Array(e.map(a=>a[3])),1));let i={value:1},r=new bt({transparent:!0,depthWrite:!1,depthTest:!0,blending:Pn,uniforms:{night:n.u.night,px:i},vertexShader:`
   uniform float px;
   attribute float size;
   varying float brightness;
   void main(){
     vec4 v=modelViewMatrix*vec4(position,1.);
     float d=-v.z;
     v.z+=min(d*.18,size*.71);
     gl_Position=projectionMatrix*v;
     gl_PointSize=clamp(size*px*projectionMatrix[1][1]/d,1.,280.);
     brightness=(1.-smoothstep(180.,620.,d))*smoothstep(0.,3.,d);
   }`,fragmentShader:`
   uniform float night;
   varying float brightness;
   void main(){
     float r=length(gl_PointCoord-.5)*2.;
     if(r>1.)discard;
     float a=pow(max(0.,1.-r),2.86)*.66+.31*exp(-r*29.);
     gl_FragColor=vec4(1.,.635,.273,a*brightness*night);
   }`}),s=new Di(t,r);return s.frustumCulled=!1,s.renderOrder=90,n.scene.add(s),()=>{i.value=n.r.domElement.height*1.55,s.visible=n.u.night.value>.04}}function ry(n,e,t){let i=(r,s)=>Qe(6968,-12982,-.133,r,s);for(let r=0;r<56;r++){let s=He*r/56,[a,o]=i(185*Math.sin(s),197*Math.cos(s));if(Math.abs(Math.cos(3*s))<.176||Math.abs(Math.cos(s))<.112)continue;r%2===0?gn(n,t,a,o,s-le*.5-.133,1.044,!1):or(n,a,o,s-.133);let[c,l]=i(180*Math.sin(s),193*Math.cos(s));ri(n,c,l,s-.133,7.96,.61,6650932)}for(let r of[-1,1]){for(let s=0;s<18;s++){let[a,o]=i(319+s*20,14*r);gn(n,t,a,o,r*le/2-.133,.906,!1);let[c,l]=i(324+s*20,16*r);or(n,c,l,-.133)}for(let s=0;s<6;s++){let[a,o]=i(-195-s*23,18*r);gn(n,t,a,o,r*le/2-.133,.828,!1)}}for(let r=0;r<46;r++){let s=r*He/46,[a,o]=i(260+60.1*Math.sin(s),60.1*Math.cos(s));Math.cos(s)<-.28&&Math.cos(s)>-.81&&Math.sin(s)>.2||(n.box(a,1.31,o,.38,.78,.49,7633785,38,s),n.box(a,1.701,o,.42,.074,.51,16637606,34,s))}for(let r of[-1,1])for(let s=0;s<13;s++){let[a,o]=i(197+r*2.15*s,25*r);n.rod([a,0,o],[a,11.45,o],.085,10594727,38,7,.044),n.quad([a,11.41,o],[a,9.99,o],[a+2.68,9.84,o+.56],[a+2.68,11.26,o+.56],[12988447,3304391,15109943,6921318][s%4],46)}}function sy(n,e,t){for(let i of[-1,1]){for(let r=-6870;r<-5149;r+=36)if(!(Math.abs(r+6166)<25||Math.abs(r+5747)<24)&&(gn(n,t,r,7268+i*19.8,i*le/2,1.482,!1),!(r<-6500||r>-5570))){for(let s=0;s<4;s++)ri(n,r+s*7.85,7268+i*22.25,0,6.27,.516,5138724);or(n,r,7268+i*28,0)}for(let r=6600;r<7932;r+=34)Math.abs(r-7268)<27||Math.abs(r-7537)<19||gn(n,t,-6166+i*13.5,r,i>0?le:0,1.137,!1)}for(let i=-6711;i<-5419;i+=24)if(!(Math.abs(i+6166)<48||Math.abs(i+5747)<52)){n.box(i,.311,7268,23.93,.622,3.21,5136420,41);for(let r of[-1,1])n.box(i,.224,7268+1.68*r,23.98,.448,.24,9800829,38)}for(let i of[-6166,-5746])for(let r of[-1,1]){let s=i+r*24.2,a=7268+r*19.13;n.rod([s,0,a],[s,7.4,a],.209,Hn,38,7,.142),n.rod([s,6.57,a],[s,6.57,a-r*15.79],.097,Hn,38);for(let o=0;o<3;o++)n.box(s,6.21,a-r*(6.6+o*3.3),.42,.66,1.95,2307635,38),n.box(s+.24*r,6.19,a-r*(6.98+o*3.3),.12,.37,.37,1429365,34)}}function Zd(n){let e=[],t=[];function i(s,a,o,c){let l=new Zt,f=new Zt;c(l,f,e);let h=n.mesh(l.geo(),!0);h.name="\u8857\u9053\u4E0E\u56ED\u6797";let u=f.length?n.mesh(f.geo(),!1):null;t.push({x:s,z:a,m:h,detail:u,range:o})}i(0,0,873,ey),i(0,899,638,ty),i(1574,4499,788,(...s)=>qd(...s,!0)),i(-460,2241,539,(...s)=>qd(...s,!1)),i(2462,5254,528,(...s)=>Yd(...s,2462,5254,!1)),i(1581,-2422,671,(...s)=>Yd(...s,1581,-2422,!0)),i(7109,-12960,1100,ry),i(-6058,7260,1090,sy);let r=iy(n,e);return(s,a)=>{for(let o of t){let c=Math.hypot(s-o.x,a-o.z);o.m.visible=c<o.range,o.detail&&(o.detail.visible=c<205)}r()}}var ay=`
 varying vec2 vUv; varying vec3 P;
 void main(){vUv=uv;vec4 p=modelMatrix*vec4(position,1.);P=p.xyz;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*(P-cameraPosition),1.);}
`,oy=`
 varying vec2 vUv;varying vec3 P;uniform sampler2D letters;
 void main(){
  vec4 s=texture2D(letters,vUv);
  if(s.a<.22)discard;
  vec3 col=s.rgb*(.87+.54*night);
  gl_FragColor=outputColor(haze(col,P));
 }
`;function Jd(n,e,t){t.push(["\u5F00\u5143\u5546\u57CE",69.2,25.8,68,26,4.08,-3*le/4,1],["\u5F00\u5143\u5546\u57CE",141,26.7,34.16,26.6,4.9,le,1],["\u949F\u697C\u996D\u5E97",-72.5,25.21,66.62,22.9,3.62,le*.75,1],["\u9655\u897F\u6587\u5B9D\u658B",-205,14.5,-86.9,15,.1+2.8,0,2],["\u957F\u5B89",-88,4.45,-95,4.9,1.25,0,2]);let i=[],r=new Map;for(let[s,a,o,c,l,f,h,u]of t){let d=s+"_"+u,m=r.get(d);if(!m){let v=l>=7?1024:l>=4?768:384,_=document.createElement("canvas");_.width=v,_.height=Math.min(v,Math.round(v*f/l));let M=_.getContext("2d");if(u!==1&&u!==3&&u!==4){M.fillStyle=u===2?"#48281c":u===5?"#5D1B0C":"#162734",M.fillRect(0,0,v,_.height),M.strokeStyle="#d8a751";for(let x of[5,12])M.lineWidth=x===5?5:2,M.strokeRect(x,x,v-2*x,_.height-2*x)}let y=u===4?8:32,w=[...s],S=(v-2*y)/w.length,E=Math.min(S*.973,_.height*(u===1||u===4?.94:.762));M.font="bold "+E+"px "+(u===1||u===3?'"Microsoft YaHei", sans-serif':'"STKaiti",KaiTi,serif'),M.fillStyle=u===1?"#c83b27":u===3?"#e6edea":u===4?"#D99829":u===5?"#ffe586":"#f3c677",M.shadowColor="#301405",M.shadowOffsetY=4,M.shadowBlur=8,M.textBaseline="middle",M.textAlign="center",w.forEach((x,b)=>M.fillText(x,y+S*(b+.5),_.height*.516));let R=new Bn(_);R.anisotropy=8,m=cn({...n.u,letters:{value:R}},ay,oy,{side:$n}),r.set(d,m)}let g=new Cn(l,f);g.rotateY(h),g.translate(a,o,c);let p=n.mesh(g,!1,m);i.push({obj:p,x:a,z:c,range:u===3?1380:520})}return(s,a)=>{for(let o of i)o.obj.visible=Math.hypot(s-o.x,a-o.z)<o.range}}var jd=[[-.8,825,994,3.15,5.1],[-74,811,875,7.4,3],[73,811,875,7.4,3],[-88,811,875,4.9,3],[88,811,875,4.9,3],[-1349,795,881,10.9,1],[-1006,795,881,5.85,3],[-724,795,881,10.91,1],[641,795,881,8.6,2],[1496,785,860,10.45,1.15],[1837,762,848,9.3,1.6],[25,-1940,-1770,3.55,4.6],[-42,-1900,-1770,8.72,2.1],[91,-1900,-1770,8.7,2.1],[-1287,-1850,-1740,9.34,1.9],[1249,-1900,-1790,8.62,1.9],[1456,-1900,-1790,10,1.1],[1679,-1900,-1790,8.41,2.32],[1835,-1900,-1790,9,1.95]],Kd=[[3,-2110,-1920,3.54,4.79],[-61,-2040,-1920,7.85,2.05],[65,-2040,-1920,7.85,2.05],[-1136,-2040,-1920,11.3,.95],[18,2170,2380,3.68,4.61],[-45,2170,2300,7.38,2.11],[77,2170,2300,7.38,2.11],[-1176,2170,2300,9.25,1.55]];function $d(n,e,t){for(let[i,r,s,a,o]of n)if(t>=r&&t<=s&&Math.abs(e-i)<a)return Math.min(9.8,o+Math.sqrt(a*a-(e-i)*(e-i))*.82);return 0}function zl(n,e){return $d(jd,n,e)||$d(Kd,e,n)}function Qd(n,e,t,i){let[r,s]=e.wall,a=new Zt;a.roof(r,s,12,10394002,33);let o=new Map,c=[],l=(u,d)=>{let m=Math.floor(u/370)+Math.floor(d/370)*100;return o.has(m)||o.set(m,new Zt),o.get(m)},f=[];for(let u=0;u<r.length;u++){let d=r[u],m=u===0;Bi(d,(g,p,v,_,M,y,w)=>{let S=-Math.atan2(y,M),E=(g+v)*.5,R=(p+_)*.5,x=l(E,R),b=Math.abs(M)>.85,C=Math.abs(y)>.85,D=(b||C)&&(b?jd:Kd).some(([L,O,U,X])=>b?p>=O&&p<=U&&L+X>=Math.min(g,v)&&L-X<=Math.max(g,v):g>=O&&g<=U&&L+X>=Math.min(p,_)&&L-X<=Math.max(p,_)),z=D?Math.ceil(w/.59):1;for(let L=0;L<z;L++){let O=g+(v-g)*L/z,U=p+(_-p)*L/z,X=g+(v-g)*(L+1)/z,$=p+(_-p)*(L+1)/z,N=D?zl(O,U):0,ee=D?zl(X,$):0;if(N===0&&ee>0&&(ee=0),ee===0&&N>0&&(N=0),a.quad([O,N,U],[O,12,U],[X,12,$],[X,ee,$],8946816,32),N>0){let ye=m?19:5;a.quad([O,N,U],[X,ee,$],[X-y*ye,ee,$+M*ye],[O-y*ye,N,U+M*ye],6314318,32),x.quad([O+y*.065,N,U-M*.065],[O+y*.065,N+.47,U-M*.065],[X+y*.065,ee+.47,$-M*.065],[X+y*.065,ee,$-M*.065],11576980,7)}}a.box(E,11.83,R,w+.08,.36,.39,7367781,32,S),a.box(E,12.34,R,w+.14,m?.84:.69,m?.85:.54,9341313,32,S),x.box(E,12.731,R,w+.11,.105,.92,10130310,33,S);let V=Math.floor(w/(m?2.02:4.42));for(let L=0;L<V;L++){let O=(L+.5)*w/V,U=g+M*O,X=p+y*O;if(x.box(U,13.022,X,m?1.34:.46,m?.62:.48,m?.84:.58,9670020,32,S),x.box(U,13.36,X,m?1.39:.57,.132,m?.89:.62,11576984,33,S),L%5===0&&(m||u>2)){let $=U-y*.75,N=X+M*.75;x.box($,13.63,N,.123,3.24,.123,5191467,0),x.box($,15.29,N,.62,.096,.63,7095338,0),x.box($,14.873,N,.49,.68,.49,13122593,34,S),x.box($,14.46,N,.53,.095,.53,9789999,0)}}if(m&&w>11.3&&w<23.9&&(b&&(Math.abs(R-855)<42||R<-1801)||C&&(E<-1993||E>2235))){if(Math.abs(E)<154&&Math.abs(R)>700||Math.abs(R)<107&&Math.abs(E)>1920)return;let L=E-y*7,O=R+M*7;if(!mn(r[0],L,O)||r.slice(1).some(U=>mn(U,L,O)))return;x.box(L,14.28,O,9.85,4.44,6.87,10325108,1,S),Ma(x,L,16.61,O,13.62,9.74,3.42,S,5461591),t.box(L,16.24,O,11.25,8.48,7.5,S);for(let U=-2;U<=2;U++){let[X,$]=Qe(L,O,S,U*1.84,3.486);x.box(X,14.74,$,.81,1.38,.1,4664353,4,S)}}})}for(let[u,d]of[[-1988,-1796],[2221,-1852],[2225,805],[-1961,844]])a.box(u,15.35,d,17.7,6.7,12.9,9132096,4),Ma(a,u,18.8,d,21.5,16.7,4.48,0),t.box(u,17.85,d,19,12,14.9,0);let h=n.mesh(a.geo(),!0);for(let u of o.values()){if(!u.length)continue;let d=n.mesh(u.geo(),!0),{center:m,radius:g}=d.geometry.boundingSphere;c.push({m:d,x:m.x,z:m.z,radius:g})}return(u,d)=>{h.visible=d<n.quality.range+980;for(let m of c)m.m.visible=Math.hypot(u-m.x,d-m.z)<n.quality.range*.64+m.radius}}function ly(n,e){let t=[],i=[],r=Yt(67241),s=[];for(let[h,u,d,m,g,p,v,_]of e)for(let M=0;M<g;M++)for(let y=0;y<p;y++){let w=h+(y/(p-1)-.5)*(d-1.47),S=u+(M/(g-1)-.5)*(m-1.32),E=v>3?95:58,R=M*.494+y*.347+u%2.43;s.push([w,S,v,R,_]);for(let x=0;x<E;x++)t.push(w,.439,S),i.push((x+.67*r())/E,v,R,_+r()*.989)}let a=new pt;a.setAttribute("position",rt(new Float32Array(t),3)),a.setAttribute("seed",rt(new Float32Array(i),4));let o={value:800},c=new bt({transparent:!0,blending:Pn,depthWrite:!1,uniforms:{night:n.u.night,elapsed:n.u.elapsed,px:o,beneath:n.u.beneath},vertexShader:`
    uniform float night,elapsed,px,beneath;
    attribute vec4 seed;
    varying vec4 color;
    void main(){
      float radial=fract(seed.w);
      float travel=sqrt(2.*seed.y/9.81);
      float age=fract(seed.x+elapsed/(travel*2.06))*travel*2.06;
      float wave=sin((elapsed-age)*1.68+seed.z);
      float beat=.34+.66*pow(.5+.5*wave,1.24);
      float velocity=9.81*travel*sqrt(beat);
      float height=velocity*age-4.905*age*age;
      float bearing=radial*152.1+seed.x*317.;
      float spread=(.03+.186*radial)*age*(.5+.59*age);
      vec2 displacement=vec2(cos(bearing),sin(bearing))*spread;
      vec3 world=position+vec3(displacement.x+.056*age*age,height,displacement.y);
      vec4 view=modelViewMatrix*vec4(world,1.);
      float d=-view.z;
      if(height<0.||d>780.||d<.07){
          gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;color=vec4(0.);return;
      }
      float size=px*projectionMatrix[1][1]*(.019+radial*.055)/d;
      gl_Position=projectionMatrix*view;
      gl_PointSize=clamp(size,1.21,15.);
      float phase=.5+.5*sin(elapsed*.745+seed.z*.612);
      vec3 tint=seed.w<1.?mix(vec3(.085,.43,.71),vec3(.27,.81,.894),phase):
                    mix(vec3(.992,.091,.271),vec3(.351,.207,.972),phase);
      color=vec4(mix(vec3(.56,.724,.812),tint,night),(.174+.51*night)*(.43+.65*radial));
      color.a*=min(1.,.094+.76*size)*(1.-smoothstep(247.,780.,d))*(1.-.48*beneath);
    }`,fragmentShader:`
      varying vec4 color;
      void main(){
         float a=1.-length(gl_PointCoord-.5)*2.;
         if(a<=0.)discard;
         gl_FragColor=vec4(color.rgb,color.a*a*a);
      }`}),l=new Di(a,c);l.frustumCulled=!1,l.renderOrder=84,l.name="\u96C1\u5854\u5357\u8DEF \xB7 \u8D77\u4F0F\u55B7\u6CC9",n.scene.add(l);let f=cy(n,s);return h=>{l.visible=f.visible=h,o.value=n.r.domElement.height}}function cy(n,e){let t=new ci,i=[],r=[],s=26;for(let c=0;c<=s;c++){for(let l of[-1,1])i.push(l,c/s,0);if(c){let l=(c-1)*2;r.push(l,l+1,l+2,l+2,l+1,l+3)}}t.setAttribute("position",rt(new Float32Array(i),3)),t.setIndex(r),t.setAttribute("nozzle",new On(new Float32Array(e.flatMap(c=>c.slice(0,4))),4)),t.setAttribute("zone",new On(new Float32Array(e.map(c=>c[4])),1)),t.instanceCount=e.length;let a=new bt({transparent:!0,depthWrite:!1,blending:Pn,side:Lt,forceSinglePass:!0,uniforms:{elapsed:n.u.elapsed,night:n.u.night},vertexShader:`
      attribute vec4 nozzle;
      attribute float zone;
      uniform float elapsed,night;
      varying vec4 tone;
      varying vec2 strip;
      void main(){
         float t=position.y;
         float age=t*sqrt(2.*nozzle.z/9.81);
         float wave=sin((elapsed-age)*1.68+nozzle.w);
         float beat=.34+.66*pow(.5+.5*wave,1.24);
         float altitude=9.81*age*(sqrt(2.*nozzle.z/9.81*beat)-age*.5);
         float r=.047+.099*t*t;
         vec3 side=normalize(vec3(cameraPosition.z-nozzle.y,0.,nozzle.x-cameraPosition.x)+.0001);
         vec3 x=vec3(nozzle.x+.052*age*age,.434+altitude,nozzle.y);
         float d=length(cameraPosition-x);
         float size=max(r,d*.00098);
         float amplitude=r/size;
         x+=side*(position.x*size+t*.022*sin(t*19.+nozzle.x-elapsed*9.));
         gl_Position=projectionMatrix*viewMatrix*vec4(x,1.);
         strip=position.xy;
         float a=.5+.5*sin(elapsed*.745+nozzle.w*.612);
         vec3 color=zone>.5?mix(vec3(.981,.042,.258),vec3(.311,.139,.995),a):
                             mix(vec3(.064,.447,.773),vec3(.272,.917,.963),a);
         tone=vec4(mix(vec3(.7,.74,.775),color,night),(.47+.49*night)*amplitude);
      }`,fragmentShader:`
      varying vec4 tone;
      varying vec2 strip;
      void main(){
         float edge=1.-smoothstep(.07,1.,abs(strip.x));
         gl_FragColor=vec4(tone.rgb+.111*edge,tone.a*edge*(1.-smoothstep(.172,1.,strip.y)));
      }`}),o=n.mesh(t,!1,a);return o.frustumCulled=!1,o.renderOrder=82,o.name="\u5F00\u5143\u5E7F\u573A \xB7 \u6C34\u67F1",o}function hy(n,e){let t=[],i=[],r=[],s=[];for(let[l,f,h,u,d]of e)for(let m=-3;m<=3;m++){let g=t.length/3;for(let p=0;p<4;p++)t.push(l,f,h+m*.819),i.push(u,d,m*.333),r.push(p%2*2-1,p>>1);s.push(g,g+1,g+2,g+2,g+1,g+3)}let a=new pt;a.setAttribute("position",rt(new Float32Array(t),3)),a.setAttribute("sweep",rt(new Float32Array(i),3)),a.setAttribute("uv",rt(new Float32Array(r),2)),a.setIndex(s);let o=new bt({transparent:!0,blending:Pn,depthWrite:!1,side:Lt,forceSinglePass:!0,uniforms:{elapsed:n.u.elapsed,night:n.u.night},vertexShader:`
       uniform float elapsed,night;
       attribute vec3 sweep;
       varying vec2 tc;
       varying vec4 col;
       void main(){
         float swing=sin(elapsed*.226+sweep.y);
         vec3 dir=normalize(vec3(-sweep.x,.342+.29*swing+.081*sweep.z,sweep.z*.63+sweep.y*.358));
         vec3 eye=normalize(cameraPosition-position),perp=normalize(cross(dir,eye));
         float wave=.5+.5*sin(elapsed*.316+sweep.x);
         vec3 world=position+dir*uv.y*119.+perp*uv.x*(.218+uv.y*4.12);
         gl_Position=projectionMatrix*modelViewMatrix*vec4(world,1.);
         tc=uv;
         col=vec4(mix(vec3(.235,.421,1.),vec3(.683,.831,1.),wave),night*night*.188*(.41+.59*wave));
         col.a*=1.-smoothstep(378.,1120.,length(cameraPosition-position));
       }`,fragmentShader:`
       varying vec4 col;
       varying vec2 tc;
       void main(){
         float value=exp(-tc.x*tc.x*4.9)*pow(max(0.,1.-tc.y),2.55);
         gl_FragColor=vec4(col.rgb,col.a*value);
       }`}),c=n.mesh(a,!1,o);return c.frustumCulled=!1,c.renderOrder=83,c.name="\u8D1E\u89C2\u5E7F\u573A \xB7 \u6D17\u5899\u5C04\u706F",l=>{c.visible=l&&n.u.night.value>.12}}function ep(n,e,t){let i=ly(n,e),r=hy(n,t);return(s,a,o)=>{i(o&&Math.abs(s-1572)<795),r(o)}}var tp=`
attribute vec4 shape;
attribute vec2 variety;
varying vec2 tc;
varying vec3 P;
varying vec2 kind;
varying vec2 loc;
void main(){
  vec3 center=position;
  vec3 ray=normalize(cameraPosition-position);
  vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);
  vec3 up=normalize(cross(ray,right));
  float sprite=shape.z;
  vec2 q=uv;
  vec2 dims=shape.xy;
  if(sprite<7.5){
    float turn=smoothstep(.28,.93,ray.y);
    if(turn>.67){
      sprite=8.+mod(sprite,3.);
      center.y+=shape.y*.21;
      dims*=.82;
    }else{
      up=mix(vec3(0.,1.,0.),up,turn);
      center.y+=shape.y*.066*turn;
    }
  }
  P=center+(q.x-.5)*right*dims.x+(q.y-.5)*up*dims.y;
  loc=q;
  tc=vec2(mod(sprite,4.),2.-floor(sprite/4.));
  tc=(tc+mix(vec2(.006),vec2(.994),vec2(shape.w>0.?q.x:1.-q.x,q.y)))/vec2(4.,3.);
  kind=variety;
  gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*(P-cameraPosition),1.);
}`,np=`
varying vec2 tc;
varying vec2 loc;
varying vec3 P;
varying vec2 kind;
uniform sampler2D canopy;
void main(){
  vec4 leaf=texture2D(canopy,tc);
  if(leaf.a<.42)discard;
  vec3 n=normalize(vec3((loc.x-.5)*1.29,.16+loc.y,1.-length(loc-.5)));
  float sh=shadowAt(P,vec3(0.,1.,0.));
  vec3 col=leaf.rgb*vec3(kind.y,.95+.05*kind.y,.98)*kind.x;
  vec3 lit=col*((skyLight*.77+sunlight*(.76*sh))*(.87+.14*n.y));
  lit+=col*spill(P.xz)*(.81+.61*(1.-loc.y));
  gl_FragColor=outputColor(haze(lit,P));
}`;function uy(n,e,t,i=!1){let r=[],s=[],a=[],o=[],c=[],l=new Zt;function f(d,m,g,p,v,_,M,y,w){let S=r.length/3;for(let E=0;E<4;E++)r.push(d,m,g),s.push(M,w),o.push(p,v,_,y);c.push(S,S+1,S+2,S,S+2,S+3),a.push(0,0,1,0,1,1,0,1)}for(let d of t){let{x:m,z:g,h:p}=d,v=Yt(Math.abs(m*43683+g*5193)|0),_=.71+v()*.31,M=v()*.35+.82,y=v()*.32+.83,w=v()>.5?1:-1;if(!i){f(m,p*.48,g,_*p,p,Math.floor(v()*8),M,w,y);continue}let S=5653816;l.rod([m,0,g],[m,p*.59,g],.038*p,S,38,7,p*.011);let E=Math.floor(v()*3),R=v()*He;for(let x=0;x<8;x++){let b=R+x*2.38,C=p*(.134+v()*.151)*_,F=p*(.512+.16*v()+x*.023),D=m+Math.cos(b)*C,z=g+Math.sin(b)*C;l.rod([m,p*(.236+x*.036),g],[D,F,z],p*.014,S,38,5,p*.0048);let V=p*(.36+.162*v());f(D,F+p*.051,z,V,V*.92,8+E,(.74+.035*x)*M,v()>.5?1:-1,y)}f(m,p*.81,g,.63*p*_,.54*p,8+E,M,w,y)}let h=new pt;h.setAttribute("position",rt(new Float32Array(r),3)),h.setAttribute("uv",rt(new Float32Array(a),2)),h.setAttribute("variety",rt(new Float32Array(s),2)),h.setAttribute("shape",rt(new Float32Array(o),4)),h.setIndex(c),h.computeBoundingSphere(),h.boundingSphere.radius+=10;let u=n.mesh(h,!1,e);return u.name="\u8857\u5DF7\u6811\u51A0",u.renderOrder=1,l.length?[u,n.mesh(l.geo(),!0)]:[u]}function fy(n){let e=Yt(155903);function t(a,o,c){if(n.world.at(a,o).some(f=>f.type===3&&a>=f.a&&a<=f.c&&o>=f.b&&o<=f.d&&mn(f.rs[0],a,o)))return;let l={x:a,z:o,h:c,type:4,a:a-4,b:o-4,c:a+4,d:o+4};n.trees.push(l),n.world.add(l)}function i(a,o,c,l,f,h=8){for(let u=0;u<f;u++)t(a+e()*c,o+e()*l,h*(.76+.5*e()))}for(let a of[-1,1]){for(let o=85;o<785;o+=9.3)o<717&&(t(a*(17.2+e()*2),o,6.7+3*e()),t(a*(16.9+e()),-o,7.4+e()*3.4)),t(o,17.1+2*e(),6.7+2.1*e()),t(o,-18.8+2*e(),6.7+2.8*e()),t(-o,19.8-o*.002+2.7*e(),7.1+2*e()),o>328&&t(-o,-12.2+2.9*e(),7.1+2*e());for(let o=0;o<23;o++){let c=1574+a*(44+e()*24);t(c,4485+o*12,8+7*e()),t(1574+a*35,4110+12*o,6.5+3.3*e()),t(1574+a*(83+e()*43),4122+o*13,8.3+5*e())}i(1574+a*116-43,4488,76,290,205,11.5),i(-460+a*75-30,2168,51,225,114,12);for(let o=0;o<8;o++)t(a*28+e()*6,850+5.8*o,5+e()*2.6);for(let o=0;o<7;o++)t(a*(19+5.7*o),943,6+e()*2);i(1458+a*240,-2588,133,115,55,8)}i(-282,-81,132,15,19,7.2),i(-354,-160,62,47,20,9),i(-408,-45,54,29,14,8),i(-145,-94,35,9,6,7.6);for(let a=0;a<9;a++)t(-154+8.3*a,-76,6.7+e()*2),t(-278+11.4*a,-14,5.7+e()*2);function r(a,o,c){t(6968+Math.cos(.133)*a-Math.sin(.133)*o,-12982+Math.sin(.133)*a+Math.cos(.133)*o,c)}function s(a,o){return!(Math.hypot(a,o*.946)<195||Math.hypot(a-260,o)<78||Math.hypot(a-412,o-191)<141||o<-81&&a>365&&a<608||o>94&&a>478&&a<612||a<-152&&a>-295&&o<-44||a>280&&Math.abs(o)<63||a<0&&Math.abs(o)<22||a>179&&a<351&&(Math.abs(o-1.74*(a-273))<26&&o>0||Math.abs(o+.65*(a-195))<25&&o<0)||a<234&&Math.hypot(a,o)<226&&Math.abs(Math.cos(Math.atan2(a,o)*3))<.19)}for(let a of[-1,1]){for(let o=0;o<54;o++){let c=301+7.8*o;r(c,a*(47+e()*2),5.6+e()*2.8),r(c,a*(54+e()*2),6.1+e()*2.9),o<22&&r(-212-o*5.93,a*(24.31+e()*3),7+e()*3)}for(let o=0;o<94;o++){let c=-306+o*11.34,l=a*(268+e()*5);s(c,l)&&r(c,l,7.13+e()*3.9)}for(let o=0;o<117;o++){let c=-6559+o*8.66;Math.abs(c+6166)<25||Math.abs(c+5747)<28||(t(c,7268+a*(22.84+e()*2.24),7.4+e()*3.22),o%2&&t(c,7268+e()*1.76,4.7+e()*1.14))}for(let o=0;o<85;o++){let c=6991+8*o;Math.abs(c-7267)>24&&Math.abs(c-7538)>20&&t(-6166+a*16.12,c,7.25+e()*2.28)}}for(let a=0;a<2920;a++){let o=-320+e()*1053,c=-265+e()*526;!s(o,c)||e()<.19||(o>229&&o<378||o<-48)&&Math.cos(.05*o+.028*c)<-.82||r(o,c,4.46+e()*5.44)}for(let a=0;a<5;a++){let o=-6104+71*a;for(let c=0;c<6;c++)t(o+10.37*c,7303,4.31+e()*2.43)}for(let a=0;a<89;a++){let o=-13288+a*8.5;Math.abs(o+13060)>35&&t(6337+Math.sin(o*.012)*21,o,6.8+e()*5.71)}kd((a,o,c)=>{for(let l of n.world.at(a,o)){if(l.type===4&&(l.x-a)**2+(l.z-o)**2<7.65)return;if(l.type!==2||l.mode&4)continue;let f=l.w*.5+1.08;if(!(l.a>a+f||l.c<a-f||l.b>o+f||l.d<o-f))for(let h=2;h<l.p.length;h+=2){let u=l.p[h-2]*.1,d=l.p[h-1]*.1,m=l.p[h]*.1-u,g=l.p[h+1]*.1-d,p=Ae(((a-u)*m+(o-d)*g)/(m*m+g*g||1),0,1);if((u+m*p-a)**2+(d+g*p-o)**2<f*f)return}}t(a,o,c)});for(let a=0;a<3900;a++){let o=e()*3980-1860,c=e()*2520-1740;Math.abs(o)<45||Math.abs(c)<26||Math.abs(o)<396&&Math.abs(c)<123||t(o,c,6+e()*6)}}function ip(n,e){let t=cn({...n.u,canopy:n.u.leafTex},tp,np),i=[],r=[],s=[],a=[],o=[],c=Yt(517982);for(let[h,u,d,m]of e)for(let g=0;g<5;g++){let p=i.length/3,v=g*2.39996,_=g===0?0:m*(.26+.191*c()),M=h+_*Math.cos(v),y=d+_*Math.sin(v),w=u+.232+(c()-.5)*.47*m,S=m*(g===0?1.081:.488+.357*c()),E=8+Math.floor(c()*3),R=c()>.5?1:-1,x=.793+.416*c(),b=.922+.287*c();for(let C=0;C<4;C++)i.push(M,w,y),r.push(x,b),a.push(S,S*.978,E,R);o.push(p,p+1,p+2,p,p+2,p+3),s.push(0,0,1,0,1,1,0,1)}let l=new pt;for(let[h,u,d]of[["position",i,3],["variety",r,2],["shape",a,4],["uv",s,2]])l.setAttribute(h,rt(new Float32Array(u),d));l.setIndex(o);let f=n.mesh(l,!1,t);return f.name="\u5927\u5510\u4E0D\u591C\u57CE \xB7 \u60AC\u706F\u6811\u51A0",f.renderOrder=1,h=>{f.visible=h}}async function rp(n,e){fy(e);let t=await pi("canopy",!1,1);n.u.leafTex.value=t;let i=cn({...n.u,canopy:{value:t}},tp,np,{alphaToCoverage:!1}),r=new Map;for(let l of e.trees){let f=Math.floor(l.x/118),h=Math.floor(l.z/118),u=f*1e4+h;r.has(u)||r.set(u,{x:(f+.5)*118,z:(h+.5)*118,trees:[],meshes:[],near:!1}),r.get(u).trees.push(l)}let s=9999,a=9999,o=new Set;function c(l){for(let f of l.meshes)n.scene.remove(f),f.geometry.dispose();l.meshes=[],o.delete(l)}return(l,f,h=!1)=>{if(!h&&Math.hypot(l-s,f-a)<29)return;s=l,a=f;let u=n.quality.tree,d=u+230,m=Math.ceil((u+30)/118),g=Math.floor(l/118),p=Math.floor(f/118);for(let v of o)Math.hypot(v.x-l,v.z-f)>d&&c(v);for(let v=g-m;v<=g+m;v++)for(let _=p-m;_<=p+m;_++){let M=r.get(v*1e4+_);if(!M)continue;let y=Math.hypot(l-M.x,f-M.z);if(y>u+38)continue;let w=y<u*.172+54+(M.near?26:0);M.meshes.length&&M.near===w||(M.meshes.length&&c(M),M.near=w,M.meshes=uy(n,i,M.trees,w),o.add(M))}}}function kh(n,e=!1){let t=new ci,i=[],r=[],s=[],a=(c,l,f,h,u,d,m,g)=>[c,l,f,h,u,d,m,g];function o(c,l,f=!0){let h=i.length/3;for(let[u,d,m,g,p,v,_,M]of c)for(let y=0;y<l;y++){let w=He*y/l;i.push(g+d*Math.sin(w),u,p+m*Math.cos(w)),r.push(v,_,M)}for(let u=0;u<c.length-1;u++)for(let d=0;d<l;d++){let m=h+u*l+d,g=h+u*l+(d+1)%l;s.push(m,g,m+l,g,g+l,m+l)}if(f){let u=h+l*(c.length-1);for(let d=1;d<l-1;d++)s.push(u,u+d,u+d+1,h,h+d+1,h+d)}}if(e)i.push(-.61,.016,-.58,.61,.016,-.58,.61,.016,.58,-.61,.016,.58),r.push(...new Array(12).fill(0)),s.push(0,1,2,0,2,3);else{let c=n?8:5;if(o([a(.79,.201,.138,0,0,0,1,0),a(1.184,.193,.141,0,.016,0,1,0),a(1.372,.239,.151,0,.017,0,1,0),a(1.461,.108,.104,0,.017,0,1,0)],c),n){o([a(1.39,.085,.071,0,.019,0,3,0),a(1.526,.068,.068,0,.02,0,3,0)],6),o([a(.807,.151,.044,0,-.131,0,5,0),a(1.168,.157,.079,0,-.179,0,5,0),a(1.307,.111,.062,0,-.163,0,5,0)],7),o([a(1.473,.062,.064,0,.088,0,3,0),a(1.55,.094,.103,0,.054,0,3,0),a(1.651,.103,.103,0,.046,0,3,0)],8),o([a(1.563,.102,.076,0,-.013,0,4,0),a(1.645,.111,.135,0,.03,0,4,0),a(1.733,.085,.099,0,.036,0,4,0),a(1.767,.033,.041,0,.039,0,4,0)],8),o([a(1.538,.027,.018,0,.158,0,3,0),a(1.595,.013,.011,0,.152,0,3,0)],5),o([a(1.303,.091,.066,0,-.116,6,4,0),a(1.504,.123,.086,0,-.075,6,4,0),a(1.664,.107,.111,0,-.033,6,4,0)],8),o([a(1.71,.056,.047,0,-.023,7,4,0),a(1.817,.083,.091,0,-.034,7,4,0),a(1.889,.032,.031,0,-.054,7,4,0)],7),o([a(1.803,.139,.009,0,-.04,7,8,0),a(1.818,.139,.009,0,-.04,7,8,0)],4),o([a(1.631,.124,.141,0,.03,8,9,0),a(1.702,.116,.13,0,.027,8,9,0),a(1.774,.075,.089,0,.038,8,9,0)],8),o([a(1.64,.125,.108,0,.143,8,9,0),a(1.656,.123,.107,0,.146,8,9,0)],7),o([a(1.307,.062,.021,0,.303,9,10,0),a(1.471,.067,.021,0,.31,9,10,0)],4),o([a(1.352,.207,.163,0,.026,10,9,0),a(1.427,.164,.152,0,.041,10,9,0),a(1.494,.124,.13,0,.027,10,9,0)],8);for(let l of[1,-1])o([a(1.582,.015,.009,l*.043,.148,0,4,0),a(1.592,.016,.006,l*.043,.149,0,4,0)],4)}else o([a(1.422,.092,.093,0,.023,0,3,0),a(1.588,.117,.118,0,.033,0,3,0),a(1.682,.124,.126,0,.03,0,4,0),a(1.746,.088,.089,0,.022,0,4,0)],5);for(let l of[-1,1]){let f=l*.106;o([a(.091,.068,.078,f,0,1,2,l),a(.479,.078,.081,f,0,2,2,l),a(.866,.099,.122,f,0,0,2,l)],n?6:4),n&&o([a(.01,.073,.133,f,.056,1,6,l),a(.094,.074,.107,f,.043,1,6,l),a(.139,.064,.069,f,0,1,6,l)],6),o([a(.802,.047,.049,l*.254,.068,3,3,l),a(.91,.069,.067,l*.251,.051,3,1,l),a(1.117,.074,.07,l*.252,-.031,4,1,l),a(1.36,.096,.089,l*.191,.021,0,1,l)],n?6:4),n&&o([a(.764,.038,.041,l*.249,.076,3,3,l),a(.853,.049,.056,l*.251,.065,3,3,l)],5)}o([a(.138,.307,.281,0,.006,5,7,0),a(.714,.251,.216,0,0,5,7,0),a(1.062,.201,.148,0,0,5,7,0)],n?10:5)}return t.setIndex(s),t.setAttribute("position",rt(new Float32Array(i),3)),t.setAttribute("joint",rt(new Float32Array(r),3)),t}var sp=`
attribute vec3 joint;
attribute vec4 individual;
attribute vec4 route;
attribute vec4 fabric;
uniform float elapsed;
varying vec3 P;
varying vec3 albedo;
varying vec2 disk;
void main(){
 vec3 p=position;
 float h=individual.w,angle=individual.z;
 float u=mod(route.y+elapsed*route.z,route.x*2.);
 float travel=min(u,2.*route.x-u)-route.x*.5;
 float turn=step(route.x,u);
 float heading=angle+turn*3.14159265;
 vec2 origin=individual.xy+vec2(sin(angle),cos(angle))*travel;
 float frac=fract(route.w*147.123);
 float body=fract(route.w*345.57);
 float sex=fract(route.w*41.33);
 float gait=6.283185*(elapsed*route.z/(1.316*h)+route.w);
 float animate=step(.21,route.z);
 float arm=joint.x;
 float swing=sin(gait)*animate;
 float stance=cos(gait)*animate;
 float amt=joint.z;
 float shift=.26*amt*swing;
 float foot=.113*max(0.,-amt*stance);
 float rise=.021*(.5-.5*cos(gait*2.))*animate;
 float look=sin(elapsed*.657+route.w*229.);
 float phone=step(.678,frac)*(1.-animate);
 float style=step(.911,route.w);
 vec3 shirt=fabric.xyz;
 disk=p.xz;
 #ifdef SHADOW_FOOT
   p.xz*=vec2(.972,1.08);
   p.xz+=vec2(.11,-.104);
   albedo=vec3(0.);
 #else
   albedo=shirt;
   if(joint.y==2.)albedo=mix(vec3(.127,.134,.153),vec3(.293,.313,.341),sex);
   if(joint.y==3.)albedo=mix(vec3(.723,.492,.339),vec3(.968,.775,.634),sex);
   if(joint.y==4.)albedo=mix(vec3(.091,.061,.055),vec3(.249,.173,.136),.5*body);
   if(joint.y==5.){
       albedo=mix(vec3(.162,.144,.16),shirt,.24);
       if(body<.67||style>.5)p=vec3(0.,1.11,0.);
   }
   if(joint.y==8.)albedo=vec3(.994,.679,.123);
   if(joint.y==9.)albedo=mix(1.-shirt,vec3(.131,.18,.188),body);
   if(joint.y==10.)albedo=vec3(.086,.149,.191);
   if(joint.y==6.)albedo=frac<.43?vec3(.75,.74,.713):vec3(.113,.101,.087);
   if(joint.y==7.)albedo=mix(shirt,vec3(.945,.804,.653),.26+.396*p.y);
   if(arm==0.){
      if(p.y<1.39&&joint.y==1.&&joint.z==0.){
         p.y-=max(0.,1.18-p.y)*smoothstep(.42,.82,body)*.446;
         p.x*=1.-.247*style*(1.-smoothstep(.26,.43,abs(p.y-1.1)));
      }
      p.y+=rise;
   }
   if(style>.5&&joint.y==1.&&joint.z!=0.){
      p.x*=1.076;
      p.z*=1.46;
      p.y-=.106*step(p.y,1.1);
   }
   if(arm>=6.){
      bool skip=(arm==6.&&(sex<.594||style>.5))||
          (arm==7.&&style<.5)||(arm==8.&&(style>.5||frac<.839))||
          (arm==9.&&phone<.5)||(arm==10.&&(sex>.36||style>.5));
      if(skip)p=vec3(0.,1.239,0.);
      else {
        p.y+=rise;
        if(arm==9.)p.y+=.049*look;
      }
   }
   if(arm==1.){p.z+=shift;p.y+=foot;}
   if(arm==2.){
      // Two-link leg, with the knee following the forward circle solution.
      float leg=.785+rise-foot;
      float reach=sqrt(leg*leg+shift*shift);
      float bend=sqrt(max(.001,.171-.25*reach*reach));
      p.z+=.5*shift+leg/reach*bend-.109;
      p.y+=.5*(rise+foot)+shift/reach*bend;
   }
   if(arm==3.){
      p.z-=.81*shift;
      if(animate<.1){
         p.x+=amt*.058*body;
         p.z+=.066*sex;
      }
      p.y+=rise+.056*abs(swing);
      if(phone>.5){p.x=amt*.063;p.y+=.517+look*.044;p.z=.303+amt*.005;}
   }
   if(arm==4.){
      p.z-=.438*shift;p.y+=rise;
      if(phone>.5){p.z+=.18;p.x*=.814;}
   }
   if(arm==5.){
      if(style<.5)p=vec3(0.,.913,0.);
      p.z+=.071*swing*(1.-p.y);
   }
   p.x*=.794+body*.348;
   p.z*=.897+body*.194;
   if(p.y>1.453&&arm!=9.){
      float turnHead=.46*look+.832*(fract(route.w*44.1)-.5);
      p.xz=mat2(cos(turnHead),-sin(turnHead),sin(turnHead),cos(turnHead))*p.xz;
      p.z+=.061*phone;
      p.y-=.044*phone;
   }
   if(p.y>1.35&&arm!=9.){
      p.x+=.021*look;
      p.z+=.012*look;
      p.x+=swing*.014;
   }
 #endif
 float c=cos(heading),s=sin(heading);
 vec2 offset=vec2(p.x*c+p.z*s,-p.x*s+p.z*c);
 P=vec3(origin.x+h*offset.x,h*p.y+fabric.w,origin.y+h*offset.y);
 gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*(P-cameraPosition),1.);
}`,ap=`
varying vec3 P;
varying vec3 albedo;
varying vec2 disk;
void main(){
 #ifdef SHADOW_FOOT
   float s=length(disk);
   if(s>.56)discard;
   float sh=(1.-smoothstep(.036,.527,s))*.486;
   gl_FragColor=vec4(.052,.022,.018,sh);
 #else
   vec3 n=normalize(cross(dFdx(P),dFdy(P)));
   vec3 other=spill(P.xz);
   float contact=.48+.52*smoothstep(.056,.741,P.y);
   float fall=.31+.46*max(0.,n.y)+.26*max(0.,dot(n,vec3(.58,.39,-.67)));
   vec3 a=lighting(albedo,P,n,shadowAt(P,n),contact);
   vec3 reflected=mix(vec3(.617,.451,.304),vec3(.406,.446,.516),abs(cos(P.z*.127)));
   a+=albedo*(.61*reflected*night+other*.925)*fall*contact;
   a+=vec3(.156,.109,.061)*night*pow(max(0.,n.y),1.7);
   gl_FragColor=outputColor(haze(a,P));
 #endif
}`;function op(n){let e=Yt(678363),t=[6839894,1645604,2370870,1646892,3683896,2435377,3094592,3091505,3750210,2697526,8418155,4545646,9143919,14271916,12629156,3553604,5469558,12093533,13451587,15986393,14998993,14397868,6575976,10764593,6382963,15125668,16637887,1382428,3360603],i=[13252133,11219770,14990691,13099734,5079172,15652295,15709355,10721969],r=new Map;function s(m,g,p,v=0,_=0,M=0,y=.164){let w=Math.floor(g/91);r.has(w)||r.set(w,{z:(w+.5)*91,poses:[],route:[],fabric:[],margin:51});let S=r.get(w),E=e(),R=Dn(E>.911?i:t,e()),x=.853+.235*e();E<.065&&(x*=.768),S.margin=Math.max(S.margin,v*.5+49),S.poses.push(m+1572,g,p,x),S.route.push(v||.01,v?M:.005,_,E),S.fabric.push(...Ts(R).map(b=>b/255),y)}let a=new Set;function o(m,g,p,v=.172){let _=Math.floor(m/.661)*1e5+Math.floor(g/.661);a.has(_)||(a.add(_),s(m,g,p,0,0,0,v))}function c(m,g,p,v,_,M){for(let y=0;y<_;y++){let w=(e()-.5)*p,S=(e()-.5)*v;o(m+w,g+S,M+(e()-.5)*1.615)}}let l=[[4906,5069],[5073,5168],[5171,5291],[5322,5425],[5428,5558],[5562,5671],[5674,5781],[5785,5881],[5886,5971],[5976,6133]];for(let m of[-1,1]){for(let[g,p]of l){let v=p-g,_=g>5960,M=_?[13.1,14.4,15.67,16.72,24.44,25.5,29.22]:[14.93,15.84,16.81,17.78,18.62,19.62,20.58,21.55,24.84,25.47];for(let[w,S]of M.entries()){let E=Math.round(v/(1.7+e()*1.85)),R=.741+e()*.54,x=w%2;for(let b=0;b<E;b++){let C=(b+e()*.934)/E;s(m*(S+(e()-.5)*.791),g+.5*v,0,v,R,(x+C)*v)}}let y=Math.round(v*.095);for(let w=0;w<y;w++){let S=g+3.1+(v-6.2)*e();_?c(m*28.55,S,2.55,5.3,8,-m*1.571):(c(m*25.91,S,1.85,5.82,9,m*1.571),Math.abs(S-5432)>21&&c(m*7.504,S,1.562,6.211,8,-m*1.571),c(m*21.92,S,1.276,3.64,5,m*1.571))}}for(let g of[4941,4973,5001,5062,5087,5149,5174,5225,5270,5346,5389,5472,5522,5620,5648,5706,5744,5776,5826,5864,5910,5942])c(m*26.23,g,1.68,6.74,16,1.57*m),c(m*33.46,g+3.241,2.37,6.72,9,-1.57*m);for(let g of[5415,5449])for(let p=0;p<42;p++)s(m*57,g+(e()-.5)*5.43,le*.5,74,.83+e()*.59,e()*148);for(let g of[4910,4950,5017,5131,5227,5377,5484,5617,5721,5784,5866,5911,5958])g===5784||g===5866||g===5721||g===5911||c(m*6.15,g,2.28,9.37,18,-m*le*.5);c(m*7.71,4834,3.17,25.2,39,-m*le*.5),c(m*5.49,4846,6.9,9.4,32,le),c(m*16.114,4828,5.83,84,119,m*le*.5);for(let g=0;g<98;g++)s(m*(13.46+3.1*e()),4832,0,86,.83+e()*.48,e()*172,.17);c(m*12.48,5433,4.48,31.8,95,-m*le*.5),c(m*13.95,5566,3.36,29.93,61,-m*le*.5),c(m*10.92,6060,4.76,28.81,68,-m*le*.5);for(let g=0;g<12;g++)c(m*(3.7+4.5*e()),6001+2.21*g,6.31+e()*5.24,4.18,4+Math.round(e()*12),le);for(let g=0;g<113;g++){let p=(g+e())*le/113,v=19.5+e()*7.88,_=Math.sin(p)*v*.68,M=6060+Math.cos(p)*v;Math.abs(M-6060)>15.74&&o(_*m,M,p*m+le)}for(let g=0;g<61;g++){let p=m*(.72+e()*10.73),v=6088+e()*18.36;o(p,v,le+e()-.51)}for(let g of[6021,6041,6079,6103])c(m*22.92,g,3.85,8.64,31,-m*le*.5);c(m*15.41,5982,7.6,5.72,33,0),c(m*9.52,6129,16.41,7.46,85,le)}for(let m of[5414,5450])c(0,m,20.55,5.51,128,m===5414?0:le);c(0,5599,15.8,7.56,132,le),c(0,6078,25.16,9.44,97,le),c(0,6042,25.78,8.46,93,0),c(0,4908,13.24,5.14,46,0),c(0,4930,10.27,9.31,51,le);let f=cn(n.u,sp,ap),h=cn(n.u,sp,ap,{transparent:!0,depthWrite:!1,defines:{SHADOW_FOOT:1}}),u=[kh(!1),kh(!0),kh(!1,!0)],d=[];for(let m of r.values()){let g=[["individual",m.poses],["route",m.route],["fabric",m.fabric]].map(([_,M])=>[_,new On(new Float32Array(M),4)]),p=m.poses.length/4,v=u.map((_,M)=>{let y=new ci;y.setIndex(_.index);for(let[S,E]of Object.entries(_.attributes))y.setAttribute(S,E);for(let[S,E]of g)y.setAttribute(S,E);y.instanceCount=p,y.boundingSphere=new jn(new H(1572,1,m.z),m.margin+31);let w=n.mesh(y,!1,M===2?h:f);return w.name=M===2?"\u6E38\u5BA2 \xB7 \u63A5\u89E6\u9634\u5F71":"\u4E0D\u591C\u57CE \xB7 \u6E38\u5BA2",w.renderOrder=M===2?52:2,w});d.push({items:v,z:m.z,r:m.margin,count:p})}return(m,g)=>{for(let{items:p,z:v,r:_,count:M}of d){let y=Math.hypot(m-1572,g-v)-_,w=n.quality.samples===0,S=y<(w?18:57),E=y<(w?329:661);p[0].visible=E&&!S,p[1].visible=S,p[2].visible=E&&y<(w?85:218);let R=Math.round(M*(w?.658:1));for(let x of p)x.geometry.instanceCount=R}}}function dy(n){let e=document.createElement("canvas");e.width=880,e.height=3200;let t=e.getContext("2d",{alpha:!1,willReadFrequently:!0});t.setTransform(2,0,0,2,-1352*2,-4640*2),t.fillStyle="#000",t.fillRect(1352,4640,440,1600),n.sort((r,s)=>s[6]-r[6]);for(let[r,s,a,o,c,l,f]of n){let h=f<0?"0,0,0":Ts(l).join(",");t.save(),t.translate(r,s),t.rotate(-c),t.scale(a,o),t.globalCompositeOperation=f<0?"source-over":"lighter";let u=t.createRadialGradient(0,0,0,0,0,1);for(let[d,m]of[[0,.539],[.21,.425],[.472,.216],[.71,.081],[1,0]])u.addColorStop(d,"rgba("+h+","+Math.min(.999,Math.abs(f)*m)+")");t.fillStyle=u,t.fillRect(-1,-1,2,2),t.restore()}let i=new Bn(e);return i.flipY=!1,i.anisotropy=4,i}function py(n,e){let t=new pt,i=[],r=[],s=[];for(let[l,f,h,u,d,m,g]of e)i.push(l,f,h),r.push(...Ts(u)),s.push(d,m,g);t.setAttribute("position",rt(new Float32Array(i),3)),t.setAttribute("lampHue",rt(new Uint8Array(r),3,!0)),t.setAttribute("shape",rt(new Float32Array(s),3));let a={value:900},o=new bt({transparent:!0,blending:Pn,depthWrite:!1,uniforms:{night:n.u.night,elapsed:n.u.elapsed,px:a,beneath:n.u.beneath},vertexShader:`
      attribute vec3 lampHue;
      attribute vec3 shape;
      uniform float night,elapsed,px,beneath;
      varying vec3 glow;
      varying float kind;
      void main(){
        vec4 v=modelViewMatrix*vec4(position,1.);
        float d=max(.01,-v.z);
        float factor=shape.x;
        kind=shape.z;
        v.z+=min(.219*d,factor*(kind==1.?.293:.193));
        gl_Position=projectionMatrix*v;
        float size=factor*px*projectionMatrix[1][1]/d;
        float visibility=1.-smoothstep(360.,1390.,d);
        float sparkle=kind>1.5?.817+.183*sin(elapsed*2.37+position.x*1.84+position.z*1.26+position.y):1.;
        float brightness=mix(.172,1.,smoothstep(.15,2.18,size));
        glow=lampHue*visibility*shape.y*night*brightness*sparkle;
        if(kind<.5)glow*=mix(.459,.158,smoothstep(.91,1.26,shape.y));
        glow*=mix(1.,.52,beneath)*smoothstep(.05,.81,d);
        gl_PointSize=clamp(max(kind>1.5?2.28:3.8,size),1.,212.);
      }`,fragmentShader:`
      varying vec3 glow;
      varying float kind;
      void main(){
         vec2 uv=(gl_PointCoord-.5)*2.;
         float r=dot(uv,uv);
         if(r>1.)discard;
         float kernel=.188*exp(-5.3*r)+.389*exp(-26.*r);
         if(kind<.5)kernel+=.961*exp(-235.*r);
         else if(kind>1.5)kernel+=1.47*exp(-41.*r);
         else kernel*=.64;
         gl_FragColor=vec4(glow*kernel,1.);
      }`}),c=new Di(t,o);return c.name="\u4E0D\u591C\u57CE \xB7 \u706F\u5E02\u4E0E\u679D\u5934\u706F\u4E32",c.frustumCulled=!1,c.renderOrder=85,n.scene.add(c),l=>{c.visible=l&&n.u.night.value>.03,a.value=n.r.domElement.height*1.18}}function lp(n,e,t){let i=[],r=[],s=[],a=[],o=[],c=[],l=new It;for(let g of e){let{g:p,name:v,range:_}=g;if(t.push(...g.signs),g.copies){let M=new Map;for(let y of g.copies){let w=Math.floor(y[1]/231);M.has(w)||M.set(w,[]),M.get(w).push(y)}for(let[y,w]of M){let S=new Ii(p,n.tangMat,w.length);for(let[E,[R,x,b,C]]of w.entries())l.position.set(R,0,x),l.rotation.y=b,l.scale.setScalar(C),l.updateMatrix(),S.setMatrixAt(E,l.matrix);S.name=v,S.layers.enable(1),n.scene.add(S),i.push({mesh:S,x:1572,z:(y+.5)*231,range:_+128})}}else{let M=n.mesh(p,!0,n.tangMat);M.name=v;let{center:y,radius:w}=p.boundingSphere;i.push({mesh:M,x:y.x,z:y.z,range:_+w})}for(let[M,y,w,S]of g.copies||[[0,0,0,1]]){let E=(R,x)=>Qe(M,y,w,R*S,x*S);for(let[R,x,b,C,F,D,z]of g.glows||[]){let[V,L]=E(R,b);r.push([V,x*S,L,C,F*S,D,z])}for(let[R,x,b,C,F,D,z]of g.wash||[])s.push([...E(R,x),b*S,C*S,w+F,D,z]);for(let[R,x,b,C]of g.leaf||[]){let[F,D]=E(R,b);c.push([F,x*S,D,C*S])}}a.push(...g.jets||[]),o.push(...g.fan||[])}n.u.illuminance.value=dy(s);let f=Yt(53682);for(let[g,p,v,_]of c){let M=f()<.22?16205364:f()<.47?16773810:16760947,y=f()*6.283185,w=Math.cos(y)*_*.433,S=Math.sin(y)*_*.435,E=Math.max(5,Math.round(_*4.61));if(f()<.574)for(let x=0;x<E;x++){let b=x/E;r.push([g+w+.061*Math.sin(3*b),p+_*.32-b*_*1.173,v+S-.043*b,M,.241+f()*.077,1.333,2])}else for(let x=0;x<8;x++){let b=y+x*.51;r.push([g+Math.sin(b)*_*.494,p+_*(.281+.158*Math.cos(x*.799)),v+Math.cos(b)*_*.489,M,.303,1.143,2])}}let h=py(n,r),u=ip(n,c),d=ep(n,a,o),m=op(n);return(g,p)=>{for(let _ of i)_.mesh.visible=Math.hypot(_.x-g,_.z-p)<_.range;let v=Math.abs(g-1572)<1420&&Math.abs(p-5450)<2040;h(v),u(v),d(g,p,v),m(g,p)}}var Ol=[12694945,11774625,12827052,10526357,12168343,10258296,11446430,13024686,10721164,11969165,12631988,11971741,12695466],cp=[9734005,11511447,12037536,12564907,10128508,13092023,10854034,11641488,10587766,10458250],hp=[9802123,10195848,8683381,10591375,8683124,10460047,7829369,9735044,10985362,11577496],Vh=[4737868,5592146,6315867,6841699,5001557,5855058];function my(n,e,t,i,r,s,a,o,c,l=0){let f=n.type.length;n.v(e,l,t,a,o,0,l),n.v(i,l,r,a,o,c,l),n.v(i,s,r,a,o,c,s),n.v(e,s,t,a,o,0,s),n.idx.push(f,f+2,f+1,f,f+3,f+2)}function gy(n,e){let{h:t,rs:i,tri:r,flag:s}=e,a=s%8,o=s>>3,c=a===3?7965067:a===6?11167824:t>25?cp[o%cp.length]:Ol[o%Ol.length],l=a>=5?Vh[o%6]:hp[o*7%hp.length];n.roof(i,r,t,l,a>=5?31:30),Nh(n,e,!1);for(let f of i)Bi(f,(h,u,d,m,g,p,v)=>{my(n,h,u,d,m,t,Vn(c,.96+.063*at(h,u)),a+20,v)})}function vy(n,e){let{a:t,b:i,c:r,d:s,x:a,z:o,rs:c,h:l,flag:f}=e,h=f%8,u=f>>3,d=r-t,m=s-i,g=null,p=Yt((a+6751)*2781+o*812|0);for(let y of c)Bi(y,(w,S,E,R,x,b,C)=>{if(C<1.2)return;let F=-Math.atan2(b,x),D=(w+E)/2,z=(S+R)/2;(!g||C>g.l)&&(g={X:D,Z:z,angle:F,l:C});let V=11380631;if(l>=25&&h<5&&C>12){let O=1.46+u%4*.58,U=h===3?7504522:[12103065,12038568,8680034,10326401][u%4],X=Math.min(9,Math.max(1,Math.round(C/(h===3?12.2:9.87))));h===3&&u%2===0&&(X=1);for(let $=0;$<=X;$++){let N=O+(C-2*O)*$/X,ee=$>0&&$<X,ye=ee?h===3?.47:1.25:.67,je=w+x*N+b*.11,Pe=S+b*N-x*.11;n.box(je,(l+3.66)*.5,Pe,ye,l-3.55,ee?1.056:.73,U,38,F),ee&&h!==3&&n.box(je,l*.5+2.01,Pe,.7,l-4.24,1.28,5133139,67,F)}if(l>47&&h===3)for(let $=39+u%9;$<l-8;$+=43.7)n.box(D,$,z,C+.23,1.34,.55,4015428,67,F)}if(h<5?n.box(D,l+.246,z,C+.14,.53,.186,V,38,F):n.box(D,l+.026,z,C+.235,.26,.53,5198419,31,F),C>7&&l>9.8&&(n.box(D,l-.55,z,C+.11,.24,.42,10392453,38,F),n.box(D,3.8,z,C+.09,.44,.8,8484715,38,F),h!==3&&l>12)){let L=Math.floor(l/3.24),O=.064;for(let U=1;U<L;U++)n.box(D,3.24*U-.16,z,C+.12,.17,.38,10393739,38,F);if((h===0||h===1)&&C>11&&C<92&&u%4<2&&l<38)for(let U=2;U<C-1.6;U+=5.87){let X=.44,$=w+x*U+b*X,N=S+b*U-x*X;if(n.box($,l/2,N,.275,l,.72,11708827,38,F),u%4===1)for(let ee=2;ee<L;ee++)n.box($+x*1.56,ee*3.24,N+b*1.56,2.83,.2,1.37,12563879,38,F),n.box($+x*1.56+b*.65,ee*3.24+.49,N+b*1.56-x*.65,2.76,.91,.13,8425619,37,F)}}});if(!g||d<4||m<4)return;Nh(n,e,!0);let{angle:v,l:_}=g;if(h>=5&&c[0].length<=14&&Math.max(d,m)<84&&Math.min(d,m)<35){mn(c[0],a,o)&&Ma(n,a,l+.03,o,_+.66,Math.min(d,m)+.51,Math.min(3,Math.min(d,m)*.174),v,Vh[u*3%Vh.length]);return}let M=d*m;if(M>134&&l>6&&h<5){let y=Math.min(l>=25?4:19,Math.floor(M/365)+1);for(let w=0;w<y;w++){let S=t+d*(.21+.58*p()),E=i+m*(.21+.58*p());if(!mn(c[0],S,E))continue;let R=w===0&&l<25?Math.min(3.5,l*.137):.46+p()*1.03,x=w===0?Math.min(_*.28,6.7):.8+p()*2.24,b=w===0?Math.min(d*.19,m*.22,4.67):1.26+p()*.88,C=w===0?9603454:Dn([9475995,12039080,8357760,12498859],p());n.box(S,l+R*.5,E,x,R,b,C,38,v),R>1.6?(n.box(S,l+R,E,x+.36,.155,b+.39,11709342,30,v),u%3===0&&n.box(S,l+R+1.82,E,.091,3.61,.091,8616309,0)):n.box(S,l+R+.025,E,x*.66,.07,b*.62,5922913,30,v)}}}function xy(n,e){let t=`
   attribute vec3 tint;
   varying vec3 P;
   varying vec3 col;
   uniform float limit;
   uniform vec2 observer;
   void main(){
      P=position;
      col=tint;
      float d=distance(uv,observer);
      if(d<limit||d>limit*2.29)gl_Position=vec4(3.,3.,3.,1.);
      else gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*(P-cameraPosition),1.);
   }`,i=`
   varying vec3 P;
   varying vec3 col;
   void main(){
     vec3 n=normalize(cross(dFdx(P),dFdy(P)));
     vec3 c=lighting(col,P,n,.776,.964);
     c*=.79+.146*n.y+.13*hash2(floor(P.xz*.22)+floor(P.y*.23));
     float light=step(.761,hash2(floor(P.xz*.194)+floor(P.y*.318)));
     c+=night*light*vec3(.421,.312,.197);
     gl_FragColor=outputColor(haze(c,P));
   }`,r={value:2400},s={value:new qe},a=cn({...n.u,observer:s,limit:r},t,i),o=new Map;for(let c of e.values()){let l=Math.floor(c.x/1775)*1e3+Math.floor(c.z/1775);o.has(l)||o.set(l,new Zt);let f=o.get(l);for(let h of c.blocks){if(h.h<17||h.c-h.a<8||h.d-h.b<8)continue;let u=h.flag%8===3?6584967:Ol[(h.flag>>3)%Ol.length];f.box(h.x,h.h*.5,h.z,(h.c-h.a)*.877,h.h,(h.d-h.b)*.877,u,0);for(let d=f.uv.length-16;d<f.uv.length;d+=2)f.uv[d]=c.x,f.uv[d+1]=c.z}}for(let c of o.values())c.length&&(n.mesh(c.geo(),!1,a).name="\u8FDC\u5904\u8857\u533A");return o.clear(),(c,l)=>{s.value.set(c,l),r.value=n.quality.range+204}}function up(n,e){let i=new Map,r=new Set;function s(h,u){let d=Math.floor(h/355),m=Math.floor(u/355),g=d*1e4+m;return i.has(g)||i.set(g,{x:(d+.5)*355,z:(m+.5)*355,blocks:[]}),i.get(g)}for(let h of e.blocks)s(h.x,h.z).blocks.push(h);let a=xy(n,i);function o(h,u){let d=new Zt;for(let g of h.blocks)u?vy(d,g):gy(d,g);if(!d.length)return null;let m=n.mesh(d.geo(),!0);return m.name=u?"\u8FD1\u5904\u5EFA\u7B51\u7EC6\u8282":"\u8857\u533A",m}function c(h,u){h[u]&&(n.scene.remove(h[u]),h[u].geometry.dispose(),h[u]=null)}let l=99999,f=99999;return(h,u,d=!1)=>{if(!d&&Math.abs(h-l)+Math.abs(u-f)<43)return;l=h,f=u,a(h,u);let{range:m,detail:g}=n.quality;for(let p of i.values()){let v=Math.hypot(p.x-h,p.z-u),_=v<=g+210;v<m+204?(p.m||(p.m=o(p,!1),r.add(p)),p.m&&(p.m.visible=!0),_&&!p.detail&&(p.detail=o(p,!0)),p.detail&&(p.detail.visible=v<=g+300,v>g+925&&c(p,"detail"))):r.has(p)&&(p.m&&(p.m.visible=!1),c(p,"detail"),v>m+550&&(c(p,"m"),r.delete(p)))}}}function fp(n,e,t){let i=Ld("xian"),r=[],s=[];for(let f of i){if(Ud(f,t),f.name.startsWith("\u5927\u5510\u4E0D\u591C\u57CE"))continue;let h=n.mesh(f.g,!0);h.name=f.name,r.push(...f.signs);let{center:u,radius:d}=f.g.boundingSphere;s.push({m:h,x:u.x,z:u.z,range:f.range+d})}e.tangPlan=i.filter(f=>f.name.startsWith("\u5927\u5510\u4E0D\u591C\u57CE")&&!f.copies).flatMap(f=>f.collisions).filter(f=>f[3]>6&&f[5]>6&&f[4]>.29);let a=lp(n,i.filter(f=>f.name.startsWith("\u5927\u5510\u4E0D\u591C\u57CE")),r),o=Zd(n),c=Qd(n,e,t,r),l=Jd(n,e,r);return(f,h)=>{for(let u of s)u.m.visible=Math.hypot(u.x-f,u.z-h)<u.range;c(f,h),o(f,h),l(f,h),a(f,h)}}var Bl=16;function yy(n){let e=new Zt,t=13142632,i=3489097,r=.026*Math.cos(2*n),s=-.027,a=.877+r,o=a+.49;e.rod([0,a-.055,0],[0,o,s],.155,16777215,36,8,.2),e.rod([0,o-.024,s],[0,o+.102,s],.2,16777215,36,8,.091),e.rod([0,o+.07,s],[0,o+.153,s],.065,t,0,7),e.rod([0,o+.124,s-.009],[0,o+.328,s-.017],.104,t,0,8,.124),e.rod([0,o+.246,s+.012],[0,o+.39,s],.136,2826525,0,8,.1);for(let c of[-1,1]){let l=n+(c<0?le:0),f=Math.max(0,Math.sin(l)),h=[c*.103,.084+.135*f*f,.33*Math.cos(l)],u=[c*.085,a,.008],d=u[1]-h[1],m=h[2]-u[2],g=Math.hypot(d,m),p=Math.sqrt(Math.max(0,.435*.435-g*g*.25)),v=[c*.102,(a+h[1])*.5-m*p/g,(h[2]+u[2])*.5-d*p/g];e.rod(u,v,.097,i,0,6,.079),e.rod(v,h,.082,i,0,6,.059),e.box(h[0],h[1]-.02,h[2]-.073,.132,.108,.231,4667441);let _=-Math.cos(l)*.365,M=[c*.22,o-.285*Math.cos(_),s+.285*Math.sin(_)],y=[c*.217,M[1]-.269*Math.cos(_-.425),M[2]+.269*Math.sin(_-.425)];e.rod([c*.154,o,s],M,.08,16777215,36,6,.067),e.rod(M,y,.062,t,0,6,.04),e.rod(y,[y[0],y[1]-.078,y[2]-.022],.049,t,0,6,.039)}return e.ring(.011,.04,.016,.341,0,6314835,40,8),e.geo()}function dp(n,e,t,i,r){let s=Yt(552),a=[];function o(d,m,g,p,v,_=0,M=0){let y={x:d,z:m,len:g,angle:_,y:M,walkers:[]};a.push(y);for(let w=0;w<v;w++){let S=.77+s()*.67,E=.853+s()*.18;y.walkers.push({v:S,scale:E,offset:(s()-.5)*p,phase:s()*g*2,col:Dn(r,s()),s:s()})}}for(let d=0;d<4;d++){let m=d*le*.5;o(...Qe(0,0,m,0,15.62),28.7,1.85,8,m,8.65),o(...Qe(0,0,m+le/4,0,71.46),27,2.81,19,m+le/4)}o(-246,-66,159,4.8,59),o(-166,-86,97,4.2,36,le/2),o(-317,-51,55,7.2,21),o(.1,1030,39,9.2,34),o(140,846,163,6,24,0,12.1),o(-140,846,163,6,24,0,12.1),o(1574,4432,92,11,36),o(1574,4533,69,8.2,29),o(1574,4606,70,7.1,24),o(-459,2268,37,4.4,19),o(2461,5184,76,9,33),o(1580,-2376,121,12,47);for(let d of[-1,1]){for(let[m,g]of[[-6355,294],[-5952,349],[-5588,218]])o(m,7268+d*26,g,2.66,Math.round(g/10));o(-6166+17*d,7378,151,3.2,25,le/2)}for(let d=0;d<28;d++){let m=He*d/28,[g,p]=Qe(6968,-12982,-.01,173*Math.sin(m),186*Math.cos(m));o(g,p,32,6.75,7,m-.01,.055)}let c=Array.from({length:Bl},(d,m)=>e(n,yy(m*He/Bl),46)),l=[],f=99e3,h=99e3,u=-1;return(d,m,g)=>{if(Math.hypot(d-f,m-h)>34&&(f=d,h=m,u=-1,l=a.filter(p=>Math.hypot(p.x-d,p.z-m)<Math.min(n.quality.tree,540)+p.len*.5)),u!==Math.floor(g*24)){u=Math.floor(g*24);for(let p of c)p.count=0;for(let p of l)for(let v of p.walkers){let{scale:_,offset:M,v:y,phase:w,col:S,s:E}=v,R=w+y*g,x=R%(p.len*2)<p.len,b=(x?R%p.len:p.len-R%p.len)-p.len*.5,[C,F]=Qe(p.x,p.z,p.angle,b,M),D=Math.floor((R/(1.316*_)+E)*Bl)%Bl;t(c[D],C,F,p.angle+(x?-le/2:le/2),S,_,p.y)}for(let p of c)i(p)}}}var _y=`
 attribute vec4 center;
 attribute vec4 direction;
 attribute vec3 tint;
 varying vec2 uvLight;
 varying vec3 hue;
 uniform float px;
 uniform float night;
 void main(){
   vec2 line=direction.xy,side=vec2(-line.y,line.x);
   vec3 world=center.xyz;
   vec3 eye=world-cameraPosition;
   vec4 p=vec4(mat3(viewMatrix)*eye,1.);
   float r=length(eye);
   float far=1.-smoothstep(1350.,3450.,r);
   if(p.z>24.||far<=.001){
     gl_Position=vec4(2.,2.,2.,1.);
     hue=vec3(0.);uvLight=vec2(0.);
     return;
   }
   uvLight=position.xy*2.;
   hue=tint*center.w*night*far;
   #ifdef HALO
   float sprite=max(direction.w*.54,r*2.06/(px*projectionMatrix[1][1]));
   p.xy+=uvLight*sprite;
   p.z+=.31;
   hue*=mix(.71,1.,smoothstep(130.,355.,r));
   if(direction.z>0.)hue*=smoothstep(64.,143.,r);
   gl_Position=projectionMatrix*p;
   #else
   vec2 offset=uvLight.x*line*abs(direction.z)+uvLight.y*side*direction.w;
   vec3 ground=vec3(world.x+offset.x,.065,world.z+offset.y);
   gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*(ground-cameraPosition),1.);
   gl_Position.z-=.0000012*gl_Position.w;
   #endif
 }`,My=`
 varying vec2 uvLight;
 varying vec3 hue;
 void main(){
   float r=dot(uvLight,uvLight);
   if(r>1.)discard;
   #ifdef HALO
   float fall=exp(-5.6*sqrt(r))*.48+.8*exp(-290.*r)+exp(-37.*r)*.28;
   #else
   float fall=(exp(-r*2.9)-.055)*.255;
   #endif
   gl_FragColor=vec4(hue*fall,1.);
 }`,pp={transparent:!0,depthTest:!0,depthWrite:!1,blending:Pn,side:Lt,forceSinglePass:!0};function mp(n,e){let t=new Map,i=720;function r(g,p,v,_,M,y,w,S,E=0){let R=Math.floor(g/i),x=Math.floor(v/i),b=R*1e4+x,C=t.get(b);C||(C={x:(R+.5)*i,z:(x+.5)*i,values:[]},t.set(b,C)),C.values.push(g,p,v,S,_,M,y,w,1-E*.192,.57+.294*E,.237+.742*E)}for(let g of e.roads){let{k:p,p:v,w:_,mode:M}=g;if(p<3||M&4)continue;let y=!!(M&1),w=p>=6?33:p>3?31:42,S=at(v[0]*.0024,v[1]*.0021),E=S>.75?.887:S*.235,R=Ae(3+_*.667,6,15),x=w*.393;Bi(v,(b,C,F,D,z,V,L)=>{for(;x<L;){let O=b+z*x,U=C+V*x;if(!(O*O+U*U<6241||O>6622&&O<7620&&U>-13277&&U<-12621)){let $=p>=5&&_>=12&&!y,N=p>=6?.93:p>=5?.8:p===4?.625:.401,ee=$?-1:1;for(;ee<2;ee+=2){let ye=_*($?.345:.204)*ee;r(O-V*ye,5.2+p*.58,U+z*ye,z,V,w*.926,Math.min(13.2,R),N,E)}}x+=w}x-=L},!1)}let s=(g,p)=>Qe(6968,-12982,-.133,g,p);for(let[g,p,v,_,M]of Cs)for(let y=-1;y<=1;y++)for(let w=0;w<M;w++){let[S,E]=Qe(g,p,v,y*.9*_,(w-(M-1)*.5)*19.25);r(S,6.34,E,Math.cos(v),-Math.sin(v),-22,13,.612,.78)}for(let g=0;g<56;g++){let p=He*g/56,v=Math.cos(p+.133),_=-Math.sin(p+.133),[M,y]=s(185*Math.sin(p),197*Math.cos(p));r(M,6.4,y,v,_,-21,14,.79,.39)}for(let g=0;g<78;g++){let p=He*g/78,[v,_]=s(148*Math.sin(p),160*Math.cos(p));r(v,5.8,_,Math.cos(p+.133),-Math.sin(p+.133),-14,19,.6,.955)}for(let g of[-1,1]){for(let p=0;p<18;p++){let[v,_]=s(319+p*20,14*g);r(v,6,_,.991,.132,-18,10,.958,.6)}for(let p=-6702;p<-5400;p+=24)r(p,6.21,7268+g*21,1,0,19,15,.84,.31);for(let p of[-5945.5,-6236,-6109,-6091,-5813]){let v=p===-6091?7407:p<-6100?7177:7357,_=p===-6091?54:46;for(let M=0;M<6;M++)r(p+_*g,4.2,v+17*(M-2.5),0,1,15,9,.971,.57)}}let a=new ci().copy(new Cn(1,1));for(let g of t.values())g.values=new Float32Array(g.values);let c=[...t.values()].map(g=>g.values.length).sort((g,p)=>p-g).slice(0,169).reduce((g,p)=>g+p,0),l=new ha(new Float32Array(c),11).setUsage(br);for(let[g,p,v]of[["center",0,4],["direction",4,4],["tint",8,3]])a.setAttribute(g,new ea(l,v,p));a.instanceCount=0;let f={value:900},h=n.u.night,u=[!1,!0].map(g=>{let p=new bt({...pp,uniforms:{px:f,night:h},vertexShader:_y,fragmentShader:My,defines:g?{HALO:1}:{}}),v=n.mesh(a,!1,p);return v.name=g?"\u8FDC\u5904\u706F\u5149":"\u9053\u8DEF\u7167\u660E",v.renderOrder=g?88:76,v.frustumCulled=!1,v}),d=99999,m=99999;return(g,p)=>{f.value=n.r.domElement.height;for(let _ of u)_.visible=h.value>.04;if(!u[0].visible||Math.hypot(g-d,p-m)<258)return;d=g,m=p;let v=0;for(let _ of t.values())Math.hypot(g-_.x,p-_.z)>4250||(l.array.set(_.values,v),v+=_.values.length);l.clearUpdateRanges(),v&&(l.addUpdateRange(0,v),l.needsUpdate=!0),a.instanceCount=v/11}}function gp(n,e){let t=`
   uniform float night;
   attribute float vehicleVisibility;
   uniform float len;
   uniform float height;
   varying vec2 road;
   varying vec3 intensity;
   void main(){
      float kind=position.z;
      vec2 q=position.xy;road=q;
      float dir=sign(kind);
      float front=step(0.,kind);
      float signX=abs(kind)-2.;
      vec3 center=vec3(signX*.6,height,-dir*len);
      vec3 lightColor=mix(vec3(.87,.055,.016),vec3(.91,.94,1.),front);
      vec3 p=(instanceMatrix*vec4(center,1.)).xyz;
      vec3 eye=mat3(viewMatrix)*(p-cameraPosition);
      float d=length(eye);
      intensity=lightColor*night*(1.-smoothstep(367.,630.,d));
      if(abs(kind)<.5){
        vec3 local=vec3(q.x*3.02,.059,-len-4.31+q.y*5.);
        vec3 ground=(instanceMatrix*vec4(local,1.)).xyz;
        eye=mat3(viewMatrix)*(ground-cameraPosition);
        intensity=vec3(.871,.93,1.)*.377*night;
        road.x*=1.+q.y*.42;road.y-=.19;
      }else{
        float vis=dot(normalize(cameraPosition-p),mat3(instanceMatrix)*vec3(0.,0.,-dir));
        intensity*=.32+.672*max(vis,0.);
        eye.z+=.114;
        eye.xy+=q*min(3.,.758+.005*d);
        road*=1.36;
      }
      intensity*=vehicleVisibility;
      gl_Position=projectionMatrix*vec4(eye,1.);
   }`,i=`
    varying vec3 intensity;
    varying vec2 road;
    void main(){
       float r=dot(road,road);
       if(r>1.)discard;
       gl_FragColor=vec4(intensity*((exp(-r*3.76)-.023)*.66+.32*exp(-r*27.)),1.);
    }`,r=new pt,s=[],a=[];for(let c of[-3,-1,0,1,3]){let l=s.length/3;s.push(-1,-1,c,1,-1,c,1,1,c,-1,1,c),a.push(l,l+1,l+2,l,l+2,l+3)}r.setIndex(a),r.setAttribute("position",rt(new Float32Array(s),3));let o=e.map((c,l)=>{let f=new bt({...pp,vertexShader:t,fragmentShader:i,uniforms:{night:n.u.night,len:{value:[2.26,2.38,5.52][l]},height:{value:[.79,.98,1.215][l]}}}),h=r.clone();h.setAttribute("vehicleVisibility",c.geometry.getAttribute("vehicleVisibility"));let u=new Ii(h,f,c.instanceMatrix.count);return u.instanceMatrix=c.instanceMatrix,u.frustumCulled=!1,u.renderOrder=86,n.scene.add(u),u});return()=>o.forEach((c,l)=>{c.count=e[l].count,c.visible=n.u.night.value>.04&&c.count>0})}var Hh=[-.4,.8],Rs=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1]),ki=(n,e,t)=>[_a(n[0],e[0],t),_a(n[1],e[1],t)],Vl=(n,e)=>{let t=Rs(n,e)||1;return[(e[0]-n[0])/t,(e[1]-n[1])/t]},ba=([n,e],[t,i],r)=>[n+r*t,e+r*i],by=n=>n.slice().reverse(),Hl=(n,e)=>[Hh[0]+Math.cos(n)*e,Hh[1]+Math.sin(n)*e],Sy=n=>[Math.sin(n),-Math.cos(n)];function xp(n,e,t,i,r){return Array.from({length:r},(s,a)=>{let o=(a+1)/r,c=ki(n,e,o),l=ki(e,t,o),f=ki(t,i,o);return ki(ki(c,l,o),ki(l,f,o),o)})}function Wh(n,e,t=!1){let i=[],r=n.length;for(let s=0;s<r;s++){let a=n[s];if(!t&&(s===0||s===r-1)){i.push(a);continue}let o=n[(s+r-1)%r],c=n[(s+1)%r],l=Math.min(e,.485*Rs(o,a),.485*Rs(a,c));if(l<.03)continue;let f=ba(a,Vl(a,o),l),h=ba(a,Vl(a,c),l);i.push(f,...xp(f,ki(f,a,2/3),ki(h,a,2/3),h,Math.max(5,Math.ceil(l*2))))}return t&&i.push(i[0]),i}function Sa(n,e=!1){let t=[n[0]],i=[0];for(let o=1;o<n.length;o++){let c=Rs(t.at(-1),n[o]);c>1e-4&&(t.push(n[o]),i.push(i.at(-1)+c))}let r=i.at(-1);function s(o){e?o=(o%r+r)%r:o=Ae(o,0,r);let c=0,l=t.length-1;for(;c+1<l;){let f=c+l>>1;i[f]<=o?c=f:l=f}return ki(t[c],t[c+1],(o-i[c])/(i[c+1]-i[c]))}function a(o){let c=s(o-1.19),l=s(o+1.19),f=s(o);return[f[0],f[1],Math.atan2(c[0]-l[0],c[1]-l[1])]}return{length:r,at:s,pose:a}}var wy=[[[846.7,-22],[828,-20.3],[658.3,-18.7],[646.3,-18],[456,-19.4],[385.9,-18.5],[289,-16.2],[154.2,-10.4],[92.3,-9.2],[84.5,-9.9],[76.8,-11.3],[69.3,-13.5]],[[4.4,-815.8],[-.1,-586.3],[-.2,-535.9],[-1.9,-442.6],[-5.5,-180.8],[-6,-93.9],[-6.6,-86.8],[-7.9,-79.8],[-10.1,-72.9]],[[-734.9,.6],[-725.5,2.3],[-717.2,5.6],[-448.2,20.2],[-321.5,18.5],[-199.4,21.6],[-140.4,20.3],[-90,16.9],[-82.8,17.1],[-75.7,18],[-68.7,19.6]],[[3,695.3],[3.2,231.2],[2.6,154.1],[2.9,91.3],[3.8,84.6],[5.4,78],[7.6,72.2]]],Ty=[[[817.1,-9],[658.2,-5.4],[457.2,-4.3],[380.4,-2.8],[343.6,-2.8],[181.9,3.7],[92.8,6.2],[85.4,6.9],[78,8.4],[70.9,10.7]],[[16.9,-819.2],[15.1,-585.9],[14.2,-564.7],[12.8,-535.7],[10.1,-265.3],[7.6,-93.8],[7.6,-87.4],[8.4,-81.1],[9.8,-74.9]],[[-734.9,-7.5],[-717.2,-3],[-653.5,-.1],[-446.9,12.9],[-325.9,10.8],[-216.4,9.7],[-97.8,3.6],[-90.6,2.2],[-83.5,.2],[-76.7,-2.5],[-70.2,-5.8]],[[-5.9,700.7],[-6.6,438.3],[-5.9,369.2],[-5.4,248.2],[-7.7,154.3],[-7.8,91.3],[-8.7,84.1],[-10.3,77],[-12.8,70.2]]];function vp(n,e,t){let i=(t?Ty:wy)[n],r=n===0?3.28:3.15,s=Wh(i,16),a=t?1:-1,o=-n*le/2+a*.529,c=e<0?3.43:2.92,l=59.3+e*c,f=s.at(-1),h=Hl(o,59.3),u=Rs(f,h),d=Vl(s.at(-2),f),m=xp(f,ba(f,d,u*.556),ba(h,Sy(o),a*u*.357),h,64),g=s.concat(m);return{path:g.map((v,_)=>{if(_===g.length-1)return Hl(o,l);let M=Vl(g[Math.max(0,_-1)],g[_+1]),y=_a(r,c,Vi(0,1,(_-s.length+1)/m.length)),w=n===2?1.04*Vi(200,324,-v[0]):n===3?.32*Vi(125,209,v[1]):0,S=Rs(v,Hh),E=(1-Vi(69,88,S))*Vi(59,66,S),R=(y-.14*E)*e+w*(1-e)*.5;return ba(v,[-M[1],M[0]],R*(t?-1:1))}),angle:o,r:l}}function Gh(n,e,t){let i=vp(n,e,!1),r=vp((n+t)%4,e,!0),s=r.angle;for(;s>i.angle;)s-=He;let a=i.path.slice(),o=Sa(a).length,c=Math.ceil((i.angle-s)*i.r/.39);for(let l=1;l<c;l++)a.push(Hl(_a(i.angle,s,l/c),i.r));return a.push(...by(r.path)),{points:a,entryLength:o}}function Ey(n){let t=Gh(n?0:2,1,1).points.filter(([a,o])=>n?a<248&&o>-223:a>-289&&o<398),i=n?[[13.32,-263.72],[237,-261.3],[288.62,-255.4],[288.3,-92],[289,-19.46]]:[[-9.49,436.57],[-87.4,437.35],[-194.8,437.14],[-339.01,438.49],[-335.75,375.4],[-329.96,209],[-319.57,22.05]],s=[t.at(-1),...i,t[0]];return Sa(t.concat(Wh(s,16.5).slice(1)),!0)}function kl(n,e,t,i,r=0,s=!1,a=!0){let o=Math.max(1,Math.round(n.length/i));return s&&(i=n.length/o),(c,l)=>{let f=c*t+r,h=Math.ceil(-f/i),u=Math.floor((n.length-f)/i);for(let d=h;d<=(s?h+o-1:u);d++){let m=s?(d%o+o)%o:d,g=e*10003+m,p=e>=20?(at(g,5)-.5)*i*.245:0,v=f+d*i+p;if(!s&&(v<0||v>n.length))continue;let[_,M,y]=n.pose(v);l(_,M,y,g,at(g,7),a)}}}var Vi=(n,e,t)=>{let i=Ae((t-n)/(e-n),0,1);return i*i*(3-2*i)};function yp(){let n=[];for(let t=0;t<4;t++){let i=Gh(t,-1,2),r=Gh(t,0,1),s=He*(59.3-3.43)/12;n.push(kl(Sa(i.points),10+t,8.42,s,i.entryLength+s*(.23+.5*(t%2)),!1,!1)),n.push(kl(Sa(r.points),20+t,7.13+t*.158,32.1+t*.77,r.entryLength+at(t,95)*27))}for(let t=0;t<2;t++)n.push(kl(Ey(t===0),30+t,6.82-t*.33,42,0,!0,!1));let e=Wh([[5.94,695.3],[6.09,368.1],[100.1,372.3],[297.1,388.4],[363.4,391.6],[422.2,392],[509.2,390.1],[643,383.8],[925,375]],16);return n.push(kl(Sa(e),32,8.1,44,0,!1,!1)),(t,i)=>{for(let r=0;r<2;r++){let s=r?12:10,a=r?52.31:48.67;for(let o=0;o<s;o++){let c=r*100+o,l=He*(o+.35*at(c,62))/s-t*(.129+r*.008)+r*.39,[f,h]=Hl(l,a);i(f,h,-l,c,at(c,19),!1)}}for(let r of n)r(t,i)}}var _p=[15198179,15658730,2830904,11317424,3619393,2503490,3304062,3311475,3248232,13750473,15790059,2312545,11154472,3485227,8746862,15657958,2434610],Mp=new Ke,wa=new It;function Xh(n){let e=new Zt,t=n===2,i=n===1,r=t?5.52:i?2.38:2.26,s=t?1.21:.914,a=t?3.06:i?1.694:1.454,o=t?1.37:i?1.15:.946,c=1846072,l=t?.15:.27;function f(g,p,v,_=0){return[[-v+l,g,-p+_],[v-l,g,-p+_],[v,g,-p+l+_],[v,g,p-l+_],[v-l,g,p+_],[-v+l,g,p+_],[-v,g,p-l+_],[-v,g,-p+l+_]]}function h(g,p,v,_,M=!1){for(let y=0;y<8;y++){let w=(y+1)%8;e.quad(g[y],g[w],p[w],p[y],v,_),M&&y>0&&y<7&&e.tri(p[0],p[y],p[w],v,_)}}let u=f(.22,r-.16,s-.04),d=f(o,r-.15,s-.02);h(u,f(.44,r,s),4277059,0),h(f(.44,r,s),d,16777215,36,!0);let m=f(a-.05,t?r-.22:i?1.43:1.14,s-(t?.08:.184),t?0:.204);h(f(o+.01,t?r-.17:i?1.74:1.61,s-.046,t?0:.172),m,c,37),h(m,f(a,t?r-.3:i?1.38:1.06,s-(t?.12:.218),t?0:.19),t?15328729:16777215,t?0:36,!0);for(let g of[-1,1]){if(e.box(g*(s-.129),(a+o)/2,.114,.053,a-o,.112,1646117),e.box(g*(s+.031),o+.03,-r*.462,.154,.115,.195,2699316),e.box(g*s*.62,o-.15,-r+.05,s*.406,.15,.106,16182731,34),e.box(g*s*.64,o-.16,r-.058,s*.383,.166,.114,14097934,34),t){e.box(g*(s-.02),1.35,0,.1,.215,r*1.91,5412507),e.box(g*(s-.031),1.12,0,.091,.135,r*1.91,15164468);for(let p=-3;p<=3;p++)e.box(g*(s-.053),2.17,p*1.34,.078,1.46,.067,7897477)}else e.box(g*(s-.014),o-.087,.55,.028,.057,.23,12500928);for(let p of[-1,1]){let v=p*r*.641,_=t?.466:.32,M=_;e.rod([g*(s-.263),_,v],[g*(s+.014),_,v],M,1448219,0,10),e.rod([g*(s+.014),_,v],[g*(s+.034),_,v],M*.565,8553603,0,8)}}return e.box(0,.592,-r+.02,s*.73,.31,.13,2369321),e.box(0,.55,-r-.04,.46,.134,.023,2316171),e.box(0,.602,r-.025,.46,.129,.043,2316171),t&&e.box(0,a+.141,.5,1.65,.27,3.72,14341836),e.box(.22,.041,-.151,s*2.14,.022,r*2.02,4079937,40),e.geo()}function Ay(n){let e=[],t=0;if(Bi(n.p,(r,s,a,o,c,l,f)=>{e.push({x:r,z:s,dx:c,dz:l,len:f,dist:t}),t+=f},!1),t<56)return null;let i=Math.max(1,Math.min(4,Math.round((n.w-1.1)/3.5)));return{...n,lines:e,len:t,lanes:i,count:Math.max(1,Math.round(t*i/(n.k>=5?41:69)))}}function Cy(n,e,t){let{lines:i,len:r,lanes:s,w:a}=n,o=(e%r+r)%r,c=0,l=i.length-1;for(;c<l;){let p=c+l+1>>1;i[p].dist>o?l=p-1:c=p}let{dx:f,dz:h,dist:u,x:d,z:m}=i[c],g=((t+.5)/s-.5)*(a-1.34);return[d+f*(o-u)-h*g,m+h*(o-u)+f*g,f,h]}function Pr(n,e,t,i=!1){let r=new Ii(e,i&&n.movingMat||n.solidMat,t);if(i){let s=new On(new Float32Array(t).fill(1),1);e.setAttribute("vehicleVisibility",s.setUsage(br)),r.userData.visibility=s}return r.frustumCulled=!1,r.instanceMatrix.setUsage(br),r.setColorAt(0,new Ke(1,1,1)),r.count=0,r.instanceColor.setUsage(br),n.scene.add(r),r}function Gl(n,e,t,i,r,s=1,a=0,o=1){let c=n.count;c>=n.instanceMatrix.count||(wa.position.set(e,a,t),wa.rotation.set(0,i,0),wa.scale.setScalar(s),wa.updateMatrix(),n.setMatrixAt(c,wa.matrix),Mp.setRGB((r>>16)/255,(r>>8&255)/255,(r&255)/255),n.userData.visibility&&n.userData.visibility.setX(c,o),n.setColorAt(c,Mp),n.count++)}function Wl(n){n.visible=n.count>0;for(let e of[n.instanceMatrix,n.instanceColor,n.userData.visibility])e&&(e.clearUpdateRanges(),n.count&&(e.addUpdateRange(0,n.count*e.itemSize),e.needsUpdate=!0))}function bp(n,e){let t=e.roads.filter(d=>d.k>=4&&d.k<8&&!(d.mode&4)&&d.w>=5.2).map(Ay).filter(Boolean),i=[],r=99999,s=99999,a=yp(),o=[Pr(n,Xh(0),640,!0),Pr(n,Xh(1),320,!0),Pr(n,Xh(2),72,!0)],c=[Pr(n,o[0].geometry,680),Pr(n,o[1].geometry,340)],l=[];Od((d,m,g,p)=>{e.world.at(d,m).some(v=>v.type===4&&Math.abs(v.x-d)<1.54&&Math.abs(v.z-m)<2.64)||l.push({x:d,z:m,angle:g,seed:p})});let f=mp(n,e),h=gp(n,o),u=(d,m,g,p,v,_=!0,M=1)=>{let y=v<.059&&_?2:v<.325?1:0,w=y===2?Dn([3838874,5548948,8757147,15787732],at(p,42)):Dn(_p,at(p,3));Gl(o[y],d,m,g,w,y===2?1:.942+.112*at(p,74),0,M)};return(d,m,g)=>{for(let w of o)w.count=0;let p=Math.hypot(d,m),v=p<1216,_=Vi(97,260,p),M=550;function y(w,S,E,R,x,b,C=!0){let F=Math.hypot(w-d*_,S-m*_);if(F>M)return;let D=Vi(590,667,Math.hypot(w,S)),z=(C?1-D:D)*(1-Vi(M-54,M,F));z>1e-4&&u(w,S,E,R,x,b,z)}if(v&&a(g,y),Math.hypot(d-r,m-s)>70){r=d,s=m,i=t.filter(S=>S.a<d+580&&S.c>d-580&&S.b<m+580&&S.d>m-580);let w=n.quality.tree+172;for(let S of c)S.count=0;for(let S of l){if((S.x-d)**2+(S.z-m)**2>w*w)continue;let E=Dn(_p,at(S.x,S.z));Gl(c[S.seed<.148?1:0],S.x,S.z,S.angle,E,.93+.103*at(S.z,S.x))}for(let S of c)Wl(S)}for(let w of i){let{len:S,count:E,lanes:R,mode:x}=w;for(let b=0;b<E;b++){let C=b%R,F=w.a+2*w.b+b*11.323,D=x&1||C>=R*.5?1:-1,z=S*(b+.77*at(F,2))/E+g*D*(8.61+1.27*C),[V,L,O,U]=Cy(w,z,C);(V-d)**2+(L-m)**2>M*M||(v?y(V,L,Math.atan2(-O*D,-U*D),F,at(F,7),w.k>=5,!1):u(V,L,Math.atan2(-O*D,-U*D),F,at(F,7),w.k>=5))}}for(let w of o)Wl(w);f(d,m),h()}}function Ry(n){let e=new Zt,t=n%2?4673110:2830397,i=13342063;e.rod([0,.83,0],[0,1.39,0],.181,16777215,36,7,.204),e.rod([0,1.296,0],[0,1.542,0],.174,16777215,36,7,.068),e.rod([0,1.432,0],[0,1.655,0],.077,i,0,7,.127),e.rod([0,1.536,0],[0,1.716,0],.116,i,0,7,.121),e.rod([0,1.659,.015],[0,1.806,.018],.148,2630432,0,7,.093),n===1&&e.rod([0,1.514,.096],[0,1.741,.084],.112,2630432,0,6);for(let r of[-1,1]){let s=n!==2?.044*r:r*.237;e.rod([r*.086,.906,0],[r*.116,.458,-.069],.095,t,0,5,.083),e.rod([r*.116,.458,-.069],[r*.108,.087,s],.081,t,0,5,.061),e.box(r*.11,.07,s-.07,.134,.115,.252,4732975),e.rod([r*.186,1.346,0],[r*.255,1.054,s*.4],.076,16777215,36,5,.071),e.rod([r*.255,1.054,s*.4],[r*.26,n===0?1.14:.85,n===0?-.23:-s],.061,i,0,5,.049)}return e.ring(.1,.04,-.122,.386,0,6249300,40,7),e.geo()}function Sp(n){let e=[],t=Yt(1089),i=[2577251,15656665,6258842,13513772,10797525,14059080,1453112,12413274,2499379,14997176,12695988];function r(l,f,h,u,d,m=0,g=0,p=0){for(let v=0;v<d;v++){let[_,M]=Qe(l,f,g,h*(t()-.5),u*(t()-.5));e.push({x:_,z:M,angle:g+p+(t()-.5)*le*1.85,y:m,model:Math.floor(t()*3),s:.82+t()*.22,col:Dn(i,t())})}}for(let l=0;l<4;l++){let f=l*le/2,[h,u]=Qe(0,0,f,0,15.66);r(h,u,31.5,2.17,30,8.651,f,le);let[d,m]=Qe(0,0,f,0,68.25);for(let g of[-1,1]){let p=f+g*.785;r(Math.sin(p)*71,Math.cos(p)*71,35.2,6.3,40,0,p)}}r(-222,-67,134,5,74),r(-320,-53,48,10,61),r(-117,-59,18,31,53),r(-316,-70,41,3.6,22,7.765),r(0,1031,39,48,96),r(-.3,870,48,44,72);for(let l of[-1,1])r(139*l,841,122,10,26,12.03);r(1574,4600,66,8,41),r(1574,4541,69,8,48),r(1574,4552,40,3,16,4.13),r(1574,4591,40,2.88,16,4.13),r(-461,2261,26,11,29),r(1573,4434,108,22,74),r(2460,5185,41,14,41),r(1582,-2375,88,22,41);let s=dp(n,Pr,Gl,Wl,i),a=[0,1,2].map(l=>Pr(n,Ry(l),330)),o=1e5,c=1e5;return(l,f,h)=>{if(s(l,f,h),!(Math.hypot(l-o,c-f)<23)){o=l,c=f;for(let u of a)u.count=0;for(let u of e)Math.hypot(l-u.x,f-u.z)>310||Gl(a[u.model],u.x,u.z,u.angle,u.col,u.s,u.y);for(let u of a)Wl(u)}}}var un={west:-8760,east:10120,north:-15720,south:9650,ceiling:500},Xl=[{id:"C",label:"\u5E73\u7A33",speed:5,lift:2.5,down:2,yaw:41,accel:3,brake:4.4},{id:"N",label:"\u666E\u901A",speed:13,lift:5,down:4,yaw:79,accel:6.3,brake:8.3},{id:"S",label:"\u8FD0\u52A8",speed:23,lift:8,down:6,yaw:113,accel:10.5,brake:10.8}];function _n(n,e,t,i,r,s,a,o){return{name:n,area:e,x:t,z:i,y:r,height:s,start:a,desc:o}}var tn=[_n("\u949F\u697C","\u949F\u9F13\u697C\u5E7F\u573A",0,0,17,36.4,[44,43,69],"\u6CBF\u73AF\u5C9B\u7ED5\u98DE\uFF0C\u5411\u897F\u5BFB\u627E\u9F13\u697C\u3002"),_n("\u9F13\u697C","\u5317\u9662\u95E8",-322.8,-85.4,16,34.3,[-277,41,-13],"\u4ECE\u5357\u9762\u770B\u697C\u533E\u548C\u4E24\u6392\u5927\u9F13\u3002"),_n("\u6C38\u5B81\u95E8","\u897F\u5B89\u57CE\u5899",-.8,908,14,32.7,[58,56,1078],"\u6CBF\u62A4\u57CE\u6CB3\u6A2A\u79FB\uFF0C\u770B\u4E09\u5EA7\u95E8\u697C\u4F9D\u6B21\u5C55\u5F00\u3002"),_n("\u5927\u96C1\u5854","\u5927\u6148\u6069\u5BFA",1573.7,4571.9,32.6,65,[1618,68,4674],"\u5411\u5317\u4FEF\u62CD\u4E03\u5C42\u7816\u5854\u3001\u5BFA\u9662\u548C\u5317\u5E7F\u573A\u3002"),_n("\u5C0F\u96C1\u5854","\u8350\u798F\u5BFA",-460,2240.8,21.4,44,[-424,46,2317],"\u8F7B\u63A8\u524D\u8FDB\uFF0C\u4ECE\u5BC6\u6A90\u65C1\u6162\u6162\u722C\u5347\u3002"),_n("\u7D2B\u4E91\u697C","\u5927\u5510\u8299\u84C9\u56ED",2462,5254,19,43.1,[2401,56,5121],"\u9694\u7740\u8299\u84C9\u6E56\u770B\u697C\u53F0\uFF0C\u9002\u5408\u843D\u65E5\u53D6\u666F\u3002"),_n("\u4E39\u51E4\u95E8","\u5927\u660E\u5BAB\u9057\u5740\u516C\u56ED",1581,-2422,14,32.1,[1670,54,-2246],"\u4ECE\u5357\u9762\u63A0\u8FC7\u4E94\u95E8\u9053\u548C\u957F\u6A90\u3002"),_n("\u957F\u4E50\u95E8","\u897F\u5B89\u57CE\u5899 \xB7 \u4E1C\u95E8",2258,18,14,33,[2424,52,84],"\u6CBF\u7740\u4E1C\u5927\u8857\u5411\u897F\uFF0C\u76F4\u671B\u57CE\u5FC3\u3002"),_n("\u5B89\u5B9A\u95E8","\u897F\u5B89\u57CE\u5899 \xB7 \u897F\u95E8",-2024,3,14,33,[-2197,56,-67],"\u8F6C\u5411\u4E1C\uFF0C\u6CBF\u897F\u5927\u8857\u98DE\u5411\u949F\u9F13\u697C\u3002"),_n("\u5B89\u8FDC\u95E8","\u897F\u5B89\u57CE\u5899 \xB7 \u5317\u95E8",25,-1856,14,33,[-53,57,-2029],"\u5BF9\u51C6\u5317\u5927\u8857\uFF0C\u6CBF\u53E4\u57CE\u4E2D\u8F74\u7EBF\u5357\u98DE\u3002"),_n("\u9526\u4E1A\u8DEF CBD","\u9AD8\u65B0\u91D1\u878D\u533A",-6022,7304,161,350,[-6379,271,7741],"\u4ECE\u56FD\u745E\u91D1\u878D\u4E2D\u5FC3\u548C\u7EFF\u5730\u53CC\u5854\u4E4B\u95F4\u7A7F\u884C\uFF0C\u8BD5\u8BD5\u591C\u666F\u3002"),_n("\u5965\u4F53\u4E2D\u5FC3","\u4E00\u573A\u4E24\u9986",6968,-12982,22,58.3,[6600,244,-12919],"\u4ECE\u705E\u6CB3\u65B9\u5411\u63A5\u8FD1\u82B1\u74E3\u5C4B\u76D6\uFF0C\u4ECE\u6B63\u4E2D\u95F4\u4FEF\u62CD\u8DD1\u9053\u548C\u7403\u573A\u3002"),_n("\u5927\u5510\u4E0D\u591C\u57CE","\u8D1E\u89C2\u5E7F\u573A \xB7 \u591C\u666F",1572,5432,14,24,[1572,66,5574],"\u4FEF\u77B0\u8D1E\u89C2\u4E4B\u6CBB\u548C\u56DB\u5EA7\u573A\u9986\uFF0C\u6CBF\u706F\u8857\u5317\u98DE\u53EF\u5230\u5927\u96C1\u5854\u3002"),_n("\u5F00\u5143\u5E7F\u573A","\u4E0D\u591C\u57CE\u5357\u6BB5 \xB7 \u591C\u666F",1572,6060,6,20,[1572,32,6144],"\u4ECE\u55B7\u6CC9\u4E0A\u65B9\u5317\u671B\u87E0\u9F99\u706F\u67F1\u548C\u82B1\u706F\uFF0C\u6309 T \u5207\u6362\u65F6\u6BB5\u3002")],wp=n=>n<10?(n+1)%10:["J","L","U","I"][n-10],Tp=[["\u9526\u4E1A\u8DEF",-6500,7268],["\u7EFF\u5730\u53CC\u5B50\u5854",-6173,7160],["\u8FC8\u79D1\u4E2D\u5FC3",-6096,7407],["\u4E2D\u94C1\u897F\u5B89\u4E2D\u5FC3",-5812,7357],["\u56FD\u745E\u897F\u5B89\u91D1\u878D\u4E2D\u5FC3",-5946,7360],["\u90FD\u5E02\u4E4B\u95E8",-5410,7053],["\u705E\u6CB3",6041,-13117],["\u6E38\u6CF3\u8DF3\u6C34\u9986",7469,-13092],["\u4F53\u80B2\u9986",7348,-12739],["\u5965\u4F53\u516C\u56ED",7748,-12821],["\u56DE\u6C11\u8857",-468,-370],["\u83B2\u6E56\u516C\u56ED",-647,-1016],["\u5357\u5927\u8857",-12,448],["\u5317\u5927\u8857",10,-813],["\u4E1C\u5927\u8857",983,9],["\u897F\u5927\u8857",-998,9],["\u5174\u5E86\u5BAB\u516C\u56ED",3284,560],["\u8299\u84C9\u6E56",2488,5016],["\u66F2\u6C5F\u6C60",2965,6220],["\u5927\u96C1\u5854\u5317\u5E7F\u573A",1584,4276],["\u897F\u5B89\u7AD9",1484,-2124],["\u6C38\u5174\u574A",1988,-525],["\u4E66\u9662\u95E8",359,717],["\u9655\u897F\u5386\u53F2\u535A\u7269\u9986",763,3919],["\u7384\u5958\u5E7F\u573A",1572,4834],["\u8D1E\u89C2\u5E7F\u573A",1572,5380],["\u96C1\u5854\u5357\u8DEF",1572,5754],["\u9655\u897F\u5927\u5267\u9662",1485,5498],["\u897F\u5B89\u97F3\u4E50\u5385",1660,5498],["\u897F\u5B89\u535A\u7269\u9662",-570,2435],["\u957F\u5B89\u5317\u8DEF",-2,1955],["\u5927\u660E\u5BAB\u56FD\u5BB6\u9057\u5740\u516C\u56ED",1560,-2951]],Ep=[["W / S","\u524D\u8FDB / \u540E\u9000"],["A / D","\u5DE6\u79FB / \u53F3\u79FB"],["Q / E","\u673A\u5934\u5DE6\u8F6C / \u53F3\u8F6C"],["\u7A7A\u683C / Shift","\u4E0A\u5347 / \u4E0B\u964D"],["\u2191 / \u2193","\u4E91\u53F0\u4E0A\u4EF0 / \u4E0B\u4FEF"],["\u9F20\u6807\u62D6\u52A8","\u8F6C\u5411\u4E0E\u4E91\u53F0\u4FEF\u4EF0"],["\u6EDA\u8F6E / \uFF0B\uFF0D","\u955C\u5934\u53D8\u7126"],["Z","\u4E91\u53F0\u56DE\u4E2D / \u5782\u76F4\u4FEF\u62CD"],["X","\u6025\u505C\u5E76\u60AC\u505C"],["N","\u5207\u6362\u5E73\u7A33\u3001\u666E\u901A\u3001\u8FD0\u52A8\u6321"],["G","\u539F\u5730\u964D\u843D / \u8D77\u98DE"],["R","\u8FD4\u56DE\u672C\u6B21\u8D77\u98DE\u70B9"],["O","\u73AF\u7ED5\u6700\u8FD1\u5730\u6807"],["V","\u76F8\u673A / \u8DDF\u968F\u89C6\u89D2"],["C","\u4FDD\u5B58\u65E0\u754C\u9762\u7167\u7247"],["Y","\u5F55\u50CF / \u505C\u6B62\u5E76\u4FDD\u5B58"],["B","\u5F00\u5173\u6868\u58F0\u4E0E\u98CE\u58F0"],["K","\u6253\u5F00\u98DE\u884C\u8BBE\u7F6E"],["T","\u5207\u6362\u6674\u65E5\u3001\u843D\u65E5\u3001\u534E\u706F"],["M","\u6253\u5F00\u5730\u56FE"],["1 \u2026 9 / 0","\u5207\u6362\u53E4\u57CE\u53CA\u66F2\u6C5F\u5730\u6807"],["U","\u5927\u5510\u4E0D\u591C\u57CE \xB7 \u8D1E\u89C2\u5E7F\u573A"],["I","\u5F00\u5143\u5E7F\u573A \xB7 \u87E0\u9F99\u706F\u67F1"],["J","\u9526\u4E1A\u8DEF CBD"],["L","\u5965\u4F53\u4E2D\u5FC3"],["H","\u9690\u85CF / \u6062\u590D\u754C\u9762"],["F","\u5168\u5C4F / \u9000\u51FA\u5168\u5C4F"],["F2","\u4E0D\u591C\u57CE\u591C\u6E38 / \u505C\u6B62"],["P / Esc","\u6682\u505C / \u7EE7\u7EED"],["?","\u6253\u5F00\u64CD\u4F5C\u8BF4\u660E"]];var qh=.39;function Py(n,e,t,i){let r=!1;for(let s=0,a=n.length-2;s<n.length;a=s,s+=2){let o=n[s]*.1,c=n[s+1]*.1,l=n[a]*.1,f=n[a+1]*.1;if(c>t!=f>t&&e<(l-o)*(t-c)/(f-c)+o&&(r=!r),i>0){let h=l-o,u=f-c,d=e-o,m=t-c,g=Ae((d*h+m*u)/(h*h+u*u||1),0,1);if((h*g-d)**2+(u*g-m)**2<i*i)return!0}}return r}var ql=class{constructor(e){this.grid=new Cr(45),this.wall=e.wall[0].map(t=>({p:t,...Es(t)}));for(let t of e.blocks){let r=t.flag%8>=5&&t.rs[0].length<=14?Math.min(3,Math.min(t.c-t.a,t.d-t.b)*.174):.57,s=t.h+r;t.high=s,t.low=-10,this.grid.add(t,qh+1);for(let[a,o,c,l,f,h,u]of Fh(t)){let d=(t.flag>>3)%3===0?.14:1.1;this.box(a,o+d*.5,c,l,f+d,h,u)}}this.water=new Cr(80);for(let t of e.land)t.k===6&&this.water.add(t)}box(e,t,i,r,s,a,o=0){let c=Math.cos(o),l=Math.sin(o),f=Math.abs(c*r/2)+Math.abs(l*a/2),h=Math.abs(l*r/2)+Math.abs(c*a/2);this.grid.add({a:e-f,b:i-h,c:e+f,d:i+h,x:e,z:i,hx:r/2,hz:a/2,c0:c,s0:l,low:t-s*.5,high:t+s*.5},1.5)}contains(e,t,i,r){if(t<e.a-r||t>e.c+r||i<e.b-r||i>e.d+r)return!1;if(e.rs){if(!Py(e.rs[0],t,i,r))return!1;for(let o=1;o<e.rs.length;o++)if(mn(e.rs[o],t,i))return!1;return!0}let s=t-e.x,a=i-e.z;return Math.abs(e.c0*s-e.s0*a)<=e.hx+r&&Math.abs(e.s0*s+e.c0*a)<=e.hz+r}inWall(e,t){if(e>-1775&&e<2020&&t>-1660&&t<711)return!1;let i=!1;for(let r=0;r<this.wall.length;r++){let s=this.wall[r];if(s.a-.3<=e&&e<=s.c+.3&&s.b-.3<=t&&t<=s.d+.3&&mn(s.p,e,t)){if(r>0)return!1;i=!0}}return i}wet(e,t){return this.water.at(e,t).some(i=>this.contains(i,e,t,0))&&!(Math.abs(e)<6&&t>970&&t<1010)}floor(e,t,i=1e5){let r=0;this.inWall(e,t)&&i>=12&&(r=13.34);for(let s of this.grid.at(e,t))s.high>i||s.high<=r||!this.contains(s,e,t,qh)||(r=s.high);return r}hit(e,t,i,r=qh){if(t<.265||t<13.42+r&&this.inWall(e,i)&&t+r+.14>=zl(e,i))return!0;for(let s of this.grid.at(e,i))if(!(t-r>=s.high||t+r<=s.low)&&this.contains(s,e,i,r))return!0;return!1}clearHeight(e,t,i){let r=Math.max(i,.63);return this.hit(e,r,t)&&(r=this.floor(e,t)+1.5),Ae(r,.63,un.ceiling)}safeReturn(e,t){let i=Math.max(52,e.y,t.y+3),r=Math.hypot(t.x-e.x,t.z-e.z),s=Math.ceil(r/3);for(let a=0;a<=s;a++){let o=a/Math.max(1,s);i=Math.max(i,this.floor(e.x+(t.x-e.x)*o,e.z+(t.z-e.z)*o)+9)}return Ae(i,5,un.ceiling-1)}};var Hi=[[6144,0,32,0,-17.2,8.1],[6116,-4,25.4,4.1,-16.5,8.4],[6084,-10.1,21.8,16,-20,7.1],[6053,-11.4,18.6,6,-13.2,8.9],[5991,-6.3,24,-1,-12,14.5],[5912,6.8,28,-4,-15.3,15.4],[5817,14.6,18.2,-6,-11.7,12.9],[5760,17.7,14.3,-6.2,-10.3,9.8],[5686,9.6,32.7,-2.9,-12.3,12.1],[5574,0,66,0,-20.119,11.83],[5508,-6.2,52.6,4.2,-25.8,10.7],[5464,-12.8,41.2,13.5,-28.6,8.37],[5432,-17.7,34.6,19.9,-29,8.43],[5388,-16.2,28.7,4.7,-16.6,11.4],[5311,-10.31,23.8,2.53,-13.4,13.21],[5252,-14.2,16.1,-1.15,-9.34,10.3],[5210,-17.4,13,0,-7.66,8.63],[5191,-17.93,10.9,0,-7.35,6.25],[5178,-17.98,7.23,0,-5.38,6.65],[5163,-17.96,4.32,0,-3.12,7.2],[5120,-18.32,4.61,0,-4.4,8.66],[5051,-17.58,4.31,-1,-2.5,8.36],[4973,-18.09,4.39,0,-2.3,8.21],[4932,-17.98,4.33,1.42,-2.85,7.44],[4903,-14.35,8.26,5.61,-1.12,10.3],[4853,-9.51,18.27,6.72,-5.26,10.9],[4803,-5.1,30.45,.22,-6.78,12.7],[4741,7.63,43.94,-3.03,-6.62,12.38],[4674,18,59,-9.08,-14.36,10.2]],Ea=Hi[0][0],Ir=Hi.at(-1)[0];function Ta(n){let e=Ae(n,Ir,Ea),t=0;for(;t<Hi.length-2&&e<Hi[t+1][0];)t++;let i=Hi[Math.max(0,t-1)],r=Hi[t],s=Hi[t+1],a=Hi[Math.min(Hi.length-1,t+2)],o=s[0]-r[0],c=(e-r[0])/o,l=1-c,f=h=>{let u=(s[h]-i[h])/(s[0]-i[0])*o,d=(a[h]-r[h])/(a[0]-r[0])*o;return r[h]*l*l*(1+2*c)+s[h]*c*c*(3-2*c)+u*c*l*l-d*c*c*l};return{x:1572+f(1),y:f(2),z:e,yaw:f(3)*Gt,pitch:f(4)*Gt,limit:f(5)}}function Ap(n){let e=n.auto,t=Ta(n.z),i=Math.abs(n.z-Ir),r=Math.min(t.limit,n.profile.speed,Math.sqrt(2*i*n.profile.brake*.52),1.31*i),s=Ta(n.z-r*.34),a=Ta(n.z-r*.2),o=(s.x-t.x)/.34+(t.x-n.x)*1.91,c=(s.y-t.y)/.34+(t.y-n.y)*1.82,l=n.profile.speed/Math.max(1,Math.hypot(o,r)),f=Math.sign(Ir-n.z)*r*Math.min(1,l);return o*=Math.min(1,l),c=Ae(c,-n.profile.down,n.profile.lift),e.remaining=Math.round(i),i<.059&&n.speed<.17&&Math.abs(t.y-n.y)<.21&&(n.brake(!1),n.toast("\u591C\u6E38\u5DF2\u7ED3\u675F \xB7 \u5DF2\u5728\u5927\u96C1\u5854\u524D\u60AC\u505C"),o=0,c=0),{vx:o,vy:c,vz:n.auto?f:0,turn:Ae(Rr(n.yaw,a.yaw)*4.5,-1,1),pitch:Ae((a.pitch-n.pitch)*4.9,-.7,.7)}}function Dr(n){let e=tn[0],t=1/0,i=0;for(let r=0;r<tn.length;r++){let s=ln(n,tn[r]);s<t&&(e=tn[r],i=r,t=s)}return{site:e,d:t,i}}function Iy(n,e,t,i,r){return n+Ae((e-n)*(1-Math.exp(-t*r)),-i*r,i*r)}var Dy={forward:0,right:0,up:0,yaw:0,pitch:0,zoom:0},Cp=(n,e,t)=>{let i=Math.hypot(n,e);return i>t?[n*t/i,e*t/i]:[n,e]},Yh=(n,e)=>Math.atan2(e.x-n.x,n.z-e.z),Rp=(n,e)=>Math.atan2(e.y-n.y,Math.max(.001,ln(n,e))),Yl=class{constructor(e,t=()=>{}){this.col=e,this.toast=t,this.mode=1,this.wind=.45,this.sensitivity=1,this.time=0,this.pitchVel=0,this.yawVel=0,this.pitchBias=0,this.view=0,this.auto=null,this.warning="",this.clock=0,this.zoom=this.targetZoom=1,this.go(0)}get profile(){return Xl[this.mode]}get speed(){return Math.hypot(this.vx,this.vz)}get autoName(){return{return:"\u81EA\u52A8\u8FD4\u822A",orbit:"\u73AF\u7ED5\u62CD\u6444",takeoff:"\u81EA\u52A8\u8D77\u98DE",land:"\u81EA\u52A8\u964D\u843D",goto:"\u98DE\u5411\u6807\u8BB0",tour:"\u4E0D\u591C\u57CE\u591C\u6E38"}[this.auto?.type]||""}get micromotion(){return this.landed?0:Ae(.1+this.wind*.48,0,1)}get status(){return this.autoName||(this.landed?"\u5DF2\u964D\u843D":this.speed+Math.abs(this.vy)<.08?"\u60AC\u505C":"\u98DE\u884C\u4E2D")}go(e){let t=tn[e],[i,r,s]=t.start;this.index=e,this.place(i,this.col.clearHeight(i,s,r),s,Yh({x:i,z:s},t),Rp({x:i,y:r,z:s},t))}place(e,t,i,r,s){this.x=e,this.z=i,this.y=t,this.yaw=Dh(r),this.pitch=s,this.home={x:e,y:t,z:i,yaw:this.yaw,pitch:s},this.path=[[e,i]],this.mark=null,this.brake(!1),this.warning="",this.warnUntil=0,this.zoom=this.targetZoom=1,this.tilt=0,this.bank=0,this.flightTime=0,this.mileage=0,this.landed=!1,this.heightAbove=t-this.col.floor(e,i,t),this.prox=99,this.auto=null}brake(e=!0){this.auto=null,this.vx=this.vz=this.vy=this.yawVel=this.pitchVel=0,this.mouseX=this.mouseY=0,e&&this.toast(this.landed?"\u5DF2\u505C\u7A33":"\u5DF2\u5239\u505C\uFF0C\u4FDD\u6301\u60AC\u505C")}mouse(e,t){this.auto&&this.cancel(),this.mouseX+=e*.0031*this.sensitivity/Math.sqrt(this.zoom),this.mouseY-=t*.0031*this.sensitivity/Math.sqrt(this.zoom)}zoomBy(e){this.targetZoom=Ae(this.targetZoom*Math.exp(e),1,4)}switchMode(e=(this.mode+1)%3){this.mode=e,this.toast(this.profile.id+" \u6321 \xB7 "+this.profile.label+"\u3000\u6700\u9AD8 "+this.profile.speed+" m/s")}cancel(e=!0){this.auto&&(this.auto=null,e&&this.toast("\u5DF2\u63A5\u7BA1\u98DE\u884C"))}tour(){this.go(13),this.auto={type:"tour",remaining:Ea-Ir}}toggleLand(){if(this.auto?.type==="land"||this.auto?.type==="takeoff"){this.brake();return}if(this.landed)this.auto={type:"takeoff",height:this.y+4},this.landed=!1;else{let e=this.col.floor(this.x,this.z,this.y+.012);if(e<.2&&this.col.wet(this.x,this.z)){this.toast("\u4E0B\u65B9\u662F\u6C34\u9762\uFF0C\u8BF7\u79FB\u52A8\u5230\u9646\u5730");return}this.brake(!1),this.auto={type:"land",height:e+.47}}}orbit(){if(this.auto?.type==="orbit"){this.brake();return}let{site:e,d:t}=Dr(this),i=e.height>240||e.name==="\u5965\u4F53\u4E2D\u5FC3"?760:360;if(t>i){this.toast("\u8BF7\u5148\u98DE\u5230\u5730\u6807 "+i+" \u7C73\u4EE5\u5185\uFF0C\u6216\u6309 M \u5207\u6362\u5730\u70B9");return}this.landed=!1;let r=Ae(t,Math.max(44,e.height*.92),Math.max(135,t)),s=Math.max(this.y,e.height>240?90:e.height+6),a=Math.ceil(He*r/2.6);for(let o=0;o<a;o++){let c=He*o/a;for(let l=-4;l<=4;l+=2)s=Math.max(s,this.col.floor(e.x+Math.sin(c)*(r+l),e.z+Math.cos(c)*(r+l))+5.4)}this.auto={type:"orbit",site:e,radius:r,height:s},this.toast("\u73AF\u7ED5"+e.name+" \xB7 \u62E8\u52A8\u4EFB\u610F\u65B9\u5411\u952E\u63A5\u7BA1")}returnHome(){if(this.auto?.type==="return"){this.brake();return}if(ln(this,this.home)<.52&&Math.abs(this.y-this.home.y)<.75){this.yaw=this.home.yaw,this.pitch=this.home.pitch,this.brake(!1),this.toast("\u5DF2\u5728\u672C\u6B21\u8D77\u98DE\u70B9");return}this.route(this.home,"return")}route(e,t="goto"){this.landed=!1;let i=this.col.safeReturn(this,e);this.auto={type:t,target:{...e},height:i,stage:0},this.toast(t==="return"?"\u5F00\u59CB\u8FD4\u822A \xB7 \u79FB\u52A8\u6447\u6746\u6216\u6309 X \u53D6\u6D88":"\u98DE\u5F80\u5730\u56FE\u6807\u8BB0 \xB7 \u6309 X \u53D6\u6D88")}alert(e){this.warning=e,this.warnUntil=this.time+1.15}autoMove(){let e=this.auto;if(e.type==="tour")return Ap(this);let t=this.profile,i=0,r=0,s=0,a=this.yaw,o=this.pitch,c=Math.max(t.speed,10);if(e.type==="land"||e.type==="takeoff"){let l=e.height-this.y;s=Ae(l*1.8,-Math.min(3.7,t.down),4.5),Math.abs(l)<.06&&(this.y=e.height,this.vy=0,this.landed=e.type==="land",this.auto=null,this.toast(this.landed?"\u5DF2\u964D\u843D \xB7 \u7A7A\u683C\u6216 G \u518D\u6B21\u8D77\u98DE":"\u8D77\u98DE\u5B8C\u6210"))}else if(e.type==="orbit"){let l=Math.max(ln(this,e.site),.001),f=(this.x-e.site.x)/l,h=(this.z-e.site.z)/l;l<.12&&(f=1,h=0);let u=e.height-this.y;if(s=Ae(u*1.33,-t.down,t.lift),u<1.2){let d=Math.min(t.speed*.61,e.radius*.116),m=Ae((e.radius-l)*.87-.36*d*d/e.radius,-t.speed*.7,t.speed*.7);i=f*m+h*d,r=h*m-f*d}a=Yh(this,e.site),o=Rp(this,e.site)}else{let l=e.target,f=ln(this,l);e.stage===0&&e.height-this.y<.63&&(e.stage=1),e.stage===1&&f<.58&&this.speed<1.3&&(e.stage=2);let h=(e.stage===2?l.y:e.height)-this.y;if(s=Ae(h*1.59,-Math.max(4,t.down),Math.max(5,t.lift)),f>1.15&&e.stage!==2&&(a=Yh(this,l),o=-12*Gt),e.stage!==0){let u=Math.min(c,Math.sqrt(2*f*t.brake*.78),f*1.36);i=(l.x-this.x)*u/Math.max(f,.01),r=(l.z-this.z)*u/Math.max(f,.01)}e.stage===2&&(a=l.yaw??this.yaw,o=l.pitch??-24*Gt,f<.14&&Math.abs(h)<.12&&Math.abs(Rr(this.yaw,a))<.03&&Math.abs(this.pitch-o)<.03&&(this.x=l.x,this.z=l.z,this.y=l.y,this.yaw=a,this.pitch=o,this.brake(!1),this.toast(e.type==="return"?"\u5DF2\u8FD4\u56DE\u8D77\u98DE\u70B9\uFF0C\u4FDD\u6301\u60AC\u505C":"\u5DF2\u5230\u8FBE\u5730\u56FE\u6807\u8BB0")))}return{vx:i,vz:r,vy:s,turn:Ae(Rr(this.yaw,a)*5.8,-1.26,1.26),pitch:Ae((o-this.pitch)*5.2,-.8,.8)}}tick(e,t=Dy){let i=Ae(e,0,.105);this.time+=i,this.warning&&this.time>this.warnUntil&&(this.warning="");let{forward:r=0,right:s=0,up:a=0,yaw:o=0,pitch:c=0,zoom:l=0}=t;this.auto&&Math.max(Math.abs(r),Math.abs(s),Math.abs(a),Math.abs(o),Math.abs(c))>.045&&this.cancel(),l!==0&&this.zoomBy(l*i),this.zoom=ii(this.zoom,this.targetZoom,10,i),this.landed&&a>.12&&(this.landed=!1,this.toast("\u624B\u52A8\u8D77\u98DE"));let f=Math.max(1,Math.ceil(i/(1/90)));for(let u=0;u<f;u++)this.step(i/f,r,s,a,o,c);let h=this.path[this.path.length-1];if(Math.hypot(this.x-h[0],this.z-h[1])>4.8&&(this.path.push([this.x,this.z]),this.path.length>1900&&this.path.shift()),this.heightAbove=this.y-this.col.floor(this.x,this.z,this.y),this.time>=this.clock){this.clock=this.time+.092,this.prox=99;let u=this.speed>1?this.vx/this.speed:Math.sin(this.yaw),d=this.speed>1?this.vz/this.speed:-Math.cos(this.yaw);for(let m=.72;m<Math.max(8,this.speed);m+=.82)if(this.col.hit(this.x+u*m,this.y,this.z+d*m,.55)){this.prox=m;break}}}step(e,t,i,r,s,a){if(e<1e-6)return;let o=this.profile,c=this.auto,l=c?this.autoMove():null,f=l?l.turn:s*o.yaw*Gt*this.sensitivity/Math.sqrt(this.zoom),h=l?l.pitch:a*47*Gt*this.sensitivity/Math.sqrt(this.zoom),u=this.wind,d=this.time,m=this.mouseX*(1-Math.exp(-27*e)),g=this.mouseY*(1-Math.exp(-27*e));this.mouseX-=m,this.mouseY-=g,this.yawVel=ii(this.yawVel,f,c?10:8.7,e),this.pitchVel=ii(this.pitchVel,h,c?11:9.5,e),this.yaw=Dh(this.yaw+this.yawVel*e+m),this.pitch=Ae(this.pitch+this.pitchVel*e+g,-89.95*Gt,36*Gt);let p=Math.sin(this.yaw),v=Math.cos(this.yaw),[_,M]=Cp(t,i,1),y=(p*_+v*M)*o.speed,w=(-v*_+p*M)*o.speed,S=r*(r>0?o.lift:o.down);if(l)({vx:y,vz:w,vy:S}=l);else if(!this.landed){let ee=.014*u*Ae(this.speed,0,4);y+=ee*Math.sin(.96*d),w+=ee*Math.cos(.69*d)}if(this.landed){this.tilt=ii(this.tilt,0,6,e),this.bank=ii(this.bank,0,6,e);return}this.flightTime+=e;let R=this.vx*y+this.vz*w>this.vx*this.vx+this.vz*this.vz?o.accel:o.brake,x=this.mode===0?2.35:3.85,[b,C]=Cp((y-this.vx)*x,(w-this.vz)*x,R);this.vx+=b*e,this.vz+=C*e,this.vy=Iy(this.vy,S,4.1,this.mode===0?3.4:6.7,e),Math.abs(this.vy)<.008&&S===0&&(this.vy=0),this.speed<.008&&Math.hypot(y,w)<.008&&(this.vx=this.vz=0);let F=this.vx*e,D=this.vz*e,z=this.vy*e,V=this.x,L=this.z,O=Ae(V+F,un.west,un.east),U=Ae(L+D,un.north,un.south),X=this.col.wet(V,L)?.95:.47,$=Ae(this.y+z,X,un.ceiling),N=!1;(O!==V+F||U!==L+D)&&(this.alert("\u5DF2\u5230\u573A\u666F\u8FB9\u754C\uFF0C\u8BF7\u8F6C\u5411"),N=!0),$!==this.y+z&&(z>0?this.alert("\u5DF2\u5230\u6A21\u62DF\u9AD8\u5EA6\u4E0A\u9650"):X>.5&&this.alert("\u6C34\u9762\u4FDD\u62A4"),this.vy=0),this.col.hit(V,$,L)?z&&(this.vy=0,N=!0):this.y=$,this.col.hit(O,this.y,U)?(N=!0,this.col.hit(O,this.y,this.z)?this.vx=0:this.x=O,this.col.hit(this.x,this.y,U)?this.vz=0:this.z=U):(this.x=O,this.z=U),N&&((O===un.west||O===un.east)&&(this.vx=0),(U===un.north||U===un.south)&&(this.vz=0),this.warning||this.alert("\u63A5\u8FD1\u5EFA\u7B51\uFF0C\u5DF2\u5236\u52A8"),this.auto&&(this.brake(!1),this.toast("\u8DEF\u5F84\u53D7\u963B\uFF0C\u5DF2\u60AC\u505C\u3002\u8BF7\u5148\u5347\u9AD8\u6216\u6A2A\u79FB\u3002"))),this.y<.475&&r<-.14&&!c&&(this.landed=!0,this.y=.47,this.brake(!1),this.toast("\u5DF2\u964D\u843D \xB7 \u7A7A\u683C\u6216 G \u518D\u6B21\u8D77\u98DE")),this.mileage+=Math.hypot(this.x-V,this.z-L),this.tilt=ii(this.tilt,-Math.atan2(b*p-C*v+.13*(this.vx*p-this.vz*v),15.6),6.7,e),this.bank=ii(this.bank,-Math.atan2(b*v+C*p+.17*(this.vx*v+this.vz*p),15.6),6.7,e)}};var Aa=new H;function Gn(n,e,t,i,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),c=Math.PI/4;Aa.copy(e),Aa[i]=0,Aa.normalize();let l=.5*a/(a+o),f=1-Aa.angleTo(n)/c;return Math.sign(Aa[t])===1?f*l:o/(a+o)+l+l*(1-f)}var Zl=class n extends nr{constructor(e=1,t=1,i=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new H,l=new H,f=new H(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,g=new H,p=.5/a;for(let v=0,_=0;v<h.length;v+=3,_+=2)switch(c.fromArray(h,v),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),h[v+0]=f.x*Math.sign(c.x)+l.x*s,h[v+1]=f.y*Math.sign(c.y)+l.y*s,h[v+2]=f.z*Math.sign(c.z)+l.z*s,u[v+0]=l.x,u[v+1]=l.y,u[v+2]=l.z,Math.floor(v/m)){case 0:g.set(1,0,0),d[_+0]=Gn(g,l,"z","y",s,i),d[_+1]=1-Gn(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),d[_+0]=1-Gn(g,l,"z","y",s,i),d[_+1]=1-Gn(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),d[_+0]=1-Gn(g,l,"x","z",s,e),d[_+1]=Gn(g,l,"z","x",s,i);break;case 3:g.set(0,-1,0),d[_+0]=1-Gn(g,l,"x","z",s,e),d[_+1]=1-Gn(g,l,"z","x",s,i);break;case 4:g.set(0,0,1),d[_+0]=1-Gn(g,l,"x","y",s,e),d[_+1]=1-Gn(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),d[_+0]=Gn(g,l,"x","y",s,e),d[_+1]=1-Gn(g,l,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var Zh=(n,e,t)=>new H(n,e,t),Lr=(n,e=.25,t=.52)=>new ds({color:n,metalness:e,roughness:t});function Jh(n,e,t,i=0,r=0,s=0){let a=new Dt(e,t);return a.position.set(i,r,s),n.add(a),a}function Jt(n,e,t,i,r,s,a,o,c=.003){return Jh(n,new Zl(r,s,a,2,c),o,e,t,i)}function Mn(n,e,t,i,r,s=i,a=18){let o=Zh(...e),c=Zh(...t),l=o.clone().lerp(c,.5),f=Jh(n,new na(s,i,o.distanceTo(c),a),r,l.x,l.y,l.z);return f.quaternion.setFromUnitVectors(Zh(0,1,0),c.clone().sub(o).normalize()),f}function Ly(){let n=new Jn,e=[],t=Lr(14211541,.32),i=Lr(7502203,.52),r=Lr(2435117,.44),s=Lr(1317146,.08),a=Lr(12895939,.85,.25),o=Lr(1389904,.78,.13),c=new Pi({color:16725554}),l=new Pi({color:5633178}),f=Lr(15297064,.18),h=new ds({color:2830390,roughness:.26,transparent:!0,opacity:.7,side:Lt}),u=new Pi({color:3423300,transparent:!0,opacity:.13,side:Lt,depthWrite:!1});Jt(n,0,.006,.001,.119,.081,.234,t,.026),Jt(n,0,-.021,.005,.109,.049,.204,r,.017),Jt(n,0,.039,.018,.107,.022,.169,i,.01),Jt(n,0,.043,.017,.102,.021,.167,t,.01),Jt(n,0,.005,.114,.093,.042,.01,r,.005),Jt(n,0,.017,.117,.056,.013,.006,i),Jt(n,0,.014,-.11,.111,.048,.043,i,.014),Mn(n,[0,.052,.051],[0,.055,.051],.014,i),Mn(n,[0,.055,.051],[0,.056,.051],.01,s);for(let m=-1.5;m<=1.51;m++)Jt(n,m*.011,.055,.023,.007,.002,.0027,l,.001);for(let m=-3;m<=3;m++)Jt(n,m*.009,-.005,.119,.004,.012,.004,s);for(let m of[-1,1]){Jt(n,m*.03,.009,.119,.021,.018,.007,s),Mn(n,[m*.03,.009,.119],[m*.03,.009,.126],.007,o),Mn(n,[m*.037,.022,-.125],[m*.037,.022,-.138],.013,s),Mn(n,[m*.037,.022,-.138],[m*.037,.022,-.14],.0084,o);for(let g=0;g<6;g++)Jt(n,m*.059,.015,-.018+g*.009,.002,.017,.005,s,.001);for(let g of[-1,1]){let p=(g===-1?.19:.175)*m,v=g===-1?-.157:.163,_=g<0?.015:-.009,M=[.047*m,_,g*.068],y=[p,_,v],w=Math.atan2(p-M[0],v-M[2]),S=Math.hypot(p-M[0],v-M[2]);Jt(n,(p+M[0])/2,_,(v+M[2])/2,.031,.021,S+.004,t,.007).rotation.y=w,Jt(n,(p+M[0])/2,_-.007,(v+M[2])/2,.026,.019,S,r,.005).rotation.y=w,Jt(n,p*.86,_+.011,v*.888,.032,.005,.013,f,.002).rotation.y=w,Mn(n,[p,_-.023,v],[p,_+.016,v],.022,t,.024),Mn(n,[p,_+.014,v],[p,_+.032,v],.022,r,.019),Mn(n,[p,_+.024,v],[p,_+.028,v],.021,a),Mn(n,[p,_-.016,v],[p,_-.009,v],.024,g<0?c:l),Mn(n,[p,_-.018,v],[p*.97,-.072,v*.97],.009,i,.006),Jt(n,p*.97,-.072,v*.97,.02,.007,.035,s);let E=new Jn;E.position.set(p,_+.039,v),n.add(E);let R=Jh(E,new ia(.021,.134,50),u);R.rotation.x=-le/2,Mn(E,[0,-.011,0],[0,.009,0],.013,i,.009);for(let x of[-1,1]){let b=Jt(E,x*.074,0,0,.123,.0036,.022,h,.0018);b.rotation.x=x*.16,b.rotation.y=x*.035,Jt(E,x*.127,0,-.004,.009,.004,.017,f,.001)}e.push({rotor:E,disk:R,sign:m*g})}}let d=new Jn;return n.add(d),d.position.set(0,-.026,-.116),Jt(d,0,0,0,.061,.054,.052,r,.014),Mn(d,[0,0,-.02],[0,0,-.039],.0235,a),Mn(d,[0,0,-.038],[0,0,-.042],.022,r),Mn(d,[0,0,-.042],[0,0,-.044],.017,o),{body:n,props:e,gimbal:d,green:l,rotorMat:h}}function Pp(n){let{body:e,props:t,gimbal:i,green:r,rotorMat:s}=Ly(),{scene:a,camera:o,u:c}=n,l=new la(16776696,11311493,1.65),f=new ca(16772310,2.5);a.add(e,l,f);let h=0,u=0,d=0,m=-1;return(g,p,v=!1)=>{let _=g.view===1;o.userData.nearCap=_?.18:Math.max(.15,Math.min(3.5,g.heightAbove*.38,g.prox*.21));let M=g.micromotion,y=g.time,w=g.yaw,S=g.x+.011*M*Math.sin(y*2.11),E=g.z+.012*M*Math.cos(y*1.89),R=g.y+.024*M*(Math.sin(2.05*y)+.45*Math.cos(1.36*y));if(e.visible=_,(v||!_||m!==g.view)&&(u=w,d=g.pitch),m=g.view,_){l.intensity=1.87-c.night.value*.91,f.position.copy(c.sunDir.value),f.intensity=2.31-c.night.value*1.94,e.position.set(S,R,E),e.rotation.set(g.tilt,-w,g.bank,"YXZ"),i.rotation.x=g.pitch-g.tilt,h=ii(h,g.landed?0:1,7,p);for(let{rotor:O,disk:U,sign:X}of t)O.rotation.y+=p*X*(182+Math.abs(g.vy)*5)*h,U.visible=h>.45;s.opacity=1-h*.66,r.color.setHex(y%1.54<.13?10223533:2655327),u+=Math.atan2(Math.sin(w-u),Math.cos(w-u))*(1-Math.exp(-11*p)),d=ii(d,g.pitch,9.5,p);let C=Ae(d,-1.19,.31),F=Ae(C-.174,-1.39,.11),D=-Math.sin(u)*Math.cos(F),z=-Math.sin(F),V=Math.cos(u)*Math.cos(F),L=2.14;for(let O=.23;O<=2.2;O+=.13)if(g.col.hit(S+D*O,R+z*O,E+V*O,.12)){L=Math.max(0,O-.18);break}L<.5&&(e.visible=!1,L=0),o.position.set(S+D*L,R+z*L,E+V*L),o.rotation.set(C,-u,g.bank*.054,"YXZ")}else o.position.set(S,R,E),o.rotation.set(g.pitch+6e-4*M*Math.sin(y*1.76),-w,g.bank*.006,"YXZ");let x=_?60:Math.atan(Math.tan(54*Gt/2)/g.zoom)*2/Gt,b=o.aspect<1?2*Math.atan(Math.tan(x*Gt/2)/Math.max(.6,o.aspect))/Gt:x;Math.abs(o.fov-b)>.003&&(o.fov=b,o.updateProjectionMatrix())}}var Jl=n=>Math.abs(n)<.125?0:Math.sign(n)*Math.pow((Math.abs(n)-.125)/.875,1.4),Ip={KeyM:"map",KeyH:"hud",KeyV:"view",KeyT:"time",KeyC:"photo",KeyY:"video",KeyG:"land",KeyN:"mode",KeyO:"orbit",KeyR:"home",KeyX:"stop",KeyP:"pause",Escape:"esc",KeyF:"full",KeyZ:"center",Slash:"help",F1:"help",KeyB:"sound",KeyK:"settings"},Uy=new Set(["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space","ShiftLeft","ShiftRight","ControlLeft","ControlRight","Equal","Minus","NumpadAdd","NumpadSubtract"]);function Dp(n,e,t,i){let r=new Set,s=[{x:0,y:0},{x:0,y:0}],a=new Map,o=null;function c(){r.clear(),o=null,n.style.cursor="";for(let h of s)h.x=h.y=0;document.querySelectorAll(".stick b").forEach(h=>h.style.transform=""),document.querySelectorAll("kbd.down").forEach(h=>h.classList.remove("down"))}function l(h,u){document.querySelectorAll('[data-key="'+h+'"]').forEach(d=>d.classList.toggle("down",u))}window.addEventListener("keydown",h=>{let u=h.code;if(!(h.metaKey||h.altKey||h.ctrlKey&&!u.startsWith("Control"))&&!(h.target.matches("input[type=range]")&&u.startsWith("Arrow"))&&!(h.target.closest("button")&&["Enter","Space"].includes(u)&&i.panel)){if(Uy.has(u)){if(i.panel&&u!=="Space")return;h.preventDefault(),!h.repeat&&!i.panel&&(r.add(u),l(u,!0),i.interact());return}h.repeat||(u==="F2"?(h.preventDefault(),t("tour")):["KeyJ","KeyL","KeyU","KeyI"].includes(u)?(h.preventDefault(),t("site",10+"JLUI".indexOf(u[3]))):/^Digit[0-9]$/.test(u)?(h.preventDefault(),t("site",(Number(u[5])+9)%10)):u in Ip&&(h.preventDefault(),t(Ip[u])))}}),window.addEventListener("keyup",h=>{r.delete(h.code),l(h.code,!1)}),window.addEventListener("blur",()=>{c(),t("blur")}),document.addEventListener("visibilitychange",()=>{document.hidden&&(c(),t("blur"))}),n.addEventListener("contextmenu",h=>h.preventDefault()),n.addEventListener("pointerdown",h=>{i.panel||o||(i.interact(),h.preventDefault(),n.setPointerCapture(h.pointerId),o={id:h.pointerId,x:h.clientX,y:h.clientY},n.style.cursor="grabbing")}),n.addEventListener("pointermove",h=>{if(!o||o.id!==h.pointerId||i.panel)return;let u=h.clientX-o.x,d=h.clientY-o.y;e.mouse(u,d),o.x=h.clientX,o.y=h.clientY});for(let h of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(h,u=>{o?.id===u.pointerId&&(o=null,n.style.cursor="")});n.addEventListener("wheel",h=>{h.preventDefault(),i.panel||e.zoomBy(Ae(-h.deltaY*.0016,-.23,.23))},{passive:!1}),document.querySelectorAll(".stick").forEach((h,u)=>{let d=null;function m(g){if(d!==g.pointerId)return;let p=h.getBoundingClientRect(),v=p.width*.358,_=(g.clientX-p.left-p.width*.5)/v,M=(g.clientY-p.top-p.height*.5)/v,y=Math.max(1,Math.hypot(_,M));s[u].x=_/y,s[u].y=M/y,h.querySelector("b").style.transform="translate("+_*v/y+"px,"+M*v/y+"px)"}h.onpointerdown=g=>{i.interact(),d=g.pointerId,h.setPointerCapture(d),m(g)},h.onpointermove=m,h.onlostpointercapture=g=>{g.pointerId===d&&(d=null,s[u].x=s[u].y=0,h.querySelector("b").style.transform="")}});function f(){let h=(...y)=>y.some(w=>r.has(w))?1:0,u=h("Space")-h("ShiftLeft","ShiftRight","ControlLeft","ControlRight")-s[0].y,d=h("KeyE","ArrowRight")-h("KeyQ","ArrowLeft")+s[0].x,m=h("KeyW")-h("KeyS")-s[1].y,g=h("KeyD")-h("KeyA")+s[1].x,p=h("ArrowUp")-h("ArrowDown"),v=h("Equal","NumpadAdd")-h("Minus","NumpadSubtract"),_=null;try{_=Array.from(navigator.getGamepads?.()||[]).find(y=>y?.connected&&y.axes.length>=4)}catch{}if(_){let y=_.axes,w=S=>_.buttons[S]?.value||0;!i.panel&&i.gamepad!==!1&&(d+=Jl(y[0]),u-=Jl(y[1]),g+=Jl(y[2]),m-=Jl(y[3]),p+=w(7)-w(6),v+=w(5)-w(4),Math.max(Math.abs(d),Math.abs(u),Math.abs(g),Math.abs(m),Math.abs(p))>.03&&i.interact());for(let[S,E]of[[0,"land"],[1,"stop"],[2,"photo"],[3,"view"],[8,"map"],[9,"pause"],[10,"home"],[11,"center"],[12,"mode"],[13,"orbit"]])w(S)>.51&&!a.get(S)&&i.gamepad!==!1&&t(E),a.set(S,w(S)>.51)}else a.clear();i.pad!==!!_&&(i.pad=!!_,t("pad",!!_));let M=y=>Ae(y,-1,1);return{up:M(u),yaw:M(d),forward:M(m),right:M(g),pitch:M(p),zoom:M(v)}}return{sample:f,reset:c}}var Fy={plane:'<path d="M2 6.8c3.8 1.4 6.1 2 9.1 1.7L12 4l.9 4.5c3 .3 5.3-.3 9.1-1.7l-3.1 4.3-5.7 1.8-1.2 7-1.2-7-5.7-1.8Z" fill="currentColor" stroke="none"/><path d="m4 15 4.5-1m11.5 1-4.5-1"/>',pin:'<path d="M19 10c0 5.1-7 11-7 11s-7-5.9-7-11a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.6"/>',down:'<path d="m6 9 6 6 6-6"/>',up:'<path d="m6 15 6-6 6 6"/>',right:'<path d="m9 6 6 6-6 6"/>',sun:'<circle cx="12" cy="12" r="4.25"/><path d="M12 2v2.2m0 15.6V22M2 12h2.2m15.6 0H22M5 5l1.6 1.6m10.8 10.8L19 19M5 19l1.6-1.6M17.4 6.6 19 5"/>',sunset:'<path d="M2 17h20M6 21h12M2 13h2m16 0h2M5 6l1.6 1.6M17 7.6 18.6 6M12 4V2M7 14a5 5 0 0 1 10 0"/>',moon:'<path d="M20.8 14A9 9 0 0 1 10 3.2 8.92 8.92 0 1 0 20.8 14Z"/><path d="M17 2v6m-3-3h6"/>',mute:'<path d="M11 4 6 9H3v6h3l5 5zM16 9l6 6m-6 0 6-6"/>',volume:'<path d="M11 4 6 9H3v6h3l5 5zM15.4 8a5.3 5.3 0 0 1 0 8m2.5-11a9.4 9.4 0 0 1 0 14"/>',help:'<circle cx="12" cy="12" r="9.3"/><path d="M9.1 9a3 3 0 0 1 5.9.4c0 2.6-3 2.6-3 4.7"/><circle cx="12" cy="17.15" r="1" fill="currentColor" stroke="none"/>',full:'<path d="M8.3 4H4v4.3M15.7 4H20v4.3M8.3 20H4v-4.3m11.7 4.3H20v-4.3"/>',exitfull:'<path d="M4 8.3h4.3V4M20 8.3h-4.3V4M4 15.7h4.3V20M20 15.7h-4.3V20"/>',settings:'<path d="M4 5.5h6m4 0h6M4 12h10m4 0h2M4 18.5h2m4 0h10"/><circle cx="12" cy="5.5" r="1.95"/><circle cx="16" cy="12" r="1.95"/><circle cx="8" cy="18.5" r="1.95"/>',pause:'<path stroke-width="3" d="M8 5v14m8-14v14"/>',map:'<path d="m2.7 5 5.9-2 6.8 2.6 5.9-2V19l-5.9 2-6.8-2.6-5.9 2zM8.6 3v15m6.8-12.4V21"/>',camera:'<rect x="2.3" y="6.3" width="19.4" height="13.8" rx="2.7"/><path d="m7.3 6 1.9-3h5.6l1.9 3"/><circle cx="12" cy="13" r="3.8"/>',view:'<rect x="2.5" y="4.8" width="19" height="14.4" rx="3"/><path d="m8 15-2-3 2-3m8 6 2-3-2-3"/><circle cx="12" cy="12" r="1.8"/>',drone:'<path d="m7 7 10 10M7 17 17 7M9.3 12h5.4"/><ellipse cx="5.5" cy="6.5" rx="3.55" ry="2.4"/><ellipse cx="18.5" cy="6.5" rx="3.55" ry="2.4"/><ellipse cx="5.5" cy="17.5" rx="3.55" ry="2.4"/><ellipse cx="18.5" cy="17.5" rx="3.55" ry="2.4"/>',orbit:'<path d="M15.6 6.4c3.7.8 6.4 2.9 6.4 5.5 0 3.2-4.4 5.9-10 5.9S2 15.2 2 12c0-2.6 2.5-4.7 6.5-5.6M5 4l4 2.1-2.3 3.6"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/>',home:'<path d="m3 11 9-8 9 8M6 10v10h12V10m-8 10v-6h4v6"/><path d="M2 5h4V1"/>',distance:'<path d="M2 5v14M22 5v14M6 12h12m-9-3-3 3 3 3m6-6 3 3-3 3"/>',altitude:'<path d="M12 17V4m-5 5 5-5 5 5M4 20h16"/>',land:'<path d="M12 3v13m-5-5 5 5 5-5M4 20h16"/>',speed:'<path d="M4 18a9.5 9.5 0 1 1 16 0M12 14l5-5"/><circle cx="12" cy="14" r="1.4"/>',vertical:'<path d="M8 18V4M4 8l4-4 4 4m4-2v14m-4-4 4 4 4-4"/>',check:'<path d="m5 12 4.4 4.5L19 7"/>',x:'<path d="m6 6 12 12M6 18 18 6"/>',locate:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4"/>',plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',play:'<path d="M7 4v16l13-8Z" fill="currentColor"/>',clock:'<circle cx="12" cy="12" r="9.2"/><path d="M12 6v6l4 2.5"/>',expand:'<path d="M14 4h6v6m-6 0 6-6M4 14v6h6m-6 0 6-6"/>',gamepad:'<path d="M7 5h10c2.5 0 3.3 3.5 4.6 10.9.6 3.6-2.9 4-4.7 1.1L15 15H9l-1.9 2C5.3 19.9 1.8 19.5 2.4 15.9 3.7 8.5 4.5 5 7 5Z"/><path d="M7.8 8.3v4.2M5.7 10.4h4.2m5.1.7h.2m1.8-2h.2"/>',warning:'<path d="m12 3 10 18H2Zm0 6v5m0 3h.01"/>',focus:'<path d="M4 9V5h4m8 0h4v4m0 6v4h-4M8 19H4v-4M8 12h8m-4-4v8"/>',keyboard:'<rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15.5h8"/>',mouse:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>',compass:'<circle cx="12" cy="12" r="9"/><path d="m15.7 8.3-2.2 5.2-5.2 2.2 2.2-5.2Z"/>',route:'<circle cx="5" cy="18" r="2.3"/><circle cx="19" cy="6" r="2.3"/><path d="M8 18h9a3 3 0 0 0 0-6H7a3 3 0 0 1 0-6h9"/>'},Ur=(n,e=22)=>'<svg viewBox="0 0 24 24" width="'+e+'" height="'+e+'" fill="none" stroke="currentColor" stroke-width="1.82" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(Fy[n]||"")+"</svg>";function Lp(n=document){n.querySelectorAll("[data-icon]").forEach(e=>e.innerHTML=Ur(e.dataset.icon,e.dataset.size||22))}var Gi=n=>document.getElementById(n),Fr=n=>n>=1e3?(n/1e3).toFixed(2)+" km":Math.round(n)+" m";function $l(n,e,t=!1,i=!0){i&&n.beginPath(),n.moveTo(e[0]*.1,e[1]*.1);for(let r=2;r<e.length;r+=2)n.lineTo(e[r]*.1,e[r+1]*.1);t&&n.closePath()}function Ca(n,e,t,i,r,s=null,a=1){n.beginPath(),n.arc(e,t,i,0,He),n.fillStyle=r,n.fill(),s&&(n.lineWidth=a,n.strokeStyle=s,n.stroke())}function Ny(n){let e=document.createElement("canvas"),{west:t,east:i,north:r,south:s}=un,a=680,o=window.__MOBILE__?.068:.166;e.width=(i-t+a*2)*o,e.height=(s-r+a*2)*o;let c=e.getContext("2d",{alpha:!1});c.fillStyle="#162b39",c.fillRect(0,0,e.width,e.height),c.scale(o,o),c.translate(a-t,a-r);for(let l of n.land)if(l.k!==5){c.beginPath();for(let f of l.rs)$l(c,f,!0,!1);c.fillStyle=l.k===6?"#245f7b":l.k===2?"#27534e":"#224841",c.fill("evenodd")}c.fillStyle="#223a49";for(let l of n.blocks)l.c-l.a>11&&l.d-l.b>6&&($l(c,l.rs[0],!0),c.fill());for(let l of n.roads)l.k<1||l.k===8||($l(c,l.p),c.lineWidth=l.k<=3?4.2:l.k===4?6:l.k===5?7.5:8.6,c.strokeStyle=l.k<=2?"#2b424e":l.k<5?"#3a5260":"#65787e",c.lineCap="round",c.lineJoin="round",c.stroke());return c.beginPath(),n.wall[0].forEach(l=>$l(c,l,!0,!1)),c.fillStyle="#c29b63",c.fill("evenodd"),c.strokeStyle="#c8ac7e",c.lineWidth=2,c.stroke(),{base:e,margin:a,sc:o}}function zy(n,e,t,i,r,s,a){if(!(i<.038||e(1770)<0||e(1370)>r||t(6160)<0||t(4760)>s)){n.save(),n.translate(e(1572),t(0)),n.scale(i,i),n.fillStyle="#474034";for(let[o,c]of[[4902,392],[5317,660],[5978,159]])n.fillRect(-36,o,72,c);for(let[o,c,l,f,h,u,d]of a||[])n.save(),n.translate(o-1572,l),n.rotate(-d),n.fillStyle=h<.57?"#45839a":c<9?"#485159":"#996945",n.fillRect(-f/2,-u/2,f,u),c>9&&f>21&&i>.23&&(n.strokeStyle="#e3b372",n.lineWidth=.54/i,n.strokeRect(-f/2,-u/2,f,u)),n.restore();n.strokeStyle="#cca86a",n.lineWidth=.74/i,n.fillStyle="#b4996e";for(let o of[-1,1])for(let c of[6010.5,6043,6075.5,6108])n.fillRect(20.91*o-3.7,c-3.7,7.4,7.4);for(let o of[4834,5432,6060])n.beginPath(),n.arc(0,o,19,0,He),n.stroke();n.restore()}}function Oy(n){let e=n.getBoundingClientRect(),t=Math.min(2.25,Math.max(1.5,devicePixelRatio));if(!e.width||!e.height)return null;(n.width!==Math.round(e.width*t)||n.height!==Math.round(e.height*t))&&(n.width=Math.round(e.width*t),n.height=Math.round(e.height*t));let i=n.getContext("2d");return i.setTransform(t,0,0,t,0,0),{w:e.width,h:e.height,c:i}}function jl(n,e,t,i,r,s,a="left"){n.font=s,n.textAlign=a,n.textBaseline="middle",n.strokeStyle="#112633e8",n.lineWidth=3.5,n.lineJoin="round",n.strokeText(e,t,i),n.fillStyle=r,n.fillText(e,t,i)}function Up(n,e,t,i){let{west:r,east:s,north:a,south:o}=un,c=Gi("chart"),l=Gi("miniMap"),{base:f,sc:h,margin:u}=Ny(n),d=e.x,m=e.z,g=.16,p=null,v=.048,_=[],M=-1,y=null,w=Gi("sites");for(let D of[0,12,13,3,10,11,1,2,4,5,6,7,8,9]){let z=tn[D],V=document.createElement("button");if(V.className="place",V.dataset.action="site",V.dataset.value=D,V.setAttribute("aria-label",z.name+"\uFF0C"+z.area),V.title=z.desc,V.innerHTML="<i></i><div><strong>"+z.name+"</strong><small></small></div><kbd>"+wp(D)+"</kbd>",i){let L=V.querySelector("i");L.style.backgroundImage='url("'+i+'")';let O=Math.ceil(tn.length/2);L.style.backgroundSize="200% "+O*100+"%",L.style.backgroundPosition=D%2*100+"% "+Math.floor(D/2)*100/(O-1)+"%"}V.onmouseenter=()=>{M=D,R()},V.onmouseleave=()=>{M=-1,R()},w.append(V)}function S(D){if(p=D,Gi("point").hidden=!D,Gi("mapHint").hidden=!!D,D){Gi("pointText").textContent="\u8DDD\u98DE\u884C\u5668 "+Fr(ln(e,D));let z=e.mark&&ln(e.mark,D)<.5;Gi("point").querySelector("[data-action=mark]").textContent=z?"\u6E05\u9664\u6807\u8BB0":"\u53EA\u505A\u6807\u8BB0"}}function E(D,z,V,L,O){let U=Oy(D);if(!U)return;let{w:X,h:$,c:N}=U;N.clearRect(0,0,X,$),N.fillStyle="#0f1e2c",N.fillRect(0,0,X,$);let ee=P=>X/2+(P-z)*L,ye=P=>$/2+(P-V)*L,je=ee(r),Pe=ye(a),K=(s-r)*L,te=(o-a)*L;if(N.imageSmoothingQuality="high",N.drawImage(f,ee(r-u),ye(a-u),f.width/h*L,f.height/h*L),zy(N,ee,ye,L,X,$,n.tangPlan),N.save(),N.beginPath(),N.rect(0,0,X,$),N.rect(je,Pe,K,te),N.fillStyle="#0d1d2f99",N.fill("evenodd"),N.strokeStyle="#98b2be73",N.lineWidth=1,N.setLineDash([7,4]),N.strokeRect(je,Pe,K,te),N.restore(),O){N.save(),N.beginPath();for(let P=-16;P<=11;P++)N.moveTo(ee(P*1e3),0),N.lineTo(ee(P*1e3),$),N.moveTo(0,ye(P*1e3)),N.lineTo(X,ye(P*1e3));N.lineWidth=1,N.strokeStyle="#abc4d90e",N.stroke(),N.restore()}for(let[P,Ge,be]of Tp){let me=ee(Ge),ge=ye(be);me<-100||ge<-25||me>X+100||ge>$+20||!O||L<.048||L<.116&&P.length>4||(Ge<-4800||be<-7200)&&L<.41||tn.some(st=>Math.abs(me-ee(st.x))<89&&Math.abs(ge-ye(st.z))<25)||jl(N,P,me,ge,"#90adbb","12px Microsoft YaHei","center")}if(e.auto?.type==="tour"){N.save(),N.beginPath(),N.moveTo(ee(e.x),ye(e.z));for(let P=Math.min(e.z,Ea);P>=Ir;P-=10){let Ge=Ta(P);N.lineTo(ee(Ge.x),ye(Ge.z))}N.setLineDash([5,4]),N.strokeStyle="#ffbe7c",N.lineWidth=2,N.stroke(),N.restore()}N.save(),N.beginPath(),N.strokeStyle="#71e3cb",N.lineWidth=O?2:1.65;for(let[P,Ge]of e.path)N.lineTo(ee(P),ye(Ge));N.lineTo(ee(e.x),ye(e.z)),N.stroke(),N.restore();let de=p||e.mark;de&&(N.save(),N.beginPath(),N.strokeStyle="#f1c776c9",N.lineWidth=1.5,N.setLineDash([4,5]),N.moveTo(ee(e.x),ye(e.z)),N.lineTo(ee(de.x),ye(de.z)),N.stroke(),N.restore(),Ca(N,ee(de.x),ye(de.z),7,"#edbd53","#f8e6b8",1.5)),ln(e,e.home)*L>17&&(Ca(N,ee(e.home.x),ye(e.home.z),O?9:7,"#e5b867","#0e2228",1),N.font="600 11px Bahnschrift, sans-serif",N.fillStyle="#10262d",N.textAlign="center",N.fillText("H",ee(e.home.x),ye(e.home.z)+.8)),O&&(_=[]);for(let P=0;P<tn.length;P++){let Ge=tn[P],be=ee(Ge.x),me=ye(Ge.z);if(O&&L<.046&&![0,3,4,10,11,12].includes(P)&&M!==P&&e.index!==P||be<-42||me<-20||be>X+20||me>$+20)continue;let ge=P===M||e.index===P,st=ge?"#56e5cb":"#ffc871";if(O){let we=P===1||P===12||P===5&&L>.15||be>X-110,We=we?-1:1,Ut=P===1?-11:P===12&&L<.06?9:P===13&&L<.06?12:0,St=be+We*16,I=me+Ut;N.beginPath(),N.moveTo(be,me),N.lineTo(St,I),N.strokeStyle=st,N.lineWidth=1.15,N.stroke(),Ca(N,be,me,8,st+"34",st,1.1),Ca(N,be,me,3.2,st);let T=X<445?12:14;jl(N,Ge.name,St,I,ge?st:"#f3f7f8","600 "+T+"px Microsoft YaHei",we?"right":"left"),_.push({x:be,y:me,tx:St+T*Ge.name.length*We/2,ty:I,i:P})}else Ca(N,be,me,3.45,st,"#20343c",.8),Math.hypot(be-X/2,me-$/2)>15&&be>10&&me>10&&be<X-12&&me<$-10&&jl(N,Ge.name,Ae(be,42,X-42),me<24?me+14:me-12,"#e5eff3","11px Microsoft YaHei","center")}let Fe=ee(e.x),Y=ye(e.z);N.save(),N.translate(Fe,Y),N.rotate(e.yaw);let he=O?51:39,et=N.createRadialGradient(0,0,2,0,0,he);if(et.addColorStop(0,"#57e2cd96"),et.addColorStop(1,"#58edd707"),N.fillStyle=et,N.beginPath(),N.moveTo(0,0),N.arc(0,0,he,-le*.72,-le*.28),N.closePath(),N.fill(),N.beginPath(),N.moveTo(0,-10.5),N.lineTo(7,8),N.lineTo(0,4.6),N.lineTo(-7,8),N.closePath(),N.fillStyle="#43efcf",N.strokeStyle="#f0feff",N.lineWidth=1.5,N.fill(),N.stroke(),N.restore(),O){let P=[10,20,50,100,200,500,1e3,2e3,5e3].find(Ge=>Ge*L>=40)||5e3;Gi("scale").textContent=Fr(P),Gi("scale").style.width=P*L+"px",jl(N,"N",30,28,"white","600 14px Bahnschrift","center"),N.fillStyle="#d8e8ec",N.beginPath(),N.moveTo(30,41),N.lineTo(35,53),N.lineTo(30,50),N.lineTo(25,53),N.closePath(),N.fill()}}function R(){E(c,d,m,g,!0)}function x(){d=Ae(d,r,s),m=Ae(m,a,o)}function b(D,z=0,V=0){let L=g;g=Ae(g*D,v,3.5),d+=z/L-z/g,m+=V/L-V/g,x(),R()}function C(D,z){return _.find(V=>Math.hypot(D-V.x,z-V.y)<14||Math.abs(D-V.tx)<27&&Math.abs(z-V.ty)<14)}function F(){for(let z of w.children){let V=Number(z.dataset.value);z.classList.toggle("selected",e.index===V),z.querySelector("small").textContent=tn[V].area+" \xB7 "+Fr(ln(e,tn[V]))}let D=c.getBoundingClientRect();g=Math.min((D.height-86)/9510,(D.width-62)/5830),v=Math.max(.004,Math.min((D.height-56)/25900,(D.width-47)/19900)),d=305,m=1834,(e.z<-3200||e.z>6400||Math.abs(e.x)>3600)&&(d=e.x,m=e.z,g=.204),Math.abs(e.x-1572)<417&&e.z>4525&&e.z<6230&&(d=1572,m=5366,g=Math.min(.589,(D.height-92)/1850,(D.width-50)/726)),S(e.mark),w.querySelector(".selected")?.scrollIntoView({block:"nearest"}),R()}return c.addEventListener("wheel",D=>{D.preventDefault();let z=c.getBoundingClientRect();b(Math.exp(-Ae(D.deltaY,-160,160)*.0025),D.clientX-z.left-z.width/2,D.clientY-z.top-z.height/2)},{passive:!1}),c.onpointerdown=D=>{D.button!==0||y||(c.setPointerCapture(D.pointerId),y={x:D.clientX,y:D.clientY,u:d,v:m,id:D.pointerId})},c.onpointermove=D=>{let z=c.getBoundingClientRect();if(!y){let V=C(D.clientX-z.left,D.clientY-z.top);c.style.cursor=V?"pointer":"crosshair",(V?.i??-1)!==M&&(M=V?.i??-1,R());return}D.pointerId===y.id&&(c.style.cursor="grabbing",d=y.u-(D.clientX-y.x)/g,m=y.v-(D.clientY-y.y)/g,x(),R())},c.onpointerup=D=>{if(!y||D.pointerId!==y.id)return;let z=Math.hypot(D.clientX-y.x,D.clientY-y.y)<5;if(y=null,c.style.cursor="crosshair",!z)return;let V=c.getBoundingClientRect(),L=D.clientX-V.left,O=D.clientY-V.top,U=C(L,O);if(U){t("site",U.i);return}let X=(L-V.width/2)/g+d,$=(O-V.height/2)/g+m;if(X<r||X>s||$<a||$>o){t("hint","\u8BF7\u5728\u865A\u7EBF\u8303\u56F4\u5185\u9009\u62E9\u76EE\u7684\u5730");return}let N=Math.max(46,e.col.floor(X,$)+12);S({x:X,y:N,z:$}),R()},c.onlostpointercapture=()=>y=null,{open:F,large:R,mini(){E(l,e.x,e.z,l.clientWidth/530,!1)},action(D){if(D==="overview"&&(d=(r+s)/2,m=(a+o)/2,g=v,R()),D==="mapIn"&&b(1.5),D==="mapOut"&&b(1/1.5),D==="locate"&&(d=e.x,m=e.z,g=.35,R()),(D==="goto"||D==="mark")&&p){let z={...p};if(D==="mark"&&e.mark&&ln(z,e.mark)<.5){e.mark=null,p=null,t("close"),t("hint","\u5DF2\u6E05\u9664\u5730\u56FE\u6807\u8BB0");return}e.mark=z,t("close"),D==="goto"?e.route(z):t("hint","\u5DF2\u5728\u5C0F\u5730\u56FE\u4E0A\u6807\u8BB0\u76EE\u6807")}}}}var Te=n=>document.getElementById(n),$h={quality:window.__MOBILE__?0:1,time:0,mode:1,wind:.45,sensitivity:1,vol:.44,ev:0,grid:!1,reticle:!0,telemetry:!1,touch:!!window.__MOBILE__||matchMedia("(pointer:coarse)").matches,gamepad:!0},zp=[["quality","\u753B\u8D28",Il.map(n=>n.title)],["time","\u573A\u666F\u5149\u7167",sr.map(n=>n.label)],["mode","\u98DE\u884C\u6321\u4F4D",Xl.map(n=>n.label)],["sensitivity","\u8F6C\u5411\u7075\u654F\u5EA6",.35,2,.05,"\xD7"],["wind","\u6A21\u62DF\u98CE\u6270",0,4,.05,""],["ev","\u66DD\u5149\u8865\u507F",-1,1,.1," EV"],["vol","\u97F3\u6548\u97F3\u91CF",0,1,.02,"%"],["grid","\u76F8\u673A\u4E5D\u5BAB\u683C"],["reticle","\u4E2D\u5FC3\u5341\u5B57\u7EBF"],["touch","\u5C4F\u5E55\u53CC\u6447\u6746"],["gamepad","\u624B\u67C4\u63A7\u5236"],["telemetry","\u663E\u793A\u5E27\u7387"]];function Op(){let n={...$h};try{let e=JSON.parse(localStorage.getItem("xian.v1")||"{}");for(let[t,,i,r]of zp)Array.isArray(i)?Number.isInteger(e[t])&&e[t]>=0&&e[t]<i.length&&(n[t]=t==="quality"&&window.__MOBILE__?0:e[t]):typeof i=="number"?Number.isFinite(e[t])&&(n[t]=Ae(e[t],i,r)):typeof e[t]=="boolean"&&(n[t]=e[t])}catch{}return n}function jh(n){try{localStorage.setItem("xian.v1",JSON.stringify(n))}catch{}}var nn=(n,e)=>{let t=Te(n);t.textContent!==String(e)&&(t.textContent=e)},Fp;function Wt(n,e=2400){let t=Te("toast");t.textContent=n,t.classList.add("show"),clearTimeout(Fp),Fp=setTimeout(()=>t.classList.remove("show"),e)}function Ps(n){let e=t=>String(Math.floor(t)).padStart(2,"0");return(n>=3600?e(n/3600)+":":"")+e(n/60%60)+":"+e(n%60)}function By(n){let e=Te("tape"),t=e.getBoundingClientRect(),i=t.width,r=t.height,s=Math.max(1.5,Math.min(2,devicePixelRatio));(e.width!==Math.round(i*s)||e.height!==Math.round(r*s))&&(e.width=i*s,e.height=r*s);let a=e.getContext("2d");a.setTransform(s,0,0,s,0,0),a.clearRect(0,0,i,r);let o=i/99,c=["N","NE","E","SE","S","SW","W","NW"];a.fillStyle="#fff",a.textBaseline="middle",a.textAlign="center",a.shadowColor="#09222d66",a.shadowBlur=3;for(let l=Math.floor(n/5)*5-50;l<=n+52;l+=5){let f=(l-n)*o+i/2,h=l%15===0;if(a.globalAlpha=h?.96:.75,a.fillRect(f,r-20,h?1.5:1,h?11:6),h){let u=(l+360)%360;a.font=(l%45===0?"600 15px":"13px")+" Bahnschrift,Arial,sans-serif",a.fillText(l%45===0?c[u/45]:u,f,r-32)}}a.globalAlpha=1,a.fillStyle="#56e5cb",a.beginPath(),a.moveTo(i/2-5,r-1),a.lineTo(i/2,r-10),a.lineTo(i/2+5,r-1),a.closePath(),a.fill(),nn("azimuth",String(Math.round(n)%360).padStart(3,"0")+"\xB0")}function Np(n,e){return n[5]==="%"?Math.round(100*e)+"%":(n[0]==="ev"&&e>0?"+":"")+Number(e.toFixed(2))+n[5]}function Kh(n,e){let t=Te("settings");t.innerHTML="";for(let i of zp){let[r,s,a,o,c]=i,l=document.createElement("div");l.className="opt";let f=document.createElement("div");if(f.textContent=s,l.append(f),Array.isArray(a)){let h=document.createElement("div");h.className="choice";for(let u=0;u<a.length;u++){let d=document.createElement("button");d.textContent=a[u],d.classList.toggle("selected",u===n[r]),d.setAttribute("aria-pressed",u===n[r]),d.onclick=()=>{e(r,u);for(let[m,g]of[...h.children].entries())g.classList.toggle("selected",m===u),g.setAttribute("aria-pressed",m===u)},h.append(d)}l.append(h)}else if(a===void 0){let h=document.createElement("button");h.className="switch",h.setAttribute("role","switch"),h.setAttribute("aria-label",s),h.setAttribute("aria-checked",n[r]),h.onclick=()=>{e(r,!n[r]),h.setAttribute("aria-checked",n[r])},l.append(h)}else{let h=document.createElement("input"),u=document.createElement("small");u.textContent=Np(i,n[r]),f.append(u),h.type="range",h.min=a,h.max=o,h.step=c,h.value=n[r],h.setAttribute("aria-label",s),h.oninput=()=>{e(r,Number(h.value)),u.textContent=Np(i,n[r])},l.append(h)}t.append(l)}}function Qh(n){document.querySelectorAll(".tabs button").forEach((e,t)=>e.classList.toggle("selected",t===n)),["keyTable","padGuide","about"].forEach((e,t)=>Te(e).hidden=t!==n),document.querySelector(".tab-body").scrollTop=0}function Bp(n,e,t,i){Lp();let r=Te("gimbal").querySelector(".ticks");for(let d=30;d>=-90;d-=5){let m=document.createElement("i");m.style.top=(30-d)/120*100+"%",d%30||(m.className="big",m.innerHTML="<em>"+d+"\xB0</em>"),r.append(m)}let s=d=>{let m=Te("gimbal").getBoundingClientRect();n.cancel(),n.pitch=Ae(30-(d.clientY-m.top)/m.height*120,-89.95,30)*Gt,n.pitchVel=0};Te("gimbal").onpointerdown=d=>{Te("gimbal").setPointerCapture(d.pointerId),s(d)},Te("gimbal").onpointermove=d=>{Te("gimbal").hasPointerCapture(d.pointerId)&&s(d)},Te("keyTable").innerHTML=Ep.map(([d,m])=>'<div class="control-item"><kbd>'+d+"</kbd><span>"+m+"</span></div>").join("");let a=-11111,o="",c=-2,l=-555,f=-10;function h(){Te("sunIcon").innerHTML=Ur(["sun","sunset","moon"][t.time],19),nn("sunText",sr[t.time].label),Te("speaker").innerHTML=Ur(i.active?"volume":"mute"),Te("fullIcon").innerHTML=Ur(document.fullscreenElement?"exitfull":"full",24),Te("viewIcon").innerHTML=Ur(n.view?"camera":"drone"),Te("viewButton").classList.toggle("active",n.view===1),Te("viewButton").title=n.view?"\u5207\u6362\u76F8\u673A\u89C6\u89D2 (V)":"\u5207\u6362\u8DDF\u968F\u89C6\u89D2 (V)",Te("grid").style.display=t.grid?"block":"none",Te("aim").hidden=!t.reticle||n.view===1,Te("hud").classList.toggle("joysticks",t.touch),Te("fps").hidden=!t.telemetry,Te("padIcon").hidden=!e.pad||!t.gamepad,nn("padText",e.pad?t.gamepad?"\u624B\u67C4\u5DF2\u8FDE\u63A5 \xB7 \u7F8E\u56FD\u624B":"\u624B\u67C4\u5DF2\u8FDE\u63A5\uFF0C\u63A7\u5236\u5DF2\u5173\u95ED":"\u8FDE\u63A5\u6807\u51C6\u53CC\u6447\u6746\u624B\u67C4\u540E\uFF0C\u6309\u4EFB\u610F\u624B\u67C4\u952E\u6FC0\u6D3B\u3002"),nn("modeName",n.profile.id),nn("modeText",n.profile.label+"\u6321"),a=-11111}function u(){if(e.hidden)return;let{d,site:m,i:g}=Dr(n),p=n.yaw*Ih;Math.abs(a-p)>.052&&(By(p),a=p);let v=d<594?g:-1;v!==c&&(nn("siteName",v===-1?"\u897F\u5B89 \xB7 \u81EA\u7531\u98DE\u884C":"\u897F\u5B89 \xB7 "+m.name),c=v),nn("elapsed",Ps(n.flightTime)),nn("speed",n.speed.toFixed(1)),nn("vertical",(Math.abs(n.vy)<.05?0:n.vy).toFixed(1)),nn("alt",n.y.toFixed(1)),nn("dist",ln(n,n.home).toFixed(1));let _=Math.round(n.pitch*Ih);l!==_&&(l=_,Te("gimbalValue").style.top=Ae((30-_)/1.2,0,100)+"%",nn("gimbalValue",(_>0?"+":"")+_+"\xB0"));let M=Math.round(n.zoom*10)/10;if(f!==M&&(nn("zoom",M+"\xD7"),f=M),n.status!==o){o=n.status,nn("status",n.status),Te("landIcon").innerHTML=Ur(n.landed?"altitude":"land",20),nn("landText",n.landed?"\u8D77\u98DE":n.auto?.type==="land"||n.auto?.type==="takeoff"?"\u53D6\u6D88":"\u964D\u843D"),Te("orbitButton").classList.toggle("active",n.auto?.type==="orbit");let E=n.auto?.type==="return";Te("homeButton").classList.toggle("active",E),nn("homeText",E?"\u53D6\u6D88\u8FD4\u822A":"\u8FD4\u822A")}let y=n.warning||(!n.landed&&n.prox<Math.max(6,n.speed*.86)?"\u524D\u65B9\u969C\u788D\u3000"+n.prox.toFixed(1)+" m":"");Te("warning").hidden=!y,y&&(Te("warning").lastElementChild.textContent=y);let w=Te("auto");if(w.hidden=!n.auto,n.auto){let E=n.autoName;n.auto.type==="orbit"?E="\u73AF\u7ED5 "+n.auto.site.name:n.auto.type==="tour"?E+=" \xB7 \u4F59 "+Fr(n.auto.remaining):n.auto.stage===0?E+=" \xB7 \u722C\u5347\u81F3 "+Math.round(n.auto.height)+" m":n.auto.target&&(E+=" \xB7 "+Fr(ln(n,n.auto.target))),nn("auto",E+"\u3000\u6309 X \u53D6\u6D88")}let S=Te("target");if(S.hidden=!n.mark,n.mark){let E=Rr(n.yaw,Math.atan2(n.mark.x-n.x,n.z-n.mark.z));S.style.left=Ae(50+Math.sin(E)*45,13,87)+"%",S.style.top=Ae(33-Math.cos(E)*10,20,63)+"%",S.lastElementChild.textContent=(Math.abs(E)>le/2?"\u540E\u65B9 ":"")+Fr(ln(n,n.mark))}}return{refresh:h,update:u}}var hu=(n,e,t)=>{if(!e.has(n))throw TypeError("Cannot "+t)},B=(n,e,t)=>(hu(n,e,"read from private field"),t?t.call(n):e.get(n)),$e=(n,e,t)=>{if(e.has(n))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(n):e.set(n,t)},jt=(n,e,t,i)=>(hu(n,e,"write to private field"),i?i.call(n,t):e.set(n,t),t),ky=(n,e,t,i)=>({set _(r){jt(n,e,r,t)},get _(){return B(n,e,i)}}),nt=(n,e,t)=>(hu(n,e,"access private method"),t),ot=new Uint8Array(8),xi=new DataView(ot.buffer),Xt=n=>[(n%256+256)%256],ut=n=>(xi.setUint16(0,n,!1),[ot[0],ot[1]]),Vy=n=>(xi.setInt16(0,n,!1),[ot[0],ot[1]]),Vp=n=>(xi.setUint32(0,n,!1),[ot[1],ot[2],ot[3]]),_e=n=>(xi.setUint32(0,n,!1),[ot[0],ot[1],ot[2],ot[3]]),Hy=n=>(xi.setInt32(0,n,!1),[ot[0],ot[1],ot[2],ot[3]]),Vr=n=>(xi.setUint32(0,Math.floor(n/2**32),!1),xi.setUint32(4,n,!1),[ot[0],ot[1],ot[2],ot[3],ot[4],ot[5],ot[6],ot[7]]),uu=n=>(xi.setInt16(0,2**8*n,!1),[ot[0],ot[1]]),gi=n=>(xi.setInt32(0,2**16*n,!1),[ot[0],ot[1],ot[2],ot[3]]),eu=n=>(xi.setInt32(0,2**30*n,!1),[ot[0],ot[1],ot[2],ot[3]]),Wn=(n,e=!1)=>{let t=Array(n.length).fill(null).map((i,r)=>n.charCodeAt(r));return e&&t.push(0),t},ic=n=>n&&n[n.length-1],fu=n=>{let e;for(let t of n)(!e||t.presentationTimestamp>e.presentationTimestamp)&&(e=t);return e},vi=(n,e,t=!0)=>{let i=n*e;return t?Math.round(i):i},Hp=n=>{let e=n*(Math.PI/180),t=Math.cos(e),i=Math.sin(e);return[t,i,0,-i,t,0,0,0,1]},Gp=Hp(0),Wp=n=>[gi(n[0]),gi(n[1]),eu(n[2]),gi(n[3]),gi(n[4]),eu(n[5]),gi(n[6]),gi(n[7]),eu(n[8])],Ia=n=>!n||typeof n!="object"?n:Array.isArray(n)?n.map(Ia):Object.fromEntries(Object.entries(n).map(([e,t])=>[e,Ia(t)])),Us=n=>n>=0&&n<2**32,Ot=(n,e,t)=>({type:n,contents:e&&new Uint8Array(e.flat(10)),children:t}),Et=(n,e,t,i,r)=>Ot(n,[Xt(e),Vp(t),i??[]],r),Gy=n=>{let e=512;return n.fragmented?Ot("ftyp",[Wn("iso5"),_e(e),Wn("iso5"),Wn("iso6"),Wn("mp41")]):Ot("ftyp",[Wn("isom"),_e(e),Wn("isom"),n.holdsAvc?Wn("avc1"):[],Wn("mp41")])},tu=n=>({type:"mdat",largeSize:n}),Wy=n=>({type:"free",size:n}),Kl=(n,e,t=!1)=>Ot("moov",null,[Xy(e,n),...n.map(i=>qy(i,e)),t?S_(n):null]),Xy=(n,e)=>{let t=vi(Math.max(0,...e.filter(a=>a.samples.length>0).map(a=>{let o=fu(a.samples);return o.presentationTimestamp+o.duration})),ru),i=Math.max(...e.map(a=>a.id))+1,r=!Us(n)||!Us(t),s=r?Vr:_e;return Et("mvhd",+r,0,[s(n),s(n),_e(ru),s(t),gi(1),uu(1),Array(10).fill(0),Wp(Gp),Array(24).fill(0),_e(i)])},qy=(n,e)=>Ot("trak",null,[Yy(n,e),Zy(n,e)]),Yy=(n,e)=>{let t=fu(n.samples),i=vi(t?t.presentationTimestamp+t.duration:0,ru),r=!Us(e)||!Us(i),s=r?Vr:_e,a;return n.info.type==="video"?a=typeof n.info.rotation=="number"?Hp(n.info.rotation):n.info.rotation:a=Gp,Et("tkhd",+r,3,[s(e),s(e),_e(n.id),_e(0),s(i),Array(8).fill(0),ut(0),ut(0),uu(n.info.type==="audio"?1:0),ut(0),Wp(a),gi(n.info.type==="video"?n.info.width:0),gi(n.info.type==="video"?n.info.height:0)])},Zy=(n,e)=>Ot("mdia",null,[Jy(n,e),$y(n.info.type==="video"?"vide":"soun"),jy(n)]),Jy=(n,e)=>{let t=fu(n.samples),i=vi(t?t.presentationTimestamp+t.duration:0,n.timescale),r=!Us(e)||!Us(i),s=r?Vr:_e;return Et("mdhd",+r,0,[s(e),s(e),_e(n.timescale),s(i),ut(21956),ut(0)])},$y=n=>Et("hdlr",0,0,[Wn("mhlr"),Wn(n),_e(0),_e(0),_e(0),Wn("mp4-muxer-hdlr",!0)]),jy=n=>Ot("minf",null,[n.info.type==="video"?Ky():Qy(),e_(),i_(n)]),Ky=()=>Et("vmhd",0,1,[ut(0),ut(0),ut(0),ut(0)]),Qy=()=>Et("smhd",0,0,[ut(0),ut(0)]),e_=()=>Ot("dinf",null,[t_()]),t_=()=>Et("dref",0,0,[_e(1)],[n_()]),n_=()=>Et("url ",0,1),i_=n=>{let e=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(t=>t.sampleCompositionTimeOffset!==0);return Ot("stbl",null,[r_(n),v_(n),x_(n),y_(n),__(n),M_(n),e?b_(n):null])},r_=n=>Et("stsd",0,0,[_e(1)],[n.info.type==="video"?s_(L_[n.info.codec],n):p_(F_[n.info.codec],n)]),s_=(n,e)=>Ot(n,[Array(6).fill(0),ut(1),ut(0),ut(0),Array(12).fill(0),ut(e.info.width),ut(e.info.height),_e(4718592),_e(4718592),_e(0),ut(1),Array(32).fill(0),ut(24),Vy(65535)],[U_[e.info.codec](e),e.info.decoderConfig.colorSpace?c_(e):null]),a_={bt709:1,bt470bg:5,smpte170m:6},o_={bt709:1,smpte170m:6,"iec61966-2-1":13},l_={rgb:0,bt709:1,bt470bg:5,smpte170m:6},c_=n=>Ot("colr",[Wn("nclx"),ut(a_[n.info.decoderConfig.colorSpace.primaries]),ut(o_[n.info.decoderConfig.colorSpace.transfer]),ut(l_[n.info.decoderConfig.colorSpace.matrix]),Xt((n.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),h_=n=>n.info.decoderConfig&&Ot("avcC",[...new Uint8Array(n.info.decoderConfig.description)]),u_=n=>n.info.decoderConfig&&Ot("hvcC",[...new Uint8Array(n.info.decoderConfig.description)]),f_=n=>{if(!n.info.decoderConfig)return null;let e=n.info.decoderConfig;if(!e.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let t=e.codec.split("."),i=Number(t[1]),r=Number(t[2]),o=(Number(t[3])<<4)+(0<<1)+Number(e.colorSpace.fullRange);return Et("vpcC",1,0,[Xt(i),Xt(r),Xt(o),Xt(2),Xt(2),Xt(2),ut(0)])},d_=()=>{let t=(1<<7)+1;return Ot("av1C",[t,0,0,0])},p_=(n,e)=>Ot(n,[Array(6).fill(0),ut(1),ut(0),ut(0),_e(0),ut(e.info.numberOfChannels),ut(16),ut(0),ut(0),gi(e.info.sampleRate)],[N_[e.info.codec](e)]),m_=n=>{let e=new Uint8Array(n.info.decoderConfig.description);return Et("esds",0,0,[_e(58753152),Xt(32+e.byteLength),ut(1),Xt(0),_e(75530368),Xt(18+e.byteLength),Xt(64),Xt(21),Vp(0),_e(130071),_e(130071),_e(92307584),Xt(e.byteLength),...e,_e(109084800),Xt(1),Xt(2)])},g_=n=>{let e=3840,t=0,i=n.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let r=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);e=r.getUint16(10,!0),t=r.getInt16(14,!0)}return Ot("dOps",[Xt(0),Xt(n.info.numberOfChannels),ut(e),_e(n.info.sampleRate),uu(t),Xt(0)])},v_=n=>Et("stts",0,0,[_e(n.timeToSampleTable.length),n.timeToSampleTable.map(e=>[_e(e.sampleCount),_e(e.sampleDelta)])]),x_=n=>{if(n.samples.every(t=>t.type==="key"))return null;let e=[...n.samples.entries()].filter(([,t])=>t.type==="key");return Et("stss",0,0,[_e(e.length),e.map(([t])=>_e(t+1))])},y_=n=>Et("stsc",0,0,[_e(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(e=>[_e(e.firstChunk),_e(e.samplesPerChunk),_e(1)])]),__=n=>Et("stsz",0,0,[_e(0),_e(n.samples.length),n.samples.map(e=>_e(e.size))]),M_=n=>n.finalizedChunks.length>0&&ic(n.finalizedChunks).offset>=2**32?Et("co64",0,0,[_e(n.finalizedChunks.length),n.finalizedChunks.map(e=>Vr(e.offset))]):Et("stco",0,0,[_e(n.finalizedChunks.length),n.finalizedChunks.map(e=>_e(e.offset))]),b_=n=>Et("ctts",0,0,[_e(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(e=>[_e(e.sampleCount),_e(e.sampleCompositionTimeOffset)])]),S_=n=>Ot("mvex",null,n.map(w_)),w_=n=>Et("trex",0,0,[_e(n.id),_e(1),_e(0),_e(0),_e(0)]),kp=(n,e)=>Ot("moof",null,[T_(n),...e.map(E_)]),T_=n=>Et("mfhd",0,0,[_e(n)]),Xp=n=>{let e=0,t=0,i=0,r=0,s=n.type==="delta";return t|=+s,s?e|=1:e|=2,e<<24|t<<16|i<<8|r},E_=n=>Ot("traf",null,[A_(n),C_(n),R_(n)]),A_=n=>{let e=0;e|=8,e|=16,e|=32,e|=131072;let t=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:t.timescaleUnitsToNextSample,size:t.size,flags:Xp(t)};return Et("tfhd",0,e,[_e(n.id),_e(i.duration),_e(i.size),_e(i.flags)])},C_=n=>Et("tfdt",1,0,[Vr(vi(n.currentChunk.startTimestamp,n.timescale))]),R_=n=>{let e=n.currentChunk.samples.map(g=>g.timescaleUnitsToNextSample),t=n.currentChunk.samples.map(g=>g.size),i=n.currentChunk.samples.map(Xp),r=n.currentChunk.samples.map(g=>vi(g.presentationTimestamp-g.decodeTimestamp,n.timescale)),s=new Set(e),a=new Set(t),o=new Set(i),c=new Set(r),l=o.size===2&&i[0]!==i[1],f=s.size>1,h=a.size>1,u=!l&&o.size>1,d=c.size>1||[...c].some(g=>g!==0),m=0;return m|=1,m|=4*+l,m|=256*+f,m|=512*+h,m|=1024*+u,m|=2048*+d,Et("trun",1,m,[_e(n.currentChunk.samples.length),_e(n.currentChunk.offset-n.currentChunk.moofOffset||0),l?_e(i[0]):[],n.currentChunk.samples.map((g,p)=>[f?_e(e[p]):[],h?_e(t[p]):[],u?_e(i[p]):[],d?Hy(r[p]):[]])])},P_=n=>Ot("mfra",null,[...n.map(I_),D_()]),I_=(n,e)=>Et("tfra",1,0,[_e(n.id),_e(63),_e(n.finalizedChunks.length),n.finalizedChunks.map(i=>[Vr(vi(i.startTimestamp,n.timescale)),Vr(i.moofOffset),_e(e+1),_e(1),_e(1)])]),D_=()=>Et("mfro",0,0,[_e(0)]),L_={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},U_={avc:h_,hevc:u_,vp9:f_,av1:d_},F_={aac:"mp4a",opus:"Opus"},N_={aac:m_,opus:g_};var cc=class{},du=class extends cc{constructor(){super(...arguments),this.buffer=null}},qp=class extends cc{constructor(n){if(super(),this.options=n,typeof n!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(n.onData){if(typeof n.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(n.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(n.chunked!==void 0&&typeof n.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(n.chunkSize!==void 0&&(!Number.isInteger(n.chunkSize)||n.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},z_=class extends cc{constructor(n,e){if(super(),this.stream=n,this.options=e,!(n instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(e!==void 0&&typeof e!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(e&&e.chunkSize!==void 0&&(!Number.isInteger(e.chunkSize)||e.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},Nr,Is,Yp=class{constructor(){this.pos=0,$e(this,Nr,new Uint8Array(8)),$e(this,Is,new DataView(B(this,Nr).buffer)),this.offsets=new WeakMap}seek(n){this.pos=n}writeU32(n){B(this,Is).setUint32(0,n,!1),this.write(B(this,Nr).subarray(0,4))}writeU64(n){B(this,Is).setUint32(0,Math.floor(n/2**32),!1),B(this,Is).setUint32(4,n,!1),this.write(B(this,Nr).subarray(0,8))}writeAscii(n){for(let e=0;e<n.length;e++)B(this,Is).setUint8(e%8,n.charCodeAt(e)),e%8===7&&this.write(B(this,Nr));n.length%8!==0&&this.write(B(this,Nr).subarray(0,n.length%8))}writeBox(n){if(this.offsets.set(n,this.pos),n.contents&&!n.children)this.writeBoxHeader(n,n.size??n.contents.byteLength+8),this.write(n.contents);else{let e=this.pos;if(this.writeBoxHeader(n,0),n.contents&&this.write(n.contents),n.children)for(let r of n.children)r&&this.writeBox(r);let t=this.pos,i=n.size??t-e;this.seek(e),this.writeBoxHeader(n,i),this.seek(t)}}writeBoxHeader(n,e){this.writeU32(n.largeSize?1:e),this.writeAscii(n.type),n.largeSize&&this.writeU64(e)}measureBoxHeader(n){return 8+(n.largeSize?8:0)}patchBox(n){let e=this.pos;this.seek(this.offsets.get(n)),this.writeBox(n),this.seek(e)}measureBox(n){if(n.contents&&!n.children)return this.measureBoxHeader(n)+n.contents.byteLength;{let e=this.measureBoxHeader(n);if(n.contents&&(e+=n.contents.byteLength),n.children)for(let t of n.children)t&&(e+=this.measureBox(t));return e}}};Nr=new WeakMap;Is=new WeakMap;var Ql,kr,Na,Ra,ec,nu,O_=class extends Yp{constructor(n){super(),$e(this,ec),$e(this,Ql,void 0),$e(this,kr,new ArrayBuffer(2**16)),$e(this,Na,new Uint8Array(B(this,kr))),$e(this,Ra,0),jt(this,Ql,n)}write(n){nt(this,ec,nu).call(this,this.pos+n.byteLength),B(this,Na).set(n,this.pos),this.pos+=n.byteLength,jt(this,Ra,Math.max(B(this,Ra),this.pos))}finalize(){nt(this,ec,nu).call(this,this.pos),B(this,Ql).buffer=B(this,kr).slice(0,Math.max(B(this,Ra),this.pos))}};Ql=new WeakMap;kr=new WeakMap;Na=new WeakMap;Ra=new WeakMap;ec=new WeakSet;nu=function(n){let e=B(this,kr).byteLength;for(;e<n;)e*=2;if(e===B(this,kr).byteLength)return;let t=new ArrayBuffer(e),i=new Uint8Array(t);i.set(B(this,Na),0),jt(this,kr,t),jt(this,Na,i)};var B_=2**24,k_=2,Da,zr,Pa,Xi,Un,rc,iu,pu,Zp,mu,Jp,La,sc,gu=class extends Yp{constructor(n){super(),$e(this,rc),$e(this,pu),$e(this,mu),$e(this,La),$e(this,Da,void 0),$e(this,zr,[]),$e(this,Pa,void 0),$e(this,Xi,void 0),$e(this,Un,[]),jt(this,Da,n),jt(this,Pa,n.options?.chunked??!1),jt(this,Xi,n.options?.chunkSize??B_)}write(n){B(this,zr).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){if(B(this,zr).length===0)return;let n=[],e=[...B(this,zr)].sort((t,i)=>t.start-i.start);n.push({start:e[0].start,size:e[0].data.byteLength});for(let t=1;t<e.length;t++){let i=n[n.length-1],r=e[t];r.start<=i.start+i.size?i.size=Math.max(i.size,r.start+r.data.byteLength-i.start):n.push({start:r.start,size:r.data.byteLength})}for(let t of n){t.data=new Uint8Array(t.size);for(let i of B(this,zr))t.start<=i.start&&i.start<t.start+t.size&&t.data.set(i.data,i.start-t.start);B(this,Pa)?(nt(this,rc,iu).call(this,t.data,t.start),nt(this,La,sc).call(this)):B(this,Da).options.onData?.(t.data,t.start)}B(this,zr).length=0}finalize(){B(this,Pa)&&nt(this,La,sc).call(this,!0)}};Da=new WeakMap;zr=new WeakMap;Pa=new WeakMap;Xi=new WeakMap;Un=new WeakMap;rc=new WeakSet;iu=function(n,e){let t=B(this,Un).findIndex(o=>o.start<=e&&e<o.start+B(this,Xi));t===-1&&(t=nt(this,mu,Jp).call(this,e));let i=B(this,Un)[t],r=e-i.start,s=n.subarray(0,Math.min(B(this,Xi)-r,n.byteLength));i.data.set(s,r);let a={start:r,end:r+s.byteLength};if(nt(this,pu,Zp).call(this,i,a),i.written[0].start===0&&i.written[0].end===B(this,Xi)&&(i.shouldFlush=!0),B(this,Un).length>k_){for(let o=0;o<B(this,Un).length-1;o++)B(this,Un)[o].shouldFlush=!0;nt(this,La,sc).call(this)}s.byteLength<n.byteLength&&nt(this,rc,iu).call(this,n.subarray(s.byteLength),e+s.byteLength)};pu=new WeakSet;Zp=function(n,e){let t=0,i=n.written.length-1,r=-1;for(;t<=i;){let s=Math.floor(t+(i-t+1)/2);n.written[s].start<=e.start?(t=s+1,r=s):i=s-1}for(n.written.splice(r+1,0,e),(r===-1||n.written[r].end<e.start)&&r++;r<n.written.length-1&&n.written[r].end>=n.written[r+1].start;)n.written[r].end=Math.max(n.written[r].end,n.written[r+1].end),n.written.splice(r+1,1)};mu=new WeakSet;Jp=function(n){let t={start:Math.floor(n/B(this,Xi))*B(this,Xi),data:new Uint8Array(B(this,Xi)),written:[],shouldFlush:!1};return B(this,Un).push(t),B(this,Un).sort((i,r)=>i.start-r.start),B(this,Un).indexOf(t)};La=new WeakSet;sc=function(n=!1){for(let e=0;e<B(this,Un).length;e++){let t=B(this,Un)[e];if(!(!t.shouldFlush&&!n)){for(let i of t.written)B(this,Da).options.onData?.(t.data.subarray(i.start,i.end),t.start+i.start);B(this,Un).splice(e--,1)}}};var V_=class extends gu{constructor(n){super(new qp({onData:(e,t)=>n.stream.write({type:"write",data:e,position:t}),chunked:!0,chunkSize:n.options?.chunkSize}))}},ru=1e3,H_=["avc","hevc","vp9","av1"],G_=["aac","opus"],W_=2082844800,X_=["strict","offset","cross-track-offset"],Ue,ke,ac,Ln,rn,$t,Ds,Ls,vu,Or,Br,Ua,su,$p,au,jp,xu,Kp,ou,Qp,yu,em,tc,lu,mi,Wi,_u,tm,Fa,oc,lc,Mu,Fs,za,nc,cu,nm=class{constructor(n){if($e(this,su),$e(this,au),$e(this,xu),$e(this,ou),$e(this,yu),$e(this,tc),$e(this,mi),$e(this,_u),$e(this,Fa),$e(this,lc),$e(this,Fs),$e(this,nc),$e(this,Ue,void 0),$e(this,ke,void 0),$e(this,ac,void 0),$e(this,Ln,void 0),$e(this,rn,null),$e(this,$t,null),$e(this,Ds,Math.floor(Date.now()/1e3)+W_),$e(this,Ls,[]),$e(this,vu,1),$e(this,Or,[]),$e(this,Br,[]),$e(this,Ua,!1),nt(this,su,$p).call(this,n),n.video=Ia(n.video),n.audio=Ia(n.audio),n.fastStart=Ia(n.fastStart),this.target=n.target,jt(this,Ue,{firstTimestampBehavior:"strict",...n}),n.target instanceof du)jt(this,ke,new O_(n.target));else if(n.target instanceof qp)jt(this,ke,new gu(n.target));else if(n.target instanceof z_)jt(this,ke,new V_(n.target));else throw new Error(`Invalid target: ${n.target}`);nt(this,ou,Qp).call(this),nt(this,au,jp).call(this)}addVideoChunk(n,e,t,i){if(!(n instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(e&&typeof e!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let r=new Uint8Array(n.byteLength);n.copyTo(r),this.addVideoChunkRaw(r,n.type,t??n.timestamp,n.duration,e,i)}addVideoChunkRaw(n,e,t,i,r,s){if(!(n instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(r&&typeof r!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(s!==void 0&&!Number.isFinite(s))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(nt(this,nc,cu).call(this),!B(this,Ue).video)throw new Error("No video track declared.");if(typeof B(this,Ue).fastStart=="object"&&B(this,rn).samples.length===B(this,Ue).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${B(this,Ue).fastStart.expectedVideoChunks}).`);let a=nt(this,tc,lu).call(this,B(this,rn),n,e,t,i,r,s);if(B(this,Ue).fastStart==="fragmented"&&B(this,$t)){for(;B(this,Br).length>0&&B(this,Br)[0].decodeTimestamp<=a.decodeTimestamp;){let o=B(this,Br).shift();nt(this,mi,Wi).call(this,B(this,$t),o)}a.decodeTimestamp<=B(this,$t).lastDecodeTimestamp?nt(this,mi,Wi).call(this,B(this,rn),a):B(this,Or).push(a)}else nt(this,mi,Wi).call(this,B(this,rn),a)}addAudioChunk(n,e,t){if(!(n instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(e&&typeof e!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(t!==void 0&&(!Number.isFinite(t)||t<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addAudioChunkRaw(i,n.type,t??n.timestamp,n.duration,e)}addAudioChunkRaw(n,e,t,i,r){if(!(n instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(e!=="key"&&e!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(t)||t<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(r&&typeof r!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(nt(this,nc,cu).call(this),!B(this,Ue).audio)throw new Error("No audio track declared.");if(typeof B(this,Ue).fastStart=="object"&&B(this,$t).samples.length===B(this,Ue).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${B(this,Ue).fastStart.expectedAudioChunks}).`);let s=nt(this,tc,lu).call(this,B(this,$t),n,e,t,i,r);if(B(this,Ue).fastStart==="fragmented"&&B(this,rn)){for(;B(this,Or).length>0&&B(this,Or)[0].decodeTimestamp<=s.decodeTimestamp;){let a=B(this,Or).shift();nt(this,mi,Wi).call(this,B(this,rn),a)}s.decodeTimestamp<=B(this,rn).lastDecodeTimestamp?nt(this,mi,Wi).call(this,B(this,$t),s):B(this,Br).push(s)}else nt(this,mi,Wi).call(this,B(this,$t),s)}finalize(){if(B(this,Ua))throw new Error("Cannot finalize a muxer more than once.");if(B(this,Ue).fastStart==="fragmented"){for(let e of B(this,Or))nt(this,mi,Wi).call(this,B(this,rn),e);for(let e of B(this,Br))nt(this,mi,Wi).call(this,B(this,$t),e);nt(this,lc,Mu).call(this,!1)}else B(this,rn)&&nt(this,Fa,oc).call(this,B(this,rn)),B(this,$t)&&nt(this,Fa,oc).call(this,B(this,$t));let n=[B(this,rn),B(this,$t)].filter(Boolean);if(B(this,Ue).fastStart==="in-memory"){let e;for(let i=0;i<2;i++){let r=Kl(n,B(this,Ds)),s=B(this,ke).measureBox(r);e=B(this,ke).measureBox(B(this,Ln));let a=B(this,ke).pos+s+e;for(let o of B(this,Ls)){o.offset=a;for(let{data:c}of o.samples)a+=c.byteLength,e+=c.byteLength}if(a<2**32)break;e>=2**32&&(B(this,Ln).largeSize=!0)}let t=Kl(n,B(this,Ds));B(this,ke).writeBox(t),B(this,Ln).size=e,B(this,ke).writeBox(B(this,Ln));for(let i of B(this,Ls))for(let r of i.samples)B(this,ke).write(r.data),r.data=null}else if(B(this,Ue).fastStart==="fragmented"){let e=B(this,ke).pos,t=P_(n);B(this,ke).writeBox(t);let i=B(this,ke).pos-e;B(this,ke).seek(B(this,ke).pos-4),B(this,ke).writeU32(i)}else{let e=B(this,ke).offsets.get(B(this,Ln)),t=B(this,ke).pos-e;B(this,Ln).size=t,B(this,Ln).largeSize=t>=2**32,B(this,ke).patchBox(B(this,Ln));let i=Kl(n,B(this,Ds));if(typeof B(this,Ue).fastStart=="object"){B(this,ke).seek(B(this,ac)),B(this,ke).writeBox(i);let r=e-B(this,ke).pos;B(this,ke).writeBox(Wy(r))}else B(this,ke).writeBox(i)}nt(this,Fs,za).call(this),B(this,ke).finalize(),jt(this,Ua,!0)}};Ue=new WeakMap;ke=new WeakMap;ac=new WeakMap;Ln=new WeakMap;rn=new WeakMap;$t=new WeakMap;Ds=new WeakMap;Ls=new WeakMap;vu=new WeakMap;Or=new WeakMap;Br=new WeakMap;Ua=new WeakMap;su=new WeakSet;$p=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof cc))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(!H_.includes(n.video.codec))throw new TypeError(`Unsupported video codec: ${n.video.codec}`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);let e=n.video.rotation;if(typeof e=="number"&&![0,90,180,270].includes(e))throw new TypeError(`Invalid video rotation: ${e}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(e)&&(e.length!==9||e.some(t=>typeof t!="number")))throw new TypeError(`Invalid video transformation matrix: ${e.join()}`);if(n.video.frameRate!==void 0&&(!Number.isInteger(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive integer.`)}if(n.audio){if(!G_.includes(n.audio.codec))throw new TypeError(`Unsupported audio codec: ${n.audio.codec}`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`)}if(n.firstTimestampBehavior&&!X_.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(typeof n.fastStart=="object"){if(n.video){if(n.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(n.fastStart.expectedVideoChunks)||n.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(n.audio){if(n.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(n.fastStart.expectedAudioChunks)||n.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(n.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(n.minFragmentDuration!==void 0&&(!Number.isFinite(n.minFragmentDuration)||n.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};au=new WeakSet;jp=function(){if(B(this,ke).writeBox(Gy({holdsAvc:B(this,Ue).video?.codec==="avc",fragmented:B(this,Ue).fastStart==="fragmented"})),jt(this,ac,B(this,ke).pos),B(this,Ue).fastStart==="in-memory")jt(this,Ln,tu(!1));else if(B(this,Ue).fastStart!=="fragmented"){if(typeof B(this,Ue).fastStart=="object"){let n=nt(this,xu,Kp).call(this);B(this,ke).seek(B(this,ke).pos+n)}jt(this,Ln,tu(!0)),B(this,ke).writeBox(B(this,Ln))}nt(this,Fs,za).call(this)};xu=new WeakSet;Kp=function(){if(typeof B(this,Ue).fastStart!="object")return;let n=0,e=[B(this,Ue).fastStart.expectedVideoChunks,B(this,Ue).fastStart.expectedAudioChunks];for(let t of e)t&&(n+=8*Math.ceil(2/3*t),n+=4*t,n+=12*Math.ceil(2/3*t),n+=4*t,n+=8*t);return n+=4096,n};ou=new WeakSet;Qp=function(){if(B(this,Ue).video&&jt(this,rn,{id:1,info:{type:"video",codec:B(this,Ue).video.codec,width:B(this,Ue).video.width,height:B(this,Ue).video.height,rotation:B(this,Ue).video.rotation??0,decoderConfig:null},timescale:B(this,Ue).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),B(this,Ue).audio&&(jt(this,$t,{id:B(this,Ue).video?2:1,info:{type:"audio",codec:B(this,Ue).audio.codec,numberOfChannels:B(this,Ue).audio.numberOfChannels,sampleRate:B(this,Ue).audio.sampleRate,decoderConfig:null},timescale:B(this,Ue).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),B(this,Ue).audio.codec==="aac")){let n=nt(this,yu,em).call(this,2,B(this,Ue).audio.sampleRate,B(this,Ue).audio.numberOfChannels);B(this,$t).info.decoderConfig={codec:B(this,Ue).audio.codec,description:n,numberOfChannels:B(this,Ue).audio.numberOfChannels,sampleRate:B(this,Ue).audio.sampleRate}}};yu=new WeakSet;em=function(n,e,t){let r=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(e),s=t,a="";a+=n.toString(2).padStart(5,"0"),a+=r.toString(2).padStart(4,"0"),r===15&&(a+=e.toString(2).padStart(24,"0")),a+=s.toString(2).padStart(4,"0");let o=Math.ceil(a.length/8)*8;a=a.padEnd(o,"0");let c=new Uint8Array(a.length/8);for(let l=0;l<a.length;l+=8)c[l/8]=parseInt(a.slice(l,l+8),2);return c};tc=new WeakSet;lu=function(n,e,t,i,r,s,a){let o=i/1e6,c=(i-(a??0))/1e6,l=r/1e6,f=nt(this,_u,tm).call(this,o,c,n);return o=f.presentationTimestamp,c=f.decodeTimestamp,s?.decoderConfig&&(n.info.decoderConfig===null?n.info.decoderConfig=s.decoderConfig:Object.assign(n.info.decoderConfig,s.decoderConfig)),{presentationTimestamp:o,decodeTimestamp:c,duration:l,data:e,size:e.byteLength,type:t,timescaleUnitsToNextSample:vi(l,n.timescale)}};mi=new WeakSet;Wi=function(n,e){B(this,Ue).fastStart!=="fragmented"&&n.samples.push(e);let t=vi(e.presentationTimestamp-e.decodeTimestamp,n.timescale);if(n.lastTimescaleUnits!==null){let r=vi(e.decodeTimestamp,n.timescale,!1),s=Math.round(r-n.lastTimescaleUnits);if(n.lastTimescaleUnits+=s,n.lastSample.timescaleUnitsToNextSample=s,B(this,Ue).fastStart!=="fragmented"){let a=ic(n.timeToSampleTable);a.sampleCount===1?(a.sampleDelta=s,a.sampleCount++):a.sampleDelta===s?a.sampleCount++:(a.sampleCount--,n.timeToSampleTable.push({sampleCount:2,sampleDelta:s}));let o=ic(n.compositionTimeOffsetTable);o.sampleCompositionTimeOffset===t?o.sampleCount++:n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t})}}else n.lastTimescaleUnits=0,B(this,Ue).fastStart!=="fragmented"&&(n.timeToSampleTable.push({sampleCount:1,sampleDelta:vi(e.duration,n.timescale)}),n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:t}));n.lastSample=e;let i=!1;if(!n.currentChunk)i=!0;else{let r=e.presentationTimestamp-n.currentChunk.startTimestamp;if(B(this,Ue).fastStart==="fragmented"){let s=B(this,rn)??B(this,$t),a=B(this,Ue).minFragmentDuration??1;n===s&&e.type==="key"&&r>=a&&(i=!0,nt(this,lc,Mu).call(this))}else i=r>=.5}i&&(n.currentChunk&&nt(this,Fa,oc).call(this,n),n.currentChunk={startTimestamp:e.presentationTimestamp,samples:[]}),n.currentChunk.samples.push(e)};_u=new WeakSet;tm=function(n,e,t){let i=B(this,Ue).firstTimestampBehavior==="strict",r=t.lastDecodeTimestamp===-1;if(i&&r&&e!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${e}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(B(this,Ue).firstTimestampBehavior==="offset"||B(this,Ue).firstTimestampBehavior==="cross-track-offset"){t.firstDecodeTimestamp===void 0&&(t.firstDecodeTimestamp=e);let a;B(this,Ue).firstTimestampBehavior==="offset"?a=t.firstDecodeTimestamp:a=Math.min(B(this,rn)?.firstDecodeTimestamp??1/0,B(this,$t)?.firstDecodeTimestamp??1/0),e-=a,n-=a}if(e<t.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${t.lastDecodeTimestamp*1e6} to ${e*1e6}).`);return t.lastDecodeTimestamp=e,{presentationTimestamp:n,decodeTimestamp:e}};Fa=new WeakSet;oc=function(n){if(B(this,Ue).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(n.currentChunk){if(n.finalizedChunks.push(n.currentChunk),B(this,Ls).push(n.currentChunk),(n.compactlyCodedChunkTable.length===0||ic(n.compactlyCodedChunkTable).samplesPerChunk!==n.currentChunk.samples.length)&&n.compactlyCodedChunkTable.push({firstChunk:n.finalizedChunks.length,samplesPerChunk:n.currentChunk.samples.length}),B(this,Ue).fastStart==="in-memory"){n.currentChunk.offset=0;return}n.currentChunk.offset=B(this,ke).pos;for(let e of n.currentChunk.samples)B(this,ke).write(e.data),e.data=null;nt(this,Fs,za).call(this)}};lc=new WeakSet;Mu=function(n=!0){if(B(this,Ue).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let e=[B(this,rn),B(this,$t)].filter(o=>o&&o.currentChunk);if(e.length===0)return;let t=ky(this,vu)._++;if(t===1){let o=Kl(e,B(this,Ds),!0);B(this,ke).writeBox(o)}let i=B(this,ke).pos,r=kp(t,e);B(this,ke).writeBox(r);{let o=tu(!1),c=0;for(let f of e)for(let h of f.currentChunk.samples)c+=h.size;let l=B(this,ke).measureBox(o)+c;l>=2**32&&(o.largeSize=!0,l=B(this,ke).measureBox(o)+c),o.size=l,B(this,ke).writeBox(o)}for(let o of e){o.currentChunk.offset=B(this,ke).pos,o.currentChunk.moofOffset=i;for(let c of o.currentChunk.samples)B(this,ke).write(c.data),c.data=null}let s=B(this,ke).pos;B(this,ke).seek(B(this,ke).offsets.get(r));let a=kp(t,e);B(this,ke).writeBox(a),B(this,ke).seek(s);for(let o of e)o.finalizedChunks.push(o.currentChunk),B(this,Ls).push(o.currentChunk),o.currentChunk=null;n&&nt(this,Fs,za).call(this)};Fs=new WeakSet;za=function(){B(this,ke)instanceof gu&&B(this,ke).flush()};nc=new WeakSet;cu=function(){if(B(this,Ua))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};async function im(n,e,t){if(!window.VideoEncoder||!window.VideoFrame)return!1;let{width:i,height:r}=n.canvas,s={codec:"avc1.42002a",width:i,height:r,bitrate:135e5,framerate:30,latencyMode:"realtime",hardwareAcceleration:"prefer-software",avc:{format:"avc"}},a;try{if(!(await VideoEncoder.isConfigSupported(s)).supported&&(s.hardwareAcceleration="no-preference",!(await VideoEncoder.isConfigSupported(s)).supported))return!1;let o=new du,c=new nm({target:o,video:{codec:"avc",width:i,height:r},fastStart:"in-memory",firstTimestampBehavior:"offset"}),l=-1/0,f=-1/0,h={count:0},u=(d,m)=>{try{c.addVideoChunk(d,m),n.bytes+=d.byteLength,h.count++}catch(g){t(n,g)}};return a=new VideoEncoder({output:u,error:d=>t(n,d)}),a.configure(s),n.encode=()=>{let d=Math.round(n.length*1e3);if(d<=l||a.encodeQueueSize>=8)return;let m=d-f>=2e6;m&&(f=d),l=d;let g=new VideoFrame(n.canvas,{timestamp:d,duration:33333,alpha:"discard"});try{a.encode(g,{keyFrame:m})}finally{g.close()}},n.finish=async()=>{try{await a.flush(),h.count&&(c.finalize(),n.parts.push(new Blob([o.buffer],{type:"video/mp4"}))),e(n)}catch(d){t(n,d)}},n.release=()=>{a.state!=="closed"&&a.close()},!0}catch{return a&&a.state!=="closed"&&a.close(),!1}}function rm(n,e){let t=null,i=Te("recordButton"),r=Te("recordTime");function s(){i.classList.remove("recording"),i.setAttribute("aria-pressed","false"),i.title="\u5F00\u59CB\u5F55\u50CF (Y)",i.setAttribute("aria-label","\u5F00\u59CB\u5F55\u50CF"),r.hidden=!0}function a(d){d.stream?.getTracks().forEach(m=>m.stop()),d.release?.(),d===t&&(t=null,s()),d.canvas.width=d.canvas.height=2,d.parts=[]}function o(d){if(d!==t)return;let{parts:m,title:g,rec:p}=d;if(m.length){let v=p?.mimeType||m[0].type,_=document.createElement("a");_.download=g+(v.startsWith("video/mp4")?".mp4":".webm"),_.href=URL.createObjectURL(new Blob(m,{type:v})),_.click(),setTimeout(()=>URL.revokeObjectURL(_.href),45e3),Wt("\u822A\u62CD\u89C6\u9891\u5DF2\u751F\u6210 \xB7 "+Ps(d.length/1e3))}else Wt("\u6CA1\u6709\u5F55\u5230\u753B\u9762\uFF0C\u8BF7\u589E\u52A0\u5F55\u50CF\u65F6\u957F\u540E\u91CD\u8BD5");a(d)}function c(d){if(!t||t.busy)return;let m=t.rec;d&&m?.state==="recording"&&m.pause(),!d&&m?.state==="paused"&&m.resume(),t.paused=d,t.last=0}function l(d,m){d===t&&(a(d),Wt("\u65E0\u6CD5\u5B8C\u6210\u5F55\u50CF\uFF0C\u8BF7\u5207\u6362\u5230\u6D41\u7545\u753B\u8D28\u6216\u66F4\u6362\u6D4F\u89C8\u5668"))}function f(d){if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream)throw Error();let m=["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm","video/mp4"].find(p=>MediaRecorder.isTypeSupported(p));if(!m)throw Error();d.stream=d.canvas.captureStream(30);let g=d.rec=new MediaRecorder(d.stream,{mimeType:m,videoBitsPerSecond:115e5});g.ondataavailable=p=>{p.data?.size&&(d.parts.push(p.data),d.bytes+=p.data.size)},g.onerror=p=>l(d,p),g.onstop=()=>o(d),d.finish=()=>{g.state!=="inactive"&&g.stop()},g.start(1e3)}async function h(){if(t){if(t.busy)return;t.busy=!0,t.finish();return}try{let d=document.createElement("canvas"),m=Math.min(1,1920/Math.max(n.width,n.height),1080/Math.min(n.width,n.height));d.width=Math.max(2,2*Math.round(n.width*m/2)),d.height=Math.max(2,2*Math.round(n.height*m/2));let g=d.getContext("2d",{alpha:!1}),p="\u98DE\u8D8A\u957F\u5B89_"+e().replaceAll(" ","")+"_"+new Date().toLocaleString("sv-SE").replace(/[^0-9]/g,""),v=t={canvas:d,ctx:g,parts:[],next:0,last:0,length:0,bytes:0,title:p,busy:!0,paused:!1};await im(v,o,l)||f(v),v.busy=!1,r.textContent="00:00",r.hidden=!1,i.classList.add("recording"),i.title="\u7ED3\u675F\u5F55\u50CF\u5E76\u4FDD\u5B58 (Y)",i.setAttribute("aria-label","\u7ED3\u675F\u5F55\u50CF\u5E76\u4FDD\u5B58"),i.setAttribute("aria-pressed","true"),Wt("\u6B63\u5728\u5F55\u50CF\uFF0C\u6309 Y \u4FDD\u5B58\u65E0\u754C\u9762\u89C6\u9891",1900)}catch{t&&a(t),Wt("\u6D4F\u89C8\u5668\u65E0\u6CD5\u542F\u52A8\u5F55\u50CF\u3002\u8BF7\u5C1D\u8BD5\u4F7F\u7528\u6700\u65B0\u7248 Chrome \u6216 Edge\u3002")}}function u(d){let m=t;if(!m||m.busy||m.paused||d<m.next)return;if(m.bytes>344e6){h(),Wt("\u5355\u6BB5\u8FBE\u5230\u5BB9\u91CF\u4E0A\u9650\uFF0C\u6B63\u5728\u4FDD\u5B58");return}let{ctx:g,canvas:p}=m,v=p.width,_=p.height;m.last&&(m.length+=d-m.last),m.last=d,m.next=Math.max(d+2,m.next+1e3/30),m.next<d+3&&(m.next=d+1e3/30);let M=Math.max(v/n.width,_/n.height),y=n.width*M,w=n.height*M;try{g.drawImage(n,(v-y)/2,(_-w)/2,y,w),m.encode?.()}catch(E){l(m,E);return}let S=Ps(m.length/1e3);r.textContent!==S&&(r.textContent=S)}return window.addEventListener("beforeunload",d=>{t&&(d.preventDefault(),d.returnValue=!0)}),{toggle:h,pause:c,frame:u,get active(){return!!t}}}function sm(){let n,e,t=[],i,r,s,a,o=!1,c=.46,l=!1;function f(){n=new(window.AudioContext||window.webkitAudioContext);let u=n;e=u.createGain(),e.gain.value=0;let d=u.createDynamicsCompressor();d.threshold.value=-22,d.ratio.value=4,d.knee.value=12,e.connect(d),d.connect(u.destination),r=u.createGain(),r.gain.value=0,r.connect(e),a=u.createBiquadFilter(),a.type="lowpass",a.frequency.value=1110,a.Q.value=.3,a.connect(r);for(let M=0;M<4;M++){let y=u.createOscillator(),w=u.createGain(),S=u.createStereoPanner();w.gain.value=.038,S.pan.value=M%2?.42:-.42;let E=u.createPeriodicWave(new Float32Array(12),new Float32Array([0,.14,.81,.21,.38,.16,.11,.063,.078,.041,.02,.02]));y.setPeriodicWave(E),y.frequency.value=88+M*.39,y.connect(w),w.connect(S),S.connect(a),y.start(),t.push(y)}let m=u.createBuffer(1,u.sampleRate*4,u.sampleRate),g=m.getChannelData(0);for(let M=0;M<g.length;M++)g[M]=Math.random()*2-1;let p=u.createBufferSource();p.buffer=m,p.loop=!0,s=u.createBiquadFilter(),s.type="lowpass",s.frequency.value=440,i=u.createGain(),i.gain.value=.01,p.connect(s),s.connect(i),i.connect(e);let v=u.createBiquadFilter();v.type="bandpass",v.frequency.value=1060,v.Q.value=.65;let _=u.createGain();_.gain.value=.093,p.connect(v),v.connect(_),_.connect(r),p.start()}function h(){if(!o||!n)return;let u=n,d=u.currentTime,m=u.createBuffer(1,Math.round(u.sampleRate*.105),u.sampleRate),g=m.getChannelData(0);for(let v=0;v<g.length;v++)g[v]=(Math.random()*2-1)*Math.exp(-(v%g.length)*104/u.sampleRate)*.18;let p=u.createBufferSource();p.buffer=m,p.connect(e),p.start(d)}return{set(u){try{u&&!n&&f(),u&&n?.state!=="running"&&n.resume().catch(()=>{}),o=u,e&&e.gain.setTargetAtTime(o&&!l?c:0,n.currentTime,.075)}catch{o=!1}return o},setVolume(u){c=u,e&&o&&!l&&e.gain.setTargetAtTime(u,n.currentTime,.045)},get active(){return o},pause(u){l=u,e&&e.gain.setTargetAtTime(o&&!l?c:0,n.currentTime,.065)},update(u){if(!o||!n||l)return;let d=n.currentTime,m=u.speed/23,g=77+29*m+Ae(u.vy*3,-12,21);for(let p=0;p<4;p++){let v=(p%2?1:-1)*(u.bank*14+u.yawVel*2)+(p<2?1:-1)*u.tilt*12;t[p].frequency.setTargetAtTime(g+v+p*.476+Math.sin(u.time*(1+p))*.46,d,.091)}a.frequency.setTargetAtTime(819+m*638,d,.16),r.gain.setTargetAtTime(u.landed?.001:u.view?.94:.56,d,.31),i.gain.setTargetAtTime(.032+m*.32+u.wind*.015,d,.1),s.frequency.setTargetAtTime(312+m*512+Math.sin(d)*51,d,.27)},snap:h}}function bu(n){Te("loader").hidden=!1,Te("loader").classList.remove("ready"),Te("loadingText").textContent=n,Te("reload").hidden=!1}Te("reload").onclick=()=>location.reload();async function Ns(n,e){Te("loadingText").textContent=n,Te("bar").style.width=(52+e*.48).toFixed(1)+"%",await Pd()}async function q_(){let n=Te("view"),e=Op(),t=0,i=0,r=0,s=0,a=!0,o=0,c=0,l=0,f=!1,h=!1,u=0,d=0,m=!1,g={panel:"",hidden:!1,pad:!1,gamepad:e.gamepad,interact(){h||(h=!0,d=setTimeout(()=>Te("tips").classList.add("vanish"),2950))}};await Ns("\u51C6\u5907\u76F8\u673A\u4E0E\u5149\u7167",12);let p=await Nd(n,e.quality,e.time);n.addEventListener("webglcontextlost",Y=>{Y.preventDefault(),m=!0,bu("\u663E\u5361\u6682\u65F6\u4E2D\u65AD\u4E86\u753B\u9762\u3002\u5173\u95ED\u5360\u7528\u663E\u5361\u7684\u7A0B\u5E8F\u540E\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u3002")}),await Ns("\u8F7D\u5165\u897F\u5B89\u8857\u5DF7\u548C\u57CE\u5899",33);let v=Wd(Dd()),_=new ql(v),M=fp(p,v,_),y=up(p,v);await Ns("\u94FA\u8BBE\u9053\u8DEF\u4E0E\u690D\u88AB",55);let w=await rp(p,v),S=await Xd(p,v),E=bp(p,v),R=Sp(p,v),x=new Yl(_,Wt),b=sm(),C=rm(n,()=>Dr(x).site.name),F=Pp(p),D=Bp(x,g,e,b);await Ns("\u6821\u51C6\u4E91\u53F0\u4E0E\u98DE\u884C\u5730\u56FE",71);let z=Up(v,x,je,"../assets/shared/thumbnails.jpg"),V=Dp(n,x,je,g);function L(Y=!1){Y&&p.setQuality(e.quality),x.sensitivity=e.sensitivity,x.wind=e.wind,x.mode=e.mode,g.gamepad=e.gamepad,b.setVolume(e.vol),p.setTime(e.time,e.ev),D.refresh(),a=!0}let O=null;function U(Y,he){e[Y]=he,Y==="mode"&&(x.mode=he),Y==="sensitivity"&&(x.sensitivity=he),Y==="gamepad"&&(g.gamepad=he),Y==="wind"&&(x.wind=he),Y==="vol"&&b.setVolume(he),Y==="time"&&(O=null,p.setTime(he,e.ev)),Y==="ev"&&p.setEV(he),Y==="quality"&&(p.setQuality(he),a=!0),jh(O===null?e:{...e,time:O}),D.refresh()}L();function X(Y){g.hidden=Y,Te("hud").classList.toggle("concealed",Y),Te("reveal").hidden=!Y,Y?$():D.refresh()}function $(){Te("reveal").classList.add("recent"),clearTimeout(u),u=setTimeout(()=>Te("reveal").classList.remove("recent"),1400)}window.addEventListener("pointermove",Y=>{g.hidden&&Y.clientX>innerWidth-130&&Y.clientY<140&&$()});function N(Y=""){V.reset(),Y&&(X(!1),Te("toast").classList.remove("show")),g.panel=Y,Te("overlay").hidden=!Y;for(let he of document.querySelectorAll("#overlay>section"))he.hidden=he.id!==Y+"Panel";Te("hud").inert=!!Y,b.pause(!!Y),C.pause(!!Y),Y==="map"&&z.open(),Y==="help"&&Qh(0),Y==="pause"&&(Te("pausedHere").textContent=Dr(x).site.name+"\u9644\u8FD1\u3000"+Ps(x.flightTime)+"\u3000"+x.y.toFixed(1)+" m"),Y==="settings"&&Kh(e,U),Y?Te(Y+"Panel").querySelector("button")?.focus({preventScroll:!0}):(n.focus({preventScroll:!0}),t=performance.now(),r=0)}function ee(Y,he=!1){V.reset(),he?x.tour():x.go(Y);let et=Y===12||Y===13;et?(O===null&&(O=e.time),e.time=2,L()):O!==null&&(e.time=O,O=null,L()),a=!0,p.shadows.invalidate(),g.panel&&N(),X(!1),D.update(),Te("tips").classList.add("vanish"),he?Wt("\u5F00\u5143\u5E7F\u573A \u2192 \u5927\u96C1\u5854 \xB7 \u79FB\u52A8\u6447\u6746\u6216\u62D6\u52A8\u9F20\u6807\u63A5\u7BA1",3100):Wt("\u5DF2\u5230\u8FBE"+tn[Y].name+(et?" \xB7 T \u5207\u6362\u5149\u7167 \xB7 \u5DF2\u66F4\u65B0\u8D77\u98DE\u70B9":" \xB7 \u8D77\u98DE\u70B9\u5DF2\u66F4\u65B0"),2100)}async function ye(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Wt("\u5F53\u524D\u7A97\u53E3\u4E0D\u652F\u6301\u5168\u5C4F\uFF0C\u8BF7\u5728\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00")}}function je(Y,he){if(Y==="hint"){Wt(he);return}if(Y==="blur"){!g.panel&&!f&&document.body.classList.contains("started")&&(x.auto||x.speed>.1||Math.abs(x.vy)>.1||document.hidden)&&N("pause");return}if(Y==="pad"){D.refresh(),he&&Wt("\u68C0\u6D4B\u5230\u624B\u67C4 \xB7 \u5DE6\u6447\u6746\u5347\u964D\u8F6C\u5411\uFF0C\u53F3\u6447\u6746\u5E73\u79FB");return}if(Y==="full"){ye();return}if(Y==="close"){N();return}if(Y==="esc"){g.panel?N():g.hidden?X(!1):N("pause");return}if(["settings","map","help","pause"].includes(Y)){N(Y===g.panel?"":Y);return}if(Y==="site"){ee(Number(he));return}if(Y==="tour"){if(x.auto?.type==="tour"&&!g.panel){x.brake();return}ee(13,!0);return}if(Y==="helpTab"){Qh(Number(he));return}if(["overview","locate","mapIn","mapOut","mark","goto"].includes(Y)){z.action(Y);return}if(Y==="restart"){ee(x.index);return}if(Y==="defaults"){O=null,Object.assign(e,$h),jh(e),L(!0),Kh(e,U);return}if(!g.panel){if(Y==="hud"){X(!g.hidden);return}if(Y==="sound"){let et=b.set(!b.active);Wt(et?"\u5DF2\u5F00\u542F\u6868\u58F0\u548C\u98CE\u58F0":"\u98DE\u884C\u97F3\u6548\u5DF2\u5173\u95ED",1500),D.refresh();return}if(Y==="time"){U("time",(e.time+1)%sr.length),Wt(sr[e.time].label+" \xB7 "+sr[e.time].clock,1350);return}if(Y==="mode"){x.switchMode(),U("mode",x.mode);return}if(Y==="video"){C.toggle();return}if(Y==="photo"){f||(f=!0,b.snap());return}if(Y==="zoom"){x.targetZoom=x.targetZoom<1.8?2:x.targetZoom<3.8?4:1;return}if(Y==="view"){x.view=1-x.view,Wt(x.view?"\u8DDF\u968F\u89C6\u89D2 \xB7 V \u5207\u56DE\u76F8\u673A":"\u76F8\u673A\u89C6\u89D2 \xB7 \u6EDA\u8F6E\u53D8\u7126",1800),D.refresh();return}Y==="center"&&(x.cancel(!1),x.pitch=Math.abs(x.pitch)<.09?-89.95*Gt:0,x.pitchVel=0,x.mouseY=0),Y==="stop"&&(V.reset(),x.brake()),Y==="land"&&(V.reset(),x.toggleLand()),Y==="home"&&(V.reset(),x.returnHome()),Y==="orbit"&&(V.reset(),x.orbit())}}document.addEventListener("click",Y=>{let he=Y.target.closest("button[data-action]");he&&(he.disabled||(Y.detail&&he.blur(),je(he.dataset.action,he.dataset.value)))}),Te("overlay").addEventListener("click",Y=>{Y.target===Te("overlay")&&N()}),document.addEventListener("fullscreenchange",()=>D.refresh());function Pe(){p.resize(),D.refresh(),r=0,g.panel==="map"&&z.open(),a=!0}window.addEventListener("resize",Pe);function K(){f=!1,Te("flash").classList.remove("snap"),Te("flash").offsetHeight,Te("flash").classList.add("snap");let Y=Dr(x).site.name,he=new Date,et=me=>String(me).padStart(2,"0"),P=[he.getFullYear(),et(he.getMonth()+1),et(he.getDate())].join("")+"-"+[he.getHours(),he.getMinutes(),he.getSeconds()].map(et).join(""),Ge=p.r.getPixelRatio(),be=Math.max(Ge,Math.min(2.25,Math.sqrt(47e5/(innerWidth*innerHeight))));be>Ge*1.1&&(p.r.setPixelRatio(be),p.frame(x.time)),n.toBlob(me=>{if(!me){Wt("\u76F8\u7247\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5");return}let ge=document.createElement("a");ge.href=URL.createObjectURL(me),ge.download="\u98DE\u8D8A\u957F\u5B89_"+Y+"_"+P+".jpg",ge.click(),setTimeout(()=>URL.revokeObjectURL(ge.href),12e3),g.hidden||Wt("\u5DF2\u751F\u6210\u822A\u62CD\u7167\u7247 \xB7 "+Y)},"image/jpeg",.982),be>Ge*1.1&&p.r.setPixelRatio(Ge)}function te(Y,he){y(x.x,x.z,a),w(x.x,x.z,a),S(x.x,x.z,a),M(x.x,x.z),E(x.x,x.z,x.time),R(x.x,x.z,x.time),F(x,he,a),a&&p.shadows.invalidate(),p.frame(x.time),C.active&&C.frame(Y),f&&K(),g.hidden||((a||Y>i+32)&&(D.update(),i=Y),(a||Y>r+97)&&(z.mini(),r=Y)),Y>s&&(b.update(x),s=Y+60),a=!1}function de(Y){if(m)return;let he=Math.min(.1,Math.max(1e-4,(Y-t)*.001));t=Y;try{let et=V.sample();!g.panel&&!document.hidden?(x.tick(he,et),te(Y,he),c++,Y-o>=740&&(l=Math.round(c*1e3/(Y-o)),c=0,o=Y,e.telemetry&&(Te("fps").textContent=l+" FPS  \xB7  "+n.width+" \xD7 "+n.height))):a&&te(Y,0)}catch(et){console.error(et),bu("\u98DE\u884C\u753B\u9762\u610F\u5916\u4E2D\u65AD\u3002\u8BF7\u91CD\u65B0\u52A0\u8F7D\u3002"),m=!0;return}requestAnimationFrame(de)}let Fe=location.hash==="#datang"?12:location.hash==="#kaiyuan"?13:0;await Ns("\u51C6\u5907"+tn[Fe].name+"\u4E0A\u7A7A\u673A\u4F4D",88),Fe&&ee(Fe),te(performance.now(),0),await Ns("\u76F8\u673A\u5DF2\u5C31\u7EEA",100),document.body.classList.add("started"),Te("loader").classList.add("ready"),setTimeout(()=>Te("loader").hidden=!0,440),t=performance.now(),o=t,n.focus({preventScroll:!0}),requestAnimationFrame(de)}q_().catch(n=>{console.error(n),bu(/webgl|context/i.test(n.message)?"\u65E0\u6CD5\u542F\u52A8 WebGL 2\u3002\u8BF7\u5728 Chrome \u6216 Edge \u4E2D\u5F00\u542F\u56FE\u5F62\u52A0\u901F\u540E\u91CD\u8BD5\u3002":"\u8F7D\u5165\u5931\u8D25\u3002\u8BF7\u5237\u65B0\u9875\u9762\u91CD\u8BD5\uFF0C\u6216\u4F7F\u7528\u65B0\u7248 Chrome / Edge \u684C\u9762\u6D4F\u89C8\u5668\u6253\u5F00\u3002")});})();
