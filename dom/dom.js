/* Собрано из dom/src. three.js: MIT, threejs.org */
(()=>{var Op=Object.defineProperty;var Fp=(n,t,e)=>t in n?Op(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var Au=(n,t,e)=>Fp(n,typeof t!="symbol"?t+"":t,e);var Bp=0,Eu=1,kp=2;var gl=1,Gp=2,Hi=3,bs=0,Nn=1,Cn=2,_s=0,Dr=1,Ru=2,Cu=3,Pu=4,Vp=5,ks=100,Hp=101,Wp=102,Iu=103,Lu=104,Xp=200,Yp=201,qp=202,Zp=203,Nc=204,Oc=205,Jp=206,$p=207,Kp=208,jp=209,Qp=210,tm=211,em=212,nm=213,im=214,sm=0,rm=1,om=2,Oa=3,am=4,lm=5,cm=6,hm=7,Ih=0,um=1,fm=2,zi=0,dm=1,pm=2,mm=3,gm=4,xm=5,_m=6,ym=7;var hd=300,Nr=301,Or=302,Fc=303,Bc=304,xl=306,vo=1e3,pn=1001,kc=1002,En=1003,Du=1004;var ro=1005;var Dn=1006,Kl=1007;var Vs=1008;var ys=1009,vm=1010,bm=1011,Lh=1012,ud=1013,xs=1014,Di=1015,bo=1016,fd=1017,dd=1018,Ws=1020,Sm=1021,Ti=1023,wm=1024,Mm=1025,Xs=1026,Fr=1027,pd=1028,md=1029,Tm=1030,gd=1031,xd=1033,jl=33776,Ql=33777,tc=33778,ec=33779,Uu=35840,zu=35841,Nu=35842,Ou=35843,_d=36196,Fu=37492,Bu=37496,ku=37808,Gu=37809,Vu=37810,Hu=37811,Wu=37812,Xu=37813,Yu=37814,qu=37815,Zu=37816,Ju=37817,$u=37818,Ku=37819,ju=37820,Qu=37821,nc=36492,tf=36494,ef=36495,Am=36283,nf=36284,sf=36285,rf=36286;var Fa=2300,Ba=2301,ic=2302,of=2400,af=2401,lf=2402;var Em=3200,Rm=3201,Dh=0,Cm=1,gs="",hn="srgb",Ms="srgb-linear",Uh="display-p3",_l="display-p3-linear",ka="linear",qe="srgb",Ga="rec709",Va="p3";var cr=7680;var cf=519,Pm=512,Im=513,Lm=514,yd=515,Dm=516,Um=517,zm=518,Nm=519,Gc=35044;var hf="300 es",Vc=1035,Xi=2e3,Ha=2001,Ss=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let r=this._listeners[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sc=Math.PI/180,Hc=180/Math.PI;function Yi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]).toLowerCase()}function Rn(n,t,e){return Math.max(t,Math.min(e,n))}function Om(n,t){return(n%t+t)%t}function rc(n,t,e){return(1-e)*n+e*t}function uf(n){return(n&n-1)===0&&n!==0}function Wc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ui(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ne(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var _t=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Rn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Se=class n{constructor(t,e,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c)}set(t,e,i,r,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],p=i[5],x=i[8],y=r[0],m=r[3],g=r[6],M=r[1],S=r[4],E=r[7],P=r[2],L=r[5],U=r[8];return s[0]=o*y+a*M+l*P,s[3]=o*m+a*S+l*L,s[6]=o*g+a*E+l*U,s[1]=c*y+h*M+f*P,s[4]=c*m+h*S+f*L,s[7]=c*g+h*E+f*U,s[2]=d*y+p*M+x*P,s[5]=d*m+p*S+x*L,s[8]=d*g+p*E+x*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*s,p=c*s-o*l,x=e*f+i*d+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=f*y,t[1]=(r*c-h*i)*y,t[2]=(a*i-r*o)*y,t[3]=d*y,t[4]=(h*e-r*l)*y,t[5]=(r*s-a*e)*y,t[6]=p*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*s)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(oc.makeScale(t,e)),this}rotate(t){return this.premultiply(oc.makeRotation(-t)),this}translate(t,e){return this.premultiply(oc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},oc=new Se;function vd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Wa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Fm(){let n=Wa("canvas");return n.style.display="block",n}var ff={};function bd(n){n in ff||(ff[n]=!0,console.warn(n))}var df=new Se().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),pf=new Se().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),la={[Ms]:{transfer:ka,primaries:Ga,toReference:n=>n,fromReference:n=>n},[hn]:{transfer:qe,primaries:Ga,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[_l]:{transfer:ka,primaries:Va,toReference:n=>n.applyMatrix3(pf),fromReference:n=>n.applyMatrix3(df)},[Uh]:{transfer:qe,primaries:Va,toReference:n=>n.convertSRGBToLinear().applyMatrix3(pf),fromReference:n=>n.applyMatrix3(df).convertLinearToSRGB()}},Bm=new Set([Ms,_l]),Oe={enabled:!0,_workingColorSpace:Ms,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Bm.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=la[t].toReference,r=la[e].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return la[n].primaries},getTransfer:function(n){return n===gs?ka:la[n].transfer}};function Ur(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ac(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var hr,Xa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{hr===void 0&&(hr=Wa("canvas")),hr.width=t.width,hr.height=t.height;let i=hr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=hr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ur(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ur(e[i]/255)*255):e[i]=Ur(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},km=0,Ya=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Yi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(lc(r[o].image)):s.push(lc(r[o]))}else s=lc(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function lc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gm=0,Zn=class n extends Ss{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=pn,r=pn,s=Dn,o=Vs,a=Ti,l=ys,c=n.DEFAULT_ANISOTROPY,h=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Yi(),this.name="",this.source=new Ya(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vo:t.x=t.x-Math.floor(t.x);break;case pn:t.x=t.x<0?0:1;break;case kc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vo:t.y=t.y-Math.floor(t.y);break;case pn:t.y=t.y<0?0:1;break;case kc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=hd;Zn.DEFAULT_ANISOTROPY=1;var $e=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],x=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+y)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,E=(p+1)/2,P=(g+1)/2,L=(h+d)/4,U=(f+y)/4,Z=(x+m)/4;return S>E&&S>P?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=L/i,s=U/i):E>P?E<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),i=L/r,s=Z/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=U/s,r=Z/s),this.set(i,r,s,e),this}let M=Math.sqrt((m-x)*(m-x)+(f-y)*(f-y)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(f-y)/M,this.z=(d-h)/M,this.w=Math.acos((c+p+g-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xc=class extends Ss{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new $e(0,0,t,e),this.scissorTest=!1,this.viewport=new $e(0,0,t,e);let r={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},i);let s=new Zn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ya(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qi=class extends Xc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},qa=class extends Zn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=En,this.minFilter=En,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yc=class extends Zn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=En,this.minFilter=En,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var di=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3],d=s[o+0],p=s[o+1],x=s[o+2],y=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=x,t[e+3]=y;return}if(f!==y||l!==d||c!==p||h!==x){let m=1-a,g=l*d+c*p+h*x+f*y,M=g>=0?1:-1,S=1-g*g;if(S>Number.EPSILON){let P=Math.sqrt(S),L=Math.atan2(P,g*M);m=Math.sin(m*L)/P,a=Math.sin(a*L)/P}let E=a*M;if(l=l*m+d*E,c=c*m+p*E,h=h*m+x*E,f=f*m+y*E,m===1-a){let P=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=P,c*=P,h*=P,f*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=s[o],d=s[o+1],p=s[o+2],x=s[o+3];return t[e]=a*x+h*f+l*p-c*d,t[e+1]=l*x+h*d+c*f-a*p,t[e+2]=c*x+h*p+a*d-l*f,t[e+3]=h*x-a*f-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),f=a(s/2),d=l(i/2),p=l(r/2),x=l(s/2);switch(o){case"XYZ":this._x=d*h*f+c*p*x,this._y=c*p*f-d*h*x,this._z=c*h*x+d*p*f,this._w=c*h*f-d*p*x;break;case"YXZ":this._x=d*h*f+c*p*x,this._y=c*p*f-d*h*x,this._z=c*h*x-d*p*f,this._w=c*h*f+d*p*x;break;case"ZXY":this._x=d*h*f-c*p*x,this._y=c*p*f+d*h*x,this._z=c*h*x+d*p*f,this._w=c*h*f-d*p*x;break;case"ZYX":this._x=d*h*f-c*p*x,this._y=c*p*f+d*h*x,this._z=c*h*x-d*p*f,this._w=c*h*f+d*p*x;break;case"YZX":this._x=d*h*f+c*p*x,this._y=c*p*f+d*h*x,this._z=c*h*x-d*p*f,this._w=c*h*f-d*p*x;break;case"XZY":this._x=d*h*f-c*p*x,this._y=c*p*f-d*h*x,this._z=c*h*x+d*p*f,this._w=c*h*f+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Rn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*r+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),h=2*(a*e-s*r),f=2*(s*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-s*f,this.z=r+l*f+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return cc.copy(this).projectOnVector(t),this.sub(cc)}reflect(t){return this.sub(cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Rn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cc=new V,mf=new di,Zi=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Si):Si.fromBufferAttribute(s,o),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ca.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ca.copy(i.boundingBox)),ca.applyMatrix4(t.matrixWorld),this.union(ca)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(oo),ha.subVectors(this.max,oo),ur.subVectors(t.a,oo),fr.subVectors(t.b,oo),dr.subVectors(t.c,oo),hs.subVectors(fr,ur),us.subVectors(dr,fr),Ds.subVectors(ur,dr);let e=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Ds.z,Ds.y,hs.z,0,-hs.x,us.z,0,-us.x,Ds.z,0,-Ds.x,-hs.y,hs.x,0,-us.y,us.x,0,-Ds.y,Ds.x,0];return!hc(e,ur,fr,dr,ha)||(e=[1,0,0,0,1,0,0,0,1],!hc(e,ur,fr,dr,ha))?!1:(ua.crossVectors(hs,us),e=[ua.x,ua.y,ua.z],hc(e,ur,fr,dr,ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Fi=[new V,new V,new V,new V,new V,new V,new V,new V],Si=new V,ca=new Zi,ur=new V,fr=new V,dr=new V,hs=new V,us=new V,Ds=new V,oo=new V,ha=new V,ua=new V,Us=new V;function hc(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Us.fromArray(n,s);let a=r.x*Math.abs(Us.x)+r.y*Math.abs(Us.y)+r.z*Math.abs(Us.z),l=t.dot(Us),c=e.dot(Us),h=i.dot(Us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Vm=new Zi,ao=new V,uc=new V,Ys=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Vm.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ao.subVectors(t,this.center);let e=ao.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(ao,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ao.copy(t.center).add(uc)),this.expandByPoint(ao.copy(t.center).sub(uc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bi=new V,fc=new V,fa=new V,fs=new V,dc=new V,da=new V,pc=new V,Za=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){fc.copy(t).add(e).multiplyScalar(.5),fa.copy(e).sub(t).normalize(),fs.copy(this.origin).sub(fc);let s=t.distanceTo(e)*.5,o=-this.direction.dot(fa),a=fs.dot(this.direction),l=-fs.dot(fa),c=fs.lengthSq(),h=Math.abs(1-o*o),f,d,p,x;if(h>0)if(f=o*l-a,d=o*a-l,x=s*h,f>=0)if(d>=-x)if(d<=x){let y=1/h;f*=y,d*=y,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-x?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c):d<=x?(f=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(fc).addScaledVector(fa,d),p}intersectSphere(t,e){Bi.subVectors(t.center,this.origin);let i=Bi.dot(this.direction),r=Bi.dot(Bi)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,i,r,s){dc.subVectors(e,t),da.subVectors(i,t),pc.crossVectors(dc,da);let o=this.direction.dot(pc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fs.subVectors(this.origin,t);let l=a*this.direction.dot(da.crossVectors(fs,da));if(l<0)return null;let c=a*this.direction.dot(dc.cross(fs));if(c<0||l+c>o)return null;let h=-a*fs.dot(pc);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class n{constructor(t,e,i,r,s,o,a,l,c,h,f,d,p,x,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c,h,f,d,p,x,y,m)}set(t,e,i,r,s,o,a,l,c,h,f,d,p,x,y,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=d,g[3]=p,g[7]=x,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/pr.setFromMatrixColumn(t,0).length(),s=1/pr.setFromMatrixColumn(t,1).length(),o=1/pr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let d=o*h,p=o*f,x=a*h,y=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+x*c,e[5]=d-y*c,e[9]=-a*l,e[2]=y-d*c,e[6]=x+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,p=l*f,x=c*h,y=c*f;e[0]=d+y*a,e[4]=x*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-x,e[6]=y+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,p=l*f,x=c*h,y=c*f;e[0]=d-y*a,e[4]=-o*f,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,p=o*f,x=a*h,y=a*f;e[0]=l*h,e[4]=x*c-p,e[8]=d*c+y,e[1]=l*f,e[5]=y*c+d,e[9]=p*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,x=a*l,y=a*c;e[0]=l*h,e[4]=y-d*f,e[8]=x*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+x,e[10]=d-y*f}else if(t.order==="XZY"){let d=o*l,p=o*c,x=a*l,y=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+y,e[5]=o*h,e[9]=p*f-x,e[2]=x*f-p,e[6]=a*h,e[10]=y*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hm,t,Wm)}lookAt(t,e,i){let r=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),ds.crossVectors(i,ei),ds.lengthSq()===0&&(Math.abs(i.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),ds.crossVectors(i,ei)),ds.normalize(),pa.crossVectors(ei,ds),r[0]=ds.x,r[4]=pa.x,r[8]=ei.x,r[1]=ds.y,r[5]=pa.y,r[9]=ei.y,r[2]=ds.z,r[6]=pa.z,r[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],p=i[13],x=i[2],y=i[6],m=i[10],g=i[14],M=i[3],S=i[7],E=i[11],P=i[15],L=r[0],U=r[4],Z=r[8],J=r[12],w=r[1],R=r[5],et=r[9],ft=r[13],W=r[2],ct=r[6],it=r[10],pt=r[14],mt=r[3],ut=r[7],vt=r[11],Et=r[15];return s[0]=o*L+a*w+l*W+c*mt,s[4]=o*U+a*R+l*ct+c*ut,s[8]=o*Z+a*et+l*it+c*vt,s[12]=o*J+a*ft+l*pt+c*Et,s[1]=h*L+f*w+d*W+p*mt,s[5]=h*U+f*R+d*ct+p*ut,s[9]=h*Z+f*et+d*it+p*vt,s[13]=h*J+f*ft+d*pt+p*Et,s[2]=x*L+y*w+m*W+g*mt,s[6]=x*U+y*R+m*ct+g*ut,s[10]=x*Z+y*et+m*it+g*vt,s[14]=x*J+y*ft+m*pt+g*Et,s[3]=M*L+S*w+E*W+P*mt,s[7]=M*U+S*R+E*ct+P*ut,s[11]=M*Z+S*et+E*it+P*vt,s[15]=M*J+S*ft+E*pt+P*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],p=t[14],x=t[3],y=t[7],m=t[11],g=t[15];return x*(+s*l*f-r*c*f-s*a*d+i*c*d+r*a*p-i*l*p)+y*(+e*l*p-e*c*d+s*o*d-r*o*p+r*c*h-s*l*h)+m*(+e*c*f-e*a*p-s*o*f+i*o*p+s*a*h-i*c*h)+g*(-r*a*h-e*l*f+e*a*d+r*o*f-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],p=t[11],x=t[12],y=t[13],m=t[14],g=t[15],M=f*m*c-y*d*c+y*l*p-a*m*p-f*l*g+a*d*g,S=x*d*c-h*m*c-x*l*p+o*m*p+h*l*g-o*d*g,E=h*y*c-x*f*c+x*a*p-o*y*p-h*a*g+o*f*g,P=x*f*l-h*y*l-x*a*d+o*y*d+h*a*m-o*f*m,L=e*M+i*S+r*E+s*P;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return t[0]=M*U,t[1]=(y*d*s-f*m*s-y*r*p+i*m*p+f*r*g-i*d*g)*U,t[2]=(a*m*s-y*l*s+y*r*c-i*m*c-a*r*g+i*l*g)*U,t[3]=(f*l*s-a*d*s-f*r*c+i*d*c+a*r*p-i*l*p)*U,t[4]=S*U,t[5]=(h*m*s-x*d*s+x*r*p-e*m*p-h*r*g+e*d*g)*U,t[6]=(x*l*s-o*m*s-x*r*c+e*m*c+o*r*g-e*l*g)*U,t[7]=(o*d*s-h*l*s+h*r*c-e*d*c-o*r*p+e*l*p)*U,t[8]=E*U,t[9]=(x*f*s-h*y*s-x*i*p+e*y*p+h*i*g-e*f*g)*U,t[10]=(o*y*s-x*a*s+x*i*c-e*y*c-o*i*g+e*a*g)*U,t[11]=(h*a*s-o*f*s-h*i*c+e*f*c+o*i*p-e*a*p)*U,t[12]=P*U,t[13]=(h*y*r-x*f*r+x*i*d-e*y*d-h*i*m+e*f*m)*U,t[14]=(x*a*r-o*y*r-x*i*l+e*y*l+o*i*m-e*a*m)*U,t[15]=(o*f*r-h*a*r+h*i*l-e*f*l-o*i*d+e*a*d)*U,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,f=a+a,d=s*c,p=s*h,x=s*f,y=o*h,m=o*f,g=a*f,M=l*c,S=l*h,E=l*f,P=i.x,L=i.y,U=i.z;return r[0]=(1-(y+g))*P,r[1]=(p+E)*P,r[2]=(x-S)*P,r[3]=0,r[4]=(p-E)*L,r[5]=(1-(d+g))*L,r[6]=(m+M)*L,r[7]=0,r[8]=(x+S)*U,r[9]=(m-M)*U,r[10]=(1-(d+y))*U,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=pr.set(r[0],r[1],r[2]).length(),o=pr.set(r[4],r[5],r[6]).length(),a=pr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],wi.copy(this);let c=1/s,h=1/o,f=1/a;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=h,wi.elements[5]*=h,wi.elements[6]*=h,wi.elements[8]*=f,wi.elements[9]*=f,wi.elements[10]*=f,e.setFromRotationMatrix(wi),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=Xi){let l=this.elements,c=2*s/(e-t),h=2*s/(i-r),f=(e+t)/(e-t),d=(i+r)/(i-r),p,x;if(a===Xi)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Ha)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=Xi){let l=this.elements,c=1/(e-t),h=1/(i-r),f=1/(o-s),d=(e+t)*c,p=(i+r)*h,x,y;if(a===Xi)x=(o+s)*f,y=-2*f;else if(a===Ha)x=s*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},pr=new V,wi=new Ie,Hm=new V(0,0,0),Wm=new V(1,1,1),ds=new V,pa=new V,ei=new V,gf=new Ie,xf=new di,Jn=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],f=r[2],d=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(Rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Rn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Rn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Rn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Rn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return gf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xf.setFromEuler(this),this.setFromQuaternion(xf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var So=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xm=0,_f=new V,mr=new di,ki=new Ie,ma=new V,lo=new V,Ym=new V,qm=new di,yf=new V(1,0,0),vf=new V(0,1,0),bf=new V(0,0,1),Zm={type:"added"},Jm={type:"removed"},mc={type:"childadded",child:null},gc={type:"childremoved",child:null},Fn=class n extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new Jn,i=new di,r=new V(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ie},normalMatrix:{value:new Se}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new So,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.multiply(mr),this}rotateOnWorldAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.premultiply(mr),this}rotateX(t){return this.rotateOnAxis(yf,t)}rotateY(t){return this.rotateOnAxis(vf,t)}rotateZ(t){return this.rotateOnAxis(bf,t)}translateOnAxis(t,e){return _f.copy(t).applyQuaternion(this.quaternion),this.position.add(_f.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yf,t)}translateY(t){return this.translateOnAxis(vf,t)}translateZ(t){return this.translateOnAxis(bf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ma.copy(t):ma.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(lo,ma,this.up):ki.lookAt(ma,lo,this.up),this.quaternion.setFromRotationMatrix(ki),r&&(ki.extractRotation(r.matrixWorld),mr.setFromRotationMatrix(ki),this.quaternion.premultiply(mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Zm),mc.child=t,this.dispatchEvent(mc),mc.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jm),gc.child=t,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,t,Ym),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,qm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++){let s=e[i];(s.matrixWorldAutoUpdate===!0||t===!0)&&s.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++){let a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};Fn.DEFAULT_UP=new V(0,1,0);Fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mi=new V,Gi=new V,xc=new V,Vi=new V,gr=new V,xr=new V,Sf=new V,_c=new V,yc=new V,vc=new V,Hs=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Mi.subVectors(t,e),r.cross(Mi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Mi.subVectors(r,e),Gi.subVectors(i,e),xc.subVectors(t,e);let o=Mi.dot(Mi),a=Mi.dot(Gi),l=Mi.dot(xc),c=Gi.dot(Gi),h=Gi.dot(xc),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,p=(c*l-a*h)*d,x=(o*h-a*l)*d;return s.set(1-p-x,x,p)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(t,e,i,r,s,o,a,l){return this.getBarycoord(t,e,i,r,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Vi.x),l.addScaledVector(o,Vi.y),l.addScaledVector(a,Vi.z),l)}static isFrontFacing(t,e,i,r){return Mi.subVectors(i,e),Gi.subVectors(t,e),Mi.cross(Gi).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),Mi.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;gr.subVectors(r,i),xr.subVectors(s,i),_c.subVectors(t,i);let l=gr.dot(_c),c=xr.dot(_c);if(l<=0&&c<=0)return e.copy(i);yc.subVectors(t,r);let h=gr.dot(yc),f=xr.dot(yc);if(h>=0&&f<=h)return e.copy(r);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(gr,o);vc.subVectors(t,s);let p=gr.dot(vc),x=xr.dot(vc);if(x>=0&&p<=x)return e.copy(s);let y=p*c-l*x;if(y<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(i).addScaledVector(xr,a);let m=h*x-p*f;if(m<=0&&f-h>=0&&p-x>=0)return Sf.subVectors(s,r),a=(f-h)/(f-h+(p-x)),e.copy(r).addScaledVector(Sf,a);let g=1/(m+y+d);return o=y*g,a=d*g,e.copy(i).addScaledVector(gr,o).addScaledVector(xr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},ga={h:0,s:0,l:0};function bc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Te=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,r=Oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Oe.toWorkingColorSpace(this,r),this}setHSL(t,e,i,r=Oe.workingColorSpace){if(t=Om(t,1),e=Rn(e,0,1),i=Rn(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=bc(o,s,t+1/3),this.g=bc(o,s,t),this.b=bc(o,s,t-1/3)}return Oe.toWorkingColorSpace(this,r),this}setStyle(t,e=hn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){let i=Sd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ur(t.r),this.g=Ur(t.g),this.b=Ur(t.b),this}copyLinearToSRGB(t){return this.r=ac(t.r),this.g=ac(t.g),this.b=ac(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return Oe.fromWorkingColorSpace(Ln.copy(this),t),Math.round(Rn(Ln.r*255,0,255))*65536+Math.round(Rn(Ln.g*255,0,255))*256+Math.round(Rn(Ln.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Oe.workingColorSpace){Oe.fromWorkingColorSpace(Ln.copy(this),e);let i=Ln.r,r=Ln.g,s=Ln.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Oe.workingColorSpace){return Oe.fromWorkingColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=hn){Oe.fromWorkingColorSpace(Ln.copy(this),t);let e=Ln.r,i=Ln.g,r=Ln.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(ps),this.setHSL(ps.h+t,ps.s+e,ps.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ps),t.getHSL(ga);let i=rc(ps.h,ga.h,e),r=rc(ps.s,ga.s,e),s=rc(ps.l,ga.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new Te;Te.NAMES=Sd;var $m=0,Ji=class extends Ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Yi(),this.name="",this.type="Material",this.blending=Dr,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nc,this.blendDst=Oc,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=Oa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cr,this.stencilZFail=cr,this.stencilZPass=cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Dr&&(i.blending=this.blending),this.side!==bs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Nc&&(i.blendSrc=this.blendSrc),this.blendDst!==Oc&&(i.blendDst=this.blendDst),this.blendEquation!==ks&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Oa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==cr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==cr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},un=class extends Ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var dn=new V,xa=new _t,On=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Gc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return bd("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)xa.fromBufferAttribute(this,e),xa.applyMatrix3(t),this.setXY(e,xa.x,xa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ui(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ne(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ui(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ui(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ui(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ui(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),r=Ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),r=Ne(r,this.array),s=Ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Gc&&(t.usage=this.usage),t}};var Ja=class extends On{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var $a=class extends On{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ve=class extends On{constructor(t,e,i){super(new Float32Array(t),e,i)}},Km=0,fi=new Ie,Sc=new Fn,_r=new V,ni=new Zi,co=new Zi,wn=new V,Ke=class n extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vd(t)?$a:Ja)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Se().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fi.makeRotationFromQuaternion(t),this.applyMatrix4(fi),this}rotateX(t){return fi.makeRotationX(t),this.applyMatrix4(fi),this}rotateY(t){return fi.makeRotationY(t),this.applyMatrix4(fi),this}rotateZ(t){return fi.makeRotationZ(t),this.applyMatrix4(fi),this}translate(t,e,i){return fi.makeTranslation(t,e,i),this.applyMatrix4(fi),this}scale(t,e,i){return fi.makeScale(t,e,i),this.applyMatrix4(fi),this}lookAt(t){return Sc.lookAt(t),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(t){let e=[];for(let i=0,r=t.length;i<r;i++){let s=t[i];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ve(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];ni.setFromBufferAttribute(s),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];co.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(ni.min,co.min),ni.expandByPoint(wn),wn.addVectors(ni.max,co.max),ni.expandByPoint(wn)):(ni.expandByPoint(co.min),ni.expandByPoint(co.max))}ni.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)wn.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(wn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)wn.fromBufferAttribute(a,c),l&&(_r.fromBufferAttribute(t,c),wn.add(_r)),r=Math.max(r,i.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new On(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let Z=0;Z<i.count;Z++)a[Z]=new V,l[Z]=new V;let c=new V,h=new V,f=new V,d=new _t,p=new _t,x=new _t,y=new V,m=new V;function g(Z,J,w){c.fromBufferAttribute(i,Z),h.fromBufferAttribute(i,J),f.fromBufferAttribute(i,w),d.fromBufferAttribute(s,Z),p.fromBufferAttribute(s,J),x.fromBufferAttribute(s,w),h.sub(c),f.sub(c),p.sub(d),x.sub(d);let R=1/(p.x*x.y-x.x*p.y);isFinite(R)&&(y.copy(h).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(R),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(R),a[Z].add(y),a[J].add(y),a[w].add(y),l[Z].add(m),l[J].add(m),l[w].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let Z=0,J=M.length;Z<J;++Z){let w=M[Z],R=w.start,et=w.count;for(let ft=R,W=R+et;ft<W;ft+=3)g(t.getX(ft+0),t.getX(ft+1),t.getX(ft+2))}let S=new V,E=new V,P=new V,L=new V;function U(Z){P.fromBufferAttribute(r,Z),L.copy(P);let J=a[Z];S.copy(J),S.sub(P.multiplyScalar(P.dot(J))).normalize(),E.crossVectors(L,J);let R=E.dot(l[Z])<0?-1:1;o.setXYZW(Z,S.x,S.y,S.z,R)}for(let Z=0,J=M.length;Z<J;++Z){let w=M[Z],R=w.start,et=w.count;for(let ft=R,W=R+et;ft<W;ft+=3)U(t.getX(ft+0)),U(t.getX(ft+1)),U(t.getX(ft+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new On(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new V,s=new V,o=new V,a=new V,l=new V,c=new V,h=new V,f=new V;if(t)for(let d=0,p=t.count;d<p;d+=3){let x=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(e,x),s.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)wn.fromBufferAttribute(t,e),wn.normalize(),t.setXYZ(e,wn.x,wn.y,wn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),p=0,x=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let g=0;g<h;g++)d[x++]=c[p++]}return new On(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],f=s[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wf=new Ie,zs=new Za,_a=new Ys,Mf=new V,yr=new V,vr=new V,br=new V,wc=new V,ya=new V,va=new _t,ba=new _t,Sa=new _t,Tf=new V,Af=new V,Ef=new V,wa=new V,Ma=new V,Ge=class extends Fn{constructor(t=new Ke,e=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){ya.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],f=s[l];h!==0&&(wc.fromBufferAttribute(f,t),o?ya.addScaledVector(wc,h):ya.addScaledVector(wc.sub(e),h))}e.add(ya)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_a.copy(i.boundingSphere),_a.applyMatrix4(s),zs.copy(t.ray).recast(t.near),!(_a.containsPoint(zs.origin)===!1&&(zs.intersectSphere(_a,Mf)===null||zs.origin.distanceToSquared(Mf)>(t.far-t.near)**2))&&(wf.copy(s).invert(),zs.copy(t.ray).applyMatrix4(wf),!(i.boundingBox!==null&&zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=d.length;x<y;x++){let m=d[x],g=o[m.materialIndex],M=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let E=M,P=S;E<P;E+=3){let L=a.getX(E),U=a.getX(E+1),Z=a.getX(E+2);r=Ta(this,g,t,i,c,h,f,L,U,Z),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let x=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=x,g=y;m<g;m+=3){let M=a.getX(m),S=a.getX(m+1),E=a.getX(m+2);r=Ta(this,o,t,i,c,h,f,M,S,E),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,y=d.length;x<y;x++){let m=d[x],g=o[m.materialIndex],M=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let E=M,P=S;E<P;E+=3){let L=E,U=E+1,Z=E+2;r=Ta(this,g,t,i,c,h,f,L,U,Z),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let x=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=x,g=y;m<g;m+=3){let M=m,S=m+1,E=m+2;r=Ta(this,o,t,i,c,h,f,M,S,E),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function jm(n,t,e,i,r,s,o,a){let l;if(t.side===Nn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===bs,a),l===null)return null;Ma.copy(a),Ma.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ma);return c<e.near||c>e.far?null:{distance:c,point:Ma.clone(),object:n}}function Ta(n,t,e,i,r,s,o,a,l,c){n.getVertexPosition(a,yr),n.getVertexPosition(l,vr),n.getVertexPosition(c,br);let h=jm(n,t,e,i,yr,vr,br,wa);if(h){r&&(va.fromBufferAttribute(r,a),ba.fromBufferAttribute(r,l),Sa.fromBufferAttribute(r,c),h.uv=Hs.getInterpolation(wa,yr,vr,br,va,ba,Sa,new _t)),s&&(va.fromBufferAttribute(s,a),ba.fromBufferAttribute(s,l),Sa.fromBufferAttribute(s,c),h.uv1=Hs.getInterpolation(wa,yr,vr,br,va,ba,Sa,new _t)),o&&(Tf.fromBufferAttribute(o,a),Af.fromBufferAttribute(o,l),Ef.fromBufferAttribute(o,c),h.normal=Hs.getInterpolation(wa,yr,vr,br,Tf,Af,Ef,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new V,materialIndex:0};Hs.getNormal(yr,vr,br,f.normal),h.face=f}return h}var sn=class n extends Ke{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,p=0;x("z","y","x",-1,-1,i,e,t,o,s,0),x("z","y","x",1,-1,i,e,-t,o,s,1),x("x","z","y",1,1,t,i,e,r,o,2),x("x","z","y",1,-1,t,i,-e,r,o,3),x("x","y","z",1,-1,t,e,i,r,s,4),x("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(f,2));function x(y,m,g,M,S,E,P,L,U,Z,J){let w=E/U,R=P/Z,et=E/2,ft=P/2,W=L/2,ct=U+1,it=Z+1,pt=0,mt=0,ut=new V;for(let vt=0;vt<it;vt++){let Et=vt*R-ft;for(let Vt=0;Vt<ct;Vt++){let te=Vt*w-et;ut[y]=te*M,ut[m]=Et*S,ut[g]=W,c.push(ut.x,ut.y,ut.z),ut[y]=0,ut[m]=0,ut[g]=L>0?1:-1,h.push(ut.x,ut.y,ut.z),f.push(Vt/U),f.push(1-vt/Z),pt+=1}}for(let vt=0;vt<Z;vt++)for(let Et=0;Et<U;Et++){let Vt=d+Et+ct*vt,te=d+Et+ct*(vt+1),lt=d+(Et+1)+ct*(vt+1),wt=d+(Et+1)+ct*vt;l.push(Vt,te,wt),l.push(te,lt,wt),mt+=6}a.addGroup(p,mt,J),p+=mt,d+=pt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Br(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function Vn(n){let t={};for(let e=0;e<n.length;e++){let i=Br(n[e]);for(let r in i)t[r]=i[r]}return t}function Qm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function wd(n){return n.getRenderTarget()===null?n.outputColorSpace:Oe.workingColorSpace}var t0={clone:Br,merge:Vn},e0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ni=class extends Ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e0,this.fragmentShader=n0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Br(t.uniforms),this.uniformsGroups=Qm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ka=class extends Fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=Xi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ms=new V,Rf=new _t,Cf=new _t,Un=class extends Ka{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Hc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hc*2*Math.atan(Math.tan(sc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ms.x,ms.y).multiplyScalar(-t/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ms.x,ms.y).multiplyScalar(-t/ms.z)}getViewSize(t,e){return this.getViewBounds(t,Rf,Cf),e.subVectors(Cf,Rf)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sc*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Sr=-90,wr=1,qc=class extends Fn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Un(Sr,wr,t,e);r.layers=this.layers,this.add(r);let s=new Un(Sr,wr,t,e);s.layers=this.layers,this.add(s);let o=new Un(Sr,wr,t,e);o.layers=this.layers,this.add(o);let a=new Un(Sr,wr,t,e);a.layers=this.layers,this.add(a);let l=new Un(Sr,wr,t,e);l.layers=this.layers,this.add(l);let c=new Un(Sr,wr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Xi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ha)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,l),t.setRenderTarget(i,4,r),t.render(e,c),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,r),t.render(e,h),t.setRenderTarget(f,d,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},ja=class extends Zn{constructor(t,e,i,r,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Nr,super(t,e,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zc=class extends qi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new ja(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new sn(5,5,5),s=new Ni({name:"CubemapFromEquirect",uniforms:Br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:_s});s.uniforms.tEquirect.value=e;let o=new Ge(r,s),a=e.minFilter;return e.minFilter===Vs&&(e.minFilter=Dn),new qc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,r){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},Mc=new V,i0=new V,s0=new Se,Wi=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=Mc.subVectors(i,e).cross(i0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Mc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||s0.getNormalMatrix(t),r=this.coplanarPoint(Mc).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ns=new Ys,Aa=new V,wo=class{constructor(t=new Wi,e=new Wi,i=new Wi,r=new Wi,s=new Wi,o=new Wi){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Xi){let i=this.planes,r=t.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],f=r[6],d=r[7],p=r[8],x=r[9],y=r[10],m=r[11],g=r[12],M=r[13],S=r[14],E=r[15];if(i[0].setComponents(l-s,d-c,m-p,E-g).normalize(),i[1].setComponents(l+s,d+c,m+p,E+g).normalize(),i[2].setComponents(l+o,d+h,m+x,E+M).normalize(),i[3].setComponents(l-o,d-h,m-x,E-M).normalize(),i[4].setComponents(l-a,d-f,m-y,E-S).normalize(),e===Xi)i[5].setComponents(l+a,d+f,m+y,E+S).normalize();else if(e===Ha)i[5].setComponents(a,f,y,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(t){return Ns.center.set(0,0,0),Ns.radius=.7071067811865476,Ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(Aa.x=r.normal.x>0?t.max.x:t.min.x,Aa.y=r.normal.y>0?t.max.y:t.min.y,Aa.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Aa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Md(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function r0(n,t){let e=t.isWebGL2,i=new WeakMap;function r(c,h){let f=c.array,d=c.usage,p=f.byteLength,x=n.createBuffer();n.bindBuffer(h,x),n.bufferData(h,f,d),c.onUploadCallback();let y;if(f instanceof Float32Array)y=n.FLOAT;else if(f instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)y=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)y=n.SHORT;else if(f instanceof Uint32Array)y=n.UNSIGNED_INT;else if(f instanceof Int32Array)y=n.INT;else if(f instanceof Int8Array)y=n.BYTE;else if(f instanceof Uint8Array)y=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)y=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:y,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:p}}function s(c,h,f){let d=h.array,p=h._updateRange,x=h.updateRanges;if(n.bindBuffer(f,c),p.count===-1&&x.length===0&&n.bufferSubData(f,0,d),x.length!==0){for(let y=0,m=x.length;y<m;y++){let g=x[y];e?n.bufferSubData(f,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count):n.bufferSubData(f,g.start*d.BYTES_PER_ELEMENT,d.subarray(g.start,g.start+g.count))}h.clearUpdateRanges()}p.count!==-1&&(e?n.bufferSubData(f,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):n.bufferSubData(f,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let f=i.get(c);if(f===void 0)i.set(c,r(c,h));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(f.buffer,c,h),f.version=c.version}}return{get:o,remove:a,update:l}}var xn=class n extends Ke{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,f=t/a,d=e/l,p=[],x=[],y=[],m=[];for(let g=0;g<h;g++){let M=g*d-o;for(let S=0;S<c;S++){let E=S*f-s;x.push(E,-M,0),y.push(0,0,1),m.push(S/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let S=M+c*g,E=M+c*(g+1),P=M+1+c*(g+1),L=M+1+c*g;p.push(S,E,L),p.push(E,P,L)}this.setIndex(p),this.setAttribute("position",new ve(x,3)),this.setAttribute("normal",new ve(y,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},o0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,a0=`#ifdef USE_ALPHAHASH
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
#endif`,l0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f0=`#ifdef USE_AOMAP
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
#endif`,d0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p0=`#ifdef USE_BATCHING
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
#endif`,m0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,g0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y0=`#ifdef USE_IRIDESCENCE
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
#endif`,v0=`#ifdef USE_BUMPMAP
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,C0=`#define PI 3.141592653589793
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
} // validated`,P0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,I0=`vec3 transformedNormal = objectNormal;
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
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,N0="gl_FragColor = linearToOutputTexel( gl_FragColor );",O0=`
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
}`,F0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q0=`#ifdef USE_GRADIENTMAP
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
}`,Z0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,J0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j0=`uniform bool receiveShadow;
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
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sg=`PhysicalMaterial material;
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
#endif`,rg=`struct PhysicalMaterial {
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
}`,og=`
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
#endif`,ag=`#if defined( RE_IndirectDiffuse )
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
#endif`,lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,fg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,dg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gg=`#if defined( USE_POINTS_UV )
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
#endif`,xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vg=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bg=`#ifdef USE_MORPHNORMALS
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
#endif`,Sg=`#ifdef USE_MORPHTARGETS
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
#endif`,wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Mg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cg=`#ifdef USE_NORMALMAP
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
#endif`,Pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ng=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Og=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xg=`float getShadowMask() {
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
}`,Yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qg=`#ifdef USE_SKINNING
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
#endif`,Zg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,$g=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t1=`#ifdef USE_TRANSMISSION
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
#endif`,e1=`#ifdef USE_TRANSMISSION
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a1=`uniform sampler2D t2D;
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`#include <common>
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
}`,d1=`#if DEPTH_PACKING == 3200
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
}`,p1=`#define DISTANCE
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
}`,m1=`#define DISTANCE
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
}`,g1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_1=`uniform float scale;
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
}`,y1=`uniform vec3 diffuse;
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
}`,v1=`#include <common>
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
}`,b1=`uniform vec3 diffuse;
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
}`,S1=`#define LAMBERT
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
}`,w1=`#define LAMBERT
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
}`,M1=`#define MATCAP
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
}`,T1=`#define MATCAP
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
}`,A1=`#define NORMAL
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
}`,E1=`#define NORMAL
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
}`,R1=`#define PHONG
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
}`,C1=`#define PHONG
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
}`,P1=`#define STANDARD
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
}`,I1=`#define STANDARD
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
}`,L1=`#define TOON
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
}`,D1=`#define TOON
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
}`,U1=`uniform float size;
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
}`,z1=`uniform vec3 diffuse;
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
}`,N1=`#include <common>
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
}`,O1=`uniform vec3 color;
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
}`,F1=`uniform float rotation;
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
}`,B1=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:o0,alphahash_pars_fragment:a0,alphamap_fragment:l0,alphamap_pars_fragment:c0,alphatest_fragment:h0,alphatest_pars_fragment:u0,aomap_fragment:f0,aomap_pars_fragment:d0,batching_pars_vertex:p0,batching_vertex:m0,begin_vertex:g0,beginnormal_vertex:x0,bsdfs:_0,iridescence_fragment:y0,bumpmap_pars_fragment:v0,clipping_planes_fragment:b0,clipping_planes_pars_fragment:S0,clipping_planes_pars_vertex:w0,clipping_planes_vertex:M0,color_fragment:T0,color_pars_fragment:A0,color_pars_vertex:E0,color_vertex:R0,common:C0,cube_uv_reflection_fragment:P0,defaultnormal_vertex:I0,displacementmap_pars_vertex:L0,displacementmap_vertex:D0,emissivemap_fragment:U0,emissivemap_pars_fragment:z0,colorspace_fragment:N0,colorspace_pars_fragment:O0,envmap_fragment:F0,envmap_common_pars_fragment:B0,envmap_pars_fragment:k0,envmap_pars_vertex:G0,envmap_physical_pars_fragment:Q0,envmap_vertex:V0,fog_vertex:H0,fog_pars_vertex:W0,fog_fragment:X0,fog_pars_fragment:Y0,gradientmap_pars_fragment:q0,lightmap_fragment:Z0,lightmap_pars_fragment:J0,lights_lambert_fragment:$0,lights_lambert_pars_fragment:K0,lights_pars_begin:j0,lights_toon_fragment:tg,lights_toon_pars_fragment:eg,lights_phong_fragment:ng,lights_phong_pars_fragment:ig,lights_physical_fragment:sg,lights_physical_pars_fragment:rg,lights_fragment_begin:og,lights_fragment_maps:ag,lights_fragment_end:lg,logdepthbuf_fragment:cg,logdepthbuf_pars_fragment:hg,logdepthbuf_pars_vertex:ug,logdepthbuf_vertex:fg,map_fragment:dg,map_pars_fragment:pg,map_particle_fragment:mg,map_particle_pars_fragment:gg,metalnessmap_fragment:xg,metalnessmap_pars_fragment:_g,morphinstance_vertex:yg,morphcolor_vertex:vg,morphnormal_vertex:bg,morphtarget_pars_vertex:Sg,morphtarget_vertex:wg,normal_fragment_begin:Mg,normal_fragment_maps:Tg,normal_pars_fragment:Ag,normal_pars_vertex:Eg,normal_vertex:Rg,normalmap_pars_fragment:Cg,clearcoat_normal_fragment_begin:Pg,clearcoat_normal_fragment_maps:Ig,clearcoat_pars_fragment:Lg,iridescence_pars_fragment:Dg,opaque_fragment:Ug,packing:zg,premultiplied_alpha_fragment:Ng,project_vertex:Og,dithering_fragment:Fg,dithering_pars_fragment:Bg,roughnessmap_fragment:kg,roughnessmap_pars_fragment:Gg,shadowmap_pars_fragment:Vg,shadowmap_pars_vertex:Hg,shadowmap_vertex:Wg,shadowmask_pars_fragment:Xg,skinbase_vertex:Yg,skinning_pars_vertex:qg,skinning_vertex:Zg,skinnormal_vertex:Jg,specularmap_fragment:$g,specularmap_pars_fragment:Kg,tonemapping_fragment:jg,tonemapping_pars_fragment:Qg,transmission_fragment:t1,transmission_pars_fragment:e1,uv_pars_fragment:n1,uv_pars_vertex:i1,uv_vertex:s1,worldpos_vertex:r1,background_vert:o1,background_frag:a1,backgroundCube_vert:l1,backgroundCube_frag:c1,cube_vert:h1,cube_frag:u1,depth_vert:f1,depth_frag:d1,distanceRGBA_vert:p1,distanceRGBA_frag:m1,equirect_vert:g1,equirect_frag:x1,linedashed_vert:_1,linedashed_frag:y1,meshbasic_vert:v1,meshbasic_frag:b1,meshlambert_vert:S1,meshlambert_frag:w1,meshmatcap_vert:M1,meshmatcap_frag:T1,meshnormal_vert:A1,meshnormal_frag:E1,meshphong_vert:R1,meshphong_frag:C1,meshphysical_vert:P1,meshphysical_frag:I1,meshtoon_vert:L1,meshtoon_frag:D1,points_vert:U1,points_frag:z1,shadow_vert:N1,shadow_frag:O1,sprite_vert:F1,sprite_frag:B1},Dt={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},Li={basic:{uniforms:Vn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:Vn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Te(0)}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:Vn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:Vn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:Vn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Te(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:Vn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:Vn([Dt.points,Dt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:Vn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:Vn([Dt.common,Dt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:Vn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:Vn([Dt.sprite,Dt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distanceRGBA:{uniforms:Vn([Dt.common,Dt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distanceRGBA_vert,fragmentShader:be.distanceRGBA_frag},shadow:{uniforms:Vn([Dt.lights,Dt.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};Li.physical={uniforms:Vn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var Ea={r:0,b:0,g:0},Os=new Jn,k1=new Ie;function G1(n,t,e,i,r,s,o){let a=new Te(0),l=s===!0?0:1,c,h,f=null,d=0,p=null;function x(m,g){let M=!1,S=g.isScene===!0?g.background:null;S&&S.isTexture&&(S=(g.backgroundBlurriness>0?e:t).get(S)),S===null?y(a,l):S&&S.isColor&&(y(S,1),M=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),S&&(S.isCubeTexture||S.mapping===xl)?(h===void 0&&(h=new Ge(new sn(1,1,1),new Ni({name:"BackgroundCubeMaterial",uniforms:Br(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,L,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Os.copy(g.backgroundRotation),Os.x*=-1,Os.y*=-1,Os.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(k1.makeRotationFromEuler(Os)),h.material.toneMapped=Oe.getTransfer(S.colorSpace)!==qe,(f!==S||d!==S.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,f=S,d=S.version,p=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Ge(new xn(2,2),new Ni({name:"BackgroundMaterial",uniforms:Br(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=Oe.getTransfer(S.colorSpace)!==qe,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||d!==S.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=S,d=S.version,p=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function y(m,g){m.getRGB(Ea,wd(n)),i.buffers.color.setClear(Ea.r,Ea.g,Ea.b,g,o)}return{getClearColor:function(){return a},setClearColor:function(m,g=1){a.set(m),l=g,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,y(a,l)},render:x}}function V1(n,t,e,i){let r=n.getParameter(n.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||s!==null,a={},l=m(null),c=l,h=!1;function f(W,ct,it,pt,mt){let ut=!1;if(o){let vt=y(pt,it,ct);c!==vt&&(c=vt,p(c.object)),ut=g(W,pt,it,mt),ut&&M(W,pt,it,mt)}else{let vt=ct.wireframe===!0;(c.geometry!==pt.id||c.program!==it.id||c.wireframe!==vt)&&(c.geometry=pt.id,c.program=it.id,c.wireframe=vt,ut=!0)}mt!==null&&e.update(mt,n.ELEMENT_ARRAY_BUFFER),(ut||h)&&(h=!1,Z(W,ct,it,pt),mt!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(mt).buffer))}function d(){return i.isWebGL2?n.createVertexArray():s.createVertexArrayOES()}function p(W){return i.isWebGL2?n.bindVertexArray(W):s.bindVertexArrayOES(W)}function x(W){return i.isWebGL2?n.deleteVertexArray(W):s.deleteVertexArrayOES(W)}function y(W,ct,it){let pt=it.wireframe===!0,mt=a[W.id];mt===void 0&&(mt={},a[W.id]=mt);let ut=mt[ct.id];ut===void 0&&(ut={},mt[ct.id]=ut);let vt=ut[pt];return vt===void 0&&(vt=m(d()),ut[pt]=vt),vt}function m(W){let ct=[],it=[],pt=[];for(let mt=0;mt<r;mt++)ct[mt]=0,it[mt]=0,pt[mt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ct,enabledAttributes:it,attributeDivisors:pt,object:W,attributes:{},index:null}}function g(W,ct,it,pt){let mt=c.attributes,ut=ct.attributes,vt=0,Et=it.getAttributes();for(let Vt in Et)if(Et[Vt].location>=0){let lt=mt[Vt],wt=ut[Vt];if(wt===void 0&&(Vt==="instanceMatrix"&&W.instanceMatrix&&(wt=W.instanceMatrix),Vt==="instanceColor"&&W.instanceColor&&(wt=W.instanceColor)),lt===void 0||lt.attribute!==wt||wt&&lt.data!==wt.data)return!0;vt++}return c.attributesNum!==vt||c.index!==pt}function M(W,ct,it,pt){let mt={},ut=ct.attributes,vt=0,Et=it.getAttributes();for(let Vt in Et)if(Et[Vt].location>=0){let lt=ut[Vt];lt===void 0&&(Vt==="instanceMatrix"&&W.instanceMatrix&&(lt=W.instanceMatrix),Vt==="instanceColor"&&W.instanceColor&&(lt=W.instanceColor));let wt={};wt.attribute=lt,lt&&lt.data&&(wt.data=lt.data),mt[Vt]=wt,vt++}c.attributes=mt,c.attributesNum=vt,c.index=pt}function S(){let W=c.newAttributes;for(let ct=0,it=W.length;ct<it;ct++)W[ct]=0}function E(W){P(W,0)}function P(W,ct){let it=c.newAttributes,pt=c.enabledAttributes,mt=c.attributeDivisors;it[W]=1,pt[W]===0&&(n.enableVertexAttribArray(W),pt[W]=1),mt[W]!==ct&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](W,ct),mt[W]=ct)}function L(){let W=c.newAttributes,ct=c.enabledAttributes;for(let it=0,pt=ct.length;it<pt;it++)ct[it]!==W[it]&&(n.disableVertexAttribArray(it),ct[it]=0)}function U(W,ct,it,pt,mt,ut,vt){vt===!0?n.vertexAttribIPointer(W,ct,it,mt,ut):n.vertexAttribPointer(W,ct,it,pt,mt,ut)}function Z(W,ct,it,pt){if(i.isWebGL2===!1&&(W.isInstancedMesh||pt.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;S();let mt=pt.attributes,ut=it.getAttributes(),vt=ct.defaultAttributeValues;for(let Et in ut){let Vt=ut[Et];if(Vt.location>=0){let te=mt[Et];if(te===void 0&&(Et==="instanceMatrix"&&W.instanceMatrix&&(te=W.instanceMatrix),Et==="instanceColor"&&W.instanceColor&&(te=W.instanceColor)),te!==void 0){let lt=te.normalized,wt=te.itemSize,Ot=e.get(te);if(Ot===void 0)continue;let Jt=Ot.buffer,qt=Ot.type,Ht=Ot.bytesPerElement,he=i.isWebGL2===!0&&(qt===n.INT||qt===n.UNSIGNED_INT||te.gpuType===ud);if(te.isInterleavedBufferAttribute){let Kt=te.data,G=Kt.stride,Ct=te.offset;if(Kt.isInstancedInterleavedBuffer){for(let dt=0;dt<Vt.locationSize;dt++)P(Vt.location+dt,Kt.meshPerAttribute);W.isInstancedMesh!==!0&&pt._maxInstanceCount===void 0&&(pt._maxInstanceCount=Kt.meshPerAttribute*Kt.count)}else for(let dt=0;dt<Vt.locationSize;dt++)E(Vt.location+dt);n.bindBuffer(n.ARRAY_BUFFER,Jt);for(let dt=0;dt<Vt.locationSize;dt++)U(Vt.location+dt,wt/Vt.locationSize,qt,lt,G*Ht,(Ct+wt/Vt.locationSize*dt)*Ht,he)}else{if(te.isInstancedBufferAttribute){for(let Kt=0;Kt<Vt.locationSize;Kt++)P(Vt.location+Kt,te.meshPerAttribute);W.isInstancedMesh!==!0&&pt._maxInstanceCount===void 0&&(pt._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Kt=0;Kt<Vt.locationSize;Kt++)E(Vt.location+Kt);n.bindBuffer(n.ARRAY_BUFFER,Jt);for(let Kt=0;Kt<Vt.locationSize;Kt++)U(Vt.location+Kt,wt/Vt.locationSize,qt,lt,wt*Ht,wt/Vt.locationSize*Kt*Ht,he)}}else if(vt!==void 0){let lt=vt[Et];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(Vt.location,lt);break;case 3:n.vertexAttrib3fv(Vt.location,lt);break;case 4:n.vertexAttrib4fv(Vt.location,lt);break;default:n.vertexAttrib1fv(Vt.location,lt)}}}}L()}function J(){et();for(let W in a){let ct=a[W];for(let it in ct){let pt=ct[it];for(let mt in pt)x(pt[mt].object),delete pt[mt];delete ct[it]}delete a[W]}}function w(W){if(a[W.id]===void 0)return;let ct=a[W.id];for(let it in ct){let pt=ct[it];for(let mt in pt)x(pt[mt].object),delete pt[mt];delete ct[it]}delete a[W.id]}function R(W){for(let ct in a){let it=a[ct];if(it[W.id]===void 0)continue;let pt=it[W.id];for(let mt in pt)x(pt[mt].object),delete pt[mt];delete it[W.id]}}function et(){ft(),h=!0,c!==l&&(c=l,p(c.object))}function ft(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:et,resetDefaultState:ft,dispose:J,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:S,enableAttribute:E,disableUnusedAttributes:L}}function H1(n,t,e,i){let r=i.isWebGL2,s;function o(h){s=h}function a(h,f){n.drawArrays(s,h,f),e.update(f,s,1)}function l(h,f,d){if(d===0)return;let p,x;if(r)p=n,x="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[x](s,h,f,d),e.update(f,s,d)}function c(h,f,d){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<d;x++)this.render(h[x],f[x]);else{p.multiDrawArraysWEBGL(s,h,0,f,0,d);let x=0;for(let y=0;y<d;y++)x+=f[y];e.update(x,s,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function W1(n,t,e){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let U=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(U){if(U==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),g=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=d>0,E=o||t.has("OES_texture_float"),P=S&&E,L=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:h,maxTextures:f,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:m,maxVaryings:g,maxFragmentUniforms:M,vertexTextures:S,floatFragmentTextures:E,floatVertexTextures:P,maxSamples:L}}function X1(n){let t=this,e=null,i=0,r=!1,s=!1,o=new Wi,a=new Se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,p){let x=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!r||x===null||x.length===0||s&&!m)s?h(null):c();else{let M=s?0:i,S=M*4,E=g.clippingState||null;l.value=E,E=h(x,d,S,p);for(let P=0;P!==S;++P)E[P]=e[P];g.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,p,x){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,x!==!0||m===null){let g=p+y*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,E=p;S!==y;++S,E+=4)o.copy(f[S]).applyMatrix4(M,a),o.normal.toArray(m,E),m[E+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function Y1(n){let t=new WeakMap;function e(o,a){return a===Fc?o.mapping=Nr:a===Bc&&(o.mapping=Or),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Fc||a===Bc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Zc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var Qa=class extends Ka{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Pr=4,Pf=[.125,.215,.35,.446,.526,.582],Gs=20,Tc=new Qa,If=new Te,Ac=null,Ec=0,Rc=0,Bs=(1+Math.sqrt(5))/2,Mr=1/Bs,Lf=[new V(1,1,1),new V(-1,1,1),new V(1,1,-1),new V(-1,1,-1),new V(0,Bs,Mr),new V(0,Bs,-Mr),new V(Mr,0,Bs),new V(-Mr,0,Bs),new V(Bs,Mr,0),new V(-Bs,Mr,0)],tl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100){Ac=this._renderer.getRenderTarget(),Ec=this._renderer.getActiveCubeFace(),Rc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ac,Ec,Rc),t.scissorTest=!1,Ra(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Nr||t.mapping===Or?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ac=this._renderer.getRenderTarget(),Ec=this._renderer.getActiveCubeFace(),Rc=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:bo,format:Ti,colorSpace:Ms,depthBuffer:!1},r=Df(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Df(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=q1(s)),this._blurMaterial=Z1(s,t,e)}return r}_compileMaterial(t){let e=new Ge(this._lodPlanes[0],t);this._renderer.compile(e,Tc)}_sceneToCubeUV(t,e,i,r){let a=new Un(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(If),h.toneMapping=zi,h.autoClear=!1;let p=new un({name:"PMREM.Background",side:Nn,depthWrite:!1,depthTest:!1}),x=new Ge(new sn,p),y=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,y=!0):(p.color.copy(If),y=!0);for(let g=0;g<6;g++){let M=g%3;M===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):M===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));let S=this._cubeSize;Ra(r,M*S,g>2?S:0,S,S),h.setRenderTarget(r),y&&h.render(x,a),h.render(t,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===Nr||t.mapping===Or;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=zf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ge(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;Ra(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Tc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Lf[(r-1)%Lf.length];this._blur(t,r-1,r,s,o)}e.autoClear=i}_blur(t,e,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Ge(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Gs-1),y=s/x,m=isFinite(s)?1+Math.floor(h*y):Gs;m>Gs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gs}`);let g=[],M=0;for(let U=0;U<Gs;++U){let Z=U/y,J=Math.exp(-Z*Z/2);g.push(J),U===0?M+=J:U<m&&(M+=2*J)}for(let U=0;U<g.length;U++)g[U]=g[U]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=x,d.mipInt.value=S-i;let E=this._sizeLods[r],P=3*E*(r>S-Pr?r-S+Pr:0),L=4*(this._cubeSize-E);Ra(e,P,L,3*E,2*E),l.setRenderTarget(e),l.render(f,Tc)}};function q1(n){let t=[],e=[],i=[],r=n,s=n-Pr+1+Pf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let l=1/a;o>n-Pr?l=Pf[o-n+Pr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,x=6,y=3,m=2,g=1,M=new Float32Array(y*x*p),S=new Float32Array(m*x*p),E=new Float32Array(g*x*p);for(let L=0;L<p;L++){let U=L%3*2/3-1,Z=L>2?0:-1,J=[U,Z,0,U+2/3,Z,0,U+2/3,Z+1,0,U,Z,0,U+2/3,Z+1,0,U,Z+1,0];M.set(J,y*x*L),S.set(d,m*x*L);let w=[L,L,L,L,L,L];E.set(w,g*x*L)}let P=new Ke;P.setAttribute("position",new On(M,y)),P.setAttribute("uv",new On(S,m)),P.setAttribute("faceIndex",new On(E,g)),t.push(P),r>Pr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Df(n,t,e){let i=new qi(n,t,e);return i.texture.mapping=xl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ra(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function Z1(n,t,e){let i=new Float32Array(Gs),r=new V(0,1,0);return new Ni({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:zh(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function Uf(){return new Ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zh(),fragmentShader:`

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
		`,blending:_s,depthTest:!1,depthWrite:!1})}function zf(){return new Ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_s,depthTest:!1,depthWrite:!1})}function zh(){return`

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
	`}function J1(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Fc||l===Bc,h=l===Nr||l===Or;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=t.get(a);return e===null&&(e=new tl(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),t.set(a,f),f.texture}else{if(t.has(a))return t.get(a).texture;{let f=a.image;if(c&&f&&f.height>0||h&&f&&r(f)){e===null&&(e=new tl(n));let d=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",s),d.texture}else return null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function $1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let r=e(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function K1(n,t,e,i){let r={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);for(let x in d.morphAttributes){let y=d.morphAttributes[x];for(let m=0,g=y.length;m<g;m++)t.remove(y[m])}d.removeEventListener("dispose",o),delete r[d.id];let p=s.get(d);p&&(t.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let x in d)t.update(d[x],n.ARRAY_BUFFER);let p=f.morphAttributes;for(let x in p){let y=p[x];for(let m=0,g=y.length;m<g;m++)t.update(y[m],n.ARRAY_BUFFER)}}function c(f){let d=[],p=f.index,x=f.attributes.position,y=0;if(p!==null){let M=p.array;y=p.version;for(let S=0,E=M.length;S<E;S+=3){let P=M[S+0],L=M[S+1],U=M[S+2];d.push(P,L,L,U,U,P)}}else if(x!==void 0){let M=x.array;y=x.version;for(let S=0,E=M.length/3-1;S<E;S+=3){let P=S+0,L=S+1,U=S+2;d.push(P,L,L,U,U,P)}}else return;let m=new(vd(d)?$a:Ja)(d,1);m.version=y;let g=s.get(f);g&&t.remove(g),s.set(f,m)}function h(f){let d=s.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function j1(n,t,e,i){let r=i.isWebGL2,s;function o(p){s=p}let a,l;function c(p){a=p.type,l=p.bytesPerElement}function h(p,x){n.drawElements(s,x,a,p*l),e.update(x,s,1)}function f(p,x,y){if(y===0)return;let m,g;if(r)m=n,g="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),g="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](s,x,a,p*l,y),e.update(x,s,y)}function d(p,x,y){if(y===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<y;g++)this.render(p[g]/l,x[g]);else{m.multiDrawElementsWEBGL(s,x,0,a,p,0,y);let g=0;for(let M=0;M<y;M++)g+=x[M];e.update(g,s,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=f,this.renderMultiDraw=d}function Q1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function tx(n,t){return n[0]-t[0]}function ex(n,t){return Math.abs(t[1])-Math.abs(n[1])}function nx(n,t,e){let i={},r=new Float32Array(8),s=new WeakMap,o=new $e,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,f){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=p!==void 0?p.length:0,y=s.get(h);if(y===void 0||y.count!==x){let et=function(){w.dispose(),s.delete(h),h.removeEventListener("dispose",et)};y!==void 0&&y.texture.dispose();let m=h.morphAttributes.position!==void 0,g=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],E=h.morphAttributes.normal||[],P=h.morphAttributes.color||[],L=0;m===!0&&(L=1),g===!0&&(L=2),M===!0&&(L=3);let U=h.attributes.position.count*L,Z=1;U>t.maxTextureSize&&(Z=Math.ceil(U/t.maxTextureSize),U=t.maxTextureSize);let J=new Float32Array(U*Z*4*x),w=new qa(J,U,Z,x);w.type=Di,w.needsUpdate=!0;let R=L*4;for(let ft=0;ft<x;ft++){let W=S[ft],ct=E[ft],it=P[ft],pt=U*Z*4*ft;for(let mt=0;mt<W.count;mt++){let ut=mt*R;m===!0&&(o.fromBufferAttribute(W,mt),J[pt+ut+0]=o.x,J[pt+ut+1]=o.y,J[pt+ut+2]=o.z,J[pt+ut+3]=0),g===!0&&(o.fromBufferAttribute(ct,mt),J[pt+ut+4]=o.x,J[pt+ut+5]=o.y,J[pt+ut+6]=o.z,J[pt+ut+7]=0),M===!0&&(o.fromBufferAttribute(it,mt),J[pt+ut+8]=o.x,J[pt+ut+9]=o.y,J[pt+ut+10]=o.z,J[pt+ut+11]=it.itemSize===4?o.w:1)}}y={count:x,texture:w,size:new _t(U,Z)},s.set(h,y),h.addEventListener("dispose",et)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)f.getUniforms().setValue(n,"morphTexture",c.morphTexture,e);else{let m=0;for(let M=0;M<d.length;M++)m+=d[M];let g=h.morphTargetsRelative?1:1-m;f.getUniforms().setValue(n,"morphTargetBaseInfluence",g),f.getUniforms().setValue(n,"morphTargetInfluences",d)}f.getUniforms().setValue(n,"morphTargetsTexture",y.texture,e),f.getUniforms().setValue(n,"morphTargetsTextureSize",y.size)}else{let p=d===void 0?0:d.length,x=i[h.id];if(x===void 0||x.length!==p){x=[];for(let S=0;S<p;S++)x[S]=[S,0];i[h.id]=x}for(let S=0;S<p;S++){let E=x[S];E[0]=S,E[1]=d[S]}x.sort(ex);for(let S=0;S<8;S++)S<p&&x[S][1]?(a[S][0]=x[S][0],a[S][1]=x[S][1]):(a[S][0]=Number.MAX_SAFE_INTEGER,a[S][1]=0);a.sort(tx);let y=h.morphAttributes.position,m=h.morphAttributes.normal,g=0;for(let S=0;S<8;S++){let E=a[S],P=E[0],L=E[1];P!==Number.MAX_SAFE_INTEGER&&L?(y&&h.getAttribute("morphTarget"+S)!==y[P]&&h.setAttribute("morphTarget"+S,y[P]),m&&h.getAttribute("morphNormal"+S)!==m[P]&&h.setAttribute("morphNormal"+S,m[P]),r[S]=L,g+=L):(y&&h.hasAttribute("morphTarget"+S)===!0&&h.deleteAttribute("morphTarget"+S),m&&h.hasAttribute("morphNormal"+S)===!0&&h.deleteAttribute("morphNormal"+S),r[S]=0)}let M=h.morphTargetsRelative?1:1-g;f.getUniforms().setValue(n,"morphTargetBaseInfluence",M),f.getUniforms().setValue(n,"morphTargetInfluences",r)}}return{update:l}}function ix(n,t,e,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var el=class extends Zn{constructor(t,e,i,r,s,o,a,l,c,h){if(h=h!==void 0?h:Xs,h!==Xs&&h!==Fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Xs&&(i=xs),i===void 0&&h===Fr&&(i=Ws),super(null,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:En,this.minFilter=l!==void 0?l:En,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Td=new Zn,Ad=new el(1,1);Ad.compareFunction=yd;var Ed=new qa,Rd=new Yc,Cd=new ja,Nf=[],Of=[],Ff=new Float32Array(16),Bf=new Float32Array(9),kf=new Float32Array(4);function Xr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=Nf[r];if(s===void 0&&(s=new Float32Array(r),Nf[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function _n(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function yn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function yl(n,t){let e=Of[t];e===void 0&&(e=new Int32Array(t),Of[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function sx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;n.uniform2fv(this.addr,t),yn(e,t)}}function ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_n(e,t))return;n.uniform3fv(this.addr,t),yn(e,t)}}function ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;n.uniform4fv(this.addr,t),yn(e,t)}}function lx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(_n(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),yn(e,t)}else{if(_n(e,i))return;kf.set(i),n.uniformMatrix2fv(this.addr,!1,kf),yn(e,i)}}function cx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(_n(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),yn(e,t)}else{if(_n(e,i))return;Bf.set(i),n.uniformMatrix3fv(this.addr,!1,Bf),yn(e,i)}}function hx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(_n(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),yn(e,t)}else{if(_n(e,i))return;Ff.set(i),n.uniformMatrix4fv(this.addr,!1,Ff),yn(e,i)}}function ux(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;n.uniform2iv(this.addr,t),yn(e,t)}}function dx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;n.uniform3iv(this.addr,t),yn(e,t)}}function px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;n.uniform4iv(this.addr,t),yn(e,t)}}function mx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function gx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;n.uniform2uiv(this.addr,t),yn(e,t)}}function xx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;n.uniform3uiv(this.addr,t),yn(e,t)}}function _x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;n.uniform4uiv(this.addr,t),yn(e,t)}}function yx(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s=this.type===n.SAMPLER_2D_SHADOW?Ad:Td;e.setTexture2D(t||s,r)}function vx(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Rd,r)}function bx(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||Cd,r)}function Sx(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Ed,r)}function wx(n){switch(n){case 5126:return sx;case 35664:return rx;case 35665:return ox;case 35666:return ax;case 35674:return lx;case 35675:return cx;case 35676:return hx;case 5124:case 35670:return ux;case 35667:case 35671:return fx;case 35668:case 35672:return dx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return xx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return Sx}}function Mx(n,t){n.uniform1fv(this.addr,t)}function Tx(n,t){let e=Xr(t,this.size,2);n.uniform2fv(this.addr,e)}function Ax(n,t){let e=Xr(t,this.size,3);n.uniform3fv(this.addr,e)}function Ex(n,t){let e=Xr(t,this.size,4);n.uniform4fv(this.addr,e)}function Rx(n,t){let e=Xr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Cx(n,t){let e=Xr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Px(n,t){let e=Xr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ix(n,t){n.uniform1iv(this.addr,t)}function Lx(n,t){n.uniform2iv(this.addr,t)}function Dx(n,t){n.uniform3iv(this.addr,t)}function Ux(n,t){n.uniform4iv(this.addr,t)}function zx(n,t){n.uniform1uiv(this.addr,t)}function Nx(n,t){n.uniform2uiv(this.addr,t)}function Ox(n,t){n.uniform3uiv(this.addr,t)}function Fx(n,t){n.uniform4uiv(this.addr,t)}function Bx(n,t,e){let i=this.cache,r=t.length,s=yl(e,r);_n(i,s)||(n.uniform1iv(this.addr,s),yn(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Td,s[o])}function kx(n,t,e){let i=this.cache,r=t.length,s=yl(e,r);_n(i,s)||(n.uniform1iv(this.addr,s),yn(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Rd,s[o])}function Gx(n,t,e){let i=this.cache,r=t.length,s=yl(e,r);_n(i,s)||(n.uniform1iv(this.addr,s),yn(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Cd,s[o])}function Vx(n,t,e){let i=this.cache,r=t.length,s=yl(e,r);_n(i,s)||(n.uniform1iv(this.addr,s),yn(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Ed,s[o])}function Hx(n){switch(n){case 5126:return Mx;case 35664:return Tx;case 35665:return Ax;case 35666:return Ex;case 35674:return Rx;case 35675:return Cx;case 35676:return Px;case 5124:case 35670:return Ix;case 35667:case 35671:return Lx;case 35668:case 35672:return Dx;case 35669:case 35673:return Ux;case 5125:return zx;case 36294:return Nx;case 36295:return Ox;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Bx;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Vx}}var Jc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=wx(e.type)}},$c=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hx(e.type)}},Kc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},Cc=/(\w+)(\])?(\[|\.)?/g;function Gf(n,t){n.seq.push(t),n.map[t.id]=t}function Wx(n,t,e){let i=n.name,r=i.length;for(Cc.lastIndex=0;;){let s=Cc.exec(i),o=Cc.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Gf(e,c===void 0?new Jc(a,n,t):new $c(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Kc(a),Gf(e,f)),e=f}}}var zr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);Wx(s,o,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function Vf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Xx=37297,Yx=0;function qx(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function Zx(n){let t=Oe.getPrimaries(Oe.workingColorSpace),e=Oe.getPrimaries(n),i;switch(t===e?i="":t===Va&&e===Ga?i="LinearDisplayP3ToLinearSRGB":t===Ga&&e===Va&&(i="LinearSRGBToLinearDisplayP3"),n){case Ms:case _l:return[i,"LinearTransferOETF"];case hn:case Uh:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Hf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=n.getShaderInfoLog(t).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+qx(n.getShaderSource(t),o)}else return r}function Jx(n,t){let e=Zx(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function $x(n,t){let e;switch(t){case dm:e="Linear";break;case pm:e="Reinhard";break;case mm:e="OptimizedCineon";break;case gm:e="ACESFilmic";break;case _m:e="AgX";break;case ym:e="Neutral";break;case xm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Kx(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.alphaToCoverage||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ir).join(`
`)}function jx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ir).join(`
`)}function Qx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function t_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ir(n){return n!==""}function Wf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e_=/^[ \t]*#include +<([\w\d./]+)>/gm;function jc(n){return n.replace(e_,i_)}var n_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function i_(n,t){let e=be[t];if(e===void 0){let i=n_.get(t);if(i!==void 0)e=be[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return jc(e)}var s_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(n){return n.replace(s_,r_)}function r_(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function qf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function o_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===gl?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Gp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Hi&&(t="SHADOWMAP_TYPE_VSM"),t}function a_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Nr:case Or:t="ENVMAP_TYPE_CUBE";break;case xl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function l_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Or&&(t="ENVMAP_MODE_REFRACTION"),t}function c_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ih:t="ENVMAP_BLENDING_MULTIPLY";break;case um:t="ENVMAP_BLENDING_MIX";break;case fm:t="ENVMAP_BLENDING_ADD";break}return t}function h_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function u_(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=o_(e),c=a_(e),h=l_(e),f=c_(e),d=h_(e),p=e.isWebGL2?"":Kx(e),x=jx(e),y=Qx(s),m=r.createProgram(),g,M,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Ir).join(`
`),g.length>0&&(g+=`
`),M=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(Ir).join(`
`),M.length>0&&(M+=`
`)):(g=[qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ir).join(`
`),M=[p,qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?be.tonemapping_pars_fragment:"",e.toneMapping!==zi?$x("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,Jx("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ir).join(`
`)),o=jc(o),o=Wf(o,e),o=Xf(o,e),a=jc(a),a=Wf(a,e),a=Xf(a,e),o=Yf(o),a=Yf(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,M=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===hf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let E=S+g+o,P=S+M+a,L=Vf(r,r.VERTEX_SHADER,E),U=Vf(r,r.FRAGMENT_SHADER,P);r.attachShader(m,L),r.attachShader(m,U),e.index0AttributeName!==void 0?r.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function Z(et){if(n.debug.checkShaderErrors){let ft=r.getProgramInfoLog(m).trim(),W=r.getShaderInfoLog(L).trim(),ct=r.getShaderInfoLog(U).trim(),it=!0,pt=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(it=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,L,U);else{let mt=Hf(r,L,"vertex"),ut=Hf(r,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+et.name+`
Material Type: `+et.type+`

Program Info Log: `+ft+`
`+mt+`
`+ut)}else ft!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ft):(W===""||ct==="")&&(pt=!1);pt&&(et.diagnostics={runnable:it,programLog:ft,vertexShader:{log:W,prefix:g},fragmentShader:{log:ct,prefix:M}})}r.deleteShader(L),r.deleteShader(U),J=new zr(r,m),w=t_(r,m)}let J;this.getUniforms=function(){return J===void 0&&Z(this),J};let w;this.getAttributes=function(){return w===void 0&&Z(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(m,Xx)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=L,this.fragmentShader=U,this}var f_=0,Qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new th(t),e.set(t,i)),i}},th=class{constructor(t){this.id=f_++,this.code=t,this.usedTimes=0}};function d_(n,t,e,i,r,s,o){let a=new So,l=new Qc,c=new Set,h=[],f=r.isWebGL2,d=r.logarithmicDepthBuffer,p=r.vertexTextures,x=r.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,R,et,ft,W){let ct=ft.fog,it=W.geometry,pt=w.isMeshStandardMaterial?ft.environment:null,mt=(w.isMeshStandardMaterial?e:t).get(w.envMap||pt),ut=mt&&mt.mapping===xl?mt.image.height:null,vt=y[w.type];w.precision!==null&&(x=r.getMaxPrecision(w.precision),x!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",x,"instead."));let Et=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Vt=Et!==void 0?Et.length:0,te=0;it.morphAttributes.position!==void 0&&(te=1),it.morphAttributes.normal!==void 0&&(te=2),it.morphAttributes.color!==void 0&&(te=3);let lt,wt,Ot,Jt;if(vt){let Le=Li[vt];lt=Le.vertexShader,wt=Le.fragmentShader}else lt=w.vertexShader,wt=w.fragmentShader,l.update(w),Ot=l.getVertexShaderID(w),Jt=l.getFragmentShaderID(w);let qt=n.getRenderTarget(),Ht=W.isInstancedMesh===!0,he=W.isBatchedMesh===!0,Kt=!!w.map,G=!!w.matcap,Ct=!!mt,dt=!!w.aoMap,Mt=!!w.lightMap,xt=!!w.bumpMap,Bt=!!w.normalMap,Ft=!!w.displacementMap,Xt=!!w.emissiveMap,me=!!w.metalnessMap,z=!!w.roughnessMap,T=w.anisotropy>0,at=w.clearcoat>0,ht=w.iridescence>0,bt=w.sheen>0,yt=w.transmission>0,le=T&&!!w.anisotropyMap,ie=at&&!!w.clearcoatMap,It=at&&!!w.clearcoatNormalMap,Rt=at&&!!w.clearcoatRoughnessMap,ce=ht&&!!w.iridescenceMap,gt=ht&&!!w.iridescenceThicknessMap,Be=bt&&!!w.sheenColorMap,Zt=bt&&!!w.sheenRoughnessMap,Lt=!!w.specularMap,St=!!w.specularColorMap,Tt=!!w.specularIntensityMap,oe=yt&&!!w.transmissionMap,ne=yt&&!!w.thicknessMap,jt=!!w.gradientMap,q=!!w.alphaMap,Ut=w.alphaTest>0,st=!!w.alphaHash,Pt=!!w.extensions,Nt=zi;w.toneMapped&&(qt===null||qt.isXRRenderTarget===!0)&&(Nt=n.toneMapping);let we={isWebGL2:f,shaderID:vt,shaderType:w.type,shaderName:w.name,vertexShader:lt,fragmentShader:wt,defines:w.defines,customVertexShaderID:Ot,customFragmentShaderID:Jt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:x,batching:he,instancing:Ht,instancingColor:Ht&&W.instanceColor!==null,instancingMorph:Ht&&W.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:qt===null?n.outputColorSpace:qt.isXRRenderTarget===!0?qt.texture.colorSpace:Ms,alphaToCoverage:!!w.alphaToCoverage,map:Kt,matcap:G,envMap:Ct,envMapMode:Ct&&mt.mapping,envMapCubeUVHeight:ut,aoMap:dt,lightMap:Mt,bumpMap:xt,normalMap:Bt,displacementMap:p&&Ft,emissiveMap:Xt,normalMapObjectSpace:Bt&&w.normalMapType===Cm,normalMapTangentSpace:Bt&&w.normalMapType===Dh,metalnessMap:me,roughnessMap:z,anisotropy:T,anisotropyMap:le,clearcoat:at,clearcoatMap:ie,clearcoatNormalMap:It,clearcoatRoughnessMap:Rt,iridescence:ht,iridescenceMap:ce,iridescenceThicknessMap:gt,sheen:bt,sheenColorMap:Be,sheenRoughnessMap:Zt,specularMap:Lt,specularColorMap:St,specularIntensityMap:Tt,transmission:yt,transmissionMap:oe,thicknessMap:ne,gradientMap:jt,opaque:w.transparent===!1&&w.blending===Dr&&w.alphaToCoverage===!1,alphaMap:q,alphaTest:Ut,alphaHash:st,combine:w.combine,mapUv:Kt&&m(w.map.channel),aoMapUv:dt&&m(w.aoMap.channel),lightMapUv:Mt&&m(w.lightMap.channel),bumpMapUv:xt&&m(w.bumpMap.channel),normalMapUv:Bt&&m(w.normalMap.channel),displacementMapUv:Ft&&m(w.displacementMap.channel),emissiveMapUv:Xt&&m(w.emissiveMap.channel),metalnessMapUv:me&&m(w.metalnessMap.channel),roughnessMapUv:z&&m(w.roughnessMap.channel),anisotropyMapUv:le&&m(w.anisotropyMap.channel),clearcoatMapUv:ie&&m(w.clearcoatMap.channel),clearcoatNormalMapUv:It&&m(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&m(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ce&&m(w.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&m(w.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&m(w.sheenColorMap.channel),sheenRoughnessMapUv:Zt&&m(w.sheenRoughnessMap.channel),specularMapUv:Lt&&m(w.specularMap.channel),specularColorMapUv:St&&m(w.specularColorMap.channel),specularIntensityMapUv:Tt&&m(w.specularIntensityMap.channel),transmissionMapUv:oe&&m(w.transmissionMap.channel),thicknessMapUv:ne&&m(w.thicknessMap.channel),alphaMapUv:q&&m(w.alphaMap.channel),vertexTangents:!!it.attributes.tangent&&(Bt||T),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!it.attributes.uv&&(Kt||q),fog:!!ct,useFog:w.fog===!0,fogExp2:!!ct&&ct.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:W.isSkinnedMesh===!0,morphTargets:it.morphAttributes.position!==void 0,morphNormals:it.morphAttributes.normal!==void 0,morphColors:it.morphAttributes.color!==void 0,morphTargetsCount:Vt,morphTextureStride:te,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&et.length>0,shadowMapType:n.shadowMap.type,toneMapping:Nt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Kt&&w.map.isVideoTexture===!0&&Oe.getTransfer(w.map.colorSpace)===qe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Cn,flipSided:w.side===Nn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionDerivatives:Pt&&w.extensions.derivatives===!0,extensionFragDepth:Pt&&w.extensions.fragDepth===!0,extensionDrawBuffers:Pt&&w.extensions.drawBuffers===!0,extensionShaderTextureLOD:Pt&&w.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Pt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:Pt&&w.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:f||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return we.vertexUv1s=c.has(1),we.vertexUv2s=c.has(2),we.vertexUv3s=c.has(3),c.clear(),we}function M(w){let R=[];if(w.shaderID?R.push(w.shaderID):(R.push(w.customVertexShaderID),R.push(w.customFragmentShaderID)),w.defines!==void 0)for(let et in w.defines)R.push(et),R.push(w.defines[et]);return w.isRawShaderMaterial===!1&&(S(R,w),E(R,w),R.push(n.outputColorSpace)),R.push(w.customProgramCacheKey),R.join()}function S(w,R){w.push(R.precision),w.push(R.outputColorSpace),w.push(R.envMapMode),w.push(R.envMapCubeUVHeight),w.push(R.mapUv),w.push(R.alphaMapUv),w.push(R.lightMapUv),w.push(R.aoMapUv),w.push(R.bumpMapUv),w.push(R.normalMapUv),w.push(R.displacementMapUv),w.push(R.emissiveMapUv),w.push(R.metalnessMapUv),w.push(R.roughnessMapUv),w.push(R.anisotropyMapUv),w.push(R.clearcoatMapUv),w.push(R.clearcoatNormalMapUv),w.push(R.clearcoatRoughnessMapUv),w.push(R.iridescenceMapUv),w.push(R.iridescenceThicknessMapUv),w.push(R.sheenColorMapUv),w.push(R.sheenRoughnessMapUv),w.push(R.specularMapUv),w.push(R.specularColorMapUv),w.push(R.specularIntensityMapUv),w.push(R.transmissionMapUv),w.push(R.thicknessMapUv),w.push(R.combine),w.push(R.fogExp2),w.push(R.sizeAttenuation),w.push(R.morphTargetsCount),w.push(R.morphAttributeCount),w.push(R.numDirLights),w.push(R.numPointLights),w.push(R.numSpotLights),w.push(R.numSpotLightMaps),w.push(R.numHemiLights),w.push(R.numRectAreaLights),w.push(R.numDirLightShadows),w.push(R.numPointLightShadows),w.push(R.numSpotLightShadows),w.push(R.numSpotLightShadowsWithMaps),w.push(R.numLightProbes),w.push(R.shadowMapType),w.push(R.toneMapping),w.push(R.numClippingPlanes),w.push(R.numClipIntersection),w.push(R.depthPacking)}function E(w,R){a.disableAll(),R.isWebGL2&&a.enable(0),R.supportsVertexTextures&&a.enable(1),R.instancing&&a.enable(2),R.instancingColor&&a.enable(3),R.instancingMorph&&a.enable(4),R.matcap&&a.enable(5),R.envMap&&a.enable(6),R.normalMapObjectSpace&&a.enable(7),R.normalMapTangentSpace&&a.enable(8),R.clearcoat&&a.enable(9),R.iridescence&&a.enable(10),R.alphaTest&&a.enable(11),R.vertexColors&&a.enable(12),R.vertexAlphas&&a.enable(13),R.vertexUv1s&&a.enable(14),R.vertexUv2s&&a.enable(15),R.vertexUv3s&&a.enable(16),R.vertexTangents&&a.enable(17),R.anisotropy&&a.enable(18),R.alphaHash&&a.enable(19),R.batching&&a.enable(20),w.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.skinning&&a.enable(4),R.morphTargets&&a.enable(5),R.morphNormals&&a.enable(6),R.morphColors&&a.enable(7),R.premultipliedAlpha&&a.enable(8),R.shadowMapEnabled&&a.enable(9),R.useLegacyLights&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.alphaToCoverage&&a.enable(20),w.push(a.mask)}function P(w){let R=y[w.type],et;if(R){let ft=Li[R];et=t0.clone(ft.uniforms)}else et=w.uniforms;return et}function L(w,R){let et;for(let ft=0,W=h.length;ft<W;ft++){let ct=h[ft];if(ct.cacheKey===R){et=ct,++et.usedTimes;break}}return et===void 0&&(et=new u_(n,R,w,s),h.push(et)),et}function U(w){if(--w.usedTimes===0){let R=h.indexOf(w);h[R]=h[h.length-1],h.pop(),w.destroy()}}function Z(w){l.remove(w)}function J(){l.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:P,acquireProgram:L,releaseProgram:U,releaseShaderCache:Z,programs:h,dispose:J}}function p_(){let n=new WeakMap;function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function e(s){n.delete(s)}function i(s,o,a){n.get(s)[o]=a}function r(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:r}}function m_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Zf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Jf(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(f,d,p,x,y,m){let g=n[t];return g===void 0?(g={id:f.id,object:f,geometry:d,material:p,groupOrder:x,renderOrder:f.renderOrder,z:y,group:m},n[t]=g):(g.id=f.id,g.object=f,g.geometry=d,g.material=p,g.groupOrder=x,g.renderOrder=f.renderOrder,g.z=y,g.group=m),t++,g}function a(f,d,p,x,y,m){let g=o(f,d,p,x,y,m);p.transmission>0?i.push(g):p.transparent===!0?r.push(g):e.push(g)}function l(f,d,p,x,y,m){let g=o(f,d,p,x,y,m);p.transmission>0?i.unshift(g):p.transparent===!0?r.unshift(g):e.unshift(g)}function c(f,d){e.length>1&&e.sort(f||m_),i.length>1&&i.sort(d||Zf),r.length>1&&r.sort(d||Zf)}function h(){for(let f=t,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function g_(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new Jf,n.set(i,[o])):r>=s.length?(o=new Jf,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function x_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new Te};break;case"SpotLight":e={position:new V,direction:new V,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":e={color:new Te,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function __(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var y_=0;function v_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function b_(n,t){let e=new x_,i=__(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new V);let s=new V,o=new Ie,a=new Ie;function l(h,f){let d=0,p=0,x=0;for(let et=0;et<9;et++)r.probe[et].set(0,0,0);let y=0,m=0,g=0,M=0,S=0,E=0,P=0,L=0,U=0,Z=0,J=0;h.sort(v_);let w=f===!0?Math.PI:1;for(let et=0,ft=h.length;et<ft;et++){let W=h[et],ct=W.color,it=W.intensity,pt=W.distance,mt=W.shadow&&W.shadow.map?W.shadow.map.texture:null;if(W.isAmbientLight)d+=ct.r*it*w,p+=ct.g*it*w,x+=ct.b*it*w;else if(W.isLightProbe){for(let ut=0;ut<9;ut++)r.probe[ut].addScaledVector(W.sh.coefficients[ut],it);J++}else if(W.isDirectionalLight){let ut=e.get(W);if(ut.color.copy(W.color).multiplyScalar(W.intensity*w),W.castShadow){let vt=W.shadow,Et=i.get(W);Et.shadowBias=vt.bias,Et.shadowNormalBias=vt.normalBias,Et.shadowRadius=vt.radius,Et.shadowMapSize=vt.mapSize,r.directionalShadow[y]=Et,r.directionalShadowMap[y]=mt,r.directionalShadowMatrix[y]=W.shadow.matrix,E++}r.directional[y]=ut,y++}else if(W.isSpotLight){let ut=e.get(W);ut.position.setFromMatrixPosition(W.matrixWorld),ut.color.copy(ct).multiplyScalar(it*w),ut.distance=pt,ut.coneCos=Math.cos(W.angle),ut.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),ut.decay=W.decay,r.spot[g]=ut;let vt=W.shadow;if(W.map&&(r.spotLightMap[U]=W.map,U++,vt.updateMatrices(W),W.castShadow&&Z++),r.spotLightMatrix[g]=vt.matrix,W.castShadow){let Et=i.get(W);Et.shadowBias=vt.bias,Et.shadowNormalBias=vt.normalBias,Et.shadowRadius=vt.radius,Et.shadowMapSize=vt.mapSize,r.spotShadow[g]=Et,r.spotShadowMap[g]=mt,L++}g++}else if(W.isRectAreaLight){let ut=e.get(W);ut.color.copy(ct).multiplyScalar(it),ut.halfWidth.set(W.width*.5,0,0),ut.halfHeight.set(0,W.height*.5,0),r.rectArea[M]=ut,M++}else if(W.isPointLight){let ut=e.get(W);if(ut.color.copy(W.color).multiplyScalar(W.intensity*w),ut.distance=W.distance,ut.decay=W.decay,W.castShadow){let vt=W.shadow,Et=i.get(W);Et.shadowBias=vt.bias,Et.shadowNormalBias=vt.normalBias,Et.shadowRadius=vt.radius,Et.shadowMapSize=vt.mapSize,Et.shadowCameraNear=vt.camera.near,Et.shadowCameraFar=vt.camera.far,r.pointShadow[m]=Et,r.pointShadowMap[m]=mt,r.pointShadowMatrix[m]=W.shadow.matrix,P++}r.point[m]=ut,m++}else if(W.isHemisphereLight){let ut=e.get(W);ut.skyColor.copy(W.color).multiplyScalar(it*w),ut.groundColor.copy(W.groundColor).multiplyScalar(it*w),r.hemi[S]=ut,S++}}M>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Dt.LTC_FLOAT_1,r.rectAreaLTC2=Dt.LTC_FLOAT_2):(r.rectAreaLTC1=Dt.LTC_HALF_1,r.rectAreaLTC2=Dt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Dt.LTC_FLOAT_1,r.rectAreaLTC2=Dt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Dt.LTC_HALF_1,r.rectAreaLTC2=Dt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=d,r.ambient[1]=p,r.ambient[2]=x;let R=r.hash;(R.directionalLength!==y||R.pointLength!==m||R.spotLength!==g||R.rectAreaLength!==M||R.hemiLength!==S||R.numDirectionalShadows!==E||R.numPointShadows!==P||R.numSpotShadows!==L||R.numSpotMaps!==U||R.numLightProbes!==J)&&(r.directional.length=y,r.spot.length=g,r.rectArea.length=M,r.point.length=m,r.hemi.length=S,r.directionalShadow.length=E,r.directionalShadowMap.length=E,r.pointShadow.length=P,r.pointShadowMap.length=P,r.spotShadow.length=L,r.spotShadowMap.length=L,r.directionalShadowMatrix.length=E,r.pointShadowMatrix.length=P,r.spotLightMatrix.length=L+U-Z,r.spotLightMap.length=U,r.numSpotLightShadowsWithMaps=Z,r.numLightProbes=J,R.directionalLength=y,R.pointLength=m,R.spotLength=g,R.rectAreaLength=M,R.hemiLength=S,R.numDirectionalShadows=E,R.numPointShadows=P,R.numSpotShadows=L,R.numSpotMaps=U,R.numLightProbes=J,r.version=y_++)}function c(h,f){let d=0,p=0,x=0,y=0,m=0,g=f.matrixWorldInverse;for(let M=0,S=h.length;M<S;M++){let E=h[M];if(E.isDirectionalLight){let P=r.directional[d];P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),d++}else if(E.isSpotLight){let P=r.spot[x];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(g),P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),x++}else if(E.isRectAreaLight){let P=r.rectArea[y];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(g),a.identity(),o.copy(E.matrixWorld),o.premultiply(g),a.extractRotation(o),P.halfWidth.set(E.width*.5,0,0),P.halfHeight.set(0,E.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),y++}else if(E.isPointLight){let P=r.point[p];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(g),p++}else if(E.isHemisphereLight){let P=r.hemi[m];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(g),m++}}}return{setup:l,setupView:c,state:r}}function $f(n,t){let e=new b_(n,t),i=[],r=[];function s(){i.length=0,r.length=0}function o(f){i.push(f)}function a(f){r.push(f)}function l(f){e.setup(i,f)}function c(f){e.setupView(i,f)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function S_(n,t){let e=new WeakMap;function i(s,o=0){let a=e.get(s),l;return a===void 0?(l=new $f(n,t),e.set(s,[l])):o>=a.length?(l=new $f(n,t),a.push(l)):l=a[o],l}function r(){e=new WeakMap}return{get:i,dispose:r}}var eh=class extends Ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Em,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nh=class extends Ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},w_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M_=`uniform sampler2D shadow_pass;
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
}`;function T_(n,t,e){let i=new wo,r=new _t,s=new _t,o=new $e,a=new eh({depthPacking:Rm}),l=new nh,c={},h=e.maxTextureSize,f={[bs]:Nn,[Nn]:bs,[Cn]:Cn},d=new Ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:w_,fragmentShader:M_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new Ke;x.setAttribute("position",new On(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ge(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gl;let g=this.type;this.render=function(L,U,Z){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;let J=n.getRenderTarget(),w=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),et=n.state;et.setBlending(_s),et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);let ft=g!==Hi&&this.type===Hi,W=g===Hi&&this.type!==Hi;for(let ct=0,it=L.length;ct<it;ct++){let pt=L[ct],mt=pt.shadow;if(mt===void 0){console.warn("THREE.WebGLShadowMap:",pt,"has no shadow.");continue}if(mt.autoUpdate===!1&&mt.needsUpdate===!1)continue;r.copy(mt.mapSize);let ut=mt.getFrameExtents();if(r.multiply(ut),s.copy(mt.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ut.x),r.x=s.x*ut.x,mt.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ut.y),r.y=s.y*ut.y,mt.mapSize.y=s.y)),mt.map===null||ft===!0||W===!0){let Et=this.type!==Hi?{minFilter:En,magFilter:En}:{};mt.map!==null&&mt.map.dispose(),mt.map=new qi(r.x,r.y,Et),mt.map.texture.name=pt.name+".shadowMap",mt.camera.updateProjectionMatrix()}n.setRenderTarget(mt.map),n.clear();let vt=mt.getViewportCount();for(let Et=0;Et<vt;Et++){let Vt=mt.getViewport(Et);o.set(s.x*Vt.x,s.y*Vt.y,s.x*Vt.z,s.y*Vt.w),et.viewport(o),mt.updateMatrices(pt,Et),i=mt.getFrustum(),E(U,Z,mt.camera,pt,this.type)}mt.isPointLightShadow!==!0&&this.type===Hi&&M(mt,Z),mt.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(J,w,R)};function M(L,U){let Z=t.update(y);d.defines.VSM_SAMPLES!==L.blurSamples&&(d.defines.VSM_SAMPLES=L.blurSamples,p.defines.VSM_SAMPLES=L.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new qi(r.x,r.y)),d.uniforms.shadow_pass.value=L.map.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(U,null,Z,d,y,null),p.uniforms.shadow_pass.value=L.mapPass.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(U,null,Z,p,y,null)}function S(L,U,Z,J){let w=null,R=Z.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(R!==void 0)w=R;else if(w=Z.isPointLight===!0?l:a,n.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){let et=w.uuid,ft=U.uuid,W=c[et];W===void 0&&(W={},c[et]=W);let ct=W[ft];ct===void 0&&(ct=w.clone(),W[ft]=ct,U.addEventListener("dispose",P)),w=ct}if(w.visible=U.visible,w.wireframe=U.wireframe,J===Hi?w.side=U.shadowSide!==null?U.shadowSide:U.side:w.side=U.shadowSide!==null?U.shadowSide:f[U.side],w.alphaMap=U.alphaMap,w.alphaTest=U.alphaTest,w.map=U.map,w.clipShadows=U.clipShadows,w.clippingPlanes=U.clippingPlanes,w.clipIntersection=U.clipIntersection,w.displacementMap=U.displacementMap,w.displacementScale=U.displacementScale,w.displacementBias=U.displacementBias,w.wireframeLinewidth=U.wireframeLinewidth,w.linewidth=U.linewidth,Z.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let et=n.properties.get(w);et.light=Z}return w}function E(L,U,Z,J,w){if(L.visible===!1)return;if(L.layers.test(U.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&w===Hi)&&(!L.frustumCulled||i.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,L.matrixWorld);let ft=t.update(L),W=L.material;if(Array.isArray(W)){let ct=ft.groups;for(let it=0,pt=ct.length;it<pt;it++){let mt=ct[it],ut=W[mt.materialIndex];if(ut&&ut.visible){let vt=S(L,ut,J,w);L.onBeforeShadow(n,L,U,Z,ft,vt,mt),n.renderBufferDirect(Z,null,ft,vt,L,mt),L.onAfterShadow(n,L,U,Z,ft,vt,mt)}}}else if(W.visible){let ct=S(L,W,J,w);L.onBeforeShadow(n,L,U,Z,ft,ct,null),n.renderBufferDirect(Z,null,ft,ct,L,null),L.onAfterShadow(n,L,U,Z,ft,ct,null)}}let et=L.children;for(let ft=0,W=et.length;ft<W;ft++)E(et[ft],U,Z,J,w)}function P(L){L.target.removeEventListener("dispose",P);for(let Z in c){let J=c[Z],w=L.target.uuid;w in J&&(J[w].dispose(),delete J[w])}}}function A_(n,t,e){let i=e.isWebGL2;function r(){let q=!1,Ut=new $e,st=null,Pt=new $e(0,0,0,0);return{setMask:function(Nt){st!==Nt&&!q&&(n.colorMask(Nt,Nt,Nt,Nt),st=Nt)},setLocked:function(Nt){q=Nt},setClear:function(Nt,we,Le,an,ln){ln===!0&&(Nt*=an,we*=an,Le*=an),Ut.set(Nt,we,Le,an),Pt.equals(Ut)===!1&&(n.clearColor(Nt,we,Le,an),Pt.copy(Ut))},reset:function(){q=!1,st=null,Pt.set(-1,0,0,0)}}}function s(){let q=!1,Ut=null,st=null,Pt=null;return{setTest:function(Nt){Nt?Ht(n.DEPTH_TEST):he(n.DEPTH_TEST)},setMask:function(Nt){Ut!==Nt&&!q&&(n.depthMask(Nt),Ut=Nt)},setFunc:function(Nt){if(st!==Nt){switch(Nt){case sm:n.depthFunc(n.NEVER);break;case rm:n.depthFunc(n.ALWAYS);break;case om:n.depthFunc(n.LESS);break;case Oa:n.depthFunc(n.LEQUAL);break;case am:n.depthFunc(n.EQUAL);break;case lm:n.depthFunc(n.GEQUAL);break;case cm:n.depthFunc(n.GREATER);break;case hm:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}st=Nt}},setLocked:function(Nt){q=Nt},setClear:function(Nt){Pt!==Nt&&(n.clearDepth(Nt),Pt=Nt)},reset:function(){q=!1,Ut=null,st=null,Pt=null}}}function o(){let q=!1,Ut=null,st=null,Pt=null,Nt=null,we=null,Le=null,an=null,ln=null;return{setTest:function(Re){q||(Re?Ht(n.STENCIL_TEST):he(n.STENCIL_TEST))},setMask:function(Re){Ut!==Re&&!q&&(n.stencilMask(Re),Ut=Re)},setFunc:function(Re,cn,gn){(st!==Re||Pt!==cn||Nt!==gn)&&(n.stencilFunc(Re,cn,gn),st=Re,Pt=cn,Nt=gn)},setOp:function(Re,cn,gn){(we!==Re||Le!==cn||an!==gn)&&(n.stencilOp(Re,cn,gn),we=Re,Le=cn,an=gn)},setLocked:function(Re){q=Re},setClear:function(Re){ln!==Re&&(n.clearStencil(Re),ln=Re)},reset:function(){q=!1,Ut=null,st=null,Pt=null,Nt=null,we=null,Le=null,an=null,ln=null}}}let a=new r,l=new s,c=new o,h=new WeakMap,f=new WeakMap,d={},p={},x=new WeakMap,y=[],m=null,g=!1,M=null,S=null,E=null,P=null,L=null,U=null,Z=null,J=new Te(0,0,0),w=0,R=!1,et=null,ft=null,W=null,ct=null,it=null,pt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),mt=!1,ut=0,vt=n.getParameter(n.VERSION);vt.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(vt)[1]),mt=ut>=1):vt.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(vt)[1]),mt=ut>=2);let Et=null,Vt={},te=n.getParameter(n.SCISSOR_BOX),lt=n.getParameter(n.VIEWPORT),wt=new $e().fromArray(te),Ot=new $e().fromArray(lt);function Jt(q,Ut,st,Pt){let Nt=new Uint8Array(4),we=n.createTexture();n.bindTexture(q,we),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<st;Le++)i&&(q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY)?n.texImage3D(Ut,0,n.RGBA,1,1,Pt,0,n.RGBA,n.UNSIGNED_BYTE,Nt):n.texImage2D(Ut+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Nt);return we}let qt={};qt[n.TEXTURE_2D]=Jt(n.TEXTURE_2D,n.TEXTURE_2D,1),qt[n.TEXTURE_CUBE_MAP]=Jt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(qt[n.TEXTURE_2D_ARRAY]=Jt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),qt[n.TEXTURE_3D]=Jt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ht(n.DEPTH_TEST),l.setFunc(Oa),Ft(!1),Xt(Eu),Ht(n.CULL_FACE),xt(_s);function Ht(q){d[q]!==!0&&(n.enable(q),d[q]=!0)}function he(q){d[q]!==!1&&(n.disable(q),d[q]=!1)}function Kt(q,Ut){return p[q]!==Ut?(n.bindFramebuffer(q,Ut),p[q]=Ut,i&&(q===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Ut),q===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Ut)),!0):!1}function G(q,Ut){let st=y,Pt=!1;if(q){st=x.get(Ut),st===void 0&&(st=[],x.set(Ut,st));let Nt=q.textures;if(st.length!==Nt.length||st[0]!==n.COLOR_ATTACHMENT0){for(let we=0,Le=Nt.length;we<Le;we++)st[we]=n.COLOR_ATTACHMENT0+we;st.length=Nt.length,Pt=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,Pt=!0);if(Pt)if(e.isWebGL2)n.drawBuffers(st);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(st);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function Ct(q){return m!==q?(n.useProgram(q),m=q,!0):!1}let dt={[ks]:n.FUNC_ADD,[Hp]:n.FUNC_SUBTRACT,[Wp]:n.FUNC_REVERSE_SUBTRACT};if(i)dt[Iu]=n.MIN,dt[Lu]=n.MAX;else{let q=t.get("EXT_blend_minmax");q!==null&&(dt[Iu]=q.MIN_EXT,dt[Lu]=q.MAX_EXT)}let Mt={[Xp]:n.ZERO,[Yp]:n.ONE,[qp]:n.SRC_COLOR,[Nc]:n.SRC_ALPHA,[Qp]:n.SRC_ALPHA_SATURATE,[Kp]:n.DST_COLOR,[Jp]:n.DST_ALPHA,[Zp]:n.ONE_MINUS_SRC_COLOR,[Oc]:n.ONE_MINUS_SRC_ALPHA,[jp]:n.ONE_MINUS_DST_COLOR,[$p]:n.ONE_MINUS_DST_ALPHA,[tm]:n.CONSTANT_COLOR,[em]:n.ONE_MINUS_CONSTANT_COLOR,[nm]:n.CONSTANT_ALPHA,[im]:n.ONE_MINUS_CONSTANT_ALPHA};function xt(q,Ut,st,Pt,Nt,we,Le,an,ln,Re){if(q===_s){g===!0&&(he(n.BLEND),g=!1);return}if(g===!1&&(Ht(n.BLEND),g=!0),q!==Vp){if(q!==M||Re!==R){if((S!==ks||L!==ks)&&(n.blendEquation(n.FUNC_ADD),S=ks,L=ks),Re)switch(q){case Dr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ru:n.blendFunc(n.ONE,n.ONE);break;case Cu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Dr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ru:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Cu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}E=null,P=null,U=null,Z=null,J.set(0,0,0),w=0,M=q,R=Re}return}Nt=Nt||Ut,we=we||st,Le=Le||Pt,(Ut!==S||Nt!==L)&&(n.blendEquationSeparate(dt[Ut],dt[Nt]),S=Ut,L=Nt),(st!==E||Pt!==P||we!==U||Le!==Z)&&(n.blendFuncSeparate(Mt[st],Mt[Pt],Mt[we],Mt[Le]),E=st,P=Pt,U=we,Z=Le),(an.equals(J)===!1||ln!==w)&&(n.blendColor(an.r,an.g,an.b,ln),J.copy(an),w=ln),M=q,R=!1}function Bt(q,Ut){q.side===Cn?he(n.CULL_FACE):Ht(n.CULL_FACE);let st=q.side===Nn;Ut&&(st=!st),Ft(st),q.blending===Dr&&q.transparent===!1?xt(_s):xt(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),l.setFunc(q.depthFunc),l.setTest(q.depthTest),l.setMask(q.depthWrite),a.setMask(q.colorWrite);let Pt=q.stencilWrite;c.setTest(Pt),Pt&&(c.setMask(q.stencilWriteMask),c.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),c.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),z(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?Ht(n.SAMPLE_ALPHA_TO_COVERAGE):he(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(q){et!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),et=q)}function Xt(q){q!==Bp?(Ht(n.CULL_FACE),q!==ft&&(q===Eu?n.cullFace(n.BACK):q===kp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):he(n.CULL_FACE),ft=q}function me(q){q!==W&&(mt&&n.lineWidth(q),W=q)}function z(q,Ut,st){q?(Ht(n.POLYGON_OFFSET_FILL),(ct!==Ut||it!==st)&&(n.polygonOffset(Ut,st),ct=Ut,it=st)):he(n.POLYGON_OFFSET_FILL)}function T(q){q?Ht(n.SCISSOR_TEST):he(n.SCISSOR_TEST)}function at(q){q===void 0&&(q=n.TEXTURE0+pt-1),Et!==q&&(n.activeTexture(q),Et=q)}function ht(q,Ut,st){st===void 0&&(Et===null?st=n.TEXTURE0+pt-1:st=Et);let Pt=Vt[st];Pt===void 0&&(Pt={type:void 0,texture:void 0},Vt[st]=Pt),(Pt.type!==q||Pt.texture!==Ut)&&(Et!==st&&(n.activeTexture(st),Et=st),n.bindTexture(q,Ut||qt[q]),Pt.type=q,Pt.texture=Ut)}function bt(){let q=Vt[Et];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function yt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function le(){try{n.compressedTexImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ie(){try{n.texSubImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function It(){try{n.texSubImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Rt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ce(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function gt(){try{n.texStorage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Be(){try{n.texStorage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Zt(){try{n.texImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Lt(){try{n.texImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function St(q){wt.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),wt.copy(q))}function Tt(q){Ot.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),Ot.copy(q))}function oe(q,Ut){let st=f.get(Ut);st===void 0&&(st=new WeakMap,f.set(Ut,st));let Pt=st.get(q);Pt===void 0&&(Pt=n.getUniformBlockIndex(Ut,q.name),st.set(q,Pt))}function ne(q,Ut){let Pt=f.get(Ut).get(q);h.get(Ut)!==Pt&&(n.uniformBlockBinding(Ut,Pt,q.__bindingPointIndex),h.set(Ut,Pt))}function jt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},Et=null,Vt={},p={},x=new WeakMap,y=[],m=null,g=!1,M=null,S=null,E=null,P=null,L=null,U=null,Z=null,J=new Te(0,0,0),w=0,R=!1,et=null,ft=null,W=null,ct=null,it=null,wt.set(0,0,n.canvas.width,n.canvas.height),Ot.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Ht,disable:he,bindFramebuffer:Kt,drawBuffers:G,useProgram:Ct,setBlending:xt,setMaterial:Bt,setFlipSided:Ft,setCullFace:Xt,setLineWidth:me,setPolygonOffset:z,setScissorTest:T,activeTexture:at,bindTexture:ht,unbindTexture:bt,compressedTexImage2D:yt,compressedTexImage3D:le,texImage2D:Zt,texImage3D:Lt,updateUBOMapping:oe,uniformBlockBinding:ne,texStorage2D:gt,texStorage3D:Be,texSubImage2D:ie,texSubImage3D:It,compressedTexSubImage2D:Rt,compressedTexSubImage3D:ce,scissor:St,viewport:Tt,reset:jt}}function E_(n,t,e,i,r,s,o){let a=r.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new _t,f=new WeakMap,d,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(z,T){return x?new OffscreenCanvas(z,T):Wa("canvas")}function m(z,T,at,ht){let bt=1,yt=me(z);if((yt.width>ht||yt.height>ht)&&(bt=ht/Math.max(yt.width,yt.height)),bt<1||T===!0)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let le=T?Wc:Math.floor,ie=le(bt*yt.width),It=le(bt*yt.height);d===void 0&&(d=y(ie,It));let Rt=at?y(ie,It):d;return Rt.width=ie,Rt.height=It,Rt.getContext("2d").drawImage(z,0,0,ie,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+ie+"x"+It+")."),Rt}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),z;return z}function g(z){let T=me(z);return uf(T.width)&&uf(T.height)}function M(z){return a?!1:z.wrapS!==pn||z.wrapT!==pn||z.minFilter!==En&&z.minFilter!==Dn}function S(z,T){return z.generateMipmaps&&T&&z.minFilter!==En&&z.minFilter!==Dn}function E(z){n.generateMipmap(z)}function P(z,T,at,ht,bt=!1){if(a===!1)return T;if(z!==null){if(n[z]!==void 0)return n[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let yt=T;if(T===n.RED&&(at===n.FLOAT&&(yt=n.R32F),at===n.HALF_FLOAT&&(yt=n.R16F),at===n.UNSIGNED_BYTE&&(yt=n.R8)),T===n.RED_INTEGER&&(at===n.UNSIGNED_BYTE&&(yt=n.R8UI),at===n.UNSIGNED_SHORT&&(yt=n.R16UI),at===n.UNSIGNED_INT&&(yt=n.R32UI),at===n.BYTE&&(yt=n.R8I),at===n.SHORT&&(yt=n.R16I),at===n.INT&&(yt=n.R32I)),T===n.RG&&(at===n.FLOAT&&(yt=n.RG32F),at===n.HALF_FLOAT&&(yt=n.RG16F),at===n.UNSIGNED_BYTE&&(yt=n.RG8)),T===n.RG_INTEGER&&(at===n.UNSIGNED_BYTE&&(yt=n.RG8UI),at===n.UNSIGNED_SHORT&&(yt=n.RG16UI),at===n.UNSIGNED_INT&&(yt=n.RG32UI),at===n.BYTE&&(yt=n.RG8I),at===n.SHORT&&(yt=n.RG16I),at===n.INT&&(yt=n.RG32I)),T===n.RGBA){let le=bt?ka:Oe.getTransfer(ht);at===n.FLOAT&&(yt=n.RGBA32F),at===n.HALF_FLOAT&&(yt=n.RGBA16F),at===n.UNSIGNED_BYTE&&(yt=le===qe?n.SRGB8_ALPHA8:n.RGBA8),at===n.UNSIGNED_SHORT_4_4_4_4&&(yt=n.RGBA4),at===n.UNSIGNED_SHORT_5_5_5_1&&(yt=n.RGB5_A1)}return(yt===n.R16F||yt===n.R32F||yt===n.RG16F||yt===n.RG32F||yt===n.RGBA16F||yt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),yt}function L(z,T,at){return S(z,at)===!0||z.isFramebufferTexture&&z.minFilter!==En&&z.minFilter!==Dn?Math.log2(Math.max(T.width,T.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?T.mipmaps.length:1}function U(z){return z===En||z===Du||z===ro?n.NEAREST:n.LINEAR}function Z(z){let T=z.target;T.removeEventListener("dispose",Z),w(T),T.isVideoTexture&&f.delete(T)}function J(z){let T=z.target;T.removeEventListener("dispose",J),et(T)}function w(z){let T=i.get(z);if(T.__webglInit===void 0)return;let at=z.source,ht=p.get(at);if(ht){let bt=ht[T.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&R(z),Object.keys(ht).length===0&&p.delete(at)}i.remove(z)}function R(z){let T=i.get(z);n.deleteTexture(T.__webglTexture);let at=z.source,ht=p.get(at);delete ht[T.__cacheKey],o.memory.textures--}function et(z){let T=i.get(z);if(z.depthTexture&&z.depthTexture.dispose(),z.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(T.__webglFramebuffer[ht]))for(let bt=0;bt<T.__webglFramebuffer[ht].length;bt++)n.deleteFramebuffer(T.__webglFramebuffer[ht][bt]);else n.deleteFramebuffer(T.__webglFramebuffer[ht]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ht])}else{if(Array.isArray(T.__webglFramebuffer))for(let ht=0;ht<T.__webglFramebuffer.length;ht++)n.deleteFramebuffer(T.__webglFramebuffer[ht]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ht=0;ht<T.__webglColorRenderbuffer.length;ht++)T.__webglColorRenderbuffer[ht]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ht]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let at=z.textures;for(let ht=0,bt=at.length;ht<bt;ht++){let yt=i.get(at[ht]);yt.__webglTexture&&(n.deleteTexture(yt.__webglTexture),o.memory.textures--),i.remove(at[ht])}i.remove(z)}let ft=0;function W(){ft=0}function ct(){let z=ft;return z>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+r.maxTextures),ft+=1,z}function it(z){let T=[];return T.push(z.wrapS),T.push(z.wrapT),T.push(z.wrapR||0),T.push(z.magFilter),T.push(z.minFilter),T.push(z.anisotropy),T.push(z.internalFormat),T.push(z.format),T.push(z.type),T.push(z.generateMipmaps),T.push(z.premultiplyAlpha),T.push(z.flipY),T.push(z.unpackAlignment),T.push(z.colorSpace),T.join()}function pt(z,T){let at=i.get(z);if(z.isVideoTexture&&Ft(z),z.isRenderTargetTexture===!1&&z.version>0&&at.__version!==z.version){let ht=z.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ot(at,z,T);return}}e.bindTexture(n.TEXTURE_2D,at.__webglTexture,n.TEXTURE0+T)}function mt(z,T){let at=i.get(z);if(z.version>0&&at.__version!==z.version){Ot(at,z,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,at.__webglTexture,n.TEXTURE0+T)}function ut(z,T){let at=i.get(z);if(z.version>0&&at.__version!==z.version){Ot(at,z,T);return}e.bindTexture(n.TEXTURE_3D,at.__webglTexture,n.TEXTURE0+T)}function vt(z,T){let at=i.get(z);if(z.version>0&&at.__version!==z.version){Jt(at,z,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture,n.TEXTURE0+T)}let Et={[vo]:n.REPEAT,[pn]:n.CLAMP_TO_EDGE,[kc]:n.MIRRORED_REPEAT},Vt={[En]:n.NEAREST,[Du]:n.NEAREST_MIPMAP_NEAREST,[ro]:n.NEAREST_MIPMAP_LINEAR,[Dn]:n.LINEAR,[Kl]:n.LINEAR_MIPMAP_NEAREST,[Vs]:n.LINEAR_MIPMAP_LINEAR},te={[Pm]:n.NEVER,[Nm]:n.ALWAYS,[Im]:n.LESS,[yd]:n.LEQUAL,[Lm]:n.EQUAL,[zm]:n.GEQUAL,[Dm]:n.GREATER,[Um]:n.NOTEQUAL};function lt(z,T,at){if(T.type===Di&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Dn||T.magFilter===Kl||T.magFilter===ro||T.magFilter===Vs||T.minFilter===Dn||T.minFilter===Kl||T.minFilter===ro||T.minFilter===Vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),at?(n.texParameteri(z,n.TEXTURE_WRAP_S,Et[T.wrapS]),n.texParameteri(z,n.TEXTURE_WRAP_T,Et[T.wrapT]),(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)&&n.texParameteri(z,n.TEXTURE_WRAP_R,Et[T.wrapR]),n.texParameteri(z,n.TEXTURE_MAG_FILTER,Vt[T.magFilter]),n.texParameteri(z,n.TEXTURE_MIN_FILTER,Vt[T.minFilter])):(n.texParameteri(z,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(z,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)&&n.texParameteri(z,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(T.wrapS!==pn||T.wrapT!==pn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(z,n.TEXTURE_MAG_FILTER,U(T.magFilter)),n.texParameteri(z,n.TEXTURE_MIN_FILTER,U(T.minFilter)),T.minFilter!==En&&T.minFilter!==Dn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),T.compareFunction&&(n.texParameteri(z,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(z,n.TEXTURE_COMPARE_FUNC,te[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===En||T.minFilter!==ro&&T.minFilter!==Vs||T.type===Di&&t.has("OES_texture_float_linear")===!1||a===!1&&T.type===bo&&t.has("OES_texture_half_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");n.texParameterf(z,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function wt(z,T){let at=!1;z.__webglInit===void 0&&(z.__webglInit=!0,T.addEventListener("dispose",Z));let ht=T.source,bt=p.get(ht);bt===void 0&&(bt={},p.set(ht,bt));let yt=it(T);if(yt!==z.__cacheKey){bt[yt]===void 0&&(bt[yt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,at=!0),bt[yt].usedTimes++;let le=bt[z.__cacheKey];le!==void 0&&(bt[z.__cacheKey].usedTimes--,le.usedTimes===0&&R(T)),z.__cacheKey=yt,z.__webglTexture=bt[yt].texture}return at}function Ot(z,T,at){let ht=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ht=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ht=n.TEXTURE_3D);let bt=wt(z,T),yt=T.source;e.bindTexture(ht,z.__webglTexture,n.TEXTURE0+at);let le=i.get(yt);if(yt.version!==le.__version||bt===!0){e.activeTexture(n.TEXTURE0+at);let ie=Oe.getPrimaries(Oe.workingColorSpace),It=T.colorSpace===gs?null:Oe.getPrimaries(T.colorSpace),Rt=T.colorSpace===gs||ie===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let ce=M(T)&&g(T.image)===!1,gt=m(T.image,ce,!1,r.maxTextureSize);gt=Xt(T,gt);let Be=g(gt)||a,Zt=s.convert(T.format,T.colorSpace),Lt=s.convert(T.type),St=P(T.internalFormat,Zt,Lt,T.colorSpace,T.isVideoTexture);lt(ht,T,Be);let Tt,oe=T.mipmaps,ne=a&&T.isVideoTexture!==!0&&St!==_d,jt=le.__version===void 0||bt===!0,q=yt.dataReady,Ut=L(T,gt,Be);if(T.isDepthTexture)St=n.DEPTH_COMPONENT,a?T.type===Di?St=n.DEPTH_COMPONENT32F:T.type===xs?St=n.DEPTH_COMPONENT24:T.type===Ws?St=n.DEPTH24_STENCIL8:St=n.DEPTH_COMPONENT16:T.type===Di&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===Xs&&St===n.DEPTH_COMPONENT&&T.type!==Lh&&T.type!==xs&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=xs,Lt=s.convert(T.type)),T.format===Fr&&St===n.DEPTH_COMPONENT&&(St=n.DEPTH_STENCIL,T.type!==Ws&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=Ws,Lt=s.convert(T.type))),jt&&(ne?e.texStorage2D(n.TEXTURE_2D,1,St,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,St,gt.width,gt.height,0,Zt,Lt,null));else if(T.isDataTexture)if(oe.length>0&&Be){ne&&jt&&e.texStorage2D(n.TEXTURE_2D,Ut,St,oe[0].width,oe[0].height);for(let st=0,Pt=oe.length;st<Pt;st++)Tt=oe[st],ne?q&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Tt.width,Tt.height,Zt,Lt,Tt.data):e.texImage2D(n.TEXTURE_2D,st,St,Tt.width,Tt.height,0,Zt,Lt,Tt.data);T.generateMipmaps=!1}else ne?(jt&&e.texStorage2D(n.TEXTURE_2D,Ut,St,gt.width,gt.height),q&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt.width,gt.height,Zt,Lt,gt.data)):e.texImage2D(n.TEXTURE_2D,0,St,gt.width,gt.height,0,Zt,Lt,gt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ne&&jt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,St,oe[0].width,oe[0].height,gt.depth);for(let st=0,Pt=oe.length;st<Pt;st++)Tt=oe[st],T.format!==Ti?Zt!==null?ne?q&&e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,Tt.width,Tt.height,gt.depth,Zt,Tt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,St,Tt.width,Tt.height,gt.depth,0,Tt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?q&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,Tt.width,Tt.height,gt.depth,Zt,Lt,Tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,St,Tt.width,Tt.height,gt.depth,0,Zt,Lt,Tt.data)}else{ne&&jt&&e.texStorage2D(n.TEXTURE_2D,Ut,St,oe[0].width,oe[0].height);for(let st=0,Pt=oe.length;st<Pt;st++)Tt=oe[st],T.format!==Ti?Zt!==null?ne?q&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,Tt.width,Tt.height,Zt,Tt.data):e.compressedTexImage2D(n.TEXTURE_2D,st,St,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?q&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Tt.width,Tt.height,Zt,Lt,Tt.data):e.texImage2D(n.TEXTURE_2D,st,St,Tt.width,Tt.height,0,Zt,Lt,Tt.data)}else if(T.isDataArrayTexture)ne?(jt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,St,gt.width,gt.height,gt.depth),q&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Zt,Lt,gt.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,St,gt.width,gt.height,gt.depth,0,Zt,Lt,gt.data);else if(T.isData3DTexture)ne?(jt&&e.texStorage3D(n.TEXTURE_3D,Ut,St,gt.width,gt.height,gt.depth),q&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Zt,Lt,gt.data)):e.texImage3D(n.TEXTURE_3D,0,St,gt.width,gt.height,gt.depth,0,Zt,Lt,gt.data);else if(T.isFramebufferTexture){if(jt)if(ne)e.texStorage2D(n.TEXTURE_2D,Ut,St,gt.width,gt.height);else{let st=gt.width,Pt=gt.height;for(let Nt=0;Nt<Ut;Nt++)e.texImage2D(n.TEXTURE_2D,Nt,St,st,Pt,0,Zt,Lt,null),st>>=1,Pt>>=1}}else if(oe.length>0&&Be){if(ne&&jt){let st=me(oe[0]);e.texStorage2D(n.TEXTURE_2D,Ut,St,st.width,st.height)}for(let st=0,Pt=oe.length;st<Pt;st++)Tt=oe[st],ne?q&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Zt,Lt,Tt):e.texImage2D(n.TEXTURE_2D,st,St,Zt,Lt,Tt);T.generateMipmaps=!1}else if(ne){if(jt){let st=me(gt);e.texStorage2D(n.TEXTURE_2D,Ut,St,st.width,st.height)}q&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Zt,Lt,gt)}else e.texImage2D(n.TEXTURE_2D,0,St,Zt,Lt,gt);S(T,Be)&&E(ht),le.__version=yt.version,T.onUpdate&&T.onUpdate(T)}z.__version=T.version}function Jt(z,T,at){if(T.image.length!==6)return;let ht=wt(z,T),bt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+at);let yt=i.get(bt);if(bt.version!==yt.__version||ht===!0){e.activeTexture(n.TEXTURE0+at);let le=Oe.getPrimaries(Oe.workingColorSpace),ie=T.colorSpace===gs?null:Oe.getPrimaries(T.colorSpace),It=T.colorSpace===gs||le===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let Rt=T.isCompressedTexture||T.image[0].isCompressedTexture,ce=T.image[0]&&T.image[0].isDataTexture,gt=[];for(let st=0;st<6;st++)!Rt&&!ce?gt[st]=m(T.image[st],!1,!0,r.maxCubemapSize):gt[st]=ce?T.image[st].image:T.image[st],gt[st]=Xt(T,gt[st]);let Be=gt[0],Zt=g(Be)||a,Lt=s.convert(T.format,T.colorSpace),St=s.convert(T.type),Tt=P(T.internalFormat,Lt,St,T.colorSpace),oe=a&&T.isVideoTexture!==!0,ne=yt.__version===void 0||ht===!0,jt=bt.dataReady,q=L(T,Be,Zt);lt(n.TEXTURE_CUBE_MAP,T,Zt);let Ut;if(Rt){oe&&ne&&e.texStorage2D(n.TEXTURE_CUBE_MAP,q,Tt,Be.width,Be.height);for(let st=0;st<6;st++){Ut=gt[st].mipmaps;for(let Pt=0;Pt<Ut.length;Pt++){let Nt=Ut[Pt];T.format!==Ti?Lt!==null?oe?jt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Pt,0,0,Nt.width,Nt.height,Lt,Nt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Pt,Tt,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?jt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Pt,0,0,Nt.width,Nt.height,Lt,St,Nt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Pt,Tt,Nt.width,Nt.height,0,Lt,St,Nt.data)}}}else{if(Ut=T.mipmaps,oe&&ne){Ut.length>0&&q++;let st=me(gt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,q,Tt,st.width,st.height)}for(let st=0;st<6;st++)if(ce){oe?jt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,gt[st].width,gt[st].height,Lt,St,gt[st].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Tt,gt[st].width,gt[st].height,0,Lt,St,gt[st].data);for(let Pt=0;Pt<Ut.length;Pt++){let we=Ut[Pt].image[st].image;oe?jt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Pt+1,0,0,we.width,we.height,Lt,St,we.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Pt+1,Tt,we.width,we.height,0,Lt,St,we.data)}}else{oe?jt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Lt,St,gt[st]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Tt,Lt,St,gt[st]);for(let Pt=0;Pt<Ut.length;Pt++){let Nt=Ut[Pt];oe?jt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Pt+1,0,0,Lt,St,Nt.image[st]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Pt+1,Tt,Lt,St,Nt.image[st])}}}S(T,Zt)&&E(n.TEXTURE_CUBE_MAP),yt.__version=bt.version,T.onUpdate&&T.onUpdate(T)}z.__version=T.version}function qt(z,T,at,ht,bt,yt){let le=s.convert(at.format,at.colorSpace),ie=s.convert(at.type),It=P(at.internalFormat,le,ie,at.colorSpace);if(!i.get(T).__hasExternalTextures){let ce=Math.max(1,T.width>>yt),gt=Math.max(1,T.height>>yt);bt===n.TEXTURE_3D||bt===n.TEXTURE_2D_ARRAY?e.texImage3D(bt,yt,It,ce,gt,T.depth,0,le,ie,null):e.texImage2D(bt,yt,It,ce,gt,0,le,ie,null)}e.bindFramebuffer(n.FRAMEBUFFER,z),Bt(T)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,bt,i.get(at).__webglTexture,0,xt(T)):(bt===n.TEXTURE_2D||bt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ht,bt,i.get(at).__webglTexture,yt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(z,T,at){if(n.bindRenderbuffer(n.RENDERBUFFER,z),T.depthBuffer&&!T.stencilBuffer){let ht=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(at||Bt(T)){let bt=T.depthTexture;bt&&bt.isDepthTexture&&(bt.type===Di?ht=n.DEPTH_COMPONENT32F:bt.type===xs&&(ht=n.DEPTH_COMPONENT24));let yt=xt(T);Bt(T)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt,ht,T.width,T.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,yt,ht,T.width,T.height)}else n.renderbufferStorage(n.RENDERBUFFER,ht,T.width,T.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,z)}else if(T.depthBuffer&&T.stencilBuffer){let ht=xt(T);at&&Bt(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,n.DEPTH24_STENCIL8,T.width,T.height):Bt(T)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,n.DEPTH24_STENCIL8,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,z)}else{let ht=T.textures;for(let bt=0;bt<ht.length;bt++){let yt=ht[bt],le=s.convert(yt.format,yt.colorSpace),ie=s.convert(yt.type),It=P(yt.internalFormat,le,ie,yt.colorSpace),Rt=xt(T);at&&Bt(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt,It,T.width,T.height):Bt(T)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt,It,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,It,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(z,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,z),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),pt(T.depthTexture,0);let ht=i.get(T.depthTexture).__webglTexture,bt=xt(T);if(T.depthTexture.format===Xs)Bt(T)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ht,0,bt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ht,0);else if(T.depthTexture.format===Fr)Bt(T)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ht,0,bt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function Kt(z){let T=i.get(z),at=z.isWebGLCubeRenderTarget===!0;if(z.depthTexture&&!T.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");he(T.__webglFramebuffer,z)}else if(at){T.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ht]),T.__webglDepthbuffer[ht]=n.createRenderbuffer(),Ht(T.__webglDepthbuffer[ht],z,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=n.createRenderbuffer(),Ht(T.__webglDepthbuffer,z,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function G(z,T,at){let ht=i.get(z);T!==void 0&&qt(ht.__webglFramebuffer,z,z.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),at!==void 0&&Kt(z)}function Ct(z){let T=z.texture,at=i.get(z),ht=i.get(T);z.addEventListener("dispose",J);let bt=z.textures,yt=z.isWebGLCubeRenderTarget===!0,le=bt.length>1,ie=g(z)||a;if(le||(ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture()),ht.__version=T.version,o.memory.textures++),yt){at.__webglFramebuffer=[];for(let It=0;It<6;It++)if(a&&T.mipmaps&&T.mipmaps.length>0){at.__webglFramebuffer[It]=[];for(let Rt=0;Rt<T.mipmaps.length;Rt++)at.__webglFramebuffer[It][Rt]=n.createFramebuffer()}else at.__webglFramebuffer[It]=n.createFramebuffer()}else{if(a&&T.mipmaps&&T.mipmaps.length>0){at.__webglFramebuffer=[];for(let It=0;It<T.mipmaps.length;It++)at.__webglFramebuffer[It]=n.createFramebuffer()}else at.__webglFramebuffer=n.createFramebuffer();if(le)if(r.drawBuffers)for(let It=0,Rt=bt.length;It<Rt;It++){let ce=i.get(bt[It]);ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture(),o.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&z.samples>0&&Bt(z)===!1){at.__webglMultisampledFramebuffer=n.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let It=0;It<bt.length;It++){let Rt=bt[It];at.__webglColorRenderbuffer[It]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,at.__webglColorRenderbuffer[It]);let ce=s.convert(Rt.format,Rt.colorSpace),gt=s.convert(Rt.type),Be=P(Rt.internalFormat,ce,gt,Rt.colorSpace,z.isXRRenderTarget===!0),Zt=xt(z);n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt,Be,z.width,z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,at.__webglColorRenderbuffer[It])}n.bindRenderbuffer(n.RENDERBUFFER,null),z.depthBuffer&&(at.__webglDepthRenderbuffer=n.createRenderbuffer(),Ht(at.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(yt){e.bindTexture(n.TEXTURE_CUBE_MAP,ht.__webglTexture),lt(n.TEXTURE_CUBE_MAP,T,ie);for(let It=0;It<6;It++)if(a&&T.mipmaps&&T.mipmaps.length>0)for(let Rt=0;Rt<T.mipmaps.length;Rt++)qt(at.__webglFramebuffer[It][Rt],z,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+It,Rt);else qt(at.__webglFramebuffer[It],z,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0);S(T,ie)&&E(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(le){for(let It=0,Rt=bt.length;It<Rt;It++){let ce=bt[It],gt=i.get(ce);e.bindTexture(n.TEXTURE_2D,gt.__webglTexture),lt(n.TEXTURE_2D,ce,ie),qt(at.__webglFramebuffer,z,ce,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,0),S(ce,ie)&&E(n.TEXTURE_2D)}e.unbindTexture()}else{let It=n.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(a?It=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(It,ht.__webglTexture),lt(It,T,ie),a&&T.mipmaps&&T.mipmaps.length>0)for(let Rt=0;Rt<T.mipmaps.length;Rt++)qt(at.__webglFramebuffer[Rt],z,T,n.COLOR_ATTACHMENT0,It,Rt);else qt(at.__webglFramebuffer,z,T,n.COLOR_ATTACHMENT0,It,0);S(T,ie)&&E(It),e.unbindTexture()}z.depthBuffer&&Kt(z)}function dt(z){let T=g(z)||a,at=z.textures;for(let ht=0,bt=at.length;ht<bt;ht++){let yt=at[ht];if(S(yt,T)){let le=z.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ie=i.get(yt).__webglTexture;e.bindTexture(le,ie),E(le),e.unbindTexture()}}}function Mt(z){if(a&&z.samples>0&&Bt(z)===!1){let T=z.textures,at=z.width,ht=z.height,bt=n.COLOR_BUFFER_BIT,yt=[],le=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=i.get(z),It=T.length>1;if(It)for(let Rt=0;Rt<T.length;Rt++)e.bindFramebuffer(n.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let Rt=0;Rt<T.length;Rt++){yt.push(n.COLOR_ATTACHMENT0+Rt),z.depthBuffer&&yt.push(le);let ce=ie.__ignoreDepthValues!==void 0?ie.__ignoreDepthValues:!1;if(ce===!1&&(z.depthBuffer&&(bt|=n.DEPTH_BUFFER_BIT),z.stencilBuffer&&(bt|=n.STENCIL_BUFFER_BIT)),It&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ie.__webglColorRenderbuffer[Rt]),ce===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[le]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[le])),It){let gt=i.get(T[Rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,gt,0)}n.blitFramebuffer(0,0,at,ht,0,0,at,ht,bt,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,yt)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),It)for(let Rt=0;Rt<T.length;Rt++){e.bindFramebuffer(n.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,ie.__webglColorRenderbuffer[Rt]);let ce=i.get(T[Rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,ce,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}}function xt(z){return Math.min(r.maxSamples,z.samples)}function Bt(z){let T=i.get(z);return a&&z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ft(z){let T=o.render.frame;f.get(z)!==T&&(f.set(z,T),z.update())}function Xt(z,T){let at=z.colorSpace,ht=z.format,bt=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||z.format===Vc||at!==Ms&&at!==gs&&(Oe.getTransfer(at)===qe?a===!1?t.has("EXT_sRGB")===!0&&ht===Ti?(z.format=Vc,z.minFilter=Dn,z.generateMipmaps=!1):T=Xa.sRGBToLinear(T):(ht!==Ti||bt!==ys)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",at)),T}function me(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(h.width=z.naturalWidth||z.width,h.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(h.width=z.displayWidth,h.height=z.displayHeight):(h.width=z.width,h.height=z.height),h}this.allocateTextureUnit=ct,this.resetTextureUnits=W,this.setTexture2D=pt,this.setTexture2DArray=mt,this.setTexture3D=ut,this.setTextureCube=vt,this.rebindTextures=G,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=qt,this.useMultisampledRTT=Bt}function R_(n,t,e){let i=e.isWebGL2;function r(s,o=gs){let a,l=Oe.getTransfer(o);if(s===ys)return n.UNSIGNED_BYTE;if(s===fd)return n.UNSIGNED_SHORT_4_4_4_4;if(s===dd)return n.UNSIGNED_SHORT_5_5_5_1;if(s===vm)return n.BYTE;if(s===bm)return n.SHORT;if(s===Lh)return n.UNSIGNED_SHORT;if(s===ud)return n.INT;if(s===xs)return n.UNSIGNED_INT;if(s===Di)return n.FLOAT;if(s===bo)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===Sm)return n.ALPHA;if(s===Ti)return n.RGBA;if(s===wm)return n.LUMINANCE;if(s===Mm)return n.LUMINANCE_ALPHA;if(s===Xs)return n.DEPTH_COMPONENT;if(s===Fr)return n.DEPTH_STENCIL;if(s===Vc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===pd)return n.RED;if(s===md)return n.RED_INTEGER;if(s===Tm)return n.RG;if(s===gd)return n.RG_INTEGER;if(s===xd)return n.RGBA_INTEGER;if(s===jl||s===Ql||s===tc||s===ec)if(l===qe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===jl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Ql)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===tc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===ec)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===jl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Ql)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===tc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===ec)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Uu||s===zu||s===Nu||s===Ou)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===Uu)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===zu)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Nu)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Ou)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===_d)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Fu||s===Bu)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(s===Fu)return l===qe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===Bu)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===ku||s===Gu||s===Vu||s===Hu||s===Wu||s===Xu||s===Yu||s===qu||s===Zu||s===Ju||s===$u||s===Ku||s===ju||s===Qu)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(s===ku)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Gu)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Vu)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Hu)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Wu)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Xu)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Yu)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===qu)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Zu)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Ju)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===$u)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Ku)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===ju)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Qu)return l===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===nc||s===tf||s===ef)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(s===nc)return l===qe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===tf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===ef)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Am||s===nf||s===sf||s===rf)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(s===nc)return a.COMPRESSED_RED_RGTC1_EXT;if(s===nf)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===sf)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===rf)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Ws?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[s]!==void 0?n[s]:null}return{convert:r}}var ih=class extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},zn=class extends Fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},C_={type:"move"},xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&d>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(C_)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new zn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},P_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I_=`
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

}`,sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let r=new Zn,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}render(t,e){if(this.texture!==null){if(this.mesh===null){let i=e.cameras[0].viewport,r=new Ni({extensions:{fragDepth:!0},vertexShader:P_,fragmentShader:I_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Ge(new xn(20,20),r)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},rh=class extends Ss{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,x=null,y=new sh,m=e.getContextAttributes(),g=null,M=null,S=[],E=[],P=new _t,L=null,U=new Un;U.layers.enable(1),U.viewport=new $e;let Z=new Un;Z.layers.enable(2),Z.viewport=new $e;let J=[U,Z],w=new ih;w.layers.enable(1),w.layers.enable(2);let R=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let wt=S[lt];return wt===void 0&&(wt=new xo,S[lt]=wt),wt.getTargetRaySpace()},this.getControllerGrip=function(lt){let wt=S[lt];return wt===void 0&&(wt=new xo,S[lt]=wt),wt.getGripSpace()},this.getHand=function(lt){let wt=S[lt];return wt===void 0&&(wt=new xo,S[lt]=wt),wt.getHandSpace()};function ft(lt){let wt=E.indexOf(lt.inputSource);if(wt===-1)return;let Ot=S[wt];Ot!==void 0&&(Ot.update(lt.inputSource,lt.frame,c||o),Ot.dispatchEvent({type:lt.type,data:lt.inputSource}))}function W(){r.removeEventListener("select",ft),r.removeEventListener("selectstart",ft),r.removeEventListener("selectend",ft),r.removeEventListener("squeeze",ft),r.removeEventListener("squeezestart",ft),r.removeEventListener("squeezeend",ft),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",ct);for(let lt=0;lt<S.length;lt++){let wt=E[lt];wt!==null&&(E[lt]=null,S[lt].disconnect(wt))}R=null,et=null,y.reset(),t.setRenderTarget(g),p=null,d=null,f=null,r=null,M=null,te.stop(),i.isPresenting=!1,t.setPixelRatio(L),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){s=lt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){a=lt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(lt){c=lt},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(lt){if(r=lt,r!==null){if(g=t.getRenderTarget(),r.addEventListener("select",ft),r.addEventListener("selectstart",ft),r.addEventListener("selectend",ft),r.addEventListener("squeeze",ft),r.addEventListener("squeezestart",ft),r.addEventListener("squeezeend",ft),r.addEventListener("end",W),r.addEventListener("inputsourceschange",ct),m.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(P),r.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let wt={antialias:r.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,wt),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new qi(p.framebufferWidth,p.framebufferHeight,{format:Ti,type:ys,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let wt=null,Ot=null,Jt=null;m.depth&&(Jt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=m.stencil?Fr:Xs,Ot=m.stencil?Ws:xs);let qt={colorFormat:e.RGBA8,depthFormat:Jt,scaleFactor:s};f=new XRWebGLBinding(r,e),d=f.createProjectionLayer(qt),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new qi(d.textureWidth,d.textureHeight,{format:Ti,type:ys,depthTexture:new el(d.textureWidth,d.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0});let Ht=t.properties.get(M);Ht.__ignoreDepthValues=d.ignoreDepthValues}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),te.setContext(r),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function ct(lt){for(let wt=0;wt<lt.removed.length;wt++){let Ot=lt.removed[wt],Jt=E.indexOf(Ot);Jt>=0&&(E[Jt]=null,S[Jt].disconnect(Ot))}for(let wt=0;wt<lt.added.length;wt++){let Ot=lt.added[wt],Jt=E.indexOf(Ot);if(Jt===-1){for(let Ht=0;Ht<S.length;Ht++)if(Ht>=E.length){E.push(Ot),Jt=Ht;break}else if(E[Ht]===null){E[Ht]=Ot,Jt=Ht;break}if(Jt===-1)break}let qt=S[Jt];qt&&qt.connect(Ot)}}let it=new V,pt=new V;function mt(lt,wt,Ot){it.setFromMatrixPosition(wt.matrixWorld),pt.setFromMatrixPosition(Ot.matrixWorld);let Jt=it.distanceTo(pt),qt=wt.projectionMatrix.elements,Ht=Ot.projectionMatrix.elements,he=qt[14]/(qt[10]-1),Kt=qt[14]/(qt[10]+1),G=(qt[9]+1)/qt[5],Ct=(qt[9]-1)/qt[5],dt=(qt[8]-1)/qt[0],Mt=(Ht[8]+1)/Ht[0],xt=he*dt,Bt=he*Mt,Ft=Jt/(-dt+Mt),Xt=Ft*-dt;wt.matrixWorld.decompose(lt.position,lt.quaternion,lt.scale),lt.translateX(Xt),lt.translateZ(Ft),lt.matrixWorld.compose(lt.position,lt.quaternion,lt.scale),lt.matrixWorldInverse.copy(lt.matrixWorld).invert();let me=he+Ft,z=Kt+Ft,T=xt-Xt,at=Bt+(Jt-Xt),ht=G*Kt/z*me,bt=Ct*Kt/z*me;lt.projectionMatrix.makePerspective(T,at,ht,bt,me,z),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert()}function ut(lt,wt){wt===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(wt.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(r===null)return;y.texture!==null&&(lt.near=y.depthNear,lt.far=y.depthFar),w.near=Z.near=U.near=lt.near,w.far=Z.far=U.far=lt.far,(R!==w.near||et!==w.far)&&(r.updateRenderState({depthNear:w.near,depthFar:w.far}),R=w.near,et=w.far,U.near=R,U.far=et,Z.near=R,Z.far=et,U.updateProjectionMatrix(),Z.updateProjectionMatrix(),lt.updateProjectionMatrix());let wt=lt.parent,Ot=w.cameras;ut(w,wt);for(let Jt=0;Jt<Ot.length;Jt++)ut(Ot[Jt],wt);Ot.length===2?mt(w,U,Z):w.projectionMatrix.copy(U.projectionMatrix),vt(lt,w,wt)};function vt(lt,wt,Ot){Ot===null?lt.matrix.copy(wt.matrixWorld):(lt.matrix.copy(Ot.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(wt.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(wt.projectionMatrix),lt.projectionMatrixInverse.copy(wt.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=Hc*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(lt){l=lt,d!==null&&(d.fixedFoveation=lt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=lt)},this.hasDepthSensing=function(){return y.texture!==null};let Et=null;function Vt(lt,wt){if(h=wt.getViewerPose(c||o),x=wt,h!==null){let Ot=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let Jt=!1;Ot.length!==w.cameras.length&&(w.cameras.length=0,Jt=!0);for(let Ht=0;Ht<Ot.length;Ht++){let he=Ot[Ht],Kt=null;if(p!==null)Kt=p.getViewport(he);else{let Ct=f.getViewSubImage(d,he);Kt=Ct.viewport,Ht===0&&(t.setRenderTargetTextures(M,Ct.colorTexture,d.ignoreDepthValues?void 0:Ct.depthStencilTexture),t.setRenderTarget(M))}let G=J[Ht];G===void 0&&(G=new Un,G.layers.enable(Ht),G.viewport=new $e,J[Ht]=G),G.matrix.fromArray(he.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(he.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Ht===0&&(w.matrix.copy(G.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Jt===!0&&w.cameras.push(G)}let qt=r.enabledFeatures;if(qt&&qt.includes("depth-sensing")){let Ht=f.getDepthInformation(Ot[0]);Ht&&Ht.isValid&&Ht.texture&&y.init(t,Ht,r.renderState)}}for(let Ot=0;Ot<S.length;Ot++){let Jt=E[Ot],qt=S[Ot];Jt!==null&&qt!==void 0&&qt.update(Jt,wt,c||o)}y.render(t,w),Et&&Et(lt,wt),wt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:wt}),x=null}let te=new Md;te.setAnimationLoop(Vt),this.setAnimationLoop=function(lt){Et=lt},this.dispose=function(){}}},Fs=new Jn,L_=new Ie;function D_(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,wd(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,M,S,E){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(m,g):g.isMeshToonMaterial?(s(m,g),f(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,E)):g.isMeshMatcapMaterial?(s(m,g),x(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),y(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,M,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Nn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Nn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=t.get(g),S=M.envMap,E=M.envMapRotation;if(S&&(m.envMap.value=S,Fs.copy(E),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),m.envMapRotation.value.setFromMatrix4(L_.makeRotationFromEuler(Fs)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap){m.lightMap.value=g.lightMap;let P=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=g.lightMapIntensity*P,e(g.lightMap,m.lightMapTransform)}g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),t.get(g).envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,M){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Nn&&m.clearcoatNormalScale.value.negate())),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let M=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function U_(n,t,e,i){let r={},s={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(M,S){let E=S.program;i.uniformBlockBinding(M,E)}function c(M,S){let E=r[M.id];E===void 0&&(x(M),E=h(M),r[M.id]=E,M.addEventListener("dispose",m));let P=S.program;i.updateUBOMapping(M,P);let L=t.render.frame;s[M.id]!==L&&(d(M),s[M.id]=L)}function h(M){let S=f();M.__bindingPointIndex=S;let E=n.createBuffer(),P=M.__size,L=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,P,L),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,E),E}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let S=r[M.id],E=M.uniforms,P=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let L=0,U=E.length;L<U;L++){let Z=Array.isArray(E[L])?E[L]:[E[L]];for(let J=0,w=Z.length;J<w;J++){let R=Z[J];if(p(R,L,J,P)===!0){let et=R.__offset,ft=Array.isArray(R.value)?R.value:[R.value],W=0;for(let ct=0;ct<ft.length;ct++){let it=ft[ct],pt=y(it);typeof it=="number"||typeof it=="boolean"?(R.__data[0]=it,n.bufferSubData(n.UNIFORM_BUFFER,et+W,R.__data)):it.isMatrix3?(R.__data[0]=it.elements[0],R.__data[1]=it.elements[1],R.__data[2]=it.elements[2],R.__data[3]=0,R.__data[4]=it.elements[3],R.__data[5]=it.elements[4],R.__data[6]=it.elements[5],R.__data[7]=0,R.__data[8]=it.elements[6],R.__data[9]=it.elements[7],R.__data[10]=it.elements[8],R.__data[11]=0):(it.toArray(R.__data,W),W+=pt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,et,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(M,S,E,P){let L=M.value,U=S+"_"+E;if(P[U]===void 0)return typeof L=="number"||typeof L=="boolean"?P[U]=L:P[U]=L.clone(),!0;{let Z=P[U];if(typeof L=="number"||typeof L=="boolean"){if(Z!==L)return P[U]=L,!0}else if(Z.equals(L)===!1)return Z.copy(L),!0}return!1}function x(M){let S=M.uniforms,E=0,P=16;for(let U=0,Z=S.length;U<Z;U++){let J=Array.isArray(S[U])?S[U]:[S[U]];for(let w=0,R=J.length;w<R;w++){let et=J[w],ft=Array.isArray(et.value)?et.value:[et.value];for(let W=0,ct=ft.length;W<ct;W++){let it=ft[W],pt=y(it),mt=E%P;mt!==0&&P-mt<pt.boundary&&(E+=P-mt),et.__data=new Float32Array(pt.storage/Float32Array.BYTES_PER_ELEMENT),et.__offset=E,E+=pt.storage}}}let L=E%P;return L>0&&(E+=P-L),M.__size=E,M.__cache={},this}function y(M){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function m(M){let S=M.target;S.removeEventListener("dispose",m);let E=o.indexOf(S.__bindingPointIndex);o.splice(E,1),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function g(){for(let M in r)n.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:l,update:c,dispose:g}}var Mo=class{constructor(t={}){let{canvas:e=Fm(),context:i=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let p=new Uint32Array(4),x=new Int32Array(4),y=null,m=null,g=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hn,this._useLegacyLights=!1,this.toneMapping=zi,this.toneMappingExposure=1;let S=this,E=!1,P=0,L=0,U=null,Z=-1,J=null,w=new $e,R=new $e,et=null,ft=new Te(0),W=0,ct=e.width,it=e.height,pt=1,mt=null,ut=null,vt=new $e(0,0,ct,it),Et=new $e(0,0,ct,it),Vt=!1,te=new wo,lt=!1,wt=!1,Ot=null,Jt=new Ie,qt=new _t,Ht=new V,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Kt(){return U===null?pt:1}let G=i;function Ct(C,K){for(let j=0;j<C.length;j++){let Q=C[j],tt=e.getContext(Q,K);if(tt!==null)return tt}return null}try{let C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r162"),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",q,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),G===null){let K=["webgl2","webgl","experimental-webgl"];if(S.isWebGL1Renderer===!0&&K.shift(),G=Ct(K,C),G===null)throw Ct(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&G instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),G.getShaderPrecisionFormat===void 0&&(G.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let dt,Mt,xt,Bt,Ft,Xt,me,z,T,at,ht,bt,yt,le,ie,It,Rt,ce,gt,Be,Zt,Lt,St,Tt;function oe(){dt=new $1(G),Mt=new W1(G,dt,t),dt.init(Mt),Lt=new R_(G,dt,Mt),xt=new A_(G,dt,Mt),Bt=new Q1(G),Ft=new p_,Xt=new E_(G,dt,xt,Ft,Mt,Lt,Bt),me=new Y1(S),z=new J1(S),T=new r0(G,Mt),St=new V1(G,dt,T,Mt),at=new K1(G,T,Bt,St),ht=new ix(G,at,T,Bt),gt=new nx(G,Mt,Xt),It=new X1(Ft),bt=new d_(S,me,z,dt,Mt,St,It),yt=new D_(S,Ft),le=new g_,ie=new S_(dt,Mt),ce=new G1(S,me,z,xt,ht,d,l),Rt=new T_(S,ht,Mt),Tt=new U_(G,Bt,Mt,xt),Be=new H1(G,dt,Bt,Mt),Zt=new j1(G,dt,Bt,Mt),Bt.programs=bt.programs,S.capabilities=Mt,S.extensions=dt,S.properties=Ft,S.renderLists=le,S.shadowMap=Rt,S.state=xt,S.info=Bt}oe();let ne=new rh(S,G);this.xr=ne,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let C=dt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=dt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(C){C!==void 0&&(pt=C,this.setSize(ct,it,!1))},this.getSize=function(C){return C.set(ct,it)},this.setSize=function(C,K,j=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ct=C,it=K,e.width=Math.floor(C*pt),e.height=Math.floor(K*pt),j===!0&&(e.style.width=C+"px",e.style.height=K+"px"),this.setViewport(0,0,C,K)},this.getDrawingBufferSize=function(C){return C.set(ct*pt,it*pt).floor()},this.setDrawingBufferSize=function(C,K,j){ct=C,it=K,pt=j,e.width=Math.floor(C*j),e.height=Math.floor(K*j),this.setViewport(0,0,C,K)},this.getCurrentViewport=function(C){return C.copy(w)},this.getViewport=function(C){return C.copy(vt)},this.setViewport=function(C,K,j,Q){C.isVector4?vt.set(C.x,C.y,C.z,C.w):vt.set(C,K,j,Q),xt.viewport(w.copy(vt).multiplyScalar(pt).round())},this.getScissor=function(C){return C.copy(Et)},this.setScissor=function(C,K,j,Q){C.isVector4?Et.set(C.x,C.y,C.z,C.w):Et.set(C,K,j,Q),xt.scissor(R.copy(Et).multiplyScalar(pt).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(C){xt.setScissorTest(Vt=C)},this.setOpaqueSort=function(C){mt=C},this.setTransparentSort=function(C){ut=C},this.getClearColor=function(C){return C.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor.apply(ce,arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha.apply(ce,arguments)},this.clear=function(C=!0,K=!0,j=!0){let Q=0;if(C){let tt=!1;if(U!==null){let kt=U.texture.format;tt=kt===xd||kt===gd||kt===md}if(tt){let kt=U.texture.type,Yt=kt===ys||kt===xs||kt===Lh||kt===Ws||kt===fd||kt===dd,se=ce.getClearColor(),re=ce.getClearAlpha(),ye=se.r,fe=se.g,ge=se.b;Yt?(p[0]=ye,p[1]=fe,p[2]=ge,p[3]=re,G.clearBufferuiv(G.COLOR,0,p)):(x[0]=ye,x[1]=fe,x[2]=ge,x[3]=re,G.clearBufferiv(G.COLOR,0,x))}else Q|=G.COLOR_BUFFER_BIT}K&&(Q|=G.DEPTH_BUFFER_BIT),j&&(Q|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",q,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),le.dispose(),ie.dispose(),Ft.dispose(),me.dispose(),z.dispose(),ht.dispose(),St.dispose(),Tt.dispose(),bt.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",ln),ne.removeEventListener("sessionend",Re),Ot&&(Ot.dispose(),Ot=null),cn.stop()};function jt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function q(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let C=Bt.autoReset,K=Rt.enabled,j=Rt.autoUpdate,Q=Rt.needsUpdate,tt=Rt.type;oe(),Bt.autoReset=C,Rt.enabled=K,Rt.autoUpdate=j,Rt.needsUpdate=Q,Rt.type=tt}function Ut(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function st(C){let K=C.target;K.removeEventListener("dispose",st),Pt(K)}function Pt(C){Nt(C),Ft.remove(C)}function Nt(C){let K=Ft.get(C).programs;K!==void 0&&(K.forEach(function(j){bt.releaseProgram(j)}),C.isShaderMaterial&&bt.releaseShaderCache(C))}this.renderBufferDirect=function(C,K,j,Q,tt,kt){K===null&&(K=he);let Yt=tt.isMesh&&tt.matrixWorld.determinant()<0,se=Is(C,K,j,Q,tt);xt.setMaterial(Q,Yt);let re=j.index,ye=1;if(Q.wireframe===!0){if(re=at.getWireframeAttribute(j),re===void 0)return;ye=2}let fe=j.drawRange,ge=j.attributes.position,Xe=fe.start*ye,Bn=(fe.start+fe.count)*ye;kt!==null&&(Xe=Math.max(Xe,kt.start*ye),Bn=Math.min(Bn,(kt.start+kt.count)*ye)),re!==null?(Xe=Math.max(Xe,0),Bn=Math.min(Bn,re.count)):ge!=null&&(Xe=Math.max(Xe,0),Bn=Math.min(Bn,ge.count));let ke=Bn-Xe;if(ke<0||ke===1/0)return;St.setup(tt,Q,se,j,re);let u,_=Be;if(re!==null&&(u=T.get(re),_=Zt,_.setIndex(u)),tt.isMesh)Q.wireframe===!0?(xt.setLineWidth(Q.wireframeLinewidth*Kt()),_.setMode(G.LINES)):_.setMode(G.TRIANGLES);else if(tt.isLine){let v=Q.linewidth;v===void 0&&(v=1),xt.setLineWidth(v*Kt()),tt.isLineSegments?_.setMode(G.LINES):tt.isLineLoop?_.setMode(G.LINE_LOOP):_.setMode(G.LINE_STRIP)}else tt.isPoints?_.setMode(G.POINTS):tt.isSprite&&_.setMode(G.TRIANGLES);if(tt.isBatchedMesh)_.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else if(tt.isInstancedMesh)_.renderInstances(Xe,ke,tt.count);else if(j.isInstancedBufferGeometry){let v=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,A=Math.min(j.instanceCount,v);_.renderInstances(Xe,ke,A)}else _.render(Xe,ke)};function we(C,K,j){C.transparent===!0&&C.side===Cn&&C.forceSinglePass===!1?(C.side=Nn,C.needsUpdate=!0,Ve(C,K,j),C.side=bs,C.needsUpdate=!0,Ve(C,K,j),C.side=Cn):Ve(C,K,j)}this.compile=function(C,K,j=null){j===null&&(j=C),m=ie.get(j),m.init(),M.push(m),j.traverseVisible(function(tt){tt.isLight&&tt.layers.test(K.layers)&&(m.pushLight(tt),tt.castShadow&&m.pushShadow(tt))}),C!==j&&C.traverseVisible(function(tt){tt.isLight&&tt.layers.test(K.layers)&&(m.pushLight(tt),tt.castShadow&&m.pushShadow(tt))}),m.setupLights(S._useLegacyLights);let Q=new Set;return C.traverse(function(tt){let kt=tt.material;if(kt)if(Array.isArray(kt))for(let Yt=0;Yt<kt.length;Yt++){let se=kt[Yt];we(se,j,tt),Q.add(se)}else we(kt,j,tt),Q.add(kt)}),M.pop(),m=null,Q},this.compileAsync=function(C,K,j=null){let Q=this.compile(C,K,j);return new Promise(tt=>{function kt(){if(Q.forEach(function(Yt){Ft.get(Yt).currentProgram.isReady()&&Q.delete(Yt)}),Q.size===0){tt(C);return}setTimeout(kt,10)}dt.get("KHR_parallel_shader_compile")!==null?kt():setTimeout(kt,10)})};let Le=null;function an(C){Le&&Le(C)}function ln(){cn.stop()}function Re(){cn.start()}let cn=new Md;cn.setAnimationLoop(an),typeof self<"u"&&cn.setContext(self),this.setAnimationLoop=function(C){Le=C,ne.setAnimationLoop(C),C===null?cn.stop():cn.start()},ne.addEventListener("sessionstart",ln),ne.addEventListener("sessionend",Re),this.render=function(C,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(K),K=ne.getCamera()),C.isScene===!0&&C.onBeforeRender(S,C,K,U),m=ie.get(C,M.length),m.init(),M.push(m),Jt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),te.setFromProjectionMatrix(Jt),wt=this.localClippingEnabled,lt=It.init(this.clippingPlanes,wt),y=le.get(C,g.length),y.init(),g.push(y),gn(C,K,0,S.sortObjects),y.finish(),S.sortObjects===!0&&y.sort(mt,ut),this.info.render.frame++,lt===!0&&It.beginShadows();let j=m.state.shadowsArray;if(Rt.render(j,C,K),lt===!0&&It.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1)&&ce.render(y,C),m.setupLights(S._useLegacyLights),K.isArrayCamera){let Q=K.cameras;for(let tt=0,kt=Q.length;tt<kt;tt++){let Yt=Q[tt];Qt(y,C,Yt,Yt.viewport)}}else Qt(y,C,K);U!==null&&(Xt.updateMultisampleRenderTarget(U),Xt.updateRenderTargetMipmap(U)),C.isScene===!0&&C.onAfterRender(S,C,K),St.resetDefaultState(),Z=-1,J=null,M.pop(),M.length>0?m=M[M.length-1]:m=null,g.pop(),g.length>0?y=g[g.length-1]:y=null};function gn(C,K,j,Q){if(C.visible===!1)return;if(C.layers.test(K.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(K);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||te.intersectsSprite(C)){Q&&Ht.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Jt);let Yt=ht.update(C),se=C.material;se.visible&&y.push(C,Yt,se,j,Ht.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||te.intersectsObject(C))){let Yt=ht.update(C),se=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ht.copy(C.boundingSphere.center)):(Yt.boundingSphere===null&&Yt.computeBoundingSphere(),Ht.copy(Yt.boundingSphere.center)),Ht.applyMatrix4(C.matrixWorld).applyMatrix4(Jt)),Array.isArray(se)){let re=Yt.groups;for(let ye=0,fe=re.length;ye<fe;ye++){let ge=re[ye],Xe=se[ge.materialIndex];Xe&&Xe.visible&&y.push(C,Yt,Xe,j,Ht.z,ge)}}else se.visible&&y.push(C,Yt,se,j,Ht.z,null)}}let kt=C.children;for(let Yt=0,se=kt.length;Yt<se;Yt++)gn(kt[Yt],K,j,Q)}function Qt(C,K,j,Q){let tt=C.opaque,kt=C.transmissive,Yt=C.transparent;m.setupLightsView(j),lt===!0&&It.setGlobalState(S.clippingPlanes,j),kt.length>0&&_e(tt,kt,K,j),Q&&xt.viewport(w.copy(Q)),tt.length>0&&ue(tt,K,j),kt.length>0&&ue(kt,K,j),Yt.length>0&&ue(Yt,K,j),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function _e(C,K,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;let kt=Mt.isWebGL2;Ot===null&&(Ot=new qi(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")?bo:ys,minFilter:Vs,samples:kt?4:0})),S.getDrawingBufferSize(qt),kt?Ot.setSize(qt.x,qt.y):Ot.setSize(Wc(qt.x),Wc(qt.y));let Yt=S.getRenderTarget();S.setRenderTarget(Ot),S.getClearColor(ft),W=S.getClearAlpha(),W<1&&S.setClearColor(16777215,.5),S.clear();let se=S.toneMapping;S.toneMapping=zi,ue(C,j,Q),Xt.updateMultisampleRenderTarget(Ot),Xt.updateRenderTargetMipmap(Ot);let re=!1;for(let ye=0,fe=K.length;ye<fe;ye++){let ge=K[ye],Xe=ge.object,Bn=ge.geometry,ke=ge.material,u=ge.group;if(ke.side===Cn&&Xe.layers.test(Q.layers)){let _=ke.side;ke.side=Nn,ke.needsUpdate=!0,cs(Xe,j,Q,Bn,ke,u),ke.side=_,ke.needsUpdate=!0,re=!0}}re===!0&&(Xt.updateMultisampleRenderTarget(Ot),Xt.updateRenderTargetMipmap(Ot)),S.setRenderTarget(Yt),S.setClearColor(ft,W),S.toneMapping=se}function ue(C,K,j){let Q=K.isScene===!0?K.overrideMaterial:null;for(let tt=0,kt=C.length;tt<kt;tt++){let Yt=C[tt],se=Yt.object,re=Yt.geometry,ye=Q===null?Yt.material:Q,fe=Yt.group;se.layers.test(j.layers)&&cs(se,K,j,re,ye,fe)}}function cs(C,K,j,Q,tt,kt){C.onBeforeRender(S,K,j,Q,tt,kt),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),tt.onBeforeRender(S,K,j,Q,C,kt),tt.transparent===!0&&tt.side===Cn&&tt.forceSinglePass===!1?(tt.side=Nn,tt.needsUpdate=!0,S.renderBufferDirect(j,K,Q,tt,C,kt),tt.side=bs,tt.needsUpdate=!0,S.renderBufferDirect(j,K,Q,tt,C,kt),tt.side=Cn):S.renderBufferDirect(j,K,Q,tt,C,kt),C.onAfterRender(S,K,j,Q,tt,kt)}function Ve(C,K,j){K.isScene!==!0&&(K=he);let Q=Ft.get(C),tt=m.state.lights,kt=m.state.shadowsArray,Yt=tt.state.version,se=bt.getParameters(C,tt.state,kt,K,j),re=bt.getProgramCacheKey(se),ye=Q.programs;Q.environment=C.isMeshStandardMaterial?K.environment:null,Q.fog=K.fog,Q.envMap=(C.isMeshStandardMaterial?z:me).get(C.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&C.envMap===null?K.environmentRotation:C.envMapRotation,ye===void 0&&(C.addEventListener("dispose",st),ye=new Map,Q.programs=ye);let fe=ye.get(re);if(fe!==void 0){if(Q.currentProgram===fe&&Q.lightsStateVersion===Yt)return bi(C,se),fe}else se.uniforms=bt.getUniforms(C),C.onBuild(j,se,S),C.onBeforeCompile(se,S),fe=bt.acquireProgram(se,re),ye.set(re,fe),Q.uniforms=se.uniforms;let ge=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ge.clippingPlanes=It.uniform),bi(C,se),Q.needsLights=Pe(C),Q.lightsStateVersion=Yt,Q.needsLights&&(ge.ambientLightColor.value=tt.state.ambient,ge.lightProbe.value=tt.state.probe,ge.directionalLights.value=tt.state.directional,ge.directionalLightShadows.value=tt.state.directionalShadow,ge.spotLights.value=tt.state.spot,ge.spotLightShadows.value=tt.state.spotShadow,ge.rectAreaLights.value=tt.state.rectArea,ge.ltc_1.value=tt.state.rectAreaLTC1,ge.ltc_2.value=tt.state.rectAreaLTC2,ge.pointLights.value=tt.state.point,ge.pointLightShadows.value=tt.state.pointShadow,ge.hemisphereLights.value=tt.state.hemi,ge.directionalShadowMap.value=tt.state.directionalShadowMap,ge.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,ge.spotShadowMap.value=tt.state.spotShadowMap,ge.spotLightMatrix.value=tt.state.spotLightMatrix,ge.spotLightMap.value=tt.state.spotLightMap,ge.pointShadowMap.value=tt.state.pointShadowMap,ge.pointShadowMatrix.value=tt.state.pointShadowMatrix),Q.currentProgram=fe,Q.uniformsList=null,fe}function aa(C){if(C.uniformsList===null){let K=C.currentProgram.getUniforms();C.uniformsList=zr.seqWithValue(K.seq,C.uniforms)}return C.uniformsList}function bi(C,K){let j=Ft.get(C);j.outputColorSpace=K.outputColorSpace,j.batching=K.batching,j.instancing=K.instancing,j.instancingColor=K.instancingColor,j.instancingMorph=K.instancingMorph,j.skinning=K.skinning,j.morphTargets=K.morphTargets,j.morphNormals=K.morphNormals,j.morphColors=K.morphColors,j.morphTargetsCount=K.morphTargetsCount,j.numClippingPlanes=K.numClippingPlanes,j.numIntersection=K.numClipIntersection,j.vertexAlphas=K.vertexAlphas,j.vertexTangents=K.vertexTangents,j.toneMapping=K.toneMapping}function Is(C,K,j,Q,tt){K.isScene!==!0&&(K=he),Xt.resetTextureUnits();let kt=K.fog,Yt=Q.isMeshStandardMaterial?K.environment:null,se=U===null?S.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ms,re=(Q.isMeshStandardMaterial?z:me).get(Q.envMap||Yt),ye=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,fe=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),ge=!!j.morphAttributes.position,Xe=!!j.morphAttributes.normal,Bn=!!j.morphAttributes.color,ke=zi;Q.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(ke=S.toneMapping);let u=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,_=u!==void 0?u.length:0,v=Ft.get(Q),A=m.state.lights;if(lt===!0&&(wt===!0||C!==J)){let F=C===J&&Q.id===Z;It.setState(Q,C,F)}let b=!1;Q.version===v.__version?(v.needsLights&&v.lightsStateVersion!==A.state.version||v.outputColorSpace!==se||tt.isBatchedMesh&&v.batching===!1||!tt.isBatchedMesh&&v.batching===!0||tt.isInstancedMesh&&v.instancing===!1||!tt.isInstancedMesh&&v.instancing===!0||tt.isSkinnedMesh&&v.skinning===!1||!tt.isSkinnedMesh&&v.skinning===!0||tt.isInstancedMesh&&v.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&v.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&v.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&v.instancingMorph===!1&&tt.morphTexture!==null||v.envMap!==re||Q.fog===!0&&v.fog!==kt||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==It.numPlanes||v.numIntersection!==It.numIntersection)||v.vertexAlphas!==ye||v.vertexTangents!==fe||v.morphTargets!==ge||v.morphNormals!==Xe||v.morphColors!==Bn||v.toneMapping!==ke||Mt.isWebGL2===!0&&v.morphTargetsCount!==_)&&(b=!0):(b=!0,v.__version=Q.version);let I=v.currentProgram;b===!0&&(I=Ve(Q,K,tt));let N=!1,B=!1,X=!1,Y=I.getUniforms(),O=v.uniforms;if(xt.useProgram(I.program)&&(N=!0,B=!0,X=!0),Q.id!==Z&&(Z=Q.id,B=!0),N||J!==C){Y.setValue(G,"projectionMatrix",C.projectionMatrix),Y.setValue(G,"viewMatrix",C.matrixWorldInverse);let F=Y.map.cameraPosition;F!==void 0&&F.setValue(G,Ht.setFromMatrixPosition(C.matrixWorld)),Mt.logarithmicDepthBuffer&&Y.setValue(G,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Y.setValue(G,"isOrthographic",C.isOrthographicCamera===!0),J!==C&&(J=C,B=!0,X=!0)}if(tt.isSkinnedMesh){Y.setOptional(G,tt,"bindMatrix"),Y.setOptional(G,tt,"bindMatrixInverse");let F=tt.skeleton;F&&(Mt.floatVertexTextures?(F.boneTexture===null&&F.computeBoneTexture(),Y.setValue(G,"boneTexture",F.boneTexture,Xt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}tt.isBatchedMesh&&(Y.setOptional(G,tt,"batchingTexture"),Y.setValue(G,"batchingTexture",tt._matricesTexture,Xt));let D=j.morphAttributes;if((D.position!==void 0||D.normal!==void 0||D.color!==void 0&&Mt.isWebGL2===!0)&&gt.update(tt,j,I),(B||v.receiveShadow!==tt.receiveShadow)&&(v.receiveShadow=tt.receiveShadow,Y.setValue(G,"receiveShadow",tt.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(O.envMap.value=re,O.flipEnvMap.value=re.isCubeTexture&&re.isRenderTargetTexture===!1?-1:1),B&&(Y.setValue(G,"toneMappingExposure",S.toneMappingExposure),v.needsLights&&qn(O,X),kt&&Q.fog===!0&&yt.refreshFogUniforms(O,kt),yt.refreshMaterialUniforms(O,Q,pt,it,Ot),zr.upload(G,aa(v),O,Xt)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(zr.upload(G,aa(v),O,Xt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Y.setValue(G,"center",tt.center),Y.setValue(G,"modelViewMatrix",tt.modelViewMatrix),Y.setValue(G,"normalMatrix",tt.normalMatrix),Y.setValue(G,"modelMatrix",tt.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let F=Q.uniformsGroups;for(let H=0,k=F.length;H<k;H++)if(Mt.isWebGL2){let $=F[H];Tt.update($,I),Tt.bind($,I)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return I}function qn(C,K){C.ambientLightColor.needsUpdate=K,C.lightProbe.needsUpdate=K,C.directionalLights.needsUpdate=K,C.directionalLightShadows.needsUpdate=K,C.pointLights.needsUpdate=K,C.pointLightShadows.needsUpdate=K,C.spotLights.needsUpdate=K,C.spotLightShadows.needsUpdate=K,C.rectAreaLights.needsUpdate=K,C.hemisphereLights.needsUpdate=K}function Pe(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(C,K,j){Ft.get(C.texture).__webglTexture=K,Ft.get(C.depthTexture).__webglTexture=j;let Q=Ft.get(C);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=j===void 0,Q.__autoAllocateDepthBuffer||dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,K){let j=Ft.get(C);j.__webglFramebuffer=K,j.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(C,K=0,j=0){U=C,P=K,L=j;let Q=!0,tt=null,kt=!1,Yt=!1;if(C){let re=Ft.get(C);re.__useDefaultFramebuffer!==void 0?(xt.bindFramebuffer(G.FRAMEBUFFER,null),Q=!1):re.__webglFramebuffer===void 0?Xt.setupRenderTarget(C):re.__hasExternalTextures&&Xt.rebindTextures(C,Ft.get(C.texture).__webglTexture,Ft.get(C.depthTexture).__webglTexture);let ye=C.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(Yt=!0);let fe=Ft.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(fe[K])?tt=fe[K][j]:tt=fe[K],kt=!0):Mt.isWebGL2&&C.samples>0&&Xt.useMultisampledRTT(C)===!1?tt=Ft.get(C).__webglMultisampledFramebuffer:Array.isArray(fe)?tt=fe[j]:tt=fe,w.copy(C.viewport),R.copy(C.scissor),et=C.scissorTest}else w.copy(vt).multiplyScalar(pt).floor(),R.copy(Et).multiplyScalar(pt).floor(),et=Vt;if(xt.bindFramebuffer(G.FRAMEBUFFER,tt)&&Mt.drawBuffers&&Q&&xt.drawBuffers(C,tt),xt.viewport(w),xt.scissor(R),xt.setScissorTest(et),kt){let re=Ft.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+K,re.__webglTexture,j)}else if(Yt){let re=Ft.get(C.texture),ye=K||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,re.__webglTexture,j||0,ye)}Z=-1},this.readRenderTargetPixels=function(C,K,j,Q,tt,kt,Yt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let se=Ft.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Yt!==void 0&&(se=se[Yt]),se){xt.bindFramebuffer(G.FRAMEBUFFER,se);try{let re=C.texture,ye=re.format,fe=re.type;if(ye!==Ti&&Lt.convert(ye)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ge=fe===bo&&(dt.has("EXT_color_buffer_half_float")||Mt.isWebGL2&&dt.has("EXT_color_buffer_float"));if(fe!==ys&&Lt.convert(fe)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_TYPE)&&!(fe===Di&&(Mt.isWebGL2||dt.has("OES_texture_float")||dt.has("WEBGL_color_buffer_float")))&&!ge){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=C.width-Q&&j>=0&&j<=C.height-tt&&G.readPixels(K,j,Q,tt,Lt.convert(ye),Lt.convert(fe),kt)}finally{let re=U!==null?Ft.get(U).__webglFramebuffer:null;xt.bindFramebuffer(G.FRAMEBUFFER,re)}}},this.copyFramebufferToTexture=function(C,K,j=0){let Q=Math.pow(2,-j),tt=Math.floor(K.image.width*Q),kt=Math.floor(K.image.height*Q);Xt.setTexture2D(K,0),G.copyTexSubImage2D(G.TEXTURE_2D,j,0,0,C.x,C.y,tt,kt),xt.unbindTexture()},this.copyTextureToTexture=function(C,K,j,Q=0){let tt=K.image.width,kt=K.image.height,Yt=Lt.convert(j.format),se=Lt.convert(j.type);Xt.setTexture2D(j,0),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,j.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,j.unpackAlignment),K.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Q,C.x,C.y,tt,kt,Yt,se,K.image.data):K.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Q,C.x,C.y,K.mipmaps[0].width,K.mipmaps[0].height,Yt,K.mipmaps[0].data):G.texSubImage2D(G.TEXTURE_2D,Q,C.x,C.y,Yt,se,K.image),Q===0&&j.generateMipmaps&&G.generateMipmap(G.TEXTURE_2D),xt.unbindTexture()},this.copyTextureToTexture3D=function(C,K,j,Q,tt=0){if(S.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let kt=Math.round(C.max.x-C.min.x),Yt=Math.round(C.max.y-C.min.y),se=C.max.z-C.min.z+1,re=Lt.convert(Q.format),ye=Lt.convert(Q.type),fe;if(Q.isData3DTexture)Xt.setTexture3D(Q,0),fe=G.TEXTURE_3D;else if(Q.isDataArrayTexture||Q.isCompressedArrayTexture)Xt.setTexture2DArray(Q,0),fe=G.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Q.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,Q.unpackAlignment);let ge=G.getParameter(G.UNPACK_ROW_LENGTH),Xe=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Bn=G.getParameter(G.UNPACK_SKIP_PIXELS),ke=G.getParameter(G.UNPACK_SKIP_ROWS),u=G.getParameter(G.UNPACK_SKIP_IMAGES),_=j.isCompressedTexture?j.mipmaps[tt]:j.image;G.pixelStorei(G.UNPACK_ROW_LENGTH,_.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,_.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,C.min.x),G.pixelStorei(G.UNPACK_SKIP_ROWS,C.min.y),G.pixelStorei(G.UNPACK_SKIP_IMAGES,C.min.z),j.isDataTexture||j.isData3DTexture?G.texSubImage3D(fe,tt,K.x,K.y,K.z,kt,Yt,se,re,ye,_.data):Q.isCompressedArrayTexture?G.compressedTexSubImage3D(fe,tt,K.x,K.y,K.z,kt,Yt,se,re,_.data):G.texSubImage3D(fe,tt,K.x,K.y,K.z,kt,Yt,se,re,ye,_),G.pixelStorei(G.UNPACK_ROW_LENGTH,ge),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Xe),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Bn),G.pixelStorei(G.UNPACK_SKIP_ROWS,ke),G.pixelStorei(G.UNPACK_SKIP_IMAGES,u),tt===0&&Q.generateMipmaps&&G.generateMipmap(fe),xt.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?Xt.setTextureCube(C,0):C.isData3DTexture?Xt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Xt.setTexture2DArray(C,0):Xt.setTexture2D(C,0),xt.unbindTexture()},this.resetState=function(){P=0,L=0,U=null,xt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Uh?"display-p3":"srgb",e.unpackColorSpace=Oe.workingColorSpace===_l?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},oh=class extends Mo{};oh.prototype.isWebGL1Renderer=!0;var nl=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Te(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},il=class extends Fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}},sl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Gc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Yi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return bd("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Gn=new V,To=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix4(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.applyNormalMatrix(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.transformDirection(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Ui(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ne(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ui(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ui(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ui(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ui(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),r=Ne(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),r=Ne(r,this.array),s=Ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new On(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},kr=class extends Ji{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Tr,ho=new V,Ar=new V,Er=new V,Rr=new _t,uo=new _t,Pd=new Ie,Ca=new V,fo=new V,Pa=new V,Kf=new _t,Pc=new _t,jf=new _t,Ao=class extends Fn{constructor(t=new kr){if(super(),this.isSprite=!0,this.type="Sprite",Tr===void 0){Tr=new Ke;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new sl(e,5);Tr.setIndex([0,1,2,0,2,3]),Tr.setAttribute("position",new To(i,3,0,!1)),Tr.setAttribute("uv",new To(i,2,3,!1))}this.geometry=Tr,this.material=t,this.center=new _t(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ar.setFromMatrixScale(this.matrixWorld),Pd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Er.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ar.multiplyScalar(-Er.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Ia(Ca.set(-.5,-.5,0),Er,o,Ar,r,s),Ia(fo.set(.5,-.5,0),Er,o,Ar,r,s),Ia(Pa.set(.5,.5,0),Er,o,Ar,r,s),Kf.set(0,0),Pc.set(1,0),jf.set(1,1);let a=t.ray.intersectTriangle(Ca,fo,Pa,!1,ho);if(a===null&&(Ia(fo.set(-.5,.5,0),Er,o,Ar,r,s),Pc.set(0,1),a=t.ray.intersectTriangle(Ca,Pa,fo,!1,ho),a===null))return;let l=t.ray.origin.distanceTo(ho);l<t.near||l>t.far||e.push({distance:l,point:ho.clone(),uv:Hs.getInterpolation(ho,Ca,fo,Pa,Kf,Pc,jf,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ia(n,t,e,i,r,s){Rr.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(uo.x=s*Rr.x-r*Rr.y,uo.y=r*Rr.x+s*Rr.y):uo.copy(Rr),n.copy(t),n.x+=uo.x,n.y+=uo.y,n.applyMatrix4(Pd)}var ah=class extends Zn{constructor(t=null,e=1,i=1,r,s,o,a,l,c=En,h=En,f,d){super(null,o,a,l,c,h,r,s,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Eo=class extends On{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cr=new Ie,Qf=new Ie,La=[],td=new Zi,z_=new Ie,po=new Ge,mo=new Ys,rl=class extends Ge{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Eo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,z_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cr),td.copy(t.boundingBox).applyMatrix4(Cr),this.boundingBox.union(td)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ys),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cr),mo.copy(t.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(mo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(po.geometry=this.geometry,po.material=this.material,po.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mo.copy(this.boundingSphere),mo.applyMatrix4(i),t.ray.intersectsSphere(mo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Cr),Qf.multiplyMatrices(i,Cr),po.matrixWorld=Qf,po.raycast(t,La);for(let o=0,a=La.length;o<a;o++){let l=La[o];l.instanceId=s,l.object=this,e.push(l)}La.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Eo(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ah(new Float32Array(r*this.count),r,this.count,pd,Di));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ii=class extends Zn{constructor(t,e,i,r,s,o,a,l,c){super(t,e,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),r=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let h=i[r],d=i[r+1]-h,p=(o-h)/d;return(r+p)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new _t:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new V,r=[],s=[],o=[],a=new V,l=new Ie;for(let p=0;p<=t;p++){let x=p/t;r[p]=this.getTangentAt(x,new V)}s[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Rn(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,x))}o[p].crossVectors(r[p],s[p])}if(e===!0){let p=Math.acos(Rn(s[0].dot(s[t]),-1,1));p/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(p=-p);for(let x=1;x<=t;x++)s[x].applyMatrix4(l.makeRotationAxis(r[x],p*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ro=class extends pi{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new _t){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*f+this.aX,c=d*f+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},lh=class extends Ro{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Nh(){let n=0,t=0,e=0,i=0;function r(s,o,a,l){n=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,f){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,p*=h,r(o,a,d,p)},calc:function(s){let o=s*s,a=o*s;return n+t*s+e*o+i*a}}}var Da=new V,Ic=new Nh,Lc=new Nh,Dc=new Nh,ch=class extends pi{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new V){let i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(Da.subVectors(r[0],r[1]).add(r[0]),c=Da);let f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Da.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Da),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);y<1e-4&&(y=1),x<1e-4&&(x=y),m<1e-4&&(m=y),Ic.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,x,y,m),Lc.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,x,y,m),Dc.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,x,y,m)}else this.curveType==="catmullrom"&&(Ic.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Lc.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Dc.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return i.set(Ic.calc(l),Lc.calc(l),Dc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new V().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ed(n,t,e,i,r){let s=(i-t)*.5,o=(r-e)*.5,a=n*n,l=n*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*n+e}function N_(n,t){let e=1-n;return e*e*t}function O_(n,t){return 2*(1-n)*n*t}function F_(n,t){return n*n*t}function _o(n,t,e,i){return N_(n,t)+O_(n,e)+F_(n,i)}function B_(n,t){let e=1-n;return e*e*e*t}function k_(n,t){let e=1-n;return 3*e*e*n*t}function G_(n,t){return 3*(1-n)*n*n*t}function V_(n,t){return n*n*n*t}function yo(n,t,e,i,r){return B_(n,t)+k_(n,e)+G_(n,i)+V_(n,r)}var ol=class extends pi{constructor(t=new _t,e=new _t,i=new _t,r=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new _t){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(yo(t,r.x,s.x,o.x,a.x),yo(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hh=class extends pi{constructor(t=new V,e=new V,i=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new V){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(yo(t,r.x,s.x,o.x,a.x),yo(t,r.y,s.y,o.y,a.y),yo(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},al=class extends pi{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uh=class extends pi{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ll=class extends pi{constructor(t=new _t,e=new _t,i=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new _t){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(_o(t,r.x,s.x,o.x),_o(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fh=class extends pi{constructor(t=new V,e=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new V){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(_o(t,r.x,s.x,o.x),_o(t,r.y,s.y,o.y),_o(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cl=class extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(ed(a,l.x,c.x,h.x,f.x),ed(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new _t().fromArray(r))}return this}},dh=Object.freeze({__proto__:null,ArcCurve:lh,CatmullRomCurve3:ch,CubicBezierCurve:ol,CubicBezierCurve3:hh,EllipseCurve:Ro,LineCurve:al,LineCurve3:uh,QuadraticBezierCurve:ll,QuadraticBezierCurve3:fh,SplineCurve:cl}),ph=class extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new dh[r.type]().fromJSON(r))}return this}},qs=class extends ph{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new al(this.currentPoint.clone(),new _t(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let s=new ll(this.currentPoint.clone(),new _t(t,e),new _t(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){let a=new ol(this.currentPoint.clone(),new _t(t,e),new _t(i,r),new _t(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new cl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,r,s,o,a,l),this}absellipse(t,e,i,r,s,o,a,l){let c=new Ro(t,e,i,r,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Gr=class n extends Ke{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=Rn(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/e,f=new V,d=new _t,p=new V,x=new V,y=new V,m=0,g=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,p.x=g*1,p.y=-m,p.z=g*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:m=t[M+1].x-t[M].x,g=t[M+1].y-t[M].y,p.x=g*1,p.y=-m,p.z=g*0,x.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(x)}for(let M=0;M<=e;M++){let S=i+M*h*r,E=Math.sin(S),P=Math.cos(S);for(let L=0;L<=t.length-1;L++){f.x=t[L].x*E,f.y=t[L].y,f.z=t[L].x*P,o.push(f.x,f.y,f.z),d.x=M/e,d.y=L/(t.length-1),a.push(d.x,d.y);let U=l[3*L+0]*E,Z=l[3*L+1],J=l[3*L+0]*P;c.push(U,Z,J)}}for(let M=0;M<e;M++)for(let S=0;S<t.length-1;S++){let E=S+M*t.length,P=E,L=E+t.length,U=E+t.length+1,Z=E+1;s.push(P,L,Z),s.push(U,Z,L)}this.setIndex(s),this.setAttribute("position",new ve(o,3)),this.setAttribute("uv",new ve(a,2)),this.setAttribute("normal",new ve(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},hl=class n extends Gr{constructor(t=1,e=1,i=4,r=8){let s=new qs;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:r}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},Vr=class n extends Ke{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new V,h=new _t;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let p=i+f/e*r;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new ve(o,3)),this.setAttribute("normal",new ve(a,3)),this.setAttribute("uv",new ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},He=class n extends Ke{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],d=[],p=[],x=0,y=[],m=i/2,g=0;M(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ve(f,3)),this.setAttribute("normal",new ve(d,3)),this.setAttribute("uv",new ve(p,2));function M(){let E=new V,P=new V,L=0,U=(e-t)/i;for(let Z=0;Z<=s;Z++){let J=[],w=Z/s,R=w*(e-t)+t;for(let et=0;et<=r;et++){let ft=et/r,W=ft*l+a,ct=Math.sin(W),it=Math.cos(W);P.x=R*ct,P.y=-w*i+m,P.z=R*it,f.push(P.x,P.y,P.z),E.set(ct,U,it).normalize(),d.push(E.x,E.y,E.z),p.push(ft,1-w),J.push(x++)}y.push(J)}for(let Z=0;Z<r;Z++)for(let J=0;J<s;J++){let w=y[J][Z],R=y[J+1][Z],et=y[J+1][Z+1],ft=y[J][Z+1];h.push(w,R,ft),h.push(R,et,ft),L+=6}c.addGroup(g,L,0),g+=L}function S(E){let P=x,L=new _t,U=new V,Z=0,J=E===!0?t:e,w=E===!0?1:-1;for(let et=1;et<=r;et++)f.push(0,m*w,0),d.push(0,w,0),p.push(.5,.5),x++;let R=x;for(let et=0;et<=r;et++){let W=et/r*l+a,ct=Math.cos(W),it=Math.sin(W);U.x=J*it,U.y=m*w,U.z=J*ct,f.push(U.x,U.y,U.z),d.push(0,w,0),L.x=ct*.5+.5,L.y=it*.5*w+.5,p.push(L.x,L.y),x++}for(let et=0;et<r;et++){let ft=P+et,W=R+et;E===!0?h.push(W,W+1,ft):h.push(W+1,W,ft),Z+=3}c.addGroup(g,Z,E===!0?1:2),g+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$i=class n extends He{constructor(t=1,e=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mh=class n extends Ke{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new ve(s,3)),this.setAttribute("normal",new ve(s.slice(),3)),this.setAttribute("uv",new ve(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let S=new V,E=new V,P=new V;for(let L=0;L<e.length;L+=3)p(e[L+0],S),p(e[L+1],E),p(e[L+2],P),l(S,E,P,M)}function l(M,S,E,P){let L=P+1,U=[];for(let Z=0;Z<=L;Z++){U[Z]=[];let J=M.clone().lerp(E,Z/L),w=S.clone().lerp(E,Z/L),R=L-Z;for(let et=0;et<=R;et++)et===0&&Z===L?U[Z][et]=J:U[Z][et]=J.clone().lerp(w,et/R)}for(let Z=0;Z<L;Z++)for(let J=0;J<2*(L-Z)-1;J++){let w=Math.floor(J/2);J%2===0?(d(U[Z][w+1]),d(U[Z+1][w]),d(U[Z][w])):(d(U[Z][w+1]),d(U[Z+1][w+1]),d(U[Z+1][w]))}}function c(M){let S=new V;for(let E=0;E<s.length;E+=3)S.x=s[E+0],S.y=s[E+1],S.z=s[E+2],S.normalize().multiplyScalar(M),s[E+0]=S.x,s[E+1]=S.y,s[E+2]=S.z}function h(){let M=new V;for(let S=0;S<s.length;S+=3){M.x=s[S+0],M.y=s[S+1],M.z=s[S+2];let E=m(M)/2/Math.PI+.5,P=g(M)/Math.PI+.5;o.push(E,1-P)}x(),f()}function f(){for(let M=0;M<o.length;M+=6){let S=o[M+0],E=o[M+2],P=o[M+4],L=Math.max(S,E,P),U=Math.min(S,E,P);L>.9&&U<.1&&(S<.2&&(o[M+0]+=1),E<.2&&(o[M+2]+=1),P<.2&&(o[M+4]+=1))}}function d(M){s.push(M.x,M.y,M.z)}function p(M,S){let E=M*3;S.x=t[E+0],S.y=t[E+1],S.z=t[E+2]}function x(){let M=new V,S=new V,E=new V,P=new V,L=new _t,U=new _t,Z=new _t;for(let J=0,w=0;J<s.length;J+=9,w+=6){M.set(s[J+0],s[J+1],s[J+2]),S.set(s[J+3],s[J+4],s[J+5]),E.set(s[J+6],s[J+7],s[J+8]),L.set(o[w+0],o[w+1]),U.set(o[w+2],o[w+3]),Z.set(o[w+4],o[w+5]),P.copy(M).add(S).add(E).divideScalar(3);let R=m(P);y(L,w+0,M,R),y(U,w+2,S,R),y(Z,w+4,E,R)}}function y(M,S,E,P){P<0&&M.x===1&&(o[S]=M.x-1),E.x===0&&E.z===0&&(o[S]=P/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Ki=class extends qs{constructor(t){super(t),this.uuid=Yi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new qs().fromJSON(r))}return this}},H_={triangulate:function(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,s=Id(n,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,f,d,p;if(i&&(s=Z_(n,t,s,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let x=e;x<r;x+=e)f=n[x],d=n[x+1],f<a&&(a=f),d<l&&(l=d),f>c&&(c=f),d>h&&(h=d);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return Co(s,o,e,a,l,p,0),o}};function Id(n,t,e,i,r){let s,o;if(r===ry(n,t,e,i)>0)for(s=t;s<e;s+=i)o=nd(s,n[s],n[s+1],o);else for(s=e-i;s>=t;s-=i)o=nd(s,n[s],n[s+1],o);return o&&vl(o,o.next)&&(Io(o),o=o.next),o}function Zs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(vl(e,e.next)||nn(e.prev,e,e.next)===0)){if(Io(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Co(n,t,e,i,r,s,o){if(!n)return;!o&&s&&Q_(n,i,r,s);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,s?X_(n,i,r,s):W_(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Io(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Y_(Zs(n),t,e),Co(n,t,e,i,r,s,2)):o===2&&q_(n,t,e,i,r,s):Co(Zs(n),t,e,i,r,s,1);break}}}function W_(n){let t=n.prev,e=n,i=n.next;if(nn(t,e,i)>=0)return!1;let r=t.x,s=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=r<s?r<o?r:o:s<o?s:o,f=a<l?a<c?a:c:l<c?l:c,d=r>s?r>o?r:o:s>o?s:o,p=a>l?a>c?a:c:l>c?l:c,x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=d&&x.y>=f&&x.y<=p&&Lr(r,a,s,l,o,c,x.x,x.y)&&nn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function X_(n,t,e,i){let r=n.prev,s=n,o=n.next;if(nn(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,h=r.y,f=s.y,d=o.y,p=a<l?a<c?a:c:l<c?l:c,x=h<f?h<d?h:d:f<d?f:d,y=a>l?a>c?a:c:l>c?l:c,m=h>f?h>d?h:d:f>d?f:d,g=gh(p,x,t,e,i),M=gh(y,m,t,e,i),S=n.prevZ,E=n.nextZ;for(;S&&S.z>=g&&E&&E.z<=M;){if(S.x>=p&&S.x<=y&&S.y>=x&&S.y<=m&&S!==r&&S!==o&&Lr(a,h,l,f,c,d,S.x,S.y)&&nn(S.prev,S,S.next)>=0||(S=S.prevZ,E.x>=p&&E.x<=y&&E.y>=x&&E.y<=m&&E!==r&&E!==o&&Lr(a,h,l,f,c,d,E.x,E.y)&&nn(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;S&&S.z>=g;){if(S.x>=p&&S.x<=y&&S.y>=x&&S.y<=m&&S!==r&&S!==o&&Lr(a,h,l,f,c,d,S.x,S.y)&&nn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;E&&E.z<=M;){if(E.x>=p&&E.x<=y&&E.y>=x&&E.y<=m&&E!==r&&E!==o&&Lr(a,h,l,f,c,d,E.x,E.y)&&nn(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Y_(n,t,e){let i=n;do{let r=i.prev,s=i.next.next;!vl(r,s)&&Ld(r,i,i.next,s)&&Po(r,s)&&Po(s,r)&&(t.push(r.i/e|0),t.push(i.i/e|0),t.push(s.i/e|0),Io(i),Io(i.next),i=n=s),i=i.next}while(i!==n);return Zs(i)}function q_(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ny(o,a)){let l=Dd(o,a);o=Zs(o,o.next),l=Zs(l,l.next),Co(o,t,e,i,r,s,0),Co(l,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Z_(n,t,e,i){let r=[],s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*i,l=s<o-1?t[s+1]*i:n.length,c=Id(n,a,l,i,!1),c===c.next&&(c.steiner=!0),r.push(ey(c));for(r.sort(J_),s=0;s<r.length;s++)e=$_(r[s],e);return e}function J_(n,t){return n.x-t.x}function $_(n,t){let e=K_(n,t);if(!e)return t;let i=Dd(e,n);return Zs(i,i.next),Zs(e,e.next)}function K_(n,t){let e=t,i=-1/0,r,s=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=s&&d>i&&(i=d,r=e.x<e.next.x?e:e.next,d===s))return r}e=e.next}while(e!==t);if(!r)return null;let a=r,l=r.x,c=r.y,h=1/0,f;e=r;do s>=e.x&&e.x>=l&&s!==e.x&&Lr(o<c?s:i,o,l,c,o<c?i:s,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(s-e.x),Po(e,n)&&(f<h||f===h&&(e.x>r.x||e.x===r.x&&j_(r,e)))&&(r=e,h=f)),e=e.next;while(e!==a);return r}function j_(n,t){return nn(n.prev,n,t.prev)<0&&nn(t.next,n,n.next)<0}function Q_(n,t,e,i){let r=n;do r.z===0&&(r.z=gh(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,ty(r)}function ty(n){let t,e,i,r,s,o,a,l,c=1;do{for(e=n,n=null,s=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(r=e,e=e.nextZ,a--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;e=i}s.nextZ=null,c*=2}while(o>1);return n}function gh(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function ey(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Lr(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function ny(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!iy(n,t)&&(Po(n,t)&&Po(t,n)&&sy(n,t)&&(nn(n.prev,n,t.prev)||nn(n,t.prev,t))||vl(n,t)&&nn(n.prev,n,n.next)>0&&nn(t.prev,t,t.next)>0)}function nn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function vl(n,t){return n.x===t.x&&n.y===t.y}function Ld(n,t,e,i){let r=za(nn(n,t,e)),s=za(nn(n,t,i)),o=za(nn(e,i,n)),a=za(nn(e,i,t));return!!(r!==s&&o!==a||r===0&&Ua(n,e,t)||s===0&&Ua(n,i,t)||o===0&&Ua(e,n,i)||a===0&&Ua(e,t,i))}function Ua(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function za(n){return n>0?1:n<0?-1:0}function iy(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Ld(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Po(n,t){return nn(n.prev,n,n.next)<0?nn(n,t,n.next)>=0&&nn(n,n.prev,t)>=0:nn(n,t,n.prev)<0||nn(n,n.next,t)<0}function sy(n,t){let e=n,i=!1,r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Dd(n,t){let e=new xh(n.i,n.x,n.y),i=new xh(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function nd(n,t,e,i){let r=new xh(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Io(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function xh(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ry(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var vs=class n{static area(t){let e=t.length,i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],s=[];id(t),sd(i,t);let o=t.length;e.forEach(id);for(let l=0;l<e.length;l++)r.push(o),o+=e[l].length,sd(i,e[l]);let a=H_.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function id(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function sd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Hr=class n extends Ke{constructor(t=new Ki([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ve(r,3)),this.setAttribute("uv",new ve(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:oy,S,E=!1,P,L,U,Z;g&&(S=g.getSpacedPoints(h),E=!0,d=!1,P=g.computeFrenetFrames(h,!1),L=new V,U=new V,Z=new V),d||(m=0,p=0,x=0,y=0);let J=a.extractPoints(c),w=J.shape,R=J.holes;if(!vs.isClockWise(w)){w=w.reverse();for(let G=0,Ct=R.length;G<Ct;G++){let dt=R[G];vs.isClockWise(dt)&&(R[G]=dt.reverse())}}let ft=vs.triangulateShape(w,R),W=w;for(let G=0,Ct=R.length;G<Ct;G++){let dt=R[G];w=w.concat(dt)}function ct(G,Ct,dt){return Ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(Ct,dt)}let it=w.length,pt=ft.length;function mt(G,Ct,dt){let Mt,xt,Bt,Ft=G.x-Ct.x,Xt=G.y-Ct.y,me=dt.x-G.x,z=dt.y-G.y,T=Ft*Ft+Xt*Xt,at=Ft*z-Xt*me;if(Math.abs(at)>Number.EPSILON){let ht=Math.sqrt(T),bt=Math.sqrt(me*me+z*z),yt=Ct.x-Xt/ht,le=Ct.y+Ft/ht,ie=dt.x-z/bt,It=dt.y+me/bt,Rt=((ie-yt)*z-(It-le)*me)/(Ft*z-Xt*me);Mt=yt+Ft*Rt-G.x,xt=le+Xt*Rt-G.y;let ce=Mt*Mt+xt*xt;if(ce<=2)return new _t(Mt,xt);Bt=Math.sqrt(ce/2)}else{let ht=!1;Ft>Number.EPSILON?me>Number.EPSILON&&(ht=!0):Ft<-Number.EPSILON?me<-Number.EPSILON&&(ht=!0):Math.sign(Xt)===Math.sign(z)&&(ht=!0),ht?(Mt=-Xt,xt=Ft,Bt=Math.sqrt(T)):(Mt=Ft,xt=Xt,Bt=Math.sqrt(T/2))}return new _t(Mt/Bt,xt/Bt)}let ut=[];for(let G=0,Ct=W.length,dt=Ct-1,Mt=G+1;G<Ct;G++,dt++,Mt++)dt===Ct&&(dt=0),Mt===Ct&&(Mt=0),ut[G]=mt(W[G],W[dt],W[Mt]);let vt=[],Et,Vt=ut.concat();for(let G=0,Ct=R.length;G<Ct;G++){let dt=R[G];Et=[];for(let Mt=0,xt=dt.length,Bt=xt-1,Ft=Mt+1;Mt<xt;Mt++,Bt++,Ft++)Bt===xt&&(Bt=0),Ft===xt&&(Ft=0),Et[Mt]=mt(dt[Mt],dt[Bt],dt[Ft]);vt.push(Et),Vt=Vt.concat(Et)}for(let G=0;G<m;G++){let Ct=G/m,dt=p*Math.cos(Ct*Math.PI/2),Mt=x*Math.sin(Ct*Math.PI/2)+y;for(let xt=0,Bt=W.length;xt<Bt;xt++){let Ft=ct(W[xt],ut[xt],Mt);Jt(Ft.x,Ft.y,-dt)}for(let xt=0,Bt=R.length;xt<Bt;xt++){let Ft=R[xt];Et=vt[xt];for(let Xt=0,me=Ft.length;Xt<me;Xt++){let z=ct(Ft[Xt],Et[Xt],Mt);Jt(z.x,z.y,-dt)}}}let te=x+y;for(let G=0;G<it;G++){let Ct=d?ct(w[G],Vt[G],te):w[G];E?(U.copy(P.normals[0]).multiplyScalar(Ct.x),L.copy(P.binormals[0]).multiplyScalar(Ct.y),Z.copy(S[0]).add(U).add(L),Jt(Z.x,Z.y,Z.z)):Jt(Ct.x,Ct.y,0)}for(let G=1;G<=h;G++)for(let Ct=0;Ct<it;Ct++){let dt=d?ct(w[Ct],Vt[Ct],te):w[Ct];E?(U.copy(P.normals[G]).multiplyScalar(dt.x),L.copy(P.binormals[G]).multiplyScalar(dt.y),Z.copy(S[G]).add(U).add(L),Jt(Z.x,Z.y,Z.z)):Jt(dt.x,dt.y,f/h*G)}for(let G=m-1;G>=0;G--){let Ct=G/m,dt=p*Math.cos(Ct*Math.PI/2),Mt=x*Math.sin(Ct*Math.PI/2)+y;for(let xt=0,Bt=W.length;xt<Bt;xt++){let Ft=ct(W[xt],ut[xt],Mt);Jt(Ft.x,Ft.y,f+dt)}for(let xt=0,Bt=R.length;xt<Bt;xt++){let Ft=R[xt];Et=vt[xt];for(let Xt=0,me=Ft.length;Xt<me;Xt++){let z=ct(Ft[Xt],Et[Xt],Mt);E?Jt(z.x,z.y+S[h-1].y,S[h-1].x+dt):Jt(z.x,z.y,f+dt)}}}lt(),wt();function lt(){let G=r.length/3;if(d){let Ct=0,dt=it*Ct;for(let Mt=0;Mt<pt;Mt++){let xt=ft[Mt];qt(xt[2]+dt,xt[1]+dt,xt[0]+dt)}Ct=h+m*2,dt=it*Ct;for(let Mt=0;Mt<pt;Mt++){let xt=ft[Mt];qt(xt[0]+dt,xt[1]+dt,xt[2]+dt)}}else{for(let Ct=0;Ct<pt;Ct++){let dt=ft[Ct];qt(dt[2],dt[1],dt[0])}for(let Ct=0;Ct<pt;Ct++){let dt=ft[Ct];qt(dt[0]+it*h,dt[1]+it*h,dt[2]+it*h)}}i.addGroup(G,r.length/3-G,0)}function wt(){let G=r.length/3,Ct=0;Ot(W,Ct),Ct+=W.length;for(let dt=0,Mt=R.length;dt<Mt;dt++){let xt=R[dt];Ot(xt,Ct),Ct+=xt.length}i.addGroup(G,r.length/3-G,1)}function Ot(G,Ct){let dt=G.length;for(;--dt>=0;){let Mt=dt,xt=dt-1;xt<0&&(xt=G.length-1);for(let Bt=0,Ft=h+m*2;Bt<Ft;Bt++){let Xt=it*Bt,me=it*(Bt+1),z=Ct+Mt+Xt,T=Ct+xt+Xt,at=Ct+xt+me,ht=Ct+Mt+me;Ht(z,T,at,ht)}}}function Jt(G,Ct,dt){l.push(G),l.push(Ct),l.push(dt)}function qt(G,Ct,dt){he(G),he(Ct),he(dt);let Mt=r.length/3,xt=M.generateTopUV(i,r,Mt-3,Mt-2,Mt-1);Kt(xt[0]),Kt(xt[1]),Kt(xt[2])}function Ht(G,Ct,dt,Mt){he(G),he(Ct),he(Mt),he(Ct),he(dt),he(Mt);let xt=r.length/3,Bt=M.generateSideWallUV(i,r,xt-6,xt-3,xt-2,xt-1);Kt(Bt[0]),Kt(Bt[1]),Kt(Bt[3]),Kt(Bt[1]),Kt(Bt[2]),Kt(Bt[3])}function he(G){r.push(l[G*3+0]),r.push(l[G*3+1]),r.push(l[G*3+2])}function Kt(G){s.push(G.x),s.push(G.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return ay(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];i.push(a)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new dh[r.type]().fromJSON(r)),new n(i,t.options)}},oy={generateTopUV:function(n,t,e,i,r){let s=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[r*3],h=t[r*3+1];return[new _t(s,o),new _t(a,l),new _t(c,h)]},generateSideWallUV:function(n,t,e,i,r,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],d=t[r*3],p=t[r*3+1],x=t[r*3+2],y=t[s*3],m=t[s*3+1],g=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new _t(o,1-l),new _t(c,1-f),new _t(d,1-x),new _t(y,1-g)]:[new _t(a,1-l),new _t(h,1-f),new _t(p,1-x),new _t(m,1-g)]}};function ay(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ws=class n extends mh{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ul=class n extends Ke{constructor(t=new Ki([new _t(0,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],r=[],s=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ve(r,3)),this.setAttribute("normal",new ve(s,3)),this.setAttribute("uv",new ve(o,2));function c(h){let f=r.length/3,d=h.extractPoints(e),p=d.shape,x=d.holes;vs.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=x.length;m<g;m++){let M=x[m];vs.isClockWise(M)===!0&&(x[m]=M.reverse())}let y=vs.triangulateShape(p,x);for(let m=0,g=x.length;m<g;m++){let M=x[m];p=p.concat(M)}for(let m=0,g=p.length;m<g;m++){let M=p[m];r.push(M.x,M.y,0),s.push(0,0,1),o.push(M.x,M.y)}for(let m=0,g=y.length;m<g;m++){let M=y[m],S=M[0]+f,E=M[1]+f,P=M[2]+f;i.push(S,E,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return ly(e,t)}static fromJSON(t,e){let i=[];for(let r=0,s=t.shapes.length;r<s;r++){let o=e[t.shapes[r]];i.push(o)}return new n(i,t.curveSegments)}};function ly(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let r=n[e];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t}var Hn=class n extends Ke{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new V,d=new V,p=[],x=[],y=[],m=[];for(let g=0;g<=i;g++){let M=[],S=g/i,E=0;g===0&&o===0?E=.5/e:g===i&&l===Math.PI&&(E=-.5/e);for(let P=0;P<=e;P++){let L=P/e;f.x=-t*Math.cos(r+L*s)*Math.sin(o+S*a),f.y=t*Math.cos(o+S*a),f.z=t*Math.sin(r+L*s)*Math.sin(o+S*a),x.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),m.push(L+E,1-S),M.push(c++)}h.push(M)}for(let g=0;g<i;g++)for(let M=0;M<e;M++){let S=h[g][M+1],E=h[g][M],P=h[g+1][M],L=h[g+1][M+1];(g!==0||o>0)&&p.push(S,E,L),(g!==i-1||l<Math.PI)&&p.push(E,P,L)}this.setIndex(p),this.setAttribute("position",new ve(x,3)),this.setAttribute("normal",new ve(y,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Wn=class n extends Ke{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new V,f=new V,d=new V;for(let p=0;p<=i;p++)for(let x=0;x<=r;x++){let y=x/r*s,m=p/i*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(y),f.y=(t+e*Math.cos(m))*Math.sin(y),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),d.subVectors(f,h).normalize(),l.push(d.x,d.y,d.z),c.push(x/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=r;x++){let y=(r+1)*p+x-1,m=(r+1)*(p-1)+x-1,g=(r+1)*(p-1)+x,M=(r+1)*p+x;o.push(y,m,M),o.push(m,g,M)}this.setIndex(o),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ji=class extends Ji{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dh,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Lo=class extends Ji{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Te(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dh,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Na(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function cy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Wr=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_h=class extends Wr{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:of,endingEnd:of}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case af:s=t,a=2*e-i;break;case lf:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case af:o=t,l=2*i-e;break;case lf:o=1,l=i+r[1]-r[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(i-e)/(r-e),y=x*x,m=y*x,g=-d*m+2*d*y-d*x,M=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*x+1,S=(-1-p)*m+(1.5+p)*y+.5*x,E=p*m-p*y;for(let P=0;P!==a;++P)s[P]=g*o[h+P]+M*o[c+P]+S*o[l+P]+E*o[f+P];return s}},yh=class extends Wr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(r-e),f=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*f+o[l+d]*h;return s}},vh=class extends Wr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Ai=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Na(e,this.TimeBufferType),this.values=Na(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Na(t.times,Array),values:Na(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new vh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _h(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Fa:e=this.InterpolantFactoryMethodDiscrete;break;case Ba:e=this.InterpolantFactoryMethodLinear;break;case ic:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fa;case this.InterpolantFactoryMethodLinear:return Ba;case this.InterpolantFactoryMethodSmooth:return ic}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&cy(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ic,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(r)l=!0;else{let f=a*i,d=f-i,p=f+i;for(let x=0;x!==i;++x){let y=e[f+x];if(y!==e[d+x]||y!==e[p+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let p=0;p!==i;++p)e[d+p]=e[f+p]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};Ai.prototype.TimeBufferType=Float32Array;Ai.prototype.ValueBufferType=Float32Array;Ai.prototype.DefaultInterpolation=Ba;var Js=class extends Ai{};Js.prototype.ValueTypeName="bool";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=Fa;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var bh=class extends Ai{};bh.prototype.ValueTypeName="color";var Sh=class extends Ai{};Sh.prototype.ValueTypeName="number";var wh=class extends Wr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(r-e),c=t*a;for(let h=c+a;c!==h;c+=4)di.slerpFlat(s,0,o,c-a,o,c,l);return s}},Do=class extends Ai{InterpolantFactoryMethodLinear(t){return new wh(this.times,this.values,this.getValueSize(),t)}};Do.prototype.ValueTypeName="quaternion";Do.prototype.DefaultInterpolation=Ba;Do.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends Ai{};$s.prototype.ValueTypeName="string";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=Fa;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Mh=class extends Ai{};Mh.prototype.ValueTypeName="vector";var Th=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null}}},hy=new Th,Ah=class{constructor(t){this.manager=t!==void 0?t:hy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ah.DEFAULT_MATERIAL_NAME="__DEFAULT";var Uo=class extends Fn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},fl=class extends Uo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Uc=new Ie,rd=new V,od=new V,dl=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wo,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;rd.setFromMatrixPosition(t.matrixWorld),e.position.copy(rd),od.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(od),e.updateMatrixWorld(),Uc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Uc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ad=new Ie,go=new V,zc=new V,Eh=class extends dl{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _t(4,2),this._viewportCount=6,this._viewports=[new $e(2,1,1,1),new $e(0,1,1,1),new $e(3,1,1,1),new $e(1,1,1,1),new $e(3,0,1,1),new $e(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),go.setFromMatrixPosition(t.matrixWorld),i.position.copy(go),zc.copy(i.position),zc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(zc),i.updateMatrixWorld(),r.makeTranslation(-go.x,-go.y,-go.z),ad.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ad)}},pl=class extends Uo{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Eh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Rh=class extends dl{constructor(){super(new Qa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ml=class extends Uo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.target=new Fn,this.shadow=new Rh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Oh="\\[\\]\\.:\\/",uy=new RegExp("["+Oh+"]","g"),Fh="[^"+Oh+"]",fy="[^"+Oh.replace("\\.","")+"]",dy=/((?:WC+[\/:])*)/.source.replace("WC",Fh),py=/(WCOD+)?/.source.replace("WCOD",fy),my=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),gy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),xy=new RegExp("^"+dy+py+my+gy+"$"),_y=["material","materials","bones","map"],Ch=class{constructor(t,e,i){let r=i||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Je=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(uy,"")}static parseTrackName(t){let e=xy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);_y.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=Ch;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tv=new Float32Array(1);var ld=new Ie,zo=class{constructor(t,e,i=0,r=1/0){this.ray=new Za(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new So,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ld.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ld),this}intersectObject(t,e=!0,i=[]){return Ph(t,this,i,e),i.sort(cd),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)Ph(t[r],this,i,e);return i.sort(cd),i}};function cd(n,t){return n.distance-t.distance}function Ph(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let r=n.children;for(let s=0,o=r.length;s<o;s++)Ph(r[s],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");function zd(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Ke,c=0;for(let h=0;h<n.length;++h){let f=n[h],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(f.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p])}if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let x=0;x<p.count;++x)f.push(p.getX(x)+h);h+=n[d].attributes.position.count}l.setIndex(f)}for(let h in s){let f=Ud(s[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let p=[];for(let y=0;y<o[h].length;++y)p.push(o[h][y][d]);let x=Ud(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function Ud(n){let t,e,i,r=-1,s=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new On(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let d=0,p=h.count;d<p;d++)for(let x=0;x<e;x++){let y=h.getComponent(d,x);a.setComponent(d+f,x,y)}}else o.set(h.array,l);l+=h.count*e}return r!==void 0&&(a.gpuType=r),a}function qr(n){let t=n>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function $n(n,t,e){let i=document.createElement("canvas");return i.width=n,i.height=t,e(i.getContext("2d"),n,t),i}function ze(n,t,e,i=1,r=i){let s=new ii($n(n,t,e));return s.colorSpace=hn,s.wrapS=s.wrapT=vo,s.repeat.set(1/i,1/r),s.anisotropy=4,s}function Yr(n,t,e,i,r,s,o=!0){for(let a=0;a<i;a++){n.fillStyle=o&&s()>.5?`rgba(255,255,255,${r*s()})`:`rgba(0,0,0,${r*s()})`;let l=1+s()*3;n.fillRect(s()*t,s()*e,l,l)}}var Gt=(n,t={})=>new ji({color:n,...t});function Nd(n){let t=new ii($n(256,256,e=>{e.fillStyle=n[0],e.fillRect(0,0,256,256);let i=e.createLinearGradient(0,0,60,256);i.addColorStop(0,n[3]),i.addColorStop(.35,n[2]),i.addColorStop(.6,n[1]),i.addColorStop(.8,n[0]),i.addColorStop(1,n[1]),e.fillStyle=i,e.fillRect(0,0,256,256);let r=e.createRadialGradient(100,66,2,100,66,74);r.addColorStop(0,"rgba(255,255,245,.95)"),r.addColorStop(.3,"rgba(255,248,220,.35)"),r.addColorStop(1,"rgba(255,248,220,0)"),e.fillStyle=r,e.fillRect(0,0,256,256)}));return t.colorSpace=hn,t}function Od(){let n=qr(7),t={};t.facade=Gt("#f6f4ee"),t.trim=Gt("#fbfaf6"),t.plinth=Gt(16777215,{map:ze(256,128,(o,a,l)=>{o.fillStyle="#dcd8cf",o.fillRect(0,0,a,l),Yr(o,a,l,900,.05,n),o.strokeStyle="rgba(90,84,74,.45)",o.lineWidth=2,o.strokeRect(0,0,128,64),o.strokeRect(128,0,128,64),o.strokeRect(-64,64,128,64),o.strokeRect(64,64,128,64),o.strokeRect(192,64,128,64)},2,.9)}),t.stone=Gt("#d9d5cb"),t.roof=Gt("#8d918f"),t.dark=Gt("#23211f"),t.fake=Gt("#33414d",{emissive:"#1a2732"}),t.gold=new Lo({matcap:Nd(["#5a3f14","#a97a2a","#e0b65a","#f7e3a4"])}),t.brass=t.gold,t.grass=Gt(16777215,{map:ze(256,256,(o,a,l)=>{o.fillStyle="#6f9150",o.fillRect(0,0,a,l),o.fillStyle="rgba(255,255,220,.07)",o.fillRect(0,0,a/2,l),Yr(o,a,l,6e3,.09,n)},6)}),t.gravel=Gt(16777215,{map:ze(256,256,(o,a,l)=>{o.fillStyle="#d9cdb6",o.fillRect(0,0,a,l),Yr(o,a,l,5e3,.16,n)},3)}),t.leaf=Gt("#4f7a41"),t.leaf2=Gt("#6b9150"),t.hedge=Gt("#3f6a39"),t.trunk=Gt("#6b5644"),t.flower=Gt("#c84f4f"),t.flower2=Gt("#e9c651"),t.water=Gt("#7fb0c4",{emissive:"#1c3a46"}),t.marble=Gt(16777215,{map:ze(512,512,(o,a,l)=>{for(let c=0;c<2;c++)for(let h=0;h<2;h++){let f=(c+h)%2;o.fillStyle=f?"#3d4244":"#efebe2",o.fillRect(c*256,h*256,256,256),o.save(),o.beginPath(),o.rect(c*256,h*256,256,256),o.clip();for(let d=0;d<9;d++){o.strokeStyle=f?`rgba(255,255,255,${.05+n()*.1})`:`rgba(110,104,96,${.06+n()*.12})`,o.lineWidth=1+n()*3;let p=c*256+n()*256,x=h*256;o.beginPath(),o.moveTo(p,x);for(let y=0;y<6;y++)p+=(n()-.4)*70,x+=48,o.lineTo(p,x);o.stroke()}o.restore()}},2)}),t.parquet=Gt(16777215,{map:ze(512,512,(o,a,l)=>{o.fillStyle="#7d5532",o.fillRect(0,0,a,l);let c=64,h=128,f=["#9a6a3f","#8d5f37","#a57447","#845733","#96673d"];for(let d=0;d<8;d++)for(let p=-2;p<18;p++){let x=d%2?1:-1,y=p*32;o.beginPath(),o.moveTo(d*c,y+(x>0?64:0)),o.lineTo((d+1)*c,y+(x>0?0:64)),o.lineTo((d+1)*c,y+32+(x>0?0:64)),o.lineTo(d*c,y+32+(x>0?64:0)),o.closePath(),o.fillStyle=f[((p+16)%16*3+d*2)%5],o.fill(),o.strokeStyle="rgba(50,28,12,.45)",o.lineWidth=1.5,o.stroke()}},1.6)}),t.wood=Gt(16777215,{map:ze(256,256,(o,a,l)=>{o.fillStyle="#6b4024",o.fillRect(0,0,a,l);for(let c=0;c<90;c++){o.strokeStyle=n()>.5?`rgba(30,12,4,${.08+n()*.16})`:`rgba(210,140,80,${.05+n()*.1})`,o.lineWidth=1+n()*2;let h=n()*l;o.beginPath(),o.moveTo(0,h),o.bezierCurveTo(80,h+6*(n()-.5),170,h+8*(n()-.5),a,h),o.stroke()}})});let e=(o,a)=>(l,c,h)=>{l.fillStyle=o,l.fillRect(0,0,c,h),l.fillStyle=a;let f=(d,p)=>{for(let x=0;x<6;x++)l.save(),l.translate(d,p),l.rotate(x*Math.PI/3),l.beginPath(),l.ellipse(0,-34,9,24,0,0,7),l.fill(),l.restore();l.beginPath(),l.arc(d,p,8,0,7),l.fill();for(let x=0;x<4;x++)l.save(),l.translate(d,p),l.rotate(x*Math.PI/2+Math.PI/4),l.beginPath(),l.arc(0,-74,5,0,7),l.fill(),l.restore()};f(128,128),f(0,0),f(256,0),f(0,256),f(256,256)};t.wallGallery=Gt(16777215,{map:ze(256,256,e("#2f4d43","#36574c"),.9)}),t.wallLibrary=Gt(16777215,{map:ze(256,256,e("#8b3a34","#94433b"),.9)}),t.wallBig=Gt(16777215,{map:ze(256,256,e("#41597a","#4a6486"),.9)}),t.wallDining=Gt(16777215,{map:ze(256,256,e("#c9a553","#d2b064"),.9)}),t.wallCab=Gt("#d9cfb9"),t.wallCinema=Gt("#4a2226"),t.carpetDark=Gt(16777215,{map:ze(128,128,(o,a,l)=>{o.fillStyle="#3a2a2e",o.fillRect(0,0,a,l),Yr(o,a,l,1500,.14,n)},1.2)}),t.wallHall=Gt("#ece5d6"),t.wallUp=Gt(16777215,{map:ze(256,256,e("#5b3b52","#65435b"),.9)}),t.wallYellow=Gt(16777215,{map:ze(256,256,e("#e3c365","#ead07c"),.9)}),t.wallBed=Gt("#c9d6df"),t.wallGarden=Gt("#e4ead9"),t.curtainBlue=Gt("#48688a",{side:Cn}),t.copper=Gt("#7fa894"),t.beak=Gt("#e08a2c"),t.rosePink=Gt("#e59ab0"),t.fir=Gt("#35583c"),t.spray=new un({color:"#eef8fc"}),t.carpetBed=Gt(16777215,{map:ze(128,128,(o,a,l)=>{o.fillStyle="#b9b3a4",o.fillRect(0,0,a,l),Yr(o,a,l,1500,.08,n)},1.2)}),t.tile=Gt(16777215,{map:ze(256,256,(o,a,l)=>{o.fillStyle="#dfe3d6",o.fillRect(0,0,a,l),o.fillStyle="#8fa68a";for(let[c,h]of[[0,0],[256,0],[0,256],[256,256],[128,128]])o.beginPath(),o.moveTo(c,h-40),o.lineTo(c+40,h),o.lineTo(c,h+40),o.lineTo(c-40,h),o.fill();o.strokeStyle="rgba(80,90,70,.35)",o.lineWidth=3,o.strokeRect(0,0,128,128),o.strokeRect(128,128,128,128),o.strokeRect(128,0,128,128),o.strokeRect(0,128,128,128)},1.2)}),t.wallOval=Gt(16777215,{map:ze(128,16,(o,a,l)=>{o.fillStyle="#eadfc4",o.fillRect(0,0,a,l),o.fillStyle="#e2d5b6",o.fillRect(0,0,64,l)},.34,1)}),t.ceil=Gt("#f7f5ef"),t.sky=new un({color:"#fffdf6"}),t.bulb=new un({color:"#fff3cf"}),t.fire=new un({color:"#f08a35"}),t.red=Gt("#9c2f2c"),t.redEdge=Gt("#c9a04f"),t.leather=Gt("#5b3524"),t.sofa=Gt("#e9e1cf"),t.cushion=Gt("#54708f"),t.navy=Gt("#2c3f5a"),t.curtain=Gt("#c7a04e",{side:Cn}),t.curtainRed=Gt("#7c2a28",{side:Cn}),t.paper=Gt("#f4efe2"),t.green=Gt("#2f6b46"),t.pot=Gt("#b9b2a2"),t.glass=new un({color:"#dff0f8",transparent:!0,opacity:.16,depthWrite:!1,side:Cn}),t.carpetOval=Gt(16777215,{map:(()=>{let o=ze(1024,1024,(a,l,c)=>{let h=l/2,f=(d,p)=>{a.fillStyle=p,a.beginPath(),a.arc(h,h,d,0,7),a.fill()};a.fillStyle="#31475f",a.fillRect(0,0,l,c),f(h,"#31475f"),f(480,"#c9a65a"),f(470,"#3b5470"),f(400,"#c9a65a"),f(394,"#d9d0b8");for(let d=0;d<48;d++)a.save(),a.translate(h,h),a.rotate(d*Math.PI/24),a.fillStyle="#cfc4a7",a.beginPath(),a.moveTo(0,0),a.lineTo(-13,-394),a.lineTo(13,-394),a.fill(),a.restore();for(let d=0;d<32;d++)a.save(),a.translate(h,h),a.rotate(d*Math.PI/16),a.fillStyle="#d9b869",a.beginPath(),a.arc(0,-435,11,0,7),a.fill(),a.restore();f(120,"#c9a65a"),f(112,"#3b5470");for(let d=0;d<16;d++)a.save(),a.translate(h,h),a.rotate(d*Math.PI/8),a.fillStyle=d%2?"#d9b869":"#efe6cd",a.beginPath(),a.moveTo(-14,0),a.lineTo(0,-100),a.lineTo(14,0),a.fill(),a.restore()},1);return o.wrapS=o.wrapT=pn,o})()}),t.rug=Gt(16777215,{map:ze(512,768,(a,l,c)=>{let h=(f,d)=>{a.fillStyle=d,a.fillRect(f,f,l-2*f,c-2*f)};h(0,"#c4a76a"),h(12,"#6e2525"),h(56,"#c4a76a"),h(62,"#2d3b4d"),h(84,"#7f2f2c"),a.fillStyle="#c4a76a";for(let f=34;f<c;f+=35)a.fillRect(29,f-5,10,10),a.fillRect(l-39,f-5,10,10);for(let f=64;f<l-40;f+=35)a.fillRect(f,29,10,10),a.fillRect(f,c-39,10,10);a.save(),a.translate(l/2,c/2);for(let[f,d]of[[1,"#c4a76a"],[.92,"#2d3b4d"],[.6,"#c4a76a"],[.5,"#7f2f2c"]])a.fillStyle=d,a.beginPath(),a.moveTo(0,-250*f),a.lineTo(150*f,0),a.lineTo(0,250*f),a.lineTo(-150*f,0),a.fill();a.restore()},1)}),t.globe=Gt(16777215,{map:ze(512,256,(o,a,l)=>{o.fillStyle="#86a9b0",o.fillRect(0,0,a,l),o.fillStyle="#cdb98a";for(let c=0;c<9;c++){let h=n()*a,f=50+n()*150;for(let d=0;d<26;d++)o.beginPath(),o.arc((h+a)%a,f,6+n()*15,0,7),o.fill(),h+=(n()-.5)*34,f+=(n()-.5)*22}o.strokeStyle="rgba(60,60,50,.25)";for(let c=0;c<12;c++)o.beginPath(),o.moveTo(c*a/12,0),o.lineTo(c*a/12,l),o.stroke()},1)}),t.wallBall=Gt(16777215,{map:ze(256,256,e("#efe2c4","#e4d3a9"),1.3)}),t.wallBook=Gt(16777215,{map:ze(256,256,e("#2f4a63","#375570"),.9)}),t.wallNight=Gt("#232c55"),t.wallPool=Gt("#cfe6ea"),t.wallGym=Gt("#e9e0cc"),t.wallGame=Gt(16777215,{map:ze(256,256,e("#3b3062","#453972"),.9)}),t.wallTun=Gt("#cfc6b2"),t.wallSafe=Gt("#7a6a48"),t.wallSit=Gt("#4b5c6b"),t.wallClub=Gt("#2a1f3d"),t.concrete=Gt(16777215,{map:ze(256,256,(o,a,l)=>{o.fillStyle="#b4b1a9",o.fillRect(0,0,a,l),Yr(o,a,l,3500,.1,n),o.strokeStyle="rgba(70,66,60,.35)",o.lineWidth=2,o.strokeRect(0,0,a,l)},3)}),t.azure=Gt(16777215,{map:ze(128,128,(o,a,l)=>{o.fillStyle="#4fb3cf",o.fillRect(0,0,a,l),o.strokeStyle="rgba(255,255,255,.55)",o.lineWidth=3;for(let c of[0,64])o.strokeRect(c,0,64,64),o.strokeRect(c,64,64,64)},.8)}),t.pool=Gt("#8fdcf0",{transparent:!0,opacity:.42,depthWrite:!1,side:Cn}),t.rubber=Gt("#26262a"),t.carBlack=Gt("#17181c",{emissive:"#0a0b0e"}),t.carRed=Gt("#c22a22"),t.mirror=new Lo({matcap:Nd(["#4a5563","#93a3b8","#dfe9f5","#ffffff"]),flatShading:!0});let i=o=>new un({color:o});t.neonP=i("#ff6db4"),t.neonB=i("#58c8ff"),t.neonG=i("#86f5a4"),t.neonY=i("#ffdc5e");let r=(o,a,l)=>{let c=ze(o,a,l,1);return c.wrapS=c.wrapT=pn,new un({map:c})};t.screen=r(256,192,(o,a,l)=>{o.fillStyle="#0c1830",o.fillRect(0,0,a,l),o.strokeStyle="#5fe0ff",o.lineWidth=3,o.beginPath();for(let c=0;c<=16;c++)o.lineTo(c*16,150-c*5-n()*34);o.stroke();for(let c=0;c<8;c++)o.fillStyle=c%2?"#ffcf5a":"#6ff0a0",o.fillRect(18+c*28,178,16,-10-n()*40);o.fillStyle="#e8f6ff",o.font="700 22px system-ui, sans-serif",o.fillText("Всё идёт. Куда?",16,32)}),t.screen2=r(256,192,(o,a,l)=>{o.fillStyle="#1a0f2c",o.fillRect(0,0,a,l),o.fillStyle="#86f5a4";for(let c=0;c<9;c++)o.fillRect(20+c*25,26,12,12);o.fillStyle="#ffdc5e";for(let c=0;c<6;c++)o.fillRect(34+c*34,66,14,14);o.fillStyle="#ff6db4",o.fillRect(112,160,34,12),o.fillRect(124,148,10,12),o.fillStyle="#fff",o.font="700 20px system-ui, sans-serif",o.fillText("СЧЁТ 000001",58,122)}),t.screenMap=r(256,192,(o,a,l)=>{o.fillStyle="#0d2a36",o.fillRect(0,0,a,l),o.fillStyle="#2f7d68";for(let c=0;c<6;c++){let h=20+n()*216,f=50+n()*110;for(let d=0;d<14;d++)o.beginPath(),o.arc(h,f,5+n()*9,0,7),o.fill(),h+=(n()-.5)*26,f+=(n()-.5)*18}o.strokeStyle="rgba(140,230,255,.3)",o.lineWidth=1;for(let c=1;c<8;c++)o.strokeRect(c*32,0,0,l),o.strokeRect(0,c*24,a,0);o.fillStyle="#ff6a5a",o.beginPath(),o.arc(128,96,7,0,7),o.fill(),o.fillStyle="#fff",o.font="700 20px system-ui, sans-serif",o.fillText("Мы примерно тут",48,30)}),t.stars=new un({map:ze(512,512,(o,a,l)=>{o.fillStyle="#0b1030",o.fillRect(0,0,a,l);for(let c=0;c<320;c++)o.fillStyle=`rgba(255,${230+n()*25|0},${190+n()*65|0},${.3+n()*.7})`,o.beginPath(),o.arc(n()*a,n()*l,.5+n()*n()*2.6,0,7),o.fill();o.fillStyle="rgba(150,170,255,.05)";for(let c=0;c<60;c++){let h=n();o.beginPath(),o.arc(h*a,l*(.2+h*.6)+(n()-.5)*90,20+n()*40,0,7),o.fill()}},8)});let s=ze(8,64,(o,a,l)=>{let c=o.createLinearGradient(0,0,0,l);c.addColorStop(0,"rgba(20,14,8,0)"),c.addColorStop(.6,"rgba(20,14,8,.12)"),c.addColorStop(1,"rgba(20,14,8,.38)"),o.fillStyle=c,o.fillRect(0,0,a,l)});return s.wrapS=s.wrapT=pn,t.ao=new un({map:s,transparent:!0,depthWrite:!1,toneMapped:!1}),t.shade=new un({transparent:!0,depthWrite:!1,toneMapped:!1,map:(()=>{let o=ze(128,128,a=>{let l=a.createRadialGradient(64,64,8,64,64,64);l.addColorStop(0,"rgba(15,10,5,.5)"),l.addColorStop(.6,"rgba(15,10,5,.28)"),l.addColorStop(1,"rgba(15,10,5,0)"),a.fillStyle=l,a.fillRect(0,0,128,128)});return o.wrapS=o.wrapT=pn,o})()}),t}var Oo=class{constructor(t){this.M=t,this.bins=new Map}add(t,e,i=0,r=0,s=0,o=0,a=1,l=1,c=1){let h=e.index?e.toNonIndexed():e.clone();for(let f of Object.keys(h.attributes))["position","normal","uv"].includes(f)||h.deleteAttribute(f);h.applyMatrix4(new Ie().compose(new V(i,r,s),new di().setFromEuler(new Jn(0,o,0)),new V(a,l,c))),this.bins.has(t)||this.bins.set(t,[]),this.bins.get(t).push(h)}box(t,e,i,r,s,o,a,l=0){this.add(t,new sn(s,o,a),e,i,r,l)}slab(t,e,i,r,s,o,a,l=0){this.box(t,e,i+o/2,r,s,o,a,l)}cyl(t,e,i,r,s,o,a,l=16){this.add(t,new He(o,s,a,l),e,i+a/2,r)}ball(t,e,i,r,s,o=14){this.add(t,new Hn(s,o,Math.max(6,o*.7|0)),e,i,r)}quad(t,e,i=[[0,0],[1,0],[1,1],[0,1]],r){let s=new Ke,o=[0,1,2,0,2,3],a=[],l=[],c=[];if(!r){let h=new V(...e[0]),f=new V(...e[1]).sub(h),d=new V(...e[3]).sub(h);r=f.cross(d).normalize().toArray()}for(let h of o)a.push(...e[h]),l.push(...i[h]),c.push(...Array.isArray(r[0])?r[h]:r);s.setAttribute("position",new ve(a,3)),s.setAttribute("normal",new ve(c,3)),s.setAttribute("uv",new ve(l,2)),this.bins.has(t)||this.bins.set(t,[]),this.bins.get(t).push(s)}floor(t,e,i,r,s,o,a=!0){let l=[[e,-s],[i,-s],[i,-r],[e,-r]],c=[[e,o,s],[i,o,s],[i,o,r],[e,o,r]];a?this.quad(t,c,l):this.quad(t,[c[3],c[2],c[1],c[0]],[l[3],l[2],l[1],l[0]])}build(t,e=new Set,i=new Map){for(let[r,s]of this.bins){let o=new Ge(zd(s),r);o.castShadow=!e.has(r),o.receiveShadow=!(r.isMeshBasicMaterial||r.isMeshMatcapMaterial),o.renderOrder=i.get(r)||0,o.matrixAutoUpdate=!1,t.add(o)}this.bins.clear()}};var Fo=new V;function mi(n,t,e,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Fo.copy(t),Fo[i]=0,Fo.normalize();let c=.5*o/(o+a),h=1-Fo.angleTo(n)/l;return Math.sign(Fo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var bl=class extends sn{constructor(t=1,e=1,i=1,r=2,s=.1){if(r=r*2+1,s=Math.min(t/2,e/2,i/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new V,l=new V,c=new V(t,e,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,x=new V,y=.5/r;for(let m=0,g=0;m<h.length;m+=3,g+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*s,h[m+1]=c.y*Math.sign(a.y)+l.y*s,h[m+2]=c.z*Math.sign(a.z)+l.z*s,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/p)){case 0:x.set(1,0,0),d[g+0]=mi(x,l,"z","y",s,i),d[g+1]=1-mi(x,l,"y","z",s,e);break;case 1:x.set(-1,0,0),d[g+0]=1-mi(x,l,"z","y",s,i),d[g+1]=1-mi(x,l,"y","z",s,e);break;case 2:x.set(0,1,0),d[g+0]=1-mi(x,l,"x","z",s,t),d[g+1]=mi(x,l,"z","x",s,i);break;case 3:x.set(0,-1,0),d[g+0]=1-mi(x,l,"x","z",s,t),d[g+1]=1-mi(x,l,"z","x",s,i);break;case 4:x.set(0,0,1),d[g+0]=1-mi(x,l,"x","y",s,t),d[g+1]=1-mi(x,l,"y","x",s,e);break;case 5:x.set(0,0,-1),d[g+0]=mi(x,l,"x","y",s,t),d[g+1]=1-mi(x,l,"y","x",s,e);break}}};var ot=.9,Mn=4.6,mn=1.1,ee=ot+5.1,Ks=4,je=ot+8.2+mn,Qe=-3.8,Ts=3.6,ri=9.1,Sl=ot+5.22,Kn={hall:{name:"Парадный холл",x0:-4.75,x1:4.75,z0:0,z1:8,at:[0,6.6,0]},gallery:{name:"Галерея",x0:-15,x1:-5.25,z0:-8,z1:8,at:[-7,5.4,.95]},library:{name:"Библиотека",x0:5.25,x1:15,z0:-8,z1:8,at:[7.4,4.6,-.35]},oval:{name:"Овальный кабинет",cx:0,cz:-6.5,a:4.7,b:6,at:[0,-1.5,0]},big:{name:"Большой зал",x0:-30,x1:-16,z0:-8,z1:1,at:[-17.3,-4.8,1.45]},cab:{name:"Зал заседаний",x0:-30,x1:-16,z0:1.5,z1:8,at:[-17,6.6,1.25]},dining:{name:"Столовая",x0:16,x1:30,z0:-1.75,z1:8,at:[17.2,.3,-1.95]},cinema:{name:"Кинозал",x0:16,x1:30,z0:-8,z1:-2.25,at:[17,-5.1,-1.57]},stairs:{name:"Лестница",x0:-15,x1:-6.6,z0:-17,z1:-9,at:[-13.8,-9.6,0],both:1},garden:{name:"Зимний сад",x0:6.6,x1:15,z0:-17,z1:-9,at:[13.4,-9.7,.35]},ugal:{name:"Верхняя галерея",x0:-15,x1:-5.25,z0:-8,z1:8,lv:1,at:[-7.6,-6.9,2.75]},uhall:{name:"Верхний холл",x0:-4.75,x1:4.75,z0:0,z1:8,lv:1,at:[0,1,3.14]},ubed:{name:"Спальня",x0:5.25,x1:15,z0:-8,z1:8,lv:1,at:[6.2,4,-1.1]},uoval:{name:"Жёлтая гостиная",cx:0,cz:-6.5,a:4.7,b:6,lv:1,at:[0,-1.5,0]},balcony:{name:"Балкон",lv:1,at:[0,9.6,3.14]},ball:{name:"Бальный зал",x0:-56,x1:-31,z0:-5,z1:8,at:[-32.4,-2.5,1.57]},book:{name:"Зал книги",x0:-56,x1:-40,z0:-18,z1:-5.5,at:[-41.2,-7,1.15]},wst:{name:"Западная лестница",x0:-39.5,x1:-31,z0:-18,z1:-5.5,at:[-35.25,-6.4,0],both:1},pool:{name:"Бассейн",x0:31,x1:56,z0:-5,z1:8,at:[32.3,.7,-1.57]},gym:{name:"Паркур-зал",x0:40,x1:56,z0:-18,z1:-5.5,at:[41,-7,-1.1]},est:{name:"Восточная лестница",x0:31,x1:39.5,z0:-18,z1:-5.5,at:[35.25,-6.4,0],both:1},obs:{name:"Звёздный зал",x0:-56,x1:-40,z0:-18,z1:-5.5,lv:1,at:[-41.2,-7,1.15]},game:{name:"Игровая",x0:31,x1:56,z0:-5,z1:8,lv:1,at:[35.25,-3.8,-2.4]},terw:{name:"Западная терраса",x0:-30.5,x1:-15.5,z0:-8.5,z1:8.5,lv:1,at:[-29.4,-7,-2.2]},tere:{name:"Восточная терраса",x0:15.5,x1:30.5,z0:-8.5,z1:8.5,lv:1,at:[29.4,-7,2.2]},tun:{name:"Подземный ход",x0:-30.5,x1:30.5,z0:-18,z1:-15,lv:-1,at:[-29.6,-16.6,-1.57]},safe:{name:"Сокровищница",x0:-30,x1:-15.75,z0:-14.5,z1:-3,lv:-1,at:[-23,-13.6,3.14]},sit:{name:"Штаб",x0:-15.25,x1:-.25,z0:-14.5,z1:-3,lv:-1,at:[-7.5,-13.6,3.14]},club:{name:"Диско-клуб",x0:.25,x1:15.25,z0:-14.5,z1:-3,lv:-1,at:[8,-13.6,3.14]},gar:{name:"Гараж",x0:15.75,x1:30,z0:-14.5,z1:-3,lv:-1,at:[23,-13.6,3.14]}},Bh={name:"Двор",at:[0,30,0]},wl={gate:{name:"Ворота",at:[0,68,0]},maze:{name:"Лабиринт",at:[-40,-26.5,0]},pond:{name:"Пруд",at:[27,-37,-1.2]},rotunda:{name:"Беседка",at:[0,-41,0]}},Qs={x0:-72,x1:72,z0:-72,z1:74},yy=(n,t)=>(n/4.7)**2+((t+6.5)/6)**2<1.04&&t<-.3,si={id:"stairs",x0:-15,x1:-6.6,xa:-12.6,xb:-9,zn:-17,zs:-9,z0:-10.6,z1:-15,h:2.55},js={id:"wst",x0:-39.5,x1:-31,xa:-37.1,xb:-33.4,zn:-18,zs:-5.5,z0:-8.6,z1:-15.6,h:2.55,down:1},Zr={...js,id:"est",x0:31,x1:39.5,xa:33.4,xb:37.1},Vo={stairs:si,wst:js,est:Zr},Ho=n=>!!Vo[n],Fd=(n,t,e)=>+(t>ee&&e>Vo[n].z0-.2),gi={x0:36,x1:52.5,z0:-2.6,z1:5.6,d:1.35},kh=(n,t,e)=>!e&&n>gi.x0&&n<gi.x1&&t>gi.z0&&t<gi.z1;function Ze(n,t,e=0){if(e<0)return n<-30.75?"wst":n>30.75?"est":t<-14.75?"tun":n<-15.5?"safe":n<0?"sit":n<15.5?"club":"gar";{let i=Math.abs(n);if(i>=30.5&&i<56.25&&t>-18.25&&t<8.25)return t<-5.25?i<39.75?n<0?"wst":"est":n<0?e?"obs":"book":"gym":n<0?"ball":e?"game":"pool";if(e&&i>15.25&&i<30.75&&Math.abs(t)<8.6)return n<0?"terw":"tere"}if(t<-8.3&&t>-17.3){if(n>-15.3&&n<-6.3)return"stairs";if(!e&&n>6.3&&n<15.3)return"garden"}return yy(n,t)?e?"uoval":"oval":e?t>8.3&&t<11.2&&Math.abs(n)<5.7?"balcony":n<-5?"ugal":n>5?"ubed":"uhall":Math.abs(n)<30.5&&Math.abs(t)<8.3?n<-15.5?t<1.25?"big":"cab":n>15.5?t<-2?"cinema":"dining":n<-5?"gallery":n>5?"library":"hall":"yard"}function Ci(n,t,e=0){let i=Ze(n,t,e),r=Vo[i];if(r){if(t<=r.z1)return e<0?Qe:ot+r.h;if(t>=r.z0)return e>0?ee:ot;let s=(r.z0-t)/(r.z0-r.z1);return n<r.xa?ot+r.h*s:n>r.xb?ot+r.h*(2-s):r.down?ot+(Qe-ot)*s:ot}return e<0?Qe:i==="terw"||i==="tere"?Sl:i==="ball"&&n<-51.5?ot+.4:kh(n,t,e)?ot-gi.d*Math.min(1,(n-gi.x0)/4,(gi.x1-n)/.5+.4):i!=="yard"?e?ee:ot:Math.abs(n)<6&&t>=8&&t<=12.5?ot:Math.abs(n)<4&&t>12.5&&t<15.3?ot*(1-(t-12.5)/2.8):Math.hypot(n,t+48)<4.1?.3:0}var Jr=(n,t)=>{let e=Math.abs(n);return t>8.3?t<=11&&e<=5.5||t<=8.55&&e<30.75:e<=15.4&&t>-8.3||e>=15.2&&e<=30.75&&t>=-8.55||e>30.5&&e<56.25&&t>-18.25&&t<8.25||n>-15.3&&n<-6.3&&t>-17.3||Math.abs(n)<6&&t>-13};function Ml(n,t,e){let i=Vo[Ze(n,t,e)];return i?t>=i.z0?e<0?0:e:t<=i.z1?e:n>i.xb?1:n<i.xa||!i.down?0:-1:e}var Ri=[],Qi=class{constructor(t,e,i,r,s,o=ot,a=0){this.fy=o,this.lv=a,this.id=t,this.room=e,this.A=i,this.H=s;let l=r[0]-i[0],c=r[1]-i[1];this.L=Math.hypot(l,c),this.d=[l/this.L,c/this.L],this.n=[-this.d[1],this.d[0]],this.open=[],this.block=[]}at(t){return{x:this.A[0]+this.d[0]*t,z:this.A[1]+this.d[1]*t,nx:this.n[0],nz:this.n[1]}}uOf(t,e){return(t-this.A[0])*this.d[0]+(e-this.A[1])*this.d[1]}hits(t,e){let i=e.x*this.n[0]+e.z*this.n[1];if(Math.abs(i)<1e-6)return[];let r=((this.A[0]-t.x)*this.n[0]+(this.A[1]-t.z)*this.n[1])/i;return r<.001?[]:[{t:r,u:this.uOf(t.x+e.x*r,t.z+e.z*r),front:i<0}]}sag(){return 0}},ts=class{constructor(t,e,i,r,s,o,a,l=ot,c=0){Object.assign(this,{id:t,room:e,cx:i,cz:r,a:s,b:o,H:a,fy:l,lv:c,open:[],block:[]}),this.N=720,this.tab=[0];let h=this.pt(0);for(let f=1;f<=this.N;f++){let d=this.pt(f/this.N*2*Math.PI);this.tab.push(this.tab[f-1]+Math.hypot(d[0]-h[0],d[1]-h[1])),h=d}this.L=this.tab[this.N]}pt(t){return[this.cx-this.a*Math.sin(t),this.cz+this.b*Math.cos(t)]}at(t){t=Math.max(0,Math.min(this.L,t));let e=0,i=this.N;for(;i-e>1;){let h=e+i>>1;this.tab[h]<=t?e=h:i=h}let r=(t-this.tab[e])/(this.tab[i]-this.tab[e]),[s,o]=this.pt((e+r)/this.N*2*Math.PI),a=-(s-this.cx)/this.a**2,l=-(o-this.cz)/this.b**2,c=Math.hypot(a,l);return{x:s,z:o,nx:a/c,nz:l/c}}uOf(t,e){let i=Math.atan2(-(t-this.cx)/this.a,(e-this.cz)/this.b);i<0&&(i+=2*Math.PI);let r=i/(2*Math.PI)*this.N,s=Math.min(this.N-1,r|0);return this.tab[s]+(this.tab[s+1]-this.tab[s])*(r-s)}hits(t,e){let i=(t.x-this.cx)/this.a,r=(t.z-this.cz)/this.b,s=e.x/this.a,o=e.z/this.b,a=s*s+o*o,l=i*s+r*o,c=i*i+r*r-1,h=l*l-a*c;return h<0||a<1e-9?[]:[(-l-Math.sqrt(h))/a,(-l+Math.sqrt(h))/a].map((f,d)=>({t:f,u:this.uOf(t.x+e.x*f,t.z+e.z*f),front:d===1})).filter(f=>f.t>.001)}sag(t,e=0){let i=this.at(e),r=0;for(let s=-6;s<=6;s++){let o=this.at(e+s/6*(t/2+.03));r=Math.max(r,(o.x-i.x)*i.nx+(o.z-i.z)*i.nz)}return r+.012}},jn=n=>Ri.find(t=>t.id===n),Ee=0,Tl=[],Wo=[],Xo=[],Ae={push:(n,t=1/0)=>Wo.push([...n,Ee,t])},Ei={push:(n,t=1/0)=>Xo.push([...n,Ee,t])},ae=(n,t,e,i)=>Tl.push([n,t,e,i,Ee]),Xn=(n,t,e,i,r,s=r,o=1)=>Tl.push([n,t,e,i,Ee,r+o,s+o]),ko=.06;function Gh(n,t,e=0,i=.3){let r=0;for(let[s,o,a,l,c]of Wo)c<1/0&&c>r&&(l===e||l===2&&e>=0)&&Math.hypot(n-s,t-o)<a+i&&(r=c);for(let[s,o,a,l,c,h]of Xo)h<1/0&&h>r&&(c===e||c===2&&e>=0)&&n>s-i&&n<o+i&&t>a-i&&t<l+i&&(r=h);return r}function Bd(n,t,e,i,r=.3){let s=0;for(let[o,a,l,c,h]of Wo)h<=i+ko&&h>s&&(c===e||c===2&&e>=0)&&Math.hypot(n-o,t-a)<l+r&&(s=h);for(let[o,a,l,c,h,f]of Xo)f<=i+ko&&f>s&&(h===e||h===2&&e>=0)&&n>o-r&&n<a+r&&t>l-r&&t<c+r&&(s=f);return s}var Bo=[47.2,-8.6,1.7,.5],Vh=(n,t,e,i)=>!e&&Math.abs(i-Bo[3])<.1&&Math.hypot(n-Bo[0],t-Bo[1])<Bo[2]+.3,Hh=n=>["gym","ball","terw","tere","yard"].includes(n)||Ho(n)?6.4:1.3;function tr(n,t=0,e=0,i=.32){let r=Ci(n.x,n.z,t)+e;for(let s=0;s<3;s++){for(let[o,a,l,c,h,f,d]of Tl){if((h===2?t<0:h!==t)||n.x<Math.min(o,l)-i||n.x>Math.max(o,l)+i||n.z<Math.min(a,c)-i||n.z>Math.max(a,c)+i)continue;let p=l-o,x=c-a,y=((n.x-o)*p+(n.z-a)*x)/(p*p+x*x);if(y=Math.max(0,Math.min(1,y)),f!==void 0&&r>f+(d-f)*y-ko)continue;let m=n.x-o-p*y,g=n.z-a-x*y,M=Math.hypot(m,g);M<i&&M>1e-6&&(n.x+=m/M*(i-M),n.z+=g/M*(i-M))}for(let[o,a,l,c,h]of Wo){if((c===2?t<0:c!==t)||h<=e+ko)continue;let f=n.x-o,d=n.z-a,p=Math.hypot(f,d)||1e-4;p<l+i&&(n.x=o+f/p*(l+i),n.z=a+d/p*(l+i))}for(let[o,a,l,c,h,f]of Xo){if((h===2?t<0:h!==t)||f<=e+ko)continue;let d=n.x-(o-i),p=a+i-n.x,x=n.z-(l-i),y=c+i-n.z;if(d>0&&p>0&&x>0&&y>0){let m=Math.min(d,p,x,y);m===d?n.x=o-i:m===p?n.x=a+i:m===x?n.z=l-i:n.z=c+i}}}n.x=Math.max(Qs.x0+.7,Math.min(Qs.x1-.7,n.x)),n.z=Math.max(Qs.z0+.7,Math.min(Qs.z1-.7,n.z))}function vy(n,t,e,i,r){if(n==="yard"||n==="balcony")return Math.abs(t)<6.2&&e>8.4&&e<12.9?i<ee-.2&&Math.abs(t)<5.6&&e<11.1?ee-.26:ot+7.15+mn:99;if(n==="terw"||n==="tere")return 99;let s=Vo[n];return s?r<0?e<=s.z1?ot+s.h-.32:ot+ri:!r&&e>=s.z0?ee-.28:ot+ri:r<0?Qe+Ts:r?ee+Ks:ot+(n==="gym"||n==="ball"?ri:Mn)}function Wh(n,t,e,i,r,s=.2){let o=Ze(n,e,i),a=Ci(n,e,i);if(t<a+s||t>vy(o,n,e,t,i)-s||r!==o&&t>(i<0?Qe:i?ee:ot)+2.8&&!(r==="yard"&&o==="balcony"))return!1;for(let[l,c,h,f,d,p,x]of Tl){if((d===2?i<0:d!==i)||n<Math.min(l,h)-s||n>Math.max(l,h)+s||e<Math.min(c,f)-s||e>Math.max(c,f)+s)continue;let y=h-l,m=f-c,g=Math.max(0,Math.min(1,((n-l)*y+(e-c)*m)/(y*y+m*m)));if(Math.hypot(n-l-y*g,e-c-m*g)<s&&!(t>p+(x-p)*g+.1))return!1}for(let[l,c,h,f,d]of Wo)if((f===2?i>=0:f===i)&&t<a+d+.1&&Math.hypot(n-l,e-c)<h+s)return!1;for(let[l,c,h,f,d,p]of Xo)if((d===2?i>=0:d===i)&&t<a+p+.1&&n>l-s&&n<c+s&&e>h-s&&e<f+s)return!1;return!0}var $r=[],vn=(n,t,e,i,r)=>{let s=r||[n-Math.sin(e||0)*.85,t-Math.cos(e||0)*.85];$r.push({x:n,z:t,yaw:e,h:i,out:s,lv:Ee})},Xh=[[-48,1.5,26,0,ot+5],[-37,1.5,24,0,ot+5],[-48,-11.7,11,0],[-35.25,-12,16,2],[35.25,-12,16,2],[-48,-11.7,5,1],[38,1.5,10,0],[49,1.5,10,0],[44.5,-12,22,0,ot+5.5],[52,-12,18,0,ot+5.5],[38,1.5,9,1],[49,1.5,9,1],[-26,-16.5,7,-1],[-15.5,-16.5,7,-1],[-5,-16.5,7,-1],[5,-16.5,7,-1],[15.5,-16.5,7,-1],[26,-16.5,7,-1],[-23,-9,14,-1],[-7.5,-8.5,10,-1],[8,-8.5,6,-1],[23,-8.5,12,-1],[-35.25,-16.8,8,-1],[35.25,-16.8,8,-1],[-10.8,-13,16,2],[10.8,-13,9,0],[-10.1,-3.4,9,1],[-10.1,3.4,9,1],[0,4,7,1],[0,-5.4,7,1],[10.1,0,11,1],[0,4,8],[0,-5.4,7],[10.1,0,13],[-10.1,-3.4,10],[-10.1,3.4,10],[-19.6,-3.5,8],[-26.4,-3.5,8],[-23,4.75,9],[19.6,3.1,8],[26.4,3.1,8],[23,-5.1,4]],by={hall:"low",oval:"low",gallery:"low",library:"low",big:"w",cab:"w",dining:"e",cinema:"e",stairs:"st",garden:"gd",ugal:"up",uhall:"up",ubed:"up",uoval:"up",ball:"pw",book:"pw",wst:"sw",obs:"ob",pool:"pe",gym:"pe",est:"se",game:"gm",terw:"ter",tere:"ter",tun:"dn",safe:"dn",sit:"dn",club:"dn",gar:"dn"},Sy={yard:"low w e st gd up front rear pw pe sw se ob gm ter",ball:"pw sw w front low",book:"pw sw rear",wst:"sw pw ob ter dn w front",obs:"ob sw rear ter",pool:"pe se e front low",gym:"pe se rear",est:"se pe gm ter dn e front",game:"gm se front",terw:"ter up sw front rear",tere:"ter up se front rear",tun:"dn sw se",safe:"dn",sit:"dn",club:"dn",gar:"dn",balcony:"up front low",hall:"low w e front rear",oval:"low rear gd",gallery:"low w st front pw",library:"low e gd front pe",big:"w low front pw sw",cab:"w low front pw sw",dining:"e low front pe se",cinema:"e low pe",garden:"gd low rear",stairs:"st low up rear front",ugal:"up st front ter rear",uhall:"up front rear",ubed:"up front ter",uoval:"up rear"},Yh=n=>by[n],qh=n=>Sy[n].split(" ");function kd(n,t){let e=ot,i=Mn,r={};for(let u of["ext","low","w","e","st","gd","up","front","rear","pw","pe","sw","se","ob","gm","ter","dn"])r[u]=new Oo(t);let s=r.low,o=r.w,a=r.e,l=qr(21),c=ot+5.2,h=u=>{e=u?ee:ot,i=u?Ks:Mn,Ee=u?1:0},f=u=>{e=u?Qe:ot,i=u?Ts:Mn,Ee=u?-1:0};function d(u,_,v,A,b,I=0,N=!1,B=0,X=_.L,Y=v){let O=new Set([B,X]),D=new Set([v,A]);if(_ instanceof ts)for(let k=0;k<=96;k++){let $=k/96*_.L;$>B&&$<X&&O.add($)}for(let k of b){for(let $ of[k.u0,k.u1])$>B&&$<X&&O.add($);for(let $ of[k.v0,k.v1])$>v&&$<A&&D.add($)}let F=[...O].sort((k,$)=>k-$),H=[...D].sort((k,$)=>k-$);for(let k=0;k+1<F.length;k++)for(let $=0;$+1<H.length;$++){let At=(F[k]+F[k+1])/2,$t=(H[$]+H[$+1])/2;if(F[k+1]-F[k]<1e-5||b.some(Ue=>At>Ue.u0&&At<Ue.u1&&$t>Ue.v0&&$t<Ue.v1))continue;let de=_.at(F[k]),Me=_.at(F[k+1]),zt=N?-1:1,De=(Ue,kn)=>[Ue.x+Ue.nx*I,kn,Ue.z+Ue.nz*I],Ye=Ue=>[Ue.nx*zt,0,Ue.nz*zt],Sn=[De(de,H[$]),De(Me,H[$]),De(Me,H[$+1]),De(de,H[$+1])],xe=[[F[k],H[$]-Y],[F[k+1],H[$]-Y],[F[k+1],H[$+1]-Y],[F[k],H[$+1]-Y]],pe=[Ye(de),Ye(Me),Ye(Me),Ye(de)];N&&(Sn=[Sn[1],Sn[0],Sn[3],Sn[2]],xe=[xe[1],xe[0],xe[3],xe[2]],pe=[pe[1],pe[0],pe[3],pe[2]]),s.quad(u,Sn,xe,pe)}}function p(u,_,v,A,b,I=[],N=e){let B=_ instanceof ts?72:1,X=[[0,_.L]];for(let Y of I)X=X.flatMap(([O,D])=>Y.u1<=O||Y.u0>=D?[[O,D]]:[[O,Y.u0],[Y.u1,D]].filter(F=>F[1]-F[0]>.02));for(let[Y,O]of X){let D=Math.max(1,Math.round(B*(O-Y)/_.L));for(let F=0;F<D;F++){let H=_.at(Y+(O-Y)*F/D),k=_.at(Y+(O-Y)*(F+1)/D),$=Math.hypot(k.x-H.x,k.z-H.z),At=-(k.z-H.z)/$,$t=(k.x-H.x)/$;s.box(u,(H.x+k.x)/2+At*(b/2-.01),N+v+A/2,(H.z+k.z)/2+$t*(b/2-.01),$+(B>1?.02:0),A,b,Math.atan2(At,$t))}}}let x=[[0,1],[1,1],[1,0],[0,0]];function y(u,_,v=t.trim){d(_,u,e,e+i,u.open.map(B=>({...B,v0:B.v0+e,v1:B.v1+e})));let A=u.open.filter(B=>B.v0<.1),b=u.open.filter(B=>B.v0<.95),I=B=>({u0:B.u0-.14,u1:B.u1+.14});p(t.trim,u,0,.2,.05,A.map(I)),p(t.trim,u,.92,.07,.05,b.map(I)),p(v,u,.2,.72,.02,b.map(I)),p(t.trim,u,i-.24,.24,.14),p(t.trim,u,i-.34,.11,.07);let N=u instanceof ts?48:1;for(let B=0;B<N;B++){let X=u.at(u.L*B/N),Y=u.at(u.L*(B+1)/N),O=.03,D=e+i-.34,F=D-.9;s.quad(t.ao,[[X.x+X.nx*O,F,X.z+X.nz*O],[Y.x+Y.nx*O,F,Y.z+Y.nz*O],[Y.x+Y.nx*O,D,Y.z+Y.nz*O],[X.x+X.nx*O,D,X.z+X.nz*O]],[[0,1],[1,1],[1,.15],[0,.15]],[X.nx,0,X.nz]);let H=.85,k=e+.012;s.quad(t.ao,[[X.x,k,X.z],[X.x+X.nx*H,k,X.z+X.nz*H],[Y.x+Y.nx*H,k,Y.z+Y.nz*H],[Y.x,k,Y.z]],[[0,0],[0,1],[1,1],[1,0]],[0,1,0])}}function m(u,_,v,A,b,I,N,B=t.trim){let X=Math.cos(v),Y=Math.sin(v),O=D=>[u+D*X,_-D*Y];for(let D of[-1,1]){let[F,H]=O(D*(A/2+.07));s.box(B,F,e+(b+I)/2,H,.14,I-b,N,v)}s.box(B,u,e+I+.09,_,A+.28,.18,N,v),s.box(B,u,e+I+.21,_,A+.44,.07,N+.1,v),b>.05&&s.box(B,u,e+b-.05,_,A+.36,.1,N+.12,v)}function g(u,_,v,A,b,I,N=2,B=4){let X=Math.cos(v),Y=Math.sin(v);s.add(t.glass,new xn(A,I-b),u,e+(b+I)/2,_,v);for(let O=0;O<=N;O++){let D=-A/2+A*O/N;s.box(t.trim,u+D*X,e+(b+I)/2,_-D*Y,O%N?.035:.08,I-b,.05,v)}for(let O=0;O<=B;O++)s.box(t.trim,u,e+b+(I-b)*O/B,_,A,O%B?.035:.08,.05,v)}function M(u,_,v,A,b,I,N=1){let B=Math.cos(v),X=Math.sin(v);for(let Y of[-1,1]){let O=new xn(.42,b+.15,14,5),D=O.attributes.position;for(let H=0;H<D.count;H++){let k=D.getX(H),$=D.getY(H)/(b+.15)+.5,At=1-.45*Math.exp(-((($-.38)/.16)**2));D.setZ(H,Math.sin(k*44)*.035),D.setX(H,Y*.21+(k-Y*.21)*At)}O.computeVertexNormals();let F=Y*(A/2+.1);s.add(I,O,u+F*B,e+(b+.15)/2+.02,_-F*X,v)}s.box(I,u,e+b+.14,_,A+.8,.34,.16,v),s.box(t.gold,u,e+b+.33,_,A+.86,.05,.2,v)}function S(u,_,v,A,b,I,N=!0){let B=Math.cos(A),X=Math.sin(A),Y=(D,F)=>[u+D*B+F*X,v-D*X+F*B],O=(D,F,H,k,$,At,$t)=>{let[de,Me]=Y(F,k);s.box(D,de,_+H,Me,$,At,$t,A)};O(t.fake,0,I/2,0,b,I,.06);for(let D of[-1,0,1])O(t.trim,D*b/2,I/2,.03,D?.12:.04,I,.1);for(let D=0;D<=4;D++)O(t.trim,0,I*D/4,.03,b,D%4?.04:.12,.1);O(t.trim,0,-.1,.08,b+.4,.12,.26),N&&(O(t.trim,0,I+.16,.06,b+.4,.16,.22),O(t.trim,0,I+.27,.1,b+.6,.07,.34))}let E=(u,_,v,A,b,I=0)=>{let N=(u+_)/2,B=(v+A)/2,X=_-u,Y=A-v;s.slab(t.stone,N,b-.3,B,X,.3,Y),s.slab(t.stone,N,b-.34-I,B,X+.5,.33,Y+.5)},P={v0:0,v1:3},L={v0:.8,v1:3.5};function U(u,_){let v=Kn[u],A={n:new Qi(u+"-n",u,[v.x0,v.z0],[v.x1,v.z0],i,e,v.both?2:Ee),s:new Qi(u+"-s",u,[v.x1,v.z1],[v.x0,v.z1],i,e,v.both?2:Ee),w:new Qi(u+"-w",u,[v.x0,v.z1],[v.x0,v.z0],i,e,v.both?2:Ee),e:new Qi(u+"-e",u,[v.x1,v.z0],[v.x1,v.z1],i,e,v.both?2:Ee)};for(let[b,I,N,B]of _){let X=A[b],Y="ns".includes(b)?X.uOf(I,X.A[1]):X.uOf(X.A[0],I);X.open.push({u0:Y-N/2,u1:Y+N/2,...B})}return Ri.push(...Object.values(A)),A}let Z=U("hall",[["s",0,2,{v0:0,v1:3.1}],["s",-3.3,1.1,L],["s",3.3,1.1,L],["w",4,1.9,P],["e",4,1.9,P],["n",0,1.9,P]]),J=U("gallery",[["s",-12.3,1.4,L],["s",-7.9,1.4,L],["e",4,1.9,P],["w",-4.8,1.9,P],["n",-13.85,1.5,P]]),w=U("library",[["s",12.3,1.4,L],["s",7.9,1.4,L],["w",4,1.9,P],["e",.05,1.9,P],["n",13.4,1.5,P]]),R=Kn.oval,et=new ts("oval","oval",R.cx,R.cz,R.a,R.b,i);Ri.push(et);let ft=et.L/2,W={v0:.35,v1:3.6};et.open.push({u0:0,u1:.96,...P},{u0:et.L-.96,u1:et.L,...P});let ct=[ft-2.35,ft,ft+2.35];for(let u of ct)et.open.push({u0:u-.62,u1:u+.62,...W});let it=U("big",[["w",-2.5,1.9,P],["e",-4.8,1.9,P],["s",-23,1.9,P]]),pt=U("cab",[["n",-23,1.9,P],...[-19,-23,-27].map(u=>["s",u,1.4,L])]),mt=U("dining",[["e",.7,1.9,P],["w",.05,1.9,P],["n",18.6,1.9,P],...[19,23,27].map(u=>["s",u,1.4,L])]),ut=U("cinema",[["s",18.6,1.9,P]]);s=o;for(let u of Object.values(it))y(u,t.wallBig);for(let u of Object.values(pt))y(u,t.wallCab,t.wood);s=a;for(let u of Object.values(mt))y(u,t.wallDining);for(let u of Object.values(ut))y(u,t.wallCinema,t.wood);s=r.low;for(let u of Object.values(Z))y(u,t.wallHall);for(let u of Object.values(J))y(u,t.wallGallery);for(let u of Object.values(w))y(u,t.wallLibrary,t.wood);y(et,t.wallOval),s=r.st,i=9.1;let vt=U("stairs",[["s",-13.85,1.5,P],["s",-7.7,1.5,{v0:5.1,v1:8.1}],["n",-10.8,2.2,{v0:3.7,v1:7.9}]]);for(let u of Object.values(vt))y(u,t.wallHall);i=Mn,s=r.gd;let Et={v0:.5,v1:4},Vt=U("garden",[["s",13.4,1.5,P],...[8.3,10.8,13.3].map(u=>["n",u,1.8,Et]),...[-11.2,-14.7].flatMap(u=>[["e",u,2,Et],["w",u,2,Et]])]);for(let u of Object.values(Vt))y(u,t.wallGarden);h(!0),s=r.up;let te={v0:.8,v1:3},lt=U("uhall",[["s",0,1.6,P],["s",-3.3,1.1,te],["s",3.3,1.1,te],["w",4,1.9,P],["e",4,1.9,P],["n",0,1.9,P]]),wt=U("ugal",[["w",-6,1.5,P],["s",-12.3,1.3,te],["s",-7.9,1.3,te],["e",4,1.9,P],["n",-7.7,1.5,P]]),Ot=U("ubed",[["e",2,1.5,P],["s",12.3,1.3,te],["s",7.9,1.3,te],["w",4,1.9,P]]),Jt=new ts("uoval","uoval",R.cx,R.cz,R.a,R.b,i,e,1);Ri.push(Jt),Jt.open.push({u0:0,u1:.96,...P},{u0:et.L-.96,u1:et.L,...P});for(let u of ct)Jt.open.push({u0:u-.62,u1:u+.62,v0:.5,v1:3});for(let u of Object.values(lt))y(u,t.wallHall);for(let u of Object.values(wt))y(u,t.wallUp);for(let u of Object.values(Ot))y(u,t.wallBed);y(Jt,t.wallYellow),h(!1);let qt={v0:.8,v1:7.4},Ht={v0:5.1,v1:8.1},he={v0:3.7,v1:7.9},Kt={v0:3.6,v1:7.4},G={v0:.5,v1:4},Ct=[-53,-48.5,-44,-39.5,-35],dt=Ct.map(u=>-u),Mt=(u,_,v,A)=>_.map(b=>[u,b,v,A]);i=ri;let xt=U("ball",[["e",-2.5,1.9,P],["n",-35.25,1.9,P],["n",-46.5,1.9,P],...Mt("s",Ct,1.7,qt),...Mt("w",[-2,5],1.7,qt)]),Bt=U("gym",[["w",-7,1.6,P],["s",53,1.9,P],...Mt("n",[44,52],1.7,Kt),...Mt("e",[-14.5,-9.5],1.7,Kt)]),Ft=U("wst",[["s",-35.25,1.9,P],["w",-7,1.6,P],["w",-7,1.6,Ht],["e",-7,1.6,Ht],["n",-35.25,2.2,he]]),Xt=U("est",[["s",35.25,1.9,P],["e",-7,1.6,P],["s",35.25,1.9,Ht],["w",-7,1.6,Ht],["n",35.25,2.2,he]]);i=Mn;let me=U("book",[["e",-7,1.6,P],["s",-46.5,1.9,P],...Mt("n",[-52,-44],1.4,L),...Mt("w",[-14.5,-9.5],1.4,L)]),z=U("pool",[["w",.7,1.9,P],["n",35.25,1.9,P],["n",53,1.9,P],...Mt("s",dt,2.2,G),...Mt("e",[-2,5],2.2,G)]);h(!0);let T=U("obs",[["e",-7,1.6,P]]),at=U("game",[["n",35.25,1.9,P],...Mt("s",dt,1.4,te),...Mt("e",[-2,5],1.4,te)]);f(!0);let ht={safe:-23,sit:-7.5,club:8,gar:23},bt=U("tun",[["w",-16.8,1.9,P],["e",-16.8,1.9,P],...Mt("s",Object.values(ht),1.9,P)]),yt=U("safe",[["n",-23,1.9,P]]),le=U("sit",[["n",-7.5,1.9,P],["e",-9,1.9,P]]),ie=U("club",[["n",8,1.9,P],["w",-9,1.9,P],["e",-9,1.9,P]]),It=U("gar",[["n",23,1.9,P],["w",-9,1.9,P]]),Rt=(u,_,v,A)=>{s=_;for(let b of Object.values(u))y(b,v,A)};Rt(bt,r.dn,t.wallTun),Rt(yt,r.dn,t.wallSafe,t.wood),Rt(le,r.dn,t.wallSit,t.wood),Rt(ie,r.dn,t.wallClub,t.dark),Rt(It,r.dn,t.concrete),f(!1),i=ri,Rt(xt,r.pw,t.wallBall),Rt(Bt,r.pe,t.wallGym,t.wood),Rt(Ft,r.sw,t.wallHall),Rt(Xt,r.se,t.wallHall),i=Mn,Rt(me,r.pw,t.wallBook,t.wood),Rt(z,r.pe,t.wallPool),h(!0),Rt(T,r.ob,t.wallNight,t.navy),Rt(at,r.gm,t.wallGame,t.wood),h(!1),s=r.low;for(let u of Ri){for(let _ of u.open)u.block.push({u0:_.u0-(_.v0>.1&&u.room!=="hall"?.5:.3),u1:_.u1+(_.v0>.1&&u.room!=="hall"?.5:.3),v0:_.v0-.2,v1:_.v1+.45});for(Ee of u.lv===2?[0,1]:[u.lv]){let _=u instanceof ts?48:1,v=u.open.filter(b=>u.lv===2&&Ee?b.v0===5.1:b.v0<.1),A=[0,u.L,...v.flatMap(b=>[b.u0,b.u1])];for(let b=1;b<_;b++)A.push(u.L*b/_);A=A.sort((b,I)=>b-I);for(let b=0;b+1<A.length;b++){let I=(A[b]+A[b+1])/2;if(A[b+1]-A[b]<.001||v.some(X=>I>X.u0&&I<X.u1))continue;let N=u.at(A[b]),B=u.at(A[b+1]);ae(N.x,N.z,B.x,B.z)}}}Ee=0,m(0,8.25,0,2,0,3.1,.6),m(-5,4,Math.PI/2,1.9,0,3,.6),m(5,4,Math.PI/2,1.9,0,3,.6),m(0,-.31,0,1.9,0,3,.82),m(-15.5,-4.8,Math.PI/2,1.9,0,3,1.1),m(15.5,.05,Math.PI/2,1.9,0,3,1.1),m(-23,1.25,0,1.9,0,3,.6),m(18.6,-2,0,1.9,0,3,.6),m(-13.85,-8.5,0,1.5,0,3,1.1),m(13.4,-8.5,0,1.5,0,3,1.1);for(let[u,_]of[[-13.85,0],[13.4,0],[-7.7,1]])for(let v of[-.75,.75])Ee=_,ae(u+v,-8,u+v,-9);Ee=0;for(let u of[-1,1])ae(u,8,u,8.5),ae(u*5.25,3.05,u*4.75,3.05),ae(u*5.25,4.95,u*4.75,4.95),ae(u*.95,0,u*.95,-.65),ae(-15,-4.8+u*.95,-16,-4.8+u*.95),ae(15,.05+u*.95,16,.05+u*.95),ae(-23+u*.95,1,-23+u*.95,1.5),ae(18.6+u*.95,-1.75,18.6+u*.95,-2.25);for(let[u,_,v,A]of[[-1,1,8,8.5],[-5.25,-4.75,3.05,4.95],[4.75,5.25,3.05,4.95],[-.95,.95,-.66,0],[-16,-15,-5.75,-3.85],[15,16,-.9,1],[-23.95,-22.05,1,1.5],[17.65,19.55,-2.25,-1.75],[-14.6,-13.1,-9,-8],[12.65,14.15,-9,-8]])E(u,_,v,A,e);for(let[u,_]of[[-3.3,1.1],[3.3,1.1],[-12.3,1.4],[-7.9,1.4],[12.3,1.4],[7.9,1.4],...[-27,-23,-19,19,23,27].map(v=>[v,1.4])])m(u,8.25,0,_,L.v0,L.v1,.58),g(u,8.3,0,_,L.v0,L.v1),Math.abs(u)>5&&M(u,7.86,0,_,L.v1,u<-15?t.curtainRed:u<0||u>15?t.curtain:t.curtainRed);for(let u of ct){let _=et.at(u),v=Math.atan2(_.nx,_.nz);m(_.x-_.nx*.22,_.z-_.nz*.22,v,1.24,W.v0,W.v1,.56),g(_.x-_.nx*.24,_.z-_.nz*.24,v,1.24,W.v0,W.v1),M(_.x+_.nx*.16,_.z+_.nz*.16,v,1.24,W.v1,t.curtain)}{s=r.up,h(!0),m(0,8.25,0,1.6,0,3,.6),m(-5,4,Math.PI/2,1.9,0,3,.6),m(5,4,Math.PI/2,1.9,0,3,.6),m(0,-.31,0,1.9,0,3,.82),m(-7.7,-8.5,0,1.5,0,3,1.1);for(let[u,_,v,A]of[[-.8,.8,8,8.5],[-5.25,-4.75,3.05,4.95],[4.75,5.25,3.05,4.95],[-.95,.95,-.66,0],[-8.45,-6.95,-9,-8]])E(u,_,v,A,e);for(let u of[-1,1])ae(u*.8,8,u*.8,8.5),ae(u*5.25,3.05,u*4.75,3.05),ae(u*5.25,4.95,u*4.75,4.95),ae(u*.95,0,u*.95,-.65);for(let[u,_]of[[-3.3,1.1],[3.3,1.1],[-12.3,1.3],[-7.9,1.3],[12.3,1.3],[7.9,1.3]])m(u,8.25,0,_,.8,3,.58),g(u,8.3,0,_,.8,3,2,3),Math.abs(u)>5&&M(u,7.86,0,_,3,u<0?t.curtain:t.curtainBlue);for(let u of ct){let _=Jt.at(u),v=Math.atan2(_.nx,_.nz);m(_.x-_.nx*.22,_.z-_.nz*.22,v,1.24,.5,3,.56),g(_.x-_.nx*.24,_.z-_.nz*.24,v,1.24,.5,3,2,3),M(_.x+_.nx*.16,_.z+_.nz*.16,v,1.24,3,t.curtain)}h(!1),s=r.st,m(-10.8,-17.25,0,2.2,3.7,7.9,.58),g(-10.8,-17.3,0,2.2,3.7,7.9,3,5),s=r.gd;for(let u of[8.3,10.8,13.3])m(u,-17.25,0,1.8,.5,4,.58),g(u,-17.3,0,1.8,.5,4,2,4);for(let u of[-11.2,-14.7])for(let _ of[6.35,15.25])m(_,u,Math.PI/2,2,.5,4,.58),g(_,u,Math.PI/2,2,.5,4,2,4);s=r.low}{let u=(A,b,I,N,B,X,Y=0,O=e)=>{s=A;let D=e;e=O,Ee=Y;let F=N==="x";m(b,I,F?0:Math.PI/2,B,O===ee+.06?-.065:0,3,X+.1);let H=O===ee+.06?.06:0;F?E(b-B/2,b+B/2,I-X/2,I+X/2,e,H):E(b-X/2,b+X/2,I-B/2,I+B/2,e,H);for(let k of[-B/2,B/2])F?ae(b+k,I-X/2,b+k,I+X/2):ae(b-X/2,I+k,b+X/2,I+k);e=D,Ee=0};u(r.pw,-30.5,-2.5,"z",1.9,1),u(r.pe,30.5,.7,"z",1.9,1),u(r.sw,-35.25,-5.25,"x",1.9,.5),u(r.se,35.25,-5.25,"x",1.9,.5),u(r.sw,-39.75,-7,"z",1.6,.5),u(r.se,39.75,-7,"z",1.6,.5),u(r.pw,-46.5,-5.25,"x",1.9,.5),u(r.pe,53,-5.25,"x",1.9,.5),u(r.sw,-39.75,-7,"z",1.6,.5,1,ee),u(r.se,35.25,-5.25,"x",1.9,.5,1,ee),u(r.sw,-30.75,-7,"z",1.6,.5,1,ee+.06),u(r.se,30.75,-7,"z",1.6,.5,1,ee+.06),u(r.up,-15.25,-6,"z",1.5,.5,1,ee+.06),u(r.up,15.25,2,"z",1.5,.5,1,ee+.06);for(let A of Object.values(ht))u(r.dn,A,-14.75,"x",1.9,.5,-1,Qe);u(r.dn,-30.75,-16.8,"z",1.9,.5,-1,Qe),u(r.dn,30.75,-16.8,"z",1.9,.5,-1,Qe),u(r.dn,0,-9,"z",1.9,.5,-1,Qe),u(r.dn,15.5,-9,"z",1.9,.5,-1,Qe);let _=(A,b,I,N,B,X,Y,O,D=ot)=>{s=A;let F=e;e=D;let H=b==="s"||b==="n",k=b==="s"?8.25:b==="n"?-18.25:b==="w"?-56.25:56.25,$=b==="s"||b==="e"?.05:-.05,At=H?0:Math.PI/2;H?m(I,k,At,N,B.v0,B.v1,.58):m(k,I,At,N,B.v0,B.v1,.58),H?g(I,k+$,At,N,B.v0,B.v1,X,Y):g(k+$,I,At,N,B.v0,B.v1,X,Y),O&&(H?M(I,k-Math.sign($)*.39,At,N,B.v1,O):M(k-Math.sign($)*.39,I,At,N,B.v1,O)),e=F};for(let A of Ct)_(r.pw,"s",A,1.7,qt,2,7,t.curtainRed);for(let A of[-2,5])_(r.pw,"w",A,1.7,qt,2,7,t.curtainRed);for(let A of[-52,-44])_(r.pw,"n",A,1.4,L,2,4,t.curtain);for(let A of[-14.5,-9.5])_(r.pw,"w",A,1.4,L,2,4,t.curtain);for(let A of dt)_(r.pe,"s",A,2.2,G,3,3),_(r.gm,"s",A,1.4,te,2,3,t.curtainBlue,ee);for(let A of[-2,5])_(r.pe,"e",A,2.2,G,3,3),_(r.gm,"e",A,1.4,te,2,3,t.curtainBlue,ee);for(let A of[44,52])_(r.pe,"n",A,1.7,Kt,2,4);for(let A of[-14.5,-9.5])_(r.pe,"e",A,1.7,Kt,2,4);_(r.sw,"n",-35.25,2.2,he,3,5),_(r.se,"n",35.25,2.2,he,3,5);let v=(A,b,I,N,B,X=t.ceil)=>{let Y=Kn[b];s=A,I&&s.floor(I,Y.x0,Y.x1,Y.z0,Y.z1,N),B&&s.floor(X,Y.x0,Y.x1,Y.z0,Y.z1,N+B,!1)};v(r.pw,"ball",t.parquet,ot,ri),v(r.pw,"book",t.parquet,ot,Mn),v(r.pe,"gym",t.parquet,ot,ri),v(r.pe,"pool",null,ot,Mn),v(r.ob,"obs",t.carpetDark,ee,Ks,t.stars),v(r.gm,"game",t.parquet,ee,Ks),v(r.sw,"wst",null,ot,ri),v(r.se,"est",null,ot,ri),v(r.dn,"tun",t.marble,Qe,Ts),v(r.dn,"safe",t.stone,Qe,Ts),v(r.dn,"sit",t.carpetDark,Qe,Ts),v(r.dn,"club",t.dark,Qe,Ts,t.dark),v(r.dn,"gar",t.concrete,Qe,Ts,t.concrete);{let A=Kn.pool,b=gi;s=r.pe;for(let[B,X,Y,O]of[[A.x0,b.x0,A.z0,A.z1],[b.x1,A.x1,A.z0,A.z1],[b.x0,b.x1,A.z0,b.z0],[b.x0,b.x1,b.z1,A.z1]])s.floor(t.tile,B,X,Y,O,ot);let I=ot-b.d,N=b.x0+4;s.quad(t.azure,[[b.x0,ot,b.z1],[N,I,b.z1],[N,I,b.z0],[b.x0,ot,b.z0]],[[0,0],[4,0],[4,8],[0,8]]),s.floor(t.azure,N,b.x1,b.z0,b.z1,I);for(let[B,X]of[[[b.x0,b.z0],[b.x1,b.z0]],[[b.x1,b.z0],[b.x1,b.z1]],[[b.x1,b.z1],[b.x0,b.z1]]])d(t.azure,new Qi("x","x",B,X,1),I,ot,[]);for(let B of[b.z0-.15,b.z1+.15])s.slab(t.trim,(b.x0+b.x1)/2,ot,B,b.x1-b.x0+.6,.03,.3);s.slab(t.trim,b.x1+.15,ot,1.5,.3,.03,b.z1-b.z0);for(let B of[-.5,1.5,3.5])s.floor(t.navy,N,b.x1,B-.1,B+.1,I+.01);s.floor(t.pool,b.x0+.3,b.x1,b.z0,b.z1,ot-.12)}}s=r.low;function ce(u,_,v){s=_;let A=15,b=(u.z0-u.z1)/A,I=u.h/A,N=u.xa-u.x0,B=u.x0+N/2,X=u.x1-N/2,Y=(u.x0+u.x1)/2,O=u.xb-u.xa;for(let zt=0;zt<A;zt++){let De=u.z0-b*(zt+.5),Ye=I*(zt+1),Sn=u.h+I*(A-zt),xe=b+.001;s.slab(t.trim,B,ot,De,N,Ye,xe),s.slab(t.red,B,ot+Ye,De,1.5,.012,xe),s.slab(t.trim,X,ot,De,N,Sn,xe),s.slab(t.red,X,ot+Sn,De,1.5,.012,xe)}let D=26,F=(u.z0-u.z1)/D,H=(ot-Qe)/D;for(let zt=0;zt<D;zt++){let De=u.z0-F*(zt+.5),Ye=ot-H*(zt+1);s.slab(t.stone,Y,Ye-.3,De,O,.3,F+.001),s.slab(t.red,Y,Ye,De,1.7,.012,F+.001)}s.slab(t.stone,Y,ot-.5,u.z0+.06,O,.494,.12),s.floor(t.marble,u.x0,u.x1,u.z0,u.zs,ot),s.box(t.trim,Y,ot+u.h-.16,(u.zn+u.z1)/2,u.x1-u.x0,.3,u.z1-u.zn),s.floor(t.stone,u.x0,u.x1,u.zn,u.z1,ot+u.h),s.box(t.trim,Y,ee-.13,(u.z0+u.zs)/2,u.x1-u.x0,.24,u.zs-u.z0),s.floor(t.stone,u.x0,u.x1,u.z0,u.zs,ee),s.floor(t.marble,u.x0,u.x1,u.zn,u.z1,Qe);let k=(zt,De,Ye=[])=>d(t.wallTun,new Qi("x","x",zt,De,1),Qe,ot,Ye),$=[{u0:0,u1:0,v0:Qe,v1:Qe+3}],At=(zt,De)=>($[0].u0=Math.abs(zt-De)-.95,$[0].u1=$[0].u0+1.9,$);k([u.x0,u.zn],[u.x1,u.zn]),k([u.x0,u.z1],[u.x0,u.zn],v>0?At(-16.8,u.z1):[]),k([u.x1,u.zn],[u.x1,u.z1],v<0?At(-16.8,u.zn):[]),k([u.xa,u.z1],[u.x0,u.z1]),k([u.x1,u.z1],[u.xb,u.z1]),k([u.xa,u.z0],[u.xa,u.z1]),k([u.xb,u.z1],[u.xb,u.z0]);let $t=ot+u.h;gn([u.xa,ot,u.z0],[u.xa,$t,u.z1]),gn([u.xa,$t,u.z1],[u.xb,$t,u.z1]),gn([u.xb,$t,u.z1],[u.xb,ee,u.z0]),gn([u.xb,ee,u.z0],[u.x0,ee,u.z0]),Ee=2,Xn(u.xa,u.z0,u.xa,u.z1,ot,$t),Xn(u.xb,u.z0,u.xb,u.z1,ee,$t),Xn(u.xa,u.z1,u.xb,u.z1,$t),Ee=0,ae(u.xb,u.z0,u.x1,u.z0),Ee=1,Xn(u.x0,u.z0,u.xb,u.z0,ee),Ee=-1,ae(u.xa,u.z0,u.xa,u.z1),ae(u.xb,u.z0,u.xb,u.z1),ae(u.x0,u.z1,u.xa,u.z1),ae(u.xb,u.z1,u.x1,u.z1),ae(u.x0,u.zn,u.x1,u.zn);for(let zt of[u.x0,u.x1])zt===u.x0==v>0?(ae(zt,u.zn,zt,-17.75),ae(zt,-15.85,zt,u.z1)):ae(zt,u.zn,zt,u.z1);Ee=0;let de=v<0?Ft:Xt,Me=(zt,De,Ye,Sn,xe)=>{let pe=zt===de.n||zt===de.s?[zt.uOf(De,zt.A[1]),zt.uOf(Ye,zt.A[1])]:[zt.uOf(zt.A[0],De),zt.uOf(zt.A[0],Ye)];zt.block.push({u0:Math.min(...pe),u1:Math.max(...pe),v0:Sn,v1:xe})};Me(de.n,u.x0,u.x1,0,u.h+.06);for(let zt=0;zt<A;zt++){let De=u.z0-b*zt;Me(de.w,De,De-b,0,I*(zt+1)+.06),Me(de.e,De,De-b,0,u.h+I*(A-zt)+.06)}for(let zt of[de.w,de.e])Me(zt,u.zn,u.z1,0,u.h+.06),Me(zt,u.z0,u.zs,4.8,5.2);Me(de.s,u.x0,u.x1,4.8,5.2)}for(let u of[-1,1])s.slab(t.wood,u*1.02,e,7.45,.07,3.05,.95),s.ball(t.gold,u*.95,e+1.1,7.1,.05,8);let gt=Kn;s.floor(t.marble,gt.hall.x0,gt.hall.x1,0,8,e),s.floor(t.parquet,gt.gallery.x0,gt.gallery.x1,-8,8,e),s.floor(t.parquet,gt.library.x0,gt.library.x1,-8,8,e),s=o;for(let u of["big","cab"])s.floor(t.parquet,gt[u].x0,gt[u].x1,gt[u].z0,gt[u].z1,e);s=a,s.floor(t.parquet,16,30,-1.75,8,e),s.floor(t.carpetDark,16,30,-8,-2.25,e);for(let u of["big","cab","dining","cinema"])s=u==="big"||u==="cab"?o:a,s.floor(t.ceil,gt[u].x0,gt[u].x1,gt[u].z0,gt[u].z1,e+i,!1);s=r.low;for(let u of["hall","gallery","library"])s.floor(t.ceil,gt[u].x0,gt[u].x1,gt[u].z0,gt[u].z1,e+i,!1);h(!0),s=r.up;for(let[u,_]of[["uhall",t.parquet],["ugal",t.parquet],["ubed",t.carpetBed]])s.floor(_,gt[u].x0,gt[u].x1,gt[u].z0,gt[u].z1,e),s.floor(t.ceil,gt[u].x0,gt[u].x1,gt[u].z0,gt[u].z1,e+i,!1);h(!1),s=r.st,s.floor(t.marble,-15,-6.6,-17,-9,ot),s.floor(t.ceil,-15,-6.6,-17,-9,ot+9.1,!1),s=r.gd,s.floor(t.tile,6.6,15,-17,-9,ot),s.floor(t.ceil,6.6,15,-17,-9,ot+Mn,!1),s.floor(t.sky,7.8,13.8,-15.8,-10.2,ot+Mn-.05,!1);for(let u=0;u<=6;u++)s.box(t.trim,7.8+u,ot+Mn-.07,-13,.07,.1,5.7);for(let u of[-15.8,-13,-10.2])s.box(t.trim,10.8,ot+Mn-.07,u,6.1,.1,.07);s=r.low;let Be=(u,_,v,A,b)=>{let I=new Vr(1,64);if(b){let N=I.attributes.position,B=I.attributes.uv;for(let X=0;X<N.count;X++)B.setXY(X,N.getX(X)*R.a*v,N.getY(X)*R.b*v)}I.scale(R.a*v,R.b*v,1),I.rotateX(A?-Math.PI/2:Math.PI/2),s.add(u,I,R.cx,_,R.cz)};Be(t.parquet,e,1,!0,!0),Be(t.ceil,e+i,1,!1),Be(t.carpetOval,e+.015,.74,!0);{let u=new Wn(1,.02,6,64);u.scale(R.a*.62,R.b*.62,2),u.rotateX(Math.PI/2),s.add(t.trim,u,R.cx,e+i-.02,R.cz)}h(!0),s=r.up,Be(t.parquet,e,1,!0,!0),Be(t.ceil,e+i,1,!1),Be(t.carpetOval,e+.015,.62,!0),h(!1),s=r.low,s.slab(t.redEdge,0,e,4,1.8,.012,7.7),s.slab(t.red,0,e,4,1.62,.02,7.7);let Zt=(u,_,v=1)=>{let A=Ee===1?.85:1.5*Math.min(1,v),b=e+i-A;s.cyl(t.gold,u,b,_,.02,.02,A,6);for(let[I,N,B]of[[.62*v,10,-.08],[.36*v,6,.28]]){let X=new Wn(I,.022,6,36);X.rotateX(Math.PI/2),s.add(t.gold,X,u,b+B,_);for(let Y=0;Y<N;Y++){let O=Y/N*2*Math.PI,D=u+Math.cos(O)*I,F=_+Math.sin(O)*I;s.cyl(t.trim,D,b+B,F,.02,.02,.12,6),s.ball(t.bulb,D,b+B+.16,F,.042,8),Y%2===0&&s.box(t.gold,u+Math.cos(O)*I/2,b+B,_+Math.sin(O)*I/2,I,.016,.016,-O)}}};Zt(0,4),Zt(0,-5.2),Zt(10.1,1),s.floor(t.sky,-11.7,-8.55,-5.6,5.6,e+i-.05,!1);for(let u=0;u<=7;u++)s.box(t.trim,-10.125,e+i-.07,-5.6+11.2*u/7,3.3,.1,u%7?.06:.16);for(let u of[-11.7,-10.125,-8.55])s.box(t.trim,u,e+i-.07,0,u===-10.125?.06:.16,.1,11.3);let Lt=(u,_,v,A,b,I,N,B=0,X=.05)=>s.add(u,new bl(b,I,N,2,X),_,v+I/2,A,B),St=(u,_,v,A,b=0)=>{let I=new xn(v,A);I.rotateX(-Math.PI/2),s.add(t.shade,I,u,e+.028,_,b)},Tt=(u,_,v,A,b)=>Ei.push([u-v/2,u+v/2,_-A/2,_+A/2],b),oe=(u,_,v,A,b,I,N=.06)=>{for(let B of[-1,1])for(let X of[-1,1])s.slab(u,_+B*(A/2-N/2),e,v+X*(b/2-N/2),N,I,N)},ne=(u,_,v,A)=>{for(let b of Ri){if(b.fy!==e||b instanceof ts)continue;let I=b.uOf(u,_),N=(u-b.A[0])*b.n[0]+(_-b.A[1])*b.n[1];N>0&&N<v+.14&&I>-v&&I<b.L+v&&b.block.push({u0:I-v,u1:I+v,v0:0,v1:A})}};for(let u of[-3.6,1]){St(-10.1,u,1.3,2.7),Lt(t.leather,-10.1,e+.36,u,.72,.14,2),oe(t.wood,-10.1,u,.64,1.9,.37),Tt(-10.1,u,.7,2,.5);for(let _ of[-.5,.5])vn(-10.1,u+_,null,.5,[-11.1,u+_])}for(let u of[-1,1]){let _=u*4.42,v=1.5;St(_,v,1,1.9),s.slab(t.stone,_,e+.82,v,.5,.05,1.35),s.slab(t.gold,_,e+.74,v,.42,.08,1.25),oe(t.gold,_,v,.42,1.25,.76,.05),Tt(_,v,.5,1.35),ne(_,v,.34,1.62),ne(_,v,.74,.9),s.cyl(t.trim,_,e+.87,v,.08,.15,.3,14);for(let A=0;A<26;A++){let b=l()*6.28,I=l()*.24;s.ball(A%3?t.leaf2:t.flower,_+Math.cos(b)*I,e+1.24+l()*.26,v+Math.sin(b)*I,.05+l()*.035,6)}}let jt=(u,_)=>{St(u,_,1,1),s.cyl(t.pot,u,e,_,.2,.28,.46,14);for(let v=0;v<16;v++){let A=v*2.4,b=.1+l()*.34;s.ball(v%2?t.leaf:t.leaf2,u+Math.cos(A)*b,e+.75+l()*.95,_+Math.sin(A)*b,.17+l()*.09,7)}Ae.push([u,_,.32]),ne(u,_,.71,1.96)};jt(-14.4,7.3),jt(-5.85,-7.4),jt(4.2,7.3),jt(-4.2,7.3);{St(0,-9.6,2.9,1.9),s.slab(t.wood,0,e+.74,-9.6,2.15,.07,1.12);for(let _ of[-1,1]){s.slab(t.wood,_*.76,e,-9.6,.56,.74,1);for(let v of[0,1,2])_>0&&v===2||(s.slab(t.wood,_*.76,e+.08+v*.21,-9.6-.5,.46,.18,.04),s.ball(t.gold,_*.76,e+.17+v*.21,-9.6-.53,.02,6))}s.slab(t.wood,0,e+.08,-9.6+.42,1,.66,.06);for(let _ of[-.72,0,.72])s.slab(t.gold,_,e+.14,-9.6+(_?.505:.455),_?.4:.7,.46,.012),s.slab(t.wood,_,e+.16,-9.6+(_?.51:.46),_?.36:.66,.42,.014);Tt(0,-9.6,2.15,1.12,.81),s.slab(t.leather,0,e+.81,-9.6-.05,.8,.008,.5),s.slab(t.paper,.06,e+.82,-9.6-.06,.24,.006,.32,.1),s.slab(t.navy,-.72,e+.81,-9.6,.2,.05,.28,.2),s.slab(t.red,-.72,e+.86,-9.6,.18,.04,.26,.05),s.cyl(t.gold,.8,e+.81,-9.6+.1,.09,.02,.3,12),s.cyl(t.green,.8,e+1.1,-9.6+.1,.19,.1,.16,16),St(0,-9.6-1.15,1.2,1.2),Lt(t.leather,0,e+.42,-9.6-1.1,.66,.14,.62),Lt(t.leather,0,e+.5,-9.6-1.42,.64,.85,.14);for(let _ of[-1,1])Lt(t.leather,_*.34,e+.5,-9.6-1.1,.09,.24,.5,0,.03);s.cyl(t.dark,0,e+.06,-9.6-1.1,.05,.05,.38,8),s.cyl(t.dark,0,e,-9.6-1.1,.32,.28,.06,10),Ae.push([0,-9.6-1.1,.38]),vn(0,-9.6-1.05,Math.PI,.56,[.95,-9.6-1.25]);for(let _ of[-1,1]){let v=_*1.75,A=-5.6;St(v,A,1.5,2.9),Lt(t.sofa,v,e+.1,A,.92,.34,2.15),Lt(t.sofa,v+_*.36,e+.3,A,.24,.56,2.15);for(let b of[-1,1])Lt(t.sofa,v,e+.2,A+b*1,.9,.44,.2),Lt(t.sofa,v-_*.06,e+.4,A+b*.46,.64,.14,.88),Lt(t.cushion,v+_*.14,e+.52,A+b*.7,.14,.36,.36);Tt(v,A,.95,2.2,.54);for(let b of[-.46,.46])vn(v-_*.08,A+b,_*Math.PI/2,.54,[v-_*.82,A+b])}St(0,-5.6,1.4,1.9),s.slab(t.wood,0,e+.4,-5.6,.85,.05,1.35),oe(t.wood,0,-5.6,.78,1.26,.4),s.cyl(t.trim,0,e+.45,-5.6,.14,.2,.08,16);for(let _=0;_<9;_++)s.ball(t.flower2,(l()-.5)*.26,e+.56+l()*.05,-5.6+(l()-.5)*.26,.055,7);Tt(0,-5.6,.85,1.35,.45)}let q=(u,_,v,A,b=!0)=>{let I=Math.cos(v),N=Math.sin(v),B=(Y,O,D,F,H,k,$)=>s.slab(Y,u+O*I+F*N,e+D,_-O*N+F*I,H,k,$,v);B(A,0,.42,0,.48,.07,.46),B(t.wood,0,.38,0,.5,.05,.48),B(A,0,.56,.215,.4,.46,.05);for(let Y of[-1,1])B(t.wood,Y*.22,0,.22,.045,1.08,.045),B(t.wood,Y*.22,0,-.2,.045,.4,.045);B(t.wood,0,1.04,.22,.5,.07,.05),Ae.push([u,_,.24],.49);let X=b?1:-1;vn(u,_,v,.49,[u+N*.8*X,_+I*.8*X])};s=o;{Zt(-19.6,-3.5,1.15),Zt(-26.4,-3.5,1.15);let u=new xn(6.4,9.6);u.rotateX(-Math.PI/2),u.rotateY(Math.PI/2),s.add(t.rug,u,-23,e+.014,-3.5);for(let I of[-20.4,-25.6]){St(I,-3.5,1.3,2.7),Lt(t.cushion,I,e+.36,-3.5,.72,.14,2),oe(t.gold,I,-3.5,.64,1.9,.37),Tt(I,-3.5,.7,2,.5);for(let N of[-.5,.5])vn(I,-3.5+N,null,.5,[I+(I<-23?.95:-.95),-3.5+N])}let _=-28,v=-6.1,A=new Ki;A.moveTo(-.75,.75),A.lineTo(.75,.75),A.lineTo(.75,-.1),A.bezierCurveTo(.75,-.7,.15,-.55,.05,-1.1),A.bezierCurveTo(-.05,-1.45,-.75,-1.4,-.75,-.9),A.closePath();let b=new Hr(A,{depth:.28,bevelEnabled:!1,curveSegments:10});b.rotateX(Math.PI/2),s.add(t.dark,b,_,e+1,v,0),St(_,v,2.4,3);for(let[I,N]of[[-.62,.6],[.62,.6],[-.4,-1]])s.cyl(t.dark,_+I,e,v+N,.04,.06,.74,8);s.slab(t.dark,_,e+.78,v+.86,1.5,.1,.26),s.slab(t.paper,_,e+.88,v+.87,1.3,.015,.2);for(let I=0;I<24;I++)[2,6,9,13,16,20].includes(I)||s.slab(t.dark,_-.62+I*.054,e+.892,v+.82,.022,.014,.11);s.slab(t.paper,_,e+1.02,v+.45,.5,.3,.02),s.slab(t.leather,_,e+.44,v+1.5,.8,.08,.36),oe(t.dark,_,v+1.5,.74,.3,.44,.05),Tt(_,v-.15,1.55,2.2),Ae.push([_,v+1.5,.26],.5),vn(_,v+1.5,0,.5,[_,v+2.35]),jt(-29.4,.4),jt(-16.6,.4),jt(-16.6,-7.4)}{Zt(-23,4.75,1.1);let u=-23,_=4.75;St(u,_,8.4,3.2);let v=new He(1,1,.08,40);v.scale(3.6,1,.95),s.add(t.wood,v,u,e+.76,_);let A=new He(1,1,.03,40);A.scale(3.45,1,.82),s.add(t.leather,A,u,e+.805,_);for(let b of[-1.9,0,1.9])s.slab(t.wood,u+b,e,_,.5,.72,.7);for(let[b,I]of[[-3,.5],[-2,.72],[-1,.85],[0,.88],[1,.85],[2,.72],[3,.5]])Ei.push([u+b-.5,u+b+.5,_-I,_+I],.82);for(let b of[-2.4,-1.2,0,1.2,2.4])for(let I of[-1,1])q(u+b,_+I*(1.28-Math.abs(b)*.09),I>0?0:Math.PI,t.leather),s.slab(t.paper,u+b,e+.82,_+I*.5,.22,.006,.3);q(u-4.05,_,-Math.PI/2,t.red),q(u+4.05,_,Math.PI/2,t.red);for(let b of[-1.7,1.7])s.cyl(t.gold,u+b,e+.82,_,.09,.02,.3,12),s.cyl(t.green,u+b,e+1.1,_,.19,.1,.16,14);jt(-29.4,7.3),jt(-16.6,2.1)}s=a;{Zt(19.6,3.1),Zt(26.4,3.1);let u=23,_=3.4,v=new xn(4.6,10.6);v.rotateX(-Math.PI/2),v.rotateY(Math.PI/2),s.add(t.rug,v,u,e+.014,_),St(u,_,9,2.6),s.slab(t.trim,u,e+.3,_,7.4,.44,1.36),s.slab(t.trim,u,e+.74,_,7.5,.04,1.46),oe(t.wood,u,_,7.1,1.1,.4,.1),Tt(u,_,7.5,1.46,.78);for(let A of[-3,-1.8,-.6,.6,1.8,3])for(let b of[-1,1])q(u+A,_+b*1.12,b>0?0:Math.PI,t.curtainRed),s.cyl(t.paper,u+A,e+.78,_+b*.5,.12,.14,.015,16),s.cyl(t.gold,u+A+.2,e+.78,_+b*.3,.035,.045,.13,8);q(u-4.15,_,-Math.PI/2,t.curtainRed),q(u+4.15,_,Math.PI/2,t.curtainRed);for(let A of[-2.4,0,2.4]){s.cyl(t.gold,u+A,e+.78,_,.08,.025,.34,10);for(let b of[-.14,0,.14])s.cyl(t.trim,u+A+b,e+1.12,_,.014,.014,.16,6),s.ball(t.bulb,u+A+b,e+1.3,_,.024,6);if(s.box(t.gold,u+A,e+1.12,_,.32,.02,.03),A)for(let b=0;b<8;b++)s.ball(b%2?t.flower2:t.leaf2,u+A-1.2*Math.sign(A)+(l()-.5)*.3,e+.88+l()*.1,_+(l()-.5)*.3,.07,6)}jt(29.4,7.3),jt(16.6,7.3),jt(29.4,-1.1)}{ut.e.block.push({u0:ut.e.L/2-2.4,u1:ut.e.L/2+2.4,v0:1,v1:4.05});let u=ut.e,_=u.L/2,v=u.at(_-2.35),A=u.at(_+2.35),b=Y=>[Y.x+Y.nx*.006,Y.z+Y.nz*.006],[I,N]=b(v),[B,X]=b(A);s.quad(t.paper,[[I,e+1.05,N],[B,e+1.05,X],[B,e+4,X],[I,e+4,N]]);for(let Y of[20.6,22.9,25.2])for(let O of[-1.65,-.55,.55,1.65]){let D=-5.12+O;s.slab(t.red,Y,e+.16,D,.66,.3,.74),s.slab(t.red,Y-.32,e+.3,D,.16,.8,.74);for(let F of[-1,1])s.slab(t.dark,Y-.02,e+.1,D+F*.46,.7,.56,.12);vn(Y+.02,D,-Math.PI/2,.48,[Y+.85,D])}for(let Y of[20.6,22.9,25.2])Tt(Y-.05,-5.12,.85,4.5,.48),St(Y,-5.12,1.6,5.4);for(let Y of[19,27.4])for(let O of[-7.9,-2.35]){let D=O<-5?1:-1;if(!(Y<20&&D<0)){s.box(t.gold,Y,e+2.5,O+D*.06,.16,.34,.1);{let F=D>0?ut.n:ut.s,H=F.uOf(Y,F.A[1]);F.block.push({u0:H-.12,u1:H+.12,v0:2.28,v1:2.86})}s.ball(t.bulb,Y,e+2.76,O+D*.12,.07,10)}}}s=r.low;let Ut=[],st,Pt=["#6d2a26","#274336","#2b3b58","#7a5a2c","#3c2a22","#8b7a5a","#4b2f49","#a08a5c","#5a2020","#1f3a40"];function Nt(u,_,v,A){let b=Math.cos(A),I=Math.sin(A),N=(F,H)=>[u+F*b+H*I,_-F*I+H*b],B=.4,X=3.25,Y=(F,H,k,$,At,$t,de)=>{let[Me,zt]=N(H,$);s.slab(F,Me,e+k,zt,At,$t,de,A)};Y(t.wood,0,0,.03,v,X,.05);for(let F of[-1,1])Y(t.wood,F*(v/2-.03),0,B/2,.07,X,B);Y(t.wood,0,X,B/2,v+.1,.12,B+.1),Y(t.wood,0,0,B/2,v,.5,B+.04);for(let F=0;F<7;F++){let H=.52+F*.39;Y(t.wood,0,H-.02,B/2,v-.1,.03,B-.02);let k=-v/2+.09;for(;k<v/2-.11;){let $=.028+l()*.034,At=.22+l()*.1;if(l()<.05){k+=.09;continue}let[$t,de]=N(k+$/2,B-.13);Ut.push([$t,e+H+.012+At/2,de,$*.94,At,.2,A,Pt[l()*Pt.length|0]]),k+=$}}let[O,D]=[N(-v/2,0),N(v/2,B+.03)];Ei.push([Math.min(O[0],D[0]),Math.max(O[0],D[0]),Math.min(O[1],D[1]),Math.max(O[1],D[1])])}for(let u of[-6.35,-3.15,3.25,6.1])Nt(15,u,u>6?2.45:3.15,-Math.PI/2);for(let u of[-4.75,4.85])s.slab(t.wood,14.84,e,u,.34,3.3,.09);w.e.block.push({u0:0,u1:w.e.L,v0:0,v1:3.5}),Nt(6.95,-8,2.9,0);{let u=w.n.uOf(6.95,-8);w.n.block.push({u0:u-1.6,u1:u+1.6,v0:0,v1:3.5})}Nt(11.88,-8,.95,0);{let u=w.n.uOf(11.88,-8);w.n.block.push({u0:u-.55,u1:u+.55,v0:0,v1:3.5})}{for(let A of[-1,1])s.slab(t.trim,10+A*.82,e,-8+.2,.34,1.2,.4);s.slab(t.trim,10,e+1.02,-8+.2,1.98,.24,.4),s.slab(t.stone,10,e+1.26,-8+.24,2.2,.07,.52),s.slab(t.dark,10,e,-8+.03,1.32,1.04,.05),s.slab(t.stone,10,e,-8+.5,2.1,.04,1);for(let[A,b]of[[-.12,.3],[.14,-.25],[0,.05]]){let I=new He(.055,.055,.7,8);I.rotateZ(Math.PI/2),s.add(t.trunk,I,10+A,e+.1+Math.abs(b)*.3,-8+.2,b)}for(let A=0;A<7;A++)s.add(t.fire,new $i(.05+l()*.05,.2+l()*.22,6),10+(l()-.5)*.5,e+.3,-8+.18);s.cyl(t.gold,10-.85,e+1.33,-8+.25,.06,.02,.26,10),s.cyl(t.trim,10-.85,e+1.59,-8+.25,.018,.018,.16,6),s.cyl(t.gold,10+.85,e+1.33,-8+.25,.06,.02,.26,10),s.cyl(t.trim,10+.85,e+1.59,-8+.25,.018,.018,.16,6),Ei.push([10-1.1,10+1.1,-8,-8+.55]);let v=w.n.uOf(10,-8);w.n.block.push({u0:v-1.15,u1:v+1.15,v0:0,v1:1.5})}{let u=new xn(4.2,6.2);u.rotateX(-Math.PI/2),s.add(t.rug,u,10.1,e+.014,-2.2);for(let _ of[-1,1]){let v=10.1+_*1.35,A=-4.6,b=-_*.5;St(v,A,1.5,1.5);let I=Math.cos(b),N=Math.sin(b),B=(Y,O)=>[v+Y*I+O*N,A-Y*N+O*I],X=(Y,O,D,F,H,k)=>{let[$,At]=B(Y,O);Lt(t.leather,$,e+D,At,F,H,k,b,.06)};X(0,0,.14,.8,.3,.8),X(0,.36,.3,.8,.75,.18),X(-.36,0,.3,.16,.36,.78),X(.36,0,.3,.16,.36,.78),Ae.push([v,A,.5],.46),vn(v,A,b,.46)}St(10.1,-.6,2.8,1.8),s.slab(t.wood,10.1,e+.73,-.6,2.1,.06,1.05),oe(t.wood,10.1,-.6,1.95,.92,.73,.09),Tt(10.1,-.6,2.1,1.05,.79),s.slab(t.navy,9.6,e+.79,-.6,.26,.06,.34,.3),s.slab(t.red,9.62,e+.85,-.6,.24,.05,.32,.1),s.slab(t.paper,10.2,e+.79,-.55,.42,.02,.3,-.1),s.cyl(t.gold,10.9,e+.79,-.6,.09,.02,.3,12),s.cyl(t.green,10.9,e+1.08,-.6,.19,.1,.16,16),s.cyl(t.wood,7.4,e,-4.9,.26,.05,.5,12);{let _=new Wn(.42,.025,6,32);_.rotateX(Math.PI/2),s.add(t.wood,_,7.4,e+.86,-4.9)}for(let _ of[0,1,2])s.cyl(t.wood,7.4+Math.cos(_*2.09)*.4,e,-4.9+Math.sin(_*2.09)*.4,.02,.02,.86,6);s.ball(t.globe,7.4,e+.88,-4.9,.36,26),St(7.4,-4.9,1.3,1.3),Ae.push([7.4,-4.9,.44])}let we=u=>{let _=new rl(new sn(1,1,1),new ji,u.length),v=new Ie,A=new di,b=new Jn,I=new Te;return u.forEach((N,B)=>{b.set(0,N[6],0),v.compose(new V(N[0],N[1],N[2]),A.setFromEuler(b),new V(N[3],N[4],N[5])),_.setMatrixAt(B,v),_.setColorAt(B,I.set(N[7]))}),_.computeBoundingSphere(),_};st=we(Ut),Ut.length=0;let Le=(u,_,v,A,b=.72,I=t.wood)=>{St(u,_,v+.6,A+.6),s.slab(I,u,e+b-.05,_,v,.05,A),oe(I,u,_,v-.1,A-.1,b-.05),Tt(u,_,v,A,b)},an=(u,_,v,A=t.flower,b=t.flower2)=>{s.cyl(t.trim,u,_,v,.07,.11,.24,12);for(let I=0;I<14;I++){let N=l()*6.28,B=l()*.17;s.ball(I%3?I%2?A:b:t.leaf2,u+Math.cos(N)*B,_+.32+l()*.18,v+Math.sin(N)*B,.045+l()*.025,6)}},ln=(u,_,v,A,b,I=t.cushion)=>{let N=Math.cos(v),B=Math.sin(v),X=(D,F,H,k,$,At,$t,de=.05)=>Lt(D,u+F*N+H*B,e+k,_-F*B+H*N,$,At,$t,v,de);St(u,_,A+.7,1.6,v),X(b,0,0,.1,A,.34,.9),X(b,0,.36,.3,A,.56,.22);for(let D of[-1,1])X(b,D*(A/2-.08),0,.2,.2,.44,.9),X(b,D*A*.23,-.05,.4,A*.42,.14,.62),X(I,D*A*.34,.16,.52,.34,.34,.13);let Y=Math.abs(N)*A/2+Math.abs(B)*.45,O=Math.abs(B)*A/2+Math.abs(N)*.45;Tt(u,_,Y*2,O*2,.54);for(let D of[-1,1]){let F=u+D*A*.23*N,H=_-D*A*.23*B;vn(F,H,v,.54,[F-B*.95,H-N*.95])}},Re=(u,_,v,A)=>{let b=Math.cos(v),I=Math.sin(v),N=(B,X,Y,O,D,F)=>Lt(A,u+B*b+X*I,e+Y,_-B*I+X*b,O,D,F,v,.06);St(u,_,1.5,1.5),N(0,0,.14,.8,.3,.8),N(0,.36,.3,.8,.75,.18),N(-.36,0,.3,.16,.36,.78),N(.36,0,.3,.16,.36,.78),Ae.push([u,_,.5],.46),vn(u,_,v,.46)},cn=(u,_,v,A)=>{let b=new xn(v,A);b.rotateX(-Math.PI/2),s.add(t.rug,b,u,e+.014,_)},gn=(u,_)=>{let v=_[0]-u[0],A=_[1]-u[1],b=_[2]-u[2],I=Math.hypot(v,b),N=Math.hypot(I,A);for(let[X,Y,O]of[[1,.09,t.wood],[.12,.05,t.trim]]){let D=new sn(N+.05,X>.5?.07:.05,Y);D.rotateZ(Math.atan2(A,I)),D.rotateY(Math.atan2(-b,v)),s.add(O,D,(u[0]+_[0])/2,(u[1]+_[1])/2+X,(u[2]+_[2])/2)}let B=Math.round(I/.24);for(let X=1;X<B;X++){let Y=X/B;s.box(t.trim,u[0]+v*Y,u[1]+A*Y+.55,u[2]+b*Y,.035,.9,.035)}for(let X of[u,_])s.slab(t.trim,X[0],X[1],X[2],.13,1.08,.13),s.ball(t.gold,X[0],X[1]+1.15,X[2],.075,10)};{s=r.st;let u=15,_=(si.z0-si.z1)/u,v=si.h/u,A=2.4;for(let I=0;I<u;I++){let N=si.z0-_*(I+.5),B=v*(I+1),X=si.h+v*(u-I),Y=_+.001;s.slab(t.trim,-13.8,ot,N,A,B,Y),s.slab(t.red,-13.8,ot+B,N,1.5,.012,Y),s.slab(t.trim,-7.8,ot,N,A,X-v*0,Y),s.slab(t.red,-7.8,ot+X,N,1.5,.012,Y)}s.slab(t.trim,-10.8,ot,-16,8.4,si.h-.02,2),s.floor(t.stone,-15,-6.6,-17,-15,ot+si.h),s.box(t.trim,-10.8,ee-.13,-9.8,8.4,.24,1.6),s.floor(t.stone,-15,-6.6,-10.6,-9,ee);{let I=(N,B,X,Y,O)=>{let D=N===vt.n||N===vt.s?[N.uOf(B,N.A[1]),N.uOf(X,N.A[1])]:[N.uOf(N.A[0],B),N.uOf(N.A[0],X)];N.block.push({u0:Math.min(...D),u1:Math.max(...D),v0:Y,v1:O})};I(vt.n,-15,-6.6,0,si.h+.06);for(let N=0;N<u;N++){let B=si.z0-_*N;I(vt.w,B,B-_,0,v*(N+1)+.06),I(vt.e,B,B-_,0,si.h+v*(u-N)+.06)}for(let N of[vt.w,vt.e])I(N,-17,-15,0,si.h+.06),I(N,-10.65,-9,4.8,5.2);I(vt.s,-15,-6.6,4.8,5.2),I(vt.w,-10.7,-10.5,4.8,6.3)}let b=ot+si.h;gn([-12.6,ot,-10.6],[-12.6,b,-15]),gn([-12.6,b,-15],[-9,b,-15]),gn([-9,b,-15],[-9,ee,-10.6]),gn([-9,ee,-10.6],[-15,ee,-10.6]),Ee=2,Xn(-12.6,-10.6,-12.6,-15,ot,b),Xn(-9,-10.6,-9,-15,ee,b),Xn(-12.6,-15,-9,-15,b),Ee=0,ae(-9,-10.6,-6.6,-10.6),Ee=1,Xn(-15,-10.6,-9,-10.6,ee),Ee=0,St(-10.8,-14,1.6,1.6),s.slab(t.stone,-10.8,ot,-14.2,.8,.9,.8),an(-10.8,ot+.9,-14.2),Tt(-10.8,-14.2,.8,.8);{let I=e;e=ee-.1,Zt(-10.8,-13,1.35),e=I}}{s=r.gd;let u=(_,v,A)=>{St(_,v,1.5,1.5),s.cyl(t.pot,_,e,v,.32,.42,.55,14),s.cyl(t.trunk,_,e+.5,v,.07,.05,1.7*A,7);for(let b=0;b<11;b++){let I=b*2.4,N=new $i(.16,1.25,4);N.scale(1,1,.25),N.translate(0,.62,0),N.rotateX(1.05+b%3*.28),s.add(b%2?t.leaf:t.leaf2,N,_,e+.5+1.7*A,v,I)}Ae.push([_,v,.45]),ne(_,v,1.3,3)};u(7.5,-16.2,1),u(14.1,-16.2,1.1),u(7.5,-9.9,.9),u(7.4,-13,.8),u(14.2,-13,.9),s.cyl(t.stone,10.8,e,-13,1.25,1.25,.45,28),s.cyl(t.water,10.8,e+.36,-13,1.08,1.08,.12,28),s.cyl(t.stone,10.8,e+.4,-13,.16,.12,.75,12),s.cyl(t.stone,10.8,e+1.1,-13,.15,.5,.12,18),s.cyl(t.water,10.8,e+1.19,-13,.45,.45,.05,18),Ae.push([10.8,-13,1.25]);for(let[_,v,A]of[[10.8,-16.1,Math.PI],[10.6,-9.85,0]]){s.slab(t.wood,_,e+.4,v,1.7,.07,.46);for(let b of[-.7,.7])s.slab(t.dark,_+b,e,v,.07,.4,.4);Tt(_,v,1.7,.46,.48);for(let b of[-.42,.42])vn(_+b,v,A,.48)}for(let[_,v]of[[9.2,-16.4],[12.5,-16.4],[14.4,-14.9],[14.4,-11.3],[7.2,-11.4],[7.2,-14.7]]){s.cyl(t.pot,_,e,v,.16,.22,.3,10);for(let A=0;A<9;A++){let b=A*2.4,I=.05+l()*.2;s.ball(A%3?t.leaf2:A%2?t.flower:t.flower2,_+Math.cos(b)*I,e+.4+l()*.28,v+Math.sin(b)*I,.09+l()*.05,6)}Ae.push([_,v,.25])}}h(!0),s=r.up,Zt(0,4,.95),cn(0,4,3.4,5.4),St(0,4,1.7,1.7),s.cyl(t.wood,0,e+.7,4,.62,.62,.05,28),s.cyl(t.wood,0,e,4,.3,.07,.7,12),Ae.push([0,4,.62],.75),an(0,e+.75,4,t.flower2,t.flower),ln(-3.95,1.45,-Math.PI/2,2,t.navy),ln(3.95,1.45,Math.PI/2,2,t.navy),jt(4.25,7.4),jt(-4.25,7.4);{Zt(-10.1,-3.6,.95),Zt(-10.1,3.6,.95);for(let u of[-2.6,1.6]){St(-10.1,u,1.3,2.7),Lt(t.curtainRed,-10.1,e+.36,u,.72,.14,2),oe(t.gold,-10.1,u,.64,1.9,.37),Tt(-10.1,u,.7,2,.5);for(let _ of[-.5,.5])vn(-10.1,u+_,null,.5,[-11.1,u+_])}jt(-14.4,7.3),jt(-14.4,-7.3),jt(-5.9,7.3),jt(-9.5,-7.4)}{Zt(10.1,0,.95),cn(9.6,-1.2,5,7);let u=13.5,_=-4;St(u,_,3.6,3.2),s.slab(t.wood,u,e,_,2.5,.34,2.1),Lt(t.sofa,u,e+.32,_,2.42,.3,2.02,0,.08),Lt(t.curtainBlue,u-.45,e+.36,_,1.5,.3,2.08,0,.07);for(let v of[-.5,.5])Lt(t.paper,u+.85,e+.6,_+v,.5,.16,.8,0,.07);s.slab(t.wood,u+1.28,e,_,.1,1.35,2.1);for(let v of[-1.2,1.24])for(let A of[-1.02,1.02])s.slab(t.wood,u+v,e,_+A,.08,2.5,.08);s.slab(t.curtainBlue,u,e+2.46,_,2.62,.1,2.22);for(let v of[-1.08,1.08])s.slab(t.gold,u,e+2.4,_+v,2.6,.06,.04);s.slab(t.gold,u-1.3,e+2.4,_,.04,.06,2.2),Tt(u,_,2.6,2.2),vn(u-.5,_,Math.PI/2,.62,[u-1.75,_]),Ot.e.block.push({u0:Ot.e.uOf(15,_-1.2),u1:Ot.e.uOf(15,_+1.2),v0:0,v1:2.7});for(let v of[-1.65,1.65])Le(14.6,_+v,.55,.55,.6),s.cyl(t.gold,14.6,e+.6,_+v,.08,.02,.28,10),s.cyl(t.paper,14.6,e+.86,_+v,.16,.1,.2,14);Le(10.1,6.7,1.7,.75,.74),s.slab(t.paper,10.1,e+.74,6.6,.3,.008,.22,.2),s.cyl(t.gold,10.75,e+.74,6.8,.08,.02,.26,10),s.cyl(t.green,10.75,e+.98,6.8,.17,.09,.15,14),q(10.1,5.95,Math.PI,t.curtainBlue),Re(7,-5.6,-2.4,t.cushion),Re(7,-2.9,-.75,t.cushion),Le(6.2,-4.2,.6,.6,.5);{let v=Ot.n,A=v.uOf(9.8,-8);s.slab(t.wood,9.8,e,-7.7,2.2,2.4,.6);for(let b of[-.55,.55])s.slab(t.trim,9.8+b,e+.1,-7.39,1,2.15,.03),s.ball(t.gold,9.8+b*.12,e+1.2,-7.35,.035,8);Ei.push([8.7,10.9,-8,-7.38]),v.block.push({u0:A-1.2,u1:A+1.2,v0:0,v1:2.5})}jt(14.4,7.3),jt(5.95,7.3)}Zt(0,-6,.95),ln(-2.6,-6.6,-Math.PI/2,2.1,t.curtain,t.paper),ln(2.6,-6.6,Math.PI/2,2.1,t.curtain,t.paper),St(0,-6.6,1.7,1.7),s.cyl(t.trim,0,e+.46,-6.6,.6,.6,.04,28),s.cyl(t.gold,0,e,-6.6,.26,.06,.46,12),Ae.push([0,-6.6,.6],.5),an(0,e+.5,-6.6,t.flower2,t.paper),Re(-1.25,-9.7,Math.PI+.45,t.sofa),Re(1.25,-9.7,Math.PI-.45,t.sofa),h(!1),s=r.low,s=r.ext;let Qt=15.5,_e=8.5,ue=-8.5,cs=4.86,Ve=(u,_,v=[],A=je)=>{let b=new Qi("x","x",u,_,1),I=v.map(([N,B,X,Y])=>{let O=Math.abs(b.d[0])>.5?b.uOf(N,u[1]):b.uOf(u[0],N);return{u0:O-B/2,u1:O+B/2,v0:X+ot,v1:Y+ot}});d(t.plinth,b,0,ot,I),d(t.facade,b,ot,A,I),p(t.trim,b,ot-.06,.14,.1,I.filter(N=>N.v0<=ot+.01),0),A===je&&p(t.trim,b,ot+4.55,.16,.1,[],0),p(t.trim,b,A-.75,.2,.16,[],0),p(t.trim,b,A-.3,.16,.42,[],0),p(t.trim,b,A-.14,.16,.62,[],0);for(let N=.3;N<b.L;N+=.52){let B=b.at(N);s.box(t.trim,B.x+B.nx*.2,A-.39,B.z+B.nz*.2,.2,.16,.26,Math.atan2(B.nx,B.nz))}return b},aa=[[0,2,0,3.1],...[-12.3,-7.9,7.9,12.3].map(u=>[u,1.4,L.v0,L.v1]),[-3.3,1.1,L.v0,L.v1],[3.3,1.1,L.v0,L.v1],[0,1.6,5.1,8.1],...[-12.3,-7.9,7.9,12.3].map(u=>[u,1.3,5.9,8.1]),[-3.3,1.1,5.9,8.1],[3.3,1.1,5.9,8.1]];Ve([-Qt,_e],[Qt,_e],aa),Ve([Qt,_e],[Qt,ue],[[.05,1.9,0,3],[2,1.5,5.1,8.1]]),Ve([-Qt,ue],[-Qt,_e],[[-4.8,1.9,0,3],[-6,1.5,5.1,8.1]]);for(let u of[-1,1]){let _=u*30.5,v=[19,23,27].map(A=>[u*A,1.4,L.v0,L.v1]);u>0?Ve([Qt,_e],[_,_e],v,c):Ve([_,_e],[-Qt,_e],v,c),u>0?Ve([_,ue],[Qt,ue],[],c):Ve([-Qt,ue],[_,ue],[],c),s.floor(t.roof,Math.min(u*Qt,_),Math.max(u*Qt,_),ue,_e,c+.02);for(let A of[_e-.15,ue+.15]){s.box(t.trim,u*23,c+.1,A,15,.2,.3),s.box(t.trim,u*23,c+.98,A,15,.1,.34);for(let b=0;b<=30;b++)b%6?s.cyl(t.trim,u*(15.6+b*.493),c+.2,A,.07,.05,.74,6):s.slab(t.trim,u*(15.6+b*.493),c+.2,A,.3,.74,.3)}for(let A of[19,23,27])S(u*A,ot+L.v0,ue-.02,Math.PI,1.4,2.7);ae(u*Qt,_e,_,_e),ae(_,ue,u*Qt,ue),s.slab(t.hedge,u*23,0,9.4,12.4,.7,.9),Ei.push(u>0?[16.8,29.2,8.5,9.9]:[-29.2,-16.8,8.5,9.9],.7)}Ve([Qt,ue],[cs,ue],[[13.4,1.5,0,3]]),Ve([-cs,ue],[-Qt,ue],[[-13.85,1.5,0,3],[-7.7,1.5,5.1,8.1]]);{Ve([-Qt,-17.5],[-Qt,ue]),Ve([-6.1,-17.5],[-Qt,-17.5],[[-10.8,2.2,3.7,7.9]]),Ve([-6.1,ue],[-6.1,-17.5]),s.floor(t.roof,-Qt,-6.1,-17.5,ue,je+.02);let _=[-11.2,-14.7].map(v=>[v,2,.5,4]);Ve([Qt,-17.5],[6.1,-17.5],[8.3,10.8,13.3].map(v=>[v,1.8,.5,4]),c),Ve([Qt,ue],[Qt,-17.5],_,c),Ve([6.1,-17.5],[6.1,ue],_,c),s.floor(t.roof,6.1,Qt,-17.5,ue,c+.02),s.box(t.trim,10.8,c+.3,-17.5+.15,9.4,.5,.24);for(let v of[6.25,Qt-.15])s.box(t.trim,v,c+.3,-13,.24,.5,9);Ee=0,ae(-Qt,-17.5,-Qt,ue),ae(-Qt,-17.5,-6.1,-17.5),ae(-6.1,-17.5,-6.1,ue),ae(6.1,-17.5,6.1,ue),ae(6.1,-17.5,Qt,-17.5),ae(Qt,-17.5,Qt,ue);for(let v of[-9.5,-15.6])S(-6.08,ot+1,v,Math.PI/2,1.1,2.4);for(let v of[-10.5,-13,-15.5])S(-Qt-.02,ot+5.9,v,-Math.PI/2,1.1,2.1)}let bi=0,Is=0;for(let u=0;u<et.L;u+=.02){let _=et.at(u);_.z-_.nz*.45<ue&&(bi||(bi=u),Is=u)}{let u=[...et.open.filter(A=>A.v0>.1).map(A=>({...A,v0:A.v0+ot,v1:A.v1+ot})),...Jt.open.filter(A=>A.v0>.1).map(A=>({...A,v0:A.v0+ee,v1:A.v1+ee}))];d(t.plinth,et,0,ot,u,-.45,!0,bi,Is),d(t.facade,et,ot,je,u,-.45,!0,bi,Is);let _=28;for(let A=0;A<_;A++){let b=et.at(bi+(Is-bi)*A/_),I=et.at(bi+(Is-bi)*(A+1)/_),N=$=>[$.x-$.nx*.45,$.z-$.nz*.45],B=N(b),X=N(I),Y=Math.hypot(X[0]-B[0],X[1]-B[1])+.1,O=-(b.nx+I.nx)/2,D=-(b.nz+I.nz)/2,F=Math.atan2(O,D),H=(B[0]+X[0])/2,k=(B[1]+X[1])/2;for(let[$,At,$t]of[[ot-.06,.14,.1],[ot+4.55,.16,.1],[je-.75,.2,.16],[je-.3,.16,.42],[je-.14,.16,.62]])s.box(t.trim,H+O*$t/2,$+At/2,k+D*$t/2,Y+$t*.12,At,$t,F);s.box(t.trim,H-O*.1,je+.94,k-D*.1,Y,.14,.3,F),s.box(t.trim,H-O*.1,je+.1,k-D*.1,Y,.2,.3,F);for(let $ of[-.25,.25])s.cyl(t.trim,H-O*.1+D*$*Y,je+.2,k-D*.1-O*$*Y,.06,.06,.68,6);A&&ae(B[0],B[1],X[0],X[1])}let v=new Vr(1,48);v.scale(R.a+.4,R.b+.4,1),v.rotateX(-Math.PI/2),s.add(t.roof,v,R.cx,je+.02,R.cz)}for(let u of[7.9,12.3])S(u,ot+5.95,ue-.02,Math.PI,1.3,2.1);for(let u of[-6,-2,2,6])for(let _ of[-1,1])u!==(_<0?-6:2)&&S(_*(Qt+.02),ot+6,u,_*Math.PI/2,1.3,2.1);s.floor(t.roof,-Qt,Qt,ue,_e,je+.02);{let u=new He(.62,1,1.5,4,1);u.rotateY(Math.PI/4),u.scale(1.414,1,1.414),s.add(t.roof,u,0,je+.75,0,0,12.6,1,6.2)}let qn=(u,_,v,A,b=.36)=>{let I=Math.hypot(v-u,A-_),N=Math.atan2(-(A-_),v-u),B=(u+v)/2,X=(_+A)/2;s.box(t.trim,B,je+.1,X,I,.2,.34,N),s.box(t.trim,B,je+.94,X,I+.1,.14,.34,N);let Y=Math.round(I/b);for(let O=0;O<=Y;O++){let D=O/Y,F=u+(v-u)*D,H=_+(A-_)*D;O%8===0?s.slab(t.trim,F,je+.2,H,.4,.7,.4):s.cyl(t.trim,F,je+.2,H,.075,.055,.68,6)}},Pe=.15;qn(-Qt+Pe,_e-Pe,-5.9,_e-Pe),qn(5.9,_e-Pe,Qt-Pe,_e-Pe),qn(-Qt+Pe,-17.5+Pe,-6.1-Pe,-17.5+Pe),qn(-6.1-Pe,-17.5+Pe,-6.1-Pe,ue+Pe),qn(-Qt+Pe,-17.5+Pe,-Qt+Pe,ue+Pe),qn(cs,ue+Pe,Qt-Pe,ue+Pe),qn(-Qt+Pe,ue+Pe,-Qt+Pe,_e-Pe),qn(Qt-Pe,ue+Pe,Qt-Pe,_e-Pe);for(let u of[-10.5,10.5])for(let _ of[-3,3])s.slab(t.facade,u,je+.6,_,1.5,2.3,.8),s.slab(t.trim,u,je+2.9,_,1.7,.15,1);for(let u of[-1,1]){let _=u*30.5,v=u*56.5,A=Math.min(_,v),b=Math.max(_,v),I=u<0?Ct:dt,N=u<0?qt:G,B=u<0?[-52,-44].map(D=>[D,1.4,.8,3.5]):[44,52].map(D=>[D,1.7,3.6,7.4]),X=[[-2,u<0?1.7:2.2,N.v0,N.v1],[5,u<0?1.7:2.2,N.v0,N.v1],...[-14.5,-9.5].map(D=>u<0?[D,1.4,.8,3.5]:[D,1.7,3.6,7.4]),...u>0?[[-2,1.4,5.9,8.1],[5,1.4,5.9,8.1]]:[]];Ve([A,_e],[b,_e],[...I.map(D=>[D,u<0?1.7:2.2,N.v0,N.v1]),...u>0?I.map(D=>[D,1.4,5.9,8.1]):[]]);let Y=[[u<0?-2.5:.7,1.9,0,3],[-7,1.6,5.16,8.1]];if(u<0?Ve([b,_e],[b,-18.5],Y):Ve([A,-18.5],[A,_e],Y),u<0?Ve([A,-18.5],[A,_e],X):Ve([b,_e],[b,-18.5],X),Ve([b,-18.5],[A,-18.5],[...B,[u*35.25,2.2,3.7,7.9]]),u<0){for(let D of[-52,-44])S(D,ot+5.95,-18.52,Math.PI,1.3,2.1);for(let D of[-14.5,-9.5])S(-56.52,ot+5.95,D,-Math.PI/2,1.3,2.1)}s.floor(t.roof,A,b,-18.5,_e,je+.02),qn(A,_e-.15,b,_e-.15,.8),qn(A,-18.35,b,-18.35,.8),qn(A+.15,-18.5,A+.15,_e,.8),qn(b-.15,-18.5,b-.15,_e,.8);for(let D of[30.95,41.9,46.2,56.05])s.slab(t.trim,u*D,ot,_e+.08,.8,7.3+mn,.2),s.slab(t.trim,u*D,ot+7+mn,_e+.1,1,.3,.3);{let D=new He(.6,1,1.4,4,1);D.rotateY(Math.PI/4),D.scale(1.414,1,1.414),s.add(t.roof,D,u*43.5,je+.7,1.5,0,10,1,5)}{let D=u*48,F=-11.7;s.cyl(t.trim,D,je,F,4.6,4.5,1,32);let H=new Hn(4.3,28,9,0,6.2832,0,Math.PI/2);H.scale(1,.72,1),s.add(t.copper,H,D,je+1,F),s.ball(t.gold,D,je+4.3,F,.3,10)}ae(_,_e,v,_e),ae(v,_e,v,-18.5),ae(v,-18.5,_,-18.5),ae(_,-18.5,_,ue),Ee=1;for(let[D,F]of[[-8.5,-7.8],[-6.2,8.5]])ae(_,D,_,F);let O=u<0?-6:2;ae(u*Qt,-8.5,u*Qt,O-.75),ae(u*Qt,O+.75,u*Qt,8.5);for(let D of[-8.15,8.15])Xn(u*Qt,D,_,D,Sl);Ee=0,s.slab(t.hedge,u*43.5,0,9.4,24,.7,.9),Ei.push(u>0?[31.5,55.5,8.5,9.9]:[-55.5,-31.5,8.5,9.9],.7)}s.box(t.plinth,0,ot/2-.02,10.5,12,ot-.04,4),s.floor(t.stone,-6,6,8.5,12.5,ot);for(let u=0;u<6;u++)s.slab(t.stone,0,0,12.5+(u+1)*.467/2,8,ot-(u+1)*.15+.15-0,(u+1)*.467);for(let u of[-1,1])s.slab(t.plinth,u*4.35,0,13.6,.7,ot+.02,2.6),s.slab(t.trim,u*4.35,ot,13.6,.85,.1,2.75),s.cyl(t.pot,u*4.35,ot+.1,14.4,.2,.36,.5,14),s.ball(t.hedge,u*4.35,ot+.85,14.4,.42,12);let C=[[0,0],[.6,0],[.6,.12],[.56,.16],[.56,.26],[.5,.32],[.46,.36],[.455,.4],[.45,1.8],[.425,4],[.38,6.45+mn],[.42,6.5+mn],[.42,6.56+mn],[.39,6.6+mn],[.4,6.7+mn],[.55,6.95+mn],[0,6.95+mn]].map(u=>new _t(...u)),K=(u,_)=>{s.add(t.trim,new Gr(C,22),u,ot+.12,_),s.slab(t.trim,u,ot,_,1.3,.13,1.3),s.slab(t.trim,u,ot+7.05+mn,_,1.12,.15,1.12);for(let v of[-1,1]){let A=new Wn(.11,.055,6,14);s.add(t.trim,A,u+v*.46,ot+6.93+mn,_+.42)}Ae.push([u,_,.55])};for(let u of[-4.95,-1.65,1.65,4.95])K(u,11.7);for(let u of[-4.95,4.95])s.slab(t.trim,u,ot,8.62,.9,7.2+mn,.26),s.slab(t.trim,u,ot+6.9+mn,8.65,1.1,.3,.36);s.box(t.trim,0,ot+7.6+mn,10.45,11.3,.8,3.9),s.box(t.trim,0,ot+8.06+mn,10.5,11.9,.16,4.3),s.box(t.trim,0,ot+8.2+mn,10.5,12.3,.14,4.6);for(let u=-5.7;u<=5.71;u+=.52)s.box(t.trim,u,ot+7.93+mn,12.5,.2,.13,.3);{let u=ot+8.27+mn;((b,I,N,B,X)=>{let Y=new Ki;Y.moveTo(-b,0),Y.lineTo(b,0),Y.lineTo(0,I),Y.closePath();let O=new Hr(Y,{depth:N,bevelEnabled:!1});s.add(X,O,0,u,B)})(5.6,1.95,3.8,8.5,t.facade);let v=Math.atan2(2.15,6.15),A=Math.hypot(2.15,6.15)+.12;for(let b of[-1,1]){let I=new sn(A,.2,4.6);I.rotateZ(-b*v),s.add(t.trim,I,b*3.07,u+1.13,10.5);let N=new sn(A*.97,.12,.3);N.rotateZ(-b*v),s.add(t.trim,N,b*2.95,u+.96,12.38)}{let b=new He(.55,.55,.12,28);b.rotateX(Math.PI/2),s.add(t.trim,b,0,u+.82,12.32);let I=new He(.42,.42,.06,28);I.rotateX(Math.PI/2),s.add(t.fake,I,0,u+.82,12.37)}}{let u=new He(.13,.22,.5,6);s.cyl(t.dark,0,ot+4.65,10.2,.012,.012,.25,5),s.add(t.bulb,u,0,ot+4.35,10.2),s.box(t.dark,0,ot+4.63,10.2,.36,.06,.36),s.box(t.dark,0,ot+4.08,10.2,.24,.05,.24)}{s.box(t.trim,0,ee-.12,9.75,11,.24,2.5),s.floor(t.stone,-5.5,5.5,8.5,11,ee+.005);for(let[u,_,v,A]of[[-5.4,10.9,5.4,10.9],[-5.4,8.6,-5.4,10.9],[5.4,8.6,5.4,10.9]]){let b=Math.hypot(v-u,A-_),I=Math.atan2(-(A-_),v-u);s.box(t.trim,(u+v)/2,ee+1,(_+A)/2,b+.1,.08,.12,I),s.box(t.trim,(u+v)/2,ee+.1,(_+A)/2,b,.06,.08,I);let N=Math.round(b/.26);for(let B=0;B<=N;B++)s.box(t.trim,u+(v-u)*B/N,ee+.5,_+(A-_)*B/N,.035,.95,.035)}Ee=1,Xn(-5.4,10.9,5.4,10.9,ee),Xn(-5.4,8.5,-5.4,10.9,ee),Xn(5.4,8.5,5.4,10.9,ee),ae(-5.4,8.5,-.8,8.5),ae(.8,8.5,5.4,8.5),e=ee,q(-3,9.3,Math.PI,t.navy,!1),q(3,9.3,Math.PI,t.navy,!1),e=ot,Ee=0}ae(-Qt,_e,-1,_e),ae(1,_e,Qt,_e),ae(-6.1,ue,-cs,ue),ae(cs,ue,6.1,ue);for(let u of[-1,1])Xn(u*6,8.5,u*6,12.5,ot,ot,0),Xn(u*6,12.5,u*4,12.5,ot,ot,0),ae(u*4,12.5,u*4,15),Ei.push(u>0?[4,4.7,12.4,14.9]:[-4.7,-4,12.4,14.9]);let j=u=>{s=u>=0?r.front:r.rear},Q=t.gravel;s=r.ext;{let u=new Ki(Array.from({length:48},(b,I)=>new _t(Math.cos(I*Math.PI/24)*300,Math.sin(I*Math.PI/24)*300)));for(let[b,I,N,B]of[[js.x0,js.x1,-18,js.z0],[Zr.x0,Zr.x1,-18,Zr.z0],[gi.x0,gi.x1,gi.z0,gi.z1]])u.holes.push(new qs([[b,-N],[I,-N],[I,-B],[b,-B]].map(X=>new _t(...X))));let _=new ul(u);_.rotateX(-Math.PI/2);let v=_.attributes.position,A=_.attributes.uv;for(let b=0;b<v.count;b++)A.setXY(b,v.getX(b),v.getZ(b));s.add(t.grass,_,0,0,0)}let tt=(u,_,v,A,b,I)=>{let N=new Vr(1,40),B=N.attributes.position,X=N.attributes.uv;for(let Y=0;Y<B.count;Y++)X.setXY(Y,B.getX(Y)*A,B.getY(Y)*b);N.scale(A,b,1),N.rotateX(-Math.PI/2),s.add(u,N,_,I,v)};j(1),s.floor(Q,-2.8,2.8,15,74,.02),s.floor(Q,-62.5,62.5,15.6,19,.025),tt(Q,0,50,9.5,9.5,.03);for(let u of[-1,1])s.floor(Q,u*61-1.5,u*61+1.5,0,16,.02),s.floor(Q,u>0?2.8:-26,u>0?26:-2.8,37,39,.02);j(-1);for(let u of[-1,1])s.floor(Q,u*61-1.5,u*61+1.5,-26,0,.02);s.floor(Q,-62.5,62.5,-28,-25,.022),s.floor(Q,-1.5,1.5,-45,-28,.02),s.floor(Q,-41.5,-38.5,-33,-28,.02),s.floor(Q,25.5,28.5,-38,-28,.02);let kt=(u,_)=>{j(_),s.cyl(t.dark,u,0,_,.12,.05,2.6,8),s.add(t.bulb,new He(.17,.11,.36,6),u,2.82,_),s.cyl(t.dark,u,3,_,.22,.02,.16,6),Ae.push([u,_,.15])};for(let u of[-1,1])for(let _ of[19.6,32.6,42,58,66])kt(u*(_>40&&_<60?10.4:3.4),_);for(let[u,_]of[[-33,-23],[33,-23],[-58.6,-22],[58.6,-22],[-58.6,12],[58.6,12],[-3,-36],[3,-36],[-43,-29],[30,-31]])kt(u,_);let Yt=(u,_,v)=>{j(_);let A=Math.cos(v),b=Math.sin(v),I=(X,Y,O,D,F,H,k)=>s.slab(X,u+Y*A+D*b,O,_-Y*b+D*A,F,H,k,v);for(let X of[-.14,.02,.18])I(t.wood,0,.42,X,1.9,.05,.13);for(let X of[.55,.74])I(t.wood,0,X,.27,1.9,.13,.04);for(let X of[-.8,.8])I(t.dark,X,0,0,.07,.42,.46),I(t.dark,X,.4,.3,.06,.5,.04);let N=Math.abs(A)*1.9+Math.abs(b)*.6,B=Math.abs(b)*1.9+Math.abs(A)*.6;Tt(u,_,N,B,.5);for(let X of[-.45,.45])vn(u+X*A,_-X*b,v,.5)};for(let u of[-1,1])Yt(u*8.2,45.2,u>0?2.1:-2.1),Yt(u*8.2,54.8,u>0?1.05:-1.05),Yt(u*4,64,u*Math.PI/2);let se=(u,_,v)=>{j(_),s.cyl(t.stone,u,0,_,2.7*v,2.7*v,.5,32),s.cyl(t.water,u,.38,_,2.45*v,2.45*v,.15,32),s.cyl(t.stone,u,.5,_,.3*v,.22*v,.9*v,14),s.cyl(t.stone,u,.45+.9*v,_,.35*v,1*v,.22,24),s.cyl(t.water,u,.6+.9*v,_,.92*v,.92*v,.09,24),Ae.push([u,_,2.7*v])};for(let u of[-1,1])se(u*11.5,26,1),s.cyl(t.stone,u*11.5,1.55,26,.13,.1,.6,10),s.ball(t.stone,u*11.5,2.25,26,.16,10);se(0,50,1.7),s.cyl(t.stone,0,2,50,.3,.2,1,12),s.cyl(t.stone,0,2.9,50,.25,.95,.18,22),s.cyl(t.water,0,3.02,50,.87,.87,.08,22),s.ball(t.gold,0,3.3,50,.3,14);{let u=(_,v,A,b,I,N)=>{for(let B=0;B<9;B++){let X=B/8;s.ball(t.spray,_+Math.cos(b)*I*X,v+N*4*X*(1-X),A+Math.sin(b)*I*X,.05+X*.03,5)}};for(let _=0;_<10;_++)u(0,2.2,50,_*.628,3.4,1.3);for(let _ of[-1,1])for(let v=0;v<6;v++)u(_*11.5,1.6,26,v*1.047,1.8,.8)}for(let u of[-1,1]){s.slab(t.hedge,u*3.4,0,26,.6,.55,12),Ei.push(u>0?[3.1,3.7,20,32]:[-3.7,-3.1,20,32],.55),s.slab(t.hedge,u*10.2,0,9.4,7.6,.7,.9),Ei.push(u>0?[6.4,14,8.5,9.9]:[-14,-6.4,8.5,9.9],.7);for(let _=0;_<22;_++)s.ball(_%2?t.flower:t.flower2,u*(6.7+_*.33),.2+l()*.1,10.15+l()*.22,.13,6)}{j(1),s.floor(Q,25,39,31,45,.024);for(let v of[-1,1])for(let A of[-1,1]){let b=32+v*3.7,I=38+A*3.7;s.slab(t.hedge,b,0,I,4.6,.32,4.6),Tt(b,I,4.6,4.6,.32);for(let N=0;N<42;N++)s.ball(N%3?v+A?t.flower:N%2?t.rosePink:t.paper:t.leaf2,b+(l()-.5)*4.1,.38+l()*.22,I+(l()-.5)*4.1,.14+l()*.06,5)}s.cyl(t.stone,32,0,38,.5,.34,.95,14),s.cyl(t.gold,32,.95,38,.42,.42,.03,20),s.box(t.dark,32,1.1,38,.02,.28,.34),Ae.push([32,38,.5]);for(let v of[-1,1])Yt(32,38+v*7.6,v>0?0:Math.PI)}{j(1),s.slab(t.stone,-32,0,38,13,.03,13);for(let N=0;N<8;N++)for(let B=0;B<8;B++)s.floor((N+B)%2?t.dark:t.trim,-32+(N-4)*1.5,-32+(N-3)*1.5,38+(B-4)*1.5,38+(B-3)*1.5,.04);let b=new Gr([[0,0],[.42,0],[.42,.1],[.2,.25],[.14,.75],[.24,.8],[.12,.88],[.27,1.05],[.2,1.28],[0,1.36]].map(N=>new _t(...N)),10),I=[1.35,1.2,1.25,1.55,1.7,1.25,1.2,1.35];for(let N=0;N<8;N++)for(let[B,X]of[[0,t.dark],[1,t.dark],[6,t.paper],[7,t.paper]]){let Y=-32+(N-3.5)*1.5,O=38+(B-3.5)*1.5,D=B%7?1:I[N];if(N===3&&B===6){s.add(X,b,Y,.04,O-2*1.5),Ae.push([Y,O-2*1.5,.4]);continue}s.add(X,b,Y,.04,O,0,1,D,1),B%7||(N===4?(s.box(t.gold,Y,.04+1.36*D+.14,O,.08,.34,.08),s.box(t.gold,Y,.04+1.36*D+.17,O,.24,.08,.08)):N===3?s.ball(t.gold,Y,.04+1.36*D+.06,O,.12,8):(N===0||N===7)&&s.cyl(X,Y,.04+1.36*D-.16,O,.24,.28,.24,8)),Ae.push([Y,O,.42])}Yt(-32+7.6,38,Math.PI/2),Yt(-32-7.6,38,-Math.PI/2)}{j(-1),s.cyl(t.stone,0,0,-48,4.3,4.1,.3,36);for(let u=0;u<8;u++){let _=(u+.5)*Math.PI/4,v=Math.cos(_)*3.5,A=-48+Math.sin(_)*3.5;s.cyl(t.trim,v,.3,A,.2,.16,3,12),s.slab(t.trim,v,.3,A,.5,.14,.5),s.slab(t.trim,v,3.2,A,.46,.12,.46),Ae.push([v,A,.24])}{let u=new He(4,4,.4,36);s.add(t.trim,u,0,3.5,-48);let _=new Hn(3.8,28,9,0,6.2832,0,Math.PI/2);_.scale(1,.62,1),s.add(t.copper,_,0,3.68,-48)}s.ball(t.gold,0,6.2,-48,.22,12),e=.3;for(let u of[-1,1]){let _=u*1.9;s.slab(t.stone,_,.72,-48,.5,.08,1.9);for(let v of[-.7,.7])s.slab(t.stone,_,.3,-48+v,.4,.42,.2);Tt(_,-48,.5,1.9,.5);for(let v of[-.45,.45])vn(_,-48+v,u*Math.PI/2,.5)}e=ot}let re=(u,_,v,A,b,I=t.paper)=>{let N=Math.cos(A),B=Math.sin(A),X=(Y,O,D,F,H=1,k=1,$=1)=>{let At=new Hn(F,10,7);At.scale(H,k,$),s.add(Y,At,u+O*B*b,_+D*b,v+O*N*b,A,b,b,b)};if(X(I,0,.16,.24,.8,.7,1.25),X(I,-.3,.24,.1,.8,.6,1.3),X(I,.22,.42,.13),X(t.beak,.37,.4,.06,1,.5,1.4),I!==t.gold)for(let Y of[-1,1])s.ball(t.dark,u+(.3*B+Y*.08*N)*b,_+.46*b,v+(.3*N-Y*.08*B)*b,.022*b,5)};{j(-1);let u=34,_=-47;tt(t.stone,u,_,13.6,9.1,.03),tt(t.water,u,_,13,8.5,.06);let v=26,A=b=>{let I=b/v*6.2832;return[u+Math.cos(I)*13.4,_+Math.sin(I)*8.9]};for(let b=0;b<v;b++){let I=A(b),N=A(b+1);Xn(...I,...N,0,0,.55);for(let B=0;B<2;B++){let X=(B+l()*.8)/2;s.add(t.stone,new ws(.28+l()*.25,0),I[0]+(N[0]-I[0])*X,.08,I[1]+(N[1]-I[1])*X,l()*6)}}for(let[b,I,N,B]of[[29,-44,.6,1],[30.4,-45,.8,.6],[30.9,-45.9,.7,.6],[31.5,-46.6,.9,.6],[38,-49,3.4,1.1],[41,-45,4.6,1],[34,-51,1.8,1]])re(b,.08,I,N,B*1.5,B<.8?t.flower2:t.paper);for(let b=0;b<9;b++){let I=l()*6.28,N=.35+l()*.5;s.cyl(t.leaf2,u+Math.cos(I)*11*N,.07,_+Math.sin(I)*7*N,.4,.4,.015,10),b%3===0&&s.ball(t.rosePink,u+Math.cos(I)*11*N,.16,_+Math.sin(I)*7*N,.13,7)}for(let b=0;b<22;b++){let I=2.2+l()*2.4,N=u-Math.cos(I)*12.2,B=_+Math.sin(I)*7.9;s.cyl(t.leaf,N,0,B,.03,.01,1+l()*.7,4)}Yt(27,-36,0),Yt(23.4,-38.2,.5)}{j(-1);let u=7,_=3.4,v=-40-u*_/2,A=-32-u*_,b=Array(u*u).fill(!1),I=Array.from({length:u},()=>Array(u+1).fill(!0)),N=Array.from({length:u+1},()=>Array(u).fill(!0));s.floor(Q,v,v+u*_,A,A+u*_,.018);let B=(D,F)=>{b[F*u+D]=!0;let H=[[1,0],[-1,0],[0,1],[0,-1]].map(k=>[l(),k]).sort((k,$)=>k[0]-$[0]);for(let[,[k,$]]of H){let At=D+k,$t=F+$;At<0||$t<0||At>=u||$t>=u||b[$t*u+At]||(k?I[F][Math.max(D,At)]=!1:N[Math.max(F,$t)][D]=!1,B(At,$t))}};B(3,3),N[u][3]=!1;for(let[D,F]of[[1,2],[4,5],[5,2]])I[D][F]=!1;let X=(D,F,H,k)=>{s.slab(t.hedge,D,0,F,H,2.05,k),Tt(D,F,H,k)};for(let D=0;D<u;D++)for(let F=0;F<=u;F++)I[D][F]&&X(v+F*_,A+(D+.5)*_,.7,_+.7);for(let D=0;D<=u;D++)for(let F=0;F<u;F++)N[D][F]&&X(v+(F+.5)*_,A+D*_,_-.7,.7);let Y=-40,O=A+3.5*_;s.slab(t.stone,Y,0,O,.8,.75,.8),re(Y,.75,O,.3,1.7,t.gold),Tt(Y,O,.8,.8)}{let u=(N,B,X=1)=>{j(B),s.slab(t.plinth,N,0,B,.8*X,2.5*X,.8*X),s.slab(t.trim,N,2.5*X,B,1*X,.16,1*X),s.ball(t.trim,N,2.5*X+.4,B,.3*X,10)},_=(N,B,X,Y)=>{let O=Math.hypot(X-N,Y-B),D=Math.round(O/9),F=Math.atan2(-(Y-B),X-N);for(let H=0;H<D;H++){let k=N+(X-N)*H/D,$=B+(Y-B)*H/D,At=N+(X-N)*(H+1)/D,$t=B+(Y-B)*(H+1)/D,de=(k+At)/2,Me=($+$t)/2;u(k,$),j(Me),s.slab(t.plinth,de,0,Me,O/D,.45,.4,F);for(let zt of[.6,1.95])s.box(t.dark,de,zt,Me,O/D,.06,.05,F);for(let zt=1;zt<16;zt++){let De=zt/16;s.cyl(t.dark,k+(At-k)*De,.45,$+($t-$)*De,.025,.02,1.75,4)}}},{x0:v,x1:A,z0:b,z1:I}=Qs;_(-3.6,I,v,I),_(v,I,v,b),_(v,b,A,b),_(A,b,A,I),_(A,I,3.6,I);for(let N of[-1,1]){u(N*3.6,I,1.35),j(1),s.add(t.bulb,new Hn(.3,12,8),N*3.6,4.05,I);for(let B of[.35,2.1])s.box(t.dark,N*1.6,B,I,3.05,.08,.08);for(let B=0;B<=12;B++){let X=N*(.08+B*.255);s.cyl(t.dark,X,.15,I,.03,.025,2.5+.75*(1-B/12),5),s.ball(t.gold,X,2.72+.75*(1-B/12),I,.055,6)}}}let ye=(u,_,v)=>{j(_),s.cyl(t.trunk,u,0,_,.24*v,.15*v,2.6*v,7);let A=l()>.5?t.leaf:t.leaf2;for(let b=0;b<4;b++){let I=b*2.1+l(),N=b?1.05*v:0,B=new ws((b?1.3:1.7)*v,1);s.add(A,B,u+Math.cos(I)*N,(3.4+(b?l()*1.4:1.1))*v,_+Math.sin(I)*N,l()*6)}Ae.push([u,_,.3*v])},fe=(u,_,v)=>{j(_),s.cyl(t.trunk,u,0,_,.2*v,.16*v,1*v,6);for(let A=0;A<4;A++)s.add(t.fir,new $i((1.7-A*.36)*v,1.9*v,9),u,(1.6+A*1.12)*v,_,l());Ae.push([u,_,.3*v])},ge=[[-65,65,-29,21],[-6,6,14,74],[-11,11,39,61],[-42,-22,28,48],[22,42,27,49],[-16,16,21,31],[-44,39,-30,-23],[-6,6,-55,-20],[-54,-26,-58,-28],[18,50,-58,-34],[-28,28,35,41]],Xe=[];for(let u=0;u<900&&Xe.length<62;u++){let _=Qs.x0+4+l()*136,v=Qs.z0+4+l()*138;ge.some(A=>_>A[0]-2&&_<A[1]+2&&v>A[2]-2&&v<A[3]+2)||Xe.some(A=>Math.hypot(A[0]-_,A[1]-v)<6)||(Xe.push([_,v]),(l()>.72?fe:ye)(_,v,1.15+l()*.6))}for(let u=0;u<76;u++){let _=u/76*6.283,v=1/Math.max(Math.abs(Math.cos(_))/72,Math.abs(Math.sin(_))/73)+9+l()*12,A=1+Math.sin(_)*v;j(A),s.add(l()>.5?t.leaf:t.hedge,new ws(5+l()*3.4,1),Math.cos(_)*v,2.4+l()*2,A,l()*6)}e=ot,i=Mn,Ee=0;let Bn=(()=>{let u=qr(77),_=Math.cos,v=Math.sin,A=O=>O[u()*O.length|0];ce(js,r.sw,-1),ce(Zr,r.se,1);let b=(O,D,F,H,k,$,At,$t="#1d1a16",de="#f0d58a",Me="700 {s}px Georgia, serif",zt)=>{let Ye=Math.round(1024*At/$),Sn=ze(1024,Ye,pe=>{$t&&(pe.fillStyle=$t,pe.fillRect(0,0,1024,Ye),pe.strokeStyle=de,pe.lineWidth=8,pe.strokeRect(20,20,984,Ye-40));let Ue=O.split(`
`),kn=Ye/Ue.length*.56;for(pe.fillStyle=de,pe.textAlign="center",pe.textBaseline="middle";kn>12&&(pe.font=Me.replace("{s}",kn|0),!Ue.every(hi=>pe.measureText(hi).width<914));kn-=3);Ue.forEach((hi,ui)=>pe.fillText(hi,1024/2,Ye/2+(ui-(Ue.length-1)/2)*kn*1.3))},1);Sn.wrapS=Sn.wrapT=pn;let xe=new ji({map:Sn});if(s.add(xe,new xn($,At),D+v(k)*.03,F,H+_(k)*.03,k),zt){let pe=zt.uOf(D,H);zt.block.push({u0:pe-$/2-.1,u1:pe+$/2+.1,v0:F-e-At/2-.1,v1:F-e+At/2+.1})}},I=(O,D,F,H=t.leather,k=2)=>{let $=Math.abs(_(F)),At=Math.abs(v(F));St(O,D,k*$+1.2*At,k*At+1.2*$),Lt(H,O,e+.36,D,k*$+.7*At,.14,k*At+.7*$),oe(t.gold,O,D,(k-.1)*$+.64*At,(k-.1)*At+.64*$,.37),Tt(O,D,k*$+.7*At,k*At+.7*$,.5);for(let $t of[-.5,.5])vn(O+$t*_(F),D-$t*v(F),F,.5)},N=(O,D,F,H)=>{s=O,e=D,i=F,Ee=H};N(r.pw,ot,ri,0),Zt(-46,1.5,2.4),Zt(-37,1.5,1.9);{s.floor(t.redEdge,-42.5-6.2,-42.5+6.2,1.5-4.3,1.5+4.3,e+.008),s.floor(t.marble,-42.5-6,-42.5+6,1.5-4.1,1.5+4.1,e+.014);for(let $ of[-52.6,-46.3,-37.4,-32.6])for(let At of[-4,7])At<0&&$===-46.3||(s.slab(t.trim,$,e,At,.95,.2,.95),s.cyl(t.trim,$,e+.2,At,.36,.31,7.9,18),s.slab(t.gold,$,e+8.05,At,.8,.12,.8),s.slab(t.trim,$,e+8.17,At,.95,.93,.95),Ae.push([$,At,.46]),ne($,At,.5,ri));s.slab(t.wood,-53.75,e,1.5,4.5,.4,12.96),s.slab(t.red,-53.7,e+.4,1.5,4.2,.012,1.7),s.slab(t.gold,-51.5,e+.3,1.5,.05,.1,12.96);let F=e+.4,H=-54.9,k=1.5;s.slab(t.gold,H,F,k,1.1,.3,1.2),Lt(t.curtainRed,H+.05,F+.3,k,.9,.18,.95),Lt(t.curtainRed,H-.42,F+.45,k,.16,1.5,.95),s.slab(t.gold,H-.54,F,k,.12,2.35,1.2);for(let $ of[-1,1])s.slab(t.gold,H+.02,F+.3,k+$*.54,.95,.42,.13),s.ball(t.gold,H+.5,F+.78,k+$*.54,.1,8),s.ball(t.gold,H-.54,F+2.42,k+$*.5,.11,8);for(let $=0;$<5;$++)s.add(t.gold,new $i(.09,.32,6),H-.54,F+2.5,k+($-2)*.2);Ei.push([H-.6,H+.5,k-.6,k+.6],.48),$r.push({x:H+.08,z:k,yaw:-Math.PI/2,h:.48,out:[H+1.1,k],lv:0}),xt.w.block.push({u0:5,u1:8,v0:0,v1:3.2});for(let $ of[-1,1]){s.cyl(t.pot,-54.6,F,k+$*2.2,.24,.3,.5,12);for(let At=0;At<12;At++)s.ball(At%3?t.leaf:t.flower2,-54.6+(u()-.5)*.6,F+.7+u()*.8,k+$*2.2+(u()-.5)*.6,.16,6);Ae.push([-54.6,k+$*2.2,.34])}for(let $ of[-1,1]){s.slab(t.dark,-53.2,F,k+$*5.4,.8,1.5,.7);for(let[At,$t]of[[.45,.27],[1.05,.19]]){let de=new He($t,$t,.04,16);de.rotateZ(Math.PI/2),s.add(t.stone,de,-52.79,F+At,k+$*5.4)}Tt(-53.2,k+$*5.4,.8,.7)}for(let $ of[-49.4,-43,-40.3,-34.8])I($,6.9,0,t.curtainRed);I(-41.8,-4.2,Math.PI,t.curtainRed)}N(r.pw,ot,Mn,0),Zt(-48,-11.7,1.4),cn(-48,-11.7,6,7);for(let[O,D,F,H]of[[-40,-10.4,3.3,-Math.PI/2],[-40,-14.6,3.6,-Math.PI/2],[-48,-18,5.4,0],[-54.2,-5.5,2.6,Math.PI],[-50.4,-5.5,3.6,Math.PI],[-42.6,-5.5,3.4,Math.PI]]){Nt(O,D,F,H);let k=H===0?me.n:H===Math.PI?me.s:me.e,$=k.uOf(O,D);k.block.push({u0:$-F/2-.1,u1:$+F/2+.1,v0:0,v1:3.5})}{let O=Go.x,D=Go.z-.95;s.cyl(t.stone,O,e,D,1.15,1.05,.16,28),s.cyl(t.wood,O,e+.16,D,.34,.2,.74,16),s.cyl(t.gold,O,e+.86,D,.26,.3,.05,16),Ae.push([O,D,.62]);let F=(H,k,$,At,$t)=>{k.translate($,At,$t),k.rotateX(.42),s.add(H,k,O,e+1.05,D)};F(t.wood,new sn(1.5,.05,1),0,0,0),F(t.curtainRed,new sn(1.36,.03,.9),0,.04,0);for(let H of[-1,1]){F(t.paper,new sn(.62,.09,.82),H*.325,.1,0);for(let k=0;k<9;k++)F(t.leather,new sn(.44-k%3*.06,.004,.016),H*.325,.148,-.3+k*.075)}F(t.gold,new sn(.05,.012,1),.02,.152,.06);for(let H of[-1,1])s.cyl(t.gold,O+H*1.5,e,D,.2,.03,1.25,12),s.cyl(t.trim,O+H*1.5,e+1.25,D,.035,.035,.2,8),s.ball(t.bulb,O+H*1.5,e+1.5,D,.05,8),Ae.push([O+H*1.5,D,.2])}b("«Сегодня — это раньше, чем завтра»",-56,e+2.35,-12,Math.PI/2,2.6,1.2,"#2a2016","#f0d58a","italic 700 {s}px Georgia, serif",me.w),Re(-52.4,-9,-2.2,t.leather),Re(-52.4,-14.4,-.95,t.leather),Re(-43.4,-14.4,.95,t.leather),jt(-55.4,-17.3),jt(-40.7,-17.3),N(r.ob,ee,Ks,1);{for(let k=0;k<3;k++){let $=new He(.035,.05,1.35,8);$.rotateZ(.38),s.add(t.wood,$,-51.5+_(k*2.094)*.28,e+.62,-11.7-v(k*2.094)*.28,k*2.094)}let F=new He(.14,.19,1.9,18);F.rotateX(Math.PI/2-.55),s.add(t.gold,F,-51.5,e+1.55,-11.7);let H=new He(.21,.21,.16,18);H.rotateX(Math.PI/2-.55),s.add(t.dark,H,-51.5,e+2.03,-11.7-.8),Ae.push([-51.5,-11.7,.7]),St(-51.5,-11.7,2,2)}{let F=[[0,.5,t.neonY],[1.1,.1,t.stone],[1.6,.16,t.beak],[2.2,.17,t.globe],[2.8,.13,t.red],[3.6,.36,t.wood],[4.5,.3,t.redEdge]];s.cyl(t.dark,-46,e+2.9,-12,.012,.012,1.1,5),F.forEach(([H,k,$],At)=>{let $t=At*2.3,de=-46+_($t)*H,Me=-12+v($t)*H;if(s.ball($,de,e+2.75,Me,k,18),At){let zt=new Wn(H,.008,4,56);zt.rotateX(Math.PI/2),s.add(t.gold,zt,-46,e+2.75,-12)}if(At===6){let zt=new Wn(.5,.05,3,32);zt.rotateX(Math.PI/2-.4),s.add(t.paper,zt,de,e+2.75,Me)}})}for(let[O,D,F]of[[-47.5,-9,t.cushion],[-45.6,-9.4,t.curtainRed],[-43.8,-10.4,t.curtain],[-48.8,-14.6,t.sofa],[-46.6,-15.2,t.cushion],[-44.4,-14.8,t.rosePink]]){St(O,D,1.5,1.5);let H=new Hn(.58,16,10);H.scale(1,.62,1),s.add(F,H,O,e+.3,D),Ae.push([O,D,.5],.46),vn(O,D,null,.46,[O,D+.95])}b("Звёзды сегодня бесплатно",-56,e+2.2,-11.7,Math.PI/2,3.4,.7,"#10152c","#ffe9a8",void 0,T.w),jt(-55.4,-6.3),jt(-55.4,-17.3),jt(-40.6,-17.3),N(r.pe,ot,Mn,0),Zt(38.5,-3.8),Zt(49,6.9);for(let O of[38,41.2,44.4,47.6]){St(O,-3.9,1,2.2),s.slab(t.wood,O,e+.22,-3.9,.72,.07,1.9),Lt(t.paper,O,e+.29,-3.9+.15,.66,.1,1.5);{let F=new sn(.66,.1,.75);F.translate(0,0,-.36),F.rotateX(.75),s.add(t.paper,F,O,e+.36,-3.9-.5)}oe(t.wood,O,-3.9,.7,1.8,.22),Tt(O,-3.9,.72,1.9,.4),vn(O,-3.9+.1,Math.PI,.4,[O,-3.9+1.35])}for(let[O,D,F]of[[42,3.6,t.flower],[48.5,-.8,t.flower2],[50.3,4,t.rosePink]]){let H=new Wn(.45,.16,10,24);H.rotateX(Math.PI/2),s.add(F,H,O,e-.06,D)}re(46.4,e-.22,1.6,-.9,3.1,t.flower2),Ae.push([46.4,1.6,1.05]);for(let[O,D]of[[55.2,-4.2],[55.2,7.2],[32,7.2],[32,-4.2]])jt(O,D);s.slab(t.stone,54.2,e,1.5,1.6,.42,.7),s.slab(t.navy,54.2-.3,e+.42,1.5,2.2,.06,.55),Tt(54.2,1.5,1.6,.7,.48),b("Не бегать. Прыгать можно",45,e+2.35,-5,0,3.4,.75,"#0f4a63","#f2fbff","700 {s}px system-ui, sans-serif",z.n),N(r.pe,ot,ri,0),Zt(44.5,-11.7,1.9);let B=[[42,-9.6,1.7,.7],[41.5,-12.3,1.6,1.4],[41.6,-15.4,1.7,2.1],[44.6,-16.6,1.5,2.8],[48,-16.8,1.4,3.5],[51.2,-16.6,1.4,4.2],[54.2,-16.2,2.4,4.9]],X=[t.red,t.flower2,t.leaf2,t.cushion,t.beak,t.rosePink,t.gold];B.forEach(([O,D,F,H],k)=>{St(O,D,F+.9,F+.9),s.slab(k%2?t.wood:t.stone,O,e,D,F,H-.12,F),s.slab(X[k],O,e+H-.12,D,F+.06,.12,F+.06),Tt(O,D,F,F,H),ne(O,D,F*.75,H+2)}),re(54.6,e+4.9,-16.7,-2.4,1.7,t.gold),Ae.push([54.6,-16.7,.4]);{let[O,D,F,H]=Bo;St(O,D,4.6,4.6),s.cyl(t.rubber,O,e+H-.06,D,F-.16,F-.16,.05,32);{let k=new Wn(F,.11,8,36);k.rotateX(Math.PI/2),s.add(t.curtainBlue,k,O,e+H-.04,D)}for(let k=0;k<8;k++){let $=k*.785;s.cyl(t.stone,O+_($)*F,e,D+v($)*F,.035,.035,H-.06,6)}Ae.push([O,D,F],H)}{s.slab(t.trim,55.9-.06,e+2.7,-7,.08,1.1,1.6);let F=new Wn(.26,.022,6,22);F.rotateX(Math.PI/2),s.add(t.beak,F,55.9-.42,e+2.95,-7),s.ball(t.beak,54.6,e+.13,-6.6,.13,12),Bt.e.block.push({u0:Bt.e.uOf(56,-7)-1,u1:Bt.e.uOf(56,-7)+1,v0:2,v1:4.2})}s.cyl(t.dark,50.4,e+1.9,-12,.015,.015,7.2,5),s.cyl(t.leather,50.4,e+.75,-12,.22,.22,1.2,16),Ae.push([50.4,-12,.26]),St(50.4,-12,1,1),I(53.6,-10.9,-Math.PI/2,t.navy),b("Утка наверху. Допрыгни",56,e+5.4,-12,-Math.PI/2,2.6,.62,"#7c2a28","#ffe9a8",void 0,Bt.e),s.floor(t.navy,40.4,55.6,-17.6,-5.9,e+.01),N(r.gm,ee,Ks,1),cn(49.5,2,5,3.6),cn(38.8,3.2,4.6,3.4),Zt(38,1.5,.95),Zt(49,1.5,.95),[[41.2,t.neonP],[42.5,t.neonB],[43.8,t.neonG],[45.1,t.neonY],[46.4,t.neonP]].forEach(([O,D],F)=>{St(O,-4.5,1.3,1.3),s.slab(t.dark,O,e,-4.5,.82,.95,.8),s.slab(t.dark,O,e+.95,-4.5-.22,.82,1.05,.36),s.slab(D,O,e+1.72,-4.5-.02,.78,.22,.05);{let k=new xn(.62,.5);k.rotateX(-.25),s.add(F%2?t.screen2:t.screen,k,O,e+1.35,-4.5+.02)}s.ball(t.red,O-.18,e+1.06,-4.5+.2,.045,8),s.cyl(t.trim,O-.18,e+.95,-4.5+.2,.012,.012,.1,5);for(let k of[.02,.14,.26])s.ball(D,O+k,e+.97,-4.5+.22,.03,6);Tt(O,-4.5,.84,.84),ne(O,-4.5,.6,2.1)});{St(49.5,2,3.6,2.4),s.slab(t.wood,49.5,e+.62,2,2.7,.2,1.5),s.slab(t.green,49.5,e+.8,2,2.46,.03,1.26),oe(t.wood,49.5,2,2.5,1.3,.62,.14);for(let F=0;F<9;F++)s.ball(A([t.red,t.flower2,t.navy,t.paper,t.beak]),49.5+.3+F%3*.1+(F/3|0)*.02,e+.87,2-.1+(F/3|0)*.1,.04,8);s.ball(t.paper,49.5-.7,e+.87,2,.04,8),Tt(49.5,2,2.7,1.5,.84)}{St(38.8,3.2,3.6,2.4),s.slab(t.navy,38.8,e+.7,3.2,2.7,.05,1.5),oe(t.dark,38.8,3.2,2.5,1.3,.7),s.slab(t.paper,38.8,e+.752,3.2,2.7,.004,.03),s.slab(t.trim,38.8,e+.75,3.2,.02,.16,1.6),s.ball(t.paper,38.8+.6,e+.78,3.2+.2,.03,8);for(let F of[-1,1])s.cyl(F>0?t.red:t.dark,38.8+F*1.1,e+.755,3.2+F*.3,.09,.09,.015,14);Tt(38.8,3.2,2.7,1.5,.76)}ln(53.4,1.5,-Math.PI/2,2.4,t.navy,t.curtain),ln(51.6,6.6,0,2.2,t.navy,t.curtain);{s.slab(t.dark,55.95-.06,e+1.15,1.5,.08,1.3,2.3);let D=new xn(2.16,1.16);s.add(t.screen,D,55.95-.11,e+1.8,1.5,-Math.PI/2),at.e.block.push({u0:5,u1:8,v0:0,v1:2.7})}b("Рекорд: 1 из 1",50.5,e+2.3,-5,0,2.4,.6,"#221a3a","#ff9ccc","700 {s}px system-ui, sans-serif",at.n),jt(55.3,7.3),jt(31.8,7.3),jt(55.3,-4.3);for(let[O,D,F,H,k]of[[r.sw,js,Ft,"Книга и звёзды: налево","Вниз: подвал"],[r.se,Zr,Xt,"Паркур: направо","Вниз: подвал"]]){N(O,ot,ri,0);let $=(D.x0+D.x1)/2;{let At=i;e=ee-.1,i=Mn,Zt($,-12,1.35),e=ot,i=At}b(k,$,ot+1.75,D.z1+.17,0,2.4,.5,"#23211f","#f4efe2","700 {s}px system-ui, sans-serif"),b(H,D.x0+2.05,ot+2.35,D.zs,Math.PI,2.2,.5,"#23211f","#f4efe2","700 {s}px system-ui, sans-serif",F.s)}for(let O of[-1,1]){N(r.ter,Sl,Ks,1),s.slab(t.stone,O*23,Sl-.3,0,15,.304,16.4);for(let D of[19.5,26.5])for(let F of[-3.2,4]){let H=O*D;s.cyl(t.dark,H,e,F,.3,.3,.05,14),s.cyl(t.dark,H,e,F,.04,.04,2.5,6),s.cyl(t.trim,H,e+.7,F,.62,.62,.04,22);{let k=new $i(1.7,.6,8,1,!0);s.add(F>0?t.curtainRed:t.curtain,k,H,e+2.55,F)}Ae.push([H,F,.6],.75);for(let[k,$]of[[1.05,Math.PI/2],[-1.05,-Math.PI/2]])q(H+k,F,$,t.navy)}for(let D of[17.4,23,28.6])for(let F of[-7.6,7.6])if(!(F<0&&D>28)){s.slab(t.stone,O*D,e,F,2.6,.5,.6);for(let H=0;H<9;H++)s.ball(A([t.leaf,t.leaf2,t.flower,t.flower2,t.rosePink]),O*D+(H-4)*.28,e+.6+u()*.12,F+(u()-.5)*.3,.18,6);Tt(O*D,F,2.6,.6,.62)}}N(r.dn,Qe,Ts,-1);for(let O=0;O<9;O++){let D=-28+O*7;s.slab(t.bulb,D,e+i-.06,-16.5,1.6,.05,.22)}s.slab(t.redEdge,0,e,-16.5,60,.012,1.1),s.slab(t.red,0,e,-16.5,60,.02,.95);let Y={safe:"Сокровищница",sit:"Штаб",club:"Диско-клуб",gar:"Гараж"};for(let O in Y){let D=ht[O],F=bt.s;b(Y[O],D+2.4,e+2.15,-15,Math.PI,1.9,.45,"#23211f","#f4efe2","700 {s}px system-ui, sans-serif",F)}b("Подземный ход: 61 метр без единого поворота",0,e+2.1,-18,0,5.4,.65,"#3b2f22","#f0d58a",void 0,bt.n);for(let O of[-15.5,15.5])I(O,-17.5,0,t.leather);for(let O of[-29.7,29.7])jt(O,-15.5);{Zt(-23,-9,.8);let O=(F,H,k,$)=>{St(F,H,k*2.6,k*2.6),s.add(t.gold,new $i(k,$,18),F,e+$/2,H);for(let At=0;At<70;At++){let $t=u()*6.28,de=Math.sqrt(u())*k*1.15,Me=Math.max(0,$*(1-de/k)),zt=new He(.07,.07,.02,8);zt.rotateX(u()*1.2),s.add(t.gold,zt,F+_($t)*de,e+Me+.03,H+v($t)*de,u()*6)}Ae.push([F,H,k*.82])};O(-28,-5.2,1.5,1.3),O(-17.9,-5.1,1.3,1.1),O(-28.3,-12,1.1,.9);for(let F=0;F<3;F++)for(let H=0;H<5-F;H++)for(let k=0;k<2;k++)s.slab(t.gold,-23+(H-(4-F)/2)*.62,e+F*.19,-3.9+(k-.5)*.34,.54,.17,.28);Tt(-23,-3.9,3.1,.75,.57),ne(-23,-3.9,1.6,.7);let D=(F,H,k)=>{let Me=(xe,pe,Ue,kn,hi)=>{pe.translate(Ue,kn,hi),s.add(xe,pe,F,e,H,k)},zt=(xe,pe,Ue,kn,hi,ui,Ls)=>Me(xe,new sn(hi,ui,Ls),pe,Ue+ui/2,kn);St(F,H,1.8,1.8),zt(t.wood,0,0,0,1.1,.06,.7);for(let xe of[-1,1]){zt(t.wood,0,0,xe*(.7/2-.025),1.1,.5,.05),zt(t.wood,xe*(1.1/2-.025),0,0,.05,.5,.7-.1),zt(t.gold,0,.5-.05,xe*(.7/2+.004),1.1+.03,.055,.02),zt(t.gold,xe*(1.1/2+.004),.5-.05,0,.02,.055,.7);for(let pe of[-.4,0,.4])zt(t.gold,pe,0,xe*(.7/2+.004),.06,.5,.014)}zt(t.gold,0,.5-.2,.7/2+.012,.16,.16,.03);let De=(xe,pe,Ue)=>{pe.rotateY(Math.PI/2),pe.translate(Ue,0,.35),pe.rotateX(-1.95),Me(xe,pe,0,.5,-.7/2)},Ye=(xe,pe,Ue,kn,hi)=>{let ui=new Ki;ui.absarc(0,0,xe,0,Math.PI,!1),pe&&ui.absarc(0,0,pe,Math.PI,0,!0),ui.closePath(),De(hi,new Hr(ui,{depth:Ue,bevelEnabled:!1,curveSegments:14}),kn)};Ye(.35,.35-.045,1.1,-1.1/2,t.wood);for(let xe of[-1.1/2,1.1/2-.045])Ye(.35-.01,0,.045,xe,t.wood);for(let xe of[-.43,-.03,.37])Ye(.35+.012,.35-.002,.06,xe,t.gold);{let xe=new Hn(.5,20,6,0,6.2832,0,Math.PI/2);xe.scale(.98,.42,.58),Me(t.gold,xe,0,.36,0)}for(let xe=0;xe<46;xe++){let pe=u()*6.28,Ue=Math.sqrt(u())*.92,kn=_(pe)*Ue*.47,hi=v(pe)*Ue*.27,ui=.36+.21*Math.sqrt(1-Ue*Ue);if(xe%5){let Ls=new He(.055,.055,.016,10);Ls.rotateX((u()-.5)*1.4),Ls.rotateZ((u()-.5)*1.4),Me(t.gold,Ls,kn,ui+.015,hi)}else{let Ls=new ws(.045,0);Me(A([t.red,t.neonB,t.neonG,t.neonP]),Ls,kn,ui+.035,hi)}}for(let xe=0;xe<9;xe++){let pe=new He(.06,.06,.016,10);Me(t.gold,pe,(u()-.5)*1.5,.01,.55+u()*.35)}let Sn=Math.abs(_(k))>.7;Tt(F,H,Sn?1.1:.7,Sn?.7:1.1)};D(-17.6,-12.4,-Math.PI/2),D(-20.2,-4.2,Math.PI),s.cyl(t.stone,-23,e,-9,.7,.6,.16,20),s.cyl(t.navy,-23,e+.16,-9,.42,.36,.9,18),re(-23,e+1.06,-9,Math.PI,1.3,t.gold),Ae.push([-23,-9,.7]),b(`Утку руками не трогать.
Она тоже вас не трогает`,-23,e+2.35,-3,Math.PI,3.2,.95,"#2a2016","#f0d58a",void 0,yt.s)}{Zt(-7.5,-8.5,.8);let O=-7.5,D=-8.6;St(O,D,6.4,3),s.slab(t.wood,O,e+.7,D,5.4,.07,1.7);for(let H of[-1.9,0,1.9])s.slab(t.dark,O+H,e,D,.5,.7,.8);Tt(O,D,5.4,1.7,.77);for(let H of[-2,-.7,.7,2])for(let k of[-1,1])q(O+H,D+k*1.3,k>0?0:Math.PI,t.leather),s.slab(t.paper,O+H,e+.772,D+k*.5,.24,.006,.32);q(O+3.25,D,Math.PI/2,t.curtainRed),s.slab(t.red,O,e+.77,D,.2,.1,.3),s.box(t.red,O,e+.93,D,.1,.07,.36);let F=-3.03;s.slab(t.dark,O,e+.95,F,6.7,2.05,.06),[[-2.2,t.screen],[0,t.screenMap],[2.2,t.screen2]].forEach(([H,k])=>s.add(k,new xn(2.05,1.75),O+H,e+1.97,F-.05,Math.PI)),le.s.block.push({u0:3.9,u1:11.1,v0:.8,v1:3.2}),b("Тихо! Идёт ситуация",-15.25,e+2.1,-8.6,Math.PI/2,2.8,.7,"#1c2733","#8fe3ff","700 {s}px system-ui, sans-serif",le.w),jt(-14.6,-3.7),jt(-14.6,-13.8),jt(-1,-13.8)}{let F=[t.neonP,t.neonB,t.neonG,t.neonY];s.slab(t.gold,8,e,-8.7,8.5,.02,6.3);for(let k=0;k<7;k++)for(let $=0;$<5;$++)s.floor((k+$)%2?F[((k+$+1)/2+$)%4]:t.rubber,3.8+k*1.2+.04,3.8+(k+1)*1.2-.04,-11.8+$*1.24+.04,-11.8+($+1)*1.24-.04,e+.03);s.cyl(t.dark,8,e+3.05,-8.7,.012,.012,.55,5);let H=new ws(.42,2);s.add(t.mirror,H,8,e+2.75,-8.7);for(let k=0;k<22;k++){let $=u()*6.28;s.ball(A(F),8+_($)*(1+u()*6),e+3.55,-8.7+v($)*(1+u()*4.4),.06,6)}for(let[k,$]of[[1.6,t.neonP],[14,t.neonB]])for(let At of[-3.5]){s.slab(t.dark,k,e,At,1,1.9,.8);for(let[$t,de]of[[.5,.34],[1.3,.26]]){let Me=new He(de,de,.04,18);Me.rotateX(Math.PI/2),s.add(t.stone,Me,k,e+$t,At-.41);let zt=new Wn(de,.025,6,24);s.add($,zt,k,e+$t,At-.43)}Tt(k,At,1,.8),ne(k,At,.7,2.1)}s.slab(t.dark,8,e,-4.1,2.6,1,.8),s.slab(t.neonP,8,e+.3,-4.52,2.3,.06,.02),s.slab(t.neonB,8,e+.6,-4.52,2.3,.06,.02);for(let k of[-.7,.7])s.cyl(t.rubber,8+k,e+1,-4.1,.3,.3,.03,22),s.cyl(t.red,8+k,e+1.03,-4.1,.09,.09,.006,12);s.slab(t.stone,8,e+1,-4.1,.4,.06,.5),Tt(8,-4.1,2.6,.8,1.03);for(let k of[.25,2.75])for(let[$,At,$t,de]of[[8,-14.47,14.9,.04],[8,-3.03,14.9,.04]])for(let Me of k<1?[[$-4.4,$t/2-1.6],[$+4.4,$t/2-1.6]]:[[$,$t]])s.slab(k<1?t.neonB:t.neonP,Me[0],e+k,At,Me[1],.05,de);ln(1.2,-12.6,-Math.PI/2,2,t.curtainBlue,t.rosePink),ln(14.4,-12.6,Math.PI/2,2,t.curtainBlue,t.rosePink),b("Танцуют все, кто нашёл вход",8,e+2.1,-3,Math.PI,3.4,.7,"#120b1e","#ff8fd0","700 {s}px system-ui, sans-serif",ie.s)}{for(let D of[-11.5,-8.7,-5.9])s.slab(t.bulb,23,e+i-.06,D,6,.05,.16);let O=(D,F,H=.36)=>{let k=new He(H,H,.24,20);k.rotateX(Math.PI/2),s.add(t.rubber,k,D,e+H,F);let $=new He(H*.55,H*.55,.26,12);$.rotateX(Math.PI/2),s.add(t.stone,$,D,e+H,F)};{St(22.6,-4.6,9.6,3.2),Lt(t.carBlack,22.6,e+.3,-4.6,8.2,.62,1.9,0,.16),Lt(t.carBlack,22.6+.5,e+.88,-4.6,5.6,.62,1.7,0,.18);for(let H of[-1,1]){for(let k=0;k<5;k++)s.slab(t.fake,22.6-1.75+k*1.08,e+1,-4.6+H*.853,.94,.36,.02);for(let k of[-2.9,2.9])O(22.6+k,-4.6+H*.86);s.slab(t.gold,22.6,e+.62,-4.6+H*.955,7.6,.04,.015);for(let k of[-.62,.62])s.ball(H<0?t.bulb:t.red,22.6+H*4.06,e+.66,-4.6+k,.11,10)}Tt(22.6,-4.6,8.3,1.95)}{St(19.6,-10.6,5,3),Lt(t.carRed,19.6,e+.28,-10.6,4.1,.42,1.8,0,.14),Lt(t.carRed,19.6-1.35,e+.55,-10.6,1.4,.24,1.7,0,.1),Lt(t.carRed,19.6+1.6,e+.55,-10.6,.9,.26,1.7,0,.1);for(let H of[-1,1]){Lt(t.carRed,19.6+.2,e+.55,-10.6+H*.82,2.2,.24,.14,0,.05);for(let k of[-1.3,1.3])O(19.6+k,-10.6+H*.82,.34);for(let[k,$]of[[-2.04,t.bulb],[2.04,t.beak]])s.ball($,19.6+k,e+.56,-10.6+H*.6,.1,10)}for(let H of[-.42,.42])Lt(t.sofa,19.6+.35,e+.42,-10.6+H,.55,.16,.62),Lt(t.sofa,19.6+.68,e+.5,-10.6+H,.16,.62,.62),vn(19.6+.32,-10.6+H,Math.PI/2,.56,[19.6+.3,-10.6+(H<0?-1.35:1.35)]);{let H=new xn(1.5,.42);H.rotateX(-.5),s.add(t.glass,H,19.6-.55,e+1,-10.6,-Math.PI/2);let k=new Wn(.17,.02,6,20);k.rotateY(Math.PI/2),s.add(t.dark,k,19.6-.22,e+.86,-10.6+.42)}Tt(19.6,-10.6,4.15,1.85,.79)}{s.slab(t.wood,28.4,e+.8,-13.6,2.6,.08,.7),oe(t.dark,28.4,-13.6,2.5,.6,.8,.08);for(let H=0;H<6;H++)s.slab(A([t.red,t.navy,t.flower2,t.stone]),28.4-1+H*.4,e+.88,-13.6+(u()-.5)*.2,.24,.08+u()*.2,.16);Tt(28.4,-13.6,2.6,.7,.9),ne(28.4,-13.6,1.35,1.3);for(let[H,k]of[[29.4,3],[28.6,2]])for(let $=0;$<k;$++){let At=new Wn(.26,.12,8,20);At.rotateX(Math.PI/2),s.add(t.rubber,At,H,e+.13+$*.24,-7.6)}Ae.push([29.4,-7.6,.4],.74),Ae.push([28.6,-7.6,.4],.5)}b(`Лимузин длиннее,
чем дорога до магазина`,30,e+2.1,-10.4,-Math.PI/2,2.9,.9,"#23211f","#f4efe2","700 {s}px system-ui, sans-serif",It.e),s.floor(t.flower2,24.6,24.7,-13.4,-7.6,e+.012)}return N(r.low,ot,Mn,0),we(Ut)})(),ke={};for(let u in r)ke[u]=new zn,n.add(ke[u]),r[u].build(ke[u],new Set([t.glass,t.ao,t.shade,t.grass,t.gravel,t.sky,t.bulb,t.pool]),new Map([[t.ao,1],[t.shade,1],[t.pool,4],[t.glass,5]]));{ke.low.add(st),ke.pw.add(Bn);let u=new Oo(t);u.slab(t.wood,0,0,0,.46,.18,.04),u.slab(t.wood,0,.01,.2,.42,.02,.4);for(let v of[-.2,.2])u.slab(t.wood,v,.01,.2,.02,.14,.4);u.ball(t.gold,0,.09,-.03,.02,6),u.box(t.gold,.12,.09,-.022,.03,.05,.01),u.slab(t.paper,0,.035,.16,.26,.008,.3);let _=new zn;u.build(_),_.position.set(.76,ot+.5,-10.1),ke.low.add(_),ke.drawer=_}return ke}var Go={x:-48,z:-10.75},Zh={x:.76,z:-10.5};var wy=new ji({color:"#4d86d8",transparent:!0,opacity:.5,depthWrite:!1}),Jh=(n,t)=>{let e=new hl(t,n-2*t,3,8);return e.translate(0,-n/2,0),e},Al={head:new Hn(.15,16,12),body:Jh(.6,.06),limb:Jh(.42,.042),arm:Jh(.31,.036)};function $h(n){let t=new zn,e=new zn;t.add(e);let i=(f,d,p,x,y)=>{let m=new Ge(f,wy);return m.position.set(p,x,y),m.renderOrder=3,d.add(m),m};i(Al.body,e,0,.6,0),i(Al.head,e,0,.75,0);let r=(f,d,p,x)=>{let y=new zn;y.position.set(d,p,0),e.add(y),i(f,y,0,0,0);let m=new zn;return m.position.y=-x,y.add(m),i(f,m,0,0,0),[y,m]},s=[-1,1].map(f=>r(Al.limb,f*.09,0,.41)),o=[-1,1].map(f=>r(Al.arm,f*.13,.53,.3)),a=$n(512,96,(f,d,p)=>{f.font="600 46px system-ui, sans-serif";let x=Math.min(d-8,f.measureText(n).width+44);f.fillStyle="rgba(16,18,22,.62)",f.beginPath(),f.moveTo((d-x)/2,10),f.lineTo((d+x)/2,10),f.lineTo((d+x)/2,p-10),f.lineTo((d-x)/2,p-10),f.fill(),f.fillStyle="#fff",f.textAlign="center",f.textBaseline="middle",f.fillText(n,d/2,p/2+2,d-40)}),l=new ii(a);l.colorSpace=hn;let c=new Ao(new kr({map:l,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}));c.scale.set(1.5,1.5*96/512,1),c.renderOrder=6,t.add(c);let h={g:t,hip:e,legs:s,arms:o,tag:c,name:n,dispose(){l.dispose(),c.material.dispose(),this.hush?.()}};return El(h,0,0),h}function El(n,t,e,i=0){let r=e?Math.sin(e):0;if(n.hip.position.y=t?t+.06:.83-Math.abs(r)*.02,n.tag.position.y=n.hip.position.y+1.16,n.bub&&(n.bub.position.y=n.tag.position.y+.16+n.bub.scale.y/2),n.legs.forEach(([s,o],a)=>{let l=a?-r:r;s.rotation.x=t?1.5:l*.55,o.rotation.x=t?-1.45:-Math.max(0,-l)*.7}),i>0&&!t){let s=Math.min(1,i/.3);n.legs.forEach(([o,a],l)=>{o.rotation.x=s*(l?.75:.35),a.rotation.x=-s*1.1})}n.arms.forEach(([s,o],a)=>{let l=a?r:-r;s.rotation.x=t?.5:l*.45,s.rotation.z=(a?1:-1)*.13,o.rotation.x=t?.8:.22,i>0&&!t&&(s.rotation.z=(a?1:-1)*(.13+Math.min(1,i/.3)*1.1))})}function Gd(n,t,e){n.hush?.();let i=640,r=44,s=$n(i,10,()=>{}),o=s.getContext("2d");o.font=`600 ${r}px system-ui, sans-serif`;let a=i-56,l=[],c="",h=M=>{for(;o.measureText(M).width>a&&M.length>1;){let S=M.length-1;for(;S>1&&o.measureText(M.slice(0,S)).width>a;)S--;l.push(M.slice(0,S)),M=M.slice(S)}return M};for(let M of t.split(" ")){let S=c?c+" "+M:M;o.measureText(S).width<=a?c=S:(c&&l.push(c),c=h(M))}c&&l.push(c),l.length>3&&(l.length=3,l[2]=l[2].slice(0,-1)+"…");let f=l.length*r*1.25+40,d=Math.max(...l.map(M=>o.measureText(M).width))+48,p=$n(i,f,M=>{M.fillStyle="rgba(250,250,246,.95)",M.beginPath();let S=(i-d)/2;M.moveTo(S,6),M.lineTo(S+d,6),M.lineTo(S+d,f-22),M.lineTo(i/2+14,f-22),M.lineTo(i/2,f-4),M.lineTo(i/2-14,f-22),M.lineTo(S,f-22),M.fill(),M.fillStyle="#17181c",M.font=`600 ${r}px system-ui, sans-serif`,M.textAlign="center",M.textBaseline="middle",l.forEach((E,P)=>M.fillText(E,i/2,16+r*1.25*(P+.5)))}),x=new ii(p);x.colorSpace=hn,x.generateMipmaps=!1,x.minFilter=Dn,x.wrapS=x.wrapT=pn;let y=new kr({map:x,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}),m=new Ao(y);m.scale.set(1.9,1.9*f/i,1),m.renderOrder=7,m.position.y=n.tag.position.y+.16+m.scale.y/2,n.g.add(m),n.bub=m;let g=setTimeout(()=>{n.hush(),e()},7e3);n.hush=()=>{clearTimeout(g),n.g.remove(m),x.dispose(),y.dispose(),n.bub=n.hush=null},e()}var Vd=["#8fb8ff","#ffb38a","#9be2a5","#f3a4d0","#ffe08a","#8fe0e6","#c9b1ff","#ff9f9f"],Hd=n=>Vd[[...n].reduce((t,e)=>t*31+e.codePointAt(0)>>>0,7)%Vd.length];function Wd(n,{bubble:t,near:e,unlock:i,touch:r}){let s=0,o=!0,a=!1,l=!1,c=0,h=!1,f=0,d=0,p=new Map,x=()=>window.Auth?.me?.username,y=n("talkL"),m=(J,w,R)=>{let et=document.createElement(J);return w&&(et.className=w),R!==void 0&&(et.textContent=R),et},g=J=>{n("talkE").textContent=J||"",n("talkE").hidden=!J},M=()=>{n("talkN").hidden=!c,n("talkN").textContent=c>9?"9+":c,n("talkBtn").setAttribute("aria-label",c?`Чат, новых сообщений: ${c}`:"Чат")},S=()=>{n("talk0").hidden=p.size>0};function E(J,w){if(h)return;let R=n("feed"),et=m("div"),ft=m("b","",J);for(ft.style.color=Hd(J),et.append(ft," "+w),R.append(et);R.childNodes.length>3;)R.firstChild.remove();setTimeout(()=>et.remove(),8e3)}function P(J,w){if(p.has(J.i))return;let R=m("div","msg"),et=m("div","mh"),ft=m("b","",J.n),W=new Date(J.a);if(ft.style.color=Hd(J.n),et.append(ft,m("time","",Number.isNaN(+W)?"":W.toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"}))),J.n===x()||window.Auth?.isAdmin){let it=m("button","del","Удалить");it.type="button",it.setAttribute("aria-label","Удалить сообщение: "+J.t.slice(0,40)),it.onclick=async()=>{it.disabled=!0;try{await Auth.rpc("dom_chat_del",{p_token:Auth.token,p_id:J.i}),R.remove(),p.delete(J.i),S()}catch(pt){it.disabled=!1,g(String(pt.message||pt).slice(0,120))}},et.append(it)}R.append(et,m("div","mt",J.t));let ct=y.scrollHeight-y.scrollTop-y.clientHeight<60;y.append(R),p.set(J.i,R),(ct||J.n===x())&&(y.scrollTop=y.scrollHeight),!w&&J.n!==x()&&(t(J.n,J.t),E(J.n,J.t),h||(c++,M()))}async function L(){if(a||l||!x())return;a=!0;let J=d;try{let w=await Auth.rpc("dom_chat_get",{p_token:Auth.token,p_after:s});if(J!==d)return;for(let R of Array.isArray(w?.m)?w.m:[])Number.isFinite(R.i)&&typeof R.n=="string"&&typeof R.t=="string"&&(P({i:R.i,n:R.n.slice(0,40),t:R.t.slice(0,200),a:R.a},o),s=Math.max(s,R.i));if(Array.isArray(w?.ids)){let R=new Set(w.ids);for(let[et,ft]of p)R.has(et)||(ft.remove(),p.delete(et))}o=!1,S(),f=Date.now()+(h?2500:e()?4e3:1e4)}catch(w){f=Date.now()+15e3,/find the function|does not exist|PGRST202/i.test(w.message||"")&&(l=!0,n("talkBtn").hidden=!0)}finally{a=!1}}function U(J){J===h||J&&l||(h=J,n("talk").hidden=!J,n("talkBtn").setAttribute("aria-expanded",J),document.body.classList.toggle("talking",J),J?(i(),c=0,M(),n("feed").replaceChildren(),f=0,g(),S(),y.scrollTop=y.scrollHeight,r||n("talkT").focus()):(n("talkT").blur(),n("talkBtn").focus({preventScroll:!0}),n("talkBtn").blur()))}n("talkBtn").onclick=()=>U(!h),n("talkX").onclick=()=>U(!1),n("talk").addEventListener("keydown",J=>{J.stopPropagation(),J.key==="Escape"&&U(!1)}),n("talkF").onsubmit=async J=>{J.preventDefault();let w=n("talkT").value.trim(),R=n("talkOk");if(!(!w||R.disabled)){R.disabled=!0,g();try{await Auth.rpc("dom_say",{p_token:Auth.token,p_body:w}),n("talkT").value="",await L(),y.scrollTop=y.scrollHeight}catch(et){g(String(et.message||et).slice(0,120))}R.disabled=!1,r||n("talkT").focus()}};let Z=window.visualViewport;if(Z){let J=()=>n("talk").style.setProperty("--kb",Math.max(0,innerHeight-Z.height-Z.offsetTop)+"px");Z.addEventListener("resize",J),Z.addEventListener("scroll",J)}return{poll:L,show:U,get due(){return!l&&Date.now()>=f},get open(){return h},reset(){d++,s=0,o=!0,f=0,c=0,p.clear(),y.replaceChildren(n("talk0")),n("feed").replaceChildren(),M(),U(!1)}}}var Rl=["Сегодня — это раньше, чем завтра","Если долго идти вперёд, рано или поздно окажешься не здесь.","Чем больше дом, тем дальше холодильник.","Вчера я уже был. Завтра ещё не проверял.","Я никогда не опаздываю. Просто остальные приходят раньше меня.","Половина дела лучше, чем треть, но хуже, чем всё.","Прежде чем открыть дверь, убедись, что она закрыта.","Стул придумал человек, который устал стоять.","Не бойся прыгать через стулья. Бойся стульев, которые прыгают через тебя.","Лестница ведёт вверх только тех, кто не идёт вниз.","Ночью темно не потому, что поздно, а потому, что свет выключили.","Кто рано встаёт, тот весь день об этом рассказывает.","Будущее наступит, даже если его не звать.","Отложи дело на завтра, и завтра у тебя уже будет план.","Памятник ставят тому, кто никуда не торопится. Я торопился, поэтому сразу гора.","Круглый кабинет хорош тем, что в угол не поставят.","Я не спорю. Я объясняю, почему уже прав.","Домашнее задание не волк, но смотрит так же.","Чтобы найти выход, сначала надо войти.","План был хороший. Жаль, что он не познакомился с реальностью.","Тишина это когда слышно, как думает холодильник.","Самый короткий путь тот, по которому уже не надо идти.","Любую карту можно понять, если перестать держать её вверх ногами.","Я запомнил всё, кроме того, что забыл.","Если тебя никто не видит, проверь: возможно, ты дома один.","Дождь идёт, а мы стоим. Кто из нас быстрее?","Сон это тренировка перед тем, чтобы ещё полежать.","Понедельник начинается в воскресенье вечером. Я засекал.","Великие люди тоже искали второй носок.","Ошибиться может каждый, но у меня это выходит увереннее.","Утка молчит не потому, что ей нечего сказать, а потому, что она золотая.","Если бассейн слишком глубокий, значит, пол слишком низкий.","Деньги любят счёт, а я люблю, когда он сходится.","Скромность украшает. Поэтому портретов всего восемнадцать.","Хороший совет ничего не стоит, поэтому я раздаю их пачками.","Последняя страница становится первой, если открыть книгу с конца."];function Cl(n){let t=["title",[0]];for(let p=1;p<Rl.length;p+=2)t.push(Rl[p+1]===void 0?[p]:[p,p+1]);t.length%2&&t.push([]);let e=()=>innerWidth>=700,i=0,r=null,s=(p,x,y)=>{let m=document.createElement(p);return x&&(m.className=x),y&&(m.textContent=y),m};function o(p){let x=s("div","pg"),y=t[p];if(y==="title")return x.classList.add("ttl"),x.append(s("h2","","Большая книга мыслей"),s("p","","Записано в этом доме"),s("small","","Первая цитата настоящая. Остальные придуманы для смеха.")),x;if(!y?.length)x.classList.add("ttl"),x.append(s("p","","Здесь будет следующая мысль. Она уже в пути."));else{p===1&&x.classList.add("one");for(let m of y)x.append(s("blockquote","","«"+Rl[m].replace(/\.$/,"")+"»"))}return x.append(s("i","no",String(p))),x}function a(p=0){let x=e();x&&(i-=i%2),i=Math.max(0,Math.min(t.length-(x?2:1),i));let y=n("bookP");y.className=x?"two":"",y.replaceChildren(o(i),...x?[o(i+1)]:[]),p&&(y.offsetWidth,y.classList.add(p>0?"fwd":"rev")),n("bookB").disabled=i===0,n("bookF").disabled=i+(x?2:1)>=t.length,n("bookN").textContent=`Страница ${x?`${i} и ${i+1}`:i} из ${t.length-1}`}let l=p=>{let x=i;i+=p*(e()?2:1),a(p),i===x&&(n("bookP").className=e()?"two":"")},c=()=>{r=document.activeElement,i=e()?0:1,a(),n("book").hidden=!1,n("bookF").focus()},h=()=>{n("book").hidden=!0,r?.focus?.()};n("bookB").onclick=()=>l(-1),n("bookF").onclick=()=>l(1),n("bookX").onclick=h,n("book").onclick=p=>{p.target===n("book")&&h()},n("book").addEventListener("keydown",p=>{if(p.key==="ArrowRight"||p.key==="PageDown")l(1);else if(p.key==="ArrowLeft"||p.key==="PageUp")l(-1);else if(p.key==="Escape")h();else{p.stopPropagation();return}p.preventDefault(),p.stopPropagation()});let f=null,d=n("bookP");return d.addEventListener("pointerdown",p=>{f=p.clientX}),d.addEventListener("pointerup",p=>{if(f===null)return;let x=p.clientX-f;f=null,Math.abs(x)>40&&l(x<0?1:-1)}),d.addEventListener("pointercancel",()=>{f=null}),addEventListener("resize",()=>{n("book").hidden||a()}),{open:c,close:h,get at(){return i},pages:t}}async function Xd(){{let c=Cl(h=>document.getElementById(h));document.getElementById("nglBook").onclick=c.open}if(!document.documentElement.hasAttribute("data-site")||!window.Auth)return;let n=c=>document.getElementById(c),t=c=>{n("impS").textContent=c},e=n("json"),i=null;window.Site||(window.Site={toast:t}),n("imp").hidden=!1,n("impIn").onclick=()=>Auth.openLogin("login"),n("impOut").onclick=()=>Auth.logout(),n("impAdd").onclick=()=>{e.value="",e.click()};let r=()=>{let c=Auth.me,h=Auth.isAdmin;n("impIn").hidden=!!c,n("impOut").hidden=!c,n("impAdd").hidden=!h,n("impOk").hidden=!(h&&i)};await Auth.ready,Auth.onChange(c=>{i=null,r(),t(c?`Вы вошли: ${c.username}`:"")});let s=c=>typeof c=="string"&&c.length<12e5&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(c),o=(c,h,f)=>Number.isFinite(c)&&c>=h&&c<=f,a=(c,h)=>typeof c=="string"?c.slice(0,h):"",l=c=>c.wall+`
`+c.title;e.onchange=async()=>{let c=e.files[0];if(c){i=null;try{let h=JSON.parse(await c.text());if(h?.format!=="hoichikov4-dom-add"||!Array.isArray(h.items)||!h.items.length||h.items.length>60)throw 0;i=h.items.map(f=>{if(!s(f.image)||!/^[a-z]+(-[nsew])?$/.test(f.wall)||!o(f.u,0,60)||!o(f.v,0,12)||!o(f.w,.4,4.6))throw 0;return{image:f.image,wall:f.wall,u:f.u,v:f.v,w:f.w,ar:["4:5","1:1","orig"].includes(f.ar)?f.ar:"4:5",frame:a(f.frame,10),title:a(f.title,60),sub:a(f.sub,80),shift:o(f.shift,0,1)?f.shift:.5,ph:0,img:!0}}),t(`В файле картин: ${i.length}. Прежние останутся на местах.`)}catch{i=null,t("Файл не подошёл. Нужен файл с новыми картинами.")}r()}},n("impOk").onclick=async()=>{let c=n("impOk"),h={p_token:Auth.token};c.disabled=!0;try{let f=await Auth.rpc("dom_get",h);if(!f||!Array.isArray(f.items))throw new Error("расстановка не прочиталась");let d=new Set(f.items.map(l)),p=i.filter(g=>!d.has(l(g)));if(!p.length){t("Эти картины уже висят."),i=null;return}let x=[...f.items],y=0;for(let{image:g,...M}of p){let S="p"+[...crypto.getRandomValues(new Uint8Array(8))].map(E=>E.toString(16).padStart(2,"0")).join("");t(`Загружаю ${++y} из ${p.length}`),await Auth.rpc("dom_image_put",{...h,p_key:S,p_data:g}),x.push({...M,k:S})}if((await Auth.rpc("dom_save",{...h,p_items:x,p_rev:f.rev})).conflict)throw new Error("расстановку только что изменили, попробуйте ещё раз");t(`Сохранено. Добавлено картин: ${p.length}, всего ${x.length}.`),i=null}catch(f){t("Не сохранилось: "+String(f.message||f).slice(0,140))}finally{c.disabled=!1,r()}}}var My={"4:5":.8,"1:1":1},es=[{id:"gold",name:"Золото",sw:"linear-gradient(135deg,#f7e3a4,#a97a2a 60%,#5a3f14)",prof:[[0,.015],[.018,.03],[.03,.026],[.075,.07],[.095,.074],[.105,.06],[.13,.05],[.14,0]]},{id:"wood",name:"Дерево",sw:"#6b4024",prof:[[0,.02],[.012,.032],[.016,.03],[.07,.05],[.085,.04],[.09,0]]},{id:"white",name:"Белая",sw:"#fbfaf6",prof:[[0,.02],[.015,.035],[.08,.045],[.09,.035],[.092,0]]},{id:"black",name:"Чёрная",sw:"#1c1b1a",prof:[[0,.03],[.004,.04],[.032,.04],[.035,0]]},{id:"none",name:"Без рамы",sw:"transparent",prof:[[0,.035],[.001,.035],[.002,0]]}],Kh=1.005,Yd=.046,jh=.05,Qh=224/1024,Ty=n=>{let t=(es.find(e=>e.id===n)||es[0]).prof;return t[t.length-1][0]};function qd(n,t,e,i=0){i&&(e=[...e,[e[e.length-1][0],-i]]);let r=[],s=[],o=[],a=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let c=0;c<4;c++){let h=a[c],f=a[(c+1)%4],d=[[0,-1],[1,0],[0,1],[-1,0]][c];for(let p=0;p+1<e.length;p++){let[x,y]=e[p],[m,g]=e[p+1],M=(w,R,et)=>[w[0]*(n/2+R),w[1]*(t/2+R),et],S=[M(h,m,g),M(f,m,g),M(f,x,y),M(h,x,y)],E=Math.hypot(m-x,g-y)||1,P=-(g-y)/E,L=(m-x)/E,U=[d[0]*P,d[1]*P,L],Z=c%2?t:n,J=[[0,m*3],[Z,m*3],[Z,x*3],[0,x*3]];for(let w of[0,1,2,0,2,3])r.push(...S[w]),s.push(...U),o.push(...J[w])}}let l=new Ke;return l.setAttribute("position",new ve(r,3)),l.setAttribute("normal",new ve(s,3)),l.setAttribute("uv",new ve(o,2)),l}var Kr={};function Ay(n){if(Kr[n])return Kr[n];let t=[["#6d7f7a","#36454a"],["#94785a","#4a3a30"],["#6f7690","#343a4e"],["#8a6a66","#46302f"]][n%4],e=qr(40+n),i=$n(512,640,(r,s,o)=>{let a=r.createRadialGradient(s*.4,o*.34,30,s/2,o/2,o*.72);a.addColorStop(0,t[0]),a.addColorStop(1,t[1]),r.fillStyle=a,r.fillRect(0,0,s,o);for(let c=0;c<260;c++){r.strokeStyle=`rgba(${e()>.5?"255,255,255":"0,0,0"},${e()*.05})`,r.lineWidth=8+e()*22;let h=e()*s,f=e()*o;r.beginPath(),r.moveTo(h,f),r.lineTo(h+(e()-.5)*130,f+(e()-.5)*130),r.stroke()}let l=(c,h,f,d)=>{let p=r.createLinearGradient(f,0,d,0);return p.addColorStop(0,c),p.addColorStop(1,h),p};r.fillStyle=l("#4f565e","#2d3238",60,450),r.beginPath(),r.moveTo(34,o),r.bezierCurveTo(44,500,110,466,196,440),r.lineTo(316,440),r.bezierCurveTo(402,466,468,500,478,o),r.fill(),r.fillStyle="#ece7dc",r.beginPath(),r.moveTo(200,436),r.lineTo(312,436),r.lineTo(256,566),r.fill(),r.fillStyle="#5d6b7c",r.beginPath(),r.moveTo(244,452),r.lineTo(268,452),r.lineTo(276,540),r.lineTo(256,566),r.lineTo(236,540),r.fill(),r.fillStyle=l("#3f464d","#262a2f",160,350);for(let c of[-1,1])r.beginPath(),r.moveTo(256+c*58,432),r.lineTo(256+c*92,470),r.lineTo(256+c*66,492),r.lineTo(256+c*2,572),r.fill();r.fillStyle=l("#c9bfae","#8f8677",206,306),r.fillRect(212,356,88,66),r.beginPath(),r.ellipse(256,420,44,26,0,0,7),r.fill(),r.fillStyle=l("#e0d7c8","#a89f90",170,345),r.beginPath(),r.moveTo(172,236),r.bezierCurveTo(170,130,342,130,340,236),r.bezierCurveTo(340,320,304,392,256,392),r.bezierCurveTo(208,392,172,320,172,236),r.fill(),r.font="600 25px system-ui, sans-serif",r.textAlign="center",r.fillStyle="rgba(255,255,255,.8)",r.fillText("место для портрета",256,610)});return Kr[n]=i}var Pl=new xn(1,1),Ey=new sn(1,1,1),Yo=class Yo{constructor(t,e,i){this.d=t,this.M=e,this.side=i,this.g=new zn,this.src=null,this.pic=new Ge(Pl,new un({toneMapped:!1})),this.shadow=new Ge(Pl,e.shade),this.shadow.renderOrder=2,this.fr=new Ge(new Ke,e.gold),this.back=new Ge(Pl,e.dark),this.plate=new Ge(Pl,new un({toneMapped:!1})),this.block=new Ge(Ey,e.gold),this.onFrame=!1,this.lift=0,this.sel=new Ge(new Ke,new un({color:"#4c86ff",toneMapped:!1})),this.sel.visible=!1,this.g.add(this.shadow,this.back,this.pic,this.fr,this.block,this.plate,this.sel),this.setImage(null),this.refresh()}get ir(){return this.src?this.src.width/this.src.height:.8}get ratio(){return this.d.ar==="orig"?Math.max(.4,Math.min(2.5,this.ir)):My[this.d.ar]||.8}get w(){return this.d.w}get h(){return this.d.w/this.ratio}get b(){return Ty(this.d.frame)}setImage(t){this.pic.material.map&&this.pic.material.map.dispose(),this.src=t;let e=this.d.img&&!t,i=()=>e?Kr.wait||(Kr.wait=$n(8,10,(a,l,c)=>{a.fillStyle="#4a4640",a.fillRect(0,0,l,c)})):Ay(this.d.ph||0),r=t||i(),s=Math.min(1,this.side*(this.d.w>2.4?1.25:1)/Math.max(r.width,r.height));s<1&&(r=$n(Math.round(r.width*s),Math.round(r.height*s),(a,l,c)=>{a.imageSmoothingQuality="high",a.drawImage(t||i(),0,0,l,c)}));let o=new ii(r);o.colorSpace=hn,o.anisotropy=4,this.pic.material.map=o,this.pic.material.needsUpdate=!0}refresh(){let{w:t,h:e,d:i,b:r}=this,s=es.find(d=>d.id===i.frame)||es[0],o=this.M;this.pic.scale.set(t,e,1),this.pic.position.z=s.prof[0][1]-.004,this.back.scale.set(t+r,e+r,1),this.back.position.z=.004,this.lift=i.v-e/2-r<Kh?Yd:0;let a=[t,e,i.frame,this.lift].join();a!==this.key&&(this.key=a,this.fr.geometry.dispose(),this.fr.geometry=qd(t,e,s.prof,this.lift),this.fr.material={gold:o.gold,wood:o.wood,white:o.trim,black:o.dark,none:o.paper}[s.id],this.sel.geometry.dispose(),this.sel.geometry=qd(t+2*r+.02,e+2*r+.02,[[0,.012],[0,.05],[.022,.05],[.022,.012]])),this.shadow.scale.set((t+2*r)*1.42,(e+2*r)*1.36,1),this.shadow.position.set(0,-.07,.001-this.lift);let l=this.pic.material.map,c=this.ratio,h=this.ir,f=i.shift??.5;l.repeat.set(1,1),l.offset.set(0,0),h>c+.001?(l.repeat.x=c/h,l.offset.x=(1-c/h)*f):h<c-.001&&(l.repeat.y=h/c,l.offset.y=(1-h/c)*(1-f)),this.label(),this.place()}get cropped(){return this.src&&Math.abs(this.ir-this.ratio)>.01?this.ir>this.ratio?"x":"y":""}label(){let{title:t,sub:e}=this.d,i=(t||"")+`
`+(e||"");if(this.plate.visible=this.block.visible=!!(t||e),Yo.ver++,i===this.lk)return;this.lk=i;let r=this.plate.material;if(r.map&&r.map.dispose(),!this.plate.visible)return;let s=$n(1024,224,(a,l,c)=>{let h=a.createLinearGradient(0,0,l,c);h.addColorStop(0,"#e8cc84"),h.addColorStop(.5,"#d2ad58"),h.addColorStop(1,"#c1984a"),a.fillStyle=h,a.fillRect(0,0,l,c),a.strokeStyle="rgba(80,54,14,.55)",a.lineWidth=6,a.strokeRect(13,13,l-26,c-26),a.fillStyle="#33240c",a.textAlign="center",a.textBaseline="middle";let f=(p,x,y,m)=>{if(p){do a.font=`${m} ${y}px Georgia, 'Times New Roman', serif`,y-=2;while(a.measureText(p).width>l-90&&y>22);a.fillText(p,l/2,x,l-70)}};a.font="700 78px Georgia, 'Times New Roman', serif";let d=(t||"").split(" ");if(!e&&d.length>1&&a.measureText(t).width>l-90){let p=1,x=1e9;for(let y=1;y<d.length;y++){let m=Math.abs(d.slice(0,y).join(" ").length-d.slice(y).join(" ").length);m<x&&(x=m,p=y)}f(d.slice(0,p).join(" "),74,72,700),f(d.slice(p).join(" "),154,72,700)}else f(t,e?84:114,78,700),f(e,t?160:114,50,400)}),o=new ii(s);o.colorSpace=hn,o.anisotropy=4,r.map=o,r.needsUpdate=!0}place(){let t=jn(this.d.wall);if(!t)return;if(this.d.v-this.h/2-this.b<Kh!=!!this.lift)return this.refresh();let e=t.at(this.d.u),i=t.sag(this.w+2*this.b,this.d.u)+.004+this.lift;Yo.ver++,this.g.position.set(e.x+e.nx*i,t.fy+this.d.v,e.z+e.nz*i),this.g.rotation.y=Math.atan2(e.nx,e.nz),this.setPlate()}get pw(){return this.w>2.4?Math.min(1.1,this.w*.26):Math.min(.62,Math.max(.3,this.w*.56))}setPlate(){let t=this.pw,e=t*Qh,i=this.h/2+this.b,r=es.find(l=>l.id===this.d.frame)||es[0];this.plate.scale.set(t,e,1);let s,o,a=-.004-this.lift;this.onFrame?(s=-i+Math.max(e,this.b)/2,o=Math.max(...r.prof.map(l=>l[1]))+.012,a=0):(s=-i-jh-e/2,o=this.d.v+s-e/2<Kh?Yd-this.lift+.012:.012),this.plate.position.set(0,s,o),this.block.scale.set(t,e,o-a-.001),this.block.position.set(0,s,(o+a-.001)/2)}static plates(t){for(let e of t){if(!e.plate.visible)continue;let i=jn(e.d.wall),r=e.pw/2+.01,s=e.d.v-e.h/2-e.b-jh,o=s-e.pw*Qh,a=e.d.u,l=(h,f,d,p)=>a+r>h&&a-r<f&&s>d&&o<p,c=o<.22||i.block.some(h=>l(h.u0,h.u1,h.v0,h.v1))||t.some(h=>h!==e&&h.d.wall===e.d.wall&&l(h.d.u-h.w/2-h.b,h.d.u+h.w/2+h.b,h.d.v-h.h/2-h.b,h.d.v+h.h/2+h.b));c!==e.onFrame&&(e.onFrame=c,e.setPlate())}}hit(t,e){let i=new V(0,0,1).applyAxisAngle(new V(0,1,0),this.g.rotation.y),r=e.dot(i);if(r>-1e-5)return null;let s=this.g.position.clone().addScaledVector(i,.04),o=s.clone().sub(t).dot(i)/r;if(o<0)return null;let a=t.clone().addScaledVector(e,o).sub(s),l=a.x*i.z-a.z*i.x,c=.02;return Math.abs(l)<this.w/2+this.b+c&&Math.abs(a.y)<this.h/2+this.b+c?{t:o,x:l,y:a.y}:null}dispose(){this.pic.material.map?.dispose(),this.plate.material.map?.dispose(),this.fr.geometry.dispose(),this.sel.geometry.dispose()}};Au(Yo,"ver",0);var As=Yo;function Il(n,t){let e=null;for(let i of Ri)for(let r of i.hits(n,t)){let s=n.y-i.fy+t.y*r.t;r.u<0||r.u>i.L||s<0||s>i.H||e&&r.t>=e.t||i.open.some(o=>r.u>o.u0&&r.u<o.u1&&s>o.v0&&s<o.v1)||(e={wall:i,u:r.u,v:s,t:r.t,front:r.front})}return e}function er(n,t,e,i,r){let s=n.w/2+n.b,o=n.h/2+n.b,a=o+.12,l=t.H-o-.4,c=.06;if(a>l)return null;let h=/oval$/.test(t.id),f=h?s:s+.1,d=t.L-f;if(f>d)return null;let p=(E,P,L)=>Math.max(P,Math.min(L,E));e=p(e,f,d),i=p(i,a,l);let x=[...t.block,...r.filter(E=>E!==n&&E.d.wall===t.id).map(E=>{let P=E.w/2+E.b+c,L=E.h/2+E.b+c,U=E.plate.visible&&!E.onFrame?jh+E.pw*Qh:0;return{u0:E.d.u-P,u1:E.d.u+P,v0:E.d.v-L-U,v1:E.d.v+L}})],y=(E,P)=>E>=f-1e-6&&E<=d+1e-6&&P>=a-1e-6&&P<=l+1e-6&&!x.some(L=>E+s>L.u0+1e-4&&E-s<L.u1-1e-4&&P+o>L.v0+1e-4&&P-o<L.v1-1e-4);if(y(e,i))return{u:e,v:i};let m=[e,f,d],g=[i,a,l];for(let E of x)m.push(E.u0-s,E.u1+s),g.push(E.v0-o,E.v1+o);let M=null,S=1e9;for(let E of m)for(let P of g){let L=Math.hypot(E-e,(P-i)*1.3);L<S&&y(E,P)&&(S=L,M={u:E,v:P})}return M}function Zd(n,t,e,i){let r=null,s=1e9;for(let o of Ri)if(o.room===t)for(let a=.4;a<o.L;a+=.35){let l=Math.max(2,e.y-o.fy),c=er(n,o,a,l,i);if(!c||Math.abs(c.v-l)>.7)continue;let h=o.at(c.u),f=Math.hypot(h.x-e.x,h.z-e.z);f<s-.01&&(s=f,r={wall:o.id,...c})}return r}var tu=()=>[["hall-n",2.05,2.1,1.15],["hall-n",7.45,2.1,1.15],["hall-w",6.5,2.35,.9],["hall-e",1.5,2.35,.9],["gallery-w",2.15,2.1,1.05],["gallery-w",4.6,2.1,1.25],["gallery-w",8,2.2,1.5],["gallery-w",10.6,2.1,1.05],["gallery-n",3.4,2.1,1.2],["gallery-n",6.4,2.1,1.2],["gallery-e",3.4,2.1,1.05],["gallery-e",6.8,2.1,1.05],["library-n",4.75,2.42,.95],["library-w",7.2,2.1,1.05],["library-w",11.5,2.1,1.05],["oval",7.6,2.1,1.15],["oval",-7.6,2.1,1.15],["big-n",4,2.2,1.5],["big-n",7,2.3,1.8],["big-n",10,2.2,1.5],["big-w",7,2.2,1.6],["cab-w",3.25,2.2,1.5],["dining-n",8,2.2,1.4],["dining-e",4.9,2.2,1.6]].map(([n,t,e,i],r)=>({id:"p"+r,wall:n,u:t<0?jn(n).L+t:t,v:e,w:i,ar:"4:5",frame:"gold",title:"",sub:"",shift:.5,ph:r%4,img:!1}));var nt=n=>document.getElementById(n),Cs=(n,t,e)=>Math.max(t,Math.min(e,n)),ai=matchMedia("(pointer: coarse)").matches,no=matchMedia("(prefers-reduced-motion: reduce)").matches,An=nt("view"),ti=document.documentElement.hasAttribute("data-site"),Ii=!ti,ru=0,ia=!1,Ol=new Set,yi;try{yi=new Mo({canvas:An,antialias:!0,powerPreference:"high-performance"})}catch(n){throw nt("nogl").hidden=!1,Xd(),n}yi.toneMapping=zi;yi.shadowMap.enabled=!0;yi.shadowMap.type=gl;yi.shadowMap.autoUpdate=!1;yi.shadowMap.needsUpdate=!0;var Ul=Math.min(devicePixelRatio||1,ai?1.6:2),ci=new il,on=new Un(64,1,.08,420);on.rotation.order="YXZ";var zl;{let n=$n(16,512,(e,i,r)=>{let s=e.createLinearGradient(0,0,0,r);s.addColorStop(0,"#5f97cf"),s.addColorStop(.34,"#9cc4e6"),s.addColorStop(.5,"#e2eef4"),s.addColorStop(1,"#cfe0cf"),e.fillStyle=s,e.fillRect(0,0,i,r)}),t=new ii(n);t.colorSpace=hn,zl=new Ge(new Hn(390,24,16),new un({map:t,side:Nn,fog:!1,toneMapped:!1,depthWrite:!1})),zl.renderOrder=-1,ci.add(zl)}ci.fog=new nl("#dbe9ee",60,260);var du=Od();for(let n of["facade","roof","ceil","plinth"])du[n].shadowSide=Cn;var ir=kd(ci,du),cp=new fl("#ffffff","#e9e3d8",2.1),Ry={club:.75,obs:1,safe:1.5,tun:1.6,sit:1.6,gar:1.7};ci.add(cp);var rr=new ml("#fff7ea",1.7);rr.position.set(29,49,54);rr.castShadow=!0;rr.shadow.mapSize.set(ai?2048:3072,ai?2048:3072);Object.assign(rr.shadow.camera,{left:-68,right:68,top:46,bottom:-46,near:1,far:195});rr.shadow.bias=-6e-4;rr.shadow.normalBias=.035;ci.add(rr);var ou=Array.from({length:5},()=>{let n=new pl("#ffe6bd",1,11,1.7);return ci.add(n),n}),Jd=-1,ss={x:0,z:0,lv:0};function Cy(){Jd!==As.ver&&(As.plates(We),Jd=As.ver);let n=Ze(rt.x,rt.z,rt.lv),t=qh(n);if(Pi>0){let r=Ze(ss.x,ss.z,ss.lv);r!==n&&(t=[...new Set([...t,...qh(r)])])}Xh.map((r,s)=>[Math.hypot(r[0]-rt.x,r[1]-rt.z)+(r[3]===2&&rt.lv>=0||(r[3]||0)===rt.lv?0:60),s]).sort((r,s)=>r[0]-s[0]).slice(0,5).map(r=>r[1]).sort((r,s)=>r-s).forEach((r,s)=>{let[o,a,l,c,h]=Xh[r];ou[s].position.set(o,h||(c===2?ee+.6:c<0?Qe+2.7:c?ee+2.6:ot+2.9),a),ou[s].intensity=l});let e=yi.shadowMap.needsUpdate,i=n==="yard";for(let r in ir)r!=="drawer"&&(ir[r].visible=e||(r==="ext"?t.some(s=>s!=="dn"):t.includes(r)));cp.intensity=Ry[n]||2.1;for(let r of We)r.g.visible=t.includes(Yh(jn(r.d.wall).room))&&!(i&&Math.hypot(r.g.position.x-rt.x,r.g.position.z-rt.z)>24);for(let r of Tn.values())r.g.visible=Zy(r,t)}var $o=(()=>{let n=null,t=new Promise(i=>{if(ti)return i(!1);try{let r=indexedDB.open("hoichikov4_dom",1);r.onupgradeneeded=()=>r.result.createObjectStore("kv"),r.onsuccess=()=>{n=r.result,i(!0)},r.onerror=()=>i(!1),r.onblocked=()=>i(!1)}catch{i(!1)}}),e=(i,r)=>t.then(s=>s?new Promise((o,a)=>{let l=n.transaction("kv",i),c=r(l.objectStore("kv"));l.oncomplete=()=>o(c.result),l.onerror=l.onabort=()=>a(l.error)}):void 0);return{ok:t,get:i=>e("readonly",r=>r.get(i)),set:(i,r)=>e("readwrite",s=>s.put(r,i)),del:i=>e("readwrite",r=>r.delete(i))}})(),We=[],sa=new Map,$d=0,Kd=!0,hp=()=>We.map(n=>({...n.d}));function au(){Kd&&(Kd=!1,en("Браузер не даёт сохранить расстановку. Сохраните её в файл: кнопка «Файл».",7e3))}function Pn(){if(ti){ia=!0,nt("pubBtn").hidden=!Ii;return}clearTimeout($d),$d=setTimeout(async()=>{if(!await $o.ok)return au();try{await $o.set("layout",hp())}catch{au()}},350)}var up=(n,t)=>{sa.set(n,t),ti||$o.set("img:"+n,t).catch(au)},Hl=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("img")),i.src=n});function ra(n,t){let e=n.naturalWidth||n.width,i=n.naturalHeight||n.height,r=Math.min(1,t/Math.max(e,i));return $n(Math.max(1,Math.round(e*r)),Math.max(1,Math.round(i*r)),(s,o,a)=>{s.fillStyle="#fff",s.fillRect(0,0,o,a),s.imageSmoothingQuality="high",s.drawImage(n,0,0,o,a)})}async function Py(n){let t=URL.createObjectURL(n);try{let e=ra(await Hl(t),1280);return{c:e,url:e.toDataURL("image/jpeg",.86)}}finally{URL.revokeObjectURL(t)}}var fp=4.6,dp=n=>n.w>2.4?1600:1280,Iy=ai?800:1280,Wt=null,bn=!1;function Ps(n){let t=new As(n,du,Iy);return We.push(t),ci.add(t.g),t.g.traverse(e=>{e.castShadow=!1}),Ce(),t}function Fl(n){We.splice(We.indexOf(n),1),ci.remove(n.g),n.dispose(),As.ver++,Wt===n&&vi(null),Ce()}var jr=()=>"p"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),jd=(n,t)=>typeof n=="string"?n.slice(0,t):"",nr=(n,t,e,i)=>Number.isFinite(n)?Cs(n,t,e):i;function pp(n){let t=n&&jn(n.wall);return t?{id:jr(),k:typeof n.k=="string"&&/^[a-z0-9]{6,40}$/.test(n.k)?n.k:void 0,wall:t.id,u:nr(n.u,0,t.L,1),v:nr(n.v,0,t.H,1.9),w:nr(n.w,.4,fp,1),ar:["4:5","1:1","orig"].includes(n.ar)?n.ar:"4:5",frame:es.some(e=>e.id===n.frame)?n.frame:"gold",title:jd(n.title,60),sub:jd(n.sub,80),shift:nr(n.shift,0,1,.5),ph:nr(n.ph,0,3,0)|0,img:!!n.img}:null}function or(n){let t=jn(n.d.wall),e=er(n,t,n.d.u,n.d.v,We);return e&&Object.assign(n.d,e),n.refresh(),!!e}async function Wl(n,t,e){if(!Ii)return;if(n=[...n].filter(o=>!o.type||o.type.startsWith("image/")),!n.length)return en("Это не картинка. Подойдут JPG, PNG и WebP.");lr(!0);let i=null,r=0,s=0;for(let o of n){let a;try{a=await Py(o)}catch{r++;continue}let l=t;if(t=null,!l&&e){let c={id:jr(),wall:e.wall.id,u:e.u,v:e.v,w:1.05,ar:"4:5",frame:"gold",title:"",sub:"",shift:.5,ph:0,img:!1};l=Ps(c);let h=er(l,e.wall,e.u,e.v,We);h?Object.assign(c,h):(Fl(l),l=null),e=null}if(!l){let c=Ze(rt.x,rt.z,rt.lv),h=Ly(),f=We.filter(d=>!d.d.img).map(d=>({q:d,s:d.g.position.distanceTo(h)+(jn(d.d.wall).room===c?0:100)})).sort((d,p)=>d.s-p.s)[0];if(f&&(f.s<100||!Kn[c]))l=f.q;else{l=Ps({id:jr(),wall:"gallery-w",u:1,v:1.8,w:1.05,ar:"4:5",frame:"gold",title:"",sub:"",shift:.5,ph:0,img:!1});let d=null;for(let p of[c,"gallery","hall","oval","library","ugal","uhall","big"])if(Kn[p]&&(d=Zd(l,p,h,We)))break;if(!d){Fl(l),s++;continue}Object.assign(l.d,d)}}l.d.img=!0,l.d.k=jr(),l.setImage(a.c),l.d.shift=l.ir<l.ratio?.2:.5,l.refresh(),up(l.d.id,a.url),i=l,Ce()}Pn(),i&&(vi(i),Dy(i)||Ko(i)),r?en(r===n.length?"Картинка не открылась. Попробуйте JPG или PNG.":`Не открылось файлов: ${r}. Попробуйте JPG или PNG.`):s&&en("На стенах больше нет места. Уменьшите или уберите часть портретов.")}var rt={x:0,z:30,y:0,lv:0,yaw:0,pitch:.04},ls=new Set,rs={x:0,y:0},tn=null,oi=!0,Ce=()=>{oi=!0},Qd=()=>new V(0,0,-1).applyEuler(on.rotation);function Ly(){let n=Il(on.position,Qd());return n?on.position.clone().addScaledVector(Qd(),n.t):on.position.clone()}function Dy(n){let t=n.g.position.clone().project(on);return t.z<1&&Math.abs(t.x)<.8&&t.y>-.75&&t.y<.8&&n.g.position.distanceTo(on.position)<9&&Il(on.position,n.g.position.clone().sub(on.position).normalize())?.wall.id===n.d.wall}var pu=(n,t)=>{let e=(t-n)%(2*Math.PI);return e>Math.PI&&(e-=2*Math.PI),e<-Math.PI&&(e+=2*Math.PI),e};function mp(n,t,e,i=0,r=rt.lv,s=900){fn=null;let o=r!==rt.lv||Math.hypot(n-rt.x,t-rt.z)>12||Ze(n,t,r)!==Ze(rt.x,rt.z,rt.lv)||Ho(Ze(n,t,r));no||o?(Object.assign(rt,{x:n,z:t,yaw:e,pitch:i,lv:r,y:Ci(n,t,r)}),tn=null,o&&!no&&(An.classList.remove("fade"),An.offsetWidth,An.classList.add("fade"))):tn={t:0,ms:s,a:{...rt},x:n,z:t,dyaw:pu(rt.yaw,e),pitch:i},Ce()}function Ko(n){let t=jn(n.d.wall).lv,e=t===2?Fd(jn(n.d.wall).room,n.g.position.y,n.g.position.z):t,i=n.g.rotation.y,r=Math.tan(on.fov*Math.PI/360),s=n.h+2*n.b+.5,o=n.w+2*n.b+.3,a=Sp()?.5:.66,l=Cs(Math.max(s/(2*r*a),o/(2*r*on.aspect*.8)),1.1,5.5),c={x:0,z:0};for(;;l-=.25)if(c.x=n.g.position.x+Math.sin(i)*l,c.z=n.g.position.z+Math.cos(i)*l,l<1.1||Ze(c.x,c.z,e)===jn(n.d.wall).room){let h={...c};if(tr(h,e),l<1.1||Math.hypot(h.x-c.x,h.z-c.z)<.05)break}tr(c,e),mp(c.x,c.z,Math.atan2(c.x-n.g.position.x,c.z-n.g.position.z),Math.atan2(n.g.position.y-Ci(c.x,c.z,e)-mu,Math.hypot(c.x-n.g.position.x,c.z-n.g.position.z)),e)}var Uy=n=>n==="yard"?Bh:Kn[n]||wl[n];function Xl(n){let t=Uy(n),[e,i,r]=t.at;mp(e,i,r,Kn[n]?.03:.04,t.lv||0),Oi()}var mu=1.62,Zo=mu,fn=null,tp=null,ep=null;function gu(){if(bn||tn)return null;let n=Ze(rt.x,rt.z,rt.lv),t=null,e=1.5;for(let i of $r){let r=i.x-rt.x,s=i.z-rt.z,o=Math.hypot(r,s);o>=e||i.lv!==rt.lv||Ze(i.x,i.z,i.lv)!==n||Jy(i)||o>.5&&(-Math.sin(rt.yaw)*r-Math.cos(rt.yaw)*s)/o<.25||(e=o,t=i)}return t}var gp=(n,t,e,i,r,s)=>{no?(Object.assign(rt,{x:n,z:t,yaw:e,pitch:i}),tn=null):tn={t:0,ms:r,a:{...rt},x:n,z:t,dyaw:pu(rt.yaw,e),pitch:i,...s},Ce()};function xp(n){bn||(fn=n,Oi(),gp(n.x,n.z,n.yaw??rt.yaw,Math.max(-.25,Math.min(.12,rt.pitch)),650))}function oa(){if(!fn)return;let n={x:fn.out[0],z:fn.out[1]};tr(n,rt.lv),fn=null,gp(n.x,n.z,rt.yaw,rt.pitch,380,{hold:!0})}var _p=()=>{if(fn)oa();else{let n=gu();n&&xp(n)}},yp=4.6,Bl=9,zy=4.2,vp=7.6,Fe=0,xi=0,kl=0,jo=()=>fn||tn?0:Bd(rt.x,rt.z,rt.lv,Fe);function Ny(n,t){let e=rt.x,i=rt.z,r=Ci(e,i,rt.lv),s=!!xi||Fe>jo()+.01;rt.x+=n,rt.z+=t,tr(rt,rt.lv,Fe);let o=Ml(rt.x,rt.z,rt.lv);o===1&&!Jr(rt.x,rt.z)&&(o=0);let a=Ci(rt.x,rt.z,o),l=r-a;if(l<-.62&&Fe+l<-Oy||!o&&Fe>3&&np(rt.x,rt.z)&&!np(e,i)){rt.x=e,rt.z=i;return}if(rt.lv=o,s||l>.3){let c=rt.y+Fe;Fe=Math.max(0,Fe+l),rt.y=c-Fe,o===0&&l>3&&tr(rt,0,Fe)}}var Oy=.06,np=(n,t)=>Math.abs(n)<5.6&&t>8.3&&t<11.1;function Yl(){if(!(as||bn)){if(fn)return oa();tn||xi||Fe>jo()+.01||(Oi(),xi=Vh(rt.x,rt.z,rt.lv,Fe)?vp:yp,kl=(kl+1)%8,Rs=Math.min(Rs,Math.max(Date.now(),Lp+900)),Ce())}}var Fy=2.7,Qn=$h(" ");Qn.tag.visible=Qn.g.visible=!1;ci.add(Qn.g);var ar=!1,Pi=0,eu=[0,0];try{ar=localStorage.getItem("hoichikov4_dom_view")==="3"}catch{}function ql(n){ar=n,nt("cam").setAttribute("aria-pressed",n),nt("cam").lastElementChild.textContent=n?"Вид из глаз":"Вид со стороны";try{localStorage.setItem("hoichikov4_dom_view",n?"3":"1")}catch{}Ce()}function By(n){let t=rt.x,e=rt.z,i=rt.y+Zo+Fe,r=ar&&!bn&&!as,s=Math.sin(rt.yaw)*Math.cos(rt.pitch),o=Math.cos(rt.yaw)*Math.cos(rt.pitch),a=-Math.sin(rt.pitch),l=0;if(r){let f=rt.lv,d=Ze(t,e,f);for(let p=.15;p<=Fy;p+=.15){let x=t+s*p,y=e+o*p;if(f=Ml(x,y,f),f===1&&!Jr(x,y)&&(f=0),!Wh(x,i+a*p+.1*p,y,f,d))break;d=Ze(x,y,f),l=p,ss.lv=f}}Pi=l<Pi||no?l:Math.min(l,Pi+(l-Pi)*Math.min(1,n*7)+.002),ss.x=t+s*Pi,ss.z=e+o*Pi,on.position.set(ss.x,i+(a+.1)*Pi,ss.z),on.rotation.set(rt.pitch,rt.yaw,0),on.updateMatrixWorld(),Qn.g.visible=Pi>.75;let c=Math.hypot(t-eu[0],e-eu[1]),h=Qn.walk;return eu=[t,e],Qn.walk=c>.002&&c<1?(h||0)+c*3.4:0,Qn.g.visible&&(Qn.g.position.set(t,rt.y+Fe,e),Qn.g.rotation.y=rt.yaw,El(Qn,fn?fn.h:0,Qn.walk,xi?Math.max(.01,Fe-jo()):0)),l-Pi>.003||Qn.g.visible&&!!Qn.walk}var bp={x:1,y:1,flip:!1},_i={...bp};try{let n=JSON.parse(localStorage.getItem("hoichikov4_dom_look")||"null");n&&Object.assign(_i,{x:nr(n.x,.3,3,1),y:nr(n.y,.3,3,1),flip:!!n.flip})}catch{}function nu(n,t,e,i){let r=_i.flip?-1:1;rt.yaw+=n*e*_i.x*r,rt.pitch=Cs(rt.pitch+t*i*_i.y*r,-1.35,1.35),Ce()}var ns=0,is=0,Sp=()=>Wt&&bn&&innerWidth<760?nt("panel").offsetHeight:0;function Qo(){ns=innerWidth,is=innerHeight,yi.setPixelRatio(Ul),yi.setSize(ns,is,!1),on.aspect=ns/is,on.fov=ns<is?78:62;let n=Sp();n?on.setViewOffset(ns,is,0,n/2,ns,is):on.clearViewOffset(),on.updateProjectionMatrix(),Ce()}var ip=0,Ll=0,Dl=0;function lu(n){requestAnimationFrame(lu);let t=n-ip,e=Math.min(.05,t/1e3);if(ip=n,tn){tn.t=Math.min(1,tn.t+e*1e3/tn.ms);let c=tn.t<.5?2*tn.t**2:1-(2-2*tn.t)**2/2,h=tn.a;rt.x=h.x+(tn.x-h.x)*c,rt.z=h.z+(tn.z-h.z)*c,rt.yaw=h.yaw+tn.dyaw*c,rt.pitch=h.pitch+(tn.pitch-h.pitch)*c,rt.y=Ci(rt.x,rt.z,rt.lv),tn.t>=1&&(tn=null),oi=!0}let i=rs.x,r=rs.y,s=(...c)=>c.some(h=>ls.has(h));s("KeyW","ArrowUp")&&(r+=1),s("KeyS","ArrowDown")&&(r-=1),s("KeyD")&&(i+=1),s("KeyA")&&(i-=1),s("ArrowLeft")&&(rt.yaw+=e*1.9,oi=!0),s("ArrowRight")&&(rt.yaw-=e*1.9,oi=!0);let o=Math.hypot(i,r);if(o>.05&&fn&&oa(),o>.05&&!tn?.hold){tn=null,Oi();let c=(kh(rt.x,rt.z,rt.lv)&&Fe<.3?2:s("ShiftLeft","ShiftRight")?7.5:Ze(rt.x,rt.z,rt.lv)==="yard"?5.4:Fe>0&&Fe>jo()+.01?zy:3.2)*e/Math.max(1,o),h=Math.sin(rt.yaw),f=Math.cos(rt.yaw),d=(i*f-r*h)*c,p=(-i*h-r*f)*c,x=Math.ceil(Math.hypot(d,p)/.12);for(let y=0;y<x;y++)Ny(d/x,p/x);oi=!0}let a=Ci(rt.x,rt.z,rt.lv);Math.abs(a-rt.y)>.002?(rt.y+=(a-rt.y)*Math.min(1,e*12),oi=!0):rt.y=a;let l=fn?fn.h+.74:mu;if(Math.abs(l-Zo)>.002&&(Zo+=(l-Zo)*(no?1:Math.min(1,e*8)),oi=!0),xi||Fe>0){let c=jo();if(xi||Fe>c){let h=Fe;Fe+=xi*e-Bl*e*e/2,xi-=Bl*e;let f=Hh(Ze(rt.x,rt.z,rt.lv));Fe>f&&xi>0&&(Fe=Math.max(f,h),xi=0),oi=!0}Fe<=c&&xi<=0&&(Fe!==c&&(oi=!0),Fe=c,xi=0)}if($y(e)&&(oi=!0),jy(e)&&(oi=!0),!oi){Ll=Dl=0;return}oi=By(e),Cy(),zl.position.copy(on.position),yi.render(ci,on),qy(),t<200&&(Ll+=t,++Dl===45&&(Ll/Dl>27&&Ul>.8&&(Ul=Math.max(.8,Ul*.8),Qo()),Ll=Dl=0))}var sp=new zo,Es=new Map,Yn=null,Qr=null,os=()=>document.pointerLockElement===An;function sr(n,t){sp.setFromCamera(new _t(n/ns*2-1,1-t/is*2),on);let{origin:e,direction:i}=sp.ray,r=Il(e,i),s=null;for(let o of We){let a=o.g.visible&&o.hit(e,i);a&&(!s||a.t<s.t)&&(!r||a.t<r.t+.05)&&(s={p:o,...a})}return{wall:r&&r.front?r:null,hit:s}}An.addEventListener("pointerdown",n=>{if(os()){let e=sr(ns/2,is/2).hit;e&&e.t<9&&Ko(e.p);return}if(n.button)return;li(),document.activeElement?.blur?.();try{An.setPointerCapture(n.pointerId)}catch{}if(Es.set(n.pointerId,{x:n.clientX,y:n.clientY}),tn=null,Es.size===2&&bn&&Wt){let[e,i]=[...Es.values()];Qr={d:Math.hypot(e.x-i.x,e.y-i.y),w:Wt.d.w},Yn=null;return}if(Es.size>1)return;let t=sr(n.clientX,n.clientY).hit;Yn={x:n.clientX,y:n.clientY,move:!1,hit:t,grab:null},bn&&t&&(t.p===Wt||!ai)&&(t.p!==Wt&&vi(t.p),Yn.grab={x:t.x,y:t.y})});An.addEventListener("pointermove",n=>{if(os()){nu(-n.movementX,-n.movementY,.0022,.0022);return}let t=Es.get(n.pointerId);if(!t){if(!ai){let r=sr(n.clientX,n.clientY).hit;An.style.cursor=r?bn?"grab":"pointer":""}return}let e=n.clientX-t.x,i=n.clientY-t.y;if(t.x=n.clientX,t.y=n.clientY,Qr){let[r,s]=[...Es.values()];r&&s&&xu(Qr.w*Math.hypot(r.x-s.x,r.y-s.y)/Qr.d);return}Yn&&(!Yn.move&&Math.hypot(n.clientX-Yn.x,n.clientY-Yn.y)<6||(Yn.move||(Yn.move=!0,Oi()),Yn.grab?(ky(n.clientX,n.clientY),An.style.cursor="grabbing"):ai?nu(e,i,.0052,.0026):nu(e,i,.0036,.0036)))});function wp(n){if(!Es.delete(n.pointerId))return;if(Qr){Es.size<2&&(Qr=null,Yn=null,Pn());return}let t=Yn;if(Yn=null,An.style.cursor="",!t||n.type==="pointercancel"){t?.grab&&Pn();return}if(t.move){t.grab&&Pn();return}if(bn)t.hit?(t.hit.p===Wt&&ai&&Ko(Wt),vi(t.hit.p)):vi(null);else if(t.hit&&t.hit.t<14)Ko(t.hit.p);else if(!ai&&An.requestPointerLock)try{An.requestPointerLock()?.catch?.(()=>{})}catch{}}An.addEventListener("pointerup",wp);An.addEventListener("pointercancel",wp);document.addEventListener("pointerlockchange",()=>{nt("cross").hidden=!os(),os()&&Oi()});function ky(n,t){let e=sr(n,t).wall;if(!e||!Wt)return;let i=e.wall,r=e.u-Yn.grab.x,s=e.v-Yn.grab.y,o=We.filter(c=>c!==Wt&&c.d.wall===i.id).map(c=>c.d.v),a=o.find(c=>Math.abs(c-s)<.07);a!==void 0&&(s=a);let l=er(Wt,i,r,s,We);l&&(Object.assign(Wt.d,{wall:i.id,...l}),Wt.place(),Ce())}An.addEventListener("wheel",n=>{n.preventDefault(),bn&&Wt&&xu(Wt.d.w*(n.deltaY<0?1.05:.952))},{passive:!1});function xu(n){if(!Wt)return;let t={...Wt.d};Wt.d.w=Cs(Math.round(n*100)/100,.4,fp),(!or(Wt)||Math.hypot(Wt.d.u-t.u,Wt.d.v-t.v)>.8)&&(Wt.d=Object.assign(Wt.d,t),Wt.refresh()),nt("size").value=Wt.d.w,_u(),Pn(),Ce()}{let n=nt("joy"),t=nt("knob"),e=null,i=s=>{let o=n.getBoundingClientRect(),a=o.width/2,l=(s.clientX-o.left-a)/a,c=(s.clientY-o.top-a)/a,h=Math.hypot(l,c);h>1&&(l/=h,c/=h),rs.x=Math.abs(l)<.12?0:l,rs.y=Math.abs(c)<.12?0:-c,t.style.transform=`translate(${l*a*.6}px,${c*a*.6}px)`};n.addEventListener("pointerdown",s=>{e=s.pointerId;try{n.setPointerCapture(e)}catch{}i(s),s.preventDefault()}),n.addEventListener("pointermove",s=>{s.pointerId===e&&i(s)});let r=s=>{s.pointerId===e&&(e=null,rs.x=rs.y=0,t.style.transform="")};n.addEventListener("pointerup",r),n.addEventListener("pointercancel",r),ai&&document.body.classList.add("touch")}addEventListener("keydown",n=>{if(!as){if(n.target.closest?.("input,textarea,select")){n.key==="Escape"&&n.target.blur();return}if(!(n.ctrlKey||n.metaKey||n.altKey))if(/^(Key[WASD]|Arrow|Shift)/.test(n.code)){if(bn&&Wt&&n.shiftKey&&n.code.startsWith("Arrow")){Gy(n.code),n.preventDefault();return}ls.add(n.code),n.code.startsWith("Arrow")&&n.preventDefault()}else if(n.code==="Space"){let t=n.target.closest?.("button,a,[role=button]"),e=!1;try{e=!!t?.matches(":focus-visible")}catch{}if(e||!nt("big").hidden||!nt("note").hidden||!nt("book").hidden)return;n.preventDefault(),t?.blur?.(),n.repeat||Yl()}else n.code==="KeyF"?_p():n.code==="KeyV"&&!n.repeat?ql(!ar):n.code==="KeyG"?nt("drawer").hidden?nt("read").hidden||nt("read").click():Mu():n.code==="KeyT"?ti&&(n.preventDefault(),ta.show(!0)):n.code==="KeyM"?so(nt("big").hidden):n.code==="KeyE"?lr(!bn):n.key==="Escape"?Wt?vi(null):li():(n.key==="Delete"||n.key==="Backspace")&&bn&&Wt&&bu(Wt)}});addEventListener("keyup",n=>ls.delete(n.code));addEventListener("blur",()=>ls.clear());function Gy(n){let e=er(Wt,jn(Wt.d.wall),Wt.d.u+(n==="ArrowRight"?.05:n==="ArrowLeft"?-.05:0),Wt.d.v+(n==="ArrowUp"?.05:n==="ArrowDown"?-.05:0),We);e&&(Object.assign(Wt.d,e),Wt.place(),Pn(),Ce())}addEventListener("dragover",n=>{n.preventDefault()});addEventListener("drop",n=>{if(n.preventDefault(),!n.dataTransfer.files.length)return;let t=sr(n.clientX,n.clientY);Wl(n.dataTransfer.files,t.hit&&!t.hit.p.d.img?t.hit.p:null,t.wall)});addEventListener("paste",n=>{if(n.target.closest?.("input,textarea"))return;let t=[...n.clipboardData?.files||[]];t.length&&Wl(t,Wt&&!Wt.d.img?Wt:null)});var rp=0;function en(n,t=4200,e,i){let r=nt("toast");if(r.replaceChildren(n),e){let s=document.createElement("button");s.textContent=e,s.onclick=()=>{r.hidden=!0,i()},r.append(s)}r.hidden=!1,clearTimeout(rp),rp=setTimeout(()=>{r.hidden=!0},t)}function Oi(){nt("hint").hidden=!0}function li(){nt("big").hidden=!0,nt("menu").hidden=!0,nt("look").hidden=!0,nt("setBtn").setAttribute("aria-expanded","false"),nt("fileBtn").setAttribute("aria-expanded","false")}function lr(n){n===bn||n&&!Ii||(bn=n,n&&oa(),n&&os()&&document.exitPointerLock(),document.body.classList.toggle("edit",n),nt("editBtn").textContent=n?"Готово":"Расставить портреты",nt("editBtn").setAttribute("aria-pressed",n),nt("addBtn").hidden=!n,n?(Oi(),Pp.includes(Ze(rt.x,rt.z,rt.lv))&&Xl("hall"),We.length||en("Стены пустые. Нажмите «Добавить» и выберите картинки.")):vi(null),Ce())}function _u(){Wt&&(nt("sizeOut").textContent=`${Math.round(Wt.w*100)} × ${Math.round(Wt.h*100)} см`)}function vi(n){Wt&&(Wt.sel.visible=!1);let t=Wt;Wt=n,nt("panel").hidden=!n,document.body.classList.toggle("has-sel",!!n),n&&(n.sel.visible=!0,nt("pTitle").value=n.d.title,nt("pSub").value=n.d.sub,nt("size").value=n.d.w,_u(),yu()),(!!t!=!!n||n)&&Qo(),Ce()}function yu(){let n=Wt;nt("pick").textContent=n.d.img?"Заменить картинку":"Выбрать картинку",nt("pick").classList.toggle("main",!n.d.img),nt("arRow").hidden=!n.d.img;for(let e of nt("frames").children)e.setAttribute("aria-checked",e.dataset.id===n.d.frame);for(let e of nt("ratios").children)e.setAttribute("aria-checked",e.dataset.id===n.d.ar);let t=n.cropped;nt("shiftRow").hidden=!t,nt("shiftL").textContent=t==="x"?"Кадр левее или правее":"Кадр выше или ниже",nt("shift").value=n.d.shift}for(let n of es){let t=document.createElement("button");t.type="button",t.dataset.id=n.id,t.setAttribute("role","radio"),t.title=n.name,t.setAttribute("aria-label",n.name),t.innerHTML=`<i style="background:${n.sw}"></i>`,t.onclick=()=>{let e=Wt.d.frame;Wt.d.frame=n.id,or(Wt)||(Wt.d.frame=e,Wt.refresh(),en("С этой рамой портрет здесь не помещается.")),yu(),Pn(),Ce()},nt("frames").append(t)}for(let n of nt("ratios").children)n.onclick=()=>{let t=Wt.d.ar;Wt.d.ar=n.dataset.id,or(Wt)||(Wt.d.ar=t,Wt.refresh(),en("Так портрет здесь не помещается. Уменьшите его.")),_u(),yu(),Pn(),Ce()};nt("pTitle").oninput=n=>{Wt.d.title=n.target.value.slice(0,60),Wt.refresh(),Pn(),Ce()};nt("pSub").oninput=n=>{Wt.d.sub=n.target.value.slice(0,80),Wt.refresh(),Pn(),Ce()};nt("size").oninput=n=>xu(+n.target.value);nt("shift").oninput=n=>{Wt.d.shift=+n.target.value,Wt.refresh(),Pn(),Ce()};var Mp=null,vu=n=>{Mp=n,nt("file").value="",nt("file").multiple=!n,nt("file").click()};nt("pick").onclick=()=>vu(Wt);nt("addBtn").onclick=()=>vu(null);nt("file").onchange=n=>Wl(n.target.files,Mp);nt("done").onclick=()=>vi(null);function bu(n){let t={...n.d},e=n.src;Fl(n),Pn(),en("Портрет убран.",6e3,"Вернуть",()=>{let i=Ps(t);e&&i.setImage(e),or(i),lr(!0),vi(i),Pn()})}nt("del").onclick=()=>bu(Wt);nt("editBtn").onclick=()=>lr(!bn);nt("sit").onclick=_p;nt("cam").onclick=()=>{Oi(),ql(!ar)};ql(ar);nt("jump").onpointerdown=n=>{n.preventDefault(),Yl()};nt("jump").onclick=n=>{n.detail||Yl()};function Tp(){nt("lx").value=_i.x,nt("ly").value=_i.y,nt("lf").checked=_i.flip,nt("lxo").textContent=Math.round(_i.x*100)+"%",nt("lyo").textContent=Math.round(_i.y*100)+"%"}function Zl(n){Object.assign(_i,n),Tp();try{localStorage.setItem("hoichikov4_dom_look",JSON.stringify(_i))}catch{}}nt("lx").oninput=n=>Zl({x:+n.target.value});nt("ly").oninput=n=>Zl({y:+n.target.value});nt("lf").onchange=n=>Zl({flip:n.target.checked});nt("lr").onclick=()=>Zl(bp);Tp();nt("setBtn").onclick=()=>{let n=!nt("look").hidden;li(),nt("look").hidden=n,nt("setBtn").setAttribute("aria-expanded",!n)};nt("fileBtn").onclick=()=>{let n=nt("menu"),t=n.hidden;li(),n.hidden=!t,nt("fileBtn").setAttribute("aria-expanded",!n.hidden)};nt("mSave").onclick=()=>{li();let n={format:"hoichikov4-dom",version:1,items:We.map(i=>({...i.d,image:i.d.img?sa.get(i.d.id):void 0}))},t=document.createElement("a"),e=URL.createObjectURL(new Blob([JSON.stringify(n)],{type:"application/json"}));t.href=e,t.download="dom-portrety.json",document.body.append(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(e),2e4)};nt("mOpen").onclick=()=>{li(),nt("json").value="",nt("json").click()};nt("json").onchange=async n=>{let t=n.target.files[0];if(t)try{let e=JSON.parse(await t.text());if(!/^hoichikov4-dom(-add)?$/.test(e?.format)||!Array.isArray(e.items))throw 0;e.add=e.format.endsWith("-add");let i=Su();if(e.add){let r=await Vl(e.items.slice(0,120),s=>s.image,!0);return en(r?`Добавлено картин: ${r}. Прежние на своих местах.`+(ti?" Нажмите «Сохранить на сайте».":""):"Эти картины уже висят.",9e3,r?"Убрать новые":"",()=>Gl(i))}await Vl(e.items.slice(0,120),r=>r.image),en("Расстановка открыта.",7e3,"Вернуть прежнюю",()=>Gl(i))}catch{en("Файл не подошёл. Нужен файл, который сохранила эта страница.")}};nt("mReset").onclick=async()=>{if(ti)return li(),Jl();li();let n=Su();Ap(),en("Развеска как в начале.",7e3,"Вернуть портреты",()=>Gl(n))};nt("mClear").onclick=()=>{li();let n=Su();io(),Pn(),en("Стены пустые.",7e3,"Вернуть портреты",()=>Gl(n))};var Ap=()=>{let n=nt("preset"),t=n?JSON.parse(n.textContent):tu();if(n)return Vl(t,e=>e.image);io(),t.forEach(e=>Ps({...e,id:jr()})),Pn()},Su=()=>We.map(n=>({d:{...n.d},src:n.src}));function io(){for(vi(null);We.length;)Fl(We[0])}function Gl(n){io();for(let{d:t,src:e}of n){let i=Ps(t);e&&(i.setImage(e),i.refresh())}Pn()}async function Vl(n,t,e=!1){let i=[];for(let s of n){let o=pp(s);if(!o||e&&We.some(c=>c.d.wall===o.wall&&c.d.title===o.title&&c.d.img))continue;let a=null,l=o.img&&await t(s);if(typeof l=="string"&&/^data:image\/(jpeg|png|webp);base64,/.test(l))try{a=ra(await Hl(l),dp(o))}catch{}o.img=!!a,o.k=a?jr():void 0,i.push({d:o,c:a,s:l})}let r=[];e||io();for(let{d:s,c:o,s:a}of i){let l=Ps(s);r.push(l),o&&(l.setImage(o),up(s.id,a.length<16e5?a:o.toDataURL("image/jpeg",.9))),l.refresh()}for(let s of e?r:We)or(s);return(r.length||!e)&&Pn(),r.length}async function Jl(){let n=null;try{n=await Auth.rpc("dom_get",{p_token:Auth.token})}catch{return en("Портреты не загрузились. Проверьте интернет и обновите страницу.",8e3),!1}io(),ru=n?.rev||0,Ol.clear();let t=n?n.items:Ii?tu():[];for(let e of t){let i=pp(e);if(!i||!Ii&&!i.img)continue;let r=Ps(i);i.img&&(Ol.add(i.k),Auth.rpc("dom_image",{p_token:Auth.token,p_key:i.k}).then(async s=>{if(!/^data:image\/(jpeg|png|webp);base64,/.test(s||""))return;let o=ra(await Hl(s),dp(i));sa.set(i.id,s),r.d.k===i.k&&We.includes(r)&&(r.setImage(o),r.refresh(),Ce())}).catch(()=>{}))}for(let e of We)or(e);return ia=!1,nt("pubBtn").hidden=!0,Ce(),!0}async function Ep(){let n=nt("pubBtn");n.disabled=!0,n.textContent="Сохраняю…";try{for(let i of We)if(i.d.img&&!Ol.has(i.d.k)){let r=sa.get(i.d.id);for(let s=1280;r&&r.length>11e5&&s>500;s-=200)r=ra(i.src,s).toDataURL("image/jpeg",.84);await Auth.rpc("dom_image_put",{p_token:Auth.token,p_key:i.d.k,p_data:r}),Ol.add(i.d.k)}let t=We.map(({d:i})=>({wall:i.wall,u:i.u,v:i.v,w:i.w,ar:i.ar,frame:i.frame,title:i.title,sub:i.sub,shift:i.shift,ph:i.ph,img:i.img,k:i.img?i.k:void 0})),e=await Auth.rpc("dom_save",{p_token:Auth.token,p_items:t,p_rev:ru});e.conflict?en("На сайте уже новая расстановка с другого устройства.",12e3,"Загрузить её",Jl):(ru=e.rev,ia=!1,n.hidden=!0,en("Сохранено. Теперь это видят все, кто заходит в дом."))}catch(t){en("Не сохранилось: "+String(t.message||t).slice(0,120),8e3)}n.disabled=!1,n.textContent="Сохранить на сайте"}nt("pubBtn").onclick=Ep;function op(){Ii=!!(window.Auth&&Auth.isAdmin),nt("editBtn").hidden=nt("fileBtn").hidden=!Ii,Ii||(lr(!1),li())}ti&&(nt("home").hidden=nt("home2").hidden=nt("talkBtn").hidden=!1,nt("editBtn").hidden=nt("fileBtn").hidden=!0,nt("mReset").textContent="Вернуть как на сайте",addEventListener("beforeunload",n=>{ia&&Ii&&n.preventDefault()}));var Vy="http://www.w3.org/2000/svg",rn=(n,t,e,i)=>{let r=document.createElementNS(Vy,n);for(let s in t)r.setAttribute(s,t[s]);return i&&(r.textContent=i),e?.append(r),r},Hy="-58 -19.8 116 35.6",iu=64,Wy="-75 -75 150 152",Xy={stairs:"Лестница",cab:"Зал заседаний",oval:"Овальный кабинет",uoval:"Жёлтая гостиная",hall:"Парадный холл"};function Rp(n,t){let e=(c,h,f)=>{c.dataset.room=h,c.setAttribute("tabindex",0),c.setAttribute("role","button"),c.setAttribute("aria-label",f);let d=()=>{so(!1),Xl(h)};c.onclick=p=>{p.stopPropagation(),d()},c.onkeydown=p=>{(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),d())}},i=(c,h,f,d,p)=>{let x=f.split(" "),y=rn("text",{x:c,y:h-(x.length-1)*d*.55,"font-size":d},p);x.forEach((m,g)=>rn("tspan",{x:c,dy:g?d*1.1:0},y,m))};e(rn("rect",{x:-75,y:-75,width:150,height:152,class:"land"},n),"yard","Двор");let r=rn("g",{class:"deco"},n);for(let[c,h,f,d]of[[-2.8,15,5.6,59],[-62.5,15.6,125,3.4],[-62.5,-26,3,42],[59.5,-26,3,42],[-62.5,-28,125,3],[-1.5,-45,3,17],[-41.5,-33,3,5],[-26,37,52,2],[25,31,14,14],[-38.5,31.5,13,13]])rn("rect",{x:c,y:h,width:f,height:d},r);rn("circle",{cx:0,cy:50,r:9.5},r),rn("rect",{x:-72,y:-72,width:144,height:146,class:"fence"},r);let s=rn("g",{class:"wet"},n);rn("ellipse",{cx:34,cy:-47,rx:13,ry:8.5},s);for(let[c,h,f]of[[0,50,4.6],[-11.5,26,2.7],[11.5,26,2.7]])rn("circle",{cx:c,cy:h,r:f},s);if(rn("rect",{x:-51.9,y:-55.8,width:23.8,height:23.8,class:"maze"},n),rn("circle",{cx:0,cy:-48,r:4.3,class:"maze"},n),t){for(let[c,h,f]of[["gate",0,70],["maze",-40,-44],["pond",34,-47],["rotunda",0,-56]]){let d=rn("g",{class:"spot"},n);e(d,c,wl[c].name),rn("rect",{x:h-13,y:f-5,width:26,height:10,class:"hit"},d),i(h,f+1,wl[c].name,6,d)}rn("g",{class:"only-land"},n)}let o=[0,1,-1].map(c=>{let h=rn("g",{},n);rn("path",{d:c<0?"M-40-18.5H40V-15H30.5V-2.5H-30.5V-15H-40z":"M-56.5-18.500H-30.5V-8.5H-15.5V-17.5H-6.1V-8.5H6.1V-17.5H15.5V-8.5H30.5V-18.500H56.5V8.5H-56.5z",class:"body"},h);for(let f in Kn){let d=Kn[f];if(d.both?c<0&&f==="stairs":(d.lv||0)!==c)continue;let[p,x]=c<0&&d.both?[-18,-8.6]:[d.z0,d.z1],y=d.a?rn("ellipse",{cx:d.cx,cy:d.cz,rx:d.a,ry:d.b},h):f==="balcony"?rn("rect",{x:-5.4,y:8.6,width:10.8,height:2.3},h):rn("rect",{x:d.x0,y:p,width:d.x1-d.x0,height:x-p},h);e(y,f,d.name),t&&f!=="balcony"?i(d.a?d.cx:(d.x0+d.x1)/2,(d.a?d.cz:(p+x)/2)+.6,Xy[f]||d.name,1.75,h):t&&i(0,10.3,"Балкон",1.6,h)}return h}),a=rn("g",{class:"ppl"},n),l=rn("path",{d:"M0-3L2.1 2.1L0 1L-2.1 2.1z",class:"dot"},n);return{svg:n,fl:o,ppl:a,dot:l,view(c){this.v=c,n.setAttribute("viewBox",c==="land"?Wy:t?Hy:`${Cs(rt.x-iu/2,-58,58-iu).toFixed(1)} -19.8 ${iu} 35.6`),[0,1,-1].forEach((h,f)=>{o[f].style.display=h===(c==="land"?0:c)?"":"none"}),n.classList.toggle("island",c==="land")}}}var Nl=Rp(nt("plan"),!1),Jo=Rp(nt("bigPlan"),!0),Yy=0;function Cp(n){Yy=n,Jo.view(n);for(let t of nt("tabs").children)t.setAttribute("aria-pressed",t.dataset.v===String(n));Ce()}for(let n of nt("tabs").children)n.onclick=()=>Cp(n.dataset.v==="land"?"land":+n.dataset.v);function so(n){if(n&&(nt("big").hidden=!1,li(),os()&&document.exitPointerLock(),Cp(Ze(rt.x,rt.z,rt.lv)==="yard"?"land":rt.lv)),nt("big").hidden=!n,n){let t=nt("bigBox");t.scrollLeft=(rt.x+58)/116*t.scrollWidth-t.clientWidth/2}}nt("mapBtn").onclick=()=>so(!0);nt("bigX").onclick=()=>so(!1);nt("big").onclick=n=>{n.target===nt("big")&&so(!1)};nt("enter").onclick=()=>Xl("hall");var ap="",cu=null;function qy(){let n=Ze(rt.x,rt.z,rt.lv);if(n!==ap){ap=n,nt("where").textContent=n==="yard"?Bh.name:Kn[n].name;for(let r of document.querySelectorAll("#plan [data-room], #bigPlan [data-room]"))r.classList.toggle("on",r.dataset.room===n);n!=="yard"&&Oi()}Nl.view(n==="yard"&&Math.max(Math.abs(rt.x)/58,rt.z/15,-rt.z/19)>1?"land":rt.lv);for(let r of nt("big").hidden?[Nl]:[Nl,Jo]){let s=r.v==="land"?2.3:1;r.dot.setAttribute("transform",`translate(${Cs(rt.x,-73,73)} ${Cs(rt.z,-73,75)}) scale(${r===Jo?s*.6:s}) rotate(${-rt.yaw*180/Math.PI})`),r.dot.style.display=r===Jo&&r.v!=="land"&&(r.v!==rt.lv||n==="yard")?"none":"";let o=r.ppl;for(;o.childNodes.length>Tn.size;)o.lastChild.remove();for(;o.childNodes.length<Tn.size;)rn("circle",{},o);let a=0;for(let l of Tn.values()){let c=o.childNodes[a++];c.setAttribute("cx",l.x.toFixed(1)),c.setAttribute("cy",l.z.toFixed(1)),c.setAttribute("r",s*.9),c.style.display=r.v==="land"||l.lv===r.v?"":"none"}}let t=!bn&&sr(ns/2,is/2).hit,e=t&&t.t<5.5&&(t.p.d.title||t.p.d.sub||!t.p.d.img)?t.p:null;e!==cu&&(cu=e,nt("cap").hidden=!e,e&&(nt("capT").textContent=e.d.title||(e.d.img?"":"Пустая рама"),nt("capS").textContent=e.d.sub,nt("hang").hidden=e.d.img||!Ii));let i=fn?null:gu();if(i!==tp||ep!==fn){tp=i,ep=fn;let r=nt("sit");r.hidden=!(i||fn),r.textContent=fn?"Встать":"Сесть"}nt("read").hidden=bn||n!=="book"||Math.hypot(rt.x-Go.x,rt.z-Go.z-.4)>2.1||!nt("book").hidden,nt("drawer").hidden=!ti||bn||n!=="oval"||Math.hypot(rt.x-Zh.x,rt.z-Zh.z)>1.35}nt("hang").onclick=()=>{let n=cu;n&&(lr(!0),vi(n),vu(n))};var as=!1;ti&&(window.Site||(window.Site={toast:n=>en(n)}));function hu(n){n!==as&&(as=n,nt("gate").hidden=!n,document.body.classList.toggle("gated",n),n?(ls.clear(),rs.x=rs.y=0,nt("note").hidden=nt("book").hidden=!0,$l()):(Rs=0,Ce()))}nt("gIn").onclick=()=>window.Auth?Auth.openLogin("login"):location.reload();nt("gNew").onclick=()=>window.Auth?Auth.openLogin("register"):location.reload();var Pp=["yard","balcony","terw","tere"],Tn=new Map,Zy=(n,t)=>{let e=Ze(n.x,n.z,n.lv);return Pp.includes(e)?t.includes("front")||t.includes("rear"):t.includes(Yh(e))},Jy=n=>{for(let t of Tn.values())if(t.p===1&&t.lv===n.lv&&Math.hypot(t.tx-n.x,t.tz-n.z)<.3)return!0;return!1},su=!0,wu=!1,ta=Wd(nt,{touch:ai,near:()=>Tn.size,unlock:()=>{ls.clear(),os()&&document.exitPointerLock(),li(),Oi()},bubble:(n,t)=>{let e=Tn.get(n);e&&Gd(e,t,Ce)}}),Ip=Cl(nt);nt("read").onclick=()=>{ls.clear(),os()&&document.exitPointerLock(),li(),Ip.open(),Ce()};var Rs=0,Lp=0,qo=!1,Dp=Date.now(),to="",lp=0;for(let n of["pointerdown","keydown","pointermove"])addEventListener(n,()=>{Dp=Date.now()},{passive:!0});function uu(n){let t=Tn.get(n);t&&(ci.remove(t.g),t.dispose(),Tn.delete(n),Ce())}function $l(){wu=!1;for(let n of[...Tn.keys()])uu(n);if(Up(),!!to){to="";try{fetch(Auth.SUPABASE_URL+"/rest/v1/rpc/dom_leave",{method:"POST",keepalive:!0,headers:{apikey:Auth.SUPABASE_KEY,"Content-Type":"application/json"},body:JSON.stringify({p_token:Auth.token})}).catch(()=>{})}catch{}}}function Up(){let n=Tn.size;nt("who").hidden=!n,nt("who").textContent="Рядом: "+n}async function zp(){if(qo||!ti||as||!window.Auth?.me||document.hidden)return;qo=!0,Lp=Date.now();let n=(fn?1:0)+(su?2*kl:0),t=[rt.x.toFixed(1),rt.z.toFixed(1),rt.yaw.toFixed(1),rt.lv,n].join(),e=t!==to;to=t;let i=Date.now();try{let r=await Auth.rpc("dom_tick",{p_token:Auth.token,p_x:+rt.x.toFixed(2),p_z:+rt.z.toFixed(2),p_yaw:+(rt.yaw%(2*Math.PI)).toFixed(2),p_lv:rt.lv,p_pose:n});if(lp=0,wu=!0,as||document.hidden){qo=!1;return}let s=new Set,o=e;for(let a of Array.isArray(r)?r.slice(0,24):[]){if(typeof a.n!="string"||![a.x,a.z,a.r].every(Number.isFinite))continue;let l=a.n.slice(0,24),c=a.l===1||a.l===-1?a.l:0;s.add(l);let h=Tn.get(l);h||(h=$h(l),Object.assign(h,{x:a.x,z:a.z,yaw:a.r,tx:a.x,tz:a.z,tr:a.r,lv:c,k:1,walk:0}),Tn.set(l,h),ci.add(h.g),h.dt=1);let f=Math.hypot(a.x-h.x,a.z-h.z);Math.hypot(a.x-h.tx,a.z-h.tz)>.15&&(o=!0),(f>14||h.lv!==c&&(f>7||h.lv+c<0&&!Ho(Ze(a.x,a.z,c))))&&(h.x=a.x,h.z=a.z,h.lv=c,h.gy=void 0),Object.assign(h,{fx:h.x,fz:h.z,fr:h.yaw,tx:a.x,tz:a.z,tr:a.r,p:a.p&1,lt:c,k:0});let d=a.p>>1&7;h.j!==void 0&&d!==h.j&&(h.left=Math.min(3,(d-h.j+8)%8),h.done=!1),h.j=d,h.dt=Cs((i-(h.at||i-1e3))/1e3,.6,3)*1.1,h.at=i}for(let a of[...Tn.keys()])s.has(a)||uu(a);Up(),Ce(),Rs=Date.now()+(Tn.size?o?1e3:2500:e?4e3:6e3)}catch(r){if(su&&/Неверное место/.test(r.message||"")){su=!1,Rs=0,qo=!1;return}if(/Войдите/.test(r.message||"")){for(let s of[...Tn.keys()])uu(s);to="",hu(!0)}Rs=Date.now()+Math.min(6e4,5e3*2**lp++)}qo=!1}setInterval(()=>{if(Date.now()-Dp>6e5){to&&$l();return}Date.now()>=Rs&&zp(),wu&&!as&&!document.hidden&&ta.due&&ta.poll()},250);addEventListener("pagehide",()=>{ti&&$l()});document.addEventListener("visibilitychange",()=>{ti&&(document.hidden?$l():Rs=0)});function $y(n){let t=!1;for(let e of Tn.values()){if(e.k>=1&&e.done&&!e.left&&!e.v&&!e.move)continue;e.h??(e.h=0),e.v??(e.v=0),e.k=Math.min(1,e.k+n/e.dt);let i=e.x,r=e.z;e.x=e.fx+(e.tx-e.fx)*e.k,e.z=e.fz+(e.tz-e.fz)*e.k,e.yaw=e.fr+pu(e.fr,e.tr)*Math.min(1,e.k*2),e.lt!==void 0&&e.lt!==e.lv&&!(e.lv===1&&e.lt===0&&e.k<1&&Jr(e.x,e.z)&&!Jr(e.tx,e.tz))&&(e.lv>e.lt&&Jr(e.tx,e.tz)&&!Ho(Ze(e.tx,e.tz,e.lt))&&(e.gy=void 0),e.lv=e.lt);let s=Ci(e.x,e.z,e.lv);e.gy-s>.3&&(e.h+=e.gy-s,e.v||(e.v=-.001)),e.gy=s;let o=e.p?0:Gh(e.x,e.z,e.lv,.1);if(e.left&&!e.v&&(e.v=Vh(e.x,e.z,e.lv,e.h)?vp:yp,e.left--),e.v||e.h>o){e.h+=e.v*n-Bl*n*n/2,e.v=e.v-Bl*n||-.001;let f=Hh(Ze(e.x,e.z,e.lv));e.h>f&&e.v>0&&(e.v=-.001)}e.v<=0&&e.h<=o&&(e.v=0,e.h=o-e.h>.002?e.h+(o-e.h)*Math.min(1,n*10):o),e.move=e.h!==o;let a=e.v?Math.max(.01,e.h-o):0,l=Math.hypot(e.x-i,e.z-r),c=e.p&&e.k>=1,h=c&&$r.find(f=>f.lv===e.lv&&Math.hypot(f.x-e.x,f.z-e.z)<.3);e.walk=l>.002?e.walk+l*3.4:0,e.done=e.k>=1,e.g.position.set(e.x,s+e.h,e.z),e.g.rotation.y=e.yaw,El(e,c?h?h.h:.5:0,e.walk,a),t=!0}return t}var eo=0,fu=0,ea="",na=null,Ky=ir.drawer.position.z;function jy(n){let t=ir.drawer,e=Ky-eo*.3,i=e-t.position.z;return Math.abs(i)<.001?!1:(t.position.z+=no?i:i*Math.min(1,n*7),eo===.08&&Math.abs(i)<.006&&(eo=0),!0)}async function Mu(){if(!window.Auth?.isAdmin)return eo=.08,Ce(),en("Ящик заперт. Ключ есть только у администраторов сайта.");os()&&document.exitPointerLock();let n;try{n=await Auth.rpc("dom_note_get",{p_token:Auth.token})}catch(t){return en(String(t.message||t).slice(0,120))}eo=1,Ce(),fu=n.rev||0,ea=n.body||"",nt("noteT").value=na??ea,nt("noteBy").textContent=n.by?`Последним писал ${n.by}, ${new Date(n.at).toLocaleString("ru-RU",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})}`:"Записка пустая",Np(),nt("note").hidden=!1,ls.clear(),ai||nt("noteT").focus()}var Np=()=>{nt("noteN").textContent=nt("noteT").value.length+" из 4000",nt("noteOk").disabled=nt("noteT").value===ea};function Tu(){let n=nt("noteT").value;na=n!==ea?n:null,nt("note").hidden=!0,eo=0,Ce(),na!==null&&en("Записка не сохранена. Текст останется в ящике, пока открыта страница.")}nt("noteT").oninput=Np;nt("noteX").onclick=Tu;nt("drawer").onclick=Mu;nt("note").addEventListener("keydown",n=>{n.key==="Escape"&&(n.stopPropagation(),Tu())});nt("noteOk").onclick=async()=>{let n=nt("noteOk"),t=nt("noteT").value;n.disabled=!0;try{let e=await Auth.rpc("dom_note_save",{p_token:Auth.token,p_body:t,p_rev:fu});if(e.conflict){en("Записку уже переписал другой администратор. Скопируйте свой текст, закройте ящик и откройте его снова.",9e3),na=null,n.disabled=!1;return}fu=e.rev,ea=t,na=null,Tu(),en("Записка лежит в ящике.")}catch(e){en("Не сохранилось: "+String(e.message||e).slice(0,120),7e3),n.disabled=!1}};addEventListener("resize",Qo);An.addEventListener("webglcontextlost",n=>n.preventDefault());An.addEventListener("webglcontextrestored",()=>{yi.shadowMap.needsUpdate=!0,Ce()});nt("hint").querySelector("p").textContent=ai?"Джойстик слева: идти. Палец по экрану: смотреть. Кнопка справа: прыжок, человечек слева: вид со стороны. На стулья можно сесть.":"W A S D: идти. Мышь: смотреть. Пробел: прыжок. F: сесть или встать. V: вид со стороны. M: карта. T: чат. Нажмите на портрет, чтобы подойти.";(async()=>{if(ti){if(Qo(),requestAnimationFrame(lu),!window.Auth)return hu(!0);await Auth.ready,op();let t=null;Auth.onChange(e=>{op();let i=e?e.username+e.role:"";hu(!e),t!==i&&(t=i,ta.reset(),e?Jl():(io(),ia=!1,nt("pubBtn").hidden=!0))});return}let n=null;try{n=await $o.get("layout")}catch{}if(Array.isArray(n))for(let t of n){if(!jn(t.wall))continue;let e=Ps(t);or(e),t.img&&$o.get("img:"+t.id).then(async i=>{if(!i)throw 0;sa.set(t.id,i),e.setImage(ra(await Hl(i),1280)),e.refresh(),Ce()}).catch(()=>{t.img=!1,Ce()})}else await Ap();Qo(),requestAnimationFrame(lu)})();location.hash==="#test"&&(window.DOM3D={Ray:zo,drop:bu,me:rt,list:We,scene:ci,cam:on,renderer:yi,teleport:Xl,setEdit:lr,select:vi,focus:Ko,useFiles:Wl,pick:sr,fit:er,walls:Ri,dirty:Ce,get sel(){return Wt},load:Vl,layout:hp,keys:ls,joy:rs,seats:$r,near:gu,sit:xp,stand:oa,look:_i,zones:ir,lamps:ou,get seat(){return fn},get eye(){return Zo},siteLoad:Jl,publish:Ep,get canEdit(){return Ii},collide:tr,others:Tn,net:zp,openDrawer:Mu,bigMap:so,mini:Nl,bigP:Jo,groundAt:Ci,roomAt:Ze,get gated(){return as},jump:Yl,topAt:Gh,chat:ta,book:Ip,roomsOf:Kn,levelAt:Ml,get hop(){return Fe},get back(){return Pi},get third(){return ar},setThird:ql,self:Qn,camAt:ss,clear:Wh,zoneVis:()=>Object.keys(ir).filter(n=>ir[n].visible),get jumps(){return kl},get noteText(){return nt("noteT").value}});})();
