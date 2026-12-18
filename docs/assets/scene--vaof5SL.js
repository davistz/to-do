import{_ as Jn}from"./loader-Dp1pzeXC.js";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ql="171",Ff=0,Nc=1,Nf=2,ec=1,Mh=2,xi=3,qi=0,Mn=1,Yt=2,Hi=0,Jo=1,wi=2,zc=3,Oc=4,tc=5,Mi=100,zf=101,Of=102,Bf=103,kf=104,Wr=200,nc=201,Gf=202,Hf=203,Xr=204,qr=205,Vf=206,Wf=207,yh=208,Xf=209,qf=210,Yf=211,jf=212,Zf=213,$f=214,cl=0,ul=1,hl=2,os=3,fl=4,dl=5,pl=6,ml=7,Sh=0,Kf=1,Jf=2,Vi=0,Qf=1,ed=2,td=3,bh=4,nd=5,id=6,od=7,wh=300,ss=301,rs=302,gl=303,vl=304,Qr=306,Yr=1e3,ki=1001,xl=1002,In=1003,sd=1004,er=1005,on=1006,ya=1007,Gi=1008,Hn=1009,Eh=1010,Th=1011,Os=1012,ic=1013,So=1014,ui=1015,wo=1016,oc=1017,sc=1018,as=1020,Ah=35902,Ch=1021,Rh=1022,Rn=1023,Ph=1024,Lh=1025,Qo=1026,ls=1027,rc=1028,ac=1029,Dh=1030,lc=1031,cc=1033,zr=33776,Or=33777,Br=33778,kr=33779,_l=35840,Ml=35841,yl=35842,Sl=35843,bl=36196,wl=37492,El=37496,Tl=37808,Al=37809,Cl=37810,Rl=37811,Pl=37812,Ll=37813,Dl=37814,Ul=37815,Il=37816,Fl=37817,Nl=37818,zl=37819,Ol=37820,Bl=37821,Gr=36492,kl=36494,Gl=36495,Uh=36283,Hl=36284,Vl=36285,Wl=36286,rd=3200,Ih=3201,Fh=0,ad=1,yi="",Cn="srgb",cs="srgb-linear",jr="linear",Et="srgb",Po=7680,Bc=519,ld=512,cd=513,ud=514,Nh=515,hd=516,fd=517,dd=518,pd=519,kc=35044,zh=35048,Gc="300 es",Si=2e3,Zr=2001;class fs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const s=o.indexOf(t);s!==-1&&o.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const o=i.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,e);e.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sa=Math.PI/180,Xl=180/Math.PI;function Vs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function pt(n,e,t){return Math.max(e,Math.min(t,n))}function md(n,e){return(n%e+e)%e}function ba(n,e,t){return(1-t)*n+t*e}function Ms(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function En(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Ke{constructor(e=0,t=0){Ke.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6],this.y=o[1]*t+o[4]*i+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),o=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*i-r*o+e.x,this.y=s*o+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class et{constructor(e,t,i,o,s,r,a,l,c){et.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,o,s,r,a,l,c)}set(e,t,i,o,s,r,a,l,c){const u=this.elements;return u[0]=e,u[1]=o,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,s=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],v=i[8],g=o[0],m=o[3],p=o[6],S=o[1],_=o[4],M=o[7],E=o[2],w=o[5],T=o[8];return s[0]=r*g+a*S+l*E,s[3]=r*m+a*_+l*w,s[6]=r*p+a*M+l*T,s[1]=c*g+u*S+h*E,s[4]=c*m+u*_+h*w,s[7]=c*p+u*M+h*T,s[2]=f*g+d*S+v*E,s[5]=f*m+d*_+v*w,s[8]=f*p+d*M+v*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],o=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*r*u-t*a*c-i*s*u+i*a*l+o*s*c-o*r*l}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*r-a*c,f=a*l-u*s,d=c*s-r*l,v=t*h+i*f+o*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return e[0]=h*g,e[1]=(o*c-u*i)*g,e[2]=(a*i-o*r)*g,e[3]=f*g,e[4]=(u*t-o*l)*g,e[5]=(o*s-a*t)*g,e[6]=d*g,e[7]=(i*l-c*t)*g,e[8]=(r*t-i*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,o,s,r,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*a)+r+e,-o*c,o*l,-o*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(wa.makeScale(e,t)),this}rotate(e){return this.premultiply(wa.makeRotation(-e)),this}translate(e,t){return this.premultiply(wa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<9;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const wa=new et;function Oh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $r(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gd(){const n=$r("canvas");return n.style.display="block",n}const Hc={};function jo(n){n in Hc||(Hc[n]=!0,console.warn(n))}function vd(n,e,t){return new Promise(function(i,o){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function xd(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function _d(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Vc=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wc=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Md(){const n={enabled:!0,workingColorSpace:cs,spaces:{},convert:function(o,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Et&&(o.r=bi(o.r),o.g=bi(o.g),o.b=bi(o.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(o.applyMatrix3(this.spaces[s].toXYZ),o.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Et&&(o.r=es(o.r),o.g=es(o.g),o.b=es(o.b))),o},fromWorkingColorSpace:function(o,s){return this.convert(o,this.workingColorSpace,s)},toWorkingColorSpace:function(o,s){return this.convert(o,s,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===yi?jr:this.spaces[o].transfer},getLuminanceCoefficients:function(o,s=this.workingColorSpace){return o.fromArray(this.spaces[s].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,s,r){return o.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cs]:{primaries:e,whitePoint:i,transfer:jr,toXYZ:Vc,fromXYZ:Wc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:Vc,fromXYZ:Wc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),n}const vt=Md();function bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function es(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Lo;class yd{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Lo===void 0&&(Lo=$r("canvas")),Lo.width=e.width,Lo.height=e.height;const i=Lo.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Lo}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=$r("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const o=i.getImageData(0,0,e.width,e.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=bi(s[r]/255)*255;return i.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(bi(t[i]/255)*255):t[i]=bi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Sd=0;class Bh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Vs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?s.push(Ea(o[r].image)):s.push(Ea(o[r]))}else s=Ea(o);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ea(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let bd=0;class yn extends fs{constructor(e=yn.DEFAULT_IMAGE,t=yn.DEFAULT_MAPPING,i=ki,o=ki,s=on,r=Gi,a=Rn,l=Hn,c=yn.DEFAULT_ANISOTROPY,u=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Vs(),this.name="",this.source=new Bh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yr:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case xl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yr:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case xl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=wh;yn.DEFAULT_ANISOTROPY=1;class $e{constructor(e=0,t=0,i=0,o=1){$e.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,o){return this.x=e,this.y=t,this.z=i,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*o+r[12]*s,this.y=r[1]*t+r[5]*i+r[9]*o+r[13]*s,this.z=r[2]*t+r[6]*i+r[10]*o+r[14]*s,this.w=r[3]*t+r[7]*i+r[11]*o+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,o,s;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],v=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(v+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(c+1)/2,M=(d+1)/2,E=(p+1)/2,w=(u+f)/4,T=(h+g)/4,b=(v+m)/4;return _>M&&_>E?_<.01?(i=0,o=.707106781,s=.707106781):(i=Math.sqrt(_),o=w/i,s=T/i):M>E?M<.01?(i=.707106781,o=0,s=.707106781):(o=Math.sqrt(M),i=w/o,s=b/o):E<.01?(i=.707106781,o=.707106781,s=0):(s=Math.sqrt(E),i=T/s,o=b/s),this.set(i,o,s,t),this}let S=Math.sqrt((m-v)*(m-v)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(m-v)/S,this.y=(h-g)/S,this.z=(f-u)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wd extends fs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new $e(0,0,e,t),this.scissorTest=!1,this.viewport=new $e(0,0,e,t);const o={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new yn(o,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,o=e.textures.length;i<o;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Bh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ei extends wd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class kh extends yn{constructor(e=null,t=1,i=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=In,this.minFilter=In,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ed extends yn{constructor(e=null,t=1,i=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=In,this.minFilter=In,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hi{constructor(e=0,t=0,i=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=o}static slerpFlat(e,t,i,o,s,r,a){let l=i[o+0],c=i[o+1],u=i[o+2],h=i[o+3];const f=s[r+0],d=s[r+1],v=s[r+2],g=s[r+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=v,e[t+3]=g;return}if(h!==g||l!==f||c!==d||u!==v){let m=1-a;const p=l*f+c*d+u*v+h*g,S=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const E=Math.sqrt(_),w=Math.atan2(E,p*S);m=Math.sin(m*w)/E,a=Math.sin(a*w)/E}const M=a*S;if(l=l*m+f*M,c=c*m+d*M,u=u*m+v*M,h=h*m+g*M,m===1-a){const E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,o,s,r){const a=i[o],l=i[o+1],c=i[o+2],u=i[o+3],h=s[r],f=s[r+1],d=s[r+2],v=s[r+3];return e[t]=a*v+u*h+l*d-c*f,e[t+1]=l*v+u*f+c*h-a*d,e[t+2]=c*v+u*d+a*f-l*h,e[t+3]=u*v-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,o){return this._x=e,this._y=t,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,o=e._y,s=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(o/2),h=a(s/2),f=l(i/2),d=l(o/2),v=l(s/2);switch(r){case"XYZ":this._x=f*u*h+c*d*v,this._y=c*d*h-f*u*v,this._z=c*u*v+f*d*h,this._w=c*u*h-f*d*v;break;case"YXZ":this._x=f*u*h+c*d*v,this._y=c*d*h-f*u*v,this._z=c*u*v-f*d*h,this._w=c*u*h+f*d*v;break;case"ZXY":this._x=f*u*h-c*d*v,this._y=c*d*h+f*u*v,this._z=c*u*v+f*d*h,this._w=c*u*h-f*d*v;break;case"ZYX":this._x=f*u*h-c*d*v,this._y=c*d*h+f*u*v,this._z=c*u*v-f*d*h,this._w=c*u*h+f*d*v;break;case"YZX":this._x=f*u*h+c*d*v,this._y=c*d*h+f*u*v,this._z=c*u*v-f*d*h,this._w=c*u*h-f*d*v;break;case"XZY":this._x=f*u*h-c*d*v,this._y=c*d*h-f*u*v,this._z=c*u*v+f*d*h,this._w=c*u*h+f*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,o=Math.sin(i);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],o=t[4],s=t[8],r=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(r-o)*d}else if(i>a&&i>h){const d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(o+r)/d,this._z=(s+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-i-h);this._w=(s-c)/d,this._x=(o+r)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-i-a);this._w=(r-o)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const o=Math.min(1,t/i);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,o=e._y,s=e._z,r=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+r*a+o*c-s*l,this._y=o*u+r*l+s*a-i*c,this._z=s*u+r*c+i*l-o*a,this._w=r*u-i*a-o*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,o=this._y,s=this._z,r=this._w;let a=r*e._w+i*e._x+o*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=i,this._y=o,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-t;return this._w=d*r+t*this._w,this._x=d*i+t*this._x,this._y=d*o+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=r*h+this._w*f,this._x=i*h+this._x*f,this._y=o*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),o=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(o*Math.sin(e),o*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,t=0,i=0){z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,o=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*o,this.y=s[1]*t+s[4]*i+s[7]*o,this.z=s[2]*t+s[5]*i+s[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,s=e.elements,r=1/(s[3]*t+s[7]*i+s[11]*o+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*o+s[12])*r,this.y=(s[1]*t+s[5]*i+s[9]*o+s[13])*r,this.z=(s[2]*t+s[6]*i+s[10]*o+s[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,o=this.z,s=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*o-a*i),u=2*(a*t-s*o),h=2*(s*i-r*t);return this.x=t+l*c+r*h-a*u,this.y=i+l*u+a*c-s*h,this.z=o+l*h+s*u-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,o=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*o,this.y=s[1]*t+s[5]*i+s[9]*o,this.z=s[2]*t+s[6]*i+s[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,o=e.y,s=e.z,r=t.x,a=t.y,l=t.z;return this.x=o*l-s*a,this.y=s*r-i*l,this.z=i*a-o*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ta.copy(this).projectOnVector(e),this.sub(Ta)}reflect(e){return this.sub(Ta.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,o=this.z-e.z;return t*t+i*i+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const o=Math.sin(t)*e;return this.x=o*Math.sin(i),this.y=Math.cos(t)*e,this.z=o*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ta=new z,Xc=new hi;class Eo{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,qn):qn.fromBufferAttribute(s,r),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),tr.copy(i.boundingBox)),tr.applyMatrix4(e.matrixWorld),this.union(tr)}const o=e.children;for(let s=0,r=o.length;s<r;s++)this.expandByObject(o[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ys),nr.subVectors(this.max,ys),Do.subVectors(e.a,ys),Uo.subVectors(e.b,ys),Io.subVectors(e.c,ys),Di.subVectors(Uo,Do),Ui.subVectors(Io,Uo),to.subVectors(Do,Io);let t=[0,-Di.z,Di.y,0,-Ui.z,Ui.y,0,-to.z,to.y,Di.z,0,-Di.x,Ui.z,0,-Ui.x,to.z,0,-to.x,-Di.y,Di.x,0,-Ui.y,Ui.x,0,-to.y,to.x,0];return!Aa(t,Do,Uo,Io,nr)||(t=[1,0,0,0,1,0,0,0,1],!Aa(t,Do,Uo,Io,nr))?!1:(ir.crossVectors(Di,Ui),t=[ir.x,ir.y,ir.z],Aa(t,Do,Uo,Io,nr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const fi=[new z,new z,new z,new z,new z,new z,new z,new z],qn=new z,tr=new Eo,Do=new z,Uo=new z,Io=new z,Di=new z,Ui=new z,to=new z,ys=new z,nr=new z,ir=new z,no=new z;function Aa(n,e,t,i,o){for(let s=0,r=n.length-3;s<=r;s+=3){no.fromArray(n,s);const a=o.x*Math.abs(no.x)+o.y*Math.abs(no.y)+o.z*Math.abs(no.z),l=e.dot(no),c=t.dot(no),u=i.dot(no);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Td=new Eo,Ss=new z,Ca=new z;class $i{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Td.setFromPoints(e).getCenter(i);let o=0;for(let s=0,r=e.length;s<r;s++)o=Math.max(o,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ss.subVectors(e,this.center);const t=Ss.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),o=(i-this.radius)*.5;this.center.addScaledVector(Ss,o/i),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ca.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ss.copy(e.center).add(Ca)),this.expandByPoint(Ss.copy(e.center).sub(Ca))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const di=new z,Ra=new z,or=new z,Ii=new z,Pa=new z,sr=new z,La=new z;class Ad{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,i,o){Ra.copy(e).add(t).multiplyScalar(.5),or.copy(t).sub(e).normalize(),Ii.copy(this.origin).sub(Ra);const s=e.distanceTo(t)*.5,r=-this.direction.dot(or),a=Ii.dot(this.direction),l=-Ii.dot(or),c=Ii.lengthSq(),u=Math.abs(1-r*r);let h,f,d,v;if(u>0)if(h=r*l-a,f=r*a-l,v=s*u,h>=0)if(f>=-v)if(f<=v){const g=1/u;h*=g,f*=g,d=h*(h+r*f+2*a)+f*(r*h+f+2*l)+c}else f=s,h=Math.max(0,-(r*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(r*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-v?(h=Math.max(0,-(-r*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=v?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(r*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=r>0?-s:s,h=Math.max(0,-(r*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),o&&o.copy(Ra).addScaledVector(or,f),d}intersectSphere(e,t){di.subVectors(e.center,this.origin);const i=di.dot(this.direction),o=di.dot(di)-i*i,s=e.radius*e.radius;if(o>s)return null;const r=Math.sqrt(s-o),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,o,s,r,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,o=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,o=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,r=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,r=(e.min.y-f.y)*u),i>r||s>o||((s>i||isNaN(i))&&(i=s),(r<o||isNaN(o))&&(o=r),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>o)||((a>i||i!==i)&&(i=a),(l<o||o!==o)&&(o=l),o<0)?null:this.at(i>=0?i:o,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,i,o,s){Pa.subVectors(t,e),sr.subVectors(i,e),La.crossVectors(Pa,sr);let r=this.direction.dot(La),a;if(r>0){if(o)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Ii.subVectors(this.origin,e);const l=a*this.direction.dot(sr.crossVectors(Ii,sr));if(l<0)return null;const c=a*this.direction.dot(Pa.cross(Ii));if(c<0||l+c>r)return null;const u=-a*Ii.dot(La);return u<0?null:this.at(u/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gt{constructor(e,t,i,o,s,r,a,l,c,u,h,f,d,v,g,m){gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,o,s,r,a,l,c,u,h,f,d,v,g,m)}set(e,t,i,o,s,r,a,l,c,u,h,f,d,v,g,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=o,p[1]=s,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=v,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,o=1/Fo.setFromMatrixColumn(e,0).length(),s=1/Fo.setFromMatrixColumn(e,1).length(),r=1/Fo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*o,t[1]=i[1]*o,t[2]=i[2]*o,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,o=e.y,s=e.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(o),c=Math.sin(o),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=r*u,d=r*h,v=a*u,g=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+v*c,t[5]=f-g*c,t[9]=-a*l,t[2]=g-f*c,t[6]=v+d*c,t[10]=r*l}else if(e.order==="YXZ"){const f=l*u,d=l*h,v=c*u,g=c*h;t[0]=f+g*a,t[4]=v*a-d,t[8]=r*c,t[1]=r*h,t[5]=r*u,t[9]=-a,t[2]=d*a-v,t[6]=g+f*a,t[10]=r*l}else if(e.order==="ZXY"){const f=l*u,d=l*h,v=c*u,g=c*h;t[0]=f-g*a,t[4]=-r*h,t[8]=v+d*a,t[1]=d+v*a,t[5]=r*u,t[9]=g-f*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){const f=r*u,d=r*h,v=a*u,g=a*h;t[0]=l*u,t[4]=v*c-d,t[8]=f*c+g,t[1]=l*h,t[5]=g*c+f,t[9]=d*c-v,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){const f=r*l,d=r*c,v=a*l,g=a*c;t[0]=l*u,t[4]=g-f*h,t[8]=v*h+d,t[1]=h,t[5]=r*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+v,t[10]=f-g*h}else if(e.order==="XZY"){const f=r*l,d=r*c,v=a*l,g=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+g,t[5]=r*u,t[9]=d*h-v,t[2]=v*h-d,t[6]=a*u,t[10]=g*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cd,e,Rd)}lookAt(e,t,i){const o=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Fi.crossVectors(i,Ln),Fi.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Fi.crossVectors(i,Ln)),Fi.normalize(),rr.crossVectors(Ln,Fi),o[0]=Fi.x,o[4]=rr.x,o[8]=Ln.x,o[1]=Fi.y,o[5]=rr.y,o[9]=Ln.y,o[2]=Fi.z,o[6]=rr.z,o[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,s=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],v=i[2],g=i[6],m=i[10],p=i[14],S=i[3],_=i[7],M=i[11],E=i[15],w=o[0],T=o[4],b=o[8],y=o[12],x=o[1],C=o[5],O=o[9],N=o[13],F=o[2],j=o[6],L=o[10],q=o[14],R=o[3],H=o[7],Y=o[11],V=o[15];return s[0]=r*w+a*x+l*F+c*R,s[4]=r*T+a*C+l*j+c*H,s[8]=r*b+a*O+l*L+c*Y,s[12]=r*y+a*N+l*q+c*V,s[1]=u*w+h*x+f*F+d*R,s[5]=u*T+h*C+f*j+d*H,s[9]=u*b+h*O+f*L+d*Y,s[13]=u*y+h*N+f*q+d*V,s[2]=v*w+g*x+m*F+p*R,s[6]=v*T+g*C+m*j+p*H,s[10]=v*b+g*O+m*L+p*Y,s[14]=v*y+g*N+m*q+p*V,s[3]=S*w+_*x+M*F+E*R,s[7]=S*T+_*C+M*j+E*H,s[11]=S*b+_*O+M*L+E*Y,s[15]=S*y+_*N+M*q+E*V,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],o=e[8],s=e[12],r=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],v=e[3],g=e[7],m=e[11],p=e[15];return v*(+s*l*h-o*c*h-s*a*f+i*c*f+o*a*d-i*l*d)+g*(+t*l*d-t*c*f+s*r*f-o*r*d+o*c*u-s*l*u)+m*(+t*c*h-t*a*d-s*r*h+i*r*d+s*a*u-i*c*u)+p*(-o*a*u-t*l*h+t*a*f+o*r*h-i*r*f+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],s=e[3],r=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],v=e[12],g=e[13],m=e[14],p=e[15],S=h*m*c-g*f*c+g*l*d-a*m*d-h*l*p+a*f*p,_=v*f*c-u*m*c-v*l*d+r*m*d+u*l*p-r*f*p,M=u*g*c-v*h*c+v*a*d-r*g*d-u*a*p+r*h*p,E=v*h*l-u*g*l-v*a*f+r*g*f+u*a*m-r*h*m,w=t*S+i*_+o*M+s*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return e[0]=S*T,e[1]=(g*f*s-h*m*s-g*o*d+i*m*d+h*o*p-i*f*p)*T,e[2]=(a*m*s-g*l*s+g*o*c-i*m*c-a*o*p+i*l*p)*T,e[3]=(h*l*s-a*f*s-h*o*c+i*f*c+a*o*d-i*l*d)*T,e[4]=_*T,e[5]=(u*m*s-v*f*s+v*o*d-t*m*d-u*o*p+t*f*p)*T,e[6]=(v*l*s-r*m*s-v*o*c+t*m*c+r*o*p-t*l*p)*T,e[7]=(r*f*s-u*l*s+u*o*c-t*f*c-r*o*d+t*l*d)*T,e[8]=M*T,e[9]=(v*h*s-u*g*s-v*i*d+t*g*d+u*i*p-t*h*p)*T,e[10]=(r*g*s-v*a*s+v*i*c-t*g*c-r*i*p+t*a*p)*T,e[11]=(u*a*s-r*h*s-u*i*c+t*h*c+r*i*d-t*a*d)*T,e[12]=E*T,e[13]=(u*g*o-v*h*o+v*i*f-t*g*f-u*i*m+t*h*m)*T,e[14]=(v*a*o-r*g*o-v*i*l+t*g*l+r*i*m-t*a*m)*T,e[15]=(r*h*o-u*a*o+u*i*l-t*h*l-r*i*f+t*a*f)*T,this}scale(e){const t=this.elements,i=e.x,o=e.y,s=e.z;return t[0]*=i,t[4]*=o,t[8]*=s,t[1]*=i,t[5]*=o,t[9]*=s,t[2]*=i,t[6]*=o,t[10]*=s,t[3]*=i,t[7]*=o,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,o))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),o=Math.sin(t),s=1-i,r=e.x,a=e.y,l=e.z,c=s*r,u=s*a;return this.set(c*r+i,c*a-o*l,c*l+o*a,0,c*a+o*l,u*a+i,u*l-o*r,0,c*l-o*a,u*l+o*r,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,o,s,r){return this.set(1,i,s,0,e,1,r,0,t,o,1,0,0,0,0,1),this}compose(e,t,i){const o=this.elements,s=t._x,r=t._y,a=t._z,l=t._w,c=s+s,u=r+r,h=a+a,f=s*c,d=s*u,v=s*h,g=r*u,m=r*h,p=a*h,S=l*c,_=l*u,M=l*h,E=i.x,w=i.y,T=i.z;return o[0]=(1-(g+p))*E,o[1]=(d+M)*E,o[2]=(v-_)*E,o[3]=0,o[4]=(d-M)*w,o[5]=(1-(f+p))*w,o[6]=(m+S)*w,o[7]=0,o[8]=(v+_)*T,o[9]=(m-S)*T,o[10]=(1-(f+g))*T,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,i){const o=this.elements;let s=Fo.set(o[0],o[1],o[2]).length();const r=Fo.set(o[4],o[5],o[6]).length(),a=Fo.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),e.x=o[12],e.y=o[13],e.z=o[14],Yn.copy(this);const c=1/s,u=1/r,h=1/a;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=u,Yn.elements[5]*=u,Yn.elements[6]*=u,Yn.elements[8]*=h,Yn.elements[9]*=h,Yn.elements[10]*=h,t.setFromRotationMatrix(Yn),i.x=s,i.y=r,i.z=a,this}makePerspective(e,t,i,o,s,r,a=Si){const l=this.elements,c=2*s/(t-e),u=2*s/(i-o),h=(t+e)/(t-e),f=(i+o)/(i-o);let d,v;if(a===Si)d=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(a===Zr)d=-r/(r-s),v=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,o,s,r,a=Si){const l=this.elements,c=1/(t-e),u=1/(i-o),h=1/(r-s),f=(t+e)*c,d=(i+o)*u;let v,g;if(a===Si)v=(r+s)*h,g=-2*h;else if(a===Zr)v=s*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<16;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Fo=new z,Yn=new gt,Cd=new z(0,0,0),Rd=new z(1,1,1),Fi=new z,rr=new z,Ln=new z,qc=new gt,Yc=new hi;class ti{constructor(e=0,t=0,i=0,o=ti.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,o=this._order){return this._x=e,this._y=t,this._z=i,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const o=e.elements,s=o[0],r=o[4],a=o[8],l=o[1],c=o[5],u=o[9],h=o[2],f=o[6],d=o[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-pt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return qc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yc.setFromEuler(this),this.setFromQuaternion(Yc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ti.DEFAULT_ORDER="XYZ";class Gh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Pd=0;const jc=new z,No=new hi,pi=new gt,ar=new z,bs=new z,Ld=new z,Dd=new hi,Zc=new z(1,0,0),$c=new z(0,1,0),Kc=new z(0,0,1),Jc={type:"added"},Ud={type:"removed"},zo={type:"childadded",child:null},Da={type:"childremoved",child:null};class sn extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=sn.DEFAULT_UP.clone();const e=new z,t=new ti,i=new hi,o=new z(1,1,1);function s(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new gt},normalMatrix:{value:new et}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return No.setFromAxisAngle(e,t),this.quaternion.multiply(No),this}rotateOnWorldAxis(e,t){return No.setFromAxisAngle(e,t),this.quaternion.premultiply(No),this}rotateX(e){return this.rotateOnAxis(Zc,e)}rotateY(e){return this.rotateOnAxis($c,e)}rotateZ(e){return this.rotateOnAxis(Kc,e)}translateOnAxis(e,t){return jc.copy(e).applyQuaternion(this.quaternion),this.position.add(jc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zc,e)}translateY(e){return this.translateOnAxis($c,e)}translateZ(e){return this.translateOnAxis(Kc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ar.copy(e):ar.set(e,t,i);const o=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(bs,ar,this.up):pi.lookAt(ar,bs,this.up),this.quaternion.setFromRotationMatrix(pi),o&&(pi.extractRotation(o.matrixWorld),No.setFromRotationMatrix(pi),this.quaternion.premultiply(No.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jc),zo.child=e,this.dispatchEvent(zo),zo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ud),Da.child=e,this.dispatchEvent(Da),Da.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jc),zo.child=e,this.dispatchEvent(zo),zo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,o=this.children.length;i<o;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,e,Ld),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,Dd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));o.material=a}else o.material=s(e.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];o.animations.push(s(e.animations,l))}}if(t){const a=r(e.geometries),l=r(e.materials),c=r(e.textures),u=r(e.images),h=r(e.shapes),f=r(e.skeletons),d=r(e.animations),v=r(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),v.length>0&&(i.nodes=v)}return i.object=o,i;function r(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const o=e.children[i];this.add(o.clone())}return this}}sn.DEFAULT_UP=new z(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const jn=new z,mi=new z,Ua=new z,gi=new z,Oo=new z,Bo=new z,Qc=new z,Ia=new z,Fa=new z,Na=new z,za=new $e,Oa=new $e,Ba=new $e;class Qn{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,o){o.subVectors(i,t),jn.subVectors(e,t),o.cross(jn);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(e,t,i,o,s){jn.subVectors(o,t),mi.subVectors(i,t),Ua.subVectors(e,t);const r=jn.dot(jn),a=jn.dot(mi),l=jn.dot(Ua),c=mi.dot(mi),u=mi.dot(Ua),h=r*c-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(c*l-a*u)*f,v=(r*u-a*l)*f;return s.set(1-d-v,v,d)}static containsPoint(e,t,i,o){return this.getBarycoord(e,t,i,o,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,i,o,s,r,a,l){return this.getBarycoord(e,t,i,o,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,gi.x),l.addScaledVector(r,gi.y),l.addScaledVector(a,gi.z),l)}static getInterpolatedAttribute(e,t,i,o,s,r){return za.setScalar(0),Oa.setScalar(0),Ba.setScalar(0),za.fromBufferAttribute(e,t),Oa.fromBufferAttribute(e,i),Ba.fromBufferAttribute(e,o),r.setScalar(0),r.addScaledVector(za,s.x),r.addScaledVector(Oa,s.y),r.addScaledVector(Ba,s.z),r}static isFrontFacing(e,t,i,o){return jn.subVectors(i,t),mi.subVectors(e,t),jn.cross(mi).dot(o)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,o){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,i,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),jn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Qn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,o,s){return Qn.getInterpolation(e,this.a,this.b,this.c,t,i,o,s)}containsPoint(e){return Qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,o=this.b,s=this.c;let r,a;Oo.subVectors(o,i),Bo.subVectors(s,i),Ia.subVectors(e,i);const l=Oo.dot(Ia),c=Bo.dot(Ia);if(l<=0&&c<=0)return t.copy(i);Fa.subVectors(e,o);const u=Oo.dot(Fa),h=Bo.dot(Fa);if(u>=0&&h<=u)return t.copy(o);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return r=l/(l-u),t.copy(i).addScaledVector(Oo,r);Na.subVectors(e,s);const d=Oo.dot(Na),v=Bo.dot(Na);if(v>=0&&d<=v)return t.copy(s);const g=d*c-l*v;if(g<=0&&c>=0&&v<=0)return a=c/(c-v),t.copy(i).addScaledVector(Bo,a);const m=u*v-d*h;if(m<=0&&h-u>=0&&d-v>=0)return Qc.subVectors(s,o),a=(h-u)/(h-u+(d-v)),t.copy(o).addScaledVector(Qc,a);const p=1/(m+g+f);return r=g*p,a=f*p,t.copy(i).addScaledVector(Oo,r).addScaledVector(Bo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},lr={h:0,s:0,l:0};function ka(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Te{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,o=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.toWorkingColorSpace(this,o),this}setHSL(e,t,i,o=vt.workingColorSpace){if(e=md(e,1),t=pt(t,0,1),i=pt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,r=2*i-s;this.r=ka(r,s,e+1/3),this.g=ka(r,s,e),this.b=ka(r,s,e-1/3)}return vt.toWorkingColorSpace(this,o),this}setStyle(e,t=Cn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Cn){const i=Hh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return vt.fromWorkingColorSpace(ln.copy(this),e),Math.round(pt(ln.r*255,0,255))*65536+Math.round(pt(ln.g*255,0,255))*256+Math.round(pt(ln.b*255,0,255))}getHexString(e=Cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.fromWorkingColorSpace(ln.copy(this),t);const i=ln.r,o=ln.g,s=ln.b,r=Math.max(i,o,s),a=Math.min(i,o,s);let l,c;const u=(a+r)/2;if(a===r)l=0,c=0;else{const h=r-a;switch(c=u<=.5?h/(r+a):h/(2-r-a),r){case i:l=(o-s)/h+(o<s?6:0);break;case o:l=(s-i)/h+2;break;case s:l=(i-o)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=vt.workingColorSpace){return vt.fromWorkingColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Cn){vt.fromWorkingColorSpace(ln.copy(this),e);const t=ln.r,i=ln.g,o=ln.b;return e!==Cn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(o*255)})`}offsetHSL(e,t,i){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(lr);const i=ba(Ni.h,lr.h,t),o=ba(Ni.s,lr.s,t),s=ba(Ni.l,lr.l,t);return this.setHSL(i,o,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,o=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*o,this.g=s[1]*t+s[4]*i+s[7]*o,this.b=s[2]*t+s[5]*i+s[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new Te;Te.NAMES=Hh;let Id=0;class Ws extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Vs(),this.name="",this.type="Material",this.blending=Jo,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xr,this.blendDst=qr,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Po,this.stencilZFail=Po,this.stencilZPass=Po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(i):o&&o.isVector3&&i&&i.isVector3?o.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Jo&&(i.blending=this.blending),this.side!==qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xr&&(i.blendSrc=this.blendSrc),this.blendDst!==qr&&(i.blendDst=this.blendDst),this.blendEquation!==Mi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Po&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Po&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Po&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function o(s){const r=[];for(const a in s){const l=s[a];delete l.metadata,r.push(l)}return r}if(t){const s=o(e.textures),r=o(e.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const o=t.length;i=new Array(o);for(let s=0;s!==o;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ea extends Ws{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=Sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Xt=new z,cr=new Ke;class _n{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=kc,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[e+o]=t.array[i+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)cr.fromBufferAttribute(this,t),cr.applyMatrix3(e),this.setXY(t,cr.x,cr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ms(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=En(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ms(t,this.array)),t}setX(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ms(t,this.array)),t}setY(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ms(t,this.array)),t}setZ(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ms(t,this.array)),t}setW(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),i=En(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,o){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),i=En(i,this.array),o=En(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this}setXYZW(e,t,i,o,s){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),i=En(i,this.array),o=En(o,this.array),s=En(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==kc&&(e.usage=this.usage),e}}class Vh extends _n{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Wh extends _n{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ye extends _n{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Fd=0;const On=new gt,Ga=new sn,ko=new z,Dn=new Eo,ws=new Eo,Qt=new z;class Dt extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Oh(e)?Wh:Vh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new et().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,i){return On.makeTranslation(e,t,i),this.applyMatrix4(On),this}scale(e,t,i){return On.makeScale(e,t,i),this.applyMatrix4(On),this}lookAt(e){return Ga.lookAt(e),Ga.updateMatrix(),this.applyMatrix4(Ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ko).negate(),this.translate(ko.x,ko.y,ko.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let o=0,s=e.length;o<s;o++){const r=e[o];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ye(i,3))}else{const i=Math.min(e.length,t.count);for(let o=0;o<i;o++){const s=e[o];t.setXYZ(o,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Eo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,o=t.length;i<o;i++){const s=t[i];Dn.setFromBufferAttribute(s),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){const a=t[s];ws.setFromBufferAttribute(a),this.morphTargetsRelative?(Qt.addVectors(Dn.min,ws.min),Dn.expandByPoint(Qt),Qt.addVectors(Dn.max,ws.max),Dn.expandByPoint(Qt)):(Dn.expandByPoint(ws.min),Dn.expandByPoint(ws.max))}Dn.getCenter(i);let o=0;for(let s=0,r=e.count;s<r;s++)Qt.fromBufferAttribute(e,s),o=Math.max(o,i.distanceToSquared(Qt));if(t)for(let s=0,r=t.length;s<r;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Qt.fromBufferAttribute(a,c),l&&(ko.fromBufferAttribute(e,c),Qt.add(ko)),o=Math.max(o,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,o=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let b=0;b<i.count;b++)a[b]=new z,l[b]=new z;const c=new z,u=new z,h=new z,f=new Ke,d=new Ke,v=new Ke,g=new z,m=new z;function p(b,y,x){c.fromBufferAttribute(i,b),u.fromBufferAttribute(i,y),h.fromBufferAttribute(i,x),f.fromBufferAttribute(s,b),d.fromBufferAttribute(s,y),v.fromBufferAttribute(s,x),u.sub(c),h.sub(c),d.sub(f),v.sub(f);const C=1/(d.x*v.y-v.x*d.y);isFinite(C)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(h,-d.y).multiplyScalar(C),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(C),a[b].add(g),a[y].add(g),a[x].add(g),l[b].add(m),l[y].add(m),l[x].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let b=0,y=S.length;b<y;++b){const x=S[b],C=x.start,O=x.count;for(let N=C,F=C+O;N<F;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const _=new z,M=new z,E=new z,w=new z;function T(b){E.fromBufferAttribute(o,b),w.copy(E);const y=a[b];_.copy(y),_.sub(E.multiplyScalar(E.dot(y))).normalize(),M.crossVectors(w,y);const C=M.dot(l[b])<0?-1:1;r.setXYZW(b,_.x,_.y,_.z,C)}for(let b=0,y=S.length;b<y;++b){const x=S[b],C=x.start,O=x.count;for(let N=C,F=C+O;N<F;N+=3)T(e.getX(N+0)),T(e.getX(N+1)),T(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const o=new z,s=new z,r=new z,a=new z,l=new z,c=new z,u=new z,h=new z;if(e)for(let f=0,d=e.count;f<d;f+=3){const v=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);o.fromBufferAttribute(t,v),s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,m),u.subVectors(r,s),h.subVectors(o,s),u.cross(h),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)o.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),u.subVectors(r,s),h.subVectors(o,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let d=0,v=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*u;for(let p=0;p<u;p++)f[v++]=c[d++]}return new _n(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Dt,i=this.index.array,o=this.attributes;for(const a in o){const l=o[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const o={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(o[l]=u,s=!0)}s&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const o=e.attributes;for(const c in o){const u=o[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,u=r.length;c<u;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const eu=new gt,io=new Ad,ur=new $i,tu=new z,hr=new z,fr=new z,dr=new z,Ha=new z,pr=new z,nu=new z,mr=new z;class ut extends sn{constructor(e=new Dt,t=new ea){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,o=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(o,e);const a=this.morphTargetInfluences;if(s&&a){pr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(Ha.fromBufferAttribute(h,e),r?pr.addScaledVector(Ha,u):pr.addScaledVector(Ha.sub(t),u))}t.add(pr)}return t}raycast(e,t){const i=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ur.copy(i.boundingSphere),ur.applyMatrix4(s),io.copy(e.ray).recast(e.near),!(ur.containsPoint(io.origin)===!1&&(io.intersectSphere(ur,tu)===null||io.origin.distanceToSquared(tu)>(e.far-e.near)**2))&&(eu.copy(s).invert(),io.copy(e.ray).applyMatrix4(eu),!(i.boundingBox!==null&&io.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,io)))}_computeIntersections(e,t,i){let o;const s=this.geometry,r=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(r))for(let v=0,g=f.length;v<g;v++){const m=f[v],p=r[m.materialIndex],S=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=S,E=_;M<E;M+=3){const w=a.getX(M),T=a.getX(M+1),b=a.getX(M+2);o=gr(this,p,e,i,c,u,h,w,T,b),o&&(o.faceIndex=Math.floor(M/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{const v=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=v,p=g;m<p;m+=3){const S=a.getX(m),_=a.getX(m+1),M=a.getX(m+2);o=gr(this,r,e,i,c,u,h,S,_,M),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,g=f.length;v<g;v++){const m=f[v],p=r[m.materialIndex],S=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=S,E=_;M<E;M+=3){const w=M,T=M+1,b=M+2;o=gr(this,p,e,i,c,u,h,w,T,b),o&&(o.faceIndex=Math.floor(M/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{const v=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=v,p=g;m<p;m+=3){const S=m,_=m+1,M=m+2;o=gr(this,r,e,i,c,u,h,S,_,M),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}}}function Nd(n,e,t,i,o,s,r,a){let l;if(e.side===Mn?l=i.intersectTriangle(r,s,o,!0,a):l=i.intersectTriangle(o,s,r,e.side===qi,a),l===null)return null;mr.copy(a),mr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(mr);return c<t.near||c>t.far?null:{distance:c,point:mr.clone(),object:n}}function gr(n,e,t,i,o,s,r,a,l,c){n.getVertexPosition(a,hr),n.getVertexPosition(l,fr),n.getVertexPosition(c,dr);const u=Nd(n,e,t,i,hr,fr,dr,nu);if(u){const h=new z;Qn.getBarycoord(nu,hr,fr,dr,h),o&&(u.uv=Qn.getInterpolatedAttribute(o,a,l,c,h,new Ke)),s&&(u.uv1=Qn.getInterpolatedAttribute(s,a,l,c,h,new Ke)),r&&(u.normal=Qn.getInterpolatedAttribute(r,a,l,c,h,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new z,materialIndex:0};Qn.getNormal(hr,fr,dr,f.normal),u.face=f,u.barycoord=h}return u}class Yi extends Dt{constructor(e=1,t=1,i=1,o=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:o,heightSegments:s,depthSegments:r};const a=this;o=Math.floor(o),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],u=[],h=[];let f=0,d=0;v("z","y","x",-1,-1,i,t,e,r,s,0),v("z","y","x",1,-1,i,t,-e,r,s,1),v("x","z","y",1,1,e,i,t,o,r,2),v("x","z","y",1,-1,e,i,-t,o,r,3),v("x","y","z",1,-1,e,t,i,o,s,4),v("x","y","z",-1,-1,e,t,-i,o,s,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(h,2));function v(g,m,p,S,_,M,E,w,T,b,y){const x=M/T,C=E/b,O=M/2,N=E/2,F=w/2,j=T+1,L=b+1;let q=0,R=0;const H=new z;for(let Y=0;Y<L;Y++){const V=Y*C-N;for(let $=0;$<j;$++){const se=$*x-O;H[g]=se*S,H[m]=V*_,H[p]=F,c.push(H.x,H.y,H.z),H[g]=0,H[m]=0,H[p]=w>0?1:-1,u.push(H.x,H.y,H.z),h.push($/T),h.push(1-Y/b),q+=1}}for(let Y=0;Y<b;Y++)for(let V=0;V<T;V++){const $=f+V+j*Y,se=f+V+j*(Y+1),B=f+(V+1)+j*(Y+1),I=f+(V+1)+j*Y;l.push($,se,I),l.push(se,B,I),R+=6}a.addGroup(d,R,y),d+=R,f+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function us(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const o=n[t][i];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=o.clone():Array.isArray(o)?e[t][i]=o.slice():e[t][i]=o}}return e}function xn(n){const e={};for(let t=0;t<n.length;t++){const i=us(n[t]);for(const o in i)e[o]=i[o]}return e}function zd(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Xh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}const Od={clone:us,merge:xn};var Bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kt extends Ws{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bd,this.fragmentShader=kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=zd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const r=this.uniforms[o].value;r&&r.isTexture?t.uniforms[o]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[o]={type:"m4",value:r.toArray()}:t.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class qh extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Si}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const zi=new z,iu=new Ke,ou=new Ke;class kn extends qh{constructor(e=50,t=1,i=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Xl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xl*2*Math.atan(Math.tan(Sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,iu,ou),t.subVectors(ou,iu)}setViewOffset(e,t,i,o,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Sa*.5*this.fov)/this.zoom,i=2*t,o=this.aspect*i,s=-.5*o;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*o/l,t-=r.offsetY*i/c,o*=r.width/l,i*=r.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Go=-90,Ho=1;class Yh extends sn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new kn(Go,Ho,e,t);o.layers=this.layers,this.add(o);const s=new kn(Go,Ho,e,t);s.layers=this.layers,this.add(s);const r=new kn(Go,Ho,e,t);r.layers=this.layers,this.add(r);const a=new kn(Go,Ho,e,t);a.layers=this.layers,this.add(a);const l=new kn(Go,Ho,e,t);l.layers=this.layers,this.add(l);const c=new kn(Go,Ho,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,o,s,r,a,l]=t;for(const c of t)this.remove(c);if(e===Si)i.up.set(0,1,0),i.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Zr)i.up.set(0,-1,0),i.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,o),e.render(t,s),e.setRenderTarget(i,1,o),e.render(t,r),e.setRenderTarget(i,2,o),e.render(t,a),e.setRenderTarget(i,3,o),e.render(t,l),e.setRenderTarget(i,4,o),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,o),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class jh extends yn{constructor(e,t,i,o,s,r,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:ss,super(e,t,i,o,s,r,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zh extends Ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},o=[i,i,i,i,i,i];this.texture=new jh(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:on}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Yi(5,5,5),s=new kt({name:"CubemapFromEquirect",uniforms:us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mn,blending:Hi});s.uniforms.tEquirect.value=t;const r=new ut(o,s),a=t.minFilter;return t.minFilter===Gi&&(t.minFilter=on),new Yh(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,i,o){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,o);e.setRenderTarget(s)}}class uc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Te(e),this.density=t}clone(){return new uc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class hc extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class $h extends yn{constructor(e=null,t=1,i=1,o,s,r,a,l,c=In,u=In,h,f){super(null,r,a,l,c,u,o,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hn extends _n{constructor(e,t,i,o=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Vo=new gt,su=new gt,vr=[],ru=new Eo,Gd=new gt,Es=new ut,Ts=new $i;class ta extends ut{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<i;o++)this.setMatrixAt(o,Gd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Eo),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Vo),ru.copy(e.boundingBox).applyMatrix4(Vo),this.boundingBox.union(ru)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Vo),Ts.copy(e.boundingSphere).applyMatrix4(Vo),this.boundingSphere.union(Ts)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,o=this.morphTexture.source.data.data,s=i.length+1,r=e*s+1;for(let a=0;a<i.length;a++)i[a]=o[r+a]}raycast(e,t){const i=this.matrixWorld,o=this.count;if(Es.geometry=this.geometry,Es.material=this.material,Es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ts.copy(this.boundingSphere),Ts.applyMatrix4(i),e.ray.intersectsSphere(Ts)!==!1))for(let s=0;s<o;s++){this.getMatrixAt(s,Vo),su.multiplyMatrices(i,Vo),Es.matrixWorld=su,Es.raycast(e,vr);for(let r=0,a=vr.length;r<a;r++){const l=vr[r];l.instanceId=s,l.object=this,t.push(l)}vr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new hn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,o=i.length+1;this.morphTexture===null&&(this.morphTexture=new $h(new Float32Array(o*this.count),o,this.count,rc,ui));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=o*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Va=new z,Hd=new z,Vd=new et;class mo{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,o){return this.normal.set(e,t,i),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const o=Va.subVectors(i,t).cross(Hd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Va),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Vd.getNormalMatrix(e),o=this.coplanarPoint(Va).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const oo=new $i,xr=new z;class fc{constructor(e=new mo,t=new mo,i=new mo,o=new mo,s=new mo,r=new mo){this.planes=[e,t,i,o,s,r]}set(e,t,i,o,s,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(o),a[4].copy(s),a[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Si){const i=this.planes,o=e.elements,s=o[0],r=o[1],a=o[2],l=o[3],c=o[4],u=o[5],h=o[6],f=o[7],d=o[8],v=o[9],g=o[10],m=o[11],p=o[12],S=o[13],_=o[14],M=o[15];if(i[0].setComponents(l-s,f-c,m-d,M-p).normalize(),i[1].setComponents(l+s,f+c,m+d,M+p).normalize(),i[2].setComponents(l+r,f+u,m+v,M+S).normalize(),i[3].setComponents(l-r,f-u,m-v,M-S).normalize(),i[4].setComponents(l-a,f-h,m-g,M-_).normalize(),t===Si)i[5].setComponents(l+a,f+h,m+g,M+_).normalize();else if(t===Zr)i[5].setComponents(a,h,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),oo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),oo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(oo)}intersectsSprite(e){return oo.center.set(0,0,0),oo.radius=.7071067811865476,oo.applyMatrix4(e.matrixWorld),this.intersectsSphere(oo)}intersectsSphere(e){const t=this.planes,i=e.center,o=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const o=t[i];if(xr.x=o.normal.x>0?e.max.x:e.min.x,xr.y=o.normal.y>0?e.max.y:e.min.y,xr.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(xr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Gt extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Kh extends yn{constructor(e,t,i,o,s,r,a,l,c,u=Qo){if(u!==Qo&&u!==ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Qo&&(i=So),i===void 0&&u===ls&&(i=as),super(null,o,s,r,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:In,this.minFilter=l!==void 0?l:In,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class dc extends Dt{constructor(e=1,t=32,i=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:o},t=Math.max(3,t);const s=[],r=[],a=[],l=[],c=new z,u=new Ke;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const d=i+h/t*o;c.x=e*Math.cos(d),c.y=e*Math.sin(d),r.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(r[f]/e+1)/2,u.y=(r[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(a,3)),this.setAttribute("uv",new Ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class pc extends Dt{constructor(e=[],t=[],i=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:o};const s=[],r=[];a(o),c(i),u(),this.setAttribute("position",new Ye(s,3)),this.setAttribute("normal",new Ye(s.slice(),3)),this.setAttribute("uv",new Ye(r,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const _=new z,M=new z,E=new z;for(let w=0;w<t.length;w+=3)d(t[w+0],_),d(t[w+1],M),d(t[w+2],E),l(_,M,E,S)}function l(S,_,M,E){const w=E+1,T=[];for(let b=0;b<=w;b++){T[b]=[];const y=S.clone().lerp(M,b/w),x=_.clone().lerp(M,b/w),C=w-b;for(let O=0;O<=C;O++)O===0&&b===w?T[b][O]=y:T[b][O]=y.clone().lerp(x,O/C)}for(let b=0;b<w;b++)for(let y=0;y<2*(w-b)-1;y++){const x=Math.floor(y/2);y%2===0?(f(T[b][x+1]),f(T[b+1][x]),f(T[b][x])):(f(T[b][x+1]),f(T[b+1][x+1]),f(T[b+1][x]))}}function c(S){const _=new z;for(let M=0;M<s.length;M+=3)_.x=s[M+0],_.y=s[M+1],_.z=s[M+2],_.normalize().multiplyScalar(S),s[M+0]=_.x,s[M+1]=_.y,s[M+2]=_.z}function u(){const S=new z;for(let _=0;_<s.length;_+=3){S.x=s[_+0],S.y=s[_+1],S.z=s[_+2];const M=m(S)/2/Math.PI+.5,E=p(S)/Math.PI+.5;r.push(M,1-E)}v(),h()}function h(){for(let S=0;S<r.length;S+=6){const _=r[S+0],M=r[S+2],E=r[S+4],w=Math.max(_,M,E),T=Math.min(_,M,E);w>.9&&T<.1&&(_<.2&&(r[S+0]+=1),M<.2&&(r[S+2]+=1),E<.2&&(r[S+4]+=1))}}function f(S){s.push(S.x,S.y,S.z)}function d(S,_){const M=S*3;_.x=e[M+0],_.y=e[M+1],_.z=e[M+2]}function v(){const S=new z,_=new z,M=new z,E=new z,w=new Ke,T=new Ke,b=new Ke;for(let y=0,x=0;y<s.length;y+=9,x+=6){S.set(s[y+0],s[y+1],s[y+2]),_.set(s[y+3],s[y+4],s[y+5]),M.set(s[y+6],s[y+7],s[y+8]),w.set(r[x+0],r[x+1]),T.set(r[x+2],r[x+3]),b.set(r[x+4],r[x+5]),E.copy(S).add(_).add(M).divideScalar(3);const C=m(E);g(w,x+0,S,C),g(T,x+2,_,C),g(b,x+4,M,C)}}function g(S,_,M,E){E<0&&S.x===1&&(r[_]=S.x-1),M.x===0&&M.z===0&&(r[_]=E/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pc(e.vertices,e.indices,e.radius,e.details)}}const Wd={triangulate:function(n,e,t=2){const i=e&&e.length,o=i?e[0]*t:n.length;let s=Jh(n,0,o,t,!0);const r=[];if(!s||s.next===s.prev)return r;let a,l,c,u,h,f,d;if(i&&(s=Zd(n,e,s,t)),n.length>80*t){a=c=n[0],l=u=n[1];for(let v=t;v<o;v+=t)h=n[v],f=n[v+1],h<a&&(a=h),f<l&&(l=f),h>c&&(c=h),f>u&&(u=f);d=Math.max(c-a,u-l),d=d!==0?32767/d:0}return Bs(s,r,t,a,l,d,0),r}};function Jh(n,e,t,i,o){let s,r;if(o===r0(n,e,t,i)>0)for(s=e;s<t;s+=i)r=au(s,n[s],n[s+1],r);else for(s=t-i;s>=e;s-=i)r=au(s,n[s],n[s+1],r);return r&&na(r,r.next)&&(Gs(r),r=r.next),r}function bo(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(na(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Gs(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Bs(n,e,t,i,o,s,r){if(!n)return;!r&&s&&e0(n,i,o,s);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,s?qd(n,i,o,s):Xd(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Gs(n),n=c.next,a=c.next;continue}if(n=c,n===a){r?r===1?(n=Yd(bo(n),e,t),Bs(n,e,t,i,o,s,2)):r===2&&jd(n,e,t,i,o,s):Bs(bo(n),e,t,i,o,s,1);break}}}function Xd(n){const e=n.prev,t=n,i=n.next;if(Nt(e,t,i)>=0)return!1;const o=e.x,s=t.x,r=i.x,a=e.y,l=t.y,c=i.y,u=o<s?o<r?o:r:s<r?s:r,h=a<l?a<c?a:c:l<c?l:c,f=o>s?o>r?o:r:s>r?s:r,d=a>l?a>c?a:c:l>c?l:c;let v=i.next;for(;v!==e;){if(v.x>=u&&v.x<=f&&v.y>=h&&v.y<=d&&Zo(o,a,s,l,r,c,v.x,v.y)&&Nt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function qd(n,e,t,i){const o=n.prev,s=n,r=n.next;if(Nt(o,s,r)>=0)return!1;const a=o.x,l=s.x,c=r.x,u=o.y,h=s.y,f=r.y,d=a<l?a<c?a:c:l<c?l:c,v=u<h?u<f?u:f:h<f?h:f,g=a>l?a>c?a:c:l>c?l:c,m=u>h?u>f?u:f:h>f?h:f,p=ql(d,v,e,t,i),S=ql(g,m,e,t,i);let _=n.prevZ,M=n.nextZ;for(;_&&_.z>=p&&M&&M.z<=S;){if(_.x>=d&&_.x<=g&&_.y>=v&&_.y<=m&&_!==o&&_!==r&&Zo(a,u,l,h,c,f,_.x,_.y)&&Nt(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=d&&M.x<=g&&M.y>=v&&M.y<=m&&M!==o&&M!==r&&Zo(a,u,l,h,c,f,M.x,M.y)&&Nt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=g&&_.y>=v&&_.y<=m&&_!==o&&_!==r&&Zo(a,u,l,h,c,f,_.x,_.y)&&Nt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=S;){if(M.x>=d&&M.x<=g&&M.y>=v&&M.y<=m&&M!==o&&M!==r&&Zo(a,u,l,h,c,f,M.x,M.y)&&Nt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Yd(n,e,t){let i=n;do{const o=i.prev,s=i.next.next;!na(o,s)&&Qh(o,i,i.next,s)&&ks(o,s)&&ks(s,o)&&(e.push(o.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),Gs(i),Gs(i.next),i=n=s),i=i.next}while(i!==n);return bo(i)}function jd(n,e,t,i,o,s){let r=n;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&i0(r,a)){let l=ef(r,a);r=bo(r,r.next),l=bo(l,l.next),Bs(r,e,t,i,o,s,0),Bs(l,e,t,i,o,s,0);return}a=a.next}r=r.next}while(r!==n)}function Zd(n,e,t,i){const o=[];let s,r,a,l,c;for(s=0,r=e.length;s<r;s++)a=e[s]*i,l=s<r-1?e[s+1]*i:n.length,c=Jh(n,a,l,i,!1),c===c.next&&(c.steiner=!0),o.push(n0(c));for(o.sort($d),s=0;s<o.length;s++)t=Kd(o[s],t);return t}function $d(n,e){return n.x-e.x}function Kd(n,e){const t=Jd(n,e);if(!t)return e;const i=ef(t,n);return bo(i,i.next),bo(t,t.next)}function Jd(n,e){let t=e,i=-1/0,o;const s=n.x,r=n.y;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=s&&f>i&&(i=f,o=t.x<t.next.x?t:t.next,f===s))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0,h;t=o;do s>=t.x&&t.x>=l&&s!==t.x&&Zo(r<c?s:i,r,l,c,r<c?i:s,r,t.x,t.y)&&(h=Math.abs(r-t.y)/(s-t.x),ks(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Qd(o,t)))&&(o=t,u=h)),t=t.next;while(t!==a);return o}function Qd(n,e){return Nt(n.prev,n,e.prev)<0&&Nt(e.next,n,n.next)<0}function e0(n,e,t,i){let o=n;do o.z===0&&(o.z=ql(o.x,o.y,e,t,i)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==n);o.prevZ.nextZ=null,o.prevZ=null,t0(o)}function t0(n){let e,t,i,o,s,r,a,l,c=1;do{for(t=n,n=null,s=null,r=0;t;){for(r++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(o=t,t=t.nextZ,a--):(o=i,i=i.nextZ,l--),s?s.nextZ=o:n=o,o.prevZ=s,s=o;t=i}s.nextZ=null,c*=2}while(r>1);return n}function ql(n,e,t,i,o){return n=(n-t)*o|0,e=(e-i)*o|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function n0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Zo(n,e,t,i,o,s,r,a){return(o-r)*(e-a)>=(n-r)*(s-a)&&(n-r)*(i-a)>=(t-r)*(e-a)&&(t-r)*(s-a)>=(o-r)*(i-a)}function i0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!o0(n,e)&&(ks(n,e)&&ks(e,n)&&s0(n,e)&&(Nt(n.prev,n,e.prev)||Nt(n,e.prev,e))||na(n,e)&&Nt(n.prev,n,n.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function na(n,e){return n.x===e.x&&n.y===e.y}function Qh(n,e,t,i){const o=Mr(Nt(n,e,t)),s=Mr(Nt(n,e,i)),r=Mr(Nt(t,i,n)),a=Mr(Nt(t,i,e));return!!(o!==s&&r!==a||o===0&&_r(n,t,e)||s===0&&_r(n,i,e)||r===0&&_r(t,n,i)||a===0&&_r(t,e,i))}function _r(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Mr(n){return n>0?1:n<0?-1:0}function o0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Qh(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ks(n,e){return Nt(n.prev,n,n.next)<0?Nt(n,e,n.next)>=0&&Nt(n,n.prev,e)>=0:Nt(n,e,n.prev)<0||Nt(n,n.next,e)<0}function s0(n,e){let t=n,i=!1;const o=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&o<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function ef(n,e){const t=new Yl(n.i,n.x,n.y),i=new Yl(e.i,e.x,e.y),o=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=o,o.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function au(n,e,t,i){const o=new Yl(n,e,t);return i?(o.next=i.next,o.prev=i,i.next.prev=o,i.next=o):(o.prev=o,o.next=o),o}function Gs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Yl(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function r0(n,e,t,i){let o=0;for(let s=e,r=t-i;s<t;s+=i)o+=(n[r]-n[s])*(n[s+1]+n[r+1]),r=s;return o}class ia{static area(e){const t=e.length;let i=0;for(let o=t-1,s=0;s<t;o=s++)i+=e[o].x*e[s].y-e[s].x*e[o].y;return i*.5}static isClockWise(e){return ia.area(e)<0}static triangulateShape(e,t){const i=[],o=[],s=[];lu(e),cu(i,e);let r=e.length;t.forEach(lu);for(let l=0;l<t.length;l++)o.push(r),r+=t[l].length,cu(i,t[l]);const a=Wd.triangulate(i,o);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function lu(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function cu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class hs extends pc{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,o=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new hs(e.radius,e.detail)}}class oa extends Dt{constructor(e=1,t=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:o};const s=e/2,r=t/2,a=Math.floor(i),l=Math.floor(o),c=a+1,u=l+1,h=e/a,f=t/l,d=[],v=[],g=[],m=[];for(let p=0;p<u;p++){const S=p*f-r;for(let _=0;_<c;_++){const M=_*h-s;v.push(M,-S,0),g.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){const _=S+c*p,M=S+c*(p+1),E=S+1+c*(p+1),w=S+1+c*p;d.push(_,M,w),d.push(M,E,w)}this.setIndex(d),this.setAttribute("position",new Ye(v,3)),this.setAttribute("normal",new Ye(g,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oa(e.width,e.height,e.widthSegments,e.heightSegments)}}class Wi extends Ws{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fh,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class tf extends Ws{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class a0 extends Ws{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class nf extends sn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class l0 extends nf{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Wa=new gt,uu=new z,hu=new z;class c0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fc,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;uu.setFromMatrixPosition(e.matrixWorld),t.position.copy(uu),hu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hu),t.updateMatrixWorld(),Wa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Wa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class mc extends qh{constructor(e=-1,t=1,i=1,o=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=o,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,o,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=i-e,r=i+e,a=o+t,l=o-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class u0 extends c0{constructor(){super(new mc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fu extends nf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new u0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class sa extends Dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class h0 extends kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}function du(n,e,t,i){const o=f0(i);switch(t){case Ch:return n*e;case Ph:return n*e;case Lh:return n*e*2;case rc:return n*e/o.components*o.byteLength;case ac:return n*e/o.components*o.byteLength;case Dh:return n*e*2/o.components*o.byteLength;case lc:return n*e*2/o.components*o.byteLength;case Rh:return n*e*3/o.components*o.byteLength;case Rn:return n*e*4/o.components*o.byteLength;case cc:return n*e*4/o.components*o.byteLength;case zr:case Or:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Br:case kr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ml:case Sl:return Math.max(n,16)*Math.max(e,8)/4;case _l:case yl:return Math.max(n,8)*Math.max(e,8)/2;case bl:case wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case El:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Il:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case zl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Gr:case kl:case Gl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Uh:case Hl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Vl:case Wl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function f0(n){switch(n){case Hn:case Eh:return{byteLength:1,components:1};case Os:case Th:case wo:return{byteLength:2,components:1};case oc:case sc:return{byteLength:2,components:4};case So:case ic:case ui:return{byteLength:4,components:1};case Ah:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ql}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ql);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function of(){let n=null,e=!1,t=null,i=null;function o(s,r){t(s,r),i=n.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(o),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function d0(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,v)=>d.start-v.start);let f=0;for(let d=1;d<h.length;d++){const v=h[f],g=h[d];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,h[f]=g)}h.length=f+1;for(let d=0,v=h.length;d<v;d++){const g=h[d];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:o,remove:s,update:r}}var p0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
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
#endif`,g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M0=`#ifdef USE_AOMAP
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
#endif`,y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S0=`#ifdef USE_BATCHING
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
#endif`,b0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A0=`#ifdef USE_IRIDESCENCE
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
#endif`,C0=`#ifdef USE_BUMPMAP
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,z0=`#define PI 3.141592653589793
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
} // validated`,O0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,B0=`vec3 transformedNormal = objectNormal;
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
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,W0="gl_FragColor = linearToOutputTexel( gl_FragColor );",X0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,q0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ep=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tp=`#ifdef USE_GRADIENTMAP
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
}`,np=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sp=`uniform bool receiveShadow;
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
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hp=`PhysicalMaterial material;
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
#endif`,fp=`struct PhysicalMaterial {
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
}`,dp=`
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
#endif`,pp=`#if defined( RE_IndirectDiffuse )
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
#endif`,mp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_p=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bp=`#if defined( USE_POINTS_UV )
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
#endif`,wp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ep=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ap=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`#ifdef USE_MORPHTARGETS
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
#endif`,Pp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Np=`#ifdef USE_NORMALMAP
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
#endif`,zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jp=`float getShadowMask() {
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
}`,Qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nm=`#ifdef USE_SKINNING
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
#endif`,im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,om=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,am=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#ifdef USE_TRANSMISSION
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pm=`uniform sampler2D t2D;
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`#include <common>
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
}`,Mm=`#if DEPTH_PACKING == 3200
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
}`,ym=`#define DISTANCE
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
}`,Sm=`#define DISTANCE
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`uniform float scale;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Am=`#include <common>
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Rm=`#define LAMBERT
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
}`,Pm=`#define LAMBERT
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
}`,Lm=`#define MATCAP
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
}`,Dm=`#define MATCAP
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
}`,Um=`#define NORMAL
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
}`,Im=`#define NORMAL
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
}`,Fm=`#define PHONG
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
}`,Nm=`#define PHONG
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
}`,zm=`#define STANDARD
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
}`,Om=`#define STANDARD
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
}`,Bm=`#define TOON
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
}`,km=`#define TOON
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
}`,Gm=`uniform float size;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Wm=`uniform vec3 color;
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
}`,Xm=`uniform float rotation;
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
}`,qm=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:g0,alphamap_pars_fragment:v0,alphatest_fragment:x0,alphatest_pars_fragment:_0,aomap_fragment:M0,aomap_pars_fragment:y0,batching_pars_vertex:S0,batching_vertex:b0,begin_vertex:w0,beginnormal_vertex:E0,bsdfs:T0,iridescence_fragment:A0,bumpmap_pars_fragment:C0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:P0,clipping_planes_pars_vertex:L0,clipping_planes_vertex:D0,color_fragment:U0,color_pars_fragment:I0,color_pars_vertex:F0,color_vertex:N0,common:z0,cube_uv_reflection_fragment:O0,defaultnormal_vertex:B0,displacementmap_pars_vertex:k0,displacementmap_vertex:G0,emissivemap_fragment:H0,emissivemap_pars_fragment:V0,colorspace_fragment:W0,colorspace_pars_fragment:X0,envmap_fragment:q0,envmap_common_pars_fragment:Y0,envmap_pars_fragment:j0,envmap_pars_vertex:Z0,envmap_physical_pars_fragment:rp,envmap_vertex:$0,fog_vertex:K0,fog_pars_vertex:J0,fog_fragment:Q0,fog_pars_fragment:ep,gradientmap_pars_fragment:tp,lightmap_pars_fragment:np,lights_lambert_fragment:ip,lights_lambert_pars_fragment:op,lights_pars_begin:sp,lights_toon_fragment:ap,lights_toon_pars_fragment:lp,lights_phong_fragment:cp,lights_phong_pars_fragment:up,lights_physical_fragment:hp,lights_physical_pars_fragment:fp,lights_fragment_begin:dp,lights_fragment_maps:pp,lights_fragment_end:mp,logdepthbuf_fragment:gp,logdepthbuf_pars_fragment:vp,logdepthbuf_pars_vertex:xp,logdepthbuf_vertex:_p,map_fragment:Mp,map_pars_fragment:yp,map_particle_fragment:Sp,map_particle_pars_fragment:bp,metalnessmap_fragment:wp,metalnessmap_pars_fragment:Ep,morphinstance_vertex:Tp,morphcolor_vertex:Ap,morphnormal_vertex:Cp,morphtarget_pars_vertex:Rp,morphtarget_vertex:Pp,normal_fragment_begin:Lp,normal_fragment_maps:Dp,normal_pars_fragment:Up,normal_pars_vertex:Ip,normal_vertex:Fp,normalmap_pars_fragment:Np,clearcoat_normal_fragment_begin:zp,clearcoat_normal_fragment_maps:Op,clearcoat_pars_fragment:Bp,iridescence_pars_fragment:kp,opaque_fragment:Gp,packing:Hp,premultiplied_alpha_fragment:Vp,project_vertex:Wp,dithering_fragment:Xp,dithering_pars_fragment:qp,roughnessmap_fragment:Yp,roughnessmap_pars_fragment:jp,shadowmap_pars_fragment:Zp,shadowmap_pars_vertex:$p,shadowmap_vertex:Kp,shadowmask_pars_fragment:Jp,skinbase_vertex:Qp,skinning_pars_vertex:em,skinning_vertex:tm,skinnormal_vertex:nm,specularmap_fragment:im,specularmap_pars_fragment:om,tonemapping_fragment:sm,tonemapping_pars_fragment:rm,transmission_fragment:am,transmission_pars_fragment:lm,uv_pars_fragment:cm,uv_pars_vertex:um,uv_vertex:hm,worldpos_vertex:fm,background_vert:dm,background_frag:pm,backgroundCube_vert:mm,backgroundCube_frag:gm,cube_vert:vm,cube_frag:xm,depth_vert:_m,depth_frag:Mm,distanceRGBA_vert:ym,distanceRGBA_frag:Sm,equirect_vert:bm,equirect_frag:wm,linedashed_vert:Em,linedashed_frag:Tm,meshbasic_vert:Am,meshbasic_frag:Cm,meshlambert_vert:Rm,meshlambert_frag:Pm,meshmatcap_vert:Lm,meshmatcap_frag:Dm,meshnormal_vert:Um,meshnormal_frag:Im,meshphong_vert:Fm,meshphong_frag:Nm,meshphysical_vert:zm,meshphysical_frag:Om,meshtoon_vert:Bm,meshtoon_frag:km,points_vert:Gm,points_frag:Hm,shadow_vert:Vm,shadow_frag:Wm,sprite_vert:Xm,sprite_frag:qm},Ge={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},ci={basic:{uniforms:xn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:xn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Te(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:xn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:xn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:xn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Te(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:xn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:xn([Ge.points,Ge.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:xn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:xn([Ge.common,Ge.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:xn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:xn([Ge.sprite,Ge.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:xn([Ge.common,Ge.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:xn([Ge.lights,Ge.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};ci.physical={uniforms:xn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const yr={r:0,b:0,g:0},so=new ti,Ym=new gt;function jm(n,e,t,i,o,s,r){const a=new Te(0);let l=s===!0?0:1,c,u,h=null,f=0,d=null;function v(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?t:e).get(M)),M}function g(_){let M=!1;const E=v(_);E===null?p(a,l):E&&E.isColor&&(p(E,1),M=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,M){const E=v(M);E&&(E.isCubeTexture||E.mapping===Qr)?(u===void 0&&(u=new ut(new Yi(1,1,1),new kt({name:"BackgroundCubeMaterial",uniforms:us(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,T,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(u)),so.copy(M.backgroundRotation),so.x*=-1,so.y*=-1,so.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(so.y*=-1,so.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ym.makeRotationFromEuler(so)),u.material.toneMapped=vt.getTransfer(E.colorSpace)!==Et,(h!==E||f!==E.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=E,f=E.version,d=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new ut(new oa(2,2),new kt({name:"BackgroundMaterial",uniforms:us(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=vt.getTransfer(E.colorSpace)!==Et,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=E,f=E.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,M){_.getRGB(yr,Xh(n)),i.buffers.color.setClear(yr.r,yr.g,yr.b,M,r)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:g,addToRenderList:m,dispose:S}}function Zm(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},o=f(null);let s=o,r=!1;function a(x,C,O,N,F){let j=!1;const L=h(N,O,C);s!==L&&(s=L,c(s.object)),j=d(x,N,O,F),j&&v(x,N,O,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,M(x,C,O,N),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function u(x){return n.deleteVertexArray(x)}function h(x,C,O){const N=O.wireframe===!0;let F=i[x.id];F===void 0&&(F={},i[x.id]=F);let j=F[C.id];j===void 0&&(j={},F[C.id]=j);let L=j[N];return L===void 0&&(L=f(l()),j[N]=L),L}function f(x){const C=[],O=[],N=[];for(let F=0;F<t;F++)C[F]=0,O[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:N,object:x,attributes:{},index:null}}function d(x,C,O,N){const F=s.attributes,j=C.attributes;let L=0;const q=O.getAttributes();for(const R in q)if(q[R].location>=0){const Y=F[R];let V=j[R];if(V===void 0&&(R==="instanceMatrix"&&x.instanceMatrix&&(V=x.instanceMatrix),R==="instanceColor"&&x.instanceColor&&(V=x.instanceColor)),Y===void 0||Y.attribute!==V||V&&Y.data!==V.data)return!0;L++}return s.attributesNum!==L||s.index!==N}function v(x,C,O,N){const F={},j=C.attributes;let L=0;const q=O.getAttributes();for(const R in q)if(q[R].location>=0){let Y=j[R];Y===void 0&&(R==="instanceMatrix"&&x.instanceMatrix&&(Y=x.instanceMatrix),R==="instanceColor"&&x.instanceColor&&(Y=x.instanceColor));const V={};V.attribute=Y,Y&&Y.data&&(V.data=Y.data),F[R]=V,L++}s.attributes=F,s.attributesNum=L,s.index=N}function g(){const x=s.newAttributes;for(let C=0,O=x.length;C<O;C++)x[C]=0}function m(x){p(x,0)}function p(x,C){const O=s.newAttributes,N=s.enabledAttributes,F=s.attributeDivisors;O[x]=1,N[x]===0&&(n.enableVertexAttribArray(x),N[x]=1),F[x]!==C&&(n.vertexAttribDivisor(x,C),F[x]=C)}function S(){const x=s.newAttributes,C=s.enabledAttributes;for(let O=0,N=C.length;O<N;O++)C[O]!==x[O]&&(n.disableVertexAttribArray(O),C[O]=0)}function _(x,C,O,N,F,j,L){L===!0?n.vertexAttribIPointer(x,C,O,F,j):n.vertexAttribPointer(x,C,O,N,F,j)}function M(x,C,O,N){g();const F=N.attributes,j=O.getAttributes(),L=C.defaultAttributeValues;for(const q in j){const R=j[q];if(R.location>=0){let H=F[q];if(H===void 0&&(q==="instanceMatrix"&&x.instanceMatrix&&(H=x.instanceMatrix),q==="instanceColor"&&x.instanceColor&&(H=x.instanceColor)),H!==void 0){const Y=H.normalized,V=H.itemSize,$=e.get(H);if($===void 0)continue;const se=$.buffer,B=$.type,I=$.bytesPerElement,k=B===n.INT||B===n.UNSIGNED_INT||H.gpuType===ic;if(H.isInterleavedBufferAttribute){const X=H.data,te=X.stride,ie=H.offset;if(X.isInstancedInterleavedBuffer){for(let J=0;J<R.locationSize;J++)p(R.location+J,X.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let J=0;J<R.locationSize;J++)m(R.location+J);n.bindBuffer(n.ARRAY_BUFFER,se);for(let J=0;J<R.locationSize;J++)_(R.location+J,V/R.locationSize,B,Y,te*I,(ie+V/R.locationSize*J)*I,k)}else{if(H.isInstancedBufferAttribute){for(let X=0;X<R.locationSize;X++)p(R.location+X,H.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let X=0;X<R.locationSize;X++)m(R.location+X);n.bindBuffer(n.ARRAY_BUFFER,se);for(let X=0;X<R.locationSize;X++)_(R.location+X,V/R.locationSize,B,Y,V*I,V/R.locationSize*X*I,k)}}else if(L!==void 0){const Y=L[q];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(R.location,Y);break;case 3:n.vertexAttrib3fv(R.location,Y);break;case 4:n.vertexAttrib4fv(R.location,Y);break;default:n.vertexAttrib1fv(R.location,Y)}}}}S()}function E(){b();for(const x in i){const C=i[x];for(const O in C){const N=C[O];for(const F in N)u(N[F].object),delete N[F];delete C[O]}delete i[x]}}function w(x){if(i[x.id]===void 0)return;const C=i[x.id];for(const O in C){const N=C[O];for(const F in N)u(N[F].object),delete N[F];delete C[O]}delete i[x.id]}function T(x){for(const C in i){const O=i[C];if(O[x.id]===void 0)continue;const N=O[x.id];for(const F in N)u(N[F].object),delete N[F];delete O[x.id]}}function b(){y(),r=!0,s!==o&&(s=o,c(s.object))}function y(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:b,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:S}}function $m(n,e,t){let i;function o(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function r(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let v=0;v<h;v++)d+=u[v];t.update(d,i,1)}function l(c,u,h,f){if(h===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<c.length;v++)r(c[v],u[v],f[v]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let v=0;for(let g=0;g<h;g++)v+=u[g]*f[g];t.update(v,i,1)}}this.setMode=o,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Km(n,e,t,i){let o;function s(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");o=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(T){return!(T!==Rn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const b=T===wo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Hn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ui&&!b)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=v>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:E,maxSamples:w}}function Jm(n){const e=this;let t=null,i=0,o=!1,s=!1;const r=new mo,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||i!==0||o;return o=f,i=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const v=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!o||v===null||v.length===0||s&&!m)s?u(null):c();else{const S=s?0:i,_=S*4;let M=p.clippingState||null;l.value=M,M=u(v,f,_,d);for(let E=0;E!==_;++E)M[E]=t[E];p.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,v){const g=h!==null?h.length:0;let m=null;if(g!==0){if(m=l.value,v!==!0||m===null){const p=d+g*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,M=d;_!==g;++_,M+=4)r.copy(h[_]).applyMatrix4(S,a),r.normal.toArray(m,M),m[M+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Qm(n){let e=new WeakMap;function t(r,a){return a===gl?r.mapping=ss:a===vl&&(r.mapping=rs),r}function i(r){if(r&&r.isTexture){const a=r.mapping;if(a===gl||a===vl)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Zh(l.height);return c.fromEquirectangularTexture(n,r),e.set(r,c),r.addEventListener("dispose",o),t(c.texture,r.mapping)}else return null}}return r}function o(r){const a=r.target;a.removeEventListener("dispose",o);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const $o=4,pu=[.125,.215,.35,.446,.526,.582],vo=20,Xa=new mc,mu=new Te;let qa=null,Ya=0,ja=0,Za=!1;const go=(1+Math.sqrt(5))/2,Wo=1/go,gu=[new z(-go,Wo,0),new z(go,Wo,0),new z(-Wo,0,go),new z(Wo,0,go),new z(0,go,-Wo),new z(0,go,Wo),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)];class jl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,o=100){qa=this._renderer.getRenderTarget(),Ya=this._renderer.getActiveCubeFace(),ja=this._renderer.getActiveMipmapLevel(),Za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,o,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_u(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qa,Ya,ja),this._renderer.xr.enabled=Za,e.scissorTest=!1,Sr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ss||e.mapping===rs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qa=this._renderer.getRenderTarget(),Ya=this._renderer.getActiveCubeFace(),ja=this._renderer.getActiveMipmapLevel(),Za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:on,minFilter:on,generateMipmaps:!1,type:wo,format:Rn,colorSpace:cs,depthBuffer:!1},o=vu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vu(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=eg(s)),this._blurMaterial=tg(s,e,t)}return o}_compileMaterial(e){const t=new ut(this._lodPlanes[0],e);this._renderer.compile(t,Xa)}_sceneToCubeUV(e,t,i,o){const a=new kn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(mu),u.toneMapping=Vi,u.autoClear=!1;const d=new ea({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),v=new ut(new Yi,d);let g=!1;const m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,g=!0):(d.color.copy(mu),g=!0);for(let p=0;p<6;p++){const S=p%3;S===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):S===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const _=this._cubeSize;Sr(o,S*_,p>2?_:0,_,_),u.setRenderTarget(o),g&&u.render(v,a),u.render(e,a)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,o=e.mapping===ss||e.mapping===rs;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=_u()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xu());const s=o?this._cubemapMaterial:this._equirectMaterial,r=new ut(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Sr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(r,Xa)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let s=1;s<o;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=gu[(o-s-1)%gu.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,o,s){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,i,o,"latitudinal",s),this._halfBlur(r,e,i,i,o,"longitudinal",s)}_halfBlur(e,t,i,o,s,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new ut(this._lodPlanes[o],c),f=c.uniforms,d=this._sizeLods[i]-1,v=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*vo-1),g=s/v,m=isFinite(s)?1+Math.floor(u*g):vo;m>vo&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vo}`);const p=[];let S=0;for(let T=0;T<vo;++T){const b=T/g,y=Math.exp(-b*b/2);p.push(y),T===0?S+=y:T<m&&(S+=2*y)}for(let T=0;T<p.length;T++)p[T]=p[T]/S;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:_}=this;f.dTheta.value=v,f.mipInt.value=_-i;const M=this._sizeLods[o],E=3*M*(o>_-$o?o-_+$o:0),w=4*(this._cubeSize-M);Sr(t,E,w,3*M,2*M),l.setRenderTarget(t),l.render(h,Xa)}}function eg(n){const e=[],t=[],i=[];let o=n;const s=n-$o+1+pu.length;for(let r=0;r<s;r++){const a=Math.pow(2,o);t.push(a);let l=1/a;r>n-$o?l=pu[r-n+$o-1]:r===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,v=6,g=3,m=2,p=1,S=new Float32Array(g*v*d),_=new Float32Array(m*v*d),M=new Float32Array(p*v*d);for(let w=0;w<d;w++){const T=w%3*2/3-1,b=w>2?0:-1,y=[T,b,0,T+2/3,b,0,T+2/3,b+1,0,T,b,0,T+2/3,b+1,0,T,b+1,0];S.set(y,g*v*w),_.set(f,m*v*w);const x=[w,w,w,w,w,w];M.set(x,p*v*w)}const E=new Dt;E.setAttribute("position",new _n(S,g)),E.setAttribute("uv",new _n(_,m)),E.setAttribute("faceIndex",new _n(M,p)),e.push(E),o>$o&&o--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function vu(n,e,t){const i=new Ei(n,e,t);return i.texture.mapping=Qr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Sr(n,e,t,i,o){n.viewport.set(e,t,i,o),n.scissor.set(e,t,i,o)}function tg(n,e,t){const i=new Float32Array(vo),o=new z(0,1,0);return new kt({name:"SphericalGaussianBlur",defines:{n:vo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:gc(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function xu(){return new kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gc(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function _u(){return new kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function gc(){return`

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
	`}function ng(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===gl||l===vl,u=l===ss||l===rs;if(c||u){let h=e.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new jl(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return c&&d&&d.height>0||u&&d&&o(d)?(t===null&&(t=new jl(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function o(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:r}}function ig(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let o;switch(i){case"WEBGL_depth_texture":o=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=n.getExtension(i)}return e[i]=o,o}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const o=t(i);return o===null&&jo("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function og(n,e,t,i){const o={},s=new WeakMap;function r(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const v in f.attributes)e.remove(f.attributes[v]);f.removeEventListener("dispose",r),delete o[f.id];const d=s.get(f);d&&(e.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return o[f.id]===!0||(f.addEventListener("dispose",r),o[f.id]=!0,t.memory.geometries++),f}function l(h){const f=h.attributes;for(const d in f)e.update(f[d],n.ARRAY_BUFFER)}function c(h){const f=[],d=h.index,v=h.attributes.position;let g=0;if(d!==null){const S=d.array;g=d.version;for(let _=0,M=S.length;_<M;_+=3){const E=S[_+0],w=S[_+1],T=S[_+2];f.push(E,w,w,T,T,E)}}else if(v!==void 0){const S=v.array;g=v.version;for(let _=0,M=S.length/3-1;_<M;_+=3){const E=_+0,w=_+1,T=_+2;f.push(E,w,w,T,T,E)}}else return;const m=new(Oh(f)?Wh:Vh)(f,1);m.version=g;const p=s.get(h);p&&e.remove(p),s.set(h,m)}function u(h){const f=s.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function sg(n,e,t){let i;function o(f){i=f}let s,r;function a(f){s=f.type,r=f.bytesPerElement}function l(f,d){n.drawElements(i,d,s,f*r),t.update(d,i,1)}function c(f,d,v){v!==0&&(n.drawElementsInstanced(i,d,s,f*r,v),t.update(d,i,v))}function u(f,d,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,v);let m=0;for(let p=0;p<v;p++)m+=d[p];t.update(m,i,1)}function h(f,d,v,g){if(v===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/r,d[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,g,0,v);let p=0;for(let S=0;S<v;S++)p+=d[S]*g[S];t.update(p,i,1)}}this.setMode=o,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function rg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,a){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:i}}function ag(n,e,t){const i=new WeakMap,o=new $e;function s(r,a,l){const c=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let y=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let _=0;d===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let M=a.attributes.position.count*_,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const w=new Float32Array(M*E*4*h),T=new kh(w,M,E,h);T.type=ui,T.needsUpdate=!0;const b=_*4;for(let x=0;x<h;x++){const C=m[x],O=p[x],N=S[x],F=M*E*4*x;for(let j=0;j<C.count;j++){const L=j*b;d===!0&&(o.fromBufferAttribute(C,j),w[F+L+0]=o.x,w[F+L+1]=o.y,w[F+L+2]=o.z,w[F+L+3]=0),v===!0&&(o.fromBufferAttribute(O,j),w[F+L+4]=o.x,w[F+L+5]=o.y,w[F+L+6]=o.z,w[F+L+7]=0),g===!0&&(o.fromBufferAttribute(N,j),w[F+L+8]=o.x,w[F+L+9]=o.y,w[F+L+10]=o.z,w[F+L+11]=N.itemSize===4?o.w:1)}}f={count:h,texture:T,size:new Ke(M,E)},i.set(a,f),a.addEventListener("dispose",y)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];const v=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function lg(n,e,t,i){let o=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,h=e.get(l,u);if(o.get(h)!==c&&(e.update(h),o.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),o.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),o.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;o.get(f)!==c&&(f.update(),o.set(f,c))}return h}function r(){o=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:r}}const sf=new yn,Mu=new Kh(1,1),rf=new kh,af=new Ed,lf=new jh,yu=[],Su=[],bu=new Float32Array(16),wu=new Float32Array(9),Eu=new Float32Array(4);function ds(n,e,t){const i=n[0];if(i<=0||i>0)return n;const o=e*t;let s=yu[o];if(s===void 0&&(s=new Float32Array(o),yu[o]=s),e!==0){i.toArray(s,0);for(let r=1,a=0;r!==e;++r)a+=t,n[r].toArray(s,a)}return s}function $t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ra(n,e){let t=Su[e];t===void 0&&(t=new Int32Array(e),Su[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function cg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ug(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2fv(this.addr,e),Kt(t,e)}}function hg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;n.uniform3fv(this.addr,e),Kt(t,e)}}function fg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4fv(this.addr,e),Kt(t,e)}}function dg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,i))return;Eu.set(i),n.uniformMatrix2fv(this.addr,!1,Eu),Kt(t,i)}}function pg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,i))return;wu.set(i),n.uniformMatrix3fv(this.addr,!1,wu),Kt(t,i)}}function mg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if($t(t,i))return;bu.set(i),n.uniformMatrix4fv(this.addr,!1,bu),Kt(t,i)}}function gg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function vg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2iv(this.addr,e),Kt(t,e)}}function xg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3iv(this.addr,e),Kt(t,e)}}function _g(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4iv(this.addr,e),Kt(t,e)}}function Mg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function yg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2uiv(this.addr,e),Kt(t,e)}}function Sg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3uiv(this.addr,e),Kt(t,e)}}function bg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4uiv(this.addr,e),Kt(t,e)}}function wg(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o);let s;this.type===n.SAMPLER_2D_SHADOW?(Mu.compareFunction=Nh,s=Mu):s=sf,t.setTexture2D(e||s,o)}function Eg(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTexture3D(e||af,o)}function Tg(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTextureCube(e||lf,o)}function Ag(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTexture2DArray(e||rf,o)}function Cg(n){switch(n){case 5126:return cg;case 35664:return ug;case 35665:return hg;case 35666:return fg;case 35674:return dg;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return gg;case 35667:case 35671:return vg;case 35668:case 35672:return xg;case 35669:case 35673:return _g;case 5125:return Mg;case 36294:return yg;case 36295:return Sg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Ag}}function Rg(n,e){n.uniform1fv(this.addr,e)}function Pg(n,e){const t=ds(e,this.size,2);n.uniform2fv(this.addr,t)}function Lg(n,e){const t=ds(e,this.size,3);n.uniform3fv(this.addr,t)}function Dg(n,e){const t=ds(e,this.size,4);n.uniform4fv(this.addr,t)}function Ug(n,e){const t=ds(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ig(n,e){const t=ds(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Fg(n,e){const t=ds(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ng(n,e){n.uniform1iv(this.addr,e)}function zg(n,e){n.uniform2iv(this.addr,e)}function Og(n,e){n.uniform3iv(this.addr,e)}function Bg(n,e){n.uniform4iv(this.addr,e)}function kg(n,e){n.uniform1uiv(this.addr,e)}function Gg(n,e){n.uniform2uiv(this.addr,e)}function Hg(n,e){n.uniform3uiv(this.addr,e)}function Vg(n,e){n.uniform4uiv(this.addr,e)}function Wg(n,e,t){const i=this.cache,o=e.length,s=ra(t,o);$t(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let r=0;r!==o;++r)t.setTexture2D(e[r]||sf,s[r])}function Xg(n,e,t){const i=this.cache,o=e.length,s=ra(t,o);$t(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let r=0;r!==o;++r)t.setTexture3D(e[r]||af,s[r])}function qg(n,e,t){const i=this.cache,o=e.length,s=ra(t,o);$t(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let r=0;r!==o;++r)t.setTextureCube(e[r]||lf,s[r])}function Yg(n,e,t){const i=this.cache,o=e.length,s=ra(t,o);$t(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let r=0;r!==o;++r)t.setTexture2DArray(e[r]||rf,s[r])}function jg(n){switch(n){case 5126:return Rg;case 35664:return Pg;case 35665:return Lg;case 35666:return Dg;case 35674:return Ug;case 35675:return Ig;case 35676:return Fg;case 5124:case 35670:return Ng;case 35667:case 35671:return zg;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return kg;case 36294:return Gg;case 36295:return Hg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}class Zg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Cg(t.type)}}class $g{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jg(t.type)}}class Kg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const o=this.seq;for(let s=0,r=o.length;s!==r;++s){const a=o[s];a.setValue(e,t[a.id],i)}}}const $a=/(\w+)(\])?(\[|\.)?/g;function Tu(n,e){n.seq.push(e),n.map[e.id]=e}function Jg(n,e,t){const i=n.name,o=i.length;for($a.lastIndex=0;;){const s=$a.exec(i),r=$a.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===o){Tu(t,c===void 0?new Zg(a,n,e):new $g(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Kg(a),Tu(t,h)),t=h}}}class Hr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const s=e.getActiveUniform(t,o),r=e.getUniformLocation(t,s.name);Jg(s,r,this)}}setValue(e,t,i,o){const s=this.map[t];s!==void 0&&s.setValue(e,i,o)}setOptional(e,t,i){const o=t[i];o!==void 0&&this.setValue(e,i,o)}static upload(e,t,i,o){for(let s=0,r=t.length;s!==r;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,o)}}static seqWithValue(e,t){const i=[];for(let o=0,s=e.length;o!==s;++o){const r=e[o];r.id in t&&i.push(r)}return i}}function Au(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Qg=37297;let ev=0;function tv(n,e){const t=n.split(`
`),i=[],o=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=o;r<s;r++){const a=r+1;i.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return i.join(`
`)}const Cu=new et;function nv(n){vt._getMatrix(Cu,vt.workingColorSpace,n);const e=`mat3( ${Cu.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(n)){case jr:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ru(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),o=n.getShaderInfoLog(e).trim();if(i&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const r=parseInt(s[1]);return t.toUpperCase()+`

`+o+`

`+tv(n.getShaderSource(e),r)}else return o}function iv(n,e){const t=nv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ov(n,e){let t;switch(e){case Qf:t="Linear";break;case ed:t="Reinhard";break;case td:t="Cineon";break;case bh:t="ACESFilmic";break;case id:t="AgX";break;case od:t="Neutral";break;case nd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const br=new z;function sv(){vt.getLuminanceCoefficients(br);const n=br.x.toFixed(4),e=br.y.toFixed(4),t=br.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function av(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function lv(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const s=n.getActiveAttrib(e,o),r=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[r]={type:s.type,location:n.getAttribLocation(e,r),locationSize:a}}return t}function Us(n){return n!==""}function Pu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(n){return n.replace(cv,hv)}const uv=new Map;function hv(n,e){let t=nt[e];if(t===void 0){const i=uv.get(e);if(i!==void 0)t=nt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Zl(t)}const fv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Du(n){return n.replace(fv,dv)}function dv(n,e,t,i){let o="";for(let s=parseInt(e);s<parseInt(t);s++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function Uu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function pv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ec?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Mh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===xi&&(e="SHADOWMAP_TYPE_VSM"),e}function mv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ss:case rs:e="ENVMAP_TYPE_CUBE";break;case Qr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gv(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case rs:e="ENVMAP_MODE_REFRACTION";break}return e}function vv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Sh:e="ENVMAP_BLENDING_MULTIPLY";break;case Kf:e="ENVMAP_BLENDING_MIX";break;case Jf:e="ENVMAP_BLENDING_ADD";break}return e}function xv(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function _v(n,e,t,i){const o=n.getContext(),s=t.defines;let r=t.vertexShader,a=t.fragmentShader;const l=pv(t),c=mv(t),u=gv(t),h=vv(t),f=xv(t),d=rv(t),v=av(s),g=o.createProgram();let m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Us).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Us).join(`
`),p.length>0&&(p+=`
`)):(m=[Uu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),p=[Uu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?nt.tonemapping_pars_fragment:"",t.toneMapping!==Vi?ov("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,iv("linearToOutputTexel",t.outputColorSpace),sv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Us).join(`
`)),r=Zl(r),r=Pu(r,t),r=Lu(r,t),a=Zl(a),a=Pu(a,t),a=Lu(a,t),r=Du(r),a=Du(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=S+m+r,M=S+p+a,E=Au(o,o.VERTEX_SHADER,_),w=Au(o,o.FRAGMENT_SHADER,M);o.attachShader(g,E),o.attachShader(g,w),t.index0AttributeName!==void 0?o.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(g,0,"position"),o.linkProgram(g);function T(C){if(n.debug.checkShaderErrors){const O=o.getProgramInfoLog(g).trim(),N=o.getShaderInfoLog(E).trim(),F=o.getShaderInfoLog(w).trim();let j=!0,L=!0;if(o.getProgramParameter(g,o.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,g,E,w);else{const q=Ru(o,E,"vertex"),R=Ru(o,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(g,o.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+q+`
`+R)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(N===""||F==="")&&(L=!1);L&&(C.diagnostics={runnable:j,programLog:O,vertexShader:{log:N,prefix:m},fragmentShader:{log:F,prefix:p}})}o.deleteShader(E),o.deleteShader(w),b=new Hr(o,g),y=lv(o,g)}let b;this.getUniforms=function(){return b===void 0&&T(this),b};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=o.getProgramParameter(g,Qg)),x},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ev++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=w,this}let Mv=0;class yv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,o=this._getShaderStage(t),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(o)===!1&&(r.add(o),o.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Sv(e),t.set(e,i)),i}}class Sv{constructor(e){this.id=Mv++,this.code=e,this.usedTimes=0}}function bv(n,e,t,i,o,s,r){const a=new Gh,l=new yv,c=new Set,u=[],h=o.logarithmicDepthBuffer,f=o.vertexTextures;let d=o.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,x,C,O,N){const F=O.fog,j=N.geometry,L=y.isMeshStandardMaterial?O.environment:null,q=(y.isMeshStandardMaterial?t:e).get(y.envMap||L),R=q&&q.mapping===Qr?q.image.height:null,H=v[y.type];y.precision!==null&&(d=o.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const Y=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,V=Y!==void 0?Y.length:0;let $=0;j.morphAttributes.position!==void 0&&($=1),j.morphAttributes.normal!==void 0&&($=2),j.morphAttributes.color!==void 0&&($=3);let se,B,I,k;if(H){const it=ci[H];se=it.vertexShader,B=it.fragmentShader}else se=y.vertexShader,B=y.fragmentShader,l.update(y),I=l.getVertexShaderID(y),k=l.getFragmentShaderID(y);const X=n.getRenderTarget(),te=n.state.buffers.depth.getReversed(),ie=N.isInstancedMesh===!0,J=N.isBatchedMesh===!0,re=!!y.map,ne=!!y.matcap,me=!!q,P=!!y.aoMap,de=!!y.lightMap,ue=!!y.bumpMap,he=!!y.normalMap,_e=!!y.displacementMap,Ue=!!y.emissiveMap,pe=!!y.metalnessMap,U=!!y.roughnessMap,A=y.anisotropy>0,K=y.clearcoat>0,ye=y.dispersion>0,Me=y.iridescence>0,le=y.sheen>0,Ce=y.transmission>0,be=A&&!!y.anisotropyMap,Le=K&&!!y.clearcoatMap,ce=K&&!!y.clearcoatNormalMap,G=K&&!!y.clearcoatRoughnessMap,W=Me&&!!y.iridescenceMap,ae=Me&&!!y.iridescenceThicknessMap,we=le&&!!y.sheenColorMap,Ee=le&&!!y.sheenRoughnessMap,Fe=!!y.specularMap,Oe=!!y.specularColorMap,Ve=!!y.specularIntensityMap,Z=Ce&&!!y.transmissionMap,Ae=Ce&&!!y.thicknessMap,fe=!!y.gradientMap,xe=!!y.alphaMap,Re=y.alphaTest>0,De=!!y.alphaHash,He=!!y.extensions;let Je=Vi;y.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Je=n.toneMapping);const Ut={shaderID:H,shaderType:y.type,shaderName:y.name,vertexShader:se,fragmentShader:B,defines:y.defines,customVertexShaderID:I,customFragmentShaderID:k,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:J,batchingColor:J&&N._colorsTexture!==null,instancing:ie,instancingColor:ie&&N.instanceColor!==null,instancingMorph:ie&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:X===null?n.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:cs,alphaToCoverage:!!y.alphaToCoverage,map:re,matcap:ne,envMap:me,envMapMode:me&&q.mapping,envMapCubeUVHeight:R,aoMap:P,lightMap:de,bumpMap:ue,normalMap:he,displacementMap:f&&_e,emissiveMap:Ue,normalMapObjectSpace:he&&y.normalMapType===ad,normalMapTangentSpace:he&&y.normalMapType===Fh,metalnessMap:pe,roughnessMap:U,anisotropy:A,anisotropyMap:be,clearcoat:K,clearcoatMap:Le,clearcoatNormalMap:ce,clearcoatRoughnessMap:G,dispersion:ye,iridescence:Me,iridescenceMap:W,iridescenceThicknessMap:ae,sheen:le,sheenColorMap:we,sheenRoughnessMap:Ee,specularMap:Fe,specularColorMap:Oe,specularIntensityMap:Ve,transmission:Ce,transmissionMap:Z,thicknessMap:Ae,gradientMap:fe,opaque:y.transparent===!1&&y.blending===Jo&&y.alphaToCoverage===!1,alphaMap:xe,alphaTest:Re,alphaHash:De,combine:y.combine,mapUv:re&&g(y.map.channel),aoMapUv:P&&g(y.aoMap.channel),lightMapUv:de&&g(y.lightMap.channel),bumpMapUv:ue&&g(y.bumpMap.channel),normalMapUv:he&&g(y.normalMap.channel),displacementMapUv:_e&&g(y.displacementMap.channel),emissiveMapUv:Ue&&g(y.emissiveMap.channel),metalnessMapUv:pe&&g(y.metalnessMap.channel),roughnessMapUv:U&&g(y.roughnessMap.channel),anisotropyMapUv:be&&g(y.anisotropyMap.channel),clearcoatMapUv:Le&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:ce&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:W&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:we&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&g(y.sheenRoughnessMap.channel),specularMapUv:Fe&&g(y.specularMap.channel),specularColorMapUv:Oe&&g(y.specularColorMap.channel),specularIntensityMapUv:Ve&&g(y.specularIntensityMap.channel),transmissionMapUv:Z&&g(y.transmissionMap.channel),thicknessMapUv:Ae&&g(y.thicknessMap.channel),alphaMapUv:xe&&g(y.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(he||A),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!j.attributes.uv&&(re||xe),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:te,skinning:N.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:$,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Je,decodeVideoTexture:re&&y.map.isVideoTexture===!0&&vt.getTransfer(y.map.colorSpace)===Et,decodeVideoTextureEmissive:Ue&&y.emissiveMap.isVideoTexture===!0&&vt.getTransfer(y.emissiveMap.colorSpace)===Et,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Yt,flipSided:y.side===Mn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:He&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&y.extensions.multiDraw===!0||J)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ut.vertexUv1s=c.has(1),Ut.vertexUv2s=c.has(2),Ut.vertexUv3s=c.has(3),c.clear(),Ut}function p(y){const x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)x.push(C),x.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(S(x,y),_(x,y),x.push(n.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function S(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function _(y,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),y.push(a.mask)}function M(y){const x=v[y.type];let C;if(x){const O=ci[x];C=Od.clone(O.uniforms)}else C=y.uniforms;return C}function E(y,x){let C;for(let O=0,N=u.length;O<N;O++){const F=u[O];if(F.cacheKey===x){C=F,++C.usedTimes;break}}return C===void 0&&(C=new _v(n,x,y,s),u.push(C)),C}function w(y){if(--y.usedTimes===0){const x=u.indexOf(y);u[x]=u[u.length-1],u.pop(),y.destroy()}}function T(y){l.remove(y)}function b(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:E,releaseProgram:w,releaseShaderCache:T,programs:u,dispose:b}}function wv(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function o(r,a,l){n.get(r)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:o,dispose:s}}function Ev(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Iu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Fu(){const n=[];let e=0;const t=[],i=[],o=[];function s(){e=0,t.length=0,i.length=0,o.length=0}function r(h,f,d,v,g,m){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:v,renderOrder:h.renderOrder,z:g,group:m},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=v,p.renderOrder=h.renderOrder,p.z=g,p.group=m),e++,p}function a(h,f,d,v,g,m){const p=r(h,f,d,v,g,m);d.transmission>0?i.push(p):d.transparent===!0?o.push(p):t.push(p)}function l(h,f,d,v,g,m){const p=r(h,f,d,v,g,m);d.transmission>0?i.unshift(p):d.transparent===!0?o.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||Ev),i.length>1&&i.sort(f||Iu),o.length>1&&o.sort(f||Iu)}function u(){for(let h=e,f=n.length;h<f;h++){const d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:o,init:s,push:a,unshift:l,finish:u,sort:c}}function Tv(){let n=new WeakMap;function e(i,o){const s=n.get(i);let r;return s===void 0?(r=new Fu,n.set(i,[r])):o>=s.length?(r=new Fu,s.push(r)):r=s[o],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function Av(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Te};break;case"SpotLight":t={position:new z,direction:new z,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function Cv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Rv=0;function Pv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Lv(n){const e=new Av,t=Cv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);const o=new z,s=new gt,r=new gt;function a(c){let u=0,h=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,v=0,g=0,m=0,p=0,S=0,_=0,M=0,E=0,w=0,T=0;c.sort(Pv);for(let y=0,x=c.length;y<x;y++){const C=c[y],O=C.color,N=C.intensity,F=C.distance,j=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=O.r*N,h+=O.g*N,f+=O.b*N;else if(C.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(C.sh.coefficients[L],N);T++}else if(C.isDirectionalLight){const L=e.get(C);if(L.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const q=C.shadow,R=t.get(C);R.shadowIntensity=q.intensity,R.shadowBias=q.bias,R.shadowNormalBias=q.normalBias,R.shadowRadius=q.radius,R.shadowMapSize=q.mapSize,i.directionalShadow[d]=R,i.directionalShadowMap[d]=j,i.directionalShadowMatrix[d]=C.shadow.matrix,S++}i.directional[d]=L,d++}else if(C.isSpotLight){const L=e.get(C);L.position.setFromMatrixPosition(C.matrixWorld),L.color.copy(O).multiplyScalar(N),L.distance=F,L.coneCos=Math.cos(C.angle),L.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),L.decay=C.decay,i.spot[g]=L;const q=C.shadow;if(C.map&&(i.spotLightMap[E]=C.map,E++,q.updateMatrices(C),C.castShadow&&w++),i.spotLightMatrix[g]=q.matrix,C.castShadow){const R=t.get(C);R.shadowIntensity=q.intensity,R.shadowBias=q.bias,R.shadowNormalBias=q.normalBias,R.shadowRadius=q.radius,R.shadowMapSize=q.mapSize,i.spotShadow[g]=R,i.spotShadowMap[g]=j,M++}g++}else if(C.isRectAreaLight){const L=e.get(C);L.color.copy(O).multiplyScalar(N),L.halfWidth.set(C.width*.5,0,0),L.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=L,m++}else if(C.isPointLight){const L=e.get(C);if(L.color.copy(C.color).multiplyScalar(C.intensity),L.distance=C.distance,L.decay=C.decay,C.castShadow){const q=C.shadow,R=t.get(C);R.shadowIntensity=q.intensity,R.shadowBias=q.bias,R.shadowNormalBias=q.normalBias,R.shadowRadius=q.radius,R.shadowMapSize=q.mapSize,R.shadowCameraNear=q.camera.near,R.shadowCameraFar=q.camera.far,i.pointShadow[v]=R,i.pointShadowMap[v]=j,i.pointShadowMatrix[v]=C.shadow.matrix,_++}i.point[v]=L,v++}else if(C.isHemisphereLight){const L=e.get(C);L.skyColor.copy(C.color).multiplyScalar(N),L.groundColor.copy(C.groundColor).multiplyScalar(N),i.hemi[p]=L,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ge.LTC_FLOAT_1,i.rectAreaLTC2=Ge.LTC_FLOAT_2):(i.rectAreaLTC1=Ge.LTC_HALF_1,i.rectAreaLTC2=Ge.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const b=i.hash;(b.directionalLength!==d||b.pointLength!==v||b.spotLength!==g||b.rectAreaLength!==m||b.hemiLength!==p||b.numDirectionalShadows!==S||b.numPointShadows!==_||b.numSpotShadows!==M||b.numSpotMaps!==E||b.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=m,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=M+E-w,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,b.directionalLength=d,b.pointLength=v,b.spotLength=g,b.rectAreaLength=m,b.hemiLength=p,b.numDirectionalShadows=S,b.numPointShadows=_,b.numSpotShadows=M,b.numSpotMaps=E,b.numLightProbes=T,i.version=Rv++)}function l(c,u){let h=0,f=0,d=0,v=0,g=0;const m=u.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const _=c[p];if(_.isDirectionalLight){const M=i.directional[h];M.direction.setFromMatrixPosition(_.matrixWorld),o.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(o),M.direction.transformDirection(m),h++}else if(_.isSpotLight){const M=i.spot[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(_.matrixWorld),o.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(o),M.direction.transformDirection(m),d++}else if(_.isRectAreaLight){const M=i.rectArea[v];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),r.identity(),s.copy(_.matrixWorld),s.premultiply(m),r.extractRotation(s),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),v++}else if(_.isPointLight){const M=i.point[f];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){const M=i.hemi[g];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function Nu(n){const e=new Lv(n),t=[],i=[];function o(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function r(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:r}}function Dv(n){let e=new WeakMap;function t(o,s=0){const r=e.get(o);let a;return r===void 0?(a=new Nu(n),e.set(o,[a])):s>=r.length?(a=new Nu(n),r.push(a)):a=r[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iv=`uniform sampler2D shadow_pass;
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
}`;function Fv(n,e,t){let i=new fc;const o=new Ke,s=new Ke,r=new $e,a=new tf({depthPacking:Ih}),l=new a0,c={},u=t.maxTextureSize,h={[qi]:Mn,[Mn]:qi,[Yt]:Yt},f=new kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:Uv,fragmentShader:Iv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const v=new Dt;v.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new ut(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ec;let p=this.type;this.render=function(w,T,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const y=n.getRenderTarget(),x=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Hi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const N=p!==xi&&this.type===xi,F=p===xi&&this.type!==xi;for(let j=0,L=w.length;j<L;j++){const q=w[j],R=q.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;o.copy(R.mapSize);const H=R.getFrameExtents();if(o.multiply(H),s.copy(R.mapSize),(o.x>u||o.y>u)&&(o.x>u&&(s.x=Math.floor(u/H.x),o.x=s.x*H.x,R.mapSize.x=s.x),o.y>u&&(s.y=Math.floor(u/H.y),o.y=s.y*H.y,R.mapSize.y=s.y)),R.map===null||N===!0||F===!0){const V=this.type!==xi?{minFilter:In,magFilter:In}:{};R.map!==null&&R.map.dispose(),R.map=new Ei(o.x,o.y,V),R.map.texture.name=q.name+".shadowMap",R.camera.updateProjectionMatrix()}n.setRenderTarget(R.map),n.clear();const Y=R.getViewportCount();for(let V=0;V<Y;V++){const $=R.getViewport(V);r.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),O.viewport(r),R.updateMatrices(q,V),i=R.getFrustum(),M(T,b,R.camera,q,this.type)}R.isPointLightShadow!==!0&&this.type===xi&&S(R,b),R.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(y,x,C)};function S(w,T){const b=e.update(g);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ei(o.x,o.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,b,f,g,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,b,d,g,null)}function _(w,T,b,y){let x=null;const C=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)x=C;else if(x=b.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const O=x.uuid,N=T.uuid;let F=c[O];F===void 0&&(F={},c[O]=F);let j=F[N];j===void 0&&(j=x.clone(),F[N]=j,T.addEventListener("dispose",E)),x=j}if(x.visible=T.visible,x.wireframe=T.wireframe,y===xi?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:h[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,b.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const O=n.properties.get(x);O.light=b}return x}function M(w,T,b,y,x){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===xi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);const N=e.update(w),F=w.material;if(Array.isArray(F)){const j=N.groups;for(let L=0,q=j.length;L<q;L++){const R=j[L],H=F[R.materialIndex];if(H&&H.visible){const Y=_(w,H,y,x);w.onBeforeShadow(n,w,T,b,N,Y,R),n.renderBufferDirect(b,null,N,Y,w,R),w.onAfterShadow(n,w,T,b,N,Y,R)}}}else if(F.visible){const j=_(w,F,y,x);w.onBeforeShadow(n,w,T,b,N,j,null),n.renderBufferDirect(b,null,N,j,w,null),w.onAfterShadow(n,w,T,b,N,j,null)}}const O=w.children;for(let N=0,F=O.length;N<F;N++)M(O[N],T,b,y,x)}function E(w){w.target.removeEventListener("dispose",E);for(const b in c){const y=c[b],x=w.target.uuid;x in y&&(y[x].dispose(),delete y[x])}}}const Nv={[cl]:ul,[hl]:pl,[fl]:ml,[os]:dl,[ul]:cl,[pl]:hl,[ml]:fl,[dl]:os};function zv(n,e){function t(){let Z=!1;const Ae=new $e;let fe=null;const xe=new $e(0,0,0,0);return{setMask:function(Re){fe!==Re&&!Z&&(n.colorMask(Re,Re,Re,Re),fe=Re)},setLocked:function(Re){Z=Re},setClear:function(Re,De,He,Je,Ut){Ut===!0&&(Re*=Je,De*=Je,He*=Je),Ae.set(Re,De,He,Je),xe.equals(Ae)===!1&&(n.clearColor(Re,De,He,Je),xe.copy(Ae))},reset:function(){Z=!1,fe=null,xe.set(-1,0,0,0)}}}function i(){let Z=!1,Ae=!1,fe=null,xe=null,Re=null;return{setReversed:function(De){if(Ae!==De){const He=e.get("EXT_clip_control");Ae?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT);const Je=Re;Re=null,this.setClear(Je)}Ae=De},getReversed:function(){return Ae},setTest:function(De){De?X(n.DEPTH_TEST):te(n.DEPTH_TEST)},setMask:function(De){fe!==De&&!Z&&(n.depthMask(De),fe=De)},setFunc:function(De){if(Ae&&(De=Nv[De]),xe!==De){switch(De){case cl:n.depthFunc(n.NEVER);break;case ul:n.depthFunc(n.ALWAYS);break;case hl:n.depthFunc(n.LESS);break;case os:n.depthFunc(n.LEQUAL);break;case fl:n.depthFunc(n.EQUAL);break;case dl:n.depthFunc(n.GEQUAL);break;case pl:n.depthFunc(n.GREATER);break;case ml:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=De}},setLocked:function(De){Z=De},setClear:function(De){Re!==De&&(Ae&&(De=1-De),n.clearDepth(De),Re=De)},reset:function(){Z=!1,fe=null,xe=null,Re=null,Ae=!1}}}function o(){let Z=!1,Ae=null,fe=null,xe=null,Re=null,De=null,He=null,Je=null,Ut=null;return{setTest:function(it){Z||(it?X(n.STENCIL_TEST):te(n.STENCIL_TEST))},setMask:function(it){Ae!==it&&!Z&&(n.stencilMask(it),Ae=it)},setFunc:function(it,at,en){(fe!==it||xe!==at||Re!==en)&&(n.stencilFunc(it,at,en),fe=it,xe=at,Re=en)},setOp:function(it,at,en){(De!==it||He!==at||Je!==en)&&(n.stencilOp(it,at,en),De=it,He=at,Je=en)},setLocked:function(it){Z=it},setClear:function(it){Ut!==it&&(n.clearStencil(it),Ut=it)},reset:function(){Z=!1,Ae=null,fe=null,xe=null,Re=null,De=null,He=null,Je=null,Ut=null}}}const s=new t,r=new i,a=new o,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,d=[],v=null,g=!1,m=null,p=null,S=null,_=null,M=null,E=null,w=null,T=new Te(0,0,0),b=0,y=!1,x=null,C=null,O=null,N=null,F=null;const j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,q=0;const R=n.getParameter(n.VERSION);R.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(R)[1]),L=q>=1):R.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),L=q>=2);let H=null,Y={};const V=n.getParameter(n.SCISSOR_BOX),$=n.getParameter(n.VIEWPORT),se=new $e().fromArray(V),B=new $e().fromArray($);function I(Z,Ae,fe,xe){const Re=new Uint8Array(4),De=n.createTexture();n.bindTexture(Z,De),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let He=0;He<fe;He++)Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?n.texImage3D(Ae,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,Re):n.texImage2D(Ae+He,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Re);return De}const k={};k[n.TEXTURE_2D]=I(n.TEXTURE_2D,n.TEXTURE_2D,1),k[n.TEXTURE_CUBE_MAP]=I(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[n.TEXTURE_2D_ARRAY]=I(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),k[n.TEXTURE_3D]=I(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),X(n.DEPTH_TEST),r.setFunc(os),ue(!1),he(Nc),X(n.CULL_FACE),P(Hi);function X(Z){u[Z]!==!0&&(n.enable(Z),u[Z]=!0)}function te(Z){u[Z]!==!1&&(n.disable(Z),u[Z]=!1)}function ie(Z,Ae){return h[Z]!==Ae?(n.bindFramebuffer(Z,Ae),h[Z]=Ae,Z===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Ae),Z===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Ae),!0):!1}function J(Z,Ae){let fe=d,xe=!1;if(Z){fe=f.get(Ae),fe===void 0&&(fe=[],f.set(Ae,fe));const Re=Z.textures;if(fe.length!==Re.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let De=0,He=Re.length;De<He;De++)fe[De]=n.COLOR_ATTACHMENT0+De;fe.length=Re.length,xe=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,xe=!0);xe&&n.drawBuffers(fe)}function re(Z){return v!==Z?(n.useProgram(Z),v=Z,!0):!1}const ne={[Mi]:n.FUNC_ADD,[zf]:n.FUNC_SUBTRACT,[Of]:n.FUNC_REVERSE_SUBTRACT};ne[Bf]=n.MIN,ne[kf]=n.MAX;const me={[Wr]:n.ZERO,[nc]:n.ONE,[Gf]:n.SRC_COLOR,[Xr]:n.SRC_ALPHA,[qf]:n.SRC_ALPHA_SATURATE,[yh]:n.DST_COLOR,[Vf]:n.DST_ALPHA,[Hf]:n.ONE_MINUS_SRC_COLOR,[qr]:n.ONE_MINUS_SRC_ALPHA,[Xf]:n.ONE_MINUS_DST_COLOR,[Wf]:n.ONE_MINUS_DST_ALPHA,[Yf]:n.CONSTANT_COLOR,[jf]:n.ONE_MINUS_CONSTANT_COLOR,[Zf]:n.CONSTANT_ALPHA,[$f]:n.ONE_MINUS_CONSTANT_ALPHA};function P(Z,Ae,fe,xe,Re,De,He,Je,Ut,it){if(Z===Hi){g===!0&&(te(n.BLEND),g=!1);return}if(g===!1&&(X(n.BLEND),g=!0),Z!==tc){if(Z!==m||it!==y){if((p!==Mi||M!==Mi)&&(n.blendEquation(n.FUNC_ADD),p=Mi,M=Mi),it)switch(Z){case Jo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wi:n.blendFunc(n.ONE,n.ONE);break;case zc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Oc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case Jo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case zc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Oc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}S=null,_=null,E=null,w=null,T.set(0,0,0),b=0,m=Z,y=it}return}Re=Re||Ae,De=De||fe,He=He||xe,(Ae!==p||Re!==M)&&(n.blendEquationSeparate(ne[Ae],ne[Re]),p=Ae,M=Re),(fe!==S||xe!==_||De!==E||He!==w)&&(n.blendFuncSeparate(me[fe],me[xe],me[De],me[He]),S=fe,_=xe,E=De,w=He),(Je.equals(T)===!1||Ut!==b)&&(n.blendColor(Je.r,Je.g,Je.b,Ut),T.copy(Je),b=Ut),m=Z,y=!1}function de(Z,Ae){Z.side===Yt?te(n.CULL_FACE):X(n.CULL_FACE);let fe=Z.side===Mn;Ae&&(fe=!fe),ue(fe),Z.blending===Jo&&Z.transparent===!1?P(Hi):P(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),r.setFunc(Z.depthFunc),r.setTest(Z.depthTest),r.setMask(Z.depthWrite),s.setMask(Z.colorWrite);const xe=Z.stencilWrite;a.setTest(xe),xe&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),Ue(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?X(n.SAMPLE_ALPHA_TO_COVERAGE):te(n.SAMPLE_ALPHA_TO_COVERAGE)}function ue(Z){x!==Z&&(Z?n.frontFace(n.CW):n.frontFace(n.CCW),x=Z)}function he(Z){Z!==Ff?(X(n.CULL_FACE),Z!==C&&(Z===Nc?n.cullFace(n.BACK):Z===Nf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):te(n.CULL_FACE),C=Z}function _e(Z){Z!==O&&(L&&n.lineWidth(Z),O=Z)}function Ue(Z,Ae,fe){Z?(X(n.POLYGON_OFFSET_FILL),(N!==Ae||F!==fe)&&(n.polygonOffset(Ae,fe),N=Ae,F=fe)):te(n.POLYGON_OFFSET_FILL)}function pe(Z){Z?X(n.SCISSOR_TEST):te(n.SCISSOR_TEST)}function U(Z){Z===void 0&&(Z=n.TEXTURE0+j-1),H!==Z&&(n.activeTexture(Z),H=Z)}function A(Z,Ae,fe){fe===void 0&&(H===null?fe=n.TEXTURE0+j-1:fe=H);let xe=Y[fe];xe===void 0&&(xe={type:void 0,texture:void 0},Y[fe]=xe),(xe.type!==Z||xe.texture!==Ae)&&(H!==fe&&(n.activeTexture(fe),H=fe),n.bindTexture(Z,Ae||k[Z]),xe.type=Z,xe.texture=Ae)}function K(){const Z=Y[H];Z!==void 0&&Z.type!==void 0&&(n.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function ye(){try{n.compressedTexImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Me(){try{n.compressedTexImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function le(){try{n.texSubImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ce(){try{n.texSubImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function be(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Le(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ce(){try{n.texStorage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function G(){try{n.texStorage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function W(){try{n.texImage2D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ae(){try{n.texImage3D.apply(n,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function we(Z){se.equals(Z)===!1&&(n.scissor(Z.x,Z.y,Z.z,Z.w),se.copy(Z))}function Ee(Z){B.equals(Z)===!1&&(n.viewport(Z.x,Z.y,Z.z,Z.w),B.copy(Z))}function Fe(Z,Ae){let fe=c.get(Ae);fe===void 0&&(fe=new WeakMap,c.set(Ae,fe));let xe=fe.get(Z);xe===void 0&&(xe=n.getUniformBlockIndex(Ae,Z.name),fe.set(Z,xe))}function Oe(Z,Ae){const xe=c.get(Ae).get(Z);l.get(Ae)!==xe&&(n.uniformBlockBinding(Ae,xe,Z.__bindingPointIndex),l.set(Ae,xe))}function Ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},H=null,Y={},h={},f=new WeakMap,d=[],v=null,g=!1,m=null,p=null,S=null,_=null,M=null,E=null,w=null,T=new Te(0,0,0),b=0,y=!1,x=null,C=null,O=null,N=null,F=null,se.set(0,0,n.canvas.width,n.canvas.height),B.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:X,disable:te,bindFramebuffer:ie,drawBuffers:J,useProgram:re,setBlending:P,setMaterial:de,setFlipSided:ue,setCullFace:he,setLineWidth:_e,setPolygonOffset:Ue,setScissorTest:pe,activeTexture:U,bindTexture:A,unbindTexture:K,compressedTexImage2D:ye,compressedTexImage3D:Me,texImage2D:W,texImage3D:ae,updateUBOMapping:Fe,uniformBlockBinding:Oe,texStorage2D:ce,texStorage3D:G,texSubImage2D:le,texSubImage3D:Ce,compressedTexSubImage2D:be,compressedTexSubImage3D:Le,scissor:we,viewport:Ee,reset:Ve}}function Ov(n,e,t,i,o,s,r){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(U,A){return d?new OffscreenCanvas(U,A):$r("canvas")}function g(U,A,K){let ye=1;const Me=pe(U);if((Me.width>K||Me.height>K)&&(ye=K/Math.max(Me.width,Me.height)),ye<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const le=Math.floor(ye*Me.width),Ce=Math.floor(ye*Me.height);h===void 0&&(h=v(le,Ce));const be=A?v(le,Ce):h;return be.width=le,be.height=Ce,be.getContext("2d").drawImage(U,0,0,le,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Me.width+"x"+Me.height+") to ("+le+"x"+Ce+")."),be}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Me.width+"x"+Me.height+")."),U;return U}function m(U){return U.generateMipmaps}function p(U){n.generateMipmap(U)}function S(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(U,A,K,ye,Me=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let le=A;if(A===n.RED&&(K===n.FLOAT&&(le=n.R32F),K===n.HALF_FLOAT&&(le=n.R16F),K===n.UNSIGNED_BYTE&&(le=n.R8)),A===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(le=n.R8UI),K===n.UNSIGNED_SHORT&&(le=n.R16UI),K===n.UNSIGNED_INT&&(le=n.R32UI),K===n.BYTE&&(le=n.R8I),K===n.SHORT&&(le=n.R16I),K===n.INT&&(le=n.R32I)),A===n.RG&&(K===n.FLOAT&&(le=n.RG32F),K===n.HALF_FLOAT&&(le=n.RG16F),K===n.UNSIGNED_BYTE&&(le=n.RG8)),A===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(le=n.RG8UI),K===n.UNSIGNED_SHORT&&(le=n.RG16UI),K===n.UNSIGNED_INT&&(le=n.RG32UI),K===n.BYTE&&(le=n.RG8I),K===n.SHORT&&(le=n.RG16I),K===n.INT&&(le=n.RG32I)),A===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(le=n.RGB8UI),K===n.UNSIGNED_SHORT&&(le=n.RGB16UI),K===n.UNSIGNED_INT&&(le=n.RGB32UI),K===n.BYTE&&(le=n.RGB8I),K===n.SHORT&&(le=n.RGB16I),K===n.INT&&(le=n.RGB32I)),A===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(le=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(le=n.RGBA16UI),K===n.UNSIGNED_INT&&(le=n.RGBA32UI),K===n.BYTE&&(le=n.RGBA8I),K===n.SHORT&&(le=n.RGBA16I),K===n.INT&&(le=n.RGBA32I)),A===n.RGB&&K===n.UNSIGNED_INT_5_9_9_9_REV&&(le=n.RGB9_E5),A===n.RGBA){const Ce=Me?jr:vt.getTransfer(ye);K===n.FLOAT&&(le=n.RGBA32F),K===n.HALF_FLOAT&&(le=n.RGBA16F),K===n.UNSIGNED_BYTE&&(le=Ce===Et?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT_4_4_4_4&&(le=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(le=n.RGB5_A1)}return(le===n.R16F||le===n.R32F||le===n.RG16F||le===n.RG32F||le===n.RGBA16F||le===n.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function M(U,A){let K;return U?A===null||A===So||A===as?K=n.DEPTH24_STENCIL8:A===ui?K=n.DEPTH32F_STENCIL8:A===Os&&(K=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===So||A===as?K=n.DEPTH_COMPONENT24:A===ui?K=n.DEPTH_COMPONENT32F:A===Os&&(K=n.DEPTH_COMPONENT16),K}function E(U,A){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==In&&U.minFilter!==on?Math.log2(Math.max(A.width,A.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?A.mipmaps.length:1}function w(U){const A=U.target;A.removeEventListener("dispose",w),b(A),A.isVideoTexture&&u.delete(A)}function T(U){const A=U.target;A.removeEventListener("dispose",T),x(A)}function b(U){const A=i.get(U);if(A.__webglInit===void 0)return;const K=U.source,ye=f.get(K);if(ye){const Me=ye[A.__cacheKey];Me.usedTimes--,Me.usedTimes===0&&y(U),Object.keys(ye).length===0&&f.delete(K)}i.remove(U)}function y(U){const A=i.get(U);n.deleteTexture(A.__webglTexture);const K=U.source,ye=f.get(K);delete ye[A.__cacheKey],r.memory.textures--}function x(U){const A=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let ye=0;ye<6;ye++){if(Array.isArray(A.__webglFramebuffer[ye]))for(let Me=0;Me<A.__webglFramebuffer[ye].length;Me++)n.deleteFramebuffer(A.__webglFramebuffer[ye][Me]);else n.deleteFramebuffer(A.__webglFramebuffer[ye]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ye])}else{if(Array.isArray(A.__webglFramebuffer))for(let ye=0;ye<A.__webglFramebuffer.length;ye++)n.deleteFramebuffer(A.__webglFramebuffer[ye]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ye=0;ye<A.__webglColorRenderbuffer.length;ye++)A.__webglColorRenderbuffer[ye]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ye]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const K=U.textures;for(let ye=0,Me=K.length;ye<Me;ye++){const le=i.get(K[ye]);le.__webglTexture&&(n.deleteTexture(le.__webglTexture),r.memory.textures--),i.remove(K[ye])}i.remove(U)}let C=0;function O(){C=0}function N(){const U=C;return U>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+o.maxTextures),C+=1,U}function F(U){const A=[];return A.push(U.wrapS),A.push(U.wrapT),A.push(U.wrapR||0),A.push(U.magFilter),A.push(U.minFilter),A.push(U.anisotropy),A.push(U.internalFormat),A.push(U.format),A.push(U.type),A.push(U.generateMipmaps),A.push(U.premultiplyAlpha),A.push(U.flipY),A.push(U.unpackAlignment),A.push(U.colorSpace),A.join()}function j(U,A){const K=i.get(U);if(U.isVideoTexture&&_e(U),U.isRenderTargetTexture===!1&&U.version>0&&K.__version!==U.version){const ye=U.image;if(ye===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(K,U,A);return}}t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+A)}function L(U,A){const K=i.get(U);if(U.version>0&&K.__version!==U.version){B(K,U,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+A)}function q(U,A){const K=i.get(U);if(U.version>0&&K.__version!==U.version){B(K,U,A);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+A)}function R(U,A){const K=i.get(U);if(U.version>0&&K.__version!==U.version){I(K,U,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+A)}const H={[Yr]:n.REPEAT,[ki]:n.CLAMP_TO_EDGE,[xl]:n.MIRRORED_REPEAT},Y={[In]:n.NEAREST,[sd]:n.NEAREST_MIPMAP_NEAREST,[er]:n.NEAREST_MIPMAP_LINEAR,[on]:n.LINEAR,[ya]:n.LINEAR_MIPMAP_NEAREST,[Gi]:n.LINEAR_MIPMAP_LINEAR},V={[ld]:n.NEVER,[pd]:n.ALWAYS,[cd]:n.LESS,[Nh]:n.LEQUAL,[ud]:n.EQUAL,[dd]:n.GEQUAL,[hd]:n.GREATER,[fd]:n.NOTEQUAL};function $(U,A){if(A.type===ui&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===on||A.magFilter===ya||A.magFilter===er||A.magFilter===Gi||A.minFilter===on||A.minFilter===ya||A.minFilter===er||A.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,H[A.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,H[A.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,H[A.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,Y[A.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,Y[A.minFilter]),A.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,V[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===In||A.minFilter!==er&&A.minFilter!==Gi||A.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,o.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function se(U,A){let K=!1;U.__webglInit===void 0&&(U.__webglInit=!0,A.addEventListener("dispose",w));const ye=A.source;let Me=f.get(ye);Me===void 0&&(Me={},f.set(ye,Me));const le=F(A);if(le!==U.__cacheKey){Me[le]===void 0&&(Me[le]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,K=!0),Me[le].usedTimes++;const Ce=Me[U.__cacheKey];Ce!==void 0&&(Me[U.__cacheKey].usedTimes--,Ce.usedTimes===0&&y(A)),U.__cacheKey=le,U.__webglTexture=Me[le].texture}return K}function B(U,A,K){let ye=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ye=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ye=n.TEXTURE_3D);const Me=se(U,A),le=A.source;t.bindTexture(ye,U.__webglTexture,n.TEXTURE0+K);const Ce=i.get(le);if(le.version!==Ce.__version||Me===!0){t.activeTexture(n.TEXTURE0+K);const be=vt.getPrimaries(vt.workingColorSpace),Le=A.colorSpace===yi?null:vt.getPrimaries(A.colorSpace),ce=A.colorSpace===yi||be===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let G=g(A.image,!1,o.maxTextureSize);G=Ue(A,G);const W=s.convert(A.format,A.colorSpace),ae=s.convert(A.type);let we=_(A.internalFormat,W,ae,A.colorSpace,A.isVideoTexture);$(ye,A);let Ee;const Fe=A.mipmaps,Oe=A.isVideoTexture!==!0,Ve=Ce.__version===void 0||Me===!0,Z=le.dataReady,Ae=E(A,G);if(A.isDepthTexture)we=M(A.format===ls,A.type),Ve&&(Oe?t.texStorage2D(n.TEXTURE_2D,1,we,G.width,G.height):t.texImage2D(n.TEXTURE_2D,0,we,G.width,G.height,0,W,ae,null));else if(A.isDataTexture)if(Fe.length>0){Oe&&Ve&&t.texStorage2D(n.TEXTURE_2D,Ae,we,Fe[0].width,Fe[0].height);for(let fe=0,xe=Fe.length;fe<xe;fe++)Ee=Fe[fe],Oe?Z&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Ee.width,Ee.height,W,ae,Ee.data):t.texImage2D(n.TEXTURE_2D,fe,we,Ee.width,Ee.height,0,W,ae,Ee.data);A.generateMipmaps=!1}else Oe?(Ve&&t.texStorage2D(n.TEXTURE_2D,Ae,we,G.width,G.height),Z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,G.width,G.height,W,ae,G.data)):t.texImage2D(n.TEXTURE_2D,0,we,G.width,G.height,0,W,ae,G.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Oe&&Ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,we,Fe[0].width,Fe[0].height,G.depth);for(let fe=0,xe=Fe.length;fe<xe;fe++)if(Ee=Fe[fe],A.format!==Rn)if(W!==null)if(Oe){if(Z)if(A.layerUpdates.size>0){const Re=du(Ee.width,Ee.height,A.format,A.type);for(const De of A.layerUpdates){const He=Ee.data.subarray(De*Re/Ee.data.BYTES_PER_ELEMENT,(De+1)*Re/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,De,Ee.width,Ee.height,1,W,He)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Ee.width,Ee.height,G.depth,W,Ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,we,Ee.width,Ee.height,G.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?Z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Ee.width,Ee.height,G.depth,W,ae,Ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,we,Ee.width,Ee.height,G.depth,0,W,ae,Ee.data)}else{Oe&&Ve&&t.texStorage2D(n.TEXTURE_2D,Ae,we,Fe[0].width,Fe[0].height);for(let fe=0,xe=Fe.length;fe<xe;fe++)Ee=Fe[fe],A.format!==Rn?W!==null?Oe?Z&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,Ee.width,Ee.height,W,Ee.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,we,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?Z&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Ee.width,Ee.height,W,ae,Ee.data):t.texImage2D(n.TEXTURE_2D,fe,we,Ee.width,Ee.height,0,W,ae,Ee.data)}else if(A.isDataArrayTexture)if(Oe){if(Ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,we,G.width,G.height,G.depth),Z)if(A.layerUpdates.size>0){const fe=du(G.width,G.height,A.format,A.type);for(const xe of A.layerUpdates){const Re=G.data.subarray(xe*fe/G.data.BYTES_PER_ELEMENT,(xe+1)*fe/G.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,xe,G.width,G.height,1,W,ae,Re)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,W,ae,G.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,we,G.width,G.height,G.depth,0,W,ae,G.data);else if(A.isData3DTexture)Oe?(Ve&&t.texStorage3D(n.TEXTURE_3D,Ae,we,G.width,G.height,G.depth),Z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,W,ae,G.data)):t.texImage3D(n.TEXTURE_3D,0,we,G.width,G.height,G.depth,0,W,ae,G.data);else if(A.isFramebufferTexture){if(Ve)if(Oe)t.texStorage2D(n.TEXTURE_2D,Ae,we,G.width,G.height);else{let fe=G.width,xe=G.height;for(let Re=0;Re<Ae;Re++)t.texImage2D(n.TEXTURE_2D,Re,we,fe,xe,0,W,ae,null),fe>>=1,xe>>=1}}else if(Fe.length>0){if(Oe&&Ve){const fe=pe(Fe[0]);t.texStorage2D(n.TEXTURE_2D,Ae,we,fe.width,fe.height)}for(let fe=0,xe=Fe.length;fe<xe;fe++)Ee=Fe[fe],Oe?Z&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,W,ae,Ee):t.texImage2D(n.TEXTURE_2D,fe,we,W,ae,Ee);A.generateMipmaps=!1}else if(Oe){if(Ve){const fe=pe(G);t.texStorage2D(n.TEXTURE_2D,Ae,we,fe.width,fe.height)}Z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,W,ae,G)}else t.texImage2D(n.TEXTURE_2D,0,we,W,ae,G);m(A)&&p(ye),Ce.__version=le.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function I(U,A,K){if(A.image.length!==6)return;const ye=se(U,A),Me=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+K);const le=i.get(Me);if(Me.version!==le.__version||ye===!0){t.activeTexture(n.TEXTURE0+K);const Ce=vt.getPrimaries(vt.workingColorSpace),be=A.colorSpace===yi?null:vt.getPrimaries(A.colorSpace),Le=A.colorSpace===yi||Ce===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);const ce=A.isCompressedTexture||A.image[0].isCompressedTexture,G=A.image[0]&&A.image[0].isDataTexture,W=[];for(let xe=0;xe<6;xe++)!ce&&!G?W[xe]=g(A.image[xe],!0,o.maxCubemapSize):W[xe]=G?A.image[xe].image:A.image[xe],W[xe]=Ue(A,W[xe]);const ae=W[0],we=s.convert(A.format,A.colorSpace),Ee=s.convert(A.type),Fe=_(A.internalFormat,we,Ee,A.colorSpace),Oe=A.isVideoTexture!==!0,Ve=le.__version===void 0||ye===!0,Z=Me.dataReady;let Ae=E(A,ae);$(n.TEXTURE_CUBE_MAP,A);let fe;if(ce){Oe&&Ve&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,Fe,ae.width,ae.height);for(let xe=0;xe<6;xe++){fe=W[xe].mipmaps;for(let Re=0;Re<fe.length;Re++){const De=fe[Re];A.format!==Rn?we!==null?Oe?Z&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Re,0,0,De.width,De.height,we,De.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Re,Fe,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Re,0,0,De.width,De.height,we,Ee,De.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Re,Fe,De.width,De.height,0,we,Ee,De.data)}}}else{if(fe=A.mipmaps,Oe&&Ve){fe.length>0&&Ae++;const xe=pe(W[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,Fe,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(G){Oe?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,W[xe].width,W[xe].height,we,Ee,W[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Fe,W[xe].width,W[xe].height,0,we,Ee,W[xe].data);for(let Re=0;Re<fe.length;Re++){const He=fe[Re].image[xe].image;Oe?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Re+1,0,0,He.width,He.height,we,Ee,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Re+1,Fe,He.width,He.height,0,we,Ee,He.data)}}else{Oe?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,we,Ee,W[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Fe,we,Ee,W[xe]);for(let Re=0;Re<fe.length;Re++){const De=fe[Re];Oe?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Re+1,0,0,we,Ee,De.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Re+1,Fe,we,Ee,De.image[xe])}}}m(A)&&p(n.TEXTURE_CUBE_MAP),le.__version=Me.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function k(U,A,K,ye,Me,le){const Ce=s.convert(K.format,K.colorSpace),be=s.convert(K.type),Le=_(K.internalFormat,Ce,be,K.colorSpace),ce=i.get(A),G=i.get(K);if(G.__renderTarget=A,!ce.__hasExternalTextures){const W=Math.max(1,A.width>>le),ae=Math.max(1,A.height>>le);Me===n.TEXTURE_3D||Me===n.TEXTURE_2D_ARRAY?t.texImage3D(Me,le,Le,W,ae,A.depth,0,Ce,be,null):t.texImage2D(Me,le,Le,W,ae,0,Ce,be,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),he(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,Me,G.__webglTexture,0,ue(A)):(Me===n.TEXTURE_2D||Me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ye,Me,G.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function X(U,A,K){if(n.bindRenderbuffer(n.RENDERBUFFER,U),A.depthBuffer){const ye=A.depthTexture,Me=ye&&ye.isDepthTexture?ye.type:null,le=M(A.stencilBuffer,Me),Ce=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=ue(A);he(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,be,le,A.width,A.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,be,le,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,le,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,U)}else{const ye=A.textures;for(let Me=0;Me<ye.length;Me++){const le=ye[Me],Ce=s.convert(le.format,le.colorSpace),be=s.convert(le.type),Le=_(le.internalFormat,Ce,be,le.colorSpace),ce=ue(A);K&&he(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,Le,A.width,A.height):he(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,Le,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Le,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function te(U,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ye=i.get(A.depthTexture);ye.__renderTarget=A,(!ye.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),j(A.depthTexture,0);const Me=ye.__webglTexture,le=ue(A);if(A.depthTexture.format===Qo)he(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Me,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Me,0);else if(A.depthTexture.format===ls)he(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Me,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Me,0);else throw new Error("Unknown depthTexture format")}function ie(U){const A=i.get(U),K=U.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==U.depthTexture){const ye=U.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ye){const Me=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ye.removeEventListener("dispose",Me)};ye.addEventListener("dispose",Me),A.__depthDisposeCallback=Me}A.__boundDepthTexture=ye}if(U.depthTexture&&!A.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");te(A.__webglFramebuffer,U)}else if(K){A.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ye]),A.__webglDepthbuffer[ye]===void 0)A.__webglDepthbuffer[ye]=n.createRenderbuffer(),X(A.__webglDepthbuffer[ye],U,!1);else{const Me=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=A.__webglDepthbuffer[ye];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,le)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),X(A.__webglDepthbuffer,U,!1);else{const ye=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,Me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function J(U,A,K){const ye=i.get(U);A!==void 0&&k(ye.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&ie(U)}function re(U){const A=U.texture,K=i.get(U),ye=i.get(A);U.addEventListener("dispose",T);const Me=U.textures,le=U.isWebGLCubeRenderTarget===!0,Ce=Me.length>1;if(Ce||(ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture()),ye.__version=A.version,r.memory.textures++),le){K.__webglFramebuffer=[];for(let be=0;be<6;be++)if(A.mipmaps&&A.mipmaps.length>0){K.__webglFramebuffer[be]=[];for(let Le=0;Le<A.mipmaps.length;Le++)K.__webglFramebuffer[be][Le]=n.createFramebuffer()}else K.__webglFramebuffer[be]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){K.__webglFramebuffer=[];for(let be=0;be<A.mipmaps.length;be++)K.__webglFramebuffer[be]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let be=0,Le=Me.length;be<Le;be++){const ce=i.get(Me[be]);ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture(),r.memory.textures++)}if(U.samples>0&&he(U)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let be=0;be<Me.length;be++){const Le=Me[be];K.__webglColorRenderbuffer[be]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[be]);const ce=s.convert(Le.format,Le.colorSpace),G=s.convert(Le.type),W=_(Le.internalFormat,ce,G,Le.colorSpace,U.isXRRenderTarget===!0),ae=ue(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,W,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,K.__webglColorRenderbuffer[be])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),X(K.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,ye.__webglTexture),$(n.TEXTURE_CUBE_MAP,A);for(let be=0;be<6;be++)if(A.mipmaps&&A.mipmaps.length>0)for(let Le=0;Le<A.mipmaps.length;Le++)k(K.__webglFramebuffer[be][Le],U,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Le);else k(K.__webglFramebuffer[be],U,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);m(A)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let be=0,Le=Me.length;be<Le;be++){const ce=Me[be],G=i.get(ce);t.bindTexture(n.TEXTURE_2D,G.__webglTexture),$(n.TEXTURE_2D,ce),k(K.__webglFramebuffer,U,ce,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,0),m(ce)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let be=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(be=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(be,ye.__webglTexture),$(be,A),A.mipmaps&&A.mipmaps.length>0)for(let Le=0;Le<A.mipmaps.length;Le++)k(K.__webglFramebuffer[Le],U,A,n.COLOR_ATTACHMENT0,be,Le);else k(K.__webglFramebuffer,U,A,n.COLOR_ATTACHMENT0,be,0);m(A)&&p(be),t.unbindTexture()}U.depthBuffer&&ie(U)}function ne(U){const A=U.textures;for(let K=0,ye=A.length;K<ye;K++){const Me=A[K];if(m(Me)){const le=S(U),Ce=i.get(Me).__webglTexture;t.bindTexture(le,Ce),p(le),t.unbindTexture()}}}const me=[],P=[];function de(U){if(U.samples>0){if(he(U)===!1){const A=U.textures,K=U.width,ye=U.height;let Me=n.COLOR_BUFFER_BIT;const le=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(U),be=A.length>1;if(be)for(let Le=0;Le<A.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Le=0;Le<A.length;Le++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Me|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Me|=n.STENCIL_BUFFER_BIT)),be){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Le]);const ce=i.get(A[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ce,0)}n.blitFramebuffer(0,0,K,ye,0,0,K,ye,Me,n.NEAREST),l===!0&&(me.length=0,P.length=0,me.push(n.COLOR_ATTACHMENT0+Le),U.depthBuffer&&U.resolveDepthBuffer===!1&&(me.push(le),P.push(le),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,P)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),be)for(let Le=0;Le<A.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Le]);const ce=i.get(A[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,ce,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){const A=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function ue(U){return Math.min(o.maxSamples,U.samples)}function he(U){const A=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function _e(U){const A=r.render.frame;u.get(U)!==A&&(u.set(U,A),U.update())}function Ue(U,A){const K=U.colorSpace,ye=U.format,Me=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||K!==cs&&K!==yi&&(vt.getTransfer(K)===Et?(ye!==Rn||Me!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),A}function pe(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=O,this.setTexture2D=j,this.setTexture2DArray=L,this.setTexture3D=q,this.setTextureCube=R,this.rebindTextures=J,this.setupRenderTarget=re,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=k,this.useMultisampledRTT=he}function Bv(n,e){function t(i,o=yi){let s;const r=vt.getTransfer(o);if(i===Hn)return n.UNSIGNED_BYTE;if(i===oc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===sc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ah)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Eh)return n.BYTE;if(i===Th)return n.SHORT;if(i===Os)return n.UNSIGNED_SHORT;if(i===ic)return n.INT;if(i===So)return n.UNSIGNED_INT;if(i===ui)return n.FLOAT;if(i===wo)return n.HALF_FLOAT;if(i===Ch)return n.ALPHA;if(i===Rh)return n.RGB;if(i===Rn)return n.RGBA;if(i===Ph)return n.LUMINANCE;if(i===Lh)return n.LUMINANCE_ALPHA;if(i===Qo)return n.DEPTH_COMPONENT;if(i===ls)return n.DEPTH_STENCIL;if(i===rc)return n.RED;if(i===ac)return n.RED_INTEGER;if(i===Dh)return n.RG;if(i===lc)return n.RG_INTEGER;if(i===cc)return n.RGBA_INTEGER;if(i===zr||i===Or||i===Br||i===kr)if(r===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===zr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Or)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Br)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===zr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Or)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Br)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_l||i===Ml||i===yl||i===Sl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===_l)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ml)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bl||i===wl||i===El)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===bl||i===wl)return r===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===El)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Tl||i===Al||i===Cl||i===Rl||i===Pl||i===Ll||i===Dl||i===Ul||i===Il||i===Fl||i===Nl||i===zl||i===Ol||i===Bl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Tl)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Al)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Cl)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rl)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pl)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ll)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Dl)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ul)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Il)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fl)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nl)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zl)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ol)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bl)return r===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gr||i===kl||i===Gl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Gr)return r===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Uh||i===Hl||i===Vl||i===Wl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Gr)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Hl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===as?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const kv={type:"move"};class Ka{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let o=null,s=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,i),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,v=.005;c.inputState.pinching&&f>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(o=t.getPose(e.targetRaySpace,i),o===null&&s!==null&&(o=s),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kv)))}return a!==null&&(a.visible=o!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Gt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hv=`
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

}`;class Vv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const o=new yn,s=e.properties.get(o);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new kt({vertexShader:Gv,fragmentShader:Hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new oa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Wv extends fs{constructor(e,t){super();const i=this;let o=null,s=1,r=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,v=null;const g=new Vv,m=t.getContextAttributes();let p=null,S=null;const _=[],M=[],E=new Ke;let w=null;const T=new kn;T.viewport=new $e;const b=new kn;b.viewport=new $e;const y=[T,b],x=new h0;let C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let I=_[B];return I===void 0&&(I=new Ka,_[B]=I),I.getTargetRaySpace()},this.getControllerGrip=function(B){let I=_[B];return I===void 0&&(I=new Ka,_[B]=I),I.getGripSpace()},this.getHand=function(B){let I=_[B];return I===void 0&&(I=new Ka,_[B]=I),I.getHandSpace()};function N(B){const I=M.indexOf(B.inputSource);if(I===-1)return;const k=_[I];k!==void 0&&(k.update(B.inputSource,B.frame,c||r),k.dispatchEvent({type:B.type,data:B.inputSource}))}function F(){o.removeEventListener("select",N),o.removeEventListener("selectstart",N),o.removeEventListener("selectend",N),o.removeEventListener("squeeze",N),o.removeEventListener("squeezestart",N),o.removeEventListener("squeezeend",N),o.removeEventListener("end",F),o.removeEventListener("inputsourceschange",j);for(let B=0;B<_.length;B++){const I=M[B];I!==null&&(M[B]=null,_[B].disconnect(I))}C=null,O=null,g.reset(),e.setRenderTarget(p),d=null,f=null,h=null,o=null,S=null,se.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){s=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return o},this.setSession=async function(B){if(o=B,o!==null){if(p=e.getRenderTarget(),o.addEventListener("select",N),o.addEventListener("selectstart",N),o.addEventListener("selectend",N),o.addEventListener("squeeze",N),o.addEventListener("squeezestart",N),o.addEventListener("squeezeend",N),o.addEventListener("end",F),o.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(E),o.renderState.layers===void 0){const I={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(o,t,I),o.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Ei(d.framebufferWidth,d.framebufferHeight,{format:Rn,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let I=null,k=null,X=null;m.depth&&(X=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,I=m.stencil?ls:Qo,k=m.stencil?as:So);const te={colorFormat:t.RGBA8,depthFormat:X,scaleFactor:s};h=new XRWebGLBinding(o,t),f=h.createProjectionLayer(te),o.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Ei(f.textureWidth,f.textureHeight,{format:Rn,type:Hn,depthTexture:new Kh(f.textureWidth,f.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,I),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await o.requestReferenceSpace(a),se.setContext(o),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(B){for(let I=0;I<B.removed.length;I++){const k=B.removed[I],X=M.indexOf(k);X>=0&&(M[X]=null,_[X].disconnect(k))}for(let I=0;I<B.added.length;I++){const k=B.added[I];let X=M.indexOf(k);if(X===-1){for(let ie=0;ie<_.length;ie++)if(ie>=M.length){M.push(k),X=ie;break}else if(M[ie]===null){M[ie]=k,X=ie;break}if(X===-1)break}const te=_[X];te&&te.connect(k)}}const L=new z,q=new z;function R(B,I,k){L.setFromMatrixPosition(I.matrixWorld),q.setFromMatrixPosition(k.matrixWorld);const X=L.distanceTo(q),te=I.projectionMatrix.elements,ie=k.projectionMatrix.elements,J=te[14]/(te[10]-1),re=te[14]/(te[10]+1),ne=(te[9]+1)/te[5],me=(te[9]-1)/te[5],P=(te[8]-1)/te[0],de=(ie[8]+1)/ie[0],ue=J*P,he=J*de,_e=X/(-P+de),Ue=_e*-P;if(I.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Ue),B.translateZ(_e),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),te[10]===-1)B.projectionMatrix.copy(I.projectionMatrix),B.projectionMatrixInverse.copy(I.projectionMatrixInverse);else{const pe=J+_e,U=re+_e,A=ue-Ue,K=he+(X-Ue),ye=ne*re/U*pe,Me=me*re/U*pe;B.projectionMatrix.makePerspective(A,K,ye,Me,pe,U),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function H(B,I){I===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(I.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(o===null)return;let I=B.near,k=B.far;g.texture!==null&&(g.depthNear>0&&(I=g.depthNear),g.depthFar>0&&(k=g.depthFar)),x.near=b.near=T.near=I,x.far=b.far=T.far=k,(C!==x.near||O!==x.far)&&(o.updateRenderState({depthNear:x.near,depthFar:x.far}),C=x.near,O=x.far),T.layers.mask=B.layers.mask|2,b.layers.mask=B.layers.mask|4,x.layers.mask=T.layers.mask|b.layers.mask;const X=B.parent,te=x.cameras;H(x,X);for(let ie=0;ie<te.length;ie++)H(te[ie],X);te.length===2?R(x,T,b):x.projectionMatrix.copy(T.projectionMatrix),Y(B,x,X)};function Y(B,I,k){k===null?B.matrix.copy(I.matrixWorld):(B.matrix.copy(k.matrixWorld),B.matrix.invert(),B.matrix.multiply(I.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(I.projectionMatrix),B.projectionMatrixInverse.copy(I.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Xl*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(B){l=B,f!==null&&(f.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(x)};let V=null;function $(B,I){if(u=I.getViewerPose(c||r),v=I,u!==null){const k=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let X=!1;k.length!==x.cameras.length&&(x.cameras.length=0,X=!0);for(let ie=0;ie<k.length;ie++){const J=k[ie];let re=null;if(d!==null)re=d.getViewport(J);else{const me=h.getViewSubImage(f,J);re=me.viewport,ie===0&&(e.setRenderTargetTextures(S,me.colorTexture,f.ignoreDepthValues?void 0:me.depthStencilTexture),e.setRenderTarget(S))}let ne=y[ie];ne===void 0&&(ne=new kn,ne.layers.enable(ie),ne.viewport=new $e,y[ie]=ne),ne.matrix.fromArray(J.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(J.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(re.x,re.y,re.width,re.height),ie===0&&(x.matrix.copy(ne.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),X===!0&&x.cameras.push(ne)}const te=o.enabledFeatures;if(te&&te.includes("depth-sensing")){const ie=h.getDepthInformation(k[0]);ie&&ie.isValid&&ie.texture&&g.init(e,ie,o.renderState)}}for(let k=0;k<_.length;k++){const X=M[k],te=_[k];X!==null&&te!==void 0&&te.update(X,I,c||r)}V&&V(B,I),I.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:I}),v=null}const se=new of;se.setAnimationLoop($),this.setAnimationLoop=function(B){V=B},this.dispose=function(){}}}const ro=new ti,Xv=new gt;function qv(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Xh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function o(m,p,S,_,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(s(m,p),v(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),g(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Mn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Mn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=e.get(p),_=S.envMap,M=S.envMapRotation;_&&(m.envMap.value=_,ro.copy(M),ro.x*=-1,ro.y*=-1,ro.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ro.y*=-1,ro.z*=-1),m.envMapRotation.value.setFromMatrix4(Xv.makeRotationFromEuler(ro)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Mn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function Yv(n,e,t,i){let o={},s={},r=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,_){const M=_.program;i.uniformBlockBinding(S,M)}function c(S,_){let M=o[S.id];M===void 0&&(v(S),M=u(S),o[S.id]=M,S.addEventListener("dispose",m));const E=_.program;i.updateUBOMapping(S,E);const w=e.render.frame;s[S.id]!==w&&(f(S),s[S.id]=w)}function u(S){const _=h();S.__bindingPointIndex=_;const M=n.createBuffer(),E=S.__size,w=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,E,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,M),M}function h(){for(let S=0;S<a;S++)if(r.indexOf(S)===-1)return r.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const _=o[S.id],M=S.uniforms,E=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let w=0,T=M.length;w<T;w++){const b=Array.isArray(M[w])?M[w]:[M[w]];for(let y=0,x=b.length;y<x;y++){const C=b[y];if(d(C,w,y,E)===!0){const O=C.__offset,N=Array.isArray(C.value)?C.value:[C.value];let F=0;for(let j=0;j<N.length;j++){const L=N[j],q=g(L);typeof L=="number"||typeof L=="boolean"?(C.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,O+F,C.__data)):L.isMatrix3?(C.__data[0]=L.elements[0],C.__data[1]=L.elements[1],C.__data[2]=L.elements[2],C.__data[3]=0,C.__data[4]=L.elements[3],C.__data[5]=L.elements[4],C.__data[6]=L.elements[5],C.__data[7]=0,C.__data[8]=L.elements[6],C.__data[9]=L.elements[7],C.__data[10]=L.elements[8],C.__data[11]=0):(L.toArray(C.__data,F),F+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(S,_,M,E){const w=S.value,T=_+"_"+M;if(E[T]===void 0)return typeof w=="number"||typeof w=="boolean"?E[T]=w:E[T]=w.clone(),!0;{const b=E[T];if(typeof w=="number"||typeof w=="boolean"){if(b!==w)return E[T]=w,!0}else if(b.equals(w)===!1)return b.copy(w),!0}return!1}function v(S){const _=S.uniforms;let M=0;const E=16;for(let T=0,b=_.length;T<b;T++){const y=Array.isArray(_[T])?_[T]:[_[T]];for(let x=0,C=y.length;x<C;x++){const O=y[x],N=Array.isArray(O.value)?O.value:[O.value];for(let F=0,j=N.length;F<j;F++){const L=N[F],q=g(L),R=M%E,H=R%q.boundary,Y=R+H;M+=H,Y!==0&&E-Y<q.storage&&(M+=E-Y),O.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=q.storage}}}const w=M%E;return w>0&&(M+=E-w),S.__size=M,S.__cache={},this}function g(S){const _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=48,_.storage=48):S.isMatrix4?(_.boundary=64,_.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),_}function m(S){const _=S.target;_.removeEventListener("dispose",m);const M=r.indexOf(_.__bindingPointIndex);r.splice(M,1),n.deleteBuffer(o[_.id]),delete o[_.id],delete s[_.id]}function p(){for(const S in o)n.deleteBuffer(o[S]);r=[],o={},s={}}return{bind:l,update:c,dispose:p}}class jv{constructor(e={}){const{canvas:t=gd(),context:i=null,depth:o=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=r;const v=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const S=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Cn,this.toneMapping=Vi,this.toneMappingExposure=1;const M=this;let E=!1,w=0,T=0,b=null,y=-1,x=null;const C=new $e,O=new $e;let N=null;const F=new Te(0);let j=0,L=t.width,q=t.height,R=1,H=null,Y=null;const V=new $e(0,0,L,q),$=new $e(0,0,L,q);let se=!1;const B=new fc;let I=!1,k=!1;const X=new gt,te=new gt,ie=new z,J=new $e,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ne=!1;function me(){return b===null?R:1}let P=i;function de(D,Q){return t.getContext(D,Q)}try{const D={alpha:!0,depth:o,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ql}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",De,!1),P===null){const Q="webgl2";if(P=de(Q,D),P===null)throw de(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let ue,he,_e,Ue,pe,U,A,K,ye,Me,le,Ce,be,Le,ce,G,W,ae,we,Ee,Fe,Oe,Ve,Z;function Ae(){ue=new ig(P),ue.init(),Oe=new Bv(P,ue),he=new Km(P,ue,e,Oe),_e=new zv(P,ue),he.reverseDepthBuffer&&f&&_e.buffers.depth.setReversed(!0),Ue=new rg(P),pe=new wv,U=new Ov(P,ue,_e,pe,he,Oe,Ue),A=new Qm(M),K=new ng(M),ye=new d0(P),Ve=new Zm(P,ye),Me=new og(P,ye,Ue,Ve),le=new lg(P,Me,ye,Ue),we=new ag(P,he,U),G=new Jm(pe),Ce=new bv(M,A,K,ue,he,Ve,G),be=new qv(M,pe),Le=new Tv,ce=new Dv(ue),ae=new jm(M,A,K,_e,le,d,l),W=new Fv(M,le,he),Z=new Yv(P,Ue,he,_e),Ee=new $m(P,ue,Ue),Fe=new sg(P,ue,Ue),Ue.programs=Ce.programs,M.capabilities=he,M.extensions=ue,M.properties=pe,M.renderLists=Le,M.shadowMap=W,M.state=_e,M.info=Ue}Ae();const fe=new Wv(M,P);this.xr=fe,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const D=ue.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=ue.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(D){D!==void 0&&(R=D,this.setSize(L,q,!1))},this.getSize=function(D){return D.set(L,q)},this.setSize=function(D,Q,ge=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=D,q=Q,t.width=Math.floor(D*R),t.height=Math.floor(Q*R),ge===!0&&(t.style.width=D+"px",t.style.height=Q+"px"),this.setViewport(0,0,D,Q)},this.getDrawingBufferSize=function(D){return D.set(L*R,q*R).floor()},this.setDrawingBufferSize=function(D,Q,ge){L=D,q=Q,R=ge,t.width=Math.floor(D*ge),t.height=Math.floor(Q*ge),this.setViewport(0,0,D,Q)},this.getCurrentViewport=function(D){return D.copy(C)},this.getViewport=function(D){return D.copy(V)},this.setViewport=function(D,Q,ge,ve){D.isVector4?V.set(D.x,D.y,D.z,D.w):V.set(D,Q,ge,ve),_e.viewport(C.copy(V).multiplyScalar(R).round())},this.getScissor=function(D){return D.copy($)},this.setScissor=function(D,Q,ge,ve){D.isVector4?$.set(D.x,D.y,D.z,D.w):$.set(D,Q,ge,ve),_e.scissor(O.copy($).multiplyScalar(R).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(D){_e.setScissorTest(se=D)},this.setOpaqueSort=function(D){H=D},this.setTransparentSort=function(D){Y=D},this.getClearColor=function(D){return D.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor.apply(ae,arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha.apply(ae,arguments)},this.clear=function(D=!0,Q=!0,ge=!0){let ve=0;if(D){let ee=!1;if(b!==null){const Ie=b.texture.format;ee=Ie===cc||Ie===lc||Ie===ac}if(ee){const Ie=b.texture.type,Be=Ie===Hn||Ie===So||Ie===Os||Ie===as||Ie===oc||Ie===sc,ke=ae.getClearColor(),ze=ae.getClearAlpha(),Xe=ke.r,je=ke.g,qe=ke.b;Be?(v[0]=Xe,v[1]=je,v[2]=qe,v[3]=ze,P.clearBufferuiv(P.COLOR,0,v)):(g[0]=Xe,g[1]=je,g[2]=qe,g[3]=ze,P.clearBufferiv(P.COLOR,0,g))}else ve|=P.COLOR_BUFFER_BIT}Q&&(ve|=P.DEPTH_BUFFER_BIT),ge&&(ve|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(ve)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",De,!1),ae.dispose(),Le.dispose(),ce.dispose(),pe.dispose(),A.dispose(),K.dispose(),le.dispose(),Ve.dispose(),Z.dispose(),Ce.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",bn),fe.removeEventListener("sessionend",Ct),wn.stop()};function xe(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const D=Ue.autoReset,Q=W.enabled,ge=W.autoUpdate,ve=W.needsUpdate,ee=W.type;Ae(),Ue.autoReset=D,W.enabled=Q,W.autoUpdate=ge,W.needsUpdate=ve,W.type=ee}function De(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function He(D){const Q=D.target;Q.removeEventListener("dispose",He),Je(Q)}function Je(D){Ut(D),pe.remove(D)}function Ut(D){const Q=pe.get(D).programs;Q!==void 0&&(Q.forEach(function(ge){Ce.releaseProgram(ge)}),D.isShaderMaterial&&Ce.releaseShaderCache(D))}this.renderBufferDirect=function(D,Q,ge,ve,ee,Ie){Q===null&&(Q=re);const Be=ee.isMesh&&ee.matrixWorld.determinant()<0,ke=Ki(D,Q,ge,ve,ee);_e.setMaterial(ve,Be);let ze=ge.index,Xe=1;if(ve.wireframe===!0){if(ze=Me.getWireframeAttribute(ge),ze===void 0)return;Xe=2}const je=ge.drawRange,qe=ge.attributes.position;let ot=je.start*Xe,ft=(je.start+je.count)*Xe;Ie!==null&&(ot=Math.max(ot,Ie.start*Xe),ft=Math.min(ft,(Ie.start+Ie.count)*Xe)),ze!==null?(ot=Math.max(ot,0),ft=Math.min(ft,ze.count)):qe!=null&&(ot=Math.max(ot,0),ft=Math.min(ft,qe.count));const Rt=ft-ot;if(Rt<0||Rt===1/0)return;Ve.setup(ee,ve,ke,ge,ze);let St,tt=Ee;if(ze!==null&&(St=ye.get(ze),tt=Fe,tt.setIndex(St)),ee.isMesh)ve.wireframe===!0?(_e.setLineWidth(ve.wireframeLinewidth*me()),tt.setMode(P.LINES)):tt.setMode(P.TRIANGLES);else if(ee.isLine){let We=ve.linewidth;We===void 0&&(We=1),_e.setLineWidth(We*me()),ee.isLineSegments?tt.setMode(P.LINES):ee.isLineLoop?tt.setMode(P.LINE_LOOP):tt.setMode(P.LINE_STRIP)}else ee.isPoints?tt.setMode(P.POINTS):ee.isSprite&&tt.setMode(P.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)tt.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))tt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const We=ee._multiDrawStarts,Ht=ee._multiDrawCounts,mt=ee._multiDrawCount,pn=ze?ye.get(ze).bytesPerElement:1,mn=pe.get(ve).currentProgram.getUniforms();for(let zt=0;zt<mt;zt++)mn.setValue(P,"_gl_DrawID",zt),tt.render(We[zt]/pn,Ht[zt])}else if(ee.isInstancedMesh)tt.renderInstances(ot,Rt,ee.count);else if(ge.isInstancedBufferGeometry){const We=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,Ht=Math.min(ge.instanceCount,We);tt.renderInstances(ot,Rt,Ht)}else tt.render(ot,Rt)};function it(D,Q,ge){D.transparent===!0&&D.side===Yt&&D.forceSinglePass===!1?(D.side=Mn,D.needsUpdate=!0,To(D,Q,ge),D.side=qi,D.needsUpdate=!0,To(D,Q,ge),D.side=Yt):To(D,Q,ge)}this.compile=function(D,Q,ge=null){ge===null&&(ge=D),p=ce.get(ge),p.init(Q),_.push(p),ge.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Q.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),D!==ge&&D.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Q.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),p.setupLights();const ve=new Set;return D.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const Ie=ee.material;if(Ie)if(Array.isArray(Ie))for(let Be=0;Be<Ie.length;Be++){const ke=Ie[Be];it(ke,ge,ee),ve.add(ke)}else it(Ie,ge,ee),ve.add(Ie)}),_.pop(),p=null,ve},this.compileAsync=function(D,Q,ge=null){const ve=this.compile(D,Q,ge);return new Promise(ee=>{function Ie(){if(ve.forEach(function(Be){pe.get(Be).currentProgram.isReady()&&ve.delete(Be)}),ve.size===0){ee(D);return}setTimeout(Ie,10)}ue.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let at=null;function en(D){at&&at(D)}function bn(){wn.stop()}function Ct(){wn.start()}const wn=new of;wn.setAnimationLoop(en),typeof self<"u"&&wn.setContext(self),this.setAnimationLoop=function(D){at=D,fe.setAnimationLoop(D),D===null?wn.stop():wn.start()},fe.addEventListener("sessionstart",bn),fe.addEventListener("sessionend",Ct),this.render=function(D,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(Q),Q=fe.getCamera()),D.isScene===!0&&D.onBeforeRender(M,D,Q,b),p=ce.get(D,_.length),p.init(Q),_.push(p),te.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),B.setFromProjectionMatrix(te),k=this.localClippingEnabled,I=G.init(this.clippingPlanes,k),m=Le.get(D,S.length),m.init(),S.push(m),fe.enabled===!0&&fe.isPresenting===!0){const Ie=M.xr.getDepthSensingMesh();Ie!==null&&jt(Ie,Q,-1/0,M.sortObjects)}jt(D,Q,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(H,Y),ne=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,ne&&ae.addToRenderList(m,D),this.info.render.frame++,I===!0&&G.beginShadows();const ge=p.state.shadowsArray;W.render(ge,D,Q),I===!0&&G.endShadows(),this.info.autoReset===!0&&this.info.reset();const ve=m.opaque,ee=m.transmissive;if(p.setupLights(),Q.isArrayCamera){const Ie=Q.cameras;if(ee.length>0)for(let Be=0,ke=Ie.length;Be<ke;Be++){const ze=Ie[Be];Ys(ve,ee,D,ze)}ne&&ae.render(D);for(let Be=0,ke=Ie.length;Be<ke;Be++){const ze=Ie[Be];ht(m,D,ze,ze.viewport)}}else ee.length>0&&Ys(ve,ee,D,Q),ne&&ae.render(D),ht(m,D,Q);b!==null&&(U.updateMultisampleRenderTarget(b),U.updateRenderTargetMipmap(b)),D.isScene===!0&&D.onAfterRender(M,D,Q),Ve.resetDefaultState(),y=-1,x=null,_.pop(),_.length>0?(p=_[_.length-1],I===!0&&G.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function jt(D,Q,ge,ve){if(D.visible===!1)return;if(D.layers.test(Q.layers)){if(D.isGroup)ge=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(Q);else if(D.isLight)p.pushLight(D),D.castShadow&&p.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||B.intersectsSprite(D)){ve&&J.setFromMatrixPosition(D.matrixWorld).applyMatrix4(te);const Be=le.update(D),ke=D.material;ke.visible&&m.push(D,Be,ke,ge,J.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||B.intersectsObject(D))){const Be=le.update(D),ke=D.material;if(ve&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),J.copy(D.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),J.copy(Be.boundingSphere.center)),J.applyMatrix4(D.matrixWorld).applyMatrix4(te)),Array.isArray(ke)){const ze=Be.groups;for(let Xe=0,je=ze.length;Xe<je;Xe++){const qe=ze[Xe],ot=ke[qe.materialIndex];ot&&ot.visible&&m.push(D,Be,ot,ge,J.z,qe)}}else ke.visible&&m.push(D,Be,ke,ge,J.z,null)}}const Ie=D.children;for(let Be=0,ke=Ie.length;Be<ke;Be++)jt(Ie[Be],Q,ge,ve)}function ht(D,Q,ge,ve){const ee=D.opaque,Ie=D.transmissive,Be=D.transparent;p.setupLightsView(ge),I===!0&&G.setGlobalState(M.clippingPlanes,ge),ve&&_e.viewport(C.copy(ve)),ee.length>0&&ii(ee,Q,ge),Ie.length>0&&ii(Ie,Q,ge),Be.length>0&&ii(Be,Q,ge),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Ys(D,Q,ge,ve){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ve.id]===void 0&&(p.state.transmissionRenderTarget[ve.id]=new Ei(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?wo:Hn,minFilter:Gi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vt.workingColorSpace}));const Ie=p.state.transmissionRenderTarget[ve.id],Be=ve.viewport||C;Ie.setSize(Be.z,Be.w);const ke=M.getRenderTarget();M.setRenderTarget(Ie),M.getClearColor(F),j=M.getClearAlpha(),j<1&&M.setClearColor(16777215,.5),M.clear(),ne&&ae.render(ge);const ze=M.toneMapping;M.toneMapping=Vi;const Xe=ve.viewport;if(ve.viewport!==void 0&&(ve.viewport=void 0),p.setupLightsView(ve),I===!0&&G.setGlobalState(M.clippingPlanes,ve),ii(D,ge,ve),U.updateMultisampleRenderTarget(Ie),U.updateRenderTargetMipmap(Ie),ue.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let qe=0,ot=Q.length;qe<ot;qe++){const ft=Q[qe],Rt=ft.object,St=ft.geometry,tt=ft.material,We=ft.group;if(tt.side===Yt&&Rt.layers.test(ve.layers)){const Ht=tt.side;tt.side=Mn,tt.needsUpdate=!0,Fn(Rt,ge,ve,St,tt,We),tt.side=Ht,tt.needsUpdate=!0,je=!0}}je===!0&&(U.updateMultisampleRenderTarget(Ie),U.updateRenderTargetMipmap(Ie))}M.setRenderTarget(ke),M.setClearColor(F,j),Xe!==void 0&&(ve.viewport=Xe),M.toneMapping=ze}function ii(D,Q,ge){const ve=Q.isScene===!0?Q.overrideMaterial:null;for(let ee=0,Ie=D.length;ee<Ie;ee++){const Be=D[ee],ke=Be.object,ze=Be.geometry,Xe=ve===null?Be.material:ve,je=Be.group;ke.layers.test(ge.layers)&&Fn(ke,Q,ge,ze,Xe,je)}}function Fn(D,Q,ge,ve,ee,Ie){D.onBeforeRender(M,Q,ge,ve,ee,Ie),D.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ee.onBeforeRender(M,Q,ge,ve,D,Ie),ee.transparent===!0&&ee.side===Yt&&ee.forceSinglePass===!1?(ee.side=Mn,ee.needsUpdate=!0,M.renderBufferDirect(ge,Q,ve,ee,D,Ie),ee.side=qi,ee.needsUpdate=!0,M.renderBufferDirect(ge,Q,ve,ee,D,Ie),ee.side=Yt):M.renderBufferDirect(ge,Q,ve,ee,D,Ie),D.onAfterRender(M,Q,ge,ve,ee,Ie)}function To(D,Q,ge){Q.isScene!==!0&&(Q=re);const ve=pe.get(D),ee=p.state.lights,Ie=p.state.shadowsArray,Be=ee.state.version,ke=Ce.getParameters(D,ee.state,Ie,Q,ge),ze=Ce.getProgramCacheKey(ke);let Xe=ve.programs;ve.environment=D.isMeshStandardMaterial?Q.environment:null,ve.fog=Q.fog,ve.envMap=(D.isMeshStandardMaterial?K:A).get(D.envMap||ve.environment),ve.envMapRotation=ve.environment!==null&&D.envMap===null?Q.environmentRotation:D.envMapRotation,Xe===void 0&&(D.addEventListener("dispose",He),Xe=new Map,ve.programs=Xe);let je=Xe.get(ze);if(je!==void 0){if(ve.currentProgram===je&&ve.lightsStateVersion===Be)return ua(D,ke),je}else ke.uniforms=Ce.getUniforms(D),D.onBeforeCompile(ke,M),je=Ce.acquireProgram(ke,ze),Xe.set(ze,je),ve.uniforms=ke.uniforms;const qe=ve.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(qe.clippingPlanes=G.uniform),ua(D,ke),ve.needsLights=oi(D),ve.lightsStateVersion=Be,ve.needsLights&&(qe.ambientLightColor.value=ee.state.ambient,qe.lightProbe.value=ee.state.probe,qe.directionalLights.value=ee.state.directional,qe.directionalLightShadows.value=ee.state.directionalShadow,qe.spotLights.value=ee.state.spot,qe.spotLightShadows.value=ee.state.spotShadow,qe.rectAreaLights.value=ee.state.rectArea,qe.ltc_1.value=ee.state.rectAreaLTC1,qe.ltc_2.value=ee.state.rectAreaLTC2,qe.pointLights.value=ee.state.point,qe.pointLightShadows.value=ee.state.pointShadow,qe.hemisphereLights.value=ee.state.hemi,qe.directionalShadowMap.value=ee.state.directionalShadowMap,qe.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,qe.spotShadowMap.value=ee.state.spotShadowMap,qe.spotLightMatrix.value=ee.state.spotLightMatrix,qe.spotLightMap.value=ee.state.spotLightMap,qe.pointShadowMap.value=ee.state.pointShadowMap,qe.pointShadowMatrix.value=ee.state.pointShadowMatrix),ve.currentProgram=je,ve.uniformsList=null,je}function Ai(D){if(D.uniformsList===null){const Q=D.currentProgram.getUniforms();D.uniformsList=Hr.seqWithValue(Q.seq,D.uniforms)}return D.uniformsList}function ua(D,Q){const ge=pe.get(D);ge.outputColorSpace=Q.outputColorSpace,ge.batching=Q.batching,ge.batchingColor=Q.batchingColor,ge.instancing=Q.instancing,ge.instancingColor=Q.instancingColor,ge.instancingMorph=Q.instancingMorph,ge.skinning=Q.skinning,ge.morphTargets=Q.morphTargets,ge.morphNormals=Q.morphNormals,ge.morphColors=Q.morphColors,ge.morphTargetsCount=Q.morphTargetsCount,ge.numClippingPlanes=Q.numClippingPlanes,ge.numIntersection=Q.numClipIntersection,ge.vertexAlphas=Q.vertexAlphas,ge.vertexTangents=Q.vertexTangents,ge.toneMapping=Q.toneMapping}function Ki(D,Q,ge,ve,ee){Q.isScene!==!0&&(Q=re),U.resetTextureUnits();const Ie=Q.fog,Be=ve.isMeshStandardMaterial?Q.environment:null,ke=b===null?M.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:cs,ze=(ve.isMeshStandardMaterial?K:A).get(ve.envMap||Be),Xe=ve.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,je=!!ge.attributes.tangent&&(!!ve.normalMap||ve.anisotropy>0),qe=!!ge.morphAttributes.position,ot=!!ge.morphAttributes.normal,ft=!!ge.morphAttributes.color;let Rt=Vi;ve.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Rt=M.toneMapping);const St=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,tt=St!==void 0?St.length:0,We=pe.get(ve),Ht=p.state.lights;if(I===!0&&(k===!0||D!==x)){const Lt=D===x&&ve.id===y;G.setState(ve,D,Lt)}let mt=!1;ve.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Ht.state.version||We.outputColorSpace!==ke||ee.isBatchedMesh&&We.batching===!1||!ee.isBatchedMesh&&We.batching===!0||ee.isBatchedMesh&&We.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&We.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&We.instancing===!1||!ee.isInstancedMesh&&We.instancing===!0||ee.isSkinnedMesh&&We.skinning===!1||!ee.isSkinnedMesh&&We.skinning===!0||ee.isInstancedMesh&&We.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&We.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&We.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&We.instancingMorph===!1&&ee.morphTexture!==null||We.envMap!==ze||ve.fog===!0&&We.fog!==Ie||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==G.numPlanes||We.numIntersection!==G.numIntersection)||We.vertexAlphas!==Xe||We.vertexTangents!==je||We.morphTargets!==qe||We.morphNormals!==ot||We.morphColors!==ft||We.toneMapping!==Rt||We.morphTargetsCount!==tt)&&(mt=!0):(mt=!0,We.__version=ve.version);let pn=We.currentProgram;mt===!0&&(pn=To(ve,Q,ee));let mn=!1,zt=!1,Ci=!1;const bt=pn.getUniforms(),Ot=We.uniforms;if(_e.useProgram(pn.program)&&(mn=!0,zt=!0,Ci=!0),ve.id!==y&&(y=ve.id,zt=!0),mn||x!==D){_e.buffers.depth.getReversed()?(X.copy(D.projectionMatrix),xd(X),_d(X),bt.setValue(P,"projectionMatrix",X)):bt.setValue(P,"projectionMatrix",D.projectionMatrix),bt.setValue(P,"viewMatrix",D.matrixWorldInverse);const Wt=bt.map.cameraPosition;Wt!==void 0&&Wt.setValue(P,ie.setFromMatrixPosition(D.matrixWorld)),he.logarithmicDepthBuffer&&bt.setValue(P,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ve.isMeshPhongMaterial||ve.isMeshToonMaterial||ve.isMeshLambertMaterial||ve.isMeshBasicMaterial||ve.isMeshStandardMaterial||ve.isShaderMaterial)&&bt.setValue(P,"isOrthographic",D.isOrthographicCamera===!0),x!==D&&(x=D,zt=!0,Ci=!0)}if(ee.isSkinnedMesh){bt.setOptional(P,ee,"bindMatrix"),bt.setOptional(P,ee,"bindMatrixInverse");const Lt=ee.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),bt.setValue(P,"boneTexture",Lt.boneTexture,U))}ee.isBatchedMesh&&(bt.setOptional(P,ee,"batchingTexture"),bt.setValue(P,"batchingTexture",ee._matricesTexture,U),bt.setOptional(P,ee,"batchingIdTexture"),bt.setValue(P,"batchingIdTexture",ee._indirectTexture,U),bt.setOptional(P,ee,"batchingColorTexture"),ee._colorsTexture!==null&&bt.setValue(P,"batchingColorTexture",ee._colorsTexture,U));const Vt=ge.morphAttributes;if((Vt.position!==void 0||Vt.normal!==void 0||Vt.color!==void 0)&&we.update(ee,ge,pn),(zt||We.receiveShadow!==ee.receiveShadow)&&(We.receiveShadow=ee.receiveShadow,bt.setValue(P,"receiveShadow",ee.receiveShadow)),ve.isMeshGouraudMaterial&&ve.envMap!==null&&(Ot.envMap.value=ze,Ot.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),ve.isMeshStandardMaterial&&ve.envMap===null&&Q.environment!==null&&(Ot.envMapIntensity.value=Q.environmentIntensity),zt&&(bt.setValue(P,"toneMappingExposure",M.toneMappingExposure),We.needsLights&&Nn(Ot,Ci),Ie&&ve.fog===!0&&be.refreshFogUniforms(Ot,Ie),be.refreshMaterialUniforms(Ot,ve,R,q,p.state.transmissionRenderTarget[D.id]),Hr.upload(P,Ai(We),Ot,U)),ve.isShaderMaterial&&ve.uniformsNeedUpdate===!0&&(Hr.upload(P,Ai(We),Ot,U),ve.uniformsNeedUpdate=!1),ve.isSpriteMaterial&&bt.setValue(P,"center",ee.center),bt.setValue(P,"modelViewMatrix",ee.modelViewMatrix),bt.setValue(P,"normalMatrix",ee.normalMatrix),bt.setValue(P,"modelMatrix",ee.matrixWorld),ve.isShaderMaterial||ve.isRawShaderMaterial){const Lt=ve.uniformsGroups;for(let Wt=0,Ao=Lt.length;Wt<Ao;Wt++){const Vn=Lt[Wt];Z.update(Vn,pn),Z.bind(Vn,pn)}}return pn}function Nn(D,Q){D.ambientLightColor.needsUpdate=Q,D.lightProbe.needsUpdate=Q,D.directionalLights.needsUpdate=Q,D.directionalLightShadows.needsUpdate=Q,D.pointLights.needsUpdate=Q,D.pointLightShadows.needsUpdate=Q,D.spotLights.needsUpdate=Q,D.spotLightShadows.needsUpdate=Q,D.rectAreaLights.needsUpdate=Q,D.hemisphereLights.needsUpdate=Q}function oi(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(D,Q,ge){pe.get(D.texture).__webglTexture=Q,pe.get(D.depthTexture).__webglTexture=ge;const ve=pe.get(D);ve.__hasExternalTextures=!0,ve.__autoAllocateDepthBuffer=ge===void 0,ve.__autoAllocateDepthBuffer||ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ve.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,Q){const ge=pe.get(D);ge.__webglFramebuffer=Q,ge.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(D,Q=0,ge=0){b=D,w=Q,T=ge;let ve=!0,ee=null,Ie=!1,Be=!1;if(D){const ze=pe.get(D);if(ze.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(P.FRAMEBUFFER,null),ve=!1;else if(ze.__webglFramebuffer===void 0)U.setupRenderTarget(D);else if(ze.__hasExternalTextures)U.rebindTextures(D,pe.get(D.texture).__webglTexture,pe.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const qe=D.depthTexture;if(ze.__boundDepthTexture!==qe){if(qe!==null&&pe.has(qe)&&(D.width!==qe.image.width||D.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(D)}}const Xe=D.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Be=!0);const je=pe.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(je[Q])?ee=je[Q][ge]:ee=je[Q],Ie=!0):D.samples>0&&U.useMultisampledRTT(D)===!1?ee=pe.get(D).__webglMultisampledFramebuffer:Array.isArray(je)?ee=je[ge]:ee=je,C.copy(D.viewport),O.copy(D.scissor),N=D.scissorTest}else C.copy(V).multiplyScalar(R).floor(),O.copy($).multiplyScalar(R).floor(),N=se;if(_e.bindFramebuffer(P.FRAMEBUFFER,ee)&&ve&&_e.drawBuffers(D,ee),_e.viewport(C),_e.scissor(O),_e.setScissorTest(N),Ie){const ze=pe.get(D.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ze.__webglTexture,ge)}else if(Be){const ze=pe.get(D.texture),Xe=Q||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,ze.__webglTexture,ge||0,Xe)}y=-1},this.readRenderTargetPixels=function(D,Q,ge,ve,ee,Ie,Be){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=pe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Be!==void 0&&(ke=ke[Be]),ke){_e.bindFramebuffer(P.FRAMEBUFFER,ke);try{const ze=D.texture,Xe=ze.format,je=ze.type;if(!he.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!he.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=D.width-ve&&ge>=0&&ge<=D.height-ee&&P.readPixels(Q,ge,ve,ee,Oe.convert(Xe),Oe.convert(je),Ie)}finally{const ze=b!==null?pe.get(b).__webglFramebuffer:null;_e.bindFramebuffer(P.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(D,Q,ge,ve,ee,Ie,Be){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=pe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Be!==void 0&&(ke=ke[Be]),ke){const ze=D.texture,Xe=ze.format,je=ze.type;if(!he.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!he.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=D.width-ve&&ge>=0&&ge<=D.height-ee){_e.bindFramebuffer(P.FRAMEBUFFER,ke);const qe=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,qe),P.bufferData(P.PIXEL_PACK_BUFFER,Ie.byteLength,P.STREAM_READ),P.readPixels(Q,ge,ve,ee,Oe.convert(Xe),Oe.convert(je),0);const ot=b!==null?pe.get(b).__webglFramebuffer:null;_e.bindFramebuffer(P.FRAMEBUFFER,ot);const ft=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await vd(P,ft,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,qe),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Ie),P.deleteBuffer(qe),P.deleteSync(ft),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,Q=null,ge=0){D.isTexture!==!0&&(jo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,D=arguments[1]);const ve=Math.pow(2,-ge),ee=Math.floor(D.image.width*ve),Ie=Math.floor(D.image.height*ve),Be=Q!==null?Q.x:0,ke=Q!==null?Q.y:0;U.setTexture2D(D,0),P.copyTexSubImage2D(P.TEXTURE_2D,ge,0,0,Be,ke,ee,Ie),_e.unbindTexture()};const js=P.createFramebuffer(),ms=P.createFramebuffer();this.copyTextureToTexture=function(D,Q,ge=null,ve=null,ee=0,Ie=null){D.isTexture!==!0&&(jo("WebGLRenderer: copyTextureToTexture function signature has changed."),ve=arguments[0]||null,D=arguments[1],Q=arguments[2],Ie=arguments[3]||0,ge=null),Ie===null&&(ee!==0?(jo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ie=ee,ee=0):Ie=0);let Be,ke,ze,Xe,je,qe,ot,ft,Rt;const St=D.isCompressedTexture?D.mipmaps[Ie]:D.image;if(ge!==null)Be=ge.max.x-ge.min.x,ke=ge.max.y-ge.min.y,ze=ge.isBox3?ge.max.z-ge.min.z:1,Xe=ge.min.x,je=ge.min.y,qe=ge.isBox3?ge.min.z:0;else{const Vt=Math.pow(2,-ee);Be=Math.floor(St.width*Vt),ke=Math.floor(St.height*Vt),D.isDataArrayTexture?ze=St.depth:D.isData3DTexture?ze=Math.floor(St.depth*Vt):ze=1,Xe=0,je=0,qe=0}ve!==null?(ot=ve.x,ft=ve.y,Rt=ve.z):(ot=0,ft=0,Rt=0);const tt=Oe.convert(Q.format),We=Oe.convert(Q.type);let Ht;Q.isData3DTexture?(U.setTexture3D(Q,0),Ht=P.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(U.setTexture2DArray(Q,0),Ht=P.TEXTURE_2D_ARRAY):(U.setTexture2D(Q,0),Ht=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,Q.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,Q.unpackAlignment);const mt=P.getParameter(P.UNPACK_ROW_LENGTH),pn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),mn=P.getParameter(P.UNPACK_SKIP_PIXELS),zt=P.getParameter(P.UNPACK_SKIP_ROWS),Ci=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,St.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,St.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Xe),P.pixelStorei(P.UNPACK_SKIP_ROWS,je),P.pixelStorei(P.UNPACK_SKIP_IMAGES,qe);const bt=D.isDataArrayTexture||D.isData3DTexture,Ot=Q.isDataArrayTexture||Q.isData3DTexture;if(D.isDepthTexture){const Vt=pe.get(D),Lt=pe.get(Q),Wt=pe.get(Vt.__renderTarget),Ao=pe.get(Lt.__renderTarget);_e.bindFramebuffer(P.READ_FRAMEBUFFER,Wt.__webglFramebuffer),_e.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ao.__webglFramebuffer);for(let Vn=0;Vn<ze;Vn++)bt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pe.get(D).__webglTexture,ee,qe+Vn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pe.get(Q).__webglTexture,Ie,Rt+Vn)),P.blitFramebuffer(Xe,je,Be,ke,ot,ft,Be,ke,P.DEPTH_BUFFER_BIT,P.NEAREST);_e.bindFramebuffer(P.READ_FRAMEBUFFER,null),_e.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(ee!==0||D.isRenderTargetTexture||pe.has(D)){const Vt=pe.get(D),Lt=pe.get(Q);_e.bindFramebuffer(P.READ_FRAMEBUFFER,js),_e.bindFramebuffer(P.DRAW_FRAMEBUFFER,ms);for(let Wt=0;Wt<ze;Wt++)bt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Vt.__webglTexture,ee,qe+Wt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Vt.__webglTexture,ee),Ot?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Lt.__webglTexture,Ie,Rt+Wt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Lt.__webglTexture,Ie),ee!==0?P.blitFramebuffer(Xe,je,Be,ke,ot,ft,Be,ke,P.COLOR_BUFFER_BIT,P.NEAREST):Ot?P.copyTexSubImage3D(Ht,Ie,ot,ft,Rt+Wt,Xe,je,Be,ke):P.copyTexSubImage2D(Ht,Ie,ot,ft,Xe,je,Be,ke);_e.bindFramebuffer(P.READ_FRAMEBUFFER,null),_e.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Ot?D.isDataTexture||D.isData3DTexture?P.texSubImage3D(Ht,Ie,ot,ft,Rt,Be,ke,ze,tt,We,St.data):Q.isCompressedArrayTexture?P.compressedTexSubImage3D(Ht,Ie,ot,ft,Rt,Be,ke,ze,tt,St.data):P.texSubImage3D(Ht,Ie,ot,ft,Rt,Be,ke,ze,tt,We,St):D.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Ie,ot,ft,Be,ke,tt,We,St.data):D.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Ie,ot,ft,St.width,St.height,tt,St.data):P.texSubImage2D(P.TEXTURE_2D,Ie,ot,ft,Be,ke,tt,We,St);P.pixelStorei(P.UNPACK_ROW_LENGTH,mt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,pn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,mn),P.pixelStorei(P.UNPACK_SKIP_ROWS,zt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ci),Ie===0&&Q.generateMipmaps&&P.generateMipmap(Ht),_e.unbindTexture()},this.copyTextureToTexture3D=function(D,Q,ge=null,ve=null,ee=0){return D.isTexture!==!0&&(jo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ge=arguments[0]||null,ve=arguments[1]||null,D=arguments[2],Q=arguments[3],ee=arguments[4]||0),jo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,Q,ge,ve,ee)},this.initRenderTarget=function(D){pe.get(D).__webglFramebuffer===void 0&&U.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?U.setTextureCube(D,0):D.isData3DTexture?U.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?U.setTexture2DArray(D,0):U.setTexture2D(D,0),_e.unbindTexture()},this.resetState=function(){w=0,T=0,b=null,_e.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}}function ji(n){let e=n>>>0||2654435769;return function(){e=e+1831565813|0;let i=Math.imul(e^e>>>15,1|e);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function Zi(n,e){let t=n>>>0^2166136261;const i=String(e);for(let o=0;o<i.length;o++)t^=i.charCodeAt(o),t=Math.imul(t,16777619);return t^=t>>>15,t=Math.imul(t,739982445),t^=t>>>12,t>>>0}const Zv={sand:15522219,sandDark:14073222,grass:8828246,grassDark:6263872,paving:14274752,pavingJoint:11116687,sidewalk:14538699,curb:12893874,street:5922150,streetLine:15985360,soil:11563583,soilDark:8671534,rock:9076088,rockDark:5327448,wall:16182489,trim:16777215,wood:8015405,woodLight:11106634,glass:2838376,windowGlow:16761963,stone:12432808,stoneDark:9406589,metalDark:4869975,roofCeramic:13396543,roofFibro:12567232,roofMetal:9348278,roofSlab:13880770,waterTank:3113168,hammock:14833484,panelCell:1254733,panelCellLit:4037631,panelFrame:14015457,energy:16765514,energyCore:16774345,gold:15317307,silver:14344164,ghost:12831184,ledGreen:4186746,ledRed:16730685,clay:14471360,grey:10133670,palmTrunk:10255708,palmLeaf:5611594,palmLeafDark:3108921,coconut:7049018,cloud:16777215,cloudShade:12175064,rain:13624053,lamp:16767392,stucco:15196371,stuccoShade:14209475,stoneClad:14932422,stoneJoint:10130828,frame:16053489,door:8077098,concrete:13617858,paver:9145746,paverDark:7303543,lawn:5020217,lawnDark:3109936,mulch:7024418,pebble:15855593,led:16764822,base:14273974,baseDark:12562582,slabEdge:15328474},ts=[1,.62,.3],$v=6;function zu(n){const e={...Zv};if(n&&typeof n=="object")for(const t of Object.keys(n)){const i=n[t];if(typeof i=="number")e[t]=i;else if(typeof i=="string"&&i[0]==="#"){const o=new Te;try{o.set(i),e[t]=o.getHex()}catch{}}}return e}const wr={low:{name:"low",detail:0,maxDpr:1.25,antialias:!1,msaa:0,shadowMapSize:1024,shadowSoft:!1,shadowRefreshDeg:.5,onDemand:!0,fps:30,ambientFps:30,idleAfterS:0,clouds:4,rainDrops:300,stars:.6,beads:8,palmDetail:0,bloom:!1,hdr:!1,envSize:32},mid:{name:"mid",detail:1,maxDpr:2,antialias:!0,msaa:4,shadowMapSize:2048,shadowSoft:!0,shadowRefreshDeg:.25,onDemand:!1,fps:60,ambientFps:30,idleAfterS:10,clouds:7,rainDrops:700,stars:1,beads:14,palmDetail:1,bloom:!0,hdr:!0,envSize:64},high:{name:"high",detail:2,maxDpr:2,antialias:!0,msaa:4,shadowMapSize:4096,shadowSoft:!0,shadowRefreshDeg:.1,onDemand:!1,fps:60,ambientFps:60,idleAfterS:10,clouds:11,rainDrops:1400,stars:1.5,beads:22,palmDetail:2,bloom:!0,hdr:!0,envSize:64}};function Kv(n,e){const t=Object.prototype.hasOwnProperty.call(wr,n)?n:"mid",i={...wr[t]};if(e&&typeof e=="object"){for(const o of Object.keys(e)){const s=e[o];s!=null&&(i[o]=s)}e.bloom===void 0&&(i.bloom=wr[t].bloom),e.hdr===void 0&&(i.hdr=wr[t].hdr),typeof i.msaa!="number"&&(i.msaa=i.antialias?4:0)}return i.name=t,i}function Jv(n){return{uTime:{value:0},uSunDir:{value:new z(.3,.8,.5).normalize()},uLightDir:{value:new z(.3,.8,.5).normalize()},uLightColor:{value:new Te(1,1,1)},uDay:{value:1},uNight:{value:0},uLights:{value:0},uFlash:{value:0},uWet:{value:0},uShare:{value:0},uClay:{value:0},uGrey:{value:0},uClayColor:{value:new Te(n.clay)}}}const ps=`
float heroHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float heroNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = heroHash(i);
  float b = heroHash(i + vec2(1.0, 0.0));
  float c = heroHash(i + vec2(0.0, 1.0));
  float d = heroHash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float heroFbm(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += a * heroNoise(p);
    p = p * 2.03 + vec2(17.1, 9.7);
    a *= 0.5;
  }
  return s;
}
`,Qv=`
vec3 heroClay(vec3 c, vec3 clay, float amount) {
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  return mix(c, clay * (0.62 + 0.55 * l), amount);
}
vec3 heroGrey(vec3 c, float amount) {
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  return mix(c, vec3(l * 0.85 + 0.06), amount);
}
`,Er=new Te,Tr=new z,Ar=new z,ex=new z;function Ja(n,e){return n&&n.isColor?(e[0]=n.r,e[1]=n.g,e[2]=n.b):(Er.set(n),e[0]=Er.r,e[1]=Er.g,e[2]=Er.b),e}function Ou(n,e){const t=new Te(n),i={h:0,s:0,l:0};return t.getHSL(i),t.setHSL(i.h,i.s,Math.max(0,Math.min(1,i.l*e))),t.getHex()}class aa{constructor(){this.pos=[],this.nor=[],this.col=[],this.uv=[],this.aux=[],this._rgb=[0,0,0],this._rgb2=[0,0,0],this.auxDefault=[0,0,0,0]}get vertexCount(){return this.pos.length/3}_push(e,t,i,o,s){this.pos.push(e.x,e.y,e.z),this.nor.push(t.x,t.y,t.z),this.col.push(i[0],i[1],i[2]),this.uv.push(o?o[0]:0,o?o[1]:0);const r=s||this.auxDefault;this.aux.push(r[0],r[1],r[2],r[3])}tri(e,t,i,o,s){const r=s||{};let a=r.normal;a||(Tr.subVectors(t,e),Ar.subVectors(i,e),a=ex.crossVectors(Tr,Ar).normalize());const l=[e,t,i];for(let c=0;c<3;c++){const u=Ja(r.colors?r.colors[c]:o,this._rgb);this._push(l[c],a,u,r.uvs?r.uvs[c]:null,r.auxs?r.auxs[c]:r.aux)}return this}quad(e,t,i,o,s,r){const a=r||{};let l=a.normal;l||(Tr.subVectors(t,e),Ar.subVectors(o,e),l=new z().crossVectors(Tr,Ar).normalize());const c=(u,h,f,d)=>u?[u[h],u[f],u[d]]:void 0;return this.tri(e,t,i,s,{normal:l,colors:c(a.colors,0,1,2),uvs:c(a.uvs,0,1,2),aux:a.aux,auxs:c(a.auxs,0,1,2)}),this.tri(e,i,o,s,{normal:l,colors:c(a.colors,0,2,3),uvs:c(a.uvs,0,2,3),aux:a.aux,auxs:c(a.auxs,0,2,3)}),this}box(e,t,i,o,s,r,a,l){const c=l||{},u=e-o/2,h=e+o/2,f=t-s/2,d=t+s/2,v=i-r/2,g=i+r/2,m=c.skip||"",p=c.top!=null?Ou(a,c.top):a,S=c.bottom!=null?Ou(a,c.bottom):a,_=(E,w,T)=>new z(E,w,T),M=(E,w,T,b)=>this.quad(E,w,T,b,a,{colors:[S,S,p,p],aux:c.aux});return m.includes("f")||M(_(u,f,g),_(h,f,g),_(h,d,g),_(u,d,g)),m.includes("k")||M(_(h,f,v),_(u,f,v),_(u,d,v),_(h,d,v)),m.includes("r")||M(_(h,f,g),_(h,f,v),_(h,d,v),_(h,d,g)),m.includes("l")||M(_(u,f,v),_(u,f,g),_(u,d,g),_(u,d,v)),m.includes("t")||this.quad(_(u,d,g),_(h,d,g),_(h,d,v),_(u,d,v),c.topColor!=null?c.topColor:p,{aux:c.aux}),m.includes("b")||this.quad(_(u,f,v),_(h,f,v),_(h,f,g),_(u,f,g),S,{aux:c.aux}),this}tube(e,t,i,o,s,r,a){const l=a||{},c=new z().subVectors(t,e),u=c.length();if(u<1e-6)return this;c.multiplyScalar(1/u);const h=Math.abs(c.y)>.92?new z(1,0,0):new z(0,1,0),f=new z().crossVectors(c,h).normalize(),d=new z().crossVectors(c,f).normalize(),v=(p,S,_)=>{const M=_/s*Math.PI*2;return new z().copy(p).addScaledVector(f,Math.cos(M)*S).addScaledVector(d,Math.sin(M)*S)},g=p=>{const S=p/s*Math.PI*2;return new z().addScaledVector(f,Math.cos(S)).addScaledVector(d,Math.sin(S))},m=Ja(r,this._rgb2).slice();for(let p=0;p<s;p++){const S=v(e,i,p),_=v(e,i,p+1),M=v(t,o,p),E=v(t,o,p+1);if(l.smooth){const w=g(p),T=g(p+1);this._push(S,w,m,null,l.aux),this._push(E,T,m,null,l.aux),this._push(_,T,m,null,l.aux),this._push(S,w,m,null,l.aux),this._push(M,w,m,null,l.aux),this._push(E,T,m,null,l.aux)}else this.quad(S,M,E,_,r,{aux:l.aux});l.caps!==!1&&(i>1e-5&&this.tri(e.clone(),S,_,r,{aux:l.aux}),o>1e-5&&this.tri(t.clone(),E,M,r,{aux:l.aux}))}return this}addGeometry(e,t,i,o){const s=e.index?e.toNonIndexed():e,r=s.attributes.position,a=s.attributes.normal,l=Ja(t,this._rgb2).slice(),c=i?new et().getNormalMatrix(i):null,u=new z,h=new z;for(let f=0;f<r.count;f++)u.fromBufferAttribute(r,f),h.fromBufferAttribute(a,f),i&&(u.applyMatrix4(i),h.applyMatrix3(c).normalize()),this._push(u,h,l,null,o);return s!==e&&s.dispose(),this}build(){const e=new Dt;return e.setAttribute("position",new Ye(this.pos,3)),e.setAttribute("normal",new Ye(this.nor,3)),e.setAttribute("color",new Ye(this.col,3)),e.setAttribute("uv",new Ye(this.uv,2)),e.setAttribute("aux",new Ye(this.aux,4)),e.computeBoundingSphere(),e.computeBoundingBox(),e}}function Xi(n,e,t){const i=t||{},o=new Wi({vertexColors:!0,roughness:.86,metalness:0,...e}),s=i.clay!==!1;o.onBeforeCompile=a=>{a.uniforms.uClay=n.uClay,a.uniforms.uClayColor=n.uClayColor,a.uniforms.uGrey=n.uGrey,a.uniforms.uWet=n.uWet,a.uniforms.uTime=n.uTime,a.uniforms.uNight=n.uNight,a.uniforms.uDay=n.uDay,n.uLights&&(a.uniforms.uLights=n.uLights),n.uShare&&(a.uniforms.uShare=n.uShare),n.uFlash&&(a.uniforms.uFlash=n.uFlash),i.uniforms&&Object.assign(a.uniforms,i.uniforms),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aux;
varying vec4 vAux;
varying vec2 vHUv;
varying vec3 vHPos;
${i.vertexPars||""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAux = aux;
vHUv = uv;
vHPos = position;
${i.vertex||""}`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform float uClay;
uniform vec3 uClayColor;
uniform float uGrey;
uniform float uWet;
uniform float uTime;
uniform float uNight;
uniform float uDay;
uniform float uLights;
uniform float uShare;
uniform float uFlash;
varying vec4 vAux;
varying vec2 vHUv;
varying vec3 vHPos;
${ps}
${Qv}
${i.fragmentPars||""}`).replace("#include <color_fragment>",`#include <color_fragment>
${i.color||""}
${s?"diffuseColor.rgb = heroClay(diffuseColor.rgb, uClayColor, uClay);":""}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${i.rough||""}`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
${i.normal||""}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${i.emissive||""}`)};const r=i.key||"styled";return o.customProgramCacheKey=()=>"hero-"+r,o}function tx(n){n.traverse(e=>{if(e.geometry&&e.geometry.dispose(),e.material){const t=Array.isArray(e.material)?e.material:[e.material];for(const i of t)i.dispose()}})}const vc=`
vec3 heroDither(vec2 fragCoord) {
  float n = fract(52.9829189 * fract(dot(fragCoord, vec2(0.06711056, 0.00583715))));
  return vec3((n - 0.5) / 255.0);
}
`,xt=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)},At=n=>Math.min(1,Math.max(0,n)),yt=(n,e,t)=>n+(e-n)*t,cf=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,ei=(n,e,t,i)=>t<=0?e:e+(n-e)*Math.exp(-i/t),ns=n=>{let e=((n+180)%360+360)%360-180;return e===-180&&(e=180),e},Qa=Math.PI/180,As=70,el={az:-34,el:25,fov:22};function Bu(n){const t=(n&&n.house||{}).camera||{},i=(P,de)=>typeof P=="number"&&Number.isFinite(P)?P:de,o={az:i(t.azimuthDeg,el.az),el:Math.min(80,Math.max(2,i(t.elevationDeg,el.el))),fov:Math.min(50,Math.max(8,i(t.fov,el.fov))),distScale:Math.min(2.5,Math.max(.4,i(t.distScale,1)))},s=new kn(o.fov,1,2,4e3);s.name="hero-camera";const r=new z,a=new z(0,0,1),l=new z(1,0,0),c=[];for(let P=0;P<8;P++)c.push(new z);const u=new z(0,2,0);let h=!1,f=.05,d=.07;const v={top:.2,bottom:.36,rock:.7,portraitTop:.2,portraitBottom:.34,portraitRock:.45};let g=0,m=1,p=1;o.az,o.el;const S={az:0,el:0,dist:0,fov:0,target:new z},_={az:o.az,el:o.el,dist:null,fov:null,hasTarget:!1,auto:!0},M=new z;let E=1,w=0;const T={az:o.az,el:o.el,dist:60,fov:o.fov,target:new z(0,2,0)};let b=!1,y=0,x=0,C=0,O=0,N=10,F=0;const j=110;let L=!0;const q=new z,R=new z,H=new z,Y=new z,V=new z,$=new z,se=.62;let B=o.az,I=o.el;const k=new z,X=new z(0,1,0);let te=60;function ie(P,de){const ue=P*Qa,he=de*Qa;Y.copy(a).multiplyScalar(Math.cos(ue)).addScaledVector(l,Math.sin(ue)),q.copy(Y).multiplyScalar(Math.cos(he)).addScaledVector(X,Math.sin(he)).normalize(),R.crossVectors(X,q).normalize(),H.crossVectors(q,R).normalize()}function J(P,de,ue,he){if(ie(P,de),!h){te=60,$.copy(u);return}const _e=Math.tan(ue*Qa/2),Ue=_e*Math.max(.3,1-d-yt(v.top,v.portraitTop,he)),pe=_e*Math.max(.3,1-d-yt(v.bottom,v.portraitBottom,he)),U=_e*(m/Math.max(1,p))*(1-f),A=g*yt(v.rock,v.portraitRock,he);let K=-1/0,ye=1/0,Me=-1/0,le=1/0;for(let G=0;G<8;G++){V.subVectors(c[G],u),(G&2)===0&&(V.y+=A-g);const W=V.dot(R),ae=V.dot(H),we=V.dot(q);K=Math.max(K,W+we*U),ye=Math.min(ye,W-we*U),Me=Math.max(Me,ae+we*Ue),le=Math.min(le,ae-we*pe)}const Ce=(Me-le)/(Ue+pe),be=(K-ye)/(2*U);te=Math.max(be,Ce)*o.distScale;const Le=te/o.distScale,ce=Ce>=be?Me-Ce*Ue:yt(Me-Le*Ue,le+Le*pe,.12);$.copy(u).addScaledVector(R,(K+ye)/2).addScaledVector(H,ce)}function re(P,de,ue){let he=1;if(E<1&&(E=w>0?Math.min(1,E+P/w):1,he=cf(E)),O!==0){F++;const be=Math.max(-j,Math.min(j,O/Math.max(P,1/120)));C=F>=3?yt(C,be,.5):0,O=0,N=0}else F=0,N+=P,N>.05&&Math.abs(C)>.5?(y=Math.min(As,Math.max(-As,y+C*P)),C*=Math.exp(-P/.3),Math.abs(y)>=As&&(C=0)):N>.05&&(C=0);x=ei(x,y,.08,P),Math.abs(x-y)<.01&&(x=y);let _e=0,Ue=0;ue==="full"&&(_e=2.2*Math.sin(de*Math.PI*2/45),Ue=.5*Math.sin(de*Math.PI*2/60+1.3));const pe=m/Math.max(1,p),U=1-At((pe-.8)/.6),A=_.auto?_.az*yt(1,se,U):_.az;B=he>=1?A:yt(S.az,A,he),I=he>=1?_.el:yt(S.el,_.el,he);const K=B+x+_e,ye=Math.min(88,Math.max(1.5,I+Ue)),Me=yt(S.fov,_.fov!=null?_.fov:o.fov,he);J(K,ye,Me,U);const le=_.dist!=null&&_.dist>0?_.dist:te,Ce=yt(S.dist>0?S.dist:te,le,he);T.az=K,T.el=ye,T.fov=Me,T.dist=he>=1&&!(_.dist>0)?te:Ce,_.hasTarget?k.copy(M):k.copy($),he<1?T.target.copy(S.target).lerp(k,he):T.target.copy(k),b=!0,s.fov=Me,s.aspect=m/Math.max(1,p),s.position.copy(T.target).addScaledVector(q,T.dist),s.up.set(0,1,0),s.lookAt(T.target),s.near=Math.max(.5,T.dist*.08),s.far=T.dist*4+400,s.updateProjectionMatrix(),s.updateMatrixWorld(!0),L=!1}function ne(){b||re(0,0,"frozen"),S.az=B,S.el=I,S.fov=T.fov,S.dist=T.dist,S.target.copy(T.target)}return{camera:s,base:o,setFrame(P,de,ue){r.copy(P),a.copy(de).setY(0).normalize(),l.copy(ue).setY(0).normalize(),L=!0},setFitBox(P){let de=0;u.set(0,0,0);for(let ue=0;ue<2;ue++)for(let he=0;he<2;he++)for(let _e=0;_e<2;_e++){const Ue=ue?P.maxX:P.minX,pe=he?P.maxY:P.minY,U=_e?P.maxZ:P.minZ;c[de].copy(r).addScaledVector(l,Ue).addScaledVector(a,U),c[de].y+=pe,u.add(c[de]),de++}u.multiplyScalar(1/8),g=P.minY,h=!0,L=!0},setBias(P){if(P){for(const de of Object.keys(v))typeof P[de]=="number"&&Number.isFinite(P[de])&&(v[de]=Math.min(de==="portraitRock"||de==="rock"?1:.4,Math.max(0,P[de])));L=!0}},setPadding(P,de){f=Math.min(.3,Math.max(0,P)),d=Math.min(.3,Math.max(0,de)),L=!0},resize(P,de){m=Math.max(1,P),p=Math.max(1,de),L=!0},setPose(P,de){const ue=P||{},he=typeof de=="number"&&de>0?de:0;he>0&&ne(),_.auto=!(typeof ue.az=="number"&&Number.isFinite(ue.az)),_.auto||(y=0,C=0,he<=0&&(x=0)),_.az=i(ue.az,o.az),_.el=Math.min(88,Math.max(1.5,i(ue.el,o.el))),_.dist=i(ue.dist,0)>0?ue.dist:null,_.fov=i(ue.fov,0)>0?Math.min(60,Math.max(5,ue.fov)):null,_.hasTarget=!!(ue.target&&ue.target.isVector3),_.hasTarget&&M.copy(ue.target),he>0?(E=0,w=he/1e3):(E=1,w=0,S.az=_.az,S.el=_.el,S.fov=_.fov!=null?_.fov:o.fov,S.dist=_.dist||0),L=!0},orbitBy(P){if(!Number.isFinite(P)||P===0)return;const de=Math.min(As,Math.max(-As,y+P));O+=de-y,y=de,N=0,L=!0},resetOrbit(){y=0,C=0,L=!0},update(P,de,ue){re(P,de,ue)},isMoving(){return L||E<1||O!==0||Math.abs(C)>.5||Math.abs(x-y)>.01},get current(){return T},project(P,de){return k.copy(P).project(s),de.x=(k.x*.5+.5)*m,de.y=(-k.y*.5+.5)*p,de.visible=k.z>-1&&k.z<1&&Math.abs(k.x)<=1.02&&Math.abs(k.y)<=1.02,de},get tweenProgress(){return At(E)}}}const Mo=Math.PI/180,ku=7*Mo,Gu=-11*Mo,Cs=new z(0,Math.sin(Gu),-Math.cos(Gu)),Rs=[-1.6,0,2,6,15,40],Hu=[0,.55,1.6,2.8,3.1,3.25],Vu=[[1,.42,.18],[1,.45,.2],[1,.56,.3],[1,.68,.38],[1,.86,.66],[1,.96,.9]],tl=[.56,.7,1];function nx(){return{sunDir:new z(.3,.8,.5).normalize(),moonDir:new z(-.3,.6,-.5).normalize(),lightDir:new z(.3,.8,.5).normalize(),lightColor:new Te(1,1,1),sunTint:new Te(1,.96,.9),skyZenith:new Te(.1,.3,.7),skyHorizon:new Te(.5,.7,.9),ambient:new Te(.3,.3,.3),sunAz:90,sunEl:45,moonEl:-10,moonPhase:.5,moonLight:0,lightIntensity:3,lightIsMoon:!1,shadowStrength:1,day:1,night:0,twilight:0,golden:0,lights:0,cover:0,rain:0,fog:0,wet:0,storm:0,flash:0,share:0,generating:0,grey:0,clay:0}}function Wu(n){const e=Math.sin(n*127.1+311.7)*43758.5453;return e-Math.floor(e)}const Xo=new z,Cr=new z;function ix(n,e,t,i,o,s){const r=!!(s&&s.immediate),a=s&&s.motion||"full",l=e.sun.az*Mo,c=e.sun.el,u=c*Mo;n.sunAz=e.sun.az,n.sunEl=c,n.sunDir.set(Math.sin(l)*Math.cos(u),Math.sin(u),-Math.cos(l)*Math.cos(u));const h=e.sky||{},f=h.known!==!1;n.cover=f?At(h.cover||0):.15,n.rain=f?At(h.rain||0):0,n.fog=f?At(h.fog||0):0,n.storm=f&&h.storm?1:0,n.day=xt(-4,10,c),n.night=1-xt(-12,-1.5,c),n.twilight=xt(-13,-4,c)*(1-xt(-1,6,c)),n.golden=xt(-2,3,c)*(1-xt(8,20,c)),n.lights=1-xt(.5,4,c);const d=n.rain>.04?At(.45+n.rain*.7):0;n.wet=r?d:ei(n.wet,d,d>n.wet?1.2:6,o);const v=e.status==="collector_down"?1:0,g=e.status==="no_data"?1:0,m=e.status==="generating"?1:0;n.grey=r?v:ei(n.grey,v,.35,o),n.clay=r?g:ei(n.clay,g,.35,o),n.generating=r?m:ei(n.generating,m,.35,o),n.share=At(e.share||0);let p=0;if(n.storm>0&&a==="full"){const V=Math.floor(i/5.5);if(Wu(V)>.35){const se=i-V*5.5-(.4+3.6*Wu(V+.5));se>0&&(p=Math.exp(-se*9));const B=se-.16;B>0&&(p=Math.max(p,.65*Math.exp(-B*7)))}}n.flash=p;const S=e.moon&&Number.isFinite(e.moon.phase)?e.moon.phase:.5;n.moonPhase=S;const _=S*Math.PI*2,M=Math.cos(_),E=Math.sin(_);Xo.copy(n.sunDir),Cr.crossVectors(Cs,Xo);const w=Cs.dot(Xo)*(1-M);n.moonDir.set(Xo.x*M+Cr.x*E+Cs.x*w,Xo.y*M+Cr.y*E+Cs.y*w,Xo.z*M+Cr.z*E+Cs.z*w).normalize(),n.moonEl=Math.asin(Math.max(-1,Math.min(1,n.moonDir.y)))/Mo;const T=.5-.5*M;n.moonLight=T*xt(-2,12,n.moonEl);let b=0;for(;b<Rs.length-2&&c>Rs[b+1];)b++;const y=At((c-Rs[b])/(Rs[b+1]-Rs[b]));let x=yt(Hu[b],Hu[b+1],y);const C=Vu[b],O=Vu[b+1];let N=yt(C[0],O[0],y),F=yt(C[1],O[1],y),j=yt(C[2],O[2],y);n.sunTint.setRGB(N,F,j);const L=Math.pow(n.cover,1.4);x*=(1-.9*L)*(1-.55*n.rain)*(1-.35*n.storm);const q=.3*N+.59*F+.11*j;N=yt(N,q*.95,L*.8),F=yt(F,q*.98,L*.8),j=yt(j,q*1.06,L*.8);const R=.34*n.moonLight*n.night*(1-.75*n.cover);x>.002||R<=5e-4?(n.lightIsMoon=!1,n.lightIntensity=x,n.lightColor.setRGB(N*x,F*x,j*x),(x>.002||n.sunDir.y>0)&&n.lightDir.copy(n.sunDir),n.shadowStrength=xt(.2,5,c)*(1-.5*L)):(n.lightIsMoon=!0,n.lightIntensity=R,n.lightColor.setRGB(tl[0]*R,tl[1]*R,tl[2]*R),n.lightDir.copy(n.moonDir),n.shadowStrength=.85*xt(2,14,n.moonEl));const H=Math.sin(ku);if(n.lightDir.y<H){const Y=Math.hypot(n.lightDir.x,n.lightDir.z)||1,V=Math.cos(ku)/Y;n.lightDir.set(n.lightDir.x*V,H,n.lightDir.z*V)}t.uSunDir.value.copy(n.sunDir),t.uLightDir.value.copy(n.lightDir),t.uLightColor.value.copy(n.lightColor),t.uDay.value=n.day,t.uNight.value=n.night,t.uLights.value=n.lights,t.uFlash.value=n.flash,t.uWet.value=n.wet,t.uShare.value=n.share,t.uGrey.value=n.grey,t.uClay.value=n.clay}function ox({scene:n,renderer:e,tierCfg:t}){const i=new l0(16777215,8421504,1);i.name="hero-hemi";const o=new fu(16777215,1);o.name="hero-sun",o.castShadow=!0;let s=t.shadowMapSize||2048;o.shadow.mapSize.set(s,s),o.shadow.bias=-25e-5,o.shadow.normalBias=.03,o.shadow.radius=2.2;const r=new fu(16777215,1);r.name="hero-fill",r.castShadow=!0;const a=t.detail>=1?512:256;r.shadow.mapSize.set(a,a),r.shadow.autoUpdate=!1,r.shadow.needsUpdate=!0,r.shadow.bias=-6e-4,r.shadow.normalBias=.12,r.shadow.radius=3,n.add(i,o,o.target,r,r.target),e.shadowMap.enabled=!0,e.shadowMap.type=t.shadowSoft?Mh:ec,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0;const l=new z(0,2,0);let c=16;const u=new z(0,0,0);let h=!1,f=!0;const d=Math.cos((t.shadowRefreshDeg||.25)*Mo),v=Math.cos(.03*Mo),g=new Te,m=new Te,p=new z(-.38,.72,.58).normalize();function S(_){o.position.copy(l).addScaledVector(_,c+12),o.target.position.copy(l),o.target.updateMatrixWorld(),o.updateMatrixWorld()}return{sun:o,hemi:i,fill:r,fit(_,M,E,w){l.copy(_),c=Math.max(4,M),E&&w&&p.set(0,.74,0).addScaledVector(E,.56).addScaledVector(w,-.38).normalize();const T=r.shadow.camera;T.left=-c,T.right=c,T.top=c,T.bottom=-c,T.near=2,T.far=c*2+24,T.updateProjectionMatrix(),r.position.copy(l).addScaledVector(p,c+12),r.target.position.copy(l),r.target.updateMatrixWorld(),r.updateMatrixWorld(),r.shadow.normalBias=Math.min(.3,Math.max(.06,c*2/a*1.6)),r.shadow.needsUpdate=!0;const b=o.shadow.camera;b.left=-c,b.right=c,b.top=c,b.bottom=-c,b.near=2,b.far=c*2+24,b.updateProjectionMatrix(),o.shadow.normalBias=Math.min(.08,Math.max(.02,c*2/s*2.2)),f=!0},requestShadowUpdate(){f=!0,r.shadow.needsUpdate=!0},setShadowMapSize(_){_!==s&&(s=_,o.shadow.mapSize.set(_,_),o.shadow.map&&(o.shadow.map.dispose(),o.shadow.map=null),f=!0,r.shadow.needsUpdate=!0)},apply(_,M){o.color.copy(_.lightColor),o.intensity=1,o.shadow.intensity!==void 0&&(o.shadow.intensity=_.shadowStrength);const w=!!n.environment?.3:.95;g.copy(_.skyZenith).lerp(_.skyHorizon,.55);const T=.2126*g.r+.7152*g.g+.0722*g.b;g.r+=(T-g.r)*.4,g.g+=(T-g.g)*.4,g.b+=(T-g.b)*.4;const b=_.golden*(1-_.cover);g.r*=1-.14*b,g.g*=1-.04*b,g.b*=1+.16*b,g.multiplyScalar(1-.32*b);const y=_.night*(.14+.08*_.moonLight);g.r+=.42*y,g.g+=.56*y,g.b+=1*y,r.color.copy(g).multiplyScalar(1.15+.35*_.cover+.6*_.night),g.multiplyScalar(w);const x=Math.max(0,_.lightDir.y)*.16;m.copy(_.lightColor).multiplyScalar(x),m.r=(m.r+g.r*.5)*.62,m.g=(m.g+g.g*.5)*.6,m.b=(m.b+g.b*.5)*.52;const C=1+2.2*_.flash;i.color.copy(g).multiplyScalar(C),i.groundColor.copy(m).multiplyScalar(C),i.intensity=1,_.ambient.copy(g),r.color.multiplyScalar(C),n.environmentIntensity=.36*(1-.35*b)+1.2*_.flash;const N=u.dot(_.lightDir)<(M?v:d)||h!==_.lightIsMoon;return f||N?(S(_.lightDir),u.copy(_.lightDir),h=_.lightIsMoon,f=!1,e.shadowMap.needsUpdate=!0,!0):(r.shadow.needsUpdate&&(e.shadowMap.needsUpdate=!0),!1)},dispose(){n.remove(i,o,o.target,r,r.target),r.dispose(),o.shadow.map&&o.shadow.map.dispose(),r.shadow.map&&r.shadow.map.dispose(),o.dispose(),i.dispose()}}}const Oi=3600,nl=.1,sx=40;function rx(n){const{frame:e,canvas:t}=n,i=typeof requestAnimationFrame=="function"?requestAnimationFrame:null,o=typeof cancelAnimationFrame=="function"?cancelAnimationFrame:null;let s=n.motion||"full",r=n.tierCfg||{},a=!1,l=!1,c=!1,u=0,h=-1,f=0,d=Number.isFinite(n.time)?(n.time%Oi+Oi)%Oi:0,v=!0,g=!1,m=0,p=0,S=-1,_=0,M=3,E=0;const w=()=>s==="full"&&!r.onDemand,T=()=>{const F=r.fps||60;return E>0?Math.min(F,E):F},b=()=>{const F=r.ambientFps||30;return E>0?Math.min(F,E):F};function y(){u||!i||!a||l||c||(u=i(C))}function x(F){s==="full"&&(d+=F,d>=Oi&&(d-=Oi)),v=!1,g=e(F,d)===!0,p++}function C(F){if(u=0,!a||l||c)return;let j=h<0?0:(F-h)/1e3;h=F;const L=j>.25;if(j>nl&&(j=nl),j<0&&(j=0),S>=0&&!L){const q=F-S;M>0?M-=j:w()&&(_=Math.max(0,_+(q>sx?1:-.5)),_>45&&(_=0,M=2.5,n.onSlow&&n.onSlow()))}if(S=-1,w()){m>0&&(m-=j);const q=m>0||g?T():b();if(f+=j,v||f+.002>=1/q){const R=Math.min(nl,f);f=0,x(R),S=F}y()}else(v||g)&&(x(j),S=F),v||g?y():h=-1}function O(F){F.preventDefault(),l=!0,u&&o&&o(u),u=0,n.onContextLost&&n.onContextLost()}function N(){l=!1,h=-1,v=!0,M=3,n.onContextRestored&&n.onContextRestored(),y()}return t&&t.addEventListener&&(t.addEventListener("webglcontextlost",O,!1),t.addEventListener("webglcontextrestored",N,!1)),{setActive(F){F=!!F,F!==a&&(a=F,a?(h=-1,f=0,v=!0,m=Math.max(m,r.idleAfterS||0),M=Math.max(M,2),_=0,y()):u&&o&&(o(u),u=0))},get active(){return a},get contextLost(){return l},invalidate(){v=!0,y()},boost(F){F>m&&(m=F),y()},renderNow(){l||c||(v=!1,g=e(0,d)===!0,p++,g&&y())},setMotion(F){s=F,h=-1,v=!0,y()},setTierCfg(F){r=F,v=!0,y()},setFpsCap(F){E=F>0?F:0},setTime(F){Number.isFinite(F)&&(d=(F%Oi+Oi)%Oi,v=!0,y())},get time(){return d},get frames(){return p},dispose(){c=!0,a=!1,u&&o&&o(u),u=0,t&&t.removeEventListener&&(t.removeEventListener("webglcontextlost",O,!1),t.removeEventListener("webglcontextrestored",N,!1))}}}const ax=5,lx=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,cx=`
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform vec3 uCurve; // limiar, joelho, 1 = primeiro nível
varying vec2 vUv;
vec3 tap(vec2 o) {
  return min(texture2D(tSrc, vUv + o * uTexel).rgb, vec3(48.0));
}
float karis(vec3 c) {
  return 1.0 / (1.0 + max(c.r, max(c.g, c.b)));
}
vec3 bright(vec3 c) {
  float br = max(c.r, max(c.g, c.b));
  float soft = clamp(br - uCurve.x + uCurve.y, 0.0, 2.0 * uCurve.y);
  soft = soft * soft / (4.0 * uCurve.y + 1e-4);
  return c * max(soft, br - uCurve.x) / max(br, 1e-4);
}
void main() {
  vec3 a = tap(vec2(-2.0, 2.0));
  vec3 b = tap(vec2(0.0, 2.0));
  vec3 c = tap(vec2(2.0, 2.0));
  vec3 d = tap(vec2(-2.0, 0.0));
  vec3 e = tap(vec2(0.0, 0.0));
  vec3 f = tap(vec2(2.0, 0.0));
  vec3 g = tap(vec2(-2.0, -2.0));
  vec3 h = tap(vec2(0.0, -2.0));
  vec3 i = tap(vec2(2.0, -2.0));
  vec3 j = tap(vec2(-1.0, 1.0));
  vec3 k = tap(vec2(1.0, 1.0));
  vec3 l = tap(vec2(-1.0, -1.0));
  vec3 m = tap(vec2(1.0, -1.0));
  vec3 col;
  if (uCurve.z > 0.5) {
    vec3 g0 = (j + k + l + m) * 0.25;
    vec3 g1 = (a + b + d + e) * 0.25;
    vec3 g2 = (b + c + e + f) * 0.25;
    vec3 g3 = (d + e + g + h) * 0.25;
    vec3 g4 = (e + f + h + i) * 0.25;
    float w0 = karis(g0) * 0.5;
    float w1 = karis(g1) * 0.125;
    float w2 = karis(g2) * 0.125;
    float w3 = karis(g3) * 0.125;
    float w4 = karis(g4) * 0.125;
    col = (g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3 + g4 * w4) / (w0 + w1 + w2 + w3 + w4);
    col = bright(col);
  } else {
    col = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  }
  gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
}
`,ux=`
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform float uGain;
varying vec2 vUv;
void main() {
  vec2 t = uTexel;
  vec3 col = texture2D(tSrc, vUv).rgb * 4.0;
  col += (texture2D(tSrc, vUv + vec2(t.x, 0.0)).rgb + texture2D(tSrc, vUv - vec2(t.x, 0.0)).rgb
        + texture2D(tSrc, vUv + vec2(0.0, t.y)).rgb + texture2D(tSrc, vUv - vec2(0.0, t.y)).rgb) * 2.0;
  col += texture2D(tSrc, vUv + t).rgb + texture2D(tSrc, vUv - t).rgb
       + texture2D(tSrc, vUv + vec2(t.x, -t.y)).rgb + texture2D(tSrc, vUv + vec2(-t.x, t.y)).rgb;
  gl_FragColor = vec4(col * (uGain / 16.0), 1.0);
}
`,hx=`
uniform sampler2D tScene;
uniform sampler2D tBloom;
uniform float uBloom;
uniform vec3 uVignette; // força, início, cor (0 = preto, 1 = azul noite)
uniform float uExposure;
varying vec2 vUv;
${vc}
void main() {
  vec3 col = texture2D(tScene, vUv).rgb;
  col += texture2D(tBloom, vUv).rgb * uBloom;
  col = max(col, vec3(0.0)) * uExposure;
  vec2 q = vUv - 0.5;
  float v = smoothstep(uVignette.y, 1.05, dot(q, q) * 2.6);
  col *= 1.0 - uVignette.x * v;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb += heroDither(gl_FragCoord.xy);
}
`;function fx(n,{tierCfg:e}){const t=n.extensions.has("EXT_color_buffer_float")||n.extensions.has("EXT_color_buffer_half_float"),i=t?wo:Hn,o=!!e.hdr;let s=!!e.bloom,r=s;const a=new Dt;a.setAttribute("position",new Ye([-1,-1,0,3,-1,0,-1,3,0],3));const l=new ut(a,null);l.frustumCulled=!1;const c=new hc;c.add(l);const u=new mc(-1,1,1,-1,0,1),h=(b,y,x)=>new kt({uniforms:y,vertexShader:lx,fragmentShader:b,depthTest:!1,depthWrite:!1,fog:!1,...x}),f=h(cx,{tSrc:{value:null},uTexel:{value:new Ke},uCurve:{value:new z(1,.5,0)}},{toneMapped:!1}),d=h(ux,{tSrc:{value:null},uTexel:{value:new Ke},uGain:{value:1}},{toneMapped:!1,blending:wi,transparent:!0}),v=h(hx,{tScene:{value:null},tBloom:{value:null},uBloom:{value:0},uVignette:{value:new z(.16,.42,0)},uExposure:{value:1}});let g=null;const m=[];let p=0,S=0;const _={strength:.6,threshold:1,knee:.5,spread:.92};function M(){g&&g.dispose(),g=null;for(const b of m)b.dispose();m.length=0}function E(b,y){if(M(),p=b,S=y,!o||b<2||y<2)return;const x=n.capabilities.maxSamples||0;g=new Ei(b,y,{type:i,format:Rn,minFilter:on,magFilter:on,depthBuffer:!0,stencilBuffer:!1,samples:Math.min(e.msaa||0,x)}),g.texture.name="hero-hdr";let C=Math.max(2,Math.round(b/2)),O=Math.max(2,Math.round(y/2));for(let N=0;N<ax;N++){const F=new Ei(C,O,{type:i,format:Rn,minFilter:on,magFilter:on,depthBuffer:!1,stencilBuffer:!1});if(F.texture.name="hero-bloom-"+N,m.push(F),C<=12||O<=12)break;C=Math.max(2,Math.round(C/2)),O=Math.max(2,Math.round(O/2))}}function w(b,y){l.material=b,n.setRenderTarget(y),n.render(c,u)}function T(){let b=g;for(let x=0;x<m.length;x++)f.uniforms.tSrc.value=b.texture,f.uniforms.uTexel.value.set(1/b.width,1/b.height),f.uniforms.uCurve.value.set(_.threshold,_.knee,x===0?1:0),w(f,m[x]),b=m[x];const y=n.autoClear;n.autoClear=!1;for(let x=m.length-1;x>0;x--)d.uniforms.tSrc.value=m[x].texture,d.uniforms.uTexel.value.set(1/m[x].width,1/m[x].height),d.uniforms.uGain.value=_.spread,w(d,m[x-1]);n.autoClear=y}return{enabled:o,hdr:o&&t,get bloom(){return o&&r},setSize(b,y){b=Math.max(1,Math.floor(b)),y=Math.max(1,Math.floor(y)),!(b===p&&y===S&&(g||!o))&&E(b,y)},setBloom(b){r=s&&!!b},setParams(b){b.strength!==void 0&&(_.strength=b.strength),b.threshold!==void 0&&(_.threshold=b.threshold),b.knee!==void 0&&(_.knee=b.knee),b.vignette!==void 0&&(v.uniforms.uVignette.value.x=b.vignette),b.exposure!==void 0&&(v.uniforms.uExposure.value=b.exposure)},render(b,y,x){if(!o||!g){n.setRenderTarget(null),n.render(b,y),x&&x();return}n.setRenderTarget(g),n.render(b,y),x&&x();const C=r&&m.length>1&&_.strength>.001;C&&T(),v.uniforms.tScene.value=g.texture,v.uniforms.tBloom.value=C?m[0].texture:g.texture,v.uniforms.uBloom.value=C?_.strength:0,w(v,null)},onContextRestored(){const b=p,y=S;p=0,S=0,E(b,y)},dispose(){M(),a.dispose(),f.dispose(),d.dispose(),v.dispose()}}}const il=Math.PI/180,ao=48,dx=115,lo=[-18,-9,-3.5,-.5,4,10,25,60],Is={zenith:["#081230","#13285c","#3a63a6","#4d7abf","#4580cb","#3b84d8","#2b7dd9","#2272d6"],horizon:["#17285a","#33508e","#9cb2d8","#d2c7d8","#f6c48c","#f3d1a2","#b9dcf5","#a9d5f5"],glow:["#18244c","#57508c","#eba088","#ff8f48","#ffa648","#ffbc66","#e9f4fc","#dbeefb"],below:["#0a1330","#172b5e","#3a5891","#6880b4","#ac9ab2","#b8adbd","#9dc8ec","#94c3ec"],gain:[1,1,1,1.05,1.12,1.18,1.22,1.22]},Xu={zenith:["#0a1022","#182442","#465c86","#586c90","#637590","#6a7b93","#6f7f96","#738399"],horizon:["#151d33","#2b3a5d","#7c94b9","#94a4bd","#a8b3c0","#b8c0c8","#c2c9cf","#c9cfd4"]},px=[.12,.4,.85,1,.98,.92,.3,.15],mx=new Te("#c99aa8");function Ko(n){return n.map(e=>new Te(e))}const Rr={zenith:Ko(Is.zenith),horizon:Ko(Is.horizon),glow:Ko(Is.glow),below:Ko(Is.below)},qu={zenith:Ko(Xu.zenith),horizon:Ko(Xu.horizon)};let yo=0,Ns=0;function gx(n){if(n<=lo[0]){yo=0,Ns=0;return}const e=lo.length-1;if(n>=lo[e]){yo=e-1,Ns=1;return}for(let t=0;t<e;t++)if(n<lo[t+1]){yo=t,Ns=(n-lo[t])/(lo[t+1]-lo[t]);return}}function qo(n,e){return e.copy(n[yo]).lerp(n[yo+1],Ns)}function Yu(n){return yt(n[yo],n[yo+1],Ns)}const vx=`
varying vec2 vNdc;
void main() {
  vNdc = position.xy;
  gl_Position = vec4(position.xy, 1.0, 1.0);
}
`,xx=`
uniform vec4 uChart;      // x: meia altura (graus), y: elevação no centro, z: compressão horizontal, w: aspecto
uniform float uViewAz;    // azimute de bússola para onde a câmera olha (graus)
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uGlow;
uniform vec3 uBelow;
uniform vec3 uAnti;
uniform float uGlowAmt;
uniform float uAntiAmt;
uniform vec3 uSunPos;     // xy em graus de tela, z = visibilidade do disco
uniform vec3 uSunColor;   // cor HDR do disco
uniform float uSunHalo;
uniform float uSunAz;     // azimute do Sol relativo à câmera (graus)
uniform vec3 uMoonPos;    // xy em graus de tela, z = visibilidade
uniform vec3 uMoonColor;
uniform float uMoonPhase;
uniform float uStars;
uniform float uStarThresh;
uniform float uPx;        // graus por pixel CSS
uniform float uTime;
uniform float uCover;
uniform float uFlash;
uniform float uDeck;      // contraste do mar de nuvens abaixo do horizonte
varying vec2 vNdc;
${ps}
${vc}

void main() {
  vec2 p = vec2(vNdc.x * uChart.w * uChart.x, vNdc.y * uChart.x);
  float az = p.x / uChart.z;
  float el = p.y + uChart.y;
  float azAbs = az + uViewAz;

  // degradê zênite -> horizonte
  float up = clamp(el / 74.0, 0.0, 1.0);
  vec3 col = mix(uHorizon, uZenith, pow(up, 0.6));

  // lado do Sol: horizonte quente; lado oposto: faixa rosada no crepúsculo
  float dAz = az - uSunAz;
  dAz = mod(dAz + 180.0, 360.0) - 180.0;
  float side = exp(-dAz * dAz / (68.0 * 68.0));
  float band = exp(-max(el, 0.0) / 12.0);
  col = mix(col, uGlow, uGlowAmt * side * band);
  float belt = exp(-pow((el - 9.0) / 7.0, 2.0));
  col = mix(col, uAnti, uAntiAmt * (1.0 - side) * belt);

  // céu encoberto: textura larga de estratos
  float strat = heroFbm(vec2(azAbs * 0.045, el * 0.085) + vec2(uTime * 0.0035, 0.0));
  col *= 1.0 + (strat - 0.5) * 0.42 * uCover * smoothstep(-2.0, 12.0, el);

  // estrelas
  if (uStars > 0.004) {
    vec2 g = vec2(mod(azAbs, 360.0), el + 40.0) * 0.46;
    vec2 cell = floor(g);
    vec2 f = fract(g);
    float h = heroHash(cell);
    float mag = pow(heroHash(cell + 91.1), 5.0);
    vec2 sp = 0.18 + 0.64 * vec2(heroHash(cell + 17.3), heroHash(cell + 41.7));
    float r = (0.75 + 1.5 * mag) * uPx * 0.46;
    float s = 1.0 - smoothstep(r * 0.3, r, length(f - sp));
    float tw = 0.78 + 0.22 * sin(uTime * (1.4 + 4.0 * h) + h * 60.0);
    vec3 tint = mix(vec3(0.78, 0.87, 1.0), vec3(1.0, 0.9, 0.76), heroHash(cell + 5.5));
    col += tint * s * step(uStarThresh, h) * (0.3 + 2.6 * mag) * tw * uStars * smoothstep(-1.0, 9.0, el);
  }

  // abaixo do horizonte: névoa de altitude e um mar de nuvens discreto, em perspectiva
  if (el < 0.0) {
    float dn = clamp(-el / 30.0, 0.0, 1.0);
    vec3 low = mix(col, uBelow, pow(dn, 0.75));
    float tn = tan(min(-el, 60.0) * 0.0174533);
    float a = azAbs * 0.0174533;
    vec2 uv = vec2(sin(a), cos(a)) * (0.55 / max(tn, 0.03));
    float deck = heroFbm(uv * 1.7 + vec2(uTime * 0.004, 0.0));
    float fade = smoothstep(0.02, 0.22, tn) * (1.0 - 0.5 * dn);
    vec3 lit = mix(uHorizon, uGlow, uGlowAmt * side * 0.7) * 1.06;
    low = mix(low, lit, smoothstep(0.42, 0.78, deck) * fade * uDeck);
    low *= 1.0 - 0.12 * (1.0 - smoothstep(0.25, 0.55, deck)) * fade * uDeck;
    col = low;
  }
  // linha de bruma clara exatamente no horizonte
  col += uHorizon * 0.1 * exp(-abs(el) / 2.2);

  float aboveHorizon = smoothstep(-1.4, 0.4, el);

  // Lua (fase por terminador numa esfera)
  if (uMoonPos.z > 0.002) {
    float mr = 2.3;
    vec2 mp = (p - uMoonPos.xy) / mr;
    float md = length(mp);
    if (md < 7.0) {
      float aa = uPx / mr;
      float disc = 1.0 - smoothstep(1.0 - aa, 1.0 + aa, md);
      vec3 n = vec3(mp, sqrt(max(1.0 - md * md, 0.0)));
      float ph = uMoonPhase * 6.2831853;
      vec3 l = normalize(vec3(sin(ph) * 0.96, sin(ph) * 0.28, -cos(ph)));
      float lit = smoothstep(-0.04, 0.14, dot(n, l));
      float maria = 0.86 + 0.14 * heroNoise(mp * 2.7 + 7.3) - 0.16 * smoothstep(0.5, 0.68, heroNoise(mp * 1.6 + 3.1));
      float illum = 0.5 - 0.5 * cos(ph);
      col += uMoonColor * (lit * maria + 0.02) * disc * uMoonPos.z * aboveHorizon;
      col += uMoonColor * illum * (0.07 * exp(-md * 0.85) + 0.015 * exp(-md * 0.3)) * uMoonPos.z * (1.0 - 0.7 * disc);
    }
  }

  // Sol: disco HDR (o bloom faz o resto) e halo
  {
    float d = length(p - uSunPos.xy);
    float rs = 1.85;
    float disc = 1.0 - smoothstep(rs - uPx, rs + uPx, d);
    col += uSunColor * disc * uSunPos.z * aboveHorizon;
    float halo = 0.05 * exp(-d / 3.2) + 0.012 * exp(-d / 11.0) + 0.003 * exp(-d / 34.0);
    col += uSunColor * halo * uSunHalo * mix(0.45, 1.0, aboveHorizon);
  }

  col += vec3(0.55, 0.62, 0.8) * uFlash * (0.35 + 0.65 * smoothstep(-10.0, 30.0, el));

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb += heroDither(gl_FragCoord.xy);
}
`,_x=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Mx=`
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uGround;
uniform vec3 uSunDir;
uniform vec3 uSunGlow;
uniform vec4 uWarm; // rgb = brilho do horizonte do lado do Sol, a = quanto
varying vec3 vDir;
void main() {
  vec3 d = normalize(vDir);
  vec3 sky = mix(uHorizon, uZenith, pow(max(d.y, 0.0), 0.55));
  // horizonte quente do lado do Sol (no nascer/pôr), como no pano de fundo
  vec2 dh = normalize(d.xz + vec2(1e-5));
  vec2 sh = normalize(uSunDir.xz + vec2(1e-5));
  float side = pow(max(dot(dh, sh), 0.0), 2.0);
  sky = mix(sky, uWarm.rgb, uWarm.a * side * exp(-max(d.y, 0.0) * 5.0));
  vec3 col = d.y >= 0.0 ? sky : mix(mix(sky, uGround, 0.55), uGround, smoothstep(0.0, -0.3, d.y));
  float sd = max(dot(d, uSunDir), 0.0);
  col += uSunGlow * (pow(sd, 8.0) * 0.08 + pow(sd, 96.0) * 1.6) * smoothstep(-0.12, 0.05, d.y);
  gl_FragColor = vec4(col, 1.0);
}
`;function yx({renderer:n,scene:e,tierCfg:t,uniforms:i}){const o=new Dt;o.setAttribute("position",new Ye([-1,-1,0,3,-1,0,-1,3,0],3));const s={uChart:{value:new $e(ao,20,1,1)},uViewAz:{value:0},uZenith:{value:new Te},uHorizon:{value:new Te},uGlow:{value:new Te},uBelow:{value:new Te},uAnti:{value:new Te},uGlowAmt:{value:0},uAntiAmt:{value:0},uSunPos:{value:new z},uSunColor:{value:new Te},uSunHalo:{value:1},uSunAz:{value:0},uMoonPos:{value:new z},uMoonColor:{value:new Te(1.5,1.7,2.1)},uMoonPhase:{value:.5},uStars:{value:0},uStarThresh:{value:1-.24*Math.min(1.6,t.stars||1)},uPx:{value:.2},uTime:i.uTime,uCover:{value:0},uFlash:i.uFlash,uDeck:{value:.5}},r=new kt({name:"hero-sky",uniforms:s,vertexShader:vx,fragmentShader:xx,depthTest:!1,depthWrite:!1,fog:!1}),a=new ut(o,r);a.name="sky",a.frustumCulled=!1,a.renderOrder=-1e3,a.matrixAutoUpdate=!1,e.add(a);const l=n.extensions.has("EXT_color_buffer_float")||n.extensions.has("EXT_color_buffer_half_float"),c=t.envMap!==!1,u={uZenith:{value:new Te},uHorizon:{value:new Te},uGround:{value:new Te},uSunDir:{value:new z(0,1,0)},uSunGlow:{value:new Te},uWarm:{value:new $e}};let h=null,f=null,d=null,v=null,g=null,m=!1;if(c){h=new hc;const R=new ut(new hs(10,3),new kt({name:"hero-env",uniforms:u,vertexShader:_x,fragmentShader:Mx,side:Mn,depthTest:!1,depthWrite:!1,toneMapped:!1}));R.frustumCulled=!1,h.add(R),f=new Zh(t.envSize||64,{type:l?wo:Hn,generateMipmaps:!1,minFilter:on,magFilter:on,depthBuffer:!1}),d=new Yh(.5,50,f),v=new jl(n)}const p=new Float32Array(12),S=new Float32Array(12);let _=!1,M=1e9;const E={half:ao,centre:20,kx:1,aspect:1,viewAz:0,width:1,height:1},w=new Te,T=new Te,b=new Te,y=new Te,x=new Te,C=new Te,O=new z,N=new z,F=(R,H)=>{const Y=.2126*R.r+.7152*R.g+.0722*R.b;return R.r+=(Y-R.r)*H,R.g+=(Y-R.g)*H,R.b+=(Y-R.b)*H,R};function j(R){const H=R.sunEl;gx(H);const Y=Yu(Is.gain);qo(Rr.zenith,w),qo(Rr.horizon,T),qo(Rr.glow,b),qo(Rr.below,y);const V=At(R.cover),$=xt(.2,.92,V);qo(qu.zenith,x),qo(qu.horizon,C),w.lerp(x,$),y.lerp(x,$*.85),T.lerp(C,$),b.lerp(C,$*.9);const se=At(R.rain),B=(1-.42*se)*(1-.36*R.storm)*Y,I=.1*se+.08*R.storm;w.r*=1-I,w.b*=1+I*.5,T.r*=1-I*.8,T.b*=1+I*.4;const k=1+.55*R.night*R.moonLight*(1-V);w.multiplyScalar(B*k),T.multiplyScalar(B*k),b.multiplyScalar(B),y.multiplyScalar(B*k),R.skyZenith.copy(w),R.skyHorizon.copy(T),s.uZenith.value.copy(w),s.uHorizon.value.copy(T),s.uGlow.value.copy(b),s.uBelow.value.copy(y),s.uGlowAmt.value=Yu(px)*(1-.85*$),s.uAnti.value.copy(mx).multiplyScalar(.75),s.uAntiAmt.value=.5*R.twilight*(1-V),s.uCover.value=V,s.uDeck.value=.38+.3*V,s.uStars.value=(1-xt(-12,-6.5,H))*Math.pow(1-V,1.5)*(1-.35*R.moonLight);const X=Math.pow(1-V,1.7),te=xt(-1.6,.6,H)*X;s.uSunPos.value.z=te;const ie=R.sunTint;s.uSunColor.value.setRGB(ie.r,ie.g,ie.b).multiplyScalar(yt(9,26,xt(0,14,H))),s.uSunHalo.value=xt(-5,1.5,H)*(.25+.75*X)*(1-.5*R.rain)*(1+1.6*R.golden),s.uMoonPhase.value=R.moonPhase}function L(R,H,Y,V,$){H.getWorldDirection(N);const se=Math.atan2(N.x,-N.z)/il,B=Y/Math.max(1,V);E.aspect=B,E.kx=Math.min(1,dx/(B*ao)),E.centre=Math.min(42,Math.max(6,20+(25-$)*.6)),E.viewAz=se,E.width=Y,E.height=V,s.uChart.value.set(ao,E.centre,E.kx,B),s.uViewAz.value=se,s.uPx.value=2*ao/Math.max(1,V);const I=ns(R.sunAz-se);s.uSunAz.value=I,s.uSunPos.value.x=I*E.kx,s.uSunPos.value.y=R.sunEl-E.centre;const k=R.moonDir,X=Math.atan2(k.x,-k.z)/il,te=Math.asin(Math.max(-1,Math.min(1,k.y)))/il;s.uMoonPos.value.x=ns(X-se)*E.kx,s.uMoonPos.value.y=te-E.centre,s.uMoonPos.value.z=xt(-2,2.5,te)*(.18+.82*R.night)*Math.pow(1-At(R.cover),1.4)}function q(R,H,Y){if(!c||m)return!1;M+=H;const V=Math.max(0,R.lightDir.y);x.copy(R.lightColor).multiplyScalar(V*.3).add(C.copy(T).multiplyScalar(.45)),x.r*=.34,x.g*=.36,x.b*=.3;const $=xt(-4,6,R.sunEl)*Math.pow(1-At(R.cover),1.5);C.copy(R.sunTint).multiplyScalar(2.2*$),S[0]=w.r,S[1]=w.g,S[2]=w.b,S[3]=T.r,S[4]=T.g,S[5]=T.b,S[6]=x.r,S[7]=x.g,S[8]=x.b,S[9]=R.sunDir.x*$,S[10]=R.sunDir.y*$,S[11]=R.sunDir.z*$;let se=0;for(let B=0;B<12;B++)se+=Math.abs(S[B]-p[B])*(B>=9?.6:1);if(_&&(Y===2?se<.004:Y===1?se<.012||M<.08:se<.035||M<.3))return!1;try{F(u.uZenith.value.copy(w),.5),F(u.uHorizon.value.copy(T),.35);const B=s.uGlow.value;return u.uWarm.value.set(B.r,B.g,B.b,s.uGlowAmt.value*.8),u.uGround.value.copy(x),u.uSunDir.value.copy(R.sunDir),u.uSunGlow.value.copy(C),d.update(n,h),g=v.fromCubemap(f.texture,g),e.environment=g.texture,p.set(S),_=!0,M=0,!0}catch(B){return m=!0,e.environment=null,console.warn("[hero] ambiente PBR indisponível:",B),!1}}return{mesh:a,chart:E,get hasEnvironment(){return c&&!m&&_},updatePalette:j,updateChart:L,updateEnvironment:q,invalidate(){_=!1,M=1e9},point(R,H,Y,V,$){const se=ns(R-E.viewAz)*E.kx/(E.aspect*ao),B=(H-E.centre)/ao;return O.set(se,B,.5).unproject(V).sub(V.position).normalize(),$.copy(V.position).addScaledVector(O,Y)},dispose(){e.remove(a),o.dispose(),r.dispose(),h&&(h.children[0].geometry.dispose(),h.children[0].material.dispose()),f&&f.dispose(),g&&g.dispose(),v&&v.dispose(),e.environment&&g&&e.environment===g.texture&&(e.environment=null)}}}const co=(n,e)=>typeof n=="number"&&Number.isFinite(n)?n:e;function Sx(n){const{house:e,palette:t,anchors:i}=n,o=n.uniforms,s=new Gt;s.name="terrain";const r=co(e&&e.lot&&e.lot.width,10),a=co(e&&e.lot&&e.lot.depth,20),l=i&&i.terrain||{},c=co(e&&e.lot&&e.lot.street,3.2);let u=-r/2-co(l.left,1),h=r/2+co(l.right,1.4),f=-a/2-co(l.back,.8),d=a/2+co(l.front,c+.45),v=-.035;const g=n.houseBounds;g&&(u=Math.min(u,g.minX-.45),h=Math.max(h,g.maxX+.45),f=Math.min(f,g.minZ-.45),d=Math.max(d,g.maxZ+.45),v=Math.max(-.5,Math.min(v,g.minY-.02)));const m=7.2,p=r*.62,S=r/2+p,_=a/2,M=S+1,E=-a/2-2,w=_+m+2.5,T=4.5,b=90,y=[-b,v,-b,b,v,-b,b,v,b,-b,v,b],x=new Dt;x.setAttribute("position",new Ye(y,3));const C=new Float32Array(12);for(let j=1;j<12;j+=3)C[j]=1;x.setAttribute("normal",new _n(C,3)),x.setAttribute("color",new _n(new Float32Array(12).fill(1),3)),x.setAttribute("uv",new _n(new Float32Array(8),2)),x.setAttribute("aux",new _n(new Float32Array(16),4)),x.setIndex([0,2,1,0,3,2]);const O={uLotRect:{value:new $e(-r/2,-a/2,r/2,a/2)},uBlock:{value:new $e(0,(E+w)/2,M,(w-E)/2)},uStreetW:{value:m},uSideX:{value:S},uFade:{value:T},uBase:{value:new Te(t.base||14273974)},uBaseDark:{value:new Te(t.baseDark||12562582)},uStreet:{value:new Te(t.paver||9145746)},uStreetDark:{value:new Te(t.paverDark||7303543)},uGrass:{value:new Te(e&&e.colors&&e.colors.lawn||5212730)},uCurb:{value:new Te(t.slabEdge||14867922)}},N=Xi(o,{roughness:.95},{key:"terrain-ground-v3",clay:!1,uniforms:O,fragmentPars:`
uniform vec4 uLotRect;
uniform vec4 uBlock;
uniform float uStreetW;
uniform float uSideX;
uniform float uFade;
uniform vec3 uBase;
uniform vec3 uBaseDark;
uniform vec3 uStreet;
uniform vec3 uStreetDark;
uniform vec3 uGrass;
uniform vec3 uCurb;
float hStreet;
float hPuddle;
`,color:`
vec2 p = vHPos.xz;
float n1 = heroFbm(p * 0.33);
float n2 = heroNoise(p * 2.4);
float n3 = heroNoise(p * 9.0);
float lotW = uLotRect.z - uLotRect.x;
float zF = uLotRect.w;
// areia batida sob a casa
vec3 sand = mix(uBaseDark, uBase, clamp(0.2 + 0.85 * n1 + 0.15 * n2, 0.0, 1.0)) * (0.94 + 0.1 * n3);
// gramado dos terrenos vazios: manchas largas, falhas de terra e fiapos
float patchy = heroFbm(p * 0.16 + 7.3);
vec3 g0 = mix(uGrass, vec3(dot(uGrass, vec3(0.3333))), 0.3) * vec3(0.86, 0.8, 0.7);
vec3 grass = g0 * (0.5 + 0.3 * n1 + 0.12 * n2 + 0.1 * n3);
grass = mix(grass, grass * vec3(1.12, 1.08, 0.72), smoothstep(0.5, 0.8, patchy) * 0.55);
grass = mix(grass, uBaseDark * 0.86, smoothstep(0.66, 0.84, heroFbm(p * 0.55 + 2.0)) * 0.5);
float inLot = step(uLotRect.x, p.x) * step(p.x, uLotRect.z) * step(uLotRect.y, p.y) * step(p.y, zF);
vec3 col = mix(grass, sand, inLot);
// divisas dos terrenos: uma fiada baixa de blocos no chão, só até o fundo dos lotes
float ax = abs(p.x);
float div = max(1.0 - smoothstep(0.05, 0.09, abs(ax - uSideX)), 0.0);
div = max(div, (1.0 - smoothstep(0.05, 0.09, abs(p.y - uLotRect.y))) * step(ax, uSideX));
div *= step(uLotRect.y - 0.09, p.y) * step(p.y, zF) * (1.0 - inLot);
col = mix(col, uCurb * (0.66 + 0.12 * n2), div * 0.7);
// rua de bloquete intertravado (some com a distância para não cintilar)
hStreet = smoothstep(-0.03, 0.03, p.y - zF) * (1.0 - smoothstep(-0.03, 0.03, p.y - zF - uStreetW));
vec2 q = p / vec2(0.22, 0.11);
q.x += 0.5 * floor(q.y);
vec2 qf = fract(q);
float id = heroHash(floor(q));
float fw = max(fwidth(q.x), fwidth(q.y));
float fade = 1.0 - smoothstep(0.3, 1.1, fw);
float joint = smoothstep(0.0, 0.1 + fw, min(min(qf.x, 1.0 - qf.x), min(qf.y, 1.0 - qf.y)));
vec3 pav = mix(uStreetDark, uStreet, 0.3 + 0.7 * mix(0.5, id, fade));
pav *= mix(1.0, 0.74 + 0.26 * joint, fade) * (0.93 + 0.12 * n1 + 0.05 * n2);
col = mix(col, pav, hStreet);
// meio-fio dos dois lados (na frente da casa o piso dela encosta direto na rua)
float curbNear = (1.0 - smoothstep(0.1, 0.14, abs(p.y - zF - 0.02))) * (1.0 - inLot) * step(lotW * 0.5, ax);
float curbFar = 1.0 - smoothstep(0.1, 0.14, abs(p.y - zF - uStreetW));
col = mix(col, uCurb * (0.86 + 0.1 * n2), max(curbNear, curbFar));
// molhado: escurece; poças seguem o ruído largo
hPuddle = uWet * smoothstep(0.42, 0.62, heroFbm(p * 0.7 + 4.1)) * hStreet;
col *= 1.0 - (0.22 + 0.16 * hStreet) * uWet;
col = mix(col, uClayColor * (0.74 + 0.3 * dot(col, vec3(0.3333))), uClay * 0.8);
diffuseColor.rgb = col;
// borda: o quarteirão se desfaz no céu
vec2 dq = abs(p - uBlock.xy) - uBlock.zw + 3.0;
float sd = length(max(dq, 0.0)) + min(max(dq.x, dq.y), 0.0) - 3.0;
float edgeN = (heroFbm(p * 0.45) - 0.5) * 2.2;
diffuseColor.a *= 1.0 - smoothstep(0.0, uFade, sd + edgeN);
`,rough:"roughnessFactor = mix(0.95, mix(0.55, 0.12, hPuddle), uWet * 0.85);"});N.transparent=!0,N.depthWrite=!1;const F=new ut(x,N);return F.name="terrain-top",F.receiveShadow=!0,F.renderOrder=-5,F.userData.noBounds=!0,s.add(F),n.lot&&(s.position.copy(n.lot.centre),s.rotation.set(0,n.lot.yaw,0)),{object:s,footprint:{minX:u+.6,maxX:h-.8,minZ:f+1.2,maxZ:d-1.6,topY:v,bottomY:v-.2,cornerInset:0},update(){},dispose(){tx(s)}}}const uf=Math.PI/180,ju=1.2,Zu=[{name:"garden",fn:"buildGarden",load:()=>Jn(()=>Promise.resolve().then(()=>Wx),void 0,import.meta.url)},{name:"horizon",fn:"buildHorizon",load:()=>Jn(()=>Promise.resolve().then(()=>e_),void 0,import.meta.url)},{name:"clouds",fn:"buildClouds",load:()=>Jn(()=>Promise.resolve().then(()=>Ux),void 0,import.meta.url)},{name:"rain",fn:"buildRain",load:()=>Jn(()=>Promise.resolve().then(()=>l_),void 0,import.meta.url)},{name:"glow",fn:"buildGlow",load:()=>Jn(()=>Promise.resolve().then(()=>f_),void 0,import.meta.url)},{name:"inverter",fn:"buildInverter",load:()=>Jn(()=>Promise.resolve().then(()=>m_),void 0,import.meta.url)},{name:"coins",fn:"buildCoins",load:()=>Jn(()=>Promise.resolve().then(()=>A_),void 0,import.meta.url)},{name:"monthwalk",fn:"buildMonthWalk",load:()=>Jn(()=>Promise.resolve().then(()=>L_),void 0,import.meta.url)}],Un={orientationDeg:90,lot:{width:10,depth:20},tall:{width:4.3,height:5.6,depth:6,slabOverhang:.9},low:{width:5.2,height:3.7,depth:12},carport:{width:4.4,height:2.7,depth:5},window:{cols:2,rows:4,width:1.8,height:3.6},panels:{rows:2,cols:3,panel:[1.13,2.28],portrait:!0,tiltDeg:6},camera:{azimuthDeg:-34,elevationDeg:25,fov:22},colors:{},palette:{}};function $u(){return{nowMs:0,live:!0,date:"",minute:720,sun:{az:60,el:50},moon:{phase:.25},daylight:{sunriseMin:300,sunsetMin:1070},status:"no_data",demo:!1,share:0,pacW:0,capacityW:3e3,reaisToday:0,reaisTypical:null,reaisPace:null,month:[],sky:{known:!1,cover:.15,rain:0,storm:!1,fog:0,sunLevel:3},sampleAgeMin:null,intro:0}}const cn=n=>typeof n=="number"&&Number.isFinite(n),Qe=(n,e)=>cn(n)?n:e;function Ku(n,e,t){return e==null?null:n==null?e:n+(e-n)*t}function d1(n,e={}){const t=e.tier==="low"||e.tier==="high"?e.tier:"mid";let i=Kv(t,e.tierCfg),o=t,s=e.motion==="reduced"||e.motion==="frozen"?e.motion:"full",r=e.theme==="dark"?"dark":"light";const a=(cn(e.seed)?e.seed:20261217)>>>0,l=new jv({canvas:n,antialias:!i.hdr&&!!i.antialias,alpha:!1,depth:!0,stencil:!1,powerPreference:"high-performance"});l.outputColorSpace=Cn,l.toneMapping=bh,l.toneMappingExposure=1,l.info.autoReset=!1,l.setClearColor(659488,1);const c=new hc;c.name="hero",c.fog=new uc(13161696,0);const u=new Gt;u.name="content",c.add(u);let h=zu(null);const f=Jv(h),d=nx(),v=yx({renderer:l,scene:c,tierCfg:i,uniforms:f}),g=ox({scene:c,renderer:l,tierCfg:i}),m=fx(l,{tierCfg:i});let p=Bu({house:Un});const S=e.fit||{};let _=Math.max(1,n.clientWidth||n.width||300),M=Math.max(1,n.clientHeight||n.height||300),E=Qe(e.dpr,typeof devicePixelRatio=="number"?devicePixelRatio:1),w=1,T=1;function b(){const ce=Qe(i.maxDpr,2);T=Math.max(.5,Math.min(E,ce)*w),l.setPixelRatio(T),l.setSize(_,M,!1),m.setSize(Math.floor(_*T),Math.floor(M*T)),p.resize(_,M);for(let G=0;G<R.length;G++){const W=R[G];if(!(W.failed||!W.api.resize))try{W.api.resize(_,M,T)}catch(ae){X(W,"resize",ae)}}}let y=$u();const x=$u(),C={share:0,pacW:0,reaisToday:0,reaisTypical:null,reaisPace:null,az:60,el:50,phase:.25,cover:.15,rain:0,fog:0,minute:720};let O=1,N=!1,F=!0;function j(){x.nowMs=y.nowMs,x.live=y.live!==!1,x.date=y.date,x.daylight=y.daylight||x.daylight,x.status=y.status||"no_data",x.demo=!!y.demo,x.capacityW=y.capacityW,x.month=y.month||x.month,x.sampleAgeMin=y.sampleAgeMin,x.intro=y.intro;const ce=y.sky||{};x.sky.known=ce.known!==!1,x.sky.storm=!!ce.storm,x.sky.sunLevel=ce.sunLevel}function L(ce){const G=y.sky||{},W=y.sun||x.sun;x.share=yt(C.share,At(Qe(y.share,0)),ce),x.pacW=yt(C.pacW,Qe(y.pacW,0),ce),x.reaisToday=yt(C.reaisToday,Qe(y.reaisToday,0),ce),x.reaisTypical=Ku(C.reaisTypical,cn(y.reaisTypical)?y.reaisTypical:null,ce),x.reaisPace=Ku(C.reaisPace,cn(y.reaisPace)?y.reaisPace:null,ce),x.sun.az=C.az+ns(Qe(W.az,C.az)-C.az)*ce,x.sun.el=yt(C.el,Qe(W.el,C.el),ce);let we=Qe(y.moon&&y.moon.phase,C.phase)-C.phase;we>.5?we-=1:we<-.5&&(we+=1),x.moon.phase=((C.phase+we*ce)%1+1)%1,x.sky.cover=yt(C.cover,At(Qe(G.cover,0)),ce),x.sky.rain=yt(C.rain,At(Qe(G.rain,0)),ce),x.sky.fog=yt(C.fog,At(Qe(G.fog,0)),ce),x.minute=yt(C.minute,Qe(y.minute,C.minute),ce)}function q(ce,G){if(!ce||typeof ce!="object")return;const W=!!(G&&G.immediate)||s!=="full"||!N||ce.live===!1;y=ce,C.share=x.share,C.pacW=x.pacW,C.reaisToday=x.reaisToday,C.reaisTypical=x.reaisTypical,C.reaisPace=x.reaisPace,C.az=x.sun.az,C.el=x.sun.el,C.phase=x.moon.phase,C.cover=x.sky.cover,C.rain=x.sky.rain,C.fog=x.sky.fog,C.minute=x.minute,j(),W?(O=1,L(1),(!N||G&&G.immediate||s!=="full")&&(F=!0)):(O=0,pe.boost(ju+.4)),N=!0,pe.invalidate()}const R=[];let H=null,Y=Un,V=0,$=!1,se=!1;const B=bx(Un),I={minX:-7,maxX:8,minY:-3,maxY:6,minZ:-11.5,maxZ:14.5},k=new $i(new z(0,1.5,0),17);function X(ce,G,W){ce.failed=!0,console.error(`[hero] módulo "${ce.name}" falhou em ${G}; a cena segue sem ele.`,W)}function te(ce,G){try{const W=G();if(!W||!W.object||!W.object.isObject3D)throw new Error("o builder não devolveu { object }");typeof W.update!="function"&&(W.update=()=>{}),u.add(W.object);const ae={name:ce,api:W,failed:!1};return R.push(ae),ae}catch(W){return console.error(`[hero] módulo "${ce}" falhou ao construir; a cena segue sem ele.`,W),null}}function ie(){for(const ce of R)try{u.remove(ce.api.object),ce.api.dispose&&ce.api.dispose()}catch(G){console.error(`[hero] módulo "${ce.name}" falhou ao descartar.`,G)}R.length=0}const J=new Map;function re(ce,G){return J.has(ce)||J.set(ce,G().catch(W=>(console.error(`[hero] não foi possível carregar "${ce}"; a cena segue sem ele.`,W),null))),J.get(ce)}async function ne(ce){const G=++V,W=!!e.proxy,ae=[re("houseConfig",()=>Jn(()=>Promise.resolve().then(()=>O_),void 0,import.meta.url)),W?Promise.resolve(null):re("house",()=>Jn(()=>Promise.resolve().then(()=>h1),void 0,import.meta.url)),W?Promise.resolve(null):re("panels",()=>Jn(()=>Promise.resolve().then(()=>n1),void 0,import.meta.url))];for(const at of Zu)ae.push(re(at.name,at.load));const we=await Promise.all(ae);if($||G!==V)return;ie();const Ee=we[0];let Fe=null;if(Ee&&typeof Ee.normalizeHouse=="function")try{Fe=Ee.normalizeHouse(ce)}catch(at){console.error("[hero] normalizeHouse lançou; usando a casa padrão.",at)}Y=Fe&&typeof Fe=="object"?Fe:{...Un,...ce||{}},(!Y.lot||!cn(Y.lot.width)||!cn(Y.lot.depth))&&(Y.lot={...Un.lot}),h=zu(Y.palette),f.uClayColor.value.set(h.clay),$l(B,Qe(Y.orientationDeg,90),null);const Oe={};H={tier:t,tierCfg:i,house:Y,rng:ji(Zi(a,"scene")),palette:h,anchors:Oe,uniforms:f,theme:r,motion:s,seed:a,env:d,lot:B,renderer:l,scene:c,camera:p.camera,maxAnisotropy:l.capabilities.getMaxAnisotropy(),houseBounds:null,makeRng:at=>ji(Zi(a,at)),requestRender:()=>pe.invalidate(),requestShadowUpdate:()=>{g.requestShadowUpdate(),pe.invalidate()},skyPoint:(at,en,bn,Ct)=>v.point(at,en,bn,p.camera,Ct)};let Ve=null;se=W;const Z=we[1];if(!W&&Z&&typeof Z.buildHouse=="function"&&(Ve=te("house",()=>Z.buildHouse(H))),!Ve){W||console.warn("[hero] casa indisponível: usando a casa substituta (proxy)."),se=!0;for(const at of Object.keys(Oe))delete Oe[at];(!Y.tall||!Y.low)&&(Y={...Un,...Y,lot:{...Un.lot},camera:Y.camera||Un.camera}),H.house=Y,Ve=te("house",()=>Ex(H))}$l(B,Qe(Y.orientationDeg,90),Oe),ff(Oe,B,Y),Ve&&(H.houseBounds=wx(Ve.api.object,B));const Ae=te("terrain",()=>Sx(H)),fe=we[2];!se&&Ve&&fe&&typeof fe.buildPanels=="function"&&(Ve.api.panels===!0||Oe.panelsBuilt===!0||Ve.api.object.getObjectByName("panels")||te("panels",()=>fe.buildPanels(H))),Zu.forEach((at,en)=>{const bn=we[3+en];bn&&typeof bn[at.fn]=="function"&&te(at.name,()=>bn[at.fn](H))});const xe=Ae&&Ae.api.footprint,Re=H.houseBounds,De=Y.lot.width,He=Y.lot.depth,Je=xe&&xe.cornerInset||0;I.minX=Math.min(-De/2,xe?xe.minX+Je:-De/2),I.maxX=Math.max(De/2,xe?xe.maxX-Je:De/2),I.minZ=Math.min(-He/2,xe?xe.minZ+Je:-He/2),I.maxZ=Math.max(He/2,xe?xe.maxZ-Je:He/2),I.minY=xe?xe.bottomY*.72:-2.5,I.maxY=Math.min(9,Math.max(3,Re?Re.maxY:5.6))+.3,p=Bu({house:Y}),H.camera=p.camera,p.setFrame(B.centre,B.frontDir,B.rightDir),p.setPadding(Qe(S.padX,.04),Qe(S.padY,.05)),p.setBias(S),p.setFitBox(I),p.resize(_,M),U&&p.setPose(le(U),0);const Ut=(I.minX+I.maxX)/2,it=(I.minZ+I.maxZ)/2;B.toWorld(Ut,(I.maxY-.6)/2,it,k.center),k.radius=.5*Math.hypot(I.maxX-I.minX,I.maxZ-I.minZ,I.maxY+.6)+.5,g.fit(k.center,k.radius,B.frontDir,B.rightDir);for(const at of R)if(at.api.setTheme)try{at.api.setTheme(r)}catch(en){X(at,"setTheme",en)}b(),F=!0,v.invalidate()}let me=0,P=0;const de=()=>{me=l.info.render.calls,P=l.info.render.triangles},ue=new Te;function he(ce,G){f.uTime.value=G;let W=!1;O<1&&(O=Math.min(1,O+ce/ju),L(cf(O)),O<1&&(W=!0));const ae=F||s!=="full";ix(d,x,f,G,ce,{immediate:ae,motion:s}),p.update(ce,G,s),p.isMoving()&&(W=!0),v.updatePalette(d),v.updateChart(d,p.camera,_,M,p.current.el),v.updateEnvironment(d,ce,ae?2:x.live===!1?1:0),g.apply(d,x.live===!1||ae);const we=At(d.fog*.6+d.rain*.2);c.fog.density=we>.001?Math.sqrt(-Math.log(1-we))/Math.max(10,p.current.dist):0,c.fog.color.copy(ue.copy(d.skyHorizon).lerp(d.skyZenith,.45));for(let Ee=0;Ee<R.length;Ee++){const Fe=R[Ee];if(!Fe.failed)try{Fe.api.update(x,G,ce)}catch(Oe){X(Fe,"update",Oe)}}return m.setParams({strength:yt(.07,.3,d.lights),threshold:yt(1.5,.95,d.lights),knee:yt(.4,.55,d.lights),vignette:(r==="dark"?.22:.15)+.1*d.night}),l.info.reset(),m.render(c,p.camera,de),F=!1,d.storm>0&&s==="full"&&(W=!0),W}let _e=0;function Ue(){if(T>1.05)w=Math.max(1/Math.max(1,Math.min(E,Qe(i.maxDpr,2))),w*.78),b();else if(m.bloom)m.setBloom(!1);else if(o!=="low")o="low",pe.setFpsCap(30),g.setShadowMapSize(1024),i={...i,maxDpr:1.25},w=1,b();else return;if(_e++,typeof e.onGovernor=="function")try{e.onGovernor({step:_e,tier:o,dpr:T,bloom:m.bloom})}catch{}}const pe=rx({frame:he,canvas:n,tierCfg:i,motion:s,time:Qe(e.time,0),onSlow:Ue,onContextRestored(){m.onContextRestored(),v.invalidate(),g.requestShadowUpdate(),F=!0}});let U=null;const A=new z,K=new z,ye={coins:"coinTray",panels:"panelCentre",month:"sidewalk"};function Me(ce,G){if(!H)return null;const W=H.anchors[ye[ce]||ce];return W?W.isVector3?G.copy(W):W.from&&W.to&&W.from.isVector3?G.copy(W.from).add(W.to).multiplyScalar(.5):W.centre&&W.centre.isVector3?G.copy(W.centre):W.center&&W.center.isVector3?G.copy(W.center):Array.isArray(W)&&W[0]&&W[0].isVector3?G.copy(W[0]):null:null}function le(ce){if(!ce)return null;const G={az:ce.az,el:ce.el,dist:ce.dist,fov:ce.fov,target:null},W=ce.target;return typeof W=="string"?G.target=Me(W,A):Array.isArray(W)&&W.length>=3?G.target=A.set(W[0],W[1],W[2]):W&&cn(W.x)&&cn(W.y)&&cn(W.z)&&(G.target=A.set(W.x,W.y,W.z)),G}let Ce,be;const Le=new Promise((ce,G)=>{Ce=ce,be=G});return b(),ne(e.house).then(()=>{$||(pe.renderNow(),Ce())},ce=>{console.error("[hero] falha ao montar a cena.",ce),be(ce)}),{ready:Le,setState:q,setTheme(ce){r=ce==="dark"?"dark":"light",H&&(H.theme=r);for(const G of R)if(!(G.failed||!G.api.setTheme))try{G.api.setTheme(r)}catch(W){X(G,"setTheme",W)}pe.invalidate()},setHouse(ce){return ne(ce).then(()=>{$||pe.renderNow()})},resize(ce,G,W){cn(ce)&&ce>0&&(_=Math.max(1,Math.round(ce))),cn(G)&&G>0&&(M=Math.max(1,Math.round(G))),cn(W)&&W>0&&(E=W),b(),pe.invalidate()},setActive(ce){pe.setActive(ce)},setCamera(ce,G){U=ce||null;const W=G&&cn(G.tween)?G.tween:0;p.setPose(le(ce),s==="full"?W:0),W>0&&pe.boost(W/1e3+.3),pe.invalidate()},orbitBy(ce){p.orbitBy(ce),pe.boost(2),pe.invalidate()},project(ce,G){const W=G||{x:0,y:0,visible:!1},ae=Me(ce,K);return ae?p.project(ae,W):(W.x=0,W.y=0,W.visible=!1,W)},renderOnce(){pe.renderNow()},stats(){return{calls:me,triangles:P,tier:o,dpr:T,bloom:m.bloom,hdr:m.hdr,frames:pe.frames,proxy:se,modules:R.filter(ce=>!ce.failed).map(ce=>ce.name),failed:R.filter(ce=>ce.failed).map(ce=>ce.name),geometries:l.info.memory.geometries,textures:l.info.memory.textures,programs:l.info.programs?l.info.programs.length:0}},setBloom(ce){m.setBloom(ce),pe.invalidate()},setMotion(ce){s=ce==="reduced"||ce==="frozen"?ce:"full",H&&(H.motion=s),pe.setMotion(s)},setTime(ce){pe.setTime(ce)},get view(){return x},get anchors(){return H?H.anchors:null},get debug(){return{renderer:l,scene:c,env:d,sky:v,lighting:g,post:m,rig:p,loop:pe,modules:R,ctx:H,fitBox:I}},dispose(){$||($=!0,V++,pe.dispose(),ie(),v.dispose(),g.dispose(),m.dispose(),l.dispose())}}}function bx(n){const e={yaw:0,centre:new z,frontDir:new z(0,0,1),rightDir:new z(1,0,0),toWorld(t,i,o,s){return(s||new z).copy(e.centre).addScaledVector(e.rightDir,t).addScaledVector(e.frontDir,o).setY(e.centre.y+i)},toLocal(t,i){const o=i||new z,s=t.x-e.centre.x,r=t.z-e.centre.z;return o.set(s*e.rightDir.x+r*e.rightDir.z,t.y-e.centre.y,s*e.frontDir.x+r*e.frontDir.z)}};return $l(e,Qe(n.orientationDeg,90),null),e}function $l(n,e,t){let i=Math.PI-e*uf;t&&cn(t.lotYaw)&&(i=t.lotYaw),n.yaw=i,n.frontDir.set(Math.sin(i),0,Math.cos(i)),n.rightDir.set(Math.cos(i),0,-Math.sin(i)),t&&t.frontDir&&t.frontDir.isVector3&&t.rightDir&&t.rightDir.isVector3&&(n.frontDir.copy(t.frontDir).setY(0).normalize(),n.rightDir.copy(t.rightDir).setY(0).normalize(),n.yaw=Math.atan2(n.frontDir.x,n.frontDir.z)),n.centre.set(0,0,0),t&&(t.lotCentre&&t.lotCentre.isVector3?n.centre.copy(t.lotCentre):t.lotMin&&t.lotMax&&t.lotMin.isVector3&&t.lotMax.isVector3&&n.centre.copy(t.lotMin).add(t.lotMax).multiplyScalar(.5),n.centre.y=cn(t.groundY)?t.groundY:0)}function wx(n,e){const t={minX:1/0,maxX:-1/0,minY:1/0,maxY:-1/0,minZ:1/0,maxZ:-1/0},i=new z,o=new z;return n.updateWorldMatrix(!0,!0),n.traverse(s=>{if(!s.isMesh||!s.geometry||s.userData.noBounds)return;const r=s.geometry;r.boundingBox||r.computeBoundingBox();const a=r.boundingBox;if(!(!a||!Number.isFinite(a.min.x)||!Number.isFinite(a.max.x))&&!(a.max.distanceTo(a.min)>400))for(let l=0;l<8;l++)i.set(l&1?a.max.x:a.min.x,l&2?a.max.y:a.min.y,l&4?a.max.z:a.min.z).applyMatrix4(s.matrixWorld),e.toLocal(i,o),t.minX=Math.min(t.minX,o.x),t.maxX=Math.max(t.maxX,o.x),t.minY=Math.min(t.minY,o.y),t.maxY=Math.max(t.maxY,o.y),t.minZ=Math.min(t.minZ,o.z),t.maxZ=Math.max(t.maxZ,o.z)}),Number.isFinite(t.minX)?t:null}function hf(n){const e=Qe(n.lot&&n.lot.width,10),t=Qe(n.lot&&n.lot.depth,20),i=n.tall||Un.tall,o=n.low||Un.low,s=n.carport||Un.carport,r=Qe(i.width,4.3),a=Qe(i.height,5.6),l=Qe(i.depth,6),c=Qe(o.width,5.2),u=Qe(o.height,3.7),h=Math.min(t-6,Qe(o.depth,12)),f=t/2-5,d=Math.max(-e/2+.3,e/2-c-r),v=d+r,g=v+c;return{W:e,D:t,tw:r,th:a,td:l,lw:c,lh:u,hd:h,zF:f,x0:d,x1:v,x2:g,overhang:Qe(i.slabOverhang,.9),beam:1.2,pier:.9,recess:.28,carW:Math.min(c-.5,Qe(s.width,4.4)),carH:Math.min(u-.5,Qe(s.height,2.7)),carD:Qe(s.depth,5),zStreet:t/2}}function ff(n,e,t){const i=hf(t),o=(b,y,x)=>e.toWorld(b,y,x,new z),s=(b,y)=>{(n[b]===void 0||n[b]===null)&&(n[b]=y())},r=i.zF-i.recess+.03,a=i.th-i.beam-.02,l=i.x1-i.pier-.62,c=l+.22,u=t.panels||{},h=Math.max(1,Math.round(Qe(u.cols,3))),f=Math.max(1,Math.round(Qe(u.rows,2))),d=Qe(u.panel&&u.panel[0],1.13),v=Qe(u.panel&&u.panel[1],2.28),g=h*d+(h-1)*.03,m=f*v+(f-1)*.03,p=Qe(u.tiltDeg,6)*uf,S=(i.x1+i.x2)/2,_=i.zF-Math.min(i.hd-m/2-.6,6.2),M=i.lh-.22;s("panelCentre",()=>o(S,M,_)),s("roofPlane",()=>{const b=e.rightDir.clone(),y=e.frontDir.clone().multiplyScalar(Math.cos(p)).setY(Math.sin(p)).normalize();return{origin:o(S,M,_),uAxis:b,vAxis:y,normal:new z().crossVectors(y,b).normalize(),size:[g,m]}}),s("panelCorners",()=>{const b=n.roofPlane,y=b.size[0]/2,x=b.size[1]/2;return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([C,O])=>b.origin.clone().addScaledVector(b.uAxis,C*y).addScaledVector(b.vAxis,O*x))}),s("ledLines",()=>[[o(l,a,r),o(l,.04,r)],[o(c,a,r),o(c,.04,r)]]),s("ledFrame",()=>[o(i.x0+.2,.5,r),o(i.x0+.2,a,r),o(i.x1-i.pier,a,r)]);const E={x0:l-.6,x1:l+1.8,z0:i.zF+.15,z1:i.zF+1.85,y:.3},w={x0:l-1.6,x1:l+.8,z0:i.zF+2.1,z1:i.zF+3.8,y:.16};s("stepEdges",()=>[o((l+c)/2,.04,i.zF),o(E.x0,E.y,E.z0),o(E.x0,E.y,E.z1),o(w.x0,w.y,w.z0),o(w.x0,w.y,w.z1),o(w.x1,w.y,w.z1)]),s("stepSlabs",()=>[E,w].map(b=>({min:o(b.x0,0,b.z0),max:o(b.x1,b.y,b.z1),y:b.y}))),s("coinTray",()=>o(-i.W/2+2.3,.06,i.zF+3.75)),s("sidewalk",()=>({from:o(-i.W/2+.4,.03,i.zStreet+.7),to:o(i.W/2-.4,.03,i.zStreet+.7)})),s("inverter",()=>o(i.x1+.42,1.5,i.zF-1.8)),s("door",()=>o(i.x1+.4+.55,1.08,i.zF-i.carD+.06)),s("windows",()=>[{centre:o(i.x0+.55+.9,.95+1.8,r),size:[1.8,3.6]}]),s("carportSpots",()=>{const b=[],y=i.x2-.3-i.carW;for(let x=0;x<2;x++)for(let C=0;C<2;C++)b.push(o(y+i.carW*(.28+.44*x),i.carH-.02,i.zF-1.2-2.4*C));return b}),s("gardenSpots",()=>[o(l-1.1,.08,i.zF+.5),o(l-1.9,.08,i.zF+2),o(l-2.3,.08,i.zF+3.6)]);const T=(b,y)=>{const x=o(b,0,y);return{x:x.x,z:x.z}};return s("palm",()=>({...T(i.x0+1,i.zF+2.3),height:Qe(t.palm&&t.palm.height,3.5)})),s("flowerPatch",()=>({...T(i.x0+1,i.zF+2.3),r:.75})),s("bushes",()=>[{...T(l-.9,i.zF+.9),r:.3},{...T(l-1.2,i.zF+1.8),r:.32},{...T(l-2,i.zF+2.7),r:.34},{...T(l-2.2,i.zF+3.6),r:.36}]),s("shrubs",()=>[{...T(l-.5,i.zF+.25),kind:"yellow"},{...T(l+.1,i.zF+.25),kind:"yellow"},{...T(l+.7,i.zF+.25),kind:"red"}]),s("lawn",()=>[o(-i.W/2,.02,i.zF),o(l-1.2,.02,i.zF),o(l-2,.02,i.zF+1.6),o(l-2.9,.02,i.zF+3.2),o(l-3,.02,i.zStreet),o(-i.W/2,.02,i.zStreet)]),s("bed",()=>[o(l-1.2,.03,i.zF),o(l-.6,.03,i.zF),o(l-.6,.03,i.zF+2),o(l-1.6,.03,i.zF+2.1),o(l-1.6,.03,i.zStreet),o(l-3,.03,i.zStreet),o(l-2.9,.03,i.zF+3.2),o(l-2,.03,i.zF+1.6)]),s("lotMin",()=>{const b=o(-i.W/2,0,-i.D/2),y=o(i.W/2,0,i.D/2);return new z(Math.min(b.x,y.x),0,Math.min(b.z,y.z))}),s("lotMax",()=>{const b=o(-i.W/2,0,-i.D/2),y=o(i.W/2,0,i.D/2);return new z(Math.max(b.x,y.x),0,Math.max(b.z,y.z))}),s("islandRadius",()=>Math.hypot(i.W/2+2.6,i.D/2+4.3)),s("boundsSphere",()=>new $i(o(0,i.th/2,1.5),Math.hypot(i.W/2+2.6,i.D/2+4.3,i.th/2))),n.lotYaw=e.yaw,n.lotCentre=e.centre.clone(),n.frontDir=e.frontDir.clone(),n.rightDir=e.rightDir.clone(),cn(n.groundY)||(n.groundY=e.centre.y),n}function Ex(n){const{house:e,palette:t,lot:i,anchors:o,env:s}=n,r=hf(e);ff(o,i,e),o.panelsBuilt=!0;const a=new Gt;a.name="house-proxy",a.position.copy(i.centre),a.rotation.set(0,i.yaw,0);const l=(k,X,te)=>new Wi({color:k,roughness:X,metalness:0,...te}),c={stucco:l(t.stucco,.9),stone:l(t.stoneClad,.95),glass:l(1911866,.06,{metalness:0,envMapIntensity:1.6,emissive:new Te(1,.72,.42),emissiveIntensity:0}),frame:l(t.frame,.5),door:l(t.door,.6),concrete:l(t.concrete,.85),floor:l(14538958,.35),lawn:l(t.lawn,1),mulch:l(t.mulch,1),pebble:l(t.pebble,.9),paver:l(t.paver,.9),grey:l(11118498,.95),roof:l(9278619,.55,{metalness:.5}),panel:l(t.panelCell,.22,{metalness:.7,envMapIntensity:1.4}),panelFrame:l(t.panelFrame,.4,{metalness:.8}),led:new Wi({color:1709586,roughness:.6,emissive:new Te(ts[0],ts[1],ts[2]),emissiveIntensity:0}),spot:new Wi({color:2236962,roughness:.6,emissive:new Te(1,.7,.4),emissiveIntensity:0})},u=new Yi(1,1,1),h=(k,X,te,ie,J,re,ne,me)=>{const P=new ut(u,k);return P.position.set((X+te)/2,(ie+J)/2,(re+ne)/2),P.scale.set(Math.max(.001,te-X),Math.max(.001,J-ie),Math.max(.001,ne-re)),P.castShadow=!(me&&me.noCast),P.receiveShadow=!0,a.add(P),P},{x0:f,x1:d,x2:v,zF:g,th:m,lh:p,W:S,D:_}=r,M=g-r.hd,E=g-r.recess,w=d-r.pier-.62;h(c.lawn,-S/2,w-1.6,0,.03,g,_/2,{noCast:!0}),h(c.mulch,w-1.6,w-.6,0,.035,g,_/2,{noCast:!0}),h(c.pebble,w-1.35,w-.85,.03,.05,g+.3,_/2-.2,{noCast:!0}),h(c.concrete,w-.6,S/2,0,.03,g,_/2,{noCast:!0});for(let k=1;k<4;k++)h(c.lawn,d+.2,S/2,.025,.04,g+k*1.25-.06,g+k*1.25+.06,{noCast:!0});h(c.grey,-S/2,S/2,0,.02,-_/2,g,{noCast:!0}),h(c.paver,-S/2-1.4,S/2+2.5,-.01,.015,_/2,_/2+4.1,{noCast:!0});for(const k of o.stepSlabs){const X=i.toLocal(k.min,new z),te=i.toLocal(k.max,new z),ie=Math.min(X.x,te.x),J=Math.max(X.x,te.x),re=Math.min(X.z,te.z),ne=Math.max(X.z,te.z);h(c.concrete,ie,J,k.y-.12,k.y,re,ne),h(c.led,ie+.05,ie+.08,k.y-.16,k.y-.12,re+.05,ne-.05,{noCast:!0}),h(c.led,ie+.05,J-.05,k.y-.16,k.y-.12,ne-.08,ne-.05,{noCast:!0})}h(c.stucco,f,d,0,m,g-r.td,E-.25),h(c.stone,f+.02,d-r.pier,0,m-r.beam,E-.25,E),h(c.stone,f+.25,d-r.pier-1.2,0,.9,E,E+.12),h(c.stucco,f-.45,d,m-r.beam,m,E-.25,g+r.overhang),h(c.stucco,d-r.pier,d,0,m-r.beam,E-.25,g+.12),h(c.stucco,f,f+.18,0,m-r.beam,E-.25,g+.05);const T=f+.55,b=e.window||Un.window,y=Qe(b.width,1.8),x=Qe(b.height,3.6);h(c.glass,T,T+y,.95,.95+x,E,E+.03,{noCast:!0});const C=Math.max(1,Math.round(Qe(b.cols,2))),O=Math.max(1,Math.round(Qe(b.rows,4)));for(let k=0;k<=C;k++){const X=T+y*k/C;h(c.frame,X-.035,X+.035,.95,.95+x,E+.02,E+.08,{noCast:!0})}for(let k=0;k<=O;k++){const X=.95+x*k/O;h(c.frame,T,T+y,X-.035,X+.035,E+.02,E+.08,{noCast:!0})}const N=m-r.beam;for(const k of[w,w+.22])h(c.led,k-.018,k+.018,.03,N,E,E+.025,{noCast:!0});h(c.led,f+.2,d-r.pier,N-.05,N-.015,E+.02,E+.055,{noCast:!0}),h(c.led,f+.185,f+.22,.5,N-.02,E+.02,E+.055,{noCast:!0});const F=d,j=v,L=g-r.carD;h(c.stucco,F,F+.3,0,p,L,g),h(c.stucco,j-.3,j,0,p,L,g),h(c.stucco,F,j,r.carH,p,L,g),h(c.stucco,F,j,0,p,M,L),h(c.floor,F+.3,j-.3,.02,.045,L,g,{noCast:!0}),h(c.door,F+.4,F+1.5,.045,2.2,L,L+.06,{noCast:!0});for(let k=0;k<9;k++)h(c.frame,F+1.8,j-.5,.2+k*.2,.3+k*.2,L,L+.05,{noCast:!0});for(const k of o.carportSpots){const X=i.toLocal(k,new z);h(c.spot,X.x-.06,X.x+.06,r.carH-.02,r.carH,X.z-.06,X.z+.06,{noCast:!0})}h(c.stucco,f,d,0,p,M,g-r.td),h(c.roof,f+.2,v-.2,p-.32,p-.28,M+.2,g-.2,{noCast:!0}),h(c.grey,-S/2-.2,-S/2,0,3,-_/2,g-.6),h(c.grey,-S/2-.2,-S/2,0,1.6,g-.6,g+1.2),h(c.stucco,S/2,S/2+.15,0,.9,g-2,_/2-1.5),h(c.grey,-S/2,S/2,0,2.2,-_/2-.15,-_/2);for(let k=0;k<9;k++)h(c.frame,-S/2,f,.15+k*.2,.25+k*.2,g-1.2,g-1.15,{noCast:!0});const q=o.roofPlane,R=e.panels||Un.panels,H=Math.max(1,Math.round(Qe(R.cols,3))),Y=Math.max(1,Math.round(Qe(R.rows,2))),V=q.size[0]/H,$=q.size[1]/Y,se=new Gt;se.name="panels";const B=new gt().makeBasis(q.uAxis,q.normal,q.vAxis);se.quaternion.setFromRotationMatrix(B),se.position.copy(q.origin);for(let k=0;k<H;k++)for(let X=0;X<Y;X++){const te=new ut(u,c.panelFrame);te.scale.set(V-.03,.04,$-.03),te.position.set((k-(H-1)/2)*V,.06,(X-(Y-1)/2)*$),te.castShadow=!0;const ie=new ut(u,c.panel);ie.scale.set(V-.09,.012,$-.09),ie.position.copy(te.position).setY(.085),se.add(te,ie)}const I=new Gt;return I.name="house",I.add(a,se),{object:I,panels:!0,update(){const k=s.lights;c.led.emissiveIntensity=k*$v,c.spot.emissiveIntensity=k*4,c.glass.emissiveIntensity=k*1.1,c.panel.emissiveIntensity=0},setTheme(){},dispose(){u.dispose();for(const k of Object.keys(c))c[k].dispose()}}}const Vr=Math.PI/180,Tx=Math.PI*2,Bn=n=>typeof n=="number"&&Number.isFinite(n),la=`
uniform vec4 uCloudShade; // xy = deslocamento do campo (m), z = intensidade 0..1, w = reserva
float heroCloudShade(vec2 xz) {
  if (uCloudShade.z < 0.002) return 1.0;
  vec2 q = xz + uCloudShade.xy;
  float n = heroNoise(q * 0.085) * 0.68 + heroNoise(q * 0.21 + 7.3) * 0.32;
  return 1.0 - uCloudShade.z * smoothstep(0.47, 0.7, n);
}
`;function xc(n){const e=n.uniforms;return e.uCloudShade||(e.uCloudShade={value:new $e(0,0,0,0)}),e.uCloudShade}function Ax(n){const e=n.lot,t=n.house&&n.house.camera,i=(t&&Bn(t.azimuthDeg)?t.azimuthDeg:-33)*Vr,o={wx:1,wz:0,fx:0,fz:1};return e&&e.rightDir&&e.frontDir&&(o.wx=e.rightDir.x*Math.cos(i)-e.frontDir.x*Math.sin(i),o.wz=e.rightDir.z*Math.cos(i)-e.frontDir.z*Math.sin(i),o.fx=e.frontDir.x*Math.cos(i)+e.rightDir.x*Math.sin(i),o.fz=e.frontDir.z*Math.cos(i)+e.rightDir.z*Math.sin(i)),o.wx>0&&(o.wx=-o.wx,o.wz=-o.wz),o}const Kr=16,Cx=`
attribute vec4 aBlob;   // xyz = deslocamento dentro da nuvem em graus da carta (x direita, y cima, z para a câmera), w = raio
attribute vec3 aMisc;   // x = índice da nuvem, y = acaso, z = piso da nuvem (graus, relativo ao centro)
uniform float uTime;
uniform vec4 uCloud[${Kr}];   // xyz = centro no mundo, w = presença 0..1
uniform vec3 uRight;
uniform vec3 uUp;
uniform vec3 uBack;
uniform float uDeg;     // metros por grau da carta, na distância das nuvens
uniform float uPuff;
varying vec3 vNrm;
varying float vShade;
varying float vIdx;
varying vec3 vLocal;
void main() {
  int idx = int(aMisc.x + 0.5);
  vec4 c = uCloud[idx];
  float vis = c.w;
  float breathe = 1.0 + 0.04 * sin(uTime * 0.40143 + aMisc.y * 40.0);
  float r = aBlob.w * breathe * mix(0.3, 1.0, vis);
  vec3 local = aBlob.xyz * mix(0.45, 1.0, vis) + position * r;
  vec3 n = position;
  // base achatada: nada desce abaixo do "piso" da nuvem
  if (local.y < aMisc.z) {
    local.y = aMisc.z;
    n = normalize(vec3(n.x * 0.3, -1.0, n.z * 0.3));
  }
  vec3 world = c.xyz + (uRight * local.x + uUp * local.y + uBack * local.z) * (uDeg * uPuff);
  if (vis < 0.004) world = c.xyz + uUp * -9000.0;
  vNrm = n;
  vLocal = local;
  vIdx = aMisc.x;
  vShade = clamp((local.y - aMisc.z) / 5.0, 0.0, 1.0);
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}
`,Rx=`
uniform vec3 uLight[${Kr}];  // direção da luz no referencial da nuvem (x direita, y cima, z para a câmera)
uniform vec3 uLit;
uniform vec3 uShadeCol;
uniform vec3 uRim;
uniform float uFlash;
varying vec3 vNrm;
varying float vShade;
varying float vIdx;
varying vec3 vLocal;
${ps}
void main() {
  // relevo de "couve-flor": a normal ganha um ruído suave para a bolha não parecer uma esfera lisa
  vec3 n = normalize(vNrm + 0.34 * vec3(heroNoise(vLocal.xy * 1.35 + vIdx * 3.3) - 0.5, heroNoise(vLocal.yx * 1.35 + 9.1) - 0.5, 0.0));
  vec3 L = uLight[int(vIdx + 0.5)];
  float ndv = clamp(n.z, 0.0, 1.0);
  // borda fofa: com MSAA, o alfa vira cobertura e a silhueta se desfaz em flocos
  float fluff = heroNoise(vLocal.xy * 1.9 + vIdx * 7.1) - 0.5;
  float alpha = smoothstep(0.02, 0.34, ndv + fluff * 0.22);
  if (alpha < 0.06) discard;
  float ndl = dot(n, L) * 0.5 + 0.5;
  // luz envolvente + topo mais claro do que a base
  float k = smoothstep(0.18, 0.98, ndl * 0.74 + vShade * 0.34 + n.y * 0.1 + fluff * 0.1);
  vec3 col = mix(uShadeCol, uLit, k);
  // base achatada: a barriga da nuvem fica na própria sombra
  col *= mix(0.82, 1.0, smoothstep(0.0, 0.35, vShade));
  // contraluz: quando a luz vem de trás, a borda acende
  float fres = pow(1.0 - ndv, 2.0);
  float back = clamp(-L.z, 0.0, 1.0);
  col += uLit * (0.55 * back * fres);
  // a silhueta puxa para a cor do céu
  col = mix(col, uRim, fres * 0.3);
  col += vec3(0.6, 0.68, 0.9) * uFlash * (0.25 + 0.5 * k);
  gl_FragColor = vec4(col, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Px=`
varying vec3 vWorld;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,Lx=`
varying vec3 vWorld;
${ps}
${la}
void main() {
  float s = heroCloudShade(vWorld.xz);
  gl_FragColor = vec4(vec3(s), 1.0);
}
`;function Dx(n){const{anchors:e,uniforms:t}=n,i=n.tierCfg||{},o=Bn(i.detail)?i.detail:1,s=new Gt;s.name="clouds";const r=n.makeRng?n.makeRng("clouds"):ji(Zi(n.seed||1,"clouds")),a=Bn(i.clouds)?i.clouds:7,l=Math.max(3,Math.min(Kr,Math.round(a*1.6))),c=Math.max(8,Bn(e.islandRadius)?e.islandRadius:15),u=Ax(n),h=new z;n.lot&&n.lot.centre&&h.copy(n.lot.centre);const f=Math.atan2(-u.fx,u.fz)/Vr,d=150,v=-u.fz,g=u.fx,m=u.wx*v+u.wz*g>=0?1:-1,p=o===0?6:o===1?9:12,S=l*p,_=new hs(1,o===0?1:2),M=new sa;M.setAttribute("position",_.attributes.position);const E=new Float32Array(S*4),w=new Float32Array(S*3),T=[];for(let B=0;B<l;B++){const I=B%4===2,k=I?-8-10*r():3+27*Math.pow((B*.618034+r()*.3)%1,1.3),X=I?.95+.35*r():(1.12-.42*((k-3)/27))*(.8+.36*r());T.push({phase:(B*.618034+r()*.2)%1,turns:7+Math.floor(r()*6),el:k,low:I});const te=(5.5+3.5*r())*X,ie=-1.35*X,J=Math.ceil(p*.56);for(let re=0;re<p;re++){const ne=B*p+re;let me,P,de,ue;if(re<J){const he=J>1?re/(J-1):.5,_e=Math.sin(Math.PI*(.1+.8*he));me=(he-.5)*2*te+(r()-.5)*1.2*X,ue=(1.9+2.2*_e+.6*r())*X,P=ie+ue*.62,de=(r()-.5)*2*X}else{const he=r();me=(he-.5)*te*1.25+te*.12,ue=(1.5+1.5*r())*X,P=ie+(2.6+2.6*r()*(1-Math.abs(he-.5)))*X,de=(r()-.3)*1.6*X}E.set([me,P,de,ue],ne*4),w.set([B,r(),ie],ne*3)}}M.setAttribute("aBlob",new hn(E,4)),M.setAttribute("aMisc",new hn(w,3)),M.instanceCount=S;const b=[],y=[];for(let B=0;B<Kr;B++)b.push(new $e(0,-9e3,0,0)),y.push(new z(0,1,0));const x={uTime:t.uTime,uCloud:{value:b},uLight:{value:y},uRight:{value:new z(1,0,0)},uUp:{value:new z(0,1,0)},uBack:{value:new z(0,0,1)},uDeg:{value:1},uPuff:{value:1},uLit:{value:new Te(1,1,1)},uShadeCol:{value:new Te(.6,.66,.78)},uRim:{value:new Te(.7,.8,.95)},uFlash:t.uFlash},C=new kt({name:"hero-clouds",uniforms:x,vertexShader:Cx,fragmentShader:Rx,alphaToCoverage:!0,fog:!1}),O=new ut(M,C);O.name="clouds-blobs",O.frustumCulled=!1,O.castShadow=!1,O.receiveShadow=!1,O.visible=!1,O.renderOrder=-980,s.add(O);const N=xc(n);let F=null,j=null,L=null;if(o>=1&&n.lot&&n.house&&n.house.lot){const B=Bn(n.house.lot.width)?n.house.lot.width:10,I=Bn(n.house.lot.depth)?n.house.lot.depth:20,k=e.terrain||{},X=e.street&&Bn(e.street.depth)?e.street.depth:Bn(k.front)?k.front:0,te=e.street&&Bn(e.street.y)?e.street.y:-.08;if(X>.6){const ie=-B/2-(Bn(k.left)?k.left:1)+.12,J=B/2+(Bn(k.right)?k.right:1.4)-.12,re=I/2+.02,ne=I/2+X-.12,me=Math.min(.75,X*.3),P=[[ie,re],[J,re],[J,ne-me],[J-me,ne],[ie+me,ne],[ie,ne-me]],de=[],ue=te+.006,he=new z;for(let _e=1;_e<P.length-1;_e++)for(const Ue of[P[0],P[_e+1],P[_e]])n.lot.toWorld(Ue[0],ue,Ue[1],he),de.push(he.x,he.y,he.z);j=new Dt,j.setAttribute("position",new Ye(de,3)),L=new kt({name:"hero-cloud-shade",uniforms:{uCloudShade:N},vertexShader:Px,fragmentShader:Lx,transparent:!0,depthWrite:!1,blending:tc,blendEquation:Mi,blendSrc:yh,blendDst:Wr,blendSrcAlpha:Wr,blendDstAlpha:nc,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,side:Yt,fog:!1}),F=new ut(j,L),F.name="clouds-street-shade",F.renderOrder=-5,F.visible=!1,s.add(F)}}let q=-1,R=0;const H=new Te,Y=new Te,V=new z,$=260,se=Tx/3600;return{object:s,update(B,I,k){const X=n.env,te=B&&B.sky?B.sky:null,ie=!te||te.known!==!1,J=X?X.cover:ie&&te?At(te.cover||0):.15,re=X?X.rain:ie&&te?At(te.rain||0):0,ne=X?X.storm:ie&&te&&te.storm?1:0;let me=J<.08?0:l*(.3+.7*xt(.08,.7,J));(re>.05||ne>0)&&(me=Math.max(me,l*(.75+.25*Math.max(re,ne))));const P=q<0||!(k>0)||n.motion!=="full";q=P?me:ei(q,me,1.4,k);const de=At(.3*xt(.45,1,J)+.6*re+.5*ne);R=P?de:ei(R,de,1.2,k);const ue=n.camera,he=q>.01&&!!ue&&!!n.skyPoint;if(O.visible=he,he){x.uRight.value.setFromMatrixColumn(ue.matrixWorld,0),x.uUp.value.setFromMatrixColumn(ue.matrixWorld,1),x.uBack.value.setFromMatrixColumn(ue.matrixWorld,2);const pe=V.copy(ue.position).sub(h).length()+c*3.2;x.uDeg.value=2*pe*Math.tan(ue.fov*Vr/2)/96,x.uPuff.value=1+.28*xt(.3,.95,J)+.1*ne;const U=X?X.lightDir:t.uLightDir.value,A=Math.atan2(U.x,-U.z),K=Math.asin(Math.max(-1,Math.min(1,U.y))),ye=Math.cos(K),Me=Math.sin(K);for(let le=0;le<l;le++){const Ce=T[le],be=((Ce.phase+m*I*Ce.turns/3600)%1+1)%1,Le=f+(be-.5)*d,ce=b[le];n.skyPoint(Le,Ce.el,pe,V);const G=xt(0,.07,be)*(1-xt(.93,1,be)),W=Math.min(1,Math.max(0,q-le));ce.set(V.x,V.y,V.z,W*W*(3-2*W)*G);const ae=A-Le*Vr;y[le].set(Math.sin(ae)*ye,Me+(Ce.low?.35:0),-Math.cos(ae)*ye+(Ce.low?.5:.15)).normalize()}}if(X){Y.copy(X.skyZenith).lerp(X.skyHorizon,.5);const Ue=.2126*Y.r+.7152*Y.g+.0722*Y.b;Y.r+=(Ue-Y.r)*.5,Y.g+=(Ue-Y.g)*.5,Y.b+=(Ue-Y.b)*.5;const pe=1-.5*R,U=X.lightColor,A=.05*X.night,K=Bn(X.sunEl)?X.sunEl:45,ye=(1-xt(4,30,K))*xt(-5,.5,K)*(1-R)*(X.lightIsMoon?0:1),Me=.42+.45*ye,le=.55-.2*ye;H.setRGB((U.r*Me+Y.r*le+X.skyHorizon.r*.3*J)*pe+A*.6,(U.g*Me+Y.g*le+X.skyHorizon.g*.3*J)*pe+A*.75,(U.b*Me+Y.b*le+X.skyHorizon.b*.3*J)*pe+A),x.uLit.value.copy(H);const Ce=.7-.25*R;x.uShadeCol.value.setRGB((Y.r*.7+H.r*.3)*Ce,(Y.g*.7+H.g*.3)*Ce,(Y.b*.74+H.b*.3)*Ce),x.uRim.value.copy(X.skyHorizon).lerp(X.skyZenith,.35).lerp(H,.4)}let _e=0;o>=1&&X&&(_e=.2*(xt(.1,.3,J)*(1-xt(.7,.95,J)))*X.day*At(X.shadowStrength)*(X.lightIsMoon?0:1)*(1-re)),N.value.set(Math.cos(I*se)*$*u.wx-Math.sin(I*se)*$*u.fx,Math.cos(I*se)*$*u.wz-Math.sin(I*se)*$*u.fz,_e,0),F&&(F.visible=_e>.004)},dispose(){M.dispose(),_.dispose(),C.dispose(),j&&j.dispose(),L&&L.dispose(),t.uCloudShade===N&&N.value.set(0,0,0,0)}}}const Ux=Object.freeze(Object.defineProperty({__proto__:null,CLOUD_SHADE_GLSL:la,buildClouds:Dx,cloudShadeUniform:xc},Symbol.toStringTag,{value:"Module"})),_o=Math.PI/180,Tt=Math.PI*2,Xs=n=>Math.max(1,Math.round(n*3600/Tt))*Tt/3600,qs=n=>{const e=String(Number(n.toFixed(6)));return e.includes(".")||e.includes("e")?e:e+".0"},qt=n=>typeof n=="number"&&Number.isFinite(n),Pt=(n,e,t)=>n+(e-n)*t,Gn=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)},Pr=new Te;function Ze(n){return Pr.set(n),[Pr.r,Pr.g,Pr.b]}const An=(n,e,t)=>[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t,n[2]+(e[2]-n[2])*t],Zt=(n,e)=>[n[0]*e,n[1]*e,n[2]*e];function Ix(n){const e=n.lot,t=n.house&&n.house.camera,i=(t&&qt(t.azimuthDeg)?t.azimuthDeg:-33)*_o;let o=1,s=0;e&&e.rightDir&&e.frontDir&&(o=e.rightDir.x*Math.cos(i)-e.frontDir.x*Math.sin(i),s=e.rightDir.z*Math.cos(i)-e.frontDir.z*Math.sin(i)),o>0&&(o=-o,s=-s);const r=Math.hypot(o,s)||1;return[o/r,s/r]}class Ju{constructor(){this.p=[],this.n=[],this.c=[],this.a=[]}get triangles(){return this.p.length/9}_v(e,t,i,o){this.p.push(e[0],e[1],e[2]),this.n.push(t[0],t[1],t[2]),this.c.push(i[0],i[1],i[2]),this.a.push(o[0],o[1],o[2],o[3])}tri(e,t,i,o,s,r,a,l,c,u,h,f){const d=t[0]-e[0],v=t[1]-e[1],g=t[2]-e[2],m=i[0]-e[0],p=i[1]-e[1],S=i[2]-e[2],_=v*S-g*p,M=g*m-d*S,E=d*p-v*m,w=_*(o[0]+s[0]+r[0])+M*(o[1]+s[1]+r[1])+E*(o[2]+s[2]+r[2]);this._v(e,o,a,u),w>=0?(this._v(t,s,l,h),this._v(i,r,c,f)):(this._v(i,r,c,f),this._v(t,s,l,h))}geometry(){const e=new Dt;return e.setAttribute("position",new Ye(this.p,3)),e.setAttribute("normal",new Ye(this.n,3)),e.setAttribute("color",new Ye(this.c,3)),e.setAttribute("aux",new Ye(this.a,4)),e.computeBoundingBox(),e.computeBoundingSphere(),e.boundingSphere&&(e.boundingSphere.radius+=.8),e}}const fn=n=>{const e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]},Ti=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]];function zs(n,e,t,i,o,s){let r=-t[2],a=t[0],l=Math.hypot(r,a);l<.001&&(r=1,a=0,l=1);let c=[r/l,0,a/l];if(s.roll){const V=Ti(t,c),$=Math.cos(s.roll),se=Math.sin(s.roll);c=fn([c[0]*$+V[0]*se,c[1]*$+V[1]*se,c[2]*$+V[2]*se])}const u=s.arch||0,h=V=>[e[0]+t[0]*i*V,e[1]+t[1]*i*V-u*i*V*V,e[2]+t[2]*i*V],f=h(.52),d=h(1),v=fn([t[0],t[1]-u*1.04,t[2]]);let g=fn(Ti(c,v));g[1]<0&&(g=[-g[0],-g[1],-g[2]]);const m=(s.cup||0)*o,p=o*(s.baseW===void 0?.3:s.baseW)*.5,S=o*.5,_=[e[0]-c[0]*p,e[1]-c[1]*p,e[2]-c[2]*p],M=[e[0]+c[0]*p,e[1]+c[1]*p,e[2]+c[2]*p],E=[f[0]-c[0]*S+g[0]*m,f[1]-c[1]*S+g[1]*m,f[2]-c[2]*S+g[2]*m],w=[f[0]+c[0]*S+g[0]*m,f[1]+c[1]*S+g[1]*m,f[2]+c[2]*S+g[2]*m],T=(s.cup||0)*1.6,b=fn([g[0]+c[0]*T,g[1]+c[1]*T,g[2]+c[2]*T]),y=fn([g[0]-c[0]*T,g[1]-c[1]*T,g[2]-c[2]*T]),x=s.colA,C=s.colB,O=An(x,C,.55),N=s.phase||0,F=s.rnd||0,j=s.sway0||0,L=s.sway1===void 0?j:s.sway1,q=s.flutter||0,R=[j,N,0,F],H=[Pt(j,L,.4),N,q*.4,F],Y=[L,N,q,F];n.tri(_,M,w,g,g,y,x,x,O,R,R,H),n.tri(_,w,E,g,y,b,x,O,O,R,H,H),n.tri(E,w,d,b,y,g,O,O,C,H,H,Y)}function Fs(n,e,t,i,o,s){const r=[],a=e.length;for(let l=0;l<a;l++){const c=e[Math.max(0,l-1)],u=e[Math.min(a-1,l+1)],h=fn([u[0]-c[0],u[1]-c[1],u[2]-c[2]]),f=Math.abs(h[1])>.94?[1,0,0]:[0,1,0],d=fn(Ti(f,h)),v=Ti(h,d),g=[];for(let m=0;m<i;m++){const p=m/i*Tt,S=d[0]*Math.cos(p)+v[0]*Math.sin(p),_=d[1]*Math.cos(p)+v[1]*Math.sin(p),M=d[2]*Math.cos(p)+v[2]*Math.sin(p);g.push({p:[e[l][0]+S*t[l],e[l][1]+_*t[l],e[l][2]+M*t[l]],n:[S,_,M]})}r.push(g)}for(let l=0;l<a-1;l++){const c=s(l),u=s(l+1);for(let h=0;h<i;h++){const f=(h+1)%i,d=r[l][h],v=r[l][f],g=r[l+1][h],m=r[l+1][f],p=o(l,h),S=o(l+1,h);n.tri(d.p,v.p,m.p,d.n,v.n,m.n,p,p,S,c,c,u),n.tri(d.p,m.p,g.p,d.n,m.n,g.n,p,S,S,c,u,u)}}}function Qu(n,e,t,i,o,s,r,a){const l=Math.cos(t),c=Math.sin(t),u=r.segs,h=[],f=[];let d=e[0],v=e[1],g=e[2];for(let M=0;M<=u;M++){const E=i+o*Math.pow(M/u,1.5);h.push([d,v,g]),f.push([l*Math.sin(E),Math.cos(E),c*Math.sin(E)]);const w=i+o*Math.pow((M+.5)/u,1.5),T=s/u;d+=l*Math.sin(w)*T,v+=Math.cos(w)*T,g+=c*Math.sin(w)*T}const m=M=>r.sway0+(r.sway1-r.sway0)*Math.pow(M,1.5),p=h.map((M,E)=>r.rachisR*(1-.72*(E/u)));Fs(n,h,p,r.tubeSeg||4,M=>An(r.rachisCol,r.colB,.25+.4*(M/u)),M=>[m(M/u),r.phase,0,0]);const S=[-c,0,l],_=r.start===void 0?.14:r.start;for(let M=0;M<r.pairs;M++){const E=_+(.985-_)*((M+.5)/r.pairs),w=E*u,T=Math.min(u-1,Math.floor(w)),b=w-T,y=[Pt(h[T][0],h[T+1][0],b),Pt(h[T][1],h[T+1][1],b),Pt(h[T][2],h[T+1][2],b)],x=fn([Pt(f[T][0],f[T+1][0],b),Pt(f[T][1],f[T+1][1],b),Pt(f[T][2],f[T+1][2],b)]),C=Ti(S,x),O=Pt(.55,1,Gn(.08,.4,E))*Pt(1,.34,Gn(.62,1,E)),N=Pt(30,58,E)*_o;for(let F=-1;F<=1;F+=2){const j=r.lift+(r.plume?(M+(F>0?1:0))%2?r.plume:-r.plume*.35:0)+(a()-.5)*.16,L=fn([S[0]*F*Math.cos(N)+x[0]*Math.sin(N)+C[0]*j,S[1]*F*Math.cos(N)+x[1]*Math.sin(N)+C[1]*j,S[2]*F*Math.cos(N)+x[2]*Math.sin(N)+C[2]*j]),q=r.leafLen*O*(.86+.28*a()),R=.86+.3*a(),H=m(E);if(zs(n,y,L,q,r.leafWidth*(.72+.28*O),{arch:r.leafArch*(.75+.5*a()),cup:.22,baseW:.45,colA:Zt(r.colA,R),colB:Zt(r.colB,R),sway0:H,sway1:H+r.flutter*.6,phase:r.phase,flutter:r.flutter,rnd:a()}),r.bushy){const Y=r.bushy*(.7+.6*a()),V=fn([S[0]*F*Math.cos(N)*.7+x[0]*Math.sin(N)+C[0]*Y,S[1]*F*Math.cos(N)*.7+x[1]*Math.sin(N)+C[1]*Y,S[2]*F*Math.cos(N)*.7+x[2]*Math.sin(N)+C[2]*Y]),$=R*(.94+.16*a());zs(n,y,V,q*(.62+.25*a()),r.leafWidth*(.66+.24*O),{arch:r.leafArch*(.9+.5*a()),cup:.22,baseW:.45,colA:Zt(r.colA,$),colB:Zt(r.colB,$*1.06),sway0:H,sway1:H+r.flutter*.7,phase:r.phase,flutter:r.flutter,rnd:a()})}}}return zs(n,h[u],f[u],r.leafLen*.42,r.leafWidth*.8,{arch:r.leafArch*.5,cup:.2,baseW:.5,colA:r.colA,colB:r.colB,sway0:r.sway1,sway1:r.sway1+r.flutter,phase:r.phase,flutter:r.flutter,rnd:a()}),h}function Lr(n,e,t,i,o,s){const a=s()*Tt;for(let l=0;l<o.count;l++){const c=(l+.5)/o.count,u=a+l*2.399963+(s()-.5)*.5,h=Pt(o.spreadOuter,o.spreadInner,c)*_o*(.85+.3*s()),f=[Math.cos(u)*Math.sin(h),Math.cos(h),Math.sin(u)*Math.sin(h)],d=o.stem*(.15+.85*c)*(.8+.4*s()),v=o.stemR*s(),g=[e+Math.cos(u)*v,t+d,i+Math.sin(u)*v],m=Pt(o.len[0],o.len[1],s())*(o.innerScale?Pt(1,o.innerScale,c):1),p=o.pick(c,s),S=.82+.36*s(),_=Pt(o.ao===void 0?.62:o.ao,1,Gn(0,.6,c+(s()-.5)*.3));zs(n,g,f,m,o.width*(.85+.3*s()),{arch:o.arch*(.7+.6*s()),cup:o.cup,roll:(s()-.5)*.5,baseW:o.baseW,colA:Zt(p[0],S*_*.82),colB:Zt(p[1],S*Pt(_,1,.5)),sway0:0,sway1:o.sway*m,phase:o.phase+s()*.8,flutter:o.flutter*m,rnd:s()})}}function Fx(n,e,t,i,o,s,r,a){const l=Math.abs(t[1])>.9?[1,0,0]:[0,1,0],c=fn(Ti(l,t)),u=Ti(t,c),h=a()*Tt,f=(g,m,p)=>[e[0]+(c[0]*Math.cos(g)+u[0]*Math.sin(g))*m+t[0]*p,e[1]+(c[1]*Math.cos(g)+u[1]*Math.sin(g))*m+t[1]*p,e[2]+(c[2]*Math.cos(g)+u[2]*Math.sin(g))*m+t[2]*p],d=Zt(o,.86);for(let g=0;g<5;g++){const m=h+g/5*Tt,p=f(m-.42,i*.62,i*.1),S=f(m+.42,i*.62,i*.1),_=f(m,i,i*.2);n.tri(e,p,_,t,t,t,d,o,o,r,r,r),n.tri(e,_,S,t,t,t,d,o,o,r,r,r)}const v=[e[0]+t[0]*i*.12,e[1]+t[1]*i*.12,e[2]+t[2]*i*.12];for(let g=0;g<3;g++){const m=f(h+g/3*Tt,i*.24,i*.1),p=f(h+(g+1)/3*Tt,i*.24,i*.1);n.tri(v,m,p,t,t,t,s,s,s,r,r,r)}}function Nx(n,e,t,i,o,s,r,a){const l=a()*10,c=a()*10,u=a()*10,h=(M,E,w)=>1+.055*Math.sin(M*4.1+l)*Math.sin(E*3.3+c)+.04*Math.sin(w*4.7+u)*Math.sin(M*2.9+c)+.025*Math.sin(E*7.3+u+M*5.1),f=.9,d=(M,E,w)=>{const T=Math.sin(M*127.1+E*311.7+w*74.7+l)*43758.5453;return T-Math.floor(T)},v=(M,E)=>{const w=Gn(-.75,.85,M),T=An(r.dark,r.light,w*(.55+.45*E));return Zt(T,Pt(.5,1,Gn(-1,.1,M))*(.84+.3*E))},g=e.attributes.position,m=[],p=[],S=[],_=[0,0,0,0];for(let M=0;M<g.count;M++){const E=g.getX(M),w=g.getY(M),T=g.getZ(M),b=h(E,w,T)*s;m.push([t+E*b,i+w*b*f,o+T*b]),p.push(fn([E,w/f,T])),S.push(v(w,d(Math.round(E*500),Math.round(w*500),Math.round(T*500))))}for(let M=0;M<g.count;M+=3)n.tri(m[M],m[M+1],m[M+2],p[M],p[M+1],p[M+2],S[M],S[M+1],S[M+2],_,_,_);for(let M=0;M<r.leaves;M++){const E=1-(M+a())/r.leaves*1.62,w=Math.sqrt(Math.max(0,1-E*E)),T=a()*Tt,b=Math.cos(T)*w,y=Math.sin(T)*w,x=h(b,E,y)*s*(.97+.05*a()),C=[t+b*x,i+E*x*f,o+y*x],O=a()*Tt,N=Math.abs(E)>.9?[1,0,0]:[0,1,0],F=fn(Ti(N,[b,E,y])),j=Ti([b,E,y],F),L=.7+.7*a(),q=fn([b+(F[0]*Math.cos(O)+j[0]*Math.sin(O))*L,E+(F[1]*Math.cos(O)+j[1]*Math.sin(O))*L+.25,y+(F[2]*Math.cos(O)+j[2]*Math.sin(O))*L]),R=a(),H=v(E,R),Y=r.leafLen*(.75+.5*a());zs(n,C,q,Y,Y*.62,{arch:.08,cup:.2,baseW:.35,colA:Zt(H,.9),colB:Zt(An(H,r.tip,.45*Gn(-.2,.9,E)),1.12),sway0:0,sway1:.004,phase:r.phase,flutter:.003,rnd:a()})}}const zx=qs(Xs(1.15)),Ox=qs(Xs(2.05)),Bx=qs(Xs(5.3)),kx=qs(Xs(1.7)),Gx=qs(Xs(2.9)),eh=`
uniform float uTime;
uniform vec4 uWind; // xy = direção (x, z) no mundo, z = força, w = reserva
`,th=`
{
  float hPh = aux.y;
  float hS = sin(uTime * ${zx} + hPh) * 0.6 + sin(uTime * ${Ox} + hPh * 1.9 + 1.3) * 0.4;
  float hAmp = aux.x * uWind.z;
  transformed.xz += uWind.xy * (hAmp * (0.45 + 0.8 * hS));
  transformed.y -= hAmp * (0.1 + 0.12 * hS);
  transformed.y += aux.z * uWind.z * sin(uTime * ${Bx} + aux.w * 6.2832 + hPh * 3.0);
}
`,df=`
uniform vec3 uLedColor;
uniform float uLedNight;
uniform vec4 uGlowPts[8]; // xyz = ponto de luz quente (mundo), w = potência
vec3 hGardenGlow(vec3 p) {
  float g = 0.0;
  for (int i = 0; i < 8; i++) {
    vec3 d = uGlowPts[i].xyz - p;
    float r2 = dot(d, d);
    g += uGlowPts[i].w / (0.035 + r2) * (1.0 - smoothstep(0.4, 4.0, r2));
  }
  return uLedColor * (min(g, 2.4) * uLedNight);
}
`,Hx=`
uniform vec3 uLightDir;
${df}
${la}
`,nh=`
{
  vec3 hL = normalize((viewMatrix * vec4(uLightDir, 0.0)).xyz);
  float hNdl = dot(normal, hL);
  if (hNdl < 0.0) normal = normalize(normal - 1.62 * hNdl * hL);
  vec3 hUp = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
  normal = normalize(mix(normal, hUp, 0.34));
}
`;function Vx(n){const{anchors:e,uniforms:t}=n,i=n.tierCfg&&qt(n.tierCfg.detail)?n.tierCfg.detail:n.tier==="low"?0:n.tier==="high"?2:1,o=new Gt;o.name="garden";const s=L=>n.makeRng?n.makeRng("garden-"+L):ji(Zi(n.seed||1,"garden-"+L)),r=qt(e.groundY)?e.groundY:0,a=n.house&&n.house.colors||{},l=typeof a.lawn=="string"?a.lawn:"#3f8f2f",c=Ix(n),u=new z,h=new z,f=n.lot,d=[];for(let L=0;L<8;L++)d.push(new $e(0,-1e3,0,0));{let L=0;const q=(V,$,se)=>{L<8&&V&&V.isVector3&&d[L++].set(V.x,V.y+$,V.z,se)},R=Array.isArray(e.gardenSpots)?e.gardenSpots:[];for(let V=0;V<Math.min(4,R.length);V++)q(R[V],.12,.034);const H=Array.isArray(e.stepEdges)?e.stepEdges:[];H.length>=5&&(q(u.copy(H[1]).lerp(H[2],.5),0,.03),q(u.copy(H[3]).lerp(H[4],.3),0,.03),q(u.copy(H[3]).lerp(H[4],.85),0,.03));const Y=Array.isArray(e.ledLines)?e.ledLines:[];Y.length>=2&&Y[0][1]&&Y[1][1]&&q(u.copy(Y[0][1]).lerp(Y[1][1],.5),.45,.045)}const v={value:new Te(1,.62,.3)},g={uWind:{value:new $e(c[0],c[1],.35,0)},uGlowPts:{value:d},uLedColor:t.uLedColor||v,uLedNight:t.uLedNight||t.uLights,uLightDir:t.uLightDir,uHaze:{value:new Te(.6,.7,.85)},uCloudShade:xc(n)},m=new Ju,p=e.palm;if(p&&qt(p.x)&&qt(p.z)){const L=s("palm"),R=Math.min(6,Math.max(2,qt(p.height)?p.height:3.5))/3.5,H=2.3*R,Y=L()*Tt,V=Math.cos(Y)*.08*R,$=Math.sin(Y)*.08*R,se=i===0?6:9,B=.045*R,I=.47,k=Ze("#b3ab95"),X=Ze("#93996f"),te=Ze("#6f6a58"),ie=Ze("#9c5f50"),J=Ze("#c28d79"),re=Ze("#c2a596"),ne=Ze("#8f965f"),me=G=>{let W=.047*R;if(W*=1+.6*Math.pow(1-Math.min(1,G/.07),2),W*=Pt(1,.84,Gn(.05,I,G)),G>I){const ae=(G-I)/(1-I);W=.047*R*(.9+.42*Math.sin(Math.PI*Math.pow(ae,.75))-.2*ae)}return W},P=[],de=[],ue=[],he=(G,W,ae)=>{P.push(G),de.push(W),ue.push(ae)},_e=i===0?8:15;for(let G=0;G<_e;G++){const W=I*G/_e,ae=I/_e,we=Zt(An(k,X,Gn(.15,I,W)*.65),Pt(.74,1,Gn(0,.12,W))*(.94+.1*L()));he(W,1,we),i===0?he(W+ae*.8,1.06,An(we,te,.55)):(he(W+ae*.7,1,we),he(W+ae*.78,1.07,An(we,te,.6)),he(W+ae*.93,1.07,An(we,te,.45)))}const Ue=i===0?6:11;for(let G=0;G<=Ue;G++){const W=G/Ue;let ae=An(ie,J,Gn(0,.55,W));ae=An(ae,ne,Gn(.7,1,W)),he(I+(1-I)*W,1,ae)}const pe=[],U=[];for(let G=0;G<P.length;G++){const W=P[G];pe.push([p.x+V*W*W,r-.02+H*W,p.z+$*W*W]),U.push(me(W)*de[G])}const A=[];for(let G=0;G<se;G++)A.push(L());Fs(m,pe,U,se,(G,W)=>{const ae=P[G];if(ae>=I){const we=(ae-I)/(1-I),Ee=A[W];return Ee>.62?An(ue[G],re,.55*(1-Gn(.6,1,we))):Zt(ue[G],.84+.3*Ee)}return Zt(ue[G],.93+.14*A[W])},G=>[B*P[G]*P[G],0,0,0]);{const G=r-.02+H*I,W=p.x+V*I*I,ae=p.z+$*I*I,we=me(I-.01),Ee=[[W,G-.03*R,ae],[W,G+.015*R,ae],[W,G+.05*R,ae]];Fs(m,Ee,[we*1.02,we*1.3,we*1.16],se,Fe=>Zt(ie,.7+.15*Fe),()=>[B*I*I,0,0,0])}const K=pe[pe.length-1],ye=i===0?7:i===1?10:12,Me=i===0?18:i===1?30:36,le=Ze("#47952a"),Ce=Ze("#97cf47"),be=Ze("#b9dd5e"),Le=Ze("#a3b95a"),ce=L()*Tt;for(let G=0;G<ye;G++){const W=G/(ye-1),ae=(Pt(8,70,Math.pow(W,.85))+(L()-.5)*9)*_o,we=(Pt(40,84,W)+(L()-.5)*14)*_o,Ee=Pt(1.25,1.72,Math.sin(Math.PI*(.18+.72*W)))*R*(.94+.12*L()),Fe=ce+G*2.399963+(L()-.5)*.35,Oe=.92+.14*L(),Ve=[K[0]+Math.cos(Fe)*.02,K[1]-.22*R*W,K[2]+Math.sin(Fe)*.02];Qu(m,Ve,Fe,ae,we,Ee,{segs:i===0?6:9,pairs:Me,rachisR:.017*R,rachisCol:Le,leafLen:.44*R,leafWidth:(i===0?.052:.034)*R,leafArch:.46,lift:.1,plume:.3,bushy:i>=1?.85:0,colA:Zt(An(le,be,.3*(1-W)),Oe),colB:Zt(An(Ce,be,.45*(1-W)),Oe),sway0:B,sway1:B+.13*R*(.7+.5*W),phase:L()*Tt,flutter:.022*R,tubeSeg:i===0?3:4},L)}{const G=[],W=[],we=L()*Tt;for(let Ee=0;Ee<=5;Ee++){const Fe=Ee/5;G.push([K[0]+Math.cos(we)*.05*Fe*Fe*R,K[1]+1*R*Fe,K[2]+Math.sin(we)*.05*Fe*Fe*R]),W.push(.02*R*(1-.9*Fe))}Fs(m,G,W,4,Ee=>An(Le,be,Ee/5),Ee=>[B+.06*R*(Ee/5),1.7,0,0])}}const S=new hs(1,i===2?3:2),_=Array.isArray(e.bushes)?e.bushes:[];{const L=s("bushes"),q=Ze("#3a6022"),R=Ze("#8fae3c"),H=Ze("#cdd65e");for(let Y=0;Y<_.length;Y++){const V=_[Y];if(!V||!qt(V.x)||!qt(V.z))continue;const $=Math.min(.8,Math.max(.1,qt(V.r)?V.r:.26));Nx(m,S,V.x,r+$*.8,V.z,$,{dark:q,light:R,tip:H,leaves:i===0?0:Math.round((i===1?420:700)*Math.min(1.6,$*$/.065)),leafLen:.034,phase:L()*Tt},L)}}S.dispose();const M=Array.isArray(e.shrubs)?e.shrubs:[];{const L=s("shrubs"),q=i===0?.55:i===1?1:1.35,R=[Ze("#c9c22f"),Ze("#f2e04c")],H=[Ze("#7fa832"),Ze("#c5cf45")],Y=[Ze("#3f7d2c"),Ze("#7fae3a")],V=[Ze("#6d1c30"),Ze("#b5364c")],$=[Ze("#4f1a2c"),Ze("#8a2b45")],se=[Ze("#5b4a2f"),Ze("#93563f")],B=[Ze("#2f7a2e"),Ze("#69b045")],I=[Ze("#3d8a35"),Ze("#8cc152")],k=[Ze("#5e9a3c"),Ze("#d3dc86")];for(let X=0;X<M.length;X++){const te=M[X];if(!te||!qt(te.x)||!qt(te.z))continue;const ie=.88+.3*L(),J=L()*Tt;if(te.kind==="yellow")Lr(m,te.x,r,te.z,{count:Math.round(64*q),stem:.46*ie,stemR:.09,len:[.16*ie,.25*ie],width:.074*ie,spreadOuter:82,spreadInner:14,arch:.28,cup:.18,baseW:.3,pick:(re,ne)=>re+(ne()-.5)*.35>.5?ne()<.75?R:H:ne()<.4?H:Y,sway:.05,flutter:.035,phase:J,ao:.5},L);else if(te.kind==="red")Lr(m,te.x,r,te.z,{count:Math.round(30*q),stem:.26*ie,stemR:.025,len:[.34*ie,.52*ie],width:.056*ie,spreadOuter:70,spreadInner:8,arch:.34,cup:.3,baseW:.55,pick:(re,ne)=>ne()<.16?se:re>.5||ne()<.5?V:$,sway:.07,flutter:.03,phase:J,ao:.6},L);else{const re=.9+.75*L();Lr(m,te.x,r-.01,te.z,{count:Math.round(24*q*Math.min(1.3,re)),stem:.15*re,stemR:.045*re,len:[.17*re,.28*re],width:.055*re,spreadOuter:80,spreadInner:12,arch:.4,cup:.22,baseW:.4,pick:(ne,me)=>me()<.14?k:me()<.5?B:I,sway:.07,flutter:.035,phase:J,ao:.55},L)}}}const E=e.flowerPatch;let w=0;if(E&&qt(E.x)&&qt(E.z)){const L=s("flowers");w=Math.min(1.4,Math.max(.25,(qt(E.r)?E.r:.5)*1.36));const q=L()*Tt,R=L()*Tt,H=ne=>w*(.84+.13*Math.sin(ne*2+q)+.09*Math.sin(ne*3+R)),Y=i===0?60:i===1?170:260,V=[Ze("#2f6f2c"),Ze("#5f9f3e")],$=[Ze("#3f8532"),Ze("#7db34a")],se=[Ze("#4c7f36"),Ze("#9bbf5a")],B=(ne,me)=>Math.cos(Math.min(1,ne/H(me))*Math.PI*.5);for(let ne=0;ne<Y;ne++){const me=L()*Tt,P=H(me)*Math.sqrt(L())*.98;if(P<.06)continue;const de=E.x+Math.cos(me)*P,ue=E.z+Math.sin(me)*P,he=(.55+.75*B(P,me))*(.8+.4*L());Lr(m,de,r,ue,{count:i===0?4:6,stem:.13*he,stemR:.025,len:[.08*he,.15*he],width:.032,spreadOuter:74,spreadInner:16,arch:.3,cup:.15,baseW:.4,pick:(_e,Ue)=>Ue()<.4?V:Ue()<.7?$:se,sway:.06,flutter:.04,phase:L()*Tt,ao:.55},L)}const I=i===0?70:i===1?170:250,k=Ze("#f6f4ea"),X=Ze("#efe9c6"),te=Ze("#e06aa6"),ie=Ze("#b8317f"),J=Ze("#f2cf3a"),re=Ze("#e0a52a");for(let ne=0;ne<I;ne++){const me=L()*Tt,P=H(me)*Math.sqrt(L())*.95;if(P<.07)continue;const de=L(),ue=de<.58?k:de<.66?X:de<.77?te:de<.86?ie:J,he=ue===J?re:J,_e=L()*Tt,Ue=.1+.5*L(),pe=fn([Math.cos(_e)*Ue+Math.cos(me)*.35,1,Math.sin(_e)*Ue+Math.sin(me)*.35]),U=r+.07+.15*B(P,me)+.05*L(),A=(.024+.015*L())*(i===0?1.25:1),K=L()*Tt;Fx(m,[E.x+Math.cos(me)*P,U,E.z+Math.sin(me)*P],pe,A,ue,he,[.012,K,.004,L()],L)}}const T=Xi(t,{roughness:.72,metalness:0,side:Yt},{key:"garden-plants-v1",clay:!1,uniforms:g,vertexPars:eh,vertex:th,fragmentPars:Hx,color:`
diffuseColor.rgb *= (1.0 - 0.16 * uWet) * heroCloudShade(vHPos.xz);
diffuseColor.rgb = heroClay(diffuseColor.rgb, uClayColor, uClay * 0.5);
`,rough:"roughnessFactor = mix(roughnessFactor, 0.34, uWet * 0.6);",normal:nh,emissive:"if (uLedNight > 0.003) totalEmissiveRadiance += diffuseColor.rgb * hGardenGlow(vHPos);"});T.envMapIntensity=.9;const b=m.geometry(),y=new ut(b,T);y.name="garden-plants",y.castShadow=!0,y.receiveShadow=!0,o.add(y);let x=null,C=null,O=null;if(i>=1){const L=s("lawn"),q=[],R=n.scene&&n.scene.getObjectByName?n.scene.getObjectByName("house-lawn"):null;let H=null;f&&e.facade&&e.facade.centre&&e.facade.centre.isVector3&&(H=f.toLocal(e.facade.centre,u).z);const Y=(J,re,ne)=>{const me=re.x-J.x,P=re.y-J.y,de=re.z-J.z,ue=ne.x-J.x,he=ne.y-J.y,_e=ne.z-J.z,Ue=P*_e-de*he,pe=de*ue-me*_e,U=me*he-P*ue,A=Math.hypot(Ue,pe,U);if(A<1e-7||Math.abs(pe)/A<.8)return;let K=1;H!==null&&f&&(h.set((J.x+re.x+ne.x)/3,0,(J.z+re.z+ne.z)/3),f.toLocal(h,h).z<H-3&&(K=.14)),q.push(J.x,J.y,J.z,re.x,re.y,re.z,ne.x,ne.y,ne.z,A*.5*K)},V=new z,$=new z,se=new z;if(R&&R.geometry&&R.geometry.attributes.position){R.updateWorldMatrix(!0,!1);const J=R.geometry.attributes.position,re=R.geometry.index,ne=re?re.count:J.count;for(let me=0;me+2<ne;me+=3)V.fromBufferAttribute(J,re?re.getX(me):me).applyMatrix4(R.matrixWorld),$.fromBufferAttribute(J,re?re.getX(me+1):me+1).applyMatrix4(R.matrixWorld),se.fromBufferAttribute(J,re?re.getX(me+2):me+2).applyMatrix4(R.matrixWorld),Y(V,$,se)}else if(Array.isArray(e.lawn)&&e.lawn.length>=3){const J=e.lawn.map(ne=>new Ke(ne.x,ne.z)),re=ia.triangulateShape(J,[]);for(const ne of re){const me=e.lawn[ne[0]],P=e.lawn[ne[1]],de=e.lawn[ne[2]];Y(V.set(me.x,r+.03,me.z),$.set(P.x,r+.03,P.z),se.set(de.x,r+.03,de.z))}}const B=q.length/10;let I=0;const k=new Float32Array(B);for(let J=0;J<B;J++)I+=q[J*10+9],k[J]=I;const ie=Math.min(i===1?18e3:32e3,Math.round(I*(i===1?720:1250)));if(B>0&&ie>0){const J=[],re=[],ne=[],me=[],de=i===1?4:5,ue=s("tuft");for(let ce=0;ce<de;ce++){const G=ce/de*Tt+(ue()-.5)*.9,W=Math.cos(G),ae=Math.sin(G),we=-ae,Ee=W,Fe=.058*(.7+.6*ue()),Oe=.0125*(.85+.3*ue()),Ve=.016+.022*ue(),Z=.006+.014*ue(),Ae=[{y:0,out:Z,half:Oe*.5,col:[.34,.4,.3],hf:0},{y:Fe*.6,out:Z+Ve*.4,half:Oe*.36,col:[.8,.86,.7],hf:.6},{y:Fe,out:Z+Ve,half:0,col:[1.08,1.1,.84],hf:1}],fe=(De,He)=>[W*De.out+we*De.half*He,De.y,ae*De.out+Ee*De.half*He],xe=fn([W*.38,1,ae*.38]),Re=(De,He)=>{J.push(De[0],De[1],De[2]),re.push(xe[0],xe[1],xe[2]),ne.push(He.col[0],He.col[1],He.col[2]),me.push(0,He.hf,0,0)};Re(fe(Ae[0],-1),Ae[0]),Re(fe(Ae[0],1),Ae[0]),Re(fe(Ae[1],1),Ae[1]),Re(fe(Ae[0],-1),Ae[0]),Re(fe(Ae[1],1),Ae[1]),Re(fe(Ae[2],0),Ae[2])}C=new Dt,C.setAttribute("position",new Ye(J,3)),C.setAttribute("normal",new Ye(re,3)),C.setAttribute("color",new Ye(ne,3)),C.setAttribute("aux",new Ye(me,4)),O=Xi(t,{roughness:.78,metalness:0,side:Yt},{key:"garden-grass-v1",clay:!1,uniforms:g,vertexPars:`
uniform float uTime;
uniform vec4 uWind;
varying vec3 vGWorld;
`,vertex:`
#ifdef USE_INSTANCING
{
  vec3 hIp = instanceMatrix[3].xyz;
  float hSc = max(length(instanceMatrix[0].xyz), 1e-3);
  vec3 hWl = normalize(vec3(uWind.x, 0.0, uWind.y) * mat3(instanceMatrix));
  float hWave = sin(uTime * ${kx} - dot(hIp.xz, uWind.xy) * 1.9 + hIp.x * 0.7) * 0.6
              + sin(uTime * ${Gx} + hIp.z * 2.3 + hIp.x * 1.3) * 0.4;
  float hA = aux.y * aux.y * uWind.z * 0.022 / hSc;
  transformed += hWl * (hA * (0.55 + hWave));
  vGWorld = (instanceMatrix * vec4(transformed, 1.0)).xyz;
}
#else
vGWorld = transformed;
#endif
`,fragmentPars:`
varying vec3 vGWorld;
${df}
${la}
`,color:`
{
  float hPn = heroFbm(vGWorld.xz * 0.85 + 3.7);
  float hFn = heroNoise(vGWorld.xz * 6.0);
  diffuseColor.rgb *= 0.8 + 0.36 * hPn + 0.12 * (hFn - 0.5);
  float hDry = smoothstep(0.52, 0.8, heroFbm(vGWorld.xz * 0.5 + 11.0));
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.2, 1.08, 0.66), hDry * 0.3);
  diffuseColor.rgb *= (1.0 - 0.2 * uWet) * heroCloudShade(vGWorld.xz);
  diffuseColor.rgb = heroClay(diffuseColor.rgb, uClayColor, uClay * 0.4);
}
`,rough:"roughnessFactor = mix(roughnessFactor, 0.4, uWet * 0.55);",normal:"normal = normalize(vNormal);",emissive:"if (uLedNight > 0.003) totalEmissiveRadiance += diffuseColor.rgb * hGardenGlow(vGWorld);"}),O.envMapIntensity=.55,x=new ta(C,O,ie),x.name="garden-grass";const he=new gt,_e=new hi,Ue=new ti,pe=new z,U=new z,A=new Te(l).lerp(new Te("#4f8a34"),.35),K=new Te("#7fae3c"),ye=new Te("#2f7029"),Me=new Te,le=e.coinPad&&e.coinPad.centre&&e.coinPad.centre.isVector3?e.coinPad:e.coinTray&&e.coinTray.isVector3?{centre:e.coinTray,radius:.5}:null,Ce=le?(qt(le.radius)?le.radius:.5)+.07:0;let be=0,Le=0;for(;be<ie&&Le<ie*6;){Le++;const ce=L()*I;let G=0,W=B-1;for(;G<W;){const Ae=G+W>>1;k[Ae]<ce?G=Ae+1:W=Ae}const ae=G*10;let we=L(),Ee=L();we+Ee>1&&(we=1-we,Ee=1-Ee);const Fe=1-we-Ee;if(U.set(q[ae]*Fe+q[ae+3]*we+q[ae+6]*Ee,q[ae+1]*Fe+q[ae+4]*we+q[ae+7]*Ee,q[ae+2]*Fe+q[ae+5]*we+q[ae+8]*Ee),le&&Math.hypot(U.x-le.centre.x,U.z-le.centre.z)<Ce)continue;let Oe=1;if(w>0){const Ae=Math.hypot(U.x-E.x,U.z-E.z);if(Ae<w*.8&&L()<.55)continue;Ae<w*1.15&&(Oe=1.25)}if(p&&Math.hypot(U.x-p.x,U.z-p.z)<.09)continue;const Ve=.75+.6*L();Ue.set((L()-.5)*.5,L()*Tt,(L()-.5)*.5),_e.setFromEuler(Ue),pe.set(Ve,Ve*(.75+.6*L())*Oe,Ve),he.compose(U,_e,pe),x.setMatrixAt(be,he);const Z=L();Me.copy(A).lerp(Z<.5?ye:K,Math.abs(Z-.5)*.9).multiplyScalar(.72+.3*L()),x.setColorAt(be,Me),be++}x.count=be,x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0),x.castShadow=!1,x.receiveShadow=!0,x.computeBoundingSphere(),o.add(x)}}let N=null,F=null;if(f&&n.house&&n.house.lot){const L=s("coqueiros"),q=qt(n.house.lot.width)?n.house.lot.width:10,R=qt(n.house.lot.depth)?n.house.lot.depth:20,H=e.terrain||{},Y=qt(H.back)?H.back:.8,V=qt(H.right)?H.right:1.4,$=qt(H.left)?H.left:1,se=[{x:-q/2-$*.35,z:-R/2-Y*.5,h:5.3},{x:q/2+V*.55,z:-R/2+.6,h:4.7}];i>=1&&se.push({x:q*.1,z:-R/2-Y*.6,h:4.3});const B=new Ju,I=Ze("#8f8676"),k=Ze("#6d6558"),X=Ze("#3f6f3a"),te=Ze("#7fa860"),ie=Ze("#93a068"),J=Ze("#7b8a45"),re=new hs(1,0);for(const me of se){const P=f.toWorld(me.x,0,me.z,new z),de=me.h*(.94+.12*L()),ue=L()*Tt,he=.5+.7*L(),_e=i===0?8:14,Ue=[],pe=[],U=.2;for(let Ce=0;Ce<=_e;Ce++){const be=Ce/_e,Le=he*(1.6*be-.75*be*be);Ue.push([P.x+Math.cos(ue)*Le,r-.12+de*be,P.z+Math.sin(ue)*Le]),pe.push(.15*(1+.5*Math.pow(1-Math.min(1,be/.08),2))*Pt(1,.62,be))}Fs(B,Ue,pe,i===0?5:7,(Ce,be)=>Zt(Ce%2?I:k,.9+.16*((be*3+Ce)%4/3)),Ce=>[U*Math.pow(Ce/_e,2),ue,0,0]);const A=Ue[_e],K=i===0?9:i===1?13:16,ye=L()*Tt;for(let Ce=0;Ce<K;Ce++){const be=Ce/(K-1),Le=(Pt(14,112,Math.pow(be,.9))+(L()-.5)*12)*_o,ce=(Pt(40,62,be)+(L()-.5)*14)*_o,G=Pt(2.3,3.1,Math.sin(Math.PI*(.2+.7*be)))*(de/7)*(.92+.16*L()),W=ye+Ce*2.399963+(L()-.5)*.3,ae=.88+.2*L();Qu(B,[A[0],A[1]-.12*be,A[2]],W,Le,ce,G,{segs:i===0?5:7,pairs:i===0?8:i===1?13:17,rachisR:.035,rachisCol:ie,leafLen:.62*(de/7),leafWidth:.085,leafArch:.75,lift:-.12,plume:.1,colA:Zt(X,ae),colB:Zt(te,ae),sway0:U,sway1:U+.3,phase:ue+L()*2,flutter:.05,tubeSeg:3,start:.2},L)}const Me=i===0?2:4,le=re.attributes.position;for(let Ce=0;Ce<Me;Ce++){const be=L()*Tt,Le=[A[0]+Math.cos(be)*.17,A[1]-.2-.1*L(),A[2]+Math.sin(be)*.17],ce=.1+.03*L(),G=[U,ue,0,0];for(let W=0;W<le.count;W+=3){const ae=[],we=[];for(let Ee=0;Ee<3;Ee++){const Fe=le.getX(W+Ee),Oe=le.getY(W+Ee),Ve=le.getZ(W+Ee);ae.push([Le[0]+Fe*ce,Le[1]+Oe*ce*1.15,Le[2]+Ve*ce]),we.push([Fe,Oe,Ve])}B.tri(ae[0],ae[1],ae[2],we[0],we[1],we[2],J,J,J,G,G,G)}}}re.dispose(),N=B.geometry(),F=Xi(t,{roughness:.85,metalness:0,side:Yt},{key:"garden-coqueiros-v2",clay:!1,uniforms:g,vertexPars:eh,vertex:th,fragmentPars:`
uniform vec3 uLightDir;
uniform vec3 uHaze;
`,color:`
{
  float hL = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(hL), 0.22) * 0.82;
  diffuseColor.rgb *= 1.0 - 0.14 * uWet;
  diffuseColor.rgb = heroClay(diffuseColor.rgb, uClayColor, uClay * 0.6);
}
`,normal:nh,emissive:"totalEmissiveRadiance += uHaze;"}),F.envMapIntensity=.5;const ne=new ut(N,F);ne.name="garden-coqueiros",ne.castShadow=!1,ne.receiveShadow=!1,o.add(ne)}let j=-1;return{object:o,info:{plantTriangles:m.triangles,grassTufts:x?x.count:0},update(L,q,R){const H=n.env,Y=L&&L.sky?L.sky:null,V=H?H.rain:Y&&Y.known!==!1?At(Y.rain||0):0,$=H?H.storm:Y&&Y.storm?1:0,se=.35+.5*V+.65*$;if(j=j<0||!(R>0)||n.motion!=="full"?se:ei(j,se,1.5,R),g.uWind.value.z=j,H&&H.skyHorizon){const B=H.skyHorizon,I=H.skyZenith;g.uHaze.value.setRGB((B.r*.7+I.r*.3)*.1,(B.g*.7+I.g*.3)*.1,(B.b*.7+I.b*.3)*.1)}},setTheme(){},dispose(){b.dispose(),T.dispose(),x&&(o.remove(x),x.dispose()),C&&C.dispose(),O&&O.dispose(),N&&N.dispose(),F&&F.dispose()}}}const Wx=Object.freeze(Object.defineProperty({__proto__:null,buildGarden:Vx},Symbol.toStringTag,{value:"Module"})),ih=Math.PI/180,_i=Math.PI*2,Ps=n=>typeof n=="number"&&Number.isFinite(n),Dr=n=>Math.max(1,Math.round(n*3600/_i))*_i/3600,oh=90,Xx=`
varying vec3 vWorld;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,qx=`
uniform vec3 uCentre;
uniform vec4 uMist;      // x = raio do disco, y = quantidade, z = contraste do relevo, w = oitavas extras (0/1)
uniform vec2 uDrift;
uniform vec2 uLightXZ;
uniform vec3 uLit;
uniform vec3 uShadeCol;
uniform float uFlash;
varying vec3 vWorld;
${ps}
${vc}
float mistField(vec2 p) {
  float n = heroNoise(p * 0.055 + uDrift) * 0.6 + heroNoise(p * 0.13 - uDrift * 1.7 + 5.2) * 0.4;
  if (uMist.w > 0.5) n = n * 0.82 + heroNoise(p * 0.34 + uDrift * 2.3) * 0.18;
  return n;
}
void main() {
  vec2 p = vWorld.xz - uCentre.xz;
  float d = length(p) / uMist.x;
  float n = mistField(p);
  // relevo falso: compara com o campo um passo na direção da luz
  float n2 = mistField(p + uLightXZ * 2.6);
  float relief = clamp((n - n2) * uMist.z + 0.5, 0.0, 1.0);
  float body = smoothstep(0.36, 0.7, n);
  // some para a borda do disco e um pouco no miolo (debaixo da ilha fica mais limpo, para a rocha ler)
  float fade = (1.0 - smoothstep(0.42, 1.0, d)) * mix(0.55, 1.0, smoothstep(0.0, 0.4, d));
  float a = body * fade * uMist.y;
  if (a < 0.003) discard;
  vec3 col = mix(uShadeCol, uLit, relief * 0.75 + 0.25 * body);
  col += vec3(0.5, 0.58, 0.8) * uFlash * 0.5;
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb += heroDither(gl_FragCoord.xy);
}
`,Yx=`
uniform vec4 uRect; // x0, y0 (borda de baixo), x1, y1 (horizonte), em NDC
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(mix(uRect.x, uRect.z, uv.x), mix(uRect.y, uRect.w, uv.y), 1.0, 1.0);
}
`,jx=`
uniform float uTime;
uniform vec3 uGlint;
uniform vec3 uTint;
uniform vec2 uSun; // x = posição da trilha do Sol/Lua na faixa (0..1), y = força da trilha
varying vec2 vUv;
${ps}
void main() {
  float x = vUv.x * 2.0 - 1.0;
  float depth = 1.0 - vUv.y; // 0 no horizonte, 1 na borda de baixo
  float env = pow(max(1.0 - x * x, 0.0), 1.6) * smoothstep(0.0, 0.07, depth) * pow(1.0 - depth, 1.4);
  // ondas: riscos horizontais mais finos junto ao horizonte
  float k = mix(150.0, 34.0, depth);
  float s = heroNoise(vec2(vUv.x * 46.0 + uTime * 0.21, depth * k - uTime * 0.5));
  float glint = smoothstep(0.66, 0.92, s);
  float path = exp(-pow((vUv.x - uSun.x) * 7.5, 2.0)) * uSun.y;
  vec3 col = uTint * env * 0.5 + uGlint * glint * env * (0.5 + 2.4 * path);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Zx=`
attribute vec4 aBird;  // x = fase na órbita 0..1, y = raio, z = altura, w = voltas por hora
attribute vec3 aWing;  // x = peso do bater de asa (0 corpo, 1 ponta), y = fase do bater, z = tamanho
uniform float uTime;
uniform vec3 uCentre;
uniform float uShow;
void main() {
  float ang = (aBird.x + uTime * aBird.w / 3600.0) * 6.2831853;
  vec3 radial = vec3(cos(ang), 0.0, sin(ang));
  vec3 tangent = vec3(-sin(ang), 0.0, cos(ang));
  float glide = sin(uTime * 0.350811 + aWing.y * 3.0);
  // bate as asas em rajadas e plana no intervalo
  float flap = sin(uTime * 9.59931 + aWing.y * 6.2831853) * smoothstep(-0.2, 0.5, glide);
  vec3 c = uCentre + radial * aBird.y + vec3(0.0, aBird.z + 0.5 * glide, 0.0);
  vec3 local = position * aWing.z * uShow;
  local.y += aWing.x * (0.42 * flap + 0.1) * aWing.z * uShow;
  vec3 world = c + tangent * local.z + radial * local.x + vec3(0.0, local.y, 0.0);
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}
`,$x=`
uniform vec3 uColor;
void main() {
  gl_FragColor = vec4(uColor, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Kx=`
attribute vec3 aBase;   // centro do voo
attribute vec4 aFreq;   // frequências (rad/s) de x, y, z e do piscar
attribute vec4 aPhase;  // fases
uniform float uTime;
uniform float uShow;
varying vec2 vUv;
varying float vBlink;
void main() {
  vUv = uv;
  vec3 p = aBase + vec3(
    sin(uTime * aFreq.x + aPhase.x) * 0.55 + sin(uTime * aFreq.z * 2.0 + aPhase.y) * 0.18,
    sin(uTime * aFreq.y + aPhase.y) * 0.22,
    cos(uTime * aFreq.z + aPhase.z) * 0.55 + sin(uTime * aFreq.x * 2.0 + aPhase.w) * 0.18);
  float b = sin(uTime * aFreq.w + aPhase.w);
  vBlink = smoothstep(0.1, 0.9, b) * uShow;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  float size = 0.085 * (0.5 + 0.5 * vBlink);
  mv.xy += (uv - 0.5) * size;
  if (vBlink < 0.004) mv.z = 1.0e4;
  gl_Position = projectionMatrix * mv;
}
`,Jx=`
uniform vec3 uColor;
varying vec2 vUv;
varying float vBlink;
void main() {
  float r = length(vUv * 2.0 - 1.0);
  float core = 1.0 - smoothstep(0.0, 0.3, r);
  float halo = pow(max(1.0 - r, 0.0), 2.4);
  float a = (core * 1.6 + halo * 0.5) * vBlink;
  if (a < 0.004) discard;
  gl_FragColor = vec4(uColor * a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function Qx(n){const{anchors:e,uniforms:t}=n,i=n.tierCfg||{},o=Ps(i.detail)?i.detail:1,s=new Gt;s.name="horizon";const r=n.makeRng?n.makeRng("horizon"):ji(Zi(n.seed||1,"horizon")),a=Math.max(8,Ps(e.islandRadius)?e.islandRadius:15),l=new z;n.lot&&n.lot.centre&&l.copy(n.lot.centre);const c=[],u=-21,h=a*2.5,f=new dc(h,o===0?20:36);f.rotateX(-Math.PI/2);const d={uCentre:{value:l},uMist:{value:new $e(h,.6,2.4,o>=1?1:0)},uDrift:{value:new Ke},uLightXZ:{value:new Ke(1,0)},uLit:{value:new Te(1,1,1)},uShadeCol:{value:new Te(.6,.7,.85)},uFlash:t.uFlash},v=new kt({name:"hero-mist",uniforms:d,vertexShader:Xx,fragmentShader:qx,transparent:!1,blending:tc,blendEquation:Mi,blendSrc:Xr,blendDst:qr,blendSrcAlpha:Wr,blendDstAlpha:nc,depthTest:!1,depthWrite:!1,fog:!1}),g=new ut(f,v);g.name="horizon-mist",g.position.set(l.x,l.y+u,l.z),g.renderOrder=-990,g.frustumCulled=!1,s.add(g),c.push(f,v);const m=new Dt;m.setAttribute("position",new Ye([0,0,0,1,0,0,1,1,0,0,1,0],3)),m.setAttribute("uv",new Ye([0,0,1,0,1,1,0,1],2)),m.setIndex([0,1,2,0,2,3]);const p={uRect:{value:new $e(-1,-1,1,0)},uTime:t.uTime,uGlint:{value:new Te(1,1,1)},uTint:{value:new Te(.1,.2,.3)},uSun:{value:new Ke(.5,0)}},S=new kt({name:"hero-sea",uniforms:p,vertexShader:Yx,fragmentShader:jx,transparent:!1,blending:wi,depthTest:!1,depthWrite:!1,fog:!1}),_=new ut(m,S);_.name="horizon-sea",_.renderOrder=-995,_.frustumCulled=!1,_.visible=!1,s.add(_),c.push(m,S);let M=null,E=null;if(o>=2){const L=[],q=[],R=[],H=r(),Y=58+Math.floor(r()*12),V=a*1.55,$=9.5+2*r();for(let I=0;I<5;I++){const k=Math.ceil(I/2),X=I%2===0?1:-1,te=H-(k*.9+r()*.3)/(_i*V),ie=V+X*k*.75+(r()-.5)*.3,J=$+(r()-.5)*.5-k*.12,re=.85+.3*r(),ne=r(),me=(P,de,ue,he)=>{L.push(P,de,ue),q.push(te,ie,J,Y),R.push(he,ne,re)};for(const P of[-1,1])me(0,0,.12,0),me(P*.3,0,.02,.45),me(0,0,-.1,0),me(P*.3,0,.02,.45),me(P*.62,0,-.1,1),me(0,0,-.1,0);me(0,.01,.2,0),me(.035,.01,-.02,0),me(-.035,.01,-.02,0),me(.035,.01,-.02,0),me(0,.01,-.24,0),me(-.035,.01,-.02,0)}const se=new Dt;se.setAttribute("position",new Ye(L,3)),se.setAttribute("aBird",new Ye(q,4)),se.setAttribute("aWing",new Ye(R,3)),E={uTime:t.uTime,uCentre:{value:l},uShow:{value:0},uColor:{value:new Te(.05,.055,.07)}};const B=new kt({name:"hero-birds",uniforms:E,vertexShader:Zx,fragmentShader:$x,side:Yt,fog:!1});M=new ut(se,B),M.name="horizon-birds",M.frustumCulled=!1,M.visible=!1,s.add(M),c.push(se,B)}let w=null,T=null;if(o>=2){const L=[];if(e.palm&&Ps(e.palm.x)&&L.push([e.palm.x,e.palm.z,1.9]),Array.isArray(e.bushes))for(const se of e.bushes)se&&Ps(se.x)&&L.push([se.x,se.z,.8]);e.coinTray&&e.coinTray.isVector3&&L.push([e.coinTray.x,e.coinTray.z,1.2]),L.length||L.push([l.x,l.z,3]);const q=Ps(e.groundY)?e.groundY:0,R=new Float32Array(54),H=new Float32Array(72),Y=new Float32Array(72);for(let se=0;se<18;se++){const B=L[se%L.length],I=r()*_i,k=Math.sqrt(r())*B[2];R.set([B[0]+Math.cos(I)*k,q+.35+1.3*r()*r(),B[1]+Math.sin(I)*k],se*3),H.set([Dr(.25+.3*r()),Dr(.4+.5*r()),Dr(.22+.3*r()),Dr(.7+.9*r())],se*4),Y.set([r()*_i,r()*_i,r()*_i,r()*_i],se*4)}const V=new sa;V.setAttribute("position",new Ye([0,0,0,1,0,0,1,1,0,0,1,0],3)),V.setAttribute("uv",new Ye([0,0,1,0,1,1,0,1],2)),V.setIndex([0,1,2,0,2,3]),V.setAttribute("aBase",new hn(R,3)),V.setAttribute("aFreq",new hn(H,4)),V.setAttribute("aPhase",new hn(Y,4)),V.instanceCount=18,T={uTime:t.uTime,uShow:{value:0},uColor:{value:new Te(2.6,3.6,.9)}};const $=new kt({name:"hero-fireflies",uniforms:T,vertexShader:Kx,fragmentShader:Jx,transparent:!0,blending:wi,depthWrite:!1,fog:!1});w=new ut(V,$),w.name="horizon-fireflies",w.frustumCulled=!1,w.visible=!1,w.renderOrder=4,s.add(w),c.push(V,$)}const b=new Te,y=new z,x=new z,C=new z,O=new z,N=_i/3600,F=9;return{object:s,update(j,L,q){const R=n.env;if(!R)return;const H=R.cover;b.copy(R.skyZenith).lerp(R.skyHorizon,.62);const Y=.2126*b.r+.7152*b.g+.0722*b.b;b.r+=(Y-b.r)*.35,b.g+=(Y-b.g)*.35,b.b+=(Y-b.b)*.35;const V=R.lightColor,$=1-.35*R.rain-.2*R.storm,se=.035*R.night;d.uLit.value.setRGB((V.r*.2+b.r*.72+R.skyHorizon.r*.3)*$+se*.6,(V.g*.2+b.g*.72+R.skyHorizon.g*.3)*$+se*.75,(V.b*.2+b.b*.72+R.skyHorizon.b*.3)*$+se),d.uShadeCol.value.setRGB(b.r*.74*$,b.g*.76*$,b.b*.8*$),d.uMist.value.y=.5+.3*H+.15*R.fog,d.uMist.value.z=2.2*(.35+.65*At(R.shadowStrength));const B=R.lightDir.x,I=R.lightDir.z,k=Math.hypot(B,I)||1;d.uLightXZ.value.set(B/k,I/k),d.uDrift.value.set(Math.cos(L*N)*F,Math.sin(L*N)*F);const X=n.camera;let te=!1;const ie=R.night*R.moonLight,J=(.2*R.day+.12*ie)*(1-.75*H)*(1-R.rain);if(X&&n.skyPoint&&J>.004){X.getWorldDirection(y);const re=Math.atan2(y.x,-y.z)/ih,ne=ns(oh-re);if(Math.abs(ne)<150){n.skyPoint(re,0,100,x).project(X),n.skyPoint(re+10,0,100,C).project(X),n.skyPoint(re,-8,100,O).project(X);const me=(C.x-x.x)/10,P=(x.y-O.y)/8,de=62,ue=x.x+ne*me;if(me>1e-5&&P>1e-5&&ue-de*me<1&&ue+de*me>-1){p.uRect.value.set(ue-de*me,x.y-7.5*P,ue+de*me,x.y-.15*P);const he=R.lightIsMoon?Math.atan2(R.moonDir.x,-R.moonDir.z)/ih:R.sunAz,_e=ns(he-oh),Ue=R.lightIsMoon?R.moonEl:R.sunEl;p.uSun.value.set(.5+_e/(2*de),xt(-2,6,Ue)*(1-xt(35,70,Ue))),p.uGlint.value.setRGB(V.r*.3*J+.2*J,V.g*.3*J+.22*J,V.b*.3*J+.26*J),p.uTint.value.setRGB(.05*J,.22*J,.34*J),te=!0}}}if(_.visible=te,M){const re=xt(.35,.8,R.day)*(1-xt(.02,.2,R.rain))*(1-R.storm);E.uShow.value=re,M.visible=re>.01;const ne=.05+.05*R.day;E.uColor.value.setRGB(b.r*ne+.012,b.g*ne+.013,b.b*ne+.016)}if(w){const re=R.night*(1-xt(.02,.2,R.rain));T.uShow.value=re,w.visible=re>.01}},dispose(){for(const j of c)j.dispose()}}}const e_=Object.freeze(Object.defineProperty({__proto__:null,buildHorizon:Qx},Symbol.toStringTag,{value:"Module"})),Kl=Math.PI/180,Ft=n=>typeof n=="number"&&Number.isFinite(n);function t_(n){const e=n.lot,t=n.house&&n.house.camera,i=(t&&Ft(t.azimuthDeg)?t.azimuthDeg:-33)*Kl;let o=1,s=0;e&&e.rightDir&&e.frontDir&&(o=e.rightDir.x*Math.cos(i)-e.frontDir.x*Math.sin(i),s=e.rightDir.z*Math.cos(i)-e.frontDir.z*Math.sin(i)),o>0&&(o=-o,s=-s);const r=Math.hypot(o,s)||1;return[o/r,s/r]}const n_=`
attribute vec4 aSeed;   // xy = posição 0..1 na caixa, z = fase, w = acaso
attribute float aKind;  // 0 = gota, 1 = respingo
uniform float uTime;
uniform vec3 uCentre;
uniform vec4 uFrame;    // xy = direita do lote (x, z), zw = frente do lote (x, z)
uniform vec4 uBox;      // x = meia largura, y = meia profundidade, z = base, w = topo
uniform vec4 uGround;   // x = x mínimo, y = x máximo, z = z mínimo, w = z máximo (lote + rua), referencial do lote
uniform vec4 uHouse;    // x0, z0, x1, z1 da casa (referencial do lote)
uniform vec4 uRoof;     // x = altura do volume baixo, y = do alto, z = x onde o alto acaba, w = z do fundo do alto
uniform vec4 uWind;     // xy = vento no referencial do lote, z = inclinação (tan), w = trovoada 0..1
uniform vec4 uView;     // x = altura do alvo em px, y = z do início da rua, z = y da rua, w = voltas por hora
varying vec2 vUv;
varying float vKind;
varying float vFade;

float rHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float roofAt(vec2 l) {
  return (l.x < uRoof.z && l.y > uRoof.w) ? uRoof.y : uRoof.x;
}
bool insideHouse(vec2 l) {
  return l.x > uHouse.x && l.x < uHouse.z && l.y > uHouse.y && l.y < uHouse.w;
}

void main() {
  vUv = uv;
  vKind = aKind;
  vFade = 1.0;
  vec3 right = vec3(uFrame.x, 0.0, uFrame.y);
  vec3 front = vec3(uFrame.z, 0.0, uFrame.w);
  vec3 world;
  if (aKind < 0.5) {
    // --- gota ---
    float H = uBox.w - uBox.z;
    float turns = floor(uView.w * (0.82 + 0.36 * aSeed.w) * (1.0 + 0.25 * uWind.w));
    float f = fract(aSeed.z + uTime * turns / 3600.0);
    float fallen = f * H;
    vec2 l = (aSeed.xy - 0.5) * 2.0 * uBox.xy + uWind.xy * (uWind.z * fallen);
    l = mod(l + uBox.xy, 2.0 * uBox.xy) - uBox.xy;
    float y = uBox.w - fallen;
    vec3 head = uCentre + right * l.x + front * l.y + vec3(0.0, y, 0.0);
    vec3 windW = right * uWind.x + front * uWind.y;
    vec3 dir = normalize(windW * uWind.z - vec3(0.0, 1.0, 0.0));
    float len = (0.42 + 0.42 * aSeed.w) * (1.0 + 0.35 * uWind.w);
    vec3 toCam = cameraPosition - head;
    float dist = length(toCam);
    vec3 side = normalize(cross(dir, toCam));
    // largura mínima de ~1,3 px para o risco não sumir nem cintilar
    float px = 2.0 * dist / (projectionMatrix[1][1] * uView.x);
    float w = max(0.011, px * 1.3);
    world = head - dir * (len * uv.y) + side * (w * (uv.x - 0.5));
    if (insideHouse(l) && y < roofAt(l) + 0.1) vFade = 0.0;
    // some suave no topo e na base da caixa
    vFade *= smoothstep(0.0, 0.06, f) * (1.0 - smoothstep(0.9, 1.0, f));
  } else {
    // --- respingo: anel que abre e some; a cada ciclo cai em outro lugar ---
    float period = 0.45 + 0.6 * aSeed.w;
    float c = uTime / period + aSeed.z * 7.0;
    float cyc = floor(c);
    float age = fract(c);
    vec2 r = vec2(rHash(vec2(cyc, aSeed.x * 91.7)), rHash(vec2(aSeed.y * 57.3, cyc)));
    vec2 l = vec2(mix(uGround.x, uGround.y, r.x), mix(uGround.z, uGround.w, r.y));
    float y = l.y > uView.y ? uView.z + 0.014 : 0.03;
    float s = 0.05 + 0.2 * age;
    world = uCentre + right * (l.x + (uv.x - 0.5) * s) + front * (l.y + (uv.y - 0.5) * s) + vec3(0.0, y, 0.0);
    vFade = insideHouse(l) ? 0.0 : (1.0 - age) * (1.0 - age) * step(age, 0.75);
  }
  if (vFade < 0.003) world = uCentre + vec3(0.0, -4000.0, 0.0);
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}
`,i_=`
uniform vec3 uColor;
uniform float uAlpha;
uniform float uFlash;
varying vec2 vUv;
varying float vKind;
varying float vFade;
void main() {
  float a;
  if (vKind < 0.5) {
    float across = 1.0 - abs(vUv.x * 2.0 - 1.0);
    float along = smoothstep(1.0, 0.25, vUv.y) * smoothstep(0.0, 0.06, vUv.y);
    a = across * along;
  } else {
    float r = length(vUv * 2.0 - 1.0);
    a = smoothstep(0.55, 0.78, r) * (1.0 - smoothstep(0.82, 1.0, r)) * 0.9 + (1.0 - smoothstep(0.0, 0.3, r)) * 0.5;
  }
  a *= vFade * uAlpha;
  if (a < 0.004) discard;
  vec3 col = uColor * (1.0 + 2.2 * uFlash);
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,o_=`
attribute float aGlow;
varying float vGlow;
void main() {
  vGlow = aGlow;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,s_=`
uniform vec3 uColor;
uniform float uPower;
varying float vGlow;
void main() {
  gl_FragColor = vec4(uColor * (uPower * vGlow), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function r_(n,e,t){const i=e.length/3,o=(c,u,h,f)=>{for(let d=0;d<c.length-1;d++){const v=c[d],g=c[d+1],m=g[0]-v[0],p=g[1]-v[1],S=Math.hypot(m,p)||1,_=-p/S,M=m/S,E=u+(h-u)*(d/(c.length-1)),w=u+(h-u)*((d+1)/(c.length-1)),T=m/S*w*.5,b=p/S*w*.5,y=[[v[0]-_*E,v[1]-M*E],[v[0]+_*E,v[1]+M*E],[g[0]+_*w+T,g[1]+M*w+b],[g[0]-_*w+T,g[1]-M*w+b]];for(const x of[0,1,2,0,2,3])e.push(y[x][0],y[x][1],0),t.push(f)}},s=[[0,0]],r=13;let a=0;for(let c=1;c<=r;c++){const u=c/r;a+=(n()-.5)*.11+(n()<.25?(n()-.5)*.14:0),a*=.94,s.push([a,-u])}o(s,.0075,.004,1);const l=2+(n()<.5?1:0);for(let c=0;c<l;c++){const u=2+Math.floor(n()*(r-6)),h=n()<.5?-1:1,f=[s[u]];let d=s[u][0],v=s[u][1];const g=4+Math.floor(n()*3);for(let m=0;m<g;m++)d+=h*(.035+.06*n()),v-=.03+.06*n(),f.push([d,v]);o(f,.004,.0012,.45)}return{start:i,count:e.length/3-i}}function a_(n){const{anchors:e,uniforms:t}=n,i=n.tierCfg||{},o=Ft(i.detail)?i.detail:1,s=new Gt;s.name="rain";const r=n.makeRng?n.makeRng("rain"):ji(Zi(n.seed||1,"rain")),a=n.lot,l=n.house||{},c=l.lot&&Ft(l.lot.width)?l.lot.width:10,u=l.lot&&Ft(l.lot.depth)?l.lot.depth:20,h=e.terrain||{},f=Ft(h.left)?h.left:1,d=Ft(h.right)?h.right:1.4,v=Ft(h.back)?h.back:.8,g=e.street&&Ft(e.street.depth)?e.street.depth:Ft(h.front)?h.front:3.2,m=e.street&&Ft(e.street.y)?e.street.y:-.08,p=l.lot&&Ft(l.lot.garden)?l.lot.garden:4.6,S=l.low&&Ft(l.low.width)?l.low.width:4.6,_=l.low&&Ft(l.low.height)?l.low.height:3.7,M=l.low&&Ft(l.low.depth)?l.low.depth:12,E=l.tall&&Ft(l.tall.width)?l.tall.width:4.2,w=l.tall&&Ft(l.tall.height)?l.tall.height:5.7,T=l.tall&&Ft(l.tall.depth)?l.tall.depth:3.8,b=l.tall&&Ft(l.tall.slabSide)?l.tall.slabSide:.5,y=u/2-p,x=c/2-S,C=x-E,O=Math.max(60,Math.round(Ft(i.rainDrops)?i.rainDrops:700)),N=o>=1?5:0,F=O+(N?Math.floor(O/(N-1)):0),j=new Float32Array(F*4),L=new Float32Array(F);for(let G=0;G<F;G++)j.set([r(),r(),r(),r()],G*4),L[G]=N&&G%N===N-1?1:0;const q=new sa;q.setAttribute("position",new Ye([0,0,0,1,0,0,1,1,0,0,1,0],3)),q.setAttribute("uv",new Ye([0,0,1,0,1,1,0,1],2)),q.setIndex([0,1,2,0,2,3]),q.setAttribute("aSeed",new hn(j,4)),q.setAttribute("aKind",new hn(L,1)),q.instanceCount=0;const R=t_(n),H=new z;let Y=1,V=0,$=0,se=1;a&&a.centre&&(H.copy(a.centre),Y=a.rightDir.x,V=a.rightDir.z,$=a.frontDir.x,se=a.frontDir.z);const B=c/2+Math.max(f,d)+2.5,I=u/2+Math.max(v,g)+2.5,k=-5.5,X=13.5,te=X-k,J=Math.round(9.5/te*3600),re={uTime:t.uTime,uCentre:{value:H},uFrame:{value:new $e(Y,V,$,se)},uBox:{value:new $e(B,I,k,X)},uGround:{value:new $e(-c/2-f+.2,c/2+d-.2,-u/2-v+.2,u/2+g-.2)},uHouse:{value:new $e(C-b,y-M,c/2,y+.05)},uRoof:{value:new $e(_,w,x+.4,y-T)},uWind:{value:new $e(R[0]*Y+R[1]*V,R[0]*$+R[1]*se,.2,0)},uView:{value:new $e(600,u/2,m,J)},uColor:{value:new Te(.8,.88,1)},uAlpha:{value:.5},uFlash:t.uFlash},ne=new kt({name:"hero-rain",uniforms:re,vertexShader:n_,fragmentShader:i_,transparent:!0,depthWrite:!1,side:Yt,fog:!1}),me=new ut(q,ne);me.name="rain-streaks",me.frustumCulled=!1,me.renderOrder=6,me.visible=!1,s.add(me);const P=[],de=[],ue=[];for(let G=0;G<4;G++)ue.push(r_(r,P,de));const he=new Dt;he.setAttribute("position",new Ye(P,3)),he.setAttribute("aGlow",new Ye(de,1));const _e={uColor:{value:new Te(.72,.82,1)},uPower:{value:0}},Ue=new kt({name:"hero-lightning",uniforms:_e,vertexShader:o_,fragmentShader:s_,transparent:!0,blending:wi,depthWrite:!1,side:Yt,fog:!1}),pe=new ut(he,Ue);pe.name="rain-lightning",pe.frustumCulled=!1,pe.visible=!1,pe.renderOrder=-900,s.add(pe);const U=[];for(let G=0;G<16;G++)U.push({x:(r()-.5)*1.3,el:30+10*r(),variant:Math.floor(r()*ue.length)%ue.length});let A=0,K=0,ye=1.6,Me=600;const le=new z,Ce=new z,be=()=>{const G=ue[U[A%U.length].variant];he.setDrawRange(G.start,G.count)};be();let Le=-1,ce=0;return{object:s,resize(G,W,ae){Ft(G)&&Ft(W)&&W>0&&(ye=G/W),Ft(W)&&W>0&&(Me=W*(Ft(ae)&&ae>0?ae:1)),re.uView.value.x=Me},update(G,W,ae){const we=n.env,Ee=G&&G.sky?G.sky:null,Fe=!Ee||Ee.known!==!1,Oe=we?we.rain:Fe&&Ee?At(Ee.rain||0):0,Ve=we?we.storm:Fe&&Ee&&Ee.storm?1:0,Z=Le<0||!(ae>0)||n.motion!=="full";Le=Z?Oe:ei(Le,Oe,.8,ae),ce=Z?Ve:ei(ce,Ve,1.2,ae);const Ae=Le>.004;if(me.visible=Ae,Ae&&(q.instanceCount=Math.max(1,Math.min(F,Math.round(F*Math.pow(At(Le*1.15),.75)))),re.uWind.value.z=.16+.12*Le+.3*ce,re.uWind.value.w=ce,re.uAlpha.value=.3+.3*Le,we)){const xe=we.skyHorizon,Re=.55+.75*we.day,De=.2*we.lights;re.uColor.value.setRGB(xe.r*Re+.1+De,xe.g*Re+.11+De*.72,xe.b*Re+.13+De*.4)}const fe=n.motion==="full"?we?we.flash:t.uFlash.value:0;if(fe>.03&&n.camera){K<=.03&&(A++,be());const xe=n.camera,Re=U[A%U.length];xe.getWorldDirection(le);const De=Math.atan2(le.x,-le.z)/Kl,He=Math.min(115,ye*48),Je=Ce.copy(xe.position).sub(H).length()*1.9;n.skyPoint(De+Re.x*He*.78,Re.el,Je,pe.position),pe.quaternion.copy(xe.quaternion);const Ut=2*Je*Math.tan(xe.fov*Kl/2),it=(Re.el-1.5)/96*Ut;pe.scale.set(it,it,it),_e.uPower.value=2.5+13*fe,pe.visible=!0}else pe.visible=!1;K=fe},dispose(){q.dispose(),ne.dispose(),he.dispose(),Ue.dispose()}}}const l_=Object.freeze(Object.defineProperty({__proto__:null,buildRain:a_},Symbol.toStringTag,{value:"Module"})),sh=n=>typeof n=="number"&&Number.isFinite(n),c_=`
attribute vec3 aA;
attribute vec3 aB;
attribute vec3 aN;
attribute vec4 aParam; // x = meia largura (m), y = intensidade, z = tipo (0 poça, 1 halo), w = grupo de LED
attribute vec3 aTint;
uniform float uLedNight;
uniform vec4 uLedBoost;
uniform float uDim;
varying vec3 vLocal;   // x = ao longo do segmento (m, a partir de A), y = através (m), z = comprimento
varying vec4 vInfo;    // x = meia largura, y = intensidade final, z = tipo
varying vec3 vTint;
void main() {
  vec3 ax = aB - aA;
  float len = length(ax);
  vec3 mid = 0.5 * (aA + aB);
  vec3 toCam = normalize(cameraPosition - mid);
  bool bill = dot(aN, aN) < 0.01;
  vec3 dir;
  vec3 side;
  vec3 push = vec3(0.0);
  if (bill) {
    dir = len > 1.0e-4 ? ax / len : normalize(cross(vec3(0.0, 1.0, 0.0), toCam) + vec3(1.0e-5, 0.0, 0.0));
    side = normalize(cross(dir, toCam));
    // um passo em direção à câmera: o halo não fica cortado pela parede em que a fita está
    push = toCam * min(0.28, aParam.x);
  } else {
    vec3 ref = abs(aN.y) > 0.9 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
    dir = len > 1.0e-4 ? ax / len : normalize(cross(aN, ref));
    side = normalize(cross(aN, dir));
  }
  float hw = aParam.x;
  float along = uv.x * (len + 2.0 * hw) - hw;
  float across = (uv.y - 0.5) * 2.0 * hw;
  vec3 world = aA + dir * along + side * across + push;
  float boost = aParam.w < 0.5 ? uLedBoost.x : aParam.w < 1.5 ? uLedBoost.y : aParam.w < 2.5 ? uLedBoost.z : uLedBoost.w;
  float power = aParam.y * uLedNight * uDim * min(boost, 1.6);
  if (power < 0.002) world = vec3(0.0, -4000.0, 0.0);
  vLocal = vec3(along, across, len);
  vInfo = vec4(hw, power, aParam.z, 0.0);
  vTint = aTint;
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}
`,u_=`
uniform vec3 uLedColor;
varying vec3 vLocal;
varying vec4 vInfo;
varying vec3 vTint;
void main() {
  // distância à "espinha" da cápsula, 0 no eixo e 1 na borda
  float dx = vLocal.x - clamp(vLocal.x, 0.0, vLocal.z);
  float d = length(vec2(dx, vLocal.y)) / vInfo.x;
  float k = max(1.0 - d, 0.0);
  float f = vInfo.z < 0.5
    ? k * k * (0.55 + 0.45 * k)                // poça: larga e macia
    : k * k * k * 0.55 + exp(-d * d * 42.0);   // halo: miolo vivo + saia
  float a = f * vInfo.y;
  if (a < 0.0015) discard;
  gl_FragColor = vec4(uLedColor * vTint * a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function h_(n){const{anchors:e,uniforms:t}=n,i=n.tierCfg||{},o=new Gt;o.name="glow";const s=n.lot,r=sh(e.groundY)?e.groundY:0,a=[0,1,0],l=[0,0,0],c=[1,1,1],u=[1,.86,.66],h=[],f=[],d=(I,k,X,te,ie,J,re,ne,me)=>{I.push({a:k,b:X,n:te,halfWidth:ie,power:J,kind:re,ledGroup:ne,tint:me||c})},v=I=>[I.x,I.y,I.z],g=I=>I&&I.isVector3,m=Array.isArray(e.gardenSpots)?e.gardenSpots.filter(g):[];for(const I of m){const k=[I.x,r+.004,I.z];d(h,k,k,a,.62,.3,0,3,u);const X=[I.x,I.y+.02,I.z];d(f,X,X,l,.2,.85,1,3)}const p=Array.isArray(e.stepSlabs)?e.stepSlabs:[],S=new z,_=new z,M=new z,E=new z;if(s&&s.toLocal&&s.toWorld)for(const I of p){if(!I||!g(I.min)||!g(I.max))continue;s.toLocal(I.min,S),s.toLocal(I.max,_);const k=Math.min(S.x,_.x),X=Math.max(S.x,_.x),te=Math.min(S.z,_.z),ie=Math.max(S.z,_.z),J=Math.min(S.y,_.y)-.02,re=[[k,te+.15,k,ie,-1,0],[k,ie,X,ie,0,1],[X,ie,X,te+.15,1,0]];for(const ne of re)s.toWorld(ne[0]+ne[4]*.16,r+.004,ne[1]+ne[5]*.16,M),s.toWorld(ne[2]+ne[4]*.16,r+.004,ne[3]+ne[5]*.16,E),d(h,v(M),v(E),a,.6,.2,0,2,u),s.toWorld(ne[0],J,ne[1],M),s.toWorld(ne[2],J,ne[3],E),d(f,v(M),v(E),l,.17,.5,1,2)}const w=e.coinPad&&g(e.coinPad.centre)?e.coinPad:g(e.coinTray)?{centre:e.coinTray,radius:.5}:null;if(w){const I=sh(w.radius)?w.radius:.5,k=w.centre,X=[k.x,k.y+.006,k.z];d(h,X,X,a,I*1.5,.34,0,3,u);const te=[k.x,r+.125,k.z];d(h,te,te,a,I*2.6,.12,0,3,u);const ie=[k.x,k.y+.3,k.z];d(f,ie,ie,l,I*1.5,.16,1,3,u)}const T=Array.isArray(e.ledLines)?e.ledLines:[];for(const I of T)Array.isArray(I)&&g(I[0])&&g(I[1])&&d(f,v(I[0]),v(I[1]),l,.2,.55,1,1);const b=Array.isArray(e.ledFrame)?e.ledFrame.filter(g):[];for(let I=0;I+1<b.length;I++)d(f,v(b[I]),v(b[I+1]),l,.24,.55,1,0);const y=Array.isArray(e.carportSpots)?e.carportSpots.filter(g):[];for(const I of y){const k=[I.x,I.y-.03,I.z];d(f,k,k,l,.2,.7,1,3)}const x=Array.isArray(e.sconces)?e.sconces.filter(g):[];for(const I of x)d(f,v(I),v(I),l,.2,.5,1,3);const C=Array.isArray(e.windows)?e.windows:[];for(const I of C){if(!I||!g(I.centre)||!Array.isArray(I.size))continue;const k=g(I.normal)?I.normal:e.frontDir&&g(e.frontDir)?e.frontDir:null;if(!k)continue;const X=Math.max(0,(I.size[1]-I.size[0])/2),te=.12,ie=[I.centre.x+k.x*te,I.centre.y-X,I.centre.z+k.z*te],J=[I.centre.x+k.x*te,I.centre.y+X,I.centre.z+k.z*te];d(f,ie,J,[k.x,k.y,k.z],I.size[0]*.95,.16,0,3,u)}const O=h.concat(f),N=O.length,F=new Float32Array(Math.max(1,N)*3),j=new Float32Array(Math.max(1,N)*3),L=new Float32Array(Math.max(1,N)*3),q=new Float32Array(Math.max(1,N)*4),R=new Float32Array(Math.max(1,N)*3);for(let I=0;I<N;I++){const k=O[I];F.set(k.a,I*3),j.set(k.b,I*3),L.set(k.n,I*3),q.set([k.halfWidth,k.power,k.kind,k.ledGroup],I*4),R.set(k.tint,I*3)}const H=new sa;H.setAttribute("position",new Ye([0,0,0,1,0,0,1,1,0,0,1,0],3)),H.setAttribute("uv",new Ye([0,0,1,0,1,1,0,1],2)),H.setIndex([0,1,2,0,2,3]),H.setAttribute("aA",new hn(F,3)),H.setAttribute("aB",new hn(j,3)),H.setAttribute("aN",new hn(L,3)),H.setAttribute("aParam",new hn(q,4)),H.setAttribute("aTint",new hn(R,3));let Y=i.bloom!==!1&&i.hdr!==!1&&n.tier!=="low";const V=()=>{H.instanceCount=h.length+(Y?0:f.length)};V();const $={uLedNight:t.uLedNight||t.uLights||{value:0},uLedColor:t.uLedColor||{value:new Te(ts[0],ts[1],ts[2])},uLedBoost:t.uLedBoost||{value:new $e(1,1,1,1)},uDim:{value:1}},se=new kt({name:"hero-glow",uniforms:$,vertexShader:c_,fragmentShader:u_,transparent:!0,blending:wi,depthWrite:!1,side:Yt,fog:!1}),B=new ut(H,se);return B.name="glow-sprites",B.frustumCulled=!1,B.renderOrder=3,B.visible=!1,o.add(B),{object:o,info:{pools:h.length,halos:f.length},update(){const I=$.uLedNight.value,k=t.uHouseClay?t.uHouseClay.value:t.uClay?t.uClay.value:0;$.uDim.value=1-.85*k,B.visible=N>0&&H.instanceCount>0&&I>.004},setBloom(I){Y=!!I,V(),n.requestRender&&n.requestRender()},dispose(){H.dispose(),se.dispose()}}}const f_=Object.freeze(Object.defineProperty({__proto__:null,buildGlow:h_},Symbol.toStringTag,{value:"Module"})),uo=.46,vn=.64,Zn=.17,rh=n=>!!n&&n.isVector3===!0;function d_(n,e){const t=n.pos,i=n.nor,o=(s,r,a,l)=>{for(let c=0;c<r;c++){const u=s[a*r+c];s[a*r+c]=s[l*r+c],s[l*r+c]=u}};for(let s=e;s+2<n.vertexCount;s+=3){const r=t[s*3],a=t[s*3+1],l=t[s*3+2],c=t[s*3+3]-r,u=t[s*3+4]-a,h=t[s*3+5]-l,f=t[s*3+6]-r,d=t[s*3+7]-a,v=t[s*3+8]-l,g=u*v-h*d,m=h*f-c*v,p=c*d-u*f,S=i[s*3]+i[s*3+3]+i[s*3+6],_=i[s*3+1]+i[s*3+4]+i[s*3+7],M=i[s*3+2]+i[s*3+5]+i[s*3+8];g*S+m*_+p*M>=0||(o(n.pos,3,s+1,s+2),o(n.nor,3,s+1,s+2),o(n.col,3,s+1,s+2),o(n.uv,2,s+1,s+2),o(n.aux,4,s+1,s+2))}}function p_(n){const e=new Gt;e.name="inverter";const t=n.anchors||{},i=n.lot;if(!rh(t.inverter))return{object:e,update(){},setTheme(){},dispose(){}};const o=rh(t.inverterNormal)?t.inverterNormal.clone():i&&i.rightDir?i.rightDir.clone():new z(1,0,0);o.y=0,o.lengthSq()<1e-6&&o.set(1,0,0),o.normalize();const s=new z(0,1,0),r=new z().crossVectors(s,o).normalize();e.position.copy(t.inverter),e.quaternion.setFromRotationMatrix(new gt().makeBasis(r,s,o));const a=typeof t.groundY=="number"?t.groundY:0,l=Math.max(.3,Math.min(2.2,t.inverter.y-a-.12)),c=1.05,u=new aa,h=15659249,f=3159355,d=10133670;u.box(0,0,.008,uo+.05,vn+.05,.016,8225674),u.box(0,.02,.016+(Zn-.016)/2,uo,vn-.04,Zn-.016,h,{bottom:.86}),u.box(0,-vn/2+.11,Zn+.004,uo-.05,.2,.012,f),u.box(0,vn/2-.045,Zn+.003,uo-.05,.03,.008,f);for(let x=0;x<5;x++){const C=-.1+x*.075;u.box(-uo/2-.012,C,Zn*.5,.024,.03,Zn*.6,d),u.box(uo/2+.012,C,Zn*.5,.024,.03,Zn*.6,d)}const v=Zn+.002;u.box(0,.1,v,uo-.07,.3,.006,1382428);const g=.17,m=.04,p=.014,S=-.085,_=.1-(5*m+4*p)/2+m/2;for(let x=0;x<5;x++)u.box(S,_+x*(m+p),v+.006,g,m,.006,1911330,{aux:[x+1,0,0,0]});{const F=v+.007,j=20,L=(q,R)=>new z(.105+Math.cos(R)*q,.17+Math.sin(R)*q,F);for(let q=0;q<j;q++){const R=q/j*Math.PI*2,H=(q+1)/j*Math.PI*2;u.quad(L(.036,R),L(.058,R),L(.058,H),L(.036,H),1451563,{aux:[7,0,0,0]})}u.box(.105,.03,v+.006,.05,.05,.006,2757652,{aux:[6,0,0,0]})}const M=(x,C,O)=>new z(x,C,O);u.tube(M(.12,-vn/2+.11,Zn+.01),M(.12,-vn/2+.11,Zn+.05),.04,.034,12,13124395,{smooth:!0}),u.tube(M(-.12,-vn/2-.05,.05),M(-.12,-vn/2,.05),.03,.03,8,f,{smooth:!0}),u.tube(M(.02,-vn/2-.05,.05),M(.02,-vn/2,.05),.03,.03,8,f,{smooth:!0}),u.tube(M(-.12,-vn/2-l,.05),M(-.12,-vn/2-.04,.05),.019,.019,8,d,{smooth:!0,caps:!1}),u.tube(M(.1,vn/2-.02,.05),M(.1,vn/2+c,.05),.019,.019,8,d,{smooth:!0,caps:!1}),u.box(.1,vn/2+.03,.045,.07,.05,.07,f);const E={uInv:{value:new $e(0,0,0,0)}},w=Xi(n.uniforms,{roughness:.55,metalness:.05},{key:"inverter",uniforms:E,fragmentPars:"uniform vec4 uInv;",color:"diffuseColor.rgb = heroGrey(diffuseColor.rgb, uGrey * step(vAux.x, 0.5));",emissive:`
if (vAux.x > 0.5) {
  if (vAux.x < 5.5) {
    float on = step(vAux.x - 0.5, uInv.x);
    totalEmissiveRadiance += mix(vec3(0.004, 0.012, 0.007), vec3(0.12, 1.0, 0.3) * uInv.y, on);
  } else if (vAux.x < 6.5) {
    totalEmissiveRadiance += vec3(1.0, 0.07, 0.04) * uInv.z;
  } else {
    totalEmissiveRadiance += vec3(0.3, 0.85, 1.0) * uInv.w;
  }
}`});d_(u,0);const T=new ut(u.build(),w);T.name="inverter-body",T.castShadow=!0,T.receiveShadow=!0,e.add(T);let b=0,y=!0;return{object:e,update(x,C,O){const N=n.motion||"full",F=x?x.status:"no_data",j=F==="generating",L=At(x&&x.share?x.share:0),q=j&&L>.001?Math.ceil(L*5-1e-6):0,R=q>0?1:0;b=y||N!=="full"||!(O>0)?R:ei(b,R,.25,O),y=!1;let H=0;F==="collector_down"&&(H=N==="full"?C*1.15%1<.55?6:.25:6);const Y=x?x.sampleAgeMin:null,V=Y==null||F==="no_data"?0:1-At(Y/30);let $=V*2;if(N==="full"&&V>0){const se=C*.8%1,B=Math.exp(-se*se*90),I=Math.exp(-(se-.22)*(se-.22)*140);$=V*(1.2+2.6*Math.max(B,I*.7))}E.uInv.value.set(q,2.6*b,H,$)},setTheme(){},dispose(){T.geometry.dispose(),w.dispose()}}}const m_=Object.freeze(Object.defineProperty({__proto__:null,buildInverter:p_},Symbol.toStringTag,{value:"Module"})),Bt=.28,nn=.095,vi=.013,Ls=.595,xo=5,pf=16,ho=pf*xo,ah=12*xo,ol=.05,g_=.46,v_=.075,x_=.95,lh=1.5,__=30,sl=14855749,Ur=13605430,M_=13883098,y_=n=>!!n&&n.isVector3===!0;function mf(n,e){const t=n.pos,i=n.nor,o=(s,r,a,l)=>{for(let c=0;c<r;c++){const u=s[a*r+c];s[a*r+c]=s[l*r+c],s[l*r+c]=u}};for(let s=e;s+2<n.vertexCount;s+=3){const r=t[s*3],a=t[s*3+1],l=t[s*3+2],c=t[s*3+3]-r,u=t[s*3+4]-a,h=t[s*3+5]-l,f=t[s*3+6]-r,d=t[s*3+7]-a,v=t[s*3+8]-l,g=u*v-h*d,m=h*f-c*v,p=c*d-u*f,S=i[s*3]+i[s*3+3]+i[s*3+6],_=i[s*3+1]+i[s*3+4]+i[s*3+7],M=i[s*3+2]+i[s*3+5]+i[s*3+8];g*S+m*_+p*M>=0||(o(n.pos,3,s+1,s+2),o(n.nor,3,s+1,s+2),o(n.col,3,s+1,s+2),o(n.uv,2,s+1,s+2),o(n.aux,4,s+1,s+2))}}function S_(){const n=Ls/2,e=Ls*Math.sqrt(3)/6,t=[];for(let o=-5;o<=5;o++)for(let s=-5;s<=5;s++){const r=o*Ls+s*Ls*.5-n,a=s*Ls*Math.sqrt(3)*.5-e;t.push({x:r,z:-a,d:Math.hypot(r,a)})}const i=o=>-o.x*.55+o.z*.83;return t.sort((o,s)=>Math.abs(o.d-s.d)>1e-4?o.d-s.d:i(o)-i(s)),t.slice(0,pf)}function b_(n){const e=new aa,t=(a,l,c)=>new z(Math.cos(c)*a,l,Math.sin(c)*a),i=a=>new z(0,a,0),o=[0,1,0,0],s=[1,0,0,0];e.tube(i(0),i(vi),Bt-vi,Bt,n,Ur,{smooth:!0,caps:!1,aux:o}),e.tube(i(vi),i(nn-vi),Bt,Bt,n,Ur,{smooth:!0,caps:!1,aux:o}),e.tube(i(nn-vi),i(nn),Bt,Bt-vi,n,sl,{smooth:!0,caps:!1,aux:[0,0,0,0]});const r=[[Bt-vi,nn,Bt*.9,nn,sl],[Bt*.9,nn,Bt*.875,nn-.007,Ur],[Bt*.875,nn-.007,Bt*.63,nn-.007,sl],[Bt*.63,nn-.007,Bt*.6,nn-.002,11449016],[Bt*.6,nn-.002,0,nn-.002,M_]];for(let a=0;a<n;a++){const l=a/n*Math.PI*2,c=(a+1)/n*Math.PI*2;for(const[u,h,f,d,v]of r)f>1e-5?e.quad(t(f,d,l),t(f,d,c),t(u,h,c),t(u,h,l),v,{aux:s}):e.tri(i(d),t(u,h,c),t(u,h,l),v,{aux:s});e.tri(i(0),t(Bt-vi,0,l),t(Bt-vi,0,c),Ur)}return mf(e,0),e.build()}const w_=`
uniform vec4 uBurst; // idade da faísca (s; < 0 = inativa), duração, luzes da casa, altura do canvas (px CSS)
attribute vec4 aSeed; // direção xyz (lote) e atraso
attribute vec3 aCorner; // canto do quad (x, y) e tipo (0 = faísca, 1 = poça de luz)
varying vec2 vUv;
varying vec2 vKind; // tipo, intensidade
void main() {
  vUv = aCorner.xy;
  if (aCorner.z > 0.5) {
    // poça de luz no chão em volta do balizador
    vKind = vec2(1.0, uBurst.z);
    vec3 p = position + vec3(aCorner.x, 0.0, aCorner.y) * aSeed.w;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    if (uBurst.z < 0.003) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
  float age = uBurst.x - aSeed.w;
  float k = clamp(age / uBurst.y, 0.0, 1.0);
  float alive = step(0.0, age) * step(age, uBurst.y) * step(0.0, uBurst.x);
  vec3 p = position + aSeed.xyz * (1.9 * age) * (1.0 - 0.35 * k);
  p.y -= 1.9 * age * age;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float pxWorld = 2.0 * max(0.1, -mv.z) / (projectionMatrix[1][1] * max(uBurst.w, 1.0));
  float size = max(0.17, pxWorld * 5.0) * (1.0 - k * k) * (0.6 + 0.4 * sin(age * 21.0 + aSeed.w * 40.0));
  mv.xy += aCorner.xy * size;
  gl_Position = projectionMatrix * mv;
  if (alive < 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  vKind = vec2(0.0, (1.0 - k) * alive);
}
`,E_=`
uniform vec3 uWarm;
varying vec2 vUv;
varying vec2 vKind;
void main() {
  float r2 = dot(vUv, vUv);
  vec3 col;
  if (vKind.x > 0.5) {
    float f = max(0.0, 1.0 - r2);
    col = uWarm * (f * f * 0.42 * vKind.y);
  } else {
    float core = exp(-r2 * 14.0);
    float star = exp(-abs(vUv.x) * 16.0) * exp(-abs(vUv.y) * 2.6) + exp(-abs(vUv.y) * 16.0) * exp(-abs(vUv.x) * 2.6);
    col = (vec3(1.0, 0.8, 0.36) * (core * 5.0 + star * 3.2) + vec3(1.0) * core * 2.0) * vKind.y * max(0.0, 1.0 - r2);
  }
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function T_(n){const e=new Gt;e.name="coins";const t=n.anchors||{},i=n.lot;if(!y_(t.coinTray)||!i)return{object:e,update(){},setTheme(){},dispose(){}};const o=n.tier==="low",s=n.uniforms,r=typeof n.makeRng=="function"?n.makeRng("coins"):n.rng||(()=>.5),a=new gt().makeBasis(i.rightDir,new z(0,1,0),i.frontDir);e.position.copy(t.coinTray),e.quaternion.setFromRotationMatrix(a),e.updateMatrixWorld(!0);const l=S_(),c=t.coinPad&&typeof t.coinPad.radius=="number"?t.coinPad.radius:.5,u=new z(-(c+.3)*.82,0,-(c+.3)*.58),h=.74,d=new z(u.x,h-.06,u.z).clone().applyMatrix4(e.matrixWorld),v={uLamp:{value:new $e(d.x,d.y,d.z,1)},uLampColor:{value:new Te(1,.66,.34)},uGhost:{value:new $e(0,0,0,0)}},g=`
uniform vec4 uLamp;
uniform vec3 uLampColor;
varying vec3 vWPos;
varying vec3 vWNor;
vec3 heroLamp(vec3 albedo, float base) {
  vec3 ld = uLamp.xyz - vWPos;
  float d2 = dot(ld, ld);
  float lam = max(dot(normalize(vWNor), ld * inversesqrt(max(d2, 1e-4))), 0.0);
  return albedo * uLampColor * (uLights * uLamp.w * (base + (1.0 - base) * lam) / (1.0 + d2 * 0.9));
}`,m=`
{
  vec4 hw = vec4(transformed, 1.0);
  vec3 hn = objectNormal;
  #ifdef USE_INSTANCING
  hw = instanceMatrix * hw;
  hn = mat3(instanceMatrix) * hn;
  #endif
  vWPos = (modelMatrix * hw).xyz;
  vWNor = normalize(mat3(modelMatrix) * hn);
}`,p=Xi(s,{roughness:.3,metalness:.82,envMapIntensity:1.25},{key:"coins",clay:!1,uniforms:{uLamp:v.uLamp,uLampColor:v.uLampColor},vertexPars:`varying vec3 vWPos;
varying vec3 vWNor;`,vertex:m,fragmentPars:g,color:`
{
  vec2 q = vHPos.xz / ${Bt.toFixed(3)};
  float rr = length(q);
  if (vAux.x > 0.5) {
    // "1" cunhado no miolo (o topo do numeral aponta para o fundo do lote) e estrias no anel
    vec2 g = vec2(q.x, -q.y);
    float bar = step(abs(g.x - 0.02), 0.075) * step(abs(g.y), 0.33);
    float foot = step(abs(g.x - 0.02), 0.2) * step(abs(g.y + 0.3), 0.045);
    vec2 fa = g - vec2(-0.17, 0.14);
    vec2 fd = normalize(vec2(0.19, 0.19));
    float ft = clamp(dot(fa, fd), 0.0, 0.27);
    float flag = step(length(fa - fd * ft), 0.055);
    float one = max(max(bar, foot), flag) * step(rr, 0.58);
    diffuseColor.rgb *= 1.0 - 0.5 * one;
    float ang = atan(q.y, q.x);
    float rays = smoothstep(0.55, 0.95, abs(sin(ang * 12.0))) * step(0.66, rr) * step(rr, 0.86);
    diffuseColor.rgb *= 1.0 - 0.16 * rays;
  }
  if (vAux.y > 0.5) {
    // serrilha da borda
    float ang = atan(q.y, q.x);
    diffuseColor.rgb *= 0.86 + 0.14 * step(0.0, sin(ang * 46.0));
  }
}`,rough:"roughnessFactor += vAux.y * 0.12;",emissive:"totalEmissiveRadiance += diffuseColor.rgb * (0.1 * uDay) + heroLamp(diffuseColor.rgb, 0.3) * 2.6;"}),S=b_(o?20:32),_=new ta(S,p,ho);_.name="coins-solid",_.count=0,_.castShadow=!0,_.receiveShadow=!0,_.frustumCulled=!1,_.instanceMatrix.setUsage(zh),e.add(_);const M=new Float32Array(ho*3);for(let X=0;X<ho;X++)M[X*3]=(r()-.5)*.02,M[X*3+1]=(r()-.5)*.02,M[X*3+2]=(r()-.5)*.9;const E=new Float32Array(ho).fill(-1e9),w=new aa;{const X=o?16:28,te=Bt*.98,ie=Bt*.9,J=.0045,re=(ue,he,_e,Ue,pe)=>new z(ue+Math.cos(pe)*_e,Ue,he+Math.sin(pe)*_e);for(let ue=0;ue<ah;ue++){const he=l[Math.floor(ue/xo)],_e=ue%xo*nn+nn*.5,Ue=[ue+1,0,0,0];for(let pe=0;pe<X;pe++){const U=pe/X*Math.PI*2,A=(pe+1)/X*Math.PI*2;w.quad(re(he.x,he.z,ie,_e+J,U),re(he.x,he.z,ie,_e+J,A),re(he.x,he.z,te,_e+J,A),re(he.x,he.z,te,_e+J,U),16777215,{aux:Ue}),w.quad(re(he.x,he.z,te,_e-J,U),re(he.x,he.z,te,_e+J,U),re(he.x,he.z,te,_e+J,A),re(he.x,he.z,te,_e-J,A),16777215,{aux:Ue})}}const ne=u.x,me=u.z,P=ue=>new z(ne,ue,me),de=2829875;w.tube(P(-.05),P(.03),.06,.05,10,de,{smooth:!0}),w.tube(P(.03),P(h-.12),.022,.022,8,de,{smooth:!0,caps:!1}),w.tube(P(h-.12),P(h-.02),.05,.05,12,16773590,{smooth:!0,caps:!1,aux:[0,1,0,0]}),w.tube(P(h-.02),P(h+.012),.085,.07,12,de,{smooth:!0}),w.tube(P(h-.135),P(h-.12),.055,.055,12,de,{smooth:!0})}const T=Xi(s,{roughness:.7,metalness:0},{key:"coins-ghost",clay:!1,uniforms:{uGhost:v.uGhost,uLamp:v.uLamp,uLampColor:v.uLampColor},vertexPars:`uniform vec4 uGhost;
varying vec3 vWPos;
varying vec3 vWNor;`,vertex:`
if (aux.x > 0.5) {
  float gi = aux.x - 1.0;
  // some quando a vaga já tem moeda cheia ou está além do dia normal
  float show = step(uGhost.x - 0.5, gi) * step(gi, uGhost.y - 0.5);
  transformed *= show;
}
${m}`,fragmentPars:`uniform vec4 uGhost;
`+g,color:`
float ghostDue = 0.0;
if (vAux.x > 0.5) {
  ghostDue = step(vAux.x - 0.5, uGhost.z);
  diffuseColor.rgb = mix(vec3(0.6, 0.58, 0.52), vec3(1.0, 0.8, 0.42), ghostDue);
}`,emissive:`
if (vAux.x > 0.5) {
  totalEmissiveRadiance += diffuseColor.rgb * (mix(0.02, 0.22, ghostDue) * (0.35 + 0.65 * uDay)) + heroLamp(diffuseColor.rgb, 0.45) * mix(0.9, 2.2, ghostDue);
} else if (vAux.y > 0.5) {
  totalEmissiveRadiance += vec3(1.0, 0.7, 0.4) * (7.0 * uLights);
}`});mf(w,0);const b=new ut(w.build(),T);b.name="coins-ghost",b.castShadow=!1,b.receiveShadow=!0,b.frustumCulled=!1,e.add(b);const y=new Dt;{const X=[],te=[],ie=[],J=[],re=(ne,me,P)=>{const de=X.length/3;for(const[ue,he]of[[-1,-1],[1,-1],[1,1],[-1,1]])X.push(ne[0],ne[1],ne[2]),te.push(me[0],me[1],me[2],me[3]),ie.push(ue,he,P);J.push(de,de+1,de+2,de,de+2,de+3)};re([u.x*.45,.02,u.z*.45],[0,0,0,1.9],1);for(let ne=0;ne<__;ne++){const me=r()*Math.PI*2,P=.9+r()*1.1,de=.35+r()*.75;re([(r()-.5)*.5,.3+r()*.2,(r()-.5)*.5],[Math.cos(me)*de,P,Math.sin(me)*de,r()*.35],0)}y.setAttribute("position",new Ye(X,3)),y.setAttribute("aSeed",new Ye(te,4)),y.setAttribute("aCorner",new Ye(ie,3)),y.setIndex(J)}const x={uBurst:{value:new $e(-1,lh,0,600)},uWarm:{value:new Te(1,.62,.3)}},C=new kt({name:"hero-coins-fx",uniforms:x,vertexShader:w_,fragmentShader:E_,transparent:!0,blending:wi,depthWrite:!1,depthTest:!0,side:Yt,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),O=new ut(y,C);O.name="coins-fx",O.frustumCulled=!1,O.renderOrder=5,O.visible=!1,e.add(O);const N=new gt,F=new hi,j=new z,L=new z,q=new z(0,1,0);let R=0,H=!0,Y=-1,V=0,$=!1,se=-1,B=0,I=0;function k(X){const te=Math.floor(X+1e-4),ie=X-te,J=Math.min(ho,te+(ie>ol?1:0));$=!1;for(let re=0;re<J;re++){const ne=l[Math.floor(re/xo)];let P=re%xo*nn,de=re===te?Math.max(ie,ol):1,ue=1;const he=(R-E[re])/g_;if(he<1)if($=!0,he<=0)ue=0;else{const _e=he<.72?1-he/.72*(he/.72):.07*Math.sin((he-.72)/.28*Math.PI);P+=_e*x_}j.set(ne.x+M[re*3],P,ne.z+M[re*3+1]),F.setFromAxisAngle(q,M[re*3+2]),L.set(ue,ue*de,ue),N.compose(j,F,L),_.setMatrixAt(re,N)}return _.count=J,_.visible=J>0,_.instanceMatrix.needsUpdate=!0,J}return{object:e,layout:{piles:l,coinRadius:Bt,coinThickness:nn,perPile:xo},update(X,te,ie){const J=n.env,re=n.motion||"full",ne=ie>0?ie:0;R+=ne;const me=!X||X.status==="no_data",P=me||!(X.reaisToday>0)?0:X.reaisToday,de=Math.min(ho,P),ue=me||!(X.reaisTypical>0)?0:X.reaisTypical,he=me||!(X.reaisPace>0)?0:Math.min(X.reaisPace,ue),_e=!H&&re==="full"&&ne>0&&X.live!==!1;if(v.uGhost.value.set(Math.floor(de+1e-4),Math.min(ah,Math.ceil(ue-.02)),he,0),de!==Y||$){const pe=Math.floor(de+1e-4),U=Math.min(ho,pe+(de-pe>ol?1:0));if(U>V)for(let A=V;A<U;A++)E[A]=_e?R+(A-V)*v_:-1e9;else if(!_e)for(let A=0;A<U;A++)E[A]=-1e9;V=k(de),Y=de,n.requestShadowUpdate&&n.requestShadowUpdate(),$&&n.requestRender&&n.requestRender()}_e&&ue>0&&I>0&&B<I&&P>=ue&&(se=0),B=P,I=ue,se>=0&&(se+=ne,se>lh+.4||re!=="full"?se=-1:n.requestRender&&n.requestRender());const Ue=J?J.lights:0;x.uBurst.value.x=se,x.uBurst.value.z=Ue,O.visible=se>=0||Ue>.003,H=!1},setTheme(){},resize(X,te){te>0&&(x.uBurst.value.w=te)},dispose(){S.dispose(),p.dispose(),b.geometry.dispose(),T.dispose(),y.dispose(),C.dispose(),_.dispose()}}}const A_=Object.freeze(Object.defineProperty({__proto__:null,buildCoins:T_},Symbol.toStringTag,{value:"Module"})),Ir=31,ch=.46,Kn=.03,C_=.05,uh=n=>!!n&&n.isVector3===!0;function R_(n,e){const t=n.pos,i=n.nor,o=(s,r,a,l)=>{for(let c=0;c<r;c++){const u=s[a*r+c];s[a*r+c]=s[l*r+c],s[l*r+c]=u}};for(let s=e;s+2<n.vertexCount;s+=3){const r=t[s*3],a=t[s*3+1],l=t[s*3+2],c=t[s*3+3]-r,u=t[s*3+4]-a,h=t[s*3+5]-l,f=t[s*3+6]-r,d=t[s*3+7]-a,v=t[s*3+8]-l,g=u*v-h*d,m=h*f-c*v,p=c*d-u*f,S=i[s*3]+i[s*3+3]+i[s*3+6],_=i[s*3+1]+i[s*3+4]+i[s*3+7],M=i[s*3+2]+i[s*3+5]+i[s*3+8];g*S+m*_+p*M>=0||(o(n.pos,3,s+1,s+2),o(n.nor,3,s+1,s+2),o(n.col,3,s+1,s+2),o(n.uv,2,s+1,s+2),o(n.aux,4,s+1,s+2))}}const hh=`
attribute vec4 aDay; // altura (m), hoje, futuro, sem dado
varying vec4 vDay;
`,fh=`
vDay = aDay;
if (aux.x > 0.5 && aux.x < 1.5) {
  // coluna: geometria de altura 1 a partir do topo do ladrilho
  float h = aDay.x;
  transformed.y = ${Kn.toFixed(3)} + (transformed.y - ${Kn.toFixed(3)}) * h;
  transformed *= step(0.004, h);
} else if (aux.x > 1.5) {
  transformed *= step(0.5, aDay.w);
} else {
  transformed.xz *= 1.0 + 0.32 * aDay.y;
  transformed.y *= 1.0 + 0.5 * aDay.y;
}
`;function P_(n){const e=new Gt;e.name="monthwalk";const i=(n.anchors||{}).sidewalk;if(!i||!uh(i.from)||!uh(i.to))return{object:e,update(){},setTheme(){},dispose(){}};const o=n.tier==="low",s=new z().subVectors(i.to,i.from),r=s.length();if(r<.5)return{object:e,update(){},setTheme(){},dispose(){}};s.multiplyScalar(1/r);const a=new z(0,1,0),l=new z().crossVectors(s,a).normalize(),c=new hi().setFromRotationMatrix(new gt().makeBasis(s,a,l)),u=r/Ir,h=Math.min(.3,u*.84),f=h*.42,d=new aa;d.box(0,Kn/2,0,h,Kn,h,14276301,{skip:"b"});const g=o?10:16,m=O=>new z(0,O,0);d.tube(m(Kn),m(Kn+1),f,f,g,14855749,{smooth:!0,caps:!1,aux:[1,0,0,0]});for(let O=0;O<g;O++){const N=O/g*Math.PI*2,F=(O+1)/g*Math.PI*2;d.tri(m(Kn+1),new z(Math.cos(F)*f,Kn+1,Math.sin(F)*f),new z(Math.cos(N)*f,Kn+1,Math.sin(N)*f),14855749,{aux:[1,1,0,0]})}for(let O=0;O<8;O++){const N=(O+.5)/8*Math.PI*2,F=h*.1;d.box(Math.cos(N)*f,Kn+.004,Math.sin(N)*f,F,.008,F,5659489,{skip:"b",aux:[2,0,0,0]})}R_(d,0);const p=d.build(),S=new hn(new Float32Array(Ir*4),4);S.setUsage(zh),p.setAttribute("aDay",S);const _=Xi(n.uniforms,{roughness:.42,metalness:0},{key:"monthwalk",clay:!1,vertexPars:hh,vertex:fh,fragmentPars:"varying vec4 vDay;",color:`
float mwCol = step(0.5, vAux.x) * step(vAux.x, 1.5);
if (mwCol > 0.5) {
  if (vAux.y > 0.5) {
    // tampa: moeda bimetálica vista de cima
    float rr = length(vHPos.xz) / ${f.toFixed(4)};
    diffuseColor.rgb = mix(vec3(0.74, 0.76, 0.79), diffuseColor.rgb, step(0.6, rr));
    diffuseColor.rgb *= 1.0 - 0.3 * step(0.56, rr) * step(rr, 0.64);
  } else {
    // lateral: uma risca por moeda empilhada
    float hh = (vHPos.y - ${Kn.toFixed(3)}) * vDay.x / ${C_.toFixed(3)};
    float line = smoothstep(0.0, 0.16, fract(hh)) * (1.0 - smoothstep(0.84, 1.0, fract(hh)));
    diffuseColor.rgb *= 0.62 + 0.38 * line;
  }
  diffuseColor.rgb *= 1.0 + 0.12 * vDay.y;
} else if (vAux.x < 0.5) {
  // ladrilho: futuro mais apagado, hoje dourado
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.7, 0.72, 0.76), vDay.z);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.78, 0.36, 0.05), vDay.y);
}`,rough:"roughnessFactor = mix(0.85, roughnessFactor, mwCol);",normal:"metalnessFactor = mix(0.0, 0.7, mwCol);",emissive:`
if (mwCol > 0.5) totalEmissiveRadiance += diffuseColor.rgb * (0.05 * uDay + 0.1 * uLights + vDay.y * (0.1 + 0.45 * uLights));
else if (vAux.x < 0.5) totalEmissiveRadiance += vec3(1.0, 0.62, 0.2) * (vDay.y * (0.12 + 2.9 * uLights)) + diffuseColor.rgb * (0.05 * uLights);`}),M=new tf({depthPacking:Ih});M.onBeforeCompile=O=>{O.vertexShader=O.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aux;
${hh}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${fh}`)},M.customProgramCacheKey=()=>"hero-monthwalk-depth";const E=new ta(p,_,Ir);E.name="monthwalk-days",E.count=0,E.castShadow=!0,E.receiveShadow=!0,E.customDepthMaterial=M,E.frustumCulled=!1,e.add(E);const w=new gt,T=new z,b=new z(1,1,1);let y=NaN,x=-1;function C(O){const N=Math.min(r/O,h/.84),F=(r-N*(O-1))/2;for(let j=0;j<O;j++)T.copy(i.from).addScaledVector(s,F+j*N),T.y+=.004,w.compose(T,c,b),E.setMatrixAt(j,w);E.count=O,E.instanceMatrix.needsUpdate=!0}return{object:e,layout:{tile:h,columnRadius:f,maxHeight:ch},update(O){const N=O&&Array.isArray(O.month)?O.month:null,F=N?Math.min(Ir,N.length):0,j=!O||O.status==="no_data",L=O&&O.reaisTypical>0?O.reaisTypical:0;let q=F*7.13+(j?.5:0)+L*.37,R=0;for(let V=0;V<F;V++){const $=N[V],se=$&&typeof $.reais=="number"&&$.reais>0?$.reais:0;se>R&&(R=se),q+=(V+1)*(se*1.618+($&&$.reais===null?.31:0)+($&&$.today?.77:0)+($&&$.future?.19:0))}if(q===y&&F===x)return;y=q,F!==x&&(C(F),x=F),E.visible=F>0;const H=ch/Math.max(R,L,1),Y=S.array;for(let V=0;V<F;V++){const $=N[V]||{},se=!!$.future,B=!j&&!se&&typeof $.reais=="number",I=!se&&!B;Y[V*4]=B?Math.max($.reais>0?.012:0,$.reais*H):0,Y[V*4+1]=$.today?1:0,Y[V*4+2]=se?1:0,Y[V*4+3]=I?1:0}S.needsUpdate=!0,n.requestShadowUpdate&&n.requestShadowUpdate(),n.requestRender&&n.requestRender()},setTheme(){},dispose(){p.dispose(),_.dispose(),M.dispose(),E.dispose()}}}const L_=Object.freeze(Object.defineProperty({__proto__:null,buildMonthWalk:P_},Symbol.toStringTag,{value:"Module"})),gf={orientationDeg:90,lot:{width:10,depth:20,street:3.2,garden:4.6,passage:1.05},tall:{width:4.2,height:5.7,depth:3.8,slabOverhang:.55,slabHeight:1.15,slabSide:.55,pier:.9},low:{width:4.6,height:3.7,depth:12},carport:{width:4.4,height:2.7,depth:5},window:{cols:2,rows:5,width:1.5,height:3.5,sill:.66,offset:.45},colors:{stucco:"#e6dfd2",stone:"#e9e0cf",stoneJoint:"#b0a797",frame:"#f4f4f1",door:"#5f2e20",concrete:"#c9c5bc",paver:"#9a9793",lawn:"#3f8f2f",mulch:"#63302a",pebble:"#f1efe9",led:"#ffcf96",glass:"#6f8796",roof:"#b9c0c4",neighbour:"#b4b0a8"},panels:{rows:2,cols:3,panel:[1.13,2.28],portrait:!0,tiltDeg:8,offset:[0,0],gap:.025,roof:"rear"},palm:{x:-3.35,z:1.55,height:3.5},camera:{azimuthDeg:-33,elevationDeg:25,fov:24,distScale:1}},D_=["rear","low","tall"],U_=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i;function rl(n){return n!==null&&typeof n=="object"&&!Array.isArray(n)}function dt(n,e,t,i){const o=typeof n=="string"&&n.trim()!==""?Number(n):n;return typeof o!="number"||!Number.isFinite(o)?e:Math.min(i,Math.max(t,o))}function Fr(n,e,t,i){return Math.round(dt(n,e,t,i))}function I_(n,e){return typeof n=="boolean"?n:e}function dh(n,e){if(typeof n=="number"&&Number.isFinite(n)&&n>=0&&n<=16777215)return"#"+Math.round(n).toString(16).padStart(6,"0");if(typeof n=="string"&&U_.test(n.trim())){let t=n.trim().toLowerCase();return t.length===4&&(t="#"+t[1]+t[1]+t[2]+t[2]+t[3]+t[3]),t}return e}function ph(n,e,t,i){return!Array.isArray(n)||n.length<2?[e[0],e[1]]:[dt(n[0],e[0],t,i),dt(n[1],e[1],t,i)]}function F_(n){return(n%360+360)%360}function vf(n){const e=gf,t=rl(n)?n:{},i=y=>rl(t[y])?t[y]:{},o={};o.orientationDeg=F_(dt(t.orientationDeg,e.orientationDeg,-3600,3600));const s=i("tall"),r={width:dt(s.width,e.tall.width,3,7),height:dt(s.height,e.tall.height,4,8),depth:dt(s.depth,e.tall.depth,2,9),slabOverhang:dt(s.slabOverhang,e.tall.slabOverhang,.25,1.4),slabHeight:dt(s.slabHeight,e.tall.slabHeight,.5,1.8),slabSide:dt(s.slabSide,e.tall.slabSide,0,1.2),pier:dt(s.pier,e.tall.pier,.4,1.4)};r.pier=Math.min(r.pier,r.width-2.2),r.slabHeight=Math.min(r.slabHeight,r.height-3.2);const a=i("low"),l={width:dt(a.width,e.low.width,3,8),height:dt(a.height,e.low.height,2.9,5),depth:dt(a.depth,e.low.depth,7,18)};l.height=Math.min(l.height,r.height-r.slabHeight-.3),r.depth=Math.min(r.depth,l.depth-3);const c=i("carport"),u={width:dt(c.width,e.carport.width,2.4,7.5),height:dt(c.height,e.carport.height,2.1,3.6),depth:dt(c.depth,e.carport.depth,3,8)};u.width=Math.min(u.width,l.width-.18),u.height=Math.min(u.height,l.height-.5),u.depth=Math.min(u.depth,l.depth-3);const h=i("lot"),f={width:dt(h.width,e.lot.width,8,24),depth:dt(h.depth,e.lot.depth,14,40),street:dt(h.street,e.lot.street,1.5,6),garden:dt(h.garden,e.lot.garden,3.6,8),passage:dt(h.passage,e.lot.passage,.8,2.5)};f.width=Math.max(f.width,f.passage+r.width+l.width+.15),f.depth=Math.max(f.depth,f.garden+l.depth+1.5);const d=i("window"),v=r.width-r.pier,g=r.height-r.slabHeight,m={cols:Fr(d.cols,e.window.cols,1,4),rows:Fr(d.rows,e.window.rows,1,8),width:dt(d.width,e.window.width,.6,3.2),height:dt(d.height,e.window.height,1,5),sill:dt(d.sill,e.window.sill,.3,1.4),offset:dt(d.offset,e.window.offset,.15,3)};m.width=Math.min(m.width,v-1.25),m.offset=Math.min(m.offset,v-m.width-1),m.height=Math.min(m.height,g-m.sill-.25);const p=i("colors"),S={};for(const y of Object.keys(e.colors))S[y]=dh(p[y],e.colors[y]);const _=i("panels"),M={rows:Fr(_.rows,e.panels.rows,1,6),cols:Fr(_.cols,e.panels.cols,1,10),panel:ph(_.panel,e.panels.panel,.5,2.6),portrait:I_(_.portrait,e.panels.portrait),tiltDeg:dt(_.tiltDeg,e.panels.tiltDeg,0,25),offset:ph(_.offset,e.panels.offset,-8,8),gap:dt(_.gap,e.panels.gap,.005,.2),roof:D_.includes(_.roof)?_.roof:e.panels.roof},E=i("palm"),w={x:dt(E.x,e.palm.x,-f.width/2+.6,f.width/2-.6),z:dt(E.z,e.palm.z,.6,f.garden-.5),height:dt(E.height,e.palm.height,1.5,7)},T=i("camera"),b={azimuthDeg:dt(T.azimuthDeg,e.camera.azimuthDeg,-180,180),elevationDeg:dt(T.elevationDeg,e.camera.elevationDeg,4,70),fov:dt(T.fov,e.camera.fov,10,55),distScale:dt(T.distScale,e.camera.distScale,.5,2.5)};if(o.lot=f,o.tall=r,o.low=l,o.carport=u,o.window=m,o.colors=S,o.panels=M,o.palm=w,o.camera=b,o.palette={},rl(t.palette))for(const y of Object.keys(t.palette).slice(0,80)){const x=dh(t.palette[y],null);x&&(o.palette[y]=x)}return o}function N_(){return vf(null)}function z_(n){try{return vf(n)}catch{return N_()}}const O_=Object.freeze(Object.defineProperty({__proto__:null,DEFAULT_HOUSE:gf,normalizeHouse:z_},Symbol.toStringTag,{value:"Module"})),mh={low:{big:256,mid:128,small:64},mid:{big:512,mid:256,small:128},high:{big:1024,mid:512,small:256}};function ni(n){let e=String(n||"#888888").replace("#","");e.length===3&&(e=e[0]+e[0]+e[1]+e[1]+e[2]+e[2]);const t=parseInt(e,16);return Number.isFinite(t)?[t>>16&255,t>>8&255,t&255]:[136,136,136]}const ca=n=>n<0?0:n>1?1:n,Sn=(n,e,t)=>{const i=ca((t-n)/(e-n));return i*i*(3-2*i)},st=n=>(n<0?0:n>255?255:n+.5)|0;function Hs(n,e){const t=new Float32Array(e*e);for(let i=0;i<t.length;i++)t[i]=n();return(i,o)=>{const s=Math.floor(i),r=Math.floor(o);let a=i-s,l=o-r;a=a*a*(3-2*a),l=l*l*(3-2*l);const c=(s%e+e)%e,u=(r%e+e)%e,h=(c+1)%e,f=(u+1)%e,d=t[u*e+c],v=t[u*e+h],g=t[f*e+c],m=t[f*e+h];return d+(v-d)*a+(g-d+(d-v-g+m)*a)*l}}function dn(n,e,t){const i=[];let o=e;for(let s=0;s<t;s++)i.push({fn:Hs(n,o),p:o}),o*=2;return(s,r)=>{let a=0,l=.5,c=0;for(let u=0;u<i.length;u++)a+=l*i[u].fn(s*i[u].p,r*i[u].p),c+=l,l*=.5;return a/c}}function _c(n,e,t,i){const o=e*t,s=new Float32Array(o),r=new Float32Array(o),a=new Float32Array(o*4);for(let l=0;l<o;l++)s[l]=.5+(n()-.5)*i,r[l]=.5+(n()-.5)*i,a[l*4]=n(),a[l*4+1]=n(),a[l*4+2]=n(),a[l*4+3]=n();return{gx:e,gy:t,ox:s,oy:r,rnd:a}}const Yo={id:0,f1:0,edge:0,dx:0,dy:0};function Mc(n,e,t,i,o){const{gx:s,gy:r,ox:a,oy:l}=n,c=Math.floor(e),u=Math.floor(t);let h=1e9,f=0,d=0,v=0;for(let m=-1;m<=1;m++){const p=u+m,S=(p%r+r)%r;for(let _=-1;_<=1;_++){const M=c+_,E=(M%s+s)%s,w=S*s+E,T=(M+a[w]-e)*i,b=(p+l[w]-t)*o,y=T*T+b*b;y<h&&(h=y,f=T,d=b,v=w)}}let g=1e9;for(let m=-2;m<=2;m++){const p=u+m,S=(p%r+r)%r;for(let _=-2;_<=2;_++){const M=c+_,E=(M%s+s)%s,w=S*s+E,T=(M+a[w]-e)*i,b=(p+l[w]-t)*o,y=T-f,x=b-d,C=y*y+x*x;if(C<1e-10)continue;const O=((f+T)*.5*y+(d+b)*.5*x)/Math.sqrt(C);O<g&&(g=O)}}return Yo.id=v,Yo.f1=Math.sqrt(h),Yo.edge=g,Yo.dx=f,Yo.dy=d,Yo}function B_(n,e,t,i){const o=new Uint8Array(e*e*4),s=i/(2*t);for(let r=0;r<e;r++){const a=(r+1)%e*e,l=(r+e-1)%e*e;for(let c=0;c<e;c++){const u=(c+1)%e,h=(c+e-1)%e,f=(n[r*e+u]-n[r*e+h])*s,d=(n[a+c]-n[l+c])*s,v=1/Math.sqrt(f*f+d*d+1),g=(r*e+c)*4;o[g]=st((-f*v*.5+.5)*255),o[g+1]=st((-d*v*.5+.5)*255),o[g+2]=st((v*.5+.5)*255),o[g+3]=255}}return o}function k_(n,e,t,i){const a=_c(e,8,9,.98),l=dn(e,6,4),c=dn(e,48,2),[u,h,f]=ni(t),[d,v,g]=ni(i),m=2.4/8,p=2.4/9,S=new Uint8Array(n*n*4),_=new Float32Array(n*n),M=.0048;for(let E=0;E<n;E++)for(let w=0;w<n;w++){const T=w/n,b=E/n,y=Mc(a,T*8,b*9,m,p),x=a.rnd[y.id*4],C=a.rnd[y.id*4+1],O=a.rnd[y.id*4+2],N=a.rnd[y.id*4+3],F=y.edge,j=Sn(M*.5,M*1.5,F),L=Sn(M*.6,M+.016,F),q=l(T,b),R=c(T,b),H=.95+.075*x,Y=(C-.5)*.05,V=H*(.955+.07*q)*(.95+.05*Sn(M,M+.03,F))*(.98+.04*R),$=u*V*(1+Y),se=h*V*(1+Y*.25),B=f*V*(1-Y*1.1),I=.9+.2*R,k=(E*n+w)*4;S[k]=st(d*I+($-d*I)*j),S[k+1]=st(v*I+(se-v*I)*j),S[k+2]=st(g*I+(B-g*I)*j),S[k+3]=255;const X=O*6.2832,te=(y.dx*Math.cos(X)+y.dy*Math.sin(X))*.05*(.3+N);_[E*n+w]=L*(.0042+.003*N+te*.6)+(R-.5)*.0014*j+(q-.5)*.002}return{n,albedo:S,height:_,tile:2.4,gain:1.25}}function G_(n,e){const i=dn(e,3,3),o=dn(e,Math.max(16,Math.round(n/4)),2),s=new Uint8Array(n*n*4),r=new Float32Array(n*n);for(let a=0;a<n;a++)for(let l=0;l<n;l++){const c=l/n,u=a/n,h=i(c,u),f=o(c,u),d=255*(.945+.045*h+.012*(f-.5)),v=(a*n+l)*4;s[v]=st(d),s[v+1]=st(d),s[v+2]=st(d),s[v+3]=255,r[a*n+l]=(f-.5)*.0011+(h-.5)*.0015}return{n,albedo:s,height:r,tile:1.6,gain:1}}function H_(n,e,t){const[s,r,a]=ni(t),l=dn(e,64,2),c=dn(e,4,3),u=new Float32Array(256*3);for(let v=0;v<u.length;v++)u[v]=e();const h=new Uint8Array(n*n*4),f=new Float32Array(n*n),d=.035;for(let v=0;v<n;v++)for(let g=0;g<n;g++){const m=g/n*16,p=v/n*16,S=Math.floor(m),_=Math.floor(p),M=m-S,E=p-_,w=((S+_)%4+4)%4;let T=S,b=_,y,x;w===0?(y=M,x=E):w===1?(y=M+1,x=E,T=S-1):w===2?(y=E,x=M):(y=E+1,x=M,b=_-1);const C=Math.min(y,2-y,x,1-x),O=((b%16+16)%16*16+(T%16+16)%16)*3,N=Sn(d*.5,d*1.5,C),F=Sn(d,d+.11,C),j=l(g/n,v/n),L=c(g/n,v/n),q=.8+.34*u[O],R=(u[O+1]-.5)*.1,H=q*(.9+.14*j)*(.9+.16*L)*(.82+.18*F),Y=(v*n+g)*4,V=.42+.12*j;h[Y]=st(s*(V+(H*(1+R)-V)*N)),h[Y+1]=st(r*(V+(H-V)*N)),h[Y+2]=st(a*(V+(H*(1-R)-V)*N)),h[Y+3]=255,f[v*n+g]=F*(.006+.002*u[O+2])+(j-.5)*.0012*N}return{n,albedo:h,height:f,tile:1.6,gain:1.1}}function V_(n,e,t){const[o,s,r]=ni(t),a=dn(e,3,4),l=dn(e,Math.max(32,Math.round(n/4)),2),c=Hs(e,n),u=dn(e,6,2),h=new Uint8Array(n*n*4),f=new Float32Array(n*n);for(let d=0;d<n;d++)for(let v=0;v<n;v++){const g=v/n,m=d/n,p=a(g,m),S=l(g,m),_=c(v+u(g,m)*3,m*3)-.5,M=Sn(.72,.9,S),E=(.93+.1*p+.035*_)*(1-.22*M),w=(d*n+v)*4;h[w]=st(o*E),h[w+1]=st(s*E),h[w+2]=st(r*(E-.01*p)),h[w+3]=255,f[d*n+v]=_*9e-4-M*.0012+(p-.5)*.001}return{n,albedo:h,height:f,tile:2,gain:1}}function W_(n,e,t){const[o,s,r]=ni(t),a=dn(e,4,4),l=new Uint8Array(n*n*4),c=new Float32Array(n*n),u=Math.max(1.2/n,.004);for(let h=0;h<n;h++)for(let f=0;f<n;f++){const d=f/n,v=h/n,g=d*2%1,m=v*2%1,p=Math.min(g,1-g,m,1-m)*.5,S=Sn(u*.5,u*1.5,p),M=(.95+.07*a(d,v))*(.62+.38*S),E=(h*n+f)*4;l[E]=st(o*M),l[E+1]=st(s*M),l[E+2]=st(r*M),l[E+3]=255,c[h*n+f]=S*.0012}return{n,albedo:l,height:c,tile:1.6,gain:1}}function X_(n,e,t){const[o,s,r]=ni(t),a=dn(e,3,3),l=Hs(e,64),c=Hs(e,n),u=new Uint8Array(n*n*4),h=new Float32Array(n*n),f=4,d=[];for(let v=0;v<f;v++)d.push(.9+.2*e());for(let v=0;v<n;v++)for(let g=0;g<n;g++){const m=g/n,p=v/n,S=a(m,p*.5),_=l(m*64+S*5,p*2),M=c(g+S*6,p*5),E=m*f%1,w=Math.floor(m*f)%f,T=Sn(0,.035,Math.min(E,1-E)),b=d[w]*(.8+.3*_+.12*(M-.5))*(.55+.45*T),y=(v*n+g)*4;u[y]=st(o*b),u[y+1]=st(s*b*(.96+.08*_)),u[y+2]=st(r*b),u[y+3]=255,h[v*n+g]=T*.003+(_-.5)*8e-4+(M-.5)*5e-4}return{n,albedo:u,height:h,tile:1.2,gain:1}}function q_(n,e,t){const[o,s,r]=ni(t),a=dn(e,4,4),l=dn(e,Math.max(32,Math.round(n/4)),2),c=Hs(e,n),u=new Uint8Array(n*n*4),h=new Float32Array(n*n);for(let f=0;f<n;f++)for(let d=0;d<n;d++){const v=d/n,g=f/n,m=a(v,g),p=l(v,g),S=c(d*.9+m*9,f*.33),_=.72+.42*m+.3*(p-.5)+.22*(S-.5),M=Sn(.55,.95,p)*.22,E=(f*n+d)*4;u[E]=st((o*1.2+.03)*_*(1+M*1.3)),u[E+1]=st(s*.9*_*(1+M*.4)),u[E+2]=st((r*1.1+.01)*_*(1-M)),u[E+3]=255,h[f*n+d]=(p-.5)*.012+(S-.5)*.008+(m-.5)*.004}return{n,albedo:u,height:h,tile:2.2,gain:1}}function Y_(n,e,t){const[o,s,r]=ni(t),a=22,l=13,c=_c(e,a,l,1),u=dn(e,48,2),h=.9/a,f=.9/l,d=new Uint8Array(n*n*4),v=new Float32Array(n*n);for(let g=0;g<n;g++)for(let m=0;m<n;m++){const p=m/n,S=g/n,_=u(S,p)-.5,M=Mc(c,(p+_*.02)*a,(S+_*.03)*l,h,f),E=c.rnd[M.id*4],w=c.rnd[M.id*4+1],T=c.rnd[M.id*4+2],b=u(p,S),y=Sn(.0015,.006,M.edge),C=(.5+.6*E)*(.85+.3*b)*(.28+.72*y),O=w*.28,N=(g*n+m)*4;d[N]=st(o*C*(1+O*.5)),d[N+1]=st(s*C*(1+O)),d[N+2]=st(r*C),d[N+3]=255;const F=T*6.2832;v[g*n+m]=y*(.006+.008*w+(M.dx*Math.cos(F)+M.dy*Math.sin(F))*.35)+(b-.5)*.002}return{n,albedo:d,height:v,tile:.9,gain:1.2}}function j_(n,e,t){const[o,s,r]=ni(t),a=15,l=_c(e,a,a,.9),c=dn(e,40,2),u=.8/a,h=new Uint8Array(n*n*4),f=new Float32Array(n*n);for(let d=0;d<n;d++)for(let v=0;v<n;v++){const g=v/n,m=d/n,p=Mc(l,g*a,m*a,u,u),S=l.rnd[p.id*4],_=l.rnd[p.id*4+1],M=c(g,m),E=p.edge,w=Math.sqrt(ca(E/(u*.42))),T=Sn(0,.004,E),b=.86+.18*S,y=_>.86?.82:1,x=b*y*(.5+.5*T)*(.9+.1*w)*(.97+.06*M),C=(d*n+v)*4;h[C]=st(o*x),h[C+1]=st(s*x),h[C+2]=st(r*x*(.97+.05*_)),h[C+3]=255,f[d*n+v]=w*(.011+.006*S)}return{n,albedo:h,height:f,tile:.8,gain:1.15}}function Z_(n,e,t){const[o,s,r]=ni(t),a=dn(e,4,3),l=new Uint8Array(n*n*4),c=new Float32Array(n*n);for(let u=0;u<n;u++)for(let h=0;h<n;h++){const f=h/n,d=u/n,v=f*4%1,g=Math.abs(v-.5),m=1-Sn(.1,.22,g),S=(.9+.1*a(f*.5,d))*(.92+.1*m),_=(u*n+h)*4;l[_]=st(o*S),l[_+1]=st(s*S),l[_+2]=st(r*S),l[_+3]=255,c[u*n+h]=m*.035}return{n,albedo:l,height:c,tile:1,gain:.8}}function $_(n,e){const[i,o,s]=ni(e),r=new Uint8Array(n*n*4),a=new Float32Array(n*n);for(let l=0;l<n;l++){const c=l/n*8%1,u=Sn(.3,.36,c)*(1-Sn(.94,1,c));for(let h=0;h<n;h++){const f=(l*n+h)*4,d=.16+.84*u;r[f]=st(i*d),r[f+1]=st(o*d),r[f+2]=st(s*d),r[f+3]=255,a[l*n+h]=u*.02}}return{n,albedo:r,height:a,tile:1,gain:.6}}function K_(n){const e=new Uint8Array(n*n*4);for(let t=0;t<n;t++)for(let i=0;i<n;i++){const o=(i+.5)/n-.5,s=(t+.5)/n-.5,r=Math.sqrt(o*o+s*s)*2,a=Math.pow(ca(1-r),2.2),l=(t*n+i)*4;e[l]=e[l+1]=e[l+2]=255,e[l+3]=st(a*255)}return e}function J_(n){const e=new Uint8Array(n*n*4);for(let t=0;t<n;t++)for(let i=0;i<n;i++){const o=(i+.5)/n-.5,s=1-(t+.5)/n,r=.06+s*.42,a=Math.exp(-(o*o)/(r*r*.35)),l=Math.pow(ca(1-s),1.6)*Sn(0,.06,s),c=(t*n+i)*4;e[c]=e[c+1]=e[c+2]=255,e[c+3]=st(a*l*255)}return e}function Jr(n,e,t,i,o,s){const r=new n.DataTexture(e,t,t,n.RGBAFormat,n.UnsignedByteType);return r.wrapS=n.RepeatWrapping,r.wrapT=n.RepeatWrapping,r.magFilter=n.LinearFilter,r.minFilter=n.LinearMipmapLinearFilter,r.generateMipmaps=!0,r.colorSpace=i?n.SRGBColorSpace:n.NoColorSpace,r.anisotropy=s,o&&r.repeat.set(1/o,1/o),r.needsUpdate=!0,r}function $n(n,e,t,i){const o=Jr(n,e.albedo,e.n,!0,e.tile,t),s=Jr(n,B_(e.height,e.n,e.tile/e.n,e.gain),e.n,!1,e.tile,t);return i.push(o,s),{map:o,normalMap:s,tile:e.tile}}const al=new Map;function Q_(n,e){const t=e||{},i=Object.prototype.hasOwnProperty.call(mh,t.tier)?t.tier:"mid",o=t.seed>>>0||1,s=t.colors||{},r=Math.max(1,Math.min(8,t.anisotropy||(i==="low"?1:4))),a=[i,o,r,s.stone,s.stoneJoint,s.paver,s.concrete,s.door,s.lawn,s.mulch,s.pebble,s.roof,s.frame].join("|");let l=al.get(a);if(!l){const u=mh[i],h=[],f=m=>ji(Zi(o,"housetex:"+m)),d={stone:$n(n,k_(u.big,f("stone"),s.stone||"#e2d8c6",s.stoneJoint||"#8f887c"),r,h),stucco:$n(n,G_(u.mid,f("stucco")),r,h),paver:$n(n,H_(u.big,f("paver"),s.paver||"#8c8a88"),r,h),concrete:$n(n,V_(u.mid,f("concrete"),s.concrete||"#c9c5bc"),r,h),porcelain:$n(n,W_(u.mid,f("porcelain"),"#d9d3c8"),r,h),wood:$n(n,X_(u.mid,f("wood"),s.door||"#6e3423"),r,h),lawn:$n(n,q_(u.mid,f("lawn"),s.lawn||"#3f8f2f"),r,h),mulch:$n(n,Y_(u.mid,f("mulch"),s.mulch||"#6b2f22"),r,h),pebble:$n(n,j_(u.mid,f("pebble"),s.pebble||"#f1efe9"),r,h),roof:$n(n,Z_(u.small,f("roof"),s.roof||"#b9c0c4"),r,h),slat:$n(n,$_(u.small,s.frame||"#f4f4f1"),r,h)},v=Jr(n,K_(64),64,!1,0,1),g=Jr(n,J_(64),64,!1,0,1);v.wrapS=v.wrapT=g.wrapS=g.wrapT=n.ClampToEdgeWrapping,h.push(v,g),d.glowSpot=v,d.glowBeam=g,l={set:d,list:h,refs:0},al.set(a,l)}l.refs++;let c=!1;return{...l.set,dispose(){if(!c&&(c=!0,l.refs--,l.refs<=0)){for(const u of l.list)u.dispose();al.delete(a)}}}}function yc(n,e,t){const i=n||{},o=Math.max(1,Math.round(i.rows||2)),s=Math.max(1,Math.round(i.cols||3)),r=Array.isArray(i.panel)&&i.panel.length>=2?i.panel:[1.13,2.28],a=typeof i.gap=="number"?i.gap:.025,l=e>0?e:1/0,c=t>0?t:1/0,u=_=>{const M=_?r[0]:r[1],E=_?r[1]:r[0],w=s*M+(s-1)*a,T=o*E+(o-1)*a;return{portrait:_,pw:M,ph:E,scale:Math.min(1,l/w,c/T)}};let h=u(i.portrait!==!1);if(h.scale<.999){const _=u(!h.portrait);_.scale>h.scale+1e-6&&(h=_)}const f=Math.max(.2,h.scale),d=h.pw*f,v=h.ph*f,g=a*f,m=s*d+(s-1)*g,p=o*v+(o-1)*g,S=[];for(let _=0;_<o;_++)for(let M=0;M<s;M++)S.push({u:-m/2+M*(d+g)+d/2,v:-p/2+_*(v+g)+v/2,row:_,col:M});return{rows:o,cols:s,portrait:h.portrait,scale:f,panelW:d,panelH:v,gap:g,width:m,height:p,cells:S}}const gh=.04,is=.07,e1=`
uniform vec2 uPanelSize;
uniform vec2 uPanelCells;
uniform float uPanelFrame;
uniform float uPanelShare;
uniform float uPanelActive;
uniform float uPanelSweep;
uniform float uPanelPulse;
uniform float uPanelGrey;
uniform float uPanelClay;
uniform vec3 uPanelCell;
uniform vec3 uPanelLit;
uniform vec3 uPanelFrameCol;
uniform vec3 uPanelEnergy;
uniform vec3 uPanelClayCol;
varying vec4 vPanelCell;
varying vec3 vPanelPos;
varying float vPanelUp;
vec3 hPanelEmis;
float hPanelGloss;
float hPanelHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
`,t1=`
hPanelEmis = vec3(0.0);
hPanelGloss = 0.0;
{
  vec3 pCol = uPanelFrameCol;
  float pFrame = 1.0;
  float outline = 0.0;
  if (vPanelUp > 0.5) {
    vec2 puv = vec2(vPanelPos.x / uPanelSize.x + 0.5, 0.5 - vPanelPos.z / uPanelSize.y);
    vec2 m = vec2(uPanelFrame) / uPanelSize;
    vec2 inner = (puv - m) / (1.0 - 2.0 * m);
    vec2 ifw = fwidth(inner) * 0.75;
    vec2 ib = smoothstep(-ifw, ifw, inner) * smoothstep(-ifw, ifw, 1.0 - inner);
    float inside = ib.x * ib.y;
    pFrame = 1.0 - inside;

    vec2 cq = inner * uPanelCells;
    vec2 cf = fract(cq);
    vec2 cid = floor(cq);
    vec2 cfw = fwidth(cq);
    float gapW = 0.035;
    vec2 ce = smoothstep(vec2(gapW) - cfw, vec2(gapW) + cfw, cf) * smoothstep(vec2(gapW) - cfw, vec2(gapW) + cfw, 1.0 - cf);
    float fade = 1.0 - smoothstep(0.3, 0.8, max(cfw.x, cfw.y));
    float cellMask = mix(0.93, ce.x * ce.y, fade);
    // barramentos: três fios finos por célula, ao longo do comprimento
    float bb = abs(fract(cf.x * 3.0) - 0.5);
    float bus = (1.0 - smoothstep(0.03, 0.06 + cfw.x * 3.0, bb)) * fade;

    vec2 auv = vPanelCell.xy + puv * vPanelCell.zw; // 0..1 no conjunto inteiro
    float tone = 0.86 + 0.24 * hPanelHash(cid + vPanelCell.xy * 37.0);
    vec3 cell = uPanelCell * tone * mix(0.9, 1.15, puv.y);
    cell += vec3(0.55, 0.62, 0.72) * bus * 0.07;
    vec3 back = vec3(0.62, 0.66, 0.7);
    pCol = mix(back, cell, cellMask);

    // carga: enche de baixo para cima conforme a potência
    float lvl = uPanelShare;
    float fill = (1.0 - smoothstep(lvl - 0.02, lvl + 0.02, auv.y)) * uPanelActive;
    float pulse = 0.88 + 0.12 * sin(uPanelPulse + auv.x * 5.0 - auv.y * 8.0);
    pCol = mix(pCol, mix(pCol, uPanelLit, 0.22), fill * cellMask);
    hPanelEmis += uPanelLit * cellMask * fill * 0.3 * pulse;
    // frente da carga: uma linha clara de energia
    float front = exp(-pow((auv.y - lvl) / 0.022, 2.0)) * uPanelActive * smoothstep(0.0, 0.04, lvl) * (1.0 - smoothstep(0.965, 1.0, lvl));
    hPanelEmis += uPanelEnergy * front * 1.6;
    // brilho que varre o conjunto na diagonal
    float sp = uPanelSweep * 2.6 - 0.8;
    float sweep = exp(-pow((auv.x * 0.72 + auv.y * 0.45 - sp) / 0.08, 2.0));
    hPanelEmis += vec3(0.7, 0.88, 1.0) * sweep * uPanelActive * (0.18 + 0.5 * uPanelShare) * inside;
    hPanelGloss = inside * (0.35 + 0.65 * uPanelActive);
    pCol = mix(pCol, uPanelFrameCol, pFrame);
    // contorno para o modo sem dados
    vec2 ow = fwidth(puv) * 1.5 + m * 0.9;
    vec2 ob = smoothstep(vec2(0.0), ow, puv) * smoothstep(vec2(0.0), ow, 1.0 - puv);
    outline = 1.0 - ob.x * ob.y;
  }
  // collector_down: cinza, um pouco mais claro que o painel vivo
  float lum = dot(pCol, vec3(0.2126, 0.7152, 0.0722));
  vec3 grey = vec3(lum * 0.9 + 0.2);
  pCol = mix(pCol, mix(grey, uPanelFrameCol * 0.8, pFrame * 0.6), uPanelGrey);
  // no_data: argila com o contorno marcado
  vec3 clay = mix(uPanelClayCol, uPanelClayCol * 0.42, outline);
  pCol = mix(pCol, clay, uPanelClay);
  float live = (1.0 - uPanelClay) * (1.0 - uPanelGrey);
  hPanelEmis *= live;
  hPanelGloss *= live;
  diffuseColor.rgb = pCol;
}
`;function vh(){const n=new Gt;return n.name="panels-noop",{object:n,update(){},setTheme(){},dispose(){}}}function xf(n){const e=n.anchors||{};if(e.panelsBuilt===!0)return vh();const t=e.roofPlane;if(!t||!t.origin)return vh();const i=new Gt;i.name="panels";const o=t.size||[3.44,4.59],s=Array.isArray(o)?o[0]:o.x,r=Array.isArray(o)?o[1]:o.y,a=e.panelLayout||yc(n.house&&n.house.panels,s,r),l=a.cells.length,c=n.palette||{},u=n.uniforms&&n.uniforms.uHouseClayColor?n.uniforms.uHouseClayColor:{value:new Te(14471360)},h=.19*a.scale,f={uPanelSize:{value:new Ke(a.panelW,a.panelH)},uPanelCells:{value:new Ke(Math.max(2,Math.round(a.panelW/h)),Math.max(2,Math.round(a.panelH/h)))},uPanelFrame:{value:.035*a.scale},uPanelShare:{value:0},uPanelActive:{value:0},uPanelSweep:{value:0},uPanelPulse:{value:0},uPanelGrey:{value:0},uPanelClay:{value:0},uPanelCell:{value:new Te(c.panelCell!==void 0?c.panelCell:1254733)},uPanelLit:{value:new Te(c.panelCellLit!==void 0?c.panelCellLit:4037631)},uPanelFrameCol:{value:new Te(c.panelFrame!==void 0?c.panelFrame:14015457)},uPanelEnergy:{value:new Te(c.energyCore!==void 0?c.energyCore:16774345)},uPanelClayCol:u},d=new Wi({color:16777215,roughness:.5,metalness:0});d.customProgramCacheKey=()=>"hero-panels-v2",d.onBeforeCompile=ie=>{Object.assign(ie.uniforms,f),ie.vertexShader=ie.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aCell;
varying vec4 vPanelCell;
varying vec3 vPanelPos;
varying float vPanelUp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPanelCell = aCell;
vPanelPos = position;
vPanelUp = normal.y;`),ie.fragmentShader=ie.fragmentShader.replace("#include <common>",`#include <common>
`+e1).replace("#include <color_fragment>",`#include <color_fragment>
`+t1).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(0.6, 0.14, hPanelGloss);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += hPanelEmis;`)};const v=t.uAxis.clone().normalize(),g=t.normal.clone().normalize(),m=new z().crossVectors(v,g).normalize(),p=new gt().makeBasis(v,g,m),S=m.clone().negate(),_=(ie,J,re,ne)=>ne.copy(t.origin).addScaledVector(v,ie).addScaledVector(S,J).addScaledVector(g,re),M=new Yi(a.panelW,gh*Math.max(.6,a.scale),a.panelH),E=new Float32Array(l*4),w=new ta(M,d,l);w.name="panel-modules";const T=new gt,b=new z;a.cells.forEach((ie,J)=>{_(ie.u,ie.v,is,b),T.copy(p).setPosition(b),w.setMatrixAt(J,T),E[J*4]=(ie.u-a.panelW/2+a.width/2)/a.width,E[J*4+1]=(ie.v-a.panelH/2+a.height/2)/a.height,E[J*4+2]=a.panelW/a.width,E[J*4+3]=a.panelH/a.height}),M.setAttribute("aCell",new hn(E,4)),w.instanceMatrix.needsUpdate=!0,w.castShadow=!0,w.receiveShadow=!0,w.frustumCulled=!1,i.add(w);const y=[],x=[],C=new Yi(1,1,1).toNonIndexed(),O=new et,N=new z,F=new z,j=ie=>{O.getNormalMatrix(ie);const J=C.attributes.position,re=C.attributes.normal;for(let ne=0;ne<J.count;ne++)N.fromBufferAttribute(J,ne).applyMatrix4(ie),F.fromBufferAttribute(re,ne).applyMatrix3(O).normalize(),y.push(N.x,N.y,N.z),x.push(F.x,F.y,F.z)},L=new hi().setFromRotationMatrix(p),q=new z;for(let ie=0;ie<a.rows;ie++)for(const J of[.22,.78]){const re=-a.height/2+ie*(a.panelH+a.gap)+a.panelH*J;_(0,re,is-gh/2-.022,b),q.set(a.width+.12,.04,.045),T.compose(b,L,q),j(T)}const R=Array.isArray(e.panelLegs)?e.panelLegs:[],H=new hi,Y=new z;for(const ie of R){const J=ie.top.y-ie.bottom.y;J>.05&&(Y.copy(ie.top).add(ie.bottom).multiplyScalar(.5),q.set(.045,J,.045),T.compose(Y,H,q),j(T))}C.dispose();const V=new Dt;V.setAttribute("position",new Ye(y,3)),V.setAttribute("normal",new Ye(x,3));const $=new Wi({color:12173510,roughness:.45,metalness:.2}),se=new ut(V,$);se.name="panel-rack",se.castShadow=!0,se.receiveShadow=!0,i.add(se);let B=0,I=0,k=-1,X=0,te=0;return{object:i,uniforms:f,update(ie,J,re){const ne=ie?ie.status:"idle",me=ne==="generating"?1:0,P=ne==="collector_down"?1:0,de=ne==="no_data"?1:0;if(k<0||!(re>0)||n.motion!=="full")k=me,X=P,te=de;else{const he=Math.min(1,re*3.5);k+=(me-k)*he,X+=(P-X)*he,te+=(de-te)*he}const ue=Math.min(1,Math.max(0,ie&&ie.share||0));f.uPanelActive.value=k,f.uPanelShare.value=ue,f.uPanelGrey.value=X,f.uPanelClay.value=te,n.motion==="full"&&re>0?(B=(B+re*(.045+.11*ue))%1,I=(I+re*1.7)%(Math.PI*2)):(B=J*.07%1,I=J*1.7%(Math.PI*2)),f.uPanelSweep.value=B,f.uPanelPulse.value=I},setTheme(){},dispose(){M.dispose(),d.dispose(),V.dispose(),$.dispose()}}}const n1=Object.freeze(Object.defineProperty({__proto__:null,PANEL_LIFT:is,buildPanels:xf,layoutPanels:yc},Symbol.toStringTag,{value:"Module"})),It=.3,Bi=.09,fo=.15,li=-.08,po=-.2,tn=-.03,Nr=-.012,i1=-.004,Ds=Math.PI/180,_f={frame:6,lines:7,slabs:6,cove:3.2,spots:9,sconce:7,garden:8,head:3.5},Jl=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};function Mf(n){const e=typeof n=="number"&&Number.isFinite(n)?n:45;return 1-Jl(-2,3,e)}function yf(n){const e=n.lot.width,t=n.lot.depth,i=n.lot.garden,o=i/4.6,s=t/2,r=s-i,a=.15,l=-e/2+a,c=e/2,u=c-n.low.width,h=u-n.tall.width,f=n.tall.height,d=f-n.tall.slabHeight,v=n.low.height,g=n.carport.height,m=r-n.tall.slabOverhang,p=r-n.tall.depth,S=u-n.tall.pier,_=h-n.tall.slabSide,M=Math.min(u+.4,c-.4),E=r-.08,w=E-n.carport.depth,T=r-n.low.depth,b=Math.max(.18,n.low.width-n.carport.width),y=u,x=c-b,C=Math.min(2,(x-y)*.44),O=x-C,N=y+.1,F=O-.03-N,j=h+n.window.offset,L=j+n.window.width,q=n.window.sill,R=q+n.window.height,H=S-h,Y=Math.min(S-.5,Math.max(L+.5,h+H*.79)),V=Y+.2,$=Math.min(L+.45,Y-.25),se=S-.8,B=u+.3,I=r,k=r+.41*i,X=S-1.9,te=S+.5,ie=k-.25,J=s-.4,re=u+.55,ne=x-.3,me=v-.45,P=f-.3,de=m-1.65,ue=l+.85,he=r+.8*i;return{W:e,D:t,g:i,s:o,zFront:s,zF:r,nW:a,xN:l,xL1:c,xT1:u,xT0:h,Ht:f,yS:d,Hl:v,yC:g,zs:m,zTb:p,xP0:S,xS0:_,xS1:M,zLowFront:E,zCarBack:w,zBack:T,wallT:b,cx0:y,cx1:x,corW:C,xCor:O,doorW:F,xDoor0:N,wx0:j,wx1:L,wy0:q,wy1:R,recessW:H,xl1:Y,xl2:V,baseX1:$,xUL:se,xUR:B,zU0:I,zU1:k,xLL:X,xLR:te,zL0:ie,zL1:J,xD0:re,xD1:ne,yDeck:me,yDeckT:P,zGate:de,padX:ue,padZ:he,padR:.5,street:n.lot.street}}class xh{constructor(){this.p=[],this.n=[],this.uv=[]}face(e,t,i,o,s,r){const a=t[0]-e[0],l=t[1]-e[1],c=t[2]-e[2],u=o[0]-e[0],h=o[1]-e[1],f=o[2]-e[2];let d=l*f-c*h,v=c*u-a*f,g=a*h-l*u;const m=Math.hypot(d,v,g)||1;d/=m,v/=m,g/=m;let p=[e,t,i,o],S=r;s&&d*s[0]+v*s[1]+g*s[2]<0&&(p=[e,o,i,t],r&&(S=[r[0],r[3],r[2],r[1]]),d=-d,v=-v,g=-g);const _=Math.abs(d),M=Math.abs(v),E=Math.abs(g),w=[0,1,2,0,2,3];for(let T=0;T<6;T++){const b=w[T],y=p[b];this.p.push(y[0],y[1],y[2]),this.n.push(d,v,g),S?this.uv.push(S[b][0],S[b][1]):M>=_&&M>=E?this.uv.push(y[0],y[2]):_>=E?this.uv.push(y[2],y[1]):this.uv.push(y[0],y[1])}return this}box(e,t,i,o,s,r,a){const l=a||"";return l.includes("f")||this.face([e,t,r],[o,t,r],[o,s,r],[e,s,r],[0,0,1]),l.includes("k")||this.face([o,t,i],[e,t,i],[e,s,i],[o,s,i],[0,0,-1]),l.includes("r")||this.face([o,t,r],[o,t,i],[o,s,i],[o,s,r],[1,0,0]),l.includes("l")||this.face([e,t,i],[e,t,r],[e,s,r],[e,s,i],[-1,0,0]),l.includes("t")||this.face([e,s,r],[o,s,r],[o,s,i],[e,s,i],[0,1,0]),l.includes("b")||this.face([e,t,i],[o,t,i],[o,t,r],[e,t,r],[0,-1,0]),this}ramp(e,t,i,o,s,r,a){return this.face([e,r,s],[t,r,s],[t,o,i],[e,o,i],[0,1,0]),this.face([e,a,i],[e,a,s],[e,r,s],[e,o,i],[-1,0,0]),this.face([t,a,s],[t,a,i],[t,o,i],[t,r,s],[1,0,0]),this.face([e,a,s],[t,a,s],[t,r,s],[e,r,s],[0,0,1]),this.face([t,a,i],[e,a,i],[e,o,i],[t,o,i],[0,0,-1]),this}poly(e,t){const i=e.map(s=>new Ke(s[0],s[1])),o=ia.triangulateShape(i,[]);for(const s of o){let r=e[s[0]],a=e[s[1]];const l=e[s[2]];if((a[1]-r[1])*(l[0]-r[0])-(a[0]-r[0])*(l[1]-r[1])<0){const u=r;r=a,a=u}for(const u of[r,a,l])this.p.push(u[0],t,u[1]),this.n.push(0,1,0),this.uv.push(u[0],u[1])}return this}cyl(e,t,i,o,s,r){const a=[];for(let l=0;l<r;l++){const c=l/r*Math.PI*2,u=(l+1)/r*Math.PI*2,h=[e+Math.cos(c)*i,t+Math.sin(c)*i],f=[e+Math.cos(u)*i,t+Math.sin(u)*i],d=(c+u)/2;this.face([h[0],o,h[1]],[f[0],o,f[1]],[f[0],s,f[1]],[h[0],s,h[1]],[Math.cos(d),0,Math.sin(d)]),a.push(h)}return this.poly(a,s),this}get count(){return this.p.length/3}geometry(){const e=new Dt;return e.setAttribute("position",new Ye(this.p,3)),e.setAttribute("normal",new Ye(this.n,3)),e.setAttribute("uv",new Ye(this.uv,2)),e.computeBoundingBox(),e.computeBoundingSphere(),e}}class o1{constructor(){this.p=[],this.led=[]}_quad(e,t,i,o,s,r,a,l){const c=[e,t,i,e,i,o],u=[a,l,l,a,l,a];for(let h=0;h<6;h++)this.p.push(c[h][0],c[h][1],c[h][2]),this.led.push(s,u[h],r)}ribbon(e,t,i,o,s,r,a,l){const c=t[0]-e[0],u=t[1]-e[1],h=t[2]-e[2];let f=o[1]*h-o[2]*u,d=o[2]*c-o[0]*h,v=o[0]*u-o[1]*c;const g=Math.hypot(f,d,v)||1,m=i/2/g;f*=m,d*=m,v*=m;const p=a===void 0?-1:a,S=l===void 0?p:l;return this._quad([e[0]-f,e[1]-d,e[2]-v],[t[0]-f,t[1]-d,t[2]-v],[t[0]+f,t[1]+d,t[2]+v],[e[0]+f,e[1]+d,e[2]+v],s,r,p,S),this}disc(e,t,i,o,s){const a=Math.abs(i[1])>.9?[1,0,0]:[0,1,0];let l=a[1]*i[2]-a[2]*i[1],c=a[2]*i[0]-a[0]*i[2],u=a[0]*i[1]-a[1]*i[0];const h=Math.hypot(l,c,u)||1;l/=h,c/=h,u/=h;const f=i[1]*u-i[2]*c,d=i[2]*l-i[0]*u,v=i[0]*c-i[1]*l;for(let g=0;g<10;g++){const m=g/10*Math.PI*2,p=(g+1)/10*Math.PI*2,S=[e[0]+(Math.cos(m)*l+Math.sin(m)*f)*t,e[1]+(Math.cos(m)*c+Math.sin(m)*d)*t,e[2]+(Math.cos(m)*u+Math.sin(m)*v)*t],_=[e[0]+(Math.cos(p)*l+Math.sin(p)*f)*t,e[1]+(Math.cos(p)*c+Math.sin(p)*d)*t,e[2]+(Math.cos(p)*u+Math.sin(p)*v)*t];for(const M of[e,S,_])this.p.push(M[0],M[1],M[2]),this.led.push(o,-1,s)}return this}geometry(){const e=new Dt;return e.setAttribute("position",new Ye(this.p,3)),e.setAttribute("aLed",new Ye(this.led,3)),e.computeBoundingBox(),e.computeBoundingSphere(),e}}function s1(n,e){const t=[],i=n.length;for(let o=0;o<i-1;o++){const s=n[Math.max(0,o-1)],r=n[o],a=n[o+1],l=n[Math.min(i-1,o+2)];for(let c=0;c<e;c++){const u=c/e,h=u*u,f=h*u;t.push([.5*(2*r[0]+(-s[0]+a[0])*u+(2*s[0]-5*r[0]+4*a[0]-l[0])*h+(-s[0]+3*r[0]-3*a[0]+l[0])*f),.5*(2*r[1]+(-s[1]+a[1])*u+(2*s[1]-5*r[1]+4*a[1]-l[1])*h+(-s[1]+3*r[1]-3*a[1]+l[1])*f)])}}return t.push(n[i-1].slice()),t}function _h(n,e){const t=[];for(let i=0;i<n.length;i++){const o=n[Math.max(0,i-1)],s=n[Math.min(n.length-1,i+1)],r=s[0]-o[0],a=s[1]-o[1],l=Math.hypot(r,a)||1;t.push([n[i][0]+a/l*e,n[i][1]-r/l*e])}return t}const r1=`
float hLedSeg(vec3 p, vec3 n, vec3 a, vec3 b, float pw, float rg) {
  vec3 ab = b - a;
  vec3 q = a + ab * clamp(dot(p - a, ab) / dot(ab, ab), 0.0, 1.0) - p;
  float d = length(q);
  float w = 1.0 - smoothstep(rg * 0.4, rg, d);
  float ndl = clamp((dot(n, q) / max(d, 1e-4) + 0.3) / 1.3, 0.0, 1.0);
  return pw * w * ndl / (d + 0.07);
}
float hLedPoint(vec3 p, vec3 n, vec3 o, float pw, float rg) {
  vec3 q = o - p;
  float d = length(q);
  float w = 1.0 - smoothstep(rg * 0.35, rg, d);
  float ndl = clamp((dot(n, q) / max(d, 1e-4) + 0.5) / 1.5, 0.0, 1.0);
  return pw * w * ndl / (0.05 + d * d);
}
float hLedSpot(vec3 p, vec3 n, vec3 o, vec3 dir, float cosOut, float pw, float rg) {
  vec3 q = o - p;
  float d = length(q);
  vec3 l = q / max(d, 1e-4);
  float cone = smoothstep(cosOut, cosOut + 0.3, dot(-l, dir));
  float w = 1.0 - smoothstep(rg * 0.5, rg, d);
  float ndl = clamp((dot(n, l) + 0.3) / 1.3, 0.0, 1.0);
  return pw * cone * w * ndl / (0.3 + d * d);
}
`,un=n=>(Math.round(n*1e4)/1e4).toFixed(4),Tn=n=>`vec3(${un(n[0])}, ${un(n[1])}, ${un(n[2])})`;function ll(n){let e="";n.bounds&&(e+=`if (any(lessThan(p, ${Tn(n.bounds.min)})) || any(greaterThan(p, ${Tn(n.bounds.max)}))) return vec3(0.0);
`),e+=`float g = 0.0;
`;for(const t of n.lights)t.type==="seg"?e+=`g += hLedSeg(p, n, ${Tn(t.a)}, ${Tn(t.b)}, ${un(t.power)}, ${un(t.range)});
`:t.type==="point"?e+=`g += hLedPoint(p, n, ${Tn(t.o)}, ${un(t.power)}, ${un(t.range)});
`:t.type==="spot"&&(e+=`g += hLedSpot(p, n, ${Tn(t.o)}, ${Tn(t.dir)}, ${un(t.cos)}, ${un(t.power)}, ${un(t.range)});
`);if(n.fill){const t=n.fill;e+=`{
  vec3 lo = smoothstep(${Tn(t.min)} - vec3(0.02), ${Tn(t.min)} + vec3(0.02), p);
  vec3 hi = 1.0 - smoothstep(${Tn(t.max)} - vec3(0.02, 0.02, ${un(t.soft)}), ${Tn(t.max)} + vec3(0.02, 0.02, ${un(t.soft)}), p);
  g += ${un(t.amount)} * lo.x * lo.y * lo.z * hi.x * hi.y * hi.z;
}
`}return e+=`return uLedColor * (min(g, 2.2) * uLedNight);
`,e}function a1(n,e,t){const i=t.glow||"",o=t.clay===void 0?1:t.clay;return n.customProgramCacheKey=()=>"hero-house|"+t.key,n.onBeforeCompile=s=>{s.uniforms.uLedNight=e.uLedNight,s.uniforms.uLedColor=e.uLedColor,s.uniforms.uHouseClay=e.uHouseClay,s.uniforms.uHouseClayColor=e.uHouseClayColor,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vHousePos;
varying vec3 vHouseNrm;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vHousePos = position;
vHouseNrm = normal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform float uLedNight;
uniform vec3 uLedColor;
uniform float uHouseClay;
uniform vec3 uHouseClayColor;
varying vec3 vHousePos;
varying vec3 vHouseNrm;
${i?r1+`
vec3 hLedGlow(vec3 p, vec3 n) {
`+i+`}
`:""}`).replace("#include <color_fragment>",`#include <color_fragment>
{
  float hLum = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  diffuseColor.rgb = mix(diffuseColor.rgb, uHouseClayColor * (0.6 + 0.55 * hLum), uHouseClay * ${un(o)});
}`),i&&(s.fragmentShader=s.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if (uLedNight > 0.003) totalEmissiveRadiance += diffuseColor.rgb * hLedGlow(vHousePos, normalize(vHouseNrm));`))},n}function l1(n){const e=new ea({color:16777215,side:Yt});return e.customProgramCacheKey=()=>"hero-house|led",e.onBeforeCompile=t=>{t.uniforms.uLedNight=n.uLedNight,t.uniforms.uLedColor=n.uLedColor,t.uniforms.uLedBoost=n.uLedBoost,t.uniforms.uLedPulse=n.uLedPulse,t.uniforms.uLedPulseColor=n.uLedPulseColor,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aLed;
varying vec3 vLed;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLed = aLed;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform float uLedNight;
uniform vec3 uLedColor;
uniform vec4 uLedBoost;
uniform vec4 uLedPulse;
uniform vec3 uLedPulseColor;
varying vec3 vLed;`).replace("#include <color_fragment>",`#include <color_fragment>
{
  float hBoost = vLed.z < 0.5 ? uLedBoost.x : (vLed.z < 1.5 ? uLedBoost.y : (vLed.z < 2.5 ? uLedBoost.z : uLedBoost.w));
  vec3 hOn = uLedColor * (vLed.x * hBoost);
  vec3 hOff = vec3(0.56, 0.55, 0.52);
  vec3 hCol = mix(hOff, hOn, uLedNight);
  if (vLed.y >= 0.0 && uLedPulse.x > 0.0) {
    float hS = max(uLedPulse.z, 0.05);
    float hQ = mod(vLed.y - uLedPulse.y, hS);
    hQ = min(hQ, hS - hQ);
    float hW = max(uLedPulse.w, 0.01);
    hCol += uLedPulseColor * (uLedPulse.x * exp(-(hQ * hQ) / (hW * hW)));
  }
  diffuseColor.rgb = hCol;
}`)},e}function c1(n,e,t){const i=new Wi({color:new Te(e.glass).multiplyScalar(.16),roughness:.08,metalness:0});return i.customProgramCacheKey=()=>"hero-house|glass",i.onBeforeCompile=o=>{o.uniforms.uLedNight=n.uLedNight,o.uniforms.uLedColor=n.uLedColor,o.uniforms.uGlassZenith=n.uGlassZenith,o.uniforms.uGlassHorizon=n.uGlassHorizon,o.uniforms.uHouseClay=n.uHouseClay,o.uniforms.uHouseClayColor=n.uHouseClayColor,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vHousePos;
varying vec3 vGlassView;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vHousePos = position;
vec3 hGW = (modelMatrix * vec4(position, 1.0)).xyz;
// direção de visão no referencial do lote (modelMatrix só tem rotação e translação)
vGlassView = (hGW - cameraPosition) * mat3(modelMatrix);`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform float uLedNight;
uniform vec3 uLedColor;
uniform vec3 uGlassZenith;
uniform vec3 uGlassHorizon;
uniform float uHouseClay;
uniform vec3 uHouseClayColor;
varying vec3 vHousePos;
varying vec3 vGlassView;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{
  vec3 vd = normalize(vGlassView);
  float cosT = clamp(-vd.z, 0.0, 1.0);
  float fres = pow(1.0 - cosT, 3.0);
  vec3 r = vec3(vd.x, vd.y, -vd.z);
  vec3 sky = mix(uGlassHorizon, uGlassZenith, smoothstep(0.0, 0.7, r.y));
  sky = mix(uGlassHorizon * 0.3, sky, smoothstep(-0.3, 0.03, r.y));
  float refl = mix(0.5, 0.95, fres);
  // interior: caixa da sala em paralaxe
  vec3 bmin = ${Tn(t.min)};
  vec3 bmax = ${Tn(t.max)};
  vec3 rd = vec3(vd.x, vd.y, min(vd.z, -0.05));
  vec3 inv = 1.0 / (rd + vec3(1e-5));
  vec3 tf = max((bmin - vHousePos) * inv, (bmax - vHousePos) * inv);
  float t = min(tf.x, min(tf.y, tf.z));
  vec3 hp = vHousePos + rd * t;
  vec3 lamp = ${Tn(t.lamp)};
  float ld = distance(hp, lamp);
  float lit = 1.0 / (1.0 + 0.3 * ld * ld);
  vec3 icol = vec3(0.86, 0.8, 0.72);
  float panel = 0.0;
  if (tf.y <= tf.x && tf.y <= tf.z) {
    if (rd.y > 0.0) {
      icol = vec3(0.93, 0.91, 0.87);
      vec2 dq = abs(hp.xz - lamp.xz);
      panel = (1.0 - smoothstep(${un(t.lampHalf)} - 0.02, ${un(t.lampHalf)} + 0.02, max(dq.x, dq.y)));
    } else {
      icol = vec3(0.5, 0.4, 0.31);
    }
  }
  float hOn = uLedNight * uLedNight;
  vec3 interior = icol * (uLedColor * (lit * 0.36 * hOn) + uGlassHorizon * 0.1 * (1.0 - hOn));
  interior += mix(vec3(0.5), uLedColor * 5.0, hOn) * panel * mix(0.25, 1.0, hOn);
  vec3 glass = sky * refl * 0.85 + interior * (1.0 - refl) * vec3(0.9, 0.97, 0.94);
  totalEmissiveRadiance += glass * (1.0 - uHouseClay) + uHouseClayColor * 0.25 * uHouseClay;
}`)},i}function u1(n){const e=n.house,t=yf(e),i=n.tier==="low"||n.tier==="high"?n.tier:"mid",o=i==="low"?0:i==="high"?2:1,s=e.colors,r=n.seed>>>0||1;ji(Zi(r,"house"));const a=n.anchors||(n.anchors={}),l=n.uniforms||(n.uniforms={uTime:{value:0}}),c=new Te(s.led),u=Math.max(c.r,c.g,c.b,.001);c.multiplyScalar(1/u);const h={uLedNight:l.uLedNight||{value:0},uLedColor:l.uLedColor||{value:c},uLedBoost:l.uLedBoost||{value:new $e(1,1,1,1)},uLedPulse:l.uLedPulse||{value:new $e(0,0,1.6,.18)},uLedPulseColor:l.uLedPulseColor||{value:new Te(1,.82,.45)},uHouseClay:l.uHouseClay||{value:0},uHouseClayColor:l.uHouseClayColor||{value:l.uClayColor&&l.uClayColor.value?l.uClayColor.value.clone():new Te(14471360)},uGlassZenith:{value:new Te(.2,.4,.8)},uGlassHorizon:{value:new Te(.7,.8,.95)}};h.uLedColor.value.copy(c);for(const oe of["uLedNight","uLedColor","uLedBoost","uLedPulse","uLedPulseColor","uHouseClay","uHouseClayColor"])l[oe]=h[oe];const d=Q_({DataTexture:$h,ClampToEdgeWrapping:ki,LinearFilter:on,LinearMipmapLinearFilter:Gi,NoColorSpace:yi,RGBAFormat:Rn,RepeatWrapping:Yr,SRGBColorSpace:Cn,UnsignedByteType:Hn},{tier:i,seed:r,colors:s,anisotropy:n.maxAnisotropy?Math.min(8,n.maxAnisotropy):void 0}),v={},g=oe=>v[oe]||(v[oe]=new xh),m=new o1,p=new xh,{W:S,D:_,g:M,s:E,zFront:w,zF:T,xN:b,xL1:y,xT1:x,xT0:C,Ht:O,yS:N,Hl:F,yC:j,zs:L,zTb:q,xP0:R,xS0:H,xS1:Y,zLowFront:V,zCarBack:$,zBack:se,cx0:B,cx1:I,xCor:k,xDoor0:X,wx0:te,wx1:ie,wy0:J,wy1:re,xl1:ne,xl2:me,baseX1:P,xUL:de,xUR:ue,zU0:he,zU1:_e,xLL:Ue,xLR:pe,zL0:U,zL1:A,xD0:K,xD1:ye,yDeck:Me,yDeckT:le,zGate:Ce,padX:be,padZ:Le,padR:ce}=t,G=-S/2,W=-_/2,ae=.15,we=g("stuccoA"),Ee=g("stone"),Fe=g("frame"),Oe=L-.2;we.box(C,0,q,x,N,Oe,"bt"),we.box(R,0,Oe,x,N,T,"bkt"),we.box(H,N,q,Y,le,T),we.box(H,le,T-ae,Y,O,T,"b"),we.box(H,le,q,Y,O,q+ae,"b"),we.box(H,le,q+ae,H+ae,O,T-ae,"bfk"),we.box(Y-ae,le,q+ae,Y,O,T-ae,"bfk"),Ee.box(C,0,Oe,te,N,L,"kb"),Ee.box(ie,0,Oe,R,N,L,"kbr"),Ee.box(te,re,Oe,ie,N,L,"kblr"),Ee.box(te,0,Oe,ie,J,L,"kblr"),Ee.box(C-.07,0,L-.75,P,J-.05,L+.09,"bk"),we.box(C-.09,J-.05,L-.77,P+.02,J,L+.11);const Ve=L-.1,Z=.05;Fe.box(te,J,Oe,te+Z,re,L+.014,"k"),Fe.box(ie-Z,J,Oe,ie,re,L+.014,"k"),Fe.box(te+Z,re-Z,Oe,ie-Z,re,L+.014,"klr"),Fe.box(te+Z,J,Oe,ie-Z,J+Z,L+.014,"klr");const Ae=te+Z,fe=ie-Z,xe=J+Z,Re=re-Z,De=Ve-.03,He=Ve+.035,Je=.065;Fe.box(Ae,xe,De,Ae+Je,Re,He,"k"),Fe.box(fe-Je,xe,De,fe,Re,He,"k"),Fe.box(Ae+Je,Re-Je,De,fe-Je,Re,He,"k"),Fe.box(Ae+Je,xe,De,fe-Je,xe+Je,He,"k");const Ut=e.window.cols,it=e.window.rows;for(let oe=1;oe<Ut;oe++){const Se=Ae+(fe-Ae)*oe/Ut;Fe.box(Se-.04,xe+Je,De,Se+.04,Re-Je,He,"ktb")}for(let oe=1;oe<it;oe++){const Se=xe+(Re-xe)*oe/it;Fe.box(Ae+Je,Se-.03,De,fe-Je,Se+.03,He-.006,"klr")}g("glass").face([Ae,xe,Ve],[fe,xe,Ve],[fe,Re,Ve],[Ae,Re,Ve],[0,0,1]);const at=g("roof"),en=Math.tan(3*Ds),bn=oe=>le+.04+(T-ae-oe)*en;{const oe=H+ae+.02,Se=Y-ae-.02,Pe=q+ae+.02,Ne=T-ae-.02;at.face([oe,bn(Ne),Ne],[Se,bn(Ne),Ne],[Se,bn(Pe),Pe],[oe,bn(Pe),Pe],[0,1,0])}const Ct=g("stuccoB");Ct.box(C,0,se,k,Me,$,"b"),Ct.box(C,0,$,x,Me,q,"bk"),Ct.box(I,tn,$,y,F,V,"b"),Ct.box(B,j,V-.25,I,F,V,"r");const wn=j+.09,jt=V-.25;Ct.box(B,wn,$,I,Me,jt,"lrfk");const ht=.5;Ct.box(B,j,$,B+ht,wn,jt,"tlfk"),Ct.box(I-ht,j,$,I,wn,jt,"trfk"),Ct.box(B+ht,j,$,I-ht,wn,$+ht,"tlrk"),Ct.box(B+ht,j,jt-ht,I-ht,wn,jt,"tlrf"),Ct.box(k,j,$-ae,I,F,$,"r"),Ct.box(C,Me,se,k,F,se+ae,"b"),Ct.box(C,Me,se+ae,C+ae,F,q,"bk"),Ct.box(k-ae,Me,se+ae,k,F,$,"bk"),Ct.box(x,Me,$-ae,k-ae,F,$,"br"),Ct.box(x-ae,Me,$-ae,x,F,q,"b"),Ct.box(I,tn,W+ae,y,2.5,$,"b"),Ct.box(G,tn,W,y,2.2,W+ae,"b");{const oe=y-.14,Se=w-V,Pe=V+Se*.34,Ne=V+Se*.67;Ct.box(oe,tn,V,y,1.15,Pe,"bk"),Ct.box(oe,tn,Pe,y,.8,Ne,"bk"),Ct.box(oe,tn,Ne,y,.45,w,"bk")}const Ys=Math.tan(2*Ds),ii=q-ae-.02,Fn=oe=>Me+.05+(ii-oe)*Ys;{const oe=se+ae+.02,Se=C+ae+.02,Pe=x-ae-.02;at.face([Se,Fn(ii),ii],[Pe,Fn(ii),ii],[Pe,Fn(oe),oe],[Se,Fn(oe),oe],[0,1,0]);const Ne=$-ae-.02,lt=k-ae-.02;at.face([Pe,Fn(Ne),Ne],[lt,Fn(Ne),Ne],[lt,Fn(oe),oe],[Pe,Fn(oe),oe],[0,1,0])}const To=Math.tan(2.5*Ds),Ai=oe=>Me+.04+(I-oe)*To;{const oe=B+.02,Se=I-.02,Pe=$+.02,Ne=jt-.02;at.face([oe,Ai(oe),Ne],[Se,Ai(Se),Ne],[Se,Ai(Se),Pe],[oe,Ai(oe),Pe],[0,1,0],[[Ne,oe],[Ne,Se],[Pe,Se],[Pe,oe]])}g("wood").box(X,It,$,k-.03,j,$+.045,"kb");const Ki=g("fixture");{const oe=t.doorW,Se=Math.min(1.25,oe-.3),Pe=k-.03-Se;oe>Se+.35&&g("dark").box(Pe-.006,It,$+.04,Pe+.006,j,$+.047,"kbt"),Ki.box(Pe+.13,It+.55,$+.045,Pe+.165,It+1.75,$+.105,"k")}const Nn=$-Math.min(2.8,($-se)*.45);Ct.box(k,tn,Nn-ae,I,2.35,Nn,"bl"),g("porcelain").box(B,tn,$,I,It,V,"bk");const oi=g("concrete");oi.box(k,tn,se,I,It,$,"bf");const js=(oe,Se,Pe,Ne,lt,_t)=>{const rt=Pe-.015,Mt=Pe+.03/2;Fe.box(oe,Ne,rt-.01,oe+.05,lt,Mt+.01,"b"),Fe.box(Se-.05,Ne,rt-.01,Se,lt,Mt+.01,"b"),Fe.box(oe+.05,lt-.05,rt,Se-.05,lt,Mt,"lr"),Fe.box(oe+.05,Ne,rt,Se-.05,Ne+.05,Mt,"lr");const Pn=.118,Qs=Math.max(2,Math.floor((lt-Ne-.14)/Pn)),_a=Ne+.07+(lt-Ne-.14-Qs*Pn)/2+.02;for(let Ma=0;Ma<Qs;Ma++){const Fc=_a+Ma*Pn;Fe.box(oe+.05,Fc,rt+.004,Se-.05,Fc+.072,Mt-.004,_t>0?"lrk":"lr")}};js(b,C,Ce,.02,1.55,1),js(k+.02,I-.02,$-.06,It+.03,It+1.25,0);const ms=g("neighbour");{const oe=Ce+.35,Se=Math.min(w-1.6,L+.9);ms.box(G,tn,W+ae,b,2.55,oe,"b"),ms.box(G,tn,oe,b,1.25,Se,"bk"),ms.box(G,tn,Se,b,.42,w-.6,"bk")}const D=g("lawn"),Q=g("mulch"),ge=g("pebble"),ve=g("dark");oi.box(G,po,W,y,tn,w,"b"),oi.poly([[b,se-1.1],[C,se-1.1],[C,Ce],[b,Ce]],0),oi.poly([[C,se-1.1],[k,se-1.1],[k,se],[C,se]],0),D.poly([[b,W+ae],[I,W+ae],[I,se-1.1],[b,se-1.1]],0);const ee=s1([[P,L],[P-.4,T+.25*E],[de-.9,T+1.1*E],[Ue-.6,T+2*E],[Ue-1.05,T+3*E],[Ue-.95,T+3.9*E],[Ue-.7,w]],o===0?4:8),Ie=[[b,w],...ee.slice().reverse(),[C,L],[C,Ce],[b,Ce]];D.poly(Ie,0);const Be=[...ee,[K,w],[K,V],[x,V],[x,T],[R,T],[R,L]];Q.poly(Be,Nr);{const oe=_h(ee,.34).filter(Pe=>Pe[1]>T+.45*E&&Pe[1]<w-.32),Se=[...oe,[K-.26,w-.32],[K-.26,_e+.28],[de+.3,_e+.28],[de+.3,T+.45*E]];oe.length>=2&&ge.poly(Se,i1)}Q.poly([[ye,V],[y-.14,V],[y-.14,w],[ye,w]],Nr),oi.box(de,It-Bi,he,ue,It,_e),ve.box(de+.24,tn,he,ue-.24,It-Bi,_e-.26,"bkt"),oi.box(Ue,fo-Bi,U,pe,fo,A),ve.box(Ue+.2,tn,U+.1,pe-.2,fo-Bi,A-.2,"bt");{const oe=w-V,Se=.15,Pe=(oe-4*Se)/4,Ne=It,lt=-.02,_t=rt=>Ne+(rt-V)/oe*(lt-Ne);let ct=V;for(let rt=0;rt<4;rt++)D.ramp(K,ye,ct,_t(ct)-.02,ct+Se,_t(ct+Se)-.02,tn),ct+=Se,oi.ramp(K,ye,ct,_t(ct),ct+Pe,_t(ct+Pe),tn),ct+=Pe}const ke={left:1.5,right:2.6,back:1.3,front:t.street};{const oe=G-ke.left+.09,Se=y+ke.right-.09,Pe=w+t.street-.09,Ne=Math.min(1.06,t.street-.2),lt=[[oe,w],[Se,w]],_t=o===0?5:9;for(let rt=0;rt<=_t;rt++){const Mt=rt/_t*(Math.PI/2);lt.push([Se-Ne+Math.cos(Mt)*Ne,Pe-Ne+Math.sin(Mt)*Ne])}for(let rt=0;rt<=_t;rt++){const Mt=Math.PI/2+rt/_t*(Math.PI/2);lt.push([oe+Ne+Math.cos(Mt)*Ne,Pe-Ne+Math.sin(Mt)*Ne])}const ct=g("paver");ct.poly(lt,li);for(let rt=0;rt<lt.length;rt++){const Mt=lt[rt],Pn=lt[(rt+1)%lt.length];if(rt===0)continue;const Qs=(Mt[0]+Pn[0])/2-(oe+Se)/2,_a=(Mt[1]+Pn[1])/2-w;ct.face([Mt[0],po,Mt[1]],[Pn[0],po,Pn[1]],[Pn[0],li,Pn[1]],[Mt[0],li,Mt[1]],[Qs,0,_a+.01])}ct.face([oe,po,w],[G,po,w],[G,li,w],[oe,li,w],[0,0,-1]),ct.face([y,po,w],[Se,po,w],[Se,li,w],[y,li,w],[0,0,-1])}oi.cyl(be,Le,ce+.05,0,.03,o===0?16:28),Ee.cyl(be,Le,ce,.03,.055,o===0?16:28);const ze=_f,Xe=L+.14,je=C-Math.min(.24,(C-H)*.45),qe=Math.min(2.3,T-q-.5),ot=[je,N-.004,Xe],ft=[R-.02,N-.004,Xe],Rt=[je,N-.004,Xe-qe];m.ribbon(ot,ft,.04,[0,-1,0],ze.frame,0),m.ribbon([ot[0],N-.022,Xe],[ft[0],N-.022,Xe],.026,[0,0,1],ze.frame,0),m.ribbon([je,N-.004,Xe+.02],Rt,.04,[0,-1,0],ze.frame,0),m.ribbon([je,N-.022,Xe+.02],[je,N-.022,Rt[2]],.026,[-1,0,0],ze.frame,0);const St=L+.012,tt=N-.01,We=.03,Ht=tt-We;for(const oe of[ne,me])Fe.box(oe-.024,We,L,oe+.024,tt,L+.008,"kb"),m.ribbon([oe,tt,St],[oe,We,St],.03,[0,0,1],ze.lines,1,0,Ht);const mt=[Ae+.02,Re-.004,L-.03],pn=[fe-.02,Re-.004,L-.03];m.ribbon(mt,pn,.03,[0,-1,0],ze.head,3),m.ribbon([mt[0],Re-.02,L-.012],[pn[0],Re-.02,L-.012],.022,[0,0,1],ze.head,3);const mn=It-Bi,zt=fo-Bi,Ci=[(ne+me)/2,We,L+.02],bt=[de,mn-.016,he+.02],Ot=[de,mn-.016,_e],Vt=[Ue,zt-.016,U],Lt=[Ue,zt-.016,A],Wt=(oe,Se)=>Math.hypot(oe[0]-Se[0],oe[1]-Se[1],oe[2]-Se[2]),Ao=Ht,Vn=Ao+Wt(Ci,bt),Ri=Vn+Wt(bt,Ot),Zs=Ri+Wt(Ot,Vt),Ji=Zs+Wt(Vt,Lt),Qi=(oe,Se,Pe,Ne,lt)=>{m.ribbon([oe[0]-Pe[0]*.035,oe[1],oe[2]-Pe[2]*.035],[Se[0]-Pe[0]*.035,Se[1],Se[2]-Pe[2]*.035],.032,Pe,ze.slabs,2,Ne,lt)};Qi(bt,Ot,[-1,0,0],Vn,Ri),Qi(Ot,[ue,Ot[1],_e],[0,0,1],Ri,Ri+(ue-de)),Qi([ue,Ot[1],_e],[ue,Ot[1],he+.02],[1,0,0],Ri+(ue-de),Ri+(ue-de)+(_e-he)),Qi([de,Vt[1],U],Vt,[0,0,-1],Ri+Wt(Ot,[de,Vt[1],U]),Zs),Qi(Vt,Lt,[-1,0,0],Zs,Ji),Qi(Lt,[pe,Lt[1],A],[0,0,1],Ji,Ji+(pe-Ue)),Qi([pe,Lt[1],A],[pe,Lt[1],_e+.02],[1,0,0],Ji+(pe-Ue),Ji+(pe-Ue)+(A-_e));const zn=j+.045;m.ribbon([B+ht+.004,zn,$+ht],[B+ht+.004,zn,jt-ht],.03,[1,0,0],ze.cove,3),m.ribbon([I-ht-.004,zn,$+ht],[I-ht-.004,zn,jt-ht],.03,[-1,0,0],ze.cove,3),m.ribbon([B+ht,zn,$+ht+.004],[I-ht,zn,$+ht+.004],.03,[0,0,1],ze.cove,3),m.ribbon([B+ht,zn,jt-ht-.004],[I-ht,zn,jt-ht-.004],.03,[0,0,-1],ze.cove,3);const $s=[];{const oe=jt-$;for(let Se=0;Se<3;Se++){const Pe=$+oe*(.2+.3*Se);$s.push([I-.25,j-.003,Pe],[B+.25,j-.003,Pe])}for(const Se of $s)Ki.cyl(Se[0],Se[2],.06,j-.006,j-.001,10),m.disc(Se,.04,[0,-1,0],ze.spots,3)}const ha=[],Sc=(oe,Se,Pe,Ne)=>{const _t=Ne>0?oe:oe-.055;Ki.box(_t,Se-.06,Pe-.035,_t+.055,Se+.06,Pe+.035);const ct=oe+Ne*.055*.5;m.ribbon([ct,Se-.062,Pe-.025],[ct,Se-.062,Pe+.025],.04,[0,-1,0],ze.sconce,3),m.ribbon([ct,Se+.062,Pe-.025],[ct,Se+.062,Pe+.025],.04,[0,1,0],ze.sconce,3);const rt=oe+Ne*.006,Mt=.3;p.face([rt,Se-1.25,Pe-Mt],[rt,Se-1.25,Pe+Mt],[rt,Se-.04,Pe+Mt],[rt,Se-.04,Pe-Mt],[Ne,0,0],[[0,0],[1,0],[1,1],[0,1]]),p.face([rt,Se+.04,Pe-Mt*.8],[rt,Se+.04,Pe+Mt*.8],[rt,Se+.6,Pe+Mt*.8],[rt,Se+.6,Pe-Mt*.8],[Ne,0,0],[[0,1],[1,1],[1,0],[0,0]]),ha.push([oe+Ne*.03,Se,Pe])};{for(let Pe=0;Pe<6;Pe++)Sc(b,1.95,Ce-.55-Pe*1.4,1);Sc(I,It+1.75,$+(jt-$)*.42,-1);const Se=It+1.5;for(const Pe of[.3,.72]){const Ne=k+(I-k)*Pe,lt=.055;Ki.box(Ne-.035,Se-.06,Nn,Ne+.035,Se+.06,Nn+lt),m.ribbon([Ne-.025,Se-.062,Nn+lt*.5],[Ne+.025,Se-.062,Nn+lt*.5],.04,[0,-1,0],ze.sconce,3),m.ribbon([Ne-.025,Se+.062,Nn+lt*.5],[Ne+.025,Se+.062,Nn+lt*.5],.04,[0,1,0],ze.sconce,3);const _t=Nn+.006,ct=.3;p.face([Ne-ct,Se-1.25,_t],[Ne+ct,Se-1.25,_t],[Ne+ct,Se-.04,_t],[Ne-ct,Se-.04,_t],[0,0,1],[[0,0],[1,0],[1,1],[0,1]]),p.face([Ne-ct*.8,Se+.04,_t],[Ne+ct*.8,Se+.04,_t],[Ne+ct*.8,Se+.6,_t],[Ne-ct*.8,Se+.6,_t],[0,0,1],[[0,1],[1,1],[1,0],[0,0]]),ha.push([Ne,Se,Nn+.03])}}const gs=[];{const oe=_h(ee,.16),Se=Pe=>oe[Math.min(oe.length-1,Math.round(Pe*(oe.length-1)))];for(const Pe of[.2,.52,.86]){const Ne=Se(Pe);gs.push([Ne[0],.1,Ne[1]])}gs.push([(pe+K)/2+.05,.1,w-.75]);for(const Pe of gs)Ki.cyl(Pe[0],Pe[2],.035,Nr,Pe[1],8),m.disc([Pe[0],Pe[1]+.003,Pe[2]],.026,[0,1,0],ze.garden,3)}const Sf={bounds:{min:[H-.9,-.3,q-.4],max:[Y+.3,O,T+2.2]},lights:[{type:"seg",a:[ne,We,L+.03],b:[ne,tt,L+.03],power:.12,range:1.5},{type:"seg",a:[me,We,L+.03],b:[me,tt,L+.03],power:.12,range:1.5},{type:"seg",a:[ot[0],N-.05,Xe],b:[ft[0],N-.05,Xe],power:.25,range:1.7},{type:"seg",a:[je,N-.05,Xe],b:[je,N-.05,Rt[2]],power:.16,range:1.5},{type:"seg",a:[mt[0],Re-.03,L-.03],b:[pn[0],Re-.03,L-.03],power:.07,range:.7}]},Co=(oe,Se)=>({type:"seg",a:oe,b:Se,power:.2,range:1.15}),bf={bounds:{min:[Ue-2.6,-.3,L-.3],max:[K+1.4,.6,w+1.6]},lights:[Co([de-.02,mn-.02,he],[de-.02,mn-.02,_e]),Co([de,mn-.02,_e+.02],[ue,mn-.02,_e+.02]),Co([ue+.02,mn-.02,_e],[ue+.02,mn-.02,he]),Co([Ue-.02,zt-.02,U],[Ue-.02,zt-.02,A]),Co([Ue,zt-.02,A+.02],[pe,zt-.02,A+.02]),Co([pe+.02,zt-.02,A],[pe+.02,zt-.02,_e]),{type:"seg",a:[(ne+me)/2,.05,L+.04],b:[(ne+me)/2,1.2,L+.04],power:.16,range:1.3},...gs.map(oe=>({type:"point",o:[oe[0],oe[1]+.06,oe[2]],power:.1,range:1.1}))]},wf={bounds:{min:[B-.4,-.3,$-4.6],max:[y+.1,F,V+2.4]},lights:[...$s.map(oe=>({type:"spot",o:[oe[0],oe[1]-.02,oe[2]],dir:[0,-1,0],cos:.42,power:1.25,range:3.6})),{type:"seg",a:[B+ht+.05,zn,$+ht],b:[B+ht+.05,zn,jt-ht],power:.07,range:2.2},{type:"seg",a:[I-ht-.05,zn,$+ht],b:[I-ht-.05,zn,jt-ht],power:.07,range:2.2}],fill:{min:[B-.05,-.1,$-.05],max:[I+.05,wn+.05,V+.3],soft:.9,amount:.2}},Wn={},gn=(oe,Se,Pe)=>{const Ne=new Wi(Se);return a1(Ne,h,{key:oe,...Pe}),Wn[oe]=Ne,Ne},si=oe=>new Ke(oe,oe),fa=ll(Sf),vs=ll(bf),da=ll(wf),pa=oe=>({color:oe,map:d.stucco.map,normalMap:d.stucco.normalMap,normalScale:si(.45),roughness:.93,metalness:0});gn("stuccoA",pa(s.stucco),{glow:fa}),gn("stuccoB",pa(s.stucco),{glow:da}),gn("neighbour",pa(s.neighbour),{glow:""}),gn("stone",{color:16777215,map:d.stone.map,normalMap:d.stone.normalMap,normalScale:si(.75),roughness:.86,metalness:0},{glow:fa}),gn("frame",{color:s.frame,roughness:.42,metalness:.12},{glow:fa}),gn("wood",{color:16777215,map:d.wood.map,normalMap:d.wood.normalMap,normalScale:si(.6),roughness:.55,metalness:0},{glow:da}),gn("porcelain",{color:16777215,map:d.porcelain.map,normalMap:d.porcelain.normalMap,normalScale:si(.3),roughness:.32,metalness:0},{glow:da}),gn("concrete",{color:16777215,map:d.concrete.map,normalMap:d.concrete.normalMap,normalScale:si(.5),roughness:.84,metalness:0},{glow:vs}),gn("paver",{color:16777215,map:d.paver.map,normalMap:d.paver.normalMap,normalScale:si(.9),roughness:.9,metalness:0},{glow:vs}),gn("lawn",{color:16777215,map:d.lawn.map,normalMap:d.lawn.normalMap,normalScale:si(.7),roughness:.95,metalness:0},{glow:vs,clay:.4}),gn("mulch",{color:16777215,map:d.mulch.map,normalMap:d.mulch.normalMap,normalScale:si(1),roughness:.95,metalness:0},{glow:vs,clay:.4}),gn("pebble",{color:16777215,map:d.pebble.map,normalMap:d.pebble.normalMap,normalScale:si(1),roughness:.62,metalness:0},{glow:vs,clay:.4}),gn("roof",{color:16777215,map:d.roof.map,normalMap:d.roof.normalMap,normalScale:si(1),roughness:.48,metalness:.12},{glow:""}),gn("dark",{color:1644567,roughness:1,metalness:0},{glow:"",clay:0}),gn("fixture",{color:2763309,roughness:.5,metalness:.3},{glow:"",clay:0});const bc=Math.min(3.2,Oe-q-.3);Wn.glass=c1(h,s,{min:[C+.25,It,Ve-bc],max:[R-.1,N-.25,Ve+.5],lamp:[(te+ie)/2+.15,N-.27,Ve-Math.min(1.5,bc*.5)],lampHalf:.36}),Wn.led=l1(h),Wn.decal=new ea({map:d.glowBeam,color:0,transparent:!0,blending:wi,depthWrite:!1,side:Yt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});const xs=new Gt;xs.name="house";const ri=new Gt;ri.name="house-lot";const wc=n.lot&&typeof n.lot.yaw=="number"?n.lot.yaw:Math.PI-e.orientationDeg*Ds;ri.rotation.y=wc,n.lot&&n.lot.centre&&ri.position.set(n.lot.centre.x,0,n.lot.centre.z),xs.add(ri);const Ef={lawn:1,mulch:1,pebble:1,paver:1,porcelain:1,glass:1,dark:1},Ks=[];for(const oe of Object.keys(v)){if(!v[oe].count)continue;const Se=v[oe].geometry();Ks.push(Se);const Pe=new ut(Se,Wn[oe]);Pe.name="house-"+oe,Pe.castShadow=!Ef[oe],Pe.receiveShadow=oe!=="glass",ri.add(Pe)}{const oe=m.geometry();Ks.push(oe);const Se=new ut(oe,Wn.led);Se.name="house-leds",ri.add(Se);const Pe=p.geometry();Ks.push(Pe);const Ne=new ut(Pe,Wn.decal);Ne.name="house-sconce-beams",Ne.renderOrder=2,ri.add(Ne)}const ma=ri.getObjectByName("house-paver");ma&&(ma.userData.noBounds=!0,ma.visible=!1),xs.updateMatrixWorld(!0);const wt=(oe,Se,Pe)=>new z(oe,Se,Pe).applyMatrix4(ri.matrixWorld),Xn=oe=>wt(oe[0],oe[1],oe[2]),Pi=(oe,Se,Pe)=>new z(oe,Se,Pe).transformDirection(ri.matrixWorld),Jt=(oe,Se)=>{const Pe=wt(oe,0,Se);return{x:Pe.x,z:Pe.z}},eo=e.panels,Li=eo.tiltDeg*Ds;let rn;eo.roof==="tall"?rn={x0:H+.4,x1:Y-.4,z0:q+.4,z1:T-ae-.35,y:(oe,Se)=>bn(Se)}:eo.roof==="low"?rn={x0:B+.35,x1:I-.35,z0:$+.35,z1:jt-.35,y:oe=>Ai(oe)}:rn={x0:C+.42,x1:k-.42,z0:se+.45,z1:$-.45,y:(oe,Se)=>Fn(Se)};const Tf=Math.max(.5,rn.x1-rn.x0),Af=Math.max(.5,rn.z1-rn.z0),ai=yc(eo,Tf,Af/Math.cos(Li)),ga=ai.height*Math.cos(Li),Js=Math.min(rn.x1-ai.width,Math.max(rn.x0,rn.x0+eo.offset[0])),Ec=Math.min(rn.z1-ga,Math.max(rn.z0,rn.z0-eo.offset[1])),_s=Ec+ga,Cf=Math.max(rn.y(Js,_s),rn.y(Js+ai.width,_s))+.16,Tc=oe=>Cf+(_s-oe)/Math.cos(Li)*Math.sin(Li),Ac=Js+ai.width/2,va=(Ec+_s)/2,Cc=Tc(va),Rc=Pi(1,0,0),Pc=Pi(0,Math.sin(Li),-Math.cos(Li)),Lc=Pi(0,Math.cos(Li),Math.sin(Li));a.roofPlane={origin:wt(Ac,Cc,va),uAxis:Rc,vAxis:Pc,normal:Lc,size:[ai.width,ai.height],roof:eo.roof},a.panelLayout=ai,a.panelCentre=wt(Ac,Cc+is,va),a.panelCorners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([oe,Se])=>a.roofPlane.origin.clone().addScaledVector(Rc,oe*ai.width/2).addScaledVector(Pc,Se*ai.height/2).addScaledVector(Lc,is)),a.panelLegs=[];for(const oe of[.04,.5,.96])for(const Se of[.03,.5,.97]){const Pe=Js+ai.width*oe,Ne=_s-ga*Se,lt=Tc(Ne)+is-.05,_t=rn.y(Pe,Ne)+.01;lt-_t>.06&&a.panelLegs.push({top:wt(Pe,lt,Ne),bottom:wt(Pe,_t,Ne)})}a.ledLines=[[wt(ne,tt,St),wt(ne,We,St)],[wt(me,tt,St),wt(me,We,St)]],a.ledFrame=[Xn(ft),Xn(ot),Xn(Rt)],a.stepEdges=[Xn(Ci),Xn(bt),Xn(Ot),Xn(Vt),Xn(Lt),wt(pe,Lt[1],A)],a.stepSlabs=[{min:wt(de,It-Bi,he),max:wt(ue,It,_e),y:It},{min:wt(Ue,fo-Bi,U),max:wt(pe,fo,A),y:fo}],a.coinTray=wt(be,.055,Le),a.coinPad={centre:a.coinTray,radius:ce},a.sidewalk={from:wt(G+.7,li,w+.6),to:wt(y-.7,li,w+.6)},a.inverter=wt(B+.005,It+1.45,V-1.35),a.inverterNormal=Pi(1,0,0),a.carport={centre:wt((B+I)/2,It,V-e.carport.depth/2),right:Pi(1,0,0),street:Pi(0,0,1),width:I-B,depth:e.carport.depth},a.door=wt((X+k)/2,(It+j)/2,$+.05),a.doorSize=[k-.03-X,j-It],a.windows=[{centre:wt((te+ie)/2,(J+re)/2,Ve),size:[ie-te,re-J],normal:Pi(0,0,1)}],a.carportSpots=$s.map(Xn),a.gardenSpots=gs.map(Xn),a.sconces=ha.map(Xn);const Dc=Math.min(Math.max(e.palm.x,b+.7),de-1.2),Uc=T+Math.min(e.palm.z,M-.6);a.palm={...Jt(Dc,Uc),height:e.palm.height},a.flowerPatch={...Jt(Dc,Uc),r:.5},a.bushes=[{...Jt(de-.42,T+.6*E),r:.22},{...Jt(de-.52,T+1.35*E),r:.25},{...Jt(Ue-.42,T+2.45*E),r:.28},{...Jt(Ue-.5,T+3.4*E),r:.3}],a.shrubs=[{...Jt(ne-.16,L+.3),kind:"yellow"},{...Jt(me+.05,L+.34),kind:"yellow"},{...Jt(me+.38,L+.28),kind:"red"},{...Jt((pe+K)/2-.1,_e+.75),kind:"green"},{...Jt((pe+K)/2+.05,_e+1.45),kind:"green"},{...Jt((pe+K)/2-.12,_e+2.05),kind:"green"},{...Jt(y-.33,V+.7),kind:"green"},{...Jt(y-.33,V+1.5),kind:"green"},{...Jt(y-.33,V+2.3),kind:"green"},{...Jt(y-.33,V+3.1),kind:"green"},{...Jt(b+.3,L+.5),kind:"green"},{...Jt(b+.32,L-.4),kind:"green"}],a.lawn=Ie.map(oe=>wt(oe[0],0,oe[1])),a.bed=Be.map(oe=>wt(oe[0],Nr,oe[1])),a.bedCurve=ee.map(oe=>wt(oe[0],0,oe[1]));{const oe=wt(G,0,W),Se=wt(y,0,w);a.lotMin=new z(Math.min(oe.x,Se.x),0,Math.min(oe.z,Se.z)),a.lotMax=new z(Math.max(oe.x,Se.x),0,Math.max(oe.z,Se.z))}a.groundY=0,a.lotYaw=wc,a.terrain=ke,a.street={y:li,depth:t.street},a.islandRadius=Math.hypot(S/2+ke.right,_/2+ke.front),a.boundsSphere=new $i(wt(.5*(ke.right-ke.left),O/2,.5*(ke.front-ke.back)),Math.hypot(S/2+2.1,_/2+2.3,O/2)),a.facade={centre:wt((H+y)/2,2.2,T),normal:Pi(0,0,1),tallTop:O,lowTop:F},n.leds={uniforms:h,gain:ze,color:h.uLedColor.value,path:{linesEnd:Ao,slabA:[Vn,Ri],slabB:[Zs,Ji],length:Ji},night:0};const xa=xf(n);xs.add(xa.object),a.panelsBuilt=!0;const Rf=new Te(.16,.36,.78),Pf=new Te(.62,.76,.95),Lf=new Te(.1,.17,.36),Df=new Te(.52,.5,.56),Uf=new Te(.012,.018,.045),If=new Te(.035,.045,.08);let Ro=-1,Ic=n.theme||"light";return{object:xs,panels:!0,layout:t,update(oe,Se,Pe){const Ne=oe&&oe.sun?oe.sun.el:45,lt=Mf(Ne);h.uLedNight.value=lt,n.leds.night=lt;const _t=oe&&oe.status==="no_data"?1:0;Ro<0||!(Pe>0)||n.motion!=="full"?Ro=_t:Ro+=(_t-Ro)*Math.min(1,Pe*3.5),h.uHouseClay.value=Ro;const ct=n.env;if(ct&&ct.skyZenith&&ct.skyHorizon)h.uGlassZenith.value.copy(ct.skyZenith),h.uGlassHorizon.value.copy(ct.skyHorizon);else{const Mt=Jl(-4,12,Ne),Pn=Jl(-4,-14,Ne);h.uGlassZenith.value.copy(Lf).lerp(Rf,Mt).lerp(Uf,Pn),h.uGlassHorizon.value.copy(Df).lerp(Pf,Mt).lerp(If,Pn)}const rt=.55*lt*(1-Ro);Wn.decal.color.setRGB(h.uLedColor.value.r*rt,h.uLedColor.value.g*rt,h.uLedColor.value.b*rt),Wn.decal.visible=lt>.004,xa.update(oe,Se,Pe)},setTheme(oe){return Ic=oe==="dark"?"dark":"light",Ic},dispose(){xa.dispose();for(const oe of Ks)oe.dispose();for(const oe of Object.keys(Wn))Wn[oe].dispose();d.dispose(),n.leds&&n.leds.uniforms===h&&(n.leds=null)}}}const h1=Object.freeze(Object.defineProperty({__proto__:null,LED_GAIN:_f,buildHouse:u1,houseLayout:yf,ledNightFactor:Mf},Symbol.toStringTag,{value:"Module"}));export{d1 as createHeroScene,d1 as default};
