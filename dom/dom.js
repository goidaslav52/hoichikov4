/* Собрано из dom/src. three.js: MIT, threejs.org */
(()=>{var Tp=Object.defineProperty;var Ap=(n,t,e)=>t in n?Tp(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var uu=(n,t,e)=>Ap(n,typeof t!="symbol"?t+"":t,e);var Ep=0,fu=1,Rp=2;var Qa=1,Cp=2,Di=3,hs=0,Ln=1,Mn=2,as=0,br=1,du=2,pu=3,mu=4,Pp=5,Es=100,Ip=101,Lp=102,gu=103,xu=104,Up=200,Dp=201,zp=202,Np=203,vc=204,bc=205,Op=206,Fp=207,Bp=208,kp=209,Gp=210,Vp=211,Hp=212,Wp=213,Xp=214,Yp=0,qp=1,Zp=2,va=3,Jp=4,$p=5,Kp=6,jp=7,mh=0,Qp=1,tm=2,Ti=0,em=1,nm=2,im=3,sm=4,rm=5,om=6,am=7;var Jf=300,Mr=301,Tr=302,Sc=303,wc=304,tl=306,oo=1e3,cn=1001,Mc=1002,Sn=1003,_u=1004;var Yr=1005;var Cn=1006,zl=1007;var Cs=1008;var ls=1009,lm=1010,cm=1011,gh=1012,$f=1013,os=1014,wi=1015,ao=1016,Kf=1017,jf=1018,Is=1020,hm=1021,gi=1023,um=1024,fm=1025,Ls=1026,Ar=1027,Qf=1028,td=1029,dm=1030,ed=1031,nd=1033,Nl=33776,Ol=33777,Fl=33778,Bl=33779,yu=35840,vu=35841,bu=35842,Su=35843,id=36196,wu=37492,Mu=37496,Tu=37808,Au=37809,Eu=37810,Ru=37811,Cu=37812,Pu=37813,Iu=37814,Lu=37815,Uu=37816,Du=37817,zu=37818,Nu=37819,Ou=37820,Fu=37821,kl=36492,Bu=36494,ku=36495,pm=36283,Gu=36284,Vu=36285,Hu=36286;var ba=2300,Sa=2301,Gl=2302,Wu=2400,Xu=2401,Yu=2402;var mm=3200,gm=3201,xh=0,xm=1,rs="",rn="srgb",ds="srgb-linear",_h="display-p3",el="display-p3-linear",wa="linear",Be="srgb",Ma="rec709",Ta="p3";var Ks=7680;var qu=519,_m=512,ym=513,vm=514,sd=515,bm=516,Sm=517,wm=518,Mm=519,Tc=35044;var Zu="300 es",Ac=1035,Ni=2e3,Aa=2001,us=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let r=this._listeners[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vl=Math.PI/180,Ec=180/Math.PI;function Oi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]).toLowerCase()}function wn(n,t,e){return Math.max(t,Math.min(e,n))}function Tm(n,t){return(n%t+t)%t}function Hl(n,t,e){return(1-e)*n+e*t}function Ju(n){return(n&n-1)===0&&n!==0}function Rc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Mi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function De(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var xt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(wn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ve=class n{constructor(t,e,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c)}set(t,e,i,r,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],p=i[5],x=i[8],y=r[0],m=r[3],g=r[6],A=r[1],v=r[4],M=r[7],N=r[2],L=r[5],O=r[8];return s[0]=o*y+a*A+l*N,s[3]=o*m+a*v+l*L,s[6]=o*g+a*M+l*O,s[1]=c*y+h*A+f*N,s[4]=c*m+h*v+f*L,s[7]=c*g+h*M+f*O,s[2]=d*y+p*A+x*N,s[5]=d*m+p*v+x*L,s[8]=d*g+p*M+x*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*s,p=c*s-o*l,x=e*f+i*d+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=f*y,t[1]=(r*c-h*i)*y,t[2]=(a*i-r*o)*y,t[3]=d*y,t[4]=(h*e-r*l)*y,t[5]=(r*s-a*e)*y,t[6]=p*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*s)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Wl.makeScale(t,e)),this}rotate(t){return this.premultiply(Wl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wl=new ve;function rd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ea(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Am(){let n=Ea("canvas");return n.style.display="block",n}var $u={};function od(n){n in $u||($u[n]=!0,console.warn(n))}var Ku=new ve().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ju=new ve().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Xo={[ds]:{transfer:wa,primaries:Ma,toReference:n=>n,fromReference:n=>n},[rn]:{transfer:Be,primaries:Ma,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[el]:{transfer:wa,primaries:Ta,toReference:n=>n.applyMatrix3(ju),fromReference:n=>n.applyMatrix3(Ku)},[_h]:{transfer:Be,primaries:Ta,toReference:n=>n.convertSRGBToLinear().applyMatrix3(ju),fromReference:n=>n.applyMatrix3(Ku).convertLinearToSRGB()}},Em=new Set([ds,el]),ze={enabled:!0,_workingColorSpace:ds,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Em.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Xo[t].toReference,r=Xo[e].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Xo[n].primaries},getTransfer:function(n){return n===rs?wa:Xo[n].transfer}};function Sr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var js,Ra=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{js===void 0&&(js=Ea("canvas")),js.width=t.width,js.height=t.height;let i=js.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=js}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ea("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Sr(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Sr(e[i]/255)*255):e[i]=Sr(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rm=0,Ca=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Oi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Yl(r[o].image)):s.push(Yl(r[o]))}else s=Yl(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function Yl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ra.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cm=0,Hn=class n extends us{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=cn,r=cn,s=Cn,o=Cs,a=gi,l=ls,c=n.DEFAULT_ANISOTROPY,h=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Oi(),this.name="",this.source=new Ca(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oo:t.x=t.x-Math.floor(t.x);break;case cn:t.x=t.x<0?0:1;break;case Mc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oo:t.y=t.y-Math.floor(t.y);break;case cn:t.y=t.y<0?0:1;break;case Mc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Jf;Hn.DEFAULT_ANISOTROPY=1;var Xe=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],x=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+y)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,M=(p+1)/2,N=(g+1)/2,L=(h+d)/4,O=(f+y)/4,q=(x+m)/4;return v>M&&v>N?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=L/i,s=O/i):M>N?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=L/r,s=q/r):N<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(N),i=O/s,r=q/s),this.set(i,r,s,e),this}let A=Math.sqrt((m-x)*(m-x)+(f-y)*(f-y)+(d-h)*(d-h));return Math.abs(A)<.001&&(A=1),this.x=(m-x)/A,this.y=(f-y)/A,this.z=(d-h)/A,this.w=Math.acos((c+p+g-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cc=class extends us{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e);let r={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},i);let s=new Hn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ca(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fi=class extends Cc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Pa=class extends Hn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pc=class extends Hn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3],d=s[o+0],p=s[o+1],x=s[o+2],y=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=x,t[e+3]=y;return}if(f!==y||l!==d||c!==p||h!==x){let m=1-a,g=l*d+c*p+h*x+f*y,A=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let N=Math.sqrt(v),L=Math.atan2(N,g*A);m=Math.sin(m*L)/N,a=Math.sin(a*L)/N}let M=a*A;if(l=l*m+d*M,c=c*m+p*M,h=h*m+x*M,f=f*m+y*M,m===1-a){let N=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=N,c*=N,h*=N,f*=N}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=s[o],d=s[o+1],p=s[o+2],x=s[o+3];return t[e]=a*x+h*f+l*p-c*d,t[e+1]=l*x+h*d+c*f-a*p,t[e+2]=c*x+h*p+a*d-l*f,t[e+3]=h*x-a*f-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),f=a(s/2),d=l(i/2),p=l(r/2),x=l(s/2);switch(o){case"XYZ":this._x=d*h*f+c*p*x,this._y=c*p*f-d*h*x,this._z=c*h*x+d*p*f,this._w=c*h*f-d*p*x;break;case"YXZ":this._x=d*h*f+c*p*x,this._y=c*p*f-d*h*x,this._z=c*h*x-d*p*f,this._w=c*h*f+d*p*x;break;case"ZXY":this._x=d*h*f-c*p*x,this._y=c*p*f+d*h*x,this._z=c*h*x+d*p*f,this._w=c*h*f-d*p*x;break;case"ZYX":this._x=d*h*f-c*p*x,this._y=c*p*f+d*h*x,this._z=c*h*x-d*p*f,this._w=c*h*f+d*p*x;break;case"YZX":this._x=d*h*f+c*p*x,this._y=c*p*f+d*h*x,this._z=c*h*x-d*p*f,this._w=c*h*f-d*p*x;break;case"XZY":this._x=d*h*f-c*p*x,this._y=c*p*f-d*h*x,this._z=c*h*x+d*p*f,this._w=c*h*f+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(wn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*r+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),h=2*(a*e-s*r),f=2*(s*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-s*f,this.z=r+l*f+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ql.copy(this).projectOnVector(t),this.sub(ql)}reflect(t){return this.sub(ql.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(wn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ql=new V,Qu=new si,Bi=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,di):di.fromBufferAttribute(s,o),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yo.copy(i.boundingBox)),Yo.applyMatrix4(t.matrixWorld),this.union(Yo)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qr),qo.subVectors(this.max,qr),Qs.subVectors(t.a,qr),tr.subVectors(t.b,qr),er.subVectors(t.c,qr),Qi.subVectors(tr,Qs),ts.subVectors(er,tr),vs.subVectors(Qs,er);let e=[0,-Qi.z,Qi.y,0,-ts.z,ts.y,0,-vs.z,vs.y,Qi.z,0,-Qi.x,ts.z,0,-ts.x,vs.z,0,-vs.x,-Qi.y,Qi.x,0,-ts.y,ts.x,0,-vs.y,vs.x,0];return!Zl(e,Qs,tr,er,qo)||(e=[1,0,0,0,1,0,0,0,1],!Zl(e,Qs,tr,er,qo))?!1:(Zo.crossVectors(Qi,ts),e=[Zo.x,Zo.y,Zo.z],Zl(e,Qs,tr,er,qo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ci=[new V,new V,new V,new V,new V,new V,new V,new V],di=new V,Yo=new Bi,Qs=new V,tr=new V,er=new V,Qi=new V,ts=new V,vs=new V,qr=new V,qo=new V,Zo=new V,bs=new V;function Zl(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){bs.fromArray(n,s);let a=r.x*Math.abs(bs.x)+r.y*Math.abs(bs.y)+r.z*Math.abs(bs.z),l=t.dot(bs),c=e.dot(bs),h=i.dot(bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Pm=new Bi,Zr=new V,Jl=new V,Us=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Pm.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zr.subVectors(t,this.center);let e=Zr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Zr,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zr.copy(t.center).add(Jl)),this.expandByPoint(Zr.copy(t.center).sub(Jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pi=new V,$l=new V,Jo=new V,es=new V,Kl=new V,$o=new V,jl=new V,Ia=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){$l.copy(t).add(e).multiplyScalar(.5),Jo.copy(e).sub(t).normalize(),es.copy(this.origin).sub($l);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Jo),a=es.dot(this.direction),l=-es.dot(Jo),c=es.lengthSq(),h=Math.abs(1-o*o),f,d,p,x;if(h>0)if(f=o*l-a,d=o*a-l,x=s*h,f>=0)if(d>=-x)if(d<=x){let y=1/h;f*=y,d*=y,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-x?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c):d<=x?(f=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy($l).addScaledVector(Jo,d),p}intersectSphere(t,e){Pi.subVectors(t.center,this.origin);let i=Pi.dot(this.direction),r=Pi.dot(Pi)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,i,r,s){Kl.subVectors(e,t),$o.subVectors(i,t),jl.crossVectors(Kl,$o);let o=this.direction.dot(jl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;es.subVectors(this.origin,t);let l=a*this.direction.dot($o.crossVectors(es,$o));if(l<0)return null;let c=a*this.direction.dot(Kl.cross(es));if(c<0||l+c>o)return null;let h=-a*es.dot(jl);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class n{constructor(t,e,i,r,s,o,a,l,c,h,f,d,p,x,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c,h,f,d,p,x,y,m)}set(t,e,i,r,s,o,a,l,c,h,f,d,p,x,y,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=d,g[3]=p,g[7]=x,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/nr.setFromMatrixColumn(t,0).length(),s=1/nr.setFromMatrixColumn(t,1).length(),o=1/nr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let d=o*h,p=o*f,x=a*h,y=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+x*c,e[5]=d-y*c,e[9]=-a*l,e[2]=y-d*c,e[6]=x+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,p=l*f,x=c*h,y=c*f;e[0]=d+y*a,e[4]=x*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-x,e[6]=y+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,p=l*f,x=c*h,y=c*f;e[0]=d-y*a,e[4]=-o*f,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,p=o*f,x=a*h,y=a*f;e[0]=l*h,e[4]=x*c-p,e[8]=d*c+y,e[1]=l*f,e[5]=y*c+d,e[9]=p*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,x=a*l,y=a*c;e[0]=l*h,e[4]=y-d*f,e[8]=x*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+x,e[10]=d-y*f}else if(t.order==="XZY"){let d=o*l,p=o*c,x=a*l,y=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+y,e[5]=o*h,e[9]=p*f-x,e[2]=x*f-p,e[6]=a*h,e[10]=y*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Im,t,Lm)}lookAt(t,e,i){let r=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),ns.crossVectors(i,$n),ns.lengthSq()===0&&(Math.abs(i.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),ns.crossVectors(i,$n)),ns.normalize(),Ko.crossVectors($n,ns),r[0]=ns.x,r[4]=Ko.x,r[8]=$n.x,r[1]=ns.y,r[5]=Ko.y,r[9]=$n.y,r[2]=ns.z,r[6]=Ko.z,r[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],p=i[13],x=i[2],y=i[6],m=i[10],g=i[14],A=i[3],v=i[7],M=i[11],N=i[15],L=r[0],O=r[4],q=r[8],Z=r[12],w=r[1],R=r[5],rt=r[9],dt=r[13],W=r[2],ct=r[6],tt=r[10],mt=r[14],ut=r[3],ht=r[7],Tt=r[11],Et=r[15];return s[0]=o*L+a*w+l*W+c*ut,s[4]=o*O+a*R+l*ct+c*ht,s[8]=o*q+a*rt+l*tt+c*Tt,s[12]=o*Z+a*dt+l*mt+c*Et,s[1]=h*L+f*w+d*W+p*ut,s[5]=h*O+f*R+d*ct+p*ht,s[9]=h*q+f*rt+d*tt+p*Tt,s[13]=h*Z+f*dt+d*mt+p*Et,s[2]=x*L+y*w+m*W+g*ut,s[6]=x*O+y*R+m*ct+g*ht,s[10]=x*q+y*rt+m*tt+g*Tt,s[14]=x*Z+y*dt+m*mt+g*Et,s[3]=A*L+v*w+M*W+N*ut,s[7]=A*O+v*R+M*ct+N*ht,s[11]=A*q+v*rt+M*tt+N*Tt,s[15]=A*Z+v*dt+M*mt+N*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],p=t[14],x=t[3],y=t[7],m=t[11],g=t[15];return x*(+s*l*f-r*c*f-s*a*d+i*c*d+r*a*p-i*l*p)+y*(+e*l*p-e*c*d+s*o*d-r*o*p+r*c*h-s*l*h)+m*(+e*c*f-e*a*p-s*o*f+i*o*p+s*a*h-i*c*h)+g*(-r*a*h-e*l*f+e*a*d+r*o*f-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],p=t[11],x=t[12],y=t[13],m=t[14],g=t[15],A=f*m*c-y*d*c+y*l*p-a*m*p-f*l*g+a*d*g,v=x*d*c-h*m*c-x*l*p+o*m*p+h*l*g-o*d*g,M=h*y*c-x*f*c+x*a*p-o*y*p-h*a*g+o*f*g,N=x*f*l-h*y*l-x*a*d+o*y*d+h*a*m-o*f*m,L=e*A+i*v+r*M+s*N;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/L;return t[0]=A*O,t[1]=(y*d*s-f*m*s-y*r*p+i*m*p+f*r*g-i*d*g)*O,t[2]=(a*m*s-y*l*s+y*r*c-i*m*c-a*r*g+i*l*g)*O,t[3]=(f*l*s-a*d*s-f*r*c+i*d*c+a*r*p-i*l*p)*O,t[4]=v*O,t[5]=(h*m*s-x*d*s+x*r*p-e*m*p-h*r*g+e*d*g)*O,t[6]=(x*l*s-o*m*s-x*r*c+e*m*c+o*r*g-e*l*g)*O,t[7]=(o*d*s-h*l*s+h*r*c-e*d*c-o*r*p+e*l*p)*O,t[8]=M*O,t[9]=(x*f*s-h*y*s-x*i*p+e*y*p+h*i*g-e*f*g)*O,t[10]=(o*y*s-x*a*s+x*i*c-e*y*c-o*i*g+e*a*g)*O,t[11]=(h*a*s-o*f*s-h*i*c+e*f*c+o*i*p-e*a*p)*O,t[12]=N*O,t[13]=(h*y*r-x*f*r+x*i*d-e*y*d-h*i*m+e*f*m)*O,t[14]=(x*a*r-o*y*r-x*i*l+e*y*l+o*i*m-e*a*m)*O,t[15]=(o*f*r-h*a*r+h*i*l-e*f*l-o*i*d+e*a*d)*O,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,f=a+a,d=s*c,p=s*h,x=s*f,y=o*h,m=o*f,g=a*f,A=l*c,v=l*h,M=l*f,N=i.x,L=i.y,O=i.z;return r[0]=(1-(y+g))*N,r[1]=(p+M)*N,r[2]=(x-v)*N,r[3]=0,r[4]=(p-M)*L,r[5]=(1-(d+g))*L,r[6]=(m+A)*L,r[7]=0,r[8]=(x+v)*O,r[9]=(m-A)*O,r[10]=(1-(d+y))*O,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=nr.set(r[0],r[1],r[2]).length(),o=nr.set(r[4],r[5],r[6]).length(),a=nr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],pi.copy(this);let c=1/s,h=1/o,f=1/a;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=f,pi.elements[9]*=f,pi.elements[10]*=f,e.setFromRotationMatrix(pi),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=Ni){let l=this.elements,c=2*s/(e-t),h=2*s/(i-r),f=(e+t)/(e-t),d=(i+r)/(i-r),p,x;if(a===Ni)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Aa)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=Ni){let l=this.elements,c=1/(e-t),h=1/(i-r),f=1/(o-s),d=(e+t)*c,p=(i+r)*h,x,y;if(a===Ni)x=(o+s)*f,y=-2*f;else if(a===Aa)x=s*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},nr=new V,pi=new Pe,Im=new V(0,0,0),Lm=new V(1,1,1),ns=new V,Ko=new V,$n=new V,tf=new Pe,ef=new si,Wn=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],f=r[2],d=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(wn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-wn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(wn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-wn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(wn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-wn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return tf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ef.setFromEuler(this),this.setFromQuaternion(ef,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var lo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Um=0,nf=new V,ir=new si,Ii=new Pe,jo=new V,Jr=new V,Dm=new V,zm=new si,sf=new V(1,0,0),rf=new V(0,1,0),of=new V(0,0,1),Nm={type:"added"},Om={type:"removed"},Ql={type:"childadded",child:null},tc={type:"childremoved",child:null},Dn=class n extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new Wn,i=new si,r=new V(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pe},normalMatrix:{value:new ve}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.multiply(ir),this}rotateOnWorldAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.premultiply(ir),this}rotateX(t){return this.rotateOnAxis(sf,t)}rotateY(t){return this.rotateOnAxis(rf,t)}rotateZ(t){return this.rotateOnAxis(of,t)}translateOnAxis(t,e){return nf.copy(t).applyQuaternion(this.quaternion),this.position.add(nf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sf,t)}translateY(t){return this.translateOnAxis(rf,t)}translateZ(t){return this.translateOnAxis(of,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?jo.copy(t):jo.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(Jr,jo,this.up):Ii.lookAt(jo,Jr,this.up),this.quaternion.setFromRotationMatrix(Ii),r&&(Ii.extractRotation(r.matrixWorld),ir.setFromRotationMatrix(Ii),this.quaternion.premultiply(ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Nm),Ql.child=t,this.dispatchEvent(Ql),Ql.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Om),tc.child=t,this.dispatchEvent(tc),tc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ii),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,t,Dm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,zm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++){let s=e[i];(s.matrixWorldAutoUpdate===!0||t===!0)&&s.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++){let a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};Dn.DEFAULT_UP=new V(0,1,0);Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mi=new V,Li=new V,ec=new V,Ui=new V,sr=new V,rr=new V,af=new V,nc=new V,ic=new V,sc=new V,Ps=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),mi.subVectors(t,e),r.cross(mi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){mi.subVectors(r,e),Li.subVectors(i,e),ec.subVectors(t,e);let o=mi.dot(mi),a=mi.dot(Li),l=mi.dot(ec),c=Li.dot(Li),h=Li.dot(ec),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,p=(c*l-a*h)*d,x=(o*h-a*l)*d;return s.set(1-p-x,x,p)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,i,r,s,o,a,l){return this.getBarycoord(t,e,i,r,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ui.x),l.addScaledVector(o,Ui.y),l.addScaledVector(a,Ui.z),l)}static isFrontFacing(t,e,i,r){return mi.subVectors(i,e),Li.subVectors(t,e),mi.cross(Li).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),mi.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;sr.subVectors(r,i),rr.subVectors(s,i),nc.subVectors(t,i);let l=sr.dot(nc),c=rr.dot(nc);if(l<=0&&c<=0)return e.copy(i);ic.subVectors(t,r);let h=sr.dot(ic),f=rr.dot(ic);if(h>=0&&f<=h)return e.copy(r);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(sr,o);sc.subVectors(t,s);let p=sr.dot(sc),x=rr.dot(sc);if(x>=0&&p<=x)return e.copy(s);let y=p*c-l*x;if(y<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(i).addScaledVector(rr,a);let m=h*x-p*f;if(m<=0&&f-h>=0&&p-x>=0)return af.subVectors(s,r),a=(f-h)/(f-h+(p-x)),e.copy(r).addScaledVector(af,a);let g=1/(m+y+d);return o=y*g,a=d*g,e.copy(i).addScaledVector(sr,o).addScaledVector(rr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},Qo={h:0,s:0,l:0};function rc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var be=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ze.toWorkingColorSpace(this,e),this}setRGB(t,e,i,r=ze.workingColorSpace){return this.r=t,this.g=e,this.b=i,ze.toWorkingColorSpace(this,r),this}setHSL(t,e,i,r=ze.workingColorSpace){if(t=Tm(t,1),e=wn(e,0,1),i=wn(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=rc(o,s,t+1/3),this.g=rc(o,s,t),this.b=rc(o,s,t-1/3)}return ze.toWorkingColorSpace(this,r),this}setStyle(t,e=rn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let i=ad[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Sr(t.r),this.g=Sr(t.g),this.b=Sr(t.b),this}copyLinearToSRGB(t){return this.r=Xl(t.r),this.g=Xl(t.g),this.b=Xl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return ze.fromWorkingColorSpace(Rn.copy(this),t),Math.round(wn(Rn.r*255,0,255))*65536+Math.round(wn(Rn.g*255,0,255))*256+Math.round(wn(Rn.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ze.workingColorSpace){ze.fromWorkingColorSpace(Rn.copy(this),e);let i=Rn.r,r=Rn.g,s=Rn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ze.workingColorSpace){return ze.fromWorkingColorSpace(Rn.copy(this),e),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=rn){ze.fromWorkingColorSpace(Rn.copy(this),t);let e=Rn.r,i=Rn.g,r=Rn.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(is),this.setHSL(is.h+t,is.s+e,is.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(is),t.getHSL(Qo);let i=Hl(is.h,Qo.h,e),r=Hl(is.s,Qo.s,e),s=Hl(is.l,Qo.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new be;be.NAMES=ad;var Fm=0,ki=class extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=br,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vc,this.blendDst=bc,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=va,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ks,this.stencilZFail=Ks,this.stencilZPass=Ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==br&&(i.blending=this.blending),this.side!==hs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==vc&&(i.blendSrc=this.blendSrc),this.blendDst!==bc&&(i.blendDst=this.blendDst),this.blendEquation!==Es&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==va&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ks&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ks&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ks&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},on=class extends ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ln=new V,ta=new xt,Un=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Tc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return od("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix3(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Mi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=De(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mi(e,this.array)),e}setX(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mi(e,this.array)),e}setY(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mi(e,this.array)),e}setW(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),i=De(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),i=De(i,this.array),r=De(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),i=De(i,this.array),r=De(r,this.array),s=De(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Tc&&(t.usage=this.usage),t}};var La=class extends Un{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ua=class extends Un{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ge=class extends Un{constructor(t,e,i){super(new Float32Array(t),e,i)}},Bm=0,ii=new Pe,oc=new Dn,or=new V,Kn=new Bi,$r=new Bi,xn=new V,Ye=class n extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rd(t)?Ua:La)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ve().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,i){return ii.makeTranslation(t,e,i),this.applyMatrix4(ii),this}scale(t,e,i){return ii.makeScale(t,e,i),this.applyMatrix4(ii),this}lookAt(t){return oc.lookAt(t),oc.updateMatrix(),this.applyMatrix4(oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(t){let e=[];for(let i=0,r=t.length;i<r;i++){let s=t[i];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ge(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];Kn.setFromBufferAttribute(s),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(Kn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(Kn.min,$r.min),Kn.expandByPoint(xn),xn.addVectors(Kn.max,$r.max),Kn.expandByPoint(xn)):(Kn.expandByPoint($r.min),Kn.expandByPoint($r.max))}Kn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)xn.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(xn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)xn.fromBufferAttribute(a,c),l&&(or.fromBufferAttribute(t,c),xn.add(or)),r=Math.max(r,i.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Un(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let q=0;q<i.count;q++)a[q]=new V,l[q]=new V;let c=new V,h=new V,f=new V,d=new xt,p=new xt,x=new xt,y=new V,m=new V;function g(q,Z,w){c.fromBufferAttribute(i,q),h.fromBufferAttribute(i,Z),f.fromBufferAttribute(i,w),d.fromBufferAttribute(s,q),p.fromBufferAttribute(s,Z),x.fromBufferAttribute(s,w),h.sub(c),f.sub(c),p.sub(d),x.sub(d);let R=1/(p.x*x.y-x.x*p.y);isFinite(R)&&(y.copy(h).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(R),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(R),a[q].add(y),a[Z].add(y),a[w].add(y),l[q].add(m),l[Z].add(m),l[w].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let q=0,Z=A.length;q<Z;++q){let w=A[q],R=w.start,rt=w.count;for(let dt=R,W=R+rt;dt<W;dt+=3)g(t.getX(dt+0),t.getX(dt+1),t.getX(dt+2))}let v=new V,M=new V,N=new V,L=new V;function O(q){N.fromBufferAttribute(r,q),L.copy(N);let Z=a[q];v.copy(Z),v.sub(N.multiplyScalar(N.dot(Z))).normalize(),M.crossVectors(L,Z);let R=M.dot(l[q])<0?-1:1;o.setXYZW(q,v.x,v.y,v.z,R)}for(let q=0,Z=A.length;q<Z;++q){let w=A[q],R=w.start,rt=w.count;for(let dt=R,W=R+rt;dt<W;dt+=3)O(t.getX(dt+0)),O(t.getX(dt+1)),O(t.getX(dt+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Un(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new V,s=new V,o=new V,a=new V,l=new V,c=new V,h=new V,f=new V;if(t)for(let d=0,p=t.count;d<p;d+=3){let x=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(e,x),s.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),p=0,x=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let g=0;g<h;g++)d[x++]=c[p++]}return new Un(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],f=s[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},lf=new Pe,Ss=new Ia,ea=new Us,cf=new V,ar=new V,lr=new V,cr=new V,ac=new V,na=new V,ia=new xt,sa=new xt,ra=new xt,hf=new V,uf=new V,ff=new V,oa=new V,aa=new V,Ne=class extends Dn{constructor(t=new Ye,e=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){na.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],f=s[l];h!==0&&(ac.fromBufferAttribute(f,t),o?na.addScaledVector(ac,h):na.addScaledVector(ac.sub(e),h))}e.add(na)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ea.copy(i.boundingSphere),ea.applyMatrix4(s),Ss.copy(t.ray).recast(t.near),!(ea.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(ea,cf)===null||Ss.origin.distanceToSquared(cf)>(t.far-t.near)**2))&&(lf.copy(s).invert(),Ss.copy(t.ray).applyMatrix4(lf),!(i.boundingBox!==null&&Ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ss)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=d.length;x<y;x++){let m=d[x],g=o[m.materialIndex],A=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=A,N=v;M<N;M+=3){let L=a.getX(M),O=a.getX(M+1),q=a.getX(M+2);r=la(this,g,t,i,c,h,f,L,O,q),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let x=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=x,g=y;m<g;m+=3){let A=a.getX(m),v=a.getX(m+1),M=a.getX(m+2);r=la(this,o,t,i,c,h,f,A,v,M),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,y=d.length;x<y;x++){let m=d[x],g=o[m.materialIndex],A=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=A,N=v;M<N;M+=3){let L=M,O=M+1,q=M+2;r=la(this,g,t,i,c,h,f,L,O,q),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let x=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=x,g=y;m<g;m+=3){let A=m,v=m+1,M=m+2;r=la(this,o,t,i,c,h,f,A,v,M),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function km(n,t,e,i,r,s,o,a){let l;if(t.side===Ln?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===hs,a),l===null)return null;aa.copy(a),aa.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(aa);return c<e.near||c>e.far?null:{distance:c,point:aa.clone(),object:n}}function la(n,t,e,i,r,s,o,a,l,c){n.getVertexPosition(a,ar),n.getVertexPosition(l,lr),n.getVertexPosition(c,cr);let h=km(n,t,e,i,ar,lr,cr,oa);if(h){r&&(ia.fromBufferAttribute(r,a),sa.fromBufferAttribute(r,l),ra.fromBufferAttribute(r,c),h.uv=Ps.getInterpolation(oa,ar,lr,cr,ia,sa,ra,new xt)),s&&(ia.fromBufferAttribute(s,a),sa.fromBufferAttribute(s,l),ra.fromBufferAttribute(s,c),h.uv1=Ps.getInterpolation(oa,ar,lr,cr,ia,sa,ra,new xt)),o&&(hf.fromBufferAttribute(o,a),uf.fromBufferAttribute(o,l),ff.fromBufferAttribute(o,c),h.normal=Ps.getInterpolation(oa,ar,lr,cr,hf,uf,ff,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new V,materialIndex:0};Ps.getNormal(ar,lr,cr,f.normal),h.face=f}return h}var en=class n extends Ye{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,p=0;x("z","y","x",-1,-1,i,e,t,o,s,0),x("z","y","x",1,-1,i,e,-t,o,s,1),x("x","z","y",1,1,t,i,e,r,o,2),x("x","z","y",1,-1,t,i,-e,r,o,3),x("x","y","z",1,-1,t,e,i,r,s,4),x("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(f,2));function x(y,m,g,A,v,M,N,L,O,q,Z){let w=M/O,R=N/q,rt=M/2,dt=N/2,W=L/2,ct=O+1,tt=q+1,mt=0,ut=0,ht=new V;for(let Tt=0;Tt<tt;Tt++){let Et=Tt*R-dt;for(let Ut=0;Ut<ct;Ut++){let ae=Ut*w-rt;ht[y]=ae*A,ht[m]=Et*v,ht[g]=W,c.push(ht.x,ht.y,ht.z),ht[y]=0,ht[m]=0,ht[g]=L>0?1:-1,h.push(ht.x,ht.y,ht.z),f.push(Ut/O),f.push(1-Tt/q),mt+=1}}for(let Tt=0;Tt<q;Tt++)for(let Et=0;Et<O;Et++){let Ut=d+Et+ct*Tt,ae=d+Et+ct*(Tt+1),ot=d+(Et+1)+ct*(Tt+1),yt=d+(Et+1)+ct*Tt;l.push(Ut,ae,yt),l.push(ae,ot,yt),ut+=6}a.addGroup(p,ut,Z),p+=ut,d+=mt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Er(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function Bn(n){let t={};for(let e=0;e<n.length;e++){let i=Er(n[e]);for(let r in i)t[r]=i[r]}return t}function Gm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ld(n){return n.getRenderTarget()===null?n.outputColorSpace:ze.workingColorSpace}var Vm={clone:Er,merge:Bn},Hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ai=class extends ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hm,this.fragmentShader=Wm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Er(t.uniforms),this.uniformsGroups=Gm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Da=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Ni}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ss=new V,df=new xt,pf=new xt,Pn=class extends Da{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ec*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ec*2*Math.atan(Math.tan(Vl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ss.x,ss.y).multiplyScalar(-t/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ss.x,ss.y).multiplyScalar(-t/ss.z)}getViewSize(t,e){return this.getViewBounds(t,df,pf),e.subVectors(pf,df)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vl*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hr=-90,ur=1,Ic=class extends Dn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Pn(hr,ur,t,e);r.layers=this.layers,this.add(r);let s=new Pn(hr,ur,t,e);s.layers=this.layers,this.add(s);let o=new Pn(hr,ur,t,e);o.layers=this.layers,this.add(o);let a=new Pn(hr,ur,t,e);a.layers=this.layers,this.add(a);let l=new Pn(hr,ur,t,e);l.layers=this.layers,this.add(l);let c=new Pn(hr,ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Aa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,l),t.setRenderTarget(i,4,r),t.render(e,c),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,r),t.render(e,h),t.setRenderTarget(f,d,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},za=class extends Hn{constructor(t,e,i,r,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Mr,super(t,e,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Lc=class extends Fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new za(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new en(5,5,5),s=new Ai({name:"CubemapFromEquirect",uniforms:Er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:as});s.uniforms.tEquirect.value=e;let o=new Ne(r,s),a=e.minFilter;return e.minFilter===Cs&&(e.minFilter=Cn),new Ic(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,r){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},lc=new V,Xm=new V,Ym=new ve,zi=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=lc.subVectors(i,e).cross(Xm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(lc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Ym.getNormalMatrix(t),r=this.coplanarPoint(lc).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ws=new Us,ca=new V,co=class{constructor(t=new zi,e=new zi,i=new zi,r=new zi,s=new zi,o=new zi){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ni){let i=this.planes,r=t.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],f=r[6],d=r[7],p=r[8],x=r[9],y=r[10],m=r[11],g=r[12],A=r[13],v=r[14],M=r[15];if(i[0].setComponents(l-s,d-c,m-p,M-g).normalize(),i[1].setComponents(l+s,d+c,m+p,M+g).normalize(),i[2].setComponents(l+o,d+h,m+x,M+A).normalize(),i[3].setComponents(l-o,d-h,m-x,M-A).normalize(),i[4].setComponents(l-a,d-f,m-y,M-v).normalize(),e===Ni)i[5].setComponents(l+a,d+f,m+y,M+v).normalize();else if(e===Aa)i[5].setComponents(a,f,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){return ws.center.set(0,0,0),ws.radius=.7071067811865476,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(ca.x=r.normal.x>0?t.max.x:t.min.x,ca.y=r.normal.y>0?t.max.y:t.min.y,ca.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(ca)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function cd(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function qm(n,t){let e=t.isWebGL2,i=new WeakMap;function r(c,h){let f=c.array,d=c.usage,p=f.byteLength,x=n.createBuffer();n.bindBuffer(h,x),n.bufferData(h,f,d),c.onUploadCallback();let y;if(f instanceof Float32Array)y=n.FLOAT;else if(f instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)y=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)y=n.SHORT;else if(f instanceof Uint32Array)y=n.UNSIGNED_INT;else if(f instanceof Int32Array)y=n.INT;else if(f instanceof Int8Array)y=n.BYTE;else if(f instanceof Uint8Array)y=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)y=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:y,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:p}}function s(c,h,f){let d=h.array,p=h._updateRange,x=h.updateRanges;if(n.bindBuffer(f,c),p.count===-1&&x.length===0&&n.bufferSubData(f,0,d),x.length!==0){for(let y=0,m=x.length;y<m;y++){let g=x[y];e?n.bufferSubData(f,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count):n.bufferSubData(f,g.start*d.BYTES_PER_ELEMENT,d.subarray(g.start,g.start+g.count))}h.clearUpdateRanges()}p.count!==-1&&(e?n.bufferSubData(f,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):n.bufferSubData(f,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let f=i.get(c);if(f===void 0)i.set(c,r(c,h));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(f.buffer,c,h),f.version=c.version}}return{get:o,remove:a,update:l}}var un=class n extends Ye{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,f=t/a,d=e/l,p=[],x=[],y=[],m=[];for(let g=0;g<h;g++){let A=g*d-o;for(let v=0;v<c;v++){let M=v*f-s;x.push(M,-A,0),y.push(0,0,1),m.push(v/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let A=0;A<a;A++){let v=A+c*g,M=A+c*(g+1),N=A+1+c*(g+1),L=A+1+c*g;p.push(v,M,L),p.push(M,N,L)}this.setIndex(p),this.setAttribute("position",new ge(x,3)),this.setAttribute("normal",new ge(y,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jm=`#ifdef USE_ALPHAHASH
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
#endif`,$m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t0=`#ifdef USE_AOMAP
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
#endif`,n0=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,i0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,s0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r0=`vec3 objectNormal = vec3( normal );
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
#endif`,l0=`#ifdef USE_BUMPMAP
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
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,p0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,m0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,x0=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,_0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,y0=`vec3 transformedNormal = objectNormal;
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
#endif`,v0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M0="gl_FragColor = linearToOutputTexel( gl_FragColor );",T0=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,A0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U0=`#ifdef USE_FOG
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
#endif`,z0=`#ifdef USE_GRADIENTMAP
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
}`,N0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,O0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,F0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k0=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,G0=`#ifdef USE_ENVMAP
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y0=`PhysicalMaterial material;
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
#endif`,q0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Z0=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,J0=`#if defined( RE_IndirectDiffuse )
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,tg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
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
#endif`,og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ag=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lg=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,hg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
	#endif
	#ifdef MORPHTARGETS_TEXTURE
		#ifndef USE_INSTANCING_MORPH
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
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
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
#endif`,_g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bg=`#ifdef USE_IRIDESCENCEMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ag=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Eg=`#ifdef DITHERING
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
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ug=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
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
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,Ng=`#ifdef USE_SKINNING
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
#endif`,Fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gg=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	float startCompression = 0.8 - 0.04;
	float desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min(color.r, min(color.g, color.b));
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max(color.r, max(color.g, color.b));
	if (peak < startCompression) return color;
	float d = 1. - startCompression;
	float newPeak = 1. - d * d / (peak + d - startCompression);
	color *= newPeak / peak;
	float g = 1. - 1. / (desaturation * (peak - newPeak) + 1.);
	return mix(color, vec3(1, 1, 1), g);
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vg=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Hg=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jg=`uniform sampler2D t2D;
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
}`,Kg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t1=`#include <common>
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
}`,e1=`#if DEPTH_PACKING == 3200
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
	#endif
}`,n1=`#define DISTANCE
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
}`,i1=`#define DISTANCE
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
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`uniform float scale;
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
}`,a1=`uniform vec3 diffuse;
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
}`,l1=`#include <common>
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
}`,c1=`uniform vec3 diffuse;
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
}`,h1=`#define LAMBERT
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
}`,u1=`#define LAMBERT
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
}`,f1=`#define MATCAP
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
}`,d1=`#define MATCAP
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
}`,p1=`#define NORMAL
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
}`,m1=`#define NORMAL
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
}`,g1=`#define PHONG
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
}`,x1=`#define PHONG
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
}`,_1=`#define STANDARD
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
}`,y1=`#define STANDARD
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
}`,v1=`#define TOON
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
}`,b1=`#define TOON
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
}`,S1=`uniform float size;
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
}`,w1=`uniform vec3 diffuse;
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
}`,M1=`#include <common>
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
}`,T1=`uniform vec3 color;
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
}`,A1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,E1=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:Zm,alphahash_pars_fragment:Jm,alphamap_fragment:$m,alphamap_pars_fragment:Km,alphatest_fragment:jm,alphatest_pars_fragment:Qm,aomap_fragment:t0,aomap_pars_fragment:e0,batching_pars_vertex:n0,batching_vertex:i0,begin_vertex:s0,beginnormal_vertex:r0,bsdfs:o0,iridescence_fragment:a0,bumpmap_pars_fragment:l0,clipping_planes_fragment:c0,clipping_planes_pars_fragment:h0,clipping_planes_pars_vertex:u0,clipping_planes_vertex:f0,color_fragment:d0,color_pars_fragment:p0,color_pars_vertex:m0,color_vertex:g0,common:x0,cube_uv_reflection_fragment:_0,defaultnormal_vertex:y0,displacementmap_pars_vertex:v0,displacementmap_vertex:b0,emissivemap_fragment:S0,emissivemap_pars_fragment:w0,colorspace_fragment:M0,colorspace_pars_fragment:T0,envmap_fragment:A0,envmap_common_pars_fragment:E0,envmap_pars_fragment:R0,envmap_pars_vertex:C0,envmap_physical_pars_fragment:G0,envmap_vertex:P0,fog_vertex:I0,fog_pars_vertex:L0,fog_fragment:U0,fog_pars_fragment:D0,gradientmap_pars_fragment:z0,lightmap_fragment:N0,lightmap_pars_fragment:O0,lights_lambert_fragment:F0,lights_lambert_pars_fragment:B0,lights_pars_begin:k0,lights_toon_fragment:V0,lights_toon_pars_fragment:H0,lights_phong_fragment:W0,lights_phong_pars_fragment:X0,lights_physical_fragment:Y0,lights_physical_pars_fragment:q0,lights_fragment_begin:Z0,lights_fragment_maps:J0,lights_fragment_end:$0,logdepthbuf_fragment:K0,logdepthbuf_pars_fragment:j0,logdepthbuf_pars_vertex:Q0,logdepthbuf_vertex:tg,map_fragment:eg,map_pars_fragment:ng,map_particle_fragment:ig,map_particle_pars_fragment:sg,metalnessmap_fragment:rg,metalnessmap_pars_fragment:og,morphinstance_vertex:ag,morphcolor_vertex:lg,morphnormal_vertex:cg,morphtarget_pars_vertex:hg,morphtarget_vertex:ug,normal_fragment_begin:fg,normal_fragment_maps:dg,normal_pars_fragment:pg,normal_pars_vertex:mg,normal_vertex:gg,normalmap_pars_fragment:xg,clearcoat_normal_fragment_begin:_g,clearcoat_normal_fragment_maps:yg,clearcoat_pars_fragment:vg,iridescence_pars_fragment:bg,opaque_fragment:Sg,packing:wg,premultiplied_alpha_fragment:Mg,project_vertex:Tg,dithering_fragment:Ag,dithering_pars_fragment:Eg,roughnessmap_fragment:Rg,roughnessmap_pars_fragment:Cg,shadowmap_pars_fragment:Pg,shadowmap_pars_vertex:Ig,shadowmap_vertex:Lg,shadowmask_pars_fragment:Ug,skinbase_vertex:Dg,skinning_pars_vertex:zg,skinning_vertex:Ng,skinnormal_vertex:Og,specularmap_fragment:Fg,specularmap_pars_fragment:Bg,tonemapping_fragment:kg,tonemapping_pars_fragment:Gg,transmission_fragment:Vg,transmission_pars_fragment:Hg,uv_pars_fragment:Wg,uv_pars_vertex:Xg,uv_vertex:Yg,worldpos_vertex:qg,background_vert:Zg,background_frag:Jg,backgroundCube_vert:$g,backgroundCube_frag:Kg,cube_vert:jg,cube_frag:Qg,depth_vert:t1,depth_frag:e1,distanceRGBA_vert:n1,distanceRGBA_frag:i1,equirect_vert:s1,equirect_frag:r1,linedashed_vert:o1,linedashed_frag:a1,meshbasic_vert:l1,meshbasic_frag:c1,meshlambert_vert:h1,meshlambert_frag:u1,meshmatcap_vert:f1,meshmatcap_frag:d1,meshnormal_vert:p1,meshnormal_frag:m1,meshphong_vert:g1,meshphong_frag:x1,meshphysical_vert:_1,meshphysical_frag:y1,meshtoon_vert:v1,meshtoon_frag:b1,points_vert:S1,points_frag:w1,shadow_vert:M1,shadow_frag:T1,sprite_vert:A1,sprite_frag:E1},It={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},Si={basic:{uniforms:Bn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Bn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new be(0)}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Bn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Bn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Bn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new be(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Bn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Bn([It.points,It.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Bn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Bn([It.common,It.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Bn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Bn([It.sprite,It.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distanceRGBA:{uniforms:Bn([It.common,It.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distanceRGBA_vert,fragmentShader:ye.distanceRGBA_frag},shadow:{uniforms:Bn([It.lights,It.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};Si.physical={uniforms:Bn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var ha={r:0,b:0,g:0},Ms=new Wn,R1=new Pe;function C1(n,t,e,i,r,s,o){let a=new be(0),l=s===!0?0:1,c,h,f=null,d=0,p=null;function x(m,g){let A=!1,v=g.isScene===!0?g.background:null;v&&v.isTexture&&(v=(g.backgroundBlurriness>0?e:t).get(v)),v===null?y(a,l):v&&v.isColor&&(y(v,1),A=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||A)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===tl)?(h===void 0&&(h=new Ne(new en(1,1,1),new Ai({name:"BackgroundCubeMaterial",uniforms:Er(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,L,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Ms.copy(g.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(R1.makeRotationFromEuler(Ms)),h.material.toneMapped=ze.getTransfer(v.colorSpace)!==Be,(f!==v||d!==v.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,f=v,d=v.version,p=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ne(new un(2,2),new Ai({name:"BackgroundMaterial",uniforms:Er(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=ze.getTransfer(v.colorSpace)!==Be,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||d!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=v,d=v.version,p=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function y(m,g){m.getRGB(ha,ld(n)),i.buffers.color.setClear(ha.r,ha.g,ha.b,g,o)}return{getClearColor:function(){return a},setClearColor:function(m,g=1){a.set(m),l=g,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,y(a,l)},render:x}}function P1(n,t,e,i){let r=n.getParameter(n.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||s!==null,a={},l=m(null),c=l,h=!1;function f(W,ct,tt,mt,ut){let ht=!1;if(o){let Tt=y(mt,tt,ct);c!==Tt&&(c=Tt,p(c.object)),ht=g(W,mt,tt,ut),ht&&A(W,mt,tt,ut)}else{let Tt=ct.wireframe===!0;(c.geometry!==mt.id||c.program!==tt.id||c.wireframe!==Tt)&&(c.geometry=mt.id,c.program=tt.id,c.wireframe=Tt,ht=!0)}ut!==null&&e.update(ut,n.ELEMENT_ARRAY_BUFFER),(ht||h)&&(h=!1,q(W,ct,tt,mt),ut!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(ut).buffer))}function d(){return i.isWebGL2?n.createVertexArray():s.createVertexArrayOES()}function p(W){return i.isWebGL2?n.bindVertexArray(W):s.bindVertexArrayOES(W)}function x(W){return i.isWebGL2?n.deleteVertexArray(W):s.deleteVertexArrayOES(W)}function y(W,ct,tt){let mt=tt.wireframe===!0,ut=a[W.id];ut===void 0&&(ut={},a[W.id]=ut);let ht=ut[ct.id];ht===void 0&&(ht={},ut[ct.id]=ht);let Tt=ht[mt];return Tt===void 0&&(Tt=m(d()),ht[mt]=Tt),Tt}function m(W){let ct=[],tt=[],mt=[];for(let ut=0;ut<r;ut++)ct[ut]=0,tt[ut]=0,mt[ut]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ct,enabledAttributes:tt,attributeDivisors:mt,object:W,attributes:{},index:null}}function g(W,ct,tt,mt){let ut=c.attributes,ht=ct.attributes,Tt=0,Et=tt.getAttributes();for(let Ut in Et)if(Et[Ut].location>=0){let ot=ut[Ut],yt=ht[Ut];if(yt===void 0&&(Ut==="instanceMatrix"&&W.instanceMatrix&&(yt=W.instanceMatrix),Ut==="instanceColor"&&W.instanceColor&&(yt=W.instanceColor)),ot===void 0||ot.attribute!==yt||yt&&ot.data!==yt.data)return!0;Tt++}return c.attributesNum!==Tt||c.index!==mt}function A(W,ct,tt,mt){let ut={},ht=ct.attributes,Tt=0,Et=tt.getAttributes();for(let Ut in Et)if(Et[Ut].location>=0){let ot=ht[Ut];ot===void 0&&(Ut==="instanceMatrix"&&W.instanceMatrix&&(ot=W.instanceMatrix),Ut==="instanceColor"&&W.instanceColor&&(ot=W.instanceColor));let yt={};yt.attribute=ot,ot&&ot.data&&(yt.data=ot.data),ut[Ut]=yt,Tt++}c.attributes=ut,c.attributesNum=Tt,c.index=mt}function v(){let W=c.newAttributes;for(let ct=0,tt=W.length;ct<tt;ct++)W[ct]=0}function M(W){N(W,0)}function N(W,ct){let tt=c.newAttributes,mt=c.enabledAttributes,ut=c.attributeDivisors;tt[W]=1,mt[W]===0&&(n.enableVertexAttribArray(W),mt[W]=1),ut[W]!==ct&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](W,ct),ut[W]=ct)}function L(){let W=c.newAttributes,ct=c.enabledAttributes;for(let tt=0,mt=ct.length;tt<mt;tt++)ct[tt]!==W[tt]&&(n.disableVertexAttribArray(tt),ct[tt]=0)}function O(W,ct,tt,mt,ut,ht,Tt){Tt===!0?n.vertexAttribIPointer(W,ct,tt,ut,ht):n.vertexAttribPointer(W,ct,tt,mt,ut,ht)}function q(W,ct,tt,mt){if(i.isWebGL2===!1&&(W.isInstancedMesh||mt.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let ut=mt.attributes,ht=tt.getAttributes(),Tt=ct.defaultAttributeValues;for(let Et in ht){let Ut=ht[Et];if(Ut.location>=0){let ae=ut[Et];if(ae===void 0&&(Et==="instanceMatrix"&&W.instanceMatrix&&(ae=W.instanceMatrix),Et==="instanceColor"&&W.instanceColor&&(ae=W.instanceColor)),ae!==void 0){let ot=ae.normalized,yt=ae.itemSize,Ot=e.get(ae);if(Ot===void 0)continue;let jt=Ot.buffer,Kt=Ot.type,Wt=Ot.bytesPerElement,he=i.isWebGL2===!0&&(Kt===n.INT||Kt===n.UNSIGNED_INT||ae.gpuType===$f);if(ae.isInterleavedBufferAttribute){let Qt=ae.data,G=Qt.stride,Rt=ae.offset;if(Qt.isInstancedInterleavedBuffer){for(let lt=0;lt<Ut.locationSize;lt++)N(Ut.location+lt,Qt.meshPerAttribute);W.isInstancedMesh!==!0&&mt._maxInstanceCount===void 0&&(mt._maxInstanceCount=Qt.meshPerAttribute*Qt.count)}else for(let lt=0;lt<Ut.locationSize;lt++)M(Ut.location+lt);n.bindBuffer(n.ARRAY_BUFFER,jt);for(let lt=0;lt<Ut.locationSize;lt++)O(Ut.location+lt,yt/Ut.locationSize,Kt,ot,G*Wt,(Rt+yt/Ut.locationSize*lt)*Wt,he)}else{if(ae.isInstancedBufferAttribute){for(let Qt=0;Qt<Ut.locationSize;Qt++)N(Ut.location+Qt,ae.meshPerAttribute);W.isInstancedMesh!==!0&&mt._maxInstanceCount===void 0&&(mt._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Qt=0;Qt<Ut.locationSize;Qt++)M(Ut.location+Qt);n.bindBuffer(n.ARRAY_BUFFER,jt);for(let Qt=0;Qt<Ut.locationSize;Qt++)O(Ut.location+Qt,yt/Ut.locationSize,Kt,ot,yt*Wt,yt/Ut.locationSize*Qt*Wt,he)}}else if(Tt!==void 0){let ot=Tt[Et];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(Ut.location,ot);break;case 3:n.vertexAttrib3fv(Ut.location,ot);break;case 4:n.vertexAttrib4fv(Ut.location,ot);break;default:n.vertexAttrib1fv(Ut.location,ot)}}}}L()}function Z(){rt();for(let W in a){let ct=a[W];for(let tt in ct){let mt=ct[tt];for(let ut in mt)x(mt[ut].object),delete mt[ut];delete ct[tt]}delete a[W]}}function w(W){if(a[W.id]===void 0)return;let ct=a[W.id];for(let tt in ct){let mt=ct[tt];for(let ut in mt)x(mt[ut].object),delete mt[ut];delete ct[tt]}delete a[W.id]}function R(W){for(let ct in a){let tt=a[ct];if(tt[W.id]===void 0)continue;let mt=tt[W.id];for(let ut in mt)x(mt[ut].object),delete mt[ut];delete tt[W.id]}}function rt(){dt(),h=!0,c!==l&&(c=l,p(c.object))}function dt(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:rt,resetDefaultState:dt,dispose:Z,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:M,disableUnusedAttributes:L}}function I1(n,t,e,i){let r=i.isWebGL2,s;function o(h){s=h}function a(h,f){n.drawArrays(s,h,f),e.update(f,s,1)}function l(h,f,d){if(d===0)return;let p,x;if(r)p=n,x="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[x](s,h,f,d),e.update(f,s,d)}function c(h,f,d){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<d;x++)this.render(h[x],f[x]);else{p.multiDrawArraysWEBGL(s,h,0,f,0,d);let x=0;for(let y=0;y<d;y++)x+=f[y];e.update(x,s,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function L1(n,t,e){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let O=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(O){if(O==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),g=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,M=o||t.has("OES_texture_float"),N=v&&M,L=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:h,maxTextures:f,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:m,maxVaryings:g,maxFragmentUniforms:A,vertexTextures:v,floatFragmentTextures:M,floatVertexTextures:N,maxSamples:L}}function U1(n){let t=this,e=null,i=0,r=!1,s=!1,o=new zi,a=new ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,p){let x=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!r||x===null||x.length===0||s&&!m)s?h(null):c();else{let A=s?0:i,v=A*4,M=g.clippingState||null;l.value=M,M=h(x,d,v,p);for(let N=0;N!==v;++N)M[N]=e[N];g.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,p,x){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,x!==!0||m===null){let g=p+y*4,A=d.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,M=p;v!==y;++v,M+=4)o.copy(f[v]).applyMatrix4(A,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function D1(n){let t=new WeakMap;function e(o,a){return a===Sc?o.mapping=Mr:a===wc&&(o.mapping=Tr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Sc||a===wc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Lc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var Na=class extends Da{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_r=4,mf=[.125,.215,.35,.446,.526,.582],Rs=20,cc=new Na,gf=new be,hc=null,uc=0,fc=0,As=(1+Math.sqrt(5))/2,fr=1/As,xf=[new V(1,1,1),new V(-1,1,1),new V(1,1,-1),new V(-1,1,-1),new V(0,As,fr),new V(0,As,-fr),new V(fr,0,As),new V(-fr,0,As),new V(As,fr,0),new V(-As,fr,0)],Oa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100){hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),fc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(hc,uc,fc),t.scissorTest=!1,ua(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Mr||t.mapping===Tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),fc=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:ao,format:gi,colorSpace:ds,depthBuffer:!1},r=_f(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_f(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=z1(s)),this._blurMaterial=N1(s,t,e)}return r}_compileMaterial(t){let e=new Ne(this._lodPlanes[0],t);this._renderer.compile(e,cc)}_sceneToCubeUV(t,e,i,r){let a=new Pn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(gf),h.toneMapping=Ti,h.autoClear=!1;let p=new on({name:"PMREM.Background",side:Ln,depthWrite:!1,depthTest:!1}),x=new Ne(new en,p),y=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,y=!0):(p.color.copy(gf),y=!0);for(let g=0;g<6;g++){let A=g%3;A===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):A===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));let v=this._cubeSize;ua(r,A*v,g>2?v:0,v,v),h.setRenderTarget(r),y&&h.render(x,a),h.render(t,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===Mr||t.mapping===Tr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=vf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ne(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;ua(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,cc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=xf[(r-1)%xf.length];this._blur(t,r-1,r,s,o)}e.autoClear=i}_blur(t,e,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Ne(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Rs-1),y=s/x,m=isFinite(s)?1+Math.floor(h*y):Rs;m>Rs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Rs}`);let g=[],A=0;for(let O=0;O<Rs;++O){let q=O/y,Z=Math.exp(-q*q/2);g.push(Z),O===0?A+=Z:O<m&&(A+=2*Z)}for(let O=0;O<g.length;O++)g[O]=g[O]/A;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=x,d.mipInt.value=v-i;let M=this._sizeLods[r],N=3*M*(r>v-_r?r-v+_r:0),L=4*(this._cubeSize-M);ua(e,N,L,3*M,2*M),l.setRenderTarget(e),l.render(f,cc)}};function z1(n){let t=[],e=[],i=[],r=n,s=n-_r+1+mf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let l=1/a;o>n-_r?l=mf[o-n+_r-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,x=6,y=3,m=2,g=1,A=new Float32Array(y*x*p),v=new Float32Array(m*x*p),M=new Float32Array(g*x*p);for(let L=0;L<p;L++){let O=L%3*2/3-1,q=L>2?0:-1,Z=[O,q,0,O+2/3,q,0,O+2/3,q+1,0,O,q,0,O+2/3,q+1,0,O,q+1,0];A.set(Z,y*x*L),v.set(d,m*x*L);let w=[L,L,L,L,L,L];M.set(w,g*x*L)}let N=new Ye;N.setAttribute("position",new Un(A,y)),N.setAttribute("uv",new Un(v,m)),N.setAttribute("faceIndex",new Un(M,g)),t.push(N),r>_r&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function _f(n,t,e){let i=new Fi(n,t,e);return i.texture.mapping=tl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ua(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function N1(n,t,e){let i=new Float32Array(Rs),r=new V(0,1,0);return new Ai({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:yh(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function yf(){return new Ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yh(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function vf(){return new Ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function yh(){return`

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
	`}function O1(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Sc||l===wc,h=l===Mr||l===Tr;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=t.get(a);return e===null&&(e=new Oa(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),t.set(a,f),f.texture}else{if(t.has(a))return t.get(a).texture;{let f=a.image;if(c&&f&&f.height>0||h&&f&&r(f)){e===null&&(e=new Oa(n));let d=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",s),d.texture}else return null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function F1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let r=e(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function B1(n,t,e,i){let r={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);for(let x in d.morphAttributes){let y=d.morphAttributes[x];for(let m=0,g=y.length;m<g;m++)t.remove(y[m])}d.removeEventListener("dispose",o),delete r[d.id];let p=s.get(d);p&&(t.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let x in d)t.update(d[x],n.ARRAY_BUFFER);let p=f.morphAttributes;for(let x in p){let y=p[x];for(let m=0,g=y.length;m<g;m++)t.update(y[m],n.ARRAY_BUFFER)}}function c(f){let d=[],p=f.index,x=f.attributes.position,y=0;if(p!==null){let A=p.array;y=p.version;for(let v=0,M=A.length;v<M;v+=3){let N=A[v+0],L=A[v+1],O=A[v+2];d.push(N,L,L,O,O,N)}}else if(x!==void 0){let A=x.array;y=x.version;for(let v=0,M=A.length/3-1;v<M;v+=3){let N=v+0,L=v+1,O=v+2;d.push(N,L,L,O,O,N)}}else return;let m=new(rd(d)?Ua:La)(d,1);m.version=y;let g=s.get(f);g&&t.remove(g),s.set(f,m)}function h(f){let d=s.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function k1(n,t,e,i){let r=i.isWebGL2,s;function o(p){s=p}let a,l;function c(p){a=p.type,l=p.bytesPerElement}function h(p,x){n.drawElements(s,x,a,p*l),e.update(x,s,1)}function f(p,x,y){if(y===0)return;let m,g;if(r)m=n,g="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),g="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](s,x,a,p*l,y),e.update(x,s,y)}function d(p,x,y){if(y===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<y;g++)this.render(p[g]/l,x[g]);else{m.multiDrawElementsWEBGL(s,x,0,a,p,0,y);let g=0;for(let A=0;A<y;A++)g+=x[A];e.update(g,s,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=f,this.renderMultiDraw=d}function G1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function V1(n,t){return n[0]-t[0]}function H1(n,t){return Math.abs(t[1])-Math.abs(n[1])}function W1(n,t,e){let i={},r=new Float32Array(8),s=new WeakMap,o=new Xe,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,f){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=p!==void 0?p.length:0,y=s.get(h);if(y===void 0||y.count!==x){let rt=function(){w.dispose(),s.delete(h),h.removeEventListener("dispose",rt)};y!==void 0&&y.texture.dispose();let m=h.morphAttributes.position!==void 0,g=h.morphAttributes.normal!==void 0,A=h.morphAttributes.color!==void 0,v=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],N=h.morphAttributes.color||[],L=0;m===!0&&(L=1),g===!0&&(L=2),A===!0&&(L=3);let O=h.attributes.position.count*L,q=1;O>t.maxTextureSize&&(q=Math.ceil(O/t.maxTextureSize),O=t.maxTextureSize);let Z=new Float32Array(O*q*4*x),w=new Pa(Z,O,q,x);w.type=wi,w.needsUpdate=!0;let R=L*4;for(let dt=0;dt<x;dt++){let W=v[dt],ct=M[dt],tt=N[dt],mt=O*q*4*dt;for(let ut=0;ut<W.count;ut++){let ht=ut*R;m===!0&&(o.fromBufferAttribute(W,ut),Z[mt+ht+0]=o.x,Z[mt+ht+1]=o.y,Z[mt+ht+2]=o.z,Z[mt+ht+3]=0),g===!0&&(o.fromBufferAttribute(ct,ut),Z[mt+ht+4]=o.x,Z[mt+ht+5]=o.y,Z[mt+ht+6]=o.z,Z[mt+ht+7]=0),A===!0&&(o.fromBufferAttribute(tt,ut),Z[mt+ht+8]=o.x,Z[mt+ht+9]=o.y,Z[mt+ht+10]=o.z,Z[mt+ht+11]=tt.itemSize===4?o.w:1)}}y={count:x,texture:w,size:new xt(O,q)},s.set(h,y),h.addEventListener("dispose",rt)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)f.getUniforms().setValue(n,"morphTexture",c.morphTexture,e);else{let m=0;for(let A=0;A<d.length;A++)m+=d[A];let g=h.morphTargetsRelative?1:1-m;f.getUniforms().setValue(n,"morphTargetBaseInfluence",g),f.getUniforms().setValue(n,"morphTargetInfluences",d)}f.getUniforms().setValue(n,"morphTargetsTexture",y.texture,e),f.getUniforms().setValue(n,"morphTargetsTextureSize",y.size)}else{let p=d===void 0?0:d.length,x=i[h.id];if(x===void 0||x.length!==p){x=[];for(let v=0;v<p;v++)x[v]=[v,0];i[h.id]=x}for(let v=0;v<p;v++){let M=x[v];M[0]=v,M[1]=d[v]}x.sort(H1);for(let v=0;v<8;v++)v<p&&x[v][1]?(a[v][0]=x[v][0],a[v][1]=x[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(V1);let y=h.morphAttributes.position,m=h.morphAttributes.normal,g=0;for(let v=0;v<8;v++){let M=a[v],N=M[0],L=M[1];N!==Number.MAX_SAFE_INTEGER&&L?(y&&h.getAttribute("morphTarget"+v)!==y[N]&&h.setAttribute("morphTarget"+v,y[N]),m&&h.getAttribute("morphNormal"+v)!==m[N]&&h.setAttribute("morphNormal"+v,m[N]),r[v]=L,g+=L):(y&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),m&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),r[v]=0)}let A=h.morphTargetsRelative?1:1-g;f.getUniforms().setValue(n,"morphTargetBaseInfluence",A),f.getUniforms().setValue(n,"morphTargetInfluences",r)}}return{update:l}}function X1(n,t,e,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var Fa=class extends Hn{constructor(t,e,i,r,s,o,a,l,c,h){if(h=h!==void 0?h:Ls,h!==Ls&&h!==Ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ls&&(i=os),i===void 0&&h===Ar&&(i=Is),super(null,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Sn,this.minFilter=l!==void 0?l:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},hd=new Hn,ud=new Fa(1,1);ud.compareFunction=sd;var fd=new Pa,dd=new Pc,pd=new za,bf=[],Sf=[],wf=new Float32Array(16),Mf=new Float32Array(9),Tf=new Float32Array(4);function Lr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=bf[r];if(s===void 0&&(s=new Float32Array(r),bf[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function fn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function dn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function nl(n,t){let e=Sf[t];e===void 0&&(e=new Int32Array(t),Sf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Y1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function q1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2fv(this.addr,t),dn(e,t)}}function Z1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;n.uniform3fv(this.addr,t),dn(e,t)}}function J1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4fv(this.addr,t),dn(e,t)}}function $1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,i))return;Tf.set(i),n.uniformMatrix2fv(this.addr,!1,Tf),dn(e,i)}}function K1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,i))return;Mf.set(i),n.uniformMatrix3fv(this.addr,!1,Mf),dn(e,i)}}function j1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,i))return;wf.set(i),n.uniformMatrix4fv(this.addr,!1,wf),dn(e,i)}}function Q1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function tx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2iv(this.addr,t),dn(e,t)}}function ex(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;n.uniform3iv(this.addr,t),dn(e,t)}}function nx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4iv(this.addr,t),dn(e,t)}}function ix(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function sx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2uiv(this.addr,t),dn(e,t)}}function rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;n.uniform3uiv(this.addr,t),dn(e,t)}}function ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4uiv(this.addr,t),dn(e,t)}}function ax(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s=this.type===n.SAMPLER_2D_SHADOW?ud:hd;e.setTexture2D(t||s,r)}function lx(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||dd,r)}function cx(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||pd,r)}function hx(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||fd,r)}function ux(n){switch(n){case 5126:return Y1;case 35664:return q1;case 35665:return Z1;case 35666:return J1;case 35674:return $1;case 35675:return K1;case 35676:return j1;case 5124:case 35670:return Q1;case 35667:case 35671:return tx;case 35668:case 35672:return ex;case 35669:case 35673:return nx;case 5125:return ix;case 36294:return sx;case 36295:return rx;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return lx;case 35680:case 36300:case 36308:case 36293:return cx;case 36289:case 36303:case 36311:case 36292:return hx}}function fx(n,t){n.uniform1fv(this.addr,t)}function dx(n,t){let e=Lr(t,this.size,2);n.uniform2fv(this.addr,e)}function px(n,t){let e=Lr(t,this.size,3);n.uniform3fv(this.addr,e)}function mx(n,t){let e=Lr(t,this.size,4);n.uniform4fv(this.addr,e)}function gx(n,t){let e=Lr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function xx(n,t){let e=Lr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function _x(n,t){let e=Lr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function yx(n,t){n.uniform1iv(this.addr,t)}function vx(n,t){n.uniform2iv(this.addr,t)}function bx(n,t){n.uniform3iv(this.addr,t)}function Sx(n,t){n.uniform4iv(this.addr,t)}function wx(n,t){n.uniform1uiv(this.addr,t)}function Mx(n,t){n.uniform2uiv(this.addr,t)}function Tx(n,t){n.uniform3uiv(this.addr,t)}function Ax(n,t){n.uniform4uiv(this.addr,t)}function Ex(n,t,e){let i=this.cache,r=t.length,s=nl(e,r);fn(i,s)||(n.uniform1iv(this.addr,s),dn(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||hd,s[o])}function Rx(n,t,e){let i=this.cache,r=t.length,s=nl(e,r);fn(i,s)||(n.uniform1iv(this.addr,s),dn(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||dd,s[o])}function Cx(n,t,e){let i=this.cache,r=t.length,s=nl(e,r);fn(i,s)||(n.uniform1iv(this.addr,s),dn(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||pd,s[o])}function Px(n,t,e){let i=this.cache,r=t.length,s=nl(e,r);fn(i,s)||(n.uniform1iv(this.addr,s),dn(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||fd,s[o])}function Ix(n){switch(n){case 5126:return fx;case 35664:return dx;case 35665:return px;case 35666:return mx;case 35674:return gx;case 35675:return xx;case 35676:return _x;case 5124:case 35670:return yx;case 35667:case 35671:return vx;case 35668:case 35672:return bx;case 35669:case 35673:return Sx;case 5125:return wx;case 36294:return Mx;case 36295:return Tx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Ex;case 35679:case 36299:case 36307:return Rx;case 35680:case 36300:case 36308:case 36293:return Cx;case 36289:case 36303:case 36311:case 36292:return Px}}var Uc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ux(e.type)}},Dc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ix(e.type)}},zc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},dc=/(\w+)(\])?(\[|\.)?/g;function Af(n,t){n.seq.push(t),n.map[t.id]=t}function Lx(n,t,e){let i=n.name,r=i.length;for(dc.lastIndex=0;;){let s=dc.exec(i),o=dc.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Af(e,c===void 0?new Uc(a,n,t):new Dc(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new zc(a),Af(e,f)),e=f}}}var wr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);Lx(s,o,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function Ef(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Ux=37297,Dx=0;function zx(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function Nx(n){let t=ze.getPrimaries(ze.workingColorSpace),e=ze.getPrimaries(n),i;switch(t===e?i="":t===Ta&&e===Ma?i="LinearDisplayP3ToLinearSRGB":t===Ma&&e===Ta&&(i="LinearSRGBToLinearDisplayP3"),n){case ds:case el:return[i,"LinearTransferOETF"];case rn:case _h:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Rf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=n.getShaderInfoLog(t).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+zx(n.getShaderSource(t),o)}else return r}function Ox(n,t){let e=Nx(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Fx(n,t){let e;switch(t){case em:e="Linear";break;case nm:e="Reinhard";break;case im:e="OptimizedCineon";break;case sm:e="ACESFilmic";break;case om:e="AgX";break;case am:e="Neutral";break;case rm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Bx(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.alphaToCoverage||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(yr).join(`
`)}function kx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function Gx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Vx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function yr(n){return n!==""}function Cf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Pf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nc(n){return n.replace(Hx,Xx)}var Wx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Xx(n,t){let e=ye[t];if(e===void 0){let i=Wx.get(t);if(i!==void 0)e=ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Nc(e)}var Yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function If(n){return n.replace(Yx,qx)}function qx(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Lf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	`;return n.isWebGL2&&(t+=`precision ${n.precision} sampler3D;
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
		`),n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Zx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Qa?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Cp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Di&&(t="SHADOWMAP_TYPE_VSM"),t}function Jx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Mr:case Tr:t="ENVMAP_TYPE_CUBE";break;case tl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $x(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Tr&&(t="ENVMAP_MODE_REFRACTION"),t}function Kx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case mh:t="ENVMAP_BLENDING_MULTIPLY";break;case Qp:t="ENVMAP_BLENDING_MIX";break;case tm:t="ENVMAP_BLENDING_ADD";break}return t}function jx(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Qx(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Zx(e),c=Jx(e),h=$x(e),f=Kx(e),d=jx(e),p=e.isWebGL2?"":Bx(e),x=kx(e),y=Gx(s),m=r.createProgram(),g,A,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(yr).join(`
`),g.length>0&&(g+=`
`),A=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(yr).join(`
`),A.length>0&&(A+=`
`)):(g=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),A=[p,Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?ye.tonemapping_pars_fragment:"",e.toneMapping!==Ti?Fx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,Ox("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yr).join(`
`)),o=Nc(o),o=Cf(o,e),o=Pf(o,e),a=Nc(a),a=Cf(a,e),a=Pf(a,e),o=If(o),a=If(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,A=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let M=v+g+o,N=v+A+a,L=Ef(r,r.VERTEX_SHADER,M),O=Ef(r,r.FRAGMENT_SHADER,N);r.attachShader(m,L),r.attachShader(m,O),e.index0AttributeName!==void 0?r.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function q(rt){if(n.debug.checkShaderErrors){let dt=r.getProgramInfoLog(m).trim(),W=r.getShaderInfoLog(L).trim(),ct=r.getShaderInfoLog(O).trim(),tt=!0,mt=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(tt=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,L,O);else{let ut=Rf(r,L,"vertex"),ht=Rf(r,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+rt.name+`
Material Type: `+rt.type+`

Program Info Log: `+dt+`
`+ut+`
`+ht)}else dt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",dt):(W===""||ct==="")&&(mt=!1);mt&&(rt.diagnostics={runnable:tt,programLog:dt,vertexShader:{log:W,prefix:g},fragmentShader:{log:ct,prefix:A}})}r.deleteShader(L),r.deleteShader(O),Z=new wr(r,m),w=Vx(r,m)}let Z;this.getUniforms=function(){return Z===void 0&&q(this),Z};let w;this.getAttributes=function(){return w===void 0&&q(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(m,Ux)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=L,this.fragmentShader=O,this}var t_=0,Oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Fc(t),e.set(t,i)),i}},Fc=class{constructor(t){this.id=t_++,this.code=t,this.usedTimes=0}};function e_(n,t,e,i,r,s,o){let a=new lo,l=new Oc,c=new Set,h=[],f=r.isWebGL2,d=r.logarithmicDepthBuffer,p=r.vertexTextures,x=r.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,R,rt,dt,W){let ct=dt.fog,tt=W.geometry,mt=w.isMeshStandardMaterial?dt.environment:null,ut=(w.isMeshStandardMaterial?e:t).get(w.envMap||mt),ht=ut&&ut.mapping===tl?ut.image.height:null,Tt=y[w.type];w.precision!==null&&(x=r.getMaxPrecision(w.precision),x!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",x,"instead."));let Et=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Ut=Et!==void 0?Et.length:0,ae=0;tt.morphAttributes.position!==void 0&&(ae=1),tt.morphAttributes.normal!==void 0&&(ae=2),tt.morphAttributes.color!==void 0&&(ae=3);let ot,yt,Ot,jt;if(Tt){let Ie=Si[Tt];ot=Ie.vertexShader,yt=Ie.fragmentShader}else ot=w.vertexShader,yt=w.fragmentShader,l.update(w),Ot=l.getVertexShaderID(w),jt=l.getFragmentShaderID(w);let Kt=n.getRenderTarget(),Wt=W.isInstancedMesh===!0,he=W.isBatchedMesh===!0,Qt=!!w.map,G=!!w.matcap,Rt=!!ut,lt=!!w.aoMap,Ct=!!w.lightMap,gt=!!w.bumpMap,Ht=!!w.normalMap,Bt=!!w.displacementMap,Yt=!!w.emissiveMap,xe=!!w.metalnessMap,U=!!w.roughnessMap,E=w.anisotropy>0,st=w.clearcoat>0,ft=w.iridescence>0,vt=w.sheen>0,_t=w.transmission>0,re=E&&!!w.anisotropyMap,ie=st&&!!w.clearcoatMap,St=st&&!!w.clearcoatNormalMap,Lt=st&&!!w.clearcoatRoughnessMap,kt=ft&&!!w.iridescenceMap,At=ft&&!!w.iridescenceThicknessMap,oe=vt&&!!w.sheenColorMap,Xt=vt&&!!w.sheenRoughnessMap,Mt=!!w.specularMap,bt=!!w.specularColorMap,Gt=!!w.specularIntensityMap,le=_t&&!!w.transmissionMap,Nt=_t&&!!w.thicknessMap,we=!!w.gradientMap,Y=!!w.alphaMap,Dt=w.alphaTest>0,nt=!!w.alphaHash,Pt=!!w.extensions,Ft=Ti;w.toneMapped&&(Kt===null||Kt.isXRRenderTarget===!0)&&(Ft=n.toneMapping);let _e={isWebGL2:f,shaderID:Tt,shaderType:w.type,shaderName:w.name,vertexShader:ot,fragmentShader:yt,defines:w.defines,customVertexShaderID:Ot,customFragmentShaderID:jt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:x,batching:he,instancing:Wt,instancingColor:Wt&&W.instanceColor!==null,instancingMorph:Wt&&W.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Kt===null?n.outputColorSpace:Kt.isXRRenderTarget===!0?Kt.texture.colorSpace:ds,alphaToCoverage:!!w.alphaToCoverage,map:Qt,matcap:G,envMap:Rt,envMapMode:Rt&&ut.mapping,envMapCubeUVHeight:ht,aoMap:lt,lightMap:Ct,bumpMap:gt,normalMap:Ht,displacementMap:p&&Bt,emissiveMap:Yt,normalMapObjectSpace:Ht&&w.normalMapType===xm,normalMapTangentSpace:Ht&&w.normalMapType===xh,metalnessMap:xe,roughnessMap:U,anisotropy:E,anisotropyMap:re,clearcoat:st,clearcoatMap:ie,clearcoatNormalMap:St,clearcoatRoughnessMap:Lt,iridescence:ft,iridescenceMap:kt,iridescenceThicknessMap:At,sheen:vt,sheenColorMap:oe,sheenRoughnessMap:Xt,specularMap:Mt,specularColorMap:bt,specularIntensityMap:Gt,transmission:_t,transmissionMap:le,thicknessMap:Nt,gradientMap:we,opaque:w.transparent===!1&&w.blending===br&&w.alphaToCoverage===!1,alphaMap:Y,alphaTest:Dt,alphaHash:nt,combine:w.combine,mapUv:Qt&&m(w.map.channel),aoMapUv:lt&&m(w.aoMap.channel),lightMapUv:Ct&&m(w.lightMap.channel),bumpMapUv:gt&&m(w.bumpMap.channel),normalMapUv:Ht&&m(w.normalMap.channel),displacementMapUv:Bt&&m(w.displacementMap.channel),emissiveMapUv:Yt&&m(w.emissiveMap.channel),metalnessMapUv:xe&&m(w.metalnessMap.channel),roughnessMapUv:U&&m(w.roughnessMap.channel),anisotropyMapUv:re&&m(w.anisotropyMap.channel),clearcoatMapUv:ie&&m(w.clearcoatMap.channel),clearcoatNormalMapUv:St&&m(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&m(w.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&m(w.iridescenceMap.channel),iridescenceThicknessMapUv:At&&m(w.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&m(w.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&m(w.sheenRoughnessMap.channel),specularMapUv:Mt&&m(w.specularMap.channel),specularColorMapUv:bt&&m(w.specularColorMap.channel),specularIntensityMapUv:Gt&&m(w.specularIntensityMap.channel),transmissionMapUv:le&&m(w.transmissionMap.channel),thicknessMapUv:Nt&&m(w.thicknessMap.channel),alphaMapUv:Y&&m(w.alphaMap.channel),vertexTangents:!!tt.attributes.tangent&&(Ht||E),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!tt.attributes.uv&&(Qt||Y),fog:!!ct,useFog:w.fog===!0,fogExp2:!!ct&&ct.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:W.isSkinnedMesh===!0,morphTargets:tt.morphAttributes.position!==void 0,morphNormals:tt.morphAttributes.normal!==void 0,morphColors:tt.morphAttributes.color!==void 0,morphTargetsCount:Ut,morphTextureStride:ae,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&rt.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ft,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Qt&&w.map.isVideoTexture===!0&&ze.getTransfer(w.map.colorSpace)===Be,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Mn,flipSided:w.side===Ln,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionDerivatives:Pt&&w.extensions.derivatives===!0,extensionFragDepth:Pt&&w.extensions.fragDepth===!0,extensionDrawBuffers:Pt&&w.extensions.drawBuffers===!0,extensionShaderTextureLOD:Pt&&w.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Pt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:Pt&&w.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:f||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return _e.vertexUv1s=c.has(1),_e.vertexUv2s=c.has(2),_e.vertexUv3s=c.has(3),c.clear(),_e}function A(w){let R=[];if(w.shaderID?R.push(w.shaderID):(R.push(w.customVertexShaderID),R.push(w.customFragmentShaderID)),w.defines!==void 0)for(let rt in w.defines)R.push(rt),R.push(w.defines[rt]);return w.isRawShaderMaterial===!1&&(v(R,w),M(R,w),R.push(n.outputColorSpace)),R.push(w.customProgramCacheKey),R.join()}function v(w,R){w.push(R.precision),w.push(R.outputColorSpace),w.push(R.envMapMode),w.push(R.envMapCubeUVHeight),w.push(R.mapUv),w.push(R.alphaMapUv),w.push(R.lightMapUv),w.push(R.aoMapUv),w.push(R.bumpMapUv),w.push(R.normalMapUv),w.push(R.displacementMapUv),w.push(R.emissiveMapUv),w.push(R.metalnessMapUv),w.push(R.roughnessMapUv),w.push(R.anisotropyMapUv),w.push(R.clearcoatMapUv),w.push(R.clearcoatNormalMapUv),w.push(R.clearcoatRoughnessMapUv),w.push(R.iridescenceMapUv),w.push(R.iridescenceThicknessMapUv),w.push(R.sheenColorMapUv),w.push(R.sheenRoughnessMapUv),w.push(R.specularMapUv),w.push(R.specularColorMapUv),w.push(R.specularIntensityMapUv),w.push(R.transmissionMapUv),w.push(R.thicknessMapUv),w.push(R.combine),w.push(R.fogExp2),w.push(R.sizeAttenuation),w.push(R.morphTargetsCount),w.push(R.morphAttributeCount),w.push(R.numDirLights),w.push(R.numPointLights),w.push(R.numSpotLights),w.push(R.numSpotLightMaps),w.push(R.numHemiLights),w.push(R.numRectAreaLights),w.push(R.numDirLightShadows),w.push(R.numPointLightShadows),w.push(R.numSpotLightShadows),w.push(R.numSpotLightShadowsWithMaps),w.push(R.numLightProbes),w.push(R.shadowMapType),w.push(R.toneMapping),w.push(R.numClippingPlanes),w.push(R.numClipIntersection),w.push(R.depthPacking)}function M(w,R){a.disableAll(),R.isWebGL2&&a.enable(0),R.supportsVertexTextures&&a.enable(1),R.instancing&&a.enable(2),R.instancingColor&&a.enable(3),R.instancingMorph&&a.enable(4),R.matcap&&a.enable(5),R.envMap&&a.enable(6),R.normalMapObjectSpace&&a.enable(7),R.normalMapTangentSpace&&a.enable(8),R.clearcoat&&a.enable(9),R.iridescence&&a.enable(10),R.alphaTest&&a.enable(11),R.vertexColors&&a.enable(12),R.vertexAlphas&&a.enable(13),R.vertexUv1s&&a.enable(14),R.vertexUv2s&&a.enable(15),R.vertexUv3s&&a.enable(16),R.vertexTangents&&a.enable(17),R.anisotropy&&a.enable(18),R.alphaHash&&a.enable(19),R.batching&&a.enable(20),w.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.skinning&&a.enable(4),R.morphTargets&&a.enable(5),R.morphNormals&&a.enable(6),R.morphColors&&a.enable(7),R.premultipliedAlpha&&a.enable(8),R.shadowMapEnabled&&a.enable(9),R.useLegacyLights&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.alphaToCoverage&&a.enable(20),w.push(a.mask)}function N(w){let R=y[w.type],rt;if(R){let dt=Si[R];rt=Vm.clone(dt.uniforms)}else rt=w.uniforms;return rt}function L(w,R){let rt;for(let dt=0,W=h.length;dt<W;dt++){let ct=h[dt];if(ct.cacheKey===R){rt=ct,++rt.usedTimes;break}}return rt===void 0&&(rt=new Qx(n,R,w,s),h.push(rt)),rt}function O(w){if(--w.usedTimes===0){let R=h.indexOf(w);h[R]=h[h.length-1],h.pop(),w.destroy()}}function q(w){l.remove(w)}function Z(){l.dispose()}return{getParameters:g,getProgramCacheKey:A,getUniforms:N,acquireProgram:L,releaseProgram:O,releaseShaderCache:q,programs:h,dispose:Z}}function n_(){let n=new WeakMap;function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function e(s){n.delete(s)}function i(s,o,a){n.get(s)[o]=a}function r(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:r}}function i_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Uf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Df(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(f,d,p,x,y,m){let g=n[t];return g===void 0?(g={id:f.id,object:f,geometry:d,material:p,groupOrder:x,renderOrder:f.renderOrder,z:y,group:m},n[t]=g):(g.id=f.id,g.object=f,g.geometry=d,g.material=p,g.groupOrder=x,g.renderOrder=f.renderOrder,g.z=y,g.group=m),t++,g}function a(f,d,p,x,y,m){let g=o(f,d,p,x,y,m);p.transmission>0?i.push(g):p.transparent===!0?r.push(g):e.push(g)}function l(f,d,p,x,y,m){let g=o(f,d,p,x,y,m);p.transmission>0?i.unshift(g):p.transparent===!0?r.unshift(g):e.unshift(g)}function c(f,d){e.length>1&&e.sort(f||i_),i.length>1&&i.sort(d||Uf),r.length>1&&r.sort(d||Uf)}function h(){for(let f=t,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function s_(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new Df,n.set(i,[o])):r>=s.length?(o=new Df,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function r_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new be};break;case"SpotLight":e={position:new V,direction:new V,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new be,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new be,groundColor:new be};break;case"RectAreaLight":e={color:new be,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function o_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var a_=0;function l_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function c_(n,t){let e=new r_,i=o_(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new V);let s=new V,o=new Pe,a=new Pe;function l(h,f){let d=0,p=0,x=0;for(let rt=0;rt<9;rt++)r.probe[rt].set(0,0,0);let y=0,m=0,g=0,A=0,v=0,M=0,N=0,L=0,O=0,q=0,Z=0;h.sort(l_);let w=f===!0?Math.PI:1;for(let rt=0,dt=h.length;rt<dt;rt++){let W=h[rt],ct=W.color,tt=W.intensity,mt=W.distance,ut=W.shadow&&W.shadow.map?W.shadow.map.texture:null;if(W.isAmbientLight)d+=ct.r*tt*w,p+=ct.g*tt*w,x+=ct.b*tt*w;else if(W.isLightProbe){for(let ht=0;ht<9;ht++)r.probe[ht].addScaledVector(W.sh.coefficients[ht],tt);Z++}else if(W.isDirectionalLight){let ht=e.get(W);if(ht.color.copy(W.color).multiplyScalar(W.intensity*w),W.castShadow){let Tt=W.shadow,Et=i.get(W);Et.shadowBias=Tt.bias,Et.shadowNormalBias=Tt.normalBias,Et.shadowRadius=Tt.radius,Et.shadowMapSize=Tt.mapSize,r.directionalShadow[y]=Et,r.directionalShadowMap[y]=ut,r.directionalShadowMatrix[y]=W.shadow.matrix,M++}r.directional[y]=ht,y++}else if(W.isSpotLight){let ht=e.get(W);ht.position.setFromMatrixPosition(W.matrixWorld),ht.color.copy(ct).multiplyScalar(tt*w),ht.distance=mt,ht.coneCos=Math.cos(W.angle),ht.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),ht.decay=W.decay,r.spot[g]=ht;let Tt=W.shadow;if(W.map&&(r.spotLightMap[O]=W.map,O++,Tt.updateMatrices(W),W.castShadow&&q++),r.spotLightMatrix[g]=Tt.matrix,W.castShadow){let Et=i.get(W);Et.shadowBias=Tt.bias,Et.shadowNormalBias=Tt.normalBias,Et.shadowRadius=Tt.radius,Et.shadowMapSize=Tt.mapSize,r.spotShadow[g]=Et,r.spotShadowMap[g]=ut,L++}g++}else if(W.isRectAreaLight){let ht=e.get(W);ht.color.copy(ct).multiplyScalar(tt),ht.halfWidth.set(W.width*.5,0,0),ht.halfHeight.set(0,W.height*.5,0),r.rectArea[A]=ht,A++}else if(W.isPointLight){let ht=e.get(W);if(ht.color.copy(W.color).multiplyScalar(W.intensity*w),ht.distance=W.distance,ht.decay=W.decay,W.castShadow){let Tt=W.shadow,Et=i.get(W);Et.shadowBias=Tt.bias,Et.shadowNormalBias=Tt.normalBias,Et.shadowRadius=Tt.radius,Et.shadowMapSize=Tt.mapSize,Et.shadowCameraNear=Tt.camera.near,Et.shadowCameraFar=Tt.camera.far,r.pointShadow[m]=Et,r.pointShadowMap[m]=ut,r.pointShadowMatrix[m]=W.shadow.matrix,N++}r.point[m]=ht,m++}else if(W.isHemisphereLight){let ht=e.get(W);ht.skyColor.copy(W.color).multiplyScalar(tt*w),ht.groundColor.copy(W.groundColor).multiplyScalar(tt*w),r.hemi[v]=ht,v++}}A>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=It.LTC_FLOAT_1,r.rectAreaLTC2=It.LTC_FLOAT_2):(r.rectAreaLTC1=It.LTC_HALF_1,r.rectAreaLTC2=It.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=It.LTC_FLOAT_1,r.rectAreaLTC2=It.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=It.LTC_HALF_1,r.rectAreaLTC2=It.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=d,r.ambient[1]=p,r.ambient[2]=x;let R=r.hash;(R.directionalLength!==y||R.pointLength!==m||R.spotLength!==g||R.rectAreaLength!==A||R.hemiLength!==v||R.numDirectionalShadows!==M||R.numPointShadows!==N||R.numSpotShadows!==L||R.numSpotMaps!==O||R.numLightProbes!==Z)&&(r.directional.length=y,r.spot.length=g,r.rectArea.length=A,r.point.length=m,r.hemi.length=v,r.directionalShadow.length=M,r.directionalShadowMap.length=M,r.pointShadow.length=N,r.pointShadowMap.length=N,r.spotShadow.length=L,r.spotShadowMap.length=L,r.directionalShadowMatrix.length=M,r.pointShadowMatrix.length=N,r.spotLightMatrix.length=L+O-q,r.spotLightMap.length=O,r.numSpotLightShadowsWithMaps=q,r.numLightProbes=Z,R.directionalLength=y,R.pointLength=m,R.spotLength=g,R.rectAreaLength=A,R.hemiLength=v,R.numDirectionalShadows=M,R.numPointShadows=N,R.numSpotShadows=L,R.numSpotMaps=O,R.numLightProbes=Z,r.version=a_++)}function c(h,f){let d=0,p=0,x=0,y=0,m=0,g=f.matrixWorldInverse;for(let A=0,v=h.length;A<v;A++){let M=h[A];if(M.isDirectionalLight){let N=r.directional[d];N.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(g),d++}else if(M.isSpotLight){let N=r.spot[x];N.position.setFromMatrixPosition(M.matrixWorld),N.position.applyMatrix4(g),N.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(g),x++}else if(M.isRectAreaLight){let N=r.rectArea[y];N.position.setFromMatrixPosition(M.matrixWorld),N.position.applyMatrix4(g),a.identity(),o.copy(M.matrixWorld),o.premultiply(g),a.extractRotation(o),N.halfWidth.set(M.width*.5,0,0),N.halfHeight.set(0,M.height*.5,0),N.halfWidth.applyMatrix4(a),N.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let N=r.point[p];N.position.setFromMatrixPosition(M.matrixWorld),N.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){let N=r.hemi[m];N.direction.setFromMatrixPosition(M.matrixWorld),N.direction.transformDirection(g),m++}}}return{setup:l,setupView:c,state:r}}function zf(n,t){let e=new c_(n,t),i=[],r=[];function s(){i.length=0,r.length=0}function o(f){i.push(f)}function a(f){r.push(f)}function l(f){e.setup(i,f)}function c(f){e.setupView(i,f)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function h_(n,t){let e=new WeakMap;function i(s,o=0){let a=e.get(s),l;return a===void 0?(l=new zf(n,t),e.set(s,[l])):o>=a.length?(l=new zf(n,t),a.push(l)):l=a[o],l}function r(){e=new WeakMap}return{get:i,dispose:r}}var Bc=class extends ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kc=class extends ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},u_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f_=`uniform sampler2D shadow_pass;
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
}`;function d_(n,t,e){let i=new co,r=new xt,s=new xt,o=new Xe,a=new Bc({depthPacking:gm}),l=new kc,c={},h=e.maxTextureSize,f={[hs]:Ln,[Ln]:hs,[Mn]:Mn},d=new Ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:u_,fragmentShader:f_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new Ye;x.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ne(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qa;let g=this.type;this.render=function(L,O,q){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;let Z=n.getRenderTarget(),w=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),rt=n.state;rt.setBlending(as),rt.buffers.color.setClear(1,1,1,1),rt.buffers.depth.setTest(!0),rt.setScissorTest(!1);let dt=g!==Di&&this.type===Di,W=g===Di&&this.type!==Di;for(let ct=0,tt=L.length;ct<tt;ct++){let mt=L[ct],ut=mt.shadow;if(ut===void 0){console.warn("THREE.WebGLShadowMap:",mt,"has no shadow.");continue}if(ut.autoUpdate===!1&&ut.needsUpdate===!1)continue;r.copy(ut.mapSize);let ht=ut.getFrameExtents();if(r.multiply(ht),s.copy(ut.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ht.x),r.x=s.x*ht.x,ut.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ht.y),r.y=s.y*ht.y,ut.mapSize.y=s.y)),ut.map===null||dt===!0||W===!0){let Et=this.type!==Di?{minFilter:Sn,magFilter:Sn}:{};ut.map!==null&&ut.map.dispose(),ut.map=new Fi(r.x,r.y,Et),ut.map.texture.name=mt.name+".shadowMap",ut.camera.updateProjectionMatrix()}n.setRenderTarget(ut.map),n.clear();let Tt=ut.getViewportCount();for(let Et=0;Et<Tt;Et++){let Ut=ut.getViewport(Et);o.set(s.x*Ut.x,s.y*Ut.y,s.x*Ut.z,s.y*Ut.w),rt.viewport(o),ut.updateMatrices(mt,Et),i=ut.getFrustum(),M(O,q,ut.camera,mt,this.type)}ut.isPointLightShadow!==!0&&this.type===Di&&A(ut,q),ut.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(Z,w,R)};function A(L,O){let q=t.update(y);d.defines.VSM_SAMPLES!==L.blurSamples&&(d.defines.VSM_SAMPLES=L.blurSamples,p.defines.VSM_SAMPLES=L.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Fi(r.x,r.y)),d.uniforms.shadow_pass.value=L.map.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(O,null,q,d,y,null),p.uniforms.shadow_pass.value=L.mapPass.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(O,null,q,p,y,null)}function v(L,O,q,Z){let w=null,R=q.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(R!==void 0)w=R;else if(w=q.isPointLight===!0?l:a,n.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){let rt=w.uuid,dt=O.uuid,W=c[rt];W===void 0&&(W={},c[rt]=W);let ct=W[dt];ct===void 0&&(ct=w.clone(),W[dt]=ct,O.addEventListener("dispose",N)),w=ct}if(w.visible=O.visible,w.wireframe=O.wireframe,Z===Di?w.side=O.shadowSide!==null?O.shadowSide:O.side:w.side=O.shadowSide!==null?O.shadowSide:f[O.side],w.alphaMap=O.alphaMap,w.alphaTest=O.alphaTest,w.map=O.map,w.clipShadows=O.clipShadows,w.clippingPlanes=O.clippingPlanes,w.clipIntersection=O.clipIntersection,w.displacementMap=O.displacementMap,w.displacementScale=O.displacementScale,w.displacementBias=O.displacementBias,w.wireframeLinewidth=O.wireframeLinewidth,w.linewidth=O.linewidth,q.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let rt=n.properties.get(w);rt.light=q}return w}function M(L,O,q,Z,w){if(L.visible===!1)return;if(L.layers.test(O.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&w===Di)&&(!L.frustumCulled||i.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,L.matrixWorld);let dt=t.update(L),W=L.material;if(Array.isArray(W)){let ct=dt.groups;for(let tt=0,mt=ct.length;tt<mt;tt++){let ut=ct[tt],ht=W[ut.materialIndex];if(ht&&ht.visible){let Tt=v(L,ht,Z,w);L.onBeforeShadow(n,L,O,q,dt,Tt,ut),n.renderBufferDirect(q,null,dt,Tt,L,ut),L.onAfterShadow(n,L,O,q,dt,Tt,ut)}}}else if(W.visible){let ct=v(L,W,Z,w);L.onBeforeShadow(n,L,O,q,dt,ct,null),n.renderBufferDirect(q,null,dt,ct,L,null),L.onAfterShadow(n,L,O,q,dt,ct,null)}}let rt=L.children;for(let dt=0,W=rt.length;dt<W;dt++)M(rt[dt],O,q,Z,w)}function N(L){L.target.removeEventListener("dispose",N);for(let q in c){let Z=c[q],w=L.target.uuid;w in Z&&(Z[w].dispose(),delete Z[w])}}}function p_(n,t,e){let i=e.isWebGL2;function r(){let Y=!1,Dt=new Xe,nt=null,Pt=new Xe(0,0,0,0);return{setMask:function(Ft){nt!==Ft&&!Y&&(n.colorMask(Ft,Ft,Ft,Ft),nt=Ft)},setLocked:function(Ft){Y=Ft},setClear:function(Ft,_e,Ie,Oe,an){an===!0&&(Ft*=Oe,_e*=Oe,Ie*=Oe),Dt.set(Ft,_e,Ie,Oe),Pt.equals(Dt)===!1&&(n.clearColor(Ft,_e,Ie,Oe),Pt.copy(Dt))},reset:function(){Y=!1,nt=null,Pt.set(-1,0,0,0)}}}function s(){let Y=!1,Dt=null,nt=null,Pt=null;return{setTest:function(Ft){Ft?Wt(n.DEPTH_TEST):he(n.DEPTH_TEST)},setMask:function(Ft){Dt!==Ft&&!Y&&(n.depthMask(Ft),Dt=Ft)},setFunc:function(Ft){if(nt!==Ft){switch(Ft){case Yp:n.depthFunc(n.NEVER);break;case qp:n.depthFunc(n.ALWAYS);break;case Zp:n.depthFunc(n.LESS);break;case va:n.depthFunc(n.LEQUAL);break;case Jp:n.depthFunc(n.EQUAL);break;case $p:n.depthFunc(n.GEQUAL);break;case Kp:n.depthFunc(n.GREATER);break;case jp:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}nt=Ft}},setLocked:function(Ft){Y=Ft},setClear:function(Ft){Pt!==Ft&&(n.clearDepth(Ft),Pt=Ft)},reset:function(){Y=!1,Dt=null,nt=null,Pt=null}}}function o(){let Y=!1,Dt=null,nt=null,Pt=null,Ft=null,_e=null,Ie=null,Oe=null,an=null;return{setTest:function(Re){Y||(Re?Wt(n.STENCIL_TEST):he(n.STENCIL_TEST))},setMask:function(Re){Dt!==Re&&!Y&&(n.stencilMask(Re),Dt=Re)},setFunc:function(Re,Ge,$t){(nt!==Re||Pt!==Ge||Ft!==$t)&&(n.stencilFunc(Re,Ge,$t),nt=Re,Pt=Ge,Ft=$t)},setOp:function(Re,Ge,$t){(_e!==Re||Ie!==Ge||Oe!==$t)&&(n.stencilOp(Re,Ge,$t),_e=Re,Ie=Ge,Oe=$t)},setLocked:function(Re){Y=Re},setClear:function(Re){an!==Re&&(n.clearStencil(Re),an=Re)},reset:function(){Y=!1,Dt=null,nt=null,Pt=null,Ft=null,_e=null,Ie=null,Oe=null,an=null}}}let a=new r,l=new s,c=new o,h=new WeakMap,f=new WeakMap,d={},p={},x=new WeakMap,y=[],m=null,g=!1,A=null,v=null,M=null,N=null,L=null,O=null,q=null,Z=new be(0,0,0),w=0,R=!1,rt=null,dt=null,W=null,ct=null,tt=null,mt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ut=!1,ht=0,Tt=n.getParameter(n.VERSION);Tt.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(Tt)[1]),ut=ht>=1):Tt.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(Tt)[1]),ut=ht>=2);let Et=null,Ut={},ae=n.getParameter(n.SCISSOR_BOX),ot=n.getParameter(n.VIEWPORT),yt=new Xe().fromArray(ae),Ot=new Xe().fromArray(ot);function jt(Y,Dt,nt,Pt){let Ft=new Uint8Array(4),_e=n.createTexture();n.bindTexture(Y,_e),n.texParameteri(Y,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Y,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<nt;Ie++)i&&(Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY)?n.texImage3D(Dt,0,n.RGBA,1,1,Pt,0,n.RGBA,n.UNSIGNED_BYTE,Ft):n.texImage2D(Dt+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ft);return _e}let Kt={};Kt[n.TEXTURE_2D]=jt(n.TEXTURE_2D,n.TEXTURE_2D,1),Kt[n.TEXTURE_CUBE_MAP]=jt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Kt[n.TEXTURE_2D_ARRAY]=jt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Kt[n.TEXTURE_3D]=jt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Wt(n.DEPTH_TEST),l.setFunc(va),Bt(!1),Yt(fu),Wt(n.CULL_FACE),gt(as);function Wt(Y){d[Y]!==!0&&(n.enable(Y),d[Y]=!0)}function he(Y){d[Y]!==!1&&(n.disable(Y),d[Y]=!1)}function Qt(Y,Dt){return p[Y]!==Dt?(n.bindFramebuffer(Y,Dt),p[Y]=Dt,i&&(Y===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Dt),Y===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Dt)),!0):!1}function G(Y,Dt){let nt=y,Pt=!1;if(Y){nt=x.get(Dt),nt===void 0&&(nt=[],x.set(Dt,nt));let Ft=Y.textures;if(nt.length!==Ft.length||nt[0]!==n.COLOR_ATTACHMENT0){for(let _e=0,Ie=Ft.length;_e<Ie;_e++)nt[_e]=n.COLOR_ATTACHMENT0+_e;nt.length=Ft.length,Pt=!0}}else nt[0]!==n.BACK&&(nt[0]=n.BACK,Pt=!0);if(Pt)if(e.isWebGL2)n.drawBuffers(nt);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(nt);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function Rt(Y){return m!==Y?(n.useProgram(Y),m=Y,!0):!1}let lt={[Es]:n.FUNC_ADD,[Ip]:n.FUNC_SUBTRACT,[Lp]:n.FUNC_REVERSE_SUBTRACT};if(i)lt[gu]=n.MIN,lt[xu]=n.MAX;else{let Y=t.get("EXT_blend_minmax");Y!==null&&(lt[gu]=Y.MIN_EXT,lt[xu]=Y.MAX_EXT)}let Ct={[Up]:n.ZERO,[Dp]:n.ONE,[zp]:n.SRC_COLOR,[vc]:n.SRC_ALPHA,[Gp]:n.SRC_ALPHA_SATURATE,[Bp]:n.DST_COLOR,[Op]:n.DST_ALPHA,[Np]:n.ONE_MINUS_SRC_COLOR,[bc]:n.ONE_MINUS_SRC_ALPHA,[kp]:n.ONE_MINUS_DST_COLOR,[Fp]:n.ONE_MINUS_DST_ALPHA,[Vp]:n.CONSTANT_COLOR,[Hp]:n.ONE_MINUS_CONSTANT_COLOR,[Wp]:n.CONSTANT_ALPHA,[Xp]:n.ONE_MINUS_CONSTANT_ALPHA};function gt(Y,Dt,nt,Pt,Ft,_e,Ie,Oe,an,Re){if(Y===as){g===!0&&(he(n.BLEND),g=!1);return}if(g===!1&&(Wt(n.BLEND),g=!0),Y!==Pp){if(Y!==A||Re!==R){if((v!==Es||L!==Es)&&(n.blendEquation(n.FUNC_ADD),v=Es,L=Es),Re)switch(Y){case br:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case du:n.blendFunc(n.ONE,n.ONE);break;case pu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case du:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case pu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}M=null,N=null,O=null,q=null,Z.set(0,0,0),w=0,A=Y,R=Re}return}Ft=Ft||Dt,_e=_e||nt,Ie=Ie||Pt,(Dt!==v||Ft!==L)&&(n.blendEquationSeparate(lt[Dt],lt[Ft]),v=Dt,L=Ft),(nt!==M||Pt!==N||_e!==O||Ie!==q)&&(n.blendFuncSeparate(Ct[nt],Ct[Pt],Ct[_e],Ct[Ie]),M=nt,N=Pt,O=_e,q=Ie),(Oe.equals(Z)===!1||an!==w)&&(n.blendColor(Oe.r,Oe.g,Oe.b,an),Z.copy(Oe),w=an),A=Y,R=!1}function Ht(Y,Dt){Y.side===Mn?he(n.CULL_FACE):Wt(n.CULL_FACE);let nt=Y.side===Ln;Dt&&(nt=!nt),Bt(nt),Y.blending===br&&Y.transparent===!1?gt(as):gt(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),l.setFunc(Y.depthFunc),l.setTest(Y.depthTest),l.setMask(Y.depthWrite),a.setMask(Y.colorWrite);let Pt=Y.stencilWrite;c.setTest(Pt),Pt&&(c.setMask(Y.stencilWriteMask),c.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),c.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),U(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Wt(n.SAMPLE_ALPHA_TO_COVERAGE):he(n.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(Y){rt!==Y&&(Y?n.frontFace(n.CW):n.frontFace(n.CCW),rt=Y)}function Yt(Y){Y!==Ep?(Wt(n.CULL_FACE),Y!==dt&&(Y===fu?n.cullFace(n.BACK):Y===Rp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):he(n.CULL_FACE),dt=Y}function xe(Y){Y!==W&&(ut&&n.lineWidth(Y),W=Y)}function U(Y,Dt,nt){Y?(Wt(n.POLYGON_OFFSET_FILL),(ct!==Dt||tt!==nt)&&(n.polygonOffset(Dt,nt),ct=Dt,tt=nt)):he(n.POLYGON_OFFSET_FILL)}function E(Y){Y?Wt(n.SCISSOR_TEST):he(n.SCISSOR_TEST)}function st(Y){Y===void 0&&(Y=n.TEXTURE0+mt-1),Et!==Y&&(n.activeTexture(Y),Et=Y)}function ft(Y,Dt,nt){nt===void 0&&(Et===null?nt=n.TEXTURE0+mt-1:nt=Et);let Pt=Ut[nt];Pt===void 0&&(Pt={type:void 0,texture:void 0},Ut[nt]=Pt),(Pt.type!==Y||Pt.texture!==Dt)&&(Et!==nt&&(n.activeTexture(nt),Et=nt),n.bindTexture(Y,Dt||Kt[Y]),Pt.type=Y,Pt.texture=Dt)}function vt(){let Y=Ut[Et];Y!==void 0&&Y.type!==void 0&&(n.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function _t(){try{n.compressedTexImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function re(){try{n.compressedTexImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ie(){try{n.texSubImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function St(){try{n.texSubImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Lt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function kt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function At(){try{n.texStorage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function oe(){try{n.texStorage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Xt(){try{n.texImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Mt(){try{n.texImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function bt(Y){yt.equals(Y)===!1&&(n.scissor(Y.x,Y.y,Y.z,Y.w),yt.copy(Y))}function Gt(Y){Ot.equals(Y)===!1&&(n.viewport(Y.x,Y.y,Y.z,Y.w),Ot.copy(Y))}function le(Y,Dt){let nt=f.get(Dt);nt===void 0&&(nt=new WeakMap,f.set(Dt,nt));let Pt=nt.get(Y);Pt===void 0&&(Pt=n.getUniformBlockIndex(Dt,Y.name),nt.set(Y,Pt))}function Nt(Y,Dt){let Pt=f.get(Dt).get(Y);h.get(Dt)!==Pt&&(n.uniformBlockBinding(Dt,Pt,Y.__bindingPointIndex),h.set(Dt,Pt))}function we(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},Et=null,Ut={},p={},x=new WeakMap,y=[],m=null,g=!1,A=null,v=null,M=null,N=null,L=null,O=null,q=null,Z=new be(0,0,0),w=0,R=!1,rt=null,dt=null,W=null,ct=null,tt=null,yt.set(0,0,n.canvas.width,n.canvas.height),Ot.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Wt,disable:he,bindFramebuffer:Qt,drawBuffers:G,useProgram:Rt,setBlending:gt,setMaterial:Ht,setFlipSided:Bt,setCullFace:Yt,setLineWidth:xe,setPolygonOffset:U,setScissorTest:E,activeTexture:st,bindTexture:ft,unbindTexture:vt,compressedTexImage2D:_t,compressedTexImage3D:re,texImage2D:Xt,texImage3D:Mt,updateUBOMapping:le,uniformBlockBinding:Nt,texStorage2D:At,texStorage3D:oe,texSubImage2D:ie,texSubImage3D:St,compressedTexSubImage2D:Lt,compressedTexSubImage3D:kt,scissor:bt,viewport:Gt,reset:we}}function m_(n,t,e,i,r,s,o){let a=r.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new xt,f=new WeakMap,d,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(U,E){return x?new OffscreenCanvas(U,E):Ea("canvas")}function m(U,E,st,ft){let vt=1,_t=xe(U);if((_t.width>ft||_t.height>ft)&&(vt=ft/Math.max(_t.width,_t.height)),vt<1||E===!0)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let re=E?Rc:Math.floor,ie=re(vt*_t.width),St=re(vt*_t.height);d===void 0&&(d=y(ie,St));let Lt=st?y(ie,St):d;return Lt.width=ie,Lt.height=St,Lt.getContext("2d").drawImage(U,0,0,ie,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+ie+"x"+St+")."),Lt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),U;return U}function g(U){let E=xe(U);return Ju(E.width)&&Ju(E.height)}function A(U){return a?!1:U.wrapS!==cn||U.wrapT!==cn||U.minFilter!==Sn&&U.minFilter!==Cn}function v(U,E){return U.generateMipmaps&&E&&U.minFilter!==Sn&&U.minFilter!==Cn}function M(U){n.generateMipmap(U)}function N(U,E,st,ft,vt=!1){if(a===!1)return E;if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let _t=E;if(E===n.RED&&(st===n.FLOAT&&(_t=n.R32F),st===n.HALF_FLOAT&&(_t=n.R16F),st===n.UNSIGNED_BYTE&&(_t=n.R8)),E===n.RED_INTEGER&&(st===n.UNSIGNED_BYTE&&(_t=n.R8UI),st===n.UNSIGNED_SHORT&&(_t=n.R16UI),st===n.UNSIGNED_INT&&(_t=n.R32UI),st===n.BYTE&&(_t=n.R8I),st===n.SHORT&&(_t=n.R16I),st===n.INT&&(_t=n.R32I)),E===n.RG&&(st===n.FLOAT&&(_t=n.RG32F),st===n.HALF_FLOAT&&(_t=n.RG16F),st===n.UNSIGNED_BYTE&&(_t=n.RG8)),E===n.RG_INTEGER&&(st===n.UNSIGNED_BYTE&&(_t=n.RG8UI),st===n.UNSIGNED_SHORT&&(_t=n.RG16UI),st===n.UNSIGNED_INT&&(_t=n.RG32UI),st===n.BYTE&&(_t=n.RG8I),st===n.SHORT&&(_t=n.RG16I),st===n.INT&&(_t=n.RG32I)),E===n.RGBA){let re=vt?wa:ze.getTransfer(ft);st===n.FLOAT&&(_t=n.RGBA32F),st===n.HALF_FLOAT&&(_t=n.RGBA16F),st===n.UNSIGNED_BYTE&&(_t=re===Be?n.SRGB8_ALPHA8:n.RGBA8),st===n.UNSIGNED_SHORT_4_4_4_4&&(_t=n.RGBA4),st===n.UNSIGNED_SHORT_5_5_5_1&&(_t=n.RGB5_A1)}return(_t===n.R16F||_t===n.R32F||_t===n.RG16F||_t===n.RG32F||_t===n.RGBA16F||_t===n.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function L(U,E,st){return v(U,st)===!0||U.isFramebufferTexture&&U.minFilter!==Sn&&U.minFilter!==Cn?Math.log2(Math.max(E.width,E.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?E.mipmaps.length:1}function O(U){return U===Sn||U===_u||U===Yr?n.NEAREST:n.LINEAR}function q(U){let E=U.target;E.removeEventListener("dispose",q),w(E),E.isVideoTexture&&f.delete(E)}function Z(U){let E=U.target;E.removeEventListener("dispose",Z),rt(E)}function w(U){let E=i.get(U);if(E.__webglInit===void 0)return;let st=U.source,ft=p.get(st);if(ft){let vt=ft[E.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&R(U),Object.keys(ft).length===0&&p.delete(st)}i.remove(U)}function R(U){let E=i.get(U);n.deleteTexture(E.__webglTexture);let st=U.source,ft=p.get(st);delete ft[E.__cacheKey],o.memory.textures--}function rt(U){let E=i.get(U);if(U.depthTexture&&U.depthTexture.dispose(),U.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(E.__webglFramebuffer[ft]))for(let vt=0;vt<E.__webglFramebuffer[ft].length;vt++)n.deleteFramebuffer(E.__webglFramebuffer[ft][vt]);else n.deleteFramebuffer(E.__webglFramebuffer[ft]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ft])}else{if(Array.isArray(E.__webglFramebuffer))for(let ft=0;ft<E.__webglFramebuffer.length;ft++)n.deleteFramebuffer(E.__webglFramebuffer[ft]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ft=0;ft<E.__webglColorRenderbuffer.length;ft++)E.__webglColorRenderbuffer[ft]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ft]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let st=U.textures;for(let ft=0,vt=st.length;ft<vt;ft++){let _t=i.get(st[ft]);_t.__webglTexture&&(n.deleteTexture(_t.__webglTexture),o.memory.textures--),i.remove(st[ft])}i.remove(U)}let dt=0;function W(){dt=0}function ct(){let U=dt;return U>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+r.maxTextures),dt+=1,U}function tt(U){let E=[];return E.push(U.wrapS),E.push(U.wrapT),E.push(U.wrapR||0),E.push(U.magFilter),E.push(U.minFilter),E.push(U.anisotropy),E.push(U.internalFormat),E.push(U.format),E.push(U.type),E.push(U.generateMipmaps),E.push(U.premultiplyAlpha),E.push(U.flipY),E.push(U.unpackAlignment),E.push(U.colorSpace),E.join()}function mt(U,E){let st=i.get(U);if(U.isVideoTexture&&Bt(U),U.isRenderTargetTexture===!1&&U.version>0&&st.__version!==U.version){let ft=U.image;if(ft===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ot(st,U,E);return}}e.bindTexture(n.TEXTURE_2D,st.__webglTexture,n.TEXTURE0+E)}function ut(U,E){let st=i.get(U);if(U.version>0&&st.__version!==U.version){Ot(st,U,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,st.__webglTexture,n.TEXTURE0+E)}function ht(U,E){let st=i.get(U);if(U.version>0&&st.__version!==U.version){Ot(st,U,E);return}e.bindTexture(n.TEXTURE_3D,st.__webglTexture,n.TEXTURE0+E)}function Tt(U,E){let st=i.get(U);if(U.version>0&&st.__version!==U.version){jt(st,U,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture,n.TEXTURE0+E)}let Et={[oo]:n.REPEAT,[cn]:n.CLAMP_TO_EDGE,[Mc]:n.MIRRORED_REPEAT},Ut={[Sn]:n.NEAREST,[_u]:n.NEAREST_MIPMAP_NEAREST,[Yr]:n.NEAREST_MIPMAP_LINEAR,[Cn]:n.LINEAR,[zl]:n.LINEAR_MIPMAP_NEAREST,[Cs]:n.LINEAR_MIPMAP_LINEAR},ae={[_m]:n.NEVER,[Mm]:n.ALWAYS,[ym]:n.LESS,[sd]:n.LEQUAL,[vm]:n.EQUAL,[wm]:n.GEQUAL,[bm]:n.GREATER,[Sm]:n.NOTEQUAL};function ot(U,E,st){if(E.type===wi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Cn||E.magFilter===zl||E.magFilter===Yr||E.magFilter===Cs||E.minFilter===Cn||E.minFilter===zl||E.minFilter===Yr||E.minFilter===Cs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),st?(n.texParameteri(U,n.TEXTURE_WRAP_S,Et[E.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,Et[E.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,Et[E.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,Ut[E.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,Ut[E.minFilter])):(n.texParameteri(U,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(U,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(E.wrapS!==cn||E.wrapT!==cn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(U,n.TEXTURE_MAG_FILTER,O(E.magFilter)),n.texParameteri(U,n.TEXTURE_MIN_FILTER,O(E.minFilter)),E.minFilter!==Sn&&E.minFilter!==Cn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,ae[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Sn||E.minFilter!==Yr&&E.minFilter!==Cs||E.type===wi&&t.has("OES_texture_float_linear")===!1||a===!1&&E.type===ao&&t.has("OES_texture_half_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");n.texParameterf(U,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function yt(U,E){let st=!1;U.__webglInit===void 0&&(U.__webglInit=!0,E.addEventListener("dispose",q));let ft=E.source,vt=p.get(ft);vt===void 0&&(vt={},p.set(ft,vt));let _t=tt(E);if(_t!==U.__cacheKey){vt[_t]===void 0&&(vt[_t]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,st=!0),vt[_t].usedTimes++;let re=vt[U.__cacheKey];re!==void 0&&(vt[U.__cacheKey].usedTimes--,re.usedTimes===0&&R(E)),U.__cacheKey=_t,U.__webglTexture=vt[_t].texture}return st}function Ot(U,E,st){let ft=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ft=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ft=n.TEXTURE_3D);let vt=yt(U,E),_t=E.source;e.bindTexture(ft,U.__webglTexture,n.TEXTURE0+st);let re=i.get(_t);if(_t.version!==re.__version||vt===!0){e.activeTexture(n.TEXTURE0+st);let ie=ze.getPrimaries(ze.workingColorSpace),St=E.colorSpace===rs?null:ze.getPrimaries(E.colorSpace),Lt=E.colorSpace===rs||ie===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let kt=A(E)&&g(E.image)===!1,At=m(E.image,kt,!1,r.maxTextureSize);At=Yt(E,At);let oe=g(At)||a,Xt=s.convert(E.format,E.colorSpace),Mt=s.convert(E.type),bt=N(E.internalFormat,Xt,Mt,E.colorSpace,E.isVideoTexture);ot(ft,E,oe);let Gt,le=E.mipmaps,Nt=a&&E.isVideoTexture!==!0&&bt!==id,we=re.__version===void 0||vt===!0,Y=_t.dataReady,Dt=L(E,At,oe);if(E.isDepthTexture)bt=n.DEPTH_COMPONENT,a?E.type===wi?bt=n.DEPTH_COMPONENT32F:E.type===os?bt=n.DEPTH_COMPONENT24:E.type===Is?bt=n.DEPTH24_STENCIL8:bt=n.DEPTH_COMPONENT16:E.type===wi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===Ls&&bt===n.DEPTH_COMPONENT&&E.type!==gh&&E.type!==os&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=os,Mt=s.convert(E.type)),E.format===Ar&&bt===n.DEPTH_COMPONENT&&(bt=n.DEPTH_STENCIL,E.type!==Is&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=Is,Mt=s.convert(E.type))),we&&(Nt?e.texStorage2D(n.TEXTURE_2D,1,bt,At.width,At.height):e.texImage2D(n.TEXTURE_2D,0,bt,At.width,At.height,0,Xt,Mt,null));else if(E.isDataTexture)if(le.length>0&&oe){Nt&&we&&e.texStorage2D(n.TEXTURE_2D,Dt,bt,le[0].width,le[0].height);for(let nt=0,Pt=le.length;nt<Pt;nt++)Gt=le[nt],Nt?Y&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,Gt.width,Gt.height,Xt,Mt,Gt.data):e.texImage2D(n.TEXTURE_2D,nt,bt,Gt.width,Gt.height,0,Xt,Mt,Gt.data);E.generateMipmaps=!1}else Nt?(we&&e.texStorage2D(n.TEXTURE_2D,Dt,bt,At.width,At.height),Y&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At.width,At.height,Xt,Mt,At.data)):e.texImage2D(n.TEXTURE_2D,0,bt,At.width,At.height,0,Xt,Mt,At.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Nt&&we&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,bt,le[0].width,le[0].height,At.depth);for(let nt=0,Pt=le.length;nt<Pt;nt++)Gt=le[nt],E.format!==gi?Xt!==null?Nt?Y&&e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,Gt.width,Gt.height,At.depth,Xt,Gt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,bt,Gt.width,Gt.height,At.depth,0,Gt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?Y&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,Gt.width,Gt.height,At.depth,Xt,Mt,Gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,bt,Gt.width,Gt.height,At.depth,0,Xt,Mt,Gt.data)}else{Nt&&we&&e.texStorage2D(n.TEXTURE_2D,Dt,bt,le[0].width,le[0].height);for(let nt=0,Pt=le.length;nt<Pt;nt++)Gt=le[nt],E.format!==gi?Xt!==null?Nt?Y&&e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,Gt.width,Gt.height,Xt,Gt.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,bt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?Y&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,Gt.width,Gt.height,Xt,Mt,Gt.data):e.texImage2D(n.TEXTURE_2D,nt,bt,Gt.width,Gt.height,0,Xt,Mt,Gt.data)}else if(E.isDataArrayTexture)Nt?(we&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,bt,At.width,At.height,At.depth),Y&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Xt,Mt,At.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,bt,At.width,At.height,At.depth,0,Xt,Mt,At.data);else if(E.isData3DTexture)Nt?(we&&e.texStorage3D(n.TEXTURE_3D,Dt,bt,At.width,At.height,At.depth),Y&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Xt,Mt,At.data)):e.texImage3D(n.TEXTURE_3D,0,bt,At.width,At.height,At.depth,0,Xt,Mt,At.data);else if(E.isFramebufferTexture){if(we)if(Nt)e.texStorage2D(n.TEXTURE_2D,Dt,bt,At.width,At.height);else{let nt=At.width,Pt=At.height;for(let Ft=0;Ft<Dt;Ft++)e.texImage2D(n.TEXTURE_2D,Ft,bt,nt,Pt,0,Xt,Mt,null),nt>>=1,Pt>>=1}}else if(le.length>0&&oe){if(Nt&&we){let nt=xe(le[0]);e.texStorage2D(n.TEXTURE_2D,Dt,bt,nt.width,nt.height)}for(let nt=0,Pt=le.length;nt<Pt;nt++)Gt=le[nt],Nt?Y&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,Xt,Mt,Gt):e.texImage2D(n.TEXTURE_2D,nt,bt,Xt,Mt,Gt);E.generateMipmaps=!1}else if(Nt){if(we){let nt=xe(At);e.texStorage2D(n.TEXTURE_2D,Dt,bt,nt.width,nt.height)}Y&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Xt,Mt,At)}else e.texImage2D(n.TEXTURE_2D,0,bt,Xt,Mt,At);v(E,oe)&&M(ft),re.__version=_t.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function jt(U,E,st){if(E.image.length!==6)return;let ft=yt(U,E),vt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+st);let _t=i.get(vt);if(vt.version!==_t.__version||ft===!0){e.activeTexture(n.TEXTURE0+st);let re=ze.getPrimaries(ze.workingColorSpace),ie=E.colorSpace===rs?null:ze.getPrimaries(E.colorSpace),St=E.colorSpace===rs||re===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Lt=E.isCompressedTexture||E.image[0].isCompressedTexture,kt=E.image[0]&&E.image[0].isDataTexture,At=[];for(let nt=0;nt<6;nt++)!Lt&&!kt?At[nt]=m(E.image[nt],!1,!0,r.maxCubemapSize):At[nt]=kt?E.image[nt].image:E.image[nt],At[nt]=Yt(E,At[nt]);let oe=At[0],Xt=g(oe)||a,Mt=s.convert(E.format,E.colorSpace),bt=s.convert(E.type),Gt=N(E.internalFormat,Mt,bt,E.colorSpace),le=a&&E.isVideoTexture!==!0,Nt=_t.__version===void 0||ft===!0,we=vt.dataReady,Y=L(E,oe,Xt);ot(n.TEXTURE_CUBE_MAP,E,Xt);let Dt;if(Lt){le&&Nt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Y,Gt,oe.width,oe.height);for(let nt=0;nt<6;nt++){Dt=At[nt].mipmaps;for(let Pt=0;Pt<Dt.length;Pt++){let Ft=Dt[Pt];E.format!==gi?Mt!==null?le?we&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Pt,0,0,Ft.width,Ft.height,Mt,Ft.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Pt,Gt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?we&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Pt,0,0,Ft.width,Ft.height,Mt,bt,Ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Pt,Gt,Ft.width,Ft.height,0,Mt,bt,Ft.data)}}}else{if(Dt=E.mipmaps,le&&Nt){Dt.length>0&&Y++;let nt=xe(At[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Y,Gt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(kt){le?we&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,At[nt].width,At[nt].height,Mt,bt,At[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Gt,At[nt].width,At[nt].height,0,Mt,bt,At[nt].data);for(let Pt=0;Pt<Dt.length;Pt++){let _e=Dt[Pt].image[nt].image;le?we&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Pt+1,0,0,_e.width,_e.height,Mt,bt,_e.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Pt+1,Gt,_e.width,_e.height,0,Mt,bt,_e.data)}}else{le?we&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Mt,bt,At[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Gt,Mt,bt,At[nt]);for(let Pt=0;Pt<Dt.length;Pt++){let Ft=Dt[Pt];le?we&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Pt+1,0,0,Mt,bt,Ft.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Pt+1,Gt,Mt,bt,Ft.image[nt])}}}v(E,Xt)&&M(n.TEXTURE_CUBE_MAP),_t.__version=vt.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function Kt(U,E,st,ft,vt,_t){let re=s.convert(st.format,st.colorSpace),ie=s.convert(st.type),St=N(st.internalFormat,re,ie,st.colorSpace);if(!i.get(E).__hasExternalTextures){let kt=Math.max(1,E.width>>_t),At=Math.max(1,E.height>>_t);vt===n.TEXTURE_3D||vt===n.TEXTURE_2D_ARRAY?e.texImage3D(vt,_t,St,kt,At,E.depth,0,re,ie,null):e.texImage2D(vt,_t,St,kt,At,0,re,ie,null)}e.bindFramebuffer(n.FRAMEBUFFER,U),Ht(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,vt,i.get(st).__webglTexture,0,gt(E)):(vt===n.TEXTURE_2D||vt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ft,vt,i.get(st).__webglTexture,_t),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Wt(U,E,st){if(n.bindRenderbuffer(n.RENDERBUFFER,U),E.depthBuffer&&!E.stencilBuffer){let ft=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(st||Ht(E)){let vt=E.depthTexture;vt&&vt.isDepthTexture&&(vt.type===wi?ft=n.DEPTH_COMPONENT32F:vt.type===os&&(ft=n.DEPTH_COMPONENT24));let _t=gt(E);Ht(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t,ft,E.width,E.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,ft,E.width,E.height)}else n.renderbufferStorage(n.RENDERBUFFER,ft,E.width,E.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,U)}else if(E.depthBuffer&&E.stencilBuffer){let ft=gt(E);st&&Ht(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,n.DEPTH24_STENCIL8,E.width,E.height):Ht(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,n.DEPTH24_STENCIL8,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,U)}else{let ft=E.textures;for(let vt=0;vt<ft.length;vt++){let _t=ft[vt],re=s.convert(_t.format,_t.colorSpace),ie=s.convert(_t.type),St=N(_t.internalFormat,re,ie,_t.colorSpace),Lt=gt(E);st&&Ht(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,St,E.width,E.height):Ht(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt,St,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,St,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(U,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,U),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),mt(E.depthTexture,0);let ft=i.get(E.depthTexture).__webglTexture,vt=gt(E);if(E.depthTexture.format===Ls)Ht(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0,vt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0);else if(E.depthTexture.format===Ar)Ht(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0,vt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function Qt(U){let E=i.get(U),st=U.isWebGLCubeRenderTarget===!0;if(U.depthTexture&&!E.__autoAllocateDepthBuffer){if(st)throw new Error("target.depthTexture not supported in Cube render targets");he(E.__webglFramebuffer,U)}else if(st){E.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ft]),E.__webglDepthbuffer[ft]=n.createRenderbuffer(),Wt(E.__webglDepthbuffer[ft],U,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=n.createRenderbuffer(),Wt(E.__webglDepthbuffer,U,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function G(U,E,st){let ft=i.get(U);E!==void 0&&Kt(ft.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),st!==void 0&&Qt(U)}function Rt(U){let E=U.texture,st=i.get(U),ft=i.get(E);U.addEventListener("dispose",Z);let vt=U.textures,_t=U.isWebGLCubeRenderTarget===!0,re=vt.length>1,ie=g(U)||a;if(re||(ft.__webglTexture===void 0&&(ft.__webglTexture=n.createTexture()),ft.__version=E.version,o.memory.textures++),_t){st.__webglFramebuffer=[];for(let St=0;St<6;St++)if(a&&E.mipmaps&&E.mipmaps.length>0){st.__webglFramebuffer[St]=[];for(let Lt=0;Lt<E.mipmaps.length;Lt++)st.__webglFramebuffer[St][Lt]=n.createFramebuffer()}else st.__webglFramebuffer[St]=n.createFramebuffer()}else{if(a&&E.mipmaps&&E.mipmaps.length>0){st.__webglFramebuffer=[];for(let St=0;St<E.mipmaps.length;St++)st.__webglFramebuffer[St]=n.createFramebuffer()}else st.__webglFramebuffer=n.createFramebuffer();if(re)if(r.drawBuffers)for(let St=0,Lt=vt.length;St<Lt;St++){let kt=i.get(vt[St]);kt.__webglTexture===void 0&&(kt.__webglTexture=n.createTexture(),o.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&U.samples>0&&Ht(U)===!1){st.__webglMultisampledFramebuffer=n.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let St=0;St<vt.length;St++){let Lt=vt[St];st.__webglColorRenderbuffer[St]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,st.__webglColorRenderbuffer[St]);let kt=s.convert(Lt.format,Lt.colorSpace),At=s.convert(Lt.type),oe=N(Lt.internalFormat,kt,At,Lt.colorSpace,U.isXRRenderTarget===!0),Xt=gt(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt,oe,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,st.__webglColorRenderbuffer[St])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(st.__webglDepthRenderbuffer=n.createRenderbuffer(),Wt(st.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_t){e.bindTexture(n.TEXTURE_CUBE_MAP,ft.__webglTexture),ot(n.TEXTURE_CUBE_MAP,E,ie);for(let St=0;St<6;St++)if(a&&E.mipmaps&&E.mipmaps.length>0)for(let Lt=0;Lt<E.mipmaps.length;Lt++)Kt(st.__webglFramebuffer[St][Lt],U,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Lt);else Kt(st.__webglFramebuffer[St],U,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);v(E,ie)&&M(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(re){for(let St=0,Lt=vt.length;St<Lt;St++){let kt=vt[St],At=i.get(kt);e.bindTexture(n.TEXTURE_2D,At.__webglTexture),ot(n.TEXTURE_2D,kt,ie),Kt(st.__webglFramebuffer,U,kt,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,0),v(kt,ie)&&M(n.TEXTURE_2D)}e.unbindTexture()}else{let St=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(a?St=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(St,ft.__webglTexture),ot(St,E,ie),a&&E.mipmaps&&E.mipmaps.length>0)for(let Lt=0;Lt<E.mipmaps.length;Lt++)Kt(st.__webglFramebuffer[Lt],U,E,n.COLOR_ATTACHMENT0,St,Lt);else Kt(st.__webglFramebuffer,U,E,n.COLOR_ATTACHMENT0,St,0);v(E,ie)&&M(St),e.unbindTexture()}U.depthBuffer&&Qt(U)}function lt(U){let E=g(U)||a,st=U.textures;for(let ft=0,vt=st.length;ft<vt;ft++){let _t=st[ft];if(v(_t,E)){let re=U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ie=i.get(_t).__webglTexture;e.bindTexture(re,ie),M(re),e.unbindTexture()}}}function Ct(U){if(a&&U.samples>0&&Ht(U)===!1){let E=U.textures,st=U.width,ft=U.height,vt=n.COLOR_BUFFER_BIT,_t=[],re=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=i.get(U),St=E.length>1;if(St)for(let Lt=0;Lt<E.length;Lt++)e.bindFramebuffer(n.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let Lt=0;Lt<E.length;Lt++){_t.push(n.COLOR_ATTACHMENT0+Lt),U.depthBuffer&&_t.push(re);let kt=ie.__ignoreDepthValues!==void 0?ie.__ignoreDepthValues:!1;if(kt===!1&&(U.depthBuffer&&(vt|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&(vt|=n.STENCIL_BUFFER_BIT)),St&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ie.__webglColorRenderbuffer[Lt]),kt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[re]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[re])),St){let At=i.get(E[Lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,At,0)}n.blitFramebuffer(0,0,st,ft,0,0,st,ft,vt,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_t)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),St)for(let Lt=0;Lt<E.length;Lt++){e.bindFramebuffer(n.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,ie.__webglColorRenderbuffer[Lt]);let kt=i.get(E[Lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,kt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}}function gt(U){return Math.min(r.maxSamples,U.samples)}function Ht(U){let E=i.get(U);return a&&U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Bt(U){let E=o.render.frame;f.get(U)!==E&&(f.set(U,E),U.update())}function Yt(U,E){let st=U.colorSpace,ft=U.format,vt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||U.format===Ac||st!==ds&&st!==rs&&(ze.getTransfer(st)===Be?a===!1?t.has("EXT_sRGB")===!0&&ft===gi?(U.format=Ac,U.minFilter=Cn,U.generateMipmaps=!1):E=Ra.sRGBToLinear(E):(ft!==gi||vt!==ls)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",st)),E}function xe(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(h.width=U.naturalWidth||U.width,h.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(h.width=U.displayWidth,h.height=U.displayHeight):(h.width=U.width,h.height=U.height),h}this.allocateTextureUnit=ct,this.resetTextureUnits=W,this.setTexture2D=mt,this.setTexture2DArray=ut,this.setTexture3D=ht,this.setTextureCube=Tt,this.rebindTextures=G,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=Kt,this.useMultisampledRTT=Ht}function g_(n,t,e){let i=e.isWebGL2;function r(s,o=rs){let a,l=ze.getTransfer(o);if(s===ls)return n.UNSIGNED_BYTE;if(s===Kf)return n.UNSIGNED_SHORT_4_4_4_4;if(s===jf)return n.UNSIGNED_SHORT_5_5_5_1;if(s===lm)return n.BYTE;if(s===cm)return n.SHORT;if(s===gh)return n.UNSIGNED_SHORT;if(s===$f)return n.INT;if(s===os)return n.UNSIGNED_INT;if(s===wi)return n.FLOAT;if(s===ao)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===hm)return n.ALPHA;if(s===gi)return n.RGBA;if(s===um)return n.LUMINANCE;if(s===fm)return n.LUMINANCE_ALPHA;if(s===Ls)return n.DEPTH_COMPONENT;if(s===Ar)return n.DEPTH_STENCIL;if(s===Ac)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===Qf)return n.RED;if(s===td)return n.RED_INTEGER;if(s===dm)return n.RG;if(s===ed)return n.RG_INTEGER;if(s===nd)return n.RGBA_INTEGER;if(s===Nl||s===Ol||s===Fl||s===Bl)if(l===Be)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===Nl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Ol)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Fl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Bl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===Nl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Ol)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Fl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Bl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===yu||s===vu||s===bu||s===Su)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===yu)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===vu)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===bu)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Su)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===id)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===wu||s===Mu)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(s===wu)return l===Be?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===Mu)return l===Be?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Tu||s===Au||s===Eu||s===Ru||s===Cu||s===Pu||s===Iu||s===Lu||s===Uu||s===Du||s===zu||s===Nu||s===Ou||s===Fu)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(s===Tu)return l===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Au)return l===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Eu)return l===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Ru)return l===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Cu)return l===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Pu)return l===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Iu)return l===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Lu)return l===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Uu)return l===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Du)return l===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===zu)return l===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Nu)return l===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Ou)return l===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Fu)return l===Be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===kl||s===Bu||s===ku)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(s===kl)return l===Be?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Bu)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===ku)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===pm||s===Gu||s===Vu||s===Hu)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(s===kl)return a.COMPRESSED_RED_RGTC1_EXT;if(s===Gu)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Vu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Hu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Is?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[s]!==void 0?n[s]:null}return{convert:r}}var Gc=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},In=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},x_={type:"move"},io=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&d>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(x_)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new In;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},__=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Vc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let r=new Hn,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}render(t,e){if(this.texture!==null){if(this.mesh===null){let i=e.cameras[0].viewport,r=new Ai({extensions:{fragDepth:!0},vertexShader:__,fragmentShader:y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Ne(new un(20,20),r)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},Hc=class extends us{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,x=null,y=new Vc,m=e.getContextAttributes(),g=null,A=null,v=[],M=[],N=new xt,L=null,O=new Pn;O.layers.enable(1),O.viewport=new Xe;let q=new Pn;q.layers.enable(2),q.viewport=new Xe;let Z=[O,q],w=new Gc;w.layers.enable(1),w.layers.enable(2);let R=null,rt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let yt=v[ot];return yt===void 0&&(yt=new io,v[ot]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(ot){let yt=v[ot];return yt===void 0&&(yt=new io,v[ot]=yt),yt.getGripSpace()},this.getHand=function(ot){let yt=v[ot];return yt===void 0&&(yt=new io,v[ot]=yt),yt.getHandSpace()};function dt(ot){let yt=M.indexOf(ot.inputSource);if(yt===-1)return;let Ot=v[yt];Ot!==void 0&&(Ot.update(ot.inputSource,ot.frame,c||o),Ot.dispatchEvent({type:ot.type,data:ot.inputSource}))}function W(){r.removeEventListener("select",dt),r.removeEventListener("selectstart",dt),r.removeEventListener("selectend",dt),r.removeEventListener("squeeze",dt),r.removeEventListener("squeezestart",dt),r.removeEventListener("squeezeend",dt),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",ct);for(let ot=0;ot<v.length;ot++){let yt=M[ot];yt!==null&&(M[ot]=null,v[ot].disconnect(yt))}R=null,rt=null,y.reset(),t.setRenderTarget(g),p=null,d=null,f=null,r=null,A=null,ae.stop(),i.isPresenting=!1,t.setPixelRatio(L),t.setSize(N.width,N.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){s=ot,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){a=ot,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ot){c=ot},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(ot){if(r=ot,r!==null){if(g=t.getRenderTarget(),r.addEventListener("select",dt),r.addEventListener("selectstart",dt),r.addEventListener("selectend",dt),r.addEventListener("squeeze",dt),r.addEventListener("squeezestart",dt),r.addEventListener("squeezeend",dt),r.addEventListener("end",W),r.addEventListener("inputsourceschange",ct),m.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(N),r.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let yt={antialias:r.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,yt),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new Fi(p.framebufferWidth,p.framebufferHeight,{format:gi,type:ls,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let yt=null,Ot=null,jt=null;m.depth&&(jt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=m.stencil?Ar:Ls,Ot=m.stencil?Is:os);let Kt={colorFormat:e.RGBA8,depthFormat:jt,scaleFactor:s};f=new XRWebGLBinding(r,e),d=f.createProjectionLayer(Kt),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),A=new Fi(d.textureWidth,d.textureHeight,{format:gi,type:ls,depthTexture:new Fa(d.textureWidth,d.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0});let Wt=t.properties.get(A);Wt.__ignoreDepthValues=d.ignoreDepthValues}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ae.setContext(r),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function ct(ot){for(let yt=0;yt<ot.removed.length;yt++){let Ot=ot.removed[yt],jt=M.indexOf(Ot);jt>=0&&(M[jt]=null,v[jt].disconnect(Ot))}for(let yt=0;yt<ot.added.length;yt++){let Ot=ot.added[yt],jt=M.indexOf(Ot);if(jt===-1){for(let Wt=0;Wt<v.length;Wt++)if(Wt>=M.length){M.push(Ot),jt=Wt;break}else if(M[Wt]===null){M[Wt]=Ot,jt=Wt;break}if(jt===-1)break}let Kt=v[jt];Kt&&Kt.connect(Ot)}}let tt=new V,mt=new V;function ut(ot,yt,Ot){tt.setFromMatrixPosition(yt.matrixWorld),mt.setFromMatrixPosition(Ot.matrixWorld);let jt=tt.distanceTo(mt),Kt=yt.projectionMatrix.elements,Wt=Ot.projectionMatrix.elements,he=Kt[14]/(Kt[10]-1),Qt=Kt[14]/(Kt[10]+1),G=(Kt[9]+1)/Kt[5],Rt=(Kt[9]-1)/Kt[5],lt=(Kt[8]-1)/Kt[0],Ct=(Wt[8]+1)/Wt[0],gt=he*lt,Ht=he*Ct,Bt=jt/(-lt+Ct),Yt=Bt*-lt;yt.matrixWorld.decompose(ot.position,ot.quaternion,ot.scale),ot.translateX(Yt),ot.translateZ(Bt),ot.matrixWorld.compose(ot.position,ot.quaternion,ot.scale),ot.matrixWorldInverse.copy(ot.matrixWorld).invert();let xe=he+Bt,U=Qt+Bt,E=gt-Yt,st=Ht+(jt-Yt),ft=G*Qt/U*xe,vt=Rt*Qt/U*xe;ot.projectionMatrix.makePerspective(E,st,ft,vt,xe,U),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert()}function ht(ot,yt){yt===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(yt.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(r===null)return;y.texture!==null&&(ot.near=y.depthNear,ot.far=y.depthFar),w.near=q.near=O.near=ot.near,w.far=q.far=O.far=ot.far,(R!==w.near||rt!==w.far)&&(r.updateRenderState({depthNear:w.near,depthFar:w.far}),R=w.near,rt=w.far,O.near=R,O.far=rt,q.near=R,q.far=rt,O.updateProjectionMatrix(),q.updateProjectionMatrix(),ot.updateProjectionMatrix());let yt=ot.parent,Ot=w.cameras;ht(w,yt);for(let jt=0;jt<Ot.length;jt++)ht(Ot[jt],yt);Ot.length===2?ut(w,O,q):w.projectionMatrix.copy(O.projectionMatrix),Tt(ot,w,yt)};function Tt(ot,yt,Ot){Ot===null?ot.matrix.copy(yt.matrixWorld):(ot.matrix.copy(Ot.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(yt.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(yt.projectionMatrix),ot.projectionMatrixInverse.copy(yt.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=Ec*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(ot){l=ot,d!==null&&(d.fixedFoveation=ot),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ot)},this.hasDepthSensing=function(){return y.texture!==null};let Et=null;function Ut(ot,yt){if(h=yt.getViewerPose(c||o),x=yt,h!==null){let Ot=h.views;p!==null&&(t.setRenderTargetFramebuffer(A,p.framebuffer),t.setRenderTarget(A));let jt=!1;Ot.length!==w.cameras.length&&(w.cameras.length=0,jt=!0);for(let Wt=0;Wt<Ot.length;Wt++){let he=Ot[Wt],Qt=null;if(p!==null)Qt=p.getViewport(he);else{let Rt=f.getViewSubImage(d,he);Qt=Rt.viewport,Wt===0&&(t.setRenderTargetTextures(A,Rt.colorTexture,d.ignoreDepthValues?void 0:Rt.depthStencilTexture),t.setRenderTarget(A))}let G=Z[Wt];G===void 0&&(G=new Pn,G.layers.enable(Wt),G.viewport=new Xe,Z[Wt]=G),G.matrix.fromArray(he.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(he.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),Wt===0&&(w.matrix.copy(G.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),jt===!0&&w.cameras.push(G)}let Kt=r.enabledFeatures;if(Kt&&Kt.includes("depth-sensing")){let Wt=f.getDepthInformation(Ot[0]);Wt&&Wt.isValid&&Wt.texture&&y.init(t,Wt,r.renderState)}}for(let Ot=0;Ot<v.length;Ot++){let jt=M[Ot],Kt=v[Ot];jt!==null&&Kt!==void 0&&Kt.update(jt,yt,c||o)}y.render(t,w),Et&&Et(ot,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),x=null}let ae=new cd;ae.setAnimationLoop(Ut),this.setAnimationLoop=function(ot){Et=ot},this.dispose=function(){}}},Ts=new Wn,v_=new Pe;function b_(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,ld(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,A,v,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(m,g):g.isMeshToonMaterial?(s(m,g),f(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,M)):g.isMeshMatcapMaterial?(s(m,g),x(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),y(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,A,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ln&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ln&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let A=t.get(g),v=A.envMap,M=A.envMapRotation;if(v&&(m.envMap.value=v,Ts.copy(M),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),m.envMapRotation.value.setFromMatrix4(v_.makeRotationFromEuler(Ts)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap){m.lightMap.value=g.lightMap;let N=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=g.lightMapIntensity*N,e(g.lightMap,m.lightMapTransform)}g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,A,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*A,m.scale.value=v*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),t.get(g).envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,A){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ln&&m.clearcoatNormalScale.value.negate())),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let A=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function S_(n,t,e,i){let r={},s={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(A,v){let M=v.program;i.uniformBlockBinding(A,M)}function c(A,v){let M=r[A.id];M===void 0&&(x(A),M=h(A),r[A.id]=M,A.addEventListener("dispose",m));let N=v.program;i.updateUBOMapping(A,N);let L=t.render.frame;s[A.id]!==L&&(d(A),s[A.id]=L)}function h(A){let v=f();A.__bindingPointIndex=v;let M=n.createBuffer(),N=A.__size,L=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,N,L),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,M),M}function f(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){let v=r[A.id],M=A.uniforms,N=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let L=0,O=M.length;L<O;L++){let q=Array.isArray(M[L])?M[L]:[M[L]];for(let Z=0,w=q.length;Z<w;Z++){let R=q[Z];if(p(R,L,Z,N)===!0){let rt=R.__offset,dt=Array.isArray(R.value)?R.value:[R.value],W=0;for(let ct=0;ct<dt.length;ct++){let tt=dt[ct],mt=y(tt);typeof tt=="number"||typeof tt=="boolean"?(R.__data[0]=tt,n.bufferSubData(n.UNIFORM_BUFFER,rt+W,R.__data)):tt.isMatrix3?(R.__data[0]=tt.elements[0],R.__data[1]=tt.elements[1],R.__data[2]=tt.elements[2],R.__data[3]=0,R.__data[4]=tt.elements[3],R.__data[5]=tt.elements[4],R.__data[6]=tt.elements[5],R.__data[7]=0,R.__data[8]=tt.elements[6],R.__data[9]=tt.elements[7],R.__data[10]=tt.elements[8],R.__data[11]=0):(tt.toArray(R.__data,W),W+=mt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,rt,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(A,v,M,N){let L=A.value,O=v+"_"+M;if(N[O]===void 0)return typeof L=="number"||typeof L=="boolean"?N[O]=L:N[O]=L.clone(),!0;{let q=N[O];if(typeof L=="number"||typeof L=="boolean"){if(q!==L)return N[O]=L,!0}else if(q.equals(L)===!1)return q.copy(L),!0}return!1}function x(A){let v=A.uniforms,M=0,N=16;for(let O=0,q=v.length;O<q;O++){let Z=Array.isArray(v[O])?v[O]:[v[O]];for(let w=0,R=Z.length;w<R;w++){let rt=Z[w],dt=Array.isArray(rt.value)?rt.value:[rt.value];for(let W=0,ct=dt.length;W<ct;W++){let tt=dt[W],mt=y(tt),ut=M%N;ut!==0&&N-ut<mt.boundary&&(M+=N-ut),rt.__data=new Float32Array(mt.storage/Float32Array.BYTES_PER_ELEMENT),rt.__offset=M,M+=mt.storage}}}let L=M%N;return L>0&&(M+=N-L),A.__size=M,A.__cache={},this}function y(A){let v={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(v.boundary=4,v.storage=4):A.isVector2?(v.boundary=8,v.storage=8):A.isVector3||A.isColor?(v.boundary=16,v.storage=12):A.isVector4?(v.boundary=16,v.storage=16):A.isMatrix3?(v.boundary=48,v.storage=48):A.isMatrix4?(v.boundary=64,v.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),v}function m(A){let v=A.target;v.removeEventListener("dispose",m);let M=o.indexOf(v.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function g(){for(let A in r)n.deleteBuffer(r[A]);o=[],r={},s={}}return{bind:l,update:c,dispose:g}}var ho=class{constructor(t={}){let{canvas:e=Am(),context:i=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let p=new Uint32Array(4),x=new Int32Array(4),y=null,m=null,g=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this._useLegacyLights=!1,this.toneMapping=Ti,this.toneMappingExposure=1;let v=this,M=!1,N=0,L=0,O=null,q=-1,Z=null,w=new Xe,R=new Xe,rt=null,dt=new be(0),W=0,ct=e.width,tt=e.height,mt=1,ut=null,ht=null,Tt=new Xe(0,0,ct,tt),Et=new Xe(0,0,ct,tt),Ut=!1,ae=new co,ot=!1,yt=!1,Ot=null,jt=new Pe,Kt=new xt,Wt=new V,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Qt(){return O===null?mt:1}let G=i;function Rt(P,J){for(let j=0;j<P.length;j++){let it=P[j],Q=e.getContext(it,J);if(Q!==null)return Q}return null}try{let P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r162"),e.addEventListener("webglcontextlost",we,!1),e.addEventListener("webglcontextrestored",Y,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),G===null){let J=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&J.shift(),G=Rt(J,P),G===null)throw Rt(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&G instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),G.getShaderPrecisionFormat===void 0&&(G.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let lt,Ct,gt,Ht,Bt,Yt,xe,U,E,st,ft,vt,_t,re,ie,St,Lt,kt,At,oe,Xt,Mt,bt,Gt;function le(){lt=new F1(G),Ct=new L1(G,lt,t),lt.init(Ct),Mt=new g_(G,lt,Ct),gt=new p_(G,lt,Ct),Ht=new G1(G),Bt=new n_,Yt=new m_(G,lt,gt,Bt,Ct,Mt,Ht),xe=new D1(v),U=new O1(v),E=new qm(G,Ct),bt=new P1(G,lt,E,Ct),st=new B1(G,E,Ht,bt),ft=new X1(G,st,E,Ht),At=new W1(G,Ct,Yt),St=new U1(Bt),vt=new e_(v,xe,U,lt,Ct,bt,St),_t=new b_(v,Bt),re=new s_,ie=new h_(lt,Ct),kt=new C1(v,xe,U,gt,ft,d,l),Lt=new d_(v,ft,Ct),Gt=new S_(G,Ht,Ct,gt),oe=new I1(G,lt,Ht,Ct),Xt=new k1(G,lt,Ht,Ct),Ht.programs=vt.programs,v.capabilities=Ct,v.extensions=lt,v.properties=Bt,v.renderLists=re,v.shadowMap=Lt,v.state=gt,v.info=Ht}le();let Nt=new Hc(v,G);this.xr=Nt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let P=lt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=lt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(P){P!==void 0&&(mt=P,this.setSize(ct,tt,!1))},this.getSize=function(P){return P.set(ct,tt)},this.setSize=function(P,J,j=!0){if(Nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ct=P,tt=J,e.width=Math.floor(P*mt),e.height=Math.floor(J*mt),j===!0&&(e.style.width=P+"px",e.style.height=J+"px"),this.setViewport(0,0,P,J)},this.getDrawingBufferSize=function(P){return P.set(ct*mt,tt*mt).floor()},this.setDrawingBufferSize=function(P,J,j){ct=P,tt=J,mt=j,e.width=Math.floor(P*j),e.height=Math.floor(J*j),this.setViewport(0,0,P,J)},this.getCurrentViewport=function(P){return P.copy(w)},this.getViewport=function(P){return P.copy(Tt)},this.setViewport=function(P,J,j,it){P.isVector4?Tt.set(P.x,P.y,P.z,P.w):Tt.set(P,J,j,it),gt.viewport(w.copy(Tt).multiplyScalar(mt).round())},this.getScissor=function(P){return P.copy(Et)},this.setScissor=function(P,J,j,it){P.isVector4?Et.set(P.x,P.y,P.z,P.w):Et.set(P,J,j,it),gt.scissor(R.copy(Et).multiplyScalar(mt).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(P){gt.setScissorTest(Ut=P)},this.setOpaqueSort=function(P){ut=P},this.setTransparentSort=function(P){ht=P},this.getClearColor=function(P){return P.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(P=!0,J=!0,j=!0){let it=0;if(P){let Q=!1;if(O!==null){let zt=O.texture.format;Q=zt===nd||zt===ed||zt===td}if(Q){let zt=O.texture.type,te=zt===ls||zt===os||zt===gh||zt===Is||zt===Kf||zt===jf,ne=kt.getClearColor(),se=kt.getClearAlpha(),pe=ne.r,ue=ne.g,ce=ne.b;te?(p[0]=pe,p[1]=ue,p[2]=ce,p[3]=se,G.clearBufferuiv(G.COLOR,0,p)):(x[0]=pe,x[1]=ue,x[2]=ce,x[3]=se,G.clearBufferiv(G.COLOR,0,x))}else it|=G.COLOR_BUFFER_BIT}J&&(it|=G.DEPTH_BUFFER_BIT),j&&(it|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",we,!1),e.removeEventListener("webglcontextrestored",Y,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),re.dispose(),ie.dispose(),Bt.dispose(),xe.dispose(),U.dispose(),ft.dispose(),bt.dispose(),Gt.dispose(),vt.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",an),Nt.removeEventListener("sessionend",Re),Ot&&(Ot.dispose(),Ot=null),Ge.stop()};function we(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Y(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let P=Ht.autoReset,J=Lt.enabled,j=Lt.autoUpdate,it=Lt.needsUpdate,Q=Lt.type;le(),Ht.autoReset=P,Lt.enabled=J,Lt.autoUpdate=j,Lt.needsUpdate=it,Lt.type=Q}function Dt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function nt(P){let J=P.target;J.removeEventListener("dispose",nt),Pt(J)}function Pt(P){Ft(P),Bt.remove(P)}function Ft(P){let J=Bt.get(P).programs;J!==void 0&&(J.forEach(function(j){vt.releaseProgram(j)}),P.isShaderMaterial&&vt.releaseShaderCache(P))}this.renderBufferDirect=function(P,J,j,it,Q,zt){J===null&&(J=he);let te=Q.isMesh&&Q.matrixWorld.determinant()<0,ne=Vn(P,J,j,it,Q);gt.setMaterial(it,te);let se=j.index,pe=1;if(it.wireframe===!0){if(se=st.getWireframeAttribute(j),se===void 0)return;pe=2}let ue=j.drawRange,ce=j.attributes.position,$e=ue.start*pe,tn=(ue.start+ue.count)*pe;zt!==null&&($e=Math.max($e,zt.start*pe),tn=Math.min(tn,(zt.start+zt.count)*pe)),se!==null?($e=Math.max($e,0),tn=Math.min(tn,se.count)):ce!=null&&($e=Math.max($e,0),tn=Math.min(tn,ce.count));let u=tn-$e;if(u<0||u===1/0)return;bt.setup(Q,it,ne,j,se);let _,b=oe;if(se!==null&&(_=E.get(se),b=Xt,b.setIndex(_)),Q.isMesh)it.wireframe===!0?(gt.setLineWidth(it.wireframeLinewidth*Qt()),b.setMode(G.LINES)):b.setMode(G.TRIANGLES);else if(Q.isLine){let T=it.linewidth;T===void 0&&(T=1),gt.setLineWidth(T*Qt()),Q.isLineSegments?b.setMode(G.LINES):Q.isLineLoop?b.setMode(G.LINE_LOOP):b.setMode(G.LINE_STRIP)}else Q.isPoints?b.setMode(G.POINTS):Q.isSprite&&b.setMode(G.TRIANGLES);if(Q.isBatchedMesh)b.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else if(Q.isInstancedMesh)b.renderInstances($e,u,Q.count);else if(j.isInstancedBufferGeometry){let T=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,S=Math.min(j.instanceCount,T);b.renderInstances($e,u,S)}else b.render($e,u)};function _e(P,J,j){P.transparent===!0&&P.side===Mn&&P.forceSinglePass===!1?(P.side=Ln,P.needsUpdate=!0,Js(P,J,j),P.side=hs,P.needsUpdate=!0,Js(P,J,j),P.side=Mn):Js(P,J,j)}this.compile=function(P,J,j=null){j===null&&(j=P),m=ie.get(j),m.init(),A.push(m),j.traverseVisible(function(Q){Q.isLight&&Q.layers.test(J.layers)&&(m.pushLight(Q),Q.castShadow&&m.pushShadow(Q))}),P!==j&&P.traverseVisible(function(Q){Q.isLight&&Q.layers.test(J.layers)&&(m.pushLight(Q),Q.castShadow&&m.pushShadow(Q))}),m.setupLights(v._useLegacyLights);let it=new Set;return P.traverse(function(Q){let zt=Q.material;if(zt)if(Array.isArray(zt))for(let te=0;te<zt.length;te++){let ne=zt[te];_e(ne,j,Q),it.add(ne)}else _e(zt,j,Q),it.add(zt)}),A.pop(),m=null,it},this.compileAsync=function(P,J,j=null){let it=this.compile(P,J,j);return new Promise(Q=>{function zt(){if(it.forEach(function(te){Bt.get(te).currentProgram.isReady()&&it.delete(te)}),it.size===0){Q(P);return}setTimeout(zt,10)}lt.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let Ie=null;function Oe(P){Ie&&Ie(P)}function an(){Ge.stop()}function Re(){Ge.start()}let Ge=new cd;Ge.setAnimationLoop(Oe),typeof self<"u"&&Ge.setContext(self),this.setAnimationLoop=function(P){Ie=P,Nt.setAnimationLoop(P),P===null?Ge.stop():Ge.start()},Nt.addEventListener("sessionstart",an),Nt.addEventListener("sessionend",Re),this.render=function(P,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera(J),J=Nt.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,J,O),m=ie.get(P,A.length),m.init(),A.push(m),jt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),ae.setFromProjectionMatrix(jt),yt=this.localClippingEnabled,ot=St.init(this.clippingPlanes,yt),y=re.get(P,g.length),y.init(),g.push(y),$t(P,J,0,v.sortObjects),y.finish(),v.sortObjects===!0&&y.sort(ut,ht),this.info.render.frame++,ot===!0&&St.beginShadows();let j=m.state.shadowsArray;if(Lt.render(j,P,J),ot===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1)&&kt.render(y,P),m.setupLights(v._useLegacyLights),J.isArrayCamera){let it=J.cameras;for(let Q=0,zt=it.length;Q<zt;Q++){let te=it[Q];fe(y,P,te,te.viewport)}}else fe(y,P,J);O!==null&&(Yt.updateMultisampleRenderTarget(O),Yt.updateRenderTargetMipmap(O)),P.isScene===!0&&P.onAfterRender(v,P,J),bt.resetDefaultState(),q=-1,Z=null,A.pop(),A.length>0?m=A[A.length-1]:m=null,g.pop(),g.length>0?y=g[g.length-1]:y=null};function $t(P,J,j,it){if(P.visible===!1)return;if(P.layers.test(J.layers)){if(P.isGroup)j=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(J);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ae.intersectsSprite(P)){it&&Wt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(jt);let te=ft.update(P),ne=P.material;ne.visible&&y.push(P,te,ne,j,Wt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ae.intersectsObject(P))){let te=ft.update(P),ne=P.material;if(it&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Wt.copy(P.boundingSphere.center)):(te.boundingSphere===null&&te.computeBoundingSphere(),Wt.copy(te.boundingSphere.center)),Wt.applyMatrix4(P.matrixWorld).applyMatrix4(jt)),Array.isArray(ne)){let se=te.groups;for(let pe=0,ue=se.length;pe<ue;pe++){let ce=se[pe],$e=ne[ce.materialIndex];$e&&$e.visible&&y.push(P,te,$e,j,Wt.z,ce)}}else ne.visible&&y.push(P,te,ne,j,Wt.z,null)}}let zt=P.children;for(let te=0,ne=zt.length;te<ne;te++)$t(zt[te],J,j,it)}function fe(P,J,j,it){let Q=P.opaque,zt=P.transmissive,te=P.transparent;m.setupLightsView(j),ot===!0&&St.setGlobalState(v.clippingPlanes,j),zt.length>0&&de(Q,zt,J,j),it&&gt.viewport(w.copy(it)),Q.length>0&&bi(Q,J,j),zt.length>0&&bi(zt,J,j),te.length>0&&bi(te,J,j),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function de(P,J,j,it){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;let zt=Ct.isWebGL2;Ot===null&&(Ot=new Fi(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")?ao:ls,minFilter:Cs,samples:zt?4:0})),v.getDrawingBufferSize(Kt),zt?Ot.setSize(Kt.x,Kt.y):Ot.setSize(Rc(Kt.x),Rc(Kt.y));let te=v.getRenderTarget();v.setRenderTarget(Ot),v.getClearColor(dt),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear();let ne=v.toneMapping;v.toneMapping=Ti,bi(P,j,it),Yt.updateMultisampleRenderTarget(Ot),Yt.updateRenderTargetMipmap(Ot);let se=!1;for(let pe=0,ue=J.length;pe<ue;pe++){let ce=J[pe],$e=ce.object,tn=ce.geometry,u=ce.material,_=ce.group;if(u.side===Mn&&$e.layers.test(it.layers)){let b=u.side;u.side=Ln,u.needsUpdate=!0,Ve($e,j,it,tn,u,_),u.side=b,u.needsUpdate=!0,se=!0}}se===!0&&(Yt.updateMultisampleRenderTarget(Ot),Yt.updateRenderTargetMipmap(Ot)),v.setRenderTarget(te),v.setClearColor(dt,W),v.toneMapping=ne}function bi(P,J,j){let it=J.isScene===!0?J.overrideMaterial:null;for(let Q=0,zt=P.length;Q<zt;Q++){let te=P[Q],ne=te.object,se=te.geometry,pe=it===null?te.material:it,ue=te.group;ne.layers.test(j.layers)&&Ve(ne,J,j,se,pe,ue)}}function Ve(P,J,j,it,Q,zt){P.onBeforeRender(v,J,j,it,Q,zt),P.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Q.onBeforeRender(v,J,j,it,P,zt),Q.transparent===!0&&Q.side===Mn&&Q.forceSinglePass===!1?(Q.side=Ln,Q.needsUpdate=!0,v.renderBufferDirect(j,J,it,Q,P,zt),Q.side=hs,Q.needsUpdate=!0,v.renderBufferDirect(j,J,it,Q,P,zt),Q.side=Mn):v.renderBufferDirect(j,J,it,Q,P,zt),P.onAfterRender(v,J,j,it,Q,zt)}function Js(P,J,j){J.isScene!==!0&&(J=he);let it=Bt.get(P),Q=m.state.lights,zt=m.state.shadowsArray,te=Q.state.version,ne=vt.getParameters(P,Q.state,zt,J,j),se=vt.getProgramCacheKey(ne),pe=it.programs;it.environment=P.isMeshStandardMaterial?J.environment:null,it.fog=J.fog,it.envMap=(P.isMeshStandardMaterial?U:xe).get(P.envMap||it.environment),it.envMapRotation=it.environment!==null&&P.envMap===null?J.environmentRotation:P.envMapRotation,pe===void 0&&(P.addEventListener("dispose",nt),pe=new Map,it.programs=pe);let ue=pe.get(se);if(ue!==void 0){if(it.currentProgram===ue&&it.lightsStateVersion===te)return ji(P,ne),ue}else ne.uniforms=vt.getUniforms(P),P.onBuild(j,ne,v),P.onBeforeCompile(ne,v),ue=vt.acquireProgram(ne,se),pe.set(se,ue),it.uniforms=ne.uniforms;let ce=it.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ce.clippingPlanes=St.uniform),ji(P,ne),it.needsLights=Ul(P),it.lightsStateVersion=te,it.needsLights&&(ce.ambientLightColor.value=Q.state.ambient,ce.lightProbe.value=Q.state.probe,ce.directionalLights.value=Q.state.directional,ce.directionalLightShadows.value=Q.state.directionalShadow,ce.spotLights.value=Q.state.spot,ce.spotLightShadows.value=Q.state.spotShadow,ce.rectAreaLights.value=Q.state.rectArea,ce.ltc_1.value=Q.state.rectAreaLTC1,ce.ltc_2.value=Q.state.rectAreaLTC2,ce.pointLights.value=Q.state.point,ce.pointLightShadows.value=Q.state.pointShadow,ce.hemisphereLights.value=Q.state.hemi,ce.directionalShadowMap.value=Q.state.directionalShadowMap,ce.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,ce.spotShadowMap.value=Q.state.spotShadowMap,ce.spotLightMatrix.value=Q.state.spotLightMatrix,ce.spotLightMap.value=Q.state.spotLightMap,ce.pointShadowMap.value=Q.state.pointShadowMap,ce.pointShadowMatrix.value=Q.state.pointShadowMatrix),it.currentProgram=ue,it.uniformsList=null,ue}function fi(P){if(P.uniformsList===null){let J=P.currentProgram.getUniforms();P.uniformsList=wr.seqWithValue(J.seq,P.uniforms)}return P.uniformsList}function ji(P,J){let j=Bt.get(P);j.outputColorSpace=J.outputColorSpace,j.batching=J.batching,j.instancing=J.instancing,j.instancingColor=J.instancingColor,j.instancingMorph=J.instancingMorph,j.skinning=J.skinning,j.morphTargets=J.morphTargets,j.morphNormals=J.morphNormals,j.morphColors=J.morphColors,j.morphTargetsCount=J.morphTargetsCount,j.numClippingPlanes=J.numClippingPlanes,j.numIntersection=J.numClipIntersection,j.vertexAlphas=J.vertexAlphas,j.vertexTangents=J.vertexTangents,j.toneMapping=J.toneMapping}function Vn(P,J,j,it,Q){J.isScene!==!0&&(J=he),Yt.resetTextureUnits();let zt=J.fog,te=it.isMeshStandardMaterial?J.environment:null,ne=O===null?v.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ds,se=(it.isMeshStandardMaterial?U:xe).get(it.envMap||te),pe=it.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ue=!!j.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),ce=!!j.morphAttributes.position,$e=!!j.morphAttributes.normal,tn=!!j.morphAttributes.color,u=Ti;it.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(u=v.toneMapping);let _=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,b=_!==void 0?_.length:0,T=Bt.get(it),S=m.state.lights;if(ot===!0&&(yt===!0||P!==Z)){let B=P===Z&&it.id===q;St.setState(it,P,B)}let C=!1;it.version===T.__version?(T.needsLights&&T.lightsStateVersion!==S.state.version||T.outputColorSpace!==ne||Q.isBatchedMesh&&T.batching===!1||!Q.isBatchedMesh&&T.batching===!0||Q.isInstancedMesh&&T.instancing===!1||!Q.isInstancedMesh&&T.instancing===!0||Q.isSkinnedMesh&&T.skinning===!1||!Q.isSkinnedMesh&&T.skinning===!0||Q.isInstancedMesh&&T.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&T.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&T.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&T.instancingMorph===!1&&Q.morphTexture!==null||T.envMap!==se||it.fog===!0&&T.fog!==zt||T.numClippingPlanes!==void 0&&(T.numClippingPlanes!==St.numPlanes||T.numIntersection!==St.numIntersection)||T.vertexAlphas!==pe||T.vertexTangents!==ue||T.morphTargets!==ce||T.morphNormals!==$e||T.morphColors!==tn||T.toneMapping!==u||Ct.isWebGL2===!0&&T.morphTargetsCount!==b)&&(C=!0):(C=!0,T.__version=it.version);let D=T.currentProgram;C===!0&&(D=Js(it,J,Q));let k=!1,X=!1,$=!1,z=D.getUniforms(),I=T.uniforms;if(gt.useProgram(D.program)&&(k=!0,X=!0,$=!0),it.id!==q&&(q=it.id,X=!0),k||Z!==P){z.setValue(G,"projectionMatrix",P.projectionMatrix),z.setValue(G,"viewMatrix",P.matrixWorldInverse);let B=z.map.cameraPosition;B!==void 0&&B.setValue(G,Wt.setFromMatrixPosition(P.matrixWorld)),Ct.logarithmicDepthBuffer&&z.setValue(G,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&z.setValue(G,"isOrthographic",P.isOrthographicCamera===!0),Z!==P&&(Z=P,X=!0,$=!0)}if(Q.isSkinnedMesh){z.setOptional(G,Q,"bindMatrix"),z.setOptional(G,Q,"bindMatrixInverse");let B=Q.skeleton;B&&(Ct.floatVertexTextures?(B.boneTexture===null&&B.computeBoneTexture(),z.setValue(G,"boneTexture",B.boneTexture,Yt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Q.isBatchedMesh&&(z.setOptional(G,Q,"batchingTexture"),z.setValue(G,"batchingTexture",Q._matricesTexture,Yt));let F=j.morphAttributes;if((F.position!==void 0||F.normal!==void 0||F.color!==void 0&&Ct.isWebGL2===!0)&&At.update(Q,j,D),(X||T.receiveShadow!==Q.receiveShadow)&&(T.receiveShadow=Q.receiveShadow,z.setValue(G,"receiveShadow",Q.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(I.envMap.value=se,I.flipEnvMap.value=se.isCubeTexture&&se.isRenderTargetTexture===!1?-1:1),X&&(z.setValue(G,"toneMappingExposure",v.toneMappingExposure),T.needsLights&&Ce(I,$),zt&&it.fog===!0&&_t.refreshFogUniforms(I,zt),_t.refreshMaterialUniforms(I,it,mt,tt,Ot),wr.upload(G,fi(T),I,Yt)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(wr.upload(G,fi(T),I,Yt),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&z.setValue(G,"center",Q.center),z.setValue(G,"modelViewMatrix",Q.modelViewMatrix),z.setValue(G,"normalMatrix",Q.normalMatrix),z.setValue(G,"modelMatrix",Q.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let B=it.uniformsGroups;for(let H=0,K=B.length;H<K;H++)if(Ct.isWebGL2){let wt=B[H];Gt.update(wt,D),Gt.bind(wt,D)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return D}function Ce(P,J){P.ambientLightColor.needsUpdate=J,P.lightProbe.needsUpdate=J,P.directionalLights.needsUpdate=J,P.directionalLightShadows.needsUpdate=J,P.pointLights.needsUpdate=J,P.pointLightShadows.needsUpdate=J,P.spotLights.needsUpdate=J,P.spotLightShadows.needsUpdate=J,P.rectAreaLights.needsUpdate=J,P.hemisphereLights.needsUpdate=J}function Ul(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(P,J,j){Bt.get(P.texture).__webglTexture=J,Bt.get(P.depthTexture).__webglTexture=j;let it=Bt.get(P);it.__hasExternalTextures=!0,it.__autoAllocateDepthBuffer=j===void 0,it.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,J){let j=Bt.get(P);j.__webglFramebuffer=J,j.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(P,J=0,j=0){O=P,N=J,L=j;let it=!0,Q=null,zt=!1,te=!1;if(P){let se=Bt.get(P);se.__useDefaultFramebuffer!==void 0?(gt.bindFramebuffer(G.FRAMEBUFFER,null),it=!1):se.__webglFramebuffer===void 0?Yt.setupRenderTarget(P):se.__hasExternalTextures&&Yt.rebindTextures(P,Bt.get(P.texture).__webglTexture,Bt.get(P.depthTexture).__webglTexture);let pe=P.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&(te=!0);let ue=Bt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ue[J])?Q=ue[J][j]:Q=ue[J],zt=!0):Ct.isWebGL2&&P.samples>0&&Yt.useMultisampledRTT(P)===!1?Q=Bt.get(P).__webglMultisampledFramebuffer:Array.isArray(ue)?Q=ue[j]:Q=ue,w.copy(P.viewport),R.copy(P.scissor),rt=P.scissorTest}else w.copy(Tt).multiplyScalar(mt).floor(),R.copy(Et).multiplyScalar(mt).floor(),rt=Ut;if(gt.bindFramebuffer(G.FRAMEBUFFER,Q)&&Ct.drawBuffers&&it&&gt.drawBuffers(P,Q),gt.viewport(w),gt.scissor(R),gt.setScissorTest(rt),zt){let se=Bt.get(P.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+J,se.__webglTexture,j)}else if(te){let se=Bt.get(P.texture),pe=J||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,se.__webglTexture,j||0,pe)}q=-1},this.readRenderTargetPixels=function(P,J,j,it,Q,zt,te){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ne=Bt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&te!==void 0&&(ne=ne[te]),ne){gt.bindFramebuffer(G.FRAMEBUFFER,ne);try{let se=P.texture,pe=se.format,ue=se.type;if(pe!==gi&&Mt.convert(pe)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ce=ue===ao&&(lt.has("EXT_color_buffer_half_float")||Ct.isWebGL2&&lt.has("EXT_color_buffer_float"));if(ue!==ls&&Mt.convert(ue)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ue===wi&&(Ct.isWebGL2||lt.has("OES_texture_float")||lt.has("WEBGL_color_buffer_float")))&&!ce){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=P.width-it&&j>=0&&j<=P.height-Q&&G.readPixels(J,j,it,Q,Mt.convert(pe),Mt.convert(ue),zt)}finally{let se=O!==null?Bt.get(O).__webglFramebuffer:null;gt.bindFramebuffer(G.FRAMEBUFFER,se)}}},this.copyFramebufferToTexture=function(P,J,j=0){let it=Math.pow(2,-j),Q=Math.floor(J.image.width*it),zt=Math.floor(J.image.height*it);Yt.setTexture2D(J,0),G.copyTexSubImage2D(G.TEXTURE_2D,j,0,0,P.x,P.y,Q,zt),gt.unbindTexture()},this.copyTextureToTexture=function(P,J,j,it=0){let Q=J.image.width,zt=J.image.height,te=Mt.convert(j.format),ne=Mt.convert(j.type);Yt.setTexture2D(j,0),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,j.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,j.unpackAlignment),J.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,it,P.x,P.y,Q,zt,te,ne,J.image.data):J.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,it,P.x,P.y,J.mipmaps[0].width,J.mipmaps[0].height,te,J.mipmaps[0].data):G.texSubImage2D(G.TEXTURE_2D,it,P.x,P.y,te,ne,J.image),it===0&&j.generateMipmaps&&G.generateMipmap(G.TEXTURE_2D),gt.unbindTexture()},this.copyTextureToTexture3D=function(P,J,j,it,Q=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let zt=Math.round(P.max.x-P.min.x),te=Math.round(P.max.y-P.min.y),ne=P.max.z-P.min.z+1,se=Mt.convert(it.format),pe=Mt.convert(it.type),ue;if(it.isData3DTexture)Yt.setTexture3D(it,0),ue=G.TEXTURE_3D;else if(it.isDataArrayTexture||it.isCompressedArrayTexture)Yt.setTexture2DArray(it,0),ue=G.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,it.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,it.unpackAlignment);let ce=G.getParameter(G.UNPACK_ROW_LENGTH),$e=G.getParameter(G.UNPACK_IMAGE_HEIGHT),tn=G.getParameter(G.UNPACK_SKIP_PIXELS),u=G.getParameter(G.UNPACK_SKIP_ROWS),_=G.getParameter(G.UNPACK_SKIP_IMAGES),b=j.isCompressedTexture?j.mipmaps[Q]:j.image;G.pixelStorei(G.UNPACK_ROW_LENGTH,b.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,b.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,P.min.x),G.pixelStorei(G.UNPACK_SKIP_ROWS,P.min.y),G.pixelStorei(G.UNPACK_SKIP_IMAGES,P.min.z),j.isDataTexture||j.isData3DTexture?G.texSubImage3D(ue,Q,J.x,J.y,J.z,zt,te,ne,se,pe,b.data):it.isCompressedArrayTexture?G.compressedTexSubImage3D(ue,Q,J.x,J.y,J.z,zt,te,ne,se,b.data):G.texSubImage3D(ue,Q,J.x,J.y,J.z,zt,te,ne,se,pe,b),G.pixelStorei(G.UNPACK_ROW_LENGTH,ce),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,$e),G.pixelStorei(G.UNPACK_SKIP_PIXELS,tn),G.pixelStorei(G.UNPACK_SKIP_ROWS,u),G.pixelStorei(G.UNPACK_SKIP_IMAGES,_),Q===0&&it.generateMipmaps&&G.generateMipmap(ue),gt.unbindTexture()},this.initTexture=function(P){P.isCubeTexture?Yt.setTextureCube(P,0):P.isData3DTexture?Yt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Yt.setTexture2DArray(P,0):Yt.setTexture2D(P,0),gt.unbindTexture()},this.resetState=function(){N=0,L=0,O=null,gt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===_h?"display-p3":"srgb",e.unpackColorSpace=ze.workingColorSpace===el?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Wc=class extends ho{};Wc.prototype.isWebGL1Renderer=!0;var Ba=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new be(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ka=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ga=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Tc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return od("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fn=new V,uo=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix4(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fn.fromBufferAttribute(this,e),Fn.applyNormalMatrix(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fn.fromBufferAttribute(this,e),Fn.transformDirection(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Mi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=De(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Mi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Mi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Mi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Mi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),i=De(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),i=De(i,this.array),r=De(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),i=De(i,this.array),r=De(r,this.array),s=De(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new Un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Rr=class extends ki{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},dr,Kr=new V,pr=new V,mr=new V,gr=new xt,jr=new xt,md=new Pe,fa=new V,Qr=new V,da=new V,Nf=new xt,pc=new xt,Of=new xt,fo=class extends Dn{constructor(t=new Rr){if(super(),this.isSprite=!0,this.type="Sprite",dr===void 0){dr=new Ye;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ga(e,5);dr.setIndex([0,1,2,0,2,3]),dr.setAttribute("position",new uo(i,3,0,!1)),dr.setAttribute("uv",new uo(i,2,3,!1))}this.geometry=dr,this.material=t,this.center=new xt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),pr.setFromMatrixScale(this.matrixWorld),md.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),mr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&pr.multiplyScalar(-mr.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;pa(fa.set(-.5,-.5,0),mr,o,pr,r,s),pa(Qr.set(.5,-.5,0),mr,o,pr,r,s),pa(da.set(.5,.5,0),mr,o,pr,r,s),Nf.set(0,0),pc.set(1,0),Of.set(1,1);let a=t.ray.intersectTriangle(fa,Qr,da,!1,Kr);if(a===null&&(pa(Qr.set(-.5,.5,0),mr,o,pr,r,s),pc.set(0,1),a=t.ray.intersectTriangle(fa,da,Qr,!1,Kr),a===null))return;let l=t.ray.origin.distanceTo(Kr);l<t.near||l>t.far||e.push({distance:l,point:Kr.clone(),uv:Ps.getInterpolation(Kr,fa,Qr,da,Nf,pc,Of,new xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function pa(n,t,e,i,r,s){gr.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(jr.x=s*gr.x-r*gr.y,jr.y=r*gr.x+s*gr.y):jr.copy(gr),n.copy(t),n.x+=jr.x,n.y+=jr.y,n.applyMatrix4(md)}var Xc=class extends Hn{constructor(t=null,e=1,i=1,r,s,o,a,l,c=Sn,h=Sn,f,d){super(null,o,a,l,c,h,r,s,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var po=class extends Un{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xr=new Pe,Ff=new Pe,ma=[],Bf=new Bi,w_=new Pe,to=new Ne,eo=new Us,Va=class extends Ne{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new po(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,w_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,xr),Bf.copy(t.boundingBox).applyMatrix4(xr),this.boundingBox.union(Bf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Us),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,xr),eo.copy(t.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(eo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(to.geometry=this.geometry,to.material=this.material,to.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eo.copy(this.boundingSphere),eo.applyMatrix4(i),t.ray.intersectsSphere(eo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,xr),Ff.multiplyMatrices(i,xr),to.matrixWorld=Ff,to.raycast(t,ma);for(let o=0,a=ma.length;o<a;o++){let l=ma[o];l.instanceId=s,l.object=this,e.push(l)}ma.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new po(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xc(new Float32Array(r*this.count),r,this.count,Qf,wi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var jn=class extends Hn{constructor(t,e,i,r,s,o,a,l,c){super(t,e,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),r=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let h=i[r],d=i[r+1]-h,p=(o-h)/d;return(r+p)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new xt:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new V,r=[],s=[],o=[],a=new V,l=new Pe;for(let p=0;p<=t;p++){let x=p/t;r[p]=this.getTangentAt(x,new V)}s[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(wn(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,x))}o[p].crossVectors(r[p],s[p])}if(e===!0){let p=Math.acos(wn(s[0].dot(s[t]),-1,1));p/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(p=-p);for(let x=1;x<=t;x++)s[x].applyMatrix4(l.makeRotationAxis(r[x],p*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},mo=class extends ri{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new xt){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*f+this.aX,c=d*f+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Yc=class extends mo{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function vh(){let n=0,t=0,e=0,i=0;function r(s,o,a,l){n=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,f){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,p*=h,r(o,a,d,p)},calc:function(s){let o=s*s,a=o*s;return n+t*s+e*o+i*a}}}var ga=new V,mc=new vh,gc=new vh,xc=new vh,qc=class extends ri{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new V){let i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(ga.subVectors(r[0],r[1]).add(r[0]),c=ga);let f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(ga.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=ga),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);y<1e-4&&(y=1),x<1e-4&&(x=y),m<1e-4&&(m=y),mc.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,x,y,m),gc.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,x,y,m),xc.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,x,y,m)}else this.curveType==="catmullrom"&&(mc.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),gc.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),xc.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return i.set(mc.calc(l),gc.calc(l),xc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new V().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kf(n,t,e,i,r){let s=(i-t)*.5,o=(r-e)*.5,a=n*n,l=n*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*n+e}function M_(n,t){let e=1-n;return e*e*t}function T_(n,t){return 2*(1-n)*n*t}function A_(n,t){return n*n*t}function so(n,t,e,i){return M_(n,t)+T_(n,e)+A_(n,i)}function E_(n,t){let e=1-n;return e*e*e*t}function R_(n,t){let e=1-n;return 3*e*e*n*t}function C_(n,t){return 3*(1-n)*n*n*t}function P_(n,t){return n*n*n*t}function ro(n,t,e,i,r){return E_(n,t)+R_(n,e)+C_(n,i)+P_(n,r)}var Ha=class extends ri{constructor(t=new xt,e=new xt,i=new xt,r=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new xt){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ro(t,r.x,s.x,o.x,a.x),ro(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zc=class extends ri{constructor(t=new V,e=new V,i=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new V){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ro(t,r.x,s.x,o.x,a.x),ro(t,r.y,s.y,o.y,a.y),ro(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wa=class extends ri{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jc=class extends ri{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends ri{constructor(t=new xt,e=new xt,i=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new xt){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(so(t,r.x,s.x,o.x),so(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$c=class extends ri{constructor(t=new V,e=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new V){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(so(t,r.x,s.x,o.x),so(t,r.y,s.y,o.y),so(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(kf(a,l.x,c.x,h.x,f.x),kf(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new xt().fromArray(r))}return this}},Kc=Object.freeze({__proto__:null,ArcCurve:Yc,CatmullRomCurve3:qc,CubicBezierCurve:Ha,CubicBezierCurve3:Zc,EllipseCurve:mo,LineCurve:Wa,LineCurve3:Jc,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:$c,SplineCurve:Ya}),jc=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new Kc[r.type]().fromJSON(r))}return this}},Ds=class extends jc{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Wa(this.currentPoint.clone(),new xt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let s=new Xa(this.currentPoint.clone(),new xt(t,e),new xt(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){let a=new Ha(this.currentPoint.clone(),new xt(t,e),new xt(i,r),new xt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ya(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,r,s,o,a,l),this}absellipse(t,e,i,r,s,o,a,l){let c=new mo(t,e,i,r,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Cr=class n extends Ye{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=wn(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/e,f=new V,d=new xt,p=new V,x=new V,y=new V,m=0,g=0;for(let A=0;A<=t.length-1;A++)switch(A){case 0:m=t[A+1].x-t[A].x,g=t[A+1].y-t[A].y,p.x=g*1,p.y=-m,p.z=g*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:m=t[A+1].x-t[A].x,g=t[A+1].y-t[A].y,p.x=g*1,p.y=-m,p.z=g*0,x.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(x)}for(let A=0;A<=e;A++){let v=i+A*h*r,M=Math.sin(v),N=Math.cos(v);for(let L=0;L<=t.length-1;L++){f.x=t[L].x*M,f.y=t[L].y,f.z=t[L].x*N,o.push(f.x,f.y,f.z),d.x=A/e,d.y=L/(t.length-1),a.push(d.x,d.y);let O=l[3*L+0]*M,q=l[3*L+1],Z=l[3*L+0]*N;c.push(O,q,Z)}}for(let A=0;A<e;A++)for(let v=0;v<t.length-1;v++){let M=v+A*t.length,N=M,L=M+t.length,O=M+t.length+1,q=M+1;s.push(N,L,q),s.push(O,q,L)}this.setIndex(s),this.setAttribute("position",new ge(o,3)),this.setAttribute("uv",new ge(a,2)),this.setAttribute("normal",new ge(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},qa=class n extends Cr{constructor(t=1,e=1,i=4,r=8){let s=new Ds;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:r}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},Pr=class n extends Ye{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new V,h=new xt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let p=i+f/e*r;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(a,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ke=class n extends Ye{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],d=[],p=[],x=0,y=[],m=i/2,g=0;A(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ge(f,3)),this.setAttribute("normal",new ge(d,3)),this.setAttribute("uv",new ge(p,2));function A(){let M=new V,N=new V,L=0,O=(e-t)/i;for(let q=0;q<=s;q++){let Z=[],w=q/s,R=w*(e-t)+t;for(let rt=0;rt<=r;rt++){let dt=rt/r,W=dt*l+a,ct=Math.sin(W),tt=Math.cos(W);N.x=R*ct,N.y=-w*i+m,N.z=R*tt,f.push(N.x,N.y,N.z),M.set(ct,O,tt).normalize(),d.push(M.x,M.y,M.z),p.push(dt,1-w),Z.push(x++)}y.push(Z)}for(let q=0;q<r;q++)for(let Z=0;Z<s;Z++){let w=y[Z][q],R=y[Z+1][q],rt=y[Z+1][q+1],dt=y[Z][q+1];h.push(w,R,dt),h.push(R,rt,dt),L+=6}c.addGroup(g,L,0),g+=L}function v(M){let N=x,L=new xt,O=new V,q=0,Z=M===!0?t:e,w=M===!0?1:-1;for(let rt=1;rt<=r;rt++)f.push(0,m*w,0),d.push(0,w,0),p.push(.5,.5),x++;let R=x;for(let rt=0;rt<=r;rt++){let W=rt/r*l+a,ct=Math.cos(W),tt=Math.sin(W);O.x=Z*tt,O.y=m*w,O.z=Z*ct,f.push(O.x,O.y,O.z),d.push(0,w,0),L.x=ct*.5+.5,L.y=tt*.5*w+.5,p.push(L.x,L.y),x++}for(let rt=0;rt<r;rt++){let dt=N+rt,W=R+rt;M===!0?h.push(W,W+1,dt):h.push(W+1,W,dt),q+=3}c.addGroup(g,q,M===!0?1:2),g+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Gi=class n extends ke{constructor(t=1,e=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qc=class n extends Ye{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new ge(s,3)),this.setAttribute("normal",new ge(s.slice(),3)),this.setAttribute("uv",new ge(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(A){let v=new V,M=new V,N=new V;for(let L=0;L<e.length;L+=3)p(e[L+0],v),p(e[L+1],M),p(e[L+2],N),l(v,M,N,A)}function l(A,v,M,N){let L=N+1,O=[];for(let q=0;q<=L;q++){O[q]=[];let Z=A.clone().lerp(M,q/L),w=v.clone().lerp(M,q/L),R=L-q;for(let rt=0;rt<=R;rt++)rt===0&&q===L?O[q][rt]=Z:O[q][rt]=Z.clone().lerp(w,rt/R)}for(let q=0;q<L;q++)for(let Z=0;Z<2*(L-q)-1;Z++){let w=Math.floor(Z/2);Z%2===0?(d(O[q][w+1]),d(O[q+1][w]),d(O[q][w])):(d(O[q][w+1]),d(O[q+1][w+1]),d(O[q+1][w]))}}function c(A){let v=new V;for(let M=0;M<s.length;M+=3)v.x=s[M+0],v.y=s[M+1],v.z=s[M+2],v.normalize().multiplyScalar(A),s[M+0]=v.x,s[M+1]=v.y,s[M+2]=v.z}function h(){let A=new V;for(let v=0;v<s.length;v+=3){A.x=s[v+0],A.y=s[v+1],A.z=s[v+2];let M=m(A)/2/Math.PI+.5,N=g(A)/Math.PI+.5;o.push(M,1-N)}x(),f()}function f(){for(let A=0;A<o.length;A+=6){let v=o[A+0],M=o[A+2],N=o[A+4],L=Math.max(v,M,N),O=Math.min(v,M,N);L>.9&&O<.1&&(v<.2&&(o[A+0]+=1),M<.2&&(o[A+2]+=1),N<.2&&(o[A+4]+=1))}}function d(A){s.push(A.x,A.y,A.z)}function p(A,v){let M=A*3;v.x=t[M+0],v.y=t[M+1],v.z=t[M+2]}function x(){let A=new V,v=new V,M=new V,N=new V,L=new xt,O=new xt,q=new xt;for(let Z=0,w=0;Z<s.length;Z+=9,w+=6){A.set(s[Z+0],s[Z+1],s[Z+2]),v.set(s[Z+3],s[Z+4],s[Z+5]),M.set(s[Z+6],s[Z+7],s[Z+8]),L.set(o[w+0],o[w+1]),O.set(o[w+2],o[w+3]),q.set(o[w+4],o[w+5]),N.copy(A).add(v).add(M).divideScalar(3);let R=m(N);y(L,w+0,A,R),y(O,w+2,v,R),y(q,w+4,M,R)}}function y(A,v,M,N){N<0&&A.x===1&&(o[v]=A.x-1),M.x===0&&M.z===0&&(o[v]=N/2/Math.PI+.5)}function m(A){return Math.atan2(A.z,-A.x)}function g(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var fs=class extends Ds{constructor(t){super(t),this.uuid=Oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new Ds().fromJSON(r))}return this}},I_={triangulate:function(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,s=gd(n,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,f,d,p;if(i&&(s=N_(n,t,s,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let x=e;x<r;x+=e)f=n[x],d=n[x+1],f<a&&(a=f),d<l&&(l=d),f>c&&(c=f),d>h&&(h=d);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return go(s,o,e,a,l,p,0),o}};function gd(n,t,e,i,r){let s,o;if(r===q_(n,t,e,i)>0)for(s=t;s<e;s+=i)o=Gf(s,n[s],n[s+1],o);else for(s=e-i;s>=t;s-=i)o=Gf(s,n[s],n[s+1],o);return o&&il(o,o.next)&&(_o(o),o=o.next),o}function zs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(il(e,e.next)||Ke(e.prev,e,e.next)===0)){if(_o(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function go(n,t,e,i,r,s,o){if(!n)return;!o&&s&&G_(n,i,r,s);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,s?U_(n,i,r,s):L_(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),_o(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=D_(zs(n),t,e),go(n,t,e,i,r,s,2)):o===2&&z_(n,t,e,i,r,s):go(zs(n),t,e,i,r,s,1);break}}}function L_(n){let t=n.prev,e=n,i=n.next;if(Ke(t,e,i)>=0)return!1;let r=t.x,s=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=r<s?r<o?r:o:s<o?s:o,f=a<l?a<c?a:c:l<c?l:c,d=r>s?r>o?r:o:s>o?s:o,p=a>l?a>c?a:c:l>c?l:c,x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=d&&x.y>=f&&x.y<=p&&vr(r,a,s,l,o,c,x.x,x.y)&&Ke(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function U_(n,t,e,i){let r=n.prev,s=n,o=n.next;if(Ke(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,h=r.y,f=s.y,d=o.y,p=a<l?a<c?a:c:l<c?l:c,x=h<f?h<d?h:d:f<d?f:d,y=a>l?a>c?a:c:l>c?l:c,m=h>f?h>d?h:d:f>d?f:d,g=th(p,x,t,e,i),A=th(y,m,t,e,i),v=n.prevZ,M=n.nextZ;for(;v&&v.z>=g&&M&&M.z<=A;){if(v.x>=p&&v.x<=y&&v.y>=x&&v.y<=m&&v!==r&&v!==o&&vr(a,h,l,f,c,d,v.x,v.y)&&Ke(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=p&&M.x<=y&&M.y>=x&&M.y<=m&&M!==r&&M!==o&&vr(a,h,l,f,c,d,M.x,M.y)&&Ke(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=g;){if(v.x>=p&&v.x<=y&&v.y>=x&&v.y<=m&&v!==r&&v!==o&&vr(a,h,l,f,c,d,v.x,v.y)&&Ke(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=A;){if(M.x>=p&&M.x<=y&&M.y>=x&&M.y<=m&&M!==r&&M!==o&&vr(a,h,l,f,c,d,M.x,M.y)&&Ke(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function D_(n,t,e){let i=n;do{let r=i.prev,s=i.next.next;!il(r,s)&&xd(r,i,i.next,s)&&xo(r,s)&&xo(s,r)&&(t.push(r.i/e|0),t.push(i.i/e|0),t.push(s.i/e|0),_o(i),_o(i.next),i=n=s),i=i.next}while(i!==n);return zs(i)}function z_(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&W_(o,a)){let l=_d(o,a);o=zs(o,o.next),l=zs(l,l.next),go(o,t,e,i,r,s,0),go(l,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function N_(n,t,e,i){let r=[],s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*i,l=s<o-1?t[s+1]*i:n.length,c=gd(n,a,l,i,!1),c===c.next&&(c.steiner=!0),r.push(H_(c));for(r.sort(O_),s=0;s<r.length;s++)e=F_(r[s],e);return e}function O_(n,t){return n.x-t.x}function F_(n,t){let e=B_(n,t);if(!e)return t;let i=_d(e,n);return zs(i,i.next),zs(e,e.next)}function B_(n,t){let e=t,i=-1/0,r,s=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=s&&d>i&&(i=d,r=e.x<e.next.x?e:e.next,d===s))return r}e=e.next}while(e!==t);if(!r)return null;let a=r,l=r.x,c=r.y,h=1/0,f;e=r;do s>=e.x&&e.x>=l&&s!==e.x&&vr(o<c?s:i,o,l,c,o<c?i:s,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(s-e.x),xo(e,n)&&(f<h||f===h&&(e.x>r.x||e.x===r.x&&k_(r,e)))&&(r=e,h=f)),e=e.next;while(e!==a);return r}function k_(n,t){return Ke(n.prev,n,t.prev)<0&&Ke(t.next,n,n.next)<0}function G_(n,t,e,i){let r=n;do r.z===0&&(r.z=th(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,V_(r)}function V_(n){let t,e,i,r,s,o,a,l,c=1;do{for(e=n,n=null,s=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(r=e,e=e.nextZ,a--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;e=i}s.nextZ=null,c*=2}while(o>1);return n}function th(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function H_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function vr(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function W_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!X_(n,t)&&(xo(n,t)&&xo(t,n)&&Y_(n,t)&&(Ke(n.prev,n,t.prev)||Ke(n,t.prev,t))||il(n,t)&&Ke(n.prev,n,n.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function il(n,t){return n.x===t.x&&n.y===t.y}function xd(n,t,e,i){let r=_a(Ke(n,t,e)),s=_a(Ke(n,t,i)),o=_a(Ke(e,i,n)),a=_a(Ke(e,i,t));return!!(r!==s&&o!==a||r===0&&xa(n,e,t)||s===0&&xa(n,i,t)||o===0&&xa(e,n,i)||a===0&&xa(e,t,i))}function xa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function _a(n){return n>0?1:n<0?-1:0}function X_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&xd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function xo(n,t){return Ke(n.prev,n,n.next)<0?Ke(n,t,n.next)>=0&&Ke(n,n.prev,t)>=0:Ke(n,t,n.prev)<0||Ke(n,n.next,t)<0}function Y_(n,t){let e=n,i=!1,r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function _d(n,t){let e=new eh(n.i,n.x,n.y),i=new eh(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Gf(n,t,e,i){let r=new eh(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function _o(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function eh(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function q_(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var cs=class n{static area(t){let e=t.length,i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],s=[];Vf(t),Hf(i,t);let o=t.length;e.forEach(Vf);for(let l=0;l<e.length;l++)r.push(o),o+=e[l].length,Hf(i,e[l]);let a=I_.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Vf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Hf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var yo=class n extends Ye{constructor(t=new fs([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ge(r,3)),this.setAttribute("uv",new ge(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:Z_,v,M=!1,N,L,O,q;g&&(v=g.getSpacedPoints(h),M=!0,d=!1,N=g.computeFrenetFrames(h,!1),L=new V,O=new V,q=new V),d||(m=0,p=0,x=0,y=0);let Z=a.extractPoints(c),w=Z.shape,R=Z.holes;if(!cs.isClockWise(w)){w=w.reverse();for(let G=0,Rt=R.length;G<Rt;G++){let lt=R[G];cs.isClockWise(lt)&&(R[G]=lt.reverse())}}let dt=cs.triangulateShape(w,R),W=w;for(let G=0,Rt=R.length;G<Rt;G++){let lt=R[G];w=w.concat(lt)}function ct(G,Rt,lt){return Rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(Rt,lt)}let tt=w.length,mt=dt.length;function ut(G,Rt,lt){let Ct,gt,Ht,Bt=G.x-Rt.x,Yt=G.y-Rt.y,xe=lt.x-G.x,U=lt.y-G.y,E=Bt*Bt+Yt*Yt,st=Bt*U-Yt*xe;if(Math.abs(st)>Number.EPSILON){let ft=Math.sqrt(E),vt=Math.sqrt(xe*xe+U*U),_t=Rt.x-Yt/ft,re=Rt.y+Bt/ft,ie=lt.x-U/vt,St=lt.y+xe/vt,Lt=((ie-_t)*U-(St-re)*xe)/(Bt*U-Yt*xe);Ct=_t+Bt*Lt-G.x,gt=re+Yt*Lt-G.y;let kt=Ct*Ct+gt*gt;if(kt<=2)return new xt(Ct,gt);Ht=Math.sqrt(kt/2)}else{let ft=!1;Bt>Number.EPSILON?xe>Number.EPSILON&&(ft=!0):Bt<-Number.EPSILON?xe<-Number.EPSILON&&(ft=!0):Math.sign(Yt)===Math.sign(U)&&(ft=!0),ft?(Ct=-Yt,gt=Bt,Ht=Math.sqrt(E)):(Ct=Bt,gt=Yt,Ht=Math.sqrt(E/2))}return new xt(Ct/Ht,gt/Ht)}let ht=[];for(let G=0,Rt=W.length,lt=Rt-1,Ct=G+1;G<Rt;G++,lt++,Ct++)lt===Rt&&(lt=0),Ct===Rt&&(Ct=0),ht[G]=ut(W[G],W[lt],W[Ct]);let Tt=[],Et,Ut=ht.concat();for(let G=0,Rt=R.length;G<Rt;G++){let lt=R[G];Et=[];for(let Ct=0,gt=lt.length,Ht=gt-1,Bt=Ct+1;Ct<gt;Ct++,Ht++,Bt++)Ht===gt&&(Ht=0),Bt===gt&&(Bt=0),Et[Ct]=ut(lt[Ct],lt[Ht],lt[Bt]);Tt.push(Et),Ut=Ut.concat(Et)}for(let G=0;G<m;G++){let Rt=G/m,lt=p*Math.cos(Rt*Math.PI/2),Ct=x*Math.sin(Rt*Math.PI/2)+y;for(let gt=0,Ht=W.length;gt<Ht;gt++){let Bt=ct(W[gt],ht[gt],Ct);jt(Bt.x,Bt.y,-lt)}for(let gt=0,Ht=R.length;gt<Ht;gt++){let Bt=R[gt];Et=Tt[gt];for(let Yt=0,xe=Bt.length;Yt<xe;Yt++){let U=ct(Bt[Yt],Et[Yt],Ct);jt(U.x,U.y,-lt)}}}let ae=x+y;for(let G=0;G<tt;G++){let Rt=d?ct(w[G],Ut[G],ae):w[G];M?(O.copy(N.normals[0]).multiplyScalar(Rt.x),L.copy(N.binormals[0]).multiplyScalar(Rt.y),q.copy(v[0]).add(O).add(L),jt(q.x,q.y,q.z)):jt(Rt.x,Rt.y,0)}for(let G=1;G<=h;G++)for(let Rt=0;Rt<tt;Rt++){let lt=d?ct(w[Rt],Ut[Rt],ae):w[Rt];M?(O.copy(N.normals[G]).multiplyScalar(lt.x),L.copy(N.binormals[G]).multiplyScalar(lt.y),q.copy(v[G]).add(O).add(L),jt(q.x,q.y,q.z)):jt(lt.x,lt.y,f/h*G)}for(let G=m-1;G>=0;G--){let Rt=G/m,lt=p*Math.cos(Rt*Math.PI/2),Ct=x*Math.sin(Rt*Math.PI/2)+y;for(let gt=0,Ht=W.length;gt<Ht;gt++){let Bt=ct(W[gt],ht[gt],Ct);jt(Bt.x,Bt.y,f+lt)}for(let gt=0,Ht=R.length;gt<Ht;gt++){let Bt=R[gt];Et=Tt[gt];for(let Yt=0,xe=Bt.length;Yt<xe;Yt++){let U=ct(Bt[Yt],Et[Yt],Ct);M?jt(U.x,U.y+v[h-1].y,v[h-1].x+lt):jt(U.x,U.y,f+lt)}}}ot(),yt();function ot(){let G=r.length/3;if(d){let Rt=0,lt=tt*Rt;for(let Ct=0;Ct<mt;Ct++){let gt=dt[Ct];Kt(gt[2]+lt,gt[1]+lt,gt[0]+lt)}Rt=h+m*2,lt=tt*Rt;for(let Ct=0;Ct<mt;Ct++){let gt=dt[Ct];Kt(gt[0]+lt,gt[1]+lt,gt[2]+lt)}}else{for(let Rt=0;Rt<mt;Rt++){let lt=dt[Rt];Kt(lt[2],lt[1],lt[0])}for(let Rt=0;Rt<mt;Rt++){let lt=dt[Rt];Kt(lt[0]+tt*h,lt[1]+tt*h,lt[2]+tt*h)}}i.addGroup(G,r.length/3-G,0)}function yt(){let G=r.length/3,Rt=0;Ot(W,Rt),Rt+=W.length;for(let lt=0,Ct=R.length;lt<Ct;lt++){let gt=R[lt];Ot(gt,Rt),Rt+=gt.length}i.addGroup(G,r.length/3-G,1)}function Ot(G,Rt){let lt=G.length;for(;--lt>=0;){let Ct=lt,gt=lt-1;gt<0&&(gt=G.length-1);for(let Ht=0,Bt=h+m*2;Ht<Bt;Ht++){let Yt=tt*Ht,xe=tt*(Ht+1),U=Rt+Ct+Yt,E=Rt+gt+Yt,st=Rt+gt+xe,ft=Rt+Ct+xe;Wt(U,E,st,ft)}}}function jt(G,Rt,lt){l.push(G),l.push(Rt),l.push(lt)}function Kt(G,Rt,lt){he(G),he(Rt),he(lt);let Ct=r.length/3,gt=A.generateTopUV(i,r,Ct-3,Ct-2,Ct-1);Qt(gt[0]),Qt(gt[1]),Qt(gt[2])}function Wt(G,Rt,lt,Ct){he(G),he(Rt),he(Ct),he(Rt),he(lt),he(Ct);let gt=r.length/3,Ht=A.generateSideWallUV(i,r,gt-6,gt-3,gt-2,gt-1);Qt(Ht[0]),Qt(Ht[1]),Qt(Ht[3]),Qt(Ht[1]),Qt(Ht[2]),Qt(Ht[3])}function he(G){r.push(l[G*3+0]),r.push(l[G*3+1]),r.push(l[G*3+2])}function Qt(G){s.push(G.x),s.push(G.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return J_(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];i.push(a)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Kc[r.type]().fromJSON(r)),new n(i,t.options)}},Z_={generateTopUV:function(n,t,e,i,r){let s=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[r*3],h=t[r*3+1];return[new xt(s,o),new xt(a,l),new xt(c,h)]},generateSideWallUV:function(n,t,e,i,r,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],d=t[r*3],p=t[r*3+1],x=t[r*3+2],y=t[s*3],m=t[s*3+1],g=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new xt(o,1-l),new xt(c,1-f),new xt(d,1-x),new xt(y,1-g)]:[new xt(a,1-l),new xt(h,1-f),new xt(p,1-x),new xt(m,1-g)]}};function J_(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ns=class n extends Qc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Za=class n extends Ye{constructor(t=new fs([new xt(0,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],r=[],s=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(s,3)),this.setAttribute("uv",new ge(o,2));function c(h){let f=r.length/3,d=h.extractPoints(e),p=d.shape,x=d.holes;cs.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=x.length;m<g;m++){let A=x[m];cs.isClockWise(A)===!0&&(x[m]=A.reverse())}let y=cs.triangulateShape(p,x);for(let m=0,g=x.length;m<g;m++){let A=x[m];p=p.concat(A)}for(let m=0,g=p.length;m<g;m++){let A=p[m];r.push(A.x,A.y,0),s.push(0,0,1),o.push(A.x,A.y)}for(let m=0,g=y.length;m<g;m++){let A=y[m],v=A[0]+f,M=A[1]+f,N=A[2]+f;i.push(v,M,N),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return $_(e,t)}static fromJSON(t,e){let i=[];for(let r=0,s=t.shapes.length;r<s;r++){let o=e[t.shapes[r]];i.push(o)}return new n(i,t.curveSegments)}};function $_(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let r=n[e];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t}var Xn=class n extends Ye{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new V,d=new V,p=[],x=[],y=[],m=[];for(let g=0;g<=i;g++){let A=[],v=g/i,M=0;g===0&&o===0?M=.5/e:g===i&&l===Math.PI&&(M=-.5/e);for(let N=0;N<=e;N++){let L=N/e;f.x=-t*Math.cos(r+L*s)*Math.sin(o+v*a),f.y=t*Math.cos(o+v*a),f.z=t*Math.sin(r+L*s)*Math.sin(o+v*a),x.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),m.push(L+M,1-v),A.push(c++)}h.push(A)}for(let g=0;g<i;g++)for(let A=0;A<e;A++){let v=h[g][A+1],M=h[g][A],N=h[g+1][A],L=h[g+1][A+1];(g!==0||o>0)&&p.push(v,M,L),(g!==i-1||l<Math.PI)&&p.push(M,N,L)}this.setIndex(p),this.setAttribute("position",new ge(x,3)),this.setAttribute("normal",new ge(y,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var kn=class n extends Ye{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new V,f=new V,d=new V;for(let p=0;p<=i;p++)for(let x=0;x<=r;x++){let y=x/r*s,m=p/i*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),d.subVectors(f,h).normalize(),l.push(d.x,d.y,d.z),c.push(x/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=r;x++){let y=(r+1)*p+x-1,m=(r+1)*(p-1)+x-1,g=(r+1)*(p-1)+x,A=(r+1)*p+x;o.push(y,m,A),o.push(m,g,A)}this.setIndex(o),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(l,3)),this.setAttribute("uv",new ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Vi=class extends ki{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vo=class extends ki{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new be(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ya(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function K_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ir=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nh=class extends Ir{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wu,endingEnd:Wu}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xu:s=t,a=2*e-i;break;case Yu:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Xu:o=t,l=2*i-e;break;case Yu:o=1,l=i+r[1]-r[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(i-e)/(r-e),y=x*x,m=y*x,g=-d*m+2*d*y-d*x,A=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*x+1,v=(-1-p)*m+(1.5+p)*y+.5*x,M=p*m-p*y;for(let N=0;N!==a;++N)s[N]=g*o[h+N]+A*o[c+N]+v*o[l+N]+M*o[f+N];return s}},ih=class extends Ir{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(r-e),f=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*f+o[l+d]*h;return s}},sh=class extends Ir{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},xi=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ya(e,this.TimeBufferType),this.values=ya(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ya(t.times,Array),values:ya(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new sh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ih(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ba:e=this.InterpolantFactoryMethodDiscrete;break;case Sa:e=this.InterpolantFactoryMethodLinear;break;case Gl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ba;case this.InterpolantFactoryMethodLinear:return Sa;case this.InterpolantFactoryMethodSmooth:return Gl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&K_(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Gl,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(r)l=!0;else{let f=a*i,d=f-i,p=f+i;for(let x=0;x!==i;++x){let y=e[f+x];if(y!==e[d+x]||y!==e[p+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let p=0;p!==i;++p)e[d+p]=e[f+p]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=Sa;var Os=class extends xi{};Os.prototype.ValueTypeName="bool";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=ba;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var rh=class extends xi{};rh.prototype.ValueTypeName="color";var oh=class extends xi{};oh.prototype.ValueTypeName="number";var ah=class extends Ir{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(r-e),c=t*a;for(let h=c+a;c!==h;c+=4)si.slerpFlat(s,0,o,c-a,o,c,l);return s}},bo=class extends xi{InterpolantFactoryMethodLinear(t){return new ah(this.times,this.values,this.getValueSize(),t)}};bo.prototype.ValueTypeName="quaternion";bo.prototype.DefaultInterpolation=Sa;bo.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends xi{};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=ba;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var lh=class extends xi{};lh.prototype.ValueTypeName="vector";var ch=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null}}},j_=new ch,hh=class{constructor(t){this.manager=t!==void 0?t:j_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};hh.DEFAULT_MATERIAL_NAME="__DEFAULT";var So=class extends Dn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new be(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Ja=class extends So{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},_c=new Pe,Wf=new V,Xf=new V,$a=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new co,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Wf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wf),Xf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xf),e.updateMatrixWorld(),_c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_c),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(_c)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Yf=new Pe,no=new V,yc=new V,uh=class extends $a{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xt(4,2),this._viewportCount=6,this._viewports=[new Xe(2,1,1,1),new Xe(0,1,1,1),new Xe(3,1,1,1),new Xe(1,1,1,1),new Xe(3,0,1,1),new Xe(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),no.setFromMatrixPosition(t.matrixWorld),i.position.copy(no),yc.copy(i.position),yc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(yc),i.updateMatrixWorld(),r.makeTranslation(-no.x,-no.y,-no.z),Yf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yf)}},Ka=class extends So{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new uh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},fh=class extends $a{constructor(){super(new Na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ja=class extends So{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.shadow=new fh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var bh="\\[\\]\\.:\\/",Q_=new RegExp("["+bh+"]","g"),Sh="[^"+bh+"]",ty="[^"+bh.replace("\\.","")+"]",ey=/((?:WC+[\/:])*)/.source.replace("WC",Sh),ny=/(WCOD+)?/.source.replace("WCOD",ty),iy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sh),sy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sh),ry=new RegExp("^"+ey+ny+iy+sy+"$"),oy=["material","materials","bones","map"],dh=class{constructor(t,e,i){let r=i||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},We=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Q_,"")}static parseTrackName(t){let e=ry.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);oy.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=dh;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Oy=new Float32Array(1);var qf=new Pe,wo=class{constructor(t,e,i=0,r=1/0){this.ray=new Ia(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new lo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return qf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qf),this}intersectObject(t,e=!0,i=[]){return ph(t,this,i,e),i.sort(Zf),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)ph(t[r],this,i,e);return i.sort(Zf),i}};function Zf(n,t){return n.distance-t.distance}function ph(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let r=n.children;for(let s=0,o=r.length;s<o;s++)ph(r[s],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");function vd(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Ye,c=0;for(let h=0;h<n.length;++h){let f=n[h],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(f.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p])}if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let x=0;x<p.count;++x)f.push(p.getX(x)+h);h+=n[d].attributes.position.count}l.setIndex(f)}for(let h in s){let f=yd(s[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let p=[];for(let y=0;y<o[h].length;++y)p.push(o[h][y][d]);let x=yd(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function yd(n){let t,e,i,r=-1,s=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new Un(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let d=0,p=h.count;d<p;d++)for(let x=0;x<e;x++){let y=h.getComponent(d,x);a.setComponent(d+f,x,y)}}else o.set(h.array,l);l+=h.count*e}return r!==void 0&&(a.gpuType=r),a}function Dr(n){let t=n>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Yn(n,t,e){let i=document.createElement("canvas");return i.width=n,i.height=t,e(i.getContext("2d"),n,t),i}function Le(n,t,e,i=1,r=i){let s=new jn(Yn(n,t,e));return s.colorSpace=rn,s.wrapS=s.wrapT=oo,s.repeat.set(1/i,1/r),s.anisotropy=4,s}function Ur(n,t,e,i,r,s,o=!0){for(let a=0;a<i;a++){n.fillStyle=o&&s()>.5?`rgba(255,255,255,${r*s()})`:`rgba(0,0,0,${r*s()})`;let l=1+s()*3;n.fillRect(s()*t,s()*e,l,l)}}var Vt=(n,t={})=>new Vi({color:n,...t});function bd(n){let t=new jn(Yn(256,256,e=>{e.fillStyle=n[0],e.fillRect(0,0,256,256);let i=e.createLinearGradient(0,0,60,256);i.addColorStop(0,n[3]),i.addColorStop(.35,n[2]),i.addColorStop(.6,n[1]),i.addColorStop(.8,n[0]),i.addColorStop(1,n[1]),e.fillStyle=i,e.fillRect(0,0,256,256);let r=e.createRadialGradient(100,66,2,100,66,74);r.addColorStop(0,"rgba(255,255,245,.95)"),r.addColorStop(.3,"rgba(255,248,220,.35)"),r.addColorStop(1,"rgba(255,248,220,0)"),e.fillStyle=r,e.fillRect(0,0,256,256)}));return t.colorSpace=rn,t}function Sd(){let n=Dr(7),t={};t.facade=Vt("#f6f4ee"),t.trim=Vt("#fbfaf6"),t.plinth=Vt(16777215,{map:Le(256,128,(o,a,l)=>{o.fillStyle="#dcd8cf",o.fillRect(0,0,a,l),Ur(o,a,l,900,.05,n),o.strokeStyle="rgba(90,84,74,.45)",o.lineWidth=2,o.strokeRect(0,0,128,64),o.strokeRect(128,0,128,64),o.strokeRect(-64,64,128,64),o.strokeRect(64,64,128,64),o.strokeRect(192,64,128,64)},2,.9)}),t.stone=Vt("#d9d5cb"),t.roof=Vt("#8d918f"),t.dark=Vt("#23211f"),t.fake=Vt("#33414d",{emissive:"#1a2732"}),t.gold=new vo({matcap:bd(["#5a3f14","#a97a2a","#e0b65a","#f7e3a4"])}),t.brass=t.gold,t.grass=Vt(16777215,{map:Le(256,256,(o,a,l)=>{o.fillStyle="#6f9150",o.fillRect(0,0,a,l),o.fillStyle="rgba(255,255,220,.07)",o.fillRect(0,0,a/2,l),Ur(o,a,l,6e3,.09,n)},6)}),t.gravel=Vt(16777215,{map:Le(256,256,(o,a,l)=>{o.fillStyle="#d9cdb6",o.fillRect(0,0,a,l),Ur(o,a,l,5e3,.16,n)},3)}),t.leaf=Vt("#4f7a41"),t.leaf2=Vt("#6b9150"),t.hedge=Vt("#3f6a39"),t.trunk=Vt("#6b5644"),t.flower=Vt("#c84f4f"),t.flower2=Vt("#e9c651"),t.water=Vt("#7fb0c4",{emissive:"#1c3a46"}),t.marble=Vt(16777215,{map:Le(512,512,(o,a,l)=>{for(let c=0;c<2;c++)for(let h=0;h<2;h++){let f=(c+h)%2;o.fillStyle=f?"#3d4244":"#efebe2",o.fillRect(c*256,h*256,256,256),o.save(),o.beginPath(),o.rect(c*256,h*256,256,256),o.clip();for(let d=0;d<9;d++){o.strokeStyle=f?`rgba(255,255,255,${.05+n()*.1})`:`rgba(110,104,96,${.06+n()*.12})`,o.lineWidth=1+n()*3;let p=c*256+n()*256,x=h*256;o.beginPath(),o.moveTo(p,x);for(let y=0;y<6;y++)p+=(n()-.4)*70,x+=48,o.lineTo(p,x);o.stroke()}o.restore()}},2)}),t.parquet=Vt(16777215,{map:Le(512,512,(o,a,l)=>{o.fillStyle="#7d5532",o.fillRect(0,0,a,l);let c=64,h=128,f=["#9a6a3f","#8d5f37","#a57447","#845733","#96673d"];for(let d=0;d<8;d++)for(let p=-2;p<18;p++){let x=d%2?1:-1,y=p*32;o.beginPath(),o.moveTo(d*c,y+(x>0?64:0)),o.lineTo((d+1)*c,y+(x>0?0:64)),o.lineTo((d+1)*c,y+32+(x>0?0:64)),o.lineTo(d*c,y+32+(x>0?64:0)),o.closePath(),o.fillStyle=f[((p+16)%16*3+d*2)%5],o.fill(),o.strokeStyle="rgba(50,28,12,.45)",o.lineWidth=1.5,o.stroke()}},1.6)}),t.wood=Vt(16777215,{map:Le(256,256,(o,a,l)=>{o.fillStyle="#6b4024",o.fillRect(0,0,a,l);for(let c=0;c<90;c++){o.strokeStyle=n()>.5?`rgba(30,12,4,${.08+n()*.16})`:`rgba(210,140,80,${.05+n()*.1})`,o.lineWidth=1+n()*2;let h=n()*l;o.beginPath(),o.moveTo(0,h),o.bezierCurveTo(80,h+6*(n()-.5),170,h+8*(n()-.5),a,h),o.stroke()}})});let e=(o,a)=>(l,c,h)=>{l.fillStyle=o,l.fillRect(0,0,c,h),l.fillStyle=a;let f=(d,p)=>{for(let x=0;x<6;x++)l.save(),l.translate(d,p),l.rotate(x*Math.PI/3),l.beginPath(),l.ellipse(0,-34,9,24,0,0,7),l.fill(),l.restore();l.beginPath(),l.arc(d,p,8,0,7),l.fill();for(let x=0;x<4;x++)l.save(),l.translate(d,p),l.rotate(x*Math.PI/2+Math.PI/4),l.beginPath(),l.arc(0,-74,5,0,7),l.fill(),l.restore()};f(128,128),f(0,0),f(256,0),f(0,256),f(256,256)};t.wallGallery=Vt(16777215,{map:Le(256,256,e("#2f4d43","#36574c"),.9)}),t.wallLibrary=Vt(16777215,{map:Le(256,256,e("#8b3a34","#94433b"),.9)}),t.wallBig=Vt(16777215,{map:Le(256,256,e("#41597a","#4a6486"),.9)}),t.wallDining=Vt(16777215,{map:Le(256,256,e("#c9a553","#d2b064"),.9)}),t.wallCab=Vt("#d9cfb9"),t.wallCinema=Vt("#4a2226"),t.carpetDark=Vt(16777215,{map:Le(128,128,(o,a,l)=>{o.fillStyle="#3a2a2e",o.fillRect(0,0,a,l),Ur(o,a,l,1500,.14,n)},1.2)}),t.wallHall=Vt("#ece5d6"),t.wallUp=Vt(16777215,{map:Le(256,256,e("#5b3b52","#65435b"),.9)}),t.wallYellow=Vt(16777215,{map:Le(256,256,e("#e3c365","#ead07c"),.9)}),t.wallBed=Vt("#c9d6df"),t.wallGarden=Vt("#e4ead9"),t.curtainBlue=Vt("#48688a",{side:Mn}),t.copper=Vt("#7fa894"),t.beak=Vt("#e08a2c"),t.rosePink=Vt("#e59ab0"),t.fir=Vt("#35583c"),t.spray=new on({color:"#eef8fc"}),t.carpetBed=Vt(16777215,{map:Le(128,128,(o,a,l)=>{o.fillStyle="#b9b3a4",o.fillRect(0,0,a,l),Ur(o,a,l,1500,.08,n)},1.2)}),t.tile=Vt(16777215,{map:Le(256,256,(o,a,l)=>{o.fillStyle="#dfe3d6",o.fillRect(0,0,a,l),o.fillStyle="#8fa68a";for(let[c,h]of[[0,0],[256,0],[0,256],[256,256],[128,128]])o.beginPath(),o.moveTo(c,h-40),o.lineTo(c+40,h),o.lineTo(c,h+40),o.lineTo(c-40,h),o.fill();o.strokeStyle="rgba(80,90,70,.35)",o.lineWidth=3,o.strokeRect(0,0,128,128),o.strokeRect(128,128,128,128),o.strokeRect(128,0,128,128),o.strokeRect(0,128,128,128)},1.2)}),t.wallOval=Vt(16777215,{map:Le(128,16,(o,a,l)=>{o.fillStyle="#eadfc4",o.fillRect(0,0,a,l),o.fillStyle="#e2d5b6",o.fillRect(0,0,64,l)},.34,1)}),t.ceil=Vt("#f7f5ef"),t.sky=new on({color:"#fffdf6"}),t.bulb=new on({color:"#fff3cf"}),t.fire=new on({color:"#f08a35"}),t.red=Vt("#9c2f2c"),t.redEdge=Vt("#c9a04f"),t.leather=Vt("#5b3524"),t.sofa=Vt("#e9e1cf"),t.cushion=Vt("#54708f"),t.navy=Vt("#2c3f5a"),t.curtain=Vt("#c7a04e",{side:Mn}),t.curtainRed=Vt("#7c2a28",{side:Mn}),t.paper=Vt("#f4efe2"),t.green=Vt("#2f6b46"),t.pot=Vt("#b9b2a2"),t.glass=new on({color:"#dff0f8",transparent:!0,opacity:.16,depthWrite:!1,side:Mn}),t.carpetOval=Vt(16777215,{map:(()=>{let o=Le(1024,1024,(a,l,c)=>{let h=l/2,f=(d,p)=>{a.fillStyle=p,a.beginPath(),a.arc(h,h,d,0,7),a.fill()};a.fillStyle="#31475f",a.fillRect(0,0,l,c),f(h,"#31475f"),f(480,"#c9a65a"),f(470,"#3b5470"),f(400,"#c9a65a"),f(394,"#d9d0b8");for(let d=0;d<48;d++)a.save(),a.translate(h,h),a.rotate(d*Math.PI/24),a.fillStyle="#cfc4a7",a.beginPath(),a.moveTo(0,0),a.lineTo(-13,-394),a.lineTo(13,-394),a.fill(),a.restore();for(let d=0;d<32;d++)a.save(),a.translate(h,h),a.rotate(d*Math.PI/16),a.fillStyle="#d9b869",a.beginPath(),a.arc(0,-435,11,0,7),a.fill(),a.restore();f(120,"#c9a65a"),f(112,"#3b5470");for(let d=0;d<16;d++)a.save(),a.translate(h,h),a.rotate(d*Math.PI/8),a.fillStyle=d%2?"#d9b869":"#efe6cd",a.beginPath(),a.moveTo(-14,0),a.lineTo(0,-100),a.lineTo(14,0),a.fill(),a.restore()},1);return o.wrapS=o.wrapT=cn,o})()}),t.rug=Vt(16777215,{map:Le(512,768,(a,l,c)=>{let h=(f,d)=>{a.fillStyle=d,a.fillRect(f,f,l-2*f,c-2*f)};h(0,"#c4a76a"),h(12,"#6e2525"),h(56,"#c4a76a"),h(62,"#2d3b4d"),h(84,"#7f2f2c"),a.fillStyle="#c4a76a";for(let f=34;f<c;f+=35)a.fillRect(29,f-5,10,10),a.fillRect(l-39,f-5,10,10);for(let f=64;f<l-40;f+=35)a.fillRect(f,29,10,10),a.fillRect(f,c-39,10,10);a.save(),a.translate(l/2,c/2);for(let[f,d]of[[1,"#c4a76a"],[.92,"#2d3b4d"],[.6,"#c4a76a"],[.5,"#7f2f2c"]])a.fillStyle=d,a.beginPath(),a.moveTo(0,-250*f),a.lineTo(150*f,0),a.lineTo(0,250*f),a.lineTo(-150*f,0),a.fill();a.restore()},1)}),t.globe=Vt(16777215,{map:Le(512,256,(o,a,l)=>{o.fillStyle="#86a9b0",o.fillRect(0,0,a,l),o.fillStyle="#cdb98a";for(let c=0;c<9;c++){let h=n()*a,f=50+n()*150;for(let d=0;d<26;d++)o.beginPath(),o.arc((h+a)%a,f,6+n()*15,0,7),o.fill(),h+=(n()-.5)*34,f+=(n()-.5)*22}o.strokeStyle="rgba(60,60,50,.25)";for(let c=0;c<12;c++)o.beginPath(),o.moveTo(c*a/12,0),o.lineTo(c*a/12,l),o.stroke()},1)}),t.wallBall=Vt(16777215,{map:Le(256,256,e("#efe2c4","#e4d3a9"),1.3)}),t.wallBook=Vt(16777215,{map:Le(256,256,e("#2f4a63","#375570"),.9)}),t.wallNight=Vt("#232c55"),t.wallPool=Vt("#cfe6ea"),t.wallGym=Vt("#e9e0cc"),t.wallGame=Vt(16777215,{map:Le(256,256,e("#3b3062","#453972"),.9)}),t.wallTun=Vt("#cfc6b2"),t.wallSafe=Vt("#7a6a48"),t.wallSit=Vt("#4b5c6b"),t.wallClub=Vt("#2a1f3d"),t.concrete=Vt(16777215,{map:Le(256,256,(o,a,l)=>{o.fillStyle="#b4b1a9",o.fillRect(0,0,a,l),Ur(o,a,l,3500,.1,n),o.strokeStyle="rgba(70,66,60,.35)",o.lineWidth=2,o.strokeRect(0,0,a,l)},3)}),t.azure=Vt(16777215,{map:Le(128,128,(o,a,l)=>{o.fillStyle="#4fb3cf",o.fillRect(0,0,a,l),o.strokeStyle="rgba(255,255,255,.55)",o.lineWidth=3;for(let c of[0,64])o.strokeRect(c,0,64,64),o.strokeRect(c,64,64,64)},.8)}),t.pool=Vt("#8fdcf0",{transparent:!0,opacity:.42,depthWrite:!1,side:Mn}),t.rubber=Vt("#26262a"),t.carBlack=Vt("#17181c",{emissive:"#0a0b0e"}),t.carRed=Vt("#c22a22"),t.mirror=new vo({matcap:bd(["#4a5563","#93a3b8","#dfe9f5","#ffffff"]),flatShading:!0});let i=o=>new on({color:o});t.neonP=i("#ff6db4"),t.neonB=i("#58c8ff"),t.neonG=i("#86f5a4"),t.neonY=i("#ffdc5e");let r=(o,a,l)=>{let c=Le(o,a,l,1);return c.wrapS=c.wrapT=cn,new on({map:c})};t.screen=r(256,192,(o,a,l)=>{o.fillStyle="#0c1830",o.fillRect(0,0,a,l),o.strokeStyle="#5fe0ff",o.lineWidth=3,o.beginPath();for(let c=0;c<=16;c++)o.lineTo(c*16,150-c*5-n()*34);o.stroke();for(let c=0;c<8;c++)o.fillStyle=c%2?"#ffcf5a":"#6ff0a0",o.fillRect(18+c*28,178,16,-10-n()*40);o.fillStyle="#e8f6ff",o.font="700 22px system-ui, sans-serif",o.fillText("Всё идёт. Куда?",16,32)}),t.screen2=r(256,192,(o,a,l)=>{o.fillStyle="#1a0f2c",o.fillRect(0,0,a,l),o.fillStyle="#86f5a4";for(let c=0;c<9;c++)o.fillRect(20+c*25,26,12,12);o.fillStyle="#ffdc5e";for(let c=0;c<6;c++)o.fillRect(34+c*34,66,14,14);o.fillStyle="#ff6db4",o.fillRect(112,160,34,12),o.fillRect(124,148,10,12),o.fillStyle="#fff",o.font="700 20px system-ui, sans-serif",o.fillText("СЧЁТ 000001",58,122)}),t.screenMap=r(256,192,(o,a,l)=>{o.fillStyle="#0d2a36",o.fillRect(0,0,a,l),o.fillStyle="#2f7d68";for(let c=0;c<6;c++){let h=20+n()*216,f=50+n()*110;for(let d=0;d<14;d++)o.beginPath(),o.arc(h,f,5+n()*9,0,7),o.fill(),h+=(n()-.5)*26,f+=(n()-.5)*18}o.strokeStyle="rgba(140,230,255,.3)",o.lineWidth=1;for(let c=1;c<8;c++)o.strokeRect(c*32,0,0,l),o.strokeRect(0,c*24,a,0);o.fillStyle="#ff6a5a",o.beginPath(),o.arc(128,96,7,0,7),o.fill(),o.fillStyle="#fff",o.font="700 20px system-ui, sans-serif",o.fillText("Мы примерно тут",48,30)}),t.stars=new on({map:Le(512,512,(o,a,l)=>{o.fillStyle="#0b1030",o.fillRect(0,0,a,l);for(let c=0;c<320;c++)o.fillStyle=`rgba(255,${230+n()*25|0},${190+n()*65|0},${.3+n()*.7})`,o.beginPath(),o.arc(n()*a,n()*l,.5+n()*n()*2.6,0,7),o.fill();o.fillStyle="rgba(150,170,255,.05)";for(let c=0;c<60;c++){let h=n();o.beginPath(),o.arc(h*a,l*(.2+h*.6)+(n()-.5)*90,20+n()*40,0,7),o.fill()}},8)});let s=Le(8,64,(o,a,l)=>{let c=o.createLinearGradient(0,0,0,l);c.addColorStop(0,"rgba(20,14,8,0)"),c.addColorStop(.6,"rgba(20,14,8,.12)"),c.addColorStop(1,"rgba(20,14,8,.38)"),o.fillStyle=c,o.fillRect(0,0,a,l)});return s.wrapS=s.wrapT=cn,t.ao=new on({map:s,transparent:!0,depthWrite:!1,toneMapped:!1}),t.shade=new on({transparent:!0,depthWrite:!1,toneMapped:!1,map:(()=>{let o=Le(128,128,a=>{let l=a.createRadialGradient(64,64,8,64,64,64);l.addColorStop(0,"rgba(15,10,5,.5)"),l.addColorStop(.6,"rgba(15,10,5,.28)"),l.addColorStop(1,"rgba(15,10,5,0)"),a.fillStyle=l,a.fillRect(0,0,128,128)});return o.wrapS=o.wrapT=cn,o})()}),t}var To=class{constructor(t){this.M=t,this.bins=new Map}add(t,e,i=0,r=0,s=0,o=0,a=1,l=1,c=1){let h=e.index?e.toNonIndexed():e.clone();for(let f of Object.keys(h.attributes))["position","normal","uv"].includes(f)||h.deleteAttribute(f);h.applyMatrix4(new Pe().compose(new V(i,r,s),new si().setFromEuler(new Wn(0,o,0)),new V(a,l,c))),this.bins.has(t)||this.bins.set(t,[]),this.bins.get(t).push(h)}box(t,e,i,r,s,o,a,l=0){this.add(t,new en(s,o,a),e,i,r,l)}slab(t,e,i,r,s,o,a,l=0){this.box(t,e,i+o/2,r,s,o,a,l)}cyl(t,e,i,r,s,o,a,l=16){this.add(t,new ke(o,s,a,l),e,i+a/2,r)}ball(t,e,i,r,s,o=14){this.add(t,new Xn(s,o,Math.max(6,o*.7|0)),e,i,r)}quad(t,e,i=[[0,0],[1,0],[1,1],[0,1]],r){let s=new Ye,o=[0,1,2,0,2,3],a=[],l=[],c=[];if(!r){let h=new V(...e[0]),f=new V(...e[1]).sub(h),d=new V(...e[3]).sub(h);r=f.cross(d).normalize().toArray()}for(let h of o)a.push(...e[h]),l.push(...i[h]),c.push(...Array.isArray(r[0])?r[h]:r);s.setAttribute("position",new ge(a,3)),s.setAttribute("normal",new ge(c,3)),s.setAttribute("uv",new ge(l,2)),this.bins.has(t)||this.bins.set(t,[]),this.bins.get(t).push(s)}floor(t,e,i,r,s,o,a=!0){let l=[[e,-s],[i,-s],[i,-r],[e,-r]],c=[[e,o,s],[i,o,s],[i,o,r],[e,o,r]];a?this.quad(t,c,l):this.quad(t,[c[3],c[2],c[1],c[0]],[l[3],l[2],l[1],l[0]])}build(t,e=new Set,i=new Map){for(let[r,s]of this.bins){let o=new Ne(vd(s),r);o.castShadow=!e.has(r),o.receiveShadow=!(r.isMeshBasicMaterial||r.isMeshMatcapMaterial),o.renderOrder=i.get(r)||0,o.matrixAutoUpdate=!1,t.add(o)}this.bins.clear()}};var Ao=new V;function oi(n,t,e,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Ao.copy(t),Ao[i]=0,Ao.normalize();let c=.5*o/(o+a),h=1-Ao.angleTo(n)/l;return Math.sign(Ao[e])===1?h*c:a/(o+a)+c+c*(1-h)}var sl=class extends en{constructor(t=1,e=1,i=1,r=2,s=.1){if(r=r*2+1,s=Math.min(t/2,e/2,i/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new V,l=new V,c=new V(t,e,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,x=new V,y=.5/r;for(let m=0,g=0;m<h.length;m+=3,g+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*s,h[m+1]=c.y*Math.sign(a.y)+l.y*s,h[m+2]=c.z*Math.sign(a.z)+l.z*s,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/p)){case 0:x.set(1,0,0),d[g+0]=oi(x,l,"z","y",s,i),d[g+1]=1-oi(x,l,"y","z",s,e);break;case 1:x.set(-1,0,0),d[g+0]=1-oi(x,l,"z","y",s,i),d[g+1]=1-oi(x,l,"y","z",s,e);break;case 2:x.set(0,1,0),d[g+0]=1-oi(x,l,"x","z",s,t),d[g+1]=oi(x,l,"z","x",s,i);break;case 3:x.set(0,-1,0),d[g+0]=1-oi(x,l,"x","z",s,t),d[g+1]=1-oi(x,l,"z","x",s,i);break;case 4:x.set(0,0,1),d[g+0]=1-oi(x,l,"x","y",s,t),d[g+1]=1-oi(x,l,"y","x",s,e);break;case 5:x.set(0,0,-1),d[g+0]=oi(x,l,"x","y",s,t),d[g+1]=1-oi(x,l,"y","x",s,e);break}}};var at=.9,zn=4.6,mn=1.1,Se=at+5.1,zr=4,qe=at+8.2+mn,nn=-3.8,Bs=3.6,Ei=9.1,wh=at+5.22,qn={hall:{name:"Парадный холл",x0:-4.75,x1:4.75,z0:0,z1:8,at:[0,6.6,0]},gallery:{name:"Галерея",x0:-15,x1:-5.25,z0:-8,z1:8,at:[-7,5.4,.95]},library:{name:"Библиотека",x0:5.25,x1:15,z0:-8,z1:8,at:[7.4,4.6,-.35]},oval:{name:"Овальный кабинет",cx:0,cz:-6.5,a:4.7,b:6,at:[0,-1.5,0]},big:{name:"Большой зал",x0:-30,x1:-16,z0:-8,z1:1,at:[-17.3,-4.8,1.45]},cab:{name:"Зал заседаний",x0:-30,x1:-16,z0:1.5,z1:8,at:[-17,6.6,1.25]},dining:{name:"Столовая",x0:16,x1:30,z0:-1.75,z1:8,at:[17.2,.3,-1.95]},cinema:{name:"Кинозал",x0:16,x1:30,z0:-8,z1:-2.25,at:[17,-5.1,-1.57]},stairs:{name:"Лестница",x0:-15,x1:-6.6,z0:-17,z1:-9,at:[-13.8,-9.6,0],both:1},garden:{name:"Зимний сад",x0:6.6,x1:15,z0:-17,z1:-9,at:[13.4,-9.7,.35]},ugal:{name:"Верхняя галерея",x0:-15,x1:-5.25,z0:-8,z1:8,lv:1,at:[-7.6,-6.9,2.75]},uhall:{name:"Верхний холл",x0:-4.75,x1:4.75,z0:0,z1:8,lv:1,at:[0,1,3.14]},ubed:{name:"Спальня",x0:5.25,x1:15,z0:-8,z1:8,lv:1,at:[6.2,4,-1.1]},uoval:{name:"Жёлтая гостиная",cx:0,cz:-6.5,a:4.7,b:6,lv:1,at:[0,-1.5,0]},balcony:{name:"Балкон",lv:1,at:[0,9.6,3.14]},ball:{name:"Бальный зал",x0:-56,x1:-31,z0:-5,z1:8,at:[-32.4,-2.5,1.57]},book:{name:"Зал книги",x0:-56,x1:-40,z0:-18,z1:-5.5,at:[-41.2,-7,1.15]},wst:{name:"Западная лестница",x0:-39.5,x1:-31,z0:-18,z1:-5.5,at:[-35.25,-6.4,0],both:1},pool:{name:"Бассейн",x0:31,x1:56,z0:-5,z1:8,at:[32.3,.7,-1.57]},gym:{name:"Паркур-зал",x0:40,x1:56,z0:-18,z1:-5.5,at:[41,-7,-1.1]},est:{name:"Восточная лестница",x0:31,x1:39.5,z0:-18,z1:-5.5,at:[35.25,-6.4,0],both:1},obs:{name:"Звёздный зал",x0:-56,x1:-40,z0:-18,z1:-5.5,lv:1,at:[-41.2,-7,1.15]},game:{name:"Игровая",x0:31,x1:56,z0:-5,z1:8,lv:1,at:[35.25,-3.8,-2.4]},terw:{name:"Западная терраса",x0:-30.5,x1:-15.5,z0:-8.5,z1:8.5,lv:1,at:[-29.4,-7,-2.2]},tere:{name:"Восточная терраса",x0:15.5,x1:30.5,z0:-8.5,z1:8.5,lv:1,at:[29.4,-7,2.2]},tun:{name:"Подземный ход",x0:-30.5,x1:30.5,z0:-18,z1:-15,lv:-1,at:[-29.6,-16.6,-1.57]},safe:{name:"Сокровищница",x0:-30,x1:-15.75,z0:-14.5,z1:-3,lv:-1,at:[-23,-13.6,3.14]},sit:{name:"Штаб",x0:-15.25,x1:-.25,z0:-14.5,z1:-3,lv:-1,at:[-7.5,-13.6,3.14]},club:{name:"Диско-клуб",x0:.25,x1:15.25,z0:-14.5,z1:-3,lv:-1,at:[8,-13.6,3.14]},gar:{name:"Гараж",x0:15.75,x1:30,z0:-14.5,z1:-3,lv:-1,at:[23,-13.6,3.14]}},Mh={name:"Двор",at:[0,30,0]},ol={gate:{name:"Ворота",at:[0,68,0]},maze:{name:"Лабиринт",at:[-40,-26.5,0]},pond:{name:"Пруд",at:[27,-37,-1.2]},rotunda:{name:"Беседка",at:[0,-41,0]}},Gs={x0:-72,x1:72,z0:-72,z1:74},ay=(n,t)=>(n/4.7)**2+((t+6.5)/6)**2<1.04&&t<-.3,Qn={id:"stairs",x0:-15,x1:-6.6,xa:-12.6,xb:-9,zn:-17,zs:-9,z0:-10.6,z1:-15,h:2.55},ks={id:"wst",x0:-39.5,x1:-31,xa:-37.1,xb:-33.4,zn:-18,zs:-5.5,z0:-8.6,z1:-15.6,h:2.55,down:1},Nr={...ks,id:"est",x0:31,x1:39.5,xa:33.4,xb:37.1},al={stairs:Qn,wst:ks,est:Nr},Th=n=>!!al[n],wd=(n,t,e)=>+(t>Se&&e>al[n].z0-.2),ai={x0:36,x1:52.5,z0:-2.6,z1:5.6,d:1.35},Ah=(n,t,e)=>!e&&n>ai.x0&&n<ai.x1&&t>ai.z0&&t<ai.z1;function hn(n,t,e=0){if(e<0)return n<-30.75?"wst":n>30.75?"est":t<-14.75?"tun":n<-15.5?"safe":n<0?"sit":n<15.5?"club":"gar";{let i=Math.abs(n);if(i>=30.5&&i<56.25&&t>-18.25&&t<8.25)return t<-5.25?i<39.75?n<0?"wst":"est":n<0?e?"obs":"book":"gym":n<0?"ball":e?"game":"pool";if(e&&i>15.25&&i<30.75&&Math.abs(t)<8.6)return n<0?"terw":"tere"}if(t<-8.3&&t>-17.3){if(n>-15.3&&n<-6.3)return"stairs";if(!e&&n>6.3&&n<15.3)return"garden"}return ay(n,t)?e?"uoval":"oval":e?t>8.3&&t<11.2&&Math.abs(n)<5.7?"balcony":n<-5?"ugal":n>5?"ubed":"uhall":Math.abs(n)<30.5&&Math.abs(t)<8.3?n<-15.5?t<1.25?"big":"cab":n>15.5?t<-2?"cinema":"dining":n<-5?"gallery":n>5?"library":"hall":"yard"}function Vs(n,t,e=0){let i=hn(n,t,e),r=al[i];if(r){if(t<=r.z1)return e<0?nn:at+r.h;if(t>=r.z0)return e>0?Se:at;let s=(r.z0-t)/(r.z0-r.z1);return n<r.xa?at+r.h*s:n>r.xb?at+r.h*(2-s):r.down?at+(nn-at)*s:at}return e<0?nn:i==="terw"||i==="tere"?wh:i==="ball"&&n<-51.5?at+.4:Ah(n,t,e)?at-ai.d*Math.min(1,(n-ai.x0)/4,(ai.x1-n)/.5+.4):i!=="yard"?e?Se:at:Math.abs(n)<6&&t>=8&&t<=12.5?at:Math.abs(n)<4&&t>12.5&&t<15.3?at*(1-(t-12.5)/2.8):Math.hypot(n,t+48)<4.1?.3:0}function Eh(n,t,e){let i=al[hn(n,t,e)];return i?t>=i.z0?e<0?0:e:t<=i.z1?e:n>i.xb?1:n<i.xa||!i.down?0:-1:e}var yi=[],Hi=class{constructor(t,e,i,r,s,o=at,a=0){this.fy=o,this.lv=a,this.id=t,this.room=e,this.A=i,this.H=s;let l=r[0]-i[0],c=r[1]-i[1];this.L=Math.hypot(l,c),this.d=[l/this.L,c/this.L],this.n=[-this.d[1],this.d[0]],this.open=[],this.block=[]}at(t){return{x:this.A[0]+this.d[0]*t,z:this.A[1]+this.d[1]*t,nx:this.n[0],nz:this.n[1]}}uOf(t,e){return(t-this.A[0])*this.d[0]+(e-this.A[1])*this.d[1]}hits(t,e){let i=e.x*this.n[0]+e.z*this.n[1];if(Math.abs(i)<1e-6)return[];let r=((this.A[0]-t.x)*this.n[0]+(this.A[1]-t.z)*this.n[1])/i;return r<.001?[]:[{t:r,u:this.uOf(t.x+e.x*r,t.z+e.z*r),front:i<0}]}sag(){return 0}},Wi=class{constructor(t,e,i,r,s,o,a,l=at,c=0){Object.assign(this,{id:t,room:e,cx:i,cz:r,a:s,b:o,H:a,fy:l,lv:c,open:[],block:[]}),this.N=720,this.tab=[0];let h=this.pt(0);for(let f=1;f<=this.N;f++){let d=this.pt(f/this.N*2*Math.PI);this.tab.push(this.tab[f-1]+Math.hypot(d[0]-h[0],d[1]-h[1])),h=d}this.L=this.tab[this.N]}pt(t){return[this.cx-this.a*Math.sin(t),this.cz+this.b*Math.cos(t)]}at(t){t=Math.max(0,Math.min(this.L,t));let e=0,i=this.N;for(;i-e>1;){let h=e+i>>1;this.tab[h]<=t?e=h:i=h}let r=(t-this.tab[e])/(this.tab[i]-this.tab[e]),[s,o]=this.pt((e+r)/this.N*2*Math.PI),a=-(s-this.cx)/this.a**2,l=-(o-this.cz)/this.b**2,c=Math.hypot(a,l);return{x:s,z:o,nx:a/c,nz:l/c}}uOf(t,e){let i=Math.atan2(-(t-this.cx)/this.a,(e-this.cz)/this.b);i<0&&(i+=2*Math.PI);let r=i/(2*Math.PI)*this.N,s=Math.min(this.N-1,r|0);return this.tab[s]+(this.tab[s+1]-this.tab[s])*(r-s)}hits(t,e){let i=(t.x-this.cx)/this.a,r=(t.z-this.cz)/this.b,s=e.x/this.a,o=e.z/this.b,a=s*s+o*o,l=i*s+r*o,c=i*i+r*r-1,h=l*l-a*c;return h<0||a<1e-9?[]:[(-l-Math.sqrt(h))/a,(-l+Math.sqrt(h))/a].map((f,d)=>({t:f,u:this.uOf(t.x+e.x*f,t.z+e.z*f),front:d===1})).filter(f=>f.t>.001)}sag(t,e=0){let i=this.at(e),r=0;for(let s=-6;s<=6;s++){let o=this.at(e+s/6*(t/2+.03));r=Math.max(r,(o.x-i.x)*i.nx+(o.z-i.z)*i.nz)}return r+.012}},Zn=n=>yi.find(t=>t.id===n),Te=0,Md=[],ll=[],cl=[],Me={push:(n,t=1/0)=>ll.push([...n,Te,t])},_i={push:(n,t=1/0)=>cl.push([...n,Te,t])},Jt=(n,t,e,i)=>Md.push([n,t,e,i,Te]),rl=.06;function Rh(n,t,e=0,i=.3){let r=0;for(let[s,o,a,l,c]of ll)c<1/0&&c>r&&(l===e||l===2&&e>=0)&&Math.hypot(n-s,t-o)<a+i&&(r=c);for(let[s,o,a,l,c,h]of cl)h<1/0&&h>r&&(c===e||c===2&&e>=0)&&n>s-i&&n<o+i&&t>a-i&&t<l+i&&(r=h);return r}function Td(n,t,e,i,r=.3){let s=0;for(let[o,a,l,c,h]of ll)h<=i+rl&&h>s&&(c===e||c===2&&e>=0)&&Math.hypot(n-o,t-a)<l+r&&(s=h);for(let[o,a,l,c,h,f]of cl)f<=i+rl&&f>s&&(h===e||h===2&&e>=0)&&n>o-r&&n<a+r&&t>l-r&&t<c+r&&(s=f);return s}var Eo=[47.2,-8.6,1.7,.5],Ch=(n,t,e,i)=>!e&&Math.abs(i-Eo[3])<.1&&Math.hypot(n-Eo[0],t-Eo[1])<Eo[2]+.3,Ph=n=>["gym","ball","terw","tere","yard"].includes(n)?6.4:1.3;function Or(n,t=0,e=0,i=.32){for(let r=0;r<3;r++){for(let[s,o,a,l,c]of Md){if((c===2?t<0:c!==t)||n.x<Math.min(s,a)-i||n.x>Math.max(s,a)+i||n.z<Math.min(o,l)-i||n.z>Math.max(o,l)+i)continue;let h=a-s,f=l-o,d=((n.x-s)*h+(n.z-o)*f)/(h*h+f*f);d=Math.max(0,Math.min(1,d));let p=n.x-s-h*d,x=n.z-o-f*d,y=Math.hypot(p,x);y<i&&y>1e-6&&(n.x+=p/y*(i-y),n.z+=x/y*(i-y))}for(let[s,o,a,l,c]of ll){if((l===2?t<0:l!==t)||c<=e+rl)continue;let h=n.x-s,f=n.z-o,d=Math.hypot(h,f)||1e-4;d<a+i&&(n.x=s+h/d*(a+i),n.z=o+f/d*(a+i))}for(let[s,o,a,l,c,h]of cl){if((c===2?t<0:c!==t)||h<=e+rl)continue;let f=n.x-(s-i),d=o+i-n.x,p=n.z-(a-i),x=l+i-n.z;if(f>0&&d>0&&p>0&&x>0){let y=Math.min(f,d,p,x);y===f?n.x=s-i:y===d?n.x=o+i:y===p?n.z=a-i:n.z=l+i}}}n.x=Math.max(Gs.x0+.7,Math.min(Gs.x1-.7,n.x)),n.z=Math.max(Gs.z0+.7,Math.min(Gs.z1-.7,n.z))}var Fr=[],pn=(n,t,e,i,r)=>{let s=r||[n-Math.sin(e||0)*.85,t-Math.cos(e||0)*.85];Fr.push({x:n,z:t,yaw:e,h:i,out:s,lv:Te})},Ih=[[-48,1.5,26,0,at+5],[-37,1.5,24,0,at+5],[-48,-11.7,11,0],[-35.25,-12,16,2],[35.25,-12,16,2],[-48,-11.7,5,1],[38,1.5,10,0],[49,1.5,10,0],[44.5,-12,22,0,at+5.5],[52,-12,18,0,at+5.5],[38,1.5,9,1],[49,1.5,9,1],[-26,-16.5,7,-1],[-15.5,-16.5,7,-1],[-5,-16.5,7,-1],[5,-16.5,7,-1],[15.5,-16.5,7,-1],[26,-16.5,7,-1],[-23,-9,14,-1],[-7.5,-8.5,10,-1],[8,-8.5,6,-1],[23,-8.5,12,-1],[-35.25,-16.8,8,-1],[35.25,-16.8,8,-1],[-10.8,-13,16,2],[10.8,-13,9,0],[-10.1,-3.4,9,1],[-10.1,3.4,9,1],[0,4,7,1],[0,-5.4,7,1],[10.1,0,11,1],[0,4,8],[0,-5.4,7],[10.1,0,13],[-10.1,-3.4,10],[-10.1,3.4,10],[-19.6,-3.5,8],[-26.4,-3.5,8],[-23,4.75,9],[19.6,3.1,8],[26.4,3.1,8],[23,-5.1,4]],ly={hall:"low",oval:"low",gallery:"low",library:"low",big:"w",cab:"w",dining:"e",cinema:"e",stairs:"st",garden:"gd",ugal:"up",uhall:"up",ubed:"up",uoval:"up",ball:"pw",book:"pw",wst:"sw",obs:"ob",pool:"pe",gym:"pe",est:"se",game:"gm",terw:"ter",tere:"ter",tun:"dn",safe:"dn",sit:"dn",club:"dn",gar:"dn"},cy={yard:"low w e st gd up front rear pw pe sw se ob gm ter",ball:"pw sw w front",book:"pw sw rear",wst:"sw pw ob ter dn",obs:"ob sw rear",pool:"pe se e front",gym:"pe se rear",est:"se pe gm ter dn",game:"gm se front",terw:"ter up sw front rear",tere:"ter up se front rear",tun:"dn sw se",safe:"dn",sit:"dn",club:"dn",gar:"dn",balcony:"up front",hall:"low w e front rear",oval:"low rear",gallery:"low w st front",library:"low e gd front",big:"w low front pw",cab:"w low front",dining:"e low front pe",cinema:"e low",garden:"gd low rear",stairs:"st low up rear",ugal:"up st front ter",uhall:"up front rear",ubed:"up front ter",uoval:"up rear"},Lh=n=>ly[n],Ad=n=>cy[n].split(" ");function Ed(n,t){let e=at,i=zn,r={};for(let u of["ext","low","w","e","st","gd","up","front","rear","pw","pe","sw","se","ob","gm","ter","dn"])r[u]=new To(t);let s=r.low,o=r.w,a=r.e,l=Dr(21),c=at+5.2,h=u=>{e=u?Se:at,i=u?zr:zn,Te=u?1:0},f=u=>{e=u?nn:at,i=u?Bs:zn,Te=u?-1:0};function d(u,_,b,T,S,C=0,D=!1,k=0,X=_.L,$=b){let z=new Set([k,X]),I=new Set([b,T]);if(_ instanceof Wi)for(let H=0;H<=96;H++){let K=H/96*_.L;K>k&&K<X&&z.add(K)}for(let H of S){for(let K of[H.u0,H.u1])K>k&&K<X&&z.add(K);for(let K of[H.v0,H.v1])K>b&&K<T&&I.add(K)}let F=[...z].sort((H,K)=>H-K),B=[...I].sort((H,K)=>H-K);for(let H=0;H+1<F.length;H++)for(let K=0;K+1<B.length;K++){let wt=(F[H]+F[H+1])/2,ee=(B[K]+B[K+1])/2;if(F[H+1]-F[H]<1e-5||S.some(bn=>wt>bn.u0&&wt<bn.u1&&ee>bn.v0&&ee<bn.v1))continue;let me=_.at(F[H]),Ae=_.at(F[H+1]),qt=D?-1:1,Ue=(bn,$s)=>[bn.x+bn.nx*C,$s,bn.z+bn.nz*C],sn=bn=>[bn.nx*qt,0,bn.nz*qt],Nn=[Ue(me,B[K]),Ue(Ae,B[K]),Ue(Ae,B[K+1]),Ue(me,B[K+1])],On=[[F[H],B[K]-$],[F[H+1],B[K]-$],[F[H+1],B[K+1]-$],[F[H],B[K+1]-$]],He=[sn(me),sn(Ae),sn(Ae),sn(me)];D&&(Nn=[Nn[1],Nn[0],Nn[3],Nn[2]],On=[On[1],On[0],On[3],On[2]],He=[He[1],He[0],He[3],He[2]]),s.quad(u,Nn,On,He)}}function p(u,_,b,T,S,C=[],D=e){let k=_ instanceof Wi?72:1,X=[[0,_.L]];for(let $ of C)X=X.flatMap(([z,I])=>$.u1<=z||$.u0>=I?[[z,I]]:[[z,$.u0],[$.u1,I]].filter(F=>F[1]-F[0]>.02));for(let[$,z]of X){let I=Math.max(1,Math.round(k*(z-$)/_.L));for(let F=0;F<I;F++){let B=_.at($+(z-$)*F/I),H=_.at($+(z-$)*(F+1)/I),K=Math.hypot(H.x-B.x,H.z-B.z),wt=-(H.z-B.z)/K,ee=(H.x-B.x)/K;s.box(u,(B.x+H.x)/2+wt*(S/2-.01),D+b+T/2,(B.z+H.z)/2+ee*(S/2-.01),K+(k>1?.02:0),T,S,Math.atan2(wt,ee))}}}let x=[[0,1],[1,1],[1,0],[0,0]];function y(u,_,b=t.trim){d(_,u,e,e+i,u.open.map(k=>({...k,v0:k.v0+e,v1:k.v1+e})));let T=u.open.filter(k=>k.v0<.1),S=u.open.filter(k=>k.v0<.95),C=k=>({u0:k.u0-.14,u1:k.u1+.14});p(t.trim,u,0,.2,.05,T.map(C)),p(t.trim,u,.92,.07,.05,S.map(C)),p(b,u,.2,.72,.02,S.map(C)),p(t.trim,u,i-.24,.24,.14),p(t.trim,u,i-.34,.11,.07);let D=u instanceof Wi?48:1;for(let k=0;k<D;k++){let X=u.at(u.L*k/D),$=u.at(u.L*(k+1)/D),z=.03,I=e+i-.34,F=I-.9;s.quad(t.ao,[[X.x+X.nx*z,F,X.z+X.nz*z],[$.x+$.nx*z,F,$.z+$.nz*z],[$.x+$.nx*z,I,$.z+$.nz*z],[X.x+X.nx*z,I,X.z+X.nz*z]],[[0,1],[1,1],[1,.15],[0,.15]],[X.nx,0,X.nz]);let B=.85,H=e+.012;s.quad(t.ao,[[X.x,H,X.z],[X.x+X.nx*B,H,X.z+X.nz*B],[$.x+$.nx*B,H,$.z+$.nz*B],[$.x,H,$.z]],[[0,0],[0,1],[1,1],[1,0]],[0,1,0])}}function m(u,_,b,T,S,C,D,k=t.trim){let X=Math.cos(b),$=Math.sin(b),z=I=>[u+I*X,_-I*$];for(let I of[-1,1]){let[F,B]=z(I*(T/2+.07));s.box(k,F,e+(S+C)/2,B,.14,C-S,D,b)}s.box(k,u,e+C+.09,_,T+.28,.18,D,b),s.box(k,u,e+C+.21,_,T+.44,.07,D+.1,b),S>.05&&s.box(k,u,e+S-.05,_,T+.36,.1,D+.12,b)}function g(u,_,b,T,S,C,D=2,k=4){let X=Math.cos(b),$=Math.sin(b);s.add(t.glass,new un(T,C-S),u,e+(S+C)/2,_,b);for(let z=0;z<=D;z++){let I=-T/2+T*z/D;s.box(t.trim,u+I*X,e+(S+C)/2,_-I*$,z%D?.035:.08,C-S,.05,b)}for(let z=0;z<=k;z++)s.box(t.trim,u,e+S+(C-S)*z/k,_,T,z%k?.035:.08,.05,b)}function A(u,_,b,T,S,C,D=1){let k=Math.cos(b),X=Math.sin(b);for(let $ of[-1,1]){let z=new un(.42,S+.15,14,5),I=z.attributes.position;for(let B=0;B<I.count;B++){let H=I.getX(B),K=I.getY(B)/(S+.15)+.5,wt=1-.45*Math.exp(-(((K-.38)/.16)**2));I.setZ(B,Math.sin(H*44)*.035),I.setX(B,$*.21+(H-$*.21)*wt)}z.computeVertexNormals();let F=$*(T/2+.1);s.add(C,z,u+F*k,e+(S+.15)/2+.02,_-F*X,b)}s.box(C,u,e+S+.14,_,T+.8,.34,.16,b),s.box(t.gold,u,e+S+.33,_,T+.86,.05,.2,b)}function v(u,_,b,T,S,C,D=!0){let k=Math.cos(T),X=Math.sin(T),$=(I,F)=>[u+I*k+F*X,b-I*X+F*k],z=(I,F,B,H,K,wt,ee)=>{let[me,Ae]=$(F,H);s.box(I,me,_+B,Ae,K,wt,ee,T)};z(t.fake,0,C/2,0,S,C,.06);for(let I of[-1,0,1])z(t.trim,I*S/2,C/2,.03,I?.12:.04,C,.1);for(let I=0;I<=4;I++)z(t.trim,0,C*I/4,.03,S,I%4?.04:.12,.1);z(t.trim,0,-.1,.08,S+.4,.12,.26),D&&(z(t.trim,0,C+.16,.06,S+.4,.16,.22),z(t.trim,0,C+.27,.1,S+.6,.07,.34))}let M={v0:0,v1:3},N={v0:.8,v1:3.5};function L(u,_){let b=qn[u],T={n:new Hi(u+"-n",u,[b.x0,b.z0],[b.x1,b.z0],i,e,b.both?2:Te),s:new Hi(u+"-s",u,[b.x1,b.z1],[b.x0,b.z1],i,e,b.both?2:Te),w:new Hi(u+"-w",u,[b.x0,b.z1],[b.x0,b.z0],i,e,b.both?2:Te),e:new Hi(u+"-e",u,[b.x1,b.z0],[b.x1,b.z1],i,e,b.both?2:Te)};for(let[S,C,D,k]of _){let X=T[S],$="ns".includes(S)?X.uOf(C,X.A[1]):X.uOf(X.A[0],C);X.open.push({u0:$-D/2,u1:$+D/2,...k})}return yi.push(...Object.values(T)),T}let O=L("hall",[["s",0,2,{v0:0,v1:3.1}],["s",-3.3,1.1,N],["s",3.3,1.1,N],["w",4,1.9,M],["e",4,1.9,M],["n",0,1.9,M]]),q=L("gallery",[["s",-12.3,1.4,N],["s",-7.9,1.4,N],["e",4,1.9,M],["w",-4.8,1.9,M],["n",-13.85,1.5,M]]),Z=L("library",[["s",12.3,1.4,N],["s",7.9,1.4,N],["w",4,1.9,M],["e",.05,1.9,M],["n",13.4,1.5,M]]),w=qn.oval,R=new Wi("oval","oval",w.cx,w.cz,w.a,w.b,i);yi.push(R);let rt=R.L/2,dt={v0:.35,v1:3.6};R.open.push({u0:0,u1:.96,...M},{u0:R.L-.96,u1:R.L,...M});let W=[rt-2.35,rt,rt+2.35];for(let u of W)R.open.push({u0:u-.62,u1:u+.62,...dt});let ct=L("big",[["w",-2.5,1.9,M],["e",-4.8,1.9,M],["s",-23,1.9,M]]),tt=L("cab",[["n",-23,1.9,M],...[-19,-23,-27].map(u=>["s",u,1.4,N])]),mt=L("dining",[["e",.7,1.9,M],["w",.05,1.9,M],["n",18.6,1.9,M],...[19,23,27].map(u=>["s",u,1.4,N])]),ut=L("cinema",[["s",18.6,1.9,M]]);s=o;for(let u of Object.values(ct))y(u,t.wallBig);for(let u of Object.values(tt))y(u,t.wallCab,t.wood);s=a;for(let u of Object.values(mt))y(u,t.wallDining);for(let u of Object.values(ut))y(u,t.wallCinema,t.wood);s=r.low;for(let u of Object.values(O))y(u,t.wallHall);for(let u of Object.values(q))y(u,t.wallGallery);for(let u of Object.values(Z))y(u,t.wallLibrary,t.wood);y(R,t.wallOval),s=r.st,i=9.1;let ht=L("stairs",[["s",-13.85,1.5,M],["s",-7.7,1.5,{v0:5.1,v1:8.1}],["n",-10.8,2.2,{v0:3.7,v1:7.9}]]);for(let u of Object.values(ht))y(u,t.wallHall);i=zn,s=r.gd;let Tt={v0:.5,v1:4},Et=L("garden",[["s",13.4,1.5,M],...[8.3,10.8,13.3].map(u=>["n",u,1.8,Tt]),...[-11.2,-14.7].flatMap(u=>[["e",u,2,Tt],["w",u,2,Tt]])]);for(let u of Object.values(Et))y(u,t.wallGarden);h(!0),s=r.up;let Ut={v0:.8,v1:3},ae=L("uhall",[["s",0,1.6,M],["s",-3.3,1.1,Ut],["s",3.3,1.1,Ut],["w",4,1.9,M],["e",4,1.9,M],["n",0,1.9,M]]),ot=L("ugal",[["w",-6,1.5,M],["s",-12.3,1.3,Ut],["s",-7.9,1.3,Ut],["e",4,1.9,M],["n",-7.7,1.5,M]]),yt=L("ubed",[["e",2,1.5,M],["s",12.3,1.3,Ut],["s",7.9,1.3,Ut],["w",4,1.9,M]]),Ot=new Wi("uoval","uoval",w.cx,w.cz,w.a,w.b,i,e,1);yi.push(Ot),Ot.open.push({u0:0,u1:.96,...M},{u0:R.L-.96,u1:R.L,...M});for(let u of W)Ot.open.push({u0:u-.62,u1:u+.62,v0:.5,v1:3});for(let u of Object.values(ae))y(u,t.wallHall);for(let u of Object.values(ot))y(u,t.wallUp);for(let u of Object.values(yt))y(u,t.wallBed);y(Ot,t.wallYellow),h(!1);let jt={v0:.8,v1:7.4},Kt={v0:5.1,v1:8.1},Wt={v0:3.7,v1:7.9},he={v0:3.6,v1:7.4},Qt={v0:.5,v1:4},G=[-53,-48.5,-44,-39.5,-35],Rt=G.map(u=>-u),lt=(u,_,b,T)=>_.map(S=>[u,S,b,T]);i=Ei;let Ct=L("ball",[["e",-2.5,1.9,M],["n",-35.25,1.9,M],["n",-46.5,1.9,M],...lt("s",G,1.7,jt),...lt("w",[-2,5],1.7,jt)]),gt=L("gym",[["w",-7,1.6,M],["s",53,1.9,M],...lt("n",[44,52],1.7,he),...lt("e",[-14.5,-9.5],1.7,he)]),Ht=L("wst",[["s",-35.25,1.9,M],["w",-7,1.6,M],["w",-7,1.6,Kt],["e",-7,1.6,Kt],["n",-35.25,2.2,Wt]]),Bt=L("est",[["s",35.25,1.9,M],["e",-7,1.6,M],["s",35.25,1.9,Kt],["w",-7,1.6,Kt],["n",35.25,2.2,Wt]]);i=zn;let Yt=L("book",[["e",-7,1.6,M],["s",-46.5,1.9,M],...lt("n",[-52,-44],1.4,N),...lt("w",[-14.5,-9.5],1.4,N)]),xe=L("pool",[["w",.7,1.9,M],["n",35.25,1.9,M],["n",53,1.9,M],...lt("s",Rt,2.2,Qt),...lt("e",[-2,5],2.2,Qt)]);h(!0);let U=L("obs",[["e",-7,1.6,M]]),E=L("game",[["n",35.25,1.9,M],...lt("s",Rt,1.4,Ut),...lt("e",[-2,5],1.4,Ut)]);f(!0);let st={safe:-23,sit:-7.5,club:8,gar:23},ft=L("tun",[["w",-16.8,1.9,M],["e",-16.8,1.9,M],...lt("s",Object.values(st),1.9,M)]),vt=L("safe",[["n",-23,1.9,M]]),_t=L("sit",[["n",-7.5,1.9,M],["e",-9,1.9,M]]),re=L("club",[["n",8,1.9,M],["w",-9,1.9,M],["e",-9,1.9,M]]),ie=L("gar",[["n",23,1.9,M],["w",-9,1.9,M]]),St=(u,_,b,T)=>{s=_;for(let S of Object.values(u))y(S,b,T)};St(ft,r.dn,t.wallTun),St(vt,r.dn,t.wallSafe,t.wood),St(_t,r.dn,t.wallSit,t.wood),St(re,r.dn,t.wallClub,t.dark),St(ie,r.dn,t.concrete),f(!1),i=Ei,St(Ct,r.pw,t.wallBall),St(gt,r.pe,t.wallGym,t.wood),St(Ht,r.sw,t.wallHall),St(Bt,r.se,t.wallHall),i=zn,St(Yt,r.pw,t.wallBook,t.wood),St(xe,r.pe,t.wallPool),h(!0),St(U,r.ob,t.wallNight,t.navy),St(E,r.gm,t.wallGame,t.wood),h(!1),s=r.low;for(let u of yi){for(let _ of u.open)u.block.push({u0:_.u0-(_.v0>.1&&u.room!=="hall"?.5:.3),u1:_.u1+(_.v0>.1&&u.room!=="hall"?.5:.3),v0:_.v0-.2,v1:_.v1+.45});for(Te of u.lv===2?[0,1]:[u.lv]){let _=u instanceof Wi?48:1,b=u.open.filter(S=>u.lv===2&&Te?S.v0===5.1:S.v0<.1),T=[0,u.L,...b.flatMap(S=>[S.u0,S.u1])];for(let S=1;S<_;S++)T.push(u.L*S/_);T=T.sort((S,C)=>S-C);for(let S=0;S+1<T.length;S++){let C=(T[S]+T[S+1])/2;if(T[S+1]-T[S]<.001||b.some(X=>C>X.u0&&C<X.u1))continue;let D=u.at(T[S]),k=u.at(T[S+1]);Jt(D.x,D.z,k.x,k.z)}}}Te=0,m(0,8.25,0,2,0,3.1,.6),m(-5,4,Math.PI/2,1.9,0,3,.6),m(5,4,Math.PI/2,1.9,0,3,.6),m(0,-.31,0,1.9,0,3,.82),m(-15.5,-4.8,Math.PI/2,1.9,0,3,1.1),m(15.5,.05,Math.PI/2,1.9,0,3,1.1),m(-23,1.25,0,1.9,0,3,.6),m(18.6,-2,0,1.9,0,3,.6),m(-13.85,-8.5,0,1.5,0,3,1.1),m(13.4,-8.5,0,1.5,0,3,1.1);for(let[u,_]of[[-13.85,0],[13.4,0],[-7.7,1]])for(let b of[-.75,.75])Te=_,Jt(u+b,-8,u+b,-9);Te=0;for(let u of[-1,1])Jt(u,8,u,8.5),Jt(u*5.25,3.05,u*4.75,3.05),Jt(u*5.25,4.95,u*4.75,4.95),Jt(u*.95,0,u*.95,-.65),Jt(-15,-4.8+u*.95,-16,-4.8+u*.95),Jt(15,.05+u*.95,16,.05+u*.95),Jt(-23+u*.95,1,-23+u*.95,1.5),Jt(18.6+u*.95,-1.75,18.6+u*.95,-2.25);for(let[u,_,b,T]of[[-1,1,8,8.5],[-5.25,-4.75,3.05,4.95],[4.75,5.25,3.05,4.95],[-.95,.95,-.66,0],[-16,-15,-5.75,-3.85],[15,16,-.9,1],[-23.95,-22.05,1,1.5],[17.65,19.55,-2.25,-1.75],[-14.6,-13.1,-9,-8],[12.65,14.15,-9,-8]])s.floor(t.stone,u,_,b,T,e);for(let[u,_]of[[-3.3,1.1],[3.3,1.1],[-12.3,1.4],[-7.9,1.4],[12.3,1.4],[7.9,1.4],...[-27,-23,-19,19,23,27].map(b=>[b,1.4])])m(u,8.25,0,_,N.v0,N.v1,.58),g(u,8.3,0,_,N.v0,N.v1),Math.abs(u)>5&&A(u,7.86,0,_,N.v1,u<-15?t.curtainRed:u<0||u>15?t.curtain:t.curtainRed);for(let u of W){let _=R.at(u),b=Math.atan2(_.nx,_.nz);m(_.x-_.nx*.22,_.z-_.nz*.22,b,1.24,dt.v0,dt.v1,.56),g(_.x-_.nx*.24,_.z-_.nz*.24,b,1.24,dt.v0,dt.v1),A(_.x+_.nx*.16,_.z+_.nz*.16,b,1.24,dt.v1,t.curtain)}{s=r.up,h(!0),m(0,8.25,0,1.6,0,3,.6),m(-5,4,Math.PI/2,1.9,0,3,.6),m(5,4,Math.PI/2,1.9,0,3,.6),m(0,-.31,0,1.9,0,3,.82),m(-7.7,-8.5,0,1.5,0,3,1.1);for(let[u,_,b,T]of[[-.8,.8,8,8.5],[-5.25,-4.75,3.05,4.95],[4.75,5.25,3.05,4.95],[-.95,.95,-.66,0],[-8.45,-6.95,-9,-8]])s.floor(t.stone,u,_,b,T,e);for(let u of[-1,1])Jt(u*.8,8,u*.8,8.5),Jt(u*5.25,3.05,u*4.75,3.05),Jt(u*5.25,4.95,u*4.75,4.95),Jt(u*.95,0,u*.95,-.65);for(let[u,_]of[[-3.3,1.1],[3.3,1.1],[-12.3,1.3],[-7.9,1.3],[12.3,1.3],[7.9,1.3]])m(u,8.25,0,_,.8,3,.58),g(u,8.3,0,_,.8,3,2,3),Math.abs(u)>5&&A(u,7.86,0,_,3,u<0?t.curtain:t.curtainBlue);for(let u of W){let _=Ot.at(u),b=Math.atan2(_.nx,_.nz);m(_.x-_.nx*.22,_.z-_.nz*.22,b,1.24,.5,3,.56),g(_.x-_.nx*.24,_.z-_.nz*.24,b,1.24,.5,3,2,3),A(_.x+_.nx*.16,_.z+_.nz*.16,b,1.24,3,t.curtain)}h(!1),s=r.st,m(-10.8,-17.25,0,2.2,3.7,7.9,.58),g(-10.8,-17.3,0,2.2,3.7,7.9,3,5),s=r.gd;for(let u of[8.3,10.8,13.3])m(u,-17.25,0,1.8,.5,4,.58),g(u,-17.3,0,1.8,.5,4,2,4);for(let u of[-11.2,-14.7])for(let _ of[6.35,15.25])m(_,u,Math.PI/2,2,.5,4,.58),g(_,u,Math.PI/2,2,.5,4,2,4);s=r.low}{let u=(T,S,C,D,k,X,$=0,z=e)=>{s=T;let I=e;e=z,Te=$;let F=D==="x";m(S,C,F?0:Math.PI/2,k,0,3,X+.1),F?s.floor(t.stone,S-k/2,S+k/2,C-X/2,C+X/2,e):s.floor(t.stone,S-X/2,S+X/2,C-k/2,C+k/2,e);for(let B of[-k/2,k/2])F?Jt(S+B,C-X/2,S+B,C+X/2):Jt(S-X/2,C+B,S+X/2,C+B);e=I,Te=0};u(r.pw,-30.5,-2.5,"z",1.9,1),u(r.pe,30.5,.7,"z",1.9,1),u(r.sw,-35.25,-5.25,"x",1.9,.5),u(r.se,35.25,-5.25,"x",1.9,.5),u(r.sw,-39.75,-7,"z",1.6,.5),u(r.se,39.75,-7,"z",1.6,.5),u(r.pw,-46.5,-5.25,"x",1.9,.5),u(r.pe,53,-5.25,"x",1.9,.5),u(r.sw,-39.75,-7,"z",1.6,.5,1,Se),u(r.se,35.25,-5.25,"x",1.9,.5,1,Se),u(r.sw,-30.75,-7,"z",1.6,.5,1,Se+.06),u(r.se,30.75,-7,"z",1.6,.5,1,Se+.06),u(r.up,-15.25,-6,"z",1.5,.5,1,Se+.06),u(r.up,15.25,2,"z",1.5,.5,1,Se+.06);for(let T of Object.values(st))u(r.dn,T,-14.75,"x",1.9,.5,-1,nn);u(r.dn,-30.75,-16.8,"z",1.9,.5,-1,nn),u(r.dn,30.75,-16.8,"z",1.9,.5,-1,nn),u(r.dn,0,-9,"z",1.9,.5,-1,nn),u(r.dn,15.5,-9,"z",1.9,.5,-1,nn);let _=(T,S,C,D,k,X,$,z,I=at)=>{s=T;let F=e;e=I;let B=S==="s"||S==="n",H=S==="s"?8.25:S==="n"?-18.25:S==="w"?-56.25:56.25,K=S==="s"||S==="e"?.05:-.05,wt=B?0:Math.PI/2;B?m(C,H,wt,D,k.v0,k.v1,.58):m(H,C,wt,D,k.v0,k.v1,.58),B?g(C,H+K,wt,D,k.v0,k.v1,X,$):g(H+K,C,wt,D,k.v0,k.v1,X,$),z&&(B?A(C,H-Math.sign(K)*.39,wt,D,k.v1,z):A(H-Math.sign(K)*.39,C,wt,D,k.v1,z)),e=F};for(let T of G)_(r.pw,"s",T,1.7,jt,2,7,t.curtainRed);for(let T of[-2,5])_(r.pw,"w",T,1.7,jt,2,7,t.curtainRed);for(let T of[-52,-44])_(r.pw,"n",T,1.4,N,2,4,t.curtain);for(let T of[-14.5,-9.5])_(r.pw,"w",T,1.4,N,2,4,t.curtain);for(let T of Rt)_(r.pe,"s",T,2.2,Qt,3,3),_(r.gm,"s",T,1.4,Ut,2,3,t.curtainBlue,Se);for(let T of[-2,5])_(r.pe,"e",T,2.2,Qt,3,3),_(r.gm,"e",T,1.4,Ut,2,3,t.curtainBlue,Se);for(let T of[44,52])_(r.pe,"n",T,1.7,he,2,4);for(let T of[-14.5,-9.5])_(r.pe,"e",T,1.7,he,2,4);_(r.sw,"n",-35.25,2.2,Wt,3,5),_(r.se,"n",35.25,2.2,Wt,3,5);let b=(T,S,C,D,k,X=t.ceil)=>{let $=qn[S];s=T,C&&s.floor(C,$.x0,$.x1,$.z0,$.z1,D),k&&s.floor(X,$.x0,$.x1,$.z0,$.z1,D+k,!1)};b(r.pw,"ball",t.parquet,at,Ei),b(r.pw,"book",t.parquet,at,zn),b(r.pe,"gym",t.parquet,at,Ei),b(r.pe,"pool",null,at,zn),b(r.ob,"obs",t.carpetDark,Se,zr,t.stars),b(r.gm,"game",t.parquet,Se,zr),b(r.sw,"wst",null,at,Ei),b(r.se,"est",null,at,Ei),b(r.dn,"tun",t.marble,nn,Bs),b(r.dn,"safe",t.stone,nn,Bs),b(r.dn,"sit",t.carpetDark,nn,Bs),b(r.dn,"club",t.dark,nn,Bs,t.dark),b(r.dn,"gar",t.concrete,nn,Bs,t.concrete);{let T=qn.pool,S=ai;s=r.pe;for(let[k,X,$,z]of[[T.x0,S.x0,T.z0,T.z1],[S.x1,T.x1,T.z0,T.z1],[S.x0,S.x1,T.z0,S.z0],[S.x0,S.x1,S.z1,T.z1]])s.floor(t.tile,k,X,$,z,at);let C=at-S.d,D=S.x0+4;s.quad(t.azure,[[S.x0,at,S.z1],[D,C,S.z1],[D,C,S.z0],[S.x0,at,S.z0]],[[0,0],[4,0],[4,8],[0,8]]),s.floor(t.azure,D,S.x1,S.z0,S.z1,C);for(let[k,X]of[[[S.x0,S.z0],[S.x1,S.z0]],[[S.x1,S.z0],[S.x1,S.z1]],[[S.x1,S.z1],[S.x0,S.z1]]])d(t.azure,new Hi("x","x",k,X,1),C,at,[]);for(let k of[S.z0-.15,S.z1+.15])s.slab(t.trim,(S.x0+S.x1)/2,at,k,S.x1-S.x0+.6,.03,.3);s.slab(t.trim,S.x1+.15,at,1.5,.3,.03,S.z1-S.z0);for(let k of[-.5,1.5,3.5])s.floor(t.navy,D,S.x1,k-.1,k+.1,C+.01);s.floor(t.pool,S.x0+.3,S.x1,S.z0,S.z1,at-.12)}}s=r.low;function Lt(u,_,b){s=_;let T=15,S=(u.z0-u.z1)/T,C=u.h/T,D=u.xa-u.x0,k=u.x0+D/2,X=u.x1-D/2,$=(u.x0+u.x1)/2,z=u.xb-u.xa;for(let qt=0;qt<T;qt++){let Ue=u.z0-S*(qt+.5),sn=C*(qt+1),Nn=u.h+C*(T-qt),On=S+.001;s.slab(t.trim,k,at,Ue,D,sn,On),s.slab(t.red,k,at+sn,Ue,1.5,.012,On),s.slab(t.trim,X,at,Ue,D,Nn,On),s.slab(t.red,X,at+Nn,Ue,1.5,.012,On)}let I=26,F=(u.z0-u.z1)/I,B=(at-nn)/I;for(let qt=0;qt<I;qt++){let Ue=u.z0-F*(qt+.5),sn=at-B*(qt+1);s.slab(t.stone,$,sn-.3,Ue,z,.3,F+.001),s.slab(t.red,$,sn,Ue,1.7,.012,F+.001)}s.floor(t.marble,u.x0,u.x1,u.z0,u.zs,at),s.box(t.trim,$,at+u.h-.16,(u.zn+u.z1)/2,u.x1-u.x0,.3,u.z1-u.zn),s.floor(t.stone,u.x0,u.x1,u.zn,u.z1,at+u.h),s.box(t.trim,$,Se-.13,(u.z0+u.zs)/2,u.x1-u.x0,.24,u.zs-u.z0),s.floor(t.stone,u.x0,u.x1,u.z0,u.zs,Se),s.floor(t.marble,u.x0,u.x1,u.zn,u.z1,nn);let H=(qt,Ue,sn=[])=>d(t.wallTun,new Hi("x","x",qt,Ue,1),nn,at,sn),K=[{u0:0,u1:0,v0:nn,v1:nn+3}],wt=(qt,Ue)=>(K[0].u0=Math.abs(qt-Ue)-.95,K[0].u1=K[0].u0+1.9,K);H([u.x0,u.zn],[u.x1,u.zn]),H([u.x0,u.z1],[u.x0,u.zn],b>0?wt(-16.8,u.z1):[]),H([u.x1,u.zn],[u.x1,u.z1],b<0?wt(-16.8,u.zn):[]),H([u.xa,u.z1],[u.x0,u.z1]),H([u.x1,u.z1],[u.xb,u.z1]),H([u.xa,u.z0],[u.xa,u.z1]),H([u.xb,u.z1],[u.xb,u.z0]);let ee=at+u.h;Ge([u.xa,at,u.z0],[u.xa,ee,u.z1]),Ge([u.xa,ee,u.z1],[u.xb,ee,u.z1]),Ge([u.xb,ee,u.z1],[u.xb,Se,u.z0]),Ge([u.xb,Se,u.z0],[u.x0,Se,u.z0]),Te=2,Jt(u.xa,u.z0,u.xa,u.z1),Jt(u.xb,u.z0,u.xb,u.z1),Jt(u.xa,u.z1,u.xb,u.z1),Te=0,Jt(u.xb,u.z0,u.x1,u.z0),Te=1,Jt(u.x0,u.z0,u.xb,u.z0),Te=-1,Jt(u.xa,u.z0,u.xa,u.z1),Jt(u.xb,u.z0,u.xb,u.z1),Jt(u.x0,u.z1,u.xa,u.z1),Jt(u.xb,u.z1,u.x1,u.z1),Jt(u.x0,u.zn,u.x1,u.zn);for(let qt of[u.x0,u.x1])qt===u.x0==b>0?(Jt(qt,u.zn,qt,-17.75),Jt(qt,-15.85,qt,u.z1)):Jt(qt,u.zn,qt,u.z1);Te=0;let me=b<0?Ht:Bt,Ae=(qt,Ue,sn,Nn,On)=>{let He=qt===me.n||qt===me.s?[qt.uOf(Ue,qt.A[1]),qt.uOf(sn,qt.A[1])]:[qt.uOf(qt.A[0],Ue),qt.uOf(qt.A[0],sn)];qt.block.push({u0:Math.min(...He),u1:Math.max(...He),v0:Nn,v1:On})};Ae(me.n,u.x0,u.x1,0,u.h+.06);for(let qt=0;qt<T;qt++){let Ue=u.z0-S*qt;Ae(me.w,Ue,Ue-S,0,C*(qt+1)+.06),Ae(me.e,Ue,Ue-S,0,u.h+C*(T-qt)+.06)}for(let qt of[me.w,me.e])Ae(qt,u.zn,u.z1,0,u.h+.06),Ae(qt,u.z0,u.zs,4.8,5.2);Ae(me.s,u.x0,u.x1,4.8,5.2)}for(let u of[-1,1])s.slab(t.wood,u*1.02,e,7.45,.07,3.05,.95),s.ball(t.gold,u*.95,e+1.1,7.1,.05,8);let kt=qn;s.floor(t.marble,kt.hall.x0,kt.hall.x1,0,8,e),s.floor(t.parquet,kt.gallery.x0,kt.gallery.x1,-8,8,e),s.floor(t.parquet,kt.library.x0,kt.library.x1,-8,8,e),s=o;for(let u of["big","cab"])s.floor(t.parquet,kt[u].x0,kt[u].x1,kt[u].z0,kt[u].z1,e);s=a,s.floor(t.parquet,16,30,-1.75,8,e),s.floor(t.carpetDark,16,30,-8,-2.25,e);for(let u of["big","cab","dining","cinema"])s=u==="big"||u==="cab"?o:a,s.floor(t.ceil,kt[u].x0,kt[u].x1,kt[u].z0,kt[u].z1,e+i,!1);s=r.low;for(let u of["hall","gallery","library"])s.floor(t.ceil,kt[u].x0,kt[u].x1,kt[u].z0,kt[u].z1,e+i,!1);h(!0),s=r.up;for(let[u,_]of[["uhall",t.parquet],["ugal",t.parquet],["ubed",t.carpetBed]])s.floor(_,kt[u].x0,kt[u].x1,kt[u].z0,kt[u].z1,e),s.floor(t.ceil,kt[u].x0,kt[u].x1,kt[u].z0,kt[u].z1,e+i,!1);h(!1),s=r.st,s.floor(t.marble,-15,-6.6,-17,-9,at),s.floor(t.ceil,-15,-6.6,-17,-9,at+9.1,!1),s=r.gd,s.floor(t.tile,6.6,15,-17,-9,at),s.floor(t.ceil,6.6,15,-17,-9,at+zn,!1),s.floor(t.sky,7.8,13.8,-15.8,-10.2,at+zn-.05,!1);for(let u=0;u<=6;u++)s.box(t.trim,7.8+u,at+zn-.07,-13,.07,.1,5.7);for(let u of[-15.8,-13,-10.2])s.box(t.trim,10.8,at+zn-.07,u,6.1,.1,.07);s=r.low;let At=(u,_,b,T,S)=>{let C=new Pr(1,64);if(S){let D=C.attributes.position,k=C.attributes.uv;for(let X=0;X<D.count;X++)k.setXY(X,D.getX(X)*w.a*b,D.getY(X)*w.b*b)}C.scale(w.a*b,w.b*b,1),C.rotateX(T?-Math.PI/2:Math.PI/2),s.add(u,C,w.cx,_,w.cz)};At(t.parquet,e,1,!0,!0),At(t.ceil,e+i,1,!1),At(t.carpetOval,e+.015,.74,!0);{let u=new kn(1,.02,6,64);u.scale(w.a*.62,w.b*.62,2),u.rotateX(Math.PI/2),s.add(t.trim,u,w.cx,e+i-.02,w.cz)}h(!0),s=r.up,At(t.parquet,e,1,!0,!0),At(t.ceil,e+i,1,!1),At(t.carpetOval,e+.015,.62,!0),h(!1),s=r.low,s.slab(t.redEdge,0,e,4,1.8,.012,7.7),s.slab(t.red,0,e,4,1.62,.02,7.7);let oe=(u,_,b=1)=>{let T=Te===1?.85:1.5*Math.min(1,b),S=e+i-T;s.cyl(t.gold,u,S,_,.02,.02,T,6);for(let[C,D,k]of[[.62*b,10,-.08],[.36*b,6,.28]]){let X=new kn(C,.022,6,36);X.rotateX(Math.PI/2),s.add(t.gold,X,u,S+k,_);for(let $=0;$<D;$++){let z=$/D*2*Math.PI,I=u+Math.cos(z)*C,F=_+Math.sin(z)*C;s.cyl(t.trim,I,S+k,F,.02,.02,.12,6),s.ball(t.bulb,I,S+k+.16,F,.042,8),$%2===0&&s.box(t.gold,u+Math.cos(z)*C/2,S+k,_+Math.sin(z)*C/2,C,.016,.016,-z)}}};oe(0,4),oe(0,-5.2),oe(10.1,1),s.floor(t.sky,-11.7,-8.55,-5.6,5.6,e+i-.05,!1);for(let u=0;u<=7;u++)s.box(t.trim,-10.125,e+i-.07,-5.6+11.2*u/7,3.3,.1,u%7?.06:.16);for(let u of[-11.7,-10.125,-8.55])s.box(t.trim,u,e+i-.07,0,u===-10.125?.06:.16,.1,11.3);let Xt=(u,_,b,T,S,C,D,k=0,X=.05)=>s.add(u,new sl(S,C,D,2,X),_,b+C/2,T,k),Mt=(u,_,b,T,S=0)=>{let C=new un(b,T);C.rotateX(-Math.PI/2),s.add(t.shade,C,u,e+.028,_,S)},bt=(u,_,b,T,S)=>_i.push([u-b/2,u+b/2,_-T/2,_+T/2],S),Gt=(u,_,b,T,S,C,D=.06)=>{for(let k of[-1,1])for(let X of[-1,1])s.slab(u,_+k*(T/2-D/2),e,b+X*(S/2-D/2),D,C,D)},le=(u,_,b,T)=>{for(let S of yi){if(S.fy!==e||S instanceof Wi)continue;let C=S.uOf(u,_),D=(u-S.A[0])*S.n[0]+(_-S.A[1])*S.n[1];D>0&&D<b+.14&&C>-b&&C<S.L+b&&S.block.push({u0:C-b,u1:C+b,v0:0,v1:T})}};for(let u of[-3.6,1]){Mt(-10.1,u,1.3,2.7),Xt(t.leather,-10.1,e+.36,u,.72,.14,2),Gt(t.wood,-10.1,u,.64,1.9,.37),bt(-10.1,u,.7,2,.5);for(let _ of[-.5,.5])pn(-10.1,u+_,null,.5,[-11.1,u+_])}for(let u of[-1,1]){let _=u*4.42,b=1.5;Mt(_,b,1,1.9),s.slab(t.stone,_,e+.82,b,.5,.05,1.35),s.slab(t.gold,_,e+.74,b,.42,.08,1.25),Gt(t.gold,_,b,.42,1.25,.76,.05),bt(_,b,.5,1.35),le(_,b,.34,1.62),le(_,b,.74,.9),s.cyl(t.trim,_,e+.87,b,.08,.15,.3,14);for(let T=0;T<26;T++){let S=l()*6.28,C=l()*.24;s.ball(T%3?t.leaf2:t.flower,_+Math.cos(S)*C,e+1.24+l()*.26,b+Math.sin(S)*C,.05+l()*.035,6)}}let Nt=(u,_)=>{Mt(u,_,1,1),s.cyl(t.pot,u,e,_,.2,.28,.46,14);for(let b=0;b<16;b++){let T=b*2.4,S=.1+l()*.34;s.ball(b%2?t.leaf:t.leaf2,u+Math.cos(T)*S,e+.75+l()*.95,_+Math.sin(T)*S,.17+l()*.09,7)}Me.push([u,_,.32]),le(u,_,.71,1.96)};Nt(-14.4,7.3),Nt(-5.85,-7.4),Nt(4.2,7.3),Nt(-4.2,7.3);{Mt(0,-9.6,2.9,1.9),s.slab(t.wood,0,e+.74,-9.6,2.15,.07,1.12);for(let _ of[-1,1]){s.slab(t.wood,_*.76,e,-9.6,.56,.74,1);for(let b of[0,1,2])_>0&&b===2||(s.slab(t.wood,_*.76,e+.08+b*.21,-9.6-.5,.46,.18,.04),s.ball(t.gold,_*.76,e+.17+b*.21,-9.6-.53,.02,6))}s.slab(t.wood,0,e+.08,-9.6+.42,1,.66,.06);for(let _ of[-.72,0,.72])s.slab(t.gold,_,e+.14,-9.6+(_?.505:.455),_?.4:.7,.46,.012),s.slab(t.wood,_,e+.16,-9.6+(_?.51:.46),_?.36:.66,.42,.014);bt(0,-9.6,2.15,1.12,.81),s.slab(t.leather,0,e+.81,-9.6-.05,.8,.008,.5),s.slab(t.paper,.06,e+.82,-9.6-.06,.24,.006,.32,.1),s.slab(t.navy,-.72,e+.81,-9.6,.2,.05,.28,.2),s.slab(t.red,-.72,e+.86,-9.6,.18,.04,.26,.05),s.cyl(t.gold,.8,e+.81,-9.6+.1,.09,.02,.3,12),s.cyl(t.green,.8,e+1.1,-9.6+.1,.19,.1,.16,16),Mt(0,-9.6-1.15,1.2,1.2),Xt(t.leather,0,e+.42,-9.6-1.1,.66,.14,.62),Xt(t.leather,0,e+.5,-9.6-1.42,.64,.85,.14);for(let _ of[-1,1])Xt(t.leather,_*.34,e+.5,-9.6-1.1,.09,.24,.5,0,.03);s.cyl(t.dark,0,e+.06,-9.6-1.1,.05,.05,.38,8),s.cyl(t.dark,0,e,-9.6-1.1,.32,.28,.06,10),Me.push([0,-9.6-1.1,.38]),pn(0,-9.6-1.05,Math.PI,.56,[.95,-9.6-1.25]);for(let _ of[-1,1]){let b=_*1.75,T=-5.6;Mt(b,T,1.5,2.9),Xt(t.sofa,b,e+.1,T,.92,.34,2.15),Xt(t.sofa,b+_*.36,e+.3,T,.24,.56,2.15);for(let S of[-1,1])Xt(t.sofa,b,e+.2,T+S*1,.9,.44,.2),Xt(t.sofa,b-_*.06,e+.4,T+S*.46,.64,.14,.88),Xt(t.cushion,b+_*.14,e+.52,T+S*.7,.14,.36,.36);bt(b,T,.95,2.2,.54);for(let S of[-.46,.46])pn(b-_*.08,T+S,_*Math.PI/2,.54,[b-_*.82,T+S])}Mt(0,-5.6,1.4,1.9),s.slab(t.wood,0,e+.4,-5.6,.85,.05,1.35),Gt(t.wood,0,-5.6,.78,1.26,.4),s.cyl(t.trim,0,e+.45,-5.6,.14,.2,.08,16);for(let _=0;_<9;_++)s.ball(t.flower2,(l()-.5)*.26,e+.56+l()*.05,-5.6+(l()-.5)*.26,.055,7);bt(0,-5.6,.85,1.35,.45)}let we=(u,_,b,T,S=!0)=>{let C=Math.cos(b),D=Math.sin(b),k=($,z,I,F,B,H,K)=>s.slab($,u+z*C+F*D,e+I,_-z*D+F*C,B,H,K,b);k(T,0,.42,0,.48,.07,.46),k(t.wood,0,.38,0,.5,.05,.48),k(T,0,.56,.215,.4,.46,.05);for(let $ of[-1,1])k(t.wood,$*.22,0,.22,.045,1.08,.045),k(t.wood,$*.22,0,-.2,.045,.4,.045);k(t.wood,0,1.04,.22,.5,.07,.05),Me.push([u,_,.24],.49);let X=S?1:-1;pn(u,_,b,.49,[u+D*.8*X,_+C*.8*X])};s=o;{oe(-19.6,-3.5,1.15),oe(-26.4,-3.5,1.15);let u=new un(6.4,9.6);u.rotateX(-Math.PI/2),u.rotateY(Math.PI/2),s.add(t.rug,u,-23,e+.014,-3.5);for(let C of[-20.4,-25.6]){Mt(C,-3.5,1.3,2.7),Xt(t.cushion,C,e+.36,-3.5,.72,.14,2),Gt(t.gold,C,-3.5,.64,1.9,.37),bt(C,-3.5,.7,2,.5);for(let D of[-.5,.5])pn(C,-3.5+D,null,.5,[C+(C<-23?.95:-.95),-3.5+D])}let _=-28,b=-6.1,T=new fs;T.moveTo(-.75,.75),T.lineTo(.75,.75),T.lineTo(.75,-.1),T.bezierCurveTo(.75,-.7,.15,-.55,.05,-1.1),T.bezierCurveTo(-.05,-1.45,-.75,-1.4,-.75,-.9),T.closePath();let S=new yo(T,{depth:.28,bevelEnabled:!1,curveSegments:10});S.rotateX(Math.PI/2),s.add(t.dark,S,_,e+1,b,0),Mt(_,b,2.4,3);for(let[C,D]of[[-.62,.6],[.62,.6],[-.4,-1]])s.cyl(t.dark,_+C,e,b+D,.04,.06,.74,8);s.slab(t.dark,_,e+.78,b+.86,1.5,.1,.26),s.slab(t.paper,_,e+.88,b+.87,1.3,.015,.2);for(let C=0;C<24;C++)[2,6,9,13,16,20].includes(C)||s.slab(t.dark,_-.62+C*.054,e+.892,b+.82,.022,.014,.11);s.slab(t.paper,_,e+1.02,b+.45,.5,.3,.02),s.slab(t.leather,_,e+.44,b+1.5,.8,.08,.36),Gt(t.dark,_,b+1.5,.74,.3,.44,.05),bt(_,b-.15,1.55,2.2),Me.push([_,b+1.5,.26],.5),pn(_,b+1.5,0,.5,[_,b+2.35]),Nt(-29.4,.4),Nt(-16.6,.4),Nt(-16.6,-7.4)}{oe(-23,4.75,1.1);let u=-23,_=4.75;Mt(u,_,8.4,3.2);let b=new ke(1,1,.08,40);b.scale(3.6,1,.95),s.add(t.wood,b,u,e+.76,_);let T=new ke(1,1,.03,40);T.scale(3.45,1,.82),s.add(t.leather,T,u,e+.805,_);for(let S of[-1.9,0,1.9])s.slab(t.wood,u+S,e,_,.5,.72,.7);for(let[S,C]of[[-3,.5],[-2,.72],[-1,.85],[0,.88],[1,.85],[2,.72],[3,.5]])_i.push([u+S-.5,u+S+.5,_-C,_+C],.82);for(let S of[-2.4,-1.2,0,1.2,2.4])for(let C of[-1,1])we(u+S,_+C*(1.28-Math.abs(S)*.09),C>0?0:Math.PI,t.leather),s.slab(t.paper,u+S,e+.82,_+C*.5,.22,.006,.3);we(u-4.05,_,-Math.PI/2,t.red),we(u+4.05,_,Math.PI/2,t.red);for(let S of[-1.7,1.7])s.cyl(t.gold,u+S,e+.82,_,.09,.02,.3,12),s.cyl(t.green,u+S,e+1.1,_,.19,.1,.16,14);Nt(-29.4,7.3),Nt(-16.6,2.1)}s=a;{oe(19.6,3.1),oe(26.4,3.1);let u=23,_=3.4,b=new un(4.6,10.6);b.rotateX(-Math.PI/2),b.rotateY(Math.PI/2),s.add(t.rug,b,u,e+.014,_),Mt(u,_,9,2.6),s.slab(t.trim,u,e+.3,_,7.4,.44,1.36),s.slab(t.trim,u,e+.74,_,7.5,.04,1.46),Gt(t.wood,u,_,7.1,1.1,.4,.1),bt(u,_,7.5,1.46,.78);for(let T of[-3,-1.8,-.6,.6,1.8,3])for(let S of[-1,1])we(u+T,_+S*1.12,S>0?0:Math.PI,t.curtainRed),s.cyl(t.paper,u+T,e+.78,_+S*.5,.12,.14,.015,16),s.cyl(t.gold,u+T+.2,e+.78,_+S*.3,.035,.045,.13,8);we(u-4.15,_,-Math.PI/2,t.curtainRed),we(u+4.15,_,Math.PI/2,t.curtainRed);for(let T of[-2.4,0,2.4]){s.cyl(t.gold,u+T,e+.78,_,.08,.025,.34,10);for(let S of[-.14,0,.14])s.cyl(t.trim,u+T+S,e+1.12,_,.014,.014,.16,6),s.ball(t.bulb,u+T+S,e+1.3,_,.024,6);if(s.box(t.gold,u+T,e+1.12,_,.32,.02,.03),T)for(let S=0;S<8;S++)s.ball(S%2?t.flower2:t.leaf2,u+T-1.2*Math.sign(T)+(l()-.5)*.3,e+.88+l()*.1,_+(l()-.5)*.3,.07,6)}Nt(29.4,7.3),Nt(16.6,7.3),Nt(29.4,-1.1)}{ut.e.block.push({u0:ut.e.L/2-2.4,u1:ut.e.L/2+2.4,v0:1,v1:4.05});let u=ut.e,_=u.L/2,b=u.at(_-2.35),T=u.at(_+2.35),S=$=>[$.x+$.nx*.006,$.z+$.nz*.006],[C,D]=S(b),[k,X]=S(T);s.quad(t.paper,[[C,e+1.05,D],[k,e+1.05,X],[k,e+4,X],[C,e+4,D]]);for(let $ of[20.6,22.9,25.2])for(let z of[-1.65,-.55,.55,1.65]){let I=-5.12+z;s.slab(t.red,$,e+.16,I,.66,.3,.74),s.slab(t.red,$-.32,e+.3,I,.16,.8,.74);for(let F of[-1,1])s.slab(t.dark,$-.02,e+.1,I+F*.46,.7,.56,.12);pn($+.02,I,-Math.PI/2,.48,[$+.85,I])}for(let $ of[20.6,22.9,25.2])bt($-.05,-5.12,.85,4.5,.48),Mt($,-5.12,1.6,5.4);for(let $ of[19,27.4])for(let z of[-7.9,-2.35]){let I=z<-5?1:-1;if(!($<20&&I<0)){s.box(t.gold,$,e+2.5,z+I*.06,.16,.34,.1);{let F=I>0?ut.n:ut.s,B=F.uOf($,F.A[1]);F.block.push({u0:B-.12,u1:B+.12,v0:2.28,v1:2.86})}s.ball(t.bulb,$,e+2.76,z+I*.12,.07,10)}}}s=r.low;let Y=[],Dt,nt=["#6d2a26","#274336","#2b3b58","#7a5a2c","#3c2a22","#8b7a5a","#4b2f49","#a08a5c","#5a2020","#1f3a40"];function Pt(u,_,b,T){let S=Math.cos(T),C=Math.sin(T),D=(F,B)=>[u+F*S+B*C,_-F*C+B*S],k=.4,X=3.25,$=(F,B,H,K,wt,ee,me)=>{let[Ae,qt]=D(B,K);s.slab(F,Ae,e+H,qt,wt,ee,me,T)};$(t.wood,0,0,.03,b,X,.05);for(let F of[-1,1])$(t.wood,F*(b/2-.03),0,k/2,.07,X,k);$(t.wood,0,X,k/2,b+.1,.12,k+.1),$(t.wood,0,0,k/2,b,.5,k+.04);for(let F=0;F<7;F++){let B=.52+F*.39;$(t.wood,0,B-.02,k/2,b-.1,.03,k-.02);let H=-b/2+.09;for(;H<b/2-.11;){let K=.028+l()*.034,wt=.22+l()*.1;if(l()<.05){H+=.09;continue}let[ee,me]=D(H+K/2,k-.13);Y.push([ee,e+B+.012+wt/2,me,K*.94,wt,.2,T,nt[l()*nt.length|0]]),H+=K}}let[z,I]=[D(-b/2,0),D(b/2,k+.03)];_i.push([Math.min(z[0],I[0]),Math.max(z[0],I[0]),Math.min(z[1],I[1]),Math.max(z[1],I[1])])}for(let u of[-6.35,-3.15,3.25,6.1])Pt(15,u,u>6?2.45:3.15,-Math.PI/2);for(let u of[-4.75,4.85])s.slab(t.wood,14.84,e,u,.34,3.3,.09);Z.e.block.push({u0:0,u1:Z.e.L,v0:0,v1:3.5}),Pt(6.95,-8,2.9,0);{let u=Z.n.uOf(6.95,-8);Z.n.block.push({u0:u-1.6,u1:u+1.6,v0:0,v1:3.5})}Pt(11.88,-8,.95,0);{let u=Z.n.uOf(11.88,-8);Z.n.block.push({u0:u-.55,u1:u+.55,v0:0,v1:3.5})}{for(let T of[-1,1])s.slab(t.trim,10+T*.82,e,-8+.2,.34,1.2,.4);s.slab(t.trim,10,e+1.02,-8+.2,1.98,.24,.4),s.slab(t.stone,10,e+1.26,-8+.24,2.2,.07,.52),s.slab(t.dark,10,e,-8+.03,1.32,1.04,.05),s.slab(t.stone,10,e,-8+.5,2.1,.04,1);for(let[T,S]of[[-.12,.3],[.14,-.25],[0,.05]]){let C=new ke(.055,.055,.7,8);C.rotateZ(Math.PI/2),s.add(t.trunk,C,10+T,e+.1+Math.abs(S)*.3,-8+.2,S)}for(let T=0;T<7;T++)s.add(t.fire,new Gi(.05+l()*.05,.2+l()*.22,6),10+(l()-.5)*.5,e+.3,-8+.18);s.cyl(t.gold,10-.85,e+1.33,-8+.25,.06,.02,.26,10),s.cyl(t.trim,10-.85,e+1.59,-8+.25,.018,.018,.16,6),s.cyl(t.gold,10+.85,e+1.33,-8+.25,.06,.02,.26,10),s.cyl(t.trim,10+.85,e+1.59,-8+.25,.018,.018,.16,6),_i.push([10-1.1,10+1.1,-8,-8+.55]);let b=Z.n.uOf(10,-8);Z.n.block.push({u0:b-1.15,u1:b+1.15,v0:0,v1:1.5})}{let u=new un(4.2,6.2);u.rotateX(-Math.PI/2),s.add(t.rug,u,10.1,e+.014,-2.2);for(let _ of[-1,1]){let b=10.1+_*1.35,T=-4.6,S=-_*.5;Mt(b,T,1.5,1.5);let C=Math.cos(S),D=Math.sin(S),k=($,z)=>[b+$*C+z*D,T-$*D+z*C],X=($,z,I,F,B,H)=>{let[K,wt]=k($,z);Xt(t.leather,K,e+I,wt,F,B,H,S,.06)};X(0,0,.14,.8,.3,.8),X(0,.36,.3,.8,.75,.18),X(-.36,0,.3,.16,.36,.78),X(.36,0,.3,.16,.36,.78),Me.push([b,T,.5],.46),pn(b,T,S,.46)}Mt(10.1,-.6,2.8,1.8),s.slab(t.wood,10.1,e+.73,-.6,2.1,.06,1.05),Gt(t.wood,10.1,-.6,1.95,.92,.73,.09),bt(10.1,-.6,2.1,1.05,.79),s.slab(t.navy,9.6,e+.79,-.6,.26,.06,.34,.3),s.slab(t.red,9.62,e+.85,-.6,.24,.05,.32,.1),s.slab(t.paper,10.2,e+.79,-.55,.42,.02,.3,-.1),s.cyl(t.gold,10.9,e+.79,-.6,.09,.02,.3,12),s.cyl(t.green,10.9,e+1.08,-.6,.19,.1,.16,16),s.cyl(t.wood,7.4,e,-4.9,.26,.05,.5,12);{let _=new kn(.42,.025,6,32);_.rotateX(Math.PI/2),s.add(t.wood,_,7.4,e+.86,-4.9)}for(let _ of[0,1,2])s.cyl(t.wood,7.4+Math.cos(_*2.09)*.4,e,-4.9+Math.sin(_*2.09)*.4,.02,.02,.86,6);s.ball(t.globe,7.4,e+.88,-4.9,.36,26),Mt(7.4,-4.9,1.3,1.3),Me.push([7.4,-4.9,.44])}let Ft=u=>{let _=new Va(new en(1,1,1),new Vi,u.length),b=new Pe,T=new si,S=new Wn,C=new be;return u.forEach((D,k)=>{S.set(0,D[6],0),b.compose(new V(D[0],D[1],D[2]),T.setFromEuler(S),new V(D[3],D[4],D[5])),_.setMatrixAt(k,b),_.setColorAt(k,C.set(D[7]))}),_.computeBoundingSphere(),_};Dt=Ft(Y),Y.length=0;let _e=(u,_,b,T,S=.72,C=t.wood)=>{Mt(u,_,b+.6,T+.6),s.slab(C,u,e+S-.05,_,b,.05,T),Gt(C,u,_,b-.1,T-.1,S-.05),bt(u,_,b,T,S)},Ie=(u,_,b,T=t.flower,S=t.flower2)=>{s.cyl(t.trim,u,_,b,.07,.11,.24,12);for(let C=0;C<14;C++){let D=l()*6.28,k=l()*.17;s.ball(C%3?C%2?T:S:t.leaf2,u+Math.cos(D)*k,_+.32+l()*.18,b+Math.sin(D)*k,.045+l()*.025,6)}},Oe=(u,_,b,T,S,C=t.cushion)=>{let D=Math.cos(b),k=Math.sin(b),X=(I,F,B,H,K,wt,ee,me=.05)=>Xt(I,u+F*D+B*k,e+H,_-F*k+B*D,K,wt,ee,b,me);Mt(u,_,T+.7,1.6,b),X(S,0,0,.1,T,.34,.9),X(S,0,.36,.3,T,.56,.22);for(let I of[-1,1])X(S,I*(T/2-.08),0,.2,.2,.44,.9),X(S,I*T*.23,-.05,.4,T*.42,.14,.62),X(C,I*T*.34,.16,.52,.34,.34,.13);let $=Math.abs(D)*T/2+Math.abs(k)*.45,z=Math.abs(k)*T/2+Math.abs(D)*.45;bt(u,_,$*2,z*2,.54);for(let I of[-1,1]){let F=u+I*T*.23*D,B=_-I*T*.23*k;pn(F,B,b,.54,[F-k*.95,B-D*.95])}},an=(u,_,b,T)=>{let S=Math.cos(b),C=Math.sin(b),D=(k,X,$,z,I,F)=>Xt(T,u+k*S+X*C,e+$,_-k*C+X*S,z,I,F,b,.06);Mt(u,_,1.5,1.5),D(0,0,.14,.8,.3,.8),D(0,.36,.3,.8,.75,.18),D(-.36,0,.3,.16,.36,.78),D(.36,0,.3,.16,.36,.78),Me.push([u,_,.5],.46),pn(u,_,b,.46)},Re=(u,_,b,T)=>{let S=new un(b,T);S.rotateX(-Math.PI/2),s.add(t.rug,S,u,e+.014,_)},Ge=(u,_)=>{let b=_[0]-u[0],T=_[1]-u[1],S=_[2]-u[2],C=Math.hypot(b,S),D=Math.hypot(C,T);for(let[X,$,z]of[[1,.09,t.wood],[.12,.05,t.trim]]){let I=new en(D+.05,X>.5?.07:.05,$);I.rotateZ(Math.atan2(T,C)),I.rotateY(Math.atan2(-S,b)),s.add(z,I,(u[0]+_[0])/2,(u[1]+_[1])/2+X,(u[2]+_[2])/2)}let k=Math.round(C/.24);for(let X=1;X<k;X++){let $=X/k;s.box(t.trim,u[0]+b*$,u[1]+T*$+.55,u[2]+S*$,.035,.9,.035)}for(let X of[u,_])s.slab(t.trim,X[0],X[1],X[2],.13,1.08,.13),s.ball(t.gold,X[0],X[1]+1.15,X[2],.075,10)};{s=r.st;let u=15,_=(Qn.z0-Qn.z1)/u,b=Qn.h/u,T=2.4;for(let C=0;C<u;C++){let D=Qn.z0-_*(C+.5),k=b*(C+1),X=Qn.h+b*(u-C),$=_+.001;s.slab(t.trim,-13.8,at,D,T,k,$),s.slab(t.red,-13.8,at+k,D,1.5,.012,$),s.slab(t.trim,-7.8,at,D,T,X-b*0,$),s.slab(t.red,-7.8,at+X,D,1.5,.012,$)}s.slab(t.trim,-10.8,at,-16,8.4,Qn.h-.02,2),s.floor(t.stone,-15,-6.6,-17,-15,at+Qn.h),s.box(t.trim,-10.8,Se-.13,-9.8,8.4,.24,1.6),s.floor(t.stone,-15,-6.6,-10.6,-9,Se);{let C=(D,k,X,$,z)=>{let I=D===ht.n||D===ht.s?[D.uOf(k,D.A[1]),D.uOf(X,D.A[1])]:[D.uOf(D.A[0],k),D.uOf(D.A[0],X)];D.block.push({u0:Math.min(...I),u1:Math.max(...I),v0:$,v1:z})};C(ht.n,-15,-6.6,0,Qn.h+.06);for(let D=0;D<u;D++){let k=Qn.z0-_*D;C(ht.w,k,k-_,0,b*(D+1)+.06),C(ht.e,k,k-_,0,Qn.h+b*(u-D)+.06)}for(let D of[ht.w,ht.e])C(D,-17,-15,0,Qn.h+.06),C(D,-10.65,-9,4.8,5.2);C(ht.s,-15,-6.6,4.8,5.2),C(ht.w,-10.7,-10.5,4.8,6.3)}let S=at+Qn.h;Ge([-12.6,at,-10.6],[-12.6,S,-15]),Ge([-12.6,S,-15],[-9,S,-15]),Ge([-9,S,-15],[-9,Se,-10.6]),Ge([-9,Se,-10.6],[-15,Se,-10.6]),Te=2,Jt(-12.6,-10.6,-12.6,-15),Jt(-9,-10.6,-9,-15),Jt(-12.6,-15,-9,-15),Te=0,Jt(-9,-10.6,-6.6,-10.6),Te=1,Jt(-15,-10.6,-9,-10.6),Te=0,Mt(-10.8,-14,1.6,1.6),s.slab(t.stone,-10.8,at,-14.2,.8,.9,.8),Ie(-10.8,at+.9,-14.2),bt(-10.8,-14.2,.8,.8);{let C=e;e=Se-.1,oe(-10.8,-13,1.35),e=C}}{s=r.gd;let u=(_,b,T)=>{Mt(_,b,1.5,1.5),s.cyl(t.pot,_,e,b,.32,.42,.55,14),s.cyl(t.trunk,_,e+.5,b,.07,.05,1.7*T,7);for(let S=0;S<11;S++){let C=S*2.4,D=new Gi(.16,1.25,4);D.scale(1,1,.25),D.translate(0,.62,0),D.rotateX(1.05+S%3*.28),s.add(S%2?t.leaf:t.leaf2,D,_,e+.5+1.7*T,b,C)}Me.push([_,b,.45]),le(_,b,1.3,3)};u(7.5,-16.2,1),u(14.1,-16.2,1.1),u(7.5,-9.9,.9),u(7.4,-13,.8),u(14.2,-13,.9),s.cyl(t.stone,10.8,e,-13,1.25,1.25,.45,28),s.cyl(t.water,10.8,e+.36,-13,1.08,1.08,.12,28),s.cyl(t.stone,10.8,e+.4,-13,.16,.12,.75,12),s.cyl(t.stone,10.8,e+1.1,-13,.15,.5,.12,18),s.cyl(t.water,10.8,e+1.19,-13,.45,.45,.05,18),Me.push([10.8,-13,1.25]);for(let[_,b,T]of[[10.8,-16.1,Math.PI],[10.6,-9.85,0]]){s.slab(t.wood,_,e+.4,b,1.7,.07,.46);for(let S of[-.7,.7])s.slab(t.dark,_+S,e,b,.07,.4,.4);bt(_,b,1.7,.46,.48);for(let S of[-.42,.42])pn(_+S,b,T,.48)}for(let[_,b]of[[9.2,-16.4],[12.5,-16.4],[14.4,-14.9],[14.4,-11.3],[7.2,-11.4],[7.2,-14.7]]){s.cyl(t.pot,_,e,b,.16,.22,.3,10);for(let T=0;T<9;T++){let S=T*2.4,C=.05+l()*.2;s.ball(T%3?t.leaf2:T%2?t.flower:t.flower2,_+Math.cos(S)*C,e+.4+l()*.28,b+Math.sin(S)*C,.09+l()*.05,6)}Me.push([_,b,.25])}}h(!0),s=r.up,oe(0,4,.95),Re(0,4,3.4,5.4),Mt(0,4,1.7,1.7),s.cyl(t.wood,0,e+.7,4,.62,.62,.05,28),s.cyl(t.wood,0,e,4,.3,.07,.7,12),Me.push([0,4,.62],.75),Ie(0,e+.75,4,t.flower2,t.flower),Oe(-3.95,1.45,-Math.PI/2,2,t.navy),Oe(3.95,1.45,Math.PI/2,2,t.navy),Nt(4.25,7.4),Nt(-4.25,7.4);{oe(-10.1,-3.6,.95),oe(-10.1,3.6,.95);for(let u of[-2.6,1.6]){Mt(-10.1,u,1.3,2.7),Xt(t.curtainRed,-10.1,e+.36,u,.72,.14,2),Gt(t.gold,-10.1,u,.64,1.9,.37),bt(-10.1,u,.7,2,.5);for(let _ of[-.5,.5])pn(-10.1,u+_,null,.5,[-11.1,u+_])}Nt(-14.4,7.3),Nt(-14.4,-7.3),Nt(-5.9,7.3),Nt(-9.5,-7.4)}{oe(10.1,0,.95),Re(9.6,-1.2,5,7);let u=13.5,_=-4;Mt(u,_,3.6,3.2),s.slab(t.wood,u,e,_,2.5,.34,2.1),Xt(t.sofa,u,e+.32,_,2.42,.3,2.02,0,.08),Xt(t.curtainBlue,u-.45,e+.36,_,1.5,.3,2.08,0,.07);for(let b of[-.5,.5])Xt(t.paper,u+.85,e+.6,_+b,.5,.16,.8,0,.07);s.slab(t.wood,u+1.28,e,_,.1,1.35,2.1);for(let b of[-1.2,1.24])for(let T of[-1.02,1.02])s.slab(t.wood,u+b,e,_+T,.08,2.5,.08);s.slab(t.curtainBlue,u,e+2.46,_,2.62,.1,2.22);for(let b of[-1.08,1.08])s.slab(t.gold,u,e+2.4,_+b,2.6,.06,.04);s.slab(t.gold,u-1.3,e+2.4,_,.04,.06,2.2),bt(u,_,2.6,2.2),pn(u-.5,_,Math.PI/2,.62,[u-1.75,_]),yt.e.block.push({u0:yt.e.uOf(15,_-1.2),u1:yt.e.uOf(15,_+1.2),v0:0,v1:2.7});for(let b of[-1.65,1.65])_e(14.6,_+b,.55,.55,.6),s.cyl(t.gold,14.6,e+.6,_+b,.08,.02,.28,10),s.cyl(t.paper,14.6,e+.86,_+b,.16,.1,.2,14);_e(10.1,6.7,1.7,.75,.74),s.slab(t.paper,10.1,e+.74,6.6,.3,.008,.22,.2),s.cyl(t.gold,10.75,e+.74,6.8,.08,.02,.26,10),s.cyl(t.green,10.75,e+.98,6.8,.17,.09,.15,14),we(10.1,5.95,Math.PI,t.curtainBlue),an(7,-5.6,-2.4,t.cushion),an(7,-2.9,-.75,t.cushion),_e(6.2,-4.2,.6,.6,.5);{let b=yt.n,T=b.uOf(9.8,-8);s.slab(t.wood,9.8,e,-7.7,2.2,2.4,.6);for(let S of[-.55,.55])s.slab(t.trim,9.8+S,e+.1,-7.39,1,2.15,.03),s.ball(t.gold,9.8+S*.12,e+1.2,-7.35,.035,8);_i.push([8.7,10.9,-8,-7.38]),b.block.push({u0:T-1.2,u1:T+1.2,v0:0,v1:2.5})}Nt(14.4,7.3),Nt(5.95,7.3)}oe(0,-6,.95),Oe(-2.6,-6.6,-Math.PI/2,2.1,t.curtain,t.paper),Oe(2.6,-6.6,Math.PI/2,2.1,t.curtain,t.paper),Mt(0,-6.6,1.7,1.7),s.cyl(t.trim,0,e+.46,-6.6,.6,.6,.04,28),s.cyl(t.gold,0,e,-6.6,.26,.06,.46,12),Me.push([0,-6.6,.6],.5),Ie(0,e+.5,-6.6,t.flower2,t.paper),an(-1.25,-9.7,Math.PI+.45,t.sofa),an(1.25,-9.7,Math.PI-.45,t.sofa),h(!1),s=r.low,s=r.ext;let $t=15.5,fe=8.5,de=-8.5,bi=4.86,Ve=(u,_,b=[],T=qe)=>{let S=new Hi("x","x",u,_,1),C=b.map(([D,k,X,$])=>{let z=Math.abs(S.d[0])>.5?S.uOf(D,u[1]):S.uOf(u[0],D);return{u0:z-k/2,u1:z+k/2,v0:X+at,v1:$+at}});d(t.plinth,S,0,at,C),d(t.facade,S,at,T,C),p(t.trim,S,at-.06,.14,.1,C.filter(D=>D.v0<=at+.01),0),T===qe&&p(t.trim,S,at+4.55,.16,.1,[],0),p(t.trim,S,T-.75,.2,.16,[],0),p(t.trim,S,T-.3,.16,.42,[],0),p(t.trim,S,T-.14,.16,.62,[],0);for(let D=.3;D<S.L;D+=.52){let k=S.at(D);s.box(t.trim,k.x+k.nx*.2,T-.39,k.z+k.nz*.2,.2,.16,.26,Math.atan2(k.nx,k.nz))}return S},Js=[[0,2,0,3.1],...[-12.3,-7.9,7.9,12.3].map(u=>[u,1.4,N.v0,N.v1]),[-3.3,1.1,N.v0,N.v1],[3.3,1.1,N.v0,N.v1],[0,1.6,5.1,8.1],...[-12.3,-7.9,7.9,12.3].map(u=>[u,1.3,5.9,8.1]),[-3.3,1.1,5.9,8.1],[3.3,1.1,5.9,8.1]];Ve([-$t,fe],[$t,fe],Js),Ve([$t,fe],[$t,de],[[.05,1.9,0,3],[2,1.5,5.1,8.1]]),Ve([-$t,de],[-$t,fe],[[-4.8,1.9,0,3],[-6,1.5,5.1,8.1]]);for(let u of[-1,1]){let _=u*30.5,b=[19,23,27].map(T=>[u*T,1.4,N.v0,N.v1]);u>0?Ve([$t,fe],[_,fe],b,c):Ve([_,fe],[-$t,fe],b,c),u>0?Ve([_,de],[$t,de],[],c):Ve([-$t,de],[_,de],[],c),s.floor(t.roof,Math.min(u*$t,_),Math.max(u*$t,_),de,fe,c+.02);for(let T of[fe-.15,de+.15]){s.box(t.trim,u*23,c+.1,T,15,.2,.3),s.box(t.trim,u*23,c+.98,T,15,.1,.34);for(let S=0;S<=30;S++)S%6?s.cyl(t.trim,u*(15.6+S*.493),c+.2,T,.07,.05,.74,6):s.slab(t.trim,u*(15.6+S*.493),c+.2,T,.3,.74,.3)}for(let T of[19,23,27])v(u*T,at+N.v0,de-.02,Math.PI,1.4,2.7);Jt(u*$t,fe,_,fe),Jt(_,de,u*$t,de),s.slab(t.hedge,u*23,0,9.4,12.4,.7,.9),_i.push(u>0?[16.8,29.2,8.5,9.9]:[-29.2,-16.8,8.5,9.9])}Ve([$t,de],[bi,de],[[13.4,1.5,0,3]]),Ve([-bi,de],[-$t,de],[[-13.85,1.5,0,3],[-7.7,1.5,5.1,8.1]]);{Ve([-$t,-17.5],[-$t,de]),Ve([-6.1,-17.5],[-$t,-17.5],[[-10.8,2.2,3.7,7.9]]),Ve([-6.1,de],[-6.1,-17.5]),s.floor(t.roof,-$t,-6.1,-17.5,de,qe+.02);let _=[-11.2,-14.7].map(b=>[b,2,.5,4]);Ve([$t,-17.5],[6.1,-17.5],[8.3,10.8,13.3].map(b=>[b,1.8,.5,4]),c),Ve([$t,de],[$t,-17.5],_,c),Ve([6.1,-17.5],[6.1,de],_,c),s.floor(t.roof,6.1,$t,-17.5,de,c+.02),s.box(t.trim,10.8,c+.3,-17.5+.15,9.4,.5,.24);for(let b of[6.25,$t-.15])s.box(t.trim,b,c+.3,-13,.24,.5,9);Te=0,Jt(-$t,-17.5,-$t,de),Jt(-$t,-17.5,-6.1,-17.5),Jt(-6.1,-17.5,-6.1,de),Jt(6.1,-17.5,6.1,de),Jt(6.1,-17.5,$t,-17.5),Jt($t,-17.5,$t,de);for(let b of[-9.5,-15.6])v(-6.08,at+1,b,Math.PI/2,1.1,2.4);for(let b of[-10.5,-13,-15.5])v(-$t-.02,at+5.9,b,-Math.PI/2,1.1,2.1)}let fi=0,ji=0;for(let u=0;u<R.L;u+=.02){let _=R.at(u);_.z-_.nz*.45<de&&(fi||(fi=u),ji=u)}{let u=[...R.open.filter(T=>T.v0>.1).map(T=>({...T,v0:T.v0+at,v1:T.v1+at})),...Ot.open.filter(T=>T.v0>.1).map(T=>({...T,v0:T.v0+Se,v1:T.v1+Se}))];d(t.plinth,R,0,at,u,-.45,!0,fi,ji),d(t.facade,R,at,qe,u,-.45,!0,fi,ji);let _=28;for(let T=0;T<_;T++){let S=R.at(fi+(ji-fi)*T/_),C=R.at(fi+(ji-fi)*(T+1)/_),D=K=>[K.x-K.nx*.45,K.z-K.nz*.45],k=D(S),X=D(C),$=Math.hypot(X[0]-k[0],X[1]-k[1])+.1,z=-(S.nx+C.nx)/2,I=-(S.nz+C.nz)/2,F=Math.atan2(z,I),B=(k[0]+X[0])/2,H=(k[1]+X[1])/2;for(let[K,wt,ee]of[[at-.06,.14,.1],[at+4.55,.16,.1],[qe-.75,.2,.16],[qe-.3,.16,.42],[qe-.14,.16,.62]])s.box(t.trim,B+z*ee/2,K+wt/2,H+I*ee/2,$+ee*.12,wt,ee,F);s.box(t.trim,B-z*.1,qe+.94,H-I*.1,$,.14,.3,F),s.box(t.trim,B-z*.1,qe+.1,H-I*.1,$,.2,.3,F);for(let K of[-.25,.25])s.cyl(t.trim,B-z*.1+I*K*$,qe+.2,H-I*.1-z*K*$,.06,.06,.68,6);T&&Jt(k[0],k[1],X[0],X[1])}let b=new Pr(1,48);b.scale(w.a+.4,w.b+.4,1),b.rotateX(-Math.PI/2),s.add(t.roof,b,w.cx,qe+.02,w.cz)}for(let u of[7.9,12.3])v(u,at+5.95,de-.02,Math.PI,1.3,2.1);for(let u of[-6,-2,2,6])for(let _ of[-1,1])u!==(_<0?-6:2)&&v(_*($t+.02),at+6,u,_*Math.PI/2,1.3,2.1);s.floor(t.roof,-$t,$t,de,fe,qe+.02);{let u=new ke(.62,1,1.5,4,1);u.rotateY(Math.PI/4),u.scale(1.414,1,1.414),s.add(t.roof,u,0,qe+.75,0,0,12.6,1,6.2)}let Vn=(u,_,b,T,S=.36)=>{let C=Math.hypot(b-u,T-_),D=Math.atan2(-(T-_),b-u),k=(u+b)/2,X=(_+T)/2;s.box(t.trim,k,qe+.1,X,C,.2,.34,D),s.box(t.trim,k,qe+.94,X,C+.1,.14,.34,D);let $=Math.round(C/S);for(let z=0;z<=$;z++){let I=z/$,F=u+(b-u)*I,B=_+(T-_)*I;z%8===0?s.slab(t.trim,F,qe+.2,B,.4,.7,.4):s.cyl(t.trim,F,qe+.2,B,.075,.055,.68,6)}},Ce=.15;Vn(-$t+Ce,fe-Ce,-5.9,fe-Ce),Vn(5.9,fe-Ce,$t-Ce,fe-Ce),Vn(-$t+Ce,-17.5+Ce,-6.1-Ce,-17.5+Ce),Vn(-6.1-Ce,-17.5+Ce,-6.1-Ce,de+Ce),Vn(-$t+Ce,-17.5+Ce,-$t+Ce,de+Ce),Vn(bi,de+Ce,$t-Ce,de+Ce),Vn(-$t+Ce,de+Ce,-$t+Ce,fe-Ce),Vn($t-Ce,de+Ce,$t-Ce,fe-Ce);for(let u of[-10.5,10.5])for(let _ of[-3,3])s.slab(t.facade,u,qe+.6,_,1.5,2.3,.8),s.slab(t.trim,u,qe+2.9,_,1.7,.15,1);for(let u of[-1,1]){let _=u*30.5,b=u*56.5,T=Math.min(_,b),S=Math.max(_,b),C=u<0?G:Rt,D=u<0?jt:Qt,k=u<0?[-52,-44].map(I=>[I,1.4,.8,3.5]):[44,52].map(I=>[I,1.7,3.6,7.4]),X=[[-2,u<0?1.7:2.2,D.v0,D.v1],[5,u<0?1.7:2.2,D.v0,D.v1],...[-14.5,-9.5].map(I=>u<0?[I,1.4,.8,3.5]:[I,1.7,3.6,7.4]),...u>0?[[-2,1.4,5.9,8.1],[5,1.4,5.9,8.1]]:[]];Ve([T,fe],[S,fe],[...C.map(I=>[I,u<0?1.7:2.2,D.v0,D.v1]),...u>0?C.map(I=>[I,1.4,5.9,8.1]):[]]);let $=[[u<0?-2.5:.7,1.9,0,3],[-7,1.6,5.16,8.1]];if(u<0?Ve([S,fe],[S,-18.5],$):Ve([T,-18.5],[T,fe],$),u<0?Ve([T,-18.5],[T,fe],X):Ve([S,fe],[S,-18.5],X),Ve([S,-18.5],[T,-18.5],[...k,[u*35.25,2.2,3.7,7.9]]),u<0){for(let I of[-52,-44])v(I,at+5.95,-18.52,Math.PI,1.3,2.1);for(let I of[-14.5,-9.5])v(-56.52,at+5.95,I,-Math.PI/2,1.3,2.1)}s.floor(t.roof,T,S,-18.5,fe,qe+.02),Vn(T,fe-.15,S,fe-.15,.8),Vn(T,-18.35,S,-18.35,.8),Vn(T+.15,-18.5,T+.15,fe,.8),Vn(S-.15,-18.5,S-.15,fe,.8);for(let I of[30.95,41.9,46.2,56.05])s.slab(t.trim,u*I,at,fe+.08,.8,7.3+mn,.2),s.slab(t.trim,u*I,at+7+mn,fe+.1,1,.3,.3);{let I=new ke(.6,1,1.4,4,1);I.rotateY(Math.PI/4),I.scale(1.414,1,1.414),s.add(t.roof,I,u*43.5,qe+.7,1.5,0,10,1,5)}{let I=u*48,F=-11.7;s.cyl(t.trim,I,qe,F,4.6,4.5,1,32);let B=new Xn(4.3,28,9,0,6.2832,0,Math.PI/2);B.scale(1,.72,1),s.add(t.copper,B,I,qe+1,F),s.ball(t.gold,I,qe+4.3,F,.3,10)}Jt(_,fe,b,fe),Jt(b,fe,b,-18.5),Jt(b,-18.5,_,-18.5),Jt(_,-18.5,_,de),Te=1;for(let[I,F]of[[-8.5,-7.8],[-6.2,8.5]])Jt(_,I,_,F);let z=u<0?-6:2;Jt(u*$t,-8.5,u*$t,z-.75),Jt(u*$t,z+.75,u*$t,8.5);for(let I of[-8.15,8.15])Jt(u*$t,I,_,I);Te=0,s.slab(t.hedge,u*43.5,0,9.4,24,.7,.9),_i.push(u>0?[31.5,55.5,8.5,9.9]:[-55.5,-31.5,8.5,9.9])}s.box(t.plinth,0,at/2-.02,10.5,12,at-.04,4),s.floor(t.stone,-6,6,8.5,12.5,at);for(let u=0;u<6;u++)s.slab(t.stone,0,0,12.5+(u+1)*.467/2,8,at-(u+1)*.15+.15-0,(u+1)*.467);for(let u of[-1,1])s.slab(t.plinth,u*4.35,0,13.6,.7,at+.02,2.6),s.slab(t.trim,u*4.35,at,13.6,.85,.1,2.75),s.cyl(t.pot,u*4.35,at+.1,14.4,.2,.36,.5,14),s.ball(t.hedge,u*4.35,at+.85,14.4,.42,12);let Ul=[[0,0],[.6,0],[.6,.12],[.56,.16],[.56,.26],[.5,.32],[.46,.36],[.455,.4],[.45,1.8],[.425,4],[.38,6.45+mn],[.42,6.5+mn],[.42,6.56+mn],[.39,6.6+mn],[.4,6.7+mn],[.55,6.95+mn],[0,6.95+mn]].map(u=>new xt(...u)),P=(u,_)=>{s.add(t.trim,new Cr(Ul,22),u,at+.12,_),s.slab(t.trim,u,at,_,1.3,.13,1.3),s.slab(t.trim,u,at+7.05+mn,_,1.12,.15,1.12);for(let b of[-1,1]){let T=new kn(.11,.055,6,14);s.add(t.trim,T,u+b*.46,at+6.93+mn,_+.42)}Me.push([u,_,.55])};for(let u of[-4.95,-1.65,1.65,4.95])P(u,11.7);for(let u of[-4.95,4.95])s.slab(t.trim,u,at,8.62,.9,7.2+mn,.26),s.slab(t.trim,u,at+6.9+mn,8.65,1.1,.3,.36);s.box(t.trim,0,at+7.6+mn,10.45,11.3,.8,3.9),s.box(t.trim,0,at+8.06+mn,10.5,11.9,.16,4.3),s.box(t.trim,0,at+8.2+mn,10.5,12.3,.14,4.6);for(let u=-5.7;u<=5.71;u+=.52)s.box(t.trim,u,at+7.93+mn,12.5,.2,.13,.3);{let u=at+8.27+mn;((S,C,D,k,X)=>{let $=new fs;$.moveTo(-S,0),$.lineTo(S,0),$.lineTo(0,C),$.closePath();let z=new yo($,{depth:D,bevelEnabled:!1});s.add(X,z,0,u,k)})(5.6,1.95,3.8,8.5,t.facade);let b=Math.atan2(2.15,6.15),T=Math.hypot(2.15,6.15)+.12;for(let S of[-1,1]){let C=new en(T,.2,4.6);C.rotateZ(-S*b),s.add(t.trim,C,S*3.07,u+1.13,10.5);let D=new en(T*.97,.12,.3);D.rotateZ(-S*b),s.add(t.trim,D,S*2.95,u+.96,12.38)}{let S=new ke(.55,.55,.12,28);S.rotateX(Math.PI/2),s.add(t.trim,S,0,u+.82,12.32);let C=new ke(.42,.42,.06,28);C.rotateX(Math.PI/2),s.add(t.fake,C,0,u+.82,12.37)}}{let u=new ke(.13,.22,.5,6);s.cyl(t.dark,0,at+4.65,10.2,.012,.012,.25,5),s.add(t.bulb,u,0,at+4.35,10.2),s.box(t.dark,0,at+4.63,10.2,.36,.06,.36),s.box(t.dark,0,at+4.08,10.2,.24,.05,.24)}{s.box(t.trim,0,Se-.12,9.75,11,.24,2.5),s.floor(t.stone,-5.5,5.5,8.5,11,Se+.005);for(let[u,_,b,T]of[[-5.4,10.9,5.4,10.9],[-5.4,8.6,-5.4,10.9],[5.4,8.6,5.4,10.9]]){let S=Math.hypot(b-u,T-_),C=Math.atan2(-(T-_),b-u);s.box(t.trim,(u+b)/2,Se+1,(_+T)/2,S+.1,.08,.12,C),s.box(t.trim,(u+b)/2,Se+.1,(_+T)/2,S,.06,.08,C);let D=Math.round(S/.26);for(let k=0;k<=D;k++)s.box(t.trim,u+(b-u)*k/D,Se+.5,_+(T-_)*k/D,.035,.95,.035)}Te=1,Jt(-5.4,10.9,5.4,10.9),Jt(-5.4,8.5,-5.4,10.9),Jt(5.4,8.5,5.4,10.9),Jt(-5.4,8.5,-.8,8.5),Jt(.8,8.5,5.4,8.5),e=Se,we(-3,9.3,Math.PI,t.navy,!1),we(3,9.3,Math.PI,t.navy,!1),e=at,Te=0}Jt(-$t,fe,-1,fe),Jt(1,fe,$t,fe),Jt(-6.1,de,-bi,de),Jt(bi,de,6.1,de);for(let u of[-1,1])Jt(u*6,8.5,u*6,12.5),Jt(u*6,12.5,u*4,12.5),Jt(u*4,12.5,u*4,15),_i.push(u>0?[4,4.7,12.4,14.9]:[-4.7,-4,12.4,14.9]);let J=u=>{s=u>=0?r.front:r.rear},j=t.gravel;s=r.ext;{let u=new fs(Array.from({length:48},(S,C)=>new xt(Math.cos(C*Math.PI/24)*300,Math.sin(C*Math.PI/24)*300)));for(let[S,C,D,k]of[[ks.x0,ks.x1,-18,ks.z0],[Nr.x0,Nr.x1,-18,Nr.z0],[ai.x0,ai.x1,ai.z0,ai.z1]])u.holes.push(new Ds([[S,-D],[C,-D],[C,-k],[S,-k]].map(X=>new xt(...X))));let _=new Za(u);_.rotateX(-Math.PI/2);let b=_.attributes.position,T=_.attributes.uv;for(let S=0;S<b.count;S++)T.setXY(S,b.getX(S),b.getZ(S));s.add(t.grass,_,0,0,0)}let it=(u,_,b,T,S,C)=>{let D=new Pr(1,40),k=D.attributes.position,X=D.attributes.uv;for(let $=0;$<k.count;$++)X.setXY($,k.getX($)*T,k.getY($)*S);D.scale(T,S,1),D.rotateX(-Math.PI/2),s.add(u,D,_,C,b)};J(1),s.floor(j,-2.8,2.8,15,74,.02),s.floor(j,-62.5,62.5,15.6,19,.025),it(j,0,50,9.5,9.5,.03);for(let u of[-1,1])s.floor(j,u*61-1.5,u*61+1.5,0,16,.02),s.floor(j,u>0?2.8:-26,u>0?26:-2.8,37,39,.02);J(-1);for(let u of[-1,1])s.floor(j,u*61-1.5,u*61+1.5,-26,0,.02);s.floor(j,-62.5,62.5,-28,-25,.022),s.floor(j,-1.5,1.5,-45,-28,.02),s.floor(j,-41.5,-38.5,-33,-28,.02),s.floor(j,25.5,28.5,-38,-28,.02);let Q=(u,_)=>{J(_),s.cyl(t.dark,u,0,_,.12,.05,2.6,8),s.add(t.bulb,new ke(.17,.11,.36,6),u,2.82,_),s.cyl(t.dark,u,3,_,.22,.02,.16,6),Me.push([u,_,.15])};for(let u of[-1,1])for(let _ of[19.6,32.6,42,58,66])Q(u*(_>40&&_<60?10.4:3.4),_);for(let[u,_]of[[-33,-23],[33,-23],[-58.6,-22],[58.6,-22],[-58.6,12],[58.6,12],[-3,-36],[3,-36],[-43,-29],[30,-31]])Q(u,_);let zt=(u,_,b)=>{J(_);let T=Math.cos(b),S=Math.sin(b),C=(X,$,z,I,F,B,H)=>s.slab(X,u+$*T+I*S,z,_-$*S+I*T,F,B,H,b);for(let X of[-.14,.02,.18])C(t.wood,0,.42,X,1.9,.05,.13);for(let X of[.55,.74])C(t.wood,0,X,.27,1.9,.13,.04);for(let X of[-.8,.8])C(t.dark,X,0,0,.07,.42,.46),C(t.dark,X,.4,.3,.06,.5,.04);let D=Math.abs(T)*1.9+Math.abs(S)*.6,k=Math.abs(S)*1.9+Math.abs(T)*.6;bt(u,_,D,k,.5);for(let X of[-.45,.45])pn(u+X*T,_-X*S,b,.5)};for(let u of[-1,1])zt(u*8.2,45.2,u>0?2.1:-2.1),zt(u*8.2,54.8,u>0?1.05:-1.05),zt(u*4,64,u*Math.PI/2);let te=(u,_,b)=>{J(_),s.cyl(t.stone,u,0,_,2.7*b,2.7*b,.5,32),s.cyl(t.water,u,.38,_,2.45*b,2.45*b,.15,32),s.cyl(t.stone,u,.5,_,.3*b,.22*b,.9*b,14),s.cyl(t.stone,u,.45+.9*b,_,.35*b,1*b,.22,24),s.cyl(t.water,u,.6+.9*b,_,.92*b,.92*b,.09,24),Me.push([u,_,2.7*b])};for(let u of[-1,1])te(u*11.5,26,1),s.cyl(t.stone,u*11.5,1.55,26,.13,.1,.6,10),s.ball(t.stone,u*11.5,2.25,26,.16,10);te(0,50,1.7),s.cyl(t.stone,0,2,50,.3,.2,1,12),s.cyl(t.stone,0,2.9,50,.25,.95,.18,22),s.cyl(t.water,0,3.02,50,.87,.87,.08,22),s.ball(t.gold,0,3.3,50,.3,14);{let u=(_,b,T,S,C,D)=>{for(let k=0;k<9;k++){let X=k/8;s.ball(t.spray,_+Math.cos(S)*C*X,b+D*4*X*(1-X),T+Math.sin(S)*C*X,.05+X*.03,5)}};for(let _=0;_<10;_++)u(0,2.2,50,_*.628,3.4,1.3);for(let _ of[-1,1])for(let b=0;b<6;b++)u(_*11.5,1.6,26,b*1.047,1.8,.8)}for(let u of[-1,1]){s.slab(t.hedge,u*3.4,0,26,.6,.55,12),_i.push(u>0?[3.1,3.7,20,32]:[-3.7,-3.1,20,32],.55),s.slab(t.hedge,u*10.2,0,9.4,7.6,.7,.9),_i.push(u>0?[6.4,14,8.5,9.9]:[-14,-6.4,8.5,9.9]);for(let _=0;_<22;_++)s.ball(_%2?t.flower:t.flower2,u*(6.7+_*.33),.2+l()*.1,10.15+l()*.22,.13,6)}{J(1),s.floor(j,25,39,31,45,.024);for(let b of[-1,1])for(let T of[-1,1]){let S=32+b*3.7,C=38+T*3.7;s.slab(t.hedge,S,0,C,4.6,.32,4.6),bt(S,C,4.6,4.6,.32);for(let D=0;D<42;D++)s.ball(D%3?b+T?t.flower:D%2?t.rosePink:t.paper:t.leaf2,S+(l()-.5)*4.1,.38+l()*.22,C+(l()-.5)*4.1,.14+l()*.06,5)}s.cyl(t.stone,32,0,38,.5,.34,.95,14),s.cyl(t.gold,32,.95,38,.42,.42,.03,20),s.box(t.dark,32,1.1,38,.02,.28,.34),Me.push([32,38,.5]);for(let b of[-1,1])zt(32,38+b*7.6,b>0?0:Math.PI)}{J(1),s.slab(t.stone,-32,0,38,13,.03,13);for(let D=0;D<8;D++)for(let k=0;k<8;k++)s.floor((D+k)%2?t.dark:t.trim,-32+(D-4)*1.5,-32+(D-3)*1.5,38+(k-4)*1.5,38+(k-3)*1.5,.04);let S=new Cr([[0,0],[.42,0],[.42,.1],[.2,.25],[.14,.75],[.24,.8],[.12,.88],[.27,1.05],[.2,1.28],[0,1.36]].map(D=>new xt(...D)),10),C=[1.35,1.2,1.25,1.55,1.7,1.25,1.2,1.35];for(let D=0;D<8;D++)for(let[k,X]of[[0,t.dark],[1,t.dark],[6,t.paper],[7,t.paper]]){let $=-32+(D-3.5)*1.5,z=38+(k-3.5)*1.5,I=k%7?1:C[D];if(D===3&&k===6){s.add(X,S,$,.04,z-2*1.5),Me.push([$,z-2*1.5,.4]);continue}s.add(X,S,$,.04,z,0,1,I,1),k%7||(D===4?(s.box(t.gold,$,.04+1.36*I+.14,z,.08,.34,.08),s.box(t.gold,$,.04+1.36*I+.17,z,.24,.08,.08)):D===3?s.ball(t.gold,$,.04+1.36*I+.06,z,.12,8):(D===0||D===7)&&s.cyl(X,$,.04+1.36*I-.16,z,.24,.28,.24,8)),Me.push([$,z,.42])}zt(-32+7.6,38,Math.PI/2),zt(-32-7.6,38,-Math.PI/2)}{J(-1),s.cyl(t.stone,0,0,-48,4.3,4.1,.3,36);for(let u=0;u<8;u++){let _=(u+.5)*Math.PI/4,b=Math.cos(_)*3.5,T=-48+Math.sin(_)*3.5;s.cyl(t.trim,b,.3,T,.2,.16,3,12),s.slab(t.trim,b,.3,T,.5,.14,.5),s.slab(t.trim,b,3.2,T,.46,.12,.46),Me.push([b,T,.24])}{let u=new ke(4,4,.4,36);s.add(t.trim,u,0,3.5,-48);let _=new Xn(3.8,28,9,0,6.2832,0,Math.PI/2);_.scale(1,.62,1),s.add(t.copper,_,0,3.68,-48)}s.ball(t.gold,0,6.2,-48,.22,12),e=.3;for(let u of[-1,1]){let _=u*1.9;s.slab(t.stone,_,.72,-48,.5,.08,1.9);for(let b of[-.7,.7])s.slab(t.stone,_,.3,-48+b,.4,.42,.2);bt(_,-48,.5,1.9,.5);for(let b of[-.45,.45])pn(_,-48+b,u*Math.PI/2,.5)}e=at}let ne=(u,_,b,T,S,C=t.paper)=>{let D=Math.cos(T),k=Math.sin(T),X=($,z,I,F,B=1,H=1,K=1)=>{let wt=new Xn(F,10,7);wt.scale(B,H,K),s.add($,wt,u+z*k*S,_+I*S,b+z*D*S,T,S,S,S)};if(X(C,0,.16,.24,.8,.7,1.25),X(C,-.3,.24,.1,.8,.6,1.3),X(C,.22,.42,.13),X(t.beak,.37,.4,.06,1,.5,1.4),C!==t.gold)for(let $ of[-1,1])s.ball(t.dark,u+(.3*k+$*.08*D)*S,_+.46*S,b+(.3*D-$*.08*k)*S,.022*S,5)};{J(-1);let u=34,_=-47;it(t.stone,u,_,13.6,9.1,.03),it(t.water,u,_,13,8.5,.06);let b=26,T=S=>{let C=S/b*6.2832;return[u+Math.cos(C)*13.4,_+Math.sin(C)*8.9]};for(let S=0;S<b;S++){let C=T(S),D=T(S+1);Jt(...C,...D);for(let k=0;k<2;k++){let X=(k+l()*.8)/2;s.add(t.stone,new Ns(.28+l()*.25,0),C[0]+(D[0]-C[0])*X,.08,C[1]+(D[1]-C[1])*X,l()*6)}}for(let[S,C,D,k]of[[29,-44,.6,1],[30.4,-45,.8,.6],[30.9,-45.9,.7,.6],[31.5,-46.6,.9,.6],[38,-49,3.4,1.1],[41,-45,4.6,1],[34,-51,1.8,1]])ne(S,.08,C,D,k*1.5,k<.8?t.flower2:t.paper);for(let S=0;S<9;S++){let C=l()*6.28,D=.35+l()*.5;s.cyl(t.leaf2,u+Math.cos(C)*11*D,.07,_+Math.sin(C)*7*D,.4,.4,.015,10),S%3===0&&s.ball(t.rosePink,u+Math.cos(C)*11*D,.16,_+Math.sin(C)*7*D,.13,7)}for(let S=0;S<22;S++){let C=2.2+l()*2.4,D=u-Math.cos(C)*12.2,k=_+Math.sin(C)*7.9;s.cyl(t.leaf,D,0,k,.03,.01,1+l()*.7,4)}zt(27,-36,0),zt(23.4,-38.2,.5)}{J(-1);let u=7,_=3.4,b=-40-u*_/2,T=-32-u*_,S=Array(u*u).fill(!1),C=Array.from({length:u},()=>Array(u+1).fill(!0)),D=Array.from({length:u+1},()=>Array(u).fill(!0));s.floor(j,b,b+u*_,T,T+u*_,.018);let k=(I,F)=>{S[F*u+I]=!0;let B=[[1,0],[-1,0],[0,1],[0,-1]].map(H=>[l(),H]).sort((H,K)=>H[0]-K[0]);for(let[,[H,K]]of B){let wt=I+H,ee=F+K;wt<0||ee<0||wt>=u||ee>=u||S[ee*u+wt]||(H?C[F][Math.max(I,wt)]=!1:D[Math.max(F,ee)][I]=!1,k(wt,ee))}};k(3,3),D[u][3]=!1;for(let[I,F]of[[1,2],[4,5],[5,2]])C[I][F]=!1;let X=(I,F,B,H)=>{s.slab(t.hedge,I,0,F,B,2.05,H),bt(I,F,B,H)};for(let I=0;I<u;I++)for(let F=0;F<=u;F++)C[I][F]&&X(b+F*_,T+(I+.5)*_,.7,_+.7);for(let I=0;I<=u;I++)for(let F=0;F<u;F++)D[I][F]&&X(b+(F+.5)*_,T+I*_,_-.7,.7);let $=-40,z=T+3.5*_;s.slab(t.stone,$,0,z,.8,.75,.8),ne($,.75,z,.3,1.7,t.gold),bt($,z,.8,.8)}{let u=(D,k,X=1)=>{J(k),s.slab(t.plinth,D,0,k,.8*X,2.5*X,.8*X),s.slab(t.trim,D,2.5*X,k,1*X,.16,1*X),s.ball(t.trim,D,2.5*X+.4,k,.3*X,10)},_=(D,k,X,$)=>{let z=Math.hypot(X-D,$-k),I=Math.round(z/9),F=Math.atan2(-($-k),X-D);for(let B=0;B<I;B++){let H=D+(X-D)*B/I,K=k+($-k)*B/I,wt=D+(X-D)*(B+1)/I,ee=k+($-k)*(B+1)/I,me=(H+wt)/2,Ae=(K+ee)/2;u(H,K),J(Ae),s.slab(t.plinth,me,0,Ae,z/I,.45,.4,F);for(let qt of[.6,1.95])s.box(t.dark,me,qt,Ae,z/I,.06,.05,F);for(let qt=1;qt<16;qt++){let Ue=qt/16;s.cyl(t.dark,H+(wt-H)*Ue,.45,K+(ee-K)*Ue,.025,.02,1.75,4)}}},{x0:b,x1:T,z0:S,z1:C}=Gs;_(-3.6,C,b,C),_(b,C,b,S),_(b,S,T,S),_(T,S,T,C),_(T,C,3.6,C);for(let D of[-1,1]){u(D*3.6,C,1.35),J(1),s.add(t.bulb,new Xn(.3,12,8),D*3.6,4.05,C);for(let k of[.35,2.1])s.box(t.dark,D*1.6,k,C,3.05,.08,.08);for(let k=0;k<=12;k++){let X=D*(.08+k*.255);s.cyl(t.dark,X,.15,C,.03,.025,2.5+.75*(1-k/12),5),s.ball(t.gold,X,2.72+.75*(1-k/12),C,.055,6)}}}let se=(u,_,b)=>{J(_),s.cyl(t.trunk,u,0,_,.24*b,.15*b,2.6*b,7);let T=l()>.5?t.leaf:t.leaf2;for(let S=0;S<4;S++){let C=S*2.1+l(),D=S?1.05*b:0,k=new Ns((S?1.3:1.7)*b,1);s.add(T,k,u+Math.cos(C)*D,(3.4+(S?l()*1.4:1.1))*b,_+Math.sin(C)*D,l()*6)}Me.push([u,_,.3*b])},pe=(u,_,b)=>{J(_),s.cyl(t.trunk,u,0,_,.2*b,.16*b,1*b,6);for(let T=0;T<4;T++)s.add(t.fir,new Gi((1.7-T*.36)*b,1.9*b,9),u,(1.6+T*1.12)*b,_,l());Me.push([u,_,.3*b])},ue=[[-65,65,-29,21],[-6,6,14,74],[-11,11,39,61],[-42,-22,28,48],[22,42,27,49],[-16,16,21,31],[-44,39,-30,-23],[-6,6,-55,-20],[-54,-26,-58,-28],[18,50,-58,-34],[-28,28,35,41]],ce=[];for(let u=0;u<900&&ce.length<62;u++){let _=Gs.x0+4+l()*136,b=Gs.z0+4+l()*138;ue.some(T=>_>T[0]-2&&_<T[1]+2&&b>T[2]-2&&b<T[3]+2)||ce.some(T=>Math.hypot(T[0]-_,T[1]-b)<6)||(ce.push([_,b]),(l()>.72?pe:se)(_,b,1.15+l()*.6))}for(let u=0;u<76;u++){let _=u/76*6.283,b=1/Math.max(Math.abs(Math.cos(_))/72,Math.abs(Math.sin(_))/73)+9+l()*12,T=1+Math.sin(_)*b;J(T),s.add(l()>.5?t.leaf:t.hedge,new Ns(5+l()*3.4,1),Math.cos(_)*b,2.4+l()*2,T,l()*6)}e=at,i=zn,Te=0;let $e=(()=>{let u=Dr(77),_=Math.cos,b=Math.sin,T=z=>z[u()*z.length|0];Lt(ks,r.sw,-1),Lt(Nr,r.se,1);let S=(z,I,F,B,H,K,wt,ee="#1d1a16",me="#f0d58a",Ae="700 {s}px Georgia, serif",qt)=>{let sn=Math.round(1024*wt/K),Nn=Le(1024,sn,He=>{ee&&(He.fillStyle=ee,He.fillRect(0,0,1024,sn),He.strokeStyle=me,He.lineWidth=8,He.strokeRect(20,20,984,sn-40));let bn=z.split(`
`),$s=sn/bn.length*.56;for(He.fillStyle=me,He.textAlign="center",He.textBaseline="middle";$s>12&&(He.font=Ae.replace("{s}",$s|0),!bn.every(Dl=>He.measureText(Dl).width<914));$s-=3);bn.forEach((Dl,Mp)=>He.fillText(Dl,1024/2,sn/2+(Mp-(bn.length-1)/2)*$s*1.3))},1);Nn.wrapS=Nn.wrapT=cn;let On=new Vi({map:Nn});if(s.add(On,new un(K,wt),I+b(H)*.03,F,B+_(H)*.03,H),qt){let He=qt.uOf(I,B);qt.block.push({u0:He-K/2-.1,u1:He+K/2+.1,v0:F-e-wt/2-.1,v1:F-e+wt/2+.1})}},C=(z,I,F,B=t.leather,H=2)=>{let K=Math.abs(_(F)),wt=Math.abs(b(F));Mt(z,I,H*K+1.2*wt,H*wt+1.2*K),Xt(B,z,e+.36,I,H*K+.7*wt,.14,H*wt+.7*K),Gt(t.gold,z,I,(H-.1)*K+.64*wt,(H-.1)*wt+.64*K,.37),bt(z,I,H*K+.7*wt,H*wt+.7*K,.5);for(let ee of[-.5,.5])pn(z+ee*_(F),I-ee*b(F),F,.5)},D=(z,I,F,B)=>{s=z,e=I,i=F,Te=B};D(r.pw,at,Ei,0),oe(-46,1.5,2.4),oe(-37,1.5,1.9);{s.floor(t.redEdge,-42.5-6.2,-42.5+6.2,1.5-4.3,1.5+4.3,e+.008),s.floor(t.marble,-42.5-6,-42.5+6,1.5-4.1,1.5+4.1,e+.014);for(let K of[-52.6,-46.3,-37.4,-32.6])for(let wt of[-4,7])wt<0&&K===-46.3||(s.slab(t.trim,K,e,wt,.95,.2,.95),s.cyl(t.trim,K,e+.2,wt,.36,.31,7.9,18),s.slab(t.gold,K,e+8.05,wt,.8,.12,.8),s.slab(t.trim,K,e+8.17,wt,.95,.93,.95),Me.push([K,wt,.46]),le(K,wt,.5,Ei));s.slab(t.wood,-53.75,e,1.5,4.5,.4,12.96),s.slab(t.red,-53.7,e+.4,1.5,4.2,.012,1.7),s.slab(t.gold,-51.5,e+.3,1.5,.05,.1,12.96);let F=e+.4,B=-54.9,H=1.5;s.slab(t.gold,B,F,H,1.1,.3,1.2),Xt(t.curtainRed,B+.05,F+.3,H,.9,.18,.95),Xt(t.curtainRed,B-.42,F+.45,H,.16,1.5,.95),s.slab(t.gold,B-.54,F,H,.12,2.35,1.2);for(let K of[-1,1])s.slab(t.gold,B+.02,F+.3,H+K*.54,.95,.42,.13),s.ball(t.gold,B+.5,F+.78,H+K*.54,.1,8),s.ball(t.gold,B-.54,F+2.42,H+K*.5,.11,8);for(let K=0;K<5;K++)s.add(t.gold,new Gi(.09,.32,6),B-.54,F+2.5,H+(K-2)*.2);_i.push([B-.6,B+.5,H-.6,H+.6],.48),Fr.push({x:B+.08,z:H,yaw:-Math.PI/2,h:.48,out:[B+1.1,H],lv:0}),Ct.w.block.push({u0:5,u1:8,v0:0,v1:3.2});for(let K of[-1,1]){s.cyl(t.pot,-54.6,F,H+K*2.2,.24,.3,.5,12);for(let wt=0;wt<12;wt++)s.ball(wt%3?t.leaf:t.flower2,-54.6+(u()-.5)*.6,F+.7+u()*.8,H+K*2.2+(u()-.5)*.6,.16,6);Me.push([-54.6,H+K*2.2,.34])}for(let K of[-1,1]){s.slab(t.dark,-53.2,F,H+K*5.4,.8,1.5,.7);for(let[wt,ee]of[[.45,.27],[1.05,.19]]){let me=new ke(ee,ee,.04,16);me.rotateZ(Math.PI/2),s.add(t.stone,me,-52.79,F+wt,H+K*5.4)}bt(-53.2,H+K*5.4,.8,.7)}for(let K of[-49.4,-43,-40.3,-34.8])C(K,6.9,0,t.curtainRed);C(-41.8,-4.2,Math.PI,t.curtainRed)}D(r.pw,at,zn,0),oe(-48,-11.7,1.4),Re(-48,-11.7,6,7);for(let[z,I,F,B]of[[-40,-10.4,3.3,-Math.PI/2],[-40,-14.6,3.6,-Math.PI/2],[-48,-18,5.4,0],[-54.2,-5.5,2.6,Math.PI],[-50.4,-5.5,3.6,Math.PI],[-42.6,-5.5,3.4,Math.PI]]){Pt(z,I,F,B);let H=B===0?Yt.n:B===Math.PI?Yt.s:Yt.e,K=H.uOf(z,I);H.block.push({u0:K-F/2-.1,u1:K+F/2+.1,v0:0,v1:3.5})}{let z=Ro.x,I=Ro.z-.95;s.cyl(t.stone,z,e,I,1.15,1.05,.16,28),s.cyl(t.wood,z,e+.16,I,.34,.2,.74,16),s.cyl(t.gold,z,e+.86,I,.26,.3,.05,16),Me.push([z,I,.62]);let F=(B,H,K,wt,ee)=>{H.translate(K,wt,ee),H.rotateX(.42),s.add(B,H,z,e+1.05,I)};F(t.wood,new en(1.5,.05,1),0,0,0),F(t.curtainRed,new en(1.36,.03,.9),0,.04,0);for(let B of[-1,1]){F(t.paper,new en(.62,.09,.82),B*.325,.1,0);for(let H=0;H<9;H++)F(t.leather,new en(.44-H%3*.06,.004,.016),B*.325,.148,-.3+H*.075)}F(t.gold,new en(.05,.012,1),.02,.152,.06);for(let B of[-1,1])s.cyl(t.gold,z+B*1.5,e,I,.2,.03,1.25,12),s.cyl(t.trim,z+B*1.5,e+1.25,I,.035,.035,.2,8),s.ball(t.bulb,z+B*1.5,e+1.5,I,.05,8),Me.push([z+B*1.5,I,.2])}S("«Сегодня — это раньше, чем завтра»",-56,e+2.35,-12,Math.PI/2,2.6,1.2,"#2a2016","#f0d58a","italic 700 {s}px Georgia, serif",Yt.w),an(-52.4,-9,-2.2,t.leather),an(-52.4,-14.4,-.95,t.leather),an(-43.4,-14.4,.95,t.leather),Nt(-55.4,-17.3),Nt(-40.7,-17.3),D(r.ob,Se,zr,1);{for(let H=0;H<3;H++){let K=new ke(.035,.05,1.35,8);K.rotateZ(.38),s.add(t.wood,K,-51.5+_(H*2.094)*.28,e+.62,-11.7-b(H*2.094)*.28,H*2.094)}let F=new ke(.14,.19,1.9,18);F.rotateX(Math.PI/2-.55),s.add(t.gold,F,-51.5,e+1.55,-11.7);let B=new ke(.21,.21,.16,18);B.rotateX(Math.PI/2-.55),s.add(t.dark,B,-51.5,e+2.03,-11.7-.8),Me.push([-51.5,-11.7,.7]),Mt(-51.5,-11.7,2,2)}{let F=[[0,.5,t.neonY],[1.1,.1,t.stone],[1.6,.16,t.beak],[2.2,.17,t.globe],[2.8,.13,t.red],[3.6,.36,t.wood],[4.5,.3,t.redEdge]];s.cyl(t.dark,-46,e+2.9,-12,.012,.012,1.1,5),F.forEach(([B,H,K],wt)=>{let ee=wt*2.3,me=-46+_(ee)*B,Ae=-12+b(ee)*B;if(s.ball(K,me,e+2.75,Ae,H,18),wt){let qt=new kn(B,.008,4,56);qt.rotateX(Math.PI/2),s.add(t.gold,qt,-46,e+2.75,-12)}if(wt===6){let qt=new kn(.5,.05,3,32);qt.rotateX(Math.PI/2-.4),s.add(t.paper,qt,me,e+2.75,Ae)}})}for(let[z,I,F]of[[-47.5,-9,t.cushion],[-45.6,-9.4,t.curtainRed],[-43.8,-10.4,t.curtain],[-48.8,-14.6,t.sofa],[-46.6,-15.2,t.cushion],[-44.4,-14.8,t.rosePink]]){Mt(z,I,1.5,1.5);let B=new Xn(.58,16,10);B.scale(1,.62,1),s.add(F,B,z,e+.3,I),Me.push([z,I,.5],.46),pn(z,I,null,.46,[z,I+.95])}S("Звёзды сегодня бесплатно",-56,e+2.2,-11.7,Math.PI/2,3.4,.7,"#10152c","#ffe9a8",void 0,U.w),Nt(-55.4,-6.3),Nt(-55.4,-17.3),Nt(-40.6,-17.3),D(r.pe,at,zn,0),oe(38.5,-3.8),oe(49,6.9);for(let z of[38,41.2,44.4,47.6]){Mt(z,-3.9,1,2.2),s.slab(t.wood,z,e+.22,-3.9,.72,.07,1.9),Xt(t.paper,z,e+.29,-3.9+.15,.66,.1,1.5);{let F=new en(.66,.1,.75);F.translate(0,0,-.36),F.rotateX(.75),s.add(t.paper,F,z,e+.36,-3.9-.5)}Gt(t.wood,z,-3.9,.7,1.8,.22),bt(z,-3.9,.72,1.9,.4),pn(z,-3.9+.1,Math.PI,.4,[z,-3.9+1.35])}for(let[z,I,F]of[[42,3.6,t.flower],[48.5,-.8,t.flower2],[50.3,4,t.rosePink]]){let B=new kn(.45,.16,10,24);B.rotateX(Math.PI/2),s.add(F,B,z,e-.06,I)}ne(46.4,e-.22,1.6,-.9,3.1,t.flower2),Me.push([46.4,1.6,1.05]);for(let[z,I]of[[55.2,-4.2],[55.2,7.2],[32,7.2],[32,-4.2]])Nt(z,I);s.slab(t.stone,54.2,e,1.5,1.6,.42,.7),s.slab(t.navy,54.2-.3,e+.42,1.5,2.2,.06,.55),bt(54.2,1.5,1.6,.7,.48),S("Не бегать. Прыгать можно",45,e+2.35,-5,0,3.4,.75,"#0f4a63","#f2fbff","700 {s}px system-ui, sans-serif",xe.n),D(r.pe,at,Ei,0),oe(44.5,-11.7,1.9);let k=[[42,-9.6,1.7,.7],[41.5,-12.3,1.6,1.4],[41.6,-15.4,1.7,2.1],[44.6,-16.6,1.5,2.8],[48,-16.8,1.4,3.5],[51.2,-16.6,1.4,4.2],[54.2,-16.2,2.4,4.9]],X=[t.red,t.flower2,t.leaf2,t.cushion,t.beak,t.rosePink,t.gold];k.forEach(([z,I,F,B],H)=>{Mt(z,I,F+.9,F+.9),s.slab(H%2?t.wood:t.stone,z,e,I,F,B-.12,F),s.slab(X[H],z,e+B-.12,I,F+.06,.12,F+.06),bt(z,I,F,F,B),le(z,I,F*.75,B+2)}),ne(54.6,e+4.9,-16.7,-2.4,1.7,t.gold),Me.push([54.6,-16.7,.4]);{let[z,I,F,B]=Eo;Mt(z,I,4.6,4.6),s.cyl(t.rubber,z,e+B-.06,I,F-.16,F-.16,.05,32);{let H=new kn(F,.11,8,36);H.rotateX(Math.PI/2),s.add(t.curtainBlue,H,z,e+B-.04,I)}for(let H=0;H<8;H++){let K=H*.785;s.cyl(t.stone,z+_(K)*F,e,I+b(K)*F,.035,.035,B-.06,6)}Me.push([z,I,F],B)}{s.slab(t.trim,55.9-.06,e+2.7,-7,.08,1.1,1.6);let F=new kn(.26,.022,6,22);F.rotateX(Math.PI/2),s.add(t.beak,F,55.9-.42,e+2.95,-7),s.ball(t.beak,54.6,e+.13,-6.6,.13,12),gt.e.block.push({u0:gt.e.uOf(56,-7)-1,u1:gt.e.uOf(56,-7)+1,v0:2,v1:4.2})}s.cyl(t.dark,50.4,e+1.9,-12,.015,.015,7.2,5),s.cyl(t.leather,50.4,e+.75,-12,.22,.22,1.2,16),Me.push([50.4,-12,.26]),Mt(50.4,-12,1,1),C(53.6,-10.9,-Math.PI/2,t.navy),S("Утка наверху. Допрыгни",56,e+5.4,-12,-Math.PI/2,2.6,.62,"#7c2a28","#ffe9a8",void 0,gt.e),s.floor(t.navy,40.4,55.6,-17.6,-5.9,e+.01),D(r.gm,Se,zr,1),Re(49.5,2,5,3.6),Re(38.8,3.2,4.6,3.4),oe(38,1.5,.95),oe(49,1.5,.95),[[41.2,t.neonP],[42.5,t.neonB],[43.8,t.neonG],[45.1,t.neonY],[46.4,t.neonP]].forEach(([z,I],F)=>{Mt(z,-4.5,1.3,1.3),s.slab(t.dark,z,e,-4.5,.82,.95,.8),s.slab(t.dark,z,e+.95,-4.5-.22,.82,1.05,.36),s.slab(I,z,e+1.72,-4.5-.02,.78,.22,.05);{let H=new un(.62,.5);H.rotateX(-.25),s.add(F%2?t.screen2:t.screen,H,z,e+1.35,-4.5+.02)}s.ball(t.red,z-.18,e+1.06,-4.5+.2,.045,8),s.cyl(t.trim,z-.18,e+.95,-4.5+.2,.012,.012,.1,5);for(let H of[.02,.14,.26])s.ball(I,z+H,e+.97,-4.5+.22,.03,6);bt(z,-4.5,.84,.84),le(z,-4.5,.6,2.1)});{Mt(49.5,2,3.6,2.4),s.slab(t.wood,49.5,e+.62,2,2.7,.2,1.5),s.slab(t.green,49.5,e+.8,2,2.46,.03,1.26),Gt(t.wood,49.5,2,2.5,1.3,.62,.14);for(let F=0;F<9;F++)s.ball(T([t.red,t.flower2,t.navy,t.paper,t.beak]),49.5+.3+F%3*.1+(F/3|0)*.02,e+.87,2-.1+(F/3|0)*.1,.04,8);s.ball(t.paper,49.5-.7,e+.87,2,.04,8),bt(49.5,2,2.7,1.5,.84)}{Mt(38.8,3.2,3.6,2.4),s.slab(t.navy,38.8,e+.7,3.2,2.7,.05,1.5),Gt(t.dark,38.8,3.2,2.5,1.3,.7),s.slab(t.paper,38.8,e+.752,3.2,2.7,.004,.03),s.slab(t.trim,38.8,e+.75,3.2,.02,.16,1.6),s.ball(t.paper,38.8+.6,e+.78,3.2+.2,.03,8);for(let F of[-1,1])s.cyl(F>0?t.red:t.dark,38.8+F*1.1,e+.755,3.2+F*.3,.09,.09,.015,14);bt(38.8,3.2,2.7,1.5,.76)}Oe(53.4,1.5,-Math.PI/2,2.4,t.navy,t.curtain),Oe(51.6,6.6,0,2.2,t.navy,t.curtain);{s.slab(t.dark,55.95-.06,e+1.15,1.5,.08,1.3,2.3);let I=new un(2.16,1.16);s.add(t.screen,I,55.95-.11,e+1.8,1.5,-Math.PI/2),E.e.block.push({u0:5,u1:8,v0:0,v1:2.7})}S("Рекорд: 1 из 1",50.5,e+2.3,-5,0,2.4,.6,"#221a3a","#ff9ccc","700 {s}px system-ui, sans-serif",E.n),Nt(55.3,7.3),Nt(31.8,7.3),Nt(55.3,-4.3);for(let[z,I,F,B,H]of[[r.sw,ks,Ht,"Книга и звёзды: налево","Вниз: подвал"],[r.se,Nr,Bt,"Паркур: направо","Вниз: подвал"]]){D(z,at,Ei,0);let K=(I.x0+I.x1)/2;e=Se-.1,oe(K,-12,1.35),e=at,S(H,K,at+1.75,I.z1+.17,0,2.4,.5,"#23211f","#f4efe2","700 {s}px system-ui, sans-serif"),S(B,I.x0+2.05,at+2.35,I.zs,Math.PI,2.2,.5,"#23211f","#f4efe2","700 {s}px system-ui, sans-serif",F.s)}for(let z of[-1,1]){D(r.ter,wh,zr,1),s.floor(t.stone,Math.min(z*15.5,z*30.5),Math.max(z*15.5,z*30.5),-8.2,8.2,wh+.004);for(let I of[19.5,26.5])for(let F of[-3.2,4]){let B=z*I;s.cyl(t.dark,B,e,F,.3,.3,.05,14),s.cyl(t.dark,B,e,F,.04,.04,2.5,6),s.cyl(t.trim,B,e+.7,F,.62,.62,.04,22);{let H=new Gi(1.7,.6,8,1,!0);s.add(F>0?t.curtainRed:t.curtain,H,B,e+2.55,F)}Me.push([B,F,.6],.75);for(let[H,K]of[[1.05,Math.PI/2],[-1.05,-Math.PI/2]])we(B+H,F,K,t.navy)}for(let I of[17.4,23,28.6])for(let F of[-7.6,7.6])if(!(F<0&&I>28)){s.slab(t.stone,z*I,e,F,2.6,.5,.6);for(let B=0;B<9;B++)s.ball(T([t.leaf,t.leaf2,t.flower,t.flower2,t.rosePink]),z*I+(B-4)*.28,e+.6+u()*.12,F+(u()-.5)*.3,.18,6);bt(z*I,F,2.6,.6)}}D(r.dn,nn,Bs,-1);for(let z=0;z<9;z++){let I=-28+z*7;s.slab(t.bulb,I,e+i-.06,-16.5,1.6,.05,.22)}s.slab(t.redEdge,0,e,-16.5,60,.012,1.1),s.slab(t.red,0,e,-16.5,60,.02,.95);let $={safe:"Сокровищница",sit:"Штаб",club:"Диско-клуб",gar:"Гараж"};for(let z in $){let I=st[z],F=ft.s;S($[z],I+2.4,e+2.15,-15,Math.PI,1.9,.45,"#23211f","#f4efe2","700 {s}px system-ui, sans-serif",F)}S("Подземный ход: 61 метр без единого поворота",0,e+2.1,-18,0,5.4,.65,"#3b2f22","#f0d58a",void 0,ft.n);for(let z of[-15.5,15.5])C(z,-17.5,0,t.leather);for(let z of[-29.7,29.7])Nt(z,-15.5);{oe(-23,-9,.8);let z=(I,F,B,H)=>{Mt(I,F,B*2.6,B*2.6),s.add(t.gold,new Gi(B,H,18),I,e+H/2,F);for(let K=0;K<70;K++){let wt=u()*6.28,ee=Math.sqrt(u())*B*1.15,me=Math.max(0,H*(1-ee/B)),Ae=new ke(.07,.07,.02,8);Ae.rotateX(u()*1.2),s.add(t.gold,Ae,I+_(wt)*ee,e+me+.03,F+b(wt)*ee,u()*6)}Me.push([I,F,B*.82])};z(-28,-5.2,1.5,1.3),z(-17.9,-5.1,1.3,1.1),z(-28.3,-12,1.1,.9);for(let I=0;I<3;I++)for(let F=0;F<5-I;F++)for(let B=0;B<2;B++)s.slab(t.gold,-23+(F-(4-I)/2)*.62,e+I*.19,-3.9+(B-.5)*.34,.54,.17,.28);bt(-23,-3.9,3.1,.75),le(-23,-3.9,1.6,.7);for(let[I,F]of[[-17.6,-12.4],[-20.2,-4.2]]){Mt(I,F,1.8,1.4),s.slab(t.wood,I,e,F,1.1,.5,.7);for(let B of[-.4,0,.4])s.slab(t.gold,I+B,e,F,.06,.51,.72);{let B=new ke(.35,.35,1.1,14,1,!1,0,Math.PI);B.rotateZ(Math.PI/2),B.rotateX(-.9),s.add(t.wood,B,I,e+.75,F-.3)}for(let B=0;B<14;B++)s.ball(T([t.gold,t.red,t.neonB,t.gold]),I+(u()-.5)*.9,e+.52,F+(u()-.5)*.5,.06,6);bt(I,F,1.1,.7)}s.cyl(t.stone,-23,e,-9,.7,.6,.16,20),s.cyl(t.navy,-23,e+.16,-9,.42,.36,.9,18),ne(-23,e+1.06,-9,Math.PI,1.3,t.gold),Me.push([-23,-9,.7]),S(`Утку руками не трогать.
Она тоже вас не трогает`,-23,e+2.35,-3,Math.PI,3.2,.95,"#2a2016","#f0d58a",void 0,vt.s)}{oe(-7.5,-8.5,.8);let z=-7.5,I=-8.6;Mt(z,I,6.4,3),s.slab(t.wood,z,e+.7,I,5.4,.07,1.7);for(let B of[-1.9,0,1.9])s.slab(t.dark,z+B,e,I,.5,.7,.8);bt(z,I,5.4,1.7,.77);for(let B of[-2,-.7,.7,2])for(let H of[-1,1])we(z+B,I+H*1.3,H>0?0:Math.PI,t.leather),s.slab(t.paper,z+B,e+.772,I+H*.5,.24,.006,.32);we(z+3.25,I,Math.PI/2,t.curtainRed),s.slab(t.red,z,e+.77,I,.2,.1,.3),s.box(t.red,z,e+.93,I,.1,.07,.36);let F=-3.03;s.slab(t.dark,z,e+.95,F,6.7,2.05,.06),[[-2.2,t.screen],[0,t.screenMap],[2.2,t.screen2]].forEach(([B,H])=>s.add(H,new un(2.05,1.75),z+B,e+1.97,F-.05,Math.PI)),_t.s.block.push({u0:3.9,u1:11.1,v0:.8,v1:3.2}),S("Тихо! Идёт ситуация",-15.25,e+2.1,-8.6,Math.PI/2,2.8,.7,"#1c2733","#8fe3ff","700 {s}px system-ui, sans-serif",_t.w),Nt(-14.6,-3.7),Nt(-14.6,-13.8),Nt(-1,-13.8)}{let F=[t.neonP,t.neonB,t.neonG,t.neonY];s.slab(t.gold,8,e,-8.7,8.5,.02,6.3);for(let H=0;H<7;H++)for(let K=0;K<5;K++)s.floor((H+K)%2?F[((H+K+1)/2+K)%4]:t.rubber,3.8+H*1.2+.04,3.8+(H+1)*1.2-.04,-11.8+K*1.24+.04,-11.8+(K+1)*1.24-.04,e+.03);s.cyl(t.dark,8,e+3.05,-8.7,.012,.012,.55,5);let B=new Ns(.42,2);s.add(t.mirror,B,8,e+2.75,-8.7);for(let H=0;H<22;H++){let K=u()*6.28;s.ball(T(F),8+_(K)*(1+u()*6),e+3.55,-8.7+b(K)*(1+u()*4.4),.06,6)}for(let[H,K]of[[1.6,t.neonP],[14,t.neonB]])for(let wt of[-3.5]){s.slab(t.dark,H,e,wt,1,1.9,.8);for(let[ee,me]of[[.5,.34],[1.3,.26]]){let Ae=new ke(me,me,.04,18);Ae.rotateX(Math.PI/2),s.add(t.stone,Ae,H,e+ee,wt-.41);let qt=new kn(me,.025,6,24);s.add(K,qt,H,e+ee,wt-.43)}bt(H,wt,1,.8),le(H,wt,.7,2.1)}s.slab(t.dark,8,e,-4.1,2.6,1,.8),s.slab(t.neonP,8,e+.3,-4.52,2.3,.06,.02),s.slab(t.neonB,8,e+.6,-4.52,2.3,.06,.02);for(let H of[-.7,.7])s.cyl(t.rubber,8+H,e+1,-4.1,.3,.3,.03,22),s.cyl(t.red,8+H,e+1.03,-4.1,.09,.09,.006,12);s.slab(t.stone,8,e+1,-4.1,.4,.06,.5),bt(8,-4.1,2.6,.8);for(let H of[.25,2.75])for(let[K,wt,ee,me]of[[8,-14.47,14.9,.04],[8,-3.03,14.9,.04]])for(let Ae of H<1?[[K-4.4,ee/2-1.6],[K+4.4,ee/2-1.6]]:[[K,ee]])s.slab(H<1?t.neonB:t.neonP,Ae[0],e+H,wt,Ae[1],.05,me);Oe(1.2,-12.6,-Math.PI/2,2,t.curtainBlue,t.rosePink),Oe(14.4,-12.6,Math.PI/2,2,t.curtainBlue,t.rosePink),S("Танцуют все, кто нашёл вход",8,e+2.1,-3,Math.PI,3.4,.7,"#120b1e","#ff8fd0","700 {s}px system-ui, sans-serif",re.s)}{for(let I of[-11.5,-8.7,-5.9])s.slab(t.bulb,23,e+i-.06,I,6,.05,.16);let z=(I,F,B=.36)=>{let H=new ke(B,B,.24,20);H.rotateX(Math.PI/2),s.add(t.rubber,H,I,e+B,F);let K=new ke(B*.55,B*.55,.26,12);K.rotateX(Math.PI/2),s.add(t.stone,K,I,e+B,F)};{Mt(22.6,-4.6,9.6,3.2),Xt(t.carBlack,22.6,e+.3,-4.6,8.2,.62,1.9,0,.16),Xt(t.carBlack,22.6+.5,e+.88,-4.6,5.6,.62,1.7,0,.18);for(let B of[-1,1]){for(let H=0;H<5;H++)s.slab(t.fake,22.6-1.75+H*1.08,e+1,-4.6+B*.853,.94,.36,.02);for(let H of[-2.9,2.9])z(22.6+H,-4.6+B*.86);s.slab(t.gold,22.6,e+.62,-4.6+B*.955,7.6,.04,.015);for(let H of[-.62,.62])s.ball(B<0?t.bulb:t.red,22.6+B*4.06,e+.66,-4.6+H,.11,10)}bt(22.6,-4.6,8.3,1.95)}{Mt(19.6,-10.6,5,3),Xt(t.carRed,19.6,e+.28,-10.6,4.1,.42,1.8,0,.14),Xt(t.carRed,19.6-1.35,e+.55,-10.6,1.4,.24,1.7,0,.1),Xt(t.carRed,19.6+1.6,e+.55,-10.6,.9,.26,1.7,0,.1);for(let B of[-1,1]){Xt(t.carRed,19.6+.2,e+.55,-10.6+B*.82,2.2,.24,.14,0,.05);for(let H of[-1.3,1.3])z(19.6+H,-10.6+B*.82,.34);for(let[H,K]of[[-2.04,t.bulb],[2.04,t.beak]])s.ball(K,19.6+H,e+.56,-10.6+B*.6,.1,10)}for(let B of[-.42,.42])Xt(t.sofa,19.6+.35,e+.42,-10.6+B,.55,.16,.62),Xt(t.sofa,19.6+.68,e+.5,-10.6+B,.16,.62,.62),pn(19.6+.32,-10.6+B,Math.PI/2,.56,[19.6+.3,-10.6+(B<0?-1.35:1.35)]);{let B=new un(1.5,.42);B.rotateX(-.5),s.add(t.glass,B,19.6-.55,e+1,-10.6,-Math.PI/2);let H=new kn(.17,.02,6,20);H.rotateY(Math.PI/2),s.add(t.dark,H,19.6-.22,e+.86,-10.6+.42)}bt(19.6,-10.6,4.15,1.85)}{s.slab(t.wood,28.4,e+.8,-13.6,2.6,.08,.7),Gt(t.dark,28.4,-13.6,2.5,.6,.8,.08);for(let B=0;B<6;B++)s.slab(T([t.red,t.navy,t.flower2,t.stone]),28.4-1+B*.4,e+.88,-13.6+(u()-.5)*.2,.24,.08+u()*.2,.16);bt(28.4,-13.6,2.6,.7),le(28.4,-13.6,1.35,1.3);for(let[B,H]of[[29.4,3],[28.6,2]])for(let K=0;K<H;K++){let wt=new kn(.26,.12,8,20);wt.rotateX(Math.PI/2),s.add(t.rubber,wt,B,e+.13+K*.24,-7.6)}Me.push([29.4,-7.6,.4]),Me.push([28.6,-7.6,.4])}S(`Лимузин длиннее,
чем дорога до магазина`,30,e+2.1,-10.4,-Math.PI/2,2.9,.9,"#23211f","#f4efe2","700 {s}px system-ui, sans-serif",ie.e),s.floor(t.flower2,24.6,24.7,-13.4,-7.6,e+.012)}return D(r.low,at,zn,0),Ft(Y)})(),tn={};for(let u in r)tn[u]=new In,n.add(tn[u]),r[u].build(tn[u],new Set([t.glass,t.ao,t.shade,t.grass,t.gravel,t.sky,t.bulb,t.pool]),new Map([[t.ao,1],[t.shade,1],[t.pool,4],[t.glass,5]]));{tn.low.add(Dt),tn.pw.add($e);let u=new To(t);u.slab(t.wood,0,0,0,.46,.18,.04),u.slab(t.wood,0,.01,.2,.42,.02,.4);for(let b of[-.2,.2])u.slab(t.wood,b,.01,.2,.02,.14,.4);u.ball(t.gold,0,.09,-.03,.02,6),u.box(t.gold,.12,.09,-.022,.03,.05,.01),u.slab(t.paper,0,.035,.16,.26,.008,.3);let _=new In;u.build(_),_.position.set(.76,at+.5,-10.1),tn.low.add(_),tn.drawer=_}return tn}var Ro={x:-48,z:-10.75},Uh={x:.76,z:-10.5};var hy=new Vi({color:"#4d86d8",transparent:!0,opacity:.5,depthWrite:!1}),Dh=(n,t)=>{let e=new qa(t,n-2*t,3,8);return e.translate(0,-n/2,0),e},hl={head:new Xn(.15,16,12),body:Dh(.6,.06),limb:Dh(.42,.042),arm:Dh(.31,.036)};function Rd(n){let t=new In,e=new In;t.add(e);let i=(f,d,p,x,y)=>{let m=new Ne(f,hy);return m.position.set(p,x,y),m.renderOrder=3,d.add(m),m};i(hl.body,e,0,.6,0),i(hl.head,e,0,.75,0);let r=(f,d,p,x)=>{let y=new In;y.position.set(d,p,0),e.add(y),i(f,y,0,0,0);let m=new In;return m.position.y=-x,y.add(m),i(f,m,0,0,0),[y,m]},s=[-1,1].map(f=>r(hl.limb,f*.09,0,.41)),o=[-1,1].map(f=>r(hl.arm,f*.13,.53,.3)),a=Yn(512,96,(f,d,p)=>{f.font="600 46px system-ui, sans-serif";let x=Math.min(d-8,f.measureText(n).width+44);f.fillStyle="rgba(16,18,22,.62)",f.beginPath(),f.moveTo((d-x)/2,10),f.lineTo((d+x)/2,10),f.lineTo((d+x)/2,p-10),f.lineTo((d-x)/2,p-10),f.fill(),f.fillStyle="#fff",f.textAlign="center",f.textBaseline="middle",f.fillText(n,d/2,p/2+2,d-40)}),l=new jn(a);l.colorSpace=rn;let c=new fo(new Rr({map:l,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}));c.scale.set(1.5,1.5*96/512,1),c.renderOrder=6,t.add(c);let h={g:t,hip:e,legs:s,arms:o,tag:c,name:n,dispose(){l.dispose(),c.material.dispose(),this.hush?.()}};return zh(h,0,0),h}function zh(n,t,e,i=0){let r=e?Math.sin(e):0;if(n.hip.position.y=t?t+.06:.83-Math.abs(r)*.02,n.tag.position.y=n.hip.position.y+1.16,n.bub&&(n.bub.position.y=n.tag.position.y+.16+n.bub.scale.y/2),n.legs.forEach(([s,o],a)=>{let l=a?-r:r;s.rotation.x=t?1.5:l*.55,o.rotation.x=t?-1.45:-Math.max(0,-l)*.7}),i>0&&!t){let s=Math.min(1,i/.3);n.legs.forEach(([o,a],l)=>{o.rotation.x=s*(l?.75:.35),a.rotation.x=-s*1.1})}n.arms.forEach(([s,o],a)=>{let l=a?r:-r;s.rotation.x=t?.5:l*.45,s.rotation.z=(a?1:-1)*.13,o.rotation.x=t?.8:.22,i>0&&!t&&(s.rotation.z=(a?1:-1)*(.13+Math.min(1,i/.3)*1.1))})}function Cd(n,t,e){n.hush?.();let i=640,r=44,s=Yn(i,10,()=>{}),o=s.getContext("2d");o.font=`600 ${r}px system-ui, sans-serif`;let a=i-56,l=[],c="",h=A=>{for(;o.measureText(A).width>a&&A.length>1;){let v=A.length-1;for(;v>1&&o.measureText(A.slice(0,v)).width>a;)v--;l.push(A.slice(0,v)),A=A.slice(v)}return A};for(let A of t.split(" ")){let v=c?c+" "+A:A;o.measureText(v).width<=a?c=v:(c&&l.push(c),c=h(A))}c&&l.push(c),l.length>3&&(l.length=3,l[2]=l[2].slice(0,-1)+"…");let f=l.length*r*1.25+40,d=Math.max(...l.map(A=>o.measureText(A).width))+48,p=Yn(i,f,A=>{A.fillStyle="rgba(250,250,246,.95)",A.beginPath();let v=(i-d)/2;A.moveTo(v,6),A.lineTo(v+d,6),A.lineTo(v+d,f-22),A.lineTo(i/2+14,f-22),A.lineTo(i/2,f-4),A.lineTo(i/2-14,f-22),A.lineTo(v,f-22),A.fill(),A.fillStyle="#17181c",A.font=`600 ${r}px system-ui, sans-serif`,A.textAlign="center",A.textBaseline="middle",l.forEach((M,N)=>A.fillText(M,i/2,16+r*1.25*(N+.5)))}),x=new jn(p);x.colorSpace=rn,x.generateMipmaps=!1,x.minFilter=Cn,x.wrapS=x.wrapT=cn;let y=new Rr({map:x,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}),m=new fo(y);m.scale.set(1.9,1.9*f/i,1),m.renderOrder=7,m.position.y=n.tag.position.y+.16+m.scale.y/2,n.g.add(m),n.bub=m;let g=setTimeout(()=>{n.hush(),e()},7e3);n.hush=()=>{clearTimeout(g),n.g.remove(m),x.dispose(),y.dispose(),n.bub=n.hush=null},e()}var Pd=["#8fb8ff","#ffb38a","#9be2a5","#f3a4d0","#ffe08a","#8fe0e6","#c9b1ff","#ff9f9f"],Id=n=>Pd[[...n].reduce((t,e)=>t*31+e.codePointAt(0)>>>0,7)%Pd.length];function Ld(n,{bubble:t,near:e,unlock:i,touch:r}){let s=0,o=!0,a=!1,l=!1,c=0,h=!1,f=0,d=0,p=new Map,x=()=>window.Auth?.me?.username,y=n("talkL"),m=(Z,w,R)=>{let rt=document.createElement(Z);return w&&(rt.className=w),R!==void 0&&(rt.textContent=R),rt},g=Z=>{n("talkE").textContent=Z||"",n("talkE").hidden=!Z},A=()=>{n("talkN").hidden=!c,n("talkN").textContent=c>9?"9+":c,n("talkBtn").setAttribute("aria-label",c?`Чат, новых сообщений: ${c}`:"Чат")},v=()=>{n("talk0").hidden=p.size>0};function M(Z,w){if(h)return;let R=n("feed"),rt=m("div"),dt=m("b","",Z);for(dt.style.color=Id(Z),rt.append(dt," "+w),R.append(rt);R.childNodes.length>3;)R.firstChild.remove();setTimeout(()=>rt.remove(),8e3)}function N(Z,w){if(p.has(Z.i))return;let R=m("div","msg"),rt=m("div","mh"),dt=m("b","",Z.n),W=new Date(Z.a);if(dt.style.color=Id(Z.n),rt.append(dt,m("time","",Number.isNaN(+W)?"":W.toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"}))),Z.n===x()||window.Auth?.isAdmin){let tt=m("button","del","Удалить");tt.type="button",tt.setAttribute("aria-label","Удалить сообщение: "+Z.t.slice(0,40)),tt.onclick=async()=>{tt.disabled=!0;try{await Auth.rpc("dom_chat_del",{p_token:Auth.token,p_id:Z.i}),R.remove(),p.delete(Z.i),v()}catch(mt){tt.disabled=!1,g(String(mt.message||mt).slice(0,120))}},rt.append(tt)}R.append(rt,m("div","mt",Z.t));let ct=y.scrollHeight-y.scrollTop-y.clientHeight<60;y.append(R),p.set(Z.i,R),(ct||Z.n===x())&&(y.scrollTop=y.scrollHeight),!w&&Z.n!==x()&&(t(Z.n,Z.t),M(Z.n,Z.t),h||(c++,A()))}async function L(){if(a||l||!x())return;a=!0;let Z=d;try{let w=await Auth.rpc("dom_chat_get",{p_token:Auth.token,p_after:s});if(Z!==d)return;for(let R of Array.isArray(w?.m)?w.m:[])Number.isFinite(R.i)&&typeof R.n=="string"&&typeof R.t=="string"&&(N({i:R.i,n:R.n.slice(0,40),t:R.t.slice(0,200),a:R.a},o),s=Math.max(s,R.i));if(Array.isArray(w?.ids)){let R=new Set(w.ids);for(let[rt,dt]of p)R.has(rt)||(dt.remove(),p.delete(rt))}o=!1,v(),f=Date.now()+(h?2500:e()?4e3:1e4)}catch(w){f=Date.now()+15e3,/find the function|does not exist|PGRST202/i.test(w.message||"")&&(l=!0,n("talkBtn").hidden=!0)}finally{a=!1}}function O(Z){Z===h||Z&&l||(h=Z,n("talk").hidden=!Z,n("talkBtn").setAttribute("aria-expanded",Z),document.body.classList.toggle("talking",Z),Z?(i(),c=0,A(),n("feed").replaceChildren(),f=0,g(),v(),y.scrollTop=y.scrollHeight,r||n("talkT").focus()):(n("talkT").blur(),n("talkBtn").focus({preventScroll:!0}),n("talkBtn").blur()))}n("talkBtn").onclick=()=>O(!h),n("talkX").onclick=()=>O(!1),n("talk").addEventListener("keydown",Z=>{Z.stopPropagation(),Z.key==="Escape"&&O(!1)}),n("talkF").onsubmit=async Z=>{Z.preventDefault();let w=n("talkT").value.trim(),R=n("talkOk");if(!(!w||R.disabled)){R.disabled=!0,g();try{await Auth.rpc("dom_say",{p_token:Auth.token,p_body:w}),n("talkT").value="",await L(),y.scrollTop=y.scrollHeight}catch(rt){g(String(rt.message||rt).slice(0,120))}R.disabled=!1,r||n("talkT").focus()}};let q=window.visualViewport;if(q){let Z=()=>n("talk").style.setProperty("--kb",Math.max(0,innerHeight-q.height-q.offsetTop)+"px");q.addEventListener("resize",Z),q.addEventListener("scroll",Z)}return{poll:L,show:O,get due(){return!l&&Date.now()>=f},get open(){return h},reset(){d++,s=0,o=!0,f=0,c=0,p.clear(),y.replaceChildren(n("talk0")),n("feed").replaceChildren(),A(),O(!1)}}}var ul=["Сегодня — это раньше, чем завтра","Если долго идти вперёд, рано или поздно окажешься не здесь.","Чем больше дом, тем дальше холодильник.","Вчера я уже был. Завтра ещё не проверял.","Я никогда не опаздываю. Просто остальные приходят раньше меня.","Половина дела лучше, чем треть, но хуже, чем всё.","Прежде чем открыть дверь, убедись, что она закрыта.","Стул придумал человек, который устал стоять.","Не бойся прыгать через стулья. Бойся стульев, которые прыгают через тебя.","Лестница ведёт вверх только тех, кто не идёт вниз.","Ночью темно не потому, что поздно, а потому, что свет выключили.","Кто рано встаёт, тот весь день об этом рассказывает.","Будущее наступит, даже если его не звать.","Отложи дело на завтра, и завтра у тебя уже будет план.","Памятник ставят тому, кто никуда не торопится. Я торопился, поэтому сразу гора.","Круглый кабинет хорош тем, что в угол не поставят.","Я не спорю. Я объясняю, почему уже прав.","Домашнее задание не волк, но смотрит так же.","Чтобы найти выход, сначала надо войти.","План был хороший. Жаль, что он не познакомился с реальностью.","Тишина это когда слышно, как думает холодильник.","Самый короткий путь тот, по которому уже не надо идти.","Любую карту можно понять, если перестать держать её вверх ногами.","Я запомнил всё, кроме того, что забыл.","Если тебя никто не видит, проверь: возможно, ты дома один.","Дождь идёт, а мы стоим. Кто из нас быстрее?","Сон это тренировка перед тем, чтобы ещё полежать.","Понедельник начинается в воскресенье вечером. Я засекал.","Великие люди тоже искали второй носок.","Ошибиться может каждый, но у меня это выходит увереннее.","Утка молчит не потому, что ей нечего сказать, а потому, что она золотая.","Если бассейн слишком глубокий, значит, пол слишком низкий.","Деньги любят счёт, а я люблю, когда он сходится.","Скромность украшает. Поэтому портретов всего восемнадцать.","Хороший совет ничего не стоит, поэтому я раздаю их пачками.","Последняя страница становится первой, если открыть книгу с конца."];function fl(n){let t=["title",[0]];for(let p=1;p<ul.length;p+=2)t.push(ul[p+1]===void 0?[p]:[p,p+1]);t.length%2&&t.push([]);let e=()=>innerWidth>=700,i=0,r=null,s=(p,x,y)=>{let m=document.createElement(p);return x&&(m.className=x),y&&(m.textContent=y),m};function o(p){let x=s("div","pg"),y=t[p];if(y==="title")return x.classList.add("ttl"),x.append(s("h2","","Большая книга мыслей"),s("p","","Записано в этом доме"),s("small","","Первая цитата настоящая. Остальные придуманы для смеха.")),x;if(!y?.length)x.classList.add("ttl"),x.append(s("p","","Здесь будет следующая мысль. Она уже в пути."));else{p===1&&x.classList.add("one");for(let m of y)x.append(s("blockquote","","«"+ul[m].replace(/\.$/,"")+"»"))}return x.append(s("i","no",String(p))),x}function a(p=0){let x=e();x&&(i-=i%2),i=Math.max(0,Math.min(t.length-(x?2:1),i));let y=n("bookP");y.className=x?"two":"",y.replaceChildren(o(i),...x?[o(i+1)]:[]),p&&(y.offsetWidth,y.classList.add(p>0?"fwd":"rev")),n("bookB").disabled=i===0,n("bookF").disabled=i+(x?2:1)>=t.length,n("bookN").textContent=`Страница ${x?`${i} и ${i+1}`:i} из ${t.length-1}`}let l=p=>{let x=i;i+=p*(e()?2:1),a(p),i===x&&(n("bookP").className=e()?"two":"")},c=()=>{r=document.activeElement,i=e()?0:1,a(),n("book").hidden=!1,n("bookF").focus()},h=()=>{n("book").hidden=!0,r?.focus?.()};n("bookB").onclick=()=>l(-1),n("bookF").onclick=()=>l(1),n("bookX").onclick=h,n("book").onclick=p=>{p.target===n("book")&&h()},n("book").addEventListener("keydown",p=>{if(p.key==="ArrowRight"||p.key==="PageDown")l(1);else if(p.key==="ArrowLeft"||p.key==="PageUp")l(-1);else if(p.key==="Escape")h();else{p.stopPropagation();return}p.preventDefault(),p.stopPropagation()});let f=null,d=n("bookP");return d.addEventListener("pointerdown",p=>{f=p.clientX}),d.addEventListener("pointerup",p=>{if(f===null)return;let x=p.clientX-f;f=null,Math.abs(x)>40&&l(x<0?1:-1)}),d.addEventListener("pointercancel",()=>{f=null}),addEventListener("resize",()=>{n("book").hidden||a()}),{open:c,close:h,get at(){return i},pages:t}}async function Ud(){{let c=fl(h=>document.getElementById(h));document.getElementById("nglBook").onclick=c.open}if(!document.documentElement.hasAttribute("data-site")||!window.Auth)return;let n=c=>document.getElementById(c),t=c=>{n("impS").textContent=c},e=n("json"),i=null;window.Site||(window.Site={toast:t}),n("imp").hidden=!1,n("impIn").onclick=()=>Auth.openLogin("login"),n("impOut").onclick=()=>Auth.logout(),n("impAdd").onclick=()=>{e.value="",e.click()};let r=()=>{let c=Auth.me,h=Auth.isAdmin;n("impIn").hidden=!!c,n("impOut").hidden=!c,n("impAdd").hidden=!h,n("impOk").hidden=!(h&&i)};await Auth.ready,Auth.onChange(c=>{i=null,r(),t(c?`Вы вошли: ${c.username}`:"")});let s=c=>typeof c=="string"&&c.length<12e5&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(c),o=(c,h,f)=>Number.isFinite(c)&&c>=h&&c<=f,a=(c,h)=>typeof c=="string"?c.slice(0,h):"",l=c=>c.wall+`
`+c.title;e.onchange=async()=>{let c=e.files[0];if(c){i=null;try{let h=JSON.parse(await c.text());if(h?.format!=="hoichikov4-dom-add"||!Array.isArray(h.items)||!h.items.length||h.items.length>60)throw 0;i=h.items.map(f=>{if(!s(f.image)||!/^[a-z]+(-[nsew])?$/.test(f.wall)||!o(f.u,0,60)||!o(f.v,0,12)||!o(f.w,.4,4.6))throw 0;return{image:f.image,wall:f.wall,u:f.u,v:f.v,w:f.w,ar:["4:5","1:1","orig"].includes(f.ar)?f.ar:"4:5",frame:a(f.frame,10),title:a(f.title,60),sub:a(f.sub,80),shift:o(f.shift,0,1)?f.shift:.5,ph:0,img:!0}}),t(`В файле картин: ${i.length}. Прежние останутся на местах.`)}catch{i=null,t("Файл не подошёл. Нужен файл с новыми картинами.")}r()}},n("impOk").onclick=async()=>{let c=n("impOk"),h={p_token:Auth.token};c.disabled=!0;try{let f=await Auth.rpc("dom_get",h);if(!f||!Array.isArray(f.items))throw new Error("расстановка не прочиталась");let d=new Set(f.items.map(l)),p=i.filter(g=>!d.has(l(g)));if(!p.length){t("Эти картины уже висят."),i=null;return}let x=[...f.items],y=0;for(let{image:g,...A}of p){let v="p"+[...crypto.getRandomValues(new Uint8Array(8))].map(M=>M.toString(16).padStart(2,"0")).join("");t(`Загружаю ${++y} из ${p.length}`),await Auth.rpc("dom_image_put",{...h,p_key:v,p_data:g}),x.push({...A,k:v})}if((await Auth.rpc("dom_save",{...h,p_items:x,p_rev:f.rev})).conflict)throw new Error("расстановку только что изменили, попробуйте ещё раз");t(`Сохранено. Добавлено картин: ${p.length}, всего ${x.length}.`),i=null}catch(f){t("Не сохранилось: "+String(f.message||f).slice(0,140))}finally{c.disabled=!1,r()}}}var uy={"4:5":.8,"1:1":1},Xi=[{id:"gold",name:"Золото",sw:"linear-gradient(135deg,#f7e3a4,#a97a2a 60%,#5a3f14)",prof:[[0,.015],[.018,.03],[.03,.026],[.075,.07],[.095,.074],[.105,.06],[.13,.05],[.14,0]]},{id:"wood",name:"Дерево",sw:"#6b4024",prof:[[0,.02],[.012,.032],[.016,.03],[.07,.05],[.085,.04],[.09,0]]},{id:"white",name:"Белая",sw:"#fbfaf6",prof:[[0,.02],[.015,.035],[.08,.045],[.09,.035],[.092,0]]},{id:"black",name:"Чёрная",sw:"#1c1b1a",prof:[[0,.03],[.004,.04],[.032,.04],[.035,0]]},{id:"none",name:"Без рамы",sw:"transparent",prof:[[0,.035],[.001,.035],[.002,0]]}],Nh=1.005,Dd=.046,Oh=.05,Fh=224/1024,fy=n=>{let t=(Xi.find(e=>e.id===n)||Xi[0]).prof;return t[t.length-1][0]};function zd(n,t,e,i=0){i&&(e=[...e,[e[e.length-1][0],-i]]);let r=[],s=[],o=[],a=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let c=0;c<4;c++){let h=a[c],f=a[(c+1)%4],d=[[0,-1],[1,0],[0,1],[-1,0]][c];for(let p=0;p+1<e.length;p++){let[x,y]=e[p],[m,g]=e[p+1],A=(w,R,rt)=>[w[0]*(n/2+R),w[1]*(t/2+R),rt],v=[A(h,m,g),A(f,m,g),A(f,x,y),A(h,x,y)],M=Math.hypot(m-x,g-y)||1,N=-(g-y)/M,L=(m-x)/M,O=[d[0]*N,d[1]*N,L],q=c%2?t:n,Z=[[0,m*3],[q,m*3],[q,x*3],[0,x*3]];for(let w of[0,1,2,0,2,3])r.push(...v[w]),s.push(...O),o.push(...Z[w])}}let l=new Ye;return l.setAttribute("position",new ge(r,3)),l.setAttribute("normal",new ge(s,3)),l.setAttribute("uv",new ge(o,2)),l}var Br={};function dy(n){if(Br[n])return Br[n];let t=[["#6d7f7a","#36454a"],["#94785a","#4a3a30"],["#6f7690","#343a4e"],["#8a6a66","#46302f"]][n%4],e=Dr(40+n),i=Yn(512,640,(r,s,o)=>{let a=r.createRadialGradient(s*.4,o*.34,30,s/2,o/2,o*.72);a.addColorStop(0,t[0]),a.addColorStop(1,t[1]),r.fillStyle=a,r.fillRect(0,0,s,o);for(let c=0;c<260;c++){r.strokeStyle=`rgba(${e()>.5?"255,255,255":"0,0,0"},${e()*.05})`,r.lineWidth=8+e()*22;let h=e()*s,f=e()*o;r.beginPath(),r.moveTo(h,f),r.lineTo(h+(e()-.5)*130,f+(e()-.5)*130),r.stroke()}let l=(c,h,f,d)=>{let p=r.createLinearGradient(f,0,d,0);return p.addColorStop(0,c),p.addColorStop(1,h),p};r.fillStyle=l("#4f565e","#2d3238",60,450),r.beginPath(),r.moveTo(34,o),r.bezierCurveTo(44,500,110,466,196,440),r.lineTo(316,440),r.bezierCurveTo(402,466,468,500,478,o),r.fill(),r.fillStyle="#ece7dc",r.beginPath(),r.moveTo(200,436),r.lineTo(312,436),r.lineTo(256,566),r.fill(),r.fillStyle="#5d6b7c",r.beginPath(),r.moveTo(244,452),r.lineTo(268,452),r.lineTo(276,540),r.lineTo(256,566),r.lineTo(236,540),r.fill(),r.fillStyle=l("#3f464d","#262a2f",160,350);for(let c of[-1,1])r.beginPath(),r.moveTo(256+c*58,432),r.lineTo(256+c*92,470),r.lineTo(256+c*66,492),r.lineTo(256+c*2,572),r.fill();r.fillStyle=l("#c9bfae","#8f8677",206,306),r.fillRect(212,356,88,66),r.beginPath(),r.ellipse(256,420,44,26,0,0,7),r.fill(),r.fillStyle=l("#e0d7c8","#a89f90",170,345),r.beginPath(),r.moveTo(172,236),r.bezierCurveTo(170,130,342,130,340,236),r.bezierCurveTo(340,320,304,392,256,392),r.bezierCurveTo(208,392,172,320,172,236),r.fill(),r.font="600 25px system-ui, sans-serif",r.textAlign="center",r.fillStyle="rgba(255,255,255,.8)",r.fillText("место для портрета",256,610)});return Br[n]=i}var dl=new un(1,1),py=new en(1,1,1),Co=class Co{constructor(t,e,i){this.d=t,this.M=e,this.side=i,this.g=new In,this.src=null,this.pic=new Ne(dl,new on({toneMapped:!1})),this.shadow=new Ne(dl,e.shade),this.shadow.renderOrder=2,this.fr=new Ne(new Ye,e.gold),this.back=new Ne(dl,e.dark),this.plate=new Ne(dl,new on({toneMapped:!1})),this.block=new Ne(py,e.gold),this.onFrame=!1,this.lift=0,this.sel=new Ne(new Ye,new on({color:"#4c86ff",toneMapped:!1})),this.sel.visible=!1,this.g.add(this.shadow,this.back,this.pic,this.fr,this.block,this.plate,this.sel),this.setImage(null),this.refresh()}get ir(){return this.src?this.src.width/this.src.height:.8}get ratio(){return this.d.ar==="orig"?Math.max(.4,Math.min(2.5,this.ir)):uy[this.d.ar]||.8}get w(){return this.d.w}get h(){return this.d.w/this.ratio}get b(){return fy(this.d.frame)}setImage(t){this.pic.material.map&&this.pic.material.map.dispose(),this.src=t;let e=this.d.img&&!t,i=()=>e?Br.wait||(Br.wait=Yn(8,10,(a,l,c)=>{a.fillStyle="#4a4640",a.fillRect(0,0,l,c)})):dy(this.d.ph||0),r=t||i(),s=Math.min(1,this.side*(this.d.w>2.4?1.25:1)/Math.max(r.width,r.height));s<1&&(r=Yn(Math.round(r.width*s),Math.round(r.height*s),(a,l,c)=>{a.imageSmoothingQuality="high",a.drawImage(t||i(),0,0,l,c)}));let o=new jn(r);o.colorSpace=rn,o.anisotropy=4,this.pic.material.map=o,this.pic.material.needsUpdate=!0}refresh(){let{w:t,h:e,d:i,b:r}=this,s=Xi.find(d=>d.id===i.frame)||Xi[0],o=this.M;this.pic.scale.set(t,e,1),this.pic.position.z=s.prof[0][1]-.004,this.back.scale.set(t+r,e+r,1),this.back.position.z=.004,this.lift=i.v-e/2-r<Nh?Dd:0;let a=[t,e,i.frame,this.lift].join();a!==this.key&&(this.key=a,this.fr.geometry.dispose(),this.fr.geometry=zd(t,e,s.prof,this.lift),this.fr.material={gold:o.gold,wood:o.wood,white:o.trim,black:o.dark,none:o.paper}[s.id],this.sel.geometry.dispose(),this.sel.geometry=zd(t+2*r+.02,e+2*r+.02,[[0,.012],[0,.05],[.022,.05],[.022,.012]])),this.shadow.scale.set((t+2*r)*1.42,(e+2*r)*1.36,1),this.shadow.position.set(0,-.07,.001-this.lift);let l=this.pic.material.map,c=this.ratio,h=this.ir,f=i.shift??.5;l.repeat.set(1,1),l.offset.set(0,0),h>c+.001?(l.repeat.x=c/h,l.offset.x=(1-c/h)*f):h<c-.001&&(l.repeat.y=h/c,l.offset.y=(1-h/c)*(1-f)),this.label(),this.place()}get cropped(){return this.src&&Math.abs(this.ir-this.ratio)>.01?this.ir>this.ratio?"x":"y":""}label(){let{title:t,sub:e}=this.d,i=(t||"")+`
`+(e||"");if(this.plate.visible=this.block.visible=!!(t||e),Co.ver++,i===this.lk)return;this.lk=i;let r=this.plate.material;if(r.map&&r.map.dispose(),!this.plate.visible)return;let s=Yn(1024,224,(a,l,c)=>{let h=a.createLinearGradient(0,0,l,c);h.addColorStop(0,"#e8cc84"),h.addColorStop(.5,"#d2ad58"),h.addColorStop(1,"#c1984a"),a.fillStyle=h,a.fillRect(0,0,l,c),a.strokeStyle="rgba(80,54,14,.55)",a.lineWidth=6,a.strokeRect(13,13,l-26,c-26),a.fillStyle="#33240c",a.textAlign="center",a.textBaseline="middle";let f=(p,x,y,m)=>{if(p){do a.font=`${m} ${y}px Georgia, 'Times New Roman', serif`,y-=2;while(a.measureText(p).width>l-90&&y>22);a.fillText(p,l/2,x,l-70)}};a.font="700 78px Georgia, 'Times New Roman', serif";let d=(t||"").split(" ");if(!e&&d.length>1&&a.measureText(t).width>l-90){let p=1,x=1e9;for(let y=1;y<d.length;y++){let m=Math.abs(d.slice(0,y).join(" ").length-d.slice(y).join(" ").length);m<x&&(x=m,p=y)}f(d.slice(0,p).join(" "),74,72,700),f(d.slice(p).join(" "),154,72,700)}else f(t,e?84:114,78,700),f(e,t?160:114,50,400)}),o=new jn(s);o.colorSpace=rn,o.anisotropy=4,r.map=o,r.needsUpdate=!0}place(){let t=Zn(this.d.wall);if(!t)return;if(this.d.v-this.h/2-this.b<Nh!=!!this.lift)return this.refresh();let e=t.at(this.d.u),i=t.sag(this.w+2*this.b,this.d.u)+.004+this.lift;Co.ver++,this.g.position.set(e.x+e.nx*i,t.fy+this.d.v,e.z+e.nz*i),this.g.rotation.y=Math.atan2(e.nx,e.nz),this.setPlate()}get pw(){return this.w>2.4?Math.min(1.1,this.w*.26):Math.min(.62,Math.max(.3,this.w*.56))}setPlate(){let t=this.pw,e=t*Fh,i=this.h/2+this.b,r=Xi.find(l=>l.id===this.d.frame)||Xi[0];this.plate.scale.set(t,e,1);let s,o,a=-.004-this.lift;this.onFrame?(s=-i+Math.max(e,this.b)/2,o=Math.max(...r.prof.map(l=>l[1]))+.012,a=0):(s=-i-Oh-e/2,o=this.d.v+s-e/2<Nh?Dd-this.lift+.012:.012),this.plate.position.set(0,s,o),this.block.scale.set(t,e,o-a-.001),this.block.position.set(0,s,(o+a-.001)/2)}static plates(t){for(let e of t){if(!e.plate.visible)continue;let i=Zn(e.d.wall),r=e.pw/2+.01,s=e.d.v-e.h/2-e.b-Oh,o=s-e.pw*Fh,a=e.d.u,l=(h,f,d,p)=>a+r>h&&a-r<f&&s>d&&o<p,c=o<.22||i.block.some(h=>l(h.u0,h.u1,h.v0,h.v1))||t.some(h=>h!==e&&h.d.wall===e.d.wall&&l(h.d.u-h.w/2-h.b,h.d.u+h.w/2+h.b,h.d.v-h.h/2-h.b,h.d.v+h.h/2+h.b));c!==e.onFrame&&(e.onFrame=c,e.setPlate())}}hit(t,e){let i=new V(0,0,1).applyAxisAngle(new V(0,1,0),this.g.rotation.y),r=e.dot(i);if(r>-1e-5)return null;let s=this.g.position.clone().addScaledVector(i,.04),o=s.clone().sub(t).dot(i)/r;if(o<0)return null;let a=t.clone().addScaledVector(e,o).sub(s),l=a.x*i.z-a.z*i.x,c=.02;return Math.abs(l)<this.w/2+this.b+c&&Math.abs(a.y)<this.h/2+this.b+c?{t:o,x:l,y:a.y}:null}dispose(){this.pic.material.map?.dispose(),this.plate.material.map?.dispose(),this.fr.geometry.dispose(),this.sel.geometry.dispose()}};uu(Co,"ver",0);var ps=Co;function pl(n,t){let e=null;for(let i of yi)for(let r of i.hits(n,t)){let s=n.y-i.fy+t.y*r.t;r.u<0||r.u>i.L||s<0||s>i.H||e&&r.t>=e.t||i.open.some(o=>r.u>o.u0&&r.u<o.u1&&s>o.v0&&s<o.v1)||(e={wall:i,u:r.u,v:s,t:r.t,front:r.front})}return e}function Hs(n,t,e,i,r){let s=n.w/2+n.b,o=n.h/2+n.b,a=o+.12,l=t.H-o-.4,c=.06;if(a>l)return null;let h=/oval$/.test(t.id),f=h?s:s+.1,d=t.L-f;if(f>d)return null;let p=(M,N,L)=>Math.max(N,Math.min(L,M));e=p(e,f,d),i=p(i,a,l);let x=[...t.block,...r.filter(M=>M!==n&&M.d.wall===t.id).map(M=>{let N=M.w/2+M.b+c,L=M.h/2+M.b+c,O=M.plate.visible&&!M.onFrame?Oh+M.pw*Fh:0;return{u0:M.d.u-N,u1:M.d.u+N,v0:M.d.v-L-O,v1:M.d.v+L}})],y=(M,N)=>M>=f-1e-6&&M<=d+1e-6&&N>=a-1e-6&&N<=l+1e-6&&!x.some(L=>M+s>L.u0+1e-4&&M-s<L.u1-1e-4&&N+o>L.v0+1e-4&&N-o<L.v1-1e-4);if(y(e,i))return{u:e,v:i};let m=[e,f,d],g=[i,a,l];for(let M of x)m.push(M.u0-s,M.u1+s),g.push(M.v0-o,M.v1+o);let A=null,v=1e9;for(let M of m)for(let N of g){let L=Math.hypot(M-e,(N-i)*1.3);L<v&&y(M,N)&&(v=L,A={u:M,v:N})}return A}function Nd(n,t,e,i){let r=null,s=1e9;for(let o of yi)if(o.room===t)for(let a=.4;a<o.L;a+=.35){let l=Math.max(2,e.y-o.fy),c=Hs(n,o,a,l,i);if(!c||Math.abs(c.v-l)>.7)continue;let h=o.at(c.u),f=Math.hypot(h.x-e.x,h.z-e.z);f<s-.01&&(s=f,r={wall:o.id,...c})}return r}var Bh=()=>[["hall-n",2.05,2.1,1.15],["hall-n",7.45,2.1,1.15],["hall-w",6.5,2.35,.9],["hall-e",1.5,2.35,.9],["gallery-w",2.15,2.1,1.05],["gallery-w",4.6,2.1,1.25],["gallery-w",8,2.2,1.5],["gallery-w",10.6,2.1,1.05],["gallery-n",3.4,2.1,1.2],["gallery-n",6.4,2.1,1.2],["gallery-e",3.4,2.1,1.05],["gallery-e",6.8,2.1,1.05],["library-n",4.75,2.42,.95],["library-w",7.2,2.1,1.05],["library-w",11.5,2.1,1.05],["oval",7.6,2.1,1.15],["oval",-7.6,2.1,1.15],["big-n",4,2.2,1.5],["big-n",7,2.3,1.8],["big-n",10,2.2,1.5],["big-w",7,2.2,1.6],["cab-w",3.25,2.2,1.5],["dining-n",8,2.2,1.4],["dining-e",4.9,2.2,1.6]].map(([n,t,e,i],r)=>({id:"p"+r,wall:n,u:t<0?Zn(n).L+t:t,v:e,w:i,ar:"4:5",frame:"gold",title:"",sub:"",shift:.5,ph:r%4,img:!1}));var et=n=>document.getElementById(n),xs=(n,t,e)=>Math.max(t,Math.min(e,n)),ei=matchMedia("(pointer: coarse)").matches,Uo=matchMedia("(prefers-reduced-motion: reduce)").matches,yn=et("view"),Jn=document.documentElement.hasAttribute("data-site"),vi=!Jn,Hh=0,Go=!1,vl=new Set,ci;try{ci=new ho({canvas:yn,antialias:!0,powerPreference:"high-performance"})}catch(n){throw et("nogl").hidden=!1,Ud(),n}ci.toneMapping=Ti;ci.shadowMap.enabled=!0;ci.shadowMap.type=Qa;ci.shadowMap.autoUpdate=!1;ci.shadowMap.needsUpdate=!0;var xl=Math.min(devicePixelRatio||1,ei?1.6:2),ui=new ka,Qe=new Pn(64,1,.08,420);Qe.rotation.order="YXZ";var _l;{let n=Yn(16,512,(e,i,r)=>{let s=e.createLinearGradient(0,0,0,r);s.addColorStop(0,"#5f97cf"),s.addColorStop(.34,"#9cc4e6"),s.addColorStop(.5,"#e2eef4"),s.addColorStop(1,"#cfe0cf"),e.fillStyle=s,e.fillRect(0,0,i,r)}),t=new jn(n);t.colorSpace=rn,_l=new Ne(new Xn(390,24,16),new on({map:t,side:Ln,fog:!1,toneMapped:!1,depthWrite:!1})),_l.renderOrder=-1,ui.add(_l)}ui.fog=new Ba("#dbe9ee",60,260);var jh=Sd();for(let n of["facade","roof","ceil","plinth"])jh[n].shadowSide=Mn;var Do=Ed(ui,jh),$d=new Ja("#ffffff","#e9e3d8",2.1),my={club:.75,obs:1,safe:1.5,tun:1.6,sit:1.6,gar:1.7};ui.add($d);var Ys=new ja("#fff7ea",1.7);Ys.position.set(29,49,54);Ys.castShadow=!0;Ys.shadow.mapSize.set(ei?2048:3072,ei?2048:3072);Object.assign(Ys.shadow.camera,{left:-68,right:68,top:46,bottom:-46,near:1,far:195});Ys.shadow.bias=-6e-4;Ys.shadow.normalBias=.035;ui.add(Ys);var Wh=Array.from({length:5},()=>{let n=new Ka("#ffe6bd",1,11,1.7);return ui.add(n),n}),Od=-1;function gy(){Od!==ps.ver&&(ps.plates(Fe),Od=ps.ver);let n=hn(pt.x,pt.z,pt.lv),t=Ad(n);Ih.map((r,s)=>[Math.hypot(r[0]-pt.x,r[1]-pt.z)+(r[3]===2&&pt.lv>=0||(r[3]||0)===pt.lv?0:60),s]).sort((r,s)=>r[0]-s[0]).slice(0,5).map(r=>r[1]).sort((r,s)=>r-s).forEach((r,s)=>{let[o,a,l,c,h]=Ih[r];Wh[s].position.set(o,h||(c===2?Se+.6:c<0?nn+2.7:c?Se+2.6:at+2.9),a),Wh[s].intensity=l});let e=ci.shadowMap.needsUpdate,i=n==="yard";for(let r in Do)r!=="drawer"&&(Do[r].visible=e||(r==="ext"?t[0]!=="dn":t.includes(r)));$d.intensity=my[n]||2.1;for(let r of Fe)r.g.visible=t.includes(Lh(Zn(r.d.wall).room))&&!(i&&Math.hypot(r.g.position.x-pt.x,r.g.position.z-pt.z)>24);for(let r of _n.values())r.g.visible=Iy(r,t)}var zo=(()=>{let n=null,t=new Promise(i=>{if(Jn)return i(!1);try{let r=indexedDB.open("hoichikov4_dom",1);r.onupgradeneeded=()=>r.result.createObjectStore("kv"),r.onsuccess=()=>{n=r.result,i(!0)},r.onerror=()=>i(!1),r.onblocked=()=>i(!1)}catch{i(!1)}}),e=(i,r)=>t.then(s=>s?new Promise((o,a)=>{let l=n.transaction("kv",i),c=r(l.objectStore("kv"));l.oncomplete=()=>o(c.result),l.onerror=l.onabort=()=>a(l.error)}):void 0);return{ok:t,get:i=>e("readonly",r=>r.get(i)),set:(i,r)=>e("readwrite",s=>s.put(r,i)),del:i=>e("readwrite",r=>r.delete(i))}})(),Fe=[],Vo=new Map,Fd=0,Bd=!0,Kd=()=>Fe.map(n=>({...n.d}));function Xh(){Bd&&(Bd=!1,Je("Браузер не даёт сохранить расстановку. Сохраните её в файл: кнопка «Файл».",7e3))}function An(){if(Jn){Go=!0,et("pubBtn").hidden=!vi;return}clearTimeout(Fd),Fd=setTimeout(async()=>{if(!await zo.ok)return Xh();try{await zo.set("layout",Kd())}catch{Xh()}},350)}var jd=(n,t)=>{Vo.set(n,t),Jn||zo.set("img:"+n,t).catch(Xh)},Al=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("img")),i.src=n});function Ho(n,t){let e=n.naturalWidth||n.width,i=n.naturalHeight||n.height,r=Math.min(1,t/Math.max(e,i));return Yn(Math.max(1,Math.round(e*r)),Math.max(1,Math.round(i*r)),(s,o,a)=>{s.fillStyle="#fff",s.fillRect(0,0,o,a),s.imageSmoothingQuality="high",s.drawImage(n,0,0,o,a)})}async function xy(n){let t=URL.createObjectURL(n);try{let e=Ho(await Al(t),1280);return{c:e,url:e.toDataURL("image/jpeg",.86)}}finally{URL.revokeObjectURL(t)}}var Qd=4.6,tp=n=>n.w>2.4?1600:1280,_y=ei?800:1280,Zt=null,vn=!1;function _s(n){let t=new ps(n,jh,_y);return Fe.push(t),ui.add(t.g),t.g.traverse(e=>{e.castShadow=!1}),Ee(),t}function bl(n){Fe.splice(Fe.indexOf(n),1),ui.remove(n.g),n.dispose(),ps.ver++,Zt===n&&hi(null),Ee()}var kr=()=>"p"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),kd=(n,t)=>typeof n=="string"?n.slice(0,t):"",Ws=(n,t,e,i)=>Number.isFinite(n)?xs(n,t,e):i;function ep(n){let t=n&&Zn(n.wall);return t?{id:kr(),k:typeof n.k=="string"&&/^[a-z0-9]{6,40}$/.test(n.k)?n.k:void 0,wall:t.id,u:Ws(n.u,0,t.L,1),v:Ws(n.v,0,t.H,1.9),w:Ws(n.w,.4,Qd,1),ar:["4:5","1:1","orig"].includes(n.ar)?n.ar:"4:5",frame:Xi.some(e=>e.id===n.frame)?n.frame:"gold",title:kd(n.title,60),sub:kd(n.sub,80),shift:Ws(n.shift,0,1,.5),ph:Ws(n.ph,0,3,0)|0,img:!!n.img}:null}function qs(n){let t=Zn(n.d.wall),e=Hs(n,t,n.d.u,n.d.v,Fe);return e&&Object.assign(n.d,e),n.refresh(),!!e}async function El(n,t,e){if(!vi)return;if(n=[...n].filter(o=>!o.type||o.type.startsWith("image/")),!n.length)return Je("Это не картинка. Подойдут JPG, PNG и WebP.");Zs(!0);let i=null,r=0,s=0;for(let o of n){let a;try{a=await xy(o)}catch{r++;continue}let l=t;if(t=null,!l&&e){let c={id:kr(),wall:e.wall.id,u:e.u,v:e.v,w:1.05,ar:"4:5",frame:"gold",title:"",sub:"",shift:.5,ph:0,img:!1};l=_s(c);let h=Hs(l,e.wall,e.u,e.v,Fe);h?Object.assign(c,h):(bl(l),l=null),e=null}if(!l){let c=hn(pt.x,pt.z,pt.lv),h=yy(),f=Fe.filter(d=>!d.d.img).map(d=>({q:d,s:d.g.position.distanceTo(h)+(Zn(d.d.wall).room===c?0:100)})).sort((d,p)=>d.s-p.s)[0];if(f&&(f.s<100||!qn[c]))l=f.q;else{l=_s({id:kr(),wall:"gallery-w",u:1,v:1.8,w:1.05,ar:"4:5",frame:"gold",title:"",sub:"",shift:.5,ph:0,img:!1});let d=null;for(let p of[c,"gallery","hall","oval","library","ugal","uhall","big"])if(qn[p]&&(d=Nd(l,p,h,Fe)))break;if(!d){bl(l),s++;continue}Object.assign(l.d,d)}}l.d.img=!0,l.d.k=kr(),l.setImage(a.c),l.d.shift=l.ir<l.ratio?.2:.5,l.refresh(),jd(l.d.id,a.url),i=l,Ee()}An(),i&&(hi(i),vy(i)||No(i)),r?Je(r===n.length?"Картинка не открылась. Попробуйте JPG или PNG.":`Не открылось файлов: ${r}. Попробуйте JPG или PNG.`):s&&Je("На стенах больше нет места. Уменьшите или уберите часть портретов.")}var pt={x:0,z:30,y:0,lv:0,yaw:0,pitch:.04},$i=new Set,Zi={x:0,y:0},Ze=null,ti=!0,Ee=()=>{ti=!0},Gd=()=>new V(0,0,-1).applyEuler(Qe.rotation);function yy(){let n=pl(Qe.position,Gd());return n?Qe.position.clone().addScaledVector(Gd(),n.t):Qe.position.clone()}function vy(n){let t=n.g.position.clone().project(Qe);return t.z<1&&Math.abs(t.x)<.8&&t.y>-.75&&t.y<.8&&n.g.position.distanceTo(Qe.position)<9&&pl(Qe.position,n.g.position.clone().sub(Qe.position).normalize())?.wall.id===n.d.wall}var Qh=(n,t)=>{let e=(t-n)%(2*Math.PI);return e>Math.PI&&(e-=2*Math.PI),e<-Math.PI&&(e+=2*Math.PI),e};function np(n,t,e,i=0,r=pt.lv,s=900){gn=null;let o=r!==pt.lv||Math.hypot(n-pt.x,t-pt.z)>12||hn(n,t,r)!==hn(pt.x,pt.z,pt.lv)||Th(hn(n,t,r));Uo||o?(Object.assign(pt,{x:n,z:t,yaw:e,pitch:i,lv:r,y:Vs(n,t,r)}),Ze=null,o&&!Uo&&(yn.classList.remove("fade"),yn.offsetWidth,yn.classList.add("fade"))):Ze={t:0,ms:s,a:{...pt},x:n,z:t,dyaw:Qh(pt.yaw,e),pitch:i},Ee()}function No(n){let t=Zn(n.d.wall).lv,e=t===2?wd(Zn(n.d.wall).room,n.g.position.y,n.g.position.z):t,i=n.g.rotation.y,r=Math.tan(Qe.fov*Math.PI/360),s=n.h+2*n.b+.5,o=n.w+2*n.b+.3,a=cp()?.5:.66,l=xs(Math.max(s/(2*r*a),o/(2*r*Qe.aspect*.8)),1.1,5.5),c={x:0,z:0};for(;;l-=.25)if(c.x=n.g.position.x+Math.sin(i)*l,c.z=n.g.position.z+Math.cos(i)*l,l<1.1||hn(c.x,c.z,e)===Zn(n.d.wall).room){let h={...c};if(Or(h,e),l<1.1||Math.hypot(h.x-c.x,h.z-c.z)<.05)break}Or(c,e),np(c.x,c.z,Math.atan2(c.x-n.g.position.x,c.z-n.g.position.z),Math.atan2(n.g.position.y-Vs(c.x,c.z,e)-tu,Math.hypot(c.x-n.g.position.x,c.z-n.g.position.z)),e)}var by=n=>n==="yard"?Mh:qn[n]||ol[n];function Rl(n){let t=by(n),[e,i,r]=t.at;np(e,i,r,qn[n]?.03:.04,t.lv||0),Ki()}var tu=1.62,Io=tu,gn=null,Vd=null,Hd=null;function eu(){if(vn||Ze)return null;let n=hn(pt.x,pt.z,pt.lv),t=null,e=1.5;for(let i of Fr){let r=i.x-pt.x,s=i.z-pt.z,o=Math.hypot(r,s);o>=e||i.lv!==pt.lv||hn(i.x,i.z,i.lv)!==n||Ly(i)||o>.5&&(-Math.sin(pt.yaw)*r-Math.cos(pt.yaw)*s)/o<.25||(e=o,t=i)}return t}var ip=(n,t,e,i,r,s)=>{Uo?(Object.assign(pt,{x:n,z:t,yaw:e,pitch:i}),Ze=null):Ze={t:0,ms:r,a:{...pt},x:n,z:t,dyaw:Qh(pt.yaw,e),pitch:i,...s},Ee()};function sp(n){vn||(gn=n,Ki(),ip(n.x,n.z,n.yaw??pt.yaw,Math.max(-.25,Math.min(.12,pt.pitch)),650))}function Wo(){if(!gn)return;let n={x:gn.out[0],z:gn.out[1]};Or(n,pt.lv),gn=null,ip(n.x,n.z,pt.yaw,pt.pitch,380,{hold:!0})}var rp=()=>{if(gn)Wo();else{let n=eu();n&&sp(n)}},op=4.6,Sl=9,Sy=4.2,ap=7.6,Tn=0,Ri=0,wl=0,Yh=()=>gn||Ze?0:Td(pt.x,pt.z,pt.lv,Tn);function Cl(){if(!(ys||vn)){if(gn)return Wo();Ze||Ri||Tn>Yh()+.01||(Ki(),Ri=Ch(pt.x,pt.z,pt.lv,Tn)?ap:op,wl=(wl+1)%8,gs=Math.min(gs,Math.max(Date.now(),yp+900)),Ee())}}var lp={x:1,y:1,flip:!1},li={...lp};try{let n=JSON.parse(localStorage.getItem("hoichikov4_dom_look")||"null");n&&Object.assign(li,{x:Ws(n.x,.3,3,1),y:Ws(n.y,.3,3,1),flip:!!n.flip})}catch{}function kh(n,t,e,i){let r=li.flip?-1:1;pt.yaw+=n*e*li.x*r,pt.pitch=xs(pt.pitch+t*i*li.y*r,-1.35,1.35),Ee()}var Yi=0,qi=0,cp=()=>Zt&&vn&&innerWidth<760?et("panel").offsetHeight:0;function Oo(){Yi=innerWidth,qi=innerHeight,ci.setPixelRatio(xl),ci.setSize(Yi,qi,!1),Qe.aspect=Yi/qi,Qe.fov=Yi<qi?78:62;let n=cp();n?Qe.setViewOffset(Yi,qi,0,n/2,Yi,qi):Qe.clearViewOffset(),Qe.updateProjectionMatrix(),Ee()}var Wd=0,ml=0,gl=0;function qh(n){requestAnimationFrame(qh);let t=n-Wd,e=Math.min(.05,t/1e3);if(Wd=n,Ze){Ze.t=Math.min(1,Ze.t+e*1e3/Ze.ms);let c=Ze.t<.5?2*Ze.t**2:1-(2-2*Ze.t)**2/2,h=Ze.a;pt.x=h.x+(Ze.x-h.x)*c,pt.z=h.z+(Ze.z-h.z)*c,pt.yaw=h.yaw+Ze.dyaw*c,pt.pitch=h.pitch+(Ze.pitch-h.pitch)*c,pt.y=Vs(pt.x,pt.z,pt.lv),Ze.t>=1&&(Ze=null),ti=!0}let i=Zi.x,r=Zi.y,s=(...c)=>c.some(h=>$i.has(h));s("KeyW","ArrowUp")&&(r+=1),s("KeyS","ArrowDown")&&(r-=1),s("KeyD")&&(i+=1),s("KeyA")&&(i-=1),s("ArrowLeft")&&(pt.yaw+=e*1.9,ti=!0),s("ArrowRight")&&(pt.yaw-=e*1.9,ti=!0);let o=Math.hypot(i,r);if(o>.05&&gn&&Wo(),o>.05&&!Ze?.hold){Ze=null,Ki();let c=(Ah(pt.x,pt.z,pt.lv)&&Tn<.3?2:s("ShiftLeft","ShiftRight")?7.5:hn(pt.x,pt.z,pt.lv)==="yard"?5.4:Tn>0&&Tn>Yh()+.01?Sy:3.2)*e/Math.max(1,o),h=Math.sin(pt.yaw),f=Math.cos(pt.yaw),d=(i*f-r*h)*c,p=(-i*h-r*f)*c,x=Math.ceil(Math.hypot(d,p)/.12);for(let y=0;y<x;y++)pt.x+=d/x,pt.z+=p/x,Or(pt,pt.lv,Tn),pt.lv=Eh(pt.x,pt.z,pt.lv);ti=!0}let a=Vs(pt.x,pt.z,pt.lv);Math.abs(a-pt.y)>.002?(pt.y+=(a-pt.y)*Math.min(1,e*12),ti=!0):pt.y=a;let l=gn?gn.h+.74:tu;if(Math.abs(l-Io)>.002&&(Io+=(l-Io)*(Uo?1:Math.min(1,e*8)),ti=!0),Ri||Tn>0){let c=Yh();if(Ri||Tn>c){Tn+=Ri*e-Sl*e*e/2,Ri-=Sl*e;let h=Ph(hn(pt.x,pt.z,pt.lv));Tn>h&&(Tn=h,Ri=Math.min(0,Ri)),ti=!0}Tn<=c&&Ri<=0&&(Tn!==c&&(ti=!0),Tn=c,Ri=0)}if(Uy(e)&&(ti=!0),zy(e)&&(ti=!0),!ti){ml=gl=0;return}ti=!1,gy(),Qe.position.set(pt.x,pt.y+Io+Tn,pt.z),Qe.rotation.set(pt.pitch,pt.yaw,0),Qe.updateMatrixWorld(),_l.position.copy(Qe.position),ci.render(ui,Qe),Py(),t<200&&(ml+=t,++gl===45&&(ml/gl>27&&xl>.8&&(xl=Math.max(.8,xl*.8),Oo()),ml=gl=0))}var Xd=new wo,ms=new Map,Gn=null,Gr=null,Ji=()=>document.pointerLockElement===yn;function Xs(n,t){Xd.setFromCamera(new xt(n/Yi*2-1,1-t/qi*2),Qe);let{origin:e,direction:i}=Xd.ray,r=pl(e,i),s=null;for(let o of Fe){let a=o.g.visible&&o.hit(e,i);a&&(!s||a.t<s.t)&&(!r||a.t<r.t+.05)&&(s={p:o,...a})}return{wall:r&&r.front?r:null,hit:s}}yn.addEventListener("pointerdown",n=>{if(Ji()){let e=Xs(Yi/2,qi/2).hit;e&&e.t<9&&No(e.p);return}if(n.button)return;ni(),document.activeElement?.blur?.();try{yn.setPointerCapture(n.pointerId)}catch{}if(ms.set(n.pointerId,{x:n.clientX,y:n.clientY}),Ze=null,ms.size===2&&vn&&Zt){let[e,i]=[...ms.values()];Gr={d:Math.hypot(e.x-i.x,e.y-i.y),w:Zt.d.w},Gn=null;return}if(ms.size>1)return;let t=Xs(n.clientX,n.clientY).hit;Gn={x:n.clientX,y:n.clientY,move:!1,hit:t,grab:null},vn&&t&&(t.p===Zt||!ei)&&(t.p!==Zt&&hi(t.p),Gn.grab={x:t.x,y:t.y})});yn.addEventListener("pointermove",n=>{if(Ji()){kh(-n.movementX,-n.movementY,.0022,.0022);return}let t=ms.get(n.pointerId);if(!t){if(!ei){let r=Xs(n.clientX,n.clientY).hit;yn.style.cursor=r?vn?"grab":"pointer":""}return}let e=n.clientX-t.x,i=n.clientY-t.y;if(t.x=n.clientX,t.y=n.clientY,Gr){let[r,s]=[...ms.values()];r&&s&&nu(Gr.w*Math.hypot(r.x-s.x,r.y-s.y)/Gr.d);return}Gn&&(!Gn.move&&Math.hypot(n.clientX-Gn.x,n.clientY-Gn.y)<6||(Gn.move||(Gn.move=!0,Ki()),Gn.grab?(wy(n.clientX,n.clientY),yn.style.cursor="grabbing"):ei?kh(e,i,.0052,.0026):kh(e,i,.0036,.0036)))});function hp(n){if(!ms.delete(n.pointerId))return;if(Gr){ms.size<2&&(Gr=null,Gn=null,An());return}let t=Gn;if(Gn=null,yn.style.cursor="",!t||n.type==="pointercancel"){t?.grab&&An();return}if(t.move){t.grab&&An();return}if(vn)t.hit?(t.hit.p===Zt&&ei&&No(Zt),hi(t.hit.p)):hi(null);else if(t.hit&&t.hit.t<14)No(t.hit.p);else if(!ei&&yn.requestPointerLock)try{yn.requestPointerLock()?.catch?.(()=>{})}catch{}}yn.addEventListener("pointerup",hp);yn.addEventListener("pointercancel",hp);document.addEventListener("pointerlockchange",()=>{et("cross").hidden=!Ji(),Ji()&&Ki()});function wy(n,t){let e=Xs(n,t).wall;if(!e||!Zt)return;let i=e.wall,r=e.u-Gn.grab.x,s=e.v-Gn.grab.y,o=Fe.filter(c=>c!==Zt&&c.d.wall===i.id).map(c=>c.d.v),a=o.find(c=>Math.abs(c-s)<.07);a!==void 0&&(s=a);let l=Hs(Zt,i,r,s,Fe);l&&(Object.assign(Zt.d,{wall:i.id,...l}),Zt.place(),Ee())}yn.addEventListener("wheel",n=>{n.preventDefault(),vn&&Zt&&nu(Zt.d.w*(n.deltaY<0?1.05:.952))},{passive:!1});function nu(n){if(!Zt)return;let t={...Zt.d};Zt.d.w=xs(Math.round(n*100)/100,.4,Qd),(!qs(Zt)||Math.hypot(Zt.d.u-t.u,Zt.d.v-t.v)>.8)&&(Zt.d=Object.assign(Zt.d,t),Zt.refresh()),et("size").value=Zt.d.w,iu(),An(),Ee()}{let n=et("joy"),t=et("knob"),e=null,i=s=>{let o=n.getBoundingClientRect(),a=o.width/2,l=(s.clientX-o.left-a)/a,c=(s.clientY-o.top-a)/a,h=Math.hypot(l,c);h>1&&(l/=h,c/=h),Zi.x=Math.abs(l)<.12?0:l,Zi.y=Math.abs(c)<.12?0:-c,t.style.transform=`translate(${l*a*.6}px,${c*a*.6}px)`};n.addEventListener("pointerdown",s=>{e=s.pointerId;try{n.setPointerCapture(e)}catch{}i(s),s.preventDefault()}),n.addEventListener("pointermove",s=>{s.pointerId===e&&i(s)});let r=s=>{s.pointerId===e&&(e=null,Zi.x=Zi.y=0,t.style.transform="")};n.addEventListener("pointerup",r),n.addEventListener("pointercancel",r),ei&&document.body.classList.add("touch")}addEventListener("keydown",n=>{if(!ys){if(n.target.closest?.("input,textarea,select")){n.key==="Escape"&&n.target.blur();return}if(!(n.ctrlKey||n.metaKey||n.altKey))if(/^(Key[WASD]|Arrow|Shift)/.test(n.code)){if(vn&&Zt&&n.shiftKey&&n.code.startsWith("Arrow")){My(n.code),n.preventDefault();return}$i.add(n.code),n.code.startsWith("Arrow")&&n.preventDefault()}else if(n.code==="Space"){let t=n.target.closest?.("button,a,[role=button]"),e=!1;try{e=!!t?.matches(":focus-visible")}catch{}if(e||!et("big").hidden||!et("note").hidden||!et("book").hidden)return;n.preventDefault(),t?.blur?.(),n.repeat||Cl()}else n.code==="KeyF"?rp():n.code==="KeyG"?et("drawer").hidden?et("read").hidden||et("read").click():cu():n.code==="KeyT"?Jn&&(n.preventDefault(),Fo.show(!0)):n.code==="KeyM"?Xr(et("big").hidden):n.code==="KeyE"?Zs(!vn):n.key==="Escape"?Zt?hi(null):ni():(n.key==="Delete"||n.key==="Backspace")&&vn&&Zt&&ou(Zt)}});addEventListener("keyup",n=>$i.delete(n.code));addEventListener("blur",()=>$i.clear());function My(n){let e=Hs(Zt,Zn(Zt.d.wall),Zt.d.u+(n==="ArrowRight"?.05:n==="ArrowLeft"?-.05:0),Zt.d.v+(n==="ArrowUp"?.05:n==="ArrowDown"?-.05:0),Fe);e&&(Object.assign(Zt.d,e),Zt.place(),An(),Ee())}addEventListener("dragover",n=>{n.preventDefault()});addEventListener("drop",n=>{if(n.preventDefault(),!n.dataTransfer.files.length)return;let t=Xs(n.clientX,n.clientY);El(n.dataTransfer.files,t.hit&&!t.hit.p.d.img?t.hit.p:null,t.wall)});addEventListener("paste",n=>{if(n.target.closest?.("input,textarea"))return;let t=[...n.clipboardData?.files||[]];t.length&&El(t,Zt&&!Zt.d.img?Zt:null)});var Yd=0;function Je(n,t=4200,e,i){let r=et("toast");if(r.replaceChildren(n),e){let s=document.createElement("button");s.textContent=e,s.onclick=()=>{r.hidden=!0,i()},r.append(s)}r.hidden=!1,clearTimeout(Yd),Yd=setTimeout(()=>{r.hidden=!0},t)}function Ki(){et("hint").hidden=!0}function ni(){et("big").hidden=!0,et("menu").hidden=!0,et("look").hidden=!0,et("setBtn").setAttribute("aria-expanded","false"),et("fileBtn").setAttribute("aria-expanded","false")}function Zs(n){n===vn||n&&!vi||(vn=n,n&&Wo(),n&&Ji()&&document.exitPointerLock(),document.body.classList.toggle("edit",n),et("editBtn").textContent=n?"Готово":"Расставить портреты",et("editBtn").setAttribute("aria-pressed",n),et("addBtn").hidden=!n,n?(Ki(),xp.includes(hn(pt.x,pt.z,pt.lv))&&Rl("hall"),Fe.length||Je("Стены пустые. Нажмите «Добавить» и выберите картинки.")):hi(null),Ee())}function iu(){Zt&&(et("sizeOut").textContent=`${Math.round(Zt.w*100)} × ${Math.round(Zt.h*100)} см`)}function hi(n){Zt&&(Zt.sel.visible=!1);let t=Zt;Zt=n,et("panel").hidden=!n,document.body.classList.toggle("has-sel",!!n),n&&(n.sel.visible=!0,et("pTitle").value=n.d.title,et("pSub").value=n.d.sub,et("size").value=n.d.w,iu(),su()),(!!t!=!!n||n)&&Oo(),Ee()}function su(){let n=Zt;et("pick").textContent=n.d.img?"Заменить картинку":"Выбрать картинку",et("pick").classList.toggle("main",!n.d.img),et("arRow").hidden=!n.d.img;for(let e of et("frames").children)e.setAttribute("aria-checked",e.dataset.id===n.d.frame);for(let e of et("ratios").children)e.setAttribute("aria-checked",e.dataset.id===n.d.ar);let t=n.cropped;et("shiftRow").hidden=!t,et("shiftL").textContent=t==="x"?"Кадр левее или правее":"Кадр выше или ниже",et("shift").value=n.d.shift}for(let n of Xi){let t=document.createElement("button");t.type="button",t.dataset.id=n.id,t.setAttribute("role","radio"),t.title=n.name,t.setAttribute("aria-label",n.name),t.innerHTML=`<i style="background:${n.sw}"></i>`,t.onclick=()=>{let e=Zt.d.frame;Zt.d.frame=n.id,qs(Zt)||(Zt.d.frame=e,Zt.refresh(),Je("С этой рамой портрет здесь не помещается.")),su(),An(),Ee()},et("frames").append(t)}for(let n of et("ratios").children)n.onclick=()=>{let t=Zt.d.ar;Zt.d.ar=n.dataset.id,qs(Zt)||(Zt.d.ar=t,Zt.refresh(),Je("Так портрет здесь не помещается. Уменьшите его.")),iu(),su(),An(),Ee()};et("pTitle").oninput=n=>{Zt.d.title=n.target.value.slice(0,60),Zt.refresh(),An(),Ee()};et("pSub").oninput=n=>{Zt.d.sub=n.target.value.slice(0,80),Zt.refresh(),An(),Ee()};et("size").oninput=n=>nu(+n.target.value);et("shift").oninput=n=>{Zt.d.shift=+n.target.value,Zt.refresh(),An(),Ee()};var up=null,ru=n=>{up=n,et("file").value="",et("file").multiple=!n,et("file").click()};et("pick").onclick=()=>ru(Zt);et("addBtn").onclick=()=>ru(null);et("file").onchange=n=>El(n.target.files,up);et("done").onclick=()=>hi(null);function ou(n){let t={...n.d},e=n.src;bl(n),An(),Je("Портрет убран.",6e3,"Вернуть",()=>{let i=_s(t);e&&i.setImage(e),qs(i),Zs(!0),hi(i),An()})}et("del").onclick=()=>ou(Zt);et("editBtn").onclick=()=>Zs(!vn);et("sit").onclick=rp;et("jump").onpointerdown=n=>{n.preventDefault(),Cl()};et("jump").onclick=n=>{n.detail||Cl()};function fp(){et("lx").value=li.x,et("ly").value=li.y,et("lf").checked=li.flip,et("lxo").textContent=Math.round(li.x*100)+"%",et("lyo").textContent=Math.round(li.y*100)+"%"}function Pl(n){Object.assign(li,n),fp();try{localStorage.setItem("hoichikov4_dom_look",JSON.stringify(li))}catch{}}et("lx").oninput=n=>Pl({x:+n.target.value});et("ly").oninput=n=>Pl({y:+n.target.value});et("lf").onchange=n=>Pl({flip:n.target.checked});et("lr").onclick=()=>Pl(lp);fp();et("setBtn").onclick=()=>{let n=!et("look").hidden;ni(),et("look").hidden=n,et("setBtn").setAttribute("aria-expanded",!n)};et("fileBtn").onclick=()=>{let n=et("menu"),t=n.hidden;ni(),n.hidden=!t,et("fileBtn").setAttribute("aria-expanded",!n.hidden)};et("mSave").onclick=()=>{ni();let n={format:"hoichikov4-dom",version:1,items:Fe.map(i=>({...i.d,image:i.d.img?Vo.get(i.d.id):void 0}))},t=document.createElement("a"),e=URL.createObjectURL(new Blob([JSON.stringify(n)],{type:"application/json"}));t.href=e,t.download="dom-portrety.json",document.body.append(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(e),2e4)};et("mOpen").onclick=()=>{ni(),et("json").value="",et("json").click()};et("json").onchange=async n=>{let t=n.target.files[0];if(t)try{let e=JSON.parse(await t.text());if(!/^hoichikov4-dom(-add)?$/.test(e?.format)||!Array.isArray(e.items))throw 0;e.add=e.format.endsWith("-add");let i=au();if(e.add){let r=await Tl(e.items.slice(0,120),s=>s.image,!0);return Je(r?`Добавлено картин: ${r}. Прежние на своих местах.`+(Jn?" Нажмите «Сохранить на сайте».":""):"Эти картины уже висят.",9e3,r?"Убрать новые":"",()=>Ml(i))}await Tl(e.items.slice(0,120),r=>r.image),Je("Расстановка открыта.",7e3,"Вернуть прежнюю",()=>Ml(i))}catch{Je("Файл не подошёл. Нужен файл, который сохранила эта страница.")}};et("mReset").onclick=async()=>{if(Jn)return ni(),Il();ni();let n=au();dp(),Je("Развеска как в начале.",7e3,"Вернуть портреты",()=>Ml(n))};et("mClear").onclick=()=>{ni();let n=au();Wr(),An(),Je("Стены пустые.",7e3,"Вернуть портреты",()=>Ml(n))};var dp=()=>{let n=et("preset"),t=n?JSON.parse(n.textContent):Bh();if(n)return Tl(t,e=>e.image);Wr(),t.forEach(e=>_s({...e,id:kr()})),An()},au=()=>Fe.map(n=>({d:{...n.d},src:n.src}));function Wr(){for(hi(null);Fe.length;)bl(Fe[0])}function Ml(n){Wr();for(let{d:t,src:e}of n){let i=_s(t);e&&(i.setImage(e),i.refresh())}An()}async function Tl(n,t,e=!1){let i=[];for(let s of n){let o=ep(s);if(!o||e&&Fe.some(c=>c.d.wall===o.wall&&c.d.title===o.title&&c.d.img))continue;let a=null,l=o.img&&await t(s);if(typeof l=="string"&&/^data:image\/(jpeg|png|webp);base64,/.test(l))try{a=Ho(await Al(l),tp(o))}catch{}o.img=!!a,o.k=a?kr():void 0,i.push({d:o,c:a,s:l})}let r=[];e||Wr();for(let{d:s,c:o,s:a}of i){let l=_s(s);r.push(l),o&&(l.setImage(o),jd(s.id,a.length<16e5?a:o.toDataURL("image/jpeg",.9))),l.refresh()}for(let s of e?r:Fe)qs(s);return(r.length||!e)&&An(),r.length}async function Il(){let n=null;try{n=await Auth.rpc("dom_get",{p_token:Auth.token})}catch{return Je("Портреты не загрузились. Проверьте интернет и обновите страницу.",8e3),!1}Wr(),Hh=n?.rev||0,vl.clear();let t=n?n.items:vi?Bh():[];for(let e of t){let i=ep(e);if(!i||!vi&&!i.img)continue;let r=_s(i);i.img&&(vl.add(i.k),Auth.rpc("dom_image",{p_token:Auth.token,p_key:i.k}).then(async s=>{if(!/^data:image\/(jpeg|png|webp);base64,/.test(s||""))return;let o=Ho(await Al(s),tp(i));Vo.set(i.id,s),r.d.k===i.k&&Fe.includes(r)&&(r.setImage(o),r.refresh(),Ee())}).catch(()=>{}))}for(let e of Fe)qs(e);return Go=!1,et("pubBtn").hidden=!0,Ee(),!0}async function pp(){let n=et("pubBtn");n.disabled=!0,n.textContent="Сохраняю…";try{for(let i of Fe)if(i.d.img&&!vl.has(i.d.k)){let r=Vo.get(i.d.id);for(let s=1280;r&&r.length>11e5&&s>500;s-=200)r=Ho(i.src,s).toDataURL("image/jpeg",.84);await Auth.rpc("dom_image_put",{p_token:Auth.token,p_key:i.d.k,p_data:r}),vl.add(i.d.k)}let t=Fe.map(({d:i})=>({wall:i.wall,u:i.u,v:i.v,w:i.w,ar:i.ar,frame:i.frame,title:i.title,sub:i.sub,shift:i.shift,ph:i.ph,img:i.img,k:i.img?i.k:void 0})),e=await Auth.rpc("dom_save",{p_token:Auth.token,p_items:t,p_rev:Hh});e.conflict?Je("На сайте уже новая расстановка с другого устройства.",12e3,"Загрузить её",Il):(Hh=e.rev,Go=!1,n.hidden=!0,Je("Сохранено. Теперь это видят все, кто заходит в дом."))}catch(t){Je("Не сохранилось: "+String(t.message||t).slice(0,120),8e3)}n.disabled=!1,n.textContent="Сохранить на сайте"}et("pubBtn").onclick=pp;function qd(){vi=!!(window.Auth&&Auth.isAdmin),et("editBtn").hidden=et("fileBtn").hidden=!vi,vi||(Zs(!1),ni())}Jn&&(et("home").hidden=et("home2").hidden=et("talkBtn").hidden=!1,et("editBtn").hidden=et("fileBtn").hidden=!0,et("mReset").textContent="Вернуть как на сайте",addEventListener("beforeunload",n=>{Go&&vi&&n.preventDefault()}));var Ty="http://www.w3.org/2000/svg",je=(n,t,e,i)=>{let r=document.createElementNS(Ty,n);for(let s in t)r.setAttribute(s,t[s]);return i&&(r.textContent=i),e?.append(r),r},Ay="-58 -19.8 116 35.6",Gh=64,Ey="-75 -75 150 152",Ry={stairs:"Лестница",cab:"Зал заседаний",oval:"Овальный кабинет",uoval:"Жёлтая гостиная",hall:"Парадный холл"};function mp(n,t){let e=(c,h,f)=>{c.dataset.room=h,c.setAttribute("tabindex",0),c.setAttribute("role","button"),c.setAttribute("aria-label",f);let d=()=>{Xr(!1),Rl(h)};c.onclick=p=>{p.stopPropagation(),d()},c.onkeydown=p=>{(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),d())}},i=(c,h,f,d,p)=>{let x=f.split(" "),y=je("text",{x:c,y:h-(x.length-1)*d*.55,"font-size":d},p);x.forEach((m,g)=>je("tspan",{x:c,dy:g?d*1.1:0},y,m))};e(je("rect",{x:-75,y:-75,width:150,height:152,class:"land"},n),"yard","Двор");let r=je("g",{class:"deco"},n);for(let[c,h,f,d]of[[-2.8,15,5.6,59],[-62.5,15.6,125,3.4],[-62.5,-26,3,42],[59.5,-26,3,42],[-62.5,-28,125,3],[-1.5,-45,3,17],[-41.5,-33,3,5],[-26,37,52,2],[25,31,14,14],[-38.5,31.5,13,13]])je("rect",{x:c,y:h,width:f,height:d},r);je("circle",{cx:0,cy:50,r:9.5},r),je("rect",{x:-72,y:-72,width:144,height:146,class:"fence"},r);let s=je("g",{class:"wet"},n);je("ellipse",{cx:34,cy:-47,rx:13,ry:8.5},s);for(let[c,h,f]of[[0,50,4.6],[-11.5,26,2.7],[11.5,26,2.7]])je("circle",{cx:c,cy:h,r:f},s);if(je("rect",{x:-51.9,y:-55.8,width:23.8,height:23.8,class:"maze"},n),je("circle",{cx:0,cy:-48,r:4.3,class:"maze"},n),t){for(let[c,h,f]of[["gate",0,70],["maze",-40,-44],["pond",34,-47],["rotunda",0,-56]]){let d=je("g",{class:"spot"},n);e(d,c,ol[c].name),je("rect",{x:h-13,y:f-5,width:26,height:10,class:"hit"},d),i(h,f+1,ol[c].name,6,d)}je("g",{class:"only-land"},n)}let o=[0,1,-1].map(c=>{let h=je("g",{},n);je("path",{d:c<0?"M-40-18.5H40V-15H30.5V-2.5H-30.5V-15H-40z":"M-56.5-18.500H-30.5V-8.5H-15.5V-17.5H-6.1V-8.5H6.1V-17.5H15.5V-8.5H30.5V-18.500H56.5V8.5H-56.5z",class:"body"},h);for(let f in qn){let d=qn[f];if(d.both?c<0&&f==="stairs":(d.lv||0)!==c)continue;let[p,x]=c<0&&d.both?[-18,-8.6]:[d.z0,d.z1],y=d.a?je("ellipse",{cx:d.cx,cy:d.cz,rx:d.a,ry:d.b},h):f==="balcony"?je("rect",{x:-5.4,y:8.6,width:10.8,height:2.3},h):je("rect",{x:d.x0,y:p,width:d.x1-d.x0,height:x-p},h);e(y,f,d.name),t&&f!=="balcony"?i(d.a?d.cx:(d.x0+d.x1)/2,(d.a?d.cz:(p+x)/2)+.6,Ry[f]||d.name,1.75,h):t&&i(0,10.3,"Балкон",1.6,h)}return h}),a=je("g",{class:"ppl"},n),l=je("path",{d:"M0-3L2.1 2.1L0 1L-2.1 2.1z",class:"dot"},n);return{svg:n,fl:o,ppl:a,dot:l,view(c){this.v=c,n.setAttribute("viewBox",c==="land"?Ey:t?Ay:`${xs(pt.x-Gh/2,-58,58-Gh).toFixed(1)} -19.8 ${Gh} 35.6`),[0,1,-1].forEach((h,f)=>{o[f].style.display=h===(c==="land"?0:c)?"":"none"}),n.classList.toggle("island",c==="land")}}}var yl=mp(et("plan"),!1),Lo=mp(et("bigPlan"),!0),Cy=0;function gp(n){Cy=n,Lo.view(n);for(let t of et("tabs").children)t.setAttribute("aria-pressed",t.dataset.v===String(n));Ee()}for(let n of et("tabs").children)n.onclick=()=>gp(n.dataset.v==="land"?"land":+n.dataset.v);function Xr(n){if(n&&(et("big").hidden=!1,ni(),Ji()&&document.exitPointerLock(),gp(hn(pt.x,pt.z,pt.lv)==="yard"?"land":pt.lv)),et("big").hidden=!n,n){let t=et("bigBox");t.scrollLeft=(pt.x+58)/116*t.scrollWidth-t.clientWidth/2}}et("mapBtn").onclick=()=>Xr(!0);et("bigX").onclick=()=>Xr(!1);et("big").onclick=n=>{n.target===et("big")&&Xr(!1)};et("enter").onclick=()=>Rl("hall");var Zd="",Zh=null;function Py(){let n=hn(pt.x,pt.z,pt.lv);if(n!==Zd){Zd=n,et("where").textContent=n==="yard"?Mh.name:qn[n].name;for(let r of document.querySelectorAll("#plan [data-room], #bigPlan [data-room]"))r.classList.toggle("on",r.dataset.room===n);n!=="yard"&&Ki()}yl.view(n==="yard"&&Math.max(Math.abs(pt.x)/58,pt.z/15,-pt.z/19)>1?"land":pt.lv);for(let r of et("big").hidden?[yl]:[yl,Lo]){let s=r.v==="land"?2.3:1;r.dot.setAttribute("transform",`translate(${xs(pt.x,-73,73)} ${xs(pt.z,-73,75)}) scale(${r===Lo?s*.6:s}) rotate(${-pt.yaw*180/Math.PI})`),r.dot.style.display=r===Lo&&r.v!=="land"&&(r.v!==pt.lv||n==="yard")?"none":"";let o=r.ppl;for(;o.childNodes.length>_n.size;)o.lastChild.remove();for(;o.childNodes.length<_n.size;)je("circle",{},o);let a=0;for(let l of _n.values()){let c=o.childNodes[a++];c.setAttribute("cx",l.x.toFixed(1)),c.setAttribute("cy",l.z.toFixed(1)),c.setAttribute("r",s*.9),c.style.display=r.v==="land"||l.lv===r.v?"":"none"}}let t=!vn&&Xs(Yi/2,qi/2).hit,e=t&&t.t<5.5&&(t.p.d.title||t.p.d.sub||!t.p.d.img)?t.p:null;e!==Zh&&(Zh=e,et("cap").hidden=!e,e&&(et("capT").textContent=e.d.title||(e.d.img?"":"Пустая рама"),et("capS").textContent=e.d.sub,et("hang").hidden=e.d.img||!vi));let i=gn?null:eu();if(i!==Vd||Hd!==gn){Vd=i,Hd=gn;let r=et("sit");r.hidden=!(i||gn),r.textContent=gn?"Встать":"Сесть"}et("read").hidden=vn||n!=="book"||Math.hypot(pt.x-Ro.x,pt.z-Ro.z-.4)>2.1||!et("book").hidden,et("drawer").hidden=!Jn||vn||n!=="oval"||Math.hypot(pt.x-Uh.x,pt.z-Uh.z)>1.35}et("hang").onclick=()=>{let n=Zh;n&&(Zs(!0),hi(n),ru(n))};var ys=!1;Jn&&(window.Site||(window.Site={toast:n=>Je(n)}));function Jh(n){n!==ys&&(ys=n,et("gate").hidden=!n,document.body.classList.toggle("gated",n),n?($i.clear(),Zi.x=Zi.y=0,et("note").hidden=et("book").hidden=!0,Ll()):(gs=0,Ee()))}et("gIn").onclick=()=>window.Auth?Auth.openLogin("login"):location.reload();et("gNew").onclick=()=>window.Auth?Auth.openLogin("register"):location.reload();var xp=["yard","balcony","terw","tere"],_n=new Map,Iy=(n,t)=>{let e=hn(n.x,n.z,n.lv);return xp.includes(e)?t.includes("front")||t.includes("rear"):t.includes(Lh(e))},Ly=n=>{for(let t of _n.values())if(t.p===1&&t.lv===n.lv&&Math.hypot(t.tx-n.x,t.tz-n.z)<.3)return!0;return!1},Vh=!0,lu=!1,Fo=Ld(et,{touch:ei,near:()=>_n.size,unlock:()=>{$i.clear(),Ji()&&document.exitPointerLock(),ni(),Ki()},bubble:(n,t)=>{let e=_n.get(n);e&&Cd(e,t,Ee)}}),_p=fl(et);et("read").onclick=()=>{$i.clear(),Ji()&&document.exitPointerLock(),ni(),_p.open(),Ee()};var gs=0,yp=0,Po=!1,vp=Date.now(),Vr="",Jd=0;for(let n of["pointerdown","keydown","pointermove"])addEventListener(n,()=>{vp=Date.now()},{passive:!0});function $h(n){let t=_n.get(n);t&&(ui.remove(t.g),t.dispose(),_n.delete(n),Ee())}function Ll(){lu=!1;for(let n of[..._n.keys()])$h(n);if(bp(),!!Vr){Vr="";try{fetch(Auth.SUPABASE_URL+"/rest/v1/rpc/dom_leave",{method:"POST",keepalive:!0,headers:{apikey:Auth.SUPABASE_KEY,"Content-Type":"application/json"},body:JSON.stringify({p_token:Auth.token})}).catch(()=>{})}catch{}}}function bp(){let n=_n.size;et("who").hidden=!n,et("who").textContent="Рядом: "+n}async function Sp(){if(Po||!Jn||ys||!window.Auth?.me||document.hidden)return;Po=!0,yp=Date.now();let n=(gn?1:0)+(Vh?2*wl:0),t=[pt.x.toFixed(1),pt.z.toFixed(1),pt.yaw.toFixed(1),pt.lv,n].join(),e=t!==Vr;Vr=t;let i=Date.now();try{let r=await Auth.rpc("dom_tick",{p_token:Auth.token,p_x:+pt.x.toFixed(2),p_z:+pt.z.toFixed(2),p_yaw:+(pt.yaw%(2*Math.PI)).toFixed(2),p_lv:pt.lv,p_pose:n});if(Jd=0,lu=!0,ys||document.hidden){Po=!1;return}let s=new Set,o=e;for(let a of Array.isArray(r)?r.slice(0,24):[]){if(typeof a.n!="string"||![a.x,a.z,a.r].every(Number.isFinite))continue;let l=a.n.slice(0,24),c=a.l===1||a.l===-1?a.l:0;s.add(l);let h=_n.get(l);h||(h=Rd(l),Object.assign(h,{x:a.x,z:a.z,yaw:a.r,tx:a.x,tz:a.z,tr:a.r,lv:c,k:1,walk:0}),_n.set(l,h),ui.add(h.g),h.dt=1);let f=Math.hypot(a.x-h.x,a.z-h.z);Math.hypot(a.x-h.tx,a.z-h.tz)>.15&&(o=!0),(f>14||h.lv!==c&&(f>7||h.lv+c<0&&!Th(hn(a.x,a.z,c))))&&(h.x=a.x,h.z=a.z),Object.assign(h,{fx:h.x,fz:h.z,fr:h.yaw,tx:a.x,tz:a.z,tr:a.r,p:a.p&1,lv:c,k:0});let d=a.p>>1&7;h.j!==void 0&&d!==h.j&&(h.left=Math.min(3,(d-h.j+8)%8),h.done=!1),h.j=d,h.dt=xs((i-(h.at||i-1e3))/1e3,.6,3)*1.1,h.at=i}for(let a of[..._n.keys()])s.has(a)||$h(a);bp(),Ee(),gs=Date.now()+(_n.size?o?1e3:2500:e?4e3:6e3)}catch(r){if(Vh&&/Неверное место/.test(r.message||"")){Vh=!1,gs=0,Po=!1;return}if(/Войдите/.test(r.message||"")){for(let s of[..._n.keys()])$h(s);Vr="",Jh(!0)}gs=Date.now()+Math.min(6e4,5e3*2**Jd++)}Po=!1}setInterval(()=>{if(Date.now()-vp>6e5){Vr&&Ll();return}Date.now()>=gs&&Sp(),lu&&!ys&&!document.hidden&&Fo.due&&Fo.poll()},250);addEventListener("pagehide",()=>{Jn&&Ll()});document.addEventListener("visibilitychange",()=>{Jn&&(document.hidden?Ll():gs=0)});function Uy(n){let t=!1;for(let e of _n.values()){if(e.k>=1&&e.done&&!e.left&&!e.v&&!e.move)continue;e.h??(e.h=0),e.v??(e.v=0),e.k=Math.min(1,e.k+n/e.dt);let i=e.x,r=e.z;e.x=e.fx+(e.tx-e.fx)*e.k,e.z=e.fz+(e.tz-e.fz)*e.k,e.yaw=e.fr+Qh(e.fr,e.tr)*Math.min(1,e.k*2);let s=e.p?0:Rh(e.x,e.z,e.lv,.1);if(e.left&&!e.v&&(e.v=Ch(e.x,e.z,e.lv,e.h)?ap:op,e.left--),e.v||e.h>s){e.h+=e.v*n-Sl*n*n/2,e.v=e.v-Sl*n||-.001;let h=Ph(hn(e.x,e.z,e.lv));e.h>h&&(e.h=h,e.v=Math.min(-.001,e.v))}e.v<=0&&e.h<=s&&(e.v=0,e.h=s-e.h>.002?e.h+(s-e.h)*Math.min(1,n*10):s),e.move=e.h!==s;let o=e.v?Math.max(.01,e.h-s):0,a=Math.hypot(e.x-i,e.z-r),l=e.p&&e.k>=1,c=l&&Fr.find(h=>h.lv===e.lv&&Math.hypot(h.x-e.x,h.z-e.z)<.3);e.walk=a>.002?e.walk+a*3.4:0,e.done=e.k>=1,e.g.position.set(e.x,Vs(e.x,e.z,e.lv)+e.h,e.z),e.g.rotation.y=e.yaw,zh(e,l?c?c.h:.5:0,e.walk,o),t=!0}return t}var Hr=0,Kh=0,Bo="",ko=null,Dy=Do.drawer.position.z;function zy(n){let t=Do.drawer,e=Dy-Hr*.3,i=e-t.position.z;return Math.abs(i)<.001?!1:(t.position.z+=Uo?i:i*Math.min(1,n*7),Hr===.08&&Math.abs(i)<.006&&(Hr=0),!0)}async function cu(){if(!window.Auth?.isAdmin)return Hr=.08,Ee(),Je("Ящик заперт. Ключ есть только у администраторов сайта.");Ji()&&document.exitPointerLock();let n;try{n=await Auth.rpc("dom_note_get",{p_token:Auth.token})}catch(t){return Je(String(t.message||t).slice(0,120))}Hr=1,Ee(),Kh=n.rev||0,Bo=n.body||"",et("noteT").value=ko??Bo,et("noteBy").textContent=n.by?`Последним писал ${n.by}, ${new Date(n.at).toLocaleString("ru-RU",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})}`:"Записка пустая",wp(),et("note").hidden=!1,$i.clear(),ei||et("noteT").focus()}var wp=()=>{et("noteN").textContent=et("noteT").value.length+" из 4000",et("noteOk").disabled=et("noteT").value===Bo};function hu(){let n=et("noteT").value;ko=n!==Bo?n:null,et("note").hidden=!0,Hr=0,Ee(),ko!==null&&Je("Записка не сохранена. Текст останется в ящике, пока открыта страница.")}et("noteT").oninput=wp;et("noteX").onclick=hu;et("drawer").onclick=cu;et("note").addEventListener("keydown",n=>{n.key==="Escape"&&(n.stopPropagation(),hu())});et("noteOk").onclick=async()=>{let n=et("noteOk"),t=et("noteT").value;n.disabled=!0;try{let e=await Auth.rpc("dom_note_save",{p_token:Auth.token,p_body:t,p_rev:Kh});if(e.conflict){Je("Записку уже переписал другой администратор. Скопируйте свой текст, закройте ящик и откройте его снова.",9e3),ko=null,n.disabled=!1;return}Kh=e.rev,Bo=t,ko=null,hu(),Je("Записка лежит в ящике.")}catch(e){Je("Не сохранилось: "+String(e.message||e).slice(0,120),7e3),n.disabled=!1}};addEventListener("resize",Oo);yn.addEventListener("webglcontextlost",n=>n.preventDefault());yn.addEventListener("webglcontextrestored",()=>{ci.shadowMap.needsUpdate=!0,Ee()});et("hint").querySelector("p").textContent=ei?"Джойстик слева: идти. Палец по экрану: смотреть. Кнопка справа: прыжок. На стулья можно сесть.":"W A S D: идти. Мышь: смотреть. Пробел: прыжок. F: сесть или встать. M: карта. T: чат. Нажмите на портрет, чтобы подойти.";(async()=>{if(Jn){if(Oo(),requestAnimationFrame(qh),!window.Auth)return Jh(!0);await Auth.ready,qd();let t=null;Auth.onChange(e=>{qd();let i=e?e.username+e.role:"";Jh(!e),t!==i&&(t=i,Fo.reset(),e?Il():(Wr(),Go=!1,et("pubBtn").hidden=!0))});return}let n=null;try{n=await zo.get("layout")}catch{}if(Array.isArray(n))for(let t of n){if(!Zn(t.wall))continue;let e=_s(t);qs(e),t.img&&zo.get("img:"+t.id).then(async i=>{if(!i)throw 0;Vo.set(t.id,i),e.setImage(Ho(await Al(i),1280)),e.refresh(),Ee()}).catch(()=>{t.img=!1,Ee()})}else await dp();Oo(),requestAnimationFrame(qh)})();location.hash==="#test"&&(window.DOM3D={Ray:wo,drop:ou,me:pt,list:Fe,scene:ui,cam:Qe,renderer:ci,teleport:Rl,setEdit:Zs,select:hi,focus:No,useFiles:El,pick:Xs,fit:Hs,walls:yi,dirty:Ee,get sel(){return Zt},load:Tl,layout:Kd,keys:$i,joy:Zi,seats:Fr,near:eu,sit:sp,stand:Wo,look:li,zones:Do,lamps:Wh,get seat(){return gn},get eye(){return Io},siteLoad:Il,publish:pp,get canEdit(){return vi},collide:Or,others:_n,net:Sp,openDrawer:cu,bigMap:Xr,mini:yl,bigP:Lo,groundAt:Vs,roomAt:hn,get gated(){return ys},jump:Cl,topAt:Rh,chat:Fo,book:_p,roomsOf:qn,levelAt:Eh,get hop(){return Tn},get jumps(){return wl},get noteText(){return et("noteT").value}});})();
