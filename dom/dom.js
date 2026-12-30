/* Собрано из dom/src. three.js: MIT, threejs.org */
(()=>{var cm=Object.defineProperty;var um=(n,t,e)=>t in n?cm(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var Wh=(n,t,e)=>um(n,typeof t!="symbol"?t+"":t,e);var hm=0,qh=1,fm=2;var Tl=1,dm=2,Qi=3,zs=0,Fn=1,gn=2,Es=0,Wr=1,Xh=2,Yh=3,Zh=4,pm=5,Ks=100,mm=101,ym=102,Jh=103,Kh=104,xm=200,wm=201,gm=202,vm=203,Jc=204,Kc=205,_m=206,bm=207,Am=208,Sm=209,Mm=210,Tm=211,Em=212,Cm=213,Rm=214,zm=0,Pm=1,Im=2,Ya=3,Lm=4,Dm=5,Bm=6,Um=7,Wu=0,Nm=1,Om=2,Vi=0,Fm=1,km=2,Gm=3,Hm=4,Vm=5,Wm=6,qm=7;var Cd=300,Yr=301,Zr=302,$c=303,jc=304,El=306,Io=1e3,mn=1001,Qc=1002,In=1003,$h=1004;var wo=1005;var Cn=1006,uc=1007;var js=1008;var Cs=1009,Xm=1010,Ym=1011,qu=1012,Rd=1013,Ts=1014,Gi=1015,Lo=1016,zd=1017,Pd=1018,tr=1020,Zm=1021,Pi=1023,Jm=1024,Km=1025,er=1026,Jr=1027,Id=1028,Ld=1029,$m=1030,Dd=1031,Bd=1033,hc=33776,fc=33777,dc=33778,pc=33779,jh=35840,Qh=35841,tf=35842,ef=35843,Ud=36196,nf=37492,sf=37496,rf=37808,of=37809,af=37810,lf=37811,cf=37812,uf=37813,hf=37814,ff=37815,df=37816,pf=37817,mf=37818,yf=37819,xf=37820,wf=37821,mc=36492,gf=36494,vf=36495,jm=36283,_f=36284,bf=36285,Af=36286;var Za=2300,Ja=2301,yc=2302,Sf=2400,Mf=2401,Tf=2402;var Qm=3200,t0=3201,Xu=0,e0=1,Ms="",rn="srgb",Ds="srgb-linear",Yu="display-p3",Cl="display-p3-linear",Ka="linear",Je="srgb",$a="rec709",ja="p3";var vr=7680;var Ef=519,n0=512,i0=513,s0=514,Nd=515,r0=516,o0=517,a0=518,l0=519,tu=35044;var Cf="300 es",eu=1035,es=2e3,Qa=2001,Ps=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let r=this._listeners[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xc=Math.PI/180,nu=180/Math.PI;function ns(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]).toLowerCase()}function Ln(n,t,e){return Math.max(t,Math.min(e,n))}function c0(n,t){return(n%t+t)%t}function wc(n,t,e){return(1-e)*n+e*t}function Rf(n){return(n&n-1)===0&&n!==0}function iu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Hi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function He(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Lt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ln(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Se=class n{constructor(t,e,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c)}set(t,e,i,r,s,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],p=i[5],x=i[8],g=r[0],m=r[3],y=r[6],S=r[1],v=r[4],C=r[7],P=r[2],T=r[5],U=r[8];return s[0]=o*g+a*S+l*P,s[3]=o*m+a*v+l*T,s[6]=o*y+a*C+l*U,s[1]=c*g+u*S+f*P,s[4]=c*m+u*v+f*T,s[7]=c*y+u*C+f*U,s[2]=d*g+p*S+x*P,s[5]=d*m+p*v+x*T,s[8]=d*y+p*C+x*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,d=a*l-u*s,p=c*s-o*l,x=e*f+i*d+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=f*g,t[1]=(r*c-u*i)*g,t[2]=(a*i-r*o)*g,t[3]=d*g,t[4]=(u*e-r*l)*g,t[5]=(r*s-a*e)*g,t[6]=p*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(gc.makeScale(t,e)),this}rotate(t){return this.premultiply(gc.makeRotation(-t)),this}translate(t,e){return this.premultiply(gc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gc=new Se;function Od(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function tl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function u0(){let n=tl("canvas");return n.style.display="block",n}var zf={};function Fd(n){n in zf||(zf[n]=!0,console.warn(n))}var Pf=new Se().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),If=new Se().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),wa={[Ds]:{transfer:Ka,primaries:$a,toReference:n=>n,fromReference:n=>n},[rn]:{transfer:Je,primaries:$a,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Cl]:{transfer:Ka,primaries:ja,toReference:n=>n.applyMatrix3(If),fromReference:n=>n.applyMatrix3(Pf)},[Yu]:{transfer:Je,primaries:ja,toReference:n=>n.convertSRGBToLinear().applyMatrix3(If),fromReference:n=>n.applyMatrix3(Pf).convertLinearToSRGB()}},h0=new Set([Ds,Cl]),Ve={enabled:!0,_workingColorSpace:Ds,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!h0.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=wa[t].toReference,r=wa[e].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return wa[n].primaries},getTransfer:function(n){return n===Ms?Ka:wa[n].transfer}};function qr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _r,el=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{_r===void 0&&(_r=tl("canvas")),_r.width=t.width,_r.height=t.height;let i=_r.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=_r}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=tl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=qr(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(qr(e[i]/255)*255):e[i]=qr(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},f0=0,nl=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=ns(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(_c(r[o].image)):s.push(_c(r[o]))}else s=_c(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function _c(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?el.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var d0=0,Kn=class n extends Ps{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=mn,r=mn,s=Cn,o=js,a=Pi,l=Cs,c=n.DEFAULT_ANISOTROPY,u=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=ns(),this.name="",this.source=new nl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Io:t.x=t.x-Math.floor(t.x);break;case mn:t.x=t.x<0?0:1;break;case Qc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Io:t.y=t.y-Math.floor(t.y);break;case mn:t.y=t.y<0?0:1;break;case Qc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=Cd;Kn.DEFAULT_ANISOTROPY=1;var $e=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],p=l[5],x=l[9],g=l[2],m=l[6],y=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,C=(p+1)/2,P=(y+1)/2,T=(u+d)/4,U=(f+g)/4,j=(x+m)/4;return v>C&&v>P?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=T/i,s=U/i):C>P?C<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(C),i=T/r,s=j/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=U/s,r=j/s),this.set(i,r,s,e),this}let S=Math.sqrt((m-x)*(m-x)+(f-g)*(f-g)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(m-x)/S,this.y=(f-g)/S,this.z=(d-u)/S,this.w=Math.acos((c+p+y-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},su=class extends Ps{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new $e(0,0,t,e),this.scissorTest=!1,this.viewport=new $e(0,0,t,e);let r={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},i);let s=new Kn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new nl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},is=class extends su{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},il=class extends Kn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ru=class extends Kn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yi=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],d=s[o+0],p=s[o+1],x=s[o+2],g=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=x,t[e+3]=g;return}if(f!==g||l!==d||c!==p||u!==x){let m=1-a,y=l*d+c*p+u*x+f*g,S=y>=0?1:-1,v=1-y*y;if(v>Number.EPSILON){let P=Math.sqrt(v),T=Math.atan2(P,y*S);m=Math.sin(m*T)/P,a=Math.sin(a*T)/P}let C=a*S;if(l=l*m+d*C,c=c*m+p*C,u=u*m+x*C,f=f*m+g*C,m===1-a){let P=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=P,c*=P,u*=P,f*=P}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],d=s[o+1],p=s[o+2],x=s[o+3];return t[e]=a*x+u*f+l*p-c*d,t[e+1]=l*x+u*d+c*f-a*p,t[e+2]=c*x+u*p+a*d-l*f,t[e+3]=u*x-a*f-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),d=l(i/2),p=l(r/2),x=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*p*x,this._y=c*p*f-d*u*x,this._z=c*u*x+d*p*f,this._w=c*u*f-d*p*x;break;case"YXZ":this._x=d*u*f+c*p*x,this._y=c*p*f-d*u*x,this._z=c*u*x-d*p*f,this._w=c*u*f+d*p*x;break;case"ZXY":this._x=d*u*f-c*p*x,this._y=c*p*f+d*u*x,this._z=c*u*x+d*p*f,this._w=c*u*f-d*p*x;break;case"ZYX":this._x=d*u*f-c*p*x,this._y=c*p*f+d*u*x,this._z=c*u*x-d*p*f,this._w=c*u*f+d*p*x;break;case"YZX":this._x=d*u*f+c*p*x,this._y=c*p*f+d*u*x,this._z=c*u*x-d*p*f,this._w=c*u*f-d*p*x;break;case"XZY":this._x=d*u*f-c*p*x,this._y=c*p*f-d*u*x,this._z=c*u*x+d*p*f,this._w=c*u*f+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=i+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ln(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*r+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),u=2*(a*e-s*r),f=2*(s*i-o*e);return this.x=e+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return bc.copy(this).projectOnVector(t),this.sub(bc)}reflect(t){return this.sub(bc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ln(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bc=new W,Lf=new yi,ss=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ci):Ci.fromBufferAttribute(s,o),Ci.applyMatrix4(t.matrixWorld),this.expandByPoint(Ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ga.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ga.copy(i.boundingBox)),ga.applyMatrix4(t.matrixWorld),this.union(ga)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Ci),Ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(go),va.subVectors(this.max,go),br.subVectors(t.a,go),Ar.subVectors(t.b,go),Sr.subVectors(t.c,go),gs.subVectors(Ar,br),vs.subVectors(Sr,Ar),Vs.subVectors(br,Sr);let e=[0,-gs.z,gs.y,0,-vs.z,vs.y,0,-Vs.z,Vs.y,gs.z,0,-gs.x,vs.z,0,-vs.x,Vs.z,0,-Vs.x,-gs.y,gs.x,0,-vs.y,vs.x,0,-Vs.y,Vs.x,0];return!Ac(e,br,Ar,Sr,va)||(e=[1,0,0,0,1,0,0,0,1],!Ac(e,br,Ar,Sr,va))?!1:(_a.crossVectors(gs,vs),e=[_a.x,_a.y,_a.z],Ac(e,br,Ar,Sr,va))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Zi=[new W,new W,new W,new W,new W,new W,new W,new W],Ci=new W,ga=new ss,br=new W,Ar=new W,Sr=new W,gs=new W,vs=new W,Vs=new W,go=new W,va=new W,_a=new W,Ws=new W;function Ac(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Ws.fromArray(n,s);let a=r.x*Math.abs(Ws.x)+r.y*Math.abs(Ws.y)+r.z*Math.abs(Ws.z),l=t.dot(Ws),c=e.dot(Ws),u=i.dot(Ws);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var p0=new ss,vo=new W,Sc=new W,nr=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):p0.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vo.subVectors(t,this.center);let e=vo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(vo,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vo.copy(t.center).add(Sc)),this.expandByPoint(vo.copy(t.center).sub(Sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ji=new W,Mc=new W,ba=new W,_s=new W,Tc=new W,Aa=new W,Ec=new W,sl=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ji.copy(this.origin).addScaledVector(this.direction,e),Ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Mc.copy(t).add(e).multiplyScalar(.5),ba.copy(e).sub(t).normalize(),_s.copy(this.origin).sub(Mc);let s=t.distanceTo(e)*.5,o=-this.direction.dot(ba),a=_s.dot(this.direction),l=-_s.dot(ba),c=_s.lengthSq(),u=Math.abs(1-o*o),f,d,p,x;if(u>0)if(f=o*l-a,d=o*a-l,x=s*u,f>=0)if(d>=-x)if(d<=x){let g=1/u;f*=g,d*=g,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-x?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c):d<=x?(f=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Mc).addScaledVector(ba,d),p}intersectSphere(t,e){Ji.subVectors(t.center,this.origin);let i=Ji.dot(this.direction),r=Ji.dot(Ji)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),u>=0?(s=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Ji)!==null}intersectTriangle(t,e,i,r,s){Tc.subVectors(e,t),Aa.subVectors(i,t),Ec.crossVectors(Tc,Aa);let o=this.direction.dot(Ec),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_s.subVectors(this.origin,t);let l=a*this.direction.dot(Aa.crossVectors(_s,Aa));if(l<0)return null;let c=a*this.direction.dot(Tc.cross(_s));if(c<0||l+c>o)return null;let u=-a*_s.dot(Ec);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class n{constructor(t,e,i,r,s,o,a,l,c,u,f,d,p,x,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c,u,f,d,p,x,g,m)}set(t,e,i,r,s,o,a,l,c,u,f,d,p,x,g,m){let y=this.elements;return y[0]=t,y[4]=e,y[8]=i,y[12]=r,y[1]=s,y[5]=o,y[9]=a,y[13]=l,y[2]=c,y[6]=u,y[10]=f,y[14]=d,y[3]=p,y[7]=x,y[11]=g,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/Mr.setFromMatrixColumn(t,0).length(),s=1/Mr.setFromMatrixColumn(t,1).length(),o=1/Mr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let d=o*u,p=o*f,x=a*u,g=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=p+x*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=x+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,p=l*f,x=c*u,g=c*f;e[0]=d+g*a,e[4]=x*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=p*a-x,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,p=l*f,x=c*u,g=c*f;e[0]=d-g*a,e[4]=-o*f,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*u,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,p=o*f,x=a*u,g=a*f;e[0]=l*u,e[4]=x*c-p,e[8]=d*c+g,e[1]=l*f,e[5]=g*c+d,e[9]=p*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,x=a*l,g=a*c;e[0]=l*u,e[4]=g-d*f,e[8]=x*f+p,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*f+x,e[10]=d-g*f}else if(t.order==="XZY"){let d=o*l,p=o*c,x=a*l,g=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+g,e[5]=o*u,e[9]=p*f-x,e[2]=x*f-p,e[6]=a*u,e[10]=g*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(m0,t,y0)}lookAt(t,e,i){let r=this.elements;return si.subVectors(t,e),si.lengthSq()===0&&(si.z=1),si.normalize(),bs.crossVectors(i,si),bs.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),bs.crossVectors(i,si)),bs.normalize(),Sa.crossVectors(si,bs),r[0]=bs.x,r[4]=Sa.x,r[8]=si.x,r[1]=bs.y,r[5]=Sa.y,r[9]=si.y,r[2]=bs.z,r[6]=Sa.z,r[10]=si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],p=i[13],x=i[2],g=i[6],m=i[10],y=i[14],S=i[3],v=i[7],C=i[11],P=i[15],T=r[0],U=r[4],j=r[8],Q=r[12],M=r[1],I=r[5],dt=r[9],Tt=r[13],K=r[2],xt=r[6],ut=r[10],Et=r[14],Ct=r[3],bt=r[7],Ut=r[11],Dt=r[15];return s[0]=o*T+a*M+l*K+c*Ct,s[4]=o*U+a*I+l*xt+c*bt,s[8]=o*j+a*dt+l*ut+c*Ut,s[12]=o*Q+a*Tt+l*Et+c*Dt,s[1]=u*T+f*M+d*K+p*Ct,s[5]=u*U+f*I+d*xt+p*bt,s[9]=u*j+f*dt+d*ut+p*Ut,s[13]=u*Q+f*Tt+d*Et+p*Dt,s[2]=x*T+g*M+m*K+y*Ct,s[6]=x*U+g*I+m*xt+y*bt,s[10]=x*j+g*dt+m*ut+y*Ut,s[14]=x*Q+g*Tt+m*Et+y*Dt,s[3]=S*T+v*M+C*K+P*Ct,s[7]=S*U+v*I+C*xt+P*bt,s[11]=S*j+v*dt+C*ut+P*Ut,s[15]=S*Q+v*Tt+C*Et+P*Dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],p=t[14],x=t[3],g=t[7],m=t[11],y=t[15];return x*(+s*l*f-r*c*f-s*a*d+i*c*d+r*a*p-i*l*p)+g*(+e*l*p-e*c*d+s*o*d-r*o*p+r*c*u-s*l*u)+m*(+e*c*f-e*a*p-s*o*f+i*o*p+s*a*u-i*c*u)+y*(-r*a*u-e*l*f+e*a*d+r*o*f-i*o*d+i*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],p=t[11],x=t[12],g=t[13],m=t[14],y=t[15],S=f*m*c-g*d*c+g*l*p-a*m*p-f*l*y+a*d*y,v=x*d*c-u*m*c-x*l*p+o*m*p+u*l*y-o*d*y,C=u*g*c-x*f*c+x*a*p-o*g*p-u*a*y+o*f*y,P=x*f*l-u*g*l-x*a*d+o*g*d+u*a*m-o*f*m,T=e*S+i*v+r*C+s*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/T;return t[0]=S*U,t[1]=(g*d*s-f*m*s-g*r*p+i*m*p+f*r*y-i*d*y)*U,t[2]=(a*m*s-g*l*s+g*r*c-i*m*c-a*r*y+i*l*y)*U,t[3]=(f*l*s-a*d*s-f*r*c+i*d*c+a*r*p-i*l*p)*U,t[4]=v*U,t[5]=(u*m*s-x*d*s+x*r*p-e*m*p-u*r*y+e*d*y)*U,t[6]=(x*l*s-o*m*s-x*r*c+e*m*c+o*r*y-e*l*y)*U,t[7]=(o*d*s-u*l*s+u*r*c-e*d*c-o*r*p+e*l*p)*U,t[8]=C*U,t[9]=(x*f*s-u*g*s-x*i*p+e*g*p+u*i*y-e*f*y)*U,t[10]=(o*g*s-x*a*s+x*i*c-e*g*c-o*i*y+e*a*y)*U,t[11]=(u*a*s-o*f*s-u*i*c+e*f*c+o*i*p-e*a*p)*U,t[12]=P*U,t[13]=(u*g*r-x*f*r+x*i*d-e*g*d-u*i*m+e*f*m)*U,t[14]=(x*a*r-o*g*r-x*i*l+e*g*l+o*i*m-e*a*m)*U,t[15]=(o*f*r-u*a*r+u*i*l-e*f*l-o*i*d+e*a*d)*U,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,f=a+a,d=s*c,p=s*u,x=s*f,g=o*u,m=o*f,y=a*f,S=l*c,v=l*u,C=l*f,P=i.x,T=i.y,U=i.z;return r[0]=(1-(g+y))*P,r[1]=(p+C)*P,r[2]=(x-v)*P,r[3]=0,r[4]=(p-C)*T,r[5]=(1-(d+y))*T,r[6]=(m+S)*T,r[7]=0,r[8]=(x+v)*U,r[9]=(m-S)*U,r[10]=(1-(d+g))*U,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=Mr.set(r[0],r[1],r[2]).length(),o=Mr.set(r[4],r[5],r[6]).length(),a=Mr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Ri.copy(this);let c=1/s,u=1/o,f=1/a;return Ri.elements[0]*=c,Ri.elements[1]*=c,Ri.elements[2]*=c,Ri.elements[4]*=u,Ri.elements[5]*=u,Ri.elements[6]*=u,Ri.elements[8]*=f,Ri.elements[9]*=f,Ri.elements[10]*=f,e.setFromRotationMatrix(Ri),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=es){let l=this.elements,c=2*s/(e-t),u=2*s/(i-r),f=(e+t)/(e-t),d=(i+r)/(i-r),p,x;if(a===es)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Qa)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=es){let l=this.elements,c=1/(e-t),u=1/(i-r),f=1/(o-s),d=(e+t)*c,p=(i+r)*u,x,g;if(a===es)x=(o+s)*f,g=-2*f;else if(a===Qa)x=s*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Mr=new W,Ri=new De,m0=new W(0,0,0),y0=new W(1,1,1),bs=new W,Sa=new W,si=new W,Df=new De,Bf=new yi,$n=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(Ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ln(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ln(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ln(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ln(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Df.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Df,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bf.setFromEuler(this),this.setFromQuaternion(Bf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var Do=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},x0=0,Uf=new W,Tr=new yi,Ki=new De,Ma=new W,_o=new W,w0=new W,g0=new yi,Nf=new W(1,0,0),Of=new W(0,1,0),Ff=new W(0,0,1),v0={type:"added"},_0={type:"removed"},Cc={type:"childadded",child:null},Rc={type:"childremoved",child:null},Gn=class n extends Ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new W,e=new $n,i=new yi,r=new W(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new De},normalMatrix:{value:new Se}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Do,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.premultiply(Tr),this}rotateX(t){return this.rotateOnAxis(Nf,t)}rotateY(t){return this.rotateOnAxis(Of,t)}rotateZ(t){return this.rotateOnAxis(Ff,t)}translateOnAxis(t,e){return Uf.copy(t).applyQuaternion(this.quaternion),this.position.add(Uf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nf,t)}translateY(t){return this.translateOnAxis(Of,t)}translateZ(t){return this.translateOnAxis(Ff,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ma.copy(t):Ma.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),_o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(_o,Ma,this.up):Ki.lookAt(Ma,_o,this.up),this.quaternion.setFromRotationMatrix(Ki),r&&(Ki.extractRotation(r.matrixWorld),Tr.setFromRotationMatrix(Ki),this.quaternion.premultiply(Tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(v0),Cc.child=t,this.dispatchEvent(Cc),Cc.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_0),Rc.child=t,this.dispatchEvent(Rc),Rc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ki),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,t,w0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,g0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++){let s=e[i];(s.matrixWorldAutoUpdate===!0||t===!0)&&s.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++){let a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};Gn.DEFAULT_UP=new W(0,1,0);Gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zi=new W,$i=new W,zc=new W,ji=new W,Er=new W,Cr=new W,kf=new W,Pc=new W,Ic=new W,Lc=new W,Qs=class n{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),zi.subVectors(t,e),r.cross(zi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){zi.subVectors(r,e),$i.subVectors(i,e),zc.subVectors(t,e);let o=zi.dot(zi),a=zi.dot($i),l=zi.dot(zc),c=$i.dot($i),u=$i.dot(zc),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,p=(c*l-a*u)*d,x=(o*u-a*l)*d;return s.set(1-p-x,x,p)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(t,e,i,r,s,o,a,l){return this.getBarycoord(t,e,i,r,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ji.x),l.addScaledVector(o,ji.y),l.addScaledVector(a,ji.z),l)}static isFrontFacing(t,e,i,r){return zi.subVectors(i,e),$i.subVectors(t,e),zi.cross($i).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),zi.cross($i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;Er.subVectors(r,i),Cr.subVectors(s,i),Pc.subVectors(t,i);let l=Er.dot(Pc),c=Cr.dot(Pc);if(l<=0&&c<=0)return e.copy(i);Ic.subVectors(t,r);let u=Er.dot(Ic),f=Cr.dot(Ic);if(u>=0&&f<=u)return e.copy(r);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(Er,o);Lc.subVectors(t,s);let p=Er.dot(Lc),x=Cr.dot(Lc);if(x>=0&&p<=x)return e.copy(s);let g=p*c-l*x;if(g<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(i).addScaledVector(Cr,a);let m=u*x-p*f;if(m<=0&&f-u>=0&&p-x>=0)return kf.subVectors(s,r),a=(f-u)/(f-u+(p-x)),e.copy(r).addScaledVector(kf,a);let y=1/(m+g+d);return o=g*y,a=d*y,e.copy(i).addScaledVector(Er,o).addScaledVector(Cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function Dc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Te=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ve.toWorkingColorSpace(this,e),this}setRGB(t,e,i,r=Ve.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ve.toWorkingColorSpace(this,r),this}setHSL(t,e,i,r=Ve.workingColorSpace){if(t=c0(t,1),e=Ln(e,0,1),i=Ln(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Dc(o,s,t+1/3),this.g=Dc(o,s,t),this.b=Dc(o,s,t-1/3)}return Ve.toWorkingColorSpace(this,r),this}setStyle(t,e=rn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let i=kd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qr(t.r),this.g=qr(t.g),this.b=qr(t.b),this}copyLinearToSRGB(t){return this.r=vc(t.r),this.g=vc(t.g),this.b=vc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return Ve.fromWorkingColorSpace(Nn.copy(this),t),Math.round(Ln(Nn.r*255,0,255))*65536+Math.round(Ln(Nn.g*255,0,255))*256+Math.round(Ln(Nn.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ve.workingColorSpace){Ve.fromWorkingColorSpace(Nn.copy(this),e);let i=Nn.r,r=Nn.g,s=Nn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ve.workingColorSpace){return Ve.fromWorkingColorSpace(Nn.copy(this),e),t.r=Nn.r,t.g=Nn.g,t.b=Nn.b,t}getStyle(t=rn){Ve.fromWorkingColorSpace(Nn.copy(this),t);let e=Nn.r,i=Nn.g,r=Nn.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(As),this.setHSL(As.h+t,As.s+e,As.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(As),t.getHSL(Ta);let i=wc(As.h,Ta.h,e),r=wc(As.s,Ta.s,e),s=wc(As.l,Ta.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new Te;Te.NAMES=kd;var b0=0,rs=class extends Ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=Wr,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jc,this.blendDst=Kc,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=Ya,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vr,this.stencilZFail=vr,this.stencilZPass=vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Wr&&(i.blending=this.blending),this.side!==zs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Jc&&(i.blendSrc=this.blendSrc),this.blendDst!==Kc&&(i.blendDst=this.blendDst),this.blendEquation!==Ks&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ya&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ef&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==vr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==vr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},an=class extends rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var pn=new W,Ea=new Lt,kn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=tu,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Gi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Fd("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ea.fromBufferAttribute(this,e),Ea.applyMatrix3(t),this.setXY(e,Ea.x,Ea.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Hi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=He(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hi(e,this.array)),e}setX(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hi(e,this.array)),e}setY(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hi(e,this.array)),e}setW(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),i=He(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),i=He(i,this.array),r=He(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),i=He(i,this.array),r=He(r,this.array),s=He(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==tu&&(t.usage=this.usage),t}};var rl=class extends kn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ol=class extends kn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var be=class extends kn{constructor(t,e,i){super(new Float32Array(t),e,i)}},A0=0,mi=new De,Bc=new Gn,Rr=new W,ri=new ss,bo=new ss,En=new W,je=class n extends Ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Od(t)?ol:rl)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Se().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,i){return mi.makeTranslation(t,e,i),this.applyMatrix4(mi),this}scale(t,e,i){return mi.makeScale(t,e,i),this.applyMatrix4(mi),this}lookAt(t){return Bc.lookAt(t),Bc.updateMatrix(),this.applyMatrix4(Bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(t){let e=[];for(let i=0,r=t.length;i<r;i++){let s=t[i];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new be(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];ri.setFromBufferAttribute(s),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(ri.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];bo.setFromBufferAttribute(a),this.morphTargetsRelative?(En.addVectors(ri.min,bo.min),ri.expandByPoint(En),En.addVectors(ri.max,bo.max),ri.expandByPoint(En)):(ri.expandByPoint(bo.min),ri.expandByPoint(bo.max))}ri.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)En.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(En));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)En.fromBufferAttribute(a,c),l&&(Rr.fromBufferAttribute(t,c),En.add(Rr)),r=Math.max(r,i.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let j=0;j<i.count;j++)a[j]=new W,l[j]=new W;let c=new W,u=new W,f=new W,d=new Lt,p=new Lt,x=new Lt,g=new W,m=new W;function y(j,Q,M){c.fromBufferAttribute(i,j),u.fromBufferAttribute(i,Q),f.fromBufferAttribute(i,M),d.fromBufferAttribute(s,j),p.fromBufferAttribute(s,Q),x.fromBufferAttribute(s,M),u.sub(c),f.sub(c),p.sub(d),x.sub(d);let I=1/(p.x*x.y-x.x*p.y);isFinite(I)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(I),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(I),a[j].add(g),a[Q].add(g),a[M].add(g),l[j].add(m),l[Q].add(m),l[M].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let j=0,Q=S.length;j<Q;++j){let M=S[j],I=M.start,dt=M.count;for(let Tt=I,K=I+dt;Tt<K;Tt+=3)y(t.getX(Tt+0),t.getX(Tt+1),t.getX(Tt+2))}let v=new W,C=new W,P=new W,T=new W;function U(j){P.fromBufferAttribute(r,j),T.copy(P);let Q=a[j];v.copy(Q),v.sub(P.multiplyScalar(P.dot(Q))).normalize(),C.crossVectors(T,Q);let I=C.dot(l[j])<0?-1:1;o.setXYZW(j,v.x,v.y,v.z,I)}for(let j=0,Q=S.length;j<Q;++j){let M=S[j],I=M.start,dt=M.count;for(let Tt=I,K=I+dt;Tt<K;Tt+=3)U(t.getX(Tt+0)),U(t.getX(Tt+1)),U(t.getX(Tt+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new kn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new W,s=new W,o=new W,a=new W,l=new W,c=new W,u=new W,f=new W;if(t)for(let d=0,p=t.count;d<p;d+=3){let x=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(e,x),s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)En.fromBufferAttribute(t,e),En.normalize(),t.setXYZ(e,En.x,En.y,En.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u),p=0,x=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?p=l[g]*a.data.stride+a.offset:p=l[g]*u;for(let y=0;y<u;y++)d[x++]=c[p++]}return new kn(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let d=c[u],p=t(d,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];u.push(p.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let r=t.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],f=s[c];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gf=new De,qs=new sl,Ca=new nr,Hf=new W,zr=new W,Pr=new W,Ir=new W,Uc=new W,Ra=new W,za=new Lt,Pa=new Lt,Ia=new Lt,Vf=new W,Wf=new W,qf=new W,La=new W,Da=new W,Le=class extends Gn{constructor(t=new je,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){Ra.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],f=s[l];u!==0&&(Uc.fromBufferAttribute(f,t),o?Ra.addScaledVector(Uc,u):Ra.addScaledVector(Uc.sub(e),u))}e.add(Ra)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ca.copy(i.boundingSphere),Ca.applyMatrix4(s),qs.copy(t.ray).recast(t.near),!(Ca.containsPoint(qs.origin)===!1&&(qs.intersectSphere(Ca,Hf)===null||qs.origin.distanceToSquared(Hf)>(t.far-t.near)**2))&&(Gf.copy(s).invert(),qs.copy(t.ray).applyMatrix4(Gf),!(i.boundingBox!==null&&qs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,qs)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let m=d[x],y=o[m.materialIndex],S=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let C=S,P=v;C<P;C+=3){let T=a.getX(C),U=a.getX(C+1),j=a.getX(C+2);r=Ba(this,y,t,i,c,u,f,T,U,j),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let x=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let m=x,y=g;m<y;m+=3){let S=a.getX(m),v=a.getX(m+1),C=a.getX(m+2);r=Ba(this,o,t,i,c,u,f,S,v,C),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let m=d[x],y=o[m.materialIndex],S=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let C=S,P=v;C<P;C+=3){let T=C,U=C+1,j=C+2;r=Ba(this,y,t,i,c,u,f,T,U,j),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let x=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=x,y=g;m<y;m+=3){let S=m,v=m+1,C=m+2;r=Ba(this,o,t,i,c,u,f,S,v,C),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function S0(n,t,e,i,r,s,o,a){let l;if(t.side===Fn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===zs,a),l===null)return null;Da.copy(a),Da.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Da);return c<e.near||c>e.far?null:{distance:c,point:Da.clone(),object:n}}function Ba(n,t,e,i,r,s,o,a,l,c){n.getVertexPosition(a,zr),n.getVertexPosition(l,Pr),n.getVertexPosition(c,Ir);let u=S0(n,t,e,i,zr,Pr,Ir,La);if(u){r&&(za.fromBufferAttribute(r,a),Pa.fromBufferAttribute(r,l),Ia.fromBufferAttribute(r,c),u.uv=Qs.getInterpolation(La,zr,Pr,Ir,za,Pa,Ia,new Lt)),s&&(za.fromBufferAttribute(s,a),Pa.fromBufferAttribute(s,l),Ia.fromBufferAttribute(s,c),u.uv1=Qs.getInterpolation(La,zr,Pr,Ir,za,Pa,Ia,new Lt)),o&&(Vf.fromBufferAttribute(o,a),Wf.fromBufferAttribute(o,l),qf.fromBufferAttribute(o,c),u.normal=Qs.getInterpolation(La,zr,Pr,Ir,Vf,Wf,qf,new W),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new W,materialIndex:0};Qs.getNormal(zr,Pr,Ir,f.normal),u.face=f}return u}var Ne=class n extends je{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],d=0,p=0;x("z","y","x",-1,-1,i,e,t,o,s,0),x("z","y","x",1,-1,i,e,-t,o,s,1),x("x","z","y",1,1,t,i,e,r,o,2),x("x","z","y",1,-1,t,i,-e,r,o,3),x("x","y","z",1,-1,t,e,i,r,s,4),x("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(f,2));function x(g,m,y,S,v,C,P,T,U,j,Q){let M=C/U,I=P/j,dt=C/2,Tt=P/2,K=T/2,xt=U+1,ut=j+1,Et=0,Ct=0,bt=new W;for(let Ut=0;Ut<ut;Ut++){let Dt=Ut*I-Tt;for(let Z=0;Z<xt;Z++){let lt=Z*M-dt;bt[g]=lt*S,bt[m]=Dt*v,bt[y]=K,c.push(bt.x,bt.y,bt.z),bt[g]=0,bt[m]=0,bt[y]=T>0?1:-1,u.push(bt.x,bt.y,bt.z),f.push(Z/U),f.push(1-Ut/j),Et+=1}}for(let Ut=0;Ut<j;Ut++)for(let Dt=0;Dt<U;Dt++){let Z=d+Dt+xt*Ut,lt=d+Dt+xt*(Ut+1),z=d+(Dt+1)+xt*(Ut+1),N=d+(Dt+1)+xt*Ut;l.push(Z,lt,N),l.push(lt,z,N),Ct+=6}a.addGroup(p,Ct,Q),p+=Ct,d+=Et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Kr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function qn(n){let t={};for(let e=0;e<n.length;e++){let i=Kr(n[e]);for(let r in i)t[r]=i[r]}return t}function M0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Gd(n){return n.getRenderTarget()===null?n.outputColorSpace:Ve.workingColorSpace}var T0={clone:Kr,merge:qn},E0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wi=class extends rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E0,this.fragmentShader=C0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Kr(t.uniforms),this.uniformsGroups=M0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},al=class extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=es}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ss=new W,Xf=new Lt,Yf=new Lt,On=class extends al{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nu*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nu*2*Math.atan(Math.tan(xc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z)}getViewSize(t,e){return this.getViewBounds(t,Xf,Yf),e.subVectors(Yf,Xf)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xc*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Lr=-90,Dr=1,ou=class extends Gn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new On(Lr,Dr,t,e);r.layers=this.layers,this.add(r);let s=new On(Lr,Dr,t,e);s.layers=this.layers,this.add(s);let o=new On(Lr,Dr,t,e);o.layers=this.layers,this.add(o);let a=new On(Lr,Dr,t,e);a.layers=this.layers,this.add(a);let l=new On(Lr,Dr,t,e);l.layers=this.layers,this.add(l);let c=new On(Lr,Dr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===es)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,l),t.setRenderTarget(i,4,r),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,r),t.render(e,u),t.setRenderTarget(f,d,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},ll=class extends Kn{constructor(t,e,i,r,s,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Yr,super(t,e,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},au=class extends is{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new ll(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ne(5,5,5),s=new Wi({name:"CubemapFromEquirect",uniforms:Kr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fn,blending:Es});s.uniforms.tEquirect.value=e;let o=new Le(r,s),a=e.minFilter;return e.minFilter===js&&(e.minFilter=Cn),new ou(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,r){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},Nc=new W,R0=new W,z0=new Se,ts=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=Nc.subVectors(i,e).cross(R0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Nc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||z0.getNormalMatrix(t),r=this.coplanarPoint(Nc).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xs=new nr,Ua=new W,Bo=class{constructor(t=new ts,e=new ts,i=new ts,r=new ts,s=new ts,o=new ts){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=es){let i=this.planes,r=t.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],y=r[12],S=r[13],v=r[14],C=r[15];if(i[0].setComponents(l-s,d-c,m-p,C-y).normalize(),i[1].setComponents(l+s,d+c,m+p,C+y).normalize(),i[2].setComponents(l+o,d+u,m+x,C+S).normalize(),i[3].setComponents(l-o,d-u,m-x,C-S).normalize(),i[4].setComponents(l-a,d-f,m-g,C-v).normalize(),e===es)i[5].setComponents(l+a,d+f,m+g,C+v).normalize();else if(e===Qa)i[5].setComponents(a,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){return Xs.center.set(0,0,0),Xs.radius=.7071067811865476,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(Ua.x=r.normal.x>0?t.max.x:t.min.x,Ua.y=r.normal.y>0?t.max.y:t.min.y,Ua.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Hd(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function P0(n,t){let e=t.isWebGL2,i=new WeakMap;function r(c,u){let f=c.array,d=c.usage,p=f.byteLength,x=n.createBuffer();n.bindBuffer(u,x),n.bufferData(u,f,d),c.onUploadCallback();let g;if(f instanceof Float32Array)g=n.FLOAT;else if(f instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)g=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=n.SHORT;else if(f instanceof Uint32Array)g=n.UNSIGNED_INT;else if(f instanceof Int32Array)g=n.INT;else if(f instanceof Int8Array)g=n.BYTE;else if(f instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:p}}function s(c,u,f){let d=u.array,p=u._updateRange,x=u.updateRanges;if(n.bindBuffer(f,c),p.count===-1&&x.length===0&&n.bufferSubData(f,0,d),x.length!==0){for(let g=0,m=x.length;g<m;g++){let y=x[g];e?n.bufferSubData(f,y.start*d.BYTES_PER_ELEMENT,d,y.start,y.count):n.bufferSubData(f,y.start*d.BYTES_PER_ELEMENT,d.subarray(y.start,y.start+y.count))}u.clearUpdateRanges()}p.count!==-1&&(e?n.bufferSubData(f,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):n.bufferSubData(f,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);u&&(n.deleteBuffer(u.buffer),i.delete(c))}function l(c,u){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let f=i.get(c);if(f===void 0)i.set(c,r(c,u));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(f.buffer,c,u),f.version=c.version}}return{get:o,remove:a,update:l}}var ln=class n extends je{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=t/a,d=e/l,p=[],x=[],g=[],m=[];for(let y=0;y<u;y++){let S=y*d-o;for(let v=0;v<c;v++){let C=v*f-s;x.push(C,-S,0),g.push(0,0,1),m.push(v/a),m.push(1-y/l)}}for(let y=0;y<l;y++)for(let S=0;S<a;S++){let v=S+c*y,C=S+c*(y+1),P=S+1+c*(y+1),T=S+1+c*y;p.push(v,C,T),p.push(C,P,T)}this.setIndex(p),this.setAttribute("position",new be(x,3)),this.setAttribute("normal",new be(g,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},I0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L0=`#ifdef USE_ALPHAHASH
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
#endif`,D0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,B0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O0=`#ifdef USE_AOMAP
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
#endif`,F0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k0=`#ifdef USE_BATCHING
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
#endif`,G0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,H0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q0=`#ifdef USE_IRIDESCENCE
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
#endif`,X0=`#ifdef USE_BUMPMAP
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,ty=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,ey=`#define PI 3.141592653589793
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
} // validated`,ny=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,iy=`vec3 transformedNormal = objectNormal;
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
#endif`,sy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ry=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,oy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ay=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ly="gl_FragColor = linearToOutputTexel( gl_FragColor );",cy=`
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
}`,uy=`#ifdef USE_ENVMAP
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
#endif`,hy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fy=`#ifdef USE_ENVMAP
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
#endif`,dy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,py=`#ifdef USE_ENVMAP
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
#endif`,my=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gy=`#ifdef USE_GRADIENTMAP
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
}`,vy=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,_y=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,by=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sy=`uniform bool receiveShadow;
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
#endif`,My=`#ifdef USE_ENVMAP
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
#endif`,Ty=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zy=`PhysicalMaterial material;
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
#endif`,Py=`struct PhysicalMaterial {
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
}`,Iy=`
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
#endif`,Ly=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,By=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uy=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ny=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Oy=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Fy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ky=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hy=`#if defined( USE_POINTS_UV )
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
#endif`,Vy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xy=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yy=`#ifdef USE_MORPHNORMALS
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
#endif`,Zy=`#ifdef USE_MORPHTARGETS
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
#endif`,Jy=`#ifdef USE_MORPHTARGETS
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
#endif`,Ky=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$y=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,e1=`#ifdef USE_NORMALMAP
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
#endif`,n1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x1=`float getShadowMask() {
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
}`,w1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g1=`#ifdef USE_SKINNING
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
#endif`,v1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_1=`#ifdef USE_SKINNING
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
#endif`,b1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T1=`#ifdef USE_TRANSMISSION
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
#endif`,E1=`#ifdef USE_TRANSMISSION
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L1=`uniform sampler2D t2D;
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
}`,D1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,U1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O1=`#include <common>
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
}`,F1=`#if DEPTH_PACKING == 3200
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
}`,k1=`#define DISTANCE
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
}`,G1=`#define DISTANCE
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
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W1=`uniform float scale;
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
}`,q1=`uniform vec3 diffuse;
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
}`,X1=`#include <common>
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
}`,Y1=`uniform vec3 diffuse;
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
}`,Z1=`#define LAMBERT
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
}`,J1=`#define LAMBERT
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
}`,K1=`#define MATCAP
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
}`,$1=`#define MATCAP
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
}`,j1=`#define NORMAL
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
}`,Q1=`#define NORMAL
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
}`,tx=`#define PHONG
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
}`,ex=`#define PHONG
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
}`,nx=`#define STANDARD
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
}`,ix=`#define STANDARD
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
}`,sx=`#define TOON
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
}`,rx=`#define TOON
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
}`,ox=`uniform float size;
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
}`,ax=`uniform vec3 diffuse;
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
}`,lx=`#include <common>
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
}`,cx=`uniform vec3 color;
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
}`,ux=`uniform float rotation;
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
}`,hx=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:I0,alphahash_pars_fragment:L0,alphamap_fragment:D0,alphamap_pars_fragment:B0,alphatest_fragment:U0,alphatest_pars_fragment:N0,aomap_fragment:O0,aomap_pars_fragment:F0,batching_pars_vertex:k0,batching_vertex:G0,begin_vertex:H0,beginnormal_vertex:V0,bsdfs:W0,iridescence_fragment:q0,bumpmap_pars_fragment:X0,clipping_planes_fragment:Y0,clipping_planes_pars_fragment:Z0,clipping_planes_pars_vertex:J0,clipping_planes_vertex:K0,color_fragment:$0,color_pars_fragment:j0,color_pars_vertex:Q0,color_vertex:ty,common:ey,cube_uv_reflection_fragment:ny,defaultnormal_vertex:iy,displacementmap_pars_vertex:sy,displacementmap_vertex:ry,emissivemap_fragment:oy,emissivemap_pars_fragment:ay,colorspace_fragment:ly,colorspace_pars_fragment:cy,envmap_fragment:uy,envmap_common_pars_fragment:hy,envmap_pars_fragment:fy,envmap_pars_vertex:dy,envmap_physical_pars_fragment:My,envmap_vertex:py,fog_vertex:my,fog_pars_vertex:yy,fog_fragment:xy,fog_pars_fragment:wy,gradientmap_pars_fragment:gy,lightmap_fragment:vy,lightmap_pars_fragment:_y,lights_lambert_fragment:by,lights_lambert_pars_fragment:Ay,lights_pars_begin:Sy,lights_toon_fragment:Ty,lights_toon_pars_fragment:Ey,lights_phong_fragment:Cy,lights_phong_pars_fragment:Ry,lights_physical_fragment:zy,lights_physical_pars_fragment:Py,lights_fragment_begin:Iy,lights_fragment_maps:Ly,lights_fragment_end:Dy,logdepthbuf_fragment:By,logdepthbuf_pars_fragment:Uy,logdepthbuf_pars_vertex:Ny,logdepthbuf_vertex:Oy,map_fragment:Fy,map_pars_fragment:ky,map_particle_fragment:Gy,map_particle_pars_fragment:Hy,metalnessmap_fragment:Vy,metalnessmap_pars_fragment:Wy,morphinstance_vertex:qy,morphcolor_vertex:Xy,morphnormal_vertex:Yy,morphtarget_pars_vertex:Zy,morphtarget_vertex:Jy,normal_fragment_begin:Ky,normal_fragment_maps:$y,normal_pars_fragment:jy,normal_pars_vertex:Qy,normal_vertex:t1,normalmap_pars_fragment:e1,clearcoat_normal_fragment_begin:n1,clearcoat_normal_fragment_maps:i1,clearcoat_pars_fragment:s1,iridescence_pars_fragment:r1,opaque_fragment:o1,packing:a1,premultiplied_alpha_fragment:l1,project_vertex:c1,dithering_fragment:u1,dithering_pars_fragment:h1,roughnessmap_fragment:f1,roughnessmap_pars_fragment:d1,shadowmap_pars_fragment:p1,shadowmap_pars_vertex:m1,shadowmap_vertex:y1,shadowmask_pars_fragment:x1,skinbase_vertex:w1,skinning_pars_vertex:g1,skinning_vertex:v1,skinnormal_vertex:_1,specularmap_fragment:b1,specularmap_pars_fragment:A1,tonemapping_fragment:S1,tonemapping_pars_fragment:M1,transmission_fragment:T1,transmission_pars_fragment:E1,uv_pars_fragment:C1,uv_pars_vertex:R1,uv_vertex:z1,worldpos_vertex:P1,background_vert:I1,background_frag:L1,backgroundCube_vert:D1,backgroundCube_frag:B1,cube_vert:U1,cube_frag:N1,depth_vert:O1,depth_frag:F1,distanceRGBA_vert:k1,distanceRGBA_frag:G1,equirect_vert:H1,equirect_frag:V1,linedashed_vert:W1,linedashed_frag:q1,meshbasic_vert:X1,meshbasic_frag:Y1,meshlambert_vert:Z1,meshlambert_frag:J1,meshmatcap_vert:K1,meshmatcap_frag:$1,meshnormal_vert:j1,meshnormal_frag:Q1,meshphong_vert:tx,meshphong_frag:ex,meshphysical_vert:nx,meshphysical_frag:ix,meshtoon_vert:sx,meshtoon_frag:rx,points_vert:ox,points_frag:ax,shadow_vert:lx,shadow_frag:cx,sprite_vert:ux,sprite_frag:hx},Wt={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},ki={basic:{uniforms:qn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:qn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Te(0)}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:qn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:qn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:qn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new Te(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:qn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:qn([Wt.points,Wt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:qn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:qn([Wt.common,Wt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:qn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:qn([Wt.sprite,Wt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distanceRGBA:{uniforms:qn([Wt.common,Wt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distanceRGBA_vert,fragmentShader:Ae.distanceRGBA_frag},shadow:{uniforms:qn([Wt.lights,Wt.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};ki.physical={uniforms:qn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var Na={r:0,b:0,g:0},Ys=new $n,fx=new De;function dx(n,t,e,i,r,s,o){let a=new Te(0),l=s===!0?0:1,c,u,f=null,d=0,p=null;function x(m,y){let S=!1,v=y.isScene===!0?y.background:null;v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v===null?g(a,l):v&&v.isColor&&(g(v,1),S=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===El)?(u===void 0&&(u=new Le(new Ne(1,1,1),new Wi({name:"BackgroundCubeMaterial",uniforms:Kr(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,T,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ys.copy(y.backgroundRotation),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(fx.makeRotationFromEuler(Ys)),u.material.toneMapped=Ve.getTransfer(v.colorSpace)!==Je,(f!==v||d!==v.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,f=v,d=v.version,p=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Le(new ln(2,2),new Wi({name:"BackgroundMaterial",uniforms:Kr(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Ve.getTransfer(v.colorSpace)!==Je,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||d!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=v,d=v.version,p=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function g(m,y){m.getRGB(Na,Gd(n)),i.buffers.color.setClear(Na.r,Na.g,Na.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(m,y=1){a.set(m),l=y,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,g(a,l)},render:x}}function px(n,t,e,i){let r=n.getParameter(n.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||s!==null,a={},l=m(null),c=l,u=!1;function f(K,xt,ut,Et,Ct){let bt=!1;if(o){let Ut=g(Et,ut,xt);c!==Ut&&(c=Ut,p(c.object)),bt=y(K,Et,ut,Ct),bt&&S(K,Et,ut,Ct)}else{let Ut=xt.wireframe===!0;(c.geometry!==Et.id||c.program!==ut.id||c.wireframe!==Ut)&&(c.geometry=Et.id,c.program=ut.id,c.wireframe=Ut,bt=!0)}Ct!==null&&e.update(Ct,n.ELEMENT_ARRAY_BUFFER),(bt||u)&&(u=!1,j(K,xt,ut,Et),Ct!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Ct).buffer))}function d(){return i.isWebGL2?n.createVertexArray():s.createVertexArrayOES()}function p(K){return i.isWebGL2?n.bindVertexArray(K):s.bindVertexArrayOES(K)}function x(K){return i.isWebGL2?n.deleteVertexArray(K):s.deleteVertexArrayOES(K)}function g(K,xt,ut){let Et=ut.wireframe===!0,Ct=a[K.id];Ct===void 0&&(Ct={},a[K.id]=Ct);let bt=Ct[xt.id];bt===void 0&&(bt={},Ct[xt.id]=bt);let Ut=bt[Et];return Ut===void 0&&(Ut=m(d()),bt[Et]=Ut),Ut}function m(K){let xt=[],ut=[],Et=[];for(let Ct=0;Ct<r;Ct++)xt[Ct]=0,ut[Ct]=0,Et[Ct]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:xt,enabledAttributes:ut,attributeDivisors:Et,object:K,attributes:{},index:null}}function y(K,xt,ut,Et){let Ct=c.attributes,bt=xt.attributes,Ut=0,Dt=ut.getAttributes();for(let Z in Dt)if(Dt[Z].location>=0){let z=Ct[Z],N=bt[Z];if(N===void 0&&(Z==="instanceMatrix"&&K.instanceMatrix&&(N=K.instanceMatrix),Z==="instanceColor"&&K.instanceColor&&(N=K.instanceColor)),z===void 0||z.attribute!==N||N&&z.data!==N.data)return!0;Ut++}return c.attributesNum!==Ut||c.index!==Et}function S(K,xt,ut,Et){let Ct={},bt=xt.attributes,Ut=0,Dt=ut.getAttributes();for(let Z in Dt)if(Dt[Z].location>=0){let z=bt[Z];z===void 0&&(Z==="instanceMatrix"&&K.instanceMatrix&&(z=K.instanceMatrix),Z==="instanceColor"&&K.instanceColor&&(z=K.instanceColor));let N={};N.attribute=z,z&&z.data&&(N.data=z.data),Ct[Z]=N,Ut++}c.attributes=Ct,c.attributesNum=Ut,c.index=Et}function v(){let K=c.newAttributes;for(let xt=0,ut=K.length;xt<ut;xt++)K[xt]=0}function C(K){P(K,0)}function P(K,xt){let ut=c.newAttributes,Et=c.enabledAttributes,Ct=c.attributeDivisors;ut[K]=1,Et[K]===0&&(n.enableVertexAttribArray(K),Et[K]=1),Ct[K]!==xt&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](K,xt),Ct[K]=xt)}function T(){let K=c.newAttributes,xt=c.enabledAttributes;for(let ut=0,Et=xt.length;ut<Et;ut++)xt[ut]!==K[ut]&&(n.disableVertexAttribArray(ut),xt[ut]=0)}function U(K,xt,ut,Et,Ct,bt,Ut){Ut===!0?n.vertexAttribIPointer(K,xt,ut,Ct,bt):n.vertexAttribPointer(K,xt,ut,Et,Ct,bt)}function j(K,xt,ut,Et){if(i.isWebGL2===!1&&(K.isInstancedMesh||Et.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let Ct=Et.attributes,bt=ut.getAttributes(),Ut=xt.defaultAttributeValues;for(let Dt in bt){let Z=bt[Dt];if(Z.location>=0){let lt=Ct[Dt];if(lt===void 0&&(Dt==="instanceMatrix"&&K.instanceMatrix&&(lt=K.instanceMatrix),Dt==="instanceColor"&&K.instanceColor&&(lt=K.instanceColor)),lt!==void 0){let z=lt.normalized,N=lt.itemSize,et=e.get(lt);if(et===void 0)continue;let X=et.buffer,Y=et.type,nt=et.bytesPerElement,St=i.isWebGL2===!0&&(Y===n.INT||Y===n.UNSIGNED_INT||lt.gpuType===Rd);if(lt.isInterleavedBufferAttribute){let Rt=lt.data,R=Rt.stride,ct=lt.offset;if(Rt.isInstancedInterleavedBuffer){for(let it=0;it<Z.locationSize;it++)P(Z.location+it,Rt.meshPerAttribute);K.isInstancedMesh!==!0&&Et._maxInstanceCount===void 0&&(Et._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let it=0;it<Z.locationSize;it++)C(Z.location+it);n.bindBuffer(n.ARRAY_BUFFER,X);for(let it=0;it<Z.locationSize;it++)U(Z.location+it,N/Z.locationSize,Y,z,R*nt,(ct+N/Z.locationSize*it)*nt,St)}else{if(lt.isInstancedBufferAttribute){for(let Rt=0;Rt<Z.locationSize;Rt++)P(Z.location+Rt,lt.meshPerAttribute);K.isInstancedMesh!==!0&&Et._maxInstanceCount===void 0&&(Et._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Rt=0;Rt<Z.locationSize;Rt++)C(Z.location+Rt);n.bindBuffer(n.ARRAY_BUFFER,X);for(let Rt=0;Rt<Z.locationSize;Rt++)U(Z.location+Rt,N/Z.locationSize,Y,z,N*nt,N/Z.locationSize*Rt*nt,St)}}else if(Ut!==void 0){let z=Ut[Dt];if(z!==void 0)switch(z.length){case 2:n.vertexAttrib2fv(Z.location,z);break;case 3:n.vertexAttrib3fv(Z.location,z);break;case 4:n.vertexAttrib4fv(Z.location,z);break;default:n.vertexAttrib1fv(Z.location,z)}}}}T()}function Q(){dt();for(let K in a){let xt=a[K];for(let ut in xt){let Et=xt[ut];for(let Ct in Et)x(Et[Ct].object),delete Et[Ct];delete xt[ut]}delete a[K]}}function M(K){if(a[K.id]===void 0)return;let xt=a[K.id];for(let ut in xt){let Et=xt[ut];for(let Ct in Et)x(Et[Ct].object),delete Et[Ct];delete xt[ut]}delete a[K.id]}function I(K){for(let xt in a){let ut=a[xt];if(ut[K.id]===void 0)continue;let Et=ut[K.id];for(let Ct in Et)x(Et[Ct].object),delete Et[Ct];delete ut[K.id]}}function dt(){Tt(),u=!0,c!==l&&(c=l,p(c.object))}function Tt(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:dt,resetDefaultState:Tt,dispose:Q,releaseStatesOfGeometry:M,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:C,disableUnusedAttributes:T}}function mx(n,t,e,i){let r=i.isWebGL2,s;function o(u){s=u}function a(u,f){n.drawArrays(s,u,f),e.update(f,s,1)}function l(u,f,d){if(d===0)return;let p,x;if(r)p=n,x="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[x](s,u,f,d),e.update(f,s,d)}function c(u,f,d){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<d;x++)this.render(u[x],f[x]);else{p.multiDrawArraysWEBGL(s,u,0,f,0,d);let x=0;for(let g=0;g<d;g++)x+=f[g];e.update(x,s,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function yx(n,t,e){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let U=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(U){if(U==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,C=o||t.has("OES_texture_float"),P=v&&C,T=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:u,maxTextures:f,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:m,maxVaryings:y,maxFragmentUniforms:S,vertexTextures:v,floatFragmentTextures:C,floatVertexTextures:P,maxSamples:T}}function xx(n){let t=this,e=null,i=0,r=!1,s=!1,o=new ts,a=new Se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,p){let x=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,y=n.get(f);if(!r||x===null||x.length===0||s&&!m)s?u(null):c();else{let S=s?0:i,v=S*4,C=y.clippingState||null;l.value=C,C=u(x,d,v,p);for(let P=0;P!==v;++P)C[P]=e[P];y.clippingState=C,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,d,p,x){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let y=p+g*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<y)&&(m=new Float32Array(y));for(let v=0,C=p;v!==g;++v,C+=4)o.copy(f[v]).applyMatrix4(S,a),o.normal.toArray(m,C),m[C+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function wx(n){let t=new WeakMap;function e(o,a){return a===$c?o.mapping=Yr:a===jc&&(o.mapping=Zr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===$c||a===jc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new au(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var cl=class extends al{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gr=4,Zf=[.125,.215,.35,.446,.526,.582],$s=20,Oc=new cl,Jf=new Te,Fc=null,kc=0,Gc=0,Js=(1+Math.sqrt(5))/2,Br=1/Js,Kf=[new W(1,1,1),new W(-1,1,1),new W(1,1,-1),new W(-1,1,-1),new W(0,Js,Br),new W(0,Js,-Br),new W(Br,0,Js),new W(-Br,0,Js),new W(Js,Br,0),new W(-Js,Br,0)],ul=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100){Fc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),Gc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Fc,kc,Gc),t.scissorTest=!1,Oa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Yr||t.mapping===Zr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),Gc=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Lo,format:Pi,colorSpace:Ds,depthBuffer:!1},r=$f(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$f(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gx(s)),this._blurMaterial=vx(s,t,e)}return r}_compileMaterial(t){let e=new Le(this._lodPlanes[0],t);this._renderer.compile(e,Oc)}_sceneToCubeUV(t,e,i,r){let a=new On(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Jf),u.toneMapping=Vi,u.autoClear=!1;let p=new an({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),x=new Le(new Ne,p),g=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,g=!0):(p.color.copy(Jf),g=!0);for(let y=0;y<6;y++){let S=y%3;S===0?(a.up.set(0,l[y],0),a.lookAt(c[y],0,0)):S===1?(a.up.set(0,0,l[y]),a.lookAt(0,c[y],0)):(a.up.set(0,l[y],0),a.lookAt(0,0,c[y]));let v=this._cubeSize;Oa(r,S*v,y>2?v:0,v,v),u.setRenderTarget(r),g&&u.render(x,a),u.render(t,a)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===Yr||t.mapping===Zr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Le(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;Oa(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Oc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Kf[(r-1)%Kf.length];this._blur(t,r-1,r,s,o)}e.autoClear=i}_blur(t,e,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Le(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*$s-1),g=s/x,m=isFinite(s)?1+Math.floor(u*g):$s;m>$s&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$s}`);let y=[],S=0;for(let U=0;U<$s;++U){let j=U/g,Q=Math.exp(-j*j/2);y.push(Q),U===0?S+=Q:U<m&&(S+=2*Q)}for(let U=0;U<y.length;U++)y[U]=y[U]/S;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=y,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=x,d.mipInt.value=v-i;let C=this._sizeLods[r],P=3*C*(r>v-Gr?r-v+Gr:0),T=4*(this._cubeSize-C);Oa(e,P,T,3*C,2*C),l.setRenderTarget(e),l.render(f,Oc)}};function gx(n){let t=[],e=[],i=[],r=n,s=n-Gr+1+Zf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let l=1/a;o>n-Gr?l=Zf[o-n+Gr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,x=6,g=3,m=2,y=1,S=new Float32Array(g*x*p),v=new Float32Array(m*x*p),C=new Float32Array(y*x*p);for(let T=0;T<p;T++){let U=T%3*2/3-1,j=T>2?0:-1,Q=[U,j,0,U+2/3,j,0,U+2/3,j+1,0,U,j,0,U+2/3,j+1,0,U,j+1,0];S.set(Q,g*x*T),v.set(d,m*x*T);let M=[T,T,T,T,T,T];C.set(M,y*x*T)}let P=new je;P.setAttribute("position",new kn(S,g)),P.setAttribute("uv",new kn(v,m)),P.setAttribute("faceIndex",new kn(C,y)),t.push(P),r>Gr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function $f(n,t,e){let i=new is(n,t,e);return i.texture.mapping=El,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Oa(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function vx(n,t,e){let i=new Float32Array($s),r=new W(0,1,0);return new Wi({name:"SphericalGaussianBlur",defines:{n:$s,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Zu(),fragmentShader:`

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
		`,blending:Es,depthTest:!1,depthWrite:!1})}function jf(){return new Wi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zu(),fragmentShader:`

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
		`,blending:Es,depthTest:!1,depthWrite:!1})}function Qf(){return new Wi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Es,depthTest:!1,depthWrite:!1})}function Zu(){return`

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
	`}function _x(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===$c||l===jc,u=l===Yr||l===Zr;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=t.get(a);return e===null&&(e=new ul(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),t.set(a,f),f.texture}else{if(t.has(a))return t.get(a).texture;{let f=a.image;if(c&&f&&f.height>0||u&&f&&r(f)){e===null&&(e=new ul(n));let d=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",s),d.texture}else return null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function bx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let r=e(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Ax(n,t,e,i){let r={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);for(let x in d.morphAttributes){let g=d.morphAttributes[x];for(let m=0,y=g.length;m<y;m++)t.remove(g[m])}d.removeEventListener("dispose",o),delete r[d.id];let p=s.get(d);p&&(t.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let x in d)t.update(d[x],n.ARRAY_BUFFER);let p=f.morphAttributes;for(let x in p){let g=p[x];for(let m=0,y=g.length;m<y;m++)t.update(g[m],n.ARRAY_BUFFER)}}function c(f){let d=[],p=f.index,x=f.attributes.position,g=0;if(p!==null){let S=p.array;g=p.version;for(let v=0,C=S.length;v<C;v+=3){let P=S[v+0],T=S[v+1],U=S[v+2];d.push(P,T,T,U,U,P)}}else if(x!==void 0){let S=x.array;g=x.version;for(let v=0,C=S.length/3-1;v<C;v+=3){let P=v+0,T=v+1,U=v+2;d.push(P,T,T,U,U,P)}}else return;let m=new(Od(d)?ol:rl)(d,1);m.version=g;let y=s.get(f);y&&t.remove(y),s.set(f,m)}function u(f){let d=s.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function Sx(n,t,e,i){let r=i.isWebGL2,s;function o(p){s=p}let a,l;function c(p){a=p.type,l=p.bytesPerElement}function u(p,x){n.drawElements(s,x,a,p*l),e.update(x,s,1)}function f(p,x,g){if(g===0)return;let m,y;if(r)m=n,y="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),y="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[y](s,x,a,p*l,g),e.update(x,s,g)}function d(p,x,g){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<g;y++)this.render(p[y]/l,x[y]);else{m.multiDrawElementsWEBGL(s,x,0,a,p,0,g);let y=0;for(let S=0;S<g;S++)y+=x[S];e.update(y,s,1)}}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=f,this.renderMultiDraw=d}function Mx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function Tx(n,t){return n[0]-t[0]}function Ex(n,t){return Math.abs(t[1])-Math.abs(n[1])}function Cx(n,t,e){let i={},r=new Float32Array(8),s=new WeakMap,o=new $e,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,f){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,x=p!==void 0?p.length:0,g=s.get(u);if(g===void 0||g.count!==x){let dt=function(){M.dispose(),s.delete(u),u.removeEventListener("dispose",dt)};g!==void 0&&g.texture.dispose();let m=u.morphAttributes.position!==void 0,y=u.morphAttributes.normal!==void 0,S=u.morphAttributes.color!==void 0,v=u.morphAttributes.position||[],C=u.morphAttributes.normal||[],P=u.morphAttributes.color||[],T=0;m===!0&&(T=1),y===!0&&(T=2),S===!0&&(T=3);let U=u.attributes.position.count*T,j=1;U>t.maxTextureSize&&(j=Math.ceil(U/t.maxTextureSize),U=t.maxTextureSize);let Q=new Float32Array(U*j*4*x),M=new il(Q,U,j,x);M.type=Gi,M.needsUpdate=!0;let I=T*4;for(let Tt=0;Tt<x;Tt++){let K=v[Tt],xt=C[Tt],ut=P[Tt],Et=U*j*4*Tt;for(let Ct=0;Ct<K.count;Ct++){let bt=Ct*I;m===!0&&(o.fromBufferAttribute(K,Ct),Q[Et+bt+0]=o.x,Q[Et+bt+1]=o.y,Q[Et+bt+2]=o.z,Q[Et+bt+3]=0),y===!0&&(o.fromBufferAttribute(xt,Ct),Q[Et+bt+4]=o.x,Q[Et+bt+5]=o.y,Q[Et+bt+6]=o.z,Q[Et+bt+7]=0),S===!0&&(o.fromBufferAttribute(ut,Ct),Q[Et+bt+8]=o.x,Q[Et+bt+9]=o.y,Q[Et+bt+10]=o.z,Q[Et+bt+11]=ut.itemSize===4?o.w:1)}}g={count:x,texture:M,size:new Lt(U,j)},s.set(u,g),u.addEventListener("dispose",dt)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)f.getUniforms().setValue(n,"morphTexture",c.morphTexture,e);else{let m=0;for(let S=0;S<d.length;S++)m+=d[S];let y=u.morphTargetsRelative?1:1-m;f.getUniforms().setValue(n,"morphTargetBaseInfluence",y),f.getUniforms().setValue(n,"morphTargetInfluences",d)}f.getUniforms().setValue(n,"morphTargetsTexture",g.texture,e),f.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}else{let p=d===void 0?0:d.length,x=i[u.id];if(x===void 0||x.length!==p){x=[];for(let v=0;v<p;v++)x[v]=[v,0];i[u.id]=x}for(let v=0;v<p;v++){let C=x[v];C[0]=v,C[1]=d[v]}x.sort(Ex);for(let v=0;v<8;v++)v<p&&x[v][1]?(a[v][0]=x[v][0],a[v][1]=x[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(Tx);let g=u.morphAttributes.position,m=u.morphAttributes.normal,y=0;for(let v=0;v<8;v++){let C=a[v],P=C[0],T=C[1];P!==Number.MAX_SAFE_INTEGER&&T?(g&&u.getAttribute("morphTarget"+v)!==g[P]&&u.setAttribute("morphTarget"+v,g[P]),m&&u.getAttribute("morphNormal"+v)!==m[P]&&u.setAttribute("morphNormal"+v,m[P]),r[v]=T,y+=T):(g&&u.hasAttribute("morphTarget"+v)===!0&&u.deleteAttribute("morphTarget"+v),m&&u.hasAttribute("morphNormal"+v)===!0&&u.deleteAttribute("morphNormal"+v),r[v]=0)}let S=u.morphTargetsRelative?1:1-y;f.getUniforms().setValue(n,"morphTargetBaseInfluence",S),f.getUniforms().setValue(n,"morphTargetInfluences",r)}}return{update:l}}function Rx(n,t,e,i){let r=new WeakMap;function s(l){let c=i.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var hl=class extends Kn{constructor(t,e,i,r,s,o,a,l,c,u){if(u=u!==void 0?u:er,u!==er&&u!==Jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===er&&(i=Ts),i===void 0&&u===Jr&&(i=tr),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:In,this.minFilter=l!==void 0?l:In,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Vd=new Kn,Wd=new hl(1,1);Wd.compareFunction=Nd;var qd=new il,Xd=new ru,Yd=new ll,td=[],ed=[],nd=new Float32Array(16),id=new Float32Array(9),sd=new Float32Array(4);function eo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=td[r];if(s===void 0&&(s=new Float32Array(r),td[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function _n(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function bn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Rl(n,t){let e=ed[t];e===void 0&&(e=new Int32Array(t),ed[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function zx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;n.uniform2fv(this.addr,t),bn(e,t)}}function Ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_n(e,t))return;n.uniform3fv(this.addr,t),bn(e,t)}}function Lx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;n.uniform4fv(this.addr,t),bn(e,t)}}function Dx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(_n(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(_n(e,i))return;sd.set(i),n.uniformMatrix2fv(this.addr,!1,sd),bn(e,i)}}function Bx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(_n(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(_n(e,i))return;id.set(i),n.uniformMatrix3fv(this.addr,!1,id),bn(e,i)}}function Ux(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(_n(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(_n(e,i))return;nd.set(i),n.uniformMatrix4fv(this.addr,!1,nd),bn(e,i)}}function Nx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;n.uniform2iv(this.addr,t),bn(e,t)}}function Fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;n.uniform3iv(this.addr,t),bn(e,t)}}function kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;n.uniform4iv(this.addr,t),bn(e,t)}}function Gx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Hx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;n.uniform2uiv(this.addr,t),bn(e,t)}}function Vx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;n.uniform3uiv(this.addr,t),bn(e,t)}}function Wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;n.uniform4uiv(this.addr,t),bn(e,t)}}function qx(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s=this.type===n.SAMPLER_2D_SHADOW?Wd:Vd;e.setTexture2D(t||s,r)}function Xx(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Xd,r)}function Yx(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||Yd,r)}function Zx(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||qd,r)}function Jx(n){switch(n){case 5126:return zx;case 35664:return Px;case 35665:return Ix;case 35666:return Lx;case 35674:return Dx;case 35675:return Bx;case 35676:return Ux;case 5124:case 35670:return Nx;case 35667:case 35671:return Ox;case 35668:case 35672:return Fx;case 35669:case 35673:return kx;case 5125:return Gx;case 36294:return Hx;case 36295:return Vx;case 36296:return Wx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Xx;case 35680:case 36300:case 36308:case 36293:return Yx;case 36289:case 36303:case 36311:case 36292:return Zx}}function Kx(n,t){n.uniform1fv(this.addr,t)}function $x(n,t){let e=eo(t,this.size,2);n.uniform2fv(this.addr,e)}function jx(n,t){let e=eo(t,this.size,3);n.uniform3fv(this.addr,e)}function Qx(n,t){let e=eo(t,this.size,4);n.uniform4fv(this.addr,e)}function tw(n,t){let e=eo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ew(n,t){let e=eo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function nw(n,t){let e=eo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function iw(n,t){n.uniform1iv(this.addr,t)}function sw(n,t){n.uniform2iv(this.addr,t)}function rw(n,t){n.uniform3iv(this.addr,t)}function ow(n,t){n.uniform4iv(this.addr,t)}function aw(n,t){n.uniform1uiv(this.addr,t)}function lw(n,t){n.uniform2uiv(this.addr,t)}function cw(n,t){n.uniform3uiv(this.addr,t)}function uw(n,t){n.uniform4uiv(this.addr,t)}function hw(n,t,e){let i=this.cache,r=t.length,s=Rl(e,r);_n(i,s)||(n.uniform1iv(this.addr,s),bn(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Vd,s[o])}function fw(n,t,e){let i=this.cache,r=t.length,s=Rl(e,r);_n(i,s)||(n.uniform1iv(this.addr,s),bn(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Xd,s[o])}function dw(n,t,e){let i=this.cache,r=t.length,s=Rl(e,r);_n(i,s)||(n.uniform1iv(this.addr,s),bn(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Yd,s[o])}function pw(n,t,e){let i=this.cache,r=t.length,s=Rl(e,r);_n(i,s)||(n.uniform1iv(this.addr,s),bn(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||qd,s[o])}function mw(n){switch(n){case 5126:return Kx;case 35664:return $x;case 35665:return jx;case 35666:return Qx;case 35674:return tw;case 35675:return ew;case 35676:return nw;case 5124:case 35670:return iw;case 35667:case 35671:return sw;case 35668:case 35672:return rw;case 35669:case 35673:return ow;case 5125:return aw;case 36294:return lw;case 36295:return cw;case 36296:return uw;case 35678:case 36198:case 36298:case 36306:case 35682:return hw;case 35679:case 36299:case 36307:return fw;case 35680:case 36300:case 36308:case 36293:return dw;case 36289:case 36303:case 36311:case 36292:return pw}}var lu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Jx(e.type)}},cu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mw(e.type)}},uu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},Hc=/(\w+)(\])?(\[|\.)?/g;function rd(n,t){n.seq.push(t),n.map[t.id]=t}function yw(n,t,e){let i=n.name,r=i.length;for(Hc.lastIndex=0;;){let s=Hc.exec(i),o=Hc.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){rd(e,c===void 0?new lu(a,n,t):new cu(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new uu(a),rd(e,f)),e=f}}}var Xr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);yw(s,o,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function od(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var xw=37297,ww=0;function gw(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function vw(n){let t=Ve.getPrimaries(Ve.workingColorSpace),e=Ve.getPrimaries(n),i;switch(t===e?i="":t===ja&&e===$a?i="LinearDisplayP3ToLinearSRGB":t===$a&&e===ja&&(i="LinearSRGBToLinearDisplayP3"),n){case Ds:case Cl:return[i,"LinearTransferOETF"];case rn:case Yu:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function ad(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=n.getShaderInfoLog(t).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+gw(n.getShaderSource(t),o)}else return r}function _w(n,t){let e=vw(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function bw(n,t){let e;switch(t){case Fm:e="Linear";break;case km:e="Reinhard";break;case Gm:e="OptimizedCineon";break;case Hm:e="ACESFilmic";break;case Wm:e="AgX";break;case qm:e="Neutral";break;case Vm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Aw(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.alphaToCoverage||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Hr).join(`
`)}function Sw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function Mw(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Tw(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Hr(n){return n!==""}function ld(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ew=/^[ \t]*#include +<([\w\d./]+)>/gm;function hu(n){return n.replace(Ew,Rw)}var Cw=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Rw(n,t){let e=Ae[t];if(e===void 0){let i=Cw.get(t);if(i!==void 0)e=Ae[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return hu(e)}var zw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(n){return n.replace(zw,Pw)}function Pw(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function hd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Iw(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Tl?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===dm?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Qi&&(t="SHADOWMAP_TYPE_VSM"),t}function Lw(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Yr:case Zr:t="ENVMAP_TYPE_CUBE";break;case El:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Dw(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Zr&&(t="ENVMAP_MODE_REFRACTION"),t}function Bw(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Wu:t="ENVMAP_BLENDING_MULTIPLY";break;case Nm:t="ENVMAP_BLENDING_MIX";break;case Om:t="ENVMAP_BLENDING_ADD";break}return t}function Uw(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Nw(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Iw(e),c=Lw(e),u=Dw(e),f=Bw(e),d=Uw(e),p=e.isWebGL2?"":Aw(e),x=Sw(e),g=Mw(s),m=r.createProgram(),y,S,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Hr).join(`
`),y.length>0&&(y+=`
`),S=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Hr).join(`
`),S.length>0&&(S+=`
`)):(y=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),S=[p,hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?Ae.tonemapping_pars_fragment:"",e.toneMapping!==Vi?bw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,_w("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hr).join(`
`)),o=hu(o),o=ld(o,e),o=cd(o,e),a=hu(a),a=ld(a,e),a=cd(a,e),o=ud(o),a=ud(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,y=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,S=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);let C=v+y+o,P=v+S+a,T=od(r,r.VERTEX_SHADER,C),U=od(r,r.FRAGMENT_SHADER,P);r.attachShader(m,T),r.attachShader(m,U),e.index0AttributeName!==void 0?r.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function j(dt){if(n.debug.checkShaderErrors){let Tt=r.getProgramInfoLog(m).trim(),K=r.getShaderInfoLog(T).trim(),xt=r.getShaderInfoLog(U).trim(),ut=!0,Et=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(ut=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,T,U);else{let Ct=ad(r,T,"vertex"),bt=ad(r,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+dt.name+`
Material Type: `+dt.type+`

Program Info Log: `+Tt+`
`+Ct+`
`+bt)}else Tt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Tt):(K===""||xt==="")&&(Et=!1);Et&&(dt.diagnostics={runnable:ut,programLog:Tt,vertexShader:{log:K,prefix:y},fragmentShader:{log:xt,prefix:S}})}r.deleteShader(T),r.deleteShader(U),Q=new Xr(r,m),M=Tw(r,m)}let Q;this.getUniforms=function(){return Q===void 0&&j(this),Q};let M;this.getAttributes=function(){return M===void 0&&j(this),M};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(m,xw)),I},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ww++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=U,this}var Ow=0,fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new du(t),e.set(t,i)),i}},du=class{constructor(t){this.id=Ow++,this.code=t,this.usedTimes=0}};function Fw(n,t,e,i,r,s,o){let a=new Do,l=new fu,c=new Set,u=[],f=r.isWebGL2,d=r.logarithmicDepthBuffer,p=r.vertexTextures,x=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return c.add(M),M===0?"uv":`uv${M}`}function y(M,I,dt,Tt,K){let xt=Tt.fog,ut=K.geometry,Et=M.isMeshStandardMaterial?Tt.environment:null,Ct=(M.isMeshStandardMaterial?e:t).get(M.envMap||Et),bt=Ct&&Ct.mapping===El?Ct.image.height:null,Ut=g[M.type];M.precision!==null&&(x=r.getMaxPrecision(M.precision),x!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",x,"instead."));let Dt=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Z=Dt!==void 0?Dt.length:0,lt=0;ut.morphAttributes.position!==void 0&&(lt=1),ut.morphAttributes.normal!==void 0&&(lt=2),ut.morphAttributes.color!==void 0&&(lt=3);let z,N,et,X;if(Ut){let Fe=ki[Ut];z=Fe.vertexShader,N=Fe.fragmentShader}else z=M.vertexShader,N=M.fragmentShader,l.update(M),et=l.getVertexShaderID(M),X=l.getFragmentShaderID(M);let Y=n.getRenderTarget(),nt=K.isInstancedMesh===!0,St=K.isBatchedMesh===!0,Rt=!!M.map,R=!!M.matcap,ct=!!Ct,it=!!M.aoMap,pt=!!M.lightMap,At=!!M.bumpMap,Bt=!!M.normalMap,Mt=!!M.displacementMap,_t=!!M.emissiveMap,Nt=!!M.metalnessMap,L=!!M.roughnessMap,A=M.anisotropy>0,st=M.clearcoat>0,gt=M.iridescence>0,Pt=M.sheen>0,It=M.transmission>0,he=A&&!!M.anisotropyMap,se=st&&!!M.clearcoatMap,Gt=st&&!!M.clearcoatNormalMap,qt=st&&!!M.clearcoatRoughnessMap,fe=gt&&!!M.iridescenceMap,kt=gt&&!!M.iridescenceThicknessMap,nn=Pt&&!!M.sheenColorMap,re=Pt&&!!M.sheenRoughnessMap,oe=!!M.specularMap,Ht=!!M.specularColorMap,Qt=!!M.specularIntensityMap,ee=It&&!!M.transmissionMap,Zt=It&&!!M.thicknessMap,jt=!!M.gradientMap,q=!!M.alphaMap,Ft=M.alphaTest>0,ft=!!M.alphaHash,zt=!!M.extensions,Vt=Vi;M.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Vt=n.toneMapping);let _e={isWebGL2:f,shaderID:Ut,shaderType:M.type,shaderName:M.name,vertexShader:z,fragmentShader:N,defines:M.defines,customVertexShaderID:et,customFragmentShaderID:X,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:x,batching:St,instancing:nt,instancingColor:nt&&K.instanceColor!==null,instancingMorph:nt&&K.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Y===null?n.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Ds,alphaToCoverage:!!M.alphaToCoverage,map:Rt,matcap:R,envMap:ct,envMapMode:ct&&Ct.mapping,envMapCubeUVHeight:bt,aoMap:it,lightMap:pt,bumpMap:At,normalMap:Bt,displacementMap:p&&Mt,emissiveMap:_t,normalMapObjectSpace:Bt&&M.normalMapType===e0,normalMapTangentSpace:Bt&&M.normalMapType===Xu,metalnessMap:Nt,roughnessMap:L,anisotropy:A,anisotropyMap:he,clearcoat:st,clearcoatMap:se,clearcoatNormalMap:Gt,clearcoatRoughnessMap:qt,iridescence:gt,iridescenceMap:fe,iridescenceThicknessMap:kt,sheen:Pt,sheenColorMap:nn,sheenRoughnessMap:re,specularMap:oe,specularColorMap:Ht,specularIntensityMap:Qt,transmission:It,transmissionMap:ee,thicknessMap:Zt,gradientMap:jt,opaque:M.transparent===!1&&M.blending===Wr&&M.alphaToCoverage===!1,alphaMap:q,alphaTest:Ft,alphaHash:ft,combine:M.combine,mapUv:Rt&&m(M.map.channel),aoMapUv:it&&m(M.aoMap.channel),lightMapUv:pt&&m(M.lightMap.channel),bumpMapUv:At&&m(M.bumpMap.channel),normalMapUv:Bt&&m(M.normalMap.channel),displacementMapUv:Mt&&m(M.displacementMap.channel),emissiveMapUv:_t&&m(M.emissiveMap.channel),metalnessMapUv:Nt&&m(M.metalnessMap.channel),roughnessMapUv:L&&m(M.roughnessMap.channel),anisotropyMapUv:he&&m(M.anisotropyMap.channel),clearcoatMapUv:se&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:Gt&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qt&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:nn&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:re&&m(M.sheenRoughnessMap.channel),specularMapUv:oe&&m(M.specularMap.channel),specularColorMapUv:Ht&&m(M.specularColorMap.channel),specularIntensityMapUv:Qt&&m(M.specularIntensityMap.channel),transmissionMapUv:ee&&m(M.transmissionMap.channel),thicknessMapUv:Zt&&m(M.thicknessMap.channel),alphaMapUv:q&&m(M.alphaMap.channel),vertexTangents:!!ut.attributes.tangent&&(Bt||A),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!ut.attributes.uv&&(Rt||q),fog:!!xt,useFog:M.fog===!0,fogExp2:!!xt&&xt.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:K.isSkinnedMesh===!0,morphTargets:ut.morphAttributes.position!==void 0,morphNormals:ut.morphAttributes.normal!==void 0,morphColors:ut.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:lt,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&dt.length>0,shadowMapType:n.shadowMap.type,toneMapping:Vt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Rt&&M.map.isVideoTexture===!0&&Ve.getTransfer(M.map.colorSpace)===Je,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===gn,flipSided:M.side===Fn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:zt&&M.extensions.derivatives===!0,extensionFragDepth:zt&&M.extensions.fragDepth===!0,extensionDrawBuffers:zt&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:zt&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:zt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:zt&&M.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:f||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return _e.vertexUv1s=c.has(1),_e.vertexUv2s=c.has(2),_e.vertexUv3s=c.has(3),c.clear(),_e}function S(M){let I=[];if(M.shaderID?I.push(M.shaderID):(I.push(M.customVertexShaderID),I.push(M.customFragmentShaderID)),M.defines!==void 0)for(let dt in M.defines)I.push(dt),I.push(M.defines[dt]);return M.isRawShaderMaterial===!1&&(v(I,M),C(I,M),I.push(n.outputColorSpace)),I.push(M.customProgramCacheKey),I.join()}function v(M,I){M.push(I.precision),M.push(I.outputColorSpace),M.push(I.envMapMode),M.push(I.envMapCubeUVHeight),M.push(I.mapUv),M.push(I.alphaMapUv),M.push(I.lightMapUv),M.push(I.aoMapUv),M.push(I.bumpMapUv),M.push(I.normalMapUv),M.push(I.displacementMapUv),M.push(I.emissiveMapUv),M.push(I.metalnessMapUv),M.push(I.roughnessMapUv),M.push(I.anisotropyMapUv),M.push(I.clearcoatMapUv),M.push(I.clearcoatNormalMapUv),M.push(I.clearcoatRoughnessMapUv),M.push(I.iridescenceMapUv),M.push(I.iridescenceThicknessMapUv),M.push(I.sheenColorMapUv),M.push(I.sheenRoughnessMapUv),M.push(I.specularMapUv),M.push(I.specularColorMapUv),M.push(I.specularIntensityMapUv),M.push(I.transmissionMapUv),M.push(I.thicknessMapUv),M.push(I.combine),M.push(I.fogExp2),M.push(I.sizeAttenuation),M.push(I.morphTargetsCount),M.push(I.morphAttributeCount),M.push(I.numDirLights),M.push(I.numPointLights),M.push(I.numSpotLights),M.push(I.numSpotLightMaps),M.push(I.numHemiLights),M.push(I.numRectAreaLights),M.push(I.numDirLightShadows),M.push(I.numPointLightShadows),M.push(I.numSpotLightShadows),M.push(I.numSpotLightShadowsWithMaps),M.push(I.numLightProbes),M.push(I.shadowMapType),M.push(I.toneMapping),M.push(I.numClippingPlanes),M.push(I.numClipIntersection),M.push(I.depthPacking)}function C(M,I){a.disableAll(),I.isWebGL2&&a.enable(0),I.supportsVertexTextures&&a.enable(1),I.instancing&&a.enable(2),I.instancingColor&&a.enable(3),I.instancingMorph&&a.enable(4),I.matcap&&a.enable(5),I.envMap&&a.enable(6),I.normalMapObjectSpace&&a.enable(7),I.normalMapTangentSpace&&a.enable(8),I.clearcoat&&a.enable(9),I.iridescence&&a.enable(10),I.alphaTest&&a.enable(11),I.vertexColors&&a.enable(12),I.vertexAlphas&&a.enable(13),I.vertexUv1s&&a.enable(14),I.vertexUv2s&&a.enable(15),I.vertexUv3s&&a.enable(16),I.vertexTangents&&a.enable(17),I.anisotropy&&a.enable(18),I.alphaHash&&a.enable(19),I.batching&&a.enable(20),M.push(a.mask),a.disableAll(),I.fog&&a.enable(0),I.useFog&&a.enable(1),I.flatShading&&a.enable(2),I.logarithmicDepthBuffer&&a.enable(3),I.skinning&&a.enable(4),I.morphTargets&&a.enable(5),I.morphNormals&&a.enable(6),I.morphColors&&a.enable(7),I.premultipliedAlpha&&a.enable(8),I.shadowMapEnabled&&a.enable(9),I.useLegacyLights&&a.enable(10),I.doubleSided&&a.enable(11),I.flipSided&&a.enable(12),I.useDepthPacking&&a.enable(13),I.dithering&&a.enable(14),I.transmission&&a.enable(15),I.sheen&&a.enable(16),I.opaque&&a.enable(17),I.pointsUvs&&a.enable(18),I.decodeVideoTexture&&a.enable(19),I.alphaToCoverage&&a.enable(20),M.push(a.mask)}function P(M){let I=g[M.type],dt;if(I){let Tt=ki[I];dt=T0.clone(Tt.uniforms)}else dt=M.uniforms;return dt}function T(M,I){let dt;for(let Tt=0,K=u.length;Tt<K;Tt++){let xt=u[Tt];if(xt.cacheKey===I){dt=xt,++dt.usedTimes;break}}return dt===void 0&&(dt=new Nw(n,I,M,s),u.push(dt)),dt}function U(M){if(--M.usedTimes===0){let I=u.indexOf(M);u[I]=u[u.length-1],u.pop(),M.destroy()}}function j(M){l.remove(M)}function Q(){l.dispose()}return{getParameters:y,getProgramCacheKey:S,getUniforms:P,acquireProgram:T,releaseProgram:U,releaseShaderCache:j,programs:u,dispose:Q}}function kw(){let n=new WeakMap;function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function e(s){n.delete(s)}function i(s,o,a){n.get(s)[o]=a}function r(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:r}}function Gw(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function fd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function dd(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(f,d,p,x,g,m){let y=n[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},n[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=g,y.group=m),t++,y}function a(f,d,p,x,g,m){let y=o(f,d,p,x,g,m);p.transmission>0?i.push(y):p.transparent===!0?r.push(y):e.push(y)}function l(f,d,p,x,g,m){let y=o(f,d,p,x,g,m);p.transmission>0?i.unshift(y):p.transparent===!0?r.unshift(y):e.unshift(y)}function c(f,d){e.length>1&&e.sort(f||Gw),i.length>1&&i.sort(d||fd),r.length>1&&r.sort(d||fd)}function u(){for(let f=t,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function Hw(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new dd,n.set(i,[o])):r>=s.length?(o=new dd,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Vw(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new Te};break;case"SpotLight":e={position:new W,direction:new W,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":e={color:new Te,position:new W,halfWidth:new W,halfHeight:new W};break}return n[t.id]=e,e}}}function Ww(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var qw=0;function Xw(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Yw(n,t){let e=new Vw,i=Ww(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new W);let s=new W,o=new De,a=new De;function l(u,f){let d=0,p=0,x=0;for(let dt=0;dt<9;dt++)r.probe[dt].set(0,0,0);let g=0,m=0,y=0,S=0,v=0,C=0,P=0,T=0,U=0,j=0,Q=0;u.sort(Xw);let M=f===!0?Math.PI:1;for(let dt=0,Tt=u.length;dt<Tt;dt++){let K=u[dt],xt=K.color,ut=K.intensity,Et=K.distance,Ct=K.shadow&&K.shadow.map?K.shadow.map.texture:null;if(K.isAmbientLight)d+=xt.r*ut*M,p+=xt.g*ut*M,x+=xt.b*ut*M;else if(K.isLightProbe){for(let bt=0;bt<9;bt++)r.probe[bt].addScaledVector(K.sh.coefficients[bt],ut);Q++}else if(K.isDirectionalLight){let bt=e.get(K);if(bt.color.copy(K.color).multiplyScalar(K.intensity*M),K.castShadow){let Ut=K.shadow,Dt=i.get(K);Dt.shadowBias=Ut.bias,Dt.shadowNormalBias=Ut.normalBias,Dt.shadowRadius=Ut.radius,Dt.shadowMapSize=Ut.mapSize,r.directionalShadow[g]=Dt,r.directionalShadowMap[g]=Ct,r.directionalShadowMatrix[g]=K.shadow.matrix,C++}r.directional[g]=bt,g++}else if(K.isSpotLight){let bt=e.get(K);bt.position.setFromMatrixPosition(K.matrixWorld),bt.color.copy(xt).multiplyScalar(ut*M),bt.distance=Et,bt.coneCos=Math.cos(K.angle),bt.penumbraCos=Math.cos(K.angle*(1-K.penumbra)),bt.decay=K.decay,r.spot[y]=bt;let Ut=K.shadow;if(K.map&&(r.spotLightMap[U]=K.map,U++,Ut.updateMatrices(K),K.castShadow&&j++),r.spotLightMatrix[y]=Ut.matrix,K.castShadow){let Dt=i.get(K);Dt.shadowBias=Ut.bias,Dt.shadowNormalBias=Ut.normalBias,Dt.shadowRadius=Ut.radius,Dt.shadowMapSize=Ut.mapSize,r.spotShadow[y]=Dt,r.spotShadowMap[y]=Ct,T++}y++}else if(K.isRectAreaLight){let bt=e.get(K);bt.color.copy(xt).multiplyScalar(ut),bt.halfWidth.set(K.width*.5,0,0),bt.halfHeight.set(0,K.height*.5,0),r.rectArea[S]=bt,S++}else if(K.isPointLight){let bt=e.get(K);if(bt.color.copy(K.color).multiplyScalar(K.intensity*M),bt.distance=K.distance,bt.decay=K.decay,K.castShadow){let Ut=K.shadow,Dt=i.get(K);Dt.shadowBias=Ut.bias,Dt.shadowNormalBias=Ut.normalBias,Dt.shadowRadius=Ut.radius,Dt.shadowMapSize=Ut.mapSize,Dt.shadowCameraNear=Ut.camera.near,Dt.shadowCameraFar=Ut.camera.far,r.pointShadow[m]=Dt,r.pointShadowMap[m]=Ct,r.pointShadowMatrix[m]=K.shadow.matrix,P++}r.point[m]=bt,m++}else if(K.isHemisphereLight){let bt=e.get(K);bt.skyColor.copy(K.color).multiplyScalar(ut*M),bt.groundColor.copy(K.groundColor).multiplyScalar(ut*M),r.hemi[v]=bt,v++}}S>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Wt.LTC_FLOAT_1,r.rectAreaLTC2=Wt.LTC_FLOAT_2):(r.rectAreaLTC1=Wt.LTC_HALF_1,r.rectAreaLTC2=Wt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Wt.LTC_FLOAT_1,r.rectAreaLTC2=Wt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Wt.LTC_HALF_1,r.rectAreaLTC2=Wt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=d,r.ambient[1]=p,r.ambient[2]=x;let I=r.hash;(I.directionalLength!==g||I.pointLength!==m||I.spotLength!==y||I.rectAreaLength!==S||I.hemiLength!==v||I.numDirectionalShadows!==C||I.numPointShadows!==P||I.numSpotShadows!==T||I.numSpotMaps!==U||I.numLightProbes!==Q)&&(r.directional.length=g,r.spot.length=y,r.rectArea.length=S,r.point.length=m,r.hemi.length=v,r.directionalShadow.length=C,r.directionalShadowMap.length=C,r.pointShadow.length=P,r.pointShadowMap.length=P,r.spotShadow.length=T,r.spotShadowMap.length=T,r.directionalShadowMatrix.length=C,r.pointShadowMatrix.length=P,r.spotLightMatrix.length=T+U-j,r.spotLightMap.length=U,r.numSpotLightShadowsWithMaps=j,r.numLightProbes=Q,I.directionalLength=g,I.pointLength=m,I.spotLength=y,I.rectAreaLength=S,I.hemiLength=v,I.numDirectionalShadows=C,I.numPointShadows=P,I.numSpotShadows=T,I.numSpotMaps=U,I.numLightProbes=Q,r.version=qw++)}function c(u,f){let d=0,p=0,x=0,g=0,m=0,y=f.matrixWorldInverse;for(let S=0,v=u.length;S<v;S++){let C=u[S];if(C.isDirectionalLight){let P=r.directional[d];P.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(y),d++}else if(C.isSpotLight){let P=r.spot[x];P.position.setFromMatrixPosition(C.matrixWorld),P.position.applyMatrix4(y),P.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(y),x++}else if(C.isRectAreaLight){let P=r.rectArea[g];P.position.setFromMatrixPosition(C.matrixWorld),P.position.applyMatrix4(y),a.identity(),o.copy(C.matrixWorld),o.premultiply(y),a.extractRotation(o),P.halfWidth.set(C.width*.5,0,0),P.halfHeight.set(0,C.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),g++}else if(C.isPointLight){let P=r.point[p];P.position.setFromMatrixPosition(C.matrixWorld),P.position.applyMatrix4(y),p++}else if(C.isHemisphereLight){let P=r.hemi[m];P.direction.setFromMatrixPosition(C.matrixWorld),P.direction.transformDirection(y),m++}}}return{setup:l,setupView:c,state:r}}function pd(n,t){let e=new Yw(n,t),i=[],r=[];function s(){i.length=0,r.length=0}function o(f){i.push(f)}function a(f){r.push(f)}function l(f){e.setup(i,f)}function c(f){e.setupView(i,f)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Zw(n,t){let e=new WeakMap;function i(s,o=0){let a=e.get(s),l;return a===void 0?(l=new pd(n,t),e.set(s,[l])):o>=a.length?(l=new pd(n,t),a.push(l)):l=a[o],l}function r(){e=new WeakMap}return{get:i,dispose:r}}var pu=class extends rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},mu=class extends rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Jw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kw=`uniform sampler2D shadow_pass;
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
}`;function $w(n,t,e){let i=new Bo,r=new Lt,s=new Lt,o=new $e,a=new pu({depthPacking:t0}),l=new mu,c={},u=e.maxTextureSize,f={[zs]:Fn,[Fn]:zs,[gn]:gn},d=new Wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:Jw,fragmentShader:Kw}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new je;x.setAttribute("position",new kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Le(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tl;let y=this.type;this.render=function(T,U,j){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let Q=n.getRenderTarget(),M=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),dt=n.state;dt.setBlending(Es),dt.buffers.color.setClear(1,1,1,1),dt.buffers.depth.setTest(!0),dt.setScissorTest(!1);let Tt=y!==Qi&&this.type===Qi,K=y===Qi&&this.type!==Qi;for(let xt=0,ut=T.length;xt<ut;xt++){let Et=T[xt],Ct=Et.shadow;if(Ct===void 0){console.warn("THREE.WebGLShadowMap:",Et,"has no shadow.");continue}if(Ct.autoUpdate===!1&&Ct.needsUpdate===!1)continue;r.copy(Ct.mapSize);let bt=Ct.getFrameExtents();if(r.multiply(bt),s.copy(Ct.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/bt.x),r.x=s.x*bt.x,Ct.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/bt.y),r.y=s.y*bt.y,Ct.mapSize.y=s.y)),Ct.map===null||Tt===!0||K===!0){let Dt=this.type!==Qi?{minFilter:In,magFilter:In}:{};Ct.map!==null&&Ct.map.dispose(),Ct.map=new is(r.x,r.y,Dt),Ct.map.texture.name=Et.name+".shadowMap",Ct.camera.updateProjectionMatrix()}n.setRenderTarget(Ct.map),n.clear();let Ut=Ct.getViewportCount();for(let Dt=0;Dt<Ut;Dt++){let Z=Ct.getViewport(Dt);o.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),dt.viewport(o),Ct.updateMatrices(Et,Dt),i=Ct.getFrustum(),C(U,j,Ct.camera,Et,this.type)}Ct.isPointLightShadow!==!0&&this.type===Qi&&S(Ct,j),Ct.needsUpdate=!1}y=this.type,m.needsUpdate=!1,n.setRenderTarget(Q,M,I)};function S(T,U){let j=t.update(g);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new is(r.x,r.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(U,null,j,d,g,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(U,null,j,p,g,null)}function v(T,U,j,Q){let M=null,I=j.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)M=I;else if(M=j.isPointLight===!0?l:a,n.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){let dt=M.uuid,Tt=U.uuid,K=c[dt];K===void 0&&(K={},c[dt]=K);let xt=K[Tt];xt===void 0&&(xt=M.clone(),K[Tt]=xt,U.addEventListener("dispose",P)),M=xt}if(M.visible=U.visible,M.wireframe=U.wireframe,Q===Qi?M.side=U.shadowSide!==null?U.shadowSide:U.side:M.side=U.shadowSide!==null?U.shadowSide:f[U.side],M.alphaMap=U.alphaMap,M.alphaTest=U.alphaTest,M.map=U.map,M.clipShadows=U.clipShadows,M.clippingPlanes=U.clippingPlanes,M.clipIntersection=U.clipIntersection,M.displacementMap=U.displacementMap,M.displacementScale=U.displacementScale,M.displacementBias=U.displacementBias,M.wireframeLinewidth=U.wireframeLinewidth,M.linewidth=U.linewidth,j.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let dt=n.properties.get(M);dt.light=j}return M}function C(T,U,j,Q,M){if(T.visible===!1)return;if(T.layers.test(U.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Qi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld);let Tt=t.update(T),K=T.material;if(Array.isArray(K)){let xt=Tt.groups;for(let ut=0,Et=xt.length;ut<Et;ut++){let Ct=xt[ut],bt=K[Ct.materialIndex];if(bt&&bt.visible){let Ut=v(T,bt,Q,M);T.onBeforeShadow(n,T,U,j,Tt,Ut,Ct),n.renderBufferDirect(j,null,Tt,Ut,T,Ct),T.onAfterShadow(n,T,U,j,Tt,Ut,Ct)}}}else if(K.visible){let xt=v(T,K,Q,M);T.onBeforeShadow(n,T,U,j,Tt,xt,null),n.renderBufferDirect(j,null,Tt,xt,T,null),T.onAfterShadow(n,T,U,j,Tt,xt,null)}}let dt=T.children;for(let Tt=0,K=dt.length;Tt<K;Tt++)C(dt[Tt],U,j,Q,M)}function P(T){T.target.removeEventListener("dispose",P);for(let j in c){let Q=c[j],M=T.target.uuid;M in Q&&(Q[M].dispose(),delete Q[M])}}}function jw(n,t,e){let i=e.isWebGL2;function r(){let q=!1,Ft=new $e,ft=null,zt=new $e(0,0,0,0);return{setMask:function(Vt){ft!==Vt&&!q&&(n.colorMask(Vt,Vt,Vt,Vt),ft=Vt)},setLocked:function(Vt){q=Vt},setClear:function(Vt,_e,Fe,fn,Pn){Pn===!0&&(Vt*=fn,_e*=fn,Fe*=fn),Ft.set(Vt,_e,Fe,fn),zt.equals(Ft)===!1&&(n.clearColor(Vt,_e,Fe,fn),zt.copy(Ft))},reset:function(){q=!1,ft=null,zt.set(-1,0,0,0)}}}function s(){let q=!1,Ft=null,ft=null,zt=null;return{setTest:function(Vt){Vt?nt(n.DEPTH_TEST):St(n.DEPTH_TEST)},setMask:function(Vt){Ft!==Vt&&!q&&(n.depthMask(Vt),Ft=Vt)},setFunc:function(Vt){if(ft!==Vt){switch(Vt){case zm:n.depthFunc(n.NEVER);break;case Pm:n.depthFunc(n.ALWAYS);break;case Im:n.depthFunc(n.LESS);break;case Ya:n.depthFunc(n.LEQUAL);break;case Lm:n.depthFunc(n.EQUAL);break;case Dm:n.depthFunc(n.GEQUAL);break;case Bm:n.depthFunc(n.GREATER);break;case Um:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ft=Vt}},setLocked:function(Vt){q=Vt},setClear:function(Vt){zt!==Vt&&(n.clearDepth(Vt),zt=Vt)},reset:function(){q=!1,Ft=null,ft=null,zt=null}}}function o(){let q=!1,Ft=null,ft=null,zt=null,Vt=null,_e=null,Fe=null,fn=null,Pn=null;return{setTest:function(ke){q||(ke?nt(n.STENCIL_TEST):St(n.STENCIL_TEST))},setMask:function(ke){Ft!==ke&&!q&&(n.stencilMask(ke),Ft=ke)},setFunc:function(ke,wn,Jn){(ft!==ke||zt!==wn||Vt!==Jn)&&(n.stencilFunc(ke,wn,Jn),ft=ke,zt=wn,Vt=Jn)},setOp:function(ke,wn,Jn){(_e!==ke||Fe!==wn||fn!==Jn)&&(n.stencilOp(ke,wn,Jn),_e=ke,Fe=wn,fn=Jn)},setLocked:function(ke){q=ke},setClear:function(ke){Pn!==ke&&(n.clearStencil(ke),Pn=ke)},reset:function(){q=!1,Ft=null,ft=null,zt=null,Vt=null,_e=null,Fe=null,fn=null,Pn=null}}}let a=new r,l=new s,c=new o,u=new WeakMap,f=new WeakMap,d={},p={},x=new WeakMap,g=[],m=null,y=!1,S=null,v=null,C=null,P=null,T=null,U=null,j=null,Q=new Te(0,0,0),M=0,I=!1,dt=null,Tt=null,K=null,xt=null,ut=null,Et=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Ct=!1,bt=0,Ut=n.getParameter(n.VERSION);Ut.indexOf("WebGL")!==-1?(bt=parseFloat(/^WebGL (\d)/.exec(Ut)[1]),Ct=bt>=1):Ut.indexOf("OpenGL ES")!==-1&&(bt=parseFloat(/^OpenGL ES (\d)/.exec(Ut)[1]),Ct=bt>=2);let Dt=null,Z={},lt=n.getParameter(n.SCISSOR_BOX),z=n.getParameter(n.VIEWPORT),N=new $e().fromArray(lt),et=new $e().fromArray(z);function X(q,Ft,ft,zt){let Vt=new Uint8Array(4),_e=n.createTexture();n.bindTexture(q,_e),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<ft;Fe++)i&&(q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY)?n.texImage3D(Ft,0,n.RGBA,1,1,zt,0,n.RGBA,n.UNSIGNED_BYTE,Vt):n.texImage2D(Ft+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Vt);return _e}let Y={};Y[n.TEXTURE_2D]=X(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=X(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Y[n.TEXTURE_2D_ARRAY]=X(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=X(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),nt(n.DEPTH_TEST),l.setFunc(Ya),Mt(!1),_t(qh),nt(n.CULL_FACE),At(Es);function nt(q){d[q]!==!0&&(n.enable(q),d[q]=!0)}function St(q){d[q]!==!1&&(n.disable(q),d[q]=!1)}function Rt(q,Ft){return p[q]!==Ft?(n.bindFramebuffer(q,Ft),p[q]=Ft,i&&(q===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Ft),q===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Ft)),!0):!1}function R(q,Ft){let ft=g,zt=!1;if(q){ft=x.get(Ft),ft===void 0&&(ft=[],x.set(Ft,ft));let Vt=q.textures;if(ft.length!==Vt.length||ft[0]!==n.COLOR_ATTACHMENT0){for(let _e=0,Fe=Vt.length;_e<Fe;_e++)ft[_e]=n.COLOR_ATTACHMENT0+_e;ft.length=Vt.length,zt=!0}}else ft[0]!==n.BACK&&(ft[0]=n.BACK,zt=!0);if(zt)if(e.isWebGL2)n.drawBuffers(ft);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(ft);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function ct(q){return m!==q?(n.useProgram(q),m=q,!0):!1}let it={[Ks]:n.FUNC_ADD,[mm]:n.FUNC_SUBTRACT,[ym]:n.FUNC_REVERSE_SUBTRACT};if(i)it[Jh]=n.MIN,it[Kh]=n.MAX;else{let q=t.get("EXT_blend_minmax");q!==null&&(it[Jh]=q.MIN_EXT,it[Kh]=q.MAX_EXT)}let pt={[xm]:n.ZERO,[wm]:n.ONE,[gm]:n.SRC_COLOR,[Jc]:n.SRC_ALPHA,[Mm]:n.SRC_ALPHA_SATURATE,[Am]:n.DST_COLOR,[_m]:n.DST_ALPHA,[vm]:n.ONE_MINUS_SRC_COLOR,[Kc]:n.ONE_MINUS_SRC_ALPHA,[Sm]:n.ONE_MINUS_DST_COLOR,[bm]:n.ONE_MINUS_DST_ALPHA,[Tm]:n.CONSTANT_COLOR,[Em]:n.ONE_MINUS_CONSTANT_COLOR,[Cm]:n.CONSTANT_ALPHA,[Rm]:n.ONE_MINUS_CONSTANT_ALPHA};function At(q,Ft,ft,zt,Vt,_e,Fe,fn,Pn,ke){if(q===Es){y===!0&&(St(n.BLEND),y=!1);return}if(y===!1&&(nt(n.BLEND),y=!0),q!==pm){if(q!==S||ke!==I){if((v!==Ks||T!==Ks)&&(n.blendEquation(n.FUNC_ADD),v=Ks,T=Ks),ke)switch(q){case Wr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xh:n.blendFunc(n.ONE,n.ONE);break;case Yh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Yh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}C=null,P=null,U=null,j=null,Q.set(0,0,0),M=0,S=q,I=ke}return}Vt=Vt||Ft,_e=_e||ft,Fe=Fe||zt,(Ft!==v||Vt!==T)&&(n.blendEquationSeparate(it[Ft],it[Vt]),v=Ft,T=Vt),(ft!==C||zt!==P||_e!==U||Fe!==j)&&(n.blendFuncSeparate(pt[ft],pt[zt],pt[_e],pt[Fe]),C=ft,P=zt,U=_e,j=Fe),(fn.equals(Q)===!1||Pn!==M)&&(n.blendColor(fn.r,fn.g,fn.b,Pn),Q.copy(fn),M=Pn),S=q,I=!1}function Bt(q,Ft){q.side===gn?St(n.CULL_FACE):nt(n.CULL_FACE);let ft=q.side===Fn;Ft&&(ft=!ft),Mt(ft),q.blending===Wr&&q.transparent===!1?At(Es):At(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),l.setFunc(q.depthFunc),l.setTest(q.depthTest),l.setMask(q.depthWrite),a.setMask(q.colorWrite);let zt=q.stencilWrite;c.setTest(zt),zt&&(c.setMask(q.stencilWriteMask),c.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),c.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),L(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?nt(n.SAMPLE_ALPHA_TO_COVERAGE):St(n.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(q){dt!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),dt=q)}function _t(q){q!==hm?(nt(n.CULL_FACE),q!==Tt&&(q===qh?n.cullFace(n.BACK):q===fm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):St(n.CULL_FACE),Tt=q}function Nt(q){q!==K&&(Ct&&n.lineWidth(q),K=q)}function L(q,Ft,ft){q?(nt(n.POLYGON_OFFSET_FILL),(xt!==Ft||ut!==ft)&&(n.polygonOffset(Ft,ft),xt=Ft,ut=ft)):St(n.POLYGON_OFFSET_FILL)}function A(q){q?nt(n.SCISSOR_TEST):St(n.SCISSOR_TEST)}function st(q){q===void 0&&(q=n.TEXTURE0+Et-1),Dt!==q&&(n.activeTexture(q),Dt=q)}function gt(q,Ft,ft){ft===void 0&&(Dt===null?ft=n.TEXTURE0+Et-1:ft=Dt);let zt=Z[ft];zt===void 0&&(zt={type:void 0,texture:void 0},Z[ft]=zt),(zt.type!==q||zt.texture!==Ft)&&(Dt!==ft&&(n.activeTexture(ft),Dt=ft),n.bindTexture(q,Ft||Y[q]),zt.type=q,zt.texture=Ft)}function Pt(){let q=Z[Dt];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function It(){try{n.compressedTexImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function he(){try{n.compressedTexImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function se(){try{n.texSubImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Gt(){try{n.texSubImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function qt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function fe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function kt(){try{n.texStorage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function nn(){try{n.texStorage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function re(){try{n.texImage2D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function oe(){try{n.texImage3D.apply(n,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ht(q){N.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),N.copy(q))}function Qt(q){et.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),et.copy(q))}function ee(q,Ft){let ft=f.get(Ft);ft===void 0&&(ft=new WeakMap,f.set(Ft,ft));let zt=ft.get(q);zt===void 0&&(zt=n.getUniformBlockIndex(Ft,q.name),ft.set(q,zt))}function Zt(q,Ft){let zt=f.get(Ft).get(q);u.get(Ft)!==zt&&(n.uniformBlockBinding(Ft,zt,q.__bindingPointIndex),u.set(Ft,zt))}function jt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},Dt=null,Z={},p={},x=new WeakMap,g=[],m=null,y=!1,S=null,v=null,C=null,P=null,T=null,U=null,j=null,Q=new Te(0,0,0),M=0,I=!1,dt=null,Tt=null,K=null,xt=null,ut=null,N.set(0,0,n.canvas.width,n.canvas.height),et.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:nt,disable:St,bindFramebuffer:Rt,drawBuffers:R,useProgram:ct,setBlending:At,setMaterial:Bt,setFlipSided:Mt,setCullFace:_t,setLineWidth:Nt,setPolygonOffset:L,setScissorTest:A,activeTexture:st,bindTexture:gt,unbindTexture:Pt,compressedTexImage2D:It,compressedTexImage3D:he,texImage2D:re,texImage3D:oe,updateUBOMapping:ee,uniformBlockBinding:Zt,texStorage2D:kt,texStorage3D:nn,texSubImage2D:se,texSubImage3D:Gt,compressedTexSubImage2D:qt,compressedTexSubImage3D:fe,scissor:Ht,viewport:Qt,reset:jt}}function Qw(n,t,e,i,r,s,o){let a=r.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Lt,f=new WeakMap,d,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,A){return x?new OffscreenCanvas(L,A):tl("canvas")}function m(L,A,st,gt){let Pt=1,It=Nt(L);if((It.width>gt||It.height>gt)&&(Pt=gt/Math.max(It.width,It.height)),Pt<1||A===!0)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let he=A?iu:Math.floor,se=he(Pt*It.width),Gt=he(Pt*It.height);d===void 0&&(d=g(se,Gt));let qt=st?g(se,Gt):d;return qt.width=se,qt.height=Gt,qt.getContext("2d").drawImage(L,0,0,se,Gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+It.width+"x"+It.height+") to ("+se+"x"+Gt+")."),qt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+It.width+"x"+It.height+")."),L;return L}function y(L){let A=Nt(L);return Rf(A.width)&&Rf(A.height)}function S(L){return a?!1:L.wrapS!==mn||L.wrapT!==mn||L.minFilter!==In&&L.minFilter!==Cn}function v(L,A){return L.generateMipmaps&&A&&L.minFilter!==In&&L.minFilter!==Cn}function C(L){n.generateMipmap(L)}function P(L,A,st,gt,Pt=!1){if(a===!1)return A;if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let It=A;if(A===n.RED&&(st===n.FLOAT&&(It=n.R32F),st===n.HALF_FLOAT&&(It=n.R16F),st===n.UNSIGNED_BYTE&&(It=n.R8)),A===n.RED_INTEGER&&(st===n.UNSIGNED_BYTE&&(It=n.R8UI),st===n.UNSIGNED_SHORT&&(It=n.R16UI),st===n.UNSIGNED_INT&&(It=n.R32UI),st===n.BYTE&&(It=n.R8I),st===n.SHORT&&(It=n.R16I),st===n.INT&&(It=n.R32I)),A===n.RG&&(st===n.FLOAT&&(It=n.RG32F),st===n.HALF_FLOAT&&(It=n.RG16F),st===n.UNSIGNED_BYTE&&(It=n.RG8)),A===n.RG_INTEGER&&(st===n.UNSIGNED_BYTE&&(It=n.RG8UI),st===n.UNSIGNED_SHORT&&(It=n.RG16UI),st===n.UNSIGNED_INT&&(It=n.RG32UI),st===n.BYTE&&(It=n.RG8I),st===n.SHORT&&(It=n.RG16I),st===n.INT&&(It=n.RG32I)),A===n.RGBA){let he=Pt?Ka:Ve.getTransfer(gt);st===n.FLOAT&&(It=n.RGBA32F),st===n.HALF_FLOAT&&(It=n.RGBA16F),st===n.UNSIGNED_BYTE&&(It=he===Je?n.SRGB8_ALPHA8:n.RGBA8),st===n.UNSIGNED_SHORT_4_4_4_4&&(It=n.RGBA4),st===n.UNSIGNED_SHORT_5_5_5_1&&(It=n.RGB5_A1)}return(It===n.R16F||It===n.R32F||It===n.RG16F||It===n.RG32F||It===n.RGBA16F||It===n.RGBA32F)&&t.get("EXT_color_buffer_float"),It}function T(L,A,st){return v(L,st)===!0||L.isFramebufferTexture&&L.minFilter!==In&&L.minFilter!==Cn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function U(L){return L===In||L===$h||L===wo?n.NEAREST:n.LINEAR}function j(L){let A=L.target;A.removeEventListener("dispose",j),M(A),A.isVideoTexture&&f.delete(A)}function Q(L){let A=L.target;A.removeEventListener("dispose",Q),dt(A)}function M(L){let A=i.get(L);if(A.__webglInit===void 0)return;let st=L.source,gt=p.get(st);if(gt){let Pt=gt[A.__cacheKey];Pt.usedTimes--,Pt.usedTimes===0&&I(L),Object.keys(gt).length===0&&p.delete(st)}i.remove(L)}function I(L){let A=i.get(L);n.deleteTexture(A.__webglTexture);let st=L.source,gt=p.get(st);delete gt[A.__cacheKey],o.memory.textures--}function dt(L){let A=i.get(L);if(L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(A.__webglFramebuffer[gt]))for(let Pt=0;Pt<A.__webglFramebuffer[gt].length;Pt++)n.deleteFramebuffer(A.__webglFramebuffer[gt][Pt]);else n.deleteFramebuffer(A.__webglFramebuffer[gt]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[gt])}else{if(Array.isArray(A.__webglFramebuffer))for(let gt=0;gt<A.__webglFramebuffer.length;gt++)n.deleteFramebuffer(A.__webglFramebuffer[gt]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let gt=0;gt<A.__webglColorRenderbuffer.length;gt++)A.__webglColorRenderbuffer[gt]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[gt]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let st=L.textures;for(let gt=0,Pt=st.length;gt<Pt;gt++){let It=i.get(st[gt]);It.__webglTexture&&(n.deleteTexture(It.__webglTexture),o.memory.textures--),i.remove(st[gt])}i.remove(L)}let Tt=0;function K(){Tt=0}function xt(){let L=Tt;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),Tt+=1,L}function ut(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function Et(L,A){let st=i.get(L);if(L.isVideoTexture&&Mt(L),L.isRenderTargetTexture===!1&&L.version>0&&st.__version!==L.version){let gt=L.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(st,L,A);return}}e.bindTexture(n.TEXTURE_2D,st.__webglTexture,n.TEXTURE0+A)}function Ct(L,A){let st=i.get(L);if(L.version>0&&st.__version!==L.version){et(st,L,A);return}e.bindTexture(n.TEXTURE_2D_ARRAY,st.__webglTexture,n.TEXTURE0+A)}function bt(L,A){let st=i.get(L);if(L.version>0&&st.__version!==L.version){et(st,L,A);return}e.bindTexture(n.TEXTURE_3D,st.__webglTexture,n.TEXTURE0+A)}function Ut(L,A){let st=i.get(L);if(L.version>0&&st.__version!==L.version){X(st,L,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture,n.TEXTURE0+A)}let Dt={[Io]:n.REPEAT,[mn]:n.CLAMP_TO_EDGE,[Qc]:n.MIRRORED_REPEAT},Z={[In]:n.NEAREST,[$h]:n.NEAREST_MIPMAP_NEAREST,[wo]:n.NEAREST_MIPMAP_LINEAR,[Cn]:n.LINEAR,[uc]:n.LINEAR_MIPMAP_NEAREST,[js]:n.LINEAR_MIPMAP_LINEAR},lt={[n0]:n.NEVER,[l0]:n.ALWAYS,[i0]:n.LESS,[Nd]:n.LEQUAL,[s0]:n.EQUAL,[a0]:n.GEQUAL,[r0]:n.GREATER,[o0]:n.NOTEQUAL};function z(L,A,st){if(A.type===Gi&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Cn||A.magFilter===uc||A.magFilter===wo||A.magFilter===js||A.minFilter===Cn||A.minFilter===uc||A.minFilter===wo||A.minFilter===js)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),st?(n.texParameteri(L,n.TEXTURE_WRAP_S,Dt[A.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Dt[A.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Dt[A.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Z[A.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Z[A.minFilter])):(n.texParameteri(L,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(L,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(A.wrapS!==mn||A.wrapT!==mn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(L,n.TEXTURE_MAG_FILTER,U(A.magFilter)),n.texParameteri(L,n.TEXTURE_MIN_FILTER,U(A.minFilter)),A.minFilter!==In&&A.minFilter!==Cn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,lt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===In||A.minFilter!==wo&&A.minFilter!==js||A.type===Gi&&t.has("OES_texture_float_linear")===!1||a===!1&&A.type===Lo&&t.has("OES_texture_half_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let gt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,gt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function N(L,A){let st=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",j));let gt=A.source,Pt=p.get(gt);Pt===void 0&&(Pt={},p.set(gt,Pt));let It=ut(A);if(It!==L.__cacheKey){Pt[It]===void 0&&(Pt[It]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,st=!0),Pt[It].usedTimes++;let he=Pt[L.__cacheKey];he!==void 0&&(Pt[L.__cacheKey].usedTimes--,he.usedTimes===0&&I(A)),L.__cacheKey=It,L.__webglTexture=Pt[It].texture}return st}function et(L,A,st){let gt=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(gt=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(gt=n.TEXTURE_3D);let Pt=N(L,A),It=A.source;e.bindTexture(gt,L.__webglTexture,n.TEXTURE0+st);let he=i.get(It);if(It.version!==he.__version||Pt===!0){e.activeTexture(n.TEXTURE0+st);let se=Ve.getPrimaries(Ve.workingColorSpace),Gt=A.colorSpace===Ms?null:Ve.getPrimaries(A.colorSpace),qt=A.colorSpace===Ms||se===Gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let fe=S(A)&&y(A.image)===!1,kt=m(A.image,fe,!1,r.maxTextureSize);kt=_t(A,kt);let nn=y(kt)||a,re=s.convert(A.format,A.colorSpace),oe=s.convert(A.type),Ht=P(A.internalFormat,re,oe,A.colorSpace,A.isVideoTexture);z(gt,A,nn);let Qt,ee=A.mipmaps,Zt=a&&A.isVideoTexture!==!0&&Ht!==Ud,jt=he.__version===void 0||Pt===!0,q=It.dataReady,Ft=T(A,kt,nn);if(A.isDepthTexture)Ht=n.DEPTH_COMPONENT,a?A.type===Gi?Ht=n.DEPTH_COMPONENT32F:A.type===Ts?Ht=n.DEPTH_COMPONENT24:A.type===tr?Ht=n.DEPTH24_STENCIL8:Ht=n.DEPTH_COMPONENT16:A.type===Gi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===er&&Ht===n.DEPTH_COMPONENT&&A.type!==qu&&A.type!==Ts&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=Ts,oe=s.convert(A.type)),A.format===Jr&&Ht===n.DEPTH_COMPONENT&&(Ht=n.DEPTH_STENCIL,A.type!==tr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=tr,oe=s.convert(A.type))),jt&&(Zt?e.texStorage2D(n.TEXTURE_2D,1,Ht,kt.width,kt.height):e.texImage2D(n.TEXTURE_2D,0,Ht,kt.width,kt.height,0,re,oe,null));else if(A.isDataTexture)if(ee.length>0&&nn){Zt&&jt&&e.texStorage2D(n.TEXTURE_2D,Ft,Ht,ee[0].width,ee[0].height);for(let ft=0,zt=ee.length;ft<zt;ft++)Qt=ee[ft],Zt?q&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Qt.width,Qt.height,re,oe,Qt.data):e.texImage2D(n.TEXTURE_2D,ft,Ht,Qt.width,Qt.height,0,re,oe,Qt.data);A.generateMipmaps=!1}else Zt?(jt&&e.texStorage2D(n.TEXTURE_2D,Ft,Ht,kt.width,kt.height),q&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,kt.width,kt.height,re,oe,kt.data)):e.texImage2D(n.TEXTURE_2D,0,Ht,kt.width,kt.height,0,re,oe,kt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Zt&&jt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ft,Ht,ee[0].width,ee[0].height,kt.depth);for(let ft=0,zt=ee.length;ft<zt;ft++)Qt=ee[ft],A.format!==Pi?re!==null?Zt?q&&e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Qt.width,Qt.height,kt.depth,re,Qt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,Ht,Qt.width,Qt.height,kt.depth,0,Qt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?q&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Qt.width,Qt.height,kt.depth,re,oe,Qt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,Ht,Qt.width,Qt.height,kt.depth,0,re,oe,Qt.data)}else{Zt&&jt&&e.texStorage2D(n.TEXTURE_2D,Ft,Ht,ee[0].width,ee[0].height);for(let ft=0,zt=ee.length;ft<zt;ft++)Qt=ee[ft],A.format!==Pi?re!==null?Zt?q&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,Qt.width,Qt.height,re,Qt.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,Ht,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?q&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Qt.width,Qt.height,re,oe,Qt.data):e.texImage2D(n.TEXTURE_2D,ft,Ht,Qt.width,Qt.height,0,re,oe,Qt.data)}else if(A.isDataArrayTexture)Zt?(jt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ft,Ht,kt.width,kt.height,kt.depth),q&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,kt.width,kt.height,kt.depth,re,oe,kt.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ht,kt.width,kt.height,kt.depth,0,re,oe,kt.data);else if(A.isData3DTexture)Zt?(jt&&e.texStorage3D(n.TEXTURE_3D,Ft,Ht,kt.width,kt.height,kt.depth),q&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,kt.width,kt.height,kt.depth,re,oe,kt.data)):e.texImage3D(n.TEXTURE_3D,0,Ht,kt.width,kt.height,kt.depth,0,re,oe,kt.data);else if(A.isFramebufferTexture){if(jt)if(Zt)e.texStorage2D(n.TEXTURE_2D,Ft,Ht,kt.width,kt.height);else{let ft=kt.width,zt=kt.height;for(let Vt=0;Vt<Ft;Vt++)e.texImage2D(n.TEXTURE_2D,Vt,Ht,ft,zt,0,re,oe,null),ft>>=1,zt>>=1}}else if(ee.length>0&&nn){if(Zt&&jt){let ft=Nt(ee[0]);e.texStorage2D(n.TEXTURE_2D,Ft,Ht,ft.width,ft.height)}for(let ft=0,zt=ee.length;ft<zt;ft++)Qt=ee[ft],Zt?q&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,re,oe,Qt):e.texImage2D(n.TEXTURE_2D,ft,Ht,re,oe,Qt);A.generateMipmaps=!1}else if(Zt){if(jt){let ft=Nt(kt);e.texStorage2D(n.TEXTURE_2D,Ft,Ht,ft.width,ft.height)}q&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,re,oe,kt)}else e.texImage2D(n.TEXTURE_2D,0,Ht,re,oe,kt);v(A,nn)&&C(gt),he.__version=It.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function X(L,A,st){if(A.image.length!==6)return;let gt=N(L,A),Pt=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+st);let It=i.get(Pt);if(Pt.version!==It.__version||gt===!0){e.activeTexture(n.TEXTURE0+st);let he=Ve.getPrimaries(Ve.workingColorSpace),se=A.colorSpace===Ms?null:Ve.getPrimaries(A.colorSpace),Gt=A.colorSpace===Ms||he===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let qt=A.isCompressedTexture||A.image[0].isCompressedTexture,fe=A.image[0]&&A.image[0].isDataTexture,kt=[];for(let ft=0;ft<6;ft++)!qt&&!fe?kt[ft]=m(A.image[ft],!1,!0,r.maxCubemapSize):kt[ft]=fe?A.image[ft].image:A.image[ft],kt[ft]=_t(A,kt[ft]);let nn=kt[0],re=y(nn)||a,oe=s.convert(A.format,A.colorSpace),Ht=s.convert(A.type),Qt=P(A.internalFormat,oe,Ht,A.colorSpace),ee=a&&A.isVideoTexture!==!0,Zt=It.__version===void 0||gt===!0,jt=Pt.dataReady,q=T(A,nn,re);z(n.TEXTURE_CUBE_MAP,A,re);let Ft;if(qt){ee&&Zt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,q,Qt,nn.width,nn.height);for(let ft=0;ft<6;ft++){Ft=kt[ft].mipmaps;for(let zt=0;zt<Ft.length;zt++){let Vt=Ft[zt];A.format!==Pi?oe!==null?ee?jt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,zt,0,0,Vt.width,Vt.height,oe,Vt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,zt,Qt,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?jt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,zt,0,0,Vt.width,Vt.height,oe,Ht,Vt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,zt,Qt,Vt.width,Vt.height,0,oe,Ht,Vt.data)}}}else{if(Ft=A.mipmaps,ee&&Zt){Ft.length>0&&q++;let ft=Nt(kt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,q,Qt,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(fe){ee?jt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,kt[ft].width,kt[ft].height,oe,Ht,kt[ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Qt,kt[ft].width,kt[ft].height,0,oe,Ht,kt[ft].data);for(let zt=0;zt<Ft.length;zt++){let _e=Ft[zt].image[ft].image;ee?jt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,zt+1,0,0,_e.width,_e.height,oe,Ht,_e.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,zt+1,Qt,_e.width,_e.height,0,oe,Ht,_e.data)}}else{ee?jt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,oe,Ht,kt[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Qt,oe,Ht,kt[ft]);for(let zt=0;zt<Ft.length;zt++){let Vt=Ft[zt];ee?jt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,zt+1,0,0,oe,Ht,Vt.image[ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,zt+1,Qt,oe,Ht,Vt.image[ft])}}}v(A,re)&&C(n.TEXTURE_CUBE_MAP),It.__version=Pt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Y(L,A,st,gt,Pt,It){let he=s.convert(st.format,st.colorSpace),se=s.convert(st.type),Gt=P(st.internalFormat,he,se,st.colorSpace);if(!i.get(A).__hasExternalTextures){let fe=Math.max(1,A.width>>It),kt=Math.max(1,A.height>>It);Pt===n.TEXTURE_3D||Pt===n.TEXTURE_2D_ARRAY?e.texImage3D(Pt,It,Gt,fe,kt,A.depth,0,he,se,null):e.texImage2D(Pt,It,Gt,fe,kt,0,he,se,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),Bt(A)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,Pt,i.get(st).__webglTexture,0,At(A)):(Pt===n.TEXTURE_2D||Pt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Pt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,gt,Pt,i.get(st).__webglTexture,It),e.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(L,A,st){if(n.bindRenderbuffer(n.RENDERBUFFER,L),A.depthBuffer&&!A.stencilBuffer){let gt=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(st||Bt(A)){let Pt=A.depthTexture;Pt&&Pt.isDepthTexture&&(Pt.type===Gi?gt=n.DEPTH_COMPONENT32F:Pt.type===Ts&&(gt=n.DEPTH_COMPONENT24));let It=At(A);Bt(A)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,It,gt,A.width,A.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,It,gt,A.width,A.height)}else n.renderbufferStorage(n.RENDERBUFFER,gt,A.width,A.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,L)}else if(A.depthBuffer&&A.stencilBuffer){let gt=At(A);st&&Bt(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,n.DEPTH24_STENCIL8,A.width,A.height):Bt(A)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,gt,n.DEPTH24_STENCIL8,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,L)}else{let gt=A.textures;for(let Pt=0;Pt<gt.length;Pt++){let It=gt[Pt],he=s.convert(It.format,It.colorSpace),se=s.convert(It.type),Gt=P(It.internalFormat,he,se,It.colorSpace),qt=At(A);st&&Bt(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt,Gt,A.width,A.height):Bt(A)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt,Gt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Gt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function St(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),Et(A.depthTexture,0);let gt=i.get(A.depthTexture).__webglTexture,Pt=At(A);if(A.depthTexture.format===er)Bt(A)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,gt,0,Pt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,gt,0);else if(A.depthTexture.format===Jr)Bt(A)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,gt,0,Pt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,gt,0);else throw new Error("Unknown depthTexture format")}function Rt(L){let A=i.get(L),st=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(st)throw new Error("target.depthTexture not supported in Cube render targets");St(A.__webglFramebuffer,L)}else if(st){A.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[gt]),A.__webglDepthbuffer[gt]=n.createRenderbuffer(),nt(A.__webglDepthbuffer[gt],L,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=n.createRenderbuffer(),nt(A.__webglDepthbuffer,L,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function R(L,A,st){let gt=i.get(L);A!==void 0&&Y(gt.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),st!==void 0&&Rt(L)}function ct(L){let A=L.texture,st=i.get(L),gt=i.get(A);L.addEventListener("dispose",Q);let Pt=L.textures,It=L.isWebGLCubeRenderTarget===!0,he=Pt.length>1,se=y(L)||a;if(he||(gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture()),gt.__version=A.version,o.memory.textures++),It){st.__webglFramebuffer=[];for(let Gt=0;Gt<6;Gt++)if(a&&A.mipmaps&&A.mipmaps.length>0){st.__webglFramebuffer[Gt]=[];for(let qt=0;qt<A.mipmaps.length;qt++)st.__webglFramebuffer[Gt][qt]=n.createFramebuffer()}else st.__webglFramebuffer[Gt]=n.createFramebuffer()}else{if(a&&A.mipmaps&&A.mipmaps.length>0){st.__webglFramebuffer=[];for(let Gt=0;Gt<A.mipmaps.length;Gt++)st.__webglFramebuffer[Gt]=n.createFramebuffer()}else st.__webglFramebuffer=n.createFramebuffer();if(he)if(r.drawBuffers)for(let Gt=0,qt=Pt.length;Gt<qt;Gt++){let fe=i.get(Pt[Gt]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),o.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&L.samples>0&&Bt(L)===!1){st.__webglMultisampledFramebuffer=n.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let Gt=0;Gt<Pt.length;Gt++){let qt=Pt[Gt];st.__webglColorRenderbuffer[Gt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,st.__webglColorRenderbuffer[Gt]);let fe=s.convert(qt.format,qt.colorSpace),kt=s.convert(qt.type),nn=P(qt.internalFormat,fe,kt,qt.colorSpace,L.isXRRenderTarget===!0),re=At(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,re,nn,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Gt,n.RENDERBUFFER,st.__webglColorRenderbuffer[Gt])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(st.__webglDepthRenderbuffer=n.createRenderbuffer(),nt(st.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(It){e.bindTexture(n.TEXTURE_CUBE_MAP,gt.__webglTexture),z(n.TEXTURE_CUBE_MAP,A,se);for(let Gt=0;Gt<6;Gt++)if(a&&A.mipmaps&&A.mipmaps.length>0)for(let qt=0;qt<A.mipmaps.length;qt++)Y(st.__webglFramebuffer[Gt][qt],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,qt);else Y(st.__webglFramebuffer[Gt],L,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0);v(A,se)&&C(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(he){for(let Gt=0,qt=Pt.length;Gt<qt;Gt++){let fe=Pt[Gt],kt=i.get(fe);e.bindTexture(n.TEXTURE_2D,kt.__webglTexture),z(n.TEXTURE_2D,fe,se),Y(st.__webglFramebuffer,L,fe,n.COLOR_ATTACHMENT0+Gt,n.TEXTURE_2D,0),v(fe,se)&&C(n.TEXTURE_2D)}e.unbindTexture()}else{let Gt=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(a?Gt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Gt,gt.__webglTexture),z(Gt,A,se),a&&A.mipmaps&&A.mipmaps.length>0)for(let qt=0;qt<A.mipmaps.length;qt++)Y(st.__webglFramebuffer[qt],L,A,n.COLOR_ATTACHMENT0,Gt,qt);else Y(st.__webglFramebuffer,L,A,n.COLOR_ATTACHMENT0,Gt,0);v(A,se)&&C(Gt),e.unbindTexture()}L.depthBuffer&&Rt(L)}function it(L){let A=y(L)||a,st=L.textures;for(let gt=0,Pt=st.length;gt<Pt;gt++){let It=st[gt];if(v(It,A)){let he=L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,se=i.get(It).__webglTexture;e.bindTexture(he,se),C(he),e.unbindTexture()}}}function pt(L){if(a&&L.samples>0&&Bt(L)===!1){let A=L.textures,st=L.width,gt=L.height,Pt=n.COLOR_BUFFER_BIT,It=[],he=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=i.get(L),Gt=A.length>1;if(Gt)for(let qt=0;qt<A.length;qt++)e.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+qt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+qt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let qt=0;qt<A.length;qt++){It.push(n.COLOR_ATTACHMENT0+qt),L.depthBuffer&&It.push(he);let fe=se.__ignoreDepthValues!==void 0?se.__ignoreDepthValues:!1;if(fe===!1&&(L.depthBuffer&&(Pt|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&(Pt|=n.STENCIL_BUFFER_BIT)),Gt&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,se.__webglColorRenderbuffer[qt]),fe===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[he]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[he])),Gt){let kt=i.get(A[qt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,kt,0)}n.blitFramebuffer(0,0,st,gt,0,0,st,gt,Pt,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,It)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Gt)for(let qt=0;qt<A.length;qt++){e.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+qt,n.RENDERBUFFER,se.__webglColorRenderbuffer[qt]);let fe=i.get(A[qt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+qt,n.TEXTURE_2D,fe,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}}function At(L){return Math.min(r.maxSamples,L.samples)}function Bt(L){let A=i.get(L);return a&&L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Mt(L){let A=o.render.frame;f.get(L)!==A&&(f.set(L,A),L.update())}function _t(L,A){let st=L.colorSpace,gt=L.format,Pt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===eu||st!==Ds&&st!==Ms&&(Ve.getTransfer(st)===Je?a===!1?t.has("EXT_sRGB")===!0&&gt===Pi?(L.format=eu,L.minFilter=Cn,L.generateMipmaps=!1):A=el.sRGBToLinear(A):(gt!==Pi||Pt!==Cs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",st)),A}function Nt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=xt,this.resetTextureUnits=K,this.setTexture2D=Et,this.setTexture2DArray=Ct,this.setTexture3D=bt,this.setTextureCube=Ut,this.rebindTextures=R,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=Bt}function tg(n,t,e){let i=e.isWebGL2;function r(s,o=Ms){let a,l=Ve.getTransfer(o);if(s===Cs)return n.UNSIGNED_BYTE;if(s===zd)return n.UNSIGNED_SHORT_4_4_4_4;if(s===Pd)return n.UNSIGNED_SHORT_5_5_5_1;if(s===Xm)return n.BYTE;if(s===Ym)return n.SHORT;if(s===qu)return n.UNSIGNED_SHORT;if(s===Rd)return n.INT;if(s===Ts)return n.UNSIGNED_INT;if(s===Gi)return n.FLOAT;if(s===Lo)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===Zm)return n.ALPHA;if(s===Pi)return n.RGBA;if(s===Jm)return n.LUMINANCE;if(s===Km)return n.LUMINANCE_ALPHA;if(s===er)return n.DEPTH_COMPONENT;if(s===Jr)return n.DEPTH_STENCIL;if(s===eu)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===Id)return n.RED;if(s===Ld)return n.RED_INTEGER;if(s===$m)return n.RG;if(s===Dd)return n.RG_INTEGER;if(s===Bd)return n.RGBA_INTEGER;if(s===hc||s===fc||s===dc||s===pc)if(l===Je)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===hc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===fc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===dc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===pc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===hc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===fc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===dc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===pc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===jh||s===Qh||s===tf||s===ef)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===jh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Qh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===tf)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===ef)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Ud)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===nf||s===sf)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(s===nf)return l===Je?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===sf)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===rf||s===of||s===af||s===lf||s===cf||s===uf||s===hf||s===ff||s===df||s===pf||s===mf||s===yf||s===xf||s===wf)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(s===rf)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===of)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===af)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===lf)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===cf)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===uf)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===hf)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===ff)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===df)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===pf)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===mf)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===yf)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===xf)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===wf)return l===Je?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===mc||s===gf||s===vf)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(s===mc)return l===Je?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===gf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===vf)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===jm||s===_f||s===bf||s===Af)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(s===mc)return a.COMPRESSED_RED_RGTC1_EXT;if(s===_f)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===bf)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Af)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===tr?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[s]!==void 0?n[s]:null}return{convert:r}}var yu=class extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},vn=class extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},eg={type:"move"},Ro=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,i),y=this._getHandJoint(c,g);m!==null&&(y.matrix.fromArray(m.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=m.radius),y.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&d>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(eg)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new vn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ng=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ig=`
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

}`,xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let r=new Kn,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}render(t,e){if(this.texture!==null){if(this.mesh===null){let i=e.cameras[0].viewport,r=new Wi({extensions:{fragDepth:!0},vertexShader:ng,fragmentShader:ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Le(new ln(20,20),r)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},wu=class extends Ps{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,p=null,x=null,g=new xu,m=e.getContextAttributes(),y=null,S=null,v=[],C=[],P=new Lt,T=null,U=new On;U.layers.enable(1),U.viewport=new $e;let j=new On;j.layers.enable(2),j.viewport=new $e;let Q=[U,j],M=new yu;M.layers.enable(1),M.layers.enable(2);let I=null,dt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let N=v[z];return N===void 0&&(N=new Ro,v[z]=N),N.getTargetRaySpace()},this.getControllerGrip=function(z){let N=v[z];return N===void 0&&(N=new Ro,v[z]=N),N.getGripSpace()},this.getHand=function(z){let N=v[z];return N===void 0&&(N=new Ro,v[z]=N),N.getHandSpace()};function Tt(z){let N=C.indexOf(z.inputSource);if(N===-1)return;let et=v[N];et!==void 0&&(et.update(z.inputSource,z.frame,c||o),et.dispatchEvent({type:z.type,data:z.inputSource}))}function K(){r.removeEventListener("select",Tt),r.removeEventListener("selectstart",Tt),r.removeEventListener("selectend",Tt),r.removeEventListener("squeeze",Tt),r.removeEventListener("squeezestart",Tt),r.removeEventListener("squeezeend",Tt),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",xt);for(let z=0;z<v.length;z++){let N=C[z];N!==null&&(C[z]=null,v[z].disconnect(N))}I=null,dt=null,g.reset(),t.setRenderTarget(y),p=null,d=null,f=null,r=null,S=null,lt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(z){if(r=z,r!==null){if(y=t.getRenderTarget(),r.addEventListener("select",Tt),r.addEventListener("selectstart",Tt),r.addEventListener("selectend",Tt),r.addEventListener("squeeze",Tt),r.addEventListener("squeezestart",Tt),r.addEventListener("squeezeend",Tt),r.addEventListener("end",K),r.addEventListener("inputsourceschange",xt),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(P),r.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let N={antialias:r.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,N),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new is(p.framebufferWidth,p.framebufferHeight,{format:Pi,type:Cs,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let N=null,et=null,X=null;m.depth&&(X=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,N=m.stencil?Jr:er,et=m.stencil?tr:Ts);let Y={colorFormat:e.RGBA8,depthFormat:X,scaleFactor:s};f=new XRWebGLBinding(r,e),d=f.createProjectionLayer(Y),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new is(d.textureWidth,d.textureHeight,{format:Pi,type:Cs,depthTexture:new hl(d.textureWidth,d.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,N),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0});let nt=t.properties.get(S);nt.__ignoreDepthValues=d.ignoreDepthValues}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),lt.setContext(r),lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function xt(z){for(let N=0;N<z.removed.length;N++){let et=z.removed[N],X=C.indexOf(et);X>=0&&(C[X]=null,v[X].disconnect(et))}for(let N=0;N<z.added.length;N++){let et=z.added[N],X=C.indexOf(et);if(X===-1){for(let nt=0;nt<v.length;nt++)if(nt>=C.length){C.push(et),X=nt;break}else if(C[nt]===null){C[nt]=et,X=nt;break}if(X===-1)break}let Y=v[X];Y&&Y.connect(et)}}let ut=new W,Et=new W;function Ct(z,N,et){ut.setFromMatrixPosition(N.matrixWorld),Et.setFromMatrixPosition(et.matrixWorld);let X=ut.distanceTo(Et),Y=N.projectionMatrix.elements,nt=et.projectionMatrix.elements,St=Y[14]/(Y[10]-1),Rt=Y[14]/(Y[10]+1),R=(Y[9]+1)/Y[5],ct=(Y[9]-1)/Y[5],it=(Y[8]-1)/Y[0],pt=(nt[8]+1)/nt[0],At=St*it,Bt=St*pt,Mt=X/(-it+pt),_t=Mt*-it;N.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(_t),z.translateZ(Mt),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert();let Nt=St+Mt,L=Rt+Mt,A=At-_t,st=Bt+(X-_t),gt=R*Rt/L*Nt,Pt=ct*Rt/L*Nt;z.projectionMatrix.makePerspective(A,st,gt,Pt,Nt,L),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}function bt(z,N){N===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(N.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(r===null)return;g.texture!==null&&(z.near=g.depthNear,z.far=g.depthFar),M.near=j.near=U.near=z.near,M.far=j.far=U.far=z.far,(I!==M.near||dt!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,dt=M.far,U.near=I,U.far=dt,j.near=I,j.far=dt,U.updateProjectionMatrix(),j.updateProjectionMatrix(),z.updateProjectionMatrix());let N=z.parent,et=M.cameras;bt(M,N);for(let X=0;X<et.length;X++)bt(et[X],N);et.length===2?Ct(M,U,j):M.projectionMatrix.copy(U.projectionMatrix),Ut(z,M,N)};function Ut(z,N,et){et===null?z.matrix.copy(N.matrixWorld):(z.matrix.copy(et.matrixWorld),z.matrix.invert(),z.matrix.multiply(N.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(N.projectionMatrix),z.projectionMatrixInverse.copy(N.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=nu*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(z){l=z,d!==null&&(d.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.hasDepthSensing=function(){return g.texture!==null};let Dt=null;function Z(z,N){if(u=N.getViewerPose(c||o),x=N,u!==null){let et=u.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let X=!1;et.length!==M.cameras.length&&(M.cameras.length=0,X=!0);for(let nt=0;nt<et.length;nt++){let St=et[nt],Rt=null;if(p!==null)Rt=p.getViewport(St);else{let ct=f.getViewSubImage(d,St);Rt=ct.viewport,nt===0&&(t.setRenderTargetTextures(S,ct.colorTexture,d.ignoreDepthValues?void 0:ct.depthStencilTexture),t.setRenderTarget(S))}let R=Q[nt];R===void 0&&(R=new On,R.layers.enable(nt),R.viewport=new $e,Q[nt]=R),R.matrix.fromArray(St.transform.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale),R.projectionMatrix.fromArray(St.projectionMatrix),R.projectionMatrixInverse.copy(R.projectionMatrix).invert(),R.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),nt===0&&(M.matrix.copy(R.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),X===!0&&M.cameras.push(R)}let Y=r.enabledFeatures;if(Y&&Y.includes("depth-sensing")){let nt=f.getDepthInformation(et[0]);nt&&nt.isValid&&nt.texture&&g.init(t,nt,r.renderState)}}for(let et=0;et<v.length;et++){let X=C[et],Y=v[et];X!==null&&Y!==void 0&&Y.update(X,N,c||o)}g.render(t,M),Dt&&Dt(z,N),N.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:N}),x=null}let lt=new Hd;lt.setAnimationLoop(Z),this.setAnimationLoop=function(z){Dt=z},this.dispose=function(){}}},Zs=new $n,sg=new De;function rg(n,t){function e(m,y){m.matrixAutoUpdate===!0&&m.updateMatrix(),y.value.copy(m.matrix)}function i(m,y){y.color.getRGB(m.fogColor.value,Gd(n)),y.isFog?(m.fogNear.value=y.near,m.fogFar.value=y.far):y.isFogExp2&&(m.fogDensity.value=y.density)}function r(m,y,S,v,C){y.isMeshBasicMaterial||y.isMeshLambertMaterial?s(m,y):y.isMeshToonMaterial?(s(m,y),f(m,y)):y.isMeshPhongMaterial?(s(m,y),u(m,y)):y.isMeshStandardMaterial?(s(m,y),d(m,y),y.isMeshPhysicalMaterial&&p(m,y,C)):y.isMeshMatcapMaterial?(s(m,y),x(m,y)):y.isMeshDepthMaterial?s(m,y):y.isMeshDistanceMaterial?(s(m,y),g(m,y)):y.isMeshNormalMaterial?s(m,y):y.isLineBasicMaterial?(o(m,y),y.isLineDashedMaterial&&a(m,y)):y.isPointsMaterial?l(m,y,S,v):y.isSpriteMaterial?c(m,y):y.isShadowMaterial?(m.color.value.copy(y.color),m.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function s(m,y){m.opacity.value=y.opacity,y.color&&m.diffuse.value.copy(y.color),y.emissive&&m.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(m.map.value=y.map,e(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.bumpMap&&(m.bumpMap.value=y.bumpMap,e(y.bumpMap,m.bumpMapTransform),m.bumpScale.value=y.bumpScale,y.side===Fn&&(m.bumpScale.value*=-1)),y.normalMap&&(m.normalMap.value=y.normalMap,e(y.normalMap,m.normalMapTransform),m.normalScale.value.copy(y.normalScale),y.side===Fn&&m.normalScale.value.negate()),y.displacementMap&&(m.displacementMap.value=y.displacementMap,e(y.displacementMap,m.displacementMapTransform),m.displacementScale.value=y.displacementScale,m.displacementBias.value=y.displacementBias),y.emissiveMap&&(m.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,m.emissiveMapTransform)),y.specularMap&&(m.specularMap.value=y.specularMap,e(y.specularMap,m.specularMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest);let S=t.get(y),v=S.envMap,C=S.envMapRotation;if(v&&(m.envMap.value=v,Zs.copy(C),Zs.x*=-1,Zs.y*=-1,Zs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Zs.y*=-1,Zs.z*=-1),m.envMapRotation.value.setFromMatrix4(sg.makeRotationFromEuler(Zs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=y.reflectivity,m.ior.value=y.ior,m.refractionRatio.value=y.refractionRatio),y.lightMap){m.lightMap.value=y.lightMap;let P=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=y.lightMapIntensity*P,e(y.lightMap,m.lightMapTransform)}y.aoMap&&(m.aoMap.value=y.aoMap,m.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,m.aoMapTransform))}function o(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,y.map&&(m.map.value=y.map,e(y.map,m.mapTransform))}function a(m,y){m.dashSize.value=y.dashSize,m.totalSize.value=y.dashSize+y.gapSize,m.scale.value=y.scale}function l(m,y,S,v){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.size.value=y.size*S,m.scale.value=v*.5,y.map&&(m.map.value=y.map,e(y.map,m.uvTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function c(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.rotation.value=y.rotation,y.map&&(m.map.value=y.map,e(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,e(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function u(m,y){m.specular.value.copy(y.specular),m.shininess.value=Math.max(y.shininess,1e-4)}function f(m,y){y.gradientMap&&(m.gradientMap.value=y.gradientMap)}function d(m,y){m.metalness.value=y.metalness,y.metalnessMap&&(m.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,m.metalnessMapTransform)),m.roughness.value=y.roughness,y.roughnessMap&&(m.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,m.roughnessMapTransform)),t.get(y).envMap&&(m.envMapIntensity.value=y.envMapIntensity)}function p(m,y,S){m.ior.value=y.ior,y.sheen>0&&(m.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),m.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(m.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,m.sheenColorMapTransform)),y.sheenRoughnessMap&&(m.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,m.sheenRoughnessMapTransform))),y.clearcoat>0&&(m.clearcoat.value=y.clearcoat,m.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(m.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,m.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(m.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Fn&&m.clearcoatNormalScale.value.negate())),y.iridescence>0&&(m.iridescence.value=y.iridescence,m.iridescenceIOR.value=y.iridescenceIOR,m.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(m.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,m.iridescenceMapTransform)),y.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),y.transmission>0&&(m.transmission.value=y.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),y.transmissionMap&&(m.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,m.transmissionMapTransform)),m.thickness.value=y.thickness,y.thicknessMap&&(m.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=y.attenuationDistance,m.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(m.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(m.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=y.specularIntensity,m.specularColor.value.copy(y.specularColor),y.specularColorMap&&(m.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,m.specularColorMapTransform)),y.specularIntensityMap&&(m.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,y){y.matcap&&(m.matcap.value=y.matcap)}function g(m,y){let S=t.get(y).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function og(n,t,e,i){let r={},s={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(S,v){let C=v.program;i.uniformBlockBinding(S,C)}function c(S,v){let C=r[S.id];C===void 0&&(x(S),C=u(S),r[S.id]=C,S.addEventListener("dispose",m));let P=v.program;i.updateUBOMapping(S,P);let T=t.render.frame;s[S.id]!==T&&(d(S),s[S.id]=T)}function u(S){let v=f();S.__bindingPointIndex=v;let C=n.createBuffer(),P=S.__size,T=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,P,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,C),C}function f(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let v=r[S.id],C=S.uniforms,P=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,U=C.length;T<U;T++){let j=Array.isArray(C[T])?C[T]:[C[T]];for(let Q=0,M=j.length;Q<M;Q++){let I=j[Q];if(p(I,T,Q,P)===!0){let dt=I.__offset,Tt=Array.isArray(I.value)?I.value:[I.value],K=0;for(let xt=0;xt<Tt.length;xt++){let ut=Tt[xt],Et=g(ut);typeof ut=="number"||typeof ut=="boolean"?(I.__data[0]=ut,n.bufferSubData(n.UNIFORM_BUFFER,dt+K,I.__data)):ut.isMatrix3?(I.__data[0]=ut.elements[0],I.__data[1]=ut.elements[1],I.__data[2]=ut.elements[2],I.__data[3]=0,I.__data[4]=ut.elements[3],I.__data[5]=ut.elements[4],I.__data[6]=ut.elements[5],I.__data[7]=0,I.__data[8]=ut.elements[6],I.__data[9]=ut.elements[7],I.__data[10]=ut.elements[8],I.__data[11]=0):(ut.toArray(I.__data,K),K+=Et.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,dt,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(S,v,C,P){let T=S.value,U=v+"_"+C;if(P[U]===void 0)return typeof T=="number"||typeof T=="boolean"?P[U]=T:P[U]=T.clone(),!0;{let j=P[U];if(typeof T=="number"||typeof T=="boolean"){if(j!==T)return P[U]=T,!0}else if(j.equals(T)===!1)return j.copy(T),!0}return!1}function x(S){let v=S.uniforms,C=0,P=16;for(let U=0,j=v.length;U<j;U++){let Q=Array.isArray(v[U])?v[U]:[v[U]];for(let M=0,I=Q.length;M<I;M++){let dt=Q[M],Tt=Array.isArray(dt.value)?dt.value:[dt.value];for(let K=0,xt=Tt.length;K<xt;K++){let ut=Tt[K],Et=g(ut),Ct=C%P;Ct!==0&&P-Ct<Et.boundary&&(C+=P-Ct),dt.__data=new Float32Array(Et.storage/Float32Array.BYTES_PER_ELEMENT),dt.__offset=C,C+=Et.storage}}}let T=C%P;return T>0&&(C+=P-T),S.__size=C,S.__cache={},this}function g(S){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function m(S){let v=S.target;v.removeEventListener("dispose",m);let C=o.indexOf(v.__bindingPointIndex);o.splice(C,1),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function y(){for(let S in r)n.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:l,update:c,dispose:y}}var Uo=class{constructor(t={}){let{canvas:e=u0(),context:i=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,y=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this._useLegacyLights=!1,this.toneMapping=Vi,this.toneMappingExposure=1;let v=this,C=!1,P=0,T=0,U=null,j=-1,Q=null,M=new $e,I=new $e,dt=null,Tt=new Te(0),K=0,xt=e.width,ut=e.height,Et=1,Ct=null,bt=null,Ut=new $e(0,0,xt,ut),Dt=new $e(0,0,xt,ut),Z=!1,lt=new Bo,z=!1,N=!1,et=null,X=new De,Y=new Lt,nt=new W,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Rt(){return U===null?Et:1}let R=i;function ct(D,rt){for(let ht=0;ht<D.length;ht++){let at=D[ht],wt=e.getContext(at,rt);if(wt!==null)return wt}return null}try{let D={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r162"),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",q,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),R===null){let rt=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&rt.shift(),R=ct(rt,D),R===null)throw ct(rt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&R instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),R.getShaderPrecisionFormat===void 0&&(R.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let it,pt,At,Bt,Mt,_t,Nt,L,A,st,gt,Pt,It,he,se,Gt,qt,fe,kt,nn,re,oe,Ht,Qt;function ee(){it=new bx(R),pt=new yx(R,it,t),it.init(pt),oe=new tg(R,it,pt),At=new jw(R,it,pt),Bt=new Mx(R),Mt=new kw,_t=new Qw(R,it,At,Mt,pt,oe,Bt),Nt=new wx(v),L=new _x(v),A=new P0(R,pt),Ht=new px(R,it,A,pt),st=new Ax(R,A,Bt,Ht),gt=new Rx(R,st,A,Bt),kt=new Cx(R,pt,_t),Gt=new xx(Mt),Pt=new Fw(v,Nt,L,it,pt,Ht,Gt),It=new rg(v,Mt),he=new Hw,se=new Zw(it,pt),fe=new dx(v,Nt,L,At,gt,d,l),qt=new $w(v,gt,pt),Qt=new og(R,Bt,pt,At),nn=new mx(R,it,Bt,pt),re=new Sx(R,it,Bt,pt),Bt.programs=Pt.programs,v.capabilities=pt,v.extensions=it,v.properties=Mt,v.renderLists=he,v.shadowMap=qt,v.state=At,v.info=Bt}ee();let Zt=new wu(v,R);this.xr=Zt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let D=it.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=it.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(D){D!==void 0&&(Et=D,this.setSize(xt,ut,!1))},this.getSize=function(D){return D.set(xt,ut)},this.setSize=function(D,rt,ht=!0){if(Zt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}xt=D,ut=rt,e.width=Math.floor(D*Et),e.height=Math.floor(rt*Et),ht===!0&&(e.style.width=D+"px",e.style.height=rt+"px"),this.setViewport(0,0,D,rt)},this.getDrawingBufferSize=function(D){return D.set(xt*Et,ut*Et).floor()},this.setDrawingBufferSize=function(D,rt,ht){xt=D,ut=rt,Et=ht,e.width=Math.floor(D*ht),e.height=Math.floor(rt*ht),this.setViewport(0,0,D,rt)},this.getCurrentViewport=function(D){return D.copy(M)},this.getViewport=function(D){return D.copy(Ut)},this.setViewport=function(D,rt,ht,at){D.isVector4?Ut.set(D.x,D.y,D.z,D.w):Ut.set(D,rt,ht,at),At.viewport(M.copy(Ut).multiplyScalar(Et).round())},this.getScissor=function(D){return D.copy(Dt)},this.setScissor=function(D,rt,ht,at){D.isVector4?Dt.set(D.x,D.y,D.z,D.w):Dt.set(D,rt,ht,at),At.scissor(I.copy(Dt).multiplyScalar(Et).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(D){At.setScissorTest(Z=D)},this.setOpaqueSort=function(D){Ct=D},this.setTransparentSort=function(D){bt=D},this.getClearColor=function(D){return D.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor.apply(fe,arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha.apply(fe,arguments)},this.clear=function(D=!0,rt=!0,ht=!0){let at=0;if(D){let wt=!1;if(U!==null){let Kt=U.texture.format;wt=Kt===Bd||Kt===Dd||Kt===Ld}if(wt){let Kt=U.texture.type,Yt=Kt===Cs||Kt===Ts||Kt===qu||Kt===tr||Kt===zd||Kt===Pd,te=fe.getClearColor(),ce=fe.getClearAlpha(),ve=te.r,le=te.g,de=te.b;Yt?(p[0]=ve,p[1]=le,p[2]=de,p[3]=ce,R.clearBufferuiv(R.COLOR,0,p)):(x[0]=ve,x[1]=le,x[2]=de,x[3]=ce,R.clearBufferiv(R.COLOR,0,x))}else at|=R.COLOR_BUFFER_BIT}rt&&(at|=R.DEPTH_BUFFER_BIT),ht&&(at|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",q,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),he.dispose(),se.dispose(),Mt.dispose(),Nt.dispose(),L.dispose(),gt.dispose(),Ht.dispose(),Qt.dispose(),Pt.dispose(),Zt.dispose(),Zt.removeEventListener("sessionstart",Pn),Zt.removeEventListener("sessionend",ke),et&&(et.dispose(),et=null),wn.stop()};function jt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function q(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let D=Bt.autoReset,rt=qt.enabled,ht=qt.autoUpdate,at=qt.needsUpdate,wt=qt.type;ee(),Bt.autoReset=D,qt.enabled=rt,qt.autoUpdate=ht,qt.needsUpdate=at,qt.type=wt}function Ft(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ft(D){let rt=D.target;rt.removeEventListener("dispose",ft),zt(rt)}function zt(D){Vt(D),Mt.remove(D)}function Vt(D){let rt=Mt.get(D).programs;rt!==void 0&&(rt.forEach(function(ht){Pt.releaseProgram(ht)}),D.isShaderMaterial&&Pt.releaseShaderCache(D))}this.renderBufferDirect=function(D,rt,ht,at,wt,Kt){rt===null&&(rt=St);let Yt=wt.isMesh&&wt.matrixWorld.determinant()<0,te=Gs(D,rt,ht,at,wt);At.setMaterial(at,Yt);let ce=ht.index,ve=1;if(at.wireframe===!0){if(ce=st.getWireframeAttribute(ht),ce===void 0)return;ve=2}let le=ht.drawRange,de=ht.attributes.position,Ge=le.start*ve,Hn=(le.start+le.count)*ve;Kt!==null&&(Ge=Math.max(Ge,Kt.start*ve),Hn=Math.min(Hn,(Kt.start+Kt.count)*ve)),ce!==null?(Ge=Math.max(Ge,0),Hn=Math.min(Hn,ce.count)):de!=null&&(Ge=Math.max(Ge,0),Hn=Math.min(Hn,de.count));let dn=Hn-Ge;if(dn<0||dn===1/0)return;Ht.setup(wt,at,te,ht,ce);let Ei,qe=nn;if(ce!==null&&(Ei=A.get(ce),qe=re,qe.setIndex(Ei)),wt.isMesh)at.wireframe===!0?(At.setLineWidth(at.wireframeLinewidth*Rt()),qe.setMode(R.LINES)):qe.setMode(R.TRIANGLES);else if(wt.isLine){let ye=at.linewidth;ye===void 0&&(ye=1),At.setLineWidth(ye*Rt()),wt.isLineSegments?qe.setMode(R.LINES):wt.isLineLoop?qe.setMode(R.LINE_LOOP):qe.setMode(R.LINE_STRIP)}else wt.isPoints?qe.setMode(R.POINTS):wt.isSprite&&qe.setMode(R.TRIANGLES);if(wt.isBatchedMesh)qe.renderMultiDraw(wt._multiDrawStarts,wt._multiDrawCounts,wt._multiDrawCount);else if(wt.isInstancedMesh)qe.renderInstances(Ge,dn,wt.count);else if(ht.isInstancedBufferGeometry){let ye=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,xo=Math.min(ht.instanceCount,ye);qe.renderInstances(Ge,dn,xo)}else qe.render(Ge,dn)};function _e(D,rt,ht){D.transparent===!0&&D.side===gn&&D.forceSinglePass===!1?(D.side=Fn,D.needsUpdate=!0,ie(D,rt,ht),D.side=zs,D.needsUpdate=!0,ie(D,rt,ht),D.side=gn):ie(D,rt,ht)}this.compile=function(D,rt,ht=null){ht===null&&(ht=D),m=se.get(ht),m.init(),S.push(m),ht.traverseVisible(function(wt){wt.isLight&&wt.layers.test(rt.layers)&&(m.pushLight(wt),wt.castShadow&&m.pushShadow(wt))}),D!==ht&&D.traverseVisible(function(wt){wt.isLight&&wt.layers.test(rt.layers)&&(m.pushLight(wt),wt.castShadow&&m.pushShadow(wt))}),m.setupLights(v._useLegacyLights);let at=new Set;return D.traverse(function(wt){let Kt=wt.material;if(Kt)if(Array.isArray(Kt))for(let Yt=0;Yt<Kt.length;Yt++){let te=Kt[Yt];_e(te,ht,wt),at.add(te)}else _e(Kt,ht,wt),at.add(Kt)}),S.pop(),m=null,at},this.compileAsync=function(D,rt,ht=null){let at=this.compile(D,rt,ht);return new Promise(wt=>{function Kt(){if(at.forEach(function(Yt){Mt.get(Yt).currentProgram.isReady()&&at.delete(Yt)}),at.size===0){wt(D);return}setTimeout(Kt,10)}it.get("KHR_parallel_shader_compile")!==null?Kt():setTimeout(Kt,10)})};let Fe=null;function fn(D){Fe&&Fe(D)}function Pn(){wn.stop()}function ke(){wn.start()}let wn=new Hd;wn.setAnimationLoop(fn),typeof self<"u"&&wn.setContext(self),this.setAnimationLoop=function(D){Fe=D,Zt.setAnimationLoop(D),D===null?wn.stop():wn.start()},Zt.addEventListener("sessionstart",Pn),Zt.addEventListener("sessionend",ke),this.render=function(D,rt){if(rt!==void 0&&rt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),rt.parent===null&&rt.matrixWorldAutoUpdate===!0&&rt.updateMatrixWorld(),Zt.enabled===!0&&Zt.isPresenting===!0&&(Zt.cameraAutoUpdate===!0&&Zt.updateCamera(rt),rt=Zt.getCamera()),D.isScene===!0&&D.onBeforeRender(v,D,rt,U),m=se.get(D,S.length),m.init(),S.push(m),X.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),lt.setFromProjectionMatrix(X),N=this.localClippingEnabled,z=Gt.init(this.clippingPlanes,N),g=he.get(D,y.length),g.init(),y.push(g),Jn(D,rt,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Ct,bt),this.info.render.frame++,z===!0&&Gt.beginShadows();let ht=m.state.shadowsArray;if(qt.render(ht,D,rt),z===!0&&Gt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Zt.enabled===!1||Zt.isPresenting===!1||Zt.hasDepthSensing()===!1)&&fe.render(g,D),m.setupLights(v._useLegacyLights),rt.isArrayCamera){let at=rt.cameras;for(let wt=0,Kt=at.length;wt<Kt;wt++){let Yt=at[wt];fi(g,D,Yt,Yt.viewport)}}else fi(g,D,rt);U!==null&&(_t.updateMultisampleRenderTarget(U),_t.updateRenderTargetMipmap(U)),D.isScene===!0&&D.onAfterRender(v,D,rt),Ht.resetDefaultState(),j=-1,Q=null,S.pop(),S.length>0?m=S[S.length-1]:m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Jn(D,rt,ht,at){if(D.visible===!1)return;if(D.layers.test(rt.layers)){if(D.isGroup)ht=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(rt);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||lt.intersectsSprite(D)){at&&nt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(X);let Yt=gt.update(D),te=D.material;te.visible&&g.push(D,Yt,te,ht,nt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||lt.intersectsObject(D))){let Yt=gt.update(D),te=D.material;if(at&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),nt.copy(D.boundingSphere.center)):(Yt.boundingSphere===null&&Yt.computeBoundingSphere(),nt.copy(Yt.boundingSphere.center)),nt.applyMatrix4(D.matrixWorld).applyMatrix4(X)),Array.isArray(te)){let ce=Yt.groups;for(let ve=0,le=ce.length;ve<le;ve++){let de=ce[ve],Ge=te[de.materialIndex];Ge&&Ge.visible&&g.push(D,Yt,Ge,ht,nt.z,de)}}else te.visible&&g.push(D,Yt,te,ht,nt.z,null)}}let Kt=D.children;for(let Yt=0,te=Kt.length;Yt<te;Yt++)Jn(Kt[Yt],rt,ht,at)}function fi(D,rt,ht,at){let wt=D.opaque,Kt=D.transmissive,Yt=D.transparent;m.setupLightsView(ht),z===!0&&Gt.setGlobalState(v.clippingPlanes,ht),Kt.length>0&&Fi(wt,Kt,rt,ht),at&&At.viewport(M.copy(at)),wt.length>0&&Mi(wt,rt,ht),Kt.length>0&&Mi(Kt,rt,ht),Yt.length>0&&Mi(Yt,rt,ht),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Fi(D,rt,ht,at){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;let Kt=pt.isWebGL2;et===null&&(et=new is(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")?Lo:Cs,minFilter:js,samples:Kt?4:0})),v.getDrawingBufferSize(Y),Kt?et.setSize(Y.x,Y.y):et.setSize(iu(Y.x),iu(Y.y));let Yt=v.getRenderTarget();v.setRenderTarget(et),v.getClearColor(Tt),K=v.getClearAlpha(),K<1&&v.setClearColor(16777215,.5),v.clear();let te=v.toneMapping;v.toneMapping=Vi,Mi(D,ht,at),_t.updateMultisampleRenderTarget(et),_t.updateRenderTargetMipmap(et);let ce=!1;for(let ve=0,le=rt.length;ve<le;ve++){let de=rt[ve],Ge=de.object,Hn=de.geometry,dn=de.material,Ei=de.group;if(dn.side===gn&&Ge.layers.test(at.layers)){let qe=dn.side;dn.side=Fn,dn.needsUpdate=!0,Ti(Ge,ht,at,Hn,dn,Ei),dn.side=qe,dn.needsUpdate=!0,ce=!0}}ce===!0&&(_t.updateMultisampleRenderTarget(et),_t.updateRenderTargetMipmap(et)),v.setRenderTarget(Yt),v.setClearColor(Tt,K),v.toneMapping=te}function Mi(D,rt,ht){let at=rt.isScene===!0?rt.overrideMaterial:null;for(let wt=0,Kt=D.length;wt<Kt;wt++){let Yt=D[wt],te=Yt.object,ce=Yt.geometry,ve=at===null?Yt.material:at,le=Yt.group;te.layers.test(ht.layers)&&Ti(te,rt,ht,ce,ve,le)}}function Ti(D,rt,ht,at,wt,Kt){D.onBeforeRender(v,rt,ht,at,wt,Kt),D.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),wt.onBeforeRender(v,rt,ht,at,D,Kt),wt.transparent===!0&&wt.side===gn&&wt.forceSinglePass===!1?(wt.side=Fn,wt.needsUpdate=!0,v.renderBufferDirect(ht,rt,at,wt,D,Kt),wt.side=zs,wt.needsUpdate=!0,v.renderBufferDirect(ht,rt,at,wt,D,Kt),wt.side=gn):v.renderBufferDirect(ht,rt,at,wt,D,Kt),D.onAfterRender(v,rt,ht,at,wt,Kt)}function ie(D,rt,ht){rt.isScene!==!0&&(rt=St);let at=Mt.get(D),wt=m.state.lights,Kt=m.state.shadowsArray,Yt=wt.state.version,te=Pt.getParameters(D,wt.state,Kt,rt,ht),ce=Pt.getProgramCacheKey(te),ve=at.programs;at.environment=D.isMeshStandardMaterial?rt.environment:null,at.fog=rt.fog,at.envMap=(D.isMeshStandardMaterial?L:Nt).get(D.envMap||at.environment),at.envMapRotation=at.environment!==null&&D.envMap===null?rt.environmentRotation:D.envMapRotation,ve===void 0&&(D.addEventListener("dispose",ft),ve=new Map,at.programs=ve);let le=ve.get(ce);if(le!==void 0){if(at.currentProgram===le&&at.lightsStateVersion===Yt)return ge(D,te),le}else te.uniforms=Pt.getUniforms(D),D.onBuild(ht,te,v),D.onBeforeCompile(te,v),le=Pt.acquireProgram(te,ce),ve.set(ce,le),at.uniforms=te.uniforms;let de=at.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(de.clippingPlanes=Gt.uniform),ge(D,te),at.needsLights=cc(D),at.lightsStateVersion=Yt,at.needsLights&&(de.ambientLightColor.value=wt.state.ambient,de.lightProbe.value=wt.state.probe,de.directionalLights.value=wt.state.directional,de.directionalLightShadows.value=wt.state.directionalShadow,de.spotLights.value=wt.state.spot,de.spotLightShadows.value=wt.state.spotShadow,de.rectAreaLights.value=wt.state.rectArea,de.ltc_1.value=wt.state.rectAreaLTC1,de.ltc_2.value=wt.state.rectAreaLTC2,de.pointLights.value=wt.state.point,de.pointLightShadows.value=wt.state.pointShadow,de.hemisphereLights.value=wt.state.hemi,de.directionalShadowMap.value=wt.state.directionalShadowMap,de.directionalShadowMatrix.value=wt.state.directionalShadowMatrix,de.spotShadowMap.value=wt.state.spotShadowMap,de.spotLightMatrix.value=wt.state.spotLightMatrix,de.spotLightMap.value=wt.state.spotLightMap,de.pointShadowMap.value=wt.state.pointShadowMap,de.pointShadowMatrix.value=wt.state.pointShadowMatrix),at.currentProgram=le,at.uniformsList=null,le}function we(D){if(D.uniformsList===null){let rt=D.currentProgram.getUniforms();D.uniformsList=Xr.seqWithValue(rt.seq,D.uniforms)}return D.uniformsList}function ge(D,rt){let ht=Mt.get(D);ht.outputColorSpace=rt.outputColorSpace,ht.batching=rt.batching,ht.instancing=rt.instancing,ht.instancingColor=rt.instancingColor,ht.instancingMorph=rt.instancingMorph,ht.skinning=rt.skinning,ht.morphTargets=rt.morphTargets,ht.morphNormals=rt.morphNormals,ht.morphColors=rt.morphColors,ht.morphTargetsCount=rt.morphTargetsCount,ht.numClippingPlanes=rt.numClippingPlanes,ht.numIntersection=rt.numClipIntersection,ht.vertexAlphas=rt.vertexAlphas,ht.vertexTangents=rt.vertexTangents,ht.toneMapping=rt.toneMapping}function Gs(D,rt,ht,at,wt){rt.isScene!==!0&&(rt=St),_t.resetTextureUnits();let Kt=rt.fog,Yt=at.isMeshStandardMaterial?rt.environment:null,te=U===null?v.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ds,ce=(at.isMeshStandardMaterial?L:Nt).get(at.envMap||Yt),ve=at.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,le=!!ht.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),de=!!ht.morphAttributes.position,Ge=!!ht.morphAttributes.normal,Hn=!!ht.morphAttributes.color,dn=Vi;at.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(dn=v.toneMapping);let Ei=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,qe=Ei!==void 0?Ei.length:0,ye=Mt.get(at),xo=m.state.lights;if(z===!0&&(N===!0||D!==Q)){let k=D===Q&&at.id===j;Gt.setState(at,D,k)}let Re=!1;at.version===ye.__version?(ye.needsLights&&ye.lightsStateVersion!==xo.state.version||ye.outputColorSpace!==te||wt.isBatchedMesh&&ye.batching===!1||!wt.isBatchedMesh&&ye.batching===!0||wt.isInstancedMesh&&ye.instancing===!1||!wt.isInstancedMesh&&ye.instancing===!0||wt.isSkinnedMesh&&ye.skinning===!1||!wt.isSkinnedMesh&&ye.skinning===!0||wt.isInstancedMesh&&ye.instancingColor===!0&&wt.instanceColor===null||wt.isInstancedMesh&&ye.instancingColor===!1&&wt.instanceColor!==null||wt.isInstancedMesh&&ye.instancingMorph===!0&&wt.morphTexture===null||wt.isInstancedMesh&&ye.instancingMorph===!1&&wt.morphTexture!==null||ye.envMap!==ce||at.fog===!0&&ye.fog!==Kt||ye.numClippingPlanes!==void 0&&(ye.numClippingPlanes!==Gt.numPlanes||ye.numIntersection!==Gt.numIntersection)||ye.vertexAlphas!==ve||ye.vertexTangents!==le||ye.morphTargets!==de||ye.morphNormals!==Ge||ye.morphColors!==Hn||ye.toneMapping!==dn||pt.isWebGL2===!0&&ye.morphTargetsCount!==qe)&&(Re=!0):(Re=!0,ye.__version=at.version);let h=ye.currentProgram;Re===!0&&(h=ie(at,rt,wt));let w=!1,b=!1,E=!1,_=h.getUniforms(),B=ye.uniforms;if(At.useProgram(h.program)&&(w=!0,b=!0,E=!0),at.id!==j&&(j=at.id,b=!0),w||Q!==D){_.setValue(R,"projectionMatrix",D.projectionMatrix),_.setValue(R,"viewMatrix",D.matrixWorldInverse);let k=_.map.cameraPosition;k!==void 0&&k.setValue(R,nt.setFromMatrixPosition(D.matrixWorld)),pt.logarithmicDepthBuffer&&_.setValue(R,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&_.setValue(R,"isOrthographic",D.isOrthographicCamera===!0),Q!==D&&(Q=D,b=!0,E=!0)}if(wt.isSkinnedMesh){_.setOptional(R,wt,"bindMatrix"),_.setOptional(R,wt,"bindMatrixInverse");let k=wt.skeleton;k&&(pt.floatVertexTextures?(k.boneTexture===null&&k.computeBoneTexture(),_.setValue(R,"boneTexture",k.boneTexture,_t)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}wt.isBatchedMesh&&(_.setOptional(R,wt,"batchingTexture"),_.setValue(R,"batchingTexture",wt._matricesTexture,_t));let O=ht.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0&&pt.isWebGL2===!0)&&kt.update(wt,ht,h),(b||ye.receiveShadow!==wt.receiveShadow)&&(ye.receiveShadow=wt.receiveShadow,_.setValue(R,"receiveShadow",wt.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(B.envMap.value=ce,B.flipEnvMap.value=ce.isCubeTexture&&ce.isRenderTargetTexture===!1?-1:1),b&&(_.setValue(R,"toneMappingExposure",v.toneMappingExposure),ye.needsLights&&sn(B,E),Kt&&at.fog===!0&&It.refreshFogUniforms(B,Kt),It.refreshMaterialUniforms(B,at,Et,ut,et),Xr.upload(R,we(ye),B,_t)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Xr.upload(R,we(ye),B,_t),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&_.setValue(R,"center",wt.center),_.setValue(R,"modelViewMatrix",wt.modelViewMatrix),_.setValue(R,"normalMatrix",wt.normalMatrix),_.setValue(R,"modelMatrix",wt.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){let k=at.uniformsGroups;for(let $=0,tt=k.length;$<tt;$++)if(pt.isWebGL2){let G=k[$];Qt.update(G,h),Qt.bind(G,h)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return h}function sn(D,rt){D.ambientLightColor.needsUpdate=rt,D.lightProbe.needsUpdate=rt,D.directionalLights.needsUpdate=rt,D.directionalLightShadows.needsUpdate=rt,D.pointLights.needsUpdate=rt,D.pointLightShadows.needsUpdate=rt,D.spotLights.needsUpdate=rt,D.spotLightShadows.needsUpdate=rt,D.rectAreaLights.needsUpdate=rt,D.hemisphereLights.needsUpdate=rt}function cc(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(D,rt,ht){Mt.get(D.texture).__webglTexture=rt,Mt.get(D.depthTexture).__webglTexture=ht;let at=Mt.get(D);at.__hasExternalTextures=!0,at.__autoAllocateDepthBuffer=ht===void 0,at.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),at.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,rt){let ht=Mt.get(D);ht.__webglFramebuffer=rt,ht.__useDefaultFramebuffer=rt===void 0},this.setRenderTarget=function(D,rt=0,ht=0){U=D,P=rt,T=ht;let at=!0,wt=null,Kt=!1,Yt=!1;if(D){let ce=Mt.get(D);ce.__useDefaultFramebuffer!==void 0?(At.bindFramebuffer(R.FRAMEBUFFER,null),at=!1):ce.__webglFramebuffer===void 0?_t.setupRenderTarget(D):ce.__hasExternalTextures&&_t.rebindTextures(D,Mt.get(D.texture).__webglTexture,Mt.get(D.depthTexture).__webglTexture);let ve=D.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(Yt=!0);let le=Mt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(le[rt])?wt=le[rt][ht]:wt=le[rt],Kt=!0):pt.isWebGL2&&D.samples>0&&_t.useMultisampledRTT(D)===!1?wt=Mt.get(D).__webglMultisampledFramebuffer:Array.isArray(le)?wt=le[ht]:wt=le,M.copy(D.viewport),I.copy(D.scissor),dt=D.scissorTest}else M.copy(Ut).multiplyScalar(Et).floor(),I.copy(Dt).multiplyScalar(Et).floor(),dt=Z;if(At.bindFramebuffer(R.FRAMEBUFFER,wt)&&pt.drawBuffers&&at&&At.drawBuffers(D,wt),At.viewport(M),At.scissor(I),At.setScissorTest(dt),Kt){let ce=Mt.get(D.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ce.__webglTexture,ht)}else if(Yt){let ce=Mt.get(D.texture),ve=rt||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,ce.__webglTexture,ht||0,ve)}j=-1},this.readRenderTargetPixels=function(D,rt,ht,at,wt,Kt,Yt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let te=Mt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Yt!==void 0&&(te=te[Yt]),te){At.bindFramebuffer(R.FRAMEBUFFER,te);try{let ce=D.texture,ve=ce.format,le=ce.type;if(ve!==Pi&&oe.convert(ve)!==R.getParameter(R.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let de=le===Lo&&(it.has("EXT_color_buffer_half_float")||pt.isWebGL2&&it.has("EXT_color_buffer_float"));if(le!==Cs&&oe.convert(le)!==R.getParameter(R.IMPLEMENTATION_COLOR_READ_TYPE)&&!(le===Gi&&(pt.isWebGL2||it.has("OES_texture_float")||it.has("WEBGL_color_buffer_float")))&&!de){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}rt>=0&&rt<=D.width-at&&ht>=0&&ht<=D.height-wt&&R.readPixels(rt,ht,at,wt,oe.convert(ve),oe.convert(le),Kt)}finally{let ce=U!==null?Mt.get(U).__webglFramebuffer:null;At.bindFramebuffer(R.FRAMEBUFFER,ce)}}},this.copyFramebufferToTexture=function(D,rt,ht=0){let at=Math.pow(2,-ht),wt=Math.floor(rt.image.width*at),Kt=Math.floor(rt.image.height*at);_t.setTexture2D(rt,0),R.copyTexSubImage2D(R.TEXTURE_2D,ht,0,0,D.x,D.y,wt,Kt),At.unbindTexture()},this.copyTextureToTexture=function(D,rt,ht,at=0){let wt=rt.image.width,Kt=rt.image.height,Yt=oe.convert(ht.format),te=oe.convert(ht.type);_t.setTexture2D(ht,0),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,ht.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ht.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,ht.unpackAlignment),rt.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,at,D.x,D.y,wt,Kt,Yt,te,rt.image.data):rt.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,at,D.x,D.y,rt.mipmaps[0].width,rt.mipmaps[0].height,Yt,rt.mipmaps[0].data):R.texSubImage2D(R.TEXTURE_2D,at,D.x,D.y,Yt,te,rt.image),at===0&&ht.generateMipmaps&&R.generateMipmap(R.TEXTURE_2D),At.unbindTexture()},this.copyTextureToTexture3D=function(D,rt,ht,at,wt=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Kt=Math.round(D.max.x-D.min.x),Yt=Math.round(D.max.y-D.min.y),te=D.max.z-D.min.z+1,ce=oe.convert(at.format),ve=oe.convert(at.type),le;if(at.isData3DTexture)_t.setTexture3D(at,0),le=R.TEXTURE_3D;else if(at.isDataArrayTexture||at.isCompressedArrayTexture)_t.setTexture2DArray(at,0),le=R.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,at.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,at.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,at.unpackAlignment);let de=R.getParameter(R.UNPACK_ROW_LENGTH),Ge=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Hn=R.getParameter(R.UNPACK_SKIP_PIXELS),dn=R.getParameter(R.UNPACK_SKIP_ROWS),Ei=R.getParameter(R.UNPACK_SKIP_IMAGES),qe=ht.isCompressedTexture?ht.mipmaps[wt]:ht.image;R.pixelStorei(R.UNPACK_ROW_LENGTH,qe.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,qe.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,D.min.x),R.pixelStorei(R.UNPACK_SKIP_ROWS,D.min.y),R.pixelStorei(R.UNPACK_SKIP_IMAGES,D.min.z),ht.isDataTexture||ht.isData3DTexture?R.texSubImage3D(le,wt,rt.x,rt.y,rt.z,Kt,Yt,te,ce,ve,qe.data):at.isCompressedArrayTexture?R.compressedTexSubImage3D(le,wt,rt.x,rt.y,rt.z,Kt,Yt,te,ce,qe.data):R.texSubImage3D(le,wt,rt.x,rt.y,rt.z,Kt,Yt,te,ce,ve,qe),R.pixelStorei(R.UNPACK_ROW_LENGTH,de),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ge),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Hn),R.pixelStorei(R.UNPACK_SKIP_ROWS,dn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ei),wt===0&&at.generateMipmaps&&R.generateMipmap(le),At.unbindTexture()},this.initTexture=function(D){D.isCubeTexture?_t.setTextureCube(D,0):D.isData3DTexture?_t.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?_t.setTexture2DArray(D,0):_t.setTexture2D(D,0),At.unbindTexture()},this.resetState=function(){P=0,T=0,U=null,At.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return es}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Yu?"display-p3":"srgb",e.unpackColorSpace=Ve.workingColorSpace===Cl?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},gu=class extends Uo{};gu.prototype.isWebGL1Renderer=!0;var fl=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Te(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},dl=class extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}},pl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=tu,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ns()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Fd("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ns()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ns()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Wn=new W,No=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Wn.fromBufferAttribute(this,e),Wn.applyMatrix4(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Wn.fromBufferAttribute(this,e),Wn.applyNormalMatrix(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Wn.fromBufferAttribute(this,e),Wn.transformDirection(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Hi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=He(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=He(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=He(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=He(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=He(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Hi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Hi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Hi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Hi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=He(e,this.array),i=He(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=He(e,this.array),i=He(i,this.array),r=He(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=He(e,this.array),i=He(i,this.array),r=He(r,this.array),s=He(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new kn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},$r=class extends rs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ur,Ao=new W,Nr=new W,Or=new W,Fr=new Lt,So=new Lt,Zd=new De,Fa=new W,Mo=new W,ka=new W,md=new Lt,Vc=new Lt,yd=new Lt,Oo=class extends Gn{constructor(t=new $r){if(super(),this.isSprite=!0,this.type="Sprite",Ur===void 0){Ur=new je;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new pl(e,5);Ur.setIndex([0,1,2,0,2,3]),Ur.setAttribute("position",new No(i,3,0,!1)),Ur.setAttribute("uv",new No(i,2,3,!1))}this.geometry=Ur,this.material=t,this.center=new Lt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Nr.setFromMatrixScale(this.matrixWorld),Zd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Or.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Nr.multiplyScalar(-Or.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Ga(Fa.set(-.5,-.5,0),Or,o,Nr,r,s),Ga(Mo.set(.5,-.5,0),Or,o,Nr,r,s),Ga(ka.set(.5,.5,0),Or,o,Nr,r,s),md.set(0,0),Vc.set(1,0),yd.set(1,1);let a=t.ray.intersectTriangle(Fa,Mo,ka,!1,Ao);if(a===null&&(Ga(Mo.set(-.5,.5,0),Or,o,Nr,r,s),Vc.set(0,1),a=t.ray.intersectTriangle(Fa,ka,Mo,!1,Ao),a===null))return;let l=t.ray.origin.distanceTo(Ao);l<t.near||l>t.far||e.push({distance:l,point:Ao.clone(),uv:Qs.getInterpolation(Ao,Fa,Mo,ka,md,Vc,yd,new Lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ga(n,t,e,i,r,s){Fr.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(So.x=s*Fr.x-r*Fr.y,So.y=r*Fr.x+s*Fr.y):So.copy(Fr),n.copy(t),n.x+=So.x,n.y+=So.y,n.applyMatrix4(Zd)}var vu=class extends Kn{constructor(t=null,e=1,i=1,r,s,o,a,l,c=In,u=In,f,d){super(null,o,a,l,c,u,r,s,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fo=class extends kn{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},kr=new De,xd=new De,Ha=[],wd=new ss,ag=new De,To=new Le,Eo=new nr,ml=class extends Le{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,ag)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ss),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,kr),wd.copy(t.boundingBox).applyMatrix4(kr),this.boundingBox.union(wd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new nr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,kr),Eo.copy(t.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(Eo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(To.geometry=this.geometry,To.material=this.material,To.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(i),t.ray.intersectsSphere(Eo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,kr),xd.multiplyMatrices(i,kr),To.matrixWorld=xd,To.raycast(t,Ha);for(let o=0,a=Ha.length;o<a;o++){let l=Ha[o];l.instanceId=s,l.object=this,e.push(l)}Ha.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Fo(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new vu(new Float32Array(r*this.count),r,this.count,Id,Gi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Xn=class extends Kn{constructor(t,e,i,r,s,o,a,l,c){super(t,e,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),r=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let u=i[r],d=i[r+1]-u,p=(o-u)/d;return(r+p)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new Lt:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new W,r=[],s=[],o=[],a=new W,l=new De;for(let p=0;p<=t;p++){let x=p/t;r[p]=this.getTangentAt(x,new W)}s[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Ln(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,x))}o[p].crossVectors(r[p],s[p])}if(e===!0){let p=Math.acos(Ln(s[0].dot(s[t]),-1,1));p/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(p=-p);for(let x=1;x<=t;x++)s[x].applyMatrix4(l.makeRotationAxis(r[x],p*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ko=class extends xi{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Lt){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*f+this.aX,c=d*f+p*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},_u=class extends ko{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ju(){let n=0,t=0,e=0,i=0;function r(s,o,a,l){n=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,p*=u,r(o,a,d,p)},calc:function(s){let o=s*s,a=o*s;return n+t*s+e*o+i*a}}}var Va=new W,Wc=new Ju,qc=new Ju,Xc=new Ju,bu=class extends xi{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new W){let i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Va.subVectors(r[0],r[1]).add(r[0]),c=Va);let f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Va.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Va),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(u),p);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),Wc.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,x,g,m),qc.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,x,g,m),Xc.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,x,g,m)}else this.curveType==="catmullrom"&&(Wc.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),qc.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),Xc.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return i.set(Wc.calc(l),qc.calc(l),Xc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new W().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gd(n,t,e,i,r){let s=(i-t)*.5,o=(r-e)*.5,a=n*n,l=n*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*n+e}function lg(n,t){let e=1-n;return e*e*t}function cg(n,t){return 2*(1-n)*n*t}function ug(n,t){return n*n*t}function zo(n,t,e,i){return lg(n,t)+cg(n,e)+ug(n,i)}function hg(n,t){let e=1-n;return e*e*e*t}function fg(n,t){let e=1-n;return 3*e*e*n*t}function dg(n,t){return 3*(1-n)*n*n*t}function pg(n,t){return n*n*n*t}function Po(n,t,e,i,r){return hg(n,t)+fg(n,e)+dg(n,i)+pg(n,r)}var yl=class extends xi{constructor(t=new Lt,e=new Lt,i=new Lt,r=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new Lt){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Po(t,r.x,s.x,o.x,a.x),Po(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Au=class extends xi{constructor(t=new W,e=new W,i=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new W){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Po(t,r.x,s.x,o.x,a.x),Po(t,r.y,s.y,o.y,a.y),Po(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xl=class extends xi{constructor(t=new Lt,e=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Lt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Su=class extends xi{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wl=class extends xi{constructor(t=new Lt,e=new Lt,i=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Lt){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(zo(t,r.x,s.x,o.x),zo(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mu=class extends xi{constructor(t=new W,e=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new W){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(zo(t,r.x,s.x,o.x),zo(t,r.y,s.y,o.y),zo(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gl=class extends xi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Lt){let i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(gd(a,l.x,c.x,u.x,f.x),gd(a,l.y,c.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new Lt().fromArray(r))}return this}},Tu=Object.freeze({__proto__:null,ArcCurve:_u,CatmullRomCurve3:bu,CubicBezierCurve:yl,CubicBezierCurve3:Au,EllipseCurve:ko,LineCurve:xl,LineCurve3:Su,QuadraticBezierCurve:wl,QuadraticBezierCurve3:Mu,SplineCurve:gl}),Eu=class extends xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new Tu[r.type]().fromJSON(r))}return this}},ir=class extends Eu{constructor(t){super(),this.type="Path",this.currentPoint=new Lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new xl(this.currentPoint.clone(),new Lt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let s=new wl(this.currentPoint.clone(),new Lt(t,e),new Lt(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){let a=new yl(this.currentPoint.clone(),new Lt(t,e),new Lt(i,r),new Lt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new gl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,r,s,o,a,l),this}absellipse(t,e,i,r,s,o,a,l){let c=new ko(t,e,i,r,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},jr=class n extends je{constructor(t=[new Lt(0,-.5),new Lt(.5,0),new Lt(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=Ln(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/e,f=new W,d=new Lt,p=new W,x=new W,g=new W,m=0,y=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,y=t[S+1].y-t[S].y,p.x=y*1,p.y=-m,p.z=y*0,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[S+1].x-t[S].x,y=t[S+1].y-t[S].y,p.x=y*1,p.y=-m,p.z=y*0,x.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(x)}for(let S=0;S<=e;S++){let v=i+S*u*r,C=Math.sin(v),P=Math.cos(v);for(let T=0;T<=t.length-1;T++){f.x=t[T].x*C,f.y=t[T].y,f.z=t[T].x*P,o.push(f.x,f.y,f.z),d.x=S/e,d.y=T/(t.length-1),a.push(d.x,d.y);let U=l[3*T+0]*C,j=l[3*T+1],Q=l[3*T+0]*P;c.push(U,j,Q)}}for(let S=0;S<e;S++)for(let v=0;v<t.length-1;v++){let C=v+S*t.length,P=C,T=C+t.length,U=C+t.length+1,j=C+1;s.push(P,T,j),s.push(U,j,T)}this.setIndex(s),this.setAttribute("position",new be(o,3)),this.setAttribute("uv",new be(a,2)),this.setAttribute("normal",new be(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},vl=class n extends jr{constructor(t=1,e=1,i=4,r=8){let s=new ir;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:r}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},Qr=class n extends je{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new W,u=new Lt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let p=i+f/e*r;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(a,3)),this.setAttribute("uv",new be(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pe=class n extends je{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],d=[],p=[],x=0,g=[],m=i/2,y=0;S(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new be(f,3)),this.setAttribute("normal",new be(d,3)),this.setAttribute("uv",new be(p,2));function S(){let C=new W,P=new W,T=0,U=(e-t)/i;for(let j=0;j<=s;j++){let Q=[],M=j/s,I=M*(e-t)+t;for(let dt=0;dt<=r;dt++){let Tt=dt/r,K=Tt*l+a,xt=Math.sin(K),ut=Math.cos(K);P.x=I*xt,P.y=-M*i+m,P.z=I*ut,f.push(P.x,P.y,P.z),C.set(xt,U,ut).normalize(),d.push(C.x,C.y,C.z),p.push(Tt,1-M),Q.push(x++)}g.push(Q)}for(let j=0;j<r;j++)for(let Q=0;Q<s;Q++){let M=g[Q][j],I=g[Q+1][j],dt=g[Q+1][j+1],Tt=g[Q][j+1];u.push(M,I,Tt),u.push(I,dt,Tt),T+=6}c.addGroup(y,T,0),y+=T}function v(C){let P=x,T=new Lt,U=new W,j=0,Q=C===!0?t:e,M=C===!0?1:-1;for(let dt=1;dt<=r;dt++)f.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),x++;let I=x;for(let dt=0;dt<=r;dt++){let K=dt/r*l+a,xt=Math.cos(K),ut=Math.sin(K);U.x=Q*ut,U.y=m*M,U.z=Q*xt,f.push(U.x,U.y,U.z),d.push(0,M,0),T.x=xt*.5+.5,T.y=ut*.5*M+.5,p.push(T.x,T.y),x++}for(let dt=0;dt<r;dt++){let Tt=P+dt,K=I+dt;C===!0?u.push(K,K+1,Tt):u.push(K+1,K,Tt),j+=3}c.addGroup(y,j,C===!0?1:2),y+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},os=class n extends Pe{constructor(t=1,e=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cu=class n extends je{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new be(s,3)),this.setAttribute("normal",new be(s.slice(),3)),this.setAttribute("uv",new be(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let v=new W,C=new W,P=new W;for(let T=0;T<e.length;T+=3)p(e[T+0],v),p(e[T+1],C),p(e[T+2],P),l(v,C,P,S)}function l(S,v,C,P){let T=P+1,U=[];for(let j=0;j<=T;j++){U[j]=[];let Q=S.clone().lerp(C,j/T),M=v.clone().lerp(C,j/T),I=T-j;for(let dt=0;dt<=I;dt++)dt===0&&j===T?U[j][dt]=Q:U[j][dt]=Q.clone().lerp(M,dt/I)}for(let j=0;j<T;j++)for(let Q=0;Q<2*(T-j)-1;Q++){let M=Math.floor(Q/2);Q%2===0?(d(U[j][M+1]),d(U[j+1][M]),d(U[j][M])):(d(U[j][M+1]),d(U[j+1][M+1]),d(U[j+1][M]))}}function c(S){let v=new W;for(let C=0;C<s.length;C+=3)v.x=s[C+0],v.y=s[C+1],v.z=s[C+2],v.normalize().multiplyScalar(S),s[C+0]=v.x,s[C+1]=v.y,s[C+2]=v.z}function u(){let S=new W;for(let v=0;v<s.length;v+=3){S.x=s[v+0],S.y=s[v+1],S.z=s[v+2];let C=m(S)/2/Math.PI+.5,P=y(S)/Math.PI+.5;o.push(C,1-P)}x(),f()}function f(){for(let S=0;S<o.length;S+=6){let v=o[S+0],C=o[S+2],P=o[S+4],T=Math.max(v,C,P),U=Math.min(v,C,P);T>.9&&U<.1&&(v<.2&&(o[S+0]+=1),C<.2&&(o[S+2]+=1),P<.2&&(o[S+4]+=1))}}function d(S){s.push(S.x,S.y,S.z)}function p(S,v){let C=S*3;v.x=t[C+0],v.y=t[C+1],v.z=t[C+2]}function x(){let S=new W,v=new W,C=new W,P=new W,T=new Lt,U=new Lt,j=new Lt;for(let Q=0,M=0;Q<s.length;Q+=9,M+=6){S.set(s[Q+0],s[Q+1],s[Q+2]),v.set(s[Q+3],s[Q+4],s[Q+5]),C.set(s[Q+6],s[Q+7],s[Q+8]),T.set(o[M+0],o[M+1]),U.set(o[M+2],o[M+3]),j.set(o[M+4],o[M+5]),P.copy(S).add(v).add(C).divideScalar(3);let I=m(P);g(T,M+0,S,I),g(U,M+2,v,I),g(j,M+4,C,I)}}function g(S,v,C,P){P<0&&S.x===1&&(o[v]=S.x-1),C.x===0&&C.z===0&&(o[v]=P/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function y(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Ii=class extends ir{constructor(t){super(t),this.uuid=ns(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new ir().fromJSON(r))}return this}},mg={triangulate:function(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,s=Jd(n,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,u,f,d,p;if(i&&(s=vg(n,t,s,e)),n.length>80*e){a=c=n[0],l=u=n[1];for(let x=e;x<r;x+=e)f=n[x],d=n[x+1],f<a&&(a=f),d<l&&(l=d),f>c&&(c=f),d>u&&(u=d);p=Math.max(c-a,u-l),p=p!==0?32767/p:0}return Go(s,o,e,a,l,p,0),o}};function Jd(n,t,e,i,r){let s,o;if(r===Pg(n,t,e,i)>0)for(s=t;s<e;s+=i)o=vd(s,n[s],n[s+1],o);else for(s=e-i;s>=t;s-=i)o=vd(s,n[s],n[s+1],o);return o&&zl(o,o.next)&&(Vo(o),o=o.next),o}function sr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(zl(e,e.next)||on(e.prev,e,e.next)===0)){if(Vo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Go(n,t,e,i,r,s,o){if(!n)return;!o&&s&&Mg(n,i,r,s);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,s?xg(n,i,r,s):yg(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Vo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=wg(sr(n),t,e),Go(n,t,e,i,r,s,2)):o===2&&gg(n,t,e,i,r,s):Go(sr(n),t,e,i,r,s,1);break}}}function yg(n){let t=n.prev,e=n,i=n.next;if(on(t,e,i)>=0)return!1;let r=t.x,s=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=r<s?r<o?r:o:s<o?s:o,f=a<l?a<c?a:c:l<c?l:c,d=r>s?r>o?r:o:s>o?s:o,p=a>l?a>c?a:c:l>c?l:c,x=i.next;for(;x!==t;){if(x.x>=u&&x.x<=d&&x.y>=f&&x.y<=p&&Vr(r,a,s,l,o,c,x.x,x.y)&&on(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function xg(n,t,e,i){let r=n.prev,s=n,o=n.next;if(on(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,f=s.y,d=o.y,p=a<l?a<c?a:c:l<c?l:c,x=u<f?u<d?u:d:f<d?f:d,g=a>l?a>c?a:c:l>c?l:c,m=u>f?u>d?u:d:f>d?f:d,y=Ru(p,x,t,e,i),S=Ru(g,m,t,e,i),v=n.prevZ,C=n.nextZ;for(;v&&v.z>=y&&C&&C.z<=S;){if(v.x>=p&&v.x<=g&&v.y>=x&&v.y<=m&&v!==r&&v!==o&&Vr(a,u,l,f,c,d,v.x,v.y)&&on(v.prev,v,v.next)>=0||(v=v.prevZ,C.x>=p&&C.x<=g&&C.y>=x&&C.y<=m&&C!==r&&C!==o&&Vr(a,u,l,f,c,d,C.x,C.y)&&on(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;v&&v.z>=y;){if(v.x>=p&&v.x<=g&&v.y>=x&&v.y<=m&&v!==r&&v!==o&&Vr(a,u,l,f,c,d,v.x,v.y)&&on(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;C&&C.z<=S;){if(C.x>=p&&C.x<=g&&C.y>=x&&C.y<=m&&C!==r&&C!==o&&Vr(a,u,l,f,c,d,C.x,C.y)&&on(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function wg(n,t,e){let i=n;do{let r=i.prev,s=i.next.next;!zl(r,s)&&Kd(r,i,i.next,s)&&Ho(r,s)&&Ho(s,r)&&(t.push(r.i/e|0),t.push(i.i/e|0),t.push(s.i/e|0),Vo(i),Vo(i.next),i=n=s),i=i.next}while(i!==n);return sr(i)}function gg(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Cg(o,a)){let l=$d(o,a);o=sr(o,o.next),l=sr(l,l.next),Go(o,t,e,i,r,s,0),Go(l,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function vg(n,t,e,i){let r=[],s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*i,l=s<o-1?t[s+1]*i:n.length,c=Jd(n,a,l,i,!1),c===c.next&&(c.steiner=!0),r.push(Eg(c));for(r.sort(_g),s=0;s<r.length;s++)e=bg(r[s],e);return e}function _g(n,t){return n.x-t.x}function bg(n,t){let e=Ag(n,t);if(!e)return t;let i=$d(e,n);return sr(i,i.next),sr(e,e.next)}function Ag(n,t){let e=t,i=-1/0,r,s=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=s&&d>i&&(i=d,r=e.x<e.next.x?e:e.next,d===s))return r}e=e.next}while(e!==t);if(!r)return null;let a=r,l=r.x,c=r.y,u=1/0,f;e=r;do s>=e.x&&e.x>=l&&s!==e.x&&Vr(o<c?s:i,o,l,c,o<c?i:s,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(s-e.x),Ho(e,n)&&(f<u||f===u&&(e.x>r.x||e.x===r.x&&Sg(r,e)))&&(r=e,u=f)),e=e.next;while(e!==a);return r}function Sg(n,t){return on(n.prev,n,t.prev)<0&&on(t.next,n,n.next)<0}function Mg(n,t,e,i){let r=n;do r.z===0&&(r.z=Ru(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Tg(r)}function Tg(n){let t,e,i,r,s,o,a,l,c=1;do{for(e=n,n=null,s=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(r=e,e=e.nextZ,a--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;e=i}s.nextZ=null,c*=2}while(o>1);return n}function Ru(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Eg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Vr(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function Cg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Rg(n,t)&&(Ho(n,t)&&Ho(t,n)&&zg(n,t)&&(on(n.prev,n,t.prev)||on(n,t.prev,t))||zl(n,t)&&on(n.prev,n,n.next)>0&&on(t.prev,t,t.next)>0)}function on(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function zl(n,t){return n.x===t.x&&n.y===t.y}function Kd(n,t,e,i){let r=qa(on(n,t,e)),s=qa(on(n,t,i)),o=qa(on(e,i,n)),a=qa(on(e,i,t));return!!(r!==s&&o!==a||r===0&&Wa(n,e,t)||s===0&&Wa(n,i,t)||o===0&&Wa(e,n,i)||a===0&&Wa(e,t,i))}function Wa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function qa(n){return n>0?1:n<0?-1:0}function Rg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Kd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ho(n,t){return on(n.prev,n,n.next)<0?on(n,t,n.next)>=0&&on(n,n.prev,t)>=0:on(n,t,n.prev)<0||on(n,n.next,t)<0}function zg(n,t){let e=n,i=!1,r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function $d(n,t){let e=new zu(n.i,n.x,n.y),i=new zu(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function vd(n,t,e,i){let r=new zu(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Vo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function zu(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Pg(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var Rs=class n{static area(t){let e=t.length,i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],s=[];_d(t),bd(i,t);let o=t.length;e.forEach(_d);for(let l=0;l<e.length;l++)r.push(o),o+=e[l].length,bd(i,e[l]);let a=mg.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function _d(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function bd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Is=class n extends je{constructor(t=new Ii([new Lt(.5,.5),new Lt(-.5,.5),new Lt(-.5,-.5),new Lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new be(r,3)),this.setAttribute("uv",new be(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:p-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,y=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Ig,v,C=!1,P,T,U,j;y&&(v=y.getSpacedPoints(u),C=!0,d=!1,P=y.computeFrenetFrames(u,!1),T=new W,U=new W,j=new W),d||(m=0,p=0,x=0,g=0);let Q=a.extractPoints(c),M=Q.shape,I=Q.holes;if(!Rs.isClockWise(M)){M=M.reverse();for(let R=0,ct=I.length;R<ct;R++){let it=I[R];Rs.isClockWise(it)&&(I[R]=it.reverse())}}let Tt=Rs.triangulateShape(M,I),K=M;for(let R=0,ct=I.length;R<ct;R++){let it=I[R];M=M.concat(it)}function xt(R,ct,it){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),R.clone().addScaledVector(ct,it)}let ut=M.length,Et=Tt.length;function Ct(R,ct,it){let pt,At,Bt,Mt=R.x-ct.x,_t=R.y-ct.y,Nt=it.x-R.x,L=it.y-R.y,A=Mt*Mt+_t*_t,st=Mt*L-_t*Nt;if(Math.abs(st)>Number.EPSILON){let gt=Math.sqrt(A),Pt=Math.sqrt(Nt*Nt+L*L),It=ct.x-_t/gt,he=ct.y+Mt/gt,se=it.x-L/Pt,Gt=it.y+Nt/Pt,qt=((se-It)*L-(Gt-he)*Nt)/(Mt*L-_t*Nt);pt=It+Mt*qt-R.x,At=he+_t*qt-R.y;let fe=pt*pt+At*At;if(fe<=2)return new Lt(pt,At);Bt=Math.sqrt(fe/2)}else{let gt=!1;Mt>Number.EPSILON?Nt>Number.EPSILON&&(gt=!0):Mt<-Number.EPSILON?Nt<-Number.EPSILON&&(gt=!0):Math.sign(_t)===Math.sign(L)&&(gt=!0),gt?(pt=-_t,At=Mt,Bt=Math.sqrt(A)):(pt=Mt,At=_t,Bt=Math.sqrt(A/2))}return new Lt(pt/Bt,At/Bt)}let bt=[];for(let R=0,ct=K.length,it=ct-1,pt=R+1;R<ct;R++,it++,pt++)it===ct&&(it=0),pt===ct&&(pt=0),bt[R]=Ct(K[R],K[it],K[pt]);let Ut=[],Dt,Z=bt.concat();for(let R=0,ct=I.length;R<ct;R++){let it=I[R];Dt=[];for(let pt=0,At=it.length,Bt=At-1,Mt=pt+1;pt<At;pt++,Bt++,Mt++)Bt===At&&(Bt=0),Mt===At&&(Mt=0),Dt[pt]=Ct(it[pt],it[Bt],it[Mt]);Ut.push(Dt),Z=Z.concat(Dt)}for(let R=0;R<m;R++){let ct=R/m,it=p*Math.cos(ct*Math.PI/2),pt=x*Math.sin(ct*Math.PI/2)+g;for(let At=0,Bt=K.length;At<Bt;At++){let Mt=xt(K[At],bt[At],pt);X(Mt.x,Mt.y,-it)}for(let At=0,Bt=I.length;At<Bt;At++){let Mt=I[At];Dt=Ut[At];for(let _t=0,Nt=Mt.length;_t<Nt;_t++){let L=xt(Mt[_t],Dt[_t],pt);X(L.x,L.y,-it)}}}let lt=x+g;for(let R=0;R<ut;R++){let ct=d?xt(M[R],Z[R],lt):M[R];C?(U.copy(P.normals[0]).multiplyScalar(ct.x),T.copy(P.binormals[0]).multiplyScalar(ct.y),j.copy(v[0]).add(U).add(T),X(j.x,j.y,j.z)):X(ct.x,ct.y,0)}for(let R=1;R<=u;R++)for(let ct=0;ct<ut;ct++){let it=d?xt(M[ct],Z[ct],lt):M[ct];C?(U.copy(P.normals[R]).multiplyScalar(it.x),T.copy(P.binormals[R]).multiplyScalar(it.y),j.copy(v[R]).add(U).add(T),X(j.x,j.y,j.z)):X(it.x,it.y,f/u*R)}for(let R=m-1;R>=0;R--){let ct=R/m,it=p*Math.cos(ct*Math.PI/2),pt=x*Math.sin(ct*Math.PI/2)+g;for(let At=0,Bt=K.length;At<Bt;At++){let Mt=xt(K[At],bt[At],pt);X(Mt.x,Mt.y,f+it)}for(let At=0,Bt=I.length;At<Bt;At++){let Mt=I[At];Dt=Ut[At];for(let _t=0,Nt=Mt.length;_t<Nt;_t++){let L=xt(Mt[_t],Dt[_t],pt);C?X(L.x,L.y+v[u-1].y,v[u-1].x+it):X(L.x,L.y,f+it)}}}z(),N();function z(){let R=r.length/3;if(d){let ct=0,it=ut*ct;for(let pt=0;pt<Et;pt++){let At=Tt[pt];Y(At[2]+it,At[1]+it,At[0]+it)}ct=u+m*2,it=ut*ct;for(let pt=0;pt<Et;pt++){let At=Tt[pt];Y(At[0]+it,At[1]+it,At[2]+it)}}else{for(let ct=0;ct<Et;ct++){let it=Tt[ct];Y(it[2],it[1],it[0])}for(let ct=0;ct<Et;ct++){let it=Tt[ct];Y(it[0]+ut*u,it[1]+ut*u,it[2]+ut*u)}}i.addGroup(R,r.length/3-R,0)}function N(){let R=r.length/3,ct=0;et(K,ct),ct+=K.length;for(let it=0,pt=I.length;it<pt;it++){let At=I[it];et(At,ct),ct+=At.length}i.addGroup(R,r.length/3-R,1)}function et(R,ct){let it=R.length;for(;--it>=0;){let pt=it,At=it-1;At<0&&(At=R.length-1);for(let Bt=0,Mt=u+m*2;Bt<Mt;Bt++){let _t=ut*Bt,Nt=ut*(Bt+1),L=ct+pt+_t,A=ct+At+_t,st=ct+At+Nt,gt=ct+pt+Nt;nt(L,A,st,gt)}}}function X(R,ct,it){l.push(R),l.push(ct),l.push(it)}function Y(R,ct,it){St(R),St(ct),St(it);let pt=r.length/3,At=S.generateTopUV(i,r,pt-3,pt-2,pt-1);Rt(At[0]),Rt(At[1]),Rt(At[2])}function nt(R,ct,it,pt){St(R),St(ct),St(pt),St(ct),St(it),St(pt);let At=r.length/3,Bt=S.generateSideWallUV(i,r,At-6,At-3,At-2,At-1);Rt(Bt[0]),Rt(Bt[1]),Rt(Bt[3]),Rt(Bt[1]),Rt(Bt[2]),Rt(Bt[3])}function St(R){r.push(l[R*3+0]),r.push(l[R*3+1]),r.push(l[R*3+2])}function Rt(R){s.push(R.x),s.push(R.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Lg(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];i.push(a)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Tu[r.type]().fromJSON(r)),new n(i,t.options)}},Ig={generateTopUV:function(n,t,e,i,r){let s=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[r*3],u=t[r*3+1];return[new Lt(s,o),new Lt(a,l),new Lt(c,u)]},generateSideWallUV:function(n,t,e,i,r,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],f=t[i*3+2],d=t[r*3],p=t[r*3+1],x=t[r*3+2],g=t[s*3],m=t[s*3+1],y=t[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Lt(o,1-l),new Lt(c,1-f),new Lt(d,1-x),new Lt(g,1-y)]:[new Lt(a,1-l),new Lt(u,1-f),new Lt(p,1-x),new Lt(m,1-y)]}};function Lg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ls=class n extends Cu{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var _l=class n extends je{constructor(t=new Ii([new Lt(0,.5),new Lt(-.5,-.5),new Lt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],r=[],s=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new be(r,3)),this.setAttribute("normal",new be(s,3)),this.setAttribute("uv",new be(o,2));function c(u){let f=r.length/3,d=u.extractPoints(e),p=d.shape,x=d.holes;Rs.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,y=x.length;m<y;m++){let S=x[m];Rs.isClockWise(S)===!0&&(x[m]=S.reverse())}let g=Rs.triangulateShape(p,x);for(let m=0,y=x.length;m<y;m++){let S=x[m];p=p.concat(S)}for(let m=0,y=p.length;m<y;m++){let S=p[m];r.push(S.x,S.y,0),s.push(0,0,1),o.push(S.x,S.y)}for(let m=0,y=g.length;m<y;m++){let S=g[m],v=S[0]+f,C=S[1]+f,P=S[2]+f;i.push(v,C,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Dg(e,t)}static fromJSON(t,e){let i=[];for(let r=0,s=t.shapes.length;r<s;r++){let o=e[t.shapes[r]];i.push(o)}return new n(i,t.curveSegments)}};function Dg(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let r=n[e];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t}var An=class n extends je{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new W,d=new W,p=[],x=[],g=[],m=[];for(let y=0;y<=i;y++){let S=[],v=y/i,C=0;y===0&&o===0?C=.5/e:y===i&&l===Math.PI&&(C=-.5/e);for(let P=0;P<=e;P++){let T=P/e;f.x=-t*Math.cos(r+T*s)*Math.sin(o+v*a),f.y=t*Math.cos(o+v*a),f.z=t*Math.sin(r+T*s)*Math.sin(o+v*a),x.push(f.x,f.y,f.z),d.copy(f).normalize(),g.push(d.x,d.y,d.z),m.push(T+C,1-v),S.push(c++)}u.push(S)}for(let y=0;y<i;y++)for(let S=0;S<e;S++){let v=u[y][S+1],C=u[y][S],P=u[y+1][S],T=u[y+1][S+1];(y!==0||o>0)&&p.push(v,C,T),(y!==i-1||l<Math.PI)&&p.push(C,P,T)}this.setIndex(p),this.setAttribute("position",new be(x,3)),this.setAttribute("normal",new be(g,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Dn=class n extends je{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new W,f=new W,d=new W;for(let p=0;p<=i;p++)for(let x=0;x<=r;x++){let g=x/r*s,m=p/i*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(g),f.y=(t+e*Math.cos(m))*Math.sin(g),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),u.x=t*Math.cos(g),u.y=t*Math.sin(g),d.subVectors(f,u).normalize(),l.push(d.x,d.y,d.z),c.push(x/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=r;x++){let g=(r+1)*p+x-1,m=(r+1)*(p-1)+x-1,y=(r+1)*(p-1)+x,S=(r+1)*p+x;o.push(g,m,S),o.push(m,y,S)}this.setIndex(o),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var as=class extends rs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xu,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wo=class extends rs{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Te(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xu,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Xa(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Bg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var to=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pu=class extends to{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sf,endingEnd:Sf}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Mf:s=t,a=2*e-i;break;case Tf:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Mf:o=t,l=2*i-e;break;case Tf:o=1,l=i+r[1]-r[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(i-e)/(r-e),g=x*x,m=g*x,y=-d*m+2*d*g-d*x,S=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,v=(-1-p)*m+(1.5+p)*g+.5*x,C=p*m-p*g;for(let P=0;P!==a;++P)s[P]=y*o[u+P]+S*o[c+P]+v*o[l+P]+C*o[f+P];return s}},Iu=class extends to{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(r-e),f=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*f+o[l+d]*u;return s}},Lu=class extends to{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Li=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xa(e,this.TimeBufferType),this.values=Xa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Xa(t.times,Array),values:Xa(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Lu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Iu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Za:e=this.InterpolantFactoryMethodDiscrete;break;case Ja:e=this.InterpolantFactoryMethodLinear;break;case yc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Za;case this.InterpolantFactoryMethodLinear:return Ja;case this.InterpolantFactoryMethodSmooth:return yc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&Bg(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===yc,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(r)l=!0;else{let f=a*i,d=f-i,p=f+i;for(let x=0;x!==i;++x){let g=e[f+x];if(g!==e[d+x]||g!==e[p+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let p=0;p!==i;++p)e[d+p]=e[f+p]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=Ja;var rr=class extends Li{};rr.prototype.ValueTypeName="bool";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=Za;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Du=class extends Li{};Du.prototype.ValueTypeName="color";var Bu=class extends Li{};Bu.prototype.ValueTypeName="number";var Uu=class extends to{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(r-e),c=t*a;for(let u=c+a;c!==u;c+=4)yi.slerpFlat(s,0,o,c-a,o,c,l);return s}},qo=class extends Li{InterpolantFactoryMethodLinear(t){return new Uu(this.times,this.values,this.getValueSize(),t)}};qo.prototype.ValueTypeName="quaternion";qo.prototype.DefaultInterpolation=Ja;qo.prototype.InterpolantFactoryMethodSmooth=void 0;var or=class extends Li{};or.prototype.ValueTypeName="string";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=Za;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var Nu=class extends Li{};Nu.prototype.ValueTypeName="vector";var Ou=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null}}},Ug=new Ou,Fu=class{constructor(t){this.manager=t!==void 0?t:Ug,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Fu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xo=class extends Gn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},bl=class extends Xo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Yc=new De,Ad=new W,Sd=new W,Al=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bo,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Ad.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ad),Sd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sd),e.updateMatrixWorld(),Yc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Yc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Md=new De,Co=new W,Zc=new W,ku=class extends Al{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Lt(4,2),this._viewportCount=6,this._viewports=[new $e(2,1,1,1),new $e(0,1,1,1),new $e(3,1,1,1),new $e(1,1,1,1),new $e(3,0,1,1),new $e(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Co.setFromMatrixPosition(t.matrixWorld),i.position.copy(Co),Zc.copy(i.position),Zc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Zc),i.updateMatrixWorld(),r.makeTranslation(-Co.x,-Co.y,-Co.z),Md.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Md)}},Sl=class extends Xo{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new ku}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Gu=class extends Al{constructor(){super(new cl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ml=class extends Xo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.target=new Gn,this.shadow=new Gu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ku="\\[\\]\\.:\\/",Ng=new RegExp("["+Ku+"]","g"),$u="[^"+Ku+"]",Og="[^"+Ku.replace("\\.","")+"]",Fg=/((?:WC+[\/:])*)/.source.replace("WC",$u),kg=/(WCOD+)?/.source.replace("WCOD",Og),Gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$u),Hg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$u),Vg=new RegExp("^"+Fg+kg+Gg+Hg+"$"),Wg=["material","materials","bones","map"],Hu=class{constructor(t,e,i){let r=i||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ke=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ng,"")}static parseTrackName(t){let e=Vg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Wg.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=Hu;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lv=new Float32Array(1);var Td=new De,Yo=class{constructor(t,e,i=0,r=1/0){this.ray=new sl(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new Do,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Td.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Td),this}intersectObject(t,e=!0,i=[]){return Vu(t,this,i,e),i.sort(Ed),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)Vu(t[r],this,i,e);return i.sort(Ed),i}};function Ed(n,t){return n.distance-t.distance}function Vu(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let r=n.children;for(let s=0,o=r.length;s<o;s++)Vu(r[s],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");function Qd(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new je,c=0;for(let u=0;u<n.length;++u){let f=n[u],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(f.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p])}if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,f=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let x=0;x<p.count;++x)f.push(p.getX(x)+u);u+=n[d].attributes.position.count}l.setIndex(f)}for(let u in s){let f=jd(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){let p=[];for(let g=0;g<o[u].length;++g)p.push(o[u][g][d]);let x=jd(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}return l}function jd(n){let t,e,i,r=-1,s=0;for(let c=0;c<n.length;++c){let u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}let o=new t(s),a=new kn(o,e,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let f=l/e;for(let d=0,p=u.count;d<p;d++)for(let x=0;x<e;x++){let g=u.getComponent(d,x);a.setComponent(d+f,x,g)}}else o.set(u.array,l);l+=u.count*e}return r!==void 0&&(a.gpuType=r),a}function ls(n){let t=n>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function jn(n,t,e){let i=document.createElement("canvas");return i.width=n,i.height=t,e(i.getContext("2d"),n,t),i}function Oe(n,t,e,i=1,r=i){let s=new Xn(jn(n,t,e));return s.colorSpace=rn,s.wrapS=s.wrapT=Io,s.repeat.set(1/i,1/r),s.anisotropy=4,s}function io(n,t,e,i,r,s,o=!0){for(let a=0;a<i;a++){n.fillStyle=o&&s()>.5?`rgba(255,255,255,${r*s()})`:`rgba(0,0,0,${r*s()})`;let l=1+s()*3;n.fillRect(s()*t,s()*e,l,l)}}var Jt=(n,t={})=>new as({color:n,...t});function tp(n){let t=new Xn(jn(256,256,e=>{e.fillStyle=n[0],e.fillRect(0,0,256,256);let i=e.createLinearGradient(0,0,60,256);i.addColorStop(0,n[3]),i.addColorStop(.35,n[2]),i.addColorStop(.6,n[1]),i.addColorStop(.8,n[0]),i.addColorStop(1,n[1]),e.fillStyle=i,e.fillRect(0,0,256,256);let r=e.createRadialGradient(100,66,2,100,66,74);r.addColorStop(0,"rgba(255,255,245,.95)"),r.addColorStop(.3,"rgba(255,248,220,.35)"),r.addColorStop(1,"rgba(255,248,220,0)"),e.fillStyle=r,e.fillRect(0,0,256,256)}));return t.colorSpace=rn,t}function ep(){let n=ls(7),t={};t.facade=Jt("#f6f4ee"),t.trim=Jt("#fbfaf6"),t.plinth=Jt(16777215,{map:Oe(256,128,(o,a,l)=>{o.fillStyle="#dcd8cf",o.fillRect(0,0,a,l),io(o,a,l,900,.05,n),o.strokeStyle="rgba(90,84,74,.45)",o.lineWidth=2,o.strokeRect(0,0,128,64),o.strokeRect(128,0,128,64),o.strokeRect(-64,64,128,64),o.strokeRect(64,64,128,64),o.strokeRect(192,64,128,64)},2,.9)}),t.stone=Jt("#d9d5cb"),t.roof=Jt("#8d918f"),t.dark=Jt("#23211f"),t.fake=Jt("#33414d",{emissive:"#1a2732"}),t.gold=new Wo({matcap:tp(["#5a3f14","#a97a2a","#e0b65a","#f7e3a4"])}),t.brass=t.gold,t.grass=Jt(16777215,{map:Oe(256,256,(o,a,l)=>{o.fillStyle="#6f9150",o.fillRect(0,0,a,l),o.fillStyle="rgba(255,255,220,.07)",o.fillRect(0,0,a/2,l),io(o,a,l,6e3,.09,n)},6)}),t.gravel=Jt(16777215,{map:Oe(256,256,(o,a,l)=>{o.fillStyle="#d9cdb6",o.fillRect(0,0,a,l),io(o,a,l,5e3,.16,n)},3)}),t.leaf=Jt("#4f7a41"),t.leaf2=Jt("#6b9150"),t.hedge=Jt("#3f6a39"),t.trunk=Jt("#6b5644"),t.flower=Jt("#c84f4f"),t.flower2=Jt("#e9c651"),t.water=Jt("#7fb0c4",{emissive:"#1c3a46"}),t.marble=Jt(16777215,{map:Oe(512,512,(o,a,l)=>{for(let c=0;c<2;c++)for(let u=0;u<2;u++){let f=(c+u)%2;o.fillStyle=f?"#3d4244":"#efebe2",o.fillRect(c*256,u*256,256,256),o.save(),o.beginPath(),o.rect(c*256,u*256,256,256),o.clip();for(let d=0;d<9;d++){o.strokeStyle=f?`rgba(255,255,255,${.05+n()*.1})`:`rgba(110,104,96,${.06+n()*.12})`,o.lineWidth=1+n()*3;let p=c*256+n()*256,x=u*256;o.beginPath(),o.moveTo(p,x);for(let g=0;g<6;g++)p+=(n()-.4)*70,x+=48,o.lineTo(p,x);o.stroke()}o.restore()}},2)}),t.parquet=Jt(16777215,{map:Oe(512,512,(o,a,l)=>{o.fillStyle="#7d5532",o.fillRect(0,0,a,l);let c=64,u=128,f=["#9a6a3f","#8d5f37","#a57447","#845733","#96673d"];for(let d=0;d<8;d++)for(let p=-2;p<18;p++){let x=d%2?1:-1,g=p*32;o.beginPath(),o.moveTo(d*c,g+(x>0?64:0)),o.lineTo((d+1)*c,g+(x>0?0:64)),o.lineTo((d+1)*c,g+32+(x>0?0:64)),o.lineTo(d*c,g+32+(x>0?64:0)),o.closePath(),o.fillStyle=f[((p+16)%16*3+d*2)%5],o.fill(),o.strokeStyle="rgba(50,28,12,.45)",o.lineWidth=1.5,o.stroke()}},1.6)}),t.wood=Jt(16777215,{map:Oe(256,256,(o,a,l)=>{o.fillStyle="#6b4024",o.fillRect(0,0,a,l);for(let c=0;c<90;c++){o.strokeStyle=n()>.5?`rgba(30,12,4,${.08+n()*.16})`:`rgba(210,140,80,${.05+n()*.1})`,o.lineWidth=1+n()*2;let u=n()*l;o.beginPath(),o.moveTo(0,u),o.bezierCurveTo(80,u+6*(n()-.5),170,u+8*(n()-.5),a,u),o.stroke()}})});let e=(o,a)=>(l,c,u)=>{l.fillStyle=o,l.fillRect(0,0,c,u),l.fillStyle=a;let f=(d,p)=>{for(let x=0;x<6;x++)l.save(),l.translate(d,p),l.rotate(x*Math.PI/3),l.beginPath(),l.ellipse(0,-34,9,24,0,0,7),l.fill(),l.restore();l.beginPath(),l.arc(d,p,8,0,7),l.fill();for(let x=0;x<4;x++)l.save(),l.translate(d,p),l.rotate(x*Math.PI/2+Math.PI/4),l.beginPath(),l.arc(0,-74,5,0,7),l.fill(),l.restore()};f(128,128),f(0,0),f(256,0),f(0,256),f(256,256)};t.wallGallery=Jt(16777215,{map:Oe(256,256,e("#2f4d43","#36574c"),.9)}),t.wallLibrary=Jt(16777215,{map:Oe(256,256,e("#8b3a34","#94433b"),.9)}),t.wallBig=Jt(16777215,{map:Oe(256,256,e("#41597a","#4a6486"),.9)}),t.wallDining=Jt(16777215,{map:Oe(256,256,e("#c9a553","#d2b064"),.9)}),t.wallCab=Jt("#d9cfb9"),t.wallCinema=Jt("#4a2226"),t.carpetDark=Jt(16777215,{map:Oe(128,128,(o,a,l)=>{o.fillStyle="#3a2a2e",o.fillRect(0,0,a,l),io(o,a,l,1500,.14,n)},1.2)}),t.wallHall=Jt("#ece5d6"),t.wallUp=Jt(16777215,{map:Oe(256,256,e("#5b3b52","#65435b"),.9)}),t.wallYellow=Jt(16777215,{map:Oe(256,256,e("#e3c365","#ead07c"),.9)}),t.wallBed=Jt("#c9d6df"),t.wallGarden=Jt("#e4ead9"),t.curtainBlue=Jt("#48688a",{side:gn}),t.copper=Jt("#7fa894"),t.beak=Jt("#e08a2c"),t.rosePink=Jt("#e59ab0"),t.fir=Jt("#35583c"),t.spray=new an({color:"#eef8fc"}),t.carpetBed=Jt(16777215,{map:Oe(128,128,(o,a,l)=>{o.fillStyle="#b9b3a4",o.fillRect(0,0,a,l),io(o,a,l,1500,.08,n)},1.2)}),t.tile=Jt(16777215,{map:Oe(256,256,(o,a,l)=>{o.fillStyle="#dfe3d6",o.fillRect(0,0,a,l),o.fillStyle="#8fa68a";for(let[c,u]of[[0,0],[256,0],[0,256],[256,256],[128,128]])o.beginPath(),o.moveTo(c,u-40),o.lineTo(c+40,u),o.lineTo(c,u+40),o.lineTo(c-40,u),o.fill();o.strokeStyle="rgba(80,90,70,.35)",o.lineWidth=3,o.strokeRect(0,0,128,128),o.strokeRect(128,128,128,128),o.strokeRect(128,0,128,128),o.strokeRect(0,128,128,128)},1.2)}),t.wallOval=Jt(16777215,{map:Oe(128,16,(o,a,l)=>{o.fillStyle="#eadfc4",o.fillRect(0,0,a,l),o.fillStyle="#e2d5b6",o.fillRect(0,0,64,l)},.34,1)}),t.ceil=Jt("#f7f5ef"),t.sky=new an({color:"#fffdf6"}),t.bulb=new an({color:"#fff3cf"}),t.fire=new an({color:"#f08a35"}),t.red=Jt("#9c2f2c"),t.redEdge=Jt("#c9a04f"),t.leather=Jt("#5b3524"),t.sofa=Jt("#e9e1cf"),t.cushion=Jt("#54708f"),t.navy=Jt("#2c3f5a"),t.curtain=Jt("#c7a04e",{side:gn}),t.curtainRed=Jt("#7c2a28",{side:gn}),t.paper=Jt("#f4efe2"),t.green=Jt("#2f6b46"),t.pot=Jt("#b9b2a2"),t.glass=new an({color:"#dff0f8",transparent:!0,opacity:.16,depthWrite:!1,side:gn}),t.carpetOval=Jt(16777215,{map:(()=>{let o=Oe(1024,1024,(a,l,c)=>{let u=l/2,f=(d,p)=>{a.fillStyle=p,a.beginPath(),a.arc(u,u,d,0,7),a.fill()};a.fillStyle="#31475f",a.fillRect(0,0,l,c),f(u,"#31475f"),f(480,"#c9a65a"),f(470,"#3b5470"),f(400,"#c9a65a"),f(394,"#d9d0b8");for(let d=0;d<48;d++)a.save(),a.translate(u,u),a.rotate(d*Math.PI/24),a.fillStyle="#cfc4a7",a.beginPath(),a.moveTo(0,0),a.lineTo(-13,-394),a.lineTo(13,-394),a.fill(),a.restore();for(let d=0;d<32;d++)a.save(),a.translate(u,u),a.rotate(d*Math.PI/16),a.fillStyle="#d9b869",a.beginPath(),a.arc(0,-435,11,0,7),a.fill(),a.restore();f(120,"#c9a65a"),f(112,"#3b5470");for(let d=0;d<16;d++)a.save(),a.translate(u,u),a.rotate(d*Math.PI/8),a.fillStyle=d%2?"#d9b869":"#efe6cd",a.beginPath(),a.moveTo(-14,0),a.lineTo(0,-100),a.lineTo(14,0),a.fill(),a.restore()},1);return o.wrapS=o.wrapT=mn,o})()}),t.rug=Jt(16777215,{map:Oe(512,768,(a,l,c)=>{let u=(f,d)=>{a.fillStyle=d,a.fillRect(f,f,l-2*f,c-2*f)};u(0,"#c4a76a"),u(12,"#6e2525"),u(56,"#c4a76a"),u(62,"#2d3b4d"),u(84,"#7f2f2c"),a.fillStyle="#c4a76a";for(let f=34;f<c;f+=35)a.fillRect(29,f-5,10,10),a.fillRect(l-39,f-5,10,10);for(let f=64;f<l-40;f+=35)a.fillRect(f,29,10,10),a.fillRect(f,c-39,10,10);a.save(),a.translate(l/2,c/2);for(let[f,d]of[[1,"#c4a76a"],[.92,"#2d3b4d"],[.6,"#c4a76a"],[.5,"#7f2f2c"]])a.fillStyle=d,a.beginPath(),a.moveTo(0,-250*f),a.lineTo(150*f,0),a.lineTo(0,250*f),a.lineTo(-150*f,0),a.fill();a.restore()},1)}),t.globe=Jt(16777215,{map:Oe(512,256,(o,a,l)=>{o.fillStyle="#86a9b0",o.fillRect(0,0,a,l),o.fillStyle="#cdb98a";for(let c=0;c<9;c++){let u=n()*a,f=50+n()*150;for(let d=0;d<26;d++)o.beginPath(),o.arc((u+a)%a,f,6+n()*15,0,7),o.fill(),u+=(n()-.5)*34,f+=(n()-.5)*22}o.strokeStyle="rgba(60,60,50,.25)";for(let c=0;c<12;c++)o.beginPath(),o.moveTo(c*a/12,0),o.lineTo(c*a/12,l),o.stroke()},1)}),t.wallBall=Jt(16777215,{map:Oe(256,256,e("#efe2c4","#e4d3a9"),1.3)}),t.wallBook=Jt(16777215,{map:Oe(256,256,e("#2f4a63","#375570"),.9)}),t.wallNight=Jt("#232c55"),t.wallPool=Jt("#cfe6ea"),t.wallGym=Jt("#e9e0cc"),t.wallGame=Jt(16777215,{map:Oe(256,256,e("#3b3062","#453972"),.9)}),t.wallTun=Jt("#cfc6b2"),t.wallSafe=Jt("#7a6a48"),t.wallSit=Jt("#4b5c6b"),t.wallClub=Jt("#2a1f3d"),t.concrete=Jt(16777215,{map:Oe(256,256,(o,a,l)=>{o.fillStyle="#b4b1a9",o.fillRect(0,0,a,l),io(o,a,l,3500,.1,n),o.strokeStyle="rgba(70,66,60,.35)",o.lineWidth=2,o.strokeRect(0,0,a,l)},3)}),t.azure=Jt(16777215,{map:Oe(128,128,(o,a,l)=>{o.fillStyle="#4fb3cf",o.fillRect(0,0,a,l),o.strokeStyle="rgba(255,255,255,.55)",o.lineWidth=3;for(let c of[0,64])o.strokeRect(c,0,64,64),o.strokeRect(c,64,64,64)},.8)}),t.pool=Jt("#8fdcf0",{transparent:!0,opacity:.42,depthWrite:!1,side:gn}),t.rubber=Jt("#26262a"),t.carBlack=Jt("#17181c",{emissive:"#0a0b0e"}),t.carRed=Jt("#c22a22"),t.mirror=new Wo({matcap:tp(["#4a5563","#93a3b8","#dfe9f5","#ffffff"]),flatShading:!0});let i=o=>new an({color:o});t.neonP=i("#ff6db4"),t.neonB=i("#58c8ff"),t.neonG=i("#86f5a4"),t.neonY=i("#ffdc5e");let r=(o,a,l)=>{let c=Oe(o,a,l,1);return c.wrapS=c.wrapT=mn,new an({map:c})};t.screen=r(256,192,(o,a,l)=>{o.fillStyle="#0c1830",o.fillRect(0,0,a,l),o.strokeStyle="#5fe0ff",o.lineWidth=3,o.beginPath();for(let c=0;c<=16;c++)o.lineTo(c*16,150-c*5-n()*34);o.stroke();for(let c=0;c<8;c++)o.fillStyle=c%2?"#ffcf5a":"#6ff0a0",o.fillRect(18+c*28,178,16,-10-n()*40);o.fillStyle="#e8f6ff",o.font="700 22px system-ui, sans-serif",o.fillText("Всё идёт. Куда?",16,32)}),t.screen2=r(256,192,(o,a,l)=>{o.fillStyle="#1a0f2c",o.fillRect(0,0,a,l),o.fillStyle="#86f5a4";for(let c=0;c<9;c++)o.fillRect(20+c*25,26,12,12);o.fillStyle="#ffdc5e";for(let c=0;c<6;c++)o.fillRect(34+c*34,66,14,14);o.fillStyle="#ff6db4",o.fillRect(112,160,34,12),o.fillRect(124,148,10,12),o.fillStyle="#fff",o.font="700 20px system-ui, sans-serif",o.fillText("СЧЁТ 000001",58,122)}),t.screenMap=r(256,192,(o,a,l)=>{o.fillStyle="#0d2a36",o.fillRect(0,0,a,l),o.fillStyle="#2f7d68";for(let c=0;c<6;c++){let u=20+n()*216,f=50+n()*110;for(let d=0;d<14;d++)o.beginPath(),o.arc(u,f,5+n()*9,0,7),o.fill(),u+=(n()-.5)*26,f+=(n()-.5)*18}o.strokeStyle="rgba(140,230,255,.3)",o.lineWidth=1;for(let c=1;c<8;c++)o.strokeRect(c*32,0,0,l),o.strokeRect(0,c*24,a,0);o.fillStyle="#ff6a5a",o.beginPath(),o.arc(128,96,7,0,7),o.fill(),o.fillStyle="#fff",o.font="700 20px system-ui, sans-serif",o.fillText("Мы примерно тут",48,30)}),t.stars=new an({map:Oe(512,512,(o,a,l)=>{o.fillStyle="#0b1030",o.fillRect(0,0,a,l);for(let c=0;c<320;c++)o.fillStyle=`rgba(255,${230+n()*25|0},${190+n()*65|0},${.3+n()*.7})`,o.beginPath(),o.arc(n()*a,n()*l,.5+n()*n()*2.6,0,7),o.fill();o.fillStyle="rgba(150,170,255,.05)";for(let c=0;c<60;c++){let u=n();o.beginPath(),o.arc(u*a,l*(.2+u*.6)+(n()-.5)*90,20+n()*40,0,7),o.fill()}},8)});let s=Oe(8,64,(o,a,l)=>{let c=o.createLinearGradient(0,0,0,l);c.addColorStop(0,"rgba(20,14,8,0)"),c.addColorStop(.6,"rgba(20,14,8,.12)"),c.addColorStop(1,"rgba(20,14,8,.38)"),o.fillStyle=c,o.fillRect(0,0,a,l)});return s.wrapS=s.wrapT=mn,t.ao=new an({map:s,transparent:!0,depthWrite:!1,toneMapped:!1}),t.shade=new an({transparent:!0,depthWrite:!1,toneMapped:!1,map:(()=>{let o=Oe(128,128,a=>{let l=a.createRadialGradient(64,64,8,64,64,64);l.addColorStop(0,"rgba(15,10,5,.5)"),l.addColorStop(.6,"rgba(15,10,5,.28)"),l.addColorStop(1,"rgba(15,10,5,0)"),a.fillStyle=l,a.fillRect(0,0,128,128)});return o.wrapS=o.wrapT=mn,o})()}),t}var Zo=class{constructor(t){this.M=t,this.bins=new Map}add(t,e,i=0,r=0,s=0,o=0,a=1,l=1,c=1){let u=e.index?e.toNonIndexed():e.clone();for(let f of Object.keys(u.attributes))["position","normal","uv"].includes(f)||u.deleteAttribute(f);u.applyMatrix4(new De().compose(new W(i,r,s),new yi().setFromEuler(new $n(0,o,0)),new W(a,l,c))),this.bins.has(t)||this.bins.set(t,[]),this.bins.get(t).push(u)}box(t,e,i,r,s,o,a,l=0){this.add(t,new Ne(s,o,a),e,i,r,l)}slab(t,e,i,r,s,o,a,l=0){this.box(t,e,i+o/2,r,s,o,a,l)}cyl(t,e,i,r,s,o,a,l=16){this.add(t,new Pe(o,s,a,l),e,i+a/2,r)}ball(t,e,i,r,s,o=14){this.add(t,new An(s,o,Math.max(6,o*.7|0)),e,i,r)}quad(t,e,i=[[0,0],[1,0],[1,1],[0,1]],r){let s=new je,o=[0,1,2,0,2,3],a=[],l=[],c=[];if(!r){let u=new W(...e[0]),f=new W(...e[1]).sub(u),d=new W(...e[3]).sub(u);r=f.cross(d).normalize().toArray()}for(let u of o)a.push(...e[u]),l.push(...i[u]),c.push(...Array.isArray(r[0])?r[u]:r);s.setAttribute("position",new be(a,3)),s.setAttribute("normal",new be(c,3)),s.setAttribute("uv",new be(l,2)),this.bins.has(t)||this.bins.set(t,[]),this.bins.get(t).push(s)}floor(t,e,i,r,s,o,a=!0){let l=[[e,-s],[i,-s],[i,-r],[e,-r]],c=[[e,o,s],[i,o,s],[i,o,r],[e,o,r]];a?this.quad(t,c,l):this.quad(t,[c[3],c[2],c[1],c[0]],[l[3],l[2],l[1],l[0]])}build(t,e=new Set,i=new Map){for(let[r,s]of this.bins){let o=new Le(Qd(s),r);o.castShadow=!e.has(r),o.receiveShadow=!(r.isMeshBasicMaterial||r.isMeshMatcapMaterial),o.renderOrder=i.get(r)||0,o.matrixAutoUpdate=!1,t.add(o)}this.bins.clear()}};var Pl={ffffff:"000KAwAuywCtEwyvCwCzAxyxIwyvywCtApIqzsysCrBvxvzwyvIwzuywDtCwxvDwxvHvBuBvwv5w4w5w5w4w5w.ca00ECCyEAEwxvAwzyCwCzCwwvAwAsMwCAywwxzwBrAwAxAAAwAzBwxvxwxxxwxvAwDszwAyyzAxyxywKGzwwvxuBuJnAwAzxwztyvAyAwACyywByyEwyxywyyEwAAAwBsywAtBwAsyvCBAwzyxzzwzuyyywyywyAwwbwb.8I0ctAzAsAwAACwAEvAzxyzwyuyszmzswsssvwtypwps.8G0iuurwsspxsBoAoEyEyyAyywzyLuyuAwyxyvxptsutxuzs.6X0ovDyxwAyzEzCwzyxyzuyAzvAtBywoxsqqvuwutqtwrwtwtsuwuywzwzuypu.8W0HxBDwAxzwxtzuBxzzzwyqvwwsuwvwwquwsssyousHsz.6W0usyuwowsAwzqzwBAzuCyyxzCwyuzyywytCwxuBrytyswuswqr.8c0QwxGDxwyuzwAzAwBCxzwAAAwABwxoAuAwwmuowosomwuApuuyjyuy.7w0LuuuwsztwuutwtsswtytErzuzuyswtytuuwwyswwzyAuzyzwAuxwACAywCswqyuUyEowsBs.9x0IqwuAvysuturwuzwxyBwDAAyxywxvxsBszsyswuyu.300OswsyuwttuwuxtAtukItywyvAwyBzyxwAAvyxwyACwAuytyuwtuvwrCsywxyxyyxzBACyAyzzzCyyywyryuyvymyqweArytwrztwqvwssur.8X0OxKCwyyyAByBCxwxuwoqrwptqtw.8b0SvxuzuCyzywAyywCDwAuywAuytCuywyxxvBzyzwxsAtyxCwAuyqCqysusutvqsprwssuwszqr.bi0UwyyzwzuytwvAAyyywCywyDAwDrxtwpsuomss.2F1pvuuuvtsxvvvtvvsuuuyosswwuysyoCqwsDmFwyuwwAAyyBAzAxGwFBDwvursAuCpyvyyAwzv.8Z10vFAAAzxwDAzsvsuuqtuvwuutuv.3810wEuyuCrEvPIFyxAtwsArwurpwqysDqxsrwvqtuws.8612wwvytyrAvyvAxAwzuBuysywzAzyAABEwzuExwsrtxuwtvuyuyqCowsrqpuuw.7r17vwqDuMsBuDwywwAzAwCsAvyuyxzwwrxwAwxuvuusxuppsq.3q1cuCqBuzwBzBxBsBxArAwwBBEwAzDxyzyyywCtypzuBwzuwuttvrwivvwlxvwtrwwyowtupwru.6W1dvxxAuyrAvyzxzBwAyzwBCAzvAwyuxwypAqyf.6F1llDwMuywxywAAAxAGyEyyywAtypHowqvwqsvsuswsusvuswqr.7p1IBEwyyxCwAvAyywFuBtwvwuqqvsssvsqsuwwyyAwzuxswwAuyuwuwuy.1J1wpysytDpDwzwxwCtytywzyAyxyywByxwFyyyAzwBtAswuxuvoxuxqEovszsyvwtssto.2-1IuywDvDBvxxwAxAtByCvxswuywAsCwCCvyxyxvDxyzwzuAuupyvzuBwyxyxuCBwzyyuAuxuwtutuqysBuylustvswrsowuwomoq.7M1WwxCAGzzBzyCwyxyAwzCxwysyyDCxyuAwAyyywwyuwsysAqAuwsvuwovwwsswuuswszqvtttvuvvuwruvnvtyrwrC.6s1MsAoywIyxwFywuCywyCAwCAywyuAyywzszwwovuwstsqfuvtwts.3P1WwyyxDxADyyywytwsutqpuxuxrw.7G1SoywAqAwGAyyAwxuCqBpCzIyywyywGyzsxsxuBwyuDwArypwqnoEmwusu.1R1YvwoEwAuCyBtEByAzwywzyxwCAyCAxwysuoxrwvBwyuAwzyypwrsstwpxuswtxvwrvurs.301YnwvAqCwAuAwyuywyyyywAtBwztAvurwuzu.3Y1-qwuuuwuAuzqzwGyyzwxyzwzsywCxAtzqrs.7Y23qDvABAABuFzyzzExzsxsxuAwwuuszuxutwuvwsttpwuurr.3B2hrzwAAEwxtArzwEAAyyAwzyBBAxywxvwszryuzuyuvuxktuvrwqvuqxsyvwtuuwuv.2V2kswrzuwuBsywAuyuwtzyAwxuzwByABACwAwCqCtyuxttrxtvsswuxttwuzo.6o2ouyuBAxAzwEzEzyywyrAtxtwqutwttutwtxrs.8G2EusttttuutwtyswowwAsAtxqvxExAzwyuEwAywyEyAtAvCp.6U2CyDxzBBDyBzCvzvyswutpunqvwxuuuwmD.9G2WqsmvvvwsvtstsuuuvstuqAlutBsBtwrwqCsysyovuzsxrGvBwBxzzwAszAzwBqFuyyAyyzwxyyAwyuAwyyAzACyxIyAtFxwuvuwsysFkzvvs.8i2OuuoxsxttvluuuwwyqAqwtzrxwysBwxHzxyvznGuAwAAwwvBvDsHwBAywwsyqCnAtxu.7o2PuztAswwyzAyxzxBAADAxwqEmzswulutu.f43iuywzyyzwxtut.4E4JuxuxqzsCswwyBAvAxwxAyyCwyvwpwuuszswuxu.4v5cwxxwBzvAyyywDsAwDBywytuqpowputswsBtxvAuytx.1o5cwDuzsAwxyyywAzyAwAwxAwABAxyzzyxwEqwvsvutwottwuvwstwtyuwuswssqwuu.4A5fovvxrwuxwAwwuDyywzAvxtzrBwxvyu.4-5lvxwyzDzxzAywwtytusuu.505wuDsBwyCCIAzwAuywCCzCyyCzywztxwyyzwtowsCqysAtwsvvpusAsstwtAswrstnuvuwsyqwuywAwxuwus.fs5EwywAwCuywwBzzzCGwyDwxvywwussurwqzswuvvusuuquuxuw.3e5FswuywzAwyu.3H6euutwuwuywBwxBwAs.eC6AqCpApCuCuAwAywAAAEyyAyAAOwvmtswvyvwrAtwuqqusssvtwtytwv.9y6UyIAzxztAwEtAvwwCwxwzxxzwCrAwywxAzzCwyuzxBvAyxwwuAqAzzwvqzrwromvsvuwtBrvsswsyswuwqwuyowsuqwusuw.8Z70vwmIpEmExBuywzyAwAwyyzHwBzzwCqAvwjvssoxszqwsvvyvvs.2o78wxCzzuvssw.8g7awGsCuAsEzAAvxvywCCxAzyywAsxswsutxuwpxuDswusuuwqususs.eR7bvxyGBAwBBBwAGwytzpwsvsuwtutysqryqp.fP7ouwmCtwosswuyqwuCtCryqwvywyABxCuztwswwJBzywzsDuxvwryuzuByyzvzwEyzAwEAAwCsynvwvrtqwtzswjzp.d07suvsxqwtuvwrAruqDsxuyuutytttxpqswuywJyzwAqAwByzyAywAzwzwyAwBzywwtzsxrBtyqAuCuGnyvxtztzvCq.ao7AvutxstvwtAwAtwvuqxsvsyuwqswsoyqAsvuywyBBwAxywyuApAtAswsAwFADyxztzwyuGwAswvyuCtGtGvEtzwzxyyxwwkvuxo.7T7DvywxwCwxwByxwHuyqwwHAzyCxwysyvJvLGJxwtuuwuAqwuswuuqvopuwtrvsArwsyqttqxsslw.b77EtwuwsvqzuyswtuvwoCwByyAxAAxCzyCwCuwqzuupztEwwu.8k7KuywBsBwAyAEEAxAwAyywyuCwxtsswtpsuuwtyrutuwsAuxstvs.aq7LwLywzAzwxyxzwxAwwyywCsywwuuuwqssswtsvs.cV8cqpxrqrsuuvuvqzuAwyuysywysAwAuyrtsvtuwstvvxwLwxwBGzAvAAyvAwyyxAxwyuBuzrKwyvyuwu.eQ8buDuIAAAzAxCCAvAzwCywwByyKwyvDwwqxuAwyyywyxEwwdqkwsvvwvtwsAqwrsrwtqvqyuwuuuuwswuywCsyqyuyswtuvwsy.aq7-wDyyyAwyyywywxwyuAwABzAxywyvCwBuwvwsvtwrusvsuwoAwtuwtuvstwsr.bm88uwtyrystuvuuwuuuqyswwysuvyvyyByBwAyywAszmxvxwxFGAHyzxwzqBuzwAyywCrAwAAAwztwsliwmxu.8y8mwyyyyAAwAzCwyxMvDsAvAtwvvvspvsrxsvosuwuwssuwqEqwvxvA.ex86suuwuyrwuypuryqwtutwsyquwAwyqAuAwEEyGDMxAyywyuyvEwwtxvvuqrusyuxtztEs.ep8gtCwxEFwyuAmwvyxyywAzAwKFCwCuBxzuIwvrvupwtsosqqxixswsoysAuvvvtw.dj8orutsvuwsswvyosvwuwwMvytyiwsBuxuytwtrsvuAvCFxwxAxyyAwEDywAsAwyzADywxvCwBqyrysvuwsyswsys.5R8onwsBsArzrwuyswvyuwvuuwuywDAwAvyywxAAAwwvywxxzwxxAwyuzvCwwryuwuuuwsvtyt.5S8owCuyyAuAAzuzvAAvxvyvywzuywxxyCBwxvyxywCvCwxvxtwruunwvurwrstqwuouvw.c08swCBEAwxxywxvBwxmtuswqwsu",ff0000:"ai32uICDAFwyuAwyuxwFCCwzsywzuzyAAxyyyAyyIzytywAzywAvAtzvyxzAGwAyEwAvwuyuAuyuyswtyswuutxrvuyvvuzswwuussurCsBtwvxvxqvtssqvtznxsuvupsmxsrtwrAsulyqsnwpwrw.745YqwswmkqwtxtAwzACwxvylBksuwsysEuywytABExzxxyzwAuytxvAtzwyFJAwDqxsxsDoywxsvuCsCtAwyyyzywwyyzzvCsyrwtuwwuvuwuxuvvzvvuAuxswuvwwq.7y6IvywyyAxwwzsAwAyyzFxxwvyvwrxtwrxwwquo.6X6MwAxwwyAAwyyxwvyuwuuuxuss.787ovupxuxuwwyuzxByxBvAsywxs",c6a1ff:"2642wwyyAxyzyzwBvyuyvABEzwBuFEAuAsKwzzxywAyxyyywAwzyzwzuxwyuyxwryuAwysAuCwwuCwxuAyxyAwyzxxCwwptvutwtwwwuyuywwsCwwvyvwsvtxvwuyszuzuDyxuwswuuwosuswusswwrurusxsvwyuysuwwiwuxwAuzuCuxuvuuuwuyrrvtAswvrrrutwsttxtytwpwvwvwrqsvwBwyqBwzByxzuztwxBuztwpwsCswvytw",ad00ff:"dc3cvwuyruwysysvuutv5xrvvysyssuwuyswvwtwvwuwpyvEtAvwvxuwtzuzwzBywyyyuAuwwyywuEywwBwxtGtAqywyxxzxyyAxwxywyyxwzyxwxxywDqDwxxywztEwyvyuywxuAxwvvwyrztBwzyFnxwxvwuAsyqGszsxquuAsuoysus.7K6JszwxxxwzxxwByxAByxyuvvysvpuuwvrs",ac00ff:"d74cwAxwxyywzuxwywvsvwuutxux.d34sBwwwCsyuuvmxwuvw",ffe37c:"9w3vpuqwvxwyrwvvrvtwuusuwsssswoytsxvtttwuuvwvywuuwwyswuyuysytttvuAtwusswvysAwCwztzvwwwtyvwwyuxrBtywwyxwAyxwIwyAyuywCuxwxyyyvxxvyyywzzxxuCxyvyuywwvBvxuyuywwuAxyxvxwxyxBAvzxxyzvAxwyEyxytywwxwwAuwxwxywwuwtwvwuwvztwtxuxoyvvtztxxyvztxuAsyvytxyzvxuAxzuuuyuwxzwytzvwvywxuywxxwwwtvuxwysxwxs",fd8a00:"530OwAxwyyywxvxxwswwvxttwuvw",fc8a00:"4p0MtAuwtAtytAsAuwrCuyuwwxwxuxwBwIwyyzuzwCxyxwxyvwwxxwDFzwyvyxywzAyyvxxwBBzwEyxxvxzywyzAAAAwwuvvxvwtCsyzxwwuzuzxDvwwvxvzCwwuywwuxwxwytyvxuvrvvvsuuwwvytuwtyvwuwwuswswuuwyvwvuvvtxuwxyvwuywwuwvwvuwwusqwuuwwyuusswsuwusuvutvwuupvvxpwoqwuvvxvwt",fd8b00:"4R0UqwtxswvzzwyyzwwuxvAw",ff7c0f:"1I5iwCxyzxvzzyyzwzvwvwwwwzyxyyxwxwCywxIwwxCwysuvyvzsvquwwuuwtsrwsyssuvwvuwtupwvu.bK76sutwuuuwtsvszuwtrvvurwutptuuqwszqvwyswuwwuowuxuvoEuwuuswuyuwuywAsBwFDCwyxxyByysywAuwxzyxxAwAywwzAxCvAtwwytzwzyCwwvDsFzAAyByvytAuBwAAxwAqwsvvwtsrFnwuCq",ffbd00:"dg1GsspyvvtwtzutsvsyqwsywyvuuwtyswowuzwxuxuCvyqzrwuysuwvwqrtvutvsssvnGuEpCpAowuyrwvwwyCFyzwzwxyAyywyzyAxAsDwxxywBsAwCywxyvyzCyAAyxwuzvxvyuAwGpwxzwzwAuHsDqEwAsyvyswqutwsAtyxwmztzw",d69219:"4B5MxDuxuwuyuwuAwAyCyywwCDzxzywAwwwywwxFpAvvwyuyxAyyBwxuCwAAwyzwzuDwzuAwAAxwBAxzAwzzwCAyyACwyvAzHvEpDswvolsvwvuwuuvwvvvwvxuwuwuswqyryvwqyuAvwryvwvuvwvvvtrrxvvuuuwuztvpsvuuuvuvuvususwsyuuqwuuuwsrqtswuAquuvuw",c1f386:"be4PxBzwwuyyyyCwzuxyywwuAwyyzwyAxwzwxuywwyuwwxCwyzyywxyzAxxxwyxwywzAxyxwxyxxvxwyBwxvxwxuwtyvyxwuyvwsytywwuzwxwAwywxvxrywwuyuwqxsxwwuuwwquwuspvttwuyvwvssxqnyqwwyuyuvoxvwvuwwvyuwtzvxvxipuvqtqwwxqwuzwyywvyxyvEuwtAvE.aR4CuwvutyvuuyuvsywzszqEwyyxuywzzzvByzxwzAywwuzvwvxuEwzyxuywAqywyuxwxuCwvuxwwsswwyuwuusuusuwwqxwwu",c0f387:"e35QvvwvuwwwtztxuytwvytvwyDwyyAwwtwwyuxuxw","0300e8":"ai1MvAtAwAEyxyvAyBvxvAyyAwxyxAzwzywAuywywwwMwMAwBzzxAwyuDxBtAwyzAyEvCAAACwyvCuAvyyxwxqukysywxtxvwuAowupspwsAluvAuxqvuvvtvwuutkvwwuuvwvstwtuwooowutsuqquwwvsutwuttv",deea05:"4429sCtyvByCwyAyuCwDAwyxAAyAuEAyyBwzrExzwyzxzwytyvEwxxAxzzAvyuyuzuwuzuxuBsCsyryvwqzuwuxuxqzswowuwsuqxuuvtxszuwttvwoAsAqwuuwuuvutrwnCsusrqttt",deeb04:"543IwAyEywwAACywwuyuywAywyzwzsxpBtwuoqwsuvmwsxwyuwuy","00ffda":"6k2xwzvApyrBvAuxuyuvotuutwtyvywzyyxzvxxxuywyAAwAzABwAAywAuwvGFyEyyxvxxyyyyuyvApAsuswwCyAywyyCACvyxyxwxAAwwyxxxxwwwAuxuAuxvyxywxsBswsyuvstssswuxrxvyswsvwwuvwwututqwuutwrwusuuvussvsusqxuvtwrst.8g5yuwsyvypxvxvzyxwxyzyyyyAwAqAsurwv",ffe100:"9S0QswuuquwusuuwuywyvxxyuxtCrzwzuwwAuwwywwwDoDwyyyszvwvxuwuzuxwCyywCywwyuwwBszrwtAsyuwwCyywAzwxvBvAuFxBvyuxxywwxBwzuKwxvDuwtywwuuswuyuyswsuwwrwvwuCswsyvwpyqwtuvwrzsvtwwusuwst",379412:"ao2CqvwvtvtwwxswvwtsuwuusxuyuBuBsxvEqEvAyyuyuxvyrCuBuwwCwwwAzyzywytAvDzzwyxwyyywAuAwAywyCvCtxwxwxwxyCwAsywAywmwvysyvwsuswvutqqwswuwvypyuzwxwFwxowksu","7fb7ec":"1S46gEtAwyxwuywyxwnEwyqAvAvwwMxwvyBEwCzxyyCvBABxyuxxDyxxxwwvCyCCywyuywxvxxyuwstuuwvuvuvuwvuvxuttuvusysAswuztzvwmAtwrsqwszrwsutvwturwvxrvuyuu","7ba54b":"dY7CqxuxuwsyouusqvqxtuvuuwvwowpwrAuAtwuBsyuzvwtzuxxyzxwxyxBBxyuxwzCzAvAyEwyywCECwAuzwBvyvwwAywBsCqFuvnyvxuxuwvBtwtxvwgzsxwEoxs",b5aa06:"c07KsxuwvxuwrwuyuwszsytwvxtwwwuyvwuzwzyxvDvxuwuHwHxwxxxzBAzDtAyABCwyBwDDywxvywwuwvyvxuvvyvwuxuxxwwytAswuxuwvyvvututowuytxrvmwosowuysAuwuwu",fd8c5a:"564CvAyAxEuAuAwEywwyxyxAwxuEAxxABxCsyxAICyywyuyuyxxxxwxyzvytywyyAwAuAvCsCvxsvuuuwtvvwstsuwuvsxuuuwuvpxvvuvrwrqwsxsvuwwstwruwrspvvuqxvu",e6ca39:"aq0OuAuwuFuAwzxzvzwAvxvwuxxzxvxyxyywyyzwxyywyywyywwyAyzyzwAywyyyywwuyyDDxEuzFEwyywzuAwwvyvAxyvzwBuxuxvCrwuuwwvsvowwutuvswuuwsqquoqswssxqvvusyvwuyuwsvuxvuvwsuuwvsruutwuwrruwszuvwx",ffbc73:"eW7quuswvwgwrqqvtrtpvvtwwxsxwAuxwxqAsxwxuzvwvzAywywyuzwzyAsCnGvIyyCwyuAwwyFwxvyvFyxvBvvsyuyuBwxwywwvwlwwwtyvwvyuAvBqBwwuAw","7febb2":"3I2YssqvsuututwpswsuysvupwuxwyxxwBrxwxszwAsyuwwyuwwwsyuysApwrsusuuuwvywyuArCwAwyyvyyxzzAywwyywywwwxvxxAyAACwwuAwwvAvAywxBwyzzwyyAxyuxrzuAuyuywyqytAtysyw",f3b385:"9A6KswwyovqxxytAwvsxrButvwuzwByAwzwxuwwzwzyxvxvywuuwuBwxwyyyxxvxyxwywxwGyywyywvAywwCvxuvuwwJAzwyAxysywxvxwwuyvytywEpyvyuwsutuwwzwwwuuuwwxwwstuBtvvyvwsutyuywwuywvuwmvuyvxxxywwytqtwpvvvsuuwuyuzyxuwvuvwuyx",fef9b4:"1W1MwBszwxCyxyBBwIyxyvEwyywyzyvBwxwyuAAwyzwwytywzyxwwvyyzwxuywwtyuytxvvoyqwsuvwvvwrqsuvuswutlvrurwwuuwtu.ci5qwyyyzyxzCxzyBzCvzuAwDsxuxvwvsuyowtuwutswwxuwwvuwwvtwwuvupwvxuwvyvwvBrAuz",f1d44b:"eI6AuCzzxyyywxwxwxCAyAsCvwwEBvzzvyzxzxxuzywyyxAvCzxzvxywwxAwAuwxyvxyzwwyywxvxxCwysAuwvuxwuwqtstwuuwuuwwuuuwqutuuwwvxvuuvwxvtsvtsuwwyusuwuuwtrwvxuuvxvuvvswtwtttxty","7febec":"2i4yuwsAwGtytxwzrBvBBAzEywxyzxyzwAuywxAAAyyvwyywCzwtzuDjwuuvwuyvutxvvvwuwvwlzsxtuvwvAryorwrCswqswuqw","9f162c":"462MrurAsyvywAuCrwvuuwuAsAwwtzsDuysyuytyvywyuyuCtywBxxwxCvyyywyvwtyvwtxrBtxwxyzwHwyuywAwwvxxywzyywwxywwvAwxuyuwuxvwuusvvwuzqyuwuvsrrytwrut",ffe19c:"800usyuxtwvutwvxvwvyvwvyrwvwswwywxwEyxwyuywuuwwyvyxCuyvxxxsywywxwxyywyyyCFAzAxyzzxAwxvxvwvxvwouvyoytxxAvxvwuywwswsywxwwuzuuuyvytyuvutwuuvwtsws",b49872:"eU1KwywztxtAuxuBuyuxwyvwxzqyuAtwwyxwwyCwwwCwyyyyzAyvvvAqywwvyxBtxxvwwyzwyywCywxvywxvAwwqyuwswwwsuwwqwwwutspuuvwtssuwvuvw.e426uwuAsyvxtwwxxywyvwwzxxvwwyvwwzzxzzvyyxvyxAwwyuCwAuwwuwwuAvwruuuwwsuvyuwuyvwuwwwtsvuu.eP2uvyzCxwAwwsywwvsvuu",b49972:"ev2KtwwAxyvGywwuyuxqywvutwvvxv","007aaf":"9a1ktwvusvwvuwutwvsuuwuyuCuytwtAuywxuzwysAtwvyowuwsDwxyywCyxzwyzzwxxzwzuAwGzzuywwtzuBwyvxwwqvstsxwwsxuvuEqzw",d23f32:"7O3zutqrotuwtwvxtvuqvwvutuwsmywywxszswwyqwwEuzwxuxxBzxyywxyAwACwyyywyyywCsBwywBuBuxuCwwvAvAs",e6a900:"6r5ArwuuuxvvwutwuwwytvvxuwuAswvwuwvzwztBvvuyuAvwsCzExwAAwyxwyAywwyAxyvwszuyrBrAwwwzwxyyvyyAwGswtuwuswsyuwuutuwuuwuvvvuvv",ffb4d2:"bm4xwtuuwouvqwuxsuusuwoBswstwwvyvxuwuvvwvxwvrwpBuzwyvwwABAwyyyAuwuAuywCwyyywCBwxwDxxwxzxxxxwwvAwAryxxxywwryuwuAtwu",f6e84b:"cO4MvAxAuwwDuxuxwBwzzxEyBAyEuxwyyyAvwwEwzwwvxvwtyvwsywwuwpyrtwvuwvtvxuuuwuuvstxuvssw",d9d5a3:"2s2zuxuxqvuuswvutwsysxwAzCsDvIyCywvyxxwxywxyBwFqxsCpynywAqwvttvs",ba008a:"8V2rxBExwxAvwvzwxvywyzxAByAAyDGxCAywztynzsyvypAuwuvttxuwqAryvurxvvuwwuqvwvuwwunxvxtwvuswqyvx",b4ffde:"2p3bsvtAuwuzuvwuuwtAuCwAuyvwwCtzxzyyvAszvywFvAAvxvwAywyuwqyuwvuwuzvvxuwwztywyuzwysAuEwytwtsuwuywwrvwvxvwwvCqxxyswuuwuuvwuuxuuu",fb8a00:"4r0MwyxwvwvABAxwxyywxyyyCvvttwwuwvvwvvssss.4J0WyAAwBAyBAAADyyxwxuxyyCzwwuvuxvuuwtqouuqqwtqruwuy",fa8a00:"571wvyxAxwwyxxwBxywyxwuyxzzBxwwuyxwBywwywwyvwrvwxuuwwsuwwutswtvuwuutwswu",fb8b00:"4U2bwxwxwxyxAvywwvyvuuuwwvuwuy","70695a":"dy1KywyuAyAtwusuqwvxwyvw","70695b":"dE1YvAyyzwyuws",726858:"dx2btuuwtttwuAzEvyoywywwwyvyvCuCtytwtAxyEyBsxvCvwuztwtzsxwBrxsxvwq","71695a":"dK2VuvtvnxuyuwvBzxxvAvzwyvCvwv",fe5e59:"4-5wvqvwpqrvnBtuuwvyrwvyvArAwyyxDEGwyxBwBuwxAwwvyw",f1d05e:"bL7avwuAsBwyqDwwzAxEwwsCuxxCBwxvzwyuytywwvAwwxAwwvywyuAwwuwnvvvuuuutuuwvuswvtv",f2df56:"6e5fvzBGvyBywxAwAxxywyxwwyDCBwztzpxwxmsuwuuttrpwwxuwtzrulwvv",b29873:"eW1ItyvAvzywyvvsyuywxyywBBwzxyDwwxwyyvxywyxywAxywyxyuAuBuvuwwADwxuwuzovmuwxuvuwuuuquuvspuvutuw",b29874:"dS2cxyxwwwAwwuBuxuxyxwwvxxzwwzxxwytAwyyxuzxyAwvtwrysyswwuursuwvuuwtAvwrA",b29974:"f22cswuyuvwyuwvxvxuBuyxyvAAxwxAxuxwwyxuytwwzDuwuyvCvyswuAtwvuwuvwqwvuu.ed2rtwwCsxwyuxqxwyExxvzvwuAuwtwwwtvv.ey2OuxwBuywyuxwvvwwzBvyvwuyq",b19875:"ew2gwyywCwwvyxAyAAywwutttvwutwvvtv",fd00ff:"9V2owrvvsxuyuwszswvvtwwvsvvvruvvpwwxswvvowvxuwwxmxytAvwvzwxvywwvywwxGwwvzwxvwxFwzuJwxvyywyywyywwwoywvuxwwuwvtvrysyiwuyswuuuwwytvuxjwryvwuwuyvwvwuzyByywyywxxzwwuExyvxwxuywwyExwvywxvxvxyBxyyywyyFyAvztywxu",f7d20f:"fq4dwtstuvsAuAvwtyuxtAtxvyswvyowwvuwwxyyAwwyAvzxzwDtBxxyzwzuBswtyvuu",f8d210:"eu4tuvwupxszvvswwBuyxxywxvCvAtywyuyw.f04EuvuxwvqwwxsywwuwuyqwruvxwzuytwvyxwzwyvAxAuyyywxvzvyuAwAszw",f6d110:"dY4Sywyvyxyuywwuwwuuqwwyux",f0ff7b:"4M4vuzvwvzsxwAwwwyzxvAxztxwyyxuxwxuwwyyyxxywxrEwyywAwBywwyBBxAzywyzyxvxswvvuxusmxwygwsuuxvwvvvtxwvuwwvtwqovxuu",fb00ff:"9W2jqqtwwrvwvyqwvwkwwytwvwwwwuqwuyswwyswvutwwwvwvwuwwyuwvyrwwBxxBuwwHuxwwwxwzwwyywwuDwxwwwAyyyAwxyxwywwyAuAxytxwxwxwzuywwyxw",b2ffdd:"2q3aqurAtwvyxAzwxuyuxwztyzyw",b3ffde:"2a3eqwwEvwwAsAwyxwvAvyuwwAxwxzwxwysyvAwAxwwyvwwyvxwzuyBxwvxwxxzwyvwquwuyuwxuvpytAswsuuwuytwrAsynzt",b3ffe0:"2t3osywytywyxyywwuCswuvw.2q3KuwwuvwvwuwvyvvuxtyvytwtAuwsywCxwAsywxuxwzwwuyvwvyvytEw",f3b487:"9i6MywxxxwxvDwxyywwtyvwvswvxswwvuvsx",f3b486:"9w78wyyywGyxwlywwtvwvv.917XvxyywyuxwByxzzywxvwvuvutwovv",b9eb81:"1g2UtBvywvvwvyxCxwxxvxwAvAxwvxwxvywyAwBxytzwCyyqwsrqvuywwsuwusswus",bef389:"bg4TwxAxyAzwxtByywvsmxuuwvuwvx",bff388:"aQ57wuuwvxnwwywxBvxxzxzu",d9a469:"aj1tvDAywBCzyywyDwHGywyyAwxuvvyvwtuvwusssusuwusuuwqtuwuruwwuuwuu","05ac27":"6U5quywFtyxxtzwAyzAyzBAwwxCwxryuxtuvwtuswqvvptus","058adc":"6L54sBvzByxAAAwyywwwyvwuywwzywwzAAzwwvtswvArwprutrqtrv",c5b121:"461ZyBuCyyCACBAxBsywzuwtutsxsvuwrsvsuwwututw",fff9b2:"cS5ewwwyyxwzxwvAwCywwsysvrvv",fddd40:"803amwsxuzyzwyqzwyvuvwwzCzACzuzuxuwmDswu",f4036f:"8M2ivwszvFuywzAAwzywzwBsyquqss",cad42b:"7l33vGzzxxyCCtAAzwBsAvwvwvuvxutwsyqwqqus",ffe19b:"7A0AuwwGwywCxwxuwyyvwtwtuuzvxsst",ffe19a:"8410uwwzuxswuyvAxywwxuFq",eed44e:"fu6TxzxxyywCyywxxwxuusxuvuuuwvuu",ffafec:"4m4XtxvyuyuwwAvywyzAywyAywytzxAsvvuwutwsuuyvvuux","80ebb5":"2x3gyzzxAzwyywxxDwxvzxxuvuswuxswutvvvwuuuvuv.2U3kwywyAuxyywxyAvwxywCCzvxtuwttvxvuvwuuswuutw",b1ab06:"bC8-wyxxBxyzzxzwywwtswwxvwpq","7eebf3":"2O4ytxvDsAwAywwuAq.2G5auwwBxxpIuAwzxwzsypAq","0708f5":"1t5IxCwyCwAyyyzwwttvssuwuvus","7cb8f1":"1S46swsApysAwyzvytEsyvAv.1A4muwmIqAwCywwsCrxvEo",f6d59f:"6R2UvwvztywByCyywAywytyvwusswryvwrvv",b8eb86:"1q31wAwxwyCBwzuywxywyuuostvr",b3eeef:"1x5UvzwBBAxzxBzvwtvvxpvwvs",b2eef1:"1v5SwyzwCBwzyyuywByvwrytuqos",b1eff2:"1u5YwywyuxwxByzAwyAwuqqsxs",dffd1e:"763cpstwwAsAxyFuyuxw",edd063:"bL7axzEFyBABywwusswuropq",aea910:"2o5zwzyAxwzwyrswwv"},ju=[["cccee7",297,88,"3-0woEsEoDwBAABKwGsOwIBAEyCAOAKFwxCCyCAxVxDuEyzswqzqywuoysxhB7welwokvmsqimkupqwutsmwrDrzgwuy"],["babcd5",122,124,"2u0GewsBpArBrznDtwvEvwvIwMwMsAmDuAoDsynutAvNxwyzxFtRywyyAwAyCyGwHsNjyvClDtFwBvBryswoxowfxtywwqzvxozvxowvwcCtwswkqtuwsrtp"],["e3e2f2",545,157,"7G1WwCyzyDCIwMqKxHDxCAMvCAQzyzCyIxOuwkutuny9BrzqCmwsuwwsnmnqmwqwqumwtulwiAtApA"],["e3e2f2",382,117,"5V0VoArBoywUrRtTsLwAAFBzRxByxxGxzuAwxuMsvauowgvkwizqxrytwsspqtssqwpu"],["e3e2f2",200,97,"3F0WqvtxwuowqmoqqwkKmzwKqBwSlWwPvJAwzswvyvCqzwCtKxIwBsDpDtIoxuxizoxfvptswu"],["abaee3",408,213,"6v2AjykCmwqMuMwKBHwAHPyDKxIrMxypztxsAsyqDpxtwkooqnlmvsml"],["babcd5",322,183,"5Y2GnuhwwuswutuvwtuwutqwuuvunyuymwwuowwyoumEeDuPywwAzyxEyxwAEwxtFwyyDwxyKuIxxzQvxvDtIvxwwlCfyu"],["abaee3",447,135,"6u1gwAsEwQxSyEwMxywACwMAAwCtGvDAExPlGuumvusktqwtquuulxruguopuvrsvssuupqqsr"],["abaee3",109,223,"2k2EiwrysAvCbMjApwmsrwvzuNHBCDxCzyvGtzwFyyyCTxBzyAwByxAwAtwqynw7DdD4Bk"],["abaee3",230,151,"4G2nqopphqmuksqsrwrAsywxuwszuwrynFqxevkBmFqzwEMB_xJsMwAvPxPxOpEp"],["cccee7",232,196,"4d2GvukxmukwoyiwizwyuxwyuwwzsCtGvxwSGwAvKwGyOGBwzuKqJjtfqoyt"],["cccee7",486,224,"8E3aeuwuswqtgxssowuumwwyswsAuDqzqxmzwIqDsFnIvCzywxDxxyBwCuNuNuwoxuxtCnSvCxFkxvyrzuCvDp"],["abaee3",326,362,"5U5mpuuuasmwmyewoypCpyvywAyBwHnHvGAzCwzuFuKqIwCAOzDwFuxsx9AoCr"],["babcd5",316,414,"5I64iymuuuqwqtiviCkzuxwByzwEuzvDtxvRBCywAAAyCwyuAwwuCuysDwwuzwKuCtwsuswtCrIjAk"],["abaee3",151,319,"1Q4CwFyBwzsHwFAzCwAzwJxyDuMxCrCwHrGvysDtAtwssmkisussjwmsmpqvjwwy"],["abaee3",213,256,"2U3suzuNsIsAwAIGEGACyCMxLAxxCwAmwrAoAfwjtjrskquwuuqugw"],["e3e2f2",389,295,"6V43ptdvlBmuqymKuDsDsCvypEqyuBuxuGqCwCWBxyExzqxuzuxuBuCqwquuwqvwzpytAwyyBwBuEhAtwvAuGlywws"],["e3e2f2",164,206,"2m2CuyvFqLvEqOwCEEIEKMAwBqzjyjysxvxdBfCpwr6wfrww"],["babcd5",57,250,"0A3mtEwCyBwHtIyUxAzAEyCwxuzwCwwtzvxtCtywAqDswotuwpzqxntuvqqqko"],["e3e2f2",90,297,"0Q4xwKCxDAxCAEAxAzCwDszwCADwzuAwAmwnutwpAryswrqtwrutst8vqAuzkFuy"],["cccee7",279,293,"3I4EwACAxBCwzvKwKCGyIuXnwrqqvsrswvvvrprwsAnwgpnqaxuBsEwC"],["babcd5",156,268,"243wsIwAxxvRuEwCuywBJxDzHDDzIvCBAwAqEvyuwsropqurorssusqsuswtswqqprrrur"],["babcd5",275,249,"3S3AvCzGwMuAwBFvxyEwwuAwwyAwyywyDxxxzywyzwwxJxDswmm7vsuwttwqswvqsvwrtvwtuuwuswtBsxwytz"],["e3e2f2",325,222,"4l3fxEABwyCCAFAAADCwxvBvEoEtOwOtIxwqvvtovilwszmyjvtvawntiwuy"],["e3e2f2",118,376,"2l5wtujxtxuCsyjwqsdyuCqAwAAzwzzwyyxOyyEwyuKyCuEwyuGuyuwtDpxsAuwouuwo"],["babcd5",461,182,"7Q2slyryuyrytAsxovsskxqz8swBHIyBFEEICAJuxuFuwqzuywxuxwwuyuGwxkBk"],["e3e2f2",220,316,"2U4HwCBBBCAEwCyyCwAyFwDywyAyyyCwKpwnrkvvwsqpuwutaqcwsx"],["abaee3",331,260,"5M3EixwxpxcwnAqCozuyxEBGwDMRCCAwxuxuyhyvygCpEqAoEn"],["cccee7",362,272,"5W3GowoDrFlHwxsAuKuAuKuywAOyCvEpAozuChyvwuxwzqBtwrurqnto"],["babcd5",256,367,"3R5gvzsxuyqwwGwAsxwBuywBAAwxEExAFIBzxzBwBuyoCqwuyuCoCowmsotuvuoqos"],["abaee3",63,338,"0Q4LpHvyuywCyzxPBEzxxyyxCECyyADwzsAtytvotuuvurwryvwswnlrtowqtupt"],["e3e2f2",51,191,"102uqwuCqAuBqxuAiEwCyxABxAxwyIYwykxvwqvvxavn"],["babcd5",103,343,"1h56vIuzwCCDyAOuAzAxKwAvwpuuwktsowsnrvuyrwrtlxvy"],["babcd5",325,320,"5x4O7uqyvyowvyoxwxmywwwBEDCzyDOwwvJvypBrwszu"],["e3e2f2",327,454,"5q6P2CpBnAvzwABDxBBxyuMxNxxnytwc"],["babcd5",171,357,"2X5khyoAoxpBwAzAzMBwAuEsCwyyAvynyrBtwotv"],["e3e2f2",272,414,"4j64rwtAtDszvWBDyDAwBszuxmApxpyqwrup"],["abaee3",283,460,"4a6YwGyyyFyywHEuJyHpwrtopqqsswvrrrswsA"],["cccee7",212,345,"2W5gwBAxwzyxxyLwzAzxxzzyABCxAmwksswucwwspvrw"],["fcfcfe",211,254,"3g3KwyuwrBuBwBvxwCyACzIwAnyrwpusrstu"],["fcfcfe",502,243,"883G8vuxuDtzvAwEyxAwErCuytwtCuAu"],["fcfcfe",256,363,"3O5IwAyyCyEwEtytwssorvpwqDwy"],["fcfcfe",80,386,"195QwNzFyyFuxrvjvtsvss"]],np="9c1SnrfwttkwuujxkAsBqAkumyrskxdtikoouqsspnxttrlnkuuukwozqCgBsuqmvltsilitmlmwqCsygxqzoEqGoEjwtvokssowkKmzmrqnkupyqCrysCeHuLwOvOrBoBuAmEkwtAvGjKvzqzoCqzsAwBEEwyyBwDuEwCyFwJuCxVxzAACzCxxzvFoKwEyAwCvCzFKKCzzAzywKkwwAIwACAzCuzxNvCxEuExCtCwyuxsHjAxyzywAACwCsAwwtywygyuBszqEuAyMMzCGGFKEEAyyAuEwHCDxCvIBCxCyAuAyAIwCxKqztzwAuGyFvByDwxnytxbtstnQbxoyuw6ymFkwsHkAuAswsEqysCwxvwttwKaMgJoPwMtCxGrCryuywwtyxAsEnytGiCwEoMyxwNvwvxktsvqx8CqyrCnxqro";var sp=[],Xi=class{constructor(t,e,i,r={}){Object.assign(this,{zone:t,W:e,H:i,x:0,y:0,row:0,jobs:[],map:null}),this.mat=new an({toneMapped:!1,color:"#77746c",...r}),sp.push(this)}put(t,e,i){this.x+t>this.W&&(this.x=0,this.y+=this.row,this.row=0);let r=this.x,s=this.y;this.x+=t,this.row=Math.max(this.row,e),s+e>this.H&&console.error("лист полон",this.zone,s+e,this.H),this.jobs.push([r,s,t,e,i]);let o=.6;return[(r+o)/this.W,1-(s+e-o)/this.H,(r+t-o)/this.W,1-(s+o)/this.H]}wake(){if(this.map)return;let t=document.createElement("canvas");t.width=this.W,t.height=this.H;let e=t.getContext("2d");for(let[r,s,o,a,l]of this.jobs)e.save(),e.beginPath(),e.rect(r,s,o,a),e.clip(),e.translate(r,s),l(e,o,a),e.restore();let i=this.map=new Xn(t);i.colorSpace=rn,i.anisotropy=8,this.mat.map=i,this.mat.color.set("#ffffff"),this.mat.needsUpdate=!0}sleep(){this.map&&(this.map.dispose(),this.map.image.width=1,this.map=this.mat.map=null,this.mat.color.set("#77746c"),this.mat.needsUpdate=!0)}},qg={mhall:n=>(n>-4?"mm ":"")+(n<4?"mr":""),tun:n=>(Math.abs(n)>8?"mu ":"")+(Math.abs(n+7.5)>7?"sit":""),sit:()=>"mu",club:n=>"mu "+(n>5?"sit":""),mmod:n=>"mr "+(n<-13?"mu":""),mtv:n=>"mu mr "+(n<-27?"mm":""),mroad:n=>"mm "+(n>13?"mu":"")};function rp(n,t,e){let i=(qg[t]?.(e)||"").split(" ");for(let r of sp)n.includes(r.zone)?i.includes(r.zone)||r.wake():r.sleep()}var Xg="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_",op={};[...Xg].forEach((n,t)=>{op[n]=t});function ro(n){let t=s=>op[n[s]],e=t(0)*64+t(1),i=t(2)*64+t(3),r=[[e,i]];for(let s=4;s<n.length;s+=2)e+=t(s)-32,i+=t(s+1)-32,r.push([e,i]);return r}var ap=(n,t)=>{n.beginPath(),t.forEach(([e,i],r)=>r?n.lineTo(e,i):n.moveTo(e,i)),n.closePath()},Yg=[["Данорисия",542,236,17],["Винезия",705,233,17],["Кирландия",706,172,11,"#fff"],["Назиландия",791,238,14,"#fff"],["Кимония",292,98,16],["Ламария",200,250,16],["Мейва",748,304,13],["Мотивистан",293,172,12],["Челсвик",638,206,12,"#fff"],["Нарвия",246,205,9,"#fff"],["Артостан",113,296,12],["Квасленд",412,222,11],["Берланда",466,226,9,"#fff"],["Кадима",418,405,12,"#fff"],["Лерсика",84,190,9],["Южная Лерсика",84,224,7],["Дакарт",277,335,7,0,1],["Андрос",373,81,8],["Кербия",600,144,8],["Трелия",606,164,7,"#fff"],["Кудрия",670,118,8,0,1],["Акментора",700,459,13],["Менесия",152,322,9]];function ip(n,t,e,i=!0){let r=t/1080;n.save(),n.fillStyle="#8ec3d6",n.fillRect(0,0,t,e),n.scale(r,e/602),n.strokeStyle="rgba(255,255,255,.28)",n.lineWidth=.7;for(let s=1;s<12;s++)n.beginPath(),n.moveTo(s*90,0),n.lineTo(s*90,602),n.stroke();for(let s=1;s<7;s++)n.beginPath(),n.moveTo(0,s*86),n.lineTo(1080,s*86),n.stroke();n.lineJoin="round";for(let s of[0,1])for(let o in Pl)for(let a of Pl[o].split("."))ap(n,ro(a)),s?(n.fillStyle="#"+(o==="ffffff"?"f1ece0":o),n.fill(),n.fillStyle="rgba(255,250,235,.24)",n.fill(),n.strokeStyle="#3a332a",n.lineWidth=1,n.stroke()):(n.strokeStyle="rgba(30,70,90,.35)",n.lineWidth=7,n.stroke());if(i)for(let[s,o,a,l,c,u]of Yg)n.font=`700 ${l}px Georgia, serif`,n.textAlign="center",n.textBaseline="middle",n.lineWidth=l*.28,n.strokeStyle=c?"rgba(20,16,30,.75)":"rgba(255,250,235,.85)",n.strokeText(s,o,a-(u?9:0)),n.fillStyle=c||"#221c14",n.fillText(s,o,a-(u?9:0));n.restore()}var qi=(...n)=>(t,e,i)=>{let r=0;for(let o=1;o<n.length;o+=2)r+=n[o];let s=0;for(let o=0;o<n.length;o+=2)t.fillStyle=n[o],t.fillRect(0,s,e,n[o+1]/r*i+1),s+=n[o+1]/r*i},so=(...n)=>(t,e,i)=>{let r=0;n.forEach(s=>{t.fillStyle=s,t.fillRect(r,0,e/n.length+1,i),r+=e/n.length})},ar=(n,t,e,i,r,s,o=.4,a=-Math.PI/2)=>{n.fillStyle=s,n.beginPath();for(let l=0;l<r*2;l++){let c=a+l*Math.PI/r,u=l%2?i*o:i;n.lineTo(t+Math.cos(c)*u,e+Math.sin(c)*u)}n.closePath(),n.fill()},Qu=(n,t,e,i,r="#c8102e",s="#8f0b20")=>{n.strokeStyle="#2d6b2f",n.lineWidth=i*.2,n.beginPath(),n.moveTo(t,e),n.lineTo(t,e+i*2.1),n.stroke();for(let o=0;o<6;o++)n.fillStyle=o%2?r:s,n.beginPath(),n.arc(t+Math.cos(o*1.05)*i*.45,e+Math.sin(o*1.05)*i*.45,i*.62,0,7),n.fill();n.fillStyle=s,n.beginPath(),n.arc(t,e,i*.36,0,7),n.fill(),n.fillStyle=r,n.beginPath(),n.arc(t,e,i*.18,0,7),n.fill()},th={dnr:(n,t,e)=>{n.fillStyle="#f2cf3a",n.fillRect(0,0,t,e),n.fillStyle="#5db4e4",n.beginPath(),n.moveTo(0,0),n.lineTo(t*.36,e/2),n.lineTo(0,e),n.fill(),n.fillStyle="#c8102e",n.fillRect(t*.8,0,t*.2,e),Qu(n,t*.55,e*.3,e*.1),n.strokeStyle="#c8102e",n.lineCap="round",n.lineWidth=e*.11;for(let i of[-1,1])n.beginPath(),n.moveTo(t*.55+i*t*.15,e*.76),n.lineTo(t*.55+i*t*.03,e*.68),n.stroke();n.lineWidth=e*.035;for(let i=0;i<3;i++)n.strokeStyle=i%2?"#c8102e":"#8f0b20",n.beginPath(),n.moveTo(t*.52+i*t*.018,e*.62),n.lineTo(t*.55+i*t*.018,e*.74),n.stroke()},vin:qi("#0066dd",16,"#e0032e",68,"#ffdd00",16),krl:(n,t,e)=>{n.fillStyle="#fff",n.fillRect(0,0,t,e),n.fillStyle="#111",n.fillRect(0,0,t/2,e/2),n.fillRect(t/2,e/2,t/2,e/2),n.fillStyle="#ffee00",n.fillRect(t/2-5,0,10,e),n.fillRect(0,e/2-5,t,10)},nzd:(n,t,e)=>{qi("#ffee00",1,"#2060c4",1)(n,t,e);let i=e*.23,r=t/2,s=e/2;n.fillStyle="#1a55b8",n.strokeStyle="#ffd700",n.lineWidth=5,n.beginPath(),n.moveTo(r-i,s-i*1.15),n.lineTo(r+i,s-i*1.15),n.lineTo(r+i,s+i*.3),n.quadraticCurveTo(r+i*.8,s+i,r,s+i*1.4),n.quadraticCurveTo(r-i*.8,s+i,r-i,s+i*.3),n.closePath(),n.fill(),n.stroke(),n.strokeStyle="#ffd700",n.lineWidth=8,n.beginPath(),n.moveTo(r-i*.5,s+i*.55),n.lineTo(r,s-i*.75),n.lineTo(r+i*.5,s+i*.55),n.stroke()},kmn:(n,t,e)=>{n.fillStyle="#fff",n.fillRect(0,0,t,e),n.fillStyle="#1c2f80",n.fillRect(0,0,t*.245,e),n.fillRect(t*.755,0,t*.245,e)},lmr:qi("#357a08",33,"#f5a000",36,"#357a08",33),mev:(n,t,e)=>{so("#002a66","#d42a12")(n,t,e),ar(n,t/2,e/2,e*.46,16,"#ffcf30",.55),n.fillStyle="#002a66",n.beginPath(),n.arc(t/2,e/2,e*.19,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.ellipse(t/2,e/2+4,e*.045,e*.11,0,0,7),n.fill();for(let i of[-1,1])n.beginPath(),n.moveTo(t/2,e*.47),n.quadraticCurveTo(t/2+i*e*.15,e*.34,t/2+i*e*.15,e*.5),n.quadraticCurveTo(t/2+i*e*.08,e*.52,t/2,e*.57),n.fill()},nrv:(n,t,e)=>{qi("#1e2f80",33,"#fff",34,"#1e2f80",33)(n,t,e),n.fillStyle="#7fae2a";for(let i of[-1,1])for(let r=0;r<10;r++){let s=Math.PI/2-i*(.25+r*.25),o=t/2+Math.cos(s)*e*.28,a=e/2+Math.sin(s)*e*.28;for(let l of[-.6,.6])n.save(),n.translate(o,a),n.rotate(s+Math.PI/2*-i+l),n.beginPath(),n.ellipse(9,0,11,4,0,0,7),n.fill(),n.restore()}},art:(n,t,e)=>{qi("#fff",30,"#0058c0",32,"#22b53c",30)(n,t,e);let i=t/2,r=e*.4,s=e*.012;n.fillStyle="#c8102e",n.fillRect(i-9*s,r,17*s,30*s),n.beginPath(),n.roundRect(i-16*s,r-18*s,32*s,24*s,6*s),n.fill(),n.strokeStyle="#fff",n.lineWidth=2.5;for(let o=-1;o<2;o++)n.beginPath(),n.moveTo(i+o*8*s,r-17*s),n.lineTo(i+o*8*s,r-6*s),n.stroke();n.beginPath(),n.moveTo(i-15*s,r-5*s),n.lineTo(i+8*s,r-5*s),n.stroke(),Qu(n,t*.22,e*.78,e*.075),Qu(n,t*.78,e*.78,e*.075)},anr:(n,t,e)=>{so("#fff","#2060c4")(n,t,e),ar(n,t*.25,e*.31,e*.25,8,"#f5c518",.36),ar(n,t*.25,e*.31,e*.14,4,"#d99a00",.4)},inf:qi("#e01010",33,"#a0d030",34,"#6b4a20",33),dkt:(n,t,e)=>{qi("#007888",33,"#ffd020",34,"#007888",33)(n,t,e),n.fillStyle="#111",n.beginPath(),n.moveTo(0,0),n.lineTo(t*.4,e/2),n.lineTo(0,e),n.fill()},lrs:(n,t,e)=>{qi("#0b2d5c",28,"#eceff3",44,"#0b2d5c",28)(n,t,e),n.fillStyle="#0b2d5c",n.fillRect(t*.385,0,t*.23,e),n.strokeStyle="#d2a32c",n.lineWidth=7;let i=t/2;n.beginPath(),n.moveTo(i,e*.26),n.lineTo(i,e*.76),n.moveTo(i-18,e*.32),n.lineTo(i-18,e*.5),n.quadraticCurveTo(i,e*.62,i+18,e*.5),n.lineTo(i+18,e*.32),n.stroke();for(let r of[-18,0,18])n.fillStyle="#d2a32c",n.beginPath(),n.moveTo(i+r,e*(r?.24:.17)),n.lineTo(i+r+9,e*(r?.37:.3)),n.lineTo(i+r-9,e*(r?.37:.3)),n.fill()},nkm:qi("#050505",33,"#fff",34,"#069a0c",33),kdr:so("#a00c10","#fff","#a00c10"),esm:so("#46167a","#ff0000","#ffc820"),akm:so("#e01010","#ffee10","#10a018"),kvs:qi("#000",38,"#fff",20,"#1ccb0a",21,"#ffff00",21),mns:(n,t,e)=>{n.fillStyle="#fff",n.fillRect(0,0,t,e),n.fillStyle="#bb0030",n.beginPath(),n.arc(t/2,e/2,e*.3,0,7),n.fill(),ar(n,t/2,e/2,e*.165,5,"#ffff10")},mrn:(n,t,e)=>{so("#eebf14","#fff","#eebf14")(n,t,e);for(let i=0;i<12;i++)ar(n,t/2+Math.cos(i*.5236)*e*.2,e/2+Math.sin(i*.5236)*e*.2,7,5,"#111");ar(n,t/2,e/2,13,5,"#111")},afn:(n,t,e)=>{n.fillStyle="#5e0068",n.fillRect(0,0,t,e);let i=t/2,r=e/2,s=e*.33;n.strokeStyle=n.fillStyle="#f7e000",n.lineWidth=s*.13,n.beginPath(),n.arc(i,r,s,-1.2,2.1),n.stroke(),n.lineWidth=s*.07,n.beginPath(),n.arc(i,r,s*1.02,2.5,4.4),n.stroke();for(let a=0;a<7;a++){let l=2.5+a*.23;for(let c of[-.7,.7])n.save(),n.translate(i+Math.cos(l)*s*1.02,r+Math.sin(l)*s*1.02),n.rotate(l+Math.PI/2+c),n.beginPath(),n.ellipse(s*.1,0,s*.13,s*.045,0,0,7),n.fill(),n.restore()}let o=(...a)=>{n.beginPath(),a.forEach(([l,c],u)=>u?n.lineTo(i+l*s,r+c*s):n.moveTo(i+l*s,r+c*s)),n.closePath(),n.fill()};n.beginPath(),n.ellipse(i+s*.04,r-s*.28,s*.52,s*.42,0,Math.PI,0),n.fill(),o([-.5,-.3],[.62,-.3],[.62,-.18],[.5,-.12],[.66,.12],[.52,.17],[.54,.27],[.48,.33],[.5,.43],[.34,.5],[.2,.48],[.26,.82],[-.3,.82],[-.2,.45],[-.44,.1]),n.lineWidth=s*.11,n.beginPath(),n.arc(i-s*.02,r-s*.22,s*.68,Math.PI*.95,Math.PI*1.75),n.stroke()}},Zg=[["dnr","Данорисия","Столица Карновск · 1,42 млрд человек",`46 субъектов и парламент
на 5000 мест. Главная река Дамур`],["vin","Винезия","Столица Лумоис · около 400 млн",`Флаг в Лумоисе висит
на флагштоке высотой 510 метров`],["krl","Кирландия","Столица Обураней · 8,8 млн км²",`Парламент на 500 мест.
Граница с Кудрией идёт по озеру`],["nzd","Назиландия","Столица Хмиенск · около 450 млн",`Первой высадилась на Спарту,
спутник Афины: 5 ноября 2025`],["kmn","Кимония","Столица Конт · около 600 млн",`До октября 2025 Конт
назывался Бухлово`],["lmr","Ламария","Столица Бургас · 26,9 млн км²",`Самая большая страна Афины.
На горнолыжный курорт едут миллионы`],["mev","Мейва","Столица Тертунья · 22,8 млн км²",`Вторая по площади,
30 официальных городов`],[null,"Мотивистан","Столица Моград · 39 млн человек",`В стране 9 городов. Вариантов флага
несколько, музей ждёт решения`],["nrv","Нарвия","Столица Сальвена",`Банкноты образца 2025 года:
от 1 до 500`],["art","Артостан","Столица Виденья",`Стоит на экваторе. Добывает платину
и свинец. Флагу с августа 2025`],["anr","Андрос","Столица Андросрим","Республика в орбите Кимонии"],["inf","Инарф","Столица Лонэр",`Королевство. До апреля 2023
назывался Завоностан`],["dkt","Дакарт","Столица Дэ-Портэ",`До марта 2025 года
назывался Даксония`],["lrs","Лерсика","Парламент на 113 мест",`Островное государство.
Город Порт-Морисбор, гавань Аквелла`],["nkm","Навакимония","Название с 15 августа 2025",`До этого страна
называлась Новокимонска`],["kdr","Кудрия","Автомобильный код KD",`С октября 2026 года
в Виндорском союзе`],["kvs","Квасленд","Просился в Виндорский союз",`Не взяли
по географическим причинам`],["esm","Эсмения","Автомобильный код EM",`Славянская страна,
с 2024 года Эсменская КР`],["mns","Менесия","Сосед Артостана",`В моде у неё своё древо:
133 фокуса`]],Jg=(n,t,e,i,r,s)=>{let o="",a=0;for(let l of t.split(" ")){let c=o?o+" "+l:l;n.measureText(c).width>r&&o?(n.fillText(o,e,i+a++*s),o=l):o=c}return n.fillText(o,e,i+a*s),a+1},wi=(n,t,e)=>(i,r,s)=>{let o=i.createLinearGradient(0,0,r,s);e?i.fillStyle="#1c2733":(o.addColorStop(0,"#f6f0df"),o.addColorStop(1,"#e6dcc2"),i.fillStyle=o),i.fillRect(0,0,r,s),i.strokeStyle=e?"#8fe3ff":"#b08a3c",i.lineWidth=5,i.strokeRect(9,9,r-18,s-18),i.textAlign="center",i.textBaseline="middle",i.fillStyle=e?"#e8f8ff":"#2c2114";let a=s*.24,l=t?t.split(`
`):[];do i.font=`700 ${a}px Georgia, serif`,a--;while(i.measureText(n).width>r-50);i.fillText(n,r/2,l.length?s*(l.length>2?.235:l.length>1?.27:.34):s/2);let c=s*(l.length>2?.13:.155);i.font=`400 ${c}px Georgia, serif`;for(let u of l)for(;i.measureText(u).width>r-44;)i.font=`400 ${--c}px Georgia, serif`;l.forEach((u,f)=>i.fillText(u,r/2,s*(l.length>2?.47:l.length>1?.55:.68)+f*c*1.32))},Il=[];function lp(n){let{M:t,zone:e,FB:i,HB:r,sit:s,tun:o,mhall:a,mmod:l,mroad:c,mtv:u,hall:f,F:d,H:p}=n,x=Math.cos,g=Math.sin,m=(...Z)=>n.B.add(...Z),y=ls(1313),S=(Z,lt,z,N,et,X,Y,nt,St=.06,Rt=0)=>{let R=new ln(Y,nt,Rt?14:1,1),ct=R.attributes.position,it=R.attributes.uv;for(let pt=0;pt<it.count;pt++)it.setXY(pt,lt[0]+(lt[2]-lt[0])*it.getX(pt),lt[1]+(lt[3]-lt[1])*it.getY(pt)),Rt&&ct.setZ(pt,Math.sin(ct.getX(pt)/Y*11)*Rt);if(m(Z.mat,R,z+g(X)*St,N,et+x(X)*St,X),St<.03&&St>.005){let pt=new Ne(Y+.02,nt+.02,.01);m(t.wood,pt,z+g(X)*(St-.0065),N,et+x(X)*(St-.0065),X)}},v=(Z,lt,z,N,et=0,X=3.3)=>{let Y=Z.uOf(lt,z);Z.block.push({u0:Y-N/2,u1:Y+N/2,v0:et,v1:X})},C=(Z,lt,z,N,et,X,Y,nt,St=0)=>{let Rt=new Ne(X,Y,nt);m(Z,Rt,lt+g(et)*St,z,N+x(et)*St,et)},P=(Z,lt,z,N,et,X,Y,nt,St,Rt=t.gold)=>{C(Rt,N,et,X,Y,nt+.12,St+.12,.05,.035),S(Z,lt,N,et,X,Y,nt,St,.066),z&&v(z,N,X,nt+.3,et-i-St/2-.15,et-i+St/2+.15)},T=i;e("dn",i,r,-1);let U=new Xi("sit",2048,1142),j=new Xi("sit",2048,2160,{side:gn});{let Z=U.put(2048,1142,(nt,St,Rt)=>ip(nt,St,Rt)),lt=-7.5,z=-8.5,N=10.6,et=N*602/1080;n.lamp(lt,z,.8),n.B.slab(t.wood,lt,T,z,N+.5,.02,et+.5),n.B.slab(t.gold,lt,T,z,N+.16,.024,et+.16);{let nt=new ln(N,et);nt.rotateX(-Math.PI/2),nt.rotateY(Math.PI),m(U.mat,nt,lt,T+.03,z)}P(U,Z,s.s,lt,T+2.14,-3,Math.PI,3.9,3.9*602/1080);let X=[[-14.05,-14.5,0],[-12.25,-14.5,0],[-10.45,-14.5,0],[-4.5,-14.5,0],[-2.7,-14.5,0],[-.95,-14.5,0],[-.25,-12.75,-Math.PI/2],[-.25,-11.05,-Math.PI/2],[-.25,-6.9,-Math.PI/2],[-.25,-5.1,-Math.PI/2],[-1.35,-3,Math.PI],[-3.1,-3,Math.PI],[-11.9,-3,Math.PI],[-13.65,-3,Math.PI],[-15.25,-4.6,Math.PI/2],[-15.25,-6.35,Math.PI/2],[-15.25,-8.1,Math.PI/2],[-15.25,-9.85,Math.PI/2],[-15.25,-11.6,Math.PI/2]],Y=nt=>nt===0?s.n:nt===Math.PI?s.s:nt>0?s.w:s.e;Zg.forEach(([nt,St,Rt,R],ct)=>{let[it,pt,At]=X[ct],Bt=j.put(300,200,(_t,Nt,L)=>{nt?th[nt](_t,Nt,L):(_t.fillStyle="#8d918f",_t.fillRect(0,0,Nt,L),_t.fillStyle="#f4efe2",_t.font="700 120px Georgia, serif",_t.textAlign="center",_t.textBaseline="middle",_t.fillText("?",Nt/2,L/2+6));for(let A=0;A<7;A++){let st=_t.createLinearGradient(A*Nt/3.5-Nt/14,0,A*Nt/3.5+Nt/5,0);st.addColorStop(0,"rgba(0,0,0,0)"),st.addColorStop(.5,"rgba(0,0,0,.13)"),st.addColorStop(1,"rgba(0,0,0,0)"),_t.fillStyle=st,_t.fillRect(0,0,Nt,L)}}),Mt=j.put(480,238,wi(St,Rt+`
`+R));S(j,Bt,it,T+2.62,pt,At,1.3,.87,.1,.022),((Nt,L,A,st,gt)=>{let Pt=new Pe(st,st,gt,8);Pt.rotateZ(Math.PI/2),m(Nt,Pt,it+g(At)*.1+x(At)*L,T+A,pt+x(At)*.1-g(At)*L,At)})(t.gold,0,3.09,.022,1.5),C(t.wood,it,T+1.62,pt,At,1.42,.74,.04,.06),S(j,Mt,it,T+1.62,pt,At,1.36,.675,.084),v(Y(At),it,pt,1.7)});{let nt=j.put(300,200,th.afn),St=j.put(480,238,wi("Планета Афина",`В полтора раза больше Земли.
Спутник: Спарта`,!0));S(j,nt,-5.05,T+2.35,-3,Math.PI,1.02,.68,.1,.02),S(j,St,-5.05,T+1.5,-3,Math.PI,1.02,.51,.07),v(s.s,-5.05,-3,1.2);let Rt=j.put(480,238,wi("Тихо! Идёт ситуация",`По карте на полу ходить можно,
границы не двигать`,!0));S(j,Rt,-10,T+1.95,-3,Math.PI,1.02,.51,.07),v(s.s,-10,-3,1.2)}n.plant(-14.7,-13.9+.3)}let Q=n.sign;Q("Музей Автора",2.55,T+2.15,-18,0,2.4,.6,"#5b1f24","#f0d58a",void 0,o.n),Q(`Вход свободный.
Выход тоже`,-2.3,T+2.15,-18,0,1.9,.6,"#23211f","#f4efe2","700 {s}px system-ui, sans-serif",o.n);let M=(Z,lt,z,N,et,X)=>{C(t.gold,Z,N+1.22,lt,z,1.62,2.44,.1,.05),C(t.stone,Z,N+1.14,lt,z,1.36,2.28,.1,.062);for(let nt of[-1,1]){let St=new Ne(.6,2.16,.03);St.translate(nt*.315,0,0),m(t.roof,St,Z+g(z)*.115,N+1.1,lt+x(z)*.115,z)}{let nt=new Ne(.12,.2,.03);nt.translate(1,0,0),m(t.gold,nt,Z+g(z)*.06,N+1.25,lt+x(z)*.06,z);let St=new An(.035,10,8);St.translate(1,0,0),m(t.fire,St,Z+g(z)*.08,N+1.27,lt+x(z)*.08,z)}Q(X,Z+g(z)*.04,N+2.68,lt+x(z)*.04,z,1.5,.36,"#23211f","#f0d58a","700 {s}px system-ui, sans-serif");let Y=et.uOf(Z,lt);et.block.push({u0:Y-1.2,u1:Y+1.2,v0:0,v1:2.95})};e("low",d,p,0),M(4.75,6.55,-Math.PI/2,d,f.e,"Лифт в музей");let I=["Холл: первые портреты и лифт","Галерея и библиотека: портреты","Большой зал: скромный памятник","Зал книги: собрание цитат","Штаб: мир Афины, карта и флаги","Музей: сайт, мод, дороги, мистер Т"],dt=(Z,lt,z)=>{Z.fillStyle="#f7f1e0",Z.fillRect(0,0,lt,z),Z.strokeStyle="#7c2a28",Z.lineWidth=6,Z.strokeRect(12,12,lt-24,z-24),Z.fillStyle="#7c2a28",Z.font="700 46px Georgia, serif",Z.textAlign="center",Z.textBaseline="middle",Z.fillText("Музей Автора: маршрут",lt/2,58),I.forEach((N,et)=>{let X=122+et*53;Z.fillStyle="#7c2a28",Z.beginPath(),Z.arc(56,X,21,0,7),Z.fill(),Z.fillStyle="#fff",Z.font="700 26px system-ui, sans-serif",Z.textAlign="center",Z.fillText(et+1,56,X+2),Z.fillStyle="#2c2114",Z.textAlign="left";let Y=30;do Z.font=`400 ${Y--}px Georgia, serif`;while(Z.measureText(N).width>lt-125);Z.fillText(N,92,X+1)}),Z.textAlign="center",Z.font="italic 400 24px Georgia, serif",Z.fillStyle="#6b5a40",Z.fillText("Экскурсовода нет. Утка есть, но молчит",lt/2,z-38)},Tt=new Xi("low",720,496),K=Tt.put(720,496,dt);{C(t.gold,-4.75,d+1.95,6.5,Math.PI/2,2.12,1.5,.05,.035),S(Tt,K,-4.75,d+1.95,6.5,Math.PI/2,2,1.38,.066);let Z=f.w.uOf(-4.75,6.5);f.w.block.push({u0:Z-1.15,u1:Z+1.15,v0:1.1,v1:2.8})}e("mu",i,r,-1);let xt=new Xi("mu",2048,1980),ut=-24.75;n.lamp(-4.5,ut,.75),n.lamp(4.5,ut,.75),n.B.slab(t.redEdge,0,T,-21.6,2.3,.012,6.2),n.B.slab(t.red,0,T,-21.6,2.1,.02,6.2),M(-6,-18.5,Math.PI,T,a.s,"Лифт в холл");{let Z=xt.put(2048,230,(N,et,X)=>{N.fillStyle="#5b1f24",N.fillRect(0,0,et,X),N.strokeStyle="#d9b869",N.lineWidth=8,N.strokeRect(16,16,et-32,X-32),N.fillStyle="#f0d58a",N.textAlign="center",N.textBaseline="middle",N.font="700 118px Georgia, serif",N.fillText("Музей Автора",et/2,98),N.font="italic 400 46px Georgia, serif",N.fillText("Автор жив и что-то делает прямо сейчас",et/2,184)});P(xt,Z,a.n,0,T+2.72,-31,0,7,.786);let lt=[["11 ноября 2026","Создан репозиторий сайта. Сайта ещё нет, планы уже есть"],["Ноябрь","Вики о мире Афины, генератор парламента, форум и чаты"],["Декабрь","Редактор анимации фронта, редактор схем, громкость Meet до 300 %"],["29 декабря","Открыт Белый дом. Девять портретов и один стол"],["30 декабря","Два корпуса, подвал, чат, книга цитат. Дом больше не похож на небольшой"],["Дальше","Место для следующего раза оставлено нарочно"]],z=xt.put(2048,330,(N,et,X)=>{N.fillStyle="#f4ecd8",N.fillRect(0,0,et,X),N.fillStyle="#7c2a28",N.fillRect(0,96,et,9),N.textAlign="center",N.textBaseline="middle",lt.forEach(([Y,nt],St)=>{let Rt=et*(St+.5)/lt.length;N.fillStyle=St===5?"#f4ecd8":"#7c2a28",N.beginPath(),N.arc(Rt,100,19,0,7),N.fill(),N.strokeStyle="#7c2a28",N.lineWidth=6,N.stroke(),N.fillStyle="#7c2a28",N.font="700 37px Georgia, serif",N.fillText(Y,Rt,46),N.fillStyle="#2c2114",N.font="400 28px Georgia, serif",Jg(N,nt,Rt,152,et/lt.length-26,36)})});P(xt,z,a.n,0,T+1.5,-31,0,8.6,1.386,t.wood)}{let Z=xt.put(720,496,dt);P(xt,Z,a.s,3.3,T+1.85,-18.5,Math.PI,2.1,1.447)}let Et=(Z,lt,z,N,et,X,Y,nt,St=t.trim,Rt)=>{n.shadow(lt,z,N+.8,N+.8),n.B.slab(St,lt,T,z,N,et,N),n.B.slab(t.gold,lt,T+et,z,N+.06,.03,N+.06),n.solid(lt,z,N+.06,N+.06,et+.03);let R=Z.put(480,238,wi(Y,nt)),ct=Math.min(.82,N-.08),it=ct*.496;return S(Z,R,lt+g(X)*N/2,T+et-it/2-.06,z+x(X)*N/2,X,ct,it,.012),T+et+.03},Ct=(Z,lt,z,N,et,X)=>{m(t.glass,new Ne(N,et,X),Z,lt+et/2,z);for(let Y of[-1,1])for(let nt of[-1,1])n.B.slab(t.gold,Z+Y*N/2,lt,z+nt*X/2,.02,et,.02)};{let z=T+.83;n.shadow(0,-26.4,4.4,2.6),n.B.slab(t.wood,0,T,-26.4,3.5,.8,1.5),n.B.slab(t.gold,0,T+.8,-26.4,3.56,.03,1.56),n.solid(0,-26.4,3.56,1.56,.83),n.B.slab(t.leaf2,0,z,-26.4,3.4,.02,1.4);let N=.027,et=(Y,nt,St,Rt,R,ct,it)=>n.B.slab(Y,0+nt*N,z+.02+ct*N,-26.4+(St+3)*N,Rt*N,it*N,R*N);et(t.trim,0,0,31,17,0,10.2),et(t.stone,0,0,32,18,10.2,.7),et(t.trim,0,-4,12,16,0,10.2);for(let Y of[-1,1]){et(t.trim,Y*23,0,15,17,0,5.6),et(t.stone,Y*23,0,15.6,17.6,5.6,.4),et(t.trim,Y*43.4,-5,25.6,26.5,0,10),et(t.stone,Y*43.4,-5,26.2,27,10,.6);for(let nt=0;nt<5;nt++)for(let St of[1,5.6])et(t.fake,Y*(34+nt*4.6),8.4,1.7,.3,St,3);for(let nt=0;nt<3;nt++)et(t.fake,Y*(19+nt*4),8.6,1.5,.3,1.2,3.2);for(let nt of[1,5.8])for(let St of[3.4,8,12.3])et(t.fake,Y*St,8.6,1.4,.3,nt,3)}et(t.trim,0,10.6,12,4.4,0,.9);for(let Y=0;Y<6;Y++)m(t.trim,new Pe(.013,.015,8.2*N,8),0+(Y-2.5)*2.2*N,z+.02+5*N,-26.4+15.4*N);et(t.trim,0,10.6,12.6,4.8,9.1,1);{let Y=new Pe(6.4*N,6.4*N,4.6*N,3);Y.rotateX(Math.PI/2),Y.rotateZ(0),Y.scale(1,.5,1),m(t.trim,Y,0,z+.02+11.6*N,-26.4+13.6*N)}et(t.red,0,14,2,14,0,.15),n.B.cyl(t.water,0,z+.02,-26.4+.6,.11,.11,.012,18),Ct(0,z,-26.4,3.4,.55,1.4);let X=xt.put(480,238,wi("Дом в доме",`Внутри, по слухам,
стоит ещё один такой же`));S(xt,X,0,T+.5,-26.4+.75,0,.9,.446,.012)}{let Z=[-6.6,-22.4];n.rugAt(Z[0],Z[1],2.2,2.2),n.armchair(Z[0],Z[1],Math.PI/2+Math.PI,t.leather);{let lt=xt.put(480,238,wi("То самое кресло",`Копия. На настоящем
сейчас придумывают дальше`));n.B.cyl(t.gold,Z[0]+1.35,T,Z[1]+.95,.16,.02,1,10);let z=new Ne(.72,.37,.03);z.rotateX(-.5),m(t.wood,z,Z[0]+1.35,T+1.05,Z[1]+.95,Math.PI/2);let N=new ln(.68,.337),et=N.attributes.uv;for(let X=0;X<4;X++)et.setXY(X,lt[0]+(lt[2]-lt[0])*et.getX(X),lt[1]+(lt[3]-lt[1])*et.getY(X));N.translate(0,0,.02),N.rotateX(-.5),m(xt.mat,N,Z[0]+1.35,T+1.05,Z[1]+.95,Math.PI/2),n.circles.push([Z[0]+1.35,Z[1]+.95,.16],1.05)}{let[lt,z]=[6.6,-22.2],N=Et(xt,lt,z,.9,.95,-Math.PI/2,"Кнопка «Готово»",`За всю историю сайта
не нажата ни разу`);n.B.cyl(t.dark,lt,N,z,.24,.22,.06,20),n.B.cyl(t.carRed,lt,N+.06,z,.17,.16,.08,20),Ct(lt,N,z,.7,.42,.7)}{let[lt,z]=[6.6,-27.6],N=Et(xt,lt,z,.9,.95,-Math.PI/2,"Следующая идея",`Витрина не пустая,
просто идея ещё сырая`);Ct(lt,N,z,.7,.7,.7),n.B.ball(t.water,lt,N+.012,z,.05,8)}{let[lt,z]=[-6.6,-27.6],N=Et(xt,lt,z,.9,.95,Math.PI/2,"Смотритель музея",`Работает за хлеб.
Всё видел, ничего не расскажет`);n.duck(lt,N,z,Math.PI/2,1.5,t.flower2),n.B.cyl(t.navy,lt+.32,N+.82,z,.15,.15,.09,14),n.B.cyl(t.dark,lt+.4,N+.815,z,.17,.17,.015,14)}{n.shadow(-3.6,-29.7,1.4,1.2);let N=T,et=[t.red,t.navy,t.green,t.leather,t.curtainRed,t.wood];for(let Y=0;Y<13;Y++)n.B.slab(et[Y%6],-3.6+(y()-.5)*.05,N,-29.7+(y()-.5)*.04,.74,.085,.5,(y()-.5)*.16),n.B.slab(t.paper,-3.6,N+.012,-29.7+.01,.69,.06,.5,0),N+=.09;n.solid(-3.6,-29.7,.78,.55,1.18);let X=xt.put(480,238,wi("Версии этого дома",`13 томов за два дня.
Читать лучше снизу`));S(xt,X,-3.6,T+.5,-29.7+.29,0,.62,.31,.02)}{n.shadow(3.7,-29.6,3,1.8),n.B.slab(t.wood,3.7,T,-29.6,2.3,.8,1.15),n.B.slab(t.gold,3.7,T+.8,-29.6,2.36,.03,1.21),n.solid(3.7,-29.6,2.36,1.21,.83),n.B.slab(t.paper,3.7,T+.83,-29.6,2.2,.01,1.05);let N=[[34,t.carRed],[22,t.rosePink],[18,t.neonY],[30,t.navy],[16,t.green]],et=N.reduce((R,ct)=>R+ct[0],0),X=[];for(let R=0;R<6;R++){let ct=.38+R*.11,it=Math.round(et*ct/(6*.655));for(let pt=0;pt<it;pt++)X.push([pt/(it-1),ct])}X.sort((R,ct)=>R[0]-ct[0]);let Y=0,nt=0,St=0;for(let[R,ct]of X){for(;St<4&&Y>=(nt+N[St][0])*X.length/et;)nt+=N[St++][0];Y++,n.B.ball(N[St][1],3.7-x(R*Math.PI)*ct,T+.88,-29.6+.42-g(R*Math.PI)*ct,.038,7)}let Rt=xt.put(480,238,wi("Генератор парламента",`Здесь мест немного.
На сайте влезает и пять тысяч`));S(xt,Rt,3.7,T+.5,-29.6+.575,0,.9,.446,.02)}}{let Z=(z,N,et)=>(X,Y,nt)=>{X.fillStyle="#20303f",X.fillRect(0,0,Y,nt),et(X,Y,nt-92),X.fillStyle="#f4ecd8",X.fillRect(0,nt-92,Y,92),X.fillStyle="#2c2114",X.textAlign="center",X.textBaseline="middle",X.font="700 34px Georgia, serif",X.fillText(z,Y/2,nt-62),X.font="400 23px Georgia, serif",X.fillText(N,Y/2,nt-26)},lt=[Z("Вики мира Афины","Страны, войны, выборы и один Автор",(z,N,et)=>{z.fillStyle="#fff",z.fillRect(60,26,N-120,et-40),z.fillStyle="#222",z.font="700 27px Georgia, serif",z.textAlign="left",z.fillText("Данорисия",80,62),z.fillStyle="#bbb",z.fillRect(80,80,N-160,2);for(let X=0;X<8;X++)z.fillStyle=X%3?"#c9ccd2":"#7f9fd8",z.fillRect(80,98+X*21,(X<6?175:N-175)-X*37%60,9);z.fillStyle="#eef0f4",z.fillRect(290,96,130,118),z.save(),z.translate(300,104),th.dnr(z,110,66),z.restore(),z.fillStyle="#c9ccd2";for(let X=0;X<3;X++)z.fillRect(302,180+X*11,100-X*18,5)}),Z("Редактор схем","Шестнадцать видов стрелок. Ни одной лишней",(z,N,et)=>{z.lineWidth=7;let X=["#ffcf5a","#6ff0a0","#58c8ff","#ff8fd0"],Y=[[95,70],[385,70],[95,210],[385,210],[240,140]];Y.slice(0,4).forEach(([nt,St],Rt)=>{z.strokeStyle=X[Rt],z.setLineDash(Rt%2?[16,10]:[]),z.beginPath(),z.moveTo(nt,St),z.quadraticCurveTo(240,St,240,140),z.stroke()}),z.setLineDash([]),Y.forEach(([nt,St],Rt)=>{z.fillStyle=Rt<4?X[Rt]:"#fff",z.beginPath(),z.roundRect(nt-62,St-30,124,60,12),z.fill()}),z.fillStyle="#20303f",z.font="700 25px system-ui, sans-serif",z.textAlign="center",["Идея","Карта","Мод","Видео","Сайт"].forEach((nt,St)=>z.fillText(nt,Y[St][0],Y[St][1]+3))}),Z("Громкость Meet: 300 %","Чтобы услышали даже на Спарте",(z,N,et)=>{let X=N/2,Y=et*.82,nt=165;for(let St=0;St<31;St++){let Rt=Math.PI*(1+St/30);z.strokeStyle=St<11?"#6ff0a0":St<21?"#ffcf5a":"#ff5a4a",z.lineWidth=9,z.beginPath(),z.moveTo(X+x(Rt)*nt,Y+g(Rt)*nt),z.lineTo(X+x(Rt)*(nt-28),Y+g(Rt)*(nt-28)),z.stroke()}z.strokeStyle="#fff",z.lineWidth=10,z.lineCap="round",z.beginPath(),z.moveTo(X,Y),z.lineTo(X+x(-.12)*128,Y+g(-.12)*128),z.stroke(),z.lineCap="butt",z.fillStyle="#fff",z.beginPath(),z.arc(X,Y,17,0,7),z.fill(),z.font="700 58px system-ui, sans-serif",z.textAlign="center",z.fillText("300",X,Y-62)}),Z("Форум и чаты","Говорить можно и голосом",(z,N,et)=>{let X=(Y,nt,St,Rt,R)=>{z.fillStyle=Rt,z.beginPath(),z.roundRect(Y,nt,St,52,24),z.fill(),z.beginPath(),z.moveTo(R?Y+14:Y+St-14,nt+30),z.lineTo(R?Y-12:Y+St+12,nt+60),z.lineTo(R?Y+44:Y+St-44,nt+50),z.fill(),z.fillStyle="rgba(20,30,40,.75)"};z.font="600 25px system-ui, sans-serif",z.textAlign="left",X(50,24,250,"#ffffff",1),z.fillText("Дом готов?",76,52),X(170,98,260,"#8fe08a",0),z.fillText("Почти",200,126),X(50,172,330,"#ffffff",1),z.fillText("Ты вчера так говорил",76,200)})];[[a.w,-9,-28.6,Math.PI/2],[a.w,-9,-25.1,Math.PI/2],[a.e,9,-28.6,-Math.PI/2],[a.e,9,-25.1,-Math.PI/2]].forEach(([z,N,et,X],Y)=>P(xt,xt.put(480,340,lt[Y]),z,N,T+2.05,et,X,1.9,1.346,t.wood)),Q("Зал мода",-9,T+2.2,-22.4,Math.PI/2,1.6,.45,"#23211f","#f4efe2","700 {s}px system-ui, sans-serif",a.w),Q("Зал дорог",9,T+2.2,-22.4,-Math.PI/2,1.6,.45,"#23211f","#f4efe2","700 {s}px system-ui, sans-serif",a.e)}e("mm",i,r,-1);let bt=new Xi("mm",2048,2048);n.lamp(-20.8,ut,.7),n.lamp(-13.2,ut,.7);let Ut=(Z,lt,z,N,et,X)=>(Y,nt,St)=>{Y.fillStyle="#1b2430",Y.fillRect(0,0,nt,St);let Rt=ls(Z),R=9,ct=[],it=lt;for(let _t=0;_t<R;_t++){let Nt=_t===R-1?it:Math.min(it,Math.round(lt/R*(_t===0?.45:_t===1?.8:1+.25*Math.sin(_t*1.3))));ct.push(Nt),it-=Nt}let pt=null,At=96,Bt=(St-132)/(R-1),Mt=[];ct.forEach((_t,Nt)=>{let L=[];for(let A=0;A<_t;A++){let st=[(A+.5)/_t*(nt-40)+20+(Rt()-.5)*8,At+Nt*Bt];if(L.push(st),pt){let gt=pt[Math.min(pt.length-1,(A+.5)/_t*pt.length|0)];Y.strokeStyle="rgba(200,210,220,.5)",Y.lineWidth=2,Y.beginPath(),Y.moveTo(gt[0],gt[1]),Y.lineTo(gt[0],st[1]-Bt/2),Y.lineTo(st[0],st[1]-Bt/2),Y.lineTo(st[0],st[1]),Y.stroke()}Mt.push(st)}pt=L}),Mt.forEach(([_t,Nt],L)=>{Y.fillStyle="#d9b869",Y.beginPath();for(let A=0;A<6;A++)Y.lineTo(_t+x(A*1.047)*15,Nt+g(A*1.047)*13);Y.fill(),Y.fillStyle=Rt()>.5?et:X,Y.beginPath();for(let A=0;A<6;A++)Y.lineTo(_t+x(A*1.047)*11.5,Nt+g(A*1.047)*9.5);Y.fill()}),Y.fillStyle="#f4ecd8",Y.textAlign="center",Y.textBaseline="middle",Y.font="700 38px Georgia, serif",Y.fillText(z,nt/2,34),Y.font="400 23px Georgia, serif",Y.fillStyle="#c9c1ac",Y.fillText(N,nt/2,68)};P(bt,bt.put(1024,480,Ut(11,137,"Артостан: 137 фокусов","Все на месте, можно пересчитать","#2f6fc0","#22a53c")),l.n,-20.7,T+1.98,-31,0,4.9,2.297,t.dark),P(bt,bt.put(1024,480,Ut(12,133,"Менесия: 133 фокуса","На четыре меньше. Менесия в курсе","#bb0030","#8a5a2a")),l.n,-13.3,T+1.98,-31,0,4.9,2.297,t.dark),P(bt,bt.put(900,330,(Z,lt,z)=>{let N=Z.createLinearGradient(0,0,lt,z);N.addColorStop(0,"#3b0f45"),N.addColorStop(1,"#15202c"),Z.fillStyle=N,Z.fillRect(0,0,lt,z),Z.fillStyle="#f7e27a",Z.textAlign="center",Z.textBaseline="middle",Z.font="700 92px Georgia, serif",Z.fillText("Afina World",lt/2,96),Z.fillStyle="#f4ecd8",Z.font="400 34px Georgia, serif",Z.fillText("Мод для Hearts of Iron IV, в котором вместо Земли Афина",lt/2,180),Z.font="700 34px system-ui, sans-serif",Z.fillStyle="#8fe3ff",Z.fillText("Версия 1.15.2, установлена 29 декабря 2026",lt/2,236),Z.font="italic 400 28px Georgia, serif",Z.fillStyle="#c9c1ac",Z.fillText("Следующая почти готова. Она всегда почти готова",lt/2,286)}),l.s,-17,T+2.05,-18.5,Math.PI,4.2,1.54);{n.shadow(-21.3,-22.4,4,2.8),n.B.slab(t.wood,-21.3,T,-22.4,3,.78,1.8),n.solid(-21.3,-22.4,3.06,1.86,.84),n.B.slab(t.gold,-21.3,T+.78,-22.4,3.06,.02,1.86);let z=T+.8,N=X=>.16*Math.sin(X*5)+.1*Math.sin(X*13+1);for(let X=0;X<18;X++){let Y=-23.25+X*.1,nt=N(X/17);n.B.slab(t.leaf2,-21.3-1.45+(1.45+nt)/2,z,Y,1.45+nt,.03,.101),n.B.slab(t.redEdge,-21.3+nt+(1.45-nt)/2,z,Y,1.45-nt,.03,.101),n.B.slab(t.carRed,-21.3+nt,z+.03,Y,.035,.014,.101)}let et=(X,Y,nt,St)=>{n.B.slab(St,X,z+.035,Y,.2,.05,.12),n.B.slab(St,X-nt*.01,z+.085,Y,.1,.04,.08);let Rt=new Pe(.008,.008,.13,6);Rt.rotateZ(Math.PI/2),m(t.dark,Rt,X+nt*.1,z+.105,Y);for(let R of[-1,1])n.B.slab(t.dark,X,z+.03,Y+R*.055,.21,.035,.025)};for(let X=0;X<7;X++){let Y=-23.099999999999998+X*.23;et(-21.3+N((Y- -22.4+.85)/1.7)-.3-X%3*.16,Y,1,t.green),X%2&&et(-21.3+N((Y- -22.4+.85)/1.7)+.34,Y,-1,t.stone)}for(let X=0;X<3;X++){n.B.slab(t.trim,-21.3-.95,z+.03,-22.4-.55+X*.55,.5,.01,.07);let Y=new Pe(.09,.09,.012,3);m(t.trim,Y,-21.3-.64,z+.036,-22.4-.55+X*.55,Math.PI/2)}S(bt,bt.put(480,238,wi("Редактор фронта",`На столе фронт стоит.
На экране и в редакторе едет`)),-21.3,T+.45,-22.4+.9,0,.9,.446,.014)}{let lt=new Xi("mm",1024,768),z=(R,ct,it,pt)=>{R.fillStyle="#9fc07f",R.fillRect(0,0,ct,it);let At=Bt=>ct*(.3+.4*pt)+16*Math.sin(Bt/17+1)+9*Math.sin(Bt/7+pt*2);R.fillStyle="#d2aa5c",R.beginPath(),R.moveTo(ct,0);for(let Bt=0;Bt<=it;Bt+=6)R.lineTo(At(Bt),Bt);R.lineTo(ct,it),R.fill(),R.strokeStyle="#c22a22",R.lineWidth=5,R.beginPath();for(let Bt=0;Bt<=it;Bt+=6)R.lineTo(At(Bt),Bt);R.stroke();for(let Bt=0;Bt<4;Bt++){let Mt=26+Bt*44,_t=At(Mt);R.fillStyle="#2f6b46",R.fillRect(_t-46,Mt-9,26,18),R.strokeStyle="#fff",R.lineWidth=2,R.strokeRect(_t-46,Mt-9,26,18),R.beginPath(),R.moveTo(_t-46,Mt-9),R.lineTo(_t-20,Mt+9),R.moveTo(_t-20,Mt-9),R.lineTo(_t-46,Mt+9),R.stroke(),R.fillStyle="#5b4a3a",R.fillRect(_t+18,Mt-9,26,18),R.strokeRect(_t+18,Mt-9,26,18)}R.fillStyle="rgba(0,0,0,.55)",R.fillRect(8,it-20,ct-16,9),R.fillStyle="#fff",R.fillRect(8,it-20,(ct-16)*pt,9)};for(let R=0;R<16;R++)lt.put(256,192,(ct,it,pt)=>z(ct,it,pt,R/15));let N=-24.5,et=-26.2,X=2.7,Y=2.02,nt=new ln(X,Y),St=nt.attributes.uv;for(let R=0;R<4;R++)St.setXY(R,St.getX(R)/4,St.getY(R)/4);C(t.dark,N,T+2.05,et,Math.PI/2,X+.16,Y+.16,.07,.04);let Rt=new Le(nt,lt.mat);Rt.position.set(N+.08,T+2.05,et),Rt.rotation.y=Math.PI/2,n.zones.push(["mm",Rt]),v(l.w,N,et,X+.4),Il.push({zone:"mm",fps:6,tick(R){if(!lt.map)return;let ct=Math.floor(R*6)%22,it=Math.min(15,ct);lt.map.offset.set(it%4/4,.75-(it/4|0)/4)}})}{let N=new Xi("mm",1024,512,{}),et=T+1.95;N.put(1024,512,(Rt,R,ct)=>ip(Rt,R,ct,!1)),n.shadow(-14,-24.6,3,3),n.B.cyl(t.wood,-14,T,-24.6,.75,.6,.5,24),n.B.cyl(t.gold,-14,T+.5,-24.6,.62,.62,.03,24),n.B.cyl(t.gold,-14,T+.5,-24.6,.05,.05,.5,10),n.circles.push([-14,-24.6,.85]);{let Rt=new Dn(1.05,.022,8,48);m(t.gold,Rt,-14,et,-24.6,.5)}let X=new vn,Y=new Le(new An(.95,40,26),N.mat),nt=new Le(new An(.13,16,12),t.stone),St=new vn;nt.position.set(.95+.55,.25,0),St.add(nt),X.add(Y,St),X.position.set(-14,et,-24.6),n.zones.push(["mm",X]),Il.push({zone:"mm",fps:20,tick(Rt){Y.rotation.y=Rt*.22,St.rotation.y=-Rt*.4}}),S(bt,bt.put(480,238,wi("Афина и Спарта",`Планета в полтора раза больше Земли
и её спутник`)),-14,T+.26,-24.6+.72,0,.74,.367,.02)}P(bt,bt.put(640,420,(Z,lt,z)=>{Z.fillStyle="#241c14",Z.fillRect(0,0,lt,z),Z.fillStyle="#f0d58a",Z.textAlign="center",Z.textBaseline="middle",Z.font="700 44px Georgia, serif",Z.fillText("Что внутри мода",lt/2,52),Z.textAlign="left",Z.font="400 31px Georgia, serif",Z.fillStyle="#f4ecd8",["Карта мира, снятая с карты Автора","Свои древа фокусов у стран","Кризисы, от которых не отмахнуться","Парламент и партии Данорисии","Мистер Т. Он в соседней комнате"].forEach((N,et)=>{Z.fillStyle="#d9b869",ar(Z,50,124+et*60,13,5,"#d9b869"),Z.fillStyle="#f4ecd8",Z.fillText(N,80,126+et*60)})}),l.e,-9.5,T+2,-26.4,-Math.PI/2,2.7,1.772,t.wood),n.bench2(-17.4,-28.2,0,t.navy),Q("Комната мистера Т",-24.5,T+2.2,-22.5,Math.PI/2,2,.45,"#120b1e","#ff8fd0","700 {s}px system-ui, sans-serif",l.w),n.plant(-10.1,-30.4),n.plant(-23.9,-30.4),e("mt",i,r,-1),n.lamp(-29.25,ut,.7),Q("Мистер Т. Вас тоже видно",-29.25,T+3.02,-31,0,4.4,.4,"#120b1e","#ff8fd0","700 {s}px system-ui, sans-serif");for(let[Z,lt,z,N]of[[-29.25,-30.95,8.3,.04],[-29.25,-18.55,8.3,.04],[-33.45,ut,.04,12.3]])n.B.slab(t.neonP,Z,T+.22,lt,z,.05,N);n.couch(-29.25,-25.6,0,2.2,t.navy,t.rosePink),n.couch(-29.25,-23.9,Math.PI,2.2,t.navy,t.rosePink),n.B.slab(t.dark,-29.25,T,ut,2.4,.012,3.6),e("mr",i,r,-1);let Dt=new Xi("mr",2048,1610);n.lamp(13.6,ut,.7),n.lamp(20.6,ut,.7);{let Z=(Mt,_t,Nt,L)=>n.B.slab(t.rubber,Mt,T,_t,Nt,.012,L);Z(16.6,-19.9,14,1.7),Z(22.75,-24.5,1.7,7.5),Z(16.6,-29.1,14,1.7),Z(10.6,-24.5,1.9,7.5);let lt=(Mt,_t,Nt,L)=>n.B.slab(t.paper,Mt,T,_t,Nt,.018,L);for(let Mt=0;Mt<9;Mt++)lt(10.8+Mt*1.4,-19.9,.7,.09),lt(10.8+Mt*1.4,-29.1,.7,.09);for(let Mt=0;Mt<5;Mt++)lt(22.75,-27.6+Mt*1.5,.09,.7),lt(10.6,-27.6+Mt*1.5,.09,.7);let z=5,N=z/640,et=16.7-313*N,X=-24.5-249*N,Y=T+.55;n.shadow(16.7,-24.5,7,5.6),n.B.slab(t.wood,16.7,T,-24.5,5.4,.5,4.6),n.B.slab(t.navy,16.7,T+.5,-24.5,5.3,.05,4.5),n.solid(16.7,-24.5,5.4,4.6,.56);let nt=[t.paper,t.stone,t.cushion,t.trim,t.sofa],St={1:[650/2,444/2],2:[645/2,366/2],3:[594/2,176/2]},Rt={e3e2f2:0,babcd5:1,abaee3:2,cccee7:3},R=(Mt,_t,Nt,L)=>{let A=new Ii(Mt.map(([gt,Pt])=>new Lt(gt*N,-Pt*N))),st=new Is(A,{depth:_t,bevelEnabled:!1});st.rotateX(-Math.PI/2),m(Nt,st,et,L,X)};R(ro(np),.06,t.dark,Y);for(let[Mt,_t,Nt,L]of ju){let A=Object.values(St).findIndex(([gt,Pt])=>Math.abs(gt-_t)<6&&Math.abs(Pt-Nt)<6)+1,st=Mt==="fcfcfe";R(ro(L),st?.13:.075+(_t*7+Nt*13)%5*.008,A?t.gold:st?t.carRed:nt[Rt[Mt]??4],Y)}let ct=([Mt,_t])=>[et+Mt*N,X+_t*N],it=(Mt,_t)=>{let[Nt,L]=ct(Mt),[A,st]=ct(_t),gt=Math.hypot(A-Nt,st-L);n.B.box(t.rubber,(Nt+A)/2,Y+.125,(L+st)/2,gt,.012,.05,Math.atan2(-(st-L),A-Nt))},pt=[315,217];it([211,254],pt),it(pt,[502,243]),it([302,101],pt),it(pt,[327,367]);for(let Mt of[pt,[302,101],[327,367],[322,176]]){let[_t,Nt]=ct(Mt);n.B.cyl(t.carRed,_t,Y+.1,Nt,.035,.035,.05,10)}for(let Mt in St){let[_t,Nt]=ct(St[Mt]);n.B.cyl(t.gold,_t+.16,Y+.1,Nt,.012,.012,.75,6);let L=Dt.put(128,88,(A,st,gt)=>{A.fillStyle="#c22a22",A.fillRect(0,0,st,gt),A.fillStyle="#fff",A.font="700 56px system-ui, sans-serif",A.textAlign="center",A.textBaseline="middle",A.fillText("1."+Mt,st/2,gt/2+3)});for(let A of[0,Math.PI])S(Dt,L,_t+.16+.16,Y+.74,Nt,A,.32,.22,.004)}let At=Dt.put(900,150,wi("Данорисия: 46 субъектов, 52 серии","Золотые уже озвучены. Две главные дороги встречаются в Левинске"));for(let[Mt,_t]of[[-22.2,0],[-26.8,Math.PI]])S(Dt,At,16.7,T+.27,Mt,_t,2.7,.45,.012);let Bt=(Mt,_t,Nt,L)=>{n.B.cyl(t.stone,_t,T,Nt,.04,.04,2.2,8);let A=Dt.put(420,150,(st,gt,Pt)=>{st.fillStyle="#1d5fae",st.fillRect(0,0,gt,Pt),st.strokeStyle="#fff",st.lineWidth=7,st.strokeRect(10,10,gt-20,Pt-20),st.fillStyle="#fff",st.textAlign="center",st.textBaseline="middle";let It=Mt.split(`
`),he=50;do st.font=`700 ${he--}px system-ui, sans-serif`;while(It.some(se=>st.measureText(se).width>gt-50));It.forEach((se,Gt)=>st.fillText(se,gt/2,Pt/2+(Gt-(It.length-1)/2)*54))});C(t.stone,_t,T+2.2,Nt,L,1.44,.54,.03,.05),S(Dt,A,_t,T+2.2,Nt,L,1.4,.5,.07),n.circles.push([_t,Nt,.1])};Bt(`↑ Левинск
→ Карновск`,13.4,-18.85,-Math.PI/2),Bt(`Лумоис:
другой сериал`,21.2,-21.3,0),Bt(`Морск
совсем рядом`,21.2,-27.8,Math.PI)}{let Z=X=>ju.find(([,Y,nt])=>Math.abs(Y-X[0])<6&&Math.abs(nt-X[1])<6)[3],lt=(X,Y,nt,St,Rt,R,ct)=>{let it=Y.flatMap(ro),pt=it.map(A=>A[0]),At=it.map(A=>A[1]),Bt=Math.min(...pt),Mt=Math.max(...pt),_t=Math.min(...At),Nt=Math.max(...At),L=Math.min(Rt/(Mt-Bt),R/(Nt-_t));X.save(),X.translate(nt+Rt/2,St+R/2),X.scale(L,L),X.translate(-(Bt+Mt)/2,-(_t+Nt)/2),X.fillStyle=ct,X.shadowColor="rgba(0,0,0,.5)",X.shadowBlur=18;for(let A of Y)ap(X,ro(A)),X.fill();X.restore()},z=[Pl.ff0000.split(".").map(X=>[X,ro(X)]).filter(([,X])=>X.some(([Y,nt])=>Y>640&&Y<780&&nt>180&&nt<290)).sort((X,Y)=>Y[1].length-X[1].length)[0][0]],N=(X,Y,nt,St,Rt,R)=>(ct,it,pt)=>{let At=ct.createLinearGradient(0,0,0,pt);At.addColorStop(0,Rt),At.addColorStop(1,R),ct.fillStyle=At,ct.fillRect(0,0,it,pt),ct.fillStyle="#26262a",ct.beginPath(),ct.moveTo(it*.47,pt*.6),ct.lineTo(it*.53,pt*.6),ct.lineTo(it*.85,pt),ct.lineTo(it*.15,pt),ct.fill(),ct.fillStyle="#fff";for(let _t=0;_t<5;_t++){let Nt=_t/5,L=pt*(.63+Nt*Nt*.4),A=4+Nt*12;ct.fillRect(it/2-A/2,L,A,8+Nt*24)}lt(ct,St,it*.16,pt*.22,it*.68,pt*.33,"#f7e27a"),ct.fillStyle="#fff",ct.textAlign="center",ct.textBaseline="middle",ct.font="700 27px Georgia, serif",ct.fillText(Y,it/2,pt*.055),ct.font="700 40px Georgia, serif";let Bt=X.split(`
`),Mt=40;for(;Bt.some(_t=>ct.measureText(_t).width>it-36);)ct.font=`700 ${--Mt}px Georgia, serif`;Bt.forEach((_t,Nt)=>ct.fillText(_t,it/2,pt*.125+Nt*Mt*1.08)),ct.fillStyle="rgba(15,12,10,.72)",ct.fillRect(0,pt-58,it,58),ct.fillStyle="#f0d58a",ct.font="400 25px Georgia, serif",ct.fillText(nt,it/2,pt-28)},et=[[`Центральная
область`,"Дороги Данорисии · 1.1","Озвучена",[Z([325,222])],"#28597a","#d98b4a"],[`Понтовской
край`,"Дороги Данорисии · 1.2","Озвучена",[Z([322,183])],"#54306e","#d9705a"],[`Республика
Северных Арместанцев`,"Дороги Данорисии · 1.3","Озвучена",[Z([297,88])],"#1f4d57","#7fb0a0"],["Фарида","Дороги Винезии","Город Морск на месте",z,"#7a1420","#e09a3a"],["Редемпшн","Дороги Винезии","Едем дальше",z,"#3a2412","#d9a03a"]];[[24.5,-21.2,-Math.PI/2,c.e],[24.5,-23.6,-Math.PI/2,c.e],[24.5,-26,-Math.PI/2,c.e],[24.5,-28.4,-Math.PI/2,c.e],[21.6,-31,0,c.n]].forEach(([X,Y,nt,St],Rt)=>P(Dt,Dt.put(400,560,N(...et[Rt])),St,X,T+1.98,Y,nt,1.55,2.17,t.dark))}{n.B.slab(t.wood,14.6,T,-30.82,5.6,2.05,.06);for(let N=0;N<5;N++)n.B.slab(t.wood,14.6,T+.06+N*.49,-30.82+.13,5.6,.04,.26);for(let N of[-1,1])n.B.slab(t.wood,14.6+N*5.6/2,T,-30.82+.13,.05,2.06,.28);for(let N=0;N<52;N++){let et=N%13,X=3-(N/13|0),Y=new Pe(.17,.17,.1,18);Y.rotateX(Math.PI/2),m(N<3?t.gold:t.roof,Y,14.6-5.6/2+.28+et*.42,T+.1+X*.49+.17,-30.82+.14),n.B.ball(N<3?t.red:t.dark,14.6-5.6/2+.28+et*.42,T+.1+X*.49+.17,-30.82+.19,.04,6)}n.solid(14.6,-30.82+.12,5.6+.1,.34),v(c.n,14.6,-30.82,5.6+.3,0,2.2),P(Dt,Dt.put(900,150,wi("Все 52 серии «Дорог Данорисии»","Три золотые озвучены, сорок девять ждут микрофона")),c.n,14.6,T+2.62,-31,0,4,.667,t.wood)}P(Dt,Dt.put(1e3,330,(Z,lt,z)=>{Z.fillStyle="#14110e",Z.fillRect(0,0,lt,z),Z.fillStyle="#f4ecd8";for(let N=0;N<26;N++)for(let et of[10,z-30])Z.beginPath(),Z.roundRect(12+N*38,et,22,20,4),Z.fill();[["Мистер Т","эдит, 13,6 секунды","#6a1b7a"],["Захват карты","эдит, 33,6 секунды","#7c2a28"]].forEach(([N,et,X],Y)=>{let nt=20+Y*490;Z.fillStyle=X,Z.fillRect(nt,46,470,z-92),Z.fillStyle="#fff",Z.textAlign="center",Z.textBaseline="middle",Z.font="700 54px Georgia, serif",Z.fillText(N,nt+235,136),Z.font="400 34px Georgia, serif",Z.fillText(et,nt+235,200)})}),c.s,17,T+2.05,-18.5,Math.PI,4.2,1.386,t.dark),n.plant(23.9,-30.3),n.plant(10.1,-30.4)}var Jo=new W;function gi(n,t,e,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Jo.copy(t),Jo[i]=0,Jo.normalize();let c=.5*o/(o+a),u=1-Jo.angleTo(n)/l;return Math.sign(Jo[e])===1?u*c:a/(o+a)+c+c*(1-u)}var Ll=class extends Ne{constructor(t=1,e=1,i=1,r=2,s=.1){if(r=r*2+1,s=Math.min(t/2,e/2,i/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new W,l=new W,c=new W(t,e,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,x=new W,g=.5/r;for(let m=0,y=0;m<u.length;m+=3,y+=2)switch(a.fromArray(u,m),l.copy(a),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[m+0]=c.x*Math.sign(a.x)+l.x*s,u[m+1]=c.y*Math.sign(a.y)+l.y*s,u[m+2]=c.z*Math.sign(a.z)+l.z*s,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/p)){case 0:x.set(1,0,0),d[y+0]=gi(x,l,"z","y",s,i),d[y+1]=1-gi(x,l,"y","z",s,e);break;case 1:x.set(-1,0,0),d[y+0]=1-gi(x,l,"z","y",s,i),d[y+1]=1-gi(x,l,"y","z",s,e);break;case 2:x.set(0,1,0),d[y+0]=1-gi(x,l,"x","z",s,t),d[y+1]=gi(x,l,"z","x",s,i);break;case 3:x.set(0,-1,0),d[y+0]=1-gi(x,l,"x","z",s,t),d[y+1]=1-gi(x,l,"z","x",s,i);break;case 4:x.set(0,0,1),d[y+0]=1-gi(x,l,"x","y",s,t),d[y+1]=1-gi(x,l,"y","x",s,e);break;case 5:x.set(0,0,-1),d[y+0]=gi(x,l,"x","y",s,t),d[y+1]=1-gi(x,l,"y","x",s,e);break}}};var vt=.9,Mn=4.6,yn=1.1,ae=vt+5.1,lr=4,Qe=vt+8.2+yn,Ie=-3.8,oi=3.6,li=9.1,Dl=vt+5.22,Qn={hall:{name:"Парадный холл",x0:-4.75,x1:4.75,z0:0,z1:8,at:[0,6.6,0]},gallery:{name:"Галерея",x0:-15,x1:-5.25,z0:-8,z1:8,at:[-7,5.4,.95]},library:{name:"Библиотека",x0:5.25,x1:15,z0:-8,z1:8,at:[7.4,4.6,-.35]},oval:{name:"Овальный кабинет",cx:0,cz:-6.5,a:4.7,b:6,at:[0,-1.5,0]},big:{name:"Большой зал",x0:-30,x1:-16,z0:-8,z1:1,at:[-17.3,-4.8,1.45]},cab:{name:"Зал заседаний",x0:-30,x1:-16,z0:1.5,z1:8,at:[-17,6.6,1.25]},dining:{name:"Столовая",x0:16,x1:30,z0:-1.75,z1:8,at:[17.2,.3,-1.95]},cinema:{name:"Кинозал",x0:16,x1:30,z0:-8,z1:-2.25,at:[17,-5.1,-1.57]},stairs:{name:"Лестница",x0:-15,x1:-6.6,z0:-17,z1:-9,at:[-13.8,-9.6,0],both:1},garden:{name:"Зимний сад",x0:6.6,x1:15,z0:-17,z1:-9,at:[13.4,-9.7,.35]},ugal:{name:"Верхняя галерея",x0:-15,x1:-5.25,z0:-8,z1:8,lv:1,at:[-7.6,-6.9,2.75]},uhall:{name:"Верхний холл",x0:-4.75,x1:4.75,z0:0,z1:8,lv:1,at:[0,1,3.14]},ubed:{name:"Спальня",x0:5.25,x1:15,z0:-8,z1:8,lv:1,at:[6.2,4,-1.1]},uoval:{name:"Жёлтая гостиная",cx:0,cz:-6.5,a:4.7,b:6,lv:1,at:[0,-1.5,0]},balcony:{name:"Балкон",lv:1,at:[0,9.6,3.14]},ball:{name:"Бальный зал",x0:-56,x1:-31,z0:-5,z1:8,at:[-32.4,-2.5,1.57]},book:{name:"Зал книги",x0:-56,x1:-40,z0:-18,z1:-5.5,at:[-41.2,-7,1.15]},wst:{name:"Западная лестница",x0:-39.5,x1:-31,z0:-18,z1:-5.5,at:[-35.25,-6.4,0],both:1},pool:{name:"Бассейн",x0:31,x1:56,z0:-5,z1:8,at:[32.3,.7,-1.57]},gym:{name:"Паркур-зал",x0:40,x1:56,z0:-18,z1:-5.5,at:[41,-7,-1.1]},est:{name:"Восточная лестница",x0:31,x1:39.5,z0:-18,z1:-5.5,at:[35.25,-6.4,0],both:1},obs:{name:"Звёздный зал",x0:-56,x1:-40,z0:-18,z1:-5.5,lv:1,at:[-41.2,-7,1.15]},game:{name:"Игровая",x0:31,x1:56,z0:-5,z1:8,lv:1,at:[35.25,-3.8,-2.4]},terw:{name:"Западная терраса",x0:-30.5,x1:-15.5,z0:-8.5,z1:8.5,lv:1,at:[-29.4,-7,-2.2]},tere:{name:"Восточная терраса",x0:15.5,x1:30.5,z0:-8.5,z1:8.5,lv:1,at:[29.4,-7,2.2]},tun:{name:"Подземный ход",x0:-30.5,x1:30.5,z0:-18,z1:-15,lv:-1,at:[-29.6,-16.6,-1.57]},safe:{name:"Сокровищница",x0:-30,x1:-15.75,z0:-14.5,z1:-3,lv:-1,at:[-23,-13.6,3.14]},sit:{name:"Штаб",x0:-15.25,x1:-.25,z0:-14.5,z1:-3,lv:-1,at:[-7.5,-13.6,3.14]},club:{name:"Диско-клуб",x0:.25,x1:15.25,z0:-14.5,z1:-3,lv:-1,at:[8,-13.6,3.14]},mhall:{name:"Музей Автора",x0:-9,x1:9,z0:-31,z1:-18.5,lv:-1,at:[0,-19.4,0]},mmod:{name:"Зал мода",x0:-24.5,x1:-9.5,z0:-31,z1:-18.5,lv:-1,at:[-10.6,-19.9,1.1]},mroad:{name:"Зал дорог",x0:9.5,x1:24.5,z0:-31,z1:-18.5,lv:-1,at:[11.2,-20.3,-.95]},mtv:{name:"Комната мистера Т",x0:-33.5,x1:-25,z0:-31,z1:-18.5,lv:-1,at:[-25.9,-20,1]},gar:{name:"Гараж",x0:15.75,x1:30,z0:-14.5,z1:-3,lv:-1,at:[23,-13.6,3.14]}},eh={name:"Двор",at:[0,30,0]},Bl={gate:{name:"Ворота",at:[0,68,0]},maze:{name:"Лабиринт",at:[-40,-26.5,0]},pond:{name:"Пруд",at:[27,-37,-1.2]},rotunda:{name:"Беседка",at:[0,-41,0]}},ur={x0:-72,x1:72,z0:-72,z1:74},Kg=(n,t)=>(n/4.7)**2+((t+6.5)/6)**2<1.04&&t<-.3,ai={id:"stairs",x0:-15,x1:-6.6,xa:-12.6,xb:-9,zn:-17,zs:-9,z0:-10.6,z1:-15,h:2.55},cr={id:"wst",x0:-39.5,x1:-31,xa:-37.1,xb:-33.4,zn:-18,zs:-5.5,z0:-8.6,z1:-15.6,h:2.55,down:1},oo={...cr,id:"est",x0:31,x1:39.5,xa:33.4,xb:37.1},Qo={stairs:ai,wst:cr,est:oo},ta=n=>!!Qo[n],cp=(n,t,e)=>+(t>ae&&e>Qo[n].z0-.2),vi={x0:36,x1:52.5,z0:-2.6,z1:5.6,d:1.35},nh=(n,t,e)=>!e&&n>vi.x0&&n<vi.x1&&t>vi.z0&&t<vi.z1;function Ye(n,t,e=0){if(e<0)return t<-18.25?n<-24.75?"mtv":n<-9.25?"mmod":n<9.25?"mhall":"mroad":n<-30.75?"wst":n>30.75?"est":t<-14.75?"tun":n<-15.5?"safe":n<0?"sit":n<15.5?"club":"gar";{let i=Math.abs(n);if(i>=30.5&&i<56.25&&t>-18.25&&t<8.25)return t<-5.25?i<39.75?n<0?"wst":"est":n<0?e?"obs":"book":"gym":n<0?"ball":e?"game":"pool";if(e&&i>15.25&&i<30.75&&Math.abs(t)<8.6)return n<0?"terw":"tere"}if(t<-8.3&&t>-17.3){if(n>-15.3&&n<-6.3)return"stairs";if(!e&&n>6.3&&n<15.3)return"garden"}return Kg(n,t)?e?"uoval":"oval":e?t>8.3&&t<11.2&&Math.abs(n)<5.7?"balcony":n<-5?"ugal":n>5?"ubed":"uhall":Math.abs(n)<30.5&&Math.abs(t)<8.3?n<-15.5?t<1.25?"big":"cab":n>15.5?t<-2?"cinema":"dining":n<-5?"gallery":n>5?"library":"hall":"yard"}function Ui(n,t,e=0){let i=Ye(n,t,e),r=Qo[i];if(r){if(t<=r.z1)return e<0?Ie:vt+r.h;if(t>=r.z0)return e>0?ae:vt;let s=(r.z0-t)/(r.z0-r.z1);return n<r.xa?vt+r.h*s:n>r.xb?vt+r.h*(2-s):r.down?vt+(Ie-vt)*s:vt}return e<0?Ie:i==="terw"||i==="tere"?Dl:i==="ball"&&n<-51.5?vt+.4:nh(n,t,e)?vt-vi.d*Math.min(1,(n-vi.x0)/4,(vi.x1-n)/.5+.4):i!=="yard"?e?ae:vt:Math.abs(n)<6&&t>=8&&t<=12.5?vt:Math.abs(n)<4&&t>12.5&&t<15.3?vt*(1-(t-12.5)/2.8):Math.hypot(n,t+48)<4.1?.3:0}var ao=(n,t)=>{let e=Math.abs(n);return t>8.3?t<=11&&e<=5.5||t<=8.55&&e<30.75:e<=15.4&&t>-8.3||e>=15.2&&e<=30.75&&t>=-8.55||e>30.5&&e<56.25&&t>-18.25&&t<8.25||n>-15.3&&n<-6.3&&t>-17.3||Math.abs(n)<6&&t>-13};function Ul(n,t,e){let i=Qo[Ye(n,t,e)];return i?t>=i.z0?e<0?0:e:t<=i.z1?e:n>i.xb?1:n<i.xa||!i.down?0:-1:e}var Bi=[],cs=class{constructor(t,e,i,r,s,o=vt,a=0){this.fy=o,this.lv=a,this.id=t,this.room=e,this.A=i,this.H=s;let l=r[0]-i[0],c=r[1]-i[1];this.L=Math.hypot(l,c),this.d=[l/this.L,c/this.L],this.n=[-this.d[1],this.d[0]],this.open=[],this.block=[]}at(t){return{x:this.A[0]+this.d[0]*t,z:this.A[1]+this.d[1]*t,nx:this.n[0],nz:this.n[1]}}uOf(t,e){return(t-this.A[0])*this.d[0]+(e-this.A[1])*this.d[1]}hits(t,e){let i=e.x*this.n[0]+e.z*this.n[1];if(Math.abs(i)<1e-6)return[];let r=((this.A[0]-t.x)*this.n[0]+(this.A[1]-t.z)*this.n[1])/i;return r<.001?[]:[{t:r,u:this.uOf(t.x+e.x*r,t.z+e.z*r),front:i<0}]}sag(){return 0}},us=class{constructor(t,e,i,r,s,o,a,l=vt,c=0){Object.assign(this,{id:t,room:e,cx:i,cz:r,a:s,b:o,H:a,fy:l,lv:c,open:[],block:[]}),this.N=720,this.tab=[0];let u=this.pt(0);for(let f=1;f<=this.N;f++){let d=this.pt(f/this.N*2*Math.PI);this.tab.push(this.tab[f-1]+Math.hypot(d[0]-u[0],d[1]-u[1])),u=d}this.L=this.tab[this.N]}pt(t){return[this.cx-this.a*Math.sin(t),this.cz+this.b*Math.cos(t)]}at(t){t=Math.max(0,Math.min(this.L,t));let e=0,i=this.N;for(;i-e>1;){let u=e+i>>1;this.tab[u]<=t?e=u:i=u}let r=(t-this.tab[e])/(this.tab[i]-this.tab[e]),[s,o]=this.pt((e+r)/this.N*2*Math.PI),a=-(s-this.cx)/this.a**2,l=-(o-this.cz)/this.b**2,c=Math.hypot(a,l);return{x:s,z:o,nx:a/c,nz:l/c}}uOf(t,e){let i=Math.atan2(-(t-this.cx)/this.a,(e-this.cz)/this.b);i<0&&(i+=2*Math.PI);let r=i/(2*Math.PI)*this.N,s=Math.min(this.N-1,r|0);return this.tab[s]+(this.tab[s+1]-this.tab[s])*(r-s)}hits(t,e){let i=(t.x-this.cx)/this.a,r=(t.z-this.cz)/this.b,s=e.x/this.a,o=e.z/this.b,a=s*s+o*o,l=i*s+r*o,c=i*i+r*r-1,u=l*l-a*c;return u<0||a<1e-9?[]:[(-l-Math.sqrt(u))/a,(-l+Math.sqrt(u))/a].map((f,d)=>({t:f,u:this.uOf(t.x+e.x*f,t.z+e.z*f),front:d===1})).filter(f=>f.t>.001)}sag(t,e=0){let i=this.at(e),r=0;for(let s=-6;s<=6;s++){let o=this.at(e+s/6*(t/2+.03));r=Math.max(r,(o.x-i.x)*i.nx+(o.z-i.z)*i.nz)}return r+.012}},ti=n=>Bi.find(t=>t.id===n),Ce=0,Nl=[],ea=[],na=[],Ee={push:(n,t=1/0)=>ea.push([...n,Ce,t])},Di={push:(n,t=1/0)=>na.push([...n,Ce,t])},ue=(n,t,e,i)=>Nl.push([n,t,e,i,Ce]),Yn=(n,t,e,i,r,s=r,o=1)=>Nl.push([n,t,e,i,Ce,r+o,s+o]),$o=.06;function ih(n,t,e=0,i=.3){let r=0;for(let[s,o,a,l,c]of ea)c<1/0&&c>r&&(l===e||l===2&&e>=0)&&Math.hypot(n-s,t-o)<a+i&&(r=c);for(let[s,o,a,l,c,u]of na)u<1/0&&u>r&&(c===e||c===2&&e>=0)&&n>s-i&&n<o+i&&t>a-i&&t<l+i&&(r=u);return r}function up(n,t,e,i,r=.3){let s=0;for(let[o,a,l,c,u]of ea)u<=i+$o&&u>s&&(c===e||c===2&&e>=0)&&Math.hypot(n-o,t-a)<l+r&&(s=u);for(let[o,a,l,c,u,f]of na)f<=i+$o&&f>s&&(u===e||u===2&&e>=0)&&n>o-r&&n<a+r&&t>l-r&&t<c+r&&(s=f);return s}var Ko=[47.2,-8.6,1.7,.5],sh=(n,t,e,i)=>!e&&Math.abs(i-Ko[3])<.1&&Math.hypot(n-Ko[0],t-Ko[1])<Ko[2]+.3,rh=n=>["gym","ball","terw","tere","yard"].includes(n)||ta(n)?6.4:1.3;function hr(n,t=0,e=0,i=.32){let r=Ui(n.x,n.z,t)+e;for(let s=0;s<3;s++){for(let[o,a,l,c,u,f,d]of Nl){if((u===2?t<0:u!==t)||n.x<Math.min(o,l)-i||n.x>Math.max(o,l)+i||n.z<Math.min(a,c)-i||n.z>Math.max(a,c)+i)continue;let p=l-o,x=c-a,g=((n.x-o)*p+(n.z-a)*x)/(p*p+x*x);if(g=Math.max(0,Math.min(1,g)),f!==void 0&&r>f+(d-f)*g-$o)continue;let m=n.x-o-p*g,y=n.z-a-x*g,S=Math.hypot(m,y);S<i&&S>1e-6&&(n.x+=m/S*(i-S),n.z+=y/S*(i-S))}for(let[o,a,l,c,u]of ea){if((c===2?t<0:c!==t)||u<=e+$o)continue;let f=n.x-o,d=n.z-a,p=Math.hypot(f,d)||1e-4;p<l+i&&(n.x=o+f/p*(l+i),n.z=a+d/p*(l+i))}for(let[o,a,l,c,u,f]of na){if((u===2?t<0:u!==t)||f<=e+$o)continue;let d=n.x-(o-i),p=a+i-n.x,x=n.z-(l-i),g=c+i-n.z;if(d>0&&p>0&&x>0&&g>0){let m=Math.min(d,p,x,g);m===d?n.x=o-i:m===p?n.x=a+i:m===x?n.z=l-i:n.z=c+i}}}n.x=Math.max(ur.x0+.7,Math.min(ur.x1-.7,n.x)),n.z=Math.max(ur.z0+.7,Math.min(ur.z1-.7,n.z))}function $g(n,t,e,i,r){if(n==="yard"||n==="balcony")return Math.abs(t)<6.2&&e>8.4&&e<12.9?i<ae-.2&&Math.abs(t)<5.6&&e<11.1?ae-.26:vt+7.15+yn:99;if(n==="terw"||n==="tere")return 99;let s=Qo[n];return s?r<0?e<=s.z1?vt+s.h-.32:vt+li:!r&&e>=s.z0?ae-.28:vt+li:r<0?Ie+oi:r?ae+lr:vt+(n==="gym"||n==="ball"?li:Mn)}function oh(n,t,e,i,r,s=.2){let o=Ye(n,e,i),a=Ui(n,e,i);if(t<a+s||t>$g(o,n,e,t,i)-s||r!==o&&t>(i<0?Ie:i?ae:vt)+2.8&&!(r==="yard"&&o==="balcony"))return!1;for(let[l,c,u,f,d,p,x]of Nl){if((d===2?i<0:d!==i)||n<Math.min(l,u)-s||n>Math.max(l,u)+s||e<Math.min(c,f)-s||e>Math.max(c,f)+s)continue;let g=u-l,m=f-c,y=Math.max(0,Math.min(1,((n-l)*g+(e-c)*m)/(g*g+m*m)));if(Math.hypot(n-l-g*y,e-c-m*y)<s&&!(t>p+(x-p)*y+.1))return!1}for(let[l,c,u,f,d]of ea)if((f===2?i>=0:f===i)&&t<a+d+.1&&Math.hypot(n-l,e-c)<u+s)return!1;for(let[l,c,u,f,d,p]of na)if((d===2?i>=0:d===i)&&t<a+p+.1&&n>l-s&&n<c+s&&e>u-s&&e<f+s)return!1;return!0}var lo=[],Sn=(n,t,e,i,r)=>{let s=r||[n-Math.sin(e||0)*.85,t-Math.cos(e||0)*.85];lo.push({x:n,z:t,yaw:e,h:i,out:s,lv:Ce})},ah=[[-48,1.5,26,0,vt+5],[-37,1.5,24,0,vt+5],[-48,-11.7,11,0],[-35.25,-12,16,2],[35.25,-12,16,2],[-48,-11.7,5,1],[38,1.5,10,0],[49,1.5,10,0],[44.5,-12,22,0,vt+5.5],[52,-12,18,0,vt+5.5],[38,1.5,9,1],[49,1.5,9,1],[-26,-16.5,7,-1],[-15.5,-16.5,7,-1],[-5,-16.5,7,-1],[5,-16.5,7,-1],[15.5,-16.5,7,-1],[26,-16.5,7,-1],[-23,-9,14,-1],[-7.5,-8.5,10,-1],[8,-8.5,6,-1],[23,-8.5,12,-1],[-4.5,-24.75,9,-1],[4.5,-24.75,9,-1],[-20.8,-24.75,9,-1],[-13.2,-24.75,9,-1],[13.6,-24.75,9,-1],[20.6,-24.75,9,-1],[-29.25,-24.75,9,-1],[-35.25,-16.8,8,-1],[35.25,-16.8,8,-1],[-10.8,-13,16,2],[10.8,-13,9,0],[-10.1,-3.4,9,1],[-10.1,3.4,9,1],[0,4,7,1],[0,-5.4,7,1],[10.1,0,11,1],[0,4,8],[0,-5.4,7],[10.1,0,13],[-10.1,-3.4,10],[-10.1,3.4,10],[-19.6,-3.5,8],[-26.4,-3.5,8],[-23,4.75,9],[19.6,3.1,8],[26.4,3.1,8],[23,-5.1,4]],jg={hall:"low",oval:"low",gallery:"low",library:"low",big:"w",cab:"w",dining:"e",cinema:"e",stairs:"st",garden:"gd",ugal:"up",uhall:"up",ubed:"up",uoval:"up",ball:"pw",book:"pw",wst:"sw",obs:"ob",pool:"pe",gym:"pe",est:"se",game:"gm",terw:"ter",tere:"ter",tun:"dn",safe:"dn",sit:"dn",club:"dn",gar:"dn",mhall:"mu",mmod:"mm",mroad:"mr",mtv:"mt"},Qg={yard:"low w e st gd up front rear pw pe sw se ob gm ter",ball:"pw sw w front low",book:"pw sw rear",wst:"sw pw ob ter dn w front",obs:"ob sw rear ter",pool:"pe se e front low",gym:"pe se rear",est:"se pe gm ter dn e front",game:"gm se front",terw:"ter up sw front rear",tere:"ter up se front rear",tun:"dn sw se mu sit",safe:"dn sw",sit:"dn sit mu",mhall:"mu mm mr mt dn",mmod:"mm mu mt mr",mtv:"mt mm mu mr",mroad:"mr mu mm mt",club:"dn sit mu",gar:"dn se",balcony:"up front low",hall:"low w e front rear",oval:"low rear gd",gallery:"low w st front pw",library:"low e gd front pe",big:"w low front pw sw",cab:"w low front pw sw",dining:"e low front pe se",cinema:"e low pe",garden:"gd low rear",stairs:"st low up rear front",ugal:"up st front ter rear",uhall:"up front rear",ubed:"up front ter",uoval:"up rear"},lh=n=>jg[n],ch=n=>Qg[n].split(" ");function hp(n,t){let e=vt,i=Mn,r={};for(let h of["ext","low","w","e","st","gd","up","front","rear","pw","pe","sw","se","ob","gm","ter","dn","mu","mm","mr","mt"])r[h]=new Zo(t);let s=r.low,o=r.w,a=r.e,l=ls(21),c=vt+5.2,u=h=>{e=h?ae:vt,i=h?lr:Mn,Ce=h?1:0},f=h=>{e=h?Ie:vt,i=h?oi:Mn,Ce=h?-1:0};function d(h,w,b,E,_,B=0,O=!1,k=0,$=w.L,tt=b){let G=new Set([k,$]),F=new Set([b,E]);if(w instanceof us)for(let V=0;V<=96;V++){let ot=V/96*w.L;ot>k&&ot<$&&G.add(ot)}for(let V of _){for(let ot of[V.u0,V.u1])ot>k&&ot<$&&G.add(ot);for(let ot of[V.v0,V.v1])ot>b&&ot<E&&F.add(ot)}let H=[...G].sort((V,ot)=>V-ot),J=[...F].sort((V,ot)=>V-ot);for(let V=0;V+1<H.length;V++)for(let ot=0;ot+1<J.length;ot++){let Ot=(H[V]+H[V+1])/2,ne=(J[ot]+J[ot+1])/2;if(H[V+1]-H[V]<1e-5||_.some(Ue=>Ot>Ue.u0&&Ot<Ue.u1&&ne>Ue.v0&&ne<Ue.v1))continue;let pe=w.at(H[V]),Me=w.at(H[V+1]),Xt=O?-1:1,Be=(Ue,Vn)=>[Ue.x+Ue.nx*B,Vn,Ue.z+Ue.nz*B],Ze=Ue=>[Ue.nx*Xt,0,Ue.nz*Xt],Tn=[Be(pe,J[ot]),Be(Me,J[ot]),Be(Me,J[ot+1]),Be(pe,J[ot+1])],xe=[[H[V],J[ot]-tt],[H[V+1],J[ot]-tt],[H[V+1],J[ot+1]-tt],[H[V],J[ot+1]-tt]],me=[Ze(pe),Ze(Me),Ze(Me),Ze(pe)];O&&(Tn=[Tn[1],Tn[0],Tn[3],Tn[2]],xe=[xe[1],xe[0],xe[3],xe[2]],me=[me[1],me[0],me[3],me[2]]),s.quad(h,Tn,xe,me)}}function p(h,w,b,E,_,B=[],O=e){let k=w instanceof us?72:1,$=[[0,w.L]];for(let tt of B)$=$.flatMap(([G,F])=>tt.u1<=G||tt.u0>=F?[[G,F]]:[[G,tt.u0],[tt.u1,F]].filter(H=>H[1]-H[0]>.02));for(let[tt,G]of $){let F=Math.max(1,Math.round(k*(G-tt)/w.L));for(let H=0;H<F;H++){let J=w.at(tt+(G-tt)*H/F),V=w.at(tt+(G-tt)*(H+1)/F),ot=Math.hypot(V.x-J.x,V.z-J.z),Ot=-(V.z-J.z)/ot,ne=(V.x-J.x)/ot;s.box(h,(J.x+V.x)/2+Ot*(_/2-.01),O+b+E/2,(J.z+V.z)/2+ne*(_/2-.01),ot+(k>1?.02:0),E,_,Math.atan2(Ot,ne))}}}let x=[[0,1],[1,1],[1,0],[0,0]];function g(h,w,b=t.trim){d(w,h,e,e+i,h.open.map(k=>({...k,v0:k.v0+e,v1:k.v1+e})));let E=h.open.filter(k=>k.v0<.1),_=h.open.filter(k=>k.v0<.95),B=k=>({u0:k.u0-.14,u1:k.u1+.14});p(t.trim,h,0,.2,.05,E.map(B)),p(t.trim,h,.92,.07,.05,_.map(B)),p(b,h,.2,.72,.02,_.map(B)),p(t.trim,h,i-.24,.24,.14),p(t.trim,h,i-.34,.11,.07);let O=h instanceof us?48:1;for(let k=0;k<O;k++){let $=h.at(h.L*k/O),tt=h.at(h.L*(k+1)/O),G=.03,F=e+i-.34,H=F-.9;s.quad(t.ao,[[$.x+$.nx*G,H,$.z+$.nz*G],[tt.x+tt.nx*G,H,tt.z+tt.nz*G],[tt.x+tt.nx*G,F,tt.z+tt.nz*G],[$.x+$.nx*G,F,$.z+$.nz*G]],[[0,1],[1,1],[1,.15],[0,.15]],[$.nx,0,$.nz]);let J=.85,V=e+.012;s.quad(t.ao,[[$.x,V,$.z],[$.x+$.nx*J,V,$.z+$.nz*J],[tt.x+tt.nx*J,V,tt.z+tt.nz*J],[tt.x,V,tt.z]],[[0,0],[0,1],[1,1],[1,0]],[0,1,0])}}function m(h,w,b,E,_,B,O,k=t.trim){let $=Math.cos(b),tt=Math.sin(b),G=F=>[h+F*$,w-F*tt];for(let F of[-1,1]){let[H,J]=G(F*(E/2+.07));s.box(k,H,e+(_+B)/2,J,.14,B-_,O,b)}s.box(k,h,e+B+.09,w,E+.28,.18,O,b),s.box(k,h,e+B+.21,w,E+.44,.07,O+.1,b),_>.05&&s.box(k,h,e+_-.05,w,E+.36,.1,O+.12,b)}function y(h,w,b,E,_,B,O=2,k=4){let $=Math.cos(b),tt=Math.sin(b);s.add(t.glass,new ln(E,B-_),h,e+(_+B)/2,w,b);for(let G=0;G<=O;G++){let F=-E/2+E*G/O;s.box(t.trim,h+F*$,e+(_+B)/2,w-F*tt,G%O?.035:.08,B-_,.05,b)}for(let G=0;G<=k;G++)s.box(t.trim,h,e+_+(B-_)*G/k,w,E,G%k?.035:.08,.05,b)}function S(h,w,b,E,_,B,O=1){let k=Math.cos(b),$=Math.sin(b);for(let tt of[-1,1]){let G=new ln(.42,_+.15,14,5),F=G.attributes.position;for(let J=0;J<F.count;J++){let V=F.getX(J),ot=F.getY(J)/(_+.15)+.5,Ot=1-.45*Math.exp(-(((ot-.38)/.16)**2));F.setZ(J,Math.sin(V*44)*.035),F.setX(J,tt*.21+(V-tt*.21)*Ot)}G.computeVertexNormals();let H=tt*(E/2+.1);s.add(B,G,h+H*k,e+(_+.15)/2+.02,w-H*$,b)}s.box(B,h,e+_+.14,w,E+.8,.34,.16,b),s.box(t.gold,h,e+_+.33,w,E+.86,.05,.2,b)}function v(h,w,b,E,_,B,O=!0){let k=Math.cos(E),$=Math.sin(E),tt=(F,H)=>[h+F*k+H*$,b-F*$+H*k],G=(F,H,J,V,ot,Ot,ne)=>{let[pe,Me]=tt(H,V);s.box(F,pe,w+J,Me,ot,Ot,ne,E)};G(t.fake,0,B/2,0,_,B,.06);for(let F of[-1,0,1])G(t.trim,F*_/2,B/2,.03,F?.12:.04,B,.1);for(let F=0;F<=4;F++)G(t.trim,0,B*F/4,.03,_,F%4?.04:.12,.1);G(t.trim,0,-.1,.08,_+.4,.12,.26),O&&(G(t.trim,0,B+.16,.06,_+.4,.16,.22),G(t.trim,0,B+.27,.1,_+.6,.07,.34))}let C=(h,w,b,E,_,B=0)=>{let O=(h+w)/2,k=(b+E)/2,$=w-h,tt=E-b;s.slab(t.stone,O,_-.3,k,$,.3,tt),s.slab(t.stone,O,_-.34-B,k,$+.5,.33,tt+.5)},P={v0:0,v1:3},T={v0:.8,v1:3.5};function U(h,w){let b=Qn[h],E={n:new cs(h+"-n",h,[b.x0,b.z0],[b.x1,b.z0],i,e,b.both?2:Ce),s:new cs(h+"-s",h,[b.x1,b.z1],[b.x0,b.z1],i,e,b.both?2:Ce),w:new cs(h+"-w",h,[b.x0,b.z1],[b.x0,b.z0],i,e,b.both?2:Ce),e:new cs(h+"-e",h,[b.x1,b.z0],[b.x1,b.z1],i,e,b.both?2:Ce)};for(let[_,B,O,k]of w){let $=E[_],tt="ns".includes(_)?$.uOf(B,$.A[1]):$.uOf($.A[0],B);$.open.push({u0:tt-O/2,u1:tt+O/2,...k})}return Bi.push(...Object.values(E)),E}let j=U("hall",[["s",0,2,{v0:0,v1:3.1}],["s",-3.3,1.1,T],["s",3.3,1.1,T],["w",4,1.9,P],["e",4,1.9,P],["n",0,1.9,P]]),Q=U("gallery",[["s",-12.3,1.4,T],["s",-7.9,1.4,T],["e",4,1.9,P],["w",-4.8,1.9,P],["n",-13.85,1.5,P]]),M=U("library",[["s",12.3,1.4,T],["s",7.9,1.4,T],["w",4,1.9,P],["e",.05,1.9,P],["n",13.4,1.5,P]]),I=Qn.oval,dt=new us("oval","oval",I.cx,I.cz,I.a,I.b,i);Bi.push(dt);let Tt=dt.L/2,K={v0:.35,v1:3.6};dt.open.push({u0:0,u1:.96,...P},{u0:dt.L-.96,u1:dt.L,...P});let xt=[Tt-2.35,Tt,Tt+2.35];for(let h of xt)dt.open.push({u0:h-.62,u1:h+.62,...K});let ut=U("big",[["w",-2.5,1.9,P],["e",-4.8,1.9,P],["s",-23,1.9,P]]),Et=U("cab",[["n",-23,1.9,P],...[-19,-23,-27].map(h=>["s",h,1.4,T])]),Ct=U("dining",[["e",.7,1.9,P],["w",.05,1.9,P],["n",18.6,1.9,P],...[19,23,27].map(h=>["s",h,1.4,T])]),bt=U("cinema",[["s",18.6,1.9,P]]);s=o;for(let h of Object.values(ut))g(h,t.wallBig);for(let h of Object.values(Et))g(h,t.wallCab,t.wood);s=a;for(let h of Object.values(Ct))g(h,t.wallDining);for(let h of Object.values(bt))g(h,t.wallCinema,t.wood);s=r.low;for(let h of Object.values(j))g(h,t.wallHall);for(let h of Object.values(Q))g(h,t.wallGallery);for(let h of Object.values(M))g(h,t.wallLibrary,t.wood);g(dt,t.wallOval),s=r.st,i=9.1;let Ut=U("stairs",[["s",-13.85,1.5,P],["s",-7.7,1.5,{v0:5.1,v1:8.1}],["n",-10.8,2.2,{v0:3.7,v1:7.9}]]);for(let h of Object.values(Ut))g(h,t.wallHall);i=Mn,s=r.gd;let Dt={v0:.5,v1:4},Z=U("garden",[["s",13.4,1.5,P],...[8.3,10.8,13.3].map(h=>["n",h,1.8,Dt]),...[-11.2,-14.7].flatMap(h=>[["e",h,2,Dt],["w",h,2,Dt]])]);for(let h of Object.values(Z))g(h,t.wallGarden);u(!0),s=r.up;let lt={v0:.8,v1:3},z=U("uhall",[["s",0,1.6,P],["s",-3.3,1.1,lt],["s",3.3,1.1,lt],["w",4,1.9,P],["e",4,1.9,P],["n",0,1.9,P]]),N=U("ugal",[["w",-6,1.5,P],["s",-12.3,1.3,lt],["s",-7.9,1.3,lt],["e",4,1.9,P],["n",-7.7,1.5,P]]),et=U("ubed",[["e",2,1.5,P],["s",12.3,1.3,lt],["s",7.9,1.3,lt],["w",4,1.9,P]]),X=new us("uoval","uoval",I.cx,I.cz,I.a,I.b,i,e,1);Bi.push(X),X.open.push({u0:0,u1:.96,...P},{u0:dt.L-.96,u1:dt.L,...P});for(let h of xt)X.open.push({u0:h-.62,u1:h+.62,v0:.5,v1:3});for(let h of Object.values(z))g(h,t.wallHall);for(let h of Object.values(N))g(h,t.wallUp);for(let h of Object.values(et))g(h,t.wallBed);g(X,t.wallYellow),u(!1);let Y={v0:.8,v1:7.4},nt={v0:5.1,v1:8.1},St={v0:3.7,v1:7.9},Rt={v0:3.6,v1:7.4},R={v0:.5,v1:4},ct=[-53,-48.5,-44,-39.5,-35],it=ct.map(h=>-h),pt=(h,w,b,E)=>w.map(_=>[h,_,b,E]);i=li;let At=U("ball",[["e",-2.5,1.9,P],["n",-35.25,1.9,P],["n",-46.5,1.9,P],...pt("s",ct,1.7,Y),...pt("w",[-2,5],1.7,Y)]),Bt=U("gym",[["w",-7,1.6,P],["s",53,1.9,P],...pt("n",[44,52],1.7,Rt),...pt("e",[-14.5,-9.5],1.7,Rt)]),Mt=U("wst",[["s",-35.25,1.9,P],["w",-7,1.6,P],["w",-7,1.6,nt],["e",-7,1.6,nt],["n",-35.25,2.2,St]]),_t=U("est",[["s",35.25,1.9,P],["e",-7,1.6,P],["s",35.25,1.9,nt],["w",-7,1.6,nt],["n",35.25,2.2,St]]);i=Mn;let Nt=U("book",[["e",-7,1.6,P],["s",-46.5,1.9,P],...pt("n",[-52,-44],1.4,T),...pt("w",[-14.5,-9.5],1.4,T)]),L=U("pool",[["w",.7,1.9,P],["n",35.25,1.9,P],["n",53,1.9,P],...pt("s",it,2.2,R),...pt("e",[-2,5],2.2,R)]);u(!0);let A=U("obs",[["e",-7,1.6,P]]),st=U("game",[["n",35.25,1.9,P],...pt("s",it,1.4,lt),...pt("e",[-2,5],1.4,lt)]);f(!0);let gt={safe:-23,sit:-7.5,club:8,gar:23},Pt=U("tun",[["w",-16.8,1.9,P],["e",-16.8,1.9,P],...pt("s",Object.values(gt),1.9,P),["n",0,1.9,P]]),It=U("safe",[["n",-23,1.9,P]]),he=U("mhall",[["s",0,1.9,P],["w",-19.9,1.9,P],["e",-19.9,1.9,P]]),se=U("mmod",[["e",-19.9,1.9,P],["w",-20,1.9,P]]),Gt=U("mroad",[["w",-19.9,1.9,P]]),qt=U("mtv",[["e",-20,1.9,P]]),fe=U("sit",[["n",-7.5,1.9,P],["e",-9,1.9,P]]),kt=U("club",[["n",8,1.9,P],["w",-9,1.9,P],["e",-9,1.9,P]]),nn=U("gar",[["n",23,1.9,P],["w",-9,1.9,P]]),re=(h,w,b,E)=>{s=w;for(let _ of Object.values(h))g(_,b,E)};re(Pt,r.dn,t.wallTun),re(It,r.dn,t.wallSafe,t.wood),re(fe,r.dn,t.wallSit,t.wood),re(kt,r.dn,t.wallClub,t.dark),re(nn,r.dn,t.concrete),re(he,r.mu,t.wallHall),re(se,r.mm,t.wallSit,t.wood),re(Gt,r.mr,t.wallGarden,t.wood),re(qt,r.mt,t.wallClub,t.dark),f(!1),i=li,re(At,r.pw,t.wallBall),re(Bt,r.pe,t.wallGym,t.wood),re(Mt,r.sw,t.wallHall),re(_t,r.se,t.wallHall),i=Mn,re(Nt,r.pw,t.wallBook,t.wood),re(L,r.pe,t.wallPool),u(!0),re(A,r.ob,t.wallNight,t.navy),re(st,r.gm,t.wallGame,t.wood),u(!1),s=r.low;for(let h of Bi){for(let w of h.open)h.block.push({u0:w.u0-(w.v0>.1&&h.room!=="hall"?.5:.3),u1:w.u1+(w.v0>.1&&h.room!=="hall"?.5:.3),v0:w.v0-.2,v1:w.v1+.45});for(Ce of h.lv===2?[0,1]:[h.lv]){let w=h instanceof us?48:1,b=h.open.filter(_=>h.lv===2&&Ce?_.v0===5.1:_.v0<.1),E=[0,h.L,...b.flatMap(_=>[_.u0,_.u1])];for(let _=1;_<w;_++)E.push(h.L*_/w);E=E.sort((_,B)=>_-B);for(let _=0;_+1<E.length;_++){let B=(E[_]+E[_+1])/2;if(E[_+1]-E[_]<.001||b.some($=>B>$.u0&&B<$.u1))continue;let O=h.at(E[_]),k=h.at(E[_+1]);ue(O.x,O.z,k.x,k.z)}}}Ce=0,m(0,8.25,0,2,0,3.1,.6),m(-5,4,Math.PI/2,1.9,0,3,.6),m(5,4,Math.PI/2,1.9,0,3,.6),m(0,-.31,0,1.9,0,3,.82),m(-15.5,-4.8,Math.PI/2,1.9,0,3,1.1),m(15.5,.05,Math.PI/2,1.9,0,3,1.1),m(-23,1.25,0,1.9,0,3,.6),m(18.6,-2,0,1.9,0,3,.6),m(-13.85,-8.5,0,1.5,0,3,1.1),m(13.4,-8.5,0,1.5,0,3,1.1);for(let[h,w]of[[-13.85,0],[13.4,0],[-7.7,1]])for(let b of[-.75,.75])Ce=w,ue(h+b,-8,h+b,-9);Ce=0;for(let h of[-1,1])ue(h,8,h,8.5),ue(h*5.25,3.05,h*4.75,3.05),ue(h*5.25,4.95,h*4.75,4.95),ue(h*.95,0,h*.95,-.65),ue(-15,-4.8+h*.95,-16,-4.8+h*.95),ue(15,.05+h*.95,16,.05+h*.95),ue(-23+h*.95,1,-23+h*.95,1.5),ue(18.6+h*.95,-1.75,18.6+h*.95,-2.25);for(let[h,w,b,E]of[[-1,1,8,8.5],[-5.25,-4.75,3.05,4.95],[4.75,5.25,3.05,4.95],[-.95,.95,-.66,0],[-16,-15,-5.75,-3.85],[15,16,-.9,1],[-23.95,-22.05,1,1.5],[17.65,19.55,-2.25,-1.75],[-14.6,-13.1,-9,-8],[12.65,14.15,-9,-8]])C(h,w,b,E,e);for(let[h,w]of[[-3.3,1.1],[3.3,1.1],[-12.3,1.4],[-7.9,1.4],[12.3,1.4],[7.9,1.4],...[-27,-23,-19,19,23,27].map(b=>[b,1.4])])m(h,8.25,0,w,T.v0,T.v1,.58),y(h,8.3,0,w,T.v0,T.v1),Math.abs(h)>5&&S(h,7.86,0,w,T.v1,h<-15?t.curtainRed:h<0||h>15?t.curtain:t.curtainRed);for(let h of xt){let w=dt.at(h),b=Math.atan2(w.nx,w.nz);m(w.x-w.nx*.22,w.z-w.nz*.22,b,1.24,K.v0,K.v1,.56),y(w.x-w.nx*.24,w.z-w.nz*.24,b,1.24,K.v0,K.v1),S(w.x+w.nx*.16,w.z+w.nz*.16,b,1.24,K.v1,t.curtain)}{s=r.up,u(!0),m(0,8.25,0,1.6,0,3,.6),m(-5,4,Math.PI/2,1.9,0,3,.6),m(5,4,Math.PI/2,1.9,0,3,.6),m(0,-.31,0,1.9,0,3,.82),m(-7.7,-8.5,0,1.5,0,3,1.1);for(let[h,w,b,E]of[[-.8,.8,8,8.5],[-5.25,-4.75,3.05,4.95],[4.75,5.25,3.05,4.95],[-.95,.95,-.66,0],[-8.45,-6.95,-9,-8]])C(h,w,b,E,e);for(let h of[-1,1])ue(h*.8,8,h*.8,8.5),ue(h*5.25,3.05,h*4.75,3.05),ue(h*5.25,4.95,h*4.75,4.95),ue(h*.95,0,h*.95,-.65);for(let[h,w]of[[-3.3,1.1],[3.3,1.1],[-12.3,1.3],[-7.9,1.3],[12.3,1.3],[7.9,1.3]])m(h,8.25,0,w,.8,3,.58),y(h,8.3,0,w,.8,3,2,3),Math.abs(h)>5&&S(h,7.86,0,w,3,h<0?t.curtain:t.curtainBlue);for(let h of xt){let w=X.at(h),b=Math.atan2(w.nx,w.nz);m(w.x-w.nx*.22,w.z-w.nz*.22,b,1.24,.5,3,.56),y(w.x-w.nx*.24,w.z-w.nz*.24,b,1.24,.5,3,2,3),S(w.x+w.nx*.16,w.z+w.nz*.16,b,1.24,3,t.curtain)}u(!1),s=r.st,m(-10.8,-17.25,0,2.2,3.7,7.9,.58),y(-10.8,-17.3,0,2.2,3.7,7.9,3,5),s=r.gd;for(let h of[8.3,10.8,13.3])m(h,-17.25,0,1.8,.5,4,.58),y(h,-17.3,0,1.8,.5,4,2,4);for(let h of[-11.2,-14.7])for(let w of[6.35,15.25])m(w,h,Math.PI/2,2,.5,4,.58),y(w,h,Math.PI/2,2,.5,4,2,4);s=r.low}{let h=(E,_,B,O,k,$,tt=0,G=e)=>{s=E;let F=e;e=G,Ce=tt;let H=O==="x";m(_,B,H?0:Math.PI/2,k,G===ae+.06?-.065:0,3,$+.1);let J=G===ae+.06?.06:0;H?C(_-k/2,_+k/2,B-$/2,B+$/2,e,J):C(_-$/2,_+$/2,B-k/2,B+k/2,e,J);for(let V of[-k/2,k/2])H?ue(_+V,B-$/2,_+V,B+$/2):ue(_-$/2,B+V,_+$/2,B+V);e=F,Ce=0};h(r.pw,-30.5,-2.5,"z",1.9,1),h(r.pe,30.5,.7,"z",1.9,1),h(r.sw,-35.25,-5.25,"x",1.9,.5),h(r.se,35.25,-5.25,"x",1.9,.5),h(r.sw,-39.75,-7,"z",1.6,.5),h(r.se,39.75,-7,"z",1.6,.5),h(r.pw,-46.5,-5.25,"x",1.9,.5),h(r.pe,53,-5.25,"x",1.9,.5),h(r.sw,-39.75,-7,"z",1.6,.5,1,ae),h(r.se,35.25,-5.25,"x",1.9,.5,1,ae),h(r.sw,-30.75,-7,"z",1.6,.5,1,ae+.06),h(r.se,30.75,-7,"z",1.6,.5,1,ae+.06),h(r.up,-15.25,-6,"z",1.5,.5,1,ae+.06),h(r.up,15.25,2,"z",1.5,.5,1,ae+.06);for(let E of Object.values(gt))h(r.dn,E,-14.75,"x",1.9,.5,-1,Ie);h(r.dn,-30.75,-16.8,"z",1.9,.5,-1,Ie),h(r.dn,30.75,-16.8,"z",1.9,.5,-1,Ie),h(r.dn,0,-9,"z",1.9,.5,-1,Ie),h(r.mu,0,-18.25,"x",1.9,.5,-1,Ie),h(r.mu,-9.25,-19.9,"z",1.9,.5,-1,Ie),h(r.mu,9.25,-19.9,"z",1.9,.5,-1,Ie),h(r.mm,-24.75,-20,"z",1.9,.5,-1,Ie),h(r.dn,15.5,-9,"z",1.9,.5,-1,Ie);let w=(E,_,B,O,k,$,tt,G,F=vt)=>{s=E;let H=e;e=F;let J=_==="s"||_==="n",V=_==="s"?8.25:_==="n"?-18.25:_==="w"?-56.25:56.25,ot=_==="s"||_==="e"?.05:-.05,Ot=J?0:Math.PI/2;J?m(B,V,Ot,O,k.v0,k.v1,.58):m(V,B,Ot,O,k.v0,k.v1,.58),J?y(B,V+ot,Ot,O,k.v0,k.v1,$,tt):y(V+ot,B,Ot,O,k.v0,k.v1,$,tt),G&&(J?S(B,V-Math.sign(ot)*.39,Ot,O,k.v1,G):S(V-Math.sign(ot)*.39,B,Ot,O,k.v1,G)),e=H};for(let E of ct)w(r.pw,"s",E,1.7,Y,2,7,t.curtainRed);for(let E of[-2,5])w(r.pw,"w",E,1.7,Y,2,7,t.curtainRed);for(let E of[-52,-44])w(r.pw,"n",E,1.4,T,2,4,t.curtain);for(let E of[-14.5,-9.5])w(r.pw,"w",E,1.4,T,2,4,t.curtain);for(let E of it)w(r.pe,"s",E,2.2,R,3,3),w(r.gm,"s",E,1.4,lt,2,3,t.curtainBlue,ae);for(let E of[-2,5])w(r.pe,"e",E,2.2,R,3,3),w(r.gm,"e",E,1.4,lt,2,3,t.curtainBlue,ae);for(let E of[44,52])w(r.pe,"n",E,1.7,Rt,2,4);for(let E of[-14.5,-9.5])w(r.pe,"e",E,1.7,Rt,2,4);w(r.sw,"n",-35.25,2.2,St,3,5),w(r.se,"n",35.25,2.2,St,3,5);let b=(E,_,B,O,k,$=t.ceil)=>{let tt=Qn[_];s=E,B&&s.floor(B,tt.x0,tt.x1,tt.z0,tt.z1,O),k&&s.floor($,tt.x0,tt.x1,tt.z0,tt.z1,O+k,!1)};b(r.pw,"ball",t.parquet,vt,li),b(r.pw,"book",t.parquet,vt,Mn),b(r.pe,"gym",t.parquet,vt,li),b(r.pe,"pool",null,vt,Mn),b(r.ob,"obs",t.carpetDark,ae,lr,t.stars),b(r.gm,"game",t.parquet,ae,lr),b(r.sw,"wst",null,vt,li),b(r.se,"est",null,vt,li),b(r.dn,"tun",t.marble,Ie,oi),b(r.dn,"safe",t.stone,Ie,oi),b(r.dn,"sit",t.carpetDark,Ie,oi),b(r.dn,"club",t.dark,Ie,oi,t.dark),b(r.dn,"gar",t.concrete,Ie,oi,t.concrete),b(r.mu,"mhall",t.parquet,Ie,oi),b(r.mm,"mmod",t.carpetDark,Ie,oi),b(r.mr,"mroad",t.stone,Ie,oi),b(r.mt,"mtv",t.dark,Ie,oi,t.dark);{let E=Qn.pool,_=vi;s=r.pe;for(let[k,$,tt,G]of[[E.x0,_.x0,E.z0,E.z1],[_.x1,E.x1,E.z0,E.z1],[_.x0,_.x1,E.z0,_.z0],[_.x0,_.x1,_.z1,E.z1]])s.floor(t.tile,k,$,tt,G,vt);let B=vt-_.d,O=_.x0+4;s.quad(t.azure,[[_.x0,vt,_.z1],[O,B,_.z1],[O,B,_.z0],[_.x0,vt,_.z0]],[[0,0],[4,0],[4,8],[0,8]]),s.floor(t.azure,O,_.x1,_.z0,_.z1,B);for(let[k,$]of[[[_.x0,_.z0],[_.x1,_.z0]],[[_.x1,_.z0],[_.x1,_.z1]],[[_.x1,_.z1],[_.x0,_.z1]]])d(t.azure,new cs("x","x",k,$,1),B,vt,[]);for(let k of[_.z0-.15,_.z1+.15])s.slab(t.trim,(_.x0+_.x1)/2,vt,k,_.x1-_.x0+.6,.03,.3);s.slab(t.trim,_.x1+.15,vt,1.5,.3,.03,_.z1-_.z0);for(let k of[-.5,1.5,3.5])s.floor(t.navy,O,_.x1,k-.1,k+.1,B+.01);s.floor(t.pool,_.x0+.3,_.x1,_.z0,_.z1,vt-.12)}}s=r.low;function oe(h,w,b){s=w;let E=15,_=(h.z0-h.z1)/E,B=h.h/E,O=h.xa-h.x0,k=h.x0+O/2,$=h.x1-O/2,tt=(h.x0+h.x1)/2,G=h.xb-h.xa;for(let Xt=0;Xt<E;Xt++){let Be=h.z0-_*(Xt+.5),Ze=B*(Xt+1),Tn=h.h+B*(E-Xt),xe=_+.001;s.slab(t.trim,k,vt,Be,O,Ze,xe),s.slab(t.red,k,vt+Ze,Be,1.5,.012,xe),s.slab(t.trim,$,vt,Be,O,Tn,xe),s.slab(t.red,$,vt+Tn,Be,1.5,.012,xe)}let F=26,H=(h.z0-h.z1)/F,J=(vt-Ie)/F;for(let Xt=0;Xt<F;Xt++){let Be=h.z0-H*(Xt+.5),Ze=vt-J*(Xt+1);s.slab(t.stone,tt,Ze-.3,Be,G,.3,H+.001),s.slab(t.red,tt,Ze,Be,1.7,.012,H+.001)}s.slab(t.stone,tt,vt-.5,h.z0+.06,G,.494,.12),s.floor(t.marble,h.x0,h.x1,h.z0,h.zs,vt),s.box(t.trim,tt,vt+h.h-.16,(h.zn+h.z1)/2,h.x1-h.x0,.3,h.z1-h.zn),s.floor(t.stone,h.x0,h.x1,h.zn,h.z1,vt+h.h),s.box(t.trim,tt,ae-.13,(h.z0+h.zs)/2,h.x1-h.x0,.24,h.zs-h.z0),s.floor(t.stone,h.x0,h.x1,h.z0,h.zs,ae),s.floor(t.marble,h.x0,h.x1,h.zn,h.z1,Ie);let V=(Xt,Be,Ze=[])=>d(t.wallTun,new cs("x","x",Xt,Be,1),Ie,vt,Ze),ot=[{u0:0,u1:0,v0:Ie,v1:Ie+3}],Ot=(Xt,Be)=>(ot[0].u0=Math.abs(Xt-Be)-.95,ot[0].u1=ot[0].u0+1.9,ot);V([h.x0,h.zn],[h.x1,h.zn]),V([h.x0,h.z1],[h.x0,h.zn],b>0?Ot(-16.8,h.z1):[]),V([h.x1,h.zn],[h.x1,h.z1],b<0?Ot(-16.8,h.zn):[]),V([h.xa,h.z1],[h.x0,h.z1]),V([h.x1,h.z1],[h.xb,h.z1]),V([h.xa,h.z0],[h.xa,h.z1]),V([h.xb,h.z1],[h.xb,h.z0]);let ne=vt+h.h;Ti([h.xa,vt,h.z0],[h.xa,ne,h.z1]),Ti([h.xa,ne,h.z1],[h.xb,ne,h.z1]),Ti([h.xb,ne,h.z1],[h.xb,ae,h.z0]),Ti([h.xb,ae,h.z0],[h.x0,ae,h.z0]),Ce=2,Yn(h.xa,h.z0,h.xa,h.z1,vt,ne),Yn(h.xb,h.z0,h.xb,h.z1,ae,ne),Yn(h.xa,h.z1,h.xb,h.z1,ne),Ce=0,ue(h.xb,h.z0,h.x1,h.z0),Ce=1,Yn(h.x0,h.z0,h.xb,h.z0,ae),Ce=-1,ue(h.xa,h.z0,h.xa,h.z1),ue(h.xb,h.z0,h.xb,h.z1),ue(h.x0,h.z1,h.xa,h.z1),ue(h.xb,h.z1,h.x1,h.z1),ue(h.x0,h.zn,h.x1,h.zn);for(let Xt of[h.x0,h.x1])Xt===h.x0==b>0?(ue(Xt,h.zn,Xt,-17.75),ue(Xt,-15.85,Xt,h.z1)):ue(Xt,h.zn,Xt,h.z1);Ce=0;let pe=b<0?Mt:_t,Me=(Xt,Be,Ze,Tn,xe)=>{let me=Xt===pe.n||Xt===pe.s?[Xt.uOf(Be,Xt.A[1]),Xt.uOf(Ze,Xt.A[1])]:[Xt.uOf(Xt.A[0],Be),Xt.uOf(Xt.A[0],Ze)];Xt.block.push({u0:Math.min(...me),u1:Math.max(...me),v0:Tn,v1:xe})};Me(pe.n,h.x0,h.x1,0,h.h+.06);for(let Xt=0;Xt<E;Xt++){let Be=h.z0-_*Xt;Me(pe.w,Be,Be-_,0,B*(Xt+1)+.06),Me(pe.e,Be,Be-_,0,h.h+B*(E-Xt)+.06)}for(let Xt of[pe.w,pe.e])Me(Xt,h.zn,h.z1,0,h.h+.06),Me(Xt,h.z0,h.zs,4.8,5.2);Me(pe.s,h.x0,h.x1,4.8,5.2)}for(let h of[-1,1])s.slab(t.wood,h*1.02,e,7.45,.07,3.05,.95),s.ball(t.gold,h*.95,e+1.1,7.1,.05,8);let Ht=Qn;s.floor(t.marble,Ht.hall.x0,Ht.hall.x1,0,8,e),s.floor(t.parquet,Ht.gallery.x0,Ht.gallery.x1,-8,8,e),s.floor(t.parquet,Ht.library.x0,Ht.library.x1,-8,8,e),s=o;for(let h of["big","cab"])s.floor(t.parquet,Ht[h].x0,Ht[h].x1,Ht[h].z0,Ht[h].z1,e);s=a,s.floor(t.parquet,16,30,-1.75,8,e),s.floor(t.carpetDark,16,30,-8,-2.25,e);for(let h of["big","cab","dining","cinema"])s=h==="big"||h==="cab"?o:a,s.floor(t.ceil,Ht[h].x0,Ht[h].x1,Ht[h].z0,Ht[h].z1,e+i,!1);s=r.low;for(let h of["hall","gallery","library"])s.floor(t.ceil,Ht[h].x0,Ht[h].x1,Ht[h].z0,Ht[h].z1,e+i,!1);u(!0),s=r.up;for(let[h,w]of[["uhall",t.parquet],["ugal",t.parquet],["ubed",t.carpetBed]])s.floor(w,Ht[h].x0,Ht[h].x1,Ht[h].z0,Ht[h].z1,e),s.floor(t.ceil,Ht[h].x0,Ht[h].x1,Ht[h].z0,Ht[h].z1,e+i,!1);u(!1),s=r.st,s.floor(t.marble,-15,-6.6,-17,-9,vt),s.floor(t.ceil,-15,-6.6,-17,-9,vt+9.1,!1),s=r.gd,s.floor(t.tile,6.6,15,-17,-9,vt),s.floor(t.ceil,6.6,15,-17,-9,vt+Mn,!1),s.floor(t.sky,7.8,13.8,-15.8,-10.2,vt+Mn-.05,!1);for(let h=0;h<=6;h++)s.box(t.trim,7.8+h,vt+Mn-.07,-13,.07,.1,5.7);for(let h of[-15.8,-13,-10.2])s.box(t.trim,10.8,vt+Mn-.07,h,6.1,.1,.07);s=r.low;let Qt=(h,w,b,E,_)=>{let B=new Qr(1,64);if(_){let O=B.attributes.position,k=B.attributes.uv;for(let $=0;$<O.count;$++)k.setXY($,O.getX($)*I.a*b,O.getY($)*I.b*b)}B.scale(I.a*b,I.b*b,1),B.rotateX(E?-Math.PI/2:Math.PI/2),s.add(h,B,I.cx,w,I.cz)};Qt(t.parquet,e,1,!0,!0),Qt(t.ceil,e+i,1,!1),Qt(t.carpetOval,e+.015,.74,!0);{let h=new Dn(1,.02,6,64);h.scale(I.a*.62,I.b*.62,2),h.rotateX(Math.PI/2),s.add(t.trim,h,I.cx,e+i-.02,I.cz)}u(!0),s=r.up,Qt(t.parquet,e,1,!0,!0),Qt(t.ceil,e+i,1,!1),Qt(t.carpetOval,e+.015,.62,!0),u(!1),s=r.low,s.slab(t.redEdge,0,e,4,1.8,.012,7.7),s.slab(t.red,0,e,4,1.62,.02,7.7);let ee=(h,w,b=1)=>{let E=Ce===1?.85:1.5*Math.min(1,b),_=e+i-E;s.cyl(t.gold,h,_,w,.02,.02,E,6);for(let[B,O,k]of[[.62*b,10,-.08],[.36*b,6,.28]]){let $=new Dn(B,.022,6,36);$.rotateX(Math.PI/2),s.add(t.gold,$,h,_+k,w);for(let tt=0;tt<O;tt++){let G=tt/O*2*Math.PI,F=h+Math.cos(G)*B,H=w+Math.sin(G)*B;s.cyl(t.trim,F,_+k,H,.02,.02,.12,6),s.ball(t.bulb,F,_+k+.16,H,.042,8),tt%2===0&&s.box(t.gold,h+Math.cos(G)*B/2,_+k,w+Math.sin(G)*B/2,B,.016,.016,-G)}}};ee(0,4),ee(0,-5.2),ee(10.1,1),s.floor(t.sky,-11.7,-8.55,-5.6,5.6,e+i-.05,!1);for(let h=0;h<=7;h++)s.box(t.trim,-10.125,e+i-.07,-5.6+11.2*h/7,3.3,.1,h%7?.06:.16);for(let h of[-11.7,-10.125,-8.55])s.box(t.trim,h,e+i-.07,0,h===-10.125?.06:.16,.1,11.3);let Zt=(h,w,b,E,_,B,O,k=0,$=.05)=>s.add(h,new Ll(_,B,O,2,$),w,b+B/2,E,k),jt=(h,w,b,E,_=0)=>{let B=new ln(b,E);B.rotateX(-Math.PI/2),s.add(t.shade,B,h,e+.028,w,_)},q=(h,w,b,E,_)=>Di.push([h-b/2,h+b/2,w-E/2,w+E/2],_),Ft=(h,w,b,E,_,B,O=.06)=>{for(let k of[-1,1])for(let $ of[-1,1])s.slab(h,w+k*(E/2-O/2),e,b+$*(_/2-O/2),O,B,O)},ft=(h,w,b,E)=>{for(let _ of Bi){if(_.fy!==e||_ instanceof us)continue;let B=_.uOf(h,w),O=(h-_.A[0])*_.n[0]+(w-_.A[1])*_.n[1];O>0&&O<b+.14&&B>-b&&B<_.L+b&&_.block.push({u0:B-b,u1:B+b,v0:0,v1:E})}};for(let h of[-3.6,1]){jt(-10.1,h,1.3,2.7),Zt(t.leather,-10.1,e+.36,h,.72,.14,2),Ft(t.wood,-10.1,h,.64,1.9,.37),q(-10.1,h,.7,2,.5);for(let w of[-.5,.5])Sn(-10.1,h+w,null,.5,[-11.1,h+w])}for(let h of[-1,1]){let w=h*4.42,b=1.5;jt(w,b,1,1.9),s.slab(t.stone,w,e+.82,b,.5,.05,1.35),s.slab(t.gold,w,e+.74,b,.42,.08,1.25),Ft(t.gold,w,b,.42,1.25,.76,.05),q(w,b,.5,1.35),ft(w,b,.34,1.62),ft(w,b,.74,.9),s.cyl(t.trim,w,e+.87,b,.08,.15,.3,14);for(let E=0;E<26;E++){let _=l()*6.28,B=l()*.24;s.ball(E%3?t.leaf2:t.flower,w+Math.cos(_)*B,e+1.24+l()*.26,b+Math.sin(_)*B,.05+l()*.035,6)}}let zt=(h,w)=>{jt(h,w,1,1),s.cyl(t.pot,h,e,w,.2,.28,.46,14);for(let b=0;b<16;b++){let E=b*2.4,_=.1+l()*.34;s.ball(b%2?t.leaf:t.leaf2,h+Math.cos(E)*_,e+.75+l()*.95,w+Math.sin(E)*_,.17+l()*.09,7)}Ee.push([h,w,.32]),ft(h,w,.71,1.96)};zt(-14.4,7.3),zt(-5.85,-7.4),zt(4.2,7.3),zt(-4.2,7.3);{jt(0,-9.6,2.9,1.9),s.slab(t.wood,0,e+.74,-9.6,2.15,.07,1.12);for(let w of[-1,1]){s.slab(t.wood,w*.76,e,-9.6,.56,.74,1);for(let b of[0,1,2])w>0&&b===2||(s.slab(t.wood,w*.76,e+.08+b*.21,-9.6-.5,.46,.18,.04),s.ball(t.gold,w*.76,e+.17+b*.21,-9.6-.53,.02,6))}s.slab(t.wood,0,e+.08,-9.6+.42,1,.66,.06);for(let w of[-.72,0,.72])s.slab(t.gold,w,e+.14,-9.6+(w?.505:.455),w?.4:.7,.46,.012),s.slab(t.wood,w,e+.16,-9.6+(w?.51:.46),w?.36:.66,.42,.014);q(0,-9.6,2.15,1.12,.81),s.slab(t.leather,0,e+.81,-9.6-.05,.8,.008,.5),s.slab(t.paper,.06,e+.82,-9.6-.06,.24,.006,.32,.1),s.slab(t.navy,-.72,e+.81,-9.6,.2,.05,.28,.2),s.slab(t.red,-.72,e+.86,-9.6,.18,.04,.26,.05),s.cyl(t.gold,.8,e+.81,-9.6+.1,.09,.02,.3,12),s.cyl(t.green,.8,e+1.1,-9.6+.1,.19,.1,.16,16),jt(0,-9.6-1.15,1.2,1.2),Zt(t.leather,0,e+.42,-9.6-1.1,.66,.14,.62),Zt(t.leather,0,e+.5,-9.6-1.42,.64,.85,.14);for(let w of[-1,1])Zt(t.leather,w*.34,e+.5,-9.6-1.1,.09,.24,.5,0,.03);s.cyl(t.dark,0,e+.06,-9.6-1.1,.05,.05,.38,8),s.cyl(t.dark,0,e,-9.6-1.1,.32,.28,.06,10),Ee.push([0,-9.6-1.1,.38]),Sn(0,-9.6-1.05,Math.PI,.56,[.95,-9.6-1.25]);for(let w of[-1,1]){let b=w*1.75,E=-5.6;jt(b,E,1.5,2.9),Zt(t.sofa,b,e+.1,E,.92,.34,2.15),Zt(t.sofa,b+w*.36,e+.3,E,.24,.56,2.15);for(let _ of[-1,1])Zt(t.sofa,b,e+.2,E+_*1,.9,.44,.2),Zt(t.sofa,b-w*.06,e+.4,E+_*.46,.64,.14,.88),Zt(t.cushion,b+w*.14,e+.52,E+_*.7,.14,.36,.36);q(b,E,.95,2.2,.54);for(let _ of[-.46,.46])Sn(b-w*.08,E+_,w*Math.PI/2,.54,[b-w*.82,E+_])}jt(0,-5.6,1.4,1.9),s.slab(t.wood,0,e+.4,-5.6,.85,.05,1.35),Ft(t.wood,0,-5.6,.78,1.26,.4),s.cyl(t.trim,0,e+.45,-5.6,.14,.2,.08,16);for(let w=0;w<9;w++)s.ball(t.flower2,(l()-.5)*.26,e+.56+l()*.05,-5.6+(l()-.5)*.26,.055,7);q(0,-5.6,.85,1.35,.45)}let Vt=(h,w,b,E,_=!0)=>{let B=Math.cos(b),O=Math.sin(b),k=(tt,G,F,H,J,V,ot)=>s.slab(tt,h+G*B+H*O,e+F,w-G*O+H*B,J,V,ot,b);k(E,0,.42,0,.48,.07,.46),k(t.wood,0,.38,0,.5,.05,.48),k(E,0,.56,.215,.4,.46,.05);for(let tt of[-1,1])k(t.wood,tt*.22,0,.22,.045,1.08,.045),k(t.wood,tt*.22,0,-.2,.045,.4,.045);k(t.wood,0,1.04,.22,.5,.07,.05),Ee.push([h,w,.24],.49);let $=_?1:-1;Sn(h,w,b,.49,[h+O*.8*$,w+B*.8*$])};s=o;{ee(-19.6,-3.5,1.15),ee(-26.4,-3.5,1.15);let h=new ln(6.4,9.6);h.rotateX(-Math.PI/2),h.rotateY(Math.PI/2),s.add(t.rug,h,-23,e+.014,-3.5);for(let B of[-20.4,-25.6]){jt(B,-3.5,1.3,2.7),Zt(t.cushion,B,e+.36,-3.5,.72,.14,2),Ft(t.gold,B,-3.5,.64,1.9,.37),q(B,-3.5,.7,2,.5);for(let O of[-.5,.5])Sn(B,-3.5+O,null,.5,[B+(B<-23?.95:-.95),-3.5+O])}let w=-28,b=-6.1,E=new Ii;E.moveTo(-.75,.75),E.lineTo(.75,.75),E.lineTo(.75,-.1),E.bezierCurveTo(.75,-.7,.15,-.55,.05,-1.1),E.bezierCurveTo(-.05,-1.45,-.75,-1.4,-.75,-.9),E.closePath();let _=new Is(E,{depth:.28,bevelEnabled:!1,curveSegments:10});_.rotateX(Math.PI/2),s.add(t.dark,_,w,e+1,b,0),jt(w,b,2.4,3);for(let[B,O]of[[-.62,.6],[.62,.6],[-.4,-1]])s.cyl(t.dark,w+B,e,b+O,.04,.06,.74,8);s.slab(t.dark,w,e+.78,b+.86,1.5,.1,.26),s.slab(t.paper,w,e+.88,b+.87,1.3,.015,.2);for(let B=0;B<24;B++)[2,6,9,13,16,20].includes(B)||s.slab(t.dark,w-.62+B*.054,e+.892,b+.82,.022,.014,.11);s.slab(t.paper,w,e+1.02,b+.45,.5,.3,.02),s.slab(t.leather,w,e+.44,b+1.5,.8,.08,.36),Ft(t.dark,w,b+1.5,.74,.3,.44,.05),q(w,b-.15,1.55,2.2),Ee.push([w,b+1.5,.26],.5),Sn(w,b+1.5,0,.5,[w,b+2.35]),zt(-29.4,.4),zt(-16.6,.4),zt(-16.6,-7.4)}{ee(-23,4.75,1.1);let h=-23,w=4.75;jt(h,w,8.4,3.2);let b=new Pe(1,1,.08,40);b.scale(3.6,1,.95),s.add(t.wood,b,h,e+.76,w);let E=new Pe(1,1,.03,40);E.scale(3.45,1,.82),s.add(t.leather,E,h,e+.805,w);for(let _ of[-1.9,0,1.9])s.slab(t.wood,h+_,e,w,.5,.72,.7);for(let[_,B]of[[-3,.5],[-2,.72],[-1,.85],[0,.88],[1,.85],[2,.72],[3,.5]])Di.push([h+_-.5,h+_+.5,w-B,w+B],.82);for(let _ of[-2.4,-1.2,0,1.2,2.4])for(let B of[-1,1])Vt(h+_,w+B*(1.28-Math.abs(_)*.09),B>0?0:Math.PI,t.leather),s.slab(t.paper,h+_,e+.82,w+B*.5,.22,.006,.3);Vt(h-4.05,w,-Math.PI/2,t.red),Vt(h+4.05,w,Math.PI/2,t.red);for(let _ of[-1.7,1.7])s.cyl(t.gold,h+_,e+.82,w,.09,.02,.3,12),s.cyl(t.green,h+_,e+1.1,w,.19,.1,.16,14);zt(-29.4,7.3),zt(-16.6,2.1)}s=a;{ee(19.6,3.1),ee(26.4,3.1);let h=23,w=3.4,b=new ln(4.6,10.6);b.rotateX(-Math.PI/2),b.rotateY(Math.PI/2),s.add(t.rug,b,h,e+.014,w),jt(h,w,9,2.6),s.slab(t.trim,h,e+.3,w,7.4,.44,1.36),s.slab(t.trim,h,e+.74,w,7.5,.04,1.46),Ft(t.wood,h,w,7.1,1.1,.4,.1),q(h,w,7.5,1.46,.78);for(let E of[-3,-1.8,-.6,.6,1.8,3])for(let _ of[-1,1])Vt(h+E,w+_*1.12,_>0?0:Math.PI,t.curtainRed),s.cyl(t.paper,h+E,e+.78,w+_*.5,.12,.14,.015,16),s.cyl(t.gold,h+E+.2,e+.78,w+_*.3,.035,.045,.13,8);Vt(h-4.15,w,-Math.PI/2,t.curtainRed),Vt(h+4.15,w,Math.PI/2,t.curtainRed);for(let E of[-2.4,0,2.4]){s.cyl(t.gold,h+E,e+.78,w,.08,.025,.34,10);for(let _ of[-.14,0,.14])s.cyl(t.trim,h+E+_,e+1.12,w,.014,.014,.16,6),s.ball(t.bulb,h+E+_,e+1.3,w,.024,6);if(s.box(t.gold,h+E,e+1.12,w,.32,.02,.03),E)for(let _=0;_<8;_++)s.ball(_%2?t.flower2:t.leaf2,h+E-1.2*Math.sign(E)+(l()-.5)*.3,e+.88+l()*.1,w+(l()-.5)*.3,.07,6)}zt(29.4,7.3),zt(16.6,7.3),zt(29.4,-1.1)}{bt.e.block.push({u0:bt.e.L/2-2.4,u1:bt.e.L/2+2.4,v0:1,v1:4.05});let h=bt.e,w=h.L/2,b=h.at(w-2.35),E=h.at(w+2.35),_=tt=>[tt.x+tt.nx*.006,tt.z+tt.nz*.006],[B,O]=_(b),[k,$]=_(E);s.quad(t.paper,[[B,e+1.05,O],[k,e+1.05,$],[k,e+4,$],[B,e+4,O]]);for(let tt of[20.6,22.9,25.2])for(let G of[-1.65,-.55,.55,1.65]){let F=-5.12+G;s.slab(t.red,tt,e+.16,F,.66,.3,.74),s.slab(t.red,tt-.32,e+.3,F,.16,.8,.74);for(let H of[-1,1])s.slab(t.dark,tt-.02,e+.1,F+H*.46,.7,.56,.12);Sn(tt+.02,F,-Math.PI/2,.48,[tt+.85,F])}for(let tt of[20.6,22.9,25.2])q(tt-.05,-5.12,.85,4.5,.48),jt(tt,-5.12,1.6,5.4);for(let tt of[19,27.4])for(let G of[-7.9,-2.35]){let F=G<-5?1:-1;if(!(tt<20&&F<0)){s.box(t.gold,tt,e+2.5,G+F*.06,.16,.34,.1);{let H=F>0?bt.n:bt.s,J=H.uOf(tt,H.A[1]);H.block.push({u0:J-.12,u1:J+.12,v0:2.28,v1:2.86})}s.ball(t.bulb,tt,e+2.76,G+F*.12,.07,10)}}}s=r.low;let _e=[],Fe,fn=["#6d2a26","#274336","#2b3b58","#7a5a2c","#3c2a22","#8b7a5a","#4b2f49","#a08a5c","#5a2020","#1f3a40"];function Pn(h,w,b,E){let _=Math.cos(E),B=Math.sin(E),O=(H,J)=>[h+H*_+J*B,w-H*B+J*_],k=.4,$=3.25,tt=(H,J,V,ot,Ot,ne,pe)=>{let[Me,Xt]=O(J,ot);s.slab(H,Me,e+V,Xt,Ot,ne,pe,E)};tt(t.wood,0,0,.03,b,$,.05);for(let H of[-1,1])tt(t.wood,H*(b/2-.03),0,k/2,.07,$,k);tt(t.wood,0,$,k/2,b+.1,.12,k+.1),tt(t.wood,0,0,k/2,b,.5,k+.04);for(let H=0;H<7;H++){let J=.52+H*.39;tt(t.wood,0,J-.02,k/2,b-.1,.03,k-.02);let V=-b/2+.09;for(;V<b/2-.11;){let ot=.028+l()*.034,Ot=.22+l()*.1;if(l()<.05){V+=.09;continue}let[ne,pe]=O(V+ot/2,k-.13);_e.push([ne,e+J+.012+Ot/2,pe,ot*.94,Ot,.2,E,fn[l()*fn.length|0]]),V+=ot}}let[G,F]=[O(-b/2,0),O(b/2,k+.03)];Di.push([Math.min(G[0],F[0]),Math.max(G[0],F[0]),Math.min(G[1],F[1]),Math.max(G[1],F[1])])}for(let h of[-6.35,-3.15,3.25,6.1])Pn(15,h,h>6?2.45:3.15,-Math.PI/2);for(let h of[-4.75,4.85])s.slab(t.wood,14.84,e,h,.34,3.3,.09);M.e.block.push({u0:0,u1:M.e.L,v0:0,v1:3.5}),Pn(6.95,-8,2.9,0);{let h=M.n.uOf(6.95,-8);M.n.block.push({u0:h-1.6,u1:h+1.6,v0:0,v1:3.5})}Pn(11.88,-8,.95,0);{let h=M.n.uOf(11.88,-8);M.n.block.push({u0:h-.55,u1:h+.55,v0:0,v1:3.5})}{for(let E of[-1,1])s.slab(t.trim,10+E*.82,e,-8+.2,.34,1.2,.4);s.slab(t.trim,10,e+1.02,-8+.2,1.98,.24,.4),s.slab(t.stone,10,e+1.26,-8+.24,2.2,.07,.52),s.slab(t.dark,10,e,-8+.03,1.32,1.04,.05),s.slab(t.stone,10,e,-8+.5,2.1,.04,1);for(let[E,_]of[[-.12,.3],[.14,-.25],[0,.05]]){let B=new Pe(.055,.055,.7,8);B.rotateZ(Math.PI/2),s.add(t.trunk,B,10+E,e+.1+Math.abs(_)*.3,-8+.2,_)}for(let E=0;E<7;E++)s.add(t.fire,new os(.05+l()*.05,.2+l()*.22,6),10+(l()-.5)*.5,e+.3,-8+.18);s.cyl(t.gold,10-.85,e+1.33,-8+.25,.06,.02,.26,10),s.cyl(t.trim,10-.85,e+1.59,-8+.25,.018,.018,.16,6),s.cyl(t.gold,10+.85,e+1.33,-8+.25,.06,.02,.26,10),s.cyl(t.trim,10+.85,e+1.59,-8+.25,.018,.018,.16,6),Di.push([10-1.1,10+1.1,-8,-8+.55]);let b=M.n.uOf(10,-8);M.n.block.push({u0:b-1.15,u1:b+1.15,v0:0,v1:1.5})}{let h=new ln(4.2,6.2);h.rotateX(-Math.PI/2),s.add(t.rug,h,10.1,e+.014,-2.2);for(let w of[-1,1]){let b=10.1+w*1.35,E=-4.6,_=-w*.5;jt(b,E,1.5,1.5);let B=Math.cos(_),O=Math.sin(_),k=(tt,G)=>[b+tt*B+G*O,E-tt*O+G*B],$=(tt,G,F,H,J,V)=>{let[ot,Ot]=k(tt,G);Zt(t.leather,ot,e+F,Ot,H,J,V,_,.06)};$(0,0,.14,.8,.3,.8),$(0,.36,.3,.8,.75,.18),$(-.36,0,.3,.16,.36,.78),$(.36,0,.3,.16,.36,.78),Ee.push([b,E,.5],.46),Sn(b,E,_,.46)}jt(10.1,-.6,2.8,1.8),s.slab(t.wood,10.1,e+.73,-.6,2.1,.06,1.05),Ft(t.wood,10.1,-.6,1.95,.92,.73,.09),q(10.1,-.6,2.1,1.05,.79),s.slab(t.navy,9.6,e+.79,-.6,.26,.06,.34,.3),s.slab(t.red,9.62,e+.85,-.6,.24,.05,.32,.1),s.slab(t.paper,10.2,e+.79,-.55,.42,.02,.3,-.1),s.cyl(t.gold,10.9,e+.79,-.6,.09,.02,.3,12),s.cyl(t.green,10.9,e+1.08,-.6,.19,.1,.16,16),s.cyl(t.wood,7.4,e,-4.9,.26,.05,.5,12);{let w=new Dn(.42,.025,6,32);w.rotateX(Math.PI/2),s.add(t.wood,w,7.4,e+.86,-4.9)}for(let w of[0,1,2])s.cyl(t.wood,7.4+Math.cos(w*2.09)*.4,e,-4.9+Math.sin(w*2.09)*.4,.02,.02,.86,6);s.ball(t.globe,7.4,e+.88,-4.9,.36,26),jt(7.4,-4.9,1.3,1.3),Ee.push([7.4,-4.9,.44])}let ke=h=>{let w=new ml(new Ne(1,1,1),new as,h.length),b=new De,E=new yi,_=new $n,B=new Te;return h.forEach((O,k)=>{_.set(0,O[6],0),b.compose(new W(O[0],O[1],O[2]),E.setFromEuler(_),new W(O[3],O[4],O[5])),w.setMatrixAt(k,b),w.setColorAt(k,B.set(O[7]))}),w.computeBoundingSphere(),w};Fe=ke(_e),_e.length=0;let wn=(h,w,b,E,_=.72,B=t.wood)=>{jt(h,w,b+.6,E+.6),s.slab(B,h,e+_-.05,w,b,.05,E),Ft(B,h,w,b-.1,E-.1,_-.05),q(h,w,b,E,_)},Jn=(h,w,b,E=t.flower,_=t.flower2)=>{s.cyl(t.trim,h,w,b,.07,.11,.24,12);for(let B=0;B<14;B++){let O=l()*6.28,k=l()*.17;s.ball(B%3?B%2?E:_:t.leaf2,h+Math.cos(O)*k,w+.32+l()*.18,b+Math.sin(O)*k,.045+l()*.025,6)}},fi=(h,w,b,E,_,B=t.cushion)=>{let O=Math.cos(b),k=Math.sin(b),$=(F,H,J,V,ot,Ot,ne,pe=.05)=>Zt(F,h+H*O+J*k,e+V,w-H*k+J*O,ot,Ot,ne,b,pe);jt(h,w,E+.7,1.6,b),$(_,0,0,.1,E,.34,.9),$(_,0,.36,.3,E,.56,.22);for(let F of[-1,1])$(_,F*(E/2-.08),0,.2,.2,.44,.9),$(_,F*E*.23,-.05,.4,E*.42,.14,.62),$(B,F*E*.34,.16,.52,.34,.34,.13);let tt=Math.abs(O)*E/2+Math.abs(k)*.45,G=Math.abs(k)*E/2+Math.abs(O)*.45;q(h,w,tt*2,G*2,.54);for(let F of[-1,1]){let H=h+F*E*.23*O,J=w-F*E*.23*k;Sn(H,J,b,.54,[H-k*.95,J-O*.95])}},Fi=(h,w,b,E)=>{let _=Math.cos(b),B=Math.sin(b),O=(k,$,tt,G,F,H)=>Zt(E,h+k*_+$*B,e+tt,w-k*B+$*_,G,F,H,b,.06);jt(h,w,1.5,1.5),O(0,0,.14,.8,.3,.8),O(0,.36,.3,.8,.75,.18),O(-.36,0,.3,.16,.36,.78),O(.36,0,.3,.16,.36,.78),Ee.push([h,w,.5],.46),Sn(h,w,b,.46)},Mi=(h,w,b,E)=>{let _=new ln(b,E);_.rotateX(-Math.PI/2),s.add(t.rug,_,h,e+.014,w)},Ti=(h,w)=>{let b=w[0]-h[0],E=w[1]-h[1],_=w[2]-h[2],B=Math.hypot(b,_),O=Math.hypot(B,E);for(let[$,tt,G]of[[1,.09,t.wood],[.12,.05,t.trim]]){let F=new Ne(O+.05,$>.5?.07:.05,tt);F.rotateZ(Math.atan2(E,B)),F.rotateY(Math.atan2(-_,b)),s.add(G,F,(h[0]+w[0])/2,(h[1]+w[1])/2+$,(h[2]+w[2])/2)}let k=Math.round(B/.24);for(let $=1;$<k;$++){let tt=$/k;s.box(t.trim,h[0]+b*tt,h[1]+E*tt+.55,h[2]+_*tt,.035,.9,.035)}for(let $ of[h,w])s.slab(t.trim,$[0],$[1],$[2],.13,1.08,.13),s.ball(t.gold,$[0],$[1]+1.15,$[2],.075,10)};{s=r.st;let h=15,w=(ai.z0-ai.z1)/h,b=ai.h/h,E=2.4;for(let B=0;B<h;B++){let O=ai.z0-w*(B+.5),k=b*(B+1),$=ai.h+b*(h-B),tt=w+.001;s.slab(t.trim,-13.8,vt,O,E,k,tt),s.slab(t.red,-13.8,vt+k,O,1.5,.012,tt),s.slab(t.trim,-7.8,vt,O,E,$-b*0,tt),s.slab(t.red,-7.8,vt+$,O,1.5,.012,tt)}s.slab(t.trim,-10.8,vt,-16,8.4,ai.h-.02,2),s.floor(t.stone,-15,-6.6,-17,-15,vt+ai.h),s.box(t.trim,-10.8,ae-.13,-9.8,8.4,.24,1.6),s.floor(t.stone,-15,-6.6,-10.6,-9,ae);{let B=(O,k,$,tt,G)=>{let F=O===Ut.n||O===Ut.s?[O.uOf(k,O.A[1]),O.uOf($,O.A[1])]:[O.uOf(O.A[0],k),O.uOf(O.A[0],$)];O.block.push({u0:Math.min(...F),u1:Math.max(...F),v0:tt,v1:G})};B(Ut.n,-15,-6.6,0,ai.h+.06);for(let O=0;O<h;O++){let k=ai.z0-w*O;B(Ut.w,k,k-w,0,b*(O+1)+.06),B(Ut.e,k,k-w,0,ai.h+b*(h-O)+.06)}for(let O of[Ut.w,Ut.e])B(O,-17,-15,0,ai.h+.06),B(O,-10.65,-9,4.8,5.2);B(Ut.s,-15,-6.6,4.8,5.2),B(Ut.w,-10.7,-10.5,4.8,6.3)}let _=vt+ai.h;Ti([-12.6,vt,-10.6],[-12.6,_,-15]),Ti([-12.6,_,-15],[-9,_,-15]),Ti([-9,_,-15],[-9,ae,-10.6]),Ti([-9,ae,-10.6],[-15,ae,-10.6]),Ce=2,Yn(-12.6,-10.6,-12.6,-15,vt,_),Yn(-9,-10.6,-9,-15,ae,_),Yn(-12.6,-15,-9,-15,_),Ce=0,ue(-9,-10.6,-6.6,-10.6),Ce=1,Yn(-15,-10.6,-9,-10.6,ae),Ce=0,jt(-10.8,-14,1.6,1.6),s.slab(t.stone,-10.8,vt,-14.2,.8,.9,.8),Jn(-10.8,vt+.9,-14.2),q(-10.8,-14.2,.8,.8);{let B=e;e=ae-.1,ee(-10.8,-13,1.35),e=B}}{s=r.gd;let h=(w,b,E)=>{jt(w,b,1.5,1.5),s.cyl(t.pot,w,e,b,.32,.42,.55,14),s.cyl(t.trunk,w,e+.5,b,.07,.05,1.7*E,7);for(let _=0;_<11;_++){let B=_*2.4,O=new os(.16,1.25,4);O.scale(1,1,.25),O.translate(0,.62,0),O.rotateX(1.05+_%3*.28),s.add(_%2?t.leaf:t.leaf2,O,w,e+.5+1.7*E,b,B)}Ee.push([w,b,.45]),ft(w,b,1.3,3)};h(7.5,-16.2,1),h(14.1,-16.2,1.1),h(7.5,-9.9,.9),h(7.4,-13,.8),h(14.2,-13,.9),s.cyl(t.stone,10.8,e,-13,1.25,1.25,.45,28),s.cyl(t.water,10.8,e+.36,-13,1.08,1.08,.12,28),s.cyl(t.stone,10.8,e+.4,-13,.16,.12,.75,12),s.cyl(t.stone,10.8,e+1.1,-13,.15,.5,.12,18),s.cyl(t.water,10.8,e+1.19,-13,.45,.45,.05,18),Ee.push([10.8,-13,1.25]);for(let[w,b,E]of[[10.8,-16.1,Math.PI],[10.6,-9.85,0]]){s.slab(t.wood,w,e+.4,b,1.7,.07,.46);for(let _ of[-.7,.7])s.slab(t.dark,w+_,e,b,.07,.4,.4);q(w,b,1.7,.46,.48);for(let _ of[-.42,.42])Sn(w+_,b,E,.48)}for(let[w,b]of[[9.2,-16.4],[12.5,-16.4],[14.4,-14.9],[14.4,-11.3],[7.2,-11.4],[7.2,-14.7]]){s.cyl(t.pot,w,e,b,.16,.22,.3,10);for(let E=0;E<9;E++){let _=E*2.4,B=.05+l()*.2;s.ball(E%3?t.leaf2:E%2?t.flower:t.flower2,w+Math.cos(_)*B,e+.4+l()*.28,b+Math.sin(_)*B,.09+l()*.05,6)}Ee.push([w,b,.25])}}u(!0),s=r.up,ee(0,4,.95),Mi(0,4,3.4,5.4),jt(0,4,1.7,1.7),s.cyl(t.wood,0,e+.7,4,.62,.62,.05,28),s.cyl(t.wood,0,e,4,.3,.07,.7,12),Ee.push([0,4,.62],.75),Jn(0,e+.75,4,t.flower2,t.flower),fi(-3.95,1.45,-Math.PI/2,2,t.navy),fi(3.95,1.45,Math.PI/2,2,t.navy),zt(4.25,7.4),zt(-4.25,7.4);{ee(-10.1,-3.6,.95),ee(-10.1,3.6,.95);for(let h of[-2.6,1.6]){jt(-10.1,h,1.3,2.7),Zt(t.curtainRed,-10.1,e+.36,h,.72,.14,2),Ft(t.gold,-10.1,h,.64,1.9,.37),q(-10.1,h,.7,2,.5);for(let w of[-.5,.5])Sn(-10.1,h+w,null,.5,[-11.1,h+w])}zt(-14.4,7.3),zt(-14.4,-7.3),zt(-5.9,7.3),zt(-9.5,-7.4)}{ee(10.1,0,.95),Mi(9.6,-1.2,5,7);let h=13.5,w=-4;jt(h,w,3.6,3.2),s.slab(t.wood,h,e,w,2.5,.34,2.1),Zt(t.sofa,h,e+.32,w,2.42,.3,2.02,0,.08),Zt(t.curtainBlue,h-.45,e+.36,w,1.5,.3,2.08,0,.07);for(let b of[-.5,.5])Zt(t.paper,h+.85,e+.6,w+b,.5,.16,.8,0,.07);s.slab(t.wood,h+1.28,e,w,.1,1.35,2.1);for(let b of[-1.2,1.24])for(let E of[-1.02,1.02])s.slab(t.wood,h+b,e,w+E,.08,2.5,.08);s.slab(t.curtainBlue,h,e+2.46,w,2.62,.1,2.22);for(let b of[-1.08,1.08])s.slab(t.gold,h,e+2.4,w+b,2.6,.06,.04);s.slab(t.gold,h-1.3,e+2.4,w,.04,.06,2.2),q(h,w,2.6,2.2),Sn(h-.5,w,Math.PI/2,.62,[h-1.75,w]),et.e.block.push({u0:et.e.uOf(15,w-1.2),u1:et.e.uOf(15,w+1.2),v0:0,v1:2.7});for(let b of[-1.65,1.65])wn(14.6,w+b,.55,.55,.6),s.cyl(t.gold,14.6,e+.6,w+b,.08,.02,.28,10),s.cyl(t.paper,14.6,e+.86,w+b,.16,.1,.2,14);wn(10.1,6.7,1.7,.75,.74),s.slab(t.paper,10.1,e+.74,6.6,.3,.008,.22,.2),s.cyl(t.gold,10.75,e+.74,6.8,.08,.02,.26,10),s.cyl(t.green,10.75,e+.98,6.8,.17,.09,.15,14),Vt(10.1,5.95,Math.PI,t.curtainBlue),Fi(7,-5.6,-2.4,t.cushion),Fi(7,-2.9,-.75,t.cushion),wn(6.2,-4.2,.6,.6,.5);{let b=et.n,E=b.uOf(9.8,-8);s.slab(t.wood,9.8,e,-7.7,2.2,2.4,.6);for(let _ of[-.55,.55])s.slab(t.trim,9.8+_,e+.1,-7.39,1,2.15,.03),s.ball(t.gold,9.8+_*.12,e+1.2,-7.35,.035,8);Di.push([8.7,10.9,-8,-7.38]),b.block.push({u0:E-1.2,u1:E+1.2,v0:0,v1:2.5})}zt(14.4,7.3),zt(5.95,7.3)}ee(0,-6,.95),fi(-2.6,-6.6,-Math.PI/2,2.1,t.curtain,t.paper),fi(2.6,-6.6,Math.PI/2,2.1,t.curtain,t.paper),jt(0,-6.6,1.7,1.7),s.cyl(t.trim,0,e+.46,-6.6,.6,.6,.04,28),s.cyl(t.gold,0,e,-6.6,.26,.06,.46,12),Ee.push([0,-6.6,.6],.5),Jn(0,e+.5,-6.6,t.flower2,t.paper),Fi(-1.25,-9.7,Math.PI+.45,t.sofa),Fi(1.25,-9.7,Math.PI-.45,t.sofa),u(!1),s=r.low,s=r.ext;let ie=15.5,we=8.5,ge=-8.5,Gs=4.86,sn=(h,w,b=[],E=Qe)=>{let _=new cs("x","x",h,w,1),B=b.map(([O,k,$,tt])=>{let G=Math.abs(_.d[0])>.5?_.uOf(O,h[1]):_.uOf(h[0],O);return{u0:G-k/2,u1:G+k/2,v0:$+vt,v1:tt+vt}});d(t.plinth,_,0,vt,B),d(t.facade,_,vt,E,B),p(t.trim,_,vt-.06,.14,.1,B.filter(O=>O.v0<=vt+.01),0),E===Qe&&p(t.trim,_,vt+4.55,.16,.1,[],0),p(t.trim,_,E-.75,.2,.16,[],0),p(t.trim,_,E-.3,.16,.42,[],0),p(t.trim,_,E-.14,.16,.62,[],0);for(let O=.3;O<_.L;O+=.52){let k=_.at(O);s.box(t.trim,k.x+k.nx*.2,E-.39,k.z+k.nz*.2,.2,.16,.26,Math.atan2(k.nx,k.nz))}return _},cc=[[0,2,0,3.1],...[-12.3,-7.9,7.9,12.3].map(h=>[h,1.4,T.v0,T.v1]),[-3.3,1.1,T.v0,T.v1],[3.3,1.1,T.v0,T.v1],[0,1.6,5.1,8.1],...[-12.3,-7.9,7.9,12.3].map(h=>[h,1.3,5.9,8.1]),[-3.3,1.1,5.9,8.1],[3.3,1.1,5.9,8.1]];sn([-ie,we],[ie,we],cc),sn([ie,we],[ie,ge],[[.05,1.9,0,3],[2,1.5,5.1,8.1]]),sn([-ie,ge],[-ie,we],[[-4.8,1.9,0,3],[-6,1.5,5.1,8.1]]);for(let h of[-1,1]){let w=h*30.5,b=[19,23,27].map(E=>[h*E,1.4,T.v0,T.v1]);h>0?sn([ie,we],[w,we],b,c):sn([w,we],[-ie,we],b,c),h>0?sn([w,ge],[ie,ge],[],c):sn([-ie,ge],[w,ge],[],c),s.floor(t.roof,Math.min(h*ie,w),Math.max(h*ie,w),ge,we,c+.02);for(let E of[we-.15,ge+.15]){s.box(t.trim,h*23,c+.1,E,15,.2,.3),s.box(t.trim,h*23,c+.98,E,15,.1,.34);for(let _=0;_<=30;_++)_%6?s.cyl(t.trim,h*(15.6+_*.493),c+.2,E,.07,.05,.74,6):s.slab(t.trim,h*(15.6+_*.493),c+.2,E,.3,.74,.3)}for(let E of[19,23,27])v(h*E,vt+T.v0,ge-.02,Math.PI,1.4,2.7);ue(h*ie,we,w,we),ue(w,ge,h*ie,ge),s.slab(t.hedge,h*23,0,9.4,12.4,.7,.9),Di.push(h>0?[16.8,29.2,8.5,9.9]:[-29.2,-16.8,8.5,9.9],.7)}sn([ie,ge],[Gs,ge],[[13.4,1.5,0,3]]),sn([-Gs,ge],[-ie,ge],[[-13.85,1.5,0,3],[-7.7,1.5,5.1,8.1]]);{sn([-ie,-17.5],[-ie,ge]),sn([-6.1,-17.5],[-ie,-17.5],[[-10.8,2.2,3.7,7.9]]),sn([-6.1,ge],[-6.1,-17.5]),s.floor(t.roof,-ie,-6.1,-17.5,ge,Qe+.02);let w=[-11.2,-14.7].map(b=>[b,2,.5,4]);sn([ie,-17.5],[6.1,-17.5],[8.3,10.8,13.3].map(b=>[b,1.8,.5,4]),c),sn([ie,ge],[ie,-17.5],w,c),sn([6.1,-17.5],[6.1,ge],w,c),s.floor(t.roof,6.1,ie,-17.5,ge,c+.02),s.box(t.trim,10.8,c+.3,-17.5+.15,9.4,.5,.24);for(let b of[6.25,ie-.15])s.box(t.trim,b,c+.3,-13,.24,.5,9);Ce=0,ue(-ie,-17.5,-ie,ge),ue(-ie,-17.5,-6.1,-17.5),ue(-6.1,-17.5,-6.1,ge),ue(6.1,-17.5,6.1,ge),ue(6.1,-17.5,ie,-17.5),ue(ie,-17.5,ie,ge);for(let b of[-9.5,-15.6])v(-6.08,vt+1,b,Math.PI/2,1.1,2.4);for(let b of[-10.5,-13,-15.5])v(-ie-.02,vt+5.9,b,-Math.PI/2,1.1,2.1)}let D=0,rt=0;for(let h=0;h<dt.L;h+=.02){let w=dt.at(h);w.z-w.nz*.45<ge&&(D||(D=h),rt=h)}{let h=[...dt.open.filter(E=>E.v0>.1).map(E=>({...E,v0:E.v0+vt,v1:E.v1+vt})),...X.open.filter(E=>E.v0>.1).map(E=>({...E,v0:E.v0+ae,v1:E.v1+ae}))];d(t.plinth,dt,0,vt,h,-.45,!0,D,rt),d(t.facade,dt,vt,Qe,h,-.45,!0,D,rt);let w=28;for(let E=0;E<w;E++){let _=dt.at(D+(rt-D)*E/w),B=dt.at(D+(rt-D)*(E+1)/w),O=ot=>[ot.x-ot.nx*.45,ot.z-ot.nz*.45],k=O(_),$=O(B),tt=Math.hypot($[0]-k[0],$[1]-k[1])+.1,G=-(_.nx+B.nx)/2,F=-(_.nz+B.nz)/2,H=Math.atan2(G,F),J=(k[0]+$[0])/2,V=(k[1]+$[1])/2;for(let[ot,Ot,ne]of[[vt-.06,.14,.1],[vt+4.55,.16,.1],[Qe-.75,.2,.16],[Qe-.3,.16,.42],[Qe-.14,.16,.62]])s.box(t.trim,J+G*ne/2,ot+Ot/2,V+F*ne/2,tt+ne*.12,Ot,ne,H);s.box(t.trim,J-G*.1,Qe+.94,V-F*.1,tt,.14,.3,H),s.box(t.trim,J-G*.1,Qe+.1,V-F*.1,tt,.2,.3,H);for(let ot of[-.25,.25])s.cyl(t.trim,J-G*.1+F*ot*tt,Qe+.2,V-F*.1-G*ot*tt,.06,.06,.68,6);E&&ue(k[0],k[1],$[0],$[1])}let b=new Qr(1,48);b.scale(I.a+.4,I.b+.4,1),b.rotateX(-Math.PI/2),s.add(t.roof,b,I.cx,Qe+.02,I.cz)}for(let h of[7.9,12.3])v(h,vt+5.95,ge-.02,Math.PI,1.3,2.1);for(let h of[-6,-2,2,6])for(let w of[-1,1])h!==(w<0?-6:2)&&v(w*(ie+.02),vt+6,h,w*Math.PI/2,1.3,2.1);s.floor(t.roof,-ie,ie,ge,we,Qe+.02);{let h=new Pe(.62,1,1.5,4,1);h.rotateY(Math.PI/4),h.scale(1.414,1,1.414),s.add(t.roof,h,0,Qe+.75,0,0,12.6,1,6.2)}let ht=(h,w,b,E,_=.36)=>{let B=Math.hypot(b-h,E-w),O=Math.atan2(-(E-w),b-h),k=(h+b)/2,$=(w+E)/2;s.box(t.trim,k,Qe+.1,$,B,.2,.34,O),s.box(t.trim,k,Qe+.94,$,B+.1,.14,.34,O);let tt=Math.round(B/_);for(let G=0;G<=tt;G++){let F=G/tt,H=h+(b-h)*F,J=w+(E-w)*F;G%8===0?s.slab(t.trim,H,Qe+.2,J,.4,.7,.4):s.cyl(t.trim,H,Qe+.2,J,.075,.055,.68,6)}},at=.15;ht(-ie+at,we-at,-5.9,we-at),ht(5.9,we-at,ie-at,we-at),ht(-ie+at,-17.5+at,-6.1-at,-17.5+at),ht(-6.1-at,-17.5+at,-6.1-at,ge+at),ht(-ie+at,-17.5+at,-ie+at,ge+at),ht(Gs,ge+at,ie-at,ge+at),ht(-ie+at,ge+at,-ie+at,we-at),ht(ie-at,ge+at,ie-at,we-at);for(let h of[-10.5,10.5])for(let w of[-3,3])s.slab(t.facade,h,Qe+.6,w,1.5,2.3,.8),s.slab(t.trim,h,Qe+2.9,w,1.7,.15,1);for(let h of[-1,1]){let w=h*30.5,b=h*56.5,E=Math.min(w,b),_=Math.max(w,b),B=h<0?ct:it,O=h<0?Y:R,k=h<0?[-52,-44].map(F=>[F,1.4,.8,3.5]):[44,52].map(F=>[F,1.7,3.6,7.4]),$=[[-2,h<0?1.7:2.2,O.v0,O.v1],[5,h<0?1.7:2.2,O.v0,O.v1],...[-14.5,-9.5].map(F=>h<0?[F,1.4,.8,3.5]:[F,1.7,3.6,7.4]),...h>0?[[-2,1.4,5.9,8.1],[5,1.4,5.9,8.1]]:[]];sn([E,we],[_,we],[...B.map(F=>[F,h<0?1.7:2.2,O.v0,O.v1]),...h>0?B.map(F=>[F,1.4,5.9,8.1]):[]]);let tt=[[h<0?-2.5:.7,1.9,0,3],[-7,1.6,5.16,8.1]];if(h<0?sn([_,we],[_,-18.5],tt):sn([E,-18.5],[E,we],tt),h<0?sn([E,-18.5],[E,we],$):sn([_,we],[_,-18.5],$),sn([_,-18.5],[E,-18.5],[...k,[h*35.25,2.2,3.7,7.9]]),h<0){for(let F of[-52,-44])v(F,vt+5.95,-18.52,Math.PI,1.3,2.1);for(let F of[-14.5,-9.5])v(-56.52,vt+5.95,F,-Math.PI/2,1.3,2.1)}s.floor(t.roof,E,_,-18.5,we,Qe+.02),ht(E,we-.15,_,we-.15,.8),ht(E,-18.35,_,-18.35,.8),ht(E+.15,-18.5,E+.15,we,.8),ht(_-.15,-18.5,_-.15,we,.8);for(let F of[30.95,41.9,46.2,56.05])s.slab(t.trim,h*F,vt,we+.08,.8,7.3+yn,.2),s.slab(t.trim,h*F,vt+7+yn,we+.1,1,.3,.3);{let F=new Pe(.6,1,1.4,4,1);F.rotateY(Math.PI/4),F.scale(1.414,1,1.414),s.add(t.roof,F,h*43.5,Qe+.7,1.5,0,10,1,5)}{let F=h*48,H=-11.7;s.cyl(t.trim,F,Qe,H,4.6,4.5,1,32);let J=new An(4.3,28,9,0,6.2832,0,Math.PI/2);J.scale(1,.72,1),s.add(t.copper,J,F,Qe+1,H),s.ball(t.gold,F,Qe+4.3,H,.3,10)}ue(w,we,b,we),ue(b,we,b,-18.5),ue(b,-18.5,w,-18.5),ue(w,-18.5,w,ge),Ce=1;for(let[F,H]of[[-8.5,-7.8],[-6.2,8.5]])ue(w,F,w,H);let G=h<0?-6:2;ue(h*ie,-8.5,h*ie,G-.75),ue(h*ie,G+.75,h*ie,8.5);for(let F of[-8.15,8.15])Yn(h*ie,F,w,F,Dl);Ce=0,s.slab(t.hedge,h*43.5,0,9.4,24,.7,.9),Di.push(h>0?[31.5,55.5,8.5,9.9]:[-55.5,-31.5,8.5,9.9],.7)}s.box(t.plinth,0,vt/2-.02,10.5,12,vt-.04,4),s.floor(t.stone,-6,6,8.5,12.5,vt);for(let h=0;h<6;h++)s.slab(t.stone,0,0,12.5+(h+1)*.467/2,8,vt-(h+1)*.15+.15-0,(h+1)*.467);for(let h of[-1,1])s.slab(t.plinth,h*4.35,0,13.6,.7,vt+.02,2.6),s.slab(t.trim,h*4.35,vt,13.6,.85,.1,2.75),s.cyl(t.pot,h*4.35,vt+.1,14.4,.2,.36,.5,14),s.ball(t.hedge,h*4.35,vt+.85,14.4,.42,12);let wt=[[0,0],[.6,0],[.6,.12],[.56,.16],[.56,.26],[.5,.32],[.46,.36],[.455,.4],[.45,1.8],[.425,4],[.38,6.45+yn],[.42,6.5+yn],[.42,6.56+yn],[.39,6.6+yn],[.4,6.7+yn],[.55,6.95+yn],[0,6.95+yn]].map(h=>new Lt(...h)),Kt=(h,w)=>{s.add(t.trim,new jr(wt,22),h,vt+.12,w),s.slab(t.trim,h,vt,w,1.3,.13,1.3),s.slab(t.trim,h,vt+7.05+yn,w,1.12,.15,1.12);for(let b of[-1,1]){let E=new Dn(.11,.055,6,14);s.add(t.trim,E,h+b*.46,vt+6.93+yn,w+.42)}Ee.push([h,w,.55])};for(let h of[-4.95,-1.65,1.65,4.95])Kt(h,11.7);for(let h of[-4.95,4.95])s.slab(t.trim,h,vt,8.62,.9,7.2+yn,.26),s.slab(t.trim,h,vt+6.9+yn,8.65,1.1,.3,.36);s.box(t.trim,0,vt+7.6+yn,10.45,11.3,.8,3.9),s.box(t.trim,0,vt+8.06+yn,10.5,11.9,.16,4.3),s.box(t.trim,0,vt+8.2+yn,10.5,12.3,.14,4.6);for(let h=-5.7;h<=5.71;h+=.52)s.box(t.trim,h,vt+7.93+yn,12.5,.2,.13,.3);{let h=vt+8.27+yn;((_,B,O,k,$)=>{let tt=new Ii;tt.moveTo(-_,0),tt.lineTo(_,0),tt.lineTo(0,B),tt.closePath();let G=new Is(tt,{depth:O,bevelEnabled:!1});s.add($,G,0,h,k)})(5.6,1.95,3.8,8.5,t.facade);let b=Math.atan2(2.15,6.15),E=Math.hypot(2.15,6.15)+.12;for(let _ of[-1,1]){let B=new Ne(E,.2,4.6);B.rotateZ(-_*b),s.add(t.trim,B,_*3.07,h+1.13,10.5);let O=new Ne(E*.97,.12,.3);O.rotateZ(-_*b),s.add(t.trim,O,_*2.95,h+.96,12.38)}{let _=new Pe(.55,.55,.12,28);_.rotateX(Math.PI/2),s.add(t.trim,_,0,h+.82,12.32);let B=new Pe(.42,.42,.06,28);B.rotateX(Math.PI/2),s.add(t.fake,B,0,h+.82,12.37)}}{let h=new Pe(.13,.22,.5,6);s.cyl(t.dark,0,vt+4.65,10.2,.012,.012,.25,5),s.add(t.bulb,h,0,vt+4.35,10.2),s.box(t.dark,0,vt+4.63,10.2,.36,.06,.36),s.box(t.dark,0,vt+4.08,10.2,.24,.05,.24)}{s.box(t.trim,0,ae-.12,9.75,11,.24,2.5),s.floor(t.stone,-5.5,5.5,8.5,11,ae+.005);for(let[h,w,b,E]of[[-5.4,10.9,5.4,10.9],[-5.4,8.6,-5.4,10.9],[5.4,8.6,5.4,10.9]]){let _=Math.hypot(b-h,E-w),B=Math.atan2(-(E-w),b-h);s.box(t.trim,(h+b)/2,ae+1,(w+E)/2,_+.1,.08,.12,B),s.box(t.trim,(h+b)/2,ae+.1,(w+E)/2,_,.06,.08,B);let O=Math.round(_/.26);for(let k=0;k<=O;k++)s.box(t.trim,h+(b-h)*k/O,ae+.5,w+(E-w)*k/O,.035,.95,.035)}Ce=1,Yn(-5.4,10.9,5.4,10.9,ae),Yn(-5.4,8.5,-5.4,10.9,ae),Yn(5.4,8.5,5.4,10.9,ae),ue(-5.4,8.5,-.8,8.5),ue(.8,8.5,5.4,8.5),e=ae,Vt(-3,9.3,Math.PI,t.navy,!1),Vt(3,9.3,Math.PI,t.navy,!1),e=vt,Ce=0}ue(-ie,we,-1,we),ue(1,we,ie,we),ue(-6.1,ge,-Gs,ge),ue(Gs,ge,6.1,ge);for(let h of[-1,1])Yn(h*6,8.5,h*6,12.5,vt,vt,0),Yn(h*6,12.5,h*4,12.5,vt,vt,0),ue(h*4,12.5,h*4,15),Di.push(h>0?[4,4.7,12.4,14.9]:[-4.7,-4,12.4,14.9]);let Yt=h=>{s=h>=0?r.front:r.rear},te=t.gravel;s=r.ext;{let h=new Ii(Array.from({length:48},(_,B)=>new Lt(Math.cos(B*Math.PI/24)*300,Math.sin(B*Math.PI/24)*300)));for(let[_,B,O,k]of[[cr.x0,cr.x1,-18,cr.z0],[oo.x0,oo.x1,-18,oo.z0],[vi.x0,vi.x1,vi.z0,vi.z1]])h.holes.push(new ir([[_,-O],[B,-O],[B,-k],[_,-k]].map($=>new Lt(...$))));let w=new _l(h);w.rotateX(-Math.PI/2);let b=w.attributes.position,E=w.attributes.uv;for(let _=0;_<b.count;_++)E.setXY(_,b.getX(_),b.getZ(_));s.add(t.grass,w,0,0,0)}let ce=(h,w,b,E,_,B)=>{let O=new Qr(1,40),k=O.attributes.position,$=O.attributes.uv;for(let tt=0;tt<k.count;tt++)$.setXY(tt,k.getX(tt)*E,k.getY(tt)*_);O.scale(E,_,1),O.rotateX(-Math.PI/2),s.add(h,O,w,B,b)};Yt(1),s.floor(te,-2.8,2.8,15,74,.02),s.floor(te,-62.5,62.5,15.6,19,.025),ce(te,0,50,9.5,9.5,.03);for(let h of[-1,1])s.floor(te,h*61-1.5,h*61+1.5,0,16,.02),s.floor(te,h>0?2.8:-26,h>0?26:-2.8,37,39,.02);Yt(-1);for(let h of[-1,1])s.floor(te,h*61-1.5,h*61+1.5,-26,0,.02);s.floor(te,-62.5,62.5,-28,-25,.022),s.floor(te,-1.5,1.5,-45,-28,.02),s.floor(te,-41.5,-38.5,-33,-28,.02),s.floor(te,25.5,28.5,-38,-28,.02);let ve=(h,w)=>{Yt(w),s.cyl(t.dark,h,0,w,.12,.05,2.6,8),s.add(t.bulb,new Pe(.17,.11,.36,6),h,2.82,w),s.cyl(t.dark,h,3,w,.22,.02,.16,6),Ee.push([h,w,.15])};for(let h of[-1,1])for(let w of[19.6,32.6,42,58,66])ve(h*(w>40&&w<60?10.4:3.4),w);for(let[h,w]of[[-33,-23],[33,-23],[-58.6,-22],[58.6,-22],[-58.6,12],[58.6,12],[-3,-36],[3,-36],[-43,-29],[30,-31]])ve(h,w);let le=(h,w,b)=>{Yt(w);let E=Math.cos(b),_=Math.sin(b),B=($,tt,G,F,H,J,V)=>s.slab($,h+tt*E+F*_,G,w-tt*_+F*E,H,J,V,b);for(let $ of[-.14,.02,.18])B(t.wood,0,.42,$,1.9,.05,.13);for(let $ of[.55,.74])B(t.wood,0,$,.27,1.9,.13,.04);for(let $ of[-.8,.8])B(t.dark,$,0,0,.07,.42,.46),B(t.dark,$,.4,.3,.06,.5,.04);let O=Math.abs(E)*1.9+Math.abs(_)*.6,k=Math.abs(_)*1.9+Math.abs(E)*.6;q(h,w,O,k,.5);for(let $ of[-.45,.45])Sn(h+$*E,w-$*_,b,.5)};for(let h of[-1,1])le(h*8.2,45.2,h>0?2.1:-2.1),le(h*8.2,54.8,h>0?1.05:-1.05),le(h*4,64,h*Math.PI/2);let de=(h,w,b)=>{Yt(w),s.cyl(t.stone,h,0,w,2.7*b,2.7*b,.5,32),s.cyl(t.water,h,.38,w,2.45*b,2.45*b,.15,32),s.cyl(t.stone,h,.5,w,.3*b,.22*b,.9*b,14),s.cyl(t.stone,h,.45+.9*b,w,.35*b,1*b,.22,24),s.cyl(t.water,h,.6+.9*b,w,.92*b,.92*b,.09,24),Ee.push([h,w,2.7*b])};for(let h of[-1,1])de(h*11.5,26,1),s.cyl(t.stone,h*11.5,1.55,26,.13,.1,.6,10),s.ball(t.stone,h*11.5,2.25,26,.16,10);de(0,50,1.7),s.cyl(t.stone,0,2,50,.3,.2,1,12),s.cyl(t.stone,0,2.9,50,.25,.95,.18,22),s.cyl(t.water,0,3.02,50,.87,.87,.08,22),s.ball(t.gold,0,3.3,50,.3,14);{let h=(w,b,E,_,B,O)=>{for(let k=0;k<9;k++){let $=k/8;s.ball(t.spray,w+Math.cos(_)*B*$,b+O*4*$*(1-$),E+Math.sin(_)*B*$,.05+$*.03,5)}};for(let w=0;w<10;w++)h(0,2.2,50,w*.628,3.4,1.3);for(let w of[-1,1])for(let b=0;b<6;b++)h(w*11.5,1.6,26,b*1.047,1.8,.8)}for(let h of[-1,1]){s.slab(t.hedge,h*3.4,0,26,.6,.55,12),Di.push(h>0?[3.1,3.7,20,32]:[-3.7,-3.1,20,32],.55),s.slab(t.hedge,h*10.2,0,9.4,7.6,.7,.9),Di.push(h>0?[6.4,14,8.5,9.9]:[-14,-6.4,8.5,9.9],.7);for(let w=0;w<22;w++)s.ball(w%2?t.flower:t.flower2,h*(6.7+w*.33),.2+l()*.1,10.15+l()*.22,.13,6)}{Yt(1),s.floor(te,25,39,31,45,.024);for(let b of[-1,1])for(let E of[-1,1]){let _=32+b*3.7,B=38+E*3.7;s.slab(t.hedge,_,0,B,4.6,.32,4.6),q(_,B,4.6,4.6,.32);for(let O=0;O<42;O++)s.ball(O%3?b+E?t.flower:O%2?t.rosePink:t.paper:t.leaf2,_+(l()-.5)*4.1,.38+l()*.22,B+(l()-.5)*4.1,.14+l()*.06,5)}s.cyl(t.stone,32,0,38,.5,.34,.95,14),s.cyl(t.gold,32,.95,38,.42,.42,.03,20),s.box(t.dark,32,1.1,38,.02,.28,.34),Ee.push([32,38,.5]);for(let b of[-1,1])le(32,38+b*7.6,b>0?0:Math.PI)}{Yt(1),s.slab(t.stone,-32,0,38,13,.03,13);for(let O=0;O<8;O++)for(let k=0;k<8;k++)s.floor((O+k)%2?t.dark:t.trim,-32+(O-4)*1.5,-32+(O-3)*1.5,38+(k-4)*1.5,38+(k-3)*1.5,.04);let _=new jr([[0,0],[.42,0],[.42,.1],[.2,.25],[.14,.75],[.24,.8],[.12,.88],[.27,1.05],[.2,1.28],[0,1.36]].map(O=>new Lt(...O)),10),B=[1.35,1.2,1.25,1.55,1.7,1.25,1.2,1.35];for(let O=0;O<8;O++)for(let[k,$]of[[0,t.dark],[1,t.dark],[6,t.paper],[7,t.paper]]){let tt=-32+(O-3.5)*1.5,G=38+(k-3.5)*1.5,F=k%7?1:B[O];if(O===3&&k===6){s.add($,_,tt,.04,G-2*1.5),Ee.push([tt,G-2*1.5,.4]);continue}s.add($,_,tt,.04,G,0,1,F,1),k%7||(O===4?(s.box(t.gold,tt,.04+1.36*F+.14,G,.08,.34,.08),s.box(t.gold,tt,.04+1.36*F+.17,G,.24,.08,.08)):O===3?s.ball(t.gold,tt,.04+1.36*F+.06,G,.12,8):(O===0||O===7)&&s.cyl($,tt,.04+1.36*F-.16,G,.24,.28,.24,8)),Ee.push([tt,G,.42])}le(-32+7.6,38,Math.PI/2),le(-32-7.6,38,-Math.PI/2)}{Yt(-1),s.cyl(t.stone,0,0,-48,4.3,4.1,.3,36);for(let h=0;h<8;h++){let w=(h+.5)*Math.PI/4,b=Math.cos(w)*3.5,E=-48+Math.sin(w)*3.5;s.cyl(t.trim,b,.3,E,.2,.16,3,12),s.slab(t.trim,b,.3,E,.5,.14,.5),s.slab(t.trim,b,3.2,E,.46,.12,.46),Ee.push([b,E,.24])}{let h=new Pe(4,4,.4,36);s.add(t.trim,h,0,3.5,-48);let w=new An(3.8,28,9,0,6.2832,0,Math.PI/2);w.scale(1,.62,1),s.add(t.copper,w,0,3.68,-48)}s.ball(t.gold,0,6.2,-48,.22,12),e=.3;for(let h of[-1,1]){let w=h*1.9;s.slab(t.stone,w,.72,-48,.5,.08,1.9);for(let b of[-.7,.7])s.slab(t.stone,w,.3,-48+b,.4,.42,.2);q(w,-48,.5,1.9,.5);for(let b of[-.45,.45])Sn(w,-48+b,h*Math.PI/2,.5)}e=vt}let Ge=(h,w,b,E,_,B=t.paper)=>{let O=Math.cos(E),k=Math.sin(E),$=(tt,G,F,H,J=1,V=1,ot=1)=>{let Ot=new An(H,10,7);Ot.scale(J,V,ot),s.add(tt,Ot,h+G*k*_,w+F*_,b+G*O*_,E,_,_,_)};if($(B,0,.16,.24,.8,.7,1.25),$(B,-.3,.24,.1,.8,.6,1.3),$(B,.22,.42,.13),$(t.beak,.37,.4,.06,1,.5,1.4),B!==t.gold)for(let tt of[-1,1])s.ball(t.dark,h+(.3*k+tt*.08*O)*_,w+.46*_,b+(.3*O-tt*.08*k)*_,.022*_,5)};{Yt(-1);let h=34,w=-47;ce(t.stone,h,w,13.6,9.1,.03),ce(t.water,h,w,13,8.5,.06);let b=26,E=_=>{let B=_/b*6.2832;return[h+Math.cos(B)*13.4,w+Math.sin(B)*8.9]};for(let _=0;_<b;_++){let B=E(_),O=E(_+1);Yn(...B,...O,0,0,.55);for(let k=0;k<2;k++){let $=(k+l()*.8)/2;s.add(t.stone,new Ls(.28+l()*.25,0),B[0]+(O[0]-B[0])*$,.08,B[1]+(O[1]-B[1])*$,l()*6)}}for(let[_,B,O,k]of[[29,-44,.6,1],[30.4,-45,.8,.6],[30.9,-45.9,.7,.6],[31.5,-46.6,.9,.6],[38,-49,3.4,1.1],[41,-45,4.6,1],[34,-51,1.8,1]])Ge(_,.08,B,O,k*1.5,k<.8?t.flower2:t.paper);for(let _=0;_<9;_++){let B=l()*6.28,O=.35+l()*.5;s.cyl(t.leaf2,h+Math.cos(B)*11*O,.07,w+Math.sin(B)*7*O,.4,.4,.015,10),_%3===0&&s.ball(t.rosePink,h+Math.cos(B)*11*O,.16,w+Math.sin(B)*7*O,.13,7)}for(let _=0;_<22;_++){let B=2.2+l()*2.4,O=h-Math.cos(B)*12.2,k=w+Math.sin(B)*7.9;s.cyl(t.leaf,O,0,k,.03,.01,1+l()*.7,4)}le(27,-36,0),le(23.4,-38.2,.5)}{Yt(-1);let h=7,w=3.4,b=-40-h*w/2,E=-32-h*w,_=Array(h*h).fill(!1),B=Array.from({length:h},()=>Array(h+1).fill(!0)),O=Array.from({length:h+1},()=>Array(h).fill(!0));s.floor(te,b,b+h*w,E,E+h*w,.018);let k=(F,H)=>{_[H*h+F]=!0;let J=[[1,0],[-1,0],[0,1],[0,-1]].map(V=>[l(),V]).sort((V,ot)=>V[0]-ot[0]);for(let[,[V,ot]]of J){let Ot=F+V,ne=H+ot;Ot<0||ne<0||Ot>=h||ne>=h||_[ne*h+Ot]||(V?B[H][Math.max(F,Ot)]=!1:O[Math.max(H,ne)][F]=!1,k(Ot,ne))}};k(3,3),O[h][3]=!1;for(let[F,H]of[[1,2],[4,5],[5,2]])B[F][H]=!1;let $=(F,H,J,V)=>{s.slab(t.hedge,F,0,H,J,2.05,V),q(F,H,J,V)};for(let F=0;F<h;F++)for(let H=0;H<=h;H++)B[F][H]&&$(b+H*w,E+(F+.5)*w,.7,w+.7);for(let F=0;F<=h;F++)for(let H=0;H<h;H++)O[F][H]&&$(b+(H+.5)*w,E+F*w,w-.7,.7);let tt=-40,G=E+3.5*w;s.slab(t.stone,tt,0,G,.8,.75,.8),Ge(tt,.75,G,.3,1.7,t.gold),q(tt,G,.8,.8)}{let h=(O,k,$=1)=>{Yt(k),s.slab(t.plinth,O,0,k,.8*$,2.5*$,.8*$),s.slab(t.trim,O,2.5*$,k,1*$,.16,1*$),s.ball(t.trim,O,2.5*$+.4,k,.3*$,10)},w=(O,k,$,tt)=>{let G=Math.hypot($-O,tt-k),F=Math.round(G/9),H=Math.atan2(-(tt-k),$-O);for(let J=0;J<F;J++){let V=O+($-O)*J/F,ot=k+(tt-k)*J/F,Ot=O+($-O)*(J+1)/F,ne=k+(tt-k)*(J+1)/F,pe=(V+Ot)/2,Me=(ot+ne)/2;h(V,ot),Yt(Me),s.slab(t.plinth,pe,0,Me,G/F,.45,.4,H);for(let Xt of[.6,1.95])s.box(t.dark,pe,Xt,Me,G/F,.06,.05,H);for(let Xt=1;Xt<16;Xt++){let Be=Xt/16;s.cyl(t.dark,V+(Ot-V)*Be,.45,ot+(ne-ot)*Be,.025,.02,1.75,4)}}},{x0:b,x1:E,z0:_,z1:B}=ur;w(-3.6,B,b,B),w(b,B,b,_),w(b,_,E,_),w(E,_,E,B),w(E,B,3.6,B);for(let O of[-1,1]){h(O*3.6,B,1.35),Yt(1),s.add(t.bulb,new An(.3,12,8),O*3.6,4.05,B);for(let k of[.35,2.1])s.box(t.dark,O*1.6,k,B,3.05,.08,.08);for(let k=0;k<=12;k++){let $=O*(.08+k*.255);s.cyl(t.dark,$,.15,B,.03,.025,2.5+.75*(1-k/12),5),s.ball(t.gold,$,2.72+.75*(1-k/12),B,.055,6)}}}let Hn=(h,w,b)=>{Yt(w),s.cyl(t.trunk,h,0,w,.24*b,.15*b,2.6*b,7);let E=l()>.5?t.leaf:t.leaf2;for(let _=0;_<4;_++){let B=_*2.1+l(),O=_?1.05*b:0,k=new Ls((_?1.3:1.7)*b,1);s.add(E,k,h+Math.cos(B)*O,(3.4+(_?l()*1.4:1.1))*b,w+Math.sin(B)*O,l()*6)}Ee.push([h,w,.3*b])},dn=(h,w,b)=>{Yt(w),s.cyl(t.trunk,h,0,w,.2*b,.16*b,1*b,6);for(let E=0;E<4;E++)s.add(t.fir,new os((1.7-E*.36)*b,1.9*b,9),h,(1.6+E*1.12)*b,w,l());Ee.push([h,w,.3*b])},Ei=[[-65,65,-29,21],[-6,6,14,74],[-11,11,39,61],[-42,-22,28,48],[22,42,27,49],[-16,16,21,31],[-44,39,-30,-23],[-6,6,-55,-20],[-54,-26,-58,-28],[18,50,-58,-34],[-28,28,35,41]],qe=[];for(let h=0;h<900&&qe.length<62;h++){let w=ur.x0+4+l()*136,b=ur.z0+4+l()*138;Ei.some(E=>w>E[0]-2&&w<E[1]+2&&b>E[2]-2&&b<E[3]+2)||qe.some(E=>Math.hypot(E[0]-w,E[1]-b)<6)||(qe.push([w,b]),(l()>.72?dn:Hn)(w,b,1.15+l()*.6))}for(let h=0;h<76;h++){let w=h/76*6.283,b=1/Math.max(Math.abs(Math.cos(w))/72,Math.abs(Math.sin(w))/73)+9+l()*12,E=1+Math.sin(w)*b;Yt(E),s.add(l()>.5?t.leaf:t.hedge,new Ls(5+l()*3.4,1),Math.cos(w)*b,2.4+l()*2,E,l()*6)}e=vt,i=Mn,Ce=0;let ye=[],xo=(()=>{let h=ls(77),w=Math.cos,b=Math.sin,E=G=>G[h()*G.length|0];oe(cr,r.sw,-1),oe(oo,r.se,1);let _=(G,F,H,J,V,ot,Ot,ne="#1d1a16",pe="#f0d58a",Me="700 {s}px Georgia, serif",Xt)=>{let Ze=Math.round(1024*Ot/ot),Tn=Oe(1024,Ze,me=>{ne&&(me.fillStyle=ne,me.fillRect(0,0,1024,Ze),me.strokeStyle=pe,me.lineWidth=8,me.strokeRect(20,20,984,Ze-40));let Ue=G.split(`
`),Vn=Ze/Ue.length*.56;for(me.fillStyle=pe,me.textAlign="center",me.textBaseline="middle";Vn>12&&(me.font=Me.replace("{s}",Vn|0),!Ue.every(di=>me.measureText(di).width<914));Vn-=3);Ue.forEach((di,pi)=>me.fillText(di,1024/2,Ze/2+(pi-(Ue.length-1)/2)*Vn*1.3))},1);Tn.wrapS=Tn.wrapT=mn;let xe=new as({map:Tn});if(s.add(xe,new ln(ot,Ot),F+b(V)*.03,H,J+w(V)*.03,V),Xt){let me=Xt.uOf(F,J);Xt.block.push({u0:me-ot/2-.1,u1:me+ot/2+.1,v0:H-e-Ot/2-.1,v1:H-e+Ot/2+.1})}},B=(G,F,H,J=t.leather,V=2)=>{let ot=Math.abs(w(H)),Ot=Math.abs(b(H));jt(G,F,V*ot+1.2*Ot,V*Ot+1.2*ot),Zt(J,G,e+.36,F,V*ot+.7*Ot,.14,V*Ot+.7*ot),Ft(t.gold,G,F,(V-.1)*ot+.64*Ot,(V-.1)*Ot+.64*ot,.37),q(G,F,V*ot+.7*Ot,V*Ot+.7*ot,.5);for(let ne of[-.5,.5])Sn(G+ne*w(H),F-ne*b(H),H,.5)},O=(G,F,H,J)=>{s=G,e=F,i=H,Ce=J};O(r.pw,vt,li,0),ee(-46,1.5,2.4),ee(-37,1.5,1.9);{s.floor(t.redEdge,-42.5-6.2,-42.5+6.2,1.5-4.3,1.5+4.3,e+.008),s.floor(t.marble,-42.5-6,-42.5+6,1.5-4.1,1.5+4.1,e+.014);for(let ot of[-52.6,-46.3,-37.4,-32.6])for(let Ot of[-4,7])Ot<0&&ot===-46.3||(s.slab(t.trim,ot,e,Ot,.95,.2,.95),s.cyl(t.trim,ot,e+.2,Ot,.36,.31,7.9,18),s.slab(t.gold,ot,e+8.05,Ot,.8,.12,.8),s.slab(t.trim,ot,e+8.17,Ot,.95,.93,.95),Ee.push([ot,Ot,.46]),ft(ot,Ot,.5,li));s.slab(t.wood,-53.75,e,1.5,4.5,.4,12.96),s.slab(t.red,-53.7,e+.4,1.5,4.2,.012,1.7),s.slab(t.gold,-51.5,e+.3,1.5,.05,.1,12.96);let H=e+.4,J=-54.9,V=1.5;s.slab(t.gold,J,H,V,1.1,.3,1.2),Zt(t.curtainRed,J+.05,H+.3,V,.9,.18,.95),Zt(t.curtainRed,J-.42,H+.45,V,.16,1.5,.95),s.slab(t.gold,J-.54,H,V,.12,2.35,1.2);for(let ot of[-1,1])s.slab(t.gold,J+.02,H+.3,V+ot*.54,.95,.42,.13),s.ball(t.gold,J+.5,H+.78,V+ot*.54,.1,8),s.ball(t.gold,J-.54,H+2.42,V+ot*.5,.11,8);for(let ot=0;ot<5;ot++)s.add(t.gold,new os(.09,.32,6),J-.54,H+2.5,V+(ot-2)*.2);Di.push([J-.6,J+.5,V-.6,V+.6],.48),lo.push({x:J+.08,z:V,yaw:-Math.PI/2,h:.48,out:[J+1.1,V],lv:0}),At.w.block.push({u0:5,u1:8,v0:0,v1:3.2});for(let ot of[-1,1]){s.cyl(t.pot,-54.6,H,V+ot*2.2,.24,.3,.5,12);for(let Ot=0;Ot<12;Ot++)s.ball(Ot%3?t.leaf:t.flower2,-54.6+(h()-.5)*.6,H+.7+h()*.8,V+ot*2.2+(h()-.5)*.6,.16,6);Ee.push([-54.6,V+ot*2.2,.34])}for(let ot of[-1,1]){s.slab(t.dark,-53.2,H,V+ot*5.4,.8,1.5,.7);for(let[Ot,ne]of[[.45,.27],[1.05,.19]]){let pe=new Pe(ne,ne,.04,16);pe.rotateZ(Math.PI/2),s.add(t.stone,pe,-52.79,H+Ot,V+ot*5.4)}q(-53.2,V+ot*5.4,.8,.7)}for(let ot of[-49.4,-43,-40.3,-34.8])B(ot,6.9,0,t.curtainRed);B(-41.8,-4.2,Math.PI,t.curtainRed)}O(r.pw,vt,Mn,0),ee(-48,-11.7,1.4),Mi(-48,-11.7,6,7);for(let[G,F,H,J]of[[-40,-10.4,3.3,-Math.PI/2],[-40,-14.6,3.6,-Math.PI/2],[-48,-18,5.4,0],[-54.2,-5.5,2.6,Math.PI],[-50.4,-5.5,3.6,Math.PI],[-42.6,-5.5,3.4,Math.PI]]){Pn(G,F,H,J);let V=J===0?Nt.n:J===Math.PI?Nt.s:Nt.e,ot=V.uOf(G,F);V.block.push({u0:ot-H/2-.1,u1:ot+H/2+.1,v0:0,v1:3.5})}{let G=jo.x,F=jo.z-.95;s.cyl(t.stone,G,e,F,1.15,1.05,.16,28),s.cyl(t.wood,G,e+.16,F,.34,.2,.74,16),s.cyl(t.gold,G,e+.86,F,.26,.3,.05,16),Ee.push([G,F,.62]);let H=(J,V,ot,Ot,ne)=>{V.translate(ot,Ot,ne),V.rotateX(.42),s.add(J,V,G,e+1.05,F)};H(t.wood,new Ne(1.5,.05,1),0,0,0),H(t.curtainRed,new Ne(1.36,.03,.9),0,.04,0);for(let J of[-1,1]){H(t.paper,new Ne(.62,.09,.82),J*.325,.1,0);for(let V=0;V<9;V++)H(t.leather,new Ne(.44-V%3*.06,.004,.016),J*.325,.148,-.3+V*.075)}H(t.gold,new Ne(.05,.012,1),.02,.152,.06);for(let J of[-1,1])s.cyl(t.gold,G+J*1.5,e,F,.2,.03,1.25,12),s.cyl(t.trim,G+J*1.5,e+1.25,F,.035,.035,.2,8),s.ball(t.bulb,G+J*1.5,e+1.5,F,.05,8),Ee.push([G+J*1.5,F,.2])}_("«Сегодня — это раньше, чем завтра»",-56,e+2.35,-12,Math.PI/2,2.6,1.2,"#2a2016","#f0d58a","italic 700 {s}px Georgia, serif",Nt.w),Fi(-52.4,-9,-2.2,t.leather),Fi(-52.4,-14.4,-.95,t.leather),Fi(-43.4,-14.4,.95,t.leather),zt(-55.4,-17.3),zt(-40.7,-17.3),O(r.ob,ae,lr,1);{for(let V=0;V<3;V++){let ot=new Pe(.035,.05,1.35,8);ot.rotateZ(.38),s.add(t.wood,ot,-51.5+w(V*2.094)*.28,e+.62,-11.7-b(V*2.094)*.28,V*2.094)}let H=new Pe(.14,.19,1.9,18);H.rotateX(Math.PI/2-.55),s.add(t.gold,H,-51.5,e+1.55,-11.7);let J=new Pe(.21,.21,.16,18);J.rotateX(Math.PI/2-.55),s.add(t.dark,J,-51.5,e+2.03,-11.7-.8),Ee.push([-51.5,-11.7,.7]),jt(-51.5,-11.7,2,2)}{let H=[[0,.5,t.neonY],[1.1,.1,t.stone],[1.6,.16,t.beak],[2.2,.17,t.globe],[2.8,.13,t.red],[3.6,.36,t.wood],[4.5,.3,t.redEdge]];s.cyl(t.dark,-46,e+2.9,-12,.012,.012,1.1,5),H.forEach(([J,V,ot],Ot)=>{let ne=Ot*2.3,pe=-46+w(ne)*J,Me=-12+b(ne)*J;if(s.ball(ot,pe,e+2.75,Me,V,18),Ot){let Xt=new Dn(J,.008,4,56);Xt.rotateX(Math.PI/2),s.add(t.gold,Xt,-46,e+2.75,-12)}if(Ot===6){let Xt=new Dn(.5,.05,3,32);Xt.rotateX(Math.PI/2-.4),s.add(t.paper,Xt,pe,e+2.75,Me)}})}for(let[G,F,H]of[[-47.5,-9,t.cushion],[-45.6,-9.4,t.curtainRed],[-43.8,-10.4,t.curtain],[-48.8,-14.6,t.sofa],[-46.6,-15.2,t.cushion],[-44.4,-14.8,t.rosePink]]){jt(G,F,1.5,1.5);let J=new An(.58,16,10);J.scale(1,.62,1),s.add(H,J,G,e+.3,F),Ee.push([G,F,.5],.46),Sn(G,F,null,.46,[G,F+.95])}_("Звёзды сегодня бесплатно",-56,e+2.2,-11.7,Math.PI/2,3.4,.7,"#10152c","#ffe9a8",void 0,A.w),zt(-55.4,-6.3),zt(-55.4,-17.3),zt(-40.6,-17.3),O(r.pe,vt,Mn,0),ee(38.5,-3.8),ee(49,6.9);for(let G of[38,41.2,44.4,47.6]){jt(G,-3.9,1,2.2),s.slab(t.wood,G,e+.22,-3.9,.72,.07,1.9),Zt(t.paper,G,e+.29,-3.9+.15,.66,.1,1.5);{let H=new Ne(.66,.1,.75);H.translate(0,0,-.36),H.rotateX(.75),s.add(t.paper,H,G,e+.36,-3.9-.5)}Ft(t.wood,G,-3.9,.7,1.8,.22),q(G,-3.9,.72,1.9,.4),Sn(G,-3.9+.1,Math.PI,.4,[G,-3.9+1.35])}for(let[G,F,H]of[[42,3.6,t.flower],[48.5,-.8,t.flower2],[50.3,4,t.rosePink]]){let J=new Dn(.45,.16,10,24);J.rotateX(Math.PI/2),s.add(H,J,G,e-.06,F)}Ge(46.4,e-.22,1.6,-.9,3.1,t.flower2),Ee.push([46.4,1.6,1.05]);for(let[G,F]of[[55.2,-4.2],[55.2,7.2],[32,7.2],[32,-4.2]])zt(G,F);s.slab(t.stone,54.2,e,1.5,1.6,.42,.7),s.slab(t.navy,54.2-.3,e+.42,1.5,2.2,.06,.55),q(54.2,1.5,1.6,.7,.48),_("Не бегать. Прыгать можно",45,e+2.35,-5,0,3.4,.75,"#0f4a63","#f2fbff","700 {s}px system-ui, sans-serif",L.n),O(r.pe,vt,li,0),ee(44.5,-11.7,1.9);let k=[[42,-9.6,1.7,.7],[41.5,-12.3,1.6,1.4],[41.6,-15.4,1.7,2.1],[44.6,-16.6,1.5,2.8],[48,-16.8,1.4,3.5],[51.2,-16.6,1.4,4.2],[54.2,-16.2,2.4,4.9]],$=[t.red,t.flower2,t.leaf2,t.cushion,t.beak,t.rosePink,t.gold];k.forEach(([G,F,H,J],V)=>{jt(G,F,H+.9,H+.9),s.slab(V%2?t.wood:t.stone,G,e,F,H,J-.12,H),s.slab($[V],G,e+J-.12,F,H+.06,.12,H+.06),q(G,F,H,H,J),ft(G,F,H*.75,J+2)}),Ge(54.6,e+4.9,-16.7,-2.4,1.7,t.gold),Ee.push([54.6,-16.7,.4]);{let[G,F,H,J]=Ko;jt(G,F,4.6,4.6),s.cyl(t.rubber,G,e+J-.06,F,H-.16,H-.16,.05,32);{let V=new Dn(H,.11,8,36);V.rotateX(Math.PI/2),s.add(t.curtainBlue,V,G,e+J-.04,F)}for(let V=0;V<8;V++){let ot=V*.785;s.cyl(t.stone,G+w(ot)*H,e,F+b(ot)*H,.035,.035,J-.06,6)}Ee.push([G,F,H],J)}{s.slab(t.trim,55.9-.06,e+2.7,-7,.08,1.1,1.6);let H=new Dn(.26,.022,6,22);H.rotateX(Math.PI/2),s.add(t.beak,H,55.9-.42,e+2.95,-7),s.ball(t.beak,54.6,e+.13,-6.6,.13,12),Bt.e.block.push({u0:Bt.e.uOf(56,-7)-1,u1:Bt.e.uOf(56,-7)+1,v0:2,v1:4.2})}s.cyl(t.dark,50.4,e+1.9,-12,.015,.015,7.2,5),s.cyl(t.leather,50.4,e+.75,-12,.22,.22,1.2,16),Ee.push([50.4,-12,.26]),jt(50.4,-12,1,1),B(53.6,-10.9,-Math.PI/2,t.navy),_("Утка наверху. Допрыгни",56,e+5.4,-12,-Math.PI/2,2.6,.62,"#7c2a28","#ffe9a8",void 0,Bt.e),s.floor(t.navy,40.4,55.6,-17.6,-5.9,e+.01),O(r.gm,ae,lr,1),Mi(49.5,2,5,3.6),Mi(38.8,3.2,4.6,3.4),ee(38,1.5,.95),ee(49,1.5,.95),[[41.2,t.neonP],[42.5,t.neonB],[43.8,t.neonG],[45.1,t.neonY],[46.4,t.neonP]].forEach(([G,F],H)=>{jt(G,-4.5,1.3,1.3),s.slab(t.dark,G,e,-4.5,.82,.95,.8),s.slab(t.dark,G,e+.95,-4.5-.22,.82,1.05,.36),s.slab(F,G,e+1.72,-4.5-.02,.78,.22,.05);{let V=new ln(.62,.5);V.rotateX(-.25),s.add(H%2?t.screen2:t.screen,V,G,e+1.35,-4.5+.02)}s.ball(t.red,G-.18,e+1.06,-4.5+.2,.045,8),s.cyl(t.trim,G-.18,e+.95,-4.5+.2,.012,.012,.1,5);for(let V of[.02,.14,.26])s.ball(F,G+V,e+.97,-4.5+.22,.03,6);q(G,-4.5,.84,.84),ft(G,-4.5,.6,2.1)});{jt(49.5,2,3.6,2.4),s.slab(t.wood,49.5,e+.62,2,2.7,.2,1.5),s.slab(t.green,49.5,e+.8,2,2.46,.03,1.26),Ft(t.wood,49.5,2,2.5,1.3,.62,.14);for(let H=0;H<9;H++)s.ball(E([t.red,t.flower2,t.navy,t.paper,t.beak]),49.5+.3+H%3*.1+(H/3|0)*.02,e+.87,2-.1+(H/3|0)*.1,.04,8);s.ball(t.paper,49.5-.7,e+.87,2,.04,8),q(49.5,2,2.7,1.5,.84)}{jt(38.8,3.2,3.6,2.4),s.slab(t.navy,38.8,e+.7,3.2,2.7,.05,1.5),Ft(t.dark,38.8,3.2,2.5,1.3,.7),s.slab(t.paper,38.8,e+.752,3.2,2.7,.004,.03),s.slab(t.trim,38.8,e+.75,3.2,.02,.16,1.6),s.ball(t.paper,38.8+.6,e+.78,3.2+.2,.03,8);for(let H of[-1,1])s.cyl(H>0?t.red:t.dark,38.8+H*1.1,e+.755,3.2+H*.3,.09,.09,.015,14);q(38.8,3.2,2.7,1.5,.76)}fi(53.4,1.5,-Math.PI/2,2.4,t.navy,t.curtain),fi(51.6,6.6,0,2.2,t.navy,t.curtain);{s.slab(t.dark,55.95-.06,e+1.15,1.5,.08,1.3,2.3);let F=new ln(2.16,1.16);s.add(t.screen,F,55.95-.11,e+1.8,1.5,-Math.PI/2),st.e.block.push({u0:5,u1:8,v0:0,v1:2.7})}_("Рекорд: 1 из 1",50.5,e+2.3,-5,0,2.4,.6,"#221a3a","#ff9ccc","700 {s}px system-ui, sans-serif",st.n),zt(55.3,7.3),zt(31.8,7.3),zt(55.3,-4.3);for(let[G,F,H,J,V]of[[r.sw,cr,Mt,"Книга и звёзды: налево","Вниз: подвал"],[r.se,oo,_t,"Паркур: направо","Вниз: подвал"]]){O(G,vt,li,0);let ot=(F.x0+F.x1)/2;{let Ot=i;e=ae-.1,i=Mn,ee(ot,-12,1.35),e=vt,i=Ot}_(V,ot,vt+1.75,F.z1+.17,0,2.4,.5,"#23211f","#f4efe2","700 {s}px system-ui, sans-serif"),_(J,F.x0+2.05,vt+2.35,F.zs,Math.PI,2.2,.5,"#23211f","#f4efe2","700 {s}px system-ui, sans-serif",H.s)}for(let G of[-1,1]){O(r.ter,Dl,lr,1),s.slab(t.stone,G*23,Dl-.3,0,15,.304,16.4);for(let F of[19.5,26.5])for(let H of[-3.2,4]){let J=G*F;s.cyl(t.dark,J,e,H,.3,.3,.05,14),s.cyl(t.dark,J,e,H,.04,.04,2.5,6),s.cyl(t.trim,J,e+.7,H,.62,.62,.04,22);{let V=new os(1.7,.6,8,1,!0);s.add(H>0?t.curtainRed:t.curtain,V,J,e+2.55,H)}Ee.push([J,H,.6],.75);for(let[V,ot]of[[1.05,Math.PI/2],[-1.05,-Math.PI/2]])Vt(J+V,H,ot,t.navy)}for(let F of[17.4,23,28.6])for(let H of[-7.6,7.6])if(!(H<0&&F>28)){s.slab(t.stone,G*F,e,H,2.6,.5,.6);for(let J=0;J<9;J++)s.ball(E([t.leaf,t.leaf2,t.flower,t.flower2,t.rosePink]),G*F+(J-4)*.28,e+.6+h()*.12,H+(h()-.5)*.3,.18,6);q(G*F,H,2.6,.6,.62)}}O(r.dn,Ie,oi,-1);for(let G=0;G<9;G++){let F=-28+G*7;s.slab(t.bulb,F,e+i-.06,-16.5,1.6,.05,.22)}s.slab(t.redEdge,0,e,-16.5,60,.012,1.1),s.slab(t.red,0,e,-16.5,60,.02,.95);let tt={safe:"Сокровищница",sit:"Штаб",club:"Диско-клуб",gar:"Гараж"};for(let G in tt){let F=gt[G],H=Pt.s;_(tt[G],F+2.4,e+2.15,-15,Math.PI,1.9,.45,"#23211f","#f4efe2","700 {s}px system-ui, sans-serif",H)}_("Подземный ход: 61 метр без единого поворота",9.6,e+2.1,-18,0,5.4,.65,"#3b2f22","#f0d58a",void 0,Pt.n);for(let G of[-15.5,15.5])B(G,-17.5,Math.PI,t.leather);for(let G of[-29.7,29.7])zt(G,-15.5);{ee(-23,-9,.8);let G=(H,J,V,ot)=>{jt(H,J,V*2.6,V*2.6),s.add(t.gold,new os(V,ot,18),H,e+ot/2,J);for(let Ot=0;Ot<70;Ot++){let ne=h()*6.28,pe=Math.sqrt(h())*V*1.15,Me=Math.max(0,ot*(1-pe/V)),Xt=new Pe(.07,.07,.02,8);Xt.rotateX(h()*1.2),s.add(t.gold,Xt,H+w(ne)*pe,e+Me+.03,J+b(ne)*pe,h()*6)}Ee.push([H,J,V*.82])};G(-28,-5.2,1.5,1.3),G(-17.9,-5.1,1.3,1.1),G(-28.3,-12,1.1,.9);for(let H=0;H<3;H++)for(let J=0;J<5-H;J++)for(let V=0;V<2;V++)s.slab(t.gold,-23+(J-(4-H)/2)*.62,e+H*.19,-3.9+(V-.5)*.34,.54,.17,.28);q(-23,-3.9,3.1,.75,.57),ft(-23,-3.9,1.6,.7);let F=(H,J,V)=>{let Me=(xe,me,Ue,Vn,di)=>{me.translate(Ue,Vn,di),s.add(xe,me,H,e,J,V)},Xt=(xe,me,Ue,Vn,di,pi,Hs)=>Me(xe,new Ne(di,pi,Hs),me,Ue+pi/2,Vn);jt(H,J,1.8,1.8),Xt(t.wood,0,0,0,1.1,.06,.7);for(let xe of[-1,1]){Xt(t.wood,0,0,xe*(.7/2-.025),1.1,.5,.05),Xt(t.wood,xe*(1.1/2-.025),0,0,.05,.5,.7-.1),Xt(t.gold,0,.5-.05,xe*(.7/2+.004),1.1+.03,.055,.02),Xt(t.gold,xe*(1.1/2+.004),.5-.05,0,.02,.055,.7);for(let me of[-.4,0,.4])Xt(t.gold,me,0,xe*(.7/2+.004),.06,.5,.014)}Xt(t.gold,0,.5-.2,.7/2+.012,.16,.16,.03);let Be=(xe,me,Ue)=>{me.rotateY(Math.PI/2),me.translate(Ue,0,.35),me.rotateX(-1.95),Me(xe,me,0,.5,-.7/2)},Ze=(xe,me,Ue,Vn,di)=>{let pi=new Ii;pi.absarc(0,0,xe,0,Math.PI,!1),me&&pi.absarc(0,0,me,Math.PI,0,!0),pi.closePath(),Be(di,new Is(pi,{depth:Ue,bevelEnabled:!1,curveSegments:14}),Vn)};Ze(.35,.35-.045,1.1,-1.1/2,t.wood);for(let xe of[-1.1/2,1.1/2-.045])Ze(.35-.01,0,.045,xe,t.wood);for(let xe of[-.43,-.03,.37])Ze(.35+.012,.35-.002,.06,xe,t.gold);{let xe=new An(.5,20,6,0,6.2832,0,Math.PI/2);xe.scale(.98,.42,.58),Me(t.gold,xe,0,.36,0)}for(let xe=0;xe<46;xe++){let me=h()*6.28,Ue=Math.sqrt(h())*.92,Vn=w(me)*Ue*.47,di=b(me)*Ue*.27,pi=.36+.21*Math.sqrt(1-Ue*Ue);if(xe%5){let Hs=new Pe(.055,.055,.016,10);Hs.rotateX((h()-.5)*1.4),Hs.rotateZ((h()-.5)*1.4),Me(t.gold,Hs,Vn,pi+.015,di)}else{let Hs=new Ls(.045,0);Me(E([t.red,t.neonB,t.neonG,t.neonP]),Hs,Vn,pi+.035,di)}}for(let xe=0;xe<9;xe++){let me=new Pe(.06,.06,.016,10);Me(t.gold,me,(h()-.5)*1.5,.01,.55+h()*.35)}let Tn=Math.abs(w(V))>.7;q(H,J,Tn?1.1:.7,Tn?.7:1.1)};F(-17.6,-12.4,-Math.PI/2),F(-20.2,-4.2,Math.PI),s.cyl(t.stone,-23,e,-9,.7,.6,.16,20),s.cyl(t.navy,-23,e+.16,-9,.42,.36,.9,18),Ge(-23,e+1.06,-9,Math.PI,1.3,t.gold),Ee.push([-23,-9,.7]),_(`Утку руками не трогать.
Она тоже вас не трогает`,-23,e+2.35,-3,Math.PI,3.2,.95,"#2a2016","#f0d58a",void 0,It.s)}{let H=[t.neonP,t.neonB,t.neonG,t.neonY];s.slab(t.gold,8,e,-8.7,8.5,.02,6.3);for(let V=0;V<7;V++)for(let ot=0;ot<5;ot++)s.floor((V+ot)%2?H[((V+ot+1)/2+ot)%4]:t.rubber,3.8+V*1.2+.04,3.8+(V+1)*1.2-.04,-11.8+ot*1.24+.04,-11.8+(ot+1)*1.24-.04,e+.03);s.cyl(t.dark,8,e+3.05,-8.7,.012,.012,.55,5);let J=new Ls(.42,2);s.add(t.mirror,J,8,e+2.75,-8.7);for(let V=0;V<22;V++){let ot=h()*6.28;s.ball(E(H),8+w(ot)*(1+h()*6),e+3.55,-8.7+b(ot)*(1+h()*4.4),.06,6)}for(let[V,ot]of[[1.6,t.neonP],[14,t.neonB]])for(let Ot of[-3.5]){s.slab(t.dark,V,e,Ot,1,1.9,.8);for(let[ne,pe]of[[.5,.34],[1.3,.26]]){let Me=new Pe(pe,pe,.04,18);Me.rotateX(Math.PI/2),s.add(t.stone,Me,V,e+ne,Ot-.41);let Xt=new Dn(pe,.025,6,24);s.add(ot,Xt,V,e+ne,Ot-.43)}q(V,Ot,1,.8),ft(V,Ot,.7,2.1)}s.slab(t.dark,8,e,-4.1,2.6,1,.8),s.slab(t.neonP,8,e+.3,-4.52,2.3,.06,.02),s.slab(t.neonB,8,e+.6,-4.52,2.3,.06,.02);for(let V of[-.7,.7])s.cyl(t.rubber,8+V,e+1,-4.1,.3,.3,.03,22),s.cyl(t.red,8+V,e+1.03,-4.1,.09,.09,.006,12);s.slab(t.stone,8,e+1,-4.1,.4,.06,.5),q(8,-4.1,2.6,.8,1.03);for(let V of[.25,2.75])for(let[ot,Ot,ne,pe]of[[8,-14.47,14.9,.04],[8,-3.03,14.9,.04]])for(let Me of V<1?[[ot-4.4,ne/2-1.6],[ot+4.4,ne/2-1.6]]:[[ot,ne]])s.slab(V<1?t.neonB:t.neonP,Me[0],e+V,Ot,Me[1],.05,pe);fi(1.2,-12.6,-Math.PI/2,2,t.curtainBlue,t.rosePink),fi(14.4,-12.6,Math.PI/2,2,t.curtainBlue,t.rosePink),_("Танцуют все, кто нашёл вход",8,e+2.1,-3,Math.PI,3.4,.7,"#120b1e","#ff8fd0","700 {s}px system-ui, sans-serif",kt.s)}{for(let F of[-11.5,-8.7,-5.9])s.slab(t.bulb,23,e+i-.06,F,6,.05,.16);let G=(F,H,J=.36)=>{let V=new Pe(J,J,.24,20);V.rotateX(Math.PI/2),s.add(t.rubber,V,F,e+J,H);let ot=new Pe(J*.55,J*.55,.26,12);ot.rotateX(Math.PI/2),s.add(t.stone,ot,F,e+J,H)};{jt(22.6,-4.6,9.6,3.2),Zt(t.carBlack,22.6,e+.3,-4.6,8.2,.62,1.9,0,.16),Zt(t.carBlack,22.6+.5,e+.88,-4.6,5.6,.62,1.7,0,.18);for(let J of[-1,1]){for(let V=0;V<5;V++)s.slab(t.fake,22.6-1.75+V*1.08,e+1,-4.6+J*.853,.94,.36,.02);for(let V of[-2.9,2.9])G(22.6+V,-4.6+J*.86);s.slab(t.gold,22.6,e+.62,-4.6+J*.955,7.6,.04,.015);for(let V of[-.62,.62])s.ball(J<0?t.bulb:t.red,22.6+J*4.06,e+.66,-4.6+V,.11,10)}q(22.6,-4.6,8.3,1.95)}{jt(19.6,-10.6,5,3),Zt(t.carRed,19.6,e+.28,-10.6,4.1,.42,1.8,0,.14),Zt(t.carRed,19.6-1.35,e+.55,-10.6,1.4,.24,1.7,0,.1),Zt(t.carRed,19.6+1.6,e+.55,-10.6,.9,.26,1.7,0,.1);for(let J of[-1,1]){Zt(t.carRed,19.6+.2,e+.55,-10.6+J*.82,2.2,.24,.14,0,.05);for(let V of[-1.3,1.3])G(19.6+V,-10.6+J*.82,.34);for(let[V,ot]of[[-2.04,t.bulb],[2.04,t.beak]])s.ball(ot,19.6+V,e+.56,-10.6+J*.6,.1,10)}for(let J of[-.42,.42])Zt(t.sofa,19.6+.35,e+.42,-10.6+J,.55,.16,.62),Zt(t.sofa,19.6+.68,e+.5,-10.6+J,.16,.62,.62),Sn(19.6+.32,-10.6+J,Math.PI/2,.56,[19.6+.3,-10.6+(J<0?-1.35:1.35)]);{let J=new ln(1.5,.42);J.rotateX(-.5),s.add(t.glass,J,19.6-.55,e+1,-10.6,-Math.PI/2);let V=new Dn(.17,.02,6,20);V.rotateY(Math.PI/2),s.add(t.dark,V,19.6-.22,e+.86,-10.6+.42)}q(19.6,-10.6,4.15,1.85,.79)}{s.slab(t.wood,28.4,e+.8,-13.6,2.6,.08,.7),Ft(t.dark,28.4,-13.6,2.5,.6,.8,.08);for(let J=0;J<6;J++)s.slab(E([t.red,t.navy,t.flower2,t.stone]),28.4-1+J*.4,e+.88,-13.6+(h()-.5)*.2,.24,.08+h()*.2,.16);q(28.4,-13.6,2.6,.7,.9),ft(28.4,-13.6,1.35,1.3);for(let[J,V]of[[29.4,3],[28.6,2]])for(let ot=0;ot<V;ot++){let Ot=new Dn(.26,.12,8,20);Ot.rotateX(Math.PI/2),s.add(t.rubber,Ot,J,e+.13+ot*.24,-7.6)}Ee.push([29.4,-7.6,.4],.74),Ee.push([28.6,-7.6,.4],.5)}_(`Лимузин длиннее,
чем дорога до магазина`,30,e+2.1,-10.4,-Math.PI/2,2.9,.9,"#23211f","#f4efe2","700 {s}px system-ui, sans-serif",nn.e),s.floor(t.flower2,24.6,24.7,-13.4,-7.6,e+.012)}return lp({M:t,zone:(G,F,H,J)=>O(r[G],F,H,J),get B(){return s},FB:Ie,HB:oi,F:vt,H:Mn,sit:fe,tun:Pt,mhall:he,mmod:se,mroad:Gt,mtv:qt,hall:j,lamp:ee,plant:zt,sign:_,shadow:jt,solid:q,circles:Ee,armchair:Fi,rugAt:Mi,duck:Ge,bench2:B,couch:fi,zones:ye}),O(r.low,vt,Mn,0),ke(_e)})(),Re={};for(let h in r)Re[h]=new vn,n.add(Re[h]),r[h].build(Re[h],new Set([t.glass,t.ao,t.shade,t.grass,t.gravel,t.sky,t.bulb,t.pool]),new Map([[t.ao,1],[t.shade,1],[t.pool,4],[t.glass,5]]));for(let[h,w]of ye)Re[h].add(w);{Re.low.add(Fe),Re.pw.add(xo);let h=new Zo(t);h.slab(t.wood,0,0,0,.46,.18,.04),h.slab(t.wood,0,.01,.2,.42,.02,.4);for(let b of[-.2,.2])h.slab(t.wood,b,.01,.2,.02,.14,.4);h.ball(t.gold,0,.09,-.03,.02,6),h.box(t.gold,.12,.09,-.022,.03,.05,.01),h.slab(t.paper,0,.035,.16,.26,.008,.3);let w=new vn;h.build(w),w.position.set(.76,vt+.5,-10.1),Re.low.add(w),Re.drawer=w}return Re}var uh=[{x:3.9,z:6.55,lv:0,room:"hall",to:[-6,-20,0,-1],text:"В музей"},{x:-6,z:-19.4,lv:-1,room:"mhall",to:[3.4,6.55,1.57,0],text:"В холл"}],jo={x:-48,z:-10.75},hh={x:.76,z:-10.5};var tv=new as({color:"#4d86d8",transparent:!0,opacity:.5,depthWrite:!1}),fh=(n,t)=>{let e=new vl(t,n-2*t,3,8);return e.translate(0,-n/2,0),e},Ol={head:new An(.15,16,12),body:fh(.6,.06),limb:fh(.42,.042),arm:fh(.31,.036)};function dh(n){let t=new vn,e=new vn;t.add(e);let i=(f,d,p,x,g)=>{let m=new Le(f,tv);return m.position.set(p,x,g),m.renderOrder=3,d.add(m),m};i(Ol.body,e,0,.6,0),i(Ol.head,e,0,.75,0);let r=(f,d,p,x)=>{let g=new vn;g.position.set(d,p,0),e.add(g),i(f,g,0,0,0);let m=new vn;return m.position.y=-x,g.add(m),i(f,m,0,0,0),[g,m]},s=[-1,1].map(f=>r(Ol.limb,f*.09,0,.41)),o=[-1,1].map(f=>r(Ol.arm,f*.13,.53,.3)),a=jn(512,96,(f,d,p)=>{f.font="600 46px system-ui, sans-serif";let x=Math.min(d-8,f.measureText(n).width+44);f.fillStyle="rgba(16,18,22,.62)",f.beginPath(),f.moveTo((d-x)/2,10),f.lineTo((d+x)/2,10),f.lineTo((d+x)/2,p-10),f.lineTo((d-x)/2,p-10),f.fill(),f.fillStyle="#fff",f.textAlign="center",f.textBaseline="middle",f.fillText(n,d/2,p/2+2,d-40)}),l=new Xn(a);l.colorSpace=rn;let c=new Oo(new $r({map:l,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}));c.scale.set(1.5,1.5*96/512,1),c.renderOrder=6,t.add(c);let u={g:t,hip:e,legs:s,arms:o,tag:c,name:n,dispose(){l.dispose(),c.material.dispose(),this.hush?.()}};return Fl(u,0,0),u}function Fl(n,t,e,i=0){let r=e?Math.sin(e):0;if(n.hip.position.y=t?t+.06:.83-Math.abs(r)*.02,n.tag.position.y=n.hip.position.y+1.16,n.bub&&(n.bub.position.y=n.tag.position.y+.16+n.bub.scale.y/2),n.legs.forEach(([s,o],a)=>{let l=a?-r:r;s.rotation.x=t?1.5:l*.55,o.rotation.x=t?-1.45:-Math.max(0,-l)*.7}),i>0&&!t){let s=Math.min(1,i/.3);n.legs.forEach(([o,a],l)=>{o.rotation.x=s*(l?.75:.35),a.rotation.x=-s*1.1})}n.arms.forEach(([s,o],a)=>{let l=a?r:-r;s.rotation.x=t?.5:l*.45,s.rotation.z=(a?1:-1)*.13,o.rotation.x=t?.8:.22,i>0&&!t&&(s.rotation.z=(a?1:-1)*(.13+Math.min(1,i/.3)*1.1))})}function fp(n,t,e){n.hush?.();let i=640,r=44,s=jn(i,10,()=>{}),o=s.getContext("2d");o.font=`600 ${r}px system-ui, sans-serif`;let a=i-56,l=[],c="",u=S=>{for(;o.measureText(S).width>a&&S.length>1;){let v=S.length-1;for(;v>1&&o.measureText(S.slice(0,v)).width>a;)v--;l.push(S.slice(0,v)),S=S.slice(v)}return S};for(let S of t.split(" ")){let v=c?c+" "+S:S;o.measureText(v).width<=a?c=v:(c&&l.push(c),c=u(S))}c&&l.push(c),l.length>3&&(l.length=3,l[2]=l[2].slice(0,-1)+"…");let f=l.length*r*1.25+40,d=Math.max(...l.map(S=>o.measureText(S).width))+48,p=jn(i,f,S=>{S.fillStyle="rgba(250,250,246,.95)",S.beginPath();let v=(i-d)/2;S.moveTo(v,6),S.lineTo(v+d,6),S.lineTo(v+d,f-22),S.lineTo(i/2+14,f-22),S.lineTo(i/2,f-4),S.lineTo(i/2-14,f-22),S.lineTo(v,f-22),S.fill(),S.fillStyle="#17181c",S.font=`600 ${r}px system-ui, sans-serif`,S.textAlign="center",S.textBaseline="middle",l.forEach((C,P)=>S.fillText(C,i/2,16+r*1.25*(P+.5)))}),x=new Xn(p);x.colorSpace=rn,x.generateMipmaps=!1,x.minFilter=Cn,x.wrapS=x.wrapT=mn;let g=new $r({map:x,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}),m=new Oo(g);m.scale.set(1.9,1.9*f/i,1),m.renderOrder=7,m.position.y=n.tag.position.y+.16+m.scale.y/2,n.g.add(m),n.bub=m;let y=setTimeout(()=>{n.hush(),e()},7e3);n.hush=()=>{clearTimeout(y),n.g.remove(m),x.dispose(),g.dispose(),n.bub=n.hush=null},e()}var dp=["#8fb8ff","#ffb38a","#9be2a5","#f3a4d0","#ffe08a","#8fe0e6","#c9b1ff","#ff9f9f"],pp=n=>dp[[...n].reduce((t,e)=>t*31+e.codePointAt(0)>>>0,7)%dp.length];function mp(n,{bubble:t,near:e,unlock:i,touch:r}){let s=0,o=!0,a=!1,l=!1,c=0,u=!1,f=0,d=0,p=new Map,x=()=>window.Auth?.me?.username,g=n("talkL"),m=(Q,M,I)=>{let dt=document.createElement(Q);return M&&(dt.className=M),I!==void 0&&(dt.textContent=I),dt},y=Q=>{n("talkE").textContent=Q||"",n("talkE").hidden=!Q},S=()=>{n("talkN").hidden=!c,n("talkN").textContent=c>9?"9+":c,n("talkBtn").setAttribute("aria-label",c?`Чат, новых сообщений: ${c}`:"Чат")},v=()=>{n("talk0").hidden=p.size>0};function C(Q,M){if(u)return;let I=n("feed"),dt=m("div"),Tt=m("b","",Q);for(Tt.style.color=pp(Q),dt.append(Tt," "+M),I.append(dt);I.childNodes.length>3;)I.firstChild.remove();setTimeout(()=>dt.remove(),8e3)}function P(Q,M){if(p.has(Q.i))return;let I=m("div","msg"),dt=m("div","mh"),Tt=m("b","",Q.n),K=new Date(Q.a);if(Tt.style.color=pp(Q.n),dt.append(Tt,m("time","",Number.isNaN(+K)?"":K.toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"}))),Q.n===x()||window.Auth?.isAdmin){let ut=m("button","del","Удалить");ut.type="button",ut.setAttribute("aria-label","Удалить сообщение: "+Q.t.slice(0,40)),ut.onclick=async()=>{ut.disabled=!0;try{await Auth.rpc("dom_chat_del",{p_token:Auth.token,p_id:Q.i}),I.remove(),p.delete(Q.i),v()}catch(Et){ut.disabled=!1,y(String(Et.message||Et).slice(0,120))}},dt.append(ut)}I.append(dt,m("div","mt",Q.t));let xt=g.scrollHeight-g.scrollTop-g.clientHeight<60;g.append(I),p.set(Q.i,I),(xt||Q.n===x())&&(g.scrollTop=g.scrollHeight),!M&&Q.n!==x()&&(t(Q.n,Q.t),C(Q.n,Q.t),u||(c++,S()))}async function T(){if(a||l||!x())return;a=!0;let Q=d;try{let M=await Auth.rpc("dom_chat_get",{p_token:Auth.token,p_after:s});if(Q!==d)return;for(let I of Array.isArray(M?.m)?M.m:[])Number.isFinite(I.i)&&typeof I.n=="string"&&typeof I.t=="string"&&(P({i:I.i,n:I.n.slice(0,40),t:I.t.slice(0,200),a:I.a},o),s=Math.max(s,I.i));if(Array.isArray(M?.ids)){let I=new Set(M.ids);for(let[dt,Tt]of p)I.has(dt)||(Tt.remove(),p.delete(dt))}o=!1,v(),f=Date.now()+(u?2500:e()?4e3:1e4)}catch(M){f=Date.now()+15e3,/find the function|does not exist|PGRST202/i.test(M.message||"")&&(l=!0,n("talkBtn").hidden=!0)}finally{a=!1}}function U(Q){Q===u||Q&&l||(u=Q,n("talk").hidden=!Q,n("talkBtn").setAttribute("aria-expanded",Q),document.body.classList.toggle("talking",Q),Q?(i(),c=0,S(),n("feed").replaceChildren(),f=0,y(),v(),g.scrollTop=g.scrollHeight,r||n("talkT").focus()):(n("talkT").blur(),n("talkBtn").focus({preventScroll:!0}),n("talkBtn").blur()))}n("talkBtn").onclick=()=>U(!u),n("talkX").onclick=()=>U(!1),n("talk").addEventListener("keydown",Q=>{Q.stopPropagation(),Q.key==="Escape"&&U(!1)}),n("talkF").onsubmit=async Q=>{Q.preventDefault();let M=n("talkT").value.trim(),I=n("talkOk");if(!(!M||I.disabled)){I.disabled=!0,y();try{await Auth.rpc("dom_say",{p_token:Auth.token,p_body:M}),n("talkT").value="",await T(),g.scrollTop=g.scrollHeight}catch(dt){y(String(dt.message||dt).slice(0,120))}I.disabled=!1,r||n("talkT").focus()}};let j=window.visualViewport;if(j){let Q=()=>n("talk").style.setProperty("--kb",Math.max(0,innerHeight-j.height-j.offsetTop)+"px");j.addEventListener("resize",Q),j.addEventListener("scroll",Q)}return{poll:T,show:U,get due(){return!l&&Date.now()>=f},get open(){return u},reset(){d++,s=0,o=!0,f=0,c=0,p.clear(),g.replaceChildren(n("talk0")),n("feed").replaceChildren(),S(),U(!1)}}}var kl=["Сегодня — это раньше, чем завтра","Если долго идти вперёд, рано или поздно окажешься не здесь.","Чем больше дом, тем дальше холодильник.","Вчера я уже был. Завтра ещё не проверял.","Я никогда не опаздываю. Просто остальные приходят раньше меня.","Половина дела лучше, чем треть, но хуже, чем всё.","Прежде чем открыть дверь, убедись, что она закрыта.","Стул придумал человек, который устал стоять.","Не бойся прыгать через стулья. Бойся стульев, которые прыгают через тебя.","Лестница ведёт вверх только тех, кто не идёт вниз.","Ночью темно не потому, что поздно, а потому, что свет выключили.","Кто рано встаёт, тот весь день об этом рассказывает.","Будущее наступит, даже если его не звать.","Отложи дело на завтра, и завтра у тебя уже будет план.","Памятник ставят тому, кто никуда не торопится. Я торопился, поэтому сразу гора.","Круглый кабинет хорош тем, что в угол не поставят.","Я не спорю. Я объясняю, почему уже прав.","Домашнее задание не волк, но смотрит так же.","Чтобы найти выход, сначала надо войти.","План был хороший. Жаль, что он не познакомился с реальностью.","Тишина это когда слышно, как думает холодильник.","Самый короткий путь тот, по которому уже не надо идти.","Любую карту можно понять, если перестать держать её вверх ногами.","Я запомнил всё, кроме того, что забыл.","Если тебя никто не видит, проверь: возможно, ты дома один.","Дождь идёт, а мы стоим. Кто из нас быстрее?","Сон это тренировка перед тем, чтобы ещё полежать.","Понедельник начинается в воскресенье вечером. Я засекал.","Великие люди тоже искали второй носок.","Ошибиться может каждый, но у меня это выходит увереннее.","Утка молчит не потому, что ей нечего сказать, а потому, что она золотая.","Если бассейн слишком глубокий, значит, пол слишком низкий.","Деньги любят счёт, а я люблю, когда он сходится.","Скромность украшает. Поэтому портретов всего восемнадцать.","Хороший совет ничего не стоит, поэтому я раздаю их пачками.","Последняя страница становится первой, если открыть книгу с конца."];function Gl(n){let t=["title",[0]];for(let p=1;p<kl.length;p+=2)t.push(kl[p+1]===void 0?[p]:[p,p+1]);t.length%2&&t.push([]);let e=()=>innerWidth>=700,i=0,r=null,s=(p,x,g)=>{let m=document.createElement(p);return x&&(m.className=x),g&&(m.textContent=g),m};function o(p){let x=s("div","pg"),g=t[p];if(g==="title")return x.classList.add("ttl"),x.append(s("h2","","Большая книга мыслей"),s("p","","Записано в этом доме"),s("small","","Первая цитата настоящая. Остальные придуманы для смеха.")),x;if(!g?.length)x.classList.add("ttl"),x.append(s("p","","Здесь будет следующая мысль. Она уже в пути."));else{p===1&&x.classList.add("one");for(let m of g)x.append(s("blockquote","","«"+kl[m].replace(/\.$/,"")+"»"))}return x.append(s("i","no",String(p))),x}function a(p=0){let x=e();x&&(i-=i%2),i=Math.max(0,Math.min(t.length-(x?2:1),i));let g=n("bookP");g.className=x?"two":"",g.replaceChildren(o(i),...x?[o(i+1)]:[]),p&&(g.offsetWidth,g.classList.add(p>0?"fwd":"rev")),n("bookB").disabled=i===0,n("bookF").disabled=i+(x?2:1)>=t.length,n("bookN").textContent=`Страница ${x?`${i} и ${i+1}`:i} из ${t.length-1}`}let l=p=>{let x=i;i+=p*(e()?2:1),a(p),i===x&&(n("bookP").className=e()?"two":"")},c=()=>{r=document.activeElement,i=e()?0:1,a(),n("book").hidden=!1,n("bookF").focus()},u=()=>{n("book").hidden=!0,r?.focus?.()};n("bookB").onclick=()=>l(-1),n("bookF").onclick=()=>l(1),n("bookX").onclick=u,n("book").onclick=p=>{p.target===n("book")&&u()},n("book").addEventListener("keydown",p=>{if(p.key==="ArrowRight"||p.key==="PageDown")l(1);else if(p.key==="ArrowLeft"||p.key==="PageUp")l(-1);else if(p.key==="Escape")u();else{p.stopPropagation();return}p.preventDefault(),p.stopPropagation()});let f=null,d=n("bookP");return d.addEventListener("pointerdown",p=>{f=p.clientX}),d.addEventListener("pointerup",p=>{if(f===null)return;let x=p.clientX-f;f=null,Math.abs(x)>40&&l(x<0?1:-1)}),d.addEventListener("pointercancel",()=>{f=null}),addEventListener("resize",()=>{n("book").hidden||a()}),{open:c,close:u,get at(){return i},pages:t}}async function yp(){{let c=Gl(u=>document.getElementById(u));document.getElementById("nglBook").onclick=c.open}if(!document.documentElement.hasAttribute("data-site")||!window.Auth)return;let n=c=>document.getElementById(c),t=c=>{n("impS").textContent=c},e=n("json"),i=null;window.Site||(window.Site={toast:t}),n("imp").hidden=!1,n("impIn").onclick=()=>Auth.openLogin("login"),n("impOut").onclick=()=>Auth.logout(),n("impAdd").onclick=()=>{e.value="",e.click()};let r=()=>{let c=Auth.me,u=Auth.isAdmin;n("impIn").hidden=!!c,n("impOut").hidden=!c,n("impAdd").hidden=!u,n("impOk").hidden=!(u&&i)};await Auth.ready,Auth.onChange(c=>{i=null,r(),t(c?`Вы вошли: ${c.username}`:"")});let s=c=>typeof c=="string"&&c.length<12e5&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(c),o=(c,u,f)=>Number.isFinite(c)&&c>=u&&c<=f,a=(c,u)=>typeof c=="string"?c.slice(0,u):"",l=c=>c.wall+`
`+c.title;e.onchange=async()=>{let c=e.files[0];if(c){i=null;try{let u=JSON.parse(await c.text());if(u?.format!=="hoichikov4-dom-add"||!Array.isArray(u.items)||!u.items.length||u.items.length>60)throw 0;i=u.items.map(f=>{if(!s(f.image)||!/^[a-z]+(-[nsew])?$/.test(f.wall)||!o(f.u,0,60)||!o(f.v,0,12)||!o(f.w,.4,4.6))throw 0;return{image:f.image,wall:f.wall,u:f.u,v:f.v,w:f.w,ar:["4:5","1:1","orig"].includes(f.ar)?f.ar:"4:5",frame:a(f.frame,10),title:a(f.title,60),sub:a(f.sub,80),shift:o(f.shift,0,1)?f.shift:.5,ph:0,img:!0,...o(f.fr,2,64)?{fr:f.fr|0}:{}}}),t(`В файле картин: ${i.length}. Прежние останутся на местах.`)}catch{i=null,t("Файл не подошёл. Нужен файл с новыми картинами.")}r()}},n("impOk").onclick=async()=>{let c=n("impOk"),u={p_token:Auth.token};c.disabled=!0;try{let f=await Auth.rpc("dom_get",u);if(!f||!Array.isArray(f.items))throw new Error("расстановка не прочиталась");let d=new Set(f.items.map(l)),p=i.filter(y=>!d.has(l(y)));if(!p.length){t("Эти картины уже висят."),i=null;return}let x=[...f.items],g=0;for(let{image:y,...S}of p){let v="p"+[...crypto.getRandomValues(new Uint8Array(8))].map(C=>C.toString(16).padStart(2,"0")).join("");t(`Загружаю ${++g} из ${p.length}`),await Auth.rpc("dom_image_put",{...u,p_key:v,p_data:y}),x.push({...S,k:v})}if((await Auth.rpc("dom_save",{...u,p_items:x,p_rev:f.rev})).conflict)throw new Error("расстановку только что изменили, попробуйте ещё раз");t(`Сохранено. Добавлено картин: ${p.length}, всего ${x.length}.`),i=null}catch(f){t("Не сохранилось: "+String(f.message||f).slice(0,140))}finally{c.disabled=!1,r()}}}var ev={"4:5":.8,"1:1":1},hs=[{id:"gold",name:"Золото",sw:"linear-gradient(135deg,#f7e3a4,#a97a2a 60%,#5a3f14)",prof:[[0,.015],[.018,.03],[.03,.026],[.075,.07],[.095,.074],[.105,.06],[.13,.05],[.14,0]]},{id:"wood",name:"Дерево",sw:"#6b4024",prof:[[0,.02],[.012,.032],[.016,.03],[.07,.05],[.085,.04],[.09,0]]},{id:"white",name:"Белая",sw:"#fbfaf6",prof:[[0,.02],[.015,.035],[.08,.045],[.09,.035],[.092,0]]},{id:"black",name:"Чёрная",sw:"#1c1b1a",prof:[[0,.03],[.004,.04],[.032,.04],[.035,0]]},{id:"none",name:"Без рамы",sw:"transparent",prof:[[0,.035],[.001,.035],[.002,0]]}],ph=1.005,xp=.046,mh=.05,yh=224/1024,nv=n=>{let t=(hs.find(e=>e.id===n)||hs[0]).prof;return t[t.length-1][0]};function wp(n,t,e,i=0){i&&(e=[...e,[e[e.length-1][0],-i]]);let r=[],s=[],o=[],a=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let c=0;c<4;c++){let u=a[c],f=a[(c+1)%4],d=[[0,-1],[1,0],[0,1],[-1,0]][c];for(let p=0;p+1<e.length;p++){let[x,g]=e[p],[m,y]=e[p+1],S=(M,I,dt)=>[M[0]*(n/2+I),M[1]*(t/2+I),dt],v=[S(u,m,y),S(f,m,y),S(f,x,g),S(u,x,g)],C=Math.hypot(m-x,y-g)||1,P=-(y-g)/C,T=(m-x)/C,U=[d[0]*P,d[1]*P,T],j=c%2?t:n,Q=[[0,m*3],[j,m*3],[j,x*3],[0,x*3]];for(let M of[0,1,2,0,2,3])r.push(...v[M]),s.push(...U),o.push(...Q[M])}}let l=new je;return l.setAttribute("position",new be(r,3)),l.setAttribute("normal",new be(s,3)),l.setAttribute("uv",new be(o,2)),l}var co={};function iv(n){if(co[n])return co[n];let t=[["#6d7f7a","#36454a"],["#94785a","#4a3a30"],["#6f7690","#343a4e"],["#8a6a66","#46302f"]][n%4],e=ls(40+n),i=jn(512,640,(r,s,o)=>{let a=r.createRadialGradient(s*.4,o*.34,30,s/2,o/2,o*.72);a.addColorStop(0,t[0]),a.addColorStop(1,t[1]),r.fillStyle=a,r.fillRect(0,0,s,o);for(let c=0;c<260;c++){r.strokeStyle=`rgba(${e()>.5?"255,255,255":"0,0,0"},${e()*.05})`,r.lineWidth=8+e()*22;let u=e()*s,f=e()*o;r.beginPath(),r.moveTo(u,f),r.lineTo(u+(e()-.5)*130,f+(e()-.5)*130),r.stroke()}let l=(c,u,f,d)=>{let p=r.createLinearGradient(f,0,d,0);return p.addColorStop(0,c),p.addColorStop(1,u),p};r.fillStyle=l("#4f565e","#2d3238",60,450),r.beginPath(),r.moveTo(34,o),r.bezierCurveTo(44,500,110,466,196,440),r.lineTo(316,440),r.bezierCurveTo(402,466,468,500,478,o),r.fill(),r.fillStyle="#ece7dc",r.beginPath(),r.moveTo(200,436),r.lineTo(312,436),r.lineTo(256,566),r.fill(),r.fillStyle="#5d6b7c",r.beginPath(),r.moveTo(244,452),r.lineTo(268,452),r.lineTo(276,540),r.lineTo(256,566),r.lineTo(236,540),r.fill(),r.fillStyle=l("#3f464d","#262a2f",160,350);for(let c of[-1,1])r.beginPath(),r.moveTo(256+c*58,432),r.lineTo(256+c*92,470),r.lineTo(256+c*66,492),r.lineTo(256+c*2,572),r.fill();r.fillStyle=l("#c9bfae","#8f8677",206,306),r.fillRect(212,356,88,66),r.beginPath(),r.ellipse(256,420,44,26,0,0,7),r.fill(),r.fillStyle=l("#e0d7c8","#a89f90",170,345),r.beginPath(),r.moveTo(172,236),r.bezierCurveTo(170,130,342,130,340,236),r.bezierCurveTo(340,320,304,392,256,392),r.bezierCurveTo(208,392,172,320,172,236),r.fill(),r.font="600 25px system-ui, sans-serif",r.textAlign="center",r.fillStyle="rgba(255,255,255,.8)",r.fillText("место для портрета",256,610)});return co[n]=i}var Hl=new ln(1,1),sv=new Ne(1,1,1),ia=class ia{constructor(t,e,i){this.d=t,this.M=e,this.side=i,this.g=new vn,this.src=null,this.pic=new Le(Hl,new an({toneMapped:!1})),this.shadow=new Le(Hl,e.shade),this.shadow.renderOrder=2,this.fr=new Le(new je,e.gold),this.back=new Le(Hl,e.dark),this.plate=new Le(Hl,new an({toneMapped:!1})),this.block=new Le(sv,e.gold),this.onFrame=!1,this.lift=0,this.sel=new Le(new je,new an({color:"#4c86ff",toneMapped:!1})),this.sel.visible=!1,this.g.add(this.shadow,this.back,this.pic,this.fr,this.block,this.plate,this.sel),this.crop=[0,0],this.setImage(null),this.refresh()}get grid(){let t=this.d.fr||0;return t>1?[8,Math.ceil(t/8)]:[1,1]}get ir(){return this.src?this.src.width/this.grid[0]/(this.src.height/this.grid[1]):.8}frame(t){let e=this.d.fr,i=Math.floor(t*8)%e;return i===this.fi?!1:(this.fi=i,this.cell(i),!0)}cell(t){let[e,i]=this.grid;this.pic.material.map.offset.set((t%e+this.crop[0])/e,1-((t/e|0)+1-this.crop[1])/i)}get ratio(){return this.d.ar==="orig"?Math.max(.4,Math.min(2.5,this.ir)):ev[this.d.ar]||.8}get w(){return this.d.w}get h(){return this.d.w/this.ratio}get b(){return nv(this.d.frame)}setImage(t){this.pic.material.map&&this.pic.material.map.dispose(),this.src=t;let e=this.d.img&&!t,i=()=>e?co.wait||(co.wait=jn(8,10,(a,l,c)=>{a.fillStyle="#4a4640",a.fillRect(0,0,l,c)})):iv(this.d.ph||0),r=t||i(),s=Math.min(1,(this.d.fr?1280:this.side)*(this.d.w>2.4?1.25:1)/Math.max(r.width,r.height));s<1&&(r=jn(Math.round(r.width*s),Math.round(r.height*s),(a,l,c)=>{a.imageSmoothingQuality="high",a.drawImage(t||i(),0,0,l,c)}));let o=new Xn(r);o.colorSpace=rn,o.anisotropy=4,this.pic.material.map=o,this.pic.material.needsUpdate=!0}refresh(){let{w:t,h:e,d:i,b:r}=this,s=hs.find(d=>d.id===i.frame)||hs[0],o=this.M;this.pic.scale.set(t,e,1),this.pic.position.z=s.prof[0][1]-.004,this.back.scale.set(t+r,e+r,1),this.back.position.z=.004,this.lift=i.v-e/2-r<ph?xp:0;let a=[t,e,i.frame,this.lift].join();a!==this.key&&(this.key=a,this.fr.geometry.dispose(),this.fr.geometry=wp(t,e,s.prof,this.lift),this.fr.material={gold:o.gold,wood:o.wood,white:o.trim,black:o.dark,none:o.paper}[s.id],this.sel.geometry.dispose(),this.sel.geometry=wp(t+2*r+.02,e+2*r+.02,[[0,.012],[0,.05],[.022,.05],[.022,.012]])),this.shadow.scale.set((t+2*r)*1.42,(e+2*r)*1.36,1),this.shadow.position.set(0,-.07,.001-this.lift);let l=this.pic.material.map,c=this.ratio,u=this.ir,f=i.shift??.5;if(l.repeat.set(1,1),l.offset.set(0,0),u>c+.001?(l.repeat.x=c/u,l.offset.x=(1-c/u)*f):u<c-.001&&(l.repeat.y=u/c,l.offset.y=(1-u/c)*(1-f)),this.d.fr&&this.src){let[d,p]=this.grid;this.crop=[l.offset.x,l.offset.y],l.repeat.x/=d,l.repeat.y/=p,l.generateMipmaps=!1,l.minFilter=Cn,this.fi=-1,this.cell(0)}this.label(),this.place()}get cropped(){return this.src&&Math.abs(this.ir-this.ratio)>.01?this.ir>this.ratio?"x":"y":""}label(){let{title:t,sub:e}=this.d,i=(t||"")+`
`+(e||"");if(this.plate.visible=this.block.visible=!!(t||e),ia.ver++,i===this.lk)return;this.lk=i;let r=this.plate.material;if(r.map&&r.map.dispose(),!this.plate.visible)return;let s=jn(1024,224,(a,l,c)=>{let u=a.createLinearGradient(0,0,l,c);u.addColorStop(0,"#e8cc84"),u.addColorStop(.5,"#d2ad58"),u.addColorStop(1,"#c1984a"),a.fillStyle=u,a.fillRect(0,0,l,c),a.strokeStyle="rgba(80,54,14,.55)",a.lineWidth=6,a.strokeRect(13,13,l-26,c-26),a.fillStyle="#33240c",a.textAlign="center",a.textBaseline="middle";let f=(p,x,g,m)=>{if(p){do a.font=`${m} ${g}px Georgia, 'Times New Roman', serif`,g-=2;while(a.measureText(p).width>l-90&&g>22);a.fillText(p,l/2,x,l-70)}};a.font="700 78px Georgia, 'Times New Roman', serif";let d=(t||"").split(" ");if(!e&&d.length>1&&a.measureText(t).width>l-90){let p=1,x=1e9;for(let g=1;g<d.length;g++){let m=Math.abs(d.slice(0,g).join(" ").length-d.slice(g).join(" ").length);m<x&&(x=m,p=g)}f(d.slice(0,p).join(" "),74,72,700),f(d.slice(p).join(" "),154,72,700)}else f(t,e?84:114,78,700),f(e,t?160:114,50,400)}),o=new Xn(s);o.colorSpace=rn,o.anisotropy=4,r.map=o,r.needsUpdate=!0}place(){let t=ti(this.d.wall);if(!t)return;if(this.d.v-this.h/2-this.b<ph!=!!this.lift)return this.refresh();let e=t.at(this.d.u),i=t.sag(this.w+2*this.b,this.d.u)+.004+this.lift;ia.ver++,this.g.position.set(e.x+e.nx*i,t.fy+this.d.v,e.z+e.nz*i),this.g.rotation.y=Math.atan2(e.nx,e.nz),this.setPlate()}get pw(){return this.w>2.4?Math.min(1.1,this.w*.26):Math.min(.62,Math.max(.3,this.w*.56))}setPlate(){let t=this.pw,e=t*yh,i=this.h/2+this.b,r=hs.find(l=>l.id===this.d.frame)||hs[0];this.plate.scale.set(t,e,1);let s,o,a=-.004-this.lift;this.onFrame?(s=-i+Math.max(e,this.b)/2,o=Math.max(...r.prof.map(l=>l[1]))+.012,a=0):(s=-i-mh-e/2,o=this.d.v+s-e/2<ph?xp-this.lift+.012:.012),this.plate.position.set(0,s,o),this.block.scale.set(t,e,o-a-.001),this.block.position.set(0,s,(o+a-.001)/2)}static plates(t){for(let e of t){if(!e.plate.visible)continue;let i=ti(e.d.wall),r=e.pw/2+.01,s=e.d.v-e.h/2-e.b-mh,o=s-e.pw*yh,a=e.d.u,l=(u,f,d,p)=>a+r>u&&a-r<f&&s>d&&o<p,c=o<.22||i.block.some(u=>l(u.u0,u.u1,u.v0,u.v1))||t.some(u=>u!==e&&u.d.wall===e.d.wall&&l(u.d.u-u.w/2-u.b,u.d.u+u.w/2+u.b,u.d.v-u.h/2-u.b,u.d.v+u.h/2+u.b));c!==e.onFrame&&(e.onFrame=c,e.setPlate())}}hit(t,e){let i=new W(0,0,1).applyAxisAngle(new W(0,1,0),this.g.rotation.y),r=e.dot(i);if(r>-1e-5)return null;let s=this.g.position.clone().addScaledVector(i,.04),o=s.clone().sub(t).dot(i)/r;if(o<0)return null;let a=t.clone().addScaledVector(e,o).sub(s),l=a.x*i.z-a.z*i.x,c=.02;return Math.abs(l)<this.w/2+this.b+c&&Math.abs(a.y)<this.h/2+this.b+c?{t:o,x:l,y:a.y}:null}dispose(){this.pic.material.map?.dispose(),this.plate.material.map?.dispose(),this.fr.geometry.dispose(),this.sel.geometry.dispose()}};Wh(ia,"ver",0);var Bs=ia;function Vl(n,t){let e=null;for(let i of Bi)for(let r of i.hits(n,t)){let s=n.y-i.fy+t.y*r.t;r.u<0||r.u>i.L||s<0||s>i.H||e&&r.t>=e.t||i.open.some(o=>r.u>o.u0&&r.u<o.u1&&s>o.v0&&s<o.v1)||(e={wall:i,u:r.u,v:s,t:r.t,front:r.front})}return e}function fr(n,t,e,i,r){let s=n.w/2+n.b,o=n.h/2+n.b,a=o+.12,l=t.H-o-.4,c=.06;if(a>l)return null;let u=/oval$/.test(t.id),f=u?s:s+.1,d=t.L-f;if(f>d)return null;let p=(C,P,T)=>Math.max(P,Math.min(T,C));e=p(e,f,d),i=p(i,a,l);let x=[...t.block,...r.filter(C=>C!==n&&C.d.wall===t.id).map(C=>{let P=C.w/2+C.b+c,T=C.h/2+C.b+c,U=C.plate.visible&&!C.onFrame?mh+C.pw*yh:0;return{u0:C.d.u-P,u1:C.d.u+P,v0:C.d.v-T-U,v1:C.d.v+T}})],g=(C,P)=>C>=f-1e-6&&C<=d+1e-6&&P>=a-1e-6&&P<=l+1e-6&&!x.some(T=>C+s>T.u0+1e-4&&C-s<T.u1-1e-4&&P+o>T.v0+1e-4&&P-o<T.v1-1e-4);if(g(e,i))return{u:e,v:i};let m=[e,f,d],y=[i,a,l];for(let C of x)m.push(C.u0-s,C.u1+s),y.push(C.v0-o,C.v1+o);let S=null,v=1e9;for(let C of m)for(let P of y){let T=Math.hypot(C-e,(P-i)*1.3);T<v&&g(C,P)&&(v=T,S={u:C,v:P})}return S}function gp(n,t,e,i){let r=null,s=1e9;for(let o of Bi)if(o.room===t)for(let a=.4;a<o.L;a+=.35){let l=Math.max(2,e.y-o.fy),c=fr(n,o,a,l,i);if(!c||Math.abs(c.v-l)>.7)continue;let u=o.at(c.u),f=Math.hypot(u.x-e.x,u.z-e.z);f<s-.01&&(s=f,r={wall:o.id,...c})}return r}var xh=()=>[["hall-n",2.05,2.1,1.15],["hall-n",7.45,2.1,1.15],["hall-w",6.5,2.35,.9],["hall-e",1.5,2.35,.9],["gallery-w",2.15,2.1,1.05],["gallery-w",4.6,2.1,1.25],["gallery-w",8,2.2,1.5],["gallery-w",10.6,2.1,1.05],["gallery-n",3.4,2.1,1.2],["gallery-n",6.4,2.1,1.2],["gallery-e",3.4,2.1,1.05],["gallery-e",6.8,2.1,1.05],["library-n",4.75,2.42,.95],["library-w",7.2,2.1,1.05],["library-w",11.5,2.1,1.05],["oval",7.6,2.1,1.15],["oval",-7.6,2.1,1.15],["big-n",4,2.2,1.5],["big-n",7,2.3,1.8],["big-n",10,2.2,1.5],["big-w",7,2.2,1.6],["cab-w",3.25,2.2,1.5],["dining-n",8,2.2,1.4],["dining-e",4.9,2.2,1.6]].map(([n,t,e,i],r)=>({id:"p"+r,wall:n,u:t<0?ti(n).L+t:t,v:e,w:i,ar:"4:5",frame:"gold",title:"",sub:"",shift:.5,ph:r%4,img:!1}));var mt=n=>document.getElementById(n),Fs=(n,t,e)=>Math.max(t,Math.min(e,n)),ci=matchMedia("(pointer: coarse)").matches,pr=matchMedia("(prefers-reduced-motion: reduce)").matches,zn=mt("view"),ii=document.documentElement.hasAttribute("data-site"),Oi=!ii,bh=0,pa=!1,Jl=new Set,Ai;try{Ai=new Uo({canvas:zn,antialias:!0,powerPreference:"high-performance"})}catch(n){throw mt("nogl").hidden=!1,yp(),n}Ai.toneMapping=Vi;Ai.shadowMap.enabled=!0;Ai.shadowMap.type=Tl;Ai.shadowMap.autoUpdate=!1;Ai.shadowMap.needsUpdate=!0;var Xl=Math.min(devicePixelRatio||1,ci?1.6:2),hi=new dl,un=new On(64,1,.08,420);un.rotation.order="YXZ";var Yl;{let n=jn(16,512,(e,i,r)=>{let s=e.createLinearGradient(0,0,0,r);s.addColorStop(0,"#5f97cf"),s.addColorStop(.34,"#9cc4e6"),s.addColorStop(.5,"#e2eef4"),s.addColorStop(1,"#cfe0cf"),e.fillStyle=s,e.fillRect(0,0,i,r)}),t=new Xn(n);t.colorSpace=rn,Yl=new Le(new An(390,24,16),new an({map:t,side:Fn,fog:!1,toneMapped:!1,depthWrite:!1})),Yl.renderOrder=-1,hi.add(Yl)}hi.fog=new fl("#dbe9ee",60,260);var zh=ep();for(let n of["facade","roof","ceil","plinth"])zh[n].shadowSide=gn;var dr=hp(hi,zh),Bp=new bl("#ffffff","#e9e3d8",2.1),rv={club:.75,obs:1,safe:1.5,tun:1.6,sit:1.6,gar:1.7,mhall:1.9,mmod:1.7,mroad:1.9,mtv:1.1};hi.add(Bp);var yr=new Ml("#fff7ea",1.7);yr.position.set(29,49,54);yr.castShadow=!0;yr.shadow.mapSize.set(ci?2048:3072,ci?2048:3072);Object.assign(yr.shadow.camera,{left:-68,right:68,top:46,bottom:-46,near:1,far:195});yr.shadow.bias=-6e-4;yr.shadow.normalBias=.035;hi.add(yr);var Ah=Array.from({length:5},()=>{let n=new Sl("#ffe6bd",1,11,1.7);return hi.add(n),n}),vp=-1,Up=[],ps={x:0,z:0,lv:0};function ov(){vp!==Bs.ver&&(Bs.plates(Xe),vp=Bs.ver);let n=Ye(yt.x,yt.z,yt.lv),t=ch(n);if(Ni>0){let r=Ye(ps.x,ps.z,ps.lv);r!==n&&(t=[...new Set([...t,...ch(r)])])}ah.map((r,s)=>[Math.hypot(r[0]-yt.x,r[1]-yt.z)+(r[3]===2&&yt.lv>=0||(r[3]||0)===yt.lv?0:60),s]).sort((r,s)=>r[0]-s[0]).slice(0,5).map(r=>r[1]).sort((r,s)=>r-s).forEach((r,s)=>{let[o,a,l,c,u]=ah[r];Ah[s].position.set(o,u||(c===2?ae+.6:c<0?Ie+2.7:c?ae+2.6:vt+2.9),a),Ah[s].intensity=l});let e=Ai.shadowMap.needsUpdate,i=n==="yard";for(let r in dr)r!=="drawer"&&(dr[r].visible=e||(r==="ext"?t.some(s=>s!=="dn"):t.includes(r)));Bp.intensity=rv[n]||2.1,rp(t,n,yt.x),Up=t;for(let r of Xe)r.g.visible=t.includes(lh(ti(r.d.wall).room))&&!(i&&Math.hypot(r.g.position.x-yt.x,r.g.position.z-yt.z)>24);for(let r of Rn.values())r.g.visible=Tv(r,t)}var aa=(()=>{let n=null,t=new Promise(i=>{if(ii)return i(!1);try{let r=indexedDB.open("hoichikov4_dom",1);r.onupgradeneeded=()=>r.result.createObjectStore("kv"),r.onsuccess=()=>{n=r.result,i(!0)},r.onerror=()=>i(!1),r.onblocked=()=>i(!1)}catch{i(!1)}}),e=(i,r)=>t.then(s=>s?new Promise((o,a)=>{let l=n.transaction("kv",i),c=r(l.objectStore("kv"));l.oncomplete=()=>o(c.result),l.onerror=l.onabort=()=>a(l.error)}):void 0);return{ok:t,get:i=>e("readonly",r=>r.get(i)),set:(i,r)=>e("readwrite",s=>s.put(r,i)),del:i=>e("readwrite",r=>r.delete(i))}})(),Xe=[],ma=new Map,_p=0,bp=!0,Np=()=>Xe.map(n=>({...n.d}));function Sh(){bp&&(bp=!1,en("Браузер не даёт сохранить расстановку. Сохраните её в файл: кнопка «Файл».",7e3))}function Bn(){if(ii){pa=!0,mt("pubBtn").hidden=!Oi;return}clearTimeout(_p),_p=setTimeout(async()=>{if(!await aa.ok)return Sh();try{await aa.set("layout",Np())}catch{Sh()}},350)}var Op=(n,t)=>{ma.set(n,t),ii||aa.set("img:"+n,t).catch(Sh)},ec=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("img")),i.src=n});function ya(n,t){let e=n.naturalWidth||n.width,i=n.naturalHeight||n.height,r=Math.min(1,t/Math.max(e,i));return jn(Math.max(1,Math.round(e*r)),Math.max(1,Math.round(i*r)),(s,o,a)=>{s.fillStyle="#fff",s.fillRect(0,0,o,a),s.imageSmoothingQuality="high",s.drawImage(n,0,0,o,a)})}async function av(n){let t=URL.createObjectURL(n);try{let e=ya(await ec(t),1280);return{c:e,url:e.toDataURL("image/jpeg",.86)}}finally{URL.revokeObjectURL(t)}}var Fp=4.6,kp=n=>n.w>2.4?1600:1280,lv=ci?800:1280,$t=null,xn=!1;function ks(n){let t=new Bs(n,zh,lv);return Xe.push(t),hi.add(t.g),t.g.traverse(e=>{e.castShadow=!1}),ze(),t}function Kl(n){Xe.splice(Xe.indexOf(n),1),hi.remove(n.g),n.dispose(),Bs.ver++,$t===n&&Si(null),ze()}var uo=()=>"p"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),Ap=(n,t)=>typeof n=="string"?n.slice(0,t):"",Us=(n,t,e,i)=>Number.isFinite(n)?Fs(n,t,e):i;function Gp(n){let t=n&&ti(n.wall);return t?{id:uo(),k:typeof n.k=="string"&&/^[a-z0-9]{6,40}$/.test(n.k)?n.k:void 0,wall:t.id,u:Us(n.u,0,t.L,1),v:Us(n.v,0,t.H,1.9),w:Us(n.w,.4,Fp,1),ar:["4:5","1:1","orig"].includes(n.ar)?n.ar:"4:5",frame:hs.some(e=>e.id===n.frame)?n.frame:"gold",title:Ap(n.title,60),sub:Ap(n.sub,80),shift:Us(n.shift,0,1,.5),ph:Us(n.ph,0,3,0)|0,img:!!n.img,fr:Us(n.fr,0,64,0)|0||void 0}:null}function xr(n){let t=ti(n.d.wall),e=fr(n,t,n.d.u,n.d.v,Xe);return e&&Object.assign(n.d,e),n.refresh(),!!e}async function nc(n,t,e){if(!Oi)return;if(n=[...n].filter(o=>!o.type||o.type.startsWith("image/")),!n.length)return en("Это не картинка. Подойдут JPG, PNG и WebP.");gr(!0);let i=null,r=0,s=0;for(let o of n){let a;try{a=await av(o)}catch{r++;continue}let l=t;if(t=null,!l&&e){let c={id:uo(),wall:e.wall.id,u:e.u,v:e.v,w:1.05,ar:"4:5",frame:"gold",title:"",sub:"",shift:.5,ph:0,img:!1};l=ks(c);let u=fr(l,e.wall,e.u,e.v,Xe);u?Object.assign(c,u):(Kl(l),l=null),e=null}if(!l){let c=Ye(yt.x,yt.z,yt.lv),u=cv(),f=Xe.filter(d=>!d.d.img).map(d=>({q:d,s:d.g.position.distanceTo(u)+(ti(d.d.wall).room===c?0:100)})).sort((d,p)=>d.s-p.s)[0];if(f&&(f.s<100||!Qn[c]))l=f.q;else{l=ks({id:uo(),wall:"gallery-w",u:1,v:1.8,w:1.05,ar:"4:5",frame:"gold",title:"",sub:"",shift:.5,ph:0,img:!1});let d=null;for(let p of[c,"gallery","hall","oval","library","ugal","uhall","big"])if(Qn[p]&&(d=gp(l,p,u,Xe)))break;if(!d){Kl(l),s++;continue}Object.assign(l.d,d)}}l.d.img=!0,l.d.fr=void 0,l.d.k=uo(),l.setImage(a.c),l.d.shift=l.ir<l.ratio?.2:.5,l.refresh(),Op(l.d.id,a.url),i=l,ze()}Bn(),i&&(Si(i),uv(i)||la(i)),r?en(r===n.length?"Картинка не открылась. Попробуйте JPG или PNG.":`Не открылось файлов: ${r}. Попробуйте JPG или PNG.`):s&&en("На стенах больше нет места. Уменьшите или уберите часть портретов.")}var yt={x:0,z:30,y:0,lv:0,yaw:0,pitch:.04},ws=new Set,ms={x:0,y:0},tn=null,ei=!0,ze=()=>{ei=!0},Sp=()=>new W(0,0,-1).applyEuler(un.rotation);function cv(){let n=Vl(un.position,Sp());return n?un.position.clone().addScaledVector(Sp(),n.t):un.position.clone()}function uv(n){let t=n.g.position.clone().project(un);return t.z<1&&Math.abs(t.x)<.8&&t.y>-.75&&t.y<.8&&n.g.position.distanceTo(un.position)<9&&Vl(un.position,n.g.position.clone().sub(un.position).normalize())?.wall.id===n.d.wall}var Ph=(n,t)=>{let e=(t-n)%(2*Math.PI);return e>Math.PI&&(e-=2*Math.PI),e<-Math.PI&&(e+=2*Math.PI),e};function Ih(n,t,e,i=0,r=yt.lv,s=900){hn=null;let o=r!==yt.lv||Math.hypot(n-yt.x,t-yt.z)>12||Ye(n,t,r)!==Ye(yt.x,yt.z,yt.lv)||ta(Ye(n,t,r));pr||o?(Object.assign(yt,{x:n,z:t,yaw:e,pitch:i,lv:r,y:Ui(n,t,r)}),tn=null,o&&!pr&&(zn.classList.remove("fade"),zn.offsetWidth,zn.classList.add("fade"))):tn={t:0,ms:s,a:{...yt},x:n,z:t,dyaw:Ph(yt.yaw,e),pitch:i},ze()}function la(n){let t=ti(n.d.wall).lv,e=t===2?cp(ti(n.d.wall).room,n.g.position.y,n.g.position.z):t,i=n.g.rotation.y,r=Math.tan(un.fov*Math.PI/360),s=n.h+2*n.b+.5,o=n.w+2*n.b+.3,a=Zp()?.5:.66,l=Fs(Math.max(s/(2*r*a),o/(2*r*un.aspect*.8)),1.1,5.5),c={x:0,z:0};for(;;l-=.25)if(c.x=n.g.position.x+Math.sin(i)*l,c.z=n.g.position.z+Math.cos(i)*l,l<1.1||Ye(c.x,c.z,e)===ti(n.d.wall).room){let u={...c};if(hr(u,e),l<1.1||Math.hypot(u.x-c.x,u.z-c.z)<.05)break}hr(c,e),Ih(c.x,c.z,Math.atan2(c.x-n.g.position.x,c.z-n.g.position.z),Math.atan2(n.g.position.y-Ui(c.x,c.z,e)-Lh,Math.hypot(c.x-n.g.position.x,c.z-n.g.position.z)),e)}var hv=n=>n==="yard"?eh:Qn[n]||Bl[n];function ic(n){let t=hv(n),[e,i,r]=t.at;Ih(e,i,r,Qn[n]?.03:.04,t.lv||0),Yi()}var Lh=1.62,ra=Lh,hn=null,Mp=null,Tp=null;function Dh(){if(xn||tn)return null;let n=Ye(yt.x,yt.z,yt.lv),t=null,e=1.5;for(let i of lo){let r=i.x-yt.x,s=i.z-yt.z,o=Math.hypot(r,s);o>=e||i.lv!==yt.lv||Ye(i.x,i.z,i.lv)!==n||Ev(i)||o>.5&&(-Math.sin(yt.yaw)*r-Math.cos(yt.yaw)*s)/o<.25||(e=o,t=i)}return t}var Hp=(n,t,e,i,r,s)=>{pr?(Object.assign(yt,{x:n,z:t,yaw:e,pitch:i}),tn=null):tn={t:0,ms:r,a:{...yt},x:n,z:t,dyaw:Ph(yt.yaw,e),pitch:i,...s},ze()};function Vp(n){xn||(hn=n,Yi(),Hp(n.x,n.z,n.yaw??yt.yaw,Math.max(-.25,Math.min(.12,yt.pitch)),650))}function xa(){if(!hn)return;let n={x:hn.out[0],z:hn.out[1]};hr(n,yt.lv),hn=null,Hp(n.x,n.z,yt.yaw,yt.pitch,380,{hold:!0})}var Wp=()=>{if(hn)xa();else{let n=Dh();n&&Vp(n)}},qp=4.6,$l=9,fv=4.2,Xp=7.6,We=0,_i=0,jl=0,ca=()=>hn||tn?0:up(yt.x,yt.z,yt.lv,We);function dv(n,t){let e=yt.x,i=yt.z,r=Ui(e,i,yt.lv),s=!!_i||We>ca()+.01;yt.x+=n,yt.z+=t,hr(yt,yt.lv,We);let o=Ul(yt.x,yt.z,yt.lv);o===1&&!ao(yt.x,yt.z)&&(o=0);let a=Ui(yt.x,yt.z,o),l=r-a;if(l<-.62&&We+l<-pv||!o&&We>3&&Ep(yt.x,yt.z)&&!Ep(e,i)){yt.x=e,yt.z=i;return}if(yt.lv=o,s||l>.3){let c=yt.y+We;We=Math.max(0,We+l),yt.y=c-We,o===0&&l>3&&hr(yt,0,We)}}var pv=.06,Ep=(n,t)=>Math.abs(n)<5.6&&t>8.3&&t<11.1;function sc(){if(!(xs||xn)){if(hn)return xa();tn||_i||We>ca()+.01||(Yi(),_i=sh(yt.x,yt.z,yt.lv,We)?Xp:qp,jl=(jl+1)%8,Os=Math.min(Os,Math.max(Date.now(),sm+900)),ze())}}var mv=2.7,ni=dh(" ");ni.tag.visible=ni.g.visible=!1;hi.add(ni.g);var wr=!1,Ni=0,wh=[0,0];try{wr=localStorage.getItem("hoichikov4_dom_view")==="3"}catch{}function rc(n){wr=n,mt("cam").setAttribute("aria-pressed",n),mt("cam").lastElementChild.textContent=n?"Вид из глаз":"Вид со стороны";try{localStorage.setItem("hoichikov4_dom_view",n?"3":"1")}catch{}ze()}function yv(n){let t=yt.x,e=yt.z,i=yt.y+ra+We,r=wr&&!xn&&!xs,s=Math.sin(yt.yaw)*Math.cos(yt.pitch),o=Math.cos(yt.yaw)*Math.cos(yt.pitch),a=-Math.sin(yt.pitch),l=0;if(r){let f=yt.lv,d=Ye(t,e,f);for(let p=.15;p<=mv;p+=.15){let x=t+s*p,g=e+o*p;if(f=Ul(x,g,f),f===1&&!ao(x,g)&&(f=0),!oh(x,i+a*p+.1*p,g,f,d))break;d=Ye(x,g,f),l=p,ps.lv=f}}Ni=l<Ni||pr?l:Math.min(l,Ni+(l-Ni)*Math.min(1,n*7)+.002),ps.x=t+s*Ni,ps.z=e+o*Ni,un.position.set(ps.x,i+(a+.1)*Ni,ps.z),un.rotation.set(yt.pitch,yt.yaw,0),un.updateMatrixWorld(),ni.g.visible=Ni>.75;let c=Math.hypot(t-wh[0],e-wh[1]),u=ni.walk;return wh=[t,e],ni.walk=c>.002&&c<1?(u||0)+c*3.4:0,ni.g.visible&&(ni.g.position.set(t,yt.y+We,e),ni.g.rotation.y=yt.yaw,Fl(ni,hn?hn.h:0,ni.walk,_i?Math.max(.01,We-ca()):0)),l-Ni>.003||ni.g.visible&&!!ni.walk}var Yp={x:1,y:1,flip:!1},bi={...Yp};try{let n=JSON.parse(localStorage.getItem("hoichikov4_dom_look")||"null");n&&Object.assign(bi,{x:Us(n.x,.3,3,1),y:Us(n.y,.3,3,1),flip:!!n.flip})}catch{}function gh(n,t,e,i){let r=bi.flip?-1:1;yt.yaw+=n*e*bi.x*r,yt.pitch=Fs(yt.pitch+t*i*bi.y*r,-1.35,1.35),ze()}var fs=0,ds=0,Zp=()=>$t&&xn&&innerWidth<760?mt("panel").offsetHeight:0;function ua(){fs=innerWidth,ds=innerHeight,Ai.setPixelRatio(Xl),Ai.setSize(fs,ds,!1),un.aspect=fs/ds,un.fov=fs<ds?78:62;let n=Zp();n?un.setViewOffset(fs,ds,0,n/2,fs,ds):un.clearViewOffset(),un.updateProjectionMatrix(),ze()}var Cp=0,Wl=0,ql=0;function Mh(n){requestAnimationFrame(Mh);let t=n-Cp,e=Math.min(.05,t/1e3);if(Cp=n,tn){tn.t=Math.min(1,tn.t+e*1e3/tn.ms);let c=tn.t<.5?2*tn.t**2:1-(2-2*tn.t)**2/2,u=tn.a;yt.x=u.x+(tn.x-u.x)*c,yt.z=u.z+(tn.z-u.z)*c,yt.yaw=u.yaw+tn.dyaw*c,yt.pitch=u.pitch+(tn.pitch-u.pitch)*c,yt.y=Ui(yt.x,yt.z,yt.lv),tn.t>=1&&(tn=null),ei=!0}let i=ms.x,r=ms.y,s=(...c)=>c.some(u=>ws.has(u));s("KeyW","ArrowUp")&&(r+=1),s("KeyS","ArrowDown")&&(r-=1),s("KeyD")&&(i+=1),s("KeyA")&&(i-=1),s("ArrowLeft")&&(yt.yaw+=e*1.9,ei=!0),s("ArrowRight")&&(yt.yaw-=e*1.9,ei=!0);let o=Math.hypot(i,r);if(o>.05&&hn&&xa(),o>.05&&!tn?.hold){tn=null,Yi();let c=(nh(yt.x,yt.z,yt.lv)&&We<.3?2:s("ShiftLeft","ShiftRight")?7.5:Ye(yt.x,yt.z,yt.lv)==="yard"?5.4:We>0&&We>ca()+.01?fv:3.2)*e/Math.max(1,o),u=Math.sin(yt.yaw),f=Math.cos(yt.yaw),d=(i*f-r*u)*c,p=(-i*u-r*f)*c,x=Math.ceil(Math.hypot(d,p)/.12);for(let g=0;g<x;g++)dv(d/x,p/x);ei=!0}let a=Ui(yt.x,yt.z,yt.lv);Math.abs(a-yt.y)>.002?(yt.y+=(a-yt.y)*Math.min(1,e*12),ei=!0):yt.y=a;let l=hn?hn.h+.74:Lh;if(Math.abs(l-ra)>.002&&(ra+=(l-ra)*(pr?1:Math.min(1,e*8)),ei=!0),_i||We>0){let c=ca();if(_i||We>c){let u=We;We+=_i*e-$l*e*e/2,_i-=$l*e;let f=rh(Ye(yt.x,yt.z,yt.lv));We>f&&_i>0&&(We=Math.max(f,u),_i=0),ei=!0}We<=c&&_i<=0&&(We!==c&&(ei=!0),We=c,_i=0)}if(Rv(n)&&(ei=!0),Cv(e)&&(ei=!0),Pv(e)&&(ei=!0),!ei){Wl=ql=0;return}ei=yv(e),ov(),Yl.position.copy(un.position),Ai.render(hi,un),Mv(),t<200&&(Wl+=t,++ql===45&&(Wl/ql>27&&Xl>.8&&(Xl=Math.max(.8,Xl*.8),ua()),Wl=ql=0))}var Rp=new Yo,Ns=new Map,Zn=null,ho=null,ys=()=>document.pointerLockElement===zn;function mr(n,t){Rp.setFromCamera(new Lt(n/fs*2-1,1-t/ds*2),un);let{origin:e,direction:i}=Rp.ray,r=Vl(e,i),s=null;for(let o of Xe){let a=o.g.visible&&o.hit(e,i);a&&(!s||a.t<s.t)&&(!r||a.t<r.t+.05)&&(s={p:o,...a})}return{wall:r&&r.front?r:null,hit:s}}zn.addEventListener("pointerdown",n=>{if(ys()){let e=mr(fs/2,ds/2).hit;e&&e.t<9&&la(e.p);return}if(n.button)return;ui(),document.activeElement?.blur?.();try{zn.setPointerCapture(n.pointerId)}catch{}if(Ns.set(n.pointerId,{x:n.clientX,y:n.clientY}),tn=null,Ns.size===2&&xn&&$t){let[e,i]=[...Ns.values()];ho={d:Math.hypot(e.x-i.x,e.y-i.y),w:$t.d.w},Zn=null;return}if(Ns.size>1)return;let t=mr(n.clientX,n.clientY).hit;Zn={x:n.clientX,y:n.clientY,move:!1,hit:t,grab:null},xn&&t&&(t.p===$t||!ci)&&(t.p!==$t&&Si(t.p),Zn.grab={x:t.x,y:t.y})});zn.addEventListener("pointermove",n=>{if(ys()){gh(-n.movementX,-n.movementY,.0022,.0022);return}let t=Ns.get(n.pointerId);if(!t){if(!ci){let r=mr(n.clientX,n.clientY).hit;zn.style.cursor=r?xn?"grab":"pointer":""}return}let e=n.clientX-t.x,i=n.clientY-t.y;if(t.x=n.clientX,t.y=n.clientY,ho){let[r,s]=[...Ns.values()];r&&s&&Bh(ho.w*Math.hypot(r.x-s.x,r.y-s.y)/ho.d);return}Zn&&(!Zn.move&&Math.hypot(n.clientX-Zn.x,n.clientY-Zn.y)<6||(Zn.move||(Zn.move=!0,Yi()),Zn.grab?(xv(n.clientX,n.clientY),zn.style.cursor="grabbing"):ci?gh(e,i,.0052,.0026):gh(e,i,.0036,.0036)))});function Jp(n){if(!Ns.delete(n.pointerId))return;if(ho){Ns.size<2&&(ho=null,Zn=null,Bn());return}let t=Zn;if(Zn=null,zn.style.cursor="",!t||n.type==="pointercancel"){t?.grab&&Bn();return}if(t.move){t.grab&&Bn();return}if(xn)t.hit?(t.hit.p===$t&&ci&&la($t),Si(t.hit.p)):Si(null);else if(t.hit&&t.hit.t<14)la(t.hit.p);else if(!ci&&zn.requestPointerLock)try{zn.requestPointerLock()?.catch?.(()=>{})}catch{}}zn.addEventListener("pointerup",Jp);zn.addEventListener("pointercancel",Jp);document.addEventListener("pointerlockchange",()=>{mt("cross").hidden=!ys(),ys()&&Yi()});function xv(n,t){let e=mr(n,t).wall;if(!e||!$t)return;let i=e.wall,r=e.u-Zn.grab.x,s=e.v-Zn.grab.y,o=Xe.filter(c=>c!==$t&&c.d.wall===i.id).map(c=>c.d.v),a=o.find(c=>Math.abs(c-s)<.07);a!==void 0&&(s=a);let l=fr($t,i,r,s,Xe);l&&(Object.assign($t.d,{wall:i.id,...l}),$t.place(),ze())}zn.addEventListener("wheel",n=>{n.preventDefault(),xn&&$t&&Bh($t.d.w*(n.deltaY<0?1.05:.952))},{passive:!1});function Bh(n){if(!$t)return;let t={...$t.d};$t.d.w=Fs(Math.round(n*100)/100,.4,Fp),(!xr($t)||Math.hypot($t.d.u-t.u,$t.d.v-t.v)>.8)&&($t.d=Object.assign($t.d,t),$t.refresh()),mt("size").value=$t.d.w,Uh(),Bn(),ze()}{let n=mt("joy"),t=mt("knob"),e=null,i=s=>{let o=n.getBoundingClientRect(),a=o.width/2,l=(s.clientX-o.left-a)/a,c=(s.clientY-o.top-a)/a,u=Math.hypot(l,c);u>1&&(l/=u,c/=u),ms.x=Math.abs(l)<.12?0:l,ms.y=Math.abs(c)<.12?0:-c,t.style.transform=`translate(${l*a*.6}px,${c*a*.6}px)`};n.addEventListener("pointerdown",s=>{e=s.pointerId;try{n.setPointerCapture(e)}catch{}i(s),s.preventDefault()}),n.addEventListener("pointermove",s=>{s.pointerId===e&&i(s)});let r=s=>{s.pointerId===e&&(e=null,ms.x=ms.y=0,t.style.transform="")};n.addEventListener("pointerup",r),n.addEventListener("pointercancel",r),ci&&document.body.classList.add("touch")}addEventListener("keydown",n=>{if(!xs){if(n.target.closest?.("input,textarea,select")){n.key==="Escape"&&n.target.blur();return}if(!(n.ctrlKey||n.metaKey||n.altKey))if(/^(Key[WASD]|Arrow|Shift)/.test(n.code)){if(xn&&$t&&n.shiftKey&&n.code.startsWith("Arrow")){wv(n.code),n.preventDefault();return}ws.add(n.code),n.code.startsWith("Arrow")&&n.preventDefault()}else if(n.code==="Space"){let t=n.target.closest?.("button,a,[role=button]"),e=!1;try{e=!!t?.matches(":focus-visible")}catch{}if(e||!mt("big").hidden||!mt("note").hidden||!mt("book").hidden)return;n.preventDefault(),t?.blur?.(),n.repeat||sc()}else n.code==="KeyF"?Wp():n.code==="KeyV"&&!n.repeat?rc(!wr):n.code==="KeyG"?mt("drawer").hidden?mt("read").hidden||mt("read").click():Hh():n.code==="KeyT"?ii&&(n.preventDefault(),ha.show(!0)):n.code==="KeyM"?yo(mt("big").hidden):n.code==="KeyE"?gr(!xn):n.key==="Escape"?$t?Si(null):ui():(n.key==="Delete"||n.key==="Backspace")&&xn&&$t&&Fh($t)}});addEventListener("keyup",n=>ws.delete(n.code));addEventListener("blur",()=>ws.clear());function wv(n){let e=fr($t,ti($t.d.wall),$t.d.u+(n==="ArrowRight"?.05:n==="ArrowLeft"?-.05:0),$t.d.v+(n==="ArrowUp"?.05:n==="ArrowDown"?-.05:0),Xe);e&&(Object.assign($t.d,e),$t.place(),Bn(),ze())}addEventListener("dragover",n=>{n.preventDefault()});addEventListener("drop",n=>{if(n.preventDefault(),!n.dataTransfer.files.length)return;let t=mr(n.clientX,n.clientY);nc(n.dataTransfer.files,t.hit&&!t.hit.p.d.img?t.hit.p:null,t.wall)});addEventListener("paste",n=>{if(n.target.closest?.("input,textarea"))return;let t=[...n.clipboardData?.files||[]];t.length&&nc(t,$t&&!$t.d.img?$t:null)});var zp=0;function en(n,t=4200,e,i){let r=mt("toast");if(r.replaceChildren(n),e){let s=document.createElement("button");s.textContent=e,s.onclick=()=>{r.hidden=!0,i()},r.append(s)}r.hidden=!1,clearTimeout(zp),zp=setTimeout(()=>{r.hidden=!0},t)}function Yi(){mt("hint").hidden=!0}function ui(){mt("big").hidden=!0,mt("menu").hidden=!0,mt("look").hidden=!0,mt("setBtn").setAttribute("aria-expanded","false"),mt("fileBtn").setAttribute("aria-expanded","false")}function gr(n){n===xn||n&&!Oi||(xn=n,n&&xa(),n&&ys()&&document.exitPointerLock(),document.body.classList.toggle("edit",n),mt("editBtn").textContent=n?"Готово":"Расставить портреты",mt("editBtn").setAttribute("aria-pressed",n),mt("addBtn").hidden=!n,n?(Yi(),nm.includes(Ye(yt.x,yt.z,yt.lv))&&ic("hall"),Xe.length||en("Стены пустые. Нажмите «Добавить» и выберите картинки.")):Si(null),ze())}function Uh(){$t&&(mt("sizeOut").textContent=`${Math.round($t.w*100)} × ${Math.round($t.h*100)} см`)}function Si(n){$t&&($t.sel.visible=!1);let t=$t;$t=n,mt("panel").hidden=!n,document.body.classList.toggle("has-sel",!!n),n&&(n.sel.visible=!0,mt("pTitle").value=n.d.title,mt("pSub").value=n.d.sub,mt("size").value=n.d.w,Uh(),Nh()),(!!t!=!!n||n)&&ua(),ze()}function Nh(){let n=$t;mt("pick").textContent=n.d.img?"Заменить картинку":"Выбрать картинку",mt("pick").classList.toggle("main",!n.d.img),mt("arRow").hidden=!n.d.img;for(let e of mt("frames").children)e.setAttribute("aria-checked",e.dataset.id===n.d.frame);for(let e of mt("ratios").children)e.setAttribute("aria-checked",e.dataset.id===n.d.ar);let t=n.cropped;mt("shiftRow").hidden=!t,mt("shiftL").textContent=t==="x"?"Кадр левее или правее":"Кадр выше или ниже",mt("shift").value=n.d.shift}for(let n of hs){let t=document.createElement("button");t.type="button",t.dataset.id=n.id,t.setAttribute("role","radio"),t.title=n.name,t.setAttribute("aria-label",n.name),t.innerHTML=`<i style="background:${n.sw}"></i>`,t.onclick=()=>{let e=$t.d.frame;$t.d.frame=n.id,xr($t)||($t.d.frame=e,$t.refresh(),en("С этой рамой портрет здесь не помещается.")),Nh(),Bn(),ze()},mt("frames").append(t)}for(let n of mt("ratios").children)n.onclick=()=>{let t=$t.d.ar;$t.d.ar=n.dataset.id,xr($t)||($t.d.ar=t,$t.refresh(),en("Так портрет здесь не помещается. Уменьшите его.")),Uh(),Nh(),Bn(),ze()};mt("pTitle").oninput=n=>{$t.d.title=n.target.value.slice(0,60),$t.refresh(),Bn(),ze()};mt("pSub").oninput=n=>{$t.d.sub=n.target.value.slice(0,80),$t.refresh(),Bn(),ze()};mt("size").oninput=n=>Bh(+n.target.value);mt("shift").oninput=n=>{$t.d.shift=+n.target.value,$t.refresh(),Bn(),ze()};var Kp=null,Oh=n=>{Kp=n,mt("file").value="",mt("file").multiple=!n,mt("file").click()};mt("pick").onclick=()=>Oh($t);mt("addBtn").onclick=()=>Oh(null);mt("file").onchange=n=>nc(n.target.files,Kp);mt("done").onclick=()=>Si(null);function Fh(n){let t={...n.d},e=n.src;Kl(n),Bn(),en("Портрет убран.",6e3,"Вернуть",()=>{let i=ks(t);e&&i.setImage(e),xr(i),gr(!0),Si(i),Bn()})}mt("del").onclick=()=>Fh($t);mt("editBtn").onclick=()=>gr(!xn);mt("sit").onclick=Wp;mt("cam").onclick=()=>{Yi(),rc(!wr)};rc(wr);mt("jump").onpointerdown=n=>{n.preventDefault(),sc()};mt("jump").onclick=n=>{n.detail||sc()};function $p(){mt("lx").value=bi.x,mt("ly").value=bi.y,mt("lf").checked=bi.flip,mt("lxo").textContent=Math.round(bi.x*100)+"%",mt("lyo").textContent=Math.round(bi.y*100)+"%"}function oc(n){Object.assign(bi,n),$p();try{localStorage.setItem("hoichikov4_dom_look",JSON.stringify(bi))}catch{}}mt("lx").oninput=n=>oc({x:+n.target.value});mt("ly").oninput=n=>oc({y:+n.target.value});mt("lf").onchange=n=>oc({flip:n.target.checked});mt("lr").onclick=()=>oc(Yp);$p();mt("setBtn").onclick=()=>{let n=!mt("look").hidden;ui(),mt("look").hidden=n,mt("setBtn").setAttribute("aria-expanded",!n)};mt("fileBtn").onclick=()=>{let n=mt("menu"),t=n.hidden;ui(),n.hidden=!t,mt("fileBtn").setAttribute("aria-expanded",!n.hidden)};mt("mSave").onclick=()=>{ui();let n={format:"hoichikov4-dom",version:1,items:Xe.map(i=>({...i.d,image:i.d.img?ma.get(i.d.id):void 0}))},t=document.createElement("a"),e=URL.createObjectURL(new Blob([JSON.stringify(n)],{type:"application/json"}));t.href=e,t.download="dom-portrety.json",document.body.append(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(e),2e4)};mt("mOpen").onclick=()=>{ui(),mt("json").value="",mt("json").click()};mt("json").onchange=async n=>{let t=n.target.files[0];if(t)try{let e=JSON.parse(await t.text());if(!/^hoichikov4-dom(-add)?$/.test(e?.format)||!Array.isArray(e.items))throw 0;e.add=e.format.endsWith("-add");let i=kh();if(e.add){let r=await tc(e.items.slice(0,120),s=>s.image,!0);return en(r?`Добавлено картин: ${r}. Прежние на своих местах.`+(ii?" Нажмите «Сохранить на сайте».":""):"Эти картины уже висят.",9e3,r?"Убрать новые":"",()=>Ql(i))}await tc(e.items.slice(0,120),r=>r.image),en("Расстановка открыта.",7e3,"Вернуть прежнюю",()=>Ql(i))}catch{en("Файл не подошёл. Нужен файл, который сохранила эта страница.")}};mt("mReset").onclick=async()=>{if(ii)return ui(),ac();ui();let n=kh();jp(),en("Развеска как в начале.",7e3,"Вернуть портреты",()=>Ql(n))};mt("mClear").onclick=()=>{ui();let n=kh();mo(),Bn(),en("Стены пустые.",7e3,"Вернуть портреты",()=>Ql(n))};var jp=()=>{let n=mt("preset"),t=n?JSON.parse(n.textContent):xh();if(n)return tc(t,e=>e.image);mo(),t.forEach(e=>ks({...e,id:uo()})),Bn()},kh=()=>Xe.map(n=>({d:{...n.d},src:n.src}));function mo(){for(Si(null);Xe.length;)Kl(Xe[0])}function Ql(n){mo();for(let{d:t,src:e}of n){let i=ks(t);e&&(i.setImage(e),i.refresh())}Bn()}async function tc(n,t,e=!1){let i=[];for(let s of n){let o=Gp(s);if(!o||e&&Xe.some(c=>c.d.wall===o.wall&&c.d.title===o.title&&c.d.img))continue;let a=null,l=o.img&&await t(s);if(typeof l=="string"&&/^data:image\/(jpeg|png|webp);base64,/.test(l))try{a=ya(await ec(l),kp(o))}catch{}o.img=!!a,o.k=a?uo():void 0,i.push({d:o,c:a,s:l})}let r=[];e||mo();for(let{d:s,c:o,s:a}of i){let l=ks(s);r.push(l),o&&(l.setImage(o),Op(s.id,a.length<16e5?a:o.toDataURL("image/jpeg",.9))),l.refresh()}for(let s of e?r:Xe)xr(s);return(r.length||!e)&&Bn(),r.length}async function ac(){let n=null;try{n=await Auth.rpc("dom_get",{p_token:Auth.token})}catch{return en("Портреты не загрузились. Проверьте интернет и обновите страницу.",8e3),!1}mo(),bh=n?.rev||0,Jl.clear();let t=n?n.items:Oi?xh():[];for(let e of t){let i=Gp(e);if(!i||!Oi&&!i.img)continue;let r=ks(i);i.img&&(Jl.add(i.k),Auth.rpc("dom_image",{p_token:Auth.token,p_key:i.k}).then(async s=>{if(!/^data:image\/(jpeg|png|webp);base64,/.test(s||""))return;let o=ya(await ec(s),kp(i));ma.set(i.id,s),r.d.k===i.k&&Xe.includes(r)&&(r.setImage(o),r.refresh(),ze())}).catch(()=>{}))}for(let e of Xe)xr(e);return pa=!1,mt("pubBtn").hidden=!0,ze(),!0}async function Qp(){let n=mt("pubBtn");n.disabled=!0,n.textContent="Сохраняю…";try{for(let i of Xe)if(i.d.img&&!Jl.has(i.d.k)){let r=ma.get(i.d.id);for(let s=1280;r&&r.length>11e5&&s>500;s-=200)r=ya(i.src,s).toDataURL("image/jpeg",.84);await Auth.rpc("dom_image_put",{p_token:Auth.token,p_key:i.d.k,p_data:r}),Jl.add(i.d.k)}let t=Xe.map(({d:i})=>({wall:i.wall,u:i.u,v:i.v,w:i.w,ar:i.ar,frame:i.frame,title:i.title,sub:i.sub,shift:i.shift,ph:i.ph,img:i.img,k:i.img?i.k:void 0,fr:i.img?i.fr:void 0})),e=await Auth.rpc("dom_save",{p_token:Auth.token,p_items:t,p_rev:bh});e.conflict?en("На сайте уже новая расстановка с другого устройства.",12e3,"Загрузить её",ac):(bh=e.rev,pa=!1,n.hidden=!0,en("Сохранено. Теперь это видят все, кто заходит в дом."))}catch(t){en("Не сохранилось: "+String(t.message||t).slice(0,120),8e3)}n.disabled=!1,n.textContent="Сохранить на сайте"}mt("pubBtn").onclick=Qp;function Pp(){Oi=!!(window.Auth&&Auth.isAdmin),mt("editBtn").hidden=mt("fileBtn").hidden=!Oi,Oi||(gr(!1),ui())}ii&&(mt("home").hidden=mt("home2").hidden=mt("talkBtn").hidden=!1,mt("editBtn").hidden=mt("fileBtn").hidden=!0,mt("mReset").textContent="Вернуть как на сайте",addEventListener("beforeunload",n=>{pa&&Oi&&n.preventDefault()}));var gv="http://www.w3.org/2000/svg",cn=(n,t,e,i)=>{let r=document.createElementNS(gv,n);for(let s in t)r.setAttribute(s,t[s]);return i&&(r.textContent=i),e?.append(r),r},vv="-58 -19.8 116 35.6",_v="-58 -32.500 116 35.6",vh=64,bv="-75 -75 150 152",Av={stairs:"Лестница",cab:"Зал заседаний",oval:"Овальный кабинет",mhall:"Музей Автора",mtv:"Мистер Т",uoval:"Жёлтая гостиная",hall:"Парадный холл"};function tm(n,t){let e=(c,u,f)=>{c.dataset.room=u,c.setAttribute("tabindex",0),c.setAttribute("role","button"),c.setAttribute("aria-label",f);let d=()=>{yo(!1),ic(u)};c.onclick=p=>{p.stopPropagation(),d()},c.onkeydown=p=>{(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),d())}},i=(c,u,f,d,p)=>{let x=f.split(" "),g=cn("text",{x:c,y:u-(x.length-1)*d*.55,"font-size":d},p);x.forEach((m,y)=>cn("tspan",{x:c,dy:y?d*1.1:0},g,m))};e(cn("rect",{x:-75,y:-75,width:150,height:152,class:"land"},n),"yard","Двор");let r=cn("g",{class:"deco"},n);for(let[c,u,f,d]of[[-2.8,15,5.6,59],[-62.5,15.6,125,3.4],[-62.5,-26,3,42],[59.5,-26,3,42],[-62.5,-28,125,3],[-1.5,-45,3,17],[-41.5,-33,3,5],[-26,37,52,2],[25,31,14,14],[-38.5,31.5,13,13]])cn("rect",{x:c,y:u,width:f,height:d},r);cn("circle",{cx:0,cy:50,r:9.5},r),cn("rect",{x:-72,y:-72,width:144,height:146,class:"fence"},r);let s=cn("g",{class:"wet"},n);cn("ellipse",{cx:34,cy:-47,rx:13,ry:8.5},s);for(let[c,u,f]of[[0,50,4.6],[-11.5,26,2.7],[11.5,26,2.7]])cn("circle",{cx:c,cy:u,r:f},s);if(cn("rect",{x:-51.9,y:-55.8,width:23.8,height:23.8,class:"maze"},n),cn("circle",{cx:0,cy:-48,r:4.3,class:"maze"},n),t){for(let[c,u,f]of[["gate",0,70],["maze",-40,-44],["pond",34,-47],["rotunda",0,-56]]){let d=cn("g",{class:"spot"},n);e(d,c,Bl[c].name),cn("rect",{x:u-13,y:f-5,width:26,height:10,class:"hit"},d),i(u,f+1,Bl[c].name,6,d)}cn("g",{class:"only-land"},n)}let o=[0,1,-1].map(c=>{let u=cn("g",{},n);cn("path",{d:c<0?"M-40-18.5H-34V-31.500H25V-18.5H40V-15H30.5V-2.5H-30.5V-15H-40z":"M-56.5-18.500H-30.5V-8.5H-15.5V-17.5H-6.1V-8.5H6.1V-17.5H15.5V-8.5H30.5V-18.500H56.5V8.5H-56.5z",class:"body"},u);for(let f in Qn){let d=Qn[f];if(d.both?c<0&&f==="stairs":(d.lv||0)!==c)continue;let[p,x]=c<0&&d.both?[-18,-8.6]:[d.z0,d.z1],g=d.a?cn("ellipse",{cx:d.cx,cy:d.cz,rx:d.a,ry:d.b},u):f==="balcony"?cn("rect",{x:-5.4,y:8.6,width:10.8,height:2.3},u):cn("rect",{x:d.x0,y:p,width:d.x1-d.x0,height:x-p},u);e(g,f,d.name),t&&f!=="balcony"?i(d.a?d.cx:(d.x0+d.x1)/2,(d.a?d.cz:(p+x)/2)+.6,Av[f]||d.name,1.75,u):t&&i(0,10.3,"Балкон",1.6,u)}return u}),a=cn("g",{class:"ppl"},n),l=cn("path",{d:"M0-3L2.1 2.1L0 1L-2.1 2.1z",class:"dot"},n);return{svg:n,fl:o,ppl:a,dot:l,view(c){this.v=c,n.setAttribute("viewBox",c==="land"?bv:t?c<0?_v:vv:`${Fs(yt.x-vh/2,-58,58-vh).toFixed(1)} ${c<0?-32.5:-19.8} ${vh} 35.6`),[0,1,-1].forEach((u,f)=>{o[f].style.display=u===(c==="land"?0:c)?"":"none"}),n.classList.toggle("island",c==="land")}}}var Zl=tm(mt("plan"),!1),oa=tm(mt("bigPlan"),!0),Sv=0;function em(n){Sv=n,oa.view(n);for(let t of mt("tabs").children)t.setAttribute("aria-pressed",t.dataset.v===String(n));ze()}for(let n of mt("tabs").children)n.onclick=()=>em(n.dataset.v==="land"?"land":+n.dataset.v);function yo(n){if(n&&(mt("big").hidden=!1,ui(),ys()&&document.exitPointerLock(),em(Ye(yt.x,yt.z,yt.lv)==="yard"?"land":yt.lv)),mt("big").hidden=!n,n){let t=mt("bigBox");t.scrollLeft=(yt.x+58)/116*t.scrollWidth-t.clientWidth/2}}mt("mapBtn").onclick=()=>yo(!0);mt("bigX").onclick=()=>yo(!1);mt("big").onclick=n=>{n.target===mt("big")&&yo(!1)};mt("enter").onclick=()=>ic("hall");var Ip="",Th=null;function Mv(){let n=Ye(yt.x,yt.z,yt.lv);if(n!==Ip){Ip=n,mt("where").textContent=n==="yard"?eh.name:Qn[n].name;for(let s of document.querySelectorAll("#plan [data-room], #bigPlan [data-room]"))s.classList.toggle("on",s.dataset.room===n);n!=="yard"&&Yi()}Zl.view(n==="yard"&&Math.max(Math.abs(yt.x)/58,yt.z/15,-yt.z/19)>1?"land":yt.lv);for(let s of mt("big").hidden?[Zl]:[Zl,oa]){let o=s.v==="land"?2.3:1;s.dot.setAttribute("transform",`translate(${Fs(yt.x,-73,73)} ${Fs(yt.z,-73,75)}) scale(${s===oa?o*.6:o}) rotate(${-yt.yaw*180/Math.PI})`),s.dot.style.display=s===oa&&s.v!=="land"&&(s.v!==yt.lv||n==="yard")?"none":"";let a=s.ppl;for(;a.childNodes.length>Rn.size;)a.lastChild.remove();for(;a.childNodes.length<Rn.size;)cn("circle",{},a);let l=0;for(let c of Rn.values()){let u=a.childNodes[l++];u.setAttribute("cx",c.x.toFixed(1)),u.setAttribute("cy",c.z.toFixed(1)),u.setAttribute("r",o*.9),u.style.display=s.v==="land"||c.lv===s.v?"":"none"}}let t=!xn&&mr(fs/2,ds/2).hit,e=t&&t.t<5.5&&(t.p.d.title||t.p.d.sub||!t.p.d.img)?t.p:null;e!==Th&&(Th=e,mt("cap").hidden=!e,e&&(mt("capT").textContent=e.d.title||(e.d.img?"":"Пустая рама"),mt("capS").textContent=e.d.sub,mt("hang").hidden=e.d.img||!Oi));let i=hn?null:Dh();if(i!==Mp||Tp!==hn){Mp=i,Tp=hn;let s=mt("sit");s.hidden=!(i||hn),s.textContent=hn?"Встать":"Сесть"}mt("read").hidden=xn||n!=="book"||Math.hypot(yt.x-jo.x,yt.z-jo.z-.4)>2.1||!mt("book").hidden;let r=xn?null:uh.find(s=>s.room===n&&Math.hypot(yt.x-s.x,yt.z-s.z)<1.5);mt("lift").hidden=!r,r&&(mt("lift").textContent=r.text),mt("drawer").hidden=!ii||xn||n!=="oval"||Math.hypot(yt.x-hh.x,yt.z-hh.z)>1.35}mt("hang").onclick=()=>{let n=Th;n&&(gr(!0),Si(n),Oh(n))};var xs=!1;ii&&(window.Site||(window.Site={toast:n=>en(n)}));function Eh(n){n!==xs&&(xs=n,mt("gate").hidden=!n,document.body.classList.toggle("gated",n),n?(ws.clear(),ms.x=ms.y=0,mt("note").hidden=mt("book").hidden=!0,lc()):(Os=0,ze()))}mt("gIn").onclick=()=>window.Auth?Auth.openLogin("login"):location.reload();mt("gNew").onclick=()=>window.Auth?Auth.openLogin("register"):location.reload();var nm=["yard","balcony","terw","tere"],Rn=new Map,Tv=(n,t)=>{let e=Ye(n.x,n.z,n.lv);return nm.includes(e)?t.includes("front")||t.includes("rear"):t.includes(lh(e))},Ev=n=>{for(let t of Rn.values())if(t.p===1&&t.lv===n.lv&&Math.hypot(t.tx-n.x,t.tz-n.z)<.3)return!0;return!1},_h=!0,Gh=!1,ha=mp(mt,{touch:ci,near:()=>Rn.size,unlock:()=>{ws.clear(),ys()&&document.exitPointerLock(),ui(),Yi()},bubble:(n,t)=>{let e=Rn.get(n);e&&fp(e,t,ze)}});mt("lift").onclick=()=>{let n=Ye(yt.x,yt.z,yt.lv),t=uh.find(e=>e.room===n);t&&Ih(t.to[0],t.to[1],t.to[2],0,t.to[3])};var im=Gl(mt);mt("read").onclick=()=>{ws.clear(),ys()&&document.exitPointerLock(),ui(),im.open(),ze()};var Os=0,sm=0,sa=!1,rm=Date.now(),fo="",Lp=0;for(let n of["pointerdown","keydown","pointermove"])addEventListener(n,()=>{rm=Date.now()},{passive:!0});function Ch(n){let t=Rn.get(n);t&&(hi.remove(t.g),t.dispose(),Rn.delete(n),ze())}function lc(){Gh=!1;for(let n of[...Rn.keys()])Ch(n);if(om(),!!fo){fo="";try{fetch(Auth.SUPABASE_URL+"/rest/v1/rpc/dom_leave",{method:"POST",keepalive:!0,headers:{apikey:Auth.SUPABASE_KEY,"Content-Type":"application/json"},body:JSON.stringify({p_token:Auth.token})}).catch(()=>{})}catch{}}}function om(){let n=Rn.size;mt("who").hidden=!n,mt("who").textContent="Рядом: "+n}async function am(){if(sa||!ii||xs||!window.Auth?.me||document.hidden)return;sa=!0,sm=Date.now();let n=(hn?1:0)+(_h?2*jl:0),t=[yt.x.toFixed(1),yt.z.toFixed(1),yt.yaw.toFixed(1),yt.lv,n].join(),e=t!==fo;fo=t;let i=Date.now();try{let r=await Auth.rpc("dom_tick",{p_token:Auth.token,p_x:+yt.x.toFixed(2),p_z:+yt.z.toFixed(2),p_yaw:+(yt.yaw%(2*Math.PI)).toFixed(2),p_lv:yt.lv,p_pose:n});if(Lp=0,Gh=!0,xs||document.hidden){sa=!1;return}let s=new Set,o=e;for(let a of Array.isArray(r)?r.slice(0,24):[]){if(typeof a.n!="string"||![a.x,a.z,a.r].every(Number.isFinite))continue;let l=a.n.slice(0,24),c=a.l===1||a.l===-1?a.l:0;s.add(l);let u=Rn.get(l);u||(u=dh(l),Object.assign(u,{x:a.x,z:a.z,yaw:a.r,tx:a.x,tz:a.z,tr:a.r,lv:c,k:1,walk:0}),Rn.set(l,u),hi.add(u.g),u.dt=1);let f=Math.hypot(a.x-u.x,a.z-u.z);Math.hypot(a.x-u.tx,a.z-u.tz)>.15&&(o=!0),(f>14||u.lv!==c&&(f>7||u.lv+c<0&&!ta(Ye(a.x,a.z,c))))&&(u.x=a.x,u.z=a.z,u.lv=c,u.gy=void 0),Object.assign(u,{fx:u.x,fz:u.z,fr:u.yaw,tx:a.x,tz:a.z,tr:a.r,p:a.p&1,lt:c,k:0});let d=a.p>>1&7;u.j!==void 0&&d!==u.j&&(u.left=Math.min(3,(d-u.j+8)%8),u.done=!1),u.j=d,u.dt=Fs((i-(u.at||i-1e3))/1e3,.6,3)*1.1,u.at=i}for(let a of[...Rn.keys()])s.has(a)||Ch(a);om(),ze(),Os=Date.now()+(Rn.size?o?1e3:2500:e?4e3:6e3)}catch(r){if(_h&&/Неверное место/.test(r.message||"")){_h=!1,Os=0,sa=!1;return}if(/Войдите/.test(r.message||"")){for(let s of[...Rn.keys()])Ch(s);fo="",Eh(!0)}Os=Date.now()+Math.min(6e4,5e3*2**Lp++)}sa=!1}setInterval(()=>{if(Date.now()-rm>6e5){fo&&lc();return}Date.now()>=Os&&am(),Gh&&!xs&&!document.hidden&&ha.due&&ha.poll()},250);addEventListener("pagehide",()=>{ii&&lc()});document.addEventListener("visibilitychange",()=>{ii&&(document.hidden?lc():Os=0)});function Cv(n){let t=!1;for(let e of Rn.values()){if(e.k>=1&&e.done&&!e.left&&!e.v&&!e.move)continue;e.h??(e.h=0),e.v??(e.v=0),e.k=Math.min(1,e.k+n/e.dt);let i=e.x,r=e.z;e.x=e.fx+(e.tx-e.fx)*e.k,e.z=e.fz+(e.tz-e.fz)*e.k,e.yaw=e.fr+Ph(e.fr,e.tr)*Math.min(1,e.k*2),e.lt!==void 0&&e.lt!==e.lv&&!(e.lv===1&&e.lt===0&&e.k<1&&ao(e.x,e.z)&&!ao(e.tx,e.tz))&&(e.lv>e.lt&&ao(e.tx,e.tz)&&!ta(Ye(e.tx,e.tz,e.lt))&&(e.gy=void 0),e.lv=e.lt);let s=Ui(e.x,e.z,e.lv);e.gy-s>.3&&(e.h+=e.gy-s,e.v||(e.v=-.001)),e.gy=s;let o=e.p?0:ih(e.x,e.z,e.lv,.1);if(e.left&&!e.v&&(e.v=sh(e.x,e.z,e.lv,e.h)?Xp:qp,e.left--),e.v||e.h>o){e.h+=e.v*n-$l*n*n/2,e.v=e.v-$l*n||-.001;let f=rh(Ye(e.x,e.z,e.lv));e.h>f&&e.v>0&&(e.v=-.001)}e.v<=0&&e.h<=o&&(e.v=0,e.h=o-e.h>.002?e.h+(o-e.h)*Math.min(1,n*10):o),e.move=e.h!==o;let a=e.v?Math.max(.01,e.h-o):0,l=Math.hypot(e.x-i,e.z-r),c=e.p&&e.k>=1,u=c&&lo.find(f=>f.lv===e.lv&&Math.hypot(f.x-e.x,f.z-e.z)<.3);e.walk=l>.002?e.walk+l*3.4:0,e.done=e.k>=1,e.g.position.set(e.x,s+e.h,e.z),e.g.rotation.y=e.yaw,Fl(e,c?u?u.h:.5:0,e.walk,a),t=!0}return t}var Dp=0;function Rv(n){if(pr||n-Dp<48||document.hidden)return!1;Dp=n;let t=!1;for(let e of Il)Up.includes(e.zone)&&(e.tick(n/1e3),t=!0);for(let e of Xe)e.d.fr&&e.src&&e.g.visible&&e.frame(n/1e3)&&(t=!0);return t}var po=0,Rh=0,fa="",da=null,zv=dr.drawer.position.z;function Pv(n){let t=dr.drawer,e=zv-po*.3,i=e-t.position.z;return Math.abs(i)<.001?!1:(t.position.z+=pr?i:i*Math.min(1,n*7),po===.08&&Math.abs(i)<.006&&(po=0),!0)}async function Hh(){if(!window.Auth?.isAdmin)return po=.08,ze(),en("Ящик заперт. Ключ есть только у администраторов сайта.");ys()&&document.exitPointerLock();let n;try{n=await Auth.rpc("dom_note_get",{p_token:Auth.token})}catch(t){return en(String(t.message||t).slice(0,120))}po=1,ze(),Rh=n.rev||0,fa=n.body||"",mt("noteT").value=da??fa,mt("noteBy").textContent=n.by?`Последним писал ${n.by}, ${new Date(n.at).toLocaleString("ru-RU",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})}`:"Записка пустая",lm(),mt("note").hidden=!1,ws.clear(),ci||mt("noteT").focus()}var lm=()=>{mt("noteN").textContent=mt("noteT").value.length+" из 4000",mt("noteOk").disabled=mt("noteT").value===fa};function Vh(){let n=mt("noteT").value;da=n!==fa?n:null,mt("note").hidden=!0,po=0,ze(),da!==null&&en("Записка не сохранена. Текст останется в ящике, пока открыта страница.")}mt("noteT").oninput=lm;mt("noteX").onclick=Vh;mt("drawer").onclick=Hh;mt("note").addEventListener("keydown",n=>{n.key==="Escape"&&(n.stopPropagation(),Vh())});mt("noteOk").onclick=async()=>{let n=mt("noteOk"),t=mt("noteT").value;n.disabled=!0;try{let e=await Auth.rpc("dom_note_save",{p_token:Auth.token,p_body:t,p_rev:Rh});if(e.conflict){en("Записку уже переписал другой администратор. Скопируйте свой текст, закройте ящик и откройте его снова.",9e3),da=null,n.disabled=!1;return}Rh=e.rev,fa=t,da=null,Vh(),en("Записка лежит в ящике.")}catch(e){en("Не сохранилось: "+String(e.message||e).slice(0,120),7e3),n.disabled=!1}};addEventListener("resize",ua);zn.addEventListener("webglcontextlost",n=>n.preventDefault());zn.addEventListener("webglcontextrestored",()=>{Ai.shadowMap.needsUpdate=!0,ze()});mt("hint").querySelector("p").textContent=ci?"Джойстик слева: идти. Палец по экрану: смотреть. Кнопка справа: прыжок, человечек слева: вид со стороны. На стулья можно сесть.":"W A S D: идти. Мышь: смотреть. Пробел: прыжок. F: сесть или встать. V: вид со стороны. M: карта. T: чат. Нажмите на портрет, чтобы подойти.";(async()=>{if(ii){if(ua(),requestAnimationFrame(Mh),!window.Auth)return Eh(!0);await Auth.ready,Pp();let t=null;Auth.onChange(e=>{Pp();let i=e?e.username+e.role:"";Eh(!e),t!==i&&(t=i,ha.reset(),e?ac():(mo(),pa=!1,mt("pubBtn").hidden=!0))});return}let n=null;try{n=await aa.get("layout")}catch{}if(Array.isArray(n))for(let t of n){if(!ti(t.wall))continue;let e=ks(t);xr(e),t.img&&aa.get("img:"+t.id).then(async i=>{if(!i)throw 0;ma.set(t.id,i),e.setImage(ya(await ec(i),1280)),e.refresh(),ze()}).catch(()=>{t.img=!1,ze()})}else await jp();ua(),requestAnimationFrame(Mh)})();location.hash==="#test"&&(window.DOM3D={Ray:Yo,drop:Fh,me:yt,list:Xe,scene:hi,cam:un,renderer:Ai,teleport:ic,setEdit:gr,select:Si,focus:la,useFiles:nc,pick:mr,fit:fr,walls:Bi,dirty:ze,get sel(){return $t},load:tc,layout:Np,keys:ws,joy:ms,seats:lo,near:Dh,sit:Vp,stand:xa,look:bi,zones:dr,lamps:Ah,get seat(){return hn},get eye(){return ra},siteLoad:ac,publish:Qp,get canEdit(){return Oi},collide:hr,others:Rn,net:am,openDrawer:Hh,bigMap:yo,mini:Zl,bigP:oa,groundAt:Ui,roomAt:Ye,get gated(){return xs},jump:sc,topAt:ih,chat:ha,book:im,roomsOf:Qn,levelAt:Ul,get hop(){return We},get back(){return Ni},get third(){return wr},setThird:rc,self:ni,camAt:ps,clear:oh,zoneVis:()=>Object.keys(dr).filter(n=>dr[n].visible),get jumps(){return jl},get noteText(){return mt("noteT").value}});})();
