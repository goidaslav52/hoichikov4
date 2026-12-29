/* Собрано из dom/src. three.js: MIT, threejs.org */
(()=>{var Od=Object.defineProperty;var Fd=(n,t,e)=>t in n?Od(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var Ih=(n,t,e)=>Fd(n,typeof t!="symbol"?t+"":t,e);var zd=0,Lh=1,Bd=2;var Ta=1,kd=2,ui=3,Di=0,hn=1,ln=2,Li=0,Zs=1,Uh=2,Dh=3,Nh=4,Gd=5,ji=100,Vd=101,Hd=102,Oh=103,Fh=104,Wd=200,Xd=201,Yd=202,qd=203,Yl=204,ql=205,Zd=206,$d=207,Jd=208,Kd=209,jd=210,Qd=211,tp=212,ep=213,np=214,ip=0,sp=1,rp=2,Xo=3,op=4,ap=5,lp=6,cp=7,Gc=0,hp=1,up=2,ei=0,fp=1,dp=2,pp=3,mp=4,gp=5,_p=6,xp=7;var mf=300,Ks=301,js=302,Zl=303,$l=304,Aa=306,Ir=1e3,_n=1001,Jl=1002,Ke=1003,zh=1004;var gr=1005;var Mn=1006,al=1007;var ts=1008;var Ui=1009,yp=1010,vp=1011,Vc=1012,gf=1013,Ii=1014,Qn=1015,Lr=1016,_f=1017,xf=1018,ns=1020,bp=1021,Yn=1023,Mp=1024,Sp=1025,is=1026,Qs=1027,yf=1028,vf=1029,wp=1030,bf=1031,Mf=1033,ll=33776,cl=33777,hl=33778,ul=33779,Bh=35840,kh=35841,Gh=35842,Vh=35843,Sf=36196,Hh=37492,Wh=37496,Xh=37808,Yh=37809,qh=37810,Zh=37811,$h=37812,Jh=37813,Kh=37814,jh=37815,Qh=37816,tu=37817,eu=37818,nu=37819,iu=37820,su=37821,fl=36492,ru=36494,ou=36495,Tp=36283,au=36284,lu=36285,cu=36286;var Yo=2300,qo=2301,dl=2302,hu=2400,uu=2401,fu=2402;var Ap=3200,Ep=3201,Hc=0,Rp=1,Pi="",He="srgb",Fi="srgb-linear",Wc="display-p3",Ea="display-p3-linear",Zo="linear",we="srgb",$o="rec709",Jo="p3";var ws=7680;var du=519,Cp=512,Pp=513,Ip=514,wf=515,Lp=516,Up=517,Dp=518,Np=519,Kl=35044;var pu="300 es",jl=1035,di=2e3,Ko=2001,Ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var pl=Math.PI/180,Ql=180/Math.PI;function pi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function je(n,t,e){return Math.max(t,Math.min(e,n))}function Op(n,t){return(n%t+t)%t}function ml(n,t,e){return(1-e)*n+e*t}function mu(n){return(n&n-1)===0&&n!==0}function tc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ti(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _e(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var mt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},le=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],_=i[8],v=s[0],g=s[3],m=s[6],A=s[1],y=s[4],T=s[7],O=s[2],I=s[5],U=s[8];return r[0]=o*v+a*A+l*O,r[3]=o*g+a*y+l*I,r[6]=o*m+a*T+l*U,r[1]=c*v+h*A+u*O,r[4]=c*g+h*y+u*I,r[7]=c*m+h*T+u*U,r[2]=f*v+p*A+_*O,r[5]=f*g+p*y+_*I,r[8]=f*m+p*T+_*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,_=e*u+i*f+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=p*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(gl.makeScale(t,e)),this}rotate(t){return this.premultiply(gl.makeRotation(-t)),this}translate(t,e){return this.premultiply(gl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gl=new le;function Tf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function jo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Fp(){let n=jo("canvas");return n.style.display="block",n}var gu={};function Af(n){n in gu||(gu[n]=!0,console.warn(n))}var _u=new le().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),xu=new le().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),go={[Fi]:{transfer:Zo,primaries:$o,toReference:n=>n,fromReference:n=>n},[He]:{transfer:we,primaries:$o,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Ea]:{transfer:Zo,primaries:Jo,toReference:n=>n.applyMatrix3(xu),fromReference:n=>n.applyMatrix3(_u)},[Wc]:{transfer:we,primaries:Jo,toReference:n=>n.convertSRGBToLinear().applyMatrix3(xu),fromReference:n=>n.applyMatrix3(_u).convertLinearToSRGB()}},zp=new Set([Fi,Ea]),xe={enabled:!0,_workingColorSpace:Fi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!zp.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=go[t].toReference,s=go[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return go[n].primaries},getTransfer:function(n){return n===Pi?Zo:go[n].transfer}};function $s(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _l(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ts,Qo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ts===void 0&&(Ts=jo("canvas")),Ts.width=t.width,Ts.height=t.height;let i=Ts.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ts}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$s(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor($s(e[i]/255)*255):e[i]=$s(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bp=0,ta=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=pi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xl(s[o].image)):r.push(xl(s[o]))}else r=xl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function xl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Qo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var kp=0,Sn=class n extends Ni{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=_n,s=_n,r=Mn,o=ts,a=Yn,l=Ui,c=n.DEFAULT_ANISOTROPY,h=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=pi(),this.name="",this.source=new ta(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ir:t.x=t.x-Math.floor(t.x);break;case _n:t.x=t.x<0?0:1;break;case Jl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ir:t.y=t.y-Math.floor(t.y);break;case _n:t.y=t.y<0?0:1;break;case Jl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=mf;Sn.DEFAULT_ANISOTROPY=1;var Ee=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],_=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(_+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,T=(p+1)/2,O=(m+1)/2,I=(h+f)/4,U=(u+v)/4,V=(_+g)/4;return y>T&&y>O?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=I/i,r=U/i):T>O?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=I/s,r=V/s):O<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),i=U/r,s=V/r),this.set(i,s,r,e),this}let A=Math.sqrt((g-_)*(g-_)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(A)<.001&&(A=1),this.x=(g-_)/A,this.y=(u-v)/A,this.z=(f-h)/A,this.w=Math.acos((c+p+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ec=class extends Ni{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},i);let r=new Sn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ta(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends ec{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ea=class extends Sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nc=class extends Sn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Un=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],p=r[o+1],_=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=_,t[e+3]=v;return}if(u!==v||l!==f||c!==p||h!==_){let g=1-a,m=l*f+c*p+h*_+u*v,A=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let O=Math.sqrt(y),I=Math.atan2(O,m*A);g=Math.sin(g*I)/O,a=Math.sin(a*I)/O}let T=a*A;if(l=l*g+f*T,c=c*g+p*T,h=h*g+_*T,u=u*g+v*T,g===1-a){let O=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=O,c*=O,h*=O,u*=O}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],p=r[o+2],_=r[o+3];return t[e]=a*_+h*u+l*p-c*f,t[e+1]=l*_+h*f+c*u-a*p,t[e+2]=c*_+h*p+a*f-l*u,t[e+3]=h*_-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),p=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*_,this._y=c*p*u-f*h*_,this._z=c*h*_+f*p*u,this._w=c*h*u-f*p*_;break;case"YXZ":this._x=f*h*u+c*p*_,this._y=c*p*u-f*h*_,this._z=c*h*_-f*p*u,this._w=c*h*u+f*p*_;break;case"ZXY":this._x=f*h*u-c*p*_,this._y=c*p*u+f*h*_,this._z=c*h*_+f*p*u,this._w=c*h*u-f*p*_;break;case"ZYX":this._x=f*h*u-c*p*_,this._y=c*p*u+f*h*_,this._z=c*h*_-f*p*u,this._w=c*h*u+f*p*_;break;case"YZX":this._x=f*h*u+c*p*_,this._y=c*p*u+f*h*_,this._z=c*h*_-f*p*u,this._w=c*h*u-f*p*_;break;case"XZY":this._x=f*h*u-c*p*_,this._y=c*p*u-f*h*_,this._z=c*h*_+f*p*u,this._w=c*h*u+f*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(je(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return yl.copy(this).projectOnVector(t),this.sub(yl)}reflect(t){return this.sub(yl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yl=new F,yu=new Un,gi=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_o.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_o.copy(i.boundingBox)),_o.applyMatrix4(t.matrixWorld),this.union(_o)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),xo.subVectors(this.max,_r),As.subVectors(t.a,_r),Es.subVectors(t.b,_r),Rs.subVectors(t.c,_r),wi.subVectors(Es,As),Ti.subVectors(Rs,Es),Xi.subVectors(As,Rs);let e=[0,-wi.z,wi.y,0,-Ti.z,Ti.y,0,-Xi.z,Xi.y,wi.z,0,-wi.x,Ti.z,0,-Ti.x,Xi.z,0,-Xi.x,-wi.y,wi.x,0,-Ti.y,Ti.x,0,-Xi.y,Xi.x,0];return!vl(e,As,Es,Rs,xo)||(e=[1,0,0,0,1,0,0,0,1],!vl(e,As,Es,Rs,xo))?!1:(yo.crossVectors(wi,Ti),e=[yo.x,yo.y,yo.z],vl(e,As,Es,Rs,xo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},oi=[new F,new F,new F,new F,new F,new F,new F,new F],Hn=new F,_o=new gi,As=new F,Es=new F,Rs=new F,wi=new F,Ti=new F,Xi=new F,_r=new F,xo=new F,yo=new F,Yi=new F;function vl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Yi.fromArray(n,r);let a=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),l=t.dot(Yi),c=e.dot(Yi),h=i.dot(Yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Gp=new gi,xr=new F,bl=new F,ss=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Gp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(xr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(bl)),this.expandByPoint(xr.copy(t.center).sub(bl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ai=new F,Ml=new F,vo=new F,Ai=new F,Sl=new F,bo=new F,wl=new F,na=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ml.copy(t).add(e).multiplyScalar(.5),vo.copy(e).sub(t).normalize(),Ai.copy(this.origin).sub(Ml);let r=t.distanceTo(e)*.5,o=-this.direction.dot(vo),a=Ai.dot(this.direction),l=-Ai.dot(vo),c=Ai.lengthSq(),h=Math.abs(1-o*o),u,f,p,_;if(h>0)if(u=o*l-a,f=o*a-l,_=r*h,u>=0)if(f>=-_)if(f<=_){let v=1/h;u*=v,f*=v,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-_?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=_?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ml).addScaledVector(vo,f),p}intersectSphere(t,e){ai.subVectors(t.center,this.origin);let i=ai.dot(this.direction),s=ai.dot(ai)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,i,s,r){Sl.subVectors(e,t),bo.subVectors(i,t),wl.crossVectors(Sl,bo);let o=this.direction.dot(wl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ai.subVectors(this.origin,t);let l=a*this.direction.dot(bo.crossVectors(Ai,bo));if(l<0)return null;let c=a*this.direction.dot(Sl.cross(Ai));if(c<0||l+c>o)return null;let h=-a*Ai.dot(wl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,f,p,_,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,p,_,v,g)}set(t,e,i,s,r,o,a,l,c,h,u,f,p,_,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=p,m[7]=_,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Cs.setFromMatrixColumn(t,0).length(),r=1/Cs.setFromMatrixColumn(t,1).length(),o=1/Cs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,_=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+_*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=_+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,_=c*h,v=c*u;e[0]=f+v*a,e[4]=_*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-_,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,_=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=_+p*a,e[1]=p+_*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*u,_=a*h,v=a*u;e[0]=l*h,e[4]=_*c-p,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=p*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,_=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=_*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+_,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*l,p=o*c,_=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=p*u-_,e[2]=_*u-p,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vp,t,Hp)}lookAt(t,e,i){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Ei.crossVectors(i,An),Ei.lengthSq()===0&&(Math.abs(i.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Ei.crossVectors(i,An)),Ei.normalize(),Mo.crossVectors(An,Ei),s[0]=Ei.x,s[4]=Mo.x,s[8]=An.x,s[1]=Ei.y,s[5]=Mo.y,s[9]=An.y,s[2]=Ei.z,s[6]=Mo.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],_=i[2],v=i[6],g=i[10],m=i[14],A=i[3],y=i[7],T=i[11],O=i[15],I=s[0],U=s[4],V=s[8],Z=s[12],b=s[1],P=s[5],at=s[9],ht=s[13],k=s[2],st=s[6],K=s[10],ot=s[14],it=s[3],lt=s[7],St=s[11],_t=s[15];return r[0]=o*I+a*b+l*k+c*it,r[4]=o*U+a*P+l*st+c*lt,r[8]=o*V+a*at+l*K+c*St,r[12]=o*Z+a*ht+l*ot+c*_t,r[1]=h*I+u*b+f*k+p*it,r[5]=h*U+u*P+f*st+p*lt,r[9]=h*V+u*at+f*K+p*St,r[13]=h*Z+u*ht+f*ot+p*_t,r[2]=_*I+v*b+g*k+m*it,r[6]=_*U+v*P+g*st+m*lt,r[10]=_*V+v*at+g*K+m*St,r[14]=_*Z+v*ht+g*ot+m*_t,r[3]=A*I+y*b+T*k+O*it,r[7]=A*U+y*P+T*st+O*lt,r[11]=A*V+y*at+T*K+O*St,r[15]=A*Z+y*ht+T*ot+O*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],_=t[3],v=t[7],g=t[11],m=t[15];return _*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*p-i*l*p)+v*(+e*l*p-e*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+g*(+e*c*u-e*a*p-r*o*u+i*o*p+r*a*h-i*c*h)+m*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],_=t[12],v=t[13],g=t[14],m=t[15],A=u*g*c-v*f*c+v*l*p-a*g*p-u*l*m+a*f*m,y=_*f*c-h*g*c-_*l*p+o*g*p+h*l*m-o*f*m,T=h*v*c-_*u*c+_*a*p-o*v*p-h*a*m+o*u*m,O=_*u*l-h*v*l-_*a*f+o*v*f+h*a*g-o*u*g,I=e*A+i*y+s*T+r*O;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/I;return t[0]=A*U,t[1]=(v*f*r-u*g*r-v*s*p+i*g*p+u*s*m-i*f*m)*U,t[2]=(a*g*r-v*l*r+v*s*c-i*g*c-a*s*m+i*l*m)*U,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*p-i*l*p)*U,t[4]=y*U,t[5]=(h*g*r-_*f*r+_*s*p-e*g*p-h*s*m+e*f*m)*U,t[6]=(_*l*r-o*g*r-_*s*c+e*g*c+o*s*m-e*l*m)*U,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*p+e*l*p)*U,t[8]=T*U,t[9]=(_*u*r-h*v*r-_*i*p+e*v*p+h*i*m-e*u*m)*U,t[10]=(o*v*r-_*a*r+_*i*c-e*v*c-o*i*m+e*a*m)*U,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*p-e*a*p)*U,t[12]=O*U,t[13]=(h*v*s-_*u*s+_*i*f-e*v*f-h*i*g+e*u*g)*U,t[14]=(_*a*s-o*v*s-_*i*l+e*v*l+o*i*g-e*a*g)*U,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*U,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,_=r*u,v=o*h,g=o*u,m=a*u,A=l*c,y=l*h,T=l*u,O=i.x,I=i.y,U=i.z;return s[0]=(1-(v+m))*O,s[1]=(p+T)*O,s[2]=(_-y)*O,s[3]=0,s[4]=(p-T)*I,s[5]=(1-(f+m))*I,s[6]=(g+A)*I,s[7]=0,s[8]=(_+y)*U,s[9]=(g-A)*U,s[10]=(1-(f+v))*U,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Cs.set(s[0],s[1],s[2]).length(),o=Cs.set(s[4],s[5],s[6]).length(),a=Cs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Wn.copy(this);let c=1/r,h=1/o,u=1/a;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,e.setFromRotationMatrix(Wn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=di){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),p,_;if(a===di)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ko)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=di){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),f=(e+t)*c,p=(i+s)*h,_,v;if(a===di)_=(o+r)*u,v=-2*u;else if(a===Ko)_=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Cs=new F,Wn=new fe,Vp=new F(0,0,0),Hp=new F(1,1,1),Ei=new F,Mo=new F,An=new F,vu=new fe,bu=new Un,wn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return vu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bu.setFromEuler(this),this.setFromQuaternion(bu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wp=0,Mu=new F,Ps=new Un,li=new fe,So=new F,yr=new F,Xp=new F,Yp=new Un,Su=new F(1,0,0),wu=new F(0,1,0),Tu=new F(0,0,1),qp={type:"added"},Zp={type:"removed"},Tl={type:"childadded",child:null},Al={type:"childremoved",child:null},fn=class n extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new wn,i=new Un,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new le}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(Su,t)}rotateY(t){return this.rotateOnAxis(wu,t)}rotateZ(t){return this.rotateOnAxis(Tu,t)}translateOnAxis(t,e){return Mu.copy(t).applyQuaternion(this.quaternion),this.position.add(Mu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Su,t)}translateY(t){return this.translateOnAxis(wu,t)}translateZ(t){return this.translateOnAxis(Tu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?So.copy(t):So.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(yr,So,this.up):li.lookAt(So,yr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(li),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(qp),Tl.child=t,this.dispatchEvent(Tl),Tl.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zp),Al.child=t,this.dispatchEvent(Al),Al.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,t,Xp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,Yp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),_=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};fn.DEFAULT_UP=new F(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new F,ci=new F,El=new F,hi=new F,Is=new F,Ls=new F,Au=new F,Rl=new F,Cl=new F,Pl=new F,es=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Xn.subVectors(t,e),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Xn.subVectors(s,e),ci.subVectors(i,e),El.subVectors(t,e);let o=Xn.dot(Xn),a=Xn.dot(ci),l=Xn.dot(El),c=ci.dot(ci),h=ci.dot(El),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,_=(o*h-a*l)*f;return r.set(1-p-_,_,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(o,hi.y),l.addScaledVector(a,hi.z),l)}static isFrontFacing(t,e,i,s){return Xn.subVectors(i,e),ci.subVectors(t,e),Xn.cross(ci).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Xn.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Is.subVectors(s,i),Ls.subVectors(r,i),Rl.subVectors(t,i);let l=Is.dot(Rl),c=Ls.dot(Rl);if(l<=0&&c<=0)return e.copy(i);Cl.subVectors(t,s);let h=Is.dot(Cl),u=Ls.dot(Cl);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Is,o);Pl.subVectors(t,r);let p=Is.dot(Pl),_=Ls.dot(Pl);if(_>=0&&p<=_)return e.copy(r);let v=p*c-l*_;if(v<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(i).addScaledVector(Ls,a);let g=h*_-p*u;if(g<=0&&u-h>=0&&p-_>=0)return Au.subVectors(r,s),a=(u-h)/(u-h+(p-_)),e.copy(s).addScaledVector(Au,a);let m=1/(g+v+f);return o=v*m,a=f*m,e.copy(i).addScaledVector(Is,o).addScaledVector(Ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},wo={h:0,s:0,l:0};function Il(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ce=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=xe.workingColorSpace){if(t=Op(t,1),e=je(e,0,1),i=je(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Il(o,r,t+1/3),this.g=Il(o,r,t),this.b=Il(o,r,t-1/3)}return xe.toWorkingColorSpace(this,s),this}setStyle(t,e=He){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let i=Ef[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}copyLinearToSRGB(t){return this.r=_l(t.r),this.g=_l(t.g),this.b=_l(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return xe.fromWorkingColorSpace(on.copy(this),t),Math.round(je(on.r*255,0,255))*65536+Math.round(je(on.g*255,0,255))*256+Math.round(je(on.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.fromWorkingColorSpace(on.copy(this),e);let i=on.r,s=on.g,r=on.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.fromWorkingColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=He){xe.fromWorkingColorSpace(on.copy(this),t);let e=on.r,i=on.g,s=on.b;return t!==He?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(wo);let i=ml(Ri.h,wo.h,e),s=ml(Ri.s,wo.s,e),r=ml(Ri.l,wo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new ce;ce.NAMES=Ef;var $p=0,_i=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=Zs,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yl,this.blendDst=ql,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=Xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(i.blending=this.blending),this.side!==Di&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Yl&&(i.blendSrc=this.blendSrc),this.blendDst!==ql&&(i.blendDst=this.blendDst),this.blendEquation!==ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==du&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},$e=class extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ve=new F,To=new mt,un=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Kl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Af("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)To.fromBufferAttribute(this,e),To.applyMatrix3(t),this.setXY(e,To.x,To.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ti(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_e(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ti(e,this.array)),e}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ti(e,this.array)),e}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ti(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ti(e,this.array)),e}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),s=_e(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),s=_e(s,this.array),r=_e(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Kl&&(t.usage=this.usage),t}};var ia=class extends un{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var sa=class extends un{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ue=class extends un{constructor(t,e,i){super(new Float32Array(t),e,i)}},Jp=0,Ln=new fe,Ll=new fn,Us=new F,En=new gi,vr=new gi,Ze=new F,Le=class n extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tf(t)?sa:ia)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new le().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,i){return Ln.makeTranslation(t,e,i),this.applyMatrix4(Ln),this}scale(t,e,i){return Ln.makeScale(t,e,i),this.applyMatrix4(Ln),this}lookAt(t){return Ll.lookAt(t),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ue(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(En.min,vr.min),En.expandByPoint(Ze),Ze.addVectors(En.max,vr.max),En.expandByPoint(Ze)):(En.expandByPoint(vr.min),En.expandByPoint(vr.max))}En.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ze.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ze.fromBufferAttribute(a,c),l&&(Us.fromBufferAttribute(t,c),Ze.add(Us)),s=Math.max(s,i.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let V=0;V<i.count;V++)a[V]=new F,l[V]=new F;let c=new F,h=new F,u=new F,f=new mt,p=new mt,_=new mt,v=new F,g=new F;function m(V,Z,b){c.fromBufferAttribute(i,V),h.fromBufferAttribute(i,Z),u.fromBufferAttribute(i,b),f.fromBufferAttribute(r,V),p.fromBufferAttribute(r,Z),_.fromBufferAttribute(r,b),h.sub(c),u.sub(c),p.sub(f),_.sub(f);let P=1/(p.x*_.y-_.x*p.y);isFinite(P)&&(v.copy(h).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(P),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(P),a[V].add(v),a[Z].add(v),a[b].add(v),l[V].add(g),l[Z].add(g),l[b].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let V=0,Z=A.length;V<Z;++V){let b=A[V],P=b.start,at=b.count;for(let ht=P,k=P+at;ht<k;ht+=3)m(t.getX(ht+0),t.getX(ht+1),t.getX(ht+2))}let y=new F,T=new F,O=new F,I=new F;function U(V){O.fromBufferAttribute(s,V),I.copy(O);let Z=a[V];y.copy(Z),y.sub(O.multiplyScalar(O.dot(Z))).normalize(),T.crossVectors(I,Z);let P=T.dot(l[V])<0?-1:1;o.setXYZW(V,y.x,y.y,y.z,P)}for(let V=0,Z=A.length;V<Z;++V){let b=A[V],P=b.start,at=b.count;for(let ht=P,k=P+at;ht<k;ht+=3)U(t.getX(ht+0)),U(t.getX(ht+1)),U(t.getX(ht+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let f=0,p=t.count;f<p;f+=3){let _=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,_=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let m=0;m<h;m++)f[_++]=c[p++]}return new un(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Eu=new fe,qi=new na,Ao=new ss,Ru=new F,Ds=new F,Ns=new F,Os=new F,Ul=new F,Eo=new F,Ro=new mt,Co=new mt,Po=new mt,Cu=new F,Pu=new F,Iu=new F,Io=new F,Lo=new F,ye=class extends fn{constructor(t=new Le,e=new $e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Eo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ul.fromBufferAttribute(u,t),o?Eo.addScaledVector(Ul,h):Eo.addScaledVector(Ul.sub(e),h))}e.add(Eo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ao.copy(i.boundingSphere),Ao.applyMatrix4(r),qi.copy(t.ray).recast(t.near),!(Ao.containsPoint(qi.origin)===!1&&(qi.intersectSphere(Ao,Ru)===null||qi.origin.distanceToSquared(Ru)>(t.far-t.near)**2))&&(Eu.copy(r).invert(),qi.copy(t.ray).applyMatrix4(Eu),!(i.boundingBox!==null&&qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,v=f.length;_<v;_++){let g=f[_],m=o[g.materialIndex],A=Math.max(g.start,p.start),y=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let T=A,O=y;T<O;T+=3){let I=a.getX(T),U=a.getX(T+1),V=a.getX(T+2);s=Uo(this,m,t,i,c,h,u,I,U,V),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let g=_,m=v;g<m;g+=3){let A=a.getX(g),y=a.getX(g+1),T=a.getX(g+2);s=Uo(this,o,t,i,c,h,u,A,y,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,v=f.length;_<v;_++){let g=f[_],m=o[g.materialIndex],A=Math.max(g.start,p.start),y=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let T=A,O=y;T<O;T+=3){let I=T,U=T+1,V=T+2;s=Uo(this,m,t,i,c,h,u,I,U,V),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=_,m=v;g<m;g+=3){let A=g,y=g+1,T=g+2;s=Uo(this,o,t,i,c,h,u,A,y,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Kp(n,t,e,i,s,r,o,a){let l;if(t.side===hn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Di,a),l===null)return null;Lo.copy(a),Lo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Lo);return c<e.near||c>e.far?null:{distance:c,point:Lo.clone(),object:n}}function Uo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Ds),n.getVertexPosition(l,Ns),n.getVertexPosition(c,Os);let h=Kp(n,t,e,i,Ds,Ns,Os,Io);if(h){s&&(Ro.fromBufferAttribute(s,a),Co.fromBufferAttribute(s,l),Po.fromBufferAttribute(s,c),h.uv=es.getInterpolation(Io,Ds,Ns,Os,Ro,Co,Po,new mt)),r&&(Ro.fromBufferAttribute(r,a),Co.fromBufferAttribute(r,l),Po.fromBufferAttribute(r,c),h.uv1=es.getInterpolation(Io,Ds,Ns,Os,Ro,Co,Po,new mt)),o&&(Cu.fromBufferAttribute(o,a),Pu.fromBufferAttribute(o,l),Iu.fromBufferAttribute(o,c),h.normal=es.getInterpolation(Io,Ds,Ns,Os,Cu,Pu,Iu,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new F,materialIndex:0};es.getNormal(Ds,Ns,Os,u.normal),h.face=u}return h}var dn=class n extends Le{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;_("z","y","x",-1,-1,i,e,t,o,r,0),_("z","y","x",1,-1,i,e,-t,o,r,1),_("x","z","y",1,1,t,i,e,s,o,2),_("x","z","y",1,-1,t,i,-e,s,o,3),_("x","y","z",1,-1,t,e,i,s,r,4),_("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function _(v,g,m,A,y,T,O,I,U,V,Z){let b=T/U,P=O/V,at=T/2,ht=O/2,k=I/2,st=U+1,K=V+1,ot=0,it=0,lt=new F;for(let St=0;St<K;St++){let _t=St*P-ht;for(let zt=0;zt<st;zt++){let ee=zt*b-at;lt[v]=ee*A,lt[g]=_t*y,lt[m]=k,c.push(lt.x,lt.y,lt.z),lt[v]=0,lt[g]=0,lt[m]=I>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push(zt/U),u.push(1-St/V),ot+=1}}for(let St=0;St<V;St++)for(let _t=0;_t<U;_t++){let zt=f+_t+st*St,ee=f+_t+st*(St+1),j=f+(_t+1)+st*(St+1),pt=f+(_t+1)+st*St;l.push(zt,ee,pt),l.push(ee,j,pt),it+=6}a.addGroup(p,it,Z),p+=it,f+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function tr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function gn(n){let t={};for(let e=0;e<n.length;e++){let i=tr(n[e]);for(let s in i)t[s]=i[s]}return t}function jp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Rf(n){return n.getRenderTarget()===null?n.outputColorSpace:xe.workingColorSpace}var Qp={clone:tr,merge:gn},tm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ni=class extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tm,this.fragmentShader=em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=tr(t.uniforms),this.uniformsGroups=jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ra=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ci=new F,Lu=new mt,Uu=new mt,an=class extends ra{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ql*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ql*2*Math.atan(Math.tan(pl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,Lu,Uu),e.subVectors(Uu,Lu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Fs=-90,zs=1,ic=class extends fn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Fs,zs,t,e);s.layers=this.layers,this.add(s);let r=new an(Fs,zs,t,e);r.layers=this.layers,this.add(r);let o=new an(Fs,zs,t,e);o.layers=this.layers,this.add(o);let a=new an(Fs,zs,t,e);a.layers=this.layers,this.add(a);let l=new an(Fs,zs,t,e);l.layers=this.layers,this.add(l);let c=new an(Fs,zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ko)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},oa=class extends Sn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ks,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},sc=class extends mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new oa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dn(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:hn,blending:Li});r.uniforms.tEquirect.value=e;let o=new ye(s,r),a=e.minFilter;return e.minFilter===ts&&(e.minFilter=Mn),new ic(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Dl=new F,nm=new F,im=new le,fi=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Dl.subVectors(i,e).cross(nm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Dl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||im.getNormalMatrix(t),s=this.coplanarPoint(Dl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zi=new ss,Do=new F,Dr=class{constructor(t=new fi,e=new fi,i=new fi,s=new fi,r=new fi,o=new fi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=di){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],_=s[9],v=s[10],g=s[11],m=s[12],A=s[13],y=s[14],T=s[15];if(i[0].setComponents(l-r,f-c,g-p,T-m).normalize(),i[1].setComponents(l+r,f+c,g+p,T+m).normalize(),i[2].setComponents(l+o,f+h,g+_,T+A).normalize(),i[3].setComponents(l-o,f-h,g-_,T-A).normalize(),i[4].setComponents(l-a,f-u,g-v,T-y).normalize(),e===di)i[5].setComponents(l+a,f+u,g+v,T+y).normalize();else if(e===Ko)i[5].setComponents(a,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){return Zi.center.set(0,0,0),Zi.radius=.7071067811865476,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Do.x=s.normal.x>0?t.max.x:t.min.x,Do.y=s.normal.y>0?t.max.y:t.min.y,Do.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Do)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Cf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function sm(n,t){let e=t.isWebGL2,i=new WeakMap;function s(c,h){let u=c.array,f=c.usage,p=u.byteLength,_=n.createBuffer();n.bindBuffer(h,_),n.bufferData(h,u,f),c.onUploadCallback();let v;if(u instanceof Float32Array)v=n.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)v=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=n.SHORT;else if(u instanceof Uint32Array)v=n.UNSIGNED_INT;else if(u instanceof Int32Array)v=n.INT;else if(u instanceof Int8Array)v=n.BYTE;else if(u instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:_,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,h,u){let f=h.array,p=h._updateRange,_=h.updateRanges;if(n.bindBuffer(u,c),p.count===-1&&_.length===0&&n.bufferSubData(u,0,f),_.length!==0){for(let v=0,g=_.length;v<g;v++){let m=_[v];e?n.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):n.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}p.count!==-1&&(e?n.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):n.bufferSubData(u,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=i.get(c);(!f||f.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);if(u===void 0)i.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var Tn=class n extends Le{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,p=[],_=[],v=[],g=[];for(let m=0;m<h;m++){let A=m*f-o;for(let y=0;y<c;y++){let T=y*u-r;_.push(T,-A,0),v.push(0,0,1),g.push(y/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let A=0;A<a;A++){let y=A+c*m,T=A+c*(m+1),O=A+1+c*(m+1),I=A+1+c*m;p.push(y,T,I),p.push(T,O,I)}this.setIndex(p),this.setAttribute("position",new ue(_,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},rm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,om=`#ifdef USE_ALPHAHASH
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
#endif`,am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,um=`#ifdef USE_AOMAP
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
#endif`,fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dm=`#ifdef USE_BATCHING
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
#endif`,pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_m=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xm=`#ifdef USE_IRIDESCENCE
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
#endif`,ym=`#ifdef USE_BUMPMAP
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Rm=`#define PI 3.141592653589793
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
} // validated`,Cm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pm=`vec3 transformedNormal = objectNormal;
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
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Om=`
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
}`,Fm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ym=`#ifdef USE_GRADIENTMAP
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
}`,qm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Km=`uniform bool receiveShadow;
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
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i0=`PhysicalMaterial material;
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
#endif`,s0=`struct PhysicalMaterial {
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
}`,r0=`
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
#endif`,o0=`#if defined( RE_IndirectDiffuse )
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
#endif`,a0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,u0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,f0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m0=`#if defined( USE_POINTS_UV )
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
#endif`,g0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,v0=`#ifdef USE_MORPHNORMALS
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
#endif`,b0=`#ifdef USE_MORPHTARGETS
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
#endif`,M0=`#ifdef USE_MORPHTARGETS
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
#endif`,S0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,R0=`#ifdef USE_NORMALMAP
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
#endif`,C0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,N0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W0=`float getShadowMask() {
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
}`,X0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y0=`#ifdef USE_SKINNING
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
#endif`,q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z0=`#ifdef USE_SKINNING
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
#endif`,$0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,K0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q0=`#ifdef USE_TRANSMISSION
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
#endif`,tg=`#ifdef USE_TRANSMISSION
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,og=`uniform sampler2D t2D;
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`#include <common>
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,dg=`#define DISTANCE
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
}`,pg=`#define DISTANCE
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`uniform float scale;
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
}`,xg=`uniform vec3 diffuse;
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
}`,yg=`#include <common>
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
}`,vg=`uniform vec3 diffuse;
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
}`,bg=`#define LAMBERT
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
}`,Mg=`#define LAMBERT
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
}`,Sg=`#define MATCAP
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
}`,wg=`#define MATCAP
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
}`,Tg=`#define NORMAL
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
}`,Ag=`#define NORMAL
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
}`,Eg=`#define PHONG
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
}`,Rg=`#define PHONG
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
}`,Cg=`#define STANDARD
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
}`,Pg=`#define STANDARD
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
}`,Ig=`#define TOON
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
}`,Lg=`#define TOON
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
}`,Ug=`uniform float size;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ng=`#include <common>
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
}`,Og=`uniform vec3 color;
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
}`,zg=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:rm,alphahash_pars_fragment:om,alphamap_fragment:am,alphamap_pars_fragment:lm,alphatest_fragment:cm,alphatest_pars_fragment:hm,aomap_fragment:um,aomap_pars_fragment:fm,batching_pars_vertex:dm,batching_vertex:pm,begin_vertex:mm,beginnormal_vertex:gm,bsdfs:_m,iridescence_fragment:xm,bumpmap_pars_fragment:ym,clipping_planes_fragment:vm,clipping_planes_pars_fragment:bm,clipping_planes_pars_vertex:Mm,clipping_planes_vertex:Sm,color_fragment:wm,color_pars_fragment:Tm,color_pars_vertex:Am,color_vertex:Em,common:Rm,cube_uv_reflection_fragment:Cm,defaultnormal_vertex:Pm,displacementmap_pars_vertex:Im,displacementmap_vertex:Lm,emissivemap_fragment:Um,emissivemap_pars_fragment:Dm,colorspace_fragment:Nm,colorspace_pars_fragment:Om,envmap_fragment:Fm,envmap_common_pars_fragment:zm,envmap_pars_fragment:Bm,envmap_pars_vertex:km,envmap_physical_pars_fragment:jm,envmap_vertex:Gm,fog_vertex:Vm,fog_pars_vertex:Hm,fog_fragment:Wm,fog_pars_fragment:Xm,gradientmap_pars_fragment:Ym,lightmap_fragment:qm,lightmap_pars_fragment:Zm,lights_lambert_fragment:$m,lights_lambert_pars_fragment:Jm,lights_pars_begin:Km,lights_toon_fragment:Qm,lights_toon_pars_fragment:t0,lights_phong_fragment:e0,lights_phong_pars_fragment:n0,lights_physical_fragment:i0,lights_physical_pars_fragment:s0,lights_fragment_begin:r0,lights_fragment_maps:o0,lights_fragment_end:a0,logdepthbuf_fragment:l0,logdepthbuf_pars_fragment:c0,logdepthbuf_pars_vertex:h0,logdepthbuf_vertex:u0,map_fragment:f0,map_pars_fragment:d0,map_particle_fragment:p0,map_particle_pars_fragment:m0,metalnessmap_fragment:g0,metalnessmap_pars_fragment:_0,morphinstance_vertex:x0,morphcolor_vertex:y0,morphnormal_vertex:v0,morphtarget_pars_vertex:b0,morphtarget_vertex:M0,normal_fragment_begin:S0,normal_fragment_maps:w0,normal_pars_fragment:T0,normal_pars_vertex:A0,normal_vertex:E0,normalmap_pars_fragment:R0,clearcoat_normal_fragment_begin:C0,clearcoat_normal_fragment_maps:P0,clearcoat_pars_fragment:I0,iridescence_pars_fragment:L0,opaque_fragment:U0,packing:D0,premultiplied_alpha_fragment:N0,project_vertex:O0,dithering_fragment:F0,dithering_pars_fragment:z0,roughnessmap_fragment:B0,roughnessmap_pars_fragment:k0,shadowmap_pars_fragment:G0,shadowmap_pars_vertex:V0,shadowmap_vertex:H0,shadowmask_pars_fragment:W0,skinbase_vertex:X0,skinning_pars_vertex:Y0,skinning_vertex:q0,skinnormal_vertex:Z0,specularmap_fragment:$0,specularmap_pars_fragment:J0,tonemapping_fragment:K0,tonemapping_pars_fragment:j0,transmission_fragment:Q0,transmission_pars_fragment:tg,uv_pars_fragment:eg,uv_pars_vertex:ng,uv_vertex:ig,worldpos_vertex:sg,background_vert:rg,background_frag:og,backgroundCube_vert:ag,backgroundCube_frag:lg,cube_vert:cg,cube_frag:hg,depth_vert:ug,depth_frag:fg,distanceRGBA_vert:dg,distanceRGBA_frag:pg,equirect_vert:mg,equirect_frag:gg,linedashed_vert:_g,linedashed_frag:xg,meshbasic_vert:yg,meshbasic_frag:vg,meshlambert_vert:bg,meshlambert_frag:Mg,meshmatcap_vert:Sg,meshmatcap_frag:wg,meshnormal_vert:Tg,meshnormal_frag:Ag,meshphong_vert:Eg,meshphong_frag:Rg,meshphysical_vert:Cg,meshphysical_frag:Pg,meshtoon_vert:Ig,meshtoon_frag:Lg,points_vert:Ug,points_frag:Dg,shadow_vert:Ng,shadow_frag:Og,sprite_vert:Fg,sprite_frag:zg},It={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},jn={basic:{uniforms:gn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:gn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ce(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:gn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:gn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:gn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new ce(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:gn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:gn([It.points,It.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:gn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:gn([It.common,It.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:gn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:gn([It.sprite,It.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:gn([It.common,It.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:gn([It.lights,It.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};jn.physical={uniforms:gn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var No={r:0,b:0,g:0},$i=new wn,Bg=new fe;function kg(n,t,e,i,s,r,o){let a=new ce(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function _(g,m){let A=!1,y=m.isScene===!0?m.background:null;y&&y.isTexture&&(y=(m.backgroundBlurriness>0?e:t).get(y)),y===null?v(a,l):y&&y.isColor&&(v(y,1),A=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||A)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),y&&(y.isCubeTexture||y.mapping===Aa)?(h===void 0&&(h=new ye(new dn(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:tr(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(O,I,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),$i.copy(m.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Bg.makeRotationFromEuler($i)),h.material.toneMapped=xe.getTransfer(y.colorSpace)!==we,(u!==y||f!==y.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,p=n.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ye(new Tn(2,2),new ni({name:"BackgroundMaterial",uniforms:tr(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=xe.getTransfer(y.colorSpace)!==we,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,p=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function v(g,m){g.getRGB(No,Rf(n)),i.buffers.color.setClear(No.r,No.g,No.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(g,m=1){a.set(g),l=m,v(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,v(a,l)},render:_}}function Gg(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=g(null),c=l,h=!1;function u(k,st,K,ot,it){let lt=!1;if(o){let St=v(ot,K,st);c!==St&&(c=St,p(c.object)),lt=m(k,ot,K,it),lt&&A(k,ot,K,it)}else{let St=st.wireframe===!0;(c.geometry!==ot.id||c.program!==K.id||c.wireframe!==St)&&(c.geometry=ot.id,c.program=K.id,c.wireframe=St,lt=!0)}it!==null&&e.update(it,n.ELEMENT_ARRAY_BUFFER),(lt||h)&&(h=!1,V(k,st,K,ot),it!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(it).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function p(k){return i.isWebGL2?n.bindVertexArray(k):r.bindVertexArrayOES(k)}function _(k){return i.isWebGL2?n.deleteVertexArray(k):r.deleteVertexArrayOES(k)}function v(k,st,K){let ot=K.wireframe===!0,it=a[k.id];it===void 0&&(it={},a[k.id]=it);let lt=it[st.id];lt===void 0&&(lt={},it[st.id]=lt);let St=lt[ot];return St===void 0&&(St=g(f()),lt[ot]=St),St}function g(k){let st=[],K=[],ot=[];for(let it=0;it<s;it++)st[it]=0,K[it]=0,ot[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:st,enabledAttributes:K,attributeDivisors:ot,object:k,attributes:{},index:null}}function m(k,st,K,ot){let it=c.attributes,lt=st.attributes,St=0,_t=K.getAttributes();for(let zt in _t)if(_t[zt].location>=0){let j=it[zt],pt=lt[zt];if(pt===void 0&&(zt==="instanceMatrix"&&k.instanceMatrix&&(pt=k.instanceMatrix),zt==="instanceColor"&&k.instanceColor&&(pt=k.instanceColor)),j===void 0||j.attribute!==pt||pt&&j.data!==pt.data)return!0;St++}return c.attributesNum!==St||c.index!==ot}function A(k,st,K,ot){let it={},lt=st.attributes,St=0,_t=K.getAttributes();for(let zt in _t)if(_t[zt].location>=0){let j=lt[zt];j===void 0&&(zt==="instanceMatrix"&&k.instanceMatrix&&(j=k.instanceMatrix),zt==="instanceColor"&&k.instanceColor&&(j=k.instanceColor));let pt={};pt.attribute=j,j&&j.data&&(pt.data=j.data),it[zt]=pt,St++}c.attributes=it,c.attributesNum=St,c.index=ot}function y(){let k=c.newAttributes;for(let st=0,K=k.length;st<K;st++)k[st]=0}function T(k){O(k,0)}function O(k,st){let K=c.newAttributes,ot=c.enabledAttributes,it=c.attributeDivisors;K[k]=1,ot[k]===0&&(n.enableVertexAttribArray(k),ot[k]=1),it[k]!==st&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](k,st),it[k]=st)}function I(){let k=c.newAttributes,st=c.enabledAttributes;for(let K=0,ot=st.length;K<ot;K++)st[K]!==k[K]&&(n.disableVertexAttribArray(K),st[K]=0)}function U(k,st,K,ot,it,lt,St){St===!0?n.vertexAttribIPointer(k,st,K,it,lt):n.vertexAttribPointer(k,st,K,ot,it,lt)}function V(k,st,K,ot){if(i.isWebGL2===!1&&(k.isInstancedMesh||ot.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;y();let it=ot.attributes,lt=K.getAttributes(),St=st.defaultAttributeValues;for(let _t in lt){let zt=lt[_t];if(zt.location>=0){let ee=it[_t];if(ee===void 0&&(_t==="instanceMatrix"&&k.instanceMatrix&&(ee=k.instanceMatrix),_t==="instanceColor"&&k.instanceColor&&(ee=k.instanceColor)),ee!==void 0){let j=ee.normalized,pt=ee.itemSize,xt=e.get(ee);if(xt===void 0)continue;let Wt=xt.buffer,Nt=xt.type,Pt=xt.bytesPerElement,Vt=i.isWebGL2===!0&&(Nt===n.INT||Nt===n.UNSIGNED_INT||ee.gpuType===gf);if(ee.isInterleavedBufferAttribute){let Ut=ee.data,D=Ut.stride,wt=ee.offset;if(Ut.isInstancedInterleavedBuffer){for(let Q=0;Q<zt.locationSize;Q++)O(zt.location+Q,Ut.meshPerAttribute);k.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=Ut.meshPerAttribute*Ut.count)}else for(let Q=0;Q<zt.locationSize;Q++)T(zt.location+Q);n.bindBuffer(n.ARRAY_BUFFER,Wt);for(let Q=0;Q<zt.locationSize;Q++)U(zt.location+Q,pt/zt.locationSize,Nt,j,D*Pt,(wt+pt/zt.locationSize*Q)*Pt,Vt)}else{if(ee.isInstancedBufferAttribute){for(let Ut=0;Ut<zt.locationSize;Ut++)O(zt.location+Ut,ee.meshPerAttribute);k.isInstancedMesh!==!0&&ot._maxInstanceCount===void 0&&(ot._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Ut=0;Ut<zt.locationSize;Ut++)T(zt.location+Ut);n.bindBuffer(n.ARRAY_BUFFER,Wt);for(let Ut=0;Ut<zt.locationSize;Ut++)U(zt.location+Ut,pt/zt.locationSize,Nt,j,pt*Pt,pt/zt.locationSize*Ut*Pt,Vt)}}else if(St!==void 0){let j=St[_t];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(zt.location,j);break;case 3:n.vertexAttrib3fv(zt.location,j);break;case 4:n.vertexAttrib4fv(zt.location,j);break;default:n.vertexAttrib1fv(zt.location,j)}}}}I()}function Z(){at();for(let k in a){let st=a[k];for(let K in st){let ot=st[K];for(let it in ot)_(ot[it].object),delete ot[it];delete st[K]}delete a[k]}}function b(k){if(a[k.id]===void 0)return;let st=a[k.id];for(let K in st){let ot=st[K];for(let it in ot)_(ot[it].object),delete ot[it];delete st[K]}delete a[k.id]}function P(k){for(let st in a){let K=a[st];if(K[k.id]===void 0)continue;let ot=K[k.id];for(let it in ot)_(ot[it].object),delete ot[it];delete K[k.id]}}function at(){ht(),h=!0,c!==l&&(c=l,p(c.object))}function ht(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:at,resetDefaultState:ht,dispose:Z,releaseStatesOfGeometry:b,releaseStatesOfProgram:P,initAttributes:y,enableAttribute:T,disableUnusedAttributes:I}}function Vg(n,t,e,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,u){n.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,f){if(f===0)return;let p,_;if(s)p=n,_="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),_="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[_](r,h,u,f),e.update(u,r,f)}function c(h,u,f){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<f;_++)this.render(h[_],u[_]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,f);let _=0;for(let v=0;v<f;v++)_+=u[v];e.update(_,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Hg(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let U=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(U){if(U==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,T=o||t.has("OES_texture_float"),O=y&&T,I=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:_,maxAttributes:v,maxVertexUniforms:g,maxVaryings:m,maxFragmentUniforms:A,vertexTextures:y,floatFragmentTextures:T,floatVertexTextures:O,maxSamples:I}}function Wg(n){let t=this,e=null,i=0,s=!1,r=!1,o=new fi,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let _=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||_===null||_.length===0||r&&!g)r?h(null):c();else{let A=r?0:i,y=A*4,T=m.clippingState||null;l.value=T,T=h(_,f,y,p);for(let O=0;O!==y;++O)T[O]=e[O];m.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,_){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,_!==!0||g===null){let m=p+v*4,A=f.matrixWorldInverse;a.getNormalMatrix(A),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,T=p;y!==v;++y,T+=4)o.copy(u[y]).applyMatrix4(A,a),o.normal.toArray(g,T),g[T+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Xg(n){let t=new WeakMap;function e(o,a){return a===Zl?o.mapping=Ks:a===$l&&(o.mapping=js),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Zl||a===$l)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new sc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var aa=class extends ra{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xs=4,Du=[.125,.215,.35,.446,.526,.582],Qi=20,Nl=new aa,Nu=new ce,Ol=null,Fl=0,zl=0,Ki=(1+Math.sqrt(5))/2,Bs=1/Ki,Ou=[new F(1,1,1),new F(-1,1,1),new F(1,1,-1),new F(-1,1,-1),new F(0,Ki,Bs),new F(0,Ki,-Bs),new F(Bs,0,Ki),new F(-Bs,0,Ki),new F(Ki,Bs,0),new F(-Ki,Bs,0)],la=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Ol=this._renderer.getRenderTarget(),Fl=this._renderer.getActiveCubeFace(),zl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ol,Fl,zl),t.scissorTest=!1,Oo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ks||t.mapping===js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ol=this._renderer.getRenderTarget(),Fl=this._renderer.getActiveCubeFace(),zl=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:Lr,format:Yn,colorSpace:Fi,depthBuffer:!1},s=Fu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yg(r)),this._blurMaterial=qg(r,t,e)}return s}_compileMaterial(t){let e=new ye(this._lodPlanes[0],t);this._renderer.compile(e,Nl)}_sceneToCubeUV(t,e,i,s){let a=new an(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Nu),h.toneMapping=ei,h.autoClear=!1;let p=new $e({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),_=new ye(new dn,p),v=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,v=!0):(p.color.copy(Nu),v=!0);for(let m=0;m<6;m++){let A=m%3;A===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):A===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let y=this._cubeSize;Oo(s,A*y,m>2?y:0,y,y),h.setRenderTarget(s),v&&h.render(_,a),h.render(t,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ks||t.mapping===js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ye(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Oo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Nl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ou[(s-1)%Ou.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ye(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Qi-1),v=r/_,g=isFinite(r)?1+Math.floor(h*v):Qi;g>Qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Qi}`);let m=[],A=0;for(let U=0;U<Qi;++U){let V=U/v,Z=Math.exp(-V*V/2);m.push(Z),U===0?A+=Z:U<g&&(A+=2*Z)}for(let U=0;U<m.length;U++)m[U]=m[U]/A;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=_,f.mipInt.value=y-i;let T=this._sizeLods[s],O=3*T*(s>y-Xs?s-y+Xs:0),I=4*(this._cubeSize-T);Oo(e,O,I,3*T,2*T),l.setRenderTarget(e),l.render(u,Nl)}};function Yg(n){let t=[],e=[],i=[],s=n,r=n-Xs+1+Du.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Xs?l=Du[o-n+Xs-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,_=6,v=3,g=2,m=1,A=new Float32Array(v*_*p),y=new Float32Array(g*_*p),T=new Float32Array(m*_*p);for(let I=0;I<p;I++){let U=I%3*2/3-1,V=I>2?0:-1,Z=[U,V,0,U+2/3,V,0,U+2/3,V+1,0,U,V,0,U+2/3,V+1,0,U,V+1,0];A.set(Z,v*_*I),y.set(f,g*_*I);let b=[I,I,I,I,I,I];T.set(b,m*_*I)}let O=new Le;O.setAttribute("position",new un(A,v)),O.setAttribute("uv",new un(y,g)),O.setAttribute("faceIndex",new un(T,m)),t.push(O),s>Xs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Fu(n,t,e){let i=new mi(n,t,e);return i.texture.mapping=Aa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Oo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function qg(n,t,e){let i=new Float32Array(Qi),s=new F(0,1,0);return new ni({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function zu(){return new ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Bu(){return new ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Xc(){return`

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
	`}function Zg(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Zl||l===$l,h=l===Ks||l===js;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new la(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new la(n));let f=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function $g(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Jg(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let _ in f.attributes)t.remove(f.attributes[_]);for(let _ in f.morphAttributes){let v=f.morphAttributes[_];for(let g=0,m=v.length;g<m;g++)t.remove(v[g])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let _ in f)t.update(f[_],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let _ in p){let v=p[_];for(let g=0,m=v.length;g<m;g++)t.update(v[g],n.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,_=u.attributes.position,v=0;if(p!==null){let A=p.array;v=p.version;for(let y=0,T=A.length;y<T;y+=3){let O=A[y+0],I=A[y+1],U=A[y+2];f.push(O,I,I,U,U,O)}}else if(_!==void 0){let A=_.array;v=_.version;for(let y=0,T=A.length/3-1;y<T;y+=3){let O=y+0,I=y+1,U=y+2;f.push(O,I,I,U,U,O)}}else return;let g=new(Tf(f)?sa:ia)(f,1);g.version=v;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Kg(n,t,e,i){let s=i.isWebGL2,r;function o(p){r=p}let a,l;function c(p){a=p.type,l=p.bytesPerElement}function h(p,_){n.drawElements(r,_,a,p*l),e.update(_,r,1)}function u(p,_,v){if(v===0)return;let g,m;if(s)g=n,m="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[m](r,_,a,p*l,v),e.update(_,r,v)}function f(p,_,v){if(v===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<v;m++)this.render(p[m]/l,_[m]);else{g.multiDrawElementsWEBGL(r,_,0,a,p,0,v);let m=0;for(let A=0;A<v;A++)m+=_[A];e.update(m,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function jg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Qg(n,t){return n[0]-t[0]}function t_(n,t){return Math.abs(t[1])-Math.abs(n[1])}function e_(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,o=new Ee,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(t.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=p!==void 0?p.length:0,v=r.get(h);if(v===void 0||v.count!==_){let at=function(){b.dispose(),r.delete(h),h.removeEventListener("dispose",at)};v!==void 0&&v.texture.dispose();let g=h.morphAttributes.position!==void 0,m=h.morphAttributes.normal!==void 0,A=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],O=h.morphAttributes.color||[],I=0;g===!0&&(I=1),m===!0&&(I=2),A===!0&&(I=3);let U=h.attributes.position.count*I,V=1;U>t.maxTextureSize&&(V=Math.ceil(U/t.maxTextureSize),U=t.maxTextureSize);let Z=new Float32Array(U*V*4*_),b=new ea(Z,U,V,_);b.type=Qn,b.needsUpdate=!0;let P=I*4;for(let ht=0;ht<_;ht++){let k=y[ht],st=T[ht],K=O[ht],ot=U*V*4*ht;for(let it=0;it<k.count;it++){let lt=it*P;g===!0&&(o.fromBufferAttribute(k,it),Z[ot+lt+0]=o.x,Z[ot+lt+1]=o.y,Z[ot+lt+2]=o.z,Z[ot+lt+3]=0),m===!0&&(o.fromBufferAttribute(st,it),Z[ot+lt+4]=o.x,Z[ot+lt+5]=o.y,Z[ot+lt+6]=o.z,Z[ot+lt+7]=0),A===!0&&(o.fromBufferAttribute(K,it),Z[ot+lt+8]=o.x,Z[ot+lt+9]=o.y,Z[ot+lt+10]=o.z,Z[ot+lt+11]=K.itemSize===4?o.w:1)}}v={count:_,texture:b,size:new mt(U,V)},r.set(h,v),h.addEventListener("dispose",at)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(n,"morphTexture",c.morphTexture,e);else{let g=0;for(let A=0;A<f.length;A++)g+=f[A];let m=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(n,"morphTargetBaseInfluence",m),u.getUniforms().setValue(n,"morphTargetInfluences",f)}u.getUniforms().setValue(n,"morphTargetsTexture",v.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",v.size)}else{let p=f===void 0?0:f.length,_=i[h.id];if(_===void 0||_.length!==p){_=[];for(let y=0;y<p;y++)_[y]=[y,0];i[h.id]=_}for(let y=0;y<p;y++){let T=_[y];T[0]=y,T[1]=f[y]}_.sort(t_);for(let y=0;y<8;y++)y<p&&_[y][1]?(a[y][0]=_[y][0],a[y][1]=_[y][1]):(a[y][0]=Number.MAX_SAFE_INTEGER,a[y][1]=0);a.sort(Qg);let v=h.morphAttributes.position,g=h.morphAttributes.normal,m=0;for(let y=0;y<8;y++){let T=a[y],O=T[0],I=T[1];O!==Number.MAX_SAFE_INTEGER&&I?(v&&h.getAttribute("morphTarget"+y)!==v[O]&&h.setAttribute("morphTarget"+y,v[O]),g&&h.getAttribute("morphNormal"+y)!==g[O]&&h.setAttribute("morphNormal"+y,g[O]),s[y]=I,m+=I):(v&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),g&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let A=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",A),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function n_(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ca=class extends Sn{constructor(t,e,i,s,r,o,a,l,c,h){if(h=h!==void 0?h:is,h!==is&&h!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===is&&(i=Ii),i===void 0&&h===Qs&&(i=ns),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ke,this.minFilter=l!==void 0?l:Ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Pf=new Sn,If=new ca(1,1);If.compareFunction=wf;var Lf=new ea,Uf=new nc,Df=new oa,ku=[],Gu=[],Vu=new Float32Array(16),Hu=new Float32Array(9),Wu=new Float32Array(4);function or(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=ku[s];if(r===void 0&&(r=new Float32Array(s),ku[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function We(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Xe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ra(n,t){let e=Gu[t];e===void 0&&(e=new Int32Array(t),Gu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function i_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function s_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2fv(this.addr,t),Xe(e,t)}}function r_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;n.uniform3fv(this.addr,t),Xe(e,t)}}function o_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4fv(this.addr,t),Xe(e,t)}}function a_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;Wu.set(i),n.uniformMatrix2fv(this.addr,!1,Wu),Xe(e,i)}}function l_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;Hu.set(i),n.uniformMatrix3fv(this.addr,!1,Hu),Xe(e,i)}}function c_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;Vu.set(i),n.uniformMatrix4fv(this.addr,!1,Vu),Xe(e,i)}}function h_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function u_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2iv(this.addr,t),Xe(e,t)}}function f_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3iv(this.addr,t),Xe(e,t)}}function d_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4iv(this.addr,t),Xe(e,t)}}function p_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function m_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2uiv(this.addr,t),Xe(e,t)}}function g_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3uiv(this.addr,t),Xe(e,t)}}function __(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4uiv(this.addr,t),Xe(e,t)}}function x_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?If:Pf;e.setTexture2D(t||r,s)}function y_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Uf,s)}function v_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Df,s)}function b_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Lf,s)}function M_(n){switch(n){case 5126:return i_;case 35664:return s_;case 35665:return r_;case 35666:return o_;case 35674:return a_;case 35675:return l_;case 35676:return c_;case 5124:case 35670:return h_;case 35667:case 35671:return u_;case 35668:case 35672:return f_;case 35669:case 35673:return d_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return v_;case 36289:case 36303:case 36311:case 36292:return b_}}function S_(n,t){n.uniform1fv(this.addr,t)}function w_(n,t){let e=or(t,this.size,2);n.uniform2fv(this.addr,e)}function T_(n,t){let e=or(t,this.size,3);n.uniform3fv(this.addr,e)}function A_(n,t){let e=or(t,this.size,4);n.uniform4fv(this.addr,e)}function E_(n,t){let e=or(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function R_(n,t){let e=or(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function C_(n,t){let e=or(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function P_(n,t){n.uniform1iv(this.addr,t)}function I_(n,t){n.uniform2iv(this.addr,t)}function L_(n,t){n.uniform3iv(this.addr,t)}function U_(n,t){n.uniform4iv(this.addr,t)}function D_(n,t){n.uniform1uiv(this.addr,t)}function N_(n,t){n.uniform2uiv(this.addr,t)}function O_(n,t){n.uniform3uiv(this.addr,t)}function F_(n,t){n.uniform4uiv(this.addr,t)}function z_(n,t,e){let i=this.cache,s=t.length,r=Ra(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Pf,r[o])}function B_(n,t,e){let i=this.cache,s=t.length,r=Ra(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Uf,r[o])}function k_(n,t,e){let i=this.cache,s=t.length,r=Ra(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Df,r[o])}function G_(n,t,e){let i=this.cache,s=t.length,r=Ra(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Lf,r[o])}function V_(n){switch(n){case 5126:return S_;case 35664:return w_;case 35665:return T_;case 35666:return A_;case 35674:return E_;case 35675:return R_;case 35676:return C_;case 5124:case 35670:return P_;case 35667:case 35671:return I_;case 35668:case 35672:return L_;case 35669:case 35673:return U_;case 5125:return D_;case 36294:return N_;case 36295:return O_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return B_;case 35680:case 36300:case 36308:case 36293:return k_;case 36289:case 36303:case 36311:case 36292:return G_}}var rc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=M_(e.type)}},oc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=V_(e.type)}},ac=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Bl=/(\w+)(\])?(\[|\.)?/g;function Xu(n,t){n.seq.push(t),n.map[t.id]=t}function H_(n,t,e){let i=n.name,s=i.length;for(Bl.lastIndex=0;;){let r=Bl.exec(i),o=Bl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Xu(e,c===void 0?new rc(a,n,t):new oc(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new ac(a),Xu(e,u)),e=u}}}var Js=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);H_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Yu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var W_=37297,X_=0;function Y_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function q_(n){let t=xe.getPrimaries(xe.workingColorSpace),e=xe.getPrimaries(n),i;switch(t===e?i="":t===Jo&&e===$o?i="LinearDisplayP3ToLinearSRGB":t===$o&&e===Jo&&(i="LinearSRGBToLinearDisplayP3"),n){case Fi:case Ea:return[i,"LinearTransferOETF"];case He:case Wc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function qu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Y_(n.getShaderSource(t),o)}else return s}function Z_(n,t){let e=q_(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function $_(n,t){let e;switch(t){case fp:e="Linear";break;case dp:e="Reinhard";break;case pp:e="OptimizedCineon";break;case mp:e="ACESFilmic";break;case _p:e="AgX";break;case xp:e="Neutral";break;case gp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function J_(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.alphaToCoverage||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ys).join(`
`)}function K_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function j_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Q_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ys(n){return n!==""}function Zu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $u(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var tx=/^[ \t]*#include +<([\w\d./]+)>/gm;function lc(n){return n.replace(tx,nx)}var ex=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function nx(n,t){let e=ae[t];if(e===void 0){let i=ex.get(t);if(i!==void 0)e=ae[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return lc(e)}var ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ju(n){return n.replace(ix,sx)}function sx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ku(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function rx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ta?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===kd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ui&&(t="SHADOWMAP_TYPE_VSM"),t}function ox(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ks:case js:t="ENVMAP_TYPE_CUBE";break;case Aa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ax(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===js&&(t="ENVMAP_MODE_REFRACTION"),t}function lx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Gc:t="ENVMAP_BLENDING_MULTIPLY";break;case hp:t="ENVMAP_BLENDING_MIX";break;case up:t="ENVMAP_BLENDING_ADD";break}return t}function cx(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function hx(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=rx(e),c=ox(e),h=ax(e),u=lx(e),f=cx(e),p=e.isWebGL2?"":J_(e),_=K_(e),v=j_(r),g=s.createProgram(),m,A,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ys).join(`
`),m.length>0&&(m+=`
`),A=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ys).join(`
`),A.length>0&&(A+=`
`)):(m=[Ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),A=[p,Ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?ae.tonemapping_pars_fragment:"",e.toneMapping!==ei?$_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,Z_("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ys).join(`
`)),o=lc(o),o=Zu(o,e),o=$u(o,e),a=lc(a),a=Zu(a,e),a=$u(a,e),o=Ju(o),a=Ju(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[_,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,A=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let T=y+m+o,O=y+A+a,I=Yu(s,s.VERTEX_SHADER,T),U=Yu(s,s.FRAGMENT_SHADER,O);s.attachShader(g,I),s.attachShader(g,U),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function V(at){if(n.debug.checkShaderErrors){let ht=s.getProgramInfoLog(g).trim(),k=s.getShaderInfoLog(I).trim(),st=s.getShaderInfoLog(U).trim(),K=!0,ot=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,I,U);else{let it=qu(s,I,"vertex"),lt=qu(s,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+at.name+`
Material Type: `+at.type+`

Program Info Log: `+ht+`
`+it+`
`+lt)}else ht!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ht):(k===""||st==="")&&(ot=!1);ot&&(at.diagnostics={runnable:K,programLog:ht,vertexShader:{log:k,prefix:m},fragmentShader:{log:st,prefix:A}})}s.deleteShader(I),s.deleteShader(U),Z=new Js(s,g),b=Q_(s,g)}let Z;this.getUniforms=function(){return Z===void 0&&V(this),Z};let b;this.getAttributes=function(){return b===void 0&&V(this),b};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,W_)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=X_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=I,this.fragmentShader=U,this}var ux=0,cc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new hc(t),e.set(t,i)),i}},hc=class{constructor(t){this.id=ux++,this.code=t,this.usedTimes=0}};function fx(n,t,e,i,s,r,o){let a=new Ur,l=new cc,c=new Set,h=[],u=s.isWebGL2,f=s.logarithmicDepthBuffer,p=s.vertexTextures,_=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,P,at,ht,k){let st=ht.fog,K=k.geometry,ot=b.isMeshStandardMaterial?ht.environment:null,it=(b.isMeshStandardMaterial?e:t).get(b.envMap||ot),lt=it&&it.mapping===Aa?it.image.height:null,St=v[b.type];b.precision!==null&&(_=s.getMaxPrecision(b.precision),_!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",_,"instead."));let _t=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,zt=_t!==void 0?_t.length:0,ee=0;K.morphAttributes.position!==void 0&&(ee=1),K.morphAttributes.normal!==void 0&&(ee=2),K.morphAttributes.color!==void 0&&(ee=3);let j,pt,xt,Wt;if(St){let me=jn[St];j=me.vertexShader,pt=me.fragmentShader}else j=b.vertexShader,pt=b.fragmentShader,l.update(b),xt=l.getVertexShaderID(b),Wt=l.getFragmentShaderID(b);let Nt=n.getRenderTarget(),Pt=k.isInstancedMesh===!0,Vt=k.isBatchedMesh===!0,Ut=!!b.map,D=!!b.matcap,wt=!!it,Q=!!b.aoMap,yt=!!b.lightMap,ut=!!b.bumpMap,Bt=!!b.normalMap,Ot=!!b.displacementMap,Ht=!!b.emissiveMap,re=!!b.metalnessMap,C=!!b.roughnessMap,w=b.anisotropy>0,tt=b.clearcoat>0,rt=b.iridescence>0,gt=b.sheen>0,$=b.transmission>0,Ft=w&&!!b.anisotropyMap,Mt=tt&&!!b.clearcoatMap,Tt=tt&&!!b.clearcoatNormalMap,vt=tt&&!!b.clearcoatRoughnessMap,ne=rt&&!!b.iridescenceMap,bt=rt&&!!b.iridescenceThicknessMap,be=gt&&!!b.sheenColorMap,te=gt&&!!b.sheenRoughnessMap,Ct=!!b.specularMap,Yt=!!b.specularColorMap,qt=!!b.specularIntensityMap,Kt=$&&!!b.transmissionMap,Zt=$&&!!b.thicknessMap,pe=!!b.gradientMap,H=!!b.alphaMap,Rt=b.alphaTest>0,J=!!b.alphaHash,At=!!b.extensions,Dt=ei;b.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(Dt=n.toneMapping);let he={isWebGL2:u,shaderID:St,shaderType:b.type,shaderName:b.name,vertexShader:j,fragmentShader:pt,defines:b.defines,customVertexShaderID:xt,customFragmentShaderID:Wt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:_,batching:Vt,instancing:Pt,instancingColor:Pt&&k.instanceColor!==null,instancingMorph:Pt&&k.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Nt===null?n.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:Fi,alphaToCoverage:!!b.alphaToCoverage,map:Ut,matcap:D,envMap:wt,envMapMode:wt&&it.mapping,envMapCubeUVHeight:lt,aoMap:Q,lightMap:yt,bumpMap:ut,normalMap:Bt,displacementMap:p&&Ot,emissiveMap:Ht,normalMapObjectSpace:Bt&&b.normalMapType===Rp,normalMapTangentSpace:Bt&&b.normalMapType===Hc,metalnessMap:re,roughnessMap:C,anisotropy:w,anisotropyMap:Ft,clearcoat:tt,clearcoatMap:Mt,clearcoatNormalMap:Tt,clearcoatRoughnessMap:vt,iridescence:rt,iridescenceMap:ne,iridescenceThicknessMap:bt,sheen:gt,sheenColorMap:be,sheenRoughnessMap:te,specularMap:Ct,specularColorMap:Yt,specularIntensityMap:qt,transmission:$,transmissionMap:Kt,thicknessMap:Zt,gradientMap:pe,opaque:b.transparent===!1&&b.blending===Zs&&b.alphaToCoverage===!1,alphaMap:H,alphaTest:Rt,alphaHash:J,combine:b.combine,mapUv:Ut&&g(b.map.channel),aoMapUv:Q&&g(b.aoMap.channel),lightMapUv:yt&&g(b.lightMap.channel),bumpMapUv:ut&&g(b.bumpMap.channel),normalMapUv:Bt&&g(b.normalMap.channel),displacementMapUv:Ot&&g(b.displacementMap.channel),emissiveMapUv:Ht&&g(b.emissiveMap.channel),metalnessMapUv:re&&g(b.metalnessMap.channel),roughnessMapUv:C&&g(b.roughnessMap.channel),anisotropyMapUv:Ft&&g(b.anisotropyMap.channel),clearcoatMapUv:Mt&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:Tt&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:be&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:te&&g(b.sheenRoughnessMap.channel),specularMapUv:Ct&&g(b.specularMap.channel),specularColorMapUv:Yt&&g(b.specularColorMap.channel),specularIntensityMapUv:qt&&g(b.specularIntensityMap.channel),transmissionMapUv:Kt&&g(b.transmissionMap.channel),thicknessMapUv:Zt&&g(b.thicknessMap.channel),alphaMapUv:H&&g(b.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Bt||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!K.attributes.uv&&(Ut||H),fog:!!st,useFog:b.fog===!0,fogExp2:!!st&&st.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:k.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:zt,morphTextureStride:ee,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&at.length>0,shadowMapType:n.shadowMap.type,toneMapping:Dt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Ut&&b.map.isVideoTexture===!0&&xe.getTransfer(b.map.colorSpace)===we,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ln,flipSided:b.side===hn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:At&&b.extensions.derivatives===!0,extensionFragDepth:At&&b.extensions.fragDepth===!0,extensionDrawBuffers:At&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:At&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:At&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:At&&b.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return he.vertexUv1s=c.has(1),he.vertexUv2s=c.has(2),he.vertexUv3s=c.has(3),c.clear(),he}function A(b){let P=[];if(b.shaderID?P.push(b.shaderID):(P.push(b.customVertexShaderID),P.push(b.customFragmentShaderID)),b.defines!==void 0)for(let at in b.defines)P.push(at),P.push(b.defines[at]);return b.isRawShaderMaterial===!1&&(y(P,b),T(P,b),P.push(n.outputColorSpace)),P.push(b.customProgramCacheKey),P.join()}function y(b,P){b.push(P.precision),b.push(P.outputColorSpace),b.push(P.envMapMode),b.push(P.envMapCubeUVHeight),b.push(P.mapUv),b.push(P.alphaMapUv),b.push(P.lightMapUv),b.push(P.aoMapUv),b.push(P.bumpMapUv),b.push(P.normalMapUv),b.push(P.displacementMapUv),b.push(P.emissiveMapUv),b.push(P.metalnessMapUv),b.push(P.roughnessMapUv),b.push(P.anisotropyMapUv),b.push(P.clearcoatMapUv),b.push(P.clearcoatNormalMapUv),b.push(P.clearcoatRoughnessMapUv),b.push(P.iridescenceMapUv),b.push(P.iridescenceThicknessMapUv),b.push(P.sheenColorMapUv),b.push(P.sheenRoughnessMapUv),b.push(P.specularMapUv),b.push(P.specularColorMapUv),b.push(P.specularIntensityMapUv),b.push(P.transmissionMapUv),b.push(P.thicknessMapUv),b.push(P.combine),b.push(P.fogExp2),b.push(P.sizeAttenuation),b.push(P.morphTargetsCount),b.push(P.morphAttributeCount),b.push(P.numDirLights),b.push(P.numPointLights),b.push(P.numSpotLights),b.push(P.numSpotLightMaps),b.push(P.numHemiLights),b.push(P.numRectAreaLights),b.push(P.numDirLightShadows),b.push(P.numPointLightShadows),b.push(P.numSpotLightShadows),b.push(P.numSpotLightShadowsWithMaps),b.push(P.numLightProbes),b.push(P.shadowMapType),b.push(P.toneMapping),b.push(P.numClippingPlanes),b.push(P.numClipIntersection),b.push(P.depthPacking)}function T(b,P){a.disableAll(),P.isWebGL2&&a.enable(0),P.supportsVertexTextures&&a.enable(1),P.instancing&&a.enable(2),P.instancingColor&&a.enable(3),P.instancingMorph&&a.enable(4),P.matcap&&a.enable(5),P.envMap&&a.enable(6),P.normalMapObjectSpace&&a.enable(7),P.normalMapTangentSpace&&a.enable(8),P.clearcoat&&a.enable(9),P.iridescence&&a.enable(10),P.alphaTest&&a.enable(11),P.vertexColors&&a.enable(12),P.vertexAlphas&&a.enable(13),P.vertexUv1s&&a.enable(14),P.vertexUv2s&&a.enable(15),P.vertexUv3s&&a.enable(16),P.vertexTangents&&a.enable(17),P.anisotropy&&a.enable(18),P.alphaHash&&a.enable(19),P.batching&&a.enable(20),b.push(a.mask),a.disableAll(),P.fog&&a.enable(0),P.useFog&&a.enable(1),P.flatShading&&a.enable(2),P.logarithmicDepthBuffer&&a.enable(3),P.skinning&&a.enable(4),P.morphTargets&&a.enable(5),P.morphNormals&&a.enable(6),P.morphColors&&a.enable(7),P.premultipliedAlpha&&a.enable(8),P.shadowMapEnabled&&a.enable(9),P.useLegacyLights&&a.enable(10),P.doubleSided&&a.enable(11),P.flipSided&&a.enable(12),P.useDepthPacking&&a.enable(13),P.dithering&&a.enable(14),P.transmission&&a.enable(15),P.sheen&&a.enable(16),P.opaque&&a.enable(17),P.pointsUvs&&a.enable(18),P.decodeVideoTexture&&a.enable(19),P.alphaToCoverage&&a.enable(20),b.push(a.mask)}function O(b){let P=v[b.type],at;if(P){let ht=jn[P];at=Qp.clone(ht.uniforms)}else at=b.uniforms;return at}function I(b,P){let at;for(let ht=0,k=h.length;ht<k;ht++){let st=h[ht];if(st.cacheKey===P){at=st,++at.usedTimes;break}}return at===void 0&&(at=new hx(n,P,b,r),h.push(at)),at}function U(b){if(--b.usedTimes===0){let P=h.indexOf(b);h[P]=h[h.length-1],h.pop(),b.destroy()}}function V(b){l.remove(b)}function Z(){l.dispose()}return{getParameters:m,getProgramCacheKey:A,getUniforms:O,acquireProgram:I,releaseProgram:U,releaseShaderCache:V,programs:h,dispose:Z}}function dx(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function px(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ju(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Qu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,p,_,v,g){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:p,groupOrder:_,renderOrder:u.renderOrder,z:v,group:g},n[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=p,m.groupOrder=_,m.renderOrder=u.renderOrder,m.z=v,m.group=g),t++,m}function a(u,f,p,_,v,g){let m=o(u,f,p,_,v,g);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):e.push(m)}function l(u,f,p,_,v,g){let m=o(u,f,p,_,v,g);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||px),i.length>1&&i.sort(f||ju),s.length>1&&s.sort(f||ju)}function h(){for(let u=t,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function mx(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Qu,n.set(i,[o])):s>=r.length?(o=new Qu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function gx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new ce};break;case"SpotLight":e={position:new F,direction:new F,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function _x(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var xx=0;function yx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function vx(n,t){let e=new gx,i=_x(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new F);let r=new F,o=new fe,a=new fe;function l(h,u){let f=0,p=0,_=0;for(let at=0;at<9;at++)s.probe[at].set(0,0,0);let v=0,g=0,m=0,A=0,y=0,T=0,O=0,I=0,U=0,V=0,Z=0;h.sort(yx);let b=u===!0?Math.PI:1;for(let at=0,ht=h.length;at<ht;at++){let k=h[at],st=k.color,K=k.intensity,ot=k.distance,it=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)f+=st.r*K*b,p+=st.g*K*b,_+=st.b*K*b;else if(k.isLightProbe){for(let lt=0;lt<9;lt++)s.probe[lt].addScaledVector(k.sh.coefficients[lt],K);Z++}else if(k.isDirectionalLight){let lt=e.get(k);if(lt.color.copy(k.color).multiplyScalar(k.intensity*b),k.castShadow){let St=k.shadow,_t=i.get(k);_t.shadowBias=St.bias,_t.shadowNormalBias=St.normalBias,_t.shadowRadius=St.radius,_t.shadowMapSize=St.mapSize,s.directionalShadow[v]=_t,s.directionalShadowMap[v]=it,s.directionalShadowMatrix[v]=k.shadow.matrix,T++}s.directional[v]=lt,v++}else if(k.isSpotLight){let lt=e.get(k);lt.position.setFromMatrixPosition(k.matrixWorld),lt.color.copy(st).multiplyScalar(K*b),lt.distance=ot,lt.coneCos=Math.cos(k.angle),lt.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),lt.decay=k.decay,s.spot[m]=lt;let St=k.shadow;if(k.map&&(s.spotLightMap[U]=k.map,U++,St.updateMatrices(k),k.castShadow&&V++),s.spotLightMatrix[m]=St.matrix,k.castShadow){let _t=i.get(k);_t.shadowBias=St.bias,_t.shadowNormalBias=St.normalBias,_t.shadowRadius=St.radius,_t.shadowMapSize=St.mapSize,s.spotShadow[m]=_t,s.spotShadowMap[m]=it,I++}m++}else if(k.isRectAreaLight){let lt=e.get(k);lt.color.copy(st).multiplyScalar(K),lt.halfWidth.set(k.width*.5,0,0),lt.halfHeight.set(0,k.height*.5,0),s.rectArea[A]=lt,A++}else if(k.isPointLight){let lt=e.get(k);if(lt.color.copy(k.color).multiplyScalar(k.intensity*b),lt.distance=k.distance,lt.decay=k.decay,k.castShadow){let St=k.shadow,_t=i.get(k);_t.shadowBias=St.bias,_t.shadowNormalBias=St.normalBias,_t.shadowRadius=St.radius,_t.shadowMapSize=St.mapSize,_t.shadowCameraNear=St.camera.near,_t.shadowCameraFar=St.camera.far,s.pointShadow[g]=_t,s.pointShadowMap[g]=it,s.pointShadowMatrix[g]=k.shadow.matrix,O++}s.point[g]=lt,g++}else if(k.isHemisphereLight){let lt=e.get(k);lt.skyColor.copy(k.color).multiplyScalar(K*b),lt.groundColor.copy(k.groundColor).multiplyScalar(K*b),s.hemi[y]=lt,y++}}A>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=It.LTC_FLOAT_1,s.rectAreaLTC2=It.LTC_FLOAT_2):(s.rectAreaLTC1=It.LTC_HALF_1,s.rectAreaLTC2=It.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=It.LTC_FLOAT_1,s.rectAreaLTC2=It.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=It.LTC_HALF_1,s.rectAreaLTC2=It.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=p,s.ambient[2]=_;let P=s.hash;(P.directionalLength!==v||P.pointLength!==g||P.spotLength!==m||P.rectAreaLength!==A||P.hemiLength!==y||P.numDirectionalShadows!==T||P.numPointShadows!==O||P.numSpotShadows!==I||P.numSpotMaps!==U||P.numLightProbes!==Z)&&(s.directional.length=v,s.spot.length=m,s.rectArea.length=A,s.point.length=g,s.hemi.length=y,s.directionalShadow.length=T,s.directionalShadowMap.length=T,s.pointShadow.length=O,s.pointShadowMap.length=O,s.spotShadow.length=I,s.spotShadowMap.length=I,s.directionalShadowMatrix.length=T,s.pointShadowMatrix.length=O,s.spotLightMatrix.length=I+U-V,s.spotLightMap.length=U,s.numSpotLightShadowsWithMaps=V,s.numLightProbes=Z,P.directionalLength=v,P.pointLength=g,P.spotLength=m,P.rectAreaLength=A,P.hemiLength=y,P.numDirectionalShadows=T,P.numPointShadows=O,P.numSpotShadows=I,P.numSpotMaps=U,P.numLightProbes=Z,s.version=xx++)}function c(h,u){let f=0,p=0,_=0,v=0,g=0,m=u.matrixWorldInverse;for(let A=0,y=h.length;A<y;A++){let T=h[A];if(T.isDirectionalLight){let O=s.directional[f];O.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),O.direction.sub(r),O.direction.transformDirection(m),f++}else if(T.isSpotLight){let O=s.spot[_];O.position.setFromMatrixPosition(T.matrixWorld),O.position.applyMatrix4(m),O.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),O.direction.sub(r),O.direction.transformDirection(m),_++}else if(T.isRectAreaLight){let O=s.rectArea[v];O.position.setFromMatrixPosition(T.matrixWorld),O.position.applyMatrix4(m),a.identity(),o.copy(T.matrixWorld),o.premultiply(m),a.extractRotation(o),O.halfWidth.set(T.width*.5,0,0),O.halfHeight.set(0,T.height*.5,0),O.halfWidth.applyMatrix4(a),O.halfHeight.applyMatrix4(a),v++}else if(T.isPointLight){let O=s.point[p];O.position.setFromMatrixPosition(T.matrixWorld),O.position.applyMatrix4(m),p++}else if(T.isHemisphereLight){let O=s.hemi[g];O.direction.setFromMatrixPosition(T.matrixWorld),O.direction.transformDirection(m),g++}}}return{setup:l,setupView:c,state:s}}function tf(n,t){let e=new vx(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(u){i.push(u)}function a(u){s.push(u)}function l(u){e.setup(i,u)}function c(u){e.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function bx(n,t){let e=new WeakMap;function i(r,o=0){let a=e.get(r),l;return a===void 0?(l=new tf(n,t),e.set(r,[l])):o>=a.length?(l=new tf(n,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:i,dispose:s}}var uc=class extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fc=class extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sx=`uniform sampler2D shadow_pass;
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
}`;function wx(n,t,e){let i=new Dr,s=new mt,r=new mt,o=new Ee,a=new uc({depthPacking:Ep}),l=new fc,c={},h=e.maxTextureSize,u={[Di]:hn,[hn]:Di,[ln]:ln},f=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:Mx,fragmentShader:Sx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let _=new Le;_.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ye(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ta;let m=this.type;this.render=function(I,U,V){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||I.length===0)return;let Z=n.getRenderTarget(),b=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),at=n.state;at.setBlending(Li),at.buffers.color.setClear(1,1,1,1),at.buffers.depth.setTest(!0),at.setScissorTest(!1);let ht=m!==ui&&this.type===ui,k=m===ui&&this.type!==ui;for(let st=0,K=I.length;st<K;st++){let ot=I[st],it=ot.shadow;if(it===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(it.autoUpdate===!1&&it.needsUpdate===!1)continue;s.copy(it.mapSize);let lt=it.getFrameExtents();if(s.multiply(lt),r.copy(it.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,it.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,it.mapSize.y=r.y)),it.map===null||ht===!0||k===!0){let _t=this.type!==ui?{minFilter:Ke,magFilter:Ke}:{};it.map!==null&&it.map.dispose(),it.map=new mi(s.x,s.y,_t),it.map.texture.name=ot.name+".shadowMap",it.camera.updateProjectionMatrix()}n.setRenderTarget(it.map),n.clear();let St=it.getViewportCount();for(let _t=0;_t<St;_t++){let zt=it.getViewport(_t);o.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),at.viewport(o),it.updateMatrices(ot,_t),i=it.getFrustum(),T(U,V,it.camera,ot,this.type)}it.isPointLightShadow!==!0&&this.type===ui&&A(it,V),it.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(Z,b,P)};function A(I,U){let V=t.update(v);f.defines.VSM_SAMPLES!==I.blurSamples&&(f.defines.VSM_SAMPLES=I.blurSamples,p.defines.VSM_SAMPLES=I.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new mi(s.x,s.y)),f.uniforms.shadow_pass.value=I.map.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(U,null,V,f,v,null),p.uniforms.shadow_pass.value=I.mapPass.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(U,null,V,p,v,null)}function y(I,U,V,Z){let b=null,P=V.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(P!==void 0)b=P;else if(b=V.isPointLight===!0?l:a,n.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){let at=b.uuid,ht=U.uuid,k=c[at];k===void 0&&(k={},c[at]=k);let st=k[ht];st===void 0&&(st=b.clone(),k[ht]=st,U.addEventListener("dispose",O)),b=st}if(b.visible=U.visible,b.wireframe=U.wireframe,Z===ui?b.side=U.shadowSide!==null?U.shadowSide:U.side:b.side=U.shadowSide!==null?U.shadowSide:u[U.side],b.alphaMap=U.alphaMap,b.alphaTest=U.alphaTest,b.map=U.map,b.clipShadows=U.clipShadows,b.clippingPlanes=U.clippingPlanes,b.clipIntersection=U.clipIntersection,b.displacementMap=U.displacementMap,b.displacementScale=U.displacementScale,b.displacementBias=U.displacementBias,b.wireframeLinewidth=U.wireframeLinewidth,b.linewidth=U.linewidth,V.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let at=n.properties.get(b);at.light=V}return b}function T(I,U,V,Z,b){if(I.visible===!1)return;if(I.layers.test(U.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&b===ui)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,I.matrixWorld);let ht=t.update(I),k=I.material;if(Array.isArray(k)){let st=ht.groups;for(let K=0,ot=st.length;K<ot;K++){let it=st[K],lt=k[it.materialIndex];if(lt&&lt.visible){let St=y(I,lt,Z,b);I.onBeforeShadow(n,I,U,V,ht,St,it),n.renderBufferDirect(V,null,ht,St,I,it),I.onAfterShadow(n,I,U,V,ht,St,it)}}}else if(k.visible){let st=y(I,k,Z,b);I.onBeforeShadow(n,I,U,V,ht,st,null),n.renderBufferDirect(V,null,ht,st,I,null),I.onAfterShadow(n,I,U,V,ht,st,null)}}let at=I.children;for(let ht=0,k=at.length;ht<k;ht++)T(at[ht],U,V,Z,b)}function O(I){I.target.removeEventListener("dispose",O);for(let V in c){let Z=c[V],b=I.target.uuid;b in Z&&(Z[b].dispose(),delete Z[b])}}}function Tx(n,t,e){let i=e.isWebGL2;function s(){let H=!1,Rt=new Ee,J=null,At=new Ee(0,0,0,0);return{setMask:function(Dt){J!==Dt&&!H&&(n.colorMask(Dt,Dt,Dt,Dt),J=Dt)},setLocked:function(Dt){H=Dt},setClear:function(Dt,he,me,Oe,ke){ke===!0&&(Dt*=Oe,he*=Oe,me*=Oe),Rt.set(Dt,he,me,Oe),At.equals(Rt)===!1&&(n.clearColor(Dt,he,me,Oe),At.copy(Rt))},reset:function(){H=!1,J=null,At.set(-1,0,0,0)}}}function r(){let H=!1,Rt=null,J=null,At=null;return{setTest:function(Dt){Dt?Pt(n.DEPTH_TEST):Vt(n.DEPTH_TEST)},setMask:function(Dt){Rt!==Dt&&!H&&(n.depthMask(Dt),Rt=Dt)},setFunc:function(Dt){if(J!==Dt){switch(Dt){case ip:n.depthFunc(n.NEVER);break;case sp:n.depthFunc(n.ALWAYS);break;case rp:n.depthFunc(n.LESS);break;case Xo:n.depthFunc(n.LEQUAL);break;case op:n.depthFunc(n.EQUAL);break;case ap:n.depthFunc(n.GEQUAL);break;case lp:n.depthFunc(n.GREATER);break;case cp:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}J=Dt}},setLocked:function(Dt){H=Dt},setClear:function(Dt){At!==Dt&&(n.clearDepth(Dt),At=Dt)},reset:function(){H=!1,Rt=null,J=null,At=null}}}function o(){let H=!1,Rt=null,J=null,At=null,Dt=null,he=null,me=null,Oe=null,ke=null;return{setTest:function(d){H||(d?Pt(n.STENCIL_TEST):Vt(n.STENCIL_TEST))},setMask:function(d){Rt!==d&&!H&&(n.stencilMask(d),Rt=d)},setFunc:function(d,x,S){(J!==d||At!==x||Dt!==S)&&(n.stencilFunc(d,x,S),J=d,At=x,Dt=S)},setOp:function(d,x,S){(he!==d||me!==x||Oe!==S)&&(n.stencilOp(d,x,S),he=d,me=x,Oe=S)},setLocked:function(d){H=d},setClear:function(d){ke!==d&&(n.clearStencil(d),ke=d)},reset:function(){H=!1,Rt=null,J=null,At=null,Dt=null,he=null,me=null,Oe=null,ke=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,f={},p={},_=new WeakMap,v=[],g=null,m=!1,A=null,y=null,T=null,O=null,I=null,U=null,V=null,Z=new ce(0,0,0),b=0,P=!1,at=null,ht=null,k=null,st=null,K=null,ot=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),it=!1,lt=0,St=n.getParameter(n.VERSION);St.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(St)[1]),it=lt>=1):St.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(St)[1]),it=lt>=2);let _t=null,zt={},ee=n.getParameter(n.SCISSOR_BOX),j=n.getParameter(n.VIEWPORT),pt=new Ee().fromArray(ee),xt=new Ee().fromArray(j);function Wt(H,Rt,J,At){let Dt=new Uint8Array(4),he=n.createTexture();n.bindTexture(H,he),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let me=0;me<J;me++)i&&(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)?n.texImage3D(Rt,0,n.RGBA,1,1,At,0,n.RGBA,n.UNSIGNED_BYTE,Dt):n.texImage2D(Rt+me,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Dt);return he}let Nt={};Nt[n.TEXTURE_2D]=Wt(n.TEXTURE_2D,n.TEXTURE_2D,1),Nt[n.TEXTURE_CUBE_MAP]=Wt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Nt[n.TEXTURE_2D_ARRAY]=Wt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Nt[n.TEXTURE_3D]=Wt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Pt(n.DEPTH_TEST),l.setFunc(Xo),Ot(!1),Ht(Lh),Pt(n.CULL_FACE),ut(Li);function Pt(H){f[H]!==!0&&(n.enable(H),f[H]=!0)}function Vt(H){f[H]!==!1&&(n.disable(H),f[H]=!1)}function Ut(H,Rt){return p[H]!==Rt?(n.bindFramebuffer(H,Rt),p[H]=Rt,i&&(H===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Rt),H===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Rt)),!0):!1}function D(H,Rt){let J=v,At=!1;if(H){J=_.get(Rt),J===void 0&&(J=[],_.set(Rt,J));let Dt=H.textures;if(J.length!==Dt.length||J[0]!==n.COLOR_ATTACHMENT0){for(let he=0,me=Dt.length;he<me;he++)J[he]=n.COLOR_ATTACHMENT0+he;J.length=Dt.length,At=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,At=!0);if(At)if(e.isWebGL2)n.drawBuffers(J);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(J);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function wt(H){return g!==H?(n.useProgram(H),g=H,!0):!1}let Q={[ji]:n.FUNC_ADD,[Vd]:n.FUNC_SUBTRACT,[Hd]:n.FUNC_REVERSE_SUBTRACT};if(i)Q[Oh]=n.MIN,Q[Fh]=n.MAX;else{let H=t.get("EXT_blend_minmax");H!==null&&(Q[Oh]=H.MIN_EXT,Q[Fh]=H.MAX_EXT)}let yt={[Wd]:n.ZERO,[Xd]:n.ONE,[Yd]:n.SRC_COLOR,[Yl]:n.SRC_ALPHA,[jd]:n.SRC_ALPHA_SATURATE,[Jd]:n.DST_COLOR,[Zd]:n.DST_ALPHA,[qd]:n.ONE_MINUS_SRC_COLOR,[ql]:n.ONE_MINUS_SRC_ALPHA,[Kd]:n.ONE_MINUS_DST_COLOR,[$d]:n.ONE_MINUS_DST_ALPHA,[Qd]:n.CONSTANT_COLOR,[tp]:n.ONE_MINUS_CONSTANT_COLOR,[ep]:n.CONSTANT_ALPHA,[np]:n.ONE_MINUS_CONSTANT_ALPHA};function ut(H,Rt,J,At,Dt,he,me,Oe,ke,d){if(H===Li){m===!0&&(Vt(n.BLEND),m=!1);return}if(m===!1&&(Pt(n.BLEND),m=!0),H!==Gd){if(H!==A||d!==P){if((y!==ji||I!==ji)&&(n.blendEquation(n.FUNC_ADD),y=ji,I=ji),d)switch(H){case Zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Uh:n.blendFunc(n.ONE,n.ONE);break;case Dh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Uh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Dh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}T=null,O=null,U=null,V=null,Z.set(0,0,0),b=0,A=H,P=d}return}Dt=Dt||Rt,he=he||J,me=me||At,(Rt!==y||Dt!==I)&&(n.blendEquationSeparate(Q[Rt],Q[Dt]),y=Rt,I=Dt),(J!==T||At!==O||he!==U||me!==V)&&(n.blendFuncSeparate(yt[J],yt[At],yt[he],yt[me]),T=J,O=At,U=he,V=me),(Oe.equals(Z)===!1||ke!==b)&&(n.blendColor(Oe.r,Oe.g,Oe.b,ke),Z.copy(Oe),b=ke),A=H,P=!1}function Bt(H,Rt){H.side===ln?Vt(n.CULL_FACE):Pt(n.CULL_FACE);let J=H.side===hn;Rt&&(J=!J),Ot(J),H.blending===Zs&&H.transparent===!1?ut(Li):ut(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),l.setFunc(H.depthFunc),l.setTest(H.depthTest),l.setMask(H.depthWrite),a.setMask(H.colorWrite);let At=H.stencilWrite;c.setTest(At),At&&(c.setMask(H.stencilWriteMask),c.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),c.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),C(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Pt(n.SAMPLE_ALPHA_TO_COVERAGE):Vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(H){at!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),at=H)}function Ht(H){H!==zd?(Pt(n.CULL_FACE),H!==ht&&(H===Lh?n.cullFace(n.BACK):H===Bd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Vt(n.CULL_FACE),ht=H}function re(H){H!==k&&(it&&n.lineWidth(H),k=H)}function C(H,Rt,J){H?(Pt(n.POLYGON_OFFSET_FILL),(st!==Rt||K!==J)&&(n.polygonOffset(Rt,J),st=Rt,K=J)):Vt(n.POLYGON_OFFSET_FILL)}function w(H){H?Pt(n.SCISSOR_TEST):Vt(n.SCISSOR_TEST)}function tt(H){H===void 0&&(H=n.TEXTURE0+ot-1),_t!==H&&(n.activeTexture(H),_t=H)}function rt(H,Rt,J){J===void 0&&(_t===null?J=n.TEXTURE0+ot-1:J=_t);let At=zt[J];At===void 0&&(At={type:void 0,texture:void 0},zt[J]=At),(At.type!==H||At.texture!==Rt)&&(_t!==J&&(n.activeTexture(J),_t=J),n.bindTexture(H,Rt||Nt[H]),At.type=H,At.texture=Rt)}function gt(){let H=zt[_t];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function $(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ft(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Mt(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Tt(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function vt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ne(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function bt(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function be(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function te(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ct(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Yt(H){pt.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),pt.copy(H))}function qt(H){xt.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),xt.copy(H))}function Kt(H,Rt){let J=u.get(Rt);J===void 0&&(J=new WeakMap,u.set(Rt,J));let At=J.get(H);At===void 0&&(At=n.getUniformBlockIndex(Rt,H.name),J.set(H,At))}function Zt(H,Rt){let At=u.get(Rt).get(H);h.get(Rt)!==At&&(n.uniformBlockBinding(Rt,At,H.__bindingPointIndex),h.set(Rt,At))}function pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},_t=null,zt={},p={},_=new WeakMap,v=[],g=null,m=!1,A=null,y=null,T=null,O=null,I=null,U=null,V=null,Z=new ce(0,0,0),b=0,P=!1,at=null,ht=null,k=null,st=null,K=null,pt.set(0,0,n.canvas.width,n.canvas.height),xt.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Pt,disable:Vt,bindFramebuffer:Ut,drawBuffers:D,useProgram:wt,setBlending:ut,setMaterial:Bt,setFlipSided:Ot,setCullFace:Ht,setLineWidth:re,setPolygonOffset:C,setScissorTest:w,activeTexture:tt,bindTexture:rt,unbindTexture:gt,compressedTexImage2D:$,compressedTexImage3D:Ft,texImage2D:te,texImage3D:Ct,updateUBOMapping:Kt,uniformBlockBinding:Zt,texStorage2D:bt,texStorage3D:be,texSubImage2D:Mt,texSubImage3D:Tt,compressedTexSubImage2D:vt,compressedTexSubImage3D:ne,scissor:Yt,viewport:qt,reset:pe}}function Ax(n,t,e,i,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new mt,u=new WeakMap,f,p=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,w){return _?new OffscreenCanvas(C,w):jo("canvas")}function g(C,w,tt,rt){let gt=1,$=re(C);if(($.width>rt||$.height>rt)&&(gt=rt/Math.max($.width,$.height)),gt<1||w===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Ft=w?tc:Math.floor,Mt=Ft(gt*$.width),Tt=Ft(gt*$.height);f===void 0&&(f=v(Mt,Tt));let vt=tt?v(Mt,Tt):f;return vt.width=Mt,vt.height=Tt,vt.getContext("2d").drawImage(C,0,0,Mt,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+Mt+"x"+Tt+")."),vt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),C;return C}function m(C){let w=re(C);return mu(w.width)&&mu(w.height)}function A(C){return a?!1:C.wrapS!==_n||C.wrapT!==_n||C.minFilter!==Ke&&C.minFilter!==Mn}function y(C,w){return C.generateMipmaps&&w&&C.minFilter!==Ke&&C.minFilter!==Mn}function T(C){n.generateMipmap(C)}function O(C,w,tt,rt,gt=!1){if(a===!1)return w;if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let $=w;if(w===n.RED&&(tt===n.FLOAT&&($=n.R32F),tt===n.HALF_FLOAT&&($=n.R16F),tt===n.UNSIGNED_BYTE&&($=n.R8)),w===n.RED_INTEGER&&(tt===n.UNSIGNED_BYTE&&($=n.R8UI),tt===n.UNSIGNED_SHORT&&($=n.R16UI),tt===n.UNSIGNED_INT&&($=n.R32UI),tt===n.BYTE&&($=n.R8I),tt===n.SHORT&&($=n.R16I),tt===n.INT&&($=n.R32I)),w===n.RG&&(tt===n.FLOAT&&($=n.RG32F),tt===n.HALF_FLOAT&&($=n.RG16F),tt===n.UNSIGNED_BYTE&&($=n.RG8)),w===n.RG_INTEGER&&(tt===n.UNSIGNED_BYTE&&($=n.RG8UI),tt===n.UNSIGNED_SHORT&&($=n.RG16UI),tt===n.UNSIGNED_INT&&($=n.RG32UI),tt===n.BYTE&&($=n.RG8I),tt===n.SHORT&&($=n.RG16I),tt===n.INT&&($=n.RG32I)),w===n.RGBA){let Ft=gt?Zo:xe.getTransfer(rt);tt===n.FLOAT&&($=n.RGBA32F),tt===n.HALF_FLOAT&&($=n.RGBA16F),tt===n.UNSIGNED_BYTE&&($=Ft===we?n.SRGB8_ALPHA8:n.RGBA8),tt===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),tt===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function I(C,w,tt){return y(C,tt)===!0||C.isFramebufferTexture&&C.minFilter!==Ke&&C.minFilter!==Mn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function U(C){return C===Ke||C===zh||C===gr?n.NEAREST:n.LINEAR}function V(C){let w=C.target;w.removeEventListener("dispose",V),b(w),w.isVideoTexture&&u.delete(w)}function Z(C){let w=C.target;w.removeEventListener("dispose",Z),at(w)}function b(C){let w=i.get(C);if(w.__webglInit===void 0)return;let tt=C.source,rt=p.get(tt);if(rt){let gt=rt[w.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&P(C),Object.keys(rt).length===0&&p.delete(tt)}i.remove(C)}function P(C){let w=i.get(C);n.deleteTexture(w.__webglTexture);let tt=C.source,rt=p.get(tt);delete rt[w.__cacheKey],o.memory.textures--}function at(C){let w=i.get(C);if(C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(w.__webglFramebuffer[rt]))for(let gt=0;gt<w.__webglFramebuffer[rt].length;gt++)n.deleteFramebuffer(w.__webglFramebuffer[rt][gt]);else n.deleteFramebuffer(w.__webglFramebuffer[rt]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[rt])}else{if(Array.isArray(w.__webglFramebuffer))for(let rt=0;rt<w.__webglFramebuffer.length;rt++)n.deleteFramebuffer(w.__webglFramebuffer[rt]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let rt=0;rt<w.__webglColorRenderbuffer.length;rt++)w.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[rt]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let tt=C.textures;for(let rt=0,gt=tt.length;rt<gt;rt++){let $=i.get(tt[rt]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(tt[rt])}i.remove(C)}let ht=0;function k(){ht=0}function st(){let C=ht;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),ht+=1,C}function K(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function ot(C,w){let tt=i.get(C);if(C.isVideoTexture&&Ot(C),C.isRenderTargetTexture===!1&&C.version>0&&tt.__version!==C.version){let rt=C.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xt(tt,C,w);return}}e.bindTexture(n.TEXTURE_2D,tt.__webglTexture,n.TEXTURE0+w)}function it(C,w){let tt=i.get(C);if(C.version>0&&tt.__version!==C.version){xt(tt,C,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,tt.__webglTexture,n.TEXTURE0+w)}function lt(C,w){let tt=i.get(C);if(C.version>0&&tt.__version!==C.version){xt(tt,C,w);return}e.bindTexture(n.TEXTURE_3D,tt.__webglTexture,n.TEXTURE0+w)}function St(C,w){let tt=i.get(C);if(C.version>0&&tt.__version!==C.version){Wt(tt,C,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture,n.TEXTURE0+w)}let _t={[Ir]:n.REPEAT,[_n]:n.CLAMP_TO_EDGE,[Jl]:n.MIRRORED_REPEAT},zt={[Ke]:n.NEAREST,[zh]:n.NEAREST_MIPMAP_NEAREST,[gr]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[al]:n.LINEAR_MIPMAP_NEAREST,[ts]:n.LINEAR_MIPMAP_LINEAR},ee={[Cp]:n.NEVER,[Np]:n.ALWAYS,[Pp]:n.LESS,[wf]:n.LEQUAL,[Ip]:n.EQUAL,[Dp]:n.GEQUAL,[Lp]:n.GREATER,[Up]:n.NOTEQUAL};function j(C,w,tt){if(w.type===Qn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Mn||w.magFilter===al||w.magFilter===gr||w.magFilter===ts||w.minFilter===Mn||w.minFilter===al||w.minFilter===gr||w.minFilter===ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),tt?(n.texParameteri(C,n.TEXTURE_WRAP_S,_t[w.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,_t[w.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,_t[w.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,zt[w.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,zt[w.minFilter])):(n.texParameteri(C,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(C,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(w.wrapS!==_n||w.wrapT!==_n)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(C,n.TEXTURE_MAG_FILTER,U(w.magFilter)),n.texParameteri(C,n.TEXTURE_MIN_FILTER,U(w.minFilter)),w.minFilter!==Ke&&w.minFilter!==Mn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ee[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ke||w.minFilter!==gr&&w.minFilter!==ts||w.type===Qn&&t.has("OES_texture_float_linear")===!1||a===!1&&w.type===Lr&&t.has("OES_texture_half_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function pt(C,w){let tt=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",V));let rt=w.source,gt=p.get(rt);gt===void 0&&(gt={},p.set(rt,gt));let $=K(w);if($!==C.__cacheKey){gt[$]===void 0&&(gt[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,tt=!0),gt[$].usedTimes++;let Ft=gt[C.__cacheKey];Ft!==void 0&&(gt[C.__cacheKey].usedTimes--,Ft.usedTimes===0&&P(w)),C.__cacheKey=$,C.__webglTexture=gt[$].texture}return tt}function xt(C,w,tt){let rt=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(rt=n.TEXTURE_3D);let gt=pt(C,w),$=w.source;e.bindTexture(rt,C.__webglTexture,n.TEXTURE0+tt);let Ft=i.get($);if($.version!==Ft.__version||gt===!0){e.activeTexture(n.TEXTURE0+tt);let Mt=xe.getPrimaries(xe.workingColorSpace),Tt=w.colorSpace===Pi?null:xe.getPrimaries(w.colorSpace),vt=w.colorSpace===Pi||Mt===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let ne=A(w)&&m(w.image)===!1,bt=g(w.image,ne,!1,s.maxTextureSize);bt=Ht(w,bt);let be=m(bt)||a,te=r.convert(w.format,w.colorSpace),Ct=r.convert(w.type),Yt=O(w.internalFormat,te,Ct,w.colorSpace,w.isVideoTexture);j(rt,w,be);let qt,Kt=w.mipmaps,Zt=a&&w.isVideoTexture!==!0&&Yt!==Sf,pe=Ft.__version===void 0||gt===!0,H=$.dataReady,Rt=I(w,bt,be);if(w.isDepthTexture)Yt=n.DEPTH_COMPONENT,a?w.type===Qn?Yt=n.DEPTH_COMPONENT32F:w.type===Ii?Yt=n.DEPTH_COMPONENT24:w.type===ns?Yt=n.DEPTH24_STENCIL8:Yt=n.DEPTH_COMPONENT16:w.type===Qn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===is&&Yt===n.DEPTH_COMPONENT&&w.type!==Vc&&w.type!==Ii&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=Ii,Ct=r.convert(w.type)),w.format===Qs&&Yt===n.DEPTH_COMPONENT&&(Yt=n.DEPTH_STENCIL,w.type!==ns&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=ns,Ct=r.convert(w.type))),pe&&(Zt?e.texStorage2D(n.TEXTURE_2D,1,Yt,bt.width,bt.height):e.texImage2D(n.TEXTURE_2D,0,Yt,bt.width,bt.height,0,te,Ct,null));else if(w.isDataTexture)if(Kt.length>0&&be){Zt&&pe&&e.texStorage2D(n.TEXTURE_2D,Rt,Yt,Kt[0].width,Kt[0].height);for(let J=0,At=Kt.length;J<At;J++)qt=Kt[J],Zt?H&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,qt.width,qt.height,te,Ct,qt.data):e.texImage2D(n.TEXTURE_2D,J,Yt,qt.width,qt.height,0,te,Ct,qt.data);w.generateMipmaps=!1}else Zt?(pe&&e.texStorage2D(n.TEXTURE_2D,Rt,Yt,bt.width,bt.height),H&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt.width,bt.height,te,Ct,bt.data)):e.texImage2D(n.TEXTURE_2D,0,Yt,bt.width,bt.height,0,te,Ct,bt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Zt&&pe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,Yt,Kt[0].width,Kt[0].height,bt.depth);for(let J=0,At=Kt.length;J<At;J++)qt=Kt[J],w.format!==Yn?te!==null?Zt?H&&e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,qt.width,qt.height,bt.depth,te,qt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,Yt,qt.width,qt.height,bt.depth,0,qt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?H&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,qt.width,qt.height,bt.depth,te,Ct,qt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,J,Yt,qt.width,qt.height,bt.depth,0,te,Ct,qt.data)}else{Zt&&pe&&e.texStorage2D(n.TEXTURE_2D,Rt,Yt,Kt[0].width,Kt[0].height);for(let J=0,At=Kt.length;J<At;J++)qt=Kt[J],w.format!==Yn?te!==null?Zt?H&&e.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,qt.width,qt.height,te,qt.data):e.compressedTexImage2D(n.TEXTURE_2D,J,Yt,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?H&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,qt.width,qt.height,te,Ct,qt.data):e.texImage2D(n.TEXTURE_2D,J,Yt,qt.width,qt.height,0,te,Ct,qt.data)}else if(w.isDataArrayTexture)Zt?(pe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,Yt,bt.width,bt.height,bt.depth),H&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,te,Ct,bt.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,Yt,bt.width,bt.height,bt.depth,0,te,Ct,bt.data);else if(w.isData3DTexture)Zt?(pe&&e.texStorage3D(n.TEXTURE_3D,Rt,Yt,bt.width,bt.height,bt.depth),H&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,te,Ct,bt.data)):e.texImage3D(n.TEXTURE_3D,0,Yt,bt.width,bt.height,bt.depth,0,te,Ct,bt.data);else if(w.isFramebufferTexture){if(pe)if(Zt)e.texStorage2D(n.TEXTURE_2D,Rt,Yt,bt.width,bt.height);else{let J=bt.width,At=bt.height;for(let Dt=0;Dt<Rt;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,Yt,J,At,0,te,Ct,null),J>>=1,At>>=1}}else if(Kt.length>0&&be){if(Zt&&pe){let J=re(Kt[0]);e.texStorage2D(n.TEXTURE_2D,Rt,Yt,J.width,J.height)}for(let J=0,At=Kt.length;J<At;J++)qt=Kt[J],Zt?H&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,te,Ct,qt):e.texImage2D(n.TEXTURE_2D,J,Yt,te,Ct,qt);w.generateMipmaps=!1}else if(Zt){if(pe){let J=re(bt);e.texStorage2D(n.TEXTURE_2D,Rt,Yt,J.width,J.height)}H&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,te,Ct,bt)}else e.texImage2D(n.TEXTURE_2D,0,Yt,te,Ct,bt);y(w,be)&&T(rt),Ft.__version=$.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Wt(C,w,tt){if(w.image.length!==6)return;let rt=pt(C,w),gt=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+tt);let $=i.get(gt);if(gt.version!==$.__version||rt===!0){e.activeTexture(n.TEXTURE0+tt);let Ft=xe.getPrimaries(xe.workingColorSpace),Mt=w.colorSpace===Pi?null:xe.getPrimaries(w.colorSpace),Tt=w.colorSpace===Pi||Ft===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let vt=w.isCompressedTexture||w.image[0].isCompressedTexture,ne=w.image[0]&&w.image[0].isDataTexture,bt=[];for(let J=0;J<6;J++)!vt&&!ne?bt[J]=g(w.image[J],!1,!0,s.maxCubemapSize):bt[J]=ne?w.image[J].image:w.image[J],bt[J]=Ht(w,bt[J]);let be=bt[0],te=m(be)||a,Ct=r.convert(w.format,w.colorSpace),Yt=r.convert(w.type),qt=O(w.internalFormat,Ct,Yt,w.colorSpace),Kt=a&&w.isVideoTexture!==!0,Zt=$.__version===void 0||rt===!0,pe=gt.dataReady,H=I(w,be,te);j(n.TEXTURE_CUBE_MAP,w,te);let Rt;if(vt){Kt&&Zt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,H,qt,be.width,be.height);for(let J=0;J<6;J++){Rt=bt[J].mipmaps;for(let At=0;At<Rt.length;At++){let Dt=Rt[At];w.format!==Yn?Ct!==null?Kt?pe&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,At,0,0,Dt.width,Dt.height,Ct,Dt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,At,qt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?pe&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,At,0,0,Dt.width,Dt.height,Ct,Yt,Dt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,At,qt,Dt.width,Dt.height,0,Ct,Yt,Dt.data)}}}else{if(Rt=w.mipmaps,Kt&&Zt){Rt.length>0&&H++;let J=re(bt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,H,qt,J.width,J.height)}for(let J=0;J<6;J++)if(ne){Kt?pe&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,bt[J].width,bt[J].height,Ct,Yt,bt[J].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qt,bt[J].width,bt[J].height,0,Ct,Yt,bt[J].data);for(let At=0;At<Rt.length;At++){let he=Rt[At].image[J].image;Kt?pe&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,At+1,0,0,he.width,he.height,Ct,Yt,he.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,At+1,qt,he.width,he.height,0,Ct,Yt,he.data)}}else{Kt?pe&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ct,Yt,bt[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,qt,Ct,Yt,bt[J]);for(let At=0;At<Rt.length;At++){let Dt=Rt[At];Kt?pe&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,At+1,0,0,Ct,Yt,Dt.image[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,At+1,qt,Ct,Yt,Dt.image[J])}}}y(w,te)&&T(n.TEXTURE_CUBE_MAP),$.__version=gt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Nt(C,w,tt,rt,gt,$){let Ft=r.convert(tt.format,tt.colorSpace),Mt=r.convert(tt.type),Tt=O(tt.internalFormat,Ft,Mt,tt.colorSpace);if(!i.get(w).__hasExternalTextures){let ne=Math.max(1,w.width>>$),bt=Math.max(1,w.height>>$);gt===n.TEXTURE_3D||gt===n.TEXTURE_2D_ARRAY?e.texImage3D(gt,$,Tt,ne,bt,w.depth,0,Ft,Mt,null):e.texImage2D(gt,$,Tt,ne,bt,0,Ft,Mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),Bt(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,gt,i.get(tt).__webglTexture,0,ut(w)):(gt===n.TEXTURE_2D||gt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,gt,i.get(tt).__webglTexture,$),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Pt(C,w,tt){if(n.bindRenderbuffer(n.RENDERBUFFER,C),w.depthBuffer&&!w.stencilBuffer){let rt=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(tt||Bt(w)){let gt=w.depthTexture;gt&&gt.isDepthTexture&&(gt.type===Qn?rt=n.DEPTH_COMPONENT32F:gt.type===Ii&&(rt=n.DEPTH_COMPONENT24));let $=ut(w);Bt(w)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$,rt,w.width,w.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,$,rt,w.width,w.height)}else n.renderbufferStorage(n.RENDERBUFFER,rt,w.width,w.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,C)}else if(w.depthBuffer&&w.stencilBuffer){let rt=ut(w);tt&&Bt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,n.DEPTH24_STENCIL8,w.width,w.height):Bt(w)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt,n.DEPTH24_STENCIL8,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,C)}else{let rt=w.textures;for(let gt=0;gt<rt.length;gt++){let $=rt[gt],Ft=r.convert($.format,$.colorSpace),Mt=r.convert($.type),Tt=O($.internalFormat,Ft,Mt,$.colorSpace),vt=ut(w);tt&&Bt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt,Tt,w.width,w.height):Bt(w)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt,Tt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Tt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Vt(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ot(w.depthTexture,0);let rt=i.get(w.depthTexture).__webglTexture,gt=ut(w);if(w.depthTexture.format===is)Bt(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,gt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(w.depthTexture.format===Qs)Bt(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,gt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Ut(C){let w=i.get(C),tt=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");Vt(w.__webglFramebuffer,C)}else if(tt){w.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[rt]),w.__webglDepthbuffer[rt]=n.createRenderbuffer(),Pt(w.__webglDepthbuffer[rt],C,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=n.createRenderbuffer(),Pt(w.__webglDepthbuffer,C,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function D(C,w,tt){let rt=i.get(C);w!==void 0&&Nt(rt.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),tt!==void 0&&Ut(C)}function wt(C){let w=C.texture,tt=i.get(C),rt=i.get(w);C.addEventListener("dispose",Z);let gt=C.textures,$=C.isWebGLCubeRenderTarget===!0,Ft=gt.length>1,Mt=m(C)||a;if(Ft||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=w.version,o.memory.textures++),$){tt.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(a&&w.mipmaps&&w.mipmaps.length>0){tt.__webglFramebuffer[Tt]=[];for(let vt=0;vt<w.mipmaps.length;vt++)tt.__webglFramebuffer[Tt][vt]=n.createFramebuffer()}else tt.__webglFramebuffer[Tt]=n.createFramebuffer()}else{if(a&&w.mipmaps&&w.mipmaps.length>0){tt.__webglFramebuffer=[];for(let Tt=0;Tt<w.mipmaps.length;Tt++)tt.__webglFramebuffer[Tt]=n.createFramebuffer()}else tt.__webglFramebuffer=n.createFramebuffer();if(Ft)if(s.drawBuffers)for(let Tt=0,vt=gt.length;Tt<vt;Tt++){let ne=i.get(gt[Tt]);ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture(),o.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&C.samples>0&&Bt(C)===!1){tt.__webglMultisampledFramebuffer=n.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let Tt=0;Tt<gt.length;Tt++){let vt=gt[Tt];tt.__webglColorRenderbuffer[Tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,tt.__webglColorRenderbuffer[Tt]);let ne=r.convert(vt.format,vt.colorSpace),bt=r.convert(vt.type),be=O(vt.internalFormat,ne,bt,vt.colorSpace,C.isXRRenderTarget===!0),te=ut(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,te,be,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,tt.__webglColorRenderbuffer[Tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(tt.__webglDepthRenderbuffer=n.createRenderbuffer(),Pt(tt.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),j(n.TEXTURE_CUBE_MAP,w,Mt);for(let Tt=0;Tt<6;Tt++)if(a&&w.mipmaps&&w.mipmaps.length>0)for(let vt=0;vt<w.mipmaps.length;vt++)Nt(tt.__webglFramebuffer[Tt][vt],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,vt);else Nt(tt.__webglFramebuffer[Tt],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);y(w,Mt)&&T(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let Tt=0,vt=gt.length;Tt<vt;Tt++){let ne=gt[Tt],bt=i.get(ne);e.bindTexture(n.TEXTURE_2D,bt.__webglTexture),j(n.TEXTURE_2D,ne,Mt),Nt(tt.__webglFramebuffer,C,ne,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,0),y(ne,Mt)&&T(n.TEXTURE_2D)}e.unbindTexture()}else{let Tt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(a?Tt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Tt,rt.__webglTexture),j(Tt,w,Mt),a&&w.mipmaps&&w.mipmaps.length>0)for(let vt=0;vt<w.mipmaps.length;vt++)Nt(tt.__webglFramebuffer[vt],C,w,n.COLOR_ATTACHMENT0,Tt,vt);else Nt(tt.__webglFramebuffer,C,w,n.COLOR_ATTACHMENT0,Tt,0);y(w,Mt)&&T(Tt),e.unbindTexture()}C.depthBuffer&&Ut(C)}function Q(C){let w=m(C)||a,tt=C.textures;for(let rt=0,gt=tt.length;rt<gt;rt++){let $=tt[rt];if(y($,w)){let Ft=C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Mt=i.get($).__webglTexture;e.bindTexture(Ft,Mt),T(Ft),e.unbindTexture()}}}function yt(C){if(a&&C.samples>0&&Bt(C)===!1){let w=C.textures,tt=C.width,rt=C.height,gt=n.COLOR_BUFFER_BIT,$=[],Ft=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=i.get(C),Tt=w.length>1;if(Tt)for(let vt=0;vt<w.length;vt++)e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let vt=0;vt<w.length;vt++){$.push(n.COLOR_ATTACHMENT0+vt),C.depthBuffer&&$.push(Ft);let ne=Mt.__ignoreDepthValues!==void 0?Mt.__ignoreDepthValues:!1;if(ne===!1&&(C.depthBuffer&&(gt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&(gt|=n.STENCIL_BUFFER_BIT)),Tt&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[vt]),ne===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Ft]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Ft])),Tt){let bt=i.get(w[vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,bt,0)}n.blitFramebuffer(0,0,tt,rt,0,0,tt,rt,gt,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Tt)for(let vt=0;vt<w.length;vt++){e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[vt]);let ne=i.get(w[vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,ne,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}}function ut(C){return Math.min(s.maxSamples,C.samples)}function Bt(C){let w=i.get(C);return a&&C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ot(C){let w=o.render.frame;u.get(C)!==w&&(u.set(C,w),C.update())}function Ht(C,w){let tt=C.colorSpace,rt=C.format,gt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===jl||tt!==Fi&&tt!==Pi&&(xe.getTransfer(tt)===we?a===!1?t.has("EXT_sRGB")===!0&&rt===Yn?(C.format=jl,C.minFilter=Mn,C.generateMipmaps=!1):w=Qo.sRGBToLinear(w):(rt!==Yn||gt!==Ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),w}function re(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=st,this.resetTextureUnits=k,this.setTexture2D=ot,this.setTexture2DArray=it,this.setTexture3D=lt,this.setTextureCube=St,this.rebindTextures=D,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=Bt}function Ex(n,t,e){let i=e.isWebGL2;function s(r,o=Pi){let a,l=xe.getTransfer(o);if(r===Ui)return n.UNSIGNED_BYTE;if(r===_f)return n.UNSIGNED_SHORT_4_4_4_4;if(r===xf)return n.UNSIGNED_SHORT_5_5_5_1;if(r===yp)return n.BYTE;if(r===vp)return n.SHORT;if(r===Vc)return n.UNSIGNED_SHORT;if(r===gf)return n.INT;if(r===Ii)return n.UNSIGNED_INT;if(r===Qn)return n.FLOAT;if(r===Lr)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===bp)return n.ALPHA;if(r===Yn)return n.RGBA;if(r===Mp)return n.LUMINANCE;if(r===Sp)return n.LUMINANCE_ALPHA;if(r===is)return n.DEPTH_COMPONENT;if(r===Qs)return n.DEPTH_STENCIL;if(r===jl)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===yf)return n.RED;if(r===vf)return n.RED_INTEGER;if(r===wp)return n.RG;if(r===bf)return n.RG_INTEGER;if(r===Mf)return n.RGBA_INTEGER;if(r===ll||r===cl||r===hl||r===ul)if(l===we)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===ll)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===cl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===hl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ul)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===ll)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===cl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===hl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ul)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Bh||r===kh||r===Gh||r===Vh)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Bh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===kh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Gh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Vh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Sf)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Hh||r===Wh)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Hh)return l===we?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Wh)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Xh||r===Yh||r===qh||r===Zh||r===$h||r===Jh||r===Kh||r===jh||r===Qh||r===tu||r===eu||r===nu||r===iu||r===su)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Xh)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Yh)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===qh)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Zh)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===$h)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Jh)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Kh)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===jh)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Qh)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===tu)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===eu)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===nu)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===iu)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===su)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===fl||r===ru||r===ou)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===fl)return l===we?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ru)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ou)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Tp||r===au||r===lu||r===cu)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===fl)return a.COMPRESSED_RED_RGTC1_EXT;if(r===au)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===lu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===cu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ns?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var dc=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},cn=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rx={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,_=.005;c.inputState.pinching&&f>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new cn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Cx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Px=`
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

}`,pc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Sn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}render(t,e){if(this.texture!==null){if(this.mesh===null){let i=e.cameras[0].viewport,s=new ni({extensions:{fragDepth:!0},vertexShader:Cx,fragmentShader:Px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new ye(new Tn(20,20),s)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},mc=class extends Ni{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,_=null,v=new pc,g=e.getContextAttributes(),m=null,A=null,y=[],T=[],O=new mt,I=null,U=new an;U.layers.enable(1),U.viewport=new Ee;let V=new an;V.layers.enable(2),V.viewport=new Ee;let Z=[U,V],b=new dc;b.layers.enable(1),b.layers.enable(2);let P=null,at=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let pt=y[j];return pt===void 0&&(pt=new Er,y[j]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(j){let pt=y[j];return pt===void 0&&(pt=new Er,y[j]=pt),pt.getGripSpace()},this.getHand=function(j){let pt=y[j];return pt===void 0&&(pt=new Er,y[j]=pt),pt.getHandSpace()};function ht(j){let pt=T.indexOf(j.inputSource);if(pt===-1)return;let xt=y[pt];xt!==void 0&&(xt.update(j.inputSource,j.frame,c||o),xt.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){s.removeEventListener("select",ht),s.removeEventListener("selectstart",ht),s.removeEventListener("selectend",ht),s.removeEventListener("squeeze",ht),s.removeEventListener("squeezestart",ht),s.removeEventListener("squeezeend",ht),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",st);for(let j=0;j<y.length;j++){let pt=T[j];pt!==null&&(T[j]=null,y[j].disconnect(pt))}P=null,at=null,v.reset(),t.setRenderTarget(m),p=null,f=null,u=null,s=null,A=null,ee.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(O.width,O.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",ht),s.addEventListener("selectstart",ht),s.addEventListener("selectend",ht),s.addEventListener("squeeze",ht),s.addEventListener("squeezestart",ht),s.addEventListener("squeezeend",ht),s.addEventListener("end",k),s.addEventListener("inputsourceschange",st),g.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(O),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let pt={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new mi(p.framebufferWidth,p.framebufferHeight,{format:Yn,type:Ui,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let pt=null,xt=null,Wt=null;g.depth&&(Wt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=g.stencil?Qs:is,xt=g.stencil?ns:Ii);let Nt={colorFormat:e.RGBA8,depthFormat:Wt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Nt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),A=new mi(f.textureWidth,f.textureHeight,{format:Yn,type:Ui,depthTexture:new ca(f.textureWidth,f.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});let Pt=t.properties.get(A);Pt.__ignoreDepthValues=f.ignoreDepthValues}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ee.setContext(s),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function st(j){for(let pt=0;pt<j.removed.length;pt++){let xt=j.removed[pt],Wt=T.indexOf(xt);Wt>=0&&(T[Wt]=null,y[Wt].disconnect(xt))}for(let pt=0;pt<j.added.length;pt++){let xt=j.added[pt],Wt=T.indexOf(xt);if(Wt===-1){for(let Pt=0;Pt<y.length;Pt++)if(Pt>=T.length){T.push(xt),Wt=Pt;break}else if(T[Pt]===null){T[Pt]=xt,Wt=Pt;break}if(Wt===-1)break}let Nt=y[Wt];Nt&&Nt.connect(xt)}}let K=new F,ot=new F;function it(j,pt,xt){K.setFromMatrixPosition(pt.matrixWorld),ot.setFromMatrixPosition(xt.matrixWorld);let Wt=K.distanceTo(ot),Nt=pt.projectionMatrix.elements,Pt=xt.projectionMatrix.elements,Vt=Nt[14]/(Nt[10]-1),Ut=Nt[14]/(Nt[10]+1),D=(Nt[9]+1)/Nt[5],wt=(Nt[9]-1)/Nt[5],Q=(Nt[8]-1)/Nt[0],yt=(Pt[8]+1)/Pt[0],ut=Vt*Q,Bt=Vt*yt,Ot=Wt/(-Q+yt),Ht=Ot*-Q;pt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ht),j.translateZ(Ot),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert();let re=Vt+Ot,C=Ut+Ot,w=ut-Ht,tt=Bt+(Wt-Ht),rt=D*Ut/C*re,gt=wt*Ut/C*re;j.projectionMatrix.makePerspective(w,tt,rt,gt,re,C),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}function lt(j,pt){pt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(pt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;v.texture!==null&&(j.near=v.depthNear,j.far=v.depthFar),b.near=V.near=U.near=j.near,b.far=V.far=U.far=j.far,(P!==b.near||at!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),P=b.near,at=b.far,U.near=P,U.far=at,V.near=P,V.far=at,U.updateProjectionMatrix(),V.updateProjectionMatrix(),j.updateProjectionMatrix());let pt=j.parent,xt=b.cameras;lt(b,pt);for(let Wt=0;Wt<xt.length;Wt++)lt(xt[Wt],pt);xt.length===2?it(b,U,V):b.projectionMatrix.copy(U.projectionMatrix),St(j,b,pt)};function St(j,pt,xt){xt===null?j.matrix.copy(pt.matrixWorld):(j.matrix.copy(xt.matrixWorld),j.matrix.invert(),j.matrix.multiply(pt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(pt.projectionMatrix),j.projectionMatrixInverse.copy(pt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ql*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null};let _t=null;function zt(j,pt){if(h=pt.getViewerPose(c||o),_=pt,h!==null){let xt=h.views;p!==null&&(t.setRenderTargetFramebuffer(A,p.framebuffer),t.setRenderTarget(A));let Wt=!1;xt.length!==b.cameras.length&&(b.cameras.length=0,Wt=!0);for(let Pt=0;Pt<xt.length;Pt++){let Vt=xt[Pt],Ut=null;if(p!==null)Ut=p.getViewport(Vt);else{let wt=u.getViewSubImage(f,Vt);Ut=wt.viewport,Pt===0&&(t.setRenderTargetTextures(A,wt.colorTexture,f.ignoreDepthValues?void 0:wt.depthStencilTexture),t.setRenderTarget(A))}let D=Z[Pt];D===void 0&&(D=new an,D.layers.enable(Pt),D.viewport=new Ee,Z[Pt]=D),D.matrix.fromArray(Vt.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(Vt.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),Pt===0&&(b.matrix.copy(D.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Wt===!0&&b.cameras.push(D)}let Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")){let Pt=u.getDepthInformation(xt[0]);Pt&&Pt.isValid&&Pt.texture&&v.init(t,Pt,s.renderState)}}for(let xt=0;xt<y.length;xt++){let Wt=T[xt],Nt=y[xt];Wt!==null&&Nt!==void 0&&Nt.update(Wt,pt,c||o)}v.render(t,b),_t&&_t(j,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),_=null}let ee=new Cf;ee.setAnimationLoop(zt),this.setAnimationLoop=function(j){_t=j},this.dispose=function(){}}},Ji=new wn,Ix=new fe;function Lx(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Rf(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,A,y,T){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,T)):m.isMeshMatcapMaterial?(r(g,m),_(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,A,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===hn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===hn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let A=t.get(m),y=A.envMap,T=A.envMapRotation;if(y&&(g.envMap.value=y,Ji.copy(T),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),g.envMapRotation.value.setFromMatrix4(Ix.makeRotationFromEuler(Ji)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap){g.lightMap.value=m.lightMap;let O=n._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=m.lightMapIntensity*O,e(m.lightMap,g.lightMapTransform)}m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,A,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*A,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),t.get(m).envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,A){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&g.clearcoatNormalScale.value.negate())),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let A=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ux(n,t,e,i){let s={},r={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(A,y){let T=y.program;i.uniformBlockBinding(A,T)}function c(A,y){let T=s[A.id];T===void 0&&(_(A),T=h(A),s[A.id]=T,A.addEventListener("dispose",g));let O=y.program;i.updateUBOMapping(A,O);let I=t.render.frame;r[A.id]!==I&&(f(A),r[A.id]=I)}function h(A){let y=u();A.__bindingPointIndex=y;let T=n.createBuffer(),O=A.__size,I=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,O,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,T),T}function u(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(A){let y=s[A.id],T=A.uniforms,O=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let I=0,U=T.length;I<U;I++){let V=Array.isArray(T[I])?T[I]:[T[I]];for(let Z=0,b=V.length;Z<b;Z++){let P=V[Z];if(p(P,I,Z,O)===!0){let at=P.__offset,ht=Array.isArray(P.value)?P.value:[P.value],k=0;for(let st=0;st<ht.length;st++){let K=ht[st],ot=v(K);typeof K=="number"||typeof K=="boolean"?(P.__data[0]=K,n.bufferSubData(n.UNIFORM_BUFFER,at+k,P.__data)):K.isMatrix3?(P.__data[0]=K.elements[0],P.__data[1]=K.elements[1],P.__data[2]=K.elements[2],P.__data[3]=0,P.__data[4]=K.elements[3],P.__data[5]=K.elements[4],P.__data[6]=K.elements[5],P.__data[7]=0,P.__data[8]=K.elements[6],P.__data[9]=K.elements[7],P.__data[10]=K.elements[8],P.__data[11]=0):(K.toArray(P.__data,k),k+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,at,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(A,y,T,O){let I=A.value,U=y+"_"+T;if(O[U]===void 0)return typeof I=="number"||typeof I=="boolean"?O[U]=I:O[U]=I.clone(),!0;{let V=O[U];if(typeof I=="number"||typeof I=="boolean"){if(V!==I)return O[U]=I,!0}else if(V.equals(I)===!1)return V.copy(I),!0}return!1}function _(A){let y=A.uniforms,T=0,O=16;for(let U=0,V=y.length;U<V;U++){let Z=Array.isArray(y[U])?y[U]:[y[U]];for(let b=0,P=Z.length;b<P;b++){let at=Z[b],ht=Array.isArray(at.value)?at.value:[at.value];for(let k=0,st=ht.length;k<st;k++){let K=ht[k],ot=v(K),it=T%O;it!==0&&O-it<ot.boundary&&(T+=O-it),at.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),at.__offset=T,T+=ot.storage}}}let I=T%O;return I>0&&(T+=O-I),A.__size=T,A.__cache={},this}function v(A){let y={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(y.boundary=4,y.storage=4):A.isVector2?(y.boundary=8,y.storage=8):A.isVector3||A.isColor?(y.boundary=16,y.storage=12):A.isVector4?(y.boundary=16,y.storage=16):A.isMatrix3?(y.boundary=48,y.storage=48):A.isMatrix4?(y.boundary=64,y.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),y}function g(A){let y=A.target;y.removeEventListener("dispose",g);let T=o.indexOf(y.__bindingPointIndex);o.splice(T,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let A in s)n.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Nr=class{constructor(t={}){let{canvas:e=Fp(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=o;let p=new Uint32Array(4),_=new Int32Array(4),v=null,g=null,m=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=He,this._useLegacyLights=!1,this.toneMapping=ei,this.toneMappingExposure=1;let y=this,T=!1,O=0,I=0,U=null,V=-1,Z=null,b=new Ee,P=new Ee,at=null,ht=new ce(0),k=0,st=e.width,K=e.height,ot=1,it=null,lt=null,St=new Ee(0,0,st,K),_t=new Ee(0,0,st,K),zt=!1,ee=new Dr,j=!1,pt=!1,xt=null,Wt=new fe,Nt=new mt,Pt=new F,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ut(){return U===null?ot:1}let D=i;function wt(M,L){for(let B=0;B<M.length;B++){let X=M[B],W=e.getContext(X,L);if(W!==null)return W}return null}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r162"),e.addEventListener("webglcontextlost",pe,!1),e.addEventListener("webglcontextrestored",H,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),D===null){let L=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&L.shift(),D=wt(L,M),D===null)throw wt(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&D instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),D.getShaderPrecisionFormat===void 0&&(D.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Q,yt,ut,Bt,Ot,Ht,re,C,w,tt,rt,gt,$,Ft,Mt,Tt,vt,ne,bt,be,te,Ct,Yt,qt;function Kt(){Q=new $g(D),yt=new Hg(D,Q,t),Q.init(yt),Ct=new Ex(D,Q,yt),ut=new Tx(D,Q,yt),Bt=new jg(D),Ot=new dx,Ht=new Ax(D,Q,ut,Ot,yt,Ct,Bt),re=new Xg(y),C=new Zg(y),w=new sm(D,yt),Yt=new Gg(D,Q,w,yt),tt=new Jg(D,w,Bt,Yt),rt=new n_(D,tt,w,Bt),bt=new e_(D,yt,Ht),Tt=new Wg(Ot),gt=new fx(y,re,C,Q,yt,Yt,Tt),$=new Lx(y,Ot),Ft=new mx,Mt=new bx(Q,yt),ne=new kg(y,re,C,ut,rt,f,l),vt=new wx(y,rt,yt),qt=new Ux(D,Bt,yt,ut),be=new Vg(D,Q,Bt,yt),te=new Kg(D,Q,Bt,yt),Bt.programs=gt.programs,y.capabilities=yt,y.extensions=Q,y.properties=Ot,y.renderLists=Ft,y.shadowMap=vt,y.state=ut,y.info=Bt}Kt();let Zt=new mc(y,D);this.xr=Zt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let M=Q.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Q.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(M){M!==void 0&&(ot=M,this.setSize(st,K,!1))},this.getSize=function(M){return M.set(st,K)},this.setSize=function(M,L,B=!0){if(Zt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}st=M,K=L,e.width=Math.floor(M*ot),e.height=Math.floor(L*ot),B===!0&&(e.style.width=M+"px",e.style.height=L+"px"),this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(st*ot,K*ot).floor()},this.setDrawingBufferSize=function(M,L,B){st=M,K=L,ot=B,e.width=Math.floor(M*B),e.height=Math.floor(L*B),this.setViewport(0,0,M,L)},this.getCurrentViewport=function(M){return M.copy(b)},this.getViewport=function(M){return M.copy(St)},this.setViewport=function(M,L,B,X){M.isVector4?St.set(M.x,M.y,M.z,M.w):St.set(M,L,B,X),ut.viewport(b.copy(St).multiplyScalar(ot).round())},this.getScissor=function(M){return M.copy(_t)},this.setScissor=function(M,L,B,X){M.isVector4?_t.set(M.x,M.y,M.z,M.w):_t.set(M,L,B,X),ut.scissor(P.copy(_t).multiplyScalar(ot).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(M){ut.setScissorTest(zt=M)},this.setOpaqueSort=function(M){it=M},this.setTransparentSort=function(M){lt=M},this.getClearColor=function(M){return M.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor.apply(ne,arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha.apply(ne,arguments)},this.clear=function(M=!0,L=!0,B=!0){let X=0;if(M){let W=!1;if(U!==null){let Et=U.texture.format;W=Et===Mf||Et===bf||Et===vf}if(W){let Et=U.texture.type,kt=Et===Ui||Et===Ii||Et===Vc||Et===ns||Et===_f||Et===xf,Xt=ne.getClearColor(),Jt=ne.getClearAlpha(),ie=Xt.r,jt=Xt.g,Qt=Xt.b;kt?(p[0]=ie,p[1]=jt,p[2]=Qt,p[3]=Jt,D.clearBufferuiv(D.COLOR,0,p)):(_[0]=ie,_[1]=jt,_[2]=Qt,_[3]=Jt,D.clearBufferiv(D.COLOR,0,_))}else X|=D.COLOR_BUFFER_BIT}L&&(X|=D.DEPTH_BUFFER_BIT),B&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",H,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Ft.dispose(),Mt.dispose(),Ot.dispose(),re.dispose(),C.dispose(),rt.dispose(),Yt.dispose(),qt.dispose(),gt.dispose(),Zt.dispose(),Zt.removeEventListener("sessionstart",ke),Zt.removeEventListener("sessionend",d),xt&&(xt.dispose(),xt=null),x.stop()};function pe(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function H(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let M=Bt.autoReset,L=vt.enabled,B=vt.autoUpdate,X=vt.needsUpdate,W=vt.type;Kt(),Bt.autoReset=M,vt.enabled=L,vt.autoUpdate=B,vt.needsUpdate=X,vt.type=W}function Rt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function J(M){let L=M.target;L.removeEventListener("dispose",J),At(L)}function At(M){Dt(M),Ot.remove(M)}function Dt(M){let L=Ot.get(M).programs;L!==void 0&&(L.forEach(function(B){gt.releaseProgram(B)}),M.isShaderMaterial&&gt.releaseShaderCache(M))}this.renderBufferDirect=function(M,L,B,X,W,Et){L===null&&(L=Vt);let kt=W.isMesh&&W.matrixWorld.determinant()<0,Xt=ct(M,L,B,X,W);ut.setMaterial(X,kt);let Jt=B.index,ie=1;if(X.wireframe===!0){if(Jt=tt.getWireframeAttribute(B),Jt===void 0)return;ie=2}let jt=B.drawRange,Qt=B.attributes.position,ge=jt.start*ie,Me=(jt.start+jt.count)*ie;Et!==null&&(ge=Math.max(ge,Et.start*ie),Me=Math.min(Me,(Et.start+Et.count)*ie)),Jt!==null?(ge=Math.max(ge,0),Me=Math.min(Me,Jt.count)):Qt!=null&&(ge=Math.max(ge,0),Me=Math.min(Me,Qt.count));let Ge=Me-ge;if(Ge<0||Ge===1/0)return;Yt.setup(W,X,Xt,B,Jt);let ri,Pe=be;if(Jt!==null&&(ri=w.get(Jt),Pe=te,Pe.setIndex(ri)),W.isMesh)X.wireframe===!0?(ut.setLineWidth(X.wireframeLinewidth*Ut()),Pe.setMode(D.LINES)):Pe.setMode(D.TRIANGLES);else if(W.isLine){let oe=X.linewidth;oe===void 0&&(oe=1),ut.setLineWidth(oe*Ut()),W.isLineSegments?Pe.setMode(D.LINES):W.isLineLoop?Pe.setMode(D.LINE_LOOP):Pe.setMode(D.LINE_STRIP)}else W.isPoints?Pe.setMode(D.POINTS):W.isSprite&&Pe.setMode(D.TRIANGLES);if(W.isBatchedMesh)Pe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)Pe.renderInstances(ge,Ge,W.count);else if(B.isInstancedBufferGeometry){let oe=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,il=Math.min(B.instanceCount,oe);Pe.renderInstances(ge,Ge,il)}else Pe.render(ge,Ge)};function he(M,L,B){M.transparent===!0&&M.side===ln&&M.forceSinglePass===!1?(M.side=hn,M.needsUpdate=!0,G(M,L,B),M.side=Di,M.needsUpdate=!0,G(M,L,B),M.side=ln):G(M,L,B)}this.compile=function(M,L,B=null){B===null&&(B=M),g=Mt.get(B),g.init(),A.push(g),B.traverseVisible(function(W){W.isLight&&W.layers.test(L.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),M!==B&&M.traverseVisible(function(W){W.isLight&&W.layers.test(L.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),g.setupLights(y._useLegacyLights);let X=new Set;return M.traverse(function(W){let Et=W.material;if(Et)if(Array.isArray(Et))for(let kt=0;kt<Et.length;kt++){let Xt=Et[kt];he(Xt,B,W),X.add(Xt)}else he(Et,B,W),X.add(Et)}),A.pop(),g=null,X},this.compileAsync=function(M,L,B=null){let X=this.compile(M,L,B);return new Promise(W=>{function Et(){if(X.forEach(function(kt){Ot.get(kt).currentProgram.isReady()&&X.delete(kt)}),X.size===0){W(M);return}setTimeout(Et,10)}Q.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let me=null;function Oe(M){me&&me(M)}function ke(){x.stop()}function d(){x.start()}let x=new Cf;x.setAnimationLoop(Oe),typeof self<"u"&&x.setContext(self),this.setAnimationLoop=function(M){me=M,Zt.setAnimationLoop(M),M===null?x.stop():x.start()},Zt.addEventListener("sessionstart",ke),Zt.addEventListener("sessionend",d),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Zt.enabled===!0&&Zt.isPresenting===!0&&(Zt.cameraAutoUpdate===!0&&Zt.updateCamera(L),L=Zt.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,L,U),g=Mt.get(M,A.length),g.init(),A.push(g),Wt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),ee.setFromProjectionMatrix(Wt),pt=this.localClippingEnabled,j=Tt.init(this.clippingPlanes,pt),v=Ft.get(M,m.length),v.init(),m.push(v),S(M,L,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(it,lt),this.info.render.frame++,j===!0&&Tt.beginShadows();let B=g.state.shadowsArray;if(vt.render(B,M,L),j===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Zt.enabled===!1||Zt.isPresenting===!1||Zt.hasDepthSensing()===!1)&&ne.render(v,M),g.setupLights(y._useLegacyLights),L.isArrayCamera){let X=L.cameras;for(let W=0,Et=X.length;W<Et;W++){let kt=X[W];E(v,M,kt,kt.viewport)}}else E(v,M,L);U!==null&&(Ht.updateMultisampleRenderTarget(U),Ht.updateRenderTargetMipmap(U)),M.isScene===!0&&M.onAfterRender(y,M,L),Yt.resetDefaultState(),V=-1,Z=null,A.pop(),A.length>0?g=A[A.length-1]:g=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function S(M,L,B,X){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)B=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(L);else if(M.isLight)g.pushLight(M),M.castShadow&&g.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||ee.intersectsSprite(M)){X&&Pt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Wt);let kt=rt.update(M),Xt=M.material;Xt.visible&&v.push(M,kt,Xt,B,Pt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||ee.intersectsObject(M))){let kt=rt.update(M),Xt=M.material;if(X&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Pt.copy(M.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),Pt.copy(kt.boundingSphere.center)),Pt.applyMatrix4(M.matrixWorld).applyMatrix4(Wt)),Array.isArray(Xt)){let Jt=kt.groups;for(let ie=0,jt=Jt.length;ie<jt;ie++){let Qt=Jt[ie],ge=Xt[Qt.materialIndex];ge&&ge.visible&&v.push(M,kt,ge,B,Pt.z,Qt)}}else Xt.visible&&v.push(M,kt,Xt,B,Pt.z,null)}}let Et=M.children;for(let kt=0,Xt=Et.length;kt<Xt;kt++)S(Et[kt],L,B,X)}function E(M,L,B,X){let W=M.opaque,Et=M.transmissive,kt=M.transparent;g.setupLightsView(B),j===!0&&Tt.setGlobalState(y.clippingPlanes,B),Et.length>0&&R(W,Et,L,B),X&&ut.viewport(b.copy(X)),W.length>0&&N(W,L,B),Et.length>0&&N(Et,L,B),kt.length>0&&N(kt,L,B),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function R(M,L,B,X){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;let Et=yt.isWebGL2;xt===null&&(xt=new mi(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")?Lr:Ui,minFilter:ts,samples:Et?4:0})),y.getDrawingBufferSize(Nt),Et?xt.setSize(Nt.x,Nt.y):xt.setSize(tc(Nt.x),tc(Nt.y));let kt=y.getRenderTarget();y.setRenderTarget(xt),y.getClearColor(ht),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear();let Xt=y.toneMapping;y.toneMapping=ei,N(M,B,X),Ht.updateMultisampleRenderTarget(xt),Ht.updateRenderTargetMipmap(xt);let Jt=!1;for(let ie=0,jt=L.length;ie<jt;ie++){let Qt=L[ie],ge=Qt.object,Me=Qt.geometry,Ge=Qt.material,ri=Qt.group;if(Ge.side===ln&&ge.layers.test(X.layers)){let Pe=Ge.side;Ge.side=hn,Ge.needsUpdate=!0,z(ge,B,X,Me,Ge,ri),Ge.side=Pe,Ge.needsUpdate=!0,Jt=!0}}Jt===!0&&(Ht.updateMultisampleRenderTarget(xt),Ht.updateRenderTargetMipmap(xt)),y.setRenderTarget(kt),y.setClearColor(ht,k),y.toneMapping=Xt}function N(M,L,B){let X=L.isScene===!0?L.overrideMaterial:null;for(let W=0,Et=M.length;W<Et;W++){let kt=M[W],Xt=kt.object,Jt=kt.geometry,ie=X===null?kt.material:X,jt=kt.group;Xt.layers.test(B.layers)&&z(Xt,L,B,Jt,ie,jt)}}function z(M,L,B,X,W,Et){M.onBeforeRender(y,L,B,X,W,Et),M.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),W.onBeforeRender(y,L,B,X,M,Et),W.transparent===!0&&W.side===ln&&W.forceSinglePass===!1?(W.side=hn,W.needsUpdate=!0,y.renderBufferDirect(B,L,X,W,M,Et),W.side=Di,W.needsUpdate=!0,y.renderBufferDirect(B,L,X,W,M,Et),W.side=ln):y.renderBufferDirect(B,L,X,W,M,Et),M.onAfterRender(y,L,B,X,W,Et)}function G(M,L,B){L.isScene!==!0&&(L=Vt);let X=Ot.get(M),W=g.state.lights,Et=g.state.shadowsArray,kt=W.state.version,Xt=gt.getParameters(M,W.state,Et,L,B),Jt=gt.getProgramCacheKey(Xt),ie=X.programs;X.environment=M.isMeshStandardMaterial?L.environment:null,X.fog=L.fog,X.envMap=(M.isMeshStandardMaterial?C:re).get(M.envMap||X.environment),X.envMapRotation=X.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,ie===void 0&&(M.addEventListener("dispose",J),ie=new Map,X.programs=ie);let jt=ie.get(Jt);if(jt!==void 0){if(X.currentProgram===jt&&X.lightsStateVersion===kt)return q(M,Xt),jt}else Xt.uniforms=gt.getUniforms(M),M.onBuild(B,Xt,y),M.onBeforeCompile(Xt,y),jt=gt.acquireProgram(Xt,Jt),ie.set(Jt,jt),X.uniforms=Xt.uniforms;let Qt=X.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Qt.clippingPlanes=Tt.uniform),q(M,Xt),X.needsLights=dt(M),X.lightsStateVersion=kt,X.needsLights&&(Qt.ambientLightColor.value=W.state.ambient,Qt.lightProbe.value=W.state.probe,Qt.directionalLights.value=W.state.directional,Qt.directionalLightShadows.value=W.state.directionalShadow,Qt.spotLights.value=W.state.spot,Qt.spotLightShadows.value=W.state.spotShadow,Qt.rectAreaLights.value=W.state.rectArea,Qt.ltc_1.value=W.state.rectAreaLTC1,Qt.ltc_2.value=W.state.rectAreaLTC2,Qt.pointLights.value=W.state.point,Qt.pointLightShadows.value=W.state.pointShadow,Qt.hemisphereLights.value=W.state.hemi,Qt.directionalShadowMap.value=W.state.directionalShadowMap,Qt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Qt.spotShadowMap.value=W.state.spotShadowMap,Qt.spotLightMatrix.value=W.state.spotLightMatrix,Qt.spotLightMap.value=W.state.spotLightMap,Qt.pointShadowMap.value=W.state.pointShadowMap,Qt.pointShadowMatrix.value=W.state.pointShadowMatrix),X.currentProgram=jt,X.uniformsList=null,jt}function Y(M){if(M.uniformsList===null){let L=M.currentProgram.getUniforms();M.uniformsList=Js.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function q(M,L){let B=Ot.get(M);B.outputColorSpace=L.outputColorSpace,B.batching=L.batching,B.instancing=L.instancing,B.instancingColor=L.instancingColor,B.instancingMorph=L.instancingMorph,B.skinning=L.skinning,B.morphTargets=L.morphTargets,B.morphNormals=L.morphNormals,B.morphColors=L.morphColors,B.morphTargetsCount=L.morphTargetsCount,B.numClippingPlanes=L.numClippingPlanes,B.numIntersection=L.numClipIntersection,B.vertexAlphas=L.vertexAlphas,B.vertexTangents=L.vertexTangents,B.toneMapping=L.toneMapping}function ct(M,L,B,X,W){L.isScene!==!0&&(L=Vt),Ht.resetTextureUnits();let Et=L.fog,kt=X.isMeshStandardMaterial?L.environment:null,Xt=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Fi,Jt=(X.isMeshStandardMaterial?C:re).get(X.envMap||kt),ie=X.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,jt=!!B.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Qt=!!B.morphAttributes.position,ge=!!B.morphAttributes.normal,Me=!!B.morphAttributes.color,Ge=ei;X.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ge=y.toneMapping);let ri=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Pe=ri!==void 0?ri.length:0,oe=Ot.get(X),il=g.state.lights;if(j===!0&&(pt===!0||M!==Z)){let In=M===Z&&X.id===V;Tt.setState(X,M,In)}let Te=!1;X.version===oe.__version?(oe.needsLights&&oe.lightsStateVersion!==il.state.version||oe.outputColorSpace!==Xt||W.isBatchedMesh&&oe.batching===!1||!W.isBatchedMesh&&oe.batching===!0||W.isInstancedMesh&&oe.instancing===!1||!W.isInstancedMesh&&oe.instancing===!0||W.isSkinnedMesh&&oe.skinning===!1||!W.isSkinnedMesh&&oe.skinning===!0||W.isInstancedMesh&&oe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&oe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&oe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&oe.instancingMorph===!1&&W.morphTexture!==null||oe.envMap!==Jt||X.fog===!0&&oe.fog!==Et||oe.numClippingPlanes!==void 0&&(oe.numClippingPlanes!==Tt.numPlanes||oe.numIntersection!==Tt.numIntersection)||oe.vertexAlphas!==ie||oe.vertexTangents!==jt||oe.morphTargets!==Qt||oe.morphNormals!==ge||oe.morphColors!==Me||oe.toneMapping!==Ge||yt.isWebGL2===!0&&oe.morphTargetsCount!==Pe)&&(Te=!0):(Te=!0,oe.__version=X.version);let Hi=oe.currentProgram;Te===!0&&(Hi=G(X,L,W));let Ch=!1,mr=!1,sl=!1,sn=Hi.getUniforms(),Wi=oe.uniforms;if(ut.useProgram(Hi.program)&&(Ch=!0,mr=!0,sl=!0),X.id!==V&&(V=X.id,mr=!0),Ch||Z!==M){sn.setValue(D,"projectionMatrix",M.projectionMatrix),sn.setValue(D,"viewMatrix",M.matrixWorldInverse);let In=sn.map.cameraPosition;In!==void 0&&In.setValue(D,Pt.setFromMatrixPosition(M.matrixWorld)),yt.logarithmicDepthBuffer&&sn.setValue(D,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&sn.setValue(D,"isOrthographic",M.isOrthographicCamera===!0),Z!==M&&(Z=M,mr=!0,sl=!0)}if(W.isSkinnedMesh){sn.setOptional(D,W,"bindMatrix"),sn.setOptional(D,W,"bindMatrixInverse");let In=W.skeleton;In&&(yt.floatVertexTextures?(In.boneTexture===null&&In.computeBoneTexture(),sn.setValue(D,"boneTexture",In.boneTexture,Ht)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}W.isBatchedMesh&&(sn.setOptional(D,W,"batchingTexture"),sn.setValue(D,"batchingTexture",W._matricesTexture,Ht));let rl=B.morphAttributes;if((rl.position!==void 0||rl.normal!==void 0||rl.color!==void 0&&yt.isWebGL2===!0)&&bt.update(W,B,Hi),(mr||oe.receiveShadow!==W.receiveShadow)&&(oe.receiveShadow=W.receiveShadow,sn.setValue(D,"receiveShadow",W.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Wi.envMap.value=Jt,Wi.flipEnvMap.value=Jt.isCubeTexture&&Jt.isRenderTargetTexture===!1?-1:1),mr&&(sn.setValue(D,"toneMappingExposure",y.toneMappingExposure),oe.needsLights&&et(Wi,sl),Et&&X.fog===!0&&$.refreshFogUniforms(Wi,Et),$.refreshMaterialUniforms(Wi,X,ot,K,xt),Js.upload(D,Y(oe),Wi,Ht)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Js.upload(D,Y(oe),Wi,Ht),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&sn.setValue(D,"center",W.center),sn.setValue(D,"modelViewMatrix",W.modelViewMatrix),sn.setValue(D,"normalMatrix",W.normalMatrix),sn.setValue(D,"modelMatrix",W.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let In=X.uniformsGroups;for(let ol=0,Nd=In.length;ol<Nd;ol++)if(yt.isWebGL2){let Ph=In[ol];qt.update(Ph,Hi),qt.bind(Ph,Hi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Hi}function et(M,L){M.ambientLightColor.needsUpdate=L,M.lightProbe.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function dt(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(M,L,B){Ot.get(M.texture).__webglTexture=L,Ot.get(M.depthTexture).__webglTexture=B;let X=Ot.get(M);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=B===void 0,X.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,L){let B=Ot.get(M);B.__webglFramebuffer=L,B.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(M,L=0,B=0){U=M,O=L,I=B;let X=!0,W=null,Et=!1,kt=!1;if(M){let Jt=Ot.get(M);Jt.__useDefaultFramebuffer!==void 0?(ut.bindFramebuffer(D.FRAMEBUFFER,null),X=!1):Jt.__webglFramebuffer===void 0?Ht.setupRenderTarget(M):Jt.__hasExternalTextures&&Ht.rebindTextures(M,Ot.get(M.texture).__webglTexture,Ot.get(M.depthTexture).__webglTexture);let ie=M.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(kt=!0);let jt=Ot.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(jt[L])?W=jt[L][B]:W=jt[L],Et=!0):yt.isWebGL2&&M.samples>0&&Ht.useMultisampledRTT(M)===!1?W=Ot.get(M).__webglMultisampledFramebuffer:Array.isArray(jt)?W=jt[B]:W=jt,b.copy(M.viewport),P.copy(M.scissor),at=M.scissorTest}else b.copy(St).multiplyScalar(ot).floor(),P.copy(_t).multiplyScalar(ot).floor(),at=zt;if(ut.bindFramebuffer(D.FRAMEBUFFER,W)&&yt.drawBuffers&&X&&ut.drawBuffers(M,W),ut.viewport(b),ut.scissor(P),ut.setScissorTest(at),Et){let Jt=Ot.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+L,Jt.__webglTexture,B)}else if(kt){let Jt=Ot.get(M.texture),ie=L||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Jt.__webglTexture,B||0,ie)}V=-1},this.readRenderTargetPixels=function(M,L,B,X,W,Et,kt){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=Ot.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&kt!==void 0&&(Xt=Xt[kt]),Xt){ut.bindFramebuffer(D.FRAMEBUFFER,Xt);try{let Jt=M.texture,ie=Jt.format,jt=Jt.type;if(ie!==Yn&&Ct.convert(ie)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Qt=jt===Lr&&(Q.has("EXT_color_buffer_half_float")||yt.isWebGL2&&Q.has("EXT_color_buffer_float"));if(jt!==Ui&&Ct.convert(jt)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE)&&!(jt===Qn&&(yt.isWebGL2||Q.has("OES_texture_float")||Q.has("WEBGL_color_buffer_float")))&&!Qt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=M.width-X&&B>=0&&B<=M.height-W&&D.readPixels(L,B,X,W,Ct.convert(ie),Ct.convert(jt),Et)}finally{let Jt=U!==null?Ot.get(U).__webglFramebuffer:null;ut.bindFramebuffer(D.FRAMEBUFFER,Jt)}}},this.copyFramebufferToTexture=function(M,L,B=0){let X=Math.pow(2,-B),W=Math.floor(L.image.width*X),Et=Math.floor(L.image.height*X);Ht.setTexture2D(L,0),D.copyTexSubImage2D(D.TEXTURE_2D,B,0,0,M.x,M.y,W,Et),ut.unbindTexture()},this.copyTextureToTexture=function(M,L,B,X=0){let W=L.image.width,Et=L.image.height,kt=Ct.convert(B.format),Xt=Ct.convert(B.type);Ht.setTexture2D(B,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment),L.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,X,M.x,M.y,W,Et,kt,Xt,L.image.data):L.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,X,M.x,M.y,L.mipmaps[0].width,L.mipmaps[0].height,kt,L.mipmaps[0].data):D.texSubImage2D(D.TEXTURE_2D,X,M.x,M.y,kt,Xt,L.image),X===0&&B.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),ut.unbindTexture()},this.copyTextureToTexture3D=function(M,L,B,X,W=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Et=Math.round(M.max.x-M.min.x),kt=Math.round(M.max.y-M.min.y),Xt=M.max.z-M.min.z+1,Jt=Ct.convert(X.format),ie=Ct.convert(X.type),jt;if(X.isData3DTexture)Ht.setTexture3D(X,0),jt=D.TEXTURE_3D;else if(X.isDataArrayTexture||X.isCompressedArrayTexture)Ht.setTexture2DArray(X,0),jt=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,X.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,X.unpackAlignment);let Qt=D.getParameter(D.UNPACK_ROW_LENGTH),ge=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Me=D.getParameter(D.UNPACK_SKIP_PIXELS),Ge=D.getParameter(D.UNPACK_SKIP_ROWS),ri=D.getParameter(D.UNPACK_SKIP_IMAGES),Pe=B.isCompressedTexture?B.mipmaps[W]:B.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,Pe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Pe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,M.min.x),D.pixelStorei(D.UNPACK_SKIP_ROWS,M.min.y),D.pixelStorei(D.UNPACK_SKIP_IMAGES,M.min.z),B.isDataTexture||B.isData3DTexture?D.texSubImage3D(jt,W,L.x,L.y,L.z,Et,kt,Xt,Jt,ie,Pe.data):X.isCompressedArrayTexture?D.compressedTexSubImage3D(jt,W,L.x,L.y,L.z,Et,kt,Xt,Jt,Pe.data):D.texSubImage3D(jt,W,L.x,L.y,L.z,Et,kt,Xt,Jt,ie,Pe),D.pixelStorei(D.UNPACK_ROW_LENGTH,Qt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ge),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Me),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ge),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ri),W===0&&X.generateMipmaps&&D.generateMipmap(jt),ut.unbindTexture()},this.initTexture=function(M){M.isCubeTexture?Ht.setTextureCube(M,0):M.isData3DTexture?Ht.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ht.setTexture2DArray(M,0):Ht.setTexture2D(M,0),ut.unbindTexture()},this.resetState=function(){O=0,I=0,U=null,ut.reset(),Yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Wc?"display-p3":"srgb",e.unpackColorSpace=xe.workingColorSpace===Ea?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},gc=class extends Nr{};gc.prototype.isWebGL1Renderer=!0;var ha=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ce(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ua=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}},fa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Kl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Af("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new F,Or=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ti(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_e(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ti(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ti(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ti(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ti(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),s=_e(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),s=_e(s,this.array),r=_e(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Fr=class extends _i{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ks,br=new F,Gs=new F,Vs=new F,Hs=new mt,Mr=new mt,Nf=new fe,Fo=new F,Sr=new F,zo=new F,ef=new mt,kl=new mt,nf=new mt,da=class extends fn{constructor(t=new Fr){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new Le;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new fa(e,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new Or(i,3,0,!1)),ks.setAttribute("uv",new Or(i,2,3,!1))}this.geometry=ks,this.material=t,this.center=new mt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gs.setFromMatrixScale(this.matrixWorld),Nf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Vs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gs.multiplyScalar(-Vs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Bo(Fo.set(-.5,-.5,0),Vs,o,Gs,s,r),Bo(Sr.set(.5,-.5,0),Vs,o,Gs,s,r),Bo(zo.set(.5,.5,0),Vs,o,Gs,s,r),ef.set(0,0),kl.set(1,0),nf.set(1,1);let a=t.ray.intersectTriangle(Fo,Sr,zo,!1,br);if(a===null&&(Bo(Sr.set(-.5,.5,0),Vs,o,Gs,s,r),kl.set(0,1),a=t.ray.intersectTriangle(Fo,zo,Sr,!1,br),a===null))return;let l=t.ray.origin.distanceTo(br);l<t.near||l>t.far||e.push({distance:l,point:br.clone(),uv:es.getInterpolation(br,Fo,Sr,zo,ef,kl,nf,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Bo(n,t,e,i,s,r){Hs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Mr.x=r*Hs.x-s*Hs.y,Mr.y=s*Hs.x+r*Hs.y):Mr.copy(Hs),n.copy(t),n.x+=Mr.x,n.y+=Mr.y,n.applyMatrix4(Nf)}var _c=class extends Sn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Ke,h=Ke,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zr=class extends un{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ws=new fe,sf=new fe,ko=[],rf=new gi,Dx=new fe,wr=new ye,Tr=new ss,pa=class extends ye{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Dx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ws),rf.copy(t.boundingBox).applyMatrix4(Ws),this.boundingBox.union(rf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ws),Tr.copy(t.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(Tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(wr.geometry=this.geometry,wr.material=this.material,wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(i),t.ray.intersectsSphere(Tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ws),sf.multiplyMatrices(i,Ws),wr.matrixWorld=sf,wr.raycast(t,ko);for(let o=0,a=ko.length;o<a;o++){let l=ko[o];l.instanceId=r,l.object=this,e.push(l)}ko.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new zr(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new _c(new Float32Array(s*this.count),s,this.count,yf,Qn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Dn=class extends Sn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new mt:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new F,s=[],r=[],o=[],a=new F,l=new fe;for(let p=0;p<=t;p++){let _=p/t;s[p]=this.getTangentAt(_,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(je(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,_))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(je(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],p*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Br=class extends Nn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new mt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},xc=class extends Br{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Yc(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Go=new F,Gl=new Yc,Vl=new Yc,Hl=new Yc,yc=class extends Nn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Go.subVectors(s[0],s[1]).add(s[0]),c=Go);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Go.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Go),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(h),p);v<1e-4&&(v=1),_<1e-4&&(_=v),g<1e-4&&(g=v),Gl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,_,v,g),Vl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,_,v,g),Hl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,_,v,g)}else this.curveType==="catmullrom"&&(Gl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Vl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Hl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Gl.calc(l),Vl.calc(l),Hl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function of(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Nx(n,t){let e=1-n;return e*e*t}function Ox(n,t){return 2*(1-n)*n*t}function Fx(n,t){return n*n*t}function Rr(n,t,e,i){return Nx(n,t)+Ox(n,e)+Fx(n,i)}function zx(n,t){let e=1-n;return e*e*e*t}function Bx(n,t){let e=1-n;return 3*e*e*n*t}function kx(n,t){return 3*(1-n)*n*n*t}function Gx(n,t){return n*n*n*t}function Cr(n,t,e,i,s){return zx(n,t)+Bx(n,e)+kx(n,i)+Gx(n,s)}var ma=class extends Nn{constructor(t=new mt,e=new mt,i=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new mt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Cr(t,s.x,r.x,o.x,a.x),Cr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vc=class extends Nn{constructor(t=new F,e=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Cr(t,s.x,r.x,o.x,a.x),Cr(t,s.y,r.y,o.y,a.y),Cr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ga=class extends Nn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bc=class extends Nn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends Nn{constructor(t=new mt,e=new mt,i=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new mt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Rr(t,s.x,r.x,o.x),Rr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mc=class extends Nn{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Rr(t,s.x,r.x,o.x),Rr(t,s.y,r.y,o.y),Rr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(of(a,l.x,c.x,h.x,u.x),of(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},Sc=Object.freeze({__proto__:null,ArcCurve:xc,CatmullRomCurve3:yc,CubicBezierCurve:ma,CubicBezierCurve3:vc,EllipseCurve:Br,LineCurve:ga,LineCurve3:bc,QuadraticBezierCurve:_a,QuadraticBezierCurve3:Mc,SplineCurve:xa}),wc=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Sc[s.type]().fromJSON(s))}return this}},kr=class extends wc{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ga(this.currentPoint.clone(),new mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new _a(this.currentPoint.clone(),new mt(t,e),new mt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new ma(this.currentPoint.clone(),new mt(t,e),new mt(i,s),new mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new xa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Br(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},er=class n extends Le{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=je(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new F,f=new mt,p=new F,_=new F,v=new F,g=0,m=0;for(let A=0;A<=t.length-1;A++)switch(A){case 0:g=t[A+1].x-t[A].x,m=t[A+1].y-t[A].y,p.x=m*1,p.y=-g,p.z=m*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[A+1].x-t[A].x,m=t[A+1].y-t[A].y,p.x=m*1,p.y=-g,p.z=m*0,_.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(_)}for(let A=0;A<=e;A++){let y=i+A*h*s,T=Math.sin(y),O=Math.cos(y);for(let I=0;I<=t.length-1;I++){u.x=t[I].x*T,u.y=t[I].y,u.z=t[I].x*O,o.push(u.x,u.y,u.z),f.x=A/e,f.y=I/(t.length-1),a.push(f.x,f.y);let U=l[3*I+0]*T,V=l[3*I+1],Z=l[3*I+0]*O;c.push(U,V,Z)}}for(let A=0;A<e;A++)for(let y=0;y<t.length-1;y++){let T=y+A*t.length,O=T,I=T+t.length,U=T+t.length+1,V=T+1;r.push(O,I,V),r.push(U,V,I)}this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("uv",new ue(a,2)),this.setAttribute("normal",new ue(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},ya=class n extends er{constructor(t=1,e=1,i=4,s=8){let r=new kr;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},rs=class n extends Le{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new F,h=new mt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=i+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(a,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xn=class n extends Le{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],_=0,v=[],g=i/2,m=0;A(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(f,3)),this.setAttribute("uv",new ue(p,2));function A(){let T=new F,O=new F,I=0,U=(e-t)/i;for(let V=0;V<=r;V++){let Z=[],b=V/r,P=b*(e-t)+t;for(let at=0;at<=s;at++){let ht=at/s,k=ht*l+a,st=Math.sin(k),K=Math.cos(k);O.x=P*st,O.y=-b*i+g,O.z=P*K,u.push(O.x,O.y,O.z),T.set(st,U,K).normalize(),f.push(T.x,T.y,T.z),p.push(ht,1-b),Z.push(_++)}v.push(Z)}for(let V=0;V<s;V++)for(let Z=0;Z<r;Z++){let b=v[Z][V],P=v[Z+1][V],at=v[Z+1][V+1],ht=v[Z][V+1];h.push(b,P,ht),h.push(P,at,ht),I+=6}c.addGroup(m,I,0),m+=I}function y(T){let O=_,I=new mt,U=new F,V=0,Z=T===!0?t:e,b=T===!0?1:-1;for(let at=1;at<=s;at++)u.push(0,g*b,0),f.push(0,b,0),p.push(.5,.5),_++;let P=_;for(let at=0;at<=s;at++){let k=at/s*l+a,st=Math.cos(k),K=Math.sin(k);U.x=Z*K,U.y=g*b,U.z=Z*st,u.push(U.x,U.y,U.z),f.push(0,b,0),I.x=st*.5+.5,I.y=K*.5*b+.5,p.push(I.x,I.y),_++}for(let at=0;at<s;at++){let ht=O+at,k=P+at;T===!0?h.push(k,k+1,ht):h.push(k+1,k,ht),V+=3}c.addGroup(m,V,T===!0?1:2),m+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nr=class n extends xn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tc=class n extends Le{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){let y=new F,T=new F,O=new F;for(let I=0;I<e.length;I+=3)p(e[I+0],y),p(e[I+1],T),p(e[I+2],O),l(y,T,O,A)}function l(A,y,T,O){let I=O+1,U=[];for(let V=0;V<=I;V++){U[V]=[];let Z=A.clone().lerp(T,V/I),b=y.clone().lerp(T,V/I),P=I-V;for(let at=0;at<=P;at++)at===0&&V===I?U[V][at]=Z:U[V][at]=Z.clone().lerp(b,at/P)}for(let V=0;V<I;V++)for(let Z=0;Z<2*(I-V)-1;Z++){let b=Math.floor(Z/2);Z%2===0?(f(U[V][b+1]),f(U[V+1][b]),f(U[V][b])):(f(U[V][b+1]),f(U[V+1][b+1]),f(U[V+1][b]))}}function c(A){let y=new F;for(let T=0;T<r.length;T+=3)y.x=r[T+0],y.y=r[T+1],y.z=r[T+2],y.normalize().multiplyScalar(A),r[T+0]=y.x,r[T+1]=y.y,r[T+2]=y.z}function h(){let A=new F;for(let y=0;y<r.length;y+=3){A.x=r[y+0],A.y=r[y+1],A.z=r[y+2];let T=g(A)/2/Math.PI+.5,O=m(A)/Math.PI+.5;o.push(T,1-O)}_(),u()}function u(){for(let A=0;A<o.length;A+=6){let y=o[A+0],T=o[A+2],O=o[A+4],I=Math.max(y,T,O),U=Math.min(y,T,O);I>.9&&U<.1&&(y<.2&&(o[A+0]+=1),T<.2&&(o[A+2]+=1),O<.2&&(o[A+4]+=1))}}function f(A){r.push(A.x,A.y,A.z)}function p(A,y){let T=A*3;y.x=t[T+0],y.y=t[T+1],y.z=t[T+2]}function _(){let A=new F,y=new F,T=new F,O=new F,I=new mt,U=new mt,V=new mt;for(let Z=0,b=0;Z<r.length;Z+=9,b+=6){A.set(r[Z+0],r[Z+1],r[Z+2]),y.set(r[Z+3],r[Z+4],r[Z+5]),T.set(r[Z+6],r[Z+7],r[Z+8]),I.set(o[b+0],o[b+1]),U.set(o[b+2],o[b+3]),V.set(o[b+4],o[b+5]),O.copy(A).add(y).add(T).divideScalar(3);let P=g(O);v(I,b+0,A,P),v(U,b+2,y,P),v(V,b+4,T,P)}}function v(A,y,T,O){O<0&&A.x===1&&(o[y]=A.x-1),T.x===0&&T.z===0&&(o[y]=O/2/Math.PI+.5)}function g(A){return Math.atan2(A.z,-A.x)}function m(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var ir=class extends kr{constructor(t){super(t),this.uuid=pi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new kr().fromJSON(s))}return this}},Vx={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Of(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,p;if(i&&(r=qx(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let _=e;_<s;_+=e)u=n[_],f=n[_+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return Gr(r,o,e,a,l,p,0),o}};function Of(n,t,e,i,s){let r,o;if(s===s1(n,t,e,i)>0)for(r=t;r<e;r+=i)o=af(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=af(r,n[r],n[r+1],o);return o&&Ca(o,o.next)&&(Hr(o),o=o.next),o}function os(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ca(e,e.next)||Ie(e.prev,e,e.next)===0)){if(Hr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Gr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&jx(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Wx(n,i,s,r):Hx(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Hr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Xx(os(n),t,e),Gr(n,t,e,i,s,r,2)):o===2&&Yx(n,t,e,i,s,r):Gr(os(n),t,e,i,s,r,1);break}}}function Hx(n){let t=n.prev,e=n,i=n.next;if(Ie(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c,_=i.next;for(;_!==t;){if(_.x>=h&&_.x<=f&&_.y>=u&&_.y<=p&&qs(s,a,r,l,o,c,_.x,_.y)&&Ie(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Wx(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ie(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=a<l?a<c?a:c:l<c?l:c,_=h<u?h<f?h:f:u<f?u:f,v=a>l?a>c?a:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,m=Ac(p,_,t,e,i),A=Ac(v,g,t,e,i),y=n.prevZ,T=n.nextZ;for(;y&&y.z>=m&&T&&T.z<=A;){if(y.x>=p&&y.x<=v&&y.y>=_&&y.y<=g&&y!==s&&y!==o&&qs(a,h,l,u,c,f,y.x,y.y)&&Ie(y.prev,y,y.next)>=0||(y=y.prevZ,T.x>=p&&T.x<=v&&T.y>=_&&T.y<=g&&T!==s&&T!==o&&qs(a,h,l,u,c,f,T.x,T.y)&&Ie(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;y&&y.z>=m;){if(y.x>=p&&y.x<=v&&y.y>=_&&y.y<=g&&y!==s&&y!==o&&qs(a,h,l,u,c,f,y.x,y.y)&&Ie(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;T&&T.z<=A;){if(T.x>=p&&T.x<=v&&T.y>=_&&T.y<=g&&T!==s&&T!==o&&qs(a,h,l,u,c,f,T.x,T.y)&&Ie(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function Xx(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Ca(s,r)&&Ff(s,i,i.next,r)&&Vr(s,r)&&Vr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Hr(i),Hr(i.next),i=n=r),i=i.next}while(i!==n);return os(i)}function Yx(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&e1(o,a)){let l=zf(o,a);o=os(o,o.next),l=os(l,l.next),Gr(o,t,e,i,s,r,0),Gr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function qx(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Of(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(t1(c));for(s.sort(Zx),r=0;r<s.length;r++)e=$x(s[r],e);return e}function Zx(n,t){return n.x-t.x}function $x(n,t){let e=Jx(n,t);if(!e)return t;let i=zf(e,n);return os(i,i.next),os(e,e.next)}function Jx(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&qs(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Vr(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Kx(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Kx(n,t){return Ie(n.prev,n,t.prev)<0&&Ie(t.next,n,n.next)<0}function jx(n,t,e,i){let s=n;do s.z===0&&(s.z=Ac(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Qx(s)}function Qx(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function Ac(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function t1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function qs(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function e1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!n1(n,t)&&(Vr(n,t)&&Vr(t,n)&&i1(n,t)&&(Ie(n.prev,n,t.prev)||Ie(n,t.prev,t))||Ca(n,t)&&Ie(n.prev,n,n.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ca(n,t){return n.x===t.x&&n.y===t.y}function Ff(n,t,e,i){let s=Ho(Ie(n,t,e)),r=Ho(Ie(n,t,i)),o=Ho(Ie(e,i,n)),a=Ho(Ie(e,i,t));return!!(s!==r&&o!==a||s===0&&Vo(n,e,t)||r===0&&Vo(n,i,t)||o===0&&Vo(e,n,i)||a===0&&Vo(e,t,i))}function Vo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ho(n){return n>0?1:n<0?-1:0}function n1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Ff(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Vr(n,t){return Ie(n.prev,n,n.next)<0?Ie(n,t,n.next)>=0&&Ie(n,n.prev,t)>=0:Ie(n,t,n.prev)<0||Ie(n,n.next,t)<0}function i1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function zf(n,t){let e=new Ec(n.i,n.x,n.y),i=new Ec(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function af(n,t,e,i){let s=new Ec(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Hr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ec(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function s1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Pr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];lf(t),cf(i,t);let o=t.length;e.forEach(lf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,cf(i,e[l]);let a=Vx.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function lf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function cf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Wr=class n extends Le{constructor(t=new ir([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ue(s,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:r1,y,T=!1,O,I,U,V;m&&(y=m.getSpacedPoints(h),T=!0,f=!1,O=m.computeFrenetFrames(h,!1),I=new F,U=new F,V=new F),f||(g=0,p=0,_=0,v=0);let Z=a.extractPoints(c),b=Z.shape,P=Z.holes;if(!Pr.isClockWise(b)){b=b.reverse();for(let D=0,wt=P.length;D<wt;D++){let Q=P[D];Pr.isClockWise(Q)&&(P[D]=Q.reverse())}}let ht=Pr.triangulateShape(b,P),k=b;for(let D=0,wt=P.length;D<wt;D++){let Q=P[D];b=b.concat(Q)}function st(D,wt,Q){return wt||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(wt,Q)}let K=b.length,ot=ht.length;function it(D,wt,Q){let yt,ut,Bt,Ot=D.x-wt.x,Ht=D.y-wt.y,re=Q.x-D.x,C=Q.y-D.y,w=Ot*Ot+Ht*Ht,tt=Ot*C-Ht*re;if(Math.abs(tt)>Number.EPSILON){let rt=Math.sqrt(w),gt=Math.sqrt(re*re+C*C),$=wt.x-Ht/rt,Ft=wt.y+Ot/rt,Mt=Q.x-C/gt,Tt=Q.y+re/gt,vt=((Mt-$)*C-(Tt-Ft)*re)/(Ot*C-Ht*re);yt=$+Ot*vt-D.x,ut=Ft+Ht*vt-D.y;let ne=yt*yt+ut*ut;if(ne<=2)return new mt(yt,ut);Bt=Math.sqrt(ne/2)}else{let rt=!1;Ot>Number.EPSILON?re>Number.EPSILON&&(rt=!0):Ot<-Number.EPSILON?re<-Number.EPSILON&&(rt=!0):Math.sign(Ht)===Math.sign(C)&&(rt=!0),rt?(yt=-Ht,ut=Ot,Bt=Math.sqrt(w)):(yt=Ot,ut=Ht,Bt=Math.sqrt(w/2))}return new mt(yt/Bt,ut/Bt)}let lt=[];for(let D=0,wt=k.length,Q=wt-1,yt=D+1;D<wt;D++,Q++,yt++)Q===wt&&(Q=0),yt===wt&&(yt=0),lt[D]=it(k[D],k[Q],k[yt]);let St=[],_t,zt=lt.concat();for(let D=0,wt=P.length;D<wt;D++){let Q=P[D];_t=[];for(let yt=0,ut=Q.length,Bt=ut-1,Ot=yt+1;yt<ut;yt++,Bt++,Ot++)Bt===ut&&(Bt=0),Ot===ut&&(Ot=0),_t[yt]=it(Q[yt],Q[Bt],Q[Ot]);St.push(_t),zt=zt.concat(_t)}for(let D=0;D<g;D++){let wt=D/g,Q=p*Math.cos(wt*Math.PI/2),yt=_*Math.sin(wt*Math.PI/2)+v;for(let ut=0,Bt=k.length;ut<Bt;ut++){let Ot=st(k[ut],lt[ut],yt);Wt(Ot.x,Ot.y,-Q)}for(let ut=0,Bt=P.length;ut<Bt;ut++){let Ot=P[ut];_t=St[ut];for(let Ht=0,re=Ot.length;Ht<re;Ht++){let C=st(Ot[Ht],_t[Ht],yt);Wt(C.x,C.y,-Q)}}}let ee=_+v;for(let D=0;D<K;D++){let wt=f?st(b[D],zt[D],ee):b[D];T?(U.copy(O.normals[0]).multiplyScalar(wt.x),I.copy(O.binormals[0]).multiplyScalar(wt.y),V.copy(y[0]).add(U).add(I),Wt(V.x,V.y,V.z)):Wt(wt.x,wt.y,0)}for(let D=1;D<=h;D++)for(let wt=0;wt<K;wt++){let Q=f?st(b[wt],zt[wt],ee):b[wt];T?(U.copy(O.normals[D]).multiplyScalar(Q.x),I.copy(O.binormals[D]).multiplyScalar(Q.y),V.copy(y[D]).add(U).add(I),Wt(V.x,V.y,V.z)):Wt(Q.x,Q.y,u/h*D)}for(let D=g-1;D>=0;D--){let wt=D/g,Q=p*Math.cos(wt*Math.PI/2),yt=_*Math.sin(wt*Math.PI/2)+v;for(let ut=0,Bt=k.length;ut<Bt;ut++){let Ot=st(k[ut],lt[ut],yt);Wt(Ot.x,Ot.y,u+Q)}for(let ut=0,Bt=P.length;ut<Bt;ut++){let Ot=P[ut];_t=St[ut];for(let Ht=0,re=Ot.length;Ht<re;Ht++){let C=st(Ot[Ht],_t[Ht],yt);T?Wt(C.x,C.y+y[h-1].y,y[h-1].x+Q):Wt(C.x,C.y,u+Q)}}}j(),pt();function j(){let D=s.length/3;if(f){let wt=0,Q=K*wt;for(let yt=0;yt<ot;yt++){let ut=ht[yt];Nt(ut[2]+Q,ut[1]+Q,ut[0]+Q)}wt=h+g*2,Q=K*wt;for(let yt=0;yt<ot;yt++){let ut=ht[yt];Nt(ut[0]+Q,ut[1]+Q,ut[2]+Q)}}else{for(let wt=0;wt<ot;wt++){let Q=ht[wt];Nt(Q[2],Q[1],Q[0])}for(let wt=0;wt<ot;wt++){let Q=ht[wt];Nt(Q[0]+K*h,Q[1]+K*h,Q[2]+K*h)}}i.addGroup(D,s.length/3-D,0)}function pt(){let D=s.length/3,wt=0;xt(k,wt),wt+=k.length;for(let Q=0,yt=P.length;Q<yt;Q++){let ut=P[Q];xt(ut,wt),wt+=ut.length}i.addGroup(D,s.length/3-D,1)}function xt(D,wt){let Q=D.length;for(;--Q>=0;){let yt=Q,ut=Q-1;ut<0&&(ut=D.length-1);for(let Bt=0,Ot=h+g*2;Bt<Ot;Bt++){let Ht=K*Bt,re=K*(Bt+1),C=wt+yt+Ht,w=wt+ut+Ht,tt=wt+ut+re,rt=wt+yt+re;Pt(C,w,tt,rt)}}}function Wt(D,wt,Q){l.push(D),l.push(wt),l.push(Q)}function Nt(D,wt,Q){Vt(D),Vt(wt),Vt(Q);let yt=s.length/3,ut=A.generateTopUV(i,s,yt-3,yt-2,yt-1);Ut(ut[0]),Ut(ut[1]),Ut(ut[2])}function Pt(D,wt,Q,yt){Vt(D),Vt(wt),Vt(yt),Vt(wt),Vt(Q),Vt(yt);let ut=s.length/3,Bt=A.generateSideWallUV(i,s,ut-6,ut-3,ut-2,ut-1);Ut(Bt[0]),Ut(Bt[1]),Ut(Bt[3]),Ut(Bt[1]),Ut(Bt[2]),Ut(Bt[3])}function Vt(D){s.push(l[D*3+0]),s.push(l[D*3+1]),s.push(l[D*3+2])}function Ut(D){r.push(D.x),r.push(D.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return o1(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Sc[s.type]().fromJSON(s)),new n(i,t.options)}},r1={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new mt(r,o),new mt(a,l),new mt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],p=t[s*3+1],_=t[s*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new mt(o,1-l),new mt(c,1-u),new mt(f,1-_),new mt(v,1-m)]:[new mt(a,1-l),new mt(h,1-u),new mt(p,1-_),new mt(g,1-m)]}};function o1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var sr=class n extends Tc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var On=class n extends Le{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,f=new F,p=[],_=[],v=[],g=[];for(let m=0;m<=i;m++){let A=[],y=m/i,T=0;m===0&&o===0?T=.5/e:m===i&&l===Math.PI&&(T=-.5/e);for(let O=0;O<=e;O++){let I=O/e;u.x=-t*Math.cos(s+I*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+I*r)*Math.sin(o+y*a),_.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(I+T,1-y),A.push(c++)}h.push(A)}for(let m=0;m<i;m++)for(let A=0;A<e;A++){let y=h[m][A+1],T=h[m][A],O=h[m+1][A],I=h[m+1][A+1];(m!==0||o>0)&&p.push(y,T,I),(m!==i-1||l<Math.PI)&&p.push(T,O,I)}this.setIndex(p),this.setAttribute("position",new ue(_,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var as=class n extends Le{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new F,u=new F,f=new F;for(let p=0;p<=i;p++)for(let _=0;_<=s;_++){let v=_/s*r,g=p/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(_/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let _=1;_<=s;_++){let v=(s+1)*p+_-1,g=(s+1)*(p-1)+_-1,m=(s+1)*(p-1)+_,A=(s+1)*p+_;o.push(v,g,A),o.push(g,m,A)}this.setIndex(o),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Oi=class extends _i{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hc,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},va=class extends _i{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ce(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hc,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Wo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function a1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var rr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rc=class extends rr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hu,endingEnd:hu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case uu:r=t,a=2*e-i;break;case fu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case uu:o=t,l=2*i-e;break;case fu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,_=(i-e)/(s-e),v=_*_,g=v*_,m=-f*g+2*f*v-f*_,A=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*_+1,y=(-1-p)*g+(1.5+p)*v+.5*_,T=p*g-p*v;for(let O=0;O!==a;++O)r[O]=m*o[h+O]+A*o[c+O]+y*o[l+O]+T*o[u+O];return r}},Cc=class extends rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Pc=class extends rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wo(e,this.TimeBufferType),this.values=Wo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Wo(t.times,Array),values:Wo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Yo:e=this.InterpolantFactoryMethodDiscrete;break;case qo:e=this.InterpolantFactoryMethodLinear;break;case dl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return qo;case this.InterpolantFactoryMethodSmooth:return dl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&a1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===dl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,p=u+i;for(let _=0;_!==i;++_){let v=e[u+_];if(v!==e[f+_]||v!==e[p+_]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let p=0;p!==i;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=qo;var ls=class extends qn{};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Yo;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends qn{};Ic.prototype.ValueTypeName="color";var Lc=class extends qn{};Lc.prototype.ValueTypeName="number";var Uc=class extends rr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Un.slerpFlat(r,0,o,c-a,o,c,l);return r}},Xr=class extends qn{InterpolantFactoryMethodLinear(t){return new Uc(this.times,this.values,this.getValueSize(),t)}};Xr.prototype.ValueTypeName="quaternion";Xr.prototype.DefaultInterpolation=qo;Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends qn{};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Yo;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Dc=class extends qn{};Dc.prototype.ValueTypeName="vector";var Nc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],_=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null}}},l1=new Nc,Oc=class{constructor(t){this.manager=t!==void 0?t:l1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Oc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yr=class extends fn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},ba=class extends Yr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Wl=new fe,hf=new F,uf=new F,Ma=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dr,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;hf.setFromMatrixPosition(t.matrixWorld),e.position.copy(hf),uf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uf),e.updateMatrixWorld(),Wl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Wl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ff=new fe,Ar=new F,Xl=new F,Fc=class extends Ma{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new mt(4,2),this._viewportCount=6,this._viewports=[new Ee(2,1,1,1),new Ee(0,1,1,1),new Ee(3,1,1,1),new Ee(1,1,1,1),new Ee(3,0,1,1),new Ee(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ar.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ar),Xl.copy(i.position),Xl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Xl),i.updateMatrixWorld(),s.makeTranslation(-Ar.x,-Ar.y,-Ar.z),ff.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ff)}},Sa=class extends Yr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Fc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},zc=class extends Ma{constructor(){super(new aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wa=class extends Yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new zc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var qc="\\[\\]\\.:\\/",c1=new RegExp("["+qc+"]","g"),Zc="[^"+qc+"]",h1="[^"+qc.replace("\\.","")+"]",u1=/((?:WC+[\/:])*)/.source.replace("WC",Zc),f1=/(WCOD+)?/.source.replace("WCOD",h1),d1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zc),p1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zc),m1=new RegExp("^"+u1+f1+d1+p1+"$"),g1=["material","materials","bones","map"],Bc=class{constructor(t,e,i){let s=i||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ae=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(c1,"")}static parseTrackName(t){let e=m1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);g1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=Bc;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z1=new Float32Array(1);var df=new fe,qr=class{constructor(t,e,i=0,s=1/0){this.ray=new na(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return df.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(df),this}intersectObject(t,e=!0,i=[]){return kc(t,this,i,e),i.sort(pf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)kc(t[s],this,i,e);return i.sort(pf),i}};function pf(n,t){return n.distance-t.distance}function kc(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)kc(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");function kf(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Le,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let p=n[f].index;for(let _=0;_<p.count;++_)u.push(p.getX(_)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Bf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let v=0;v<o[h].length;++v)p.push(o[h][v][f]);let _=Bf(p);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(_)}}return l}function Bf(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new un(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,p=h.count;f<p;f++)for(let _=0;_<e;_++){let v=h.getComponent(f,_);a.setComponent(f+u,_,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function Kr(n){let t=n>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Fn(n,t,e){let i=document.createElement("canvas");return i.width=n,i.height=t,e(i.getContext("2d"),n,t),i}function Fe(n,t,e,i=1,s=i){let r=new Dn(Fn(n,t,e));return r.colorSpace=He,r.wrapS=r.wrapT=Ir,r.repeat.set(1/i,1/s),r.anisotropy=4,r}function $r(n,t,e,i,s,r,o=!0){for(let a=0;a<i;a++){n.fillStyle=o&&r()>.5?`rgba(255,255,255,${s*r()})`:`rgba(0,0,0,${s*r()})`;let l=1+r()*3;n.fillRect(r()*t,r()*e,l,l)}}var $t=(n,t={})=>new Oi({color:n,...t});function _1(n){let t=new Dn(Fn(256,256,e=>{e.fillStyle=n[0],e.fillRect(0,0,256,256);let i=e.createLinearGradient(0,0,60,256);i.addColorStop(0,n[3]),i.addColorStop(.35,n[2]),i.addColorStop(.6,n[1]),i.addColorStop(.8,n[0]),i.addColorStop(1,n[1]),e.fillStyle=i,e.fillRect(0,0,256,256);let s=e.createRadialGradient(100,66,2,100,66,74);s.addColorStop(0,"rgba(255,255,245,.95)"),s.addColorStop(.3,"rgba(255,248,220,.35)"),s.addColorStop(1,"rgba(255,248,220,0)"),e.fillStyle=s,e.fillRect(0,0,256,256)}));return t.colorSpace=He,t}function Gf(){let n=Kr(7),t={};t.facade=$t("#f6f4ee"),t.trim=$t("#fbfaf6"),t.plinth=$t(16777215,{map:Fe(256,128,(s,r,o)=>{s.fillStyle="#dcd8cf",s.fillRect(0,0,r,o),$r(s,r,o,900,.05,n),s.strokeStyle="rgba(90,84,74,.45)",s.lineWidth=2,s.strokeRect(0,0,128,64),s.strokeRect(128,0,128,64),s.strokeRect(-64,64,128,64),s.strokeRect(64,64,128,64),s.strokeRect(192,64,128,64)},2,.9)}),t.stone=$t("#d9d5cb"),t.roof=$t("#8d918f"),t.dark=$t("#23211f"),t.fake=$t("#33414d",{emissive:"#1a2732"}),t.gold=new va({matcap:_1(["#5a3f14","#a97a2a","#e0b65a","#f7e3a4"])}),t.brass=t.gold,t.grass=$t(16777215,{map:Fe(256,256,(s,r,o)=>{s.fillStyle="#6f9150",s.fillRect(0,0,r,o),s.fillStyle="rgba(255,255,220,.07)",s.fillRect(0,0,r/2,o),$r(s,r,o,6e3,.09,n)},6)}),t.gravel=$t(16777215,{map:Fe(256,256,(s,r,o)=>{s.fillStyle="#d9cdb6",s.fillRect(0,0,r,o),$r(s,r,o,5e3,.16,n)},3)}),t.leaf=$t("#4f7a41"),t.leaf2=$t("#6b9150"),t.hedge=$t("#3f6a39"),t.trunk=$t("#6b5644"),t.flower=$t("#c84f4f"),t.flower2=$t("#e9c651"),t.water=$t("#7fb0c4",{emissive:"#1c3a46"}),t.marble=$t(16777215,{map:Fe(512,512,(s,r,o)=>{for(let a=0;a<2;a++)for(let l=0;l<2;l++){let c=(a+l)%2;s.fillStyle=c?"#3d4244":"#efebe2",s.fillRect(a*256,l*256,256,256),s.save(),s.beginPath(),s.rect(a*256,l*256,256,256),s.clip();for(let h=0;h<9;h++){s.strokeStyle=c?`rgba(255,255,255,${.05+n()*.1})`:`rgba(110,104,96,${.06+n()*.12})`,s.lineWidth=1+n()*3;let u=a*256+n()*256,f=l*256;s.beginPath(),s.moveTo(u,f);for(let p=0;p<6;p++)u+=(n()-.4)*70,f+=48,s.lineTo(u,f);s.stroke()}s.restore()}},2)}),t.parquet=$t(16777215,{map:Fe(512,512,(s,r,o)=>{s.fillStyle="#7d5532",s.fillRect(0,0,r,o);let a=64,l=128,c=["#9a6a3f","#8d5f37","#a57447","#845733","#96673d"];for(let h=0;h<8;h++)for(let u=-2;u<18;u++){let f=h%2?1:-1,p=u*32;s.beginPath(),s.moveTo(h*a,p+(f>0?64:0)),s.lineTo((h+1)*a,p+(f>0?0:64)),s.lineTo((h+1)*a,p+32+(f>0?0:64)),s.lineTo(h*a,p+32+(f>0?64:0)),s.closePath(),s.fillStyle=c[((u+16)%16*3+h*2)%5],s.fill(),s.strokeStyle="rgba(50,28,12,.45)",s.lineWidth=1.5,s.stroke()}},1.6)}),t.wood=$t(16777215,{map:Fe(256,256,(s,r,o)=>{s.fillStyle="#6b4024",s.fillRect(0,0,r,o);for(let a=0;a<90;a++){s.strokeStyle=n()>.5?`rgba(30,12,4,${.08+n()*.16})`:`rgba(210,140,80,${.05+n()*.1})`,s.lineWidth=1+n()*2;let l=n()*o;s.beginPath(),s.moveTo(0,l),s.bezierCurveTo(80,l+6*(n()-.5),170,l+8*(n()-.5),r,l),s.stroke()}})});let e=(s,r)=>(o,a,l)=>{o.fillStyle=s,o.fillRect(0,0,a,l),o.fillStyle=r;let c=(h,u)=>{for(let f=0;f<6;f++)o.save(),o.translate(h,u),o.rotate(f*Math.PI/3),o.beginPath(),o.ellipse(0,-34,9,24,0,0,7),o.fill(),o.restore();o.beginPath(),o.arc(h,u,8,0,7),o.fill();for(let f=0;f<4;f++)o.save(),o.translate(h,u),o.rotate(f*Math.PI/2+Math.PI/4),o.beginPath(),o.arc(0,-74,5,0,7),o.fill(),o.restore()};c(128,128),c(0,0),c(256,0),c(0,256),c(256,256)};t.wallGallery=$t(16777215,{map:Fe(256,256,e("#2f4d43","#36574c"),.9)}),t.wallLibrary=$t(16777215,{map:Fe(256,256,e("#8b3a34","#94433b"),.9)}),t.wallBig=$t(16777215,{map:Fe(256,256,e("#41597a","#4a6486"),.9)}),t.wallDining=$t(16777215,{map:Fe(256,256,e("#c9a553","#d2b064"),.9)}),t.wallCab=$t("#d9cfb9"),t.wallCinema=$t("#4a2226"),t.carpetDark=$t(16777215,{map:Fe(128,128,(s,r,o)=>{s.fillStyle="#3a2a2e",s.fillRect(0,0,r,o),$r(s,r,o,1500,.14,n)},1.2)}),t.wallHall=$t("#ece5d6"),t.wallUp=$t(16777215,{map:Fe(256,256,e("#5b3b52","#65435b"),.9)}),t.wallYellow=$t(16777215,{map:Fe(256,256,e("#e3c365","#ead07c"),.9)}),t.wallBed=$t("#c9d6df"),t.wallGarden=$t("#e4ead9"),t.curtainBlue=$t("#48688a",{side:ln}),t.copper=$t("#7fa894"),t.beak=$t("#e08a2c"),t.rosePink=$t("#e59ab0"),t.fir=$t("#35583c"),t.spray=new $e({color:"#eef8fc"}),t.carpetBed=$t(16777215,{map:Fe(128,128,(s,r,o)=>{s.fillStyle="#b9b3a4",s.fillRect(0,0,r,o),$r(s,r,o,1500,.08,n)},1.2)}),t.tile=$t(16777215,{map:Fe(256,256,(s,r,o)=>{s.fillStyle="#dfe3d6",s.fillRect(0,0,r,o),s.fillStyle="#8fa68a";for(let[a,l]of[[0,0],[256,0],[0,256],[256,256],[128,128]])s.beginPath(),s.moveTo(a,l-40),s.lineTo(a+40,l),s.lineTo(a,l+40),s.lineTo(a-40,l),s.fill();s.strokeStyle="rgba(80,90,70,.35)",s.lineWidth=3,s.strokeRect(0,0,128,128),s.strokeRect(128,128,128,128),s.strokeRect(128,0,128,128),s.strokeRect(0,128,128,128)},1.2)}),t.wallOval=$t(16777215,{map:Fe(128,16,(s,r,o)=>{s.fillStyle="#eadfc4",s.fillRect(0,0,r,o),s.fillStyle="#e2d5b6",s.fillRect(0,0,64,o)},.34,1)}),t.ceil=$t("#f7f5ef"),t.sky=new $e({color:"#fffdf6"}),t.bulb=new $e({color:"#fff3cf"}),t.fire=new $e({color:"#f08a35"}),t.red=$t("#9c2f2c"),t.redEdge=$t("#c9a04f"),t.leather=$t("#5b3524"),t.sofa=$t("#e9e1cf"),t.cushion=$t("#54708f"),t.navy=$t("#2c3f5a"),t.curtain=$t("#c7a04e",{side:ln}),t.curtainRed=$t("#7c2a28",{side:ln}),t.paper=$t("#f4efe2"),t.green=$t("#2f6b46"),t.pot=$t("#b9b2a2"),t.glass=new $e({color:"#dff0f8",transparent:!0,opacity:.16,depthWrite:!1,side:ln}),t.carpetOval=$t(16777215,{map:(()=>{let s=Fe(1024,1024,(r,o,a)=>{let l=o/2,c=(h,u)=>{r.fillStyle=u,r.beginPath(),r.arc(l,l,h,0,7),r.fill()};r.fillStyle="#31475f",r.fillRect(0,0,o,a),c(l,"#31475f"),c(480,"#c9a65a"),c(470,"#3b5470"),c(400,"#c9a65a"),c(394,"#d9d0b8");for(let h=0;h<48;h++)r.save(),r.translate(l,l),r.rotate(h*Math.PI/24),r.fillStyle="#cfc4a7",r.beginPath(),r.moveTo(0,0),r.lineTo(-13,-394),r.lineTo(13,-394),r.fill(),r.restore();for(let h=0;h<32;h++)r.save(),r.translate(l,l),r.rotate(h*Math.PI/16),r.fillStyle="#d9b869",r.beginPath(),r.arc(0,-435,11,0,7),r.fill(),r.restore();c(120,"#c9a65a"),c(112,"#3b5470");for(let h=0;h<16;h++)r.save(),r.translate(l,l),r.rotate(h*Math.PI/8),r.fillStyle=h%2?"#d9b869":"#efe6cd",r.beginPath(),r.moveTo(-14,0),r.lineTo(0,-100),r.lineTo(14,0),r.fill(),r.restore()},1);return s.wrapS=s.wrapT=_n,s})()}),t.rug=$t(16777215,{map:Fe(512,768,(r,o,a)=>{let l=(c,h)=>{r.fillStyle=h,r.fillRect(c,c,o-2*c,a-2*c)};l(0,"#c4a76a"),l(12,"#6e2525"),l(56,"#c4a76a"),l(62,"#2d3b4d"),l(84,"#7f2f2c"),r.fillStyle="#c4a76a";for(let c=34;c<a;c+=35)r.fillRect(29,c-5,10,10),r.fillRect(o-39,c-5,10,10);for(let c=64;c<o-40;c+=35)r.fillRect(c,29,10,10),r.fillRect(c,a-39,10,10);r.save(),r.translate(o/2,a/2);for(let[c,h]of[[1,"#c4a76a"],[.92,"#2d3b4d"],[.6,"#c4a76a"],[.5,"#7f2f2c"]])r.fillStyle=h,r.beginPath(),r.moveTo(0,-250*c),r.lineTo(150*c,0),r.lineTo(0,250*c),r.lineTo(-150*c,0),r.fill();r.restore()},1)}),t.globe=$t(16777215,{map:Fe(512,256,(s,r,o)=>{s.fillStyle="#86a9b0",s.fillRect(0,0,r,o),s.fillStyle="#cdb98a";for(let a=0;a<9;a++){let l=n()*r,c=50+n()*150;for(let h=0;h<26;h++)s.beginPath(),s.arc((l+r)%r,c,6+n()*15,0,7),s.fill(),l+=(n()-.5)*34,c+=(n()-.5)*22}s.strokeStyle="rgba(60,60,50,.25)";for(let a=0;a<12;a++)s.beginPath(),s.moveTo(a*r/12,0),s.lineTo(a*r/12,o),s.stroke()},1)});let i=Fe(8,64,(s,r,o)=>{let a=s.createLinearGradient(0,0,0,o);a.addColorStop(0,"rgba(20,14,8,0)"),a.addColorStop(.6,"rgba(20,14,8,.12)"),a.addColorStop(1,"rgba(20,14,8,.38)"),s.fillStyle=a,s.fillRect(0,0,r,o)});return i.wrapS=i.wrapT=_n,t.ao=new $e({map:i,transparent:!0,depthWrite:!1,toneMapped:!1}),t.shade=new $e({transparent:!0,depthWrite:!1,toneMapped:!1,map:(()=>{let s=Fe(128,128,r=>{let o=r.createRadialGradient(64,64,8,64,64,64);o.addColorStop(0,"rgba(15,10,5,.5)"),o.addColorStop(.6,"rgba(15,10,5,.28)"),o.addColorStop(1,"rgba(15,10,5,0)"),r.fillStyle=o,r.fillRect(0,0,128,128)});return s.wrapS=s.wrapT=_n,s})()}),t}var Jr=class{constructor(t){this.M=t,this.bins=new Map}add(t,e,i=0,s=0,r=0,o=0,a=1,l=1,c=1){let h=e.index?e.toNonIndexed():e.clone();for(let u of Object.keys(h.attributes))["position","normal","uv"].includes(u)||h.deleteAttribute(u);h.applyMatrix4(new fe().compose(new F(i,s,r),new Un().setFromEuler(new wn(0,o,0)),new F(a,l,c))),this.bins.has(t)||this.bins.set(t,[]),this.bins.get(t).push(h)}box(t,e,i,s,r,o,a,l=0){this.add(t,new dn(r,o,a),e,i,s,l)}slab(t,e,i,s,r,o,a,l=0){this.box(t,e,i+o/2,s,r,o,a,l)}cyl(t,e,i,s,r,o,a,l=16){this.add(t,new xn(o,r,a,l),e,i+a/2,s)}ball(t,e,i,s,r,o=14){this.add(t,new On(r,o,Math.max(6,o*.7|0)),e,i,s)}quad(t,e,i=[[0,0],[1,0],[1,1],[0,1]],s){let r=new Le,o=[0,1,2,0,2,3],a=[],l=[],c=[];if(!s){let h=new F(...e[0]),u=new F(...e[1]).sub(h),f=new F(...e[3]).sub(h);s=u.cross(f).normalize().toArray()}for(let h of o)a.push(...e[h]),l.push(...i[h]),c.push(...Array.isArray(s[0])?s[h]:s);r.setAttribute("position",new ue(a,3)),r.setAttribute("normal",new ue(c,3)),r.setAttribute("uv",new ue(l,2)),this.bins.has(t)||this.bins.set(t,[]),this.bins.get(t).push(r)}floor(t,e,i,s,r,o,a=!0){let l=[[e,-r],[i,-r],[i,-s],[e,-s]],c=[[e,o,r],[i,o,r],[i,o,s],[e,o,s]];a?this.quad(t,c,l):this.quad(t,[c[3],c[2],c[1],c[0]],[l[3],l[2],l[1],l[0]])}build(t,e=new Set,i=new Map){for(let[s,r]of this.bins){let o=new ye(kf(r),s);o.castShadow=!e.has(s),o.receiveShadow=!(s.isMeshBasicMaterial||s.isMeshMatcapMaterial),o.renderOrder=i.get(s)||0,o.matrixAutoUpdate=!1,t.add(o)}this.bins.clear()}};var jr=new F;function zn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;jr.copy(t),jr[i]=0,jr.normalize();let c=.5*o/(o+a),h=1-jr.angleTo(n)/l;return Math.sign(jr[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Pa=class extends dn{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new F,l=new F,c=new F(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,_=new F,v=.5/s;for(let g=0,m=0;g<h.length;g+=3,m+=2)switch(a.fromArray(h,g),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[g+0]=c.x*Math.sign(a.x)+l.x*r,h[g+1]=c.y*Math.sign(a.y)+l.y*r,h[g+2]=c.z*Math.sign(a.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/p)){case 0:_.set(1,0,0),f[m+0]=zn(_,l,"z","y",r,i),f[m+1]=1-zn(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),f[m+0]=1-zn(_,l,"z","y",r,i),f[m+1]=1-zn(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),f[m+0]=1-zn(_,l,"x","z",r,t),f[m+1]=zn(_,l,"z","x",r,i);break;case 3:_.set(0,-1,0),f[m+0]=1-zn(_,l,"x","z",r,t),f[m+1]=1-zn(_,l,"z","x",r,i);break;case 4:_.set(0,0,1),f[m+0]=1-zn(_,l,"x","y",r,t),f[m+1]=1-zn(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),f[m+0]=zn(_,l,"x","y",r,t),f[m+1]=1-zn(_,l,"y","x",r,e);break}}};var Lt=.9,hs=4.6,Qe=1.1,Be=Lt+5.1,x1=4,Ye=Lt+8.2+Qe,$n={hall:{name:"Парадный холл",x0:-4.75,x1:4.75,z0:0,z1:8,at:[0,6.6,0]},gallery:{name:"Галерея",x0:-15,x1:-5.25,z0:-8,z1:8,at:[-7,5.4,.95]},library:{name:"Библиотека",x0:5.25,x1:15,z0:-8,z1:8,at:[7.4,4.6,-.35]},oval:{name:"Овальный кабинет",cx:0,cz:-6.5,a:4.7,b:6,at:[0,-1.5,0]},big:{name:"Большой зал",x0:-30,x1:-16,z0:-8,z1:1,at:[-17.3,-4.8,1.45]},cab:{name:"Зал заседаний",x0:-30,x1:-16,z0:1.5,z1:8,at:[-17,6.6,1.25]},dining:{name:"Столовая",x0:16,x1:30,z0:-1.75,z1:8,at:[17.2,.3,-1.95]},cinema:{name:"Кинозал",x0:16,x1:30,z0:-8,z1:-2.25,at:[17,-5.1,-1.57]},stairs:{name:"Лестница",x0:-15,x1:-6.6,z0:-17,z1:-9,at:[-13.8,-9.6,0],both:1},garden:{name:"Зимний сад",x0:6.6,x1:15,z0:-17,z1:-9,at:[13.4,-9.7,.35]},ugal:{name:"Верхняя галерея",x0:-15,x1:-5.25,z0:-8,z1:8,lv:1,at:[-7.6,-6.9,2.75]},uhall:{name:"Верхний холл",x0:-4.75,x1:4.75,z0:0,z1:8,lv:1,at:[0,1,3.14]},ubed:{name:"Спальня",x0:5.25,x1:15,z0:-8,z1:8,lv:1,at:[6.2,4,-1.1]},uoval:{name:"Жёлтая гостиная",cx:0,cz:-6.5,a:4.7,b:6,lv:1,at:[0,-1.5,0]},balcony:{name:"Балкон",lv:1,at:[0,9.6,3.14]}},$c={name:"Двор",at:[0,30,0]},La={gate:{name:"Ворота",at:[0,68,0]},maze:{name:"Лабиринт",at:[-40,-26.5,0]},pond:{name:"Пруд",at:[27,-37,-1.2]},rotunda:{name:"Беседка",at:[0,-41,0]}},fs={x0:-72,x1:72,z0:-72,z1:74},y1=(n,t)=>(n/4.7)**2+((t+6.5)/6)**2<1.04&&t<-.3;function tn(n,t,e=0){if(t<-8.3&&t>-17.3){if(n>-15.3&&n<-6.3)return"stairs";if(!e&&n>6.3&&n<15.3)return"garden"}return y1(n,t)?e?"uoval":"oval":e?t>8.3&&t<11.2&&Math.abs(n)<5.7?"balcony":n<-5?"ugal":n>5?"ubed":"uhall":Math.abs(n)<30.3&&Math.abs(t)<8.3?n<-15.5?t<1.25?"big":"cab":n>15.5?t<-2?"cinema":"dining":n<-5?"gallery":n>5?"library":"hall":"yard"}var ve={xa:-12.6,xb:-9,z0:-10.6,z1:-15,h:2.55};function ds(n,t,e=0){let i=tn(n,t,e);if(i==="stairs"){if(t<=ve.z1)return Lt+ve.h;let s=(ve.z0-t)/(ve.z0-ve.z1);return t<ve.z0&&n<ve.xa?Lt+ve.h*s:t<ve.z0&&n>ve.xb?Lt+ve.h*(2-s):e&&t>=ve.z0?Be:Lt}return i!=="yard"?e?Be:Lt:Math.abs(n)<6&&t>=8&&t<=12.5?Lt:Math.abs(n)<4&&t>12.5&&t<15.3?Lt*(1-(t-12.5)/2.8):Math.hypot(n,t+48)<4.1?.3:0}var Vf=(n,t,e)=>tn(n,t,e)!=="stairs"||t<=ve.z1||t>=ve.z0?e:n>ve.xb?1:0,Zn=[],us=class{constructor(t,e,i,s,r,o=Lt,a=0){this.fy=o,this.lv=a,this.id=t,this.room=e,this.A=i,this.H=r;let l=s[0]-i[0],c=s[1]-i[1];this.L=Math.hypot(l,c),this.d=[l/this.L,c/this.L],this.n=[-this.d[1],this.d[0]],this.open=[],this.block=[]}at(t){return{x:this.A[0]+this.d[0]*t,z:this.A[1]+this.d[1]*t,nx:this.n[0],nz:this.n[1]}}uOf(t,e){return(t-this.A[0])*this.d[0]+(e-this.A[1])*this.d[1]}hits(t,e){let i=e.x*this.n[0]+e.z*this.n[1];if(Math.abs(i)<1e-6)return[];let s=((this.A[0]-t.x)*this.n[0]+(this.A[1]-t.z)*this.n[1])/i;return s<.001?[]:[{t:s,u:this.uOf(t.x+e.x*s,t.z+e.z*s),front:i<0}]}sag(){return 0}},yi=class{constructor(t,e,i,s,r,o,a,l=Lt,c=0){Object.assign(this,{id:t,room:e,cx:i,cz:s,a:r,b:o,H:a,fy:l,lv:c,open:[],block:[]}),this.N=720,this.tab=[0];let h=this.pt(0);for(let u=1;u<=this.N;u++){let f=this.pt(u/this.N*2*Math.PI);this.tab.push(this.tab[u-1]+Math.hypot(f[0]-h[0],f[1]-h[1])),h=f}this.L=this.tab[this.N]}pt(t){return[this.cx-this.a*Math.sin(t),this.cz+this.b*Math.cos(t)]}at(t){t=Math.max(0,Math.min(this.L,t));let e=0,i=this.N;for(;i-e>1;){let h=e+i>>1;this.tab[h]<=t?e=h:i=h}let s=(t-this.tab[e])/(this.tab[i]-this.tab[e]),[r,o]=this.pt((e+s)/this.N*2*Math.PI),a=-(r-this.cx)/this.a**2,l=-(o-this.cz)/this.b**2,c=Math.hypot(a,l);return{x:r,z:o,nx:a/c,nz:l/c}}uOf(t,e){let i=Math.atan2(-(t-this.cx)/this.a,(e-this.cz)/this.b);i<0&&(i+=2*Math.PI);let s=i/(2*Math.PI)*this.N,r=Math.min(this.N-1,s|0);return this.tab[r]+(this.tab[r+1]-this.tab[r])*(s-r)}hits(t,e){let i=(t.x-this.cx)/this.a,s=(t.z-this.cz)/this.b,r=e.x/this.a,o=e.z/this.b,a=r*r+o*o,l=i*r+s*o,c=i*i+s*s-1,h=l*l-a*c;return h<0||a<1e-9?[]:[(-l-Math.sqrt(h))/a,(-l+Math.sqrt(h))/a].map((u,f)=>({t:u,u:this.uOf(t.x+e.x*u,t.z+e.z*u),front:f===1})).filter(u=>u.t>.001)}sag(t,e=0){let i=this.at(e),s=0;for(let r=-6;r<=6;r++){let o=this.at(e+r/6*(t/2+.03));s=Math.max(s,(o.x-i.x)*i.nx+(o.z-i.z)*i.nz)}return s+.012}},Rn=n=>Zn.find(t=>t.id===n),Ne=0,Hf=[],Ua=[],Da=[],ze={push:(n,t=1/0)=>Ua.push([...n,Ne,t])},xi={push:(n,t=1/0)=>Da.push([...n,Ne,t])},se=(n,t,e,i)=>Hf.push([n,t,e,i,Ne]),Ia=.06;function Jc(n,t,e=0,i=.3){let s=0;for(let[r,o,a,l,c]of Ua)c<1/0&&c>s&&(l===2||l===e)&&Math.hypot(n-r,t-o)<a+i&&(s=c);for(let[r,o,a,l,c,h]of Da)h<1/0&&h>s&&(c===2||c===e)&&n>r-i&&n<o+i&&t>a-i&&t<l+i&&(s=h);return s}function Wf(n,t,e,i,s=.3){let r=0;for(let[o,a,l,c,h]of Ua)h<=i+Ia&&h>r&&(c===2||c===e)&&Math.hypot(n-o,t-a)<l+s&&(r=h);for(let[o,a,l,c,h,u]of Da)u<=i+Ia&&u>r&&(h===2||h===e)&&n>o-s&&n<a+s&&t>l-s&&t<c+s&&(r=u);return r}function ar(n,t=0,e=0,i=.32){for(let s=0;s<3;s++){for(let[r,o,a,l,c]of Hf){if(c!==2&&c!==t||n.x<Math.min(r,a)-i||n.x>Math.max(r,a)+i||n.z<Math.min(o,l)-i||n.z>Math.max(o,l)+i)continue;let h=a-r,u=l-o,f=((n.x-r)*h+(n.z-o)*u)/(h*h+u*u);f=Math.max(0,Math.min(1,f));let p=n.x-r-h*f,_=n.z-o-u*f,v=Math.hypot(p,_);v<i&&v>1e-6&&(n.x+=p/v*(i-v),n.z+=_/v*(i-v))}for(let[r,o,a,l,c]of Ua){if(l!==2&&l!==t||c<=e+Ia)continue;let h=n.x-r,u=n.z-o,f=Math.hypot(h,u)||1e-4;f<a+i&&(n.x=r+h/f*(a+i),n.z=o+u/f*(a+i))}for(let[r,o,a,l,c,h]of Da){if(c!==2&&c!==t||h<=e+Ia)continue;let u=n.x-(r-i),f=o+i-n.x,p=n.z-(a-i),_=l+i-n.z;if(u>0&&f>0&&p>0&&_>0){let v=Math.min(u,f,p,_);v===u?n.x=r-i:v===f?n.x=o+i:v===p?n.z=a-i:n.z=l+i}}}n.x=Math.max(fs.x0+.7,Math.min(fs.x1-.7,n.x)),n.z=Math.max(fs.z0+.7,Math.min(fs.z1-.7,n.z))}var Qr=[],yn=(n,t,e,i,s)=>{let r=s||[n-Math.sin(e||0)*.85,t-Math.cos(e||0)*.85];Qr.push({x:n,z:t,yaw:e,h:i,out:r,lv:Ne})},Kc=[[-10.8,-13,16,2],[10.8,-13,9,0],[-10.1,-3.4,9,1],[-10.1,3.4,9,1],[0,4,7,1],[0,-5.4,7,1],[10.1,0,11,1],[0,4,8],[0,-5.4,7],[10.1,0,13],[-10.1,-3.4,10],[-10.1,3.4,10],[-19.6,-3.5,8],[-26.4,-3.5,8],[-23,4.75,9],[19.6,3.1,8],[26.4,3.1,8],[23,-5.1,4]],v1={hall:"low",oval:"low",gallery:"low",library:"low",big:"w",cab:"w",dining:"e",cinema:"e",stairs:"st",garden:"gd",ugal:"up",uhall:"up",ubed:"up",uoval:"up"},b1={yard:"low w e st gd up front rear",balcony:"up front",hall:"low w e front rear",oval:"low rear",gallery:"low w st front",library:"low e gd front",big:"w low front",cab:"w low front",dining:"e low front",cinema:"e low",garden:"gd low rear",stairs:"st low up rear",ugal:"up st front",uhall:"up front rear",ubed:"up front",uoval:"up rear"},jc=n=>v1[n],Xf=n=>b1[n].split(" ");function Yf(n,t){let e=Lt,i=hs,s={};for(let d of["ext","low","w","e","st","gd","up","front","rear"])s[d]=new Jr(t);let r=s.low,o=s.w,a=s.e,l=Kr(21),c=Lt+5.2,h=d=>{e=d?Be:Lt,i=d?x1:hs,Ne=d?1:0};function u(d,x,S,E,R,N=0,z=!1,G=0,Y=x.L,q=S){let ct=new Set([G,Y]),et=new Set([S,E]);if(x instanceof yi)for(let L=0;L<=96;L++){let B=L/96*x.L;B>G&&B<Y&&ct.add(B)}for(let L of R){for(let B of[L.u0,L.u1])B>G&&B<Y&&ct.add(B);for(let B of[L.v0,L.v1])B>S&&B<E&&et.add(B)}let dt=[...ct].sort((L,B)=>L-B),M=[...et].sort((L,B)=>L-B);for(let L=0;L+1<dt.length;L++)for(let B=0;B+1<M.length;B++){let X=(dt[L]+dt[L+1])/2,W=(M[B]+M[B+1])/2;if(dt[L+1]-dt[L]<1e-5||R.some(Me=>X>Me.u0&&X<Me.u1&&W>Me.v0&&W<Me.v1))continue;let Et=x.at(dt[L]),kt=x.at(dt[L+1]),Xt=z?-1:1,Jt=(Me,Ge)=>[Me.x+Me.nx*N,Ge,Me.z+Me.nz*N],ie=Me=>[Me.nx*Xt,0,Me.nz*Xt],jt=[Jt(Et,M[B]),Jt(kt,M[B]),Jt(kt,M[B+1]),Jt(Et,M[B+1])],Qt=[[dt[L],M[B]-q],[dt[L+1],M[B]-q],[dt[L+1],M[B+1]-q],[dt[L],M[B+1]-q]],ge=[ie(Et),ie(kt),ie(kt),ie(Et)];z&&(jt=[jt[1],jt[0],jt[3],jt[2]],Qt=[Qt[1],Qt[0],Qt[3],Qt[2]],ge=[ge[1],ge[0],ge[3],ge[2]]),r.quad(d,jt,Qt,ge)}}function f(d,x,S,E,R,N=[],z=e){let G=x instanceof yi?72:1,Y=[[0,x.L]];for(let q of N)Y=Y.flatMap(([ct,et])=>q.u1<=ct||q.u0>=et?[[ct,et]]:[[ct,q.u0],[q.u1,et]].filter(dt=>dt[1]-dt[0]>.02));for(let[q,ct]of Y){let et=Math.max(1,Math.round(G*(ct-q)/x.L));for(let dt=0;dt<et;dt++){let M=x.at(q+(ct-q)*dt/et),L=x.at(q+(ct-q)*(dt+1)/et),B=Math.hypot(L.x-M.x,L.z-M.z),X=-(L.z-M.z)/B,W=(L.x-M.x)/B;r.box(d,(M.x+L.x)/2+X*(R/2-.01),z+S+E/2,(M.z+L.z)/2+W*(R/2-.01),B+(G>1?.02:0),E,R,Math.atan2(X,W))}}}let p=[[0,1],[1,1],[1,0],[0,0]];function _(d,x,S=t.trim){u(x,d,e,e+i,d.open.map(G=>({...G,v0:G.v0+e,v1:G.v1+e})));let E=d.open.filter(G=>G.v0<.1),R=d.open.filter(G=>G.v0<.95),N=G=>({u0:G.u0-.14,u1:G.u1+.14});f(t.trim,d,0,.2,.05,E.map(N)),f(t.trim,d,.92,.07,.05,R.map(N)),f(S,d,.2,.72,.02,R.map(N)),f(t.trim,d,i-.24,.24,.14),f(t.trim,d,i-.34,.11,.07);let z=d instanceof yi?48:1;for(let G=0;G<z;G++){let Y=d.at(d.L*G/z),q=d.at(d.L*(G+1)/z),ct=.03,et=e+i-.34,dt=et-.9;r.quad(t.ao,[[Y.x+Y.nx*ct,dt,Y.z+Y.nz*ct],[q.x+q.nx*ct,dt,q.z+q.nz*ct],[q.x+q.nx*ct,et,q.z+q.nz*ct],[Y.x+Y.nx*ct,et,Y.z+Y.nz*ct]],[[0,1],[1,1],[1,.15],[0,.15]],[Y.nx,0,Y.nz]);let M=.85,L=e+.012;r.quad(t.ao,[[Y.x,L,Y.z],[Y.x+Y.nx*M,L,Y.z+Y.nz*M],[q.x+q.nx*M,L,q.z+q.nz*M],[q.x,L,q.z]],[[0,0],[0,1],[1,1],[1,0]],[0,1,0])}}function v(d,x,S,E,R,N,z,G=t.trim){let Y=Math.cos(S),q=Math.sin(S),ct=et=>[d+et*Y,x-et*q];for(let et of[-1,1]){let[dt,M]=ct(et*(E/2+.07));r.box(G,dt,e+(R+N)/2,M,.14,N-R,z,S)}r.box(G,d,e+N+.09,x,E+.28,.18,z,S),r.box(G,d,e+N+.21,x,E+.44,.07,z+.1,S),R>.05&&r.box(G,d,e+R-.05,x,E+.36,.1,z+.12,S)}function g(d,x,S,E,R,N,z=2,G=4){let Y=Math.cos(S),q=Math.sin(S);r.add(t.glass,new Tn(E,N-R),d,e+(R+N)/2,x,S);for(let ct=0;ct<=z;ct++){let et=-E/2+E*ct/z;r.box(t.trim,d+et*Y,e+(R+N)/2,x-et*q,ct%z?.035:.08,N-R,.05,S)}for(let ct=0;ct<=G;ct++)r.box(t.trim,d,e+R+(N-R)*ct/G,x,E,ct%G?.035:.08,.05,S)}function m(d,x,S,E,R,N,z=1){let G=Math.cos(S),Y=Math.sin(S);for(let q of[-1,1]){let ct=new Tn(.42,R+.15,14,5),et=ct.attributes.position;for(let M=0;M<et.count;M++){let L=et.getX(M),B=et.getY(M)/(R+.15)+.5,X=1-.45*Math.exp(-(((B-.38)/.16)**2));et.setZ(M,Math.sin(L*44)*.035),et.setX(M,q*.21+(L-q*.21)*X)}ct.computeVertexNormals();let dt=q*(E/2+.1);r.add(N,ct,d+dt*G,e+(R+.15)/2+.02,x-dt*Y,S)}r.box(N,d,e+R+.14,x,E+.8,.34,.16,S),r.box(t.gold,d,e+R+.33,x,E+.86,.05,.2,S)}function A(d,x,S,E,R,N,z=!0){let G=Math.cos(E),Y=Math.sin(E),q=(et,dt)=>[d+et*G+dt*Y,S-et*Y+dt*G],ct=(et,dt,M,L,B,X,W)=>{let[Et,kt]=q(dt,L);r.box(et,Et,x+M,kt,B,X,W,E)};ct(t.fake,0,N/2,0,R,N,.06);for(let et of[-1,0,1])ct(t.trim,et*R/2,N/2,.03,et?.12:.04,N,.1);for(let et=0;et<=4;et++)ct(t.trim,0,N*et/4,.03,R,et%4?.04:.12,.1);ct(t.trim,0,-.1,.08,R+.4,.12,.26),z&&(ct(t.trim,0,N+.16,.06,R+.4,.16,.22),ct(t.trim,0,N+.27,.1,R+.6,.07,.34))}let y={v0:0,v1:3},T={v0:.8,v1:3.5};function O(d,x){let S=$n[d],E={n:new us(d+"-n",d,[S.x0,S.z0],[S.x1,S.z0],i,e,S.both?2:Ne),s:new us(d+"-s",d,[S.x1,S.z1],[S.x0,S.z1],i,e,S.both?2:Ne),w:new us(d+"-w",d,[S.x0,S.z1],[S.x0,S.z0],i,e,S.both?2:Ne),e:new us(d+"-e",d,[S.x1,S.z0],[S.x1,S.z1],i,e,S.both?2:Ne)};for(let[R,N,z,G]of x){let Y=E[R],q="ns".includes(R)?Y.uOf(N,Y.A[1]):Y.uOf(Y.A[0],N);Y.open.push({u0:q-z/2,u1:q+z/2,...G})}return Zn.push(...Object.values(E)),E}let I=O("hall",[["s",0,2,{v0:0,v1:3.1}],["s",-3.3,1.1,T],["s",3.3,1.1,T],["w",4,1.9,y],["e",4,1.9,y],["n",0,1.9,y]]),U=O("gallery",[["s",-12.3,1.4,T],["s",-7.9,1.4,T],["e",4,1.9,y],["w",-4.8,1.9,y],["n",-13.85,1.5,y]]),V=O("library",[["s",12.3,1.4,T],["s",7.9,1.4,T],["w",4,1.9,y],["e",.05,1.9,y],["n",13.4,1.5,y]]),Z=$n.oval,b=new yi("oval","oval",Z.cx,Z.cz,Z.a,Z.b,i);Zn.push(b);let P=b.L/2,at={v0:.35,v1:3.6};b.open.push({u0:0,u1:.96,...y},{u0:b.L-.96,u1:b.L,...y});let ht=[P-2.35,P,P+2.35];for(let d of ht)b.open.push({u0:d-.62,u1:d+.62,...at});let k=O("big",[["e",-4.8,1.9,y],["s",-23,1.9,y]]),st=O("cab",[["n",-23,1.9,y],...[-19,-23,-27].map(d=>["s",d,1.4,T])]),K=O("dining",[["w",.05,1.9,y],["n",18.6,1.9,y],...[19,23,27].map(d=>["s",d,1.4,T])]),ot=O("cinema",[["s",18.6,1.9,y]]);r=o;for(let d of Object.values(k))_(d,t.wallBig);for(let d of Object.values(st))_(d,t.wallCab,t.wood);r=a;for(let d of Object.values(K))_(d,t.wallDining);for(let d of Object.values(ot))_(d,t.wallCinema,t.wood);r=s.low;for(let d of Object.values(I))_(d,t.wallHall);for(let d of Object.values(U))_(d,t.wallGallery);for(let d of Object.values(V))_(d,t.wallLibrary,t.wood);_(b,t.wallOval),r=s.st,i=9.1;let it=O("stairs",[["s",-13.85,1.5,y],["s",-7.7,1.5,{v0:5.1,v1:8.1}],["n",-10.8,2.2,{v0:3.7,v1:7.9}]]);for(let d of Object.values(it))_(d,t.wallHall);i=hs,r=s.gd;let lt={v0:.5,v1:4},St=O("garden",[["s",13.4,1.5,y],...[8.3,10.8,13.3].map(d=>["n",d,1.8,lt]),...[-11.2,-14.7].flatMap(d=>[["e",d,2,lt],["w",d,2,lt]])]);for(let d of Object.values(St))_(d,t.wallGarden);h(!0),r=s.up;let _t={v0:.8,v1:3},zt=O("uhall",[["s",0,1.6,y],["s",-3.3,1.1,_t],["s",3.3,1.1,_t],["w",4,1.9,y],["e",4,1.9,y],["n",0,1.9,y]]),ee=O("ugal",[["s",-12.3,1.3,_t],["s",-7.9,1.3,_t],["e",4,1.9,y],["n",-7.7,1.5,y]]),j=O("ubed",[["s",12.3,1.3,_t],["s",7.9,1.3,_t],["w",4,1.9,y]]),pt=new yi("uoval","uoval",Z.cx,Z.cz,Z.a,Z.b,i,e,1);Zn.push(pt),pt.open.push({u0:0,u1:.96,...y},{u0:b.L-.96,u1:b.L,...y});for(let d of ht)pt.open.push({u0:d-.62,u1:d+.62,v0:.5,v1:3});for(let d of Object.values(zt))_(d,t.wallHall);for(let d of Object.values(ee))_(d,t.wallUp);for(let d of Object.values(j))_(d,t.wallBed);_(pt,t.wallYellow),h(!1),r=s.low;for(let d of Zn){for(let x of d.open)d.block.push({u0:x.u0-(x.v0>.1&&d.room!=="hall"?.5:.3),u1:x.u1+(x.v0>.1&&d.room!=="hall"?.5:.3),v0:x.v0-.2,v1:x.v1+.45});for(Ne of d.lv===2?[0,1]:[d.lv]){let x=d instanceof yi?48:1,S=d.open.filter(R=>d.lv===2&&Ne?R.v0===5.1:R.v0<.1),E=[0,d.L,...S.flatMap(R=>[R.u0,R.u1])];for(let R=1;R<x;R++)E.push(d.L*R/x);E=E.sort((R,N)=>R-N);for(let R=0;R+1<E.length;R++){let N=(E[R]+E[R+1])/2;if(E[R+1]-E[R]<.001||S.some(Y=>N>Y.u0&&N<Y.u1))continue;let z=d.at(E[R]),G=d.at(E[R+1]);se(z.x,z.z,G.x,G.z)}}}Ne=0,v(0,8.25,0,2,0,3.1,.6),v(-5,4,Math.PI/2,1.9,0,3,.6),v(5,4,Math.PI/2,1.9,0,3,.6),v(0,-.31,0,1.9,0,3,.82),v(-15.5,-4.8,Math.PI/2,1.9,0,3,1.1),v(15.5,.05,Math.PI/2,1.9,0,3,1.1),v(-23,1.25,0,1.9,0,3,.6),v(18.6,-2,0,1.9,0,3,.6),v(-13.85,-8.5,0,1.5,0,3,1.1),v(13.4,-8.5,0,1.5,0,3,1.1);for(let[d,x]of[[-13.85,0],[13.4,0],[-7.7,1]])for(let S of[-.75,.75])Ne=x,se(d+S,-8,d+S,-9);Ne=0;for(let d of[-1,1])se(d,8,d,8.5),se(d*5.25,3.05,d*4.75,3.05),se(d*5.25,4.95,d*4.75,4.95),se(d*.95,0,d*.95,-.65),se(-15,-4.8+d*.95,-16,-4.8+d*.95),se(15,.05+d*.95,16,.05+d*.95),se(-23+d*.95,1,-23+d*.95,1.5),se(18.6+d*.95,-1.75,18.6+d*.95,-2.25);for(let[d,x,S,E]of[[-1,1,8,8.5],[-5.25,-4.75,3.05,4.95],[4.75,5.25,3.05,4.95],[-.95,.95,-.66,0],[-16,-15,-5.75,-3.85],[15,16,-.9,1],[-23.95,-22.05,1,1.5],[17.65,19.55,-2.25,-1.75],[-14.6,-13.1,-9,-8],[12.65,14.15,-9,-8]])r.floor(t.stone,d,x,S,E,e);for(let[d,x]of[[-3.3,1.1],[3.3,1.1],[-12.3,1.4],[-7.9,1.4],[12.3,1.4],[7.9,1.4],...[-27,-23,-19,19,23,27].map(S=>[S,1.4])])v(d,8.25,0,x,T.v0,T.v1,.58),g(d,8.3,0,x,T.v0,T.v1),Math.abs(d)>5&&m(d,7.86,0,x,T.v1,d<-15?t.curtainRed:d<0||d>15?t.curtain:t.curtainRed);for(let d of ht){let x=b.at(d),S=Math.atan2(x.nx,x.nz);v(x.x-x.nx*.22,x.z-x.nz*.22,S,1.24,at.v0,at.v1,.56),g(x.x-x.nx*.24,x.z-x.nz*.24,S,1.24,at.v0,at.v1),m(x.x+x.nx*.16,x.z+x.nz*.16,S,1.24,at.v1,t.curtain)}{r=s.up,h(!0),v(0,8.25,0,1.6,0,3,.6),v(-5,4,Math.PI/2,1.9,0,3,.6),v(5,4,Math.PI/2,1.9,0,3,.6),v(0,-.31,0,1.9,0,3,.82),v(-7.7,-8.5,0,1.5,0,3,1.1);for(let[d,x,S,E]of[[-.8,.8,8,8.5],[-5.25,-4.75,3.05,4.95],[4.75,5.25,3.05,4.95],[-.95,.95,-.66,0],[-8.45,-6.95,-9,-8]])r.floor(t.stone,d,x,S,E,e);for(let d of[-1,1])se(d*.8,8,d*.8,8.5),se(d*5.25,3.05,d*4.75,3.05),se(d*5.25,4.95,d*4.75,4.95),se(d*.95,0,d*.95,-.65);for(let[d,x]of[[-3.3,1.1],[3.3,1.1],[-12.3,1.3],[-7.9,1.3],[12.3,1.3],[7.9,1.3]])v(d,8.25,0,x,.8,3,.58),g(d,8.3,0,x,.8,3,2,3),Math.abs(d)>5&&m(d,7.86,0,x,3,d<0?t.curtain:t.curtainBlue);for(let d of ht){let x=pt.at(d),S=Math.atan2(x.nx,x.nz);v(x.x-x.nx*.22,x.z-x.nz*.22,S,1.24,.5,3,.56),g(x.x-x.nx*.24,x.z-x.nz*.24,S,1.24,.5,3,2,3),m(x.x+x.nx*.16,x.z+x.nz*.16,S,1.24,3,t.curtain)}h(!1),r=s.st,v(-10.8,-17.25,0,2.2,3.7,7.9,.58),g(-10.8,-17.3,0,2.2,3.7,7.9,3,5),r=s.gd;for(let d of[8.3,10.8,13.3])v(d,-17.25,0,1.8,.5,4,.58),g(d,-17.3,0,1.8,.5,4,2,4);for(let d of[-11.2,-14.7])for(let x of[6.35,15.25])v(x,d,Math.PI/2,2,.5,4,.58),g(x,d,Math.PI/2,2,.5,4,2,4);r=s.low}for(let d of[-1,1])r.slab(t.wood,d*1.02,e,7.45,.07,3.05,.95),r.ball(t.gold,d*.95,e+1.1,7.1,.05,8);let xt=$n;r.floor(t.marble,xt.hall.x0,xt.hall.x1,0,8,e),r.floor(t.parquet,xt.gallery.x0,xt.gallery.x1,-8,8,e),r.floor(t.parquet,xt.library.x0,xt.library.x1,-8,8,e),r=o;for(let d of["big","cab"])r.floor(t.parquet,xt[d].x0,xt[d].x1,xt[d].z0,xt[d].z1,e);r=a,r.floor(t.parquet,16,30,-1.75,8,e),r.floor(t.carpetDark,16,30,-8,-2.25,e);for(let d of["big","cab","dining","cinema"])r=d==="big"||d==="cab"?o:a,r.floor(t.ceil,xt[d].x0,xt[d].x1,xt[d].z0,xt[d].z1,e+i,!1);r=s.low;for(let d of["hall","gallery","library"])r.floor(t.ceil,xt[d].x0,xt[d].x1,xt[d].z0,xt[d].z1,e+i,!1);h(!0),r=s.up;for(let[d,x]of[["uhall",t.parquet],["ugal",t.parquet],["ubed",t.carpetBed]])r.floor(x,xt[d].x0,xt[d].x1,xt[d].z0,xt[d].z1,e),r.floor(t.ceil,xt[d].x0,xt[d].x1,xt[d].z0,xt[d].z1,e+i,!1);h(!1),r=s.st,r.floor(t.marble,-15,-6.6,-17,-9,Lt),r.floor(t.ceil,-15,-6.6,-17,-9,Lt+9.1,!1),r=s.gd,r.floor(t.tile,6.6,15,-17,-9,Lt),r.floor(t.ceil,6.6,15,-17,-9,Lt+hs,!1),r.floor(t.sky,7.8,13.8,-15.8,-10.2,Lt+hs-.05,!1);for(let d=0;d<=6;d++)r.box(t.trim,7.8+d,Lt+hs-.07,-13,.07,.1,5.7);for(let d of[-15.8,-13,-10.2])r.box(t.trim,10.8,Lt+hs-.07,d,6.1,.1,.07);r=s.low;let Wt=(d,x,S,E,R)=>{let N=new rs(1,64);if(R){let z=N.attributes.position,G=N.attributes.uv;for(let Y=0;Y<z.count;Y++)G.setXY(Y,z.getX(Y)*Z.a*S,z.getY(Y)*Z.b*S)}N.scale(Z.a*S,Z.b*S,1),N.rotateX(E?-Math.PI/2:Math.PI/2),r.add(d,N,Z.cx,x,Z.cz)};Wt(t.parquet,e,1,!0,!0),Wt(t.ceil,e+i,1,!1),Wt(t.carpetOval,e+.015,.74,!0);{let d=new as(1,.02,6,64);d.scale(Z.a*.62,Z.b*.62,2),d.rotateX(Math.PI/2),r.add(t.trim,d,Z.cx,e+i-.02,Z.cz)}h(!0),r=s.up,Wt(t.parquet,e,1,!0,!0),Wt(t.ceil,e+i,1,!1),Wt(t.carpetOval,e+.015,.62,!0),h(!1),r=s.low,r.slab(t.redEdge,0,e,4,1.8,.012,7.7),r.slab(t.red,0,e,4,1.62,.02,7.7);let Nt=(d,x,S=1)=>{let E=Ne===1?.85:1.5*Math.min(1,S),R=e+i-E;r.cyl(t.gold,d,R,x,.02,.02,E,6);for(let[N,z,G]of[[.62*S,10,-.08],[.36*S,6,.28]]){let Y=new as(N,.022,6,36);Y.rotateX(Math.PI/2),r.add(t.gold,Y,d,R+G,x);for(let q=0;q<z;q++){let ct=q/z*2*Math.PI,et=d+Math.cos(ct)*N,dt=x+Math.sin(ct)*N;r.cyl(t.trim,et,R+G,dt,.02,.02,.12,6),r.ball(t.bulb,et,R+G+.16,dt,.042,8),q%2===0&&r.box(t.gold,d+Math.cos(ct)*N/2,R+G,x+Math.sin(ct)*N/2,N,.016,.016,-ct)}}};Nt(0,4),Nt(0,-5.2),Nt(10.1,1),r.floor(t.sky,-11.7,-8.55,-5.6,5.6,e+i-.05,!1);for(let d=0;d<=7;d++)r.box(t.trim,-10.125,e+i-.07,-5.6+11.2*d/7,3.3,.1,d%7?.06:.16);for(let d of[-11.7,-10.125,-8.55])r.box(t.trim,d,e+i-.07,0,d===-10.125?.06:.16,.1,11.3);let Pt=(d,x,S,E,R,N,z,G=0,Y=.05)=>r.add(d,new Pa(R,N,z,2,Y),x,S+N/2,E,G),Vt=(d,x,S,E,R=0)=>{let N=new Tn(S,E);N.rotateX(-Math.PI/2),r.add(t.shade,N,d,e+.028,x,R)},Ut=(d,x,S,E,R)=>xi.push([d-S/2,d+S/2,x-E/2,x+E/2],R),D=(d,x,S,E,R,N,z=.06)=>{for(let G of[-1,1])for(let Y of[-1,1])r.slab(d,x+G*(E/2-z/2),e,S+Y*(R/2-z/2),z,N,z)},wt=(d,x,S,E)=>{for(let R of Zn){if(R.fy!==e||R instanceof yi)continue;let N=R.uOf(d,x),z=(d-R.A[0])*R.n[0]+(x-R.A[1])*R.n[1];z>0&&z<S+.14&&N>-S&&N<R.L+S&&R.block.push({u0:N-S,u1:N+S,v0:0,v1:E})}};for(let d of[-3.6,1]){Vt(-10.1,d,1.3,2.7),Pt(t.leather,-10.1,e+.36,d,.72,.14,2),D(t.wood,-10.1,d,.64,1.9,.37),Ut(-10.1,d,.7,2,.5);for(let x of[-.5,.5])yn(-10.1,d+x,null,.5,[-11.1,d+x])}for(let d of[-1,1]){let x=d*4.42,S=1.5;Vt(x,S,1,1.9),r.slab(t.stone,x,e+.82,S,.5,.05,1.35),r.slab(t.gold,x,e+.74,S,.42,.08,1.25),D(t.gold,x,S,.42,1.25,.76,.05),Ut(x,S,.5,1.35),wt(x,S,.34,1.62),wt(x,S,.74,.9),r.cyl(t.trim,x,e+.87,S,.08,.15,.3,14);for(let E=0;E<26;E++){let R=l()*6.28,N=l()*.24;r.ball(E%3?t.leaf2:t.flower,x+Math.cos(R)*N,e+1.24+l()*.26,S+Math.sin(R)*N,.05+l()*.035,6)}}let Q=(d,x)=>{Vt(d,x,1,1),r.cyl(t.pot,d,e,x,.2,.28,.46,14);for(let S=0;S<16;S++){let E=S*2.4,R=.1+l()*.34;r.ball(S%2?t.leaf:t.leaf2,d+Math.cos(E)*R,e+.75+l()*.95,x+Math.sin(E)*R,.17+l()*.09,7)}ze.push([d,x,.32]),wt(d,x,.71,1.96)};Q(-14.4,7.3),Q(-5.85,-7.4),Q(4.2,7.3),Q(-4.2,7.3);{Vt(0,-9.6,2.9,1.9),r.slab(t.wood,0,e+.74,-9.6,2.15,.07,1.12);for(let x of[-1,1]){r.slab(t.wood,x*.76,e,-9.6,.56,.74,1);for(let S of[0,1,2])x>0&&S===2||(r.slab(t.wood,x*.76,e+.08+S*.21,-9.6-.5,.46,.18,.04),r.ball(t.gold,x*.76,e+.17+S*.21,-9.6-.53,.02,6))}r.slab(t.wood,0,e+.08,-9.6+.42,1,.66,.06);for(let x of[-.72,0,.72])r.slab(t.gold,x,e+.14,-9.6+(x?.505:.455),x?.4:.7,.46,.012),r.slab(t.wood,x,e+.16,-9.6+(x?.51:.46),x?.36:.66,.42,.014);Ut(0,-9.6,2.15,1.12,.81),r.slab(t.leather,0,e+.81,-9.6-.05,.8,.008,.5),r.slab(t.paper,.06,e+.82,-9.6-.06,.24,.006,.32,.1),r.slab(t.navy,-.72,e+.81,-9.6,.2,.05,.28,.2),r.slab(t.red,-.72,e+.86,-9.6,.18,.04,.26,.05),r.cyl(t.gold,.8,e+.81,-9.6+.1,.09,.02,.3,12),r.cyl(t.green,.8,e+1.1,-9.6+.1,.19,.1,.16,16),Vt(0,-9.6-1.15,1.2,1.2),Pt(t.leather,0,e+.42,-9.6-1.1,.66,.14,.62),Pt(t.leather,0,e+.5,-9.6-1.42,.64,.85,.14);for(let x of[-1,1])Pt(t.leather,x*.34,e+.5,-9.6-1.1,.09,.24,.5,0,.03);r.cyl(t.dark,0,e+.06,-9.6-1.1,.05,.05,.38,8),r.cyl(t.dark,0,e,-9.6-1.1,.32,.28,.06,10),ze.push([0,-9.6-1.1,.38]),yn(0,-9.6-1.05,Math.PI,.56,[.95,-9.6-1.25]);for(let x of[-1,1]){let S=x*1.75,E=-5.6;Vt(S,E,1.5,2.9),Pt(t.sofa,S,e+.1,E,.92,.34,2.15),Pt(t.sofa,S+x*.36,e+.3,E,.24,.56,2.15);for(let R of[-1,1])Pt(t.sofa,S,e+.2,E+R*1,.9,.44,.2),Pt(t.sofa,S-x*.06,e+.4,E+R*.46,.64,.14,.88),Pt(t.cushion,S+x*.14,e+.52,E+R*.7,.14,.36,.36);Ut(S,E,.95,2.2,.54);for(let R of[-.46,.46])yn(S-x*.08,E+R,x*Math.PI/2,.54,[S-x*.82,E+R])}Vt(0,-5.6,1.4,1.9),r.slab(t.wood,0,e+.4,-5.6,.85,.05,1.35),D(t.wood,0,-5.6,.78,1.26,.4),r.cyl(t.trim,0,e+.45,-5.6,.14,.2,.08,16);for(let x=0;x<9;x++)r.ball(t.flower2,(l()-.5)*.26,e+.56+l()*.05,-5.6+(l()-.5)*.26,.055,7);Ut(0,-5.6,.85,1.35,.45)}let yt=(d,x,S,E,R=!0)=>{let N=Math.cos(S),z=Math.sin(S),G=(q,ct,et,dt,M,L,B)=>r.slab(q,d+ct*N+dt*z,e+et,x-ct*z+dt*N,M,L,B,S);G(E,0,.42,0,.48,.07,.46),G(t.wood,0,.38,0,.5,.05,.48),G(E,0,.56,.215,.4,.46,.05);for(let q of[-1,1])G(t.wood,q*.22,0,.22,.045,1.08,.045),G(t.wood,q*.22,0,-.2,.045,.4,.045);G(t.wood,0,1.04,.22,.5,.07,.05),ze.push([d,x,.24],.49);let Y=R?1:-1;yn(d,x,S,.49,[d+z*.8*Y,x+N*.8*Y])};r=o;{Nt(-19.6,-3.5,1.15),Nt(-26.4,-3.5,1.15);let d=new Tn(6.4,9.6);d.rotateX(-Math.PI/2),d.rotateY(Math.PI/2),r.add(t.rug,d,-23,e+.014,-3.5);for(let N of[-20.4,-25.6]){Vt(N,-3.5,1.3,2.7),Pt(t.cushion,N,e+.36,-3.5,.72,.14,2),D(t.gold,N,-3.5,.64,1.9,.37),Ut(N,-3.5,.7,2,.5);for(let z of[-.5,.5])yn(N,-3.5+z,null,.5,[N+(N<-23?.95:-.95),-3.5+z])}let x=-28,S=-6.1,E=new ir;E.moveTo(-.75,.75),E.lineTo(.75,.75),E.lineTo(.75,-.1),E.bezierCurveTo(.75,-.7,.15,-.55,.05,-1.1),E.bezierCurveTo(-.05,-1.45,-.75,-1.4,-.75,-.9),E.closePath();let R=new Wr(E,{depth:.28,bevelEnabled:!1,curveSegments:10});R.rotateX(Math.PI/2),r.add(t.dark,R,x,e+1,S,0),Vt(x,S,2.4,3);for(let[N,z]of[[-.62,.6],[.62,.6],[-.4,-1]])r.cyl(t.dark,x+N,e,S+z,.04,.06,.74,8);r.slab(t.dark,x,e+.78,S+.86,1.5,.1,.26),r.slab(t.paper,x,e+.88,S+.87,1.3,.015,.2);for(let N=0;N<24;N++)[2,6,9,13,16,20].includes(N)||r.slab(t.dark,x-.62+N*.054,e+.892,S+.82,.022,.014,.11);r.slab(t.paper,x,e+1.02,S+.45,.5,.3,.02),r.slab(t.leather,x,e+.44,S+1.5,.8,.08,.36),D(t.dark,x,S+1.5,.74,.3,.44,.05),Ut(x,S-.15,1.55,2.2),ze.push([x,S+1.5,.26],.5),yn(x,S+1.5,0,.5,[x,S+2.35]),Q(-29.4,.4),Q(-16.6,.4),Q(-16.6,-7.4)}{Nt(-23,4.75,1.1);let d=-23,x=4.75;Vt(d,x,8.4,3.2);let S=new xn(1,1,.08,40);S.scale(3.6,1,.95),r.add(t.wood,S,d,e+.76,x);let E=new xn(1,1,.03,40);E.scale(3.45,1,.82),r.add(t.leather,E,d,e+.805,x);for(let R of[-1.9,0,1.9])r.slab(t.wood,d+R,e,x,.5,.72,.7);for(let[R,N]of[[-3,.5],[-2,.72],[-1,.85],[0,.88],[1,.85],[2,.72],[3,.5]])xi.push([d+R-.5,d+R+.5,x-N,x+N],.82);for(let R of[-2.4,-1.2,0,1.2,2.4])for(let N of[-1,1])yt(d+R,x+N*(1.28-Math.abs(R)*.09),N>0?0:Math.PI,t.leather),r.slab(t.paper,d+R,e+.82,x+N*.5,.22,.006,.3);yt(d-4.05,x,-Math.PI/2,t.red),yt(d+4.05,x,Math.PI/2,t.red);for(let R of[-1.7,1.7])r.cyl(t.gold,d+R,e+.82,x,.09,.02,.3,12),r.cyl(t.green,d+R,e+1.1,x,.19,.1,.16,14);Q(-29.4,7.3),Q(-16.6,2.1)}r=a;{Nt(19.6,3.1),Nt(26.4,3.1);let d=23,x=3.4,S=new Tn(4.6,10.6);S.rotateX(-Math.PI/2),S.rotateY(Math.PI/2),r.add(t.rug,S,d,e+.014,x),Vt(d,x,9,2.6),r.slab(t.trim,d,e+.3,x,7.4,.44,1.36),r.slab(t.trim,d,e+.74,x,7.5,.04,1.46),D(t.wood,d,x,7.1,1.1,.4,.1),Ut(d,x,7.5,1.46,.78);for(let E of[-3,-1.8,-.6,.6,1.8,3])for(let R of[-1,1])yt(d+E,x+R*1.12,R>0?0:Math.PI,t.curtainRed),r.cyl(t.paper,d+E,e+.78,x+R*.5,.12,.14,.015,16),r.cyl(t.gold,d+E+.2,e+.78,x+R*.3,.035,.045,.13,8);yt(d-4.15,x,-Math.PI/2,t.curtainRed),yt(d+4.15,x,Math.PI/2,t.curtainRed);for(let E of[-2.4,0,2.4]){r.cyl(t.gold,d+E,e+.78,x,.08,.025,.34,10);for(let R of[-.14,0,.14])r.cyl(t.trim,d+E+R,e+1.12,x,.014,.014,.16,6),r.ball(t.bulb,d+E+R,e+1.3,x,.024,6);if(r.box(t.gold,d+E,e+1.12,x,.32,.02,.03),E)for(let R=0;R<8;R++)r.ball(R%2?t.flower2:t.leaf2,d+E-1.2*Math.sign(E)+(l()-.5)*.3,e+.88+l()*.1,x+(l()-.5)*.3,.07,6)}Q(29.4,7.3),Q(16.6,7.3),Q(29.4,-1.1)}{ot.e.block.push({u0:ot.e.L/2-2.4,u1:ot.e.L/2+2.4,v0:1,v1:4.05});let d=ot.e,x=d.L/2,S=d.at(x-2.35),E=d.at(x+2.35),R=q=>[q.x+q.nx*.006,q.z+q.nz*.006],[N,z]=R(S),[G,Y]=R(E);r.quad(t.paper,[[N,e+1.05,z],[G,e+1.05,Y],[G,e+4,Y],[N,e+4,z]]);for(let q of[20.6,22.9,25.2])for(let ct of[-1.65,-.55,.55,1.65]){let et=-5.12+ct;r.slab(t.red,q,e+.16,et,.66,.3,.74),r.slab(t.red,q-.32,e+.3,et,.16,.8,.74);for(let dt of[-1,1])r.slab(t.dark,q-.02,e+.1,et+dt*.46,.7,.56,.12);yn(q+.02,et,-Math.PI/2,.48,[q+.85,et])}for(let q of[20.6,22.9,25.2])Ut(q-.05,-5.12,.85,4.5,.48),Vt(q,-5.12,1.6,5.4);for(let q of[19,27.4])for(let ct of[-7.9,-2.35]){let et=ct<-5?1:-1;if(!(q<20&&et<0)){r.box(t.gold,q,e+2.5,ct+et*.06,.16,.34,.1);{let dt=et>0?ot.n:ot.s,M=dt.uOf(q,dt.A[1]);dt.block.push({u0:M-.12,u1:M+.12,v0:2.28,v1:2.86})}r.ball(t.bulb,q,e+2.76,ct+et*.12,.07,10)}}}r=s.low;let ut=[],Bt,Ot=["#6d2a26","#274336","#2b3b58","#7a5a2c","#3c2a22","#8b7a5a","#4b2f49","#a08a5c","#5a2020","#1f3a40"];function Ht(d,x,S,E){let R=Math.cos(E),N=Math.sin(E),z=(dt,M)=>[d+dt*R+M*N,x-dt*N+M*R],G=.4,Y=3.25,q=(dt,M,L,B,X,W,Et)=>{let[kt,Xt]=z(M,B);r.slab(dt,kt,e+L,Xt,X,W,Et,E)};q(t.wood,0,0,.03,S,Y,.05);for(let dt of[-1,1])q(t.wood,dt*(S/2-.03),0,G/2,.07,Y,G);q(t.wood,0,Y,G/2,S+.1,.12,G+.1),q(t.wood,0,0,G/2,S,.5,G+.04);for(let dt=0;dt<7;dt++){let M=.52+dt*.39;q(t.wood,0,M-.02,G/2,S-.1,.03,G-.02);let L=-S/2+.09;for(;L<S/2-.11;){let B=.028+l()*.034,X=.22+l()*.1;if(l()<.05){L+=.09;continue}let[W,Et]=z(L+B/2,G-.13);ut.push([W,e+M+.012+X/2,Et,B*.94,X,.2,E,Ot[l()*Ot.length|0]]),L+=B}}let[ct,et]=[z(-S/2,0),z(S/2,G+.03)];xi.push([Math.min(ct[0],et[0]),Math.max(ct[0],et[0]),Math.min(ct[1],et[1]),Math.max(ct[1],et[1])])}for(let d of[-6.35,-3.15,3.25,6.1])Ht(15,d,d>6?2.45:3.15,-Math.PI/2);V.e.block.push({u0:0,u1:V.e.L,v0:0,v1:3.5}),Ht(6.95,-8,2.9,0);{let d=V.n.uOf(6.95,-8);V.n.block.push({u0:d-1.6,u1:d+1.6,v0:0,v1:3.5})}Ht(11.88,-8,.95,0);{let d=V.n.uOf(11.88,-8);V.n.block.push({u0:d-.55,u1:d+.55,v0:0,v1:3.5})}{for(let E of[-1,1])r.slab(t.trim,10+E*.82,e,-8+.2,.34,1.2,.4);r.slab(t.trim,10,e+1.02,-8+.2,1.98,.24,.4),r.slab(t.stone,10,e+1.26,-8+.24,2.2,.07,.52),r.slab(t.dark,10,e,-8+.03,1.32,1.04,.05),r.slab(t.stone,10,e,-8+.5,2.1,.04,1);for(let[E,R]of[[-.12,.3],[.14,-.25],[0,.05]]){let N=new xn(.055,.055,.7,8);N.rotateZ(Math.PI/2),r.add(t.trunk,N,10+E,e+.1+Math.abs(R)*.3,-8+.2,R)}for(let E=0;E<7;E++)r.add(t.fire,new nr(.05+l()*.05,.2+l()*.22,6),10+(l()-.5)*.5,e+.3,-8+.18);r.cyl(t.gold,10-.85,e+1.33,-8+.25,.06,.02,.26,10),r.cyl(t.trim,10-.85,e+1.59,-8+.25,.018,.018,.16,6),r.cyl(t.gold,10+.85,e+1.33,-8+.25,.06,.02,.26,10),r.cyl(t.trim,10+.85,e+1.59,-8+.25,.018,.018,.16,6),xi.push([10-1.1,10+1.1,-8,-8+.55]);let S=V.n.uOf(10,-8);V.n.block.push({u0:S-1.15,u1:S+1.15,v0:0,v1:1.5})}{let d=new Tn(4.2,6.2);d.rotateX(-Math.PI/2),r.add(t.rug,d,10.1,e+.014,-2.2);for(let x of[-1,1]){let S=10.1+x*1.35,E=-4.6,R=-x*.5;Vt(S,E,1.5,1.5);let N=Math.cos(R),z=Math.sin(R),G=(q,ct)=>[S+q*N+ct*z,E-q*z+ct*N],Y=(q,ct,et,dt,M,L)=>{let[B,X]=G(q,ct);Pt(t.leather,B,e+et,X,dt,M,L,R,.06)};Y(0,0,.14,.8,.3,.8),Y(0,.36,.3,.8,.75,.18),Y(-.36,0,.3,.16,.36,.78),Y(.36,0,.3,.16,.36,.78),ze.push([S,E,.5],.46),yn(S,E,R,.46)}Vt(10.1,-.6,2.8,1.8),r.slab(t.wood,10.1,e+.73,-.6,2.1,.06,1.05),D(t.wood,10.1,-.6,1.95,.92,.73,.09),Ut(10.1,-.6,2.1,1.05,.79),r.slab(t.navy,9.6,e+.79,-.6,.26,.06,.34,.3),r.slab(t.red,9.62,e+.85,-.6,.24,.05,.32,.1),r.slab(t.paper,10.2,e+.79,-.55,.42,.02,.3,-.1),r.cyl(t.gold,10.9,e+.79,-.6,.09,.02,.3,12),r.cyl(t.green,10.9,e+1.08,-.6,.19,.1,.16,16),r.cyl(t.wood,7.4,e,-4.9,.26,.05,.5,12);{let x=new as(.42,.025,6,32);x.rotateX(Math.PI/2),r.add(t.wood,x,7.4,e+.86,-4.9)}for(let x of[0,1,2])r.cyl(t.wood,7.4+Math.cos(x*2.09)*.4,e,-4.9+Math.sin(x*2.09)*.4,.02,.02,.86,6);r.ball(t.globe,7.4,e+.88,-4.9,.36,26),Vt(7.4,-4.9,1.3,1.3),ze.push([7.4,-4.9,.44])}{let d=new pa(new dn(1,1,1),new Oi,ut.length),x=new fe,S=new Un,E=new wn,R=new ce;ut.forEach((N,z)=>{E.set(0,N[6],0),x.compose(new F(N[0],N[1],N[2]),S.setFromEuler(E),new F(N[3],N[4],N[5])),d.setMatrixAt(z,x),d.setColorAt(z,R.set(N[7]))}),d.computeBoundingSphere(),Bt=d}let re=(d,x,S,E,R=.72,N=t.wood)=>{Vt(d,x,S+.6,E+.6),r.slab(N,d,e+R-.05,x,S,.05,E),D(N,d,x,S-.1,E-.1,R-.05),Ut(d,x,S,E,R)},C=(d,x,S,E=t.flower,R=t.flower2)=>{r.cyl(t.trim,d,x,S,.07,.11,.24,12);for(let N=0;N<14;N++){let z=l()*6.28,G=l()*.17;r.ball(N%3?N%2?E:R:t.leaf2,d+Math.cos(z)*G,x+.32+l()*.18,S+Math.sin(z)*G,.045+l()*.025,6)}},w=(d,x,S,E,R,N=t.cushion)=>{let z=Math.cos(S),G=Math.sin(S),Y=(et,dt,M,L,B,X,W,Et=.05)=>Pt(et,d+dt*z+M*G,e+L,x-dt*G+M*z,B,X,W,S,Et);Vt(d,x,E+.7,1.6,S),Y(R,0,0,.1,E,.34,.9),Y(R,0,.36,.3,E,.56,.22);for(let et of[-1,1])Y(R,et*(E/2-.08),0,.2,.2,.44,.9),Y(R,et*E*.23,-.05,.4,E*.42,.14,.62),Y(N,et*E*.34,.16,.52,.34,.34,.13);let q=Math.abs(z)*E/2+Math.abs(G)*.45,ct=Math.abs(G)*E/2+Math.abs(z)*.45;Ut(d,x,q*2,ct*2,.54);for(let et of[-1,1]){let dt=d+et*E*.23*z,M=x-et*E*.23*G;yn(dt,M,S,.54,[dt-G*.95,M-z*.95])}},tt=(d,x,S,E)=>{let R=Math.cos(S),N=Math.sin(S),z=(G,Y,q,ct,et,dt)=>Pt(E,d+G*R+Y*N,e+q,x-G*N+Y*R,ct,et,dt,S,.06);Vt(d,x,1.5,1.5),z(0,0,.14,.8,.3,.8),z(0,.36,.3,.8,.75,.18),z(-.36,0,.3,.16,.36,.78),z(.36,0,.3,.16,.36,.78),ze.push([d,x,.5],.46),yn(d,x,S,.46)},rt=(d,x,S,E)=>{let R=new Tn(S,E);R.rotateX(-Math.PI/2),r.add(t.rug,R,d,e+.014,x)},gt=(d,x)=>{let S=x[0]-d[0],E=x[1]-d[1],R=x[2]-d[2],N=Math.hypot(S,R),z=Math.hypot(N,E);for(let[Y,q,ct]of[[1,.09,t.wood],[.12,.05,t.trim]]){let et=new dn(z+.05,Y>.5?.07:.05,q);et.rotateZ(Math.atan2(E,N)),et.rotateY(Math.atan2(-R,S)),r.add(ct,et,(d[0]+x[0])/2,(d[1]+x[1])/2+Y,(d[2]+x[2])/2)}let G=Math.round(N/.24);for(let Y=1;Y<G;Y++){let q=Y/G;r.box(t.trim,d[0]+S*q,d[1]+E*q+.55,d[2]+R*q,.035,.9,.035)}for(let Y of[d,x])r.slab(t.trim,Y[0],Y[1],Y[2],.13,1.08,.13),r.ball(t.gold,Y[0],Y[1]+1.15,Y[2],.075,10)};{r=s.st;let d=15,x=(ve.z0-ve.z1)/d,S=ve.h/d,E=2.4;for(let N=0;N<d;N++){let z=ve.z0-x*(N+.5),G=S*(N+1),Y=ve.h+S*(d-N),q=x+.001;r.slab(t.trim,-13.8,Lt,z,E,G,q),r.slab(t.red,-13.8,Lt+G,z,1.5,.012,q),r.slab(t.trim,-7.8,Lt,z,E,Y-S*0,q),r.slab(t.red,-7.8,Lt+Y,z,1.5,.012,q)}r.slab(t.trim,-10.8,Lt,-16,8.4,ve.h-.02,2),r.floor(t.stone,-15,-6.6,-17,-15,Lt+ve.h),r.box(t.trim,-10.8,Be-.13,-9.8,8.4,.24,1.6),r.floor(t.stone,-15,-6.6,-10.6,-9,Be);{let N=(z,G,Y,q,ct)=>{let et=z===it.n||z===it.s?[z.uOf(G,z.A[1]),z.uOf(Y,z.A[1])]:[z.uOf(z.A[0],G),z.uOf(z.A[0],Y)];z.block.push({u0:Math.min(...et),u1:Math.max(...et),v0:q,v1:ct})};N(it.n,-15,-6.6,0,ve.h+.06);for(let z=0;z<d;z++){let G=ve.z0-x*z;N(it.w,G,G-x,0,S*(z+1)+.06),N(it.e,G,G-x,0,ve.h+S*(d-z)+.06)}for(let z of[it.w,it.e])N(z,-17,-15,0,ve.h+.06),N(z,-10.65,-9,4.8,5.2);N(it.s,-15,-6.6,4.8,5.2),N(it.w,-10.7,-10.5,4.8,6.3)}let R=Lt+ve.h;gt([-12.6,Lt,-10.6],[-12.6,R,-15]),gt([-12.6,R,-15],[-9,R,-15]),gt([-9,R,-15],[-9,Be,-10.6]),gt([-9,Be,-10.6],[-15,Be,-10.6]),Ne=2,se(-12.6,-10.6,-12.6,-15),se(-9,-10.6,-9,-15),se(-12.6,-15,-9,-15),Ne=0,se(-9,-10.6,-6.6,-10.6),Ne=1,se(-15,-10.6,-9,-10.6),Ne=0,Vt(-10.8,-14,1.6,1.6),r.slab(t.stone,-10.8,Lt,-14.2,.8,.9,.8),C(-10.8,Lt+.9,-14.2),Ut(-10.8,-14.2,.8,.8);{let N=e;e=Be-.1,Nt(-10.8,-13,1.35),e=N}}{r=s.gd;let d=(x,S,E)=>{Vt(x,S,1.5,1.5),r.cyl(t.pot,x,e,S,.32,.42,.55,14),r.cyl(t.trunk,x,e+.5,S,.07,.05,1.7*E,7);for(let R=0;R<11;R++){let N=R*2.4,z=new nr(.16,1.25,4);z.scale(1,1,.25),z.translate(0,.62,0),z.rotateX(1.05+R%3*.28),r.add(R%2?t.leaf:t.leaf2,z,x,e+.5+1.7*E,S,N)}ze.push([x,S,.45]),wt(x,S,1.3,3)};d(7.5,-16.2,1),d(14.1,-16.2,1.1),d(7.5,-9.9,.9),d(7.4,-13,.8),d(14.2,-13,.9),r.cyl(t.stone,10.8,e,-13,1.25,1.25,.45,28),r.cyl(t.water,10.8,e+.36,-13,1.08,1.08,.12,28),r.cyl(t.stone,10.8,e+.4,-13,.16,.12,.75,12),r.cyl(t.stone,10.8,e+1.1,-13,.15,.5,.12,18),r.cyl(t.water,10.8,e+1.19,-13,.45,.45,.05,18),ze.push([10.8,-13,1.25]);for(let[x,S,E]of[[10.8,-16.1,Math.PI],[10.6,-9.85,0]]){r.slab(t.wood,x,e+.4,S,1.7,.07,.46);for(let R of[-.7,.7])r.slab(t.dark,x+R,e,S,.07,.4,.4);Ut(x,S,1.7,.46,.48);for(let R of[-.42,.42])yn(x+R,S,E,.48)}for(let[x,S]of[[9.2,-16.4],[12.5,-16.4],[14.4,-14.9],[14.4,-11.3],[7.2,-11.4],[7.2,-14.7]]){r.cyl(t.pot,x,e,S,.16,.22,.3,10);for(let E=0;E<9;E++){let R=E*2.4,N=.05+l()*.2;r.ball(E%3?t.leaf2:E%2?t.flower:t.flower2,x+Math.cos(R)*N,e+.4+l()*.28,S+Math.sin(R)*N,.09+l()*.05,6)}ze.push([x,S,.25])}}h(!0),r=s.up,Nt(0,4,.95),rt(0,4,3.4,5.4),Vt(0,4,1.7,1.7),r.cyl(t.wood,0,e+.7,4,.62,.62,.05,28),r.cyl(t.wood,0,e,4,.3,.07,.7,12),ze.push([0,4,.62],.75),C(0,e+.75,4,t.flower2,t.flower),w(-3.95,1.45,-Math.PI/2,2,t.navy),w(3.95,1.45,Math.PI/2,2,t.navy),Q(4.25,7.4),Q(-4.25,7.4);{Nt(-10.1,-3.6,.95),Nt(-10.1,3.6,.95);for(let d of[-2.6,1.6]){Vt(-10.1,d,1.3,2.7),Pt(t.curtainRed,-10.1,e+.36,d,.72,.14,2),D(t.gold,-10.1,d,.64,1.9,.37),Ut(-10.1,d,.7,2,.5);for(let x of[-.5,.5])yn(-10.1,d+x,null,.5,[-11.1,d+x])}Q(-14.4,7.3),Q(-14.4,-7.3),Q(-5.9,7.3),Q(-9.5,-7.4)}{Nt(10.1,0,.95),rt(9.6,-1.2,5,7);let d=13.5,x=-4;Vt(d,x,3.6,3.2),r.slab(t.wood,d,e,x,2.5,.34,2.1),Pt(t.sofa,d,e+.32,x,2.42,.3,2.02,0,.08),Pt(t.curtainBlue,d-.45,e+.36,x,1.5,.3,2.08,0,.07);for(let S of[-.5,.5])Pt(t.paper,d+.85,e+.6,x+S,.5,.16,.8,0,.07);r.slab(t.wood,d+1.28,e,x,.1,1.35,2.1);for(let S of[-1.2,1.24])for(let E of[-1.02,1.02])r.slab(t.wood,d+S,e,x+E,.08,2.5,.08);r.slab(t.curtainBlue,d,e+2.46,x,2.62,.1,2.22);for(let S of[-1.08,1.08])r.slab(t.gold,d,e+2.4,x+S,2.6,.06,.04);r.slab(t.gold,d-1.3,e+2.4,x,.04,.06,2.2),Ut(d,x,2.6,2.2),yn(d-.5,x,Math.PI/2,.62,[d-1.75,x]),j.e.block.push({u0:j.e.uOf(15,x-1.2),u1:j.e.uOf(15,x+1.2),v0:0,v1:2.7});for(let S of[-1.65,1.65])re(14.6,x+S,.55,.55,.6),r.cyl(t.gold,14.6,e+.6,x+S,.08,.02,.28,10),r.cyl(t.paper,14.6,e+.86,x+S,.16,.1,.2,14);re(10.1,6.7,1.7,.75,.74),r.slab(t.paper,10.1,e+.74,6.6,.3,.008,.22,.2),r.cyl(t.gold,10.75,e+.74,6.8,.08,.02,.26,10),r.cyl(t.green,10.75,e+.98,6.8,.17,.09,.15,14),yt(10.1,5.95,Math.PI,t.curtainBlue),tt(7,-5.6,-2.4,t.cushion),tt(7,-2.9,-.75,t.cushion),re(6.2,-4.2,.6,.6,.5);{let S=j.n,E=S.uOf(9.8,-8);r.slab(t.wood,9.8,e,-7.7,2.2,2.4,.6);for(let R of[-.55,.55])r.slab(t.trim,9.8+R,e+.1,-7.39,1,2.15,.03),r.ball(t.gold,9.8+R*.12,e+1.2,-7.35,.035,8);xi.push([8.7,10.9,-8,-7.38]),S.block.push({u0:E-1.2,u1:E+1.2,v0:0,v1:2.5})}Q(14.4,7.3),Q(5.95,7.3)}Nt(0,-6,.95),w(-2.6,-6.6,-Math.PI/2,2.1,t.curtain,t.paper),w(2.6,-6.6,Math.PI/2,2.1,t.curtain,t.paper),Vt(0,-6.6,1.7,1.7),r.cyl(t.trim,0,e+.46,-6.6,.6,.6,.04,28),r.cyl(t.gold,0,e,-6.6,.26,.06,.46,12),ze.push([0,-6.6,.6],.5),C(0,e+.5,-6.6,t.flower2,t.paper),tt(-1.25,-9.7,Math.PI+.45,t.sofa),tt(1.25,-9.7,Math.PI-.45,t.sofa),h(!1),r=s.low,r=s.ext;let $=15.5,Ft=8.5,Mt=-8.5,Tt=4.86,vt=(d,x,S=[],E=Ye)=>{let R=new us("x","x",d,x,1),N=S.map(([z,G,Y,q])=>{let ct=Math.abs(R.d[0])>.5?R.uOf(z,d[1]):R.uOf(d[0],z);return{u0:ct-G/2,u1:ct+G/2,v0:Y+Lt,v1:q+Lt}});u(t.plinth,R,0,Lt,N),u(t.facade,R,Lt,E,N),f(t.trim,R,Lt-.06,.14,.1,N.filter(z=>z.v0<=Lt+.01),0),E===Ye&&f(t.trim,R,Lt+4.55,.16,.1,[],0),f(t.trim,R,E-.75,.2,.16,[],0),f(t.trim,R,E-.3,.16,.42,[],0),f(t.trim,R,E-.14,.16,.62,[],0);for(let z=.3;z<R.L;z+=.52){let G=R.at(z);r.box(t.trim,G.x+G.nx*.2,E-.39,G.z+G.nz*.2,.2,.16,.26,Math.atan2(G.nx,G.nz))}return R},ne=[[0,2,0,3.1],...[-12.3,-7.9,7.9,12.3].map(d=>[d,1.4,T.v0,T.v1]),[-3.3,1.1,T.v0,T.v1],[3.3,1.1,T.v0,T.v1],[0,1.6,5.1,8.1],...[-12.3,-7.9,7.9,12.3].map(d=>[d,1.3,5.9,8.1]),[-3.3,1.1,5.9,8.1],[3.3,1.1,5.9,8.1]];vt([-$,Ft],[$,Ft],ne),vt([$,Ft],[$,Mt],[[.05,1.9,0,3]]),vt([-$,Mt],[-$,Ft],[[-4.8,1.9,0,3]]);for(let d of[-1,1]){let x=d*30.5,S=[19,23,27].map(E=>[d*E,1.4,T.v0,T.v1]);d>0?vt([$,Ft],[x,Ft],S,c):vt([x,Ft],[-$,Ft],S,c),d>0?vt([x,Ft],[x,Mt],[],c):vt([x,Mt],[x,Ft],[],c),d>0?vt([x,Mt],[$,Mt],[],c):vt([-$,Mt],[x,Mt],[],c),r.floor(t.roof,Math.min(d*$,x),Math.max(d*$,x),Mt,Ft,c+.02);for(let E of[Ft-.15,Mt+.15])r.box(t.trim,d*23,c+.3,E,15,.5,.24),r.box(t.trim,d*23,c+.58,E,15.1,.1,.36);r.box(t.trim,x-d*.15,c+.3,0,.24,.5,16.8),r.box(t.trim,x-d*.15,c+.58,0,.36,.1,17);for(let E of[19,23,27])A(d*E,Lt+T.v0,Mt-.02,Math.PI,1.4,2.7);for(let E of[-5.5,0,5.5])A(x+d*.02,Lt+T.v0,E,d*Math.PI/2,1.4,2.7);se(d*$,Ft,x,Ft),se(x,Ft,x,Mt),se(x,Mt,d*$,Mt),r.slab(t.hedge,d*23,0,9.4,12.4,.7,.9),xi.push(d>0?[16.8,29.2,8.5,9.9]:[-29.2,-16.8,8.5,9.9])}vt([$,Mt],[Tt,Mt],[[13.4,1.5,0,3]]),vt([-Tt,Mt],[-$,Mt],[[-13.85,1.5,0,3],[-7.7,1.5,5.1,8.1]]);{vt([-$,-17.5],[-$,Mt]),vt([-6.1,-17.5],[-$,-17.5],[[-10.8,2.2,3.7,7.9]]),vt([-6.1,Mt],[-6.1,-17.5]),r.floor(t.roof,-$,-6.1,-17.5,Mt,Ye+.02);let x=[-11.2,-14.7].map(S=>[S,2,.5,4]);vt([$,-17.5],[6.1,-17.5],[8.3,10.8,13.3].map(S=>[S,1.8,.5,4]),c),vt([$,Mt],[$,-17.5],x,c),vt([6.1,-17.5],[6.1,Mt],x,c),r.floor(t.roof,6.1,$,-17.5,Mt,c+.02),r.box(t.trim,10.8,c+.3,-17.5+.15,9.4,.5,.24);for(let S of[6.25,$-.15])r.box(t.trim,S,c+.3,-13,.24,.5,9);Ne=0,se(-$,-17.5,-$,Mt),se(-$,-17.5,-6.1,-17.5),se(-6.1,-17.5,-6.1,Mt),se(6.1,-17.5,6.1,Mt),se(6.1,-17.5,$,-17.5),se($,-17.5,$,Mt);for(let S of[-9.5,-15.6])A(-6.08,Lt+1,S,Math.PI/2,1.1,2.4);for(let S of[-10.5,-13,-15.5])A(-$-.02,Lt+5.9,S,-Math.PI/2,1.1,2.1)}let bt=0,be=0;for(let d=0;d<b.L;d+=.02){let x=b.at(d);x.z-x.nz*.45<Mt&&(bt||(bt=d),be=d)}{let d=[...b.open.filter(E=>E.v0>.1).map(E=>({...E,v0:E.v0+Lt,v1:E.v1+Lt})),...pt.open.filter(E=>E.v0>.1).map(E=>({...E,v0:E.v0+Be,v1:E.v1+Be}))];u(t.plinth,b,0,Lt,d,-.45,!0,bt,be),u(t.facade,b,Lt,Ye,d,-.45,!0,bt,be);let x=28;for(let E=0;E<x;E++){let R=b.at(bt+(be-bt)*E/x),N=b.at(bt+(be-bt)*(E+1)/x),z=B=>[B.x-B.nx*.45,B.z-B.nz*.45],G=z(R),Y=z(N),q=Math.hypot(Y[0]-G[0],Y[1]-G[1])+.1,ct=-(R.nx+N.nx)/2,et=-(R.nz+N.nz)/2,dt=Math.atan2(ct,et),M=(G[0]+Y[0])/2,L=(G[1]+Y[1])/2;for(let[B,X,W]of[[Lt-.06,.14,.1],[Lt+4.55,.16,.1],[Ye-.75,.2,.16],[Ye-.3,.16,.42],[Ye-.14,.16,.62]])r.box(t.trim,M+ct*W/2,B+X/2,L+et*W/2,q+W*.12,X,W,dt);r.box(t.trim,M-ct*.1,Ye+.94,L-et*.1,q,.14,.3,dt),r.box(t.trim,M-ct*.1,Ye+.1,L-et*.1,q,.2,.3,dt);for(let B of[-.25,.25])r.cyl(t.trim,M-ct*.1+et*B*q,Ye+.2,L-et*.1-ct*B*q,.06,.06,.68,6);E&&se(G[0],G[1],Y[0],Y[1])}let S=new rs(1,48);S.scale(Z.a+.4,Z.b+.4,1),S.rotateX(-Math.PI/2),r.add(t.roof,S,Z.cx,Ye+.02,Z.cz)}for(let d of[7.9,12.3])A(d,Lt+5.95,Mt-.02,Math.PI,1.3,2.1);for(let d of[-6,-2,2,6])for(let x of[-1,1])A(x*($+.02),Lt+6,d,x*Math.PI/2,1.3,2.1);r.floor(t.roof,-$,$,Mt,Ft,Ye+.02);{let d=new xn(.62,1,1.5,4,1);d.rotateY(Math.PI/4),d.scale(1.414,1,1.414),r.add(t.roof,d,0,Ye+.75,0,0,12.6,1,6.2)}let te=(d,x,S,E)=>{let R=Math.hypot(S-d,E-x),N=Math.atan2(-(E-x),S-d),z=(d+S)/2,G=(x+E)/2;r.box(t.trim,z,Ye+.1,G,R,.2,.34,N),r.box(t.trim,z,Ye+.94,G,R+.1,.14,.34,N);let Y=Math.round(R/.36);for(let q=0;q<=Y;q++){let ct=q/Y,et=d+(S-d)*ct,dt=x+(E-x)*ct;q%8===0?r.slab(t.trim,et,Ye+.2,dt,.4,.7,.4):r.cyl(t.trim,et,Ye+.2,dt,.075,.055,.68,6)}},Ct=.15;te(-$+Ct,Ft-Ct,-5.9,Ft-Ct),te(5.9,Ft-Ct,$-Ct,Ft-Ct),te(-$+Ct,-17.5+Ct,-6.1-Ct,-17.5+Ct),te(-6.1-Ct,-17.5+Ct,-6.1-Ct,Mt+Ct),te(-$+Ct,-17.5+Ct,-$+Ct,Mt+Ct),te(Tt,Mt+Ct,$-Ct,Mt+Ct),te(-$+Ct,Mt+Ct,-$+Ct,Ft-Ct),te($-Ct,Mt+Ct,$-Ct,Ft-Ct);for(let d of[-10.5,10.5])for(let x of[-3,3])r.slab(t.facade,d,Ye+.6,x,1.5,2.3,.8),r.slab(t.trim,d,Ye+2.9,x,1.7,.15,1);r.box(t.plinth,0,Lt/2-.02,10.5,12,Lt-.04,4),r.floor(t.stone,-6,6,8.5,12.5,Lt);for(let d=0;d<6;d++)r.slab(t.stone,0,0,12.5+(d+1)*.467/2,8,Lt-(d+1)*.15+.15-0,(d+1)*.467);for(let d of[-1,1])r.slab(t.plinth,d*4.35,0,13.6,.7,Lt+.02,2.6),r.slab(t.trim,d*4.35,Lt,13.6,.85,.1,2.75),r.cyl(t.pot,d*4.35,Lt+.1,14.4,.2,.36,.5,14),r.ball(t.hedge,d*4.35,Lt+.85,14.4,.42,12);let Yt=[[0,0],[.6,0],[.6,.12],[.56,.16],[.56,.26],[.5,.32],[.46,.36],[.455,.4],[.45,1.8],[.425,4],[.38,6.45+Qe],[.42,6.5+Qe],[.42,6.56+Qe],[.39,6.6+Qe],[.4,6.7+Qe],[.55,6.95+Qe],[0,6.95+Qe]].map(d=>new mt(...d)),qt=(d,x)=>{r.add(t.trim,new er(Yt,22),d,Lt+.12,x),r.slab(t.trim,d,Lt,x,1.3,.13,1.3),r.slab(t.trim,d,Lt+7.05+Qe,x,1.12,.15,1.12);for(let S of[-1,1]){let E=new as(.11,.055,6,14);r.add(t.trim,E,d+S*.46,Lt+6.93+Qe,x+.42)}ze.push([d,x,.55])};for(let d of[-4.95,-1.65,1.65,4.95])qt(d,11.7);for(let d of[-4.95,4.95])r.slab(t.trim,d,Lt,8.62,.9,7.2+Qe,.26),r.slab(t.trim,d,Lt+6.9+Qe,8.65,1.1,.3,.36);r.box(t.trim,0,Lt+7.6+Qe,10.45,11.3,.8,3.9),r.box(t.trim,0,Lt+8.06+Qe,10.5,11.9,.16,4.3),r.box(t.trim,0,Lt+8.2+Qe,10.5,12.3,.14,4.6);for(let d=-5.7;d<=5.71;d+=.52)r.box(t.trim,d,Lt+7.93+Qe,12.5,.2,.13,.3);{let d=Lt+8.27+Qe;((R,N,z,G,Y)=>{let q=new ir;q.moveTo(-R,0),q.lineTo(R,0),q.lineTo(0,N),q.closePath();let ct=new Wr(q,{depth:z,bevelEnabled:!1});r.add(Y,ct,0,d,G)})(5.6,1.95,3.8,8.5,t.facade);let S=Math.atan2(2.15,6.15),E=Math.hypot(2.15,6.15)+.12;for(let R of[-1,1]){let N=new dn(E,.2,4.6);N.rotateZ(-R*S),r.add(t.trim,N,R*3.07,d+1.13,10.5);let z=new dn(E*.97,.12,.3);z.rotateZ(-R*S),r.add(t.trim,z,R*2.95,d+.96,12.38)}{let R=new xn(.55,.55,.12,28);R.rotateX(Math.PI/2),r.add(t.trim,R,0,d+.82,12.32);let N=new xn(.42,.42,.06,28);N.rotateX(Math.PI/2),r.add(t.fake,N,0,d+.82,12.37)}}{let d=new xn(.13,.22,.5,6);r.cyl(t.dark,0,Lt+4.65,10.2,.012,.012,.25,5),r.add(t.bulb,d,0,Lt+4.35,10.2),r.box(t.dark,0,Lt+4.63,10.2,.36,.06,.36),r.box(t.dark,0,Lt+4.08,10.2,.24,.05,.24)}{r.box(t.trim,0,Be-.12,9.75,11,.24,2.5),r.floor(t.stone,-5.5,5.5,8.5,11,Be+.005);for(let[d,x,S,E]of[[-5.4,10.9,5.4,10.9],[-5.4,8.6,-5.4,10.9],[5.4,8.6,5.4,10.9]]){let R=Math.hypot(S-d,E-x),N=Math.atan2(-(E-x),S-d);r.box(t.trim,(d+S)/2,Be+1,(x+E)/2,R+.1,.08,.12,N),r.box(t.trim,(d+S)/2,Be+.1,(x+E)/2,R,.06,.08,N);let z=Math.round(R/.26);for(let G=0;G<=z;G++)r.box(t.trim,d+(S-d)*G/z,Be+.5,x+(E-x)*G/z,.035,.95,.035)}Ne=1,se(-5.4,10.9,5.4,10.9),se(-5.4,8.5,-5.4,10.9),se(5.4,8.5,5.4,10.9),se(-5.4,8.5,-.8,8.5),se(.8,8.5,5.4,8.5),e=Be,yt(-3,9.3,Math.PI,t.navy,!1),yt(3,9.3,Math.PI,t.navy,!1),e=Lt,Ne=0}se(-$,Ft,-1,Ft),se(1,Ft,$,Ft),se(-6.1,Mt,-Tt,Mt),se(Tt,Mt,6.1,Mt);for(let d of[-1,1])se(d*6,8.5,d*6,12.5),se(d*6,12.5,d*4,12.5),se(d*4,12.5,d*4,15),xi.push(d>0?[4,4.7,12.4,14.9]:[-4.7,-4,12.4,14.9]);let Kt=d=>{r=d>=0?s.front:s.rear},Zt=t.gravel;r=s.ext;{let d=new rs(300,48);d.rotateX(-Math.PI/2);let x=d.attributes.position,S=d.attributes.uv;for(let E=0;E<x.count;E++)S.setXY(E,x.getX(E),x.getZ(E));r.add(t.grass,d,0,0,0)}let pe=(d,x,S,E,R,N)=>{let z=new rs(1,40),G=z.attributes.position,Y=z.attributes.uv;for(let q=0;q<G.count;q++)Y.setXY(q,G.getX(q)*E,G.getY(q)*R);z.scale(E,R,1),z.rotateX(-Math.PI/2),r.add(d,z,x,N,S)};Kt(1),r.floor(Zt,-2.8,2.8,15,74,.02),r.floor(Zt,-37,37,15.6,19,.025),pe(Zt,0,50,9.5,9.5,.03);for(let d of[-1,1])r.floor(Zt,d*35-1.5,d*35+1.5,0,16,.02),r.floor(Zt,d>0?2.8:-26,d>0?26:-2.8,37,39,.02);Kt(-1);for(let d of[-1,1])r.floor(Zt,d*35-1.5,d*35+1.5,-26,0,.02);r.floor(Zt,-41.5,36.5,-28,-25,.022),r.floor(Zt,-1.5,1.5,-45,-28,.02),r.floor(Zt,-41.5,-38.5,-33,-28,.02),r.floor(Zt,25.5,28.5,-38,-28,.02);let H=(d,x)=>{Kt(x),r.cyl(t.dark,d,0,x,.12,.05,2.6,8),r.add(t.bulb,new xn(.17,.11,.36,6),d,2.82,x),r.cyl(t.dark,d,3,x,.22,.02,.16,6),ze.push([d,x,.15])};for(let d of[-1,1])for(let x of[19.6,32.6,42,58,66])H(d*(x>40&&x<60?10.4:3.4),x);for(let[d,x]of[[-33,-23],[33,-23],[-3,-36],[3,-36],[-43,-29],[30,-31]])H(d,x);let Rt=(d,x,S)=>{Kt(x);let E=Math.cos(S),R=Math.sin(S),N=(Y,q,ct,et,dt,M,L)=>r.slab(Y,d+q*E+et*R,ct,x-q*R+et*E,dt,M,L,S);for(let Y of[-.14,.02,.18])N(t.wood,0,.42,Y,1.9,.05,.13);for(let Y of[.55,.74])N(t.wood,0,Y,.27,1.9,.13,.04);for(let Y of[-.8,.8])N(t.dark,Y,0,0,.07,.42,.46),N(t.dark,Y,.4,.3,.06,.5,.04);let z=Math.abs(E)*1.9+Math.abs(R)*.6,G=Math.abs(R)*1.9+Math.abs(E)*.6;Ut(d,x,z,G,.5);for(let Y of[-.45,.45])yn(d+Y*E,x-Y*R,S,.5)};for(let d of[-1,1])Rt(d*8.2,45.2,d>0?2.1:-2.1),Rt(d*8.2,54.8,d>0?1.05:-1.05),Rt(d*4,64,d*Math.PI/2);let J=(d,x,S)=>{Kt(x),r.cyl(t.stone,d,0,x,2.7*S,2.7*S,.5,32),r.cyl(t.water,d,.38,x,2.45*S,2.45*S,.15,32),r.cyl(t.stone,d,.5,x,.3*S,.22*S,.9*S,14),r.cyl(t.stone,d,.45+.9*S,x,.35*S,1*S,.22,24),r.cyl(t.water,d,.6+.9*S,x,.92*S,.92*S,.09,24),ze.push([d,x,2.7*S])};for(let d of[-1,1])J(d*11.5,26,1),r.cyl(t.stone,d*11.5,1.55,26,.13,.1,.6,10),r.ball(t.stone,d*11.5,2.25,26,.16,10);J(0,50,1.7),r.cyl(t.stone,0,2,50,.3,.2,1,12),r.cyl(t.stone,0,2.9,50,.25,.95,.18,22),r.cyl(t.water,0,3.02,50,.87,.87,.08,22),r.ball(t.gold,0,3.3,50,.3,14);{let d=(x,S,E,R,N,z)=>{for(let G=0;G<9;G++){let Y=G/8;r.ball(t.spray,x+Math.cos(R)*N*Y,S+z*4*Y*(1-Y),E+Math.sin(R)*N*Y,.05+Y*.03,5)}};for(let x=0;x<10;x++)d(0,2.2,50,x*.628,3.4,1.3);for(let x of[-1,1])for(let S=0;S<6;S++)d(x*11.5,1.6,26,S*1.047,1.8,.8)}for(let d of[-1,1]){r.slab(t.hedge,d*3.4,0,26,.6,.55,12),xi.push(d>0?[3.1,3.7,20,32]:[-3.7,-3.1,20,32],.55),r.slab(t.hedge,d*10.2,0,9.4,7.6,.7,.9),xi.push(d>0?[6.4,14,8.5,9.9]:[-14,-6.4,8.5,9.9]);for(let x=0;x<22;x++)r.ball(x%2?t.flower:t.flower2,d*(6.7+x*.33),.2+l()*.1,10.15+l()*.22,.13,6)}{Kt(1),r.floor(Zt,25,39,31,45,.024);for(let S of[-1,1])for(let E of[-1,1]){let R=32+S*3.7,N=38+E*3.7;r.slab(t.hedge,R,0,N,4.6,.32,4.6),Ut(R,N,4.6,4.6,.32);for(let z=0;z<42;z++)r.ball(z%3?S+E?t.flower:z%2?t.rosePink:t.paper:t.leaf2,R+(l()-.5)*4.1,.38+l()*.22,N+(l()-.5)*4.1,.14+l()*.06,5)}r.cyl(t.stone,32,0,38,.5,.34,.95,14),r.cyl(t.gold,32,.95,38,.42,.42,.03,20),r.box(t.dark,32,1.1,38,.02,.28,.34),ze.push([32,38,.5]);for(let S of[-1,1])Rt(32,38+S*7.6,S>0?0:Math.PI)}{Kt(1),r.slab(t.stone,-32,0,38,13,.03,13);for(let z=0;z<8;z++)for(let G=0;G<8;G++)r.floor((z+G)%2?t.dark:t.trim,-32+(z-4)*1.5,-32+(z-3)*1.5,38+(G-4)*1.5,38+(G-3)*1.5,.04);let R=new er([[0,0],[.42,0],[.42,.1],[.2,.25],[.14,.75],[.24,.8],[.12,.88],[.27,1.05],[.2,1.28],[0,1.36]].map(z=>new mt(...z)),10),N=[1.35,1.2,1.25,1.55,1.7,1.25,1.2,1.35];for(let z=0;z<8;z++)for(let[G,Y]of[[0,t.dark],[1,t.dark],[6,t.paper],[7,t.paper]]){let q=-32+(z-3.5)*1.5,ct=38+(G-3.5)*1.5,et=G%7?1:N[z];if(z===3&&G===6){r.add(Y,R,q,.04,ct-2*1.5),ze.push([q,ct-2*1.5,.4]);continue}r.add(Y,R,q,.04,ct,0,1,et,1),G%7||(z===4?(r.box(t.gold,q,.04+1.36*et+.14,ct,.08,.34,.08),r.box(t.gold,q,.04+1.36*et+.17,ct,.24,.08,.08)):z===3?r.ball(t.gold,q,.04+1.36*et+.06,ct,.12,8):(z===0||z===7)&&r.cyl(Y,q,.04+1.36*et-.16,ct,.24,.28,.24,8)),ze.push([q,ct,.42])}Rt(-32+7.6,38,Math.PI/2),Rt(-32-7.6,38,-Math.PI/2)}{Kt(-1),r.cyl(t.stone,0,0,-48,4.3,4.1,.3,36);for(let d=0;d<8;d++){let x=(d+.5)*Math.PI/4,S=Math.cos(x)*3.5,E=-48+Math.sin(x)*3.5;r.cyl(t.trim,S,.3,E,.2,.16,3,12),r.slab(t.trim,S,.3,E,.5,.14,.5),r.slab(t.trim,S,3.2,E,.46,.12,.46),ze.push([S,E,.24])}{let d=new xn(4,4,.4,36);r.add(t.trim,d,0,3.5,-48);let x=new On(3.8,28,9,0,6.2832,0,Math.PI/2);x.scale(1,.62,1),r.add(t.copper,x,0,3.68,-48)}r.ball(t.gold,0,6.2,-48,.22,12),e=.3;for(let d of[-1,1]){let x=d*1.9;r.slab(t.stone,x,.72,-48,.5,.08,1.9);for(let S of[-.7,.7])r.slab(t.stone,x,.3,-48+S,.4,.42,.2);Ut(x,-48,.5,1.9,.5);for(let S of[-.45,.45])yn(x,-48+S,d*Math.PI/2,.5)}e=Lt}let At=(d,x,S,E,R,N=t.paper)=>{let z=Math.cos(E),G=Math.sin(E),Y=(q,ct,et,dt,M=1,L=1,B=1)=>{let X=new On(dt,10,7);X.scale(M,L,B),r.add(q,X,d+ct*G*R,x+et*R,S+ct*z*R,E,R,R,R)};if(Y(N,0,.16,.24,.8,.7,1.25),Y(N,-.3,.24,.1,.8,.6,1.3),Y(N,.22,.42,.13),Y(t.beak,.37,.4,.06,1,.5,1.4),N!==t.gold)for(let q of[-1,1])r.ball(t.dark,d+(.3*G+q*.08*z)*R,x+.46*R,S+(.3*z-q*.08*G)*R,.022*R,5)};{Kt(-1);let d=34,x=-47;pe(t.stone,d,x,13.6,9.1,.03),pe(t.water,d,x,13,8.5,.06);let S=26,E=R=>{let N=R/S*6.2832;return[d+Math.cos(N)*13.4,x+Math.sin(N)*8.9]};for(let R=0;R<S;R++){let N=E(R),z=E(R+1);se(...N,...z);for(let G=0;G<2;G++){let Y=(G+l()*.8)/2;r.add(t.stone,new sr(.28+l()*.25,0),N[0]+(z[0]-N[0])*Y,.08,N[1]+(z[1]-N[1])*Y,l()*6)}}for(let[R,N,z,G]of[[29,-44,.6,1],[30.4,-45,.8,.6],[30.9,-45.9,.7,.6],[31.5,-46.6,.9,.6],[38,-49,3.4,1.1],[41,-45,4.6,1],[34,-51,1.8,1]])At(R,.08,N,z,G*1.5,G<.8?t.flower2:t.paper);for(let R=0;R<9;R++){let N=l()*6.28,z=.35+l()*.5;r.cyl(t.leaf2,d+Math.cos(N)*11*z,.07,x+Math.sin(N)*7*z,.4,.4,.015,10),R%3===0&&r.ball(t.rosePink,d+Math.cos(N)*11*z,.16,x+Math.sin(N)*7*z,.13,7)}for(let R=0;R<22;R++){let N=2.2+l()*2.4,z=d-Math.cos(N)*12.2,G=x+Math.sin(N)*7.9;r.cyl(t.leaf,z,0,G,.03,.01,1+l()*.7,4)}Rt(27,-36,0),Rt(23.4,-38.2,.5)}{Kt(-1);let d=7,x=3.4,S=-40-d*x/2,E=-32-d*x,R=Array(d*d).fill(!1),N=Array.from({length:d},()=>Array(d+1).fill(!0)),z=Array.from({length:d+1},()=>Array(d).fill(!0));r.floor(Zt,S,S+d*x,E,E+d*x,.018);let G=(et,dt)=>{R[dt*d+et]=!0;let M=[[1,0],[-1,0],[0,1],[0,-1]].map(L=>[l(),L]).sort((L,B)=>L[0]-B[0]);for(let[,[L,B]]of M){let X=et+L,W=dt+B;X<0||W<0||X>=d||W>=d||R[W*d+X]||(L?N[dt][Math.max(et,X)]=!1:z[Math.max(dt,W)][et]=!1,G(X,W))}};G(3,3),z[d][3]=!1;for(let[et,dt]of[[1,2],[4,5],[5,2]])N[et][dt]=!1;let Y=(et,dt,M,L)=>{r.slab(t.hedge,et,0,dt,M,2.05,L),Ut(et,dt,M,L)};for(let et=0;et<d;et++)for(let dt=0;dt<=d;dt++)N[et][dt]&&Y(S+dt*x,E+(et+.5)*x,.7,x+.7);for(let et=0;et<=d;et++)for(let dt=0;dt<d;dt++)z[et][dt]&&Y(S+(dt+.5)*x,E+et*x,x-.7,.7);let q=-40,ct=E+3.5*x;r.slab(t.stone,q,0,ct,.8,.75,.8),At(q,.75,ct,.3,1.7,t.gold),Ut(q,ct,.8,.8)}{let d=(z,G,Y=1)=>{Kt(G),r.slab(t.plinth,z,0,G,.8*Y,2.5*Y,.8*Y),r.slab(t.trim,z,2.5*Y,G,1*Y,.16,1*Y),r.ball(t.trim,z,2.5*Y+.4,G,.3*Y,10)},x=(z,G,Y,q)=>{let ct=Math.hypot(Y-z,q-G),et=Math.round(ct/9),dt=Math.atan2(-(q-G),Y-z);for(let M=0;M<et;M++){let L=z+(Y-z)*M/et,B=G+(q-G)*M/et,X=z+(Y-z)*(M+1)/et,W=G+(q-G)*(M+1)/et,Et=(L+X)/2,kt=(B+W)/2;d(L,B),Kt(kt),r.slab(t.plinth,Et,0,kt,ct/et,.45,.4,dt);for(let Xt of[.6,1.95])r.box(t.dark,Et,Xt,kt,ct/et,.06,.05,dt);for(let Xt=1;Xt<16;Xt++){let Jt=Xt/16;r.cyl(t.dark,L+(X-L)*Jt,.45,B+(W-B)*Jt,.025,.02,1.75,4)}}},{x0:S,x1:E,z0:R,z1:N}=fs;x(-3.6,N,S,N),x(S,N,S,R),x(S,R,E,R),x(E,R,E,N),x(E,N,3.6,N);for(let z of[-1,1]){d(z*3.6,N,1.35),Kt(1),r.add(t.bulb,new On(.3,12,8),z*3.6,4.05,N);for(let G of[.35,2.1])r.box(t.dark,z*1.6,G,N,3.05,.08,.08);for(let G=0;G<=12;G++){let Y=z*(.08+G*.255);r.cyl(t.dark,Y,.15,N,.03,.025,2.5+.75*(1-G/12),5),r.ball(t.gold,Y,2.72+.75*(1-G/12),N,.055,6)}}}let Dt=(d,x,S)=>{Kt(x),r.cyl(t.trunk,d,0,x,.24*S,.15*S,2.6*S,7);let E=l()>.5?t.leaf:t.leaf2;for(let R=0;R<4;R++){let N=R*2.1+l(),z=R?1.05*S:0,G=new sr((R?1.3:1.7)*S,1);r.add(E,G,d+Math.cos(N)*z,(3.4+(R?l()*1.4:1.1))*S,x+Math.sin(N)*z,l()*6)}ze.push([d,x,.3*S])},he=(d,x,S)=>{Kt(x),r.cyl(t.trunk,d,0,x,.2*S,.16*S,1*S,6);for(let E=0;E<4;E++)r.add(t.fir,new nr((1.7-E*.36)*S,1.9*S,9),d,(1.6+E*1.12)*S,x,l());ze.push([d,x,.3*S])},me=[[-39,39,-20,21],[-6,6,14,74],[-11,11,39,61],[-42,-22,28,48],[22,42,27,49],[-16,16,21,31],[-44,39,-30,-23],[-6,6,-55,-20],[-54,-26,-58,-28],[18,50,-58,-34],[-28,28,35,41]],Oe=[];for(let d=0;d<900&&Oe.length<62;d++){let x=fs.x0+4+l()*136,S=fs.z0+4+l()*138;me.some(E=>x>E[0]-2&&x<E[1]+2&&S>E[2]-2&&S<E[3]+2)||Oe.some(E=>Math.hypot(E[0]-x,E[1]-S)<6)||(Oe.push([x,S]),(l()>.72?he:Dt)(x,S,1.15+l()*.6))}for(let d=0;d<76;d++){let x=d/76*6.283,S=1/Math.max(Math.abs(Math.cos(x))/72,Math.abs(Math.sin(x))/73)+9+l()*12,E=1+Math.sin(x)*S;Kt(E),r.add(l()>.5?t.leaf:t.hedge,new sr(5+l()*3.4,1),Math.cos(x)*S,2.4+l()*2,E,l()*6)}let ke={};for(let d in s)ke[d]=new cn,n.add(ke[d]),s[d].build(ke[d],new Set([t.glass,t.ao,t.shade,t.grass,t.gravel,t.sky,t.bulb]),new Map([[t.ao,1],[t.shade,1],[t.glass,5]]));{ke.low.add(Bt);let d=new Jr(t);d.slab(t.wood,0,0,0,.46,.18,.04),d.slab(t.wood,0,.01,.2,.42,.02,.4);for(let S of[-.2,.2])d.slab(t.wood,S,.01,.2,.02,.14,.4);d.ball(t.gold,0,.09,-.03,.02,6),d.box(t.gold,.12,.09,-.022,.03,.05,.01),d.slab(t.paper,0,.035,.16,.26,.008,.3);let x=new cn;d.build(x),x.position.set(.76,Lt+.5,-10.1),ke.low.add(x),ke.drawer=x}return ke}var Qc={x:.76,z:-10.5};var M1=new Oi({color:"#4d86d8",transparent:!0,opacity:.5,depthWrite:!1}),th=(n,t)=>{let e=new ya(t,n-2*t,3,8);return e.translate(0,-n/2,0),e},Na={head:new On(.15,16,12),body:th(.6,.06),limb:th(.42,.042),arm:th(.31,.036)};function qf(n){let t=new cn,e=new cn;t.add(e);let i=(u,f,p,_,v)=>{let g=new ye(u,M1);return g.position.set(p,_,v),g.renderOrder=3,f.add(g),g};i(Na.body,e,0,.6,0),i(Na.head,e,0,.75,0);let s=(u,f,p,_)=>{let v=new cn;v.position.set(f,p,0),e.add(v),i(u,v,0,0,0);let g=new cn;return g.position.y=-_,v.add(g),i(u,g,0,0,0),[v,g]},r=[-1,1].map(u=>s(Na.limb,u*.09,0,.41)),o=[-1,1].map(u=>s(Na.arm,u*.13,.53,.3)),a=Fn(512,96,(u,f,p)=>{u.font="600 46px system-ui, sans-serif";let _=Math.min(f-8,u.measureText(n).width+44);u.fillStyle="rgba(16,18,22,.62)",u.beginPath(),u.moveTo((f-_)/2,10),u.lineTo((f+_)/2,10),u.lineTo((f+_)/2,p-10),u.lineTo((f-_)/2,p-10),u.fill(),u.fillStyle="#fff",u.textAlign="center",u.textBaseline="middle",u.fillText(n,f/2,p/2+2,f-40)}),l=new Dn(a);l.colorSpace=He;let c=new da(new Fr({map:l,transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}));c.scale.set(1.5,1.5*96/512,1),c.renderOrder=6,t.add(c);let h={g:t,hip:e,legs:r,arms:o,tag:c,name:n,dispose(){l.dispose(),c.material.dispose()}};return eh(h,0,0),h}function eh(n,t,e,i=0){let s=e?Math.sin(e):0;if(n.hip.position.y=t?t+.06:.83-Math.abs(s)*.02,n.tag.position.y=n.hip.position.y+1.16,n.legs.forEach(([r,o],a)=>{let l=a?-s:s;r.rotation.x=t?1.5:l*.55,o.rotation.x=t?-1.45:-Math.max(0,-l)*.7}),i>0&&!t){let r=Math.min(1,i/.3);n.legs.forEach(([o,a],l)=>{o.rotation.x=r*(l?.75:.35),a.rotation.x=-r*1.1})}n.arms.forEach(([r,o],a)=>{let l=a?s:-s;r.rotation.x=t?.5:l*.45,r.rotation.z=(a?1:-1)*.13,o.rotation.x=t?.8:.22,i>0&&!t&&(r.rotation.z=(a?1:-1)*(.13+Math.min(1,i/.3)*1.1))})}async function Zf(){if(!document.documentElement.hasAttribute("data-site")||!window.Auth)return;let n=c=>document.getElementById(c),t=c=>{n("impS").textContent=c},e=n("json"),i=null;window.Site||(window.Site={toast:t}),n("imp").hidden=!1,n("impIn").onclick=()=>Auth.openLogin("login"),n("impOut").onclick=()=>Auth.logout(),n("impAdd").onclick=()=>{e.value="",e.click()};let s=()=>{let c=Auth.me,h=Auth.isAdmin;n("impIn").hidden=!!c,n("impOut").hidden=!c,n("impAdd").hidden=!h,n("impOk").hidden=!(h&&i)};await Auth.ready,Auth.onChange(c=>{i=null,s(),t(c?`Вы вошли: ${c.username}`:"")});let r=c=>typeof c=="string"&&c.length<12e5&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(c),o=(c,h,u)=>Number.isFinite(c)&&c>=h&&c<=u,a=(c,h)=>typeof c=="string"?c.slice(0,h):"",l=c=>c.wall+`
`+c.title;e.onchange=async()=>{let c=e.files[0];if(c){i=null;try{let h=JSON.parse(await c.text());if(h?.format!=="hoichikov4-dom-add"||!Array.isArray(h.items)||!h.items.length||h.items.length>60)throw 0;i=h.items.map(u=>{if(!r(u.image)||!/^[a-z]+(-[nsew])?$/.test(u.wall)||!o(u.u,0,60)||!o(u.v,0,12)||!o(u.w,.4,4.6))throw 0;return{image:u.image,wall:u.wall,u:u.u,v:u.v,w:u.w,ar:["4:5","1:1","orig"].includes(u.ar)?u.ar:"4:5",frame:a(u.frame,10),title:a(u.title,60),sub:a(u.sub,80),shift:o(u.shift,0,1)?u.shift:.5,ph:0,img:!0}}),t(`В файле картин: ${i.length}. Прежние останутся на местах.`)}catch{i=null,t("Файл не подошёл. Нужен файл с новыми картинами.")}s()}},n("impOk").onclick=async()=>{let c=n("impOk"),h={p_token:Auth.token};c.disabled=!0;try{let u=await Auth.rpc("dom_get",h);if(!u||!Array.isArray(u.items))throw new Error("расстановка не прочиталась");let f=new Set(u.items.map(l)),p=i.filter(m=>!f.has(l(m)));if(!p.length){t("Эти картины уже висят."),i=null;return}let _=[...u.items],v=0;for(let{image:m,...A}of p){let y="p"+[...crypto.getRandomValues(new Uint8Array(8))].map(T=>T.toString(16).padStart(2,"0")).join("");t(`Загружаю ${++v} из ${p.length}`),await Auth.rpc("dom_image_put",{...h,p_key:y,p_data:m}),_.push({...A,k:y})}if((await Auth.rpc("dom_save",{...h,p_items:_,p_rev:u.rev})).conflict)throw new Error("расстановку только что изменили, попробуйте ещё раз");t(`Сохранено. Добавлено картин: ${p.length}, всего ${_.length}.`),i=null}catch(u){t("Не сохранилось: "+String(u.message||u).slice(0,140))}finally{c.disabled=!1,s()}}}var S1={"4:5":.8,"1:1":1},vi=[{id:"gold",name:"Золото",sw:"linear-gradient(135deg,#f7e3a4,#a97a2a 60%,#5a3f14)",prof:[[0,.015],[.018,.03],[.03,.026],[.075,.07],[.095,.074],[.105,.06],[.13,.05],[.14,0]]},{id:"wood",name:"Дерево",sw:"#6b4024",prof:[[0,.02],[.012,.032],[.016,.03],[.07,.05],[.085,.04],[.09,0]]},{id:"white",name:"Белая",sw:"#fbfaf6",prof:[[0,.02],[.015,.035],[.08,.045],[.09,.035],[.092,0]]},{id:"black",name:"Чёрная",sw:"#1c1b1a",prof:[[0,.03],[.004,.04],[.032,.04],[.035,0]]},{id:"none",name:"Без рамы",sw:"transparent",prof:[[0,.035],[.001,.035],[.002,0]]}],nh=1.005,$f=.046,ih=.05,sh=224/1024,w1=n=>{let t=(vi.find(e=>e.id===n)||vi[0]).prof;return t[t.length-1][0]};function Jf(n,t,e,i=0){i&&(e=[...e,[e[e.length-1][0],-i]]);let s=[],r=[],o=[],a=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let c=0;c<4;c++){let h=a[c],u=a[(c+1)%4],f=[[0,-1],[1,0],[0,1],[-1,0]][c];for(let p=0;p+1<e.length;p++){let[_,v]=e[p],[g,m]=e[p+1],A=(b,P,at)=>[b[0]*(n/2+P),b[1]*(t/2+P),at],y=[A(h,g,m),A(u,g,m),A(u,_,v),A(h,_,v)],T=Math.hypot(g-_,m-v)||1,O=-(m-v)/T,I=(g-_)/T,U=[f[0]*O,f[1]*O,I],V=c%2?t:n,Z=[[0,g*3],[V,g*3],[V,_*3],[0,_*3]];for(let b of[0,1,2,0,2,3])s.push(...y[b]),r.push(...U),o.push(...Z[b])}}let l=new Le;return l.setAttribute("position",new ue(s,3)),l.setAttribute("normal",new ue(r,3)),l.setAttribute("uv",new ue(o,2)),l}var lr={};function T1(n){if(lr[n])return lr[n];let t=[["#6d7f7a","#36454a"],["#94785a","#4a3a30"],["#6f7690","#343a4e"],["#8a6a66","#46302f"]][n%4],e=Kr(40+n),i=Fn(512,640,(s,r,o)=>{let a=s.createRadialGradient(r*.4,o*.34,30,r/2,o/2,o*.72);a.addColorStop(0,t[0]),a.addColorStop(1,t[1]),s.fillStyle=a,s.fillRect(0,0,r,o);for(let c=0;c<260;c++){s.strokeStyle=`rgba(${e()>.5?"255,255,255":"0,0,0"},${e()*.05})`,s.lineWidth=8+e()*22;let h=e()*r,u=e()*o;s.beginPath(),s.moveTo(h,u),s.lineTo(h+(e()-.5)*130,u+(e()-.5)*130),s.stroke()}let l=(c,h,u,f)=>{let p=s.createLinearGradient(u,0,f,0);return p.addColorStop(0,c),p.addColorStop(1,h),p};s.fillStyle=l("#4f565e","#2d3238",60,450),s.beginPath(),s.moveTo(34,o),s.bezierCurveTo(44,500,110,466,196,440),s.lineTo(316,440),s.bezierCurveTo(402,466,468,500,478,o),s.fill(),s.fillStyle="#ece7dc",s.beginPath(),s.moveTo(200,436),s.lineTo(312,436),s.lineTo(256,566),s.fill(),s.fillStyle="#5d6b7c",s.beginPath(),s.moveTo(244,452),s.lineTo(268,452),s.lineTo(276,540),s.lineTo(256,566),s.lineTo(236,540),s.fill(),s.fillStyle=l("#3f464d","#262a2f",160,350);for(let c of[-1,1])s.beginPath(),s.moveTo(256+c*58,432),s.lineTo(256+c*92,470),s.lineTo(256+c*66,492),s.lineTo(256+c*2,572),s.fill();s.fillStyle=l("#c9bfae","#8f8677",206,306),s.fillRect(212,356,88,66),s.beginPath(),s.ellipse(256,420,44,26,0,0,7),s.fill(),s.fillStyle=l("#e0d7c8","#a89f90",170,345),s.beginPath(),s.moveTo(172,236),s.bezierCurveTo(170,130,342,130,340,236),s.bezierCurveTo(340,320,304,392,256,392),s.bezierCurveTo(208,392,172,320,172,236),s.fill(),s.font="600 25px system-ui, sans-serif",s.textAlign="center",s.fillStyle="rgba(255,255,255,.8)",s.fillText("место для портрета",256,610)});return lr[n]=i}var Oa=new Tn(1,1),A1=new dn(1,1,1),to=class to{constructor(t,e,i){this.d=t,this.M=e,this.side=i,this.g=new cn,this.src=null,this.pic=new ye(Oa,new $e({toneMapped:!1})),this.shadow=new ye(Oa,e.shade),this.shadow.renderOrder=2,this.fr=new ye(new Le,e.gold),this.back=new ye(Oa,e.dark),this.plate=new ye(Oa,new $e({toneMapped:!1})),this.block=new ye(A1,e.gold),this.onFrame=!1,this.lift=0,this.sel=new ye(new Le,new $e({color:"#4c86ff",toneMapped:!1})),this.sel.visible=!1,this.g.add(this.shadow,this.back,this.pic,this.fr,this.block,this.plate,this.sel),this.setImage(null),this.refresh()}get ir(){return this.src?this.src.width/this.src.height:.8}get ratio(){return this.d.ar==="orig"?Math.max(.4,Math.min(2.5,this.ir)):S1[this.d.ar]||.8}get w(){return this.d.w}get h(){return this.d.w/this.ratio}get b(){return w1(this.d.frame)}setImage(t){this.pic.material.map&&this.pic.material.map.dispose(),this.src=t;let e=this.d.img&&!t,i=()=>e?lr.wait||(lr.wait=Fn(8,10,(a,l,c)=>{a.fillStyle="#4a4640",a.fillRect(0,0,l,c)})):T1(this.d.ph||0),s=t||i(),r=Math.min(1,this.side*(this.d.w>2.4?1.25:1)/Math.max(s.width,s.height));r<1&&(s=Fn(Math.round(s.width*r),Math.round(s.height*r),(a,l,c)=>{a.imageSmoothingQuality="high",a.drawImage(t||i(),0,0,l,c)}));let o=new Dn(s);o.colorSpace=He,o.anisotropy=4,this.pic.material.map=o,this.pic.material.needsUpdate=!0}refresh(){let{w:t,h:e,d:i,b:s}=this,r=vi.find(f=>f.id===i.frame)||vi[0],o=this.M;this.pic.scale.set(t,e,1),this.pic.position.z=r.prof[0][1]-.004,this.back.scale.set(t+s,e+s,1),this.back.position.z=.004,this.lift=i.v-e/2-s<nh?$f:0;let a=[t,e,i.frame,this.lift].join();a!==this.key&&(this.key=a,this.fr.geometry.dispose(),this.fr.geometry=Jf(t,e,r.prof,this.lift),this.fr.material={gold:o.gold,wood:o.wood,white:o.trim,black:o.dark,none:o.paper}[r.id],this.sel.geometry.dispose(),this.sel.geometry=Jf(t+2*s+.02,e+2*s+.02,[[0,.012],[0,.05],[.022,.05],[.022,.012]])),this.shadow.scale.set((t+2*s)*1.42,(e+2*s)*1.36,1),this.shadow.position.set(0,-.07,.001-this.lift);let l=this.pic.material.map,c=this.ratio,h=this.ir,u=i.shift??.5;l.repeat.set(1,1),l.offset.set(0,0),h>c+.001?(l.repeat.x=c/h,l.offset.x=(1-c/h)*u):h<c-.001&&(l.repeat.y=h/c,l.offset.y=(1-h/c)*(1-u)),this.label(),this.place()}get cropped(){return this.src&&Math.abs(this.ir-this.ratio)>.01?this.ir>this.ratio?"x":"y":""}label(){let{title:t,sub:e}=this.d,i=(t||"")+`
`+(e||"");if(this.plate.visible=this.block.visible=!!(t||e),to.ver++,i===this.lk)return;this.lk=i;let s=this.plate.material;if(s.map&&s.map.dispose(),!this.plate.visible)return;let r=Fn(1024,224,(a,l,c)=>{let h=a.createLinearGradient(0,0,l,c);h.addColorStop(0,"#e8cc84"),h.addColorStop(.5,"#d2ad58"),h.addColorStop(1,"#c1984a"),a.fillStyle=h,a.fillRect(0,0,l,c),a.strokeStyle="rgba(80,54,14,.55)",a.lineWidth=6,a.strokeRect(13,13,l-26,c-26),a.fillStyle="#33240c",a.textAlign="center",a.textBaseline="middle";let u=(p,_,v,g)=>{if(p){do a.font=`${g} ${v}px Georgia, 'Times New Roman', serif`,v-=2;while(a.measureText(p).width>l-90&&v>22);a.fillText(p,l/2,_,l-70)}};a.font="700 78px Georgia, 'Times New Roman', serif";let f=(t||"").split(" ");if(!e&&f.length>1&&a.measureText(t).width>l-90){let p=1,_=1e9;for(let v=1;v<f.length;v++){let g=Math.abs(f.slice(0,v).join(" ").length-f.slice(v).join(" ").length);g<_&&(_=g,p=v)}u(f.slice(0,p).join(" "),74,72,700),u(f.slice(p).join(" "),154,72,700)}else u(t,e?84:114,78,700),u(e,t?160:114,50,400)}),o=new Dn(r);o.colorSpace=He,o.anisotropy=4,s.map=o,s.needsUpdate=!0}place(){let t=Rn(this.d.wall);if(!t)return;if(this.d.v-this.h/2-this.b<nh!=!!this.lift)return this.refresh();let e=t.at(this.d.u),i=t.sag(this.w+2*this.b,this.d.u)+.004+this.lift;to.ver++,this.g.position.set(e.x+e.nx*i,t.fy+this.d.v,e.z+e.nz*i),this.g.rotation.y=Math.atan2(e.nx,e.nz),this.setPlate()}get pw(){return this.w>2.4?Math.min(1.1,this.w*.26):Math.min(.62,Math.max(.3,this.w*.56))}setPlate(){let t=this.pw,e=t*sh,i=this.h/2+this.b,s=vi.find(l=>l.id===this.d.frame)||vi[0];this.plate.scale.set(t,e,1);let r,o,a=-.004-this.lift;this.onFrame?(r=-i+Math.max(e,this.b)/2,o=Math.max(...s.prof.map(l=>l[1]))+.012,a=0):(r=-i-ih-e/2,o=this.d.v+r-e/2<nh?$f-this.lift+.012:.012),this.plate.position.set(0,r,o),this.block.scale.set(t,e,o-a-.001),this.block.position.set(0,r,(o+a-.001)/2)}static plates(t){for(let e of t){if(!e.plate.visible)continue;let i=Rn(e.d.wall),s=e.pw/2+.01,r=e.d.v-e.h/2-e.b-ih,o=r-e.pw*sh,a=e.d.u,l=(h,u,f,p)=>a+s>h&&a-s<u&&r>f&&o<p,c=o<.22||i.block.some(h=>l(h.u0,h.u1,h.v0,h.v1))||t.some(h=>h!==e&&h.d.wall===e.d.wall&&l(h.d.u-h.w/2-h.b,h.d.u+h.w/2+h.b,h.d.v-h.h/2-h.b,h.d.v+h.h/2+h.b));c!==e.onFrame&&(e.onFrame=c,e.setPlate())}}hit(t,e){let i=new F(0,0,1).applyAxisAngle(new F(0,1,0),this.g.rotation.y),s=e.dot(i);if(s>-1e-5)return null;let r=this.g.position.clone().addScaledVector(i,.04),o=r.clone().sub(t).dot(i)/s;if(o<0)return null;let a=t.clone().addScaledVector(e,o).sub(r),l=a.x*i.z-a.z*i.x,c=.02;return Math.abs(l)<this.w/2+this.b+c&&Math.abs(a.y)<this.h/2+this.b+c?{t:o,x:l,y:a.y}:null}dispose(){this.pic.material.map?.dispose(),this.plate.material.map?.dispose(),this.fr.geometry.dispose(),this.sel.geometry.dispose()}};Ih(to,"ver",0);var zi=to;function Fa(n,t){let e=null;for(let i of Zn)for(let s of i.hits(n,t)){let r=n.y-i.fy+t.y*s.t;s.u<0||s.u>i.L||r<0||r>i.H||e&&s.t>=e.t||i.open.some(o=>s.u>o.u0&&s.u<o.u1&&r>o.v0&&r<o.v1)||(e={wall:i,u:s.u,v:r,t:s.t,front:s.front})}return e}function ps(n,t,e,i,s){let r=n.w/2+n.b,o=n.h/2+n.b,a=o+.12,l=t.H-o-.4,c=.06;if(a>l)return null;let h=/oval$/.test(t.id),u=h?r:r+.1,f=t.L-u;if(u>f)return null;let p=(T,O,I)=>Math.max(O,Math.min(I,T));e=p(e,u,f),i=p(i,a,l);let _=[...t.block,...s.filter(T=>T!==n&&T.d.wall===t.id).map(T=>{let O=T.w/2+T.b+c,I=T.h/2+T.b+c,U=T.plate.visible&&!T.onFrame?ih+T.pw*sh:0;return{u0:T.d.u-O,u1:T.d.u+O,v0:T.d.v-I-U,v1:T.d.v+I}})],v=(T,O)=>T>=u-1e-6&&T<=f+1e-6&&O>=a-1e-6&&O<=l+1e-6&&!_.some(I=>T+r>I.u0+1e-4&&T-r<I.u1-1e-4&&O+o>I.v0+1e-4&&O-o<I.v1-1e-4);if(v(e,i))return{u:e,v:i};let g=[e,u,f],m=[i,a,l];for(let T of _)g.push(T.u0-r,T.u1+r),m.push(T.v0-o,T.v1+o);let A=null,y=1e9;for(let T of g)for(let O of m){let I=Math.hypot(T-e,(O-i)*1.3);I<y&&v(T,O)&&(y=I,A={u:T,v:O})}return A}function Kf(n,t,e,i){let s=null,r=1e9;for(let o of Zn)if(o.room===t)for(let a=.4;a<o.L;a+=.35){let l=Math.max(2,e.y-o.fy),c=ps(n,o,a,l,i);if(!c||Math.abs(c.v-l)>.7)continue;let h=o.at(c.u),u=Math.hypot(h.x-e.x,h.z-e.z);u<r-.01&&(r=u,s={wall:o.id,...c})}return s}var rh=()=>[["hall-n",2.05,2.1,1.15],["hall-n",7.45,2.1,1.15],["hall-w",6.5,2.35,.9],["hall-e",1.5,2.35,.9],["gallery-w",2.15,2.1,1.05],["gallery-w",4.6,2.1,1.25],["gallery-w",8,2.2,1.5],["gallery-w",10.6,2.1,1.05],["gallery-n",3.4,2.1,1.2],["gallery-n",6.4,2.1,1.2],["gallery-e",3.4,2.1,1.05],["gallery-e",6.8,2.1,1.05],["library-n",4.75,2.42,.95],["library-w",7.2,2.1,1.05],["library-w",11.5,2.1,1.05],["oval",7.6,2.1,1.15],["oval",-7.6,2.1,1.15],["big-n",4,2.2,1.5],["big-n",7,2.3,1.8],["big-n",10,2.2,1.5],["big-w",4.5,2.2,1.6],["cab-w",3.25,2.2,1.5],["dining-n",8,2.2,1.4],["dining-e",4.9,2.2,1.6]].map(([n,t,e,i],s)=>({id:"p"+s,wall:n,u:t<0?Rn(n).L+t:t,v:e,w:i,ar:"4:5",frame:"gold",title:"",sub:"",shift:.5,ph:s%4,img:!1}));var nt=n=>document.getElementById(n),gs=(n,t,e)=>Math.max(t,Math.min(e,n)),si=matchMedia("(pointer: coarse)").matches,so=matchMedia("(prefers-reduced-motion: reduce)").matches,Je=nt("view"),Pn=document.documentElement.hasAttribute("data-site"),Jn=!Pn,lh=0,uo=!1,Ha=new Set,kn;try{kn=new Nr({canvas:Je,antialias:!0,powerPreference:"high-performance"})}catch(n){throw nt("nogl").hidden=!1,Zf(),n}kn.toneMapping=ei;kn.shadowMap.enabled=!0;kn.shadowMap.type=Ta;kn.shadowMap.autoUpdate=!1;kn.shadowMap.needsUpdate=!0;var ka=Math.min(devicePixelRatio||1,si?1.6:2),Vn=new ua,De=new an(64,1,.08,420);De.rotation.order="YXZ";var Ga;{let n=Fn(16,512,(e,i,s)=>{let r=e.createLinearGradient(0,0,0,s);r.addColorStop(0,"#5f97cf"),r.addColorStop(.34,"#9cc4e6"),r.addColorStop(.5,"#e2eef4"),r.addColorStop(1,"#cfe0cf"),e.fillStyle=r,e.fillRect(0,0,i,s)}),t=new Dn(n);t.colorSpace=He,Ga=new ye(new On(390,24,16),new $e({map:t,side:hn,fog:!1,toneMapped:!1,depthWrite:!1})),Ga.renderOrder=-1,Vn.add(Ga)}Vn.fog=new ha("#dbe9ee",60,260);var _h=Gf();for(let n of["facade","roof","ceil","plinth"])_h[n].shadowSide=ln;var ro=Yf(Vn,_h);Vn.add(new ba("#ffffff","#e9e3d8",2.1));var vs=new wa("#fff7ea",1.7);vs.position.set(29,49,54);vs.castShadow=!0;vs.shadow.mapSize.set(2048,2048);Object.assign(vs.shadow.camera,{left:-50,right:50,top:38,bottom:-38,near:1,far:175});vs.shadow.bias=-6e-4;vs.shadow.normalBias=.035;Vn.add(vs);var ch=Array.from({length:5},()=>{let n=new Sa("#ffe6bd",1,11,1.7);return Vn.add(n),n}),jf=-1;function E1(){jf!==zi.ver&&(zi.plates(Se),jf=zi.ver);let n=tn(ft.x,ft.z,ft.lv),t=Xf(n);Kc.map((s,r)=>[Math.hypot(s[0]-ft.x,s[1]-ft.z)+(s[3]===2||(s[3]||0)===ft.lv?0:60),r]).sort((s,r)=>s[0]-r[0]).slice(0,5).map(s=>s[1]).sort((s,r)=>s-r).forEach((s,r)=>{let[o,a,l,c]=Kc[s];ch[r].position.set(o,c===2?Be+.6:c?Be+2.6:Lt+2.9,a),ch[r].intensity=l});let e=kn.shadowMap.needsUpdate,i=n==="yard";for(let s in ro)s!=="ext"&&s!=="drawer"&&(ro[s].visible=e||t.includes(s));for(let s of Se)s.g.visible=t.includes(jc(Rn(s.d.wall).room))&&!(i&&Math.hypot(s.g.position.x-ft.x,s.g.position.z-ft.z)>24);for(let s of pn.values())s.g.visible=V1(s,t)}var oo=(()=>{let n=null,t=new Promise(i=>{if(Pn)return i(!1);try{let s=indexedDB.open("hoichikov4_dom",1);s.onupgradeneeded=()=>s.result.createObjectStore("kv"),s.onsuccess=()=>{n=s.result,i(!0)},s.onerror=()=>i(!1),s.onblocked=()=>i(!1)}catch{i(!1)}}),e=(i,s)=>t.then(r=>r?new Promise((o,a)=>{let l=n.transaction("kv",i),c=s(l.objectStore("kv"));l.oncomplete=()=>o(c.result),l.onerror=l.onabort=()=>a(l.error)}):void 0);return{ok:t,get:i=>e("readonly",s=>s.get(i)),set:(i,s)=>e("readwrite",r=>r.put(s,i)),del:i=>e("readwrite",s=>s.delete(i))}})(),Se=[],fo=new Map,Qf=0,td=!0,ud=()=>Se.map(n=>({...n.d}));function hh(){td&&(td=!1,Ce("Браузер не даёт сохранить расстановку. Сохраните её в файл: кнопка «Файл».",7e3))}function en(){if(Pn){uo=!0,nt("pubBtn").hidden=!Jn;return}clearTimeout(Qf),Qf=setTimeout(async()=>{if(!await oo.ok)return hh();try{await oo.set("layout",ud())}catch{hh()}},350)}var fd=(n,t)=>{fo.set(n,t),Pn||oo.set("img:"+n,t).catch(hh)},Ja=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("img")),i.src=n});function po(n,t){let e=n.naturalWidth||n.width,i=n.naturalHeight||n.height,s=Math.min(1,t/Math.max(e,i));return Fn(Math.max(1,Math.round(e*s)),Math.max(1,Math.round(i*s)),(r,o,a)=>{r.fillStyle="#fff",r.fillRect(0,0,o,a),r.imageSmoothingQuality="high",r.drawImage(n,0,0,o,a)})}async function R1(n){let t=URL.createObjectURL(n);try{let e=po(await Ja(t),1280);return{c:e,url:e.toDataURL("image/jpeg",.86)}}finally{URL.revokeObjectURL(t)}}var dd=4.6,pd=n=>n.w>2.4?1600:1280,C1=si?800:1280,Gt=null,nn=!1;function Gi(n){let t=new zi(n,_h,C1);return Se.push(t),Vn.add(t.g),t.g.traverse(e=>{e.castShadow=!1}),de(),t}function Wa(n){Se.splice(Se.indexOf(n),1),Vn.remove(n.g),n.dispose(),zi.ver++,Gt===n&&Gn(null),de()}var cr=()=>"p"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),ed=(n,t)=>typeof n=="string"?n.slice(0,t):"",ms=(n,t,e,i)=>Number.isFinite(n)?gs(n,t,e):i;function md(n){let t=n&&Rn(n.wall);return t?{id:cr(),k:typeof n.k=="string"&&/^[a-z0-9]{6,40}$/.test(n.k)?n.k:void 0,wall:t.id,u:ms(n.u,0,t.L,1),v:ms(n.v,0,t.H,1.9),w:ms(n.w,.4,dd,1),ar:["4:5","1:1","orig"].includes(n.ar)?n.ar:"4:5",frame:vi.some(e=>e.id===n.frame)?n.frame:"gold",title:ed(n.title,60),sub:ed(n.sub,80),shift:ms(n.shift,0,1,.5),ph:ms(n.ph,0,3,0)|0,img:!!n.img}:null}function bs(n){let t=Rn(n.d.wall),e=ps(n,t,n.d.u,n.d.v,Se);return e&&Object.assign(n.d,e),n.refresh(),!!e}async function Ka(n,t,e){if(!Jn)return;if(n=[...n].filter(o=>!o.type||o.type.startsWith("image/")),!n.length)return Ce("Это не картинка. Подойдут JPG, PNG и WebP.");Ss(!0);let i=null,s=0,r=0;for(let o of n){let a;try{a=await R1(o)}catch{s++;continue}let l=t;if(t=null,!l&&e){let c={id:cr(),wall:e.wall.id,u:e.u,v:e.v,w:1.05,ar:"4:5",frame:"gold",title:"",sub:"",shift:.5,ph:0,img:!1};l=Gi(c);let h=ps(l,e.wall,e.u,e.v,Se);h?Object.assign(c,h):(Wa(l),l=null),e=null}if(!l){let c=tn(ft.x,ft.z,ft.lv),h=P1(),u=Se.filter(f=>!f.d.img).map(f=>({q:f,s:f.g.position.distanceTo(h)+(Rn(f.d.wall).room===c?0:100)})).sort((f,p)=>f.s-p.s)[0];if(u&&(u.s<100||!$n[c]))l=u.q;else{l=Gi({id:cr(),wall:"gallery-w",u:1,v:1.8,w:1.05,ar:"4:5",frame:"gold",title:"",sub:"",shift:.5,ph:0,img:!1});let f=null;for(let p of[c,"gallery","hall","oval","library","ugal","uhall","big"])if($n[p]&&(f=Kf(l,p,h,Se)))break;if(!f){Wa(l),r++;continue}Object.assign(l.d,f)}}l.d.img=!0,l.d.k=cr(),l.setImage(a.c),l.d.shift=l.ir<l.ratio?.2:.5,l.refresh(),fd(l.d.id,a.url),i=l,de()}en(),i&&(Gn(i),I1(i)||ao(i)),s?Ce(s===n.length?"Картинка не открылась. Попробуйте JPG или PNG.":`Не открылось файлов: ${s}. Попробуйте JPG или PNG.`):r&&Ce("На стенах больше нет места. Уменьшите или уберите часть портретов.")}var ft={x:0,z:30,y:0,lv:0,yaw:0,pitch:.04},Ms=new Set,Si={x:0,y:0},Re=null,Cn=!0,de=()=>{Cn=!0},nd=()=>new F(0,0,-1).applyEuler(De.rotation);function P1(){let n=Fa(De.position,nd());return n?De.position.clone().addScaledVector(nd(),n.t):De.position.clone()}function I1(n){let t=n.g.position.clone().project(De);return t.z<1&&Math.abs(t.x)<.8&&t.y>-.75&&t.y<.8&&n.g.position.distanceTo(De.position)<9&&Fa(De.position,n.g.position.clone().sub(De.position).normalize())?.wall.id===n.d.wall}var xh=(n,t)=>{let e=(t-n)%(2*Math.PI);return e>Math.PI&&(e-=2*Math.PI),e<-Math.PI&&(e+=2*Math.PI),e};function gd(n,t,e,i=0,s=ft.lv,r=900){qe=null;let o=s!==ft.lv||Math.hypot(n-ft.x,t-ft.z)>12||tn(n,t,s)!==tn(ft.x,ft.z,ft.lv)||tn(n,t,s)==="stairs";so||o?(Object.assign(ft,{x:n,z:t,yaw:e,pitch:i,lv:s,y:ds(n,t,s)}),Re=null,o&&!so&&(Je.classList.remove("fade"),Je.offsetWidth,Je.classList.add("fade"))):Re={t:0,ms:r,a:{...ft},x:n,z:t,dyaw:xh(ft.yaw,e),pitch:i},de()}function ao(n){let t=Rn(n.d.wall).lv,e=t===2?+(n.g.position.y>Be&&n.g.position.z>-10.8):t,i=n.g.rotation.y,s=Math.tan(De.fov*Math.PI/360),r=n.h+2*n.b+.5,o=n.w+2*n.b+.3,a=Md()?.5:.66,l=gs(Math.max(r/(2*s*a),o/(2*s*De.aspect*.8)),1.1,5.5),c={x:0,z:0};for(;;l-=.25)if(c.x=n.g.position.x+Math.sin(i)*l,c.z=n.g.position.z+Math.cos(i)*l,l<1.1||tn(c.x,c.z,e)===Rn(n.d.wall).room){let h={...c};if(ar(h,e),l<1.1||Math.hypot(h.x-c.x,h.z-c.z)<.05)break}ar(c,e),gd(c.x,c.z,Math.atan2(c.x-n.g.position.x,c.z-n.g.position.z),Math.atan2(n.g.position.y-ds(c.x,c.z,e)-yh,Math.hypot(c.x-n.g.position.x,c.z-n.g.position.z)),e)}var L1=n=>n==="yard"?$c:$n[n]||La[n];function ja(n){let t=L1(n),[e,i,s]=t.at;gd(e,i,s,$n[n]?.03:.04,t.lv||0),Vi()}var yh=1.62,no=yh,qe=null,id=null,sd=null;function vh(){if(nn||Re)return null;let n=tn(ft.x,ft.z,ft.lv),t=null,e=1.5;for(let i of Qr){let s=i.x-ft.x,r=i.z-ft.z,o=Math.hypot(s,r);o>=e||i.lv!==ft.lv||tn(i.x,i.z,i.lv)!==n||H1(i)||o>.5&&(-Math.sin(ft.yaw)*s-Math.cos(ft.yaw)*r)/o<.25||(e=o,t=i)}return t}var _d=(n,t,e,i,s,r)=>{so?(Object.assign(ft,{x:n,z:t,yaw:e,pitch:i}),Re=null):Re={t:0,ms:s,a:{...ft},x:n,z:t,dyaw:xh(ft.yaw,e),pitch:i,...r},de()};function xd(n){nn||(qe=n,Vi(),_d(n.x,n.z,n.yaw??ft.yaw,Math.max(-.25,Math.min(.12,ft.pitch)),650))}function mo(){if(!qe)return;let n={x:qe.out[0],z:qe.out[1]};ar(n,ft.lv),qe=null,_d(n.x,n.z,ft.yaw,ft.pitch,380,{hold:!0})}var yd=()=>{if(qe)mo();else{let n=vh();n&&xd(n)}},vd=4.6,Xa=9,U1=4.2,Ya=1.3,vn=0,ii=0,qa=0,uh=()=>qe||Re?0:Wf(ft.x,ft.z,ft.lv,vn);function Qa(){if(!(ys||nn)){if(qe)return mo();Re||ii||vn>uh()+.01||(Vi(),ii=vd,qa=(qa+1)%8,ki=Math.min(ki,Math.max(Date.now(),Pd+900)),de())}}var bd={x:1,y:1,flip:!1},Bn={...bd};try{let n=JSON.parse(localStorage.getItem("hoichikov4_dom_look")||"null");n&&Object.assign(Bn,{x:ms(n.x,.3,3,1),y:ms(n.y,.3,3,1),flip:!!n.flip})}catch{}function oh(n,t,e,i){let s=Bn.flip?-1:1;ft.yaw+=n*e*Bn.x*s,ft.pitch=gs(ft.pitch+t*i*Bn.y*s,-1.35,1.35),de()}var bi=0,Mi=0,Md=()=>Gt&&nn&&innerWidth<760?nt("panel").offsetHeight:0;function lo(){bi=innerWidth,Mi=innerHeight,kn.setPixelRatio(ka),kn.setSize(bi,Mi,!1),De.aspect=bi/Mi,De.fov=bi<Mi?78:62;let n=Md();n?De.setViewOffset(bi,Mi,0,n/2,bi,Mi):De.clearViewOffset(),De.updateProjectionMatrix(),de()}var rd=0,za=0,Ba=0;function fh(n){requestAnimationFrame(fh);let t=n-rd,e=Math.min(.05,t/1e3);if(rd=n,Re){Re.t=Math.min(1,Re.t+e*1e3/Re.ms);let c=Re.t<.5?2*Re.t**2:1-(2-2*Re.t)**2/2,h=Re.a;ft.x=h.x+(Re.x-h.x)*c,ft.z=h.z+(Re.z-h.z)*c,ft.yaw=h.yaw+Re.dyaw*c,ft.pitch=h.pitch+(Re.pitch-h.pitch)*c,ft.y=ds(ft.x,ft.z,ft.lv),Re.t>=1&&(Re=null),Cn=!0}let i=Si.x,s=Si.y,r=(...c)=>c.some(h=>Ms.has(h));r("KeyW","ArrowUp")&&(s+=1),r("KeyS","ArrowDown")&&(s-=1),r("KeyD")&&(i+=1),r("KeyA")&&(i-=1),r("ArrowLeft")&&(ft.yaw+=e*1.9,Cn=!0),r("ArrowRight")&&(ft.yaw-=e*1.9,Cn=!0);let o=Math.hypot(i,s);if(o>.05&&qe&&mo(),o>.05&&!Re?.hold){Re=null,Vi();let c=(r("ShiftLeft","ShiftRight")?7.5:tn(ft.x,ft.z,ft.lv)==="yard"?5.4:vn>0&&vn>uh()+.01?U1:3.2)*e/Math.max(1,o),h=Math.sin(ft.yaw),u=Math.cos(ft.yaw),f=(i*u-s*h)*c,p=(-i*h-s*u)*c,_=Math.ceil(Math.hypot(f,p)/.12);for(let v=0;v<_;v++)ft.x+=f/_,ft.z+=p/_,ar(ft,ft.lv,vn),ft.lv=Vf(ft.x,ft.z,ft.lv);Cn=!0}let a=ds(ft.x,ft.z,ft.lv);Math.abs(a-ft.y)>.002?(ft.y+=(a-ft.y)*Math.min(1,e*12),Cn=!0):ft.y=a;let l=qe?qe.h+.74:yh;if(Math.abs(l-no)>.002&&(no+=(l-no)*(so?1:Math.min(1,e*8)),Cn=!0),ii||vn>0){let c=uh();(ii||vn>c)&&(vn+=ii*e-Xa*e*e/2,ii-=Xa*e,vn>Ya&&(vn=Ya,ii=Math.min(0,ii)),Cn=!0),vn<=c&&ii<=0&&(vn!==c&&(Cn=!0),vn=c,ii=0)}if(W1(e)&&(Cn=!0),Y1(e)&&(Cn=!0),!Cn){za=Ba=0;return}Cn=!1,E1(),De.position.set(ft.x,ft.y+no+vn,ft.z),De.rotation.set(ft.pitch,ft.yaw,0),De.updateMatrixWorld(),Ga.position.copy(De.position),kn.render(Vn,De),G1(),t<200&&(za+=t,++Ba===45&&(za/Ba>27&&ka>.8&&(ka=Math.max(.8,ka*.8),lo()),za=Ba=0))}var od=new qr,Bi=new Map,bn=null,hr=null,_s=()=>document.pointerLockElement===Je;function xs(n,t){od.setFromCamera(new mt(n/bi*2-1,1-t/Mi*2),De);let{origin:e,direction:i}=od.ray,s=Fa(e,i),r=null;for(let o of Se){let a=o.g.visible&&o.hit(e,i);a&&(!r||a.t<r.t)&&(!s||a.t<s.t+.05)&&(r={p:o,...a})}return{wall:s&&s.front?s:null,hit:r}}Je.addEventListener("pointerdown",n=>{if(_s()){let e=xs(bi/2,Mi/2).hit;e&&e.t<9&&ao(e.p);return}if(n.button)return;Kn(),document.activeElement?.blur?.();try{Je.setPointerCapture(n.pointerId)}catch{}if(Bi.set(n.pointerId,{x:n.clientX,y:n.clientY}),Re=null,Bi.size===2&&nn&&Gt){let[e,i]=[...Bi.values()];hr={d:Math.hypot(e.x-i.x,e.y-i.y),w:Gt.d.w},bn=null;return}if(Bi.size>1)return;let t=xs(n.clientX,n.clientY).hit;bn={x:n.clientX,y:n.clientY,move:!1,hit:t,grab:null},nn&&t&&(t.p===Gt||!si)&&(t.p!==Gt&&Gn(t.p),bn.grab={x:t.x,y:t.y})});Je.addEventListener("pointermove",n=>{if(_s()){oh(-n.movementX,-n.movementY,.0022,.0022);return}let t=Bi.get(n.pointerId);if(!t){if(!si){let s=xs(n.clientX,n.clientY).hit;Je.style.cursor=s?nn?"grab":"pointer":""}return}let e=n.clientX-t.x,i=n.clientY-t.y;if(t.x=n.clientX,t.y=n.clientY,hr){let[s,r]=[...Bi.values()];s&&r&&bh(hr.w*Math.hypot(s.x-r.x,s.y-r.y)/hr.d);return}bn&&(!bn.move&&Math.hypot(n.clientX-bn.x,n.clientY-bn.y)<6||(bn.move||(bn.move=!0,Vi()),bn.grab?(D1(n.clientX,n.clientY),Je.style.cursor="grabbing"):si?oh(e,i,.0052,.0026):oh(e,i,.0036,.0036)))});function Sd(n){if(!Bi.delete(n.pointerId))return;if(hr){Bi.size<2&&(hr=null,bn=null,en());return}let t=bn;if(bn=null,Je.style.cursor="",!t||n.type==="pointercancel"){t?.grab&&en();return}if(t.move){t.grab&&en();return}if(nn)t.hit?(t.hit.p===Gt&&si&&ao(Gt),Gn(t.hit.p)):Gn(null);else if(t.hit&&t.hit.t<14)ao(t.hit.p);else if(!si&&Je.requestPointerLock)try{Je.requestPointerLock()?.catch?.(()=>{})}catch{}}Je.addEventListener("pointerup",Sd);Je.addEventListener("pointercancel",Sd);document.addEventListener("pointerlockchange",()=>{nt("cross").hidden=!_s(),_s()&&Vi()});function D1(n,t){let e=xs(n,t).wall;if(!e||!Gt)return;let i=e.wall,s=e.u-bn.grab.x,r=e.v-bn.grab.y,o=Se.filter(c=>c!==Gt&&c.d.wall===i.id).map(c=>c.d.v),a=o.find(c=>Math.abs(c-r)<.07);a!==void 0&&(r=a);let l=ps(Gt,i,s,r,Se);l&&(Object.assign(Gt.d,{wall:i.id,...l}),Gt.place(),de())}Je.addEventListener("wheel",n=>{n.preventDefault(),nn&&Gt&&bh(Gt.d.w*(n.deltaY<0?1.05:.952))},{passive:!1});function bh(n){if(!Gt)return;let t={...Gt.d};Gt.d.w=gs(Math.round(n*100)/100,.4,dd),(!bs(Gt)||Math.hypot(Gt.d.u-t.u,Gt.d.v-t.v)>.8)&&(Gt.d=Object.assign(Gt.d,t),Gt.refresh()),nt("size").value=Gt.d.w,Mh(),en(),de()}{let n=nt("joy"),t=nt("knob"),e=null,i=r=>{let o=n.getBoundingClientRect(),a=o.width/2,l=(r.clientX-o.left-a)/a,c=(r.clientY-o.top-a)/a,h=Math.hypot(l,c);h>1&&(l/=h,c/=h),Si.x=Math.abs(l)<.12?0:l,Si.y=Math.abs(c)<.12?0:-c,t.style.transform=`translate(${l*a*.6}px,${c*a*.6}px)`};n.addEventListener("pointerdown",r=>{e=r.pointerId;try{n.setPointerCapture(e)}catch{}i(r),r.preventDefault()}),n.addEventListener("pointermove",r=>{r.pointerId===e&&i(r)});let s=r=>{r.pointerId===e&&(e=null,Si.x=Si.y=0,t.style.transform="")};n.addEventListener("pointerup",s),n.addEventListener("pointercancel",s),si&&document.body.classList.add("touch")}addEventListener("keydown",n=>{if(!ys){if(n.target.closest?.("input,textarea,select")){n.key==="Escape"&&n.target.blur();return}if(!(n.ctrlKey||n.metaKey||n.altKey))if(/^(Key[WASD]|Arrow|Shift)/.test(n.code)){if(nn&&Gt&&n.shiftKey&&n.code.startsWith("Arrow")){N1(n.code),n.preventDefault();return}Ms.add(n.code),n.code.startsWith("Arrow")&&n.preventDefault()}else if(n.code==="Space"){let t=n.target.closest?.("button,a,[role=button]"),e=!1;try{e=!!t?.matches(":focus-visible")}catch{}if(e||!nt("big").hidden||!nt("note").hidden)return;n.preventDefault(),t?.blur?.(),n.repeat||Qa()}else n.code==="KeyF"?yd():n.code==="KeyG"?nt("drawer").hidden||Eh():n.code==="KeyM"?pr(nt("big").hidden):n.code==="KeyE"?Ss(!nn):n.key==="Escape"?Gt?Gn(null):Kn():(n.key==="Delete"||n.key==="Backspace")&&nn&&Gt&&Th(Gt)}});addEventListener("keyup",n=>Ms.delete(n.code));addEventListener("blur",()=>Ms.clear());function N1(n){let e=ps(Gt,Rn(Gt.d.wall),Gt.d.u+(n==="ArrowRight"?.05:n==="ArrowLeft"?-.05:0),Gt.d.v+(n==="ArrowUp"?.05:n==="ArrowDown"?-.05:0),Se);e&&(Object.assign(Gt.d,e),Gt.place(),en(),de())}addEventListener("dragover",n=>{n.preventDefault()});addEventListener("drop",n=>{if(n.preventDefault(),!n.dataTransfer.files.length)return;let t=xs(n.clientX,n.clientY);Ka(n.dataTransfer.files,t.hit&&!t.hit.p.d.img?t.hit.p:null,t.wall)});addEventListener("paste",n=>{if(n.target.closest?.("input,textarea"))return;let t=[...n.clipboardData?.files||[]];t.length&&Ka(t,Gt&&!Gt.d.img?Gt:null)});var ad=0;function Ce(n,t=4200,e,i){let s=nt("toast");if(s.replaceChildren(n),e){let r=document.createElement("button");r.textContent=e,r.onclick=()=>{s.hidden=!0,i()},s.append(r)}s.hidden=!1,clearTimeout(ad),ad=setTimeout(()=>{s.hidden=!0},t)}function Vi(){nt("hint").hidden=!0}function Kn(){nt("big").hidden=!0,nt("menu").hidden=!0,nt("look").hidden=!0,nt("setBtn").setAttribute("aria-expanded","false"),nt("fileBtn").setAttribute("aria-expanded","false")}function Ss(n){n===nn||n&&!Jn||(nn=n,n&&mo(),n&&_s()&&document.exitPointerLock(),document.body.classList.toggle("edit",n),nt("editBtn").textContent=n?"Готово":"Расставить портреты",nt("editBtn").setAttribute("aria-pressed",n),nt("addBtn").hidden=!n,n?(Vi(),["yard","balcony"].includes(tn(ft.x,ft.z,ft.lv))&&ja("hall"),Se.length||Ce("Стены пустые. Нажмите «Добавить» и выберите картинки.")):Gn(null),de())}function Mh(){Gt&&(nt("sizeOut").textContent=`${Math.round(Gt.w*100)} × ${Math.round(Gt.h*100)} см`)}function Gn(n){Gt&&(Gt.sel.visible=!1);let t=Gt;Gt=n,nt("panel").hidden=!n,document.body.classList.toggle("has-sel",!!n),n&&(n.sel.visible=!0,nt("pTitle").value=n.d.title,nt("pSub").value=n.d.sub,nt("size").value=n.d.w,Mh(),Sh()),(!!t!=!!n||n)&&lo(),de()}function Sh(){let n=Gt;nt("pick").textContent=n.d.img?"Заменить картинку":"Выбрать картинку",nt("pick").classList.toggle("main",!n.d.img),nt("arRow").hidden=!n.d.img;for(let e of nt("frames").children)e.setAttribute("aria-checked",e.dataset.id===n.d.frame);for(let e of nt("ratios").children)e.setAttribute("aria-checked",e.dataset.id===n.d.ar);let t=n.cropped;nt("shiftRow").hidden=!t,nt("shiftL").textContent=t==="x"?"Кадр левее или правее":"Кадр выше или ниже",nt("shift").value=n.d.shift}for(let n of vi){let t=document.createElement("button");t.type="button",t.dataset.id=n.id,t.setAttribute("role","radio"),t.title=n.name,t.setAttribute("aria-label",n.name),t.innerHTML=`<i style="background:${n.sw}"></i>`,t.onclick=()=>{let e=Gt.d.frame;Gt.d.frame=n.id,bs(Gt)||(Gt.d.frame=e,Gt.refresh(),Ce("С этой рамой портрет здесь не помещается.")),Sh(),en(),de()},nt("frames").append(t)}for(let n of nt("ratios").children)n.onclick=()=>{let t=Gt.d.ar;Gt.d.ar=n.dataset.id,bs(Gt)||(Gt.d.ar=t,Gt.refresh(),Ce("Так портрет здесь не помещается. Уменьшите его.")),Mh(),Sh(),en(),de()};nt("pTitle").oninput=n=>{Gt.d.title=n.target.value.slice(0,60),Gt.refresh(),en(),de()};nt("pSub").oninput=n=>{Gt.d.sub=n.target.value.slice(0,80),Gt.refresh(),en(),de()};nt("size").oninput=n=>bh(+n.target.value);nt("shift").oninput=n=>{Gt.d.shift=+n.target.value,Gt.refresh(),en(),de()};var wd=null,wh=n=>{wd=n,nt("file").value="",nt("file").multiple=!n,nt("file").click()};nt("pick").onclick=()=>wh(Gt);nt("addBtn").onclick=()=>wh(null);nt("file").onchange=n=>Ka(n.target.files,wd);nt("done").onclick=()=>Gn(null);function Th(n){let t={...n.d},e=n.src;Wa(n),en(),Ce("Портрет убран.",6e3,"Вернуть",()=>{let i=Gi(t);e&&i.setImage(e),bs(i),Ss(!0),Gn(i),en()})}nt("del").onclick=()=>Th(Gt);nt("editBtn").onclick=()=>Ss(!nn);nt("sit").onclick=yd;nt("jump").onpointerdown=n=>{n.preventDefault(),Qa()};nt("jump").onclick=n=>{n.detail||Qa()};function Td(){nt("lx").value=Bn.x,nt("ly").value=Bn.y,nt("lf").checked=Bn.flip,nt("lxo").textContent=Math.round(Bn.x*100)+"%",nt("lyo").textContent=Math.round(Bn.y*100)+"%"}function tl(n){Object.assign(Bn,n),Td();try{localStorage.setItem("hoichikov4_dom_look",JSON.stringify(Bn))}catch{}}nt("lx").oninput=n=>tl({x:+n.target.value});nt("ly").oninput=n=>tl({y:+n.target.value});nt("lf").onchange=n=>tl({flip:n.target.checked});nt("lr").onclick=()=>tl(bd);Td();nt("setBtn").onclick=()=>{let n=!nt("look").hidden;Kn(),nt("look").hidden=n,nt("setBtn").setAttribute("aria-expanded",!n)};nt("fileBtn").onclick=()=>{let n=nt("menu"),t=n.hidden;Kn(),n.hidden=!t,nt("fileBtn").setAttribute("aria-expanded",!n.hidden)};nt("mSave").onclick=()=>{Kn();let n={format:"hoichikov4-dom",version:1,items:Se.map(i=>({...i.d,image:i.d.img?fo.get(i.d.id):void 0}))},t=document.createElement("a"),e=URL.createObjectURL(new Blob([JSON.stringify(n)],{type:"application/json"}));t.href=e,t.download="dom-portrety.json",document.body.append(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(e),2e4)};nt("mOpen").onclick=()=>{Kn(),nt("json").value="",nt("json").click()};nt("json").onchange=async n=>{let t=n.target.files[0];if(t)try{let e=JSON.parse(await t.text());if(!/^hoichikov4-dom(-add)?$/.test(e?.format)||!Array.isArray(e.items))throw 0;e.add=e.format.endsWith("-add");let i=Ah();if(e.add){let s=await $a(e.items.slice(0,120),r=>r.image,!0);return Ce(s?`Добавлено картин: ${s}. Прежние на своих местах.`+(Pn?" Нажмите «Сохранить на сайте».":""):"Эти картины уже висят.",9e3,s?"Убрать новые":"",()=>Za(i))}await $a(e.items.slice(0,120),s=>s.image),Ce("Расстановка открыта.",7e3,"Вернуть прежнюю",()=>Za(i))}catch{Ce("Файл не подошёл. Нужен файл, который сохранила эта страница.")}};nt("mReset").onclick=async()=>{if(Pn)return Kn(),el();Kn();let n=Ah();Ad(),Ce("Развеска как в начале.",7e3,"Вернуть портреты",()=>Za(n))};nt("mClear").onclick=()=>{Kn();let n=Ah();dr(),en(),Ce("Стены пустые.",7e3,"Вернуть портреты",()=>Za(n))};var Ad=()=>{let n=nt("preset"),t=n?JSON.parse(n.textContent):rh();if(n)return $a(t,e=>e.image);dr(),t.forEach(e=>Gi({...e,id:cr()})),en()},Ah=()=>Se.map(n=>({d:{...n.d},src:n.src}));function dr(){for(Gn(null);Se.length;)Wa(Se[0])}function Za(n){dr();for(let{d:t,src:e}of n){let i=Gi(t);e&&(i.setImage(e),i.refresh())}en()}async function $a(n,t,e=!1){let i=[];for(let r of n){let o=md(r);if(!o||e&&Se.some(c=>c.d.wall===o.wall&&c.d.title===o.title&&c.d.img))continue;let a=null,l=o.img&&await t(r);if(typeof l=="string"&&/^data:image\/(jpeg|png|webp);base64,/.test(l))try{a=po(await Ja(l),pd(o))}catch{}o.img=!!a,o.k=a?cr():void 0,i.push({d:o,c:a,s:l})}let s=[];e||dr();for(let{d:r,c:o,s:a}of i){let l=Gi(r);s.push(l),o&&(l.setImage(o),fd(r.id,a.length<16e5?a:o.toDataURL("image/jpeg",.9))),l.refresh()}for(let r of e?s:Se)bs(r);return(s.length||!e)&&en(),s.length}async function el(){let n=null;try{n=await Auth.rpc("dom_get",{p_token:Auth.token})}catch{return Ce("Портреты не загрузились. Проверьте интернет и обновите страницу.",8e3),!1}dr(),lh=n?.rev||0,Ha.clear();let t=n?n.items:Jn?rh():[];for(let e of t){let i=md(e);if(!i||!Jn&&!i.img)continue;let s=Gi(i);i.img&&(Ha.add(i.k),Auth.rpc("dom_image",{p_token:Auth.token,p_key:i.k}).then(async r=>{if(!/^data:image\/(jpeg|png|webp);base64,/.test(r||""))return;let o=po(await Ja(r),pd(i));fo.set(i.id,r),s.d.k===i.k&&Se.includes(s)&&(s.setImage(o),s.refresh(),de())}).catch(()=>{}))}for(let e of Se)bs(e);return uo=!1,nt("pubBtn").hidden=!0,de(),!0}async function Ed(){let n=nt("pubBtn");n.disabled=!0,n.textContent="Сохраняю…";try{for(let i of Se)if(i.d.img&&!Ha.has(i.d.k)){let s=fo.get(i.d.id);for(let r=1280;s&&s.length>11e5&&r>500;r-=200)s=po(i.src,r).toDataURL("image/jpeg",.84);await Auth.rpc("dom_image_put",{p_token:Auth.token,p_key:i.d.k,p_data:s}),Ha.add(i.d.k)}let t=Se.map(({d:i})=>({wall:i.wall,u:i.u,v:i.v,w:i.w,ar:i.ar,frame:i.frame,title:i.title,sub:i.sub,shift:i.shift,ph:i.ph,img:i.img,k:i.img?i.k:void 0})),e=await Auth.rpc("dom_save",{p_token:Auth.token,p_items:t,p_rev:lh});e.conflict?Ce("На сайте уже новая расстановка с другого устройства.",12e3,"Загрузить её",el):(lh=e.rev,uo=!1,n.hidden=!0,Ce("Сохранено. Теперь это видят все, кто заходит в дом."))}catch(t){Ce("Не сохранилось: "+String(t.message||t).slice(0,120),8e3)}n.disabled=!1,n.textContent="Сохранить на сайте"}nt("pubBtn").onclick=Ed;function ld(){Jn=!!(window.Auth&&Auth.isAdmin),nt("editBtn").hidden=nt("fileBtn").hidden=!Jn,Jn||(Ss(!1),Kn())}Pn&&(nt("home").hidden=nt("home2").hidden=!1,nt("editBtn").hidden=nt("fileBtn").hidden=!0,nt("mReset").textContent="Вернуть как на сайте",addEventListener("beforeunload",n=>{uo&&Jn&&n.preventDefault()}));var O1="http://www.w3.org/2000/svg",Ue=(n,t,e,i)=>{let s=document.createElementNS(O1,n);for(let r in t)s.setAttribute(r,t[r]);return i&&(s.textContent=i),e?.append(s),s},F1="-32 -19.5 64 35",z1="-75 -75 150 152",B1={stairs:"Лестница",cab:"Зал заседаний",oval:"Овальный кабинет",uoval:"Жёлтая гостиная",hall:"Парадный холл"};function Rd(n,t){let e=(c,h,u)=>{c.dataset.room=h,c.setAttribute("tabindex",0),c.setAttribute("role","button"),c.setAttribute("aria-label",u);let f=()=>{pr(!1),ja(h)};c.onclick=p=>{p.stopPropagation(),f()},c.onkeydown=p=>{(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),f())}},i=(c,h,u,f,p)=>{let _=u.split(" "),v=Ue("text",{x:c,y:h-(_.length-1)*f*.55,"font-size":f},p);_.forEach((g,m)=>Ue("tspan",{x:c,dy:m?f*1.1:0},v,g))};e(Ue("rect",{x:-75,y:-75,width:150,height:152,class:"land"},n),"yard","Двор");let s=Ue("g",{class:"deco"},n);for(let[c,h,u,f]of[[-2.8,15,5.6,59],[-37,15.6,74,3.4],[-36.5,-26,3,42],[33.5,-26,3,42],[-41.5,-28,78,3],[-1.5,-45,3,17],[-41.5,-33,3,5],[-26,37,52,2],[25,31,14,14],[-38.5,31.5,13,13]])Ue("rect",{x:c,y:h,width:u,height:f},s);Ue("circle",{cx:0,cy:50,r:9.5},s),Ue("rect",{x:-72,y:-72,width:144,height:146,class:"fence"},s);let r=Ue("g",{class:"wet"},n);Ue("ellipse",{cx:34,cy:-47,rx:13,ry:8.5},r);for(let[c,h,u]of[[0,50,4.6],[-11.5,26,2.7],[11.5,26,2.7]])Ue("circle",{cx:c,cy:h,r:u},r);if(Ue("rect",{x:-51.9,y:-55.8,width:23.8,height:23.8,class:"maze"},n),Ue("circle",{cx:0,cy:-48,r:4.3,class:"maze"},n),t){for(let[c,h,u]of[["gate",0,70],["maze",-40,-44],["pond",34,-47],["rotunda",0,-56]]){let f=Ue("g",{class:"spot"},n);e(f,c,La[c].name),Ue("rect",{x:h-13,y:u-5,width:26,height:10,class:"hit"},f),i(h,u+1,La[c].name,6,f)}Ue("g",{class:"only-land"},n)}let o=[0,1].map(c=>{let h=Ue("g",{},n);Ue("path",{d:"M-30.5-8.5H-15.5V-17.5H-6.1V-8.5H6.1V-17.5H15.5V-8.5H30.5V8.5H-30.5z",class:"body"},h);for(let u in $n){let f=$n[u];if(!f.both&&(f.lv||0)!==c)continue;let p=f.a?Ue("ellipse",{cx:f.cx,cy:f.cz,rx:f.a,ry:f.b},h):u==="balcony"?Ue("rect",{x:-5.4,y:8.6,width:10.8,height:2.3},h):Ue("rect",{x:f.x0,y:f.z0,width:f.x1-f.x0,height:f.z1-f.z0},h);e(p,u,f.name),t&&u!=="balcony"?i(f.a?f.cx:(f.x0+f.x1)/2,(f.a?f.cz:(f.z0+f.z1)/2)+.6,B1[u]||f.name,1.75,h):t&&i(0,10.3,"Балкон",1.6,h)}return h}),a=Ue("g",{class:"ppl"},n),l=Ue("path",{d:"M0-3L2.1 2.1L0 1L-2.1 2.1z",class:"dot"},n);return{svg:n,fl:o,ppl:a,dot:l,view(c){this.v=c,n.setAttribute("viewBox",c==="land"?z1:F1),o[0].style.display=c===1?"none":"",o[1].style.display=c===1?"":"none",n.classList.toggle("island",c==="land")}}}var Va=Rd(nt("plan"),!1),io=Rd(nt("bigPlan"),!0),k1=0;function Cd(n){k1=n,io.view(n);for(let t of nt("tabs").children)t.setAttribute("aria-pressed",t.dataset.v===String(n));de()}for(let n of nt("tabs").children)n.onclick=()=>Cd(n.dataset.v==="land"?"land":+n.dataset.v);function pr(n){n&&(Kn(),_s()&&document.exitPointerLock(),Cd(tn(ft.x,ft.z,ft.lv)==="yard"?"land":ft.lv)),nt("big").hidden=!n}nt("mapBtn").onclick=()=>pr(!0);nt("bigX").onclick=()=>pr(!1);nt("big").onclick=n=>{n.target===nt("big")&&pr(!1)};nt("enter").onclick=()=>ja("hall");var cd="",dh=null;function G1(){let n=tn(ft.x,ft.z,ft.lv);if(n!==cd){cd=n,nt("where").textContent=n==="yard"?$c.name:$n[n].name;for(let s of document.querySelectorAll("#plan [data-room], #bigPlan [data-room]"))s.classList.toggle("on",s.dataset.room===n);n!=="yard"&&Vi()}Va.view(n==="yard"&&Math.max(Math.abs(ft.x)/31,ft.z/15,-ft.z/19)>1?"land":ft.lv);for(let s of nt("big").hidden?[Va]:[Va,io]){let r=s.v==="land"?2.3:1;s.dot.setAttribute("transform",`translate(${gs(ft.x,-73,73)} ${gs(ft.z,-73,75)}) scale(${s===io?r*.6:r}) rotate(${-ft.yaw*180/Math.PI})`),s.dot.style.display=s===io&&s.v!=="land"&&(s.v!==ft.lv||n==="yard")?"none":"";let o=s.ppl;for(;o.childNodes.length>pn.size;)o.lastChild.remove();for(;o.childNodes.length<pn.size;)Ue("circle",{},o);let a=0;for(let l of pn.values()){let c=o.childNodes[a++];c.setAttribute("cx",l.x.toFixed(1)),c.setAttribute("cy",l.z.toFixed(1)),c.setAttribute("r",r*.9),c.style.display=s.v==="land"||l.lv===s.v?"":"none"}}let t=!nn&&xs(bi/2,Mi/2).hit,e=t&&t.t<5.5&&(t.p.d.title||t.p.d.sub||!t.p.d.img)?t.p:null;e!==dh&&(dh=e,nt("cap").hidden=!e,e&&(nt("capT").textContent=e.d.title||(e.d.img?"":"Пустая рама"),nt("capS").textContent=e.d.sub,nt("hang").hidden=e.d.img||!Jn));let i=qe?null:vh();if(i!==id||sd!==qe){id=i,sd=qe;let s=nt("sit");s.hidden=!(i||qe),s.textContent=qe?"Встать":"Сесть"}nt("drawer").hidden=!Pn||nn||n!=="oval"||Math.hypot(ft.x-Qc.x,ft.z-Qc.z)>1.35}nt("hang").onclick=()=>{let n=dh;n&&(Ss(!0),Gn(n),wh(n))};var ys=!1;Pn&&(window.Site||(window.Site={toast:n=>Ce(n)}));function ph(n){n!==ys&&(ys=n,nt("gate").hidden=!n,document.body.classList.toggle("gated",n),n?(Ms.clear(),Si.x=Si.y=0,nt("note").hidden=!0,nl()):(ki=0,de()))}nt("gIn").onclick=()=>window.Auth?Auth.openLogin("login"):location.reload();nt("gNew").onclick=()=>window.Auth?Auth.openLogin("register"):location.reload();var pn=new Map,V1=(n,t)=>{let e=tn(n.x,n.z,n.lv);return e==="yard"||e==="balcony"?t.includes("front")||t.includes("rear"):t.includes(jc(e))},H1=n=>{for(let t of pn.values())if(t.p===1&&t.lv===n.lv&&Math.hypot(t.tx-n.x,t.tz-n.z)<.3)return!0;return!1},ah=!0,ki=0,Pd=0,eo=!1,Id=Date.now(),ur="",hd=0;for(let n of["pointerdown","keydown","pointermove"])addEventListener(n,()=>{Id=Date.now()},{passive:!0});function mh(n){let t=pn.get(n);t&&(Vn.remove(t.g),t.dispose(),pn.delete(n),de())}function nl(){for(let n of[...pn.keys()])mh(n);if(Ld(),!!ur){ur="";try{fetch(Auth.SUPABASE_URL+"/rest/v1/rpc/dom_leave",{method:"POST",keepalive:!0,headers:{apikey:Auth.SUPABASE_KEY,"Content-Type":"application/json"},body:JSON.stringify({p_token:Auth.token})}).catch(()=>{})}catch{}}}function Ld(){let n=pn.size;nt("who").hidden=!n,nt("who").textContent="Рядом: "+n}async function Ud(){if(eo||!Pn||ys||!window.Auth?.me||document.hidden)return;eo=!0,Pd=Date.now();let n=(qe?1:0)+(ah?2*qa:0),t=[ft.x.toFixed(1),ft.z.toFixed(1),ft.yaw.toFixed(1),ft.lv,n].join(),e=t!==ur;ur=t;let i=Date.now();try{let s=await Auth.rpc("dom_tick",{p_token:Auth.token,p_x:+ft.x.toFixed(2),p_z:+ft.z.toFixed(2),p_yaw:+(ft.yaw%(2*Math.PI)).toFixed(2),p_lv:ft.lv,p_pose:n});if(hd=0,ys||document.hidden){eo=!1;return}let r=new Set,o=e;for(let a of Array.isArray(s)?s.slice(0,24):[]){if(typeof a.n!="string"||![a.x,a.z,a.r].every(Number.isFinite))continue;let l=a.n.slice(0,24),c=a.l===1?1:0;r.add(l);let h=pn.get(l);h||(h=qf(l),Object.assign(h,{x:a.x,z:a.z,yaw:a.r,tx:a.x,tz:a.z,tr:a.r,lv:c,k:1,walk:0}),pn.set(l,h),Vn.add(h.g),h.dt=1);let u=Math.hypot(a.x-h.x,a.z-h.z);Math.hypot(a.x-h.tx,a.z-h.tz)>.15&&(o=!0),(u>14||h.lv!==c&&u>7)&&(h.x=a.x,h.z=a.z),Object.assign(h,{fx:h.x,fz:h.z,fr:h.yaw,tx:a.x,tz:a.z,tr:a.r,p:a.p&1,lv:c,k:0});let f=a.p>>1&7;h.j!==void 0&&f!==h.j&&(h.left=Math.min(3,(f-h.j+8)%8),h.done=!1),h.j=f,h.dt=gs((i-(h.at||i-1e3))/1e3,.6,3)*1.1,h.at=i}for(let a of[...pn.keys()])r.has(a)||mh(a);Ld(),de(),ki=Date.now()+(pn.size?o?1e3:2500:e?4e3:6e3)}catch(s){if(ah&&/Неверное место/.test(s.message||"")){ah=!1,ki=0,eo=!1;return}if(/Войдите/.test(s.message||"")){for(let r of[...pn.keys()])mh(r);ur="",ph(!0)}ki=Date.now()+Math.min(6e4,5e3*2**hd++)}eo=!1}setInterval(()=>{if(Date.now()-Id>6e5){ur&&nl();return}Date.now()>=ki&&Ud()},250);addEventListener("pagehide",()=>{Pn&&nl()});document.addEventListener("visibilitychange",()=>{Pn&&(document.hidden?nl():ki=0)});function W1(n){let t=!1;for(let e of pn.values()){if(e.k>=1&&e.done&&!e.left&&!e.v&&!e.move)continue;e.h??(e.h=0),e.v??(e.v=0),e.k=Math.min(1,e.k+n/e.dt);let i=e.x,s=e.z;e.x=e.fx+(e.tx-e.fx)*e.k,e.z=e.fz+(e.tz-e.fz)*e.k,e.yaw=e.fr+xh(e.fr,e.tr)*Math.min(1,e.k*2);let r=e.p?0:Jc(e.x,e.z,e.lv,.1);e.left&&!e.v&&(e.v=vd,e.left--),(e.v||e.h>r)&&(e.h+=e.v*n-Xa*n*n/2,e.v=e.v-Xa*n||-.001,e.h>Ya&&(e.h=Ya,e.v=Math.min(-.001,e.v))),e.v<=0&&e.h<=r&&(e.v=0,e.h=r-e.h>.002?e.h+(r-e.h)*Math.min(1,n*10):r),e.move=e.h!==r;let o=e.v?Math.max(.01,e.h-r):0,a=Math.hypot(e.x-i,e.z-s),l=e.p&&e.k>=1,c=l&&Qr.find(h=>h.lv===e.lv&&Math.hypot(h.x-e.x,h.z-e.z)<.3);e.walk=a>.002?e.walk+a*3.4:0,e.done=e.k>=1,e.g.position.set(e.x,ds(e.x,e.z,e.lv)+e.h,e.z),e.g.rotation.y=e.yaw,eh(e,l?c?c.h:.5:0,e.walk,o),t=!0}return t}var fr=0,gh=0,co="",ho=null,X1=ro.drawer.position.z;function Y1(n){let t=ro.drawer,e=X1-fr*.3,i=e-t.position.z;return Math.abs(i)<.001?!1:(t.position.z+=so?i:i*Math.min(1,n*7),fr===.08&&Math.abs(i)<.006&&(fr=0),!0)}async function Eh(){if(!window.Auth?.isAdmin)return fr=.08,de(),Ce("Ящик заперт. Ключ есть только у администраторов сайта.");_s()&&document.exitPointerLock();let n;try{n=await Auth.rpc("dom_note_get",{p_token:Auth.token})}catch(t){return Ce(String(t.message||t).slice(0,120))}fr=1,de(),gh=n.rev||0,co=n.body||"",nt("noteT").value=ho??co,nt("noteBy").textContent=n.by?`Последним писал ${n.by}, ${new Date(n.at).toLocaleString("ru-RU",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})}`:"Записка пустая",Dd(),nt("note").hidden=!1,Ms.clear(),si||nt("noteT").focus()}var Dd=()=>{nt("noteN").textContent=nt("noteT").value.length+" из 4000",nt("noteOk").disabled=nt("noteT").value===co};function Rh(){let n=nt("noteT").value;ho=n!==co?n:null,nt("note").hidden=!0,fr=0,de(),ho!==null&&Ce("Записка не сохранена. Текст останется в ящике, пока открыта страница.")}nt("noteT").oninput=Dd;nt("noteX").onclick=Rh;nt("drawer").onclick=Eh;nt("note").addEventListener("keydown",n=>{n.key==="Escape"&&(n.stopPropagation(),Rh())});nt("noteOk").onclick=async()=>{let n=nt("noteOk"),t=nt("noteT").value;n.disabled=!0;try{let e=await Auth.rpc("dom_note_save",{p_token:Auth.token,p_body:t,p_rev:gh});if(e.conflict){Ce("Записку уже переписал другой администратор. Скопируйте свой текст, закройте ящик и откройте его снова.",9e3),ho=null,n.disabled=!1;return}gh=e.rev,co=t,ho=null,Rh(),Ce("Записка лежит в ящике.")}catch(e){Ce("Не сохранилось: "+String(e.message||e).slice(0,120),7e3),n.disabled=!1}};addEventListener("resize",lo);Je.addEventListener("webglcontextlost",n=>n.preventDefault());Je.addEventListener("webglcontextrestored",()=>{kn.shadowMap.needsUpdate=!0,de()});nt("hint").querySelector("p").textContent=si?"Джойстик слева: идти. Палец по экрану: смотреть. Кнопка справа: прыжок. На стулья можно сесть.":"W A S D: идти. Мышь: смотреть. Пробел: прыжок. F: сесть или встать. M: карта. Нажмите на портрет, чтобы подойти.";(async()=>{if(Pn){if(lo(),requestAnimationFrame(fh),!window.Auth)return ph(!0);await Auth.ready,ld();let t=null;Auth.onChange(e=>{ld();let i=e?e.username+e.role:"";ph(!e),t!==i&&(t=i,e?el():(dr(),uo=!1,nt("pubBtn").hidden=!0))});return}let n=null;try{n=await oo.get("layout")}catch{}if(Array.isArray(n))for(let t of n){if(!Rn(t.wall))continue;let e=Gi(t);bs(e),t.img&&oo.get("img:"+t.id).then(async i=>{if(!i)throw 0;fo.set(t.id,i),e.setImage(po(await Ja(i),1280)),e.refresh(),de()}).catch(()=>{t.img=!1,de()})}else await Ad();lo(),requestAnimationFrame(fh)})();location.hash==="#test"&&(window.DOM3D={Ray:qr,drop:Th,me:ft,list:Se,scene:Vn,cam:De,renderer:kn,teleport:ja,setEdit:Ss,select:Gn,focus:ao,useFiles:Ka,pick:xs,fit:ps,walls:Zn,dirty:de,get sel(){return Gt},load:$a,layout:ud,keys:Ms,joy:Si,seats:Qr,near:vh,sit:xd,stand:mo,look:Bn,zones:ro,lamps:ch,get seat(){return qe},get eye(){return no},siteLoad:el,publish:Ed,get canEdit(){return Jn},collide:ar,others:pn,net:Ud,openDrawer:Eh,bigMap:pr,mini:Va,bigP:io,groundAt:ds,roomAt:tn,get gated(){return ys},jump:Qa,topAt:Jc,get hop(){return vn},get jumps(){return qa},get noteText(){return nt("noteT").value}});})();
