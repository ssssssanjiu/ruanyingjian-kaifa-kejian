(()=>{var nu=Object.defineProperty;var Sa=(i,t)=>{for(var e in t)nu(i,e,{get:t[e],enumerable:!0})};var Kl={};Sa(Kl,{close:()=>ba,open:()=>rx});var Rl="170",Ci={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Di={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},iu=0,$l=1,su=2;var hh=1,ru=2,Un=3,si=0,Oe=1,mn=2,ei=0,is=1,Br=2,tc=3,ec=4,au=5,xi=100,ou=101,lu=102,cu=103,hu=104,uu=200,fu=201,du=202,pu=203,io=204,so=205,mu=206,gu=207,xu=208,vu=209,yu=210,Au=211,bu=212,Mu=213,Su=214,ro=0,ao=1,oo=2,os=3,lo=4,co=5,ho=6,uo=7,uh=0,wu=1,_u=2,ni=0,Eu=1,Tu=2,Pu=3,Ii=4,Ru=5,Cu=6,Du=7;var fh=300,ls=301,cs=302,fo=303,po=304,ua=306,mo=1e3,Ai=1001,go=1002,nn=1003,Iu=1004;var lr=1005;var bn=1006,wa=1007;var bi=1008;var On=1009,dh=1010,ph=1011,ks=1012,Cl=1013,Mi=1014,Mn=1015,Qs=1016,Dl=1017,Il=1018,hs=1020,mh=35902,gh=1021,xh=1022,gn=1023,vh=1024,yh=1025,ss=1026,us=1027,Ll=1028,Nl=1029,Ah=1030,Ul=1031;var Fl=1033,Nr=33776,Ur=33777,Fr=33778,Hr=33779,xo=35840,vo=35841,yo=35842,Ao=35843,bo=36196,Mo=37492,So=37496,wo=37808,_o=37809,Eo=37810,To=37811,Po=37812,Ro=37813,Co=37814,Do=37815,Io=37816,Lo=37817,No=37818,Uo=37819,Fo=37820,Ho=37821,Or=36492,Oo=36494,Bo=36495,bh=36283,zo=36284,Go=36285,ko=36286;var zr=2300,Vo=2301,_a=2302,nc=2400,ic=2401,sc=2402;var Lu=3200,Nu=3201;var Mh=0,Uu=1,ti="",Ee="srgb",ys="srgb-linear",fa="linear",xe="srgb";var Bi=7680;var rc=519,Fu=512,Hu=513,Ou=514,Sh=515,Bu=516,zu=517,Gu=518,ku=519,ac=35044;var oc="300 es",Fn=2e3,Gr=2001,Bn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lc=1234567,Hs=Math.PI/180,Vs=180/Math.PI;function Li(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function Pe(i,t,e){return Math.max(t,Math.min(e,i))}function Hl(i,t){return(i%t+t)%t}function Vu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Wu(i,t,e){return i!==t?(e-i)/(t-i):0}function Os(i,t,e){return(1-e)*i+e*t}function Xu(i,t,e,n){return Os(i,t,1-Math.exp(-e*n))}function ju(i,t=1){return t-Math.abs(Hl(i,t*2)-t)}function Ku(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function qu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ju(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Zu(i,t){return i+Math.random()*(t-i)}function Yu(i){return i*(.5-Math.random())}function Qu(i){i!==void 0&&(lc=i);let t=lc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $u(i){return i*Hs}function tf(i){return i*Vs}function ef(i){return(i&i-1)===0&&i!==0}function nf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function sf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function rf(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),p=a((t-n)/2),d=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*p,o*c);break;case"YZY":i.set(l*p,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*p,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ts(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var wh={DEG2RAD:Hs,RAD2DEG:Vs,generateUUID:Li,clamp:Pe,euclideanModulo:Hl,mapLinear:Vu,inverseLerp:Wu,lerp:Os,damp:Xu,pingpong:ju,smoothstep:Ku,smootherstep:qu,randInt:Ju,randFloat:Zu,randFloatSpread:Yu,seededRandom:Qu,degToRad:$u,radToDeg:tf,isPowerOfTwo:ef,ceilPowerOfTwo:nf,floorPowerOfTwo:sf,setQuaternionFromProperEuler:rf,normalize:Ve,denormalize:ts},ct=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ne=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],d=n[5],g=n[8],x=s[0],m=s[3],f=s[6],w=s[1],M=s[4],A=s[7],F=s[2],E=s[5],P=s[8];return r[0]=a*x+o*w+l*F,r[3]=a*m+o*M+l*E,r[6]=a*f+o*A+l*P,r[1]=c*x+h*w+u*F,r[4]=c*m+h*M+u*E,r[7]=c*f+h*A+u*P,r[2]=p*x+d*w+g*F,r[5]=p*m+d*M+g*E,r[8]=p*f+d*A+g*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,p=o*l-h*r,d=c*r-a*l,g=e*u+n*p+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=p*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ea.makeScale(t,e)),this}rotate(t){return this.premultiply(Ea.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ea.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ea=new ne;function _h(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function af(){let i=kr("canvas");return i.style.display="block",i}var cc={};function Us(i){i in cc||(cc[i]=!0,console.warn(i))}function of(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function lf(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function cf(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var le={enabled:!0,workingColorSpace:ys,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===xe&&(i.r=Hn(i.r),i.g=Hn(i.g),i.b=Hn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===xe&&(i.r=rs(i.r),i.g=rs(i.g),i.b=rs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ti?fa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Hn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hc=[.64,.33,.3,.6,.15,.06],uc=[.2126,.7152,.0722],fc=[.3127,.329],dc=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pc=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);le.define({[ys]:{primaries:hc,whitePoint:fc,transfer:fa,toXYZ:dc,fromXYZ:pc,luminanceCoefficients:uc,workingColorSpaceConfig:{unpackColorSpace:Ee},outputColorSpaceConfig:{drawingBufferColorSpace:Ee}},[Ee]:{primaries:hc,whitePoint:fc,transfer:xe,toXYZ:dc,fromXYZ:pc,luminanceCoefficients:uc,outputColorSpaceConfig:{drawingBufferColorSpace:Ee}}});var zi,Wo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{zi===void 0&&(zi=kr("canvas")),zi.width=t.width,zi.height=t.height;let n=zi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=zi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=kr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hn(e[n]/255)*255):e[n]=Hn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hf=0,Vr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Li(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ta(s[a].image)):r.push(Ta(s[a]))}else r=Ta(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ta(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var uf=0,Be=class i extends Bn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ai,s=Ai,r=bn,a=bi,o=gn,l=On,c=i.DEFAULT_ANISOTROPY,h=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Li(),this.name="",this.source=new Vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mo:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case go:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mo:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case go:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=fh;Be.DEFAULT_ANISOTROPY=1;var ve=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],d=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,A=(d+1)/2,F=(f+1)/2,E=(h+p)/4,P=(u+x)/4,L=(g+m)/4;return M>A&&M>F?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=P/n):A>F?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=E/s,r=L/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=P/r,s=L/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(p-h)*(p-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-x)/w,this.z=(p-h)/w,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xo=class extends Bn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Be(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Vr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends Xo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Wr=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jo=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],p=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=p,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==p||c!==d||h!==g){let m=1-o,f=l*p+c*d+h*g+u*x,w=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let F=Math.sqrt(M),E=Math.atan2(F,f*w);m=Math.sin(m*E)/F,o=Math.sin(o*E)/F}let A=o*w;if(l=l*m+p*A,c=c*m+d*A,h=h*m+g*A,u=u*m+x*A,m===1-o){let F=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=F,c*=F,h*=F,u*=F}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],p=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*p,t[e+1]=l*g+h*p+c*u-o*d,t[e+2]=c*g+h*d+o*p-l*u,t[e+3]=h*g-o*u-l*p-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),p=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*h*u+c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u-p*d*g;break;case"YXZ":this._x=p*h*u+c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u+p*d*g;break;case"ZXY":this._x=p*h*u-c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u-p*d*g;break;case"ZYX":this._x=p*h*u-c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u+p*d*g;break;case"YZX":this._x=p*h*u+c*d*g,this._y=c*d*u+p*h*g,this._z=c*h*g-p*d*u,this._w=c*h*u-p*d*g;break;case"XZY":this._x=p*h*u-c*d*g,this._y=c*d*u-p*h*g,this._z=c*h*g+p*d*u,this._w=c*h*u+p*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+o+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=a*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pa.copy(this).projectOnVector(t),this.sub(Pa)}reflect(t){return this.sub(Pa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pa=new C,mc=new qe,Gn=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),cr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),cr.copy(n.boundingBox)),cr.applyMatrix4(t.matrixWorld),this.union(cr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ps),hr.subVectors(this.max,Ps),Gi.subVectors(t.a,Ps),ki.subVectors(t.b,Ps),Vi.subVectors(t.c,Ps),qn.subVectors(ki,Gi),Jn.subVectors(Vi,ki),hi.subVectors(Gi,Vi);let e=[0,-qn.z,qn.y,0,-Jn.z,Jn.y,0,-hi.z,hi.y,qn.z,0,-qn.x,Jn.z,0,-Jn.x,hi.z,0,-hi.x,-qn.y,qn.x,0,-Jn.y,Jn.x,0,-hi.y,hi.x,0];return!Ra(e,Gi,ki,Vi,hr)||(e=[1,0,0,0,1,0,0,0,1],!Ra(e,Gi,ki,Vi,hr))?!1:(ur.crossVectors(qn,Jn),e=[ur.x,ur.y,ur.z],Ra(e,Gi,ki,Vi,hr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Cn=[new C,new C,new C,new C,new C,new C,new C,new C],un=new C,cr=new Gn,Gi=new C,ki=new C,Vi=new C,qn=new C,Jn=new C,hi=new C,Ps=new C,hr=new C,ur=new C,ui=new C;function Ra(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ui.fromArray(i,r);let o=s.x*Math.abs(ui.x)+s.y*Math.abs(ui.y)+s.z*Math.abs(ui.z),l=t.dot(ui),c=e.dot(ui),h=n.dot(ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ff=new Gn,Rs=new C,Ca=new C,Si=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ff.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rs.subVectors(t,this.center);let e=Rs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Rs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ca.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rs.copy(t.center).add(Ca)),this.expandByPoint(Rs.copy(t.center).sub(Ca))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Dn=new C,Da=new C,fr=new C,Zn=new C,Ia=new C,dr=new C,La=new C,fs=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Dn.copy(this.origin).addScaledVector(this.direction,e),Dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Da.copy(t).add(e).multiplyScalar(.5),fr.copy(e).sub(t).normalize(),Zn.copy(this.origin).sub(Da);let r=t.distanceTo(e)*.5,a=-this.direction.dot(fr),o=Zn.dot(this.direction),l=-Zn.dot(fr),c=Zn.lengthSq(),h=Math.abs(1-a*a),u,p,d,g;if(h>0)if(u=a*l-o,p=a*o-l,g=r*h,u>=0)if(p>=-g)if(p<=g){let x=1/h;u*=x,p*=x,d=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Da).addScaledVector(fr,p),d}intersectSphere(t,e){Dn.subVectors(t.center,this.origin);let n=Dn.dot(this.direction),s=Dn.dot(Dn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Dn)!==null}intersectTriangle(t,e,n,s,r){Ia.subVectors(e,t),dr.subVectors(n,t),La.crossVectors(Ia,dr);let a=this.direction.dot(La),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Zn.subVectors(this.origin,t);let l=o*this.direction.dot(dr.crossVectors(Zn,dr));if(l<0)return null;let c=o*this.direction.dot(Ia.cross(Zn));if(c<0||l+c>a)return null;let h=-o*Zn.dot(La);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,p,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,p,d,g,x,m)}set(t,e,n,s,r,a,o,l,c,h,u,p,d,g,x,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=p,f[3]=d,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Wi.setFromMatrixColumn(t,0).length(),r=1/Wi.setFromMatrixColumn(t,1).length(),a=1/Wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=p-x*c,e[9]=-o*l,e[2]=x-p*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,d=l*u,g=c*h,x=c*u;e[0]=p+x*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=x+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,d=l*u,g=c*h,x=c*u;e[0]=p-x*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=x-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=p*c+x,e[1]=l*u,e[5]=x*c+p,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-p*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=p-x*u}else if(t.order==="XZY"){let p=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+x,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=x*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(df,t,pf)}lookAt(t,e,n){let s=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),Yn.crossVectors(n,tn),Yn.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),Yn.crossVectors(n,tn)),Yn.normalize(),pr.crossVectors(tn,Yn),s[0]=Yn.x,s[4]=pr.x,s[8]=tn.x,s[1]=Yn.y,s[5]=pr.y,s[9]=tn.y,s[2]=Yn.z,s[6]=pr.z,s[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],d=n[13],g=n[2],x=n[6],m=n[10],f=n[14],w=n[3],M=n[7],A=n[11],F=n[15],E=s[0],P=s[4],L=s[8],S=s[12],v=s[1],R=s[5],V=s[9],O=s[13],B=s[2],$=s[6],k=s[10],ht=s[14],X=s[3],yt=s[7],St=s[11],Ct=s[15];return r[0]=a*E+o*v+l*B+c*X,r[4]=a*P+o*R+l*$+c*yt,r[8]=a*L+o*V+l*k+c*St,r[12]=a*S+o*O+l*ht+c*Ct,r[1]=h*E+u*v+p*B+d*X,r[5]=h*P+u*R+p*$+d*yt,r[9]=h*L+u*V+p*k+d*St,r[13]=h*S+u*O+p*ht+d*Ct,r[2]=g*E+x*v+m*B+f*X,r[6]=g*P+x*R+m*$+f*yt,r[10]=g*L+x*V+m*k+f*St,r[14]=g*S+x*O+m*ht+f*Ct,r[3]=w*E+M*v+A*B+F*X,r[7]=w*P+M*R+A*$+F*yt,r[11]=w*L+M*V+A*k+F*St,r[15]=w*S+M*O+A*ht+F*Ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],d=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+r*l*u-s*c*u-r*o*p+n*c*p+s*o*d-n*l*d)+x*(+e*l*d-e*c*p+r*a*p-s*a*d+s*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+f*(-s*o*h-e*l*u+e*o*p+s*a*u-n*a*p+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],d=t[11],g=t[12],x=t[13],m=t[14],f=t[15],w=u*m*c-x*p*c+x*l*d-o*m*d-u*l*f+o*p*f,M=g*p*c-h*m*c-g*l*d+a*m*d+h*l*f-a*p*f,A=h*x*c-g*u*c+g*o*d-a*x*d-h*o*f+a*u*f,F=g*u*l-h*x*l-g*o*p+a*x*p+h*o*m-a*u*m,E=e*w+n*M+s*A+r*F;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/E;return t[0]=w*P,t[1]=(x*p*r-u*m*r-x*s*d+n*m*d+u*s*f-n*p*f)*P,t[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*f+n*l*f)*P,t[3]=(u*l*r-o*p*r-u*s*c+n*p*c+o*s*d-n*l*d)*P,t[4]=M*P,t[5]=(h*m*r-g*p*r+g*s*d-e*m*d-h*s*f+e*p*f)*P,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*f-e*l*f)*P,t[7]=(a*p*r-h*l*r+h*s*c-e*p*c-a*s*d+e*l*d)*P,t[8]=A*P,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*f-e*u*f)*P,t[10]=(a*x*r-g*o*r+g*n*c-e*x*c-a*n*f+e*o*f)*P,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*P,t[12]=F*P,t[13]=(h*x*s-g*u*s+g*n*p-e*x*p-h*n*m+e*u*m)*P,t[14]=(g*o*s-a*x*s-g*n*l+e*x*l+a*n*m-e*o*m)*P,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*p+e*o*p)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,p=r*c,d=r*h,g=r*u,x=a*h,m=a*u,f=o*u,w=l*c,M=l*h,A=l*u,F=n.x,E=n.y,P=n.z;return s[0]=(1-(x+f))*F,s[1]=(d+A)*F,s[2]=(g-M)*F,s[3]=0,s[4]=(d-A)*E,s[5]=(1-(p+f))*E,s[6]=(m+w)*E,s[7]=0,s[8]=(g+M)*P,s[9]=(m-w)*P,s[10]=(1-(p+x))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Wi.set(s[0],s[1],s[2]).length(),a=Wi.set(s[4],s[5],s[6]).length(),o=Wi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],fn.copy(this);let c=1/r,h=1/a,u=1/o;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=u,fn.elements[9]*=u,fn.elements[10]*=u,e.setFromRotationMatrix(fn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Fn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),d,g;if(o===Fn)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Gr)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Fn){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),p=(e+t)*c,d=(n+s)*h,g,x;if(o===Fn)g=(a+r)*u,x=-2*u;else if(o===Gr)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Wi=new C,fn=new ce,df=new C(0,0,0),pf=new C(1,1,1),Yn=new C,pr=new C,tn=new C,gc=new ce,xc=new qe,Sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xc.setFromEuler(this),this.setFromQuaternion(xc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var Ws=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},mf=0,vc=new C,Xi=new qe,In=new ce,mr=new C,Cs=new C,gf=new C,xf=new qe,yc=new C(1,0,0),Ac=new C(0,1,0),bc=new C(0,0,1),Mc={type:"added"},vf={type:"removed"},ji={type:"childadded",child:null},Na={type:"childremoved",child:null},Xe=class i extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new C,e=new Sn,n=new qe,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new ne}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.premultiply(Xi),this}rotateX(t){return this.rotateOnAxis(yc,t)}rotateY(t){return this.rotateOnAxis(Ac,t)}rotateZ(t){return this.rotateOnAxis(bc,t)}translateOnAxis(t,e){return vc.copy(t).applyQuaternion(this.quaternion),this.position.add(vc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yc,t)}translateY(t){return this.translateOnAxis(Ac,t)}translateZ(t){return this.translateOnAxis(bc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?mr.copy(t):mr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(Cs,mr,this.up):In.lookAt(mr,Cs,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),Xi.setFromRotationMatrix(In),this.quaternion.premultiply(Xi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mc),ji.child=t,this.dispatchEvent(ji),ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vf),Na.child=t,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mc),ji.child=t,this.dispatchEvent(ji),ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,t,gf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,xf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Xe.DEFAULT_UP=new C(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dn=new C,Ln=new C,Ua=new C,Nn=new C,Ki=new C,qi=new C,Sc=new C,Fa=new C,Ha=new C,Oa=new C,Ba=new ve,za=new ve,Ga=new ve,vi=class i{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),dn.subVectors(t,e),s.cross(dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){dn.subVectors(s,e),Ln.subVectors(n,e),Ua.subVectors(t,e);let a=dn.dot(dn),o=dn.dot(Ln),l=dn.dot(Ua),c=Ln.dot(Ln),h=Ln.dot(Ua),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let p=1/u,d=(c*l-o*h)*p,g=(a*h-o*l)*p;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Nn.x),l.addScaledVector(a,Nn.y),l.addScaledVector(o,Nn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ba.setScalar(0),za.setScalar(0),Ga.setScalar(0),Ba.fromBufferAttribute(t,e),za.fromBufferAttribute(t,n),Ga.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ba,r.x),a.addScaledVector(za,r.y),a.addScaledVector(Ga,r.z),a}static isFrontFacing(t,e,n,s){return dn.subVectors(n,e),Ln.subVectors(t,e),dn.cross(Ln).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),dn.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ki.subVectors(s,n),qi.subVectors(r,n),Fa.subVectors(t,n);let l=Ki.dot(Fa),c=qi.dot(Fa);if(l<=0&&c<=0)return e.copy(n);Ha.subVectors(t,s);let h=Ki.dot(Ha),u=qi.dot(Ha);if(h>=0&&u<=h)return e.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ki,a);Oa.subVectors(t,r);let d=Ki.dot(Oa),g=qi.dot(Oa);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(qi,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Sc.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Sc,o);let f=1/(m+x+p);return a=x*f,o=p*f,e.copy(n).addScaledVector(Ki,a).addScaledVector(qi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},gr={h:0,s:0,l:0};function ka(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=Hl(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ka(a,r,t+1/3),this.g=ka(a,r,t),this.b=ka(a,r,t-1/3)}return le.toWorkingColorSpace(this,s),this}setStyle(t,e=Ee){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){let n=Eh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hn(t.r),this.g=Hn(t.g),this.b=Hn(t.b),this}copyLinearToSRGB(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return le.fromWorkingColorSpace(He.copy(this),t),Math.round(Pe(He.r*255,0,255))*65536+Math.round(Pe(He.g*255,0,255))*256+Math.round(Pe(He.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.fromWorkingColorSpace(He.copy(this),e);let n=He.r,s=He.g,r=He.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.fromWorkingColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=Ee){le.fromWorkingColorSpace(He.copy(this),t);let e=He.r,n=He.g,s=He.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(gr);let n=Os(Qn.h,gr.h,e),s=Os(Qn.s,gr.s,e),r=Os(Qn.l,gr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new te;te.NAMES=Eh;var yf=0,wi=class extends Bn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Li(),this.name="",this.blending=is,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=io,this.blendDst=so,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bi,this.stencilZFail=Bi,this.stencilZPass=Bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==io&&(n.blendSrc=this.blendSrc),this.blendDst!==so&&(n.blendDst=this.blendDst),this.blendEquation!==xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},De=class extends wi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new C,xr=new ct,sn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ac,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xr.fromBufferAttribute(this,e),xr.applyMatrix3(t),this.setXY(e,xr.x,xr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ts(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ts(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ts(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ts(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ts(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array),r=Ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ac&&(t.usage=this.usage),t}};var Xr=class extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var jr=class extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Af=0,on=new ce,Va=new Xe,Ji=new C,en=new Gn,Ds=new Gn,Ue=new C,je=class i extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_h(t)?jr:Xr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return Va.lookAt(t),Va.updateMatrix(),this.applyMatrix4(Va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ue(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ds.setFromBufferAttribute(o),this.morphTargetsRelative?(Ue.addVectors(en.min,Ds.min),en.expandByPoint(Ue),Ue.addVectors(en.max,Ds.max),en.expandByPoint(Ue)):(en.expandByPoint(Ds.min),en.expandByPoint(Ds.max))}en.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ue));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ue.fromBufferAttribute(o,c),l&&(Ji.fromBufferAttribute(t,c),Ue.add(Ji)),s=Math.max(s,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new C,l[L]=new C;let c=new C,h=new C,u=new C,p=new ct,d=new ct,g=new ct,x=new C,m=new C;function f(L,S,v){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,v),p.fromBufferAttribute(r,L),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),d.sub(p),g.sub(p);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),o[L].add(x),o[S].add(x),o[v].add(x),l[L].add(m),l[S].add(m),l[v].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,S=w.length;L<S;++L){let v=w[L],R=v.start,V=v.count;for(let O=R,B=R+V;O<B;O+=3)f(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new C,A=new C,F=new C,E=new C;function P(L){F.fromBufferAttribute(s,L),E.copy(F);let S=o[L];M.copy(S),M.sub(F.multiplyScalar(F.dot(S))).normalize(),A.crossVectors(E,S);let R=A.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,R)}for(let L=0,S=w.length;L<S;++L){let v=w[L],R=v.start,V=v.count;for(let O=R,B=R+V;O<B;O+=3)P(t.getX(O+0)),P(t.getX(O+1)),P(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let p=0,d=t.count;p<d;p+=3){let g=t.getX(p+0),x=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let f=0;f<h;f++)p[g++]=c[d++]}return new sn(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let p=c[h],d=t(p,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wc=new ce,fi=new fs,vr=new Si,_c=new C,yr=new C,Ar=new C,br=new C,Wa=new C,Mr=new C,Ec=new C,Sr=new C,$t=class extends Xe{constructor(t=new je,e=new De){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Mr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Wa.fromBufferAttribute(u,t),a?Mr.addScaledVector(Wa,h):Mr.addScaledVector(Wa.sub(e),h))}e.add(Mr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(r),fi.copy(t.ray).recast(t.near),!(vr.containsPoint(fi.origin)===!1&&(fi.intersectSphere(vr,_c)===null||fi.origin.distanceToSquared(_c)>(t.far-t.near)**2))&&(wc.copy(r).invert(),fi.copy(t.ray).applyMatrix4(wc),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){let m=p[g],f=a[m.materialIndex],w=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let A=w,F=M;A<F;A+=3){let E=o.getX(A),P=o.getX(A+1),L=o.getX(A+2);s=wr(this,f,t,n,c,h,u,E,P,L),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,f=x;m<f;m+=3){let w=o.getX(m),M=o.getX(m+1),A=o.getX(m+2);s=wr(this,a,t,n,c,h,u,w,M,A),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){let m=p[g],f=a[m.materialIndex],w=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let A=w,F=M;A<F;A+=3){let E=A,P=A+1,L=A+2;s=wr(this,f,t,n,c,h,u,E,P,L),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,f=x;m<f;m+=3){let w=m,M=m+1,A=m+2;s=wr(this,a,t,n,c,h,u,w,M,A),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function bf(i,t,e,n,s,r,a,o){let l;if(t.side===Oe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===si,o),l===null)return null;Sr.copy(o),Sr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Sr);return c<e.near||c>e.far?null:{distance:c,point:Sr.clone(),object:i}}function wr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,yr),i.getVertexPosition(l,Ar),i.getVertexPosition(c,br);let h=bf(i,t,e,n,yr,Ar,br,Ec);if(h){let u=new C;vi.getBarycoord(Ec,yr,Ar,br,u),s&&(h.uv=vi.getInterpolatedAttribute(s,o,l,c,u,new ct)),r&&(h.uv1=vi.getInterpolatedAttribute(r,o,l,c,u,new ct)),a&&(h.normal=vi.getInterpolatedAttribute(a,o,l,c,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new C,materialIndex:0};vi.getNormal(yr,Ar,br,p.normal),h.face=p,h.barycoord=u}return h}var fe=class i extends je{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],p=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function g(x,m,f,w,M,A,F,E,P,L,S){let v=A/P,R=F/L,V=A/2,O=F/2,B=E/2,$=P+1,k=L+1,ht=0,X=0,yt=new C;for(let St=0;St<k;St++){let Ct=St*R-O;for(let Gt=0;Gt<$;Gt++){let se=Gt*v-V;yt[x]=se*w,yt[m]=Ct*M,yt[f]=B,c.push(yt.x,yt.y,yt.z),yt[x]=0,yt[m]=0,yt[f]=E>0?1:-1,h.push(yt.x,yt.y,yt.z),u.push(Gt/P),u.push(1-St/L),ht+=1}}for(let St=0;St<L;St++)for(let Ct=0;Ct<P;Ct++){let Gt=p+Ct+$*St,se=p+Ct+$*(St+1),Q=p+(Ct+1)+$*(St+1),ft=p+(Ct+1)+$*St;l.push(Gt,se,ft),l.push(se,Q,ft),X+=6}o.addGroup(d,X,S),d+=X,p+=ht}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ds(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function We(i){let t={};for(let e=0;e<i.length;e++){let n=ds(i[e]);for(let s in n)t[s]=n[s]}return t}function Mf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Th(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Sf={clone:ds,merge:We},wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_f=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends wi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wf,this.fragmentShader=_f,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=Mf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Kr=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Fn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$n=new C,Tc=new ct,Pc=new ct,Re=class extends Kr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(Hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($n.x,$n.y).multiplyScalar(-t/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-t/$n.z)}getViewSize(t,e){return this.getViewBounds(t,Tc,Pc),e.subVectors(Pc,Tc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Zi=-90,Yi=1,Ko=class extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Re(Zi,Yi,t,e);s.layers=this.layers,this.add(s);let r=new Re(Zi,Yi,t,e);r.layers=this.layers,this.add(r);let a=new Re(Zi,Yi,t,e);a.layers=this.layers,this.add(a);let o=new Re(Zi,Yi,t,e);o.layers=this.layers,this.add(o);let l=new Re(Zi,Yi,t,e);l.layers=this.layers,this.add(l);let c=new Re(Zi,Yi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,p,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},qr=class extends Be{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ls,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qo=class extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:bn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fe(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Oe,blending:ei});r.uniforms.tEquirect.value=e;let a=new $t(s,r),o=e.minFilter;return e.minFilter===bi&&(e.minFilter=bn),new Ko(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Xa=new C,Ef=new C,Tf=new ne,pn=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Xa.subVectors(n,e).cross(Ef.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Xa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Tf.getNormalMatrix(t),s=this.coplanarPoint(Xa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},di=new Si,_r=new C,Xs=class{constructor(t=new pn,e=new pn,n=new pn,s=new pn,r=new pn,a=new pn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],p=s[7],d=s[8],g=s[9],x=s[10],m=s[11],f=s[12],w=s[13],M=s[14],A=s[15];if(n[0].setComponents(l-r,p-c,m-d,A-f).normalize(),n[1].setComponents(l+r,p+c,m+d,A+f).normalize(),n[2].setComponents(l+a,p+h,m+g,A+w).normalize(),n[3].setComponents(l-a,p-h,m-g,A-w).normalize(),n[4].setComponents(l-o,p-u,m-x,A-M).normalize(),e===Fn)n[5].setComponents(l+o,p+u,m+x,A+M).normalize();else if(e===Gr)n[5].setComponents(o,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(t){return di.center.set(0,0,0),di.radius=.7071067811865476,di.applyMatrix4(t.matrixWorld),this.intersectsSphere(di)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(_r.x=s.normal.x>0?t.max.x:t.min.x,_r.y=s.normal.y>0?t.max.y:t.min.y,_r.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_r)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ph(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Pf(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<u.length;d++){let g=u[p],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,u[p]=x)}u.length=p+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ze=class i extends je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,p=e/l,d=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let w=f*p-a;for(let M=0;M<c;M++){let A=M*u-r;g.push(A,-w,0),x.push(0,0,1),m.push(M/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let w=0;w<o;w++){let M=w+c*f,A=w+c*(f+1),F=w+1+c*(f+1),E=w+1+c*f;d.push(M,A,E),d.push(A,F,E)}this.setIndex(d),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(x,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Rf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cf=`#ifdef USE_ALPHAHASH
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
#endif`,Df=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,If=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uf=`#ifdef USE_AOMAP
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
#endif`,Ff=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hf=`#ifdef USE_BATCHING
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
#endif`,Of=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kf=`#ifdef USE_IRIDESCENCE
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
#endif`,Vf=`#ifdef USE_BUMPMAP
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
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qf=`#define PI 3.141592653589793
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
} // validated`,$f=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,td=`vec3 transformedNormal = objectNormal;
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
#endif`,ed=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,id=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rd="gl_FragColor = linearToOutputTexel( gl_FragColor );",ad=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,od=`#ifdef USE_ENVMAP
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
#endif`,ld=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cd=`#ifdef USE_ENVMAP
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
#endif`,hd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ud=`#ifdef USE_ENVMAP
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
#endif`,fd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,md=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gd=`#ifdef USE_GRADIENTMAP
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
}`,xd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ad=`uniform bool receiveShadow;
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
#endif`,bd=`#ifdef USE_ENVMAP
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
#endif`,Md=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ed=`PhysicalMaterial material;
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
#endif`,Td=`struct PhysicalMaterial {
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
}`,Pd=`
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
#endif`,Rd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Id=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ld=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ud=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Od=`#if defined( USE_POINTS_UV )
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
#endif`,Bd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wd=`#ifdef USE_MORPHTARGETS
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
#endif`,Xd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yd=`#ifdef USE_NORMALMAP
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
#endif`,Qd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$d=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ep=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,np=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ip=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ap=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,op=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dp=`float getShadowMask() {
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
}`,pp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mp=`#ifdef USE_SKINNING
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
#endif`,gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xp=`#ifdef USE_SKINNING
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
#endif`,vp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mp=`#ifdef USE_TRANSMISSION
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
#endif`,Sp=`#ifdef USE_TRANSMISSION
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rp=`uniform sampler2D t2D;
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
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Np=`#include <common>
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
}`,Up=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Fp=`#define DISTANCE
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
}`,Hp=`#define DISTANCE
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`uniform float scale;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,kp=`#include <common>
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Wp=`#define LAMBERT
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
}`,Xp=`#define LAMBERT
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
}`,jp=`#define MATCAP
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
}`,Kp=`#define MATCAP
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
}`,qp=`#define NORMAL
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
}`,Jp=`#define NORMAL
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
}`,Zp=`#define PHONG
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
}`,Yp=`#define PHONG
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
}`,Qp=`#define STANDARD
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
}`,$p=`#define STANDARD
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
}`,tm=`#define TOON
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
}`,em=`#define TOON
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
}`,nm=`uniform float size;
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#include <common>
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
}`,rm=`uniform vec3 color;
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
}`,am=`uniform float rotation;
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
}`,om=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Rf,alphahash_pars_fragment:Cf,alphamap_fragment:Df,alphamap_pars_fragment:If,alphatest_fragment:Lf,alphatest_pars_fragment:Nf,aomap_fragment:Uf,aomap_pars_fragment:Ff,batching_pars_vertex:Hf,batching_vertex:Of,begin_vertex:Bf,beginnormal_vertex:zf,bsdfs:Gf,iridescence_fragment:kf,bumpmap_pars_fragment:Vf,clipping_planes_fragment:Wf,clipping_planes_pars_fragment:Xf,clipping_planes_pars_vertex:jf,clipping_planes_vertex:Kf,color_fragment:qf,color_pars_fragment:Jf,color_pars_vertex:Zf,color_vertex:Yf,common:Qf,cube_uv_reflection_fragment:$f,defaultnormal_vertex:td,displacementmap_pars_vertex:ed,displacementmap_vertex:nd,emissivemap_fragment:id,emissivemap_pars_fragment:sd,colorspace_fragment:rd,colorspace_pars_fragment:ad,envmap_fragment:od,envmap_common_pars_fragment:ld,envmap_pars_fragment:cd,envmap_pars_vertex:hd,envmap_physical_pars_fragment:bd,envmap_vertex:ud,fog_vertex:fd,fog_pars_vertex:dd,fog_fragment:pd,fog_pars_fragment:md,gradientmap_pars_fragment:gd,lightmap_pars_fragment:xd,lights_lambert_fragment:vd,lights_lambert_pars_fragment:yd,lights_pars_begin:Ad,lights_toon_fragment:Md,lights_toon_pars_fragment:Sd,lights_phong_fragment:wd,lights_phong_pars_fragment:_d,lights_physical_fragment:Ed,lights_physical_pars_fragment:Td,lights_fragment_begin:Pd,lights_fragment_maps:Rd,lights_fragment_end:Cd,logdepthbuf_fragment:Dd,logdepthbuf_pars_fragment:Id,logdepthbuf_pars_vertex:Ld,logdepthbuf_vertex:Nd,map_fragment:Ud,map_pars_fragment:Fd,map_particle_fragment:Hd,map_particle_pars_fragment:Od,metalnessmap_fragment:Bd,metalnessmap_pars_fragment:zd,morphinstance_vertex:Gd,morphcolor_vertex:kd,morphnormal_vertex:Vd,morphtarget_pars_vertex:Wd,morphtarget_vertex:Xd,normal_fragment_begin:jd,normal_fragment_maps:Kd,normal_pars_fragment:qd,normal_pars_vertex:Jd,normal_vertex:Zd,normalmap_pars_fragment:Yd,clearcoat_normal_fragment_begin:Qd,clearcoat_normal_fragment_maps:$d,clearcoat_pars_fragment:tp,iridescence_pars_fragment:ep,opaque_fragment:np,packing:ip,premultiplied_alpha_fragment:sp,project_vertex:rp,dithering_fragment:ap,dithering_pars_fragment:op,roughnessmap_fragment:lp,roughnessmap_pars_fragment:cp,shadowmap_pars_fragment:hp,shadowmap_pars_vertex:up,shadowmap_vertex:fp,shadowmask_pars_fragment:dp,skinbase_vertex:pp,skinning_pars_vertex:mp,skinning_vertex:gp,skinnormal_vertex:xp,specularmap_fragment:vp,specularmap_pars_fragment:yp,tonemapping_fragment:Ap,tonemapping_pars_fragment:bp,transmission_fragment:Mp,transmission_pars_fragment:Sp,uv_pars_fragment:wp,uv_pars_vertex:_p,uv_vertex:Ep,worldpos_vertex:Tp,background_vert:Pp,background_frag:Rp,backgroundCube_vert:Cp,backgroundCube_frag:Dp,cube_vert:Ip,cube_frag:Lp,depth_vert:Np,depth_frag:Up,distanceRGBA_vert:Fp,distanceRGBA_frag:Hp,equirect_vert:Op,equirect_frag:Bp,linedashed_vert:zp,linedashed_frag:Gp,meshbasic_vert:kp,meshbasic_frag:Vp,meshlambert_vert:Wp,meshlambert_frag:Xp,meshmatcap_vert:jp,meshmatcap_frag:Kp,meshnormal_vert:qp,meshnormal_frag:Jp,meshphong_vert:Zp,meshphong_frag:Yp,meshphysical_vert:Qp,meshphysical_frag:$p,meshtoon_vert:tm,meshtoon_frag:em,points_vert:nm,points_frag:im,shadow_vert:sm,shadow_frag:rm,sprite_vert:am,sprite_frag:om},wt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},An={basic:{uniforms:We([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:We([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new te(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:We([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:We([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:We([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new te(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:We([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:We([wt.points,wt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:We([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:We([wt.common,wt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:We([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:We([wt.sprite,wt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:We([wt.common,wt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:We([wt.lights,wt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};An.physical={uniforms:We([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Er={r:0,b:0,g:0},pi=new Sn,lm=new ce;function cm(i,t,e,n,s,r,a){let o=new te(0),l=r===!0?0:1,c,h,u=null,p=0,d=null;function g(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?e:t).get(M)),M}function x(w){let M=!1,A=g(w);A===null?f(o,l):A&&A.isColor&&(f(A,1),M=!0);let F=i.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,a):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,M){let A=g(M);A&&(A.isCubeTexture||A.mapping===ua)?(h===void 0&&(h=new $t(new fe(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:ds(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(F,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),pi.copy(M.backgroundRotation),pi.x*=-1,pi.y*=-1,pi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(lm.makeRotationFromEuler(pi)),h.material.toneMapped=le.getTransfer(A.colorSpace)!==xe,(u!==A||p!==A.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,p=A.version,d=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new $t(new ze(2,2),new wn({name:"BackgroundMaterial",uniforms:ds(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=le.getTransfer(A.colorSpace)!==xe,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||p!==A.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,p=A.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function f(w,M){w.getRGB(Er,Th(i)),n.buffers.color.setClear(Er.r,Er.g,Er.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(w,M=1){o.set(w),l=M,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,f(o,l)},render:x,addToRenderList:m}}function hm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(v,R,V,O,B){let $=!1,k=u(O,V,R);r!==k&&(r=k,c(r.object)),$=d(v,O,V,B),$&&g(v,O,V,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,A(v,R,V,O),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,R,V){let O=V.wireframe===!0,B=n[v.id];B===void 0&&(B={},n[v.id]=B);let $=B[R.id];$===void 0&&($={},B[R.id]=$);let k=$[O];return k===void 0&&(k=p(l()),$[O]=k),k}function p(v){let R=[],V=[],O=[];for(let B=0;B<e;B++)R[B]=0,V[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:V,attributeDivisors:O,object:v,attributes:{},index:null}}function d(v,R,V,O){let B=r.attributes,$=R.attributes,k=0,ht=V.getAttributes();for(let X in ht)if(ht[X].location>=0){let St=B[X],Ct=$[X];if(Ct===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(Ct=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(Ct=v.instanceColor)),St===void 0||St.attribute!==Ct||Ct&&St.data!==Ct.data)return!0;k++}return r.attributesNum!==k||r.index!==O}function g(v,R,V,O){let B={},$=R.attributes,k=0,ht=V.getAttributes();for(let X in ht)if(ht[X].location>=0){let St=$[X];St===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(St=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(St=v.instanceColor));let Ct={};Ct.attribute=St,St&&St.data&&(Ct.data=St.data),B[X]=Ct,k++}r.attributes=B,r.attributesNum=k,r.index=O}function x(){let v=r.newAttributes;for(let R=0,V=v.length;R<V;R++)v[R]=0}function m(v){f(v,0)}function f(v,R){let V=r.newAttributes,O=r.enabledAttributes,B=r.attributeDivisors;V[v]=1,O[v]===0&&(i.enableVertexAttribArray(v),O[v]=1),B[v]!==R&&(i.vertexAttribDivisor(v,R),B[v]=R)}function w(){let v=r.newAttributes,R=r.enabledAttributes;for(let V=0,O=R.length;V<O;V++)R[V]!==v[V]&&(i.disableVertexAttribArray(V),R[V]=0)}function M(v,R,V,O,B,$,k){k===!0?i.vertexAttribIPointer(v,R,V,B,$):i.vertexAttribPointer(v,R,V,O,B,$)}function A(v,R,V,O){x();let B=O.attributes,$=V.getAttributes(),k=R.defaultAttributeValues;for(let ht in $){let X=$[ht];if(X.location>=0){let yt=B[ht];if(yt===void 0&&(ht==="instanceMatrix"&&v.instanceMatrix&&(yt=v.instanceMatrix),ht==="instanceColor"&&v.instanceColor&&(yt=v.instanceColor)),yt!==void 0){let St=yt.normalized,Ct=yt.itemSize,Gt=t.get(yt);if(Gt===void 0)continue;let se=Gt.buffer,Q=Gt.type,ft=Gt.bytesPerElement,Lt=Q===i.INT||Q===i.UNSIGNED_INT||yt.gpuType===Cl;if(yt.isInterleavedBufferAttribute){let pt=yt.data,j=pt.stride,dt=yt.offset;if(pt.isInstancedInterleavedBuffer){for(let at=0;at<X.locationSize;at++)f(X.location+at,pt.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let at=0;at<X.locationSize;at++)m(X.location+at);i.bindBuffer(i.ARRAY_BUFFER,se);for(let at=0;at<X.locationSize;at++)M(X.location+at,Ct/X.locationSize,Q,St,j*ft,(dt+Ct/X.locationSize*at)*ft,Lt)}else{if(yt.isInstancedBufferAttribute){for(let pt=0;pt<X.locationSize;pt++)f(X.location+pt,yt.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let pt=0;pt<X.locationSize;pt++)m(X.location+pt);i.bindBuffer(i.ARRAY_BUFFER,se);for(let pt=0;pt<X.locationSize;pt++)M(X.location+pt,Ct/X.locationSize,Q,St,Ct*ft,Ct/X.locationSize*pt*ft,Lt)}}else if(k!==void 0){let St=k[ht];if(St!==void 0)switch(St.length){case 2:i.vertexAttrib2fv(X.location,St);break;case 3:i.vertexAttrib3fv(X.location,St);break;case 4:i.vertexAttrib4fv(X.location,St);break;default:i.vertexAttrib1fv(X.location,St)}}}}w()}function F(){L();for(let v in n){let R=n[v];for(let V in R){let O=R[V];for(let B in O)h(O[B].object),delete O[B];delete R[V]}delete n[v]}}function E(v){if(n[v.id]===void 0)return;let R=n[v.id];for(let V in R){let O=R[V];for(let B in O)h(O[B].object),delete O[B];delete R[V]}delete n[v.id]}function P(v){for(let R in n){let V=n[R];if(V[v.id]===void 0)continue;let O=V[v.id];for(let B in O)h(O[B].object),delete O[B];delete V[v.id]}}function L(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:S,dispose:F,releaseStatesOfGeometry:E,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function um(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,p){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],p[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*p[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function fm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==gn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let L=P===Qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==On&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Mn&&!L)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:A,vertexTextures:F,maxSamples:E}}function dm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new pn,o=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||n!==0||s;return s=p,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,M=w*4,A=f.clippingState||null;l.value=A,A=h(g,p,M,d);for(let F=0;F!==M;++F)A[F]=e[F];f.clippingState=A,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=d+x*4,w=p.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,A=d;M!==x;++M,A+=4)a.copy(u[M]).applyMatrix4(w,o),a.normal.toArray(m,A),m[A+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function pm(i){let t=new WeakMap;function e(a,o){return o===fo?a.mapping=ls:o===po&&(a.mapping=cs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===fo||o===po)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new qo(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Jr=class extends Kr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},es=4,Rc=[.125,.215,.35,.446,.526,.582],yi=20,ja=new Jr,Cc=new te,Ka=null,qa=0,Ja=0,Za=!1,gi=(1+Math.sqrt(5))/2,Qi=1/gi,Dc=[new C(-gi,Qi,0),new C(gi,Qi,0),new C(-Qi,0,gi),new C(Qi,0,gi),new C(0,gi,-Qi),new C(0,gi,Qi),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],_n=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ka=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),Ja=this._renderer.getActiveMipmapLevel(),Za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ka,qa,Ja),this._renderer.xr.enabled=Za,t.scissorTest=!1,Tr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ls||t.mapping===cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ka=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),Ja=this._renderer.getActiveMipmapLevel(),Za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:Qs,format:gn,colorSpace:ys,depthBuffer:!1},s=Ic(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ic(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mm(r)),this._blurMaterial=gm(r,t,e)}return s}_compileMaterial(t){let e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,ja)}_sceneToCubeUV(t,e,n,s){let o=new Re(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(Cc),h.toneMapping=ni,h.autoClear=!1;let d=new De({name:"PMREM.Background",side:Oe,depthWrite:!1,depthTest:!1}),g=new $t(new fe,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(Cc),x=!0);for(let f=0;f<6;f++){let w=f%3;w===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):w===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let M=this._cubeSize;Tr(s,w*M,f>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ls||t.mapping===cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new $t(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Tr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ja)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Dc[(s-r-1)%Dc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $t(this._lodPlanes[s],c),p=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*yi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):yi;m>yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${yi}`);let f=[],w=0;for(let P=0;P<yi;++P){let L=P/x,S=Math.exp(-L*L/2);f.push(S),P===0?w+=S:P<m&&(w+=2*S)}for(let P=0;P<f.length;P++)f[P]=f[P]/w;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:M}=this;p.dTheta.value=g,p.mipInt.value=M-n;let A=this._sizeLods[s],F=3*A*(s>M-es?s-M+es:0),E=4*(this._cubeSize-A);Tr(e,F,E,3*A,2*A),l.setRenderTarget(e),l.render(u,ja)}};function mm(i){let t=[],e=[],n=[],s=i,r=i-es+1+Rc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-es?l=Rc[a-i+es-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,f=1,w=new Float32Array(x*g*d),M=new Float32Array(m*g*d),A=new Float32Array(f*g*d);for(let E=0;E<d;E++){let P=E%3*2/3-1,L=E>2?0:-1,S=[P,L,0,P+2/3,L,0,P+2/3,L+1,0,P,L,0,P+2/3,L+1,0,P,L+1,0];w.set(S,x*g*E),M.set(p,m*g*E);let v=[E,E,E,E,E,E];A.set(v,f*g*E)}let F=new je;F.setAttribute("position",new sn(w,x)),F.setAttribute("uv",new sn(M,m)),F.setAttribute("faceIndex",new sn(A,f)),t.push(F),s>es&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ic(i,t,e){let n=new zn(i,t,e);return n.texture.mapping=ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Tr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function gm(i,t,e){let n=new Float32Array(yi),s=new C(0,1,0);return new wn({name:"SphericalGaussianBlur",defines:{n:yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Lc(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Nc(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Ol(){return`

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
	`}function xm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===fo||l===po,h=l===ls||l===cs;if(c||h){let u=t.get(o),p=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new _n(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new _n(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function vm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Us("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ym(i,t,e,n){let s={},r=new WeakMap;function a(u){let p=u.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);for(let g in p.morphAttributes){let x=p.morphAttributes[g];for(let m=0,f=x.length;m<f;m++)t.remove(x[m])}p.removeEventListener("dispose",a),delete s[p.id];let d=r.get(p);d&&(t.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(u,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function l(u){let p=u.attributes;for(let g in p)t.update(p[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let m=0,f=x.length;m<f;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(u){let p=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let w=d.array;x=d.version;for(let M=0,A=w.length;M<A;M+=3){let F=w[M+0],E=w[M+1],P=w[M+2];p.push(F,E,E,P,P,F)}}else if(g!==void 0){let w=g.array;x=g.version;for(let M=0,A=w.length/3-1;M<A;M+=3){let F=M+0,E=M+1,P=M+2;p.push(F,E,E,P,P,F)}}else return;let m=new(_h(p)?jr:Xr)(p,1);m.version=x;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let p=r.get(u);if(p){let d=u.index;d!==null&&p.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Am(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*a),e.update(d,n,1)}function c(p,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,p*a,g),e.update(d,n,g))}function h(p,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,g);let m=0;for(let f=0;f<g;f++)m+=d[f];e.update(m,n,1)}function u(p,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)c(p[f]/a,d[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,x,0,g);let f=0;for(let w=0;w<g;w++)f+=d[w]*x[w];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function bm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Mm(i,t,e){let n=new WeakMap,s=new ve;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==u){let S=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let A=o.attributes.position.count*M,F=1;A>t.maxTextureSize&&(F=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let E=new Float32Array(A*F*4*u),P=new Wr(E,A,F,u);P.type=Mn,P.needsUpdate=!0;let L=M*4;for(let v=0;v<u;v++){let R=m[v],V=f[v],O=w[v],B=A*F*4*v;for(let $=0;$<R.count;$++){let k=$*L;d===!0&&(s.fromBufferAttribute(R,$),E[B+k+0]=s.x,E[B+k+1]=s.y,E[B+k+2]=s.z,E[B+k+3]=0),g===!0&&(s.fromBufferAttribute(V,$),E[B+k+4]=s.x,E[B+k+5]=s.y,E[B+k+6]=s.z,E[B+k+7]=0),x===!0&&(s.fromBufferAttribute(O,$),E[B+k+8]=s.x,E[B+k+9]=s.y,E[B+k+10]=s.z,E[B+k+11]=O.itemSize===4?s.w:1)}}p={count:u,texture:P,size:new ct(A,F)},n.set(o,p),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Sm(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Zr=class extends Be{constructor(t,e,n,s,r,a,o,l,c,h=ss){if(h!==ss&&h!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ss&&(n=Mi),n===void 0&&h===us&&(n=hs),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Rh=new Be,Uc=new Zr(1,1),Ch=new Wr,Dh=new jo,Ih=new qr,Fc=[],Hc=[],Oc=new Float32Array(16),Bc=new Float32Array(9),zc=new Float32Array(4);function As(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Fc[s];if(r===void 0&&(r=new Float32Array(s),Fc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ie(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function da(i,t){let e=Hc[t];e===void 0&&(e=new Int32Array(t),Hc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function wm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function Em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function Tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function Pm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;zc.set(n),i.uniformMatrix2fv(this.addr,!1,zc),Le(e,n)}}function Rm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;Bc.set(n),i.uniformMatrix3fv(this.addr,!1,Bc),Le(e,n)}}function Cm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;Oc.set(n),i.uniformMatrix4fv(this.addr,!1,Oc),Le(e,n)}}function Dm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function Lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function Nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function Um(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function Hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function Om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function Bm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Uc.compareFunction=Sh,r=Uc):r=Rh,e.setTexture2D(t||r,s)}function zm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Dh,s)}function Gm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ih,s)}function km(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ch,s)}function Vm(i){switch(i){case 5126:return wm;case 35664:return _m;case 35665:return Em;case 35666:return Tm;case 35674:return Pm;case 35675:return Rm;case 35676:return Cm;case 5124:case 35670:return Dm;case 35667:case 35671:return Im;case 35668:case 35672:return Lm;case 35669:case 35673:return Nm;case 5125:return Um;case 36294:return Fm;case 36295:return Hm;case 36296:return Om;case 35678:case 36198:case 36298:case 36306:case 35682:return Bm;case 35679:case 36299:case 36307:return zm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return km}}function Wm(i,t){i.uniform1fv(this.addr,t)}function Xm(i,t){let e=As(t,this.size,2);i.uniform2fv(this.addr,e)}function jm(i,t){let e=As(t,this.size,3);i.uniform3fv(this.addr,e)}function Km(i,t){let e=As(t,this.size,4);i.uniform4fv(this.addr,e)}function qm(i,t){let e=As(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Jm(i,t){let e=As(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Zm(i,t){let e=As(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ym(i,t){i.uniform1iv(this.addr,t)}function Qm(i,t){i.uniform2iv(this.addr,t)}function $m(i,t){i.uniform3iv(this.addr,t)}function tg(i,t){i.uniform4iv(this.addr,t)}function eg(i,t){i.uniform1uiv(this.addr,t)}function ng(i,t){i.uniform2uiv(this.addr,t)}function ig(i,t){i.uniform3uiv(this.addr,t)}function sg(i,t){i.uniform4uiv(this.addr,t)}function rg(i,t,e){let n=this.cache,s=t.length,r=da(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Rh,r[a])}function ag(i,t,e){let n=this.cache,s=t.length,r=da(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Dh,r[a])}function og(i,t,e){let n=this.cache,s=t.length,r=da(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ih,r[a])}function lg(i,t,e){let n=this.cache,s=t.length,r=da(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ch,r[a])}function cg(i){switch(i){case 5126:return Wm;case 35664:return Xm;case 35665:return jm;case 35666:return Km;case 35674:return qm;case 35675:return Jm;case 35676:return Zm;case 5124:case 35670:return Ym;case 35667:case 35671:return Qm;case 35668:case 35672:return $m;case 35669:case 35673:return tg;case 5125:return eg;case 36294:return ng;case 36295:return ig;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return lg}}var Jo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Vm(e.type)}},Zo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cg(e.type)}},Yo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ya=/(\w+)(\])?(\[|\.)?/g;function Gc(i,t){i.seq.push(t),i.map[t.id]=t}function hg(i,t,e){let n=i.name,s=n.length;for(Ya.lastIndex=0;;){let r=Ya.exec(n),a=Ya.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Gc(e,c===void 0?new Jo(o,i,t):new Zo(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Yo(o),Gc(e,u)),e=u}}}var as=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);hg(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function kc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ug=37297,fg=0;function dg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Vc=new ne;function pg(i){le._getMatrix(Vc,le.workingColorSpace,i);let t=`mat3( ${Vc.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case fa:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+dg(i.getShaderSource(t),a)}else return s}function mg(i,t){let e=pg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function gg(i,t){let e;switch(t){case Eu:e="Linear";break;case Tu:e="Reinhard";break;case Pu:e="Cineon";break;case Ii:e="ACESFilmic";break;case Cu:e="AgX";break;case Du:e="Neutral";break;case Ru:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pr=new C;function xg(){le.getLuminanceCoefficients(Pr);let i=Pr.x.toFixed(4),t=Pr.y.toFixed(4),e=Pr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fs).join(`
`)}function yg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ag(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Fs(i){return i!==""}function Xc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qo(i){return i.replace(bg,Sg)}var Mg=new Map;function Sg(i,t){let e=ie[t];if(e===void 0){let n=Mg.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Qo(e)}var wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kc(i){return i.replace(wg,_g)}function _g(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Eg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===hh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ru?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Un&&(t="SHADOWMAP_TYPE_VSM"),t}function Tg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ls:case cs:t="ENVMAP_TYPE_CUBE";break;case ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Pg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case cs:t="ENVMAP_MODE_REFRACTION";break}return t}function Rg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case uh:t="ENVMAP_BLENDING_MULTIPLY";break;case wu:t="ENVMAP_BLENDING_MIX";break;case _u:t="ENVMAP_BLENDING_ADD";break}return t}function Cg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Dg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Eg(e),c=Tg(e),h=Pg(e),u=Rg(e),p=Cg(e),d=vg(e),g=yg(r),x=s.createProgram(),m,f,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fs).join(`
`),f.length>0&&(f+=`
`)):(m=[qc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fs).join(`
`),f=[qc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?ie.tonemapping_pars_fragment:"",e.toneMapping!==ni?gg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,mg("linearToOutputTexel",e.outputColorSpace),xg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fs).join(`
`)),a=Qo(a),a=Xc(a,e),a=jc(a,e),o=Qo(o),o=Xc(o,e),o=jc(o,e),a=Kc(a),o=Kc(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=w+m+a,A=w+f+o,F=kc(s,s.VERTEX_SHADER,M),E=kc(s,s.FRAGMENT_SHADER,A);s.attachShader(x,F),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(R){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(x).trim(),O=s.getShaderInfoLog(F).trim(),B=s.getShaderInfoLog(E).trim(),$=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,F,E);else{let ht=Wc(s,F,"vertex"),X=Wc(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+ht+`
`+X)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(O===""||B==="")&&(k=!1);k&&(R.diagnostics={runnable:$,programLog:V,vertexShader:{log:O,prefix:m},fragmentShader:{log:B,prefix:f}})}s.deleteShader(F),s.deleteShader(E),L=new as(s,x),S=Ag(s,x)}let L;this.getUniforms=function(){return L===void 0&&P(this),L};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,ug)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=F,this.fragmentShader=E,this}var Ig=0,$o=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new tl(t),e.set(t,n)),n}},tl=class{constructor(t){this.id=Ig++,this.code=t,this.usedTimes=0}};function Lg(i,t,e,n,s,r,a){let o=new Ws,l=new $o,c=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,v,R,V,O){let B=V.fog,$=O.geometry,k=S.isMeshStandardMaterial?V.environment:null,ht=(S.isMeshStandardMaterial?e:t).get(S.envMap||k),X=ht&&ht.mapping===ua?ht.image.height:null,yt=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let St=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ct=St!==void 0?St.length:0,Gt=0;$.morphAttributes.position!==void 0&&(Gt=1),$.morphAttributes.normal!==void 0&&(Gt=2),$.morphAttributes.color!==void 0&&(Gt=3);let se,Q,ft,Lt;if(yt){let he=An[yt];se=he.vertexShader,Q=he.fragmentShader}else se=S.vertexShader,Q=S.fragmentShader,l.update(S),ft=l.getVertexShaderID(S),Lt=l.getFragmentShaderID(S);let pt=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),dt=O.isInstancedMesh===!0,at=O.isBatchedMesh===!0,xt=!!S.map,J=!!S.matcap,it=!!ht,T=!!S.aoMap,Ut=!!S.lightMap,lt=!!S.bumpMap,_t=!!S.normalMap,gt=!!S.displacementMap,Vt=!!S.emissiveMap,At=!!S.metalnessMap,_=!!S.roughnessMap,y=S.anisotropy>0,z=S.clearcoat>0,Y=S.dispersion>0,st=S.iridescence>0,tt=S.sheen>0,vt=S.transmission>0,Mt=y&&!!S.anisotropyMap,Tt=z&&!!S.clearcoatMap,jt=z&&!!S.clearcoatNormalMap,ut=z&&!!S.clearcoatRoughnessMap,Nt=st&&!!S.iridescenceMap,Xt=st&&!!S.iridescenceThicknessMap,Kt=tt&&!!S.sheenColorMap,Ft=tt&&!!S.sheenRoughnessMap,ae=!!S.specularMap,Zt=!!S.specularColorMap,ge=!!S.specularIntensityMap,N=vt&&!!S.transmissionMap,Et=vt&&!!S.thicknessMap,K=!!S.gradientMap,rt=!!S.alphaMap,Dt=S.alphaTest>0,Rt=!!S.alphaHash,Yt=!!S.extensions,Ae=ni;S.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(Ae=i.toneMapping);let _e={shaderID:yt,shaderType:S.type,shaderName:S.name,vertexShader:se,fragmentShader:Q,defines:S.defines,customVertexShaderID:ft,customFragmentShaderID:Lt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:at,batchingColor:at&&O._colorsTexture!==null,instancing:dt,instancingColor:dt&&O.instanceColor!==null,instancingMorph:dt&&O.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:ys,alphaToCoverage:!!S.alphaToCoverage,map:xt,matcap:J,envMap:it,envMapMode:it&&ht.mapping,envMapCubeUVHeight:X,aoMap:T,lightMap:Ut,bumpMap:lt,normalMap:_t,displacementMap:p&&gt,emissiveMap:Vt,normalMapObjectSpace:_t&&S.normalMapType===Uu,normalMapTangentSpace:_t&&S.normalMapType===Mh,metalnessMap:At,roughnessMap:_,anisotropy:y,anisotropyMap:Mt,clearcoat:z,clearcoatMap:Tt,clearcoatNormalMap:jt,clearcoatRoughnessMap:ut,dispersion:Y,iridescence:st,iridescenceMap:Nt,iridescenceThicknessMap:Xt,sheen:tt,sheenColorMap:Kt,sheenRoughnessMap:Ft,specularMap:ae,specularColorMap:Zt,specularIntensityMap:ge,transmission:vt,transmissionMap:N,thicknessMap:Et,gradientMap:K,opaque:S.transparent===!1&&S.blending===is&&S.alphaToCoverage===!1,alphaMap:rt,alphaTest:Dt,alphaHash:Rt,combine:S.combine,mapUv:xt&&x(S.map.channel),aoMapUv:T&&x(S.aoMap.channel),lightMapUv:Ut&&x(S.lightMap.channel),bumpMapUv:lt&&x(S.bumpMap.channel),normalMapUv:_t&&x(S.normalMap.channel),displacementMapUv:gt&&x(S.displacementMap.channel),emissiveMapUv:Vt&&x(S.emissiveMap.channel),metalnessMapUv:At&&x(S.metalnessMap.channel),roughnessMapUv:_&&x(S.roughnessMap.channel),anisotropyMapUv:Mt&&x(S.anisotropyMap.channel),clearcoatMapUv:Tt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:jt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&x(S.sheenRoughnessMap.channel),specularMapUv:ae&&x(S.specularMap.channel),specularColorMapUv:Zt&&x(S.specularColorMap.channel),specularIntensityMapUv:ge&&x(S.specularIntensityMap.channel),transmissionMapUv:N&&x(S.transmissionMap.channel),thicknessMapUv:Et&&x(S.thicknessMap.channel),alphaMapUv:rt&&x(S.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(_t||y),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!$.attributes.uv&&(xt||rt),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:j,skinning:O.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:Gt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ae,decodeVideoTexture:xt&&S.map.isVideoTexture===!0&&le.getTransfer(S.map.colorSpace)===xe,decodeVideoTextureEmissive:Vt&&S.emissiveMap.isVideoTexture===!0&&le.getTransfer(S.emissiveMap.colorSpace)===xe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===mn,flipSided:S.side===Oe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Yt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&S.extensions.multiDraw===!0||at)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return _e.vertexUv1s=c.has(1),_e.vertexUv2s=c.has(2),_e.vertexUv3s=c.has(3),c.clear(),_e}function f(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)v.push(R),v.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(w(v,S),M(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function w(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function M(S,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),S.push(o.mask)}function A(S){let v=g[S.type],R;if(v){let V=An[v];R=Sf.clone(V.uniforms)}else R=S.uniforms;return R}function F(S,v){let R;for(let V=0,O=h.length;V<O;V++){let B=h[V];if(B.cacheKey===v){R=B,++R.usedTimes;break}}return R===void 0&&(R=new Dg(i,v,S,r),h.push(R)),R}function E(S){if(--S.usedTimes===0){let v=h.indexOf(S);h[v]=h[h.length-1],h.pop(),S.destroy()}}function P(S){l.remove(S)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:A,acquireProgram:F,releaseProgram:E,releaseShaderCache:P,programs:h,dispose:L}}function Ng(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ug(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Jc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,p,d,g,x,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:p,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=d,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),t++,f}function o(u,p,d,g,x,m){let f=a(u,p,d,g,x,m);d.transmission>0?n.push(f):d.transparent===!0?s.push(f):e.push(f)}function l(u,p,d,g,x,m){let f=a(u,p,d,g,x,m);d.transmission>0?n.unshift(f):d.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,p){e.length>1&&e.sort(u||Ug),n.length>1&&n.sort(p||Jc),s.length>1&&s.sort(p||Jc)}function h(){for(let u=t,p=i.length;u<p;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Fg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Zc,i.set(n,[a])):s>=r.length?(a=new Zc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Hg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new te};break;case"SpotLight":e={position:new C,direction:new C,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function Og(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Bg=0;function zg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Gg(i){let t=new Hg,e=Og(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);let s=new C,r=new ce,a=new ce;function o(c){let h=0,u=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,x=0,m=0,f=0,w=0,M=0,A=0,F=0,E=0,P=0;c.sort(zg);for(let S=0,v=c.length;S<v;S++){let R=c[S],V=R.color,O=R.intensity,B=R.distance,$=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=V.r*O,u+=V.g*O,p+=V.b*O;else if(R.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(R.sh.coefficients[k],O);P++}else if(R.isDirectionalLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ht=R.shadow,X=e.get(R);X.shadowIntensity=ht.intensity,X.shadowBias=ht.bias,X.shadowNormalBias=ht.normalBias,X.shadowRadius=ht.radius,X.shadowMapSize=ht.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=$,n.directionalShadowMatrix[d]=R.shadow.matrix,w++}n.directional[d]=k,d++}else if(R.isSpotLight){let k=t.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(V).multiplyScalar(O),k.distance=B,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,n.spot[x]=k;let ht=R.shadow;if(R.map&&(n.spotLightMap[F]=R.map,F++,ht.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[x]=ht.matrix,R.castShadow){let X=e.get(R);X.shadowIntensity=ht.intensity,X.shadowBias=ht.bias,X.shadowNormalBias=ht.normalBias,X.shadowRadius=ht.radius,X.shadowMapSize=ht.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=$,A++}x++}else if(R.isRectAreaLight){let k=t.get(R);k.color.copy(V).multiplyScalar(O),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=k,m++}else if(R.isPointLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){let ht=R.shadow,X=e.get(R);X.shadowIntensity=ht.intensity,X.shadowBias=ht.bias,X.shadowNormalBias=ht.normalBias,X.shadowRadius=ht.radius,X.shadowMapSize=ht.mapSize,X.shadowCameraNear=ht.camera.near,X.shadowCameraFar=ht.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=R.shadow.matrix,M++}n.point[g]=k,g++}else if(R.isHemisphereLight){let k=t.get(R);k.skyColor.copy(R.color).multiplyScalar(O),k.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[f]=k,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let L=n.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==f||L.numDirectionalShadows!==w||L.numPointShadows!==M||L.numSpotShadows!==A||L.numSpotMaps!==F||L.numLightProbes!==P)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=A,n.spotShadowMap.length=A,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=A+F-E,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=P,L.directionalLength=d,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=f,L.numDirectionalShadows=w,L.numPointShadows=M,L.numSpotShadows=A,L.numSpotMaps=F,L.numLightProbes=P,n.version=Bg++)}function l(c,h){let u=0,p=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,w=c.length;f<w;f++){let M=c[f];if(M.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),u++}else if(M.isSpotLight){let A=n.spot[d];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let A=n.rectArea[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let A=n.point[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let A=n.hemi[x];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Yc(i){let t=new Gg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function kg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Yc(i),t.set(s,[o])):r>=a.length?(o=new Yc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var el=class extends wi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nl=class extends wi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wg=`uniform sampler2D shadow_pass;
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
}`;function Xg(i,t,e){let n=new Xs,s=new ct,r=new ct,a=new ve,o=new el({depthPacking:Nu}),l=new nl,c={},h=e.maxTextureSize,u={[si]:Oe,[Oe]:si,[mn]:mn},p=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:Vg,fragmentShader:Wg}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let g=new je;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $t(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hh;let f=this.type;this.render=function(E,P,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let S=i.getRenderTarget(),v=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),V=i.state;V.setBlending(ei),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let O=f!==Un&&this.type===Un,B=f===Un&&this.type!==Un;for(let $=0,k=E.length;$<k;$++){let ht=E[$],X=ht.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",ht,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let yt=X.getFrameExtents();if(s.multiply(yt),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/yt.x),s.x=r.x*yt.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/yt.y),s.y=r.y*yt.y,X.mapSize.y=r.y)),X.map===null||O===!0||B===!0){let Ct=this.type!==Un?{minFilter:nn,magFilter:nn}:{};X.map!==null&&X.map.dispose(),X.map=new zn(s.x,s.y,Ct),X.map.texture.name=ht.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let St=X.getViewportCount();for(let Ct=0;Ct<St;Ct++){let Gt=X.getViewport(Ct);a.set(r.x*Gt.x,r.y*Gt.y,r.x*Gt.z,r.y*Gt.w),V.viewport(a),X.updateMatrices(ht,Ct),n=X.getFrustum(),A(P,L,X.camera,ht,this.type)}X.isPointLightShadow!==!0&&this.type===Un&&w(X,L),X.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,v,R)};function w(E,P){let L=t.update(x);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new zn(s.x,s.y)),p.uniforms.shadow_pass.value=E.map.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(P,null,L,p,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(P,null,L,d,x,null)}function M(E,P,L,S){let v=null,R=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)v=R;else if(v=L.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let V=v.uuid,O=P.uuid,B=c[V];B===void 0&&(B={},c[V]=B);let $=B[O];$===void 0&&($=v.clone(),B[O]=$,P.addEventListener("dispose",F)),v=$}if(v.visible=P.visible,v.wireframe=P.wireframe,S===Un?v.side=P.shadowSide!==null?P.shadowSide:P.side:v.side=P.shadowSide!==null?P.shadowSide:u[P.side],v.alphaMap=P.alphaMap,v.alphaTest=P.alphaTest,v.map=P.map,v.clipShadows=P.clipShadows,v.clippingPlanes=P.clippingPlanes,v.clipIntersection=P.clipIntersection,v.displacementMap=P.displacementMap,v.displacementScale=P.displacementScale,v.displacementBias=P.displacementBias,v.wireframeLinewidth=P.wireframeLinewidth,v.linewidth=P.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let V=i.properties.get(v);V.light=L}return v}function A(E,P,L,S,v){if(E.visible===!1)return;if(E.layers.test(P.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===Un)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);let O=t.update(E),B=E.material;if(Array.isArray(B)){let $=O.groups;for(let k=0,ht=$.length;k<ht;k++){let X=$[k],yt=B[X.materialIndex];if(yt&&yt.visible){let St=M(E,yt,S,v);E.onBeforeShadow(i,E,P,L,O,St,X),i.renderBufferDirect(L,null,O,St,E,X),E.onAfterShadow(i,E,P,L,O,St,X)}}}else if(B.visible){let $=M(E,B,S,v);E.onBeforeShadow(i,E,P,L,O,$,null),i.renderBufferDirect(L,null,O,$,E,null),E.onAfterShadow(i,E,P,L,O,$,null)}}let V=E.children;for(let O=0,B=V.length;O<B;O++)A(V[O],P,L,S,v)}function F(E){E.target.removeEventListener("dispose",F);for(let L in c){let S=c[L],v=E.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}var jg={[ro]:ao,[oo]:ho,[lo]:uo,[os]:co,[ao]:ro,[ho]:oo,[uo]:lo,[co]:os};function Kg(i,t){function e(){let N=!1,Et=new ve,K=null,rt=new ve(0,0,0,0);return{setMask:function(Dt){K!==Dt&&!N&&(i.colorMask(Dt,Dt,Dt,Dt),K=Dt)},setLocked:function(Dt){N=Dt},setClear:function(Dt,Rt,Yt,Ae,_e){_e===!0&&(Dt*=Ae,Rt*=Ae,Yt*=Ae),Et.set(Dt,Rt,Yt,Ae),rt.equals(Et)===!1&&(i.clearColor(Dt,Rt,Yt,Ae),rt.copy(Et))},reset:function(){N=!1,K=null,rt.set(-1,0,0,0)}}}function n(){let N=!1,Et=!1,K=null,rt=null,Dt=null;return{setReversed:function(Rt){if(Et!==Rt){let Yt=t.get("EXT_clip_control");Et?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);let Ae=Dt;Dt=null,this.setClear(Ae)}Et=Rt},getReversed:function(){return Et},setTest:function(Rt){Rt?pt(i.DEPTH_TEST):j(i.DEPTH_TEST)},setMask:function(Rt){K!==Rt&&!N&&(i.depthMask(Rt),K=Rt)},setFunc:function(Rt){if(Et&&(Rt=jg[Rt]),rt!==Rt){switch(Rt){case ro:i.depthFunc(i.NEVER);break;case ao:i.depthFunc(i.ALWAYS);break;case oo:i.depthFunc(i.LESS);break;case os:i.depthFunc(i.LEQUAL);break;case lo:i.depthFunc(i.EQUAL);break;case co:i.depthFunc(i.GEQUAL);break;case ho:i.depthFunc(i.GREATER);break;case uo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=Rt}},setLocked:function(Rt){N=Rt},setClear:function(Rt){Dt!==Rt&&(Et&&(Rt=1-Rt),i.clearDepth(Rt),Dt=Rt)},reset:function(){N=!1,K=null,rt=null,Dt=null,Et=!1}}}function s(){let N=!1,Et=null,K=null,rt=null,Dt=null,Rt=null,Yt=null,Ae=null,_e=null;return{setTest:function(he){N||(he?pt(i.STENCIL_TEST):j(i.STENCIL_TEST))},setMask:function(he){Et!==he&&!N&&(i.stencilMask(he),Et=he)},setFunc:function(he,Ke,rn){(K!==he||rt!==Ke||Dt!==rn)&&(i.stencilFunc(he,Ke,rn),K=he,rt=Ke,Dt=rn)},setOp:function(he,Ke,rn){(Rt!==he||Yt!==Ke||Ae!==rn)&&(i.stencilOp(he,Ke,rn),Rt=he,Yt=Ke,Ae=rn)},setLocked:function(he){N=he},setClear:function(he){_e!==he&&(i.clearStencil(he),_e=he)},reset:function(){N=!1,Et=null,K=null,rt=null,Dt=null,Rt=null,Yt=null,Ae=null,_e=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,d=[],g=null,x=!1,m=null,f=null,w=null,M=null,A=null,F=null,E=null,P=new te(0,0,0),L=0,S=!1,v=null,R=null,V=null,O=null,B=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,ht=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=ht>=1):X.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=ht>=2);let yt=null,St={},Ct=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),se=new ve().fromArray(Ct),Q=new ve().fromArray(Gt);function ft(N,Et,K,rt){let Dt=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(N,Rt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<K;Yt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,Dt):i.texImage2D(Et+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Dt);return Rt}let Lt={};Lt[i.TEXTURE_2D]=ft(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(os),lt(!1),_t($l),pt(i.CULL_FACE),T(ei);function pt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function j(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function dt(N,Et){return u[N]!==Et?(i.bindFramebuffer(N,Et),u[N]=Et,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Et),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Et),!0):!1}function at(N,Et){let K=d,rt=!1;if(N){K=p.get(Et),K===void 0&&(K=[],p.set(Et,K));let Dt=N.textures;if(K.length!==Dt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,Yt=Dt.length;Rt<Yt;Rt++)K[Rt]=i.COLOR_ATTACHMENT0+Rt;K.length=Dt.length,rt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,rt=!0);rt&&i.drawBuffers(K)}function xt(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let J={[xi]:i.FUNC_ADD,[ou]:i.FUNC_SUBTRACT,[lu]:i.FUNC_REVERSE_SUBTRACT};J[cu]=i.MIN,J[hu]=i.MAX;let it={[uu]:i.ZERO,[fu]:i.ONE,[du]:i.SRC_COLOR,[io]:i.SRC_ALPHA,[yu]:i.SRC_ALPHA_SATURATE,[xu]:i.DST_COLOR,[mu]:i.DST_ALPHA,[pu]:i.ONE_MINUS_SRC_COLOR,[so]:i.ONE_MINUS_SRC_ALPHA,[vu]:i.ONE_MINUS_DST_COLOR,[gu]:i.ONE_MINUS_DST_ALPHA,[Au]:i.CONSTANT_COLOR,[bu]:i.ONE_MINUS_CONSTANT_COLOR,[Mu]:i.CONSTANT_ALPHA,[Su]:i.ONE_MINUS_CONSTANT_ALPHA};function T(N,Et,K,rt,Dt,Rt,Yt,Ae,_e,he){if(N===ei){x===!0&&(j(i.BLEND),x=!1);return}if(x===!1&&(pt(i.BLEND),x=!0),N!==au){if(N!==m||he!==S){if((f!==xi||A!==xi)&&(i.blendEquation(i.FUNC_ADD),f=xi,A=xi),he)switch(N){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Br:i.blendFunc(i.ONE,i.ONE);break;case tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ec:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Br:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ec:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}w=null,M=null,F=null,E=null,P.set(0,0,0),L=0,m=N,S=he}return}Dt=Dt||Et,Rt=Rt||K,Yt=Yt||rt,(Et!==f||Dt!==A)&&(i.blendEquationSeparate(J[Et],J[Dt]),f=Et,A=Dt),(K!==w||rt!==M||Rt!==F||Yt!==E)&&(i.blendFuncSeparate(it[K],it[rt],it[Rt],it[Yt]),w=K,M=rt,F=Rt,E=Yt),(Ae.equals(P)===!1||_e!==L)&&(i.blendColor(Ae.r,Ae.g,Ae.b,_e),P.copy(Ae),L=_e),m=N,S=!1}function Ut(N,Et){N.side===mn?j(i.CULL_FACE):pt(i.CULL_FACE);let K=N.side===Oe;Et&&(K=!K),lt(K),N.blending===is&&N.transparent===!1?T(ei):T(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let rt=N.stencilWrite;o.setTest(rt),rt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Vt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):j(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(N){v!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),v=N)}function _t(N){N!==iu?(pt(i.CULL_FACE),N!==R&&(N===$l?i.cullFace(i.BACK):N===su?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):j(i.CULL_FACE),R=N}function gt(N){N!==V&&(k&&i.lineWidth(N),V=N)}function Vt(N,Et,K){N?(pt(i.POLYGON_OFFSET_FILL),(O!==Et||B!==K)&&(i.polygonOffset(Et,K),O=Et,B=K)):j(i.POLYGON_OFFSET_FILL)}function At(N){N?pt(i.SCISSOR_TEST):j(i.SCISSOR_TEST)}function _(N){N===void 0&&(N=i.TEXTURE0+$-1),yt!==N&&(i.activeTexture(N),yt=N)}function y(N,Et,K){K===void 0&&(yt===null?K=i.TEXTURE0+$-1:K=yt);let rt=St[K];rt===void 0&&(rt={type:void 0,texture:void 0},St[K]=rt),(rt.type!==N||rt.texture!==Et)&&(yt!==K&&(i.activeTexture(K),yt=K),i.bindTexture(N,Et||Lt[N]),rt.type=N,rt.texture=Et)}function z(){let N=St[yt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function vt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function jt(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Nt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Xt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Kt(N){se.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),se.copy(N))}function Ft(N){Q.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Q.copy(N))}function ae(N,Et){let K=c.get(Et);K===void 0&&(K=new WeakMap,c.set(Et,K));let rt=K.get(N);rt===void 0&&(rt=i.getUniformBlockIndex(Et,N.name),K.set(N,rt))}function Zt(N,Et){let rt=c.get(Et).get(N);l.get(Et)!==rt&&(i.uniformBlockBinding(Et,rt,N.__bindingPointIndex),l.set(Et,rt))}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},yt=null,St={},u={},p=new WeakMap,d=[],g=null,x=!1,m=null,f=null,w=null,M=null,A=null,F=null,E=null,P=new te(0,0,0),L=0,S=!1,v=null,R=null,V=null,O=null,B=null,se.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:j,bindFramebuffer:dt,drawBuffers:at,useProgram:xt,setBlending:T,setMaterial:Ut,setFlipSided:lt,setCullFace:_t,setLineWidth:gt,setPolygonOffset:Vt,setScissorTest:At,activeTexture:_,bindTexture:y,unbindTexture:z,compressedTexImage2D:Y,compressedTexImage3D:st,texImage2D:Nt,texImage3D:Xt,updateUBOMapping:ae,uniformBlockBinding:Zt,texStorage2D:jt,texStorage3D:ut,texSubImage2D:tt,texSubImage3D:vt,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Tt,scissor:Kt,viewport:Ft,reset:ge}}function Qc(i,t,e,n){let s=qg(n);switch(e){case gh:return i*t;case vh:return i*t;case yh:return i*t*2;case Ll:return i*t/s.components*s.byteLength;case Nl:return i*t/s.components*s.byteLength;case Ah:return i*t*2/s.components*s.byteLength;case Ul:return i*t*2/s.components*s.byteLength;case xh:return i*t*3/s.components*s.byteLength;case gn:return i*t*4/s.components*s.byteLength;case Fl:return i*t*4/s.components*s.byteLength;case Nr:case Ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fr:case Hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vo:case Ao:return Math.max(i,16)*Math.max(t,8)/4;case xo:case yo:return Math.max(i,8)*Math.max(t,8)/2;case bo:case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _o:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case To:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Po:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Co:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Do:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Io:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case No:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ho:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Or:case Oo:case Bo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case bh:case zo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Go:case ko:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qg(i){switch(i){case On:case dh:return{byteLength:1,components:1};case ks:case ph:case Qs:return{byteLength:2,components:1};case Dl:case Il:return{byteLength:2,components:4};case Mi:case Cl:case Mn:return{byteLength:4,components:1};case mh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Jg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(_,y){return d?new OffscreenCanvas(_,y):kr("canvas")}function x(_,y,z){let Y=1,st=At(_);if((st.width>z||st.height>z)&&(Y=z/Math.max(st.width,st.height)),Y<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let tt=Math.floor(Y*st.width),vt=Math.floor(Y*st.height);u===void 0&&(u=g(tt,vt));let Mt=y?g(tt,vt):u;return Mt.width=tt,Mt.height=vt,Mt.getContext("2d").drawImage(_,0,0,tt,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+tt+"x"+vt+")."),Mt}else return"data"in _&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),_;return _}function m(_){return _.generateMipmaps}function f(_){i.generateMipmap(_)}function w(_){return _.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?i.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(_,y,z,Y,st=!1){if(_!==null){if(i[_]!==void 0)return i[_];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let tt=y;if(y===i.RED&&(z===i.FLOAT&&(tt=i.R32F),z===i.HALF_FLOAT&&(tt=i.R16F),z===i.UNSIGNED_BYTE&&(tt=i.R8)),y===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(tt=i.R8UI),z===i.UNSIGNED_SHORT&&(tt=i.R16UI),z===i.UNSIGNED_INT&&(tt=i.R32UI),z===i.BYTE&&(tt=i.R8I),z===i.SHORT&&(tt=i.R16I),z===i.INT&&(tt=i.R32I)),y===i.RG&&(z===i.FLOAT&&(tt=i.RG32F),z===i.HALF_FLOAT&&(tt=i.RG16F),z===i.UNSIGNED_BYTE&&(tt=i.RG8)),y===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(tt=i.RG8UI),z===i.UNSIGNED_SHORT&&(tt=i.RG16UI),z===i.UNSIGNED_INT&&(tt=i.RG32UI),z===i.BYTE&&(tt=i.RG8I),z===i.SHORT&&(tt=i.RG16I),z===i.INT&&(tt=i.RG32I)),y===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),z===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),z===i.UNSIGNED_INT&&(tt=i.RGB32UI),z===i.BYTE&&(tt=i.RGB8I),z===i.SHORT&&(tt=i.RGB16I),z===i.INT&&(tt=i.RGB32I)),y===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),z===i.UNSIGNED_INT&&(tt=i.RGBA32UI),z===i.BYTE&&(tt=i.RGBA8I),z===i.SHORT&&(tt=i.RGBA16I),z===i.INT&&(tt=i.RGBA32I)),y===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),y===i.RGBA){let vt=st?fa:le.getTransfer(Y);z===i.FLOAT&&(tt=i.RGBA32F),z===i.HALF_FLOAT&&(tt=i.RGBA16F),z===i.UNSIGNED_BYTE&&(tt=vt===xe?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function A(_,y){let z;return _?y===null||y===Mi||y===hs?z=i.DEPTH24_STENCIL8:y===Mn?z=i.DEPTH32F_STENCIL8:y===ks&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Mi||y===hs?z=i.DEPTH_COMPONENT24:y===Mn?z=i.DEPTH_COMPONENT32F:y===ks&&(z=i.DEPTH_COMPONENT16),z}function F(_,y){return m(_)===!0||_.isFramebufferTexture&&_.minFilter!==nn&&_.minFilter!==bn?Math.log2(Math.max(y.width,y.height))+1:_.mipmaps!==void 0&&_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?y.mipmaps.length:1}function E(_){let y=_.target;y.removeEventListener("dispose",E),L(y),y.isVideoTexture&&h.delete(y)}function P(_){let y=_.target;y.removeEventListener("dispose",P),v(y)}function L(_){let y=n.get(_);if(y.__webglInit===void 0)return;let z=_.source,Y=p.get(z);if(Y){let st=Y[y.__cacheKey];st.usedTimes--,st.usedTimes===0&&S(_),Object.keys(Y).length===0&&p.delete(z)}n.remove(_)}function S(_){let y=n.get(_);i.deleteTexture(y.__webglTexture);let z=_.source,Y=p.get(z);delete Y[y.__cacheKey],a.memory.textures--}function v(_){let y=n.get(_);if(_.depthTexture&&(_.depthTexture.dispose(),n.remove(_.depthTexture)),_.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(y.__webglFramebuffer[Y]))for(let st=0;st<y.__webglFramebuffer[Y].length;st++)i.deleteFramebuffer(y.__webglFramebuffer[Y][st]);else i.deleteFramebuffer(y.__webglFramebuffer[Y]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Y])}else{if(Array.isArray(y.__webglFramebuffer))for(let Y=0;Y<y.__webglFramebuffer.length;Y++)i.deleteFramebuffer(y.__webglFramebuffer[Y]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Y=0;Y<y.__webglColorRenderbuffer.length;Y++)y.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Y]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let z=_.textures;for(let Y=0,st=z.length;Y<st;Y++){let tt=n.get(z[Y]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),a.memory.textures--),n.remove(z[Y])}n.remove(_)}let R=0;function V(){R=0}function O(){let _=R;return _>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+_+" texture units while this GPU supports only "+s.maxTextures),R+=1,_}function B(_){let y=[];return y.push(_.wrapS),y.push(_.wrapT),y.push(_.wrapR||0),y.push(_.magFilter),y.push(_.minFilter),y.push(_.anisotropy),y.push(_.internalFormat),y.push(_.format),y.push(_.type),y.push(_.generateMipmaps),y.push(_.premultiplyAlpha),y.push(_.flipY),y.push(_.unpackAlignment),y.push(_.colorSpace),y.join()}function $(_,y){let z=n.get(_);if(_.isVideoTexture&&gt(_),_.isRenderTargetTexture===!1&&_.version>0&&z.__version!==_.version){let Y=_.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(z,_,y);return}}e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+y)}function k(_,y){let z=n.get(_);if(_.version>0&&z.__version!==_.version){Q(z,_,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+y)}function ht(_,y){let z=n.get(_);if(_.version>0&&z.__version!==_.version){Q(z,_,y);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+y)}function X(_,y){let z=n.get(_);if(_.version>0&&z.__version!==_.version){ft(z,_,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+y)}let yt={[mo]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[go]:i.MIRRORED_REPEAT},St={[nn]:i.NEAREST,[Iu]:i.NEAREST_MIPMAP_NEAREST,[lr]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[wa]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},Ct={[Fu]:i.NEVER,[ku]:i.ALWAYS,[Hu]:i.LESS,[Sh]:i.LEQUAL,[Ou]:i.EQUAL,[Gu]:i.GEQUAL,[Bu]:i.GREATER,[zu]:i.NOTEQUAL};function Gt(_,y){if(y.type===Mn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===bn||y.magFilter===wa||y.magFilter===lr||y.magFilter===bi||y.minFilter===bn||y.minFilter===wa||y.minFilter===lr||y.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(_,i.TEXTURE_WRAP_S,yt[y.wrapS]),i.texParameteri(_,i.TEXTURE_WRAP_T,yt[y.wrapT]),(_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY)&&i.texParameteri(_,i.TEXTURE_WRAP_R,yt[y.wrapR]),i.texParameteri(_,i.TEXTURE_MAG_FILTER,St[y.magFilter]),i.texParameteri(_,i.TEXTURE_MIN_FILTER,St[y.minFilter]),y.compareFunction&&(i.texParameteri(_,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(_,i.TEXTURE_COMPARE_FUNC,Ct[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===nn||y.minFilter!==lr&&y.minFilter!==bi||y.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(_,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function se(_,y){let z=!1;_.__webglInit===void 0&&(_.__webglInit=!0,y.addEventListener("dispose",E));let Y=y.source,st=p.get(Y);st===void 0&&(st={},p.set(Y,st));let tt=B(y);if(tt!==_.__cacheKey){st[tt]===void 0&&(st[tt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),st[tt].usedTimes++;let vt=st[_.__cacheKey];vt!==void 0&&(st[_.__cacheKey].usedTimes--,vt.usedTimes===0&&S(y)),_.__cacheKey=tt,_.__webglTexture=st[tt].texture}return z}function Q(_,y,z){let Y=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Y=i.TEXTURE_3D);let st=se(_,y),tt=y.source;e.bindTexture(Y,_.__webglTexture,i.TEXTURE0+z);let vt=n.get(tt);if(tt.version!==vt.__version||st===!0){e.activeTexture(i.TEXTURE0+z);let Mt=le.getPrimaries(le.workingColorSpace),Tt=y.colorSpace===ti?null:le.getPrimaries(y.colorSpace),jt=y.colorSpace===ti||Mt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let ut=x(y.image,!1,s.maxTextureSize);ut=Vt(y,ut);let Nt=r.convert(y.format,y.colorSpace),Xt=r.convert(y.type),Kt=M(y.internalFormat,Nt,Xt,y.colorSpace,y.isVideoTexture);Gt(Y,y);let Ft,ae=y.mipmaps,Zt=y.isVideoTexture!==!0,ge=vt.__version===void 0||st===!0,N=tt.dataReady,Et=F(y,ut);if(y.isDepthTexture)Kt=A(y.format===us,y.type),ge&&(Zt?e.texStorage2D(i.TEXTURE_2D,1,Kt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,Kt,ut.width,ut.height,0,Nt,Xt,null));else if(y.isDataTexture)if(ae.length>0){Zt&&ge&&e.texStorage2D(i.TEXTURE_2D,Et,Kt,ae[0].width,ae[0].height);for(let K=0,rt=ae.length;K<rt;K++)Ft=ae[K],Zt?N&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Ft.width,Ft.height,Nt,Xt,Ft.data):e.texImage2D(i.TEXTURE_2D,K,Kt,Ft.width,Ft.height,0,Nt,Xt,Ft.data);y.generateMipmaps=!1}else Zt?(ge&&e.texStorage2D(i.TEXTURE_2D,Et,Kt,ut.width,ut.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut.width,ut.height,Nt,Xt,ut.data)):e.texImage2D(i.TEXTURE_2D,0,Kt,ut.width,ut.height,0,Nt,Xt,ut.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Zt&&ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Kt,ae[0].width,ae[0].height,ut.depth);for(let K=0,rt=ae.length;K<rt;K++)if(Ft=ae[K],y.format!==gn)if(Nt!==null)if(Zt){if(N)if(y.layerUpdates.size>0){let Dt=Qc(Ft.width,Ft.height,y.format,y.type);for(let Rt of y.layerUpdates){let Yt=Ft.data.subarray(Rt*Dt/Ft.data.BYTES_PER_ELEMENT,(Rt+1)*Dt/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,Rt,Ft.width,Ft.height,1,Nt,Yt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Ft.width,Ft.height,ut.depth,Nt,Ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Kt,Ft.width,Ft.height,ut.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Ft.width,Ft.height,ut.depth,Nt,Xt,Ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,Kt,Ft.width,Ft.height,ut.depth,0,Nt,Xt,Ft.data)}else{Zt&&ge&&e.texStorage2D(i.TEXTURE_2D,Et,Kt,ae[0].width,ae[0].height);for(let K=0,rt=ae.length;K<rt;K++)Ft=ae[K],y.format!==gn?Nt!==null?Zt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,Ft.width,Ft.height,Nt,Ft.data):e.compressedTexImage2D(i.TEXTURE_2D,K,Kt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?N&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Ft.width,Ft.height,Nt,Xt,Ft.data):e.texImage2D(i.TEXTURE_2D,K,Kt,Ft.width,Ft.height,0,Nt,Xt,Ft.data)}else if(y.isDataArrayTexture)if(Zt){if(ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Kt,ut.width,ut.height,ut.depth),N)if(y.layerUpdates.size>0){let K=Qc(ut.width,ut.height,y.format,y.type);for(let rt of y.layerUpdates){let Dt=ut.data.subarray(rt*K/ut.data.BYTES_PER_ELEMENT,(rt+1)*K/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,ut.width,ut.height,1,Nt,Xt,Dt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Nt,Xt,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Kt,ut.width,ut.height,ut.depth,0,Nt,Xt,ut.data);else if(y.isData3DTexture)Zt?(ge&&e.texStorage3D(i.TEXTURE_3D,Et,Kt,ut.width,ut.height,ut.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Nt,Xt,ut.data)):e.texImage3D(i.TEXTURE_3D,0,Kt,ut.width,ut.height,ut.depth,0,Nt,Xt,ut.data);else if(y.isFramebufferTexture){if(ge)if(Zt)e.texStorage2D(i.TEXTURE_2D,Et,Kt,ut.width,ut.height);else{let K=ut.width,rt=ut.height;for(let Dt=0;Dt<Et;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,Kt,K,rt,0,Nt,Xt,null),K>>=1,rt>>=1}}else if(ae.length>0){if(Zt&&ge){let K=At(ae[0]);e.texStorage2D(i.TEXTURE_2D,Et,Kt,K.width,K.height)}for(let K=0,rt=ae.length;K<rt;K++)Ft=ae[K],Zt?N&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Nt,Xt,Ft):e.texImage2D(i.TEXTURE_2D,K,Kt,Nt,Xt,Ft);y.generateMipmaps=!1}else if(Zt){if(ge){let K=At(ut);e.texStorage2D(i.TEXTURE_2D,Et,Kt,K.width,K.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Nt,Xt,ut)}else e.texImage2D(i.TEXTURE_2D,0,Kt,Nt,Xt,ut);m(y)&&f(Y),vt.__version=tt.version,y.onUpdate&&y.onUpdate(y)}_.__version=y.version}function ft(_,y,z){if(y.image.length!==6)return;let Y=se(_,y),st=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,_.__webglTexture,i.TEXTURE0+z);let tt=n.get(st);if(st.version!==tt.__version||Y===!0){e.activeTexture(i.TEXTURE0+z);let vt=le.getPrimaries(le.workingColorSpace),Mt=y.colorSpace===ti?null:le.getPrimaries(y.colorSpace),Tt=y.colorSpace===ti||vt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let jt=y.isCompressedTexture||y.image[0].isCompressedTexture,ut=y.image[0]&&y.image[0].isDataTexture,Nt=[];for(let rt=0;rt<6;rt++)!jt&&!ut?Nt[rt]=x(y.image[rt],!0,s.maxCubemapSize):Nt[rt]=ut?y.image[rt].image:y.image[rt],Nt[rt]=Vt(y,Nt[rt]);let Xt=Nt[0],Kt=r.convert(y.format,y.colorSpace),Ft=r.convert(y.type),ae=M(y.internalFormat,Kt,Ft,y.colorSpace),Zt=y.isVideoTexture!==!0,ge=tt.__version===void 0||Y===!0,N=st.dataReady,Et=F(y,Xt);Gt(i.TEXTURE_CUBE_MAP,y);let K;if(jt){Zt&&ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,ae,Xt.width,Xt.height);for(let rt=0;rt<6;rt++){K=Nt[rt].mipmaps;for(let Dt=0;Dt<K.length;Dt++){let Rt=K[Dt];y.format!==gn?Kt!==null?Zt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Dt,0,0,Rt.width,Rt.height,Kt,Rt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Dt,ae,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Dt,0,0,Rt.width,Rt.height,Kt,Ft,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Dt,ae,Rt.width,Rt.height,0,Kt,Ft,Rt.data)}}}else{if(K=y.mipmaps,Zt&&ge){K.length>0&&Et++;let rt=At(Nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,ae,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(ut){Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Nt[rt].width,Nt[rt].height,Kt,Ft,Nt[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,ae,Nt[rt].width,Nt[rt].height,0,Kt,Ft,Nt[rt].data);for(let Dt=0;Dt<K.length;Dt++){let Yt=K[Dt].image[rt].image;Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Dt+1,0,0,Yt.width,Yt.height,Kt,Ft,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Dt+1,ae,Yt.width,Yt.height,0,Kt,Ft,Yt.data)}}else{Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Kt,Ft,Nt[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,ae,Kt,Ft,Nt[rt]);for(let Dt=0;Dt<K.length;Dt++){let Rt=K[Dt];Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Dt+1,0,0,Kt,Ft,Rt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Dt+1,ae,Kt,Ft,Rt.image[rt])}}}m(y)&&f(i.TEXTURE_CUBE_MAP),tt.__version=st.version,y.onUpdate&&y.onUpdate(y)}_.__version=y.version}function Lt(_,y,z,Y,st,tt){let vt=r.convert(z.format,z.colorSpace),Mt=r.convert(z.type),Tt=M(z.internalFormat,vt,Mt,z.colorSpace),jt=n.get(y),ut=n.get(z);if(ut.__renderTarget=y,!jt.__hasExternalTextures){let Nt=Math.max(1,y.width>>tt),Xt=Math.max(1,y.height>>tt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,tt,Tt,Nt,Xt,y.depth,0,vt,Mt,null):e.texImage2D(st,tt,Tt,Nt,Xt,0,vt,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,_),_t(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,st,ut.__webglTexture,0,lt(y)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,st,ut.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(_,y,z){if(i.bindRenderbuffer(i.RENDERBUFFER,_),y.depthBuffer){let Y=y.depthTexture,st=Y&&Y.isDepthTexture?Y.type:null,tt=A(y.stencilBuffer,st),vt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=lt(y);_t(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,tt,y.width,y.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,tt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,tt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,_)}else{let Y=y.textures;for(let st=0;st<Y.length;st++){let tt=Y[st],vt=r.convert(tt.format,tt.colorSpace),Mt=r.convert(tt.type),Tt=M(tt.internalFormat,vt,Mt,tt.colorSpace),jt=lt(y);z&&_t(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,Tt,y.width,y.height):_t(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,Tt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function j(_,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,_),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(y.depthTexture);Y.__renderTarget=y,(!Y.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),$(y.depthTexture,0);let st=Y.__webglTexture,tt=lt(y);if(y.depthTexture.format===ss)_t(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(y.depthTexture.format===us)_t(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function dt(_){let y=n.get(_),z=_.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==_.depthTexture){let Y=_.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Y){let st=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Y.removeEventListener("dispose",st)};Y.addEventListener("dispose",st),y.__depthDisposeCallback=st}y.__boundDepthTexture=Y}if(_.depthTexture&&!y.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");j(y.__webglFramebuffer,_)}else if(z){y.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Y]),y.__webglDepthbuffer[Y]===void 0)y.__webglDepthbuffer[Y]=i.createRenderbuffer(),pt(y.__webglDepthbuffer[Y],_,!1);else{let st=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=y.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),pt(y.__webglDepthbuffer,_,!1);else{let Y=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(_,y,z){let Y=n.get(_);y!==void 0&&Lt(Y.__webglFramebuffer,_,_.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&dt(_)}function xt(_){let y=_.texture,z=n.get(_),Y=n.get(y);_.addEventListener("dispose",P);let st=_.textures,tt=_.isWebGLCubeRenderTarget===!0,vt=st.length>1;if(vt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=y.version,a.memory.textures++),tt){z.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer[Mt]=[];for(let Tt=0;Tt<y.mipmaps.length;Tt++)z.__webglFramebuffer[Mt][Tt]=i.createFramebuffer()}else z.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer=[];for(let Mt=0;Mt<y.mipmaps.length;Mt++)z.__webglFramebuffer[Mt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(vt)for(let Mt=0,Tt=st.length;Mt<Tt;Mt++){let jt=n.get(st[Mt]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),a.memory.textures++)}if(_.samples>0&&_t(_)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Mt=0;Mt<st.length;Mt++){let Tt=st[Mt];z.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[Mt]);let jt=r.convert(Tt.format,Tt.colorSpace),ut=r.convert(Tt.type),Nt=M(Tt.internalFormat,jt,ut,Tt.colorSpace,_.isXRRenderTarget===!0),Xt=lt(_);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,Nt,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,z.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),_.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(z.__webglDepthRenderbuffer,_,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,y);for(let Mt=0;Mt<6;Mt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Tt=0;Tt<y.mipmaps.length;Tt++)Lt(z.__webglFramebuffer[Mt][Tt],_,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Tt);else Lt(z.__webglFramebuffer[Mt],_,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);m(y)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let Mt=0,Tt=st.length;Mt<Tt;Mt++){let jt=st[Mt],ut=n.get(jt);e.bindTexture(i.TEXTURE_2D,ut.__webglTexture),Gt(i.TEXTURE_2D,jt),Lt(z.__webglFramebuffer,_,jt,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,0),m(jt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(Mt=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,Y.__webglTexture),Gt(Mt,y),y.mipmaps&&y.mipmaps.length>0)for(let Tt=0;Tt<y.mipmaps.length;Tt++)Lt(z.__webglFramebuffer[Tt],_,y,i.COLOR_ATTACHMENT0,Mt,Tt);else Lt(z.__webglFramebuffer,_,y,i.COLOR_ATTACHMENT0,Mt,0);m(y)&&f(Mt),e.unbindTexture()}_.depthBuffer&&dt(_)}function J(_){let y=_.textures;for(let z=0,Y=y.length;z<Y;z++){let st=y[z];if(m(st)){let tt=w(_),vt=n.get(st).__webglTexture;e.bindTexture(tt,vt),f(tt),e.unbindTexture()}}}let it=[],T=[];function Ut(_){if(_.samples>0){if(_t(_)===!1){let y=_.textures,z=_.width,Y=_.height,st=i.COLOR_BUFFER_BIT,tt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(_),Mt=y.length>1;if(Mt)for(let Tt=0;Tt<y.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Tt=0;Tt<y.length;Tt++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Tt]);let jt=n.get(y[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,jt,0)}i.blitFramebuffer(0,0,z,Y,0,0,z,Y,st,i.NEAREST),l===!0&&(it.length=0,T.length=0,it.push(i.COLOR_ATTACHMENT0+Tt),_.depthBuffer&&_.resolveDepthBuffer===!1&&(it.push(tt),T.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,T)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let Tt=0;Tt<y.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Tt]);let jt=n.get(y[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.resolveDepthBuffer===!1&&l){let y=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function lt(_){return Math.min(s.maxSamples,_.samples)}function _t(_){let y=n.get(_);return _.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function gt(_){let y=a.render.frame;h.get(_)!==y&&(h.set(_,y),_.update())}function Vt(_,y){let z=_.colorSpace,Y=_.format,st=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||z!==ys&&z!==ti&&(le.getTransfer(z)===xe?(Y!==gn||st!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),y}function At(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(c.width=_.naturalWidth||_.width,c.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(c.width=_.displayWidth,c.height=_.displayHeight):(c.width=_.width,c.height=_.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=V,this.setTexture2D=$,this.setTexture2DArray=k,this.setTexture3D=ht,this.setTextureCube=X,this.rebindTextures=at,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=_t}function Zg(i,t){function e(n,s=ti){let r,a=le.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===Dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dh)return i.BYTE;if(n===ph)return i.SHORT;if(n===ks)return i.UNSIGNED_SHORT;if(n===Cl)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===Qs)return i.HALF_FLOAT;if(n===gh)return i.ALPHA;if(n===xh)return i.RGB;if(n===gn)return i.RGBA;if(n===vh)return i.LUMINANCE;if(n===yh)return i.LUMINANCE_ALPHA;if(n===ss)return i.DEPTH_COMPONENT;if(n===us)return i.DEPTH_STENCIL;if(n===Ll)return i.RED;if(n===Nl)return i.RED_INTEGER;if(n===Ah)return i.RG;if(n===Ul)return i.RG_INTEGER;if(n===Fl)return i.RGBA_INTEGER;if(n===Nr||n===Ur||n===Fr||n===Hr)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xo||n===vo||n===yo||n===Ao)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bo||n===Mo||n===So)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bo||n===Mo)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===So)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wo||n===_o||n===Eo||n===To||n===Po||n===Ro||n===Co||n===Do||n===Io||n===Lo||n===No||n===Uo||n===Fo||n===Ho)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_o)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Eo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===To)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Po)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ro)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Co)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Do)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Io)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===No)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ho)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Or||n===Oo||n===Bo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Or)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bh||n===zo||n===Go||n===ko)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Or)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var il=class extends Re{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ce=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yg={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&p>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Qg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$g=`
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

}`,sl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Be,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new wn({vertexShader:Qg,fragmentShader:$g,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new ze(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rl=class extends Bn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,d=null,g=null,x=new sl,m=e.getContextAttributes(),f=null,w=null,M=[],A=[],F=new ct,E=null,P=new Re;P.viewport=new ve;let L=new Re;L.viewport=new ve;let S=[P,L],v=new il,R=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ft=M[Q];return ft===void 0&&(ft=new Bs,M[Q]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Q){let ft=M[Q];return ft===void 0&&(ft=new Bs,M[Q]=ft),ft.getGripSpace()},this.getHand=function(Q){let ft=M[Q];return ft===void 0&&(ft=new Bs,M[Q]=ft),ft.getHandSpace()};function O(Q){let ft=A.indexOf(Q.inputSource);if(ft===-1)return;let Lt=M[ft];Lt!==void 0&&(Lt.update(Q.inputSource,Q.frame,c||a),Lt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function B(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",$);for(let Q=0;Q<M.length;Q++){let ft=A[Q];ft!==null&&(A[Q]=null,M[Q].disconnect(ft))}R=null,V=null,x.reset(),t.setRenderTarget(f),d=null,p=null,u=null,s=null,w=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",B),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(F),s.renderState.layers===void 0){let ft={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new zn(d.framebufferWidth,d.framebufferHeight,{format:gn,type:On,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ft=null,Lt=null,pt=null;m.depth&&(pt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=m.stencil?us:ss,Lt=m.stencil?hs:Mi);let j={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=new XRWebGLBinding(s,e),p=u.createProjectionLayer(j),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),w=new zn(p.textureWidth,p.textureHeight,{format:gn,type:On,depthTexture:new Zr(p.textureWidth,p.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function $(Q){for(let ft=0;ft<Q.removed.length;ft++){let Lt=Q.removed[ft],pt=A.indexOf(Lt);pt>=0&&(A[pt]=null,M[pt].disconnect(Lt))}for(let ft=0;ft<Q.added.length;ft++){let Lt=Q.added[ft],pt=A.indexOf(Lt);if(pt===-1){for(let dt=0;dt<M.length;dt++)if(dt>=A.length){A.push(Lt),pt=dt;break}else if(A[dt]===null){A[dt]=Lt,pt=dt;break}if(pt===-1)break}let j=M[pt];j&&j.connect(Lt)}}let k=new C,ht=new C;function X(Q,ft,Lt){k.setFromMatrixPosition(ft.matrixWorld),ht.setFromMatrixPosition(Lt.matrixWorld);let pt=k.distanceTo(ht),j=ft.projectionMatrix.elements,dt=Lt.projectionMatrix.elements,at=j[14]/(j[10]-1),xt=j[14]/(j[10]+1),J=(j[9]+1)/j[5],it=(j[9]-1)/j[5],T=(j[8]-1)/j[0],Ut=(dt[8]+1)/dt[0],lt=at*T,_t=at*Ut,gt=pt/(-T+Ut),Vt=gt*-T;if(ft.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Vt),Q.translateZ(gt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),j[10]===-1)Q.projectionMatrix.copy(ft.projectionMatrix),Q.projectionMatrixInverse.copy(ft.projectionMatrixInverse);else{let At=at+gt,_=xt+gt,y=lt-Vt,z=_t+(pt-Vt),Y=J*xt/_*At,st=it*xt/_*At;Q.projectionMatrix.makePerspective(y,z,Y,st,At,_),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function yt(Q,ft){ft===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ft.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ft=Q.near,Lt=Q.far;x.texture!==null&&(x.depthNear>0&&(ft=x.depthNear),x.depthFar>0&&(Lt=x.depthFar)),v.near=L.near=P.near=ft,v.far=L.far=P.far=Lt,(R!==v.near||V!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),R=v.near,V=v.far),P.layers.mask=Q.layers.mask|2,L.layers.mask=Q.layers.mask|4,v.layers.mask=P.layers.mask|L.layers.mask;let pt=Q.parent,j=v.cameras;yt(v,pt);for(let dt=0;dt<j.length;dt++)yt(j[dt],pt);j.length===2?X(v,P,L):v.projectionMatrix.copy(P.projectionMatrix),St(Q,v,pt)};function St(Q,ft,Lt){Lt===null?Q.matrix.copy(ft.matrixWorld):(Q.matrix.copy(Lt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ft.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ft.projectionMatrix),Q.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Vs*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(Q){l=Q,p!==null&&(p.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let Ct=null;function Gt(Q,ft){if(h=ft.getViewerPose(c||a),g=ft,h!==null){let Lt=h.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let pt=!1;Lt.length!==v.cameras.length&&(v.cameras.length=0,pt=!0);for(let dt=0;dt<Lt.length;dt++){let at=Lt[dt],xt=null;if(d!==null)xt=d.getViewport(at);else{let it=u.getViewSubImage(p,at);xt=it.viewport,dt===0&&(t.setRenderTargetTextures(w,it.colorTexture,p.ignoreDepthValues?void 0:it.depthStencilTexture),t.setRenderTarget(w))}let J=S[dt];J===void 0&&(J=new Re,J.layers.enable(dt),J.viewport=new ve,S[dt]=J),J.matrix.fromArray(at.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(at.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(xt.x,xt.y,xt.width,xt.height),dt===0&&(v.matrix.copy(J.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),pt===!0&&v.cameras.push(J)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")){let dt=u.getDepthInformation(Lt[0]);dt&&dt.isValid&&dt.texture&&x.init(t,dt,s.renderState)}}for(let Lt=0;Lt<M.length;Lt++){let pt=A[Lt],j=M[Lt];pt!==null&&j!==void 0&&j.update(pt,ft,c||a)}Ct&&Ct(Q,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),g=null}let se=new Ph;se.setAnimationLoop(Gt),this.setAnimationLoop=function(Q){Ct=Q},this.dispose=function(){}}},mi=new Sn,t0=new ce;function e0(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Th(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,M,A){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),p(m,f),f.isMeshPhysicalMaterial&&d(m,f,A)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,w,M):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Oe&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Oe&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=t.get(f),M=w.envMap,A=w.envMapRotation;M&&(m.envMap.value=M,mi.copy(A),mi.x*=-1,mi.y*=-1,mi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),m.envMapRotation.value.setFromMatrix4(t0.makeRotationFromEuler(mi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,w,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=M*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function d(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Oe&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let w=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function n0(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,M){let A=M.program;n.uniformBlockBinding(w,A)}function c(w,M){let A=s[w.id];A===void 0&&(g(w),A=h(w),s[w.id]=A,w.addEventListener("dispose",m));let F=M.program;n.updateUBOMapping(w,F);let E=t.render.frame;r[w.id]!==E&&(p(w),r[w.id]=E)}function h(w){let M=u();w.__bindingPointIndex=M;let A=i.createBuffer(),F=w.__size,E=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,F,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,A),A}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(w){let M=s[w.id],A=w.uniforms,F=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,P=A.length;E<P;E++){let L=Array.isArray(A[E])?A[E]:[A[E]];for(let S=0,v=L.length;S<v;S++){let R=L[S];if(d(R,E,S,F)===!0){let V=R.__offset,O=Array.isArray(R.value)?R.value:[R.value],B=0;for(let $=0;$<O.length;$++){let k=O[$],ht=x(k);typeof k=="number"||typeof k=="boolean"?(R.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,V+B,R.__data)):k.isMatrix3?(R.__data[0]=k.elements[0],R.__data[1]=k.elements[1],R.__data[2]=k.elements[2],R.__data[3]=0,R.__data[4]=k.elements[3],R.__data[5]=k.elements[4],R.__data[6]=k.elements[5],R.__data[7]=0,R.__data[8]=k.elements[6],R.__data[9]=k.elements[7],R.__data[10]=k.elements[8],R.__data[11]=0):(k.toArray(R.__data,B),B+=ht.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,M,A,F){let E=w.value,P=M+"_"+A;if(F[P]===void 0)return typeof E=="number"||typeof E=="boolean"?F[P]=E:F[P]=E.clone(),!0;{let L=F[P];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return F[P]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function g(w){let M=w.uniforms,A=0,F=16;for(let P=0,L=M.length;P<L;P++){let S=Array.isArray(M[P])?M[P]:[M[P]];for(let v=0,R=S.length;v<R;v++){let V=S[v],O=Array.isArray(V.value)?V.value:[V.value];for(let B=0,$=O.length;B<$;B++){let k=O[B],ht=x(k),X=A%F,yt=X%ht.boundary,St=X+yt;A+=yt,St!==0&&F-St<ht.storage&&(A+=F-St),V.__data=new Float32Array(ht.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=A,A+=ht.storage}}}let E=A%F;return E>0&&(A+=F-E),w.__size=A,w.__cache={},this}function x(w){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function m(w){let M=w.target;M.removeEventListener("dispose",m);let A=a.indexOf(M.__bindingPointIndex);a.splice(A,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var ri=class{constructor(t={}){let{canvas:e=af(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,w=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ee,this.toneMapping=ni,this.toneMappingExposure=1;let A=this,F=!1,E=0,P=0,L=null,S=-1,v=null,R=new ve,V=new ve,O=null,B=new te(0),$=0,k=e.width,ht=e.height,X=1,yt=null,St=null,Ct=new ve(0,0,k,ht),Gt=new ve(0,0,k,ht),se=!1,Q=new Xs,ft=!1,Lt=!1,pt=new ce,j=new ce,dt=new C,at=new ve,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function it(){return L===null?X:1}let T=n;function Ut(b,I){return e.getContext(b,I)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Rl}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),T===null){let I="webgl2";if(T=Ut(I,b),T===null)throw Ut(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let lt,_t,gt,Vt,At,_,y,z,Y,st,tt,vt,Mt,Tt,jt,ut,Nt,Xt,Kt,Ft,ae,Zt,ge,N;function Et(){lt=new vm(T),lt.init(),Zt=new Zg(T,lt),_t=new fm(T,lt,t,Zt),gt=new Kg(T,lt),_t.reverseDepthBuffer&&p&&gt.buffers.depth.setReversed(!0),Vt=new bm(T),At=new Ng,_=new Jg(T,lt,gt,At,_t,Zt,Vt),y=new pm(A),z=new xm(A),Y=new Pf(T),ge=new hm(T,Y),st=new ym(T,Y,Vt,ge),tt=new Sm(T,st,Y,Vt),Kt=new Mm(T,_t,_),ut=new dm(At),vt=new Lg(A,y,z,lt,_t,ge,ut),Mt=new e0(A,At),Tt=new Fg,jt=new kg(lt),Xt=new cm(A,y,z,gt,tt,d,l),Nt=new Xg(A,tt,_t),N=new n0(T,Vt,_t,gt),Ft=new um(T,lt,Vt),ae=new Am(T,lt,Vt),Vt.programs=vt.programs,A.capabilities=_t,A.extensions=lt,A.properties=At,A.renderLists=Tt,A.shadowMap=Nt,A.state=gt,A.info=Vt}Et();let K=new rl(A,T);this.xr=K,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let b=lt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=lt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(b){b!==void 0&&(X=b,this.setSize(k,ht,!1))},this.getSize=function(b){return b.set(k,ht)},this.setSize=function(b,I,H=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=b,ht=I,e.width=Math.floor(b*X),e.height=Math.floor(I*X),H===!0&&(e.style.width=b+"px",e.style.height=I+"px"),this.setViewport(0,0,b,I)},this.getDrawingBufferSize=function(b){return b.set(k*X,ht*X).floor()},this.setDrawingBufferSize=function(b,I,H){k=b,ht=I,X=H,e.width=Math.floor(b*H),e.height=Math.floor(I*H),this.setViewport(0,0,b,I)},this.getCurrentViewport=function(b){return b.copy(R)},this.getViewport=function(b){return b.copy(Ct)},this.setViewport=function(b,I,H,G){b.isVector4?Ct.set(b.x,b.y,b.z,b.w):Ct.set(b,I,H,G),gt.viewport(R.copy(Ct).multiplyScalar(X).round())},this.getScissor=function(b){return b.copy(Gt)},this.setScissor=function(b,I,H,G){b.isVector4?Gt.set(b.x,b.y,b.z,b.w):Gt.set(b,I,H,G),gt.scissor(V.copy(Gt).multiplyScalar(X).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(b){gt.setScissorTest(se=b)},this.setOpaqueSort=function(b){yt=b},this.setTransparentSort=function(b){St=b},this.getClearColor=function(b){return b.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor.apply(Xt,arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha.apply(Xt,arguments)},this.clear=function(b=!0,I=!0,H=!0){let G=0;if(b){let U=!1;if(L!==null){let mt=L.texture.format;U=mt===Fl||mt===Ul||mt===Nl}if(U){let mt=L.texture.type,Pt=mt===On||mt===Mi||mt===ks||mt===hs||mt===Dl||mt===Il,nt=Xt.getClearColor(),ot=Xt.getClearAlpha(),Bt=nt.r,Wt=nt.g,It=nt.b;Pt?(g[0]=Bt,g[1]=Wt,g[2]=It,g[3]=ot,T.clearBufferuiv(T.COLOR,0,g)):(x[0]=Bt,x[1]=Wt,x[2]=It,x[3]=ot,T.clearBufferiv(T.COLOR,0,x))}else G|=T.COLOR_BUFFER_BIT}I&&(G|=T.DEPTH_BUFFER_BIT),H&&(G|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Tt.dispose(),jt.dispose(),At.dispose(),y.dispose(),z.dispose(),tt.dispose(),ge.dispose(),N.dispose(),vt.dispose(),K.dispose(),K.removeEventListener("sessionstart",ws),K.removeEventListener("sessionend",Fi),vn.stop()};function rt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let b=Vt.autoReset,I=Nt.enabled,H=Nt.autoUpdate,G=Nt.needsUpdate,U=Nt.type;Et(),Vt.autoReset=b,Nt.enabled=I,Nt.autoUpdate=H,Nt.needsUpdate=G,Nt.type=U}function Rt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Yt(b){let I=b.target;I.removeEventListener("dispose",Yt),Ae(I)}function Ae(b){_e(b),At.remove(b)}function _e(b){let I=At.get(b).programs;I!==void 0&&(I.forEach(function(H){vt.releaseProgram(H)}),b.isShaderMaterial&&vt.releaseShaderCache(b))}this.renderBufferDirect=function(b,I,H,G,U,mt){I===null&&(I=xt);let Pt=U.isMesh&&U.matrixWorld.determinant()<0,nt=Ht(b,I,H,G,U);gt.setMaterial(G,Pt);let ot=H.index,Bt=1;if(G.wireframe===!0){if(ot=st.getWireframeAttribute(H),ot===void 0)return;Bt=2}let Wt=H.drawRange,It=H.attributes.position,Qt=Wt.start*Bt,oe=(Wt.start+Wt.count)*Bt;mt!==null&&(Qt=Math.max(Qt,mt.start*Bt),oe=Math.min(oe,(mt.start+mt.count)*Bt)),ot!==null?(Qt=Math.max(Qt,0),oe=Math.min(oe,ot.count)):It!=null&&(Qt=Math.max(Qt,0),oe=Math.min(oe,It.count));let Jt=oe-Qt;if(Jt<0||Jt===1/0)return;ge.setup(U,G,nt,H,ot);let Me,ee=Ft;if(ot!==null&&(Me=Y.get(ot),ee=ae,ee.setIndex(Me)),U.isMesh)G.wireframe===!0?(gt.setLineWidth(G.wireframeLinewidth*it()),ee.setMode(T.LINES)):ee.setMode(T.TRIANGLES);else if(U.isLine){let kt=G.linewidth;kt===void 0&&(kt=1),gt.setLineWidth(kt*it()),U.isLineSegments?ee.setMode(T.LINES):U.isLineLoop?ee.setMode(T.LINE_LOOP):ee.setMode(T.LINE_STRIP)}else U.isPoints?ee.setMode(T.POINTS):U.isSprite&&ee.setMode(T.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ee.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))ee.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let kt=U._multiDrawStarts,Rn=U._multiDrawCounts,me=U._multiDrawCount,hn=ot?Y.get(ot).bytesPerElement:1,Oi=At.get(G).currentProgram.getUniforms();for(let $e=0;$e<me;$e++)Oi.setValue(T,"_gl_DrawID",$e),ee.render(kt[$e]/hn,Rn[$e])}else if(U.isInstancedMesh)ee.renderInstances(Qt,Jt,U.count);else if(H.isInstancedBufferGeometry){let kt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Rn=Math.min(H.instanceCount,kt);ee.renderInstances(Qt,Jt,Rn)}else ee.render(Qt,Jt)};function he(b,I,H){b.transparent===!0&&b.side===mn&&b.forceSinglePass===!1?(b.side=Oe,b.needsUpdate=!0,et(b,I,H),b.side=si,b.needsUpdate=!0,et(b,I,H),b.side=mn):et(b,I,H)}this.compile=function(b,I,H=null){H===null&&(H=b),f=jt.get(H),f.init(I),M.push(f),H.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),b!==H&&b.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),f.setupLights();let G=new Set;return b.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let mt=U.material;if(mt)if(Array.isArray(mt))for(let Pt=0;Pt<mt.length;Pt++){let nt=mt[Pt];he(nt,H,U),G.add(nt)}else he(mt,H,U),G.add(mt)}),M.pop(),f=null,G},this.compileAsync=function(b,I,H=null){let G=this.compile(b,I,H);return new Promise(U=>{function mt(){if(G.forEach(function(Pt){At.get(Pt).currentProgram.isReady()&&G.delete(Pt)}),G.size===0){U(b);return}setTimeout(mt,10)}lt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Ke=null;function rn(b){Ke&&Ke(b)}function ws(){vn.stop()}function Fi(){vn.start()}let vn=new Ph;vn.setAnimationLoop(rn),typeof self<"u"&&vn.setContext(self),this.setAnimationLoop=function(b){Ke=b,K.setAnimationLoop(b),b===null?vn.stop():vn.start()},K.addEventListener("sessionstart",ws),K.addEventListener("sessionend",Fi),this.render=function(b,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(I),I=K.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,I,L),f=jt.get(b,M.length),f.init(I),M.push(f),j.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),Q.setFromProjectionMatrix(j),Lt=this.localClippingEnabled,ft=ut.init(this.clippingPlanes,Lt),m=Tt.get(b,w.length),m.init(),w.push(m),K.enabled===!0&&K.isPresenting===!0){let mt=A.xr.getDepthSensingMesh();mt!==null&&Hi(mt,I,-1/0,A.sortObjects)}Hi(b,I,0,A.sortObjects),m.finish(),A.sortObjects===!0&&m.sort(yt,St),J=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,J&&Xt.addToRenderList(m,b),this.info.render.frame++,ft===!0&&ut.beginShadows();let H=f.state.shadowsArray;Nt.render(H,b,I),ft===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,U=m.transmissive;if(f.setupLights(),I.isArrayCamera){let mt=I.cameras;if(U.length>0)for(let Pt=0,nt=mt.length;Pt<nt;Pt++){let ot=mt[Pt];D(G,U,b,ot)}J&&Xt.render(b);for(let Pt=0,nt=mt.length;Pt<nt;Pt++){let ot=mt[Pt];_s(m,b,ot,ot.viewport)}}else U.length>0&&D(G,U,b,I),J&&Xt.render(b),_s(m,b,I);L!==null&&(_.updateMultisampleRenderTarget(L),_.updateRenderTargetMipmap(L)),b.isScene===!0&&b.onAfterRender(A,b,I),ge.resetDefaultState(),S=-1,v=null,M.pop(),M.length>0?(f=M[M.length-1],ft===!0&&ut.setGlobalState(A.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Hi(b,I,H,G){if(b.visible===!1)return;if(b.layers.test(I.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(I);else if(b.isLight)f.pushLight(b),b.castShadow&&f.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Q.intersectsSprite(b)){G&&at.setFromMatrixPosition(b.matrixWorld).applyMatrix4(j);let Pt=tt.update(b),nt=b.material;nt.visible&&m.push(b,Pt,nt,H,at.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Q.intersectsObject(b))){let Pt=tt.update(b),nt=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),at.copy(b.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),at.copy(Pt.boundingSphere.center)),at.applyMatrix4(b.matrixWorld).applyMatrix4(j)),Array.isArray(nt)){let ot=Pt.groups;for(let Bt=0,Wt=ot.length;Bt<Wt;Bt++){let It=ot[Bt],Qt=nt[It.materialIndex];Qt&&Qt.visible&&m.push(b,Pt,Qt,H,at.z,It)}}else nt.visible&&m.push(b,Pt,nt,H,at.z,null)}}let mt=b.children;for(let Pt=0,nt=mt.length;Pt<nt;Pt++)Hi(mt[Pt],I,H,G)}function _s(b,I,H,G){let U=b.opaque,mt=b.transmissive,Pt=b.transparent;f.setupLightsView(H),ft===!0&&ut.setGlobalState(A.clippingPlanes,H),G&&gt.viewport(R.copy(G)),U.length>0&&W(U,I,H),mt.length>0&&W(mt,I,H),Pt.length>0&&W(Pt,I,H),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function D(b,I,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[G.id]===void 0&&(f.state.transmissionRenderTarget[G.id]=new zn(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Qs:On,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let mt=f.state.transmissionRenderTarget[G.id],Pt=G.viewport||R;mt.setSize(Pt.z,Pt.w);let nt=A.getRenderTarget();A.setRenderTarget(mt),A.getClearColor(B),$=A.getClearAlpha(),$<1&&A.setClearColor(16777215,.5),A.clear(),J&&Xt.render(H);let ot=A.toneMapping;A.toneMapping=ni;let Bt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),f.setupLightsView(G),ft===!0&&ut.setGlobalState(A.clippingPlanes,G),W(b,H,G),_.updateMultisampleRenderTarget(mt),_.updateRenderTargetMipmap(mt),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let It=0,Qt=I.length;It<Qt;It++){let oe=I[It],Jt=oe.object,Me=oe.geometry,ee=oe.material,kt=oe.group;if(ee.side===mn&&Jt.layers.test(G.layers)){let Rn=ee.side;ee.side=Oe,ee.needsUpdate=!0,q(Jt,H,G,Me,ee,kt),ee.side=Rn,ee.needsUpdate=!0,Wt=!0}}Wt===!0&&(_.updateMultisampleRenderTarget(mt),_.updateRenderTargetMipmap(mt))}A.setRenderTarget(nt),A.setClearColor(B,$),Bt!==void 0&&(G.viewport=Bt),A.toneMapping=ot}function W(b,I,H){let G=I.isScene===!0?I.overrideMaterial:null;for(let U=0,mt=b.length;U<mt;U++){let Pt=b[U],nt=Pt.object,ot=Pt.geometry,Bt=G===null?Pt.material:G,Wt=Pt.group;nt.layers.test(H.layers)&&q(nt,I,H,ot,Bt,Wt)}}function q(b,I,H,G,U,mt){b.onBeforeRender(A,I,H,G,U,mt),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),U.onBeforeRender(A,I,H,G,b,mt),U.transparent===!0&&U.side===mn&&U.forceSinglePass===!1?(U.side=Oe,U.needsUpdate=!0,A.renderBufferDirect(H,I,G,U,b,mt),U.side=si,U.needsUpdate=!0,A.renderBufferDirect(H,I,G,U,b,mt),U.side=mn):A.renderBufferDirect(H,I,G,U,b,mt),b.onAfterRender(A,I,H,G,U,mt)}function et(b,I,H){I.isScene!==!0&&(I=xt);let G=At.get(b),U=f.state.lights,mt=f.state.shadowsArray,Pt=U.state.version,nt=vt.getParameters(b,U.state,mt,I,H),ot=vt.getProgramCacheKey(nt),Bt=G.programs;G.environment=b.isMeshStandardMaterial?I.environment:null,G.fog=I.fog,G.envMap=(b.isMeshStandardMaterial?z:y).get(b.envMap||G.environment),G.envMapRotation=G.environment!==null&&b.envMap===null?I.environmentRotation:b.envMapRotation,Bt===void 0&&(b.addEventListener("dispose",Yt),Bt=new Map,G.programs=Bt);let Wt=Bt.get(ot);if(Wt!==void 0){if(G.currentProgram===Wt&&G.lightsStateVersion===Pt)return Ot(b,nt),Wt}else nt.uniforms=vt.getUniforms(b),b.onBeforeCompile(nt,A),Wt=vt.acquireProgram(nt,ot),Bt.set(ot,Wt),G.uniforms=nt.uniforms;let It=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(It.clippingPlanes=ut.uniform),Ot(b,nt),G.needsLights=qt(b),G.lightsStateVersion=Pt,G.needsLights&&(It.ambientLightColor.value=U.state.ambient,It.lightProbe.value=U.state.probe,It.directionalLights.value=U.state.directional,It.directionalLightShadows.value=U.state.directionalShadow,It.spotLights.value=U.state.spot,It.spotLightShadows.value=U.state.spotShadow,It.rectAreaLights.value=U.state.rectArea,It.ltc_1.value=U.state.rectAreaLTC1,It.ltc_2.value=U.state.rectAreaLTC2,It.pointLights.value=U.state.point,It.pointLightShadows.value=U.state.pointShadow,It.hemisphereLights.value=U.state.hemi,It.directionalShadowMap.value=U.state.directionalShadowMap,It.directionalShadowMatrix.value=U.state.directionalShadowMatrix,It.spotShadowMap.value=U.state.spotShadowMap,It.spotLightMatrix.value=U.state.spotLightMatrix,It.spotLightMap.value=U.state.spotLightMap,It.pointShadowMap.value=U.state.pointShadowMap,It.pointShadowMatrix.value=U.state.pointShadowMatrix),G.currentProgram=Wt,G.uniformsList=null,Wt}function bt(b){if(b.uniformsList===null){let I=b.currentProgram.getUniforms();b.uniformsList=as.seqWithValue(I.seq,b.uniforms)}return b.uniformsList}function Ot(b,I){let H=At.get(b);H.outputColorSpace=I.outputColorSpace,H.batching=I.batching,H.batchingColor=I.batchingColor,H.instancing=I.instancing,H.instancingColor=I.instancingColor,H.instancingMorph=I.instancingMorph,H.skinning=I.skinning,H.morphTargets=I.morphTargets,H.morphNormals=I.morphNormals,H.morphColors=I.morphColors,H.morphTargetsCount=I.morphTargetsCount,H.numClippingPlanes=I.numClippingPlanes,H.numIntersection=I.numClipIntersection,H.vertexAlphas=I.vertexAlphas,H.vertexTangents=I.vertexTangents,H.toneMapping=I.toneMapping}function Ht(b,I,H,G,U){I.isScene!==!0&&(I=xt),_.resetTextureUnits();let mt=I.fog,Pt=G.isMeshStandardMaterial?I.environment:null,nt=L===null?A.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ys,ot=(G.isMeshStandardMaterial?z:y).get(G.envMap||Pt),Bt=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Wt=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),It=!!H.morphAttributes.position,Qt=!!H.morphAttributes.normal,oe=!!H.morphAttributes.color,Jt=ni;G.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Jt=A.toneMapping);let Me=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ee=Me!==void 0?Me.length:0,kt=At.get(G),Rn=f.state.lights;if(ft===!0&&(Lt===!0||b!==v)){let an=b===v&&G.id===S;ut.setState(G,b,an)}let me=!1;G.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Rn.state.version||kt.outputColorSpace!==nt||U.isBatchedMesh&&kt.batching===!1||!U.isBatchedMesh&&kt.batching===!0||U.isBatchedMesh&&kt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&kt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&kt.instancing===!1||!U.isInstancedMesh&&kt.instancing===!0||U.isSkinnedMesh&&kt.skinning===!1||!U.isSkinnedMesh&&kt.skinning===!0||U.isInstancedMesh&&kt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&kt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&kt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&kt.instancingMorph===!1&&U.morphTexture!==null||kt.envMap!==ot||G.fog===!0&&kt.fog!==mt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ut.numPlanes||kt.numIntersection!==ut.numIntersection)||kt.vertexAlphas!==Bt||kt.vertexTangents!==Wt||kt.morphTargets!==It||kt.morphNormals!==Qt||kt.morphColors!==oe||kt.toneMapping!==Jt||kt.morphTargetsCount!==ee)&&(me=!0):(me=!0,kt.__version=G.version);let hn=kt.currentProgram;me===!0&&(hn=et(G,I,U));let Oi=!1,$e=!1,Es=!1,be=hn.getUniforms(),yn=kt.uniforms;if(gt.useProgram(hn.program)&&(Oi=!0,$e=!0,Es=!0),G.id!==S&&(S=G.id,$e=!0),Oi||v!==b){gt.buffers.depth.getReversed()?(pt.copy(b.projectionMatrix),lf(pt),cf(pt),be.setValue(T,"projectionMatrix",pt)):be.setValue(T,"projectionMatrix",b.projectionMatrix),be.setValue(T,"viewMatrix",b.matrixWorldInverse);let jn=be.map.cameraPosition;jn!==void 0&&jn.setValue(T,dt.setFromMatrixPosition(b.matrixWorld)),_t.logarithmicDepthBuffer&&be.setValue(T,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&be.setValue(T,"isOrthographic",b.isOrthographicCamera===!0),v!==b&&(v=b,$e=!0,Es=!0)}if(U.isSkinnedMesh){be.setOptional(T,U,"bindMatrix"),be.setOptional(T,U,"bindMatrixInverse");let an=U.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),be.setValue(T,"boneTexture",an.boneTexture,_))}U.isBatchedMesh&&(be.setOptional(T,U,"batchingTexture"),be.setValue(T,"batchingTexture",U._matricesTexture,_),be.setOptional(T,U,"batchingIdTexture"),be.setValue(T,"batchingIdTexture",U._indirectTexture,_),be.setOptional(T,U,"batchingColorTexture"),U._colorsTexture!==null&&be.setValue(T,"batchingColorTexture",U._colorsTexture,_));let Ts=H.morphAttributes;if((Ts.position!==void 0||Ts.normal!==void 0||Ts.color!==void 0)&&Kt.update(U,H,hn),($e||kt.receiveShadow!==U.receiveShadow)&&(kt.receiveShadow=U.receiveShadow,be.setValue(T,"receiveShadow",U.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(yn.envMap.value=ot,yn.flipEnvMap.value=ot.isCubeTexture&&ot.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&I.environment!==null&&(yn.envMapIntensity.value=I.environmentIntensity),$e&&(be.setValue(T,"toneMappingExposure",A.toneMappingExposure),kt.needsLights&&zt(yn,Es),mt&&G.fog===!0&&Mt.refreshFogUniforms(yn,mt),Mt.refreshMaterialUniforms(yn,G,X,ht,f.state.transmissionRenderTarget[b.id]),as.upload(T,bt(kt),yn,_)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(as.upload(T,bt(kt),yn,_),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&be.setValue(T,"center",U.center),be.setValue(T,"modelViewMatrix",U.modelViewMatrix),be.setValue(T,"normalMatrix",U.normalMatrix),be.setValue(T,"modelMatrix",U.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let an=G.uniformsGroups;for(let jn=0,Kn=an.length;jn<Kn;jn++){let Ql=an[jn];N.update(Ql,hn),N.bind(Ql,hn)}}return hn}function zt(b,I){b.ambientLightColor.needsUpdate=I,b.lightProbe.needsUpdate=I,b.directionalLights.needsUpdate=I,b.directionalLightShadows.needsUpdate=I,b.pointLights.needsUpdate=I,b.pointLightShadows.needsUpdate=I,b.spotLights.needsUpdate=I,b.spotLightShadows.needsUpdate=I,b.rectAreaLights.needsUpdate=I,b.hemisphereLights.needsUpdate=I}function qt(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(b,I,H){At.get(b.texture).__webglTexture=I,At.get(b.depthTexture).__webglTexture=H;let G=At.get(b);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,I){let H=At.get(b);H.__webglFramebuffer=I,H.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(b,I=0,H=0){L=b,E=I,P=H;let G=!0,U=null,mt=!1,Pt=!1;if(b){let ot=At.get(b);if(ot.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(T.FRAMEBUFFER,null),G=!1;else if(ot.__webglFramebuffer===void 0)_.setupRenderTarget(b);else if(ot.__hasExternalTextures)_.rebindTextures(b,At.get(b.texture).__webglTexture,At.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let It=b.depthTexture;if(ot.__boundDepthTexture!==It){if(It!==null&&At.has(It)&&(b.width!==It.image.width||b.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_.setupDepthRenderbuffer(b)}}let Bt=b.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Pt=!0);let Wt=At.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Wt[I])?U=Wt[I][H]:U=Wt[I],mt=!0):b.samples>0&&_.useMultisampledRTT(b)===!1?U=At.get(b).__webglMultisampledFramebuffer:Array.isArray(Wt)?U=Wt[H]:U=Wt,R.copy(b.viewport),V.copy(b.scissor),O=b.scissorTest}else R.copy(Ct).multiplyScalar(X).floor(),V.copy(Gt).multiplyScalar(X).floor(),O=se;if(gt.bindFramebuffer(T.FRAMEBUFFER,U)&&G&&gt.drawBuffers(b,U),gt.viewport(R),gt.scissor(V),gt.setScissorTest(O),mt){let ot=At.get(b.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+I,ot.__webglTexture,H)}else if(Pt){let ot=At.get(b.texture),Bt=I||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,ot.__webglTexture,H||0,Bt)}S=-1},this.readRenderTargetPixels=function(b,I,H,G,U,mt,Pt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let nt=At.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Pt!==void 0&&(nt=nt[Pt]),nt){gt.bindFramebuffer(T.FRAMEBUFFER,nt);try{let ot=b.texture,Bt=ot.format,Wt=ot.type;if(!_t.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_t.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=b.width-G&&H>=0&&H<=b.height-U&&T.readPixels(I,H,G,U,Zt.convert(Bt),Zt.convert(Wt),mt)}finally{let ot=L!==null?At.get(L).__webglFramebuffer:null;gt.bindFramebuffer(T.FRAMEBUFFER,ot)}}},this.readRenderTargetPixelsAsync=async function(b,I,H,G,U,mt,Pt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let nt=At.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Pt!==void 0&&(nt=nt[Pt]),nt){let ot=b.texture,Bt=ot.format,Wt=ot.type;if(!_t.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_t.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=b.width-G&&H>=0&&H<=b.height-U){gt.bindFramebuffer(T.FRAMEBUFFER,nt);let It=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,It),T.bufferData(T.PIXEL_PACK_BUFFER,mt.byteLength,T.STREAM_READ),T.readPixels(I,H,G,U,Zt.convert(Bt),Zt.convert(Wt),0);let Qt=L!==null?At.get(L).__webglFramebuffer:null;gt.bindFramebuffer(T.FRAMEBUFFER,Qt);let oe=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await of(T,oe,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,It),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,mt),T.deleteBuffer(It),T.deleteSync(oe),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,I=null,H=0){b.isTexture!==!0&&(Us("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,b=arguments[1]);let G=Math.pow(2,-H),U=Math.floor(b.image.width*G),mt=Math.floor(b.image.height*G),Pt=I!==null?I.x:0,nt=I!==null?I.y:0;_.setTexture2D(b,0),T.copyTexSubImage2D(T.TEXTURE_2D,H,0,0,Pt,nt,U,mt),gt.unbindTexture()},this.copyTextureToTexture=function(b,I,H=null,G=null,U=0){b.isTexture!==!0&&(Us("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,b=arguments[1],I=arguments[2],U=arguments[3]||0,H=null);let mt,Pt,nt,ot,Bt,Wt,It,Qt,oe,Jt=b.isCompressedTexture?b.mipmaps[U]:b.image;H!==null?(mt=H.max.x-H.min.x,Pt=H.max.y-H.min.y,nt=H.isBox3?H.max.z-H.min.z:1,ot=H.min.x,Bt=H.min.y,Wt=H.isBox3?H.min.z:0):(mt=Jt.width,Pt=Jt.height,nt=Jt.depth||1,ot=0,Bt=0,Wt=0),G!==null?(It=G.x,Qt=G.y,oe=G.z):(It=0,Qt=0,oe=0);let Me=Zt.convert(I.format),ee=Zt.convert(I.type),kt;I.isData3DTexture?(_.setTexture3D(I,0),kt=T.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(_.setTexture2DArray(I,0),kt=T.TEXTURE_2D_ARRAY):(_.setTexture2D(I,0),kt=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,I.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,I.unpackAlignment);let Rn=T.getParameter(T.UNPACK_ROW_LENGTH),me=T.getParameter(T.UNPACK_IMAGE_HEIGHT),hn=T.getParameter(T.UNPACK_SKIP_PIXELS),Oi=T.getParameter(T.UNPACK_SKIP_ROWS),$e=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,Jt.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Jt.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,ot),T.pixelStorei(T.UNPACK_SKIP_ROWS,Bt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Wt);let Es=b.isDataArrayTexture||b.isData3DTexture,be=I.isDataArrayTexture||I.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let yn=At.get(b),Ts=At.get(I),an=At.get(yn.__renderTarget),jn=At.get(Ts.__renderTarget);gt.bindFramebuffer(T.READ_FRAMEBUFFER,an.__webglFramebuffer),gt.bindFramebuffer(T.DRAW_FRAMEBUFFER,jn.__webglFramebuffer);for(let Kn=0;Kn<nt;Kn++)Es&&T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,At.get(b).__webglTexture,U,Wt+Kn),b.isDepthTexture?(be&&T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,At.get(I).__webglTexture,U,oe+Kn),T.blitFramebuffer(ot,Bt,mt,Pt,It,Qt,mt,Pt,T.DEPTH_BUFFER_BIT,T.NEAREST)):be?T.copyTexSubImage3D(kt,U,It,Qt,oe+Kn,ot,Bt,mt,Pt):T.copyTexSubImage2D(kt,U,It,Qt,oe+Kn,ot,Bt,mt,Pt);gt.bindFramebuffer(T.READ_FRAMEBUFFER,null),gt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else be?b.isDataTexture||b.isData3DTexture?T.texSubImage3D(kt,U,It,Qt,oe,mt,Pt,nt,Me,ee,Jt.data):I.isCompressedArrayTexture?T.compressedTexSubImage3D(kt,U,It,Qt,oe,mt,Pt,nt,Me,Jt.data):T.texSubImage3D(kt,U,It,Qt,oe,mt,Pt,nt,Me,ee,Jt):b.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,U,It,Qt,mt,Pt,Me,ee,Jt.data):b.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,U,It,Qt,Jt.width,Jt.height,Me,Jt.data):T.texSubImage2D(T.TEXTURE_2D,U,It,Qt,mt,Pt,Me,ee,Jt);T.pixelStorei(T.UNPACK_ROW_LENGTH,Rn),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,me),T.pixelStorei(T.UNPACK_SKIP_PIXELS,hn),T.pixelStorei(T.UNPACK_SKIP_ROWS,Oi),T.pixelStorei(T.UNPACK_SKIP_IMAGES,$e),U===0&&I.generateMipmaps&&T.generateMipmap(kt),gt.unbindTexture()},this.copyTextureToTexture3D=function(b,I,H=null,G=null,U=0){return b.isTexture!==!0&&(Us("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,b=arguments[2],I=arguments[3],U=arguments[4]||0),Us('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,I,H,G,U)},this.initRenderTarget=function(b){At.get(b).__webglFramebuffer===void 0&&_.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?_.setTextureCube(b,0):b.isData3DTexture?_.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?_.setTexture2DArray(b,0):_.setTexture2D(b,0),gt.unbindTexture()},this.resetState=function(){E=0,P=0,L=null,gt.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var En=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var al=class extends Be{constructor(t=null,e=1,n=1,s,r,a,o,l,c=nn,h=nn,u,p){super(null,a,o,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yr=class extends sn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$i=new ce,$c=new ce,Rr=[],th=new Gn,i0=new ce,Is=new $t,Ls=new Si,ps=class extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,i0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$i),th.copy(t.boundingBox).applyMatrix4($i),this.boundingBox.union(th)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$i),Ls.copy(t.boundingSphere).applyMatrix4($i),this.boundingSphere.union(Ls)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Is.geometry=this.geometry,Is.material=this.material,Is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ls.copy(this.boundingSphere),Ls.applyMatrix4(n),t.ray.intersectsSphere(Ls)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$i),$c.multiplyMatrices(n,$i),Is.matrixWorld=$c,Is.raycast(t,Rr);for(let a=0,o=Rr.length;a<o;a++){let l=Rr[a];l.instanceId=r,l.object=this,e.push(l)}Rr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new al(new Float32Array(s*this.count),s,this.count,Ll,Mn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ai=class extends Be{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,d=(a-h)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ct:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new C,s=[],r=[],a=[],o=new C,l=new ce;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Pe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Pe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},js=class extends ln{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*h-d*u+this.aX,c=p*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ol=class extends js{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Bl(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;p*=h,d*=h,s(a,o,p,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Cr=new C,Qa=new Bl,$a=new Bl,to=new Bl,ll=class extends ln{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Cr.subVectors(s[0],s[1]).add(s[0]),c=Cr);let u=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Cr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Cr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Qa.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,g,x,m),$a.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,g,x,m),to.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Qa.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),$a.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),to.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(Qa.calc(l),$a.calc(l),to.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function eh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function s0(i,t){let e=1-i;return e*e*t}function r0(i,t){return 2*(1-i)*i*t}function a0(i,t){return i*i*t}function zs(i,t,e,n){return s0(i,t)+r0(i,e)+a0(i,n)}function o0(i,t){let e=1-i;return e*e*e*t}function l0(i,t){let e=1-i;return 3*e*e*i*t}function c0(i,t){return 3*(1-i)*i*i*t}function h0(i,t){return i*i*i*t}function Gs(i,t,e,n,s){return o0(i,t)+l0(i,e)+c0(i,n)+h0(i,s)}var Qr=class extends ln{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Gs(t,s.x,r.x,a.x,o.x),Gs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cl=class extends ln{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Gs(t,s.x,r.x,a.x,o.x),Gs(t,s.y,r.y,a.y,o.y),Gs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$r=class extends ln{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends ln{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends ln{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(zs(t,s.x,r.x,a.x),zs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ul=class extends ln{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(zs(t,s.x,r.x,a.x),zs(t,s.y,r.y,a.y),zs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(eh(o,l.x,c.x,h.x,u.x),eh(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},fl=Object.freeze({__proto__:null,ArcCurve:ol,CatmullRomCurve3:ll,CubicBezierCurve:Qr,CubicBezierCurve3:cl,EllipseCurve:js,LineCurve:$r,LineCurve3:hl,QuadraticBezierCurve:ta,QuadraticBezierCurve3:ul,SplineCurve:ea}),dl=class extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new fl[s.type]().fromJSON(s))}return this}},ms=class extends dl{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new $r(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ta(this.currentPoint.clone(),new ct(t,e),new ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Qr(this.currentPoint.clone(),new ct(t,e),new ct(n,s),new ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ea(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new js(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},na=class i extends je{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Pe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new C,p=new ct,d=new C,g=new C,x=new C,m=0,f=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:m=t[w+1].x-t[w].x,f=t[w+1].y-t[w].y,d.x=f*1,d.y=-m,d.z=f*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[w+1].x-t[w].x,f=t[w+1].y-t[w].y,d.x=f*1,d.y=-m,d.z=f*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let w=0;w<=e;w++){let M=n+w*h*s,A=Math.sin(M),F=Math.cos(M);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*A,u.y=t[E].y,u.z=t[E].x*F,a.push(u.x,u.y,u.z),p.x=w/e,p.y=E/(t.length-1),o.push(p.x,p.y);let P=l[3*E+0]*A,L=l[3*E+1],S=l[3*E+0]*F;c.push(P,L,S)}}for(let w=0;w<e;w++)for(let M=0;M<t.length-1;M++){let A=M+w*t.length,F=A,E=A+t.length,P=A+t.length+1,L=A+1;r.push(F,E,L),r.push(P,L,E)}this.setIndex(r),this.setAttribute("position",new ue(a,3)),this.setAttribute("uv",new ue(o,2)),this.setAttribute("normal",new ue(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ia=class i extends je{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new C,h=new ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(o,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Je=class i extends je{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],d=[],g=0,x=[],m=n/2,f=0;w(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(p,3)),this.setAttribute("uv",new ue(d,2));function w(){let A=new C,F=new C,E=0,P=(e-t)/n;for(let L=0;L<=r;L++){let S=[],v=L/r,R=v*(e-t)+t;for(let V=0;V<=s;V++){let O=V/s,B=O*l+o,$=Math.sin(B),k=Math.cos(B);F.x=R*$,F.y=-v*n+m,F.z=R*k,u.push(F.x,F.y,F.z),A.set($,P,k).normalize(),p.push(A.x,A.y,A.z),d.push(O,1-v),S.push(g++)}x.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){let v=x[S][L],R=x[S+1][L],V=x[S+1][L+1],O=x[S][L+1];(t>0||S!==0)&&(h.push(v,R,O),E+=3),(e>0||S!==r-1)&&(h.push(R,V,O),E+=3)}c.addGroup(f,E,0),f+=E}function M(A){let F=g,E=new ct,P=new C,L=0,S=A===!0?t:e,v=A===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,m*v,0),p.push(0,v,0),d.push(.5,.5),g++;let R=g;for(let V=0;V<=s;V++){let B=V/s*l+o,$=Math.cos(B),k=Math.sin(B);P.x=S*k,P.y=m*v,P.z=S*$,u.push(P.x,P.y,P.z),p.push(0,v,0),E.x=$*.5+.5,E.y=k*.5*v+.5,d.push(E.x,E.y),g++}for(let V=0;V<s;V++){let O=F+V,B=R+V;A===!0?h.push(B,B+1,O):h.push(B+1,B,O),L+=3}c.addGroup(f,L,A===!0?1:2),f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sa=class i extends Je{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var kn=class extends ms{constructor(t){super(t),this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ms().fromJSON(s))}return this}},u0={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Lh(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,p,d;if(n&&(r=g0(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],p=i[g+1],u<o&&(o=u),p<l&&(l=p),u>c&&(c=u),p>h&&(h=p);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return Ks(r,a,e,o,l,d,0),a}};function Lh(i,t,e,n,s){let r,a;if(s===T0(i,t,e,n)>0)for(r=t;r<e;r+=n)a=nh(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=nh(r,i[r],i[r+1],a);return a&&pa(a,a.next)&&(Js(a),a=a.next),a}function _i(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(pa(e,e.next)||we(e.prev,e,e.next)===0)){if(Js(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ks(i,t,e,n,s,r,a){if(!i)return;!a&&r&&b0(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?d0(i,n,s,r):f0(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Js(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=p0(_i(i),t,e),Ks(i,t,e,n,s,r,2)):a===2&&m0(i,t,e,n,s,r):Ks(_i(i),t,e,n,s,r,1);break}}}function f0(i){let t=i.prev,e=i,n=i.next;if(we(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,p=s>r?s>a?s:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=u&&g.y<=d&&ns(s,o,r,l,a,c,g.x,g.y)&&we(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function d0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(we(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,p=a.y,d=o<l?o<c?o:c:l<c?l:c,g=h<u?h<p?h:p:u<p?u:p,x=o>l?o>c?o:c:l>c?l:c,m=h>u?h>p?h:p:u>p?u:p,f=pl(d,g,t,e,n),w=pl(x,m,t,e,n),M=i.prevZ,A=i.nextZ;for(;M&&M.z>=f&&A&&A.z<=w;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&ns(o,h,l,u,c,p,M.x,M.y)&&we(M.prev,M,M.next)>=0||(M=M.prevZ,A.x>=d&&A.x<=x&&A.y>=g&&A.y<=m&&A!==s&&A!==a&&ns(o,h,l,u,c,p,A.x,A.y)&&we(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;M&&M.z>=f;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&ns(o,h,l,u,c,p,M.x,M.y)&&we(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;A&&A.z<=w;){if(A.x>=d&&A.x<=x&&A.y>=g&&A.y<=m&&A!==s&&A!==a&&ns(o,h,l,u,c,p,A.x,A.y)&&we(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function p0(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!pa(s,r)&&Nh(s,n,n.next,r)&&qs(s,r)&&qs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Js(n),Js(n.next),n=i=r),n=n.next}while(n!==i);return _i(n)}function m0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&w0(a,o)){let l=Uh(a,o);a=_i(a,a.next),l=_i(l,l.next),Ks(a,t,e,n,s,r,0),Ks(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function g0(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Lh(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(S0(c));for(s.sort(x0),r=0;r<s.length;r++)e=v0(s[r],e);return e}function x0(i,t){return i.x-t.x}function v0(i,t){let e=y0(i,t);if(!e)return t;let n=Uh(e,i);return _i(n,n.next),_i(e,e.next)}function y0(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let p=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&ns(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),qs(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&A0(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function A0(i,t){return we(i.prev,i,t.prev)<0&&we(t.next,i,i.next)<0}function b0(i,t,e,n){let s=i;do s.z===0&&(s.z=pl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,M0(s)}function M0(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function pl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function S0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ns(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function w0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!_0(i,t)&&(qs(i,t)&&qs(t,i)&&E0(i,t)&&(we(i.prev,i,t.prev)||we(i,t.prev,t))||pa(i,t)&&we(i.prev,i,i.next)>0&&we(t.prev,t,t.next)>0)}function we(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function pa(i,t){return i.x===t.x&&i.y===t.y}function Nh(i,t,e,n){let s=Ir(we(i,t,e)),r=Ir(we(i,t,n)),a=Ir(we(e,n,i)),o=Ir(we(e,n,t));return!!(s!==r&&a!==o||s===0&&Dr(i,e,t)||r===0&&Dr(i,n,t)||a===0&&Dr(e,i,n)||o===0&&Dr(e,t,n))}function Dr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ir(i){return i>0?1:i<0?-1:0}function _0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Nh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function qs(i,t){return we(i.prev,i,i.next)<0?we(i,t,i.next)>=0&&we(i,i.prev,t)>=0:we(i,t,i.prev)<0||we(i,i.next,t)<0}function E0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Uh(i,t){let e=new ml(i.i,i.x,i.y),n=new ml(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function nh(i,t,e,n){let s=new ml(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Js(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ml(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function T0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ii=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ih(t),sh(n,t);let a=t.length;e.forEach(ih);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,sh(n,e[l]);let o=u0.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ih(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function sh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var gs=class i extends je{constructor(t=new kn([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ue(s,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:P0,M,A=!1,F,E,P,L;f&&(M=f.getSpacedPoints(h),A=!0,p=!1,F=f.computeFrenetFrames(h,!1),E=new C,P=new C,L=new C),p||(m=0,d=0,g=0,x=0);let S=o.extractPoints(c),v=S.shape,R=S.holes;if(!ii.isClockWise(v)){v=v.reverse();for(let J=0,it=R.length;J<it;J++){let T=R[J];ii.isClockWise(T)&&(R[J]=T.reverse())}}let O=ii.triangulateShape(v,R),B=v;for(let J=0,it=R.length;J<it;J++){let T=R[J];v=v.concat(T)}function $(J,it,T){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(it,T)}let k=v.length,ht=O.length;function X(J,it,T){let Ut,lt,_t,gt=J.x-it.x,Vt=J.y-it.y,At=T.x-J.x,_=T.y-J.y,y=gt*gt+Vt*Vt,z=gt*_-Vt*At;if(Math.abs(z)>Number.EPSILON){let Y=Math.sqrt(y),st=Math.sqrt(At*At+_*_),tt=it.x-Vt/Y,vt=it.y+gt/Y,Mt=T.x-_/st,Tt=T.y+At/st,jt=((Mt-tt)*_-(Tt-vt)*At)/(gt*_-Vt*At);Ut=tt+gt*jt-J.x,lt=vt+Vt*jt-J.y;let ut=Ut*Ut+lt*lt;if(ut<=2)return new ct(Ut,lt);_t=Math.sqrt(ut/2)}else{let Y=!1;gt>Number.EPSILON?At>Number.EPSILON&&(Y=!0):gt<-Number.EPSILON?At<-Number.EPSILON&&(Y=!0):Math.sign(Vt)===Math.sign(_)&&(Y=!0),Y?(Ut=-Vt,lt=gt,_t=Math.sqrt(y)):(Ut=gt,lt=Vt,_t=Math.sqrt(y/2))}return new ct(Ut/_t,lt/_t)}let yt=[];for(let J=0,it=B.length,T=it-1,Ut=J+1;J<it;J++,T++,Ut++)T===it&&(T=0),Ut===it&&(Ut=0),yt[J]=X(B[J],B[T],B[Ut]);let St=[],Ct,Gt=yt.concat();for(let J=0,it=R.length;J<it;J++){let T=R[J];Ct=[];for(let Ut=0,lt=T.length,_t=lt-1,gt=Ut+1;Ut<lt;Ut++,_t++,gt++)_t===lt&&(_t=0),gt===lt&&(gt=0),Ct[Ut]=X(T[Ut],T[_t],T[gt]);St.push(Ct),Gt=Gt.concat(Ct)}for(let J=0;J<m;J++){let it=J/m,T=d*Math.cos(it*Math.PI/2),Ut=g*Math.sin(it*Math.PI/2)+x;for(let lt=0,_t=B.length;lt<_t;lt++){let gt=$(B[lt],yt[lt],Ut);pt(gt.x,gt.y,-T)}for(let lt=0,_t=R.length;lt<_t;lt++){let gt=R[lt];Ct=St[lt];for(let Vt=0,At=gt.length;Vt<At;Vt++){let _=$(gt[Vt],Ct[Vt],Ut);pt(_.x,_.y,-T)}}}let se=g+x;for(let J=0;J<k;J++){let it=p?$(v[J],Gt[J],se):v[J];A?(P.copy(F.normals[0]).multiplyScalar(it.x),E.copy(F.binormals[0]).multiplyScalar(it.y),L.copy(M[0]).add(P).add(E),pt(L.x,L.y,L.z)):pt(it.x,it.y,0)}for(let J=1;J<=h;J++)for(let it=0;it<k;it++){let T=p?$(v[it],Gt[it],se):v[it];A?(P.copy(F.normals[J]).multiplyScalar(T.x),E.copy(F.binormals[J]).multiplyScalar(T.y),L.copy(M[J]).add(P).add(E),pt(L.x,L.y,L.z)):pt(T.x,T.y,u/h*J)}for(let J=m-1;J>=0;J--){let it=J/m,T=d*Math.cos(it*Math.PI/2),Ut=g*Math.sin(it*Math.PI/2)+x;for(let lt=0,_t=B.length;lt<_t;lt++){let gt=$(B[lt],yt[lt],Ut);pt(gt.x,gt.y,u+T)}for(let lt=0,_t=R.length;lt<_t;lt++){let gt=R[lt];Ct=St[lt];for(let Vt=0,At=gt.length;Vt<At;Vt++){let _=$(gt[Vt],Ct[Vt],Ut);A?pt(_.x,_.y+M[h-1].y,M[h-1].x+T):pt(_.x,_.y,u+T)}}}Q(),ft();function Q(){let J=s.length/3;if(p){let it=0,T=k*it;for(let Ut=0;Ut<ht;Ut++){let lt=O[Ut];j(lt[2]+T,lt[1]+T,lt[0]+T)}it=h+m*2,T=k*it;for(let Ut=0;Ut<ht;Ut++){let lt=O[Ut];j(lt[0]+T,lt[1]+T,lt[2]+T)}}else{for(let it=0;it<ht;it++){let T=O[it];j(T[2],T[1],T[0])}for(let it=0;it<ht;it++){let T=O[it];j(T[0]+k*h,T[1]+k*h,T[2]+k*h)}}n.addGroup(J,s.length/3-J,0)}function ft(){let J=s.length/3,it=0;Lt(B,it),it+=B.length;for(let T=0,Ut=R.length;T<Ut;T++){let lt=R[T];Lt(lt,it),it+=lt.length}n.addGroup(J,s.length/3-J,1)}function Lt(J,it){let T=J.length;for(;--T>=0;){let Ut=T,lt=T-1;lt<0&&(lt=J.length-1);for(let _t=0,gt=h+m*2;_t<gt;_t++){let Vt=k*_t,At=k*(_t+1),_=it+Ut+Vt,y=it+lt+Vt,z=it+lt+At,Y=it+Ut+At;dt(_,y,z,Y)}}}function pt(J,it,T){l.push(J),l.push(it),l.push(T)}function j(J,it,T){at(J),at(it),at(T);let Ut=s.length/3,lt=w.generateTopUV(n,s,Ut-3,Ut-2,Ut-1);xt(lt[0]),xt(lt[1]),xt(lt[2])}function dt(J,it,T,Ut){at(J),at(it),at(Ut),at(it),at(T),at(Ut);let lt=s.length/3,_t=w.generateSideWallUV(n,s,lt-6,lt-3,lt-2,lt-1);xt(_t[0]),xt(_t[1]),xt(_t[3]),xt(_t[1]),xt(_t[2]),xt(_t[3])}function at(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function xt(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return R0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new fl[s.type]().fromJSON(s)),new i(n,t.options)}},P0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ct(r,a),new ct(o,l),new ct(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],p=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ct(a,1-l),new ct(c,1-u),new ct(p,1-g),new ct(x,1-f)]:[new ct(o,1-l),new ct(h,1-u),new ct(d,1-g),new ct(m,1-f)]}};function R0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ra=class i extends je{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,p=(e-t)/s,d=new C,g=new ct;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let f=r+m/n*a;d.x=u*Math.cos(f),d.y=u*Math.sin(f),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=p}for(let x=0;x<s;x++){let m=x*(n+1);for(let f=0;f<n;f++){let w=f+m,M=w,A=w+n+1,F=w+n+2,E=w+1;o.push(M,A,E),o.push(A,F,E)}}this.setIndex(o),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(c,3)),this.setAttribute("uv",new ue(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ei=class i extends je{constructor(t=new kn([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ue(s,3)),this.setAttribute("normal",new ue(r,3)),this.setAttribute("uv",new ue(a,2));function c(h){let u=s.length/3,p=h.extractPoints(e),d=p.shape,g=p.holes;ii.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,f=g.length;m<f;m++){let w=g[m];ii.isClockWise(w)===!0&&(g[m]=w.reverse())}let x=ii.triangulateShape(d,g);for(let m=0,f=g.length;m<f;m++){let w=g[m];d=d.concat(w)}for(let m=0,f=d.length;m<f;m++){let w=d[m];s.push(w.x,w.y,0),r.push(0,0,1),a.push(w.x,w.y)}for(let m=0,f=x.length;m<f;m++){let w=x[m],M=w[0]+u,A=w[1]+u,F=w[2]+u;n.push(M,A,F),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return C0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function C0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Zs=class i extends je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new C,p=new C,d=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){let w=[],M=f/n,A=0;f===0&&a===0?A=.5/e:f===n&&l===Math.PI&&(A=-.5/e);for(let F=0;F<=e;F++){let E=F/e;u.x=-t*Math.cos(s+E*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(s+E*r)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),p.copy(u).normalize(),x.push(p.x,p.y,p.z),m.push(E+A,1-M),w.push(c++)}h.push(w)}for(let f=0;f<n;f++)for(let w=0;w<e;w++){let M=h[f][w+1],A=h[f][w],F=h[f+1][w],E=h[f+1][w+1];(f!==0||a>0)&&d.push(M,A,E),(f!==n-1||l<Math.PI)&&d.push(A,F,E)}this.setIndex(d),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(x,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var aa=class i extends je{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new C,u=new C,p=new C;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,f=(s+1)*(d-1)+g,w=(s+1)*d+g;a.push(x,m,w),a.push(m,f,w)}this.setIndex(a),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var de=class extends wi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mh,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},xs=class extends de{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Lr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function D0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var vs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gl=class extends vs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nc,endingEnd:nc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ic:r=t,o=2*e-n;break;case sc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ic:a=t,l=2*n-e;break;case sc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,f=-p*m+2*p*x-p*g,w=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*g+1,M=(-1-d)*m+(1.5+d)*x+.5*g,A=d*m-d*x;for(let F=0;F!==o;++F)r[F]=f*a[h+F]+w*a[c+F]+M*a[l+F]+A*a[u+F];return r}},xl=class extends vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*u+a[l+p]*h;return r}},vl=class extends vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Lr(e,this.TimeBufferType),this.values=Lr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Lr(t.times,Array),values:Lr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case zr:e=this.InterpolantFactoryMethodDiscrete;break;case Vo:e=this.InterpolantFactoryMethodLinear;break;case _a:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return Vo;case this.InterpolantFactoryMethodSmooth:return _a}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&D0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_a,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,p=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[p+g]||x!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,p=a*n;for(let d=0;d!==n;++d)e[p+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=Vo;var Ti=class extends xn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=zr;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends xn{};yl.prototype.ValueTypeName="color";var Al=class extends xn{};Al.prototype.ValueTypeName="number";var bl=class extends vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)qe.slerpFlat(r,0,a,c-o,a,c,l);return r}},oa=class extends xn{InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends xn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=zr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends xn{};Ml.prototype.ValueTypeName="vector";var Sl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},I0=new Sl,wl=class{constructor(t){this.manager=t!==void 0?t:I0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys=class extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},oi=class extends Ys{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},eo=new ce,rh=new C,ah=new C,la=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xs,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;rh.setFromMatrixPosition(t.matrixWorld),e.position.copy(rh),ah.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ah),e.updateMatrixWorld(),eo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(eo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var oh=new ce,Ns=new C,no=new C,_l=class extends la{constructor(){super(new Re(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ns.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ns),no.copy(n.position),no.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(no),n.updateMatrixWorld(),s.makeTranslation(-Ns.x,-Ns.y,-Ns.z),oh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oh)}},Tn=class extends Ys{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _l}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},El=class extends la{constructor(){super(new Jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vn=class extends Ys{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new El}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var zl="\\[\\]\\.:\\/",L0=new RegExp("["+zl+"]","g"),Gl="[^"+zl+"]",N0="[^"+zl.replace("\\.","")+"]",U0=/((?:WC+[\/:])*)/.source.replace("WC",Gl),F0=/(WCOD+)?/.source.replace("WCOD",N0),H0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gl),O0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gl),B0=new RegExp("^"+U0+F0+H0+O0+"$"),z0=["material","materials","bones","map"],Tl=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(L0,"")}static parseTrackName(t){let e=B0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);z0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Tl;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nx=new Float32Array(1);var lh=new ce,ca=class{constructor(t,e,n=0,s=1/0){this.ray=new fs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ws,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return lh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lh),this}intersectObject(t,e=!0,n=[]){return Pl(t,this,n,e),n.sort(ch),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Pl(t[s],this,n,e);return n.sort(ch),n}};function ch(i,t){return i.distance-t.distance}function Pl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Pl(r[a],t,e,!0)}}var Ri=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Pe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ha=class extends Bn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Rl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Rl);var $s=new C;function cn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;$s.copy(t),$s[n]=0,$s.normalize();let c=.5*a/(a+o),h=1-$s.angleTo(i)/l;return Math.sign($s[e])===1?h*c:o/(a+o)+c+c*(1-h)}var ma=class extends fe{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new C,l=new C,c=new C(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,d=h.length/6,g=new C,x=.5/s;for(let m=0,f=0;m<h.length;m+=3,f+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*r,h[m+1]=c.y*Math.sign(o.y)+l.y*r,h[m+2]=c.z*Math.sign(o.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/d)){case 0:g.set(1,0,0),p[f+0]=cn(g,l,"z","y",r,n),p[f+1]=1-cn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),p[f+0]=1-cn(g,l,"z","y",r,n),p[f+1]=1-cn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),p[f+0]=1-cn(g,l,"x","z",r,t),p[f+1]=cn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),p[f+0]=1-cn(g,l,"x","z",r,t),p[f+1]=1-cn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),p[f+0]=1-cn(g,l,"x","y",r,t),p[f+1]=1-cn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),p[f+0]=cn(g,l,"x","y",r,t),p[f+1]=1-cn(g,l,"y","x",r,e);break}}};var li=class extends En{constructor(){super();let t=new fe;t.deleteAttribute("uv");let e=new de({side:Oe}),n=new de,s=new Tn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new $t(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new $t(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new $t(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new $t(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new $t(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new $t(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new $t(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let p=new $t(t,bs(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);let d=new $t(t,bs(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let g=new $t(t,bs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new $t(t,bs(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let m=new $t(t,bs(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let f=new $t(t,bs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function bs(i){let t=new De;return t.color.setScalar(i),t}var G0=`
.sl-ov{position:fixed;left:0;top:0;width:100vw;height:100vh;transform-origin:0 0;z-index:950;background:radial-gradient(ellipse at 42% 40%,#1b1610 0%,#050505 68%);color:#f3efe6;font-family:"PingFang SC","Hiragino Sans GB","Noto Sans SC",sans-serif;display:grid;grid-template-columns:minmax(0,1fr) 400px;animation:sl-in .3s ease-out}
@keyframes sl-in{from{opacity:0}to{opacity:1}}
.sl-stage{position:relative;min-width:0;cursor:pointer}.sl-stage canvas{display:block;width:100%;height:100%}
.sl-flash{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 57% 45%,rgba(255,216,74,.5),rgba(255,216,74,0) 60%);opacity:0}
.sl-flash.go{animation:sl-flash 1.6s ease-out}
@keyframes sl-flash{0%{opacity:0}12%{opacity:1}100%{opacity:0}}
.sl-head{position:absolute;left:48px;top:36px;width:262px;pointer-events:none}
.sl-head h2{margin:0;font-size:44px;font-weight:800;color:#f5c400;letter-spacing:.02em;line-height:1.1}
.sl-head p{margin:14px 0 0;font-size:20px;line-height:1.5;color:#bdb7aa}
.sl-side{padding:36px 36px 30px 0;display:flex;flex-direction:column;gap:12px;overflow:hidden;min-width:0}
.sl-top{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-right:92px}
.sl-top h3{margin:0;font-size:18px;letter-spacing:.14em;color:#7d786e;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sl-top span{font-size:18px;color:#7d786e;white-space:nowrap}
.sl-gl{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}
.sl-g{display:grid;grid-template-columns:28px minmax(0,1fr) 74px;align-items:center;gap:10px;padding:7px 12px 7px 10px;border:1px solid #2a2722;border-radius:10px;background:#15130f;transition:border-color .3s,background .3s}
.sl-g b{font-family:Anton,"Inter Tight",sans-serif;font-weight:400;font-size:22px;color:#7d786e;text-align:center;line-height:1}
.sl-g input{min-width:0;width:100%;font:inherit;font-size:20px;font-weight:600;color:#f3efe6;background:none;border:0;border-bottom:1px solid transparent;border-radius:0;padding:3px 0;outline:0}
.sl-g input:hover{border-bottom-color:#3a362f}.sl-g input:focus{border-bottom-color:#f5c400}
.sl-g em{font-style:normal;font-size:18px;text-align:center;padding:4px 0;border-radius:999px;color:#7d786e;border:1px solid #2a2722;transition:all .3s}
.sl-g.cur{border-color:#f5c400;background:rgba(245,196,0,.08)}.sl-g.cur b{color:#f5c400}
.sl-g.safe em{color:#7cd992;border-color:rgba(124,217,146,.45)}
.sl-g.hit{border-color:#ff6a3d}.sl-g.hit em{color:#0d0c0a;background:#ff6a3d;border-color:#ff6a3d;font-weight:700}
.sl-stat{font-size:18px;line-height:1.4;color:#bdb7aa;min-height:25px}
.sl-stat b{color:#f5c400;font-weight:700}.sl-stat i{font-style:normal;color:#ff6a3d;font-weight:700}
.sl-pull,.sl-reveal{font:inherit;font-size:26px;font-weight:800;padding:18px;border:0;border-radius:14px;cursor:pointer;letter-spacing:.08em;transition:transform .15s,background .15s,opacity .2s;width:100%}
.sl-pull{background:#f5c400;color:#000}.sl-pull:hover{transform:translateY(-2px);background:#ffd84a}
.sl-pull:disabled{opacity:.45;transform:none;cursor:default}
.sl-pull.again{background:#1d1a15;color:#f5c400;border:2px solid #f5c400;padding:16px}
.sl-reveal{display:none;background:#ff6a3d;color:#fff;animation:sl-pulse 1.2s ease-in-out infinite}
.sl-reveal.on{display:block}.sl-reveal:hover{transform:translateY(-2px)}
@keyframes sl-pulse{0%,100%{box-shadow:0 0 0 0 rgba(255,106,61,.55)}50%{box-shadow:0 0 0 12px rgba(255,106,61,0)}}
.sl-card{perspective:900px;height:148px;flex:none}
.sl-card-in{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .9s cubic-bezier(.16,1,.3,1)}
.sl-card.flip .sl-card-in{transform:rotateY(180deg)}
.sl-face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:14px 18px;text-align:center}
.sl-front{background:#15130f;border:1px dashed #3a362f;color:#7d786e;font-size:18px;line-height:1.3}
.sl-front i{font-style:normal;font-family:Anton,"Inter Tight",sans-serif;font-size:56px;line-height:1;color:#3a362f;transition:color .3s}
.sl-card.armed .sl-front{border:2px solid #f5c400;color:#f3efe6;box-shadow:0 0 0 4px rgba(245,196,0,.16)}.sl-card.armed .sl-front i{color:#f5c400}
.sl-back{transform:rotateY(180deg);background:linear-gradient(180deg,#2b1a11,#15130f);border:2px solid #ff6a3d;color:#f3efe6}
.sl-back small{font-size:18px;color:#bdb7aa}
.sl-back b{font-size:30px;line-height:1.25;color:#ff6a3d}
.sl-puns{margin:0;padding:0 0 0 24px;font-size:18px;line-height:1.65;color:#bdb7aa}
.sl-puns li::marker{color:#7d786e}.sl-puns li.on{color:#ff6a3d;font-weight:700}.sl-puns li.off{opacity:.45}
.sl-hh{display:flex;justify-content:space-between;align-items:baseline;margin:4px 0 -6px}
.sl-hh h4{margin:0;font-size:18px;letter-spacing:.12em;color:#7d786e;font-weight:600}
.sl-hh label{font-size:18px;color:#8c877d;cursor:pointer;white-space:nowrap}
.sl-hist{font-size:18px;color:#8c877d;line-height:1.6;flex:1 1 60px;min-height:48px;overflow:auto}
.sl-hist b{color:#bdb7aa;font-weight:600}.sl-hist i{font-style:normal;color:#ff6a3d}
.sl-x{position:absolute;right:24px;top:20px;font:inherit;font-size:18px;color:#bdb7aa;background:none;border:1px solid #3a362f;border-radius:999px;padding:8px 16px;cursor:pointer}
.sl-foot{font-size:18px;line-height:1.4;color:#7d786e;flex:none;white-space:nowrap}`,k0=["\u8868\u60C5\u5305\u6A21\u4EFF","\u542B\u6C34\u5531\u846B\u82A6\u5A03","\u5BF9\u81EA\u5DF1\u7684\u52A9\u6559\u8BF4\u571F\u5473\u60C5\u8BDD"],ga=["\u4E00\u7EC4","\u4E8C\u7EC4","\u4E09\u7EC4","\u56DB\u7EC4"],Oh=["seven","cherry","star","bell","bar","lemon"],Xl=12,nr=Math.PI*2/Xl,Ni=Math.PI*2,ir=1.55,Fh=1.4,pe={w:4.6,h:1.56,y:.5},xa=6.8,Vl=5.1,ya=2,Bh=.1,ke=ya/2+Bh,Wn={w:3.4,h:.6,y:2.05},Hh=ke-.16-ir,tr={x:-.75,y:1,z:16.4},Z=null,ci=null,Pn=i=>{let t=new Uint32Array(1);return crypto.getRandomValues(t),t[0]%i},Ge=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),V0=i=>1-Math.pow(1-i,4),W0=i=>t=>{t.beginPath(),i.forEach((e,n)=>n?t.lineTo(e[0],e[1]):t.moveTo(e[0],e[1])),t.closePath()},Ms=(i,t,e)=>n=>{n.beginPath(),n.arc(i,t,e,0,Ni)},Aa=(i,t,e,n,s)=>r=>{r.beginPath(),r.ellipse(i,t,e,n,s||0,0,Ni)},Wl=(i,t,e,n,s)=>r=>{let a=i-e/2,o=t-n/2;r.beginPath(),r.moveTo(a+s,o),r.arcTo(a+e,o,a+e,o+n,s),r.arcTo(a+e,o+n,a,o+n,s),r.arcTo(a,o+n,a,o,s),r.arcTo(a,o,a+e,o,s),r.closePath()},X0=(i,t,e,n)=>s=>{s.beginPath();for(let r=0;r<10;r++){let a=r%2?n:e,o=-Math.PI/2+r*Math.PI/5,l=i+Math.cos(o)*a,c=t+Math.sin(o)*a;r?s.lineTo(l,c):s.moveTo(l,c)}s.closePath()};function Ze(i,t,e,n,s,r){i.lineJoin="round",i.lineCap="round",i.lineWidth=r||1;for(let a=s;a>0;a-=2)i.save(),i.translate(0,a),t(i),i.fillStyle=i.strokeStyle=n,i.fill(),r&&i.stroke(),i.restore();t(i),i.lineWidth=(r||1)+5,i.strokeStyle=n,i.stroke(),i.lineWidth=r||1,i.fillStyle=i.strokeStyle=e,i.fill(),i.stroke()}var er=(i,t,e,n,s,r,a)=>{i.save(),i.globalAlpha=a,i.fillStyle="#fff",Aa(t,e,n,s,r)(i),i.fill(),i.restore()},j0={seven(i){Ze(i,W0([[-74,-92],[72,-92],[72,-54],[-2,92],[-48,92],[22,-54],[-74,-54]]),"#f4601c","#b23a0c",14,12),i.strokeStyle="rgba(255,255,255,.3)",i.lineWidth=5,i.lineCap="round",i.beginPath(),i.moveTo(-62,-82),i.lineTo(58,-82),i.stroke()},cherry(i){i.strokeStyle="#3f8f2e",i.lineWidth=10,i.lineCap="round",i.beginPath(),i.moveTo(14,-86),i.quadraticCurveTo(-30,-60,-42,22),i.moveTo(14,-86),i.quadraticCurveTo(40,-50,44,14),i.stroke(),Ze(i,Aa(44,-72,36,15,-.45),"#5fbf3f","#3a8a28",6,2),i.strokeStyle="#3a8a28",i.lineWidth=3,i.beginPath(),i.moveTo(16,-58),i.lineTo(74,-86),i.stroke(),Ze(i,Ms(-42,46,42),"#e8322c","#8e140f",12,2),Ze(i,Ms(44,38,42),"#e8322c","#8e140f",12,2),er(i,-56,30,13,8,-.6,.55),er(i,30,22,13,8,-.6,.55)},star(i){Ze(i,X0(0,6,96,42),"#ffbe12","#b7720a",14,10),er(i,-26,-30,16,9,-.7,.5)},bell(i){let t=e=>{e.beginPath(),e.moveTo(-72,54),e.bezierCurveTo(-34,44,-50,-4,-50,-22),e.bezierCurveTo(-50,-74,50,-74,50,-22),e.bezierCurveTo(50,-4,34,44,72,54),e.closePath()};Ze(i,Ms(0,86,15),"#f4601c","#b23a0c",6,2),Ze(i,t,"#f6a21b","#a95f06",12,8),Ze(i,Wl(0,60,158,22,11),"#f6a21b","#a95f06",10,2),Ze(i,Ms(0,-78,13),"#f6a21b","#a95f06",6,2),i.strokeStyle="rgba(0,0,0,.18)",i.lineWidth=6,i.beginPath(),i.moveTo(-48,30),i.quadraticCurveTo(0,42,48,30),i.stroke(),er(i,-20,-40,10,22,.2,.45)},bar(i){Ze(i,Wl(0,0,184,90,22),"#2b2620","#0e0c09",12,2),i.strokeStyle="#f5c400",i.lineWidth=6,Wl(0,0,160,66,14)(i),i.stroke(),i.fillStyle="#f3efe6",i.font='900 54px "Inter Tight","Arial Black","Helvetica Neue",Arial,sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText("BAR",0,2)},lemon(i){Ze(i,Aa(0,10,82,56,-.35),"#ffdc2e","#a3760a",12,8),Ze(i,Ms(76,-16,13),"#ffdc2e","#a3760a",8,2),Ze(i,Ms(-76,36,13),"#ffdc2e","#a3760a",8,2),Ze(i,Aa(-58,-40,32,13,-.9),"#5fbf3f","#3a8a28",6,2),er(i,-30,-16,26,13,-.35,.5)}};function sr(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new ai(n);return s.colorSpace=Ee,s.anisotropy=8,s}function K0(){for(let i=0;i<300;i++){let t=[];for(let e=0;e<6;e++)t.push(e,e);for(let e=t.length-1;e>0;e--){let n=Pn(e+1);[t[e],t[n]]=[t[n],t[e]]}if(t.every((e,n)=>e!==t[(n+1)%t.length]))return t}return[0,1,2,3,4,5,0,1,2,3,4,5]}function q0(i){return sr(240*Xl,400,n=>{for(let s=0;s<Xl;s++){n.save(),n.translate(s*240+240/2,400/2),n.rotate(Math.PI/2);let r=n.createLinearGradient(0,-120,0,120);r.addColorStop(0,"#d6c9ab"),r.addColorStop(.5,"#f3eadb"),r.addColorStop(1,"#d6c9ab"),n.fillStyle=r,n.fillRect(-200,-120,400,240),n.fillStyle="#bcab89",n.fillRect(-200,-120,400,3),n.fillRect(-200,117,400,3),n.save(),n.scale(.96,.96),j0[Oh[i[s]]](n),n.restore(),n.restore()}})}function zh(i,t){return sr(1360,240,(e,n,s)=>{e.fillStyle="#0f0c08",e.fillRect(0,0,n,s);let r=i.replace(/\s/g,"").length,a=r<=3?150:r<=6?118:r<=9?100:84;e.textAlign="center",e.textBaseline="middle",e.font=`800 ${a}px "PingFang SC","Hiragino Sans GB","Noto Sans SC",sans-serif`,e.shadowColor=t,e.shadowBlur=36,e.fillStyle=t,e.fillText(i,n/2,s/2+6),e.shadowBlur=0,e.fillText(i,n/2,s/2+6)})}function J0(){return sr(256,256,(i,t,e)=>{let n=i.createRadialGradient(128,128,0,128,128,128);n.addColorStop(0,"rgba(255,200,60,.30)"),n.addColorStop(.5,"rgba(255,200,60,.06)"),n.addColorStop(1,"rgba(255,200,60,0)"),i.fillStyle=n,i.fillRect(0,0,t,e)})}function Z0(){return sr(128,128,(i,t,e)=>{let n=i.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(255,228,140,.9)"),n.addColorStop(.3,"rgba(255,205,80,.3)"),n.addColorStop(1,"rgba(255,205,80,0)"),i.fillStyle=n,i.fillRect(0,0,t,e)})}function Y0(){return sr(16,256,(i,t,e)=>{let n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"rgba(0,0,0,.8)"),n.addColorStop(.24,"rgba(0,0,0,0)"),n.addColorStop(.76,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(0,0,0,.8)"),i.fillStyle=n,i.fillRect(0,0,t,e)})}function jl(i,t,e,n,s,r){n=Math.min(n,t/2-.001,e/2-.001);let a=s-t/2,o=r-e/2;return i.moveTo(a+n,o),i.lineTo(a+t-n,o),i.absarc(a+t-n,o+n,n,-Math.PI/2,0,!1),i.lineTo(a+t,o+e-n),i.absarc(a+t-n,o+e-n,n,0,Math.PI/2,!1),i.lineTo(a+n,o+e),i.absarc(a+n,o+e-n,n,Math.PI/2,Math.PI,!1),i.lineTo(a,o+n),i.absarc(a+n,o+n,n,Math.PI,Math.PI*1.5,!1),i}function va(i,t,e,n,s,r,a,o,l,c){let h=jl(new kn,i,t,a,0,e);return h.holes.push(jl(new ms,n,s,o,0,r)),new gs(h,{depth:l,bevelEnabled:c>0,bevelThickness:c,bevelSize:c,bevelSegments:4,curveSegments:12})}function Q0(i,t){let e=new Ei(jl(new kn,i,t,t/2,0,0),16),n=e.attributes.uv;for(let s=0;s<n.count;s++)n.setXY(s,n.getX(s)/i+.5,n.getY(s)/t+.5);return e}function $0(i){let t=new En;t.add(new oi(16773580,1183240,.9));let e=new Vn(16777215,2);e.position.set(4,8,7),t.add(e);let n=new Tn(16760896,40,40,2);n.position.set(-5,2,6),t.add(n);let s=new Vn(9417983,1.2);s.position.set(-3,4,-6),t.add(s);let r={body:new xs({color:15770380,roughness:.42,metalness:.1,clearcoat:.7,clearcoatRoughness:.22}),dark:new de({color:1315084,roughness:.55,metalness:.3}),chrome:new de({color:14277598,roughness:.16,metalness:1}),glass:new xs({color:16777215,transparent:!0,opacity:.07,roughness:.04,metalness:0,depthWrite:!1}),orange:new xs({color:15751196,roughness:.28,metalness:.05,clearcoat:1,clearcoatRoughness:.1}),line:new De({color:16738877,transparent:!0,opacity:.4,toneMapped:!1}),mark:new De({color:16738877,toneMapped:!1}),trim:new de({color:7031304,roughness:.6,metalness:.2})},a=new Ce;t.add(a);let o=(E,P,L,S,v,R)=>{let V=new $t(E,P);return V.position.set(L,S,v),(R||a).add(V),V};o(va(xa,Vl,0,pe.w,pe.h,pe.y,.6,.14,ya,Bh),r.body,0,0,-ya/2),o(new fe(pe.w,pe.h+.2,.05),r.dark,0,pe.y,-ya/2+.03),[-.75,.75].forEach(E=>o(new fe(.06,pe.h+.1,1.7),r.dark,E,pe.y,.2)),o(va(pe.w+.36,pe.h+.36,pe.y,pe.w,pe.h,pe.y,.24,.1,.12,.05),r.chrome,0,0,ke+.02);let l=o(new ze(pe.w,pe.h),new De({map:Y0(),transparent:!0,depthWrite:!1}),0,pe.y,ke-.05);l.renderOrder=1;let c=o(new ze(pe.w,.02),r.line,0,pe.y,ke-.04);c.renderOrder=2;let h=o(new ze(pe.w,pe.h),r.glass,0,pe.y,ke-.02);h.renderOrder=3,[-1,1].forEach(E=>{let P=o(new sa(.09,.2,3),r.mark,E*(pe.w/2+.12),pe.y,ke+.16);P.rotation.z=-E*Math.PI/2});let u=q0(i),p=[];for(let E=0;E<3;E++){let P=new Je(ir,ir,Fh,96,1,!0);P.rotateZ(Math.PI/2);let L=o(P,new De({map:u,toneMapped:!1}),-1.5+E*1.5,pe.y,Hh);L.rotation.x=nr*(i.indexOf(E)+.5),p.push(L);let S=new Je(ir*.99,ir*.99,Fh,96,1,!1);S.rotateZ(Math.PI/2),o(S,r.dark,L.position.x,pe.y,Hh)}let d=[];for(let E=0;E<13;E++){let P=-2.4+E*.4;d.push([P,pe.y+pe.h/2+.34],[P,pe.y-pe.h/2-.36])}for(let E=0;E<3;E++){let P=pe.y+.05+E*.45;d.push([-2.68,P],[2.68,P])}let g=new ps(new Zs(.07,16,12),new De({toneMapped:!1}),d.length),x=new ps(new aa(.085,.022,8,24),r.chrome,d.length),m=new ce,f=new te(3811848);d.forEach((E,P)=>{g.setMatrixAt(P,m.makeTranslation(E[0],E[1],ke+.03)),g.setColorAt(P,f),x.setMatrixAt(P,m.makeTranslation(E[0],E[1],ke+.01))});let w=new ps(new ze(.44,.44),new De({map:Z0(),transparent:!0,depthWrite:!1,blending:Br,toneMapped:!1}),d.length);d.forEach((E,P)=>w.setMatrixAt(P,m.makeScale(0,0,1).setPosition(E[0],E[1],ke+.2))),a.add(g,x,w);let M=o(Q0(Wn.w,Wn.h),new De({map:zh("\u60E9\u3000\u7F5A","#ffd84a"),toneMapped:!1}),0,Wn.y,ke+.014);o(va(Wn.w+.22,Wn.h+.22,Wn.y,Wn.w,Wn.h,Wn.y,.41,.3,.07,.025),r.chrome,0,0,ke),o(new fe(xa-1.1,.03,.03),r.trim,0,-1,ke),o(va(2.8,.56,-1.74,2.5,.3,-1.74,.28,.15,.08,.03),r.chrome,0,0,ke),o(new fe(2.5,.3,.4),r.dark,0,-1.74,ke-.16),[-1,1].forEach(E=>{for(let P=0;P<6;P++)o(new fe(.56,.05,.05),r.dark,E*2.5,-1.74+(P-2.5)*.1,ke)}),[-2.35,2.35].forEach(E=>o(new Je(.22,.26,.3,24),r.chrome,E,-Vl/2-.14,.25)),o(new ma(.6,.8,.8,3,.12),r.dark,xa/2+.22,.3,.3);let A=new Ce;A.position.set(xa/2+.56,.3,.3),a.add(A),o(new Je(.2,.2,.5,24),r.chrome,0,0,0,A).rotation.z=Math.PI/2,o(new Je(.06,.06,1.9,20),r.chrome,0,.95,0,A),o(new Zs(.32,32,24),r.orange,0,1.95,0,A);let F=o(new ze(14,14),new De({map:J0(),transparent:!0,depthWrite:!1,toneMapped:!1}),0,-Vl/2-.32,.6,t);return F.rotation.x=-Math.PI/2,{scene:t,root:a,reels:p,lever:A,bulbs:g,halo:w,bulbPos:d,nb:d.length,sign:M,reelTex:u}}function Gh(){try{return ci=ci||new(window.AudioContext||window.webkitAudioContext),ci.state==="suspended"&&ci.resume(),ci}catch{return null}}function Xn(i,t,e,n,s){if(!Z||!Z.sound||!Z.gest)return;let r=Gh();if(!r)return;let a=r.createOscillator(),o=r.createGain();a.type=n||"sine",a.frequency.value=i;let l=r.currentTime+(e||0);o.gain.setValueAtTime(1e-4,l),o.gain.exponentialRampToValueAtTime(s||.2,l+.01),o.gain.exponentialRampToValueAtTime(1e-4,l+t),a.connect(o).connect(r.destination),a.start(l),a.stop(l+t+.05)}var tx=()=>Xn(1500,.035,0,"square",.04),ex=()=>Xn(170,.07,0,"square",.07),nx=()=>{Xn(523,.18,0,"sine",.12),Xn(392,.3,.16,"sine",.1)},ix=()=>{[880,1109,1319,1760].forEach((i,t)=>{Xn(i,.35,t*.13,"sine",.16),Xn(i,.5,.7+t*.13,"triangle",.12)})},sx=()=>{[523,659,784,1047,1319].forEach((i,t)=>Xn(i,.22,t*.09,"triangle",.14)),Xn(1568,.9,.5,"sine",.14)};function rx(i){if(i=i||{},Z&&ba(),!document.getElementById("slCss")){let j=document.createElement("style");j.id="slCss",j.textContent=G0,document.head.appendChild(j)}let t=null;if(Array.isArray(i.groups)&&i.groups.length===4){t=i.groups.map((j,dt)=>String(j??"").trim()||ga[dt]);try{localStorage.setItem("slot.groups",JSON.stringify(t))}catch{}}if(!t)try{let j=JSON.parse(localStorage.getItem("slot.groups")||"null");Array.isArray(j)&&j.length===4&&(t=j.map((dt,at)=>String(dt??"").trim()||ga[at]))}catch{}t||(t=ga.slice());let e=(Array.isArray(i.punishments)&&i.punishments.length?i.punishments:k0).map(String),n=i.round?String(i.round):"\u672C\u8F6E",s=document.createElement("div");s.className="sl-ov",s.innerHTML=`<div class="sl-stage"><canvas></canvas><div class="sl-flash"></div><div class="sl-head"><h2>\u60E9\u7F5A\u8001\u864E\u673A</h2><p>\u56DB\u4E2A\u7EC4\u8F6E\u6D41\u62C9\uFF0C\u6BCF\u8F6E\u6B63\u597D\u4E00\u6B21\u4E2D\u3002\u4E2D\u4E86\u7684\u7EC4\uFF0C\u518D\u63ED\u4E00\u5F20\u60E9\u7F5A\u5361\u3002</p></div></div>
    <div class="sl-side">
      <div class="sl-top"><h3>${Ge(n)}</h3><span class="sl-rn"></span></div>
      <ol class="sl-gl">${t.map((j,dt)=>`<li class="sl-g"><b>${dt+1}</b><input value="${Ge(j)}" maxlength="8" title="\u70B9\u4E00\u4E0B\u53EF\u4EE5\u6539\u7EC4\u540D" aria-label="\u7B2C ${dt+1} \u4E2A\u7EC4"><em>\u5F85\u62BD</em></li>`).join("")}</ol>
      <div class="sl-stat"></div>
      <div class="sl-act"><button class="sl-pull">\u62C9 \u6746</button><button class="sl-reveal">\u63ED\u79D8\u60E9\u7F5A</button></div>
      <div class="sl-card"><div class="sl-card-in"><div class="sl-face sl-front"><i>?</i><span>\u4E2D\u4E86\u7684\u7EC4\uFF0C\u7FFB\u8FD9\u5F20\u770B\u60E9\u7F5A</span></div><div class="sl-face sl-back"><small></small><b></b></div></div></div>
      <ol class="sl-puns">${e.map(j=>`<li>${Ge(j)}</li>`).join("")}</ol>
      <div class="sl-hh"><h4>\u8BB0\u5F55</h4><label><input type="checkbox" class="sl-snd" checked> \u58F0\u97F3</label></div><div class="sl-hist"></div>
      <div class="sl-foot">\u6BCF\u8F6E\u5F00\u59CB\u5C31\u5B9A\u597D\u54EA\u4E00\u62C9\u4E2D\uFF0C\u56DB\u62C9\u5404\u56DB\u5206\u4E4B\u4E00</div>
    </div><button class="sl-x">\u5173\u95ED</button>`,document.body.appendChild(s),document.body.classList.add("overlay-open");let r=s.querySelector("canvas"),a=s.querySelector(".sl-stage"),o=new ri({canvas:r,antialias:!0,alpha:!0});o.setPixelRatio(Math.min(2,devicePixelRatio||1)),o.outputColorSpace=Ee,o.toneMapping=Ii,o.toneMappingExposure=1.05;let l=new Re(28,1,.1,100);l.position.set(tr.x,tr.y,tr.z);let c=K0(),h=Oh.map((j,dt)=>c.map((at,xt)=>at===dt?xt:-1).filter(at=>at>=0)),u=$0(c),p=new _n(o);u.scene.environment=p.fromScene(new li,.04).texture,u.scene.environmentIntensity=.55,p.dispose(),Z={ov:s,renderer:o,camera:l,...u,raf:0,spinning:!1,pending:!1,over:!1,flashUntil:0,groups:t,puns:e,pos:h,t0:performance.now(),hist:[],sound:!0,lastTick:0,timers:new Set,roundNo:0,k:0,hitAt:0,P:0,results:[null,null,null,null],hitGroup:null,hitEntry:null,autoLeft:Math.max(0,Math.floor(+i.autoPull||0)),autoRun:!1,forceHit:(/\bslothit=(\d)/.exec(location.search)||[])[1]};let d=Z;function g(){let j=window.innerWidth,dt=window.innerHeight,at=Math.min(j/1760,dt/1e3)||1;s.style.width=`${j/at}px`,s.style.height=`${dt/at}px`,s.style.transform=`scale(${at})`;let xt=a.clientWidth,J=a.clientHeight;!xt||!J||(o.setPixelRatio(Math.min(1.75,(window.devicePixelRatio||1)*at)),o.setSize(xt,J,!1),l.aspect=xt/J,l.position.z=tr.z*Math.max(1,1.25/l.aspect),l.updateProjectionMatrix())}g(),window.addEventListener("resize",g),Z.resize=g;let x=new te,m=new ce;(function j(dt){if(Z!==d)return;Z.raf=requestAnimationFrame(j);let at=(dt-Z.t0)/1e3;Z.root.rotation.y=Math.sin(at*.4)*.05,Z.root.position.y=Math.sin(at*.8)*.02;for(let xt=0;xt<Z.nb;xt++){let J;at<Z.flashUntil?J=Math.floor(at*9)%2===0:Z.pending?J=(xt+Math.floor(at*4))%2===0:Z.spinning?J=(xt+Math.floor(at*14))%3===0:J=(xt+Math.floor(at*2.5))%8===0,Z.bulbs.setColorAt(xt,x.set(J?16769658:7228948)),Z.halo.setMatrixAt(xt,m.makeScale(J?1:0,J?1:0,1).setPosition(Z.bulbPos[xt][0],Z.bulbPos[xt][1],ke+.2))}Z.bulbs.instanceColor.needsUpdate=!0,Z.halo.instanceMatrix.needsUpdate=!0,l.lookAt(tr.x,0,0),o.render(Z.scene,l)})(performance.now());let f=j=>s.querySelector(j),w=j=>[...s.querySelectorAll(j)],M=f(".sl-pull"),A=f(".sl-reveal"),F=f(".sl-stat"),E=f(".sl-card"),P=f(".sl-hist"),L=f(".sl-rn"),S=f(".sl-flash"),v=w(".sl-g"),R=w(".sl-puns li"),V=(j,dt)=>{let at=setTimeout(()=>{Z===d&&(Z.timers.delete(at),j())},dt);Z.timers.add(at)},O=j=>{F.innerHTML=j},B=()=>{S.classList.remove("go"),S.offsetWidth,S.classList.add("go")};function $(j,dt){let at=Z.sign.material.map;Z.sign.material.map=zh(j,dt),Z.sign.material.needsUpdate=!0,at.dispose()}function k(){v.forEach((j,dt)=>{let at=Z.results[dt];j.className="sl-g"+(at?" "+at:"")+(dt===Z.k&&!Z.over&&!Z.pending?" cur":""),j.querySelector("em").textContent=at==="hit"?"\u4E2D\u4E86":at==="safe"?"\u5B89\u5168":"\u5F85\u62BD"})}function ht(){P.innerHTML=Z.hist.length?Z.hist.slice(0,16).map(j=>`${j.t}\u3000\u7B2C ${j.k+1} \u62C9\u3000<b>${Ge(j.g)}</b>\u3000${j.hit?`<i>\u4E2D\u4E86${j.pun?" \xB7 "+Ge(j.pun):""}</i>`:"\u5B89\u5168"}`).join("<br>"):'<span style="opacity:.6">\u8FD8\u6CA1\u62C9\u8FC7\uFF0C\u6BCF\u4E00\u62C9\u7684\u7ED3\u679C\u90FD\u8BB0\u5728\u8FD9\u91CC</span>'}function X(){Z.over?(M.textContent="\u518D\u6765\u4E00\u8F6E",M.classList.add("again")):(M.textContent=`\u7B2C ${Z.k+1} \u62C9 \xB7 ${t[Z.k]}`,M.classList.remove("again"))}function yt(){Z.roundNo++,Z.k=0,Z.hitAt=Z.forceHit!=null?+Z.forceHit%4:Pn(4),Z.P=Pn(e.length),Z.results=[null,null,null,null],Z.pending=!1,Z.over=!1,Z.hitGroup=null,Z.hitEntry=null,E.classList.remove("flip","armed"),R.forEach(j=>j.classList.remove("on","off")),f(".sl-front span").textContent="\u4E2D\u4E86\u7684\u7EC4\uFF0C\u7FFB\u8FD9\u5F20\u770B\u60E9\u7F5A",f(".sl-back small").textContent="",f(".sl-back b").textContent="",L.textContent=Z.roundNo>1?`\u7B2C ${Z.roundNo} \u8F6E`:"\u56DB\u62C9\uFF0C\u6B63\u597D\u4E00\u6B21\u4E2D",$("\u60E9\u3000\u7F5A","#ffd84a"),k(),ht(),X(),M.disabled=!1,M.hidden=!1,A.classList.remove("on"),O(`\u8F6E\u5230 <b>${Ge(t[0])}</b>\uFF0C\u62C9\u6746\u3001\u70B9\u673A\u5668\u6216\u6309\u7A7A\u683C`)}let St=j=>Z.pos[j][Pn(2)];function Ct(j){if(j){let J=Pn(6);return[St(J),St(J),St(J)]}let dt=Pn(6),at;do at=Pn(6);while(at===dt);if(Pn(2)){let J=[dt,dt,dt];return J[[2,2,0,1][Pn(4)]]=at,J.map(St)}let xt;do xt=Pn(6);while(xt===dt||xt===at);return[dt,at,xt].map(St)}function Gt(){if(Z!==d||Z.spinning||Z.pending)return;if(Z.over){yt();return}Z.spinning=!0,M.disabled=!0,M.textContent="\u8F6C\u8D77\u6765\u4E86\u2026";let j=Z.k,dt=t[j],at=j===Z.hitAt,xt=Ct(at);$("\u60E9\u3000\u7F5A","#ffd84a"),k(),O(`<b>${Ge(dt)}</b> \u62C9\u4E86\uFF0C\u8F6C\u8D77\u6765\u4E86\u2026\u2026`);let J=Z.lever,it=performance.now();(function T(Ut){if(Z!==d)return;let lt=Math.min(1,(Ut-it)/750);J.rotation.x=Math.sin(lt*Math.PI)*1.25,lt<1&&requestAnimationFrame(T)})(it),Xn(220,.12,0,"triangle",.1),Z.reels.forEach((T,Ut)=>{let lt=nr*(xt[Ut]+.5),_t=T.rotation.x,gt=(_t%Ni+Ni)%Ni,Vt=lt-gt;Vt<=0&&(Vt+=Ni);let At=_t+Vt+Ni*(3+Ut*2),_=1900+Ut*650,y=400,z=performance.now(),Y=Math.floor(_t/nr);(function st(tt){if(Z!==d)return;let vt=tt-z;if(vt<_)T.rotation.x=_t+(At-_t)*V0(vt/_);else{let Tt=Math.min(1,(vt-_)/y);T.rotation.x=At+nr*.33*Math.sin(Tt*Math.PI)*(1-Tt)}let Mt=Math.floor(T.rotation.x/nr);Mt!==Y&&(Y=Mt,tt-Z.lastTick>45&&(Z.lastTick=tt,tx())),vt<_+y?requestAnimationFrame(st):(T.rotation.x=lt,ex(),Ut===2&&se(j,at))})(z)})}function se(j,dt){Z.spinning=!1;let at=t[j];Z.results[j]=dt?"hit":"safe",Z.k=j+1;let xt={t:new Date().toTimeString().slice(0,5),k:j,g:at,hit:dt,pun:""};Z.hist.unshift(xt),ht(),dt?(Z.pending=!0,Z.hitGroup=at,Z.hitEntry=xt,Z.flashUntil=(performance.now()-Z.t0)/1e3+3.2,$(`${at} \u4E2D\u4E86\uFF01`,"#ffd84a"),ix(),B(),E.classList.add("armed"),f(".sl-front span").textContent=`${at} \u4E2D\u4E86\uFF0C\u70B9\u300C\u63ED\u79D8\u60E9\u7F5A\u300D`,M.hidden=!0,A.classList.add("on"),O(`<i>${Ge(at)} \u4E2D\u4E86\uFF01</i>\u4E09\u4E2A\u4E00\u6837\uFF0C\u70B9\u300C\u63ED\u79D8\u60E9\u7F5A\u300D`),Z.autoRun&&V(Q,2500)):($(`${at} \u5B89\u5168`,"#7cd992"),nx(),Z.k>=4?ft():(X(),M.disabled=!1,O(`<b>${Ge(at)}</b> \u5B89\u5168\u3002\u8F6E\u5230 <b>${Ge(t[Z.k])}</b>`),Z.autoLeft>0&&V(Lt,1100))),k()}function Q(){if(Z!==d||!Z.pending)return;Z.pending=!1;let j=e[Z.P],dt=Z.hitGroup;f(".sl-back small").textContent=`${dt} \u7684\u60E9\u7F5A`;let at=f(".sl-back b");at.textContent=j,at.style.fontSize=j.length>8?"26px":"",E.classList.add("flip"),R.forEach((xt,J)=>{xt.classList.toggle("on",J===Z.P),xt.classList.toggle("off",J!==Z.P)}),$(j,"#ff6a3d"),sx(),B(),Z.flashUntil=(performance.now()-Z.t0)/1e3+1.6,Z.hitEntry&&(Z.hitEntry.pun=j,ht()),A.classList.remove("on"),M.hidden=!1,Z.k>=4?ft():(X(),M.disabled=!1,O(`<i>${Ge(dt)}</i>\uFF1A${Ge(j)}\u3002\u8F6E\u5230 <b>${Ge(t[Z.k])}</b>`),Z.autoLeft>0&&V(Lt,1800)),k()}function ft(){Z.over=!0,Z.autoLeft=0,X(),M.disabled=!1,L.textContent="\u672C\u8F6E\u7ED3\u675F",O(`\u672C\u8F6E\u7ED3\u675F \xB7 <i>${Ge(Z.hitGroup)}</i> \u4E2D\u4E86\uFF1A${Ge(e[Z.P])}`),k(),Z.results[3]==="safe"&&V(()=>{Z.over&&$(`${Z.hitGroup}\uFF1A${e[Z.P]}`,"#ff6a3d")},1600)}function Lt(){Z!==d||Z.autoLeft<=0||Z.spinning||Z.pending||Z.over||(Z.autoLeft--,Z.autoRun=!0,Gt())}function pt(){Z===d&&(Z.gest=!0,Z.sound&&Gh(),Z.pending?Q():(Z.autoRun=!1,Gt()))}M.addEventListener("click",pt),A.addEventListener("click",pt),r.addEventListener("click",pt),E.addEventListener("click",()=>{Z===d&&Z.pending&&pt()}),v.forEach((j,dt)=>{let at=j.querySelector("input");at.addEventListener("change",()=>{t[dt]=at.value.trim()||ga[dt],at.value=t[dt];try{localStorage.setItem("slot.groups",JSON.stringify(t))}catch{}!Z.over&&!Z.spinning&&!Z.pending&&(X(),Z.k===dt&&O(`\u8F6E\u5230 <b>${Ge(t[dt])}</b>\uFF0C\u62C9\u6746\u3001\u70B9\u673A\u5668\u6216\u6309\u7A7A\u683C`))}),at.addEventListener("keydown",xt=>{xt.key==="Enter"&&at.blur()})}),f(".sl-snd").addEventListener("change",j=>{Z.sound=j.target.checked}),f(".sl-x").addEventListener("click",ba),Z.onKey=j=>{j.key==="Escape"?(j.stopImmediatePropagation(),ba()):(j.key===" "||j.key==="Enter")&&!/input/i.test(j.target.tagName)&&(j.preventDefault(),j.stopImmediatePropagation(),pt())},window.addEventListener("keydown",Z.onKey,!0),yt(),Z.autoLeft>0&&V(Lt,700)}function ba(){if(!Z)return;let i=Z;Z=null,cancelAnimationFrame(i.raf),i.timers.forEach(clearTimeout),window.removeEventListener("resize",i.resize),window.removeEventListener("keydown",i.onKey,!0),i.scene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(t.material.map&&t.material.map.dispose(),t.material.dispose())}),i.scene.environment&&i.scene.environment.dispose(),i.renderer.dispose();try{i.renderer.forceContextLoss()}catch{}i.ov.remove(),document.body.classList.remove("overlay-open"),ci&&ci.state==="running"&&ci.suspend().catch(()=>{})}var Zl={};Sa(Zl,{mount:()=>yx});var kh={type:"change"},Jl={type:"start"},Wh={type:"end"},Ma=new fs,Vh=new pn,ax=Math.cos(70*wh.DEG2RAD),Ne=new C,Ye=2*Math.PI,ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ql=1e-6,Ss=class extends ha{constructor(t,e=null){super(t,e),this.state=ye.NONE,this.enabled=!0,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ci.ROTATE,MIDDLE:Ci.DOLLY,RIGHT:Ci.PAN},this.touches={ONE:Di.ROTATE,TWO:Di.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new qe,this._lastTargetPosition=new C,this._quat=new qe().setFromUnitVectors(t.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ri,this._sphericalDelta=new Ri,this._scale=1,this._panOffset=new C,this._rotateStart=new ct,this._rotateEnd=new ct,this._rotateDelta=new ct,this._panStart=new ct,this._panEnd=new ct,this._panDelta=new ct,this._dollyStart=new ct,this._dollyEnd=new ct,this._dollyDelta=new ct,this._dollyDirection=new C,this._mouse=new ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=lx.bind(this),this._onPointerDown=ox.bind(this),this._onPointerUp=cx.bind(this),this._onContextMenu=gx.bind(this),this._onMouseWheel=fx.bind(this),this._onKeyDown=dx.bind(this),this._onTouchStart=px.bind(this),this._onTouchMove=mx.bind(this),this._onMouseDown=hx.bind(this),this._onMouseMove=ux.bind(this),this._interceptControlDown=xx.bind(this),this._interceptControlUp=vx.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(kh),this.update(),this.state=ye.NONE}update(t=null){let e=this.object.position;Ne.copy(e).sub(this.target),Ne.applyQuaternion(this._quat),this._spherical.setFromVector3(Ne),this.autoRotate&&this.state===ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ye:n>Math.PI&&(n-=Ye),s<-Math.PI?s+=Ye:s>Math.PI&&(s-=Ye),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ne.setFromSpherical(this._spherical),Ne.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ne),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ne.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new C(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ne.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ma.origin.copy(this.object.position),Ma.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ma.direction))<ax?this.object.lookAt(this.target):(Vh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ma.intersectPlane(Vh,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ql||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ql||this._lastTargetPosition.distanceToSquared(this.target)>ql?(this.dispatchEvent(kh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ye/60*this.autoRotateSpeed*t:Ye/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ne.setFromMatrixColumn(e,0),Ne.multiplyScalar(-t),this._panOffset.add(Ne)}_panUp(t,e){this.screenSpacePanning===!0?Ne.setFromMatrixColumn(e,1):(Ne.setFromMatrixColumn(e,0),Ne.crossVectors(this.object.up,Ne)),Ne.multiplyScalar(t),this._panOffset.add(Ne)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ne.copy(s).sub(this.target);let r=Ne.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ye*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ye*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Ye*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Ye*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Ye*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Ye*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ye*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ye*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ct,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function ox(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function lx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function cx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wh),this.state=ye.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function hx(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ci.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ye.DOLLY;break;case Ci.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ye.ROTATE}break;case Ci.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ye.PAN}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(Jl)}function ux(i){switch(this.state){case ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function fx(i){this.enabled===!1||this.enableZoom===!1||this.state!==ye.NONE||(i.preventDefault(),this.dispatchEvent(Jl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Wh))}function dx(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function px(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Di.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ye.TOUCH_ROTATE;break;case Di.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ye.TOUCH_PAN;break;default:this.state=ye.NONE}break;case 2:switch(this.touches.TWO){case Di.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ye.TOUCH_DOLLY_PAN;break;case Di.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ye.TOUCH_DOLLY_ROTATE;break;default:this.state=ye.NONE}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(Jl)}function mx(i){switch(this._trackPointer(i),this.state){case ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ye.NONE}}function gx(i){this.enabled!==!1&&i.preventDefault()}function xx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function vx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Xh=[{t:"\u4E3B\u63A7\u6A21\u5757\uFF1A\u82AF\u7247\u3001\u95EA\u5B58\u3001\u5929\u7EBF\u90FD\u5728\u91CC\u9762",p:[-1.45,.45,0]},{t:"\u5929\u7EBF",p:[-2.65,.25,0]},{t:"\u9488\u811A\uFF1A\u6309\u952E\u3001\u5587\u53ED\u3001\u5C4F\u5E55\u4ECE\u8FD9\u91CC\u63A5",p:[0,-.5,1.1]},{t:"USB \u53E3\uFF1A\u4F9B\u7535\uFF0C\u4E5F\u662F\u5199\u7A0B\u5E8F\u7684\u7EBF",p:[2.5,.3,.6]},{t:"\u6309\u952E\uFF1A\u4E00\u4E2A\u91CD\u542F\uFF0C\u4E00\u4E2A\u8FDB\u70E7\u5F55",p:[1.6,.35,-.7]},{t:"\u706F",p:[.9,.3,.45]},{t:"\u7A33\u538B\uFF1A5 \u4F0F\u53D8 3.3 \u4F0F",p:[.2,.3,-.35]}];function yx(i){let t=document.createElement("canvas");i.prepend(t);let e=document.createElement("div");e.style.cssText="position:absolute;inset:0;pointer-events:none;display:none",i.appendChild(e);let n=new ri({canvas:t,antialias:!0,alpha:!0});n.setPixelRatio(Math.min(2,devicePixelRatio||1)),n.outputColorSpace=Ee,n.toneMapping=Ii,n.toneMappingExposure=1.1;let s=new En,r=new _n(n);s.environment=r.fromScene(new li,.04).texture,s.environmentIntensity=.5,r.dispose(),s.add(new oi(16774358,1315084,1.2));let a=new Vn(16777215,2.2);a.position.set(3,6,4),s.add(a);let o=new Tn(16106496,18,20);o.position.set(-3,3,-2),s.add(o);let l=new Re(30,1,.1,100),c=new C(2.6,4.6,8.6);l.position.copy(c);let h=new Ss(l,t);h.enableDamping=!0,h.autoRotate=!0,h.autoRotateSpeed=1,h.minDistance=3.5,h.maxDistance=12,h.target.set(0,0,0);let u={pcb:new de({color:1842720,roughness:.55,metalness:.25}),can:new de({color:10856878,roughness:.3,metalness:.85}),gold:new de({color:14201418,roughness:.35,metalness:.9}),black:new de({color:723724,roughness:.6,metalness:.1}),chip:new de({color:921104,roughness:.4,metalness:.2}),led:new de({color:16769162,emissive:16106496,emissiveIntensity:1.6,roughness:.3}),copper:new de({color:13208122,roughness:.4,metalness:.8})},p=new Ce;s.add(p);let d=(v,R,V,O,B)=>{let $=new $t(v,R);return $.position.set(V,O,B),p.add($),$};d(new fe(5.2,.12,2.3),u.pcb,0,0,0),d(new fe(1.9,.32,1.55),u.can,-1.45,.22,0);let g=document.createElement("canvas");g.width=512,g.height=256;let x=g.getContext("2d");x.fillStyle="#a5a9ae",x.fillRect(0,0,512,256),x.fillStyle="#2a2c30",x.textAlign="center",x.textBaseline="middle",x.font='700 92px "Inter Tight", Helvetica, Arial, sans-serif',x.fillText("ESP32",256,104),x.font="500 38px Helvetica, Arial, sans-serif",x.fillText("WiFi \xB7 Bluetooth",256,192);let m=new ai(g);m.colorSpace=Ee;let f=d(new ze(1.5,.75),new de({map:m,roughness:.35,metalness:.7}),-1.45,.386,0);f.rotation.x=-Math.PI/2,d(new fe(.5,.08,1.55),u.pcb,-2.65,.08,0);for(let v=0;v<6;v++)d(new fe(.06,.03,1.2-v*.14),u.copper,-2.82+v*.07,.14,0);for(let v=0;v<5;v++)d(new fe(.4,.03,.06),u.copper,-2.65,.14,-.55+v*.275);[-1,1].forEach(v=>{d(new fe(4,.26,.26),u.black,0,-.19,v);for(let R=0;R<20;R++)d(new fe(.08,.9,.08),u.gold,-1.9+R*.2,-.55,v)}),[.6,-.6].forEach(v=>d(new fe(.9,.32,.36),u.can,2.35,.22,v)),[.7,-.7].forEach(v=>{d(new fe(.36,.18,.36),u.black,1.6,.15,v),d(new Je(.09,.09,.1,16),u.chip,1.6,.29,v)}),d(new fe(.14,.08,.14),u.led,.9,.1,.45),d(new fe(.5,.14,.5),u.chip,.2,.13,-.35),d(new fe(.6,.1,.6),u.chip,1.1,.11,.1);for(let v=0;v<8;v++)d(new fe(.03,.02,.5),u.copper,-.4+v*.18,.07,.2);let w=new $t(new ia(3.6,48),new De({color:1249289}));w.rotation.x=-Math.PI/2,w.position.y=-1,s.add(w);let M=Xh.map(v=>{let R=document.createElement("div");return R.className="board-lbl",R.textContent=v.t,e.appendChild(R),R}),A=0,F=!1,E=new C;function P(){let v=i.clientWidth,R=i.clientHeight;!v||!R||(n.setSize(v,R,!1),l.aspect=v/R,l.updateProjectionMatrix())}function L(){if(A=requestAnimationFrame(L),h.update(),n.render(s,l),F){let v=i.clientWidth,R=i.clientHeight;Xh.forEach((V,O)=>{E.set(V.p[0],V.p[1],V.p[2]).applyMatrix4(p.matrixWorld).project(l),M[O].style.left=`${(E.x+1)/2*v}px`,M[O].style.top=`${(1-E.y)/2*R}px`,M[O].style.opacity=E.z<1?1:0})}}P(),L();let S=new ResizeObserver(P);return S.observe(i),{destroy(){cancelAnimationFrame(A),S.disconnect(),h.dispose(),n.dispose(),t.remove(),e.remove()},spin(v){h.autoRotate=!!v},labels(v){F=!!v,e.style.display=v?"block":"none"},reset(){l.position.copy(c),h.target.set(0,0,0),h.update()},resize:P}}var Yl={};Sa(Yl,{mount:()=>Ix});var jh="data:image/jpeg;base64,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",Kh="data:image/jpeg;base64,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fpHQaQGloAAMUUUUAFFFJmgBaKKKAEIpRRmigBMUtFFABRRRQAUmKWigAooozQAUUUUAFFFFABRQDmgmgApCKWigApAKWigAoozijOaAEPWlFGaKACiiigAoooJxQAUmOaWigAooooAKKDRQAUGkJoNAH//T+MAa+/v2Gv8AkK+I/wDrnF/WvgEV9+fsMn/ia+JP9yL+tAH6S0UUUAFFFFABRiik70ALRRRQAYooooAKKKKACiikNAC0UCkOaAFoxRRQAUUGgdKACiiigAooooAKKKKACiimDOaAH0UUUAGKKKKACiiigAooooAKKKTmgBaKKKACikNAoAWg0nelNAH/1Pi4Gvv39hjnVfEg/wBiL+tfPX7RHgbwv4B8erpfhQiO1uLRLiS1D7/s0jErsySWwwAYBvX0r6E/YYONW8Sf7kX/ALNXJgMXHEUI147NGlWHJJxP0nooorrMwozRSEUALRQKTHNAC0UUUAFFFFACZpabg06gAoopCKAFooooAKKKKACiiigAzRSEGloAKKKKACiikI70ALRiiigAooooAKKKKACiiigAoopCKAFooooAKKKKACiiigApDS0hoA//1fjO6u7q/uZL2+nkuriY7nlmdpJGOMZZmJJOPU196/sMf8hbxH/uxfyavz/B7V+gH7C/Oq+I/wDdi/k1RCmoJRjsim76s/SgHmloxRVkhRRRQAUUUUAFFFFACE0ooxRQAUUUUAFBoooAKKKKACiiigAJxRRRQAUUUUAFIaWigABooooAKKKKAA0A5ooxigAooooAKD0oooAQUtGKKACiiigApM0tGKAAnFFFFABSGlpDQB//1viev0A/YV/5C3iT/ci/k1fn8DwK/QH9hX/kK+JP9yL+TUAfpVQTiiigABzRRRQAUmeaWigAooooAKKKKACiiigAoNFFABRRRQAUUUUAFFFFABRRRQAwE5p9FFABRRRQAUUUUAFFFFABRRRQAmTS0UUAFBNFFABRRRQAUUUUAFFFFABSGlpDQB//1/iHPFfoN+wpzqniTH9yL+TV+ewr9Bv2Ej/xNfEv+5F/JqAP0s70tFFABSEUuc0UAFFFFABRRRQAUUUUAFFFFACCloooAKKKKACiijNAAaBRRQAUUUUAFFFFABRRRQAUUUUABoAxRRQAUUUUAFFFBOKACikBB6UuKACkxS0UAFFFGaAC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";var qh=new te(16106496),Jh=900,Ax=700,Zh="http://www.w3.org/2000/svg",re=(i,t,e)=>new C(i,t,e),Ui=i=>i<0?0:i>1?1:i,Qe=(i,t,e)=>i+(t-i)*e,bx=re(0,1,0),Yh=re(0,0,1),rr=_x(.16,1,.3,1),Mx={panel:"\u900F\u660E\u9762\u677F",screen:"\u5706\u5C4F 360\xD7360",board:"\u4E3B\u677F",spk:"\u5587\u53ED",bat:"\u7535\u6C60",shell:"\u5916\u58F3",usbc:"Type-C",boot:"BOOT \u952E",led:"\u6307\u793A\u706F",es:"ES8311 \u97F3\u9891\u82AF\u7247",mic:"\u9EA6\u514B\u98CE",esp:"ESP32-C5 \u4E3B\u63A7\u6A21\u5757",ant:"\u5929\u7EBF",sw:"\u5F00\u5173"},Qh={1:["mic","boot"],2:["es"],3:["esp"],4:["ant"],5:["screen","spk","led"],6:["bat","usbc","sw","shell"],7:["boot","usbc"]},Sx={1:-1,2:-1,3:1,4:1,5:-1,6:-1,7:-1},wx=[[0,0],[0,1],[-1,0],[1,0],[0,2],[-1,1],[1,1],[-2,0],[2,0],[0,3],[-1,2],[1,2],[-2,1],[2,1],[0,4],[-3,0],[3,0],[-2,2],[2,2],[0,5]],ar=.04;function _x(i,t,e,n){let s=(c,h)=>1-3*h+3*c,r=(c,h)=>3*h-6*c,a=c=>3*c,o=(c,h,u)=>((s(h,u)*c+r(h,u))*c+a(h))*c,l=(c,h,u)=>3*s(h,u)*c*c+2*r(h,u)*c+a(h);return c=>{if(c<=0)return 0;if(c>=1)return 1;let h=c;for(let u=0;u<8;u++){let p=l(h,i,e);if(Math.abs(p)<1e-6)break;h-=(o(h,i,e)-c)/p}return o(h,t,n)}}function or(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new ai(n);return s.colorSpace=Ee,s}function Ex(){return or(512,512,i=>{i.fillStyle="#000",i.fillRect(0,0,512,512),i.strokeStyle="rgba(255,255,255,.06)",i.lineWidth=4,i.beginPath(),i.arc(256,256,226,0,Math.PI*2),i.stroke(),i.fillStyle="#f3efe6",[[176,236,-.12],[336,236,.12]].forEach(([t,e,n])=>{i.beginPath(),i.ellipse(t,e,30,48,n,0,Math.PI*2),i.fill()}),i.strokeStyle="#f3efe6",i.lineWidth=15,i.lineCap="round",i.beginPath(),i.arc(256,292,44,Math.PI*.18,Math.PI*.82),i.stroke(),i.fillStyle="rgba(245,196,0,.5)",[[124,300],[388,300]].forEach(([t,e])=>{i.beginPath(),i.ellipse(t,e,20,11,0,0,Math.PI*2),i.fill()})})}function Tx(){return or(256,128,i=>{i.translate(128,64),i.scale(2,1);let t=i.createRadialGradient(0,0,0,0,0,64);t.addColorStop(0,"rgba(245,196,0,.26)"),t.addColorStop(.45,"rgba(245,196,0,.09)"),t.addColorStop(1,"rgba(245,196,0,0)"),i.fillStyle=t,i.fillRect(-64,-64,128,128)})}function Px(){let i=[new ct(.72,.5),new ct(.8,.5)],t=12;for(let e=0;e<=t;e++){let n=Math.PI/6-(Math.PI/6+Math.PI/2)*(e/t);i.push(new ct(Math.cos(n),Math.sin(n)))}return i}function Rx(i){let n=i.length-1,s=[-.5,-.33,-.165,0,.165,.33,.5],r=[.5,.74,.9,.96,.9,.74,.5],a=.062,o=.007;return or(1024,512,l=>{let c=l.createImageData(1024,512),h=c.data,u=(p,d,g,x,m)=>{let f=Math.max(0,Math.abs(p)-(g-m)),w=Math.max(0,Math.abs(d)-(x-m));return Math.hypot(f,w)-m};for(let p=0;p<512;p++){let d=1-(p+.5)/512,g=d*n,x=Math.min(n-1,Math.floor(g)),m=g-x,f=Qe(i[x].x,i[x+1].x,m),w=Qe(i[x].y,i[x+1].y,m);for(let M=0;M<1024;M++){let A=(M+.5)/1024*Math.PI*2,F=-f*Math.sin(A),E=f*Math.cos(A),P=1,L=255;if(w<-.05){for(let v=0;v<7;v++){let R=Math.max(0,Math.abs(F)-(r[v]/2-a/2));P=Math.min(P,Math.hypot(R,E-s[v])-a/2)}P=Math.min(P,u(F+.765,E,.06,.14,.045),u(F+.64,E,.032,.06,.022),Math.hypot(F+.76,E-.45)-.034,Math.hypot(F+.76,E+.45)-.034),(E/.21)**2+((F+.715)/.135)**2<1&&(L=232)}let S=(p*1024+M)*4;h[S]=h[S+1]=h[S+2]=L,h[S+3]=Math.round(255*Ui(.5+P/o))}}l.putImageData(c,0,0)})}function $h(i){let e=i?.405:.191,n=i?-.191:-.405,s=Math.acos(e/.49),r=Math.acos(n/.49),a=new kn;return a.moveTo(e,.49*Math.sin(s)),a.absarc(0,0,.49,s,r,!1),a.lineTo(n,-.49*Math.sin(r)),a.absarc(0,0,.49,-r,-s,!1),a.closePath(),a}function tu(i,t,e,n,s){let r=i.attributes.uv,a=i.attributes.position;for(let o=0;o<r.count;o++)r.setXY(o,(a.getX(o)-t)/(e-t),(a.getY(o)-n)/(s-n));r.needsUpdate=!0}var Cx=i=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=e,n.src=i}),Dx=new ce().makeBasis(re(0,0,1),re(-1,0,0),re(0,-1,0)),eu=new ce().makeBasis(re(0,0,-1),re(-1,0,0),re(0,1,0));function Ix(i){let t=()=>i.clientWidth||660,e=()=>i.clientHeight||430,n=document.createElement("canvas");i.prepend(n);let s=document.createElement("div");s.style.cssText="position:absolute;inset:0;pointer-events:none;z-index:2;overflow:hidden",i.appendChild(s);let r=document.createElementNS(Zh,"svg");r.setAttribute("style","position:absolute;left:0;top:0;width:100%;height:100%"),s.appendChild(r);let a=i.querySelector('.moji-ui button[data-x="explode"]'),o=D=>{a&&a.classList.toggle("on",!!D)};o(!1);let l=new ri({canvas:n,antialias:!0,alpha:!0});l.setPixelRatio(Math.min(2,devicePixelRatio||1)),l.outputColorSpace=Ee,l.toneMapping=Ii,l.toneMappingExposure=1.05;let c=new En,h=new _n(l),u=h.fromScene(new li,.04).texture;c.environment=u,c.environmentIntensity=.55,h.dispose(),c.add(new oi(16774358,1315084,1.1));let p=new Vn(16777215,1.9);p.position.set(3,6,5),c.add(p);let d=new Tn(16106496,14,24);d.position.set(-4,3,-3),c.add(d);let g=new Re(28,t()/e(),.1,100),x=new Ss(g,n);x.enableDamping=!0,x.enablePan=!1,x.autoRotate=!0,x.autoRotateSpeed=1,x.minDistance=2.5,x.maxDistance=24,x.minPolarAngle=.35,x.maxPolarAngle=Math.PI*.56;let m=(D,W)=>({theta:Math.atan2(Math.cos(D),Math.sin(D)),phi:Math.PI/2-W}),f=m(.63,.45),w=m(.84,.38),M=m(.9,.21),A=m(.84,.38),F=l.capabilities.getMaxAnisotropy(),E=Ex();E.center.set(.5,.5),E.rotation=Math.PI;let P=Px(),L=Rx(P);L.anisotropy=F;let S=or(512,384,D=>{D.fillStyle="#b8bcc2",D.fillRect(0,0,512,384),D.fillStyle="#2a2c30",D.textAlign="center",D.textBaseline="middle",D.font='700 110px "Inter Tight", Helvetica, Arial, sans-serif',D.fillText("ESP32-C5",256,150),D.font="500 54px Helvetica, Arial, sans-serif",D.fillText("Wi-Fi 6 \xB7 Bluetooth 5",256,268)}),v=or(512,290,D=>{D.fillStyle="#1b1b1e",D.fillRect(0,0,512,290),D.fillStyle="#e9e4d8",D.textAlign="center",D.textBaseline="middle",D.font='700 96px "Inter Tight", Helvetica, Arial, sans-serif',D.fillText("Li-Po",256,100),D.font="500 64px Helvetica, Arial, sans-serif",D.fillText("500 mAh \xB7 3.7 V",256,210)}),R={shell:new de({color:15986921,roughness:.5,metalness:0,map:L,alphaTest:.5,side:mn}),glass:new de({color:16777215,roughness:.05,metalness:.25,transparent:!0,opacity:.25,depthWrite:!1}),black:new de({color:789518,roughness:.45,metalness:.15}),face:new de({color:1315860,map:E,emissive:16777215,emissiveMap:E,emissiveIntensity:.85,roughness:.25,metalness:.1}),pcb:new de({color:15131092,roughness:.62,metalness:.05}),chip:new de({color:1579035,roughness:.5,metalness:.2}),silver:new de({color:12106946,roughness:.32,metalness:.85}),gold:new de({color:14201418,roughness:.35,metalness:.9}),bat:new de({color:13225168,roughness:.4,metalness:.72}),led:new de({color:16774092,emissive:16769696,emissiveIntensity:.6,roughness:.3}),grey:new de({color:2829103,roughness:.6,metalness:.3})},V=[],O=[E,L,S,v],B=(D,W)=>{let q=R[D].clone();return W&&W(q),q.userData.base={e:q.emissive.clone(),i:q.emissiveIntensity,o:q.opacity,t:q.transparent},V.push(q),q},$=new Ce;c.add($);let k={},ht=[],X=[],yt=[];function St(D,W,q,et){let bt=Object.assign({id:D,obj:W,mats:q,name:Mx[D],glow:.7,dim:.35,aR:.3,ext:[.3,.3,.3],state:"base"},et);return k[D]=bt,W.traverse(Ot=>{Ot.isMesh&&(Ot.userData.pid=D,yt.push(Ot))}),bt}function Ct(D,W,q,et,bt,Ot,Ht,zt,qt){$.add(W),W.position.copy(et);let b=St(D,W,q,Object.assign({home:et.clone(),awayN:bt.clone(),awayW:Ot.clone(),away:bt.clone(),delay:Ht,rdelay:zt,p:0,p0:0,p1:0,t0:0},qt));return ht.push(b),b}let Gt=(D,W,q,et,bt,Ot,Ht,zt)=>{let qt=new $t(new fe(q,et,bt),W);return qt.position.set(Ot,Ht,zt),D.add(qt),qt},se=(D,W,q,et,bt,Ot,Ht,zt)=>{let qt=new $t(new Je(q,q,et,bt),W);return qt.position.set(Ot,Ht,zt),D.add(qt),qt};{let D=B("shell"),W=new $t(new na(P,36),D);W.rotation.z=-Math.PI/2;let q=new Ce;q.add(W),Ct("shell",q,[D],re(0,0,0),re(-2,.42,0),re(-3,-.2,0),450,0,{glow:.3,aR:1,ext:[1.02,1.02,1.02]})}{let D=B("glass"),W=new Ce;se(W,D,.72,.035,36,0,0,0).rotation.z=-Math.PI/2,Ct("panel",W,[D],re(.4825,0,0),re(1.6,-.34,0),re(2.6,.18,0),0,450,{glow:.5,aR:.72,ext:[.03,.72,.72]})}{let D=B("black"),W=B("face"),q=new Ce,et=new $t(new Je(.62,.62,.09,36),[D,W,D]);et.rotation.z=-Math.PI/2,q.add(et),Ct("screen",q,[D,W],re(.41,0,0),re(.95,-.19,0),re(1.6,.1,0),90,360,{glow:.8,aR:.62,ext:[.05,.62,.62]})}{let D=B("black"),W=B("grey"),q=new Ce;se(q,D,.36,.14,24,0,0,0).rotation.z=-Math.PI/2;let et=new $t(new ra(.12,.3,24),W);et.position.x=-.0705,et.rotation.y=-Math.PI/2,q.add(et),se(q,W,.11,.03,12,-.08,0,0).rotation.z=-Math.PI/2,Ct("spk",q,[D,W],re(-.72,.02,0),re(-1.2,.28,0),re(-1.75,-.12,0),360,90,{glow:.75,aR:.36,ext:[.1,.36,.36]})}{let D=B("bat"),W=B("gold"),q=B("chip",Ot=>{Ot.map=v,Ot.roughness=.55}),et=new Ce;Gt(et,D,.72,.13,.95,0,0,0),[-.1,.1].forEach(Ot=>Gt(et,W,.05,.02,.07,-.385,0,Ot));let bt=new $t(new ze(.6,.34),q);bt.rotation.set(-Math.PI/2,0,Math.PI/2),bt.position.set(0,.066,0),et.add(bt),Ct("bat",et,[D,W,q],re(-.12,-.5,0),re(-.55,.13,0),re(-.75,-.05,0),270,180,{glow:.6,aR:.08,ext:[.1,.4,.5]})}let Q=new Ce,ft,Lt;{let D=$h(!1),W=$h(!0),q=B("pcb");ft=B("pcb"),Lt=B("pcb");let et=new $t(new gs(W,{depth:ar,bevelEnabled:!1,curveSegments:14}),q);et.quaternion.setFromRotationMatrix(eu),et.position.y=-ar/2,Q.add(et);let bt=new Ei(D,14);tu(bt,-.4077,.1934,-.4926,.4926);let Ot=new $t(bt,ft);Ot.quaternion.setFromRotationMatrix(Dx),Ot.position.y=-ar/2-.002,Q.add(Ot);let Ht=new Ei(W,14);tu(Ht,-.1939,.4073,-.4926,.4926);let zt=new $t(Ht,Lt);zt.quaternion.setFromRotationMatrix(eu),zt.position.y=ar/2+.002,Q.add(zt),Ct("board",Q,[q,ft,Lt],re(-.13,-.7,0),re(.2,-.04,0),re(.45,-.02,0),180,270,{glow:.4,dim:.45,aR:.06,ext:[.35,.56,.36]})}let pt=!0;[[jh,()=>ft],[Kh,()=>Lt]].forEach(([D,W])=>Cx(D).then(q=>{if(!pt)return;let et=new Be(q);et.colorSpace=Ee,et.anisotropy=F,et.needsUpdate=!0,O.push(et);let bt=W();bt.map=et,bt.color.set(15723231),bt.needsUpdate=!0}).catch(()=>{}));function j(D,W,q,et,bt,Ot){let Ht=new Ce;Ht.position.set(W,et*ar/2,q),Q.add(Ht);let zt=[],qt=bt(Ht,et,zt)||.05,{lift:b=.16,...I}=Ot||{},H=St(D,Ht,zt,Object.assign({side:et,base:Ht.position.clone(),lift:re(0,et*b,0),aLocal:re(0,et*qt/2,0),l:0,l0:0,l1:0,t0:0,glow:.9},I));return X.push(H),H}j("usbc",-.405,.003,-1,(D,W,q)=>{let et=B("silver"),bt=B("chip");return q.push(et,bt),Gt(D,et,.23,.09,.27,0,W*.045,0),Gt(D,bt,.02,.05,.2,-.12,W*.045,0),.09},{lift:.2}),j("boot",-.355,-.235,-1,(D,W,q)=>{let et=B("chip"),bt=B("grey");return q.push(et,bt),Gt(D,et,.1,.04,.08,0,W*.02,0),se(D,bt,.025,.03,10,0,W*.055,0),.07},{lift:.15}),j("led",-.246,-.34,-1,(D,W,q)=>{let et=B("led");return q.push(et),Gt(D,et,.05,.03,.05,0,W*.015,0),.03},{lift:.1}),j("es",.205,-.12,-1,(D,W,q)=>{let et=B("chip");return q.push(et),Gt(D,et,.09,.025,.08,0,W*.0125,0),.025},{lift:.13}),j("mic",.35,-.159,-1,(D,W,q)=>{let et=B("silver",bt=>bt.color.set(9277590));return q.push(et),se(D,et,.035,.03,10,0,W*.015,0),.03},{lift:.12}),j("esp",0,-.017,1,(D,W,q)=>{let et=B("chip",zt=>zt.color.set(1118483)),bt=B("silver"),Ot=B("silver",zt=>{zt.map=S,zt.roughness=.4,zt.metalness=.6});q.push(et,bt,Ot),Gt(D,et,.52,.03,.803,0,W*.015,0),Gt(D,bt,.5,.07,.58,0,W*.065,-.097);let Ht=new $t(new ze(.5,.3),Ot);return Ht.rotation.set(-Math.PI/2,0,Math.PI/2),Ht.position.set(0,W*.1005,-.097),D.add(Ht),.1},{lift:.18}),j("ant",0,.3,1,(D,W,q)=>{let et=B("gold");q.push(et);let bt=W*.038;for(let Ot=0;Ot<5;Ot++)Gt(D,et,.024,.012,.17,.24-Ot*.12,bt,0);for(let Ot=0;Ot<4;Ot++)Gt(D,et,.144,.012,.024,.18-Ot*.12,bt,Ot%2?.073:-.073);return Gt(D,et,.024,.012,.1,-.24,bt,-.13),.045},{lift:.18,glow:1}),j("sw",-.438,-.01,1,(D,W,q)=>{let et=B("silver"),bt=B("chip");return q.push(et,bt),Gt(D,et,.13,.08,.18,0,W*.04,0),Gt(D,bt,.05,.035,.05,-.085,W*.06,0),.08},{lift:.15});let dt=Tx();O.push(dt);let at=new $t(new ze(1,1),new De({map:dt,transparent:!0,depthWrite:!1}));at.rotation.x=-Math.PI/2,at.position.set(0,-1.32,0),c.add(at);let xt={closed:{tg:re(0,-.08,0),d:5,home:f},open:{tg:re(-.3,0,0),d:9,home:A}},J=g.clone(),it=re(0,0,0),T=new Ri,Ut=new qe,lt=new qe;function _t(D,W,q,et){let bt=t(),Ot=e(),Ht=1-2*14/bt,zt=1-2*12/Ot,qt=-1+2*54/Ot,b=2,I=40;J.aspect=g.aspect,J.updateProjectionMatrix();for(let H=0;H<20;H++){let G=(b+I)/2;J.position.setFromSphericalCoords(G,et,q).add(W),J.lookAt(W),J.updateMatrixWorld(!0);let U=!0;for(let mt of D)if(it.copy(mt).project(J),it.x<-Ht||it.x>Ht||it.y>zt||it.y<qt){U=!1;break}U?I=G:b=G}return I}function gt(){let D=Ui((g.aspect-1.6)/1.2);ht.forEach(Ht=>Ht.away.lerpVectors(Ht.awayN,Ht.awayW,D)),A.theta=Qe(w.theta,M.theta,D),A.phi=Qe(w.phi,M.phi,D);let W=[];for(let Ht=0;Ht<26;Ht++){let zt=Ht/26*Math.PI*2;W.push(re(1.04*Math.cos(zt),1.04*Math.sin(zt),0),re(1.04*Math.cos(zt),0,1.04*Math.sin(zt)),re(0,1.04*Math.cos(zt),1.04*Math.sin(zt)))}xt.closed.d=_t(W,xt.closed.tg,f.theta,f.phi);let q=[],et=re(1e9,1e9,1e9),bt=re(-1e9,-1e9,-1e9);ht.forEach(Ht=>{let zt=Ht.away,qt=Ht.ext,b=(I,H,G)=>{let U=re(zt.x+I,zt.y+H,zt.z+G);q.push(U),et.min(U),bt.max(U)};if(Ht.id==="shell")for(let I=0;I<16;I++){let H=I/16*Math.PI*2,G=qt[1];b(G*Math.cos(H),G*Math.sin(H),0),b(G*Math.cos(H),0,G*Math.sin(H)),b(0,G*Math.cos(H),G*Math.sin(H))}else if(qt[1]===qt[2]&&qt[0]<.2)for(let I=0;I<12;I++){let H=I/12*Math.PI*2;b(-qt[0],qt[1]*Math.cos(H),qt[2]*Math.sin(H)),b(qt[0],qt[1]*Math.cos(H),qt[2]*Math.sin(H))}else for(let I=0;I<8;I++)b(I&1?qt[0]:-qt[0],I&2?qt[1]:-qt[1],I&4?qt[2]:-qt[2])});let Ot=[-.3,-.15,0,.15,.3].map(Ht=>A.theta+Ht);xt.open.tg.copy(et).add(bt).multiplyScalar(.5);for(let Ht=0;Ht<2;Ht++)xt.open.d=Math.max(...Ot.map(zt=>_t(q,xt.open.tg,zt,A.phi))),xt.open.tg.y=(et.y+bt.y)/2-.0232*xt.open.d}let Vt=!1,At=!1,_=new Set,y=new Set,z=0,Y=null,st=null,tt=0,vt=performance.now(),Mt=null,Tt=!1,jt={a:0,a0:0,a1:0,t0:0},ut={};function Nt(D,W,q){T.setFromVector3(it.copy(g.position).sub(x.target));let et=D.home.theta;for(;et-T.theta>Math.PI;)et-=Math.PI*2;for(;T.theta-et>Math.PI;)et+=Math.PI*2;Y={t0:W?-1e9:vt,dur:1e3,th0:T.theta,th1:et,ph0:T.phi,ph1:D.home.phi,d0:T.radius,d1:D.d,tg0:x.target.clone(),tg1:D.tg.clone(),live:q},W&&Xt()}function Xt(){if(!Y)return;let D=Y,W=rr(Ui((vt-D.t0)/D.dur)),q=Qe(D.th0,D.th1,W),et=Qe(D.ph0,D.ph1,W);D.live&&(T.setFromVector3(it.copy(g.position).sub(x.target)),q=T.theta,et=T.phi),x.target.lerpVectors(D.tg0,D.tg1,W),g.position.setFromSphericalCoords(Qe(D.d0,D.d1,W),et,q).add(x.target),W>=1&&(Y=null)}function Kt(D,W,q){jt.a1===D&&!W||(jt.a0=jt.a,jt.a1=D,jt.t0=W?-1e9:vt+(q||0))}function Ft(D,W){let q=At&&_.size>0,et=D?-1e9:vt+(W||0);for(let bt in k){let Ot=k[bt];Ot.state=At?y.has(bt)?"cur":_.has(bt)?"was":q?"off":"base":"base",Ot.mats.forEach(Ht=>{let zt=Ht.userData.base,qt=zt.o,b=zt.e,I=zt.i;Ot.state==="cur"?(b=qh,I=Ht.emissiveMap?1.3:Ot.glow):Ot.state==="was"?zt.i||(b=qh,I=.12):Ot.state==="off"&&(qt=Math.min(zt.o,Ot.dim)),Ht.userData.tw={o0:Ht.opacity,o1:qt,e0:Ht.emissive.clone(),e1:b,i0:Ht.emissiveIntensity,i1:I,t0:et,dur:600},(qt<1||zt.t)&&(Ht.transparent=!0)})}for(let bt in k){let Ot=At&&_.has(bt),Ht=Ot?Et(bt):ut[bt];if(!Ht)continue;Ht.on=Ot;let zt=y.has(bt),qt=Ht.el.style;qt.borderColor=zt?"#f5c400":"rgba(243,239,230,.45)",qt.color=zt?"#ffd84a":"#e8e3d6",qt.fontWeight=zt?"600":"400",qt.fontSize=zt?"16px":"15px",qt.transition=D?"none":"opacity .45s",Ht.dimmed=!zt,Ht.w=Ht.el.offsetWidth,Ht.h=Ht.el.offsetHeight}}function ae(){for(let D of V){let W=D.userData.tw;if(!W)continue;let q=rr(Ui((vt-W.t0)/W.dur));D.opacity=Qe(W.o0,W.o1,q),D.emissiveIntensity=Qe(W.i0,W.i1,q),D.emissive.lerpColors(W.e0,W.e1,q),D.alphaTest&&(D.alphaTest=Math.max(.02,D.opacity*.5)),q>=1&&(D.userData.tw=null,D.opacity>.999&&!D.userData.base.t&&(D.transparent=!1))}}function Zt(D,W){if(D=!!D,D===At&&!W)return;let q=At;At=D,o(D);let et=W?-1e9:vt;ht.forEach(bt=>{bt.p0=bt.p,bt.p1=D?1:0,bt.t0=et+(D?bt.delay:bt.rdelay)}),X.forEach(bt=>{bt.l0=bt.l,bt.l1=D?1:0,bt.t0=et+(D?700:0)}),D||Kt(0,W,0),D&&!q&&(z=W?0:vt+1e3),Ft(W,D&&!q?450:0),Nt(D?xt.open:xt.closed,W,!(D&&!q))}function ge(D,W){if(D=+D,!(D>=1&&D<=7))return;y=new Set(Qh[D]),Qh[D].forEach(et=>_.add(et));let q=!At;q||W?Zt(!0,W):Ft(!1,0),Kt(Sx[D]===1?0:Math.PI,W,q?750:0)}function N(D){let W=document.createElement("div");W.className="board-lbl",W.style.cssText="font-size:16px;opacity:0;transition:opacity .45s;left:-999px;top:-999px;"+(D||""),s.appendChild(W);let q=document.createElementNS(Zh,"line");return q.setAttribute("stroke","#f5c400"),q.setAttribute("stroke-opacity",".6"),q.setAttribute("stroke-width","1"),r.appendChild(q),{el:W,line:q,w:0,h:0,x:NaN,y:NaN,on:!1,pulse:0,dimmed:!1}}function Et(D){let W=ut[D];return W||(W=ut[D]=N(),W.el.textContent=k[D].name,W.w=W.el.offsetWidth,W.h=W.el.offsetHeight,W)}let K=N("color:#ffd84a;font-weight:600"),rt=D=>{D.el.style.opacity=0,D.line.style.opacity=0,D.x=D.y=NaN};function Dt(D){return D.id==="board"?Qe(.06,.55,D.p):D.id==="bat"?Qe(.08,.4,D.p):D.aR}function Rt(){let D=t(),W=e(),q=[],et={l:[],r:[]},bt=[],Ot=27,Ht=60,zt=3,qt=k.board,b=1e9,I=-1e9;qt.obj.getWorldPosition(it);let H=it.clone();for(let nt=0;nt<8;nt++){it.set(H.x+qt.ext[0]*(nt&1?1:-1),H.y+qt.ext[1]*(nt&2?1:-1),H.z+qt.ext[2]*(nt&4?1:-1)).project(g);let ot=(it.x+1)/2*D;b=Math.min(b,ot),I=Math.max(I,ot)}let G=(b+I)/2,U=(nt,ot,Bt)=>{if(ot.aLocal?(it.copy(ot.aLocal),ot.obj.localToWorld(it)):(ot.obj.getWorldPosition(it),it.y+=Dt(ot)),it.project(g),it.z>1)return rt(nt);let Wt={L:nt,ax:(it.x+1)/2*D,ay:(1-it.y)/2*W,isCur:Bt};ot.aLocal&&nt!==K?et[Wt.ax<G?"l":"r"].push(Wt):q.push(Wt)};for(let nt in ut){let ot=ut[nt];ot.on&&vt>=z?U(ot,k[nt],y.has(nt)):rt(ot)}for(st&&vt<st.until?U(K,k[st.id],!0):(st&&(st=null),rt(K));et.l.length-et.r.length>1;)et.l.sort((nt,ot)=>nt.ax-ot.ax),et.r.push(et.l.pop());for(;et.r.length-et.l.length>1;)et.r.sort((nt,ot)=>nt.ax-ot.ax),et.l.push(et.r.shift());let mt=(nt,ot,Bt)=>{isNaN(nt.x)?(nt.x=ot,nt.y=Bt):(nt.x+=(ot-nt.x)*.35,nt.y+=(Bt-nt.y)*.35),nt.el.style.left=`${nt.x}px`,nt.el.style.top=`${nt.y}px`,nt.el.style.opacity=nt.dimmed?.82:1,nt.el.style.scale=vt<nt.pulse?"1.12":"1"},Pt=(nt,ot,Bt,Wt,It)=>{nt.line.setAttribute("x1",ot),nt.line.setAttribute("y1",Bt),nt.line.setAttribute("x2",Wt),nt.line.setAttribute("y2",It),nt.line.style.opacity=Math.hypot(ot-Wt,Bt-It)>14?nt.dimmed?.6:1:0};for(let nt of["l","r"]){let ot=et[nt];if(!ot.length)continue;ot.sort((Qt,oe)=>Qt.ay-oe.ay);let Bt=ot.length,It=ot.reduce((Qt,oe)=>Qt+oe.ay,0)/Bt-(Bt-1)/2*Ot;It=Math.max(6+Ot/2,Math.min(W-56-(Bt-.5)*Ot,It)),ot.forEach((Qt,oe)=>{let Jt=Qt.L,Me=It+oe*Ot,ee=nt==="l"?b-16-Jt.w/2:I+16+Jt.w/2;ee=Math.min(D-Jt.w/2-4,Math.max(Jt.w/2+4,ee)),mt(Jt,ee,Me+Jt.h/2),bt.push([ee-Jt.w/2-zt,Me-Jt.h/2-zt,ee+Jt.w/2+zt,Me+Jt.h/2+zt]),Pt(Jt,nt==="l"?Jt.x+Jt.w/2:Jt.x-Jt.w/2,Jt.y-Jt.h/2,Qt.ax,Qt.ay)})}q.sort((nt,ot)=>ot.isCur-nt.isCur||nt.ax-ot.ax);for(let nt of q){let ot=nt.L,Bt=null;for(let[Wt,It]of wx){let Qt=Math.min(D-ot.w/2-4,Math.max(ot.w/2+4,nt.ax+Wt*Ht)),oe=nt.ay-10-It*Ot,Jt=oe-ot.h;if(Jt<4)continue;let Me=[Qt-ot.w/2-zt,Jt-zt,Qt+ot.w/2+zt,oe+zt];if(!bt.some(ee=>Me[0]<ee[2]&&Me[2]>ee[0]&&Me[1]<ee[3]&&Me[3]>ee[1])){Bt={x:Qt,bottom:oe,r:Me};break}}if(!Bt){let Wt=Math.min(D-ot.w/2-4,Math.max(ot.w/2+4,nt.ax)),It=Math.max(ot.h+4,nt.ay-10);Bt={x:Wt,bottom:It,r:[Wt-ot.w/2,It-ot.h,Wt+ot.w/2,It]}}bt.push(Bt.r),mt(ot,Bt.x,Bt.bottom),Pt(ot,ot.x,ot.y+8,nt.ax,nt.ay)}}let Yt=new ca,Ae=new ct,_e=null;function he(D){let W=n.getBoundingClientRect();if(!W.width||!W.height)return null;Ae.set((D.clientX-W.left)/W.width*2-1,-(D.clientY-W.top)/W.height*2+1),Yt.setFromCamera(Ae,g);let q=Yt.intersectObjects(yt,!1);return q.length?k[q[0].object.userData.pid]:null}let Ke=D=>{_e=[D.clientX,D.clientY]},rn=D=>{Mt=D,Tt=!0},ws=D=>{if(!_e)return;let W=Math.hypot(D.clientX-_e[0],D.clientY-_e[1]);if(_e=null,W>6)return;let q=he(D);if(!q)return;let et=ut[q.id];et&&et.on&&vt>=z&&At?et.pulse=vt+420:(st={id:q.id,until:vt+2600},K.el.textContent=q.name,K.w=K.el.offsetWidth,K.h=K.el.offsetHeight,K.x=NaN)};n.addEventListener("pointerdown",Ke),n.addEventListener("pointerup",ws),n.addEventListener("pointermove",rn);function Fi(){let D=i.clientWidth,W=i.clientHeight;if(!D||!W)return;l.setSize(D,W,!1);let q=D/W,et=Math.abs(q-g.aspect)>.001;g.aspect=q,g.updateProjectionMatrix(),et&&(gt(),Vt&&Nt(At?xt.open:xt.closed,!1,!0))}function vn(D){tt=requestAnimationFrame(vn),vt=D||performance.now(),ht.forEach(q=>{q.p=q.p0+(q.p1-q.p0)*rr(Ui((vt-q.t0)/Jh)),q.obj.position.lerpVectors(q.home,q.away,q.p)}),X.forEach(q=>{q.l=q.l0+(q.l1-q.l0)*rr(Ui((vt-q.t0)/Ax)),q.obj.position.copy(q.base).addScaledVector(q.lift,q.l)}),jt.a=jt.a0+(jt.a1-jt.a0)*rr(Ui((vt-jt.t0)/Jh)),Q.quaternion.multiplyQuaternions(Ut.setFromAxisAngle(bx,jt.a),lt.setFromAxisAngle(Yh,-k.board.p*Math.PI/2)),k.bat.obj.quaternion.setFromAxisAngle(Yh,-k.bat.p*Math.PI/2),$.position.y=Math.sin(vt/900)*.025;let W=k.shell.p;if(at.scale.set(Qe(3.2,6.6,W),Qe(2.2,3,W),1),at.position.x=Qe(0,-.25,W),ae(),Xt(),x.autoRotate)if(At){let q=x.getAzimuthalAngle();q>A.theta+.3?x.autoRotateSpeed=1:q<A.theta-.3&&(x.autoRotateSpeed=-1)}else x.autoRotateSpeed=1;x.update(),l.render(c,g),Rt(),Tt&&(Tt=!1,n.style.cursor=he(Mt)?"pointer":"grab")}Fi(),gt(),g.position.setFromSphericalCoords(xt.closed.d,f.phi,f.theta).add(xt.closed.tg),x.target.copy(xt.closed.tg),x.update(),Vt=!0,vn();let Hi=new ResizeObserver(Fi);Hi.observe(i);let _s={step:ge,explode:D=>Zt(D,!1),spin(D){x.autoRotate=!!D},resize:Fi,reset(){Zt(!1,!1),Nt(xt.closed,!1,!1)},destroy(){pt=!1,cancelAnimationFrame(tt),Hi.disconnect(),n.removeEventListener("pointerdown",Ke),n.removeEventListener("pointerup",ws),n.removeEventListener("pointermove",rn),x.dispose(),c.traverse(D=>{D.isMesh&&D.geometry.dispose()}),V.forEach(D=>D.dispose()),at.material.dispose(),O.forEach(D=>D.dispose()),u.dispose(),l.dispose(),l.forceContextLoss(),n.remove(),s.remove()},dbg(){T.setFromVector3(it.copy(g.position).sub(x.target));let D=[];ht.forEach(et=>{let bt=et.obj.position,Ot=et.ext;for(let Ht=0;Ht<8;Ht++){let zt=re(bt.x+(Ht&1?Ot[0]:-Ot[0]),bt.y+(Ht&2?Ot[1]:-Ot[1]),bt.z+(Ht&4?Ot[2]:-Ot[2]));$.localToWorld(zt),zt.project(g),D.push(zt)}});let W=D.map(et=>et.x),q=D.map(et=>et.y);return{theta:T.theta,phi:T.phi,r:T.radius,home:A,tg:x.target.toArray(),open:{d:xt.open.d,tg:xt.open.tg.toArray()},ndc:{x0:Math.min(...W),x1:Math.max(...W),y0:Math.min(...q),y1:Math.max(...q)},size:[t(),e()],aspect:g.aspect,exploded:At,pBoard:k.board.p,posPanel:k.panel.obj.position.toArray()}},stats(){let D={},W=0;return c.traverse(q=>{if(!q.isMesh)return;let et=(q.geometry.index?q.geometry.index.count:q.geometry.attributes.position.count)/3;W+=et;let bt=q.userData.pid||"other";D[bt]=(D[bt]||0)+et}),{rendered:l.info.render.triangles,calls:l.info.render.calls,geo:W,by:D}}};return window.__mojiLast=_s,_s}window.SlotBundle=Kl;window.BoardBundle=Zl;window.MojiBundle=Yl;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
